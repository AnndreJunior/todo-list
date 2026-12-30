# Modelo de dados

## Visão das entidades

O PostgreSQL armazena apenas dados de usuários autenticados. Dados de visitantes ficam exclusivamente no `localStorage` do navegador (ver seção abaixo) e não são persistidos no banco até a migração no login/registro.

Relações: um usuário possui muitas tarefas (`users 1:N tasks`) e exatamente uma configuração (`users 1:1 settings`).

Convenção: colunas no banco em `snake_case`; payloads JSON/TS da API em `camelCase`.

## Tabelas

### `users`

| Campo         | Tipo        | Restrições                      | Descrição                              |
| ------------- | ----------- | ------------------------------- | -------------------------------------- |
| id            | uuid        | PK, default `gen_random_uuid()` | Identificador do usuário               |
| name          | text        | NOT NULL                        | Nome exibido                           |
| email         | text        | NOT NULL, UNIQUE                | E-mail normalizado (trim + minúsculas) |
| password_hash | text        | NOT NULL                        | Hash da senha; nunca exposto pela API  |
| created_at    | timestamptz | NOT NULL, default `now()`       | Data de criação                        |

### `tasks`

| Campo           | Tipo        | Restrições                                   | Descrição                    |
| --------------- | ----------- | -------------------------------------------- | ---------------------------- |
| id              | uuid        | PK, default `gen_random_uuid()`              | Identificador da tarefa      |
| user_id         | uuid        | NOT NULL, FK -> `users.id` ON DELETE CASCADE | Dono da tarefa               |
| title           | text        | NOT NULL                                     | Título da tarefa             |
| note            | text        | NULL                                         | Anotação opcional            |
| estimated_pomos | integer     | NOT NULL, default 1, CHECK >= 0              | Estimativa de pomodoros      |
| completed_pomos | integer     | NOT NULL, default 0, CHECK >= 0              | Pomodoros concluídos         |
| is_completed    | boolean     | NOT NULL, default false                      | Tarefa concluída manualmente |
| position        | integer     | NOT NULL, default 0                          | Ordem na lista (crescente)   |
| created_at      | timestamptz | NOT NULL, default `now()`                    | Data de criação              |
| updated_at      | timestamptz | NOT NULL, default `now()`                    | Última atualização           |

A migration inicial cria o índice `(user_id, position)` para listagem ordenada.

### `settings`

| Campo                 | Tipo    | Restrições                             | Descrição                                |
| --------------------- | ------- | -------------------------------------- | ---------------------------------------- |
| user_id               | uuid    | PK, FK -> `users.id` ON DELETE CASCADE | Configuração do usuário                  |
| pomodoro_minutes      | integer | NOT NULL, default 25, CHECK > 0        | Duração do foco (minutos)                |
| short_break_minutes   | integer | NOT NULL, default 5, CHECK > 0         | Duração da pausa curta                   |
| long_break_minutes    | integer | NOT NULL, default 15, CHECK > 0        | Duração da pausa longa                   |
| long_break_interval   | integer | NOT NULL, default 4, CHECK > 0         | Pomodoros até a pausa longa              |
| auto_start_breaks     | boolean | NOT NULL, default false                | Iniciar pausas automaticamente           |
| auto_start_pomodoros  | boolean | NOT NULL, default false                | Iniciar foco automaticamente após pausa  |
| sound_enabled         | boolean | NOT NULL, default true                 | Som ao fim do ciclo                      |
| notifications_enabled | boolean | NOT NULL, default false                | Notificação do navegador ao fim do ciclo |

O registro é criado no cadastro do usuário. `GET /settings` retorna os defaults se o registro estiver ausente e o cria (fallback).

## Relações

- `tasks.user_id` referencia `users.id` (`ON DELETE CASCADE`): excluir usuário remove suas tarefas.
- `settings.user_id` referencia `users.id` (`ON DELETE CASCADE`): cada usuário tem no máximo uma configuração.
- Toda consulta de tarefas/configurações é limitada ao `user_id` autenticado.

## Perfis e permissões

- **Visitante**: sem registro no banco. Acessa apenas dados locais no `localStorage`; não chama endpoints de tasks/settings.
- **Usuário autenticado**: acessa somente as próprias tarefas e configurações. Tarefa de outro usuário é tratada como inexistente (404).
- Não há papéis administrativos.

## Dados do visitante (`localStorage`)

Chaves versionadas (prefixo `todo-pomodoro:guest:v1`):

| Chave                             | Conteúdo                                                                                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `todo-pomodoro:guest:v1:tasks`    | Array JSON de tarefas do visitante (`id` gerado no cliente, `title`, `note`, `estimatedPomos`, `completedPomos`, `isCompleted`, `position`, timestamps) |
| `todo-pomodoro:guest:v1:settings` | Objeto JSON de configurações com os mesmos campos camelCase da API                                                                                      |
| `todo-pomodoro:guest:v1:timer`    | Estado mínimo do timer: `{ activeTaskId, mode, completedFocusCycles }`; a contagem regressiva em andamento fica em memória                              |

Ao concluir a migração para uma conta, essas chaves são removidas conforme `docs/regras-de-negocio.md`.

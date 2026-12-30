# API

## Sumário

- [Convenções](#convenções)
- [Formato de erro](#formato-de-erro)
- [Status de implementação](#status-de-implementação)
- [Health](#health)
- [Auth](#auth)
- [Settings](#settings)
- [Tasks](#tasks)

## Convenções

- Base URL definida por variável de ambiente (exemplo: `API_URL=http://localhost:3000`; porta final definida no bootstrap da API). No front, usar `VITE_API_URL`.
- Payloads em JSON, campos em `camelCase`.
- Rotas protegidas exigem `Authorization: Bearer <accessToken>`.
- Token JWT de acesso com expiração de 7 dias; sem refresh token.
- Documentação Swagger UI em `/docs` (previsto a partir do bootstrap da API).
- Datas em ISO 8601 (UTC).
- Validação de entrada/saída com Zod; schemas compartilhados em `@todo/schemas`.

## Formato de erro

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados inválidos.",
    "details": [{ "path": "title", "message": "Título é obrigatório." }]
  }
}
```

`details` é opcional (normalmente presente em `VALIDATION_ERROR`).

| HTTP | `code`             | Quando                                                      |
| ---- | ------------------ | ----------------------------------------------------------- |
| 400  | `VALIDATION_ERROR` | Corpo/params/query inválidos                                |
| 401  | `UNAUTHORIZED`     | Token ausente, inválido/expirado ou credenciais inválidas   |
| 404  | `NOT_FOUND`        | Recurso inexistente ou de outro usuário                     |
| 409  | `CONFLICT`         | E-mail já cadastrado; conta já possui tarefas na importação |
| 500  | `INTERNAL_ERROR`   | Erro inesperado (sem detalhes internos)                     |

## Status de implementação

| Recurso                          | Tarefa prevista                            |
| -------------------------------- | ------------------------------------------ |
| `GET /health`, Swagger, erros    | Tarefa 4 — API bootstrap/DB                |
| `/auth/*`                        | Tarefa 6 — Autenticação fullstack          |
| `/settings`                      | Tarefa 7 — Configurações e Timer fullstack |
| `/tasks/*`, incluindo importação | Tarefa 8 — Tarefas e migração fullstack    |

## Health

### `GET /health`

- Pública.
- `200`:

```json
{ "status": "ok" }
```

```sh
curl "$API_URL/health"
```

## Auth

### `POST /auth/register`

- Pública.
- Request:

```json
{
  "name": "Ana Silva",
  "email": "ana@example.com",
  "password": "senha-segura"
}
```

- Validações: `name` obrigatório; `email` válido (normalizado); `password` mínimo 8 caracteres.
- `201`:

```json
{
  "accessToken": "<jwt>"
}
```

- Retorna apenas o token de acesso; os dados do usuário devem ser obtidos em `GET /auth/me`.
- `400 VALIDATION_ERROR`; `409 CONFLICT` (e-mail já cadastrado).
- Cria as configurações padrão do usuário.
- Exemplo:

```sh
curl -X POST "$API_URL/auth/register" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ana Silva","email":"ana@example.com","password":"senha-segura"}'
```

### `POST /auth/login`

- Pública.
- Request:

```json
{
  "email": "ana@example.com",
  "password": "senha-segura"
}
```

- `200`: mesmo formato do cadastro — apenas `{ "accessToken": "<jwt>" }`. Os dados do usuário são obtidos em `GET /auth/me`.
- `401 UNAUTHORIZED` com mensagem genérica (`Credenciais inválidas`).
- Exemplo:

```sh
curl -X POST "$API_URL/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"ana@example.com","password":"senha-segura"}'
```

### `GET /auth/me`

- Protegida (Bearer).
- Único endpoint que retorna os dados do usuário autenticado.
- `200`:

```json
{
  "user": {
    "id": "uuid",
    "name": "Ana Silva",
    "email": "ana@example.com",
    "createdAt": "2026-01-01T12:00:00.000Z"
  }
}
```

- `401 UNAUTHORIZED` se token ausente/inválido/expirado.
- Exemplo:

```sh
curl "$API_URL/auth/me" -H "Authorization: Bearer $TOKEN"
```

### `POST /auth/logout`

- Protegida (Bearer).
- `204` sem corpo. Não há revogação no servidor: o front descarta o token.

```sh
curl -X POST "$API_URL/auth/logout" -H "Authorization: Bearer $TOKEN" -i
```

## Settings

Objeto `Settings`:

```json
{
  "pomodoroMinutes": 25,
  "shortBreakMinutes": 5,
  "longBreakMinutes": 15,
  "longBreakInterval": 4,
  "autoStartBreaks": false,
  "autoStartPomodoros": false,
  "soundEnabled": true,
  "notificationsEnabled": false
}
```

### `GET /settings`

- Protegida (Bearer).
- Retorna as configurações do usuário autenticado; se ainda não existirem, cria com os defaults e retorna.
- `200`: objeto `Settings`.
- `401 UNAUTHORIZED`.

```sh
curl "$API_URL/settings" -H "Authorization: Bearer $TOKEN"
```

### `PUT /settings`

- Protegida (Bearer).
- Substitui a configuração inteira (upsert). Corpo = objeto `Settings` completo; inteiros `> 0` para minutos e intervalo; booleanos nos demais campos.
- `200`: objeto `Settings` persistido.
- `400 VALIDATION_ERROR`; `401 UNAUTHORIZED`.

```sh
curl -X PUT "$API_URL/settings" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"pomodoroMinutes":25,"shortBreakMinutes":5,"longBreakMinutes":15,"longBreakInterval":4,"autoStartBreaks":true,"autoStartPomodoros":false,"soundEnabled":true,"notificationsEnabled":false}'
```

## Tasks

Objeto `Task`:

```json
{
  "id": "uuid",
  "title": "Estudar TypeScript",
  "note": "Capítulo 3",
  "estimatedPomos": 2,
  "completedPomos": 1,
  "isCompleted": false,
  "position": 0,
  "createdAt": "2026-01-01T12:00:00.000Z",
  "updatedAt": "2026-01-01T12:30:00.000Z"
}
```

Todas as rotas exigem Bearer token. Tarefa de outro usuário responde `404 NOT_FOUND`.

### `GET /tasks`

- `200`: array de `Task` ordenado por `position` crescente.
- `401`.

```sh
curl "$API_URL/tasks" -H "Authorization: Bearer $TOKEN"
```

### `POST /tasks`

- Request:

```json
{
  "title": "Estudar TypeScript",
  "note": "Capítulo 3",
  "estimatedPomos": 2
}
```

- `title` obrigatório (não vazio após trim); `note` opcional; `estimatedPomos` inteiro >= 0 (default 1).
- `completedPomos` inicia em 0, `isCompleted` em `false`; tarefa vai para o fim da lista.
- `201`: `Task` criada.
- `400`; `401`.

```sh
curl -X POST "$API_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"title":"Estudar TypeScript","note":"Capítulo 3","estimatedPomos":2}'
```

### `GET /tasks/:id`

- `200`: `Task`.
- `404` se não existir ou pertencer a outro usuário; `401`.

```sh
curl "$API_URL/tasks/$TASK_ID" -H "Authorization: Bearer $TOKEN"
```

### `PUT /tasks/:id` e `PATCH /tasks/:id`

- `PUT`: atualização completa dos campos editáveis; `PATCH`: parcial.
- Campos editáveis: `title`, `note`, `estimatedPomos`, `completedPomos`, `isCompleted`. `position` é alterada apenas por reordenação.
- `200`: `Task` atualizada.
- `400`; `401`; `404`.

```sh
curl -X PATCH "$API_URL/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"isCompleted":true}'
```

### `PATCH /tasks/reorder`

- Request:

```json
{ "taskIds": ["uuid-1", "uuid-2"] }
```

- `taskIds` deve conter exatamente todos os IDs de tarefas do usuário, sem duplicatas, na nova ordem.
- `200`: array de `Task` reordenado (posições 0..N-1).
- `400` se a lista não corresponder exatamente às tarefas do usuário; `401`.

```sh
curl -X PATCH "$API_URL/tasks/reorder" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"taskIds":["uuid-1","uuid-2"]}'
```

### `DELETE /tasks/:id`

- `204` sem corpo.
- `401`; `404`.

```sh
curl -X DELETE "$API_URL/tasks/$TASK_ID" -H "Authorization: Bearer $TOKEN" -i
```

### `POST /tasks/import`

- Apoio à migração `localStorage -> banco` (ver `docs/regras-de-negocio.md`).
- Request:

```json
{
  "tasks": [
    {
      "title": "Tarefa local 1",
      "note": "Anotação",
      "estimatedPomos": 2,
      "completedPomos": 1,
      "isCompleted": false
    },
    {
      "title": "Tarefa local 2",
      "note": null,
      "estimatedPomos": 1,
      "completedPomos": 0,
      "isCompleted": true
    }
  ]
}
```

- Importa todas as tarefas em uma transação, na ordem do array, somente se o usuário não possuir nenhuma tarefa. Campos `position`, `id` e timestamps são gerados pelo servidor; `completedPomos`/`isCompleted` são preservados.
- `201`: array de `Task` importadas.
- `409 CONFLICT` se o usuário já possuir tarefas (nada é importado).
- `400`; `401`.

```sh
curl -X POST "$API_URL/tasks/import" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"tasks":[{"title":"Tarefa local 1","note":"Anotação","estimatedPomos":2,"completedPomos":1,"isCompleted":false}]}'
```

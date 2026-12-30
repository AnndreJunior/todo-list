# Divisão de tarefas

Cada tarefa corresponde a uma branch e uma PR. O fluxo de branches, commits, PR automática e merge somente com autorização está em `AGENTS.md`. Uma tarefa só é considerada concluída quando seus critérios de aceite forem atendidos e a PR for aberta.

Status possíveis: `Concluída`, `Pendente`.

## Resumo

| #   | Tarefa                                                | Branch                          | Dependências | Status    |
| --- | ----------------------------------------------------- | ------------------------------- | ------------ | --------- |
| 1   | Documentação base do projeto                          | `feat/docs-base`                | —            | Concluída |
| 2   | Bootstrap do monorepo e toolchain                     | `feat/monorepo-bootstrap`       | 1            | Concluída |
| 3   | Pacotes compartilhados (`tsconfig` e `schemas`)       | `feat/shared-packages`          | 2            | Concluída |
| 4   | API bootstrap, DB e infraestrutura                    | `feat/api-bootstrap-db`         | 2, 3         | Pendente  |
| 5   | API: autenticação                                     | `feat/api-auth`                 | 4            | Pendente  |
| 6   | API: configurações do usuário                         | `feat/api-settings`             | 5            | Pendente  |
| 7   | API: tarefas                                          | `feat/api-tasks`                | 5            | Pendente  |
| 8   | Web bootstrap e shell mobile-first                    | `feat/web-bootstrap`            | 2, 3         | Pendente  |
| 9   | Web: timer Pomodoro (visitante)                       | `feat/web-timer`                | 8            | Pendente  |
| 10  | Web: tarefas e configurações (visitante/localStorage) | `feat/web-tasks-settings-guest` | 8, 9, 3      | Pendente  |
| 11  | Web: autenticação e migração localStorage -> banco    | `feat/web-auth-migration`       | 5, 6, 7, 10  | Pendente  |
| 12  | Polimento, QA e documentação final                    | `feat/polish-docs-final`        | 1–11         | Pendente  |

## Tarefa 1 — Documentação base do projeto

**Status:** Concluída
**Branch:** `feat/docs-base`
**Dependências:** nenhuma

**Objetivo:** criar a fonte de verdade antes do código.

**Escopo:**

- `AGENTS.md` com comandos previstos, idioma, fluxo de commits/PR e convenções críticas.
- `docs/architecture.md`, `docs/data-model.md`, `docs/regras-de-negocio.md`, `docs/code-style.md`, `docs/api.md`.
- `docs/tarefas.md` com a divisão das tarefas e status.
- `README.md` com visão geral, stack e instruções previstas.

**Critérios de aceite:**

- [x] Arquivos existem: `AGENTS.md`, `README.md`, `docs/architecture.md`, `docs/data-model.md`, `docs/regras-de-negocio.md`, `docs/code-style.md`, `docs/api.md`, `docs/tarefas.md`.
- [x] Conteúdo consistente com as decisões confirmadas (localStorage guest + migração no login, JWT 7 dias, Drizzle, pnpm/Turborepo, mobile-first pt-BR).
- [x] Sem duplicação indevida entre docs; `AGENTS.md` referencia `docs/`.
- [x] Comandos ainda inexistentes marcados como previstos.
- [x] Política de migração `localStorage -> banco` documentada.
- [x] `AGENTS.md` registra: commits diretos, PR automática ao concluir tarefa, merge somente com autorização explícita.
- [x] Login/registro retornam apenas o token de acesso; dados do usuário somente em `GET /auth/me`.
- [x] Tarefa 1 marcada como concluída em `docs/tarefas.md`.

## Tarefa 2 — Bootstrap do monorepo e toolchain

**Status:** Concluída
**Branch:** `feat/monorepo-bootstrap`
**Dependências:** Tarefa 1

**Objetivo:** base executável do workspace.

**Escopo:**

- `pnpm-workspace.yaml` (`apps/*`, `packages/*`), `package.json` raiz (scripts Turbo), `turbo.json` (`dev`, `build`, `lint`, `typecheck`, `test`, `format`).
- `.gitignore`, `.nvmrc`/engine (opcional), `.env.example` raiz.
- `docker-compose.yml` com PostgreSQL (volume, porta, credenciais de dev).
- Base de TS/lint/formatação do workspace; atualizar `docs/code-style.md` se necessário.
- Instalar skills do Drizzle com `pnpm exec drizzle-kit skills` (após dependência disponível) e commitar o resultado gerado.

**Critérios de aceite:**

- [x] `pnpm install` funciona na raiz.
- [x] `docker compose up -d` sobe o PostgreSQL local.
- [x] `pnpm -r lint`, `pnpm -r typecheck` e `pnpm -r build` executam com apps/pacotes mínimos.
- [x] `.env.example` documenta as variáveis necessárias (banco, `JWT_SECRET`, etc.).
- [x] Skills do Drizzle instaladas/atualizadas e arquivos resultantes commitados.
- [x] Formatação disponível por `pnpm format`.

## Tarefa 3 — Pacotes compartilhados (`tsconfig` e `schemas`)

**Status:** Concluída
**Branch:** `feat/shared-packages`
**Dependências:** Tarefa 2

**Objetivo:** contratos reutilizáveis entre web e API.

**Escopo:**

- `packages/tsconfig`: `base.json`, `node.json`, `react.json` (ou equivalente).
- `packages/schemas`: Zod + tipos inferidos para auth, task, settings e common; exportação por `index.ts`.
- Build/typecheck do pacote e importação como `@todo/schemas` e `@todo/tsconfig`.

**Critérios de aceite:**

- [x] Apps/pacotes importam `@todo/schemas` e `@todo/tsconfig`.
- [x] Schemas cobrem os campos e limites de `docs/data-model.md`/`docs/regras-de-negocio.md` (pomodoros >= 0, minutos > 0, título obrigatório, senha mínima de 8 caracteres etc.).
- [x] `pnpm -r typecheck` passa.
- [x] Sem duplicação de contrato entre front e back para entidades principais.

## Tarefa 4 — API bootstrap, DB e infraestrutura

**Status:** Pendente
**Branch:** `feat/api-bootstrap-db`
**Dependências:** Tarefas 2 e 3

**Objetivo:** API Fastify rodando com Swagger, Zod e Drizzle conectados.

**Escopo:**

- `apps/api` com estrutura em camadas: `server.ts`, `app.ts`, `env.ts` (Zod).
- Plugins: Swagger + Swagger UI em `/docs`, CORS, `fastify-type-provider-zod`.
- Conexão `pg` + Drizzle, `drizzle.config.ts`, schema Drizzle (`users`, `tasks`, `settings`), migration inicial.
- `GET /health`.
- Handler de erro padrão (`AppError` + erros de validação Zod) no formato de `docs/api.md`.
- Scripts: `dev`, `build`, `test`, `db:generate`, `db:migrate`, `db:studio`.

**Critérios de aceite:**

- [ ] `pnpm --filter api dev` sobe a API; `GET /health` responde `{ "status": "ok" }`.
- [ ] Swagger UI acessível em `/docs` com as rotas documentadas.
- [ ] Migration roda em banco limpo (Docker Compose + migrate).
- [ ] Env inválida falha com mensagem clara.
- [ ] `pnpm --filter api typecheck` e `build` passam.

## Tarefa 5 — API: autenticação

**Status:** Pendente
**Branch:** `feat/api-auth`
**Dependências:** Tarefa 4

**Objetivo:** cadastro/login/me com JWT simples de 7 dias.

**Escopo:**

- Módulo `auth` (routes/controller/service/repository).
- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`.
- Hash de senha, emissão de JWT (`exp` 7 dias) e guard/decorator de usuário autenticado.
- Criação das configurações padrão no registro.
- Testes TDD para regras de service.

**Critérios de aceite:**

- [ ] Register cria o usuário e retorna **apenas** `{ accessToken }`; `password_hash` nunca é exposto.
- [ ] Login válido retorna **apenas** `{ accessToken }`; login inválido retorna 401 genérico.
- [ ] `GET /auth/me` exige Bearer válido e retorna `{ user }` (único endpoint com dados do usuário).
- [ ] Token expira em 7 dias (config/claim verificável).
- [ ] Logout retorna 204 (sem revogação no servidor).
- [ ] Testes de service passam; `typecheck`/`build` passam; rotas no Swagger.

## Tarefa 6 — API: configurações do usuário

**Status:** Pendente
**Branch:** `feat/api-settings`
**Dependências:** Tarefa 5

**Objetivo:** persistir configurações do Pomodoro por usuário.

**Escopo:**

- Módulo `settings` (routes/controller/service/repository).
- `GET /settings` (retorna defaults e cria se ausente) e `PUT /settings` (upsert do objeto completo).
- Validação Zod com limites definidos em `docs/regras-de-negocio.md`.
- Testes TDD para regras de service.

**Critérios de aceite:**

- [ ] Usuário autenticado obtém/atualiza apenas as próprias configurações.
- [ ] `PUT /settings` persiste e retorna valores normalizados.
- [ ] Dados inválidos retornam 400 com erro padronizado.
- [ ] Testes de service passam; rotas no Swagger.

## Tarefa 7 — API: tarefas

**Status:** Pendente
**Branch:** `feat/api-tasks`
**Dependências:** Tarefa 5 (e schema DB da Tarefa 4)

**Objetivo:** CRUD de tarefas persistidas por usuário, com reordenação e importação.

**Escopo:**

- Módulo `tasks` (routes/controller/service/repository).
- `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PUT/PATCH /tasks/:id`, `DELETE /tasks/:id`.
- `PATCH /tasks/reorder` com os IDs completos na nova ordem.
- `POST /tasks/import` (importação atômica para migração; 409 se o usuário já tiver tarefas).
- Regras de posse: usuário não acessa tarefa de outro (404).
- Testes TDD para regras de service.

**Critérios de aceite:**

- [ ] CRUD completo funciona para o usuário autenticado.
- [ ] Tarefa de outro usuário retorna 404.
- [ ] Reordenação valida os IDs e persiste posições 0..N-1.
- [ ] `POST /tasks/import` importa tudo em transação somente se a conta não tiver tarefas; caso contrário retorna 409 sem importar nada.
- [ ] Validação Zod cobre campos e limites.
- [ ] Testes de service passam; rotas no Swagger.

## Tarefa 8 — Web bootstrap e shell mobile-first

**Status:** Pendente
**Branch:** `feat/web-bootstrap`
**Dependências:** Tarefas 2 e 3

**Objetivo:** app React/Tailwind pronto com layout base.

**Escopo:**

- `apps/web` com Vite + React + TS + Tailwind.
- Estrutura em camadas (`app/`, `pages/`, `features/`, `components/`, `services/`, `storage/`, `lib/`, `styles/`).
- Shell da tela principal pt-BR (header, timer, tarefas/configurações) mobile-first.
- Cliente `fetch` base em `services/api/client.ts` e `VITE_API_URL`.

**Critérios de aceite:**

- [ ] `pnpm --filter web dev` roda e exibe a UI base.
- [ ] Layout responsivo mobile-first (funciona em 360px e desktop).
- [ ] `pnpm --filter web typecheck` e `build` passam.
- [ ] Nenhuma chamada desnecessária ao backend no modo visitante.

## Tarefa 9 — Web: timer Pomodoro (visitante)

**Status:** Pendente
**Branch:** `feat/web-timer`
**Dependências:** Tarefa 8 (e contratos da Tarefa 3)

**Objetivo:** timer completo no estilo Pomofocus.

**Escopo:**

- Modos foco/pausa curta/pausa longa, contagem regressiva, start/pause/reset/skip.
- Configurações do timer (durações, intervalo de pausa longa, auto-start).
- Tarefa ativa exibida no timer; incremento de pomodoro concluído ao finalizar foco.
- Som/notificação ao fim do ciclo, com fallback seguro para permissão de notificação.
- Estado em memória + estado mínimo/preferências persistidos em `localStorage` (visitante).

**Critérios de aceite:**

- [ ] Troca de modo e contagem funcionam corretamente.
- [ ] Auto-start respeita a configuração.
- [ ] Pausa longa ocorre conforme o intervalo configurado.
- [ ] Ao concluir foco com tarefa ativa, `completedPomos` da tarefa atualiza.
- [ ] Reload mantém configurações/dados do visitante.
- [ ] UI pt-BR, mobile-first.

## Tarefa 10 — Web: tarefas e configurações (visitante/localStorage)

**Status:** Pendente
**Branch:** `feat/web-tasks-settings-guest`
**Dependências:** Tarefas 8, 9 e 3

**Objetivo:** CRUD de tarefas e configurações no modo visitante.

**Escopo:**

- Lista de tarefas: criar, editar, excluir, marcar concluída, selecionar ativa, reordenar e estimativa/concluídos.
- Formulário de configurações com `react-hook-form` + `zodResolver`.
- Persistência em `localStorage` versionado com as chaves de `docs/data-model.md`.
- Interface de store desacoplada, preparada para o provider autenticado.

**Critérios de aceite:**

- [ ] CRUD de tarefas funciona no visitante e persiste após reload.
- [ ] Configurações validam com Zod e persistem após reload.
- [ ] Nenhuma requisição de tasks/settings é enviada ao backend no modo visitante.
- [ ] Dados inválidos no `localStorage` caem nos defaults sem quebrar a UI.
- [ ] Reset/estado inicial usa os defaults documentados.

## Tarefa 11 — Web: autenticação e migração localStorage -> banco

**Status:** Pendente
**Branch:** `feat/web-auth-migration`
**Dependências:** Tarefas 5, 6, 7 e 10

**Objetivo:** login/registro e sincronização dos dados locais para a conta.

**Escopo:**

- Telas/modais de login e registro (RHF + Zod).
- Armazenamento do token (7 dias) e sessão via `GET /auth/me`.
- Provider autenticado para tasks/settings via API (`fetch`).
- Migração no login/registro conforme `docs/regras-de-negocio.md`.
- Logout limpa a sessão local (não apaga dados do servidor).

**Critérios de aceite:**

- [ ] Registro/login autenticam usando apenas `{ accessToken }`; dados do usuário vêm de `GET /auth/me`.
- [ ] Com dados guest no `localStorage`, login/registro migra configurações (`PUT /settings`) e importa tarefas via `POST /tasks/import` quando a conta não tem tarefas.
- [ ] Após migração bem-sucedida, chaves guest são limpas e a UI passa a usar a API.
- [ ] Em falha de migração, dados locais não são perdidos e o usuário vê erro acionável com possibilidade de nova tentativa.
- [ ] Logout encerra a sessão no front; modo visitante volta a usar o `localStorage` sem exibir dados da conta.
- [ ] Fluxos principais mobile-first e pt-BR.

## Tarefa 12 — Polimento, QA e documentação final

**Status:** Pendente
**Branch:** `feat/polish-docs-final`
**Dependências:** Tarefas 1–11

**Objetivo:** estabilizar e alinhar docs ao implementado.

**Escopo:**

- Ajustes de UX (loading/erro/vazio), acessibilidade básica e responsividade.
- Revisão de sons/notificações e edge cases do timer (aba em background, troca de modo).
- Atualizar `docs/api.md`, `docs/regras-de-negocio.md`, `docs/architecture.md`, `docs/tarefas.md` e `README.md` com diferenças da implementação.
- Conferência final de comandos no `AGENTS.md`.

**Critérios de aceite:**

- [ ] `pnpm -r lint`, `pnpm -r typecheck`, `pnpm -r test` e `pnpm -r build` passam.
- [ ] Fluxo visitante: criar tarefa/configurar timer/recarregar mantém dados locais.
- [ ] Fluxo autenticado: dados persistem no banco e recarregam em nova sessão.
- [ ] Migração localStorage -> banco validada manualmente (conta sem tarefas / conta com tarefas).
- [ ] Docs refletem o comportamento real; sem segredos/arquivos gerados commitados.

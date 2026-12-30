# Divisão de tarefas

Cada tarefa corresponde a uma branch e uma PR. O fluxo de branches, commits, PR automática e merge somente com autorização está em `AGENTS.md`. Uma tarefa só é considerada concluída quando seus critérios de aceite forem atendidos e a PR for aberta.

Status possíveis: `Concluída`, `Pendente`.

## Resumo

| #   | Tarefa                                                          | Branch                          | Dependências | Status    |
| --- | --------------------------------------------------------------- | ------------------------------- | ------------ | --------- |
| 1   | Documentação base do projeto                                    | `feat/docs-base`                | —            | Concluída |
| 2   | Bootstrap do monorepo e toolchain                               | `feat/monorepo-bootstrap`       | 1            | Concluída |
| 3   | Pacotes compartilhados (`tsconfig` e `schemas`)                 | `feat/shared-packages`          | 2            | Concluída |
| 4   | API bootstrap, DB e infraestrutura                              | `feat/api-bootstrap-db`         | 2, 3         | Concluída |
| 5   | Web bootstrap: estrutura React, estilos base e home placeholder | `feat/web-bootstrap`            | 2, 3         | Concluída |
| 6   | Autenticação fullstack                                          | `feat/auth-fullstack`           | 4, 5         | Pendente  |
| 7   | Configurações e Timer fullstack                                 | `feat/settings-timer-fullstack` | 6            | Pendente  |
| 8   | Tarefas e migração fullstack                                    | `feat/tasks-fullstack`          | 6, 7         | Pendente  |
| 9   | Polimento, QA e documentação final                              | `feat/polish-docs-final`        | 1–8          | Pendente  |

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

**Status:** Concluída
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

- [x] `pnpm --filter api dev` sobe a API; `GET /health` responde `{ "status": "ok" }`.
- [x] Swagger UI acessível em `/docs` com as rotas documentadas.
- [x] Migration roda em banco limpo (Docker Compose + migrate).
- [x] Env inválida falha com mensagem clara.
- [x] `pnpm --filter api typecheck` e `build` passam.

## Tarefa 5 — Web bootstrap: estrutura React, estilos base e home placeholder

**Status:** Concluída
**Branch:** `feat/web-bootstrap`
**Dependências:** Tarefas 2 e 3

**Objetivo:** app React/Tailwind com estrutura base, estilos configurados e home placeholder.

**Escopo:**

- `apps/web` com Vite + React + TS + Tailwind CSS, substituindo o placeholder mínimo; scripts `dev`, `build`, `lint`, `typecheck`; alias `@/` para `src/`.
- Estrutura de pastas alvo (`app/`, `pages/`, `features/`, `components/`, `services/api/`, `storage/`, `hooks/`, `lib/`, `styles/`) sem implementações de features.
- Configuração básica de estilos: tokens de cores (paleta inspirada no Pomofocus), tipografia (família e escala), espaçamento, raios e estilos globais; Tailwind configurado com esses tokens.
- Página home simples (`pages/HomePage.tsx`) com conteúdo placeholder em pt-BR, mobile-first (360px e desktop).
- Sem cliente de API, storage ou lógica de timer, tarefas e auth nesta tarefa.

**Critérios de aceite:**

- [x] `pnpm --filter web dev` sobe e exibe a home placeholder.
- [x] Estrutura de pastas criada e alinhada a `docs/architecture.md`.
- [x] Tokens de cores, tipografia e estilos globais aplicados e Tailwind configurado.
- [x] Layout mobile-first funcional em 360px e desktop.
- [x] `pnpm --filter web lint`, `typecheck` e `build` passam.
- [x] Nenhuma chamada à API e nenhuma implementação de timer, tarefas ou auth.

## Tarefa 6 — Autenticação fullstack

**Status:** Pendente
**Branch:** `feat/auth-fullstack`
**Dependências:** Tarefas 4 e 5

**Objetivo:** cadastro/login/me com JWT de 7 dias na API e sessão de usuário no frontend.

**Escopo:**

- API: módulo `auth` (routes/controller/service/repository) com `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`; hash de senha, emissão de JWT (`exp` 7 dias), guard/decorator de usuário autenticado e criação das configurações padrão no registro; TDD estrito nas regras de service.
- Web: cliente `fetch` centralizado em `services/api/client.ts` com `VITE_API_URL`; telas/modais de login e registro com `react-hook-form` + `zodResolver` usando `@todo/schemas`; armazenamento do token (7 dias), restauração de sessão via `GET /auth/me` e logout limpando a sessão local.
- Sem migração de dados locais nesta tarefa (ver Tarefa 8).

**Critérios de aceite:**

- [ ] Register cria o usuário e retorna **apenas** `{ accessToken }`; `password_hash` nunca é exposto.
- [ ] Login válido retorna **apenas** `{ accessToken }`; login inválido retorna 401 genérico.
- [ ] `GET /auth/me` exige Bearer válido e retorna `{ user }` (único endpoint com dados do usuário).
- [ ] Token expira em 7 dias (config/claim verificável).
- [ ] Logout retorna 204 (sem revogação no servidor).
- [ ] Testes de service passam; `typecheck`/`build` passam; rotas no Swagger.
- [ ] No front, login/registro validam com Zod, exibem erros em pt-BR e a sessão é restaurada via `GET /auth/me`; logout descarta o token.
- [ ] Nenhum componente chama `fetch` diretamente; todo acesso HTTP passa pelo cliente central.
- [ ] Fluxos de auth mobile-first e em pt-BR.

## Tarefa 7 — Configurações e Timer fullstack

**Status:** Pendente
**Branch:** `feat/settings-timer-fullstack`
**Dependências:** Tarefa 6

**Objetivo:** persistir configurações do Pomodoro por usuário na API e entregar configurações + timer funcionando para visitante e autenticado.

**Escopo:**

- API: módulo `settings` (routes/controller/service/repository) com `GET /settings` (retorna defaults e cria se ausente) e `PUT /settings` (upsert do objeto completo); validação Zod com os limites de `docs/regras-de-negocio.md`; TDD estrito nas regras de service.
- Web: interface de store desacoplada (provider visitante em `localStorage` e provider autenticado via API) para configurações; `storage` versionado com as chaves de `docs/data-model.md`; formulário de configurações com `react-hook-form` + `zodResolver`.
- Web: timer Pomodoro completo (modos foco/pausa curta/pausa longa, contagem regressiva, start/pause/reset/skip, durações/intervalo/auto-start, som e notificação com fallback seguro, estado mínimo persistido no `localStorage` do visitante).
- A seleção de tarefa ativa e o incremento de `completedPomos` ficam na Tarefa 8.

**Critérios de aceite:**

- [ ] Usuário autenticado obtém/atualiza apenas as próprias configurações; `PUT /settings` persiste e retorna valores normalizados; dados inválidos retornam 400 com erro padronizado.
- [ ] Testes de service passam; `typecheck`/`build` passam; rotas no Swagger.
- [ ] Visitante persiste configurações e estado mínimo do timer apenas no `localStorage`, sem chamar `/settings`.
- [ ] Configurações validam com Zod, persistem após reload e dados inválidos no `localStorage` caem nos defaults sem quebrar a UI.
- [ ] Timer: troca de modo e contagem corretas; auto-start respeitado; pausa longa conforme intervalo; som/notificação ao fim do ciclo com fallback.
- [ ] Reload mantém configurações/dados do visitante; UI pt-BR e mobile-first.

## Tarefa 8 — Tarefas e migração fullstack

**Status:** Pendente
**Branch:** `feat/tasks-fullstack`
**Dependências:** Tarefas 6 e 7

**Objetivo:** CRUD de tarefas por usuário na API, gestão de tarefas no frontend (visitante e autenticado) e migração `localStorage -> banco`.

**Escopo:**

- API: módulo `tasks` (routes/controller/service/repository) com `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PUT/PATCH /tasks/:id`, `DELETE /tasks/:id`, `PATCH /tasks/reorder` e `POST /tasks/import` (importação atômica, 409 se o usuário já tiver tarefas); regras de posse (404 para tarefa de outro usuário); TDD estrito nas regras de service.
- Web: criar, editar, excluir, marcar concluída, selecionar ativa, reordenar e estimativa/concluídos; persistência no `localStorage` versionado para visitante e via API para autenticado usando a store desacoplada; integração da tarefa ativa com o timer e incremento de `completedPomos` ao concluir foco.
- Web: migração `localStorage -> banco` no login/registro conforme `docs/regras-de-negocio.md` (`PUT /settings`, `POST /tasks/import`, limpeza das chaves só em sucesso, erro acionável com nova tentativa, dados locais preservados em falha).

**Critérios de aceite:**

- [ ] CRUD completo funciona para o usuário autenticado; tarefa de outro usuário retorna 404.
- [ ] Reordenação valida os IDs e persiste posições 0..N-1; `POST /tasks/import` importa tudo em transação somente se a conta não tiver tarefas (caso contrário retorna 409 sem importar nada).
- [ ] Validação Zod cobre campos e limites; testes de service passam; rotas no Swagger.
- [ ] CRUD de tarefas funciona no visitante e persiste após reload, sem requisições de tasks/settings ao backend.
- [ ] Ao concluir foco com tarefa ativa, `completedPomos` da tarefa atualiza.
- [ ] Com dados guest no `localStorage`, login/registro migra configurações (`PUT /settings`) e importa tarefas via `POST /tasks/import` quando a conta não tem tarefas.
- [ ] Após migração bem-sucedida, chaves guest são limpas e a UI passa a usar a API; em falha, dados locais não são perdidos e o usuário vê erro acionável com possibilidade de nova tentativa.
- [ ] Após logout, o modo visitante volta a usar o `localStorage` sem exibir dados da conta.

## Tarefa 9 — Polimento, QA e documentação final

**Status:** Pendente
**Branch:** `feat/polish-docs-final`
**Dependências:** Tarefas 1–8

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

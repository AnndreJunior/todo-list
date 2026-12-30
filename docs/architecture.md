# Arquitetura

## Stack

- **Monorepo**: pnpm workspaces + Turborepo.
- **Web** (`apps/web`): React + TypeScript + Vite + Tailwind CSS, `react-hook-form` + Zod e `fetch` nativo.
- **API** (`apps/api`): Fastify + TypeScript, Zod com `fastify-type-provider-zod`, Swagger (`@fastify/swagger` + Swagger UI), PostgreSQL + Drizzle ORM.
- **Compartilhado** (`packages/`): pacotes por responsabilidade, como `packages/schemas` e `packages/tsconfig`.
- **Banco local**: PostgreSQL via `docker-compose.yml`.

## Estrutura de pastas (alvo)

```text
/
  apps/
    web/                      # React + Vite + Tailwind
      src/
        app/                  # bootstrap, providers e rotas
        pages/                # composição de telas
        features/             # timer, tasks, settings, auth
        components/           # UI reutilizável
        services/api/         # cliente fetch + APIs por domínio
        storage/              # localStorage tipado (visitante)
        hooks/                # hooks compartilhados
        lib/                  # utilitários e reexports de schemas
        styles/               # Tailwind
    api/                      # Fastify
      src/
        server.ts             # start/listen
        app.ts                # buildFastify + plugins/rotas
        env.ts                # validação de variáveis de ambiente com Zod
        plugins/              # swagger, cors, auth, zod type provider
        db/
          index.ts            # conexão pg + Drizzle
          schema/             # schema Drizzle
          migrations/         # migrations geradas pelo Drizzle Kit
        modules/
          <dominio>/          # auth, tasks, settings
        shared/               # AppError, handler de erros, guards
  packages/
    tsconfig/                 # tsconfig base (base/node/react)
    schemas/                  # schemas e tipos Zod compartilhados
  docker-compose.yml
  pnpm-workspace.yaml
  turbo.json
  package.json
  .env.example
```

## Backend — camadas

Cada módulo de domínio em `apps/api/src/modules/<dominio>/` segue o fluxo:

```text
route (HTTP + schema Zod/Swagger)
  -> controller (adapta request/response)
    -> service (regras de negócio; lança AppError)
      -> repository (acesso ao PostgreSQL via Drizzle)
```

- **routes**: definem método, path, schemas de entrada/saída (Zod) e documentação Swagger; não contêm regra de negócio.
- **controller**: valida/converte dados já validados e chama o service; não acessa banco.
- **service**: concentra regras de negócio, ownership e validações de domínio.
- **repository**: único ponto de acesso ao banco via Drizzle.
- **shared/errors**: `AppError` e handler global padronizam respostas de erro (ver `docs/api.md`).
- **auth guard**: valida Bearer token JWT (7 dias) e injeta o usuário autenticado nas rotas protegidas.

Módulos previstos: `auth`, `settings`, `tasks`. `GET /health` fica fora dos módulos de domínio.

## Frontend — camadas

- **app/pages**: bootstrap, providers e composição da tela principal.
- **features**: cada funcionalidade (`timer`, `tasks`, `settings`, `auth`) agrupa componentes, hooks e contexto próprios.
- **components**: componentes de UI reutilizáveis, sem regra de negócio.
- **services/api**: único lugar que usa `fetch`; cliente base com base URL, headers, JSON e tratamento de erro.
- **storage**: leitura/escrita tipada e versionada do `localStorage` para o modo visitante.
- **lib**: utilitários e reexports dos schemas de `@todo/schemas`.

A UI consome tarefas/configurações por hooks/contextos e uma interface de store desacoplada:

- **Visitante**: provider que lê/escreve apenas no `localStorage`, sem chamar a API.
- **Autenticado**: provider que consome `/tasks` e `/settings` via `fetch` com Bearer token.

Ao autenticar com dados de visitante presentes, o front executa a migração descrita em `docs/regras-de-negocio.md`.

## Fluxo de migrations (Drizzle)

- Configuração: `apps/api/drizzle.config.ts` e schema em `apps/api/src/db/schema/`.
- Gerar migration: `pnpm --filter api db:generate`.
- Aplicar migrations: `pnpm --filter api db:migrate`.
- Inspecionar banco: `pnpm --filter api db:studio`.
- Migrations geradas não devem ser editadas manualmente.

## Comandos de rotina

| Ação                         | Comando                        |
| ---------------------------- | ------------------------------ |
| Subir PostgreSQL local       | `docker compose up -d`         |
| Instalar dependências        | `pnpm install`                 |
| Rodar web + API em dev       | `pnpm dev`                     |
| Build de todos os workspaces | `pnpm -r build`                |
| Lint                         | `pnpm -r lint`                 |
| Typecheck                    | `pnpm -r typecheck`            |
| Testes                       | `pnpm -r test`                 |
| Formatação                   | `pnpm format`                  |
| Rodar apenas a API           | `pnpm --filter api dev`        |
| Rodar apenas o web           | `pnpm --filter web dev`        |
| Instalar skills do Drizzle   | `pnpm exec drizzle-kit skills` |

Os scripts da raiz, da API e do frontend estão disponíveis. As features de domínio da API e do frontend entram nas Tarefas 6–8.

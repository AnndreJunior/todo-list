# Estilo de código

Convenções para manter o código consistente entre os apps do monorepo. Detalhes de arquitetura e regras ficam em `docs/architecture.md` e `docs/regras-de-negocio.md`.

## Idioma

- Documentação, UI, mensagens de erro e commits/PRs em pt-BR.
- Identificadores de código (arquivos, variáveis, funções, tipos) em inglês.
- Colunas do banco em `snake_case`; campos JSON/TS em `camelCase`.

## Nomeação

- **API**: arquivos em kebab-case com sufixo de camada: `auth.routes.ts`, `auth.controller.ts`, `auth.service.ts`, `auth.repository.ts`; schemas de rota no próprio módulo ou em `@todo/schemas`.
- **Web**:
  - componentes em PascalCase: `TimerDisplay.tsx`, `TaskItem.tsx`;
  - hooks em camelCase com prefixo `use`: `useTimer.ts`;
  - contextos em kebab-case: `timer-context.tsx`;
  - pastas de features em kebab-case: `features/tasks/`.
- **Pacotes**: `packages/<nome>` em kebab-case; importação por escopo `@todo/<nome>` (ex.: `@todo/schemas`).
- Constantes e variáveis de ambiente em `UPPER_SNAKE_CASE`.

## Imports

- Usar aliases de path em vez de caminhos relativos profundos (`@/` para `src/` em cada app; `@todo/*` para pacotes).
- Usar `import type` para tipos.
- Schemas e tipos de domínio compartilhados vêm de `@todo/schemas`; não duplicar contratos entre web e API.
- Web: componentes não importam `fetch`/`services/api` diretamente; consomem hooks/contextos. `services/api` é o único lugar com chamadas HTTP, e `storage` o único com `localStorage`.

## Módulos e camadas

- **API**: `route -> controller -> service -> repository`.
  - `route`: método, path, schema Zod (request/response) e Swagger.
  - `controller`: adapta HTTP e chama service; sem regra de negócio.
  - `service`: regras de negócio, ownership e validações de domínio; não acessa Drizzle diretamente.
  - `repository`: único acesso ao banco via Drizzle; não contém regra de negócio.
  - `modules/<dominio>/` agrupa as camadas do domínio.
- **Web**: `features/<dominio>/` agrupa componentes, hooks e contexto; `components/` é UI reutilizável sem regra de negócio; `pages/` compõe a tela; `app/` faz bootstrap/providers.
- Schemas Zod de entrada/saída da API são a fonte de verdade e alimentam o Swagger via `fastify-type-provider-zod`.
- Drizzle: schema em `apps/api/src/db/schema/`, migrations em `apps/api/src/db/migrations/` geradas pelo Drizzle Kit e não editadas manualmente.

## Validação

- Zod em todas as bordas: corpo, params, query e resposta das rotas da API; formulários e dados do `localStorage` no front.
- No front, formulários usam `react-hook-form` com `zodResolver` e os schemas de `@todo/schemas`.
- Dados lidos do `localStorage` são validados com Zod; valores inválidos/ausentes caem nos defaults.
- Não confiar em validação apenas do cliente; o backend revalida tudo.

## Tratamento de erros

- API: erros de negócio/esperados via `AppError` (campos `statusCode`, `code`, `message` e `details` opcional), em `apps/api/src/shared/errors.ts`.
- Validação Zod na API retorna 400 (`VALIDATION_ERROR`); autenticação 401 (`UNAUTHORIZED`); não encontrado 404 (`NOT_FOUND`); conflito 409 (`CONFLICT`).
- Formato de resposta de erro padronizado em `docs/api.md`; nunca expor stack trace, SQL ou hash de senha.
- Web: cliente `fetch` central trata erros e expõe mensagens amigáveis em pt-BR; erros de rede/servidor exibem estado de erro acionável.

## Testes

- API: TDD estrito em domínio/services (teste antes, falha por ausência de implementação, depois implementação). Controllers, rotas e repositories: implementar primeiro e testar depois.
- Web: seguir o padrão definido na tarefa; quando houver testes, cobrir regras de timer/store e fluxos principais.
- Usar banco de teste isolado (nunca o banco de produção); a suíte atual da API usa `node:test` e testa a aplicação via `fastify.inject`.

## Formatação

- A base de TS fica em `packages/tsconfig` (`@todo/tsconfig`: `base.json`, `node.json` e `react.json`); os apps e pacotes estendem esses arquivos. ESLint (flat config em `eslint.config.mjs`) e Prettier (`.prettierrc.json`) ficam na raiz do workspace.
- Após criar/editar arquivos, rodar `pnpm format` e corrigir apontamentos de `pnpm -r lint` e `pnpm -r typecheck`.
- Seguir a configuração do projeto (Prettier/ESLint) em vez de formatar manualmente.
- Evitar comentários óbvios; quando necessários, explicar o "porquê" em pt-BR.

## UI

- pt-BR e mobile-first; layout funcional a partir de 360px e adaptado para desktop.
- Componentes acessíveis: labels em inputs, foco visível, navegação por teclado e `aria-*` quando necessário.

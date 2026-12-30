# AGENTS.md

## Projeto

Todo list com timer Pomodoro inspirado no Pomofocus. Visitantes usam apenas `localStorage`; usuários autenticados persistem tarefas e configurações no PostgreSQL e migram os dados locais no login/registro.
O workspace foi bootstrapado na Tarefa 2 com apps/pacotes mínimos para validar o toolchain; o frontend (React + Vite + Tailwind) foi bootstrapado na Tarefa 5, a API é bootstrapada na Tarefa 4 e as features são implementadas em tarefas fullstack (Tarefas 6–8). Fonte de verdade em `docs/`: `docs/architecture.md`, `docs/regras-de-negocio.md`, `docs/data-model.md`, `docs/code-style.md`, `docs/api.md`, `docs/tarefas.md`. Visão geral em `README.md`.

## Comandos

Disponíveis após o bootstrap do workspace (Tarefa 2); scripts específicos de API/web/banco serão completados nas tarefas seguintes.

- Instalar: `pnpm install`
- Dev: `pnpm dev` (web em Vite; API placeholder até a Tarefa 4)
- Build: `pnpm -r build`
- Lint: `pnpm -r lint`
- Formatação: `pnpm format` (executar após criar/editar arquivos)
- Typecheck: `pnpm -r typecheck`
- Testes: `pnpm -r test` (filtrar por workspace com `pnpm --filter <app> test`; runner definido nas tarefas de API/web)
- Banco local: `docker compose up -d`
- Migrations da API: `pnpm --filter api db:generate`, `pnpm --filter api db:migrate`, `pnpm --filter api db:studio` (previstos para a Tarefa 4)
- Skills do Drizzle: `pnpm exec drizzle-kit skills` (já executado na Tarefa 2; skill em `.agents/skills/drizzle`)

## Idioma e commits

- Documentação, UI, mensagens de erro e commits/PRs em pt-BR.
- Identificadores de código (variáveis, funções, tipos, arquivos) em inglês.
- Conventional Commits em pt-BR: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.
- Commits são permitidos diretamente, sem pedir revisão prévia.
- Não commitar arquivos fora do escopo da tarefa; nunca commitar `.env`, credenciais, `node_modules` ou artefatos de build.

## Git e PR

- Uma branch por tarefa: `feat/<slug>` ou `fix/<slug>`.
- Ao concluir a tarefa: rodar as verificações aplicáveis, commitar, fazer push e **abrir a PR automaticamente** com GitHub CLI (`gh pr create`).
- O corpo da PR deve conter contexto, o que foi feito, como testar, verificações e observações (modelo da skill `fluxo-pr`).
- **Merge na `main` somente com autorização explícita do usuário.** Nunca fazer merge por conta própria.
- Se `gh` não estiver autenticado ou o remoto não existir, avisar e parar.

## Convenções críticas

- Ler `docs/` antes de implementar e atualizar o documento dono quando uma regra, endpoint ou decisão mudar; não duplicar conteúdo entre docs.
- Arquitetura em camadas: na API, `routes -> controller -> service -> repository`; regra de negócio fica em `service` e acesso a banco apenas em `repository`.
- Validação com Zod nas bordas; schemas/tipos compartilhados em `packages/schemas` (`@todo/schemas`) e configs TS em `packages/tsconfig` (`@todo/tsconfig`).
- Front consome a API com `fetch` nativo (sem axios), centralizado em `services/api`; formulários usam `react-hook-form` + `zodResolver`.
- Visitante nunca chama endpoints de tasks/settings; persiste somente em `localStorage` versionado.
- Migração `localStorage -> banco` no login/registro segue `docs/regras-de-negocio.md`; não limpar dados locais em falha parcial.
- Erros de negócio na API via `AppError`; resposta de erro padronizada em `docs/api.md`.
- TDD estrito para domínio/services da API; nas demais camadas, implementar primeiro e testar depois.
- UI em pt-BR e mobile-first.

## Armadilhas

- `apps/api` é placeholder mínimo da Tarefa 2 até o bootstrap da Tarefa 4; `apps/web` já tem bootstrap React/Vite/Tailwind (Tarefa 5), mas ainda sem features (timer, tarefas, auth), que entram nas tarefas fullstack seguintes.
- `pnpm exec drizzle-kit skills` altera arquivos de skills do projeto; executar quando atualizar o Drizzle Kit e commitar o resultado.
- Migrations geradas pelo Drizzle Kit não devem ser editadas manualmente.

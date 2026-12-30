# Todo List + Pomodoro

Aplicação de lista de tarefas com timer Pomodoro inspirado no Pomofocus. Usuários podem usar sem conta (dados apenas no `localStorage` do navegador) ou criar uma conta para persistir tarefas e configurações no PostgreSQL. Ao autenticar, os dados locais do visitante são migrados para a conta.

## Tecnologias

- **Monorepo**: pnpm + Turborepo
- **Web**: React, TypeScript, Vite, Tailwind CSS, React Hook Form, Zod, `fetch` nativo
- **API**: Fastify, TypeScript, PostgreSQL, Drizzle ORM, Zod, `fastify-type-provider-zod`, Swagger
- **Compartilhado**: `packages/schemas` (Zod) e `packages/tsconfig`

## Status

Tarefas 1–3 concluídas (documentação base, bootstrap do monorepo e pacotes compartilhados) e Tarefa 5 concluída (bootstrap do frontend com React, Vite e Tailwind). Em seguida vêm o bootstrap da API/banco (Tarefa 4) e as features fullstack (Tarefas 6–8); o app `api` ainda é um placeholder mínimo e o `web` exibe a home placeholder.

## Como executar

```sh
# 1. Subir o PostgreSQL local
docker compose up -d

# 2. Instalar dependências
pnpm install

# 3. Rodar migrations da API
pnpm --filter api db:migrate

# 4. Rodar web e API em desenvolvimento
pnpm dev
```

A UI ficará disponível no endereço informado pelo Vite e a API conforme `VITE_API_URL`/porta configurada. Consulte `docs/` para detalhes.

## Documentação

- [Arquitetura](docs/architecture.md)
- [Modelo de dados](docs/data-model.md)
- [Regras de negócio](docs/regras-de-negocio.md)
- [Estilo de código](docs/code-style.md)
- [API](docs/api.md)
- [Divisão de tarefas](docs/tarefas.md)

## Idioma

UI, documentação e mensagens em português do Brasil. O layout é mobile-first.

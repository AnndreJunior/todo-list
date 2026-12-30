---
name: AGENTS.md
description: Cria ou atualiza o AGENTS.md de um repositório como guia compacto e acionável para sessões futuras do OpenCode. Use ao pedir para criar, revisar ou atualizar o AGENTS.md, ou quando uma regra/comando que agentes esquecem precisa ser documentado no repositório.
---

# Criar ou atualizar AGENTS.md

## Objetivo

Produzir um `AGENTS.md` curto, específico e acionável. Cada linha deve responder:
**"um agente provavelmente erraria isso sem ajuda?"** Se a resposta for não, deixe de fora.

Regras de negócio, arquitetura, modelagem, estilo de código e API **não** ficam no
`AGENTS.md`: ficam em `docs/` e são apenas referenciadas.

## Fluxo

1. **Investigar as fontes de maior valor antes de escrever:**
   - `README*`, manifests raiz, workspace config, lockfiles
   - configs de build, teste, lint, formatter, typecheck e codegen
   - workflows de CI e pre-commit / task runner
   - `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.cursorrules`, `.github/copilot-instructions.md`
   - `opencode.json(c)` e `.opencode/` do projeto
   - pasta `docs/` (arquitetura, regras de negócio, modelo de dados, code-style, API)
   - `git log` recente para estilo de commits, branches e idioma
2. **Respeitar o foco do usuário.** Se ele passou restrições ou pontos específicos, eles têm prioridade sobre o restante.
3. **Não inventar.** Se uma regra de negócio, comando, fluxo de revisão ou convenção não estiver nas fontes, perguntar antes de escrever.
4. **Separar responsabilidades.**
   - `AGENTS.md` → comportamento e workflow do agente.
   - `docs/` → regras de negócio, arquitetura, modelos, estilo, API.
   - Linkar os docs em vez de copiar o conteúdo.
5. **Escrever ou atualizar preservando o que é útil.** Remover o que for óbvio, desatualizado, duplicado ou já documentado em outro lugar.
6. **Validar antes de terminar.**
   - Todo comando citado existe (confira `package.json`, `Makefile`, workflows).
   - Todo caminho citado existe.
   - O idioma do texto é coerente com o projeto (ex.: PT-BR no Archivum, inglês no app-clima).
   - O arquivo segue curto e escaneável (listas, seções curtas, sem parágrafos longos).
7. **Commitar só com autorização.** Se o `AGENTS.md` ou o projeto exigir revisão prévia, apresentar o resultado e esperar aprovação.

## O que normalmente entra

- Descrição curta do projeto e escopo (1–3 linhas) + onde está a fonte de verdade (`docs/architecture.md`, `docs/regras-de-negocio.md`, `docs/data-model.md`, `docs/code-style.md`, `docs/api.md`)
- Stack e comandos reais: instalar, dev, build, lint, format, typecheck, test (inclusive como filtrar um arquivo) e migrations
- Idioma do código, dos commits, das mensagens e da documentação
- Git:
  - Conventional commits e idioma das mensagens
  - Sempre pedir revisão antes de commitar (ou registrar quando o projeto permite commit direto)
  - Uma branch por funcionalidade e PR via GitHub CLI (`gh`), com descrição detalhada do que foi feito
  - Merge na `main` quando autorizado
  - Não commitar arquivos fora do escopo
- Convenções que agentes esquecem com facilidade:
  - rodar o formatter após criar/editar arquivo (ex.: `npm run format`)
  - nomes de arquivos/sufixos obrigatórios (ex.: `*_service`, kebab-case com sufixo)
  - regra de importação/alias
  - erros de negócio sempre via classe herdada de `AppError`
  - validação apenas no backend, sem `required`/`min`/`max` no HTML
- Estratégia de testes apenas no nível de comandos (ex.: como rodar um arquivo de teste), sem detalhar o fluxo de TDD
- Armadilhas reais do repositório (ex.: `node ace test --files=...` aceita um arquivo por vez; `NODE_ENV=production` desliga devDependencies)

## O que não entra

- Conhecimento genérico de framework ou linguagem
- Regras de negócio detalhadas (vão em `docs/regras-de-negocio.md`)
- Estrutura completa de pastas (vai em `docs/architecture.md`)
- Descrição longa do produto (vai no `README.md`)
- Fluxo de TDD e estratégia de testes por camada (centralizados na skill `tdd`)
- Instruções que já estão óbvias pelo código ou pelas configs

## Checklist final

- [ ] Cada linha passa no teste "um agente erraria isso sem ajuda?"
- [ ] Comandos e caminhos conferidos no repositório
- [ ] Sem duplicação com `docs/` e `README.md`
- [ ] Idioma coerente com o projeto
- [ ] Regras de revisão/commit/PR explícitas
- [ ] Nenhum commit feito sem autorização

Template em `references/template.md`.

---
name: Documentação do projeto
description: Cria e atualiza a documentação-fonte-de-verdade de um projeto (architecture.md, data-model.md, regras-de-negocio.md, code-style.md, api.md, README.md) a partir do código, de decisões já tomadas ou de informações passadas pelo usuário. Use quando pedir para criar/atualizar README ou documentar arquitetura, modelo de dados, regras de negócio, estilo de código ou API.
---

# Documentação do projeto

## Objetivo

Manter `docs/` como fonte de verdade do projeto, com documentos separados por
responsabilidade, curtos e sem duplicação, e deixar o `AGENTS.md` apontando para
eles. Também cobrir o `README.md` na raiz.

## Fluxo

1. **Inventariar o que já existe.** Ler `docs/`, `README.md`, `AGENTS.md`,
   manifests, rotas, migrations, configs e código relevante. Identificar idioma e
   convenções do projeto.
2. **Perguntar antes de assumir.** Qualquer ambiguidade sobre regras de negócio,
   escopo, entidades, stack, endpoints, nomes de pastas ou comportamento visual
   deve ser perguntada antes de escrever. Fazer perguntas objetivas e poucas por
   rodada.
3. **Escolher o conjunto mínimo de documentos** necessário para a tarefa:
   - **`docs/architecture.md`** — stack, estrutura de pastas, fluxo de migrations
     e comandos de rotina (subir banco, rodar app, testes).
   - **`docs/data-model.md`** — tabelas, campos, tipos, chaves, relações,
     normalização, perfis e permissões. Não colocar visão geral nem arquitetura.
   - **`docs/regras-de-negocio.md`** — regras de negócio, validações e exceções
     do domínio. Não misturar com visão geral/arquitetura.
   - **`docs/code-style.md`** — título, resumo curto do objetivo e convenções:
     nomeação de arquivos e pastas, sufixos, imports/aliases, formato dos
     módulos, fluxo por erros (`AppError`), tratamento de validação, comando de
     formatação obrigatório.
   - **`docs/api.md`** — endpoints, métodos, autenticação, headers, payloads,
     respostas, formato de erro e exemplos em `curl`; sumário no topo para
     facilitar a navegação.
   - **`README.md`** — nome do projeto, descrição breve, resumo das tecnologias,
     como executar (Docker Compose e/ou npm) e link para `docs/` para detalhes.
     Incluir link de demo em produção, se existir.
4. **Escrever cada documento** de forma concisa, específica do projeto, no idioma
   dele. Usar tabelas, listas e diagramas simples quando ajudarem. Não copiar
   texto genérico de template.
5. **Conectar os documentos.**
   - Referenciar `docs/` no `AGENTS.md` como fonte de verdade, sem duplicar o conteúdo.
   - Adicionar sumário em documentos longos, como `api.md`.
6. **Revisar antes de commitar.** Apresentar o que foi criado e esperar aprovação
   quando o projeto exigir revisão. Commits e PR seguem o fluxo do projeto.
7. **Manter atualizado.** Quando uma regra, endpoint ou decisão mudar, atualizar
   o documento correspondente (ex.: nova regra de negócio também entra em
   `regras-de-negocio.md`).

## Guardrails

- Não inventar regras de negócio, stack ou estrutura: extrair do código ou perguntar.
- Não duplicar o mesmo conteúdo em vários documentos: referenciar o documento dono.
- Não misturar responsabilidades:
  - visão geral e arquitetura → `architecture.md`
  - regras de negócio → `regras-de-negocio.md`
  - dados, perfis e permissões → `data-model.md`
  - estilo e convenções → `code-style.md`
  - API → `api.md`
- README é curto e prático; detalhes ficam em `docs/`.
- Não commitar sem autorização quando o projeto exigir revisão prévia.

Modelos em `references/templates.md`.

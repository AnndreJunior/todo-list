# Template de AGENTS.md

Use como ponto de partida; remova seções que não se aplicam e não deixe placeholders.

```markdown
# AGENTS.md

## Projeto
<Descrição em 1–3 linhas.> Fonte de verdade em `docs/`:
`docs/architecture.md`, `docs/regras-de-negocio.md`, `docs/data-model.md`,
`docs/code-style.md`, `docs/api.md`.

## Comandos
- Instalar: `<comando>`
- Dev: `<comando>`
- Build: `<comando>`
- Lint: `<comando>`
- Formatação: `<comando>` (executar após criar/editar arquivo)
- Typecheck: `<comando>`
- Testes: `<comando>` (filtrar arquivo: `<comando>`)
- Migrations: `<comando>`

## Idioma e commits
- Código em <idioma>; commits e mensagens em <idioma>.
- Conventional commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.
- Sempre pedir revisão antes de commitar. / Commits permitidos após revisão do usuário.

## Git e PR
- Uma branch por funcionalidade (`feat/<slug>`, `fix/<slug>`).
- Abrir PR com GitHub CLI (`gh`) detalhando o que foi feito.
- Não commitar arquivos fora do escopo da tarefa.
- Merge na `main` apenas com autorização.

## Armadilhas
- <Comando ou comportamento que agentes erram com facilidade.>
```

---
name: Fluxo de PR
description: Executa o ciclo branch → verificações → commits → push → Pull Request → merge usando GitHub CLI, seguindo as convenções do projeto. Use quando pedir para commitar, abrir PR, concluir tarefa, fazer merge, ou quando o AGENTS.md exigir branch e PR por funcionalidade.
---

# Fluxo de PR

## Objetivo

Entregar uma mudança pronta para revisão: verificações passando, commits limpos e
uma PR bem descrita, sem incluir arquivos fora do escopo. O merge só acontece
quando o usuário autorizar.

## Fluxo

1. **Ler as regras do projeto.** Conferir `AGENTS.md` e `docs/` (se existirem):
   - idioma dos commits e da PR
   - branch base (normalmente `main`)
   - comandos de lint, format, typecheck e teste
   - se é obrigatório pedir revisão antes de commitar
   - se o usuário pode ou não fazer merge
   - padrão de nome de branch e de título de PR
2. **Inspecionar o estado do git.**
   - `git status --short`
   - `git branch --show-current`
   - `git diff` e `git diff --cached`
   - `git log -5 --oneline`
   - Identificar mudanças alheias à tarefa e **não** incluí-las nos commits.
3. **Rodar as verificações antes de commitar** (somente as que existirem no projeto):
   - formatação: checar; se falhar por causa do escopo, corrigir (ex.: `npx prettier --write <arquivos>`)
   - lint
   - typecheck
   - testes relevantes (suíte inteira ou arquivos afetados)
   - Se algo falhar, corrigir e rodar de novo. Falha fora do escopo deve ser relatada, não escondida.
4. **Se o projeto exigir revisão antes do commit:** apresentar um resumo do que mudou e aguardar aprovação. Só prosseguir sem perguntar se o usuário já autorizou explicitamente nesta conversa.
5. **Criar ou usar a branch.**
   - Se estiver na branch base, criar `feat/<slug>` ou `fix/<slug>` (ou o padrão do projeto) a partir da base atualizada.
   - Se a branch da tarefa já existir, continuar nela.
6. **Fazer os commits.**
   - Commits atômicos e com conventional commits no idioma do projeto.
   - Se o usuário pedir um commit só, juntar tudo em um único commit.
   - Se pedir commits separados, adicionar arquivos por etapa/grupo (`git add <caminho>`), nunca `git add -A` às cegas.
   - Se pedir `amend`, usar `git commit --amend` somente no commit da tarefa.
7. **Enviar a branch.** `git push -u origin <branch>`.
8. **Abrir a PR com GitHub CLI.**
   - `gh pr create --base <base> --head <branch> --title "<título>" --body-file <arquivo>`
   - Título no padrão do projeto (ex.: conventional commit).
   - Corpo detalhado: contexto, o que foi feito, como testar, decisões e observações, checklist das verificações.
   - Se o usuário já tiver criado a branch/commits e pedido "só a PR", apenas abrir a PR.
   - Modelo em `references/pr-template.md`.
9. **Reportar o resultado.** Número/URL da PR, título, branch, resumo das verificações executadas e pendências.
10. **Merge apenas com autorização.** Quando autorizado, usar `gh pr merge` conforme o padrão do projeto (merge, squash ou rebase). Depois, se fizer sentido, atualizar a `main` local.
11. **Se o CI falhar**, investigar (`gh run list`, `gh run view --log-failed`), corrigir no escopo da PR e repetir verificações/commit/push.

## Guardrails

- Nunca commitar `.env`, credenciais, `node_modules`, artefatos de build ou arquivos temporários.
- Nunca fazer `force push` nem reescrever histórico compartilhado sem autorização explícita.
- Não commitar arquivos fora do escopo da tarefa; se houver dúvida, perguntar.
- Não criar commits vazios nem incluir mudanças não relacionadas para "limpar" a árvore.
- Se `gh` não estiver autenticado ou o remoto não existir, avisar e parar.
- Seguir à risca pedidos de "um commit só", "commits separados", "amend" ou "não commite ainda".
- Se o usuário disser "não faça commit até eu avisar", não commitar e apenas preparar o resumo.

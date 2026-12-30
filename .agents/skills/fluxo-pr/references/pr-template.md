# Template de PR

## Comandos úteis

```sh
# Estado atual
git status --short
git diff --stat
git log -5 --oneline

# Verificações (usar só as que existirem no projeto)
npm run format
npm run lint
npm run typecheck
npm test

# Branch e push
git switch -c feat/<slug>
git add <arquivos>
git commit -m "feat: <descrição>"
git push -u origin feat/<slug>

# PR
gh pr create --base main --head feat/<slug> \
  --title "feat: <descrição>" \
  --body-file /tmp/pr-body.md

# Depois de autorizado
gh pr merge <número> --merge   # ou --squash / --rebase
```

## Corpo da PR

```markdown
## Contexto
<Motivação e problema resolvido. Referencie a issue, se existir.>

## O que foi feito
- <Mudança 1>
- <Mudança 2>
- <Decisão relevante e o porquê>

## Como testar
1. `<comando>`
2. <Passos manuais, se houver>
3. <Resultado esperado>

## Verificações
- [ ] Formatação
- [ ] Lint
- [ ] Typecheck
- [ ] Testes

## Observações
<Pontos de atenção, limitações, migrações, variáveis de ambiente.>
```

## Checklist antes de abrir

- [ ] Só arquivos do escopo foram commitados
- [ ] Formatação, lint, typecheck e testes passaram (ou falhas foram explicadas)
- [ ] Commits no idioma e no padrão do projeto
- [ ] Título e corpo da PR são claros e detalhados
- [ ] Nenhum segredo ou arquivo gerado foi incluído
- [ ] Merge só será feito se houver autorização

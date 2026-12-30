# Modelos de documentação

Adapte e remova o que não se aplica. Não deixe placeholders.

## `docs/architecture.md`

```markdown
# Arquitetura

## Stack
- <Linguagem, framework, banco, ferramentas.>

## Estrutura de pastas
```text
<árvore comentada com o papel de cada pasta.>
```

## Fluxo de migrations
- <Comando para criar, aplicar, desfazer e verificar migrations.>

## Comandos de rotina
- Subir banco: `<comando>`
- Rodar aplicação: `<comando>`
- Testes: `<comando>`
```

## `docs/data-model.md`

```markdown
# Modelo de dados

## Visão das entidades
<Resumo das tabelas e relações.>

## Tabelas
### <tabela>
| Campo | Tipo | Restrições | Descrição |
|---|---|---|---|
| id | integer | PK, sequencial | ... |

## Relações
- <cardinalidade e chaves estrangeiras.>

## Perfis e permissões
- <roles e o que cada uma pode fazer.>
```

## `docs/regras-de-negocio.md`

```markdown
# Regras de negócio

## <Área>
- <Regra objetiva, com limite, prazo ou exceção.>
```

## `docs/code-style.md`

```markdown
# Estilo de código

Resumo curto do objetivo deste documento.

## Nomeação
- <Arquivos, pastas, sufixos.>

## Imports
- <Alias e formato dos imports.>

## Módulos
- <Formato de exportação, responsabilidades por camada.>

## Tratamento de erros
- <Exceções herdadas de AppError, mensagens, validações.>

## Formatação
- Executar `<npm run format>` após criar/editar arquivos.
```

## `docs/api.md`

```markdown
# API

## Sumário
- [Convenções](#convenções)
- [Endpoints](#endpoints)

## Convenções
- Base URL, autenticação, headers, formato de erro.

## Endpoints

### `GET /<rota>`
- Descrição
- Request / Response
- Exemplo:
```sh
curl ...
```
```

## `README.md`

```markdown
# <Nome do projeto>

<Descrição breve em 1–2 parágrafos.>

## Tecnologias
- <Stack principal.>

## Como executar
### Com Docker Compose
```sh
<comandos>
```

### Localmente
```sh
<comandos>
```

## Documentação
Regras de negócio, arquitetura, modelagem e estilo estão em [`docs/`](docs/).

## Demo
<Link de produção, se existir.>
```

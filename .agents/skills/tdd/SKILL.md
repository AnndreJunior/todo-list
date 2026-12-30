---
name: TDD
description: Aplica TDD estrito em regras de negócio e services (teste primeiro, falha por ausência de implementação, revisão do usuário, commit do teste e só então implementação) e define que os demais módulos devem ser implementados antes de testar, salvo outro padrão do projeto. Ignorar completamente se o usuário disser que o projeto não usará testes. Use ao implementar ou alterar regras de negócio, services, controllers, views ou testes, ou quando o pedido mencionar TDD/testes.
---

# TDD e estratégia de testes

## Objetivo

Para **domínio (regras de negócio e services)**, garantir que a implementação
seja guiada por testes escritos antes, com revisão do usuário e commit dos
testes antes do código de produção. Para **os demais módulos**, a regra padrão é
implementar primeiro e criar os testes depois, a menos que o projeto ou o
usuário defina outro padrão.

## Exceção: projeto sem testes

Se o usuário disser que o projeto **não vai usar testes**, **ignore esta skill
completamente**: não escreva testes, não crie esqueleto para testes, não peça
revisão de testes e não siga nenhum fluxo de TDD ou de teste descrito aqui.
Implemente a tarefa normalmente, seguindo apenas as demais instruções do projeto.

## Estratégia por camada

- **Domínio (regras de negócio e services):** usar TDD estrito — escrever o
  teste antes da implementação, seguindo o fluxo abaixo.
- **Demais módulos (controllers, validators, rotas, repositories, views etc.):**
  por padrão, **implementar primeiro e criar os testes depois**. Usar essa
  ordem sempre que o projeto ou o usuário não definir outro padrão. Para
  controllers e validators, os testes posteriores são de integração.
- **Outro padrão definido pelo projeto/usuário:** prevalece sobre o padrão
  acima. Exemplo: não criar testes de view quando a validação for visual, ou
  seguir um padrão específico de testes já existente no repositório.

## Fluxo TDD (domínio/services)

1. Ler as regras de negócio e docs relevantes (ex.: `docs/regras-de-negocio.md`,
   `docs/data-model.md`) e o padrão dos testes existentes (nomes, setup,
   fixtures, helpers, banco de teste).
2. Se o módulo ainda não existir, criar o **esqueleto** do arquivo com as
   assinaturas e métodos lançando erro de "não implementado". O teste deve
   falhar por comportamento ausente, nunca por módulo inexistente.
3. Escrever o(s) teste(s) descrevendo o comportamento esperado, incluindo
   casos de erro, limites e regras de negócio.
4. Executar o teste e confirmar que a falha é exatamente por falta de
   implementação — não por erro de sintaxe, import, fixture ou ambiente.
5. Apresentar os testes ao usuário e **pedir revisão/aprovação** antes de
   continuar.
6. Ajustar os testes conforme o feedback e rodar novamente.
7. Após aprovação, commitar **apenas os testes**, seguindo o fluxo de commits do
   projeto (ver skill `fluxo-pr`).
8. Implementar o código de produção até os testes passarem, sem distorcer o
   comportamento esperado dos testes.
9. Rodar a suíte relevante e as verificações do projeto (lint, format,
   typecheck). Pedir revisão antes de commitar a implementação quando o projeto
   exigir.
10. Se a implementação revelar que a regra/teste estava errado, discutir com o
    usuário e ajustar o teste antes de mudar a implementação.

## Fluxo padrão para os demais módulos (implementar → testar)

1. Implementar o módulo (controller, validator, rota, repository, view etc.).
2. Escrever os testes depois da implementação, cobrindo sucesso, validações e
   erros (status, mensagens, redirecionamentos no caso de controllers).
3. Rodar os testes, corrigir e seguir o fluxo de commit/PR do projeto.
4. Se houver outro padrão definido pelo projeto/usuário (ex.: view sem teste),
   seguir esse padrão em vez do fluxo acima.

## Boas práticas e armadilhas

- Nomes de teste claros e específicos; evitar nomes ambíguos.
- Um comportamento principal por teste, cobrindo casos de borda e limites
  (ex.: máximo de empréstimos simultâneos, prazo, renovações).
- Não usar banco/serviço de produção nos testes; usar o setup do projeto
  (ex.: Testcontainers com um banco por suíte e limpeza por teste).
- Em AdonisJS, `node ace test --files=...` aceita um arquivo por vez; rodar cada
  arquivo separadamente.
- Teste que passa sem implementação está errado: revisar o teste.
- Nunca alterar testes para fazer a implementação passar sem aprovação.
- Formatar e rodar lint/typecheck antes de commit/PR, conforme o projeto.

## Checklist

- [ ] O usuário não disse que o projeto não usa testes (se disse, ignorar toda esta skill)

- [ ] Teste escrito antes da implementação (domínio/services)
- [ ] Falha confirmada por ausência de implementação
- [ ] Testes revisados e aprovados pelo usuário
- [ ] Commit dos testes antes da implementação (quando o projeto pedir)
- [ ] Implementação feita sem distorcer os testes
- [ ] Suíte relevante passando
- [ ] Estratégia correta para os demais módulos (implementar primeiro, testar depois, salvo padrão definido)

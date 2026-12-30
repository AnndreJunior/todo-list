# Regras de negócio

## Pomodoro

- Modos: `focus` (foco), `shortBreak` (pausa curta) e `longBreak` (pausa longa).
- Configurações padrão: foco 25 min, pausa curta 5 min, pausa longa 15 min, pausa longa a cada 4 pomodoros; auto-start de pausas e de pomodoros desligados; som ligado; notificações desligadas.
- O timer faz contagem regressiva em segundos; `start` inicia/retoma, `pause` pausa, `reset` volta ao tempo cheio do modo atual e pausa, `skip` avança para o próximo modo sem contar o modo atual como concluído.
- Ao concluir um foco:
  - incrementa o contador de focos concluídos desde a última pausa longa;
  - se houver tarefa ativa, incrementa `completedPomos` dela em 1;
  - se o contador atingir `longBreakInterval`, o próximo modo é pausa longa (e o contador zera ao concluir/iniciar a pausa longa); caso contrário, pausa curta.
- Ao concluir uma pausa, o próximo modo é foco.
- `autoStartBreaks` inicia a pausa automaticamente ao fim do foco; `autoStartPomodoros` inicia o foco automaticamente ao fim da pausa. Desligados, o próximo modo fica parado aguardando `start`.
- Tocar som e/ou mostrar notificação ao fim de cada ciclo conforme `soundEnabled`/`notificationsEnabled`. Notificação do navegador só ocorre com permissão concedida; negar permissão não bloqueia o timer.
- Alterações de configuração valem para o próximo reset/troca de modo e para os ciclos seguintes; não alteram o tempo restante em andamento.
- A tarefa ativa é a tarefa associada ao timer. Se a tarefa ativa for excluída, a seleção é limpa.

## Tarefas

- `title` obrigatório, com espaços removidos; não pode ficar vazio.
- `note` opcional.
- `estimatedPomos` inteiro >= 0 (default 1); `completedPomos` inteiro >= 0 (default 0).
- `isCompleted` é alterado manualmente pelo usuário (default `false`); atingir a estimativa não conclui a tarefa automaticamente.
- Novas tarefas são adicionadas ao final da lista (maior `position`).
- Reordenação recebe todos os IDs de tarefas do usuário em ordem; a posição é regravada de 0 a N-1. Lista que não contenha exatamente as tarefas do usuário é inválida (400).
- Listagem ordenada por `position` crescente.
- Toda tarefa pertence a um usuário. Acesso a tarefa de outro usuário retorna 404 (não vaza existência).
- `completedPomos` só é incrementado ao concluir um foco com a tarefa ativa no timer.

## Configurações

- Cada usuário tem uma configuração única, criada com os defaults no cadastro.
- `pomodoroMinutes`, `shortBreakMinutes` e `longBreakMinutes` são inteiros > 0; `longBreakInterval` é inteiro > 0; demais campos são booleanos.
- `PUT /settings` substitui a configuração inteira (upsert). Valores inválidos retornam 400.

## Autenticação

- Cadastro: nome obrigatório, e-mail normalizado (trim + minúsculas) e único, senha mínima de 8 caracteres.
- Senha armazenada apenas como hash; nunca retornada pela API.
- Cadastro bem-sucedido cria as configurações padrão do usuário e retorna apenas o token de acesso (`{ accessToken }`); os dados do usuário são obtidos em `GET /auth/me`.
- Login válido retorna apenas o token JWT de acesso (`{ accessToken }`) com expiração de **7 dias**, sem refresh token; os dados do usuário são obtidos em `GET /auth/me`.
- Login inválido (e-mail inexistente ou senha incorreta) retorna 401 com mensagem genérica (`Credenciais inválidas`), sem revelar qual campo falhou.
- Rotas protegidas exigem `Authorization: Bearer <token>`; token ausente, inválido ou expirado retorna 401.
- `POST /auth/logout` retorna 204; não há lista de revogação no servidor — o front descarta o token. Um token já emitido permanece válido até expirar.
- E-mail duplicado no cadastro retorna 409.

## Visitante

- O visitante não possui conta e não chama endpoints de tasks/settings.
- Tarefas, configurações e estado mínimo do timer ficam apenas em `localStorage` com as chaves versionadas descritas em `docs/data-model.md`.
- Ao recarregar, o visitante recupera seus dados locais.
- Concluir/estourar o `localStorage` não deve quebrar a UI; erros de leitura/escrita são tratados com fallback para os defaults.

## Migração `localStorage -> banco`

Executada pelo front após login/registro bem-sucedido (token válido), antes de considerar a sessão sincronizada:

1. Verificar a existência de dados de visitante (`tasks`, `settings` e/ou `timer`). Sem dados, não há migração.
2. Se houver **configurações** locais: enviar `PUT /settings` com os valores locais. As configurações locais prevalecem sobre as da conta no momento da migração.
3. Se houver **tarefas** locais: chamar `POST /tasks/import` com todas as tarefas locais em ordem.
   - O backend importa tudo de forma atômica **somente se a conta ainda não tiver tarefas**.
   - Se a conta já tiver tarefas (inclusive por importação anterior), o backend retorna 409; o front mantém as tarefas do servidor e descarta as locais, conforme esta política.
4. Em sucesso (incluindo o caso de conta já com tarefas), remover as chaves `todo-pomodoro:guest:v1:*` do `localStorage`, recarregar tarefas/configurações da API e passar a UI para o provider autenticado.
5. Em falha (rede, 5xx ou validação inesperada), **não remover** as chaves locais, exibir erro acionável e permitir nova tentativa. A migração é idempotente: configurações usam `PUT`; tarefas usam importação atômica.
6. A tentativa automática ocorre uma vez por sessão de autenticação; se falhar, o usuário pode acionar nova tentativa.

Após logout, o front volta ao modo visitante usando o `localStorage` atual (que ficou vazio após uma migração bem-sucedida), sem exibir dados da conta anterior.

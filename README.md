# Coleção de Jogos

Projeto final de Redes de Comunicação — aplicação React (Vite) e API REST com Express.

## Tema e formato dos dados

A aplicação permite gerir uma coleção de jogos. Cada jogo tem um identificador, um nome, uma plataforma e o número de horas jogadas.

Exemplo de jogo:

```json
{
  "id": 1,
  "name": "Minecraft",
  "platform": "PC",
  "hours": 120
}
```

Valores previstos para `platform`: `PC`, `PS5` e `Switch`.

## Contrato da API

A API será disponibilizada pelo servidor Express em `http://localhost:3000` e utilizará JSON.

| Método | Rota | Pedido | Resposta esperada |
|---|---|---|---|
| `GET` | `/api/jogos` | Sem corpo | `200 OK` e um array com todos os jogos. |
| `POST` | `/api/jogos` | `{ "name": "Minecraft", "platform": "PC", "hours": 120 }` | `201 Created` e o jogo criado, incluindo o `id`. |
| `DELETE` | `/api/jogos/:id` | O `id` é indicado no URL. | `204 No Content` quando apagado; `404 Not Found` se não existir. |

### Validação do POST

- `name` é obrigatório e não pode ficar vazio.
- `platform` é obrigatório e deve corresponder a uma opção disponível (`PC`, `PS5` ou `Switch`).
- `hours` é obrigatório, tem de ser numérico e maior ou igual a zero.
- Se os dados forem inválidos, a API responde `400 Bad Request` com `{ "error": "mensagem" }` e não guarda o jogo.
- Se forem válidos, o servidor cria um `id` novo, guarda o jogo e responde `201 Created` com o objeto criado.

### Regras comuns

- Os objetos devolvidos por `GET` e `POST` têm exatamente os mesmos campos: `id`, `name`, `platform` e `hours`.
- Os identificadores são criados pelo servidor e são únicos.
- Os dados serão persistidos no ficheiro `server/jogos.json`.
- A rota DELETE responde sem corpo (`204`) quando a operação tem sucesso.
- Em erros `400` e `404`, a resposta é um objeto JSON com a propriedade `error`.

## Responsabilidades

- Aluno 1: Feature A — acrescentar jogos (rota `POST` e formulário React).
- Aluno 2: Feature B — explorar e apagar jogos (rota `DELETE`, botão apagar, pesquisa e filtro).
- `App.jsx` e a integração entre client e server são partilhados; combinar alterações antes de editar estes ficheiros.

## Como executar o projeto

O projeto utiliza dois terminais, um para o client e outro para o servidor.


### Client React 

Na pasta `client/`:

```bash
cd  client
npm install
npm run dev
```

### Servidor Express

Na pasta `server/`:

```bash
cd  server
npm install
npm run dev
```
O servidor fica disponível em `http://localhost:3000`. O servidor carrega os cinco jogos iniciais de `server/jogos.json` quando arranca, disponibiliza a rota `GET /api/jogos` e inclui a função `save()` para persistir alterações no ficheiro JSON. A rota `POST /api/jogos` valida os campos obrigatórios, cria um identificador e guarda o novo jogo. A aplicação React, em `http://localhost:5173`, consulta a lista através de GET e permite acrescentar jogos através de POST.

## Estado do projeto

- Commit 1: definição do tema, estrutura inicial do client e contrato da API.
- Commit 2: criação do servidor Express, configuração do CORS e suporte para pedidos com JSON.
- Commit 3: criação de `server/jogos.json` com cinco jogos, leitura dos dados ao arrancar, função `save()` e rota `GET /api/jogos`.
- Commit 4: implementação da rota `POST /api/jogos`, com validação dos dados, criação automática do `id`, persistência no JSON e resposta `201 Created` (ou `400 Bad Request` para dados inválidos).
- Commit 5: criação do formulário React e integração do client com as rotas GET e POST, incluindo estados de carregamento e erro.

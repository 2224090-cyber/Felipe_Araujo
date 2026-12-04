# Coleção de Jogos

Projeto final de Redes de Comunicação — aplicação React (Vite) e API REST com Express.

## Tema e formato dos dados

A aplicação permite gerir uma coleção de jogos. Cada jogo tem um identificador, um nome, uma plataforma e o número de horas jogadas, e pode incluir uma imagem de capa.

Exemplo de jogo:

```json
{
  "id": 1,
  "name": "Minecraft",
  "platform": "PC",
  "hours": 120,
  "image": "data:image/png;base64,..."
}
```

Valores previstos para `platform`: `PC`, `PS5` e `Switch`.

## Contrato da API

A API está disponível em `http://localhost:3000` e utiliza JSON.

| Método | Rota | Pedido | Resposta esperada |
|---|---|---|---|
| `GET` | `/api/jogos` | Sem corpo | `200 OK` e um array com todos os jogos. |
| `POST` | `/api/jogos` | `{ "name": "Minecraft", "platform": "PC", "hours": 120, "image": "data:image/png;base64,..." }` | `201 Created` e o jogo criado, incluindo o `id`. |
| `DELETE` | `/api/jogos/:id` | O `id` é indicado no URL. | `204 No Content` quando apagado; `404 Not Found` se não existir. |

### Validação do POST

- `name` é obrigatório e não pode ficar vazio.
- `platform` é obrigatório e deve corresponder a uma opção disponível (`PC`, `PS5` ou `Switch`).
- `hours` é obrigatório, tem de ser numérico e maior ou igual a zero.
- `image` é opcional; se indicado, tem de ser uma imagem JPG, PNG, GIF ou WebP até 1 MB, codificada como data URL.
- Se os dados forem inválidos, a API responde `400 Bad Request` com `{ "error": "mensagem" }` e não guarda o jogo.
- Se forem válidos, o servidor cria um `id`, guarda o jogo e responde `201 Created` com o objeto criado.

### Regras comuns

- Os objetos devolvidos por `GET` e `POST` têm os campos `id`, `name`, `platform` e `hours`, e incluem `image` quando existe uma capa.
- Os identificadores são únicos entre os jogos guardados.
- Os dados são persistidos no ficheiro `server/jogos.json`.
- A rota `DELETE` responde sem corpo (`204`) quando a operação tem sucesso.
- Em erros `400` e `404`, a resposta é um objeto JSON com a propriedade `error`.

## Responsabilidades

- Felipe Garcia: Feature A — acrescentar jogos (rota `POST` e formulário React).
- Rodrigo Araújo: Feature B — explorar e apagar jogos (rota `DELETE`, botão apagar, pesquisa e filtro).
- `App.jsx` e a integração entre client e server são partilhados; combinar alterações antes de editar estes ficheiros.

## Como executar o projeto

O projeto utiliza dois terminais: um para o client e outro para o servidor. Ambos têm de estar a correr ao mesmo tempo.

### Client React

Na pasta `client/`:

```bash
cd client
npm install
npm run dev
```

O client fica disponível em `http://localhost:5173`.

### Servidor Express

Na pasta `server/`:

```bash
cd server
npm install
npm run dev
```

O servidor fica disponível em `http://localhost:3000`.

## Funcionalidades

- Lista os jogos através de `GET`.
- Permite pesquisar por nome, ignorando maiúsculas e acentos, e filtrar por plataforma.
- Apresenta a contagem de resultados no formato «A mostrar X de Y».
- Permite acrescentar jogos através do formulário e da rota `POST`.
- Permite carregar uma imagem opcional do dispositivo para cada jogo e apresenta-a no cartão.
- Permite apagar jogos através do botão «Apagar» e da rota `DELETE`. O jogo só desaparece da lista depois de o servidor confirmar a operação.
- Permite marcar jogos de que gostas e consultá-los na secção «Gostos».

### Gostos e favoritos

- Usa o botão com o coração num cartão para adicionar ou remover esse jogo dos teus gostos.
- A secção «Gostos» mostra os jogos marcados e a quantidade de favoritos.
- As preferências são guardadas no `localStorage` deste navegador, por isso continuam disponíveis depois de atualizar a página, mas não são partilhadas entre navegadores ou dispositivos.
- Quando um jogo é apagado da coleção com sucesso, também é removido dos gostos.

## Estado do projeto

- Commit 1: definição do tema, estrutura inicial do client e contrato da API.
- Commit 2: criação do servidor Express, configuração do CORS e suporte para pedidos com JSON.
- Commit 3: criação de `server/jogos.json`, leitura dos dados ao arrancar, função `save()` e rota `GET /api/jogos`.
- Commit 4: implementação da rota `POST /api/jogos`, com validação, criação automática do `id` e persistência no JSON.
- Commit 5: criação do formulário React e integração do client com as rotas GET e POST.
- Commit 6: criação do componente `Item.jsx` para apresentar os jogos.
- Commit 7: implementação da rota `DELETE /api/jogos/:id`.
- Commit 8: integração do botão «Apagar» com a API.
- Commit 9: implementação da pesquisa por nome e do filtro por plataforma.
- Commit 10: documentação do projeto.
- Commit 11: secção «Gostos», com preferências guardadas no navegador.

## Revisão da Feature A (acrescentar jogos)

A Feature A é a rota `POST /api/jogos` e o formulário React (`Formulario.jsx`).

- O servidor valida o nome, a plataforma e as horas antes de guardar um jogo.
- O `id` é criado no servidor com base nos identificadores atualmente guardados.
- O formulário valida os campos, desativa o botão durante o pedido e apresenta erros.

Possíveis melhorias futuras:

- Centralizar a lista de plataformas, atualmente definida no servidor, no formulário e no filtro.
- Definir um tamanho máximo para o nome e decidir se se devem permitir nomes duplicados.
- Evitar reutilizar o `id` do último jogo caso esse jogo seja apagado.

## Registo dos dias de trabalho

| Dia | Trabalho realizado |
|---|---|
| _(preencher data)_ | Commits 1 a 5: tema, servidor, GET, POST e formulário. |
| _(preencher data)_ | Commits 6 a 8: componente `Item`, rota DELETE e botão «Apagar». |
| _(preencher data)_ | Commits 9 a 12: pesquisa, filtros, documentação e secção «Gostos». |

## Utilização de IA

Foi utilizada IA (Copilot no VS Code) como apoio à implementação do componente `Item.jsx`, da rota `DELETE`, da ligação do botão «Apagar», da pesquisa, dos filtros e da secção «Gostos», bem como à redação deste README. O client foi validado com build e lint; a API DELETE foi verificada para o caso de `404`. O código deve ser lido e compreendido por quem o entrega.

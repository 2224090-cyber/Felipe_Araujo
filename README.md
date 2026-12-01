# Coleção de Jogos

Projeto final do Módulo 5 de Redes de Comunicação.

**Alunos:** 2224090-cyber (Feature A, Acrescentar) · <nome do colega> (Feature B, Explorar e apagar)

## API

Um item:

```json
{ "id": 1, "name": "Celeste", "platform": "PC", "hours": 40 }
```

Campos: `name` (texto), `platform` (escolha: PC, PlayStation, Xbox, Switch), `hours` (número ≥ 0), `id` (número, criado pelo server).

| Rota | Recebe | Responde |
|---|---|---|
| `GET /api/jogos` | nada | `200` + array de itens |
| `POST /api/jogos` | `{ name, platform, hours }` | `201` + o item novo (com `id`) · `400` + `{ error }` se a validação falhar |
| `DELETE /api/jogos/:id` | nada | `204` sem corpo · `404` + `{ error }` se o item não existe |

Regras:

- O `POST` devolve o item com os mesmos campos que o `GET` dá.
- O `id` novo é o maior id existente + 1 (nunca `length + 1`, porque o `DELETE` deixa buracos).
- O server corre em `http://localhost:3001`.

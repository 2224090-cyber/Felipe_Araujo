const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3000
const jogosPath = path.join(__dirname, 'jogos.json')

app.use(cors())
app.use(express.json())

// Carrega os jogos guardados quando o servidor arranca.
let jogos = JSON.parse(fs.readFileSync(jogosPath, 'utf8'))

// Guarda a coleção atual no ficheiro JSON.
function save() {
  fs.writeFileSync(jogosPath, JSON.stringify(jogos, null, 2), 'utf8')
}

// Devolve todos os jogos da coleção.
app.get('/api/jogos', (req, res) => {
  res.json(jogos)
})

// Valida os dados e acrescenta um novo jogo à coleção.
app.post('/api/jogos', (req, res) => {
  const { name, platform, hours } = req.body
  const plataformasValidas = ['PC', 'PS5', 'Switch']
  const horas = Number(hours)

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof platform !== 'string' ||
    !plataformasValidas.includes(platform) ||
    hours === undefined ||
    hours === null ||
    hours === '' ||
    !Number.isFinite(horas) ||
    horas < 0
  ) {
    return res.status(400).json({ error: 'Dados inválidos. Indica um nome, uma plataforma válida e horas iguais ou superiores a zero.' })
  }

  const novoId = jogos.reduce((maiorId, jogo) => Math.max(maiorId, jogo.id), 0) + 1
  const novoJogo = {
    id: novoId,
    name: name.trim(),
    platform,
    hours: horas
  }

  jogos.push(novoJogo)
  save()

  return res.status(201).json(novoJogo)
})

// Apaga o jogo com o id indicado no URL.
app.delete('/api/jogos/:id', (req, res) => {
  const id = Number(req.params.id)
  const indice = jogos.findIndex((jogo) => jogo.id === id)

  if (indice === -1) {
    return res.status(404).json({ error: 'Jogo não encontrado.' })
  }

  jogos.splice(indice, 1)
  save()
  return res.status(204).end()
})

app.listen(PORT, () => {
  console.log(`Servidor ativo em http://localhost:${PORT}`)
})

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

app.listen(PORT, () => {
  console.log(`Servidor ativo em http://localhost:${PORT}`)
})

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3000

// Permite pedidos do client React e leitura de corpos JSON.
app.use(cors())
app.use(express.json())

app.listen(PORT, () => {
  console.log(`Servidor ativo em http://localhost:${PORT}`)
})

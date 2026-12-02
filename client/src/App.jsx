import { useEffect, useState } from 'react'
import Formulario from './Formulario.jsx'
import './App.css'

const API_URL = 'http://localhost:3000/api/jogos'

export default function App() {
  const [jogos, setJogos] = useState([])
  const [aCarregar, setACarregar] = useState(true)
  const [erroGet, setErroGet] = useState('')

  useEffect(() => {
    async function carregarJogos() {
      try {
        const resposta = await fetch(API_URL)
        if (!resposta.ok) throw new Error('Não foi possível carregar a coleção.')
        const dados = await resposta.json()
        setJogos(dados)
      } catch (error) {
        setErroGet('Não foi possível ligar ao servidor. Confirma se o Express está ativo na porta 3000.')
      } finally {
        setACarregar(false)
      }
    }
    carregarJogos()
  }, [])

  async function adicionarJogo(novoJogo) {
    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoJogo),
    })

    const dados = resposta.status === 204 ? null : await resposta.json()
    if (!resposta.ok) throw new Error(dados?.error || 'Erro ao adicionar o jogo.')
    setJogos((listaAtual) => [...listaAtual, dados])
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">A MINHA BIBLIOTECA</p>
        <h1>Coleção de Jogos</h1>
        <p className="subtitle">Organiza os teus jogos e acompanha as horas jogadas.</p>
      </header>

      <Formulario onAdicionar={adicionarJogo} />

      <section className="collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A TUA LISTA</p>
            <h2 id="collection-title">Jogos da coleção</h2>
          </div>
          <span className="game-count">{jogos.length} {jogos.length === 1 ? 'jogo' : 'jogos'}</span>
        </div>

        {aCarregar && <p className="status-message">A carregar jogos…</p>}
        {erroGet && <p className="form-error" role="alert">{erroGet}</p>}
        {!aCarregar && !erroGet && jogos.length === 0 && <p className="status-message">Ainda não existem jogos na coleção.</p>}

        <div className="game-grid">
          {jogos.map((jogo) => (
            <article className="game-card" key={jogo.id}>
              <div className="game-card-top">
                <span className="platform-tag">{jogo.platform}</span>
                <span className="game-id">#{jogo.id}</span>
              </div>
              <h3>{jogo.name}</h3>
              <p className="hours"><strong>{jogo.hours}</strong> horas jogadas</p>
            </article>
          ))}
        </div>
      </section>
      <footer>Projeto de Redes de Comunicação · Coleção de Jogos</footer>
    </main>
  )
}

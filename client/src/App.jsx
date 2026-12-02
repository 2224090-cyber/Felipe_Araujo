import { useEffect, useState } from 'react'
import Formulario from './Formulario.jsx'
import Item from './Item.jsx'
import './App.css'

const API_URL = 'http://localhost:3000/api/jogos'
const plataformas = ['PC', 'PS5', 'Switch']
const GOSTOS_STORAGE_KEY = 'colecao-jogos:gostos'

function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

function carregarGostosGuardados() {
  try {
    const guardados = window.localStorage.getItem(GOSTOS_STORAGE_KEY)
    if (!guardados) return { ids: [], erro: '' }

    const ids = JSON.parse(guardados)
    if (!Array.isArray(ids) || !ids.every((id) => Number.isSafeInteger(id))) {
      throw new Error('Formato de gostos guardados inválido.')
    }

    return { ids, erro: '' }
  } catch (error) {
    console.error('Não foi possível carregar os gostos guardados.', error)
    return { ids: [], erro: 'Não foi possível carregar os gostos guardados neste navegador.' }
  }
}

export default function App() {
  const [jogos, setJogos] = useState([])
  const [aCarregar, setACarregar] = useState(true)
  const [erroGet, setErroGet] = useState('')
  const [pesquisa, setPesquisa] = useState('')
  const [filtroPlataforma, setFiltroPlataforma] = useState('Todas')
  const [estadoGostos, setEstadoGostos] = useState(carregarGostosGuardados)
  const gostos = estadoGostos.ids

  useEffect(() => {
    async function carregarJogos() {
      try {
        const resposta = await fetch(API_URL)
        if (!resposta.ok) throw new Error('Não foi possível carregar a coleção.')
        const dados = await resposta.json()
        setJogos(dados)
      } catch {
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

  const termo = normalizar(pesquisa)
  const jogosVisiveis = jogos.filter((jogo) =>
    normalizar(jogo.name).includes(termo) &&
    (filtroPlataforma === 'Todas' || jogo.platform === filtroPlataforma)
  )
  const jogosGostados = jogos.filter((jogo) => gostos.includes(jogo.id))

  function guardarGostos(ids) {
    try {
      window.localStorage.setItem(GOSTOS_STORAGE_KEY, JSON.stringify(ids))
      setEstadoGostos({ ids, erro: '' })
    } catch (error) {
      console.error('Não foi possível guardar os gostos.', error)
      setEstadoGostos((estadoAtual) => ({
        ...estadoAtual,
        erro: 'Não foi possível guardar os gostos neste navegador.',
      }))
    }
  }

  function alternarGosto(id) {
    const novosGostos = gostos.includes(id)
      ? gostos.filter((gostoId) => gostoId !== id)
      : [...gostos, id]
    guardarGostos(novosGostos)
  }

  // O jogo só sai da lista depois de o servidor confirmar (204).
  async function apagarJogo(id) {
    let resposta
    try {
      resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    } catch {
      throw new Error('Não foi possível ligar ao servidor.')
    }

    if (resposta.status !== 204) {
      let mensagem = 'Erro ao apagar o jogo.'
      try {
        const dados = await resposta.json()
        if (dados?.error) mensagem = dados.error
      } catch {
        // Se a resposta não for JSON, mantém a mensagem genérica.
      }
      throw new Error(mensagem)
    }

    setJogos((listaAtual) => listaAtual.filter((jogo) => jogo.id !== id))
    if (gostos.includes(id)) {
      guardarGostos(gostos.filter((gostoId) => gostoId !== id))
    }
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

        <div className="filters">
          <div>
            <label htmlFor="search-name">Pesquisar por nome</label>
            <input
              id="search-name"
              type="search"
              value={pesquisa}
              onChange={(event) => setPesquisa(event.target.value)}
              placeholder="Ex.: zelda"
            />
          </div>
          <div>
            <label htmlFor="filter-platform">Plataforma</label>
            <select
              id="filter-platform"
              value={filtroPlataforma}
              onChange={(event) => setFiltroPlataforma(event.target.value)}
            >
              <option value="Todas">Todas</option>
              {plataformas.map((plataforma) => (
                <option key={plataforma} value={plataforma}>{plataforma}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="results-info">A mostrar {jogosVisiveis.length} de {jogos.length}</p>
        {!aCarregar && !erroGet && jogos.length > 0 && jogosVisiveis.length === 0 && (
          <p className="status-message">Nenhum jogo corresponde à pesquisa.</p>
        )}

        <div className="game-grid">
          {jogosVisiveis.map((jogo) => (
            <Item
              key={jogo.id}
              jogo={jogo}
              onApagar={apagarJogo}
              isGostado={gostos.includes(jogo.id)}
              onToggleGosto={alternarGosto}
            />
          ))}
        </div>
      </section>

      <section className="favorites-section" aria-labelledby="favorites-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A TUA SELEÇÃO</p>
            <h2 id="favorites-title">Gostos</h2>
          </div>
          <span className="game-count">{jogosGostados.length} {jogosGostados.length === 1 ? 'favorito' : 'favoritos'}</span>
        </div>

        {estadoGostos.erro && <p className="card-error" role="alert">{estadoGostos.erro}</p>}
        {jogosGostados.length === 0 ? (
          <p className="favorites-empty">Ainda não adicionaste jogos aos teus gostos. Usa o botão ♡ num jogo para o guardar aqui.</p>
        ) : (
          <div className="game-grid">
            {jogosGostados.map((jogo) => (
              <Item
                key={jogo.id}
                jogo={jogo}
                onApagar={apagarJogo}
                isGostado
                onToggleGosto={alternarGosto}
              />
            ))}
          </div>
        )}
      </section>
      <footer>Projeto de Redes de Comunicação · Coleção de Jogos</footer>
    </main>
  )
}

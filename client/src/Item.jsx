import { useState } from 'react'

// Apresenta um único jogo da coleção.
export default function Item({ jogo, onApagar }) {
  const [aApagar, setAApagar] = useState(false)
  const [erro, setErro] = useState('')

  async function handleApagar() {
    setErro('')
    setAApagar(true)
    try {
      await onApagar(jogo.id)
    } catch (error) {
      setErro(error.message || 'Não foi possível apagar o jogo.')
      setAApagar(false)
    }
  }

  return (
    <article className="game-card">
      <div className="game-card-top">
        <span className="platform-tag">{jogo.platform}</span>
        <span className="game-id">#{jogo.id}</span>
      </div>
      <h3>{jogo.name}</h3>
      <p className="hours"><strong>{jogo.hours}</strong> horas jogadas</p>
      {erro && <p className="card-error" role="alert">{erro}</p>}
      <button
        type="button"
        className="delete-button"
        onClick={handleApagar}
        disabled={aApagar}
      >
        {aApagar ? 'A apagar…' : 'Apagar'}
      </button>
    </article>
  )
}

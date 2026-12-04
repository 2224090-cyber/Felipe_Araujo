import { useState } from 'react'

// Apresenta um único jogo da coleção.
export default function Item({ jogo, onApagar, isGostado, onToggleGosto }) {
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
      {jogo.image && <img className="game-card-image" src={jogo.image} alt={`Capa de ${jogo.name}`} />}
      <div className="game-card-top">
        <span className="platform-tag">{jogo.platform}</span>
        <span className="game-id">#{jogo.id}</span>
      </div>
      <h3>{jogo.name}</h3>
      <p className="hours"><strong>{jogo.hours}</strong> horas jogadas</p>
      {erro && <p className="card-error" role="alert">{erro}</p>}
      <div className="card-actions">
        <button
          type="button"
          className={`like-button${isGostado ? ' is-liked' : ''}`}
          onClick={() => onToggleGosto(jogo.id)}
          aria-label={isGostado ? `Remover ${jogo.name} dos gostos` : `Adicionar ${jogo.name} aos gostos`}
          aria-pressed={isGostado}
        >
          <span aria-hidden="true">{isGostado ? '♥' : '♡'}</span>
          {isGostado ? 'Gostado' : 'Gosto'}
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={handleApagar}
          disabled={aApagar}
        >
          {aApagar ? 'A apagar…' : 'Apagar'}
        </button>
      </div>
    </article>
  )
}

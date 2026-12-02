import { useState } from 'react'

const plataformas = ['PC', 'PS5', 'Switch']

export default function Formulario({ onAdicionar }) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState('PC')
  const [hours, setHours] = useState('')
  const [erro, setErro] = useState('')
  const [aEnviar, setAEnviar] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')

    if (!name.trim() || hours === '' || !Number.isFinite(Number(hours)) || Number(hours) < 0) {
      setErro('Preenche o nome e indica horas válidas (zero ou mais).')
      return
    }

    setAEnviar(true)
    try {
      await onAdicionar({ name: name.trim(), platform, hours: Number(hours) })
      setName('')
      setPlatform('PC')
      setHours('')
    } catch (error) {
      setErro(error.message || 'Não foi possível adicionar o jogo.')
    } finally {
      setAEnviar(false)
    }
  }

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <h2>Adicionar jogo</h2>
      <div className="form-field">
        <label htmlFor="game-name">Nome do jogo</label>
        <input id="game-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Minecraft" required />
      </div>

      <div className="form-field">
        <label htmlFor="game-platform">Plataforma</label>
        <select id="game-platform" value={platform} onChange={(e) => setPlatform(e.target.value)}>
          {plataformas.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="game-hours">Horas jogadas</label>
        <input id="game-hours" type="number" min="0" step="any" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Ex.: 25" required />
      </div>

      <button type="submit" disabled={aEnviar}>{aEnviar ? 'A adicionar…' : 'Adicionar jogo'}</button>
      {erro && <p className="form-error" role="alert">{erro}</p>}
    </form>
  )
}

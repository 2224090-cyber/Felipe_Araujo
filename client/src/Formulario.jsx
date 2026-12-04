import { useRef, useState } from 'react'

const plataformas = ['PC', 'PS5', 'Switch']
const MAX_IMAGE_SIZE_BYTES = 1024 * 1024
const tiposImagemPermitidos = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

export default function Formulario({ onAdicionar }) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState('PC')
  const [hours, setHours] = useState('')
  const [image, setImage] = useState('')
  const [imageName, setImageName] = useState('')
  const [erro, setErro] = useState('')
  const [aEnviar, setAEnviar] = useState(false)
  const [aLerImagem, setALerImagem] = useState(false)
  const imageInput = useRef(null)

  async function handleImageChange(event) {
    const input = event.currentTarget
    const ficheiro = input.files?.[0]
    if (!ficheiro) return

    setErro('')
    if (!tiposImagemPermitidos.includes(ficheiro.type)) {
      setImage('')
      setImageName('')
      input.value = ''
      setErro('A imagem tem de estar no formato JPG, PNG, GIF ou WebP.')
      return
    }

    if (ficheiro.size > MAX_IMAGE_SIZE_BYTES) {
      setImage('')
      setImageName('')
      input.value = ''
      setErro('A imagem não pode exceder 1 MB.')
      return
    }

    setALerImagem(true)
    try {
      const reader = new FileReader()
      const resultado = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'))
        reader.readAsDataURL(ficheiro)
      })
      if (typeof resultado !== 'string') throw new Error('Não foi possível ler a imagem selecionada.')
      setImage(resultado)
      setImageName(ficheiro.name)
    } catch (error) {
      setImage('')
      setImageName('')
      input.value = ''
      setErro(error.message || 'Não foi possível ler a imagem selecionada.')
    } finally {
      setALerImagem(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')

    if (aLerImagem) return
    if (!name.trim() || hours === '' || !Number.isFinite(Number(hours)) || Number(hours) < 0) {
      setErro('Preenche o nome e indica horas válidas (zero ou mais).')
      return
    }

    setAEnviar(true)
    try {
      await onAdicionar({
        name: name.trim(),
        platform,
        hours: Number(hours),
        ...(image ? { image } : {}),
      })
      setName('')
      setPlatform('PC')
      setHours('')
      setImage('')
      setImageName('')
      if (imageInput.current) imageInput.current.value = ''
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

      <div className="form-field image-field">
        <label htmlFor="game-image">Imagem do jogo (opcional)</label>
        <input
          ref={imageInput}
          id="game-image"
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          onChange={handleImageChange}
          disabled={aEnviar || aLerImagem}
        />
        <span className="image-status">JPG, PNG, GIF ou WebP · máximo 1 MB</span>
        {aLerImagem && <span className="image-status">A carregar imagem…</span>}
        {imageName && <span className="image-status">{imageName}</span>}
        {image && <img className="image-preview" src={image} alt="Pré-visualização da imagem do jogo" />}
      </div>

      <button type="submit" disabled={aEnviar || aLerImagem}>{aEnviar ? 'A adicionar…' : 'Adicionar jogo'}</button>
      {erro && <p className="form-error" role="alert">{erro}</p>}
    </form>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Fartucones } from './Fartucones'
import { abrirBoveda, borrarTodo, crearBoveda, hayBoveda, type Sesion } from './lib/boveda'

const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches
type Fase = 'llega' | 'espera' | 'error' | 'sale'
const SALIDA_MS = 2600 // comen ~1,6 s y la pantalla se va a mordiscos

/**
 * Entrada con contraseña de administrador: los críos se sientan a la mesa, esperan y, si la contraseña
 * abre la bóveda, se fartucan y la pantalla desaparece a mordiscos. La contraseña solo vive en memoria.
 */
export function Puerta({ onAbierto }: { onAbierto: (s: Sesion) => void }) {
  const [crear, setCrear] = useState(() => !hayBoveda())
  const [fase, setFase] = useState<Fase>(quieto() ? 'espera' : 'llega')
  const [pass, setPass] = useState('')
  const [pass2, setPass2] = useState('')
  const [msg, setMsg] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const fallos = useRef(0)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (fase === 'llega') {
      const t = setTimeout(() => setFase('espera'), 2200)
      return () => clearTimeout(t)
    }
    if (fase === 'espera') input.current?.focus()
  }, [fase])

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (ocupado || fase === 'sale') return
    if (crear) {
      if (pass.length < 8) return setMsg('Mínimo 8 caracteres.')
      if (pass !== pass2) return setMsg('Las dos contraseñas no coinciden.')
    }
    setOcupado(true)
    setMsg('')
    try {
      const s = crear ? await crearBoveda(pass) : await abrirBoveda(pass)
      fallos.current = 0
      setPass('')
      setPass2('')
      setFase('sale')
      setTimeout(() => onAbierto(s), quieto() ? 0 : SALIDA_MS)
    } catch {
      fallos.current++
      setFase('error')
      setMsg('Contraseña incorrecta.')
      setPass('')
      // 1,2 s para que los críos nieguen con la cabeza; cada fallo añade espera
      await new Promise((r) => setTimeout(r, 1200 + Math.min(30, fallos.current) * 400))
      setFase('espera')
      setOcupado(false)
    }
  }

  function olvidada() {
    if (!confirm('Sin la contraseña tus datos no se pueden recuperar. ¿Borrar TODO y empezar de cero?')) return
    if (!confirm('Última confirmación: se borrarán todos los datos de este dispositivo.')) return
    borrarTodo()
    setCrear(true)
    setMsg('Datos borrados. Crea una contraseña nueva.')
  }

  return (
    <div className={`puerta f-${fase}`}>
      <div className="migas" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.35}s`, ['--t' as string]: `${5 + ((i * 7) % 5)}s` }}>
            {['🫘', '🥕', '🧄', '🍅', '🥔', '🌶️'][i % 6]}
          </i>
        ))}
      </div>

      <div className="puerta-centro">
        <h1 className="puerta-titulo">FARTUCANDO</h1>
        <form className="puerta-form" onSubmit={(e) => void enviar(e)}>
          <div className="escena">
            <Fartucones escena={fase === 'llega' ? 'llega' : fase === 'sale' ? 'come' : fase === 'error' ? 'niega' : 'espera'} />
          </div>
          <p className="puerta-txt">
            {crear ? 'Crea tu contraseña de administrador. Cifra tus datos en este navegador y no se puede recuperar: apúntala.' : 'Contraseña de administrador'}
          </p>
          <label className="sr" htmlFor="pass">Contraseña</label>
          <input id="pass" ref={input} type="password" autoComplete={crear ? 'new-password' : 'current-password'} value={pass}
            onChange={(e) => setPass(e.target.value)} placeholder="••••••••" disabled={fase === 'llega' || fase === 'sale'} />
          {crear && (
            <>
              <label className="sr" htmlFor="pass2">Repite la contraseña</label>
              <input id="pass2" type="password" autoComplete="new-password" value={pass2} onChange={(e) => setPass2(e.target.value)}
                placeholder="Repítela" disabled={fase === 'sale'} />
            </>
          )}
          <button className="boton ancho" disabled={ocupado || !pass || fase === 'llega'}>
            {ocupado && fase !== 'error' ? 'Abriendo…' : crear ? 'Crear y entrar' : 'Entrar'}
          </button>
          <p className="puerta-msg" role="alert">{msg}</p>
          {!crear && <button type="button" className="puerta-link" onClick={olvidada}>¿Olvidaste la contraseña?</button>}
        </form>
      </div>
      {/* mordiscos que se comen la pantalla al entrar */}
      <div className="mordiscos" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div>
    </div>
  )
}

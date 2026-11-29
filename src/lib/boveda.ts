import { abrir, b64, deB64, derivar, sellar } from '../core/cripto'

// Datos del usuario cifrados con su contraseña en localStorage. La contraseña no se guarda: sin ella no hay recuperación.
export const BOVEDA = 'fartucando:boveda'
const ANTIGUAS = ['ajustes', 'plan', 'tengo'] as const // claves sin cifrar de la primera versión: se migran y se borran
const ITER = 600_000 // OWASP 2023 para PBKDF2-SHA256

export type Datos = Partial<Record<(typeof ANTIGUAS)[number], unknown>>
export type Sesion = { key: CryptoKey; datos: Datos }

interface Boveda {
  v: 1
  salt: string
  iter: number
  datos: string
}

export const hayBoveda = () => localStorage.getItem(BOVEDA) !== null

export async function crearBoveda(pass: string, iter = ITER): Promise<Sesion> {
  const datos: Datos = {}
  for (const k of ANTIGUAS) {
    try {
      const raw = localStorage.getItem(`fartucando:${k}`)
      if (raw !== null) datos[k] = JSON.parse(raw)
    } catch {
      // dato antiguo ilegible: se ignora
    }
  }
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await derivar(pass, salt, iter)
  const b: Boveda = { v: 1, salt: b64(salt), iter, datos: b64(await sellar(key, datos)) }
  localStorage.setItem(BOVEDA, JSON.stringify(b))
  for (const k of ANTIGUAS) localStorage.removeItem(`fartucando:${k}`)
  return { key, datos }
}

/** Lanza si la contraseña no es la correcta. */
export async function abrirBoveda(pass: string): Promise<Sesion> {
  const b = JSON.parse(localStorage.getItem(BOVEDA) ?? 'null') as Boveda | null
  if (!b) throw new Error('No hay datos')
  const key = await derivar(pass, deB64(b.salt), b.iter)
  return { key, datos: await abrir<Datos>(key, deB64(b.datos)) }
}

let cola = Promise.resolve()
/** Guarda cifrado; las escrituras se encadenan para que nunca gane una antigua. */
export function guardar(s: Sesion) {
  cola = cola.then(async () => {
    const b = JSON.parse(localStorage.getItem(BOVEDA) ?? 'null') as Boveda | null
    if (!b) return
    localStorage.setItem(BOVEDA, JSON.stringify({ ...b, datos: b64(await sellar(s.key, s.datos)) }))
  }).catch(() => {
    // almacenamiento lleno o bloqueado: la app sigue funcionando sin guardar
  })
  return cola
}

export function borrarTodo() {
  localStorage.removeItem(BOVEDA)
  for (const k of ANTIGUAS) localStorage.removeItem(`fartucando:${k}`)
}

/** Espera a que terminen las escrituras pendientes (antes de bloquear). */
export const pendiente = () => cola

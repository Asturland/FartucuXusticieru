import { INGREDIENTES } from '../data/ingredientes'
import precios from '../data/precios-alimerka.json'
import { RECETAS, type Momento, type Receta } from '../data/recetas'

export interface Ajustes {
  personas: number
  /** € por semana; 0 = sin límite */
  presupuesto: number
  momentos: Momento[]
  /** ids de ingredientes que no se quieren */
  excluidos: string[]
}

export type Dia = Record<Momento, string | null>
export interface Plan {
  dias: Dia[]
}

export interface Producto {
  pid: string
  nombre: string
  precio: number
  pack: number
  porPeso?: boolean
}

export interface LineaCompra {
  id: string
  cantidad: number
  /** unidades del producto a comprar (null si es a granel) */
  packs: number | null
  /** gramos a pedir si es a granel */
  granel: number | null
  coste: number
  producto: Producto
}

export const PRODUCTOS = precios.productos as Record<string, Producto>
export const RECETA = Object.fromEntries(RECETAS.map((r) => [r.id, r])) as Record<string, Receta>
export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

const redondea = (n: number) => Math.round(n * 100) / 100

export function producto(id: string): Producto {
  const p = PRODUCTOS[id]
  if (!p) throw new Error(`Ingrediente sin producto: ${id}`)
  return p
}

/** Lista de la compra agregada de toda la semana, con packs completos. */
export function listaCompra(plan: Plan, personas: number): LineaCompra[] {
  const total = new Map<string, number>()
  for (const dia of plan.dias)
    for (const id of Object.values(dia)) {
      if (!id) continue
      for (const [ing, q] of RECETA[id]?.ing ?? []) total.set(ing, (total.get(ing) ?? 0) + q * personas)
    }
  return [...total].map(([id, cantidad]) => {
    const p = producto(id)
    if (p.porPeso) {
      const granel = Math.ceil(cantidad / 100) * 100
      return { id, cantidad, packs: null, granel, coste: redondea((granel / 1000) * p.precio), producto: p }
    }
    const packs = Math.ceil(cantidad / p.pack - 1e-9)
    return { id, cantidad, packs, granel: null, coste: redondea(packs * p.precio), producto: p }
  })
}

export const totalLista = (lineas: LineaCompra[], tengo: Set<string> = new Set()) =>
  redondea(lineas.reduce((s, l) => s + (tengo.has(l.id) ? 0 : l.coste), 0))

/** kcal, proteína, hidratos y grasa de una ración. */
export function nutricion(r: Receta): [number, number, number, number] {
  const t: [number, number, number, number] = [0, 0, 0, 0]
  for (const [id, q] of r.ing) {
    const ing = INGREDIENTES[id]
    if (!ing) continue
    const f = ing.unidad === 'ud' ? q : q / 100
    ing.n.forEach((v, i) => (t[i as 0] += v * f))
  }
  return t.map(Math.round) as [number, number, number, number]
}

/** Coste aproximado de una ración (sin redondear a packs). */
export function costeRacion(r: Receta): number {
  return redondea(r.ing.reduce((s, [id, q]) => {
    const p = producto(id)
    return s + (q / p.pack) * p.precio
  }, 0))
}

export function candidatas(m: Momento, excluidos: string[]): Receta[] {
  return RECETAS.filter((r) => r.momentos.includes(m) && !r.ing.some(([id]) => excluidos.includes(id)))
}

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const huecos = (a: Ajustes) => DIAS.flatMap((_, d) => a.momentos.map((m) => [d, m] as const))

/** Menor es mejor: coste en € + penalizaciones por poca variedad o mal equilibrio. */
export function puntuar(plan: Plan, a: Ajustes): number {
  const usadas = plan.dias.flatMap((d) => Object.values(d)).filter((x): x is string => !!x)
  const coste = totalLista(listaCompra(plan, a.personas))
  const cuenta = (g: string) => usadas.filter((id) => RECETA[id]?.grupo === g).length
  const escala = usadas.length / 14
  let pen = (usadas.length - new Set(usadas).size) * 6 * a.personas
  pen += Math.max(0, Math.round(3 * escala) - cuenta('pescado')) * 4 * a.personas
  pen += Math.max(0, Math.round(3 * escala) - cuenta('legumbre')) * 3 * a.personas
  pen += Math.max(0, cuenta('carne_roja') - 1) * 4 * a.personas
  // dos platos del mismo grupo el mismo día cansan
  for (const d of plan.dias) {
    const g = Object.values(d).filter(Boolean).map((id) => RECETA[id!]?.grupo)
    if (g.length === 2 && g[0] === g[1]) pen += a.personas
  }
  if (a.presupuesto > 0 && coste > a.presupuesto) pen += (coste - a.presupuesto) * 3
  return coste + pen
}

const vacio = (): Plan => ({ dias: DIAS.map(() => ({ comida: null, cena: null })) })
const copia = (p: Plan): Plan => ({ dias: p.dias.map((d) => ({ ...d })) })

/** Genera un menú semanal: varios arranques aleatorios + mejora local. Determinista para una semilla. */
export function generarPlan(a: Ajustes, seed = Date.now()): Plan {
  const azar = rng(seed)
  const pick = <T,>(xs: T[]) => xs[Math.floor(azar() * xs.length)]!
  const slots = huecos(a)
  const cand = { comida: candidatas('comida', a.excluidos), cena: candidatas('cena', a.excluidos) }
  if (slots.some(([, m]) => cand[m].length === 0)) throw new Error('No hay recetas que cumplan tus exclusiones')

  let mejor: Plan | null = null
  let mejorP = Infinity
  for (let arranque = 0; arranque < 4; arranque++) {
    let plan = vacio()
    for (const [d, m] of slots) plan.dias[d]![m] = pick(cand[m]).id
    let p = puntuar(plan, a)
    for (let i = 0; i < 1500; i++) {
      const [d, m] = pick(slots)
      const prueba = copia(plan)
      prueba.dias[d]![m] = pick(cand[m]).id
      const pp = puntuar(prueba, a)
      if (pp <= p) [plan, p] = [prueba, pp]
    }
    if (p < mejorP) [mejor, mejorP] = [plan, p]
  }
  return mejor!
}

/** Cambia un plato por la mejor alternativa distinta (con algo de azar para no repetir siempre la misma). */
export function cambiarPlato(plan: Plan, a: Ajustes, dia: number, m: Momento, seed = Date.now()): Plan {
  const azar = rng(seed)
  const actual = plan.dias[dia]?.[m]
  const opciones = candidatas(m, a.excluidos)
    .filter((r) => r.id !== actual)
    .map((r) => {
      const p = copia(plan)
      p.dias[dia]![m] = r.id
      return { p, s: puntuar(p, a) + azar() * 4 * a.personas }
    })
    .sort((x, y) => x.s - y.s)
  return opciones[0]?.p ?? plan
}

import { describe, expect, it } from 'vitest'
import { INGREDIENTES } from '../data/ingredientes'
import { RECETAS } from '../data/recetas'
import { RECETA, cambiarPlato, generarPlan, listaCompra, nutricion, PRODUCTOS, totalLista, type Ajustes } from './planner'

const base: Ajustes = { personas: 3, presupuesto: 0, momentos: ['comida', 'cena'], excluidos: [] }

describe('datos', () => {
  it('cada ingrediente de cada receta tiene nutrición y producto de Alimerka', () => {
    for (const r of RECETAS)
      for (const [id, q] of r.ing) {
        expect(INGREDIENTES[id], `${r.id}: ${id}`).toBeDefined()
        expect(PRODUCTOS[id], `${r.id}: ${id}`).toBeDefined()
        expect(q).toBeGreaterThan(0)
      }
  })
  it('ids de receta únicos', () => {
    expect(new Set(RECETAS.map((r) => r.id)).size).toBe(RECETAS.length)
  })
})

describe('generarPlan', () => {
  it('rellena comida y cena de los 7 días, sin repetir y respetando el momento', () => {
    const plan = generarPlan(base, 1)
    const ids = plan.dias.flatMap((d) => [d.comida, d.cena])
    expect(ids.every(Boolean)).toBe(true)
    expect(new Set(ids).size).toBe(14)
    plan.dias.forEach((d) => {
      expect(RECETA[d.comida!]!.momentos).toContain('comida')
      expect(RECETA[d.cena!]!.momentos).toContain('cena')
    })
  })

  it('es determinista con la misma semilla', () => {
    expect(generarPlan(base, 42)).toEqual(generarPlan(base, 42))
  })

  it('incluye al menos 3 de pescado y 3 de legumbre, y como mucho 1 de carne roja', () => {
    const ids = generarPlan(base, 7).dias.flatMap((d) => [d.comida!, d.cena!])
    const n = (g: string) => ids.filter((id) => RECETA[id]!.grupo === g).length
    expect(n('pescado')).toBeGreaterThanOrEqual(3)
    expect(n('legumbre')).toBeGreaterThanOrEqual(3)
    expect(n('carne_roja')).toBeLessThanOrEqual(1)
  })

  it('respeta los ingredientes excluidos', () => {
    const plan = generarPlan({ ...base, excluidos: ['huevos', 'chorizo'] }, 3)
    for (const d of plan.dias)
      for (const id of [d.comida!, d.cena!]) expect(RECETA[id]!.ing.map(([i]) => i)).not.toContain('huevos')
  })

  it('con solo cenas deja las comidas vacías', () => {
    const plan = generarPlan({ ...base, momentos: ['cena'] }, 5)
    expect(plan.dias.every((d) => d.comida === null && d.cena)).toBe(true)
  })

  it('con presupuesto ajustado sale más barato que sin límite', () => {
    const libre = totalLista(listaCompra(generarPlan(base, 9), 3))
    const justo = totalLista(listaCompra(generarPlan({ ...base, presupuesto: 40 }, 9), 3))
    expect(justo).toBeLessThanOrEqual(libre)
  })

  it('falla con un mensaje claro si las exclusiones lo dejan sin recetas', () => {
    const todo = Object.keys(INGREDIENTES)
    expect(() => generarPlan({ ...base, excluidos: todo }, 1)).toThrow(/exclusiones/)
  })
})

describe('listaCompra', () => {
  it('suma cantidades por persona y redondea a packs completos', () => {
    const plan = { dias: [{ comida: 'espagueti-atun', cena: 'ensalada-garbanzos' }] }
    const l = listaCompra(plan, 3)
    const atun = l.find((x) => x.id === 'atun')!
    expect(atun.cantidad).toBe((60 + 55) * 3) // 345 g
    expect(atun.packs).toBe(3) // latas de 168 g
    expect(atun.coste).toBeCloseTo(3 * 1.96)
    const tomate = l.find((x) => x.id === 'tomate')!
    expect(tomate.granel).toBe(300) // a granel: 300 g
    expect(tomate.coste).toBeCloseTo(0.75)
  })

  it('el total coincide con la suma de líneas y descuenta lo que ya tengo', () => {
    const l = listaCompra(generarPlan(base, 11), 3)
    const suma = Math.round(l.reduce((s, x) => s + x.coste, 0) * 100) / 100
    expect(totalLista(l)).toBeCloseTo(suma)
    const aceite = l.find((x) => x.id === 'aove')!
    expect(totalLista(l, new Set(['aove']))).toBeCloseTo(suma - aceite.coste)
  })
})

describe('cambiarPlato', () => {
  it('cambia solo el plato pedido y por otro distinto', () => {
    const plan = generarPlan(base, 2)
    const nuevo = cambiarPlato(plan, base, 3, 'cena', 1)
    expect(nuevo.dias[3]!.cena).not.toBe(plan.dias[3]!.cena)
    expect(nuevo.dias[3]!.comida).toBe(plan.dias[3]!.comida)
    expect(nuevo.dias[0]).toEqual(plan.dias[0])
  })
})

describe('nutricion', () => {
  it('da valores razonables por ración', () => {
    for (const r of RECETAS) {
      const [kcal, prot] = nutricion(r)
      expect(kcal, r.id).toBeGreaterThan(150)
      expect(kcal, r.id).toBeLessThan(1100)
      expect(prot, r.id).toBeGreaterThan(5)
    }
  })
})

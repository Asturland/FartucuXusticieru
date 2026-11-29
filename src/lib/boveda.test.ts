import { beforeEach, describe, expect, it } from 'vitest'
import { abrirBoveda, BOVEDA, borrarTodo, crearBoveda, guardar, hayBoveda } from './boveda'

// localStorage mínimo en memoria para node
const mem = new Map<string, string>()
globalThis.localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
  removeItem: (k: string) => void mem.delete(k),
  clear: () => mem.clear(),
  key: () => null,
  length: 0,
} as Storage

const ITER = 1000 // rápido en tests

describe('bóveda', () => {
  beforeEach(() => mem.clear())

  it('crea, guarda cifrado y vuelve a abrir con la contraseña correcta', async () => {
    expect(hayBoveda()).toBe(false)
    const s = await crearBoveda('contraseña-1', ITER)
    s.datos = { ajustes: { personas: 2 }, tengo: ['aove'] }
    await guardar(s)
    expect(mem.get(BOVEDA)).not.toContain('aove') // nada en claro
    const otra = await abrirBoveda('contraseña-1')
    expect(otra.datos).toEqual({ ajustes: { personas: 2 }, tengo: ['aove'] })
  })

  it('una contraseña incorrecta no abre', async () => {
    await crearBoveda('buena-clave', ITER)
    await expect(abrirBoveda('mala-clave')).rejects.toThrow(/incorrecta/)
  })

  it('migra los datos antiguos sin cifrar y los borra', async () => {
    mem.set('fartucando:ajustes', JSON.stringify({ personas: 4 }))
    mem.set('fartucando:tengo', '["sal"]')
    mem.set('fartucando:plan', '{roto')
    const s = await crearBoveda('migrar-123', ITER)
    expect(s.datos).toEqual({ ajustes: { personas: 4 }, tengo: ['sal'] })
    expect(mem.has('fartucando:ajustes')).toBe(false)
    expect(mem.has('fartucando:plan')).toBe(false)
    expect((await abrirBoveda('migrar-123')).datos).toEqual(s.datos)
  })

  it('borrarTodo elimina la bóveda', async () => {
    await crearBoveda('borrar-123', ITER)
    borrarTodo()
    expect(hayBoveda()).toBe(false)
  })
})

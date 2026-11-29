import { useEffect, useState } from 'react'

/** useState que persiste en localStorage. Si lo guardado está corrupto o no es válido, usa el valor inicial. */
export function useGuardado<T>(clave: string, inicial: () => T, valido: (v: T) => boolean = () => true) {
  const k = `fartucando:${clave}`
  const [valor, setValor] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(k)
      if (raw === null) return inicial()
      const v = JSON.parse(raw) as T
      return valido(v) ? v : inicial()
    } catch {
      return inicial()
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(valor))
    } catch {
      // almacenamiento lleno o bloqueado (modo privado): la app sigue funcionando sin guardar
    }
  }, [k, valor])
  return [valor, setValor] as const
}

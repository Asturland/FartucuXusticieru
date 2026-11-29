import { useEffect, useMemo, useState } from 'react'
import { INGREDIENTES, type Seccion } from './data/ingredientes'
import precios from './data/precios-alimerka.json'
import { RECETAS, type Grupo, type Momento, type Receta } from './data/recetas'
import {
  cambiarPlato, costeRacion, DIAS, generarPlan, listaCompra, nutricion, RECETA, totalLista,
  type Ajustes, type LineaCompra, type Plan,
} from './lib/planner'
import { guardar, pendiente, type Sesion } from './lib/boveda'
import { Puerta } from './Puerta'

const eur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const AJUSTES: Ajustes = { personas: 3, presupuesto: 0, momentos: ['comida', 'cena'], excluidos: [] }
const SECCIONES: Seccion[] = ['Fruta y verdura', 'Carne', 'Pescado', 'Charcutería', 'Huevos y lácteos', 'Congelados', 'Despensa']
const GRUPO: Record<Grupo, string> = {
  legumbre: 'Legumbre', pescado: 'Pescado', carne: 'Carne', carne_roja: 'Carne roja', huevo: 'Huevo', verdura: 'Verdura', pasta_arroz: 'Pasta y arroz',
}
const MOMENTO: Record<Momento, string> = { comida: 'Comida', cena: 'Cena' }
type Pestana = 'menu' | 'compra' | 'recetas' | 'ajustes'

function cantidad(id: string, q: number) {
  const u = INGREDIENTES[id]?.unidad ?? 'g'
  if (u === 'ud') return `${Math.ceil(q)} ud`
  const r = Math.round(q / 5) * 5 || Math.round(q)
  return r >= 1000 ? `${(r / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 })} ${u === 'g' ? 'kg' : 'l'}` : `${r} ${u}`
}

const intentar = (a: Ajustes) => {
  try {
    return generarPlan(a)
  } catch {
    return null
  }
}

const planValido = (p: Plan | null, a: Ajustes) =>
  !!p && p.dias.length === 7 && p.dias.every((d) => a.momentos.every((m) => d[m] && RECETA[d[m]!]))

const ajustesValidos = (v: Ajustes | undefined): v is Ajustes =>
  Number.isInteger(v?.personas) && v!.personas >= 1 && v!.personas <= 12 && typeof v!.presupuesto === 'number' && v!.presupuesto >= 0
  && Array.isArray(v!.momentos) && v!.momentos.length > 0 && v!.momentos.every((m) => m === 'comida' || m === 'cena') && Array.isArray(v!.excluidos)

const BLOQUEO_MS = 5 * 60_000

export default function App() {
  const [sesion, setSesion] = useState<Sesion | null>(null)

  // Tras 5 minutos en segundo plano se recarga: la clave desaparece de memoria y vuelve a pedirse la contraseña
  useEffect(() => {
    let oculto = 0
    const f = () => {
      if (document.hidden) oculto = Date.now()
      else if (oculto && Date.now() - oculto > BLOQUEO_MS) location.reload()
    }
    document.addEventListener('visibilitychange', f)
    return () => document.removeEventListener('visibilitychange', f)
  }, [])

  return sesion ? <Abierta sesion={sesion} /> : <Puerta onAbierto={setSesion} />
}

function Abierta({ sesion }: { sesion: Sesion }) {
  const [ajustes, setAjustes] = useState<Ajustes>(() => {
    const a = sesion.datos.ajustes as Ajustes | undefined
    return ajustesValidos(a) ? a : AJUSTES
  })
  // Si no hay menú guardado, o ya no encaja con los ajustes, se genera uno nuevo.
  const [plan, setPlan] = useState<Plan | null>(() => {
    const p = sesion.datos.plan as Plan | null
    return planValido(p, ajustes) ? p : intentar(ajustes)
  })
  const [tengo, setTengo] = useState<string[]>(() => (Array.isArray(sesion.datos.tengo) ? (sesion.datos.tengo as string[]) : []))

  useEffect(() => {
    void guardar({ key: sesion.key, datos: { ajustes, plan, tengo } })
  }, [sesion, ajustes, plan, tengo])

  const [pestana, setPestana] = useState<Pestana>('menu')
  const [abierta, setAbierta] = useState<Receta | null>(null)
  const [error, setError] = useState('')

  const nuevo = (a = ajustes) => {
    try {
      setPlan(generarPlan(a))
      setTengo([])
      setError('')
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const lineas = useMemo(() => (plan ? listaCompra(plan, ajustes.personas) : []), [plan, ajustes.personas])
  const tengoSet = useMemo(() => new Set(tengo), [tengo])
  const total = totalLista(lineas, tengoSet)
  const raciones = plan ? plan.dias.flatMap((d) => Object.values(d)).filter(Boolean).length * ajustes.personas : 0

  const guardarAjustes = (a: Ajustes) => {
    const cambiaMenu = JSON.stringify([a.momentos, a.excluidos, a.presupuesto]) !== JSON.stringify([ajustes.momentos, ajustes.excluidos, ajustes.presupuesto])
    setAjustes(a)
    if (cambiaMenu) nuevo(a)
  }

  return (
    <div className="app entra">
      <header className="cabecera">
        <h1>Fartucando</h1>
        <div className="resumen">
          <span><b>{eur.format(total)}</b> la semana</span>
          {raciones > 0 && <span>{eur.format(total / raciones)} / ración</span>}
          {ajustes.presupuesto > 0 && (
            <span className={total > ajustes.presupuesto ? 'mal' : 'bien'}>
              {total > ajustes.presupuesto ? 'Te pasas' : 'Dentro'} de {eur.format(ajustes.presupuesto)}
            </span>
          )}
        </div>
      </header>

      <main>
        {(error || !plan) && <p className="aviso mal">{error || 'No hay recetas que cumplan tus exclusiones'}. Revisa los ingredientes excluidos en Ajustes.</p>}
        {pestana === 'menu' && plan && (
          <Menu plan={plan} ajustes={ajustes} onAbrir={setAbierta} onNuevo={() => nuevo()}
            onCambiar={(d, m) => setPlan(cambiarPlato(plan, ajustes, d, m))} />
        )}
        {pestana === 'compra' && (
          <Compra lineas={lineas} tengo={tengoSet} total={total}
            onMarcar={(id) => setTengo(tengoSet.has(id) ? tengo.filter((x) => x !== id) : [...tengo, id])}
            onLimpiar={() => setTengo([])} />
        )}
        {pestana === 'recetas' && <Recetas onAbrir={setAbierta} />}
        {pestana === 'ajustes' && <AjustesVista ajustes={ajustes} onGuardar={guardarAjustes} />}
      </main>

      <nav className="pestanas" aria-label="Secciones">
        {([['menu', 'Menú', '🍽️'], ['compra', 'Compra', '🛒'], ['recetas', 'Recetas', '📖'], ['ajustes', 'Ajustes', '⚙️']] as const).map(([id, txt, ico]) => (
          <button key={id} className={pestana === id ? 'activa' : ''} aria-current={pestana === id ? 'page' : undefined} onClick={() => setPestana(id)}>
            <span aria-hidden="true">{ico}</span>{txt}
          </button>
        ))}
      </nav>

      {abierta && <Detalle receta={abierta} personas={ajustes.personas} onCerrar={() => setAbierta(null)} />}
    </div>
  )
}

function Menu({ plan, ajustes, onAbrir, onNuevo, onCambiar }: {
  plan: Plan; ajustes: Ajustes; onAbrir: (r: Receta) => void; onNuevo: () => void; onCambiar: (d: number, m: Momento) => void
}) {
  const kcalDia = Math.round(plan.dias.reduce((s, d) => s + ajustes.momentos.reduce((t, m) => t + nutricion(RECETA[d[m]!]!)[0], 0), 0) / 7)
  return (
    <section>
      <div className="fila-acciones">
        <p className="nota">≈ {kcalDia} kcal por persona y día entre {ajustes.momentos.map((m) => MOMENTO[m].toLowerCase()).join(' y ')}.</p>
        <button className="boton" onClick={onNuevo}>Nuevo menú</button>
      </div>
      {plan.dias.map((dia, d) => (
        <article key={DIAS[d]} className="dia">
          <h2>{DIAS[d]}</h2>
          {ajustes.momentos.map((m) => {
            const r = RECETA[dia[m]!]!
            const [kcal] = nutricion(r)
            return (
              <div key={m} className="plato">
                <button className="plato-info" onClick={() => onAbrir(r)}>
                  <small>{MOMENTO[m]} · {GRUPO[r.grupo]}</small>
                  <strong>{r.nombre}</strong>
                  <small>{r.minutos} min · {kcal} kcal · {eur.format(costeRacion(r))}/ración</small>
                </button>
                <button className="icono" aria-label={`Cambiar ${MOMENTO[m].toLowerCase()} del ${DIAS[d]}`} onClick={() => onCambiar(d, m)}>↻</button>
              </div>
            )
          })}
        </article>
      ))}
    </section>
  )
}

function Compra({ lineas, tengo, total, onMarcar, onLimpiar }: {
  lineas: LineaCompra[]; tengo: Set<string>; total: number; onMarcar: (id: string) => void; onLimpiar: () => void
}) {
  return (
    <section>
      <div className="fila-acciones">
        <p className="nota">Marca lo que ya tienes en casa o vas metiendo en el carro: se descuenta del total.</p>
        {tengo.size > 0 && <button className="boton secundario" onClick={onLimpiar}>Desmarcar</button>}
      </div>
      {SECCIONES.map((s) => {
        const items = lineas.filter((l) => INGREDIENTES[l.id]?.seccion === s)
        if (!items.length) return null
        return (
          <div key={s} className="seccion">
            <h2>{s}</h2>
            <ul>
              {items.map((l) => (
                <li key={l.id} className={tengo.has(l.id) ? 'tachado' : ''}>
                  <label>
                    <input type="checkbox" checked={tengo.has(l.id)} onChange={() => onMarcar(l.id)} />
                    <span className="compra-txt">
                      <strong>{l.producto.nombre}</strong>
                      <small>
                        {l.packs !== null
                          ? `${l.packs} × ${eur.format(l.producto.precio)} · necesitas ${cantidad(l.id, l.cantidad)}`
                          : `Pide ${cantidad(l.id, l.granel!)} · ${eur.format(l.producto.precio)}/kg`}
                      </small>
                    </span>
                  </label>
                  <span className="precio">{eur.format(l.coste)}</span>
                  <a className="icono" href={`https://www.alimerkaonline.es/${l.producto.pid}.html`} target="_blank" rel="noreferrer noopener" aria-label={`Ver ${l.producto.nombre} en Alimerka`}>↗</a>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <p className="total">Total pendiente: <b>{eur.format(total)}</b></p>
      <p className="nota">Precios de {precios.tienda} ({precios.zona}) consultados el {new Date(precios.actualizado).toLocaleDateString('es-ES')}. Pueden variar por ofertas. La despensa básica (sal, especias, vinagre) no se cuenta.</p>
    </section>
  )
}

function Recetas({ onAbrir }: { onAbrir: (r: Receta) => void }) {
  const [grupo, setGrupo] = useState<Grupo | ''>('')
  const lista = RECETAS.filter((r) => !grupo || r.grupo === grupo)
  return (
    <section>
      <div className="chips">
        <button className={grupo === '' ? 'chip activa' : 'chip'} onClick={() => setGrupo('')}>Todas</button>
        {(Object.keys(GRUPO) as Grupo[]).map((g) => (
          <button key={g} className={grupo === g ? 'chip activa' : 'chip'} onClick={() => setGrupo(g)}>{GRUPO[g]}</button>
        ))}
      </div>
      <ul className="lista-recetas">
        {lista.map((r) => (
          <li key={r.id}>
            <button className="plato-info" onClick={() => onAbrir(r)}>
              <strong>{r.nombre}</strong>
              <small>{r.momentos.map((m) => MOMENTO[m]).join(' / ')} · {r.minutos} min · {nutricion(r)[0]} kcal · {eur.format(costeRacion(r))}/ración</small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Detalle({ receta, personas, onCerrar }: { receta: Receta; personas: number; onCerrar: () => void }) {
  const [kcal, prot, hc, grasa] = nutricion(receta)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onCerrar])
  return (
    <div className="fondo" onClick={onCerrar}>
      <div className="hoja" role="dialog" aria-modal="true" aria-labelledby="titulo-receta" onClick={(e) => e.stopPropagation()}>
        <button className="icono cerrar" aria-label="Cerrar" onClick={onCerrar}>✕</button>
        <h2 id="titulo-receta">{receta.nombre}</h2>
        <p className="nota">{receta.minutos} min · {GRUPO[receta.grupo]} · {eur.format(costeRacion(receta))}/ración</p>
        <div className="macros">
          <span><b>{kcal}</b> kcal</span><span><b>{prot} g</b> proteína</span><span><b>{hc} g</b> hidratos</span><span><b>{grasa} g</b> grasa</span>
        </div>
        <h3>Ingredientes para {personas}</h3>
        <ul className="ingredientes">
          {receta.ing.map(([id, q]) => <li key={id}><span>{INGREDIENTES[id]?.nombre}</span><span>{cantidad(id, q * personas)}</span></li>)}
        </ul>
        <h3>Pasos</h3>
        <ol className="pasos">{receta.pasos.map((p) => <li key={p}>{p}</li>)}</ol>
      </div>
    </div>
  )
}

function AjustesVista({ ajustes, onGuardar }: { ajustes: Ajustes; onGuardar: (a: Ajustes) => void }) {
  const [a, setA] = useState(ajustes)
  const usados = useMemo(() => [...new Set(RECETAS.flatMap((r) => r.ing.map(([id]) => id)))]
    .sort((x, y) => INGREDIENTES[x]!.nombre.localeCompare(INGREDIENTES[y]!.nombre)), [])
  const cambiado = JSON.stringify(a) !== JSON.stringify(ajustes)
  const toggle = <T,>(xs: T[], x: T) => (xs.includes(x) ? xs.filter((y) => y !== x) : [...xs, x])

  return (
    <section className="ajustes">
      <label className="campo">
        <span>Personas</span>
        <input type="number" min={1} max={12} value={a.personas}
          onChange={(e) => setA({ ...a, personas: Math.min(12, Math.max(1, Number(e.target.value) || 1)) })} />
      </label>
      <label className="campo">
        <span>Presupuesto semanal (€, 0 = sin límite)</span>
        <input type="number" min={0} step={5} value={a.presupuesto}
          onChange={(e) => setA({ ...a, presupuesto: Math.max(0, Number(e.target.value) || 0) })} />
      </label>
      <fieldset className="campo">
        <legend>Qué planificar</legend>
        {(['comida', 'cena'] as Momento[]).map((m) => (
          <label key={m} className="check">
            <input type="checkbox" checked={a.momentos.includes(m)} disabled={a.momentos.length === 1 && a.momentos.includes(m)}
              onChange={() => setA({ ...a, momentos: (['comida', 'cena'] as Momento[]).filter((x) => x === m ? !a.momentos.includes(m) : a.momentos.includes(x)) })} />
            {MOMENTO[m]}
          </label>
        ))}
      </fieldset>
      <fieldset className="campo">
        <legend>No quiero (ingredientes)</legend>
        <div className="chips">
          {usados.map((id) => (
            <button key={id} type="button" aria-pressed={a.excluidos.includes(id)} className={a.excluidos.includes(id) ? 'chip tachada' : 'chip'}
              onClick={() => setA({ ...a, excluidos: toggle(a.excluidos, id) })}>{INGREDIENTES[id]!.nombre}</button>
          ))}
        </div>
      </fieldset>
      <button className="boton" disabled={!cambiado} onClick={() => onGuardar(a)}>Guardar{cambiado ? ' y recalcular' : ''}</button>
      <p className="nota">Tus ajustes y tu menú se guardan cifrados con tu contraseña, solo en este navegador.</p>
      <Tema />
      <button type="button" className="boton secundario" onClick={() => void pendiente().then(() => location.reload())}>Bloquear ahora</button>
    </section>
  )
}

/** Claro/oscuro. El inicial lo pone public/tema.js antes de pintar; aquí solo se alterna y se recuerda. */
function Tema() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))
  const cambiar = (o: boolean) => {
    setOscuro(o)
    document.documentElement.classList.toggle('dark', o)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', o ? '#3a3529' : '#e2d1a2')
    localStorage.setItem('fartucando:tema', o ? 'dark' : 'light')
  }
  return (
    <fieldset className="campo">
      <legend>Tema</legend>
      <div className="chips">
        <button type="button" className={oscuro ? 'chip' : 'chip activa'} aria-pressed={!oscuro} onClick={() => cambiar(false)}>☀️ Claro</button>
        <button type="button" className={oscuro ? 'chip activa' : 'chip'} aria-pressed={oscuro} onClick={() => cambiar(true)}>🌙 Oscuro</button>
      </div>
    </fieldset>
  )
}

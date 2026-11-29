export type Escena = 'llega' | 'espera' | 'niega' | 'come'

/** Un crío a la mesa. `x` es el centro; la animación va en CSS (.fc-*) según la escena. */
function Crio({ x, nina }: { x: number; nina?: boolean }) {
  const camisa = nina ? 'var(--destructive)' : 'var(--chart-4)'
  const pelo = nina ? '#8a4b2a' : '#4a3426'
  return (
    <g className={`fc-crio ${nina ? 'fc-nina' : 'fc-nino'}`} transform={`translate(${x} 0)`}>
      {/* piernas que asoman bajo el mantel */}
      <g className="fc-pie fc-pie-a"><rect x="-12" y="128" width="7" height="14" rx="3" fill="#6b5446" /><ellipse cx="-8.5" cy="143" rx="6" ry="3.5" fill="#3f322a" /></g>
      <g className="fc-pie fc-pie-b"><rect x="5" y="128" width="7" height="14" rx="3" fill="#6b5446" /><ellipse cx="8.5" cy="143" rx="6" ry="3.5" fill="#3f322a" /></g>
      <g className="fc-cuerpo">
        <rect x="-22" y="62" width="44" height="42" rx="16" fill={camisa} />
        <ellipse className="fc-barriga" cx="0" cy="92" rx="14" ry="10" fill={camisa} stroke="rgb(0 0 0 / 0.12)" />
        <g className="fc-cabeza">
          {nina && (
            <g className="fc-coletas" fill={pelo}>
              <circle cx="-24" cy="40" r="8" /><circle cx="24" cy="40" r="8" />
              <circle cx="-18" cy="34" r="3" fill="var(--chart-1)" /><circle cx="18" cy="34" r="3" fill="var(--chart-1)" />
            </g>
          )}
          <circle cx="0" cy="44" r="20" fill="#f2c9a0" />
          {nina
            ? <path d="M-20 42 C-21 22 21 22 20 42 C14 33 6 30 -2 31 C-8 32 -15 35 -20 42Z" fill={pelo} />
            : <path d="M-19 40 C-20 24 20 22 19 38 C15 32 8 29 0 30 C-6 30 -14 33 -19 40Z M-4 26 l4 -6 l3 6Z" fill={pelo} />}
          <g className="fc-ojos" fill="#3f322a"><circle cx="-7" cy="44" r="2.2" /><circle cx="7" cy="44" r="2.2" /></g>
          <g className="fc-carrillos" fill="#e8907e" opacity="0.55"><circle cx="-12" cy="51" r="4" /><circle cx="12" cy="51" r="4" /></g>
          <ellipse className="fc-boca" cx="0" cy="54" rx="4.5" ry="3" fill="#8f3b2f" />
        </g>
      </g>
    </g>
  )
}

/** Brazo con tenedor (va delante de la mesa para llegar al plato). */
function Brazo({ x, nina }: { x: number; nina?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className={`fc-brazo ${nina ? 'fc-brazo-nina' : 'fc-brazo-nino'}`}>
        <path d="M16 70 Q28 84 18 100" stroke={nina ? 'var(--destructive)' : 'var(--chart-4)'} strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="18" cy="100" r="5" fill="#f2c9a0" />
        <g stroke="#9a9a9a" strokeWidth="1.6" strokeLinecap="round">
          <path d="M18 100 L10 88" /><path d="M10 88 l-3 -4 M10 88 l-1 -5 M10 88 l2 -5" />
        </g>
      </g>
    </g>
  )
}

function Plato({ x, lado }: { x: number; lado: 'izq' | 'der' }) {
  return (
    <g className={`fc-plato fc-plato-${lado}`} transform={`translate(${x} 0)`}>
      <g className="fc-vapor" stroke="var(--muted-foreground)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M-8 92 q-4 -6 0 -12 t0 -12" /><path d="M0 90 q-4 -6 0 -12 t0 -12" /><path d="M8 92 q-4 -6 0 -12 t0 -12" />
      </g>
      <ellipse cx="0" cy="104" rx="24" ry="7" fill="#fdfbf6" stroke="var(--border)" strokeWidth="1.5" />
      <g className="fc-comida">
        <ellipse cx="0" cy="101" rx="15" ry="5" fill="#c9773f" />
        <circle cx="-6" cy="99" r="3" fill="#f3ead2" /><circle cx="1" cy="98" r="3" fill="#f3ead2" /><circle cx="7" cy="100" r="3" fill="#f3ead2" />
        <circle cx="-2" cy="101" r="2.5" fill="#a83a2a" /><circle cx="4" cy="96.5" r="2.5" fill="#a83a2a" />
      </g>
    </g>
  )
}

/** Niño y niña fartucándose (llenándose de comida) a la mesa. */
export function Fartucones({ escena }: { escena: Escena }) {
  return (
    <svg className={`fartucones fc-${escena}`} viewBox="0 0 260 150" role="img" aria-label="Un niño y una niña sentados a la mesa con un plato de fabes">
      <Crio x={78} />
      <Crio x={182} nina />
      <rect className="fc-mesa" x="18" y="98" width="224" height="8" rx="3" fill="var(--border)" />
      <Plato x={88} lado="izq" />
      <Plato x={172} lado="der" />
      <Brazo x={78} />
      <g transform="translate(260 0) scale(-1 1)"><Brazo x={78} nina /></g>
      <g className="fc-mantel">
        <rect x="18" y="104" width="224" height="34" fill="var(--popover)" stroke="var(--border)" strokeWidth="1.5" />
        <path d="M18 112 h224 M18 121 h224 M18 130 h224" stroke="var(--destructive)" strokeWidth="3" opacity="0.45" />
        <path d="M46 104 v34 M74 104 v34 M102 104 v34 M130 104 v34 M158 104 v34 M186 104 v34 M214 104 v34" stroke="var(--destructive)" strokeWidth="3" opacity="0.45" />
      </g>
    </svg>
  )
}

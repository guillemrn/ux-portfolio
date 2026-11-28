// Ilustraciones de cada servicio. Se mueven con el cursor mediante las
// variables CSS --mx y --my (0–1) que define la tarjeta. Sin librería de iconos.

const glass = 'rgba(255,255,255,.14)';
const line = 'rgba(255,255,255,.55)';

/** Web: una ventana de navegador que se inclina hacia el cursor. */
export const WebArt = () => (
  <div className="sa-web" aria-hidden="true">
    <svg viewBox="0 0 260 170" className="w-full">
      <rect x="1" y="1" width="258" height="168" rx="14" fill={glass} stroke="rgba(255,255,255,.3)" />
      <circle cx="18" cy="17" r="4" fill="rgba(255,255,255,.5)" />
      <circle cx="31" cy="17" r="4" fill="rgba(255,255,255,.35)" />
      <circle cx="44" cy="17" r="4" fill="rgba(255,255,255,.2)" />
      <rect x="64" y="11" width="120" height="12" rx="6" fill="rgba(255,255,255,.14)" />
      <line x1="1" y1="33" x2="259" y2="33" stroke="rgba(255,255,255,.2)" />
      <rect x="20" y="52" width="140" height="14" rx="4" fill="#fff" />
      <rect x="20" y="72" width="100" height="14" rx="4" fill="#fff" opacity=".85" />
      <rect x="20" y="96" width="120" height="6" rx="3" fill="rgba(255,255,255,.4)" />
      <rect x="20" y="108" width="90" height="6" rx="3" fill="rgba(255,255,255,.4)" />
      <rect className="sa-web-cta" x="20" y="128" width="78" height="24" rx="12" fill="#fff" />
      <rect x="176" y="52" width="64" height="100" rx="10" fill="rgba(255,255,255,.16)" />
    </svg>
  </div>
);

/** Automatización: un flujo de tres pasos con datos que viajan. */
export const AutoArt = () => (
  <div className="sa-auto" aria-hidden="true">
    <svg viewBox="0 0 260 170" className="w-full overflow-visible">
      <path className="sa-flow" d="M48 40 C 130 40, 130 85, 130 85 S 130 130, 212 130" fill="none" stroke={line} strokeWidth="2" strokeDasharray="6 8" />
    </svg>
    <span className="sa-node" style={{ left: '2%', top: '12%', ['--d' as string]: '10px' }}>WhatsApp</span>
    <span className="sa-node sa-node-on" style={{ left: '34%', top: '40%', ['--d' as string]: '22px' }}>Pedido</span>
    <span className="sa-node" style={{ right: '0%', top: '68%', ['--d' as string]: '34px' }}>Reporte</span>
  </div>
);

/** Productos: pantallas apiladas que se abren en abanico. */
export const ProductArt = () => (
  <div className="sa-prod" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <div key={i} className="sa-screen" style={{ ['--i' as string]: i - 1 }}>
        <span className="block h-2 w-10 rounded-full bg-white/60" />
        <span className="mt-3 block h-10 rounded-lg bg-white/25" />
        <span className="mt-2 block h-2 w-16 rounded-full bg-white/40" />
        <span className="mt-1.5 block h-2 w-12 rounded-full bg-white/30" />
        <span className="mt-auto block h-6 rounded-full bg-white" />
      </div>
    ))}
  </div>
);

/** Consultoría: una ruta con tres hitos que se dibuja al pasar el cursor. */
export const RouteArt = () => (
  <div className="sa-route" aria-hidden="true">
    <svg viewBox="0 0 260 170" className="w-full overflow-visible">
      <path d="M14 150 C 80 150, 70 90, 130 90 S 190 24, 246 22" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
      <path className="sa-route-path" d="M14 150 C 80 150, 70 90, 130 90 S 190 24, 246 22" fill="none" stroke="#fff" strokeWidth="2.5" pathLength="1" />
      {[
        [14, 150, '1'],
        [130, 90, '2'],
        [246, 22, '3'],
      ].map(([x, y, n]) => (
        <g key={n} className="sa-stop">
          <circle cx={x} cy={y} r="13" fill="#fff" />
          <text x={x} y={Number(y) + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#150F33">{n}</text>
        </g>
      ))}
    </svg>
  </div>
);

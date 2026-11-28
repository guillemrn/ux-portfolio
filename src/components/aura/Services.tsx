import { useRef } from 'react';
import { Orb, Grain } from './Aura';
import { SERVICES } from '../../data/site';
import { WebArt, AutoArt, ProductArt, RouteArt } from './ServiceArt';

const ART = [WebArt, AutoArt, ProductArt, RouteArt];

const ServiceCard: React.FC<{ index: number }> = ({ index }) => {
  const s = SERVICES[index];
  const Art = ART[index];
  const ref = useRef<HTMLAnchorElement>(null);

  // Guarda la posición del cursor (0–1) para que el aura y la ilustración reaccionen.
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height).toFixed(3));
  };
  const leave = () => {
    ref.current?.style.setProperty('--mx', '0.5');
    ref.current?.style.setProperty('--my', '0.5');
  };

  return (
    <a
      ref={ref}
      href="#contacto"
      onPointerMove={move}
      onPointerLeave={leave}
      className="svc group relative isolate flex min-h-[440px] w-[84%] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[28px] p-6 text-white sm:min-h-[520px] sm:w-auto sm:p-7"
      style={{ background: s.base }}
    >
      <div className="svc-orb">
        <Orb gradient={s.aura} size="120%" />
      </div>
      <Grain />

      <div className="relative">
        <div className="flex justify-between gap-4 text-[14px] text-white/70">
          <span>{s.n}</span>
          <span className="text-right">{s.items.slice(0, 3).join(' · ')}</span>
        </div>
        <h3 className="mt-4 text-[clamp(36px,2.7vw,44px)] leading-[0.98] [overflow-wrap:anywhere]">{s.title}</h3>
      </div>

      <div className="svc-art relative my-6">
        <Art />
      </div>

      <div className="relative flex items-end justify-between gap-4">
        <p className="max-w-[22ch] text-[17px] leading-snug">{s.benefit}</p>
        <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-[20px] backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-aura-ink">
          ↗
        </span>
      </div>
    </a>
  );
};

export const Services: React.FC = () => (
  <section id="servicios" aria-labelledby="servicios-t" className="mx-auto w-full max-w-[1440px] scroll-mt-6 px-4 py-12 sm:px-8 sm:py-24 lg:px-[60px]">
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <h2 id="servicios-t" className="text-[clamp(52px,6.4vw,96px)] leading-[0.92]">Servicios</h2>
      <p className="max-w-[30ch] text-[16px] text-aura-muted">Una sola persona, de la idea al lanzamiento.</p>
    </div>
    <p className="-mt-4 mb-5 text-[14px] text-aura-muted sm:hidden" aria-hidden="true">Desliza para ver los cuatro →</p>
    <div className="svc-scroller reveal -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
      {SERVICES.map((s, i) => (
        <ServiceCard key={s.n} index={i} />
      ))}
    </div>
  </section>
);

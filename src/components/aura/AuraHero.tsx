import { useEffect, useRef, useState } from 'react';
import { Orb, Grain, Arrow } from './Aura';

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#diagnostico', label: 'Diagnóstico' },
  { href: '#trabajo', label: 'Trabajo' },
  { href: '#preguntas', label: 'Preguntas' },
];

// La palabra clave rota entre tipos de negocio. Termina siempre en "negocio".
const WORDS = ['negocio', 'tienda', 'taller', 'consultorio', 'restaurante', 'marca'];

const PROOF = [
  'Más de 5 años creando software',
  'Diseño + código en una sola persona',
  'Negocios propios en operación',
  'Trato directo, sin intermediarios',
];

export const AuraHero: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Rota la palabra cada 2.4 s (no rota si el usuario pidió reducir movimiento).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // El aura se deja atraer por el cursor (solo con mouse).
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !box.current) return;
    const el = box.current;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width).toFixed(3);
    const y = ((e.clientY - r.top) / r.height).toFixed(3);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--hx', x);
      el.style.setProperty('--hy', y);
    });
  };
  const leave = () => {
    box.current?.style.setProperty('--hx', '0.62');
    box.current?.style.setProperty('--hy', '0.55');
  };

  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        ref={box}
        onPointerMove={move}
        onPointerLeave={leave}
        className="hero-box aura-night relative isolate flex flex-col overflow-hidden rounded-[24px] sm:rounded-[28px]"
        style={{ height: 'clamp(560px, calc(100svh - 96px), 940px)' }}
      >
        <div className="hero-orb" aria-hidden="true">
          <Orb drift size="clamp(520px, 62vw, 980px)" x="50%" y="50%" />
        </div>
        <Grain />

        <header className="relative z-30 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
          <a href="#" className="whitespace-nowrap font-serif text-[20px] leading-none tracking-tight sm:text-[26px]">
            Guillermo Moreno
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-8 text-[15px] text-white/75 md:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="link-slide pb-0.5 transition-colors duration-300 hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contacto" className="hidden rounded-full border border-white/30 px-4 py-2 text-[15px] font-medium transition-colors hover:bg-white hover:text-aura-ink sm:inline-flex">
              Hablemos
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu-movil"
              onClick={() => setOpen((v) => !v)}
              className={`relative z-30 grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 md:hidden ${open ? 'border-white bg-white text-aura-ink' : 'border-white/30'}`}
            >
              <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </header>

        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          inert={!open}
          className={`mobile-menu absolute inset-0 z-20 flex flex-col justify-end bg-aura-ink/80 px-5 pb-8 pt-24 backdrop-blur-xl md:hidden ${open ? 'is-open' : ''}`}
        >
          <ul className="border-t border-white/15">
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ ['--i' as string]: i }} className="mobile-menu-item border-b border-white/15">
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-serif text-[36px] leading-none">
                  {l.label}
                  <span aria-hidden="true" className="text-[20px] text-white/50">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            style={{ ['--i' as string]: LINKS.length }}
            className="mobile-menu-item group mt-8 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-white text-[17px] font-semibold text-aura-ink"
          >
            Hablemos de tu proyecto <Arrow />
          </a>
        </nav>

        <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-7 sm:px-8 sm:pb-10">
          <h1 className="max-w-[12ch] leading-[0.92]" style={{ fontSize: 'clamp(50px, min(9.4vw, 15svh), 156px)' }}>
            Tecnología que trabaja para tu <span className="sr-only">negocio.</span>
            <em aria-hidden="true" className="hero-word-slot block italic">
              <span key={word} className="hero-word inline-block">
                {WORDS[word]}.
              </span>
            </em>
          </h1>
          <div className="mt-5 flex flex-col gap-6 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[36ch] text-[18px] leading-snug text-white/85 sm:text-[21px]">
              Diseño y construyo sitios, automatizaciones y apps para que vendas más y trabajes menos.
            </p>
            <div className="grid gap-3 sm:flex sm:flex-wrap">
              <a href="#contacto" className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[16px] font-semibold text-aura-ink transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(255,106,61,.45)]">
                Hablemos de tu proyecto <Arrow />
              </a>
              <a href="#diagnostico" className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-[16px] font-medium transition-colors hover:bg-white/10">
                Diagnóstico gratis
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Móvil: cinta que se desliza sola. Escritorio: una fila. */}
      <div className="proof-marquee overflow-hidden py-5 sm:hidden" aria-hidden="true">
        <div className="proof-track flex w-max gap-8 text-[14px] text-aura-muted">
          {[...PROOF, ...PROOF].map((p, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              {p}
              <span className="h-1 w-1 rounded-full bg-aura-muted/50" />
            </span>
          ))}
        </div>
      </div>
      <ul className="hidden justify-between gap-x-8 px-8 py-5 text-[14px] text-aura-muted sm:flex sm:flex-wrap">
        {PROOF.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <ul className="sr-only">
        {PROOF.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
};

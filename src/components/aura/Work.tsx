import { Link } from 'react-router-dom';
import { Orb, Grain, Arrow } from './Aura';

/* ---------- Grofit: proyecto principal ---------- */

const GROFIT_STEPS: [string, string][] = [
  ['El problema', 'Llevaba mi negocio en Excel y capturaba cada venta dos veces.'],
  ['Lo que construí', 'Una app para registrar ventas, gastos e inventario desde el celular, en el momento.'],
  ['Hoy', 'Producto activo: lo uso en Almara y ya tiene sus primeros usuarios.'],
];
const GROFIT_SKILLS = ['Estrategia', 'Investigación', 'UX/UI', 'Desarrollo con IA', 'Analítica'];

const Featured: React.FC = () => (
  <Link
    to="/project/artisan"
    aria-label="Grofit: ver caso completo"
    className="reveal group aura-night relative isolate grid overflow-hidden rounded-[28px] text-white lg:min-h-[720px] lg:grid-cols-[0.95fr_1.05fr]"
  >
    <Orb
      gradient="radial-gradient(circle, #FFD8B0 0%, #FF6A3D 38%, #FF4F8B 60%, rgba(255,79,139,0) 76%)"
      size="clamp(520px, 70vw, 1100px)"
      x="78%"
      y="60%"
      opacity={0.9}
      drift
    />
    <Grain />

    <div className="relative order-2 flex flex-col justify-between gap-10 p-6 sm:p-10 lg:order-1 lg:p-14">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-[14px] font-semibold text-aura-ink">
            <span className="h-2 w-2 rounded-full bg-aura-orange" />
            Producto propio
          </span>
          <span className="inline-flex h-9 items-center rounded-full border border-white/30 px-3.5 text-[14px]">Activo</span>
        </div>
        <h3 className="mt-8 text-[clamp(72px,9vw,140px)] leading-[0.85]">Grofit</h3>
      </div>

      <dl className="space-y-5">
        {GROFIT_STEPS.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t border-white/20 pt-4 sm:grid-cols-[140px_1fr] sm:gap-6">
            <dt className="text-[14px] text-white/60">{k}</dt>
            <dd className="m-0 text-[clamp(18px,1.5vw,21px)] leading-snug">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-5">
        <ul className="flex flex-wrap gap-2" aria-label="Lo que hice">
          {GROFIT_SKILLS.map((s) => (
            <li key={s} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[13px] backdrop-blur-md">{s}</li>
          ))}
        </ul>
        <span className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-aura-ink">
          Ver caso completo <Arrow />
        </span>
      </div>
    </div>

    <div className="relative order-1 h-[clamp(280px,70vw,480px)] overflow-hidden lg:order-2 lg:h-auto" aria-hidden="true">
      {/* Escritorio */}
      <img
        src="/projects/grofit/escritorio-inicio.webp"
        alt=""
        loading="lazy"
        className="absolute left-[10%] top-[10%] w-[130%] max-w-none rounded-[14px] shadow-[0_40px_120px_rgba(0,0,0,.45)] transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-2 lg:left-[6%] lg:top-[12%] lg:w-[140%]"
      />
      {/* Ticket */}
      <img
        src="/projects/grofit/ticket.webp"
        alt=""
        loading="lazy"
        className="absolute bottom-[-8%] right-[4%] w-[26%] rotate-[5deg] rounded-[6px] shadow-[0_30px_80px_rgba(0,0,0,.4)] transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-4 group-hover:rotate-[2deg] lg:bottom-[6%] lg:w-[24%]"
      />
      {/* Móvil */}
      <div className="absolute bottom-[-14%] left-[4%] w-[28%] rounded-[26px] bg-[#0D0B16] p-[5px] shadow-[0_40px_100px_rgba(0,0,0,.5)] ring-1 ring-white/15 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-5 lg:bottom-[4%] lg:left-[2%] lg:w-[26%]">
        <img src="/projects/grofit/movil-venta-guardada.webp" alt="" loading="lazy" className="block w-full rounded-[22px]" />
      </div>
    </div>
  </Link>
);

/* ---------- Resto de proyectos ---------- */

type WorkItem = {
  id: string;
  title: string;
  tag: string;
  dot: string;
  problem?: string;
  solution: string;
  skills: string[];
  to?: string;
  href?: string;
  bg: string;
  tint: string;
  span: string;
  visual: React.ReactNode;
};

const shot = 'absolute rounded-[14px] shadow-[0_30px_80px_rgba(13,11,22,.28)] transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5';

const Phrase: React.FC<{ text: string; aura: string }> = ({ text, aura }) => (
  <>
    <Orb gradient={aura} size="110%" x="45%" y="30%" opacity={0.9} />
    <p className="absolute inset-x-0 top-[34%] m-0 px-8 text-center font-serif text-[clamp(38px,3.8vw,58px)] sm:top-[14%] italic leading-[1.02] text-white/90">{text}</p>
  </>
);

const WORK: WorkItem[] = [
  {
    id: 'maternar', title: 'Maternar', tag: 'Investigación UX', dot: '#FF4F8B', to: '/project/maternar',
    problem: 'Íbamos a crear una app para donar artículos de bebé.',
    solution: 'Entrevistas con madres mostraron otra necesidad: comunidad. La propuesta cambió.',
    skills: ['Investigación', 'Estrategia', 'Prototipo'],
    bg: 'linear-gradient(150deg, #FFE3EE 0%, #FFB3D0 45%, #C9B8FF 100%)', tint: 'rgba(74,22,60,.78)', span: 'lg:col-span-5',
    visual: (
      <>
        <img src="/projects/maternar/home.webp" alt="" loading="lazy" className={`${shot} left-[14%] top-[10%] w-[36%] -rotate-6 rounded-[22px]`} />
        <img src="/projects/maternar/articulos.webp" alt="" loading="lazy" className={`${shot} left-[48%] top-[14%] w-[36%] rotate-6 rounded-[22px]`} />
      </>
    ),
  },
  {
    id: 'sgcities', title: 'SG Cities', tag: 'Cliente', dot: '#3D6BFF', to: '/project/sgcities',
    problem: 'El sitio anterior se veía como cualquier inmobiliaria.',
    solution: 'Una dirección visual de plano técnico, con obra real y su propio mapa de servicios.',
    skills: ['Dirección visual', 'UX/UI', 'Desarrollo en Astro'],
    bg: 'linear-gradient(150deg, #2B5A62 0%, #123A42 60%, #0B262C 100%)', tint: 'rgba(11,38,44,.82)', span: 'lg:col-span-7',
    visual: <img src="/projects/sgcities/01-home-hero.webp" alt="" loading="lazy" className={`${shot} left-[8%] top-[12%] w-[110%]`} />,
  },
  {
    id: 'almara', title: 'Almara', tag: 'Negocio propio', dot: '#FF6A3D',
    problem: 'Mi negocio de cocina artesanal: ventas, entregas y costos todos los días.',
    solution: 'Ahí aprendí lo que de verdad necesita un negocio. Y de ahí nació Grofit.',
    skills: ['Ventas', 'Operación', 'Puntos de venta'],
    bg: '#2A0F12', tint: 'rgba(42,15,18,.75)', span: 'lg:col-span-7',
    visual: <Phrase text="Cocina artesanal." aura="radial-gradient(circle, #FFD2A8 0%, #FF6A3D 38%, #FF4F8B 60%, rgba(255,79,139,0) 76%)" />,
  },
  {
    id: 'ecovis', title: 'Ecovis México', tag: 'Cliente', dot: '#3D6BFF', to: '/project/ecovis',
    problem: 'Un sitio fragmentado que no generaba contactos.',
    solution: 'Rediseño B2B en Webflow. Marketing reportó más prospectos cualificados.',
    skills: ['UX/UI', 'Webflow', 'SEO'],
    bg: 'linear-gradient(150deg, #C9D6FF 0%, #6F8FFF 55%, #3D6BFF 100%)', tint: 'rgba(16,26,61,.8)', span: 'lg:col-span-5',
    visual: <img src="/projects/ecovis/ecovis-hero.webp" alt="" loading="lazy" className={`${shot} left-[9%] top-[13%] w-[118%]`} />,
  },
];

const WorkCard: React.FC<{ w: WorkItem }> = ({ w }) => {
  // Móvil: imagen arriba y texto abajo (sin encimarse). Escritorio: texto sobre la imagen con velo.
  const inner = (
    <>
      <div className="relative h-[260px] shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:h-auto">
        <div className="absolute inset-0" style={{ background: w.bg }} />
        {w.visual}
        <Grain />
        <div
          className="absolute inset-x-0 bottom-0 hidden h-[66%] backdrop-blur-[26px] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)] sm:block"
          style={{ background: `linear-gradient(to bottom, transparent 0%, ${w.tint} 70%)` }}
        />
      </div>
      <span className="absolute left-5 top-5 inline-flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-[14px] font-semibold text-aura-ink shadow-[0_6px_20px_rgba(13,11,22,.12)]">
        <span className="h-2 w-2 rounded-full" style={{ background: w.dot }} />
        {w.tag}
      </span>
      <div className="relative flex-1 p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-none sm:p-7" style={{ ['--tint' as string]: w.tint }}>
        <div className="absolute inset-0 bg-[var(--tint)] sm:hidden" aria-hidden="true" />
        <div className="relative flex items-end justify-between gap-4">
          <h3 className="text-[clamp(40px,3.6vw,56px)] leading-[0.95]">
            {w.title}
            {w.href && <span aria-hidden="true" className="text-[0.6em]"> ↗</span>}
          </h3>
          {(w.to || w.href) && (
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-[18px] backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-aura-ink sm:h-14 sm:w-14 sm:text-[20px]">
              ↗
            </span>
          )}
        </div>
        {w.problem && <p className="relative mt-3 max-w-[48ch] text-[15px] leading-snug text-white/70">{w.problem}</p>}
        <p className={`relative ${w.problem ? 'mt-1' : 'mt-3'} max-w-[48ch] text-[17px] leading-snug`}>{w.solution}</p>
        <ul className="relative mt-4 flex flex-wrap gap-2 border-t border-white/25 pt-4" aria-label="Lo que hice">
          {w.skills.map((s) => (
            <li key={s} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[13px]">{s}</li>
          ))}
        </ul>
      </div>
    </>
  );

  const cls = 'group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] bg-aura-ink text-white sm:block sm:h-[clamp(580px,44vw,620px)]';
  const label = `${w.title}: ${w.solution}`;
  return (
    <div className={`reveal ${w.span}`}>
      {w.to ? (
        <Link to={w.to} className={cls} aria-label={label}>{inner}</Link>
      ) : w.href ? (
        <a href={w.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${label} (abre en otra pestaña)`}>{inner}</a>
      ) : (
        <article className={cls} aria-label={label}>{inner}</article>
      )}
    </div>
  );
};

export const Work: React.FC = () => (
  <section id="trabajo" aria-labelledby="trabajo-t" className="mx-auto w-full max-w-[1440px] scroll-mt-6 px-4 py-12 sm:px-8 sm:py-24 lg:px-[60px]">
    <div className="mb-10 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end">
      <div>
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-aura-muted">Trabajo</p>
        <h2 id="trabajo-t" className="mt-4 max-w-[14ch] text-[clamp(48px,6vw,92px)] leading-[0.92]">
          Ideas convertidas en <em className="italic text-aura-orange">soluciones reales.</em>
        </h2>
      </div>
      <p className="max-w-[40ch] text-[17px] text-aura-muted lg:justify-self-end">
        Productos propios y proyectos para clientes. Cada uno empezó con un problema concreto.
      </p>
    </div>

    <Featured />

    <div className="mt-3.5 grid gap-3.5 lg:grid-cols-12">
      {WORK.map((w) => (
        <WorkCard key={w.id} w={w} />
      ))}
    </div>
  </section>
);

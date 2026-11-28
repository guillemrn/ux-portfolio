import { Orb, Grain } from './Aura';
import { CONTACT } from '../../data/site';

const BUILD = ['Diseño de producto y UX/UI', 'Desarrollo frontend asistido por IA', 'Más de 5 años diseñando software para empresas'];
const USE = ['Vendo productos físicos con Almara', 'Llevo puntos de venta, costos e inventario', 'Creo herramientas para problemas que vivo'];

const Side: React.FC<{ n: string; title: string; items: string[]; dot: string }> = ({ n, title, items, dot }) => (
  <div className="border-t border-aura-ink pt-5">
    <p className="text-[13px] text-aura-muted">{n}</p>
    <h3 className="mt-2 text-[clamp(26px,2.2vw,32px)] leading-[1.05]">{title}</h3>
    <ul className="mt-4 space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex items-baseline gap-3 text-[16px] leading-snug">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full" style={{ background: dot }} />
          {i}
        </li>
      ))}
    </ul>
  </div>
);

export const About: React.FC = () => (
  <section id="sobre-mi" aria-labelledby="sobre-t" className="mx-auto w-full max-w-[1440px] scroll-mt-6 px-4 py-20 sm:px-8 sm:py-28 lg:px-[60px]">
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      {/* Foto */}
      <div className="relative">
        <div className="lg:sticky lg:top-8">
          <div className="reveal relative isolate aspect-[4/5] overflow-hidden rounded-[28px] bg-aura-ink">
            <img
              src="/guillermo.webp"
              alt="Guillermo Moreno"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            />
            <div className="absolute inset-0 mix-blend-soft-light">
              <Orb size="120%" x="85%" y="95%" opacity={0.9} />
            </div>
            <Grain />
            <div
              className="absolute inset-x-0 bottom-0 h-[38%] backdrop-blur-[18px] [mask-image:linear-gradient(to_bottom,transparent,#000_55%)]"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(13,11,22,.7))' }}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
              <div>
                <p className="font-serif text-[30px] leading-none">Guillermo Moreno</p>
                <p className="mt-1.5 text-[14px] text-white/75">Jalisco, México</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Historia */}
      <div className="flex flex-col justify-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-aura-muted">Sobre mí</p>
        <h2 id="sobre-t" className="mt-4 max-w-[15ch] text-[clamp(44px,5.4vw,84px)] leading-[0.95]">
          Entiendo tu negocio porque <em className="italic text-aura-pink">también tengo uno.</em>
        </h2>
        <p className="mt-8 max-w-[52ch] text-[clamp(18px,1.4vw,20px)] leading-[1.5]">
          Soy diseñador de producto, desarrollador y emprendedor. Llevo más de cinco años creando productos digitales y, en
          paralelo, mis propios negocios.
        </p>
        <p className="mt-4 max-w-[52ch] text-[clamp(18px,1.4vw,20px)] leading-[1.5] text-aura-muted">Por eso veo la tecnología desde dos lados:</p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <Side n="01" title="La construyo" items={BUILD} dot="#7B5CFF" />
          <Side n="02" title="La uso" items={USE} dot="#FF6A3D" />
        </div>

        <a
          href={CONTACT.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link-slide mt-10 w-fit pb-0.5 text-[15px] text-aura-muted transition-colors duration-300 hover:text-aura-ink"
        >
          Ver mi trayectoria en LinkedIn <span aria-hidden="true">↗</span>
          <span className="sr-only">(abre en otra pestaña)</span>
        </a>
      </div>
    </div>
  </section>
);

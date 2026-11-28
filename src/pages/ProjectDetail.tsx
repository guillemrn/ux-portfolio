import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS_DATA, type ProjectData } from '../components/CaseStudy';
import { CASE_THEMES, metaKey, metaValue, type CaseTheme } from '../data/caseThemes';
import { Orb, Grain, Arrow } from '../components/aura/Aura';
import { CONTACT } from '../data/site';

const wrap = 'mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]';
const eyebrow = 'text-[13px] font-medium uppercase tracking-[0.14em] text-aura-muted';
const shot = 'absolute shadow-[0_40px_100px_rgba(13,11,22,.3)] transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)]';

const cleanStepTitle = (t: string) => t.replace(/^\d+\s*(?:[—-]\s*)?/, '').trim();
const splitTitle = (title: string) => {
  const i = title.indexOf(':');
  return i === -1 ? { kicker: '' } : { kicker: title.slice(i + 1).trim() };
};

/* ---------- Portada ---------- */
const HeroVisual: React.FC<{ t: CaseTheme }> = ({ t }) => {
  const [a, b, c] = t.heroImages;
  if (t.hero === 'grofit')
    return (
      <>
        <img src={a} alt="" className={`${shot} left-[10%] top-[9%] w-[120%] max-w-none rounded-[14px] lg:left-[22%] lg:w-[90%]`} />
        <img src={c} alt="" className={`${shot} right-[3%] top-[34%] w-[24%] rotate-[5deg] rounded-[6px] lg:right-[4%] lg:top-[24%] lg:w-[15%]`} />
        <div className={`${shot} left-[4%] top-[30%] w-[30%] rounded-[26px] bg-[#0D0B16] p-[5px] ring-1 ring-white/15 lg:left-[10%] lg:top-[20%] lg:w-[16%]`}>
          <img src={b} alt="" className="block w-full rounded-[22px]" />
        </div>
      </>
    );
  if (t.hero === 'phones')
    return (
      <>
        <img src={a} alt="" className={`${shot} left-[12%] top-[8%] w-[34%] -rotate-6 rounded-[24px] lg:left-[30%] lg:w-[17%]`} />
        <img src={b} alt="" className={`${shot} left-[52%] top-[10%] w-[34%] rotate-6 rounded-[24px] lg:left-[49%] lg:w-[17%]`} />
        {c && <img src={c} alt="" className={`${shot} hidden rounded-[24px] lg:left-[68%] lg:top-[14%] lg:block lg:w-[15%] lg:rotate-[10deg]`} />}
      </>
    );
  if (t.hero === 'popup')
    return <img src={a} alt="" className={`${shot} left-1/2 top-[8%] w-[62%] -translate-x-1/2 rounded-[16px] lg:w-[30%]`} />;
  return <img src={a} alt="" className={`${shot} left-[8%] top-[10%] w-[110%] max-w-none rounded-[14px] lg:left-[14%] lg:w-[90%]`} />;
};

const Hero: React.FC<{ p: ProjectData; t: CaseTheme }> = ({ p, t }) => {
  const { kicker } = splitTitle(p.title);
  const meta = (['My Role', 'Industry', 'Timeline'] as const).filter((k) => p.metadata[k]);
  return (
    <section className="px-3 sm:px-4">
      {/* Móvil: pantallas arriba y texto abajo, sin encimarse. Escritorio: texto sobre la imagen. */}
      <div className="relative isolate flex flex-col overflow-hidden rounded-[24px] bg-aura-ink text-white sm:block sm:h-[clamp(680px,64vw,900px)] sm:rounded-[28px]">
        <div className="relative h-[clamp(300px,78vw,420px)] shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:h-auto" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: t.bg }} />
          <HeroVisual t={t} />
          <Grain />
          <div
            className="absolute inset-x-0 bottom-0 hidden h-[64%] backdrop-blur-[26px] [mask-image:linear-gradient(to_bottom,transparent,#000_40%)] sm:block"
            style={{ background: `linear-gradient(to bottom, transparent 0%, ${t.tint} 55%, ${t.tint} 100%)` }}
          />
        </div>
        <span className="absolute left-5 top-5 inline-flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-[14px] font-semibold text-aura-ink shadow-[0_6px_20px_rgba(13,11,22,.12)] sm:left-8 sm:top-8">
          <span className="h-2 w-2 rounded-full" style={{ background: t.dot }} />
          {t.tag}
        </span>
        <div className="relative p-5 pt-7 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10 lg:p-12">
          <div className="absolute inset-0 sm:hidden" style={{ background: t.tint }} aria-hidden="true" />
          <h1 className="relative text-[clamp(56px,10vw,160px)] leading-[0.86]">{t.name}</h1>
          {t.note && <p className="relative mt-2 text-[14px] text-white/65">{t.note}</p>}
          {kicker && <p className="relative mt-4 max-w-[30ch] font-serif text-[clamp(22px,2.2vw,32px)] italic leading-[1.15] text-white/90">{kicker}</p>}
          <div className="relative mt-6 flex flex-wrap items-end justify-between gap-5 border-t border-white/25 pt-5">
            <dl className="grid w-full grid-cols-2 gap-x-5 gap-y-3 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-0">
              {meta.map((k, i) => (
                <div key={k} className={`sm:pr-5 ${i > 0 ? 'sm:border-l sm:border-white/25 sm:pl-5' : ''}`}>
                  <dt className="text-[12.5px] text-white/70">{metaKey(k)}</dt>
                  <dd className="m-0 text-[15px] font-semibold sm:text-[16px]">{metaValue(p.metadata[k])}</dd>
                </div>
              ))}
            </dl>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-aura-ink">
                {t.liveLabel} <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                <span className="sr-only">(abre en otra pestaña)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Página ---------- */
export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const projectId = id && PROJECTS_DATA[id] ? id : 'ecovis';
  const p = PROJECTS_DATA[projectId];
  const t = CASE_THEMES[projectId] ?? CASE_THEMES.ecovis;
  const next = PROJECTS_DATA[t.next];
  const nt = CASE_THEMES[t.next];
  const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  const pivotLabels = {
    hypothesis: p.pivotLabels?.hypothesis || 'Hipótesis',
    insight: p.pivotLabels?.insight || 'Insight',
    solution: p.pivotLabels?.solution || 'Solución',
  };
  const deliverables = p.metadata.Deliverables ? metaValue(p.metadata.Deliverables).split(', ') : [];
  const gallery = p.gallery ?? [];
  const hasLabels = p.outcomes.some((o) => o.label);
  const portrait = gallery.length > 0 && gallery.every((g) => g.aspectRatio === 'portrait');

  // Un proyecto que no existe no debe mostrar otro caso (contenido duplicado para Google).
  if (!id || !PROJECTS_DATA[id]) return <Navigate to="/" replace />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      {/* Nav */}
      <header className={`${wrap} flex items-center justify-between gap-4 py-4`}>
        <Link to="/#trabajo" className="inline-flex min-h-11 items-center gap-2 text-[15px] text-aura-muted hover:text-aura-ink">
          <span aria-hidden="true">←</span> Trabajo
        </Link>
        <Link to="/" className="hidden whitespace-nowrap font-serif text-[24px] sm:block">Guillermo Moreno</Link>
        <Link to="/#contacto" className="inline-flex min-h-11 items-center rounded-full bg-aura-ink px-5 text-[15px] font-semibold text-white">Hablemos</Link>
      </header>

      <Hero p={p} t={t} />

      {/* Resumen y reto */}
      <section className={`${wrap} grid gap-6 py-20 sm:py-28 lg:grid-cols-[260px_1fr] lg:gap-16`}>
        <h2 className={eyebrow}>El reto</h2>
        <div>
          <p className="max-w-[24ch] font-serif text-[clamp(34px,4vw,60px)] leading-[1.02]">{p.sectionLabels?.challenge || p.subtitle}</p>
          <div className="mt-8 max-w-[64ch] space-y-4 text-[clamp(18px,1.4vw,20px)] leading-[1.55]">
            {p.sectionLabels?.challenge && <p>{p.subtitle}</p>}
            <p className="text-aura-muted">{p.overview}</p>
            <p>{p.problem}</p>
          </div>
        </div>
      </section>

      {/* Giro */}
      {p.pivot && (
        <section className="px-3 sm:px-4">
          <div className="aura-night relative isolate overflow-hidden rounded-[24px] px-5 py-14 sm:rounded-[28px] sm:px-10 sm:py-20 lg:px-14">
            <Orb gradient={t.aura} size="clamp(520px, 60vw, 900px)" x="85%" y="10%" opacity={0.9} drift />
            <Grain />
            <h2 className="relative max-w-[18ch] text-[clamp(40px,4.6vw,72px)] leading-[0.98]">{p.sectionLabels?.pivot || 'La decisión que cambió el enfoque.'}</h2>
            <div className="relative mt-12 grid gap-4 md:grid-cols-3">
              {(
                [
                  [pivotLabels.hypothesis, p.pivot.hypothesis],
                  [pivotLabels.insight, p.pivot.insight],
                  [pivotLabels.solution, p.pivot.solution],
                ] as const
              ).map(([label, text], i) => (
                <div key={label} className={`rounded-[20px] p-6 ${i === 2 ? 'bg-white text-aura-ink' : 'border border-white/20 bg-white/10 backdrop-blur-md'}`}>
                  <p className={`text-[13px] ${i === 2 ? 'text-aura-muted' : 'text-white/65'}`}>{label}</p>
                  <p className="mt-3 text-[17px] leading-[1.5]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Proceso */}
      <section className={`${wrap} py-20 sm:py-28`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[16ch] text-[clamp(44px,5vw,80px)] leading-[0.95]">{p.sectionLabels?.process || 'Cómo tomó forma.'}</h2>
          {deliverables.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Entregables">
              {deliverables.map((d) => (
                <li key={d} className="rounded-full border border-aura-rule px-3 py-1 text-[13px] text-aura-muted">{d}</li>
              ))}
            </ul>
          )}
        </div>
        <ol className="mt-10 grid border-t border-aura-ink md:grid-cols-2">
          {p.process.map((s, i) => (
            <li key={s.title} className={`border-b border-aura-rule py-7 md:pr-10 ${i % 2 === 1 ? 'md:border-l md:pl-10' : ''}`}>
              <span className="text-[13px] text-aura-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-[clamp(26px,2.2vw,34px)] leading-[1.05]">{cleanStepTitle(s.title)}</h3>
              <p className="mt-3 text-[17px] leading-[1.55] text-aura-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Galería */}
      {gallery.length > 0 && (
        <section className={`${wrap} pb-20 sm:pb-28`}>
          <div className="mb-8 grid gap-3 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="text-[clamp(40px,4.4vw,68px)] leading-[0.95]">{p.sectionLabels?.gallery || 'Evidencia visual.'}</h2>
            {p.galleryIntro && <p className="max-w-[48ch] text-[17px] text-aura-muted lg:justify-self-end">{p.galleryIntro}</p>}
          </div>
          <div className={`grid gap-3.5 ${portrait ? 'grid-cols-2 md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {gallery.map((g, i) => {
              const wide = !portrait && i === 0;
              return (
                <figure key={g.image} className={`m-0 ${wide ? 'md:col-span-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setZoom({ src: g.image, title: g.title })}
                    className="group relative block w-full overflow-hidden rounded-[24px] text-left"
                    style={{ background: t.galleryBg }}
                    aria-label={`Ampliar: ${g.title}`}
                  >
                    <img
                      src={g.image}
                      alt={g.title}
                      loading="lazy"
                      className={`block w-full transition-transform duration-700 group-hover:scale-[1.02] ${portrait ? 'aspect-[9/16] object-cover object-top' : 'aspect-[16/10] object-cover'}`}
                    />
                  </button>
                  <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 text-[15px]">
                    <span className="text-aura-muted">{g.category}</span>
                    <span>{g.title}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      {/* Resultados / aprendizajes */}
      <section className={`${wrap} grid gap-6 pb-20 sm:pb-28 lg:grid-cols-[360px_1fr] lg:gap-16`}>
        <h2 className="text-[clamp(44px,5vw,76px)] leading-[0.95]">{t.outcomesTitle}</h2>
        <ul className="border-t border-aura-ink">
          {p.outcomes.map((o) =>
            hasLabels ? (
              <li key={o.text} className="grid gap-2 border-b border-aura-rule py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                <span className="flex items-center gap-2.5 text-[14px] text-aura-muted">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: t.dot }} />
                  {o.label}
                </span>
                <span className="text-[clamp(18px,1.6vw,22px)] leading-[1.4]">{o.text}</span>
              </li>
            ) : (
              <li key={o.text} className="flex items-baseline gap-4 border-b border-aura-rule py-5">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 -translate-y-0.5 rounded-full" style={{ background: t.dot }} />
                <span className="text-[clamp(18px,1.6vw,22px)] leading-[1.4]">{o.text}</span>
              </li>
            ),
          )}
        </ul>
      </section>

      {/* Testimonio real (solo si el caso lo marca) */}
      {p.showTestimonial && (
        <section className="px-3 pb-20 sm:px-4 sm:pb-28">
          <figure className="aura-night relative isolate m-0 overflow-hidden rounded-[24px] px-5 py-14 sm:rounded-[28px] sm:px-10 sm:py-20 lg:px-14">
            <Orb gradient={t.aura} size="clamp(480px, 55vw, 820px)" x="90%" y="90%" opacity={0.85} />
            <Grain />
            <blockquote className="relative m-0 max-w-[40ch] font-serif text-[clamp(26px,2.6vw,40px)] leading-[1.2]">
              “{p.testimonial.text.replace(/"/g, '')}”
            </blockquote>
            <figcaption className="relative mt-8 text-[15px]">
              <span className="font-semibold">{p.testimonial.author}</span>
              <span className="text-white/65"> · {p.testimonial.company}</span>
            </figcaption>
          </figure>
        </section>
      )}

      {/* Reflexión */}
      {p.reflection && (
        <section className={`${wrap} grid gap-6 pb-20 sm:pb-28 lg:grid-cols-[360px_1fr] lg:gap-16`}>
          <h2 className="text-[clamp(34px,3.6vw,52px)] leading-[1]">{p.reflection.title}</h2>
          <p className="max-w-[64ch] text-[clamp(18px,1.4vw,20px)] leading-[1.6] text-aura-muted">{p.reflection.text}</p>
        </section>
      )}

      {/* Siguiente + contacto */}
      <section className={`${wrap} grid gap-3.5 pb-4 lg:grid-cols-[1.4fr_1fr]`}>
        {next && nt && (
          <Link to={`/project/${t.next}`} className="group relative isolate block h-[440px] overflow-hidden rounded-[28px] text-white">
            <div className="absolute inset-0" style={{ background: nt.bg }} />
            <div aria-hidden="true" className="transition-transform duration-700 group-hover:-translate-y-2">
              <HeroVisual t={nt} />
            </div>
            <div
              className="absolute inset-x-0 bottom-0 h-[78%] backdrop-blur-[22px] sm:h-[60%] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)]"
              style={{ background: `linear-gradient(to bottom, transparent, ${nt.tint})` }}
            />
            <span className="absolute left-5 top-5 inline-flex h-9 items-center rounded-full bg-white px-3.5 text-[14px] font-semibold text-aura-ink">Siguiente proyecto</span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <h3 className="text-[clamp(44px,4.4vw,64px)] leading-[0.95]">{nt.name}</h3>
                <p className="mt-2 max-w-[44ch] text-[16px] text-white/85">{splitTitle(next.title).kicker}</p>
              </div>
              <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-[20px] backdrop-blur-md group-hover:bg-white group-hover:text-aura-ink">↗</span>
            </div>
          </Link>
        )}
        <div className="aura-night relative isolate flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-10">
          <Orb size="130%" x="20%" y="110%" drift />
          <Grain />
          <p className="relative text-[14px] text-white/70">¿Tienes un reto parecido?</p>
          <div className="relative">
            <h2 className="text-[clamp(40px,3.8vw,58px)] leading-[0.95]">Hablemos de tu proyecto.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/#contacto" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-aura-ink">
                Escríbeme <Arrow />
              </Link>
              <a href={CONTACT.calendar} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 text-[16px] font-medium hover:bg-white/10">
                Agendar llamada
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className={`${wrap} flex flex-wrap justify-between gap-3 py-8 text-[14px] text-aura-muted`}>
        <span>Guillermo Moreno · Jalisco, MX © {new Date().getFullYear()}</span>
        <span className="flex gap-6">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 hover:text-aura-ink">Instagram</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 hover:text-aura-ink">LinkedIn</a>
          <a href={CONTACT.cv} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 hover:text-aura-ink">CV</a>
        </span>
      </footer>

      {/* Vista ampliada */}
      {zoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5" role="dialog" aria-modal="true" aria-label={`Vista ampliada: ${zoom.title}`}>
          <button type="button" aria-label="Cerrar" onClick={() => setZoom(null)} className="absolute inset-0 bg-aura-ink/90 backdrop-blur-md" />
          <figure className="relative m-0 grid max-h-[90vh] gap-4">
            <img src={zoom.src} alt={zoom.title} className="mx-auto max-h-[80vh] w-auto max-w-full rounded-[16px]" />
            <figcaption className="text-center text-[16px] text-white">{zoom.title}</figcaption>
          </figure>
          <button type="button" onClick={() => setZoom(null)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-[22px] text-aura-ink" aria-label="Cerrar vista ampliada">×</button>
        </div>
      )}
    </motion.div>
  );
};

import { useEffect, useRef, useState } from 'react';
import { Orb, Grain, Arrow } from './Aura';
import { PROBLEMS, whatsappLink, type Problem } from '../../data/site';

/**
 * ¿Te suena? — resuelve una necesidad puntual: el visitante elige la frase
 * que más se parece a su día y ve cómo lo abordaría. El CTA abre WhatsApp
 * con ese tema ya escrito (o el formulario, si aún no hay número).
 * El diagnóstico, más abajo, es para ver el negocio completo.
 */
const message = (p: Problem) => `Hola Guillermo, vengo de tu sitio. ${p.q} Me interesa: ${p.title.toLowerCase()}.`;

const Cta: React.FC<{ p: Problem; onPick?: (m: string) => void; dark?: boolean }> = ({ p, onPick, dark }) => {
  const wa = whatsappLink(message(p));
  const cls = `group inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-[16px] font-semibold ${
    dark ? 'bg-white text-aura-ink' : 'bg-aura-ink text-white'
  }`;
  if (wa)
    return (
      <a href={wa} target="_blank" rel="noopener noreferrer" className={cls}>
        Hablemos por WhatsApp <Arrow />
        <span className="sr-only">(abre WhatsApp)</span>
      </a>
    );
  return (
    <a href="#contacto" onClick={() => onPick?.(message(p))} className={cls}>
      Hablemos de esto <Arrow />
    </a>
  );
};

export const Problems: React.FC<{ onPick?: (message: string) => void }> = ({ onPick }) => {
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const p = PROBLEMS[active];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const choose = (i: number) => {
    if (i === active) return;
    setActive(i);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTyping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTyping(false), 500);
  };

  return (
    <section aria-labelledby="problemas-t" className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-[60px]">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-aura-muted">¿Te suena?</p>
          <h2 id="problemas-t" className="mt-4 max-w-[14ch] text-[clamp(44px,5.4vw,80px)] leading-[0.95]">
            Dime qué te frena. <em className="italic text-aura-violet">Te digo qué haría.</em>
          </h2>
          <p className="mt-5 text-[17px] text-aura-muted">Elige la que más se parezca a tu día.</p>

          <ul className="mt-8 border-t border-aura-rule" role="list">
            {PROBLEMS.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => choose(i)}
                    className={`group flex w-full items-center justify-between gap-6 border-b border-aura-rule py-4 text-left transition-colors ${
                      on ? 'text-aura-ink' : 'text-aura-muted hover:text-aura-ink'
                    }`}
                  >
                    <span className="font-serif text-[clamp(21px,2vw,28px)] leading-[1.15]">“{item.q}”</span>
                    <span
                      aria-hidden="true"
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px] transition-all ${
                        on ? 'rotate-90 bg-aura-ink text-white lg:rotate-0' : 'border border-aura-rule lg:opacity-0 lg:group-hover:opacity-100'
                      }`}
                    >
                      →
                    </span>
                  </button>

                  {/* Móvil: respuesta limpia, justo debajo */}
                  {on && (
                    <div className="border-b border-aura-rule pb-6 pt-1 lg:hidden">
                      <div className="rounded-[20px] border border-aura-rule bg-white p-5">
                        <p className="text-[13px] text-aura-muted">Esto es lo que te propondría</p>
                        <p className="mt-2 font-serif text-[26px] leading-[1.05]">{item.title}</p>
                        <p className="mt-2 text-[16px] leading-snug text-aura-muted">{item.reply}</p>
                        <div className="mt-5">
                          <Cta p={item} onPick={onPick} />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Escritorio: conversación */}
        <div className="hidden lg:sticky lg:top-8 lg:block">
          <div className="aura-night relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-[28px] p-8">
            <Orb key={p.aura} gradient={p.aura} size="110%" x="85%" y="15%" opacity={0.85} />
            <Grain />

            <div className="relative flex items-center gap-3 border-b border-white/15 pb-5">
              <img src="/guillermo.webp" alt="" className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-[16px] font-semibold leading-tight">Guillermo</p>
                <p className="text-[13px] text-white/65">Esto es lo que te propondría</p>
              </div>
            </div>

            <div className="relative flex flex-1 flex-col justify-end gap-4 py-8" aria-live="polite">
              <p className="ml-auto max-w-[85%] rounded-[22px] rounded-br-md bg-white/15 px-5 py-3.5 text-[17px] leading-snug backdrop-blur-md">
                {p.q}
              </p>
              {typing ? (
                <p className="flex w-fit gap-1.5 rounded-[22px] rounded-bl-md bg-white px-5 py-4" aria-hidden="true">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-aura-ink/50" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </p>
              ) : (
                <div className="max-w-[92%] rounded-[22px] rounded-bl-md bg-white px-6 py-5 text-aura-ink">
                  <p className="text-[13px] text-aura-muted">{p.service}</p>
                  <p className="mt-1 font-serif text-[clamp(28px,2.4vw,36px)] leading-[1.02]">{p.title}</p>
                  <p className="mt-2 text-[16px] leading-snug text-aura-muted">{p.reply}</p>
                </div>
              )}
            </div>

            <div className="relative">
              <Cta p={p} onPick={onPick} dark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

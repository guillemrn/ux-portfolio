import { useState } from 'react';
import { Eyebrow, Arrow } from './Aura';
import { PROCESS, FAQS } from '../../data/site';

const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8';

/* ---------- Cómo trabajo ---------- */
export const Process: React.FC = () => (
  <section aria-labelledby="proceso-t" className={`${wrap} py-16 sm:py-24`}>
    <Eyebrow>Cómo trabajo</Eyebrow>
    <h2 id="proceso-t" className="mt-4 max-w-[18ch] text-[clamp(40px,5.4vw,80px)] leading-[0.98]">
      No todo necesita una app. <em className="italic text-aura-violet">La tecnología sirve al negocio.</em>
    </h2>
    <ol className="mt-14 grid border-t border-aura-rule sm:grid-cols-2 lg:grid-cols-4">
      {PROCESS.map((p) => (
        <li key={p.n} className="reveal border-b border-aura-rule py-6 sm:pr-6 lg:border-b-0">
          <span className="text-[14px] text-aura-muted">{p.n}</span>
          <h3 className="mt-3 text-[34px] leading-none">{p.title}</h3>
          <p className="mt-2 text-[16px] text-aura-muted">{p.text}</p>
        </li>
      ))}
    </ol>
  </section>
);

/* ---------- Preguntas ---------- */
export const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="preguntas" aria-labelledby="faq-t" className={`${wrap} scroll-mt-6 py-16 sm:py-24`}>
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <h2 id="faq-t" className="text-[clamp(44px,6vw,88px)] leading-[0.95]">Preguntas</h2>
        <ul className="border-t border-aura-rule">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="reveal border-b border-aura-rule">
                <h3 className="font-aura text-[19px] font-medium tracking-normal">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="faq-q group flex w-full items-center justify-between gap-6 py-5 text-left"
                    style={{ fontFamily: 'var(--font-aura)' }}
                  >
                    <span className="transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[20px] leading-none transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                        isOpen
                          ? 'rotate-[135deg] border-aura-ink bg-aura-ink text-white'
                          : 'border-aura-rule text-aura-muted group-hover:border-aura-ink group-hover:text-aura-ink'
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className="faq-a" data-open={isOpen} inert={!isOpen}>
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-12 text-[17px] text-aura-muted">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export { Arrow };

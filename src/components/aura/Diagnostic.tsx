import { useState } from 'react';
import { Orb, Grain, Arrow } from './Aura';
import { QUESTIONS, getOpportunities, BIZ_LABEL, CONTACT, SERVICE_FOR, whatsappLink, sendLead, type Answers, type Question } from '../../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';
export type DiagnosisResult = { message: string; service: string };

const field =
  'w-full rounded-[14px] border border-aura-rule bg-[#FBFAF8] px-4 py-3 text-[16px] text-aura-ink placeholder:text-aura-muted/70 transition-[border-color,box-shadow] duration-300 focus:border-aura-violet focus:shadow-[0_0_0_4px_rgba(123,92,255,.14)] focus:outline-none';

const isAnswered = (a: Answers, q: Question) => (q.multi ? (a[q.key] as string[] | undefined)?.length : a[q.key]);

export const Diagnostic: React.FC<{ onResult?: (r: DiagnosisResult) => void }> = ({ onResult }) => {
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState({ name: '', email: '' });
  const [status, setStatus] = useState<Status>('idle');

  const answered = QUESTIONS.filter((q) => isAnswered(answers, q)).length;
  const done = answered === QUESTIONS.length;
  const results = getOpportunities(answers);
  const who = (answers.biz && BIZ_LABEL[answers.biz]) || 'tu negocio';
  const n = results.length;
  const headline = n === 0 ? 'Vas por buen camino.' : `${n === 1 ? 'Una oportunidad' : `${n} oportunidades`} para ${who}.`;

  const pick = (q: Question, value: string) => {
    setStatus('idle');
    setAnswers((a) => {
      if (q.multi) {
        const cur = (a[q.key] as string[] | undefined) ?? [];
        return { ...a, [q.key]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
      }
      return { ...a, [q.key]: a[q.key] === value ? undefined : value };
    });
  };

  const answerText = (q: Question) => {
    const v = answers[q.key];
    return Array.isArray(v) ? v.join(', ') : v ?? '';
  };

  const summary = (name?: string) =>
    [
      name ? `Diagnóstico de ${name}` : 'Hola Guillermo, hice el diagnóstico en tu sitio.',
      '',
      ...QUESTIONS.map((q) => `${q.q} ${answerText(q)}`),
      '',
      headline,
      ...results.map((r, i) => `${i + 1}. ${r.title}`),
    ].join('\n');

  // Lo que se lleva el formulario de contacto si la persona baja a escribir.
  const handOff = () =>
    onResult?.({
      message: `Hice tu diagnóstico. Me interesa: ${results.map((r) => r.title.toLowerCase()).join(', ') || 'revisar mi caso'}.`,
      service: results[0] ? SERVICE_FOR[results[0].service] ?? '' : '',
    });

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handOff();
    setStatus('sending');
    const ok = await sendLead({
      tipo: 'diagnostico',
      nombre: lead.name,
      email: lead.email,
      titular: headline,
      respuestas: {
        negocio: answerText(QUESTIONS[0]),
        datos: answerText(QUESTIONS[1]),
        tiempo: answerText(QUESTIONS[2]),
        sitio_web: answerText(QUESTIONS[3]),
      },
      oportunidades: results.map((r) => ({ titulo: r.title, beneficio: r.desc, servicio: SERVICE_FOR[r.service] ?? r.service })),
      resumen: summary(`${lead.name} (${lead.email})`),
      sitio_web: new FormData(e.currentTarget).get('sitio_web'),
    });
    setStatus(ok ? 'sent' : 'error');
  };

  const wa = whatsappLink(summary());
  const nextIndex = QUESTIONS.findIndex((q) => !isAnswered(answers, q));

  return (
    <section id="diagnostico" aria-labelledby="diag-t" className="scroll-mt-6 px-3 py-10 sm:px-4 sm:py-16">
      <div className="aura-night relative isolate overflow-hidden rounded-[24px] px-5 py-12 sm:rounded-[28px] sm:px-10 sm:py-16 lg:px-14">
        <Orb size="clamp(480px, 55vw, 860px)" x="80%" y="70%" opacity={0.35 + 0.16 * answered} scale={0.85 + 0.06 * answered} />
        <Grain />

        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[14px] text-white/60">Diagnóstico gratis · 1 minuto</p>
            <h2 id="diag-t" className="mt-4 max-w-[16ch] text-[clamp(40px,5vw,76px)] leading-[0.98]">
              Descubre por dónde <em className="italic">empezar.</em>
            </h2>

            <div className="mt-10 space-y-8">
              {QUESTIONS.map((q, qi) => {
                const ok = Boolean(isAnswered(answers, q));
                return (
                  <fieldset key={q.key}>
                    <legend className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] font-medium">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[12px] transition-colors duration-300 ${
                          ok ? 'bg-white text-aura-ink' : qi === nextIndex ? 'border border-white text-white' : 'border border-white/30 text-white/70'
                        }`}
                      >
                        {ok ? '✓' : qi + 1}
                      </span>
                      {q.q}
                      {q.multi && <span className="text-[14px] font-normal text-white/55">Varias</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map((o) => {
                        const v = answers[q.key];
                        const on = Array.isArray(v) ? v.includes(o) : v === o;
                        return (
                          <button
                            key={o}
                            type="button"
                            aria-pressed={on}
                            onClick={() => pick(q, o)}
                            className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors duration-300 ${
                              on ? 'border-white bg-white text-aura-ink' : 'border-white/25 text-white/85 hover:border-white/60'
                            }`}
                          >
                            {q.multi && on && <span aria-hidden="true">✓ </span>}
                            {o}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-[20px] bg-white p-6 text-aura-ink sm:p-8" aria-live="polite">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[14px] text-aura-muted">Tu plan</p>
                <span className="text-[14px] text-aura-muted">{answered}/4</span>
              </div>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {QUESTIONS.map((q) => (
                  <span key={q.key} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${isAnswered(answers, q) ? 'bg-aura-ink' : 'bg-aura-rule'}`} />
                ))}
              </div>

              {done && <p className="diag-item mt-5 font-serif text-[clamp(28px,2.6vw,38px)] leading-[1.05]">{headline}</p>}

              {n > 0 && (
                <ol className="mt-5 border-t border-aura-rule">
                  {results.map((r, i) => (
                    <li key={r.title} className="diag-item flex items-baseline justify-between gap-4 border-b border-aura-rule py-3.5">
                      <span>
                        <span className="font-serif text-[22px] leading-tight sm:text-[24px]">{r.title}</span>
                        <span className="ml-2 text-[15px] text-aura-muted">{r.desc}</span>
                      </span>
                      {i === 0 && done && <span className="shrink-0 text-[13px] font-semibold text-aura-orange">Empieza aquí</span>}
                    </li>
                  ))}
                </ol>
              )}

              {answered === 0 && <p className="mt-5 text-[15px] text-aura-muted">Aparece mientras respondes.</p>}

              {done &&
                (status === 'sent' ? (
                  <div className="mt-6 rounded-[14px] bg-[#F3F0FF] p-4">
                    <p className="font-semibold">Listo{lead.name ? `, ${lead.name.split(' ')[0]}` : ''}.</p>
                    <p className="mt-1 text-[15px] text-aura-muted">Te llega a tu correo y te escribo pronto.</p>
                  </div>
                ) : (
                  <form onSubmit={send} className="mt-6 space-y-3">
                    <label className="hidden" aria-hidden="true">
                      No llenar
                      <input name="sitio_web" tabIndex={-1} autoComplete="off" />
                    </label>
                    <p className="text-[16px] font-medium">¿Lo revisamos juntos?</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block">
                        <span className="sr-only">Nombre</span>
                        <input required autoComplete="name" placeholder="Nombre" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className={field} />
                      </label>
                      <label className="block">
                        <span className="sr-only">Correo</span>
                        <input required type="email" autoComplete="email" placeholder="Correo" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className={field} />
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-aura-ink px-6 text-[16px] font-semibold text-white disabled:opacity-60"
                    >
                      {status === 'sending' ? 'Enviando…' : 'Enviármelo'} <Arrow />
                    </button>
                    {wa && (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handOff}
                        className="flex min-h-[52px] w-full items-center justify-center rounded-full border border-aura-rule text-[16px] font-medium hover:border-aura-ink"
                      >
                        Por WhatsApp
                        <span className="sr-only"> (abre WhatsApp)</span>
                      </a>
                    )}
                    {status === 'error' && (
                      <p className="text-[14px] text-[#C2410C]">
                        No se pudo enviar. Escríbeme a <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                      </p>
                    )}
                    <p className="text-center text-[13px] text-aura-muted">
                      Sin costo ni compromiso ·{' '}
                      <a href="#contacto" onClick={handOff} className="underline underline-offset-2">
                        Escríbeme →
                      </a>
                    </p>
                  </form>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

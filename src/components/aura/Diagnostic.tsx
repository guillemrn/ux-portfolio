import { useState } from 'react';
import { Orb, Grain, Arrow } from './Aura';
import { QUESTIONS, getOpportunities, BIZ_LABEL, CONTACT, type Answers } from '../../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-[14px] border border-aura-rule bg-white px-4 py-3 text-[16px] text-aura-ink placeholder:text-aura-muted/70 focus:border-aura-violet focus:outline-none';

export const Diagnostic: React.FC<{ onResult?: (summary: string) => void }> = ({ onResult }) => {
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState({ name: '', email: '' });
  const [status, setStatus] = useState<Status>('idle');

  const answered = QUESTIONS.filter((q) => answers[q.key]).length;
  const done = answered === QUESTIONS.length;
  const results = getOpportunities(answers);
  const who = (answers.biz && BIZ_LABEL[answers.biz]) || 'tu negocio';
  const n = results.length;
  const headline = `Identifiqué ${n === 1 ? 'una oportunidad' : `${n} oportunidades`} para ${who}.`;

  const pick = (key: keyof Answers, value: string) => {
    setStatus('idle');
    setAnswers((a) => ({ ...a, [key]: a[key] === value ? undefined : value }));
  };

  const summary = () =>
    [
      `Diagnóstico de ${lead.name} (${lead.email})`,
      '',
      ...QUESTIONS.map((q) => `${q.q}: ${answers[q.key]}`),
      '',
      headline,
      ...results.map((r, i) => `${i + 1}. ${r.title} (${r.service}): ${r.desc}`),
    ].join('\n');

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    onResult?.(results.map((r) => r.title).join(', '));
    if (!CONTACT.leadsEndpoint) {
      // Sin servicio de formularios configurado: abre el correo con todo listo.
      const subject = `Diagnóstico: ${lead.name}`;
      window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary())}`);
      setStatus('sent');
      return;
    }
    try {
      setStatus('sending');
      const res = await fetch(CONTACT.leadsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Diagnóstico: ${lead.name}`,
          nombre: lead.name,
          email: lead.email,
          respuestas: answers,
          oportunidades: results.map((r) => r.title),
          mensaje: summary(),
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="diagnostico" aria-labelledby="diag-t" className="scroll-mt-6 px-3 py-10 sm:px-4 sm:py-16">
      <div className="aura-night relative isolate overflow-hidden rounded-[24px] px-5 py-12 sm:rounded-[28px] sm:px-10 sm:py-16 lg:px-14">
        <Orb size="clamp(480px, 55vw, 860px)" x="80%" y="70%" opacity={0.35 + 0.16 * answered} scale={0.85 + 0.06 * answered} />
        <Grain />

        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[14px] text-white/60">4 preguntas · 1 minuto · Gratis</p>
            <h2 id="diag-t" className="mt-4 max-w-[16ch] text-[clamp(40px,5vw,76px)] leading-[0.98]">
              ¿Cómo puede la tecnología ayudar a tu negocio?
            </h2>

            <div className="mt-10 space-y-8">
              {QUESTIONS.map((q, qi) => (
                <fieldset key={q.key}>
                  <legend className="mb-3 flex items-center gap-3 text-[17px] font-medium">
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-[12px] ${answers[q.key] ? 'bg-white text-aura-ink' : 'border border-white/30 text-white/70'}`}>
                      {answers[q.key] ? '✓' : qi + 1}
                    </span>
                    {q.q}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((o) => {
                      const on = answers[q.key] === o;
                      return (
                        <button
                          key={o}
                          type="button"
                          aria-pressed={on}
                          onClick={() => pick(q.key, o)}
                          className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
                            on ? 'border-white bg-white text-aura-ink' : 'border-white/25 text-white/85 hover:border-white/60'
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-[20px] bg-white p-6 text-aura-ink sm:p-8" aria-live="polite">
              {!done ? (
                <>
                  <div className="flex items-baseline justify-between">
                    <p className="font-serif text-[30px] leading-none">Tu diagnóstico</p>
                    <span className="text-[14px] text-aura-muted">{answered}/4</span>
                  </div>
                  <div className="mt-5 flex gap-1.5" aria-hidden="true">
                    {QUESTIONS.map((q) => (
                      <span key={q.key} className={`h-1.5 flex-1 rounded-full transition-colors ${answers[q.key] ? 'bg-aura-ink' : 'bg-aura-rule'}`} />
                    ))}
                  </div>
                  <p className="mt-6 text-[17px] text-aura-muted">
                    {answered === 0
                      ? 'Responde las 4 preguntas y te muestro qué haría primero en tu negocio.'
                      : `Te ${QUESTIONS.length - answered === 1 ? 'falta 1 pregunta' : `faltan ${QUESTIONS.length - answered} preguntas`}.`}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[14px] text-aura-muted">Tu diagnóstico</p>
                  <p className="mt-2 font-serif text-[clamp(30px,2.6vw,38px)] leading-[1.05]">{headline}</p>
                  <ol className="mt-6 divide-y divide-aura-rule border-y border-aura-rule">
                    {results.map((r, i) => (
                      <li key={r.title} className="py-4">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-serif text-[24px] leading-tight">{r.title}</span>
                          <span className="shrink-0 text-[13px] text-aura-muted">{i === 0 ? 'Empieza aquí' : r.service}</span>
                        </div>
                        <p className="mt-1 text-[15px] leading-snug text-aura-muted">{r.desc}</p>
                      </li>
                    ))}
                  </ol>

                  {status === 'sent' ? (
                    <div className="mt-6 rounded-[14px] bg-[#F3F0FF] p-4">
                      <p className="font-semibold">Listo{lead.name ? `, ${lead.name.split(' ')[0]}` : ''}.</p>
                      <p className="mt-1 text-[15px] text-aura-muted">Reviso tus respuestas y te escribo para verlo juntos.</p>
                    </div>
                  ) : (
                    <form onSubmit={send} className="mt-6 space-y-3">
                      <p className="text-[16px] font-medium">¿Te lo envío y lo revisamos juntos?</p>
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
                        className="group flex w-full items-center justify-center gap-2 rounded-full bg-aura-ink px-6 py-3.5 text-[16px] font-semibold text-white disabled:opacity-60"
                      >
                        {status === 'sending' ? 'Enviando…' : 'Recibir mi diagnóstico'} <Arrow />
                      </button>
                      {status === 'error' && (
                        <p className="text-[14px] text-[#C2410C]">
                          No se pudo enviar. Escríbeme a <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                        </p>
                      )}
                      <p className="text-center text-[13px] text-aura-muted">
                        Guía orientativa, no cotización ·{' '}
                        <a href={CONTACT.calendar} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                          Prefiero agendar una llamada
                        </a>
                      </p>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

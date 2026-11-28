import { useState } from 'react';
import { Orb, Grain, Arrow } from './Aura';
import { CONTACT, SERVICE_OPTIONS, whatsappLink } from '../../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

const label = 'mb-2 block text-[14px] font-medium text-aura-ink';
const field =
  'w-full rounded-[14px] border border-aura-rule bg-[#FBFAF8] px-4 py-3.5 text-[16px] text-aura-ink placeholder:text-aura-muted/70 transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#CFCBC2] focus:border-aura-violet focus:bg-white focus:shadow-[0_0_0_4px_rgba(123,92,255,.14)] focus:outline-none';

const STEPS = ['Me cuentas qué necesitas.', 'Te respondo con preguntas o una propuesta.', 'Si hace sentido, agendamos una llamada.'];

const Route: React.FC<{ href: string; title: string; detail: string; external?: boolean }> = ({ href, title, detail, external }) => (
  <a
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="group flex items-center justify-between gap-4 border-t border-white/15 py-4 transition-colors duration-300 hover:border-white/40"
  >
    <span>
      <span className="block text-[17px] font-semibold">{title}</span>
      <span className="block text-[14px] text-white/65">{detail}</span>
    </span>
    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-aura-ink">
      {external ? '↗' : '→'}
    </span>
    {external && <span className="sr-only">(abre en otra pestaña)</span>}
  </a>
);

export const Contact: React.FC<{ prefill?: string; prefillService?: string }> = ({ prefill, prefillService }) => {
  const [form, setForm] = useState({ name: '', email: '' });
  // null = aún no elige; usamos el servicio sugerido por el diagnóstico si existe.
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = picked ?? prefillService ?? '';
  // null = el visitante aún no escribe; mostramos lo que eligió en "¿Te suena?" o el diagnóstico.
  const [typed, setTyped] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const message = typed ?? prefill ?? '';
  const wa = whatsappLink('Hola Guillermo, vengo de tu sitio.');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const service = chosen || 'Aún no lo sé';
    const subject = `Proyecto: ${service} · ${form.name}`;
    const body = `Nombre: ${form.name}\nCorreo: ${form.email}\nServicio: ${service}\n\n${message}`;
    if (!CONTACT.leadsEndpoint) {
      // Sin servicio de formularios: abre el correo del visitante con todo listo.
      window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus('mail');
      return;
    }
    try {
      setStatus('sending');
      const res = await fetch(CONTACT.leadsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: subject, nombre: form.name, email: form.email, servicio: service, mensaje: message }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const first = form.name.trim().split(' ')[0];

  return (
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-6 px-3 pb-3 pt-10 sm:px-4 sm:pb-4 sm:pt-16">
      <div className="aura-night relative isolate overflow-hidden rounded-[24px] px-5 py-14 sm:rounded-[28px] sm:px-10 sm:py-20 lg:px-14">
        <Orb drift size="clamp(480px, 55vw, 900px)" x="18%" y="70%" opacity={0.9} />
        <Grain />

        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
          {/* Invitación */}
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-white/60">Contacto</p>
            <h2 id="contacto-t" className="mt-4 max-w-[10ch] text-[clamp(52px,7vw,112px)] leading-[0.92]">
              Construyamos algo <em className="italic">útil.</em>
            </h2>
            <p className="mt-6 max-w-[34ch] text-[19px] leading-snug text-white/85">Cuéntame qué necesitas. Te leo y te respondo personalmente.</p>

          </div>

          {/* Formulario (en móvil va justo después del titular) */}
          <div className="self-start rounded-[24px] bg-white p-6 text-aura-ink lg:col-start-2 lg:row-span-2 lg:row-start-1 shadow-[0_40px_120px_rgba(0,0,0,.35)] sm:p-8 lg:p-10" aria-live="polite">
            {status === 'sent' || status === 'mail' ? (
              <div className="flex min-h-[480px] flex-col justify-center">
                <span aria-hidden="true" className="contact-check grid h-14 w-14 place-items-center rounded-full bg-aura-ink text-[24px] text-white">✓</span>
                <p className="mt-6 font-serif text-[clamp(34px,3vw,44px)] leading-[1.02]">
                  {status === 'sent' ? `Gracias${first ? `, ${first}` : ''}. Ya lo recibí.` : 'Tu mensaje está listo.'}
                </p>
                <p className="mt-3 max-w-[40ch] text-[17px] text-aura-muted">
                  {status === 'sent'
                    ? 'Lo leo y te escribo a tu correo.'
                    : 'Se abrió tu correo con todo escrito. Solo dale enviar.'}
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="link-slide mt-8 w-fit pb-0.5 text-[15px] text-aura-muted hover:text-aura-ink">
                  {status === 'sent' ? 'Enviar otro mensaje' : 'Volver al formulario'}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>Nombre</span>
                    <input required autoComplete="name" placeholder="Tu nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                  </label>
                  <label className="block">
                    <span className={label}>Correo</span>
                    <input required type="email" autoComplete="email" placeholder="tu@correo.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
                  </label>
                </div>

                <fieldset>
                  <legend className={label}>¿En qué te ayudo?</legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((o) => {
                      const on = chosen === o;
                      return (
                        <button
                          key={o}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setPicked(on ? '' : o)}
                          className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors duration-300 ${
                            on ? 'border-aura-ink bg-aura-ink text-white' : 'border-aura-rule text-aura-ink hover:border-aura-ink'
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="block">
                  <span className={label}>Cuéntame tu proyecto</span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Qué hace tu negocio, qué te gustaría lograr y para cuándo."
                    value={message}
                    onChange={(e) => setTyped(e.target.value)}
                    className={`${field} resize-none`}
                  />
                </label>

                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-aura-ink px-6 text-[17px] font-semibold text-white transition-[background-color,transform] duration-300 hover:bg-[#2A2440] disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'} <Arrow />
                  </button>
                  {status === 'error' && (
                    <p className="text-center text-[14px] text-[#C2410C]">
                      No se pudo enviar. Escríbeme a{' '}
                      <a className="underline" href={`mailto:${CONTACT.email}`}>
                        {CONTACT.email}
                      </a>
                      .
                    </p>
                  )}
                  <p className="text-center text-[13px] text-aura-muted">Solo uso tus datos para responderte.</p>
                </div>
              </form>
            )}
          </div>

          {/* Qué pasa después y otras vías (en móvil, debajo del formulario) */}
          <div className="flex flex-col lg:col-start-1 lg:row-start-2">
            <ol className="space-y-3" aria-label="Qué pasa después">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 text-[16px] text-white/85">
                  <span className="grid h-7 w-7 shrink-0 translate-y-[-2px] place-items-center rounded-full bg-white/15 text-[13px] font-semibold backdrop-blur-md">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>

            <div className="mt-auto pt-12">
              <p className="mb-2 text-[14px] text-white/60">¿Prefieres otra vía?</p>
              <Route href={CONTACT.calendar} external title="Agendar una llamada" detail="Elige un horario en mi calendario" />
              {wa && <Route href={wa} external title="WhatsApp" detail="Escríbeme directo" />}
              <Route href={`mailto:${CONTACT.email}`} title="Correo" detail={CONTACT.email} />
            </div>
          </div>

        </div>

        <footer className="relative mt-16 flex flex-col gap-4 border-t border-white/15 pt-6 text-[14px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <span>Guillermo Moreno · Jalisco, MX © {new Date().getFullYear()}</span>
          <nav aria-label="Redes" className="flex gap-6">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 transition-colors duration-300 hover:text-white">Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 transition-colors duration-300 hover:text-white">LinkedIn</a>
            <a href={CONTACT.cv} target="_blank" rel="noopener noreferrer" className="link-slide pb-0.5 transition-colors duration-300 hover:text-white">CV</a>
          </nav>
        </footer>
      </div>
    </section>
  );
};

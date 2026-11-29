// Recibe los formularios del sitio y los reenvía al webhook de Make.
// La URL del webhook vive solo en Vercel (variable MAKE_WEBHOOK_URL), nunca en el navegador.

const MAX = { nombre: 120, email: 160, servicio: 60, mensaje: 4000, texto: 300 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const str = (v, max = MAX.texto) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (v) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Verificación rápida: abre /api/lead en el navegador.
// Responde si la función está publicada y si la variable de Make existe (sin mostrarla).
export function GET() {
  return json(200, { ok: true, funcion: 'publicada', make_configurado: Boolean(process.env.MAKE_WEBHOOK_URL) });
}

export async function POST(request) {
  const webhook = process.env.MAKE_WEBHOOK_URL;
  if (!webhook) return json(500, { ok: false, error: 'Falta configurar MAKE_WEBHOOK_URL' });

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'Solicitud inválida' });
  }

  // Trampa para bots: un campo oculto que una persona nunca llena.
  if (str(data.sitio_web)) return json(200, { ok: true });

  const tipo = data.tipo === 'diagnostico' ? 'diagnostico' : 'contacto';
  const nombre = str(data.nombre, MAX.nombre);
  const email = str(data.email, MAX.email).toLowerCase();
  if (!nombre || !EMAIL.test(email)) return json(400, { ok: false, error: 'Revisa tu nombre y correo' });

  const payload = {
    tipo,
    nombre,
    email,
    fecha: new Date().toISOString(),
    // Fecha legible en hora de México, p. ej. "28/11/2026 18:51".
    fecha_local: new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
      .format(new Date())
      .replace(',', ''),
    pagina: str(request.headers.get('referer')),
    ...(tipo === 'contacto'
      ? {
          servicio: str(data.servicio, MAX.servicio) || 'Aún no lo sé',
          mensaje: str(data.mensaje, MAX.mensaje),
        }
      : {
          titular: str(data.titular),
          respuestas: {
            negocio: str(data.respuestas?.negocio),
            datos: str(data.respuestas?.datos),
            tiempo: str(data.respuestas?.tiempo),
            sitio_web: str(data.respuestas?.sitio_web),
          },
          oportunidades: (Array.isArray(data.oportunidades) ? data.oportunidades : []).slice(0, 6).map((o) => ({
            titulo: str(o?.titulo),
            beneficio: str(o?.beneficio),
            servicio: str(o?.servicio),
          })),
          resumen: str(data.resumen, MAX.mensaje),
        }),
  };

  // Versiones listas para usar en correos (Make no tiene que recorrer el arreglo).
  if (tipo === 'diagnostico') {
    const ops = payload.oportunidades;
    payload.oportunidades_texto = ops.map((o, i) => `${i + 1}. ${o.titulo} — ${o.beneficio}`).join('\n');
    payload.oportunidades_html = ops.length
      ? `<ol>${ops.map((o) => `<li><b>${esc(o.titulo)}</b> — ${esc(o.beneficio)}</li>`).join('')}</ol>`
      : '';
    const r = payload.respuestas;
    payload.respuestas_html = [
      ['Negocio', r.negocio],
      ['Dónde lleva sus datos', r.datos],
      ['Qué le quita tiempo', r.tiempo],
      ['Sitio web', r.sitio_web],
    ]
      .map(([k, v]) => `<b>${k}:</b> ${esc(v || '—')}`)
      .join('<br>');
    payload.nombre_corto = nombre.split(/\s+/)[0];
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return json(502, { ok: false, error: 'No se pudo enviar' });
    return json(200, { ok: true });
  } catch {
    return json(502, { ok: false, error: 'No se pudo enviar' });
  }
}

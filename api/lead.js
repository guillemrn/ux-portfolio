// Recibe los formularios del sitio y los reenvía al webhook de Make.
// La URL del webhook vive solo en Vercel (variable MAKE_WEBHOOK_URL), nunca en el navegador.

const MAX = { nombre: 120, email: 160, servicio: 60, mensaje: 4000, texto: 300 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const str = (v, max = MAX.texto) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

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

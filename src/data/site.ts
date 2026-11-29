// Contenido del sitio (propuesta Aura). Edita aquí los textos y enlaces.

export const CONTACT = {
  email: 'hola@guillermoml.com',
  calendar: 'https://calendar.app.google/oXH4MHj4xiYxxVuX8',
  linkedin: 'https://linkedin.com/in/guillemrn',
  instagram: 'https://www.instagram.com/guillermomrnl/',
  cv: '/cv-guillermo-moreno.pdf',
  // TODO: tu número de WhatsApp, solo dígitos con lada internacional (ej. '5213312345678').
  // Mientras esté vacío, los botones de WhatsApp llevan al formulario de contacto.
  whatsapp: '',
};

/** Envía un formulario a /api/lead (función de Vercel que lo reenvía a Make). */
export async function sendLead(data: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) console.error('Formulario: /api/lead respondió', res.status, await res.text().catch(() => ''));
    return res.ok;
  } catch (err) {
    console.error('Formulario: no se pudo llamar a /api/lead', err);
    return false;
  }
}

/** Enlace a WhatsApp con un mensaje precargado (vacío si no hay número). */
export const whatsappLink = (text?: string) =>
  CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';

export type Problem = {
  /** Lo que dice el cliente, en su voz. */
  q: string;
  /** Lo que yo haría. */
  title: string;
  reply: string;
  service: string;
  aura: string;
};

const AURA_WEB = 'radial-gradient(circle, #B9CBFF 0%, #3D6BFF 42%, rgba(61,107,255,0) 72%)';
const AURA_AUTO = 'radial-gradient(circle, #FFC2DA 0%, #FF4F8B 36%, #7B5CFF 62%, rgba(123,92,255,0) 76%)';
const AURA_PROD = 'radial-gradient(circle, #FFD8B0 0%, #FF6A3D 38%, #FF4F8B 60%, rgba(255,79,139,0) 76%)';
const AURA_CONS = 'radial-gradient(circle, #DCD1FF 0%, #7B5CFF 40%, #3D6BFF 62%, rgba(61,107,255,0) 76%)';

export const PROBLEMS: Problem[] = [
  { q: 'Paso horas contestando lo mismo por WhatsApp.', title: 'Respuestas automáticas', reply: 'Las preguntas frecuentes se contestan solas.', service: 'Automatización e IA', aura: AURA_AUTO },
  { q: 'Me piden fotos y precios a cada rato.', title: 'Catálogo digital', reply: 'Fotos y precios en un link. Llegan ya decididos.', service: 'Web', aura: AURA_WEB },
  { q: 'Todo lo llevo en Excel o en libretas.', title: 'Una app a tu medida', reply: 'Ventas e inventario desde el celular. Así nació Grofit.', service: 'Productos digitales', aura: AURA_PROD },
  { q: 'Mis clientes no me encuentran en internet.', title: 'Un sitio que venda', reply: 'Que te encuentren y te escriban.', service: 'Web', aura: AURA_WEB },
  { q: 'Tengo una idea de app y no sé por dónde empezar.', title: 'Un prototipo primero', reply: 'Pruébala con clientes antes de invertir.', service: 'Productos digitales', aura: AURA_PROD },
  { q: 'Quiero usar IA, pero no sé para qué.', title: 'Asesoría práctica', reply: 'IA solo donde de verdad ahorra tiempo.', service: 'Consultoría', aura: AURA_CONS },
  { q: 'Mi app es difícil de usar.', title: 'Mejorar la experiencia', reply: 'Encuentro dónde se atoran y lo rediseño.', service: 'Productos digitales', aura: AURA_PROD },
];

export type Service = {
  n: string;
  title: string;
  benefit: string;
  items: string[];
  aura: string;
  base: string;
  wide: boolean;
};

export const SERVICES: Service[] = [
  {
    n: '01',
    title: 'Web',
    benefit: 'Visitas que se vuelven clientes.',
    items: ['Landing pages', 'Sitios', 'Catálogos', 'Rediseños'],
    aura: 'radial-gradient(circle at 50% 50%, #9FB7FF 0%, #3D6BFF 40%, rgba(61,107,255,0) 72%)',
    base: '#101A3D',
    wide: true,
  },
  {
    n: '02',
    title: 'Automatización e IA',
    benefit: 'Menos tareas manuales. Más tiempo.',
    items: ['Procesos', 'Integraciones', 'IA', 'Dashboards'],
    aura: 'radial-gradient(circle at 50% 50%, #FFB3D0 0%, #FF4F8B 38%, #7B5CFF 62%, rgba(123,92,255,0) 76%)',
    base: '#1E0F2A',
    wide: false,
  },
  {
    n: '03',
    title: 'Productos digitales',
    benefit: 'De idea a producto funcional.',
    items: ['UX/UI', 'Apps web', 'MVP', 'Validación'],
    aura: 'radial-gradient(circle at 50% 50%, #FFD2A8 0%, #FF6A3D 40%, #FF4F8B 60%, rgba(255,79,139,0) 76%)',
    base: '#2A0F12',
    wide: false,
  },
  {
    n: '04',
    title: 'Consultoría',
    benefit: 'Usa la tecnología con intención.',
    items: ['Estrategia', 'Digitalización', 'IA', 'Acompañamiento'],
    aura: 'radial-gradient(circle at 50% 50%, #D9CCFF 0%, #7B5CFF 42%, #3D6BFF 62%, rgba(61,107,255,0) 76%)',
    base: '#140F30',
    wide: true,
  },
];

export type Question = { key: 'biz' | 'info' | 'time' | 'web'; q: string; options: string[]; multi?: boolean };

export const QUESTIONS: Question[] = [
  { key: 'biz', q: '¿A qué te dedicas?', options: ['Comercio', 'Servicios', 'Fabricación', 'Idea o startup', 'Institución'] },
  { key: 'info', q: '¿Dónde llevas tus datos?', options: ['Excel', 'Papel', 'WhatsApp', 'Un sistema', 'En ningún lado'] },
  { key: 'time', q: '¿Qué te quita tiempo?', options: ['Mensajes', 'Ventas', 'Cotizaciones', 'Reportes', 'Citas'], multi: true },
  { key: 'web', q: '¿Tienes sitio web?', options: ['Sí, funciona', 'Sí, pero no vende', 'No'] },
];

export type Answers = { biz?: string; info?: string; time?: string[]; web?: string };
export type Opportunity = { service: string; title: string; desc: string };

const OPP = {
  sitio: { service: 'Web', title: 'Sitio o catálogo', desc: 'Que te encuentren.' },
  rediseno: { service: 'Web', title: 'Rediseño que vende', desc: 'Más contactos.' },
  centralizar: { service: 'Producto', title: 'Todo en un lugar', desc: 'Adiós archivos sueltos.' },
  pedidos: { service: 'Automatización', title: 'Pedidos automáticos', desc: 'Sin capturar a mano.' },
  sistema: { service: 'Consultoría', title: 'Revisión de tu sistema', desc: 'Sácale más provecho.' },
  respuestas: { service: 'Automatización', title: 'Respuestas automáticas', desc: 'Contesta al instante.' },
  ventas: { service: 'Producto', title: 'Registro de ventas', desc: 'Cada venta en segundos.' },
  cotizador: { service: 'Automatización', title: 'Cotizador', desc: 'Cotiza en minutos.' },
  dashboard: { service: 'Automatización', title: 'Dashboard', desc: 'Tus números, al día.' },
  agenda: { service: 'Automatización', title: 'Agenda en línea', desc: 'Tus clientes reservan solos.' },
  mvp: { service: 'Producto', title: 'Prototipo', desc: 'Valida antes de invertir.' },
  ruta: { service: 'Consultoría', title: 'Ruta digital', desc: 'Qué hacer primero.' },
} satisfies Record<string, Opportunity>;

export function getOpportunities(a: Answers): Opportunity[] {
  const res: Opportunity[] = [];
  const add = (o: Opportunity) => {
    if (!res.includes(o)) res.push(o);
  };
  // Orden = prioridad sugerida: primero lo que más tiempo libera.
  if (a.info === 'WhatsApp') add(OPP.pedidos);
  if (a.info === 'Excel' || a.info === 'Papel' || a.info === 'En ningún lado') add(OPP.centralizar);
  const time = a.time ?? [];
  if (time.includes('Mensajes')) add(OPP.respuestas);
  if (time.includes('Ventas')) add(OPP.ventas);
  if (time.includes('Cotizaciones')) add(OPP.cotizador);
  if (time.includes('Reportes')) add(OPP.dashboard);
  if (time.includes('Citas')) add(OPP.agenda);
  if (a.web === 'No') add(OPP.sitio);
  if (a.web === 'Sí, pero no vende') add(OPP.rediseno);
  if (a.biz === 'Idea o startup') add(OPP.mvp);
  if (a.biz === 'Institución') add(OPP.ruta);
  if (a.info === 'Un sistema') add(OPP.sistema);
  return res.slice(0, 4);
}

/** Servicio del formulario de contacto que corresponde a cada oportunidad. */
export const SERVICE_FOR: Record<string, string> = {
  Web: 'Web',
  Automatización: 'Automatización e IA',
  Producto: 'Producto digital',
  Consultoría: 'Consultoría',
};

/** "tu comercio", "tu negocio de servicios"… para personalizar el titular. */
export const BIZ_LABEL: Record<string, string> = {
  Comercio: 'tu comercio',
  Servicios: 'tu negocio de servicios',
  Fabricación: 'tu negocio',
  'Idea o startup': 'tu idea',
  Institución: 'tu institución',
};

export const PROCESS = [
  { n: '01', title: 'Entender', text: 'Tu negocio y tus metas.' },
  { n: '02', title: 'Proponer', text: 'La solución justa.' },
  { n: '03', title: 'Construir', text: 'Diseño, código y lanzamiento.' },
  { n: '04', title: 'Mejorar', text: 'Medir y ajustar.' },
];

export const PATH = ['Ventas', 'Frontend', 'UX/UI', 'SaaS en Prey y Fortia'];

export const FAQS = [
  { q: '¿Con qué negocios trabajas?', a: 'Negocios locales, pymes, startups e instituciones.' },
  { q: '¿Y si aún no tengo una idea clara?', a: 'La aterrizamos juntos en una asesoría.' },
  { q: '¿Cuánto cuesta un sitio web?', a: 'Depende del alcance. Tras una llamada te doy una propuesta clara.' },
  { q: '¿Puedes automatizar lo que ya uso?', a: 'Casi siempre. A veces basta con conectar tus herramientas.' },
  { q: '¿Haces proyectos pequeños?', a: 'Sí. Un proyecto pequeño bien hecho cambia mucho.' },
  { q: '¿Das asesorías individuales?', a: 'Sí, para revisar tu caso y definir pasos.' },
  { q: '¿Hay acompañamiento después?', a: 'Sí, lo definimos desde la propuesta.' },
];

export const SERVICE_OPTIONS = ['Web', 'Automatización e IA', 'Producto digital', 'Consultoría', 'Aún no lo sé'];

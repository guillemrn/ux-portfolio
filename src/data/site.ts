// Contenido del sitio (propuesta Aura). Edita aquí los textos y enlaces.

export const CONTACT = {
  email: 'hola@guillermoml.com',
  calendar: 'https://calendar.app.google/XMitpYAAxeGATFc28',
  linkedin: 'https://linkedin.com/in/guillemrn',
  instagram: 'https://www.instagram.com/guillermomrnl/',
  cv: '/cv-guillermo-moreno.pdf',
  // TODO: tu número de WhatsApp, solo dígitos con lada internacional (ej. '5213312345678').
  // Mientras esté vacío, los botones de WhatsApp llevan al formulario de contacto.
  whatsapp: '',
  // Opcional: URL de un formulario (por ejemplo Formspree) que recibe los diagnósticos.
  // Se configura con VITE_LEADS_ENDPOINT en Vercel. Si no existe, se abre el correo.
  leadsEndpoint: (import.meta.env.VITE_LEADS_ENDPOINT as string | undefined) ?? '',
};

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
  { q: 'Paso horas contestando lo mismo por WhatsApp.', title: 'Respuestas automáticas', reply: 'Automatizo las preguntas frecuentes para que solo atiendas lo que de verdad necesita de ti.', service: 'Automatización e IA', aura: AURA_AUTO },
  { q: 'Me piden fotos y precios a cada rato.', title: 'Catálogo digital', reply: 'Un catálogo con fotos y precios que compartes con un link. Tus clientes llegan ya decididos.', service: 'Web', aura: AURA_WEB },
  { q: 'Todo lo llevo en Excel o en libretas.', title: 'Una herramienta a tu medida', reply: 'Una app sencilla para registrar ventas, clientes e inventario desde el celular. Así nació Grofit.', service: 'Productos digitales', aura: AURA_PROD },
  { q: 'Mis clientes no me encuentran en internet.', title: 'Un sitio que trabaje por ti', reply: 'Un sitio claro que explique lo que haces y lleve a tus clientes a escribirte.', service: 'Web', aura: AURA_WEB },
  { q: 'Tengo una idea de app y no sé por dónde empezar.', title: 'Un prototipo primero', reply: 'La aterrizamos en algo que puedas probar con clientes reales antes de invertir de más.', service: 'Productos digitales', aura: AURA_PROD },
  { q: 'Quiero usar IA, pero no sé para qué.', title: 'Una asesoría práctica', reply: 'Revisamos tu operación y elegimos dónde la IA sí te ahorra tiempo. Sin humo.', service: 'Consultoría', aura: AURA_CONS },
  { q: 'Mi app es difícil de usar.', title: 'Mejorar la experiencia', reply: 'Detecto dónde se atoran tus usuarios y lo rediseño. Llevo más de 5 años haciéndolo en producto SaaS.', service: 'Productos digitales', aura: AURA_PROD },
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
    benefit: 'Sitios que convierten visitas en clientes.',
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
  { key: 'biz', q: '¿A qué se dedica tu negocio?', options: ['Comercio', 'Servicios', 'Fabrico o produzco', 'Startup o idea', 'Institución'] },
  { key: 'info', q: '¿Dónde está tu información?', options: ['Excel', 'Papel', 'WhatsApp', 'Un sistema o app', 'En ningún lado'] },
  { key: 'time', q: '¿Qué te quita tiempo?', options: ['Mensajes', 'Ventas', 'Cotizaciones', 'Reportes', 'Citas'], multi: true },
  { key: 'web', q: '¿Tienes sitio web?', options: ['Sí, y funciona bien', 'Sí, pero no vende', 'No'] },
];

export type Answers = { biz?: string; info?: string; time?: string[]; web?: string };
export type Opportunity = { service: string; title: string; desc: string };

const OPP = {
  sitio: { service: 'Web', title: 'Catálogo o sitio web', desc: 'Que tus clientes te encuentren y vean tus productos sin pedirte información por WhatsApp.' },
  rediseno: { service: 'Web', title: 'Rediseño enfocado en ventas', desc: 'Un sitio que explique mejor lo que ofreces y lleve a más personas a contactarte.' },
  centralizar: { service: 'Producto', title: 'Centralización de información', desc: 'Consulta tus ventas, clientes y productos desde un mismo lugar, sin archivos sueltos.' },
  pedidos: { service: 'Automatización', title: 'Automatización de pedidos', desc: 'Registra y organiza los pedidos que llegan por WhatsApp sin capturarlos a mano.' },
  sistema: { service: 'Consultoría', title: 'Revisión de tu sistema', desc: 'Vemos si lo que ya usas puede rendir más antes de cambiar nada.' },
  respuestas: { service: 'Automatización', title: 'Respuestas automáticas', desc: 'Contesta las preguntas frecuentes al instante y deja lo importante para ti.' },
  ventas: { service: 'Producto', title: 'Registro de ventas', desc: 'Captura cada venta en segundos desde el celular y conoce tus números al día.' },
  cotizador: { service: 'Automatización', title: 'Cotizador automático', desc: 'Genera cotizaciones claras en minutos, con tus precios y condiciones.' },
  dashboard: { service: 'Automatización', title: 'Dashboard de tu negocio', desc: 'Tus números clave en una sola pantalla, actualizados solos.' },
  agenda: { service: 'Automatización', title: 'Agenda en línea', desc: 'Tus clientes reservan solos y reciben recordatorios.' },
  mvp: { service: 'Producto', title: 'Prototipo o MVP', desc: 'Valida tu idea con usuarios reales antes de invertir de más.' },
  ruta: { service: 'Consultoría', title: 'Ruta de digitalización', desc: 'Prioriza qué digitalizar primero según impacto y esfuerzo.' },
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
  if (a.biz === 'Startup o idea') add(OPP.mvp);
  if (a.biz === 'Institución') add(OPP.ruta);
  if (a.info === 'Un sistema o app') add(OPP.sistema);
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
  'Fabrico o produzco': 'tu negocio',
  'Startup o idea': 'tu idea',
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

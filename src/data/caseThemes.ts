// Apariencia de cada caso de estudio en el sistema Aura.
// El contenido (textos e imágenes) vive en PROJECTS_DATA (components/CaseStudy.tsx).

export type CaseTheme = {
  name: string;
  note?: string;
  tag: string;
  dot: string;
  bg: string;
  tint: string;
  aura: string;
  galleryBg: string;
  outcomesTitle: string;
  liveLabel: string;
  hero: 'grofit' | 'screen' | 'phones' | 'popup';
  heroImages: string[];
  next: string;
};

const BRASA = 'radial-gradient(circle, #FFD8B0 0%, #FF6A3D 38%, #FF4F8B 60%, rgba(255,79,139,0) 76%)';
const OCEANO = 'radial-gradient(circle, #B9CBFF 0%, #3D6BFF 42%, rgba(61,107,255,0) 72%)';
const NEON = 'radial-gradient(circle, #FFC2DA 0%, #FF4F8B 36%, #7B5CFF 62%, rgba(123,92,255,0) 76%)';
const LAVANDA = 'radial-gradient(circle, #DCD1FF 0%, #7B5CFF 40%, #3D6BFF 62%, rgba(61,107,255,0) 76%)';

export const CASE_THEMES: Record<string, CaseTheme> = {
  artisan: {
    name: 'Grofit', note: 'Antes Artisan', tag: 'Producto propio', dot: '#FF6A3D',
    bg: 'linear-gradient(140deg, #FFD3B6 0%, #FF9EC0 48%, #B9A6FF 100%)', tint: 'rgba(70,24,60,.82)', aura: BRASA,
    galleryBg: 'linear-gradient(140deg, #FFE7D8 0%, #FFD0C0 100%)',
    outcomesTitle: 'Lo que aprendí', liveLabel: 'Ver producto', hero: 'grofit',
    heroImages: ['/projects/grofit/escritorio-inicio.webp', '/projects/grofit/movil-venta-guardada.webp', '/projects/grofit/ticket.webp'],
    next: 'maternar',
  },
  maternar: {
    name: 'Maternar', tag: 'Investigación UX', dot: '#FF4F8B',
    bg: 'linear-gradient(150deg, #FFE3EE 0%, #FFB3D0 45%, #C9B8FF 100%)', tint: 'rgba(74,22,60,.82)', aura: NEON,
    galleryBg: 'linear-gradient(150deg, #FFF0F5 0%, #F0E8FF 100%)',
    outcomesTitle: 'Resultados', liveLabel: 'Ver prototipo', hero: 'phones',
    heroImages: ['/projects/maternar/home.webp', '/projects/maternar/articulos.webp', '/projects/maternar/home-dark.webp'],
    next: 'sgcities',
  },
  sgcities: {
    name: 'SG Cities', tag: 'Cliente', dot: '#3D6BFF',
    bg: 'linear-gradient(150deg, #2B5A62 0%, #123A42 60%, #0B262C 100%)', tint: 'rgba(11,38,44,.86)', aura: OCEANO,
    galleryBg: 'linear-gradient(150deg, #EEF3F3 0%, #DCE7E8 100%)',
    outcomesTitle: 'Lo que aprendí', liveLabel: 'Ver sitio', hero: 'screen',
    heroImages: ['/projects/sgcities/02-home-hero-cursor-cad.webp'],
    next: 'ecovis',
  },
  ecovis: {
    name: 'Ecovis México', tag: 'Cliente', dot: '#3D6BFF',
    bg: 'linear-gradient(150deg, #C9D6FF 0%, #6F8FFF 55%, #3D6BFF 100%)', tint: 'rgba(16,26,61,.84)', aura: OCEANO,
    galleryBg: 'linear-gradient(150deg, #EEF2FF 0%, #DCE4FF 100%)',
    outcomesTitle: 'Resultados', liveLabel: 'Ver sitio', hero: 'screen',
    heroImages: ['/projects/ecovis/ecovis-hero.webp'],
    next: 'artisan',
  },
  trustlens: {
    name: 'TrustLens', tag: 'Experimento con IA', dot: '#7B5CFF',
    bg: 'linear-gradient(150deg, #E9E1FF 0%, #B9A6FF 50%, #7B5CFF 100%)', tint: 'rgba(40,22,110,.84)', aura: LAVANDA,
    galleryBg: 'linear-gradient(150deg, #F4F0FF 0%, #E4DBFF 100%)',
    outcomesTitle: 'Resultados', liveLabel: 'Ver proyecto', hero: 'popup',
    heroImages: ['/projects/trustlens/TrustLens - v1.0 - High risk.png'],
    next: 'artisan',
  },
};

/** Traducción fiel de los metadatos que estaban en inglés. */
const META_KEYS: Record<string, string> = {
  Industry: 'Industria',
  'My Role': 'Rol',
  Deliverables: 'Entregables',
  Timeline: 'Etapa',
};
const META_VALUES: Record<string, string> = {
  'SaaS / Small Business': 'SaaS / Pequeños negocios',
  'Product Strategy, User Research, AI-assisted Development': 'Estrategia de producto, investigación con usuarios, desarrollo asistido por IA',
  'UX/UI, Information Architecture, Web Design': 'UX/UI, arquitectura de información, diseño web',
  'User Research, Product Strategy, Prototyping': 'Investigación con usuarios, estrategia de producto, prototipado',
  'AI-assisted development, Chrome Extension': 'Desarrollo asistido por IA, extensión de Chrome',
  'Side Project': 'Proyecto personal',
};
export const metaKey = (k: string) => META_KEYS[k] ?? k;
export const metaValue = (v: string) => META_VALUES[v] ?? v;

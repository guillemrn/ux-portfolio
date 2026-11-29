import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projects';
import { CASE_THEMES } from '../data/caseThemes';
import { FAQS } from '../data/site';

// Mantener alineado con index.html (versión sin JavaScript) y scripts/generate-og-pages.mjs.
const SITE_URL = 'https://guillermoml.com';
const SITE_NAME = 'Guillermo Moreno';
const DEFAULT_TITLE = 'Guillermo Moreno · Sitios web, automatización y apps';
const DEFAULT_DESCRIPTION =
  'Diseño y construyo sitios web, automatizaciones y apps para negocios locales y pymes. Diagnóstico gratis y trato directo conmigo, desde Jalisco, México.';
const DEFAULT_IMAGE = `${SITE_URL}/og-home.jpg`;
const DEFAULT_ALT = 'Tecnología que trabaja para tu negocio. Guillermo Moreno, sitios web, automatizaciones y apps.';
const THEME = '#0D0B16';

const absoluteUrl = (path?: string) => {
  if (!path) return DEFAULT_IMAGE;
  if (path.startsWith('http')) return path;
  return encodeURI(`${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`);
};

const clip = (text: string, max = 158) => {
  const t = text.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, '')}…` : t;
};

const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

const setStructuredData = (data: Record<string, unknown>) => {
  const id = 'portfolio-structured-data';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
};

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#guillermo`,
  name: 'Guillermo Moreno',
  jobTitle: 'Diseñador de producto y desarrollador',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/guillermo.webp`,
  email: 'mailto:hola@guillermoml.com',
  address: { '@type': 'PostalAddress', addressRegion: 'Jalisco', addressCountry: 'MX' },
  knowsAbout: ['Diseño web', 'Automatización de procesos', 'Inteligencia artificial aplicada', 'Diseño de producto', 'UX/UI', 'Desarrollo frontend'],
  sameAs: ['https://linkedin.com/in/guillemrn', 'https://www.instagram.com/guillermomrnl/'],
};

const SERVICE = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#servicio`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  description: DEFAULT_DESCRIPTION,
  founder: { '@id': `${SITE_URL}/#guillermo` },
  areaServed: [
    { '@type': 'State', name: 'Jalisco' },
    { '@type': 'Country', name: 'México' },
  ],
  address: { '@type': 'PostalAddress', addressRegion: 'Jalisco', addressCountry: 'MX' },
  email: 'mailto:hola@guillermoml.com',
  knowsLanguage: 'es',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: [
      ['Sitios web', 'Landing pages, sitios, catálogos y rediseños.'],
      ['Automatización e IA', 'Procesos, integraciones, IA y dashboards.'],
      ['Productos digitales', 'UX/UI, apps web, MVP y validación.'],
      ['Consultoría', 'Estrategia, digitalización, IA y acompañamiento.'],
    ].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
  },
};

export const SEO: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const projectId = pathname.match(/^\/project\/([^/]+)/)?.[1];
    const project = projectId ? PROJECTS_DATA[projectId] : null;
    const theme = projectId ? CASE_THEMES[projectId] : null;
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;

    const title = project ? `${project.seo?.title || project.title} · ${SITE_NAME}` : DEFAULT_TITLE;
    const description = project ? clip(project.seo?.description || `${project.subtitle} ${project.overview}`) : DEFAULT_DESCRIPTION;
    const image = project ? absoluteUrl(project.seo?.image || project.heroImage) : DEFAULT_IMAGE;
    const alt = project ? `Caso de estudio de ${theme?.name ?? project.title}, por Guillermo Moreno` : DEFAULT_ALT;

    document.title = title;
    setCanonical(url);
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');
    setMeta('name', 'author', SITE_NAME);
    setMeta('name', 'theme-color', THEME);

    setMeta('property', 'og:locale', 'es_MX');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', project ? 'article' : 'website');
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', alt);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);
    setMeta('name', 'twitter:image:alt', alt);

    if (project) {
      setStructuredData({
        '@context': 'https://schema.org',
        '@graph': [
          PERSON,
          {
            '@type': 'CreativeWork',
            name: theme?.name ?? project.title,
            headline: project.title,
            description,
            image,
            url,
            inLanguage: 'es-MX',
            author: { '@id': `${SITE_URL}/#guillermo` },
            about: project.metadata.Industry,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Trabajo', item: `${SITE_URL}/#trabajo` },
              { '@type': 'ListItem', position: 3, name: theme?.name ?? project.title, item: url },
            ],
          },
        ],
      });
    } else {
      setStructuredData({
        '@context': 'https://schema.org',
        '@graph': [
          PERSON,
          SERVICE,
          { '@type': 'WebSite', '@id': `${SITE_URL}/#web`, url: `${SITE_URL}/`, name: SITE_NAME, inLanguage: 'es-MX', publisher: { '@id': `${SITE_URL}/#guillermo` } },
          {
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ],
      });
    }
  }, [pathname]);

  return null;
};

/** Datos estructurados (JSON-LD): no se ven, le explican a Google qué es la agencia y cada página. */
import { CONTACT, FIRM_NAME, LOGO_ABSOLUTE_URL, SOCIAL_LINKS } from '@/constants/site';

const CONTEXT = 'https://schema.org';
export const firmId = (origin: string) => `${origin}/#agencia`;

/** Zonas: la agencia trabaja a distancia para todo el país, con foco en Buenos Aires. */
const AREA = [
  { '@type': 'City', name: 'Ciudad Autónoma de Buenos Aires' },
  { '@type': 'AdministrativeArea', name: 'Gran Buenos Aires' },
  { '@type': 'Country', name: 'Argentina' },
];

/** Servicios con página propia en /servicios (no se suma nada que el sitio no muestre). */
const SERVICIOS = [
  ['Desarrollo web para empresas', 'desarrollo-web'],
  ['Landing pages', 'landing-pages'],
  ['Tiendas online y e-commerce', 'tiendas-online'],
  ['Rediseño web', 'rediseno-web'],
  ['Mantenimiento web', 'mantenimiento-web'],
  ['Gestión de redes sociales', 'gestion-de-redes-sociales'],
  ['Creación de contenido y diseño para redes', 'creacion-de-contenido'],
  ['Estrategia digital', 'estrategia-digital'],
  ['Automatización de procesos con IA', 'automatizaciones'],
  ['Chatbots y asistentes de WhatsApp con IA', 'chatbots-whatsapp-ia'],
  ['CRM a medida', 'crm-a-medida'],
  ['Software y sistemas a medida', 'software-a-medida'],
] as const;

/** Teléfono en formato internacional (+54 9 …) a partir del número de WhatsApp. */
const telefonoInternacional = () => (CONTACT.whatsapp ? `+${CONTACT.whatsapp.replace(/\D/g, '')}` : undefined);

export function businessSchema(origin: string) {
  return {
    '@context': CONTEXT,
    '@type': 'ProfessionalService',
    '@id': firmId(origin),
    name: FIRM_NAME,
    description: 'Agencia de marketing digital en Argentina: desarrollo web, e-commerce, automatizaciones con IA, sistemas a medida y gestión de redes sociales para empresas.',
    url: `${origin}/`,
    logo: LOGO_ABSOLUTE_URL,
    image: LOGO_ABSOLUTE_URL,
    telephone: telefonoInternacional(),
    email: CONTACT.email || undefined,
    knowsLanguage: 'es-AR',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: telefonoInternacional(),
      email: CONTACT.email || undefined,
      availableLanguage: 'es-AR',
      areaServed: 'AR',
    },
    areaServed: AREA,
    knowsAbout: ['Marketing digital para pymes', 'Desarrollo web', 'Landing pages', 'E-commerce', 'Automatización de procesos', 'Inteligencia artificial', 'Chatbots de WhatsApp', 'CRM', 'Software a medida', 'Gestión de redes sociales', 'Marketing digital'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Servicios de ${FIRM_NAME}`,
      itemListElement: SERVICIOS.map(([name, slug]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, url: `${origin}/servicios/${slug}`, areaServed: AREA, provider: { '@id': firmId(origin) } },
      })),
    },
    sameAs: SOCIAL_LINKS.length ? SOCIAL_LINKS.map(link => link.url) : undefined,
  };
}

export function websiteSchema(origin: string) {
  return { '@context': CONTEXT, '@type': 'WebSite', '@id': `${origin}/#sitio`, url: `${origin}/`, name: FIRM_NAME, inLanguage: 'es-AR', publisher: { '@id': firmId(origin) } };
}

export function breadcrumbSchema(origin: string, items: { name: string; path: string }[]) {
  return { '@context': CONTEXT, '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${origin}${item.path}` })) };
}

export function articleSchema(origin: string, article: { path: string; title: string; description: string; updated: string; published: string }) {
  const url = `${origin}${article.path}`;
  return {
    '@context': CONTEXT, '@type': 'Article', '@id': `${url}#articulo`, mainEntityOfPage: url,
    headline: article.title.slice(0, 110), description: article.description, inLanguage: 'es-AR',
    datePublished: article.published, dateModified: article.updated, image: LOGO_ABSOLUTE_URL,
    author: { '@id': firmId(origin) }, publisher: { '@id': firmId(origin) },
  };
}

/** Para las páginas de servicio: le indica a Google que es un servicio que ofrece la agencia. */
export function serviceSchema(origin: string, service: { path: string; name: string; description: string }) {
  return {
    '@context': CONTEXT, '@type': 'Service', name: service.name, description: service.description,
    url: `${origin}${service.path}`, provider: { '@id': firmId(origin) }, areaServed: AREA,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': CONTEXT, '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })),
  };
}

import casablanca from './assets/casablanca.jpg';
import { SITE_URL as origin } from './config/site';
import pages from './config/pages.json';

export const routes = Object.keys(pages);

function structuredData(route, title, description, image) {
  const business = origin + '/#business';
  const site = origin + '/#website';
  const graph = [{
    '@type': route === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': origin + route + '#page',
    url: origin + route,
    name: title,
    description,
    inLanguage: 'fr',
    isPartOf: { '@id': site },
    about: { '@id': business },
  }];
  if (route === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': site,
      name: 'CAMELEON',
      url: origin + '/',
      inLanguage: 'fr',
      publisher: { '@id': business },
    }, {
      '@type': 'LocalBusiness',
      '@id': business,
      name: 'CAMELEON',
      url: origin + '/',
      logo: origin + '/logo.png',
      image,
      telephone: '+212707090823',
      email: 'consulting.cameleon@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '34 RUES des Tabors - OASIS',
        addressLocality: 'Casablanca',
        addressCountry: 'MA',
      },
      areaServed: ['Casablanca', 'Maroc'],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// Use the same DOM operations in the build and on React Router navigation.
export function updateHead(doc, pathname) {
  const route = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const page = pages[route];
  doc.head.querySelectorAll('[data-seo]').forEach(tag => tag.remove());
  doc.title = page ? page.title : 'Page introuvable | CAMELEON';
  if (!page) return;

  const url = origin + route;
  const image = new URL(casablanca, origin).href;
  const schema = doc.createElement('script');
  schema.type = 'application/ld+json';
  schema.dataset.seo = '';
  schema.textContent = JSON.stringify(structuredData(route, page.title, page.description, image))
    .replace(/</g, '\\u003c');
  doc.head.appendChild(schema);
  const alt = 'Vue de Casablanca et de la mosquée Hassan II au crépuscule';
  const canonical = doc.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = url;
  canonical.dataset.seo = '';
  doc.head.appendChild(canonical);

  const tags = {
    description: page.description,
    'og:type': 'website',
    'og:site_name': 'CAMELEON',
    'og:title': page.title,
    'og:description': page.description,
    'og:url': url,
    'og:image': image,
    'og:image:alt': alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': page.title,
    'twitter:description': page.description,
    'twitter:image': image,
    'twitter:image:alt': alt,
  };
  for (const [key, content] of Object.entries(tags)) {
    const tag = doc.createElement('meta');
    tag.dataset.seo = '';
    tag.setAttribute(key.startsWith('og:') ? 'property' : 'name', key);
    tag.content = content;
    doc.head.appendChild(tag);
  }
}

process.env.NODE_ENV = 'production';
require('react-scripts/config/env');
const { SITE_URL: origin } = require('../src/config/site');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { files } = require('../build/asset-manifest.json');
const bundle = fs.readFileSync('build' + files['main.js'], 'utf8');
const wait = () => new Promise(resolve => setTimeout(resolve, 350));

const titles = {
  '/': "Détective Privé Casablanca | CAMELEON – Agence d'Enquête au Maroc",
  '/services': 'Services de Détective Privé au Maroc | CAMELEON Casablanca',
  '/contact': 'Contact Détective Privé Casablanca | CAMELEON',
};
const descriptions = new Map();

function checkHead(doc, route) {
  function one(selector) {
    const tags = doc.head.querySelectorAll(selector);
    assert.equal(tags.length, 1, route + ' ' + selector);
    return tags[0];
  }
  const meta = key => one('meta[' + (key.startsWith('og:') ? 'property' : 'name') + '="' + key + '"]').content;
  const url = origin + route;
  assert.equal(doc.documentElement.lang, 'fr');
  assert.equal(one('title').textContent, titles[route]);
  assert.equal(one('link[rel="canonical"]').getAttribute('href'), url);
  const description = meta('description');
  assert(description.includes('CAMELEON'));
  if (descriptions.has(route)) assert.equal(description, descriptions.get(route));
  descriptions.set(route, description);
  assert.equal(meta('og:url'), url);
  assert.equal(meta('og:type'), 'website');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  const image = new URL(meta('og:image'));
  assert.equal(image.origin, new URL(url).origin);
  assert(fs.statSync('build' + image.pathname).isFile());
  for (const prefix of ['og:', 'twitter:']) {
    assert.equal(meta(prefix + 'title'), titles[route]);
    assert.equal(meta(prefix + 'description'), description);
    assert.equal(meta(prefix + 'image'), image.href);
    assert(meta(prefix + 'image:alt'));
  }
  assert(!doc.head.querySelector('meta[content*="noindex" i]'));
  const schema = JSON.parse(one('script[type="application/ld+json"]').textContent);
  assert.equal(schema['@context'], 'https://schema.org');
  const graph = schema['@graph'];
  assert.equal(graph[0].url, url);
  assert.equal(graph[0]['@type'], route === '/contact' ? 'ContactPage' : 'WebPage');
  assert.equal(graph.length, route === '/' ? 3 : 1);
  if (route === '/') {
    const [, site, business] = graph;
    assert.equal(site['@type'], 'WebSite');
    assert.equal(business['@type'], 'LocalBusiness');
    assert.equal(site.publisher['@id'], business['@id']);
    assert.equal(graph[0].isPartOf['@id'], site['@id']);
    assert(doc.body.textContent.includes(business.email));
    assert(fs.existsSync('build' + new URL(business.logo).pathname));
  }
}

async function check(route, text) {
  const { window } = new JSDOM(fs.readFileSync('build' + route + '/index.html', 'utf8'), {
    url: 'https://preview.example.org' + route,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  try {
    const doc = window.document;
    checkHead(doc, route);
    const main = doc.querySelector('main');
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(doc.querySelectorAll('img:not([alt])').length, 0);
    const links = [...doc.querySelectorAll('nav a')].map(a => a.pathname);
    assert.deepEqual(links.sort(), Object.keys(titles).sort());
    assert(main.textContent.includes(text));
    assert(main.textContent.includes('consulting.cameleon@gmail.com'));
    assert.equal(doc.forms.length, route === '/services' ? 0 : 1);
    for (const img of doc.images) {
      assert(img.src.startsWith('data:') || fs.existsSync('build' + img.getAttribute('src')));
    }
    const errors = [];
    window.console.error = (...args) => errors.push(args.map(String).join(' '));
    window.addEventListener('error', event => errors.push(event.message));
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    window.eval(bundle);
    await wait();
    assert.deepEqual(errors, []);
    checkHead(doc, route);
    assert.equal(main === doc.querySelector('main'), true, 'React replaced the HTML');
    assert(doc.querySelector('#map.leaflet-container'));
    assert(doc.querySelector('[class*="whatsapp" i]'));
    if (route === '/') {
      assert.equal(doc.querySelectorAll('#servicesDiv a[href="/contact"]').length, 3);
      doc.querySelector('#servicesDiv a[href="/contact"]').click();
      await wait();
      assert.equal(window.location.pathname, '/contact');
      checkHead(doc, '/contact');
      assert(doc.querySelector('#field1'));
      assert.deepEqual(errors, []);
    }
    console.log('Passed', route);
  } finally {
    window.close();
  }
}

(async () => {
  const xml = new JSDOM(fs.readFileSync('build/sitemap.xml', 'utf8'), {
    contentType: 'application/xml',
  }).window.document;
  assert.equal(xml.documentElement.namespaceURI, 'http://www.sitemaps.org/schemas/sitemap/0.9');
  assert.deepEqual([...xml.querySelectorAll('urlset > url > loc')].map(loc => loc.textContent).sort(),
    Object.keys(titles).map(route => origin + route).sort());
  const robots = fs.readFileSync('build/robots.txt', 'utf8');
  assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert(!/^Disallow:[ \t]*\S/im.test(robots));
  const missing = new JSDOM(fs.readFileSync('build/404.html', 'utf8')).window.document;
  assert.equal(missing.querySelector('h1').textContent, '404');
  assert(!missing.querySelector('link[rel="canonical"],script[type="application/ld+json"]'));
  await check('/', 'SURVEILLANCE');
  await check('/services', 'SERVICES AUX PARTICULIERS');
  await check('/contact', 'POUR PLUS DE SIMPLICIT');
  assert.equal(new Set(descriptions.values()).size, 3);
})();

// Load the same .env files and overrides as react-scripts.
process.env.NODE_ENV = process.argv[2] || 'production';
require('react-scripts/config/env');
const fs = require('node:fs');
const { SITE_URL } = require('../src/config/site');
const pages = require('../src/config/pages.json');

const urls = Object.keys(pages).map(route =>
  '  <url><loc>' + SITE_URL + route + '</loc></url>'
);
fs.writeFileSync('public/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'));
fs.writeFileSync('public/robots.txt', [
  'User-agent: *',
  'Disallow:',
  '',
  'Sitemap: ' + SITE_URL + '/sitemap.xml',
  '',
].join('\n'));

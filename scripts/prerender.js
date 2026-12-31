process.env.NODE_ENV = 'production';
require('react-scripts/config/env');
const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const { JSDOM } = require('jsdom');
const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const { files } = require('../build/asset-manifest.json');

// Load only project JSX through Babel. CRA has already emitted styles and media.
const source = path.resolve('src') + path.sep;
const loadJS = require.extensions['.js'];
require.extensions['.js'] = (mod, filename) => {
  if (!filename.startsWith(source)) return loadJS(mod, filename);
  const { code } = babel.transformFileSync(filename, {
    presets: [['@babel/preset-react', { runtime: 'automatic' }]],
    plugins: ['@babel/plugin-transform-modules-commonjs'],
  });
  mod._compile(code, filename);
};
require.extensions['.css'] = () => {};
for (const ext of ['.png', '.jpg', '.svg']) {
  require.extensions[ext] = (mod, filename) => {
    const url = files['static/media/' + path.basename(filename)];
    const mime = ext === '.jpg' ? 'jpeg' : 'png';
    if (!url && (ext === '.svg' || fs.statSync(filename).size > 10000)) {
      throw new Error('Missing CRA asset: ' + filename);
    }
    mod.exports = url || 'data:image/' + mime + ';base64,' + fs.readFileSync(filename, 'base64');
  };
}

const App = require('../src/App').default;
const template = fs.readFileSync('build/index.html', 'utf8');
const root = /<div id="root">\s*<\/div>/;
if (!root.test(template)) throw new Error('Expected a fresh CRA build');

const { routes, updateHead } = require('../src/seo');
for (const route of [...routes, '/404']) {
  const html = renderToString(
    React.createElement(StaticRouter, { location: route }, React.createElement(App))
  );
  const dom = new JSDOM(template);
  updateHead(dom.window.document, route);
  const page = dom.serialize().replace(root, () =>
    '<div id="root" data-static data-route="' + route + '">' + html + '</div>'
  );
  dom.window.close();
  const dir = route === '/404' ? 'build' : path.join('build', route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(route === '/404' ? 'build/404.html' : path.join(dir, 'index.html'), page);
  console.log('Prerendered', route);
}

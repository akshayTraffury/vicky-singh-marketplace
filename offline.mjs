import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const read = (path) => readFileSync('dist/' + path, 'utf8');
const data = (path) =>
  'data:' +
  { jpeg: 'image/jpeg', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' }[
    path.split('.').at(-1)
  ] +
  ';base64,' +
  readFileSync('dist/' + path).toString('base64');
let html = read('index.html');
const script = read(html.match(/<script[^>]*src="\/([^"]+)"/)[1]),
  style = read(html.match(/<link rel="stylesheet"[^>]*href="\/([^"]+)"/)[1]);
const logos = Object.fromEntries(readdirSync('dist/logos').map((f) => [f.split('.')[0], data('logos/' + f)]));
html = html
  .replace(/<script type="module".*?<\/script>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + style + '</style>')
  .replace(
    '</body>',
    () =>
      '<script>window.__logos=' +
      JSON.stringify(logos) +
      ';<\/script><script>' +
      script.replace(/<\/script/gi, '<\\/script') +
      '</script></body>',
  );
for (const f of [
  'vs.svg',
  'sky.webp',
  'hand.webp',
  'stories.webp',
  'products.png',
  ...readdirSync('dist/assets')
    .filter((f) => f.endsWith('.woff2'))
    .map((f) => 'assets/' + f),
])
  html = html.replaceAll('/' + f, () => data(f));
writeFileSync('Vicky-Singh-Marketplace.html', html);

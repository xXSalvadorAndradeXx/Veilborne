// Ejecutar desde cualquier carpeta con Node.js 18+.
// node tools/configurar-seo.mjs https://dominio-real.sv/
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, resolve} from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const raw = process.argv[2];
let url;
try {
  url = new URL(raw);
  if (url.protocol !== 'https:' || url.username || url.password ||
      url.port || url.pathname !== '/' || url.search || url.hash ||
      !url.hostname.includes('.') || /(^|\.)example\.(com|org|net)$|(^|\.)localhost$|\.test$|\.invalid$/.test(url.hostname)) throw Error();
} catch {
  console.error('Usa el dominio HTTPS real de la web, sin ruta ni parámetros.');
  process.exit(1);
}
const home = url.href;
const image = new URL('media/mario.png', home).href;
const file = resolve(root, 'index.html');
let html = readFileSync(file, 'utf8');
const block = /<!-- SEO_DOMAIN_START -->[\s\S]*?<!-- SEO_DOMAIN_END -->/;
const jsonBlock = /(<script type="application\/ld\+json" id="seo-structured-data">)([\s\S]*?)(<\/script>)/;
if (!block.test(html) || !jsonBlock.test(html)) throw Error('Falta el bloque de configuración SEO.');
const graph = JSON.parse(html.match(jsonBlock)[2]);
const page = graph['@graph'].find(node => node['@type']==='WebPage');
const person = graph['@graph'].find(node => node['@type']==='Person');
Object.assign(page, {'@id':home+'#webpage', url:home, about:{'@id':home+'#mario-castillo'}});
Object.assign(person, {'@id':home+'#mario-castillo', image, url:home});
html = html.replace(block, [
  '<!-- SEO_DOMAIN_START -->',
  '<link rel="canonical" href="'+home+'">',
  '<meta property="og:url" content="'+home+'">',
  '<meta property="og:image" content="'+image+'">',
  '<meta property="og:image:width" content="1254">',
  '<meta property="og:image:height" content="1254">',
  '<meta property="og:image:alt" content="Mario Castillo">',
  '<meta name="twitter:image" content="'+image+'">',
  '<meta name="twitter:image:alt" content="Mario Castillo">',
  '<!-- SEO_DOMAIN_END -->'
].join('\n'));
html = html.replace(jsonBlock, (_, start, _data, end) => start+'\n'+JSON.stringify(graph,null,2)+'\n'+end);
writeFileSync(file,html);
writeFileSync(resolve(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+home+'sitemap.xml\n');
writeFileSync(resolve(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>'+home+'</loc></url>\n</urlset>\n');
console.log('SEO configurado para '+home);

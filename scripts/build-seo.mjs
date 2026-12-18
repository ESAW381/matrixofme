import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {generate} from '../i18n/seo.mjs';
import {prefixes} from '../i18n/routes.mjs';

const file = path => path.slice(1) + 'index.html';
const read = path => readFileSync(file(path),'utf8');
const {pages,sitemap} = generate(read);
for (const [locale,prefix] of Object.entries(prefixes)) {
  if (locale === 'en' || !existsSync(prefix.slice(1))) continue;
  for (const name of readdirSync(prefix.slice(1), {recursive:true})) {
    if (/\.html?$/i.test(name) && ![...pages.keys()].some(p => file(p) === prefix.slice(1) + name))
      throw Error('Unregistered localized HTML: ' + prefix + name);
  }
}
if (!readFileSync('robots.txt','utf8').includes('Sitemap: https://matrixofme.com/sitemap.xml'))
  throw Error('Unexpected sitemap URL in robots.txt');
for (const [path,html] of pages) if (html !== read(path)) writeFileSync(file(path),html);
writeFileSync('sitemap.xml',sitemap);
console.log('Validated canonical URLs and generated sitemap for', pages.size, 'pages');

import {buildPrivacy} from './privacy.mjs';
import {schema} from './schema.mjs';
import {publisherFooter} from './publisher.mjs';
import {preloadImports,calculatorNote,languagePicker,homeScripts} from './mobile.mjs';
import {buildEditions} from './editions.mjs';
import {controls as spanishControls} from './es-form.mjs';
import {controls} from './pt-form.mjs';
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {languages} from '../i18n/navigation.mjs';
import {generate} from '../i18n/seo.mjs';
import {routes,prefixes} from '../i18n/routes.mjs';

const file = path => path.slice(1) + 'index.html';
const read = path => readFileSync(file(path),'utf8');
buildEditions();
buildPrivacy();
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
// M7 publishes the page copy and the matching empty tool slot. Load only its localized engine.
const tools = {'/':'home','/compatibility/':'pair','/how-to-read/':'guide'};
for (const [path,html] of pages) {
  const {locale,key} = routes.resolve(path);
  let output=html;
  // Render the same links before JavaScript loads, including on a repeat build.
  if (Object.hasOwn(prefixes,locale)) {
    const options=languages(path);
    output=html.replace(/<nav class="siteLanguages"[^>]*>[\s\S]*?<\/nav>/g,'').replace(/<!-- switch:start -->[\s\S]*?<!-- switch:end -->/g,'');
    if (options.length) {
      output=output.replace('<script type="module" src="/i18n/navigation.mjs"></script>','');
      const menu=options.map(({current,locale,href,label})=>current
        ? '<span lang="'+locale+'" aria-current="page">'+label+'</span>'
        : '<a href="'+href+'" lang="'+locale+'" hreflang="'+locale+'">'+label+'</a>').join('');
      if(!output.includes('</header>'))throw Error('Missing navigation header on '+path);
      const caption={en:'Language',it:'Lingua',pl:'Język',fr:'Langue',de:'Sprache',ru:'Язык',tr:'Dil'}[locale] || 'Idioma';
      output=output.replace('</header>','</header><!-- switch:start --><nav class="siteLanguages" aria-label="'+caption+'">'+languagePicker(caption,options.find(x=>x.current).label,menu)+'</nav><!-- switch:end -->');
    }
  }
  if (locale==='pt-BR' && tools[key]) {
    if (!html.includes('data-pt-tool="'+tools[key]+'"') || /<script[^>]*\/(?:home|pair|report)\.js/.test(html))
      throw Error('Check localized calculator markup on '+path);
    const bundle='<link rel="stylesheet" href="/i18n/pt-tools.css"><script src="/core.js" defer></script><script type="module" src="/i18n/pt-tools.mjs"></script>';
    if (!html.includes(bundle)) {
      if (html.includes('core.js') || html.includes('/i18n/pt-tools.mjs')) throw Error('Duplicate calculator scripts on '+path);
      output=output.replace('</head>',bundle+'</head>');
    }
    const marker='<div data-pt-tool="'+tools[key]+'">';
    output=output.replace(/<!-- form:start -->[\s\S]*?<!-- form:end -->/g,'');
    if (!output.includes(marker)) throw Error('Missing calculator container on '+path);
    output=output.replace(marker,marker+'<!-- form:start -->'+controls(tools[key])+'<!-- form:end -->');
  }
  if (locale==='es' && tools[key]) {
    const marker='<div data-pt-tool="'+tools[key]+'">';
    if (!output.includes(marker)) throw Error('Missing Spanish tool on '+path);
    output=output.replace(/<!-- form:start -->[\s\S]*?<!-- form:end -->/g,'')
      .replace(marker,marker+'<!-- form:start -->'+spanishControls(tools[key])+'<!-- form:end -->');
  }
  if(key==='/')output=calculatorNote(output,locale);
  if(path==='/')output=homeScripts(output);
  output=preloadImports(output);
  output=publisherFooter(output,locale);
  output=schema(output,{key,locale},path);
  if (output!==read(path)) writeFileSync(file(path),output);
}
writeFileSync('sitemap.xml',sitemap);
console.log('Validated canonical URLs and generated sitemap for', pages.size, 'pages');

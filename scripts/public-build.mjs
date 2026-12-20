import {withAnalytics} from './analytics.mjs';
import {writeFileSync, copyFileSync, mkdirSync, readFileSync, rmSync} from 'node:fs';
import {dirname, posix} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://matrixofme.com';
const read = path => readFileSync(root + path, 'utf8');

// Only registered pages, public support files and reviewed browser assets are published.
export function publicFiles() {
  const pages = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>{
    const {pathname} = new URL(url);
    if(url !== site + pathname || !/^\/(?:[a-z0-9-]+\/)*$/.test(pathname))
      throw Error('Unexpected sitemap URL ' + url);
    return pathname.slice(1) + 'index.html';
  });
  if(!pages.includes('index.html')) throw Error('Missing home page');
  pages.push('404.html','widget/index.html');
  const files = new Set([...pages, ...`
    analytics.js e7b2512ff1759f44b59b3de93bc87302.txt robots.txt sitemap.xml favicon.svg dial.svg stars.svg style.css
    calculator.js cards.js chart-paths.css chart-paths.js compare.js core.js
    frequency.js guide.js heart-prompts.js line.js pair.js paths.js questions.js
    report.js tail.js ui.js year.js
    chart-frequencies/center-tail.csv chart-frequencies/counts.csv
    chart-frequencies/explorer.css chart-frequencies/explorer.js
    contact/check.css contact/check.js downloads/destiny-matrix-reading-workbook.pdf
    karmic-tail-calculator/chart.css money-line/sun.css
    i18n/br.css i18n/edition.css i18n/edition.mjs i18n/matrix-view.mjs
    i18n/es-results.mjs i18n/es-tools.mjs i18n/es.css i18n/specialists.js
    i18n/pt-diagrams.css i18n/pt-love.css i18n/pt-love.mjs i18n/pt-results.mjs
    i18n/pt-symbols.mjs i18n/pt-tools.css i18n/pt-tools.mjs i18n/pt-pdf.mjs
  `.trim().split(/\s+/)]);
  for(const file of files) {
    if(!/\.(html|m?js|css)$/.test(file)) continue;
    const refs = file.endsWith('.html') ? /\b(?:src|href)=["']([^"']+)["']/gi :
      file.endsWith('.css') ? /url\(["']?([^"')]+)["']?\)/g :
      /(?:\bfrom\s*|\bimport\s*\(?\s*|\.src\s*=\s*)['"]([^'"]+)['"]/g;
    for(const [,ref] of read(file).matchAll(refs)) {
      const url = new URL(ref, site + '/' + file);
      if(url.origin !== site || !posix.extname(url.pathname)) continue;
      if(!files.has(url.pathname.slice(1))) throw Error(file+' needs '+url.pathname);
    }
  }
  return files;
}

if(process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = publicFiles();
  rmSync(root+'dist',{recursive:true,force:true});
  for(const file of files) {
    const dest = root+'dist/'+file;
    mkdirSync(dirname(dest),{recursive:true});
    if(file.endsWith('index.html') && file!=='widget/index.html'){
      const html=withAnalytics(read(file),'/'+file.slice(0,-10));
      const bing='<meta name="msvalidate.01" content="5F5FBCF961850A23F4653A6BB07B44ED" />';
      writeFileSync(dest,file==='index.html'?html.replace('</head>',bing+'</head>'):html);
    }else copyFileSync(root+file,dest);
  }
  console.log('Published',files.size,'files to dist');
}

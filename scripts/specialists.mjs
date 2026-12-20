import {tail as turkishTail,situations} from './turkish-tail.mjs';
import {polishExamples,compare} from './polish.mjs';
import {brazilGuides} from './brazil.mjs';
import {readings,regional} from './readings.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {routes,english} from '../i18n/routes.mjs';

const references=JSON.parse(readFileSync('i18n/editions/references.json','utf8'));
export function specialists(locale,copy,paths,brand,samples,symbols,chart){
 const pl=locale==='pl'?polishExamples(chart):null;
 const ref=references[locale];if(!ref)return;
 const t=locale==='tr'?turkishTail:ref.tail;
 const [nav,end,names,themes,questions]=symbols
  ? [ref.nav,[ref.end],...[0,1,2].map(col=>symbols.map(row=>row[col]))]
  : [copy[1],copy[9],copy[10],copy[14],copy[11]];
 const [dateLabel,demoLabel,resetLabel,invalidDate,privacy]=ref.ui || [0,3,4,6,7].map(i=>copy[4][i]);
 const url=routes.switchTo('/pl/znaczenie-liczb/',locale);
 const label=ref.label;
 const tail=routes.switchTo('/karmic-tail-calculator/',locale);
 const items=[...paths.map((p,i)=>[p,nav[i]]),[url,label]];
 if(tail)items.push([tail,t.name]);
 const linksFor=path=>items.filter(([p])=>p!==path).map(([p,t])=>'<a href="'+p+'">'+t+'</a>').join(' ');
 function page(path,title,desc,body,tool=false,detail=false){
  const canonical='https://matrixofme.com'+path;
  const meta={'@context':'https://schema.org','@type':tool?'WebApplication':'WebPage',name:title,inLanguage:locale,url:canonical,description:desc};
  const content=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Matrix of Me</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/i18n/br.css"><link rel="stylesheet" href="/i18n/edition.css">
<style>.digits{display:grid;grid-template-columns:repeat(auto-fit,minmax(46px,1fr));gap:6px;margin:1em 0}.digits a{display:grid;place-items:center;min-height:46px;border:1px solid var(--line);border-radius:9px;color:var(--accent)}.digits a:hover,.digits a:focus{border-color:currentColor}.arcList details{scroll-margin-top:1rem}.edition .arcList summary{overflow-wrap:anywhere}.edition .arcList details:target{background:var(--paper)}@media print{.edition article.reference{display:block!important}.digits{display:none}}</style>
<script type="application/ld+json">${JSON.stringify(meta)}</script>${tool?'<script src="/core.js" defer></script>':''}${detail?'':'<script src="/i18n/specialists.js" defer></script>'}</head>
<body class="night br edition"><a class="skip" href="#main">${nav[4]}</a><header>${brand.replace('/pt-br/',paths[0])}<nav>${linksFor(path)}</nav></header><main id="main">
<div class="opening"><div><span class="eyebrow">Matrix of Me · ${tool?t.name:label}</span><h1>${title}</h1><p class="lead">${desc}</p></div>${body}
<p>${end[0]}</p><nav class="nextPages">${linksFor(path)}</nav></article></main><footer><div>Matrix of Me</div><div><a href="/privacy/" hreflang="en">Privacy (English)</a> · <a href="/contact/" hreflang="en">Contact (English)</a></div></footer></body></html>`;
  mkdirSync('.'+path,{recursive:true});writeFileSync('.'+path+'index.html',content);
 }
 const details=[];
 if(locale==='es'||locale==='pt-BR'){
  const es=locale==='es';
  const moon=routes.switchTo('/arcana-18/',locale);
  const arc=routes.switchTo(es?'/arcana-15/':'/arcana-11/',locale);
  const sequence=routes.switchTo(es?'/karmic-tail/15-20-5/':'/karmic-tail/18-9-9/',locale);
  details.push(readings(locale,moon,paths[0],tail,url),...regional(es,arc,sequence,paths[0],tail,url,moon));
  if(!es)details.push(...brazilGuides(names,routes.switchTo));
  details.sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true}));
  for(const [path,title,desc,heading,body] of details){
   const parent=path===sequence?tail:url;
   page(path,title,desc,'<nav class="nextPages"><a href="'+parent+'">'+(parent===tail?t.name:label)+' ↑</a></nav></div><article class="reference"><h2>'+heading+'</h2>'+body,false,true);
  }
 }
 const detailLinks=parent=>details.filter(([path])=>path.startsWith(parent)).map(([path,title])=>'<p><a href="'+path+'">'+title+' →</a></p>').join('');
 const examples=readFileSync('i18n/editions/'+locale+'-numbers.dat','utf8').trim().split(/\r?\n/).map(x=>x.split('|'));
 if(examples.length!==22||examples.some(row=>row.length!==2||row.some(t=>!t.trim()||/[<>&]/.test(t))))throw Error('Check number examples '+locale);
 const grid='<nav class="digits" id="numbers" aria-label="'+label+'">'+names.map((n,i)=>'<a href="#a'+(i+1)+'" aria-label="'+(i+1)+' · '+n+'">'+(i+1)+'</a>').join('')+'</nav>';
 const formatter=new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'});
 const time=date=>'<time datetime="'+date+'">'+formatter.format(new Date(date))+'</time>';
 const labels={A:ref.day,B:ref.month,E:ref.center,Love:ref.heart};
 function position(key,n,question){
  const date=samples[key][n];
  if(!date)throw Error('Missing date for '+key+n);
  return '<p data-position="'+key+'"><strong>'+labels[key]+'</strong> · '+time(date)+'<br>'+(pl?pl.formula(key,date)+'<br>':'')+question+'</p>';
 }
 const readMore=n=>{
  const detail=details.find(([path])=>path===url+n+'/');
  return detail?'<p><a href="'+detail[0]+'">'+detail[1]+' →</a></p>':'';
 };
 const cards=examples.map(([center,heart],i)=>`<details id="a${i+1}"><summary>${i+1} · ${names[i]} — ${themes[i]}</summary>${position(samples.E[i+1]?'E':'A',i+1,center)}${position(samples.Love[i+1]?'Love':'B',i+1,heart)}${pl?pl.money(i+1,time):""}${readMore(i+1)}<p><a href="#numbers">${ref.again} ↑</a></p></details>`).join('');
 page(url,ref.title,
 pl?'Sprawdź znaczenie liczb od 1 do 22 w matrycy losu. Wybierz liczbę, porównaj jej położenie i sprawdź obliczenia na przykładach z datami urodzenia.':ref.desc,
 grid+'</div><article class="reference"><h2>'+ref.example+'</h2><p>'+
 ref.text+(pl?'</p><p>Na przykład 29 lipca 1994 r. obie linie mają układ 15 → 18 → 3. Dodaj skrajne liczby, aby sprawdzić środkową. Wybierz liczbę poniżej i porównaj pytania dotyczące relacji i pieniędzy. Każda podana data jest osobnym przykładem.':'')+
 '</p><p>'+ref.note+' <a href="'+paths[0]+'">'+nav[0]+' →</a></p><h2>'+ref.heading+'</h2>'+detailLinks(url)+'<div class="arcList">'+cards+'</div><h2>'+ref.faq+'</h2><p>'+ref.answer+'</p>');
 if(tail){
 const codes=english.filter(k=>k.startsWith('/karmic-tail/')).map(k=>k.split('/')[2]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
 if(locale==='tr' && codes.some(code=>!situations[code]))throw Error('Missing Turkish code example');
 const checks=codes.map(code=>{
  const {date,center}=samples.tail[code], [first,second,base]=code.split('-');
  return '<p hidden data-code="'+code+'"><strong>'+ref.exampleLabel+' · '+time(date)+'</strong><br>'+t.verify+'<br>'+t.center+' · '+center+' · '+t.base+' · '+base+'<br>'+center+' + '+base+' → '+first+'<br>'+first+' + '+base+' → '+second+(locale==='tr'?'<br><strong>Günlük hayattan bir örnek</strong><br>'+situations[code]:'')+'</p>';
 }).join('');
 page(tail,t.title,pl?'Oblicz ogon karmiczny z daty urodzenia lub wpisz trzy liczby. Sprawdź 26 kodów i zobacz, dlaczego 9-9-18 i 18-9-9 dają różne odczyty.':t.desc,
 `<form id="tail" novalidate autocomplete="off"><label>${dateLabel}<input type="date" required></label><button disabled class="primary">${t.calculate}</button><button type="button" disabled id="demo">${demoLabel}</button><p>${t.orText}</p><label>${t.code}<input type="text" maxlength="24" placeholder="${locale==='es'?'21-4-10':'15-20-5'}"></label><button disabled id="check" type="button">${t.check}</button><button disabled type="reset">${resetLabel}</button><p role="alert"></p><small>${privacy}</small></form></div>
 <section id="localResult" hidden></section><template id="checks">${checks}</template><article>${t.article}${pl?compare:""}
 <h2>${t.list}</h2>${detailLinks(tail)}<div id="codes" class="nextPages">${codes.map(c=>'<button type="button" disabled>'+c+'</button>').join(' ')}</div>
 <script type="application/json" id="prompts">${JSON.stringify({prompts:names.map((n,i)=>[n,questions[i]]),url,invalidDate,demo:locale==="es"?"1992-07-09":locale==="ru"?"2000-02-29":"1994-07-29",messages:{...t,article:undefined}})}</script>`,true);
 }
 return {url,label,pair:ref.pair?'<h2>'+ref.pair[0]+'</h2><p>'+ref.pair[1]+'</p>':'',links:'<nav class="nextPages">'+items.slice(3).map(([p,t])=>'<a href="'+p+'">'+t+' →</a>').join(' ')+'</nav>'};
}

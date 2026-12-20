import {russianQuestions,russianPages} from './russian.mjs';
import {frenchQuestions,frenchPages} from './french.mjs';
import {germanQuestions,home as deHome,guide as deGuide} from './german.mjs';
import {italianQuestions,home as itHome,guide as itGuide} from './italian.mjs';
import {lineQuestions,home as trHome,guide as trGuide} from './turkish.mjs';
import {start} from './polish.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
import {matrixView} from '../i18n/matrix-view.mjs';
import {symbols as es} from '../i18n/es-results.mjs';
import {symbols as br} from '../i18n/pt-symbols.mjs';
import {specialists} from './specialists.mjs';
const moonPrompts={
 pl:['Bliska osoba nie odpisuje. Co wiesz na pewno, a o co możesz ją zapytać, zanim uznasz, że się złości?', 'Która kwota w budżecie jest tylko szacunkiem? Porównaj ją z ostatnim rachunkiem.'],
 tr:['Mesajınıza henüz yanıt gelmedi. Karşınızdakinin kırıldığını varsaymadan önce ona ne sorabilirsiniz?', 'Bütçenizde hangi tutarı tahmini olarak yazdınız? Son faturayla karşılaştırın.'],
 fr:['Un message reste sans réponse. Avant de conclure que l’autre vous en veut, quelle question pourriez-vous lui poser ?', 'Quelle dépense avez-vous estimée de mémoire ? Comparez ce montant à celui de votre dernière facture.'],
 it:['Un messaggio resta senza risposta. Prima di pensare che l’altra persona ce l’abbia con te, che cosa potresti chiederle?', 'Quale spesa hai stimato a memoria? Confronta la cifra con quella dell’ultima bolletta.'],
 de:['Eine Nachricht bleibt unbeantwortet. Was könntest du fragen, bevor du annimmst, dass die andere Person verärgert ist?', 'Welchen Betrag hast du im Haushaltsplan nur geschätzt? Vergleiche ihn mit der letzten Rechnung.'],
 ru:['На сообщение пока нет ответа. Что можно спросить у близкого человека, прежде чем решить, что он обиделся?', 'Какую сумму расходов вы записали по памяти? Сравните её с суммой в последнем счёте.']
};
export function buildEditions(){
 const {chart,reduce}=runInNewContext(readFileSync('core.js','utf8')+';({chart,reduce})',{document:{getElementById:()=>null}});
 const sample=chart('1994-07-29'),other=chart('2000-02-29');
 // Find reproducible dates for each number and code using the production formula.
 const samples={A:{},B:{},E:{},Love:{},tail:{}};
 for(let year=1999;year>=1994;year--)for(let month=1;month<=12;month++)for(let day=1;day<=22;day++){
  const date=new Date(Date.UTC(year,month-1,day)).toISOString().slice(0,10);
  const result=chart(date);
  for(const k of ['A','B','E','Love'])samples[k][result.p[k]]??=date;
  samples.tail[result.tail.join('-')]??={date,center:result.p.E};
 }
 const brand=readFileSync('pt-br/index.html','utf8').match(/<a class=brand.*?<\/a>/)[0];
 for(const [locale,symbols] of [['es',es],['pt-BR',br]]){
  const paths=['/','/how-to-read/','/compatibility/'].map(key=>routes.switchTo(key,locale));
  specialists(locale,null,paths,brand,samples,symbols.slice(1));
 }
 for(const locale of ['it','pl','ru','fr','de','tr']){
  const copy=readFileSync('i18n/editions/'+locale+'.txt','utf8').trim().split(/\r?\n/).map(x=>x.split('|'));
  [2,5,3,3,16,19,6,7,6,4,22,22,6,8,22,9].forEach((n,i)=>{
   if(copy[i]?.length!==n||copy[i].some(t=>!t.trim()||/[<>&"]/.test(t)))throw Error(locale+' invalid row '+i);
  });
  const [[g,c],nav,titles,leads,u,l,h,r,p,end,names,questions,extra,,themes,lesson]=copy;
  const paths=['/'+locale+'/','/'+locale+'/'+g+'/','/'+locale+'/'+c+'/'];
  const reference=specialists(locale,copy,paths,brand,samples,undefined,chart);
  copy[16]=moonPrompts[locale];
  if(locale==='tr')copy[17]=lineQuestions(copy[16]);
  if(locale==='ru')copy[17]=russianQuestions(copy[16]);
  if(locale==='fr')copy[17]=frenchQuestions(copy[16]);
  if(locale==='de')copy[17]=germanQuestions(copy[16]);
  if(locale==='it')copy[17]=italianQuestions(copy[16]);
  const view=matrixView(copy,reference?.url || paths[1]);
  const [date,second]=['1994-07-29','2000-02-29'].map(d=>new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(new Date(d)));
  const example='<div class="matrixSplit">'+view.diagram(sample)+view.personal(sample)+'</div>';
  const exercise='<h2>'+end[1]+' · '+second+'</h2><p>'+end[2]+'</p><details><summary>'+end[3]+'</summary>'+view.personal(other)+view.lines(other)+'</details>';
  const third=chart('1992-06-23');
  const check='<details><summary>'+end[3]+'</summary>'+view.personal(third)+view.lines(third)+'<p>'+lesson[5]+'</p></details>';
  const marks='<h2 id="arcana">'+r[5]+'</h2><p>'+r[6]+'</p><div class="arcList">'+names.map((n,i)=>'<details id="a'+(i+1)+'"><summary>'+(i+1)+' · '+n+' — '+themes[i]+'</summary><p>'+questions[i]+(copy[17]?.[i+1]?'</p><p><strong>'+(l[11])+'</strong> · '+copy[17][i+1][0]+'</p><p><strong>'+(l[4])+'</strong> · '+copy[17][i+1][1]:'')+(reference?' <a href="'+reference.url+'#a'+(i+1)+'">'+reference.label+' →</a>':'')+'</p></details>').join('')+'</div>';
  const story=[
   '<h2>'+h[0]+'</h2><p>'+h[1]+'</p><p>'+h[2]+'</p><h3>'+u[9]+' · '+date+'</h3>'+example+'<h2>'+h[3]+'</h2><p>'+h[4]+'</p><h3>'+l[3]+' · '+l[4]+'</h3>'+view.lines(sample)+'<p>'+h[5]+'</p>'+exercise,
   '<h2>'+r[0]+'</h2><p>'+date+' · '+r[1]+'</p>'+example+'<div class="worked"><strong>'+l[2]+' · 15 → 20 → 5</strong><p>10 + 5 = 15 · 15 + 5 = 20</p><p>'+r[2]+'</p></div><h2>'+r[3]+'</h2><p>'+r[4]+'</p>'+view.lines(sample)+exercise,
   '<h2>'+p[0]+'</h2><p>'+p[1]+'</p><p>'+l[17]+'</p><h3>'+date+' + '+second+'</h3>'+view.pair(sample,other,reduce)+'<div class="worked"><strong>'+view.centerExample(sample,other,reduce)+'</strong><p>'+p[2]+'</p></div><h2>'+p[3]+'</h2><p>'+p[4]+'</p><p>'+p[5]+' <a href="'+paths[0]+'">'+nav[0]+' →</a></p>'
  ];
  paths.forEach((path,i)=>{
   if(routes.resolve(path)?.key!==['/','/how-to-read/','/compatibility/'][i])throw Error(path);
   const pair=i===2, url='https://matrixofme.com'+path;
   const links=paths.map((v,j)=>'<a href="'+v+'"'+(i===j?' aria-current="page"':'')+'>'+nav[j]+'</a>');
   const markup={'@context':'https://schema.org','@type':i===1?'WebPage':'WebApplication',name:titles[i],inLanguage:locale,url,description:leads[i]};
   const supplement='<h2>'+extra[2*i]+'</h2><p>'+extra[2*i+1]+'</p>';
   const practice='<h2 id="practice">'+lesson[i*3]+'</h2><p>'+lesson[i*3+1]+'</p>'+
    (i===1 ? check : '<p>'+lesson[i*3+2]+'</p>')+
    (i===0 ? '<a href="'+paths[1]+'#practice">'+lesson[3]+' →</a>' : '');
   const out=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titles[i]} | Matrix of Me</title><meta name="description" content="${leads[i]}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${titles[i]}"><meta property="og:description" content="${leads[i]}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/i18n/br.css"><link rel="stylesheet" href="/chart-paths.css"><link rel="stylesheet" href="/i18n/edition.css">
<script type="application/ld+json">${JSON.stringify(markup)}</script><script defer src="/core.js"></script><script defer src="/chart-paths.js"></script><script type="module" src="/i18n/edition.mjs"></script></head>
<body class="night br edition"><a class="skip" href="#main">${nav[4]}</a><header>${brand.replace('/pt-br/',paths[0])}<nav>${links.join('')}</nav></header>
<main id="main"><div class="opening"><div><span class="eyebrow">Matrix of Me · ${nav[i]}</span><h1>${titles[i]}</h1><p class="lead">${leads[i]}</p></div>
<form id="localForm" data-guide="${reference?.url || paths[1]}" novalidate autocomplete="off">${(pair?[' A',' B']:['']).map(s=>'<label>'+u[0]+s+'<input type="date" required aria-describedby="error"></label>').join('')}
<p>${u[7]}</p><p role="alert" id="error"></p><button disabled class="primary">${u[pair?2:1]}</button><button disabled type="button" data-demo>${u[3]}</button><button disabled type="reset">${u[4]}</button></form></div>
<section id="localResult" hidden></section><article>${reference?.links || ''}${locale==='pl'&&i===0?start:''}${locale==='tr'?[trHome,trGuide,''][i]:locale==='it'?[itHome,itGuide,''][i]:locale==='de'?[deHome,deGuide,''][i]:locale==='fr'?frenchPages[i]:locale==='ru'?russianPages[i]:''}${story[i]}${i===2?reference?.pair || "":""}${supplement}${practice}${i===1?marks:''}<p>${end[0]}</p><nav class="nextPages">${links.filter((_,j)=>i!==j).join('')}</nav></article></main>
<footer><div>Matrix of Me</div><div>${links.join(' ')}</div><div><a href="/privacy/" hreflang="en">Privacy (English)</a> · <a href="/contact/" hreflang="en">Contact (English)</a></div></footer>
<script type="application/json" id="edition">${JSON.stringify(copy.map((v,j)=>[4,5,9,10,11,13,14,16,17].includes(j)?v:null))}</script></body></html>`;
   mkdirSync('.'+path,{recursive:true});writeFileSync('.'+path+'index.html',out);
  });
 }
}

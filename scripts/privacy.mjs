import {mkdirSync,writeFileSync} from 'node:fs';
import {routes} from '../i18n/routes.mjs';
import {copy} from './privacy-copy.mjs';
import {labels} from './publisher.mjs';

export function buildPrivacy(){
 for(const [locale,fields] of Object.entries(copy)){
  const path=routes.switchTo('/privacy/',locale), home=routes.switchTo('/',locale);
  if(!path || fields.length!==17 || fields.some(s=>!s || /[<>&"]/.test(s)))throw Error('Check privacy content '+locale);
  const [calc,skip,title,description,dates,processing,host,requests,files,clear,download,sharing,external,help,notes,editorial,publisher]=fields;
  const [english,,method,,,contact]=labels[locale];
  const link=(slug,label)=>'<a hreflang="en" href="/'+slug+'/">'+label+' ('+english+')</a>';
  const html=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Matrix of Me</title><meta name="description" content="${description}"><link rel="canonical" href="https://matrixofme.com${path}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/i18n/edition.css"><script type="application/ld+json">{}</script></head>
<body class="night edition"><a class="skip" href="#main">${skip}</a><header id="top"><a class="brand" href="${home}">Matrix of Me</a><a href="${home}">${calc}</a></header>
<main id="main" tabindex="-1"><article class="story"><div class="tag">Matrix of Me</div><h1>${title}</h1>
<h2>${dates}</h2><p>${processing}</p>
<h2>${host}</h2><p>${requests}</p><p><a href="https://vercel.com/legal/privacy-notice" lang="en" hreflang="en">Vercel Privacy Notice (English)</a></p>
<h2>${files}</h2><p>${clear}</p><p>${download}</p>
<h2>${sharing}</h2><p>${external}</p>
<h2>${help}</h2><p>${notes}</p><p>${link('contact',contact)}</p>
<h2>${editorial}</h2><p>${publisher}</p><p>${link('method',method)}</p>
<p><a href="${home}">← ${calc}</a></p></article></main>
<footer><div>Matrix of Me</div><div><a href="${home}">${calc}</a></div><div><a href="/contact/">${contact}</a></div></footer></body></html>`;
  mkdirSync('.'+path,{recursive:true});
  writeFileSync('.'+path+'index.html',html);
 }
}

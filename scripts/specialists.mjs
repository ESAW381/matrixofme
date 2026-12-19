import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {routes,english} from '../i18n/routes.mjs';

export function specialists(locale,copy,paths,brand){
 if(!['pl','tr'].includes(locale))return;
 const pl=locale==='pl',pick=(a,b)=>pl?a:b;
 const [,nav,,,,,,,,end,names,,,,themes]=copy;
 const url=routes.switchTo('/pl/znaczenie-liczb/',locale);
 const label=pick('Znaczenie liczb','Sayıların anlamları');
 const tail=routes.switchTo('/karmic-tail-calculator/',locale);
 const items=[...paths.map((p,i)=>[p,nav[i]]),[url,label]];
 if(tail)items.push([tail,'Ogon karmiczny']);
 const linksFor=path=>items.filter(([p])=>p!==path).map(([p,t])=>'<a href="'+p+'">'+t+'</a>').join(' ');
 function page(path,title,desc,body,tool=false){
  const canonical='https://matrixofme.com'+path;
  const meta={'@context':'https://schema.org','@type':tool?'WebApplication':'WebPage',name:title,inLanguage:locale,url:canonical,description:desc};
  const content=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Matrix of Me</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website">
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/i18n/br.css"><link rel="stylesheet" href="/i18n/edition.css">
<style>.digits{display:grid;grid-template-columns:repeat(auto-fit,minmax(46px,1fr));gap:6px;margin:1em 0}.digits a{display:grid;place-items:center;min-height:46px;border:1px solid var(--line);border-radius:9px;color:var(--accent)}.digits a:hover,.digits a:focus{border-color:currentColor}.arcList details{scroll-margin-top:1rem}.edition .arcList summary{overflow-wrap:anywhere}.edition .arcList details:target{background:var(--paper)}@media print{.edition article.reference{display:block!important}.digits{display:none}}</style>
<script type="application/ld+json">${JSON.stringify(meta)}</script>${tool?'<script src="/core.js" defer></script>':''}<script src="/i18n/specialists.js" defer></script></head>
<body class="night br edition"><a class="skip" href="#main">${nav[4]}</a><header>${brand.replace('/pt-br/',paths[0])}<nav>${linksFor(path)}</nav></header><main id="main">
<div class="opening"><div><span class="eyebrow">Matrix of Me · ${tool?'Ogon karmiczny':label}</span><h1>${title}</h1><p class="lead">${desc}</p></div>${body}
<p>${end[0]}</p><nav class="nextPages">${linksFor(path)}</nav></article></main><footer><div>Matrix of Me</div><div><a href="/privacy/" hreflang="en">Privacy (English)</a> · <a href="/contact/" hreflang="en">Contact (English)</a></div></footer></body></html>`;
  mkdirSync('.'+path,{recursive:true});writeFileSync('.'+path+'index.html',content);
 }
 const examples=readFileSync('i18n/editions/'+locale+'-numbers.dat','utf8').trim().split(/\r?\n/).map(x=>x.split('|'));
 if(examples.length!==22||examples.some(row=>row.length!==2||row.some(t=>!t.trim()||/[<>&]/.test(t))))throw Error('Check number examples '+locale);
 const grid='<nav class="digits" id="numbers" aria-label="'+label+'">'+names.map((n,i)=>'<a href="#a'+(i+1)+'" aria-label="'+(i+1)+' · '+n+'">'+(i+1)+'</a>').join('')+'</nav>';
 const cards=examples.map(([center,heart],i)=>`<details id="a${i+1}"><summary>${i+1} · ${names[i]} — ${themes[i]}</summary><p><strong>${pick('W centrum','Merkezde')}</strong> · ${center}</p><p><strong>${pick('W punkcie serca','Kalp noktasında')}</strong> · ${heart}</p><p><a href="#numbers">${pick('Wybierz inną liczbę','Başka bir sayı seçin')} ↑</a></p></details>`).join('');
 page(url,pick('Matryca losu – znaczenie liczb od 1 do 22','Kader matrisi sayılarının anlamları (1–22)'),
 pick('Wybierz liczbę z wykresu. Sprawdź nazwę arkanu i porównaj dwa przykłady interpretacji tej samej liczby w centrum i w punkcie serca.','Haritanızdaki sayıyı seçin. Her arkanın adını bulun ve aynı sayının merkezde ve kalp noktasında nasıl yorumlanabileceğini örneklerle karşılaştırın.'),
 grid+'</div><article class="reference"><h2>'+pick('Co zmienia położenie liczby 18?','18 sayısının konumu neyi değiştirir?')+'</h2><p>'+
 pick('W centrum Księżyc może przypominać o odróżnianiu faktów od domysłów. Jeśli zastanawiasz się nad zmianą pracy, wypisz warunki z oferty oddzielnie od swoich oczekiwań. Przy sercu zawęź pytanie do jednej rozmowy. Co dokładnie padło, a co dopowiadasz sobie po spotkaniu?','Merkezdeki Ay için bir iş teklifini düşünün. Yazılı koşulları bir sütuna, beklentilerinizi diğerine ekleyin. Kalp noktasındaki Ay için aynı ayrımı son konuşmanıza uygulayın. Karşınızdaki kişi tam olarak ne söyledi? Siz hangi anlamı eklediniz?')+
 '</p><p>'+pick('Nie każda liczba może wystąpić w każdym miejscu. Poniższe przykłady pokazują sposób zadawania pytań. Jeśli nie znasz swojej liczby, zacznij od wykresu.','Her sayı her konumda çıkmaz. Aşağıdaki örnekler, konuma göre nasıl soru sorabileceğinizi gösterir. Sayınızı bilmiyorsanız önce haritanızı hesaplayın.')+' <a href="'+paths[0]+'">'+nav[0]+' →</a></p><h2>'+pick('22 arkana i ich znaczenia','22 arkan ve anlamları')+'</h2><div class="arcList">'+cards+'</div><h2>'+pick('Czy 22 trzeba skrócić do 4?','22 sayısı 4’e indirgenir mi?')+'</h2><p>'+pick('Zostaw 22. W tej metodzie sumujemy cyfry dopiero po przekroczeniu 22. Dlatego 23 daje 5, a 22 pozostaje osobnym arkanem. W tym układzie 8 oznacza Sprawiedliwość, a 11 Siłę.','22 olduğu gibi kalır. Yalnızca 22’yi aşan sonuçların rakamlarını toplarız. Örneğin 23 sayısı 5 olur. Bu sıralamada 8 Adalet, 11 Güç ve 22 Deli kartıdır.')+'</p>');
 if(tail){
 const codes=english.filter(k=>k.startsWith('/karmic-tail/')).map(k=>k.split('/')[2]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
 page(tail,'Ogon karmiczny – kalkulator i znaczenie kodu','Oblicz trzy liczby z daty urodzenia lub sprawdź gotowy kod. Zobacz, gdzie zaczyna się ogon karmiczny i jak odczytać go we właściwym kierunku.',
 `<form id="tail" novalidate autocomplete="off"><label>Data urodzenia<input type="date" required></label><button disabled class="primary">Oblicz ogon karmiczny</button><button type="button" disabled id="demo">Pokaż przykład</button><p>Albo wpisz trzy liczby z wykresu.</p><label>Kod ogona<input type="text" maxlength="24" placeholder="15-20-5"></label><button disabled id="check" type="button">Sprawdź kod</button><button disabled type="reset">Wyczyść</button><p role="alert"></p><small>Data pozostaje na tym urządzeniu.</small></form></div>
 <section id="localResult" hidden></section><article><h2>Gdzie jest ogon karmiczny w matrycy losu?</h2>
 <p>Znajdź środek wykresu i przesuń wzrok pionowo w dół. Zapisz trzy kolejne punkty, zaczynając od najbliższego środka. Sam środek pomiń. Jeśli masz już wydruk, wystarczy wpisać te liczby ze spacjami lub myślnikami.</p>
 <h2>Jak obliczyć ogon karmiczny z daty 29 lipca 1994 roku?</h2>
 <ol><li>Dzień daje 2 + 9 = 11, miesiąc to 7, rok daje 1 + 9 + 9 + 4 = 23 → 5. Sumuj cyfry tylko wtedy, gdy wynik przekracza 22.</li><li>Podstawa to 11 + 7 + 5 = 23 → 5. Środek to 11 + 7 + 5 + 5 = 28 → 10.</li><li>Pierwszy punkt to środek plus podstawa, czyli 10 + 5 = 15. Drugi to 15 + 5 = 20. Na końcu przepisz podstawę. Kod to 15 → 20 → 5.</li></ol>
 <h2>Co oznacza kod 15-20-5?</h2><p>Wyobraź sobie, że zawsze zgadzasz się na dodatkową pracę. Przy 15 zapytaj, z czego trudno ci zrezygnować. Może zależy ci na uznaniu? Przy 20 wróć do ostatniej decyzji i sprawdź jej koszt. Przy 5 nazwij zasadę, która za nią stała, na przykład przekonanie, że zawsze trzeba pomagać. Jak zmieni się odpowiedź, jeśli najpierw sprawdzisz swój kalendarz?</p>
 <h2>Czy kod 5-20-15 to błąd?</h2><p>Na wykresie czytanym od dołu możesz zobaczyć właśnie taki zapis. Sprawdź, który punkt jest najbliżej centrum. Kalkulator zaznacza odwrotną kolejność. Sam kod nie potwierdza daty urodzenia ani istnienia długu karmicznego.</p>
 <h2>Sprawdź jeden z ${codes.length} kodów</h2><div id="codes" class="nextPages">${codes.map(c=>'<button type="button" disabled>'+c+'</button>').join(' ')}</div>
 <script type="application/json" id="prompts">${JSON.stringify(names.map((n,i)=>[n,copy[11][i]]))}</script>`,true);
 }
 return {url,label,links:'<nav class="nextPages">'+items.slice(3).map(([p,t])=>'<a href="'+p+'">'+t+' →</a>').join(' ')+'</nav>'};
}

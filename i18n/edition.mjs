import {matrixView} from './matrix-view.mjs';
const form=document.querySelector('#localForm'), result=document.querySelector('#localResult');
const text=JSON.parse(document.querySelector('#edition').textContent);
const [,,,,u,l,,,,,names,questions]=text;
const view=matrixView(text,form.dataset.guide);
const dates=[...form.querySelectorAll('input')];
const now=new Date(),today=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const error=form.querySelector('[role=alert]');
function reset(){
 result.replaceChildren();result.hidden=true;error.textContent='';
 dates.forEach(f=>f.removeAttribute('aria-invalid'));
}
function show(values,sample){
 const [a,b]=values;
 const heading=sample?u[9]:u[8];
 result.innerHTML='<h2 tabindex="-1">'+heading+'</h2><button type="button" class="print">'+u[5]+'</button>'+
 (b?view.pair(a,b,window.reduce):'<div class="matrixSplit">'+view.diagram(a)+'<div><h3>'+l[5]+' · '+a.p.E+' · '+names[a.p.E-1]+'</h3><p>'+questions[a.p.E-1]+'</p>'+view.personal(a)+'</div></div><div data-lines></div>'+view.lines(a))+'<p>'+text[9][0]+'</p>';
 if(!b && document.documentElement.lang==='ru'){
  const steps=document.createElement('details');
  const arc=n=>'<a href="'+form.dataset.guide+'#a'+n+'">'+n+' · '+names[n-1]+'</a>';
  steps.innerHTML='<summary>Как получились мои числа</summary><p>Кармический хвост сверху вниз</p><ol>'+
   a.tail.map(n=>'<li>'+arc(n)+'</li>').join('')+'</ol><p>Первое число хвоста служит началом линии любви. Последнее число — основание схемы. Его расчёт показан выше.</p>'+
   view.lineSteps(a)+'<p>Под сердцем — '+arc(a.p.Love)+'<br>На линии денег — '+arc(a.p.Money)+'</p><a href="/ru/kak-chitat/#razbor">Разобрать пример по шагам</a>';
  result.querySelector('[data-lines]').before(steps);
 }
 if(document.documentElement.lang==='fr'){
  const box=document.createElement('section');
  box.className='worked';
  box.innerHTML='<h3>'+(b?'Vos deux matrices et celle du couple':'Lire une position')+'</h3><label>Position <select id="positionFr"><option value="E">Centre</option><option value="Love">Cœur</option><option value="Money">Argent</option></select></label><div aria-live="polite"></div>';
  const select=box.querySelector('select');
  function explain(){
   const key=select.value;
   const n=b?window.reduce(a.p[key]+b.p[key]):a.p[key];
   const prompt=key==='E'?questions[n-1]:text[17][n][key==='Love'?0:1];
   const arc=v=>'<a href="'+form.dataset.guide+'#a'+v+'">'+v+' · '+names[v-1]+'</a>';
   box.querySelector('div').innerHTML=(b?'<p>A · '+arc(a.p[key])+'<br>B · '+arc(b.p[key])+'</p>':'')+
    '<p><strong>'+(b?'Couple · ':'')+select.selectedOptions[0].textContent+'</strong> · '+arc(n)+'</p><p>'+prompt+'</p>';
  }
  select.onchange=explain;
  explain();
  if(b)result.querySelector('table').before(box);
  else result.querySelector('[data-lines]').before(box);
 }
 if(!b && document.documentElement.lang==='de'){
  const other=window.chart(dates[0].value,{rule:'subtract',today});
  const steps=document.createElement('details');
  const labels={A:u[13],B:u[14],C:l[6],D:l[7],E:l[5]};
  const keys=Object.keys(labels);
  const first=keys.find(k=>a.p[k]!==other.p[k]);
  const rows=keys.map(k=>'<tr><th scope="row">'+labels[k]+'</th><td>'+a.p[k]+'</td><td>'+other.p[k]+'</td></tr>').join('');
  steps.innerHTML='<summary>Rechenwege vergleichen</summary><p>Bei Zahlen über 22 addiert dieser Rechner die Ziffern. Die Vergleichsspalte zieht stattdessen so oft 22 ab, bis der Wert zwischen 1 und 22 liegt.</p>'+
   '<table class="sums"><thead><tr><th>Position</th><th>Quersumme</th><th>22 abziehen</th></tr></thead><tbody>'+rows+'</tbody></table><p>'+
   (first?'Erster Unterschied bei „'+labels[first]+'“. Aus '+a.trace[first].total+' wird hier '+a.p[first]+', beim Abziehen ergibt sich '+other.p[first]+'.':'Bei diesen fünf Positionen stimmen beide Rechenwege überein.')+
   '</p><a href="/de/lesen/#linien">Liebeslinie und Geldlinie vergleichen</a>';
  result.querySelector('[data-lines]').before(steps);
 }
 if(!b && document.documentElement.lang==='it'){
  const steps=document.createElement('details');
  steps.innerHTML='<summary>Verifica le somme delle linee</summary><p>Parti dal centro. Per l’amore aggiungi la base, per il denaro aggiungi il valore dell’anno. Somma i due risultati per trovare il punto di equilibrio.</p>'+view.lineSteps(a)+'<a href="/it/come-leggere/#linee">Come interpretare i numeri ripetuti</a>';
  result.querySelector('[data-lines]').before(steps);
 }
 if(!b && document.documentElement.lang==='tr'){
  const nav=document.createElement('nav');
  nav.className='nextPages';
  nav.setAttribute('aria-label','Matrisinizdeki sayıların anlamları');
  for(const [key,label] of [['E','Merkez'],['Love','Kalp'],['Money','Para']]){
   const link=document.createElement('a');
   link.href=form.dataset.guide+'#a'+a.p[key];
   link.textContent=label+' · '+a.p[key]+' · '+names[a.p[key]-1];
   nav.append(link);
  }
  const guide=document.createElement('a');
  guide.href='/tr/nasil-okunur/#konum';
  guide.textContent='Konuma göre yorumlama';
  nav.append(guide);
  result.querySelector('[data-lines]').before(nav);
 }
 if(!b && document.documentElement.lang==='pl'){
  const nav=document.createElement('nav');
  nav.className='nextPages';
  nav.setAttribute('aria-label','Znaczenie liczb w twojej matrycy');
  for(const [key,label] of [['E','Środek'],['Love','Serce'],['Money','Finanse']]){
   const link=document.createElement('a');
   link.href=form.dataset.guide+'#a'+a.p[key];
   link.textContent=label+' · '+a.p[key]+' · '+names[a.p[key]-1];
   nav.append(link);
  }
  const tail=document.createElement('a');
  tail.href='/pl/ogon-karmiczny/';
  tail.textContent='Sprawdź ogon karmiczny · '+a.tail.join('-');
  nav.append(tail);
  result.querySelector('[data-lines]').before(nav);
 }
 if(!b)window.mountChartPaths(result.querySelector('[data-lines]'),a,l);
 result.querySelector('.print').onclick=()=>window.print();
 result.hidden=false;
 result.querySelector('h2').focus();
}
dates.forEach(f=>{f.max=today;f.min='0001-01-01'});
form.oninput=reset;form.onreset=reset;
form.onsubmit=e=>{
 e.preventDefault();reset();const values=[];
 for(const f of dates){
  try{values.push(window.chart(f.value,{today}))}
  catch{error.textContent=u[6];f.setAttribute('aria-invalid','true');f.focus();return}
 }
 show(values,false);window.momComplete?.(form,values.length===2?'compatibility_complete':'personal_complete');
};
form.querySelector('[data-demo]').onclick=()=>{
 form.reset();
 const examples=['1994-07-29','2000-02-29'];
 dates.forEach((f,i)=>f.value=examples[i]);
 show(dates.map(f=>window.chart(f.value)),true);
};
form.querySelectorAll('button').forEach(b=>b.disabled=false);
function openArcana(){
 const el=document.getElementById(location.hash.slice(1));
 if(el?.matches('details')){el.open=true;el.scrollIntoView({block:'center'})}
}
addEventListener('hashchange',openArcana);openArcana();

const practice=document.getElementById('yorum');
if(practice){
 const field=id=>practice.querySelector('#'+id);
 const number=field('sayiSec'),position=field('konumSec'),link=field('konumLink');
 for(let n=1;n<=22;n++)number.add(new Option(n+' · '+names[n-1],String(n)));
 number.value='10';
 function update(){
  const n=Number(number.value),key=position.value;
  const unavailable=(key==='E'&&[1,2,15,17,19,21].includes(n))||(['Love','Money'].includes(key)&&n<3);
  const prompt=key==='E'||key==='A'?questions[n-1]:text[17][n]?.[key==='Love'?0:1];
  field('konumBaslik').textContent=position.selectedOptions[0].textContent+' · '+n+' · '+names[n-1]+' · '+text[14][n-1];
  field('konumSoru').textContent=unavailable?'Bu hesaplama yönteminde seçtiğiniz konumda bu sayı çıkmaz. Dairenin yerini kontrol edin veya Gün seçeneğini deneyin.':
   (key==='A'?'Bir işe nasıl başladığınızı düşünün. ':key==='E'?'Günlük hayatınızdan bir örnek seçin. ':'')+prompt;
  link.href=form.dataset.guide+'#a'+n;
  link.textContent=n+' · '+names[n-1]+' için örnekleri inceleyin';
 }
 number.onchange=position.onchange=update;
 update();practice.hidden=false;
}

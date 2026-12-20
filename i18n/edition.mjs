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
 show(values,false);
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

import {parseDate,formatDateInput,equation,title} from './pt-results.mjs';
const form=document.querySelector('.loveBox form');
const field=form.querySelector('input');
const line=document.querySelector('#line');
const error=document.querySelector('#error');
const controls=document.querySelector('#mapControls');
const mine=document.querySelector('#mine');
let personalChart;
function drawLine(c,label){
  const map=document.querySelector('#trajeto');
  map.querySelectorAll('[data-pos]').forEach(el=>el.textContent=c.p[el.dataset.pos]);
  map.querySelector('#mapLabel').textContent=label;
  const [start,heart,end]=c.love;
  map.querySelector('#mapText').textContent=`Centro ${c.p.E}. Siga a diagonal do início (${start}) até o coração (${heart}) e o encontro (${end}).`;
  controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===label)));
}
function firstExample(){drawLine(window.chart('1994-07-29'),'29/07/1994')}
for(const button of controls.querySelectorAll('[data-date]')){
  button.onclick=()=>drawLine(window.chart(button.dataset.date),button.textContent);
}
function restoreLine(){
  if(personalChart)drawLine(personalChart,mine.textContent);
  else firstExample();
}
mine.onclick=restoreLine;
document.querySelector('#seeMap').onclick=restoreLine;
firstExample();
controls.hidden=false;
function clear(){
  if(personalChart){personalChart=null;mine.hidden=true;firstExample()}
  error.textContent='';
  field.removeAttribute('aria-invalid');
  line.hidden=true;
  line.querySelector('ol').replaceChildren();
  document.querySelector('#math').textContent='';
}
function display(iso,sample=false){
  const c=window.chart(iso);
  if(!sample){personalChart=c;mine.hidden=false}
  restoreLine();
  const heading=line.querySelector('h2');
  heading.textContent=sample?'Exemplo de 29/07/1994':'Sua linha do amor';
  const list=line.querySelector('ol');
  c.love.forEach((n,i)=>{
    const item=document.createElement('li');
    const link=document.createElement('a');
    link.href='#amor-'+n;
    link.textContent=title(n);
    link.onclick=()=>{document.getElementById('amor-'+n).open=true};
    item.append(['Início','Coração','Encontro'][i],link);
    list.append(item);
  });
  document.querySelector('#math').textContent=['Início da linha do amor','Início da linha do dinheiro','Encontro','Coração'].map((label,i)=>label+' · '+equation(c,['D2','C2','X','Love'][i])).join('\n');
  line.hidden=false;
  heading.focus();
}
form.onreset=clear;
field.oninput=clear;
form.onsubmit=e=>{
  e.preventDefault();
  clear();
  const now=new Date();
  const today=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  let iso;
  try {iso=parseDate(formatDateInput(field.value),today)}
  catch(err){error.textContent=err.message;field.setAttribute('aria-invalid','true');field.focus();return}
  display(iso);
};
document.querySelector('#demo').onclick=()=>{form.reset();display('1994-07-29',true)};
form.hidden=false;

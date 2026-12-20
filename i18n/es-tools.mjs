import {practiceDates,symbols,points,contexts,workbook,formatDateInput,parseDate,personal,comparison,title,equation} from './es-results.mjs';


// core.js is the same classic script used by the English calculators.
const math=window;
function chartArtwork(p,k){
 const pos=math.layout(),ring='AFBGCHDI'
 let svg=''
 for(let l of ['ABCDA','FGHIF','AC','BD','FH','GI'])svg+='<polyline points="'+[...l].map(x=>pos[x].join(',')).join(' ')+'" stroke="#a29acb" stroke-width="2.5" fill="none"/>'
 svg+='<path d="M500 500V900" stroke="var(--hot)" stroke-width="6"/>'
 for(let id of [...ring,'E','D1','D2']){
 let [x,y]=pos[id],active=k===id,tail=['D','D1','D2'].includes(id),main='ABCDE'.includes(id),r=id==='E'?72:tail?46:main?56:48
 // Space the three tail labels evenly in the interactive diagram.
 if(id==='D1')y=790
 if(id==='D2')y=680
 let color=active||tail?'var(--hot)':'var(--accent)'
 svg+='<g data-id="'+id+'" transform="translate('+x+' '+y+')">'+(active?'<circle r="'+(r+7)+'" stroke="'+color+'" fill="none" stroke-width="3"/>':'')+'<circle r="'+r+'" fill="'+(active||main&&!tail?color:'var(--paper)')+'" stroke="'+color+'" stroke-width="3"/><text text-anchor="middle" dy=".34em" font-size="'+(id==='E'?70:main&&!tail?53:46)+'" fill="'+(active||main&&!tail?'var(--bg)':color)+'">'+p[id]+'</text></g>'
 }
 return svg
}


async function download(model,name,sample,status){
 if(status.getAttribute('aria-busy')==='true')return;
 status.setAttribute('aria-busy','true');
 status.textContent='Preparando el PDF…';
 try {
  const {pdf}=await import('./pt-pdf.mjs');
  if(!status.isConnected)return;
  if(!model)model=workbook(math);
  const file=new Blob([pdf(model,sample,'es')],{type:'application/pdf'});
  const url=URL.createObjectURL(file);
  const link=document.createElement('a');
  link.href=url;
  link.download=name+'.pdf';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  status.textContent='PDF listo. Revisa las descargas de tu navegador.';
 } catch {
  status.textContent='No se pudo generar el PDF. Inténtalo de nuevo o imprime la página.';
 } finally {status.removeAttribute('aria-busy')}
}
function draw(root,c){
 const svg=root.querySelector('svg'),note=root.querySelector('[data-note]');
 const controls=root.querySelector('[data-controls]');
 controls.innerHTML=Object.entries(points).map(([id,label])=>'<button type="button" data-point="'+id+'">'+label+' · '+c.p[id]+'</button>').join('');
 function select(id){
  const n=c.p[id];
  svg.innerHTML=chartArtwork(c.p,id);
  for(const b of controls.children)b.setAttribute('aria-pressed',String(b.dataset.point===id));
  note.innerHTML='<h3>'+points[id]+' · '+title(n)+'</h3><p>'+contexts[id]+' '+symbols[n][2]+'</p><p>Cálculo: '+equation(c,id)+'</p><p><a href="/es/arcanos/#a'+n+'">Comparar el centro y el corazón · '+n+'</a></p>';
 }
 controls.onclick=e=>{if(e.target.dataset.point)select(e.target.dataset.point)};
 svg.onclick=e=>{const node=e.target.closest('[data-id]');if(node){select(node.dataset.id);controls.querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
 select('E');
}
function mount(root){
 const mode=root.dataset.ptTool;
 if(mode==='guide'){
  root.querySelector('button').disabled=false;
  root.querySelector('button').onclick=()=>download(null,'guia-matriz-del-destino',false,root.querySelector('p'));
  return;
 }
 const pairMode=mode==='pair';
 const labels=pairMode?['Fecha de nacimiento de A','Fecha de nacimiento de B']:['Tu fecha de nacimiento'];
 const form=root.querySelector('form'),fields=[...form.querySelectorAll('input')],error=root.querySelector('[role=alert]'),result=root.querySelector('[data-result]');
 function clear(){
  error.textContent='';
  fields.forEach(field=>field.removeAttribute('aria-invalid'));
  result.hidden=true;
  result.replaceChildren();
 }
 for(const btn of form.querySelectorAll("button"))btn.disabled=false;
 form.onreset=()=>{clear();fields[0].focus()};
 form.oninput=e=>{
  clear();
  const field=e.target;
  if(e.inputType?.startsWith('delete')||field.selectionStart!==field.value.length)return;
  field.value=formatDateInput(field.value);
 };
 function show(charts,sample){
  const [a,b]=charts;
  const pages=pairMode?comparison(a,b,math):personal(a,math);
  result.hidden=false;
  result.innerHTML='<h2 tabindex="-1">'+(sample?'Ejemplo · '+(pairMode?'09/07/1992 y 14/05/1990':'09/07/1992'):pairMode?'Matriz de la pareja':'Tu matriz del destino')+'</h2>'+
   (pairMode?'':'<div class="ptChart"><svg viewBox="0 0 1000 1000" aria-hidden="true"></svg><div><div data-controls></div><div aria-live="polite" data-note></div></div></div>')+
   '<button type="button" class="primary" data-pdf>Descargar PDF '+(sample?'de ejemplo':'de la lectura')+'</button><p role="status">'+pages.length+' páginas · Generado en este dispositivo</p>'+
   (pairMode?'<p><a href="#sumas">Comprobar las ocho sumas del ejemplo</a></p>':'<p><a href="#recorrido">Ubicar los puntos del ejemplo</a> · <a href="/es/como-leer/#mi-numero">Cómo leer mi matriz</a> · <a href="/es/como-leer/#linea-del-dinero">Leer mi línea del dinero</a> · <a href="/es/como-leer/#linea-del-amor">Leer mi línea del amor</a> · <a href="/es/como-leer/#arcano-'+a.p.Love+'">Mi arcano del amor · '+a.p.Love+'</a></p>')+
   pages.map(([heading,sub,rows],i)=>'<details '+(!i?'open':'')+'><summary>'+heading+'</summary><p>'+sub+'</p>'+rows.map(([label,body])=>'<p><strong>'+label+'</strong><br>'+body+'</p>').join('')+'</details>').join('')+
   '<p>La numerología es una práctica simbólica. No predice el futuro ni determina el rumbo de una relación.</p>';
  if(!pairMode){
   draw(result,a);
   const shortcuts=document.createElement('p');
   shortcuts.innerHTML=[['Centro',a.p.E],['Corazón',a.p.Love],['Dinero',a.p.Money]].map(([label,n])=>
    '<a href="/es/como-leer/#arcano-'+n+'">'+label+' · '+title(n)+'</a>').join(' · ');
   result.querySelector('[data-pdf]').before(shortcuts);
   if(window.mountChartPaths){
    const walk=document.createElement('section');
    result.querySelector('details').before(walk);
    window.mountChartPaths(walk,a);
   }
  }
  result.querySelector('[data-pdf]').onclick=()=>download(pages,(pairMode?'compatibilidad':'matriz-del-destino')+(sample?'-ejemplo':''),sample,result.querySelector('[role=status]'));
  result.querySelector('h2').focus();
 }
 form.onsubmit=e=>{
  e.preventDefault();clear();
  const today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  const charts=[];
  for(const [i,field] of fields.entries()){
   try {
    field.value=formatDateInput(field.value);
    charts.push(math.chart(parseDate(field.value,today),{today}));
   }
   catch(err){
    error.textContent=labels[i]+': '+(err instanceof RangeError?'Revisa la fecha.':err.message);
    field.setAttribute('aria-invalid','true');field.focus();return;
   }
  }
  show(charts,false);window.momComplete?.(form,pairMode?'compatibility_complete':'personal_complete');
 };
 form.querySelector('[data-demo]').onclick=()=>{
  form.reset();show(['1992-07-09','1990-05-14'].slice(0,fields.length).map(d=>math.chart(d)),true);
 };
}
document.querySelectorAll('[data-pt-tool]').forEach(mount);

if(document.getElementById('zonas')){
const el=id=>document.getElementById(id),demo=math.chart('1992-07-09');
const pts={A:[38,184,'Día'],B:[180,38,'Mes'],C:[322,184,'Año'],D:[180,358,'Base'],E:[180,184,'Centro'],D2:[180,282,'Cola 1'],D1:[180,320,'Cola 2'],C2:[278,184,'Entrada'],Love:[204.5,257.5,'Amor'],Money:[253.5,208.5,'Dinero'],X:[229,233,'Equilibrio']}
function draw(p,ids='E'){
return '<svg role="img" aria-label="'+(p.E?"Matriz del 9 de julio de 1992. Centro 11, día 9, mes 7, año 21 y base 10.":"Matriz en blanco para el ejercicio") +'" viewBox="0 0 360 405" style="max-height:405px"><path fill="none" stroke="#8886b8" stroke-width="2" d="M38 184L180 38 322 184 180 358Z M38 184H322 M180 38V358 M180 282L278 184"/>'+Object.entries(pts).map(([k,[x,y,label]])=>'<g transform="translate('+x+' '+y+')"><title>'+label+' '+(p[k]||'')+'</title><circle r="15" fill="'+(ids.split(' ').includes(k)?'#ffd3a0':'#bdc4ff')+'"/><text text-anchor="middle" fill="#101128" y="5" font-size="15">'+(p[k]||'')+'</text></g>').join('')+'<g fill="#fff" font-size="12" text-anchor="middle"><text x="180" y="14">Mes</text><text x="38" y="156">Día</text><text x="322" y="156">Año</text><text x="180" y="390">Base</text><text x="144" y="157">Centro</text><text x="249" y="155">Dinero</text><text x="274" y="277">Amor</text><text x="312" y="238">Equilibrio</text></g></svg>'}
el('blank').innerHTML=draw({},'')
const zones=['Centro · 11. Observa cómo administras tu energía.','Cola · 21 → 4 → 10. Lee desde el centro hacia la base.','Amor · 21 → 11 → 8. El segundo 11 está en la línea del amor.','Dinero · 5 → 13 → 8. Las dos líneas llegan al 8.']
const choices=document.querySelectorAll('#zonas button');
choices.forEach((button,i)=>{
 button.onclick=()=>{
  el('ejemplo').innerHTML=draw(demo.p,button.dataset.ids);
  el('zona').textContent=zones[i];
  choices.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
 };
});
document.querySelector('#zonas button').click()
}
document.querySelector('#printGuide')?.addEventListener('click',()=>window.print());

function openArcana(){
 const id=location.hash.slice(1);
 if(!/^arcano-([1-9]|1[0-9]|2[0-2])$/.test(id))return;
 const entry=document.getElementById(id);
 if(entry){entry.open=true;entry.scrollIntoView({block:'center'})}
}
window.addEventListener('hashchange',openArcana);
openArcana();

const practice=document.querySelector('#practica');
if(practice){
 const field=id=>practice.querySelector('#'+id);
 const number=field('numero'),position=field('posicion');
 const questions={
  E:'Piensa en una costumbre de tu día a día.',
  Love:'Piensa en la última conversación que tuviste con alguien cercano.',
  Money:'Toma como referencia un gasto de la última quincena.',
  A:'Recuerda cómo empezaste una tarea nueva.'
 };
 for(let n=1;n<=22;n++)number.add(new Option(title(n),String(n)));
 number.value='11';
 function update(){
  const n=Number(number.value),key=position.value,date=practiceDates[key][n];
  const label=position.selectedOptions[0].textContent;
  field('lectura').textContent=label+' · '+title(n)+' · '+symbols[n][1];
  field('consulta').href='#arcano-'+n;
  field('consulta').textContent='Consultar '+title(n);
  if(!date){
   field('cuenta').textContent='Con esta fórmula, el '+n+' no aparece en esa posición de una matriz personal. Revisa la etiqueta del punto o elige Día para ver un ejemplo.';
   field('pregunta').textContent='';
   return;
  }
  const c=math.chart(date);
  const line=key==='Love'?c.love:key==='Money'?c.money:null;
  field('cuenta').textContent='Ejemplo del '+date.split('-').reverse().join('/')+'. '+(line?'Línea '+line.join(' → ')+'. ':'')+label+' · '+equation(c,key)+'.';
  field('pregunta').textContent=questions[key]+' '+symbols[n][2];
 }
 position.onchange=number.onchange=update;
 update();
 practice.hidden=false;
}

import {symbols,points,contexts} from './pt-symbols.mjs';
import {formatDateInput,parseDate,personal,comparison,title,equation} from './pt-results.mjs';
import {pdf,workbook} from './pt-pdf.mjs';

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


function download(model,name,sample,status){
 try {
  const file=new Blob([pdf(model,sample)],{type:'application/pdf'});
  const url=URL.createObjectURL(file);
  const link=document.createElement('a');
  link.href=url;
  link.download=name+'.pdf';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  status.textContent='PDF pronto. Confira os downloads ou a prévia do navegador.';
 } catch {
  status.textContent='Não foi possível gerar o PDF. Tente novamente ou use a opção de impressão do navegador.';
 }
}
function draw(root,c){
 const svg=root.querySelector('svg'),note=root.querySelector('[data-note]');
 const controls=root.querySelector('[data-controls]');
 controls.innerHTML=Object.entries(points).map(([id,label])=>'<button type="button" data-point="'+id+'">'+label+' · '+c.p[id]+'</button>').join('');
 function select(id){
  const n=c.p[id];
  svg.innerHTML=chartArtwork(c.p,id);
  for(const b of controls.children)b.setAttribute('aria-pressed',String(b.dataset.point===id));
  note.innerHTML='<h3>'+points[id]+' · '+title(n)+'</h3><p>'+contexts[id]+' '+symbols[n][2]+'</p><p>Cálculo: '+equation(c,id)+'</p>';
 }
 controls.onclick=e=>{if(e.target.dataset.point)select(e.target.dataset.point)};
 svg.onclick=e=>{const node=e.target.closest('[data-id]');if(node){select(node.dataset.id);controls.querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
 select('E');
}
function mount(root){
 const mode=root.dataset.ptTool;
 if(mode==='guide'){
  root.innerHTML='<button class="primary" type="button">Baixar o caderno de exercícios (PDF)</button><p role="status"></p>';
  root.querySelector('button').onclick=()=>download(workbook(math),'guia-matriz-do-destino',false,root.querySelector('p'));
  return;
 }
 const pairMode=mode==='pair';
 const labels=pairMode?['Data de nascimento da pessoa 1','Data de nascimento da pessoa 2']:['Sua data de nascimento'];
 root.innerHTML='<form novalidate autocomplete="off" aria-label="'+(pairMode?'Compatibilidade':'Matriz do Destino')+'">'+
 labels.map((label,i)=>'<label>'+label+'<input type="text" maxlength="32" inputmode="numeric" placeholder="DD/MM/AAAA" required aria-describedby="ptHint ptError"></label>').join('')+
 '<p id="ptHint">Digite dia, mês e ano (DD/MM/AAAA). As datas ficam neste dispositivo.</p><p id="ptError" role="alert"></p>'+
 '<button class="primary" type="submit">'+(pairMode?'Calcular compatibilidade':'Calcular minha matriz')+'</button> <button type="button" data-demo>Ver exemplo</button> <button type="reset">Limpar</button></form><section hidden data-result></section>';
 const form=root.querySelector('form'),fields=[...form.querySelectorAll('input')],error=root.querySelector('[role=alert]'),result=root.querySelector('[data-result]');
 function clear(){
  error.textContent='';
  fields.forEach(field=>field.removeAttribute('aria-invalid'));
  result.hidden=true;
  result.replaceChildren();
 }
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
  result.innerHTML='<h2 tabindex="-1">'+(sample?'Exemplo · '+(pairMode?'29/07/1994 e 29/02/2000':'29/07/1994'):pairMode?'Compatibilidade de vocês':'Sua Matriz do Destino')+'</h2>'+
   (pairMode?'':'<div class="ptChart"><svg viewBox="0 0 1000 1000" aria-hidden="true"></svg><div><div data-controls></div><div aria-live="polite" data-note></div></div></div>')+
   '<button type="button" class="primary" data-pdf>Baixar PDF '+(sample?'de exemplo':'da leitura')+'</button><p role="status">'+pages.length+' páginas · Gerado neste dispositivo</p>'+
   pages.map(([heading,sub,rows],i)=>'<details '+(!i?'open':'')+'><summary>'+heading+'</summary><p>'+sub+'</p>'+rows.map(([label,body])=>'<p><strong>'+label+'</strong><br>'+body+'</p>').join('')+'</details>').join('')+
   '<p>Use a numerologia para reflexão pessoal. A leitura não prevê o futuro nem determina o rumo de uma relação.</p>';
  if(!pairMode)draw(result,a);
  result.querySelector('[data-pdf]').onclick=()=>download(pages,(pairMode?'compatibilidade':'matriz-do-destino')+(sample?'-exemplo':''),sample,result.querySelector('[role=status]'));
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
    error.textContent=labels[i]+': '+(err instanceof RangeError?'Confira a data informada.':err.message);
    field.setAttribute('aria-invalid','true');field.focus();return;
   }
  }
  show(charts,false);
 };
 form.querySelector('[data-demo]').onclick=()=>{
  form.reset();show(['1994-07-29','2000-02-29'].slice(0,fields.length).map(d=>math.chart(d)),true);
 };
}
document.querySelectorAll('[data-pt-tool]').forEach(mount);

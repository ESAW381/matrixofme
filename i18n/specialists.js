(()=>{
 const form=document.querySelector('#tail');
 if(!form){
  const open=()=>{
   const card=document.getElementById(location.hash.slice(1));
   if(card?.matches('details')){
    card.open=true;
    card.querySelector('summary').focus({preventScroll:true});
    card.scrollIntoView({block:'start'});
   }
  };
  addEventListener('hashchange',open);
  document.querySelector('#numbers').onclick=e=>{if(e.target.hash===location.hash)open()};
  open();return;
 }
 const [date,code]=form.querySelectorAll('input');
 const output=document.querySelector('#localResult'),error=form.querySelector('[role=alert]');
 const buttons=[...document.querySelectorAll('#codes button')];
 const catalog=buttons.map(b=>b.textContent);
 const {prompts,url,invalidDate,demo,messages:t}=JSON.parse(document.querySelector('#prompts').textContent);
 const now=new Date();
 date.max=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 date.min='0001-01-01';
 function clear(){
  output.hidden=true;output.replaceChildren();error.textContent='';
  for(const input of [date,code])input.removeAttribute('aria-invalid');
 }
 function invalid(input,message){input.setAttribute('aria-invalid','true');error.textContent=message;input.focus()}
 function show(values,explanation){
  const steps=[t.one,t.two,t.three];
  output.innerHTML='<h2 tabindex="-1">'+t.name+' · '+values.join(' → ')+'</h2><p>'+explanation+'</p><ol>'+
   values.map((n,i)=>'<li><strong>'+steps[i]+'</strong> <a href="'+url+'#a'+n+'">'+n+' · '+prompts[n-1][0]+'</a><p>'+prompts[n-1][1]+'</p></li>').join('')+'</ol><p>'+t.disclaimer+'</p>';
  const check=document.querySelector('#checks').content.querySelector('[data-code="'+values.join('-')+'"]').cloneNode(true);
  if(document.documentElement.lang==='pl'){
   const [first,middle,base]=values;
   const examples=catalog.filter(item=>item.startsWith(first+'-')&&item!==values.join('-'));
   const alternative=examples.find(item=>item.split('-')[1]===String(middle))||examples[0];
   if(alternative){
    const line=document.createElement('p');
    line.textContent='Podobny kod: '+alternative+'. '+(alternative.split('-')[1]===String(middle)?
      'Pierwsze dwie liczby są takie same. Sprawdź podstawę wykresu. W wybranym kodzie to '+base+'.':
      'Oba kody zaczynają się od '+first+'. Porównaj drugi punkt. W wybranym kodzie to '+middle+'.');

    output.querySelector('ol').before(line);
   }
  }
  if(document.documentElement.lang==='pl' && ['9-9-18','18-9-9'].includes(values.join('-'))){
   const compare=document.createElement('a');
   compare.href='#kolejnosc';
   compare.textContent='Porównaj 9-9-18 i 18-9-9. Oba kody są poprawne.';
   check.append(document.createElement('br'),compare);
  }
  check.hidden=false;
  output.querySelector('ol').before(check);
  const link=document.querySelector('article a[href$="/'+values.join('-')+'/"]');
  if(link)output.append(link.parentElement.cloneNode(true));
  output.hidden=false;output.querySelector('h2').focus();
 }
 function calculate(){
  clear();let c;
  try{c=window.chart(date.value,{today:date.max})}catch{return invalid(date,invalidDate)}
  const {A,B,C,D,E,D2,D1}=c.p;
  show(c.tail,`${t.values} ${A}, ${B}, ${C}. ${t.base} · ${A} + ${B} + ${C} → ${D}. ${t.center} · ${A} + ${B} + ${C} + ${D} → ${E}.</p><p>${t.first} · ${E} + ${D} → ${D2}. ${t.second} · ${D2} + ${D} → ${D1}. ${t.last} · ${D}.`);
 }
 function check(){
  clear();let match;
  try{match=window.lookup(code.value,catalog)}catch{return invalid(code,t.input)}
  const key=match.matched?match.key:match.alternative;
  if(!key)return invalid(code,t.missing);
  show(key.split('-').map(Number),match.matched?t.ok:t.reverse);
 }
 form.oninput=e=>{clear();(e.target===code?date:code).value=''};
 form.onreset=clear;
 function submit(useCode){
  if(useCode)check();else calculate();
  if(!output.hidden)window.momComplete?.(form,'karmic_tail_complete');
 }
 form.onsubmit=e=>{e.preventDefault();submit(code.value.trim()&&!date.value)};
 form.querySelector('#demo').onclick=()=>{form.reset();date.value=demo;calculate()};
 form.querySelector('#check').onclick=()=>submit(true);
 buttons.forEach(b=>b.onclick=()=>{form.reset();code.value=b.textContent;check()});
 for(const button of [...buttons,...form.querySelectorAll('button')])button.disabled=false;
})();

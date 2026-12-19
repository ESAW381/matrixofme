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
 const prompts=JSON.parse(document.querySelector('#prompts').textContent);
 const now=new Date();
 date.max=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 date.min='0001-01-01';
 function clear(){
  output.hidden=true;output.replaceChildren();error.textContent='';
  for(const input of [date,code])input.removeAttribute('aria-invalid');
 }
 function invalid(input,message){input.setAttribute('aria-invalid','true');error.textContent=message;input.focus()}
 function show(values,explanation){
  const steps=['Co zauważasz?','Co warto sprawdzić?','Jaki krok wybierasz?'];
  output.innerHTML='<h2 tabindex="-1">Ogon karmiczny · '+values.join(' → ')+'</h2><p>'+explanation+'</p><ol>'+
   values.map((n,i)=>'<li><strong>'+steps[i]+'</strong> <a href="/pl/znaczenie-liczb/#a'+n+'">'+n+' · '+prompts[n-1][0]+'</a><p>'+prompts[n-1][1]+'</p></li>').join('')+'</ol><p>To pytania do refleksji. Liczby nie określają przyszłości.</p>';
  output.hidden=false;output.querySelector('h2').focus();
 }
 function calculate(){
  clear();let c;
  try{c=window.chart(date.value,{today:date.max})}catch{return invalid(date,'Wpisz prawidłową datę urodzenia, nie późniejszą niż dzisiaj.')}
  const {A,B,C,D,E,D2,D1}=c.p;
  show(c.tail,`Dzień, miesiąc i rok dają ${A}, ${B}, ${C}. Podstawa · ${A} + ${B} + ${C} → ${D}. Środek · ${A} + ${B} + ${C} + ${D} → ${E}.</p><p>Pierwszy punkt · ${E} + ${D} → ${D2}. Drugi · ${D2} + ${D} → ${D1}. Ostatni · ${D}.`);
 }
 function check(){
  clear();let match;
  try{match=window.lookup(code.value,catalog)}catch{return invalid(code,'Wpisz trzy liczby od 1 do 22, np. 15-20-5.')}
  const key=match.matched?match.key:match.alternative;
  if(!key)return invalid(code,'Brak takiego kodu w katalogu. Sprawdź trzy punkty pod środkiem lub użyj daty urodzenia.');
  show(key.split('-').map(Number),match.matched?'Kod występuje w katalogu. Czytaj od środka w dół.':'Odwrócona kolejność. Pokazujemy kod od punktu najbliżej środka do podstawy. Sprawdź kierunek na wykresie.');
 }
 form.oninput=e=>{clear();(e.target===code?date:code).value=''};
 form.onreset=clear;
 form.onsubmit=e=>{e.preventDefault();if(code.value.trim()&&!date.value)check();else calculate()};
 form.querySelector('#demo').onclick=()=>{form.reset();date.value='1994-07-29';calculate()};
 form.querySelector('#check').onclick=check;
 buttons.forEach(b=>b.onclick=()=>{form.reset();code.value=b.textContent;check()});
 for(const button of [...buttons,...form.querySelectorAll('button')])button.disabled=false;
})();

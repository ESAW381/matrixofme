function ageMap(c){
 const markers=milestones(c)
 return markers.flatMap((start,i)=>{
  const end=markers[(i+1)%16],mid=reduce(start+end,c.rule)
  return [start,reduce(start+mid,c.rule),mid,reduce(mid+end,c.rule)]
 })
}
function birthday(y,m,d){
 const leap=y%4===0&&(y%100!==0||y%400===0)
 if(m===2&&d===29&&!leap)d=28
 const dt=new Date(0)
 dt.setUTCFullYear(y,m-1,d)
 return dt
}
function ageNow(y,m,d,now){
 const year=now.getFullYear()
 return year-y-Number(Date.UTC(year,now.getMonth(),now.getDate())<birthday(year,m,d).getTime())
}
function yearlyApp(){
 const form=document.querySelector('form'),result=$('yearResult')
 const fmt=dt=>dt.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})
 const clear=()=>{result.hidden=true;$('yearRead').textContent='';$('yearTiles').textContent='';$('yearBands').textContent='';$('err').textContent='';$('ageSlider').value=0;$('yearLabel').textContent='';result.onclick=null;$('ageSlider').oninput=null}
 function draw(date,target,demo){
  const c=chart(date),map=ageMap(c),[y,m,d]=date.split('-').map(Number),today=ageNow(y,m,d,new Date())
  let age=target===''?today:target-y
  if(age<0||age>79){$('err').textContent='Choose a birthday year from '+y+' through '+(y+79)+' (ages 0–79).';$('target').focus();return}
  const num=a=>map[Math.floor(a*4/5)]
  const sum=(a,b)=>a+' + '+b+' = '+(a+b)+(a+b>22?' → '+reduce(a+b,c.rule):'')
  const bands=$('yearBands'),tiles=$('yearTiles')
  bands.innerHTML=Array.from({length:8},(_,i)=>'<button type="button" data-go="'+i*10+'">'+i*10+'–'+(i*10+9)+'</button>').join('')
  function pick(a){
   const base=Math.floor(a/10)*10,index=Math.floor(a*4/5),n=num(a),sym=entries[n-1]
   const start=birthday(y+a,m,d),end=birthday(y+a+1,m,d)
   end.setUTCDate(end.getUTCDate()-1)
   const j=base*4/5,L=map[j],R=map[(j+8)%64]
   const offset=index-j
   let math='<p>Age '+base+' starts at '+L+'. The next decade marker is '+R+(base===70?' as the ring returns to the day point':'')+'.</p>'
   if(offset)math+='<p>Age '+(base+5)+' · '+sum(L,R)+'</p>'
   if(offset%4){
    const k=j+(offset>4?4:0)
    math+='<p>Marker '+(k+2)*1.25+' · '+sum(map[k],map[(k+4)%64])+'</p>'
   }
   if(offset%2)math+='<p>Marker '+index*1.25+' · '+sum(map[index-1],map[(index+1)%64])+'</p>'
   math+='<p>At age '+a+', the last marker reached is '+index*1.25+'. Its value is '+n+'.</p>'
   $('yearRead').innerHTML=`<small>${demo?'Example · ':''}Age ${a} · ${y+a}${today===a?' · Current age':''}</small><h2>${n} · ${sym[0]}</h2><p>${fmt(start)} – ${fmt(end)}</p><p>${meanings[n-1][0]}</p><strong>${sym[2]}</strong><p><a href="/arcana-${n}/">Explore ${sym[0]} →</a></p><details><summary>Show calculation</summary>${math}<a href="/method/">Check the outer points</a></details>`
   $('yearLabel').textContent='Age '+a+' · '+(y+a)
   $('ageSlider').value=a
   $('prevAge').disabled=a===0;$('nextAge').disabled=a===79
   for(const btn of bands.children)btn.setAttribute('aria-pressed',+btn.dataset.go===base)
   if(Math.floor(age/10)*10!==base||!tiles.children.length){
    tiles.innerHTML=Array.from({length:10},(_,i)=>'<button type="button" data-go="'+(base+i)+'" aria-label="Age '+(base+i)+', year '+(y+base+i)+', '+entries[num(base+i)-1][0]+'">Age '+(base+i)+'<b>'+num(base+i)+'</b>'+(y+base+i)+'</button>').join('')
   }
   for(const btn of tiles.children)btn.setAttribute('aria-pressed',+btn.dataset.go===a)
   age=a
   $('target').value=y+a
  }
  result.hidden=false;pick(age)
  result.onclick=e=>{
   const btn=e.target.closest('button')
   if(!btn)return
   if(btn.dataset.go!==undefined)pick(+btn.dataset.go)
   else if(btn.id==='prevAge'||btn.id==='nextAge')pick(age+(btn.id==='prevAge'?-1:1))
  }
  $('ageSlider').oninput=e=>pick(+e.target.value)
  result.focus()
 }
 form.oninput=clear
 form.onsubmit=e=>{
  e.preventDefault();clear()
  const y=$('yy').value,m=$('mm').value,d=$('dd').value,t=$('target').value.trim()
  const date=[y,m.padStart(2,'0'),d.padStart(2,'0')].join('-')
  try{if(!m||!/^\d{1,2}$/.test(d)||!/^\d{4}$/.test(y))throw Error();chart(date)}
  catch{$('err').textContent='Enter a valid birth date on or before today.';return}
  if(t&&!/^\d{1,4}$/.test(t)){$('err').textContent='Enter a year using digits only.';return}
  draw(date,t,false)
 }
 $('demo').onclick=()=>{clear();$('mm').selectedIndex=7;$('dd').value='29';$('yy').value='1994';draw('1994-07-29',2026,true)}
 $('clearData').onclick=()=>{form.reset();clear();$('mm').focus()}
}
yearlyApp()

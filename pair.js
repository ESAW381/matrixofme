const form=document.querySelector('form')
function renderPair(a,b,sample){
 const joined=pair(a,b).shared,x=a.p.E,y=b.p.E
 const tile=(title,n)=>'<div><small>'+title+'</small><h3>'+n+' · '+entries[n-1][0]+'</h3><p>'+entries[n-1][2]+'</p></div>'
 $('duo').innerHTML='<div class="box"><small>'+(sample?'Example':'Your comparison')+' · Shared symbol</small><h2>'+joined+' · '+entries[joined-1][0]+'</h2><p>'+meanings[joined-1][0]+'</p><p><strong>Discuss together</strong> · '+entries[joined-1][2]+'</p><details><summary>Show calculation</summary><p>'+[a,b].map((c,i)=>'Person '+(i?'B':'A')+' · '+[c.p.A,c.p.B,c.p.C,c.p.D].join(' + ')+' → '+c.p.E).join('<br>')+'</p><p>Centers · '+x+' + '+y+' = '+(x+y)+(x+y>22?' → '+joined:'')+'</p></details></div><div class="twins">'+tile('Person A',x)+tile('Person B',y)+'</div>'
 $('duo').focus()
}
function clearPair(){ $('duo').textContent='';$('err').textContent='' }
form.oninput=clearPair
form.onsubmit=e=>{
 e.preventDefault();clearPair()
 const charts=[]
 for(const id of ['first','second']){
  try{charts.push(chart($(id).value))}catch{
   $('err').textContent='Enter a valid date for person '+(id==='first'?'A':'B')+' on or before today.'
   $(id).focus();return
  }
 }
 renderPair(...charts,false)
}
$('demo').onclick=()=>{form.reset();clearPair();renderPair(chart('1994-07-29'),chart('2000-02-29'),true)}
$('clearData').onclick=()=>{form.reset();clearPair();$('first').focus()}

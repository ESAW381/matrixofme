const compareForm=document.querySelector('form')
const clearComparison=()=>{ $('comparison').textContent=''; $('err').textContent='' }
function compareDate(date,isDemo){
 const a=chart(date),b=chart(date,{rule:'subtract'})
 const points=['A','B','C','D','E','D2','D1']
 const first=points.find(id=>a.p[id]!==b.p[id])
 const steps=(c,id)=>{
  const t=c.trace[id],values=t.inputs.map(x=>typeof x==='string'?c.p[x]:x)
  return values.join(' + ')+(values.length>1?' = '+t.total:'')+(t.total!==t.value?' → '+t.value:'')
 }
 const rows=points.map(id=>'<tr><th scope="row">'+names[id]+(id===first?' <strong>★</strong>':'')+'</th><td>'+a.p[id]+'</td><td>'+b.p[id]+'</td></tr>').join('')
 $('comparison').innerHTML='<div class="box"><small>'+(isDemo?'Example · 29 July 1994':'Your comparison')+'</small><h3>'+(first?'★ First difference · '+names[first]:'All seven points agree')+'</h3><p>'+(first?'Digit sum · '+steps(a,first)+'<br>Subtract 22 · '+steps(b,first):'Both rules produce the same numbers here. Compare the point labels and the reading direction next.')+'</p><table aria-label="Comparison of reduction rules"><thead><tr><th scope="col">Point</th><th scope="col">Digit sum</th><th scope="col">Subtract 22</th></tr></thead><tbody>'+rows+'</tbody></table><p>Tail in reading order<br>Digit sum · '+a.tail.join(' – ')+'<br>Subtract 22 · '+b.tail.join(' – ')+'</p><a href="/method/">Check the digit-sum method →</a></div>'
 $('comparison').focus()
}
compareForm.oninput=clearComparison
compareForm.onsubmit=e=>{
 e.preventDefault();clearComparison()
 const [y,m,d]=['yy','mm','dd'].map(id=>$(id).value)
 try{
  if(!/^\d{4}$/.test(y)||!m||!/^\d{1,2}$/.test(d))throw Error()
  compareDate([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'),false)
 }catch(err){if(!(err instanceof RangeError)&&err.message)throw err;$('err').textContent='Enter a valid date on or before today.'}
}
$('demo').onclick=()=>{compareForm.reset();clearComparison();compareDate('1994-07-29',true)}
$('clearData').onclick=()=>{compareForm.reset();clearComparison();$('mm').focus()}

$('compare').hidden=false

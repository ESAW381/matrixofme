const catalog=[
  "12-16-4",
  "12-19-7",
  "15-20-5",
  "15-5-8",
  "15-8-11",
  "18-3-12",
  "18-6-15",
  "18-6-6",
  "18-9-9",
  "21-10-16",
  "21-10-7",
  "21-4-10",
  "21-7-13",
  "3-13-10",
  "3-22-19",
  "3-7-22",
  "6-14-8",
  "6-17-11",
  "6-20-14",
  "6-5-17",
  "6-8-20",
  "9-12-3",
  "9-15-6",
  "9-18-9",
  "9-3-21",
  "9-9-18"
];
function show(html){
 $('result').innerHTML='<div class=box>'+html+'</div>'
 $('result').focus()
}
function check(text,center){
 const {key,matched,alternative}=lookup(text,catalog)
 if(!matched)return show('This code does not occur under our digit-sum rule. '+(alternative?'Check the direction. The reverse code '+alternative+' matches.':'Check the three positions and the calculation method.'))
 show('<h2>'+key+'</h2><h3>'+readings[key][0]+'</h3><p>' +readings[key][1]+'</p><p><a href="/karmic-tail/'+key+'/">Explore this sequence →</a></p>' +frequencyPanel(key,center)+key.split('-').map((n,i)=>{
 const r=reading(['D2','D1','D'][i],Number(n))
 return '<h3>'+n+' · '+r.name+'</h3><p>'+r.context+'. '+r.question+'</p>'
 }).join('')+(alternative?'<p>The reverse also matches. Check your reading direction.</p>':''))
}
$('bycode').onsubmit=e=>{
 e.preventDefault()
 document.querySelector('form').reset()
 try{check($('code').value)}catch{show('Enter three numbers from 1 to 22, like 15-20-5.')}
}
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 $('code').value=''
 const d=$('dd').value,y=$('yy').value,m=$('mm').value
 try{
 if(!/^\d{1,2}$/.test(d)||!m||!/^\d{4}$/.test(y))throw Error()
 const c=chart([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'));check(c.tail.join('-'),c.p.E)
 }catch{show('Enter a valid birth date on or before today.')}
}
$('demo').onclick=()=>{document.querySelector('form').reset();$('code').value='15-20-5';check('15-20-5')}

document.querySelector('form').oninput=()=>{$('result').innerHTML='';$('code').value=''}
$('bycode').oninput=()=>{$('result').innerHTML='';document.querySelector('form').reset()}

$('clearData').onclick=()=>{
 document.querySelector('form').reset();$('bycode').reset();$('result').textContent='';$('mm').focus()
}

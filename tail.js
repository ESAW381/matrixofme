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
const tailLabels=['Nearest center','Middle','Bottom']
const tailIds=['D2','D1','D']
const tailText=key=>key.replaceAll('-','–')
function tailStep(nums,index,center){
 const n=nums[index],r=reading(tailIds[index],n)
 let rule=['Copy the first small number below the center.','Copy the second small number below the center.','Take the bottom circle, leaving out the age labels.'][index]
 if(index===1||center&&index===0){
  const a=index?nums[0]:center,b=nums[2]
  rule=(index?'First point':'Center')+' + bottom gives '+a+' + '+b+' = '+(a+b)+(a+b===n?'':' → '+n)+'.'
 }
 return '<small>Point '+(index+1)+' of 3 · '+tailLabels[index]+'</small><h3>'+n+' · '+r.name+'</h3><p>'+rule+'</p><p><strong>'+r.context+'</strong></p><p>'+r.question+'</p><a href="/arcana-'+n+'/">Explore '+r.name+' →</a>'
}
function check(text,center){
 const {key,matched,alternative}=lookup(text,catalog)
 if(!matched){
  if(!alternative)return show('<h2>Check the three points</h2><p>Neither direction matches our digit-sum method. Skip the center and any age labels.</p><a href="#read-7">Locate the three points →</a>')
  return show('<h2>Check the direction</h2><p>You entered '+tailText(key)+'. Only the reverse, <strong>'+tailText(alternative)+'</strong>, matches this method. Check that '+alternative.split('-')[0]+' is nearest the center.</p><button type="button" class="switchTail" data-code="'+alternative+'">Use '+tailText(alternative)+' →</button><p><a href="#read-6">Why does the order matter?</a></p>')
 }
 const nums=key.split('-').map(Number)
 const controls=nums.map((n,i)=>'<button type="button" class="tailPoint" aria-pressed="'+(i===0)+'" aria-controls="pointNote"><b>'+n+'</b><span>'+tailLabels[i]+'</span></button>').join('')
 const reverse=alternative&&!center?'<p>Both directions are valid. Your entry starts with '+nums[0]+'. If '+nums[2]+' is nearest your center, choose the other order.</p><button type="button" class="switchTail" data-code="'+alternative+'">Compare '+tailText(alternative)+' →</button>':
 '<p>Reading upward gives '+tailText([...nums].reverse().join('-'))+'. '+(nums[0]===nums[2]?'This code reads the same both ways.':alternative?'Both codes exist. Your birth date fixes the order shown above.':'Use the order from the center down.')+'</p>'
 show('<small>'+(center?'From your birth date':'From your code')+'</small><h2>'+tailText(key)+'</h2><p>Skip the center. Select each point from top to bottom.</p>'+
 '<div class="tailLayout"><div class="tailMap" role="group" aria-label="Karmic tail chart"><div class="tailOrigin"><b>'+(center||'◇')+'</b><span>Center · skip</span></div>'+controls+'</div><div id="pointNote" aria-live="polite" aria-atomic="true">'+tailStep(nums,0,center)+'</div></div>'+
 '<h3>'+readings[key][0]+'</h3><p>'+readings[key][1]+'</p><a href="/karmic-tail/'+key+'/">Read the full '+tailText(key)+' interpretation →</a>'+
 '<div class="orderNote">'+reverse+'<p><a href="#read-6">Check the direction</a> · <a href="/karmic-tail-meanings/">Browse all 26 meanings</a></p></div>'+frequencyPanel(key,center))
 const buttons=[...$('result').querySelectorAll('.tailPoint')]
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  $('pointNote').innerHTML=tailStep(nums,i,center)
 })
}
$('result').addEventListener('click',e=>{
 const btn=e.target.closest('[data-code]')
 if(!btn)return
 $('code').value=btn.dataset.code
 $('bycode').requestSubmit()
})
$('bycode').onsubmit=e=>{
 e.preventDefault()
 document.querySelector('form').reset()
 try{check($('code').value);if($('result').querySelector('.tailPoint'))window.momComplete?.(e.currentTarget,'karmic_tail_complete')}catch{show('Enter three numbers from 1 to 22, like 15-20-5.')}
}
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 $('code').value=''
 const d=$('dd').value,y=$('yy').value,m=$('mm').value
 try{
 if(!/^\d{1,2}$/.test(d)||!m||!/^\d{4}$/.test(y))throw Error()
 const c=chart([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'));check(c.tail.join('-'),c.p.E);window.momComplete?.(e.currentTarget,'karmic_tail_complete')
 }catch{show('Enter a valid birth date on or before today.')}
}
$('demo').onclick=()=>{document.querySelector('form').reset();$('code').value='15-20-5';check('15-20-5')}

document.querySelector('form').oninput=()=>{$('result').innerHTML='';$('code').value=''}
$('bycode').oninput=()=>{$('result').innerHTML='';document.querySelector('form').reset()}

$('clearData').onclick=()=>{
 document.querySelector('form').reset();$('bycode').reset();$('result').textContent='';$('mm').focus()
}

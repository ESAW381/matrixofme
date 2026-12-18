const field=document.getElementById('filter'),cards=[...document.querySelectorAll('#library details')]
const positionFilter=document.getElementById('positionFilter')
const finder=document.getElementById('arcFinder')
const normalize=s=>s.toLowerCase().trim().replace(/^(arcana|arcanum|the)\s+/,'').replace(/judgment/g,'judgement').replace(/\s+/g,' ')
function filterSymbols(){
 const q=normalize(field.value),pos=positionFilter.value
 let matches=0,visible=[]
 for(const card of cards){
  const term=card.dataset.term,num=Number(term.split(' ')[0])
  const found=/^\d+$/.test(q)?num===Number(q):term.includes(q)
  if(found)matches++
  const allowed=pos==='all'||(pos==='center'?![1,2,15,17,19,21].includes(num):num>=3)
  card.hidden=!(found&&allowed)
  if(!card.hidden)visible.push(card)
 }
 document.getElementById('count').textContent=visible.length?visible.length+' of 22 symbols'+(pos==='all'?'':' observed at the '+positionFilter.selectedOptions[0].text.toLowerCase()+' in our date study')+'.':
 matches?'No matching symbol appeared at this position in our date study. Choose All positions to see its meaning.':'No match. Try a number from 1 to 22 or a name such as Moon.'
 if(visible.length===1)visible[0].open=true
}
function resetSymbols(){
 field.value=''
 positionFilter.value='all'
 cards.forEach(c=>c.open=false)
 filterSymbols()
}
field.oninput=filterSymbols
positionFilter.onchange=filterSymbols
document.getElementById('clearFilter').onclick=()=>{resetSymbols();field.focus()}
finder.hidden=false
filterSymbols()
document.getElementById('printGuide').onclick=()=>window.print()
function openSymbol(){
 if(location.hash==='#symbols'){resetSymbols();return}
 if(!/^#arcana-([1-9]|1[0-9]|2[0-2])$/.test(location.hash))return
 resetSymbols()
 const selected=document.getElementById(location.hash.slice(1))
 selected.open=true
 selected.scrollIntoView()
}
window.addEventListener('hashchange',openSymbol)
openSymbol()


const field=document.getElementById('filter'),cards=[...document.querySelectorAll('#library details')];
field.oninput=()=>{let q=field.value.trim().toLowerCase(),n=0;for(let c of cards){c.hidden=/^[0-9]+$/.test(q)?c.dataset.term.split(' ')[0]!==q:!c.dataset.term.includes(q);if(!c.hidden)n++}document.getElementById('count').textContent=n?n+' of 22 symbols':'No match. Try a number from 1 to 22.';if(n===1)cards.find(c=>!c.hidden).open=true}

document.getElementById('printGuide').onclick=()=>window.print()
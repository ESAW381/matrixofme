// The reference rows are fixed fixtures, independent of the live calculator.
const samples=[
 ['1994-07-29','29 July 1994',[10,15,20,5,18,18,3]],
 ['1992-07-09','9 July 1992',[11,21,4,10,11,13,8]],
 ['2000-02-29','29 February 2000',[3,18,6,15,5,10,5]],
 ['1992-06-23','23 June 1992',[10,15,20,5,7,5,19]]
];
const labels=['Center','Tail · first','Tail · second','Tail · base','Heart','Money','Shared junction'];
const root=document.getElementById('local-check');
const get=id=>root.querySelector('#'+id);
const [sample,point,observed,edition]=['example-date','position','observed','edition'].map(get);
const status=get('saved'),preview=get('preview'),save=get('save-note');
samples.forEach((row,i)=>sample.add(new Option(row[1],i)));
labels.forEach((name,i)=>point.add(new Option(name,i)));
for(let i=1;i<=22;i++)observed.add(new Option(String(i),String(i)));
function update(){
 const [,date,values]=samples[sample.selectedIndex];
 const expected=values[point.selectedIndex];
 const actual=observed.value;
 const same=actual===String(expected);
 get('expected').textContent=String(expected);
 get('match').textContent=!actual?'Select what appeared on the sample chart.':same?'This point matches. Try the next position.':'This differs from the reference. Check the date and position, then compare the calculation steps.';
 preview.textContent=actual?['Matrix of Me · Local calculation check','Calculator language · '+edition.value,'Public example · '+date,'Method · digit addition above 22','Position · '+labels[point.selectedIndex],'Expected · '+expected,'Observed · '+actual,'Result · '+(same?'Match':'Check this difference'),'No report has been submitted.'].join('\n'):'';
 preview.hidden=!actual;
 save.disabled=!actual;
 status.textContent='';
}
for(const el of [sample,point,edition])el.onchange=()=>{observed.selectedIndex=0;update()};
observed.onchange=update;
get('clear-note').onclick=()=>{
 for(const el of [sample,point,observed,edition])el.selectedIndex=0;
 update();sample.focus();
};
save.onclick=()=>{
 if(!observed.value)return;
 const url=URL.createObjectURL(new Blob([preview.textContent+'\n'],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');
 link.href=url;link.download='Matrix-of-Me-sample-check.txt';
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
 status.textContent='Download requested. Check your downloads. Nothing was sent to Matrix of Me.';
};
update();root.hidden=false;

// Center, three tail positions, calendar dates. Snapshot of /chart-frequencies/center-tail.csv.
function frequencyPanel(key,center,sample=false){
 const rows=[[3,18,6,15,586],[3,9,15,6,1563],[4,6,8,20,1141],[4,15,8,11,1956],[5,21,10,16,699],[5,12,19,7,4301],[6,18,3,12,1926],[6,9,3,21,1250],[6,9,12,3,1978],[7,6,5,17,818],[7,15,5,8,4280],[8,21,7,13,678],[8,3,7,22,1354],[8,12,16,4,3122],[9,9,9,18,924],[9,18,9,9,4130],[10,6,20,14,484],[10,15,20,5,4668],[11,3,22,19,1038],[11,21,4,10,3965],[12,18,6,6,3004],[13,6,17,11,1840],[14,21,10,7,151],[16,6,14,8,55],[18,9,18,9,98],[20,3,13,10,149],[22,6,17,11,214]]
 const total=rows.reduce((n,r)=>n+r[4],0)
 const group=rows.filter(r=>r.slice(1,4).join('-')===key)
 const fmt=n=>n.toLocaleString('en-US')
 const count=xs=>xs.reduce((n,r)=>n+r[4],0)
 const percent=(v,n)=>(100*v/n).toFixed(2)+'%'
 const stat=(label,v,n)=>'<p><strong>'+label+' · '+percent(v,n)+'</strong><br>'+fmt(v)+' of '+fmt(n)+' dates</p>'
 const centers=center?[center]:group.map(r=>r[0])
 const body=centers.map(n=>{
  const all=count(rows.filter(r=>r[0]===n)),both=count(group.filter(r=>r[0]===n))
  if(!both)return '<p>This combination falls outside the published sample.</p>'
  return stat('Center '+n,all,total)+stat(key+' within center '+n,both,all)+'<a href="/arcana-'+n+'/">Read center '+n+' · '+entries[n-1][0]+'</a>'
 }).join('')
 return '<section class="box"><small>'+(sample?'Sample chart · ':'')+'Calendar frequencies</small><h3>How often does '+key+' appear?</h3>'+stat('Tail '+key,count(group),total)+(!center&&group.length>1?'<p>This code occurs with two centers. Check the middle of your chart to choose the right comparison.</p>':'')+body+'<p>Each date from January 1, 1900 through December 17, 2026 counts once. These percentages describe dates, not people or personality traits.</p><a href="/chart-frequencies/#crosswalk">Check the counts and method →</a></section>'
}
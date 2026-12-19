// Lower-right portion of the chart, enlarged to separate the two middle points.
window.mountChartPaths = function(host, chartData, localized) {
 const copy = localized || {
  en:['Trace the numbers','Choose a path to see how each point is calculated.','Karmic tail','Love','Money','Center','Year','Bottom','Love start','Money start','Balance','Heart','Money point','Middle of tail','Start just below the center and read down to the bottom.','Follow the line up and right. The heart is halfway to the balance point.','Read down and left from the right arm. Both lines end at the same balance point.','Add the digits of any total above 22. Keep 22 as it is.','Lower right of the chart'],
  es:['Sigue los números','Elige un recorrido para ver cómo se calcula cada punto.','Cola kármica','Amor','Dinero','Centro','Año','Base','Inicio del amor','Inicio del dinero','Equilibrio','Corazón','Punto del dinero','Medio de la cola','Empieza justo debajo del centro y baja hasta la base.','Sube en diagonal hacia la derecha. El corazón queda a mitad de camino hacia el equilibrio.','Desde el lado derecho, baja hacia la izquierda. Ambas líneas terminan en el mismo punto de equilibrio.','Si una suma supera 22, suma sus cifras. Conserva el 22.','Parte inferior derecha de la matriz'],
  'pt-BR':['Acompanhe os números','Escolha um caminho para conferir o cálculo de cada ponto.','Cauda cármica','Amor','Dinheiro','Centro','Ano','Base','Início do amor','Início do dinheiro','Equilíbrio','Coração','Ponto do dinheiro','Meio da cauda','Comece logo abaixo do centro e siga até a base.','Suba na diagonal para a direita. O coração fica no meio do caminho até o ponto de equilíbrio.','Parta do lado direito e desça para a esquerda. As duas linhas terminam no mesmo ponto de equilíbrio.','Se a soma passar de 22, some os algarismos. Mantenha o 22.','Parte inferior direita da matriz']
 }[document.documentElement.lang];
 const {p,trace}=chartData;
 const pos={E:[40,46],C:[278,46],D:[40,284],D2:[40,206],D1:[40,245],C2:[200,46],Love:[80,166],X:[120,126],Money:[160,86]};
 const names={E:5,C:6,D:7,D2:8,C2:9,X:10,Love:11,Money:12,D1:13};
 const routes=[['D2','D1','D'],['D2','Love','X'],['C2','Money','X']];
 const work=[['D2','D1','D'],['D2','C2','X','Love'],['C2','D2','X','Money']];
 function equation(key){
  const {inputs,total,value}=trace[key];
  let result=inputs.map(i=>p[i]).join(' + ')+' = '+total;
  for(let n=total;n!==value;){
   const digits=String(n).split('');
   n=digits.reduce((sum,x)=>sum+Number(x),0);
   result+=' → '+digits.join(' + ')+' = '+n;
  }
  return result;
 }
 host.className='chartPaths';
 host.innerHTML='<h3>'+copy[0]+'</h3><p>'+copy[1]+'</p><div class="pathOptions" role="group" aria-label="'+copy[0]+'">'+copy.slice(2,5).map(label=>'<button type="button">'+label+'</button>').join('')+'</div><div class="pathBody"><svg viewBox="0 0 320 316" role="img"></svg><div class="pathSteps" aria-live="polite" aria-atomic="true"></div></div>';
 const buttons=[...host.querySelectorAll('button')],svg=host.querySelector('svg');
 function show(i){
  const path=routes[i], sequence=path.map(k=>p[k]).join(' → ');
  buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
  svg.setAttribute('aria-label',copy[18]+' · '+copy[i+2]+' '+sequence);
  const callouts = i===0 ? [['D2',200],['D1',245]] : [[i===1?'Love':'Money',i===1?192:112],['X',i===1?150:154]];
  svg.innerHTML='<path d="M40 284V46H278L40 284" fill="none" stroke="var(--line)" stroke-width="2"/>'+
   '<polyline points="'+path.map(k=>pos[k].join(',')).join(' ')+'" fill="none" stroke="var(--hot)" stroke-width="5"/>'+
   callouts.map(([key,y])=>{
    const [cx,cy]=pos[key],x=i===0?74:cx+24;
    return '<path d="M'+cx+' '+cy+' L'+(x-5)+' '+(y-4)+'" stroke="var(--hot)" fill="none"/><text class="pathCallout" x="'+x+'" y="'+y+'">'+copy[names[key]]+'</text>';
   }).join('')+
   Object.entries(pos).map(([k,[x,y]])=>'<g data-point-key="'+k+'" class="'+(path.includes(k)?'onPath':'offPath')+'"><circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+5)+'">'+p[k]+'</text></g>').join('')+
   '<g class="pathLabels"><text x="40" y="18">'+copy[5]+'</text><text x="278" y="18">'+copy[6]+'</text><text x="90" y="289">'+copy[7]+'</text></g>';
  const steps=host.querySelector('.pathSteps');
  steps.innerHTML='<strong>'+copy[i+2]+' · '+sequence+'</strong><p>'+copy[14+i]+'</p><dl>'+work[i].map(k=>'<dt>'+copy[names[k]]+'</dt><dd>'+equation(k)+'</dd>').join('')+'</dl><small>'+copy[17]+'</small>';
 }
 buttons.forEach((button,i)=>button.onclick=()=>show(i));
 show(0);
};

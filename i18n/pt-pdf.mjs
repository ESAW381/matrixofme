// ASCII PDF streams with WinAnsi octal escapes for Portuguese text.
// The same page model drives HTML and PDF. No date or form values in metadata.
import {symbols} from './pt-symbols.mjs';
import {title} from './pt-results.mjs';
export function workbook(math) {
 const sample=math.chart('1994-07-29');
 return [
  ['Como ler a matriz','Guia de prática · Método da soma dos algarismos',[
    ['1. Comece pela data','Use 29/07/1994. Reduza o dia 29 somando 2 + 9 = 11. O mês é 7. No ano, 1 + 9 + 9 + 4 = 23, então 2 + 3 = 5.'],
    ['2. Calcule a base','Some dia, mês e ano já reduzidos. Para qualquer valor acima de 22, some os algarismos até obter um número entre 1 e 22. Mantenha o 22.'],
    ['3. Encontre o centro','Some os três valores iniciais e a base já reduzida. Neste exemplo o centro é '+sample.p.E+'.'],
    ['4. Complete a cauda','Some base e centro para achar a primeira posição. Some essa posição à base para achar a segunda. A terceira é a própria base.'],
    ['5. Faça uma pergunta','Consulte os arcanos nas páginas seguintes. Use os símbolos para refletir sobre escolhas, sem tentar prever o futuro.']]],
  ...[0,6,12,17].map((start,i)=>['Guia dos arcanos','Parte '+(i+1)+' de 4 · Escolha uma pergunta para responder por escrito.',symbols.slice(start+1,[7,13,18,23][i]).map(([,theme,q],j)=>[title(start+j+1)+' · '+theme,q])]),
  ['Matriz para preencher','Use 29/07/1994 ou 29/02/2000. Confira o gabarito só depois de terminar.',[
   ['Dia, mês e ano','Dia __________          Mês __________          Ano __________'],
   ['Base e centro','Base __________                         Centro __________'],
   ['Cauda cármica','Primeira __________     Segunda __________     Base __________'],
   ['Minha reflexão','Que situação esta leitura me fez lembrar?']]],
  ['Gabarito','Compare os resultados e refaça as somas em que houve diferença.',['1994-07-29','2000-02-29'].flatMap(iso=>{
    const {p,tail}=math.chart(iso);
    return [[iso.split('-').reverse().join('/'),'Dia '+p.A+' · Mês '+p.B+' · Ano '+p.C+' · Base '+p.D],
      ['Centro · '+title(p.E),'Cauda cármica: '+tail.join(' - ')]];
  })]
 ];
}
export function pdf(model,example=false,locale="pt-BR") {
 const pages=[],ink='211d39',plum='644e93',gold='ffcf90',light='ddd6fc',white='ffffff',gray='56526c',line='d8d2e5',paper='fbf9f6'
 const widths=[[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278], [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278], [250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611, 556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722, 722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500, 278, 778, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 250, 333, 500, 500, 500, 500, 200, 500, 333, 760, 276, 500, 564, 333, 760, 333, 400, 564, 300, 300, 333, 500, 453, 250]]
 let stream=''
 const f=n=>Number(n.toFixed(3))
 const rgb=h=>h.match(/../g).map(v=>f(parseInt(v,16)/255)).join(' ')
 const fill=h=>rgb(h)+' rg ',stroke=h=>rgb(h)+' RG '
 function rect(x,y,w,h,color){stream+=fill(color)+x+' '+(842-y-h)+' '+w+' '+h+' re f\n'}
 function rule(x,y,u,v,h=line,w=.7){stream+=stroke(h)+w+' w '+f(x)+' '+f(842-y)+' m '+f(u)+' '+f(842-v)+' l S\n'}
 function dot(x,y,r,bg,border=bg){
  const k=r*.552285; y=842-y
  stream+=fill(bg)+stroke(border)+'1 w '+f(x+r)+' '+f(y)+' m '
  for(const a of [[r,k,k,r,0,r],[-k,r,-r,k,-r,0],[-r,-k,-k,-r,0,-r],[k,-r,r,-k,r,0]]){
   stream+=a.map((v,i)=>f(v+(i%2?y:x))).join(' ')+' c '
  }
  stream+='B\n'
 }
 const norm=s=>String(s).replace(/[–—]/g,'-')
 function measure(str,size,font){let w=0;for(const ch of str)w+=widths[font-1][ch.charCodeAt(0)-32]||600;return w*size/1000}
 function text(x,y,s,size=12,font=1,color=ink,align='left'){
  const str=norm(s),w=measure(str,size,font)
  x-=align==='mid'?w/2:align==='right'?w:0
  if(x<0||x+w>596||y>842||y<size*.6)throw Error('Text outside page')
  const safe=str.replace(/[()\\]/g,'\\$&').replace(/[\x80-\xff]/g,c=>'\\'+c.charCodeAt(0).toString(8).padStart(3,'0'))
  if(/[^ -~]/.test(safe))throw Error('Unsupported character')
  stream+=fill(color)+'BT /F'+font+' '+size+' Tf '+f(x)+' '+f(842-y)+' Td ('+safe+') Tj ET\n'
 }
 function para(y,s,x=46,w=503,size=12,color=gray,leading=17,font=1){
  let row=''
  for(const word of norm(s).split(/\s+/)){
   const next=row?row+' '+word:word
   if(row&&measure(next,size,font)>w-3){text(x,y,row,size,font,color);y+=leading;row=word}else row=next
  }
  text(x,y,row,size,font,color);return y+leading
 }

 function diagram(rows){
  const xy=[[298,285],[298,345],[298,396],[298,447],[136,285],[298,123],[460,285],[183,170],[413,170],[413,400],[183,400]];
  for(const path of [[4,5,6,3,4],[7,8,9,10,7],[4,6],[5,3],[7,9],[8,10]]){
   for(let j=1;j<path.length;j++)rule(...xy[path[j-1]],...xy[path[j]],'afa2c9',1.3);
  }
  xy.forEach(([x,y],j)=>{
   const bg=j===0?ink:j<4?gold:light;
   dot(x,y,17,rows?bg:white,plum);
   if(rows)text(x,y+5,rows[j][0].split(' · ')[1],14,2,j===0?white:ink,'mid');
  });
 }
 model.forEach(([heading,subtitle,rows],i)=>{
  stream='';
  rect(0,0,595,842,paper);rect(0,0,595,139,ink);
  text(46,38,'M A T R I X   /   O F   M E',10,2,gold);
  text(549,38,locale==='es'?(example?'EJEMPLO':'ESPAÑOL'):(example?'EXEMPLO':'PORTUGUÊS (BRASIL)'),10,2,light,'right');
  text(46,84,heading,29,3,white);
  para(108,subtitle,46,503,11,light,14);
  const chartPage=model.length===6 && i===0;
  const practice=model.length===7 && i===5;
  if(chartPage||practice) {
   // Offset the geometry below the title band.
   stream+='q 1 0 0 1 0 -60 cm\n';
   diagram(chartPage?rows:null);
   stream+='Q\n';
  }
  const gap=chartPage?21:practice?58:Math.min(145,610/rows.length);
  rows.forEach(([label,body],j)=>{
   const y=(chartPage||practice?550:172)+j*gap;
   rule(46,y-16,549,y-16);
   if (rows.length>=9) {
     text(46,y+3,label,11,2,ink);
     text(549,y+3,body,11,1,plum,'right');
   } else {
     text(46,y+3,label,14,2,plum);
     const end=para(y+25,body,46,503,12,gray,17);
     if(end>y+gap-7)throw Error('Texto fora da área de impressão');
     if(gap>95)for(let lineY=end+13;lineY<y+gap-23;lineY+=24)rule(46,lineY,549,lineY);
   }
  });
  rule(46,790,549,790);
  text(46,813,locale==='es'?'Matrix of Me    /    Método de suma de cifras':'Matrix of Me    /    Método da soma dos algarismos',10,1,gray);
  text(549,813,(i+1)+'   /   '+model.length,10,2,plum,'right');
  pages.push(stream);
 });
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(6+i*2)+' 0 R').join(' ')+'] >>',...['Helvetica','Helvetica-Bold','Times-Roman'].map(n=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+n+' /Encoding /WinAnsiEncoding >>')]
 pages.forEach((s,i)=>objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents '+(7+2*i)+' 0 R >>','<< /Length '+s.length+' >>\nstream\n'+s+'endstream'))
 let pdf='%PDF-1.4\n',offsets=''
 objs.forEach((obj,i)=>{offsets+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'})
 const xref=pdf.length
 pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+offsets+'trailer\n<< /Root 1 0 R /Size '+(objs.length+1)+' >>\nstartxref\n'+xref+'\n%%EOF\n'
 return pdf
}

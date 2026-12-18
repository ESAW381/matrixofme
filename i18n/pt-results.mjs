import {symbols,points,contexts,pairs} from './pt-symbols.mjs';
export const title = n => n+' · '+symbols[n][0];
const seq = values => values.join(' - ');
const prompt = n => symbols[n][2];
// Never turn mixed text, extra digits or year-first dates into a different birthday.
export function formatDateInput(input) {
  const s=input.trim();
  const iso=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if(iso)return iso[3]+'/'+iso[2]+'/'+iso[1];
  const local=/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(s);
  if(local)return local[1].padStart(2,'0')+'/'+local[2].padStart(2,'0')+'/'+local[3];
  if(!/^(?:\d{1,8}|\d{2}\/\d{1,6}|\d{2}\/\d{2}\/\d{1,4})$/.test(s))return input;
  const digits=s.replaceAll('/','');
  return [digits.slice(0,2),digits.slice(2,4),digits.slice(4)].filter(Boolean).join('/');
}
export function parseDate(value, today) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) throw Error('Use o formato DD/MM/AAAA, por exemplo, 29/07/1994.');
  const [,d,m,y]=match;
  const iso=y+'-'+m+'-'+d;
  const day=new Date(iso+'T00:00:00Z');
  if (y==='0000'||!Number.isFinite(+day)||day.toISOString().slice(0,10)!==iso)
    throw Error('Essa data não existe. Confira o dia, o mês e o ano.');
  if (iso>today) throw Error('A data de nascimento não pode estar no futuro.');
  return iso;
}
export function equation(c,id) {
  const {inputs,total,value}=c.trace[id];
  const work=inputs.map(v=>typeof v==='string'?c.p[v]:v).join(' + ');
  return work+(inputs.length>1?' = '+total:'')+(total!==value?' (reduzido a '+value+')':'');
}
export function personal(c,math) {
  const {p,tail,love,money}=c;
  const lines=(ids,labels)=>ids.map((n,i)=>[labels[i]+' · '+title(n),prompt(n)]);
  const ages=math.milestones(c);
  return [
    ['Matriz do Destino','Comece pelo centro. Os números são símbolos para reflexão pessoal.',Object.entries(points).map(([id,label])=>[label+' · '+title(p[id]),equation(c,id)])],
    ['Cauda cármica',seq(tail)+' · Leia do centro em direção à base.',tail.map((n,i)=>[title(n),contexts[['D2','D1','D'][i]]+' '+prompt(n)]).concat([['Exercício','Descreva um episódio recente em três etapas. O que aconteceu, como você reagiu e o que poderia fazer da próxima vez?']])],
    ['Amor e dinheiro','Compare os pontos centrais. As duas linhas terminam no mesmo ponto.',[
      ['Linha do amor',seq(love)],['Coração · '+title(p.Love),prompt(p.Love)],
      ['Linha do dinheiro',seq(money)],['Dinheiro · '+title(p.Money),prompt(p.Money)],
      ['Equilíbrio · '+title(p.X),prompt(p.X)]]],
    ['Talentos e propósito','Escolha uma habilidade para praticar e observe quem se beneficia.',[
      ...lines([p.B,p.B1,p.B2],['Topo','Meio','Interior']),
      ...lines([p.Personal,p.Social,p.Spiritual,p.Planetary],['Pessoal','Social','Espiritual','Planetário'])]],
    ['Marcos de idade','Leia em sentido horário a partir do dia. Cada intervalo representa cinco anos.',ages.map((n,i)=>[i*5+' anos · '+title(n),symbols[n][1]])],
    ['Da leitura à prática','Estes símbolos não preveem acontecimentos. Anote exemplos concretos.',[
      ['Centro · '+title(p.E),contexts.E+' '+prompt(p.E)],
      ['Relações · '+title(p.Love),'Pense em uma conversa recente. '+prompt(p.Love)],
      ['Recursos · '+title(p.Money),'Lembre de uma decisão sobre tempo ou dinheiro. '+prompt(p.Money)],
      ['Próximo passo · '+title(p.Personal),'Escolha uma ação pequena para esta semana. '+prompt(p.Personal)]]]
  ];
}
export function comparison(a,b,math) {
  const rows=pairs.map(([id,label,question])=>{
    const x=a.p[id],y=b.p[id],n=math.reduce(x+y);
    return [label+' · '+title(n),x+' + '+y+' = '+(x+y)+(x+y!==n?' (reduzido a '+n+')':''),question];
  });
  return [
    ['Matriz de compatibilidade',math.reduce(a.p.E+b.p.E)===13
       ? 'O arcano 13 simboliza uma mudança. Não prevê morte nem separação.'
       : 'Pessoa 1 + pessoa 2. Os resultados não são uma nota de compatibilidade.',rows.map(([name,sum])=>[name,sum])],
    ...['Decisões do dia a dia','Padrões e recomeços'].map((label,i)=>[label,'Respondam separadamente e depois comparem as respostas.',rows.slice(i*4,i*4+4).map(([name,,q])=>[name,q])])
  ];
}

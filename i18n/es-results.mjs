export const symbols=[null,...`El Mago|iniciativa|¿Qué puedes empezar con lo que ya tienes?
La Sacerdotisa|intuición|¿Qué detalle notas cuando haces una pausa?
La Emperatriz|cuidado|¿Qué proyecto crecería con diez minutos de atención al día?
El Emperador|estructura|¿Qué límite te ayudaría a organizarte?
El Hierofante|aprendizaje|¿Qué regla aprendida te gustaría revisar?
Los Enamorados|elección|¿Qué valor quieres proteger al elegir?
El Carro|dirección|¿Qué distracción puedes apartar esta semana?
La Justicia|equidad|¿Qué acuerdo sería justo para las personas implicadas?
El Ermitaño|introspección|¿Qué necesitas pensar a solas antes de responder?
La Rueda de la Fortuna|ciclos|¿Qué harías si mañana cambiaran los planes?
La Fuerza|constancia|¿Cuánto esfuerzo puedes sostener sin agotarte?
El Colgado|perspectiva|¿Cómo describiría esta situación otra persona?
La Muerte|transformación|¿Qué hábito ya cumplió su función?
La Templanza|moderación|¿Qué ajuste pequeño te daría más equilibrio?
El Diablo|apego|¿A qué compromiso te cuesta decir que no?
La Torre|revisión|¿Qué supuesto conviene comprobar antes de seguir?
La Estrella|esperanza|¿Qué señal concreta te animaría a continuar?
La Luna|incertidumbre|¿Qué parte de tu preocupación puedes verificar?
El Sol|claridad|¿Qué logro compartido merece reconocimiento?
El Juicio|reconsideración|¿Qué decisión revisarías con lo que sabes hoy?
El Mundo|cierre|¿Qué falta para dar por terminada esta etapa?
El Loco|exploración|¿Qué prueba pequeña te permitiría explorar algo nuevo?`.split('\n').map(s=>s.split('|'))];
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
  if (!match) throw Error('Usa el formato DD/MM/AAAA. Por ejemplo, 09/07/1992.');
  const [,d,m,y]=match;
  const iso=y+'-'+m+'-'+d;
  const day=new Date(iso+'T00:00:00Z');
  if (y==='0000'||!Number.isFinite(+day)||day.toISOString().slice(0,10)!==iso)
    throw Error('Fecha no válida. Revisa el día, el mes y el año.');
  if (iso>today) throw Error('La fecha de nacimiento no puede ser futura.');
  return iso;
}
export function equation(c,id) {
  const {inputs,total,value}=c.trace[id];
  const work=inputs.map(v=>typeof v==='string'?c.p[v]:v).join(' + ');
  return work+(inputs.length>1?' = '+total:'')+(total!==value?' (se reduce a '+value+')':'');
}
export const points={E:'Centro',D2:'Cola 1',D1:'Cola 2',D:'Base',A:'Día',B:'Mes',C:'Año',F:'Superior izquierda',G:'Superior derecha',H:'Inferior derecha',I:'Inferior izquierda'};
export const contexts={E:'Piensa en tu rutina.',D2:'Identifica un patrón.',D1:'Observa tu reacción.',D:'Imagina otro desenlace.',A:'Recuerda cómo empiezas una tarea.',B:'Elige una prioridad.',C:'Piensa en una habilidad.',F:'Revisa tu primer impulso.',G:'Piensa en cómo llevarías una idea a la práctica.',H:'Revisa una decisión.',I:'Imagina un nuevo comienzo.'};
export function personal(c,math){
 const {p,tail,love,money}=c;
 const line=(label,id)=>[label+' · '+title(p[id]),prompt(p[id])];
 return [
 ['Tu matriz del destino','Empieza por el centro. Cada fila indica cómo se obtiene el número del gráfico.',Object.entries(points).map(([id,label])=>[label+' · '+title(p[id]),equation(c,id)])],
 ['Cola kármica',seq(tail)+' · Lee desde el centro hacia la base.',tail.map((n,i)=>[title(n),contexts[['D2','D1','D'][i]]+' '+prompt(n)]).concat([['Ejercicio','Describe un episodio reciente. ¿Qué pasó, cómo reaccionaste y qué probarías la próxima vez?']])],
 ['Amor y dinero','Las dos líneas terminan en el punto de equilibrio.',[['Línea del amor',seq(love)],line('Amor','Love'),['Línea del dinero',seq(money)],line('Dinero','Money'),line('Equilibrio','X')]],
 ['Talentos y propósito','Elige una habilidad y piensa a quién podría ayudar.',[['Arriba','B'],['Medio','B1'],['Interior','B2'],['Personal','Personal'],['Social','Social'],['Espiritual','Spiritual'],['Planetario','Planetary']].map(x=>line(...x))],
 ['Etapas de la vida','Estos intervalos de cinco años sirven para recordar experiencias. No predicen sucesos.',math.milestones(c).map((n,i)=>[i*5+' años · '+title(n),symbols[n][1]])],
 ['De la lectura a la práctica','Anota un ejemplo concreto para cada pregunta.',[['Centro','E'],['Relaciones','Love'],['Recursos','Money'],['Próximo paso','Personal']].map(x=>line(...x))]
 ];
}
const topics=[
 ['E','Centro','¿Qué prioridad comparten este mes?'],
 ['Love','Amor','¿Cómo prefiere cada persona recibir apoyo?'],
 ['Money','Dinero','¿Qué gastos quieren decidir juntos?'],
 ['X','Equilibrio','¿Cómo reparten el tiempo libre y las tareas?'],
 ['D2','Cola 1','¿Cuándo suele empezar el desacuerdo?'],
 ['D1','Cola 2','¿Qué hace cada persona a continuación?'],
 ['D','Cola 3','¿Qué podrían cambiar al retomar la conversación?'],
 ['A','Día','¿Quién prefiere preparar un plan antes de empezar?']
];
export function comparison(a,b,math){
 const rows=topics.map(([id,label,q])=>{
  const x=a.p[id],y=b.p[id],n=math.reduce(x+y);
  return [label+' · '+title(n),x+' + '+y+' = '+(x+y)+(x+y===n?'':' (se reduce a '+n+')'),q+' '+prompt(n)];
 });
 return [['Matriz de pareja','Persona A + persona B. El resultado no es una puntuación de compatibilidad.',rows.map(([label,sum])=>[label,sum])],
 ...['Decisiones cotidianas','Patrones y nuevos comienzos'].map((heading,i)=>[heading,'Respondan por separado y luego comparen sus respuestas.',rows.slice(i*4,i*4+4).map(([label,,q])=>[label,q])])];
}
export function workbook(math){
 return [
 ['Cómo leer la matriz','Ejemplo resuelto · 09/07/1992',[
 ['1. Día, mes y año','Día 9, mes 7. Para el año suma 1 + 9 + 9 + 2 = 21. Conserva los valores del 1 al 22. Si superan 22, suma sus cifras y repite si hace falta.'],
 ['2. Base','9 + 7 + 21 = 37. Suma 3 + 7 para obtener 10.'],
 ['3. Centro','9 + 7 + 21 + 10 = 47. El centro es 4 + 7 = 11.'],
 ['4. Cola kármica','10 + 11 = 21. Luego 10 + 21 = 31, que se reduce a 4. Lee del centro a la base: 21, 4, 10.'],
 ['5. Reflexión','Busca el 11 en las páginas siguientes. ¿Cómo cambia tu respuesta si piensas primero en tu trabajo y luego en una relación?']]],
 ...[0,6,12,17].map((start,i)=>['Los 22 arcanos','Parte '+(i+1)+' de 4 · Escribe una respuesta con un ejemplo de tu vida.',symbols.slice(start+1,[7,13,18,23][i]).map(([,theme,q],j)=>[title(start+j+1)+' · '+theme,q])]),
 ['Matriz para completar','Practica con el 14/05/1990. Comprueba las operaciones en la página siguiente.',[
 ['Día, mes y año','Día _______          Mes _______          Año _______'],
 ['Base y centro','Base _______                   Centro _______'],
 ['Cola kármica','Primero _______          Segundo _______          Base _______'],
 ['Reflexión','¿Qué situación te vino a la mente?']]],
 ['Soluciones','Compara las dos fechas. Revisa la primera operación que no coincida.',['1992-07-09','1990-05-14'].flatMap(iso=>{
  const {p,tail}=math.chart(iso);
  return [[iso.split('-').reverse().join('/'),'Día '+p.A+' · Mes '+p.B+' · Año '+p.C+' · Base '+p.D],['Centro y cola',title(p.E)+' · Cola: '+seq(tail)]];
 })]];
}

// Fixed public dates indexed by chart position and Arcana number.
export const practiceDates={"E":[null,null,null,"1990-01-04","1990-01-09","1990-01-05","1990-01-01","1990-01-06","1990-01-02","1990-01-07","1990-01-03","1992-07-09","1990-01-13","1990-01-18","1990-11-22",null,"1994-01-02",null,"1994-01-03",null,"1994-01-04",null,"1994-01-05"],"Love":[null,null,null,"1990-01-05","1990-01-13","1990-01-03","1990-01-11","1990-01-01","1990-01-09","1990-01-08","1990-01-07","1992-07-09","1992-01-05","1990-01-04","1994-01-12","1990-01-02","1991-01-01","1990-01-18","1991-01-17","1992-01-16","1990-01-06","1991-01-05","1992-01-04"],"Money":[null,null,null,"1990-01-11","1994-01-15","1990-01-01","1990-01-05","1990-01-09","1990-01-04","1990-01-08","1991-01-12","1991-01-07","1990-08-22","1992-07-09","1990-01-19","1990-11-22","1990-01-18","1991-10-22","1991-01-17","1990-01-03","1990-01-07","1990-01-02","1991-01-06"],"A":[null,"1990-01-01","1990-01-02","1990-01-03","1990-01-04","1990-01-05","1990-01-06","1990-01-07","1990-01-08","1992-07-09","1990-01-10","1990-01-11","1990-01-12","1990-01-13","1990-01-14","1990-01-15","1990-01-16","1990-01-17","1990-01-18","1990-01-19","1990-01-20","1990-01-21","1990-01-22"]};

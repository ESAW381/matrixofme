// Each example gives a public date, a position and the calculation shown to readers.
export const positions={
 5:[['1990-01-05','E','5 + 1 + 19 = 25 → 7','5 + 1 + 19 + 7 = 32 → 5'],['1990-01-03','Love','15 + 8 = 23 → 5'],['1990-01-01','Money','7 + 16 = 23 → 5']],
 6:[['1990-01-01','E','1 + 1 + 19 = 21','1 + 1 + 19 + 21 = 42 → 6'],['1990-01-11','Love','12 + 21 = 33 → 6'],['1990-01-05','Money','6 + 18 = 24 → 6']],
 7:[['1990-01-06','E','6 + 1 + 19 = 26 → 8','6 + 1 + 19 + 8 = 34 → 7'],['1990-01-01','Love','9 + 16 = 25 → 7'],['1990-01-09','Money','5 + 20 = 25 → 7']],
 10:[['1990-01-03','E','3 + 1 + 19 = 23 → 5','3 + 1 + 19 + 5 = 28 → 10'],['1990-01-07','Love','18 + 10 = 28 → 10'],['1991-01-12','Money','5 + 5 = 10']]
};
const copy={
 5:[
 'Veja como o 5 muda de sentido no centro, no amor e no dinheiro. Use três datas para distinguir o dia de nascimento do número que aparece no meio do mapa.',
 'O que o Hierofante tem a ensinar?',
 'Pense em uma regra que você segue sem lembrar quem a ensinou. Na leitura simbólica do 5, vale recuperar a história dessa regra. Uma família pode ter adotado o costume de almoçar junto aos domingos quando aquele era o único dia de folga em comum. O que acontece quando alguém passa a trabalhar aos domingos?',
 'Quando o dia e o centro coincidem',
 'O dia e o centro valem 5 por caminhos diferentes. Troque o dia 5 pelo dia 6 e mantenha janeiro de 1990. A base passa a 8 e o centro a 7. Essa pequena mudança ajuda a conferir se você está lendo o círculo certo.',
 'Que acordo veio da sua família?',
 'Na casa de uma pessoa, receber visitas sem aviso era sinal de intimidade. Na da outra, a visita precisava ser combinada. Em vez de discutir qual costume é o certo, cada um pode contar o que gostava na própria casa. Depois, escrevam uma frase que os dois se sintam à vontade para mandar a quem quiser visitar vocês.',
 'Quanto custa aprender fazendo?',
 'Imagine que você vende bolos e aprendeu a cobrar três vezes o custo dos ingredientes. Essa conta inclui o tempo de decorar um bolo personalizado? Refazer o orçamento de uma encomenda antiga ajuda a descobrir onde a regra ainda funciona e onde precisa de um ajuste.',
 'Como diferenciar o 5 do 6?',
 'Com o 5, pergunte de onde veio o combinado. Com o <a href="/pt-br/arcanos/6/">6, Os Enamorados</a>, pergunte se as pessoas envolvidas ainda o escolheriam hoje.'
 ],
 6:[
 'Entenda por que Os Enamorados podem aparecer no centro ou na linha do dinheiro. Aprenda a localizar o 6 e a distinguir uma escolha pessoal de uma leitura de casal.',
 'O arcano 6 sempre fala de romance?',
 'O tema do 6 é a escolha entre coisas que têm valor para você. Imagine que recebeu uma proposta para trabalhar em outra cidade. Você quer aprender com a nova equipe e também quer acompanhar de perto o crescimento de um sobrinho. As duas vontades fazem sentido. A leitura começa quando você dá nome ao que perderia com cada opção.',
 'Como o 6 aparece no centro',
 'O dia de nascimento é 1. O centro só chega a 6 depois que a base entra na soma. Nesse mesmo mapa, o coração vale 7 e o ponto do dinheiro vale 5. Antes de interpretar qualquer um deles, confira a posição.',
 'Escolher junto sem adivinhar a resposta',
 'Um casal tem um sábado livre. Uma pessoa quer descansar e a outra quer encontrar amigos. Cada uma escreve o que gostaria de preservar naquele dia. Talvez uma precise dormir até mais tarde e a outra queira apresentar o parceiro a um amigo que está de passagem. Com esse detalhe, já dá para combinar uma visita à tarde.',
 'Por que aparecem dois números 6?',
 'A sequência é 6 → 6 → 18. O primeiro 6 é uma das parcelas. O segundo é o resultado da soma das pontas, reduzida a 6. Para explorar essa posição, compare dois usos possíveis para o mesmo dinheiro e anote qual compromisso teria de esperar em cada caso.',
 'Ter o 6 no coração indica casamento?',
 'Uma data não informa se alguém vai se casar. O mapa pessoal usa uma data só. A <a href="/pt-br/compatibilidade/">matriz de compatibilidade</a> combina duas datas e oferece perguntas para conversar sobre as escolhas de cada pessoa.'
 ],
 7:[
 'Localize O Carro no mapa e confira o cálculo do 7 em três posições. Explore como definir uma direção, combinar o ritmo e perceber a hora de parar.',
 'Para onde vai O Carro?',
 'O 7 coloca em discussão a diferença entre estar ocupado e avançar. Pense em quem quer mudar de emprego e passa a semana ajustando as cores do currículo. Se a meta era conseguir uma entrevista, qual ação aproximaria essa pessoa de uma conversa com alguém que está contratando?',
 'Como calcular o 7 no centro da matriz',
 'Aqui o centro é 7, embora o dia seja 6. O número sugere uma pergunta sobre direção. Escreva uma meta que outra pessoa consiga reconhecer quando estiver concluída. “Mandar duas candidaturas até sexta” permite conferir o avanço com mais facilidade do que “cuidar da carreira”.',
 'Quando cada um quer seguir num ritmo',
 'Na linha 9 → 7 → 16, o coração é o ponto do meio. Imagine que uma pessoa já quer marcar a mudança e a outra ainda está conhecendo os bairros. Experimentem separar duas decisões. Qual bairro visitar primeiro? Em que data vocês vão decidir se querem se mudar? Um passeio não precisa valer como compromisso.',
 'Um limite para saber quando parar',
 'Você está montando um espaço para trabalhar em casa. Antes de pesquisar mais uma cadeira, escreva os três requisitos que ela precisa cumprir. Se já encontrou uma opção que atende aos três, o que espera descobrir com mais uma hora de pesquisa?',
 'Qual é a diferença entre O Carro e A Força?',
 'O 7 ajuda a escolher o destino e o próximo passo. O <a href="/pt-br/arcanos/11/">11, A Força</a>, ajuda a pensar no esforço que você consegue manter. Dá para ter uma meta clara e ainda precisar diminuir o ritmo.'
 ],
 10:[
 'Entenda o arcano 10 no centro, no coração e no dinheiro. Confira por que a conta termina em 10 e use a Roda da Fortuna para observar situações que se repetem.',
 'O que significa a Roda da Fortuna?',
 'O 10 ajuda a observar ciclos. Imagine que toda sexta-feira você precisa ficar até mais tarde para terminar um relatório. Volte um pouco na semana. Em que dia chegaram os dados nas últimas três vezes? Talvez o atraso que aparece na sexta comece com um pedido enviado tarde na quarta.',
 'Por que o centro dá 10 e não 1?',
 'A soma final é 28. Somando 2 e 8, você chega a 10. Como o método mantém os valores de 1 a 22, a conta termina aí. Se outro mapa mostra 1, confira se ele reduz todos os resultados a um único algarismo.',
 'Quando uma conversa volta ao mesmo ponto',
 'A linha é 18 → 10 → 10. Um 10 marca o coração e o outro é a ponta compartilhada com a linha do dinheiro. Se a discussão sobre visitas se repete todo feriado, observe quando os convites são feitos. Que tal combinar uma data para conversar antes de responder à família?',
 'O que se repete no orçamento?',
 'Aqui as pontas da linha valem 5 e o ponto central da linha vale 10. Pense em uma despesa que parece inesperada, mas volta todo ano, como a renovação de uma assinatura. Procure a última cobrança e marque a data em que deseja rever o serviço. O nome “Fortuna” não prevê ganhos.',
 'O 10 indica quando a sorte vai mudar?',
 'A posição não fornece uma data para acontecimentos futuros. Para comparar duas leituras, observe o que se repete com o 10 e o que ainda precisa ser confirmado com o <a href="/pt-br/arcanos/18/">18, A Lua</a>.'
 ]
};
export function brazilGuides(names,route){
 const format=new Intl.DateTimeFormat('pt-BR',{timeZone:'UTC',dateStyle:'long'});
 return Object.entries(positions).map(([n,examples])=>{
  const [desc,heading,intro,center,cp,love,lp,money,mp,question,answer]=copy[n];
  const worked=examples.map(([date,key,a,b])=>{
   const day=format.format(new Date(date));
   return '<div class="worked"><strong><time datetime="'+date+'">'+day+'</time></strong><p>'+
    (key==='E'?'Base · '+a+'<br>Centro · '+b:(key==='Love'?'Coração':'Dinheiro')+' · '+a)+'</p></div>';
  });
  return [route('/arcana-'+n+'/','pt-BR'),'Arcano '+n+' na Matriz do Destino · '+names[n-1],desc,heading,`
   <p>${intro}</p>
   <h2>${center}</h2>
   <p>Teste a data abaixo na <a href="/pt-br/">calculadora da Matriz do Destino</a>. Janeiro vale 1 e o ano de 1990 dá 1 + 9 + 9 + 0 = 19. Some dia, mês e ano para achar a base. Depois inclua a base na soma.</p>
   ${worked[0]}<p>${cp}</p>
   <h2>Arcano ${n} na linha do amor</h2><h3>${love}</h3>
   <p>Na <a href="/pt-br/linha-do-amor/">linha do amor</a>, some os dois extremos para conferir o coração. Se o total passar de 22, some os algarismos.</p>
   ${worked[1]}<p>${lp}</p>
   <h2>Arcano ${n} na linha do dinheiro</h2><h3>${money}</h3>
   ${worked[2]}<p>${mp}</p>
   <details><summary>${question}</summary><p>${answer}</p></details>`];
 });
}

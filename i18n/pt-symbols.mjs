// Numbering follows the site's digit-sum method, including Justice 8 and Strength 11.
export const symbols = [null,...`O Mago|iniciativa|Que recurso você já tem para dar o primeiro passo?
A Sacerdotisa|intuição|O que você percebe quando faz uma pausa antes de responder?
A Imperatriz|cuidado|Que ideia precisa de atenção regular para crescer?
O Imperador|estrutura|Que limite tornaria sua rotina mais fácil?
O Hierofante|aprendizado|Qual ensinamento ainda faz sentido para você?
Os Enamorados|escolha|Qual das opções combina melhor com seus valores?
O Carro|direção|Que objetivo merece sua atenção nesta semana?
A Justiça|equilíbrio|Que ponto de vista ainda falta ouvir?
O Eremita|reflexão|O que fica mais claro quando você se afasta um pouco?
A Roda da Fortuna|mudança|Que hábito você gostaria de interromper no próximo ciclo?
A Força|paciência|Como você pode insistir sem se cobrar tanto?
O Enforcado|perspectiva|O que mudaria se você olhasse a situação por outro ângulo?
A Morte|transformação|Que etapa terminou e o que você quer levar dela?
A Temperança|moderação|Que pequeno ajuste deixaria seu ritmo mais sustentável?
O Diabo|apego|Que compromisso você mantém apenas por hábito?
A Torre|revisão|Que suposição vale conferir antes de refazer o plano?
A Estrela|esperança|Que gesto de hoje aproxima você de um sonho antigo?
A Lua|incerteza|O que é fato e o que ainda é uma hipótese?
O Sol|clareza|Que conquista você gostaria de compartilhar?
O Julgamento|reavaliação|Que decisão merece uma segunda análise?
O Mundo|conclusão|O que falta para encerrar este projeto?
O Louco|descoberta|Que experiência pequena você pode tentar sem se comprometer demais?`.split('\n').map(row=>row.split('|'))];

export const points = {
 E:'Centro',D2:'Cauda 1',D1:'Cauda 2',D:'Base',A:'Dia',B:'Mês',C:'Ano',
 F:'Superior esquerdo',G:'Superior direito',H:'Inferior direito',I:'Inferior esquerdo'
};
export const contexts = {
 E:'Pense em uma escolha que se repete na sua rotina.',
 D2:'Identifique o início de uma situação que costuma se repetir.',
 D1:'Observe sua reação habitual nessa situação.',
 D:'Imagine um desfecho diferente para a próxima vez.',
 A:'Lembre de como você começa uma tarefa.',
 B:'Escolha uma prioridade para este mês.',
 C:'Pense em uma habilidade que você quer desenvolver.',
 F:'Compare seu primeiro impulso com sua prioridade.',
 G:'Observe como você transforma uma ideia em prática.',
 H:'Reveja o resultado de uma decisão recente.',
 I:'Considere o que você faria diferente ao recomeçar.'
};
export const pairs = [
 ['E','Centro','Se um plano mudar amanhã, o que cada pessoa gostaria de preservar?'],
 ['Love','Coração','Depois de um dia difícil, você prefere companhia, conselhos ou silêncio?'],
 ['Money','Dinheiro','Sobre quais compras vocês preferem conversar antes de decidir?'],
 ['X','Equilíbrio','Como combinar uma saída no fim de semana com a vontade de economizar?'],
 ['D2','Cauda 1','Qual é o primeiro sinal de um desentendimento recorrente?'],
 ['D1','Cauda 2','Como cada pessoa percebe a reação da outra?'],
 ['D','Cauda 3','O que vocês podem tentar para terminar a conversa de outra forma?'],
 ['A','Dia','Ao iniciar um projeto, quem prefere planejar e quem prefere experimentar?']
];

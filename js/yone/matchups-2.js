/* Yone mid: fichas Difícil e Muito difícil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.YONE_MU = window.YONE_MU || [];
window.YONE_MU.push(

/* ---------- Difícil ---------- */
{ id: 'twistedfate', nome: 'Twisted Fate', dd: 'TwistedFate', dif: 4, wr: 49.6, jogos: 534, tipo: 'Mago de roam',
  alerta: '**49,6% é praticamente 50%.** Na lane você costuma ser favorito; a cor laranja vem do jogo inteiro (roam do TF).',
  resumo: 'Você ganha a lane, mas o TF ganha o mapa com o R. O win rate baixo vem dos ganks dele nas outras lanes.',
  cuidado: [
    '[W] (carta dourada): **stun** de ponto e clique.',
    '[R]: teleporte para qualquer lugar do mapa.',
    '[Q]: farma a wave de longe.'],
  jogar: [
    'Troque quando ele não tiver a carta dourada.',
    'Empurre a wave: assim ele perde farm se for roamar.',
    'Avise o time quando o R dele estiver pronto (lvl 6).',
    'Vá junto quando ele usar o R.'],
  janela: 'Sem a **carta dourada**, ele não te para.',
  cedo: { seq: 'ele trava vermelha/azul → E → Q3 → AA → W → AA → Q', obs: 'Lane fraca dele: pressione.' },
  combo: { seq: 'sem a dourada → E → R → AA → Q → W → AA', obs: 'Ele morre fácil se você chegar nele.' },
  runas: 'Lethal Tempo + Ignite. Flash + Teleporte é bom para acompanhar o R dele.' },

{ id: 'zoe', nome: 'Zoe', dd: 'Zoe', dif: 4, wr: 49.6, jogos: 256, tipo: 'Maga de poke',
  resumo: 'Zoe te faz dormir e explode o Q de longe. Fique atrás dos minions até a bolha sair.',
  cuidado: [
    '[E] (bolha): te faz **dormir**. O dano seguinte é dobrado.',
    '[Q]: dano maior quanto mais longe ele viaja.',
    '[R]: salto curto que volta.'],
  jogar: [
    'Fique atrás dos minions contra a bolha.',
    'Espere a bolha sair e entre com E → Q3.',
    'Ela não tem fuga real: o R volta ao ponto de saída.',
    'Maw of Malmortius é bom contra ela.'],
  janela: 'Com a **bolha (E)** em recarga.',
  cedo: { seq: 'bolha fora → E → Q3 → AA → W → AA → Q', obs: 'Com a bolha pronta, fique atrás da wave.' },
  combo: { seq: 'bolha fora → E → R → AA → Q → W → AA', obs: 'Ela volta com o R: termine o combo onde ela vai cair.' },
  runas: 'Fleet Footwork + Doran\'s Shield. Maw of Malmortius.' },

{ id: 'kassadin', nome: 'Kassadin', dd: 'Kassadin', dif: 4, wr: 49.6, jogos: 383, tipo: 'Assassino de escala',
  alerta: '**49,6% é praticamente 50%.** Na lane você costuma ser favorito; a cor laranja vem do jogo inteiro (escala do Kassadin).',
  resumo: 'Kassadin é fraco no começo e muito forte no late. Ele resiste a dano mágico, e metade do seu dano é mágico.',
  cuidado: [
    '**Passivo**: reduz o **dano mágico** que ele recebe.',
    '[Q]: escudo contra dano mágico.',
    '[R]: teleporte. Depois do 6 ele te persegue e foge.'],
  jogar: [
    'Pressione antes do 6: ele não tem como trocar.',
    'Tome a lane e as placas antes do lvl 11/16.',
    'Depois do 6, cuidado com a velocidade dele.',
    'Lord Dominik\'s não é necessário: ele não tem muita armadura.'],
  janela: 'Antes do lvl 6, ele não tem fuga.',
  cedo: { seq: 'E → Q3 → AA → W → AA → Q → Ignite', obs: 'Kill se ele estiver abaixo de ~50%*. Antes do 6 ele não troca de volta.' },
  combo: { seq: 'R dele fora → E → R → AA → Q → W → AA', obs: 'Depois do 6 ele foge com o R: entre quando ele usar.' },
  runas: 'Lethal Tempo + Ignite. Feche o jogo cedo.' },

{ id: 'zed', nome: 'Zed', dd: 'Zed', dif: 4, wr: 48.7, jogos: 581, tipo: 'Assassino AD',
  resumo: 'Você conhece o Zed. Ele te pokeia com W → E → Q e tenta te matar no 6 com o R. Escudo da W e Exhaust anulam o burst dele.',
  cuidado: [
    '[W] + [Q]: poke de longe com as sombras.',
    '[R]: fica intocável e marca você. A marca estoura depois de 3 s.',
    'Ele tem Ignite quase sempre.'],
  jogar: [
    'Fique atrás dos minions contra os shurikens.',
    'Quando ele der o R, use a W para o escudo comer o burst.',
    'Exhaust **depois** que ele cair do R.',
    'Death\'s Dance ajuda muito. Plated Steelcaps só se ele estiver muito à frente.'],
  janela: 'Com a **W** dele em recarga, ele não tem fuga (você sabe disso).',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q', obs: 'Sem a W, o Zed não troca nem foge.' },
  combo: { seq: 'ele dá R → Exhaust → E → Q3/R nele → AA → Q → W no estouro (~3 s depois do R dele)', obs: 'Exhaust quando ele cair do R. A W é para o estouro da marca, não para o começo. Com o R dele gasto, a luta é sua.' },
  runas: 'Lethal Tempo + Exhaust. Death\'s Dance. Plated Steelcaps só se ele estiver à frente.' },

{ id: 'vladimir', nome: 'Vladimir', dd: 'Vladimir', dif: 4, wr: 48.0, jogos: 327, tipo: 'Mago de escala',
  resumo: 'Vladimir é fraco no começo, cura muito e desvia de tudo com a poça. Pressione cedo e corte a cura.',
  cuidado: [
    '[W] (poça): fica **intocável**. Desvia do Q3 e do R.',
    '[Q]: cura e dano. Com a barra cheia, cura mais.',
    '[R]: aumenta o dano que você leva.'],
  jogar: [
    'Pressione no lvl 1–5: ele é fraco.',
    'Espere a poça antes do Q3 e do R.',
    'Ignite e Mortal Reminder cortam a cura.',
    'Feche o jogo cedo.'],
  janela: 'A **poça (W)** tem recarga longa.',
  cedo: { seq: 'poça fora → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Ele é fraco no começo: troque sempre.' },
  combo: { seq: 'poça fora → Ignite → E → R → AA → Q → W', obs: 'Com a poça pronta, ele desvia do R.' },
  runas: 'Lethal Tempo + Ignite. Mortal Reminder.' },

/* ---------- Muito difícil ---------- */
{ id: 'aurora', nome: 'Aurora', dd: 'Aurora', dif: 5, wr: 47.5, jogos: 257, tipo: 'Maga de mobilidade',
  resumo: 'Aurora te empurra, fica invisível e prende você dentro do R. Ela é difícil de pegar.',
  cuidado: [
    '[E]: empurra você para trás e dá lentidão.',
    '[W]: salto + **camuflagem**. Ela some.',
    '[R]: área onde quem tenta sair **volta para o outro lado**. Não lute dentro dela.'],
  jogar: [
    'Fique fora da área do R dela.',
    'Espere a W dela sair antes de entrar.',
    'A W (sua) e o R acertam área: dá para acertar ela camuflada.',
    'Exhaust no combo dela.'],
  janela: 'Com o **W (salto)** dela em recarga.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E dela pronto, ela te empurra para longe.' },
  combo: { seq: 'W dela fora → E → R → AA → Q → W', obs: 'Se ela der o R, saia antes que ele termine de cair.' },
  runas: 'Fleet Footwork + Exhaust. Tenacidade.' },

{ id: 'katarina', nome: 'Katarina', dd: 'Katarina', dif: 5, wr: 47.3, jogos: 514, tipo: 'Assassina AP',
  resumo: 'Katarina reseta com cada abate e explode tudo no R. O seu Q3 e o R cancelam o R dela.',
  cuidado: [
    'Adagas no chão: quando ela pega, dá dano em área.',
    '[E]: teleporte até qualquer unidade.',
    '[R]: gira e dá muito dano. Pode ser cancelado com CC.'],
  jogar: [
    'Não fique em cima das adagas.',
    'Use o **Q3** ou o **R** para cancelar o R dela.',
    'Use a W no burst.',
    'Exhaust anula o dano dela.'],
  janela: 'Com o **E** dela em recarga, ela não te alcança.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q', obs: 'Ela precisa chegar perto: puna quando ela vier.' },
  combo: { seq: 'ela dá R → Q3 → R → AA → Q → W → Exhaust', obs: 'Guarde o Q3 para o R dela.' },
  runas: 'Lethal Tempo + Exhaust. Maw of Malmortius.' },

{ id: 'annie', nome: 'Annie', dd: 'Annie', dif: 5, wr: 47.1, jogos: 238, tipo: 'Maga de burst',
  resumo: 'Annie tem stun de ponto e clique com o passivo. Contra corpo a corpo, ela pune toda entrada.',
  cuidado: [
    '**Passivo**: a cada 4 habilidades, a próxima **atordoa**. Quando ela brilha, o stun está pronto.',
    '[E]: escudo que devolve dano a quem bate nela.',
    '[R]: Tibbers com stun em área.'],
  jogar: [
    'Com o brilho (stun pronto), não entre.',
    'Espere ela gastar o stun na wave.',
    'Não bata nela com o escudo do E ativo.',
    'Tenacidade e Mercury\'s Treads ajudam.'],
  janela: 'Sem o **stun** do passivo pronto.',
  cedo: { seq: 'ela gasta o stun → E → Q3 → AA → W → AA → Q', obs: 'Com o brilho, só farme.' },
  combo: { seq: 'sem stun → E → R → AA → Q → W → AA', obs: 'O R dela te trava: fique acima de ~50%*.' },
  runas: 'Fleet Footwork + Shield Bash. Tenacidade. Maw of Malmortius.' },

{ id: 'ekko', nome: 'Ekko', dd: 'Ekko', dif: 5, wr: 47.0, jogos: 443, tipo: 'Assassino AP',
  resumo: 'Ekko tem stun em área, mobilidade e volta no tempo com o R. É difícil matar ele.',
  cuidado: [
    '[W]: área que **atordoa** depois de um tempo.',
    '[E]: dash e ataque de longe.',
    '[R]: volta no tempo e **cura**.'],
  jogar: [
    'Saia da W dele antes do stun.',
    'Lute quando o R dele estiver em recarga.',
    'Não persiga com o R dele pronto: ele volta no tempo e cura.',
    'Maw of Malmortius é bom contra ele.'],
  janela: 'Com o **R** em recarga, ele não volta.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q', obs: 'Troca curta e saia.' },
  combo: { seq: 'R dele fora → E → R → AA → Q → W → AA', obs: 'Com o R dele pronto, ele cura e foge.' },
  runas: 'Lethal Tempo + Exhaust. Maw of Malmortius.' },

{ id: 'anivia', nome: 'Anivia', dd: 'Anivia', dif: 5, wr: 46.5, jogos: 155, tipo: 'Maga de controle',
  resumo: 'Anivia tem parede, stun e o ovo. Ela corta os seus dashes e resiste a uma morte.',
  cuidado: [
    '[W] (parede): corta o seu caminho andando e a sua fuga a pé. O Q3 atravessa.',
    '[Q]: stun em área.',
    '**Passivo** (ovo): ela renasce uma vez.'],
  jogar: [
    'Espere o Q dela sair antes de entrar.',
    'O Q3 passa pela parede dela, mas a parede corta a sua volta andando: não entre sem o E para voltar.',
    'Lute antes do lvl 6: depois do R ela fica muito forte.',
    'Mercury\'s Treads e tenacidade ajudam.'],
  janela: 'Com o **Q (stun)** em recarga.',
  cedo: { seq: 'Q dela fora → E → Q3 → AA → W → AA → Q', obs: 'Só troca: matar no lvl 3 é difícil por causa do ovo.' },
  combo: { seq: 'Q e W dela fora → E → R → AA → Q → W', obs: 'Kill só com o ovo em recarga.' },
  runas: 'Fleet Footwork + Teleporte. Tenacidade.' },

{ id: 'vex', nome: 'Vex', dd: 'Vex', dif: 5, wr: 46.4, jogos: 250, tipo: 'Maga de burst',
  resumo: 'A Vex pune quem usa dash. Q3, E e R são dashes: cada um te deixa marcado para o medo dela.',
  cuidado: [
    '**Passivo**: o próximo golpe dela dá **medo** em área.',
    'Usar dash perto dela te marca. A marca alimenta o passivo.',
    '[W]: escudo e medo em área.'],
  jogar: [
    'Não use dash perto dela.',
    'Lute quando o passivo dela estiver em recarga.',
    'Troque com auto e Q, não com o Q3.',
    'Tenacidade ajuda.'],
  janela: 'Com o **passivo (medo)** em recarga.',
  cedo: { seq: 'medo fora → AA → Q → AA → W', obs: 'Com o medo pronto, só farme.' },
  combo: { seq: 'medo fora → E → R → AA → Q → W', obs: 'O R da Vex reseta: não deixe ela matar alguém.' },
  runas: 'Fleet Footwork + Shield Bash. Tenacidade.' },

{ id: 'ahri', nome: 'Ahri', dd: 'Ahri', dif: 5, wr: 46.1, jogos: 805, tipo: 'Maga de mobilidade',
  resumo: 'Ahri tem charme e 3 dashes no R. Ela desvia do seu R e te pune com o charme.',
  cuidado: [
    '[E] (charme): te puxa até ela.',
    '[R]: **3 dashes**. Ela desvia do seu R.',
    '[Q]: dano de ida e volta.'],
  jogar: [
    'Fique atrás dos minions contra o charme.',
    'Espere o R dela sair antes de dar o seu R.',
    'Use a W no burst dela.',
    'Exhaust no combo.'],
  janela: 'Com o **charme** em recarga.',
  cedo: { seq: 'charme fora → E → Q3 → AA → W → AA → Q', obs: 'Com o charme pronto, fique atrás dos minions.' },
  combo: { seq: 'charme e R dela fora → E → R → AA → Q → W', obs: 'Não dê R com os 3 dashes dela prontos.' },
  runas: 'Lethal Tempo + Exhaust. Maw of Malmortius.' },

{ id: 'akshan', nome: 'Akshan', dd: 'Akshan', dif: 5, wr: 46.0, jogos: 348, tipo: 'Atirador',
  resumo: 'Akshan te bate de longe e foge com o E. Ele kita você o tempo todo.',
  cuidado: [
    '**Passivo**: 3 acertos dão dano extra e escudo.',
    '[E]: se balança e foge.',
    '[R]: execute de longe.'],
  jogar: [
    'Fique atrás dos minions contra o bumerangue.',
    'Espere o E dele sair.',
    'Use a W quando ele te atacar.',
    'Plated Steelcaps é bom contra ele.'],
  janela: 'Com o **E** em recarga, ele não foge.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E dele pronto, ele te kita.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W', obs: 'Fique acima do limite do R dele.' },
  runas: 'Fleet Footwork + Doran\'s Shield. Plated Steelcaps.' },

{ id: 'lissandra', nome: 'Lissandra', dd: 'Lissandra', dif: 5, wr: 45.0, jogos: 429, tipo: 'Maga de controle',
  resumo: 'Lissandra tem root em área, congela você com o R e é ótima contra quem entra. Sobreviva e jogue pelo mapa.',
  cuidado: [
    '[W]: **root** em área em volta dela.',
    '[R]: congela você ou ela mesma.',
    '[E]: garra que ela usa para entrar ou fugir.'],
  jogar: [
    'Não entre com o W dela pronto.',
    'Mercurial Scimitar e tenacidade ajudam.',
    'Jogue para escalar.',
    'Ela pune quem entra: deixe ela vir.'],
  janela: 'Com o **W (root)** em recarga.',
  cedo: { seq: 'W dela fora → AA → Q → AA → W', obs: 'Troca curta.' },
  combo: { seq: 'W e R dela fora → E → R → AA → Q → W', obs: 'Com o R dela pronto, você fica congelado.' },
  runas: 'Fleet Footwork + Teleporte. Tenacidade. Mercurial Scimitar.' },

{ id: 'taliyah', nome: 'Taliyah', dd: 'Taliyah', dif: 5, wr: 43.3, jogos: 171, tipo: 'Maga de controle',
  resumo: 'A pior matchup do Yone. O E dela atordoa quem passa de dash pelo campo de pedras, e o seu kit inteiro é dash.',
  cuidado: [
    '[E] (campo de pedras): **atordoa** quem usa dash nele. Q3, E e R são dashes.',
    '[W]: arremessa você.',
    '[R]: parede para roam e para cortar fuga.'],
  jogar: [
    'Nunca use dash no campo de pedras.',
    'Espere as pedras sumirem antes de entrar.',
    'Jogue para o mapa: ela roama muito.',
    'Flash + Teleporte.'],
  janela: 'Sem o **campo de pedras** no chão e com o E em recarga.',
  cedo: { seq: 'E dela fora → AA → Q → AA', obs: 'Troca curta. Não use dash nas pedras.' },
  combo: { seq: 'E dela fora → E → R → AA → Q → W', obs: 'Só com as pedras fora do chão.' },
  runas: 'Fleet Footwork + Teleporte. Tenacidade.' }
);

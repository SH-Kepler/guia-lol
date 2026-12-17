/* Hwei mid: fichas Muito fácil e Fácil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.HWEI_MU = window.HWEI_MU || [];
window.HWEI_MU.push(

/* ---------- Muito fácil ---------- */
{ id: 'malphite', nome: 'Malphite', dd: 'Malphite', dif: 1, wr: 64.9, jogos: 111, tipo: 'Tanque',
  resumo: 'Malphite mid não te alcança na lane. Pokeie e guarde o tema E para o R dele.',
  alerta: '**Só 111 partidas.** O 65% está exagerado: trate como Fácil.',
  cuidado: [
    '[Q]: rocha que rouba velocidade.',
    '[R]: avança e **arremessa** em área. Não para com medo depois que começa.',
    'Ele compra armadura, não resistência mágica, no começo.'],
  jogar: [
    'Pokeie com [QQ] e [QE] sempre.',
    'Fique fora do alcance do R dele (1000*).',
    'Em teamfight, espere o R dele e use o [EE] onde ele caiu.',
    'Farme e faça roam com a [WQ].'],
  janela: 'A lane toda: ele não tem como trocar de longe.',
  cedo: { seq: 'QQ', obs: 'Poke livre.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill só com o jungler: ele é tanque.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'sion', nome: 'Sion', dd: 'Sion', dif: 1, wr: 62.7, jogos: 257, tipo: 'Tanque',
  resumo: 'Sion mid é lento e carrega o Q. O medo (EQ) interrompe o Q carregado.*',
  cuidado: [
    '[Q]: golpe carregado que **arremessa**.',
    '[E]: lentidão e menos armadura.',
    '[R]: corre até o seu time.'],
  jogar: [
    'Pokeie com [QQ]: ele não troca de longe.',
    'Quando ele carregar o Q, saia da frente ou use o [EQ].',
    'Avise o time quando ele usar o R.',
    'Ele fica tanque: Cryptbloom no late.'],
  janela: 'A lane toda.',
  cedo: { seq: 'QQ', obs: 'Poke livre.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill só com o jungler.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'ezreal', nome: 'Ezreal', dd: 'Ezreal', dif: 1, wr: 57.9, jogos: 1492, tipo: 'Atirador',
  resumo: 'Ezreal mid te pokeia, mas o seu poke dá mais dano. Sem o blink (E), ele morre no raio.',
  cuidado: [
    '[Q]: poke de longe. Fique atrás dos minions.',
    '[E]: blink para fugir.',
    '[R]: dano global para finalizar.'],
  jogar: [
    'O [QQ] para no primeiro inimigo: mire com os minions fora do caminho.',
    'Depois do blink dele, [EQ] → [QW].',
    'O [EW] pega ele mesmo depois do blink.*',
    'Ele tem pouca vida: o R + [QW] mata.'],
  janela: 'Com o **E** (blink) dele em recarga.',
  cedo: { seq: 'QQ → QE', obs: 'Você ganha a troca de poke.' },
  combo: { seq: 'blink fora → EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'azir', nome: 'Azir', dd: 'Azir', dif: 1, wr: 57.8, jogos: 767, tipo: 'Mago de escala',
  resumo: 'Azir tem menos alcance que você. Pokeie de fora do alcance dos soldados.',
  cuidado: [
    'Soldados (W): batem em área onde ele mandar.',
    '[E]: dash até um soldado.',
    '[R]: parede de soldados que te **empurra**.'],
  jogar: [
    'Fique fora do alcance dos soldados e pokeie.',
    'O dash dele (E) vai para o soldado: jogue o [EW] perto do soldado.',
    'Ele escala: pressione cedo.',
    'O [QW] pega ele parado mandando soldado.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'De fora do alcance dos soldados.' },
  combo: { seq: 'EQ → R → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'pantheon', nome: 'Pantheon', dd: 'Pantheon', dif: 1, wr: 57.7, jogos: 189, tipo: 'Lutador de early',
  resumo: 'Pantheon pula em você com a W. O medo (EQ) responde, e o seu poke ganha de longe.',
  alerta: '**Só 189 partidas.**',
  cuidado: [
    '[W]: salto com **stun**.',
    '[E]: escudo que bloqueia dano **da frente**.',
    '[Q]: lança de longe.'],
  jogar: [
    'Fique fora do alcance da W.',
    'Quando ele pular, [EQ] e saia com a [WQ].',
    'Não jogue o poke no escudo (E) dele: espere acabar.',
    'Depois do 6, cuidado com o R dele no seu bot.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'ele pula → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'sylas', nome: 'Sylas', dd: 'Sylas', dif: 1, wr: 56.1, jogos: 1843, tipo: 'Lutador AP',
  resumo: 'Sylas precisa chegar perto. Com o tema E guardado, ele não entra.',
  cuidado: [
    '[E]: dash e corrente que puxa ele até você.',
    '[W]: salta em você e cura.',
    '[R]: rouba o seu R (lentidão em área).'],
  jogar: [
    'Guarde o [EQ] para quando ele der o E.',
    'Pokeie quando ele for pegar farm.',
    'Morellonomicon se ele curar muito.',
    'Zhonya se ele estiver forte.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke; não deixe ele chegar.' },
  combo: { seq: 'ele entra → EQ → QW → QQ', obs: 'Medo antes da cura dele.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'malzahar', nome: 'Malzahar', dd: 'Malzahar', dif: 1, wr: 55.8, jogos: 1440, tipo: 'Mago de controle',
  resumo: 'Malzahar tem um passivo que reduz dano e ignora CC. Tire com o QQ e pokeie.',
  cuidado: [
    '**Passivo**: reduz muito o dano e ignora CC até levar um golpe.',
    '[R]: **supressão** de ponto e clique.',
    '[Q]: **silêncio** em área.'],
  jogar: [
    'Tire o passivo com o [QQ] ou um auto antes do combo.',
    'Fique fora do alcance do R dele (700*).',
    'Banshee\'s Veil contra o R.',
    'Ele empurra muito: limpe com o [QE].'],
  janela: 'Com o **passivo** dele tirado.',
  cedo: { seq: 'AA ou QQ → EQ', obs: 'Primeiro o passivo.' },
  combo: { seq: 'passivo fora → EW → QW → QQ', obs: 'Ele não tem fuga.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'swain', nome: 'Swain', dd: 'Swain', dif: 1, wr: 55.7, jogos: 203, tipo: 'Mago de luta longa',
  resumo: 'Swain quer luta longa perto. De longe, você ganha.',
  cuidado: [
    '[E]: garra que volta e te **prende**.',
    '[R]: drena vida em volta dele.',
    '[W]: área de longe com lentidão.'],
  jogar: [
    'Desvie do E.',
    'Fique longe no R dele: pokeie de fora.',
    'Morellonomicon contra a cura.',
    'O [QW] pega ele parado no R.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'viktor', nome: 'Viktor', dd: 'Viktor', dif: 1, wr: 55.0, jogos: 2994, tipo: 'Mago de controle',
  resumo: 'Viktor tem menos alcance que o seu poke. Fique fora do laser e da W dele.',
  cuidado: [
    '[E]: laser em linha.',
    '[W]: campo que **atordoa** quem ficar dentro.',
    '[R]: tempestade que te segue.'],
  jogar: [
    'Pokeie de fora do alcance do laser.',
    'Saia do campo da W rápido ([WQ]).',
    'Ele não tem dash: o [EW] e o [QW] pegam.',
    'Banshee\'s Veil se ele estiver forte.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'De longe.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'lissandra', nome: 'Lissandra', dd: 'Lissandra', dif: 1, wr: 54.9, jogos: 1639, tipo: 'Maga de controle',
  resumo: 'Lissandra precisa chegar perto para a W. Pokeie de longe.',
  cuidado: [
    '[W]: **raiz** em volta dela.',
    '[E]: garra; ela se teleporta.',
    '[R]: te **congela** ou fica imune.'],
  jogar: [
    'Fique fora do alcance da W e do E.',
    'Quando ela se teleportar perto, [EQ].',
    'Banshee\'s Veil contra o R.',
    'Pokeie sempre.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'EQ → R → QW', obs: 'Se ela der R nela mesma, espere acabar.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'galio', nome: 'Galio', dd: 'Galio', dif: 1, wr: 54.8, jogos: 1407, tipo: 'Tanque AP',
  resumo: 'Galio tem resistência mágica, mas não te alcança. Farme, pokeie e faça roam.',
  cuidado: [
    '[W]: reduz o dano mágico e te **provoca**.',
    '[E]: dash que te **arremessa**.',
    '[R]: cai do céu em um aliado.'],
  jogar: [
    'Fique fora do alcance do E.',
    'Quando ele der o E, [EQ] no fim do dash.*',
    'Cryptbloom ou Void Staff contra a resistência dele.',
    'Avise o time quando ele usar o R.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Sem kill fácil.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill só com o jungler.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'cassiopeia', nome: 'Cassiopeia', dd: 'Cassiopeia', dif: 1, wr: 54.8, jogos: 376, tipo: 'Maga de luta longa',
  resumo: 'Cassiopeia quer luta perto. De longe, o seu poke ganha.',
  cuidado: [
    '[R]: se você estiver **de frente**, **atordoa**.',
    '[E]: dano alto em alvo envenenado.',
    '[Q]: veneno em área.'],
  jogar: [
    'Fique fora do alcance do Q dela.',
    'Vire de costas quando ela chegar com o R pronto.',
    'Ela não tem dash: o [EW] e o [QW] pegam.',
    'Pokeie sempre.'],
  janela: 'A lane toda, de longe.',
  cedo: { seq: 'QQ', obs: 'Fora do Q dela.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'vex', nome: 'Vex', dd: 'Vex', dif: 1, wr: 54.7, jogos: 835, tipo: 'Maga de controle',
  resumo: 'Vex pune dash, mas você não tem dash. Pokeie de fora do alcance dela.',
  cuidado: [
    '**Passivo (Doom)**: a próxima habilidade dela dá **medo**.',
    '[R]: projétil longo e avanço até você.',
    '[W]: escudo e onda em volta dela.'],
  jogar: [
    'Você tem mais alcance: pokeie com [QQ].',
    'Quando ela chegar com o R, [EQ].',
    'Zhonya contra o all-in dela no late.',
    'Fique longe para o medo dela não pegar.'],
  janela: 'Logo depois que ela **gastar o Doom**.',
  cedo: { seq: 'QQ', obs: 'De longe.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'irelia', nome: 'Irelia', dd: 'Irelia', dif: 1, wr: 54.6, jogos: 720, tipo: 'Lutadora',
  resumo: 'Irelia precisa saltar nos minions até você. O medo (EQ) pega ela quando chegar.',
  cuidado: [
    '[Q]: salta em você e nos minions com pouca vida.',
    '[E]: **stun** entre as duas lâminas.',
    '[W]: reduz o dano que ela toma.'],
  jogar: [
    'Não deixe minion com pouca vida perto de você ([QE] limpa).',
    'Quando ela chegar com o Q, [EQ].',
    'Desvie das lâminas do E.',
    'Zhonya contra o all-in.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ → QE', obs: 'Poke e wave limpa.' },
  combo: { seq: 'ela entra → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte.' },

/* ---------- Fácil ---------- */
{ id: 'ryze', nome: 'Ryze', dd: 'Ryze', dif: 2, wr: 54.4, jogos: 873, tipo: 'Mago de escala',
  resumo: 'Ryze precisa chegar perto para a W. Pokeie de longe e pressione cedo.',
  cuidado: [
    '[W]: **raiz** de ponto e clique.',
    '[Q]: poke em linha.',
    '[R]: portal com o time.'],
  jogar: [
    'Fique fora do alcance da W.',
    'Pokeie com [QQ].',
    'Avise o time quando ele usar o R.',
    'Ele escala: pressione cedo.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'De longe.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'jayce', nome: 'Jayce', dd: 'Jayce', dif: 2, wr: 54.4, jogos: 204, tipo: 'Lutador de longe',
  resumo: 'Jayce tem poke forte com o canhão. O seu poke dá mais dano em área.',
  cuidado: [
    '**Canhão**: Q pelo portal com muito dano de longe.',
    '**Martelo** [Q]: salta em você.',
    '**Martelo** [E]: te empurra.'],
  jogar: [
    'Fique atrás dos minions contra o canhão.',
    'Quando ele pular com o martelo, [EQ].',
    'O [WW] segura o poke dele.',
    'Ele tem pouca vida: o R + [QW] mata.'],
  janela: 'Com o **Q do canhão** em recarga.',
  cedo: { seq: 'QQ', obs: 'Troque depois do canhão.' },
  combo: { seq: 'EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'orianna', nome: 'Orianna', dd: 'Orianna', dif: 2, wr: 54.2, jogos: 1518, tipo: 'Maga de controle',
  resumo: 'Orianna te pokeia com a bola. Você tem mais alcance: fique longe da bola.',
  cuidado: [
    'A **bola**: as habilidades saem dela.',
    '[E]: escudo com a bola.',
    '[R]: **puxa** todos em volta da bola.'],
  jogar: [
    'Fique longe da bola.',
    'Pokeie com [QQ] quando ela for pegar farm.',
    'Em teamfight, espere o R dela antes do seu [EE].',
    'Ela não tem dash: o [EW] pega.'],
  janela: 'Com a **bola longe** dela.',
  cedo: { seq: 'QQ', obs: 'De longe.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'veigar', nome: 'Veigar', dd: 'Veigar', dif: 2, wr: 54.0, jogos: 1020, tipo: 'Mago de escala',
  resumo: 'Veigar é lento e tem menos alcance. Pokeie e tire farm dele.',
  cuidado: [
    '[E] (jaula): **atordoa** quem passar pela borda.',
    '[Q]: dá AP extra a cada abate.',
    '[R]: mais dano quanto menos vida você tiver.'],
  jogar: [
    'Pokeie quando ele for pegar farm com o Q.',
    'Não ande pela borda da jaula.',
    'Banshee\'s Veil contra o R no late.',
    'Feche o jogo antes de ele acumular AP.'],
  janela: 'Com a **jaula** em recarga.',
  cedo: { seq: 'QQ', obs: 'Tire farm dele.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Ele não tem fuga.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'qiyana', nome: 'Qiyana', dd: 'Qiyana', dif: 2, wr: 54.0, jogos: 506, tipo: 'Assassina AD',
  resumo: 'Qiyana entra com o E. Guarde o EQ e fique longe de paredes.',
  cuidado: [
    '[E]: dash até você.',
    '[R]: te empurra; em parede, **atordoa**.',
    '[Q] com água: **raiz** curta.'],
  jogar: [
    'Guarde o [EQ] para o E dela.',
    'Fique longe de paredes depois do 6.',
    'Zhonya cedo se ela estiver forte.',
    'Pokeie quando o E dela estiver em recarga.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Guarde o tema E.' },
  combo: { seq: 'ela entra → EQ → QW → QQ', obs: 'Medo antes do R dela.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'akali', nome: 'Akali', dd: 'Akali', dif: 2, wr: 53.8, jogos: 1821, tipo: 'Assassina AP',
  resumo: 'Akali some na névoa (W). As suas áreas (QE, EE) pegam quem está dentro.',
  cuidado: [
    '[W] (névoa): invisível e mais rápida.',
    '[E]: shuriken e dash até você.',
    '[R]: dois dashes.'],
  jogar: [
    'Quando ela entrar na névoa, jogue [QE] ou [EE] na névoa.',
    'O [EW] perto de você pega ela quando sair.*',
    'Zhonya contra o R dela.',
    'Fique atrás dos minions contra o E.'],
  janela: 'Com a **névoa** em recarga.',
  cedo: { seq: 'QQ', obs: 'Guarde o tema E.' },
  combo: { seq: 'ela entra → EQ → QW → QQ', obs: 'Medo no primeiro dash do R dela.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'talon', nome: 'Talon', dd: 'Talon', dif: 2, wr: 53.1, jogos: 539, tipo: 'Assassino AD',
  resumo: 'Talon entra com o Q. Guarde o EQ e compre Zhonya cedo.',
  cuidado: [
    '[Q]: dash até você e golpe.',
    '[W]: lâminas com lentidão.',
    '[R]: invisível e mais rápido.'],
  jogar: [
    'Guarde o [EQ] para o Q dele.',
    'Zhonya cedo.',
    'Avise o time quando ele sumir (roam pelas paredes).',
    'Limpe a wave com [QE] e fique perto da torre.'],
  janela: 'Com o **Q** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Guarde o tema E.' },
  combo: { seq: 'ele entra → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s cedo.' },

{ id: 'tristana', nome: 'Tristana', dd: 'Tristana', dif: 2, wr: 52.9, jogos: 136, tipo: 'Atiradora',
  resumo: 'Tristana pula em você com a W. O medo (EQ) responde.',
  alerta: '**Só 136 partidas.**',
  cuidado: [
    '[W]: pulo longo.',
    '[E]: bomba que explode depois de alguns autos.',
    '[R]: te **empurra**.'],
  jogar: [
    'Quando ela pular, [EQ].',
    'Pokeie com [QQ].',
    'Ela escala: pressione cedo.',
    'Zhonya se ela estiver forte.'],
  janela: 'Com a **W** (pulo) dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'pulo fora → EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'yone', nome: 'Yone', dd: 'Yone', dif: 2, wr: 52.6, jogos: 2061, tipo: 'Lutador AD',
  resumo: 'Yone entra com o E e o Q3. Guarde o EQ e jogue o olho (EW) onde ele volta.',
  cuidado: [
    '[Q3]: dash com **arremesso**.',
    '[E]: sai do corpo e volta depois.',
    '[R]: avança, **arremessa** e puxa.'],
  jogar: [
    'Com o Q3 pronto, fique longe.',
    'Quando ele entrar com o E, [EQ]; o [EW] no corpo dele pega na volta.*',
    'Zhonya contra o R dele.',
    'Pressione cedo: ele precisa de itens.'],
  janela: 'Com o **E** e o **Q3** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Ele é fraco cedo contra poke.' },
  combo: { seq: 'ele entra → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'mel', nome: 'Mel', dd: 'Mel', dif: 2, wr: 52.5, jogos: 651, tipo: 'Maga de longe',
  resumo: 'Mel devolve os projéteis com a W. As suas áreas (QW, QE, EW) passam.',
  cuidado: [
    '[W]: devolve projéteis. Não jogue o [QQ], o [EQ] nem o R nela.',
    '[E]: **raiz**.',
    'Passivo / [R]: dano guardado que vira execute.'],
  jogar: [
    'Com a W dela pronta, use [QE] e [QW] (não são projéteis*).',
    'Depois da W, [EQ] → [QW].',
    'Fique atrás dos minions contra o E.',
    'Banshee\'s Veil se ela estiver forte.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'QE', obs: 'Com a W dela pronta, sem projétil.' },
  combo: { seq: 'W fora → EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' }
);

/* Diana mid: fichas Equilibrada, Difícil e Muito difícil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.DIANA_MU = window.DIANA_MU || [];
window.DIANA_MU.push(

/* ---------- Equilibrada ---------- */
{ id: 'veigar', nome: 'Veigar', dd: 'Veigar', dif: 3, wr: 52.4, jogos: 802, tipo: 'Mago de escala',
  resumo: 'Veigar te prende na jaula (E). Se você der o E para dentro da jaula, fica atordoada.',
  cuidado: [
    '[E] (jaula): **atordoa** quem passar pela borda, inclusive com dash.',
    '[Q]: dá AP extra a ele a cada abate.',
    '[R]: mais dano quanto menos vida você tiver.'],
  jogar: [
    'Não dê o E com a jaula dele pronta ou ativa.',
    'Pressione no lvl 3: ele é lento.',
    'Banshee\'s Veil contra o R dele no late.',
    'Feche o jogo antes de ele acumular AP.'],
  janela: 'Com o **E** (jaula) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só sem a jaula.' },
  combo: { seq: 'jaula fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'ziggs', nome: 'Ziggs', dd: 'Ziggs', dif: 3, wr: 52.2, jogos: 134, tipo: 'Mago de longe',
  resumo: 'Ziggs te pokeia e foge com a W. Sem a W, ele morre.',
  alerta: '**Só 134 partidas.**',
  cuidado: [
    '[Q]: bomba que quica.',
    '[W]: carga que te empurra (ou empurra ele, para fugir).',
    '[E]: minas no chão.'],
  jogar: [
    'Não persiga pelas minas.',
    'Entre quando a W dele estiver em recarga.',
    'Proteja a torre: ele destrói rápido.',
    'Kill com Ignite.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme e pokeie.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Ele tem pouca vida.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'annie', nome: 'Annie', dd: 'Annie', dif: 3, wr: 52.1, jogos: 757, tipo: 'Maga de burst',
  resumo: 'Annie atordoa a cada 4 habilidades. Não entre com o stun dela pronto.',
  cuidado: [
    '**Passivo**: com 4 acúmulos, a próxima habilidade **atordoa**.',
    '[E]: escudo que machuca quem bate nela.',
    '[R] (Tibbers): urso com **stun** em área.'],
  jogar: [
    'Olhe o contador em volta dela antes de entrar.',
    'Entre logo depois de ela gastar o stun.',
    'Banshee\'s Veil bloqueia o stun.',
    'Cuidado com o Flash + R dela.'],
  janela: 'Logo depois que ela **gastar o stun**.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só sem o stun.' },
  combo: { seq: 'stun fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'twistedfate', nome: 'Twisted Fate', dd: 'TwistedFate', dif: 3, wr: 52.0, jogos: 1670, tipo: 'Mago de roam',
  resumo: 'TF te atordoa com a carta dourada e faz roam com o R. Siga ele ou mate antes do 6.',
  cuidado: [
    '[W] (carta dourada): **stun**.',
    '[Q]: cartas de poke.',
    '[R]: teleporta para qualquer lugar.'],
  jogar: [
    'Entre quando ele gastar a carta dourada.',
    'Lvl 3: kill com Ignite.',
    'Quando ele usar o R, avise o time.',
    'Empurre a wave: ele precisa dela para o roam.'],
  janela: 'Com a **carta dourada** em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele é fraco cedo.' },
  combo: { seq: 'dourada fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'mel', nome: 'Mel', dd: 'Mel', dif: 3, wr: 51.9, jogos: 424, tipo: 'Maga de longe',
  resumo: 'Mel devolve o seu Q com a W e te prende com o E. Espere a W dela.',
  cuidado: [
    '[W]: devolve projéteis. O seu Q para nela.*',
    '[E]: **raiz** que dura mais quanto mais longe você estiver.',
    'Passivo / [R]: dano guardado que vira execute.'],
  jogar: [
    'Não jogue o Q com a W dela pronta.',
    'Fique atrás dos minions contra o E.',
    'Lvl 3 e 6: kill com Ignite.',
    'Banshee\'s Veil se ela estiver forte.'],
  janela: 'Com a **W** dela em recarga (~30 s* no começo).',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só com a W dela fora.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'lissandra', nome: 'Lissandra', dd: 'Lissandra', dif: 3, wr: 51.8, jogos: 1296, tipo: 'Maga de controle',
  resumo: 'Lissandra te prende com a W quando você entra. Espere a W dela.',
  cuidado: [
    '[W]: **raiz** em volta dela.',
    '[R]: te **congela** ou fica imune.',
    '[E]: garra; ela se teleporta.'],
  jogar: [
    'Entre quando a W dela estiver em recarga.',
    'Com o R dela pronto, ela fica imune: espere acabar.',
    'Banshee\'s Veil contra o R.',
    'Kill com Ignite.'],
  janela: 'Com a **W** (raiz) em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie; entre só sem a W.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'velkoz', nome: 'Vel\'Koz', dd: 'Velkoz', dif: 3, wr: 51.6, jogos: 310, tipo: 'Mago de longe',
  resumo: 'Vel\'Koz te pokeia de longe, mas não tem fuga. Entre quando o E dele sair.',
  cuidado: [
    'Passivo: 3 acertos = **dano verdadeiro**.',
    '[E]: **arremesso** em área.',
    '[R]: laser que te segue.'],
  jogar: [
    'Ande de lado: as habilidades dele são lentas.',
    'Entre quando o E dele estiver em recarga.',
    'Lvl 6: kill com Ignite.',
    'Ele não tem dash.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme e pokeie.' },
  combo: { seq: 'E fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'aurora', nome: 'Aurora', dd: 'Aurora', dif: 3, wr: 51.6, jogos: 646, tipo: 'Maga móvel',
  resumo: 'Aurora te empurra com o E e some com a W. Espere a W dela.',
  cuidado: [
    '[W]: salto e **invisibilidade** curta.',
    '[E]: explosão que te **empurra**.',
    '[R]: área que prende quem tenta sair.'],
  jogar: [
    'Entre quando a W dela estiver em recarga.',
    'O seu R puxa ela antes de ela pular.',
    'Lvl 6: kill com Ignite.',
    'Zhonya contra o all-in.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Troca curta.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'vladimir', nome: 'Vladimir', dd: 'Vladimir', dif: 3, wr: 51.4, jogos: 1110, tipo: 'Mago de escala',
  resumo: 'Vladimir cura muito e desvia com a poça (W). Entre com a poça em recarga e Ignite.',
  cuidado: [
    '[W] (poça): fica **intocável**.',
    '[Q]: cura e dano.',
    '[R]: aumenta o dano que você leva.'],
  jogar: [
    'Espere a poça antes do all-in.',
    'Ignite e Morellonomicon cortam a cura.',
    'Pressione no lvl 3: ele é fraco cedo.',
    'Ele escala: feche cedo.'],
  janela: 'Com a **poça (W)** em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Troque sempre no começo.' },
  combo: { seq: 'poça fora → Ignite → Q → E → R → W → E', obs: 'Ignite primeiro.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'zoe', nome: 'Zoe', dd: 'Zoe', dif: 3, wr: 51.2, jogos: 823, tipo: 'Maga de poke',
  resumo: 'Zoe te faz dormir com o E. Sem a bolha, ela morre no seu all-in.',
  cuidado: [
    '[E] (bolha): projétil que te faz **dormir**.',
    '[Q]: estrela com muito dano de longe.',
    '[R]: portal curto e volta.'],
  jogar: [
    'Fique atrás dos minions contra a bolha.',
    'Entre quando a bolha estiver em recarga.',
    'Banshee\'s Veil bloqueia a bolha.',
    'Ela tem pouca vida: kill com Ignite.'],
  janela: 'Com o **E** (bolha) em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie; entre só sem a bolha.' },
  combo: { seq: 'bolha fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'kayle', nome: 'Kayle', dd: 'Kayle', dif: 3, wr: 51.1, jogos: 135, tipo: 'Escala',
  resumo: 'Kayle mid é fraca cedo e forte no late. Mate ela no lvl 3 e no 6.',
  alerta: '**Só 135 partidas.**',
  cuidado: [
    'Antes do 6 ela é corpo a corpo e fraca.',
    '[R]: deixa ela **invulnerável** por alguns segundos.',
    'Nos níveis 11 e 16 ela fica muito mais forte.'],
  jogar: [
    'Lvl 3: kill com Ignite.',
    'Não use o seu R com o R dela pronto.',
    'Chame o jungler cedo.',
    'Feche o jogo antes dos 3 itens dela.'],
  janela: 'Antes do **lvl 6**, e com o R dela em recarga depois.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela perde a troca.' },
  combo: { seq: 'R dela fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'kassadin', nome: 'Kassadin', dd: 'Kassadin', dif: 3, wr: 51.1, jogos: 873, tipo: 'Assassino de escala',
  resumo: 'Kassadin tem escudo mágico (Q) e escala muito. Mate ele antes do 6.',
  cuidado: [
    '[Q]: escudo contra dano mágico; interrompe canalização.',
    '[R]: blink várias vezes.',
    'Ele resiste a dano mágico: o seu dano rende menos.'],
  jogar: [
    'Lvl 3: kill com Ignite.',
    'Chame o jungler antes do 6.',
    'Depois do 6, o seu R puxa ele de volta do blink.*',
    'Feche o jogo antes dos 3 itens dele.'],
  janela: 'Antes do **lvl 6** dele.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele não tem fuga cedo.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'hwei', nome: 'Hwei', dd: 'Hwei', dif: 3, wr: 50.9, jogos: 1004, tipo: 'Mago de longe',
  resumo: 'Hwei te dá medo com E → Q. Depois do medo, ele não tem fuga.',
  cuidado: [
    'Combinação **E → Q**: projétil que dá **medo**.',
    'Combinações de Q: poke de longe.',
    'Combinação **E → W**: olho que **prende** (raiz)*.'],
  jogar: [
    'Fique atrás dos minions.',
    'Entre depois que ele gastar o medo.',
    'Lvl 6: kill com Ignite.',
    'Ele não tem dash.'],
  janela: 'Depois que ele gastar o **medo** (E → Q).',
  cedo: { seq: 'Q', obs: 'Pokeie; entre só sem o medo.' },
  combo: { seq: 'medo fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'yasuo', nome: 'Yasuo', dd: 'Yasuo', dif: 3, wr: 50.7, jogos: 1969, tipo: 'Lutador AD',
  resumo: 'A parede de vento do Yasuo bloqueia o seu Q. Espere a parede antes de entrar.',
  cuidado: [
    '[W] (parede de vento): bloqueia o seu Q.*',
    '[E]: dash em minions.',
    '[Q3] (tornado): arremessa.'],
  jogar: [
    'Jogue o Q depois da parede.',
    'Desvie do tornado antes de entrar.',
    'Zhonya contra o R dele.',
    'Lvl 6: o R pega ele mesmo saindo pelos minions.'],
  janela: 'Com a **parede de vento** em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só sem a parede.' },
  combo: { seq: 'parede fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'xerath', nome: 'Xerath', dd: 'Xerath', dif: 3, wr: 50.7, jogos: 858, tipo: 'Mago de longe',
  resumo: 'Xerath te pokeia de muito longe e não tem fuga. Sobreviva e entre com o E dele fora.',
  cuidado: [
    '[Q]: raio de muito longe.',
    '[E]: orbe que **atordoa**.',
    '[R]: artilharia para finalizar.'],
  jogar: [
    'Ande de lado: as habilidades dele têm atraso.',
    'Entre quando o E dele estiver em recarga.',
    'Lvl 6: kill com Ignite.',
    'Ele tem pouca vida.'],
  janela: 'Com o **E** (stun) em recarga.',
  cedo: { seq: 'Q', obs: 'Farme e pokeie.' },
  combo: { seq: 'stun fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'ahri', nome: 'Ahri', dd: 'Ahri', dif: 3, wr: 50.6, jogos: 2906, tipo: 'Maga de pick',
  resumo: 'Ahri te encanta com o E e foge com o R (3 dashes). Entre depois do charme.',
  cuidado: [
    '[E] (charme): faz você **andar até ela**.',
    '[Q]: orbe que vai e volta.',
    '[R]: 3 dashes curtos.'],
  jogar: [
    'Fique atrás dos minions contra o charme.',
    'Entre quando o charme estiver em recarga.',
    'Guarde o segundo E para quando ela der o R.',
    'Banshee\'s Veil bloqueia o charme.'],
  janela: 'Com o **E** (charme) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só sem o charme.' },
  combo: { seq: 'charme fora → Q → E → R → W → E', obs: 'O R puxa ela antes do dash.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'akali', nome: 'Akali', dd: 'Akali', dif: 3, wr: 50.4, jogos: 1867, tipo: 'Assassina AP',
  resumo: 'Akali some na névoa (W). Fique fora da névoa e entre quando ela sair.',
  cuidado: [
    '[W] (névoa): fica invisível e mais rápida.',
    '[E]: shuriken e dash até você.',
    '[R]: dois dashes.'],
  jogar: [
    'O R puxa e revela quem está na névoa em volta de você.*',
    'Zhonya contra o all-in dela.',
    'Lvl 3: troque quando a névoa estiver em recarga.',
    'Fique atrás dos minions contra o E.'],
  janela: 'Com a **W** (névoa) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só sem a névoa.' },
  combo: { seq: 'névoa fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

/* ---------- Difícil ---------- */
{ id: 'irelia', nome: 'Irelia', dd: 'Irelia', dif: 4, wr: 49.7, jogos: 765, tipo: 'Lutadora',
  resumo: 'Irelia ganha a luta longa de perto. Troque curto e desvie do stun (E).',
  cuidado: [
    '[E]: **stun** entre as duas lâminas.',
    '[Q]: salta em você e nos minions.',
    '[W]: reduz o dano que ela toma.'],
  jogar: [
    'Troca curta: Q → E → W e saia.',
    'Desvie das lâminas do E.',
    'Não lute com ela no passivo completo (4 acúmulos).',
    'Zhonya contra o all-in.'],
  janela: 'Com o **E** (stun) em recarga.',
  cedo: { seq: 'Q → E → W', obs: 'Saia antes da luta longa.' },
  combo: { seq: 'stun fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'gragas', nome: 'Gragas', dd: 'Gragas', dif: 4, wr: 49.5, jogos: 184, tipo: 'Mago tanque',
  resumo: 'Gragas te para com o E e te empurra com o R. Ele é gordo: o seu dano rende menos.',
  alerta: '**Só 184 partidas.**',
  cuidado: [
    '[E]: barrigada que **atordoa**.',
    '[R]: barril que te **empurra**.',
    '[W]: reduz o dano que ele toma.'],
  jogar: [
    'Não entre com o E dele pronto.',
    'Troca curta.',
    'Void Staff se ele ficar tanque.',
    'Farme e faça roam.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie e saia.' },
  combo: { seq: 'E fora → Q → E → R → W → E', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Teleporte.' },

{ id: 'ekko', nome: 'Ekko', dd: 'Ekko', dif: 4, wr: 48.9, jogos: 1515, tipo: 'Assassino AP',
  resumo: 'Ekko volta no tempo com o R e te atordoa com a bolha (W). Guarde o seu R para depois do R dele.',
  cuidado: [
    '[W]: bolha que **atordoa** depois de um tempo.',
    '[E]: dash e blink.',
    '[R]: volta no tempo e cura.'],
  jogar: [
    'Saia da bolha antes de ela explodir.',
    'Depois do R dele, ele fica sem fuga.',
    'Zhonya contra o all-in.',
    'Troca curta antes do 6.'],
  janela: 'Com o **R** dele em recarga.',
  cedo: { seq: 'Q → E → W', obs: 'Troca curta.' },
  combo: { seq: 'R dele fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'vex', nome: 'Vex', dd: 'Vex', dif: 4, wr: 48.8, jogos: 785, tipo: 'Maga de controle',
  resumo: 'Vex pune dash: o seu E marca você e, com o Doom pronto, a W dela te dá medo. Espere o Doom sair.',
  cuidado: [
    '**Passivo (Doom)**: com a sombra em volta dela, a próxima habilidade dá **medo**.',
    '**Passivo (Gloom)**: o seu dash (E) perto dela te marca e ela dá dano extra.',
    '[W]: escudo e onda em volta dela.'],
  jogar: [
    'Não entre com o Doom dela pronto.',
    'Espere ela gastar o Doom em minion ou no seu Q.',
    'Banshee\'s Veil se ela estiver forte.',
    'Troca curta: Q de longe.'],
  janela: 'Logo depois que ela **gastar o Doom**.',
  cedo: { seq: 'Q', obs: 'Pokeie e espere o Doom sair.' },
  combo: { seq: 'Doom fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'malphite', nome: 'Malphite', dd: 'Malphite', dif: 4, wr: 48.4, jogos: 124, tipo: 'Tanque',
  resumo: 'Malphite mid é tanque e tem o R em área. Você não mata, ele não te mata.',
  alerta: '**Só 124 partidas.**',
  cuidado: [
    '[Q]: rocha que rouba velocidade.',
    '[R]: avança e **arremessa** em área.',
    'Passivo: escudo de vida quando não leva dano.'],
  jogar: [
    'Farme e faça roam.',
    'Ele compra armadura: o seu dano mágico ainda entra bem.',
    'Avise o time quando ele usar o R.',
    'Em teamfight, espere o R dele antes do seu.'],
  janela: 'Com o **R** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Teleporte.' },

/* ---------- Muito difícil ---------- */
{ id: 'galio', nome: 'Galio', dd: 'Galio', dif: 5, wr: 46.8, jogos: 1763, tipo: 'Tanque AP',
  resumo: 'Galio tem resistência mágica e te provoca quando você entra. A lane mais comum entre as ruins.',
  cuidado: [
    '[W]: reduz o dano mágico e te **provoca**.',
    '[E]: dash que te **arremessa**.',
    '[R]: cai do céu em qualquer aliado.'],
  jogar: [
    'Não entre com a W dele pronta.',
    'Farme e faça roam: ele não te mata.',
    'Void Staff cedo.',
    'Avise o time quando ele usar o R.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Teleporte. Void Staff cedo.' },

{ id: 'gwen', nome: 'Gwen', dd: 'Gwen', dif: 5, wr: 45.0, jogos: 149, tipo: 'Lutadora AP',
  resumo: 'Gwen ganha a luta longa de perto e fica protegida na névoa (W).',
  alerta: '**Só 149 partidas.** Leia a cor com cuidado.',
  cuidado: [
    '[W] (névoa): quem está **fora** dela não acerta a Gwen.',
    '[Q]: o centro do corte dá dano verdadeiro.',
    '[E]: dash curto.'],
  jogar: [
    'Troca curta e saia antes da luta longa.',
    'Quando ela usar a névoa, entre na névoa ou espere acabar.',
    'Zhonya contra o all-in.',
    'Farme e faça roam.'],
  janela: 'Com a **W** (névoa) em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie.' },
  combo: { seq: 'névoa fora → Q → E → R → W → E', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Teleporte.' },

{ id: 'neeko', nome: 'Neeko', dd: 'Neeko', dif: 5, wr: 40.2, jogos: 102, tipo: 'Maga de controle',
  resumo: 'Neeko te prende com o E e pula com o R. Ela pode se disfarçar de minion ou de aliado.',
  alerta: '**Só 102 partidas.** O 40% está exagerado: trate como Difícil.',
  cuidado: [
    '[E]: **raiz** em linha, mais forte se passar por um inimigo.',
    '[R]: pula e **atordoa** em área.',
    'Passivo: disfarce de outro campeão.'],
  jogar: [
    'Fique atrás dos minions contra o E.',
    'Não entre com o E dela pronto.',
    'Farme e faça roam.',
    'Teleporte para não perder farm.'],
  janela: 'Com o **E** (raiz) em recarga.',
  cedo: { seq: 'Q', obs: 'Farme.' },
  combo: { seq: 'raiz fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Teleporte.' },

{ id: 'swain', nome: 'Swain', dd: 'Swain', dif: 5, wr: 38.2, jogos: 178, tipo: 'Mago de luta longa',
  resumo: 'Swain te prende quando você entra (E) e drena vida no R. Você não ganha a luta longa.',
  alerta: '**Só 178 partidas.** Leia a cor com cuidado.',
  cuidado: [
    '[E]: garra que volta e te **prende**.',
    '[R]: drena vida em volta dele.',
    '[W]: área de longe com lentidão.'],
  jogar: [
    'Não entre com o E dele pronto.',
    'Não lute dentro do R dele.',
    'Morellonomicon e Ignite cortam a cura.',
    'Farme e faça roam.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme.' },
  combo: { seq: 'E fora → Ignite → Q → E → W', obs: 'Só com ele sem o R.' },
  runas: 'Eletrocutar + Teleporte. Morellonomicon.' }
);

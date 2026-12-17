/* Hwei mid: fichas Equilibrada, Difícil e Muito difícil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.HWEI_MU = window.HWEI_MU || [];
window.HWEI_MU.push(

/* ---------- Equilibrada ---------- */
{ id: 'diana', nome: 'Diana', dd: 'Diana', dif: 3, wr: 52.4, jogos: 1013, tipo: 'Lutadora AP',
  resumo: 'Diana entra com Q → E. Desvie do Q dela e guarde o EQ para o E.',
  cuidado: [
    '[Q]: lua em arco que marca; com a marca, o E dela volta.',
    '[E]: dash até você.',
    '[R]: puxa todos em volta dela.'],
  jogar: [
    'Desvie do Q dela: sem a marca, ela só tem um E.',
    'Quando ela der o E, [EQ].',
    'Zhonya contra o R dela.',
    'O [EW] perto de você pega ela quando chegar.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Lvl 3 ela tem all-in: guarde o tema E.' },
  combo: { seq: 'ela entra → EQ → QW → QQ', obs: 'Medo antes do R dela.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'vladimir', nome: 'Vladimir', dd: 'Vladimir', dif: 3, wr: 52.1, jogos: 1237, tipo: 'Mago de escala',
  resumo: 'Vladimir cura e desvia com a poça (W). Pokeie cedo e corte a cura.',
  cuidado: [
    '[W] (poça): fica **intocável**.',
    '[Q]: cura e dano.',
    '[R]: aumenta o dano que você leva.'],
  jogar: [
    'Pokeie no lvl 1–5: ele é fraco cedo.',
    'Espere a poça antes do R e do [QW].',
    'Morellonomicon contra a cura.',
    'Ele escala: feche cedo.'],
  janela: 'Com a **poça** em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke sempre.' },
  combo: { seq: 'poça fora → EW → QW → QQ', obs: 'Com a poça pronta, ele desvia.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'taliyah', nome: 'Taliyah', dd: 'Taliyah', dif: 3, wr: 52.1, jogos: 863, tipo: 'Maga de controle',
  resumo: 'Taliyah te pokeia e te arremessa com E → W. Lane de alcance parecido.',
  cuidado: [
    '[E] → [W]: campo de pedras e **arremesso**.',
    '[Q]: rajada de pedras.',
    '[R]: parede longa para roam e fuga.'],
  jogar: [
    'Desvie da W (área com atraso).',
    'Pokeie quando ela gastar a W na wave.',
    'Avise o time quando ela sumir.',
    'Ela tem pouca vida: o R + [QW] mata.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Troque quando ela gastar a W.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'gragas', nome: 'Gragas', dd: 'Gragas', dif: 3, wr: 52.0, jogos: 152, tipo: 'Mago tanque',
  resumo: 'Gragas entra com o E e te empurra com o R. Guarde o EQ para a barrigada.',
  alerta: '**Só 152 partidas.**',
  cuidado: [
    '[E]: barrigada que **atordoa**.',
    '[R]: barril que te **empurra**.',
    '[W]: reduz o dano que ele toma.'],
  jogar: [
    'Quando ele chegar com o E, [EQ].',
    'Pokeie de longe.',
    'Cuidado com o R dele te jogando no jungler.',
    'Farme e faça roam.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill só com o jungler.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'aurelionsol', nome: 'Aurelion Sol', dd: 'AurelionSol', dif: 3, wr: 52.0, jogos: 562, tipo: 'Mago de escala',
  resumo: 'Aurelion Sol é fraco cedo e escala muito. Pokeie e tire farm dele.',
  cuidado: [
    '[E] (singularidade): puxa para o centro.',
    '[W]: voo para atravessar o mapa.',
    '[R]: estrela que **atordoa** no centro.'],
  jogar: [
    'Pokeie no lvl 1–5.',
    'Não lute dentro do E dele.',
    'Chame o jungler cedo.',
    'Feche o jogo antes dos 25 minutos.'],
  janela: 'Com o **W** (voo) em recarga.',
  cedo: { seq: 'QQ', obs: 'Tire farm dele.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'zed', nome: 'Zed', dd: 'Zed', dif: 3, wr: 51.9, jogos: 1906, tipo: 'Assassino AD',
  resumo: 'Zed entra com a sombra e o R. Zhonya na marca e o EQ quando ele aparecer.',
  cuidado: [
    '[W] / [R]: sombras; ele troca de lugar com elas.',
    '[Q]: shurikens de longe.',
    '[R]: marca e explode depois de 3 s.'],
  jogar: [
    'Quando ele der o R, Zhonya na hora em que a marca for explodir.',
    'O [EQ] depois que ele aparecer atrás de você.',
    'O [EW] perto de você pega ele quando chegar.*',
    'Fique atrás dos minions contra o Q.'],
  janela: 'Com a **W** (sombra) dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Lvl 3 ele troca W → E → Q: fique longe.' },
  combo: { seq: 'ele dá R → Zhonya → EQ → QW', obs: 'Medo depois de ele aparecer.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s cedo.' },

{ id: 'anivia', nome: 'Anivia', dd: 'Anivia', dif: 3, wr: 51.8, jogos: 790, tipo: 'Maga de controle',
  resumo: 'Anivia te atordoa com o Q e renasce no ovo. Lane de alcance parecido.',
  cuidado: [
    '[Q]: orbe que **atordoa**.',
    '[W]: parede de gelo.',
    'Passivo: vira **ovo** e renasce.'],
  jogar: [
    'Desvie do Q dela.',
    'Antes de matar, olhe se o ovo está pronto.',
    'Pokeie quando ela gastar o Q.',
    'O R dela é área: não fique dentro.'],
  janela: 'Com o **Q** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Ela é fraca cedo.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill de verdade só sem o ovo.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'yasuo', nome: 'Yasuo', dd: 'Yasuo', dif: 3, wr: 51.7, jogos: 2018, tipo: 'Lutador AD',
  resumo: 'A parede de vento bloqueia os seus projéteis. As áreas (QW, QE, EW, EE) passam.',
  cuidado: [
    '[W] (parede de vento): bloqueia o [QQ], o [EQ] e o R.*',
    '[E]: dash em minions e em você.',
    '[Q3] (tornado): arremessa.'],
  jogar: [
    'Com a parede pronta, use [QE], [EW] e [QW].',
    'Quando ele entrar, [EQ] depois da parede.',
    'Zhonya contra o R dele.',
    'Limpe a wave com [QE]: sem minions, ele não chega.'],
  janela: 'Com a **parede de vento** em recarga.',
  cedo: { seq: 'QE', obs: 'Sem projétil com a parede pronta.' },
  combo: { seq: 'parede fora → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'kassadin', nome: 'Kassadin', dd: 'Kassadin', dif: 3, wr: 51.5, jogos: 912, tipo: 'Assassino de escala',
  resumo: 'Kassadin é fraco antes do 6 e escala muito. Pokeie cedo e feche o jogo.',
  cuidado: [
    '[Q]: escudo mágico; interrompe canalização.',
    '[R]: blink várias vezes.',
    'Ele escala muito: perigoso com 3 itens.'],
  jogar: [
    'Pokeie no lvl 1–5.',
    'Depois do 6, guarde o [EQ] para o R dele.',
    'Zhonya contra o all-in.',
    'Feche o jogo antes dos 3 itens dele.'],
  janela: 'Antes do **lvl 6** dele.',
  cedo: { seq: 'QQ', obs: 'Tire farm dele.' },
  combo: { seq: 'ele dá R → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'twistedfate', nome: 'Twisted Fate', dd: 'TwistedFate', dif: 3, wr: 51.5, jogos: 2177, tipo: 'Mago de roam',
  resumo: 'TF faz roam com o R. Empurre a wave e use o QW nas lutas de longe.',
  cuidado: [
    '[W] (carta dourada): **stun**.',
    '[Q]: cartas de poke.',
    '[R]: teleporta para qualquer lugar.'],
  jogar: [
    'Empurre com [QE]: ele precisa da wave para o roam.',
    'Quando ele usar o R, avise o time.',
    'Pokeie quando a dourada estiver em recarga.',
    'O [QW] de 1900 ajuda a luta onde ele caiu.'],
  janela: 'Com a **carta dourada** em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'akshan', nome: 'Akshan', dd: 'Akshan', dif: 3, wr: 51.3, jogos: 1093, tipo: 'Atirador',
  resumo: 'Akshan balança com o gancho (E). O medo corta o balanço.',
  cuidado: [
    '[E]: gancho para balançar e atirar.',
    'Passivo: o 3º golpe dá dano e escudo.',
    '[R]: tiros carregados para finalizar.'],
  jogar: [
    'Quando ele balançar perto, [EQ].',
    'Pokeie quando o gancho estiver em recarga.',
    'Zhonya contra o R dele.',
    'Fique atrás dos minions.'],
  janela: 'Com o **E** (gancho) em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'leblanc', nome: 'LeBlanc', dd: 'Leblanc', dif: 3, wr: 51.3, jogos: 1155, tipo: 'Assassina AP',
  resumo: 'LeBlanc entra com a W e volta. Jogue o olho (EW) no lugar para onde ela volta.',
  cuidado: [
    '[W]: dash e volta.',
    '[E]: corrente que te **prende**.',
    '[R]: repete a última habilidade.'],
  jogar: [
    'O [EW] no ponto de volta da W pega ela.*',
    'Saia da corrente andando ou com a [WQ].',
    'Banshee\'s Veil contra a corrente.',
    'Zhonya se ela estiver forte.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Guarde o tema E.' },
  combo: { seq: 'W fora → EQ → QW → QQ', obs: 'Ela tem pouca vida.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'naafiri', nome: 'Naafiri', dd: 'Naafiri', dif: 3, wr: 51.2, jogos: 285, tipo: 'Assassina AD',
  resumo: 'Naafiri entra com a W e o E. As suas áreas pegam ela e os cães.',
  cuidado: [
    '[Q]: adagas com sangramento.',
    '[W]: ela e os cães avançam até você (dash longo).',
    '[E]: dash curto.'],
  jogar: [
    'Quando ela der a W, [EQ].',
    '[QE] e [EE] pegam os cães.',
    'Zhonya contra o all-in.',
    'Ela é forte depois do 6: guarde o tema E.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Ela é fraca antes do 6.' },
  combo: { seq: 'ela entra → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'annie', nome: 'Annie', dd: 'Annie', dif: 3, wr: 51.1, jogos: 890, tipo: 'Maga de burst',
  resumo: 'Annie atordoa a cada 4 habilidades e tem menos alcance. Pokeie de fora.',
  cuidado: [
    '**Passivo**: com 4 acúmulos, a próxima habilidade **atordoa**.',
    '[Q]: dano de ponto e clique.',
    '[R] (Tibbers): urso com **stun** em área.'],
  jogar: [
    'Fique fora do alcance do Q dela.',
    'Cuidado com o Flash + R dela depois do 6.',
    'Banshee\'s Veil bloqueia o stun.',
    'Ela não tem dash: o [EW] pega.'],
  janela: 'Logo depois que ela **gastar o stun**.',
  cedo: { seq: 'QQ', obs: 'De longe.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'syndra', nome: 'Syndra', dd: 'Syndra', dif: 3, wr: 50.9, jogos: 2435, tipo: 'Maga de burst',
  resumo: 'Syndra te atordoa com o E e tem burst no R. Lane de alcance parecido.',
  cuidado: [
    '[E]: empurra as esferas; se acertar, **atordoa**.',
    '[Q]: esferas de poke.',
    '[R]: burst de ponto e clique.'],
  jogar: [
    'Fique fora da linha das esferas.',
    'O [WW] segura parte do R dela.',
    'Banshee\'s Veil contra o R.',
    'Pokeie quando o E dela estiver em recarga.'],
  janela: 'Com o **E** (stun) em recarga.',
  cedo: { seq: 'QQ', obs: 'Troque quando ela gastar o Q na wave.' },
  combo: { seq: 'EW → QW → QQ', obs: 'Ela não tem dash.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'locke', nome: 'Locke', dd: 'Locke', dif: 3, wr: 50.9, jogos: 1413, tipo: 'Assassino AP (novo)',
  resumo: 'Locke entra com blink e dash. Guarde o EQ e não fique com pouca vida perto do R dele.',
  alerta: '**Campeão novo (26.13).** Valores do kit podem mudar por patch: confirme no cliente.',
  cuidado: [
    '[E]: blink e dash no próximo auto. Abate reseta.',
    '[Q]: pregos com lentidão.',
    '[R]: totem que **executa** com pouca vida (~10–12%*).'],
  jogar: [
    'Quando ele der o E, [EQ].',
    'Fique longe dos pregos.',
    'Saia do totem do R antes da lentidão pegar.',
    'Zhonya contra o all-in.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke; ele é corpo a corpo.' },
  combo: { seq: 'ele entra → EQ → QW → QQ', obs: 'Medo e raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'kayle', nome: 'Kayle', dd: 'Kayle', dif: 3, wr: 50.7, jogos: 148, tipo: 'Escala',
  resumo: 'Kayle é fraca cedo e forte no late. Pokeie forte antes do 6.',
  alerta: '**Só 148 partidas.**',
  cuidado: [
    'Antes do 6 ela é corpo a corpo e fraca.',
    '[R]: deixa ela **invulnerável**.',
    'Nos níveis 11 e 16 ela fica muito mais forte.'],
  jogar: [
    'Pokeie no lvl 1–5 e chame o jungler.',
    'Não gaste o R com o R dela pronto.',
    'Faça roam com a [WQ].',
    'Feche o jogo antes dos 3 itens dela.'],
  janela: 'Antes do **lvl 6**.',
  cedo: { seq: 'QQ', obs: 'Tire farm dela.' },
  combo: { seq: 'R dela fora → EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'zoe', nome: 'Zoe', dd: 'Zoe', dif: 3, wr: 50.5, jogos: 990, tipo: 'Maga de poke',
  resumo: 'Zoe te faz dormir com a bolha (E). Fique atrás dos minions e troque depois da bolha.',
  cuidado: [
    '[E] (bolha): te faz **dormir**.',
    '[Q]: estrela com muito dano de longe.',
    '[R]: portal curto e volta.'],
  jogar: [
    'Fique atrás dos minions contra a bolha.',
    'Banshee\'s Veil bloqueia a bolha.',
    'Pokeie quando a bolha estiver em recarga.',
    'Ela tem pouca vida: o R + [QW] mata.'],
  janela: 'Com a **bolha** em recarga.',
  cedo: { seq: 'QQ', obs: 'Atrás dos minions.' },
  combo: { seq: 'bolha fora → EQ → R → QW', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'aurora', nome: 'Aurora', dd: 'Aurora', dif: 3, wr: 50.5, jogos: 832, tipo: 'Maga móvel',
  resumo: 'Aurora pula e some com a W. As suas áreas pegam ela no lugar onde cai.',
  cuidado: [
    '[W]: salto e **invisibilidade** curta.',
    '[E]: explosão com lentidão; ela pula para trás.',
    '[R]: área que prende quem tenta sair.'],
  jogar: [
    'Saia do R dela com a [WQ].',
    'Pokeie quando a W dela estiver em recarga.',
    'O [EW] perto de você pega ela quando aparecer.*',
    'Zhonya contra o all-in.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'W fora → EQ → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'lux', nome: 'Lux', dd: 'Lux', dif: 3, wr: 50.4, jogos: 1325, tipo: 'Maga de longe',
  resumo: 'Lux te prende com o Q e tem alcance parecido. Quem acertar primeiro ganha.',
  cuidado: [
    '[Q]: **raiz** em linha.',
    '[E]: área com lentidão.',
    '[R]: laser longo.'],
  jogar: [
    'Fique atrás dos minions contra o Q.',
    'Banshee\'s Veil bloqueia o Q.',
    'Pokeie quando o Q dela estiver em recarga.',
    'Ela não tem dash: o [EW] pega.'],
  janela: 'Com o **Q** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Troque depois do Q dela.' },
  combo: { seq: 'raiz fora → EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'ekko', nome: 'Ekko', dd: 'Ekko', dif: 3, wr: 50.3, jogos: 1435, tipo: 'Assassino AP',
  resumo: 'Ekko entra com o E e volta com o R. Guarde o EQ para o E dele.',
  cuidado: [
    '[E]: dash e blink até você.',
    '[W]: bolha que **atordoa** depois de um tempo.',
    '[R]: volta no tempo e cura.'],
  jogar: [
    'Saia da bolha antes de ela explodir ([WQ] ajuda).',
    'Quando ele der o E, [EQ].',
    'Zhonya contra o all-in.',
    'Depois do R dele, ele fica sem fuga.'],
  janela: 'Com o **E** e o **R** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke.' },
  combo: { seq: 'R dele fora → EQ → QW → QQ', obs: 'Com o R pronto, ele volta.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'ahri', nome: 'Ahri', dd: 'Ahri', dif: 3, wr: 50.3, jogos: 3319, tipo: 'Maga de pick',
  resumo: 'Ahri te encanta com o E e entra com o R. A lane mais comum: guarde o EQ.',
  cuidado: [
    '[E] (charme): faz você **andar até ela**.',
    '[Q]: orbe que vai e volta.',
    '[R]: 3 dashes curtos.'],
  jogar: [
    'Fique atrás dos minions contra o charme.',
    'Quando ela der o R perto, [EQ].',
    'Banshee\'s Veil bloqueia o charme.',
    'Pokeie quando o charme estiver em recarga.'],
  janela: 'Com o **E** (charme) em recarga.',
  cedo: { seq: 'QQ', obs: 'Troque quando ela gastar o Q na wave.' },
  combo: { seq: 'charme fora → EQ → R → QW', obs: 'Ela foge com o R: prenda antes.' },
  runas: 'Arcane Comet + Teleporte.' },

/* ---------- Difícil ---------- */
{ id: 'ziggs', nome: 'Ziggs', dd: 'Ziggs', dif: 4, wr: 49.4, jogos: 269, tipo: 'Mago de longe',
  resumo: 'Ziggs pokeia de longe como você e destrói torres. Lane de quem acerta mais.',
  cuidado: [
    '[Q]: bomba que quica.',
    '[W]: carga que empurra (ele foge com ela).',
    '[E]: minas no chão.'],
  jogar: [
    'Ande de lado: as bombas são lentas.',
    'O [WW] segura o poke.',
    'Proteja a torre: ele destrói rápido.',
    'O [QW] pega ele parado jogando bomba.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Troca de poke.' },
  combo: { seq: 'W fora → EW → QW → QQ', obs: 'Ele tem pouca vida.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'gwen', nome: 'Gwen', dd: 'Gwen', dif: 4, wr: 49.1, jogos: 165, tipo: 'Lutadora AP',
  resumo: 'Gwen fica protegida na névoa (W) contra quem está fora. Espere a névoa acabar.',
  alerta: '**Só 165 partidas.**',
  cuidado: [
    '[W] (névoa): quem está **fora** dela não acerta a Gwen.',
    '[Q]: o centro do corte dá dano verdadeiro.',
    '[E]: dash curto.'],
  jogar: [
    'Pokeie antes de ela chegar.',
    'Quando ela usar a névoa, saia com a [WQ] e espere.',
    'Zhonya contra o all-in.',
    'Farme de longe.'],
  janela: 'Com a **névoa** em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'névoa fora → EQ → QW → QQ', obs: 'Dentro da névoa, nada acerta.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'fizz', nome: 'Fizz', dd: 'Fizz', dif: 4, wr: 48.9, jogos: 1472, tipo: 'Assassino AP',
  resumo: 'Fizz desvia de tudo com o E e pula em você. Guarde o EQ para depois do E dele.',
  cuidado: [
    '[E]: fica **intocável** e pula. Desvia do medo.',
    '[Q]: dash até você.',
    '[R]: tubarão que **arremessa**; atravessa minions.'],
  jogar: [
    'Espere o E dele antes do [EQ].',
    'Zhonya cedo contra o tubarão.',
    'Fique perto da torre depois do 6.',
    'Pokeie no lvl 1–2: ele é fraco.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Lvl 1–2 você ganha.' },
  combo: { seq: 'E dele fora → EQ → QW → QQ', obs: 'Com o E dele pronto, ele desvia.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s cedo.' },

{ id: 'xerath', nome: 'Xerath', dd: 'Xerath', dif: 4, wr: 48.8, jogos: 1940, tipo: 'Mago de longe',
  resumo: 'Xerath tem ainda mais alcance que você. Sobreviva à lane e ganhe nas lutas.',
  cuidado: [
    '[Q]: raio de muito longe.',
    '[E]: orbe que **atordoa**.',
    '[R]: artilharia para finalizar.'],
  jogar: [
    'Ande de lado: as habilidades dele têm atraso.',
    'O [WW] segura o poke.',
    'O [QW] (1900) chega nele: use quando ele estiver parado no R.',
    'Ele não tem fuga.'],
  janela: 'Com o **E** (stun) dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Farme e espere o 6.' },
  combo: { seq: 'EQ → R → QW', obs: 'Ele tem pouca vida.' },
  runas: 'Arcane Comet + Teleporte.' },

{ id: 'velkoz', nome: 'Vel\'Koz', dd: 'Velkoz', dif: 4, wr: 48.2, jogos: 440, tipo: 'Mago de longe',
  resumo: 'Vel\'Koz pokeia de longe com dano verdadeiro. Lane de poke contra poke.',
  cuidado: [
    'Passivo: 3 acertos = **dano verdadeiro**.',
    '[E]: **arremesso** em área.',
    '[R]: laser que segue você.'],
  jogar: [
    'Ande de lado: as habilidades dele são lentas.',
    'O [EQ] interrompe o R dele.',
    'O [WW] segura o poke.',
    'Ele não tem dash.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Troca de poke.' },
  combo: { seq: 'E fora → EW → QW → QQ', obs: 'Ele tem pouca vida.' },
  runas: 'Arcane Comet + Teleporte.' },

/* ---------- Muito difícil ---------- */
{ id: 'katarina', nome: 'Katarina', dd: 'Katarina', dif: 5, wr: 46.7, jogos: 1661, tipo: 'Assassina AP',
  resumo: 'Katarina pula com o E e gira com o R. O medo para o giro, mas o tema E tem que estar pronto.',
  cuidado: [
    '[E]: blink até você ou uma adaga.',
    'Adagas no chão: dano em área.',
    '[R]: gira lançando facas. É canalizado.'],
  jogar: [
    'Guarde o [EQ] para o R dela: o medo interrompe.',
    'Fique longe das adagas.',
    'Zhonya cedo.',
    'Morellonomicon se ela curar muito.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Ela é fraca no lvl 1–2.' },
  combo: { seq: 'ela dá R → EQ → QW → QQ', obs: 'Medo no R dela = ela não faz dano.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s cedo.' },

{ id: 'kennen', nome: 'Kennen', dd: 'Kennen', dif: 5, wr: 44.4, jogos: 115, tipo: 'Mago de engage',
  resumo: 'Kennen corre com o E e atordoa com 3 marcas. Ele chega rápido em você.',
  alerta: '**Só 115 partidas.** O 44% está exagerado: trate como Difícil.',
  cuidado: [
    'Passivo: 3 marcas = **stun**.',
    '[E]: corre muito rápido.',
    '[R]: tempestade em área com stun.'],
  jogar: [
    'Fique atrás dos minions contra o Q.',
    'Quando ele correr com o E, [EQ].',
    'Zhonya contra o R.',
    'Farme de longe.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'E fora → EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte. Zhonya\'s.' },

{ id: 'neeko', nome: 'Neeko', dd: 'Neeko', dif: 5, wr: 44.1, jogos: 143, tipo: 'Maga de controle',
  resumo: 'Neeko te prende com o E e pula com o R. Ela se disfarça de minion ou aliado.',
  alerta: '**Só 143 partidas.** O 44% está exagerado: trate como Difícil.',
  cuidado: [
    '[E]: **raiz** em linha.',
    '[R]: pula e **atordoa** em área.',
    'Passivo: disfarce de outro campeão.'],
  jogar: [
    'Fique atrás dos minions contra o E.',
    'O salto do R não para depois que começa: saia da área ou use o Zhonya. O [EQ] serve antes, quando ela chegar perto para o R.',
    'Zhonya contra o R.',
    'Farme de longe.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'QQ', obs: 'Poke de longe.' },
  combo: { seq: 'raiz fora → EW → QW → QQ', obs: 'Kill com o raio.' },
  runas: 'Arcane Comet + Teleporte.' }
);

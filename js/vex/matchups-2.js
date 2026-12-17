/* Vex mid: fichas Equilibrada, Difícil e Muito difícil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.VEX_MU = window.VEX_MU || [];
window.VEX_MU.push(

/* ---------- Equilibrada ---------- */
{ id: 'annie', nome: 'Annie', dd: 'Annie', dif: 3, wr: 52.3, jogos: 486, tipo: 'Maga de burst',
  resumo: 'Annie atordoa a cada 4 habilidades e tem o Tibbers. Ela não tem dash: o jogo é de alcance.',
  cuidado: [
    '**Passivo**: com 4 acúmulos, a próxima habilidade **atordoa**. Olhe o contador em volta dela.',
    '[Q]: dano de ponto e clique.',
    '[R] (Tibbers): urso com **stun** em área.'],
  jogar: [
    'Com o stun pronto, fique fora do alcance do Q dela.',
    'Troque quando ela gastar o stun na wave.',
    'Banshee\'s Veil bloqueia o stun.',
    'Cuidado com o Flash + R dela depois do 6.'],
  janela: 'Logo depois que ela **gastar o stun**.',
  cedo: { seq: 'E → Q', obs: 'Q de longe: ela tem pouco alcance.' },
  combo: { seq: 'stun dela fora → E → Q → R → R', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite. Banshee\'s Veil.' },

{ id: 'veigar', nome: 'Veigar', dd: 'Veigar', dif: 3, wr: 52.1, jogos: 656, tipo: 'Mago de escala',
  resumo: 'Veigar te prende na jaula (E) e fica mais forte a cada minion. Pressione cedo.',
  cuidado: [
    '[E] (jaula): **atordoa** quem passar pela borda.',
    '[Q]: dá AP extra a ele a cada abate.',
    '[R]: mais dano quanto menos vida você tiver.'],
  jogar: [
    'Não ande pela borda da jaula: espere acabar.',
    'Pressione no lvl 1–5: ele é lento e fraco.',
    'Banshee\'s Veil contra o R dele no late.',
    'Feche o jogo antes de ele acumular muito AP.'],
  janela: 'Com o **E (jaula)** em recarga.',
  cedo: { seq: 'E → Q → AA', obs: 'Tire farm dele.' },
  combo: { seq: 'jaula fora → E → Q → R → R → Ignite', obs: 'Ele não tem fuga.' },
  runas: 'Eletrocutar + Ignite. Banshee\'s Veil.' },

{ id: 'anivia', nome: 'Anivia', dd: 'Anivia', dif: 3, wr: 51.8, jogos: 357, tipo: 'Maga de controle',
  resumo: 'Anivia te atordoa com o Q e renasce no ovo. Ela não tem dash: troque quando o Q sair.',
  cuidado: [
    '[Q]: orbe que **atordoa**.',
    '[W]: parede de gelo que corta o seu caminho.',
    'Passivo: vira **ovo** quando "morre" e renasce (recarga longa).'],
  jogar: [
    'Desvie do Q dela.',
    'Antes de matar, olhe se o ovo dela está pronto.',
    'O seu R tem imunidade a deslocamento no avanço, mas a parede corta o caminho.*',
    'Troque quando o Q dela estiver em recarga.'],
  janela: 'Com o **Q** dela em recarga e o **ovo** gasto.',
  cedo: { seq: 'E → Q', obs: 'Ela é fraca antes dos itens.' },
  combo: { seq: 'Q dela fora → E → Q → R → R', obs: 'Kill de verdade só sem o ovo.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'lux', nome: 'Lux', dd: 'Lux', dif: 3, wr: 51.7, jogos: 727, tipo: 'Maga de longe',
  resumo: 'Lux te prende com o Q e te pokeia de longe. Ela tem escudo (W) e não tem dash.',
  cuidado: [
    '[Q]: **raiz** em linha que pega até 2 alvos.',
    '[E]: área com lentidão.',
    '[R]: laser longo.'],
  jogar: [
    'Fique atrás dos minions contra o Q.',
    'Troque quando o Q dela estiver em recarga.',
    'Banshee\'s Veil bloqueia o Q.',
    'Ela tem pouca vida: E → Q → R mata.'],
  janela: 'Com o **Q (raiz)** em recarga.',
  cedo: { seq: 'E → Q', obs: 'Ela tem mais alcance: troque só quando o Q dela sair.' },
  combo: { seq: 'Q dela fora → E → Q → R → R → Ignite', obs: 'Sem o Q, ela não te prende.' },
  runas: 'Eletrocutar + Ignite. Banshee\'s Veil.' },

{ id: 'swain', nome: 'Swain', dd: 'Swain', dif: 3, wr: 51.6, jogos: 122, tipo: 'Mago de luta longa',
  resumo: 'Swain te puxa com o E e drena vida no R. Ele ganha a luta longa: troque curto.',
  alerta: '**Só 122 partidas.**',
  cuidado: [
    '[E]: garra que volta e te **prende** e puxa.',
    '[R]: drena vida em volta dele.',
    '[W]: área de longe com lentidão e visão.'],
  jogar: [
    'Desvie do E.',
    'Não lute dentro do R dele: saia e volte.',
    'Morellonomicon contra a cura.',
    'Troca curta com E → Q.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E → Q', obs: 'Troca curta.' },
  combo: { seq: 'E dele fora → E → Q → R → R', obs: 'Com o R dele ativo, ele cura demais.' },
  runas: 'Eletrocutar + Ignite. Morellonomicon.' },

{ id: 'orianna', nome: 'Orianna', dd: 'Orianna', dif: 3, wr: 51.6, jogos: 871, tipo: 'Maga de controle',
  resumo: 'Orianna te pokeia com a bola e tem um R que puxa o time inteiro. Lane de alcance.',
  cuidado: [
    'A **bola**: todas as habilidades saem dela.',
    '[W]: área que dá lentidão em você e velocidade a ela.',
    '[R]: **puxa** todos em volta da bola.'],
  jogar: [
    'Fique longe da bola.',
    'Troque quando ela gastar o Q na wave.',
    'Em teamfight, espere o R dela antes de entrar.',
    'Ela tem pouca vida: o R mata.'],
  janela: 'Com o **Q** dela em recarga e a bola longe.',
  cedo: { seq: 'E → Q', obs: 'Troca curta.' },
  combo: { seq: 'bola longe → E → Q → R → R → Ignite', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'xerath', nome: 'Xerath', dd: 'Xerath', dif: 3, wr: 51.5, jogos: 786, tipo: 'Mago de longe',
  resumo: 'Xerath te pokeia de muito longe e não tem fuga. Sobreviva à lane e use o R para pegar ele.',
  cuidado: [
    '[Q]: raio de muito longe.',
    '[E]: orbe que **atordoa**.',
    '[R]: artilharia de longe para finalizar.'],
  jogar: [
    'Ande de lado: as habilidades dele têm atraso.',
    'Se o poke estiver pesado, volte com 1 poção a mais.',
    'Ele não tem dash: o R pega ele.',
    'Troque quando o E dele estiver em recarga.'],
  janela: 'Com o **E (stun)** em recarga.',
  cedo: { seq: 'E → Q', obs: 'Ele tem mais alcance: farme e espere o 6.' },
  combo: { seq: 'E dele fora → E → Q → R → R → Ignite', obs: 'Ele tem pouca vida: o R mata.' },
  runas: 'Eletrocutar + Ignite ou Teleporte.' },

{ id: 'galio', nome: 'Galio', dd: 'Galio', dif: 3, wr: 51.3, jogos: 748, tipo: 'Tanque AP',
  resumo: 'Galio tem resistência mágica e te provoca com a W. O E dele é dash e marca ele.',
  cuidado: [
    '[W]: reduz o dano mágico e te **provoca**.',
    '[E]: dash que te **arremessa**.',
    '[R]: cai do céu em um aliado em qualquer lugar.'],
  jogar: [
    'Quando ele der o E, W com o Doom.',
    'Ele não te mata: farme e faça roam.',
    'Void Staff contra a resistência mágica dele.',
    'Avise o time quando ele usar o R.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E → Q', obs: 'Sem kill fácil.' },
  combo: { seq: 'E dele fora → E → Q → R → R', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Ignite ou Teleporte. Void Staff cedo.' },

{ id: 'aurelionsol', nome: 'Aurelion Sol', dd: 'AurelionSol', dif: 3, wr: 51.2, jogos: 340, tipo: 'Mago de escala',
  resumo: 'Aurelion Sol é lento e fraco no começo e escala muito. Tire farm dele cedo.',
  cuidado: [
    '[E] (singularidade): puxa para o centro.',
    '[W]: voo para atravessar o mapa.',
    '[R]: estrela que **atordoa** no centro.'],
  jogar: [
    'Pressione no lvl 1–5.',
    'Não lute dentro do E dele.',
    'Chame o jungler: ele odeia pressão.',
    'Feche o jogo antes dos 25 minutos.'],
  janela: 'Com o **W (voo)** em recarga.',
  cedo: { seq: 'E → Q → AA', obs: 'Tire farm dele.' },
  combo: { seq: 'voo fora → E → Q → R → R → Ignite', obs: 'Sem o voo, ele não foge.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'aurora', nome: 'Aurora', dd: 'Aurora', dif: 3, wr: 51.1, jogos: 505, tipo: 'Maga móvel',
  resumo: 'Aurora pula e fica invisível com a W. Os pulos perto de você marcam ela.',
  cuidado: [
    '[W]: salto e **invisibilidade** curta.',
    '[E]: explosão que te **empurra** e dá lentidão.',
    '[R]: área que prende quem tenta sair.'],
  jogar: [
    'Quando ela pular perto de você, use a W com o Doom.',
    'Saia do R dela antes de ele fechar.',
    'Troque quando a W dela estiver em recarga.',
    'Zhonya contra o all-in dela.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'E → Q', obs: 'Troca curta.' },
  combo: { seq: 'W dela fora → E → Q → R → R', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'viktor', nome: 'Viktor', dd: 'Viktor', dif: 3, wr: 50.9, jogos: 1345, tipo: 'Mago de controle',
  resumo: 'Viktor te pokeia com o laser e te prende no campo (W). Ele não tem dash.',
  cuidado: [
    '[E]: laser em linha.',
    '[W]: campo que dá lentidão e **atordoa** quem ficar dentro.',
    '[R]: tempestade que segue você.'],
  jogar: [
    'Saia do campo da W rápido.',
    'Troque quando a W dele estiver em recarga.',
    'Ele não tem dash: o R pega ele.',
    'Banshee\'s Veil se ele estiver forte.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'E → Q', obs: 'Troca curta.' },
  combo: { seq: 'W dele fora → E → Q → R → R → Ignite', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'hwei', nome: 'Hwei', dd: 'Hwei', dif: 3, wr: 50.2, jogos: 819, tipo: 'Mago de longe',
  resumo: 'Hwei tem muitas habilidades de longe, incluindo um **medo**. Ele não tem dash.',
  cuidado: [
    'Combinação **E → Q**: projétil que dá **medo**.',
    'Combinações de Q: poke de longe.',
    '[R]: área que dá lentidão crescente.'],
  jogar: [
    'Fique atrás dos minions contra os projéteis.',
    'Ele demora para combinar: ande de lado.',
    'Ele não tem dash: o R pega ele.',
    'Banshee\'s Veil contra o medo dele.'],
  janela: 'Depois que ele gastar o **medo** (E → Q).',
  cedo: { seq: 'E → Q', obs: 'Ele tem mais alcance: farme e espere o 6.' },
  combo: { seq: 'medo dele fora → E → Q → R → R → Ignite', obs: 'Ele tem pouca vida.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'ekko', nome: 'Ekko', dd: 'Ekko', dif: 3, wr: 50.1, jogos: 1126, tipo: 'Assassino AP',
  resumo: 'Ekko entra com o E (dash e blink) e volta no tempo com o R. Os dois perto de você marcam ele.',
  cuidado: [
    '[E]: dash e blink até você.',
    '[W]: bolha que **atordoa** depois de um tempo.',
    '[R]: volta no tempo e cura.'],
  jogar: [
    'Saia da bolha da W antes de ela explodir.',
    'Quando ele der o E em você, W com o Doom.',
    'Zhonya contra o all-in dele.',
    'Depois do R dele, ele fica sem fuga.'],
  janela: 'Com o **E** e o **R** dele em recarga.',
  cedo: { seq: 'E → Q → AA', obs: 'Troca curta.' },
  combo: { seq: 'R dele fora → E → Q → R → R', obs: 'Com o R dele pronto, ele foge.' },
  runas: 'Eletrocutar + Ignite. Zhonya\'s.' },

{ id: 'malzahar', nome: 'Malzahar', dd: 'Malzahar', dif: 3, wr: 50.0, jogos: 710, tipo: 'Mago de controle',
  resumo: 'Malzahar te prende com o R e tem um passivo que reduz dano e ignora CC. Tire com um auto antes.',
  cuidado: [
    '**Passivo**: reduz muito o dano e ignora CC (incluindo o medo do Doom) até levar um golpe. Um auto tira.',
    '[R]: **supressão** de ponto e clique.',
    '[Q]: **silêncio** em área.'],
  jogar: [
    'Tire o passivo dele com um auto antes do combo: depois disso, o Doom e o dano entram.',
    'Banshee\'s Veil bloqueia o R.',
    'Ele empurra muito: empurre também e faça roam.',
    'Não fique com pouca vida depois do 6.'],
  janela: 'Com o **passivo** dele tirado.',
  cedo: { seq: 'AA → E → Q', obs: 'O auto tira o passivo; o E e o Q entram.' },
  combo: { seq: 'passivo fora → E → Q → R → R → Ignite', obs: 'Ele não tem fuga.' },
  runas: 'Eletrocutar + Ignite. Banshee\'s Veil.' },

/* ---------- Difícil ---------- */
{ id: 'vladimir', nome: 'Vladimir', dd: 'Vladimir', dif: 4, wr: 49.7, jogos: 768, tipo: 'Mago de escala',
  resumo: 'Vladimir cura muito e desvia de tudo com a poça (W). Pressione cedo e corte a cura.',
  cuidado: [
    '[W] (poça): fica **intocável**. Desvia do seu R.',
    '[Q]: cura e dano.',
    '[R]: aumenta o dano que você leva.'],
  jogar: [
    'Pressione no lvl 1–5.',
    'Espere a poça antes do R.',
    'Morellonomicon e Ignite cortam a cura.',
    'Ele escala: feche o jogo cedo.'],
  janela: 'A **poça (W)** tem recarga longa.',
  cedo: { seq: 'E → Q → AA', obs: 'Troque sempre no começo.' },
  combo: { seq: 'poça fora → Ignite → E → Q → R → R', obs: 'Com a poça pronta, ele desvia do R.' },
  runas: 'Eletrocutar + Ignite. Morellonomicon.' },

{ id: 'mel', nome: 'Mel', dd: 'Mel', dif: 4, wr: 49.5, jogos: 461, tipo: 'Maga de longe',
  resumo: 'Mel devolve os seus projéteis com a W e te prende com o E. Ela tem mais alcance.',
  cuidado: [
    '[W]: devolve os seus projéteis. O seu Q e o primeiro R param nela.*',
    '[E]: **raiz***.',
    'Passivo / [R]: dano guardado que vira execute.'],
  jogar: [
    'Espere a W dela antes do Q e do R.',
    'A sua W e o E são área: ela não devolve.*',
    'Fique atrás dos minions contra o E.',
    'Banshee\'s Veil contra o E.'],
  janela: 'Com a **W** dela em recarga (~30 s* no começo).',
  cedo: { seq: 'E → Q', obs: 'Com a W dela pronta, não jogue o Q.' },
  combo: { seq: 'W dela fora → E → Q → R → R', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite ou Teleporte.' },

{ id: 'ziggs', nome: 'Ziggs', dd: 'Ziggs', dif: 4, wr: 48.4, jogos: 122, tipo: 'Mago de longe',
  resumo: 'Ziggs te pokeia de longe e destrói torres. Lane de sobreviver.',
  alerta: '**Só 122 partidas.**',
  cuidado: [
    '[Q]: bomba que quica.',
    '[W]: carga que te empurra (ou empurra ele, para fugir).',
    '[E]: minas no chão com lentidão.'],
  jogar: [
    'Ande de lado: as bombas são lentas.',
    'Não persiga pelas minas.',
    'O pulo da W perto de você marca ele.',
    'Proteja a torre: ele destrói rápido.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'E → Q', obs: 'Ele tem mais alcance: farme e espere o 6.' },
  combo: { seq: 'W dele fora → E → Q → R → R', obs: 'Ele tem pouca vida.' },
  runas: 'Eletrocutar + Teleporte.' },

{ id: 'cassiopeia', nome: 'Cassiopeia', dd: 'Cassiopeia', dif: 4, wr: 47.8, jogos: 255, tipo: 'Maga de luta longa',
  resumo: 'Cassiopeia te prende no chão (W), não deixa você usar o dash do R e te atordoa com o R.',
  cuidado: [
    '[W]: área que te impede de usar **dash** (o avanço do R).',
    '[E]: dano alto em alvo envenenado.',
    '[R]: se você estiver **de frente**, **atordoa**.'],
  jogar: [
    'Fique de costas para ela quando o R estiver pronto.',
    'Não use o R dentro da W dela: o avanço não funciona.',
    'Troque curto: luta longa é dela.',
    'Banshee\'s Veil contra o R.'],
  janela: 'Com o **R** e a **W** dela em recarga.',
  cedo: { seq: 'E → Q', obs: 'Troca curta, de longe.' },
  combo: { seq: 'W dela fora → E → Q → R → R', obs: 'Fora da W, o avanço funciona.' },
  runas: 'Eletrocutar + Teleporte.' },

/* ---------- Muito difícil ---------- */
{ id: 'velkoz', nome: 'Vel\'Koz', dd: 'Velkoz', dif: 5, wr: 45.6, jogos: 259, tipo: 'Mago de longe',
  resumo: 'Vel\'Koz te pokeia de longe com dano verdadeiro e não chega perto. Lane de sobreviver.',
  cuidado: [
    'Passivo: 3 acertos = **dano verdadeiro**.',
    '[E]: **arremesso** em área.',
    '[R]: laser que segue você.'],
  jogar: [
    'Ande de lado: as habilidades dele são lentas.',
    'Farme e espere o 6: o R pega ele.',
    'Banshee\'s Veil se ele estiver forte.',
    'Teleporte para não perder farm.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Farme. Ele ganha a troca de longe.' },
  combo: { seq: 'E dele fora → E → Q → R → R', obs: 'Ele tem pouca vida e não tem dash.' },
  runas: 'Eletrocutar + Teleporte.' },

{ id: 'kayle', nome: 'Kayle', dd: 'Kayle', dif: 5, wr: 41.9, jogos: 117, tipo: 'Escala',
  resumo: 'Kayle mid é fraca no começo e forte no late. Os dados dizem que ela vence: feche o jogo cedo.',
  alerta: '**Só 117 partidas.** O 41,9% está exagerado: trate como Difícil.',
  cuidado: [
    'Antes do 6 ela é corpo a corpo e fraca.',
    '[R]: deixa ela **invulnerável** por alguns segundos.',
    'Nos níveis 11 e 16 ela fica muito mais forte.'],
  jogar: [
    'Pressione no lvl 1–5 e chame o jungler.',
    'Não dê R com o R dela pronto.',
    'Faça roam: o mapa ganha o jogo antes de ela escalar.',
    'Feche o jogo antes dos 3 itens dela.'],
  janela: 'Antes do **lvl 6**, e com o R dela em recarga depois.',
  cedo: { seq: 'E → Q → AA', obs: 'Kill no começo com Ignite.' },
  combo: { seq: 'R dela fora → E → Q → R → R', obs: 'Com o R dela pronto, espere.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'gwen', nome: 'Gwen', dd: 'Gwen', dif: 5, wr: 38.9, jogos: 113, tipo: 'Lutadora AP',
  resumo: 'Gwen fica protegida na névoa (W) contra quem está fora. As suas habilidades de longe não entram.',
  alerta: '**Só 113 partidas.** O 38,9% está exagerado: trate como Difícil.',
  cuidado: [
    '[W] (névoa): quem está **fora** dela não acerta a Gwen.',
    '[Q]: o centro do corte dá dano verdadeiro.',
    '[E]: dash até você.'],
  jogar: [
    'Quando ela usar a névoa, saia ou espere acabar.',
    'O E dela é dash: marca ela. Use a W com o Doom quando ela entrar.',
    'Fique longe: ela é corpo a corpo.',
    'Zhonya contra o all-in dela.'],
  janela: 'Com a **W** (névoa) dela em recarga.',
  cedo: { seq: 'E → Q', obs: 'Troque de longe.' },
  combo: { seq: 'névoa fora → E → Q → R → R', obs: 'Dentro da névoa, o seu R não acerta.' },
  runas: 'Eletrocutar + Teleporte. Zhonya\'s.' }
);

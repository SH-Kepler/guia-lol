/* Diana mid: fichas Muito fácil e Fácil. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.DIANA_MU = window.DIANA_MU || [];
window.DIANA_MU.push(

/* ---------- Muito fácil ---------- */
{ id: 'tristana', nome: 'Tristana', dd: 'Tristana', dif: 1, wr: 68.0, jogos: 100, tipo: 'Atiradora',
  resumo: 'Tristana mid tem pouca vida e só foge com o pulo (W). Q → E e ela não escapa.',
  alerta: '**Só 100 partidas.** O número é alto demais para ser exato: leia como "lane boa".',
  cuidado: [
    '[W]: pulo longo para fugir ou entrar.',
    '[E]: bomba que explode depois de alguns autos.',
    '[R]: te **empurra** para longe.'],
  jogar: [
    'Espere ela gastar o pulo (W) e entre com Q → E.',
    'Lvl 3 você mata com Ignite.',
    'Depois do 6, guarde o E para depois do R dela (ela te empurra).',
    'Ela escala: feche cedo.'],
  janela: 'Com a **W** (pulo) dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela perde a troca de perto.' },
  combo: { seq: 'pulo fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'pantheon', nome: 'Pantheon', dd: 'Pantheon', dif: 1, wr: 63.1, jogos: 233, tipo: 'Lutador de early',
  resumo: 'Pantheon é forte no lvl 1–3, mas cai rápido. Depois do 6, você ganha as lutas longas.',
  cuidado: [
    '[W]: salto com **stun** de ponto e clique.',
    '[E]: escudo que bloqueia dano **da frente**.',
    '[Q]: lança de longe.'],
  jogar: [
    'Lvl 1–3: farme e não troque perto.',
    'Não entre com o escudo (E) dele ativo: espere acabar.',
    'Do 6 em diante, Q → E → R: você ganha.',
    'Cuidado com o R dele no seu bot.'],
  janela: 'Com a **W** e o **E** dele em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie com o Q; não dê o E cedo.' },
  combo: { seq: 'escudo fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'naafiri', nome: 'Naafiri', dd: 'Naafiri', dif: 1, wr: 61.3, jogos: 225, tipo: 'Assassina AD',
  resumo: 'A W e o R pegam os cães dela junto. Você ganha a troca longa.',
  cuidado: [
    '[Q]: adagas com sangramento.',
    '[E]: dash até você.',
    '[W]: ela e os cães avançam até você (dash longo). [R]: mais cães, escudo e velocidade.'],
  jogar: [
    'A W mata os cães: use quando ela entrar.',
    'Q → E nela sempre que ela for pegar minion.',
    'Lvl 6: o R puxa ela e os cães.',
    'Zhonya se ela estiver à frente.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'Q → E → W → AA', obs: 'Lute dentro da W.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'ezreal', nome: 'Ezreal', dd: 'Ezreal', dif: 1, wr: 60.8, jogos: 1695, tipo: 'Atirador',
  resumo: 'Ezreal te pokeia de longe, mas tem pouca vida. Depois que ele gastar o blink (E), ele morre.',
  cuidado: [
    '[Q]: poke de longe. Fique atrás dos minions.',
    '[E]: blink para fugir.',
    '[R]: dano global para finalizar.'],
  jogar: [
    'Entre com Q → E quando ele estiver sem o blink.',
    'Se ele usar o blink para fugir do E, o segundo E (com Moonlight) alcança.*',
    'Lvl 3 e 6: kill com Ignite.',
    'Não troque de longe com ele: você é corpo a corpo.'],
  janela: 'Com o **E** (blink) dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele não tem como trocar perto.' },
  combo: { seq: 'blink fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'cassiopeia', nome: 'Cassiopeia', dd: 'Cassiopeia', dif: 1, wr: 57.2, jogos: 285, tipo: 'Maga de luta longa',
  resumo: 'Cassiopeia não deixa dash dentro da W. Fora da W, você entra e ganha.',
  cuidado: [
    '[W]: área que **impede dash** (o seu E não funciona dentro dela).',
    '[R]: se você estiver **de frente**, **atordoa**.',
    '[E]: dano alto em alvo envenenado.'],
  jogar: [
    'Espere ela gastar a W antes de dar o E.',
    'Entre de lado ou por trás quando o R dela estiver pronto.',
    'Lvl 3: kill com Q → E → W e Ignite.',
    'Ela não tem fuga.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só com a W dela fora.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Com o R dela pronto, olhe de lado.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'ryze', nome: 'Ryze', dd: 'Ryze', dif: 1, wr: 56.9, jogos: 770, tipo: 'Mago de escala',
  resumo: 'Ryze é fraco cedo e não tem fuga. Lvl 3 e lvl 6 são seus.',
  cuidado: [
    '[W]: **raiz** de ponto e clique.',
    '[Q]: poke em linha.',
    '[R]: portal que leva o time dele junto.'],
  jogar: [
    'Entre quando a W dele estiver em recarga.',
    'Lvl 3: Q → E → W e Ignite.',
    'Pressione cedo: ele escala com mana.',
    'Avise o time quando ele usar o R.'],
  janela: 'Com a **W** (raiz) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele perde a troca curta.' },
  combo: { seq: 'raiz fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'sion', nome: 'Sion', dd: 'Sion', dif: 1, wr: 56.5, jogos: 154, tipo: 'Tanque',
  resumo: 'Sion mid tem muita vida e pouco dano. Você ganha a lane, mas não mata fácil.',
  alerta: '**Só 154 partidas.** Leia a cor com cuidado.',
  cuidado: [
    '[Q]: golpe carregado que **arremessa**.',
    '[E]: lentidão e menos armadura.',
    '[R]: corre até o seu time.'],
  jogar: [
    'Desvie do Q carregado: não dê o E na frente dele.',
    'Farme e pegue placas.',
    'Void Staff se ele ficar muito tanque.',
    'Avise o time quando ele usar o R.'],
  janela: 'Com o **Q** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Troque e saia.' },
  combo: { seq: 'Q fora → Q → E → R → W → E', obs: 'Kill só com o jungler.' },
  runas: 'Eletrocutar + Teleporte ou Ignite.' },

{ id: 'orianna', nome: 'Orianna', dd: 'Orianna', dif: 1, wr: 55.7, jogos: 1148, tipo: 'Maga de controle',
  resumo: 'Orianna tem pouca vida e não tem fuga. Entre com a bola longe dela.',
  cuidado: [
    'A **bola**: as habilidades saem dela.',
    '[E]: escudo com a bola nela.',
    '[R]: **puxa** todos em volta da bola.'],
  jogar: [
    'Entre quando a bola estiver longe dela.',
    'Lvl 3 e 6: kill com Ignite.',
    'Ela pode dar escudo em si mesma (E): conte isso no dano.',
    'Em teamfight, espere o R dela antes do seu.'],
  janela: 'Com a **bola longe** dela.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela perde a troca de perto.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'aurelionsol', nome: 'Aurelion Sol', dd: 'AurelionSol', dif: 1, wr: 55.7, jogos: 433, tipo: 'Mago de escala',
  resumo: 'Aurelion Sol é lento e fraco cedo. Pressione o lvl 3 e o 6.',
  cuidado: [
    '[E] (singularidade): puxa para o centro.',
    '[W]: voo para fugir.',
    '[R]: estrela que **atordoa** no centro.'],
  jogar: [
    'Lvl 3: Q → E → W e Ignite.',
    'Espere ele gastar o voo (W) antes do all-in.',
    'Chame o jungler: ele odeia pressão.',
    'Feche o jogo antes dos 25 minutos.'],
  janela: 'Com o **W** (voo) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Tire farm dele.' },
  combo: { seq: 'voo fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'leblanc', nome: 'LeBlanc', dd: 'Leblanc', dif: 1, wr: 55.2, jogos: 1387, tipo: 'Assassina AP',
  resumo: 'LeBlanc troca e volta com a W. Ela tem pouca vida: espere a W dela e entre.',
  cuidado: [
    '[W]: dash e volta para o lugar de onde saiu.',
    '[E]: corrente que te **prende**.',
    '[R]: repete a última habilidade.'],
  jogar: [
    'Quando ela der a W em você, responda com Q → E no lugar para onde ela volta.',
    'Saia da corrente (E) andando para longe.',
    'Banshee\'s Veil se ela estiver forte.',
    'Lvl 6: dê o R depois que ela voltar com a W: aí ela não tem fuga.'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela perde a luta longa.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'zed', nome: 'Zed', dd: 'Zed', dif: 1, wr: 54.9, jogos: 2762, tipo: 'Assassino AD',
  resumo: 'Zed troca com as sombras e foge com a W. Quando ele gastar a W, você entra e ganha.',
  cuidado: [
    '[W] / [R]: sombras; ele troca de lugar com elas.',
    '[Q]: shurikens de longe.',
    '[R]: marca e explode depois de 3 s.'],
  jogar: [
    'Entre quando a W (sombra) dele estiver em recarga.',
    'Zhonya quando a marca do R dele for explodir.',
    'O R puxa ele mesmo depois de ele trocar de lugar.*',
    'Plated Steelcaps se ele estiver forte.*'],
  janela: 'Com a **W** (sombra) dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele perde a troca longa.' },
  combo: { seq: 'sombra fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite. Zhonya\'s.' },

{ id: 'syndra', nome: 'Syndra', dd: 'Syndra', dif: 1, wr: 54.9, jogos: 1730, tipo: 'Maga de burst',
  resumo: 'Syndra não tem fuga. Depois do stun (E), você entra e ela morre.',
  cuidado: [
    '[E]: empurra as esferas; se acertar, **atordoa**.',
    '[W]: joga uma esfera ou um minion com lentidão.',
    '[R]: burst de ponto e clique.'],
  jogar: [
    'Espere o E dela antes de entrar.',
    'Lvl 3 e 6: kill com Ignite.',
    'Banshee\'s Veil contra o R.',
    'Ela pode te empurrar no meio do seu E: entre por fora da linha das esferas.'],
  janela: 'Com o **E** (stun) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só com o E dela fora.' },
  combo: { seq: 'stun fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'akshan', nome: 'Akshan', dd: 'Akshan', dif: 1, wr: 54.8, jogos: 1251, tipo: 'Atirador',
  resumo: 'Akshan troca com autos e foge com o gancho (E). Sem o gancho, você entra e ganha.',
  cuidado: [
    '[E]: gancho para balançar e atirar. É a fuga dele.',
    'Passivo: o 3º golpe dá dano e escudo.',
    '[W]: fica invisível longe de você.'],
  jogar: [
    'Entre quando o gancho estiver em recarga.',
    'Lvl 3 e 6: kill com Ignite.',
    'O R puxa ele do balanço.*',
    'Zhonya contra o R dele.'],
  janela: 'Com o **E** (gancho) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele perde a troca de perto.' },
  combo: { seq: 'gancho fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

/* ---------- Fácil ---------- */
{ id: 'azir', nome: 'Azir', dd: 'Azir', dif: 2, wr: 54.4, jogos: 594, tipo: 'Mago de escala',
  resumo: 'Azir luta com soldados e te empurra com o R. Sem o E dele, ele não foge.',
  cuidado: [
    'Soldados (W): batem em área.',
    '[E]: dash até um soldado.',
    '[R]: parede de soldados que te **empurra**.'],
  jogar: [
    'Entre quando os soldados estiverem longe dele.',
    'Lvl 3: kill com Ignite.',
    'Depois do 6, guarde o segundo E para depois do R dele.',
    'Pressione cedo: ele escala.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele é fraco antes dos itens.' },
  combo: { seq: 'E fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'locke', nome: 'Locke', dd: 'Locke', dif: 2, wr: 54.3, jogos: 1392, tipo: 'Assassino AP (novo)',
  resumo: 'Locke é corpo a corpo como você. Ganhe a troca curta e não fique com pouca vida perto do R dele.',
  alerta: '**Campeão novo (26.13).** Valores do kit podem mudar por patch: confirme no cliente.',
  cuidado: [
    '[E]: blink e dash no próximo auto. Abate reseta.',
    '[Q]: pregos com lentidão.',
    '[R]: totem que **executa** com pouca vida (~10–12%*).'],
  jogar: [
    'Troque com Q → E → W quando ele gastar o E.',
    'Fique fora dos pregos (Q).',
    'Não lute dentro do totem dele com pouca vida.',
    'Zhonya contra o all-in.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'O escudo da W ganha a troca curta.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'taliyah', nome: 'Taliyah', dd: 'Taliyah', dif: 2, wr: 54.3, jogos: 571, tipo: 'Maga de controle',
  resumo: 'Taliyah te arremessa com a W e corta o seu dash nas pedras (E). Sem a W, ela morre.',
  cuidado: [
    '[E]: campo de pedras; se você der dash nele, leva dano e fica atordoada.*',
    '[W]: **arremesso** com atraso.',
    '[R]: parede longa para fugir.'],
  jogar: [
    'Não dê o E por cima das pedras.',
    'Espere ela gastar a W.',
    'Lvl 3 e 6: kill com Ignite.',
    'Avise o time quando ela sumir (roam com o R).'],
  janela: 'Com a **W** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Sem pedras no caminho.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'jayce', nome: 'Jayce', dd: 'Jayce', dif: 2, wr: 54.3, jogos: 164, tipo: 'Lutador de longe',
  resumo: 'Jayce te pokeia de longe e te empurra com o martelo (E). Sem o empurrão, você ganha.',
  alerta: '**Só 164 partidas.** Leia a cor com cuidado.',
  cuidado: [
    '**Canhão**: Q pelo portal com muito dano de longe.',
    '**Martelo** [E]: te **empurra** para longe.',
    '**Martelo** [Q]: salta em você.'],
  jogar: [
    'Fique atrás dos minions contra o canhão.',
    'Entre quando o martelo (E) estiver em recarga.',
    'Lvl 6: o R não deixa ele te empurrar e fugir.*',
    'Kill com Ignite.'],
  janela: 'Com o **E do martelo** em recarga.',
  cedo: { seq: 'Q', obs: 'Pokeie; entre só sem o empurrão.' },
  combo: { seq: 'empurrão fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'qiyana', nome: 'Qiyana', dd: 'Qiyana', dif: 2, wr: 54.2, jogos: 581, tipo: 'Assassina AD',
  resumo: 'Qiyana é forte no lvl 2–3 e no R perto de paredes. Ganhe a luta longa.',
  cuidado: [
    '[E]: dash até você.',
    '[R]: te empurra; se bater em parede, **atordoa**.',
    '[Q] com água: **raiz** curta.'],
  jogar: [
    'Fique longe de paredes depois do 6.',
    'A W com escudo ganha a troca curta.',
    'Zhonya contra o all-in.',
    'Lvl 6: o seu R puxa ela de volta.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Lvl 2–3 ela é forte: troque só com o escudo.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'katarina', nome: 'Katarina', dd: 'Katarina', dif: 2, wr: 54.1, jogos: 2566, tipo: 'Assassina AP',
  resumo: 'Katarina tem pouca vida e entra com o E. Mate ela no lvl 3 e use o R antes de ela começar a girar.',
  cuidado: [
    '[E]: blink até você ou uma adaga.',
    'Adagas no chão: dano em área.',
    '[R]: gira lançando facas.'],
  jogar: [
    'Fique longe das adagas.',
    'Lvl 3: Q → E → W e Ignite: ela tem pouca vida.',
    'Zhonya contra o R dela.',
    'Ignite corta a cura dela.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela é fraca no lvl 1–3.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'anivia', nome: 'Anivia', dd: 'Anivia', dif: 2, wr: 54.0, jogos: 498, tipo: 'Maga de controle',
  resumo: 'Anivia te corta com a parede (W) e renasce no ovo. Entre com a parede em recarga.',
  cuidado: [
    '[Q]: orbe que **atordoa**.',
    '[W]: parede de gelo que bloqueia o caminho.',
    'Passivo: vira **ovo** e renasce.'],
  jogar: [
    'Entre quando a parede estiver em recarga.',
    'Antes de matar, olhe se o ovo está pronto.',
    'Pressione cedo: ela escala.',
    'O E vai até o alvo mesmo por cima da parede*.'],
  janela: 'Com a **W** (parede) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ela é fraca antes dos itens.' },
  combo: { seq: 'parede fora → Q → E → R → W → E', obs: 'Kill de verdade só sem o ovo.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'talon', nome: 'Talon', dd: 'Talon', dif: 2, wr: 53.7, jogos: 555, tipo: 'Assassino AD',
  resumo: 'Talon troca com W → Q. O escudo da W ganha a troca; depois do 6, o R puxa ele.',
  cuidado: [
    '[Q]: dash até você e golpe.',
    '[W]: lâminas com lentidão.',
    '[R]: fica invisível e mais rápido.'],
  jogar: [
    'A W com escudo quando ele entrar.',
    'Zhonya cedo se ele estiver forte.',
    'Avise o time quando ele sumir (roam pelas paredes).',
    'Lvl 6: kill com Ignite.'],
  janela: 'Com o **Q** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Troca curta com escudo.' },
  combo: { seq: 'Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite. Zhonya\'s.' },

{ id: 'sylas', nome: 'Sylas', dd: 'Sylas', dif: 2, wr: 53.3, jogos: 2191, tipo: 'Lutador AP',
  resumo: 'Sylas cura e rouba o seu R. Ganhe as trocas curtas e corte a cura.',
  cuidado: [
    '[E]: dash e corrente que te puxa.',
    '[W]: salta e cura mais com pouca vida.',
    '[R]: rouba o seu R (puxa você e o seu time).'],
  jogar: [
    'Troque quando o E dele estiver em recarga.',
    'Ignite antes de ele usar a W (cura).',
    'Morellonomicon se ele curar muito.',
    'Em teamfight, cuidado com o seu R na mão dele.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Troca curta.' },
  combo: { seq: 'Q → E → R → Ignite → W → E', obs: 'Ignite antes da W dele.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'fizz', nome: 'Fizz', dd: 'Fizz', dif: 2, wr: 53.2, jogos: 1689, tipo: 'Assassino AP',
  resumo: 'Fizz desvia de tudo com o E. Espere o E dele antes do R.',
  cuidado: [
    '[E]: fica **intocável** e pula. Desvia do Q e do R.',
    '[Q]: dash até você.',
    '[R]: tubarão que te **arremessa**.'],
  jogar: [
    'Espere o E dele antes do R.',
    'Zhonya contra o tubarão.',
    'Lvl 3: kill com Ignite se ele gastar o E na wave.',
    'O tubarão atravessa minions: desvie andando para o lado.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Lvl 1–3 você ganha.' },
  combo: { seq: 'E dele fora → Q → E → R → W → E', obs: 'Com o E dele pronto, ele desvia do R.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'yone', nome: 'Yone', dd: 'Yone', dif: 2, wr: 53.0, jogos: 1921, tipo: 'Lutador AD',
  resumo: 'Yone troca com o E e volta para o corpo. Entre depois que ele voltar.',
  cuidado: [
    '[Q3]: dash com **arremesso**.',
    '[E]: sai do corpo e volta depois.',
    '[R]: avança, **arremessa** e puxa.'],
  jogar: [
    'Entre quando ele voltar do E (o E fica em recarga).',
    'Desvie do Q3 antes de dar o E.',
    'Zhonya contra o R dele.',
    'Pressione cedo: ele precisa de itens.'],
  janela: 'Com o **E** e o **Q3** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Ele é fraco no lvl 1–2.' },
  combo: { seq: 'E dele fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'viktor', nome: 'Viktor', dd: 'Viktor', dif: 2, wr: 52.9, jogos: 1980, tipo: 'Mago de controle',
  resumo: 'Viktor te prende no campo (W). Sem a W, ele não foge.',
  cuidado: [
    '[W]: campo que dá lentidão e **atordoa**.',
    '[E]: laser em linha.',
    '[R]: tempestade que te segue.'],
  jogar: [
    'Entre quando a W dele estiver em recarga.',
    'Se ele colocar a W, saia antes de dar o E.',
    'Lvl 3 e 6: kill com Ignite.',
    'Ele não tem dash.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só com a W dele fora.' },
  combo: { seq: 'W fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'malzahar', nome: 'Malzahar', dd: 'Malzahar', dif: 2, wr: 52.8, jogos: 1241, tipo: 'Mago de controle',
  resumo: 'Malzahar tem um passivo que reduz dano e ignora CC, e o R que te prende. Tire o passivo antes do all-in.',
  cuidado: [
    '**Passivo**: reduz muito o dano e ignora CC até levar um golpe.',
    '[R]: **supressão** de ponto e clique.',
    '[Q]: **silêncio** em área.'],
  jogar: [
    'Tire o passivo com um auto ou o Q: o Q ainda deixa Moonlight* e o E volta.',
    'Sem o passivo, o seu dano entra inteiro.',
    'Banshee\'s Veil contra o R.',
    'Ele não tem fuga.'],
  janela: 'Com o **passivo** dele tirado.',
  cedo: { seq: 'AA ou Q (passivo) → E → W → AA', obs: 'Sem o passivo, o resto entra inteiro.' },
  combo: { seq: 'passivo fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'lux', nome: 'Lux', dd: 'Lux', dif: 2, wr: 52.7, jogos: 973, tipo: 'Maga de longe',
  resumo: 'Lux te prende com o Q. Sem o Q, ela morre no seu all-in.',
  cuidado: [
    '[Q]: **raiz** em linha.',
    '[W]: escudo para ela e aliados.',
    '[E]: área com lentidão.'],
  jogar: [
    'Fique atrás dos minions contra o Q.',
    'Entre quando o Q dela estiver em recarga.',
    'Lvl 3 e 6: kill com Ignite.',
    'Banshee\'s Veil se ela estiver forte.'],
  janela: 'Com o **Q** (raiz) em recarga.',
  cedo: { seq: 'Q → E → AA → W', obs: 'Só com o Q dela fora.' },
  combo: { seq: 'raiz fora → Q → E → R → W → E', obs: 'Kill com Ignite.' },
  runas: 'Eletrocutar + Ignite.' }
);

/* Fichas: Difícil (dif 4) e Muito difícil (dif 5). */
window.MATCHUPS = window.MATCHUPS || [];
window.MATCHUPS.push(

{ id: 'diana', nome: 'Diana', dd: 'Diana', dif: 4, wr: 49.8, jogos: 2044, tipo: 'Lutadora AP',
  resumo: 'Muito forte no lvl 3 e com escudo que come o seu combo. Jogo de paciência.',
  cuidado: [
    '[Q] (marca lunar) + [E] (dash): com a marca, ela tem o segundo dash.',
    '[W] (escudo): absorve o seu burst.',
    '[R] (puxada em área) no lvl 6: te puxa até de dentro da sombra.'],
  jogar: [
    'Desvie do Q: sem a marca, ela não tem o segundo dash.',
    'Bata Q de longe e não fique perto dela no lvl 3.',
    'Espere ela gastar o escudo (W) para dar all-in.'],
  janela: '**Q errado** = sem segundo dash e sem kill para ela. Recarga do Q: ~8 s*. Recarga do escudo (W): ~15 s* no começo.',
  niveis: '**Lvl 3 com o Q acertado** é kill potencial para ela. Lvl 6: R com puxada.',
  combo: { seq: 'ela erra o Q → W → E → Q → recue', obs: 'All-in só com o escudo dela fora.' },
  runas: 'Doran\'s Blade + Poção. Maw of Malmortius.' },

{ id: 'swain', nome: 'Swain', dd: 'Swain', dif: 4, wr: 49.7, jogos: 310, tipo: 'Mago tanque',
  resumo: 'Mago tanque que cura no R. É lento, mas vence trocas longas.',
  cuidado: [
    '[E]: puxada com root na volta.',
    '[R]: cura e drena em área.',
    '[Q]: dano em cone.',
    'Passivo: puxa quem está imobilizado.'],
  jogar: [
    'Desvie do E na volta: preste atenção ao ângulo.',
    'Não lute dentro do R dele: saia com a sombra.',
    'Executioner\'s Calling cedo.',
    'Trocas curtas no começo e roam.'],
  janela: 'Recarga do **E (root)**: ~10 s* no começo. Com o E fora, ele não te segura.',
  combo: { seq: 'W → E → Q → recue', obs: 'Nada de luta longa contra o R dele.' },
  runas: 'First Strike. Executioner\'s Calling.' },

{ id: 'pantheon', nome: 'Pantheon', dd: 'Pantheon', dif: 4, wr: 49.7, jogos: 570, tipo: 'Lutador',
  resumo: 'Ele ganha o lvl 1–3 e trava o seu combo com stun. O escudo dele só bloqueia de frente.',
  cuidado: [
    '[W] (stun de ponto e clique): quebra o seu combo.',
    '[E] (escudo): bloqueia dano de frente.',
    '[Q]: poke de longe.',
    'Passivo com 5 acúmulos: a próxima habilidade é empoderada. Com o passivo cheio, não troque.'],
  jogar: [
    'Respeite o lvl 1–3: farme com Q e não troque perto dele.',
    'O seu R te põe **atrás dele**, onde o escudo do E não bloqueia.',
    'Ele perde força com o tempo: jogue para escalar e para o seu jungler.',
    'Plated Steelcaps no primeiro back.'],
  janela: 'Com o **W (stun)** fora, ele não trava o seu combo.',
  niveis: 'Lvl 1–3 é o pico dele. Depois ele cai.',
  combo: { seq: 'espere o W → R (atrás dele) → Ignite → E → Q → AA', obs: 'Caindo atrás, o escudo dele não serve.' },
  runas: 'Doran\'s Helm ou Doran\'s Blade. Plated Steelcaps. Teleporte é aceitável.' },

{ id: 'lissandra', nome: 'Lissandra', dd: 'Lissandra', dif: 4, wr: 49.5, jogos: 3570, tipo: 'Maga de controle',
  resumo: 'Feita para pegar assassinos: root, lentidão e um R que te congela ou salva ela.',
  cuidado: [
    '[R] (Túmulo Gelado): em você, congela; nela mesma, stasis.',
    '[W]: root em área ao redor dela.',
    '[Q]: lentidão.'],
  jogar: [
    'Nunca dê R sem saber onde está o R dela: ela vai te congelar.',
    'Se ela usar o R em si quando você der R, **a marca estoura enquanto ela está em stasis e não causa dano**. Guarde o combo para depois do efeito.',
    'Edge of Night bloqueia o R ou a W dela.',
    'Jogue para farm e roam: ela é forte contra você na lane.'],
  janela: 'Com o **R** dela fora, ela não tem como te parar nem se salvar.',
  combo: { seq: 'espere o R dela → R → Ignite → E → Q → AA', obs: 'Com Edge of Night ativo, você pode entrar com o R dela pronto.' },
  runas: 'First Strike. Edge of Night cedo. Mercury\'s.' },

{ id: 'annie', nome: 'Annie', dd: 'Annie', dif: 4, wr: 49.4, jogos: 1281, tipo: 'Maga de burst',
  resumo: 'Stun no passivo e muito burst com o Tibbers, que ganhou buff no 26.23. Conte os acúmulos dela.',
  cuidado: [
    'Passivo: stun no 4º feitiço.',
    '[R] (Tibbers): stun e muito dano. **Flash + Tibbers** te pega mesmo de longe.',
    '[E]: escudo que absorve dano.'],
  jogar: [
    'Conte os acúmulos do passivo. Com o stun pronto (brilho branco), não entre e fique a mais de ~600 de distância.',
    'Troque quando ela gastar o stun na wave.',
    'Ela tem pouco alcance: poke com Q de longe.',
    'Edge of Night bloqueia o stun do passivo ou do Tibbers.'],
  janela: '**Stun** gasto = 4 feitiços até o próximo.',
  niveis: 'Lvl 6: Flash + Tibbers é kill em você se estiver baixo.',
  combo: { seq: 'ela gasta o stun → W → R → Ignite → E → Q', obs: 'Com o brilho branco, só poke de longe.' },
  runas: 'Edge of Night. Mercury\'s. Maw of Malmortius.',
  patch: '26.23: Tibbers com mais vida e escala com vida bônus.' },

{ id: 'irelia', nome: 'Irelia', dd: 'Irelia', dif: 4, wr: 49.2, jogos: 1471, tipo: 'Lutadora',
  resumo: 'Muito forte com o passivo cheio e reseta o Q nos minions. Lane de sobrevivência.',
  cuidado: [
    '[Q]: reseta em alvos marcados ou com pouca vida.',
    '[E]: stun entre as duas lâminas.',
    '[W]: reduz dano físico. Não jogue o combo na W dela.',
    'Passivo cheio = muito dano e velocidade de ataque.'],
  jogar: [
    'Não deixe ela acumular o passivo nos minions: bata Q nela quando ela pular.',
    'Desvie do E andando perpendicular à linha das lâminas.',
    'Não fique perto de minions com pouca vida: ela usa eles para chegar em você.',
    'Seja paciente: depois do 6 e com itens você tem mais chance.'],
  janela: 'Recarga do **E (stun)**: ~16 s* no começo. Com o E fora e sem minions baixos perto de você, ela não tem como te prender.',
  combo: { seq: 'W → Q → recue', obs: 'Troque curto. Luta longa com o passivo cheio é dela.' },
  runas: 'First Strike ou Eletrocutar. Doran\'s Helm. Plated Steelcaps. Teleporte é aceitável.' },

{ id: 'malzahar', nome: 'Malzahar', dd: 'Malzahar', dif: 4, wr: 49.1, jogos: 2215, tipo: 'Mago de controle',
  resumo: 'Ele empurra, te silencia e tem um R de supressão que trava todo o seu combo.',
  cuidado: [
    '[Q] (Chamado do Vazio): **silêncio**. Sem W e R, você não foge. É a principal causa de morte nessa lane.',
    '[R]: supressão que cancela o seu combo.',
    'Passivo (Vazio Deslocado): reduz muito o dano que ele leva e dá imunidade a CC. Volta depois de um tempo sem levar dano.',
    'Voidlings e E empurram a wave o tempo todo.'],
  jogar: [
    'Quebre o passivo antes de trocar: um auto, o E ou um Q que acerte primeiro. Depois o resto entra cheio.',
    'Desvie do Q dele: os dois portais aparecem dos lados do alvo.',
    'Edge of Night bloqueia o R dele. Quicksilver ou Mercurial removem a supressão.',
    'Ele empurra o tempo todo: deixe ele empurrar e roame.'],
  janela: 'Com o **Q (silêncio)** e o **R** fora, ele não tem como te parar.',
  combo: { seq: 'W → E (o E da sombra quebra o passivo) → Q → recue', obs: 'O E da sombra chega primeiro e tira o passivo, e aí o Q entra cheio. Sem R com o R dele pronto, a menos que você tenha Edge of Night.' },
  runas: 'Edge of Night. Quicksilver se ele for o seu maior problema.' },

{ id: 'zoe', nome: 'Zoe', dd: 'Zoe', dif: 4, wr: 49.1, jogos: 1384, tipo: 'Maga de poke',
  resumo: 'Se a bolha do sono acertar, o Q dela te mata. Muito alcance e pouco tempo de reação.',
  cuidado: [
    '[E] (sono): atravessa paredes.',
    '[Q] de longe: dano dobrado em alvo dormindo.',
    '[R] (portal): para trocar e voltar.',
    'Ela pega feitiços de invocador do chão (W).'],
  jogar: [
    'Fique atrás de minions: a bolha colide.',
    'Edge of Night bloqueia a bolha.',
    'Troque quando o E estiver fora.',
    'Ela é imóvel fora do R. Depois do 6, dê R nela quando ela usar o portal.'],
  janela: 'Recarga do **E (sono)**: ~16 s* ou mais.',
  combo: { seq: 'espere o E dela → W → R → Ignite → E → Q', obs: 'Com a bolha pronta, não entre.' },
  runas: 'Edge of Night. Não conte com tenacidade contra o sono.' },

{ id: 'katarina', nome: 'Katarina', dd: 'Katarina', dif: 4, wr: 48.3, jogos: 3138, tipo: 'Assassina',
  resumo: 'Muito reset em teamfight. Na lane você tem mais poke, mas ela vence as brigas no mapa.',
  cuidado: [
    'Shunpo (E) nas adagas para entrar.',
    '[W]: adaga + velocidade.',
    '[R] (Lótus Mortal): muito dano em área.',
    'Ela reseta tudo com kills.'],
  jogar: [
    'Não fique em cima das adagas no chão.',
    'Poke com Q de longe: ela precisa chegar perto para trocar.',
    'O Zed não tem CC para cortar o R dela: **saia do alcance com a W**.',
    'No mid game, não deixe ela ter resets fáceis em teamfight: foque ela antes.'],
  janela: 'Com o **E (Shunpo)** fora, ela não chega em você.',
  combo: { seq: 'ela gasta o E → W para trás → R → Ignite → E → Q → AA', obs: 'Se ela começar o R, use a W2 para sair do alcance.' },
  runas: 'Maw of Malmortius: ela não tem CC, então tenacidade e Mercury\'s não servem.' },

{ id: 'chogath', nome: 'Cho\'Gath', dd: 'Chogath', dif: 4, wr: 47.5, jogos: 282, tipo: 'Tanque',
  resumo: 'Tanque que te silencia. Você não mata ele: jogue para o mapa.',
  cuidado: [
    '[Q] (knockup) e [W] (silêncio): quebram o seu combo.',
    '[R]: execute com dano verdadeiro (Feast).',
    'Ele fica tanque muito rápido.'],
  jogar: [
    'Não tente all-in: ele te silencia e você fica sem W e R.',
    'Poke com W → Q de longe e roame.',
    'Lord Dominik\'s ou Serylda\'s para lutar contra ele no late.'],
  janela: 'Recarga do **W (silêncio)**: ~13 s* no começo. Com ele fora, você pode trocar mais perto.',
  combo: { seq: 'W → Q → recue', obs: 'Gaste o R nos outros, não nele.' },
  runas: 'First Strike. Lord Dominik\'s. Mercury\'s.' },

/* ---------- Muito difícil ---------- */

{ id: 'xerath', nome: 'Xerath', dd: 'Xerath', dif: 5, wr: 47.1, jogos: 1713, tipo: 'Mago de artilharia',
  resumo: 'Poke de longe e stun. Se você chegar perto, ele morre. O desafio é chegar.',
  cuidado: [
    '[E] (stun): skillshot.',
    '[Q] e [W] de longe para poke.',
    '[R] (artilharia): finaliza de muito longe.'],
  jogar: [
    'Long Sword + 3 Poções para aguentar o poke.',
    'Desvie do E com a sombra ou andando. Com o E fora, ele não tem defesa.',
    'Lvl 3 com o E fora: W → E → Q + Ignite.',
    'Jogue com o jungler: ele é imóvel e morre para gank.',
    'Roame: ele não pode te seguir.'],
  janela: 'Recarga do **E (stun)**: ~13 s* no começo. É a **única** janela.',
  combo: { seq: 'ele erra o E → W → W2 → R → Ignite → E → Q', obs: 'Você precisa da W2 para chegar perto dele. Com o E dele pronto, não chegue perto.' },
  runas: 'First Strike com Absorb Life. Long Sword + 3 Poções. Teleporte é aceitável.' },

{ id: 'ekko', nome: 'Ekko', dd: 'Ekko', dif: 5, wr: 46.6, jogos: 3136, tipo: 'Assassino AP',
  resumo: 'O R dele desfaz o seu combo e a W dele te segura. Ele é favorito nos números.',
  cuidado: [
    '[R] (volta no tempo): cura e desvia da marca se ele usar no estouro.',
    '[W]: stun em área com escudo.',
    '[E]: dash com auto empoderado.',
    'Passivo (3 acertos): velocidade e dano. Evite trocas longas.'],
  jogar: [
    'Não lute dentro da W dele: o stun é forte e ele ganha escudo.',
    'Com o R dele pronto, não faça all-in: espere ele usar.',
    'O R dele volta para onde ele estava ~4 s antes. Lembre onde ele estava e não lute em cima desse ponto.',
    'Trocas curtas no começo e roam.'],
  janela: 'Com o **R** dele fora (recarga longa), o all-in é possível.',
  combo: { seq: 'espere o R dele → R → Ignite → E → Q → AA', obs: 'Com o R dele pronto, só poke.' },
  runas: 'Edge of Night. Mercury\'s. Maw of Malmortius.' },

{ id: 'garen', nome: 'Garen', dd: 'Garen', dif: 5, wr: 46.4, jogos: 267, tipo: 'Lutador (top no mid)',
  resumo: 'Top laner que às vezes vai mid. O silêncio e o R de execute dele são muito difíceis.',
  cuidado: [
    '[Q]: silêncio. Tira a sua W e o seu R. Também dá velocidade e limpa lentidões: a sombra não te salva se ele chegar.',
    '[R]: execute com dano verdadeiro.',
    '[W]: redução de dano e tenacidade.'],
  jogar: [
    'Não lute perto dele: poke com Q e saia.',
    'Mantenha a vida alta para não cair no R dele.',
    'Roame: ele não acompanha bem.',
    'Lord Dominik\'s ou Serylda\'s no late.'],
  janela: 'Com o **Q** dele fora, ele não te silencia.',
  combo: { seq: 'W → Q → recue', obs: 'Não troque de perto.' },
  runas: 'First Strike. Plated Steelcaps.' },

{ id: 'malphite', nome: 'Malphite', dd: 'Malphite', dif: 5, wr: 46.3, jogos: 1443, tipo: 'Tanque (top no mid)',
  resumo: 'Tanque de armadura que você não mata e que te mata no R. Jogue para o mapa.',
  cuidado: [
    '[R]: knockup imparável.',
    '[Q]: lentidão que rouba a sua velocidade.',
    'Armadura alta + escudo do passivo. O escudo some quando ele leva dano.'],
  jogar: [
    'Não tente matar o Malphite: farme e roame.',
    'Q nele antes de trocar para tirar o escudo.',
    'Edge of Night bloqueia o R.',
    'Split push no lado oposto a ele no mid game.',
    'Lord Dominik\'s ou Serylda\'s para o late game.'],
  combo: { seq: 'W → Q → recue', obs: 'Gaste o R nos carries.' },
  runas: 'First Strike. Edge of Night. Lord Dominik\'s. Teleporte é aceitável.' },

{ id: 'nasus', nome: 'Nasus', dd: 'Nasus', dif: 5, wr: 44.6, jogos: 379, tipo: 'Lutador (top no mid)',
  resumo: 'Fraco no começo, monstro no late. Você precisa ganhar a lane e o jogo cedo.',
  cuidado: [
    '[W] (Murchar): lentidão forte.',
    '[E]: redução de armadura.',
    'Acúmulos do Q: quanto mais ele farma, mais forte fica.',
    '[R] (Fúria): ele fica muito tanque. Não lute dentro do R.'],
  jogar: [
    'Lvl 1–5: zone e negue os acúmulos com Q.',
    'O Murchar te mata em luta: não lute com ele no late.',
    'Roame e ganhe o jogo no early: ele escala para o late.',
    'Não deixe ele farmar livre: é o único jeito dele ficar forte.'],
  niveis: 'Lvl 6 (Fúria) e cada 100 acúmulos de Q. Quanto mais tempo, pior.',
  combo: { seq: 'W → E → Q → AA → Ignite', obs: 'All-in no lvl 3 se ele estiver baixo. Depois do 6, só com o R dele fora.' },
  runas: 'Eletrocutar. Lord Dominik\'s. Edge of Night bloqueia o Murchar.' },

{ id: 'riven', nome: 'Riven', dd: 'Riven', dif: 5, wr: 44.2, jogos: 285, tipo: 'Lutadora',
  resumo: 'Muita mobilidade e escudo. Ela vence quase todas as trocas contra você.',
  cuidado: [
    '[Q] 3 (knockup) e [W] (stun em área).',
    '[E] (escudo): absorve o seu combo.',
    '[R]: dano extra e execute.'],
  jogar: [
    'Mantenha distância: ela precisa chegar perto para trocar.',
    'Use a sombra para fugir do W e do Q3.',
    'Plated Steelcaps e Doran\'s Helm.',
    'Jogue para escalar e ajude o seu time.'],
  janela: 'Gastou os **3 Qs**? Ela fica ~10 s* ou mais sem mobilidade.',
  combo: { seq: 'ela gasta os 3 Qs → W → E → Q → recue', obs: 'Não troque com o escudo dela pronto.' },
  runas: 'First Strike. Doran\'s Helm. Plated Steelcaps.' },

{ id: 'kayle', nome: 'Kayle', dd: 'Kayle', dif: 5, wr: 43.8, jogos: 235, tipo: 'Escala (top no mid)',
  resumo: 'Fraca até o lvl 6, depois muito forte. O R dela anula o seu R. Você precisa ganhar antes.',
  alerta: '**Amostra pequena.** 43,8% com 235 partidas é provavelmente ruído. É uma lane que você ganha no lvl 1–5 se jogar bem.',
  cuidado: [
    '[R]: invulnerável no estouro da sua marca.',
    'Lvl 6: vira à distância e começa a escalar.',
    '[W]: cura e velocidade.'],
  jogar: [
    'Lvl 1–5: abuse dela, que é corpo a corpo e fraca.',
    'Não deixe ela farmar livre: zone com Q.',
    'Depois do 6, só dê R com o R dela fora.',
    'Feche o jogo antes do late: ela escala muito mais.'],
  janela: 'Com o **R** dela fora, a sua marca entra.',
  niveis: 'Lvl 6 (à distância), lvl 11 e lvl 16. A cada um ela fica muito mais forte.',
  combo: { seq: 'W → E → Q → AA → Ignite', obs: 'Lvl 3 com ela abaixo de 50%: kill.' },
  runas: 'Eletrocutar + Ignite. Feche cedo.' }
);

/* Fichas: Muito fácil (dif 1) e Fácil (dif 2). Corrigidas pela revisão de 28/11/2026. */
window.MATCHUPS = window.MATCHUPS || [];
window.MATCHUPS.push(

{ id: 'ezreal', nome: 'Ezreal', dd: 'Ezreal', dif: 1, wr: 59.6, jogos: 668, tipo: 'Atirador',
  resumo: 'Atirador frágil, sem CC e com uma única fuga. Cada vez que o E dele sai da recarga, ele vira alvo.',
  cuidado: [
    '[E] (Salto Arcano): não anula a marca, mas tira ele do alcance do seu E e Q de follow-up.',
    'Poke constante de [Q] se você ficar parado atrás da wave.',
    'O R dele de longe para finalizar quando você volta com pouca vida.'],
  jogar: [
    'Ande na diagonal: o Q dele é linha reta e colide com minions. Fique atrás da wave.',
    'Lvl 2–3: troque W → E → Q sempre que ele usar o Q em minion. Ele fica sem resposta.',
    'Gastou o E? Feche a distância e jogue tudo, com Ignite.',
    'No 6, dê R **depois** que o E dele sair. Kill quando ele estiver abaixo de ~50% e você acertar W + E + Q.',
    'Ele não pune o seu roam: empurre e vá bot ou top.'],
  janela: 'Recarga do **E (Salto Arcano)**: ~19–25 s* no começo, mas **cada Q que ele acerta (até em minion) reduz 1,5 s***. Na prática a janela é de ~10–15 s: entre logo depois que ele usar o E.',
  combo: { seq: 'espere o E → R → Ignite → E → Q → AA → W para seguir', obs: 'Guarde a W para seguir se ele ainda tiver Flash.' },
  runas: 'Eletrocutar é ótimo aqui. Ionian Boots. Edge of Night não é necessário.' },

{ id: 'aurelionsol', nome: 'Aurelion Sol', dd: 'AurelionSol', dif: 1, wr: 55.7, jogos: 598, tipo: 'Mago de escala',
  resumo: 'Mago que escala absurdo, mas é lento e frágil no começo. A lane é sua até ele ficar grande.',
  cuidado: [
    '[E] (Singularidade): puxa para o centro e corta o seu caminho de fuga.',
    '[R]: no centro da área dá knockup/stun. Não fique no meio do círculo.',
    '[W] (voo): ele usa para fugir ou para te alcançar no mid game.'],
  jogar: [
    'Lvl 1–5: zone ele dos minions. Cada farm perdido atrasa os stacks dele.',
    'Lvl 3: all-in W → E → Q. Depois do 6, dê R quando ele canalizar o Q no chão, sem o voo.',
    'Não lute dentro do E dele. Espere o E sair ou entre pelo lado oposto com a sombra.',
    'Ele odeia pressão: ward fundo e chame o jungler. Mergulho no early é forte.',
    'Feche o jogo antes do mid game: depois dos 25 minutos ele escala muito mais que você.'],
  janela: 'O **W (voo)** tem recarga longa. Gastou o voo = sem fuga.',
  niveis: 'Fraco até ~2 itens. Fique de olho nos stacks: quanto mais ele farma, mais o Q dele cresce.',
  combo: { seq: 'ele canaliza o Q → R → Ignite → E → Q → AA', obs: 'Se ele canalizar o Q no chão (sem o voo), ele fica quase parado: é o melhor momento para o R. Se ele estiver voando, espere.' },
  runas: 'Eletrocutar + Ignite. Se ele ficar à frente, Maw of Malmortius.' },

{ id: 'taliyah', nome: 'Taliyah', dd: 'Taliyah', dif: 1, wr: 55.1, jogos: 786, tipo: 'Maga de controle',
  resumo: 'Muito boa em roam e controle de área, mas imóvel e frágil em lane. Você mata ela se respeitar o combo W → E dela.',
  cuidado: [
    'Combo [E] (campo de pedras) + [W] (empurrão): é a ferramenta de kill dela.',
    '[R] (muralha): para roamar e para cortar a sua fuga.',
    '[Q] em área fora do "chão trabalhado" causa muito dano: não fique perto dela nesse espaço.'],
  jogar: [
    'Não entre no meio do campo de pedras: dashes detonam as pedras (o seu R conta como dash; teste se a troca da W também detona). Espere sumirem.',
    'Ela fica vulnerável quando usa o W para farmar: é aí que você troca.',
    'Depois do 6, entre quando o W dela estiver fora. Sem o empurrão, ela não escapa.',
    'Por volta de 6:00 ela roama com o R. Tenha a wave empurrada para seguir ou pegar placas na hora.',
    'Ganhe a prioridade de wave para acompanhar os roams dela.'],
  janela: 'O **W (empurrão)** é a defesa e o ataque dela. Com ele fora, ela não tem saída.',
  niveis: 'Lvl 6: o R (muralha) dá a ela roam muito rápido. Ping na hora em que ela sumir.',
  combo: { seq: 'espere o W dela → W → R → Ignite → E → Q', obs: 'Entre por fora do campo de pedras. Com o campo no chão, só W → Q de longe.' },
  runas: 'Eletrocutar. Ionian Boots. Sem itens defensivos.' },

{ id: 'kassadin', nome: 'Kassadin', dd: 'Kassadin', dif: 1, wr: 54.8, jogos: 1034, tipo: 'Corpo a corpo de escala',
  resumo: 'Corpo a corpo, sem alcance e fraco até o 6 (e ainda fraco até o 11). É a lane para acumular vantagem e encerrar cedo.',
  cuidado: [
    '[Q] (Esfera do Nada): dá escudo de resistência mágica e interrompe canalizações. Não silencia, e o escudo não bloqueia o seu dano físico.',
    'Ele tem resistência mágica passiva: o seu passivo (dano mágico) rende um pouco menos.',
    'Lvl 16: ele passa a dominar o jogo. Se chegar lá, você perde o duelo.'],
  jogar: [
    'Lvl 1–5: Q no Kassadin a cada last hit dele. Ele não consegue trocar de volta.',
    'Mantenha ele abaixo de 50% para o seu passivo e ameace kill no lvl 3.',
    'Congelar a wave perto da sua torre é ótimo: ele não chega sem levar dano.',
    'Depois do 6 ele pula em você com o R. Puna sempre que ele der R para perto: você tem mais burst.',
    'Ele precisa farmar: zone, tire placas e use a vantagem em roam. 2 itens contra 1 decidem o jogo.'],
  janela: 'Cada **R** seguido custa mais mana a ele. Depois de 2–3 pulos, ele fica sem recurso.',
  niveis: '**Lvl 6** (ganha o R) e **lvl 11** (R mais barato e com menos recarga). Lvl 16 é o pico dele.',
  combo: { seq: 'W → E → Q → AA → Ignite', obs: 'Lvl 3 com ele abaixo de 50%. Depois do 6: quando ele der R para perto, R → Ignite → E → Q antes do próximo pulo.' },
  runas: 'Eletrocutar + Ignite (ou Teleporte se quiser só escalar). Maw não é necessário: o burst dele é baixo antes de 2 itens.' },

{ id: 'brand', nome: 'Brand', dd: 'Brand', dif: 1, wr: 54.8, jogos: 219, tipo: 'Mago de área',
  resumo: 'Mago imóvel de dano em área. Se você desviar do stun, ele não tem defesa.',
  cuidado: [
    '[Q] dá stun **só se você estiver em chamas**: ele precisa acertar E → Q ou W → Q.',
    '[W] (pilar) tem atraso: ande para o lado quando aparecer.',
    '[R] quica entre você e minions: evite lutar perto de minions dele com pouca vida.'],
  jogar: [
    'Levou E ou W? Saia do alcance do Q: é aí que vem o stun.',
    'Lvl 3: W → E → Q quando ele gastar o W na wave.',
    'Depois do 6 ele não tem dash nem escudo. R + Ignite quando o Q estiver fora.',
    'Lute longe dos minions para o R dele não quicar de volta em você.'],
  janela: 'Com o **Q** fora, ele não tem stun nem fuga.',
  combo: { seq: 'espere o Q → R → Ignite → E → Q → AA', obs: 'Sem o Q dele, a troca é sua.' },
  runas: 'Eletrocutar. Maw of Malmortius se ele estiver fed.' },

{ id: 'ziggs', nome: 'Ziggs', dd: 'Ziggs', dif: 1, wr: 54.8, jogos: 283, tipo: 'Mago de poke',
  resumo: 'Poke de longe e destrói torres, mas só tem uma fuga: a W. Sem a W, ele morre.',
  cuidado: [
    '[W] (Carga Explosiva): fuga dele e empurrão em você.',
    '[E] (minas): não persiga por cima do campo de minas.',
    'Ele executa torre com a W: não deixe a wave parada na sua torre.',
    '[R]: alcance muito longo, mirado no chão, com ~1,5 s* de atraso. Linha de visão não importa.'],
  jogar: [
    'Espere ele gastar a W (para farmar ou fugir) e entre com W → E → Q + Ignite.',
    'Não fique na linha do Q dele, que quica. Ande pelos lados.',
    'Acompanhe o push dele para não perder placas.',
    'Com pouca vida e o R dele disponível, ande de forma imprevisível até sair do alcance.'],
  janela: 'Sem o **W**, ele não tem nenhuma fuga.',
  combo: { seq: 'espere a W dele → W → R → Ignite → E → Q', obs: 'Com a W dele pronta, ela te empurra para longe no meio do combo.' },
  runas: 'Eletrocutar. First Strike também funciona, já que você vai ganhar trocas de qualquer jeito.' },

{ id: 'veigar', nome: 'Veigar', dd: 'Veigar', dif: 1, wr: 54.6, jogos: 1309, tipo: 'Mago de escala',
  resumo: 'Fraco no começo e muito forte no late. A jaula é tudo: sem ela, ele é presa fácil.',
  cuidado: [
    '[E] (Horizonte de Eventos): encostar na borda da jaula = stun.',
    '[R] (Explosão Primordial): execute de dano mágico.',
    'Ele escala com os stacks do Q: quanto mais farma, pior para você.'],
  jogar: [
    'Zone ele do last hit com Q: cada minion perdido é poder que ele não acumula.',
    'Só entre com a jaula fora. Se ele soltar a jaula com você dentro, a W2, o R e o Flash passam por cima da borda.',
    'Bait clássico: posicione a W, ele joga a jaula na sombra, e aí você entra com R.',
    'O seu R pode desviar do R dele se você estiver no dash, mas o tempo é curto. Não conte com isso.',
    'Mate cedo e muitas vezes: o Veigar vira problema sério depois dos 25 minutos.'],
  janela: 'Recarga da **jaula (E)**: ~20 s* ou mais no começo. É **a** janela da lane.',
  combo: { seq: 'W (bait) → ele solta a jaula → R → Ignite → E → Q', obs: 'Se ele não morder a isca, não entre.' },
  runas: 'Eletrocutar + Ignite. Se ele ficar à frente, Maw of Malmortius e Mercury\'s.' },

/* ---------- Fácil ---------- */

{ id: 'syndra', nome: 'Syndra', dd: 'Syndra', dif: 2, wr: 54.3, jogos: 2890, tipo: 'Maga de burst',
  resumo: 'Muito dano em área e um stun forte, mas é imóvel. O E dela ficou mais caro e mais lento no 26.23.',
  cuidado: [
    '[E] (Dispersar os Fracos): empurra as esferas e dá stun em linha.',
    '[R]: ponto e clique, com mais dano quanto mais esferas ela tiver. Dá para desviar com o seu R só se você estiver no dash na hora exata em que as esferas chegam: na prática, não conte com isso.',
    '[Q]: poke barato no começo.'],
  jogar: [
    'Nunca fique em linha com uma esfera e a Syndra: é assim que ela acerta o stun.',
    'Troque quando o E estiver em recarga: é o momento de jogar tudo.',
    'Use a W para desviar do E: troque de lugar para fora da linha.',
    'Se ela tem 3 ou mais esferas e o R pronto, **não lute abaixo de 60% de vida**.'],
  janela: 'Recarga do **E**: 17 s no rank 1 (desde o 26.23).',
  niveis: 'Lvl 6: o R dela mata você se ela tiver esferas no chão. Respeite.',
  combo: { seq: 'espere o E → W fora da linha das esferas → R → Ignite → E → Q', obs: 'Com o E dela em recarga (17 s no rank 1), você tem tempo para o combo inteiro.' },
  runas: 'Eletrocutar. Maw of Malmortius se ela estiver à frente.',
  patch: '26.23: E com custo 50 → 60 de mana e recarga 15 → 17 s.' },

{ id: 'anivia', nome: 'Anivia', dd: 'Anivia', dif: 2, wr: 54.2, jogos: 944, tipo: 'Maga de controle',
  resumo: 'Maga que controla a lane com o R. O ovo é a defesa dela: você tem que matar duas vezes.',
  cuidado: [
    '[Q] (stun): lento, mas pune quem anda reto.',
    '[W] (parede): corta a sua entrada e a sua fuga. Pode te prender no meio do combo.',
    'Passivo do ovo: ela renasce se você não destruir o ovo.'],
  jogar: [
    'Antes do 6 ela é muito fraca: zone ela da wave e force ela a voltar para a base.',
    'Desvie do Q andando para o lado ou trocando com a W (ele é lento).',
    'Entre pela diagonal para a parede não te prender.',
    'Ao matar, fique perto para quebrar o ovo: o E volta rápido (3–5 s) e os autos ajudam. O Ignite não impede o ovo.',
    'Com o ovo em recarga, ela fica muito frágil: é a janela de kill.',
    'Mais tarde ela empurra com o R e fica atrás: roame enquanto ela farma.'],
  janela: 'Recarga do **ovo (passivo)**: ~4 minutos*. Sem ovo, qualquer all-in mata.',
  combo: { seq: 'W → R → Ignite → E → Q → AA', obs: 'Ela vira ovo: o E volta em 3–5 s e o Q em 6 s. Fique perto e quebre o ovo com eles e com os autos.' },
  runas: 'Eletrocutar + Ignite.' },

{ id: 'cassiopeia', nome: 'Cassiopeia', dd: 'Cassiopeia', dif: 2, wr: 54.2, jogos: 624, tipo: 'Maga de dano contínuo',
  resumo: 'Muito dano sustentado, mas fraca contra burst. O W dela é o grande perigo: ele trava a sua mobilidade.',
  cuidado: [
    '[W] (Miasma) aterra: dentro dela você ainda lança a W, mas **não troca de lugar nem usa o R**.',
    '[R]: paralisa se você estiver olhando para ela; se não, só dá lentidão.',
    '[E] em sequência causa muito dano se você estiver envenenado.',
    'Ela não compra botas, mas o passivo dá velocidade por nível: você **não** é mais rápido que ela de forma confiável.'],
  jogar: [
    'Não entre na área do W: espere ela soltar e depois entre.',
    'Ela precisa te envenenar (Q ou W) para o E causar dano alto. Desvie do Q, que tem atraso visível, e a troca dela some.',
    'Troque à distância com W → Q: fora do Q, ela tem pouco alcance real.',
    'No all-in, fique de costas para ela ao terminar o combo, ou use a sombra para quebrar o ângulo do R.'],
  janela: 'Com o **W (Miasma)** fora, você pode usar W2 e R à vontade.',
  combo: { seq: 'espere o W dela → W para trás → R → Ignite → E → Q → W2', obs: 'Termine olhando para longe dela para o R virar só lentidão. A W2 é a sua saída.' },
  runas: 'Eletrocutar. Mercury\'s se a Cassiopeia estiver fed.' },

{ id: 'ryze', nome: 'Ryze', dd: 'Ryze', dif: 2, wr: 54.1, jogos: 784, tipo: 'Mago de escala',
  resumo: 'Imóvel e com dano constante; fica tanque com os itens. Mate antes dele completar a build.',
  cuidado: [
    '[W] (Prisão Rúnica): ponto e clique. **Prende se você estiver com a marca do E dele (Fluxo)**; sem a marca, só dá lentidão.',
    'Fica muito tanque com o escudo da Seraph\'s e com a Rod of Ages.',
    '[R]: teleporte para fugir ou para reposicionar com o time.'],
  jogar: [
    'O começo é seu: puna toda vez que ele chegar perto para farmar.',
    'Viu a marca do E dele em você? Afaste-se: o próximo W prende. Segure a sua W até ele usar o root, depois entre.',
    'Depois do 6: R + combo + Ignite antes do escudo dele aparecer.',
    'Com 2 itens dele a lane fica equilibrada: converta a vantagem em roam e torre.'],
  janela: 'Com o **W (root)** fora, ele não te segura.',
  niveis: 'Rod of Ages fica "cheia" ~10 minutos depois de comprada. Mate antes disso.',
  combo: { seq: 'espere o W dele → R → Ignite → E → Q → AA', obs: 'Se ele ainda tiver o root, use a sua W só para poke.' },
  runas: 'Eletrocutar. Serpent\'s Fang mais tarde se o escudo da Seraph\'s for o problema.' },

{ id: 'sion', nome: 'Sion', dd: 'Sion', dif: 2, wr: 53.4, jogos: 463, tipo: 'Tanque (top no mid)',
  resumo: 'Top laner que às vezes aparece no mid. É tanque e lento: você bate, ele não alcança.',
  cuidado: [
    '[Q] (knockup carregado): muito telegrafado.',
    '[E]: lentidão e redução de armadura.',
    '[R]: engage no mid game.',
    'Passivo: ele **volta como zumbi** depois de morrer. Não fique perto.'],
  jogar: [
    'Poke com W → Q sem parar e nunca fique na frente do Q carregado.',
    'Não tente matar o Sion: faça ele perder farm, ganhe prioridade e roame.',
    'Mid game: ele vai tankar. Faça split push no lado e procure alvos frágeis.'],
  combo: { seq: 'W → Q → recue', obs: 'Poke e saída. Gaste o R em alvo frágil, não nele.' },
  runas: 'First Strike é melhor que Eletrocutar. Lord Dominik\'s ou Serylda\'s cedo.' },

{ id: 'jayce', nome: 'Jayce', dd: 'Jayce', dif: 2, wr: 53.2, jogos: 252, tipo: 'Lutador de poke',
  resumo: 'Poke de longe com o Q e o portal. Forte em troca curta, mas sem saída quando fica sem o martelo.',
  alerta: '**Desconfie da cor.** O Jayce é lane bully clássico no lvl 1–5 e esta ficha tem só 252 partidas. Jogue como se fosse equilibrada até o 6.',
  cuidado: [
    'Q acelerado pelo portal (E do canhão): o maior dano dele.',
    'E do martelo (empurrão): quebra o seu combo.',
    'Q do martelo: salto de ponto e clique.',
    'Ele tem **dois kits**: no martelo tem pouco alcance, no canhão tem poke.'],
  jogar: [
    'Fique atrás dos minions: o Q dele colide.',
    'Troque quando ele estiver **no canhão** e com o E do martelo em recarga.',
    'Depois do 6 você ganha os all-ins: R + Ignite depois do empurrão dele.'],
  janela: '**E do martelo** em recarga + ele na forma de canhão = janela de all-in.',
  combo: { seq: 'espere o E do martelo → R → Ignite → E → Q → AA', obs: 'Com o empurrão disponível, ele te joga longe no meio do combo.' },
  runas: 'First Strike. Long Sword + 3 Poções para aguentar o poke.' },

{ id: 'naafiri', nome: 'Naafiri', dd: 'Naafiri', dif: 2, wr: 53.0, jogos: 379, tipo: 'Assassina AD',
  resumo: 'Assassina AD agressiva com matilha. Muito dano no lvl 2–3, mas morre para o seu combo se você limpar os cães.',
  cuidado: [
    '[W] (pulo de ponto e clique com os cães): inicia o all-in dela.',
    '[Q] com sangramento: trocas longas favorecem ela.',
    'Roam forte com o W no mid game.'],
  jogar: [
    'O seu Q atravessa os cães mas **perde dano em cada alvo**: mire por fora da matilha.',
    'O seu E limpa os cães: use antes de trocar.',
    'Troque curto: W → E → Q e volte com a sombra antes dela responder.',
    'Quando ela encostar em você: E → AA → Q sem a W, que fica para fugir.',
    'Mantenha a vida alta: o W de ponto e clique dela é kill se você estiver baixo.',
    'Os dois jogam de roam: ping e acompanhe.'],
  niveis: 'Lvl 2–3 é o pico dela na lane. Lvl 6: o R dá mais cães e velocidade.',
  combo: { seq: 'W para trás → E → AA → Q → W2', obs: 'Deixe a sombra atrás de você antes do pulo dela. Troque de perto e saia com a W2.' },
  runas: 'Eletrocutar ou First Strike. Plated Steelcaps só se você estiver atrás.' },

{ id: 'aurora', nome: 'Aurora', dd: 'Aurora', dif: 2, wr: 53.0, jogos: 1001, tipo: 'Maga móvel',
  resumo: 'Maga móvel que pula paredes, fica camuflada e tem um R que prende você numa área. Escorregadia, mas frágil.',
  cuidado: [
    '[E] (empurrão em área): quebra o seu combo e dá distância para ela.',
    '[W] (salto + camuflagem): para fugir.',
    '[R]: cria uma área que dificulta sair dela.'],
  jogar: [
    'Troque quando o E dela estiver em recarga.',
    'Não persiga para dentro do R dela: posicione a sombra fora da área antes de lutar.',
    'O seu **E acerta ela camuflada** (é área): use logo depois do W dela.',
    'Ela é ótima em roam: ping e puna com placas.'],
  janela: '**E (empurrão)** fora = ela não tem como te afastar.',
  combo: { seq: 'espere o E dela → W → R → Ignite → E → Q → W2', obs: 'Se ela usar o R, mande a W para fora da área antes: a sombra é a sua saída (teste se a W2 tira você de dentro do R).' },
  runas: 'Eletrocutar. Mercury\'s se o CC dela estiver te pegando muito.' }
);

/* Picks raros (menos de 200 partidas). Sem cor de dificuldade. */
window.RAROS = [
  { nome: 'Smolder', dd: 'Smolder', wr: 62.3, jogos: 122, dica: 'Atirador que escala com stacks. Abuse no early e mate antes de 225 stacks, quando ganha a queimadura de execute.' },
  { nome: 'Lucian', dd: 'Lucian', wr: 61.9, jogos: 118, dica: 'Ele vence o lvl 1–2 com o alcance curto. Depois do 6, você ganha os all-ins.' },
  { nome: 'Twitch', dd: 'Twitch', wr: 60.4, jogos: 101, dica: 'Ele roama invisível: ward e ping. O seu **E acerta ele invisível**. Muito frágil para o seu R.' },
  { nome: 'Renekton', dd: 'Renekton', wr: 55.1, jogos: 147, dica: 'Respeite o W empoderado (stun mais longo). Poke de longe e não troque longo.' },
  { nome: 'Corki', dd: 'Corki', wr: 54.1, jogos: 181, dica: 'Poke de longe e Valkyrie (W) para fugir. Entre com o W dele fora.' },
  { nome: 'Neeko', dd: 'Neeko', wr: 54.1, jogos: 172, dica: 'O root do E fica mais forte ao atravessar minions. Desvie e entre.' },
  { nome: 'Morgana', dd: 'Morgana', wr: 53.5, jogos: 127, dica: 'O escudo preto absorve dano mágico e bloqueia CC, mas o seu dano físico passa. Desvie do root.' },
  { nome: 'Heimerdinger', dd: 'Heimerdinger', wr: 53.4, jogos: 146, dica: 'Quebre as torretas com Q. Desvie do E (stun). Não lute dentro das torretas.' },
  { nome: 'Quinn', dd: 'Quinn', wr: 52.2, jogos: 113, dica: 'O Q cega e tira o seu auto (não as habilidades). Ela foge com o E: troque quando ele estiver fora.' },
  { nome: 'Gangplank', dd: 'Gangplank', wr: 50.3, jogos: 169, dica: 'Barris + Q. Ele limpa CC com o W. Não fique em cima dos barris.' },
  { nome: 'Gwen', dd: 'Gwen', wr: 50.0, jogos: 146, dica: 'A névoa do W bloqueia quem está fora dela. Entre na névoa para atingir a Gwen.' },
  { nome: 'Singed', dd: 'Singed', wr: 50.0, jogos: 106, dica: 'Não persiga o Singed. Farme, empurre e roame.' },
  { nome: 'Kai\'Sa', dd: 'Kaisa', wr: 50.0, jogos: 118, dica: 'O R dela é um dash até alvo marcado: depois de te marcar, ela pula em você. Ela pune quem fica isolado.' },
  { nome: 'Tristana', dd: 'Tristana', wr: 50.0, jogos: 192, dica: 'Ela pula com o W e empurra com o R. Entre com o W dela fora.' },
  { nome: 'Tryndamere', dd: 'Tryndamere', wr: 49.5, jogos: 196, dica: 'O R dele impede a morte por 5 s: não gaste o seu R durante ele.' },
  { nome: 'Kennen', dd: 'Kennen', wr: 49.1, jogos: 159, dica: 'Stun com 3 marcas e R em área. Não fique perto com o R dele pronto.' },
  { nome: 'Nunu & Willump', dd: 'Nunu', wr: 48.8, jogos: 162, dica: 'Bola de neve e muito controle. Não deixe ele chegar perto.' },
  { nome: 'Kog\'Maw', dd: 'KogMaw', wr: 46.1, jogos: 193, dica: 'Poke de longe e lentidão, mas sem fuga. O número baixo é provavelmente ruído: com o poke em dia, entre com tudo.' },
  { nome: 'Ambessa', dd: 'Ambessa', wr: 46.0, jogos: 150, dica: 'Muita mobilidade e dano. Plated Steelcaps e trocas curtas.' }
];

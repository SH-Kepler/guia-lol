/* Yone mid: fichas Muito fácil, Fácil e Equilibrada. Win rate: Lolalytics, Emerald+, 26.24, mid contra mid. */
window.YONE_MU = window.YONE_MU || [];
window.YONE_MU.push(

/* ---------- Muito fácil ---------- */
{ id: 'azir', nome: 'Azir', dd: 'Azir', dif: 1, wr: 62.8, jogos: 191, tipo: 'Mago de escala',
  resumo: 'Azir é lento, sem fuga fácil e fraco no começo. Se você passar pelos soldados, ele não tem como te segurar.',
  cuidado: [
    'Os **soldados** (W) batem em área: não fique parado no meio deles.',
    '[E]: ele voa até um soldado; se bater em você no caminho, para e te **arremessa** rapidinho. É a única fuga dele.',
    '[R]: parede de soldados que **empurra para trás**. Pode cortar o seu Q3 e o seu R.'],
  jogar: [
    'Lvl 1–3: ele precisa chegar perto da wave para colocar soldados. Troque com auto e Q quando ele fizer isso.',
    'Com o E dele em recarga, ele está sem fuga: entre com E → Q3.',
    'Entre pelo lado dos soldados, não pelo meio deles.',
    'Feche o jogo cedo: no late o Azir faz muito dano de longe.'],
  janela: 'Com o **E** em recarga (voo até o soldado), ele não foge.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'All-in com Ignite se ele estiver abaixo de ~50%* e sem o E.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W → AA', obs: 'Espere ele gastar o E. Se ele usar o R para te empurrar, não persiga: volte com o E.' },
  runas: 'Lethal Tempo + Flash/Ignite. Build padrão.' },

{ id: 'aurelionsol', nome: 'Aurelion Sol', dd: 'AurelionSol', dif: 1, wr: 60.3, jogos: 131, tipo: 'Mago de escala',
  resumo: 'Mago que escala muito, mas lento e frágil no começo. A lane é sua até ele ficar grande.',
  cuidado: [
    '[E] (Singularidade): puxa para o centro. Não lute dentro do buraco negro.',
    '[R]: no centro da área, arremessa. Fique fora do meio do círculo.',
    '[W] (voo): é a fuga dele e a forma de te alcançar no meio de jogo.'],
  jogar: [
    'Lvl 1–5: fique em cima dele na wave. Cada farm perdido atrasa os acúmulos dele.',
    'Quando ele canalizar o Q (o sopro), ele fica quase parado: entre com E → Q3.',
    'Com o voo (W) em recarga, ele não tem fuga.',
    'Feche o jogo antes dos 25 minutos: depois disso ele escala mais que você.'],
  janela: 'O **W (voo)** tem recarga longa. Sem o voo, ele não foge.',
  niveis: 'Fraco até ~2 itens. Quanto mais ele farma, mais o Q dele cresce.',
  cedo: { seq: 'ele canaliza o Q → E → Q3 → AA → W → AA → Q → E volta', obs: 'Troque sempre que ele canalizar. All-in com Ignite abaixo de ~50%*.' },
  combo: { seq: 'voo dele fora → E → R → AA → Q → W → AA', obs: 'Se ele estiver voando, espere. Não termine o E dentro da Singularidade.' },
  runas: 'Lethal Tempo + Ignite. Se ele ficar à frente, Maw of Malmortius.' },

{ id: 'pantheon', nome: 'Pantheon', dd: 'Pantheon', dif: 3, wr: 59.1, jogos: 110, tipo: 'Lutador de early',
  resumo: 'Pantheon é muito forte no lvl 1–5 e cai depois. Sobreviva ao começo e a lane vira sua.',
  ajuste: 'O Lolalytics dá 59,1%, mas com só 110 partidas. O Pantheon ganha o lvl 1–5 contra o Yone: trate como **equilibrada** até o 6.',
  cuidado: [
    '[W]: salto com **stun de ponto e clique**. Com o passivo carregado, o Q dele dá muito dano.',
    '[E] (escudo): bloqueia o dano **vindo da frente** por pouco tempo. Não gaste Q3 e R na frente do escudo.',
    '[R]: cai do céu para gank. Fique de olho quando ele sumir.'],
  jogar: [
    'Lvl 1–3: farme com Q e não troque perto dele. Ele ganha a luta curta.',
    'Quando ele levantar o escudo (E), dê a volta ou espere ele acabar.',
    'Com o W dele em recarga, ele não te trava: troque com E → Q3.',
    'Depois do 6 e do 1º item, você ganha qualquer luta longa.'],
  janela: 'Com o **W (stun)** e o **E (escudo)** em recarga, ele não ganha a troca.',
  niveis: 'Forte no lvl 1–5. Cai a partir do 2º item dele.',
  cedo: { seq: 'W dele fora → Q → AA → AA → recue', obs: 'Só troca curta antes do 6. Não lute com o passivo dele carregado.' },
  combo: { seq: 'W e E dele fora → E → R → AA → Q → W → AA', obs: 'Mire o R por trás ou pelo lado do escudo.' },
  runas: 'Fleet Footwork + Shield Bash/Bone Plating se ele estiver te batendo muito. Flash + Exhaust.' },

{ id: 'locke', nome: 'Locke', dd: 'Locke', dif: 1, wr: 56.3, jogos: 373, tipo: 'Assassino AP',
  resumo: 'Assassino AP corpo a corpo, com execute no R e sustento no W. Na luta longa, você é mais forte.',
  alerta: '**Números do Locke em verificação.** Os tempos exatos do kit (acúmulos, recargas e limite do execute) não foram confirmados. Teste na Ferramenta de Prática.',
  cuidado: [
    '[Q] (pregos): acumula lentidão em você. É o que permite o all-in dele.',
    '[W]: velocidade e sustento na troca. Trocar com a W dele ativa é ruim.',
    '[E]: blink que **reseta quando ele mata**. Em 2v2 ele encadeia.',
    '[R] (totem): lentidão em área + execute que cresce.'],
  jogar: [
    'Desvie dos pregos andando para o lado. Levou dois? Saia da troca.',
    'Troque quando a W dele estiver fora: a luta longa é sua.',
    'Use a W (escudo) quando ele entrar com o combo.',
    'Com pouca vida, não lute: o execute do R dele te mata.'],
  janela: 'Com a **W** dele fora, ele não tem sustento na troca.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Não fique com 2 pregos em você antes de entrar.' },
  combo: { seq: 'E → R → AA → Q → W → AA → Q3', obs: 'Fique fora do totem do R. Fique acima do limite do execute.' },
  runas: 'Lethal Tempo + Exhaust. Wit\'s End é bom contra ele.' },

{ id: 'malzahar', nome: 'Malzahar', dd: 'Malzahar', dif: 1, wr: 55.9, jogos: 338, tipo: 'Mago de controle',
  resumo: 'Malzahar empurra a wave e tem o R de supressão, mas é lento e não foge. Você mata ele se o escudo do passivo estiver quebrado.',
  cuidado: [
    '**Passivo** (Vazio Deslocado): reduz muito o dano que ele leva e dá **imunidade a CC**. Volta depois de um tempo sem levar dano. Quebre com um auto ou um Q antes de entrar.',
    '[Q]: **silêncio** em área. Silenciado, você não usa Q, W, E nem R, e o **dash do começo do E é cancelado**.',
    '[R]: **supressão** de ponto e clique. Te trava e não é limpada pelo Purificar.'],
  jogar: [
    'Quebre o passivo com um auto ou Q antes de qualquer troca.',
    'Espere o Q dele (silêncio) sair antes de soltar o E e entrar.',
    'Ele empurra a wave e roama: acompanhe ou avise o time.',
    'Mercurial Scimitar remove o R dele no meio de jogo.'],
  janela: 'Com o **Q (silêncio)** em recarga e o passivo quebrado.',
  cedo: { seq: 'Q dele fora → E → AA (quebra o passivo) → Q3 → AA → W → AA → Q → E volta', obs: 'Com o passivo ativo, ele é imune ao arremesso do Q3: quebre com um auto antes do Q3.' },
  combo: { seq: 'passivo fora → E → R → AA → Q → W → AA', obs: 'Com o R dele pronto, ele te trava no meio do E. Lute com o seu jungler perto.' },
  runas: 'Lethal Tempo + Ignite. Tenacidade ajuda contra o silêncio, não contra o R (supressão): para o R, Mercurial Scimitar.' },

{ id: 'ezreal', nome: 'Ezreal', dd: 'Ezreal', dif: 1, wr: 55.3, jogos: 492, tipo: 'Atirador',
  resumo: 'Atirador frágil com uma fuga só. Ele te bate de longe, mas quando o E dele sai, ele morre.',
  cuidado: [
    '[Q]: poke constante que diminui as recargas dele. Fique atrás dos minions.',
    '[E]: o salto. Ele usa para fugir do seu Q3 ou do R.',
    '[R]: finaliza você de longe quando volta com pouca vida.'],
  jogar: [
    'Ande atrás da wave: o Q dele colide com minions.',
    'Ele gastou o E? Entre com E → Q3 e lute.',
    'No 6, só use o R depois do E dele.',
    'Ele não te pune quando você roama: empurre e vá para outra lane.'],
  janela: 'O **E (salto)** é a única fuga. Cada Q dele que acerta diminui a recarga, então entre **logo depois** que ele usar.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E dele pronto, ele foge do Q3. Espere.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W → AA', obs: 'Kill se ele estiver abaixo de ~50%* e sem o salto.' },
  runas: 'Fleet Footwork se ele te pokear demais. Doran\'s Shield é uma opção.' },

{ id: 'viktor', nome: 'Viktor', dd: 'Viktor', dif: 1, wr: 55.0, jogos: 665, tipo: 'Mago de controle',
  resumo: 'Viktor não tem fuga e precisa de distância. Se você passar pelo campo de gravidade, ele morre.',
  cuidado: [
    '[W] (campo de gravidade): lentidão e depois **stun** se você ficar dentro.',
    '[E] (laser): poke longo. É o dano principal dele.',
    '[Q]: escudo e velocidade quando ele acerta você.'],
  jogar: [
    'Nunca lute dentro do campo da W. Saia com o Q3 ou o E.',
    'Espere a W dele sair antes de entrar.',
    'Dê a volta no laser: ande para o lado, não para trás.',
    'Ele é fraco antes do primeiro item: pressione.'],
  janela: 'Com a **W** dele fora, ele não tem como te parar.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Ignite se ele estiver abaixo de ~50%*.' },
  combo: { seq: 'W dele fora → E → R → AA → Q → W → AA', obs: 'Se ele colocar a W em cima de você, use o Q3 para sair ou volte com o E.' },
  runas: 'Lethal Tempo + Ignite. Build padrão.' },

/* ---------- Fácil ---------- */
{ id: 'yasuo', nome: 'Yasuo', dd: 'Yasuo', dif: 2, wr: 54.2, jogos: 891, tipo: 'Lutador AD',
  resumo: 'O "irmão" do Yone. Ele tem a parede de vento e o escudo do passivo, mas o seu dano por % de vida e o E ganham a luta longa.',
  cuidado: [
    '**Escudo do passivo**: aparece quando ele anda. Tire com um Q antes de entrar.',
    '[Q3] (tornado): arremessa você. Com o tornado pronto, ele tem engage.',
    '[R]: depois de um arremesso (dele ou do time dele), ele te pega no ar.'],
  jogar: [
    'Tire o escudo dele com Q ou auto antes do all-in.',
    'Longe da wave ele tem menos dashes: só um E em você (não repete no mesmo alvo por alguns segundos*). Lute longe dos minions dele.',
    'A **parede de vento não bloqueia nada do Yone**: você não tem projéteis.',
    'Use a sua W quando ele entrar com o tornado.',
    'Com Exhaust no all-in dele, você ganha a troca.'],
  janela: 'Com o **tornado (Q3)** dele gasto, ele não tem como te arremessar.',
  cedo: { seq: 'tire o escudo → E → Q3 → AA → W → AA → Q → E volta', obs: 'Lute longe dos minions dele: sem minions, ele tem só um dash (em você).' },
  combo: { seq: 'tornado dele fora → E → R → AA → Q → W → AA', obs: 'Não deixe o R dele pegar você depois de um arremesso do jungler.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps é uma boa opção.' },

{ id: 'sylas', nome: 'Sylas', dd: 'Sylas', dif: 2, wr: 53.9, jogos: 640, tipo: 'Lutador AP',
  resumo: 'Sylas cura muito na luta e rouba o seu R. Lute quando a W dele (cura) estiver fora e não deixe ele usar o seu R em você.',
  cuidado: [
    '[W]: dash com **cura** que aumenta com a vida baixa dele.',
    '[E]: corrente que te puxa ou puxa ele até você.',
    '[R]: **rouba o seu R**. O R do Yone na mão dele é um engage em área.'],
  jogar: [
    'Troque quando a W dele estiver em recarga.',
    'Ignite ou Mortal Reminder cortam a cura dele.',
    'Desvie da corrente (E) andando para o lado.',
    'No teamfight, cuidado com o seu R roubado.'],
  janela: 'Com a **W (cura)** em recarga, a luta longa é sua.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Luta curta: com a W dele pronta, ele cura no fim.' },
  combo: { seq: 'W dele fora → Ignite → E → R → AA → Q → W → AA', obs: 'Ignite logo no começo para cortar a cura.' },
  runas: 'Lethal Tempo + Ignite. Mortal Reminder como 4º item.' },

{ id: 'galio', nome: 'Galio', dd: 'Galio', dif: 2, wr: 53.8, jogos: 470, tipo: 'Tanque AP',
  resumo: 'Galio tem pouco dano em lane e você farma bem. O risco é o provocar (W) e o R dele indo para outra lane.',
  cuidado: [
    '**Passivo da W**: escudo contra dano **mágico**. Metade do seu dano é mágico, então ele aguenta mais do que parece.',
    '[W]: **provocar** em área. Você anda até ele sem controle.',
    '[R]: salta para ajudar um aliado em qualquer lugar do mapa.'],
  jogar: [
    'Farme e empurre: ele não te mata em lane.',
    'Não lute quando ele estiver carregando a W.',
    'Quando ele usar o R, avise o time e tome a torre ou os acúmulos.',
    'Lord Dominik\'s e dano por % de vida (W) são bons contra ele.'],
  janela: 'Com a **W (provocar)** em recarga.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q', obs: 'Não há kill fácil. Troque e farme.' },
  combo: { seq: 'W dele fora → E → R → AA → Q → W → AA', obs: 'Ele aguenta muito: use o R para pegar ele com o seu jungler.' },
  runas: 'Lethal Tempo. Flash + Teleporte para acompanhar o R dele no mapa é uma opção.' },

{ id: 'ryze', nome: 'Ryze', dd: 'Ryze', dif: 2, wr: 53.2, jogos: 263, tipo: 'Mago de escala',
  resumo: 'Ryze tem root e dano constante, mas é lento. No começo você ganha as trocas longas.',
  cuidado: [
    '[E] (Fluxo): marca você. Com a marca, o W dele vira **root**.',
    '[W]: lentidão, ou root se você estiver marcado.',
    '[R]: portal que leva o time dele para outra lane.'],
  jogar: [
    'Se você estiver com a marca do E dele, não entre: espere passar.',
    'Troque quando ele gastar o E na wave.',
    'Lute antes do 2º item dele.',
    'Quando ele roamar com o R, empurre e pegue placas.'],
  janela: 'Sem a **marca do E** em você e com a **W** dele em recarga.',
  cedo: { seq: 'E dele na wave → E → Q3 → AA → W → AA → Q → E volta', obs: 'Ignite se ele estiver abaixo de ~50%*.' },
  combo: { seq: 'W dele fora → E → R → AA → Q → W → AA', obs: 'O root dele te trava no meio do E: entre com a W dele fora.' },
  runas: 'Lethal Tempo + Ignite. Wit\'s End no meio de jogo.' },

{ id: 'talon', nome: 'Talon', dd: 'Talon', dif: 2, wr: 53.1, jogos: 160, tipo: 'Assassino AD',
  resumo: 'Talon tem burst e roam, mas no corpo a corpo o seu escudo e o dano contínuo ganham.',
  cuidado: [
    '[Q]: salto de ponto e clique. Com o passivo (3 acertos), ele sangra você.',
    '[W]: lâminas que vão e voltam. Lentidão na volta.',
    '[R]: fica invisível. É o combo de kill dele.'],
  jogar: [
    'Use a W (escudo) quando ele saltar em você.',
    'Exhaust no combo dele vence a luta.',
    'Ele roama muito: avise o time quando ele sumir.',
    'Não fique com 2 acertos do passivo dele.'],
  janela: 'Com o **Q (salto)** em recarga, ele não te alcança.',
  cedo: { seq: 'ele salta → W → AA → Q → AA', obs: 'Deixe ele vir até você e responda com W. Se você já tinha 1 acúmulo do Q, esse Q vira o Q3 na próxima.' },
  combo: { seq: 'ele entra → Exhaust → W → E → R → AA → Q', obs: 'Contra o R dele (invisível), fique perto dos minions.' },
  runas: 'Lethal Tempo + Exhaust. Death\'s Dance é ótimo contra ele.' },

{ id: 'veigar', nome: 'Veigar', dd: 'Veigar', dif: 2, wr: 52.9, jogos: 206, tipo: 'Mago de escala',
  resumo: 'Veigar é frágil e lento, mas a jaula (E) trava quem usa dash nela. Sem a jaula, ele é presa fácil.',
  cuidado: [
    '[E] (jaula): **atordoa** quem passa pela borda. Q3, E e R são dashes: se você passar pela borda, fica preso.',
    '[R]: execute que dá mais dano quanto menos vida você tem.',
    '[Q]: ele farma acúmulos com ele. Cada acúmulo é poder para o late.'],
  jogar: [
    'Nunca dê Q3 ou R **dentro ou através** da jaula.',
    'Espere ele soltar a jaula e entre na recarga dela.',
    'Zone ele da wave: cada acúmulo perdido é dano a menos.',
    'Feche o jogo cedo: no late ele explode qualquer um.'],
  janela: 'A **jaula (E)** tem recarga longa. Sem ela, ele não tem como te parar.',
  cedo: { seq: 'jaula fora → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Com a jaula pronta, só auto e Q de perto da wave.' },
  combo: { seq: 'jaula fora → E → R → AA → Q → W → AA', obs: 'Fique acima do limite do R dele.' },
  runas: 'Lethal Tempo + Ignite. Tenacidade nos fragmentos. Maw of Malmortius se ele estiver forte.' },

/* ---------- Equilibrada ---------- */
{ id: 'akali', nome: 'Akali', dd: 'Akali', dif: 3, wr: 52.3, jogos: 738, tipo: 'Assassina AP',
  resumo: 'Akali tem muita mobilidade e some na névoa. Quem gastar as ferramentas primeiro perde.',
  cuidado: [
    '[W] (névoa): fica invisível e mais rápida.',
    '[E]: shuriken + dash até você. Ela usa para entrar e para sair.',
    '[R]: dois dashes, o segundo é um execute.'],
  jogar: [
    'A W e o R acertam área: dá para acertar ela dentro da névoa.',
    'Use a W (escudo) no combo dela.',
    'Exhaust anula o burst dela.',
    'Lute quando ela gastar o E.'],
  janela: 'Com a **névoa (W)** em recarga (~20 s*), ela não foge.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Se ela soltar a névoa, mire a W no centro dela.' },
  combo: { seq: 'ela usa o R1 → Exhaust → E → R → AA → Q → W', obs: 'Espere o primeiro dash do R dela antes do seu R.' },
  runas: 'Lethal Tempo + Exhaust. Wit\'s End ou Maw contra o dano mágico dela.' },

{ id: 'mel', nome: 'Mel', dd: 'Mel', dif: 3, wr: 52.2, jogos: 157, tipo: 'Maga de escala',
  resumo: 'Desde o rework do 26.22, ela é mais fraca no começo e escala para o late. Pressione antes dos 2 itens dela.',
  alerta: '**Kit refeito no 26.22.** Os dados ainda podem misturar o kit antigo com o novo. Só 157 partidas.',
  cuidado: [
    '[E] (root): mais curto perto, mais longo longe. Não fique no limite do alcance.',
    '[W]: escudo, velocidade e destrói projéteis, mas o Yone não tem projéteis: a W dela só te afeta pelo escudo e pela velocidade. Ela usa para fugir.',
    '[Q]: rajada com vários acertos.'],
  jogar: [
    'Lvl 1–5: pressione, ela perdeu força no começo.',
    'Contra o root, fique **perto** (root curto) ou fora do alcance.',
    'Com a W dela em recarga, ela não foge do seu Q3.',
    'Transforme a vantagem em placas e roam antes do 2º item dela.'],
  janela: 'Com a **W** e o **E** dela em recarga.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Ela é fraca no começo: force trocas.' },
  combo: { seq: 'E e W dela fora → E → R → AA → Q → W → AA', obs: 'Com a W dela pronta, ela foge do R. Espere.' },
  runas: 'Lethal Tempo + Ignite. Wit\'s End no meio de jogo.' },

{ id: 'hwei', nome: 'Hwei', dd: 'Hwei', dif: 3, wr: 52.2, jogos: 274, tipo: 'Mago de controle',
  resumo: 'Hwei tem 9 feitiços, mas é imóvel e frágil. Se você passar pelo controle dele, ele morre.',
  cuidado: [
    'Feitiços de **E**: medo, root e lentidão em área.' ,
    'Feitiços de **Q**: muito poke de longe.',
    '[R]: área que cresce e dá lentidão.'],
  jogar: [
    'Fique atrás dos minions contra o poke.',
    'Espere ele usar o E de controle e entre.',
    'Ele não tem dash: depois de Q3 e R, ele não sai.',
    'Fleet Footwork ajuda se o poke estiver forte.'],
  janela: 'Com os feitiços de **E** (controle) em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Com o E dele pronto, você toma medo ou root no meio do dash.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W → AA', obs: 'Ele não tem fuga: R e luta.' },
  runas: 'Fleet Footwork ou Lethal Tempo. Doran\'s Shield se o poke estiver demais.' },

{ id: 'irelia', nome: 'Irelia', dd: 'Irelia', dif: 3, wr: 51.9, jogos: 239, tipo: 'Lutadora AD',
  resumo: 'Lutadora que salta nos minions e tem stun. Ganha quem acertar o CC primeiro e lutar com o passivo carregado.',
  cuidado: [
    '[Q]: salta em você e nos minions com pouca vida. Com o passivo cheio, ela bate muito.',
    '[E]: **stun** entre as duas lâminas.',
    '[W]: reduz o dano que ela toma enquanto carrega.'],
  jogar: [
    'Não lute quando ela tiver o passivo cheio (4 acúmulos).',
    'Desvie das lâminas do E: elas dão stun.',
    'Lute longe de minions com pouca vida: é por eles que ela salta.',
    'Use a W (escudo) no all-in dela.'],
  janela: 'Com o **E (stun)** em recarga (~16 s*).',
  cedo: { seq: 'E dela fora → Q → AA → W → AA', obs: 'Contra ela, o Exhaust na hora do all-in ganha a luta.' },
  combo: { seq: 'E dela fora → E → R → AA → Q → W → AA', obs: 'Não dê R no começo da luta: espere o E dela sair.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Death\'s Dance.' },

{ id: 'xerath', nome: 'Xerath', dd: 'Xerath', dif: 3, wr: 51.6, jogos: 287, tipo: 'Mago de poke',
  resumo: 'Xerath te bate de muito longe e você é corpo a corpo. Sobreviva ao poke e, quando chegar nele, ele morre.',
  cuidado: [
    '[Q]: poke de muito longe. Ande na diagonal.',
    '[E]: **stun** em linha. É o que te impede de entrar.',
    '[W]: lentidão no centro.'],
  jogar: [
    'Fleet Footwork e Doran\'s Shield ajudam a aguentar o poke.',
    'Espere o E dele sair e entre com E → Q3.',
    'Ele não tem dash: quando você chega, ele morre.',
    'Roame: ele não pune bem quem sai da lane.'],
  janela: 'Com o **E (stun)** em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Com o E dele pronto, não chegue perto.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W → AA', obs: 'O R dele tem alcance enorme: volte com cuidado.' },
  runas: 'Fleet Footwork + Doran\'s Shield. Flash + Ignite.' },

{ id: 'qiyana', nome: 'Qiyana', dd: 'Qiyana', dif: 3, wr: 51.4, jogos: 144, tipo: 'Assassina AD',
  resumo: 'Qiyana tem burst e o R que atordoa perto de paredes. Lute no meio da lane, longe das paredes.',
  cuidado: [
    '[R]: empurra e **atordoa** se você bater numa parede.',
    '[W]: muda o elemento do Q. A grama deixa ela invisível.',
    '[E]: dash até você.'],
  jogar: [
    'Fique longe das paredes do mid.',
    'Use a W no burst dela.',
    'Exhaust no combo dela.',
    'Death\'s Dance é muito bom contra ela.'],
  janela: 'Com o **E (dash)** em recarga (~12 s*), ela não te alcança.',
  cedo: { seq: 'ela entra → W → AA → Q → AA', obs: 'Deixe ela vir e responda. O combo dela no lvl 3 dá muito dano.' },
  combo: { seq: 'ela usa o R → Exhaust → E → R → AA → Q → W', obs: 'Lute no meio da lane, longe de paredes.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Death\'s Dance.' },

{ id: 'orianna', nome: 'Orianna', dd: 'Orianna', dif: 3, wr: 51.3, jogos: 374, tipo: 'Maga de controle',
  resumo: 'Orianna controla a área com a bola. Fique longe da bola e entre quando ela estiver longe dela.',
  cuidado: [
    '[W]: lentidão em área em volta da bola.',
    '[E]: a bola dá escudo em um aliado.',
    '[R]: puxa todos perto da bola e arremessa.'],
  jogar: [
    'Fique longe da bola: tudo dela sai da bola.',
    'Entre quando a bola estiver longe dela.',
    'Ela tem pouca mana no começo: force trocas.',
    'Ela não tem dash próprio.'],
  janela: 'Com a **bola longe dela** e a W em recarga.',
  cedo: { seq: 'bola longe → E → Q3 → AA → W → AA → Q → E volta', obs: 'Force trocas no começo.' },
  combo: { seq: 'bola longe → E → R → AA → Q → W → AA', obs: 'Não dê R para dentro da bola: o R dela te pega.' },
  runas: 'Lethal Tempo. Wit\'s End no meio de jogo.' },

{ id: 'leblanc', nome: 'LeBlanc', dd: 'Leblanc', dif: 3, wr: 51.1, jogos: 356, tipo: 'Assassina AP',
  resumo: 'LeBlanc dá burst e volta para onde estava. O escudo da W e o Exhaust anulam o combo dela.',
  cuidado: [
    '[W]: salto que **volta** ao ponto de saída. É a troca dela.',
    '[E]: corrente que vira **root** se você não sair do alcance.',
    '[R]: copia uma habilidade: o burst dobra.'],
  jogar: [
    'Use a W (escudo) no combo dela.',
    'Quebre a corrente andando para longe dela.',
    'Jogue o Q3 no ponto de volta da W dela.',
    'Exhaust no combo dela anula o burst.'],
  janela: 'Com a **W** dela em recarga, ela não tem fuga.',
  cedo: { seq: 'W dela fora → E → Q3 → AA → W → AA → Q', obs: 'All-in com Ignite se ela estiver sem a W e abaixo de ~50%*.' },
  combo: { seq: 'W dela fora → Exhaust → E → R → AA → Q → W', obs: 'Com a W dela pronta, ela volta e sai do R.' },
  runas: 'Fleet Footwork ou Lethal Tempo + Exhaust. Maw of Malmortius.' },

{ id: 'lux', nome: 'Lux', dd: 'Lux', dif: 3, wr: 50.9, jogos: 277, tipo: 'Maga de poke',
  resumo: 'Lux depende do root. Sem ele, ela não foge nem te para.',
  cuidado: [
    '[Q]: **root** em linha que pega até 2 alvos.',
    '[E]: área de lentidão e dano.',
    '[R]: laser de longe para finalizar.'],
  jogar: [
    'Fique atrás de minions contra o Q dela.',
    'Espere o Q sair e entre com E → Q3.',
    'O escudo dela (W) bloqueia um pouco de dano: espere ele acabar.',
    'Ela não tem dash.'],
  janela: 'Com o **Q (root)** em recarga.',
  cedo: { seq: 'Q dela fora → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Sem o root ela não foge.' },
  combo: { seq: 'Q dela fora → E → R → AA → Q → W → AA', obs: 'O R dela finaliza de longe: volte com cuidado.' },
  runas: 'Lethal Tempo + Ignite. Fleet Footwork se o poke estiver forte.' },

{ id: 'syndra', nome: 'Syndra', dd: 'Syndra', dif: 3, wr: 50.7, jogos: 501, tipo: 'Maga de burst',
  resumo: 'Syndra empurra e atordoa quem vem até ela. Entre depois que ela usar o E.',
  cuidado: [
    '[E]: empurra e **atordoa** com as esferas. Se você der dash na direção dela, ela te para.',
    '[Q]: esferas que fazem poke.',
    '[R]: burst que cresce com as esferas no chão.'],
  jogar: [
    'Espere o E dela sair antes do Q3 e do R.',
    'Fique atrás dos minions contra o Q.',
    'Use a W no R dela.',
    'Maw of Malmortius é bom contra ela.'],
  janela: 'Com o **E (stun)** em recarga.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Com o E dela pronto, você fica atordoado no meio do dash.' },
  combo: { seq: 'E dela fora → E → R → AA → Q → W → AA', obs: 'O R dela te mata se você estiver baixo. Fique acima de ~50%*.' },
  runas: 'Fleet Footwork ou Lethal Tempo. Maw of Malmortius.' },

{ id: 'diana', nome: 'Diana', dd: 'Diana', dif: 3, wr: 50.3, jogos: 304, tipo: 'Assassina AP',
  resumo: 'Diana tem burst e o R que puxa. Ela entra com Q + R, e você responde com a W e a luta longa.',
  cuidado: [
    '[Q]: marca você. Com a marca, o **E** (dash) dela volta na hora: ela tem dois dashes.',
    '[W]: escudo dela.',
    '[R]: puxa todos perto e explode.'],
  jogar: [
    'Desvie do Q: sem a marca, ela tem um dash só.',
    'Use a W (escudo) no R dela.',
    'Lute quando o escudo dela já tiver sido gasto.',
    'Exhaust anula o all-in dela.'],
  janela: 'Com o **Q** (~8 s*) e a **W** (~15 s*) dela em recarga.',
  cedo: { seq: 'ela erra o Q → E → Q3 → AA → W → AA → Q → E volta', obs: 'Sem a marca, ela não tem o segundo dash.' },
  combo: { seq: 'ela entra → Exhaust → W → E → R → AA → Q', obs: 'Deixe ela entrar primeiro.' },
  runas: 'Lethal Tempo + Exhaust. Maw of Malmortius.' },

{ id: 'fizz', nome: 'Fizz', dd: 'Fizz', dif: 3, wr: 50.2, jogos: 329, tipo: 'Assassino AP',
  resumo: 'Fizz fica intocável com o E e desvia do seu R. Espere o E dele.',
  cuidado: [
    '[E]: fica **intocável**. Desvia do seu Q3 e do R.',
    '[Q]: dash até você.',
    '[R]: tubarão que arremessa.'],
  jogar: [
    'Nunca dê R com o E dele pronto.',
    'Use a W (escudo) no combo dele.',
    'Exhaust anula o burst.',
    'Ele é corpo a corpo: ele precisa vir até você.'],
  janela: 'Com o **E** em recarga, ele não desvia.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E dele pronto, só auto e Q.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W → AA', obs: 'Sem o E, ele não foge.' },
  runas: 'Lethal Tempo + Exhaust. Maw of Malmortius.' }
);

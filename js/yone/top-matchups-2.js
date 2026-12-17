/* Yone TOP: fichas Difícil e Muito difícil. Win rate: Lolalytics, Emerald+, 26.24, top contra top. */
window.YONE_TOP_MU = window.YONE_TOP_MU || [];
window.YONE_TOP_MU.push(

/* ---------- Difícil ---------- */
{ id: 'sett', nome: 'Sett', dd: 'Sett', dif: 4, wr: 49.9, jogos: 409, tipo: 'Lutador',
  resumo: 'Sett ganha a troca curta e tem um golpe de dano verdadeiro no centro da W. Lute longo e fora do centro.',
  cuidado: [
    '[W]: golpe em linha; o **centro** dá dano verdadeiro. Saia da linha do meio.',
    '[E]: **puxa e atordoa** quem estiver dos dois lados dele.',
    '[R]: te agarra e te joga no chão.'],
  jogar: [
    'Quando a barra de Determinação (Grit) dele estiver cheia, a W vem forte: saia.',
    'Desvie do E não ficando dos dois lados dele com aliados.',
    'A luta longa é sua: ele ganha a curta.',
    'Exhaust no all-in dele.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Saia antes da W dele carregar.' },
  combo: { seq: 'E e W dele fora → E → R → AA → Q → W', obs: 'Sem a W dele, ele não tem como trocar.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Death\'s Dance.' },

{ id: 'kayle', nome: 'Kayle', dd: 'Kayle', dif: 4, wr: 49.7, jogos: 179, tipo: 'Lutadora de escala',
  alerta: '**Só 179 partidas.**',
  resumo: 'Kayle é muito fraca no começo e monstruosa no late. Ganhe a lane com força e feche o jogo.',
  cuidado: [
    'Antes do lvl 6 ela é corpo a corpo e fraca. Depois do 6, ataca de longe.',
    '[R]: deixa ela (ou um aliado) **invulnerável** por alguns segundos.',
    'No lvl 11 e 16 ela fica muito mais forte.'],
  jogar: [
    'Pressione no lvl 1–5: ela não troca de volta.',
    'Não dê R enquanto o R dela estiver pronto: ela fica invulnerável.',
    'Pegue placas e chame o jungler no começo.',
    'Feche o jogo cedo: no late ela é mais forte.'],
  janela: 'Antes do **lvl 6**, e com o R dela em recarga depois.',
  cedo: { seq: 'E → Q3 → AA → W → AA → Q → Ignite', obs: 'Kill se ela estiver abaixo de ~50%*.' },
  combo: { seq: 'R dela fora → E → R → AA → Q → W', obs: 'Com o R dela pronto, espere.' },
  runas: 'Lethal Tempo + Ignite. Wit\'s End.' },

{ id: 'gragas', nome: 'Gragas', dd: 'Gragas', dif: 4, wr: 49.7, jogos: 173, tipo: 'Lutador AP',
  alerta: '**Só 173 partidas.**',
  resumo: 'Gragas te atordoa com a barriga e te empurra com o barril. Lute quando o E dele sair.',
  cuidado: [
    '[E]: avança com a barriga e **atordoa**.',
    '[Q]: barril que explode e dá lentidão.',
    '[R]: barril que te **empurra**.'],
  jogar: [
    'Fique atrás dos minions: o E dele para no primeiro alvo.',
    'Entre quando ele errar o E.',
    'Wit\'s End ajuda contra o dano mágico.',
    'Ele cura um pouco com o passivo.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Com o E dele pronto, fique atrás dos minions.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W', obs: 'O R dele te empurra para longe ou para o time dele.' },
  runas: 'Lethal Tempo + Exhaust. Wit\'s End.' },

{ id: 'vayne', nome: 'Vayne', dd: 'Vayne', dif: 4, wr: 49.5, jogos: 101, tipo: 'Atiradora',
  resumo: 'Vayne te kita de longe e te prende na parede. Fique longe de paredes e use o E para alcançar.',
  alerta: '**Só 101 partidas.**',
  cuidado: [
    '[E]: te empurra; se bater em parede, **atordoa**.',
    '[W]: 3º golpe dá dano verdadeiro por % de vida.',
    '[Q]: rolamento; no R ela fica invisível.'],
  jogar: [
    'Fique longe de paredes.',
    'Use o E (velocidade) para chegar nela.',
    'Ela tem pouca vida: Shieldbow primeiro funciona bem.',
    'Exhaust no all-in dela.'],
  janela: 'Com o **E** dela em recarga.',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E dela pronto, não entre perto de parede.' },
  combo: { seq: 'E dela fora → E → R → AA → Q → W', obs: 'Ela rola para fora: mire o R à frente.' },
  runas: 'Lethal Tempo + Exhaust. Ordem do mid (Shieldbow primeiro).' },

{ id: 'pantheon', nome: 'Pantheon', dd: 'Pantheon', dif: 4, wr: 49.1, jogos: 289, tipo: 'Lutador de early',
  resumo: 'Pantheon domina o lvl 1–5. No top ele tem mais tempo para te pressionar: sobreviva e escale.',
  cuidado: [
    '[W]: salto com **stun de ponto e clique**.',
    '[E] (escudo): bloqueia o dano **vindo da frente**. Não gaste Q3 e R na frente do escudo.',
    '[R]: cai do céu para gank.'],
  jogar: [
    'Lvl 1–3: farme com Q e não troque perto dele.',
    'Quando ele levantar o escudo, dê a volta ou espere.',
    'Com o W dele em recarga, troque com E → Q3.',
    'Depois do 6 e do 1º item, você ganha a luta longa.'],
  janela: 'Com o **W (stun)** e o **E (escudo)** em recarga.',
  niveis: 'Forte no lvl 1–5. Cai a partir do 2º item dele.',
  cedo: { seq: 'W dele fora → Q → AA → AA → recue', obs: 'Só troca curta antes do 6.' },
  combo: { seq: 'W e E dele fora → E → R → AA → Q → W', obs: 'Mire o R por trás ou pelo lado do escudo.' },
  runas: 'Fleet Footwork ou Lethal Tempo + Exhaust. Plated Steelcaps.' },

{ id: 'tryndamere', nome: 'Tryndamere', dd: 'Tryndamere', dif: 4, wr: 49.1, jogos: 281, tipo: 'Lutador',
  resumo: 'Tryndamere não morre por 5 s com o R. Não gaste tudo nele quando o R estiver pronto.',
  cuidado: [
    '[R]: por **5 s** ele não morre.',
    '[W]: te dá **lentidão** se você estiver de costas.',
    '[E]: gira até você; a recarga cai quando ele dá crítico.'],
  jogar: [
    'Quando ele usar o R, volte com o E e espere os 5 s.',
    'Exhaust no R dele reduz muito o dano.',
    'Lute de frente para ele (a W só dá lentidão se você estiver de costas).',
    'Lute quando o R dele estiver em recarga.'],
  janela: 'Com o **R** dele em recarga.',
  cedo: { seq: 'E → Q3 → AA → W → AA → Q → E volta', obs: 'Antes do 6, ele não tem o R: troque.' },
  combo: { seq: 'R dele fora → E → R → AA → Q → W', obs: 'Se ele usar o R, saia e volte quando acabar.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Death\'s Dance.' },

{ id: 'ksante', nome: 'K\'Sante', dd: 'KSante', dif: 4, wr: 48.6, jogos: 360, tipo: 'Tanque',
  resumo: 'K\'Sante aguenta muito e tem muito CC. O R dele te joga por cima da parede para um 1v1.',
  cuidado: [
    '[Q]: o 3º golpe **puxa** você.',
    '[W]: carga que **arremessa**.',
    '[R]: te empurra por cima da parede e fica mais forte.'],
  jogar: [
    'Fique longe do 3º Q.',
    'A W (sua) por % de vida funciona bem nele.',
    'Não fique perto de paredes depois do 6.',
    'Lord Dominik\'s cedo.'],
  janela: 'Com a **W** dele em recarga.',
  cedo: { seq: 'W dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Sem kill fácil.' },
  combo: { seq: 'W e R dele fora → E → R → AA → Q → W', obs: 'No R dele, ele fica com mais dano e menos defesa.' },
  runas: 'Lethal Tempo (Triumph, Cut Down). BotRK primeiro, Lord Dominik\'s.' },

{ id: 'gangplank', nome: 'Gangplank', dd: 'Gangplank', dif: 4, wr: 48.3, jogos: 391, tipo: 'Lutador de escala',
  resumo: 'Gangplank te bate de longe com o Q e explode os barris. Ele é fraco de perto no começo.',
  cuidado: [
    '[Q]: tiro de longe com dano e cura para ele.',
    'Barris (E): explosão com lentidão. Fique longe deles.',
    '[W]: **limpa** stun, lentidão e Exhaust, mas **não** tira arremesso: o seu Q3 e o R sempre seguram ele.'],
  jogar: [
    'Fique longe dos barris.',
    'Pressione no lvl 1–3: ele é fraco de perto.',
    'Use o Exhaust depois da W dele: antes, ele limpa.',
    'Shieldbow primeiro funciona bem.'],
  janela: '**Sem barris** perto e com o Q dele em recarga.',
  cedo: { seq: 'sem barris → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Kill no começo se ele estiver baixo.' },
  combo: { seq: 'W dele fora → E → R → AA → Q → W', obs: 'Sem a W, ele também não limpa o seu Exhaust.' },
  runas: 'Lethal Tempo + Ignite. Ordem do mid (Shieldbow primeiro).' },

{ id: 'warwick', nome: 'Warwick', dd: 'Warwick', dif: 4, wr: 48.1, jogos: 131, tipo: 'Lutador',
  resumo: 'Warwick cura muito com pouca vida e te prende com o R. Corte a cura e lute com vida alta.',
  alerta: '**Só 131 partidas.**',
  cuidado: [
    '[Q]: mordida que **cura**.',
    '[E]: reduz o dano e depois dá **medo**.',
    '[R]: salto que te **suprime**.'],
  jogar: [
    'Ignite e Mortal Reminder cortam a cura dele.',
    'Saia antes do medo (E) acabar.',
    'Com pouca vida ele fica mais forte: termine rápido.',
    'Mercurial Scimitar remove o R dele.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → Ignite', obs: 'Corte a cura com Ignite.' },
  combo: { seq: 'R dele fora → Ignite → E → R → AA → Q → W', obs: 'Com o R dele pronto, você fica preso.' },
  runas: 'Lethal Tempo + Ignite. Mortal Reminder. Tenacidade não ajuda contra o R (supressão).' },

{ id: 'zaahen', nome: 'Zaahen', dd: 'Zaahen', dif: 4, wr: 48.0, jogos: 323, tipo: 'Lutador (Darkin)',
  resumo: 'Zaahen fica mais forte a cada golpe em você e pode **renascer** com os acúmulos cheios. Troque curto e não deixe ele acumular.',
  alerta: '**Campeão novo (25.23).** Valores do kit podem mudar por patch: confirme no cliente.',
  cuidado: [
    '**Passivo**: cada golpe em você dá um acúmulo (até 12). Com 12, ele **renasce** se for morrer (recarga longa*).',
    '[Q]: dois golpes e **cura**; a reativação **arremessa**.',
    '[W]: lâmina que volta, com stun curto e **puxão**.',
    '[R]: avança, cura e fica imune a CC durante o golpe.'],
  jogar: [
    'Troca curta: a volta do E tira você antes dele acumular.',
    'Com os acúmulos cheios, ele renasce: não gaste tudo nele.',
    'Ignite e Mortal Reminder cortam a cura.',
    'Desvie da lâmina da W andando para o lado.'],
  janela: 'Com o **Q** (cura) dele em recarga e poucos acúmulos.',
  cedo: { seq: 'Q dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Não fique em luta longa: ele acumula.' },
  combo: { seq: 'renascer em recarga → Ignite → E → R → AA → Q → W', obs: 'Com o renascimento pronto, lute junto com o jungler.' },
  runas: 'Lethal Tempo + Ignite. Mortal Reminder.' },

{ id: 'renekton', nome: 'Renekton', dd: 'Renekton', dif: 4, wr: 47.6, jogos: 727, tipo: 'Lutador de early',
  resumo: 'Renekton domina o começo com dash duplo e stun. Sobreviva até os itens e ele cai.',
  cuidado: [
    '[E]: dois dashes; ele entra e sai.',
    '[W]: **stun**; com fúria, o stun é mais longo.',
    '**Fúria** (barra): com ela cheia, as habilidades ficam mais fortes.'],
  jogar: [
    'Com a barra de fúria cheia, não troque.',
    'Use a W (escudo) no combo dele.',
    'Exhaust no all-in dele.',
    'Depois de 2 itens, você ganha a luta longa.'],
  janela: 'Com os **dois E** e a **W** dele em recarga.',
  cedo: { seq: 'ele gasta o E → Q → AA → W → AA', obs: 'Lvl 1–5 é dele: troque só depois que ele errar.' },
  combo: { seq: 'E e W dele fora → E → R → AA → Q → W', obs: 'Deixe ele entrar primeiro.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Death\'s Dance.' },

/* ---------- Muito difícil ---------- */
{ id: 'malphite', nome: 'Malphite', dd: 'Malphite', dif: 5, wr: 47.1, jogos: 582, tipo: 'Tanque',
  resumo: 'Malphite junta armadura, tira a sua velocidade de ataque e arremessa o time inteiro com o R. Ele não te mata: o problema é o teamfight.',
  cuidado: [
    '[E]: tira a sua **velocidade de ataque**. Contra o Yone, isso dói muito.',
    '[Q]: poke de longe que rouba velocidade de movimento.',
    '[R]: **arremessa** em área. É o engage do time dele.'],
  jogar: [
    'Fique fora do E dele: saia e volte depois.',
    'Lord Dominik\'s cedo, e a W (sua) por % de vida.',
    'O seu dano mágico (auto alternado, W, R) ignora a armadura dele.',
    'No teamfight, espere o R dele sair antes de entrar.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Sem kill: farme e não perca vida para o Q.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W', obs: 'Kill com o jungler.' },
  runas: 'Lethal Tempo (Triumph, Cut Down) + Conditioning/Unflinching. BotRK primeiro, Lord Dominik\'s.' },

{ id: 'kennen', nome: 'Kennen', dd: 'Kennen', dif: 5, wr: 47.0, jogos: 166, tipo: 'Mago AP',
  alerta: '**Só 166 partidas.**',
  resumo: 'Kennen te bate de longe e te atordoa com 3 marcas. Ele é rápido com o E e foge de você.',
  cuidado: [
    '**Passivo**: 3 marcas = **stun**.',
    '[Q]: shuriken de longe.',
    '[E]: fica rápido e passa por você.'],
  jogar: [
    'Fique atrás dos minions contra o Q.',
    'Com 2 marcas em você, saia.',
    'Espere o E dele sair antes de entrar.',
    'Wit\'s End e Teleporte.'],
  janela: 'Com o **E** dele em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q', obs: 'Com 2 marcas em você, não entre.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W', obs: 'O R dele atordoa o time: espere ele usar.' },
  runas: 'Fleet Footwork + Teleporte. Wit\'s End. Ordem do mid (Shieldbow primeiro).' },

{ id: 'akali', nome: 'Akali', dd: 'Akali', dif: 5, wr: 46.8, jogos: 451, tipo: 'Assassina AP',
  resumo: 'Akali top te pokeia com o Q e some na névoa. Ela tem mais mobilidade que você.',
  cuidado: [
    '[W] (névoa): fica invisível e mais rápida.',
    '[E]: shuriken + dash até você.',
    '[R]: dois dashes, o segundo é execute.'],
  jogar: [
    'A W e o R acertam área: dá para acertar ela na névoa.',
    'Use a W (escudo) no combo dela.',
    'Exhaust anula o burst.',
    'Wit\'s End cedo.'],
  janela: 'Com a **névoa (W)** em recarga (~20 s*).',
  cedo: { seq: 'E dela fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Se ela soltar a névoa, mire a W no centro.' },
  combo: { seq: 'ela usa o R1 → Exhaust → E → R → AA → Q → W', obs: 'Espere o primeiro dash do R dela.' },
  runas: 'Lethal Tempo + Exhaust. Wit\'s End.' },

{ id: 'jax', nome: 'Jax', dd: 'Jax', dif: 5, wr: 46.5, jogos: 753, tipo: 'Lutador',
  resumo: 'Jax desvia dos seus autos com o E e te atordoa no fim. Contra o Yone, que vive de auto, isso é muito forte.',
  cuidado: [
    '[E] (contra-ataque): **desvia dos seus autos** e, no fim, **atordoa** em volta.',
    '[Q]: salta até você.',
    '[R]: fica mais resistente e bate mais.'],
  jogar: [
    'Quando ele usar o E, **pare de dar auto e saia**. O Q normal ainda acerta, mas não entre com Q3. Volte quando o E acabar.',
    'Não use o Q3 dentro do E dele: você leva o stun.',
    'Lute quando o E estiver em recarga.',
    'Exhaust no all-in dele.'],
  janela: 'Com o **E** (contra-ataque) em recarga.',
  cedo: { seq: 'E dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Nunca troque com o E dele pronto.' },
  combo: { seq: 'E dele fora → E → R → AA → Q → W', obs: 'Com o E dele ativo, saia e espere.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Teleporte se a lane estiver muito ruim.' },

{ id: 'jayce', nome: 'Jayce', dd: 'Jayce', dif: 5, wr: 46.3, jogos: 527, tipo: 'Lutador de longe',
  resumo: 'Jayce te bate de longe com o canhão e te empurra com o martelo. Lane de sobreviver.',
  cuidado: [
    '**Canhão**: Q pelo portal (E) com muito dano de longe.',
    '**Martelo** [E]: te **empurra** para longe.',
    'Ele troca de forma e tem muitas habilidades.'],
  jogar: [
    'Fique atrás dos minions contra o Q do canhão.',
    'Troque quando ele gastar o E do martelo.',
    'Fleet Footwork e Doran\'s Shield ajudam.',
    'Teleporte: não perca farm.'],
  janela: 'Com o **E do martelo** em recarga.',
  cedo: { seq: 'E do martelo fora → E → Q3 → AA → W → AA → Q', obs: 'Com o E do martelo pronto, ele te empurra para longe.' },
  combo: { seq: 'E do martelo fora → E → R → AA → Q → W', obs: 'Ele tem pouca vida: com o 6, você mata.' },
  runas: 'Fleet Footwork + Teleporte. Ordem do mid (Shieldbow primeiro).' },

{ id: 'olaf', nome: 'Olaf', dd: 'Olaf', dif: 5, wr: 45.7, jogos: 254, tipo: 'Lutador',
  resumo: 'Olaf fica imune a CC com o R e mais forte com pouca vida. Ele te persegue com os machados.',
  cuidado: [
    '[R]: **imune a CC**. O seu Q3 e o R não seguram ele.',
    '[Q] (machado): **lentidão**. Ele te alcança.',
    '[E]: dano verdadeiro.'],
  jogar: [
    'Com o R dele ativo, não use Q3 e R: volte com o E.',
    'Com pouca vida, ele bate mais: termine rápido ou saia.',
    'Desvie do machado (Q).',
    'Exhaust no all-in dele.'],
  janela: 'Com o **R** dele em recarga.',
  cedo: { seq: 'Q dele fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Troca curta: ele ganha a longa no começo.' },
  combo: { seq: 'R dele fora → E → R → AA → Q → W', obs: 'Com o R dele ativo, o seu CC não funciona.' },
  runas: 'Lethal Tempo + Exhaust. Plated Steelcaps. Mortal Reminder.' },

{ id: 'fiora', nome: 'Fiora', dd: 'Fiora', dif: 5, wr: 44.4, jogos: 392, tipo: 'Duelista',
  resumo: 'Fiora devolve o seu CC com o parry (W) e te mata pelos pontos fracos. A segunda pior matchup.',
  cuidado: [
    '[W] (parry): **bloqueia o seu golpe e te atordoa** se for CC. Nunca use o Q3 ou o R nela com a W pronta.',
    'Pontos fracos (passivo): ela acerta e cura.',
    '[R]: marca 4 pontos fracos; se acertar todos, ela cura muito.'],
  jogar: [
    'Espere ela usar a W antes do Q3 e do R.',
    'Troca curta com auto e Q: a volta do E te tira antes dela.',
    'Exhaust no all-in dela.',
    'Teleporte: jogue pelo mapa.'],
  janela: 'Com a **W (parry)** em recarga.',
  cedo: { seq: 'W dela fora → E → Q3 → AA → W → AA → Q → E volta', obs: 'Com a W dela pronta, só auto e Q.' },
  combo: { seq: 'W dela fora → E → R → AA → Q → W', obs: 'R com a W dela pronta = você atordoado.' },
  runas: 'Lethal Tempo + Teleporte ou Exhaust. Plated Steelcaps. Death\'s Dance.' },

{ id: 'camille', nome: 'Camille', dd: 'Camille', dif: 5, wr: 43.5, jogos: 398, tipo: 'Lutadora',
  resumo: 'A pior matchup do Yone top. Camille te atordoa saindo da parede, tem dano verdadeiro e te prende no R.',
  cuidado: [
    '[E] (gancho): se prende na parede e salta em você com **stun**.',
    '[Q]: o segundo golpe dá dano verdadeiro.',
    '[R]: te **prende numa área** com ela.'],
  jogar: [
    'Fique longe de paredes: sem parede, ela não tem o E.',
    'Use a W (escudo) no combo dela.',
    'Exhaust no all-in dela.',
    'Teleporte: jogue pelo mapa e escale.'],
  janela: 'Com o **E (gancho)** em recarga.',
  cedo: { seq: 'E dela fora → Q → AA → W → AA', obs: 'Troca curta. Com o E dela pronto, não fique perto de parede.' },
  combo: { seq: 'E dela fora → E → R → AA → Q → W', obs: 'No R dela você não sai: use a W e o Exhaust.' },
  runas: 'Lethal Tempo + Teleporte ou Exhaust. Plated Steelcaps. Death\'s Dance.' }
);

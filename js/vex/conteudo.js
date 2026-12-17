/* Vex mid: páginas fixas. Fontes: wiki oficial do LoL (kit; última mudança da Vex no 26.13),
   Lolalytics Emerald+ patch 26.24 (o site mostra "16.24"): 54,2% de win rate, 43.082 partidas. */
window.CAMPEOES = window.CAMPEOES || {};
window.VEX_MU = window.VEX_MU || [];

(function () {
  function k(t) { return '<span class="tecla">' + t + '</span>'; }
  function seq(arr) { return '<div class="combo-linha">' + arr.map(function (t) { return /^[A-Za-z0-9]+$/.test(t) && t.length < 8 ? k(t) : '<span>' + t + '</span>'; }).join('<span class="seta">→</span>') + '</div>'; }
  var c = '<span class="conf" title="Confirme no cliente">*</span>';
  var C = {};

  function hab(t, nome, desc, pratica) {
    return '<div class="card hab"><div class="hab-k">' + t + '</div><div><h3>' + nome + '</h3><p>' + desc + '</p><div class="pratica"><strong>Na prática:</strong> ' + pratica + '</div></div></div>';
  }
  function cartao(rot, tit, txt) {
    return '<div class="card"><span class="rotulo">' + rot + '</span>' + (tit ? '<h3>' + tit + '</h3>' : '') + '<p style="color:var(--txt-2);margin:0">' + txt + '</p></div>';
  }
  function spike(t, s) { return '<div class="card"><span class="rotulo">' + t + '</span><p style="margin:0">' + s + '</p></div>'; }
  function linha(a, b, c2) { return '<tr><td>' + a + '</td><td><strong>' + b + '</strong></td><td>' + c2 + '</td></tr>'; }
  function pagina(nome, tag, prim, pr, sec, sr, quando) {
    return '<div class="card"><span class="rotulo">' + tag + '</span><h3>' + nome + '</h3>' +
      '<p style="margin:0 0 4px"><strong>' + prim + '</strong></p><ul>' + pr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:10px 0 4px"><strong>' + sec + '</strong> (secundária)</p><ul>' + sr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:12px 0 0;color:var(--txt-2);font-size:14px"><strong>Quando:</strong> ' + quando + '</p></div>';
  }
  function cmb(nome, dif, teclas, txt, quando) {
    return '<div class="card combo"><h3>' + nome + '<span class="estrelas" title="Dificuldade ' + dif + ' de 3">' + '★★★'.slice(0, dif) + '<span style="opacity:.25">' + '★★★'.slice(0, 3 - dif) + '</span></span></h3>' +
      seq(teclas) + '<p style="margin:0">' + txt + '</p><span class="quando">Quando: ' + quando + '</span></div>';
  }
  function passo(n, t, s) {
    return '<div class="card passo"><span class="passo-n">' + n + '</span><div><h3>' + t + '</h3><p style="color:var(--txt-2);margin:0">' + s + '</p></div></div>';
  }

  /* ---------- Kit ---------- */
  C.kit =
    '<span class="rotulo">Fundamentos</span><h1>O kit da Vex na prática</h1>' +
    '<p class="lead">A Vex é uma maga de controle com <strong>mana</strong>. O que faz ela diferente é o passivo: um <strong>medo</strong> que volta sozinho de tempos em tempos e uma marca que pune quem usa <strong>dash</strong> perto dela. Por isso ela é tão forte contra assassinos e lutadores que pulam: Yasuo, Yone, Akali, LeBlanc, Sylas, Kassadin.</p>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Atributos base</span><p style="margin:0">À distância (alcance <strong>550</strong>), velocidade de movimento <strong>335</strong>, 590 de vida, 23 de armadura e 490 de mana no nível 1.</p></div>' +
    '<div class="grade" style="margin-top:16px">' +
    hab('P', 'Doom \'n Gloom', '<strong>Doom (Desgraça):</strong> de tempos em tempos (25 → 16 s, pelo nível), a sua próxima habilidade básica fica carregada: os inimigos atingidos são <strong>derrubados</strong> (o dash deles é interrompido' + c + ') e ficam com <strong>medo</strong> por 0,75 a 1,5 s (pelo nível), andando lentos para longe de você. A recarga do Doom só começa quando você usa a habilidade carregada.<br><strong>Gloom (Melancolia):</strong> campeões que usam <strong>dash ou blink perto de você</strong> ficam marcados por 6 s. O seu próximo auto ou habilidade nele <strong>explode a marca</strong>: 40 a 150 (pelo nível) + 25% do AP de dano mágico extra, e o Doom volta <strong>25% mais rápido</strong>. O seu E também marca, mas não explode.',
      'Olhe sempre se o Doom está pronto (a Vex fica com uma sombra em volta). <strong>Com o Doom pronto, quem pula em você leva medo.</strong> É a sua defesa contra assassino. Não gaste o Doom em minion sem motivo.') +
    hab('Q', 'Mistral Bolt', 'Uma onda em linha (alcance 1200) que começa <strong>larga e lenta</strong> e, depois de 500 de distância, <strong>acelera e fica fina</strong>. Dano: 70 a 250 + 70% do AP. Recarga: 8 → 4 s.',
      'É o seu farm e o seu poke. De perto, a onda é larga e fácil de acertar. De longe, ela é rápida mas fina: mire no inimigo parado (último golpe em minion, depois de um dash).') +
    hab('W', 'Personal Space', '<strong>Escudo</strong> de 50 a 150 + 75% do AP por 2,5 s e uma onda em volta de você (raio 475) que dá 80 a 240 + 30% do AP de dano. O raio fica um pouco maior contra quem está no meio de um dash' + c + '. Você pode andar enquanto conjura. Recarga: 16 → 12 s.',
      'É o seu botão anti-mergulho. <strong>W com o Doom pronto = medo em todos em volta de você.</strong> Guarde a W para quando o assassino entrar.') +
    hab('E', 'Looming Darkness', 'Você lança uma área no chão (alcance 800) que dá 50 a 130 + 40–60% do AP de dano, <strong>lentidão</strong> de 30–50% por 2 s e <strong>marca os inimigos com Gloom</strong>. Recarga: 12 s (desde o 26.13).',
      'O E marca e deixa lento: <strong>E → Q</strong> faz o Q explodir a marca e acertar fácil no alvo lento. Com o Doom carregado no E, os inimigos atingidos fogem de você' + c + '.') +
    hab('R', 'Shadow Surge', 'Um projétil longo (alcance 2000 / 2500 / 3000) que para no primeiro campeão, dá dano e o <strong>marca por 4 s</strong>. Reative para <strong>avançar até ele</strong>, com imunidade a deslocamento, e dar mais dano (total: 225 / 375 / 525 + 70% do AP). Se você participar do abate dele em até <strong>8 s</strong> (era 6 até o 26.13), ganha <strong>um novo R de graça</strong> para usar em até 12 s. Recarga: 140 / 120 / 100 s.',
      'É o seu engage, a sua finalização e às vezes a sua fuga (o reset). Use em alvo que você mata. Com o reset, um R vira dois: <strong>matou, procure o próximo alvo.</strong>') +
    '</div>' +

    '<h2>De onde vem o sustento da Vex</h2>' +
    '<div class="alerta" style="margin-bottom:14px"><strong>O kit da Vex não cura.</strong> A defesa dela é o <strong>escudo da W</strong>, o <strong>medo do passivo</strong> e o alcance. Vida e mana vêm de runas e itens.</div>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Fonte</th><th>Tipo</th><th>Como funciona</th></tr></thead><tbody>' +
      linha('Escudo da W', 'Kit', '50–150 + 75% do AP por 2,5 s. Escala muito com AP.') +
      linha('Taste of Blood', 'Runa (Dominação)', 'Cura um pouco ao causar dano em campeão (com recarga).' + c) +
      linha('Manaflow Band', 'Runa (Feitiçaria)', 'Mais mana máxima ao acertar habilidades em campeões, e regeneração de mana depois.' + c) +
      linha('Doran\'s Ring', 'Item inicial', 'Vida, AP e mana de volta ao abater minions.' + c) +
      linha('Zhonya\'s Hourglass', 'Item', 'Fica imune e parada por 2,5 s: anula o all-in do assassino e a ult inimiga.' + c) +
    '</tbody></table></div>' +

    '<h2>O que cada habilidade te dá</h2>' +
    '<div class="grade g3">' +
      cartao('Passivo', 'Medo e punição de dash', 'Medo a cada 25 → 16 s e dano extra em quem usa dash perto de você.') +
      cartao('Q', 'Poke e farm', 'Linha longa, larga de perto e rápida de longe.') +
      cartao('W', 'Escudo e defesa', 'Escudo + onda em volta. Com o Doom, medo em área.') +
      cartao('E', 'Lentidão e marca', 'Deixa lento e marca para o Q explodir.') +
      cartao('R', 'Engage e reset', 'Avança até o alvo marcado. Abate em 8 s = outro R.') +
      cartao('Itens', 'Escala com AP', 'O escudo da W e o dano todo crescem com AP.') +
    '</div>' +

    '<h2>Vex e Zed: o que muda para você</h2>' +
    '<div class="card vs" style="padding:0">' +
      '<div><span class="rotulo">Zed (o que você já sabe)</span><ul>' +
        '<li>Energia: cada troca gasta a barra.</li><li>Você entra no inimigo.</li><li>A W é a fuga.</li><li>Dano físico (letalidade).</li><li>Teamfight: mata um carry e foge.</li></ul></div>' +
      '<div><span class="rotulo">Vex (a nova)</span><ul>' +
        '<li>Mana: cuidado para não ficar seca na lane.</li><li><strong>O inimigo entra em você</strong> e leva o medo.</li><li>A defesa é W + Doom (e o Zhonya).</li><li><strong>Dano mágico</strong>: equilibra um time cheio de AD.</li><li>Teamfight: espera o mergulho deles, dá medo em vários e finaliza com o R.</li></ul></div>' +
    '</div>' +
    '<div class="aviso" style="margin-top:14px"><strong>O hábito do Zed que mais vai te atrapalhar:</strong> ir para cima primeiro. A Vex ganha quando o inimigo vem até ela. Deixe o assassino pular e responda com W + Doom.</div>';

  /* ---------- Runas e build ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas, feitiços e build</h1>' +
    '<p class="lead">No 26.24 a página mais usada é <strong>Eletrocutar</strong> com Feitiçaria de secundária (54,1% em 37.842 partidas no Emerald+). A build quase não muda: <strong>Luden\'s Echo → Sorcerer\'s Shoes → Shadowflame</strong>.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    pagina('Eletrocutar', 'Padrão', 'Dominação', ['Electrocute', 'Taste of Blood', 'Grisly Mementos', 'Ultimate Hunter'], 'Feitiçaria', ['Manaflow Band', 'Transcendence'],
      'Na maioria das partidas. E → Q → auto, ou E → Q → W, já ativa o Eletrocutar. Ultimate Hunter diminui a recarga do R, que é longa.') +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">O comum para mago: força adaptativa, força adaptativa e vida escalável' + c + '. Contra time de muito CC, troque a última por tenacidade.</p></div>' +

    '<h2>Feitiços e início</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços</span><ul>' +
      '<li><strong>Flash + Ignite</strong>: o padrão (34.315 partidas, 54,6%). O Ignite completa o kill do R.</li>' +
      '<li><strong>Flash + Teleporte</strong>: lane muito difícil (Vel\'Koz, Cassiopeia, Ziggs), para não perder farm' + c + '.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Início</span><ul>' +
      '<li><strong>Doran\'s Ring + 2 poções</strong>: o padrão (42.425 partidas).</li></ul></div>' +
    '</div>' +

    '<h2>Ordem de habilidades</h2>' +
    '<p>' + k('Q') + ' &gt; ' + k('W') + ' &gt; ' + k('E') + ', com ' + k('R') + ' nos níveis 6, 11 e 16. Comece com <strong>E no 1, Q no 2 e W no 3</strong>.</p>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Nível</th>' + [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(function (n) { return '<th>' + n + '</th>'; }).join('') + '</tr></thead><tbody><tr><td>Skill</td>' +
      'E Q W Q Q R Q W Q W R W W E E R E E'.split(' ').map(function (s) { return '<td>' + s + '</td>'; }).join('') + '</tr></tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">O E no 1 é para lutar pelo nível 1 (lentidão + marca) e para se defender de invasão. O Q é maximizado primeiro: é o seu dano e o seu farm, e a recarga cai de 8 para 4 s.</p>' +

    '<h2>Pontos de força (spikes)</h2>' +
    '<div class="grade g3">' +
      spike('Lvl 3', 'E → Q → W: primeira troca completa, com o Eletrocutar.') +
      spike('Lvl 6', 'R: ameaça de kill na lane e de roam (alcance de 2000).') +
      spike('Luden\'s Echo', 'Primeiro item: dano em rajada e limpeza de wave.') +
      spike('2 itens (Luden\'s + Shadowflame)', 'O maior pico: E → Q → R mata qualquer alvo frágil.') +
      spike('Lvl 11 + Zhonya', 'R com menos recarga e defesa contra mergulho.') +
    '</div>' +

    '<h2>Build de itens</h2>' +
    '<div class="card"><span class="rotulo">Ordem padrão (Lolalytics 26.24)</span><ol>' +
      '<li><strong>Luden\'s Echo</strong>: AP, mana e dano extra em área.</li>' +
      '<li><strong>Sorcerer\'s Shoes</strong>: penetração mágica.</li>' +
      '<li><strong>Shadowflame</strong>: mais AP e dano em alvo com pouca vida. Luden\'s + botas + Shadowflame: 54,8% em 14.997 partidas.</li>' +
      '<li><strong>Zhonya\'s Hourglass</strong> (o mais comum) ou <strong>Rabadon\'s Deathcap</strong> (mais dano, quando você está segura).</li>' +
      '<li>O outro dos dois, ou <strong>Void Staff</strong> contra resistência mágica.</li></ol></div>' +
    '<h3 style="margin-top:22px">Itens situacionais</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('Assassino AD ou mergulho (Zed, Talon, Yone, Yasuo)', 'Zhonya\'s Hourglass', 'Fica imune por 2,5 s. Compre cedo se o assassino estiver forte.') +
      linha('Pick e burst mágico (LeBlanc, Syndra, Lux)', 'Banshee\'s Veil', 'Escudo de feitiço que bloqueia uma habilidade.') +
      linha('Muita resistência mágica', 'Void Staff', 'Penetração mágica em %.') +
      linha('Muita cura (Vladimir, Sylas, Aatrox)', 'Morellonomicon', 'Corte de cura.') +
      linha('Você está muito na frente', 'Mejai\'s Soulstealer', 'Fica mais forte a cada abate, mas perde acúmulos ao morrer. Só com vantagem.') +
    '</tbody></table></div>' +
    '<div class="aviso" style="margin-top:14px">Nos dados, a <strong>Mejai\'s</strong> aparece com win rate muito alto. Isso acontece porque ela só é comprada por quem já está ganhando. Não compre se o jogo estiver equilibrado.</div>';

  /* ---------- Combos ---------- */
  C.combos =
    '<span class="rotulo">Mecânica</span><h1>Combos da Vex</h1>' +
    '<p class="lead">A Vex não tem combo difícil de dedo. O difícil é a <strong>ordem</strong>: quem gasta o Doom e quando. Treine cada combo na Ferramenta de Prática até sair sem olhar para o teclado.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    cmb('Troca básica', 1, ['E', 'Q', 'AA'], 'O E deixa lento e marca. O Q acerta fácil o alvo lento e explode a marca. O auto completa o Eletrocutar.', 'Toda vez que o inimigo for pegar um minion.') +
    cmb('Poke longo', 1, ['Q'], 'O Q sozinho de longe. Mire no inimigo parado: last hit, conjurando habilidade ou depois de um dash.', 'Lane contra mago de longe, sem chegar perto.') +
    cmb('Anti-mergulho', 1, ['Doom pronto', 'inimigo pula', 'W', 'Q'], 'Espere o assassino pular em você (ele fica marcado pelo Gloom). Aí a W com o Doom dá medo em volta, o escudo segura o dano e o Q explode a marca.', 'Contra Yasuo, Yone, Akali, Zed, LeBlanc, Sylas, Kassadin. Não use a W antes de ele entrar.') +
    cmb('Medo de longe', 2, ['Doom pronto', 'E', 'Q'], 'Com o Doom carregado no E, quem for atingido foge de você' + c + ', lento. O Q pega quem está fugindo.', 'Para cortar a fuga de um inimigo ou abrir uma luta.') +
    cmb('All-in com R', 2, ['E', 'Q', 'R', 'R', 'W', 'Ignite'], 'E e Q primeiro (lentidão + dano). O R marca, a reativação te leva até ele e a W fecha o dano (e dá medo, se o Doom estiver pronto). Ignite para garantir. Com o Doom pronto, ele sai no E e o alvo foge, lento: o Q acerta fácil, e o R2 vai até ele.', 'Alvo com menos de ~60% de vida' + c + ' e sem Flash.') +
    cmb('Reset do R', 3, ['R', 'R', 'abate', 'R', 'R'], 'Se você participar do abate do alvo marcado em até 8 s, ganha um R de graça. Use para pegar o segundo alvo ou para fugir até um aliado.', 'Teamfight e lutas no rio depois do 6.') +
    '</div>';

  /* ---------- Plano de jogo ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo da Vex</h1>' +
    '<p class="lead">A Vex limpa a wave rápido, pune quem pula nela e tem um R de alcance enorme para ajudar o mapa. O plano é sempre o mesmo: <strong>wave limpa, Doom pronto e R no alvo certo</strong>.</p>' +
    '<h2>Fase de rota (lvl 1–5)</h2>' +
    passo(1, 'Lvl 1: E primeiro', 'O E deixa lento e marca: troque com E → auto quando o inimigo for pegar minion.') +
    passo(2, 'Cuide da mana', 'A Vex fica sem mana se jogar Q em tudo. Farme com Q só quando pegar 2 ou mais minions ou acertar o inimigo junto.') +
    passo(3, 'Doom pronto contra assassino', 'Contra quem pula em você, não gaste o Doom em minion. Ele é a sua defesa: quem vier leva medo.') +
    passo(4, 'Wave empurrada antes do 6', 'Com a wave do lado deles, você pode olhar o mapa e se preparar para o R.') +
    '<h2>Depois do 6</h2>' +
    passo(5, 'R para ajudar o mapa', 'O R tem alcance de 2000 a 3000. Em uma luta no rio ou no bot, ele chega antes de você. Avise o time antes de usar.') +
    passo(6, 'Roam com a wave limpa', 'Limpe a wave com E + Q e vá ao rio. A Vex chega rápido nas lutas de dragão e Arauto.') +
    '<h2>Teamfight</h2>' +
    passo(7, 'Fique atrás e espere o mergulho', 'O seu melhor momento é quando o time deles pula. Quem pula fica marcado: W com o Doom dá medo em vários.') +
    passo(8, 'R no alvo que morre', 'Não dê R no tanque. Dê no carry frágil que o seu time consegue matar. Com o abate, o reset te dá outro R.') +
    passo(9, 'Zhonya na hora certa', 'Use quando estiver no meio deles com pouca vida, ou quando a ult inimiga cair em você.') +
    '<h2>Erros que mais matam a Vex</h2><div class="card"><ul>' +
      '<li>Gastar o Doom em minion contra assassino e levar o all-in sem medo.</li>' +
      '<li>Usar a W antes de o inimigo entrar: o escudo acaba e você fica sem defesa.</li>' +
      '<li>Dar R no meio do time inimigo sem o seu time perto.</li>' +
      '<li>Ficar sem mana na lane jogando Q em tudo.</li>' +
      '<li>Não comprar Zhonya contra time de assassinos e mergulho.</li>' +
    '</ul></div>';

  window.CAMPEOES.vex = {
    id: 'vex', base: 'vex', lane: 'Mid', nome: 'Vex', dd: 'Vex', simb: '闇', sub: 'MID · 26.24', patch: '26.24',
    papel: 'Maga AP · controle',
    desc: 'Medo, escudo e um R que reseta. Pune quem pula nela.',
    mus: window.VEX_MU, raros: [], lvl3: {}, rotuloCedo: 'Antes do 6', rotuloJanela: 'Janela para trocar',
    C: C,
    paginas: [['kit', 'Kit'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo']],
    rodape: 'Vex: patch 26.24 · kit da wiki oficial (última mudança no 26.13) · revisado pelo <strong>revisor pro player</strong> em 17/12/2026 (aprovação 100%).',
    avisoMu: '<strong>Win rate: Lolalytics Emerald+, 26.24.</strong> A Vex tem 54,2% no geral, por isso muitas lanes aparecem verdes. Entre 108 e 2.512 partidas por matchup. Sem o espelho. Cada guia mede o lado do próprio campeão: por isso "Diana vs Vex" e "Vex vs Diana" não somam 100.',
    home: {
      rotulo: 'Guia de matchups · Mid lane · Patch 26.24',
      titulo: 'Jogue de <span>Vex</span> e faça o inimigo se arrepender de pular.',
      lead: 'Kit com os números reais, runas e build do patch, combos, plano de jogo e uma ficha para cada mid inimigo.',
      botao2: ['kit', 'Entender o kit'],
      exemplo: 'Ex.: Yasuo, Syndra, Akali…',
      regra: 'A regra mais importante: guarde o Doom e a W para quando o inimigo pular em você.',
      antes: '<div class="grade g3" style="margin-top:16px">' +
        cartao('Quando ela é forte', '', 'Contra quem usa dash, no lvl 6 (R com reset) e com <strong>2 itens</strong> (Luden\'s + Shadowflame).') +
        cartao('Quando ela é fraca', '', 'Sem mana, sem o Doom e contra magos de longe que não chegam perto (Vel\'Koz, Cassiopeia, Ziggs).') +
        cartao('O que ela faz melhor', '', 'Punir mergulho, limpar wave e finalizar lutas com o R.') +
      '</div>',
      atalhos: [
        ['kit', 'O kit na prática', 'Doom, Gloom, o escudo e o reset do R.'],
        ['runas', 'Runas e build', 'Eletrocutar, Luden\'s → Shadowflame e os situacionais.'],
        ['combos', 'Combos', 'Troca com E → Q, anti-mergulho e o all-in com R.'],
        ['plano', 'Plano de jogo', 'Lane, roam com o R e teamfight.']],
      extra: ''
    }
  };
})();

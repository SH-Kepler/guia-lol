/* Hwei mid: páginas fixas. Fontes: wiki oficial do LoL (kit; última mudança do Hwei no 26.12),
   Lolalytics Emerald+ patch 26.24 (o site mostra "16.24"): 52,6% de win rate. */
window.CAMPEOES = window.CAMPEOES || {};
window.HWEI_MU = window.HWEI_MU || [];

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
    '<span class="rotulo">Fundamentos</span><h1>O kit do Hwei na prática</h1>' +
    '<p class="lead">O Hwei é um mago de <strong>longe</strong> com mana e <strong>9 habilidades básicas</strong>. Você aperta Q, W ou E para escolher um "tema" e depois Q, W ou E de novo para escolher a magia. A <strong>recarga é do tema</strong>: usou QQ, todo o Q (QQ, QW, QE) fica em recarga. Parece difícil, mas na lane você usa 4 ou 5 delas.</p>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Atributos base</span><p style="margin:0">À distância (alcance 550' + c + '), velocidade de movimento <strong>330</strong>, 580 de vida, 21 de armadura e 480 de mana no nível 1. Pouca vida: o Hwei não pode ser pego.</p></div>' +
    '<div class="grade" style="margin-top:16px">' +
    hab('P', 'Signature of the Visionary', 'Cada habilidade que dá dano <strong>marca</strong> o inimigo por 4 s. A próxima habilidade que acertar nele <strong>explode a marca</strong> depois de 0,85 s: 40 a 285 (pelo nível) + 35% do AP de dano mágico em área.',
      'Acerte <strong>duas habilidades seguidas</strong> no mesmo alvo. A explosão tem atraso: ela pega quem está preso ou lento.') +
    hab('Q', 'Tema: Desastre (dano)', '<strong>QQ, Bola de fogo:</strong> projétil (alcance 800) que explode no primeiro inimigo: 50–170 + 80% do AP + 3–7% da vida máxima do alvo.<br><strong>QW, Raio:</strong> cai num ponto de muito longe (1900) depois de <strong>1 s</strong>: 60–160 + 30% do AP; se pegar <strong>um só</strong> alvo ou alguém <strong>preso</strong>, dá até 200–350% a mais pela vida que falta.<br><strong>QE, Fenda de lava:</strong> linha de explosões (1200) que deixa lava com <strong>lentidão de 35%</strong>.<br>Recarga do tema: 10 → 6 s.',
      '<strong>QQ</strong> é o seu poke e farm. <strong>QW</strong> é a finalização: jogue depois de prender (EW ou EQ). <strong>QE</strong> limpa wave e corta a fuga.') +
    hab('W', 'Tema: Serenidade (utilidade)', '<strong>WQ, Correnteza:</strong> caminho de água que dá <strong>30–40% de velocidade</strong> a você e aos aliados e deixa atravessar unidades' + c + '.<br><strong>WW, Poça:</strong> área que dá <strong>escudo</strong> (50–130 + 30% do AP, crescendo enquanto você fica dentro) por 3 s; aliados ganham 85%.<br><strong>WE, Luzes:</strong> os próximos 3 autos ou habilidades dão dano extra e <strong>devolvem mana</strong> (45–65 cada).<br>Recarga do tema: 18 → 16 s.',
      '<strong>WE</strong> na lane para não ficar sem mana. <strong>WW</strong> contra poke e all-in. <strong>WQ</strong> para fugir ou chegar rápido no rio.') +
    hab('E', 'Tema: Tormento (controle)', '<strong>EQ, Rosto:</strong> projétil (1100) que <strong>derruba e dá medo</strong> no primeiro inimigo por 1 a 1,5 s, com lentidão de 70–99%.<br><strong>EW, Olho:</strong> fica num ponto (900) por 3 s e se joga no campeão mais perto: <strong>raiz</strong> de 1,2 a 2 s e revela.<br><strong>EE, Mandíbula:</strong> área (800) que fecha depois de 0,6 s, dá lentidão e <strong>puxa</strong> para o centro.<br>Recarga do tema: 12 → 10 s.',
      '<strong>EQ</strong> é a sua defesa contra quem pula em você e o começo do combo. <strong>EW</strong> protege você (o olho pega quem chegar perto) e prende para o QW.') +
    hab('R', 'Spiraling Despair', 'Projétil (alcance 1340) que gruda no primeiro campeão e cria uma área em volta dele que cresce por 3 s: dano contínuo e <strong>lentidão crescente</strong> (até 12 acúmulos de 10%). No fim, <strong>explode</strong>: 200 / 325 / 450 + 80% do AP em quem estiver dentro. Só pode ser usado <strong>fora de um tema</strong>. Recarga: 120 / 100 / 80 s.',
      'Acerte o R e o alvo quase não anda mais: a hora do QW. Em teamfight, R em quem está no meio do time deles para pegar mais gente na explosão.') +
    '</div>' +

    '<h2>As 9 magias com nome curto</h2>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Teclas</th><th>Nome no guia</th><th>Para quê</th></tr></thead><tbody>' +
      linha(k('QQ'), 'Bola de fogo', 'Poke e farm.') +
      linha(k('QW'), 'Raio', 'Finalizar alvo preso ou sozinho.') +
      linha(k('QE'), 'Lava', 'Wave e lentidão.') +
      linha(k('WQ'), 'Correnteza', 'Velocidade: fugir ou chegar.') +
      linha(k('WW'), 'Poça', 'Escudo.') +
      linha(k('WE'), 'Luzes', 'Mana de volta.') +
      linha(k('EQ'), 'Medo', 'Defesa e começo do combo.') +
      linha(k('EW'), 'Olho', 'Raiz; protege a sua área.') +
      linha(k('EE'), 'Mandíbula', 'Puxa vários (teamfight).') +
    '</tbody></table></div>' +
    '<div class="alerta" style="margin-top:14px"><strong>Escolheu o tema errado?</strong> Aperte <strong>R</strong> para sair dele sem gastar a recarga' + c + '.</div>' +

    '<h2>Hwei, Vex e Zed: o que muda para você</h2>' +
    '<div class="card vs" style="padding:0">' +
      '<div><span class="rotulo">Vex (o mago que você já joga)</span><ul>' +
        '<li>Medo que volta sozinho (passivo).</li><li>Pune quem pula nela.</li><li>Alcance médio.</li></ul></div>' +
      '<div><span class="rotulo">Hwei (o novo)</span><ul>' +
        '<li><strong>Muito alcance</strong>: luta de longe, sem chegar perto.</li><li>O medo é uma habilidade (EQ): <strong>guarde o tema E</strong> contra assassino.</li><li>Sem dash: a fuga é a Correnteza (WQ) e o Flash.</li><li>Dano mágico e controle para o time.</li></ul></div>' +
    '</div>' +
    '<div class="aviso" style="margin-top:14px"><strong>O hábito do Zed que mais vai te atrapalhar:</strong> chegar perto. O Hwei tem pouca vida e nenhum dash. Fique no alcance máximo.</div>';

  /* ---------- Runas e build ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas, feitiços e build</h1>' +
    '<p class="lead">No 26.24 a página mais usada é <strong>Arcane Comet</strong> com Precisão de secundária (52,8% em 39.449 partidas no Emerald+). A build: <strong>Blackfire Torch → Sorcerer\'s Shoes → Shadowflame</strong>.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    pagina('Arcane Comet', 'Padrão', 'Feitiçaria', ['Arcane Comet', 'Manaflow Band', 'Transcendence', 'Scorch'], 'Precisão', ['Legend: Haste', 'Cut Down'],
      'Na maioria das partidas. Todo poke (QQ, QE) solta o cometa. Legend: Haste diminui a recarga dos temas.') +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">Força adaptativa, força adaptativa e vida escalável' + c + '.</p></div>' +

    '<h2>Feitiços e início</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços</span><ul>' +
      '<li><strong>Flash + Teleporte</strong>: o padrão (53.884 partidas, 52,5%). O Hwei escala e não precisa de kill cedo.</li>' +
      '<li><strong>Flash + Ignite</strong>: contra mago sem fuga quando você quer kill no lvl 6' + c + '.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Início</span><ul>' +
      '<li><strong>Doran\'s Ring + 2 poções</strong>: o padrão (58.547 partidas, 52,6%).</li></ul></div>' +
    '</div>' +

    '<h2>Ordem de habilidades</h2>' +
    '<p>' + k('Q') + ' &gt; ' + k('E') + ' &gt; ' + k('W') + ', com ' + k('R') + ' nos níveis 6, 11 e 16. Comece com <strong>Q no 1, E no 2 e W no 3</strong>.</p>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Nível</th>' + [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(function (n) { return '<th>' + n + '</th>'; }).join('') + '</tr></thead><tbody><tr><td>Skill</td>' +
      'Q E W Q Q R Q E Q E R E E W W R W W'.split(' ').map(function (s) { return '<td>' + s + '</td>'; }).join('') + '</tr></tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">O Q é o dano e a recarga cai de 10 para 6 s. O E vem em segundo para ter o medo e o olho mais vezes. A W fica por último: o escudo e a mana já servem no nível 1.</p>' +

    '<h2>Pontos de força (spikes)</h2>' +
    '<div class="grade g3">' +
      spike('Lvl 2', 'EQ → QQ: medo e poke; o passivo explode.') +
      spike('Lvl 6', 'R: o alvo quase não anda; QW finaliza.') +
      spike('Blackfire Torch', 'Primeiro item: dano contínuo em quem você acerta e mais AP por alvo queimando' + c + '.') +
      spike('2 itens (Torch + Shadowflame)', 'O poke vira ameaça de kill de longe.') +
      spike('Lvl 11 + Rabadon/Zhonya', 'O R mais forte e com menos recarga.') +
    '</div>' +

    '<h2>Build de itens</h2>' +
    '<div class="card"><span class="rotulo">Ordem padrão (Lolalytics 26.24)</span><ol>' +
      '<li><strong>Blackfire Torch</strong>: AP, mana e aceleração de habilidade.</li>' +
      '<li><strong>Sorcerer\'s Shoes</strong>: penetração mágica.</li>' +
      '<li><strong>Shadowflame</strong>: mais AP e dano em alvo com pouca vida. Torch + botas + Shadowflame: 54,8% em 11.763 partidas.</li>' +
      '<li><strong>Rabadon\'s Deathcap</strong> (8.003 partidas) ou <strong>Zhonya\'s Hourglass</strong> (7.249).</li>' +
      '<li>O outro dos dois, ou <strong>Cryptbloom</strong> contra resistência mágica.</li></ol></div>' +
    '<h3 style="margin-top:22px">Itens situacionais</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('Assassino ou mergulho (Zed, Katarina, Fizz)', 'Zhonya\'s Hourglass', 'O Hwei não tem dash: o Zhonya é a sua fuga. Compre antes do Shadowflame se o assassino estiver forte.') +
      linha('Pick e burst mágico (LeBlanc, Syndra, Ahri)', 'Banshee\'s Veil', 'Escudo de feitiço que bloqueia uma habilidade.') +
      linha('Muita resistência mágica', 'Cryptbloom ou Void Staff', 'Penetração mágica em %.') +
      linha('Muita cura (Vladimir, Sylas, Swain)', 'Morellonomicon', 'Corte de cura.') +
    '</tbody></table></div>';

  /* ---------- Combos ---------- */
  C.combos =
    '<span class="rotulo">Mecânica</span><h1>Combos do Hwei</h1>' +
    '<p class="lead">O difícil do Hwei não é o dedo, é <strong>escolher a magia certa</strong>. Treine cada combo na Ferramenta de Prática até a sequência sair sem pensar. Regra de ouro: <strong>prenda primeiro, raio depois</strong>.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    cmb('Poke básico', 1, ['QQ'], 'A bola de fogo explode no primeiro inimigo e dá dano por % da vida. Use quando ele for pegar minion.', 'Lane inteira, sempre que o tema Q estiver pronto.') +
    cmb('Medo + raio', 2, ['EQ', 'QW'], 'O medo e a lentidão deixam o alvo quase parado: o raio cai 1 s depois e acerta. Se ele estiver sozinho, o raio dá mais dano. O passivo explode junto.', 'Quando o inimigo chega perto ou fica sem fuga.') +
    cmb('Olho + raio', 2, ['EW', 'QW'], 'Jogue o olho no caminho dele. Quando ele ficar preso, o raio cai no lugar certo.', 'Inimigo parado farmando, ou para proteger você de quem vem.') +
    cmb('All-in com R', 2, ['EQ', 'R', 'QW', 'QQ'], 'Medo, depois o R gruda e a lentidão cresce. O raio e a bola de fogo fecham. O R explode no fim.', 'Do 6 em diante, alvo com pouca vida e sem Flash.') +
    cmb('Defesa contra mergulho', 1, ['inimigo pula', 'EQ', 'WQ'], 'Quando ele pular, medo nele. Depois a correnteza para sair rápido.', 'Contra assassino. Guarde o tema E para isso.') +
    cmb('Teamfight', 3, ['EE', 'R', 'QE', 'QW'], 'A mandíbula puxa vários para o centro. O R no meio, a lava corta a fuga e o raio finaliza quem ficou.', 'Luta de dragão ou Arauto em lugar fechado.') +
    '</div>';

  /* ---------- Plano de jogo ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo do Hwei</h1>' +
    '<p class="lead">O Hwei pokeia de longe, limpa wave rápido e prende para o time. O plano: <strong>ficar longe, acertar o poke e guardar o medo</strong>.</p>' +
    '<h2>Fase de rota (lvl 1–5)</h2>' +
    passo(1, 'Lvl 1: QQ no inimigo, não só no minion', 'A bola de fogo pega o primeiro inimigo: mire no campeão quando ele for pegar farm.') +
    passo(2, 'Cuide da mana', 'Use o WE (luzes) quando a mana baixar: os próximos 3 golpes devolvem mana.') +
    passo(3, 'Guarde o tema E contra assassino', 'Contra quem pula em você, não gaste o E na wave. O EQ é a sua defesa.') +
    passo(4, 'QE na wave', 'A lava limpa a wave e dá lentidão: você empurra e fica livre para olhar o mapa.') +
    '<h2>Depois do 6</h2>' +
    passo(5, 'Ajude o rio de longe', 'O QW cai a 1900 de distância: acerte quem o seu jungler prendeu.') +
    passo(6, 'R no alvo que o time mata', 'O R quase para o alvo. Avise o time antes de usar.') +
    '<h2>Teamfight</h2>' +
    passo(7, 'Fique atrás de todos', 'Você é o mais frágil do time. Pokeie com QQ e QE antes de a luta começar.') +
    passo(8, 'Olho na frente de você', 'O EW protege você: quem pular leva raiz.') +
    passo(9, 'Mandíbula e R quando eles se juntarem', 'EE puxa vários; o R pega mais gente na explosão.') +
    '<h2>Erros que mais matam o Hwei</h2><div class="card"><ul>' +
      '<li>Chegar perto: o Hwei não tem dash.</li>' +
      '<li>Gastar o tema E na wave contra assassino.</li>' +
      '<li>Jogar o QW sem prender antes: ele erra quem está andando.</li>' +
      '<li>Ficar sem mana por não usar o WE.</li>' +
      '<li>Não comprar Zhonya contra assassinos.</li>' +
    '</ul></div>';

  window.CAMPEOES.hwei = {
    id: 'hwei', base: 'hwei', lane: 'Mid', nome: 'Hwei', dd: 'Hwei', simb: '彗', sub: 'MID · 26.24', patch: '26.24',
    papel: 'Mago AP · longo alcance',
    desc: '9 magias, poke de muito longe, medo e raiz. Prende e finaliza.',
    mus: window.HWEI_MU, raros: [], lvl3: {}, rotuloCedo: 'Antes do 6', rotuloJanela: 'Janela para trocar',
    C: C,
    paginas: [['kit', 'Kit'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo']],
    rodape: 'Hwei: patch 26.24 · kit da wiki oficial (última mudança no 26.12) · revisado pelo <strong>revisor pro player</strong> em 17/12/2026 (aprovação 100%).',
    avisoMu: '<strong>Win rate: Lolalytics Emerald+, 26.24.</strong> O Hwei mid tem 52,6% no geral. Entre 111 e 3.319 partidas por matchup; campeões fora do mid com ~100 partidas (Smolder, Nasus, Brand, Gangplank, Cho\'Gath, Garen, Corki, Riven, Nunu, Kog\'Maw) ficaram de fora. Sem o espelho. Cada guia mede o lado do próprio campeão: por isso "Hwei vs Vex" e "Vex vs Hwei" não somam 100.',
    home: {
      rotulo: 'Guia de matchups · Mid lane · Patch 26.24',
      titulo: 'Jogue de <span>Hwei</span>: prenda primeiro, raio depois.',
      lead: 'Kit com os números reais, as 9 magias com nome curto, runas e build do patch, combos, plano de jogo e uma ficha para cada mid inimigo.',
      botao2: ['kit', 'Entender o kit'],
      exemplo: 'Ex.: Zed, Syndra, Katarina…',
      regra: 'A regra mais importante: guarde o tema E (o medo) para quando o assassino chegar.',
      antes: '<div class="grade g3" style="margin-top:16px">' +
        cartao('Quando ele é forte', '', 'De longe, contra quem não tem como chegar nele, no <strong>lvl 6</strong> (R) e com <strong>2 itens</strong>.') +
        cartao('Quando ele é fraco', '', 'Perto: contra assassinos que pulam (Katarina, Fizz) e magos de mais alcance (Xerath, Vel\'Koz).') +
        cartao('O que ele faz melhor', '', 'Poke de longe, prender para o time e finalizar com o raio.') +
      '</div>',
      atalhos: [
        ['kit', 'O kit na prática', 'As 9 magias com nome curto e quando usar cada uma.'],
        ['runas', 'Runas e build', 'Arcane Comet, Blackfire Torch → Shadowflame.'],
        ['combos', 'Combos', 'Medo + raio, olho + raio e a teamfight.'],
        ['plano', 'Plano de jogo', 'Lane, rio e teamfight.']],
      extra: ''
    }
  };
})();

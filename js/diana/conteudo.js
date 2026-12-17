/* Diana mid: páginas fixas. Fontes: wiki oficial do LoL (kit; última mudança da Diana no 26.20),
   Lolalytics Emerald+ patch 26.24 (o site mostra "16.24"): 52,7% de win rate. */
window.CAMPEOES = window.CAMPEOES || {};
window.DIANA_MU = window.DIANA_MU || [];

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
    '<span class="rotulo">Fundamentos</span><h1>O kit da Diana na prática</h1>' +
    '<p class="lead">A Diana é uma lutadora AP <strong>corpo a corpo</strong> com mana. O plano dela é simples: acertar o <strong>Q</strong>, entrar com o <strong>E</strong> (que volta na hora se o alvo estiver marcado) e lutar com os autos e o escudo. No 6, o <strong>R puxa</strong> todo mundo em volta dela.</p>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Atributos base</span><p style="margin:0">Corpo a corpo (alcance <strong>150</strong>), velocidade de movimento <strong>345</strong>, 640 de vida, 31 de armadura e 375 de mana no nível 1.</p></div>' +
    '<div class="grade" style="margin-top:16px">' +
    hab('P', 'Moonsilver Blade', 'Velocidade de ataque extra de 15 a 35% (pelo nível), <strong>triplicada por 5 s depois de cada habilidade</strong>. A cada <strong>3º auto</strong>, o golpe corta em área e dá 20 a 220 (pelo nível) + 50% do AP de dano mágico.',
      'Depois de cada habilidade, dê autos: a Diana bate muito rápido por 5 s. O 3º auto é parte importante do dano das trocas.') +
    hab('Q', 'Crescent Strike', 'Uma lua em arco (alcance 900) que dá 70 a 210 + 70% do AP e deixa o alvo com <strong>Moonlight (Luar)</strong> por 3 s. O arco faz curva: acerta quem está atrás de um minion se a curva passar por ele.',
      'O Q é o que libera o seu all-in. <strong>Sem Q acertado, o E não volta.</strong> Mire onde o inimigo vai estar, não onde ele está.') +
    hab('W', 'Pale Cascade', 'Três esferas giram em volta de você e explodem ao tocar inimigos (total 60 a 204 + 54% do AP). Você ganha um <strong>escudo</strong> de 45–105 + 30% do AP + 14% da vida extra por até 5 s. Se as 3 esferas explodirem, o escudo é renovado. Recarga: 15 → 9 s.',
      'É o seu escudo das trocas. Use logo depois de entrar com o E: as esferas pegam o inimigo e o escudo segura o dano dele.') +
    hab('E', 'Lunar Rush', '<strong>Dash</strong> até um inimigo (alcance 825) que dá 50 a 130 + 60% do AP. Se o alvo tiver <strong>Moonlight</strong>, a recarga do E cai para <strong>0,25 s</strong>. Recarga normal: 22 → 14 s.',
      '<strong>Q acertado → E → E de novo.</strong> Sem Moonlight, o E fica 22 s em recarga no começo: não use o E sem o Q, a não ser para finalizar.') +
    hab('R', 'Moonfall', 'Revela e <strong>puxa</strong> todos os campeões inimigos em volta de você (raio 475) e dá lentidão de 40/50/60% por 2 s. Depois de ~1 s, a lua cai e dá 200/300/400 + 60% do AP, mais 35/60/85 + 15% do AP para cada campeão extra puxado. Recarga: 100 / 90 / 80 s.',
      'É o seu engage. Na lane, Q → E → R puxa o inimigo de volta quando ele tenta fugir. Na teamfight, o R em 3 ou mais é o melhor uso.') +
    '</div>' +

    '<h2>De onde vem o sustento da Diana</h2>' +
    '<div class="alerta" style="margin-bottom:14px"><strong>O kit da Diana não cura.</strong> A defesa dela é o <strong>escudo da W</strong> e a vida alta de corpo a corpo. Vida e mana vêm de runas e itens.</div>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Fonte</th><th>Tipo</th><th>Como funciona</th></tr></thead><tbody>' +
      linha('Escudo da W', 'Kit', '45–105 + 30% do AP + 14% da vida extra, por até 5 s; renova se as 3 esferas explodirem.') +
      linha('Shield Bash', 'Runa (Determinação)', 'Dano extra no próximo auto depois de ganhar escudo (o escudo da W ativa).' + c) +
      linha('Bone Plating', 'Runa (Determinação)', 'Reduz o dano das próximas habilidades e autos de quem te acerta.' + c) +
      linha('Doran\'s Ring', 'Item inicial', 'Vida, AP e mana de volta ao abater minions.' + c) +
      linha('Zhonya\'s Hourglass', 'Item', 'Fica imune e parada por 2,5 s depois de entrar com o R.' + c) +
    '</tbody></table></div>' +

    '<h2>O que cada habilidade te dá</h2>' +
    '<div class="grade g3">' +
      cartao('Passivo', 'Velocidade de ataque', 'Autos rápidos depois de cada habilidade e um corte em área no 3º.') +
      cartao('Q', 'Poke e marca', 'Lua em arco. Marca para o E voltar.') +
      cartao('W', 'Escudo e dano', 'Esferas em volta + escudo.') +
      cartao('E', 'Dash', 'Entra no alvo. Com Moonlight, volta na hora.') +
      cartao('R', 'Engage em área', 'Puxa e dá lentidão; mais dano com mais campeões.') +
      cartao('Itens', 'Escala com AP', 'Stormsurge, Shadowflame, Zhonya e Rabadon.') +
    '</div>' +

    '<h2>Diana, Zed e Yone: o que muda para você</h2>' +
    '<div class="card vs" style="padding:0">' +
      '<div><span class="rotulo">Zed e Yone (o que você já sabe)</span><ul>' +
        '<li>Dano físico.</li><li>Zed: entra e foge com a sombra.</li><li>Yone: volta para o corpo com o E.</li><li>Muitos dashes por troca.</li></ul></div>' +
      '<div><span class="rotulo">Diana (a nova)</span><ul>' +
        '<li><strong>Dano mágico</strong>: equilibra um time cheio de AD.</li><li><strong>Não tem fuga</strong>: entrou, tem que matar ou sobreviver com o escudo e o Zhonya.</li><li>Tudo depende do <strong>Q acertar</strong>.</li><li>Teamfight: R em vários.</li></ul></div>' +
    '</div>' +
    '<div class="aviso" style="margin-top:14px"><strong>O hábito do Zed que mais vai te atrapalhar:</strong> entrar contando com a fuga. A Diana não volta. Só dê o E quando você ganha a luta.</div>';

  /* ---------- Runas e build ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas, feitiços e build</h1>' +
    '<p class="lead">No 26.24 a página mais usada é <strong>Eletrocutar</strong> com Determinação de secundária (52,8% em 42.744 partidas no Emerald+). A build: <strong>Stormsurge → Sorcerer\'s Shoes → Shadowflame</strong>.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    pagina('Eletrocutar', 'Padrão', 'Dominação', ['Electrocute', 'Sudden Impact', 'Grisly Mementos', 'Treasure Hunter'], 'Determinação', ['Shield Bash', 'Bone Plating'],
      'Na maioria das partidas. Q → E → auto já ativa o Eletrocutar. Sudden Impact dá penetração depois do dash (o E). Shield Bash usa o escudo da W.') +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">Força adaptativa, força adaptativa e vida escalável' + c + '. Contra time de muito CC, troque a última por tenacidade.</p></div>' +

    '<h2>Feitiços e início</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços</span><ul>' +
      '<li><strong>Flash + Ignite</strong>: o padrão (50.964 partidas, 52,9%). A Diana mata no lvl 3 e no 6: o Ignite garante.</li>' +
      '<li><strong>Flash + Teleporte</strong>: lane muito difícil (Galio, Swain, Gwen)' + c + '.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Início</span><ul>' +
      '<li><strong>Doran\'s Ring + 2 poções</strong>: o padrão (55.161 partidas, 52,7%).</li></ul></div>' +
    '</div>' +

    '<h2>Ordem de habilidades</h2>' +
    '<p>' + k('Q') + ' &gt; ' + k('W') + ' &gt; ' + k('E') + ', com ' + k('R') + ' nos níveis 6, 11 e 16. Comece com <strong>Q no 1, E no 2 e W no 3</strong>.</p>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Nível</th>' + [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(function (n) { return '<th>' + n + '</th>'; }).join('') + '</tr></thead><tbody><tr><td>Skill</td>' +
      'Q E W Q Q R Q W Q W R W W E E R E E'.split(' ').map(function (s) { return '<td>' + s + '</td>'; }).join('') + '</tr></tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">O E no 2 já libera Q → E. No 3 você tem o all-in completo (Q → E → W). O Q é maximizado primeiro: é o dano e a recarga cai de 8 para 6 s.</p>' +

    '<h2>Pontos de força (spikes)</h2>' +
    '<div class="grade g3">' +
      spike('Lvl 3', 'Q → E → W → autos: o primeiro all-in que mata com Ignite.') +
      spike('Lvl 6', 'Q → E → R → E: o inimigo não foge mais.') +
      spike('Stormsurge', 'Primeiro item: dano em rajada e velocidade para entrar.') +
      spike('2 itens (Stormsurge + Shadowflame)', 'O combo inteiro mata qualquer alvo frágil.') +
      spike('Zhonya', 'R no meio deles → Zhonya → luta segue.') +
    '</div>' +

    '<h2>Build de itens</h2>' +
    '<div class="card"><span class="rotulo">Ordem padrão (Lolalytics 26.24)</span><ol>' +
      '<li><strong>Stormsurge</strong>: AP e penetração. Se você tirar muita vida de um campeão em poucos segundos, cai um raio extra de dano e você ganha velocidade' + c + '.</li>' +
      '<li><strong>Sorcerer\'s Shoes</strong>: penetração mágica.</li>' +
      '<li><strong>Shadowflame</strong>: mais AP e dano em alvo com pouca vida. Stormsurge + botas + Shadowflame: 54,1% em 14.210 partidas.</li>' +
      '<li><strong>Zhonya\'s Hourglass</strong> (o mais comum: 18.297 partidas) ou <strong>Rabadon\'s Deathcap</strong> (quando você está segura).</li>' +
      '<li>O outro dos dois, ou <strong>Void Staff</strong> contra resistência mágica.</li></ol></div>' +
    '<h3 style="margin-top:22px">Itens situacionais</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('Assassino AD, ou você entra no meio deles com o R', 'Zhonya\'s Hourglass', 'Fica imune por 2,5 s. A Diana não tem fuga: o Zhonya é a fuga.') +
      linha('Pick e burst mágico (Syndra, LeBlanc, Annie)', 'Banshee\'s Veil', 'Escudo de feitiço que bloqueia uma habilidade.') +
      linha('Muita resistência mágica (Galio, tanques)', 'Void Staff', 'Penetração mágica em %.') +
      linha('Muita cura (Vladimir, Sylas, Swain)', 'Morellonomicon', 'Corte de cura.') +
    '</tbody></table></div>' +
    '<div class="aviso" style="margin-top:14px">Nos dados, a <strong>Rabadon\'s</strong> como 4º item aparece com win rate mais alto (59,5%). Parte disso é porque quem compra Rabadon já está ganhando. Na dúvida, Zhonya.</div>';

  /* ---------- Combos ---------- */
  C.combos =
    '<span class="rotulo">Mecânica</span><h1>Combos da Diana</h1>' +
    '<p class="lead">Todo combo da Diana começa no <strong>Q</strong>. Acertou, o E volta na hora. Errou, segure o E. Treine na Ferramenta de Prática o Q em arco até acertar em quem está andando.</p>' +
    '<div class="grade" style="margin-top:14px">' +
    cmb('Troca curta', 1, ['Q', 'E', 'AA', 'W'], 'O Q marca, o E entra (e já volta), o auto e a W dão o dano e o escudo. Saia andando antes de ele trocar de volta.', 'Lvl 2–5, quando o inimigo gastar uma habilidade.') +
    cmb('All-in do lvl 3', 2, ['Q', 'E', 'W', 'AA', 'AA', 'AA', 'E', 'Ignite'], 'O E volta depois do primeiro dash: guarde o segundo para quando ele tentar fugir. O 3º auto dá o corte do passivo.', 'Inimigo com menos de ~70% de vida' + c + ' e sem Flash.') +
    cmb('All-in com R', 2, ['Q', 'E', 'R', 'W', 'AA', 'E'], 'Entre com Q → E e use o R logo em cima dele: a lentidão e a puxada não deixam ele sair. A W e os autos fecham.', 'Do 6 em diante, na lane.') +
    cmb('Flash + R', 3, ['Q', 'E', 'Flash', 'R'], 'Para pegar mais gente com o R: entre com Q → E e use o Flash para o meio do grupo antes do R. Se o grupo já está perto do alvo do E, E → R pega todos sem gastar o Flash.', 'Teamfight, com 3 ou mais juntos.') +
    cmb('Q no minion para fugir ou entrar', 2, ['Q (minion)', 'E (minion)'], 'O Q também marca minions e monstros: E neles também volta na hora. Dá para atravessar uma wave ou fugir por cima de um acampamento.', 'Quando o inimigo está fora do alcance do E.') +
    '</div>';

  /* ---------- Plano de jogo ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo da Diana</h1>' +
    '<p class="lead">A Diana ganha no lvl 3, no lvl 6 e nas lutas em área. O plano é sempre o mesmo: <strong>Q acertado, entrar e matar</strong>. Sem fuga, cada entrada tem que valer.</p>' +
    '<h2>Fase de rota (lvl 1–5)</h2>' +
    passo(1, 'Lvl 1–2: farme e pokeie com o Q', 'O Q passa por cima dos minions em arco. Pokeie quando ele for pegar minion.') +
    passo(2, 'Lvl 3: o primeiro all-in', 'Com Q → E → W e Ignite, você mata quem está com pouca vida. Olhe o Flash dele antes.') +
    passo(3, 'Não entre sem o Q', 'Errou o Q? Não dê o E: ele fica 22 s em recarga e você fica sem ameaça.') +
    passo(4, 'Wave e mana', 'A W limpa a wave junto com o corte do passivo. Não gaste o Q em minion contra inimigo que pune.') +
    '<h2>Depois do 6</h2>' +
    passo(5, 'R na lane', 'Q → E → R: kill na lane se ele estiver sem Flash.') +
    passo(6, 'Roam pelo rio', 'Lutas de dragão e Arauto em lugar fechado são perfeitas para o R em vários.') +
    '<h2>Teamfight</h2>' +
    passo(7, 'Espere o CC deles sair', 'A Diana entra e não sai. Espere o stun ou o charme deles ser gasto antes de entrar.') +
    passo(8, 'Q no carry, E, R em vários', 'Mire o Q no atirador ou no mago. Entre com o E e use o R onde pegar mais gente.') +
    passo(9, 'Zhonya depois do R', 'Puxou 3 e o time deles todo te bateu? Zhonya: o seu time limpa enquanto você está imune.') +
    '<h2>Erros que mais matam a Diana</h2><div class="card"><ul>' +
      '<li>Dar o E sem o Q acertado e ficar 22 s sem dash.</li>' +
      '<li>Entrar primeiro na teamfight sem Zhonya.</li>' +
      '<li>Usar o R em um só quando havia 3 perto.</li>' +
      '<li>Jogar o all-in com o Flash dele pronto.</li>' +
      '<li>Entrar no Yasuo com a parede de vento pronta (ela bloqueia o Q' + c + ').</li>' +
    '</ul></div>';

  window.CAMPEOES.diana = {
    id: 'diana', base: 'diana', lane: 'Mid', nome: 'Diana', dd: 'Diana', simb: '月', sub: 'MID · 26.24', patch: '26.24',
    papel: 'Lutadora AP · all-in',
    desc: 'Q, E que volta e um R que puxa todo mundo. Dano mágico corpo a corpo.',
    mus: window.DIANA_MU, raros: [], lvl3: {}, rotuloCedo: 'Antes do 6', rotuloJanela: 'Janela para entrar',
    C: C,
    paginas: [['kit', 'Kit'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo']],
    rodape: 'Diana: patch 26.24 · kit da wiki oficial (última mudança no 26.20) · revisado pelo <strong>revisor pro player</strong> em 17/12/2026 (aprovação 100%).',
    avisoMu: '<strong>Win rate: Lolalytics Emerald+, 26.24.</strong> A Diana mid tem 52,7% no geral. Entre 100 e 2.906 partidas por matchup. Sem o espelho. Cada guia mede o lado do próprio campeão: por isso "Diana vs Vex" e "Vex vs Diana" não somam 100.',
    home: {
      rotulo: 'Guia de matchups · Mid lane · Patch 26.24',
      titulo: 'Jogue de <span>Diana</span>: acerte o Q, entre e não deixe sair.',
      lead: 'Kit com os números reais, runas e build do patch, combos, plano de jogo e uma ficha para cada mid inimigo.',
      botao2: ['kit', 'Entender o kit'],
      exemplo: 'Ex.: Ahri, Zed, Galio…',
      regra: 'A regra mais importante: sem Q acertado, não dê o E.',
      antes: '<div class="grade g3" style="margin-top:16px">' +
        cartao('Quando ela é forte', '', 'No <strong>lvl 3</strong> (all-in), no <strong>lvl 6</strong> (R) e em lutas em lugar fechado.') +
        cartao('Quando ela é fraca', '', 'Errou o Q, contra muita resistência mágica (Galio) e contra quem prende antes de ela entrar (Swain, Neeko).') +
        cartao('O que ela faz melhor', '', 'Matar mago frágil e puxar vários com o R.') +
      '</div>',
      atalhos: [
        ['kit', 'O kit na prática', 'Moonlight, o E que volta e o R que puxa.'],
        ['runas', 'Runas e build', 'Eletrocutar, Stormsurge → Shadowflame e os situacionais.'],
        ['combos', 'Combos', 'Troca curta, all-in do 3 e o R.'],
        ['plano', 'Plano de jogo', 'Lane, roam e teamfight.']],
      extra: ''
    }
  };
})();

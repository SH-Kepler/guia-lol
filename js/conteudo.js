/* Páginas fixas do guia. Corrigidas a partir de revisao/revisao_guia_original.md */
window.CONTEUDO = {};

(function (C) {
  function k(t) { return '<span class="tecla">' + t + '</span>'; }
  function seq(arr) { return '<div class="combo-linha">' + arr.map(k).join('<span class="seta">→</span>') + '</div>'; }
  var c = '<span class="conf" title="Confirme no cliente">*</span>';

  /* ---------- Cores (usado na home) ---------- */
  C.cores =
    '<div class="grade g2">' +
    '<div><p>As cores vêm do <strong>win rate do Zed contra cada mid</strong> no patch 26.23 (Lolalytics, Emerald+, mid contra mid). A média do Zed fica <strong>entre 49% e 51%</strong>, dependendo do site.</p>' +
    '<p>O win rate mede a <strong>partida inteira</strong>, não só a lane. Contra o Galio, por exemplo, você ganha a lane em ouro, mas não consegue matar.</p>' +
    '<p><strong>Atenção às amostras.</strong> Com menos de ~1.000 partidas, uma diferença de 3 pontos pode ser só ruído. Fichas com menos de 400 partidas mostram o selo <span class="selo amarelo">Amostra pequena</span>. Quando outros sites discordam muito, a ficha avisa e o revisor pode ajustar a cor.</p></div>' +
    '<div class="tabela-wrap"><table><thead><tr><th>Cor</th><th>Win rate do Zed</th><th>Plano</th></tr></thead><tbody>' +
    '<tr><td><span class="selo d1">Muito fácil</span></td><td>54,5% ou mais</td><td>Jogue para matar e encerrar cedo.</td></tr>' +
    '<tr><td><span class="selo d2">Fácil</span></td><td>52,5% até 54,4%</td><td>Você é favorito: pressione.</td></tr>' +
    '<tr><td><span class="selo d3">Equilibrada</span></td><td>50% até 52,4%</td><td>Decidida por quem errar menos.</td></tr>' +
    '<tr><td><span class="selo d4">Difícil</span></td><td>47,5% até 49,9%</td><td>Jogue seguro e para o mapa.</td></tr>' +
    '<tr><td><span class="selo d5">Muito difícil</span></td><td>Abaixo de 47,5%</td><td>Sobreviva, escale e roame.</td></tr>' +
    '</tbody></table></div></div>';

  /* ---------- Kit ---------- */
  C.kit =
    '<span class="rotulo">Fundamentos</span><h1>O kit do Zed na prática</h1>' +
    '<p class="lead">O Zed usa <strong>energia</strong>, não mana: uma barra de 200 que regenera rápido. O ritmo da lane é gastar energia em trocas curtas e voltar antes do inimigo responder.</p>' +
    '<div class="grade" style="margin-top:20px">' +
    hab('P', 'Desprezo pelos Fracos', 'Autoataque em alvo abaixo de 50% de vida causa dano extra de <strong>5% / 7,5% / 10% da vida máxima</strong> (níveis 1 / 7 / 17). É <strong>dano mágico</strong> e tem recarga por alvo (~10 s' + c + '). Funciona em monstros.',
      'Antes do all-in, abaixe o inimigo para menos da metade com Q/E. O auto logo depois do R é onde o passivo entra. Contra quem tem resistência mágica (Kassadin, Galio), ele rende menos.') +
    hab('Q', 'Shuriken Navalha', 'Seu dano principal, seu farm e seu poke. Sai de você e de cada sombra. O 2º e o 3º shuriken no mesmo alvo causam <strong>dano reduzido</strong>, e o shuriken perde dano depois de atravessar o primeiro alvo.',
      'Maximize primeiro. Mire por um caminho limpo: minions, cães da Naafiri e outros alvos na frente "comem" o dano.') +
    hab('W', 'Sombra Viva', 'Manda uma sombra que copia o seu Q e o seu E. Ativar de novo (W2) troca de lugar com ela. Se você e a sombra acertarem o mesmo alvo com a mesma habilidade, você <strong>recupera energia</strong> (uma vez por cast). A sombra dura ~5 s' + c + ': a W2 só funciona enquanto ela existe. Recarga: 20 / 19 / 18 / 17 / 16 s.',
      '<strong>A regra mais importante: a W é a sua fuga.</strong> Sem W, você não troca contra quase ninguém.') +
    hab('E', 'Corte Sombrio', 'Dano em área ao seu redor e ao redor das sombras. O E <strong>da sombra</strong> aplica lentidão sozinho. Cada campeão acertado pelo <strong>seu</strong> E reduz em <strong>3 s</strong> a recarga atual da W.',
      'Acerta inimigos invisíveis na área: Akali na névoa, Talon no R, Twitch, Akshan e Qiyana camuflados. Também passa pela parede de vento do Yasuo e pela W da Mel, porque não é projétil.') +
    hab('R', 'Marca da Morte', 'Você fica <strong>intocável</strong>, vai para trás do alvo e deixa uma sombra onde estava. Depois de 3 s, a marca estoura e causa parte do dano que você fez nesse tempo. Ativar de novo (R2) troca com a sombra do R, que fica ~6–7,5 s' + c + '. Recarga de referência: 120 / 100 / 80 s' + c + '.',
      'O dash do R deixa você intocável e pode desviar de habilidades em voo (carta do TF, charme da Ahri, R2 da Akali), mas o tempo é curtíssimo. <strong>Possível, mas difícil: não conte com isso como plano.</strong> O R só pode ser usado em <strong>campeão inimigo</strong>, nunca em minion.') +
    '</div>' +
    '<h2>Custos e recargas de referência</h2>' +
    '<div class="aviso" style="margin-bottom:12px">Valores aproximados: confirme no cliente ou na Ferramenta de Prática antes de decorar.</div>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Habilidade</th><th>Energia</th><th>Recarga</th><th>Observação</th></tr></thead><tbody>' +
    '<tr><td>' + k('Q') + '</td><td>75 → 55' + c + '</td><td>6 s</td><td>Mais de 2 Qs seguidos no lvl 1 e você fica sem energia para a troca do lvl 2.</td></tr>' +
    '<tr><td>' + k('W') + '</td><td>40 → 20' + c + '</td><td>20 → 16 s</td><td>Seu E em campeão reduz a W em 3 s.</td></tr>' +
    '<tr><td>' + k('E') + '</td><td>50' + c + '</td><td>5 → 3 s</td><td>Lentidão só pelo E da sombra.</td></tr>' +
    '<tr><td>' + k('R') + '</td><td>—</td><td>120 / 100 / 80 s' + c + '</td><td>Marca estoura em 3 s.</td></tr>' +
    '</tbody></table></div>' +
    '<p style="margin-top:12px;color:var(--txt-2)">W + E + Q no começo do jogo custam ~165 dos 200 de energia. Por isso: <strong>não entre no all-in com metade da barra.</strong></p>' +
    '<h2>Quatro regras de energia e sombra</h2>' +
    '<div class="grade g2">' +
    regra('1', 'Não use W para farmar em lane perigosa.', 'Quem tem a W disponível ganha a próxima troca.') +
    regra('2', 'Conte a W do inimigo.', 'Gastou a fuga dele? Entre. Gastou a sua? Recue até ela voltar.') +
    regra('3', 'Guarde energia para o combo.', 'W, E e Q seguidos gastam quase a barra toda.') +
    regra('4', 'Antes do R, saiba para onde vai fugir.', 'W pré-posicionada ou sombra do R: decida antes de apertar.') +
    '</div>';

  function hab(t, nome, desc, pratica) {
    return '<div class="card hab"><div class="hab-k">' + t + '</div><div><h3>' + nome + '</h3><p>' + desc + '</p><div class="pratica"><strong>Na prática:</strong> ' + pratica + '</div></div></div>';
  }
  function regra(n, t, s) {
    return '<div class="card"><span class="rotulo">Regra ' + n + '</span><h3>' + t + '</h3><p style="color:var(--txt-2);margin:0">' + s + '</p></div>';
  }

  /* ---------- Runas e build ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas, feitiços e build</h1>' +
    '<p class="lead">No 26.23, o <strong>First Strike (Primeiro Ataque)</strong> é a página mais usada e com melhor resultado no Emerald+. O Eletrocutar é a página de kill contra alvos frágeis.</p>' +
    '<div class="grade g2" style="margin-top:18px">' +
    pagina('First Strike', 'Padrão', 'Inspiração', ['First Strike', 'Magical Footwear ou Cash Back', 'Triple Tonic', 'Jack of All Trades'], 'Precisão', ['Legend: Haste', 'Cut Down (ou Absorb Life contra poke: Xerath, Hwei)'],
      'Na maioria das partidas: lanes equilibradas ou difíceis, inimigos que você não mata cedo, jogos em que você quer escalar. Dá ouro extra.') +
    pagina('Eletrocutar', 'Kill em lane', 'Dominação', ['Electrocute', 'Taste of Blood ou Sudden Impact', 'Grisly Mementos', 'Ultimate Hunter'], 'Precisão', ['Absorb Life ou Triumph', 'Legend: Haste'],
      'Inimigo frágil, sem fuga, que você consegue acertar no lvl 3 e no 6: Veigar, Brand, Ziggs, Vel\'Koz, Lux. W → E → Q já ativa o Eletrocutar sozinho, sem precisar de auto.') +
    '</div>' +
    '<div class="alerta" style="margin-top:14px"><strong>Conquistador não é recomendado no Zed.</strong> Ele só funciona em luta longa, e contra lutadores (Irelia, Riven, Yasuo) o seu plano é justamente trocar curto. Use First Strike ou Eletrocutar com Doran\'s Helm e Plated Steelcaps.</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">Linhas 1 e 2: Força Adaptativa. Linha 3: vida escalável. Troque por <strong>tenacidade</strong> contra times com muito CC (Lissandra, Annie, Malzahar + jungler de CC) ou por <strong>vida fixa</strong> contra AD de autoataque.</p></div>' +
    '<div class="aviso" style="margin-top:14px">Não troque a runa só porque a ficha mandou: olhe também o jungler inimigo. Se ele for de muito CC, a tenacidade vale mais.</div>' +

    '<h2>Feitiços e início</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços</span><ul>' +
      '<li><strong>Flash + Ignite</strong>: padrão em quase 9 de cada 10 partidas. O Ignite transforma o seu R em kill.</li>' +
      '<li><strong>Flash + Teleporte</strong>: lanes muito difíceis (Xerath, Malphite, Pantheon, Irelia). Com TP o plano muda: escalar, fazer split push e usar o TP para o bot.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Itens iniciais</span><ul>' +
      '<li><strong>Doran\'s Blade + Poção</strong>: padrão. Bom para trocar e para o lvl 3.</li>' +
      '<li><strong>Doran\'s Helm</strong> (450 de ouro: vida, armadura e resistência mágica): contra lutadores corpo a corpo que vão te bater muito (Irelia, Riven, Pantheon, Yone).</li>' +
      '<li><strong>Long Sword + 3 Poções</strong>: só em lane de poke muito pesada (Xerath, Hwei).</li></ul></div>' +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Primeiro back</span><ul>' +
      '<li><strong>Ideal:</strong> 1.337 de ouro para a <strong>Brutalizer</strong> (componente da Voltaic) + Control Ward, por volta de 3:15–3:45 se a lane deixar.</li>' +
      '<li><strong>Menos ouro:</strong> Pickaxe (~875) ou Long Sword + botas. <strong>Não</strong> compre Serrated Dirk: ele não entra na Voltaic.</li>' +
      '<li>Volte com a wave empurrada e, de preferência, batendo na torre inimiga: assim você não perde farm nem placa.</li></ul></div>' +

    '<h2>Ordem de habilidades</h2>' +
    '<p>' + k('Q') + ' &gt; ' + k('E') + ' &gt; ' + k('W') + ', com ' + k('R') + ' nos níveis 6, 11 e 16.</p>' +
    '<div class="card tabela-wrap"><table class="niveis-tab"><thead><tr><th>Nível</th>' +
      [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(function (n) { return '<th>' + n + '</th>'; }).join('') +
      '</tr></thead><tbody><tr><td><b>Skill</b></td>' +
      'Q W E Q Q R Q E Q E R E E W W R W W'.split(' ').map(function (s) { return '<td class="' + (s === 'R' ? 'r' : s === 'Q' ? 'q' : '') + '">' + s + '</td>'; }).join('') +
      '</tr></tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">A W fica por último porque o nível dela reduz recarga e custo, mas não aumenta o dano. O E em segundo dá mais dano e, acertando campeões, já reduz a recarga da W. <em>Avançado:</em> contra corpo a corpo, alguns jogadores pegam E no lvl 2 para limpar a wave mais rápido e chegar no lvl 2 primeiro.</p>' +

    '<h2>Pontos de força</h2>' +
    '<div class="grade g3">' +
      spike('Lvl 2', 'W disponível: primeira troca W → Q.') +
      spike('Lvl 3', 'W → E → Q completo: primeira ameaça de kill com Ignite em alvo frágil.') +
      spike('Lvl 6', 'R. Perigoso para mago que tomou poke, mas só é kill se o alvo já estiver baixo.') +
      spike('1º item (Voltaic)', 'Em muitas lanes, é o <strong>maior pico</strong> do Zed, maior que o lvl 6: muda a sua capacidade de matar em uma rotação.') +
      spike('Lvl 11 + 2 itens', 'R com menos recarga: você começa a fazer pick em todo o mapa.') +
    '</div>' +

    '<h2>Build de itens</h2>' +
    '<p>A estrutura é sempre a mesma: <strong>Voltaic primeiro, botas</strong>, e depois o que o jogo pede: mais R (Axiom Arc), mais torre (Bastionbreaker) ou mais penetração (Lord Dominik\'s).</p>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Ordem padrão</span><ol style="padding-left:1.2em;margin:0">' +
      '<li><strong>Voltaic Cyclosword</strong>: 55 de dano de ataque, letalidade e aceleração de habilidade. O ataque energizado dispara com suas habilidades e causa dano de % da vida atual (8% em corpo a corpo desde o 26.23). Unanimidade em todos os sites.</li>' +
      '<li><strong>Ionian Boots of Lucidity</strong>: padrão. Plated Steelcaps contra AD de autoataque (Irelia, Riven, Yasuo, Akshan). Mercury\'s contra muito CC mágico.</li>' +
      '<li><strong>Axiom Arc</strong> (mais R, para teamfight e pick) ou <strong>Bastionbreaker</strong> (torres e objetivos, para split push). O Bastionbreaker é o 2º item mais comum no 26.23.</li>' +
      '<li><strong>Lord Dominik\'s Regards</strong> contra tanques e muita vida, ou <strong>Edge of Night</strong> se tiver um CC que te mata.</li>' +
      '<li>Situacional: veja a tabela.</li></ol></div>' +
    '<div class="card"><span class="rotulo">Botas em 2026: Missão de Rota</span>' +
      '<p>No mid, completar a <strong>Missão de Rota</strong> transforma as suas botas em uma versão Tier 3 de graça.</p><ul>' +
      '<li>Ionian Boots → <strong>Crimson Lucidity</strong>: aceleração de habilidade, aceleração de feitiço de invocador e velocidade ao causar dano.</li>' +
      '<li>Plated Steelcaps → <strong>Armored Advance</strong>: escudo contra dano físico.</li></ul>' +
      '<p style="color:var(--txt-3);font-size:13px;margin:8px 0 0">Nomes e valores podem mudar por patch: confira na loja do jogo.</p></div>' +
    '</div>' +
    '<h3 style="margin-top:22px">Itens situacionais</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('CC de ponto e clique ou que te mata', 'Edge of Night', 'Escudo de feitiço que bloqueia uma habilidade: R da Lissandra/Malzahar, E da Zoe, stun da Annie, R do Malphite. Só volta depois de ~40 s' + c + ' sem levar dano de campeão: em luta longa, não volta.') +
      linha('Tanques / muita vida', 'Lord Dominik\'s, Serylda\'s Grudge', 'Penetração de armadura; o Serylda também dá lentidão.') +
      linha('Muitos escudos', 'Serpent\'s Fang', 'Reduz escudos inimigos: Lux, Mel, Seraph\'s, Karma, Lulu.') +
      linha('Burst mágico (LeBlanc, Syndra, Fizz, Veigar, Katarina)', 'Maw of Malmortius', 'Escudo mágico quando você está com vida baixa.') +
      linha('Cura (Vladimir, Sylas, Swain, Aatrox)', 'Executioner\'s Calling', 'Corte de cura barato. Finalize em um item de corte de cura se precisar.') +
      linha('Supressão (Malzahar, Skarner, Warwick)', 'Quicksilver / Mercurial', 'Remove a supressão. O feitiço Purificar <strong>não</strong> remove.') +
      linha('Muito CC e lutas longas', 'Endless Hunger', 'Dano, omnivamp e tenacidade.') +
      linha('Mapa grande / roam', 'Youmuu\'s Ghostblade', 'Velocidade para roam e para fechar distância.') +
      linha('Jogo longo / 6º item', 'Guardian Angel', 'Renascimento: deixa você dar R no carry e voltar para a luta.') +
    '</tbody></table></div>' +
    '<h3 style="margin-top:22px">Exemplos de build completa</h3>' +
    '<div class="grade g2">' +
      build('Contra mago frágil', 'Voltaic → Ionian → Axiom Arc → Edge of Night → Serylda\'s → Guardian Angel') +
      build('Split push / torre', 'Voltaic → Ionian → Bastionbreaker → Lord Dominik\'s → Edge of Night → Youmuu\'s') +
      build('Contra time tanque', 'Voltaic → Ionian → Bastionbreaker → Lord Dominik\'s → Serylda\'s → Guardian Angel') +
      build('Atrás no jogo', 'Voltaic → botas → Edge of Night → Maw of Malmortius ou Guardian Angel. Sobreviva primeiro, mate depois.') +
    '</div>';

  function pagina(nome, tag, prim, pr, sec, sr, quando) {
    return '<div class="card"><span class="rotulo">' + tag + '</span><h3>' + nome + '</h3>' +
      '<p style="margin:0 0 4px"><strong>' + prim + '</strong></p><ul>' + pr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:10px 0 4px"><strong>' + sec + '</strong> (secundária)</p><ul>' + sr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:12px 0 0;color:var(--txt-2);font-size:14px"><strong>Quando:</strong> ' + quando + '</p></div>';
  }
  function spike(t, s) { return '<div class="card"><span class="rotulo">' + t + '</span><p style="margin:0">' + s + '</p></div>'; }
  function linha(a, b, c2) { return '<tr><td>' + a + '</td><td><strong>' + b + '</strong></td><td>' + c2 + '</td></tr>'; }
  function build(t, s) { return '<div class="card"><span class="rotulo">' + t + '</span><p style="margin:0">' + s + '</p></div>'; }

  /* ---------- Combos ---------- */
  C.combos =
    '<span class="rotulo">Mecânica</span><h1>Combos do Zed</h1>' +
    '<p class="lead">Treine na Ferramenta de Prática até sair no automático. A ordem de W e E é o que separa um Zed que acerta tudo de um Zed que só gasta energia.</p>' +
    '<div class="aviso" style="margin-bottom:18px">★<span style="opacity:.25">★★</span> fácil · ★★<span style="opacity:.25">★</span> médio · ★★★ difícil. O Zed não tem "animation cancel" importante como a Riven: o que conta é a ordem e o tempo das sombras.</div>' +
    '<h2>Lane (sem R)</h2><div class="grade g2">' +
    cmb('Poke de lvl 2', 1, ['W', 'Q'], 'Mande a sombra <strong>na diagonal</strong>, fora da linha dos minions, e jogue o Q ao mesmo tempo: o shuriken da sombra sai do ponto final da W, mesmo que ela ainda esteja viajando.', 'Lvl 2, contra mago que farma atrás da wave.') +
    cmb('Poke curto', 1, ['W', 'E', 'Q'], 'W na direção do inimigo. Aperte o E <strong>no momento em que a sombra chega</strong>, não depois: o E da sombra aplica a lentidão e o Q sai em seguida com o alvo lento, então os dois shurikens acertam. Se ele vier atrás, ande para trás. <strong>A W2 te leva para onde a sombra está.</strong> Se a sombra foi para frente, a W2 é ataque, não fuga.', 'Lvl 3 em diante, sempre que ele gastar a habilidade principal em minion.') +
    cmb('Troca de perto', 1, ['E', 'AA', 'Q'], 'Quando o inimigo encosta em você (Talon, Naafiri), use E → auto → Q <strong>sem a W</strong>, que fica guardada para fugir.', 'Contra corpo a corpo que vem até você.') +
    cmb('All-in sem R', 2, ['W', 'E', 'Q', 'W2', 'AA', 'Ignite'], 'O poke curto, mas trocando de lugar com a sombra para chegar perto e terminando com auto (passivo, se o alvo estiver abaixo de 50%) e Ignite. <strong>Depois da W2 você está sem fuga.</strong>', 'Lvl 3 a 5, inimigo com 60% de vida ou menos e jungler inimigo longe.') +
    cmb('All-in sem R (alvo longe)', 2, ['W', 'W2', 'E', 'Q', 'AA'], 'Troque de lugar primeiro e acerte E e Q de perto: mais dano, mas nenhuma fuga.', 'Só com o jungler inimigo visto do outro lado do mapa.') +
    '</div>' +
    '<h2>Com R</h2>' +
    '<div class="regra" style="margin-bottom:16px">Se você vai dar R, dê R antes de gastar E e Q: o dano feito antes do R não entra na marca.</div>' +
    '<div class="grade g2">' +
    cmb('All-in padrão', 2, ['R', 'Ignite', 'E', 'Q', 'AA'], 'Ignite <strong>logo ao cair do R</strong>, não no fim: é dano em 5 s e corta cura, então quanto antes, melhor. A W fica guardada para fugir ou perseguir.', 'Inimigo sem Flash ou fuga, quando você só precisa de uma rotação.') +
    cmb('Triângulo (dano máximo)', 3, ['R', 'W', 'E', 'Q', 'AA', 'Ignite'], 'Depois do R, mande a W <strong>para o lado/trás do alvo, na direção da fuga dele</strong>. A sombra do R, a da W e você formam um triângulo e os três shurikens vão no mesmo alvo. A W2 ainda serve para perseguir.', 'Quando você quer o máximo de burst no carry.') +
    cmb('W → R (alcance longo)', 3, ['W', 'R', 'E', 'Q', 'Ignite'], 'Mande a W primeiro e dê R enquanto a sombra viaja. Variante: <strong>W → W2 → R</strong> para chegar em alvo fora do alcance do R, atrás da linha de frente.', 'Alvo no limite do alcance ou atrás de outro campeão.') +
    cmb('W de segurança', 3, ['W', 'R', 'E', 'Q', 'W2'], 'Mande a W <strong>para trás ou por cima de uma parede antes de dar R</strong>. Faça o combo e volte com a W2. É o combo de pro mais importante contra mergulho em torre ou mago com CC.', 'Dive, ou alvo com CC que pode te travar.') +
    cmb('Bait do escudo', 2, ['Q', 'R', 'W', 'E', 'Q'], 'Contra Lux, Karma e Mel: jogue um <strong>Q de longe, sem a W</strong>, para ela <strong>gastar o escudo</strong>. Recue e <strong>espere o Q voltar (6 s)</strong>. Com o escudo em recarga, entre com R → W para o lado → E → Q (o triângulo). A W ficou guardada para isso.', 'Alvos com escudo próprio. Mais tarde, Serpent\'s Fang resolve o problema.') +
    '</div>' +
    '<h2>Fugas e truques</h2><div class="grade g2">' +
    truque('R2 depois da marca', 'Depois que a marca estourar (ou antes, se você estiver morrendo), volte para a sombra do R. Usar o R2 cedo demais faz você perder o estouro.') +
    truque('R para desviar', 'O R deixa você intocável no dash. Use contra execute (R2 da Akali, R do Veigar) mirando em um <strong>campeão inimigo</strong> no alcance. Sem campeão no alcance, a fuga é a W2.') +
    truque('W contra gank', 'Mande a W na direção contrária ao perigo, de preferência por cima de uma parede, e troque.') +
    truque('Bait', 'Mande a sombra antes de você para o inimigo achar que você vai trocar e soltar a habilidade nela (jaula do Veigar, W do Viktor). Skillshots atravessam a sombra: o bait funciona contra a cabeça do jogador, não contra a habilidade. Gastou? Entre.') +
    '</div>' +
    '<h2>Treinos na Ferramenta de Prática</h2><div class="card"><ul class="checklist">' +
      '<li>W → E → Q no boneco em menos de 1 segundo, com os dois shurikens acertando.</li>' +
      '<li>W diagonal → Q mirando em um minion com pouca vida (simula o last hit do inimigo).</li>' +
      '<li>W de segurança por cima da parede → R → combo → W2. Repita até não olhar para o teclado.</li>' +
      '<li>Triângulo: R → W para o lado → E → Q e confira no dano se os três shurikens acertaram.</li>' +
      '<li>Com um amigo: desviar do R do Veigar ou do charme da Ahri com o R. Treine o tempo, mas não conte com isso em partida.</li>' +
    '</ul></div>';

  function cmb(nome, dif, teclas, txt, quando) {
    return '<div class="card combo"><h3>' + nome + '<span class="estrelas" title="Dificuldade ' + dif + ' de 3">' + '★★★'.slice(0, dif) + '<span style="opacity:.25">' + '★★★'.slice(0, 3 - dif) + '</span></span></h3>' +
      seq(teclas) + '<p style="margin:0">' + txt + '</p><span class="quando">Quando: ' + quando + '</span></div>';
  }
  function truque(t, s) { return '<div class="card"><h3>' + t + '</h3><p style="margin:0;color:var(--txt-2)">' + s + '</p></div>'; }

  /* ---------- Plano ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo por fase</h1>' +
    '<div class="grade g3" style="margin-top:18px">' +
    fase('Lvl 1–5', 'A lane', [
      'Lvl 1: farme com Q e jogue Q no inimigo quando ele for dar last hit. Mais de 2 Qs seguidos e você fica sem energia para o lvl 2.',
      'Corrida pelo lvl 2: a 1ª wave inteira + 3 minions da 2ª. Chegue primeiro e troque W → Q.',
      'Lvl 2–3: troque sempre que o inimigo gastar a habilidade principal em minions. O lvl 3 com W → E → Q é o primeiro all-in real.',
      'Tenha sempre uma ward no rio do lado do jungler inimigo. Veja onde ele começou: entre 3:00 e 3:30 é o primeiro gank provável.',
      'Empurre antes de voltar e faça o back com o ouro da Brutalizer.']) +
    fase('Lvl 6–13', 'Kill e roam', [
      'Antes do R, abaixe o alvo com poke. <strong>Kill é quando o alvo está abaixo de ~50% e você acerta W + E + Q.</strong> R + Ignite sozinho não mata mago com 60%.',
      'Sem kill no mid? <strong>Empurre a wave até a torre antes de sumir</strong> e roame: o R a partir do rio é a melhor forma de matar bot ou top.',
      'Quando o inimigo sumir, pegue placas. Elas caem aos 14:00.',
      'Ajude o seu jungler nos objetivos: W e R facilitam pegar o jungler inimigo isolado.']) +
    fase('Lvl 14+', 'Mid e late game', [
      'Split push na lane oposta ao objetivo, <strong>só com visão e com o jungler inimigo visto no mapa</strong>. Com Bastionbreaker, torres caem rápido.',
      'Em teamfight, não seja o primeiro a entrar. Espere o CC principal do inimigo sair e dê R no carry (atirador ou mago).',
      'Use o R2 para voltar se o carry não morrer na primeira rotação.',
      'Guardian Angel no late permite jogadas mais arriscadas no carry.']) +
    '</div>' +
    '<h2>Erros mais comuns</h2><div class="grade g2">' +
    '<div class="card"><ul class="lista-cuidado">' +
      '<li>Gastar W para farmar e depois tomar gank sem fuga.</li>' +
      '<li>Dar R no tanque da frente em vez do carry.</li>' +
      '<li>Dar R com o CC principal do inimigo disponível (R da Lissandra, R do Malzahar, W do Ekko).</li>' +
      '<li>Ficar no mid sem empurrar e perder os roams do inimigo.</li>' +
      '<li>Ir para teamfight de frente: o Zed entra pelo lado ou por trás.</li></ul></div>' +
    '<div class="card"><ul class="lista-cuidado">' +
      '<li>Dar R sem saber onde estão as fugas do alvo (Flash, E do Ezreal, W da LeBlanc).</li>' +
      '<li>Usar o R2 cedo demais e perder o estouro da marca.</li>' +
      '<li>Entrar com energia baixa e ficar sem o E no meio do combo.</li>' +
      '<li>Ficar no mid com vida baixa "para pegar farm" em vez de voltar.</li>' +
      '<li>Não olhar o mapa quando o mid inimigo some.</li></ul></div>' +
    '</div>';

  function fase(t, s, itens) {
    return '<div class="card"><span class="rotulo">' + t + '</span><h3>' + s + '</h3><ul class="lista-jogar">' +
      itens.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
  }

  /* ---------- Marca da Morte ---------- */
  C.marca =
    '<span class="rotulo">Seu ultimate</span><h1>Marca da Morte: antes de apertar R</h1>' +
    '<p class="lead">A maioria das mortes de um Zed Bronze vem de um R dado na hora errada. Responda às cinco perguntas antes de apertar.</p>' +
    '<div class="card" style="margin-top:16px"><span class="rotulo">Checklist antes do R</span><ul class="checklist">' +
      '<li><strong>O alvo tem Flash ou fuga?</strong> E do Ezreal, W da LeBlanc, R da Ahri. Se tiver, espere ele gastar ou tenha a W pronta para seguir.</li>' +
      '<li><strong>O CC principal dele está fora?</strong> Jaula do Veigar, W do Viktor, charme da Ahri, R da Lissandra.</li>' +
      '<li><strong>Onde está o jungler inimigo?</strong> Se você não sabe, assuma que ele está perto.</li>' +
      '<li><strong>Para onde eu fujo?</strong> W pré-posicionada ou sombra do R. Decida antes.</li>' +
      '<li><strong>Tenho energia para E + Q?</strong> Sem energia, o R é só um dash bonito.</li>' +
    '</ul></div>' +
    '<h2>Quem anula a sua marca</h2>' +
    '<p>A marca estoura depois de 3 s. Se o alvo estiver <strong>intocável ou em stasis no momento do estouro</strong>, ou bloquear a aplicação com escudo de feitiço, o dano não entra.</p>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Anula ou evita</span><ul class="lista-cuidado">' +
      '<li><strong>Fizz E</strong> (Brincalhão): intocável.</li>' +
      '<li><strong>Vladimir W</strong> (poça): intocável.</li>' +
      '<li><strong>Ekko R</strong>: volta no tempo e cura.</li>' +
      '<li><strong>Kayle R</strong>: invulnerável.</li>' +
      '<li><strong>Lissandra R em si mesma</strong>: stasis.</li>' +
      '<li><strong>Zhonya</strong> de qualquer campeão.</li>' +
      '<li><strong>Escudo de feitiço</strong>: Sivir E, Edge of Night, Banshee. Bloqueia a aplicação da marca.</li>' +
      '<li><strong>Zed ou Sylas</strong> com o R intocável no momento do estouro.</li>' +
      '<li><strong>Malzahar (passivo)</strong> e <strong>Galio (W)</strong>: não anulam, mas reduzem muito o dano do estouro.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Não anula</span><ul class="lista-jogar">' +
      '<li><strong>Trocar de lugar</strong> com sombra (W2 de outro Zed): a marca estoura onde ele estiver.</li>' +
      '<li><strong>Flash</strong> ou qualquer dash: a marca vai junto.</li>' +
      '<li><strong>Escudos comuns</strong> (Lux W, Seraph\'s): só absorvem parte do dano. Tire o escudo com poke antes do R.</li></ul>' +
      '<p style="margin-top:12px;color:var(--txt-2);font-size:14px">Contra quem anula, a regra é a mesma: <strong>só dê R com a habilidade que anula fora de recarga</strong>. Se ele usar no seu R, saia com o R2.</p></div>' +
    '</div>';
})(window.CONTEUDO);

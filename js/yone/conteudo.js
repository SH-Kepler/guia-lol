/* Yone mid: páginas fixas. Fontes: wiki oficial do LoL (valores do kit, última mudança 26.21),
   Lolalytics Emerald+ e "1Trick" (patch 26.24). Revisão pro player: revisao/revisao_yone_v*.md */
window.CAMPEOES = window.CAMPEOES || {};
window.YONE_MU = window.YONE_MU || [];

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
    '<span class="rotulo">Fundamentos</span><h1>O kit do Yone na prática</h1>' +
    '<p class="lead">O Yone <strong>não tem mana nem energia</strong>: as habilidades não custam nada. Quem limita ele são as recargas, e duas delas (Q e W) <strong>caem com velocidade de ataque</strong>. Por isso ele compra crítico e velocidade de ataque, e não letalidade como o Zed.</p>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Atributos base</span><p style="margin:0">Corpo a corpo (alcance <strong>175</strong>), velocidade de movimento <strong>345</strong>, 620 de vida e 33 de armadura no nível 1.</p></div>' +
    '<div class="grade" style="margin-top:16px">' +
    hab('P', 'Caminho do Caçador', 'A sua <strong>chance de crítico é dobrada</strong>: com 50% vindo dos itens, você chega a 100%. O que passar de 100% vira dano de ataque (cada 1% extra = 0,5 de AD). Em troca, o crítico do Yone causa <strong>95%</strong>' + c + ' do dano normal de crítico.<br>Ele tem duas espadas e alterna entre elas: <strong>um auto sim, um auto não</strong> causa metade do dano como físico e metade como <strong>mágico</strong>.',
      'Dois itens com crítico já fecham 100% de crítico. O dano misto do auto faz armadura sozinha não bastar contra você: tanque de armadura (Malphite, Rammus) sofre mais do que espera.') +
    hab('Q', 'Aço Mortal', 'Estocada em linha (alcance 450). Dano: 25 a 125 <strong>+ 105% do AD</strong> (reduzido de 110% no 26.21), e pode dar crítico. Cada acerto em <strong>inimigo</strong> (minion também) dá 1 acúmulo, até 2. Com 2 acúmulos, o próximo Q vira o <strong>Q3</strong>: um <strong>dash</strong> com redemoinho que <strong>arremessa ao ar</strong> por 0,75 s. Os acúmulos duram <strong>6 s</strong> e renovam a cada acerto.<br>Recarga: <strong>4 s no início, caindo até 1,33 s</strong> com velocidade de ataque bônus. O tempo de conjuração também cai.',
      'É o seu farm, o seu poke e o seu engage. <strong>Ande com o Q3 pronto</strong> (carregue em minions): ele é ao mesmo tempo o seu engage e a sua fuga. O dash do Q3 tem distância fixa, então você sabe onde vai cair.') +
    hab('W', 'Fenda Espiritual', 'Golpe em cone à frente (alcance 600). Causa dano misto (metade físico, metade mágico) de 10 a 50 <strong>+ 8% a 12% da vida máxima</strong> do alvo e dá um <strong>escudo</strong> de 40–96 (por nível) + 65% do AD bônus, que dura só <strong>1,5 s</strong>. O escudo <strong>dobra</strong> se acertar um campeão e cresce +50% por campeão extra.<br>Recarga: <strong>14 s, caindo até 6 s</strong> com velocidade de ataque bônus.',
      'O dano é por % de vida: bom contra tanques e lutadores. O escudo dura pouco: <strong>use a W na hora em que vai tomar o dano</strong> (o burst do inimigo, a torre, o all-in dele), não antes.') +
    hab('E', 'Alma Libertada', 'Você sai do corpo como <strong>espírito</strong> por <strong>5 s</strong>, com 10% a 30% de velocidade de movimento (cresce com o tempo) e sem colisão com unidades. O corpo fica onde você estava. Todo dano que você causa a campeões no espírito marca eles e guarda <strong>25% a 35%</strong> desse dano. Ao fim dos 5 s, ou se você apertar E de novo, você <strong>volta para o corpo</strong> e as marcas explodem como <strong>dano verdadeiro</strong>.<br>Recarga: <strong>22 / 19 / 16 / 13 / 10 s</strong> (não cai com velocidade de ataque).',
      'Você pode reativar o E para voltar depois de <strong>0,5 s</strong>' + c + '. A volta tem <strong>imunidade a deslocamento</strong> enquanto é conjurada (ninguém te puxa ou arremessa no caminho de volta). O dash do começo do E pode ser <strong>interrompido por silêncio</strong> (Q do Malzahar). <strong>Atenção</strong>: se você estiver atordoado quando o E acabar, a volta espera o stun acabar. E se você morrer no espírito, morre de verdade. Antes de soltar o E, olhe para onde vai voltar: o corpo pode estar em lugar perigoso.') +
    hab('R', 'Destino Selado', 'Golpe em linha (alcance 1000) que acerta <strong>todos os inimigos no caminho</strong>. Você aparece atrás do último campeão atingido, os inimigos são puxados até você e <strong>arremessados ao ar</strong> por 0,75 s. Dano: 200 / 400 / 600 + 80% do AD bônus, metade físico, metade mágico.<br>Conjuração de <strong>0,75 s</strong>: é lenta e dá para ver chegando. Recarga: <strong>120 / 100 / 80 s</strong>.',
      'Por causa da conjuração lenta, mire onde o inimigo <strong>vai estar</strong>, ou use depois que ele gastar o Flash ou o dash. Use <strong>dentro do E</strong> para o dano do R entrar na marca. Em teamfight, o R que pega 2 ou 3 inimigos ganha a luta sozinho.') +
    '</div>' +

    '<h2>A cura do Yone: de onde ela vem</h2>' +
    '<div class="alerta" style="margin-bottom:14px"><strong>O kit do Yone não cura.</strong> Nenhuma habilidade dele recupera vida. O que ele tem no kit é o <strong>escudo da W</strong> e a <strong>volta do E</strong>, que te tira da luta. A cura vem toda de runas e itens.</div>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Fonte</th><th>Tipo</th><th>Como funciona</th></tr></thead><tbody>' +
      linha('Escudo da W', 'Kit', 'Escudo de 1,5 s. Dobra ao acertar campeão. Escala com AD bônus.') +
      linha('Absorb Life', 'Runa (Precisão)', 'Cura ao acertar o último golpe em inimigos. É a runa que mais segura o Yone em lane.') +
      linha('Second Wind + Overgrowth', 'Runa (Determinação)', 'Second Wind cura ao levar dano de campeão (contra poke). Overgrowth dá vida máxima com o tempo.') +
      linha('Immortal Shieldbow', 'Item', 'Escudo grande quando você fica com pouca vida (o "salva-vidas"), com recarga longa' + c + '.') +
      linha('Death\'s Dance', 'Item', 'Parte do dano que você leva é atrasada e pode ser apagada ao conseguir um abate ou assistência, e você cura.') +
      linha('Bloodthirster', 'Item', 'Roubo de vida e escudo com vida cheia. Opção de 5º ou 6º item.') +
    '</tbody></table></div>' +
    '<p style="color:var(--txt-3);font-size:13px;margin-top:8px">Os efeitos exatos dos itens mudam por patch: confira o texto na loja do jogo.</p>' +

    '<h2>O que cada habilidade te dá</h2>' +
    '<div class="grade g3">' +
      cartao('Q3', 'Mobilidade e controle', 'Dash + arremesso. É o seu dash principal antes do 6 (o E só dá um dash curto ao sair do corpo). Atravessa paredes finas.') +
      cartao('W', 'Escudo', 'Proteção curta. Mais forte quando acerta campeões.') +
      cartao('E', 'Velocidade e dano verdadeiro', 'Até 30% de velocidade, sem colisão, e 25–35% do dano repetido como dano verdadeiro.') +
      cartao('E (volta)', 'Fuga', 'Volta para o corpo com imunidade a deslocamento.') +
      cartao('R', 'Engage em área', 'Arremessa todos na linha e te coloca atrás do último.') +
      cartao('Passivo', 'Escala', 'Crítico dobrado: 2 itens já fazem 100%. Velocidade de ataque deixa Q e W mais rápidos.') +
    '</div>' +

    '<h2>Yone e Zed: o que muda para você</h2>' +
    '<div class="card vs" style="padding:0">' +
      '<div><span class="rotulo">Zed (o que você já sabe)</span><ul>' +
        '<li>Energia: cada troca gasta a barra.</li><li>Burst em um alvo e sai.</li><li>A W é a fuga e o centro do jogo.</li><li>Letalidade: forte cedo, cai no late.</li><li>Teamfight: mata um carry e foge.</li></ul></div>' +
      '<div><span class="rotulo">Yone (o novo)</span><ul>' +
        '<li>Sem custo: troca enquanto tiver recarga.</li><li><strong>Dano contínuo</strong> com auto e Q: ganha lutas longas.</li><li>O E é o centro do jogo: entra, troca e volta.</li><li>Crítico: fraco cedo, forte com 2 itens, muito forte no late.</li><li>Teamfight: entra no meio e luta contra vários.</li></ul></div>' +
    '</div>' +
    '<div class="aviso" style="margin-top:14px"><strong>O hábito do Zed que mais vai te atrapalhar:</strong> trocar curto e sair. O Yone ganha a luta que dura. Com vida parecida e Q3 pronto, ele costuma ganhar uma luta longa contra mago.</div>';

  /* ---------- Runas e build ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas, feitiços e build</h1>' +
    '<p class="lead">No 26.24 a página mais usada é <strong>Lethal Tempo</strong> com Determinação de secundária, e ela é a mesma dos one-tricks. A alternativa de lane segura é <strong>Fleet Footwork</strong>.</p>' +
    '<div class="grade g2" style="margin-top:18px">' +
    pagina('Lethal Tempo', 'Padrão', 'Precisão', ['Lethal Tempo', 'Absorb Life', 'Legend: Alacrity', 'Last Stand'], 'Determinação', ['Second Wind', 'Overgrowth'],
      'Na maioria das partidas. O Lethal Tempo dá velocidade de ataque na luta, e velocidade de ataque deixa o seu Q e a sua W mais rápidos. É a página de ~80%' + c + ' dos Yone no Emerald+ e a mais usada pelos one-tricks.') +
    pagina('Fleet Footwork', 'Lane difícil', 'Precisão', ['Fleet Footwork', 'Triumph', 'Legend: Alacrity', 'Last Stand'], 'Determinação', ['Shield Bash', 'Bone Plating'],
      'Contra mago de poke ou atirador que te bate de longe (Xerath, Ezreal, Akshan, Hwei) e contra burst (Syndra, LeBlanc). Cura e velocidade nos autos fortes. Teve o melhor win rate no Emerald+, mas com bem menos partidas.') +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">Linha 1: <strong>velocidade de ataque</strong> ou força adaptativa. Linha 2: força adaptativa. Linha 3: <strong>vida escalável</strong>; troque por <strong>tenacidade</strong> contra muito CC (Lissandra, Annie, Vex, Taliyah).' + c + '</p></div>' +
    '<div class="aviso" style="margin-top:14px"><strong>Conqueror</strong> aparece, mas é minoria. Só faz sentido contra lutadores e em luta longa. Fique no Lethal Tempo até conhecer bem o campeão.</div>' +

    '<h2>Feitiços e início</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços</span><ul>' +
      '<li><strong>Flash + Exhaust</strong>: o par mais usado no Emerald+ e pelos one-tricks. Contra assassino e burst (Zed, Katarina, Akali, Fizz, Talon, Qiyana, LeBlanc) e contra o carry no teamfight.</li>' +
      '<li><strong>Flash + Ignite</strong>: lane em que você quer matar (mago frágil, sem fuga: Azir, Aurelion Sol, Xerath, Veigar).</li>' +
      '<li><strong>Flash + Teleporte</strong>: lanes muito difíceis (Taliyah, Lissandra, Anivia), para não perder farm e jogar pelo mapa.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Itens iniciais</span><ul>' +
      '<li><strong>Doran\'s Bow + 2 poções</strong>: o início padrão no 26.24 (mais usado e com bom resultado).' + c + ' Confira o texto do item na loja.</li>' +
      '<li><strong>Doran\'s Shield + poção</strong>: opção contra poke pesado, se você estiver perdendo vida demais.' + c + '</li></ul></div>' +
    '</div>' +

    '<h2>Ordem de habilidades</h2>' +
    '<p>' + k('Q') + ' &gt; ' + k('E') + ' &gt; ' + k('W') + ', com ' + k('R') + ' nos níveis 6, 11 e 16. Comece com <strong>Q, W no 2 e E no 3</strong>.</p>' +
    '<div class="card tabela-wrap"><table class="niveis-tab"><thead><tr><th>Nível</th>' +
      [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(function (n) { return '<th>' + n + '</th>'; }).join('') +
      '</tr></thead><tbody><tr><td><b>Skill</b></td>' +
      'Q W E Q Q R Q E Q E R E E W W R W W'.split(' ').map(function (s) { return '<td class="' + (s === 'R' ? 'r' : s === 'Q' ? 'q' : '') + '">' + s + '</td>'; }).join('') +
      '</tr></tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">O E em segundo diminui a recarga dele (22 → 10 s) e aumenta o dano guardado. A W fica por último porque ela já escala com velocidade de ataque e com a vida do alvo.</p>' +

    '<h2>Pontos de força (spikes)</h2>' +
    '<div class="grade g3">' +
      spike('Lvl 2', 'Q + W: primeira troca com escudo. Contra corpo a corpo, quem chega no 2 primeiro ganha a troca.') +
      spike('Lvl 3', 'Q + W + E: a primeira troca completa com dano verdadeiro e volta segura.') +
      spike('Lvl 6', 'R: ameaça de kill com E + R + Q3. Também é o momento de roam com R para o bot.') +
      spike('1º item (Shieldbow)', 'Dano e o escudo salva-vidas: você aguenta o burst que antes te matava.') +
      spike('2 itens (Shieldbow + Infinity Edge)', '<strong>O maior pico do Yone.</strong> Com 2 itens de crítico, o passivo leva você a <strong>100% de crítico</strong>' + c + '. Cada auto e cada Q é crítico.') +
      spike('3 itens + lvl 11/16', 'Death\'s Dance ou Lord Dominik\'s, e o R com menos recarga: é aqui que ele começa a lutar contra 2 ou 3 de uma vez.') +
    '</div>' +

    '<h2>Build de itens</h2>' +
    '<p>A estrutura do 26.24 quase não muda: <strong>Berserker\'s Greaves → Immortal Shieldbow → Infinity Edge</strong>, e depois o que o jogo pede.</p>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Ordem padrão</span><ol style="padding-left:1.2em;margin:0">' +
      '<li><strong>Berserker\'s Greaves</strong> cedo: a velocidade de ataque já diminui a recarga do Q.</li>' +
      '<li><strong>Immortal Shieldbow</strong>: dano, crítico e o escudo que te salva do burst. Primeiro item em quase 9 de cada 10 partidas' + c + ' no Emerald+.</li>' +
      '<li><strong>Infinity Edge</strong>: com ele você chega a 100% de crítico.' + c + '</li>' +
      '<li><strong>Death\'s Dance</strong> (contra burst e AD) <strong>ou Lord Dominik\'s Regards</strong> (contra tanques e muita armadura).</li>' +
      '<li><strong>Guardian Angel</strong>: renascimento. Te deixa entrar no meio no teamfight. Teve o melhor win rate como 5º item.</li>' +
      '<li>Situacional: veja a tabela.</li></ol></div>' +
    '<div class="card"><span class="rotulo">Botas e Missão de Rota</span>' +
      '<p>No mid, completar a <strong>Missão de Rota</strong> melhora as suas botas de graça. As Berserker\'s Greaves viram <strong>Gunmetal Greaves</strong>.' + c + '</p>' +
      '<p>Contra time com muito AD de autoataque, <strong>Plated Steelcaps</strong>. Contra muito CC mágico, <strong>Mercury\'s Treads</strong>.</p>' +
      '<p style="color:var(--txt-3);font-size:13px;margin:8px 0 0">Nomes e valores podem mudar por patch: confira na loja do jogo.</p></div>' +
    '</div>' +
    '<div class="aviso" style="margin-top:14px"><strong>Por que não Blade of the Ruined King?</strong> No 26.24 a build de crítico (Shieldbow → Infinity Edge) tem muito mais partidas e melhor resultado. A BotRK aparece como item situacional contra tanques, não como primeiro item.</div>' +
    '<h3 style="margin-top:22px">Itens situacionais</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('Muito dano mágico', 'Wit\'s End ou Maw of Malmortius', 'Resistência mágica. O Wit\'s End dá velocidade de ataque (bom para Q e W). O Maw dá escudo mágico com vida baixa.') +
      linha('Supressão e CC forte (Malzahar, Lissandra, Skarner)', 'Mercurial Scimitar', 'Remove o CC com a ativa. O Mercurial também tem crítico.' + c) +
      linha('Muita cura (Vladimir, Sylas, Aatrox, Soraka)', 'Mortal Reminder', 'Corte de cura com penetração de armadura.') +
      linha('Tanques e muita armadura', 'Lord Dominik\'s Regards', 'Penetração de armadura.') +
      linha('Burst físico (Zed, Talon, Qiyana)', 'Death\'s Dance', 'Atrasa parte do dano e cura no abate.') +
      linha('Jogo longo / mais sustento', 'Bloodthirster', 'Roubo de vida e escudo.') +
      linha('Atirador de crítico forte ou muito AD de auto', 'Plated Steelcaps + Death\'s Dance', 'Armadura e dano atrasado. Randuin\'s é raro no Yone.') +
    '</tbody></table></div>' +
    '<h3 style="margin-top:22px">Exemplos de build completa</h3>' +
    '<div class="grade g2">' +
      spike('Padrão', 'Berserker\'s → Shieldbow → Infinity Edge → Death\'s Dance → Guardian Angel → Lord Dominik\'s') +
      spike('Contra muito AP', 'Berserker\'s → Shieldbow → Infinity Edge → Wit\'s End → Maw of Malmortius → Guardian Angel') +
      spike('Contra tanques', 'Berserker\'s → Shieldbow → Infinity Edge → Lord Dominik\'s → Death\'s Dance → Guardian Angel') +
      spike('Contra cura e supressão', 'Berserker\'s → Shieldbow → Infinity Edge → Mortal Reminder → Mercurial Scimitar → Guardian Angel') +
    '</div>';

  /* ---------- Combos ---------- */
  C.combos =
    '<span class="rotulo">Mecânica</span><h1>Combos do Yone</h1>' +
    '<p class="lead">O Yone tem menos combos "de dedo" que o Zed. O que decide é <strong>a ordem do E</strong> (antes do dano, para guardar o dano) e <strong>quando gastar o Q3</strong> (engage ou fuga).</p>' +
    '<div class="aviso" style="margin-bottom:18px">★<span style="opacity:.25">★★</span> fácil · ★★<span style="opacity:.25">★</span> médio · ★★★ difícil. Treine na Ferramenta de Prática até sair sem pensar.</div>' +
    '<div class="regra" style="margin-bottom:16px">Se você vai lutar com E, solte o E antes do dano: só o dano feito no espírito é guardado e repetido.</div>' +
    '<h2>Lane (sem R)</h2><div class="grade g2">' +
    cmb('Q em minion para o Q3', 1, ['Q', 'Q', 'Q3 pronto'], 'Use os Qs na wave para carregar os 2 acúmulos. Eles duram 6 s e renovam a cada acerto: com o Q3 pronto, o inimigo precisa respeitar o seu engage.', 'Sempre que der, sem perder farm.') +
    cmb('Troca com auto e Q', 1, ['AA', 'Q', 'AA'], 'Encoste, dê um auto, Q e outro auto. O Q no meio dos autos mantém o dano contínuo. Saia antes da resposta dele.', 'Lvl 1–2, quando ele vem pegar farm perto de você.') +
    cmb('Q3 de engage', 2, ['Q3', 'AA', 'W', 'AA', 'Q'], 'Q3 no inimigo (arremesso de 0,75 s), auto, W para o escudo bem na hora em que ele responde, e o Q quando voltar. O Q volta em ~3–4 s' + c + ' no começo do jogo: encaixe um auto antes dele.', 'Habilidade principal dele em recarga.') +
    cmb('Troca com E (padrão)', 2, ['E', 'Q3', 'AA', 'W', 'AA', 'Q', 'E volta'], 'Solte o E, entre com o Q3, troque, e volte com o E. O dano guardado explode como dano verdadeiro e você termina longe dele, no corpo.', 'Lvl 3 em diante. É a troca mais importante do Yone em lane.') +
    cmb('E de bait', 2, ['E', 'ele reage', 'E volta'], 'Solte o E na direção dele. Se ele gastar a habilidade principal em você, volte e entre de novo com ela em recarga. A volta tem imunidade a deslocamento.', 'Contra quem tem uma habilidade só para te parar (stun, charme, jaula).') +
    '</div>' +
    '<h2>Com R</h2><div class="grade g2">' +
    cmb('All-in padrão', 2, ['E', 'R', 'AA', 'Q', 'W', 'AA', 'Q', 'E volta'], 'E primeiro, R no alvo, e então autos e Qs com W na hora do contra-ataque. O R dentro do E entra na marca. Se o Q3 estiver pronto, use para segurar ele mais um pouco.', 'Lvl 6 em diante, alvo com Flash ou fuga já gastos.') +
    cmb('Q3 → Flash', 3, ['Q3', 'Flash'], 'Aperte o Flash <strong>logo no começo</strong> do dash do Q3 (no fim do dash já não muda a direção): você muda a direção no meio e o arremesso sai onde você cai. É mais difícil de reagir que Flash → Q3, que o inimigo vê chegando.', 'Quando o alvo está um pouco fora do alcance do Q3, ou para pegar dois.') +
    cmb('E + R em teamfight', 3, ['E (flanco)', 'R em 2+', 'Q3', 'W', 'AA', 'E volta'], 'Solte o E pelo lado, ganhe velocidade e dê o R pegando o máximo de inimigos na linha. Com 3 itens, a volta do E repete o dano em todos que você marcou.', 'Teamfight, quando o CC principal deles já foi usado.') +
    cmb('Engage longo', 3, ['E', 'Q3', 'R'], 'E para ganhar velocidade, Q3 para fechar a distância e R no último momento. É o alcance máximo do Yone para começar uma luta.', 'Alvo longe, e o seu time pronto para seguir.') +
    '</div>' +
    '<h2>Fugas e truques</h2><div class="grade g2">' +
    cartao('Fuga', 'Q3 para trás', 'O Q3 é dash e atravessa paredes finas: se o jungler aparecer, ele te salva. Por isso não gaste o Q3 em minion quando a lane está perigosa.') +
    cartao('Fuga', 'E volta', 'Ninguém te puxa na volta do E. Mas o stun no fim do E atrasa a volta: não termine o E em cima do CC deles.') +
    cartao('Truque', 'W na hora certa', 'O escudo dura 1,5 s. Use a W no momento do burst (R do Zed, combo da LeBlanc, torre) para o escudo comer o dano.') +
    cartao('Truque', 'R depois do dash deles', 'O R tem 0,75 s de conjuração. Contra quem tem dash (Ahri, Fizz, Akali), espere o dash sair e dê o R.') +
    '</div>' +
    '<h2>Treinos na Ferramenta de Prática</h2><div class="card"><ul class="checklist">' +
      '<li>Carregar o Q3 em minions e guardar por 6 s sem perder o acúmulo.</li>' +
      '<li>E → Q3 → auto → W → auto → Q → E de volta, com o boneco, sem olhar o teclado.</li>' +
      '<li>Q3 → Flash: aperte o Flash no meio do dash e veja onde o arremesso sai.</li>' +
      '<li>R no boneco andando: mire à frente dele por causa dos 0,75 s.</li>' +
      '<li>Com o boneco atacando você: W no momento do golpe para ver o escudo comer o dano.</li>' +
    '</ul></div>';

  /* ---------- Plano de jogo ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo do Yone</h1>' +
    '<p class="lead">O Yone é fraco no começo contra mago, forte com 2 itens e muito forte no late. O plano é <strong>sobreviver à lane com farm</strong>, ganhar o mapa com o R e escalar até virar o campeão que entra no meio do time inimigo.</p>' +
    '<h2>Fase de rota (lvl 1–5)</h2><div class="grade g2">' +
      passo(1, 'Farme com o Q', 'Até ter velocidade de ataque, o Q tem 4 s de recarga. Use ele em minion para farmar e para carregar o Q3.') +
      passo(2, 'Respeite o mago no lvl 1–2', 'Você é corpo a corpo: contra mago, o lvl 1 é dele. Fique perto dos minions e perca um pouco de vida para não perder farm.') +
      passo(3, 'Troque no lvl 3 com E', 'Com E, você entra, troca e volta. Faça isso quando a habilidade de controle dele estiver em recarga.') +
      passo(4, 'Q3 é engage e fuga', 'Com a lane perigosa (jungler deles sumiu), guarde o Q3. Ele é o seu único dash fora do E.') +
    '</div>' +
    '<h2>Lvl 6 e os primeiros itens</h2><div class="grade g2">' +
      passo(5, 'Kill no 6', 'E → R → autos e Q → W na resposta. O inimigo precisa estar abaixo de ~50%' + c + ' ou sem Flash.') +
      passo(6, 'Roam com o R', 'Empurre a wave e vá para o bot ou top: o R pega 2 na lane do bot. Avise o time antes.') +
      passo(7, 'Volte na hora certa', 'Volte com a wave empurrada e com ouro para um componente do Shieldbow ou para as botas. Voltar com a wave na sua torre custa farm.') +
      passo(8, 'Shieldbow', 'Com o 1º item você aguenta o burst que antes te matava. Pode lutar mais longe da torre.') +
    '</div>' +
    '<h2>Meio de jogo (2 itens)</h2><div class="grade g2">' +
      passo(9, 'Lado do mapa', 'Com Shieldbow + Infinity Edge, vá para a rota lateral (split push) do lado do próximo objetivo. Ganhe o 1v1 ou puxe 2 inimigos para você.') +
      passo(10, 'Volte para o objetivo', 'Dragão e Arauto/Barão: chegue antes da luta e use o R para começar ou para virar a luta.') +
    '</div>' +
    '<h2>Teamfight e o "1v5"</h2>' +
    '<div class="card"><p>O Yone pode ganhar lutas contra vários porque tem tudo de uma vez: o <strong>R</strong> arremessa vários, o <strong>E</strong> repete o dano em todos que você marcou, a <strong>W</strong> dá mais escudo quanto mais campeões acerta, o <strong>Shieldbow</strong> e o <strong>Death\'s Dance</strong> seguram o burst e o <strong>Guardian Angel</strong> te dá uma segunda vida.</p>' +
    '<p style="margin:0"><strong>Mas isso só acontece com 3+ itens e com o CC deles já gasto.</strong> Em Bronze, pense em ganhar o 1v2 no lado do mapa, não o 1v5.</p></div>' +
    '<div class="grade g2" style="margin-top:14px">' +
      passo('A', 'Não entre primeiro', 'A não ser que o R pegue 3 ou mais. Espere o tanque deles usar o CC no seu time.') +
      passo('B', 'Entre pelo lado com E', 'Flanqueie com o E e a velocidade. O alvo é o carry (atirador ou mago), não o tanque da frente.') +
      passo('C', 'W em vários', 'Mire a W para acertar o máximo de campeões: o escudo cresce com cada um.') +
      passo('D', 'Saiba a volta do E', 'O corpo fica onde você soltou o E. Solte o E em um lugar seguro, não no meio deles.') +
    '</div>' +
    '<h2>Erros que mais matam o Yone</h2><div class="card"><ul class="lista-cuidado">' +
      '<li><strong>E sem olhar o corpo:</strong> você volta para um lugar onde o time inimigo está.</li>' +
      '<li><strong>Gastar o Q3 na wave</strong> com o jungler inimigo sumido: você fica sem fuga.</li>' +
      '<li><strong>R em linha reta em quem tem dash</strong> ou Flash: o R é lento e ele desvia.</li>' +
      '<li><strong>Lutar sem E:</strong> sem o E, você não tem volta e o dano cai muito.</li>' +
      '<li><strong>Brigar no lvl 1 contra mago:</strong> ele ganha, você perde farm e vida.</li>' +
      '<li><strong>Usar a W cedo:</strong> o escudo de 1,5 s acaba antes do dano chegar.</li>' +
      '<li><strong>Entrar primeiro no teamfight</strong> sem pegar 3 com o R.</li>' +
    '</ul></div>';

  /* ---------- Como os mono Yone jogam ---------- */
  C.mono =
    '<span class="rotulo">Alto elo</span><h1>Como os mono Yone jogam</h1>' +
    '<p class="lead">"Mono" é quem joga quase só de um campeão (one-trick). O Lolalytics separa esses jogadores: no 26.24, os one-tricks de Yone no mid ganharam <strong>56,7%</strong> das partidas, e os 592 melhores Yone do mundo (média <strong>Challenger</strong>) ganharam <strong>58,3%</strong> na semana de 10/12/2026.</p>' +
    '<div class="aviso" style="margin-bottom:14px">Os números desta página são de uma semana de dados (Lolalytics, filtro "1Trick" e ranking dos melhores Yone). A amostra dos one-tricks no mid é pequena (~400 partidas): leia como tendência.</div>' +
    '<h2>O que eles escolhem</h2>' +
    '<div class="card tabela-wrap"><table><thead><tr><th></th><th>One-tricks de Yone</th><th>Emerald+ em geral</th></tr></thead><tbody>' +
      '<tr><td><b>Runa principal</b></td><td>Lethal Tempo, Absorb Life, Alacrity, Last Stand</td><td>A mesma</td></tr>' +
      '<tr><td><b>Secundária</b></td><td>Second Wind + Overgrowth</td><td>A mesma</td></tr>' +
      '<tr><td><b>Feitiços</b></td><td>Flash + Exhaust (o mais comum)</td><td>Flash + Exhaust ou Ignite</td></tr>' +
      '<tr><td><b>Início</b></td><td>Doran\'s Bow + 2 poções</td><td>O mesmo</td></tr>' +
      '<tr><td><b>Habilidades</b></td><td>Q, W, E; máximo Q &gt; E &gt; W</td><td>O mesmo</td></tr>' +
      '<tr><td><b>Itens</b></td><td>Berserker\'s → Shieldbow → Infinity Edge → Death\'s Dance ou Lord Dominik\'s → Guardian Angel</td><td>O mesmo</td></tr>' +
    '</tbody></table></div>' +
    '<div class="regra" style="margin-top:14px">Não existe build secreta: os melhores usam a mesma página e os mesmos itens que todo mundo. A diferença está em como eles jogam.</div>' +
    '<h2>Os hábitos que fazem a diferença</h2>' +
    '<div class="grade g2">' +
      passo(1, 'Andam sempre com o Q3 pronto', 'Carregam o Q3 em minions e guardam. Quem joga contra eles sabe que qualquer erro vira Q3 + troca.') +
      passo(2, 'Contam o CC do inimigo', 'Só entram quando a habilidade que trava o Yone (stun, charme, jaula, root) está em recarga. Antes disso, farmam.') +
      passo(3, 'Trocam com E e voltam', 'A troca padrão é E → troca → E de volta. Eles soltam o E de um lugar seguro, perto da wave deles.') +
      passo(4, 'W no tempo do burst', 'O escudo dura 1,5 s. Eles usam a W na hora do dano inimigo, não no começo da troca.') +
      passo(5, 'Exhaust no assassino', 'Contra Zed, Katarina, Akali e companhia, o Exhaust na hora do combo dele ganha a luta.') +
      passo(6, 'Lado do mapa depois do 2º item', 'Com Shieldbow + Infinity Edge, vão para a lateral e forçam 1v1. Voltam para o objetivo com o R pronto.') +
      passo(7, 'R para virar luta, não para abrir', 'No teamfight, esperam o CC deles sair ou um R que pegue 3. O R em 1 só é para matar um carry isolado.') +
      passo(8, 'Escalam sem pressa', 'Aceitam lane neutra contra mago forte. Sabem que com 2 itens a partida fica deles.') +
    '</div>' +
    '<h2>Quem assistir</h2>' +
    '<p>Alguns dos melhores Yone no ranking do Lolalytics na semana de <strong>10/12/2026</strong>. O ranking muda toda semana: confira o perfil antes de assistir.</p>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Jogador</th><th>Servidor</th><th>Elo</th><th>Win rate · partidas</th></tr></thead><tbody>' +
      '<tr><td>Brohan#Eagle</td><td>NA</td><td>Challenger</td><td>73% · 147</td></tr>' +
      '<tr><td>Zayco#Zayco</td><td>BR</td><td>Challenger</td><td>67% · 60</td></tr>' +
      '<tr><td>neon#rip</td><td>BR</td><td>Challenger</td><td>64% · 67</td></tr>' +
      '<tr><td>MadVk1d#swag</td><td>EUW</td><td>Challenger</td><td>60% · 329</td></tr>' +
      '<tr><td>Schmuseyone#BZZ</td><td>EUW</td><td>Challenger</td><td>54% · 319</td></tr>' +
    '</tbody></table></div>' +
    '<p style="color:var(--txt-2);margin-top:10px">Dois são do <strong>servidor BR</strong>: dá para ver as partidas deles no cliente (perfil → histórico) e baixar o replay das partidas do patch atual. Repare em <strong>quando</strong> eles soltam o E e o Q3, não só no que eles compram.</p>';

  window.CAMPEOES.yone = {
    id: 'yone', base: 'yone', lane: 'Mid', nome: 'Yone', dd: 'Yone', simb: '永', sub: 'MID · 26.24', patch: '26.24',
    papel: 'Lutador AD · crítico',
    desc: 'Dano contínuo, E de ida e volta e R em área. Escala para lutar contra vários.',
    mus: window.YONE_MU, raros: [], lvl3: {}, rotuloCedo: 'Antes do 6', rotuloJanela: 'Janela para entrar',
    C: C,
    paginas: [['kit', 'Kit e cura'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo'], ['mono', 'Como os mono jogam']],
    rodape: 'Yone: patch 26.24 · kit da wiki oficial (última mudança no 26.21) · revisado pelo <strong>revisor pro player</strong> em 10/12/2026 (aprovação 100%).',
    avisoMu: '<strong>Amostras pequenas.</strong> Uma semana do 26.24 no Emerald+: entre 110 e 891 partidas por matchup. Leia a cor como tendência. Sem o espelho (Yone contra Yone).',
    home: {
      rotulo: 'Guia de matchups · Mid lane · Patch 26.24',
      titulo: 'Jogue de <span>Yone</span> sabendo quando entrar e quando esperar.',
      lead: 'Kit com os números reais, de onde vem a cura, runas e build do patch, combos, plano de jogo, o que os mono Yone fazem, e uma ficha para cada mid inimigo.',
      botao2: ['kit', 'Entender o kit'],
      exemplo: 'Ex.: Ahri, Syndra, Zed…',
      regra: 'A regra mais importante: solte o E antes da troca e saiba para onde vai voltar.',
      antes: '<div class="grade g3" style="margin-top:16px">' +
        cartao('Quando ele é forte', '', 'Lvl 6 com E + R, e principalmente com <strong>2 itens</strong> (Shieldbow + Infinity Edge = 100% de crítico).') +
        cartao('Quando ele é fraco', '', 'Lvl 1–2 contra mago de longe, e qualquer momento sem E ou sem Q3.') +
        cartao('O que ele faz melhor', '', 'Luta longa, lado do mapa e teamfight entrando pelo flanco com E + R.') +
      '</div>',
      atalhos: [
        ['kit', 'O kit e a cura', 'O que cada habilidade faz, os números e de onde vem o sustento.'],
        ['runas', 'Runas e build', 'Lethal Tempo, Shieldbow → Infinity Edge e os itens situacionais.'],
        ['combos', 'Combos', 'Troca com E, Q3 → Flash e o all-in com R.'],
        ['plano', 'Plano de jogo', 'Lane, roam, lado do mapa e teamfight.'],
        ['mono', 'Como os mono jogam', 'O que os one-tricks Challenger fazem diferente.']],
      extra: ''
    }
  };
})();

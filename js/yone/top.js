/* Yone TOP: páginas próprias (build, plano, diferenças). Kit e combos são os mesmos do mid.
   Fonte: Lolalytics Emerald+ top, patch 26.24 (o site mostra "16.24"). Revisão: revisao/revisao_yone_top_v*.md */
window.CAMPEOES = window.CAMPEOES || {};
window.YONE_TOP_MU = window.YONE_TOP_MU || [];

(function () {
  var MID = window.CAMPEOES.yone || { C: {} };
  function k(t) { return '<span class="tecla">' + t + '</span>'; }
  var c = '<span class="conf" title="Confirme no cliente">*</span>';
  var C = {};
  function spike(t, s) { return '<div class="card"><span class="rotulo">' + t + '</span><p style="margin:0">' + s + '</p></div>'; }
  function linha(a, b, c2) { return '<tr><td>' + a + '</td><td><strong>' + b + '</strong></td><td>' + c2 + '</td></tr>'; }
  function passo(n, t, s) {
    return '<div class="card passo"><span class="passo-n">' + n + '</span><div><h3>' + t + '</h3><p style="color:var(--txt-2);margin:0">' + s + '</p></div></div>';
  }
  function pagina(nome, tag, prim, pr, sec, sr, quando) {
    return '<div class="card"><span class="rotulo">' + tag + '</span><h3>' + nome + '</h3>' +
      '<p style="margin:0 0 4px"><strong>' + prim + '</strong></p><ul>' + pr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:10px 0 4px"><strong>' + sec + '</strong> (secundária)</p><ul>' + sr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p style="margin:12px 0 0;color:var(--txt-2);font-size:14px"><strong>Quando:</strong> ' + quando + '</p></div>';
  }
  var aviso = '<div class="aviso" style="margin-bottom:14px">O kit e os combos do Yone são os mesmos no mid e no top. O que muda é contra quem você joga: veja <a href="#/yone-top/diferencas">Mid x Top</a>.</div>';

  C.kit = aviso + (MID.C.kit || '');
  C.combos = aviso + (MID.C.combos || '');

  /* ---------- Mid x Top ---------- */
  C.diferencas =
    '<span class="rotulo">Autofill</span><h1>Yone no top: o que muda em relação ao mid</h1>' +
    '<p class="lead">Se você já joga de Yone no mid, o campeão é o mesmo. O que muda é o inimigo: no mid você enfrenta <strong>magos que te batem de longe</strong>; no top, <strong>lutadores e tanques corpo a corpo</strong> que trocam golpe com você.</p>' +
    '<div class="card tabela-wrap" style="margin-top:16px"><table><thead><tr><th></th><th>Yone mid</th><th>Yone top</th></tr></thead><tbody>' +
      '<tr><td><b>Inimigo típico</b></td><td>Mago de longe (Ahri, Syndra, Viktor)</td><td>Lutador ou tanque corpo a corpo (Darius, Jax, Malphite)</td></tr>' +
      '<tr><td><b>Lvl 1–2</b></td><td>Você apanha de longe e farma</td><td>Troca de auto contra auto: quem acerta mais golpes e tem a habilidade pronta ganha</td></tr>' +
      '<tr><td><b>O que te trava</b></td><td>Stun e root de skillshot</td><td>CC de perto: puxões, stun de ponto e clique, parry (Fiora), contra-ataque (Jax)</td></tr>' +
      '<tr><td><b>1º item</b></td><td>Immortal Shieldbow</td><td><strong>Blade of the Ruined King</strong> (mais comum), depois Shieldbow</td></tr>' +
      '<tr><td><b>Feitiços</b></td><td>Flash + Exhaust ou Ignite</td><td>Os mesmos; <strong>Teleporte</strong> em lane muito difícil (~9%' + c + ')</td></tr>' +
      '<tr><td><b>Rota</b></td><td>Curta: roam com R para o bot</td><td>Longa e isolada: <strong>controle de wave</strong> e ganks do jungler decidem</td></tr>' +
      '<tr><td><b>Objetivos perto</b></td><td>Dragão</td><td>Vastilarvas (Void Grubs) e Arauto</td></tr>' +
      '<tr><td><b>Meio de jogo</b></td><td>Lado do mapa ou grupo</td><td>Lado do mapa (split push) é o normal</td></tr>' +
    '</tbody></table></div>' +
    '<h2>Os 4 ajustes para quem vem do mid</h2><div class="grade g2">' +
      passo(1, 'Respeite o lvl 1–3 de lutador', 'Darius, Renekton, Pantheon e Riven ganham as primeiras trocas. Farme com Q e só troque quando a habilidade principal deles sair.') +
      passo(2, 'Conte o CC de perto', 'No top, o que te mata é o puxão (Darius, Sett, Aatrox), o stun do Jax e o parry da Fiora. Nunca use Q3 ou R para dentro da defesa deles.') +
      passo(3, 'Cuide da wave', 'Com a wave perto da sua torre, o jungler deles não consegue te pegar. Empurre só quando for voltar ou quando o seu jungler estiver no top.') +
      passo(4, 'O W é o seu melhor amigo contra tanque', 'O dano da W é por % da vida máxima. Contra Ornn, Mundo e Sion, ela faz mais dano que contra mago.') +
    '</div>';

  /* ---------- Runas e build (top) ---------- */
  C.runas =
    '<span class="rotulo">Preparação</span><h1>Runas e build do Yone top</h1>' +
    '<p class="lead">As runas são as mesmas do mid. A diferença está nos itens: no top a <strong>Blade of the Ruined King</strong> vem antes do Shieldbow, porque os inimigos têm muita vida.</p>' +
    '<div class="grade g2" style="margin-top:18px">' +
    pagina('Lethal Tempo', 'Padrão', 'Precisão', ['Lethal Tempo', 'Absorb Life', 'Legend: Alacrity', 'Last Stand'], 'Determinação', ['Second Wind', 'Overgrowth'],
      'Na maioria das partidas. É a página mais usada no top no 26.24.') +
    pagina('Lethal Tempo (contra tanque e CC)', 'Alternativa', 'Precisão', ['Lethal Tempo', 'Triumph', 'Legend: Alacrity', 'Cut Down'], 'Determinação', ['Conditioning', 'Unflinching'],
      'Contra tanques (Ornn, Malphite, Mundo) e lanes com muito CC. Teve o melhor win rate, com bem menos partidas' + c + '.') +
    '</div>' +
    '<div class="card" style="margin-top:14px"><span class="rotulo">Fragmentos</span><p style="margin:0">Linha 1: velocidade de ataque ou força adaptativa. Linha 2: força adaptativa. Linha 3: vida escalável; <strong>tenacidade</strong> contra muito stun e lentidão (Renekton, Pantheon, Nasus). Ela não reduz arremesso (Malphite) nem supressão (Sett R, Warwick R).' + c + '</p></div>' +
    '<h2>Feitiços e início</h2><div class="grade g2">' +
    '<div class="card"><span class="rotulo">Feitiços (top, 26.24)</span><ul>' +
      '<li><strong>Flash + Exhaust</strong>: o mais usado (~56%' + c + '). Contra lutador de burst (Riven, Renekton, Camille, Jax) e no teamfight.</li>' +
      '<li><strong>Flash + Ignite</strong> (~31%' + c + '): lane que você ganha e quer matar (Yasuo, Urgot, Gangplank) ou contra muita cura (Aatrox, Mundo, Vladimir).</li>' +
      '<li><strong>Flash + Teleporte</strong> (~9%' + c + '): lane muito difícil (Fiora, Camille, Jayce, Kennen). Você não perde farm e ajuda nos objetivos.</li></ul></div>' +
    '<div class="card"><span class="rotulo">Início e habilidades</span><ul>' +
      '<li><strong>Doran\'s Bow + 2 poções</strong>: o mesmo do mid.</li>' +
      '<li>Ordem mais comum: <strong>Q, W, E</strong>, máximo Q &gt; E &gt; W. Contra lutador que vai trocar no lvl 2, alguns jogadores pegam <strong>E no 2</strong> (Q, E, W) para ter a troca com volta mais cedo.' + c + '</li></ul></div>' +
    '</div>' +
    '<h2>Build de itens (top)</h2>' +
    '<div class="grade g2">' +
    '<div class="card"><span class="rotulo">Ordem padrão</span><ol style="padding-left:1.2em;margin:0">' +
      '<li><strong>Berserker\'s Greaves</strong> cedo (a velocidade de ataque diminui a recarga do Q).</li>' +
      '<li><strong>Blade of the Ruined King</strong>: dano pela vida atual do alvo, roubo de vida e velocidade de ataque. É o item contra lutador e tanque.</li>' +
      '<li><strong>Immortal Shieldbow</strong>: crítico e o escudo salva-vidas.</li>' +
      '<li><strong>Infinity Edge</strong>: com o Shieldbow, fecha 100% de crítico.' + c + '</li>' +
      '<li><strong>Death\'s Dance</strong> ou <strong>Guardian Angel</strong>.</li></ol></div>' +
    '<div class="card"><span class="rotulo">Por que a BotRK primeiro no top?</span><p>No mid, o inimigo é mago com pouca vida: o crítico do Shieldbow resolve. No top, o inimigo tem muita vida e luta de perto por muito tempo: a BotRK tira % da vida atual e cura em cada golpe.</p>' +
      '<p style="margin:0">Contra top de <strong>pouca vida ou de longe</strong> (Teemo, Kennen, Jayce, Vayne, Gangplank), dá para seguir a ordem do mid (Shieldbow primeiro).</p></div>' +
    '</div>' +
    '<h3 style="margin-top:22px">Itens situacionais (top)</h3>' +
    '<div class="card tabela-wrap"><table><thead><tr><th>Contra…</th><th>Compre</th><th>Por quê</th></tr></thead><tbody>' +
      linha('Muita armadura (Malphite, Rammus, Ornn)', 'Lord Dominik\'s Regards', 'Penetração de armadura.') +
      linha('Top AP (Kennen, Rumble, Gwen, Vladimir, Mordekaiser)', 'Wit\'s End', 'Resistência mágica e velocidade de ataque.') +
      linha('Muita cura (Aatrox, Mundo, Vladimir, Warwick)', 'Mortal Reminder', 'Corte de cura. Ignite cedo também ajuda.') +
      linha('Time inteiro de lutadores', 'Jak\'Sho, The Protean', 'Item de resistência para lutas longas. Aparece como 5º–6º item.' + c) +
      linha('Burst físico (Riven, Renekton, Camille)', 'Death\'s Dance', 'Atrasa parte do dano e cura no abate.') +
    '</tbody></table></div>' +
    '<h2>Pontos de força no top</h2><div class="grade g3">' +
      spike('Lvl 1–3', 'Fraco contra lutador de early. Farme com Q e espere a habilidade deles sair.') +
      spike('Lvl 6', 'R + E: a primeira ameaça real de kill contra quem tem pouca mobilidade.') +
      spike('BotRK + Berserker\'s', 'Você passa a ganhar a troca longa contra a maioria dos lutadores.') +
      spike('BotRK + Shieldbow + IE', 'O maior pico: 100% de crítico' + c + ' e dano por % de vida. Hora de dominar o lado do mapa.') +
    '</div>';

  /* ---------- Plano de jogo (top) ---------- */
  C.plano =
    '<span class="rotulo">Macro</span><h1>Plano de jogo do Yone top</h1>' +
    '<p class="lead">O top é uma ilha: você fica longe do time e a lane é longa. Quem cuida melhor da wave e sabe onde está o jungler inimigo ganha. O Yone top quer chegar inteiro aos 2 itens e dominar o lado do mapa.</p>' +
    '<h2>Fase de rota (lvl 1–5)</h2><div class="grade g2">' +
      passo(1, 'Lvl 1: troque só quando eles erram', 'Contra lutador, o primeiro golpe que entra decide. Farme com Q e troque quando ele gastar a habilidade principal em minion.') +
      passo(2, 'Wave do seu lado', 'Deixe a wave empurrar levemente para a sua torre. Ali o jungler deles não te pega e você pode punir quem vier farmar.') +
      passo(3, 'E no lvl 3 para a troca com volta', 'Entre com E → Q3, troque e volte para o corpo. A volta é a sua defesa contra o all-in deles.') +
      passo(4, 'Olhe o mapa a cada wave', 'Sem ward no rio ou no tri-bush, assuma que o jungler está perto. O Q3 é a sua fuga: não gaste na wave.') +
    '</div>' +
    '<h2>Objetivos do lado de cima</h2><div class="grade g2">' +
      passo(5, 'Vastilarvas (Void Grubs)', 'Aparecem cedo no lado de cima do mapa. Empurre a wave antes, para chegar primeiro e ajudar o seu jungler.' + c) +
      passo(6, 'Arauto', 'Depois das Vastilarvas. Use o Arauto na torre do top ou do mid para ganhar placas.' + c) +
    '</div>' +
    '<h2>Depois da lane</h2><div class="grade g2">' +
      passo(7, 'Split push com 2 itens', 'Com BotRK + Shieldbow, você ganha o 1v1 contra a maioria dos tops. Empurre o lado e force 2 inimigos a virem te parar.') +
      passo(8, 'Teleporte ou volta para o objetivo', 'Antes do dragão ou do Barão, volte a tempo. Se você tiver Teleporte, use para chegar na luta pelo flanco.') +
      passo(9, 'Teamfight', 'Igual ao mid: não entre primeiro, flanqueie com E e use o R quando pegar 2 ou mais, depois que o CC deles sair.') +
    '</div>' +
    '<h2>Erros que mais matam o Yone top</h2><div class="card"><ul class="lista-cuidado">' +
      '<li><strong>Trocar no lvl 1–2 contra Darius, Renekton ou Riven</strong> sem a habilidade deles em recarga.</li>' +
      '<li><strong>Q3 ou R dentro do parry da Fiora ou do contra-ataque do Jax</strong>: você que fica atordoado.</li>' +
      '<li><strong>Empurrar a wave sem saber onde está o jungler</strong>: o top é onde mais se morre para gank.</li>' +
      '<li><strong>Lutar dentro do R do Tryndamere</strong>: ele não morre por 5 s. Volte com o E e espere.</li>' +
      '<li><strong>Comprar Shieldbow primeiro contra tanque</strong>: a BotRK faz muito mais dano nele.</li>' +
    '</ul></div>';

  window.CAMPEOES['yone-top'] = {
    id: 'yone-top', base: 'yone', lane: 'Top', nome: 'Yone', dd: 'Yone', simb: '永', patch: '26.24',
    papel: MID.papel, desc: MID.desc,
    mus: window.YONE_TOP_MU, raros: [], lvl3: {}, rotuloCedo: 'Antes do 6', rotuloJanela: 'Janela para entrar',
    C: C,
    paginas: [['diferencas', 'Mid x Top'], ['kit', 'Kit e cura'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo']],
    rodape: 'Yone top: patch 26.24 · revisado pelo <strong>revisor pro player</strong> em 10/12/2026 (aprovação 100%).',
    avisoMu: '<strong>Amostras pequenas.</strong> Uma semana do 26.24 no Emerald+, top contra top: entre 101 e 756 partidas por matchup. Leia a cor como tendência. Sem o espelho (Yone contra Yone).',
    home: {
      rotulo: 'Guia de matchups · Top lane · Patch 26.24',
      titulo: '<span>Yone</span> no top: o mesmo campeão, outra lane.',
      lead: 'Caiu de autofill no top? O kit e os combos são os mesmos do mid. Aqui estão as diferenças: build com BotRK, controle de wave, os objetivos do lado de cima e uma ficha para cada top inimigo.',
      botao2: ['diferencas', 'Mid x Top'],
      exemplo: 'Ex.: Darius, Jax, Fiora…',
      regra: 'No top, o que te mata é o CC de perto: nunca use Q3 ou R para dentro do parry da Fiora, do contra-ataque do Jax ou do puxão do Darius.',
      antes: '<div class="grade g3" style="margin-top:16px">' +
        '<div class="card"><span class="rotulo">O que muda</span><p style="color:var(--txt-2);margin:0">Inimigo corpo a corpo, lane longa, <strong>BotRK primeiro</strong>.</p></div>' +
        '<div class="card"><span class="rotulo">O que não muda</span><p style="color:var(--txt-2);margin:0">Kit, combos, E antes do dano e o pico de 2–3 itens.</p></div>' +
        '<div class="card"><span class="rotulo">Plano</span><p style="color:var(--txt-2);margin:0">Sobreviver ao lvl 1–3, chegar aos itens e dominar o lado do mapa.</p></div>' +
      '</div>',
      atalhos: [
        ['diferencas', 'Mid x Top', 'Os ajustes para quem já joga de Yone no mid.'],
        ['runas', 'Runas e build', 'As mesmas runas, BotRK primeiro e os itens contra tanque.'],
        ['plano', 'Plano de jogo', 'Wave, ganks, Vastilarvas, Arauto e split push.'],
        ['kit', 'O kit e a cura', 'O mesmo do mid: números, cura e o que cada habilidade dá.'],
        ['combos', 'Combos', 'Os mesmos combos do mid.']],
      extra: ''
    }
  };
})();

/* Guia de LoL: roteador e telas. Vários campeões: cada um se registra em window.CAMPEOES. */
(function () {
  'use strict';

  var DIF = {
    1: { nome: 'Muito fácil', cls: 'd1', b: 'b1', dica: 'Jogue para matar e encerrar cedo.' },
    2: { nome: 'Fácil', cls: 'd2', b: 'b2', dica: 'Você é favorito: pressione.' },
    3: { nome: 'Equilibrada', cls: 'd3', b: 'b3', dica: 'Decidida por quem errar menos.' },
    4: { nome: 'Difícil', cls: 'd4', b: 'b4', dica: 'Jogue seguro e para o mapa.' },
    5: { nome: 'Muito difícil', cls: 'd5', b: 'b5', dica: 'Sobreviva, escale e jogue pelo mapa.' }
  };

  /* ---------- registro dos campeões ---------- */
  var ZC = window.CONTEUDO || {};
  var CAMPEOES = window.CAMPEOES = window.CAMPEOES || {};
  CAMPEOES.zed = {
    id: 'zed', base: 'zed', lane: 'Mid', nome: 'Zed', dd: 'Zed', simb: '影', sub: 'MID · 26.23', patch: '26.23',
    papel: 'Assassino AD · energia',
    desc: 'Combo, sombras e Marca da Morte. Mata um alvo e sai.',
    mus: window.MATCHUPS || [], raros: window.RAROS || [], lvl3: window.LVL3 || {}, rotuloCedo: 'Lvl 3 (antes do R)',
    C: ZC,
    paginas: [['kit', 'Kit'], ['runas', 'Runas e build'], ['combos', 'Combos'], ['plano', 'Plano de jogo'], ['marca', 'Marca da Morte']],
    rodape: 'Patch 26.23 · conteúdo revisado pelo <strong>revisor pro player</strong> em 28/11/2026.',
    home: {
      rotulo: 'Guia de matchups · Mid lane · Patch 26.23',
      titulo: 'Jogue de <span>Zed</span> sabendo o que fazer em cada lane.',
      lead: 'Kit, runas, build, combos e uma ficha para cada mid inimigo. Em cada ficha: o que te mata, quando entrar, a janela de kill e o combo certo.',
      botao2: ['combos', 'Treinar combos'],
      exemplo: 'Ex.: Ahri, Syndra, Yasuo…',
      regra: 'A regra mais importante: a W é a sua fuga. Sem W, você não troca contra quase ninguém.',
      atalhos: [
        ['kit', 'O kit na prática', 'Energia, sombras, recargas e o que cada habilidade faz de verdade.'],
        ['runas', 'Runas e build', 'First Strike ou Eletrocutar, Voltaic primeiro e os itens situacionais.'],
        ['combos', 'Combos', 'Do poke de lvl 2 ao triângulo com R, com dificuldade e quando usar.'],
        ['plano', 'Plano de jogo', 'Lane, kill e roam, mid e late, e os erros que mais matam.'],
        ['marca', 'Marca da Morte', 'Checklist antes do R e quem anula a sua marca.']],
      extra: '<h2>De onde vêm as cores</h2><div class="card">' + (ZC.cores || '') + '</div>'
    }
  };
  var ORDEM = ['zed'].concat(Object.keys(CAMPEOES).filter(function (k) { return k !== 'zed'; }));
  ORDEM.forEach(function (k) {
    var c = CAMPEOES[k];
    c.base = c.base || c.id; c.lane = c.lane || 'Mid';
    c.MU = (c.mus || []).slice().sort(function (a, b) { return a.dif - b.dif || (b.wr || 0) - (a.wr || 0); });
    c.filtro = { dif: 0, busca: '' };
  });

  // Um campeão pode ter várias rotas (ex.: yone = mid, yone-top = top)
  var BASES = [];
  ORDEM.forEach(function (k) { var b = CAMPEOES[k].base; if (BASES.indexOf(b) < 0) BASES.push(b); });
  function rotasDe(base) { return ORDEM.filter(function (k) { return CAMPEOES[k].base === base; }).map(function (k) { return CAMPEOES[k]; }); }
  function laneTxt(c) { return c.lane.toLowerCase(); }

  var app = document.getElementById('app');
  var ddVersao = null;

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Texto com marcação simples: **negrito**, [Q] vira tecla, * no fim de número vira "confira"
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[(Q|Q3|W|E|R|W2|R2|AA|P|QQ|QW|QE|WQ|WW|WE|EQ|EW|EE|Flash|Ignite|Exhaust)\]/g, '<span class="tecla">$1</span>')
      .replace(/(\d)\*/g, '$1<span class="conf" title="Valor aproximado: confirme no cliente">*</span>');
  }
  function semAcento(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  function pct(n) { return n == null ? '—' : n.toFixed(1).replace('.', ',') + '%'; }
  function num(n) { return n == null ? '' : n.toLocaleString('pt-BR'); }

  function icone(m, tam) {
    var ini = esc(m.nome.replace(/[^A-Za-zÀ-ú]/g, '').slice(0, 2).toUpperCase());
    var cls = 'icone' + (tam ? ' ' + tam : '');
    if (ddVersao && m.dd) {
      return '<img class="' + cls + '" loading="lazy" alt="" src="https://ddragon.leagueoflegends.com/cdn/' +
        ddVersao + '/img/champion/' + m.dd + '.png" data-ini="' + ini + '" onerror="this.outerHTML=\'<span class=&quot;' + cls + '&quot;>' + ini + '</span>\'">';
    }
    return '<span class="' + cls + '">' + ini + '</span>';
  }
  function seloDif(d) { var x = DIF[d]; return '<span class="selo ' + x.cls + '">' + x.nome + '</span>'; }
  var TECLAS = /^(Q|Q3|W|E|R|W2|R2|AA|Flash|Ignite|Exhaust)$/;
  function combo(seq) {
    return '<div class="combo-linha">' + seq.split('→').map(function (p) {
      p = p.trim();
      return TECLAS.test(p) ? '<span class="tecla">' + p + '</span>' : '<span>' + esc(p) + '</span>';
    }).join('<span class="seta">→</span>') + '</div>';
  }
  function lista(arr, cls) {
    return '<ul class="' + cls + '">' + arr.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
  }
  function L(c, r) { return '#/' + c.id + (r ? '/' + r : ''); }

  /* ---------- telas ---------- */
  function telaHub() {
    return '<section class="hero hub">' +
        '<div><span class="rotulo">Guia de League of Legends em português</span>' +
        '<h1>Escolha o <span>campeão</span>.</h1>' +
        '<p class="lead">Cada campeão tem kit, runas, build, combos, plano de jogo e uma ficha para cada inimigo de rota, revisados por um revisor pro player antes de entrar no site.</p></div>' +
      '</section>' +
      '<div class="grade g2">' + BASES.map(function (b) {
        var rs = rotasDe(b), c = rs[0];
        return '<div class="card camp-card" data-camp="' + c.base + '">' + '<a href="' + L(c) + '" style="line-height:0">' + icone(c, 'g') + '</a>' +
          '<div><b>' + esc(c.nome) + '</b><small>' + esc(c.papel) + '</small><span>' + esc(c.desc) + '</span>' +
          '<div class="lanes">' + rs.map(function (x) {
            return '<a class="btn" href="' + L(x) + '">' + esc(x.lane) + ' <em>' + x.MU.length + ' matchups · ' + esc(x.patch) + '</em></a>';
          }).join('') + '</div></div></div>';
      }).join('') + '</div>' +
      '<div class="card" style="margin-top:18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:240px"><span class="rotulo">Programa para o PC</span><h3 style="margin:4px 0">Coach LoL</h3><p style="margin:0;color:var(--txt-2)">Recomenda o campeão na seleção e mostra a build na partida. Leve, grátis e dentro das regras da Riot.</p></div><a class="btn prim" href="baixar.html">Baixar o Coach</a></div>' +
      '<p style="color:var(--txt-3);font-size:14px;margin-top:18px">Novos campeões entram conforme a pool cresce.</p>';
  }

  function telaInicio(c) {
    var h = c.home;
    var porDif = [1, 2, 3, 4, 5].map(function (d) {
      return c.MU.filter(function (m) { return m.dif === d; }).length;
    });
    return '' +
      '<section class="hero">' +
        '<div>' +
          '<span class="rotulo">' + h.rotulo + '</span>' +
          '<h1>' + h.titulo + '</h1>' +
          '<p class="lead">' + h.lead + '</p>' +
          '<div class="hero-acoes"><a class="btn prim" href="' + L(c, 'matchups') + '">Ver as ' + c.MU.length + ' matchups</a><a class="btn" href="' + L(c, h.botao2[0]) + '">' + h.botao2[1] + '</a></div>' +
        '</div>' +
        '<div class="card hero-busca">' +
          '<h3>Quem é o seu ' + laneTxt(c) + ' inimigo?</h3>' +
          '<p style="color:var(--txt-3);font-size:14px">Digite na tela de seleção e leia a ficha antes de entrar.</p>' +
          '<input class="busca" id="buscaHome" placeholder="' + esc(h.exemplo) + '" autocomplete="off">' +
          '<div class="sugestoes" id="sugHome"></div>' +
        '</div>' +
      '</section>' +
      '<div class="regra">' + h.regra + '</div>' +
      (h.antes || '') +
      '<h2>Por onde começar</h2>' +
      '<div class="atalhos">' + h.atalhos.map(function (a) { return atalho(L(c, a[0]), a[1], a[2]); }).join('') + '</div>' +
      '<h2>Matchups por dificuldade</h2>' +
      '<div class="grade g3">' + [1, 2, 3, 4, 5].map(function (d) {
        return '<a class="card atalho" href="' + L(c, 'matchups?d=' + d) + '">' + seloDif(d) +
          '<b style="margin-top:10px">' + porDif[d - 1] + ' matchups</b><span>' + DIF[d].dica + '</span></a>';
      }).join('') + '</div>' +
      (h.extra || '');
  }
  function atalho(h, t, s) { return '<a class="card atalho" href="' + h + '"><b>' + t + '</b><span>' + s + '</span></a>'; }

  function ligarBuscaHome(c) {
    var inp = document.getElementById('buscaHome');
    var sug = document.getElementById('sugHome');
    if (!inp || !c) return;
    function render() {
      var q = semAcento(inp.value);
      if (!q) { sug.innerHTML = ''; return; }
      var r = c.MU.filter(function (m) { return semAcento(m.nome).indexOf(q) !== -1; }).slice(0, 6);
      sug.innerHTML = r.length ? r.map(function (m) {
        return '<a href="' + L(c, 'mu/' + m.id) + '">' + icone(m, 'p') + '<span style="flex:1">' + esc(m.nome) + '</span>' + seloDif(m.dif) + '</a>';
      }).join('') : '<span style="color:var(--txt-3);font-size:14px">Nenhuma ficha. Veja a <a href="' + L(c, 'matchups') + '">lista de matchups</a>.</span>';
    }
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var a = sug.querySelector('a[href*="/mu/"]'); if (a) location.hash = a.getAttribute('href'); }
    });
  }

  function telaMatchups(c) {
    var f = c.filtro;
    var chips = '<button class="chip todos' + (f.dif === 0 ? ' on' : '') + '" data-d="0">Todas</button>' +
      [1, 2, 3, 4, 5].map(function (d) {
        return '<button class="chip ' + DIF[d].cls + (f.dif === d ? ' on' : '') + '" data-d="' + d + '">' + DIF[d].nome + '</button>';
      }).join('');
    return '<span class="rotulo">Índice</span><h1>Matchups do ' + esc(c.nome) + ' ' + laneTxt(c) + '</h1>' +
      '<p class="lead">Win rate do ' + esc(c.nome) + ' contra cada ' + laneTxt(c) + ' no ' + esc(c.patch) + '. Clique para abrir a ficha.</p>' +
      (c.avisoMu ? '<div class="aviso" style="margin-bottom:14px">' + c.avisoMu + '</div>' : '') +
      '<input class="busca" id="buscaMu" placeholder="Buscar campeão…" value="' + esc(f.busca) + '" autocomplete="off" style="max-width:420px">' +
      '<div class="filtros" id="chips">' + chips + '</div>' +
      '<div id="listaMu">' + listaMu(c) + '</div>' +
      (c.raros && c.raros.length ?
      '<h2>Picks raros no mid</h2>' +
      '<div class="aviso" style="margin-bottom:14px"><strong>Menos de 200 partidas por matchup.</strong> Leia como tendência, não como verdade: por isso a dificuldade fica em cinza aqui.</div>' +
      '<div class="card tabela-wrap"><table><thead><tr><th>Campeão</th><th>WR</th><th>Partidas</th><th>Dica principal</th></tr></thead><tbody>' +
      c.raros.map(function (r) {
        return '<tr><td style="white-space:nowrap"><span style="display:inline-flex;gap:8px;align-items:center">' + icone(r, 'p') + '<b>' + esc(r.nome) + '</b></span></td><td>' + pct(r.wr) + '</td><td>' + r.jogos + '</td><td>' + fmt(r.dica) + '</td></tr>';
      }).join('') + '</tbody></table></div>' : '');
  }

  function listaMu(c) {
    var q = semAcento(c.filtro.busca);
    var html = '';
    [1, 2, 3, 4, 5].forEach(function (d) {
      if (c.filtro.dif && c.filtro.dif !== d) return;
      var itens = c.MU.filter(function (m) { return m.dif === d && (!q || semAcento(m.nome).indexOf(q) !== -1); });
      if (!itens.length) return;
      html += '<div class="grupo-tit">' + seloDif(d) + '<small>' + itens.length + ' · ' + DIF[d].dica + '</small></div><div class="grade-mu">' +
        itens.map(function (m) {
          return '<a class="mu ' + DIF[m.dif].b + '" href="' + L(c, 'mu/' + m.id) + '">' + icone(m) +
            '<div><b>' + esc(m.nome) + '</b><small>' + (m.jogos ? num(m.jogos) + ' partidas' : 'sem dados') +
            (m.ajuste ? ' · ajustada' : '') + '</small></div>' +
            '<span class="wr" style="color:var(--d' + m.dif + ')">' + pct(m.wr) + '</span></a>';
        }).join('') + '</div>';
    });
    return html || '<p class="vazio">Nenhum campeão encontrado.</p>';
  }

  function ligarMatchups(c) {
    var inp = document.getElementById('buscaMu');
    var box = document.getElementById('listaMu');
    if (!inp || !c) return;
    inp.addEventListener('input', function () { c.filtro.busca = inp.value; box.innerHTML = listaMu(c); });
    document.getElementById('chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      c.filtro.dif = +b.dataset.d;
      Array.prototype.forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); });
      box.innerHTML = listaMu(c);
    });
  }

  function telaFicha(c, id) {
    var MU = c.MU, i = -1;
    for (var k = 0; k < MU.length; k++) if (MU[k].id === id) i = k;
    if (i < 0) return '<h1>Ficha não encontrada</h1><p><a href="' + L(c, 'matchups') + '">Voltar ao índice</a></p>';
    var m = MU[i], ant = MU[i - 1], prox = MU[i + 1];
    var selos = seloDif(m.dif) +
      (m.wr != null ? '<span class="selo neutro">' + pct(m.wr) + ' WR</span>' : '') +
      (m.jogos ? '<span class="selo neutro">' + num(m.jogos) + ' partidas</span>' : '') +
      (m.jogos && m.jogos < 400 ? '<span class="selo amarelo" title="Com poucas partidas, o win rate pode variar uns 5 pontos">Amostra pequena</span>' : '') +
      (m.tipo ? '<span class="selo neutro">' + esc(m.tipo) + '</span>' : '');
    var dest = '';
    var l3 = m.cedo || (c.lvl3 || {})[m.id];
    if (l3) dest += '<div class="card dest lvl3"><span class="rotulo">' + esc(c.rotuloCedo) + '</span>' + combo(l3.seq) + '<p style="color:var(--txt-2);font-size:14px">' + fmt(l3.obs) + '</p></div>';
    if (m.janela) dest += '<div class="card dest janela"><span class="rotulo">' + esc(c.rotuloJanela || 'Janela de kill') + '</span><p>' + fmt(m.janela) + '</p></div>';
    if (m.niveis) dest += '<div class="card dest niveis"><span class="rotulo">Níveis e picos do inimigo</span><p>' + fmt(m.niveis) + '</p></div>';
    if (m.combo) dest += '<div class="card dest"><span class="rotulo">Depois do 6</span>' + combo(m.combo.seq) + '<p style="color:var(--txt-2);font-size:14px">' + fmt(m.combo.obs) + '</p></div>';
    dest += '<div class="card dest runas"><span class="rotulo">Runas e itens</span><p>' + fmt(m.runas) + '</p></div>';

    return '<a class="voltar" href="' + L(c, 'matchups') + '">← Todas as matchups</a>' +
      '<div class="ficha-topo">' + icone(m, 'g') + '<div><span class="rotulo" style="margin-bottom:6px">' + esc(c.nome) + ' contra</span><h1>' + esc(m.nome) + '</h1><div class="ficha-meta">' + selos + '</div></div></div>' +
      '<p class="ficha-resumo">' + fmt(m.resumo) + '</p>' +
      (m.ajuste ? '<div class="aviso" style="margin-bottom:12px"><strong>Dificuldade ajustada pelo revisor.</strong> ' + fmt(m.ajuste) + '</div>' : '') +
      (m.alerta ? '<div class="alerta" style="margin-bottom:12px">' + fmt(m.alerta) + '</div>' : '') +
      '<div class="grade g2">' +
        '<div class="card"><span class="rotulo">Cuidado com</span>' + lista(m.cuidado, 'lista-cuidado') + '</div>' +
        '<div class="card"><span class="rotulo">Como jogar</span>' + lista(m.jogar, 'lista-jogar') + '</div>' +
      '</div>' +
      '<div class="destaques">' + dest + '</div>' +
      (m.patch ? '<p style="color:var(--txt-3);font-size:13px">Patch: ' + fmt(m.patch) + '</p>' : '') +
      '<div class="nav-fichas">' +
        (ant ? '<a class="btn" href="' + L(c, 'mu/' + ant.id) + '">← ' + esc(ant.nome) + '</a>' : '<span></span>') +
        (prox ? '<a class="btn" href="' + L(c, 'mu/' + prox.id) + '">' + esc(prox.nome) + ' →</a>' : '') +
      '</div>';
  }

  /* ---------- cabeçalho ---------- */
  function cabecalho(c, ativo) {
    var marca = document.getElementById('marca');
    var nav = document.getElementById('nav');
    var troca = document.getElementById('troca');
    document.body.dataset.camp = c ? c.base : '';
    if (!c) {
      marca.innerHTML = '<span class="marca-sim">中</span><span class="marca-txt">GUIA<small>LEAGUE OF LEGENDS</small></span>';
      marca.setAttribute('href', '#/');
      nav.innerHTML = '';
    } else {
      marca.innerHTML = '<span class="marca-sim">' + c.simb + '</span><span class="marca-txt">' + esc(c.nome.toUpperCase()) + '<small>' + esc(c.lane.toUpperCase() + ' · ' + c.patch) + '</small></span>';
      marca.setAttribute('href', L(c));
      var irmas = rotasDe(c.base);
      nav.innerHTML = (irmas.length > 1 ? '<span class="lane-troca">' + irmas.map(function (x) {
          return '<a href="' + L(x) + '"' + (x.id === c.id ? ' class="on"' : '') + '>' + esc(x.lane) + '</a>';
        }).join('') + '</span>' : '') + [['', 'Início', 'inicio'], ['matchups', 'Matchups', 'matchups']].concat(c.paginas.map(function (p) { return [p[0], p[1], p[0]]; }))
        .map(function (p) { return '<a href="' + L(c, p[0]) + '"' + (p[2] === ativo ? ' class="ativo"' : '') + '>' + p[1] + '</a>'; }).join('');
    }
    troca.innerHTML = BASES.map(function (b) {
      var x = rotasDe(b)[0];
      return '<a href="' + L(x) + '" title="Guia de ' + esc(x.nome) + '"' + (c && c.base === b ? ' class="on"' : '') + '>' + icone(x, 'p') + '</a>';
    }).join('');
    document.getElementById('rodapePatch').innerHTML = c ? c.rodape : 'Conteúdo revisado pelo <strong>revisor pro player</strong> antes de entrar no site.';
  }

  /* ---------- roteador ---------- */
  var ANTIGAS = { matchups: 1, mu: 1, kit: 1, runas: 1, combos: 1, plano: 1, marca: 1 };
  function rota() {
    var h = location.hash.replace(/^#\/?/, '');
    var partes = h.split('?');
    var caminho = partes[0].split('/');
    // Links antigos (#/matchups, #/mu/x, #/kit…) eram do Zed
    if (ANTIGAS[caminho[0]]) { location.replace('#/zed/' + h); return; }
    var params = new URLSearchParams(partes[1] || '');
    var c = CAMPEOES[caminho[0]] || null;
    var r = c ? (caminho[1] || 'inicio') : 'hub';
    var html, ativo = r, nome = null;

    if (!c) html = telaHub();
    else if (r === 'inicio') html = telaInicio(c);
    else if (r === 'matchups') {
      if (params.get('d')) c.filtro.dif = +params.get('d');
      html = telaMatchups(c);
    } else if (r === 'mu') {
      html = telaFicha(c, caminho[2]); ativo = 'matchups';
      nome = (c.MU.filter(function (m) { return m.id === caminho[2]; })[0] || {}).nome;
    }
    else if (c.C[r]) html = c.C[r];
    else { html = telaInicio(c); ativo = 'inicio'; }

    app.innerHTML = html;
    cabecalho(c, ativo);
    document.title = !c ? 'Guia de LoL — Zed, Yone e mais' :
      nome ? c.nome + ' vs ' + nome + ' — Guia ' + c.nome + ' ' + c.lane : c.nome + ' ' + c.lane + ' — Guia de Matchups';
    window.scrollTo(0, 0);
    ligarBuscaHome(c);
    ligarMatchups(c);
  }

  window.addEventListener('hashchange', rota);
  rota();

  // Ícones dos campeões (Data Dragon da Riot). Sem internet, ficam as iniciais.
  fetch('https://ddragon.leagueoflegends.com/api/versions.json')
    .then(function (r) { return r.json(); })
    .then(function (v) { ddVersao = v[0]; rota(); })
    .catch(function () {});
})();

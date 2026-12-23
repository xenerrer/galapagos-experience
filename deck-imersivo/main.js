/* Galapagos Experience · LP 1
   Lê content.js, monta a página e liga as animações.
   Para trocar textos/imagens/números NÃO é preciso mexer aqui: use content.js. */
(function () {
  var C = window.GE_CONTEUDO;
  var BASE = window.GE_BASE || '';   /* versões em subpastas (ex.: /apresentacao/) usam os mesmos arquivos da raiz */
  if (!C) { document.getElementById('app').textContent = 'content.js não encontrado.'; return; }

  var qs = new URLSearchParams(location.search);
  var PRINT = qs.has('print');
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STATIC = PRINT || REDUCED;
  if (PRINT) {
    document.documentElement.classList.add('print');
    document.documentElement.style.setProperty('--svh', ((parseFloat(qs.get('vh')) || 900) / 100) + 'px');
    var pw = qs.get('pw'), ph = qs.get('ph');
    if (pw && ph) {
      var st = document.createElement('style');
      st.textContent = '@page{size:' + pw + 'px ' + ph + 'px;margin:0}html,body{width:' + pw + 'px;height:' + ph + 'px;overflow:hidden}';
      document.head.appendChild(st);
    }
  }

  var CENAS = window.GE_CENAS || {};
  var ANIM = !STATIC && typeof gsap !== 'undefined';
  if (ANIM) document.documentElement.classList.add('anim');
  /* modo leve (celular e tablet): fotos sem WebGL, rolagem nativa, menos animação presa à rolagem e cenas mais curtas */
  var LEVE = ANIM && (window.innerWidth < 820 || window.matchMedia('(hover: none)').matches);
  if (LEVE) document.documentElement.classList.add('leve');
  /* celular: a altura da tela fica congelada. Em alguns navegadores (Chrome no iPhone, abas dentro de aplicativos) a unidade "vh"
     muda quando a barra de endereço some e volta, e a página inteira pulava durante a rolagem. Só recalcula se a largura mudar (celular girado). */
  if (LEVE) (function () {
    var L = 0, raiz = document.documentElement, sonda = document.createElement('div'); sonda.style.cssText = 'position:fixed;left:0;top:0;width:0;visibility:hidden;pointer-events:none';
    var medida = function (h) { sonda.style.height = h; return sonda.offsetHeight; };
    var congelar = function () {
      var w = window.innerWidth; if (w === L) return; L = w;
      raiz.appendChild(sonda); var ih = window.innerHeight, s = medida('100svh') || ih, l = medida('100lvh') || ih; raiz.removeChild(sonda);
      s = Math.min(s, ih); if (l - s < 24 && ih > w) l = Math.max(l, Math.min(window.screen.height || l, Math.round(s * 1.17)));   /* navegador que não separa as duas alturas: reserva a sobra da barra */
      raiz.style.setProperty('--svh', s / 100 + 'px'); raiz.style.setProperty('--lvh', l / 100 + 'px'); raiz.style.setProperty('--barra', l - s + 'px');
    };
    congelar(); window.addEventListener('resize', congelar);
  })();

  /* ---------- helpers ---------- */
  function fmt(v, d) { return Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function attr(s) { return String(s == null ? '' : s).replace(/"/g, '&quot;'); }
  function paras(a) { return (a || []).map(function (p) { return '<p>' + p + '</p>'; }).join(''); }
  function initials(n) {
    var p = String(n).replace(/\(.*?\)/g, '').trim().split(/\s+/);
    return ((p[0] || '')[0] || '') + ((p[1] || '')[0] || '');
  }
  function parseSeg(s) {
    var x = String(s).toLowerCase().replace(',', '.');
    var n = parseFloat(x) || 0;
    if (/mi\b/.test(x)) return n * 1e6;
    if (/mil/.test(x)) return n * 1e3;
    return n;
  }
  function num(n) {
    return '<span class="num" data-to="' + n.valor + '" data-d="' + (n.casas || 0) + '">' +
      (n.prefixo ? '<span class="p">' + n.prefixo + '</span>' : '') + '<span class="v">' + fmt(n.valor, n.casas) + '</span>' +
      (n.sufixo ? '<span class="u">' + n.sufixo + '</span>' : '') + '</span>';
  }
  function parImg(src, speed, cls) {
    return '<div class="pw ' + (cls || '') + '"><div class="pz"><img class="par" data-speed="' + (speed || 0.12) + '" src="' + attr(src) + '" alt="" loading="lazy" decoding="async"></div></div>';
  }

  /* ---------- seções ---------- */
  /* ---------- palcos imersivos (foto real + profundidade) ---------- */
  var ALTA = window.innerHeight / window.innerWidth > 1.05;
  /* cada palavra vira um bloco com um marcador da linha de base: é o que permite desenhar o título dentro da foto */
  function palavras(html) {
    var t = document.createElement('div'); t.innerHTML = html;
    (function anda(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (k) {
        if (k.nodeType === 3) {
          var f = document.createDocumentFragment();
          k.nodeValue.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; w.appendChild(document.createTextNode(p));
            var b = document.createElement('i'); b.className = 'bl'; w.appendChild(b); f.appendChild(w);
          });
          n.replaceChild(f, k);
        } else if (k.nodeType === 1 && k.tagName !== 'BR') anda(k);
      });
    })(t);
    return t.innerHTML;
  }
  function palcoBase(id, extra) {
    var c = CENAS[id] || {}, q = (ALTA && c.alta ? c.alta : c.larga) || {};
    var mini = q.mini ? ' style="background:url(' + q.mini + ') center/cover no-repeat"' : '';   /* miniatura desfocada da foto: aparece na hora, enquanto a foto baixa */
    return '<img class="st-plate" src="' + attr(GE_u(c.img + (ALTA && c.alta ? '-m' : '') + '.webp')) + '" alt=""' + (extra || '') + mini + '><canvas class="st-gl" aria-hidden="true"></canvas>';
  }
  /* borda em forma de serra: a seção seguinte sobe por cima da cena */
  /* Transição orgânica entre seções: a seção de baixo sobe com uma borda de "costa" irregular, com baías, penínsulas e ilhas,
     como um mapa. A forma é sorteada (cada transição é diferente) e um filtro de ruído (feTurbulence) rói as bordas. */
  var RISE_N = 0;
  function rnd(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* linha de crista suave: soma de quatro ondas de escalas diferentes (sem ilhas soltas e sem filtro, que pesa no Safari) */
  function costa(r, base, amp) {
    var F = [1 / 300, 1 / 130, 1 / 60, 1 / 26], A = [1, .5, .26, .12], P = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28], pts = [], x, k;
    for (x = -140; x <= 1580; x += 22) { var y = base; for (k = 0; k < 4; k++) y += amp * A[k] * Math.sin(x * F[k] + P[k]); pts.push([x, y]); }
    var d = 'M-140,520 L-140,' + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i]; d += ' Q' + a[0] + ',' + a[1].toFixed(1) + ' ' + ((a[0] + b[0]) / 2) + ',' + ((a[1] + b[1]) / 2).toFixed(1); }
    return d + ' L1580,' + pts[pts.length - 1][1].toFixed(1) + ' L1580,520 Z';
  }
  function subida() {
    var r = rnd(7 + ++RISE_N * 101);
    return '<svg class="rise" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><g>' +
      '<path class="rb" d="' + costa(r, 96, 30) + '"/>' +
      '<path class="rf" d="' + costa(r, 134, 26) + '"/></g></svg>';
  }

  /* cena com o título no céu: ele nasce de trás do terreno quando a cena chega e se põe quando a câmera avança */
  function cenaCeu(id, ancora, titulo, o) {
    o = o || {};
    var c = CENAS[id] || {}, noite = c.letra === 'clara';
    return '<div class="stage ceu' + (noite ? ' noite' : '') + (o.cls ? ' ' + o.cls : '') + '" id="' + ancora + '" data-palco="' + id + '" data-coreo="ceu"' + (o.fica ? ' data-fica="1"' : '') +
      ' style="--viagem:' + (LEVE ? (o.fica ? .3 : (o.viagemLeve || 1.35)) : (o.fica ? .6 : (o.viagem || 1.6))) + '"><div class="st-pin"><div class="st-view">' +
      palcoBase(id, ' loading="lazy"') +
      '<div class="cx-tit" data-tit>' + (o.kicker ? '<p class="cx-kick">' + o.kicker + '</p>' : '') +
        '<h2 class="st-type" data-camada="0">' + palavras(titulo) + '</h2>' + (o.apos || '') + '</div>' +
      ((c.larga || {}).recorte ? '<img class="st-frente" src="' + attr(GE_u(c.img + (ALTA && c.alta ? '-m' : '') + '-f.webp')) + '" alt="" loading="lazy" decoding="async" aria-hidden="true">' : '') +   /* recorte do terreno, por cima do título: ele desce atrás da serra */
      (o.extra || '') +
    '</div></div></div>';
  }

  function hero() {
    var m = C.marca, c = C.capa, par = m.parceira && m.parceira.logo;
    return '<header class="stage capa" id="topo" data-palco="capa" style="--viagem:' + (LEVE ? 1.5 : 1.8) + '"><div class="st-pin">' +
      palcoBase('capa', ' fetchpriority="high"') + '<div class="capa-luz" aria-hidden="true"></div>' +
      '<div class="capa-ceu"><div class="capa-marcas">' +
        '<div class="capa-logos' + (par ? '' : ' so') + '"><img class="logo-ge" src="' + attr(m.logo) + '" alt="Galapagos Experience">' +
          (par ? '<span class="plus" aria-hidden="true">+</span><img class="logo-par" src="' + attr(m.parceira.logo) + '" alt="' + attr(m.parceira.nome) + '">' : '') +
        '</div></div></div>' +
      '<img class="st-frente" src="' + attr(GE_u(CENAS.capa.img + (ALTA && CENAS.capa.alta ? '-m' : '') + '-f.webp')) + '" alt="" decoding="async" aria-hidden="true"><div class="capa-luz2" aria-hidden="true"></div>' +   /* recorte da serra, por cima dos logos: eles descem atrás dela */
      '<div class="capa-base"><p class="capa-kicker">' + c.kicker + '</p><h1>' + c.titulo + '</h1><span class="pill">' + c.data + '</span>' +
        '<a class="hint" href="#o-que-e" aria-label="' + attr(c.rolagem) + '"><i></i></a></div>' +
    '</div></header>';
  }

  /* galhos decorativos nos cantos das seções, por cima de tudo (z-index alto) e sangrando para fora da tela.
     tipo: "a" (folhas amareladas) ou "b" (louro escuro); lado: "l" ou "r"; pos: "t" (topo) ou "b" (base) */
  function galho(tipo, lado, pos) {
    if (PRINT) return '';
    return '<div class="galho g-' + lado + ' g-' + pos + '" aria-hidden="true"><img class="g-' + tipo + '" src="' + BASE + 'img/galho-' + tipo + '.webp" alt="" loading="lazy" decoding="async"></div>';
  }

  function nav() {
    return '<nav class="nav" aria-label="Topo"><a class="nav-logo" href="#topo"><img src="' + attr(C.marca.logo) + '" alt="Galapagos Experience"></a>' +
      '<div class="nav-caps">' + (C.menu.capitulos || []).map(function (k) { return '<a href="' + attr(k.alvo) + '">' + k.rotulo + '</a>'; }).join('') + '</div>' +
      '<a class="nav-cta" href="' + attr(C.menu.alvo) + '">' + C.menu.rotulo + '</a></nav>';
  }

  function oQueE() {
    var s = C.oQueE, resto = s.cachoeira || [];
    /* com animação: "portal". A foto começa numa moldura à direita, com pílulas flutuando, e na rolagem cresce até a tela cheia */
    var abertura = ANIM && !LEVE
      ? '<section class="portal sobe" id="o-que-e" style="--viagem:1.7">' + subida() + '<div class="pt-pin">' +
          '<div class="pt-frame"><img src="' + attr(GE_u(s.imagem)) + '" alt="" decoding="async"></div>' +
          '<div class="pt-txt"><div class="pt-in"><h2 class="display">' + s.titulo + '</h2><div class="body">' + paras(s.paragrafos.slice(0, 1)) + '</div></div></div>' +
          '<ul class="pt-pills" aria-hidden="true">' + (s.pilulas || []).map(function (t, i) { return '<li class="pt-pill p' + i + '">' + t + '</li>'; }).join('') + '</ul>' +
        '</div></section>'
      : '<section class="sec teal split sobe" id="o-que-e">' + subida() +
        '<div class="wrap grid-2">' +
          '<div class="col-txt">' +
            '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
            '<div class="body" data-rv>' + paras(s.paragrafos.slice(0, 1)) + '</div>' +
          '</div>' +
          '<div class="col-img" data-rv>' + parImg(s.imagem, 0.06, 'foto32') + '</div>' +
        '</div></section>';
    return abertura +
      /* entrar na mata: a câmera avança para a cachoeira e o texto passa por cima dela, sem caixas */
      (resto.length ? flui('mata', '', '', resto.map(function (b) {
        return '<div class="lx' + (b.textos ? ' com' : '') + '"><p class="lx-g" data-rv>' + b.forte.split(/\s+/).map(function (p) { return '<i class="ac">' + p + '</i>'; }).join(' ') + (b.leve ? ' <span>' + b.leve + '</span>' : '') + '</p>' +
          (b.textos ? '<div class="lx-t" data-rv>' + paras(b.textos) + '</div>' : '') + '</div>';
      }).join(''), 'lx-over') : '');
  }

  /* cena "flui": a foto fica parada na tela e o grupo de textos passa por cima com a rolagem normal, todos juntos.
     Nada é redesenhado a cada quadro, por isso não trava no celular. */
  function flui(id, ancora, titulo, grupo, cls) {
    return '<section class="stage flui' + (titulo ? '' : ' sem-tit') + '"' + (ancora ? ' id="' + ancora + '"' : '') + ' data-palco="' + id + '" data-coreo="' + (titulo ? 'trilha' : 'voo') + '" style="--viagem:1">' +
      '<div class="st-pin"><div class="st-view">' + palcoBase(id, ' loading="lazy"') +
        (titulo ? '<div class="tr-tit" data-tit><h2 class="st-type" data-camada="0">' + palavras(titulo) + '</h2></div>' : '') +
      '</div></div><div class="fl-over' + (cls ? ' ' + cls : '') + '">' + grupo + '</div></section>';
  }

  function conceito() {
    var s = C.conceito;
    return flui('trilha', 'conceito', s.titulo, '<div class="fl-grid pilha">' +
      s.paragrafos.map(function (p, i) { return '<p class="fl-card ' + (i % 2 ? 'amarelo' : 'claro') + '">' + p + '</p>'; }).join('') +
      '<p class="fl-card teal forte">' + s.destaque + '</p></div>');
  }

  function agora() {
    var s = C.porQueAgora;
    return cenaCeu('agora', 'agora', s.titulo) +
      '<section class="sec brown agora-txt sobe">' + subida() +
        (PRINT ? '' : '<div class="at-topo" aria-hidden="true"><img class="at-curvas" src="' + GE_u(BASE + 'img/topo.svg') + '" alt="">' +
          '<svg class="at-rota" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
            '<path class="at-linha" d="M1180,890 C1290,800 1360,720 1340,640 S1470,520 1430,420 S1540,260 1510,160 S1560,70 1580,20" />' +
            '<g class="at-pts"><circle cx="1340" cy="640" r="9"/><circle cx="1430" cy="420" r="9"/><circle cx="1510" cy="160" r="9"/></g>' +
          '</svg></div>') +
        '<div class="wrap at-in">' +
        '<div class="body grande">' + s.paragrafos.map(function (p) { return '<p data-rv>' + p + '</p>'; }).join('') + '</div>' +
      '</div></section>';
  }

  function quemSomos() {
    var s = C.quemSomos, a = s.audiencia, p = s.perfil;
    return '<section class="sec cream quem" id="quem-somos">' + galho('b', 'r', 't') + '<div class="wrap">' +
      '<div class="quem-head">' +
        '<h2 class="display dark" data-rv>' + s.titulo + '</h2>' +
        '<p class="body dark" data-rv>' + s.texto + '</p>' +
      '</div>' +
      '<div class="quem-grid">' +
        '<div class="big-stat" data-rv>' +
          '<span class="big-num">' + num({ valor: p.valor, casas: 0, sufixo: p.sufixo }) + '</span>' +
          '<span class="big-lbl"><b>' + p.handle + '</b><br>' + p.rotulo + '</span>' +
          '<div class="chips mini"><span class="chip-t">' + s.canais.rotulo + '</span>' + s.canais.itens.map(function (i) { return '<span class="chip">' + i + '</span>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="aud" data-rv>' +
          '<h3>' + a.titulo + '</h3>' +
          '<div class="aud-bar" role="img" aria-label="' + fmt(a.mulheres, 1) + '% mulheres, ' + fmt(a.homens, 1) + '% homens">' +
            '<span class="w" data-w="' + a.mulheres + '" style="width:' + a.mulheres + '%"><b>' + fmt(a.mulheres, 1) + '%</b> mulheres</span>' +
            '<span class="m" data-w="' + a.homens + '" style="width:' + a.homens + '%"><b>' + fmt(a.homens, 1) + '%</b> homens</span>' +
          '</div>' +
          '<h3 class="mt">' + s.interesses.titulo + '</h3>' +
          '<div class="chips">' + s.interesses.itens.map(function (i) { return '<span class="chip">' + i + '</span>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="quem-img" data-rv>' + parImg(s.imagem, 0.1, 'wide') + '</div>' +
      '</div></div></section>';
  }

  /* ícones animados em loop (SVG + CSS, sem biblioteca): a chave "icone" de cada item em content.js escolhe qual usar */
  var OI = {
    publicos: '<circle class="rp" cx="32" cy="32" r="8"/><circle class="rp r2" cx="32" cy="32" r="8"/><circle class="rp r3" cx="32" cy="32" r="8"/><circle cx="32" cy="26" r="6"/><path d="M20 46c0-7 5-11 12-11s12 4 12 11"/>',
    produto: '<path d="M14 23h36l-3 30H17z"/><path d="M24 23v-4a8 8 0 0116 0v4"/><path class="hb" fill="currentColor" stroke="none" d="M32 47s-8-5-8-10.5a4.6 4.6 0 018-2.6 4.6 4.6 0 018 2.6C40 42 32 47 32 47z"/>',
    territorio: '<circle cx="32" cy="32" r="19"/><path d="M32 9v5M32 50v5M9 32h5M50 32h5"/><path class="ndl" fill="currentColor" stroke="none" d="M32 19l6 15-6-3-6 3z"/><circle cx="32" cy="32" r="2.2" fill="currentColor" stroke="none"/>',
    lead: '<path d="M12 26h40L38.5 41v10l-13 5V41z"/><circle class="dr" cx="22" cy="10" r="2.6" fill="currentColor" stroke="none"/><circle class="dr d2" cx="32" cy="8" r="2.6" fill="currentColor" stroke="none"/><circle class="dr d3" cx="42" cy="10" r="2.6" fill="currentColor" stroke="none"/>',
    conteudo: '<rect class="bar" x="12" y="38" width="9" height="15" rx="2"/><rect class="bar b2" x="27.5" y="28" width="9" height="25" rx="2"/><rect class="bar b3" x="43" y="15" width="9" height="38" rx="2"/><path class="tr" d="M12 26l14-9 11 6 15-13"/>'
  };
  function oicone(i, k) {
    var c = i.icone || ['publicos', 'produto', 'conteudo', 'territorio', 'lead'][k];
    return OI[c] ? '<svg class="oi" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle class="fundo" cx="32" cy="32" r="31" stroke="none"/>' + OI[c] + '</svg>' : '';
  }

  function oportunidade() {
    var s = C.oportunidade;
    return '<section class="sec teal opp" id="oportunidade">' + galho('a', 'l', 'b') + '<div class="wrap opp-grid">' +
      '<h2 class="display opp-title" data-rv>' + s.titulo + '</h2>' +
      '<ul class="opp-list">' + s.itens.map(function (i, k) {
        return '<li class="opp-card c' + (k % 3) + '" data-rv>' + oicone(i, k) + '<h3>' + i.t + '</h3><p>' + i.d + '</p></li>';
      }).join('') + '</ul>' +
    '</div></section>';
  }

  function bubbles(list) {
    var seg = list.map(function (p) { return parseSeg(p.seg); });
    return '<ul class="bubs">' + list.map(function (p, i) {
      var v = seg[i], s = v >= 1e6 ? 'l' : v >= 4e5 ? 'm' : 's';
      var d = (i % 5) * -1.3, dur = 6 + (i % 4) * 1.2;
      var face = p.foto ? '<img src="' + attr(p.foto) + '" alt="' + attr(p.nome) + '" loading="lazy">' : '<span>' + initials(p.nome) + '</span>';
      return '<li class="bub ' + s + ' t' + (i % 4) + '" style="--d:' + d + 's;--dur:' + dur + 's"><i class="av">' + face + '</i>' +
        '<b>' + p.handle + '</b><small>' + p.seg + '</small></li>';
    }).join('') + '</ul>';
  }

  /* "4 dias · 10 influenciadores · 7 vídeos oficiais" vira três blocos: número grande + legenda */
  function destaqueEd(t) {
    var txt = String(t).replace(/\.\s*$/, '');
    var partes = txt.indexOf('·') > -1 ? txt.split(/\s*·\s*/) : txt.split(/,\s*|\s+e\s+(?=\d)/);   /* "40 km, 3 dias de travessia e 0 sinal." também vira três blocos */
    if (partes.length < 2 || !partes.every(function (p) { return /^\d/.test(p); })) return '<p class="lead-orange" data-rv>' + t + '</p>';
    return '<ul class="dest" data-rv>' + partes.map(function (p) {
      var m = p.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
      return '<li><span class="dest-n">' + m[1] + '</span><span class="dest-l">' + m[2] + '</span></li>';
    }).join('') + '</ul>';
  }

  function edicao(s, id, tone, cena) {
    var fotos = (s.fotos || []).map(function (f, i) {
      return '<figure class="mo m' + i + '" data-rv>' + parImg(f, 0.08 + (i % 3) * 0.04) + '</figure>';
    }).join('');
    var logoP = s.logoParceira ? '<img class="ed-logo" src="' + attr(s.logoParceira) + '" alt="">' : '';
    var s10 = false;   // cena do volante (montagem) removida
    return (s10 ? '<div class="stage s10" id="' + id + '" data-palco="s10" data-coreo="s10" style="--viagem:1.7"><div class="st-pin"><div class="st-view">' +
        palcoBase('s10', ' loading="lazy"') + '<div class="s10-tit" data-tit><p class="st-type" data-camada="0">' + palavras(s.kicker) + '</p></div>' +
      '</div></div></div>' : '') +
      cenaCeu(cena, s10 ? id + '-titulo' : id, s.titulo, { kicker: s10 ? '' : s.kicker, cls: 'ed-cena', apos: s.logoCena ? '<p class="cx-com"><span>com</span><img src="' + attr(s.logoCena) + '" alt="Chevrolet"></p>' : '', extra: '<p class="cx-base"><span class="cx-local">' + s.local + logoP + '</span></p>' }) +
      '<section class="sec ed ' + tone + ' sobe">' + subida() +
      '<div class="wrap">' +
        '<div class="ed-intro">' +
          destaqueEd(s.destaque) +
          '<p class="body" data-rv>' + s.texto + '</p>' +
        '</div>' +
        '<div class="mosaic">' + fotos + '</div>' + videos(s, id) +
        '<div class="stats n' + s.numeros.length + '">' + s.numeros.map(function (n) {
          return '<div class="stat" data-rv><span class="stat-n">' + num(n) + '</span><span class="stat-l">' + n.rotulo + '</span></div>';
        }).join('') + '</div>' +
        '<p class="cauda" data-rv>' + s.caudaLonga + '</p>' +
        '<div class="who"><h3 data-rv>' + s.participantesTitulo + '</h3>' + bubbles(s.participantes) + '</div>' +
      '</div></section>';
  }

  /* ---------- vídeos ---------- */
  var TOCA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.6v14.8c0 .8.9 1.3 1.6.9l11.6-7.4c.6-.4.6-1.3 0-1.7L8.6 3.7C7.9 3.3 7 3.8 7 4.6z"/></svg>';
  /* cada capa é um link para a publicação original; o clique toca o vídeo aqui mesmo, no lugar da capa */
  function abreVideo(v, nome, grupo) {
    return 'href="' + attr(v.link) + '" target="_blank" rel="noopener" data-video="' + attr(v.video) + '" data-capa="' + attr(v.capa) + '" data-nome="' + attr(nome) + '" data-grupo="' + grupo + '"';
  }
  function aftermovie() {
    var s = C.aftermovie; if (!s || !s.video) return '';
    var nome = String(s.titulo).replace(/<[^>]+>/g, '');
    return '<section class="sec teal after sobe" id="aftermovie">' + subida() + '<div class="wrap af-in">' +
      '<div class="af-txt"><h2 class="display xl" data-rv>' + s.titulo + '</h2><p class="body" data-rv>' + s.texto + '</p>' +
        '<a class="af-b" data-rv ' + abreVideo(s, nome, 'after') + '>' + TOCA + '<span>' + s.botao + '</span><small>' + s.tempo + '</small></a></div>' +
      '<div class="af-q" data-rv><a class="af-v" aria-label="' + attr('Assistir: ' + nome) + '" ' + abreVideo(s, nome, 'after') + '>' +
        '<img src="' + attr(s.capa) + '" alt="" loading="lazy" decoding="async">' +
        (s.previa && !STATIC ? '<video muted loop playsinline preload="none" disableremoteplayback tabindex="-1" aria-hidden="true" data-previa="' + attr(s.previa) + '"></video>' : '') +
        '<i class="af-p">' + TOCA + '</i></a></div>' +
    '</div></section>';
  }
  function videos(s, id) {
    var l = s.videos || []; if (!l.length) return '';
    return '<div class="vds"><h3 data-rv>' + s.videosTitulo + '</h3><ul class="vd-l n' + l.length + '"' + (LEVE ? ' data-rv' : '') + '>' + l.map(function (v) {
      return '<li' + (LEVE ? '' : ' data-rv') + '><a class="vd" aria-label="' + attr('Assistir: ' + v.nome + ', ' + s.titulo) + '" ' + abreVideo(v, s.titulo + ' · ' + v.nome, id) + '>' +
        '<img src="' + attr(v.capa) + '" alt="" loading="lazy" decoding="async">' + (v.letreiro ? '<b class="vd-t"' + (v.altura ? ' style="top:' + v.altura + '%"' : '') + '>' + v.letreiro + '</b>' : '') +
        '<span class="vd-p">' + TOCA + v.tempo + '</span></a></li>';
    }).join('') + '</ul></div>';
  }

  function vozes() {
    var s = C.vozes, ch = s.chevrolet || {};
    var cards = s.participantes.map(function (p, i) {
      return '<figure class="quote q' + (i % 3) + '" data-rv><blockquote>' + p.texto + '</blockquote><figcaption><b>' + p.nome + '</b> ' + p.handle + '</figcaption></figure>';
    }).join('');
    if (ch.texto) cards += '<figure class="quote qchev" data-rv><blockquote>' + ch.texto + '</blockquote><figcaption><b>' + (ch.autor || 'Chevrolet') + '</b></figcaption></figure>';
    var mural = s.comentarios.map(function (c) { return '<div class="com"><b>' + c.u + '</b> ' + c.t + '</div>'; }).join('');
    return '<section class="sec cream vozes" id="vozes"><div class="wrap">' +
      '<h2 class="display dark" data-rv>' + s.titulo + '</h2>' +
      '<div class="quotes">' + cards + '</div>' +
      '<h3 class="mq-title" data-rv>' + s.comentariosTitulo + '</h3>' +
      '<div class="mural-w"><div class="mural">' + mural + '</div><button class="mural-b" type="button">' + (s.verTodos || 'Ver todos os comentários') + '</button></div>' +
    '</div></section>';
  }

  function parceiros() {
    var s = C.parceiros;
    return '<section class="sec teal parc" id="parceiros">' + galho('a', 'r', 't') + '<div class="wrap">' +
      '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
      '<ul class="parc-list">' + s.itens.map(function (p) {
        return '<li data-rv>' + (p.logo ? '<img src="' + attr(p.logo) + '" alt="' + attr(p.nome) + '">' : '<span class="parc-name">' + p.nome + '</span>') + '<p>' + p.papel + '</p></li>';
      }).join('') + '</ul></div></section>';
  }

  /* ícones de traço (SVG embutido, sem arquivos externos); a chave "icone" de cada número em content.js escolhe qual usar */
  var ICONES = {
    pessoas: '<circle cx="32" cy="21" r="7.5"/><path d="M18 47c0-8.5 6-14 14-14s14 5.5 14 14"/><circle cx="12.5" cy="27" r="5"/><path d="M4 45c0-6 3.5-9.5 8.5-9.5"/><circle cx="51.5" cy="27" r="5"/><path d="M60 45c0-6-3.5-9.5-8.5-9.5"/>',
    dias: '<rect x="8" y="12" width="48" height="43" rx="7"/><path d="M8 26h48M22 7v10M42 7v10"/><g fill="currentColor" stroke="none"><circle cx="20" cy="36" r="2.4"/><circle cx="32" cy="36" r="2.4"/><circle cx="44" cy="36" r="2.4"/><circle cx="20" cy="46" r="2.4"/><circle cx="32" cy="46" r="2.4"/></g>',
    cume: '<path d="M3 54L24 22l11 17 8-12 18 27z"/><path d="M24 22V8M24 8h11l-3.5 3.5L35 15H24"/><path d="M18.5 30.5l5.5 3 5-3.5" opacity=".7"/>'
  };
  function icone(n, i) {
    var k = n.icone || ['pessoas', 'dias', 'cume'][i];
    return ICONES[k] ? '<svg class="ter-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[k] + '</svg>' : '';
  }

  /* virada para a edição nova: o ano gigante é uma janela para a foto; o último número gira (2026 → 2027) e a câmera entra por ele */
  function virada(frase) {
    var p = /^([\s\S]*?)(\d{4})\s*([\s\S]*)$/.exec(frase);
    if (!ANIM || !p) return '<section class="sec sep dark-teal" id="edicao-2027"><div class="wrap"><h2 class="display xl" data-rv>' + frase + '</h2></div></section>';
    var limpa = function (t) { return t.replace(/<[^>]+>/g, '').trim(); };
    return '<section class="stage vira" id="edicao-2027" style="--viagem:' + (LEVE ? 2.2 : 2.5) + '"><div class="vi-pin">' +
      '<img class="vi-foto" src="' + attr(GE_u(BASE + 'img/cenas/virada' + (ALTA ? '-m' : '') + '.webp')) + '" alt="" loading="lazy" decoding="async">' +
      '<div class="vi-sol" aria-hidden="true"></div><canvas class="vi-cv" aria-hidden="true"></canvas>' +
      '<h2 class="vi-h" aria-label="' + attr(limpa(frase)) + '"><span class="vi-a" aria-hidden="true">' + limpa(p[1]) + '</span>' +
        '<span class="vi-ano" aria-hidden="true">' + p[2].split('').map(function (d) { return '<i>' + d + '</i>'; }).join('') + '</span>' +
        '<span class="vi-b" aria-hidden="true">' + limpa(p[3]) + '</span></h2>' +
      (LEVE ? '<p class="vi-fim" aria-hidden="true"><b>' + limpa(p[1]) + ' ' + p[2] + '</b> ' + limpa(p[3]) + '</p>' : '') +
    '</div></section>';
  }

  function terceira() {
    var s = C.terceiraEdicao;
    return (s.abertura ? virada(s.abertura) : '') +
      '<section class="sec orange3 ter sobe" id="terceira">' + subida() + '<div class="wrap">' +
      '<p class="kick dark" data-rv>' + s.kicker + '</p>' +
      '<h2 class="display xl dark" data-rv>' + s.titulo + '</h2>' +
      '<p class="body dark ter-txt" data-rv>' + s.texto + '</p>' +
      '<div class="ter-big">' + s.numeros.map(function (n, i) {
        var pal = String(n.rotulo).split(' '), w = pal.shift(), resto = pal.join(' ');
        return '<div class="tb tb' + i + '" data-rv><span class="tb-n">' + num({ valor: n.valor, casas: 0 }) + '</span>' +
          '<span class="tb-w">' + w + '</span>' + (resto ? '<span class="tb-c">' + resto + '</span>' : '') +
          '</div>';
      }).join('') + '</div>' +
      (s.nota ? '<p class="ter-nota" data-rv>' + s.nota + '</p>' : '') +
    '</div></section>';
  }

  /* Gráfico dos três cumes: maciço rochoso em facetas (como a Agulhas Negras da capa), com a rota percorrendo as cristas.
     Os rótulos ficam numa fileira no alto, acima de tudo, ligados aos cumes por linhas pontilhadas. */
  function ridge(picos) {
    var W = 1200, H = 540, base = 520, min = 1800, k = 0.333;
    var xs = [290, 600, 930], ordem = [1, 0, 2];                 /* Couto, Agulhas Negras, Sino */
    var pts = ordem.map(function (idx, i) { var p = picos[idx]; return { x: xs[i], y: Math.round(base - (p.alt - min) * k), p: p }; });
    var P = pts.map(function (q) { return q.y; });                /* alturas dos três cumes */
    var cr = [[0, 500], [70, 470], [130, 440], [180, 400], [215, 360], [250, 300], [272, 268], [290, P[0]], [312, P[0] + 38], [335, P[0] + 26], [360, 300], [395, 285], [430, 340], [470, 330], [500, 295], [530, 268], [565, 236], [585, P[1] + 15], [600, P[1]],
              [622, P[1] + 32], [648, P[1] + 25], [670, 262], [705, 252], [735, 300], [770, 330], [800, 312], [840, 286], [880, 258], [910, P[2] + 8], [930, P[2]], [952, P[2] + 28], [975, P[2] + 22], [1010, 300], [1050, 332], [1090, 352], [1140, 410], [1200, 450]];
    var d = 'M' + cr.map(function (q) { return q[0] + ',' + q[1]; }).join(' L') + ' L' + W + ',' + base + ' L0,' + base + ' Z';
    var fundo = 'M0,470 L60,440 L120,412 L170,430 L230,390 L300,360 L380,395 L450,350 L520,372 L590,330 L660,352 L740,318 L810,345 L880,320 L960,350 L1040,330 L1110,372 L1200,400 L1200,' + base + ' L0,' + base + ' Z';
    var route = 'M60,478 L180,400 L250,300 L290,' + P[0] + ' L430,340 L500,295 L600,' + P[1] + ' L735,300 L800,312 L930,' + P[2];
    var yy = function (alt) { return Math.round(base - (alt - min) * k); };
    var grade = [2000, 2400].map(function (alt) {
      return '<g class="gd"><line x1="86" x2="' + W + '" y1="' + yy(alt) + '" y2="' + yy(alt) + '"/><text x="0" y="' + (yy(alt) + 5) + '">' + fmt(alt) + ' m</text></g>';
    }).join('');
    var faces = pts.map(function (q) {
      return '<path class="fl" d="M' + q.x + ',' + q.y + ' L' + (q.x - 20) + ',' + (q.y + 70) + ' L' + (q.x - 130) + ',' + base + ' L' + (q.x - 30) + ',' + base + ' Z"/>' +
             '<path class="fd" d="M' + q.x + ',' + q.y + ' L' + (q.x + 190) + ',' + base + ' L' + (q.x - 30) + ',' + base + ' L' + (q.x - 6) + ',' + (q.y + 100) + ' Z"/>';
    }).join('');
    var labels = pts.map(function (q) {
      return '<g class="pk" data-alt="' + q.p.alt + '" data-nome="' + attr(q.p.nome) + '"><line class="ld" x1="' + q.x + '" x2="' + q.x + '" y1="84" y2="' + (q.y - 18) + '"/>' +
        '<circle class="ring" cx="' + q.x + '" cy="' + q.y + '" r="15"/><circle cx="' + q.x + '" cy="' + q.y + '" r="8"/>' +
        '<text x="' + q.x + '" y="36" class="alt" text-anchor="middle">' + fmt(q.p.alt) + ' m</text>' +
        '<text x="' + q.x + '" y="66" class="nm" text-anchor="middle">' + q.p.nome + '</text></g>';
    }).join('');
    return '<svg class="ridge" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ilustração dos três cumes: ' + picos.map(function (p) { return p.nome + ' ' + fmt(p.alt) + ' m'; }).join(', ') + '">' +
      '<defs><clipPath id="rg-clip"><path d="' + d + '"/></clipPath></defs>' + grade +
      '<path class="rg-back" d="' + fundo + '"/>' +
      '<path class="rg" d="' + d + '"/><g clip-path="url(#rg-clip)">' + faces + '</g>' +
      '<path class="route" d="' + route + '"/>' + labels + '</svg>';
  }

  function itatiaia() {
    var s = C.itatiaia;
    return cenaCeu('itatiaia', 'itatiaia', s.titulo, { viagem: 1.85, viagemLeve: 1.55 }) +
      '<section class="sec dark-teal it sobe">' + subida() + '<div class="wrap">' +
      '<div class="subida"><div class="subida-pin">' +
        '<p class="alti" aria-hidden="true"><span class="alti-n">' + fmt(Math.max.apply(null, s.picos.map(function (p) { return p.alt; }))) + '</span><span class="alti-u">m</span><small class="alti-nome">' + (s.altimetro || '') + '</small></p>' +
        '<div class="ridge-w">' + ridge(s.picos) + '</div>' +
      '</div></div>' +
    '</div></section>';
  }

  /* seção do mapa: cards dos cumes à esquerda e, ao lado, um mapa 3D (satélite + relevo) que voa até o cume do card ativo */
  function mapaPicos() {
    var s = C.itatiaia, mp = s.mapa; if (!mp) return '';
    var picos = s.picos.slice().sort(function (a, b) { return b.alt - a.alt; });
    return '<section class="sec dark-teal mapa" id="mapa"><div class="wrap">' +
      '<h2 class="display mp-tit" data-rv>' + mp.titulo + '</h2>' +
      (LEVE ? '<ol class="cumes">' + picos.map(function (p, i) {   /* celular: cada cume é um bloco próprio, com o voo 3D dele em vídeo */
        var b = BASE + 'img/mapa/cume-' + (i + 1);
        return '<li class="cume"><div class="cm-voo"><img src="' + attr(GE_u(b + '-ini.webp')) + '" data-fim="' + attr(GE_u(b + '.webp')) + '" alt="Mapa em relevo: ' + attr(p.nome) + '" loading="lazy" decoding="async">' +
          '<video muted playsinline preload="none" disableremoteplayback src="' + attr(GE_u(b + '.mp4')) + '" aria-hidden="true"></video><div class="cm-txt"><h3>' + p.nome + '</h3><p>' + fmt(p.alt) + '<small> m</small></p></div></div>' +
          (p.foto ? '<img class="cm-foto" src="' + attr(p.foto) + '" alt="' + attr(p.nome) + '" loading="lazy" decoding="async">' : '') + '</li>';
      }).join('') + '</ol>' :
      '<div class="mp-grid"><ol class="mp-cards">' + picos.map(function (p, i) {
        return '<li class="mp-card" data-i="' + (i + 1) + '" data-lat="' + p.lat + '" data-lng="' + p.lng + '" data-brg="' + (p.brg || 0) + '"><span class="mp-n">0' + (i + 1) + '</span><h3>' + p.nome + '</h3><p class="mp-alt">' + fmt(p.alt) + ' m</p>' +
          (p.foto ? '<figure class="mp-cardfoto"><img src="' + attr(p.foto) + '" alt="' + attr(p.nome) + '" loading="lazy" decoding="async"></figure>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<div class="mp-map" aria-hidden="true"><div class="mp-frame">' + (PRINT ? '' : '<div id="mp-gl"></div>') + '<span class="mp-leg">Parque Nacional do Itatiaia</span></div></div></div>') +
      '<ul class="it-list mp-lista">' + s.itens.map(function (i) {
        return '<li data-rv><h3>' + i.t + '</h3>' + (i.d ? '<p>' + i.d + '</p>' : '') + '</li>';
      }).join('') + '</ul>' +
    '</div></section>';
  }

  function quemVai() {
    var s = C.quemVai;
    return '<section class="sec cream qv" id="quem-vai"><div class="wrap qv-grid">' +
      '<h2 class="display dark" data-rv>' + s.titulo + '</h2>' +
      '<div>' +
        '<p class="body dark" data-rv>' + s.texto + '</p>' +
        '<p class="lead-brown" data-rv>' + s.destaque + '</p>' +
        '<span class="pill pill-dark" data-rv>' + s.nota + '</span>' +
      '</div></div></section>';
  }

  function plano() {
    var s = C.plano;
    return '<section class="sec teal plano" id="plano">' + galho('b', 'r', 'b') + '<div class="wrap">' +
      '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
      '<ul class="plano-list">' + s.itens.map(function (i) {
        return '<li data-rv><span class="pn">' + i.n + '</span><span class="pt">' + i.t + '</span></li>';
      }).join('') + '</ul>' +
      '<ol class="tl" data-rv>' + s.linhaDoTempo.map(function (t) {
        return '<li><span>' + t.quando + '</span><b>' + t.o + '</b></li>';
      }).join('') + '</ol>' +
    '</div></section>';
  }

  /* um ícone de traço para cada item das cotas, escolhido pelo assunto do texto (SVG embutido) */
  var BI = {
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    ticket: '<path d="M3 9a2 2 0 002-2V6h14v1a2 2 0 002 2v1.5a2 2 0 000 3V15a2 2 0 00-2 2v1H5v-1a2 2 0 00-2-2z" transform="translate(0 -1)"/><path d="M14 7v10" stroke-dasharray="2 2.4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.2v5.6l5-2.8z"/>',
    camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>',
    news: '<path d="M5 4h11a2 2 0 012 2v14H7a2 2 0 01-2-2z"/><path d="M18 9h2a1 1 0 011 1v8a2 2 0 01-2 2M8.5 8.5h6M8.5 12h6M8.5 15.5h4"/>',
    pen: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14 7l3 3M13 20h8"/>',
    userplus: '<circle cx="10" cy="8" r="4"/><path d="M3 20c0-4 3-7 7-7s7 3 7 7M19 5v6M16 8h6"/>',
    flag: '<path d="M5 21V4M5 5h12l-2.5 4L17 13H5"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.2A2 2 0 006.2 21h11.6a2 2 0 001.7-2.8L14 9V3"/><path d="M7.5 15h9"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    megaphone: '<path d="M3 11v3a1 1 0 001 1h2l9 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M19 9a4 4 0 010 6M7 15l1 5h2.5l-1-4.5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16 9.6"/>'
  };
  var BI_REGRAS = [
    [/quantidade|unidades/i, 'layers'], [/uso de imagem|conteúdos oficiais/i, 'image'], [/report/i, 'chart'],
    [/exclusividade|categoria/i, 'lock'], [/press kit|caixa de memória|uso livre/i, 'box'], [/cupom|benefício/i, 'ticket'],
    [/mailing/i, 'mail'], [/youtube|episód/i, 'play'], [/instagram|teaser|marcação/i, 'camera'], [/\bPR\b/, 'news'],
    [/assinatura|apoiador/i, 'pen'], [/vaga|casting/i, 'userplus'], [/momento assinado/i, 'flag'], [/\blab\b|novidade/i, 'flask'],
    [/ativação/i, 'zap'], [/presença|comunicação/i, 'megaphone']
  ];
  function bi(t) {
    var k = 'check';
    for (var i = 0; i < BI_REGRAS.length; i++) if (BI_REGRAS[i][0].test(t)) { k = BI_REGRAS[i][1]; break; }
    return '<svg class="bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + BI[k] + '</svg>';
  }

  function cotas() {
    var s = C.cotas;
    var cards = s.itens.map(function (c) {
      return '<article class="cota ' + c.id + (c.destaque ? ' hl' : '') + '" data-rv>' +
        '<header><h3>' + c.nome + '</h3><p class="valor">' + c.valor + '</p><p class="frase">' + c.frase + '</p></header>' +
        '<div class="grps">' + c.grupos.map(function (g) {
          return '<div class="grp"><h4>' + g.titulo + '</h4><ul>' + g.itens.map(function (i) { return '<li>' + bi(i) + '<span>' + i + '</span></li>'; }).join('') + '</ul></div>';
        }).join('') + '</div>' +
        (c.nota ? '<p class="cota-nota">' + c.nota + '</p>' : '') +
      '</article>';
    }).join('');
    return '<section class="sec cotas" id="cotas">' +
      '<div class="cotas-bg pw"><img class="par" data-speed="0.1" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div><div class="cotas-shade"></div>' +
      '<div class="wrap"><h2 class="display xl" data-rv>' + s.titulo + '</h2><div class="cotas-grid">' + cards + '</div></div></section>';
  }

  function contato() {
    var s = C.contato;
    return cenaCeu('contato', 'contato', s.titulo, { fica: true, viagem: 1.1, cls: 'fim-cena', extra:
        '<div class="cx-cta"><p>' + s.texto + '</p>' + (s.link ? '<a class="btn" href="' + attr(s.link) + '">' + s.botao + '</a>' : '') + '</div>' }) +
      '<footer class="foot-sec"><div class="foot wrap"><img src="' + attr(C.marca.logoGalapagos) + '" alt="Galapagos"><span>' + C.rodape + '</span>' + (C.creditos ? '<a class="cred" href="' + BASE + 'creditos/">Créditos</a>' : '') + '</div></footer>';
  }

  /* ---------- montar ---------- */
  document.title = C.meta.titulo;
  var md = document.querySelector('meta[name=description]'); if (md) md.content = C.meta.descricao;
  document.getElementById('app').innerHTML =
    nav() + hero() + oQueE() + aftermovie() + conceito() + agora() + quemSomos() + oportunidade() +
    edicao(C.edicao1, 'edicao-1', 'teal', 'ed1') + edicao(C.edicao2, 'edicao-2', 'brown', 'ed2') +
    vozes() + parceiros() + terceira() + itatiaia() + mapaPicos() + quemVai() + plano() + cotas() + contato();

  /* depoimentos e comentários em colunas de verdade (as colunas do CSS se sobrepõem no Safari): cada item entra na coluna mais curta */
  function colunas(el, n) {
    if (!el || el.__n === n) return; el.__n = n;
    var its = el.__its || (el.__its = Array.prototype.slice.call(el.children)), alt = [], cs = [], i;
    el.textContent = '';
    for (i = 0; i < n; i++) { var d = document.createElement(el.tagName === 'UL' ? 'li' : 'div'); d.className = 'col'; alt.push(0); cs.push(d); el.appendChild(d); }
    its.forEach(function (it) { var k = alt.indexOf(Math.min.apply(null, alt)); cs[k].appendChild(it); alt[k] += 70 + it.textContent.length; });
  }
  function distribuir() {
    var w = PRINT ? (parseFloat(qs.get('pw')) || window.innerWidth) : window.innerWidth;
    colunas(document.querySelector('.quotes'), w < 700 ? 1 : w < 1050 ? 2 : 3);
    colunas(document.querySelector('.mural'), w < 700 ? 2 : w < 1050 ? 3 : 4);
  }
  distribuir(); var larg = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth !== larg) { larg = window.innerWidth; distribuir(); } });

  /* celular: o mural começa recolhido; o botão abre todos os comentários */
  var mub = document.querySelector('.mural-b');
  if (mub) mub.addEventListener('click', function () { mub.parentNode.classList.add('aberto'); if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh(); });

  /* vídeos tocam na própria página, no lugar da capa. Existe um só tocador, que muda de capa em capa: assim nunca tocam dois juntos,
     e o iPhone deixa o próximo começar com som. Nas edições, a capa escolhida cresce e as outras ficam ao lado (no celular, embaixo). */
  (function () {
    var as = Array.prototype.slice.call(document.querySelectorAll('a[data-video]')); if (!as.length || PRINT) return;
    var cx = document.createElement('div'), atual = null, previa = document.querySelector('video[data-previa]'), pertoPrevia = false, visto = false; cx.className = 'toc';
    cx.innerHTML = '<video controls playsinline preload="metadata"></video><p class="toc-e" hidden>O vídeo não carregou. <a target="_blank" rel="noopener">Assistir no Instagram</a></p>';
    var v = cx.querySelector('video'), erro = cx.querySelector('.toc-e'), raiz = document.documentElement;
    var casa = function (a) { return a.classList.contains('af-b') ? document.querySelector('.af-q') : a.parentNode; };
    var empilha = function () { return window.innerWidth <= 700; };
    var cheia = function () { return document.fullscreenElement === v || v.webkitDisplayingFullscreen || document.pictureInPictureElement === v; };
    var atualizar = function () { if (typeof ScrollTrigger !== 'undefined' && ANIM) ScrollTrigger.refresh(); };
    function rodarPrevia() {
      if (!previa) return;
      if (pertoPrevia && !cx.closest('.af-q')) { if (!previa.src) previa.src = previa.dataset.previa; var r = previa.play(); if (r) r.catch(function () {}); } else previa.pause();
    }
    /* largura da capa que está tocando: a maior que cabe inteira na tela, abaixo do menu */
    function crescer(li) {
      var ul = li.parentNode, n = ul.children.length, vao = parseFloat(getComputedStyle(ul).columnGap) || 0, livre = ul.clientWidth - vao * (n - 1);
      var w = Math.min((window.innerHeight - 120) * 9 / 16, livre * .42, 470), base = livre / n; w = Math.max(w, base);
      li.style.flexGrow = empilha() ? '' : (n - 1) * w / (livre - w);
      return w * 16 / 9;
    }
    function recolher(ul) { ul.classList.remove('ativa'); Array.prototype.forEach.call(ul.children, function (l) { l.classList.remove('on'); l.style.flexGrow = ''; }); }
    function parar() {
      var c = cx.parentNode; if (!c) return;
      v.pause(); v.removeAttribute('src'); v.load(); c.removeChild(cx); c.classList.remove('tocando'); atual = null;
      if (c.tagName === 'LI') recolher(c.parentNode);
    }
    function rolar(y) {
      y = Math.max(0, Math.round(y)); if (window.GE && GE.lenis) GE.lenis.scrollTo(y, { duration: .9 }); else window.scrollTo({ top: y, behavior: REDUCED ? 'instant' : 'smooth' });
    }
    function tocar(a, sozinho, teclado) {
      var c = casa(a), ul = c.tagName === 'LI' ? c.parentNode : null, antes = cx.parentNode, ulAntes = antes && antes.tagName === 'LI' ? antes.parentNode : null;
      if (antes) antes.classList.remove('tocando');
      if (ulAntes && ulAntes !== ul) {   /* a outra edição volta ao tamanho normal sem mexer no que está na tela */
        var t0 = c.getBoundingClientRect().top; raiz.style.overflowAnchor = 'none'; ulAntes.classList.add('seco'); recolher(ulAntes);
        var dif = c.getBoundingClientRect().top - t0; if (dif) { var y = window.pageYOffset + dif; if (window.GE && GE.lenis) GE.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo({ top: y, behavior: 'instant' }); }
        requestAnimationFrame(function () { ulAntes.classList.remove('seco'); raiz.style.overflowAnchor = ''; });
      }
      atual = a; visto = false; erro.hidden = true; erro.querySelector('a').href = a.href;
      v.setAttribute('aria-label', a.dataset.nome); v.poster = a.dataset.capa; c.appendChild(cx); c.classList.add('tocando');
      v.src = a.dataset.video; var r = v.play(); if (r) r.catch(function () {});
      var alt = c.offsetHeight;
      if (ul) {
        Array.prototype.forEach.call(ul.children, function (l) { if (l !== c) { l.classList.remove('on'); l.style.flexGrow = ''; } });
        ul.classList.add('ativa'); c.classList.add('on'); alt = crescer(c);
        if (empilha() || REDUCED) atualizar(); else setTimeout(atualizar, 620);
      }
      if (!sozinho) {
        if (teclado) v.focus({ preventScroll: true });
        var cel = ul && empilha(), alvo = cel ? ul : c, q = alvo.getBoundingClientRect(), topo = (ul && !cel ? ul.getBoundingClientRect().top : q.top) + window.pageYOffset; if (cel) alt = c.offsetHeight;
        rolar(topo - Math.max(84, (window.innerHeight - alt) / 2 + 24));   /* no meio da tela, sem ficar embaixo do menu */
      }
      rodarPrevia();
    }
    as.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        ev.preventDefault(); if (atual && casa(atual) === casa(a)) { v.play(); return; } tocar(a, false, ev.detail === 0);
      });
    });
    /* acabou: na edição, começa o próximo; no aftermovie, volta a prévia */
    v.addEventListener('ended', function () {
      if (cheia() || !atual) return;
      var c = casa(atual), prox = c.tagName === 'LI' && c.nextElementSibling;
      if (prox) tocar(prox.querySelector('a[data-video]'), true); else if (c.tagName !== 'LI') { parar(); rodarPrevia(); }
    });
    v.addEventListener('error', function () { if (v.getAttribute('src')) erro.hidden = false; });
    if ('IntersectionObserver' in window) {
      /* saiu da tela: pausa, para o som não ficar tocando sozinho */
      new IntersectionObserver(function (es) {
        if (es[es.length - 1].isIntersecting) visto = true; else if (visto && cx.parentNode && !cheia()) v.pause();   /* só depois de ter aparecido: o play pode vir antes de a rolagem chegar no vídeo */
      }).observe(cx);
      if (previa) {
        previa.muted = true; previa.defaultMuted = true; previa.addEventListener('playing', function () { previa.classList.add('on'); });
        new IntersectionObserver(function (es) { pertoPrevia = es[es.length - 1].isIntersecting; rodarPrevia(); }, { rootMargin: '25% 0px' }).observe(document.querySelector('.af-q'));
      }
    }
    var lg = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth === lg) return; lg = window.innerWidth; var l = document.querySelector('.vd-l li.on'); if (l) crescer(l); });
  })();

  /* ---------- animações ---------- */
  if (PRINT) window.addEventListener('load', function () { setTimeout(function () { document.documentElement.setAttribute('data-h', document.documentElement.scrollHeight); }, 400); });
  if (PRINT) document.querySelectorAll('img').forEach(function (i) {
    i.removeAttribute('loading');
    var u = i.getAttribute('src') || '';
    if (/\.webp$/.test(u)) i.setAttribute('src', u.replace('img/', 'img/print/').replace(/\.webp$/, '.jpg'));
  });
  /* ---------- cenas imersivas: medida, título e texto dentro da foto ---------- */
  var temGL = ANIM && !LEVE && !!(window.GE_Palco && GE_Palco.suportado), cenas = [], COREO = {};
  function gutPx() { return Math.min(72, Math.max(20, window.innerWidth * .05)); }

  /* acha o maior tamanho de letra em que o título cabe entre y0 e a linha de base yb (px dentro do palco) */
  function encaixar(el, x0, x1, y0, yb) {
    el.style.left = x0 + 'px'; el.style.width = Math.max(120, x1 - x0) + 'px'; el.style.top = '0px'; el.style.fontSize = '';
    var max = parseFloat(getComputedStyle(el).fontSize), tipo = el.querySelector('.st-type');
    var bls = tipo.querySelectorAll('.bl'), ult = bls[bls.length - 1], lim = yb - y0;
    function med(fs) { el.style.fontSize = fs + 'px'; return { h: ult.getBoundingClientRect().top - el.getBoundingClientRect().top, fora: tipo.scrollWidth > tipo.clientWidth + 1 }; }
    var lo = 12, hi = max, m = med(hi);
    if (m.h > lim || m.fora) {
      for (var i = 0; i < 10; i++) { var mid = (lo + hi) / 2; m = med(mid); if (m.h > lim || m.fora) hi = mid; else lo = mid; }
      m = med(Math.floor(lo * 2) / 2);
    }
    el.style.top = (yb - m.h) + 'px';
  }
  function escrever(x, t, px, py, ls) {
    if (!ls) { x.fillText(t, px, py); return; }
    if ('letterSpacing' in x) { x.letterSpacing = ls + 'px'; x.fillText(t, px, py); x.letterSpacing = '0px'; return; }
    for (var i = 0; i < t.length; i++) x.fillText(t.charAt(i), px + x.measureText(t.slice(0, i)).width + i * ls, py);
  }

  function Cena(el) {
    this.el = el; this.id = el.getAttribute('data-palco'); this.cfg = CENAS[this.id]; this.pin = el.querySelector('.st-pin');
    this.view = el.querySelector('.st-view') || this.pin; this.plate = el.querySelector('.st-plate'); this.frente = el.querySelector('.st-frente');
    this.dom = !!this.cfg.semMascara; if (this.dom) el.classList.add('tit-dom');   /* sem máscara de terreno, o título é texto normal por cima da foto */
    this.palco = new GE_Palco(el.querySelector('.st-gl'), this.cfg); this.e = this.palco.e; this.cv = []; this.co = COREO[el.getAttribute('data-coreo') || this.id] || {}; this.chave = '';
  }
  Cena.prototype.medir = function (forcar) {
    var P = this.palco, r = P.medir(); if (!r) return;
    var chave = [P.vw, P.vh, P.nome, document.fonts ? document.fonts.status : ''].join();
    if (!forcar && chave === this.chave) return;
    this.chave = chave;
    var st = this.view.style; st.setProperty('--rx', r.x + 'px'); st.setProperty('--ry', r.y + 'px'); st.setProperty('--rw', r.w + 'px'); st.setProperty('--rh', r.h + 'px');
    var src = GE_u(this.cfg.img + (P.nome === 'alta' ? '-m' : '') + '.webp');
    if (!PRINT && this.plate.getAttribute('src') !== src) this.plate.setAttribute('src', src);
    if (this.frente && P.V.recorte) {
      var rc = P.V.recorte, fs = src.replace('.webp', '-f.webp'), fg = P.V.fuga || [.5, .55];
      if (this.frente.getAttribute('src') !== fs) this.frente.setAttribute('src', fs);
      this.frente.style.top = r.y + rc[0] * r.h + 'px'; this.frente.style.height = (rc[1] - rc[0]) * r.h + 'px';
      this.plate.style.transformOrigin = fg[0] * 100 + '% ' + fg[1] * 100 + '%';
      this.frente.style.transformOrigin = fg[0] * 100 + '% ' + (fg[1] - rc[0]) / (rc[1] - rc[0]) * 100 + '%';   /* mesmo ponto de fuga da foto: os dois crescem juntos, sem emenda */
    }
    if (this.co.layout) this.co.layout(this);
    this.riscar();
  };
  /* desenha as palavras do título, na posição exata em que o navegador as colocou, nas camadas de texto do palco */
  Cena.prototype.riscar = function () {
    var me = this, P = this.palco, c = P.c, R = c.getBoundingClientRect();
    [0, 1].forEach(function (i) {
      var ws = me.view.querySelectorAll('[data-camada="' + i + '"] .w');
      if (!ws.length || me.dom) { P.texto(i, null); return; }
      var cv = me.cv[i] || (me.cv[i] = document.createElement('canvas')); cv.width = c.width; cv.height = c.height;
      var x = cv.getContext('2d'); x.setTransform(P.dpr, 0, 0, P.dpr, 0, 0); x.textBaseline = 'alphabetic';
      Array.prototype.forEach.call(ws, function (w) {
        var cs = getComputedStyle(w), r = w.getBoundingClientRect(), b = w.lastChild.getBoundingClientRect();
        x.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; x.fillStyle = cs.color;
        escrever(x, w.firstChild.nodeValue, r.left - R.left, b.top - R.top, parseFloat(cs.letterSpacing) || 0);
      });
      P.texto(i, cv);
    });
  };
  /* só a capa (profundidade) e a Edição 2 (título atrás do grupo) precisam de WebGL; nas outras a câmera é um zoom igual na foto toda, feito em CSS, bem mais leve */
  Cena.prototype.leveCss = function () { return this.dom || this.id === 'mata' || !!this.frente; };
  Cena.prototype.ligar = function () {
    var me = this; if (!temGL || this.leveCss()) { this.el.classList.add('sem-gl'); return Promise.resolve(false); }
    return this.palco.ligar().then(function (ok) { me.el.classList.toggle('gl-on', !!ok); me.el.classList.toggle('sem-gl', !ok); return ok; });
  };
  Cena.prototype.desligar = function () { this.palco.desligar(); this.el.classList.remove('gl-on'); };

  /* capa: o título mora no céu, logo acima do cume, sem encostar na pedra */
  /* capa: os logos ocupam o céu, entre o alto da tela e a crista da serra */
  COREO.capa = { layout: function (c) {
    var rc = c.palco.V.recorte, ceu = c.pin.querySelector('.capa-ceu'); if (!rc || !ceu) return;
    var crista = c.palco.naTela(0, rc[0])[1];
    ceu.style.height = c.palco.naTela(0, rc[1] - .03)[1] + 'px';   /* abaixo disso os logos já estão escondidos pela serra */
    ceu.style.setProperty('--ceu', Math.max(190, crista) + 'px');
  } };
  /* trilha: o título mora no céu entre os dois braços desfocados; some atrás da chapada */
  COREO.trilha = {
    layout: function (c) {
      var P = c.palco, b = P.V.ceu, g = gutPx(), nav = document.querySelector('.nav'), nh = ANIM && nav ? nav.offsetTop + nav.offsetHeight : 0;
      /* título menor, no meio da tela e no meio do céu (entre o menu e a crista) */
      var t = c.view.querySelector('.tr-tit'), corte = Math.max(0, -c.view.offsetTop), y0 = corte + nh + Math.max(12, P.vh * .025), yb = P.naTela(0, b[3])[1] - Math.max(12, P.vh * .02);
      encaixar(t, g, P.vw - g, y0, yb);
      t.style.top = (y0 + Math.max(0, parseFloat(t.style.top) - y0) * .45) + 'px';
      c.e.A.mult = .5;
    }
  };

  /* título no céu (cenas genéricas): cabe na caixa de céu da foto, logo acima do terreno */
  COREO.ceu = {
    layout: function (c) {
      var P = c.palco, b = P.V.ceu, g = gutPx(), nav = document.querySelector('.nav'), nh = ANIM && nav ? nav.offsetTop + nav.offsetHeight : 0;
      var x0 = Math.max(g, P.naTela(Math.max(0, b[0]), 0)[0]), x1 = Math.min(P.vw - g, P.naTela(Math.min(1, b[2]), 0)[0]);
      var t = c.view.querySelector('[data-tit]'), y0 = nh + Math.max(10, P.vh * .025);
      encaixar(t, x0, x1, y0, P.naTela(0, b[3])[1] - Math.max(12, P.vh * .028));
      if (c.frente && P.nome === 'larga') t.style.top = y0 + Math.max(0, parseFloat(t.style.top) - y0) * .55 + 'px';   /* Itatiaia no computador: título no meio do céu */
      c.e.A.mult = c.el.classList.contains('noite') ? 0 : .5;
      c.e.A.rec = c.cfg.semMascara ? 0 : 1;   /* cena em que o terreno não separa bem do céu (neblina): o título fica sempre inteiro por cima */
    }
  };

  COREO.voo = {};
  COREO.s10 = { layout: function (c) {       /* o selo da edição fica no céu, ao lado do motorista */
    var P = c.palco, b = P.V.ceu, g = gutPx(), nav = document.querySelector('.nav'), nh = ANIM && nav ? nav.offsetTop + nav.offsetHeight : 0;
    encaixar(c.view.querySelector('[data-tit]'), Math.max(g, P.naTela(Math.max(0, b[0]), 0)[0]), Math.min(P.vw - g, P.naTela(Math.min(1, b[2]), 0)[0]), nh + Math.max(10, P.vh * .03), P.naTela(0, b[3])[1] - Math.max(12, P.vh * .04));
    c.e.A.mult = .5;
  } };

  Array.prototype.forEach.call(document.querySelectorAll('.stage[data-palco]'), function (el) { if (CENAS[el.getAttribute('data-palco')]) cenas.push(new Cena(el)); });
  function medirCenas(forcar) { cenas.forEach(function (c) { c.medir(forcar); }); }
  medirCenas(true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medirCenas(true); });
  window.addEventListener('load', function () { medirCenas(true); });
  var tmr; window.addEventListener('resize', function () { clearTimeout(tmr); tmr = setTimeout(function () { medirCenas(false); }, 120); });

  if (STATIC || typeof gsap === 'undefined') { document.documentElement.classList.add('static'); cenas.forEach(function (c) { c.el.classList.add('sem-gl'); });
    var mq = document.getElementById('mp-gl'), mg = C.itatiaia.mapa && C.itatiaia.mapa.geral;   /* sem animação: mapa parado, com a visão geral do parque */
    if (mq && mg && !PRINT) { var fr = document.createElement('iframe'); fr.className = 'mp-gm'; fr.title = 'Mapa do Parque Nacional do Itatiaia'; fr.loading = 'lazy'; fr.src = 'https://maps.google.com/maps?q=' + mg.lat + ',' + mg.lng + '&t=k&z=12&ie=UTF8&iwloc=&output=embed'; mq.style.display = 'none'; mq.parentNode.insertBefore(fr, mq); }
    return; }
  gsap.registerPlugin(ScrollTrigger);
  var finais = [];   /* funções que levam números e barras ao valor final (impressão direta) */
  ScrollTrigger.config({ ignoreMobileResize: true });   /* no celular a barra do navegador some e volta: não recalcular tudo a cada vez */

  var lenis = null;
  if (LEVE) {   /* celular: rolagem do próprio aparelho, sem biblioteca no meio */
    gsap.config({ force3D: true });   /* a camada não é criada e desfeita a cada cena (piscava no iPhone) */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) { var t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } });
    });
  } else if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.065, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var t = document.querySelector(a.getAttribute('href')); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.4 });
      });
    });
  }

  window.GE = { lenis: lenis, cenas: cenas };   /* para testes e depuração */

  /* barra de progresso */
  if (!LEVE) gsap.to('.prog i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  /* menu aparece depois da capa */
  ScrollTrigger.create({ trigger: '#o-que-e', start: 'top 60%', endTrigger: '#contato', end: 'bottom top', toggleClass: { targets: '.nav', className: 'on' } });

  /* ---------- cenas imersivas: câmera, ponteiro e rolagem ---------- */
  var TOQUE = window.matchMedia('(hover: none)').matches, alvoP = [0, 0];
  if (!TOQUE) window.addEventListener('pointermove', function (ev) { alvoP = [(ev.clientX / window.innerWidth - .5) * 2, (ev.clientY / window.innerHeight - .5) * 2]; }, { passive: true });
  if ('IntersectionObserver' in window) {
    var perto = new IntersectionObserver(function (es) { es.forEach(function (en) { var c = en.target.__cena; if (en.isIntersecting) c.ligar(); else if (c.palco.gl) c.desligar(); }); }, { rootMargin: '130% 0px' });
    var naTela = new IntersectionObserver(function (es) { es.forEach(function (en) { en.target.__cena.ativa = en.isIntersecting; }); });
    cenas.forEach(function (c) { c.el.__cena = c; perto.observe(c.el); naTela.observe(c.el); });
  } else cenas.forEach(function (c) { c.ativa = true; c.ligar(); });
  gsap.ticker.add(function () {
    cenas.forEach(function (c) {
      if (!c.ativa) return;
      c.e.px += (alvoP[0] - c.e.px) * .05; c.e.py += (alvoP[1] - c.e.py) * .05;
      if (Math.abs(alvoP[0] - c.e.px) < .0005) c.e.px = alvoP[0];
      if (Math.abs(alvoP[1] - c.e.py) < .0005) c.e.py = alvoP[1];
      c.palco.desenhar();
    });
  });

  /* capa: os logos entram; na rolagem a câmera avança e eles sobem e somem */
  COREO.capa.intro = function (c) {
    if (window.pageYOffset > window.innerHeight * .4) return;
    if (LEVE) { nascer(c.pin.querySelector('.capa-marcas'), c, .58, .15); gsap.from(c.pin.querySelectorAll('.capa-base > *'), { autoAlpha: 0, duration: .8, stagger: .1, delay: .9 }); return; }
    gsap.timeline({ delay: .1 })
      .from(c.pin.querySelectorAll('.capa-logos > *'), { autoAlpha: 0, y: 22, duration: .9, ease: 'power3.out', stagger: .09 }, .05)
      .from(c.pin.querySelectorAll('.capa-base > *'), { autoAlpha: 0, y: 18, duration: .8, ease: 'power3.out', stagger: .09 }, .5);
  };
  COREO.capa.linha = function (c, tl, D) {
    var mk = c.pin.querySelector('.capa-marcas'), fim = D - 1 + .4;
    tl.fromTo(c.plate, { scale: 1 }, { scale: LEVE ? 1.06 : 1.09, duration: D }, 0).fromTo(c.frente, { scale: 1 }, { scale: LEVE ? 1.1 : 1.17, duration: D }, 0)   /* a serra avança mais que o céu: dá a profundidade */
      .to(c.pin.querySelector('.capa-base'), { autoAlpha: 0, duration: .3 }, .05)
      .fromTo(mk, { y: 0 }, { y: function () { return c.palco.naTela(0, .58)[1] - mk.firstElementChild.offsetTop; }, duration: fim - .06, ease: 'power1.in' }, .06)
      .to(mk, { autoAlpha: 0, duration: .04 }, fim);
  };

  /* trilha: os braços se abrem e mostram o título; ele se põe atrás da chapada; os textos passam pela câmera */
  COREO.trilha.linha = function (c, tl, D) {
    tl.to(c.e, { z: c.cfg.z || .22, duration: D }, 0).to(c.view.querySelector('[data-tit]'), { autoAlpha: 0, duration: D * .26 * umaTela(c), ease: 'power1.in' }, D * .24 * umaTela(c));   /* o título some quando os textos chegam */
  };
  COREO.trilha.chegada = function (c) {
    gsap.fromTo(c.e.A, { iy: .34 }, { iy: 0, ease: 'power2.out', scrollTrigger: { trigger: c.el, start: 'top 80%', end: 'top 8%', scrub: .3 } });
  };

  /* textos que passam pela câmera enquanto ela avança (cena sem título dentro da foto) */
  COREO.voo.linha = function (c, tl, D) { tl.to(c.e, { z: .4, duration: D }, 0); };
  /* dentro da S10: a moldura (volante, mãos, motorista) passa pela câmera e sobra a estrada */
  COREO.s10.linha = function (c, tl, D) {
    var e = c.e;
    tl.to(e, { z: c.cfg.z || .3, duration: D }, 0)
      .to(e, { zf: 26, duration: D * .82, ease: 'power2.in' }, .1)
      .to(e, { fa: 0, duration: D * .22 }, D * .68)
      .to(e.A, { a: 0, dy: -.06, duration: .45 }, D * .32);
  };
  COREO.ceu.chegada = COREO.trilha.chegada;
  COREO.ceu.linha = function (c, tl, D) {
    var e = c.e, fica = c.el.hasAttribute('data-fica'), extras = c.view.querySelectorAll('.cx-kick, .cx-base, .cx-com');
    tl.to(e, { z: c.cfg.z || (fica ? .35 : .6), duration: D }, 0);
    if (fica) return;
    var t0 = Math.max(.3, D - 1.5);
    if (c.dom) tl.to(c.view.querySelector('[data-tit]'), { autoAlpha: 0, duration: .5, ease: 'power1.in' }, t0);   /* sem máscara: o título some em vez de descer atrás do terreno */
    else tl.to(e.A, { dy: .44, duration: .85, ease: 'power1.in' }, t0);
    if (extras.length) tl.to(extras, { autoAlpha: 0, duration: .3 }, t0);
  };

  /* ---- celular ----
     Regra: nada fica preso na tela (position: sticky) nem é movido pelo código durante a rolagem. No iPhone a rolagem corre separada do JavaScript;
     quando os dois mexem na mesma coisa, ela treme. As animações tocam sozinhas, por tempo, quando a parte aparece. */
  function aoVer(el, quanto, fn) {
    if (!el) return; if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { io.disconnect(); fn(); } }); }, { threshold: quanto }); io.observe(el);
  }
  /* o título nasce de trás da serra e sobe para o céu */
  function nascer(t, c, ate, espera) {
    var topo = t.offsetTop, filho = t.firstElementChild, y = c.palco.naTela(0, ate)[1] - topo - (c.co === COREO.capa && filho ? filho.offsetTop : 0);
    gsap.fromTo(t, { y: Math.max(60, y) }, { y: 0, duration: 1.7, delay: espera || 0, ease: 'power3.out', clearProps: 'transform' });
  }
  var SOBE = { trilha: 90, agora: 46, ed1: 40, contato: 46 };   /* px */
  if (LEVE) {
    cenas.forEach(function (c) {
      if (c.id !== 'itatiaia') return;
      var t = c.view.querySelector('[data-tit]'); t.style.visibility = 'hidden';
      aoVer(c.view, .5, function () { t.style.visibility = ''; nascer(t, c, .6, 0); });
    });
    /* a foto sobe devagar por trás do título quando a cena chega (a sobra fica embaixo, fora da vista) */
    cenas.forEach(function (c) {
      if (!SOBE[c.id]) return;
      c.plate.classList.add('folga'); gsap.set(c.plate, { y: 0 });
      aoVer(c.el.querySelector('.st-type') || c.view, .1, function () { gsap.to(c.plate, { y: -SOBE[c.id], duration: 2, ease: 'power3.out' }); });
    });
    gsap.utils.toArray('.pilha .fl-card').forEach(function (e, i) {
      var giro = [-1, .9, -.6][i % 3]; gsap.set(e, { opacity: 0, y: 70, rotation: giro * 5 });
      aoVer(e, .25, function () { gsap.to(e, { opacity: 1, y: 0, rotation: giro, duration: .75, ease: 'power3.out' }); });
    });
  }
  /* que parte da rolagem da cena corresponde a uma tela (a cena da trilha é mais longa, por causa do destaque dos cards) */
  function umaTela(c) { return Math.min(1, window.innerHeight / Math.max(1, c.el.offsetHeight - window.innerHeight)); }
  /* trilha: a pilha fica parada na tela e os cards sobem um a um, empilhando na vertical; no fim, os três estão à vista */
  if (!LEVE) gsap.utils.toArray('.fl-grid.pilha').forEach(function (g) {
    var cs = gsap.utils.toArray(g.children), ov = g.parentNode;
    if (g.offsetHeight > window.innerHeight * .86) return;   /* tela baixa demais para os três caberem: rolam normalmente */
    ov.classList.add('segura');
    var topo = 0, folga = 1, padT = 0;
    var centrar = function () {
      var gh = g.offsetHeight, k = getComputedStyle(ov); padT = parseFloat(k.paddingTop) || 0;
      topo = Math.max(84, (window.innerHeight - gh) / 2 + 24); g.style.top = topo + 'px'; ov.style.setProperty('--fgh', gh + 'px');
      folga = Math.max(1, ov.offsetHeight - padT - (parseFloat(k.paddingBottom) || 0) - gh);
    };
    centrar(); ScrollTrigger.addEventListener('refreshInit', centrar);
    var tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: ov, start: function () { return 'top ' + (topo - padT) + 'px'; }, end: function () { return '+=' + folga; }, scrub: LEVE ? true : .2, invalidateOnRefresh: true } });
    tl.to({}, { duration: 1 }, 0);
    cs.slice(1).forEach(function (e, i) {
      tl.fromTo(e, { y: function () { return window.innerHeight - topo - e.offsetTop + 60; } }, { y: 0, duration: .4 }, .04 + i * .46);
    });
  });
  /* virada do ano: um canvas escuro com os números recortados, por cima da foto. O zoom é desenhado em vetor (sempre nítido) */
  (function () {
    var el = document.querySelector('.vira'); if (!el) return;
    var cv = el.querySelector('.vi-cv'), g = cv.getContext('2d'), foto = el.querySelector('.vi-foto'), h = el.querySelector('.vi-h'), ano = el.querySelector('.vi-ano'), a = el.querySelector('.vi-a'), b = el.querySelector('.vi-b');
    var ds = [].slice.call(ano.children), novo = ds.map(function (d) { return d.textContent; }), velho = String(parseInt(novo.join(''), 10) - 1).split('');
    var e = { gira: 0, luz: .3, z: 0 }, W = 1, H = 1, R = 1, fs = 100, cx = [], alvo = [0, 0, 10], FUNDO = '#002D30';
    var fonte = function (px) { return '700 ' + px + 'px "Instrument Sans", sans-serif'; };
    /* ponto mais "cheio" do último número: é por ele que a câmera passa */
    function miolo(ch) {
      var n = 160, t = document.createElement('canvas'); t.width = t.height = n; var q = t.getContext('2d', { willReadFrequently: true });
      q.font = fonte(n * .9); q.textAlign = 'center'; q.fillText(ch, n / 2, n * .85);
      var px = q.getImageData(0, 0, n, n).data, d = new Float32Array(n * n), i, x, y, m = 0, k = 0;
      for (i = 0; i < n * n; i++) d[i] = px[i * 4 + 3] > 128 ? 1e4 : 0;
      for (y = 1; y < n - 1; y++) for (x = 1; x < n - 1; x++) { i = y * n + x; d[i] = Math.min(d[i], d[i - 1] + 1, d[i - n] + 1, d[i - n - 1] + 1.41, d[i - n + 1] + 1.41); }
      for (y = n - 2; y > 0; y--) for (x = n - 2; x > 0; x--) { i = y * n + x; d[i] = Math.min(d[i], d[i + 1] + 1, d[i + n] + 1, d[i + n + 1] + 1.41, d[i + n - 1] + 1.41); if (d[i] > m) { m = d[i]; k = i; } }
      return [(k % n - n / 2) / (n * .9), (Math.floor(k / n) - n * .85) / (n * .9), m / (n * .9)];   /* em relação à base do número, em "em" */
    }
    function medir() {
      var pin = cv.parentNode; W = pin.clientWidth; H = pin.clientHeight;
      R = Math.min(window.devicePixelRatio || 1, LEVE ? 1.75 : 2, Math.sqrt(5.5e6 / (W * H))); cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      b.style.fontSize = a.style.fontSize = ''; h.style.transform = '';
      if (!ALTA) { var s0 = parseFloat(getComputedStyle(b).fontSize); b.style.fontSize = a.style.fontSize = Math.min(H * .135, s0 * (ano.offsetWidth - parseFloat(getComputedStyle(ano).fontSize) * .035) / b.offsetWidth) + 'px'; }   /* a frase fica com a largura exata do ano */
      fs = parseFloat(getComputedStyle(ano).fontSize); g.font = fonte(fs);
      var cap = g.measureText('0').actualBoundingBoxAscent, ox = h.offsetLeft + ano.offsetLeft, oy = h.offsetTop + ano.offsetTop;
      cx = ds.map(function (d) { return [ox + d.offsetLeft + d.offsetWidth / 2, oy + d.offsetTop + (d.offsetHeight + cap) / 2, d.offsetWidth, d.offsetHeight]; });
      var u = cx[cx.length - 1], q = miolo(novo[novo.length - 1]); alvo = [u[0] + q[0] * fs, u[1] + q[1] * fs, q[2] * fs];
      pintar();
    }
    function pintar() {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      if (e.z >= 1) { g.clearRect(0, 0, cv.width, cv.height); return; }
      g.fillStyle = FUNDO; g.clearRect(0, 0, cv.width, cv.height); g.fillRect(0, 0, cv.width, cv.height);
      var S = Math.pow(Math.hypot(W, H) / 2 / alvo[2] * 1.15, e.z), t = 1 - Math.pow(1 - e.z, 2), X = alvo[0] + (W / 2 - alvo[0]) * t, Y = alvo[1] + (H / 2 - alvo[1]) * t;
      g.globalCompositeOperation = 'destination-out'; g.globalAlpha = e.luz; g.font = fonte(fs); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.setTransform(R * S, 0, 0, R * S, R * (X - alvo[0] * S), R * (Y - alvo[1] * S));
      cx.forEach(function (p, i) {
        var x0 = X + (p[0] - p[2] - alvo[0]) * S, x1 = X + (p[0] + p[2] - alvo[0]) * S; if (x1 < 0 || x0 > W) return;
        if (velho[i] === novo[i] || e.gira >= 1) { g.fillText(novo[i], p[0], p[1]); return; }
        var v = p[3] * 1.12, y = p[1];   /* o número velho sobe e o novo entra por baixo, dentro da janela dele */
        g.save(); g.beginPath(); g.rect(p[0] - p[2] * .6, y - p[3] * 1.02, p[2] * 1.2, p[3] * 1.06); g.clip();
        g.fillText(velho[i], p[0], y - v * e.gira); g.fillText(novo[i], p[0], y + v * (1 - e.gira)); g.restore();
      });
    }
    medir(); if (document.fonts && document.fonts.load) document.fonts.load('700 100px "Instrument Sans"').then(medir);
    ScrollTrigger.addEventListener('refreshInit', medir);
    gsap.set(b, { autoAlpha: 0, y: 26 });
    if (LEVE) {   /* celular: toca sozinha, por tempo: o ano vira, a frase entra, a câmera atravessa o número e a frase volta sobre a foto */
      gsap.set('.vi-fim', { autoAlpha: 0, y: 24 }); gsap.set(foto, { scale: 1.16 });
      aoVer(cv, .6, function () {
        gsap.timeline()
          .to(e, { gira: 1, duration: 1.15, ease: 'expo.inOut', onUpdate: pintar }, .1).to(e, { luz: 1, duration: .8, ease: 'power2.out', onUpdate: pintar }, .75).to(b, { autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out' }, .95)
          .to(h, { autoAlpha: 0, duration: .35 }, 3.3).to(e, { z: 1, duration: 1.8, ease: 'power2.in', onUpdate: pintar }, 3.3)
          .to(el.querySelector('.vi-sol'), { autoAlpha: 0, duration: 1.4 }, 3.5).to(foto, { scale: 1, duration: 2.4, ease: 'power2.inOut' }, 3.3)
          .to('.vi-fim', { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out' }, 4.9).add(function () { cv.style.display = 'none'; }, 5.3);
      });
      return;
    }
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 32%', once: true }, onUpdate: pintar })
      .to(e, { gira: 1, duration: 1.15, ease: 'expo.inOut' }, .1).to(e, { luz: 1, duration: .8, ease: 'power2.out' }, .75).to(b, { autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out' }, .95);
    var D = parseFloat(getComputedStyle(el).getPropertyValue('--viagem')) || 2.4, F = D - 1;   /* a última tela é a seção laranja subindo */
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: LEVE ? true : .2, invalidateOnRefresh: true } })
      .to({}, { duration: D }, 0)
      .fromTo(foto, { scale: ALTA ? 1.16 : 1.26, yPercent: ALTA ? -2 : -10 }, { scale: 1, yPercent: 0, duration: F + .1, ease: 'power1.inOut' }, 0)
      .to(h, { autoAlpha: 0, scale: 1.25, duration: .22 }, .28)
      .to(el.querySelector('.vi-sol'), { autoAlpha: 0, duration: F - .6 }, .42)
      .to(e, { z: 1, duration: F - .42, ease: 'power1.in', onUpdate: pintar }, .28);
  })();
  /* o título desce e se esconde atrás do recorte da serra */
  function descer(c, tl, D) {
    var t = c.view.querySelector('[data-tit]'), fim = D - 1 + .42;
    tl.fromTo(t, { y: 0 }, { y: function () { return c.palco.naTela(0, .6)[1] - t.offsetTop; }, duration: fim - .12, ease: 'power1.in' }, .12)
      .to(t, { autoAlpha: 0, duration: .04 }, fim);
  }
  if (!LEVE) cenas.forEach(function (c) {
    var D = parseFloat(getComputedStyle(c.el).getPropertyValue('--viagem')) || 2;
    var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: c.el, start: 'top top', end: 'bottom bottom', scrub: LEVE ? true : (TOQUE ? .5 : .15), invalidateOnRefresh: true } });
    tl.to({}, { duration: D }, 0);
    if (c.leveCss()) {
      var fg = c.palco.V.fuga || [.5, .55], zz = (c.id === 'mata' ? .4 : (c.cfg.z || .25)) * (c.cfg.k0 || .5);
      c.plate.style.transformOrigin = fg[0] * 100 + '% ' + fg[1] * 100 + '%'; c.plate.style.willChange = 'transform';
      if (c.co !== COREO.capa) tl.fromTo(c.frente ? [c.plate, c.frente] : c.plate, { scale: 1 }, { scale: 1 / (1 - zz), duration: D }, 0);
      if (c.frente && c.co !== COREO.capa) { descer(c, tl, D); return; }
    }
    if (c.co.linha) c.co.linha(c, tl, D);
    if (c.co.chegada && !c.dom) c.co.chegada(c);
  });
  if (cenas[0] && cenas[0].co.intro) {
    var c0 = cenas[0];
    Promise.race([c0.ligar(), new Promise(function (ok) { setTimeout(ok, 1800); })]).then(function () { c0.co.intro(c0); });
  }
  /* a serra da seção seguinte sobe em dois planos */
  if (!LEVE) gsap.utils.toArray('.rise .rb').forEach(function (p) {
    gsap.fromTo(p, { yPercent: 38 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: p.closest('.sec'), start: 'top bottom', end: 'top 35%', scrub: true } });
  });

  /* cachoeira: a parte forte de cada frase vai do branco ao amarelo, palavra por palavra, conforme a rolagem (e volta ao subir).
     Só a cor muda, nada se move: por isso pode seguir a rolagem também no celular. */
  gsap.utils.toArray('.lx-g').forEach(function (p) {
    var ws = gsap.utils.toArray(p.querySelectorAll('.ac')), n = 0; if (!ws.length) return;
    var acender = function (self) {
      var k = Math.round(self.progress * ws.length); if (k === n) return; n = k;
      ws.forEach(function (w, i) { w.classList.toggle('on', i < k); });
    };
    ScrollTrigger.create({ trigger: p, start: 'top 74%', end: function () { return 'bottom ' + (ws.length > 5 ? 60 : 56) + '%'; }, onUpdate: acender, onRefresh: acender });
  });

  /* texto "O offline virou o novo luxo": a foto do pôr do sol continua ao fundo, escurecida, e as palavras acendem com a rolagem */
  var atw = gsap.utils.toArray('.agora-txt .rev .w');
  if (atw.length && !LEVE) {
    gsap.set(atw, { opacity: .16 });
    gsap.to(atw, { opacity: 1, ease: 'none', stagger: .12, scrollTrigger: { trigger: '.agora-txt .rev', start: 'top 78%', end: 'bottom 52%', scrub: .4 } });
    finais.push(function () { gsap.set(atw, { opacity: 1 }); });
  }
  /* mapa topográfico: as curvas deslizam devagar e a rota se desenha com a rolagem */
  var atl = document.querySelector('.at-linha');
  if (atl && !LEVE) {
    var atlen = atl.getTotalLength();
    gsap.set(atl, { strokeDasharray: '2 14', strokeDashoffset: 0 });
    gsap.set('.at-pts circle', { opacity: 0, scale: .4, transformOrigin: '50% 50%', transformBox: 'fill-box' });
    var attl = gsap.timeline({ scrollTrigger: { trigger: '.agora-txt', start: 'top 100%', end: 'top 20%', scrub: .6 } });   /* a rota começa a se desenhar já quando a seção entra na tela */
    attl.fromTo('.at-rota', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', duration: 1 }, 0)
        .to('.at-pts circle', { opacity: 1, scale: 1, stagger: .28, duration: .2 }, .15);
    gsap.fromTo('.at-curvas', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.agora-txt', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  if (!LEVE) gsap.utils.toArray('.at-bg img').forEach(function (im) {
    gsap.fromTo(im, { yPercent: -7, scale: 1.12 }, { yPercent: 7, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.agora-txt', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* portal da segunda dobra: a moldura da foto cresce até a tela cheia; texto e pílulas saem antes */
  var pt = document.querySelector('.portal');
  if (pt) {
    var ptm = window.innerWidth < 820, ptf = pt.querySelector('.pt-frame'), pti = ptf.querySelector('img'), ptx = pt.querySelector('.pt-in'), ptp = gsap.utils.toArray('.pt-pill');
    gsap.set(ptf, { clipPath: ptm ? 'inset(47% 6% 7% 6% round 26px)' : 'inset(11% 5% 11% 54% round 34px)' });
    gsap.set(pti, { scale: 1.12, xPercent: ptm ? 0 : 24 });   /* no computador a moldura mostra só o lado direito da tela: desloca a foto para o homem ficar dentro dela */
    gsap.set(ptp, { autoAlpha: 0 });
    gsap.timeline({ scrollTrigger: { trigger: pt, start: 'top top', end: 'bottom bottom', scrub: .5, invalidateOnRefresh: true } })
      .fromTo(ptp, { autoAlpha: 0, y: 26, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: .22, stagger: .08, ease: 'power2.out' }, 0)
      .to(ptp, { y: function (i) { return -34 - i * 16; }, duration: .6, ease: 'none' }, .1)
      .to(pti, { scale: 1.08, duration: .6, ease: 'none' }, 0)
      .to(ptx, { autoAlpha: 0, y: -64, duration: .3, ease: 'power1.in' }, .42)
      .to(ptp, { autoAlpha: 0, duration: .22 }, .5)
      .to(ptf, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .8, ease: 'power2.inOut' }, .52)
      .to(pti, { scale: 1, xPercent: 0, duration: .8, ease: 'power2.inOut' }, .52)
      .to({}, { duration: .3 });
  }

  /* transição orgânica: a "costa" sobe do fundo, a camada de trás primeiro, e as ilhas crescem e derivam; o ruído do filtro se move com a rolagem */
  /* a borda da seção que sobe já nasce orgânica (nada de aparecer de baixo); as duas cristas andam em sentidos opostos com a rolagem */
  if (!LEVE) gsap.utils.toArray('.sobe>.rise').forEach(function (sv) {
    var rb = sv.querySelector('path.rb'), rf = sv.querySelector('path.rf'), sec = sv.parentNode;
    gsap.fromTo(rb, { x: -70, y: 20 }, { x: 50, y: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 108%', end: 'top 20%', scrub: .8 } });
    gsap.fromTo(rf, { x: 50, y: 8 }, { x: -40, y: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 108%', end: 'top 20%', scrub: .8 } });
  });
  /* celular: o voo de cada cume toca quando o bloco aparece e para quando sai. O vídeo começa igual à imagem que está embaixo dele, então a troca não aparece.
     Se o aparelho não deixar tocar sozinho (modo de pouca energia), fica a imagem do cume já de perto. */
  gsap.utils.toArray('.cm-voo').forEach(function (q) {
    var v = q.querySelector('video'), im = q.querySelector('img'); v.muted = true; v.defaultMuted = true;
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es, io) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); im.loading = 'eager'; v.preload = 'auto'; v.load(); } }, { rootMargin: '160% 0px' }).observe(q);
    new IntersectionObserver(function (es) {
      var en = es[es.length - 1];
      if (en.isIntersecting && en.intersectionRatio >= .4) { if (!v.paused || v.ended) return; var p = v.play(); if (p && p.then) p.then(function () { v.classList.add('on'); }).catch(function () { if (!v.classList.contains('on')) im.src = im.getAttribute('data-fim'); }); else v.classList.add('on'); }
      else if (!en.isIntersecting && !v.ended) v.pause();
    }, { threshold: [0, .4] }).observe(q);
  });
  /* mapa 3D (MapLibre, sem chave): voa para o cume do card que está no centro da tela */
  var mpCards = gsap.utils.toArray('.mp-card'), mpEl = document.getElementById('mp-gl'), mpLeg = document.querySelector('.mp-leg');
  if (mpCards.length && mpEl) {
    var MP = C.itatiaia.mapa, mpMap = null, mpPend = 0, mpPins = [], mpMobile = window.innerWidth < 820;
    var nomes = ['Parque Nacional do Itatiaia'].concat(mpCards.map(function (c) { return c.querySelector('h3').textContent; }));
    var voar = function (i) {
      if (!mpMap || !mpEstilo) { mpPend = i; return; }
      mpPins.forEach(function (p, k) { p.classList.toggle('on', k === i - 1); });
      if (i === 0) {
        mpMap.flyTo({ center: [MP.geral.lng, MP.geral.lat], zoom: MP.geral.z - (mpMobile ? .4 : 0), pitch: MP.geral.pitch, bearing: 0, duration: 2600, essential: true });
      } else {
        var c = mpCards[i - 1], brg = +c.dataset.brg;
        mpMap.flyTo({ center: [+c.dataset.lng, +c.dataset.lat], zoom: MP.zoom - (mpMobile ? .5 : 0), pitch: MP.pitch - (mpMobile ? 8 : 0), bearing: brg, duration: 3200, curve: 1.7, essential: true });
        mpMap.once('moveend', function () { if (mpAtivo === i) mpMap.rotateTo(brg + 28, { duration: 16000, easing: function (t) { return t; } }); });
      }
    };
    var mpAtivo = 0, mpEstilo = false;
    var ativar = function (i) {
      mpAtivo = i;
      mpCards.forEach(function (c, k) { c.classList.toggle('on', k === i - 1); });
      if (mpLeg) mpLeg.textContent = nomes[i];
      if (emReserva) { atualizarReserva(i); return; }
      if (!mpDog && i > 0) mpDog = setTimeout(function () { if (!mpLoadOk) reserva(); }, 9000);   /* vigia: 9 s com o mapa à vista e nenhum bloco recebido */
      voar(i);
    };
    /* a biblioteca do mapa (210 KB) só é baixada quando a pessoa chega perto: ela não pesa na abertura da página */
    var libPronta = null;
    var carregarLib = function (cb) {
      if (window.maplibregl) { cb(); return; }
      if (libPronta) { libPronta.push(cb); return; }
      libPronta = [cb];
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'vendor/maplibre-gl.css?v=' + (window.GE_V || ''); document.head.appendChild(l);
      var s = document.createElement('script'); s.src = BASE + 'vendor/maplibre-gl.js?v=' + (window.GE_V || ''); s.async = true;
      s.onload = function () { var f = libPronta; libPronta = null; f.forEach(function (fn) { fn(); }); };
      document.head.appendChild(s);
    };
    /* aquecimento: já na segunda dobra, baixa em segundo plano os blocos de imagem e de relevo dos três cumes (para o voo não esperar a rede) */
    var aquecido = false;
    /* reserva: se o navegador não conseguir o mapa 3D (WebGL indisponível ou rede bloqueada), mostra o Google Maps incorporado, que não precisa de chave */
    var emReserva = false, mpIframe = null, mpLoadOk = false, mpDog = null;
    var gmUrl = function (lat, lng, z) { return 'https://maps.google.com/maps?q=' + lat + ',' + lng + '&t=k&z=' + z + '&ie=UTF8&iwloc=&output=embed'; };
    var reserva = function () {
      if (emReserva) return; emReserva = true;
      if (mpMap) { try { mpMap.remove(); } catch (e) {} mpMap = null; }
      mpEl.style.display = 'none';
      mpIframe = document.createElement('iframe'); mpIframe.className = 'mp-gm'; mpIframe.setAttribute('title', 'Mapa'); mpIframe.setAttribute('loading', 'lazy'); mpIframe.setAttribute('tabindex', '-1');
      mpEl.parentNode.insertBefore(mpIframe, mpEl); atualizarReserva(mpAtivo);
    };
    var atualizarReserva = function (i) {
      if (!mpIframe) return;
      var lat = MP.geral.lat, lng = MP.geral.lng, z = 12;
      if (i > 0) { var c = mpCards[i - 1]; lat = +c.dataset.lat; lng = +c.dataset.lng; z = 14; }
      mpIframe.src = gmUrl(lat, lng, z);
    };
    var ocioso = function (fn, ms) { if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: ms + 1500 }); else setTimeout(fn, ms); };
    var aquecerMapa = function () {
      if (aquecido || window.GE_NOAQ) return; aquecido = true;
      var cx = navigator.connection || {}; if (cx.saveData || /(^|-)[23]g$/.test(cx.effectiveType || '') || window.innerWidth < 820) return;   /* celular e conexão lenta: não aquece */
      carregarLib(function () {});
      var centros = [[MP.geral.lat, MP.geral.lng]].concat(mpCards.map(function (c) { return [+c.dataset.lat, +c.dataset.lng]; }));
      var urls = {};
      centros.forEach(function (c) {
        [12, 13, 14, 15].forEach(function (z) {
          var n = Math.pow(2, z), la = c[0] * Math.PI / 180, x0 = Math.floor((c[1] + 180) / 360 * n), y0 = Math.floor((1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * n);
          for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
            var x = x0 + dx, y = y0 + dy;
            urls['https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/' + z + '/' + y + '/' + x] = 1;
            urls['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/' + z + '/' + x + '/' + y + '.png'] = 1;
          }
        });
      });
      var fila = Object.keys(urls), ativos = 0;
      var proximo = function () {
        while (ativos < 3 && fila.length) {
          ativos++;
          fetch(fila.shift(), { priority: 'low', headers: { Accept: 'image/webp,*/*' } }).then(function (r) { return r.blob(); }).catch(function () {}).then(function () { ativos--; ocioso(proximo, 60); });
        }
      };
      ocioso(proximo, 1500);
    };
    var criarMapa = function () {
      if (mpMap || emReserva) return;
      if (!window.maplibregl) { carregarLib(criarMapa); return; }
      try {
        mpMap = new maplibregl.Map({
          container: mpEl, interactive: false, attributionControl: false, maxPitch: 85, fadeDuration: 300,
          center: [MP.geral.lng, MP.geral.lat], zoom: MP.geral.z, pitch: MP.geral.pitch, bearing: 0,
          style: { version: 8,
            sources: {
              sat: { type: 'raster', tileSize: 256, maxzoom: 18, tiles: ['https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], attribution: 'Imagens: Esri, Maxar, Earthstar Geographics' },
              dem: { type: 'raster-dem', tileSize: 256, maxzoom: 15, encoding: 'terrarium', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], attribution: 'Relevo: Mapzen / AWS Terrain Tiles' },
              dem2: { type: 'raster-dem', tileSize: 256, maxzoom: 15, encoding: 'terrarium', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'] }
            },
            layers: [
              { id: 'sat', type: 'raster', source: 'sat' },
              { id: 'hill', type: 'hillshade', source: 'dem2', paint: { 'hillshade-exaggeration': 0.4, 'hillshade-shadow-color': '#001418', 'hillshade-highlight-color': '#fff4d6', 'hillshade-accent-color': '#001418' } }
            ],
            terrain: { source: 'dem', exaggeration: MP.exagero || 1.5 }
          }
        });
      } catch (e) { reserva(); return; }
      mpEl.addEventListener('webglcontextlost', function () { reserva(); }, false);
      window.GE_MAPA = mpMap;
      mpMap.on('error', function (e) { if (window.console) console.warn('mapa:', e && e.error && e.error.message); });
      mpMap.on('sourcedata', function (e) { if (e.tile) mpLoadOk = true; });   /* para o vigia: já chegou algum bloco */
      /* a câmera só voa depois do primeiro carregamento completo: se voar antes de o relevo chegar, ela para embaixo da montanha e o quadro fica vazio */
      mpMap.once('load', function () {
        mpEstilo = true;
        mpCards.forEach(function (c) {
          var pin = document.createElement('div'); pin.className = 'mp-pin';
          pin.innerHTML = '<i></i><b>' + c.querySelector('h3').textContent + '</b>';
          new maplibregl.Marker({ element: pin, anchor: 'bottom' }).setLngLat([+c.dataset.lng, +c.dataset.lat]).addTo(mpMap);
          mpPins.push(pin);
        });
        voar(mpPend || mpAtivo);
      });
    };
    /* o mapa nasce fora do callback da rolagem (criado dentro dele, o MapLibre não chega a desenhar) */
    ScrollTrigger.create({ trigger: '#mapa', start: 'top 450%', once: true, onEnter: function () { setTimeout(criarMapa, 80); } });
    if (document.getElementById('o-que-e')) ScrollTrigger.create({ trigger: '#o-que-e', start: 'top 95%', once: true, onEnter: aquecerMapa });
    var mpLinha = mpMobile ? '74%' : '58%';   /* no celular o mapa ocupa o alto da tela: vale o card que está embaixo dele */
    mpCards.forEach(function (card, i) {
      ScrollTrigger.create({ trigger: card, start: 'top ' + mpLinha, end: 'bottom ' + mpLinha, onToggle: function (self) { if (self.isActive) ativar(i + 1); } });
    });
    ScrollTrigger.create({ trigger: mpCards[0], start: 'top 85%', onLeaveBack: function () { ativar(0); } });
  }

  /* galhos: um leve vaivém com a rolagem (o balanço fica no CSS, na imagem) */
  if (!LEVE) gsap.utils.toArray('.galho').forEach(function (g) {
    var sec = g.parentNode, dir = g.classList.contains('g-b') ? -1 : 1;
    gsap.fromTo(g, { yPercent: -8 * dir, xPercent: g.classList.contains('g-l') ? -4 : 4 }, { yPercent: 8 * dir, xPercent: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  /* parallax de imagens */
  if (!LEVE) gsap.utils.toArray('img.par').forEach(function (img) {
    var sp = parseFloat(img.dataset.speed) || 0.12, host = img.closest('.pw') || img.parentElement;
    gsap.fromTo(img, { yPercent: -sp * 50 }, { yPercent: sp * 50, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* celular: cada bloco sobe e aparece uma única vez, por tempo, assim que começa a entrar na tela (nada é movido durante a rolagem).
     O que já passou da tela aparece pronto, para nunca sobrar um vazio ao voltar. */
  function chegar(el) {
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight * .9) return;
    var g = el.matches('.stat, .plano-list li, .parc-list li, .mo') ? Array.prototype.indexOf.call(el.parentNode.children, el) % 2 : 0;
    var fim = parseFloat(getComputedStyle(el).opacity); el.style.opacity = 0;
    var io = new IntersectionObserver(function (es) {
      var en = es[es.length - 1], passou = en.boundingClientRect.bottom < 0;
      if (!en.isIntersecting && !passou) return;
      io.disconnect();
      if (passou) { el.style.opacity = ''; return; }
      gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: fim, duration: .8, delay: g * .09, ease: 'power3.out', clearProps: 'transform,opacity' });
    }, { rootMargin: '0px 0px -5% 0px' });
    io.observe(el);
  }

  /* entradas */
  var DO_FUNDO = '.opp-card, .stat, .plano-list li, .parc-list li, .cota, .quote, .ter-nums > div';   /* estes chegam "de longe", crescendo */
  gsap.utils.toArray('[data-rv]').forEach(function (el) {
    if (LEVE) { chegar(el); return; }
    var z = el.matches(DO_FUNDO), i = z ? Array.prototype.indexOf.call(el.parentNode.children, el) % 4 : 0;
    gsap.from(el, { y: z ? 54 : 36, scale: z ? .82 : 1, opacity: 0, duration: z ? 1.05 : .9, delay: i * .07, ease: 'power3.out', transformOrigin: '50% 70%', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* contadores */
  gsap.utils.toArray('.num').forEach(function (el) {
    var to = parseFloat(el.dataset.to), d = parseInt(el.dataset.d, 10) || 0, v = el.querySelector('.v');
    var o = { v: 0 }, tw = null;
    if (LEVE) { el.style.display = 'inline-block'; el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px'; }   /* celular: guarda a largura final, para nada andar enquanto o número conta */
    v.textContent = fmt(0, d);
    finais.push(function () { if (tw) tw.kill(); o.v = to; v.textContent = fmt(to, d); });
    var contar = function () { tw = gsap.to(o, { v: to, duration: LEVE ? 1.6 : 1.8, ease: 'power2.out', onUpdate: function () { v.textContent = fmt(o.v, d); } }); };
    if (LEVE) aoVer(el, .6, contar); else ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: contar });
  });

  /* barra de audiência */
  gsap.utils.toArray('.aud-bar span').forEach(function (s) {
    var w = s.dataset.w;
    if (LEVE) {
      s.style.width = w + '%'; gsap.set(s, { clipPath: 'inset(0 100% 0 0)' });
      aoVer(s.parentElement, .6, function () { gsap.to(s, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, delay: s.className === 'm' ? .25 : 0, ease: 'power3.out', clearProps: 'clipPath' }); });
      return;
    }
    gsap.fromTo(s, { width: '0%' }, { width: w + '%', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: s.parentElement, start: 'top 85%', once: true } });
    finais.push(function () { gsap.killTweensOf(s); s.style.width = w + '%'; });
  });

  /* impressão direta pelo navegador: números e barra já no valor final */
  window.addEventListener('beforeprint', function () { finais.forEach(function (f) { f(); }); });

  /* subida do Itatiaia: a rota se desenha com a rolagem e o altímetro acompanha, parando nos três cumes */
  var route = document.querySelector('.ridge .route'), altiN = document.querySelector('.alti-n'), altiNome = document.querySelector('.alti-nome');
  if (route && altiN) {
    var L = route.getTotalLength(), pks = gsap.utils.toArray('.ridge .pk'), rotulo = altiNome ? altiNome.textContent : '';
    var marcos = pks.map(function (g) {                    /* em que ponto do caminho a rota chega a cada cume */
      var cx = parseFloat(g.querySelector('circle').getAttribute('cx')), lo = 0, hi = L;
      for (var k = 0; k < 22; k++) { var m = (lo + hi) / 2; if (route.getPointAtLength(m).x < cx) lo = m; else hi = m; }
      return lo / L;
    });
    var alts = pks.map(function (g) { return parseFloat(g.getAttribute('data-alt')); }), noms = pks.map(function (g) { return g.getAttribute('data-nome'); });
    gsap.set(route, { strokeDasharray: L + ' ' + L, strokeDashoffset: L }); gsap.set(pks, { autoAlpha: 0 });
    var sub = { p: 0 };
    function pintar() {
      var p = sub.p, a, k = 0, onde = rotulo;
      route.style.strokeDashoffset = L * (1 - p);
      if (p <= marcos[0]) a = alts[0] * (p / marcos[0]);
      else { while (k < marcos.length - 1 && p > marcos[k + 1]) k++; a = k >= marcos.length - 1 ? alts[k] : alts[k] + (alts[k + 1] - alts[k]) * Math.min(1, (p - marcos[k]) / (marcos[k + 1] - marcos[k])); }
      pks.forEach(function (g, n) { var on = p >= marcos[n] - .004; g.style.opacity = on ? 1 : 0; g.style.visibility = on ? 'visible' : 'hidden'; if (on) onde = noms[n]; });
      altiN.textContent = fmt(Math.round(a)); if (altiNome) altiNome.textContent = onde;
    }
    /* a rota termina de se desenhar antes de a seção sair da tela: o trecho vai do momento em que o gráfico fixa
       (topo a 11% da altura) até o momento em que ele solta (a base da seção encosta no fim do gráfico) */
    var subPin = document.querySelector('.subida-pin');
    if (LEVE) aoVer(document.querySelector('.ridge-w'), .55, function () { gsap.to(sub, { p: 1, duration: 4.2, ease: 'power1.inOut', onUpdate: pintar }); });   /* celular: a rota se desenha sozinha */
    else gsap.timeline({ scrollTrigger: { trigger: '.subida', start: 'top 11%', end: function () { return 'bottom ' + Math.round(window.innerHeight * .11 + subPin.offsetHeight) + 'px'; }, scrub: .25, invalidateOnRefresh: true } })
      .to(sub, { p: 1, duration: .82, ease: 'none', onUpdate: pintar })
      .to({}, { duration: .18 });
    pintar();
    finais.push(function () { sub.p = 1; pintar(); });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();

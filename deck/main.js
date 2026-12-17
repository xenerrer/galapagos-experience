/* Galapagos Experience · LP 1
   Lê content.js, monta a página e liga as animações.
   Para trocar textos/imagens/números NÃO é preciso mexer aqui: use content.js. */
(function () {
  var C = window.GE_CONTEUDO;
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
    return '<div class="pw ' + (cls || '') + '"><img class="par" data-speed="' + (speed || 0.12) + '" src="' + attr(src) + '" alt="" loading="lazy" decoding="async"></div>';
  }

  /* ---------- seções ---------- */
  function hero() {
    var m = C.marca, c = C.capa, par = m.parceira && m.parceira.logo;
    return '<header class="hero" id="topo">' +
      '<div class="hero-bg pw"><img class="par" data-speed="0.16" src="' + attr(c.imagem) + '" alt="" fetchpriority="high"></div>' +
      '<div class="hero-shade"></div>' +
      '<div class="hero-top wrap" data-rv>' +
        '<img class="logo-ge" src="' + attr(m.logo) + '" alt="Galapagos Experience">' +
        (par ? '<span class="plus" aria-hidden="true">+</span><img class="logo-par" src="' + attr(m.parceira.logo) + '" alt="' + attr(m.parceira.nome) + '">' : '') +
      '</div>' +
      '<div class="hero-body wrap">' +
        '<p class="hero-kicker" data-rv>' + c.kicker + '</p>' +
        '<h1 data-rv>' + c.titulo + '</h1>' +
        '<span class="pill" data-rv>' + c.data + '</span>' +
      '</div>' +
      '<a class="hint" href="#o-que-e" aria-label="' + attr(c.rolagem) + '"><i></i></a>' +
    '</header>';
  }

  function nav() {
    return '<nav class="nav" aria-label="Topo"><a class="nav-logo" href="#topo"><img src="' + attr(C.marca.logo) + '" alt="Galapagos Experience"></a>' +
      '<a class="nav-cta" href="' + attr(C.menu.alvo) + '">' + C.menu.rotulo + '</a></nav>';
  }

  function oQueE() {
    var s = C.oQueE;
    return '<section class="sec teal split" id="o-que-e">' +
      '<div class="wrap grid-2">' +
        '<div class="col-txt">' +
          '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
          '<div class="body" data-rv>' + paras(s.paragrafos) + '</div>' +
        '</div>' +
        '<div class="col-img" data-rv>' + parImg(s.imagem, 0.1, 'tall') + '</div>' +
      '</div></section>';
  }

  function conceito() {
    var s = C.conceito;
    return '<section class="sec band" id="conceito">' +
      '<div class="band-bg pw"><img class="par" data-speed="0.2" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div>' +
      '<div class="band-shade"></div>' +
      '<div class="wrap band-in">' +
        '<h2 class="display xl" data-rv>' + s.titulo + '</h2>' +
        '<div class="band-text">' +
          '<div class="body" data-rv>' + paras(s.paragrafos) + '</div>' +
          '<p class="lead-orange" data-rv>' + s.destaque + '</p>' +
        '</div>' +
      '</div></section>';
  }

  function agora() {
    var s = C.porQueAgora;
    return '<section class="sec brown agora" id="agora">' +
      '<div class="agora-bg pw"><img class="par" data-speed="0.14" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div>' +
      '<div class="wrap agora-in">' +
        '<h2 class="display xl" data-rv>' + s.titulo + '</h2>' +
        '<div class="body narrow" data-rv>' + paras(s.paragrafos) + '</div>' +
      '</div></section>';
  }

  function quemSomos() {
    var s = C.quemSomos, a = s.audiencia, p = s.perfil;
    return '<section class="sec cream quem" id="quem-somos"><div class="wrap">' +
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

  function oportunidade() {
    var s = C.oportunidade;
    return '<section class="sec teal opp" id="oportunidade"><div class="wrap opp-grid">' +
      '<h2 class="display opp-title" data-rv>' + s.titulo + '</h2>' +
      '<ul class="opp-list">' + s.itens.map(function (i, k) {
        return '<li class="opp-card c' + (k % 3) + '" data-rv><h3>' + i.t + '</h3><p>' + i.d + '</p></li>';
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

  function edicao(s, id, tone) {
    var fotos = (s.fotos || []).map(function (f, i) {
      return '<figure class="mo m' + i + '" data-rv>' + parImg(f, 0.08 + (i % 3) * 0.04) + '</figure>';
    }).join('');
    var logoP = s.logoParceira ? '<img class="ed-logo" src="' + attr(s.logoParceira) + '" alt="">' : '';
    return '<section class="sec ed ' + tone + '" id="' + id + '">' +
      '<div class="ed-hero">' +
        '<div class="ed-bg pw"><img class="par" data-speed="0.18" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div>' +
        '<div class="ed-shade"></div>' +
        '<div class="wrap ed-hero-in">' +
          '<p class="kick" data-rv>' + s.kicker + '</p>' +
          '<h2 class="display xxl" data-rv>' + s.titulo + '</h2>' +
          '<p class="ed-local" data-rv>' + s.local + logoP + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="wrap">' +
        '<div class="ed-intro">' +
          '<p class="lead-orange" data-rv>' + s.destaque + '</p>' +
          '<p class="body" data-rv>' + s.texto + '</p>' +
        '</div>' +
        '<div class="mosaic">' + fotos + '</div>' +
        '<div class="stats n' + s.numeros.length + '">' + s.numeros.map(function (n) {
          return '<div class="stat" data-rv><span class="stat-n">' + num(n) + '</span><span class="stat-l">' + n.rotulo + '</span></div>';
        }).join('') + '</div>' +
        '<p class="cauda" data-rv>' + s.caudaLonga + '</p>' +
        '<div class="who"><h3 data-rv>' + s.participantesTitulo + '</h3>' + bubbles(s.participantes) + '</div>' +
      '</div></section>';
  }

  function vozes() {
    var s = C.vozes, ch = s.chevrolet || {};
    var cards = s.participantes.map(function (p, i) {
      return '<figure class="quote q' + (i % 3) + '" data-rv><blockquote>' + p.texto + '</blockquote><figcaption><b>' + p.nome + '</b> ' + p.handle + '</figcaption></figure>';
    }).join('');
    if (ch.texto) cards += '<figure class="quote qchev" data-rv><blockquote>' + ch.texto + '</blockquote><figcaption><b>' + (ch.autor || 'Chevrolet') + '</b></figcaption></figure>';
    var pills = s.comentarios.map(function (c) { return '<span class="pillc"><b>' + c.u + '</b> ' + c.t + '</span>'; });
    var half = Math.ceil(pills.length / 2);
    function row(arr, cls) { var h = arr.join(''); return '<div class="mq ' + cls + '"><div class="mq-in">' + h + '<div class="dup" aria-hidden="true">' + h + '</div></div></div>'; }
    return '<section class="sec cream vozes" id="vozes"><div class="wrap">' +
      '<h2 class="display dark" data-rv>' + s.titulo + '</h2>' +
      '<div class="quotes">' + cards + '</div>' +
      '<h3 class="mq-title" data-rv>' + s.comentariosTitulo + '</h3>' +
    '</div>' + row(pills.slice(0, half), 'a') + row(pills.slice(half), 'b') + '</section>';
  }

  function parceiros() {
    var s = C.parceiros;
    return '<section class="sec teal parc" id="parceiros"><div class="wrap">' +
      '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
      '<ul class="parc-list">' + s.itens.map(function (p) {
        return '<li data-rv>' + (p.logo ? '<img src="' + attr(p.logo) + '" alt="' + attr(p.nome) + '">' : '<span class="parc-name">' + p.nome + '</span>') + '<p>' + p.papel + '</p></li>';
      }).join('') + '</ul></div></section>';
  }

  function terceira() {
    var s = C.terceiraEdicao;
    return '<section class="sec orange3 ter" id="terceira"><div class="wrap">' +
      '<p class="kick dark" data-rv>' + s.kicker + '</p>' +
      '<h2 class="display xl dark" data-rv>' + s.titulo + '</h2>' +
      '<p class="body dark ter-txt" data-rv>' + s.texto + '</p>' +
      '<div class="ter-nums">' + s.numeros.map(function (n) {
        return '<div data-rv><span class="ter-n">' + num({ valor: n.valor, casas: 0 }) + '</span><span class="ter-l">' + n.rotulo + '</span></div>';
      }).join('') + '</div>' +
      '<p class="ter-nota" data-rv>' + s.nota + '</p>' +
    '</div></section>';
  }

  function ridge(picos) {
    var W = 1200, H = 440, base = 400, k = 0.36, min = 1800;
    var xs = [360, 640, 930];           /* Couto, Agulhas Negras, Sino (ilustração) */
    var ordem = [1, 0, 2];              /* posição de cada pico no desenho */
    var pts = ordem.map(function (idx, i) { var p = picos[idx]; return { x: xs[i], y: base - (p.alt - min) * k, p: p }; });
    var d = 'M0,' + (base - 90) + ' C90,' + (base - 120) + ' 150,' + (base - 170) + ' 230,' + (base - 190);
    pts.forEach(function (pt, i) {
      var prev = i ? pts[i - 1].x : 230;
      d += ' C' + (prev + (pt.x - prev) * 0.35) + ',' + (pt.y + 70) + ' ' + (pt.x - 60) + ',' + (pt.y + 12) + ' ' + pt.x + ',' + pt.y;
      d += ' C' + (pt.x + 60) + ',' + (pt.y + 14) + ' ' + (pt.x + 100) + ',' + (pt.y + 90) + ' ' + (pt.x + 150) + ',' + (pt.y + 120);
    });
    d += ' C1080,' + (base - 140) + ' 1140,' + (base - 100) + ' ' + W + ',' + (base - 70) + ' L' + W + ',' + base + ' L0,' + base + ' Z';
    var route = 'M60,' + (base - 40) + ' C200,' + (base - 120) + ' 280,' + (base - 190) + ' ' + pts[0].x + ',' + (pts[0].y + 10) + ' S' + (pts[1].x - 40) + ',' + (pts[1].y + 60) + ' ' + pts[1].x + ',' + (pts[1].y + 8) + ' S' + (pts[2].x - 50) + ',' + (pts[2].y + 70) + ' ' + pts[2].x + ',' + (pts[2].y + 8);
    var labels = pts.map(function (pt) {
      return '<g class="pk"><circle cx="' + pt.x + '" cy="' + pt.y + '" r="7"/><text x="' + pt.x + '" y="' + (pt.y - 44) + '" class="alt" text-anchor="middle">' + fmt(pt.p.alt) + ' m</text>' +
        '<text x="' + pt.x + '" y="' + (pt.y - 18) + '" class="nm" text-anchor="middle">' + pt.p.nome + '</text></g>';
    }).join('');
    return '<svg class="ridge" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ilustração dos três cumes: ' + picos.map(function (p) { return p.nome + ' ' + fmt(p.alt) + ' m'; }).join(', ') + '">' +
      '<path class="rg-back" d="M0,' + (base - 60) + ' C180,' + (base - 150) + ' 300,' + (base - 120) + ' 470,' + (base - 190) + ' S760,' + (base - 120) + ' 900,' + (base - 170) + ' S1120,' + (base - 90) + ' ' + W + ',' + (base - 120) + ' L' + W + ',' + base + ' L0,' + base + ' Z"/>' +
      '<path class="rg" d="' + d + '"/>' +
      '<path class="route" d="' + route + '"/>' + labels + '</svg>';
  }

  function itatiaia() {
    var s = C.itatiaia;
    var fotos = (s.fotos || []).length ? '<div class="it-fotos">' + s.fotos.map(function (f) { return '<figure data-rv>' + parImg(f, 0.08) + '</figure>'; }).join('') + '</div>' : '';
    return '<section class="sec dark-teal it" id="itatiaia"><div class="wrap">' +
      '<h2 class="display xl" data-rv>' + s.titulo + '</h2>' +
      '<div class="ridge-w" data-rv>' + ridge(s.picos) + '<p class="src">' + s.fontePicos + ' · ilustração fora de escala</p></div>' +
      fotos +
      '<ul class="it-list">' + s.itens.map(function (i) {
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
    return '<section class="sec teal plano" id="plano"><div class="wrap">' +
      '<h2 class="display" data-rv>' + s.titulo + '</h2>' +
      '<ul class="plano-list">' + s.itens.map(function (i) {
        return '<li data-rv><span class="pn">' + i.n + '</span><span class="pt">' + i.t + '</span></li>';
      }).join('') + '</ul>' +
      '<ol class="tl" data-rv>' + s.linhaDoTempo.map(function (t) {
        return '<li><span>' + t.quando + '</span><b>' + t.o + '</b></li>';
      }).join('') + '</ol>' +
    '</div></section>';
  }

  function cotas() {
    var s = C.cotas;
    var cards = s.itens.map(function (c) {
      return '<article class="cota ' + c.id + (c.destaque ? ' hl' : '') + '" data-rv>' +
        '<header><h3>' + c.nome + '</h3><p class="valor">' + c.valor + '</p><p class="frase">' + c.frase + '</p></header>' +
        c.grupos.map(function (g) {
          return '<div class="grp"><h4>' + g.titulo + '</h4><ul>' + g.itens.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
        }).join('') +
        (c.nota ? '<p class="cota-nota">' + c.nota + '</p>' : '') +
      '</article>';
    }).join('');
    return '<section class="sec cotas" id="cotas">' +
      '<div class="cotas-bg pw"><img class="par" data-speed="0.1" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div><div class="cotas-shade"></div>' +
      '<div class="wrap"><h2 class="display xl" data-rv>' + s.titulo + '</h2><div class="cotas-grid">' + cards + '</div></div></section>';
  }

  function contato() {
    var s = C.contato;
    return '<section class="sec fim" id="contato">' +
      '<div class="fim-bg pw"><img class="par" data-speed="0.16" src="' + attr(s.imagem) + '" alt="" loading="lazy"></div><div class="fim-shade"></div>' +
      '<div class="wrap fim-in">' +
        '<h2 class="display xl" data-rv>' + s.titulo + '</h2>' +
        '<p class="body" data-rv>' + s.texto + '</p>' +
        (s.link ? '<a class="btn" data-rv href="' + attr(s.link) + '">' + s.botao + '</a>' : '') +
      '</div>' +
      '<footer class="foot wrap"><img src="' + attr(C.marca.logoGalapagos) + '" alt="Galapagos"><span>' + C.rodape + '</span></footer>' +
    '</section>';
  }

  /* ---------- montar ---------- */
  document.title = C.meta.titulo;
  var md = document.querySelector('meta[name=description]'); if (md) md.content = C.meta.descricao;
  document.getElementById('app').innerHTML =
    nav() + hero() + oQueE() + conceito() + agora() + quemSomos() + oportunidade() +
    edicao(C.edicao1, 'edicao-1', 'teal') + edicao(C.edicao2, 'edicao-2', 'brown') +
    vozes() + parceiros() + terceira() + itatiaia() + quemVai() + plano() + cotas() + contato();

  /* ---------- animações ---------- */
  if (PRINT) window.addEventListener('load', function () { setTimeout(function () { document.documentElement.setAttribute('data-h', document.documentElement.scrollHeight); }, 400); });
  if (PRINT) document.querySelectorAll('img').forEach(function (i) {
    i.removeAttribute('loading');
    var u = i.getAttribute('src') || '';
    if (/\.webp$/.test(u)) i.setAttribute('src', u.replace('img/', 'img/print/').replace(/\.webp$/, '.jpg'));
  });
  if (STATIC || typeof gsap === 'undefined') { document.documentElement.classList.add('static'); return; }
  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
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

  /* barra de progresso */
  gsap.to('.prog i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  /* menu aparece depois da capa */
  ScrollTrigger.create({ trigger: '#o-que-e', start: 'top 60%', endTrigger: '#contato', end: 'bottom top', toggleClass: { targets: '.nav', className: 'on' } });

  /* parallax de imagens */
  gsap.utils.toArray('img.par').forEach(function (img) {
    var sp = parseFloat(img.dataset.speed) || 0.12, host = img.closest('.pw') || img.parentElement;
    gsap.fromTo(img, { yPercent: -sp * 50 }, { yPercent: sp * 50, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* entradas */
  gsap.utils.toArray('[data-rv]').forEach(function (el) {
    gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* contadores */
  gsap.utils.toArray('.num').forEach(function (el) {
    var to = parseFloat(el.dataset.to), d = parseInt(el.dataset.d, 10) || 0, v = el.querySelector('.v');
    var o = { v: 0 };
    v.textContent = fmt(0, d);
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: function () {
      gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: function () { v.textContent = fmt(o.v, d); } });
    } });
  });

  /* barra de audiência */
  gsap.utils.toArray('.aud-bar span').forEach(function (s) {
    var w = s.dataset.w;
    gsap.fromTo(s, { width: '0%' }, { width: w + '%', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: s.parentElement, start: 'top 85%', once: true } });
  });

  /* rota e picos */
  var route = document.querySelector('.ridge .route');
  if (route) {
    var L = route.getTotalLength();
    gsap.set(route, { strokeDasharray: '10 12' });
    gsap.from(route, { strokeDashoffset: L, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.ridge', start: 'top 75%', once: true } });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();

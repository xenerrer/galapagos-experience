/* Galapagos Experience · Convite Itatiaia 2027
   Lê o conteúdo de content.js, monta a página e liga as animações.
   ?print na URL (ou movimento reduzido no sistema) desliga as animações. */
(function () {
  'use strict';
  var C = window.GE_CONVITE || {}, d = document, R = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var STATIC = qs.has('print') || matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger;
  var fmt = function (n) { return Math.round(n).toLocaleString('pt-BR'); };

  /* ---------- conteúdo ---------- */
  function get(p) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C); }
  function clean(html) {
    var t = d.createElement('template'); t.innerHTML = String(html == null ? '' : html);
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 1) {
          if (!/^(B|EM|BR|SPAN|STRONG|I|SMALL|SUP)$/.test(c.tagName)) { c.replaceWith(d.createTextNode(c.textContent)); return; }
          [].slice.call(c.attributes).forEach(function (a) { c.removeAttribute(a.name); });
          walk(c);
        } else if (c.nodeType !== 3) c.remove();
      });
    })(t.content);
    return t.innerHTML;
  }
  function img(u) { u = String(u || ''); return /^(img\/|https:\/\/)[^"'<>\s]+$/.test(u) ? u : ''; }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = clean(html); return e; }

  var nome = (qs.get('para') || qs.get('nome') || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 42);

  $$('[data-t]').forEach(function (e) { var v = get(e.getAttribute('data-t')); if (v != null) e.innerHTML = clean(v); });
  $$('.js-img').forEach(function (e) { var u = img(get(e.getAttribute('data-src'))); if (u) e.src = u; });
  if (C.pagina) { if (C.pagina.titulo) d.title = C.pagina.titulo; }

  // convite com nome
  if (nome && C.topo && C.topo.conviteComNome) {
    var cv = $('.js-convite'); cv.textContent = '';
    C.topo.conviteComNome.split('{nome}').forEach(function (part, i) { if (i) cv.appendChild(d.createTextNode(nome)); cv.appendChild(d.createTextNode(part)); });
  }
  var ing = (C.quando || {}).ingresso || {};
  $('.js-nome').textContent = nome || ing.nomePadrao || '';

  // faixa
  var fx = $('.js-faixa'), faixa = (C.abertura || {}).faixa || [];
  for (var r = 0; r < 4; r++) faixa.forEach(function (t) { fx.appendChild(el('span', '', t)); fx.appendChild(d.createElement('i')); });

  // cumes
  var PK = [[26.875, 28.2], [51.25, 12.5], [74.375, 26.0]], picos = (C.cumes || {}).picos || [];
  picos.slice(0, 3).forEach(function (p, i) {
    var k = el('div', 'pk'); k.style.left = PK[i][0] + '%'; k.style.top = PK[i][1] + '%'; k.dataset.x = PK[i][0];
    var b = d.createElement('b'); b.dataset.to = p.alt; b.textContent = fmt(p.alt) + ' m'; k.appendChild(b);
    var s = d.createElement('small'); s.textContent = p.nome; k.appendChild(s); $('.js-picos').appendChild(k);
  });
  picos.slice().sort(function (a, b) { return b.alt - a.alt; }).forEach(function (p) {
    var li = d.createElement('li'), s = d.createElement('span'), b = d.createElement('b');
    s.textContent = p.nome; b.textContent = fmt(p.alt) + ' m'; li.appendChild(s); li.appendChild(b); $('.js-picos-list').appendChild(li);
  });

  // nota de conectividade
  ((C.sinal || {}).nota || []).forEach(function (t) { $('.js-nota').appendChild(el('p', '', t)); });

  // convidados
  var G = C.convidados || {}, total = Math.max(1, Math.min(60, +G.total || 15)), dots = $('.js-dots');
  $('.js-total').textContent = total;
  for (var i = 0; i < total; i++) { var o = d.createElement('i'); if (i === Math.floor(total / 2)) { o.className = 'me'; o.dataset.l = nome ? nome.split(' ')[0] : (G.voce || ''); } dots.appendChild(o); }
  (G.universos || []).forEach(function (u) { var li = d.createElement('li'); li.className = 'rv'; li.appendChild(el('h3', '', u.t)); li.appendChild(el('p', '', u.d)); $('.js-univ').appendChild(li); });

  // viver
  var V = C.viver || {}, tr = $('.js-trilho'), tons = ['t-or', 't-ln', 't-cr'], ti = 0;
  (V.itens || []).forEach(function (it) {
    var u = img(it.img), c = el('article', 'cd ' + (u ? 'has-img' : tons[ti++ % tons.length]));
    if (u) { var im = d.createElement('img'); im.src = u; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; c.appendChild(im); }
    c.appendChild(el('h3', '', it.t)); if (it.d) c.appendChild(el('p', '', it.d)); tr.appendChild(c);
  });
  if (V.fecho) { var f = el('article', 'cd fim'); f.appendChild(el('h3', '', V.fecho)); if (V.fechoSub) f.appendChild(el('p', '', V.fechoSub)); tr.appendChild(f); }

  // edições
  ((C.edicoes || {}).fileiras || []).forEach(function (fl) {
    var box = el('div', 'fil'), cap = el('p', 'fil-cap wrap'), t = el('div', 'fil-track');
    cap.textContent = fl.legenda || ''; box.appendChild(cap);
    for (var k = 0; k < (STATIC ? 1 : 2); k++) (fl.fotos || []).forEach(function (u) {
      u = img(u); if (!u) return; var im = d.createElement('img'); im.src = u; im.alt = k ? '' : 'Foto da ' + (fl.legenda || 'edição'); im.height = 760; im.decoding = 'async'; if (k) im.setAttribute('aria-hidden', 'true'); t.appendChild(im);
    });
    box.appendChild(t); $('.js-fileiras').appendChild(box);
  });

  // perguntas
  var pergs = (C.topa || {}).perguntas || [];
  pergs.forEach(function (p) { $('.js-pergs').appendChild(el('p', 'pg', p)); });
  $('.js-pt').textContent = '/ ' + pergs.length;

  // quando
  ((C.quando || {}).dados || []).forEach(function (x) { var b = d.createElement('div'); b.className = 'rv'; b.appendChild(el('dt', '', x.r)); b.appendChild(el('dd', '', x.v)); $('.js-dados').appendChild(b); });
  ((C.quando || {}).rota || []).forEach(function (x) { var li = d.createElement('li'); li.appendChild(el('small', '', x.r)); li.appendChild(el('p', '', x.t)); $('.js-rota').appendChild(li); });
  (ing.campos || []).forEach(function (x) { var b = d.createElement('div'); b.appendChild(el('dt', '', x.r)); b.appendChild(el('dd', '', x.v)); $('.js-campos').appendChild(b); });
  $('.js-cume').textContent = fmt((C.altimetro || {}).cume || 2791);

  // botão de confirmação
  var link = String((C.links || {}).confirmar || '').trim(), okLink = /^(https?:\/\/|mailto:|tel:)/i.test(link);
  var btn = $('.btn.js-cta');
  if (okLink) { btn.href = link; if (/^http/i.test(link)) { btn.target = '_blank'; btn.rel = 'noopener'; } }
  else { btn.setAttribute('aria-disabled', 'true'); btn.addEventListener('click', function (e) { e.preventDefault(); }); $('.js-semlink').hidden = false; }

  /* ---------- capa: o título sempre cabe no céu, acima do pico ---------- */
  var hero = $('.hero'), title = $('.hero-title'), htxt = $('.hero-txt'), kick = $('.hero-kick');
  function fitHero() {
    var vw = R.clientWidth, vh = window.innerHeight, W = Math.max(vw, vh * 1.25), hh = hero.offsetHeight;
    var gap = Math.min(40, Math.max(14, vw * 0.021)), top = Math.max(86, vw * 0.07);
    var avail = hh - W * 0.33 - gap - top - kick.offsetHeight - 10;
    title.style.setProperty('--fs', '100px');
    var rg = d.createRange(); rg.selectNodeContents(title); var wPerEm = rg.getBoundingClientRect().width / 100 || 3.6;
    var fs = Math.min((vw - 2 * Math.max(20, vw * 0.05)) / wPerEm, avail / 0.86, W * 0.24);
    title.style.setProperty('--fs', Math.max(44, fs).toFixed(1) + 'px');
  }
  fitHero();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitHero);
  window.addEventListener('resize', fitHero);

  /* ---------- versão estática ---------- */
  if (STATIC) { R.classList.add('static'); return; }

  var gsap = window.gsap, ST = window.ScrollTrigger; gsap.registerPlugin(ST);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  var mm = gsap.matchMedia(), DESK = '(min-width: 900px)';

  // rolagem suave
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('aria-disabled')) return;
    var t = $(a.getAttribute('href')); if (!t) return; e.preventDefault();
    if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: 'smooth' });
  });

  // quebra em palavras (mantém <em> e <b>)
  function words(root) {
    var out = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var fr = d.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return; if (/^\s+$/.test(p)) { fr.appendChild(d.createTextNode(' ')); return; }
            var w = d.createElement('span'), wi = d.createElement('span'); w.className = 'w'; wi.className = 'wi'; wi.textContent = p; w.appendChild(wi); fr.appendChild(w); out.push(wi);
          });
          c.replaceWith(fr);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    })(root);
    return out;
  }

  /* ---------- altímetro, cabeçalho ---------- */
  var lights = $$('[data-tone=light]'), alt = $('.alt'), num = $('.alt-num'), cume = (C.altimetro || {}).cume || 2791, last = -1;
  function hud() {
    var max = R.scrollHeight - window.innerHeight, p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    alt.style.setProperty('--p', p.toFixed(4));
    var n = Math.round(p * cume); if (n !== last) { num.textContent = fmt(n); last = n; }
    R.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.55);
    var hl = false, ul = false, mid = window.innerHeight / 2, py = window.innerWidth < 900 ? window.innerHeight - 40 : 44;
    for (var i = 0; i < lights.length; i++) { var q = lights[i].getBoundingClientRect(); if (q.top <= py && q.bottom > py) hl = true; if (q.top <= mid && q.bottom > mid) ul = true; }
    R.classList.toggle('hdr-light', hl); R.classList.toggle('hud-light', ul);
  }
  window.addEventListener('scroll', hud, { passive: true }); hud();

  ST.create({ trigger: '.tk-wrap', start: 'top 70%', endTrigger: '.pe', end: 'bottom top', toggleClass: { targets: R, className: 'at-cta' } });

  /* ---------- capa ---------- */
  var W = function () { return Math.max(R.clientWidth, window.innerHeight * 1.25); };
  gsap.set(htxt, { y: function () { return W() * 0.3; } });
  gsap.set('.ly-fg img', { scale: 1.025, transformOrigin: '50% 100%' });
  var intro = gsap.timeline({ delay: 0.15 });
  intro.from('.ly-sky', { scale: 1.14, duration: 2.6 }, 0)
    .from('.ly-fg', { yPercent: 7, duration: 2.2 }, 0)
    .to(htxt, { y: 0, duration: 2.1 }, 0.25)
    .from(kick, { opacity: 0, duration: 1.4, ease: 'power2.out' }, 1.1)
    .fromTo(['.top-logo', '.hero-foot > *'], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, clearProps: 'opacity,transform' }, 1.3)
    .fromTo(alt, { opacity: 0 }, { opacity: 1, duration: 1, clearProps: 'opacity' }, 1.6)
    .add(function () {
      gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        .fromTo(htxt, { y: 0 }, { y: function () { return W() * 0.2; }, ease: 'none', immediateRender: false }, 0)
        .to('.ly-sky', { yPercent: 7, ease: 'none' }, 0)
        .to('.ly-fg', { yPercent: -3.5, scale: 1.05, ease: 'none' }, 0)
        .to('.hero-foot', { opacity: 0, ease: 'none', duration: 0.3 }, 0);
    });

  // profundidade com o ponteiro
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var px = [['.hero-title', 12], ['.ly-fg img', 26]].map(function (l) { return [gsap.quickTo(l[0], 'x', { duration: 1.2, ease: 'power3.out' }), gsap.quickTo(l[0], 'y', { duration: 1.2, ease: 'power3.out' }), l[1]]; });
    hero.addEventListener('pointermove', function (e) { var nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5; px.forEach(function (l) { l[0](-nx * l[2]); l[1](-ny * l[2] * 0.5); }); });
  }

  /* ---------- revelações gerais ---------- */
  $$('.js-words').forEach(function (h) {
    gsap.from(words(h), { yPercent: 118, duration: 1.15, stagger: 0.045, scrollTrigger: { trigger: h, start: 'top 86%' } });
  });
  $$('.js-fill').forEach(function (h) {
    gsap.fromTo(words(h), { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 84%', end: 'bottom 52%', scrub: true } });
  });
  ST.batch('.rv', { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, stagger: 0.09, overwrite: true }); } });
  gsap.set('.rv', { opacity: 0, y: 34 });
  $$('.js-par').forEach(function (f) {
    var im = $('img', f); if (im) gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.arco').forEach(function (f) { gsap.from(f, { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)', duration: 1.5, scrollTrigger: { trigger: f, start: 'top 84%' } }); });
  gsap.to('.topo-bg', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.abre', start: 'top bottom', end: 'bottom top', scrub: true } });

  // faixa
  gsap.fromTo(fx, { xPercent: -2 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.faixa', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

  /* ---------- cenário: a janela abre até ocupar a tela ---------- */
  var narrow = window.innerWidth < 900;
  gsap.timeline({ scrollTrigger: { trigger: '.cen-pin', start: 'top top', end: '+=110%', pin: true, scrub: 0.4, anticipatePin: 1 } })
    .fromTo('.cen-frame', { clipPath: narrow ? 'inset(20% 9% 20% 9% round 26px)' : 'inset(17% 29% 17% 29% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo('.cen-frame img', { scale: 1.3 }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo('.cen-shade', { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.4 }, 0.6)
    .fromTo('.cen-over > *', { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.08, ease: 'power3.out', duration: 0.4 }, 0.68)
    .to({}, { duration: 0.18 });
  gsap.from('.cen-ano', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.cen-info', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- cumes: o perfil se desenha ---------- */
  var pks = $$('.pk');
  gsap.set(pks, { opacity: 0, y: 14 });
  gsap.fromTo('.ridge svg', { clipPath: 'inset(-20% 100% 0% 0%)' }, {
    clipPath: 'inset(-20% 0% 0% 0%)', ease: 'none',
    scrollTrigger: { trigger: '.ridge', start: 'top 78%', end: 'top 12%', scrub: 0.5, onUpdate: function (s) {
      pks.forEach(function (k) {
        if (!k._on && s.progress * 100 > +k.dataset.x + 1) {
          k._on = 1; gsap.to(k, { opacity: 1, y: 0, duration: 0.8 });
          var b = $('b', k), o = { v: 2200 }; gsap.to(o, { v: +b.dataset.to, duration: 1.3, ease: 'power3.out', onUpdate: function () { b.textContent = fmt(o.v) + ' m'; } });
        }
      });
    } }
  });
  gsap.from('.picos-list li', { opacity: 0, y: 24, stagger: 0.1, scrollTrigger: { trigger: '.picos-list', start: 'top 88%' } });

  /* ---------- sinal: as barras somem com a subida ---------- */
  var bars = $$('.bars i'), lab = $('.chip-lab'), chip = $('.chip'), est = (C.sinal || {}).estados || [], on = [4, 3, 1, 0], cur = -1;
  function sinal(i) { if (i === cur) return; cur = i; bars.forEach(function (b, k) { b.classList.toggle('off', k >= on[i]); }); lab.textContent = est[i] || ''; chip.classList.toggle('zero', i === 3); }
  sinal(0);
  ST.create({ trigger: '.sinal-fig', start: 'top 88%', end: 'top 2%', onUpdate: function (s) { sinal(Math.min(3, Math.floor(s.progress * 4.4))); } });

  /* ---------- convidados ---------- */
  gsap.from('.dots i', { scale: 0, duration: 0.7, stagger: 0.04, scrollTrigger: { trigger: '.quinze', start: 'top 80%' } });
  var tot = $('.js-total'), to = { v: 0 };
  gsap.to(to, { v: total, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.quinze', start: 'top 80%' }, onUpdate: function () { tot.textContent = Math.round(to.v); } });

  /* ---------- o que você vai viver: trilho horizontal ---------- */
  mm.add(DESK, function () {
    var bar = $('.viver-bar i'), dist = function () { return Math.max(0, tr.scrollWidth - R.clientWidth); };
    gsap.to(tr, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: '.viver-pin', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: function (s) { bar.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; } } });
    gsap.from('.cd', { y: 70, opacity: 0, stagger: 0.07, scrollTrigger: { trigger: '.viver-pin', start: 'top 62%' } });
  });
  mm.add('(max-width: 899px)', function () { gsap.from('.cd', { x: 60, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: tr, start: 'top 82%' } }); });

  /* ---------- edições: fileiras em movimento ---------- */
  $$('.fil-track').forEach(function (t, i) {
    var x = 0, half = 0, dir = i % 2 ? 1 : -1, vis = false;
    var measure = function () { half = t.scrollWidth / 2; if (dir > 0 && x === 0) x = -half; };
    $$('img', t).forEach(function (im) { if (!im.complete) im.addEventListener('load', measure, { once: true }); });
    measure(); window.addEventListener('resize', measure);
    ST.create({ trigger: t, start: 'top bottom', end: 'bottom top', onToggle: function (s) { vis = s.isActive; } });
    gsap.ticker.add(function (time, dt) {
      if (!vis || !half) return;
      var v = lenis ? Math.abs(lenis.velocity || 0) : 0;
      x += dir * (0.045 + Math.min(v, 60) * 0.03) * dt;
      if (x <= -half) x += half; if (x > 0) x -= half;
      t.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
    });
  });

  /* ---------- você topa: uma pergunta por vez ---------- */
  mm.add(DESK, function () {
    var pg = $$('.pg'), pn = $('.js-pn'), tl = gsap.timeline({ scrollTrigger: { trigger: '.topa-pin', start: 'top top', end: '+=' + pg.length * 85 + '%', pin: true, scrub: 0.4, anticipatePin: 1, onUpdate: function (s) { pn.textContent = Math.min(pg.length, 1 + Math.floor(s.progress * pg.length * 0.999)); } } });
    pg.forEach(function (p, i) {
      var ws = words(p);
      if (i) tl.fromTo(ws, { yPercent: 118 }, { yPercent: 0, stagger: 0.03, duration: 0.5, ease: 'power3.out' }, i);
      if (i < pg.length - 1) tl.to(ws, { yPercent: -118, stagger: 0.02, duration: 0.4, ease: 'power3.in' }, i + 0.58);
    });
    tl.to({}, { duration: 0.35 });
  });
  mm.add('(max-width: 899px)', function () { gsap.from('.pg', { opacity: 0, y: 30, stagger: 0.12, scrollTrigger: { trigger: '.pergs', start: 'top 80%' } }); });

  /* ---------- quando e como ---------- */
  var rota = $('.rota'), stops = $$('.rota li');
  ST.create({ trigger: rota, start: 'top 80%', end: 'top 35%', scrub: true, onUpdate: function (s) { rota.style.setProperty('--rp', s.progress.toFixed(3)); stops.forEach(function (li, i) { li.classList.toggle('on', s.progress >= i / stops.length - 0.001 && s.progress > 0.01 || (i === stops.length - 1 && s.progress > 0.97)); }); } });
  gsap.from(stops, { opacity: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: rota, start: 'top 85%' } });

  var tk = $('.js-tk');
  gsap.from(tk, { rotationX: 38, y: 110, opacity: 0, duration: 1.5, transformOrigin: '50% 100%', scrollTrigger: { trigger: '.tk-wrap', start: 'top 82%' } });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var rx = gsap.quickTo(tk, 'rotationX', { duration: 0.7, ease: 'power3.out' }), ry = gsap.quickTo(tk, 'rotationY', { duration: 0.7, ease: 'power3.out' });
    $('.tk-wrap').addEventListener('pointermove', function (e) { var b = tk.getBoundingClientRect(); rx(-((e.clientY - b.top) / b.height - 0.5) * 9); ry(((e.clientX - b.left) / b.width - 0.5) * 11); });
    $('.tk-wrap').addEventListener('pointerleave', function () { rx(0); ry(0); });
    $$('.js-mag').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3.out' }), by = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3.out' });
      b.addEventListener('pointermove', function (e) { var q = b.getBoundingClientRect(); bx((e.clientX - q.left - q.width / 2) * 0.22); by((e.clientY - q.top - q.height / 2) * 0.3); });
      b.addEventListener('pointerleave', function () { bx(0); by(0); });
    });
  }
  gsap.from('.btn', { scale: 0.9, opacity: 0, scrollTrigger: { trigger: '.cta-box', start: 'top 92%' } });
  var cm = $('.js-cume'), co = { v: 0 };
  gsap.to(co, { v: cume, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: '.pe', start: 'top 85%' }, onUpdate: function () { cm.textContent = fmt(co.v); } });

  // os gatilhos são criados fora da ordem da página: ordenar antes de recalcular
  var again = function () { fitHero(); ST.sort(); ST.refresh(); hud(); };
  again();
  window.addEventListener('load', again);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(again);
})();

/* Lumière — motion layer. GSAP + ScrollTrigger + Flip + SplitText, Lenis, lottie-web. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const REDUCE = mqReduce.matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const DESK = () => innerWidth > 960;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = n => Math.round(n).toLocaleString('en-CA');
  if (REDUCE) html.classList.add('reduce', 'no-intro');
  mqReduce.addEventListener?.('change', () => location.reload());

  gsap.registerPlugin(ScrollTrigger, Flip, SplitText);

  /* ---------- smooth inertia scroll ---------- */
  let lenis = null;
  if (!REDUCE) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (target, opts = {}) => {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4, ...opts });
    else el.scrollIntoView({ behavior: 'auto' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-close-go')) return;
    const id = a.getAttribute('href');
    if (id.length < 2) { e.preventDefault(); return; }
    const t = $(id);
    if (t) { e.preventDefault(); closeMenus(); scrollTo(t); }
  });

  /* ---------- render collection rows & FAQ from data ---------- */
  const rowsEl = $('[data-rows]');
  const arrowSvg = '<svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  SERVICES.forEach(s => {
    const li = document.createElement('li');
    li.className = 'row'; li.tabIndex = 0; li.setAttribute('role', 'button');
    li.dataset.key = s.key; li.dataset.cat = s.cat;
    li.setAttribute('aria-label', `${s.name} — ${s.blurb}`);
    li.innerHTML = `<span class="row__thumb"><img loading="lazy" alt="" src="${U(s.img, 240, '&h=240')}"><span class="row__fx"></span></span>
      <span class="row__n">${s.n}</span>
      <span class="row__main"><span class="row__name">${s.name}${s.tag ? `<em class="row__tag">${s.tag}</em>` : ''}</span><span class="row__info">${s.catLabel} · ${s.best}</span></span>
      <span class="row__cat">${s.catLabel}</span><span class="row__best">Best for: ${s.best}</span><span class="row__go">${arrowSvg}</span>`;
    rowsEl.appendChild(li);
  });
  const faqEl = $('[data-faq]');
  FAQS.forEach(([q, a], i) => {
    const d = document.createElement('div'); d.className = 'qa'; d.id = 'faq-' + (i + 1);
    d.innerHTML = `<button class="qa__q" aria-expanded="false" aria-controls="faq-a-${i}">${q}<span class="qa__ic" aria-hidden="true"></span></button>
      <div class="qa__a" id="faq-a-${i}" role="region"><div><p>${a}</p><button class="copy" data-copy-faq="faq-${i + 1}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="copy__link" d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/><path class="copy__chk" d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Copy link to answer</span></button></div></div>`;
    faqEl.appendChild(d);
  });

  /* ---------- service effects (shared) ---------- */
  const IMG_FX = { roam: 'fx-roam-img', scan: 'fx-scan-img', glam: 'fx-glam-img', gif: 'fx-gif-img' };
  function applyFx(layer, img, fx) {
    layer.className = layer.className.split(' ').filter(c => !c.startsWith('fx-')).join(' ') + (fx ? ' fx-' + fx : '');
    layer.innerHTML = '';
    Object.values(IMG_FX).forEach(c => img.classList.remove(c));
    if (REDUCE || !fx) return;
    if (IMG_FX[fx]) img.classList.add(IMG_FX[fx]);
    if (fx === 'glam') for (let i = 0; i < 5; i++) { const s = document.createElement('i'); s.style.left = (12 + Math.random() * 76) + '%'; s.style.top = (10 + Math.random() * 70) + '%'; s.style.animationDelay = (i * .35) + 's'; layer.appendChild(s); }
    if (fx === 'scribble') layer.innerHTML = '<svg viewBox="0 0 300 380" preserveAspectRatio="none"><path d="M40 300 C 70 250, 110 330, 140 280 S 200 240, 230 290 M 60 90 l 30 -30 l 10 40 l 40 -45 M 200 70 c 20 -20 50 0 40 25 c -10 25 -50 10 -40 -25 z M 210 330 c 10 -10 30 -8 40 6"/></svg>';
    if (fx === 'viewfinder') layer.innerHTML = '<i>REC</i>';
  }
  $$('.row').forEach(r => { const s = SERVICES.find(x => x.key === r.dataset.key); applyFx($('.row__fx', r), $('.row__thumb img', r), s.fx); });

  /* ---------- custom cursor ---------- */
  const cursor = $('.cursor');
  let mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  if (FINE && !REDUCE) {
    html.classList.add('has-cursor');
    const ring = $('.cursor__ring'), dot = $('.cursor__dot');
    const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    const dx = gsap.quickSetter(dot, 'x', 'px'), dy = gsap.quickSetter(dot, 'y', 'px');
    addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; rx(mouse.x); ry(mouse.y); dx(mouse.x); dy(mouse.y); }, { passive: true });
    const label = $('.cursor__label');
    document.addEventListener('pointerover', e => {
      const t = e.target;
      const view = t.closest('.row, .aud__card, .gallery__row img');
      cursor.classList.toggle('is-view', !!view);
      if (view) label.textContent = view.classList.contains('row') ? 'Explore' : view.tagName === 'IMG' ? 'Zoom' : 'View';
      cursor.classList.toggle('is-link', !view && !!t.closest('a, button, label, select, input, textarea, .chip'));
      cursor.classList.toggle('is-light', !!t.closest('.story, .why, .cta__copy, .foot, .announce, .mnav, .detail__scrim, .reel'));
    });
    addEventListener('pointerdown', () => gsap.fromTo(ring, { scale: .7 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' }));
    document.addEventListener('pointerleave', () => gsap.to(cursor, { opacity: 0, duration: .2 }));
    document.addEventListener('pointerenter', () => gsap.to(cursor, { opacity: 1, duration: .2 }));
  }

  /* ---------- springy magnetic buttons ---------- */
  if (FINE && !REDUCE) {
    $$('[data-magnetic]').forEach(el => {
      el.style.transition = 'box-shadow .4s, color .35s';
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .28, y: (e.clientY - r.top - r.height / 2) * .38, duration: .4, ease: 'power3' });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, scale: 1, duration: 1.1, ease: 'elastic.out(1,.3)' }));
      el.addEventListener('pointerdown', () => gsap.to(el, { scale: .92, duration: .12 }));
      el.addEventListener('pointerup', () => gsap.to(el, { scale: 1, duration: .8, ease: 'elastic.out(1.2,.35)' }));
    });
  }

  /* ---------- camera flash helper ---------- */
  const flash = (o = .85) => { if (REDUCE) return; gsap.fromTo('.flashfx', { opacity: o }, { opacity: 0, duration: .7, ease: 'power2.out' }); };

  /* ---------- intro + hero kinetic type ---------- */
  const heroLines = $$('.hl');
  let heroSplit = null;
  if (!REDUCE) heroSplit = SplitText.create(heroLines, { type: 'words,chars', mask: 'lines', charsClass: 'char', wordsClass: 'hw' });
  const strip = $('[data-strip]');
  const developStrip = () => {
    const imgs = $$('.strip__frames img');
    imgs.forEach(i => i.classList.remove('is-dev'));
    imgs.forEach((img, i) => setTimeout(() => img.classList.add('is-dev'), 500 + i * 900));
  };
  function heroIn() {
    if (REDUCE) { $$('.strip__frames img').forEach(i => i.classList.add('is-dev')); return; }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(heroSplit.chars, { yPercent: 115, rotate: 10, duration: 1.2, stagger: .022 })
      .from('[data-fade]', { y: 30, opacity: 0, duration: 1, stagger: .1 }, '-=.9')
      .from('.arch', { clipPath: 'inset(100% 0 0 0 round 200px 200px 24px 24px)', duration: 1.4, ease: 'expo.inOut' }, .1)
      .from('.glam', { y: 80, opacity: 0, rotate: -6, duration: 1.2 }, .5)
      .from(strip, { yPercent: -60, opacity: 0, duration: 1.1, ease: 'back.out(1.4)', onComplete: () => { developStrip(); setInterval(developStrip, 7000); } }, .8)
      .from('.badge', { scale: .4, opacity: 0, duration: 1, ease: 'elastic.out(1,.5)' }, 1.1)
      .from('.finder', { y: 40, opacity: 0, duration: 1 }, .7);
  }
  if (REDUCE) heroIn();
  else {
    const it = gsap.timeline({ onComplete: heroIn });
    it.to('.shutter__mark', { opacity: 1, duration: .5 })
      .to('.shutter__flash', { opacity: 1, duration: .08 }, '+=.25')
      .set('.shutter__mark', { opacity: 0 })
      .to('.shutter__flash', { opacity: 0, duration: .5 })
      .to('.shutter__blade--t', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=.45')
      .to('.shutter__blade--b', { yPercent: 100, duration: 1, ease: 'expo.inOut' }, '<')
      .set('.shutter', { display: 'none' });
    it.timeScale(1.15);
  }

  /* scroll-driven kinetic hero: lines drift apart, italic skews with velocity */
  if (!REDUCE) {
    gsap.to('.hl--1', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hl--2', { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    const em = $('.hl--2 em');
    const skew = gsap.quickTo(em, 'skewX', { duration: .5, ease: 'power3' });
    lenis?.on('scroll', ({ velocity }) => skew(clamp(velocity * -0.6, -14, 14)));
    $$('[data-parallax]').forEach(el => {
      gsap.fromTo($('img', el), { yPercent: 0 }, { yPercent: parseFloat(el.dataset.parallax) * -1.6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- progress bar + header ---------- */
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
  const header = $('[data-header]');
  const sticky = $('[data-sticky]');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', self.direction === 1 && y > 500 && !$('.mega.is-open'));
      const inq = $('#inquire').getBoundingClientRect().top;
      sticky.classList.toggle('is-on', y > innerHeight * .8 && inq > innerHeight * .6);
    }
  });

  /* reveal helper: disables CSS transform transitions while GSAP drives, then hands back */
  function reveal(sel, trigger, from, stagger, duration) {
    const els = $$(sel);
    gsap.set(els, { opacity: 0, transition: 'none', ...from });
    ScrollTrigger.create({ trigger, start: 'top 85%', once: true, onEnter: () => gsap.to(els, { opacity: 1, y: 0, rotate: 0, stagger, duration, ease: 'expo.out', onComplete: () => gsap.set(els, { clearProps: 'opacity,transform,translate,rotate,transition' }) }) });
  }

  /* ---------- scroll-scrubbed headline splits ---------- */
  if (!REDUCE) {
    $$('[data-split-scrub]').forEach(el => {
      const sp = SplitText.create(el, { type: 'words', wordsClass: 'word' });
      gsap.fromTo(sp.words, { opacity: .12, yPercent: 35, rotate: 2 }, {
        opacity: 1, yPercent: 0, rotate: 0, stagger: .12, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 45%', scrub: .6 }
      });
    });
    const word = SplitText.create('[data-word]', { type: 'chars', charsClass: 'char' });
    gsap.from(word.chars, { yPercent: 100, opacity: 0, rotate: 8, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '.foot__word', start: 'top 95%', end: 'bottom 85%', scrub: .8 } });
    reveal('.aud__card', '.aud', { y: 80 }, .1, 1.1);
    gsap.fromTo('.row', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .9, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: '.rows', start: 'top 85%' } });
    reveal('.quote', '.quotes', { y: 60 }, .1, 1);
    reveal('.pk__card', '.pk', { y: 60 }, .12, 1);
    reveal('.gallery__row img', '.gallery', { y: 50, rotate: () => gsap.utils.random(-4, 4) }, .06, 1);
  }

  /* ---------- reverse-direction infinite marquee (velocity reactive) ---------- */
  $$('[data-mq]').forEach(mq => {
    const track = $('.mq__track', mq);
    track.innerHTML += track.innerHTML; // seamless loop
    $$(':scope > *', track).slice(track.children.length / 2).forEach(n => n.setAttribute('aria-hidden', 'true'));
    if (REDUCE) return;
    const dir = parseFloat(mq.dataset.dir);
    let x = 0, half = 0, boost = 0, sign = 1;
    const measure = () => { half = track.scrollWidth / 2; };
    measure(); addEventListener('resize', measure);
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(mq);
    lenis?.on('scroll', ({ velocity, direction }) => { boost = clamp(Math.abs(velocity) * .6, 0, 14); if (direction) sign = direction; });
    gsap.ticker.add((t, dt) => {
      if (!visible || !half) return;
      boost *= .94;
      x -= (0.7 + boost) * dir * sign * (dt / 16.7);
      if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0) skewX(${clamp(-boost * dir * sign * .6, -8, 8)}deg)`;
    });
  });

  /* ---------- cursor preview with velocity tilt (collection rows) ---------- */
  const preview = $('.preview'), pImg = $('.preview__img'), pFx = $('.preview__fx'), pTag = $('.preview__tag');
  let previewOn = false;
  SERVICES.forEach(s => { const i = new Image(); i.src = U(s.img, 700); });
  if (FINE && !REDUCE) {
    const px = gsap.quickTo(preview, 'x', { duration: .55, ease: 'power3' });
    const py = gsap.quickTo(preview, 'y', { duration: .55, ease: 'power3' });
    const pr = gsap.quickTo(preview, 'rotation', { duration: .6, ease: 'power3' });
    const ps = gsap.quickTo('.preview__inner', 'skewX', { duration: .6, ease: 'power3' });
    let lastX = 0, vx = 0;
    gsap.ticker.add(() => {
      vx = vx * .8 + (mouse.x - lastX) * .2; lastX = mouse.x;
      if (!previewOn) return;
      px(mouse.x + 40); py(mouse.y);
      pr(clamp(vx * 1.1, -16, 16)); ps(clamp(-vx * .35, -8, 8));
    });
    let current = null;
    rowsEl.addEventListener('pointerover', e => {
      const row = e.target.closest('.row'); if (!row || row === current) return;
      current = row;
      const s = SERVICES.find(x => x.key === row.dataset.key);
      pImg.src = U(s.img, 700); pTag.textContent = s.catLabel;
      applyFx(pFx, pImg, s.fx);
      gsap.fromTo('.preview__inner', { scale: 1.08 }, { scale: 1, duration: .6, ease: 'power3' });
      if (!previewOn) { previewOn = true; gsap.set(preview, { x: mouse.x + 40, y: mouse.y }); gsap.to(preview, { opacity: 1, scale: 1, duration: .7, ease: 'elastic.out(1,.6)' }); }
      if (s.fx === 'flash') flash(.18);
    });
    const hidePreview = () => { if (!previewOn) return; current = null; previewOn = false; gsap.to(preview, { opacity: 0, scale: .6, duration: .35, ease: 'power2.in' }); };
    window.__hidePreview = hidePreview;
    rowsEl.addEventListener('pointerleave', hidePreview);
    lenis?.on('scroll', () => { if (previewOn) { const el = document.elementFromPoint(mouse.x, mouse.y); if (!el || !el.closest('.rows')) hidePreview(); } });
  }

  /* row filter (Flip) */
  const filterRows = f => {
    const rows = $$('.row');
    const state = Flip.getState(rows);
    rows.forEach(r => r.classList.toggle('is-out', f !== 'all' && r.dataset.cat !== f));
    if (REDUCE) return ScrollTrigger.refresh();
    Flip.from(state, { duration: .7, ease: 'power3.inOut', absolute: true, nested: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .6, stagger: .05 }),
      onLeave: els => gsap.to(els, { opacity: 0, duration: .3 }), onComplete: () => ScrollTrigger.refresh() });
  };
  const chipGroup = (root, cb) => root.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    $$('.chip', root).forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-selected', x === c); });
    if (!REDUCE) gsap.fromTo(c, { scale: .86 }, { scale: 1, duration: .7, ease: 'elastic.out(1.1,.4)' });
    cb(c.dataset.f);
  });
  chipGroup($('[data-filter]'), filterRows);
  chipGroup($('[data-rfilter]'), f => {
    const qs = $$('.quote'); const st = Flip.getState(qs);
    qs.forEach(q => q.classList.toggle('is-out', f !== 'all' && q.dataset.k !== f));
    if (!REDUCE) Flip.from(st, { duration: .6, ease: 'power3.inOut', absolute: true, onEnter: els => gsap.fromTo(els, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .5 }), onLeave: els => gsap.to(els, { opacity: 0, scale: .9, duration: .3 }) });
  });

  /* ---------- shared-element card → detail transition ---------- */
  const panel = $('[data-detail-panel]'), sheet = $('.detail__sheet'), dImgWrap = $('.detail__img'), dImg = $('.detail__img img'), dFx = $('.detail__fx');
  let lastSrc = null, lastFocus = null, openKey = null;
  const visibleRect = el => { if (!el) return null; const r = el.getBoundingClientRect(); return (r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).opacity > .05) ? r : null; };
  function fillDetail(kind, key) {
    const list = $('.detail__list'), grid = $('.detail__grid');
    list.innerHTML = ''; grid.innerHTML = '';
    if (kind === 'aud') {
      const a = AUDIENCES[key];
      $('[data-d-eyebrow]').textContent = a.eyebrow;
      $('.detail__title').innerHTML = a.title + ' <em>done beautifully.</em>';
      $('.detail__intro').textContent = a.intro;
      a.stats.forEach(([b, s]) => grid.insertAdjacentHTML('beforeend', `<div><b>${b}</b><span>${s}</span></div>`));
      a.picks.forEach(k => { const s = SERVICES.find(x => x.key === k); list.insertAdjacentHTML('beforeend', `<li data-r><img alt="" src="${U(s.img, 160, '&h=160')}"><span><strong>${s.name}</strong><small>${s.blurb}</small></span></li>`); });
      $('.detail__from').textContent = a.from;
      dImg.src = U(a.img, 1100); dImg.alt = a.title;
      applyFx(dFx, dImg, a.fx);
    } else {
      const s = SERVICES.find(x => x.key === key);
      $('[data-d-eyebrow]').textContent = `${s.n} · ${s.catLabel}`;
      $('.detail__title').innerHTML = s.name.replace(/(\S+)$/, '<em>$1</em>');
      $('.detail__intro').textContent = s.blurb;
      s.specs.forEach(([l, v]) => grid.insertAdjacentHTML('beforeend', `<div><span>${l}</span><b style="font-size:20px">${v}</b></div>`));
      s.list.forEach(t => list.insertAdjacentHTML('beforeend', `<li class="plain" data-r>${t}</li>`));
      $('.detail__from').textContent = `From $${fmt(s.from)} · Best for ${s.best}`;
      dImg.src = U(s.img, 1100); dImg.alt = s.name;
      applyFx(dFx, dImg, s.fx);
    }
  }
  function openDetail(kind, key, srcEl) {
    if (openKey) return;
    openKey = key; lastSrc = srcEl; lastFocus = document.activeElement;
    fillDetail(kind, key);
    setTimeout(() => window.__hidePreview?.(), 60);
    panel.hidden = false; lenis?.stop(); document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#' + key);
    const reveal = $$('[data-r]', panel);
    if (REDUCE) { $('.close', panel).focus(); return; }
    gsap.set(reveal, { opacity: 0, y: 26 });
    gsap.fromTo('.detail__scrim', { opacity: 0 }, { opacity: 1, duration: .5 });
    const from = visibleRect(srcEl);
    const tl = gsap.timeline({ onComplete: () => $('.close', panel).focus() });
    if (from) {
      gsap.set(sheet, { opacity: 0, y: 30 });
      const to = dImgWrap.getBoundingClientRect();
      const ghost = document.createElement('div');
      ghost.className = 'ghost';
      Object.assign(ghost.style, { position: 'fixed', zIndex: 260, left: 0, top: 0, width: from.width + 'px', height: from.height + 'px', overflow: 'hidden', borderRadius: getComputedStyle(srcEl).borderRadius || '20px', transform: `translate(${from.left}px,${from.top}px)`, pointerEvents: 'none' });
      ghost.innerHTML = `<img src="${dImg.src}" style="width:100%;height:100%;object-fit:cover">`;
      document.body.appendChild(ghost);
      gsap.set(dImgWrap, { visibility: 'hidden' });
      tl.to(ghost, { x: to.left, y: to.top, width: to.width, height: to.height, borderRadius: getComputedStyle(sheet).borderRadius.split(' ')[0] || '28px', duration: .95, ease: 'expo.inOut' }, 0)
        .to(sheet, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .25)
        .add(() => { gsap.set(dImgWrap, { visibility: 'visible' }); ghost.remove(); }, .95);
    } else {
      tl.fromTo(sheet, { opacity: 0, y: 60, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .8, ease: 'expo.out' }, 0);
    }
    tl.to(reveal, { opacity: 1, y: 0, stagger: .07, duration: .7, ease: 'expo.out' }, from ? .7 : .25)
      .fromTo(dImg, { scale: 1.15 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, from ? .9 : 0);
  }
  function closeDetail() {
    if (!openKey) return;
    const done = () => { panel.hidden = true; openKey = null; lenis?.start(); document.body.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); gsap.set([sheet, dImgWrap], { clearProps: 'all' }); lastFocus?.focus?.({ preventScroll: true }); };
    if (REDUCE) return done();
    const to = visibleRect(lastSrc);
    const from = dImgWrap.getBoundingClientRect();
    const tl = gsap.timeline({ onComplete: done });
    tl.to('.detail__scrim', { opacity: 0, duration: .5 }, 0);
    if (to) {
      const ghost = document.createElement('div');
      Object.assign(ghost.style, { position: 'fixed', zIndex: 260, left: 0, top: 0, width: from.width + 'px', height: from.height + 'px', overflow: 'hidden', borderRadius: '28px', transform: `translate(${from.left}px,${from.top}px)`, pointerEvents: 'none' });
      ghost.innerHTML = `<img src="${dImg.src}" style="width:100%;height:100%;object-fit:cover">`;
      document.body.appendChild(ghost);
      gsap.set(dImgWrap, { visibility: 'hidden' });
      tl.to(sheet, { opacity: 0, y: 30, duration: .4 }, 0)
        .to(ghost, { x: to.left, y: to.top, width: to.width, height: to.height, borderRadius: getComputedStyle(lastSrc).borderRadius || '20px', duration: .8, ease: 'expo.inOut' }, 0)
        .add(() => ghost.remove());
    } else tl.to(sheet, { opacity: 0, y: 60, duration: .45, ease: 'power3.in' }, 0);
  }
  $$('.aud__card').forEach(c => c.addEventListener('click', () => openDetail('aud', c.dataset.detail, $('.aud__img', c))));
  const openRow = row => {
    const src = (DESK() && previewOn) ? $('.preview__inner') : $('.row__thumb', row);
    if (!REDUCE && !DESK()) flash(.25);
    openDetail('svc', row.dataset.key, visibleRect(src) ? src : row);
  };
  rowsEl.addEventListener('click', e => { const r = e.target.closest('.row'); if (r) openRow(r); });
  rowsEl.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('row')) { e.preventDefault(); openRow(e.target); } });
  panel.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeDetail();
    if (e.target.closest('[data-close-go]')) { e.preventDefault(); closeDetail(); setTimeout(() => scrollTo('#inquire'), 650); }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDetail(); closeMenus(); closeReel(); }
    if (e.key === 'Tab' && openKey) { // simple focus trap
      const f = $$('button, a[href]', panel).filter(x => x.offsetParent); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- copy-link with checkmark ---------- */
  const copied = (btn, text) => {
    const done = () => { btn.classList.add('is-done'); const sp = $('span', btn); const old = sp.textContent; sp.textContent = 'Copied'; if (!REDUCE) gsap.fromTo(btn, { scale: .85 }, { scale: 1, duration: .8, ease: 'elastic.out(1.2,.4)' }); setTimeout(() => { btn.classList.remove('is-done'); sp.textContent = old; }, 1900); };
    (navigator.clipboard?.writeText(text) || Promise.reject()).then(done, () => { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); done(); });
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (b) copied(b, location.origin + location.pathname + '#' + openKey);
    const f = e.target.closest('[data-copy-faq]'); if (f) copied(f, location.origin + location.pathname + '#' + f.dataset.copyFaq);
  });

  /* ---------- scrollytelling + scroll-synced Lottie ---------- */
  const lottieBox = $('[data-lottie]');
  const anim = lottie.loadAnimation({ container: lottieBox, renderer: 'svg', loop: false, autoplay: false, path: 'assets/booth-strip.json', rendererSettings: { preserveAspectRatio: 'xMidYMid meet' } });
  let lottieVisible = false, lottieReady = false, storyP = 0;
  const frameEl = $('[data-frame]');
  const drawPath = $('.story__draw'); const len = drawPath.getTotalLength();
  drawPath.style.strokeDasharray = len; drawPath.style.strokeDashoffset = len;
  const steps = $$('.step');
  const renderStory = p => {
    storyP = p;
    if (lottieReady && lottieVisible) anim.goToAndStop(p * (anim.totalFrames - 1), true); // paused & idle when off-screen
    drawPath.style.strokeDashoffset = len * (1 - p);
    const f = p * 150; frameEl.textContent = '0' + (f > 94 ? 3 : f > 62 ? 2 : 1);
    const idx = Math.min(3, Math.floor(p * 4 * 0.999));
    steps.forEach((s, i) => {
      s.classList.toggle('is-on', i === idx); s.classList.toggle('is-done', i < idx);
      $('.step__bar i', s).style.transform = `scaleX(${clamp(p * 4 - i, 0, 1)})`;
    });
  };
  anim.addEventListener('DOMLoaded', () => { lottieReady = true; anim.goToAndStop(REDUCE ? anim.totalFrames - 1 : storyP * (anim.totalFrames - 1), true); });
  new IntersectionObserver(([e]) => { lottieVisible = e.isIntersecting; if (!lottieVisible) anim.pause(); else if (lottieReady) renderStory(storyP); }, { threshold: 0 }).observe(lottieBox);
  if (REDUCE) { renderStory(1); steps.forEach(s => s.classList.add('is-on')); }
  else {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', () => { ScrollTrigger.create({ trigger: '.story__pin', start: 'top top', end: '+=260%', pin: true, scrub: true, onUpdate: s => renderStory(s.progress) }); });
    mm.add('(max-width: 960px)', () => { ScrollTrigger.create({ trigger: '.story', start: 'top 70%', end: 'bottom 60%', scrub: true, onUpdate: s => renderStory(s.progress) }); });
  }

  /* ---------- counters ---------- */
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (REDUCE) { el.textContent = fmt(end) + suf; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => el.textContent = fmt(o.v) + suf }) });
  });

  /* ---------- add-on toggles → live estimate ---------- */
  const est = $('[data-est]'); let estVal = 1195;
  const updateEst = () => {
    const total = 1195 + $$('[data-toggles] input:checked').reduce((a, i) => a + +i.dataset.price, 0);
    if (REDUCE) { est.textContent = fmt(total); return; }
    const o = { v: estVal }; estVal = total;
    gsap.to(o, { v: total, duration: .8, ease: 'power3.out', onUpdate: () => est.textContent = fmt(o.v) });
    gsap.fromTo('.addons__price strong', { scale: 1.1 }, { scale: 1, duration: .9, ease: 'elastic.out(1,.35)', transformOrigin: 'left center' });
  };
  $$('[data-toggles] input').forEach(i => i.addEventListener('change', updateEst));
  updateEst();

  /* ---------- pricing toggle ---------- */
  const seg = $('[data-seg]');
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const corp = b.dataset.mode === 'corp';
    seg.classList.toggle('is-b', corp);
    $$('button', seg).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    $$('[data-pp]').forEach(el => {
      const [a, c] = el.dataset.pp.split('|').map(Number); const target = corp ? c : a;
      const o = { v: +el.textContent.replace(/\D/g, '') };
      if (REDUCE) el.textContent = fmt(target); else gsap.to(o, { v: target, duration: .9, ease: 'power3.out', onUpdate: () => el.textContent = fmt(o.v) });
    });
    $$('[data-pd]').forEach(el => {
      const [a, c] = el.dataset.pd.split('|');
      if (REDUCE) { el.textContent = corp ? c : a; return; }
      gsap.to(el, { opacity: 0, y: -8, duration: .2, onComplete: () => { el.textContent = corp ? c : a; gsap.to(el, { opacity: 1, y: 0, duration: .4 }); } });
    });
    if (!REDUCE) gsap.fromTo('.pk__card', { y: 0 }, { keyframes: [{ y: -10, duration: .18 }, { y: 0, duration: .8, ease: 'elastic.out(1,.4)' }], stagger: .06 });
  });

  /* ---------- FAQ accordion ---------- */
  faqEl.addEventListener('click', e => {
    const q = e.target.closest('.qa__q'); if (!q) return;
    const item = q.parentElement, a = $('.qa__a', item), open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open);
    if (REDUCE) { a.style.height = open ? 'auto' : '0'; return; }
    gsap.to(a, { height: open ? 'auto' : 0, duration: .6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  });

  /* ---------- availability finder ---------- */
  $('[data-check]').addEventListener('click', () => {
    const f = $('[data-finder]'), res = $('.finder__res');
    const d = new Date(f.date.value + 'T12:00'); const ds = isNaN(d) ? 'your date' : d.toLocaleDateString('en-CA', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
    flash();
    res.innerHTML = `<i><svg width="12" height="12" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></i> Good news — ${ds} is available in ${f.city.value}. 2 booths left. <a class="link-u" href="#inquire">Hold it →</a>`;
    res.classList.remove('is-on'); void res.offsetWidth; res.classList.add('is-on');
  });

  /* ---------- inquiry form ---------- */
  const form = $('[data-form]');
  $('[data-pick]').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; $$('.chip', e.currentTarget).forEach(x => x.classList.toggle('is-on', x === c)); if (!REDUCE) gsap.fromTo(c, { scale: .86 }, { scale: 1, duration: .7, ease: 'elastic.out(1.1,.4)' }); });
  $('[data-multi]').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; c.classList.toggle('is-on'); if (!REDUCE) gsap.fromTo(c, { scale: .86 }, { scale: 1, duration: .7, ease: 'elastic.out(1.1,.4)' }); });
  $('[data-next]').addEventListener('click', () => {
    let ok = true;
    $$('[data-step="1"] input', form).forEach(i => { const bad = !i.value || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.parentElement.classList.toggle('is-err', bad); if (bad) ok = false; });
    if (!ok) return;
    $('[data-step="1"]').classList.remove('is-on'); $('[data-step="2"]').classList.add('is-on');
    $('[data-stepn]').textContent = '2'; $('.form__prog i').style.width = '100%';
    if (!REDUCE) gsap.from('[data-step="2"] > *', { opacity: 0, y: 20, stagger: .06, duration: .6, ease: 'expo.out' });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const b = $('.btn--submit', form); b.classList.add('is-sent');
    setTimeout(() => { $$('.form__step', form).forEach(s => s.classList.remove('is-on')); $('.form__done').classList.add('is-on'); $('.form__head').style.display = 'none'; flash(.5); }, REDUCE ? 0 : 1100);
  });

  /* ---------- menus & reel ---------- */
  const burger = $('[data-burger]'), mnav = $('[data-mnav]'), megaBtn = $('.nav__item--mega .nav__link'), mega = $('#mega');
  function closeMenus() {
    mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false');
    mega.classList.remove('is-open'); megaBtn.setAttribute('aria-expanded', 'false');
    if (!openKey) lenis?.start();
  }
  burger.addEventListener('click', () => {
    const open = !mnav.classList.contains('is-open');
    if (!open) return closeMenus();
    mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); lenis?.stop();
    if (!REDUCE) gsap.from('.mnav nav a', { yPercent: 80, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', delay: .2 });
  });
  megaBtn.addEventListener('click', () => { const o = !mega.classList.contains('is-open'); mega.classList.toggle('is-open', o); megaBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-goto]'); if (!g) return;
    e.preventDefault(); closeMenus(); scrollTo('#collection');
    setTimeout(() => { const row = $(`.row[data-key="${g.dataset.goto}"]`); if (row) openDetail('svc', row.dataset.key, $('.row__thumb', row)); }, lenis ? 1300 : 50);
  });
  const reel = $('[data-reel-modal]');
  function closeReel() { if (!reel.hidden) { reel.hidden = true; lenis?.start(); } }
  $('[data-reel]').addEventListener('click', () => { reel.hidden = false; lenis?.stop(); flash(.4); if (!REDUCE) gsap.from('.reel__box', { scale: .9, opacity: 0, duration: .7, ease: 'expo.out' }); });
  $('[data-reel-close]').addEventListener('click', closeReel);
  reel.addEventListener('click', e => { if (e.target === reel) closeReel(); });

  /* ---------- deep links (#key) ---------- */
  addEventListener('load', () => {
    ScrollTrigger.refresh();
    const h = location.hash.slice(1);
    if (AUDIENCES[h]) setTimeout(() => openDetail('aud', h, null), 1600);
    else if (SERVICES.some(s => s.key === h)) setTimeout(() => openDetail('svc', h, null), 1600);
    else if (/^faq-\d+$/.test(h)) { const q = $('#' + h + ' .qa__q'); if (q) { setTimeout(() => { scrollTo('#' + h); q.click(); }, 1600); } }
  });
})();

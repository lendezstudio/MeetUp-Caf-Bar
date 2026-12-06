/* MeetUp Café & Bar · interactions · Lendez Studio */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const body = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || {};
  const slowNet = conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || '');
  const desktop = () => innerWidth >= 768;
  if (reduced) root.classList.add('no-motion');
  if ('scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }

  /* ---------- Manila time ---------- */
  const manila = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: 'numeric', weekday: 'short', hour12: false }).formatToParts(new Date());
    const get = t => (parts.find(p => p.type === t) || {}).value;
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { h: +get('hour') % 24, m: +get('minute'), d: days[get('weekday')] };
  };
  const now = manila();
  const mins = now.h * 60 + now.m;
  const isOpen = mins >= 480 || mins < 90;           // 8:00 AM – 1:30 AM
  const startMode = (now.h >= 17 || now.h < 5) ? 'bar' : 'cafe';

  /* ---------- year, status, today's hours ---------- */
  $$('[data-year]').forEach(e => (e.textContent = new Date().getFullYear()));
  const status = $('.hero__status');
  if (status) {
    status.classList.toggle('is-closed', !isOpen);
    $('span', status).textContent = isOpen ? 'Open now · until 1:30 AM' : 'Closed now · opens 8 AM';
  }
  const bizDay = mins < 90 ? (now.d + 6) % 7 : now.d;   // after midnight still counts as yesterday's service
  const todayRow = $(`.hours tr[data-day="${bizDay}"]`);
  if (todayRow) todayRow.classList.add('is-today');

  /* ---------- header, drawer, action bar ---------- */
  const header = $('.header');
  const actionbar = $('.actionbar');
  const hero = $('.hero');
  const onScroll = () => {
    const y = scrollY;
    header && header.classList.toggle('is-solid', y > 40 || !hero);
    actionbar && actionbar.classList.toggle('is-visible', y > (hero ? hero.offsetHeight * 0.55 : 120));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('.burger');
  const drawer = $('#drawer');
  const setDrawer = open => {
    body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.setAttribute('aria-hidden', !open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger && burger.addEventListener('click', () => setDrawer(!body.classList.contains('menu-open')));
  drawer && $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('menu-open')) setDrawer(false); });

  /* ---------- smooth scroll (Lenis) + GSAP ---------- */
  let lenis = null;
  const hasGsap = window.gsap && window.ScrollTrigger;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = $(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === '#top' ? 0 : -10 });
      history.replaceState(null, '', id);
    }));
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = $$('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) reveals.forEach(e => e.classList.add('is-revealed'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-revealed'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(e => io.observe(e));
  }

  /* ---------- lazy videos (poster only on mobile / slow / reduced) ---------- */
  const allowVideo = () => !reduced && !slowNet && desktop();
  const vids = $$('video[data-src]');
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(en => {
    const v = en.target;
    if (en.isIntersecting && allowVideo() && !v.closest('.split__slide:not(.is-active)')) {
      if (!v.src) { v.src = v.dataset.src; }
      v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), { rootMargin: '150px' }) : null;
  vids.forEach(v => vio && vio.observe(v));

  /* ---------- lazy map ---------- */
  const map = $('.visit__map iframe');
  if (map && 'IntersectionObserver' in window) {
    const mio = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { map.src = map.dataset.src; mio.disconnect(); }
    }, { rootMargin: '400px' });
    mio.observe(map);
  } else if (map) map.src = map.dataset.src;

  /* ---------- Café · Bar mode ---------- */
  const heroSlides = $$('.hero__slide');
  const heroCount = $('.hero__count b');
  let mode = startMode;
  const setMode = (m, fromUser) => {
    mode = m;
    body.dataset.mode = m;
    $$('[data-set-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setMode === m));
    heroSlides.forEach((s, i) => {
      const on = s.dataset.slide === m;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', !on);
      if (on && heroCount) heroCount.textContent = String(i + 1).padStart(2, '0');
      const im = $('img', s); if (on && im) im.loading = 'eager';
    });
    $$('#now [data-for]').forEach(el => { el.hidden = el.dataset.for !== m; });
    fx && fx.setMode(m);
    if (fromUser && hero && scrollY > hero.offsetHeight) {
      const target = $('#now');
      target && (lenis ? lenis.scrollTo(target, { offset: -40 }) : target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
    }
  };
  $$('[data-set-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.setMode, true)));
  $$('[data-hero]').forEach(b => b.addEventListener('click', () => setMode(mode === 'cafe' ? 'bar' : 'cafe')));

  /* ---------- hero particles: beans + steam (café) / ice, lime, mint (bar) ---------- */
  const fx = (() => {
    const cv = $('.hero__fx');
    if (!cv || reduced) return null;
    const ctx = cv.getContext('2d');
    let W, H, dpr, parts = [], steam = [], m = 'cafe', mx = 0, my = 0, tx = 0, ty = 0, running = true;
    const rand = (a, b) => a + Math.random() * (b - a);
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => {
      parts = [];
      const n = W < 768 ? 10 : 18;
      for (let i = 0; i < n; i++) {
        const kinds = m === 'cafe' ? ['bean', 'bean', 'bean', 'dust', 'dust'] : ['ice', 'dust', 'mint', 'dust', 'ice', 'dust', 'lime', 'ice', 'dust'];
        parts.push({
          k: kinds[i % kinds.length], x: rand(W * 0.42, W * 0.98), y: rand(0, H), z: rand(0.35, 1),
          s: rand(10, 24), r: rand(0, Math.PI * 2), vr: rand(-0.004, 0.004), vy: rand(-0.18, -0.05), ph: rand(0, 6.28)
        });
      }
    };
    const bean = (p, s) => {
      ctx.fillStyle = '#4a2d1b'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.62, s * 0.9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,220,180,.14)'; ctx.beginPath(); ctx.ellipse(-s * 0.18, -s * 0.25, s * 0.2, s * 0.35, -0.3, 0, 7); ctx.fill();
      ctx.strokeStyle = '#25160d'; ctx.lineWidth = Math.max(1, s * 0.09); ctx.beginPath();
      ctx.moveTo(0, -s * 0.8); ctx.bezierCurveTo(s * 0.28, -s * 0.3, -s * 0.28, s * 0.3, 0, s * 0.8); ctx.stroke();
    };
    const ice = s => {
      ctx.fillStyle = 'rgba(220,240,245,.16)'; ctx.strokeStyle = 'rgba(240,250,255,.45)'; ctx.lineWidth = 1;
      const r = s * 0.25; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-s * 0.7, -s * 0.7, s * 1.4, s * 1.4, r) : ctx.rect(-s * 0.7, -s * 0.7, s * 1.4, s * 1.4);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-s * 0.45, -s * 0.5, s * 0.5, s * 0.12);
    };
    const lime = s => {
      ctx.fillStyle = '#7fae3c'; ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.fill();
      ctx.fillStyle = '#e7f2b5'; ctx.beginPath(); ctx.arc(0, 0, s * 0.86, 0, 7); ctx.fill();
      ctx.fillStyle = '#c4dc6a';
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, s * 0.76, a + 0.08, a + Math.PI / 4 - 0.08); ctx.closePath(); ctx.fill(); }
    };
    const mint = s => {
      ctx.fillStyle = '#4f8a4a'; ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.9, -s * 0.2, 0, s); ctx.quadraticCurveTo(-s * 0.9, -s * 0.2, 0, -s); ctx.fill();
      ctx.strokeStyle = 'rgba(200,240,190,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -s * 0.9); ctx.lineTo(0, s * 0.9); ctx.stroke();
    };
    const dust = (s, t, p) => {
      const a = 0.25 + 0.25 * Math.sin(t * 0.002 + p.ph);
      ctx.fillStyle = m === 'cafe' ? `rgba(230,199,172,${a})` : `rgba(255,236,200,${a})`;
      ctx.beginPath(); ctx.arc(0, 0, s * 0.12, 0, 7); ctx.fill();
    };
    const drawSteam = t => {
      if (m !== 'cafe') return;
      const cx = W < 768 ? W * 0.66 : W * 0.73, cy = W < 768 ? H * 0.3 : H * 0.36;
      if (steam.length < 26 && Math.random() < 0.25) steam.push({ x: cx + rand(-W * 0.04, W * 0.04), y: cy, life: 0, max: rand(160, 260), w: rand(16, 34), ph: rand(0, 6) });
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      steam = steam.filter(s => s.life < s.max);
      for (const s of steam) {
        s.life++; const k = s.life / s.max;
        const x = s.x + Math.sin(t * 0.0012 + s.ph + k * 4) * 26 * k + tx * 0.6, y = s.y - k * H * 0.32 + ty * 0.6;
        const a = Math.sin(Math.PI * k) * 0.09;
        const g = ctx.createRadialGradient(x, y, 0, x, y, s.w * (1 + k * 2.2));
        g.addColorStop(0, `rgba(245,235,220,${a})`); g.addColorStop(1, 'rgba(245,235,220,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s.w * (1 + k * 2.2), 0, 7); ctx.fill();
      }
      ctx.restore();
    };
    const frame = t => {
      if (!running) return;
      tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
      ctx.clearRect(0, 0, W, H);
      drawSteam(t);
      for (const p of parts) {
        p.y += p.vy * p.z * 1.6; p.r += p.vr; p.x += Math.sin(t * 0.0006 + p.ph) * 0.12;
        if (p.y < -40) { p.y = H + 40; p.x = rand(W * 0.42, W * 0.98); }
        const s = p.s * p.z;
        ctx.save();
        ctx.translate(p.x + tx * p.z * 1.6, p.y + ty * p.z * 1.6); ctx.rotate(p.r);
        ctx.globalAlpha = 0.35 + p.z * 0.55;
        if (p.z < 0.55) ctx.filter = 'blur(2px)';
        ({ bean: () => bean(p, s), ice: () => ice(s), lime: () => { ctx.globalAlpha *= 0.55; ctx.filter = 'blur(1.5px)'; lime(s * 0.55); }, mint: () => { ctx.globalAlpha *= 0.7; mint(s * 0.8); }, dust: () => dust(s, t, p) })[p.k]();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    };
    resize(); spawn();
    addEventListener('resize', () => { resize(); spawn(); });
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * -30;
      my = ((e.clientY - r.top) / r.height - 0.5) * -20;
      $$('.hero__bg', hero).forEach(bg => (bg.style.translate = `${mx * 0.5}px ${my * 0.5}px`));
    });
    new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) requestAnimationFrame(frame); }).observe(hero);
    requestAnimationFrame(frame);
    return { setMode: nm => { if (nm !== m) { m = nm; steam = []; spawn(); } } };
  })();
  setMode(startMode);

  /* ---------- split slider ---------- */
  const split = $('.split');
  if (split) {
    const slides = $$('.split__slide', split);
    const count = $('.split__count b', split);
    let i = 0;
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', !on);
        $$('a,button', s).forEach(el => (el.tabIndex = on ? 0 : -1));
        const v = $('video', s);
        if (v) { if (on && allowVideo()) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }
      });
      count.textContent = String(i + 1).padStart(2, '0');
    };
    $('[data-split="prev"]', split).addEventListener('click', () => go(i - 1));
    $('[data-split="next"]', split).addEventListener('click', () => go(i + 1));
    split.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); }
    });
    let sx = null;
    split.addEventListener('touchstart', e => (sx = e.touches[0].clientX), { passive: true });
    split.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); sx = null; });
    go(0);

    /* floating beans on the ivory panel */
    const cv = $('.split__fx[data-fx="beans"]');
    if (cv && !reduced) {
      const c = cv.getContext('2d'); let w, h, beans = [], vis = false;
      const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); };
      size(); addEventListener('resize', size);
      for (let k = 0; k < 14; k++) beans.push({ x: Math.random(), y: Math.random(), s: 8 + Math.random() * 16, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.01, ph: Math.random() * 6, z: 0.4 + Math.random() * 0.6 });
      const draw = t => {
        if (!vis) return;
        c.clearRect(0, 0, w, h);
        for (const b of beans) {
          b.r += b.vr; const x = b.x * w + Math.sin(t * 0.0005 + b.ph) * 14, y = b.y * h + Math.cos(t * 0.0007 + b.ph) * 18;
          c.save(); c.translate(x, y); c.rotate(b.r); c.globalAlpha = 0.55 + b.z * 0.45; const s = b.s * b.z;
          c.shadowColor = 'rgba(60,40,25,.35)'; c.shadowBlur = 12 * b.z; c.shadowOffsetY = 8 * b.z;
          c.fillStyle = '#5a3720'; c.beginPath(); c.ellipse(0, 0, s * 0.62, s * 0.9, 0, 0, 7); c.fill();
          c.shadowColor = 'transparent'; c.strokeStyle = '#2c1a0f'; c.lineWidth = Math.max(1, s * 0.09);
          c.beginPath(); c.moveTo(0, -s * 0.8); c.bezierCurveTo(s * 0.28, -s * 0.3, -s * 0.28, s * 0.3, 0, s * 0.8); c.stroke();
          c.restore();
        }
        requestAnimationFrame(draw);
      };
      new IntersectionObserver(([en]) => { const was = vis; vis = en.isIntersecting; if (vis && !was) requestAnimationFrame(draw); }).observe(cv);
    }
  }

  /* ---------- signatures carousel ---------- */
  const track = $('.sigs__track');
  if (track) {
    const cards = $$('.sig', track);
    const dots = $('.sigs .dots');
    let active = 0;
    cards.forEach((card, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', `Show ${$('h3', card).textContent}`);
      b.addEventListener('click', () => center(k));
      dots.appendChild(b);
    });
    const center = k => {
      k = Math.max(0, Math.min(cards.length - 1, k));
      const c = cards[k];
      track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
    };
    const update = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, dist = Infinity;
      cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = k; } });
      active = best;
      cards.forEach((c, k) => { c.classList.toggle('is-active', k === best); c.setAttribute('aria-hidden', Math.abs(k - best) > 1); });
      $$('button', dots).forEach((d, k) => d.setAttribute('aria-current', k === best));
    };
    let raf;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    $('[data-sig="prev"]').addEventListener('click', () => center(active - 1));
    $('[data-sig="next"]').addEventListener('click', () => center(active + 1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { center(active + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { center(active - 1); e.preventDefault(); }
    });
    // desktop drag-to-scroll
    let down = false, sx0 = 0, sl0 = 0;
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx0 = e.clientX; sl0 = track.scrollLeft; track.style.scrollSnapType = 'none'; });
    addEventListener('pointerup', () => { if (!down) return; down = false; track.style.scrollSnapType = ''; center(active); });
    addEventListener('pointermove', e => { if (down) { track.scrollLeft = sl0 - (e.clientX - sx0); } });
    addEventListener('resize', () => center(active));
    requestAnimationFrame(() => { center(1); update(); });
  }

  /* ---------- GSAP scroll scenes ---------- */
  if (hasGsap && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    const toPx = v => {
      v = v.trim(); const n = parseFloat(v);
      if (v.endsWith('vw')) return n * innerWidth / 100;
      if (v.endsWith('vh')) return n * innerHeight / 100;
      return n;
    };
    const fusion = $('.fusion');
    if (fusion) {
      const ings = $$('.fusion__ing', fusion);
      gsap.set(ings, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.25, opacity: 0, rotation: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: fusion, start: 'top top', end: '+=120%', scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true }
      });
      tl.fromTo('.fusion__title', { scale: 0.86, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out' }, 0);
      ings.forEach((el, k) => {
        const st = getComputedStyle(el);
        tl.to(el, {
          x: () => toPx(st.getPropertyValue('--x')), y: () => toPx(st.getPropertyValue('--y')),
          rotation: parseFloat(st.getPropertyValue('--r')) * 2, scale: 1, opacity: 1, ease: 'power3.out', duration: 1
        }, 0.05 + k * 0.03);
      });
      tl.to(ings, { y: '-=40', duration: 0.4, ease: 'none' }, 1.1);
    }
    $$('[data-parallax]').forEach(el => {
      gsap.fromTo(el, { yPercent: -parseFloat(el.dataset.parallax) }, {
        yPercent: parseFloat(el.dataset.parallax), ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    const route = $('[data-route]');
    if (route) ScrollTrigger.create({ trigger: route, start: 'top 85%', once: true, onEnter: () => route.style.setProperty('--route', '100%') });
    gsap.from('.dark__inset', { y: 80, rotation: 4, opacity: 0, scrollTrigger: { trigger: '.dark', start: 'top 60%', end: 'center center', scrub: 1 } });
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    root.classList.add('no-motion');
    const route = $('[data-route]'); route && route.style.setProperty('--route', '100%');
  }
})();

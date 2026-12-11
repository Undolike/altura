document.addEventListener('DOMContentLoaded', () => {
  const COURSES = window.COURSES || [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const viewing = () => document.body.classList.contains('viewing');
  /* páginas reales por curso (solo en la versión publicada): /cursos/<slug>/ */
  const RT = document.documentElement.dataset;
  const PAGES = RT.pages === '1', ROOT = RT.root || '', PAGE = RT.course || '';
  const courseHref = slug => PAGES ? `${ROOT}cursos/${encodeURIComponent(slug)}/` : `#c-${slug}`;
  /* math: LaTeX rendered with KaTeX, original Unicode text kept as fallback */
  const mathHTML = (tex, fallback, cls = '') => tex ? `<span class="kx ${cls}" data-tex="${esc(tex)}">${fallback}</span>` : `<span class="${cls}">${fallback}</span>`;
  const renderMath = root => {
    if (!window.katex) return;
    (root || document).querySelectorAll('.kx[data-tex]').forEach(el => {
      try {
        const parts = el.dataset.tex.split(' \\qquad ');
        const html = parts.map(t => '<span class="kx-part">' + katex.renderToString(t, { throwOnError: true, strict: 'ignore', output: 'htmlAndMathml' }) + '</span>').join('');
        el.innerHTML = html; el.removeAttribute('data-tex'); el.classList.add('kx-ok');
      }
      catch (e) { el.removeAttribute('data-tex'); }
    });
  };

  /* progress (per browser) */
  const KEY = 'altura.progress.v1';
  let prog = {};
  try { prog = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} };
  const doneOf = c => (prog[c.slug] || []).filter(i => i < c.lessons.length);
  const pct = c => c.lessons.length ? Math.round(doneOf(c).length / c.lessons.length * 100) : 0;
  const mins = c => c.lessons.reduce((a, l) => a + (l.minutes || 0), 0);
  const bySlug = Object.fromEntries(COURSES.map(c => [c.slug, c]));

  /* menu */
  const burger = $('#burger'), mobile = $('#mobile');
  burger.addEventListener('click', () => { const o = mobile.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  mobile.addEventListener('click', e => { if (e.target.closest('a')) { mobile.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  /* nav ink */
  const nav = $('#nav'), light = $('#lightStart');
  let LAY = null;  // posiciones de las secciones, medidas una vez (no en cada fotograma)
  const navInk = () => {
    if (viewing()) return nav.classList.add('onlight');
    if (!LAY) return;
    const y = scrollY;
    nav.classList.toggle('onlight', LAY.lightTop - y <= 60 && LAY.lightBottom - y > 60);
  };

  /* headline letter exit */
  const head = $('#headline'); const letters = [];
  [...head.children].forEach(w => { const t = w.textContent; w.textContent = ''; for (const ch of t) { const s = document.createElement('span'); s.textContent = ch; s.style.display = 'inline-block'; w.appendChild(s); letters.push(s); } });
  let headDone = false;
  const headExit = y => {
    if (reduce) return;
    if (y > innerHeight * .4) { if (headDone) return; headDone = true; } else headDone = false;
    const p = Math.min(1, Math.max(0, y / (innerHeight * .32))), n = letters.length, lead = .5, travel = innerWidth * 1.05;
    letters.forEach((l, i) => {
      const q = Math.min(1, Math.max(0, (p - lead * (i / (n - 1))) / (1 - lead)));
      l.style.transform = q ? `translateX(${-Math.pow(q, .7) * travel}px) rotate(${-q * 25}deg)` : '';
      l.style.opacity = String(Math.max(0, 1 - q * 1.35));
      l.style.filter = q > 0 ? `blur(${q * 6}px)` : '';
    });
  };

  /* floating math symbols in the hero */
  const cv = $('#glyphs'), ctx = cv.getContext('2d'), hero = $('#inicio');
  const SYMS = ['π', '∑', '∞', '√', '∫', 'φ', 'e', '∂', 'Δ', 'θ', 'λ', 'ℝ', 'ℕ', 'ℤ', 'ℚ', 'ℂ', '≈', '±', '÷', '×', '0', '1', '2', '3', '7', 'i', 'x²', 'f(x)', '∇', 'Ω', 'σ', 'μ', '∈', '∀', '∃', '⊂'];
  let G = [], mx = 0, my = 0, dpr = 1;
  const SPR = new Map();
  const sprite = (s, z, size) => {
    const key = s + '|' + (z > .5) + '|' + Math.round(size) + '|' + dpr;
    if (SPR.has(key)) return SPR.get(key);
    const px = size * dpr, pad = Math.ceil(px * .5 + 10 * dpr);
    const c = document.createElement('canvas'), x = c.getContext('2d');
    x.font = `${z > .5 ? 800 : 400} ${px}px ${z > .5 ? "'Baloo 2'" : "'Instrument Serif'"},serif`;
    const w = Math.ceil(x.measureText(s).width) + pad * 2, h = Math.ceil(px * 1.3) + pad * 2;
    c.width = w; c.height = h;
    x.font = `${z > .5 ? 800 : 400} ${px}px ${z > .5 ? "'Baloo 2'" : "'Instrument Serif'"},serif`;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
    x.shadowColor = 'rgba(10,40,80,.25)'; x.shadowBlur = 8 * dpr;
    x.fillText(s, w / 2, h / 2);
    SPR.set(key, c); return c;
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => SPR.clear());
  const sizeCanvas = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = hero.clientWidth * dpr; cv.height = hero.clientHeight * dpr;
    const n = Math.round(Math.min(60, hero.clientWidth / 26));
    G = Array.from({ length: n }, () => {
      const z = Math.random();
      return { s: SYMS[Math.random() * SYMS.length | 0], x: Math.random(), y: Math.random(), z, size: 14 + z * 40, v: .00004 + z * .00012, ph: Math.random() * 6.28, rot: (Math.random() - .5) * .6 };
    });
  };
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const drawGlyphs = t => {
    const W = cv.width, H = cv.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    for (const g of G) {
      if (!reduce) { g.y -= g.v * 16; if (g.y < -.08) { g.y = 1.08; g.x = Math.random(); } }
      const sway = Math.sin(t / 1800 + g.ph) * 12 * dpr;
      const x = g.x * W + sway - mx * 40 * g.z * dpr, y = g.y * H - my * 30 * g.z * dpr - scrollY * g.z * .35 * dpr;
      const sp = sprite(g.s, g.z, g.size), a = g.rot + Math.sin(t / 2600 + g.ph) * .15, ca = Math.cos(a), sa = Math.sin(a);
      ctx.setTransform(ca, sa, -sa, ca, x, y);
      ctx.globalAlpha = .18 + g.z * .45;
      ctx.drawImage(sp, -sp.width / 2, -sp.height / 2);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  };
  sizeCanvas(); addEventListener('resize', sizeCanvas);

  /* π riding y = sin x across hero + meadow */
  const flier = $('#flier'), sym = flier.querySelector('.sym'), coord = $('#coord'), plot = $('#plot');
  const curveGlow = $('#curveGlow'), curve = $('#curve'), axis = $('#axis'), ticks = $('#ticks'), como = $('#como');
  const XMAX = 4 * Math.PI;
  let flyHidden = false;
  const P = t => { const W = innerWidth, H = innerHeight, base = H * (.66 - .16 * t), amp = H * .13; const xm = t * XMAX; return [W * (-.04 + 1.08 * t), base - amp * Math.sin(xm), base, xm]; };
  const fly = now => {
    if (viewing() || reduce) return;
    if (!LAY) return;
    const y = scrollY, end = LAY.comoBottom - innerHeight;
    if (y > end + innerHeight) { if (!flyHidden) { flier.style.opacity = 0; plot.style.opacity = 0; flyHidden = true; } return; }
    flyHidden = false;
    const t = Math.min(1, Math.max(0, (y + innerHeight * .12) / (end + innerHeight * .12)));
    const [x, py, , xm] = P(t), [x2, y2] = P(Math.min(1, t + .004));
    const ang = Math.atan2(y2 - py, x2 - x) * 180 / Math.PI;
    const bob = Math.sin(now / 650) * 4;
    flier.style.transform = `translate(${x - 28}px,${py - 58 + bob}px)`;
    sym.style.transform = `rotate(${ang * .6}deg) scale(${1 + Math.sin(now / 900) * .04})`;
    coord.textContent = `x = ${xm.toFixed(2)} · sin x = ${Math.sin(xm).toFixed(2)}`.replace(/-/g, '−');
    const vis = y < end + 40 ? 1 : 0; flier.style.opacity = vis; plot.style.opacity = vis;
    let d = '', a = '', tk = '';
    const t0 = Math.max(0, t - .35);
    for (let k = t0; k <= t; k += .003) { const [px, pyy] = P(k); d += (d ? 'L' : 'M') + px.toFixed(1) + ' ' + pyy.toFixed(1); }
    const [ax0, , b0] = P(t0), [ax1, , b1] = P(t);
    a = `M${ax0.toFixed(1)} ${b0.toFixed(1)}L${ax1.toFixed(1)} ${b1.toFixed(1)}`;
    const step = Math.PI / 2 / XMAX;
    for (let k = Math.ceil(t0 / step) * step; k <= t; k += step) { const [tx, , tb] = P(k); tk += `M${tx.toFixed(1)} ${(tb - 5).toFixed(1)}L${tx.toFixed(1)} ${(tb + 5).toFixed(1)}`; }
    curve.setAttribute('d', d); curveGlow.setAttribute('d', d); axis.setAttribute('d', a); ticks.setAttribute('d', tk);
  };

  const heroVisible = () => hero.getBoundingClientRect().bottom > 0;
  (function loop(now) {
    if (!viewing() && !document.hidden) { if (heroVisible()) drawGlyphs(now || 0); fly(now || 0); }
    requestAnimationFrame(loop);
  })();

  const meadow = $('#como .bg');
  const fadeMeadow = () => {
    if (!LAY) return;
    const y = scrollY;
    // full until the meadow is 40% scrolled past; gone once "Catálogo · f(x) = gratis" reaches the top fifth
    const s0 = LAY.comoTop + LAY.comoH * .4, s1 = LAY.eyebrow - innerHeight * .2;
    const p = Math.min(1, Math.max(0, (y - s0) / Math.max(1, s1 - s0)));
    meadow.style.opacity = String(1 - p * p * (3 - 2 * p));
  };
  const measureLayout = () => {
    if (viewing() || !$('#landing').offsetHeight) return;
    const y = scrollY, r = como.getBoundingClientRect(), lr = light.getBoundingClientRect();
    LAY = { comoTop: r.top + y, comoH: r.height, comoBottom: r.bottom + y, lightTop: lr.top + y, lightBottom: lr.bottom + y, eyebrow: $('#cursos .eyebrow').getBoundingClientRect().top + y };
    navInk(); fadeMeadow();
  };
  new ResizeObserver(measureLayout).observe($('#landing'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureLayout);
  addEventListener('load', measureLayout);
  addEventListener('resize', measureLayout, { passive: true });
  // pause the hero sky animation when the hero is off screen
  new IntersectionObserver(es => hero.classList.toggle('off', !es[0].isIntersecting)).observe(hero);
  let raf = null;
  const onScroll = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = null; navInk(); headExit(scrollY); fadeMeadow(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  /* reveal */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * .08 + 's'; rio.observe(el); });

  /* hero numbers */
  const nLessons = COURSES.reduce((a, c) => a + c.lessons.length, 0);
  $('#heroPill').textContent = `${COURSES.length} cursos sin registro`;
  $('#heroTags').innerHTML = `<span class="glass">${COURSES.length} cursos</span><span class="glass">${nLessons} lecciones</span>`;

  /* mini plot for each card: a different curve per course */
  const fns = [x => Math.sin(x), x => Math.sin(x) * Math.exp(-x / 9), x => Math.sin(x) + Math.sin(2.3 * x) / 2, x => Math.cos(x) * Math.sin(x / 3) * 1.4, x => Math.tanh(x - 6) * .9, x => Math.sin(x * x / 12), x => (Math.sin(x) > 0 ? 1 : -1) * .7, x => Math.sin(x) * Math.sin(x / 4) * 1.2];
  const miniPlot = i => {
    const f = fns[i % fns.length], ph = i * .7; let d = '';
    for (let k = 0; k <= 80; k++) { const x = k / 80 * 14 + ph, X = k / 80 * 360, Y = 70 - f(x) * 30; d += (k ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1); }
    return `<svg viewBox="0 0 340 150" preserveAspectRatio="none"><path d="M0 70H360" stroke="rgba(255,255,255,.6)" stroke-width="1"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  };

  /* catalog doodles: random scale, angle, offset, mirror and bright spots per visit */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const shuffleDoodles = () => {
    const back = $('#doodleBack').style, front = $('#doodleFront').style;
    back.setProperty('--s', rnd(380, 460) + 'px');
    back.setProperty('--r', rnd(-2.5, 2.5) + 'deg');
    back.setProperty('--x', rnd(0, 600) + 'px'); back.setProperty('--y', rnd(0, 1300) + 'px');
    back.setProperty('--fx', Math.random() < .5 ? -1 : 1);
    front.setProperty('--s', rnd(620, 760) + 'px');
    front.setProperty('--r', rnd(-2.5, 2.5) + 'deg');
    front.setProperty('--x', rnd(0, 600) + 'px'); front.setProperty('--y', rnd(0, 1300) + 'px');
    front.setProperty('--fx', Math.random() < .5 ? -1 : 1);
    [['--m1x', 5, 45, '--m1y', 5, 30], ['--m2x', 55, 95, '--m2y', 35, 65], ['--m3x', 5, 60, '--m3y', 70, 95]].forEach(([kx, x0, x1, ky, y0, y1]) => {
      front.setProperty(kx, rnd(x0, x1) + '%'); front.setProperty(ky, rnd(y0, y1) + '%');
    });
  };
  shuffleDoodles();

  /* catalog backdrop: slow glowing function plots */
  const cb = $('#catbg'), cbx = cb.getContext('2d'), csec = $('#cursos');
  let cbOn = false, cbW = 0, cbH = 0, cdpr = 1;
  const sizeCb = () => { cdpr = Math.min(1.5, devicePixelRatio || 1); cbW = innerWidth; cbH = innerHeight; cb.width = cbW * cdpr; cb.height = cbH * cdpr; };
  new IntersectionObserver(es => { cbOn = es[0].isIntersecting; if (cbOn) { sizeCb(); cbWake(); } }).observe(csec);
  addEventListener('resize', () => { if (cbOn) sizeCb(); });
  const CURVES = [
    { c: '59,134,200', y: .12, a: 70, f: (x, t) => Math.sin(x * .9 + t) },
    { c: '122,92,196', y: .3, a: 90, f: (x, t) => Math.sin(x * .5 + t * .7) * Math.cos(x * .23 - t * .4) },
    { c: '242,100,63', y: .55, a: 80, f: (x, t) => Math.sin(x * .7 - t * .8) * Math.exp(-(((x % 12) - 6) ** 2) / 30) * 1.3 },
    { c: '196,147,44', y: .78, a: 70, f: (x, t) => (Math.sin(x * .6 + t) + Math.sin(x * 1.3 - t * 1.4) / 2) / 1.2 },
    { c: '160,205,255', y: .93, a: 50, f: (x, t) => Math.cos(x * .4 + t * .5) }
  ];
  const drawCb = now => {
    if (!cbOn) return;
    const t = reduce ? 0 : now / 4000;
    cbx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
    cbx.clearRect(0, 0, cbW, cbH);
    cbx.lineWidth = 2; cbx.lineCap = 'round';
    for (const k of CURVES) {
      const base = cbH * k.y;
      cbx.beginPath();
      for (let x = 0; x <= cbW; x += 6) { const y = base - k.a * k.f(x / 60, t); x ? cbx.lineTo(x, y) : cbx.moveTo(x, y); }
      cbx.strokeStyle = `rgba(${k.c},.14)`; cbx.lineWidth = 9; cbx.stroke();
      cbx.strokeStyle = `rgba(${k.c},.6)`; cbx.lineWidth = 2; cbx.stroke();
      // moving point on the curve
      const px = ((now / 60 + k.y * 900) % (cbW + 200)) - 100, py = base - k.a * k.f(px / 60, t);
      cbx.beginPath(); cbx.arc(px, py, 10, 0, 6.283); cbx.fillStyle = `rgba(${k.c},.18)`; cbx.fill();
      cbx.beginPath(); cbx.arc(px, py, 4, 0, 6.283); cbx.fillStyle = `rgba(${k.c},1)`; cbx.fill();
    }
  };
  let cbLast = 0, cbRaf = null;
  const cbLoop = now => {
    cbRaf = null;
    if (!cbOn || document.hidden || viewing()) return;
    if (now - cbLast > 33) { cbLast = now; drawCb(now); }
    cbRaf = requestAnimationFrame(cbLoop);
  };
  const cbWake = () => { if (cbOn && !cbRaf) cbRaf = requestAnimationFrame(cbLoop); };
  document.addEventListener('visibilitychange', cbWake);

  /* catalog */
  const catColor = {}; COURSES.forEach(c => catColor[c.category] = c.color);
  const cats = ['Todos', ...Object.keys(catColor)];
  let cat = 'Todos', query = '';
  $('#chips').innerHTML = cats.map(c => `<button class="chip${c === cat ? ' on' : ''}" data-cat="${esc(c)}" style="--c:${catColor[c] || '#fff'}">${c === 'Todos' ? '' : '<i></i>'}${esc(c)}</button>`).join('');
  $('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.cat; $$('.chip').forEach(x => x.classList.toggle('on', x === b)); renderGrid(); });
  $('#q').addEventListener('input', e => { query = e.target.value.trim(); renderGrid(); });
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function renderGrid() {
    const q = norm(query);
    const list = COURSES.filter(c => (cat === 'Todos' || c.category === cat) && (!q || norm([c.title, c.en, c.summary, c.category, c.formula].join(' ')).includes(q)));
    $('#catCount').textContent = `${COURSES.length} cursos, ${nLessons} lecciones. Sin registro: elige una rama y empieza.`;
    $('#grid').innerHTML = list.length ? list.map(c => {
      const p = pct(c), i = COURSES.indexOf(c);
      return `<a class="course reveal in" href="${esc(courseHref(c.slug))}" style="--c:${esc(c.color)}" data-slug="${esc(c.slug)}">
        <div class="art">${(window.COURSE_ART && COURSE_ART(c.slug)) || miniPlot(i)}<span class="cat glass-dark">${esc(c.category)}</span><span class="big">${esc(c.code || '')}</span>${mathHTML(c.formulaTex, esc(c.formula || ''), 'fx')}</div>
        <div class="body"><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p>
          <div class="meta"><span>${c.lessons.length} lecciones</span><span>${mins(c)} min</span>${c.level ? `<span>${esc(c.level)}</span>` : ''}</div>
          ${p ? `<div class="bar"><i style="width:${p}%"></i></div>` : ''}
        </div>
      </a>`;
    }).join('') : '<div class="empty">Ningún curso coincide con tu búsqueda.</div>';
    renderMath($('#grid'));
  }
  renderGrid();

  /* FAQ */
  const faqs = [
    ['¿De verdad son gratis?', 'Sí. Todos los cursos son gratis, sin plan de pago escondido y sin periodo de prueba.'],
    ['¿Necesito saber matemáticas para empezar?', 'No. Si empiezas de cero, abre primero «Orígenes, Conteo y Notación» y sigue por los cursos que se conectan con él.'],
    ['¿Necesito crear una cuenta?', 'No. Abres un curso y empiezas. Tu progreso se guarda en el navegador que estés usando.'],
    ['¿Pierdo mi progreso si cambio de dispositivo?', 'Sí: el progreso vive en este navegador. Si cambias de móvil u ordenador, o borras los datos del navegador, empiezas de cero.'],
    ['¿Puedo hacer varios cursos a la vez?', 'Claro. Cada curso guarda su propio progreso, así que puedes alternar entre ellos sin perder nada.']
  ];
  const fl = $('#faqList');
  faqs.forEach(([q, a]) => {
    const d = document.createElement('div'); d.className = 'faq-item';
    d.innerHTML = `<button aria-expanded="false">${q}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="a"><div><p>${a}</p></div></div>`;
    d.querySelector('button').addEventListener('click', () => {
      const was = d.classList.contains('open');
      [...fl.children].forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', false); });
      if (!was) { d.classList.add('open'); d.querySelector('button').setAttribute('aria-expanded', true); }
    });
    fl.appendChild(d);
  });

  /* COURSE VIEWER */
  const viewer = $('#viewer');
  let curSlug = '';
  const blockHTML = b => {
    switch (b.type) {
      case 'h': return `<h3>${b.text}</h3>`;
      case 'p': return `<p>${b.text}</p>`;
      case 'list': return `<ul>${b.items.map(x => `<li>${x}</li>`).join('')}</ul>`;
      case 'steps': return `<ol>${b.items.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
      case 'tip': return `<div class="tip"><div>${b.text}</div></div>`;
      case 'code': return `<pre><code>${esc(b.text)}</code></pre>`;
      case 'formula': return `<div class="formula">${mathHTML(b.tex, b.text)}</div>`;
      case 'quiz': return `<div class="quiz" data-answer="${b.answer}"><div class="q">${b.q}</div>${b.options.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}<div class="ex">${b.explain || ''}</div></div>`;
      case 'cards': return `<div class="fcards">${b.items.map(c => `<button class="fcard" aria-label="Voltear tarjeta"><div class="in"><div class="fa"><span class="k">${c.type}</span><span class="qq">${c.q}</span><span class="hint">↻ Toca para ver la respuesta</span></div><div class="fb"><span class="aa">${c.a}</span>${c.f ? mathHTML(c.ftex, c.f, 'ff') : ''}</div></div></button>`).join('')}</div>`;
      case 'links': return `<div class="links-list">${b.items.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="li">${l.kind === 'video' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>'}</span><span><b>${l.title}</b>${l.sub ? `<small>${l.sub}</small>` : ''}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7M7 7h10v10"/></svg></a>`).join('')}</div>`;
      case 'videos': return `<div class="vids">${b.items.map(v => `<a class="vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener" data-vid="${esc(v.id)}"><span class="thumb">${(window.COURSE_ART && COURSE_ART(curSlug)) || ''}<img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg" alt="" loading="lazy">${v.lang ? `<span class="lang">${v.lang}</span>` : ''}<span class="play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="yt">▶ Ver aquí</span></span><span class="meta"><b>${v.title}</b><small>${v.channel}</small></span></a>`).join('')}</div>`;
      case 'topics': return `<div class="topics">${b.items.map(x => `<details class="topic"><summary><span>${x.t}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></summary><div class="tb">${x.simple ? `<div class="tsimple"><span class="ic">💡</span><div><b>Explicación sencilla</b>${x.simple}</div></div><div class="tfull">Explicación completa</div>` : ''}<p>${x.def}</p>${x.ex ? `<div class="tex"><b>Ejemplo</b>${x.ex}</div>` : ''}${x.f ? `<div class="formula">${mathHTML(x.ftex, x.f)}</div>` : ''}${x.src && x.src.length ? `<div class="tsrc">Fuentes: ${x.src.map(s2 => `<a href="${esc(s2.url)}" target="_blank" rel="noopener">${s2.title}</a>`).join(' · ')}</div>` : ''}</div></details>`).join('')}</div>`;
      case 'courses': return `<div class="clinks">${b.items.map(x => bySlug[x.slug] ? `<a href="${esc(courseHref(x.slug))}" style="--c:${esc(bySlug[x.slug].color)}"><i></i>${x.title}</a>` : '').join('')}</div>`;
      default: return '';
    }
  };
  function openCourse(slug, idx) {
    const c = bySlug[slug];
    if (!c || !c.lessons.length) { location.hash = 'cursos'; return; }
    curSlug = c.slug;
    document.body.classList.add('viewing'); navInk();
    const done = new Set(doneOf(c));
    const finished = idx === 'fin';
    const first = c.lessons.findIndex((_, j) => !done.has(j));
    const i = finished ? -1 : Math.min(Math.max(0, idx ?? (first < 0 ? 0 : first)), c.lessons.length - 1);
    const L = c.lessons[i], p = pct(c);
    viewer.innerHTML = `
      <div class="v-head" style="--c:${esc(c.color)}"><div class="wrap">
        <div class="v-art">${(window.COURSE_ART && COURSE_ART(c.slug)) || ''}</div>
        <button class="back" id="back"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>Todos los cursos</button><br>
        <span class="code">${esc(c.code || '')} · ${esc(c.category)}</span>
        <h1>${esc(c.title)}</h1>
        ${c.en ? `<p class="en">${esc(c.en)}</p>` : ''}
        ${c.formula ? `<div class="fx">${mathHTML(c.formulaTex, esc(c.formula))}</div>` : ''}
        <div class="meta">${c.level ? `<span>${esc(c.level)}</span>` : ''}<span>${c.lessons.length} lecciones</span><span>${mins(c)} min</span><span>Gratis</span></div>
        <div class="v-prog"><div class="track"><i style="width:${p}%"></i></div><b>${p} % completado</b></div>
      </div></div>
      <div class="wrap v-body" style="--c:${esc(c.color)}">
        <details class="toc-wrap"${innerWidth > 900 ? ' open' : ''}><summary>${finished ? 'Lecciones del curso' : `Lección ${i + 1} de ${c.lessons.length} · ver todas`}</summary><nav class="toc" aria-label="Lecciones">${c.lessons.map((l, j) => `<button class="${done.has(j) ? 'done' : ''}${j === i ? ' on' : ''}" data-j="${j}"><span class="dot">${done.has(j) ? '✓' : j + 1}</span><span>${esc(l.title)}<small>${l.minutes || '—'} min</small></span></button>`).join('')}</nav></details>
        <article class="lesson">${finished ? `
          <div class="finish"><div class="qed">∎</div><span class="eyebrow">Q.E.D. · Curso completado</span><h2>¡Lo lograste!</h2><p>Terminaste «${esc(c.title)}». Sigue con una rama conectada o vuelve al catálogo.</p>
          ${blockHTML({ type: 'courses', items: (c.lessons[1]?.blocks || []).filter(b => b.type === 'courses').flatMap(b => b.items) })}
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:1.5rem"><button class="btn btn-dark" id="toCat">Ver más cursos</button><button class="btn btn-line" id="restart">Repasar desde el inicio</button></div></div>` : `
          <span class="eyebrow">Lección ${i + 1} de ${c.lessons.length}${L.minutes ? ' · ' + L.minutes + ' min' : ''}</span>
          <h2>${esc(L.title)}</h2>
          ${L.blocks.map(blockHTML).join('')}
          <div class="lesson-nav">
            <button class="btn btn-line" id="prev" ${i === 0 ? 'disabled' : ''}>Anterior</button>
            <button class="btn btn-dark" id="next">${done.has(i) ? (i === c.lessons.length - 1 ? 'Ver resumen' : 'Siguiente') : (i === c.lessons.length - 1 ? 'Completar curso' : 'Completar y seguir')} →</button>
          </div>`}
        </article>
      </div>`;
    const go = j => { location.hash = `c-${c.slug}-${j + 1}`; };
    $('#back').onclick = () => { if (PAGE) location.href = ROOT + '#cursos'; else location.hash = 'cursos'; };
    viewer.querySelectorAll('.toc button').forEach(b => b.onclick = () => go(+b.dataset.j));
    viewer.querySelectorAll('.fcard').forEach(f => f.onclick = () => f.classList.toggle('flip'));
    if (finished) {
      $('#toCat').onclick = () => { if (PAGE) location.href = ROOT + '#cursos'; else location.hash = 'cursos'; };
      $('#restart').onclick = () => go(0);
    } else {
      $('#prev').onclick = () => go(i - 1);
      $('#next').onclick = () => {
        done.add(i); prog[c.slug] = [...done]; save();
        if (i === c.lessons.length - 1) location.hash = `c-${c.slug}-fin`; else go(i + 1);
      };
      viewer.querySelectorAll('.quiz').forEach(qz => qz.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || qz.classList.contains('answered')) return;
        const ans = +qz.dataset.answer;
        qz.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (k === ans) x.classList.add('right'); });
        if (+b.dataset.i !== ans) b.classList.add('wrong');
        qz.classList.add('answered');
      }));
    }
    renderMath(viewer);
    scrollTo({ top: 0, behavior: 'instant' });
  }
  function closeCourse() {
    if (!viewing()) return;
    document.body.classList.remove('viewing'); viewer.innerHTML = ''; renderGrid();
  }

  /* in-page YouTube player */
  const player = $('#player'), pFrame = $('#pFrame');
  let lastFocus = null;
  const openPlayer = a => {
    const id = a.dataset.vid;
    lastFocus = a;
    $('#pTitle').textContent = a.querySelector('b').textContent;
    $('#pChan').textContent = a.querySelector('small').textContent;
    $('#pOpen').href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
    pFrame.style.backgroundImage = `url('https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg')`;
    pFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1" title="${esc(a.querySelector('b').textContent)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    player.classList.add('open'); document.body.style.overflow = 'hidden';
    $('#pClose').focus();
  };
  const closePlayer = () => {
    if (!player.classList.contains('open')) return;
    player.classList.remove('open'); pFrame.innerHTML = ''; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a.vid[data-vid]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); openPlayer(a);
  });
  $('#pClose').addEventListener('click', closePlayer);
  player.addEventListener('click', e => { if (e.target === player) closePlayer(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closePlayer(); });

  /* routing: #c-<slug>, #c-<slug>-<n>, #c-<slug>-fin */
  const slugs = COURSES.map(c => c.slug).sort((a, b) => b.length - a.length);
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('c-')) {
      const rest = h.slice(2);
      const slug = slugs.find(s => rest === s || rest === s + '-fin' || new RegExp('^' + s.replace(/[-]/g, '\\-') + '-\\d+$').test(rest));
      if (slug) {
        const tail = rest.slice(slug.length + 1);
        return openCourse(slug, tail === 'fin' ? 'fin' : tail ? parseInt(tail, 10) - 1 : undefined);
      }
    }
    if (PAGE) return openCourse(PAGE);
    const was = viewing();
    closeCourse(); navInk();
    if (was && h) { const t = document.getElementById(h); if (t) t.scrollIntoView({ behavior: 'instant' }); }
  }
  addEventListener('load', () => renderMath(document));
  addEventListener('hashchange', route);
  measureLayout();
  route(); navInk(); fadeMeadow();
});

// si una miniatura de YouTube no carga, se quita y queda el dibujo del curso
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.closest && t.closest('.vid')) t.remove(); }, true);

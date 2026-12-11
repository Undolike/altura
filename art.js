/*
  Ilustraciones de los cursos: un dibujo matemático por tema, en SVG.
  window.COURSE_ART(slug) devuelve el <svg>. Usa currentColor, así que toma
  el color del elemento que lo contiene (blanco en el catálogo, color del
  curso en la cabecera). Las clases .spin y .flow se animan desde el CSS.
*/
(() => {
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('');
  const fn = (x0, x1, f, step = 3) => { const a = []; for (let x = x0; x <= x1; x += step) a.push([x, f(x)]); return path(a); };
  const S = 'stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const p = (d, w = 2, extra = '') => `<path d="${d}" ${S} stroke-width="${w}" ${extra}/>`;
  const c = (x, y, r, w = 2, extra = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" ${S} stroke-width="${w}" ${extra}/>`;
  const dot = (x, y, r = 3, o = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="currentColor" fill-opacity="${o}"/>`;
  const t = (x, y, s, size = 12, extra = '') => `<text x="${f1(x)}" y="${f1(y)}" fill="currentColor" font-family="'Instrument Serif',serif" font-size="${size}" text-anchor="middle" ${extra}>${s}</text>`;
  const rect = (x, y, w, h, o = .15, sw = 1.5) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(Math.max(0, h))}" fill="currentColor" fill-opacity="${o}" stroke="currentColor" stroke-width="${sw}"/>`;
  const arrow = id => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

  const ART = {
    origins() {
      let s = '';
      [50, 118, 186].forEach(x0 => {
        for (let i = 0; i < 4; i++) s += p(`M${x0 + i * 11} 36L${x0 + i * 11 - 2} 92`, 3);
        s += p(`M${x0 - 8} 80L${x0 + 42} 46`, 3, 'class="flow"');
      });
      return s + `<ellipse cx="272" cy="78" rx="17" ry="25" ${S} stroke-width="3.5"/>`;
    },
    logic() {
      const and = p('M98 40h26a30 30 0 0 1 0 60h-26z', 2.5);
      const not = p('M196 52l34 18-34 18z', 2.5) + c(235, 70, 5, 2.5);
      const wires = p('M48 55H98M48 85H98', 2, 'class="flow"') + p('M154 70H196M240 70H296', 2, 'class="flow"');
      return and + not + wires + dot(48, 55) + dot(48, 85) + dot(296, 70, 4) + t(126, 74, '∧', 18) + t(212, 74, '¬', 13);
    },
    'set-theory'() {
      const o = 'fill="currentColor" fill-opacity=".1"';
      return `<g class="spin">${c(165, 56, 36, 2, o)}${c(207, 56, 36, 2, o)}${c(186, 90, 36, 2, o)}</g>` + t(186, 70, '∩', 16) + t(118, 30, 'A', 14) + t(254, 30, 'B', 14) + t(240, 118, 'C', 14);
    },
    'category-theory'() {
      const A = [110, 34], B = [230, 34], C = [110, 102], D = [230, 102];
      const ar = 'marker-end="url(#ah-cat)"';
      const l = (a, b, extra = '') => p(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, 2, `${ar} ${extra}`);
      return arrow('ah-cat') + l([122, 34], [218, 34]) + l([110, 46], [110, 90]) + l([230, 46], [230, 90]) + l([122, 102], [218, 102]) + l([120, 43], [220, 93], 'stroke-dasharray="5 5" class="flow"')
        + [A, B, C, D].map(q => dot(q[0], q[1], 4)).join('') + t(96, 30, 'A', 13) + t(246, 30, 'B', 13) + t(96, 114, 'C', 13) + t(246, 114, 'D', 13) + t(170, 28, 'f', 12) + t(170, 116, 'g', 12);
    },
    'computation-theory'() {
      let s = arrow('ah-tm');
      const bits = '0110100101';
      for (let i = 0; i < 10; i++) s += rect(40 + i * 26, 84, 26, 24, i === 5 ? .35 : .08, 1.5) + t(53 + i * 26, 101, bits[i], 13);
      s += p('M170 66l-7 -10h14z', 2) + p('M170 66V80', 2);
      s += c(110, 34, 13) + c(170, 34, 13) + c(230, 34, 13) + c(230, 34, 9, 1.5);
      s += p('M123 34H156', 2, 'marker-end="url(#ah-tm)"') + p('M183 34H216', 2, 'marker-end="url(#ah-tm)"') + p('M100 24c-12 -16 32 -16 20 0', 1.8, 'marker-end="url(#ah-tm)"');
      return s + t(110, 38, 'q₀', 11) + t(170, 38, 'q₁', 11) + t(230, 38, 'q₂', 11);
    },
    'number-systems'() {
      const ox = 180, oy = 70, a = 50 * Math.PI / 180;
      return p(`M60 ${oy}H300M${ox} 18V118`, 1.5) + `<g class="spin">${c(ox, oy, 42, 2, 'stroke-dasharray="3 5"')}</g>`
        + p(`M${ox} ${oy}L${ox + 42 * Math.cos(a)} ${oy - 42 * Math.sin(a)}`, 2.5) + dot(ox + 42 * Math.cos(a), oy - 42 * Math.sin(a), 4)
        + dot(ox, oy - 42, 3.5) + t(ox + 10, oy - 46, 'i', 14) + dot(ox + 42, oy, 3.5) + t(ox + 50, oy - 6, '1', 12) + t(78, 62, 'ℝ', 14) + t(ox - 10, 28, 'ℂ', 14);
    },
    'number-theory'() {
      let s = '', x = 0, y = 0, dx = 1, dy = 0, seg = 1, k = 0, turns = 0;
      for (let n = 1; n <= 520; n++) {
        const X = 180 + x * 5.2, Y = 66 + y * 5.2;
        if (X > 40 && X < 320 && Y > 14 && Y < 116) s += isPrime(n) ? dot(X, Y, 2) : dot(X, Y, .9, .3);
        x += dx; y += dy; k++;
        if (k === seg) { k = 0; [dx, dy] = [-dy, dx]; turns++; if (turns % 2 === 0) seg++; }
      }
      return s;
    },
    algebra() {
      const f = x => 112 - ((x - 180) / 112) ** 2 * 96;
      const r = 112 * Math.sqrt(27 / 96);
      return p('M50 85H310M96 18V118', 1.5) + p(fn(68, 292, f, 2), 2.5, 'class="flow"') + dot(180 - r, 85, 4.5) + dot(180 + r, 85, 4.5) + dot(180, 112, 3, .7) + t(252, 36, 'ax²+bx+c', 13);
    },
    'linear-algebra'() {
      const O = [130, 92], i = [46, -12], j = [18, -40];
      const P = (u, v) => [O[0] + u * i[0] + v * j[0], O[1] + u * i[1] + v * j[1]];
      let s = arrow('ah-la');
      for (let u = -1; u <= 3; u++) s += p(path([P(u, -.6), P(u, 1.9)]), 1, 'stroke-opacity=".45"');
      for (let v = -.5; v <= 1.9; v += .6) s += p(path([P(-1, v), P(3, v)]), 1, 'stroke-opacity=".45"');
      s += `<path d="${path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)])}z" fill="currentColor" fill-opacity=".18"/>`;
      return s + p(path([P(0, 0), P(1, 0)]), 3, 'marker-end="url(#ah-la)"') + p(path([P(0, 0), P(0, 1)]), 3, 'marker-end="url(#ah-la)"') + t(P(1, 0)[0] + 10, P(1, 0)[1] + 16, 'î', 14) + t(P(0, 1)[0] - 10, P(0, 1)[1], 'ĵ', 14);
    },
    'group-theory'() {
      const cx = 180, cy = 68, r = 42, v = [];
      for (let k = 0; k < 6; k++) v.push([cx + r * Math.cos(k * Math.PI / 3 - Math.PI / 2), cy + r * Math.sin(k * Math.PI / 3 - Math.PI / 2)]);
      let s = '';
      for (let k = 0; k < 3; k++) s += p(path([v[k], v[k + 3]]), 1, 'stroke-dasharray="3 4" stroke-opacity=".7"');
      s += `<g class="spin"><path d="${path(v)}z" ${S} stroke-width="2.5" fill="currentColor" fill-opacity=".12"/>${v.map((q, k) => dot(q[0], q[1], k ? 3 : 5)).join('')}</g>`;
      return arrow('ah-gt') + s + p('M240 40a62 62 0 0 1 0 56', 2, 'marker-end="url(#ah-gt)"') + t(262, 74, 'r', 14);
    },
    combinatorics() {
      let s = '', row = [1];
      for (let n = 0; n < 7; n++) {
        row.forEach((v, k) => { s += t(180 + (k - n / 2) * 24, 26 + n * 14, v, n === 6 ? 11 : 12, v > 9 ? 'font-weight="700"' : ''); });
        row = [1, ...row.slice(1).map((v, k) => v + row[k]), 1];
      }
      return s;
    },
    'graph-theory'() {
      const N = [[70, 46], [122, 28], [176, 58], [232, 32], [282, 74], [110, 92], [168, 106], [230, 96], [58, 104]];
      const E = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 2], [2, 6], [6, 7], [7, 4], [5, 6], [0, 8], [8, 5], [2, 7], [1, 3]];
      return E.map(([a, b], k) => p(path([N[a], N[b]]), 2, k % 4 === 0 ? 'class="flow"' : '')).join('') + N.map((q, k) => dot(q[0], q[1], k === 2 ? 7 : 5)).join('');
    },
    'geometry-trig'() {
      const cx = 130, cy = 70, r = 44, a = 40 * Math.PI / 180, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
      return p(`M76 ${cy}H312M${cx} 20V118`, 1.2, 'stroke-opacity=".6"') + c(cx, cy, r, 2) + p(`M${cx} ${cy}L${f1(px)} ${f1(py)}`, 2.5)
        + p(`M${f1(px)} ${f1(py)}V${cy}`, 2, 'stroke-dasharray="4 4"') + p(`M${cx + 14} ${cy}a14 14 0 0 0 ${f1(14 * Math.cos(a) - 14)} ${f1(-14 * Math.sin(a))}`, 1.5)
        + dot(px, py, 4) + t(cx + 25, cy - 4, 'θ', 12) + p(fn(186, 312, x => cy - r * Math.sin((x - 186) / 20 + a)), 2.5, 'class="flow"') + p(`M${f1(px)} ${f1(py)}H186`, 1, 'stroke-dasharray="2 4"');
    },
    topology() {
      let s = `<ellipse cx="180" cy="68" rx="98" ry="42" ${S} stroke-width="2.5" fill="currentColor" fill-opacity=".08"/>` + p('M134 66c26 22 66 22 92 0', 2.5) + p('M144 74c22 -14 50 -14 72 0', 2.5);
      for (let k = 0; k < 12; k++) {
        const ph = k / 12 * 2 * Math.PI, x = 180 + 70 * Math.cos(ph), rx = Math.max(2, 22 * Math.abs(Math.sin(ph)));
        if (Math.sin(ph) > -.2) s += `<ellipse cx="${f1(x)}" cy="${f1(68 + 8 * Math.sin(ph))}" rx="${f1(rx * .5)}" ry="${f1(26 - 6 * Math.abs(Math.cos(ph)))}" ${S} stroke-width="1" stroke-opacity=".55"/>`;
      }
      return s;
    },
    'differential-geometry'() {
      const P = (u, v) => [180 + 78 * u - 46 * v, 70 + 18 * u + 24 * v - 26 * (u * u - v * v)];
      let s = '';
      for (let k = -1; k <= 1.001; k += 1 / 3) {
        const a = [], b = [];
        for (let m = -1; m <= 1.001; m += .1) { a.push(P(k, m)); b.push(P(m, k)); }
        s += p(path(a), 1.4, 'stroke-opacity=".8"') + p(path(b), 1.4, 'stroke-opacity=".8"');
      }
      const g = []; for (let m = -1; m <= 1.001; m += .05) g.push(P(m, m * .3));
      return s + p(path(g), 3, 'class="flow"');
    },
    'measure-theory'() {
      const f = x => 66 - 30 * Math.sin((x - 50) / 34) - 12 * Math.sin((x - 50) / 13);
      let s = '';
      for (let L = 112; L > 30; L -= 9) {
        let start = null;
        for (let x = 50; x <= 302; x += 2) {
          const inside = f(x) < L && x < 302;
          if (inside && start === null) start = x;
          if (!inside && start !== null) { s += `<rect x="${start}" y="${L - 8}" width="${x - start}" height="8" fill="currentColor" fill-opacity="${f1(.07 + (112 - L) / 600)}"/>`; start = null; }
        }
      }
      return s + p('M46 112H306', 1.5) + p(fn(50, 300, f, 2), 2.5);
    },
    'fractal-geometry'() {
      const tri = (a, b, c2, d) => {
        if (d === 0) return `<path d="${path([a, b, c2])}z" fill="currentColor" fill-opacity=".75"/>`;
        const m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
        return tri(a, m(a, b), m(a, c2), d - 1) + tri(m(a, b), b, m(b, c2), d - 1) + tri(m(a, c2), m(b, c2), c2, d - 1);
      };
      return `<g class="spin">${tri([180, 14], [118, 116], [242, 116], 5)}</g>`;
    },
    'calculus-analysis'() {
      const f = x => 84 - 34 * Math.sin((x - 60) / 42);
      let s = '';
      for (let x = 70; x < 250; x += 18) s += rect(x, f(x + 9), 18, 112 - f(x + 9), .14, 1);
      const x0 = 214, m = -34 / 42 * Math.cos((x0 - 60) / 42);
      return s + p('M54 112H306', 1.5) + p(fn(56, 304, f, 2), 2.5) + p(`M${x0 - 50} ${f1(f(x0) - 50 * m)}L${x0 + 60} ${f1(f(x0) + 60 * m)}`, 2, 'stroke-dasharray="6 4" class="flow"') + dot(x0, f(x0), 4.5) + t(128, 40, '∫', 26);
    },
    'vector-calculus'() {
      let s = arrow('ah-vc'); const cx = 180, cy = 66;
      for (let x = 60; x <= 300; x += 30) for (let y = 22; y <= 112; y += 22) {
        let u = -(y - cy), v = (x - cx) * .55; const L = Math.hypot(u, v) || 1; u = u / L * 11; v = v / L * 11;
        s += p(`M${f1(x - u)} ${f1(y - v)}L${f1(x + u)} ${f1(y + v)}`, 1.6, 'marker-end="url(#ah-vc)" stroke-opacity=".85"');
      }
      return s + `<g class="spin">${c(cx, cy, 20, 2.5, 'stroke-dasharray="6 5"')}</g>`;
    },
    'diff-equations'() {
      const F = (x, y) => Math.sin(x / 26) * 1.2 - (y - 66) / 40;
      let s = '';
      for (let x = 50; x <= 310; x += 20) for (let y = 22; y <= 112; y += 18) {
        const m = F(x, y), a = Math.atan(m), dx = 7 * Math.cos(a), dy = 7 * Math.sin(a);
        s += p(`M${f1(x - dx)} ${f1(y + dy)}L${f1(x + dx)} ${f1(y - dy)}`, 1.4, 'stroke-opacity=".6"');
      }
      [36, 70, 100].forEach((y0, k) => { const pts = []; let y = y0; for (let x = 44; x <= 314; x += 2) { pts.push([x, y]); y -= F(x, y) * 2; } s += p(path(pts), k === 1 ? 3 : 2, k === 1 ? 'class="flow"' : ''); });
      return s;
    },
    'dynamical-chaos'() {
      let x = 1, y = 1, z = 1; const pts = [];
      for (let i = 0; i < 3200; i++) {
        const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z;
        x += dx * .007; y += dy * .007; z += dz * .007;
        if (i > 40 && i % 2 === 0) pts.push([180 + x * 4.6, 120 - z * 2.05]);
      }
      return p(path(pts), 1, 'stroke-opacity=".9"');
    },
    'complex-analysis'() {
      let s = '';
      const M = (a, b) => [180 + (a * a - b * b) * 50, 66 - 2 * a * b * 22];
      for (let a = .25; a <= 1.25; a += .25) { const q = []; for (let b = -1.2; b <= 1.201; b += .05) q.push(M(a, b)); s += p(path(q), 1.6, 'stroke-opacity=".85"'); }
      for (let b = .25; b <= 1.25; b += .25) { const q = [], r = []; for (let a = -1.2; a <= 1.201; a += .05) { q.push(M(a, b)); } s += p(path(q), 1.6, 'stroke-opacity=".5"'); }
      return s + t(78, 34, 'w = z²', 14);
    },
    cryptography() {
      const cx = 180, cy = 66, r = 50, N = 60; let s = c(cx, cy, r, 1.5);
      const P = k => [cx + r * Math.cos(k / N * 2 * Math.PI - Math.PI / 2), cy + r * Math.sin(k / N * 2 * Math.PI - Math.PI / 2)];
      for (let k = 0; k < N; k++) s += p(path([P(k), P(2 * k % N)]), 1, 'stroke-opacity=".6"');
      return `<g class="spin">${s}</g>` + t(268, 112, 'mod n', 13) + p('M262 46h22v18h-22z', 2) + p('M266 46v-6a7 7 0 0 1 14 0v6', 2);
    },
    'computer-science'() {
      let s = '';
      const node = (x, y, d, w) => {
        if (d < 3) { [[x - w, y + 30], [x + w, y + 30]].forEach(([a, b], k) => { s += p(`M${x} ${y}L${a} ${b}`, 1.8, d === 1 && k ? 'class="flow"' : ''); node(a, b, d + 1, w / 2); }); s += dot(x, y, 6); }
        else s += rect(x - 7, y - 7, 14, 14, .3, 1.5) + t(x, y + 4, (x * 7 % 2) ? '1' : '0', 10);
      };
      node(180, 20, 0, 72); return s;
    },
    'machine-learning'() {
      const L = [[90, 3], [150, 5], [210, 5], [270, 2]]; const pos = L.map(([x, n]) => Array.from({ length: n }, (_, k) => [x, 66 + (k - (n - 1) / 2) * 20]));
      let s = '';
      for (let l = 0; l < 3; l++) pos[l].forEach(a => pos[l + 1].forEach(b => { s += p(path([a, b]), .9, 'stroke-opacity=".4"'); }));
      return s + pos.flat().map(([x, y]) => c(x, y, 6, 2, 'fill="currentColor" fill-opacity=".35"')).join('');
    },
    probability() {
      let s = '';
      for (let r = 0; r < 6; r++) for (let k = 0; k <= r; k++) s += dot(180 + (k - r / 2) * 16, 18 + r * 9, 2.2);
      const C = [1, 7, 21, 35, 35, 21, 7, 1];
      C.forEach((v, k) => { const h = v * 1.2; s += rect(180 + (k - 3.5) * 18 - 8, 112 - h, 16, h, .3, 1.2); });
      return s + p(fn(100, 260, x => 112 - 44 * Math.exp(-(((x - 180) / 34) ** 2))), 2.5, 'class="flow"');
    },
    statistics() {
      const R = rng(7); let s = '';
      for (let i = 0; i < 34; i++) { const x = 60 + R() * 240, y = 104 - (x - 60) * .3 + (R() - .5) * 34; s += dot(x, y, 3, .9); if (i % 6 === 0) s += p(`M${f1(x)} ${f1(y)}V${f1(104 - (x - 60) * .3)}`, 1, 'stroke-dasharray="2 3"'); }
      return p('M50 114H310M54 16V118', 1.2, 'stroke-opacity=".6"') + s + p('M56 104L306 29', 2.5, 'class="flow"');
    },
    optimization() {
      let s = '';
      for (let k = 1; k <= 6; k++) s += `<ellipse cx="210" cy="68" rx="${k * 17}" ry="${k * 8}" transform="rotate(-18 210 68)" ${S} stroke-width="1.3" stroke-opacity="${f1(1 - k * .11)}"/>`;
      const P = [[78, 28], [120, 62], [148, 44], [176, 66], [192, 60], [204, 68], [210, 68]];
      return s + p(path(P), 2.5, 'class="flow"') + P.map((q, k) => dot(q[0], q[1], k === P.length - 1 ? 5 : 3)).join('') + t(92, 104, '∇f = 0', 13);
    },
    'game-theory'() {
      const v = [['3, 3', '0, 5'], ['5, 0', '1, 1']]; let s = '';
      for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) s += rect(120 + k * 64, 28 + r * 40, 64, 40, r && k ? .3 : .08, 1.5) + t(152 + k * 64, 53 + r * 40, v[r][k], 15);
      return s + c(248, 88, 26, 2, 'stroke-dasharray="4 4" class="spin"') + t(100, 53, 'A', 12) + t(100, 93, 'B', 12) + t(152, 20, 'A', 12) + t(216, 20, 'B', 12);
    },
    'math-finance'() {
      const R = rng(11); let s = '', v = 76; const mid = [];
      for (let i = 0; i < 14; i++) {
        const o = v, cl = v + (R() - .52) * 22, hi = Math.min(o, cl) - R() * 10, lo = Math.max(o, cl) + R() * 10, x = 58 + i * 18;
        s += p(`M${x} ${f1(hi)}V${f1(lo)}`, 1.2) + rect(x - 5, Math.min(o, cl), 10, Math.max(2, Math.abs(cl - o)), cl < o ? .8 : .15, 1.3);
        mid.push([x, (o + cl) / 2]); v = Math.max(26, Math.min(110, cl));
      }
      return s + p(path(mid), 2, 'stroke-dasharray="5 4" class="flow"');
    },
    'numerical-signal'() {
      const f = x => 66 - 26 * Math.sin((x - 50) / 16) - 12 * Math.sin((x - 50) / 5.3);
      let s = p('M46 66H310', 1, 'stroke-opacity=".5"');
      for (let x = 54; x <= 304; x += 14) s += p(`M${x} 66V${f1(f(x))}`, 1.4) + dot(x, f(x), 3);
      return s + p(fn(48, 308, f, 1.5), 1.8, 'stroke-opacity=".55"');
    },
    'control-theory'() {
      const y = x => { const tt = (x - 70) / 26; return tt < 0 ? 104 : 104 - 62 * (1 - Math.exp(-.45 * tt) * Math.cos(1.6 * tt)); };
      return p('M60 112H310M66 18V116', 1.2, 'stroke-opacity=".6"') + p('M70 42H306', 1.5, 'stroke-dasharray="5 5"') + p('M66 104H70V42', 1.5, 'stroke-opacity=".6"') + p(fn(70, 306, y, 2), 2.5, 'class="flow"') + t(292, 36, 'r(t)', 11) + t(292, 64, 'y(t)', 11);
    },
    'math-physics'() {
      return `<g class="spin">${`<ellipse cx="182" cy="66" rx="104" ry="40" ${S} stroke-width="1.8"/>`}${dot(286, 66, 5)}</g>` + `<ellipse cx="166" cy="66" rx="56" ry="22" ${S} stroke-width="1.4" stroke-dasharray="3 4" transform="rotate(-12 166 66)"/>` + c(150, 66, 9, 2, 'fill="currentColor" fill-opacity=".9"') + dot(210, 52, 3.5) + t(92, 30, 'F = ma', 13);
    },
    biomathematics() {
      let s = ''; const a = x => 66 - 30 * Math.sin((x - 40) / 22), b = x => 66 + 30 * Math.sin((x - 40) / 22);
      for (let x = 44; x <= 306; x += 11) s += p(`M${x} ${f1(a(x))}V${f1(b(x))}`, 1.6, 'stroke-opacity=".55"');
      return s + p(fn(40, 310, a, 2), 2.8) + p(fn(40, 310, b, 2), 2.8, 'class="flow"');
    }
  };

  window.COURSE_ART = slug => {
    const draw = ART[slug];
    if (!draw) return '';
    return `<svg class="course-art" viewBox="0 0 340 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${draw()}</svg>`;
  };
})();

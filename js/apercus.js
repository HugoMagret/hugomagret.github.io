/* Aperçus vivants des projets. Chaque fonction reçoit un canvas et renvoie une fonction « image suivante(secondes) ». */
const DEMOS = {
  /* la vraie capture du jeu (2024), avec des ennemis et des tirs remis en mouvement */
  tower(c) {
    c.width = 563; c.height = 572; const x = c.getContext('2d'), fond = new Image(), s = new Image(); fond.src = 'images/jeu/tower.webp'; s.src = 'images/jeu/sbire.png'; x.imageSmoothingEnabled = false;
    const R = [[-20, 204], [193, 204], [193, 74], [387, 74], [387, 334], [590, 334]], T = [[149, 118, '#eef4ff', .5], [240, 118, '#58e06c', .9], [345, 162, '#ff9b3d', .7]].map((t) => ({ x: t[0], y: t[1], c: t[2], d: t[3], a: 0 }));
    let E = [], B = [], naitre = 0, t = 0;
    const ou = (d) => { for (let i = 1; i < R.length; i++) { const l = Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]); if (d <= l) return [R[i - 1][0] + (R[i][0] - R[i - 1][0]) * d / l, R[i - 1][1] + (R[i][1] - R[i - 1][1]) * d / l]; d -= l; } return null; };
    for (const d of [70, 330, 520]) E.push({ d, v: 9 });
    return (dt) => {
      t += dt; if ((naitre -= dt) < 0) { naitre = 1.5; E.push({ d: 0, v: 9 }); }
      if (fond.complete) x.drawImage(fond, 0, 0);
      E = E.filter((e) => { e.d += 46 * dt; e.p = ou(e.d); return e.p && e.v > 0; });
      for (const k of T) { k.a -= dt; if (k.a < 0) { const e = E.find((q) => Math.hypot(q.p[0] - k.x, q.p[1] - k.y) < 135); if (e) { k.a = k.d; B.push({ x: k.x, y: k.y, e, c: k.c }); } } }
      for (const e of E) if (s.complete) { x.save(); x.translate(e.p[0], e.p[1]); x.rotate(Math.sin(t * 9 + e.d) * .09); x.drawImage(s, -11, -34, 22, 40); x.restore(); x.fillStyle = '#0006'; x.fillRect(e.p[0] - 12, e.p[1] - 42, 24, 4); x.fillStyle = '#ffe14d'; x.fillRect(e.p[0] - 12, e.p[1] - 42, 24 * e.v / 9, 4); }
      B = B.filter((b) => { const dx = b.e.p ? b.e.p[0] - b.x : 0, dy = b.e.p ? b.e.p[1] - 16 - b.y : 0, l = Math.hypot(dx, dy); if (!b.e.p || b.e.v <= 0) return false; if (l < 7) { b.e.v--; return false; } b.x += dx / l * 260 * dt; b.y += dy / l * 260 * dt; x.fillStyle = b.c; x.fillRect(b.x - 4, b.y - 4, 8, 8); x.fillStyle = '#fff'; x.fillRect(b.x - 2, b.y - 2, 3, 3); return true; });
    };
  },
  /* Q-learning, avec les réglages du rapport : alpha 0,1, gamma 0,9, exploration de 0,8 à 0,1. Il apprend pour de vrai, à chaque visite. */
  snake(c) {
    const W = 18, H = 14, C = 36; c.width = W * C; c.height = H * C; const x = c.getContext('2d'), Q = new Map(), D = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let eps = .8, parties = 0, best = 0, pas = 0;
    const libre = (s) => { let p; do p = [Math.random() * W | 0, Math.random() * H | 0]; while (s.some((k) => k[0] === p[0] && k[1] === p[1])); return p; };
    const neuf = () => { const s = [[6, 7], [5, 7], [4, 7]]; return { s, d: 0, a: libre(s), n: 0, faim: 0 }; };
    const mur = (g, d) => { const p = [g.s[0][0] + D[d][0], g.s[0][1] + D[d][1]]; return p[0] < 0 || p[1] < 0 || p[0] >= W || p[1] >= H || g.s.slice(0, -1).some((k) => k[0] === p[0] && k[1] === p[1]); };
    const etat = (g) => { const [dx, dy] = [g.a[0] - g.s[0][0], g.a[1] - g.s[0][1]], v = D[g.d], r = D[(g.d + 1) % 4]; return [mur(g, (g.d + 3) % 4) | 0, mur(g, g.d) | 0, mur(g, (g.d + 1) % 4) | 0, Math.sign(dx * v[0] + dy * v[1]), Math.sign(dx * r[0] + dy * r[1])].join(); };
    const val = (e) => { if (!Q.has(e)) Q.set(e, [0, 0, 0]); return Q.get(e); };
    const jouer = (g, ex) => {
      const e = etat(g), q = val(e), a = Math.random() < ex ? Math.random() * 3 | 0 : q.indexOf(Math.max(...q)); g.d = (g.d + a + 3) % 4; let r = -.02, fin = mur(g, g.d);
      if (fin) r = -1; else { const p = [g.s[0][0] + D[g.d][0], g.s[0][1] + D[g.d][1]]; g.s.unshift(p); if (p[0] === g.a[0] && p[1] === g.a[1]) { r = 1; g.n++; g.faim = 0; g.a = libre(g.s); } else { g.s.pop(); if (++g.faim > 260) fin = true; } }
      q[a] += .1 * (r + (fin ? 0 : .9 * Math.max(...val(etat(g)))) - q[a]); return fin;
    };
    let g = neuf(), ombre = neuf();
    return (dt) => {
      for (let i = 0; i < 160; i++) if (jouer(ombre, eps)) { ombre = neuf(); parties++; eps = Math.max(.1, eps * .985); }
      pas += dt; if (pas > .085) { pas = 0; if (jouer(g, 0)) { best = Math.max(best, g.n); g = neuf(); } best = Math.max(best, g.n); }
      x.fillStyle = '#23104d'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#2c1660'; for (let i = 0; i < W; i++) for (let j = i % 2; j < H; j += 2) x.fillRect(i * C, j * C, C, C);
      const m = (p) => [p[0] * C + C / 2, p[1] * C + C / 2]; x.lineCap = x.lineJoin = 'round'; x.lineWidth = C * .72; x.strokeStyle = '#ffd23e'; x.beginPath(); g.s.forEach((p, i) => (i ? x.lineTo(...m(p)) : x.moveTo(...m(p)))); x.stroke();
      const [hx, hy] = m(g.s[0]), v = D[g.d]; x.fillStyle = '#23104d'; for (const k of [-1, 1]) { x.beginPath(); x.arc(hx + v[0] * 5 - v[1] * 7 * k, hy + v[1] * 5 + v[0] * 7 * k, 3.4, 0, 7); x.fill(); }
      const [ax, ay] = m(g.a); x.fillStyle = '#ff5d73'; x.beginPath(); x.arc(ax, ay + 2, C * .34, 0, 7); x.fill(); x.fillStyle = '#7be08a'; x.beginPath(); x.ellipse(ax + 5, ay - 12, 7, 3.6, -.6, 0, 7); x.fill();
      if (!c.getAttribute('aria-label')) return;      // sur la carte, trop étroite, pas de texte
      x.fillStyle = '#fff'; x.font = '600 22px Familjen, sans-serif'; x.fillText(`${parties} parties d'entraînement`, 18, 34); x.textAlign = 'right'; x.fillText(`record ${best}`, c.width - 18, 34); x.textAlign = 'left';
    };
  },
};
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
function vivre(c) {
  const suite = DEMOS[c.dataset.demo](c); let la = false, avant = 0;
  const tour = (t) => { if (!la || !c.isConnected) return; suite(Math.min(.05, (t - avant) / 1000 || .016)); avant = t; requestAnimationFrame(tour); };
  if (calme) { let n = 0; const i = setInterval(() => { suite(.03); if (++n > 200) clearInterval(i); }, 4); return; }
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !la) { la = true; requestAnimationFrame(tour); } else if (!v) la = false; }).observe(c);
}

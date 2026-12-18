'use strict';
/* Mur F1 (alumrof.fr et portfolio). Données : /api/f1 (proxy serveur de l'API Jolpica, mis en cache). Tout est affiché en texte (aucun HTML injecté). */
(() => {
  const root = document.getElementById('f1-root');
  if (!root) return;
  const BASE = /(^|\.)alumrof\.fr$/.test(location.hostname) ? '' : 'https://alumrof.fr';
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const pad = (n) => String(n).padStart(2, '0');
  const COLORS = { mercedes: '#27c9ae', ferrari: '#e8002d', red_bull: '#3671c6', mclaren: '#ff8000', aston_martin: '#229971', alpine: '#ff87bc', williams: '#37a6e6', rb: '#6692ff', racing_bulls: '#6692ff', haas: '#9aa0a6', audi: '#52c41a', sauber: '#52c41a', cadillac: '#8a8f98', renault: '#ffd800', alphatauri: '#4e7c99', alfa: '#a42134' };
  const color = (id) => { if (COLORS[id]) return COLORS[id]; let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 360; return 'hsl(' + h + ' 55% 52%)'; };
  const fmtDate = (iso, opt) => new Date(iso).toLocaleString('fr-FR', opt);

  const getJson = async (path) => { const r = await fetch(BASE + path); if (!r.ok) throw new Error(r.status); return r.json(); };
  async function load() {
    try { const c = JSON.parse(sessionStorage.getItem('f1v3') || 'null'); if (c && Date.now() - c.t < 18e5) return c.d; } catch { /* pas de cache */ }
    const d = await getJson('/api/f1/');
    if (d.constructors.every((c) => c.logo) && d.drivers.every((x) => x.photo)) { try { sessionStorage.setItem('f1v3', JSON.stringify({ t: Date.now(), d })); } catch { /* ignoré */ } }
    return d;
  }
  const reveal = () => getJson('/f1-reveal.json').catch(() => null);

  function avatar(p) {
    const box = el('span', 'f1x-av');
    box.style.setProperty('--tc', color(p.teamId));
    if (p.photo) { const i = el('img'); i.src = p.photo; i.alt = ''; i.loading = 'lazy'; i.referrerPolicy = 'no-referrer'; i.addEventListener('error', () => { i.remove(); box.textContent = (p.code || p.name.slice(0, 3)).toUpperCase(); }); box.append(i); }
    else box.textContent = (p.code || p.name.slice(0, 3)).toUpperCase();
    return box;
  }
  function logo(t) {
    const box = el('span', 'f1x-av f1x-logo'); box.style.setProperty('--tc', color(t.id));
    const mono = () => { box.classList.add('mono'); box.textContent = t.name.replace(/ F1 Team$/, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(); };
    if (t.logo) { const i = el('img'); i.src = t.logo; i.alt = ''; i.loading = 'lazy'; i.referrerPolicy = 'no-referrer'; i.addEventListener('error', () => { i.remove(); mono(); }); box.append(i); } else mono();
    return box;
  }
  const chip = (name, id) => { const c = el('span', 'f1x-chip'); c.style.setProperty('--tc', color(id)); c.append(el('i'), document.createTextNode(name)); return c; };

  function countdown(at, box) {
    const draw = () => {
      const s = Math.max(0, Math.floor((new Date(at) - Date.now()) / 1000));
      box.replaceChildren(...[[Math.floor(s / 86400), 'jours'], [Math.floor(s % 86400 / 3600), 'heures'], [Math.floor(s % 3600 / 60), 'min']].map(([v, l]) => { const c = el('div', 'cd'); c.append(el('b', null, pad(v)), el('span', null, l)); return c; }));
    };
    draw(); setInterval(draw, 30000);
  }

  function left(d, rv) {
    const card = el('div', 'f1x-card f1x-left');
    const sub = document.getElementById('f1-sub');
    if (d.next) {
      if (sub) sub.textContent = 'Saison ' + d.next.at.slice(0, 4) + ' · prochaine course';
      const cd = el('div', 'cds');
      card.append(el('h3', null, d.next.name), el('p', 'muted', d.next.place + ' · ' + fmtDate(d.next.at, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })), cd);
      countdown(d.next.at, cd);
    } else if (rv && rv.at && new Date(rv.at) > new Date()) {
      if (sub) sub.textContent = 'Entre deux saisons';
      const cd = el('div', 'cds');
      card.append(el('h3', null, rv.name || 'Présentation des monoplaces'), el('p', 'muted', fmtDate(rv.at, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })), cd);
      countdown(rv.at, cd);
    } else {
      if (sub) sub.textContent = 'Saison ' + d.season + ' terminée';
      card.append(el('h3', null, 'Entre deux saisons'), el('p', 'muted', 'La date de présentation des monoplaces ' + (d.season + 1) + ' n\'est pas encore annoncée. Le compte à rebours apparaîtra dès qu\'elle le sera.'));
    }
    if (d.podium && d.podium.results.length) {
      const pod = el('div', 'f1x-podium');
      pod.append(el('h4', null, 'Dernier podium · ' + d.podium.race));
      const ol = el('ol');
      d.podium.results.forEach((p) => { const li = el('li'); const t = el('span', 'f1x-pn'); t.append(el('b', null, p.name), el('small', 'muted', p.team)); li.append(el('span', 'f1x-medal', String(p.pos)), avatar(p), t); ol.append(li); });
      pod.append(ol); card.append(pod);
    }
    return card;
  }

  function right(d) {
    const card = el('div', 'f1x-card f1x-right');
    const tabs = el('div', 'f1x-tabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Classement');
    const list = el('ol', 'f1x-list');
    const more = el('button', 'f1x-more'); more.type = 'button';
    let all = false;
    const title = el('p', 'muted f1x-title', (d.next ? 'Classement après ' + d.round + ' courses' : 'Classement final ' + d.season));
    const draw = (mode) => {
      tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
      const full = mode === 'd' ? d.drivers : d.constructors, rows = !all && full.length > 12 ? full.slice(0, 10) : full;
      more.hidden = full.length <= 12; more.textContent = all ? 'Réduire' : 'Voir les ' + (full.length - 10) + ' autres'; more.dataset.m = mode;
      const top = (full[0] && full[0].pts) || 1;
      list.replaceChildren(...rows.map((p) => {
        const li = el('li', 'f1x-row'); li.style.setProperty('--w', Math.max(5, Math.round(p.pts / top * 100)) + '%'); li.style.setProperty('--tc', color(mode === 'd' ? p.teamId : p.id));
        const info = el('div', 'f1x-info');
        if (mode === 'd') { info.append(el('b', null, p.name), chip(p.team, p.teamId)); li.append(el('span', 'pos', String(p.pos)), avatar(p), info, el('span', 'pts', p.pts + ' pts')); }
        else { info.append(chip(p.name, p.id)); li.append(el('span', 'pos', String(p.pos)), logo(p), info, el('span', 'pts', p.pts + ' pts')); }
        return li;
      }));
    };
    [['d', 'Pilotes'], ['c', 'Écuries']].forEach(([m, l]) => { const b = el('button', null, l); b.type = 'button'; b.dataset.m = m; b.addEventListener('click', () => draw(m)); tabs.append(b); });
    more.addEventListener('click', () => { all = !all; draw(more.dataset.m); });
    tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { all = false; }));
    card.append(tabs, title, list, more); draw('d');
    return card;
  }

  Promise.all([load(), reveal()]).then(([d, rv]) => {
    const wrap = el('div', 'f1x'); wrap.append(left(d, rv), right(d));
    root.replaceChildren(wrap);
  }).catch(() => {
    const sub = document.getElementById('f1-sub'); if (sub) sub.textContent = 'Indisponible pour le moment';
    root.replaceChildren(el('p', 'muted', 'Impossible de charger les résultats pour le moment. Réessaie dans un instant.'));
  });
})();

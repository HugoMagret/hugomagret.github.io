'use strict';
/* Portfolio : classement F1. Données : API publique Jolpica (successeur d'Ergast), aucune clé. Tout est affiché en texte. */
(() => {
  const API = 'https://api.jolpi.ca/ergast/f1/';
  const get = (p) => fetch(API + p).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const pad = (n) => String(n).padStart(2, '0');

  async function load() {
    try { const c = JSON.parse(sessionStorage.getItem('f1v1') || 'null'); if (c && Date.now() - c.t < 36e5) return c.d; } catch { /* pas de cache */ }
    const [st, nx] = await Promise.all([get('current/driverStandings.json').catch(() => null), get('current/next.json').catch(() => null)]);
    if (!st && !nx) throw new Error('hors ligne');
    const list = st && st.MRData.StandingsTable.StandingsLists[0];
    const race = nx && nx.MRData.RaceTable.Races[0];
    const d = {
      season: list ? list.season : null, round: list ? Number(list.round) : null,
      drivers: list ? list.DriverStandings.slice(0, 5).map((x) => ({ pos: x.position, name: x.Driver.givenName + ' ' + x.Driver.familyName, team: x.Constructors[0] ? x.Constructors[0].name : '', pts: Number(x.points) })) : [],
      race: race ? { name: race.raceName, place: race.Circuit.Location.locality + ', ' + race.Circuit.Location.country, round: race.round, at: race.date + 'T' + (race.time || '12:00:00Z') } : null,
    };
    try { sessionStorage.setItem('f1v1', JSON.stringify({ t: Date.now(), d })); } catch { /* ignoré */ }
    return d;
  }

  function countdown(at, box) {
    const draw = () => {
      let s = Math.max(0, Math.floor((new Date(at) - Date.now()) / 1000));
      const parts = [[Math.floor(s / 86400), 'jours'], [Math.floor(s % 86400 / 3600), 'heures'], [Math.floor(s % 3600 / 60), 'min']];
      box.replaceChildren(...parts.map(([v, l]) => { const c = el('div', 'cd'); c.append(el('b', null, pad(v)), el('span', null, l)); return c; }));
    };
    draw(); setInterval(draw, 30000);
  }

  function render(d) {
    const sub = document.getElementById('f1-sub'), next = document.getElementById('f1-next'), board = document.getElementById('f1-board');
    next.replaceChildren(); board.replaceChildren();
    if (d.race) {
      sub.textContent = 'Prochaine course dans…';
      const when = new Date(d.race.at).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      const cd = el('div', 'cds');
      next.append(el('h3', null, d.race.name), el('p', 'muted', d.race.place + ' · ' + when), cd);
      countdown(d.race.at, cd);
    } else {
      sub.textContent = d.season ? 'Saison ' + d.season + ' terminée' : 'En pause';
      next.append(el('h3', null, 'Pause hivernale'), el('p', 'muted', 'Pas de course programmée pour l\'instant : le calendrier de la prochaine saison n\'est pas encore publié. Le compte à rebours apparaîtra tout seul.'));
    }
    if (d.drivers.length) {
      const top = d.drivers[0].pts || 1;
      board.setAttribute('aria-label', d.race ? 'Classement pilotes après ' + d.round + ' courses' : 'Classement final ' + d.season);
      d.drivers.forEach((p) => {
        const li = el('li', 'drv');
        li.style.setProperty('--w', Math.max(6, Math.round(p.pts / top * 100)) + '%');
        const info = el('div', 'drv-info'); info.append(el('b', null, p.name), el('span', 'muted', p.team));
        li.append(el('span', 'pos', p.pos), info, el('span', 'pts', p.pts + ' pts'));
        board.append(li);
      });
    }
  }
  const sec = document.getElementById('f1-board');
  if (!sec) return;
  load().then(render).catch(() => { document.getElementById('f1-sub').textContent = 'Indisponible pour le moment'; document.getElementById('f1-next').append(el('p', 'muted', 'Impossible de joindre le service de résultats. Réessaie dans un instant.')); });
})();

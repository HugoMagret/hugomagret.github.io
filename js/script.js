/* Thème clair / sombre : suit le système par défaut, le bouton force l'un ou l'autre (mémorisé). */
(() => {
  const root = document.documentElement, KEY = 'portfolioTheme';
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const set = (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* navigation privée */ } };
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const cur = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
  if (get()) root.dataset.theme = get();
  const menu = document.querySelector('.menu'); if (!menu) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'theme-btn';
  const draw = () => { const d = cur() === 'dark'; b.textContent = d ? '☀' : '☾'; b.setAttribute('aria-label', d ? 'Passer en mode clair' : 'Passer en mode sombre'); b.title = b.getAttribute('aria-label'); };
  b.addEventListener('click', () => { const n = cur() === 'dark' ? 'light' : 'dark'; root.dataset.theme = n; set(n); draw(); });
  mq.addEventListener('change', draw); draw(); menu.append(b);
})();
/* Portfolio : langue FR/EN (mémorisée), console animée, service worker. Aucun HTML injecté, que du texte. */
(() => {
  const KEY = 'preferredLanguage';
  const store = { get: () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set: (v) => { try { localStorage.setItem(KEY, v); } catch { /* navigation privée */ } } };
  let lang = store.get() || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en');
  if (lang !== 'fr' && lang !== 'en') lang = 'fr';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LINES = {
    fr: ["> Initialisation de l'environnement…", '✔ Compilation C/C++ réussie.', '✔ Conteneurs Docker démarrés.', '✔ Middleware RTE chargé.', 'ℹ Base de données SQL connectée.', '✔ API REST sécurisée (JWT).', '> Apprentissage en continu activé_'],
    en: ['> Booting up the environment…', '✔ C/C++ build succeeded.', '✔ Docker containers started.', '✔ RTE middleware loaded.', 'ℹ SQL database connected.', '✔ REST API secured (JWT).', '> Continuous learning enabled_'],
  };
  let timers = [];
  function typeLines() {
    const box = document.getElementById('console'); if (!box) return;
    timers.forEach(clearTimeout); timers = []; box.replaceChildren();
    LINES[lang].forEach((txt, i) => {
      const row = document.createElement('div');
      row.className = txt.startsWith('>') ? 'p' : txt.startsWith('✔') ? 'ok' : 'in';
      box.append(row);
      if (reduce) { row.textContent = txt; return; }
      let j = 0;
      timers.push(setTimeout(function step() { if (j < txt.length) { row.textContent += txt[j++]; timers.push(setTimeout(step, 22)); } }, i * 520));
    });
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-fr]').forEach((n) => { n.textContent = (n.dataset[lang] || n.dataset.fr).replace('{year}', new Date().getFullYear()); });
    document.querySelectorAll('[data-ph-fr]').forEach((n) => { n.placeholder = n.dataset[lang === 'en' ? 'phEn' : 'phFr']; });
    document.querySelectorAll('[data-href-fr]').forEach((n) => { const v = n.dataset[lang === 'en' ? 'hrefEn' : 'hrefFr']; if (n.tagName === 'IFRAME') n.src = v; else n.setAttribute('href', v); });
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    const t = document.querySelector('title'); if (t && t.dataset[lang]) t.textContent = t.dataset[lang];
  }
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.l; store.set(lang); apply(); typeLines(); }));
  apply(); typeLines();

  const ok = document.getElementById('sent');
  if (ok && /[?&]success=true/.test(location.search)) ok.hidden = false;

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/service-worker.js').catch(() => {});
})();

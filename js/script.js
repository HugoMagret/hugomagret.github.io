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

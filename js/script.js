/* Thème clair / sombre : suit le système par défaut, le bouton force l'un ou l'autre (mémorisé). */
(() => {
  const root = document.documentElement, KEY = 'portfolioTheme';
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const set = (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* navigation privée */ } };
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const cur = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
  if (get()) root.dataset.theme = get();
  const menu = document.querySelector('.outils'); if (!menu) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'theme-btn';
  const N = 'http://www.w3.org/2000/svg', svg = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path'); svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.append(p); b.append(svg);
  const draw = () => { const d = cur() === 'dark'; p.setAttribute('d', d ? 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1' : 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z'); b.setAttribute('aria-label', d ? 'Passer en mode clair' : 'Passer en mode sombre'); b.title = b.getAttribute('aria-label'); };
  b.addEventListener('click', () => { const n = cur() === 'dark' ? 'light' : 'dark'; root.dataset.theme = n; set(n); draw(); });
  mq.addEventListener('change', draw); draw(); menu.append(b);
})();
/* Portfolio : langue FR/EN (mémorisée), service worker. Aucun HTML injecté, que du texte. */
(() => {
  const KEY = 'preferredLanguage';
  const store = { get: () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set: (v) => { try { localStorage.setItem(KEY, v); } catch { /* navigation privée */ } } };
  let lang = store.get() || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en');
  if (lang !== 'fr' && lang !== 'en') lang = 'fr';
  window.langue = () => lang;

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-fr]').forEach((n) => { n.textContent = (n.dataset[lang] || n.dataset.fr).replace('{year}', new Date().getFullYear()); });
    document.querySelectorAll('[data-ph-fr]').forEach((n) => { n.placeholder = n.dataset[lang === 'en' ? 'phEn' : 'phFr']; });
    document.querySelectorAll('[data-href-fr]').forEach((n) => { const v = n.dataset[lang === 'en' ? 'hrefEn' : 'hrefFr']; if (n.tagName === 'IFRAME') n.src = v; else n.setAttribute('href', v); });
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    const t = document.querySelector('title'); if (t && t.dataset[lang]) t.textContent = t.dataset[lang];
  }
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.l; store.set(lang); apply(); dispatchEvent(new Event('langue')); }));
  apply();

  const ok = document.getElementById('sent');
  if (ok && /[?&]success=true/.test(location.search)) ok.hidden = false;

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/service-worker.js').catch(() => {});
})();

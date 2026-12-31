'use strict';
/* La main de cartes. Les enseignes et le dos viennent du tower defense de 2024. L'adresse (#tower, #foyer…) dit quelle carte est jouée. */
(() => {
  const h = (t, a, ...k) => { const n = document.createElement(t); for (const [c, v] of Object.entries(a || {})) if (v !== null && v !== undefined) c.startsWith('on') ? n.addEventListener(c.slice(2), v) : n.setAttribute(c, v); n.append(...k.flat().filter((x) => x !== null && x !== undefined)); return n; };
  const L = (fr, en) => (window.langue() === 'en' ? en : fr);
  const img = (f, alt) => h('img', { src: 'images/projets/' + f, alt });
  const demo = (d, dit) => { const c = h('canvas', { role: 'img', 'aria-label': dit }); c.dataset.demo = d; vivre(c); return c; };
  const duo = (a, b, alt) => h('div', { class: 'duo' }, h('div', { class: 'ordi' }, img(a, alt)), h('div', { class: 'tel' }, img(b, alt + L(', sur téléphone', ', on a phone'))));
  const terra = () => h('div', { class: 'terra' }, img('terra.webp', L('Écran de la chasse au trésor : le parc, son ballon jaune et une flèche vers les lys rouges', 'Treasure hunt screen: the park, its yellow balloon and an arrow to the red lilies')), h('img', { class: 'fleche', src: 'images/projets/fleche.svg', alt: '' }), h('p', null, h('b', null, L('Trouvez les lys rouges', 'Find the red lilies')), L('Ils poussent au bord du bassin', 'They grow by the pond')));

  const P = [
    { id: 'tower', signe: 'feu', nom: ['Tower Defense au poker', 'Poker tower defense'], ou: ['Projet d’équipe, licence 3, 2024', 'Team project, third year, 2024'],
      court: ['Un tower defense où les tours se construisent avec des mains de cartes.', 'A tower defense where towers are built from hands of cards.'],
      long: ['On pioche dix cartes, on en garde cinq et on les empile comme au solitaire. Chaque pile devient une tour ; une pile d’une seule enseigne donne un bonus de feu, de vent, de glace ou de poison. Les cartes de cette page viennent du jeu.', 'You draw ten cards, keep five and stack them like in solitaire. Each pile becomes a tower; a single-suit pile grants a fire, wind, ice or poison bonus. The cards on this page come from the game.'],
      fait: [['Moteur en C++ avec SFML, architecture objet', 'C++ engine with SFML, object-oriented'], ['Trajets, tirs et animations calculés à chaque image', 'Paths, shots and animations computed every frame'], ['Quinze manches, de plus en plus dures', 'Fifteen rounds, harder each time']],
      tech: 'C++, SFML', carte: () => demo('tower', ''), vue: () => demo('tower', L('Le jeu : des monstres suivent un chemin blanc, des tours leur tirent dessus', 'The game: monsters follow a white path while towers shoot at them')), note: ['Vraie capture du jeu, remise en mouvement ici.', 'Real game capture, set in motion here.'] },
    { id: 'foyer', signe: 'feu', nom: ['Le Foyer', 'Le Foyer'], ou: ['Projet personnel, en service', 'Personal project, live'],
      court: ['L’application privée de ma famille : agenda, repas, courses, chat.', 'My family’s private app: calendar, meals, shopping, chat.'],
      long: ['Faite pour trois personnes. L’accueil est une table où l’on pose et déplace ses widgets ; sur téléphone, tout tient sous le pouce.', 'Made for three people. The home screen is a table where you place and move your widgets; on a phone, everything sits under your thumb.'],
      fait: [['Application installable, notifications et APK Android', 'Installable app, notifications and Android APK'], ['Chat, photos et vocaux en temps réel', 'Real-time chat, photos and voice messages'], ['Chaque ligne protégée dans la base, code à six chiffres', 'Row-level security in the database, six-digit code']],
      tech: 'JavaScript, Supabase, PostgreSQL', carte: () => img('foyer-tel.webp', ''), vue: () => duo('foyer.webp', 'foyer-tel.webp', L('L’accueil du Foyer', 'Le Foyer home screen')), note: ['Captures de l’application, avec des prénoms fictifs.', 'App screenshots, with made-up names.'] },
    { id: 'snake', signe: 'poison', nom: ['Snake qui apprend', 'A snake that learns'], ou: ['Master 1, 2025', 'First-year Master’s, 2025'],
      court: ['Un serpent qui part de zéro et apprend tout seul à jouer.', 'A snake that starts from scratch and teaches itself to play.'],
      long: ['J’ai comparé trois familles d’apprentissage par renforcement, seul puis en duel, sur des plateaux avec et sans murs. L’entraînement se refait ici, dans votre navigateur : les premières parties sont mauvaises, c’est normal.', 'I compared three families of reinforcement learning, solo then head-to-head, on boards with and without walls. The training runs again here, in your browser: the first games are bad, that’s expected.'],
      fait: [['Q-learning tabulaire, approché puis profond', 'Tabular, approximate then deep Q-learning'], ['50 générations de 1 000 parties', '50 generations of 1,000 games'], ['Rapport de comparaison des scores', 'Report comparing the scores']],
      tech: 'Java, Deeplearning4j', carte: () => demo('snake', ''), vue: () => demo('snake', L('Un serpent apprend à attraper des pommes', 'A snake learns to catch apples')), note: ['Laissez-lui une minute : il devient bon.', 'Give it a minute: it gets good.'] },
    { id: 'f1', signe: 'vent', nom: ['Le week-end F1', 'The F1 weekend'], ou: ['Projet personnel, en service', 'Personal project, live'],
      court: ['La saison de Formule 1 : calendrier, classements, pronostics, jeux.', 'The Formula 1 season: calendar, standings, predictions, games.'],
      long: ['Le décor suit la saison et le site prend la couleur de l’écurie choisie. Entre deux courses : pronostics entre amis, cartes à collectionner et petits jeux.', 'The backdrop follows the season and the site takes on your team’s colour. Between races: predictions with friends, collectible cards and small games.'],
      fait: [['Classements mis à jour tout seuls, saisons depuis 1950', 'Self-updating standings, seasons back to 1950'], ['Connexion Google et messagerie', 'Google sign-in and messaging'], ['Graphismes et reflets en WebGL', 'WebGL graphics and reflections']],
      tech: 'JavaScript, WebGL, Vercel', lien: ['https://alumrof.fr', 'Voir alumrof.fr', 'Visit alumrof.fr'], carte: () => img('f1-tel.webp', ''), vue: () => duo('f1.webp', 'f1-tel.webp', L('Le calendrier du site F1, dessiné comme une route', 'The F1 site calendar, drawn as a road')), note: ['Captures du site en ligne.', 'Screenshots of the live site.'] },
    { id: 'terra', signe: 'glace', nom: ['Terra Botanica', 'Terra Botanica'], ou: ['Équipe de quatre, master 1', 'Team of four, first-year Master’s'],
      court: ['Une chasse au trésor en réalité augmentée pour le parc d’Angers.', 'An augmented-reality treasure hunt for the park in Angers.'],
      long: ['Réponse à un appel d’offres, de bout en bout : besoin reformulé, concurrents étudiés, visiteurs types, devis, planning, puis maquette. Le téléphone du visiteur suffit, le parc n’a rien à prêter.', 'An end-to-end answer to a call for tenders: needs reframed, competitors studied, personas, quote, schedule, then a mockup. Visitors only need their own phone.'],
      fait: [['Analyse du besoin et comparaison des solutions', 'Needs analysis and comparison of solutions'], ['Modélisation UML et parcours des visiteurs', 'UML modelling and visitor journeys'], ['Chiffrage, planning et maquette', 'Costing, schedule and mockup']],
      tech: 'UML, WordPress', carte: () => img('terra.webp', ''), vue: terra, note: ['Écran reconstitué d’après notre dossier.', 'Screen rebuilt from our report.'], photo: 'https://commons.wikimedia.org/wiki/File:Terra_vu_du_ciel_-_ballon_captif_Terra_Botanica.jpg' },
  ];

  const table = document.getElementById('table'), scene = document.getElementById('scene'), main = document.getElementById('main'), accroche = document.querySelector('.accroche');
  const t = (x) => L(x[0], x[1]);
  let cartes = [], jouee = null, ici = false;
  const aller = (id) => { ici = true; if (id) location.hash = id; else history.pushState(null, '', location.pathname); if (!id) jouer(); };

  function distribuer() {
    cartes = P.map((p, i) => {
      const c = h('a', { class: 'carte', href: '#' + p.id, onclick: (e) => { e.preventDefault(); aller(jouee === p.id ? '' : p.id); } },
        h('span', { class: 'recto' }, h('img', { class: 'px fond', src: `images/jeu/${p.id}.png`, alt: '' }), h('span', { class: 'art a-' + p.id }, p.carte()), h('img', { class: 'px signe', src: `images/jeu/${p.signe}.png`, alt: '' })),
        h('img', { class: 'px dos', src: 'images/jeu/dos.png', alt: '' }), h('span', { class: 'nom' }, t(p.nom)));
      c.style.setProperty('--r', i - 2); c.style.setProperty('--i', i); c.style.viewTransitionName = 'carte-' + p.id; return c;
    });
    main.replaceChildren(...cartes);
  }
  function poser() {
    const p = P.find((x) => x.id === jouee);
    table.classList.toggle('ouverte', !!p); document.body.className = p ? p.signe : 'feu'; accroche.hidden = !!p; scene.hidden = !p;
    cartes.forEach((c, i) => { P[i].id === jouee ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'); });
    if (!p) { scene.replaceChildren(); return; }
    scene.replaceChildren(h('figure', { class: 'vue v-' + p.id }, p.vue(), h('figcaption', null, t(p.note), p.photo ? h('a', { href: p.photo, target: '_blank', rel: 'noopener' }, 'Photo : Terra Botanica, CC BY-SA 4.0') : null)),
      h('div', { class: 'dit' }, h('h2', { tabindex: '-1' }, t(p.nom)), h('p', { class: 'gros' }, t(p.court)), h('p', null, t(p.long)), h('ul', null, p.fait.map((x) => h('li', null, t(x)))),
        h('p', { class: 'tech' }, p.tech + '. ' + t(p.ou) + '.'),
        h('div', { class: 'btns' }, p.lien ? h('a', { class: 'btn primary', href: p.lien[0], target: '_blank', rel: 'noopener' }, L(p.lien[1], p.lien[2])) : null, h('button', { class: 'btn', type: 'button', onclick: () => aller('') }, L('Reprendre la main', 'Back to my hand')))));
  }
  function jouer() {
    const id = P.some((p) => p.id === location.hash.slice(1)) ? location.hash.slice(1) : null; if (id === jouee) return;
    const avant = jouee, clic = ici; ici = false; jouee = id;
    const fini = () => { if (id) { if (clic || avant) { scrollTo({ top: 0, behavior: calme ? 'auto' : 'smooth' }); scene.querySelector('h2').focus({ preventScroll: true }); } } else { const c = cartes[P.findIndex((p) => p.id === avant)]; if (c) c.focus({ preventScroll: true }); } };
    if (document.startViewTransition && !calme && clic) document.startViewTransition(poser).updateCallbackDone.then(fini); else { poser(); fini(); }
  }
  distribuer(); if (!location.hash && !calme) { main.classList.add('donne'); setTimeout(() => main.classList.remove('donne'), 1700); }
  jouer();
  addEventListener('hashchange', jouer); addEventListener('popstate', jouer);
  addEventListener('langue', () => { distribuer(); poser(); });
})();

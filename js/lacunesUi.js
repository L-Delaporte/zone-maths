/**
 * Destructeur de lacunes : écrans (test, carte des acquis, réparation, contrôles espacés).
 * Chargé à la première ouverture, après js/data/lacunes*.js (carte) et js/lacunesEngine.js (règles).
 *
 * Règles de comptage :
 *  - le test, les questions guidées et les contrôles ne laissent aucune trace dans les chapitres ;
 *  - les questions faites seul comptent, justes ou fausses (MathsAdaptiveEngine.recordRepairAnswer).
 * Champ et clavier propres à l'outil : ceux de l'entraînement valideraient l'exercice du chapitre ouvert derrière.
 */
window.MathsLacunesUi = {
  // Repris par js/mixUi.js (séance mélangée), qui a sa propre fenêtre
  name: 'MathsLacunesUi',
  modalId: 'lacunes-modal',
  bodyId: 'lacunes-body',
  _run: 0,          // un écran demandé entre-temps annule l'affichage d'un chargement plus ancien
  _keyboard: false, // clavier mathématique ouvert, gardé d'une question à l'autre
  _recent: {},      // derniers titres posés, par compétence : évite deux fois de suite le même exercice
  _q: null,
  _level: null,

  // ------------------------------------------------------------------ Accès
  get L() { return window.MathsLacunes; },
  get app() { return window.MathsApp; },
  get body() { return document.getElementById(this.bodyId); },

  today() { return window.MathsBadges.dayKey(window.MathsSeason ? window.MathsSeason.now() : new Date()); },
  book() { return window.MathsStorage.getLacunes(); },
  update(fn) { return window.MathsStorage.updateLacunes(fn); },
  levelLabel(level) { return this.app.LEVEL_SHORT_LABELS[level] || level; },
  SCOPES: { tout: 'Bilan complet', college: 'Bilan du collège', lycee: 'Bilan du lycée', superieur: 'Bilan de la licence' },
  CYCLES: { college: 'Collège', lycee: 'Lycée', superieur: 'Supérieur' },
  /** Domaine, ou bilan de plusieurs domaines. */
  domain(id) { return window.MATHS_LACUNES.domains[id] || { label: this.SCOPES[id] || this.SCOPES.tout, icon: '🧭' }; },
  html(text) { return window.MathsRenderer.markdownToHtml(text); },
  esc(text) { return this.app.escapeHtml(text); },
  /** Libellé d'une compétence, avec les espaces insécables françaises. */
  label(id) { return this.app.frPunctuation(this.esc(this.L.skill(id).label)); },

  btn(text, action, args = [], cls = 'btn-primary') {
    return `<button type="button" class="${cls}" data-click="${this.name}.${action}" data-args="${this.esc(JSON.stringify(args))}">${text}</button>`;
  },

  // ------------------------------------------------------------------ Ouverture, fermeture, affichage
  open() {
    const book = this.book();
    const current = this.app.currentLevel;
    this._level = [book.level, current].find((l) => this.L.classes().includes(l)) || null;
    document.getElementById(this.modalId).style.display = 'flex';
    this.home();
  },

  close() {
    this._run++;
    this._q = null;
    document.getElementById(this.modalId).style.display = 'none';
    this.body.innerHTML = ''; // les deux fenêtres partagent les identifiants de l'écran de question
    const app = this.app;
    const engine = window.MathsAdaptiveEngine;
    // Le chapitre ouvert derrière a reçu des réponses : sa question en cours repart de zéro
    const reopened = this._touched && engine.state.chapterId && this._touched.has(engine.state.chapterId);
    if (reopened) engine.startChapterSession(engine.state.chapterId);
    this._touched = null;
    app.updateHeaderProfile();
    if (app.isHomeView) app.renderHomeView();
    else if (reopened) app.renderTrainingView();
    else if (engine.state.chapterId) {
      app.updateChapterMasteryUI(app.currentChapterId);
      app.renderTierButtons();
      app.renderTierProgressPanel();
    }
  },

  /** Remplace l'écran ; le focus va sur son titre (ou sur le champ de réponse, voir ask). */
  show(content, { focus = true } = {}) {
    this._run++;
    this._q = null;
    this.body.innerHTML = content;
    window.MathsRenderer.renderElement(this.body);
    this.body.scrollTop = 0;
    const title = this.body.querySelector('.lac-title');
    if (focus && title) {
      title.setAttribute('tabindex', '-1');
      title.focus({ preventScroll: true });
    }
  },

  /** Charge des chapitres puis exécute fn, sauf si l'élève a changé d'écran ; échec : un bouton pour réessayer. */
  load(chapters, parts, fn) {
    const run = ++this._run;
    const still = (next) => () => { if (run === this._run) next(); };
    this.app.whenChaptersReady(chapters, parts, still(fn), still(() => {
      this.show(`<h3 class="lac-title">Les exercices n'ont pas pu être chargés</h3>
        <p class="lac-text">Vérifie ta connexion. Tout ce que tu as fait est enregistré.</p>
        <div class="lac-actions"><button type="button" class="btn-primary" id="lac-retry">Réessayer</button>${this.btn('Retour', 'home', [], 'btn-secondary')}</div>`);
      document.getElementById('lac-retry').addEventListener('click', () => this.load(chapters, parts, fn));
    }));
  },

  preload(chapters, parts) {
    const loader = window.MathsDataLoader;
    if (loader && chapters.length && !loader.isThrifty()) loader.ensureChapters(chapters, parts).catch(() => { /* nouvelle tentative à l'affichage */ });
  },

  // ------------------------------------------------------------------ Accueil de l'outil
  home() {
    const { L } = this;
    const book = this.book();
    const level = this._level;
    const due = L.dueSkills(book, this.today());
    const test = book.test && this._isKnownTest(book.test) && L.nextSkill(book.test) ? book.test : null;
    const repairs = Object.keys(book.skills).filter((id) => L.skill(id) && book.skills[id].rep);
    const next = (icon, title, sub, button) => `<div class="lac-next"><span class="lac-next-icon" aria-hidden="true">${icon}</span>
      <div class="lac-next-text"><strong>${title}</strong><span>${sub}</span></div>${button}</div>`;

    const resume = [
      due.length ? next('🔁', due.length > 1 ? `${due.length} réparations à vérifier` : 'Une réparation à vérifier',
        'Deux questions par compétence, pour voir si c\'est retenu.', this.btn('Vérifier', 'startChecks')) : '',
      test ? next('⏸️', `Test en pause : ${this.domain(test.scope).label}`,
        `${this.levelLabel(test.level)} · question ${test.answers.length + 1}`, this.btn('Reprendre', 'resumeTest', [], due.length ? 'btn-secondary' : 'btn-primary')) : '',
      ...repairs.slice(0, 1).map((id) => next('🛠️', 'Réparation en cours', this.label(id), this.btn('Continuer', 'repair', [id], due.length || test ? 'btn-secondary' : 'btn-primary')))
    ].join('');

    const pills = Object.keys(L.CLASSES).map((c) => `<div class="lac-pills" role="group" aria-label="${this.CYCLES[c]}">
      <span class="lac-pills-lbl" aria-hidden="true">${this.CYCLES[c]}</span><div class="lac-pills-row">${L.CLASSES[c].map((l) => `<button type="button" class="lac-pill" aria-pressed="${l === level}"
      data-click="MathsLacunesUi.setLevel" data-args='["${l}"]'>${this.levelLabel(l)}</button>`).join('')}</div></div>`).join('');

    this.show(`
      <div class="lac-hero"><span class="lac-scene" aria-hidden="true"></span><h3 class="lac-title">Trouve ce qui te manque des années précédentes, et répare-le</h3></div>
      ${resume}
      ${level ? `<details class="lac-cycle lac-class"><summary>Ma classe : ${this.levelLabel(level)} <small>Changer</small></summary>${pills}</details>`
        : `<fieldset class="lac-field"><legend>Ma classe ou ma formation</legend>${pills}</fieldset>`}
      ${this._homeChoices(book, level)}`);
  },

  _homeChoices(book, level) {
    const { L } = this;
    if (!level) return '<p class="lac-text">Choisis ta classe ou ta formation pour commencer.</p>';
    if (level === '6eme') {
      return `<p class="lac-text">En 6e, tu commences tout juste le collège : il n'y a pas encore d'année à rattraper ici. Les chapitres de 6e repartent des bases, palier par palier.</p>
        <div class="lac-actions">${this.btn('Ouvrir les chapitres de 6e', 'goToSixth')}</div>`;
    }
    const st = L.profile(book, level);
    const card = (d) => {
      const states = L.pastSkills(level).filter((s) => s.domain === d).map((s) => st[s.id].state);
      const count = (...k) => states.filter((x) => k.includes(x)).length;
      const gaps = count('lacune', 'fragile');
      const known = states.length - count('inconnu', 'bloque');
      const sub = !known ? `${states.length} compétences`
        : L.isDomainDone(book, level, d) ? 'Tout est acquis ✓'
          : [`${count('acquis', 'reparee', 'detruite')} sur ${states.length} acquises`, gaps ? `${gaps} à réparer` : ''].filter(Boolean).join(' · ');
      return `<button type="button" class="lac-domain" data-click="MathsLacunesUi.openScope" data-args='["${d}"]'>
        <span aria-hidden="true">${this.domain(d).icon}</span><span><strong>${this.domain(d).label}</strong><small>${sub}</small></span></button>`;
    };
    const cycles = L.cyclesFor(level);
    const wide = cycles.length > 1; // à partir de la 1re : un bilan par cycle, le plus récent déplié
    const bilan = (c) => this.btn(`🧭 ${this.SCOPES[wide ? c : 'tout']} (${L.MAX_ALL} questions au plus)`, 'startTest', [wide ? c : 'tout'], 'btn-secondary');
    const block = (c) => {
      const own = L.domainsFor(level).filter((d) => window.MATHS_LACUNES.domains[d].cycle === c);
      return `<div class="lac-domains">${own.map(card).join('')}</div>${wide ? `<div class="lac-actions">${bilan(c)}</div>` : ''}`;
    };
    const groups = cycles.map((c, i) => (!wide ? block(c) : `<details class="lac-cycle" ${i ? '' : 'open'}>
      <summary>${this.CYCLES[c]}</summary>${block(c)}</details>`)).join('');
    const seen = Object.values(st).some((x) => x.rec);
    return `
      <p class="lac-text">Choisis un domaine, ou fais un bilan. Ni note, ni chronomètre, et rien ne compte dans tes chapitres. Réponds sans aide ; si tu ne sais pas, dis-le : c'est plus utile que de deviner.</p>
      <p class="lac-text">✏️ Prends une feuille et un crayon pour poser tes calculs. Chaque question indique si la calculatrice est permise.</p>
      ${groups}
      <div class="lac-actions">
        ${wide ? '' : bilan(cycles[0])}
        ${seen ? this.btn('Voir tous mes acquis', 'map', ['tout'], 'btn-secondary') : ''}
        ${this._reviewBtn(book)}
      </div>`;
  },

  setLevel(level) {
    this._level = level;
    this.update((b) => { b.level = level; });
    this.home();
    const chosen = this.body.querySelector('.lac-class > summary');
    if (chosen) chosen.focus({ preventScroll: true });
  },

  goToSixth() {
    this.close();
    this.app.whenLevelReady('6eme', () => this.app.switchLevel('6eme'));
  },

  /** Domaine choisi : premier test, ou carte des acquis s'il a déjà été testé. */
  openScope(scope) {
    const st = this.L.profile(this.book(), this._level);
    const tested = this.L.pastSkills(this._level).some((s) => s.domain === scope && st[s.id].rec);
    if (tested) this.map(scope);
    else this.startTest(scope);
  },

  // ------------------------------------------------------------------ Test
  /** Un test enregistré par une autre version du site peut viser un domaine ou une classe disparus. */
  _isKnownTest(test) {
    return this.L.rank(test.level) > 0 && (this.L.isWide(test.scope) || !!window.MATHS_LACUNES.domains[test.scope]);
  },

  startTest(scope, complete = false) {
    const level = this._level;
    const { L } = this;
    const book = this.update((b) => {
      // Le test en pause qu'on remplace laisse ce qu'il a déjà établi
      if (b.test && this._isKnownTest(b.test) && L.nextSkill(b.test)) L.merge(b, b.test, this.today());
      b.level = level;
      b.test = L.newTest(b, level, scope, complete);
    });
    const ids = L.targets(book.test);
    if (window.MathsDataLoader) window.MathsDataLoader.prepareChapters([...new Set(ids.flatMap((id) => L.chaptersOf(id)))], ['exercices']);
    this.askTest();
  },

  resumeTest() {
    this._level = this.book().test.level;
    this.askTest();
  },

  continueTest() {
    this.update((b) => { b.test.more = true; delete b.test.done; });
    this.askTest();
  },

  askTest() {
    const { L } = this;
    const { test } = this.book();
    const id = L.nextSkill(test);
    if (!id) return this.endTest();
    this.load(L.chaptersOf(id), ['exercices'], () => {
      const n = test.answers.length + 1;
      this.ask(id, {
        head: `${this.domain(test.scope).label} · question ${n}`,
        note: `${L.limit(test)} questions au plus`,
        bar: (n - 1) / L.limit(test),
        asked: test,
        feedback: false,
        pause: true,
        onAnswer: (r, q, value) => {
          this.update((b) => { b.test.answers.push(L.record(id, r, q, value)); });
          this.askTest();
        }
      });
      this.preload([...new Set(L.nextSkills(test, id).flatMap((x) => L.chaptersOf(x)))], ['exercices']);
    });
    return null;
  },

  endTest() {
    const { test } = this.update((b) => { 
      this.L.merge(b, b.test, this.today());
      b.test.done = true;
      b.review = this.L.reviewOf(b.test);
      if (!b.review) delete b.review;
    });
    if (window.MathsAudio) window.MathsAudio.playCorrect();
    this._level = test.level;
    this.map(test.scope, true);
    window.MathsBadges.check();
  },

  // ------------------------------------------------------------------ Questions ratées du dernier test
  _reviewBtn(book) {
    const n = book.review ? book.review.items.length : 0;
    return n ? this.btn(n > 1 ? `Revoir mes ${n} questions ratées` : 'Revoir ma question ratée', 'review', [], 'btn-secondary') : '';
  },

  review() {
    const { L } = this;
    const { review, test } = this.book();
    if (!review) return this.home();
    const back = test && test.done ? ['map', [test.scope, true]] : ['home', []];
    const items = review.items.filter((a) => L.skill(a.s));
    this.load([...new Set(items.flatMap((a) => L.chaptersOf(a.s)))], ['exercices'], () => {
      const cards = items.map((a) => [a, L.replay(a)]).filter(([, q]) => q).map(([a, q], i) => `
        <section class="lac-review" aria-labelledby="lac-review-${i}">
          <h4 id="lac-review-${i}">${this.label(a.s)} <small>${this.levelLabel(L.skill(a.s).level)}</small></h4>
          <div class="exo-body lac-statement">${this.html(q.statement)}</div>
          <p class="lac-text">${a.r === 'idk' ? 'Tu as répondu « Je ne sais pas ».' : `Ta réponse : <strong>${this.esc(a.v || '')}</strong>`}</p>
          <details><summary>Voir la correction</summary>
            <div class="feedback-solution-body">${this.html(window.MathsAdaptiveEngine.formatSolutionWithInitialExpr(q.statement, q.solution))}</div></details>
        </section>`);
      this.show(`<p class="lac-kicker">${this.domain(review.scope).label} · ${this.levelLabel(review.level)}</p>
        <h3 class="lac-title">Mes questions ratées</h3>
        <p class="lac-text">${cards.length ? 'Refais chaque question sur ta feuille avant d\'ouvrir la correction. Une erreur isolée n\'est pas forcément une lacune.'
          : 'Les exercices du site ont changé depuis ce test : ces questions ne peuvent plus être affichées.'}</p>
        ${cards.join('')}
        <div class="lac-actions">${this.btn('Retour', back[0], back[1], 'btn-secondary')}</div>`);
    });
    return null;
  },

  // ------------------------------------------------------------------ Carte des acquis
  STATES: {
    acquis: ['✅', 'acquis'], detruite: ['💥', 'lacune détruite'], reparee: ['🛠️', 'réparée, à vérifier'],
    fragile: ['🌱', 'fragile'], lacune: ['🧱', 'lacune'], bloque: ['🔒', 'après une réparation'], inconnu: ['⚪', 'pas encore testé']
  },

  _items(ids, st) {
    return `<ul class="lac-list">${ids.map((id) => {
      const { state, deduced, rec } = st[id];
      const [icon, text] = this.STATES[state];
      const extra = deduced ? 'acquis, déduit de tes réponses' : state === 'reparee' ? `à vérifier ${this.when(rec.due)}` : text;
      return `<li class="is-${state}"><span aria-hidden="true">${icon}</span><span>${this.label(id)}<small>${this.levelLabel(this.L.skill(id).level)} · ${extra}</small></span></li>`;
    }).join('')}</ul>`;
  },

  /** « aujourd'hui », « demain » ou « dans 3 jours ». */
  when(day) {
    const gap = Math.round((Date.parse(day) - Date.parse(this.today())) / 864e5);
    return gap <= 0 ? 'aujourd\'hui' : gap === 1 ? 'demain' : `dans ${gap} jours`;
  },

  /** Compétences d'un choix (domaine, cycle ou tout), triées par état : pour la carte et pour le bilan imprimé. */
  _results(book, level, scope) {
    const { L } = this;
    const st = L.profile(book, level);
    const inScope = (id) => L.inScope(L.skill(id).domain, scope);
    const ids = Object.keys(st).filter(inScope);
    const pick = (...states) => ids.filter((id) => states.includes(st[id].state));
    // Une lacune trouvée en descendant dans les prérequis peut venir d'un autre domaine : elle passe quand même avant
    const todo = L.orderOf(st).filter((id) => inScope(id) || (pick('lacune', 'fragile', 'bloque').some((x) => L._index().before[x].includes(id))));
    return { st, ids, pick, todo };
  },

  map(scope = 'tout', fresh = false) {
    const { L } = this;
    const book = this.book();
    const level = this._level;
    const { st, ids, pick, todo } = this._results(book, level, scope);
    const good = pick('acquis', 'detruite', 'reparee');
    const open = pick('inconnu');
    const blocked = pick('bloque');
    const first = todo[0];
    const canContinue = fresh && book.test && L.canContinue(book.test);
    // Un test ne voit pas tout : dire ce qui est vérifié, et proposer la suite en nommant le domaine
    const rest = open.length && !canContinue && good.length + todo.length ? this._restScope(scope, open) : null;
    const left = rest ? open.filter((id) => L.skill(id).domain === rest).length : 0;
    const plural = (n, one, many) => (n > 1 ? `${n} ${many}` : `${n} ${one}`);

    const title = !good.length && todo.length ? 'On sait maintenant par où commencer'
      : !todo.length && good.length && !open.length ? 'Tout est acquis, bravo !'
        : good.length ? `${plural(good.length, 'compétence acquise', 'compétences acquises')}` : 'Mes acquis';

    this.show(`
      <p class="lac-kicker">${this.domain(scope).label} · ${this.levelLabel(level)} · ${ids.length - open.length - blocked.length} sur ${plural(ids.length, 'compétence vérifiée', 'compétences vérifiées')}</p>
      <h3 class="lac-title">${title}</h3>
      ${first ? `<section class="lac-first">
        <p class="lac-first-lbl">${st[first].state === 'fragile' ? 'À consolider en premier' : 'À réparer en premier'}</p>
        <p class="lac-first-name">${this.label(first)}</p>
        <p class="lac-first-sub">${this.domain(L.skill(first).domain).label} · vu en ${this.levelLabel(L.skill(first).level)}${this._unlocks(first, st)}</p>
        ${this.btn('Réparer maintenant', 'repair', [first])}
      </section>` : ''}
      ${canContinue ? `<p class="lac-text">Il reste des compétences à vérifier dans ce domaine.</p>
        <div class="lac-actions">${this.btn(`Continuer (${L.MAX_MORE - L.MAX_DOMAIN} questions au plus)`, 'continueTest', [], first ? 'btn-secondary' : 'btn-primary')}</div>` : ''}
      ${rest ? `<p class="lac-text">${L.isWide(scope) ? 'Le bilan va à l\'essentiel. Pour en savoir plus, complète un domaine à la fois.' : 'Il reste des compétences à vérifier dans ce domaine.'}</p>
        <div class="lac-actions">${this.btn(`${L.isWide(scope) ? `Compléter : ${this.domain(rest).label}` : 'Tester ce qui reste'} (${plural(left, 'compétence', 'compétences')})`, 'startTest', [rest, true], first ? 'btn-secondary' : 'btn-primary')}</div>` : ''}
      ${good.length ? `<h4 class="lac-sub">Ce que tu sais faire</h4>${this._items(good, st)}` : ''}
      ${todo.length > 1 ? `<h4 class="lac-sub">Ensuite</h4>${this._items(todo.slice(1), st)}` : ''}
      ${blocked.length ? `<h4 class="lac-sub">Après les réparations</h4>${this._items(blocked, st)}` : ''}
      ${open.length > 12 ? `<details class="lac-cycle"><summary>Pas encore testé : ${open.length} compétences</summary>${this._items(open, st)}</details>`
        : open.length ? `<h4 class="lac-sub">Pas encore testé</h4>${this._items(open, st)}` : ''}
      <div class="lac-actions">
        ${!fresh && !L.isWide(scope) ? this.btn('Refaire le test depuis le début', 'startTest', [scope], 'btn-secondary') : ''}
        ${fresh ? this._reviewBtn(book) : ''}
        ${good.length + todo.length ? this.btn('🖨️ Imprimer ce bilan', 'printReport', [scope], 'btn-secondary') : ''}
        ${this.btn('Retour', 'home', [], 'btn-secondary')}
      </div>`);
  },

  // ------------------------------------------------------------------ Bilan imprimé
  /** « 22 décembre 2026 » à partir de AAAA-MM-JJ. */
  longDate(day) {
    return new Date(`${day}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ');
  },

  /** Feuille à garder ou à montrer : tableau par domaine, réparations dans l'ordre, contrôles à venir, acquis. */
  reportHtml(scope) {
    const { L } = this;
    const level = this._level;
    const { st, ids, pick, todo } = this._results(this.book(), level, scope);
    const has = (list, id) => list.includes(st[id].state);
    const year = (id) => this.levelLabel(L.skill(id).level);
    const domains = Object.keys(window.MATHS_LACUNES.domains).filter((d) => ids.some((id) => L.skill(id).domain === d));
    const COLUMNS = [['Acquises', ['acquis', 'detruite']], ['Réparées, à vérifier', ['reparee']], ['À réparer', ['lacune', 'fragile']], ['Pas encore testées', ['inconnu', 'bloque']]];
    const row = (name, list) => `<tr><th scope="row">${name}</th>${COLUMNS.map(([, states]) => `<td>${list.filter((id) => has(states, id)).length || '–'}</td>`).join('')}<td>${list.length}</td></tr>`;
    const chapter = (id) => {
      const c = (window.MATHS_CHAPTERS || []).find((x) => x.id === L.chaptersOf(id)[0]);
      return c ? ` · chapitre «&nbsp;${this.app.frPunctuation(this.esc(c.shortTitle || c.title))}&nbsp;»${c.level === L.skill(id).level ? '' : ` (${this.levelLabel(c.level)})`}` : '';
    };
    const section = (title, content) => (content ? `<section><h2>${title}</h2>${content}</section>` : '');
    const repaired = pick('reparee').sort((a, b) => (st[a].rec.due < st[b].rec.due ? -1 : 1));
    const good = pick('acquis', 'detruite');
    return `
      <header>
        <p>L'Établi des Maths · Destructeur de lacunes</p>
        <h1>Bilan de mes acquis · ${scope === 'tout' ? 'Tous les domaines' : this.CYCLES[scope] || this.domain(scope).label}</h1>
        <p class="lac-print-who"><span>Nom : ……………………………………</span><span>Prénom : ………………………………</span><span>Classe : ……………</span></p>
        <p>Bilan du ${this.longDate(this.today())}, sur les années précédentes. Classe ou formation choisie&nbsp;: ${this.levelLabel(level)}.<br>Compétences vérifiées&nbsp;: ${ids.length - pick('inconnu', 'bloque').length} sur ${ids.length}.</p>
      </header>
      <table><thead><tr><th scope="col">Domaine</th>${COLUMNS.map(([name]) => `<th scope="col">${name}</th>`).join('')}<th scope="col">Total</th></tr></thead>
        <tbody>${domains.map((d) => row(this.domain(d).label, ids.filter((id) => L.skill(id).domain === d))).join('')}</tbody>
        ${domains.length > 1 ? `<tfoot>${row('Ensemble', ids)}</tfoot>` : ''}</table>
      ${section('À réparer, dans cet ordre', todo.length ? `<ol>${todo.map((id) => `<li><strong>${this.label(id)}</strong><small>${year(id)} · ${this.STATES[st[id].state][1]}${chapter(id)}</small></li>`).join('')}</ol>` : '')}
      ${section('Réparées, à vérifier', repaired.length ? `<ul>${repaired.map((id) => `<li>${this.label(id)} <small>${year(id)} · à partir du ${this.longDate(st[id].rec.due)}</small></li>`).join('')}</ul>` : '')}
      ${section('Ce que je sais faire', domains.map((d) => {
    const own = good.filter((id) => L.skill(id).domain === d);
    return own.length ? `${domains.length > 1 ? `<h3>${this.domain(d).label}</h3>` : ''}<ul class="lac-print-cols">${own.map((id) => `<li>${this.label(id)} <small>${year(id)}${st[id].deduced ? ' *' : st[id].state === 'detruite' ? ' · lacune détruite' : ''}</small></li>`).join('')}</ul>` : '';
  }).join(''))}
      <footer>
        <p><strong>Lire ce bilan.</strong> Ce n'est pas une note. Une lacune est notée après deux erreurs, ou quand l'élève répond «&nbsp;Je ne sais pas&nbsp;». «&nbsp;Fragile&nbsp;»&nbsp;: à consolider.${good.some((id) => st[id].deduced) ? ' * Déduit&nbsp;: l\'élève a réussi une question plus difficile qui utilise cette compétence.' : ''}</p>
        <p>Pour continuer&nbsp;: etabli-des-maths.fr/?mode=lacunes</p>
      </footer>`;
  },

  /** La feuille est posée hors de la fenêtre, le temps de l'impression ; le titre de la page nomme le PDF. */
  printReport(scope = 'tout') {
    const sheet = document.createElement('article');
    sheet.id = 'lac-print';
    sheet.innerHTML = this.reportHtml(scope);
    window.MathsRenderer.renderElement(sheet);
    const old = document.getElementById('lac-print');
    if (old) old.remove();
    document.body.appendChild(sheet);
    const { title } = document;
    document.title = `Bilan des acquis du ${this.longDate(this.today())}`;
    document.body.classList.add('lacunes-printing');
    window.addEventListener('afterprint', () => {
      sheet.remove();
      document.body.classList.remove('lacunes-printing');
      document.title = title;
    }, { once: true });
    window.print();
  },

  /** « Compléter » après un bilan : un domaine à la fois, en commençant par le plus incomplet ; une option en dernier. */
  _restScope(scope, open) {
    if (!this.L.isWide(scope)) return scope;
    const count = {};
    const isOption = (d) => Number(!!window.MATHS_LACUNES.domains[d].only);
    open.forEach((id) => { const d = this.L.skill(id).domain; count[d] = (count[d] || 0) + 1; });
    return Object.keys(count).sort((a, b) => isOption(a) - isOption(b) || count[b] - count[a])[0];
  },

  _unlocks(id, st) {
    const n = this.L._index().after[id].filter((a) => st[a]).length;
    return n ? ` · utile pour ${n} autre${n > 1 ? 's' : ''} compétence${n > 1 ? 's' : ''}` : '';
  },

  // ------------------------------------------------------------------ Réparation
  repair(id) {
    const { L } = this;
    const skill = L.skill(id);
    const rep = this.update((b) => {
      // Un test terminé n'a plus rien à ajouter ; un test en pause reste à reprendre
      if (b.test && (!this._isKnownTest(b.test) || !L.nextSkill(b.test))) delete b.test;
      L.openRepair(b, id, this.today());
    }).skills[id].rep;
    this._guidedKo = 0;
    const chapters = L.chaptersOf(id);
    const start = () => (rep.step === 'guide' ? this.guided(id) : rep.step === 'seul' ? this.solo(id) : this.reminder(id));
    this.preload(chapters, ['exercices']);
    if (skill.method) this.load([skill.method[0]], ['contenu'], start);
    else start();
  },

  _step(id, step) {
    this.update((b) => { if (b.skills[id] && b.skills[id].rep) b.skills[id].rep.step = step; });
  },

  /** Rappel : méthode du cours, ou rappel écrit dans la carte. */
  _lesson(id) {
    const skill = this.L.skill(id);
    if (skill.reminder) return skill.reminder;
    const [chapter, start] = skill.method;
    const course = (window.MATHS_COURSES || {})[chapter] || {};
    const found = (course.methods || []).find((m) => m.title.replace(/^Méthode : /, '').startsWith(start));
    if (!found) console.error(`[Lacunes] méthode introuvable : ${chapter}, « ${start} »`);
    return found || { example: skill.label, steps: [] };
  },

  _lessonHtml(id) {
    const m = this._lesson(id);
    return `<div class="method-example"><strong>Exemple :</strong> ${this.html(m.example)}</div>
      ${window.MathsRenderer.stepsHtml(m.steps)}`;
  },

  _repairHead(id, n, name) {
    return `<p class="lac-kicker">Réparation · étape ${n} sur 3 : ${name}</p>`;
  },

  reminder(id) {
    this._step(id, 'rappel');
    this.show(`${this._repairHead(id, 1, 'l\'exemple')}
      <h3 class="lac-title">${this.label(id)}</h3>
      <div class="lac-lesson">${this._lessonHtml(id)}</div>
      <div class="lac-actions">${this.btn('J\'ai compris, à moi avec de l\'aide', 'guided', [id])}${this.btn('Retour', 'home', [], 'btn-secondary')}</div>`);
  },

  guided(id) {
    this._step(id, 'guide');
    this.load(this.L.chaptersOf(id), ['exercices'], () => this.ask(id, {
      head: this.label(id),
      kicker: this._repairHead(id, 2, 'avec de l\'aide'),
      help: true,
      onAnswer: (r) => {
        if (r === 'ok') {
          this._step(id, 'seul');
          return { text: 'L\'aide n\'a plus l\'air utile : à toi de jouer, seul.', next: ['Continuer seul', () => this.solo(id)] };
        }
        this._guidedKo++;
        if (this._guidedKo >= 2) return { next: ['Continuer', () => this.stuck(id)] };
        return { text: 'Compare avec ta réponse, puis essaie une autre question avec l\'aide.', next: ['Une autre question', () => this.guided(id)] };
      }
    }));
  },

  solo(id) {
    const { rep } = this.book().skills[id] || {};
    if (!rep) return this.map();
    const dots = Array.from({ length: this.L.WINDOW }, (_, i) => rep.last[i])
      .map((v) => `<span class="lac-dot ${v === 1 ? 'is-ok' : v === 0 ? 'is-ko' : ''}"></span>`).join('');
    const ok = rep.last.filter(Boolean).length;
    this.load(this.L.chaptersOf(id), ['exercices'], () => this.ask(id, {
      head: this.label(id),
      kicker: this._repairHead(id, 3, 'seul'),
      note: `<span class="lac-dots" role="img" aria-label="${ok} réussite${ok > 1 ? 's' : ''} sur les ${rep.last.length} dernières questions">${dots}</span> Objectif : ${this.L.NEEDED} réussites sur les ${this.L.WINDOW} dernières questions`,
      onAnswer: (r, q) => this._soloDone(id, r, q)
    }));
    return null;
  },

  _soloDone(id, r, q) {
    const gain = window.MathsAdaptiveEngine.recordRepairAnswer(q, r === 'ok');
    (this._touched = this._touched || new Set()).add(q.chapterId);
    let result;
    this.update((b) => {
      result = this.L.soloAnswer(b, id, r === 'ok', this.today());
      if (result === 'reparee') this._forget(b, id);
    });
    this.app.updateHeaderProfile();
    const chapter = (window.MATHS_CHAPTERS || []).find((c) => c.id === q.chapterId);
    const text = gain.newlyValidatedTiers.length
      ? `🚀 Au passage, tu valides le palier ${Math.max(...gain.newlyValidatedTiers)} du chapitre « ${this.esc(chapter ? chapter.shortTitle || chapter.title : q.chapterId)} ».` : '';
    const next = result === 'reparee' ? ['Voir le résultat', () => this.repaired(id)]
      : result === 'bloquee' ? ['Continuer', () => this.stuck(id)] : ['Question suivante', () => this.solo(id)];
    return { text, xp: gain.xpEarned, next };
  },

  /** Compétence réparée ou recalée au contrôle : un test en pause ne doit pas remettre l'ancien résultat. */
  _forget(book, id) {
    if (!book.test) return;
    book.test.answers = book.test.answers.filter((a) => a.s !== id);
    if (!book.test.skip.includes(id)) book.test.skip.push(id);
  },

  /** Deux échecs de suite : retour au prérequis s'il n'est pas sûr, sinon à l'exemple. */
  stuck(id) {
    this._step(id, 'rappel');
    this._guidedKo = 0;
    const before = this.L.shakyPrerequisite(this.book(), id);
    this.show(`<p class="lac-kicker">Réparation</p>
      <h3 class="lac-title">On reprend plus tranquillement</h3>
      ${before ? `<p class="lac-text">« ${this.label(id)} » s'appuie sur une compétence de ${this.levelLabel(this.L.skill(before).level)} : <strong>${this.label(before)}</strong>. Commence par elle, le reste sera plus facile.</p>`
        : '<p class="lac-text">Relis l\'exemple étape par étape, en le refaisant sur une feuille, puis réessaie.</p>'}
      <div class="lac-actions">
        ${before ? this.btn('Réparer d\'abord cette compétence', 'repair', [before]) : ''}
        ${this.btn('Revoir l\'exemple', 'repair', [id], before ? 'btn-secondary' : 'btn-primary')}
        ${this.btn('M\'arrêter là pour aujourd\'hui', 'close', [], 'btn-secondary')}
      </div>`);
  },

  repaired(id) {
    const { L } = this;
    const st = L.profile(this.book(), this._level || '2nde');
    const { domain } = L.skill(id);
    const next = L.orderOf(st)[0];
    const opened = L._index().after[id].filter((a) => st[a] && st[a].state === 'inconnu' && L.skill(a).domain === domain);
    if (window.MathsConfetti) window.MathsConfetti.launch(1800);
    if (window.MathsAudio) window.MathsAudio.playCorrect();
    this.show(`<p class="lac-kicker">Réparation terminée</p>
      <h3 class="lac-title">🎉 ${this.label(id)} : c'est réparé !</h3>
      <p class="lac-text">Réussir aujourd'hui, c'est bien ; s'en souvenir, c'est mieux. On vérifiera <strong>${this.when(L.addDays(this.today(), L.DELAYS[0]))}</strong>, puis deux autres fois dans le mois. Après la troisième, la lacune sera détruite.</p>
      <div class="lac-actions">
        ${next ? this.btn(`Réparer la suivante : ${this.label(next)}`, 'repair', [next]) : ''}
        ${opened.length ? this.btn('Tester la suite de ce domaine', 'startTest', [domain, true], next ? 'btn-secondary' : 'btn-primary') : ''}
        ${this.btn('Voir mes acquis', 'map', ['tout'], 'btn-secondary')}
      </div>`);
    window.MathsBadges.check();
  },

  // ------------------------------------------------------------------ Contrôles espacés
  startChecks() {
    this._checks = [];
    this.askCheck(null);
  },

  askCheck(last) {
    const { L } = this;
    const book = this.book();
    const id = L.nextCheck(book, this.today(), last);
    if (!id) return this.endChecks();
    const left = L.dueSkills(book, this.today()).length;
    this.load(L.chaptersOf(id), ['exercices'], () => {
      this.ask(id, {
        head: 'Est-ce que c\'est retenu ?',
        note: left > 1 ? `Encore ${left} compétences à vérifier` : 'Dernière compétence à vérifier',
        onAnswer: (r) => {
          let result;
          this.update((b) => {
            result = L.checkAnswer(b, id, r, this.today(), this._level || '2nde');
            if (result !== 'encore') this._forget(b, id);
          });
          if (result !== 'encore') this._checks.push([id, result]);
          return { next: ['Continuer', () => this.askCheck(id)] };
        }
      });
      this.preload([...new Set(L.dueSkills(book, this.today()).slice(0, 4).flatMap((x) => L.chaptersOf(x)))], ['exercices']);
    });
    return null;
  },

  endChecks() {
    const { L } = this;
    const book = this.book();
    const of = (k) => this._checks.filter(([, r]) => r === k).map(([id]) => id);
    const won = of('detruite');
    const kept = of('valide');
    const weak = of('fragile');
    const item = (icon, id, small) => `<li><span aria-hidden="true">${icon}</span><span>${this.label(id)}<small>${small}</small></span></li>`;
    if (won.length && window.MathsConfetti) window.MathsConfetti.launch(2500);
    this.show(`<p class="lac-kicker">Vérification terminée</p>
      <h3 class="lac-title">${won.length ? `💥 ${won.length > 1 ? `${won.length} lacunes détruites` : 'Lacune détruite'} !` : kept.length ? 'C\'est retenu, continue !' : 'Merci d\'avoir vérifié'}</h3>
      <ul class="lac-list">
        ${won.map((id) => item('💥', id, 'Retenu un mois après : cette lacune n\'existe plus')).join('')}
        ${kept.map((id) => item('✅', id, `Prochaine vérification ${this.when(book.skills[id].due)}`)).join('')}
        ${weak.map((id) => item('🌱', id, 'Encore fragile : une courte réparation, et ça revient')).join('')}
      </ul>
      <div class="lac-actions">
        ${weak.length ? this.btn('Réparer maintenant', 'repair', [weak[0]]) : ''}
        ${this.btn('Voir mes acquis', 'map', ['tout'], weak.length ? 'btn-secondary' : 'btn-primary')}
      </div>`);
    if (won.length && window.MathsAudio) window.MathsAudio.playCorrect();
    window.MathsBadges.check();
  },

  // ------------------------------------------------------------------ Question
  /**
   * Affiche une question. onAnswer('ok' | 'ko' | 'idk', exercice, saisie) enregistre la réponse ; avec correction (défaut),
   * il renvoie { text, xp, next: [libellé, action] } ; sans (feedback: false), il affiche lui-même la suite.
   */
  ask(id, opt) {
    const recent = this._recent[id] || [];
    const asked = { answers: [...((opt.asked || {}).answers || []), ...recent.map((t) => ({ s: id, t }))] };
    const q = this.L.question(id, asked);
    if (!q) throw new Error(`Aucun exercice pour ${id}`);
    this._recent[id] = recent.concat(q.title).slice(-1);
    const level = window.MathsDataLoader ? window.MathsDataLoader.chapterLevel(q.chapterId) : this.L.skill(id).level;
    const { placeholder, tip } = this.app.answerFieldHelp(q, level);

    this.show(`
      ${opt.kicker || ''}
      <div class="lac-head"><h3 class="lac-title ${opt.kicker ? '' : 'is-small'}">${opt.head}</h3>${opt.note ? `<p class="lac-note">${opt.note}</p>` : ''}</div>
      ${opt.bar !== undefined ? `<div class="lac-bar" aria-hidden="true"><span style="width:${Math.round(100 * opt.bar)}%"></span></div>` : ''}
      <p class="lac-calc">${this.L.skill(id).calc ? '🧮 Calculatrice permise' : '✏️ Sans calculatrice'}</p>
      <div class="exo-body lac-statement" id="lac-statement">${this.html(q.statement)}</div>
      ${opt.help ? `<div class="feedback-card feedback-info lac-help"><strong>💡 Coup de pouce</strong>${this.html(q.hint1 || 'Suis les étapes de l\'exemple, dans l\'ordre.')}
        <details><summary>Revoir l'exemple</summary>${this._lessonHtml(id)}</details></div>` : ''}
      <form class="lac-form" novalidate>
        <div class="input-row">
          <label class="sr-only" for="lac-input">Ta réponse</label>
          <input type="text" id="lac-input" class="math-text-input" placeholder="${placeholder}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="lac-statement lac-message" />
          <div id="lac-preview" class="math-preview-badge" style="display:none;"></div>
        </div>
        ${tip ? `<p class="input-tip">${tip}</p>` : ''}
        <div class="virtual-keyboard-section">
          <div class="keyboard-toggle-bar"><button type="button" class="btn-icon-text" id="lac-kb-toggle" aria-controls="lac-keyboard">⌨️ Clavier Mathématique</button></div>
          <div id="lac-keyboard" class="virtual-math-keyboard"></div>
        </div>
        <div class="lac-actions" id="lac-answer-actions">
          <button type="submit" class="btn-primary">Valider ma réponse ✓</button>
          <button type="button" class="btn-secondary" id="lac-idk">Je ne sais pas</button>
          ${opt.pause ? this.btn('Faire une pause', 'home', [], 'btn-text-sm lac-pause') : ''}
        </div>
      </form>
      <div id="lac-message" aria-live="polite"></div>`, { focus: false });

    const input = document.getElementById('lac-input');
    const preview = document.getElementById('lac-preview');
    this._q = { q, opt };
    input.addEventListener('input', () => window.MathsRenderer.renderPreview(input.value, preview));
    this.body.querySelector('.lac-form').addEventListener('submit', (e) => { e.preventDefault(); this.submit(input.value); });
    document.getElementById('lac-idk').addEventListener('click', () => this.submit(null));
    this._bindKeyboard(input);
    if (this.app.isCoarsePointer()) {
      const title = this.body.querySelector('.lac-title');
      title.setAttribute('tabindex', '-1');
      title.focus({ preventScroll: true });
    } else input.focus({ preventScroll: true });
  },

  _bindKeyboard(input) {
    const box = document.getElementById('lac-keyboard');
    const toggle = document.getElementById('lac-kb-toggle');
    const source = document.getElementById('virtual-math-keyboard');
    [...source.children].forEach((key) => box.appendChild(key.cloneNode(true)));
    const apply = () => {
      box.style.display = this._keyboard ? 'grid' : 'none';
      toggle.classList.toggle('active', this._keyboard);
      toggle.setAttribute('aria-expanded', String(this._keyboard));
      // Clavier mathématique ouvert : celui du téléphone reste fermé
      if (this._keyboard) input.setAttribute('inputmode', 'none');
      else input.removeAttribute('inputmode');
    };
    apply();
    toggle.addEventListener('click', () => {
      this._keyboard = !this._keyboard;
      apply();
      input.blur();
      input.focus({ preventScroll: true });
    });
    box.addEventListener('click', (e) => {
      const key = e.target.closest('.key-btn');
      if (key) this.app.pressMathKey(key, input, () => this.submit(input.value));
    });
  },

  /** value : texte saisi, ou null pour « Je ne sais pas ». */
  submit(value) {
    if (!this._q) return;
    const { q, opt } = this._q;
    const engine = window.MathsAdaptiveEngine;
    const input = document.getElementById('lac-input');
    const box = document.getElementById('lac-message');
    if (value !== null) {
      if (!value.trim()) {
        box.innerHTML = '<p class="field-error">Écris ta réponse avant de valider, ou choisis « Je ne sais pas ».</p>';
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      // Faute de forme : la réponse n'est pas comptée, l'élève la corrige
      const advice = engine.formAdvice(value, q) || this.L.shapeAdvice(value, q);
      if (advice) {
        const text = advice.adviceText || `Ta réponse ${this.esc(advice.userFraction)} a la bonne valeur : divise le numérateur et le dénominateur par un même nombre, tant que c'est possible.`;
        box.innerHTML = `<div class="feedback-card feedback-warning"><div class="feedback-header"><span class="feedback-icon" aria-hidden="true">💡</span><h4>${advice.feedback}</h4></div><p>${text}</p><p>Ce n'est pas compté comme une erreur : corrige ta réponse, puis valide de nouveau.</p></div>`;
        window.MathsRenderer.renderElement(box);
        if (window.MathsAudio) window.MathsAudio.playHint();
        input.focus();
        input.select();
        return;
      }
    }
    const r = value === null ? 'idk' : engine.validateAnswer(value, q) ? 'ok' : 'ko';
    this._q = null; // un double appui ne compte pas deux fois
    const after = opt.onAnswer(r, q, value);
    if (opt.feedback !== false) this._feedback(r, q, after, box, input);
  },

  _feedback(r, q, after, box, input) {
    const engine = window.MathsAdaptiveEngine;
    const ok = r === 'ok';
    input.readOnly = true;
    document.getElementById('lac-answer-actions').remove();
    this.body.querySelector('.virtual-keyboard-section').remove();
    const tip = this.body.querySelector('.lac-form .input-tip'); // absente quand l'énoncé dit déjà comment écrire la réponse
    if (tip) tip.remove();
    if (window.MathsAudio) window.MathsAudio[ok ? 'playCorrect' : 'playIncorrect']();
    box.removeAttribute('aria-live'); // le focus y va : pas de double lecture
    box.innerHTML = `
      <div class="feedback-card ${ok ? 'feedback-success' : 'feedback-warning'}" role="group" aria-labelledby="lac-fb-title" tabindex="-1">
        <div class="feedback-header"><span class="feedback-icon" aria-hidden="true">${ok ? '🎉' : '📝'}</span>
          <h4 id="lac-fb-title">${ok ? 'Bravo, réponse correcte !' : r === 'idk' ? 'Voici comment faire' : 'Pas tout à fait : voici la correction'}</h4>
          ${after.xp ? `<span class="xp-badge">+${after.xp} XP</span>` : ''}</div>
        ${after.text ? `<p>${after.text}</p>` : ''}
        <div class="feedback-solution"><div class="feedback-solution-title">Explication</div>
          <div class="feedback-solution-body">${this.html(engine.formatSolutionWithInitialExpr(q.statement, q.solution))}</div></div>
      </div>
      <div class="lac-actions"><button type="button" class="btn-primary" id="lac-next">${after.next[0]} ➔</button></div>`;
    window.MathsRenderer.renderElement(box);
    const next = document.getElementById('lac-next');
    next.addEventListener('click', after.next[1]);
    const card = box.querySelector('.feedback-card');
    // Entrée passe à la suite, même sans viser le bouton ; l'élève garde le temps de lire
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === card) { e.preventDefault(); next.click(); } });
    card.focus();
  }
};

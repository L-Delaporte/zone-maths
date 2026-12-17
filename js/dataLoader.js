/**
 * Chargement à la demande des contenus — L'Établi des Maths
 *
 * Deux régimes, déclarés dans index.html :
 *  - niveaux découpés (<script id="chapter-packs">, écrit par scripts/build_chapters.js) : un chapitre
 *    se charge seul, en trois morceaux (contenu, exercices, devoirs) plus un fichier commun au niveau ;
 *  - repli (<script id="level-bundles">) : sans chapter-packs, tous les fichiers du niveau, dans l'ordre déclaré.
 * Les empreintes `?v=` sont tenues à jour par les scripts de génération.
 *
 * Une fois le chapitre affiché, prepareLevel() met le reste de la classe en cache, en arrière-plan et sans
 * l'exécuter : les chapitres suivants s'ouvrent aussitôt, et la classe reste utilisable hors connexion.
 */
window.MathsDataLoader = {
  PARTS: ['contenu', 'exercices', 'devoirs'],
  PACKS_DIR: 'js/chapitres/',

  _scripts: {},
  _done: new Set(),   // adresses exécutées
  _cached: new Set(), // adresses déjà préparées par prepareLevel
  _levels: {},
  _bundles: null,
  _packs: null,
  _tools: null,
  _repairs: {},       // niveaux dont commun.js a été redemandé (_checkPack)
  _levelOf: null,
  _active: 0,         // chargements demandés par l'élève en cours
  _prepareRuns: {},   // file de préparation en cours, par usage (classe, outil)

  _readJson(id) {
    const el = document.getElementById(id);
    try {
      return el ? JSON.parse(el.textContent) : {};
    } catch (e) {
      console.error(`[Chargement] Déclaration ${id} illisible :`, e);
      return {};
    }
  },

  bundles() {
    if (!this._bundles) this._bundles = this._readJson('level-bundles');
    return this._bundles;
  },

  packs() {
    if (!this._packs) {
      this._packs = this._readJson('chapter-packs');
      this._levelOf = {};
      for (const [level, pack] of Object.entries(this._packs)) {
        for (const id of Object.keys(pack.chapitres)) this._levelOf[id] = level;
      }
    }
    return this._packs;
  },

  /** Morceau de chapitre : les générateurs s'exécutent après le fichier commun de leur niveau, téléchargé en même temps. */
  _loadPack(url) {
    const commun = /-exercices\.js/.test(url) ? this._commonUrl(url.slice(this.PACKS_DIR.length).split('/')[0]) : null;
    if (!commun) return this.loadScript(url, false);
    const check = () => this._checkPack(url);
    if (this._done.has(commun) || this._scripts[url]) return this.loadScript(url, false).then(check);
    const hint = document.createElement('link');
    hint.rel = 'preload';
    hint.as = 'script';
    hint.href = url;
    document.head.appendChild(hint);
    return this.loadScript(commun, false).then(() => this.loadScript(url, false)).finally(() => hint.remove()).then(check);
  },

  /**
   * Après une mise en ligne, l'hébergeur (qui ignore « ?v= ») peut servir des exercices plus récents que le commun.js
   * gardé en cache, ou l'inverse. Empreintes différentes : les deux fichiers sont redemandés sous une adresse neuve.
   */
  async _checkPack(url) {
    const [, level, id] = url.match(/([^/]+)\/([^/]+)-exercices\.js/);
    const matches = () => (window.MathsChapitres || {})[id] === (window.MathsCommuns || {})[level];
    if (matches()) return;
    const fresh = `&r=${Date.now()}`;
    try {
      if (!this._repairs[level]) this._repairs[level] = this.loadScript(this._commonUrl(level) + fresh, false);
      await this._repairs[level];
      await this.loadScript(url + fresh, false);
      if (!matches()) throw new Error(`Versions incompatibles : ${url}`);
    } catch (e) {
      delete this._repairs[level];
      delete this._scripts[url];
      this._done.delete(url);
      throw e;
    }
  },

  /** ordered : exécution dans l'ordre d'insertion (fichiers de niveau) ; sinon dès l'arrivée (morceaux). */
  loadScript(url, ordered = true) {
    if (!this._scripts[url]) {
      this._scripts[url] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = url;
        s.async = !ordered;
        s.onload = () => { this._done.add(url); resolve(url); };
        s.onerror = () => {
          delete this._scripts[url]; // nouvelle tentative possible (retour du réseau)
          s.remove();
          reject(new Error(`Échec du chargement de ${url}`));
        };
        document.head.appendChild(s);
      });
    }
    return this._scripts[url];
  },

  // ---------------------------------------------------------------- chapitres
  /** La classe est-elle découpée par chapitre ? */
  isPacked(level) {
    return Object.prototype.hasOwnProperty.call(this.packs(), level);
  },

  _commonUrl(level) {
    return `${this.PACKS_DIR}${level}/commun.js?v=${this.packs()[level].commun}`;
  },

  /** Le niveau a-t-il des banques de DS ? (inconnu tant qu'il n'est pas découpé) */
  hasTests(level) {
    return this.isPacked(level) && !this.packs()[level].sansBanque;
  },

  /** Chapitre dont les générateurs restent à charger : generateForChapter n'y sert aucun exercice. */
  isMissing(chapterId) {
    this.packs();
    return !!this._levelOf[chapterId] && !(window.MathsChapitres || {})[chapterId];
  },

  /**
   * Adresses des morceaux demandés d'un chapitre (liste vide si sa classe n'est pas découpée). Les exercices d'un
   * chapitre du CRPE comprennent ceux des chapitres du collège où ils puisent (« besoins »).
   */
  chapterUrls(chapterId, parts = this.PARTS) {
    const packs = this.packs();
    const level = this._levelOf[chapterId];
    if (!level) return [];
    const dir = `${this.PACKS_DIR}${level}/`;
    const urls = parts.map(part => `${dir}${chapterId}-${part}.js?v=${packs[level].chapitres[chapterId][this.PARTS.indexOf(part)]}`);
    if (parts.includes('exercices')) {
      urls.unshift(this._commonUrl(level));
      const needs = (packs[level].besoins || {})[chapterId] || [];
      urls.push(...needs.flatMap(id => this.chapterUrls(id, ['exercices'])));
    }
    return [...new Set(urls)];
  },

  /** Niveau dont dépend le chargement d'un chapitre. */
  chapterLevel(chapterId) {
    this.packs();
    if (this._levelOf[chapterId]) return this._levelOf[chapterId];
    const chapter = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
    return (chapter && chapter.level) || '3eme';
  },

  areChaptersLoaded(chapterIds, parts = this.PARTS) {
    return chapterIds.every(id => {
      const level = this.chapterLevel(id);
      return this.isPacked(level)
        ? this.chapterUrls(id, parts).every(u => this._done.has(u))
        : this.isLevelLoaded(level);
    });
  },

  /** Charge les morceaux demandés ; un chapitre d'une classe non découpée charge tout son niveau. */
  ensureChapters(chapterIds, parts = this.PARTS) {
    const levels = new Set();
    const urls = new Set();
    chapterIds.forEach(id => {
      const level = this.chapterLevel(id);
      if (this.isPacked(level)) this.chapterUrls(id, parts).forEach(u => urls.add(u));
      else levels.add(level);
    });
    return this._foreground(Promise.all([
      ...[...levels].map(level => this.ensureLevel(level)),
      ...[...urls].map(u => this._loadPack(u))
    ]).then(() => this.enrichCourses()));
  },

  // ----------------------------------------------------------------- niveaux
  isLevelLoaded(level) {
    if (this.isPacked(level)) return this._levelUrls(level).every(u => this._done.has(u));
    return this._levels[level] === true || !(this.bundles()[level] || []).length;
  },

  /** Classe découpée : tous ses morceaux et ses fichiers annexes (problèmes de brevet). */
  _levelUrls(level) {
    const pack = this.packs()[level];
    return [...new Set(Object.keys(pack.chapitres).flatMap(id => this.chapterUrls(id)).concat(pack.extras || []))];
  },

  /** Charge (une seule fois) tous les fichiers d'un niveau. */
  ensureLevel(level) {
    if (this.isLevelLoaded(level)) return Promise.resolve();
    if (this.isPacked(level)) {
      return this._foreground(Promise.all(this._levelUrls(level).map(u => this._loadPack(u))).then(() => this.enrichCourses()));
    }
    if (!this._levels[level]) {
      const urls = this.bundles()[level] || [];
      const alreadyRequested = new Set(urls.filter(u => this._scripts[u]));
      // Tous insérés d'un coup : téléchargement parallèle, exécution dans l'ordre (async = false)
      this._levels[level] = this._foreground(Promise.allSettled(urls.map(u => this.loadScript(u)))
        .then(results => {
          const failed = results.findIndex(r => r.status === 'rejected');
          if (failed >= 0) {
            // Les suivants se sont exécutés sans lui : on les oublie pour les rejouer dans l'ordre à la relance
            urls.slice(failed + 1).forEach(u => { if (!alreadyRequested.has(u)) delete this._scripts[u]; });
            throw results[failed].reason;
          }
          this._levels[level] = true;
          this.enrichCourses();
        })
        .catch(err => {
          delete this._levels[level];
          throw err;
        }));
    }
    return this._levels[level];
  },

  /** Les flashcards complémentaires (js/data/flashcards_<niveau>.js) s'ajoutent aux cours fraîchement chargés. */
  enrichCourses() {
    const courses = window.MATHS_COURSES;
    if (!courses) return;
    for (const [id, cards] of Object.entries(window.MATHS_EXTRA_FLASHCARDS || {})) {
      const course = courses[id] || (courses[id] = {});
      if (!course.flashcards) course.flashcards = [];
      const known = new Set(course.flashcards.map(f => f.q));
      cards.forEach(card => {
        if (known.has(card.q)) return;
        course.flashcards.push(card);
        known.add(card.q);
      });
    }
  },

  // ------------------------------------------------------------------ outils
  /**
   * Outil ouvert à la demande (rituel, Devoir Flash, flashcards…) : fichiers du bloc <script id="tool-scripts">,
   * absents du démarrage mais mis en cache par le service worker. Une liste de fichiers : le dernier, qui définit
   * window[name], ne s'exécute qu'une fois les autres arrivés.
   */
  ensureTool(name) {
    if (!this._tools) this._tools = this._readJson('tool-scripts');
    if (window[name] || !this._tools[name]) return Promise.resolve();
    const urls = [].concat(this._tools[name]);
    const main = urls.pop();
    return this._foreground(Promise.all(urls.map(u => this.loadScript(u, false))).then(() => this.loadScript(main, false)));
  },

  // ----------------------------------------------------- préparation de la suite
  /** Tant qu'un chargement demandé par l'élève est en cours, la préparation attend. */
  _foreground(promise) {
    this._active++;
    const end = () => { this._active--; };
    promise.then(end, end);
    return promise;
  },

  /** Connexion à ménager (économie de données, 2G) : rien n'est téléchargé d'avance. */
  isThrifty() {
    const c = navigator.connection;
    return !!c && (c.saveData === true || /2g/.test(c.effectiveType || ''));
  },

  /** Site installé comme application : les devoirs sont aussi préparés pour un usage hors connexion. */
  _isInstalled() {
    return navigator.standalone === true || !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  },

  /** Ordre de préparation : les chapitres qui suivent celui qui est ouvert, puis ceux d'avant ; devoirs à la fin. */
  prepareOrder(level, currentChapterId, withTests) {
    const ids = (window.MATHS_CHAPTERS || []).map(c => c.id).filter(id => this._levelOf[id] === level);
    const start = Math.max(0, ids.indexOf(currentChapterId));
    const order = ids.slice(start).concat(ids.slice(0, start));
    const urls = order.flatMap(id => this.chapterUrls(id, ['contenu', 'exercices']));
    if (withTests) urls.push(...order.flatMap(id => this.chapterUrls(id, ['devoirs'])), ...(this.packs()[level].extras || []));
    return [...new Set(urls)];
  },

  /**
   * Met en cache le reste de la classe, un fichier à la fois, sans l'exécuter. Un nouvel appel
   * (autre chapitre, autre classe) remplace la file en cours.
   */
  prepareLevel(level, currentChapterId) {
    if (!this.isPacked(level)) return Promise.resolve();
    return this._prepareUrls('classe', this.prepareOrder(level, currentChapterId, this._isInstalled()));
  },

  /** Met en cache les morceaux de quelques chapitres (test du destructeur de lacunes), dans les mêmes conditions. */
  prepareChapters(chapterIds, parts) {
    return this._prepareUrls('outil', [...new Set(chapterIds.flatMap(id => this.chapterUrls(id, parts)))]);
  },

  async _prepareUrls(queue, urls) {
    if (this.isThrifty() || typeof fetch !== 'function') return;
    const run = this._prepareRuns[queue] = (this._prepareRuns[queue] || 0) + 1;
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    // Service worker actif : les fichiers restent disponibles hors connexion (première visite : on l'attend un peu)
    const sw = navigator.serviceWorker;
    if (sw && !sw.controller) await Promise.race([sw.ready, sleep(8000)]).catch(() => {});
    for (const url of urls) {
      while (this._active > 0 && run === this._prepareRuns[queue]) await sleep(200);
      if (run !== this._prepareRuns[queue]) return;
      if (this._scripts[url] || this._cached.has(url)) continue;
      try {
        if (!(window.caches && await window.caches.match(url))) {
          const res = await fetch(url, { priority: 'low' });
          if (!res.ok) return;
          await res.arrayBuffer();
        }
        this._cached.add(url);
      } catch (e) {
        return; // hors connexion : la file repartira au prochain chapitre ouvert
      }
    }
  }
};

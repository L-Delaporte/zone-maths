/**
 * Destructeur de lacunes : choix des questions, classement des compétences, ordre de réparation.
 * Chargé à la première ouverture de l'outil, après js/data/lacunes.js (carte des compétences).
 *
 * Un test est un objet simple, enregistrable tel quel :
 *   { level, scope, answers: [{ s: compétence, r: 'ok' | 'ko' | 'idk', t: titre de l'exercice }] }
 * Tout le reste (état de chaque compétence, question suivante) s'en déduit : une pause ne perd rien.
 */
window.MathsLacunes = {
  LEVELS: ['6eme', '5eme', '4eme', '3eme', '2nde'],
  MAX_DOMAIN: 10,
  MAX_ALL: 25,
  /** Un domaine n'est proposé seul qu'à partir de ce nombre de compétences des années précédentes. */
  MIN_DOMAIN: 3,
  /** Bilan complet : compétences les plus porteuses de chaque domaine. */
  ALL_PER_DOMAIN: 5,
  /** Chance estimée d'avance qu'une compétence de l'année précédente soit acquise ; puis par année d'ancienneté. */
  PRIOR: 0.55,
  PRIOR_STEP: 0.08,

  // ------------------------------------------------------------------ Carte
  _index() {
    const map = window.MATHS_LACUNES;
    if (this._cache && this._cache.map === map) return this._cache;
    const byId = {};
    const children = {};
    map.skills.forEach((s) => { byId[s.id] = s; children[s.id] = []; });
    map.skills.forEach((s) => s.requires.forEach((r) => children[r].push(s.id)));
    const reach = (id, next) => {
      const seen = new Set();
      const walk = (i) => next(i).forEach((n) => { if (!seen.has(n)) { seen.add(n); walk(n); } });
      walk(id);
      return [...seen];
    };
    const before = {};
    const after = {};
    map.skills.forEach((s) => {
      before[s.id] = reach(s.id, (i) => byId[i].requires);
      after[s.id] = reach(s.id, (i) => children[i]);
    });
    this._cache = { map, byId, before, after };
    return this._cache;
  },

  skill(id) { return this._index().byId[id] || null; },

  /** Compétences des années précédant la classe de l'élève. */
  pastSkills(level) {
    const rank = this.LEVELS.indexOf(level);
    return this._index().map.skills.filter((s) => this.LEVELS.indexOf(s.level) < rank);
  },

  /** Domaines proposés seuls dans cette classe ; les autres ne sont vus que dans le bilan complet. */
  domainsFor(level) {
    const past = this.pastSkills(level);
    return Object.keys(this._index().map.domains)
      .filter((d) => past.filter((s) => s.domain === d).length >= this.MIN_DOMAIN);
  },

  /** Compétences visées : celles d'un domaine ou, pour le bilan (« tout »), les plus porteuses de chacun. */
  targets(test) {
    const { map, before, after } = this._index();
    const past = this.pastSkills(test.level);
    if (test.scope !== 'tout') return past.filter((s) => s.domain === test.scope).map((s) => s.id);
    const ids = new Set(past.map((s) => s.id));
    const weight = (s) => before[s.id].length + after[s.id].filter((a) => ids.has(a)).length;
    return Object.keys(map.domains).flatMap((d) => past.filter((s) => s.domain === d)
      .sort((a, b) => weight(b) - weight(a)).slice(0, this.ALL_PER_DOMAIN).map((s) => s.id));
  },

  // ------------------------------------------------------------------ Classement
  /** Verdict tiré des seules réponses à cette compétence ; « encore » : il faut une autre question. */
  _verdict(id, answers) {
    const own = answers.filter((a) => a.s === id).map((a) => a.r);
    if (!own.length) return 'inconnu';
    if (own.includes('idk')) return 'lacune';
    const ok = own.filter((r) => r === 'ok').length;
    const ko = own.length - ok;
    if (ko >= 2) return 'lacune';
    if (ko === 1) return ok >= 2 ? 'fragile' : 'encore';
    return ok >= (this.skill(id).guess ? 2 : 1) ? 'acquis' : 'encore';
  },

  limit(test) { return test.scope === 'tout' ? this.MAX_ALL : this.MAX_DOMAIN; },

  /**
   * État de chaque compétence des années précédentes : { id: { state, deduced } }
   * state : acquis, fragile, lacune, encore (en cours), bloque (dépend d'une lacune), inconnu.
   * Une réponse directe l'emporte toujours sur une déduction. Test arrêté en pleine hésitation : fragile.
   */
  states(test) {
    const { before, after } = this._index();
    const over = test.answers.length >= this.limit(test);
    const out = {};
    this.pastSkills(test.level).forEach((s) => {
      const v = this._verdict(s.id, test.answers);
      out[s.id] = { state: over && v === 'encore' ? 'fragile' : v, deduced: false };
    });
    const direct = (state) => Object.keys(out).filter((id) => out[id].state === state && !out[id].deduced);
    const spread = (ids, next, state) => ids.forEach((id) => next[id].forEach((n) => {
      if (out[n] && out[n].state === 'inconnu') out[n] = { state, deduced: true };
    }));
    const gaps = direct('lacune');
    spread(direct('acquis'), before, 'acquis');
    spread(gaps, after, 'bloque');
    return out;
  },

  // ------------------------------------------------------------------ Question suivante
  /** Compétence à tester maintenant, ou null quand le test est fini. */
  nextSkill(test) {
    if (test.answers.length >= this.limit(test)) return null;
    const { before, after } = this._index();
    const st = this.states(test);
    const pending = test.answers.map((a) => a.s).find((id) => st[id] && st[id].state === 'encore');
    if (pending) return pending;

    // On descend dans les prérequis d'une lacune, même s'ils appartiennent à un autre domaine
    const pool = new Set(this.targets(test));
    Object.keys(st).filter((id) => st[id].state === 'lacune')
      .forEach((id) => before[id].forEach((b) => { if (st[b]) pool.add(b); }));
    const open = [...pool].filter((id) => st[id].state === 'inconnu');
    if (!open.length) return null;

    const rank = this.LEVELS.indexOf(test.level);
    const unknown = (list) => list.filter((id) => pool.has(id) && st[id].state === 'inconnu').length;
    // La question qui classe le plus de compétences en moyenne, que la réponse soit juste ou fausse
    const gain = (id) => {
      const age = rank - this.LEVELS.indexOf(this.skill(id).level);
      const p = Math.min(0.9, this.PRIOR + this.PRIOR_STEP * (age - 1));
      return 1 + p * unknown(before[id]) + (1 - p) * unknown(after[id]);
    };
    return open.map((id) => [gain(id), id]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0][1];
  },

  // ------------------------------------------------------------------ Réparation
  /** Lacunes puis fragilités, sans prérequis manquant d'abord ; à égalité, ce qui débloque le plus. */
  repairOrder(test) {
    const { before, after } = this._index();
    const st = this.states(test);
    const todo = Object.keys(st).filter((id) => ['lacune', 'fragile'].includes(st[id].state));
    const depth = (id) => before[id].filter((b) => todo.includes(b)).length;
    const isFragile = (id) => Number(st[id].state === 'fragile');
    const unlocks = (id) => after[id].filter((a) => st[a]).length;
    return todo.sort((a, b) => depth(a) - depth(b) || isFragile(a) - isFragile(b)
      || unlocks(b) - unlocks(a) || (a < b ? -1 : 1));
  },

  // ------------------------------------------------------------------ Exercices
  /** Exercice généré pour cette compétence, si possible d'un titre pas encore posé dans ce test ; null à défaut. */
  question(skillId, test = null) {
    const skill = this.skill(skillId);
    if (!skill) return null;
    const asked = new Set(((test && test.answers) || []).filter((a) => a.s === skillId).map((a) => a.t));
    const all = skill.sources.flatMap(([chapter, tier, ...titles]) => titles.map((title) => ({ chapter, tier, title })));
    const order = all.map((x) => [asked.has(x.title) ? 1 : 0, Math.random(), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    for (const [, , x] of order) {
      const q = window.MathsGenerators.pickByTitle(x.chapter, x.tier, x.title);
      if (q) return q;
    }
    return null;
  }
};

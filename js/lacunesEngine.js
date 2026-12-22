/**
 * Destructeur de lacunes : choix des questions, classement des compétences, réparations et contrôles.
 * Chargé à la première ouverture de l'outil, après js/data/lacunes*.js (carte des compétences).
 *
 * Un test est un objet simple, enregistrable tel quel :
 *   { level, scope, answers: [{ s: compétence, r: 'ok' | 'ko' | 'idk', t: titre de l'exercice }] }
 * Une question ratée garde aussi de quoi la revoir : n (palier), k (graine du tirage), e (réponse attendue), v (réponse donnée).
 * Tout le reste (état de chaque compétence, question suivante) s'en déduit : une pause ne perd rien.
 * Facultatifs : skip (compétences déjà connues, à ne pas reposer), more (l'élève a choisi « Continuer »), done (terminé).
 *
 * Le carnet (« book », data.lacunes dans js/storage.js) garde le résultat des tests, les réparations et les contrôles :
 *   { level, test, review, skills: { id: { st, ded, at, rep, stage, due, ck } }, won: [ids], domains: [ids] }
 *   review : questions ratées du dernier test terminé { level, scope, items: [réponses] }
 *   st : acquis, fragile, lacune, reparee (contrôles en cours), detruite ; ded : déduit, jamais testé
 *   rep : réparation en cours { step: 'rappel' | 'guide' | 'seul', last: [1, 0…] }
 *   stage, due, ck : rang, date (AAAA-MM-JJ) et réponses du prochain contrôle
 * Aucun accès au DOM ni à l'horloge ici : les écrans (js/lacunesUi.js) passent la date du jour.
 */
window.MathsLacunes = {
  /** Niveaux des compétences, dans l'ordre des études. */
  LEVELS: ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale', 'L1', 'L2', 'L3'],
  /** Classes au choix ; celles qui ne sont pas un niveau reprennent les acquis attendus à l'entrée d'un niveau (AS). */
  CLASSES: {
    college: ['6eme', '5eme', '4eme', '3eme'],
    lycee: ['2nde', '1ere', '1tc', '1techno', 'tale'],
    superieur: ['L1', 'L2', 'L3', 'capes', 'agreg', 'crpe', 'sante', 'pass', 'veto']
  },
  AS: { '1tc': '1ere', '1techno': '1ere', crpe: '2nde', sante: 'L1', pass: 'L1', veto: 'L1', capes: 'L3', agreg: 'L3' },
  MAX_DOMAIN: 15,
  MAX_ALL: 25,
  /** Plafond d'un domaine après « Continuer ». */
  MAX_MORE: 20,
  /** Contrôles d'une réparation : jours depuis la réparation, puis depuis le contrôle précédent (J+3, J+10, J+30). */
  DELAYS: [3, 7, 20],
  /** Réparation réussie : NEEDED réussites parmi les WINDOW dernières questions faites seul. */
  NEEDED: 4,
  WINDOW: 5,
  /** Un domaine n'est proposé seul qu'à partir de ce nombre de compétences des années précédentes. */
  MIN_DOMAIN: 3,
  /** Bilan : compétences les plus porteuses de chaque domaine, moins nombreuses quand il y a beaucoup de domaines. */
  ALL_PER_DOMAIN: 4,
  ALL_TARGETS: 32,
  /** Chance estimée d'avance qu'une compétence de l'année précédente soit acquise ; puis par année d'ancienneté. */
  PRIOR: 0.55,
  PRIOR_STEP: 0.08,

  // ------------------------------------------------------------------ Carte
  _index() {
    const map = window.MATHS_LACUNES;
    if (this._cache && this._cache.map === map) return this._cache;
    // Ordre fixe, quel que soit l'ordre d'arrivée des fichiers de la carte
    const cycle = (s) => Object.keys(this.CLASSES).indexOf(map.domains[s.domain].cycle);
    const skills = map.skills.slice().sort((a, b) => cycle(a) - cycle(b));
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
    this._cache = { map, skills, byId, before, after };
    return this._cache;
  },

  skill(id) { return this._index().byId[id] || null; },

  classes() { return Object.values(this.CLASSES).flat(); },

  /** Rang d'une classe ou d'un niveau dans les études ; -1 si elle est inconnue. */
  rank(level) { return this.LEVELS.indexOf(this.AS[level] || level); },

  /** Compétences des années précédant la classe de l'élève, sans les options qui ne la concernent pas. */
  pastSkills(level) {
    const rank = this.rank(level);
    const { map, skills } = this._index();
    return skills.filter((s) => this.rank(s.level) < rank && (!map.domains[s.domain].only || map.domains[s.domain].only.includes(level)));
  },

  /** Cycles qui ont des domaines à proposer dans cette classe, du plus récent au plus ancien. */
  cyclesFor(level) {
    const { domains } = this._index().map;
    const own = new Set(this.domainsFor(level).map((d) => domains[d].cycle));
    return Object.keys(this.CLASSES).filter((c) => own.has(c)).reverse();
  },

  isCycle(scope) { return Object.keys(this.CLASSES).includes(scope); },

  /** Plusieurs domaines à la fois : « tout » (jusqu'en 2de, tout est du collège) ou un cycle. */
  isWide(scope) { return scope === 'tout' || this.isCycle(scope); },

  /** Ce domaine fait-il partie de ce choix (domaine seul, cycle ou tout) ? */
  inScope(domain, scope) {
    return scope === 'tout' || scope === domain || this._index().map.domains[domain].cycle === scope;
  },

  /** Domaines proposés seuls dans cette classe ; les autres ne sont vus que dans le bilan complet. */
  domainsFor(level) {
    const past = this.pastSkills(level);
    return Object.keys(this._index().map.domains)
      .filter((d) => past.filter((s) => s.domain === d).length >= this.MIN_DOMAIN);
  },

  /** Compétences visées : celles d'un domaine ou, pour un bilan (« tout » ou un cycle), les plus porteuses de chacun. */
  targets(test) {
    const { map, before, after } = this._index();
    const past = this.pastSkills(test.level);
    if (!this.isWide(test.scope)) return past.filter((s) => s.domain === test.scope).map((s) => s.id);
    const ids = new Set(past.map((s) => s.id));
    const weight = (s) => before[s.id].length + after[s.id].filter((a) => ids.has(a)).length;
    // Une option se teste à part : l'élève ne l'a peut-être pas suivie
    const domains = Object.keys(map.domains).filter((d) => !map.domains[d].only && this.inScope(d, test.scope) && past.some((s) => s.domain === d));
    const each = Math.min(this.ALL_PER_DOMAIN, Math.max(2, Math.floor(this.ALL_TARGETS / domains.length)));
    return domains.flatMap((d) => past.filter((s) => s.domain === d)
      .sort((a, b) => weight(b) - weight(a)).slice(0, each).map((s) => s.id));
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

  limit(test) {
    if (this.isWide(test.scope)) return this.MAX_ALL;
    return test.more ? this.MAX_MORE : this.MAX_DOMAIN;
  },

  /** Test d'un domaine arrêté à MAX_DOMAIN questions alors qu'il restait à vérifier : « Continuer » est proposé. */
  canContinue(test) {
    return !this.isWide(test.scope) && !test.more && test.answers.length >= this.MAX_DOMAIN
      && !!this.nextSkill(Object.assign({}, test, { more: true }));
  },

  /**
   * État de chaque compétence des années précédentes : { id: { state, deduced } }
   * state : acquis, fragile, lacune, encore (en cours), bloque (dépend d'une lacune), inconnu, connu (déjà au carnet).
   * Une réponse directe l'emporte toujours sur une déduction. Test arrêté en pleine hésitation : fragile.
   */
  states(test) {
    const { before, after } = this._index();
    const over = test.answers.length >= this.limit(test);
    const out = {};
    const skip = new Set(test.skip || []);
    this.pastSkills(test.level).forEach((s) => {
      let v = this._verdict(s.id, test.answers);
      if (v === 'inconnu' && skip.has(s.id)) v = 'connu';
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

    const rank = this.rank(test.level);
    const unknown = (list) => list.filter((id) => pool.has(id) && st[id].state === 'inconnu').length;
    // La question qui classe le plus de compétences en moyenne, que la réponse soit juste ou fausse
    const gain = (id) => {
      const age = rank - this.rank(this.skill(id).level);
      const p = Math.min(0.9, this.PRIOR + this.PRIOR_STEP * (age - 1));
      return 1 + p * unknown(before[id]) + (1 - p) * unknown(after[id]);
    };
    return open.map((id) => [gain(id), id]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0][1];
  },

  // ------------------------------------------------------------------ Réparation
  /** Lacunes puis fragilités, sans prérequis manquant d'abord ; à égalité, ce qui débloque le plus. */
  repairOrder(test) { return this.orderOf(this.states(test)); },

  /**
   * Même ordre à partir d'un état { id: { state } } : celui d'un test (states) ou du carnet (profile).
   * Une compétence dont un prérequis n'a jamais été vérifié passe après ; à égalité, la plus ancienne d'abord.
   */
  orderOf(st) {
    const { before, after } = this._index();
    const todo = Object.keys(st).filter((id) => ['lacune', 'fragile'].includes(st[id].state));
    const depth = (id) => before[id].filter((b) => todo.includes(b)).length;
    const unsure = (id) => before[id].filter((b) => st[b] && st[b].state === 'inconnu').length;
    const isFragile = (id) => Number(st[id].state === 'fragile');
    const unlocks = (id) => after[id].filter((a) => st[a]).length;
    return todo.sort((a, b) => depth(a) - depth(b) || unsure(a) - unsure(b) || isFragile(a) - isFragile(b)
      || unlocks(b) - unlocks(a) || this.rank(this.skill(a).level) - this.rank(this.skill(b).level) || (a < b ? -1 : 1));
  },

  /** Nouveau test ; complete : ne pose que ce qui n'est pas encore au carnet (ni bloqué par une lacune connue). */
  newTest(book, level, scope, complete = false) {
    const test = { level, scope, answers: [], skip: [] };
    if (complete) {
      const st = this.profile(book, level);
      test.skip = Object.keys(st).filter((id) => st[id].state !== 'inconnu');
    }
    return test;
  },

  /**
   * Reporte un test dans le carnet. Une réponse directe remplace ce qu'on savait ; une déduction ne remplace ni une
   * réponse directe juste, ni une réparation commencée ou finie. Elle peut en revanche lever une ancienne lacune : l'élève
   * vient de réussir plus difficile. Un test interrompu reporte ce qui est déjà certain.
   */
  merge(book, test, today) {
    const st = this.states(test);
    Object.keys(st).forEach((id) => {
      const { state, deduced } = st[id];
      if (!['acquis', 'fragile', 'lacune'].includes(state)) return;
      const old = book.skills[id];
      const repaired = old && ['reparee', 'detruite'].includes(old.st);
      if (state === 'acquis' && (repaired || (deduced && old && (old.rep || old.st === 'acquis')))) return;
      if (old && old.st === state && old.rep) return; // réparation déjà commencée
      book.skills[id] = Object.assign({ st: state, at: today }, deduced ? { ded: true } : {});
    });
    this._restored(book, test.level);
    return book;
  },

  /** Carte des acquis : { id: { state, deduced, rec } } ; bloque : dépend d'une lacune connue ; inconnu : pas encore testé. */
  profile(book, level) {
    const { before } = this._index();
    const out = {};
    this.pastSkills(level).forEach((s) => {
      const rec = book.skills[s.id];
      const blocked = !rec && before[s.id].some((b) => book.skills[b] && book.skills[b].st === 'lacune');
      out[s.id] = { state: rec ? rec.st : blocked ? 'bloque' : 'inconnu', deduced: !!(rec && rec.ded), rec: rec || null };
    });
    return out;
  },

  /** Ce domaine est-il entièrement acquis pour cette classe ? */
  isDomainDone(book, level, domain) {
    const st = this.profile(book, level);
    const own = this.pastSkills(level).filter((s) => s.domain === domain);
    return own.length > 0 && own.every((s) => ['acquis', 'detruite'].includes(st[s.id].state));
  },

  /** Domaines remis à niveau : tout y est acquis, dont au moins une lacune détruite. Un domaine gagné le reste (badge). */
  _restored(book, level) {
    const won = new Set(book.won);
    Object.keys(this._index().map.domains).forEach((d) => {
      if (book.domains.includes(d) || !this.isDomainDone(book, level, d)) return;
      if (this.pastSkills(level).some((s) => s.domain === d && won.has(s.id))) book.domains.push(d);
    });
  },

  /**
   * À revoir quand une réparation résiste : un prérequis direct jamais vérifié ou pas acquis ; à défaut, une compétence
   * utile (uses) que le carnet signale comme lacune ou fragile.
   */
  shakyPrerequisite(book, id) {
    const { before } = this._index();
    const solid = (r) => book.skills[r] && !book.skills[r].ded && ['acquis', 'reparee', 'detruite'].includes(book.skills[r].st);
    const first = this.skill(id).requires.filter((r) => !solid(r)).sort((a, b) => before[a].length - before[b].length)[0];
    const weak = (r) => book.skills[r] && ['lacune', 'fragile'].includes(book.skills[r].st);
    return first || (this.skill(id).uses || []).find(weak) || null;
  },

  /** Ouvre (ou reprend) la réparation d'une compétence. */
  openRepair(book, id, today) {
    const rec = book.skills[id];
    if (!rec || !['lacune', 'fragile'].includes(rec.st)) book.skills[id] = { st: 'fragile', at: today };
    if (!book.skills[id].rep) book.skills[id].rep = { step: 'rappel', last: [] };
    return book.skills[id].rep;
  },

  /** Question faite seul : 'reparee' (objectif atteint), 'bloquee' (deux échecs de suite : retour au rappel) ou 'encore'. */
  soloAnswer(book, id, ok, today) {
    const { rep } = book.skills[id];
    rep.last = rep.last.concat(ok ? 1 : 0).slice(-this.WINDOW);
    if (rep.last.filter(Boolean).length >= this.NEEDED) {
      book.skills[id] = { st: 'reparee', at: today, stage: 0, due: this.addDays(today, this.DELAYS[0]) };
      return 'reparee';
    }
    if (rep.last.slice(-2).join() === '0,0') {
      book.skills[id].rep = { step: 'rappel', last: [] };
      return 'bloquee';
    }
    return 'encore';
  },

  // ------------------------------------------------------------------ Contrôles espacés
  addDays(day, n) {
    const [y, m, d] = day.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
  },

  /** Réparations à vérifier aujourd'hui. */
  dueSkills(book, today) {
    return Object.keys(book.skills).filter((id) => this.skill(id) && book.skills[id].st === 'reparee' && book.skills[id].due <= today);
  },

  /** Compétence du prochain contrôle : mélangées, jamais deux fois de suite la même s'il en reste une autre. */
  nextCheck(book, today, last = null) {
    const due = this.dueSkills(book, today);
    const pool = due.length > 1 ? due.filter((id) => id !== last) : due;
    return pool[Math.floor(Math.random() * pool.length)] || null;
  },

  /**
   * Réponse à un contrôle : deux réussites le valident, une seule erreur est rattrapable, deux (ou « Je ne sais pas »)
   * rendent la compétence fragile. Renvoie 'encore', 'valide', 'detruite' ou 'fragile'.
   */
  checkAnswer(book, id, r, today, level = book.level) {
    const rec = book.skills[id];
    const ck = (rec.ck || []).concat(r);
    if (ck.includes('idk') || ck.filter((x) => x === 'ko').length >= 2) {
      book.skills[id] = { st: 'fragile', at: today };
      return 'fragile';
    }
    if (ck.filter((x) => x === 'ok').length < 2) {
      rec.ck = ck;
      return 'encore';
    }
    const stage = rec.stage + 1;
    if (stage < this.DELAYS.length) {
      book.skills[id] = { st: 'reparee', at: rec.at, stage, due: this.addDays(today, this.DELAYS[stage]) };
      return 'valide';
    }
    book.skills[id] = { st: 'detruite', at: today };
    if (!book.won.includes(id)) book.won.push(id);
    this._restored(book, level);
    return 'detruite';
  },

  // ------------------------------------------------------------------ Exercices
  /** Chapitres dont les exercices servent à une compétence. */
  chaptersOf(id) { return [...new Set(this.skill(id).sources.map(([chapter]) => chapter))]; },

  /** Compétences possibles après la question en cours, selon la réponse : leurs exercices se chargent d'avance. */
  nextSkills(test, id) {
    const after = (r) => this.nextSkill(Object.assign({}, test, { answers: test.answers.concat({ s: id, r }) }));
    return [...new Set([after('ok'), after('ko'), after('idk')])].filter((x) => x && x !== id);
  },

  /**
   * Bonne idée écrite autrement que demandé : e^(6x), 2+3i, 10^3 ou 12π quand la consigne attend des nombres seuls,
   * 40 % au lieu de 0,4, deux solutions dans l'ordre décroissant. Le test n'affiche pas de correction : sans ce conseil, ce serait une fausse lacune.
   */
  shapeAdvice(value, q) {
    const expected = String(q.answer);
    const engine = window.MathsAdaptiveEngine;
    if (q.answerType || !/^[\d\s.,;()/−-]+$/.test(expected) || engine.validateAnswer(value, q)) return null;
    const right = (text) => engine.validateAnswer(text, q);
    const plain = value.replace(/[⁰¹²³⁴-⁹⁻]+/g, (m) => `^${[...m].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)).map((i) => (i === 10 ? '-' : i)).join('')}`)
      .replace(/\s/g, '').replace(/[−–]/g, '-');
    const power = plain.match(/^\d+\^\(?([+-]?\d+)\)?$/);
    if (power && right(power[1])) {
      return { feedback: 'Regarde ce qui est demandé', adviceText: 'La consigne demande seulement l\'exposant.' };
    }
    const pi = plain.match(/^(.+?)[*×]?(?:π|pi)$/i);
    if (pi && right(pi[1])) {
      return { feedback: 'Regarde ce qui est demandé', adviceText: 'La consigne demande seulement le nombre écrit devant π.' };
    }
    const percent = plain.match(/^(\d+(?:[.,]\d+)?)%$/);
    if (percent && right(String(Number((Number(percent[1].replace(',', '.')) / 100).toPrecision(12))))) {
      return { feedback: 'Regarde la forme demandée', adviceText: 'La consigne ne demande pas un pourcentage : écris le nombre qui lui est égal.' };
    }
    const letters = value.toLowerCase().replace(/sqrt|pi/g, '');
    if (/[a-z]/.test(letters) && !/aucun|pas/.test(letters)) {
      return { feedback: 'Regarde la forme demandée', adviceText: 'La consigne demande d\'écrire seulement les nombres, sans lettre.' };
    }
    const parts = value.replace(/[()]/g, '').split(';');
    if (/ordre croissant|x_1 < x_2/.test(q.statement) && parts.length === 2 && engine.validateAnswer(`(${parts[1]};${parts[0]})`, q)) {
      return { feedback: 'Regarde l\'ordre demandé', adviceText: 'Écris les solutions dans l\'ordre croissant.' };
    }
    return null;
  },

  /** Exercice généré pour cette compétence, si possible d'un titre pas encore posé dans ce test ; null à défaut. */
  question(skillId, test = null) {
    const skill = this.skill(skillId);
    if (!skill) return null;
    const asked = new Set(((test && test.answers) || []).filter((a) => a.s === skillId).map((a) => a.t));
    const all = skill.sources.flatMap(([chapter, tier, ...titles]) => titles.map((title) => ({ chapter, tier, title })));
    const order = all.map((x) => [asked.has(x.title) ? 1 : 0, Math.random(), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    for (const [, , x] of order) {
      const seed = Math.floor(Math.random() * 1e12).toString(36);
      const q = this._draw(skill, x, seed);
      if (q) return Object.assign(q, { replay: { n: x.tier, k: seed, e: String(q.answer) } });
    }
    return null;
  },

  /** Même graine, même exercice : l'historique personnel des énoncés ne doit donc pas entrer en jeu. */
  _draw(skill, { chapter, tier, title }, seed) {
    const G = window.MathsGenerators;
    const shared = G._sharedHistory;
    G._sharedHistory = [];
    try {
      return G.withSeed(seed, () => G.pickByTitle(chapter, tier, title, { typed: skill.typed }));
    } finally { G._sharedHistory = shared; }
  },

  /** Réponse à garder dans le test ; ratée, elle emporte de quoi revoir la question. */
  record(skillId, r, q, value) {
    const a = { s: skillId, r, t: q.title };
    if (r === 'ok' || q.replay.e.length > 120) return a;
    return Object.assign(a, q.replay, r === 'ko' ? { v: String(value).trim().slice(0, 80) } : {});
  },

  /** Questions ratées d'un test, dans l'ordre où elles ont été posées ; null s'il n'y en a pas. */
  reviewOf(test) {
    const items = test.answers.filter((a) => a.k);
    return items.length ? { level: test.level, scope: test.scope, items } : null;
  },

  /** Retrouve une question ratée ; null si les exercices du site ont changé depuis. */
  replay(item) {
    const skill = this.skill(item.s);
    const source = skill && skill.sources.find(([, tier, ...titles]) => tier === item.n && titles.includes(item.t));
    const q = source && this._draw(skill, { chapter: source[0], tier: item.n, title: item.t }, item.k);
    return q && String(q.answer) === item.e ? q : null;
  }
};

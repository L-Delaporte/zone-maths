/**
 * Séance mélangée : dix questions prises dans plusieurs chapitres déjà étudiés, sans dire de quel chapitre elles viennent.
 * L'élève doit reconnaître la méthode, ce que l'entraînement par chapitre ne demande jamais. Chargé à la première ouverture.
 *
 * Reprend l'écran de question du destructeur de lacunes (js/lacunesUi.js, dont cet objet hérite) : même champ, même
 * clavier, mêmes conseils de forme. Une question compte dans son chapitre, juste ou fausse, comme une question faite
 * seul d'une réparation (recordRepairAnswer) : aucun palier ne peut être perdu.
 */
window.MathsMixRules = {
  LENGTH: 10,
  MIN_CHAPTERS: 2,

  /** Palier proposé : un palier déjà validé (jamais le 4e), sinon le premier. */
  tierFor(progress, rand = Math.random) {
    const done = Math.min(3, new Set((progress && progress.validatedTiers) || []).size);
    if (done <= 1) return 1;
    return rand() < 0.5 ? done : done - 1;
  },

  /** Priorité d'un chapitre : le plus ancien d'abord, puis le moins réussi. */
  priority(progress, now) {
    const p = progress || {};
    const days = p.lastPracticedAt ? Math.min(60, (now - p.lastPracticedAt) / 864e5) : 30;
    const marks = Object.values(p.tierWindows || {}).flat().slice(-12);
    const score = marks.length ? marks.reduce((s, c) => s + Math.max(0, c), 0) / marks.length : 0.5;
    return days / 60 + (1 - score);
  },

  /**
   * Ordre des chapitres de la séance : chacun revient à tour de rôle, jamais deux fois de suite.
   * Avec plus de chapitres que de questions, les prioritaires sont servis d'abord.
   */
  plan(ids, progressOf, now, rand = Math.random) {
    const rank = ids.map((id) => [id, this.priority(progressOf(id), now) + rand() * 0.3]).sort((a, b) => b[1] - a[1]).map(([id]) => id);
    const pool = rank.slice(0, this.LENGTH);
    const out = [];
    while (pool.length && out.length < this.LENGTH) {
      const round = pool.map((id) => [id, rand()]).sort((a, b) => a[1] - b[1]).map(([id]) => id);
      if (round.length > 1 && round[0] === out[out.length - 1]) round.push(round.shift());
      out.push(...round);
    }
    return out.slice(0, this.LENGTH);
  },

  /** Exercice à réponse saisie du chapitre, jamais d'un titre déjà posé dans la séance si possible ; null à défaut. */
  draw(chapterId, tier, asked) {
    const G = window.MathsGenerators;
    const prev = G._noRecentSave;
    G._noRecentSave = true;
    let spare = null;
    try {
      for (let t = tier; t >= 1; t--) {
        for (let k = 0; k < 60; k++) {
          let q = null;
          try { q = G.generateForChapter(chapterId, t); } catch (e) { q = null; }
          if (!q || q.type !== 'exact' || q.options || !q.statement || !q.solution) continue;
          // « Vrai » ou « oui » : deux chances sur trois de deviner, rien à reconnaître
          if (/^(vrai|faux|oui|non)$/i.test(String(q.answer).trim())) continue;
          Object.assign(q, { chapterId, tier: t, id: q.id || `${chapterId}-dyn-mix-${Date.now()}-${k}` });
          if (!asked.has(q.title)) return q;
          spare = spare || q;
        }
      }
    } finally { G._noRecentSave = prev; }
    return spare;
  }
};

window.MathsMixUi = Object.create(window.MathsLacunesUi, Object.getOwnPropertyDescriptors({
  name: 'MathsMixUi',
  modalId: 'mix-modal',
  bodyId: 'mix-body',
  _recent: {},
  _s: null, // séance en cours : { order, at, results: [{ chapter, ok, q }] }

  get R() { return window.MathsMixRules; },
  /** Ce que l'écran de question demande au « moteur » : tirage, calculatrice, conseils de forme. */
  get L() {
    return {
      question: (chapterId) => this._draw(chapterId),
      skill: (chapterId) => ({ level: this._chapter(chapterId).level, calc: !!this._current && window.MathsGenerators._ritualNeedsCalculator(this._current) }),
      shapeAdvice: (value, q) => window.MathsLacunes.shapeAdvice(value, q)
    };
  },

  _chapter(id) { return (window.MATHS_CHAPTERS || []).find((c) => c.id === id) || { id, title: id }; },
  _title(id) { const c = this._chapter(id); return this.app.frPunctuation(this.esc(c.shortTitle || c.title)); },
  _progress(id) { return (window.MathsStorage.load().chapters || {})[id] || null; },
  /** Chapitres de la classe ouverte qui ont des exercices à réponse saisie (G2bis, « quel outil ? », n'a que des choix aux deux premiers paliers). */
  _chapters() {
    return (window.MATHS_CHAPTERS || []).filter((c) => this.app.chapterInLevel(c, this._level) && !/oral|cas$|^G2bis$/.test(c.id));
  },
  _started(id) { const p = this._progress(id); return !!p && (p.attempts || 0) > 0; },

  open() {
    this._level = this.app.currentLevel;
    const saved = window.MathsStorage.getMix();
    const known = new Set(this._chapters().map((c) => c.id));
    const kept = (saved.chapters[this._level] || []).filter((id) => known.has(id));
    // Chapitres commencés depuis le dernier choix : ajoutés d'office
    this._picked = new Set([...kept, ...[...known].filter((id) => this._started(id))]);
    document.getElementById(this.modalId).style.display = 'flex';
    this.home();
  },

  home() {
    this._s = null;
    const chapters = this._chapters();
    const boxes = chapters.map((c) => `<label class="mix-chapter"><input type="checkbox" value="${this.esc(c.id)}"${this._picked.has(c.id) ? ' checked' : ''}>
      <span>${this._title(c.id)}</span></label>`).join('');
    this.show(`
      <p class="lac-kicker">${this.levelLabel(this._level)}</p>
      <h3 class="lac-title">Dix questions, plusieurs chapitres</h3>
      <p class="lac-text">Le jour du contrôle, personne ne te dit quel chapitre utiliser. Ici non plus : lis la question, choisis la méthode, puis réponds.</p>
      <fieldset class="lac-field"><legend>Chapitres déjà étudiés</legend><div class="mix-chapters">${boxes}</div></fieldset>
      <p class="field-error" id="mix-error" role="alert" hidden>Choisis au moins ${this.R.MIN_CHAPTERS} chapitres pour pouvoir les mélanger.</p>
      <div class="lac-actions">${this.btn('Commencer', 'start')}</div>`);
  },

  start() {
    const boxes = [...this.body.querySelectorAll('.mix-chapter input')];
    if (boxes.length) this._picked = new Set(boxes.filter((b) => b.checked).map((b) => b.value));
    const ids = [...this._picked];
    if (ids.length < this.R.MIN_CHAPTERS) {
      document.getElementById('mix-error').hidden = false;
      boxes[0].focus();
      return;
    }
    window.MathsStorage.updateMix((m) => { m.chapters[this._level] = ids; });
    const now = (window.MathsSeason ? window.MathsSeason.now() : new Date()).getTime();
    this._s = { order: this.R.plan(ids, (id) => this._progress(id), now), at: 0, results: [], asked: new Set() };
    this.load([...new Set(this._s.order)], ['exercices'], () => this.next());
  },

  _draw(chapterId) {
    const q = this.R.draw(chapterId, this.R.tierFor(this._progress(chapterId)), this._s.asked);
    if (q) this._s.asked.add(q.title);
    this._current = q;
    return q;
  },

  next() {
    const s = this._s;
    while (s.at < s.order.length) {
      const id = s.order[s.at];
      const total = s.order.length;
      try {
        this.ask(id, {
          head: `Question ${s.at + 1} sur ${total}`,
          note: 'Quelle méthode utiliser ?',
          bar: s.at / total,
          onAnswer: (r, q) => this._answered(id, r, q)
        });
        return;
      } catch (e) {
        // Chapitre sans question à réponse saisie : la séance continue sans lui
        console.error('[Séance mélangée]', e);
        s.order = s.order.filter((x) => x !== id);
      }
    }
    if (s.results.length) this.end();
    else this.home();
  },

  _answered(id, r, q) {
    const s = this._s;
    const gain = window.MathsAdaptiveEngine.recordRepairAnswer(q, r === 'ok');
    (this._touched = this._touched || new Set()).add(id);
    s.results.push({ chapter: id, ok: r === 'ok', q });
    s.at++;
    this.app.updateHeaderProfile();
    const last = s.at >= s.order.length;
    return {
      text: `C'était une question du chapitre <strong>« ${this._title(id)} »</strong>. ${r === 'ok' ? 'Qu\'est-ce qui t\'a mis sur la voie ?' : 'Quel mot de l\'énoncé pouvait te mettre sur la voie ?'}`,
      xp: gain.xpEarned,
      next: [last ? 'Voir mon bilan' : 'Question suivante', () => (last ? this.end() : this.next())]
    };
  },

  end() {
    const { results } = this._s;
    const good = results.filter((x) => x.ok).length;
    const ids = [...new Set(results.map((x) => x.chapter))];
    const of = (id) => results.filter((x) => x.chapter === id);
    const toWork = ids.filter((id) => of(id).some((x) => !x.ok)).sort((a, b) => of(b).filter((x) => !x.ok).length - of(a).filter((x) => !x.ok).length);
    window.MathsStorage.updateMix((m) => { m.sessions++; m.last = this.today(); });
    if (good === results.length && window.MathsConfetti) window.MathsConfetti.launch(1800);
    this.show(`<p class="lac-kicker">Séance terminée</p>
      <h3 class="lac-title">${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur ${results.length}</h3>
      <p class="lac-text">Mélanger est plus difficile que travailler un seul chapitre, et c'est ce qui aide à s'en souvenir. Reviens dans deux ou trois jours pour une autre séance.</p>
      <ul class="lac-list">${ids.map((id) => {
        const ok = of(id).filter((x) => x.ok).length;
        const n = of(id).length;
        return `<li><span aria-hidden="true">${ok === n ? '✅' : '🌱'}</span><span>${this._title(id)}<small>${ok} sur ${n}</small></span></li>`;
      }).join('')}</ul>
      ${results.some((x) => !x.ok) ? `<h4 class="lac-sub">À refaire sur ta feuille</h4>${results.filter((x) => !x.ok).map(({ chapter, q }) => `
        <section class="lac-review"><h5 class="mix-review-title">${this._title(chapter)}</h5>
          <div class="exo-body lac-statement">${this.html(q.statement)}</div>
          <details><summary>Voir la correction</summary><div class="feedback-solution-body">${this.html(window.MathsAdaptiveEngine.formatSolutionWithInitialExpr(q.statement, q.solution))}</div></details>
        </section>`).join('')}` : ''}
      <div class="lac-actions">
        ${toWork.length ? this.btn(`Retravailler : ${this._title(toWork[0])}`, 'work', [toWork[0]]) : ''}
        ${this.btn('Nouvelle séance', 'home', [], toWork.length ? 'btn-secondary' : 'btn-primary')}
        ${this.btn('Fermer', 'close', [], 'btn-secondary')}
      </div>`);
    window.MathsBadges.check();
  },

  /** Du bilan vers l'entraînement du chapitre le moins réussi. */
  work(chapterId) {
    const tier = this.R.tierFor(this._progress(chapterId));
    this.close();
    this.app.startChapterTier(chapterId, tier);
  }
}));

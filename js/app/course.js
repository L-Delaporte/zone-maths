/**
 * L'Établi des Maths — Onglet Cours.
 * Méthodes de window.MathsApp (voir js/app.js), ajoutées avant l'initialisation.
 */
Object.assign(window.MathsApp, {
  // =========================================================================
  // 2. ESPACE FICHE DE COURS SYNTHÉTIQUE
  // =========================================================================
  renderCourseView() {
    const container = document.getElementById('course-content-container');
    if (!container) return;
    const lvlLabel = this.getLevelName(this.currentLevel);

    const currentCycle = window.MathsStorage.getCycleForLevel(this.currentLevel);
    const cycleInfo = this.CYCLES[currentCycle] || { name: 'Mathématiques' };
    const course = (window.MATHS_COURSES || {})[this.currentChapterId];
    if (course && window.MathsBadges) window.MathsBadges.recordEvent('course', { chapterId: this.currentChapterId });
    const capesLesson = (window.CAPES_LESSONS || []).find(l => l.id.toLowerCase() === (this.currentChapterId || '').toLowerCase());
    if (capesLesson) {
      const isOral2 = capesLesson.id.startsWith('capes-oral2');
      const themeColor = isOral2 ? '#ec4899' : '#8b5cf6';
      const badgeText = isOral2
        ? "ÉPREUVE D'ENTRETIEN (ORAL 2) • ÉTHIQUE PROFESSIONNELLE & VALEURS DE LA RÉPUBLIQUE"
        : capesLesson.complement
          ? "COMPLÉMENT DISCIPLINAIRE (NIVEAU LICENCE) • CONCOURS DE L'ENSEIGNEMENT"
          : "LEÇON DISCIPLINAIRE (ORAL 1) • CONCOURS DE L'ENSEIGNEMENT";

      container.innerHTML = `
        <div class="course-sheet-header">
          <div class="course-header-titles">
            <span class="badge-tag" style="background:${themeColor}; color:#fff; font-weight:800; font-size:0.75rem; padding:3px 10px; border-radius:12px; margin-bottom:0.5rem; display:inline-block;">${badgeText}</span>
            <h3 class="course-sheet-title">${capesLesson.num} : ${capesLesson.title}</h3>
            <div style="color:var(--text-muted); font-size:0.9rem; font-weight:600; margin-top:0.25rem;">Domaine : ${capesLesson.domain} • Niveau : ${capesLesson.level}</div>
          </div>
          <div class="course-header-actions">
            <button class="btn-secondary no-print course-print-btn" data-click="print" title="Imprimer la leçon"><span style="margin-right: 0.35rem;" aria-hidden="true">🖨️</span>Imprimer la fiche</button>
            <img src="assets/logo-96.png" alt="" class="course-header-logo" width="48" height="48" />
          </div>
        </div>

        <div class="course-card course-objectives">
          <h3>${isOral2 ? '🎯 1. Textes Officiels & Cadre Institutionnel' : '🎯 1. Pré-requis & Cadre Mathématique Formel'}</h3>
          <ul class="math-list">
            ${(capesLesson.prerequisites || []).map(p => `<li>${window.MathsRenderer.inlineHtml(p)}</li>`).join('')}
          </ul>
          ${isOral2 ? '' : '<p class="math-p no-print"><a href="preparer-le-capes-de-maths/">Comparer les voies et les épreuves du CAPES de maths</a></p>'}
        </div>

        ${this.renderCourseIntro(capesLesson)}

        <div class="course-card">
          <h3>${isOral2 ? '📋 2. Proposition de Plan & Synthèse Thématique' : '📋 2. Plan détaillé (exposé au tableau)'}</h3>
          <div class="course-card-body" style="display:flex; flex-direction:column; gap:1rem;">
            ${(capesLesson.plan || []).map(p => `
              <div style="background:var(--bg-subtle, #f8fafc); border-left:4px solid ${themeColor}; padding:0.9rem 1.1rem; border-radius:0 8px 8px 0;">
                <h4 style="margin:0 0 0.4rem 0; color:${themeColor}; font-size:1.02rem;">${p.part}</h4>
                ${window.MathsRenderer.markdownToHtml(p.content)}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="course-card" style="border: 2px solid ${isOral2 ? 'rgba(236, 72, 153, 0.3)' : 'rgba(139, 92, 246, 0.3)'};">
          <h3>${isOral2 ? '⚖️ 3. Cadre Juridique Fondamental & Jurisprudences de Référence' : '✍️ 3. Théorème Clé & Démonstration Complète au Tableau'}</h3>
          <div class="course-card-body">
            <div class="callout callout-info" style="margin-bottom:1rem; border-left:4px solid ${themeColor};">
              <strong style="color:${themeColor};">${capesLesson.keyTheorem.title} :</strong>
              ${window.MathsRenderer.markdownToHtml(capesLesson.keyTheorem.statement)}
            </div>
            <h5 style="margin:0.75rem 0 0.5rem 0; font-size:0.95rem; font-weight:700; color:var(--text-main);">${isOral2 ? 'Jurisprudences & fondements juridiques :' : 'Démonstration rigoureuse :'}</h5>
            <div style="background:var(--bg-surface); padding:0.85rem 1rem; border:1px solid var(--border-color); border-radius:6px; font-size:0.95rem; line-height:1.6;">
              ${window.MathsRenderer.markdownToHtml(capesLesson.keyTheorem.proof)}
            </div>
          </div>
        </div>

        <div class="course-card course-method">
          <h3>${isOral2 ? '⏱️ 4. Focus Thématiques & Études de Cas Juridiques' : '⏱️ 4. Développements Types pour l\'Oral (15 minutes)'}</h3>
          <ul class="math-list">
            ${(capesLesson.developments || []).map(d => `<li>${window.MathsRenderer.inlineHtml(d)}</li>`).join('')}
          </ul>
        </div>

        <div class="course-card" style="border-left: 4px solid #ef4444;">
          <h3>${isOral2 ? '⚠️ 5. Questions Pièges du Jury & Posture Déontologique' : '⚠️ 5. Questions Pièges Classiques & Remarques du Jury'}</h3>
          <ul class="math-list" style="color:var(--text-main);">
            ${(capesLesson.juryTips || []).map(tip => `<li><strong>Attention :</strong> ${window.MathsRenderer.inlineHtml(tip)}</li>`).join('')}
          </ul>
        </div>

        ${this.renderCourseRecap(capesLesson)}

        <div class="course-print-footer print-only">
          <span>L'Établi des Maths — Fiche ${isOral2 ? 'Oral 2' : capesLesson.complement ? 'de complément disciplinaire' : 'de Leçon Concours'} CAPES</span>
          <span>Auteur : Loïc Delaporte</span>
        </div>
      `;
      window.MathsRenderer.renderElement(container);
      this.watchFormulaOverflow(container);
      this.openDetailsForPrint();
      return;
    }

    if (!course) {
      const chMeta = (window.MATHS_CHAPTERS || []).find(c => c.id === this.currentChapterId);
      if (chMeta) {
        const isUniversity = ['L1', 'L2', 'L3', 'capes', 'agreg'].includes(this.currentLevel);
        const resourceCallout = !isUniversity ? '' : `
          <div class="callout callout-info" style="margin-top: 1.25rem; padding: 0.9rem; border-radius: 8px; background: var(--bg-hover, #f1f5f9); border-left: 4px solid var(--primary, #2563eb);">
            🎓 <strong>Ressources universitaires (${cycleInfo.name}) :</strong> Définitions formelles, théorèmes fondamentaux et méthodologie d'après les enseignements magistraux et TD de Licence de Mathématiques.
          </div>`;
        container.innerHTML = `
          <div class="course-sheet-header">
            <div class="course-header-titles">
              <h3 class="course-sheet-title">${chMeta.num} : ${chMeta.title}</h3>
            </div>
            <div class="course-header-actions">
              <button class="btn-secondary no-print course-print-btn" data-click="print" title="Imprimer le cours"><span style="margin-right: 0.35rem;" aria-hidden="true">🖨️</span>Imprimer le cours</button>
              <img src="assets/logo-96.png" alt="" class="course-header-logo" width="48" height="48" />
            </div>
          </div>
          <div class="course-card course-objectives">
            <h3><span aria-hidden="true">🎯</span> Attendus & Objectifs ${lvlLabel}</h3>
            <ul class="math-list">
              ${(chMeta.skills || []).map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div class="course-card">
            <h3><span aria-hidden="true">📖</span> Synthèse du chapitre & Notions clés</h3>
            <div class="course-card-body">
              <p class="math-p">${chMeta.description}</p>
              ${resourceCallout}
            </div>
          </div>
          <div class="course-card course-method">
            <h3><span aria-hidden="true">⚡</span> Entraînement & Automatismes</h3>
            <p class="math-p">Rends-toi dans l'onglet <strong>🎯 S'entraîner</strong> pour pratiquer les 4 paliers de difficulté ou lance un <strong>⏱️ Rituel Flash</strong> !</p>
          </div>
          <div class="course-print-footer print-only">
            <span>L'Établi des Maths</span>
            <span>Créé par Loïc Delaporte</span>
          </div>
        `;
        window.MathsRenderer.renderElement(container);
        this.watchFormulaOverflow(container);
        return;
      }
      container.innerHTML = `<p class="math-p">Fiche de cours en cours d'actualisation.</p>`;
      return;
    }

    let html = `
      <div class="course-sheet-header">
        <div class="course-header-titles">
          <h3 class="course-sheet-title">${course.title}${this.courseScopePill(course.scope)}</h3>
        </div>
        <div class="course-header-actions">
          <button class="btn-secondary no-print course-print-btn" data-click="print" title="Imprimer le cours"><span style="margin-right: 0.35rem;" aria-hidden="true">🖨️</span>Imprimer le cours</button>
          <img src="assets/logo-96.png" alt="" class="course-header-logo" width="48" height="48" />
        </div>
      </div>
    `;

    html += this.renderCourseIntro(course);

    // Objectifs et plan : repliés sur téléphone, pour arriver plus vite au cours
    const folded = window.matchMedia && window.matchMedia('(max-width: 600px)').matches ? '' : ' open';
    if (course.objectives && course.objectives.length) {
      html += `
        <details class="course-card course-objectives course-fold course-details-print"${folded}>
          <summary><h3><span aria-hidden="true">🎯</span> ${course.intro ? 'Objectifs' : `Attendus de fin de cycle & Objectifs ${lvlLabel}`}</h3></summary>
          <ul class="math-list">
            ${course.objectives.map(o => `<li>${window.MathsRenderer.inlineHtml(o)}</li>`).join('')}
          </ul>
        </details>
      `;
    }

    // Notions et Propriétés
    if (course.keyPoints && course.keyPoints.length) {
      if (course.intro && course.keyPoints.length > 3) {
        html += `
          <nav aria-label="Plan du cours" class="no-print"><details class="course-card course-toc course-fold"${folded}>
            <summary><h3><span aria-hidden="true">🗺️</span> Plan du cours <span class="course-toc-count">(${course.keyPoints.length} parties)</span></h3></summary>
            <div class="course-toc-links">${course.keyPoints.map((kp, i) => `<button type="button" data-click="MathsApp.scrollToCourseSection" data-args='["kp-${i}"]'>${window.MathsRenderer.inlineHtml(kp.title)}</button>`).join('')}${(course.methods || []).length ? '<button type="button" data-click="MathsApp.scrollToCourseSection" data-args=\'["methodes"]\'>Méthodes</button>' : ''}${(course.recap || []).length ? '<button type="button" data-click="MathsApp.scrollToCourseSection" data-args=\'["retenir"]\'>À retenir</button>' : ''}</div>
          </details></nav>
        `;
      }
      course.keyPoints.forEach((kp, i) => {
        html += `
          <div class="course-card" id="course-kp-${i}">
            <h3>${window.MathsRenderer.inlineHtml(kp.title)}${this.courseScopePill(kp.scope)}</h3>
            <div class="course-card-body">${window.MathsRenderer.markdownToHtml(kp.content)}</div>
          </div>
        `;
      });
    }

    // Méthodes pas-à-pas
    if (course.methods && course.methods.length) {
      course.methods.forEach((m, i) => {
        html += `
          <div class="course-card course-method"${i ? '' : ' id="course-methodes"'}>
            <h3><span aria-hidden="true">⚡</span> ${window.MathsRenderer.inlineHtml(m.title)}</h3>
            <div class="method-example"><strong>Exemple :</strong> ${window.MathsRenderer.markdownToHtml(m.example)}</div>
            ${window.MathsRenderer.stepsHtml(m.steps)}
          </div>
        `;
      });
    }

    html += this.renderContestSections(course);

    // Pièges à éviter
    if (course.traps && course.traps.length) {
      html += `
        <div class="course-card course-traps">
          <h3><span aria-hidden="true">⚠️</span> Pièges fréquents</h3>
          <ul>
            ${course.traps.map(t => `<li>${window.MathsRenderer.markdownToHtml(t)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    html += this.renderCourseRecap(course);

    // Mode Cartes Flash / Mémorisation active
    if (course.flashcards && course.flashcards.length) {
      html += `
        <div class="course-flashcards-section">
          <div class="flashcards-header">
            <div>
              <h3><span aria-hidden="true">🗂️</span> Flashcards de révision</h3>
              <span class="flashcards-subtitle">Réponds de tête, puis vérifie.</span>
            </div>
            <button class="btn-primary btn-sm-flashcards" data-click="MathsApp.openFlashcardsModal" data-args='["${this.currentChapterId}"]' style="margin-left:auto;">
              🚀 S'entraîner avec ces cartes
            </button>
          </div>
          <div class="flashcards-grid">
            ${course.flashcards.map((fc, idx) => `
              <div class="flashcard-card" id="flashcard-card-${idx}">
                <span class="flashcard-pill">Flashcard #${idx + 1}</span>
                <div class="flashcard-question-text">${window.MathsRenderer.markdownToHtml(fc.q)}</div>
                <div class="flashcard-answer-box" id="flashcard-ans-${idx}" style="display: none;">
                  <strong>Réponse :</strong>
                  <div>${window.MathsRenderer.markdownToHtml(fc.a)}</div>
                </div>
                <button class="flashcard-btn-action" data-click="MathsApp.toggleFlashcard" data-args='[${idx}]'>
                  👁️ Révéler la réponse
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    html += `
      <div class="course-cta-box">
        <p>Place aux exercices, en quatre paliers progressifs.</p>
        <button class="btn-primary" data-click="MathsApp.switchTab" data-args='["train"]'>Lancer l'entraînement adaptatif 🎯</button>
      </div>
      <div class="course-print-footer print-only">
        <span>L'Établi des Maths</span>
        <span>Créé par Loïc Delaporte</span>
      </div>
    `;

    container.innerHTML = html;
    window.MathsRenderer.renderElement(container);
    this.watchFormulaOverflow(container);
    this.openDetailsForPrint();
  },

  /** Mention d'un chapitre ou d'une partie propre à l'agrégation externe (champ scope) */
  courseScopePill(scope) {
    return scope === 'externe' ? ' <span class="course-scope-pill">Externe</span>' : '';
  },

  /**
   * Agrégation : développements démontrés, affirmations vraies ou fausses et questions du jury
   * (course.developments, trueFalse, juryQuestions). Preuves et réponses sont repliées, puis dépliées à l'impression.
   */
  renderContestSections(course) {
    const md = (s) => window.MathsRenderer.markdownToHtml(s);
    const lessonList = (label, list) => (!list || !list.length ? '' : `<li><strong>${label} :</strong> ${list.map((l) => `<span class="course-lesson-ref">${l.n}. ${l.t}</span>`).join(' ; ')}</li>`);
    const lookup = (course.lessonIndex || []).map((g) => `
      <div class="course-card course-lesson-index">
        <h3><span aria-hidden="true">🧭</span> ${g.title}</h3>
        ${g.intro ? md(g.intro) : ''}
        ${g.lessons.map((l) => `
          <details class="course-details">
            <summary>${l.n}. ${l.t}</summary>
            <div class="course-details-body"><ul>${l.items.map((d) => `<li><a href="?chapitre=${d.id}&amp;onglet=cours">${d.num}</a> : ${d.title}</li>`).join('')}</ul></div>
          </details>`).join('')}
      </div>`).join('');
    const devs = (course.developments || []).map((d, i) => `
      <div class="course-card course-development">
        <h3><span aria-hidden="true">🎓</span> Développement ${i + 1} : ${d.title}${this.courseScopePill(d.scope)}</h3>
        <div class="course-card-body">${md(d.statement)}</div>
        <details class="course-details">
          <summary>Démonstration rédigée</summary>
          <div class="course-details-body">${md(d.proof)}</div>
        </details>
        ${d.tips && d.tips.length ? `<details class="course-details"><summary>Conseils pour l'oral</summary><div class="course-details-body"><ul>${d.tips.map((t) => `<li>${md(t)}</li>`).join('')}</ul></div></details>` : ''}
        ${d.lessons ? `<details class="course-details"><summary>Leçons où le proposer</summary><div class="course-details-body"><ul>${lessonList('Externe 2027', d.lessons.externe)}${lessonList('Interne', d.lessons.interne)}</ul></div></details>` : ''}
      </div>`).join('');
    const tf = (course.trueFalse || []).length ? `
      <div class="course-card course-truefalse">
        <h3><span aria-hidden="true">⚖️</span> Vrai ou faux ? Décidez, justifiez, puis vérifiez</h3>
        ${course.trueFalse.map((x) => `
          <details class="course-details">
            <summary>${x.q}</summary>
            <div class="course-details-body"><p class="math-p"><strong>${x.v ? 'Vrai.' : 'Faux.'}</strong></p>${md(x.a)}</div>
          </details>`).join('')}
      </div>` : '';
    const jury = (course.juryQuestions || []).length ? `
      <div class="course-card course-jury">
        <h3><span aria-hidden="true">💬</span> Questions que le jury peut poser</h3>
        ${course.juryQuestions.map((x) => `
          <details class="course-details">
            <summary>${x.q}</summary>
            <div class="course-details-body">${md(x.a)}</div>
          </details>`).join('')}
      </div>` : '';
    return lookup + devs + tf + jury;
  },

  /** À l'impression, toutes les parties repliées du cours (démonstrations, questions) sont dépliées. */
  openDetailsForPrint() {
    if (!this._detailsPrintReady) {
      this._detailsPrintReady = true;
      let opened = [];
      window.addEventListener('beforeprint', () => {
        opened = Array.from(document.querySelectorAll('details.course-details:not([open]), details.course-details-print:not([open])'));
        opened.forEach((d) => { d.open = true; });
      });
      window.addEventListener('afterprint', () => {
        opened.forEach((d) => { d.open = false; });
        opened = [];
      });
    }
  },

  /** « En bref » : la question du chapitre (course.intro) et les chapitres utiles (course.prerequis : [{ id, pour }]) */
  renderCourseIntro(course) {
    if (!course.intro) return '';
    const chapters = window.MATHS_CHAPTERS || [];
    const needs = (course.prerequis || []).map((p) => {
      const ch = chapters.find((c) => c.id === p.id);
      return `<li>${ch ? `<a href="?chapitre=${p.id}&amp;onglet=cours">${ch.shortTitle || ch.title}</a>${p.pour ? ' : ' : ''}` : ''}${p.pour ? window.MathsRenderer.inlineHtml(p.pour) : ''}</li>`;
    }).join('');
    return `
      <div class="course-card course-intro">
        <h3><span aria-hidden="true">💡</span> En bref</h3>
        <div class="course-card-body">${window.MathsRenderer.markdownToHtml(course.intro)}${needs ? `<p class="course-needs-title"><strong>À savoir avant de commencer</strong></p><ul class="math-list">${needs}</ul>` : ''}</div>
      </div>
    `;
  },

  /** « À retenir » : l'essentiel du chapitre en quelques lignes (course.recap) */
  renderCourseRecap(course) {
    if (!course.recap || !course.recap.length) return '';
    return `
      <div class="course-card course-recap" id="course-retenir">
        <h3><span aria-hidden="true">📌</span> À retenir</h3>
        <ul class="math-list">${course.recap.map((r) => `<li>${window.MathsRenderer.inlineHtml(r)}</li>`).join('')}</ul>
      </div>
    `;
  },

  /** Plan du cours : défilement jusqu'à une partie */
  scrollToCourseSection(name) {
    const target = document.getElementById(`course-${name}`);
    if (target) target.scrollIntoView({ behavior: this.scrollBehavior(), block: 'start' });
  },

  /** Fondu au bord des formules plus larges que l'écran : il signale qu'il reste à faire défiler. */
  watchFormulaOverflow(container) {
    if (this.formulaObserver) this.formulaObserver.disconnect();
    const blocks = Array.from(container.querySelectorAll('.katex-display'));
    const update = (el) => {
      const hidden = getComputedStyle(el).overflowX === 'visible' ? 0 : el.scrollWidth - el.clientWidth;
      el.classList.toggle('scroll-more-right', hidden > 1 && el.scrollLeft < hidden - 1);
      el.classList.toggle('scroll-more-left', hidden > 1 && el.scrollLeft > 1);
    };
    // Observateur : la formule est mesurée aussi quand l'onglet Cours devient visible
    this.formulaObserver = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => entries.forEach((e) => update(e.target))) : null;
    blocks.forEach((el) => {
      el.addEventListener('scroll', () => update(el), { passive: true });
      if (this.formulaObserver) this.formulaObserver.observe(el);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => blocks.forEach(update));
  },

  toggleFlashcard(idx) {
    const ansBox = document.getElementById(`flashcard-ans-${idx}`);
    const card = document.getElementById(`flashcard-card-${idx}`);
    if (!ansBox || !card) return;
    const btn = card.querySelector('.flashcard-btn-action');
    const isHidden = ansBox.style.display === 'none';
    ansBox.style.display = isHidden ? 'block' : 'none';
    if (btn) {
      btn.innerHTML = isHidden ? '🙈 Masquer la réponse' : '👁️ Révéler la réponse';
    }
    if (isHidden) {
      if (window.MathsAudio) window.MathsAudio.playHint();
      window.MathsRenderer.renderElement(ansBox);
    }
  },
});

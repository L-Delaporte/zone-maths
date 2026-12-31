/**
 * L'Établi des Maths — Entraînement adaptatif : exercice, paliers, saisie, correction, célébrations.
 * Méthodes de window.MathsApp (voir js/app.js), ajoutées avant l'initialisation.
 */
Object.assign(window.MathsApp, {
  // =========================================================================
  // 1. ESPACE ENTRAÎNEMENT ADAPTATIF (ZONE OPTIMALE / ZPD)
  // =========================================================================
  /**
   * Exercices en plein écran : en-tête, bannière du chapitre, onglets et pied de page masqués (classe exo-focus
   * sur <body>, css/style.css), plus le plein écran du navigateur quand il existe.
   * Sur iPad, la classe seule : Safari quitte son plein écran ou affiche un avertissement dès qu'on tape au clavier.
   * Le bouton « Quitter » est hors de l'exercice (#btn-exo-quit, posé sur <body>) : il reste à l'écran quand la page
   * défile, pendant un chargement et après un échec.
   */
  setExerciseFocus(on) {
    const active = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    // Le diaporama a son propre plein écran et son propre bouton
    const diapo = () => { const m = document.getElementById('diaporama-modal'); return !!m && m.classList.contains('diapo-fullscreen'); };
    const leave = () => {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (active() && !diapo() && exit) Promise.resolve(exit.call(document)).catch(() => {});
    };
    if (document.body.classList.contains('exo-focus') === on) {
      if (!on && this._exoFocusBound) leave(); // page déjà normale, navigateur resté en plein écran
      return;
    }
    document.body.classList.toggle('exo-focus', on);
    const btn = document.getElementById('btn-exo-focus');
    if (btn) btn.outerHTML = this._exoFocusButton();
    const quit = document.getElementById('btn-exo-quit');
    if (quit) quit.remove();
    if (on) {
      document.body.insertAdjacentHTML('beforeend', '<button id="btn-exo-quit" class="btn-secondary btn-sm" type="button" data-click="MathsApp.exitExerciseFocus" title="Quitter le plein écran" aria-label="Quitter le plein écran">✕ <span>Quitter</span></button>');
    }
    if (!this._exoFocusBound) {
      this._exoFocusBound = true;
      // Sortie décidée par le navigateur (Échap, geste retour) : la page reprend son affichage normal.
      // Plein écran accordé après que l'élève l'a déjà quitté (double appui) : on en ressort.
      const sync = () => {
        if (!active()) this.setExerciseFocus(false);
        else if (!document.body.classList.contains('exo-focus')) leave();
      };
      document.addEventListener('fullscreenchange', sync);
      document.addEventListener('webkitfullscreenchange', sync);
    }
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    const root = document.documentElement;
    const request = on && !ios && !active() && (root.requestFullscreen || root.webkitRequestFullscreen);
    if (request) Promise.resolve(request.call(root)).catch(() => {});
    if (!on) leave();
    window.scrollTo(0, 0);
  },

  /** Bouton du plein écran, en haut à droite de l'exercice (redessiné à chaque question). */
  _exoFocusButton() {
    const on = document.body.classList.contains('exo-focus');
    const label = on ? 'Quitter le plein écran' : 'Plein écran';
    const title = on ? label : 'N\'afficher que les exercices, sur tout l\'écran';
    return `<button id="btn-exo-focus" class="btn-secondary btn-sm exo-focus-btn" type="button" data-click="MathsApp.toggleExerciseFocus" title="${title}" aria-label="${label}">${on ? '✕ <span>Quitter</span>' : '⛶ <span>Plein écran</span>'}</button>`;
  },

  toggleExerciseFocus() {
    if (document.body.classList.contains('exo-focus')) this.exitExerciseFocus();
    else this.setExerciseFocus(true);
  },

  /** Sortie demandée par l'élève. Le plein écran de la touche F11 ne peut pas être quitté par une page : on le dit. */
  exitExerciseFocus() {
    this.setExerciseFocus(false);
    setTimeout(() => {
      const native = document.fullscreenElement || document.webkitFullscreenElement;
      const installed = window.matchMedia('(pointer: coarse)').matches; // tablette, téléphone : pas de touche F11
      if (!native && !installed && window.matchMedia('(display-mode: fullscreen)').matches) {
        this.showToast('Le navigateur est encore en plein écran : appuie sur la touche <strong>F11</strong> (ou <strong>Fn + F11</strong>) pour en sortir.', 8000);
      }
    }, 700);
  },

  /**
   * Aide à la saisie : exemple dans le champ vide et rappel d'écriture en dessous. Une ligne, selon la forme attendue
   * (nombre, coordonnées, intervalle…), sans rien dire de la réponse : ni sa valeur, ni qu'il n'y a « aucune » solution.
   */
  answerFieldHelp(exercise, level) {
    const answer = String(exercise.answer || '').trim();
    const statement = String(exercise.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, '');
    const vous = ['capes', 'crpe', 'agreg'].includes(level); // les pages de concours vouvoient
    const write = vous ? 'Écrivez' : 'Écris';
    const accepted = [answer].concat(Array.isArray(exercise.acceptedAnswers) ? exercise.acceptedAnswers.map(String) : []).join(' ');
    // Consigne de saisie déjà écrite en italique dans l'énoncé (« Saisir un nombre entier. ») : l'aide ne la répète pas
    const order = (statement.match(/(?:^|[^*])\*((?:Saisir|Écrire|Donner) [^*]+)\*(?!\*)/) || [])[1] || '';
    const told = /entier|décimal|fraction|exemple|arrondi|numéro|sans unité|sous la forme|nombre seul|symbole|couple|\(/i.test(order);
    // √ et π ne sont rappelés que si l'énoncé en parle ou si la réponse en contient
    const pi = /π/.test(accepted) || (!told && /\\pi\b|π|radian/i.test(statement));
    const root = /√/.test(accepted) || (!told && /\\sqrt|√|valeur exacte|racine carrée/i.test(statement));
    // Exemples montrés : toujours les mêmes pour un énoncé, jamais une bonne réponse
    const right = (x) => window.MathsAdaptiveEngine.validateAnswer(x, exercise);
    let rank = 0;
    for (let i = 0; i < statement.length; i++) rank = (rank * 31 + statement.charCodeAt(i)) % 9973;
    const sample = (...list) => { const s = list[rank % list.length]; return right(s) ? list.find((x) => !right(x)) || s : s; };
    const fixed = (...list) => list.find((x) => !right(x)) || list[0]; // le premier, sauf s'il est la réponse
    const inRoot = sample('3√2', '2√5'), inPi = sample('3π/4', '2π/5', '5π/3');
    const sqrtPi = (root ? ` Racine : <code>${inRoot}</code> ou <code>${inRoot.replace(/√(.)/, 'sqrt($1)')}</code>.` : '') + (pi ? ` π : <code>${inPi}</code> ou <code>${inPi.replace('π', 'pi')}</code>.` : '');
    const own = this._ownPlaceholder(exercise.placeholder, vous);
    const help = (placeholder, tip) => ({ placeholder: own || placeholder, tip: tip ? `💡 ${tip}` : '' });
    const signs = told && /√|sqrt|π/.test(order) ? '' : sqrtPi.trim(); // √ et π, seule précision utile quand la consigne est déjà donnée
    const neutral = vous ? 'Votre réponse…' : 'Ta réponse…';
    const int = () => sample('12', '15', '24'), dec = () => sample('2,5', '1,8', '0,6'), quo = () => sample('3/4', '5/8', '7/3'), pair = () => sample('(3;5)', '(4;7)', '(2;9)');

    switch (exercise.answerType) {
      case 'factorisation': {
        const v = window.MathsAdaptiveEngine.exprLetter(answer) || 'x', ex = fixed(`3(${v}-2)(2${v}+5)`, `5(${v}+1)(3${v}-4)`);
        return help(`Ex. : ${ex}`, `${write} un produit : <code>${ex}</code> ; un carré s'écrit <code>${fixed(`(${v}+1)^2`, `(${v}-4)^2`)}</code> ; le signe × est facultatif.`);
      }
      case 'developpement': {
        // Lettre de l'expression attendue (x, n pour une suite, X pour un polynôme formel, ou une autre)
        const v = window.MathsAdaptiveEngine.exprLetter(answer) || (/n/.test(answer) ? 'n' : /X/.test(answer) ? 'X' : 'x');
        const ex = fixed({ n: '3n^2-2n+5', X: 'X^2-3X+2' }[v] || `6${v}^2+11${v}-4`, `2${v}^2-5${v}+3`);
        const withFrac = answer.includes('/') || !['6eme', '5eme', '4eme', '3eme'].includes(level);
        return help(`Ex. : ${ex}`, `${write} l'expression sans parenthèses : <code>${ex}</code> ; ${right(`${v}^2`) ? `un cube s'écrit <code>${v}^3</code>` : `un carré s'écrit <code>${v}^2</code>`}.`
          + (withFrac ? ` Coefficient fractionnaire : <code>2/3${v}</code> ou <code>(2/3)${v}</code>.` : ''));
      }
      case 'equationDroite': {
        const ex = fixed('y=-2/3x+5', 'y=-3/4x+2');
        return help(`Ex. : ${ex}`, `${write} l'équation sous la forme <code>${fixed('y=3x-2', 'y=4x+1')}</code> ou <code>${ex}</code> (fraction irréductible) ; le « y = » est facultatif.`);
      }
      case 'intervalle':
        return help(`Ex. : ${fixed(']-∞;-7]U[12;+∞[', ']-∞;-8]U[11;+∞[')}`, `${write} les crochets : <code>${fixed('[-7;12[', '[-8;11[')}</code> ; réunion : <code>U</code> ; infini : <code>inf</code> ou <code>∞</code> ; ensemble vide : <code>aucune</code>.${pi ? ' π : <code>pi</code>.' : ''}`);
      case 'lettres': {
        const given = (statement.match(/Écrire leurs lettres, par exemple ([A-H]+)/) || [])[1]; // consigne déjà dans l'énoncé
        if (given) return help(`Ex. : ${given}`, 'L\'ordre des lettres ne compte pas.');
        const ex = sample('ACD', 'BD', 'AB');
        return help(`Ex. : ${ex}`, `${write} toutes les lettres qui conviennent, par exemple <code>${ex}</code> ; l'ordre ne compte pas.`);
      }
      case 'canonique':
        return help(`Ex. : ${fixed('2(x-3)^2-5', '3(x-4)^2-7')}`, `${write} la forme <code>a(x-α)^2+β</code>, par exemple <code>${fixed('2(x-3)^2-5', '3(x-4)^2-7')}</code> ou <code>${fixed('-(x+1)^2+4', '-(x+2)^2+6')}</code>.`);
      default:
    }
    // « Aucune » est une réponse possible : même aide quelle que soit la réponse, l'énoncé dit comment l'écrire
    if (/aucune?\b/i.test(answer) || /[«"“]\s*aucune?\s*[»"”]/i.test(statement)) return help(neutral, order ? signs : `${write} la réponse sous la forme demandée dans l'énoncé.${sqrtPi}`);
    if (/^(vrai|faux)$/i.test(answer)) return help('vrai ou faux', `${write} <code>vrai</code> ou <code>faux</code>.`);
    if (/^(oui|non)$/i.test(answer)) return help('oui ou non', `${write} <code>oui</code> ou <code>non</code>.`);
    if (/^[A-H]{3,}$/.test(answer) && /ordre/i.test(statement)) {
      const ex = sample('BDAC', 'CADB', 'DBCA');
      return help(`Ex. : ${ex}`, told ? '' : `${write} les lettres dans l'ordre, par exemple <code>${ex}</code>.`);
    }
    if (/^[A-Z]{2,4}$/.test(answer)) return help(`Ex. : ${sample('RST', 'KLM', 'UVW')}`, `${write} seulement les lettres du nom demandé.`);
    if (/^[a-zà-ÿ' -]{2,}$/i.test(answer)) return help('En toutes lettres', `${write} la réponse en toutes lettres.`);
    if (answer.includes(';') || (answer.startsWith('(') && answer.endsWith(')'))) {
      if (told && /\(/.test(order)) return help(`Ex. : ${pair()}`, signs);
      return /coordonn|image d|milieu|sommet/i.test(statement)
        ? help(`Ex. : ${pair()}`, `${write} les coordonnées entre parenthèses, séparées par un point-virgule : <code>${pair()}</code>.${sqrtPi}`)
        : help(`Ex. : ${pair()}`, `${write} les valeurs ${/ordre ne compte pas|n'importe quel ordre|peu importe l'ordre/i.test(statement) ? 'dans n\'importe quel ordre' : 'dans l\'ordre demandé'}, séparées par un point-virgule : <code>${pair()}</code>.${sqrtPi}`);
    }
    if (/10\^/.test(answer)) return help(`Ex. : ${/\*/.test(answer) ? sample('4,2*10^5', '3,6*10^4') : sample('10^3', '10^7')}`, `L'exposant s'écrit après <code>^</code> : <code>${sample('10^-3', '10^-5')}</code> ; le signe × : <code>*</code> ou <code>x</code>.`);
    if (/^[-−+]?\d/.test(answer) || /[√π]/.test(answer)) {
      const shape = `Ex. : ${/[√π]/.test(answer) ? `${inRoot} ou ${inPi}` : answer.includes('/') ? quo() : /[.,]/.test(answer) ? dec() : int()}`;
      if (told) return help(shape, signs);
      const negative = sample('-4', '-7');
      if (/entier/i.test(own) && !/fraction/i.test(own)) return help(own, `${write} un nombre entier, par exemple <code>${int()}</code>${level === '6eme' ? '' : ` ou <code>${negative}</code>`}.`);
      const samples = level === '6eme' ? `<code>${int()}</code>, <code>${dec()}</code> ou <code>${quo()}</code>` : `<code>${int()}</code>, <code>${negative}</code>, <code>${dec()}</code> ou <code>${sample('13/7', '11/6')}</code>`;
      // « Irréductible » relève du cycle 4 : en 6e, on parle de fraction simplifiée au maximum
      const reduced = !answer.includes('/') || exercise.acceptUnreduced ? '' : level === '6eme' ? ' Simplifie la fraction au maximum.' : ` ${vous ? 'Donnez' : 'Donne'} la fraction irréductible.`;
      return help(shape, `${write} un nombre : ${samples}.${reduced}${sqrtPi}`);
    }
    return help(neutral, order ? signs : `${write} la réponse sous la forme demandée dans l'énoncé.${sqrtPi}`);
  },

  /** Texte du champ vide choisi par l'exercice (« Numéro de la ligne », « (a ; b) ») ; un exemple chiffré est ignoré : il pourrait être la réponse. */
  _ownPlaceholder(text, vous) {
    const t = String(text || '').trim();
    if (!t || (/\d/.test(t) && !/^\d+ lettres$/.test(t)) || /^(Ex\b|Ta réponse|Votre réponse|La réponse$)/i.test(t)) return '';
    return vous ? t : t.replace(/^Votre\b/, 'Ta');
  },

  renderTrainingView() {
    const engine = window.MathsAdaptiveEngine;
    const activeChapLevel = this.getCurrentChapterLevel();
    const exercise = engine ? engine.state.currentExercise : null;
    const focused = document.activeElement;
    const focusInFeedback = !!focused && (focused.id === 'btn-next-exercise' || !!focused.closest('#exercise-input-zone, #exercise-feedback-zone'));

    // 1. Mise à jour de la jauge ZPD, des paliers et de la maîtrise
    this.renderZpdGauge();
    this.updateChapterMasteryUI(this.currentChapterId);

    // Paliers boutons (gestion des déblocages et choix de palier)
    this.renderTierButtons();
    this.renderTierProgressPanel();

    // 2. Affichage de l'exercice
    const container = document.getElementById('exercise-statement-box');
    const interactionContainer = document.getElementById('exercise-input-zone');
    const feedbackContainer = document.getElementById('exercise-feedback-zone');

    if (!exercise) {
      if (engine && typeof engine.nextExercise === 'function') {
        try {
          const fallbackExo = engine.nextExercise();
          if (fallbackExo) {
            this.renderTrainingView();
            return;
          }
        } catch (err) {
          console.error("Erreur lors de la génération de l'exercice :", err);
        }
      }
      if (container) container.innerHTML = `<p class="math-p">Aucun exercice disponible pour ce chapitre.</p>`;
      return;
    }

    this._shownExercise = { exercise, chapterId: this.currentChapterId };

    // Énoncé
    if (container) {
      // Cadre de fête autour des questions du palier saisonnier (houx, voir css/style.css)
      const workspace = container.closest('.exercise-workspace-box');
      if (workspace) workspace.classList.toggle('is-season-exo', !!exercise.seasonEvent);
      container.innerHTML = `
        <div class="exo-header-bar">
          ${exercise.seasonEvent && window.MathsEvents && window.MathsEvents.get(exercise.seasonEvent)
            ? `<span class="exo-tier-tag tier-season">${(p => `${p.icon} ${this.escapeHtml(p.label)}`)(window.MathsEvents.get(exercise.seasonEvent).palier)}</span>`
            : `<span class="exo-tier-tag tier-${exercise.tier}${exercise.isReview ? ' is-review' : ''}">${exercise.isReview ? '🔁 Rappel · ' : ''}<span class="tier-tag-long">Palier ${exercise.tier} : ${this.getTierName(exercise.tier, activeChapLevel)}</span><span class="tier-tag-short">${this.getTierButtonLabel(exercise.tier, activeChapLevel)}</span></span>`}
          ${exercise.sharedRank ? `<span class="exo-skill-tag">👥 Série commune · question ${exercise.sharedRank}</span>` : ''}
          <h3 class="exo-title">${this.frPunctuation(String(exercise.title || ''))}</h3>
          <span class="exo-header-right">${exercise.skill ? `<span class="exo-skill-tag">${exercise.skill}</span>` : ''}${this._exoFocusButton()}</span>
        </div>
        <div class="exo-body">${window.MathsRenderer.markdownToHtml(exercise.statement)}</div>
      `;
      window.MathsRenderer.renderElement(container);
      this.prepareMistakeNotes();
    }

    // Zone de saisie / Interaction
    if (interactionContainer) {
      this.dockAnswerControls(null);
      interactionContainer.innerHTML = '';
      this.case3State = null;
      this.orderState = null;
      if (exercise.type === 'case3') {
        // Étude de cas en trois étapes : une étape active à la fois, un seul essai par étape
        if (!exercise._case3Shuffled && engine && typeof engine.shuffleCase3 === 'function') engine.shuffleCase3(exercise);
        this.case3State = { step: 0, picks: [] };
        this.renderCase3Steps(exercise);
      } else if (exercise.type === 'order') {
        this.orderState = { order: exercise.orderSteps.map((_, i) => i + 1), locked: false };
        this.renderOrderSteps(exercise);
      } else if (exercise.type === 'mcq') {
        // Normalisation défensive choices -> options
        if (!exercise.options && exercise.choices) exercise.options = exercise.choices;
        if (exercise.correctIndex === undefined && exercise.options && exercise.answer) {
          const idx = exercise.options.indexOf(exercise.answer);
          if (idx === -1) console.error('QCM sans bonne réponse identifiable :', exercise.id || exercise.statement);
          else exercise.correctIndex = idx;
        }
        if (!exercise.options) exercise.options = [];
        // Mélange défensif : la bonne réponse ne doit jamais être prévisible (toujours en A)
        if (!exercise._mcqShuffled && engine && typeof engine.shuffleMcq === 'function') {
          engine.shuffleMcq(exercise);
          if (exercise.options[exercise.correctIndex] !== undefined) exercise.answer = exercise.options[exercise.correctIndex];
        }

        // Affichage QCM
        const mcqBox = document.createElement('div');
        mcqBox.className = 'mcq-options-grid';
        mcqBox.setAttribute('role', 'group');
        mcqBox.setAttribute('aria-label', 'Choix de la réponse');
        mcqBox.setAttribute('aria-describedby', 'exercise-statement-box');

        exercise.options.forEach((opt, idx) => {
          const btn = document.createElement('button');
          btn.className = 'mcq-opt-btn';
          btn.type = 'button';
          btn.setAttribute('data-index', idx);
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', `Réponse ${String.fromCharCode(65 + idx)} : ${this.spokenOption(opt)}`);
          btn.innerHTML = `
            <span class="mcq-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="mcq-text">${this.optionHtml(opt)}</span>
          `;
          btn.addEventListener('click', () => {
            document.querySelectorAll('.mcq-opt-btn').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('selected');
            btn.setAttribute('aria-pressed', 'true');
            this.selectedMcqAnswer = idx;
            this.clearAnswerError();
          });
          mcqBox.appendChild(btn);
        });

        // Raccourcis clavier guide
        if (this.shortcutsEnabled()) {
          const kbdHint = document.createElement('div');
          kbdHint.className = 'kbd-hint';
          kbdHint.innerHTML = `<kbd class="kbd-badge">A</kbd> à <kbd class="kbd-badge">${String.fromCharCode(64 + Math.max(2, exercise.options.length))}</kbd> pour choisir, <kbd class="kbd-badge">Entrée</kbd> pour valider, <kbd class="kbd-badge">H</kbd> pour un indice`;
          mcqBox.appendChild(kbdHint);
        }

        interactionContainer.appendChild(mcqBox);
        window.MathsRenderer.renderElement(mcqBox);
        this.selectedMcqAnswer = null;

      } else {
        // Saisie exacte (input text avec preview KaTeX)
        const inputWrapper = document.createElement('div');
        inputWrapper.className = 'exact-input-wrapper';

        const { placeholder: safePlaceholder, tip: inputTip } = this.answerFieldHelp(exercise, this.getCurrentChapterLevel());

        inputWrapper.innerHTML = `
          <div class="input-row">
            <label class="sr-only" for="math-user-input">Ta réponse</label>
            <input type="text" id="math-user-input" class="math-text-input" placeholder="${safePlaceholder}" autocomplete="off" aria-describedby="exercise-statement-box" />
            <div id="math-preview-badge" class="math-preview-badge" style="display:none;"></div>
          </div>
          <div class="input-tip-row">
            ${inputTip ? `<p class="input-tip">${inputTip}</p>` : ''}
            ${this.shortcutsEnabled() ? `<div class="kbd-hint"><kbd class="kbd-badge">Entrée</kbd> pour valider, <kbd class="kbd-badge">H</kbd> pour un indice</div>` : ''}
          </div>
        `;
        interactionContainer.appendChild(inputWrapper);
        this.dockAnswerControls(inputWrapper);

        const inputField = inputWrapper.querySelector('#math-user-input');
        this.applyMathKeyboardMode(inputField);
        const previewBadge = inputWrapper.querySelector('#math-preview-badge');

        inputField.addEventListener('input', () => {
          window.MathsRenderer.renderPreview(inputField.value, previewBadge);
          this.clearAnswerError();
        });

        inputField.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            // Si le bouton "Question Suivante" est visible, avancer immédiatement
            const nextBtnEl = document.getElementById('btn-next-exercise');
            if (nextBtnEl && nextBtnEl.style.display !== 'none') {
              nextBtnEl.click();
              return;
            }
            this.submitCurrentAnswer();
          }
        });

        setTimeout(() => this.focusAnswerField(inputField), 100);
      }
    }

    // Nettoyer la zone de feedback
    if (feedbackContainer) {
      feedbackContainer.innerHTML = '';
      feedbackContainer.style.display = 'none';
      // Posés par la correction précédente : le titre qu'ils désignent n'existe plus
      ['role', 'aria-labelledby', 'tabindex'].forEach(attr => feedbackContainer.removeAttribute(attr));
    }

    // Réinitialiser les boutons d'action
    const validateBtn = document.getElementById('btn-validate-answer');
    const nextBtn = document.getElementById('btn-next-exercise');
    const hint1Btn = document.getElementById('btn-hint-1');
    const hint2Btn = document.getElementById('btn-hint-2');

    if (validateBtn) {
      validateBtn.style.display = 'inline-flex';
      validateBtn.textContent = exercise.type === 'case3' ? 'Valider l\'étape 1 sur 3 ✓' : 'Valider ma réponse ✓';
      validateBtn.onclick = () => this.submitCurrentAnswer();
    }
    if (hint1Btn) {
      hint1Btn.innerHTML = exercise.type === 'case3' ? '💡 Indice pour cette étape' : '💡 Coup de pouce<span class="label-more"> (indice 1)</span>';
      hint1Btn.style.display = '';
    }
    if (hint2Btn) {
      // Cas pratique : le second bouton ne sert que si le cas propose une piste générale
      const caseHint = exercise.type === 'case3' ? this.caseLevelHint(exercise) : '';
      hint2Btn.innerHTML = caseHint ? '🧭 Piste pour ce cas' : '📖 Rappel de cours<span class="label-more"> (indice 2)</span>';
      hint2Btn.style.display = exercise.type === 'case3' && !caseHint ? 'none' : '';
    }
    this.helpClosed = false;
    let giveUpBtn = document.getElementById('btn-give-up');
    if (!giveUpBtn && hint1Btn && hint1Btn.parentNode) {
      giveUpBtn = document.createElement('button');
      giveUpBtn.id = 'btn-give-up';
      giveUpBtn.type = 'button';
      giveUpBtn.className = 'btn-text-sm btn-give-up';
      giveUpBtn.innerHTML = 'Je ne sais pas<span class="label-more">, voir la correction</span>';
      hint1Btn.parentNode.appendChild(giveUpBtn);
    }
    // Exemple résolu : même type d'exercice, autres nombres. Pas au palier de fête ni pour les études de cas
    let exampleBtn = document.getElementById('btn-example');
    if (!exampleBtn && hint1Btn && hint1Btn.parentNode) {
      exampleBtn = document.createElement('button');
      exampleBtn.id = 'btn-example';
      exampleBtn.type = 'button';
      exampleBtn.className = 'btn-secondary btn-example';
      exampleBtn.textContent = '🧩 Voir un exemple résolu';
      hint1Btn.parentNode.insertBefore(exampleBtn, giveUpBtn);
      exampleBtn.addEventListener('click', () => this.showExample());
    }
    if (exampleBtn) exampleBtn.style.display = exercise.type === 'case3' || exercise.seasonEvent || !/-dyn-/.test(exercise.id || '') ? 'none' : '';
    if (giveUpBtn) {
      giveUpBtn.style.display = exercise.type === 'case3' ? 'none' : '';
      giveUpBtn.onclick = () => this.giveUpCurrentExercise();
    }
    // Clavier mathématique : seulement s'il y a un champ à remplir (masqué pour les QCM et les études de cas)
    const kbSection = document.querySelector('.virtual-keyboard-section');
    if (kbSection) kbSection.style.display = document.getElementById('math-user-input') ? '' : 'none';
    if (nextBtn) {
      nextBtn.style.display = 'none';
      nextBtn.innerHTML = `Exercice suivant ➔`;
      nextBtn.onclick = () => {
        engine.nextExercise();
        this.renderTrainingView();
      };
    }
    if (hint1Btn) {
      hint1Btn.onclick = () => this.showHint(1);
    }
    if (hint2Btn) {
      hint2Btn.onclick = () => this.showHint(2);
    }
    this.bringStatementIntoView(container, focusInFeedback);
  },

  /**
   * Question à réponse saisie : « Valider » se range à droite du champ, le bouton du clavier mathématique et le retour
   * (indice, correction) sous le champ, toujours à la même place, clavier ouvert ou non. wrapper null : ils reviennent
   * à leur emplacement d'origine (à faire avant de vider la zone de réponse, qui les effacerait).
   */
  dockAnswerControls(wrapper) {
    const box = document.querySelector('.exercise-workspace-box');
    if (!box) return;
    box.classList.toggle('is-typed', !!wrapper);
    box.classList.remove('is-answered');
    const feedback = document.getElementById('exercise-feedback-zone');
    if (feedback) box.insertBefore(feedback, wrapper ? box.querySelector('.virtual-keyboard-section') : null);
    [['.submit-buttons-group', '.input-row', '.exo-actions-bar'], ['#btn-toggle-math-keyboard', '.input-tip-row', '.keyboard-toggle-bar']].forEach(([control, near, home]) => {
      const el = document.querySelector(`.exercise-workspace-box ${control}`);
      const place = wrapper ? wrapper.querySelector(near) : document.querySelector(`.exercise-workspace-box ${home}`);
      if (el && place) place.appendChild(el);
    });
  },

  /**
   * Bandeau de progression du palier en cours : objectif explicite, pastilles des 8 dernières
   * questions et nombre de bonnes réponses restantes avant le déblocage du palier suivant.
   */
  renderTierProgressPanel() {
    const engine = window.MathsAdaptiveEngine;
    const statementBox = document.getElementById('exercise-statement-box');
    if (!engine || !statementBox || typeof engine.getTierProgressStatus !== 'function' || !this.currentChapterId) return;
    let panel = document.getElementById('tier-progress-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'tier-progress-panel';
      panel.className = 'tier-progress-panel';
      statementBox.parentNode.insertBefore(panel, statementBox);
    }
    const exercise = engine.state.currentExercise;
    if (engine.state.seasonEvent && window.MathsEvents) {
      const ev = window.MathsEvents.get(engine.state.seasonEvent);
      const c = window.MathsEvents.counts(window.MathsStorage.load(), ev.id);
      panel.innerHTML = `<span aria-hidden="true">${ev.palier.icon}</span><span><strong>${this.escapeHtml(ev.palier.label)}</strong> : ouvert à tous jusqu'au ${window.MathsEvents.endLabel(ev)}. ${c.palierCorrect} bonne${c.palierCorrect > 1 ? 's' : ''} réponse${c.palierCorrect > 1 ? 's' : ''} pendant les fêtes. Ta maîtrise et tes paliers ne sont pas modifiés.</span>`;
      return;
    }
    const st = engine.getTierProgressStatus(this.currentChapterId);
    if (st.complete) {
      panel.innerHTML = `<span aria-hidden="true">👑</span><span>${st.message}</span>`;
      return;
    }
    const W = engine.PROGRESSION.WINDOW;
    // Chaque état se distingue par la forme et un signe, pas seulement par la couleur
    const DOTS = {
      g: ['réussie du premier coup', '✓'],
      h: ['réussie du premier coup avec un indice', '✓'],
      o: ['réussie après une erreur', '~'],
      r: ['plusieurs erreurs ou pas trouvée', '✗'],
      e: ['pas encore de réponse', '']
    };
    const counts = { g: 0, h: 0, o: 0, r: 0, e: 0 };
    const dots = [];
    for (let i = 0; i < W; i++) {
      const m = (st.marks || [])[i];
      const kind = DOTS[m] ? m : 'e';
      counts[kind]++;
      const [label, glyph] = DOTS[kind];
      dots.push(`<span class="tier-dot tier-dot-${kind}" title="${label}" aria-hidden="true">${glyph}</span>`);
    }
    const sayCount = (n, one, many) => (n ? `${n} ${n > 1 ? many : one}` : '');
    const dotsLabel = [
      sayCount(counts.g, 'réussie du premier coup', 'réussies du premier coup'),
      sayCount(counts.h, 'réussie avec un indice', 'réussies avec un indice'),
      sayCount(counts.o, 'réussie après une erreur', 'réussies après une erreur'),
      sayCount(counts.r, 'à retravailler', 'à retravailler'),
      sayCount(counts.e, 'sans réponse', 'sans réponse')
    ].filter(Boolean).join(', ');
    const reviewNote = exercise && exercise.isReview
      ? `<span class="tier-progress-note">🔁 Question de rappel du Palier ${exercise.tier} (révision espacée) : elle ne compte pas dans l'objectif du palier en cours.</span>`
      : '';
    panel.innerHTML = `
      <span title="${st.objective}"><strong><span aria-hidden="true">🎯</span> ${st.shortObjective}</strong></span>
      <span class="tier-dots" role="img" aria-label="Tes ${W} dernières questions du palier : ${dotsLabel}">${dots.join('')}</span>
      <span>${st.shortMessage}</span>
      ${reviewNote}
    `;
  },

  renderZpdGauge() {
    // Zone cognitive ZPD retirée de l'interface à la demande de l'utilisateur
  },

  getCurrentChapterLevel() {
    if (this.currentChapterId) {
      const ch = (window.MATHS_CHAPTERS || []).find(c => c.id === this.currentChapterId);
      if (ch && ch.level) return ch.level;
      if (this.currentChapterId.startsWith('6')) return '6eme';
      if (this.currentChapterId.startsWith('5')) return '5eme';
      if (this.currentChapterId.startsWith('4')) return '4eme';
      if (this.currentChapterId.startsWith('3')) return '3eme';
      if (this.currentChapterId.startsWith('2')) return '2nde';
      if (/^1TC\d/.test(this.currentChapterId)) return '1tc';
      if (/^1T\d/.test(this.currentChapterId)) return '1techno';
      if (this.currentChapterId.startsWith('1')) return '1ere';
      if (this.currentChapterId.startsWith('T')) return 'tale';
      if (this.currentChapterId.startsWith('L1')) return 'L1';
      if (this.currentChapterId.startsWith('L2')) return 'L2';
      if (this.currentChapterId.startsWith('L3')) return 'L3';
    }
    return this.currentLevel || '3eme';
  },

  getTierButtonLabel(tier, level = null) {
    const lvl = level || this.getCurrentChapterLevel();
    const t = parseInt(tier, 10);
    if (lvl === '6eme') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === '5eme') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === '4eme') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === '2nde') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi 1ère Spé"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === '1ere' || lvl === '1tc' || lvl === '1techno' || lvl === 'tale' || lvl === 'lycee') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Bac",
        4: "Palier 4 : Approfondissement"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === 'crpe') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: "Palier 3 : Concours",
        4: "Palier 4 : Justifier"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === 'sante' || lvl === 'pass') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: lvl === 'pass' ? "Palier 3 : Partiels" : "Palier 3 : Santé",
        4: "Palier 4 : Interpréter"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === 'agreg') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: "Palier 3 : Écrit",
        4: "Palier 4 : Oral"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === 'veto') {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: "Palier 3 : Concours",
        4: "Palier 4 : Problèmes"
      };
      return labels[t] || `Palier ${t}`;
    } else if (lvl === 'capes') {
      if (this.currentChapterId === 'capes-oral2-cas') {
        const labels = {
          1: "Palier 1 : Classe",
          2: "Palier 2 : Laïcité",
          3: "Palier 3 : Familles",
          4: "Palier 4 : Protection"
        };
        return labels[t] || `Palier ${t}`;
      }
      if (this.currentChapterId === 'capes-oral2') {
        const labels = {
          1: "Palier 1 : Déontologie",
          2: "Palier 2 : Situations",
          3: "Palier 3 : Périscolaire",
          4: "Palier 4 : Dilemmes"
        };
        return labels[t] || `Palier ${t}`;
      }
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: "Palier 3 : Concours",
        4: "Palier 4 : Rigueur"
      };
      return labels[t] || `Palier ${t}`;
    } else if (['L1', 'L2', 'L3', 'licence'].includes(lvl)) {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Méthodes",
        3: "Palier 3 : Examen",
        4: "Palier 4 : Rigueur"
      };
      return labels[t] || `Palier ${t}`;
    } else {
      const labels = {
        1: "Palier 1 : Socle",
        2: "Palier 2 : Guidé",
        3: "Palier 3 : Brevet",
        4: "Palier 4 : Défi Seconde"
      };
      return labels[t] || `Palier ${t}`;
    }
  },

  getTierName(tier, level = null) {
    const lvl = level || this.getCurrentChapterLevel();
    const t = parseInt(tier, 10);
    if (lvl === '6eme') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Approfondissement 6e",
        4: "Défi (Expert)"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === '5eme') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Approfondissement 5e",
        4: "Défi (Expert)"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === '4eme') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Approfondissement 4e",
        4: "Défi (Expert)"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === '2nde') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Approfondissement 2nde",
        4: "Défi 1ère Spé (Expert)"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === '1ere' || lvl === '1tc' || lvl === '1techno' || lvl === 'tale' || lvl === 'lycee') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Objectif Bac (Épreuve)",
        4: lvl === 'tale' ? "Défi Post-Bac & Approfondissement" : "Défi & Approfondissement"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === 'crpe') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement & Méthodes",
        3: "Niveau Concours (Écrit)",
        4: "Problèmes, Justifications & Erreurs d'élèves"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === 'sante' || lvl === 'pass') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement & Méthodes",
        3: lvl === 'pass' ? "Niveau Partiels (Épreuve)" : "Objectif Études de santé",
        4: "Problèmes & Interprétation"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === 'agreg') {
      const names = {
        1: "Socle & Réflexes",
        2: "Entraînement & Méthodes",
        3: "Niveau Écrit",
        4: "Niveau Oral & Rigueur"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === 'veto') {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement & Méthodes",
        3: "Niveau Concours (Écrit)",
        4: "Problèmes & Démonstrations"
      };
      return names[t] || `Niveau ${t}`;
    } else if (lvl === 'capes') {
      if (this.currentChapterId === 'capes-oral2-cas') {
        const names = {
          1: "Cas en classe et en évaluation",
          2: "Cas de laïcité et de neutralité",
          3: "Cas avec les familles et en sortie",
          4: "Cas de protection de l'élève"
        };
        return names[t] || `Niveau ${t}`;
      }
      if (this.currentChapterId === 'capes-oral2') {
        const names = {
          1: "Socle Déontologique & Textes",
          2: "Situations de Classe & Contestation",
          3: "Parents, Sorties & Périscolaire",
          4: "Dilemmes & Conflits de règles"
        };
        return names[t] || `Niveau ${t}`;
      }
      const names = {
        1: "Socle & Définitions",
        2: "Entraînement & Méthodes",
        3: "Niveau Concours (Oral 1)",
        4: "Démonstrations & Rigueur"
      };
      return names[t] || `Niveau ${t}`;
    } else if (['L1', 'L2', 'L3', 'licence'].includes(lvl)) {
      const names = {
        1: "Socle & Définitions",
        2: "Entraînement & Méthodes",
        3: "Niveau Examen (Partiel)",
        4: "Démonstrations & Rigueur"
      };
      return names[t] || `Niveau ${t}`;
    } else {
      const names = {
        1: "Socle & Automatismes",
        2: "Entraînement Guidé",
        3: "Objectif Brevet (DNB)",
        4: "Défi Seconde (Lycée)"
      };
      return names[t] || `Niveau ${t}`;
    }
  },

  renderTierButtons() {
    const engine = window.MathsAdaptiveEngine;
    const activeChapLevel = this.getCurrentChapterLevel();
    const progress = window.MathsStorage.getChapterProgress(this.currentChapterId);
    const valTiers = progress.validatedTiers || [];

    const inSeason = !!(engine && engine.state && engine.state.seasonEvent);
    this.renderSeasonTierButton();
    document.querySelectorAll('.tier-pill-btn:not(.tier-season)').forEach(btn => {
      const tier = parseInt(btn.dataset.tier, 10);
      const isUnlocked = engine ? engine.isTierUnlocked(this.currentChapterId, tier) : (tier === 1);
      const isValidated = valTiers.includes(tier);
      const isActive = !inSeason && (tier === (engine && engine.state ? engine.state.currentTier : 1));
      const baseLabel = this.getTierButtonLabel(tier, activeChapLevel);

      if (!isUnlocked) {
        // Palier verrouillé : l'élève doit d'abord atteindre le pourcentage requis
        const reqPercent = { 2: '25%', 3: '50%', 4: '75%' }[tier] || '25%';
        const cfgP = engine && engine.PROGRESSION ? engine.PROGRESSION : { TARGET: 6, WINDOW: 8 };
        const reqText = `valide le Palier ${tier - 1} (${cfgP.TARGET} bonnes réponses sur ${cfgP.WINDOW}, soit ${reqPercent} de maîtrise)`;
        btn.innerHTML = `<span class="tier-lock-icon" aria-hidden="true">🔒</span> ${baseLabel}<span class="sr-only"> (verrouillé)</span>`;
        btn.setAttribute('aria-disabled', 'true');
        btn.setAttribute('aria-pressed', 'false');
        btn.classList.add('tier-locked');
        btn.classList.remove('active', 'tier-validated');
        btn.title = `Palier ${tier} verrouillé — Pour le débloquer, ${reqText}`;
        btn.onclick = () => {
          if (window.MathsAudio) window.MathsAudio.playHint();
          this.showToast(`🔒 <strong>Palier ${tier} verrouillé</strong><br>Pour le débloquer, ${reqText}.`, 3500);
        };
      } else {
        // Palier débloqué : l'élève peut toujours choisir lui-même ce palier
        btn.innerHTML = `${isValidated ? '<span class="tier-check-icon" aria-hidden="true">✓</span> ' : ''}${baseLabel}${isValidated ? '<span class="sr-only"> (validé)</span>' : ''}`;
        btn.removeAttribute('aria-disabled');
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        btn.classList.remove('tier-locked');
        btn.classList.toggle('active', isActive);
        btn.classList.toggle('tier-validated', isValidated);
        btn.title = isValidated
          ? `Palier ${tier} validé — Clique pour choisir ce palier`
          : `Palier ${tier} débloqué — Clique pour t'entraîner sur ce palier`;
        btn.onclick = () => {
          if (engine) {
            engine.setTier(tier);
            this.renderTrainingView();
          }
        };
      }
    });
  },

  updateTierButtonsUI() {
    this.renderTierButtons();
  },

  /**
   * Bouton du palier d'un événement saisonnier (Palier Noël…) : ouvert à tous pendant la fête,
   * dans chaque chapitre du collège et du lycée, quel que soit l'avancement. Absent hors période.
   */
  renderSeasonTierButton() {
    const engine = window.MathsAdaptiveEngine;
    const group = document.querySelector('.tier-pills-group');
    if (!group || !engine || typeof engine.seasonPalierFor !== 'function') return;
    const ev = engine.seasonPalierFor(this.currentChapterId);
    let btn = group.querySelector('.tier-season');
    if (!ev) {
      if (btn) btn.remove();
      if (engine.state.seasonEvent) engine.state.seasonEvent = null;
      return;
    }
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tier-pill-btn tier-season';
      group.appendChild(btn);
    }
    const active = engine.state.seasonEvent === ev.id;
    btn.innerHTML = `<span aria-hidden="true">${ev.palier.icon}</span> ${this.escapeHtml(ev.palier.label)}`;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('active', active);
    btn.title = `${ev.palier.label} : des problèmes de fête pour tous, jusqu'au ${window.MathsEvents.endLabel(ev)}. Ta maîtrise et tes paliers ne sont pas modifiés.`;
    btn.onclick = () => {
      if (engine.state.seasonEvent === ev.id) return;
      btn.setAttribute('aria-busy', 'true');
      window.MathsEvents.ensureContent(ev.id)
        .then(() => {
          btn.removeAttribute('aria-busy');
          if (engine.setSeasonMode()) this.renderTrainingView();
        })
        .catch(() => {
          btn.removeAttribute('aria-busy');
          this.showToast(`${ev.palier.icon} Le ${this.escapeHtml(ev.palier.label)} n'a pas pu être chargé : vérifie ta connexion.`, 4000);
        });
    };
  },

  /**
   * Étude de cas en trois étapes : étapes terminées (choix, correction, explication), étape active
   * (boutons .mcq-opt-btn, raccourcis A à D), étapes suivantes verrouillées.
   */
  renderCase3Steps(exercise) {
    const zone = document.getElementById('exercise-input-zone');
    const st = this.case3State;
    if (!zone || !st || !Array.isArray(exercise.steps)) return;
    const md = (t) => window.MathsRenderer.markdownToHtml(t || '');
    const letter = (i) => String.fromCharCode(65 + i);
    const n = exercise.steps.length;
    zone.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'case3-steps';

    exercise.steps.forEach((step, i) => {
      const sec = document.createElement('section');
      const state = i < st.step ? 'done' : (i === st.step ? 'active' : 'locked');
      sec.className = `case3-step case3-${state}`;
      sec.setAttribute('aria-label', `Étape ${i + 1} sur ${n} : ${step.label}`);
      let html = `<h4 class="case3-step-title"><span class="case3-step-num" aria-hidden="true">${i + 1}</span>${step.label}</h4>`;
      if (state === 'done') {
        const pick = st.picks[i];
        const ok = pick === step.correctIndex;
        html += `<p class="case3-pick ${ok ? 'case3-ok' : 'case3-ko'}"><strong>${ok ? '✓ Juste' : '✗ Pas tout à fait'}</strong> : ${letter(pick)}. ${step.options[pick]}</p>`;
        if (!ok) html += `<p class="case3-pick case3-good"><strong>Réponse attendue</strong> : ${letter(step.correctIndex)}. ${step.options[step.correctIndex]}</p>`;
        if (step.explanation) html += `<div class="case3-expl">${md(step.explanation)}</div>`;
      } else if (state === 'active') {
        if (step.question) html += `<p class="case3-question">${step.question}</p>`;
      } else {
        html += `<p class="case3-locked-text">Accessible après l'étape ${i}.</p>`;
      }
      sec.innerHTML = html;

      if (state === 'active') {
        const grid = document.createElement('div');
        grid.className = 'mcq-options-grid case3-grid';
        grid.setAttribute('role', 'group');
        grid.setAttribute('aria-label', `Choix pour l'étape ${i + 1} : ${step.label}`);
        step.options.forEach((opt, idx) => {
          const btn = document.createElement('button');
          btn.className = 'mcq-opt-btn';
          btn.type = 'button';
          btn.setAttribute('data-index', idx);
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', `Réponse ${letter(idx)} : ${this.spokenOption(opt)}`);
          btn.innerHTML = `<span class="mcq-letter">${letter(idx)}</span><span class="mcq-text">${this.optionHtml(opt)}</span>`;
          btn.addEventListener('click', () => {
            grid.querySelectorAll('.mcq-opt-btn').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('selected');
            btn.setAttribute('aria-pressed', 'true');
            this.selectedMcqAnswer = idx;
            this.clearAnswerError();
          });
          grid.appendChild(btn);
        });
        sec.appendChild(grid);
      }
      box.appendChild(sec);
    });

    if (st.step < n) {
      if (this.shortcutsEnabled()) {
        const kbdHint = document.createElement('div');
        kbdHint.className = 'kbd-hint';
        kbdHint.innerHTML = `<kbd class="kbd-badge">A</kbd> à <kbd class="kbd-badge">D</kbd> pour choisir, <kbd class="kbd-badge">Entrée</kbd> pour valider l'étape, <kbd class="kbd-badge">H</kbd> pour un indice`;
        box.appendChild(kbdHint);
      }
      // Indice de l'étape active (bouton « Indice pour cette étape » et touche H)
      const caseHint = this.caseLevelHint(exercise);
      const active = exercise.steps[st.step];
      exercise.hint1 = active.hint || exercise.hint1;
      exercise.hint2 = caseHint || exercise.hint1;
    }
    zone.appendChild(box);
    window.MathsRenderer.renderElement(box);
    if (st.step > 0) {
      const target = box.querySelector(st.step < n ? '.case3-active' : '.case3-step:last-of-type');
      if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'nearest', behavior: this.scrollBehavior() });
    }
  },

  /**
   * Remise en ordre d'étapes (type order) : boutons ▲/▼, au doigt comme au clavier. Une fois la
   * correction affichée (orderState.locked), l'ordre proposé est figé et chaque position corrigée.
   */
  renderOrderSteps(exercise) {
    const zone = document.getElementById('exercise-input-zone');
    const st = this.orderState;
    if (!zone || !st) return;
    const expected = st.locked ? exercise.options[exercise.correctIndex].match(/\d+/g).map(Number) : null;
    zone.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'order-steps';
    if (!expected) box.innerHTML = `<p class="input-tip">Range les étapes dans l'ordre logique avec les flèches ▲ et ▼, puis valide.</p>`;
    const list = document.createElement('ol');
    list.className = 'order-list';
    st.order.forEach((n, pos) => {
      const ok = expected && expected[pos] === n;
      const item = document.createElement('li');
      item.className = `order-item${expected ? (ok ? ' order-ok' : ' order-ko') : ''}`;
      item.setAttribute('data-step', n);
      item.innerHTML = `<span class="case3-step-num">${pos + 1}</span>
        <span class="order-body"><span class="order-tag">${expected ? (ok ? '✓ ' : '✗ ') : ''}Étape ${n}</span>${exercise.orderSteps[n - 1]}</span>`;
      if (!expected) {
        const moves = document.createElement('span');
        moves.className = 'order-moves';
        [[-1, '▲', 'Monter'], [1, '▼', 'Descendre']].forEach(([dir, glyph, verb]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'order-move';
          btn.textContent = glyph;
          btn.setAttribute('aria-label', `${verb} l'étape ${n}`);
          btn.disabled = !st.order[pos + dir];
          btn.addEventListener('click', () => this.moveOrderStep(exercise, pos, dir));
          moves.appendChild(btn);
        });
        item.appendChild(moves);
      }
      list.appendChild(item);
    });
    box.appendChild(list);
    if (expected && st.order.some((n, pos) => n !== expected[pos])) {
      const good = document.createElement('p');
      good.className = 'case3-pick case3-good';
      good.innerHTML = `<strong>Ordre attendu</strong> : ${exercise.options[exercise.correctIndex]}`;
      box.appendChild(good);
    }
    zone.appendChild(box);
    window.MathsRenderer.renderElement(box);
  },

  moveOrderStep(exercise, pos, dir) {
    const order = this.orderState.order;
    const n = order[pos];
    order[pos] = order[pos + dir];
    order[pos + dir] = n;
    this.clearAnswerError();
    this.renderOrderSteps(exercise);
    this.announce(`Étape ${n} placée en position ${pos + dir + 1} sur ${order.length}.`);
    // Les boutons viennent d'être recréés : le focus suit l'étape déplacée, même arrivée en bout de liste
    const [up, down] = document.querySelectorAll(`.order-item[data-step="${n}"] .order-move`);
    const same = dir < 0 ? up : down;
    (same.disabled ? (dir < 0 ? down : up) : same).focus();
  },

  submitCurrentAnswer() {
    const engine = window.MathsAdaptiveEngine;
    const exercise = engine.state.currentExercise;
    if (!exercise || this.isDoubleClick(this._submittedAt)) return; // sinon un double clic compterait deux essais
    this._submittedAt = Date.now();

    let userAnswer = null;
    if (exercise.type === 'case3') {
      const st = this.case3State;
      if (!st || st.step >= exercise.steps.length) return;
      if (this.selectedMcqAnswer === null || this.selectedMcqAnswer === undefined) {
        this.showAnswerError('Choisis une réponse pour cette étape.');
        return;
      }
      st.picks.push(this.selectedMcqAnswer);
      st.step++;
      this.selectedMcqAnswer = null;
      this.renderCase3Steps(exercise);
      if (st.step < exercise.steps.length) {
        const validateBtn = document.getElementById('btn-validate-answer');
        if (validateBtn) validateBtn.textContent = `Valider l'étape ${st.step + 1} sur ${exercise.steps.length} ✓`;
        const fb = document.getElementById('exercise-feedback-zone');
        if (fb) { fb.innerHTML = ''; fb.style.display = 'none'; }
        return;
      }
      userAnswer = st.picks.slice();
    } else if (exercise.type === 'order') {
      // Même écriture que options[correctIndex] : la correction reste celle du moteur
      userAnswer = this.orderState.order.map(n => `Étape ${n}`).join(' → ');
    } else if (exercise.type === 'mcq') {
      if (this.selectedMcqAnswer === null || this.selectedMcqAnswer === undefined) {
        this.showAnswerError('Choisis une réponse avant de valider.');
        return;
      }
      userAnswer = this.selectedMcqAnswer;
    } else {
      const input = document.getElementById('math-user-input');
      if (!input || !input.value.trim()) {
        this.showAnswerError('Écris ta réponse avant de valider.', input);
        return;
      }
      userAnswer = input.value;
    }

    this.clearAnswerError();
    this.applyAnswerResult(engine.submitAnswer(userAnswer), exercise);
  },

  applyAnswerResult(result, exercise) {
    if (!result) return;
    if (exercise.type === 'order' && !['hint1', 'hint2'].includes(result.stage)) {
      this.orderState.locked = true;
      this.renderOrderSteps(exercise);
    }
    this.displayAnswerFeedback(result, exercise);
    this.updateHeaderProfile();
    this.updateChapterMasteryUI(this.currentChapterId);
    this.renderTierProgressPanel();
    this.renderZpdGauge();
  },

  /**
   * « Je ne sais pas » : la correction s'affiche tout de suite. Le moteur compte un échec comme une
   * réponse fausse, sans pénalité supplémentaire ; null n'est ni une réponse juste, ni une écriture à corriger.
   */
  giveUpCurrentExercise() {
    const engine = window.MathsAdaptiveEngine;
    const exercise = engine.state.currentExercise;
    if (!exercise || exercise.type === 'case3' || this.helpClosed) return;
    this.clearAnswerError();
    engine.state.mistakesOnCurrent = Math.max(engine.state.mistakesOnCurrent || 0, 2);
    this.applyAnswerResult(engine.submitAnswer(null), exercise);
  },

  /** Une fois la correction affichée, les aides n'ont plus d'objet (y compris la touche H). */
  closeHelpButtons() {
    this.helpClosed = true;
    // La correction prend la place du conseil de saisie, du clavier et des aides (css/style.css)
    const box = document.querySelector('.exercise-workspace-box');
    if (box) box.classList.add('is-answered');
    ['btn-hint-1', 'btn-hint-2', 'btn-example', 'btn-give-up'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.style.display = 'none';
    });
  },

  /** QCM corrigé : la bonne réponse et, s'il est faux, le choix de l'élève se lisent dans la liste (signe et couleur). */
  markMcqOptions(exercise) {
    if (!exercise || exercise.type !== 'mcq') return;
    document.querySelectorAll('#exercise-input-zone .mcq-opt-btn').forEach((btn, i) => {
      const good = i === exercise.correctIndex;
      const wrong = !good && btn.classList.contains('selected');
      btn.classList.toggle('is-good', good);
      btn.classList.toggle('is-wrong', wrong);
      btn.disabled = true;
      if (good || wrong) btn.setAttribute('aria-label', `${btn.getAttribute('aria-label')} (${good ? 'bonne réponse' : 'ton choix, faux'})`);
    });
  },

  /** Réponse manquante : message dans la carte d'exercice, annoncé aux lecteurs d'écran et relié au champ s'il y en a un. */
  showAnswerError(message, input) {
    const zone = document.getElementById('exercise-input-zone');
    if (!zone) return;
    let error = document.getElementById('answer-error');
    if (!error) {
      error = document.createElement('p');
      error.id = 'answer-error';
      error.className = 'field-error';
      zone.appendChild(error);
    }
    error.textContent = message;
    this.announce(message);
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', 'exercise-statement-box answer-error');
      input.focus();
    }
  },

  clearAnswerError() {
    const error = document.getElementById('answer-error');
    if (!error) return;
    error.remove();
    const input = document.getElementById('math-user-input');
    if (input) {
      input.removeAttribute('aria-invalid');
      input.setAttribute('aria-describedby', 'exercise-statement-box');
    }
  },

  /** Au chargement d'un exercice : pas de défilement, et pas de focus sur écran tactile (il peut y ouvrir le clavier sur Android, par-dessus l'énoncé). */
  focusAnswerField(input) {
    if (!input || !input.isConnected || this.isCoarsePointer()) return;
    input.focus({ preventScroll: true });
  },

  isCoarsePointer() {
    return !!window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  },

  /** Après « Exercice suivant » : l'énoncé revient en vue ; au clavier, le focus quitte le bouton qui vient d'être masqué. */
  bringStatementIntoView(box, focusInFeedback) {
    if (!box || !box.getClientRects().length) return;
    const topLimit = this.stickyBottom();
    const top = box.getBoundingClientRect().top;
    if (top < topLimit) window.scrollBy(0, top - topLimit - 8);
    if (focusInFeedback && (!document.getElementById('math-user-input') || this.isCoarsePointer())) {
      box.setAttribute('tabindex', '-1');
      box.focus({ preventScroll: true });
    }
  },

  /** Le geste suit-il de moins de 0,4 s un premier clic ? Trop tôt pour avoir lu ce qui vient de s'afficher. */
  isDoubleClick(since) {
    return !!since && Math.abs(Date.now() - since) < 400;
  },

  displayAnswerFeedback(result, exercise) {
    this._feedbackAt = Date.now();
    const engine = window.MathsAdaptiveEngine;
    if (exercise && exercise.type === 'case3' && this.case3State && Array.isArray(exercise.steps)) {
      const good = this.case3State.picks.filter((pk, i) => exercise.steps[i] && pk === exercise.steps[i].correctIndex).length;
      if (!result.isCorrect) result.message = `${good} étape${good > 1 ? 's' : ''} juste${good > 1 ? 's' : ''} sur ${exercise.steps.length} : les trois doivent l'être pour réussir le cas. Voici la synthèse du cas.`;
    }
    const feedbackContainer = document.getElementById('exercise-feedback-zone');
    const validateBtn = document.getElementById('btn-validate-answer');
    const nextBtn = document.getElementById('btn-next-exercise');

    if (!feedbackContainer) return;
    feedbackContainer.style.display = 'block';

    if (result.needsSimplification) {
      const is6e = this.getCurrentChapterLevel() === '6eme';
      if (is6e && result.adviceText) result.adviceText = result.adviceText.replace(/, irréductible si l'énoncé le demande/, ', simplifiée au maximum si l\'énoncé le demande');
      if (window.MathsAudio) window.MathsAudio.playHint();
      feedbackContainer.className = 'feedback-card feedback-warning';
      feedbackContainer.innerHTML = `
        <div class="feedback-header">
          <span class="feedback-icon">💡</span>
          <h4>${result.feedback}</h4>
        </div>
        <div class="feedback-solution" style="border-left-color: var(--warning, #f59e0b);">
          <div class="feedback-solution-title" style="color: var(--warning, #f59e0b);">${result.adviceText ? 'Conseil (ce n\'est pas compté comme une erreur) :' : 'Conseil de simplification :'}</div>
          <div class="feedback-solution-body">
            ${result.adviceText ? `
            <p class="math-p">${result.adviceText}</p>
            <p class="math-p">Corrige ta réponse, puis clique de nouveau sur <strong>Valider ma réponse</strong>.</p>` : `
            <p class="math-p">Ta réponse <strong>${result.userFraction}</strong> a la bonne valeur numérique, mais <strong>${is6e ? 'elle n\'est pas simplifiée au maximum' : 'elle n\'est pas sous forme irréductible'}</strong>.</p>
            <p class="math-p">${is6e ? 'Divise le numérateur et le dénominateur par un même nombre, et recommence tant que c\'est possible' : 'Divise le numérateur et le dénominateur par leur plus grand diviseur commun'}, puis clique de nouveau sur <strong>Valider ma réponse</strong>.</p>`}
          </div>
        </div>
      `;
      window.MathsRenderer.renderElement(feedbackContainer);
      this.revealFeedback(feedbackContainer);
      this.announceFeedback(feedbackContainer);
      if (validateBtn) validateBtn.style.display = 'inline-flex';
      if (nextBtn) nextBtn.style.display = 'none';
      const input = document.getElementById('math-user-input');
      if (input) {
        input.focus({ preventScroll: true });
        input.select();
      }
      return;
    }

    if (result.isCorrect) {
      // Mettre à jour immédiatement l'état visuel des boutons de paliers (coche ✓, déblocage, palier actif)
      this.renderTierButtons();

      // Célébration Popup centrale (10s) si un palier ou un rang est déverrouillé
      const hasCelebration = this.handleUnlockCelebration(result);
      if (!hasCelebration) {
        if (window.MathsAudio) window.MathsAudio.playCorrect();
      }

      // SUCCÈS
      feedbackContainer.className = 'feedback-card feedback-success';
      feedbackContainer.innerHTML = `
        <div class="feedback-header">
          <span class="feedback-icon">🎉</span>
          <h4>${result.feedback}</h4>
          <span class="xp-badge">+${result.xpEarned} XP</span>
        </div>
        ${result.leveledUp ? `<div class="level-up-banner">${result.levelUpMessage}</div>` : ''}
        ${result.tierCapMessage ? `<div class="level-up-banner" style="background: rgba(37,99,235,0.08); border-color: rgba(37,99,235,0.3); color: var(--primary-text);">🎯 ${result.tierCapMessage}</div>` : ''}
        ${result.progressMessage && !result.tierCapMessage ? `<p class="progress-message" style="margin:0.4rem 0;">📈 ${result.progressMessage}</p>` : ''}
        ${result.solution ? `
        <div class="feedback-solution">
          <div class="feedback-solution-title">Explication / Solution détaillée :</div>
          <div class="feedback-solution-body">${window.MathsRenderer.markdownToHtml((window.MathsAdaptiveEngine && exercise && exercise.statement) ? window.MathsAdaptiveEngine.formatSolutionWithInitialExpr(exercise.statement, result.solution) : result.solution)}</div>
        </div>` : ''}
      `;
      window.MathsRenderer.renderElement(feedbackContainer);

      if (validateBtn) validateBtn.style.display = 'none';
      this.closeHelpButtons();
      this.markMcqOptions(exercise);
      if (nextBtn) {
        nextBtn.style.display = 'inline-flex';
        // Si un palier vient d'être validé, inciter au passage au palier supérieur
        if (result.newlyValidatedTiers && result.newlyValidatedTiers.length > 0 && result.newTier && result.newTier > (exercise.tier || 1)) {
          const nextTierLabel = this.getTierButtonLabel(result.newTier, this.getCurrentChapterLevel());
          nextBtn.innerHTML = `<span>Passer au ${nextTierLabel}</span> ➔`;
          nextBtn.onclick = () => {
            window.MathsAdaptiveEngine.setTier(result.newTier);
            this.renderTrainingView();
          };
        } else if (result.tierCapReached && result.nextTierToAdvance) {
          const nextTierLabel = this.getTierButtonLabel(result.nextTierToAdvance, this.getCurrentChapterLevel());
          nextBtn.innerHTML = `<span>Passer au ${nextTierLabel}</span> ➔`;
          nextBtn.onclick = () => {
            window.MathsAdaptiveEngine.setTier(result.nextTierToAdvance);
            this.renderTrainingView();
          };
        } else {
          nextBtn.innerHTML = `<span>Exercice suivant</span> ➔`;
          nextBtn.onclick = () => {
            engine.nextExercise();
            this.renderTrainingView();
          };
        }
        // Ne pas appeler focus() automatiquement sur nextBtn : l'élève doit avoir le temps de lire le commentaire
      }

    } else {
      // Effet sonore d'erreur ou d'indice
      if (result.stage === 'hint1' || result.stage === 'hint2') {
        if (window.MathsAudio) window.MathsAudio.playHint();
      } else {
        if (window.MathsAudio) window.MathsAudio.playIncorrect();
      }

      // ERREUR AVEC ÉTAYAGE BIENVEILLANT
      feedbackContainer.className = 'feedback-card feedback-warning';
      const vous = ['capes', 'crpe', 'agreg'].includes(this.getCurrentChapterLevel());
      const mistakeNote = result.mistake ? `<div class="mistake-note"><strong>🔎 Dans ${vous ? 'votre' : 'ta'} réponse</strong>${window.MathsRenderer.markdownToHtml(result.mistake)}</div>` : '';

      if (result.stage === 'hint1') {
        feedbackContainer.innerHTML = `
          <div class="feedback-header">
            <span class="feedback-icon">💡</span>
            <h4>${result.message}</h4>
          </div>
          ${mistakeNote}
          <div class="hint-content">${window.MathsRenderer.markdownToHtml(result.hint)}</div>
          <p class="retry-text">${vous ? 'Vous pouvez modifier votre réponse et réessayer.' : 'Tu peux modifier ta réponse et réessayer.'}${exercise && exercise.type !== 'mcq' ? ' Une réponse corrigée compte encore en partie pour l\'objectif.' : ''}</p>
          ${result.supportMessage ? `<p class="progress-message" style="margin:0.4rem 0;">🤝 ${result.supportMessage}</p>` : ''}
        `;
      } else if (result.stage === 'hint2') {
        feedbackContainer.innerHTML = `
          <div class="feedback-header">
            <span class="feedback-icon">📖</span>
            <h4>${result.message}</h4>
          </div>
          ${mistakeNote}
          <div class="hint-content">${window.MathsRenderer.markdownToHtml(result.hint)}</div>
          <p class="retry-text">Dernière tentative avant la correction complète.</p>
        `;
      } else {
        // Solution finale
        feedbackContainer.className = 'feedback-card feedback-danger';
        feedbackContainer.innerHTML = `
          <div class="feedback-header">
            <span class="feedback-icon">📝</span>
            <h4>${result.message}</h4>
          </div>
          ${mistakeNote}
          ${result.solution ? `
          <div class="feedback-solution">
            <div class="feedback-solution-title">Explication / Solution détaillée :</div>
            <div class="feedback-solution-body">${window.MathsRenderer.markdownToHtml((window.MathsAdaptiveEngine && exercise && exercise.statement) ? window.MathsAdaptiveEngine.formatSolutionWithInitialExpr(exercise.statement, result.solution) : result.solution)}</div>
          </div>` : ''}
          ${result.progressMessage ? `<p class="progress-message" style="margin:0.4rem 0;">📈 Une erreur ne fait jamais perdre un palier validé. ${result.progressMessage}</p>` : ''}
          ${result.canStepDown ? `
            <div class="step-down-box">
              <p>${result.stepDownMessage}</p>
              <button id="btn-step-down" class="btn-secondary btn-sm">Revenir au ${this.getTierButtonLabel(engine.state.currentTier - 1, this.getCurrentChapterLevel())}</button>
            </div>
          ` : ''}
        `;
        if (result.canStepDown) {
          setTimeout(() => {
            const btn = document.getElementById('btn-step-down');
            if (btn) {
              btn.onclick = () => {
                window.MathsAdaptiveEngine.setTier(window.MathsAdaptiveEngine.state.currentTier - 1);
                this.renderTrainingView();
              };
            }
          }, 50);
        }
        if (validateBtn) validateBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'inline-flex';
        this.closeHelpButtons();
        this.markMcqOptions(exercise);
        this.offerTwin(feedbackContainer, exercise);
      }
      window.MathsRenderer.renderElement(feedbackContainer);
    }

    this.addNextBelow(feedbackContainer, nextBtn);
    this.revealFeedback(feedbackContainer);
    if (!nextBtn || nextBtn.style.display === 'none') {
      // Indice : l'élève reste sur sa réponse, on lui lit le coup de pouce
      this.announceFeedback(feedbackContainer);
    } else if (this.openModals().length) {
      // Récompense ouverte par-dessus : on ne lui prend pas le focus
      this.announceFeedback(feedbackContainer, true);
    } else {
      // Correction affichée : le focus passe sur le retour, lu à son rythme, et non sur « Exercice suivant »
      // (l'élève doit avoir le temps de lire ; Entrée y passe quand même à la suite). Pas d'annonce en plus : elle doublerait la lecture.
      this.focusFeedback(feedbackContainer, { preventScroll: true });
    }
  },

  /** Remarques sur l'erreur commise (js/fautes.js) : chargées une fois l'exercice affiché, sans le retarder ; sans elles, l'indice seul. */
  prepareMistakeNotes() {
    const loader = window.MathsDataLoader;
    if (window.MathsFautes || this._mistakeNotesAsked || !loader || typeof loader.ensureTool !== 'function') return;
    this._mistakeNotesAsked = true;
    const load = () => loader.ensureTool('MathsFautes').catch(() => { this._mistakeNotesAsked = false; });
    if (window.requestIdleCallback) window.requestIdleCallback(load, { timeout: 3000 });
    else setTimeout(load, 800);
  },

  /** Longue correction : « Exercice suivant » aussi à la fin, pour ne pas remonter jusqu'au champ. */
  addNextBelow(box, nextBtn) {
    if (!nextBtn || nextBtn.style.display === 'none' || box.offsetHeight < window.innerHeight * 0.75) return;
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'btn-primary feedback-next';
    again.innerHTML = nextBtn.innerHTML;
    again.addEventListener('click', () => nextBtn.click());
    box.appendChild(again);
  },

  /**
   * Amène le retour (indice, exemple, correction) à l'écran s'il est plus bas : en entier si possible, sinon son début.
   * Le champ de réponse reste visible tant que les premières lignes du retour le sont aussi.
   */
  revealFeedback(box) {
    if (!box || !box.getClientRects().length) return;
    const tabs = document.querySelector('.tabs-navigation-bar');
    const bottom = tabs && getComputedStyle(tabs).position === 'fixed' ? tabs.getBoundingClientRect().top : window.innerHeight;
    const top = this.stickyBottom();
    const r = box.getBoundingClientRect();
    const zone = document.getElementById('exercise-input-zone');
    const keepAnswer = zone ? zone.getBoundingClientRect().top - top - 8 : 0;
    const all = r.bottom + 12 - bottom;
    const start = r.top + Math.min(r.height, 180) + 12 - bottom;
    const delta = Math.min(all, Math.max(start, keepAnswer), r.top - top - 12);
    if (delta > 0) window.scrollBy({ top: delta, behavior: this.scrollBehavior() });
  },

  /** Bas des éléments collés en haut de l'écran : en-tête, puis barre du chapitre (téléphone, tablette). */
  stickyBottom() {
    return ['.app-header', '#mobile-chapter-trigger-bar'].reduce((max, s) => {
      const el = document.querySelector(s);
      return el && el.getClientRects().length && getComputedStyle(el).position === 'sticky' ? Math.max(max, el.getBoundingClientRect().bottom) : max;
    }, 0);
  },

  /** Donne le focus au bloc de correction, annoncé comme un groupe titré par son en-tête. */
  focusFeedback(feedbackContainer, options) {
    const title = feedbackContainer.querySelector('.feedback-header h4');
    if (title) {
      title.id = 'exercise-feedback-title';
      feedbackContainer.setAttribute('role', 'group');
      feedbackContainer.setAttribute('aria-labelledby', title.id);
    }
    feedbackContainer.setAttribute('tabindex', '-1');
    feedbackContainer.focus(options);
  },

  /** Cas pratique : piste générale (question de droit, premier geste), mémorisée avant que l'indice d'étape ne remplace hint1 et hint2. */
  caseLevelHint(exercise) {
    if (exercise._caseHint === undefined) {
      exercise._caseHint = (exercise.hint1 && exercise.hint2 && exercise.hint1 !== exercise.hint2)
        ? `**Question de droit.** ${exercise.hint1}\n\n**Premier geste.** ${exercise.hint2}`
        : '';
    }
    return exercise._caseHint;
  },

  /** Exemple résolu à côté de la question : l'élève suit les étapes, puis les refait avec ses propres nombres. */
  showExample() {
    if (this.helpClosed) return;
    const example = window.MathsAdaptiveEngine.requestExample();
    if (!example) {
      // Question sans variante : le rappel de cours prend le relais
      document.getElementById('btn-example').style.display = 'none';
      this.showHint(2);
      return;
    }
    if (window.MathsAudio) window.MathsAudio.playHint();
    const box = document.getElementById('exercise-feedback-zone');
    const html = (text) => window.MathsRenderer.markdownToHtml(text);
    box.style.display = 'block';
    box.className = 'feedback-card feedback-info';
    box.innerHTML = `
      <div class="feedback-header"><span class="feedback-icon">🧩</span><h4>Exemple résolu : même type d'exercice, autres données</h4></div>
      <div class="exo-body example-statement">${html(example.statement)}</div>
      <div class="feedback-solution">
        <div class="feedback-solution-title">Solution de l'exemple</div>
        <div class="feedback-solution-body">${example.answer ? `<p class="math-p">Bonne réponse : <strong>${this.optionHtml(example.answer)}</strong></p>` : ''}${html(example.solution)}</div>
      </div>
      <p class="retry-text">Explique-toi chaque étape de l'exemple, puis fais de même avec ta question. L'exemple compte comme un indice.</p>`;
    window.MathsRenderer.renderElement(box);
    this.revealFeedback(box);
    this.announceFeedback(box);
  },

  /** Après la correction d'une question ratée : proposer tout de suite un exercice du même type. */
  offerTwin(box, exercise) {
    if (exercise.seasonEvent || exercise.type === 'case3' || !/-dyn-/.test(exercise.id || '')) return;
    const row = document.createElement('div');
    row.className = 'twin-box';
    row.innerHTML = '<p>Refais cette correction sur ta feuille, puis vérifie que tu as compris.</p><button type="button" class="btn-secondary btn-sm">🔁 Refaire un exercice du même type</button>';
    row.querySelector('button').addEventListener('click', () => {
      if (!window.MathsAdaptiveEngine.nextTwin()) window.MathsAdaptiveEngine.nextExercise();
      this.renderTrainingView();
    });
    box.appendChild(row);
  },

  showHint(num) {
    if (this.helpClosed) return;
    if (window.MathsAudio) window.MathsAudio.playHint();
    const hint = window.MathsAdaptiveEngine.requestHint(num);
    if (!hint) return;
    const feedbackContainer = document.getElementById('exercise-feedback-zone');
    if (!feedbackContainer) return;
    const hintExercise = window.MathsAdaptiveEngine.state.currentExercise;
    const isCaseHint = num === 2 && hintExercise && hintExercise.type === 'case3' && hintExercise._caseHint;
    feedbackContainer.style.display = 'block';
    feedbackContainer.className = 'feedback-card feedback-info';
    feedbackContainer.innerHTML = `
      <div class="feedback-header">
        <span class="feedback-icon">${num === 1 ? '💡' : isCaseHint ? '🧭' : '📖'}</span>
        <h4>${num === 1 ? 'Coup de pouce méthodologique' : isCaseHint ? 'Piste pour ce cas' : 'Rappel de cours ciblé'}</h4>
      </div>
      <div class="hint-content">${window.MathsRenderer.markdownToHtml(hint)}</div>
      ${num === 2 ? `
        <div style="margin-top: 0.75rem; text-align: right;">
          <button class="btn-secondary btn-sm" data-click="MathsApp.switchTab" data-args='["course"]' type="button">
            📖 Consulter la fiche de cours complète ➔
          </button>
        </div>
      ` : ''}
    `;
    window.MathsRenderer.renderElement(feedbackContainer);
    this.revealFeedback(feedbackContainer);
    this.announceFeedback(feedbackContainer);
  },

  /**
   * Lecture à voix haute d'une option de QCM (aria-label). Un lecteur d'écran ne prend pas la formule KaTeX
   * dans le nom d'un bouton : le LaTeX de l'option est converti en français simple, jamais lu tel quel.
   */
  SPOKEN_TEX: {
    words: {
      times: 'fois', cdot: 'fois', div: 'divisé par', pm: 'plus ou moins', mp: 'moins ou plus',
      neq: 'différent de', ne: 'différent de', leq: 'inférieur ou égal à', le: 'inférieur ou égal à', leqslant: 'inférieur ou égal à',
      geq: 'supérieur ou égal à', ge: 'supérieur ou égal à', geqslant: 'supérieur ou égal à', ll: 'très inférieur à', gg: 'très supérieur à',
      approx: 'environ égal à', simeq: 'isomorphe à', cong: 'isomorphe à', sim: 'équivalent à', equiv: 'congru à',
      infty: "l'infini", in: 'appartient à', notin: "n'appartient pas à", ni: 'contient',
      subset: 'inclus dans', subseteq: 'inclus dans', supset: 'contient', supseteq: 'contient', cup: 'union', cap: 'inter',
      setminus: 'privé de', emptyset: "l'ensemble vide", varnothing: "l'ensemble vide", forall: 'pour tout', exists: 'il existe', nexists: "il n'existe pas",
      implies: 'implique', Rightarrow: 'implique', Longrightarrow: 'implique', iff: 'équivaut à', Leftrightarrow: 'équivaut à', Longleftrightarrow: 'équivaut à',
      rightarrow: 'vers', longrightarrow: 'vers', mapsto: 'a pour image', neg: 'non', land: 'et', lor: 'ou', vee: 'ou',
      wedge: 'pgcd', oplus: 'somme directe', otimes: 'produit tensoriel', perp: 'orthogonal à', parallel: 'parallèle à', circ: 'rond',
      mid: 'divise', nmid: 'ne divise pas', bmod: 'modulo', mod: 'modulo', partial: 'd rond', nabla: 'nabla', angle: 'angle', triangle: 'triangle',
      dots: 'points de suspension', ldots: 'points de suspension', cdots: 'points de suspension', vdots: 'points de suspension', ddots: 'points de suspension',
      langle: 'crochet ouvrant', rangle: 'crochet fermant', lfloor: 'partie entière de', rfloor: ', fin de partie entière', '%': 'pour cent', '&': 'et', '#': 'dièse',
      alpha: 'alpha', beta: 'bêta', gamma: 'gamma', delta: 'delta', epsilon: 'epsilon', varepsilon: 'epsilon', zeta: 'zêta', eta: 'êta',
      theta: 'thêta', vartheta: 'thêta', iota: 'iota', kappa: 'kappa', lambda: 'lambda', mu: 'mu', nu: 'nu', xi: 'xi', pi: 'pi', rho: 'rhô', varrho: 'rhô',
      sigma: 'sigma', tau: 'tau', upsilon: 'upsilon', phi: 'phi', varphi: 'phi', chi: 'khi', psi: 'psi', omega: 'oméga', ell: 'l',
      Gamma: 'gamma majuscule', Delta: 'delta majuscule', Theta: 'thêta majuscule', Lambda: 'lambda majuscule', Xi: 'xi majuscule', Pi: 'pi majuscule',
      Sigma: 'sigma majuscule', Phi: 'phi majuscule', Psi: 'psi majuscule', Omega: 'oméga majuscule'
    },
    silent: ['left', 'right', 'big', 'bigl', 'bigr', 'Big', 'Bigl', 'Bigr', 'bigg', 'biggl', 'biggr', 'Bigg', 'displaystyle', 'textstyle', 'scriptstyle', 'limits', 'nolimits', 'quad', 'qquad', ',', ';', ':', '!', ' ', 'hline'],
    functions: {
      sin: 'sinus', cos: 'cosinus', tan: 'tangente', cot: 'cotangente', arcsin: 'arc sinus', arccos: 'arc cosinus', arctan: 'arc tangente',
      sinh: 'sinus hyperbolique', cosh: 'cosinus hyperbolique', tanh: 'tangente hyperbolique', ln: 'logarithme népérien', log: 'logarithme',
      exp: 'exponentielle', dim: 'dimension', det: 'déterminant', ker: 'noyau', deg: 'degré', arg: 'argument', gcd: 'pgcd'
    },
    bigOperators: {
      sum: 'somme', prod: 'produit', int: 'intégrale', iint: 'intégrale double', iiint: 'intégrale triple', oint: 'intégrale curviligne', bigcup: 'réunion', bigcap: 'intersection',
      lim: 'limite', liminf: 'limite inférieure', limsup: 'limite supérieure', sup: 'borne supérieure', inf: 'borne inférieure', max: 'maximum', min: 'minimum'
    },
    fonts: ['mathbb', 'mathcal', 'mathfrak', 'mathbf', 'mathit', 'mathsf', 'mathscr', 'boldsymbol', 'bm'],
    plainText: ['text', 'textrm', 'textbf', 'textit', 'mathrm', 'operatorname', 'mbox'],
    chars: {
      '+': 'plus', '-': 'moins', '−': 'moins', '–': 'moins', '=': 'égale', '<': 'inférieur à', '>': 'supérieur à', '/': 'sur', '*': 'étoile', '!': 'factorielle', '%': 'pour cent',
      '×': 'fois', '÷': 'divisé par', '·': 'fois', '≤': 'inférieur ou égal à', '≥': 'supérieur ou égal à', '≠': 'différent de', '≈': 'environ égal à', '∈': 'appartient à',
      '∞': "l'infini", 'π': 'pi', '√': 'racine carrée de', '²': 'au carré', '³': 'au cube', '°': 'degrés', '|': 'barre verticale'
    },
    scripts: { 2: 'au carré', 3: 'au cube', '*': 'étoile', '+': 'plus', '-': 'moins', '\\circ': 'degrés', '\\perp': 'orthogonal', '\\perp\\perp': 'biorthogonal', '\\prime': 'prime', '\\top': 'transposée', T: 'transposée' }
  },

  /** Option de QCM en HTML : le code entre accents graves (Python) s'affiche comme dans les énoncés. */
  optionHtml(opt) {
    return String(opt).replace(/`([^`\n]+)`/g, (m, code) => `<code class="math-inline-code">${code.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`);
  },

  /** Texte d'une option (texte libre et formules) tel qu'un lecteur d'écran doit le lire. */
  spokenOption(text) {
    return String(text).replace(/`/g, '')
      .replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$|\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|<\/?[a-z][^>]*>/gi,
        (m, a, b, c, d) => (a || b || c || d ? this.spokenTex(a || b || c || d) : ' '))
      .replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/\b(droite|vecteur|segment|intervalle|angle) \1\b/gi, '$1').trim();
  },

  /** Texte d'un bloc déjà rendu tel qu'un lecteur d'écran doit l'entendre : chaque formule KaTeX lue une fois, en français. */
  spokenContent(el) {
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.katex').forEach((k) => {
      const tex = k.querySelector('annotation');
      k.replaceWith(tex ? this.spokenTex(tex.textContent) : '');
    });
    return clone.textContent.replace(/\s+/g, ' ').trim();
  },

  spokenTex(src, inSet = false) {
    const T = this.SPOKEN_TEX;
    const s = String(src);
    const out = [];
    let i = 0;
    const spoken = (x) => this.spokenTex(x, inSet);
    const skipSpaces = () => { while (/\s/.test(s[i] || '')) i++; };
    const closeBrace = (from) => {
      let depth = 0;
      for (let j = from; j < s.length; j++) {
        if (s[j] === '\\') j++;
        else if (s[j] === '{') depth++;
        else if (s[j] === '}' && --depth === 0) return j;
      }
      return s.length;
    };
    // Source du groupe { … } ou de l'atome qui suit
    const arg = () => {
      skipSpaces();
      if (s[i] === '{') { const end = closeBrace(i); const inner = s.slice(i + 1, end); i = end + 1; return inner; }
      if (s[i] === '\\') { const cmd = /^\\(?:[a-zA-Z]+|[^a-zA-Z])/.exec(s.slice(i))[0]; i += cmd.length; return cmd; }
      return s[i++] || '';
    };
    const compound = (x) => /\b(plus|moins|fois|sur|divisé|égale|fraction|racine)\b/.test(x.replace(/^moins (?=\S+$)/, ''));
    const say = (w) => { if (w) out.push(w); };
    const closing = (x, what) => (/\s/.test(x) ? `${x}, fin ${/^[aeiou]/.test(what) ? 'd\'' : 'de '}${what}` : x);
    const bigScripts = () => {
      let sub = ''; let sup = '';
      for (;;) {
        skipSpaces();
        if (s[i] === '_') { i++; sub = spoken(arg()); } else if (s[i] === '^') { i++; sup = spoken(arg()); } else return [sub, sup];
      }
    };
    // Prochaine occurrence de closer (ignorée dans les groupes et les commandes), -1 s'il n'y en a pas
    const findClose = (from, closer, opener) => {
      let depth = 0;
      for (let j = from; j < s.length; j++) {
        if (s[j] === '\\') {
          if (closer === '\\}' && s.startsWith('\\{', j)) depth++;
          else if (closer === '\\}' && s.startsWith('\\}', j) && depth > 0) depth--;
          else if (closer[0] === '\\' && s.startsWith(closer, j) && depth === 0) return j;
          j++;
        } else if (s[j] === '{') depth++;
        else if (s[j] === '}') depth--;
        else if (opener && s[j] === opener && depth === 0) depth--;
        else if (depth === 0 && s[j] === closer) return j;
        else if (opener && s[j] === closer) depth++;
      }
      return -1;
    };
    const lastBase = () => { const k = out.length - 1; return /^indice /.test(out[k] || '') ? (out[k - 1] || '') : (out[k] || ''); };

    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch) || ch === '~' || ch === '&') { i++; continue; }

      if (ch === '\\') {
        const m = /^\\([a-zA-Z]+|[^a-zA-Z])/.exec(s.slice(i));
        if (!m) { i++; continue; }
        const c = m[1];
        i += m[0].length;
        if (T.silent.includes(c)) continue;
        if (c === 'middle') { skipSpaces(); if (s[i] === '|') { i++; say('tel que'); } continue; }
        if (c === '\\') { say(','); continue; }
        if (c === 'frac' || c === 'dfrac' || c === 'tfrac' || c === 'cfrac') {
          const num = spoken(arg()); const den = spoken(arg());
          if (compound(num) || compound(den)) say(`fraction de numérateur ${num} et de dénominateur ${den}, fin de fraction`);
          else say(`${num} sur ${den}`);
          continue;
        }
        if (c === 'sqrt') {
          let degree = '';
          if (s[i] === '[') { const end = s.indexOf(']', i); degree = s.slice(i + 1, end).trim(); i = end + 1; }
          const name = !degree ? 'racine carrée' : degree === '3' ? 'racine cubique' : `racine ${spoken(degree)}-ième`;
          say(`${name} de ${closing(spoken(arg()), 'racine')}`);
          continue;
        }
        if (c === 'binom') { const n = spoken(arg()); say(`${spoken(arg())} parmi ${n}`); continue; }
        if (c === 'vec' || c === 'overrightarrow') { say(`vecteur ${spoken(arg())}`); continue; }
        if (c === 'overline' || c === 'bar') { say(`${spoken(arg())} barre`); continue; }
        if (c === 'widehat') { say(`angle ${spoken(arg())}`); continue; }
        if (c === 'hat') { say(`${spoken(arg())} chapeau`); continue; }
        if (c === 'tilde') { say(`${spoken(arg())} tilde`); continue; }
        if (c === 'dot') { say(`${spoken(arg())} point`); continue; }
        if (c === 'overset') {
          const top = arg().trim(); const base = spoken(arg());
          say(top === '\\circ' ? `intérieur de ${base}` : `${base} surmonté de ${spoken(top)}`);
          continue;
        }
        if (c === 'xrightarrow') {
          let below = '';
          if (s[i] === '[') { const end = findClose(i + 1, ']'); below = spoken(s.slice(i + 1, end)); i = end + 1; }
          const above = spoken(arg());
          say(`tend${below ? `, quand ${below},` : ''}${above ? ` au sens ${above}` : ''} vers`);
          continue;
        }
        if (c === 'pmod') { say(`modulo ${spoken(arg())}`); continue; }
        if (c === 'to') { say(/^\s*(?:[-+\d]|\\infty)/.test(s.slice(i)) ? 'tend vers' : 'vers'); continue; }
        if (c === 'mid' && inSet) { say('tel que'); continue; }
        if (T.fonts.includes(c)) {
          say(spoken(arg()));
          // R^3 se lit « R 3 » : ce n'est pas un cube
          const dim = c === 'mathbb' && /^\s*\^\s*(?:\{(\w+)\}|(\w))/.exec(s.slice(i));
          if (dim) { say(dim[1] || dim[2]); i += dim[0].length; }
          continue;
        }
        if (T.plainText.includes(c)) {
          say(arg().replace(/\\%/g, 'pour cent').replace(/\\[a-zA-Z]+|\\.|[{}]/g, ' ').trim());
          continue;
        }
        if (c === 'begin') {
          const env = arg();
          const close = `\\end{${env}}`;
          const at = s.indexOf(close, i);
          const body = s.slice(i, at < 0 ? s.length : at);
          i = at < 0 ? s.length : at + close.length;
          const rows = body.split(/\\\\/).map((r) => r.trim()).filter(Boolean).map((r) => r.split('&').map(spoken));
          if (!/matrix/.test(env)) say(`accolade, ${rows.map((r) => r.join(' ')).join(' ; ')}, fin d'accolade`);
          else if (rows.every((r) => r.length === 1)) say(`colonne ${rows.map((r) => r[0]).join(' ; ')}, fin de colonne`);
          else say(`matrice, ${rows.map((r, k) => `ligne ${k + 1} : ${r.join(', ')}`).join(' ; ')}, fin de matrice`);
          continue;
        }
        if (c === '{') {
          const end = findClose(i, '\\}');
          if (end < 0) { say('accolade'); continue; }
          say(`ensemble ${closing(this.spokenTex(s.slice(i, end), true), 'ensemble')}`);
          i = end + 2;
          continue;
        }
        if (c === '}') { say('accolade fermante'); continue; }
        if (c === '|') {
          const end = findClose(i, '\\|');
          if (end < 0) { say('double barre'); continue; }
          say(s.slice(i, end).trim() === '\\cdot' ? 'norme' : `norme de ${closing(spoken(s.slice(i, end)), 'norme')}`);
          i = end + 2;
          continue;
        }
        if (T.functions[c]) {
          const word = T.functions[c];
          const [sub, sup] = bigScripts();
          const power = sup ? (T.scripts[sup === 'au carré' ? 2 : sup === 'au cube' ? 3 : ''] || sup) : '';
          say(`${word}${sub ? ` indice ${sub}` : ''}${power ? ` ${power}` : ''} de`);
          continue;
        }
        if (T.bigOperators[c]) {
          const word = T.bigOperators[c];
          const [sub, sup] = bigScripts();
          if (/^(?:lim|liminf|limsup)$/.test(c)) say(`${word}${sub ? ` quand ${sub}` : ''} de`);
          else if (/int$/.test(c)) say(`${word}${sub ? ` de ${sub}` : ''}${sup ? ` à ${sup}` : ''} de`);
          else say(`${word}${sub ? ` pour ${sub}` : ''}${sup ? ` à ${sup}` : ''} de`);
          continue;
        }
        say(T.words[c] || c);
        continue;
      }

      if (s.startsWith('{,}', i)) { out[out.length - 1] = `${out[out.length - 1] || ''},`; i += 3; continue; }
      if (s.startsWith('{}^t', i)) { say('transposée de'); i += 4; continue; }
      if (ch === '{') { say(spoken(arg())); continue; }
      if (ch === '}') { i++; continue; }

      if (ch === '^' || ch === '_') {
        i++;
        const raw = arg().trim();
        if (ch === '_') { say(`indice ${spoken(raw)}`); continue; }
        if (T.scripts[raw]) { say(T.scripts[raw]); continue; }
        say(`puissance ${closing(spoken(raw), 'puissance').replace(/^moins (\S+), fin de puissance$/, 'moins $1')}`);
        continue;
      }

      if (ch === "'") {
        const n = /^'+/.exec(s.slice(i))[0].length;
        i += n;
        out[out.length - 1] = `${out[out.length - 1] || ''} ${['prime', 'seconde', 'tierce'][n - 1] || `${n} primes`}`;
        continue;
      }

      if (/\d/.test(ch)) {
        const num = /^\d+(?:(?:[.,]|\{,\})\d+)*/.exec(s.slice(i))[0];
        i += num.length;
        say(num.replace(/\{,\}/g, ','));
        continue;
      }

      if (ch === '(') {
        const end = findClose(i + 1, ')', '(');
        if (end < 0) { i++; say('ouvrir parenthèse'); continue; }
        const src2 = s.slice(i + 1, end).replace(/\\right\s*$/, '');
        const base = lastBase();
        // Dans P( … | … ) ou E( … | … ), la barre se lit « sachant » (ailleurs « divise » ou « tel que »)
        const inner = spoken(/^[PE]$/.test(base) ? src2.replace(/\\(?:middle\s*\||mid\b)/g, '\\text{sachant}') : src2);
        const after = s[end + 1];
        i = end + 1;
        const fnLike = /^(?:[fghFGHPQW]|phi|psi|khi|[A-Z][a-z]+|cond|ord|rg|card|vect)(?: (?:prime|seconde|tierce))?$/.test(base)
          || (/^[uvwpqyzs](?: (?:prime|seconde|tierce))?$/.test(base) && /^[a-zA-Z]$/.test(inner))
          || (/^[EV]$/.test(base) && !/[;,]/.test(src2));
        if (fnLike) {
          say('de');
          if (/^(?:moins )?\S+(?: indice \S+)?$/.test(inner)) { say(inner); continue; }
        } else if (/^[A-Z]$/.test(base) && /;/.test(src2)) {
          say(`de coordonnées ${inner}`);
          continue;
        } else if (/^\s*[A-Z]\s*[A-Z]\s*$/.test(src2)) {
          say(`droite ${inner}`);
          continue;
        } else if (!/\s/.test(inner) && after !== '^') {
          say(inner);
          continue;
        }
        say(`ouvrir parenthèse ${inner} fermer parenthèse`);
        continue;
      }
      if (ch === ')') { i++; say('fermer parenthèse'); continue; }

      if (ch === '[' || ch === ']') {
        const seg = /^\[\s*([A-Z])\s*([A-Z])\s*([\])])/.exec(s.slice(i));
        if (seg) { say(`${seg[3] === ']' ? 'segment' : 'demi-droite'} ${seg[1]} ${seg[2]}`); i += seg[0].length; continue; }
        let depth = 0; let sep = -1; let end = -1;
        for (let j = i + 1; j < s.length && depth >= 0; j++) {
          if (s[j] === '\\') j++;
          else if (s[j] === '{' || s[j] === '(') depth++;
          else if (s[j] === '}' || s[j] === ')') depth--;
          else if (depth === 0 && sep < 0 && (s[j] === ';' || s[j] === ',')) sep = j;
          else if (depth === 0 && sep >= 0 && (s[j] === '[' || s[j] === ']')) { end = j; break; }
        }
        if (end < 0) { i++; say(ch === '[' ? 'crochet ouvrant' : 'crochet fermant'); continue; }
        const low = spoken(s.slice(i + 1, sep)); const high = spoken(s.slice(sep + 1, end));
        const bound = (x, closed) => (/infini/.test(x) ? x : `${x} ${closed ? 'inclus' : 'exclu'}`);
        say(`intervalle de ${bound(low, ch === '[')} à ${bound(high, s[end] === ']')}`);
        i = end + 1;
        continue;
      }

      if (ch === '|') {
        const end = findClose(i + 1, '|');
        if (end < 0) { i++; say(inSet ? 'tel que' : T.chars['|']); continue; }
        say(`valeur absolue de ${closing(spoken(s.slice(i + 1, end)), 'valeur absolue')}`);
        i = end + 1;
        continue;
      }

      i++;
      if (ch === ',' || ch === ';' || ch === ':' || ch === '.') {
        if (ch === ',' || ch === '.') out[out.length - 1] = `${out[out.length - 1] || ''}${ch}`;
        else say(ch);
        continue;
      }
      say(T.chars[ch] || ch);
    }
    return out.join(' ').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
  },

  /**
   * Clavier mathématique ouvert : inputmode="none" empêche le clavier du téléphone de
   * s'ouvrir par-dessus (le curseur et la saisie au clavier physique restent possibles).
   * Clavier mathématique fermé : l'attribut est retiré, le clavier normal revient.
   */
  applyMathKeyboardMode(input) {
    if (!input) return;
    const keyboard = document.getElementById('virtual-math-keyboard');
    const open = !!keyboard && keyboard.style.display !== 'none' && keyboard.style.display !== '';
    if (open) input.setAttribute('inputmode', 'none');
    else input.removeAttribute('inputmode');
  },

  /** Touche du clavier mathématique (.key-btn) appliquée à un champ ; onEnter : touche « valider ». */
  pressMathKey(btn, input, onEnter) {
    const action = btn.dataset.action;
    const val = btn.dataset.val;

    const start = (input.selectionStart !== null && input.selectionStart !== undefined) ? input.selectionStart : input.value.length;
    const end = (input.selectionEnd !== null && input.selectionEnd !== undefined) ? input.selectionEnd : input.value.length;

    if (action === 'backspace') {
      if (start === end && start > 0) {
        input.setRangeText('', start - 1, start, 'end');
      } else if (start !== end) {
        input.setRangeText('', start, end, 'end');
      }
    } else if (action === 'clear') {
      input.value = '';
    } else if (action === 'enter') {
      onEnter();
      return;
    } else if (val) {
      input.setRangeText(val, start, end, 'end');
    }

    input.dispatchEvent(new Event('input'));
    input.focus();
  },

  // Clavier virtuel mathématique
  bindVirtualKeyboard() {
    const toggleBtn = document.getElementById('btn-toggle-math-keyboard');
    const keyboard = document.getElementById('virtual-math-keyboard');

    if (toggleBtn && keyboard) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.addEventListener('click', () => {
        const isHidden = keyboard.style.display === 'none' || !keyboard.style.display;
        keyboard.style.display = isHidden ? 'grid' : 'none';
        keyboard.parentNode.classList.toggle('is-open', isHidden);
        toggleBtn.classList.toggle('active', isHidden);
        toggleBtn.setAttribute('aria-expanded', String(isHidden));
        const input = document.getElementById('math-user-input');
        if (!input) return;
        this.applyMathKeyboardMode(input);
        // Le focus suit le clavier choisi : sur mobile, rouvrir le champ affiche le clavier
        // du téléphone quand le clavier mathématique est fermé, et le laisse caché sinon.
        input.blur();
        input.focus({ preventScroll: true });
      });
    }

    document.querySelectorAll('.key-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById('math-user-input');
        if (!input) return;

        this.pressMathKey(btn, input, () => this.submitCurrentAnswer());
      });
    });
  },

  startChapterTier(chapterId, tier = 1) {
    if (!chapterId) return;
    // L'onglet d'abord : le chapitre ne charge alors que ce que l'entraînement demande
    this.setTab('train');
    this.selectChapter(chapterId);
    this.whenChaptersReady([chapterId], this.partsForTab('train'), () => {
      if (this.currentChapterId !== chapterId || this.currentTab !== 'train') return;
      if (tier && tier >= 1 && tier <= 4) {
        if (window.MathsAdaptiveEngine) {
          window.MathsAdaptiveEngine.setTier(tier);
        }
        this.renderTrainingView();
      }
      this.syncTabInUrl();
    }, () => {});
  },

  /** Graine de la série commune (?seed=…), valable seulement sur le chapitre du lien. */
  sharedSeedFor(chapterId) {
    const params = new URLSearchParams(location.search);
    const seed = params.get('seed');
    const chapter = params.get('chapitre') || params.get('chapter') || params.get('chap');
    if (!seed || !/^[a-z0-9]{1,16}$/i.test(seed) || !chapter) return null;
    return chapter.toLowerCase() === String(chapterId).toLowerCase() ? seed : null;
  },

  /**
   * Lien à graine : chaque question ne dépend que de (graine, chapitre, palier, rang dans la série).
   * Historique, progression et rappels espacés de l'élève sont écartés le temps du seul tirage ;
   * les énoncés tirés rejoignent ensuite son historique, comme d'habitude.
   */
  installSharedSeries() {
    const engine = window.MathsAdaptiveEngine;
    const gen = window.MathsGenerators;
    const { startChapterSession, nextExercise, pickStaticExercise } = engine;
    engine.startChapterSession = (...args) => {
      this._sharedSeries = null;
      return startChapterSession.apply(engine, args);
    };
    engine.nextExercise = () => {
      const chapterId = engine.state.chapterId || this.currentChapterId;
      const seed = this.sharedSeedFor(chapterId);
      if (!seed) return nextExercise.call(engine);
      const tier = engine.isTierUnlocked(chapterId, engine.state.currentTier) ? engine.state.currentTier : engine.getHighestUnlockedTier(chapterId);
      const series = this._sharedSeries || (this._sharedSeries = {});
      const run = series[tier] || (series[tier] = { rank: 0, recent: [], titles: [] });
      const personal = engine.getRecentStatements(chapterId);
      const personalTitles = engine.getRecentTitles(chapterId);
      engine._recentStatements[chapterId] = run.recent;
      engine._recentTitles[chapterId] = run.titles;
      gen._sharedHistory = run.recent.map(s => gen._statementKey(s));
      engine.pickStaticExercise = (c, t, p, r, f) => pickStaticExercise.call(engine, c, t, null, r, f);
      engine.state.skipReviewOnce = true;
      let exercise = null;
      try {
        exercise = gen.withSeed(`${seed}|${chapterId}|${tier}|${run.rank}`, () => nextExercise.call(engine));
      } finally {
        run.recent = engine._recentStatements[chapterId];
        run.titles = engine._recentTitles[chapterId];
        engine._recentStatements[chapterId] = personal;
        engine._recentTitles[chapterId] = personalTitles;
        engine.pickStaticExercise = pickStaticExercise;
        gen._sharedHistory = null;
      }
      if (exercise) {
        run.rank++;
        exercise.sharedRank = run.rank;
        if (exercise.statement) engine.rememberStatement(chapterId, exercise.statement);
      }
      return exercise;
    };
  },

  /**
   * « Partager à ma classe » : lien direct vers le chapitre, QR code à projeter et message
   * prêt à coller dans l'ENT. Le lien ne débloque aucun palier (voir checkUrlShareParams).
   */
  shareCurrentTraining() {
    const chapterId = this.currentChapterId;
    const chapter = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
    if (!chapter) return;
    const chapterName = chapter.title || chapter.shortTitle || chapterId;
    const levelName = this.getLevelName(chapter.level || this.currentLevel);
    // Même graine tant que la page reste ouverte : un lien recopié plus tard redonne la même série
    const seeds = this._shareSeeds || (this._shareSeeds = {});
    const seed = seeds[chapterId] || (seeds[chapterId] = this.sharedSeedFor(chapterId) || (Math.random().toString(36) + '000000').slice(2, 8));
    // src=classe : source GoatCounter (liste des sources en fin d'index.html) ; le QR code projeté
    // ci-dessous est le QR imprimé du chapitre (src=qr, scripts/build_qr_codes.js), figé et donc sans graine
    const linkFor = tier => `https://etabli-des-maths.fr/?chapitre=${encodeURIComponent(chapterId)}&src=classe&palier=${tier}&seed=${seed}`;
    const messageFor = tier => `Lien d'entraînement pour le chapitre « ${chapterName} » (mêmes exercices pour toute la classe) : ${linkFor(tier)}`;
    const canShare = typeof navigator.share === 'function' && this.isCoarsePointer();

    let modal = document.getElementById('share-class-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'share-class-modal';
      modal.className = 'modal-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'share-class-title');
      modal.style.display = 'none';
      modal.addEventListener('click', e => { if (e.target === modal) this.closeShareModal(); });
      document.body.appendChild(modal);
    }
    const esc = str => this.escapeHtml(str);
    const tierOptions = [1, 2, 3, 4].map(t => `<option value="${t}">${esc(this.getTierButtonLabel(t, chapter.level || this.currentLevel))}</option>`).join('');
    modal.innerHTML = `
      <div class="modal-box share-class-box">
        <div class="modal-header">
          <h2 id="share-class-title">📣 Partager à ma classe</h2>
          <button type="button" class="modal-close-btn" aria-label="Fermer" data-click="MathsApp.closeShareModal">✕</button>
        </div>
        <p class="share-class-chapter"><strong>${esc(levelName)}</strong> — ${esc(chapterName)}</p>
        <div class="share-class-qr">
          <img src="assets/qr/${encodeURIComponent(chapterId)}.svg" alt="QR code vers l'entraînement sur ce chapitre" data-fallback-src="assets/qr/site.svg" />
          <p>Projetez ce QR code : les élèves le scannent avec leur téléphone et arrivent directement sur ce chapitre. Il ne donne pas une série commune : pour les mêmes exercices à tous, envoyez le lien ci-dessous.</p>
        </div>
        <label class="share-class-label" for="share-class-tier">Palier de la série commune</label>
        <select id="share-class-tier" class="form-input">${tierOptions}</select>
        <label class="share-class-label" for="share-class-url">Lien direct</label>
        <div class="share-class-row">
          <input id="share-class-url" class="form-input" type="text" readonly value="${esc(linkFor(1))}" />
          <button type="button" class="btn-primary" data-copy="url">Copier le lien</button>
        </div>
        <label class="share-class-label" for="share-class-msg">Message pour l'ENT ou Pronote</label>
        <textarea id="share-class-msg" class="form-input" rows="3" readonly>${esc(messageFor(1))}</textarea>
        <div class="share-class-actions">
          ${canShare ? '<button type="button" class="btn-secondary" data-action="native-share">📤 Partager…</button>' : ''}
          <button type="button" class="btn-secondary" data-copy="msg">Copier le message</button>
          <button type="button" class="btn-secondary" data-action="project">🖥️ Projeter le QR code en grand</button>
        </div>
        <p class="share-class-note">Avec ce lien, les élèves au même palier reçoivent les mêmes exercices, dans le même ordre : ouvrez-le aussi pour corriger au tableau. Il n'ouvre aucun palier supérieur : quiconque n'a pas débloqué le palier choisi, vous compris sur cet appareil, travaille à son palier le plus élevé.</p>
      </div>`;

    const copy = (text, label) => {
      const done = () => this.showToast(`📋 <strong>${label} copié</strong>`);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => this.selectShareField(label));
      } else {
        this.selectShareField(label);
      }
    };
    const urlField = modal.querySelector('#share-class-url');
    const msgField = modal.querySelector('#share-class-msg');
    const tierField = modal.querySelector('#share-class-tier');
    tierField.addEventListener('change', () => {
      urlField.value = linkFor(tierField.value);
      msgField.value = messageFor(tierField.value);
    });
    modal.querySelector('[data-copy="url"]').addEventListener('click', () => copy(urlField.value, 'Lien'));
    modal.querySelector('[data-copy="msg"]').addEventListener('click', () => copy(msgField.value, 'Message'));
    const nativeShare = modal.querySelector('[data-action="native-share"]');
    if (nativeShare) {
      nativeShare.addEventListener('click', () => {
        navigator.share({ title: chapterName, text: `Entraînement sur le chapitre « ${chapterName} »`, url: urlField.value })
          .catch(err => { if (err.name !== 'AbortError') copy(urlField.value, 'Lien'); });
      });
    }
    modal.querySelector('[data-action="project"]').addEventListener('click', () => modal.classList.toggle('share-class-projecting'));
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
  },

  selectShareField(label) {
    const field = document.getElementById(label === 'Lien' ? 'share-class-url' : 'share-class-msg');
    if (field) {
      field.focus();
      field.select();
    }
    this.showToast('Sélectionné : utilisez Ctrl+C (ou un appui long) pour copier.');
  },

  closeShareModal() {
    const modal = document.getElementById('share-class-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('share-class-projecting');
    }
    document.body.classList.remove('modal-open');
  },

  /**
   * Analyse si un palier ou un rang a été débloqué et déclenche la célébration popup
   */
  handleUnlockCelebration(result) {
    if (!result || !result.isCorrect) return false;
    const badgeUps = (result.newlyUnlockedBadges || []).filter(b => b.kind === 'badge').map(b => b.upgrade);
    const shown = this.handleRankCelebration(result);
    if (!badgeUps.length) return shown;
    if (shown) {
      // Une autre célébration est déjà affichée : les badges sont signalés discrètement
      badgeUps.forEach(u => {
        const d = window.MathsBadges.describeUpgrade(u);
        this.showToast(`${d.icon} <strong>Badge ${d.title}</strong> : ${d.tier} !`, 4000);
      });
      return true;
    }
    this.celebrateBadgeUpgrades(badgeUps);
    return true;
  },

  /** Fenêtre de célébration d'un ou plusieurs nouveaux niveaux de badge (le plus haut en vedette). */
  celebrateBadgeUpgrades(ups) {
    if (!ups || !ups.length || !window.MathsBadges) return;
    const B = window.MathsBadges;
    // Un cadeau (nouvel ornement) vient de s'ouvrir : les badges sont signalés sans le recouvrir
    if (this._giftPopupAt && Date.now() - this._giftPopupAt < 2500) {
      ups.forEach(u => { const d = B.describeUpgrade(u); this.showToast(`${d.icon} <strong>Badge ${d.title}</strong> : ${d.tier} !`, 5000); });
      return;
    }
    const sorted = ups.slice().sort((a, b) => B.tierClass(b.def, b.level) - B.tierClass(a.def, a.level));
    const top = B.describeUpgrade(sorted[0]);
    const others = sorted.slice(1).map(u => { const d = B.describeUpgrade(u); return `${d.icon} ${d.title} : ${d.tier}`; });
    const isSecret = !!sorted[0].def.secret;
    this.showUnlockPopup({
      icon: top.icon,
      iconHtml: top.art && window.MathsEvents ? window.MathsEvents.artHtml(top.art, top.icon, 'event-art-xl') : '',
      category: isSecret ? '🔮 BADGE SECRET DÉVOILÉ !' : `🏅 NOUVEAU BADGE : NIVEAU ${top.tier.toUpperCase()} !`,
      title: top.title,
      chapterTitle: isSecret ? '' : `Niveau ${top.tier}`,
      description: `${top.desc}.<br>Retrouve tous tes badges dans le <strong>Bilan</strong>.`,
      perks: [`🏅 ${top.title} : ${top.tier}`].concat(others.slice(0, 2)).concat(others.length ? [] : ['⭐ Ajouté à ta vitrine de badges']),
      isMaster: top.tierClass >= 4,
      actionLabel: `Continuer`
    });
  },

  /** Choisit le badge affiché à côté du niveau dans l'en-tête (un second clic le retire). */
  setFavoriteBadge(id) {
    const data = window.MathsStorage.load();
    data.user.favoriteBadge = data.user.favoriteBadge === id ? null : id;
    window.MathsStorage.save(data);
    this.updateHeaderProfile();
    if (typeof this.renderStatsView === 'function') this.renderStatsView();
  },

  handleRankCelebration(result) {
    if (!result || !result.isCorrect) return false;

    const chapterId = this.currentChapterId;
    const chapter = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
    const lvl = this.getCurrentChapterLevel();

    const newBadges = result.newlyUnlockedBadges || [];
    const newValidatedTiers = result.newlyValidatedTiers || [];
    const tierUnlocked = result.unlockedTier || (result.leveledUp ? result.newTier : null);

    // Filtrer les badges de rang par palier (Novice, Apprenti, Chevalier, Maître, Grand Maître sans faute)
    const rankBadges = newBadges.filter(b => b.kind === 'rank');
    // Badge général de tier 4 ("Cap vers la Seconde / 3e / 4e")
    const tier4Badge = newBadges.find(b => b.id === 'tier_4_unlocked');
    // Badges de série de jours (Daily Streak)
    const streakBadges = newBadges.filter(b => b.kind === 'streak');

    const hasNewRank = rankBadges.length > 0;
    const hasNewTier = newValidatedTiers.length > 0 || (result.leveledUp && !!tierUnlocked) || !!tier4Badge;
    const hasStreakBadge = streakBadges.length > 0;
    const hasLevelUp = !!result.leveledUpProfile;

    if (!hasNewRank && !hasNewTier && !hasStreakBadge && !hasLevelUp) {
      return false;
    }

    // 0. Trophée de série de jours conquis (Daily Streak)
    if (hasStreakBadge) {
      const topStreak = streakBadges[streakBadges.length - 1];
      this.showUnlockPopup({
        iconHtml: this.streakMedal(topStreak, 'event-art-xl'),
        category: '🔥 NOUVEAU TROPHÉE DE RÉGULARITÉ !',
        title: topStreak.title,
        chapterTitle: `Série de ${topStreak.days} jours consécutifs validée !`,
        description: `Incroyable assiduité ! Tu as maintenu ta flamme pendant <strong>${topStreak.days} jours consécutifs</strong> sur L'Établi des Maths.<br>${topStreak.desc || ''}`,
        perks: [
          `🔥 Série : ${topStreak.days} jours`,
          `🏆 Trophée débloqué dans ton passeport`,
          `⭐ Persévérance exemplaire`
        ],
        actionLabel: `Continuer l'entraînement`
      });
      return true;
    }

    // 0 bis. Trophée Grand Maître : chapitre réussi de 0 % à 100 % sans aucune erreur
    const perfectBadge = rankBadges.find(b => b.tier === 5);
    if (perfectBadge) {
      this.showUnlockPopup({
        iconHtml: this.rankMedal(5, 'event-art-xl'),
        category: '🌟 TROPHÉE GRAND MAÎTRE : SANS ERREUR NI INDICE !',
        title: perfectBadge.title,
        chapterTitle: chapter ? `${chapter.num} — ${chapter.shortTitle || chapter.title}` : '',
        description: `Exceptionnel ! Tu as mené <em>${chapter ? (chapter.shortTitle || chapter.title) : 'ce chapitre'}</em> de <strong>0 % à 100 %</strong> sans <strong>aucune erreur ni indice</strong>. C'est le plus haut trophée d'un chapitre.`,
        perks: [
          `🌟 Titre ${perfectBadge.title}`,
          `💎 100 % de maîtrise`,
          `🏅 Trophée ajouté à ton passeport`
        ],
        isMaster: true,
        actionLabel: `Continuer l'entraînement`
      });
      return true;
    }

    // 1. Déblocage combiné : Rang + Palier
    if (hasNewRank && hasNewTier) {
      const topRank = rankBadges[rankBadges.length - 1];
      const topTier = newValidatedTiers.length > 0 ? Math.max(...newValidatedTiers) : (tierUnlocked || topRank.tier || 1);
      const nextTierName = `Palier ${topTier + 1}`; // dans une phrase : « au Palier 2 », « le Palier 3 »
      const isMaster = topRank.tier === 4 || topTier >= 4 || result.mastery >= 100;

      this.showUnlockPopup({
        iconHtml: this.rankMedal(topRank.tier, 'event-art-xl'),
        category: isMaster ? '👑 MAÎTRISE TOTALE & RANG SUPRÊME !' : '🎉 NOUVEAU RANG & PALIER DÉBLOQUÉS !',
        title: topRank.title,
        chapterTitle: chapter ? `${chapter.num} — ${chapter.shortTitle || chapter.title}` : '',
        description: isMaster
          ? `Exceptionnel ! Tu as atteint <strong>100 % de maîtrise</strong> sur <em>${chapter ? (chapter.shortTitle || chapter.title) : 'ce chapitre'}</em> et débloqué le titre suprême de <strong>${topRank.title}</strong> !`
          : `Félicitations pour tes efforts ! Tu as validé le <strong>Palier ${topTier}</strong> et conquis le rang honorifique de <strong>${topRank.title}</strong>.<br>${topTier < 4 ? `Le <strong>${nextTierName}</strong> est maintenant ouvert !` : 'Tous les paliers de ce chapitre sont conquis !'}`,
        perks: [
          `🎖️ Titre ${topRank.title}`,
          topTier < 4 ? `🚀 ${nextTierName} débloqué` : `💎 100 % de réussite`,
          `🏅 Trophée ajouté à ton passeport`
        ],
        isMaster,
        actionLabel: topTier < 4 ? `Passer au ${nextTierName}` : `Continuer l'entraînement`,
        advanceOnAction: topTier < 4
      });
      return true;
    }

    // 2. Uniquement un Rang honorifique débloqué
    if (hasNewRank) {
      const topRank = rankBadges[rankBadges.length - 1];
      const isMaster = topRank.tier === 4 || result.mastery >= 100;
      this.showUnlockPopup({
        iconHtml: this.rankMedal(topRank.tier, 'event-art-xl'),
        category: isMaster ? '👑 RANG SUPRÊME DÉBLOQUÉ !' : '🏆 NOUVEAU RANG DÉBLOQUÉ !',
        title: topRank.title,
        chapterTitle: chapter ? `${chapter.num} — ${chapter.shortTitle || chapter.title}` : '',
        description: `Félicitations pour tes progrès constants ! Grâce à ta réussite sur ce chapitre, tu accèdes au rang honorifique de <strong>${topRank.title}</strong> !`,
        perks: [
          `🎖️ Rang ${topRank.title}`,
          `🏅 Trophée ajouté au passeport`,
          `⭐ Progression enregistrée`
        ],
        isMaster,
        actionLabel: `Continuer l'entraînement`
      });
      return true;
    }

    // 3. Uniquement un Palier débloqué / validé
    if (hasNewTier) {
      const validatedTier = newValidatedTiers.length > 0 ? Math.max(...newValidatedTiers) : tierUnlocked;
      const nextTierName = `Palier ${validatedTier + 1}`;
      const nextTierTitle = validatedTier < 4 ? this.getTierName(validatedTier + 1, lvl) : 'Maîtrise totale';
      const isMax = validatedTier >= 4;

      this.showUnlockPopup({
        icon: isMax ? '💎' : '🚀',
        category: isMax ? '💎 PALIER SUPRÊME CONQUIS !' : '🚀 NOUVEAU PALIER DÉBLOQUÉ !',
        title: !isMax ? nextTierTitle : 'Maîtrise totale',
        chapterTitle: chapter ? `${chapter.num} — ${chapter.shortTitle || chapter.title}` : '',
        description: !isMax
          ? `Bravo ! Tu as validé le <strong>Palier ${validatedTier}</strong> avec <strong>${result.mastery} % de maîtrise</strong>.<br>Le <strong>${nextTierName}</strong> est maintenant ouvert !`
          : `Exceptionnel ! Tu as validé tous les paliers de ce chapitre avec <strong>100 % de maîtrise</strong> !`,
        perks: [
          !isMax ? `🎯 Accès aux exercices du ${nextTierName}` : `👑 Tous les paliers conquis`,
          `📈 Maîtrise en hausse : ${result.mastery} %`,
          `⚡ +${result.xpEarned} XP gagnés`
        ],
        isMaster: isMax,
        actionLabel: !isMax ? `Passer au ${nextTierName}` : `Continuer l'entraînement`,
        advanceOnAction: !isMax
      });
      return true;
    }

    // 4. Montée de niveau de profil (Progression de Niveau d'Expérience)
    if (hasLevelUp) {
      const lvlInfo = (window.MathsStorage && typeof window.MathsStorage.getLevelProgressInfo === 'function')
        ? window.MathsStorage.getLevelProgressInfo()
        : { level: result.userLevel || 2, rankTitle: "Apprenti de l'Établi", xpNeeded: 75 };

      this.showUnlockPopup({
        icon: '⭐',
        category: '⭐ NIVEAU SUPÉRIEUR ATTEINT !',
        title: `Niveau ${result.userLevel}`,
        chapterTitle: lvlInfo.rankTitle,
        description: `Félicitations pour tes efforts ! Tu as accumulé assez d'expérience pour franchir ce cap et atteindre le <strong>Niveau ${result.userLevel}</strong> !`,
        perks: [
          `⭐ Niveau ${result.userLevel} atteint`,
          `🎓 Titre : ${lvlInfo.rankTitle}`,
          `🎯 Prochain niveau : ${lvlInfo.xpNeeded} XP nécessaires`
        ],
        actionLabel: `Continuer l'entraînement`
      });
      return true;
    }

    return false;
  },

  /**
   * Affiche le popup de félicitations au milieu de l'écran pendant 10 secondes
   */
  showUnlockPopup(data) {
    const modal = document.getElementById('reward-unlock-modal');
    if (!modal) return;

    // Nettoyer tout compte à rebours ou écouteur antérieur
    if (this._unlockInterval) clearInterval(this._unlockInterval);
    if (this._unlockTimeout) clearTimeout(this._unlockTimeout);
    if (this._unlockKeyHandler) window.removeEventListener('keydown', this._unlockKeyHandler);

    // Remplissage des éléments de l'interface
    const iconEl = document.getElementById('unlock-modal-icon');
    const catEl = document.getElementById('unlock-modal-category');
    const titleEl = document.getElementById('unlock-modal-title');
    const chapEl = document.getElementById('unlock-modal-chap');
    const descEl = document.getElementById('unlock-modal-desc');
    const perksEl = document.getElementById('unlock-modal-perks');
    const progressBar = document.getElementById('unlock-timer-progress');
    const secondsEl = document.getElementById('unlock-timer-seconds');
    const actionBtn = modal.querySelector('.reward-action-btn');

    if (iconEl) {
      // iconHtml : dessin fourni par le code (MathsEvents.artHtml), jamais un texte saisi
      if (data.iconHtml) iconEl.innerHTML = data.iconHtml; else iconEl.textContent = data.icon || '🏆';
      iconEl.classList.toggle('is-gift', !!data.gift);
    }
    if (catEl) catEl.textContent = data.category || 'FÉLICITATIONS !';
    if (titleEl) titleEl.textContent = data.title || 'Nouveau Titre !';
    if (chapEl) chapEl.textContent = data.chapterTitle || '';
    if (descEl) descEl.innerHTML = data.description || 'Félicitations pour tes progrès !';

    if (perksEl) {
      const perks = data.perks || ['🏅 Trophée débloqué'];
      perksEl.innerHTML = perks.map(p => `<span class="reward-perk-pill">${p}</span>`).join('');
    }

    if (actionBtn) {
      actionBtn.innerHTML = data.actionLabel ? `<span>${data.actionLabel}</span> ➔` : `<span>Continuer l'entraînement</span> ➔`;
      actionBtn.onclick = () => {
        this.closeUnlockPopup();
        if (data.advanceOnAction) {
          const nextBtn = document.getElementById('btn-next-exercise');
          if (nextBtn && nextBtn.style.display !== 'none') {
            nextBtn.click();
          }
        }
      };
    }

    // Effets sonores et visuels festifs
    if (data.isMaster && window.MathsAudio) {
      window.MathsAudio.playMastery();
    } else if (window.MathsAudio) {
      window.MathsAudio.playLevelUp();
    }
    if (window.MathsConfetti) {
      window.MathsConfetti.launch(3500);
    }

    // Compte à rebours de 10 secondes (10 000 ms), suspendu tant que la souris est sur la carte,
    // et désactivable (bouton « Garder ouvert » ou navigation au clavier) : WCAG 2.2.1
    const totalDuration = 10000;
    let remainingMs = totalDuration;
    let lastTick = Date.now();
    let hovered = false;
    const card = modal.querySelector('.reward-modal-card');
    const timerText = document.getElementById('unlock-timer-text');
    const keepBtn = document.getElementById('unlock-keep-open-btn');
    if (progressBar) progressBar.style.width = '100%';
    if (timerText) timerText.innerHTML = 'Fermeture automatique dans <strong id="unlock-timer-seconds">10</strong>s';
    if (keepBtn) keepBtn.style.display = '';
    const keepOpen = () => {
      if (this._unlockInterval) clearInterval(this._unlockInterval);
      this._unlockInterval = null;
      if (progressBar) progressBar.style.width = '0%';
      if (timerText) timerText.textContent = 'Fermeture automatique désactivée';
      if (keepBtn) keepBtn.style.display = 'none';
    };
    if (keepBtn) keepBtn.onclick = keepOpen;
    if (card) {
      card.onmouseenter = () => { hovered = true; };
      card.onmouseleave = () => { hovered = false; lastTick = Date.now(); };
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');

    // Décompte fluide et régulier
    this._unlockInterval = setInterval(() => {
      const now = Date.now();
      if (!hovered) remainingMs = Math.max(0, remainingMs - (now - lastTick));
      lastTick = now;
      const remainingSec = Math.ceil(remainingMs / 1000);
      const percent = (remainingMs / totalDuration) * 100;
      const secondsNow = document.getElementById('unlock-timer-seconds');

      if (progressBar) progressBar.style.width = `${percent}%`;
      if (secondsNow) secondsNow.textContent = remainingSec;

      if (remainingMs <= 0) {
        this.closeUnlockPopup();
      }
    }, 100);

    // Fermeture par raccourci clavier (Échap ou Entrée / Espace) ; Tab = navigation : on arrête le décompte
    this._unlockKeyHandler = (e) => {
      if (e.key === 'Tab') { keepOpen(); return; }
      const t = e.target;
      // Entrée / Espace sur un bouton de la modale (✕, Garder ouvert…) : action native du bouton
      if ((e.key === 'Enter' || e.code === 'Space') && t && t.closest && t.closest('#reward-unlock-modal') && t.matches('button') && !t.classList.contains('reward-action-btn')) return;
      if (e.key === 'Escape' || e.key === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        this.closeUnlockPopup();
        if (data.advanceOnAction && (e.key === 'Enter' || e.code === 'Space')) {
          const nextBtn = document.getElementById('btn-next-exercise');
          if (nextBtn && nextBtn.style.display !== 'none') {
            nextBtn.click();
          }
        }
      }
    };
    window.addEventListener('keydown', this._unlockKeyHandler);
  },

  /**
   * Ferme le popup de félicitations et stoppe le compte à rebours
   */
  closeUnlockPopup() {
    const modal = document.getElementById('reward-unlock-modal');
    if (this._unlockInterval) {
      clearInterval(this._unlockInterval);
      this._unlockInterval = null;
    }
    if (this._unlockTimeout) {
      clearTimeout(this._unlockTimeout);
      this._unlockTimeout = null;
    }
    if (this._unlockKeyHandler) {
      window.removeEventListener('keydown', this._unlockKeyHandler);
      this._unlockKeyHandler = null;
    }

    if (modal) {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    }
  },
});

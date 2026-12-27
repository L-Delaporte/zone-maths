/**
 * Moteur algorithmique de la Zone Optimale d'Apprentissage (ZPD / Flow)
 * Gère la montée en difficulté adaptative, l'étayage bienveillant par paliers
 * et le calcul de l'état cognitif en temps réel.
 */

window.MathsAdaptiveEngine = {
  // État de la session en cours
  state: {
    chapterId: null,
    currentTier: 1, // 1: Socle, 2: Guidé, 3: Brevet, 4: Défi Seconde
    consecutiveSuccesses: 0,
    currentExercise: null,
    mistakesOnCurrent: 0,
    usedHintsCount: 0,
    sessionHistory: [] // [{ exerciseId, isCorrect, tier, hintsUsed }]
  },

  getCurrentLevel() {
    const targetCid = this.state.chapterId || (window.MathsApp && window.MathsApp.currentChapterId);
    if (targetCid) {
      const ch = (window.MATHS_CHAPTERS || []).find(c => c.id === targetCid);
      if (ch && ch.level) return ch.level;
      if (targetCid.startsWith('6')) return '6eme';
      if (targetCid.startsWith('5')) return '5eme';
      if (targetCid.startsWith('4')) return '4eme';
      if (targetCid.startsWith('3')) return '3eme';
      if (targetCid.startsWith('2')) return '2nde';
      if (/^1TC\d/.test(targetCid)) return '1tc';
      if (/^1T\d/.test(targetCid)) return '1techno';
      if (targetCid.startsWith('1')) return '1ere';
      if (targetCid.startsWith('T')) return 'tale';
      if (targetCid.startsWith('L1')) return 'L1';
      if (targetCid.startsWith('L2')) return 'L2';
      if (targetCid.startsWith('L3')) return 'L3';
    }
    if (window.MathsApp && window.MathsApp.currentLevel) {
      return window.MathsApp.currentLevel;
    }
    if (window.MathsStorage && window.MathsStorage.getCurrentLevel) {
      return window.MathsStorage.getCurrentLevel() || '3eme';
    }
    return '3eme';
  },

  getTierDisplayName(tier, level = null) {
    const lvl = level || this.getCurrentLevel();
    const t = parseInt(tier, 10);
    if (lvl === '6eme') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === '5eme') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === '4eme') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === '2nde') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Approfondissement",
        4: "Palier 4 : Défi 1ère Spé"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === '1ere' || lvl === '1tc' || lvl === '1techno' || lvl === 'tale' || lvl === 'lycee') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Objectif Bac",
        4: "Palier 4 : Défi & Approfondissement"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === 'crpe') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement & Méthodes",
        3: "Palier 3 : Niveau Concours",
        4: "Palier 4 : Problèmes & Justifications"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === 'sante' || lvl === 'pass') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement & Méthodes",
        3: lvl === 'pass' ? "Palier 3 : Niveau Partiels" : "Palier 3 : Objectif Santé",
        4: "Palier 4 : Problèmes & Interprétation"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === 'agreg') {
      const names = {
        1: "Palier 1 : Socle & Réflexes",
        2: "Palier 2 : Entraînement & Méthodes",
        3: "Palier 3 : Niveau Écrit",
        4: "Palier 4 : Niveau Oral & Rigueur"
      };
      return names[t] || `Palier ${t}`;
    } else if (lvl === 'veto') {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement & Méthodes",
        3: "Palier 3 : Niveau Concours",
        4: "Palier 4 : Problèmes & Démonstrations"
      };
      return names[t] || `Palier ${t}`;
    } else if (['L1', 'L2', 'L3', 'licence'].includes(lvl)) {
      const names = {
        1: "Palier 1 : Socle & Définitions",
        2: "Palier 2 : Entraînement & Méthodes",
        3: "Palier 3 : Niveau Examen",
        4: "Palier 4 : Démonstrations & Rigueur"
      };
      return names[t] || `Palier ${t}`;
    } else {
      const names = {
        1: "Palier 1 : Socle & Automatismes",
        2: "Palier 2 : Entraînement Guidé",
        3: "Palier 3 : Objectif Brevet",
        4: "Palier 4 : Défi Seconde"
      };
      return names[t] || `Palier ${t}`;
    }
  },

  /**
   * Vérifie si un palier est débloqué pour un chapitre donné.
   * Règle d'or : pour débloquer un palier, il faut d'abord avoir validé/terminé le précédent.
   * Palier 1 toujours débloqué d'office.
   */
  /**
   * Chapitres dont les 4 paliers sont ouverts d'emblée : la progression palier par palier n'y a pas de sens
   * (épreuve d'entretien du CAPES : on choisit directement le type de question à travailler).
   * La validation des paliers, la maîtrise et les trophées fonctionnent comme ailleurs.
   */
  OPEN_TIER_CHAPTERS: ['capes-oral2', 'capes-oral2-cas'],

  isTierUnlocked(chapterId, tier) {
    const t = parseInt(tier, 10) || 1;
    if (t <= 1) return true; // Palier 1 toujours accessible
    if (!chapterId) return false;
    if (this.OPEN_TIER_CHAPTERS.includes(chapterId)) return t <= 4;

    const progress = window.MathsStorage.getChapterProgress(chapterId);
    const valTiers = progress.validatedTiers || [];
    const successes = progress.successesByTier || {};
    const mastery = progress.mastery || 0;

    // Palier 2 : débloqué si Palier 1 validé (maîtrise >= 25%)
    if (t === 2) {
      return valTiers.includes(1) || mastery >= 25;
    }
    // Palier 3 : débloqué si Palier 2 validé (maîtrise >= 50%)
    if (t === 3) {
      return valTiers.includes(2) || (this.isTierUnlocked(chapterId, 2) && mastery >= 50);
    }
    // Palier 4 : débloqué si Palier 3 validé (maîtrise >= 75%)
    if (t === 4) {
      return valTiers.includes(3) || (this.isTierUnlocked(chapterId, 3) && mastery >= 75);
    }
    return false;
  },

  /**
   * Retourne le palier débloqué le plus élevé pour un chapitre
   */
  getHighestUnlockedTier(chapterId) {
    for (let t = 4; t >= 1; t--) {
      if (this.isTierUnlocked(chapterId, t)) return t;
    }
    return 1;
  },

  // =========================================================================
  // MODÈLE DE PROGRESSION (v2) : validation d'un palier sur fenêtre glissante
  // =========================================================================
  /**
   * Chaque question traitée au palier « frontière » (premier palier non validé) laisse une trace :
   *   1     : juste du premier coup, sans indice
   *   0,75  : juste du premier coup avec un indice demandé (0,5 avec les deux indices)
   *   0,5   : juste au 2e essai (saisie) ; 0,25 au 3e essai
   *   0     : fausse (saisie)
   *   −1/(k−1) : QCM à k choix faux du premier coup, même s'il est ensuite trouvé par élimination
   *           (correction du hasard : un élève qui répond au hasard a une espérance nulle).
   * Chaque question a aussi une pastille (tierMarks) : g = juste du premier coup, h = juste du premier coup
   * avec indice, o = juste après une erreur, r = plusieurs erreurs ou non trouvée.
   * Un palier est validé quand les WINDOW dernières pastilles comptent au moins TARGET bonnes réponses
   * du premier coup (g ou h), ou TARGET + 1 si un indice a été utilisé dans la fenêtre (choix du professeur),
   * avec au moins MIN_ANSWERS questions. Les traces numériques servent aux messages d'aide. L'objectif ne s'abaisse jamais, même après de nombreuses questions
   * (choix du professeur : les paliers montent déjà vite).
   * Un palier validé ne se perd jamais ; la maîtrise affichée vaut 25 % par palier validé
   * plus l'avancement vers l'objectif du palier en cours.
   */
  PROGRESSION: {
    MODEL_VERSION: 2,
    WINDOW: 8,
    TARGET: 6,
    MIN_ANSWERS: 6,
    REVIEW_EVERY: 5, // une question de rappel d'un palier validé toutes les 5 questions
    REVIEW_AFTER_MS: 20 * 3600 * 1000 // rappel d'échauffement si le chapitre n'a pas été travaillé depuis 20 h
  },

  /** Nombre de paliers validés consécutivement depuis le palier 1. */
  countValidatedTiers(p) {
    const v = (p && p.validatedTiers) || [];
    let n = 0;
    while (n < 4 && v.includes(n + 1)) n++;
    return n;
  },

  /**
   * Migration douce d'une progression enregistrée avec l'ancien modèle (gains cumulés plafonnés) :
   * les paliers déjà atteints restent validés et l'avancement dans le palier en cours est conservé
   * sous forme de réussites déjà acquises. Idempotent ; modifie et renvoie `p`.
   */
  ensureProgressModel(p) {
    if (!p) return p;
    const cfg = this.PROGRESSION;
    if (p.tierModel === cfg.MODEL_VERSION && p.tierWindows) return p;
    const mastery = Number.isFinite(p.mastery) ? p.mastery : 0;
    const validated = new Set((p.validatedTiers || []).map(Number).filter(t => t >= 1 && t <= 4));
    [25, 50, 75, 100].forEach((thr, i) => { if (mastery >= thr) validated.add(i + 1); });
    const maxV = validated.size ? Math.max(...validated) : 0;
    for (let t = 1; t <= maxV; t++) validated.add(t);
    p.validatedTiers = [...validated].sort((a, b) => a - b);
    p.tierWindows = { 1: [], 2: [], 3: [], 4: [] };
    p.tierAnswered = { 1: 0, 2: 0, 3: 0, 4: 0 };
    p.tierLastAt = p.tierLastAt || {};
    const vc = this.countValidatedTiers(p);
    if (vc < 4) {
      const inTier = Math.max(0, mastery - 25 * vc);
      const seed = Math.min(cfg.TARGET - 1, Math.ceil((inTier / 25) * cfg.TARGET));
      for (let i = 0; i < seed; i++) p.tierWindows[vc + 1].push(1);
      p.tierAnswered[vc + 1] = seed;
    }
    p.tierModel = cfg.MODEL_VERSION;
    p.mastery = this.computeMastery(p);
    return p;
  },

  /** Pastilles du palier (g, h, o, r), alignées sur les traces ; déduites des traces pour les anciennes données. */
  tierMarksOf(p, tier) {
    const win = (p && p.tierWindows && p.tierWindows[tier]) || [];
    const m = p && p.tierMarks && p.tierMarks[tier];
    return (Array.isArray(m) && m.length === win.length) ? m : win.map(c => this.markFromCredit(c));
  },

  /** Objectif : TARGET bonnes réponses sur les WINDOW dernières, une de plus si un indice a servi dans la fenêtre. */
  getTierTarget(p, tier) {
    const recent = this.tierMarksOf(p, tier).slice(-this.PROGRESSION.WINDOW);
    return this.PROGRESSION.TARGET + (recent.includes('h') ? 1 : 0);
  },

  /** Nombre de bonnes réponses du premier coup (pastilles vertes, claires comprises) dans la fenêtre. */
  windowGood(p, tier) {
    return this.tierMarksOf(p, tier).slice(-this.PROGRESSION.WINDOW).filter(m => m === 'g' || m === 'h').length;
  },

  isTierObjectiveMet(p, tier) {
    const answered = (p.tierAnswered && p.tierAnswered[tier]) || 0;
    return answered >= this.PROGRESSION.MIN_ANSWERS
      && this.windowGood(p, tier) >= this.getTierTarget(p, tier);
  },

  /** Maîtrise affichée (0-100) : 25 % par palier validé + avancement vers l'objectif du palier en cours. */
  computeMastery(p) {
    const vc = this.countValidatedTiers(p);
    if (vc >= 4) return 100;
    const t = vc + 1;
    const frac = Math.max(0, Math.min(1, this.windowGood(p, t) / this.getTierTarget(p, t)));
    return 25 * vc + Math.min(24, Math.floor(25 * frac));
  },

  /** Nombre minimal de bonnes réponses (du premier coup, sans indice) encore nécessaires pour valider `tier`. */
  remainingCorrectFor(p, tier) {
    const win = ((p.tierWindows && p.tierWindows[tier]) || []).slice();
    const marks = this.tierMarksOf(p, tier).slice();
    let answered = (p.tierAnswered && p.tierAnswered[tier]) || 0;
    const sim = { tierWindows: { [tier]: win }, tierMarks: { [tier]: marks }, tierAnswered: { [tier]: answered } };
    for (let k = 0; k <= this.PROGRESSION.WINDOW + this.PROGRESSION.MIN_ANSWERS; k++) {
      if (this.isTierObjectiveMet(sim, tier)) return k;
      win.push(1);
      marks.push('g');
      sim.tierAnswered[tier] = ++answered;
    }
    return this.PROGRESSION.WINDOW;
  },

  /**
   * État lisible de la progression d'un chapitre (pour l'affichage et les messages).
   */
  getTierProgressStatus(chapterId, progressObj = null) {
    const raw = progressObj || window.MathsStorage.getChapterProgress(chapterId);
    const p = this.ensureProgressModel(JSON.parse(JSON.stringify(raw || {})));
    const vc = this.countValidatedTiers(p);
    if (vc >= 4) {
      return { complete: true, validatedCount: 4, tier: 4, mastery: 100, window: [], target: 0, remaining: 0,
        message: 'Tous les paliers sont validés : continue à t\'entraîner librement pour entretenir tes acquis.' };
    }
    const tier = vc + 1;
    const cfg = this.PROGRESSION;
    const fullWin = p.tierWindows[tier] || [];
    const recent = fullWin.slice(-cfg.WINDOW);
    const marks = this.tierMarksOf(p, tier).slice(-cfg.WINDOW);
    const target = this.getTierTarget(p, tier);
    const remaining = this.remainingCorrectFor(p, tier);
    const answered = p.tierAnswered[tier] || 0;
    const goal = tier < 4 ? `débloquer le Palier ${tier + 1}` : 'valider tout le chapitre';
    let message = remaining <= 1
      ? `Encore 1 bonne réponse pour ${goal} !`
      : `Encore ${remaining} bonnes réponses pour ${goal}.`;
    return {
      complete: false, validatedCount: vc, tier, window: recent, marks, target, remaining, answered,
      mastery: this.computeMastery(p),
      objective: `Objectif du Palier ${tier} : ${target} bonnes réponses du premier coup sur les ${cfg.WINDOW} dernières questions${target > cfg.TARGET ? ' (une de plus, car un indice a été utilisé)' : ''}`,
      message,
      // Version courte, pour tenir sur une ligne à côté des pastilles
      shortObjective: `Objectif du Palier ${tier} : ${target} réussites du premier coup sur ${cfg.WINDOW}${target > cfg.TARGET ? ' (une de plus : indice utilisé)' : ''}`,
      shortMessage: `Encore ${Math.max(1, remaining)} pour ${goal}${remaining <= 1 ? ' !' : '.'}`
    };
  },

  /**
   * Couleur de la pastille d'une question : g = juste du premier coup, h = juste du premier coup avec indice,
   * o = juste après une erreur, r = juste après plusieurs erreurs, ou pas (encore) trouvée.
   */
  answerMark(isCorrect, mistakesBefore, hintsUsed) {
    if (!isCorrect) return 'r';
    if (mistakesBefore === 0) return hintsUsed > 0 ? 'h' : 'g';
    return mistakesBefore === 1 ? 'o' : 'r';
  },

  /** Pastille déduite d'une trace (anciennes données sans pastilles enregistrées). */
  markFromCredit(c) {
    return c >= 1 ? 'g' : c >= 0.75 ? 'h' : c >= 0.5 ? 'o' : 'r';
  },

  /** Crédit d'une question selon le déroulé (essais, indices, type QCM). */
  answerCredit(exercise, isCorrect, mistakesBefore, hintsUsed) {
    const k = (exercise && exercise.type === 'mcq' && Array.isArray(exercise.options)) ? exercise.options.length : 0;
    const isMcq = k >= 2;
    if (!isCorrect) return isMcq ? -1 / (k - 1) : 0;
    if (mistakesBefore === 0) return hintsUsed >= 2 ? 0.5 : (hintsUsed === 1 ? 0.75 : 1);
    // QCM réussi après une erreur : simple élimination, la trace négative est conservée
    if (isMcq) return -1 / (k - 1);
    return mistakesBefore === 1 ? 0.5 : 0.25;
  },

  /** Palier validé le moins récemment travaillé (révision espacée), parmi les paliers < maxTier. */
  pickReviewTier(p, maxTier) {
    const vc = this.countValidatedTiers(p);
    const candidates = [];
    for (let t = 1; t < maxTier && t <= vc; t++) candidates.push(t);
    if (!candidates.length) return null;
    const last = p.tierLastAt || {};
    candidates.sort((a, b) => (last[a] || 0) - (last[b] || 0));
    return candidates[0];
  },

  /**
   * Initialise ou reprend une session pour un chapitre donné
   */
  startChapterSession(chapterId, forceTier = null) {
    const progress = window.MathsStorage.getChapterProgress(chapterId);
    this.state.chapterId = chapterId;
    this.state.seasonEvent = null;

    let targetTier = forceTier || progress.currentTier || 1;
    if (!this.isTierUnlocked(chapterId, targetTier)) {
      targetTier = this.getHighestUnlockedTier(chapterId);
    }

    this.state.currentTier = targetTier;
    this.state.manualTierSelected = (forceTier && this.isTierUnlocked(chapterId, forceTier)) ? true : false;
    this.state.consecutiveSuccesses = 0;
    this.state.mistakesOnCurrent = 0;
    this.state.usedHintsCount = 0;
    this.state.sessionHistory = [];
    this.state.sessionQuestionCount = 0;

    return this.nextExercise();
  },

  /**
   * Question à saisie dont la réponse est « vrai », « faux », « oui » ou « non » : transformée en QCM à deux
   * boutons (Vrai / Faux ou Oui / Non, dans cet ordre). La consigne « Répondre par vrai ou faux » est retirée
   * de l'énoncé ; indices, corrigé et progression sont inchangés. Retourne true si l'exercice a été transformé.
   */
  binaryToMcq(ex) {
    if (!ex || ex.options || ex.choices || ['mcq', 'case3', 'order'].includes(ex.type)) return false;
    if (typeof ex.answer !== 'string' && typeof ex.answer !== 'boolean') return false;
    const raw = String(ex.answer).trim();
    const canon = this._canonWords(raw);
    if (canon !== 'oui' && canon !== 'non') return false;
    // Libellés : ceux de la réponse attendue (« faux » → Vrai / Faux), sinon ceux de la consigne
    const st = String(ex.statement || '');
    const trueFalse = /^(vrai|faux|vraie|fausse)$/i.test(raw) ? true
      : /^(oui|non)$/i.test(raw) ? false
        : /vraie? ou fau(x|sse)/i.test(st) && !/oui ou non/i.test(st);
    ex.type = 'mcq';
    ex.binaryChoice = true;
    ex.options = trueFalse ? ['Vrai', 'Faux'] : ['Oui', 'Non'];
    ex.choices = ex.options;
    ex.correctIndex = canon === 'oui' ? 0 : 1;
    ex.answer = ex.options[ex.correctIndex];
    delete ex.answerType;
    if (typeof ex.statement === 'string') {
      // Consigne seule, en italique (*…*) ou en texte simple ; jamais à l'intérieur d'un passage en gras
      const ask = '(?:Répondre|Réponds|Répondez|Saisir|Saisis|Écrire|Écris|Indiquer|Indique)\\s+(?:par\\s+)?(?:«\\s*)?(?:vrai|oui)(?:\\s*»)?\\s+ou\\s+(?:par\\s+)?(?:«\\s*)?(?:faux|non)(?:\\s*»)?\\s*\\.?';
      const core = '(?:Répondre|Réponds|Répondez)\\s+par\\s+(?:«\\s*)?(?:vrai|oui)(?:\\s*»)?\\s+ou\\s+(?:«\\s*)?(?:faux|non)(?:\\s*»)?';
      ex.statement = ex.statement
        // Consigne qui demande aussi une justification : seule la justification reste
        .replace(new RegExp(`${core}\\s*\\(\\s*en justifiant\\s+([^)]*)\\)`, 'gi'), 'Justifier $1')
        .replace(new RegExp(`${core}\\s*(?:et|;|,)\\s*j(ustifier)`, 'gi'), 'J$1')
        .replace(new RegExp(`[ \\t]*(?:^|\\s)\\*${ask}\\*(?!\\*)`, 'gim'), '')
        .replace(new RegExp(`[ \\t]+${ask}(?=\\s*$|\\s*\\n)`, 'gim'), '')
        .replace(new RegExp(`^${ask}[ \\t]*$`, 'gim'), '')
        .replace(/\s*\((?:vrai|oui)\s+ou\s+(?:faux|non)\)/gi, '')
        .replace(/[ \t]+$/gm, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }
    return true;
  },

  /**
   * Mélange aléatoirement les options d'un QCM pour garantir
   * que la bonne réponse ne soit JAMAIS prévisible ou toujours en 1ère position
   */
  shuffleMcq(exercise) {
    if (!exercise || exercise.type !== 'mcq') {
      return exercise;
    }
    // Vrai / Faux, Oui / Non : ordre fixe, plus lisible (le hasard n'apporte rien à deux choix)
    if (exercise.binaryChoice) {
      exercise._mcqShuffled = true;
      return exercise;
    }
    if (!exercise.options && exercise.choices) {
      exercise.options = exercise.choices;
    }
    if (!exercise.options || exercise.options.length <= 1) {
      return exercise;
    }
    const origIndex = this._mcqCorrectIndex(exercise);
    if (this._mcqIsBroken(exercise)) {
      console.error('QCM non mélangé (bonne réponse introuvable) :', exercise.id || exercise.statement);
      return exercise;
    }

    // Déduplication défensive des options
    const uniqueOptions = [];
    const uniqueExplanations = [];
    let newCorrectIdx = 0;
    exercise.options.forEach((opt, idx) => {
      const existingIdx = uniqueOptions.indexOf(opt);
      if (existingIdx === -1) {
        if (idx === origIndex) newCorrectIdx = uniqueOptions.length;
        uniqueOptions.push(opt);
        if (exercise.explanations) uniqueExplanations.push(exercise.explanations[idx]);
      } else if (idx === origIndex) {
        newCorrectIdx = existingIdx;
      }
    });

    const items = uniqueOptions.map((opt, i) => ({
      opt,
      exp: uniqueExplanations[i] !== undefined ? uniqueExplanations[i] : null,
      isCorrect: i === newCorrectIdx
    }));

    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }

    exercise.options = items.map(it => it.opt);
    if (exercise.explanations) {
      exercise.explanations = items.map(it => it.exp);
    }
    exercise.correctIndex = items.findIndex(it => it.isCorrect);
    exercise._mcqShuffled = true;
    return exercise;
  },

  /** Indice de la bonne réponse d'un QCM (-1 si son texte ne figure pas parmi les options) */
  _mcqCorrectIndex(exercise) {
    if (exercise.correctIndex !== undefined) return exercise.correctIndex;
    const options = exercise.options || exercise.choices || [];
    return exercise.answer ? options.indexOf(exercise.answer) : 0;
  },

  /** QCM dont la bonne réponse n'est pas identifiable : à écarter, jamais à corriger sur la première option */
  _mcqIsBroken(exercise) {
    const options = exercise.options || exercise.choices;
    if ((exercise.type && exercise.type !== 'mcq') || !Array.isArray(options) || !options.length) return false;
    const idx = this._mcqCorrectIndex(exercise);
    return !(idx >= 0 && idx < options.length);
  },

  /** Part des exercices tirés dans la banque statique même quand le générateur répond. */
  STATIC_MIX_RATE: 0.15,
  /** Nombre d'énoncés récents mémorisés par chapitre pour éviter les répétitions. */
  RECENT_STATEMENTS_MAX: 12,

  getRecentStatements(chapterId) {
    if (!this._recentStatements) this._recentStatements = {};
    return this._recentStatements[chapterId] || [];
  },

  rememberStatement(chapterId, statement) {
    const list = this.getRecentStatements(chapterId).filter(s => s !== statement);
    list.push(statement);
    this._recentStatements[chapterId] = list.slice(-this.RECENT_STATEMENTS_MAX);
  },

  /** Types d'exercice (titres) des dernières questions du chapitre, du plus ancien au plus récent. */
  RECENT_TITLES_MAX: 6,
  VARIED_TRIES: 10,
  /** Préférer la même forme tant que son type n'est pas sorti aux trois dernières questions. */
  OTHER_FORM_COST: 3,

  getRecentTitles(chapterId) {
    if (!this._recentTitles) this._recentTitles = {};
    return this._recentTitles[chapterId] || [];
  },

  rememberTitle(chapterId, title) {
    const list = this.getRecentTitles(chapterId).concat(String(title || ''));
    this._recentTitles[chapterId] = list.slice(-this.RECENT_TITLES_MAX);
  },

  /**
   * Exercice généré dont l'énoncé est nouveau et dont le type n'est pas sorti aux dernières questions ; si le palier a peu
   * de types, celui qui est sorti il y a le plus longtemps. La forme du premier tirage (exercice du chapitre, erreur à trouver,
   * schéma…) est gardée si possible : changer de type ne doit pas multiplier les « Trouver l'erreur ». Nombre d'essais fixe et sans horloge : une série commune
   * (&seed=) reste la même pour tous. L'énoncé retenu entre dans l'historique du générateur à la fin de nextExercise.
   */
  _drawVaried(chapterId, tier, mastery, recent) {
    const G = window.MathsGenerators;
    const titles = this.getRecentTitles(chapterId);
    const held = G._noRecentSave;
    const last = titles.length ? titles[titles.length - 1] : null;
    let best = null, bestScore = -Infinity, isRepeat = false, form = null;
    G._noRecentSave = true;
    try {
      // Le même type que la question précédente : essais doublés avant de s'y résoudre
      for (let i = 0; i < this.VARIED_TRIES * (best && String(best.title || '') === last ? 2 : 1); i++) {
        const q = G.generateForChapter(chapterId, tier, mastery);
        if (!q) break;
        const seen = recent.includes(q.statement);
        const at = titles.lastIndexOf(String(q.title || ''));
        if (form === null) form = q.form;
        const sameForm = q.form === form;
        const age = at === -1 ? this.RECENT_TITLES_MAX : titles.length - 1 - at; // questions posées depuis ce type
        const score = (seen ? -100 : 0) + (age || -50) - (sameForm ? 0 : this.OTHER_FORM_COST); // age 0 : le type qui vient de sortir
        if (score > bestScore) { best = q; bestScore = score; isRepeat = seen; }
        if (!seen && at === -1 && sameForm) break;
      }
    } finally { G._noRecentSave = held; }
    return { exercise: best, isRepeat };
  },

  /**
   * Tire un exercice de la banque statique du chapitre (de préférence du palier courant),
   * en évitant les énoncés récents puis les exercices déjà réussis.
   */
  pickStaticExercise(chapterId, tier, progress, recentStatements = [], freshOnly = false) {
    const capesExos = window.CAPES_EXERCISES && window.CAPES_EXERCISES[chapterId];
    const proofExos = window.PROOF_EXERCISES && window.PROOF_EXERCISES[chapterId];
    const exercises = (window.MATHS_EXERCISES && window.MATHS_EXERCISES[chapterId]) || capesExos || proofExos || [];
    if (!exercises.length) return null;
    let pool = exercises.filter(e => e.tier === tier);
    if (!pool.length) pool = exercises;
    const fresh = pool.filter(e => !recentStatements.includes(e.statement));
    if (fresh.length) pool = fresh;
    // En complément du générateur : ne jamais resservir un énoncé vu récemment (banques d'un seul exercice par palier)
    else if (freshOnly) return null;
    const completedSet = new Set((progress && progress.completed) || []);
    const notDone = pool.filter(e => !completedSet.has(e.id));
    if (notDone.length) pool = notDone;
    return pool[Math.floor(Math.random() * pool.length)];
  },

  /**
   * Sélectionne le prochain exercice optimal selon le pourcentage de maîtrise et l'historique
   * Mode procédural infini : génère de nouvelles valeurs aléatoires à chaque tirage
   */
  // -------------------------------------------------------------------------
  // Palier d'un événement saisonnier (Noël…) : mode à part, ouvert à tous quel que soit l'avancement.
  // Il ne touche ni la maîtrise, ni les paliers validés, ni le sans-faute (Grand Maître), ni la révision
  // espacée : seuls les compteurs de l'édition (data.events, js/events.js) et l'XP progressent.
  // -------------------------------------------------------------------------
  /** Niveau et domaine des questions de fête pour un chapitre (complexes et congruences : maths expertes). */
  seasonTarget(chapterId) {
    const chap = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
    if (!chap) return null;
    const app = window.MathsApp;
    const levels = window.MathsChapterLevels ? window.MathsChapterLevels.of(chap) : [chap.level];
    const level = app && levels.includes(app.currentLevel) ? app.currentLevel : chap.level;
    const domain = /^TX/.test(chap.id) && chap.domain === 'nombres' ? 'expertes' : chap.domain;
    return { level, domain };
  },

  /** Palier de fête disponible pour le chapitre en cours (événement actif, collège ou lycée), ou null. */
  seasonPalierFor(chapterId) {
    const E = window.MathsEvents;
    const t = this.seasonTarget(chapterId || this.state.chapterId);
    return E && t ? E.palierFor(t.level) : null;
  },

  /** Entre dans le palier de fête (les générateurs doivent être chargés : MathsEvents.ensureContent). */
  setSeasonMode() {
    const ev = this.seasonPalierFor();
    if (!ev || !window.MathsSeasonalGenerators) return null;
    this.state.seasonEvent = ev.id;
    this.state.consecutiveSuccesses = 0;
    return this.nextExercise();
  },

  _nextSeasonalExercise() {
    const chapterId = this.state.chapterId;
    const ev = this.seasonPalierFor(chapterId);
    const t = this.seasonTarget(chapterId);
    const G = window.MathsSeasonalGenerators;
    if (!ev || !t || !G || ev.id !== this.state.seasonEvent) {
      // Fin de l'événement pendant la séance : retour au parcours habituel
      this.state.seasonEvent = null;
      return this.nextExercise();
    }
    const recent = this.getRecentStatements(chapterId);
    let q = null;
    for (let attempt = 0; attempt < 8; attempt++) {
      q = G.generate(t.level, t.domain, ev.id);
      if (!q || !recent.includes(q.statement)) break;
    }
    if (!q) { this.state.seasonEvent = null; return this.nextExercise(); }
    q = this._copyExercise(q);
    q.id = `${chapterId}-gen-${ev.id}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    q.chapterId = chapterId;
    q.tier = this.state.currentTier || 1;
    q.seasonEvent = ev.id;
    q.isReview = false;
    if (q.type === 'mcq') {
      if (!q.choices) q.choices = q.options;
      this.shuffleMcq(q);
      if (q.correctIndex !== undefined && q.options && q.options[q.correctIndex]) q.answer = q.options[q.correctIndex];
    }
    if (q.solution && q.statement) q.solution = this.formatSolutionWithInitialExpr(q.statement, q.solution);
    this.rememberStatement(chapterId, q.statement);
    this.state.currentExercise = q;
    this.state.mistakesOnCurrent = 0;
    this.state.usedHintsCount = 0;
    this.state.answerEntry = null;
    return q;
  },

  /** Correction d'une question de fête : mêmes étapes (indices, corrigé), sans toucher à la progression du chapitre. */
  _submitSeasonalAnswer(exercise, isCorrect) {
    const E = window.MathsEvents;
    const firstSubmission = !this.state.answerEntry;
    const alreadyCorrect = !!(this.state.answerEntry && this.state.answerEntry.correct);
    this.state.answerEntry = { seasonal: true, correct: alreadyCorrect || isCorrect };
    const mistakesBefore = this.state.mistakesOnCurrent;
    const hintsUsed = this.state.usedHintsCount;
    const ornamentsBefore = E ? E.ornaments(window.MathsStorage.load()).filter(o => o.unlocked).map(o => o.id) : [];
    const ev = E ? E.get(exercise.seasonEvent) : null;
    if (E && ev) E.recordPalier(ev.id, this.state.chapterId, { firstSubmission, firstCorrect: isCorrect && !alreadyCorrect });
    const counts = E && ev ? E.counts(window.MathsStorage.load(), ev.id) : { palierCorrect: 0 };
    const label = ev && ev.palier ? ev.palier.label : 'Palier de fête';
    const progressMessage = `${ev && ev.palier ? ev.palier.icon + ' ' : ''}${label} : ${counts.palierCorrect} bonne${counts.palierCorrect > 1 ? 's' : ''} réponse${counts.palierCorrect > 1 ? 's' : ''} pendant les fêtes. Ta maîtrise du chapitre et tes paliers ne sont pas modifiés.`;

    if (isCorrect) {
      this.state.consecutiveSuccesses++;
      const base = (ev && ev.palier && ev.palier.xp) || 20;
      const xpEarned = alreadyCorrect ? 0 : Math.max(5, base - (hintsUsed + mistakesBefore) * 3);
      const xpResult = xpEarned ? window.MathsStorage.addXp(xpEarned) : window.MathsStorage.load().user;
      const mastery = (window.MathsStorage.getChapterProgress(this.state.chapterId) || {}).mastery || 0;
      const newlyUnlockedBadges = this.checkBadges(xpResult, mastery);
      const app = window.MathsApp;
      if (app && typeof app.announceNewOrnaments === 'function') app.announceNewOrnaments(ornamentsBefore);
      return {
        isCorrect: true, seasonal: true, leveledUp: false, levelUpMessage: '', newTier: this.state.currentTier,
        unlockedTier: null, newlyValidatedTiers: [], newlyUnlockedBadges, tierCapReached: false, tierCapMessage: '',
        nextTierToAdvance: null, xpEarned, totalXp: xpResult.xp, userLevel: xpResult.level,
        leveledUpProfile: !!xpResult.leveledUp, mastery, isReview: false, progressMessage,
        solution: this.formatSolutionWithInitialExpr(exercise.statement, exercise.solution),
        feedback: `${mistakesBefore || hintsUsed ? 'Réponse correcte !' : 'Bravo ! Réponse correcte du premier coup.'}${ev && ev.palier ? ' ' + ev.palier.icon : ''}`
      };
    }
    this.state.mistakesOnCurrent++;
    this.state.consecutiveSuccesses = 0;
    const common = { isCorrect: false, seasonal: true, isReview: false, progressMessage, supportMessage: '' };
    if (this.state.mistakesOnCurrent === 1) {
      return Object.assign(common, { stage: 'hint1', hint: exercise.hint1, message: 'Pas tout à fait ! Voici un coup de pouce :' });
    }
    if (this.state.mistakesOnCurrent === 2) {
      return Object.assign(common, { stage: 'hint2', hint: this._secondHint(exercise), message: 'Toujours pas ! Voici un rappel :' });
    }
    return Object.assign(common, {
      stage: 'solution',
      solution: this.formatSolutionWithInitialExpr(exercise.statement, exercise.solution),
      message: 'Voici la correction détaillée étape par étape.',
      canStepDown: false
    });
  },

  /** Question suivante ; twin : exercice déjà tiré à poser tel quel (voir nextTwin). */
  nextExercise(twin = null) {
    if (!this.state.chapterId && window.MathsApp && window.MathsApp.currentChapterId) {
      this.state.chapterId = window.MathsApp.currentChapterId;
    }
    if (this.state.seasonEvent) return this._nextSeasonalExercise();
    const progress = window.MathsStorage.getChapterProgress(this.state.chapterId);
    const mastery = (progress && progress.mastery !== undefined) ? progress.mastery : 0;
    // Détermination du palier actif pour cet exercice :
    // S'assurer que le palier en cours (state.currentTier ou progress.currentTier) est débloqué
    const maxUnlocked = this.getHighestUnlockedTier(this.state.chapterId);
    let targetTier = this.state.currentTier || (progress ? progress.currentTier : 1) || 1;

    // Si le palier demandé n'est pas/plus débloqué, repli sur le palier max débloqué
    if (!this.isTierUnlocked(this.state.chapterId, targetTier)) {
      targetTier = maxUnlocked;
      this.state.manualTierSelected = false;
    }

    this.state.currentTier = targetTier;

    // Révision espacée : une question de rappel d'un palier déjà validé toutes les REVIEW_EVERY questions,
    // et en échauffement quand le chapitre n'a pas été travaillé depuis longtemps.
    // La question de rappel n'entre pas dans l'objectif du palier en cours (pas de pénalité).
    const cfg = this.PROGRESSION;
    const qIndex = this.state.sessionQuestionCount || 0;
    this.state.sessionQuestionCount = qIndex + 1;
    let genTier = this.state.currentTier;
    let isReview = false;
    if (progress && this.state.currentTier >= 2 && !this.state.skipReviewOnce) {
      const modelP = this.ensureProgressModel(JSON.parse(JSON.stringify(progress)));
      const longBreak = qIndex === 0 && progress.lastPracticedAt && (Date.now() - progress.lastPracticedAt) > cfg.REVIEW_AFTER_MS;
      const periodic = qIndex > 0 && (qIndex % cfg.REVIEW_EVERY) === cfg.REVIEW_EVERY - 1;
      if (longBreak || periodic) {
        const rt = this.pickReviewTier(modelP, this.state.currentTier);
        if (rt) { genTier = rt; isReview = true; }
      }
    }
    this.state.skipReviewOnce = false;
    // « Refaire un exercice du même type » : mêmes titre et palier que la question ratée, autre énoncé
    if (twin) {
      genTier = twin.tier;
      isReview = twin.tier < this.state.currentTier;
    }

    let candidate = null;
    const chapterId = this.state.chapterId;
    const recent = this.getRecentStatements(chapterId);
    const staticPick = (freshOnly = false) => this.pickStaticExercise(chapterId, genTier, progress, recent, freshOnly);

    // 1. Génération procédurale (nouvelles valeurs à chaque tirage), sans revoir un énoncé récent ni, si possible, un type récent
    if (window.MathsGenerators && typeof window.MathsGenerators.generateForChapter === 'function') {
      const { exercise: randExo, isRepeat } = twin ? { exercise: twin, isRepeat: false } : this._drawVaried(chapterId, genTier, mastery, recent);
      if (randExo) {
        randExo.tier = genTier;
        randExo.id = `${chapterId}-dyn-t${genTier}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
        candidate = randExo;
      }
      // Générateur à court d'énoncés nouveaux (ou mélange occasionnel) : puiser dans la banque statique
      if (candidate && !twin && (isRepeat || Math.random() < this.STATIC_MIX_RATE)) {
        const written = staticPick(true);
        if (written && (isRepeat || !this.getRecentTitles(chapterId).includes(String(written.title || '')))) candidate = written;
      }
    }

    // 2. Repli catalogue statique si le générateur procédural n'est pas disponible pour ce chapitre
    if (!candidate) {
      candidate = staticPick();
    }

    for (let tries = 0; candidate && this._mcqIsBroken(candidate) && tries < 5; tries++) {
      console.error('QCM écarté (bonne réponse introuvable) :', candidate.id || candidate.statement);
      candidate = staticPick();
    }

    if (candidate && candidate.statement) {
      this.rememberStatement(chapterId, candidate.statement);
      this.rememberTitle(chapterId, candidate.title);
      const G = window.MathsGenerators;
      if (G && !G._noRecentSave && typeof G._saveRecentStatement === 'function') G._saveRecentStatement(chapterId, candidate.statement);
    }

    if (candidate) {
      // Cloner l'exercice pour isoler les options du catalogue
      candidate = this._copyExercise(candidate);
      // Réponse binaire (vrai/faux, oui/non) : deux boutons plutôt qu'une saisie
      this.binaryToMcq(candidate);
      // Normaliser choices -> options si nécessaire et mélanger
      if (candidate.type === 'mcq' || (!candidate.type && (candidate.options || candidate.choices))) {
        if (!candidate.type) candidate.type = 'mcq';
        if (!candidate.options && candidate.choices) candidate.options = candidate.choices;
        if (!candidate.choices && candidate.options) candidate.choices = candidate.options;
        if (candidate.correctIndex === undefined && candidate.answer && candidate.options && candidate.options.includes(candidate.answer)) {
          candidate.correctIndex = candidate.options.indexOf(candidate.answer);
        }
        this.shuffleMcq(candidate);
        if (candidate.correctIndex !== undefined && candidate.options && candidate.options[candidate.correctIndex]) {
          candidate.answer = candidate.options[candidate.correctIndex];
        }
      }
      if (candidate.type === 'case3') this.shuffleCase3(candidate);
      if (!candidate.hint1 && candidate.hint) {
        candidate.hint1 = candidate.hint;
      }
      if (!candidate.solution && candidate.explanation) {
        candidate.solution = candidate.explanation;
      }
      // Renoter systématiquement l'expression de départ au début du calcul dans la solution
      if (candidate.solution && candidate.statement) {
        candidate.solution = this.formatSolutionWithInitialExpr(candidate.statement, candidate.solution);
      }
    }

    if (candidate) {
      // Les exercices de la banque statique gardent leur palier d'origine ; seul le palier du tirage fait foi
      if (!candidate.tier) candidate.tier = genTier;
      candidate.isReview = isReview && parseInt(candidate.tier, 10) < this.state.currentTier;
    }

    this.state.currentExercise = candidate;
    this.state.mistakesOnCurrent = 0;
    this.state.usedHintsCount = 0;
    this.state.answerEntry = null;

    return candidate;
  },

  /**
   * Forcer manuellement un palier (permet à l'élève de choisir son défi parmi les paliers débloqués)
   */
  setTier(tier) {
    const t = parseInt(tier, 10);
    if (t >= 1 && t <= 4) {
      if (!this.isTierUnlocked(this.state.chapterId, t)) {
        return false; // Palier verrouillé !
      }
      this.state.seasonEvent = null; // retour du palier de fête au parcours habituel
      this.state.currentTier = t;
      this.state.manualTierSelected = true;
      this.state.consecutiveSuccesses = 0;
      this.state.skipReviewOnce = true; // la première question après un changement de palier est bien de ce palier
      window.MathsStorage.updateChapterProgress(this.state.chapterId, p => {
        p.currentTier = t;
        return p;
      });
      return this.nextExercise();
    }
    return null;
  },

  /**
   * Évalue la réponse fournie par l'élève (true / false).
   * Saisie exacte : voir analyzeAnswer (règles de correction détaillées).
   */
  validateAnswer(userAnswer, exercise) {
    if (!exercise) return false;

    // Étude de cas en trois étapes (règle de droit, réaction immédiate, action durable) :
    // juste seulement si les trois choix sont justes
    if (exercise.type === 'case3') {
      const steps = Array.isArray(exercise.steps) ? exercise.steps : [];
      if (!Array.isArray(userAnswer) || !steps.length || userAnswer.length !== steps.length) return false;
      return steps.every((st, i) => parseInt(userAnswer[i], 10) === st.correctIndex);
    }

    // Type QCM
    if (exercise.type === 'mcq' || exercise.options || exercise.choices) {
      const chosenIndex = parseInt(userAnswer, 10);
      if (!isNaN(chosenIndex) && exercise.correctIndex !== undefined) {
        return chosenIndex === exercise.correctIndex;
      }
      if (userAnswer !== undefined && userAnswer !== null && exercise.options && exercise.correctIndex !== undefined) {
        return String(userAnswer).trim() === String(exercise.options[exercise.correctIndex]).trim();
      }
      if (userAnswer !== undefined && userAnswer !== null && exercise.answer) {
        return String(userAnswer).trim() === String(exercise.answer).trim();
      }
      return false;
    }

    if (exercise.type === 'exact') return this.analyzeAnswer(userAnswer, exercise).correct;
    return false;
  },

  /*
   * ======================================================================================
   * CORRECTION DES SAISIES EXACTES
   * ======================================================================================
   * La réponse attendue (exercise.answer, texte brut) fixe à la fois la VALEUR et la FORME attendues.
   * exercise.acceptedAnswers (facultatif) : autres réponses attendues, jugées avec les mêmes règles.
   *
   * 1. Mots (« oui », « aucune », « isocèle »…) : comparaison sans casse, accents, ponctuation, articles
   *    (le, la, les, l', un, une, des, du, de, d') ni pluriel simple (s final), plus des groupes de
   *    synonymes : oui = vrai ; non = faux ; aucune = ∅ = { } = ensemble vide = pas de solution ;
   *    impossible = n'existe pas ; +∞ = infini…
   * 2. n-uplets « (a;b) » : composante par composante, avec les règles ci-dessous ; « ; » sépare
   *    toujours ; sans « ; », une virgule voisine d'un espace sépare, ou toute virgule entre parenthèses
   *    (voir _readUserTuple). Séparation illisible : conseil « tuple », sans compter d'erreur.
   * 3. Nombres et expressions : analyseur sans eval (entiers, décimaux à virgule ou point, fractions,
   *    signes, parenthèses, puissances, √n, √(…), sqrt, racine, π, pi, produits implicites 2π, 3√2).
   *    Égalité des valeurs à 1e-9 près en relatif (erreurs d'arrondi machine seulement), égalité
   *    stricte entre deux quotients d'entiers :
   *      - réponse attendue décimale (« 0,06 ») : la valeur arrondie demandée, exactement ;
   *        « 0,0609 » est refusé (un message invite à arrondir, sans compter d'erreur) ;
   *      - réponse attendue exacte (fraction au développement décimal infini, √, π) : un décimal
   *        approché est refusé (message « valeur exacte attendue »), même avec beaucoup de décimales ;
   *        une fraction au développement fini accepte son écriture décimale exacte (1,25 pour 5/4).
   *    Puis contrôle de la FORME :
   *      - réponse attendue « nombre simple » (entier, décimal, fraction, écriture scientifique,
   *        puissance de 10) : la saisie doit aussi être un nombre simple ; un calcul (« 2*3 »), une
   *        racine (« √4 ») ou une puissance (« 2^3 ») de même valeur est refusé. Ensuite, c'est la
   *        CONSIGNE (exercise.statement) qui décide : écriture scientifique ou seule puissance de 10,
   *        fraction, fraction irréductible, écriture décimale (voir _requiredForm) ; sans consigne de
   *        forme, seule la valeur compte (2,5 pour 5/2, 10000000 pour 10^7) ;
   *      - réponse attendue avec √, π ou une puissance (autre que de 10) : la saisie doit employer
   *        les mêmes symboles, pas plus souvent (« π+π » refusé pour « 2π »), avec une racine
   *        simplifiée (√12 → 2√3), sans racine au dénominateur et des fractions irréductibles,
   *        sauf si la réponse attendue elle-même ne respecte pas l'une de ces règles.
   *    Les écritures équivalentes simplifiées sont acceptées : 2√3/3 = (2/3)√3 = 2*√3/3 ;
   *    3π/4 = 3/4π (lecture de gauche à droite) ; (1+√5)/2 = 1/2 + √5/2 ; a/-b = -a/b.
   * 4. Unités en fin de saisie (voir UNITS) : retirées avant comparaison, mais une unité d'une autre
   *    grandeur que celles de l'énoncé, ou autre que celle demandée (« en cm² »), vaut un conseil.
   */

  /** Copie d'un exercice. Les erreurs prévues (fautes) sont reprises telles quelles : une copie JSON viderait leurs expressions régulières. */
  _copyExercise(exercise) {
    const copy = JSON.parse(JSON.stringify(exercise));
    if (exercise.fautes) copy.fautes = exercise.fautes;
    return copy;
  },

  /** Égalité numérique « exacte » : deux entiers doivent être égaux ; sinon 1e-9 en relatif (erreurs d'arrondi machine seulement) */
  _closeEnough(u, e) {
    if (Number.isInteger(u) && Number.isInteger(e) && Math.abs(e) < 1e14) return u === e;
    // Marge fixe pour les erreurs d'arrondi, sauf face à une réponse minuscule : 2 × 10^-18 n'est pas 2 × 10^-17
    return Math.abs(u - e) <= 1e-9 * Math.abs(e) + (e !== 0 && Math.abs(e) < 1e-12 ? 0 : 1e-15);
  },

  /** Normalisation commune des chaînes (comparaison textuelle) */
  _normalizeMath(str) {
    let s = String(str);
    let guard = 0;
    // LaTeX imbriqué (\frac{2\sqrt{3}}{3}) : de l'intérieur vers l'extérieur, avant tout retrait d'accolades
    while (/\\sqrt\{[^{}]*\}|\\[dt]?frac\{[^{}]*\}\{[^{}]*\}/.test(s) && guard++ < 20) {
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
        .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/, '(($1)/($2))');
    }
    return s
      .trim()
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/[÷⁄∕]/g, '/')
      .replace(/\\?frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/^(?:≈|≃|~|environ\b)\s*/, '').replace(/\s*\benviron\s*$/, '').replace(/º/g, '°')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => '^' + [...m].map((c) => this.SUPERSCRIPTS[c]).join(''))
      // Écritures scientifiques usuelles, avant que virgules et espaces ne les rendent ambiguës :
      // 2,7 x 10^5 ; 6,02.10^23 ; 2,7 10^5 ; 2,7e5
      .replace(/(\d)\s*(?:x|\.|\s)\s*(?=10\s*\^)/g, '$1*')
      .replace(/^([-+]?\d+(?:[.,]\d+)?)e([-+]?\d+)$/, '$1*10^$2')
      .replace(/,/g, '.')
      .replace(/\s+/g, '')
      .replace(/\.$/, '')
      .replace(/(\d)[*×·](?=[a-z])/g, '$1') // 10*x -> 10x
      .replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/\binf\b/g, '∞')
      // Une seule écriture : exp(−0,3), e^−0,3 et e^(−0,3) ; ln 7 et ln(7). « e^2x » reste distinct de e^(2x).
      .replace(/([a-z\\])?exp\(/g, (m, avant) => (avant ? m : 'e^('))
      .replace(/([a-z\\])?e\^\((-?(?:\d+(?:\.\d+)?|[a-z]))\)/g, (m, avant, k) => (avant ? m : `e^${k}`))
      .replace(/^(-?)1\/e(?:\^\(?(\d+(?:\.\d+)?|[a-z])\)?)?$/, (m, signe, k) => `${signe}e^-${k || 1}`) // 1/e^2 et e^(−2)
      .replace(/([a-z\\])?ln(\d+(?:\.\d+)?|[a-z])(?![\w.(^])/g, (m, avant, k) => (avant ? m : `ln(${k})`));
  },

  SUPERSCRIPTS: { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' },

  /**
   * Unités usuelles par grandeur : hint repère la grandeur dans l'énoncé ; symbols associe à chaque unité
   * ses écritures après _normalizeMath (minuscules, sans espaces, ² et ³ déjà en ^2 et ^3).
   */
  UNITS: {
    rapport: { hint: /concentration|débit|glycémie|posologie/, symbols: { mgl: 'mg/l', gl: 'g/l', mgdl: 'mg/dl', gdl: 'g/dl', mmoll: 'mmol/l', moll: 'mol/l', mgkg: 'mg/kg', mgh: 'mg/h', lh: 'l/h', mlh: 'ml/h', mlmin: 'ml/min' } },
    aire: { hint: /\baires?\b|superficie|surface|m[èe]tres?\s+carrés?/, symbols: { mm2: 'mm\\^?2', cm2: 'cm\\^?2', dm2: 'dm\\^?2', m2: 'm\\^?2', dam2: 'dam\\^?2', hm2: 'hm\\^?2', km2: 'km\\^?2', ha: 'ha|hectares?' } },
    volume: { hint: /volume|contenance|capacité|litre|m[èe]tres?\s+cubes?/, symbols: { mm3: 'mm\\^?3', cm3: 'cm\\^?3', dm3: 'dm\\^?3', m3: 'm\\^?3', ml: 'ml|millilitres?', cl: 'cl|centilitres?', dl: 'dl|décilitres?', hl: 'hl|hectolitres?', l: 'l|litres?' } },
    masse: { hint: /masse|pèse|peser|poids/, symbols: { mg: 'mg|milligrammes?', g: 'g|grammes?', kg: 'kg|kilos?|kilogrammes?', t: 't|tonnes?' } },
    duree: { hint: /durée|temps|âg[eé]|\bans?\b|années?|heures?|minutes?|secondes?|jours?|semaines?|\bmois\b/, symbols: { s: 's|sec|secondes?', min: 'min|mn|minutes?', h: 'h|heures?', j: 'j|jours?', semaine: 'semaines?', mois: 'mois', an: 'ans?|ann[ée]es?' } },
    angle: { hint: /\bangles?\b|degrés?|°|radians?|température/, symbols: { deg: '°c?|deg|degr[ée]s?(?:celsius)?', rad: 'rad|radians?' } },
    pourcent: { hint: /%|pourcent|pour cent|\btaux\b|réduction|remise|augment/, symbols: { pc: '%|pourcents?|pour-?cent' } },
    prix: { hint: /€|euro|\bprix\b|coût|coûte|tarif|pay|paie|dépens|facture|montant|somme|salaire|budget|argent/, symbols: { eur: '€|euros?' } },
    vitesse: { hint: /vitesse|allure/, symbols: { kmh: 'km/h|kilom[èe]tres?parheure', ms: 'm/s|m[èe]tres?parseconde' } },
    longueur: { hint: /longueur|distance|périmètre|hauteur|largeur|côté|rayon|diamètre|segment|arête|circonférence/, symbols: { mm: 'mm|millim[èe]tres?', cm: 'cm|centim[èe]tres?', dm: 'dm|décim[èe]tres?', dam: 'dam', hm: 'hm', km: 'km|kilom[èe]tres?', m: 'm|m[èe]tres?' } }
  },

  /** Liste des unités (une entrée par symbole), avec l'expression qui les repère en fin de saisie */
  _unitList() {
    if (!this._unitListCache) {
      this._unitListCache = [];
      Object.entries(this.UNITS).forEach(([family, def]) => Object.entries(def.symbols).forEach(([symbol, variants]) => {
        this._unitListCache.push({ family, symbol, variants, end: new RegExp(`^(.*?)(?:${variants})$`) });
      }));
      // Symboles les plus longs d'abord : « 16 km² » n'est pas « 16k » suivi de « m² », ni « 50 mg/kg » « 50 mg/ » suivi de « kg »
      this._unitListCache.sort((a, b) => b.symbol.length - a.symbol.length);
    }
    return this._unitListCache;
  },

  /** Sépare une saisie normalisée en { body, family, symbol } si elle se termine par une unité, sinon null */
  _splitUnit(clean) {
    for (const u of this._unitList()) {
      const m = clean.match(u.end);
      // Une lettre seule (m, g, h…) n'est une unité qu'après un nombre : « 2x+m » ou « cos » restent intacts
      if (m && (u.symbol.length > 1 || /(?:[\d)π]|pi)$/.test(m[1]))) return { body: m[1], family: u.family, symbol: u.symbol };
    }
    return null;
  },

  /** Grandeurs évoquées par l'énoncé et unités qu'il demande (« en cm² ») */
  _statementUnits(statement) {
    const s = String(statement || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\ben\s+\$[A-Z]\$/g, ' ') // « rectangle en $S$ » : un point, pas des secondes
      .replace(/\\(?:text|mathrm|mbox)\s*\{([^{}]*)\}/g, '$1')
      .replace(/\^?\{?\\circ\}?/g, '°')
      .replace(/\\%/g, '%')
      .replace(/\\[,;:! ]|[~$]/g, ' ')
      .replace(/\s*\^\s*\{?(\d)\}?/g, '^$1')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .toLowerCase();
    const families = new Set(Object.keys(this.UNITS).filter((f) => this.UNITS[f].hint.test(s)));
    const targets = [];
    const after = "(?![a-zà-ÿ0-9^/'’])";
    for (const u of this._unitList()) {
      // Une lettre seule (m, g, h…) ne désigne une unité qu'après un nombre ; son nom complet (mètres…) partout
      const mention = u.symbol.length === 1
        ? `[\\d}]\\s*(?:${u.variants})|(?:^|[^a-zà-ÿ])(?:${u.variants.replace(/^[a-z]\|/, '')})`
        : `(?:^|[^a-zà-ÿ])(?:${u.variants})`;
      if (new RegExp(`(?:${mention})${after}`).test(s)) families.add(u.family);
      for (const m of s.matchAll(new RegExp(`(?:^|[\\s(])en\\s+(?:${u.variants}${u.symbol === 'pc' ? '|pourcentages?' : ''})${after}(?!\\s+(?:par|carr|cub))`, 'g'))) targets.push({ family: u.family, symbol: u.symbol, at: m.index });
    }
    // Unités demandées par la question elle-même, et non celles des données (« le côté (en cm) »)
    const ask = Math.max(-1, ...[...s.matchAll(/calcul|quel|combien|donne|détermine|exprime|converti|retrouve|estime/g)].map((m) => m.index));
    return { families, targets, asked: ask < 0 ? [] : targets.filter((t) => t.at >= ask) };
  },

  /** L'unité saisie contredit-elle l'attendu ou l'énoncé (« 11° » pour une longueur, « 16 m² » si « en cm² ») ? */
  _wrongUnit(userClean, expectedClean, exercise) {
    const unit = this._splitUnit(userClean);
    if (!unit) return false;
    const expectedUnit = this._splitUnit(expectedClean);
    if (expectedUnit) return expectedUnit.family !== unit.family || expectedUnit.symbol !== unit.symbol;
    const { families, targets, asked } = this._statementUnits(exercise && exercise.statement);
    // « 0,65 % » ne vaut pas 0,65 : le signe % n'est toléré que si l'énoncé parle de pourcentage
    if (unit.family === 'pourcent' && !families.has('pourcent')) return true;
    if (families.size && !families.has(unit.family)) return true;
    // « 144 cm » pour une aire demandée « en m² »
    if (asked.length) return !asked.some((t) => t.symbol === unit.symbol);
    const same = targets.filter((t) => t.family === unit.family);
    return same.length > 0 && !same.some((t) => t.symbol === unit.symbol);
  },

  /** Retire « x = », « NNT = », « 5 = x », « S = { … } », accolades et unités usuelles en fin de saisie */
  _stripDecorations(clean) {
    const s = clean
      .replace(/^s=\s*\{/i, '').replace(/[{}]/g, '')
      .replace(/^(?:[a-zα-ω]|[a-zà-ÿœ]{2,20}|[a-zα-ω]_?\d+|x\((?:-?\d+(?:[.,]\d+)?|[a-z])\)|(?!x)[a-zα-ω]['’]{0,2}(?:_[a-z])?\([^()]*\)|(?:cos|sin|tan|det|dim|card|rg|tr|var|cov)\([^()]*\))[=≈≃]\s*/i, '') // aussi « u_3 = », « f'(0,4) = », « P_A(B) = », « P(X = 0) = », « moyenne = », « t ≈ »
      .replace(/^[a-zà-ÿœ]{3,20}:(?=[-+]?[\d(√π.])/i, '') // « moyenne : 10,1 »
      .replace(/^\([a-z](?:[;.][a-z]){1,2}\)=(?=\()/i, '') // « (x ; y) = (3 ; 4) »
      .replace(/^((?:[^=a-z]|sqrt|pi)+)=[a-zα-ω]$/i, '$1');
    const unit = this._splitUnit(s);
    return unit ? unit.body : s;
  },

  /**
   * Mots : forme canonique (minuscules, sans accents, ponctuation, articles ni pluriel simple),
   * remplacée par le représentant de son groupe de synonymes.
   */
  _canonWords(str) {
    let s = String(str).trim().toLowerCase().replace(/[’`]/g, "'");
    s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    s = s.replace(/\\(emptyset|varnothing)|\{\s*\}|ø/g, '∅').replace(/\\infty/g, '∞');
    s = s.replace(/^s\s*=\s*/, '');
    s = s.replace(/[.!?:«»"()]/g, ' ').replace(/([a-z])-(?=[a-z])/g, '$1 ');
    s = s.replace(/\b(l|d|n|qu|c)'/g, '$1 ');
    const ARTICLES = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd']);
    const INVARIABLE = new Set(['plus', 'moins', 'sans', 'dans', 'sous', 'vers', 'tres', 'alors', 'jamais', 'toujours', 'fois', 'mais', 'donc', 'pas']);
    const words = s.split(/\s+/).filter((w) => w && !ARTICLES.has(w))
      .map((w) => (w.length > 3 && /s$/.test(w) && !INVARIABLE.has(w) ? w.slice(0, -1) : w));
    s = words.join(' ').replace(/^(reponse |c est |ca |cela |ce )+/, '');
    // Positions relatives : « elles sont parallèles » = « parallèles », « elles ne sont pas coplanaires » = « non coplanaires »
    const mPos = s.match(/^(?:[a-z0-9]+\s+){0,6}?(?:(ne|n)\s+)?(?:sont|est)\s+(pas\s+)?((?:strictement |non )?(?:parallele|secante?|secant|confondue?|confondu|coplanaire|orthogonale?|orthogonaux|perpendiculaire|colineaire)\b.*)$/);
    if (mPos && !!mPos[1] === !!mPos[2]) s = (mPos[1] ? 'non ' : '') + mPos[3];
    // Sens de variation : « croissant » = « croissante », « elle est croissante » = « croissante »
    if (/\b(de)?croissante?\b|\bconstante?\b|\bmonotone\b/.test(s)) {
      s = s.replace(/\b(de)?croissante\b/g, '$1croissant').replace(/\bconstante\b/g, 'constant')
        .replace(/^(?:(?:elle|il|suite|fonction|[a-z]|[a-z] n|[a-z]_n|[a-z]_\{n\}|[a-z]n)\s+)*(?:est|sont)\s+/, '');
    }
    const GROUPS = {
      oui: ['oui', 'vrai', 'v', 'true', 'yes'],
      non: ['non', 'faux', 'f', 'false', 'no'],
      '∅': ['∅', 'aucune', 'aucun', 'aucune solution', 'aucun solution', 'pas solution', 'sans solution', 'ensemble vide',
        'vide', 'rien', 'il n y a pas solution', 'n y a pas solution', 'y a pas solution', 'zero solution', '0 solution'],
      impossible: ['impossible', 'pas possible', 'c est impossible', 'n existe pas', 'existe pas', 'inexistant', 'inexistante'],
      '+∞': ['+∞', '∞', '+ ∞', '+inf', 'inf', '+infini', 'infini', 'plus infini', '+ infini'],
      '-∞': ['-∞', '- ∞', '-inf', '-infini', 'moins infini', '- infini']
    };
    // « il n'y a aucune solution », « l'équation n'a pas de solution réelle »
    if (/^(?:(?:il|elle|equation|inequation|systeme|on)\s)?(?:(?:n|ne)\s)?(?:y\s)?(?:(?:a|admet|possede|trouve)\s)?(?:aucune?|pas|0|zero)\ssolutions?(?:\sreelle)?(?:\sdan\s(?:r|ℝ))?$/.test(s)) return '∅';
    for (const [rep, list] of Object.entries(GROUPS)) if (list.includes(s)) return rep;
    return s;
  },

  /** La réponse attendue est-elle un mot (ou une expression verbale) ? */
  _isWordAnswer(expected) {
    const c = this._canonWords(expected);
    if (['oui', 'non', '∅', 'impossible', '+∞', '-∞'].includes(c)) return true;
    return /^[a-z' ]+$/.test(c) && c.replace(/[^a-z]/g, '').length >= 2;
  },

  /**
   * Découpe un n-uplet « (a;b) », « A(a ; b) », « {a;b} », « a;b » en composantes (chaînes), ou null.
   * allowComma : « (a, b) » accepté s'il n'y a aucun « ; » (la virgule est sinon décimale).
   */
  _splitTuple(str, allowComma) {
    let s = String(str).trim().replace(/[−–—]/g, '-').replace(/^\(\s*[a-z]\w?(?:\s*[;,]\s*[a-z]\w?){1,2}\s*\)\s*=\s*(?=\()/i, ''); // « (x ; y) = (3 ; 4) »
    s = s.replace(/^(s\s*=\s*)?(?:[a-zA-Z]|[A-Z]{2}|[a-z]{2}(?=\s*=))?['’]?\s*[:=]?\s*(?=[([{])/, ''); // « A(3 ; 4) », « AB = (3 ; 4) »
    s = s.replace(/^(?:[a-zA-Z]|[A-Z]{2})['’]?\s*[:=]\s*/, '').trim();
    // parenthèses extérieures appariées : « (1+√5)/2 ; 3 » n'en a pas
    let hasParens = /^[([{].*[)\]}]$/.test(s);
    if (hasParens) {
      let depth = 0;
      for (let k = 0; k < s.length - 1; k++) {
        if ('([{'.includes(s[k])) depth++;
        else if (')]}'.includes(s[k])) depth--;
        if (depth === 0) { hasParens = false; break; }
      }
    }
    if (hasParens) s = s.slice(1, -1).trim();
    const split = (sep) => {
      const parts = [];
      let depth = 0;
      let cur = '';
      for (const ch of s) {
        if ('([{'.includes(ch)) depth++;
        else if (')]}'.includes(ch)) depth--;
        if (ch === sep && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
      }
      parts.push(cur);
      return parts.map((p) => p.trim());
    };
    let parts = split(';');
    if (parts.length === 1) {
      if (!(hasParens && allowComma && s.includes(','))) return null;
      parts = split(',');
    }
    if (parts.length < 2 || parts.length > 4 || parts.some((p) => !p)) return null;
    return parts;
  },

  /**
   * Lit un n-uplet saisi par l'élève, de n composantes, ou null. Les espaces sont libres partout.
   * Sans « ; », une virgule suivie ou précédée d'un espace sépare, une virgule collée est décimale :
   * « (9,5, 4,5) » = « 9,5 , 4,5 » = (9,5 ; 4,5), avec ou sans parenthèses.
   */
  _readUserTuple(str, n) {
    // « y = 5 et x = 2 » : chaque valeur est nommée, elle prend la place de son nom
    const named = String(str).trim().replace(/^\((.*)\)$/, '$1').split(/\s*;\s*|\s+(?:et|ou)\s+|\s*,\s*(?=[a-z]\s*=)/i).map((p) => /^([xyz])\s*=\s*([^=]+)$/i.exec(p.trim()));
    if (named.length === n && named.every(Boolean)) {
      const names = named.map((m) => m[1].toLowerCase());
      if (new Set(names).size === n) return named.map((m) => m[2].trim()).map((v, i) => [names[i], v]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((p) => p[1]);
    }
    // « 2 et 3 », « x = 2 ou x = 3 » : le mot sépare comme une virgule entourée d'espaces
    const s = String(str).replace(/\s+(?:et|ou)\s+/gi, ' , ');
    if (!s.includes(';')) {
      const spaced = this._splitTuple(s.trim().replace(/\s+,\s*|,\s+/g, ';'), false);
      if (spaced && spaced.length === n) return spaced;
      // « (9,5,4,5) » pour un couple : deux décimaux, une seule lecture possible
      const glued = n === 2 && s.replace(/\s+/g, '').match(/^\(([-+−–]?\d+,\d+),([-+−–]?\d+,\d+)\)$/);
      if (glued) return [glued[1], glued[2]];
    }
    const parts = this._splitTuple(s, true);
    return parts && parts.length === n ? parts : null;
  },

  /**
   * Assez de nombres pour n composantes, mais une séparation illisible : « (3 5) », « 3,5 » sans parenthèses,
   * « (0,5,3) », « (3 ; 5 ». Indépendant de la justesse des valeurs, pour ne rien révéler.
   */
  _unclearTuple(str, n) {
    const s = String(str).trim().replace(/^[a-zA-Z]['’]?\s*[:=]?\s*(?=[([{])/, '');
    if (!/^[\s\d()[\]{}.,;|/+−–-]+$/.test(s)) return false;
    const semis = (s.match(/;/g) || []).length;
    if (semis && semis !== n - 1) return false;
    if (semis && (s.match(/[([{]/g) || []).length === (s.match(/[)\]}]/g) || []).length) return false;
    const count = (s.match(/\d+(?:\/\d+)?/g) || []).length;
    return count >= n && count <= 2 * n;
  },

  /**
   * Un n-uplet saisi là où un seul nombre est attendu ? Jugé sur l'écriture seule, pas sur les valeurs.
   * « (3,5) » peut être un décimal : sans « ; », seulement si l'énoncé parle de coordonnées.
   */
  _tupleForNumber(userAnswer, expectedList, statement) {
    const s = String(userAnswer);
    if (!expectedList.every((e) => /^[-+\d./√π^*()]+$/.test(this._normalizeMath(e)))) return false;
    if (!s.includes(';') && !(/^[^\d]*\(.*,.*\)\s*$/.test(s) && /coordonnées|abscisse|ordonnée/i.test(String(statement || '')))) return false;
    return [2, 3].some((n) => {
      const parts = this._readUserTuple(s, n);
      return !!parts && parts.every((p) => !!this.parseMathExpression(this._stripDecorations(this._normalizeMath(p))));
    });
  },

  /** Prépare une saisie pour l'analyseur d'expressions (symboles unifiés), ou null si trop longue */
  _prepMathExpr(input) {
    let s = String(input).trim();
    if (!s || s.length > 120) return null;
    s = s.replace(/[−–—]/g, '-').replace(/[÷⁄∕]/g, '/')
      .replace(/\\left|\\right|\\[,;!: ]/g, ' ')
      .replace(/\\(times|cdot)|[×·∙⋅]/g, '*').replace(/\\div/g, '/')
      .replace(/\\pi/g, 'π');
    let guard = 0;
    // \sqrt{…} puis \frac{…}{…} de l'intérieur vers l'extérieur (imbrications : \frac{2\sqrt{3}}{3})
    while (/\\sqrt\{[^{}]*\}|\\[dt]?frac\{[^{}]*\}\{[^{}]*\}/.test(s) && guard++ < 20) {
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
        .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/, '(($1)/($2))');
    }
    s = s.replace(/\\sqrt/g, '√');
    s = s.toLowerCase()
      .replace(/racines?\s*carr[ée]es?(\s*de)?|racines?(\s*de)?|sqrt|rac/g, '√')
      .replace(/pi|π/g, 'π');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => '^(' + [...m].map((c) => this.SUPERSCRIPTS[c]).join('') + ')');
    s = s.replace(/\*\*/g, '^').replace(/,/g, '.').replace(/[{[]/g, '(').replace(/[}\]]/g, ')').replace(/\s+/g, '');
    return s;
  },

  /**
   * Analyse une expression numérique simple SANS eval. Renvoie null si la saisie n'en est pas une, sinon
   * { value, plain, decimals, frac, sci, sqrt, pi, pow, badRadical, sqrtInDen, unreduced } :
   *   plain : nombre simple (entier, décimal, fraction a/b, écriture scientifique, puissance de 10) ;
   *   decimals : nombre de décimales écrites si plain est un décimal, sinon null ;
   *   frac : [n, d] irréductible (d > 0) si la saisie est un quotient d'entiers, sinon null ;
   *   sci : { m, k } si la saisie s'écrit m × 10^k ou 10^k (k entier), sinon null ;
   *   sqrt, pi, pow : nombre de racines, de π, de puissances (hors puissances de 10) ;
   *   badRadical : radicande non entier, carré parfait ou divisible par un carré > 1 ;
   *   sqrtInDen : racine au dénominateur ; unreduced : fraction (entière) non irréductible.
   */
  parseMathExpression(input) {
    const s = this._prepMathExpr(input);
    if (!s) return null;
    const toks = [];
    for (let i = 0; i < s.length;) {
      const m = s.slice(i).match(/^(\d+(?:\.\d+)?|\.\d+)/);
      if (m) {
        const raw = m[1];
        toks.push({ t: 'num', v: Number(raw), dec: raw.includes('.') ? raw.split('.')[1].length : 0 });
        i += raw.length;
      } else if ('+-*/^()√π'.includes(s[i])) {
        toks.push({ t: 'op', v: s[i] });
        i++;
      } else {
        return null;
      }
    }
    if (!toks.length) return null;
    let i = 0;
    let depth = 0;
    const peek = () => toks[i];
    const isOp = (t, v) => t && t.t === 'op' && t.v === v;
    const startsAtom = (t) => t && (t.t === 'num' || isOp(t, 'π') || isOp(t, '√') || isOp(t, '('));
    const fail = () => { throw new Error('syntaxe'); };
    const expr = () => {
      if (++depth > 40) fail();
      let n = term();
      while (isOp(peek(), '+') || isOp(peek(), '-')) {
        const op = toks[i++].v;
        n = { t: op === '+' ? 'add' : 'sub', a: n, b: term() };
      }
      depth--;
      return n;
    };
    const term = () => {
      let n = unary();
      for (;;) {
        const t = peek();
        if (isOp(t, '*') || isOp(t, '/')) { i++; n = { t: t.v === '*' ? 'mul' : 'div', a: n, b: unary() }; } else if (startsAtom(t)) n = { t: 'mul', a: n, b: power(), implicit: true };
        else break;
      }
      return n;
    };
    const unary = () => {
      if (isOp(peek(), '-')) { i++; return { t: 'neg', a: unary() }; }
      if (isOp(peek(), '+')) { i++; return unary(); }
      return power();
    };
    const power = () => {
      const base = atom();
      if (isOp(peek(), '^')) { i++; return { t: 'pow', a: base, b: unary() }; }
      return base;
    };
    const atom = () => {
      const t = toks[i++];
      if (!t) fail();
      if (t.t === 'num') return { t: 'num', v: t.v, dec: t.dec };
      if (t.v === 'π') return { t: 'pi' };
      if (t.v === '(') {
        const e = expr();
        if (!isOp(toks[i++], ')')) fail();
        return { t: 'paren', a: e };
      }
      if (t.v === '√') {
        if (isOp(peek(), '-')) fail();
        return { t: 'sqrt', a: atom() };
      }
      return fail();
    };
    let ast;
    try {
      ast = expr();
      if (i !== toks.length) return null;
    } catch (e) {
      return null;
    }

    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    const info = { sqrt: 0, pi: 0, pow: 0, badRadical: false, sqrtInDen: false, unreduced: false };
    const strip = (n) => { while (n.t === 'paren') n = n.a; return n; };
    const isInt = (x) => Number.isFinite(x) && Math.abs(x - Math.round(x)) < 1e-9;
    const hasSqrt = (n) => n.t === 'sqrt' || (n.a && hasSqrt(n.a)) || (n.b && hasSqrt(n.b));
    // Contenu entier (pgcd des coefficients entiers) d'un numérateur ; null si inconnu
    const content = (n) => {
      n = strip(n);
      if (n.t === 'num') return n.dec === 0 ? Math.abs(n.v) : null;
      if (n.t === 'neg') return content(n.a);
      if (n.t === 'pi' || n.t === 'sqrt') return 1;
      if (n.t === 'mul') { const a = content(n.a); const b = content(n.b); return a === null || b === null ? null : a * b; }
      if (n.t === 'add' || n.t === 'sub') { const a = content(n.a); const b = content(n.b); return a === null || b === null ? null : gcd(a, b); }
      return null;
    };
    const ev = (n) => {
      switch (n.t) {
        case 'num': return n.v;
        case 'pi': info.pi++; return Math.PI;
        case 'paren': return ev(n.a);
        case 'neg': return -ev(n.a);
        case 'add': return ev(n.a) + ev(n.b);
        case 'sub': return ev(n.a) - ev(n.b);
        case 'mul': return ev(n.a) * ev(n.b);
        case 'div': {
          let d = strip(n.b);
          while (d.t === 'neg') d = strip(d.a);
          if (hasSqrt(n.b)) info.sqrtInDen = true;
          if (d.t === 'num' && d.dec === 0) {
            const c = content(n.a);
            if (d.v === 1 || (c !== null && c !== 0 && gcd(c, d.v) > 1)) info.unreduced = true;
          }
          const den = ev(n.b);
          return den === 0 ? NaN : ev(n.a) / den;
        }
        case 'pow': {
          const b = strip(n.a);
          if (!(b.t === 'num' && b.v === 10)) info.pow++;
          const e = ev(n.b);
          if (!Number.isFinite(e) || Math.abs(e) > 400) return NaN;
          return Math.pow(ev(n.a), e);
        }
        case 'sqrt': {
          info.sqrt++;
          const r = ev(n.a);
          if (!(r >= 0)) return NaN;
          if (!isInt(r) || r < 2) info.badRadical = true;
          else {
            const k = Math.round(r);
            for (let f = 2; f * f <= k; f++) if (k % (f * f) === 0) { info.badRadical = true; break; }
          }
          return Math.sqrt(r);
        }
        default: return NaN;
      }
    };
    const value = ev(ast);
    if (!Number.isFinite(value)) return null;

    // Nombre simple : n, -n, a/b, m*10^k, 10^k (parenthèses tolérées)
    const plainNum = (n) => { n = strip(n); return n.t === 'num' || (n.t === 'neg' && plainNum(n.a)); };
    const pow10 = (n) => { n = strip(n); return n.t === 'pow' && strip(n.a).t === 'num' && strip(n.a).v === 10 && plainNum(n.b) && isInt(ev(n.b)); };
    const plain = (n) => {
      n = strip(n);
      if (n.t === 'num' || pow10(n)) return true;
      if (n.t === 'neg') return plain(n.a);
      if (n.t === 'div') return plainNum(n.a) && plainNum(n.b) && Number.isInteger(ev(n.a)) && Number.isInteger(ev(n.b)); // « 8,4 ÷ 1,2 » reste à calculer
      if (n.t === 'mul' && !n.implicit) return plainNum(n.a) && pow10(n.b);
      return false;
    };
    const isPlain = plain(ast);
    let decimals = null;
    if (isPlain) {
      let n = strip(ast);
      while (n.t === 'neg') n = strip(n.a);
      if (n.t === 'num') decimals = n.dec;
    }

    const intOf = (n) => {
      n = strip(n);
      if (n.t === 'neg') { const a = intOf(n.a); return a === null ? null : -a; }
      return n.t === 'num' && n.dec === 0 ? n.v : null;
    };
    let top = strip(ast);
    let sign = 1;
    while (top.t === 'neg') { sign = -sign; top = strip(top.a); }
    let frac = null;
    if (top.t === 'div') {
      const a = intOf(top.a);
      const b = intOf(top.b);
      if (a !== null && b) {
        const g = gcd(a, b) * (b < 0 ? -1 : 1);
        frac = [sign * a / g, b / g];
      }
    }
    let sci = null;
    if (top.t === 'mul' && !top.implicit && plainNum(top.a) && pow10(top.b)) sci = { m: sign * ev(top.a), k: ev(strip(top.b).b) };
    else if (pow10(top)) sci = { m: sign, k: ev(top.b) };
    return Object.assign({ value, plain: isPlain, decimals, frac, sci }, info);
  },

  /**
   * Forme imposée par la consigne. « entier, décimal ou fraction irréductible » laisse le décimal exact :
   * seule l'irréductibilité compte alors ; « entier ou fraction irréductible » exclut le décimal.
   */
  _requiredForm(statement) {
    const s = String(statement || '').replace(/\*/g, '');
    const strict = s.replace(/entier,?\s+décimal\s+ou\s+fractions?\s+irréductibles?/gi, ' ');
    return {
      scientific: /(?:notation|écriture)\s+scientifique|forme\s+\$?a\s*\\times\s*10\^/i.test(s),
      power10: /seule\s+puissance\s+de\s+\$?10\b|forme\s+\$10\^/i.test(s),
      irreducible: /irréductible|fractions?\s+simplifiée|simplifier\s+(?:au\s+maximum\s+)?la\s+fraction/i.test(s),
      fraction: new RegExp([
        'fractions?\\s+irréductibles?(?!s|\\s+(?:(?:est|sont)\\s+)?acceptées?)',
        'forme\\s+irréductible',
        'rendre\\s+irréductible',
        "sous\\s+(?:la\\s+)?forme\\s+(?:d['’](?:une?\\s+)?(?:seule\\s+)?|de\\s+)fraction",
        'forme\\s+\\$?a\\s*/\\s*b',
        'quelle\\s+fraction',
        'fractions?\\s+simplifiée',
        'simplifier\\s+(?:au\\s+maximum\\s+)?la\\s+fraction',
        'calculer\\s+et\\s+simplifier',
        'en\\s+simplifiant',
        '(?:saisir|donner)\\s+une\\s+fraction',
        '\\(fraction(?:\\s+\\$?a\\s*/\\s*b\\$?)?\\)'
      ].join('|'), 'i').test(strict),
      decimal: /(?:écriture|forme)\s+décimale|(?:forme|saisir|donner)\s+(?:d['’]un\s+|un\s+|le\s+)?nombre\s+décimal|\((?:valeur\s+exacte,\s*)?(?:entier\s+ou\s+)?(?:nombre\s+)?décimal\)|quotient\s+décimal|réponse\s+décimale/i.test(s)
    };
  },

  /** Contrôle de forme d'un nombre simple de la bonne valeur, selon la consigne */
  _checkNumberForm(U, E, statement) {
    const form = this._requiredForm(statement);
    const normalized = (p) => p.sci && Math.abs(p.sci.m) >= 1 && Math.abs(p.sci.m) < 10;
    if ((form.scientific || form.power10) && normalized(E) && !normalized(U)
      && !(E.sci.k === 0 && !U.sci && !U.frac && Math.abs(U.value) >= 1 && Math.abs(U.value) < 10)) {
      return { correct: false, advice: form.power10 && E.sci.m === 1 ? 'power10' : 'scientific' };
    }
    if (E.frac && (U.decimals > 0 || U.sci)) {
      let d = E.frac[1];
      while (d % 2 === 0) d /= 2;
      while (d % 5 === 0) d /= 5;
      if (d !== 1) return { correct: false, advice: 'exact' };
    }
    if (form.fraction && E.frac && E.frac[1] > 1 && !U.frac) return { correct: false, advice: 'fractionForm' };
    if (form.decimal && E.decimals !== null && U.frac) return { correct: false, advice: 'decimalForm' };
    if (E.decimals !== null && U.sci) {
      // « Calculer A = 10^3 » : recopier la puissance de l'énoncé n'est pas répondre
      const copied = Math.abs(U.sci.m) === 1 && new RegExp(`10\\s*\\^\\s*\\{?\\s*${String(U.sci.k).replace('-', '[-−]')}\\s*\\}?(?!\\d)`).test(statement);
      if (form.decimal || copied) return { correct: false, advice: 'decimalForm' };
    }
    if (form.irreducible && U.unreduced && !E.unreduced) return { correct: false, advice: 'fraction' };
    return { correct: true };
  },

  /** Nombre de décimales demandé par l'énoncé (« arrondir au dixième », « à 0,01 près ») ; 0 s'il n'en dit rien. Le dernier rang cité compte. */
  _askedDecimals(statement) {
    if (/à l'(?:unité|entier)/i.test(statement)) return 0;
    let d = 0;
    for (const m of String(statement).matchAll(/(dixième|centième|millième)s?\b|\bà\s+\$?(?:0(?:\{,\}|[.,])(0*)1|10\^\{?-(\d)\}?)\$?[^.]{0,12}près/gi)) d = m[1] ? { d: 1, c: 2, m: 3 }[m[1][0].toLowerCase()] : m[3] ? +m[3] : m[2].length + 1;
    return d;
  },

  /**
   * Compare une saisie (nombre ou expression) à la réponse attendue.
   * Renvoie { correct, advice } ; advice (facultatif) : bonne valeur ou valeur proche mais forme à revoir
   * ('radical', 'denominator', 'fraction', 'fractionForm', 'decimalForm', 'scientific', 'power10', 'form',
   * 'unfinished', 'rounding', 'approx', 'exact').
   */
  _compareExpressions(userStr, expectedStr, exercise) {
    const E = this.parseMathExpression(expectedStr);
    if (!E) return { correct: false };
    const U = this.parseMathExpression(userStr);
    if (!U) return { correct: false };
    const statement = String((exercise && exercise.statement) || '');
    const sameValue = U.frac && E.frac ? U.frac[0] === E.frac[0] && U.frac[1] === E.frac[1] : this._closeEnough(U.value, E.value);
    if (sameValue) {
      // Écriture scientifique d'exposant 1 : 10^1 = 10, donc « 4,5 × 10 » vaut écriture scientifique de 45
      if (E.plain && E.sci && E.sci.k === 1 && !U.plain
        && /^\s*\$?\s*[-−]?\s*\d+(?:[.,]\d+|\{,\}\d+)?\s*(?:\*|×|·|\\times|\\cdot)\s*10\s*\$?\s*$/.test(String(userStr))) return { correct: true };
      // Calcul juste mais non terminé : « 12 - 3 » pour 9, « 1 + 3/4 » pour 7/4
      if (E.plain) return U.plain ? this._checkNumberForm(U, E, statement) : { correct: false, advice: /10\s*\^/.test(expectedStr) ? (/^\s*-?\s*10/.test(expectedStr) ? 'power10' : 'scientific') : 'unfinished' };
      if ((U.sqrt > 0) !== (E.sqrt > 0) || (U.pi > 0) !== (E.pi > 0) || (U.pow > 0) !== (E.pow > 0)) {
        return { correct: false, advice: U.plain && U.decimals ? 'exact' : null };
      }
      if (U.sqrt > E.sqrt || U.pi > E.pi || U.pow > E.pow) return { correct: false, advice: 'form' };
      if (U.badRadical && !E.badRadical) return { correct: false, advice: 'radical' };
      if (U.sqrtInDen && !E.sqrtInDen) return { correct: false, advice: 'denominator' };
      if (U.unreduced && !E.unreduced) return { correct: false, advice: 'fraction' };
      return { correct: true };
    }
    // Valeur différente : saisie correcte mais non arrondie, ou approchée au lieu d'exacte ?
    if (E.plain && E.decimals !== null && ((!statement || !U.plain) && E.decimals > 0 || /arrondi|(?:^|[^a-zà-ÿ])près|approch|troncature|tronqu|chiffres? après la virgule|\b(?:au|aux) (?:dix|cent|mill)ièmes?/i.test(statement))) {
      const p = Math.pow(10, Math.max(E.decimals, this._askedDecimals(statement))); // « au dixième » et réponse 15 : 15,4 est faux, pas « à arrondir »
      if (this._closeEnough(Math.round(U.value * p) / p, E.value)) return { correct: false, advice: U.plain ? 'rounding' : 'approx' };
    }
    const terminating = (x) => Number.isFinite(x) && Math.abs(x * 1e6 - Math.round(x * 1e6)) < 1e-6;
    if (U.plain && U.decimals > 0 && (!E.plain || !terminating(E.value)) && Math.abs(U.value - E.value) <= Math.pow(10, -U.decimals)) {
      return { correct: false, advice: 'exact' };
    }
    // Fraction attendue, valeur tapée arrondie au centième ou mieux : « 0,55 » pour 35/64 (0,546875)
    const p = Math.pow(10, U.decimals || 0);
    if (U.plain && U.decimals > 1 && E.frac && E.frac[1] > 1 && Math.abs(E.value * p - Math.round(E.value * p)) > 1e-6 && Math.abs(U.value - E.value) < 1 / p) return { correct: false, advice: 'exact' };
    return { correct: false };
  },

  /** Compare une saisie à UNE réponse attendue (voir les règles plus haut) */
  _matchExpected(userAnswer, expected, exercise) {
    const cleanUser = this._normalizeMath(userAnswer);
    const cleanExpected = this._normalizeMath(expected);
    if (!cleanUser) return { correct: false };
    if (cleanUser === cleanExpected) return { correct: true };

    // Mots et synonymes
    if (this._isWordAnswer(expected)) {
      const [u, e] = [this._canonWords(userAnswer), this._canonWords(expected)];
      return { correct: u === e || (e === '∅' && u === 'impossible') };
    }

    // n-uplets (coordonnées, solutions ordonnées…)
    const expTuple = this._splitTuple(expected, false);
    if (expTuple) {
      const userTuple = this._readUserTuple(userAnswer, expTuple.length);
      if (!userTuple) return { correct: false, advice: this._unclearTuple(userAnswer, expTuple.length) ? 'tuple' : null };
      let advice = null;
      for (let k = 0; k < expTuple.length; k++) {
        const r = this._compareComponent(userTuple[k], expTuple[k], exercise);
        if (!r.correct && !r.advice) return this._sameSetWrongOrder(userTuple, expTuple, exercise) ? { correct: false, advice: 'order' } : { correct: false };
        if (!r.correct) advice = advice || r.advice;
      }
      return advice ? { correct: false, advice } : { correct: true };
    }
    return this._compareComponent(userAnswer, expected, exercise);
  },

  /** Solutions toutes justes, données dans un autre ordre que l'ordre croissant demandé pour la saisie. « Ranger ces nombres » : là, l'ordre est la question. */
  _sameSetWrongOrder(user, expected, exercise) {
    if (!/(?:solutions?|racines|antécédents|valeurs propres|valeurs de|abscisses)\b[^.!?]{0,90}ordre croissant/i.test(String((exercise || {}).statement || ''))) return false;
    const reste = expected.slice();
    return user.every((u) => { const k = reste.findIndex((e) => this._compareComponent(u, e, exercise).correct); if (k < 0) return false; reste.splice(k, 1); return true; });
  },

  /** Somme de termes en x ou en n : l'ordre des termes et des parenthèses autour du tout ne changent pas la réponse (−1 + X vaut X − 1). */
  _sameReducedPolynomial(user, expected) {
    const lettre = expected.match(/^[\d.^+\-*/]*([xn])(?:[\d.^+\-*/]|\1)*$/);
    if (!lettre || !/.[+-]/.test(expected)) return false;
    const u = user.replace(/^\(([^()]*)\)$/, '$1');
    return new RegExp(`^[\\d.^+\\-*/${lettre[1]}]+$`).test(u) && this.checkDeveloppement(u, expected).correct;
  },

  _compareComponent(user, expected, exercise) {
    const cleanUser = this._normalizeMath(user);
    const cleanExpected = this._normalizeMath(expected);
    if (this._sameReducedPolynomial(cleanUser, cleanExpected)) return { correct: true };
    // Variante « 65% » d'une réponse 0,65 : le nombre seul n'est pas un pourcentage, il reste faux.
    const expectedUnit = this._splitUnit(cleanExpected);
    if (exercise && expected !== String(exercise.answer) && expectedUnit && expectedUnit.family === 'pourcent' && !this._splitUnit(cleanUser)) return { correct: false };
    const u = this._stripDecorations(cleanUser);
    const e = this._stripDecorations(cleanExpected);
    const result = u === e && u !== '' ? { correct: true } : this._compareExpressions(u, e, exercise);
    // « 87,5 % » pour 0,875 : même nombre, mais l'énoncé attend l'écriture sans %
    if (!result.correct && !expectedUnit && /%$/.test(cleanUser) && /^-?\d*\.?\d+$/.test(u) && /^-?\d*\.?\d+(?:\/\d+)?$/.test(e) && this._closeEnough(+u / 100, e.split('/').reduce((a, b) => a / b))) return { correct: false, advice: 'percent' };
    return result.correct && this._wrongUnit(cleanUser, cleanExpected, exercise) ? { correct: false, advice: 'unit' } : result;
  },

  /** Propositions choisies par leurs lettres (answerType 'lettres') : « ACD », « a, c et d », « D A C » ; l'ordre ne compte pas. */
  checkLettres(userAnswer, expected) {
    const lire = (s) => [...new Set(String(s).toUpperCase().replace(/\b(?:ET|AUCUNE)\b/g, ' ').match(/[A-Z]/g) || [])].sort().join('');
    if (/^\s*(?:aucune|0)\s*$/i.test(expected)) return { correct: /^\s*(?:aucune|0)\s*$/i.test(userAnswer) };
    return { correct: lire(userAnswer) === lire(expected) && lire(userAnswer) !== '' };
  },

  /** « 0,25 » ou « 1/4 » alors que l'énoncé demande un pourcentage, 25 : la proportion est juste, son écriture non. */
  _proportionForPercent(userAnswer, exercise) {
    if (!/pourcentage|(?:symbole|signe) %|\ben \\?%/i.test(String(exercise.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ''))) return false;
    const u = this._stripDecorations(this._normalizeMath(userAnswer)), e = this._stripDecorations(this._normalizeMath(exercise.answer));
    const f = u.match(/^(-?\d*\.\d+|-?\d+(?=\/))(?:\/(\d+))?$/);
    return !!f && !/%/.test(userAnswer) && /^-?\d*\.?\d+$/.test(e) && +e !== 0 && this._closeEnough(100 * f[1] / (f[2] || 1), +e);
  },

  /**
   * Analyse complète d'une saisie exacte : { correct, advice }.
   * advice n'est renseigné que si la réponse est refusée mais mérite un conseil sans pénalité.
   */
  analyzeAnswer(userAnswer, exercise) {
    const r = this._analyze(userAnswer, exercise);
    // « x2 + 3x » tapé pour « x^2 + 3x » : conseil, sans compter d'erreur
    if (!r.correct && typeof userAnswer === 'string' && /[a-z]\d/i.test(userAnswer)) {
      const s = userAnswer.replace(/([a-z])(\d)(?![\d.,])/gi, '$1^$2');
      if (s !== userAnswer && this._analyze(s, exercise).correct) return { correct: false, advice: 'exponent' };
    }
    return r;
  },

  /** Saisie ramenée à une écriture courante, avant toute comparaison. */
  _readTyped(userAnswer, exercise) {
    if (typeof userAnswer !== 'string') return userAnswer;
    const attendu = [exercise.answer].concat(exercise.acceptedAnswers || []).join(' ');
    let s = userAnswer.replace(/^\s*=\s*/, ''); // « = 12 » vaut « 12 »
    if (!/x/i.test(attendu)) s = s.replace(/([\dπ)])\s*x\s*(?=[\d(√π])/gi, '$1×'); // « 3 x √2 » : la lettre x tapée pour le signe ×
    if (!attendu.includes(':')) s = s.replace(/^((?:\s*[a-z]\s*=)?\s*-?\d+(?:[.,]\d+)?)\s*:\s*(\d+(?:[.,]\d+)?\s*)$/i, '$1/$2'); // « 7 : 4 » vaut « 7/4 »
    return /[a-z]/i.test(attendu) ? s : this._withoutCountedWord(s, exercise.statement);
  },

  /** « 10 ohms » à la question « Quelle est la résistance (en ohms) ? » : l'unité demandée, absente de UNITS, est retirée ; une autre reste, et la réponse est refusée. */
  _withoutAskedUnit(typed, statement) {
    const m = /^(\s*-?\d(?:[\d\s.,/]*\d)?)\s*([^\d\s.,;=+(){}[\]*^√π-][^\d;=+(){}[\]]{0,30}?)\s*\.?\s*$/.exec(typed);
    if (!m) return typed;
    const flat = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[·⋅.×]/g, '').replace(/μ/g, 'µ').replace(/\s+/g, ' ').trim();
    const unit = flat(m[2]), known = this._splitUnit(this._normalizeMath('1' + m[2]));
    if (!unit || (known && known.body === '1')) return typed; // unité courante : jugée par _wrongUnit
    const s = flat(String(statement || '').replace(/<[^>]*>/g, ' ').replace(/\\(?:text|mathrm|mbox)\s*\{([^{}]*)\}/g, '$1').replace(/\\Omega/g, 'Ω').replace(/\\cdot/g, '·').replace(/\\[,;:! ]|[~$*]/g, ' '));
    const start = [...s.matchAll(/(?:^|[\s(])en /g)].map((e) => s.slice(e.index + e[0].length));
    const short = { ohm: ['ohms', 'ω'], ohms: ['ohm', 'ω'], 'ω': ['ohms', 'ohm'] }[unit] || [];
    return start.some((t) => [unit, unit + 's', ...short].some((u) => t.startsWith(u) && !/^[a-zµω0-9/^'’]/.test(t.slice(u.length)))) ? m[1] : typed;
  },

  /** « 5 pages » à la question « Combien de pages complètes… ? » : le mot compté est retiré ; un autre mot reste, et la réponse est refusée. */
  _withoutCountedWord(typed, statement) {
    typed = this._withoutAskedUnit(typed, statement);
    const m = /^(\s*-?\d[\d\s.,/]*?)\s*([a-zà-ÿœ][a-zà-ÿœ'’ -]{2,40}?)\s*\.?\s*$/i.exec(typed);
    if (!m) return typed;
    const word = ` ${this._canonWords(m[2])} `;
    const counted = [...String(statement || '').replace(/\*/g, '').matchAll(/(?:combien|nombre)\s+(?:de\s+|d['’]\s*)([^?.,;:!$(]{2,60})/gi)];
    return counted.some((c) => ` ${this._canonWords(c[1]).split(' ').slice(0, 2).join(' ')} `.includes(word)) ? m[1] : typed;
  },

  _analyze(userAnswer, exercise) {
    if (!exercise || userAnswer === null || userAnswer === undefined || exercise.answer === undefined || exercise.answer === null) return { correct: false };
    userAnswer = this._readTyped(userAnswer, exercise);
    if (exercise.answerType === 'factorisation') return this.checkFactorisation(userAnswer, exercise.answer);
    if (exercise.answerType === 'developpement') return this.checkDeveloppement(userAnswer, exercise.answer);
    if (exercise.answerType === 'equationDroite') return this.checkEquationDroite(userAnswer, exercise.answer);
    if (exercise.answerType === 'canonique') return this.checkCanonique(userAnswer, exercise.answer);
    if (exercise.answerType === 'lettres') return this.checkLettres(userAnswer, exercise.answer);
    const expectedList = [exercise.answer].concat(Array.isArray(exercise.acceptedAnswers) ? exercise.acceptedAnswers : [])
      .map((e) => String(e).replace(/([a-z\\])?pi(?![a-z])/gi, (m, avant) => (avant ? m : 'π'))); // « pi » attendu : π et pi acceptés
    if (exercise.answerType === 'intervalle') {
      let adv = null;
      for (const expected of expectedList) {
        const r = this.checkIntervalle(userAnswer, String(expected), exercise);
        if (r.correct) return { correct: true };
        adv = adv || r.advice || null;
      }
      return { correct: false, advice: adv };
    }
    let advice = null;
    for (const expected of expectedList) {
      const r = this._matchExpected(userAnswer, String(expected), exercise);
      if (r.correct) return { correct: true };
      advice = advice || r.advice || null;
    }
    // Nombre mixte « 1 3/4 » ou « 1 et 3/4 », compris comme 1 + 3/4 (« 1 375/8 » est 1375/8)
    const mixed = !advice && /^\s*(-?)\s*(\d+)(?:\s*et\s*|\s+)(\d{1,2})\s*\/\s*(\d+)\s*$/i.exec(String(userAnswer));
    if (mixed) {
      const sum = mixed[1] ? `-${mixed[2]}-${mixed[3]}/${mixed[4]}` : `${mixed[2]}+${mixed[3]}/${mixed[4]}`;
      if (expectedList.some((e) => this._matchExpected(sum, String(e), exercise).advice === 'unfinished')) advice = 'unfinished';
    }
    // Réponse attendue = un nombre, mais l'élève a saisi une expression en x (ex. toute la factorisation
    // alors qu'on demande la valeur de m) : conseil sans pénalité. « x = 4 », « P(X = 0) = 0,4 » : une valeur, juste ou fausse ; « x = 6/2 = 3 », « x = 3 et y = 5 » : conseil.
    const value = this._stripDecorations(this._normalizeMath(userAnswer)), members = value.split(/[=≈≃]/);
    if (!advice && /x/i.test(String(userAnswer)) && (/x/i.test(value) || members.length > 1) && !expectedList.some((e) => /[a-z;]/i.test(String(e)))) advice = 'onlyValue';
    // « 3 × 4 = 12 » ou « 12 = 3 × 4 » pour 12 : le résultat est juste, mais seul le nombre est attendu
    if (!advice && members.length > 1 && !expectedList.some((e) => /[=≈≃a-z]/i.test(String(e)))
      && [members[members.length - 1], /^-?[\d.]+$/.test(members[0]) ? members[0] : ''].some((m) => m && expectedList.some((e) => this._matchExpected(m, String(e), exercise).correct))) advice = 'onlyValue';
    // Réponse attendue = un nombre, mais l'élève a saisi un couple ou un triplet (toutes les coordonnées au lieu de l'abscisse)
    if (!advice && this._tupleForNumber(userAnswer, expectedList, exercise.statement)) advice = 'oneNumber';
    if (!advice && this._proportionForPercent(userAnswer, exercise)) advice = 'toPercent';
    return { correct: false, advice };
  },

  /**
   * Analyse une expression polynomiale saisie par l'élève, en une seule variable x, X ou n (détectée
   * automatiquement ; x et X sont confondues) : entiers, décimaux (virgule ou point), fractions (2/3x, (2/3)x, x/3,
   * \frac{2}{3}x), + − × ^, parenthèses, multiplication implicite. Coefficients rationnels exacts.
   * Renvoie { poly, rpoly, variable, terms, factors, termList, unsimplified } :
   *   rpoly = coefficients exacts [num, den] par degré croissant, poly = leurs valeurs décimales ;
   *   variable = 'x', 'X' ou 'n' (null pour une expression constante) ;
   *   terms = nombre de termes au niveau principal ; factors = facteurs du produit principal (si terms = 1) ;
   *   termList = facteurs de chaque terme du niveau principal ({ fs, rpoly, poly }) ;
   *   chaque facteur : { rpoly, poly, paren (écrit entre parenthèses), kind ('x', 'num', 'div' = diviseur,
   *   'numFrac' = nombre entre parenthèses comme (2/3), 'paren'), inner (expression entre parenthèses) } ;
   *   unsimplified = une fraction saisie n'est pas irréductible (4/6x, 2x/4, x/1).
   * null si l'écriture n'est pas reconnue (variable autre, division par une expression en x…).
   * Pas d'eval (CSP stricte) : analyseur descendant.
   */
  parsePolyExpr(str, letter) {
    let s = String(str).replace(/\\left|\\right|\\[,;!]/g, '').replace(/\\[dt]?frac\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}/g, '($1/$2)')
      .replace(/\\[dt]?frac\s*\{\s*(\d*[A-Za-z](?:\^\d)?)\s*\}\s*\{\s*(\d+)\s*\}/g, '$1/$2')
      .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))')
      .replace(/\\times|\\cdot|[×·]/g, '*').replace(/\\div|÷/g, '/').replace(/[−–]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => this.SUPERSCRIPTS[c]).join(''))
      .replace(/\{,\}/g, ',').replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/\s+|\$/g, '');
    if (letter) s = s.replace(/[A-Za-z]/g, (c) => (c.toLowerCase() === letter.toLowerCase() ? letter : c)); // majuscule ajoutée par le clavier
    const letters = new Set(s.match(/[A-Za-z]/g) || []);
    if ([...letters].some((c) => c !== letter && !'xXn'.includes(c)) || (letters.size > 1 && (letters.has('n') || letters.has(letter)))) return null;
    const variable = letters.has(letter) ? letter : letters.has('n') ? 'n' : letters.has('x') ? 'x' : letters.has('X') ? 'X' : null;
    s = s.replace(/[A-Za-z]/g, 'x');
    if (!s || /[^0-9x+\-*/^().,]/.test(s)) return null;
    let i = 0;
    let unsimplified = false;
    let overflow = false;
    const G = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    const Q = (n, d = 1) => {
      if (d < 0) { n = -n; d = -d; }
      const g = G(n, d) || 1;
      if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) overflow = true;
      return [n / g, d / g];
    };
    const isZ = (c) => c[0] === 0;
    const trim = (p) => { while (p.length > 1 && isZ(p[p.length - 1])) p.pop(); return p; };
    const add = (p, q) => trim(Array.from({ length: Math.max(p.length, q.length) }, (_, j) => {
      const a = p[j] || [0, 1]; const b = q[j] || [0, 1];
      return Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
    }));
    const mul = (p, q) => {
      const r = Array.from({ length: p.length + q.length - 1 }, () => [0, 1]);
      p.forEach((a, j) => q.forEach((b, l) => { const c = r[j + l]; r[j + l] = Q(c[0] * a[1] * b[1] + a[0] * b[0] * c[1], c[1] * a[1] * b[1]); }));
      return trim(r);
    };
    const mk = (rpoly, o) => Object.assign({ rpoly, poly: rpoly.map((c) => c[0] / c[1]) }, o);
    const int = () => { const m = /^\d+/.exec(s.slice(i)); if (!m) return null; i += m[0].length; return parseInt(m[0], 10); };
    const num = () => { // entier ou décimal -> { q, lit (entier écrit, sinon null) }
      const m = /^(\d+)(?:[.,](\d+))?/.exec(s.slice(i));
      if (!m) return null;
      i += m[0].length;
      if (!m[2]) return { q: Q(parseInt(m[1], 10)), lit: parseInt(m[1], 10) };
      return { q: Q(parseInt(m[1] + m[2], 10), 10 ** m[2].length), lit: null };
    };
    let expr;
    const factor = () => { // base [^ entier] → liste de facteurs répétés
      let base;
      if (s[i] === '(') {
        i++; const e = expr(); if (!e || s[i] !== ')') return null; i++;
        const t0 = e.terms === 1 ? e.termList[0] : null;
        const pure = !!t0 && t0.fs.every((f) => f.kind === 'num' || f.kind === 'numFrac' || f.kind === 'div') &&
          t0.fs.filter((f) => f.kind !== 'div').length <= 1 && t0.fs.filter((f) => f.kind === 'div').length <= 1;
        const lit = pure && t0.fs.length === 1 && t0.rpoly[0][0] >= 0 ? t0.fs[0].lit : null;
        base = mk(e.rpoly, { paren: true, kind: pure ? 'numFrac' : 'paren', inner: e, lit });
      } else if (s[i] === 'x') { i++; base = mk([[0, 1], [1, 1]], { paren: false, kind: 'x' }); }
      else { const n = num(); if (!n) return null; base = mk([n.q], { paren: false, kind: 'num', lit: n.lit }); }
      let k = 1;
      if (s[i] === '^') {
        i++;
        const par = s[i] === '(';
        if (par) i++;
        k = int();
        if (k === null || k < 1 || k > 6 || (par && s[i++] !== ')')) return null;
      }
      return Array(k).fill(base);
    };
    const term = () => {
      const fs = [];
      for (;;) {
        let div = false;
        if (s[i] === '*') { if (!fs.length) return null; i++; } else if (s[i] === '/') { if (!fs.length) return null; i++; div = true; }
        const f = factor(); if (!f) return null;
        if (div) { // diviseur : constante non nulle
          let r = [[1, 1]];
          f.forEach((b) => { r = mul(r, b.rpoly); });
          if (r.length !== 1 || isZ(r[0])) return null;
          fs.push(mk([Q(r[0][1], r[0][0])], { paren: false, kind: 'div', lit: f.length === 1 ? f[0].lit : null }));
        } else fs.push(...f);
        if (i >= s.length || '+-)'.includes(s[i])) break;
      }
      // fraction non irréductible : 4/6x, 2x/4, x/1
      const lits = fs.filter((f) => f.kind !== 'div' && Number.isInteger(f.lit));
      const divs = fs.filter((f) => f.kind === 'div');
      if (divs.length === 1 && Number.isInteger(divs[0].lit) &&
        (divs[0].lit === 1 || (lits.length === 1 && G(lits[0].lit, divs[0].lit) > 1))) unsimplified = true;
      return fs;
    };
    expr = () => {
      let rpoly = [[0, 1]], terms = 0, factors = null;
      const termList = [];
      for (;;) {
        let sign = 1;
        if (s[i] === '+' || s[i] === '-') { sign = s[i] === '-' ? -1 : 1; i++; } else if (terms) break;
        const fs = term(); if (!fs) return null;
        let p = [[sign, 1]];
        fs.forEach((f) => { p = mul(p, f.rpoly); });
        rpoly = add(rpoly, p); terms++;
        termList.push(mk(p, { fs }));
        factors = terms === 1 ? (sign < 0 ? [mk([[-1, 1]], { paren: false, kind: 'num', lit: null }), ...fs] : fs) : null;
        if (i >= s.length || s[i] === ')') break;
      }
      return mk(rpoly, { terms, factors, termList });
    };
    const r = expr();
    if (!r || i !== s.length || overflow) return null;
    return Object.assign(r, { variable, unsimplified });
  },

  /** Retire un nom d'expression saisi devant la réponse : « f'(x) = », « E = », « u_{n+1} - u_n = », « P(X) = »… */
  stripExprName(answer) {
    const NAME = '(?:\\\\(?:text|operatorname|mathrm)\\{[A-Za-z]+\\}|[A-Za-z])(?:_\\{[^{}=]*\\}|_[A-Za-z0-9]|[A-Za-z0-9])*\\s*(?:[\'’′]{1,3})?\\s*(?:\\([^()=]*\\))?';
    return String(answer == null ? '' : answer).replace(new RegExp(`^\\s*${NAME}(?:\\s*[-+]\\s*${NAME})*\\s*=\\s*`), '');
  },

  /** Lettre de l'expression attendue quand ce n'est ni x, ni X, ni n : « 3a+6 » donne a (sinon undefined) */
  exprLetter(expected) {
    const letters = new Set(this.stripExprName(expected).replace(/\\[A-Za-z]+/g, '').match(/[A-Za-z]/g) || []);
    const [c] = letters;
    return letters.size === 1 && !'xXn'.includes(c) ? c : undefined;
  },

  /** Égalité exacte de deux polynômes à coefficients rationnels [num, den] */
  _polyEq(a, b) {
    return a.length === b.length && a.every((c, j) => c[0] === b[j][0] && c[1] === b[j][1]);
  },

  /**
   * Préalable commun aux corrections de formes polynomiales : analyse des deux écritures, variable et égalité.
   * Renvoie { u, e } si la saisie est égale à l'attendue, sinon { res } (résultat à renvoyer tel quel).
   * syntaxAdvice : conseil si la saisie n'est pas reconnue.
   */
  _polyPrelude(userAnswer, expected, syntaxAdvice) {
    const letter = this.exprLetter(expected), read = (s) => this.parsePolyExpr(this.stripExprName(s), letter);
    const u = read(userAnswer), e = read(expected);
    if (!e) return { res: { correct: false } };
    if (!u) return { res: { correct: false, advice: syntaxAdvice } };
    const same = this._polyEq(u.rpoly, e.rpoly);
    if (u.variable && e.variable && u.variable.toLowerCase() !== e.variable.toLowerCase()) {
      return { res: same ? { correct: false, advice: 'exprVariable' } : { correct: false } };
    }
    return same ? { u, e } : { res: { correct: false } };
  },

  /** Terme réduit : au plus un coefficient (entier, décimal, fraction a/b ou (a/b)), pas d'autre parenthèse */
  _reducedTerm(t) {
    if (t.fs.some((f) => f.paren && f.kind !== 'numFrac')) return false;
    const coefs = t.fs.filter((f) => f.kind === 'num' || f.kind === 'numFrac').length;
    const divs = t.fs.filter((f) => f.kind === 'div').length;
    return coefs <= 1 && divs <= 1 && !(divs && t.fs.some((f) => f.kind === 'numFrac'));
  },

  /** Expression analysée développée et réduite : termes réduits, non nuls, un seul par puissance (ordre libre) */
  _isReducedExpr(r) {
    const degs = new Set();
    const reduced = r.termList.every((t) => {
      if (!this._reducedTerm(t)) return false;
      const nz = t.rpoly.map((c, j) => (c[0] ? j : -1)).filter((j) => j >= 0);
      if (nz.length !== 1 || degs.has(nz[0])) return false; // terme nul ou puissance déjà présente
      degs.add(nz[0]);
      return true;
    });
    return reduced || (r.terms === 1 && r.rpoly.length === 1 && r.rpoly[0][0] === 0 && this._reducedTerm(r.termList[0]));
  },

  /**
   * Correction d'une factorisation saisie. expected : forme factorisée attendue (même syntaxe).
   * Juste : égale à l'attendue, écrite comme un produit, et complète (aucun facteur de degré ≥ 2,
   * chaque facteur du premier degré à coefficients entiers sans diviseur commun).
   * Égale mais incomplète ou non factorisée, ou écriture non reconnue : conseil sans pénalité.
   */
  checkFactorisation(userAnswer, expected) {
    const pre = this._polyPrelude(userAnswer, expected, 'factorSyntax');
    if (pre.res) return pre.res;
    const { u } = pre;
    if (u.terms !== 1 || !u.factors) return { correct: false, advice: 'factorNotProduct' };
    const g = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    const nonConst = u.factors.filter((f) => f.rpoly.length > 1);
    if (nonConst.some((f) => f.rpoly.some((c) => c[1] !== 1))) return { correct: false, advice: 'factorFraction' };
    const complete = nonConst.length > 0 && nonConst.every((f) => f.rpoly.length === 2 && (f.rpoly[0][0] === 0 || g(f.rpoly[0][0], f.rpoly[1][0]) === 1));
    if (!complete) return { correct: false, advice: 'factorIncomplete' };
    return u.unsimplified ? { correct: false, advice: 'devFraction' } : { correct: true };
  },

  /**
   * Correction d'une expression développée et réduite, en une seule lettre. expected : forme attendue (même syntaxe).
   * Juste : égale à l'attendue, sans parenthèses (sauf une fraction (a/b)), au plus un coefficient par terme,
   * un seul terme par puissance et aucun terme nul (l'ordre des termes est libre), fractions irréductibles.
   * Égale mais non réduite, fraction non simplifiée, autre variable : conseil sans pénalité.
   * notReduced : conseil si l'expression n'est pas réduite (par défaut 'devNotReduced').
   */
  checkDeveloppement(userAnswer, expected, notReduced = 'devNotReduced', syntaxAdvice = 'exprSyntax') {
    const pre = this._polyPrelude(userAnswer, expected, syntaxAdvice);
    if (pre.res) return pre.res;
    if (!this._isReducedExpr(pre.u)) return { correct: false, advice: notReduced };
    return pre.u.unsimplified ? { correct: false, advice: 'devFraction' } : { correct: true };
  },

  /**
   * Correction d'une équation réduite de droite y = mx + p (m, p rationnels). expected : « y=-2/3x+5 » ou « -2/3x+5 ».
   * Le « y = » est facultatif (un nom de fonction « T(x) = » est aussi accepté) ; le membre de droite est corrigé
   * comme une expression développée et réduite en x (ordre libre).
   */
  checkEquationDroite(userAnswer, expected) {
    let str = String(userAnswer == null ? '' : userAnswer);
    const k = str.indexOf('=');
    if (k >= 0) {
      const lhs = str.slice(0, k).replace(/\s+|\$/g, '');
      if (!/^(?:\(?[A-Za-z]{1,3}\)?:)?(?:y|[A-Za-z][A-Za-z0-9]*(?:_\{?[A-Za-z0-9]+\}?)?\(x\))$/.test(lhs)) return { correct: false, advice: 'eqDroiteSyntax' };
      str = str.slice(k + 1);
    }
    return this.checkDeveloppement(str, String(expected).replace(/^\s*y\s*=\s*/, ''), 'eqNotReduced', 'eqDroiteSyntax');
  },

  /**
   * Lecture d'un ensemble écrit comme intervalle ou réunion d'intervalles : « ]-π/3;π/3[ », « ]-∞;-2]U[3;+∞[ ».
   * « S = » ou « x ∈ » en tête, espaces et $ facultatifs ; réunion : ∪, \cup, U, u ou « union » ; infini : ∞, \infty,
   * inf, infini. Renvoie une liste de { l, a, b, r } (crochets et bornes en texte), [] pour l'ensemble vide, ou null.
   */
  _parseIntervals(str) {
    const s = String(str == null ? '' : str).replace(/\$/g, '').replace(/\\left|\\right/g, '').replace(/[−–—]/g, '-')
      .replace(/\\cup/g, '∪').replace(/\\infty|infinity|infini|inf/gi, '∞').replace(/([-+;\s\]\[])oo/gi, '$1∞').replace(/\\pi/g, 'π')
      .replace(/^\s*(?:S\s*=|x\s*(?:∈|\\in)\s*)/i, '').replace(/([[\]∅ℝR}])\s*[.,;]\s*$/, '$1').trim();
    if (!s) return null;
    if (/^(?:∅|\\emptyset|\\varnothing|\{\s*\}|aucune?(?:\s+solution)?|ensemble vide|vide)$/i.test(s)) return [];
    if (/^(?:ℝ|R|\\mathbb\{R\})$/.test(s)) return [{ l: ']', a: '-∞', b: '+∞', r: '[' }];
    const out = [];
    const itv = /\s*([[\]])\s*([^;[\]∪]+?)\s*;\s*([^;[\]∪]+?)\s*([[\]])\s*/y;
    const sep = /(?:∪|union|ou|U|u)\s*/y;
    let pos = 0;
    while (pos < s.length) {
      itv.lastIndex = pos;
      const m = itv.exec(s);
      if (!m) return null;
      out.push({ l: m[1], a: m[2].trim(), b: m[3].trim(), r: m[4] });
      pos = itv.lastIndex;
      if (pos >= s.length) break;
      sep.lastIndex = pos;
      if (!sep.exec(s)) return null;
      pos = sep.lastIndex;
    }
    return out.length ? out : null;
  },

  /**
   * Correction d'un ensemble de solutions saisi comme intervalle ou réunion d'intervalles (answerType 'intervalle').
   * Même nombre d'intervalles (ordre libre), mêmes crochets, et chaque borne finie jugée comme une saisie exacte
   * (valeur et forme : fraction irréductible, π, √). Les crochets sont toujours ouverts en ±∞.
   */
  checkIntervalle(userAnswer, expected, exercise) {
    const E = this._parseIntervals(expected);
    const U = this._parseIntervals(userAnswer);
    // Encadrement ou inégalité (« −1 ≤ x ≤ 5 ») : on demande un intervalle, sans compter d'erreur
    if (E && !U && /[<>≤≥]/.test(String(userAnswer))) return { correct: false, advice: 'interval' };
    if (!E || !U || U.length !== E.length) return { correct: false };
    const inf = (t) => { const c = String(t).replace(/\s/g, ''); return /^\+?∞$/.test(c) ? 1 : c === '-∞' ? -1 : 0; };
    const val = (t) => { const i = inf(t); if (i) return i * Infinity; const p = this.parseMathExpression(t); return p ? p.value : NaN; };
    const sorted = (L) => L.slice().sort((x, y) => (val(x.a) - val(y.a)) || 0);
    const us = sorted(U);
    const es = sorted(E);
    let advice = null;
    for (let k = 0; k < es.length; k++) {
      const e = es[k];
      const u = us[k];
      if (u.l !== e.l || u.r !== e.r) return { correct: false };
      for (const [ub, eb] of [[u.a, e.a], [u.b, e.b]]) {
        if (inf(eb) || inf(ub)) {
          if (inf(eb) !== inf(ub)) return { correct: false };
          continue;
        }
        const r = this._compareComponent(ub, eb, exercise);
        if (!r.correct && !r.advice) return { correct: false };
        if (!r.correct) advice = advice || r.advice;
      }
    }
    return advice ? { correct: false, advice } : { correct: true };
  },

  /**
   * Correction d'une forme canonique a(x − α)² + β (a, α, β rationnels, termes dans un ordre libre).
   * Juste : égale à l'attendue, un seul terme a(x − α)^2 (parenthèse x − α réduite, ou x^2 si α = 0) et au plus
   * un terme constant non nul. Égale mais développée, factorisée… : conseil sans pénalité.
   */
  checkCanonique(userAnswer, expected) {
    const pre = this._polyPrelude(userAnswer, expected, 'exprSyntax');
    if (pre.res) return pre.res;
    const { u } = pre;
    let squares = 0, consts = 0;
    const ok = u.termList.every((t) => {
      const coef = { fs: t.fs.filter((f) => f.rpoly.length === 1) };
      const vars = t.fs.filter((f) => f.rpoly.length > 1);
      if (!this._reducedTerm(coef)) return false;
      if (!vars.length) { consts++; return t.rpoly[0][0] !== 0; }
      squares++;
      if (vars.length !== 2) return false;
      if (vars.every((f) => f.kind === 'x')) return true; // a x^2 (α = 0)
      return vars.every((f) => f.kind === 'paren' && f.rpoly.length === 2 && f.rpoly[1][0] === 1 && f.rpoly[1][1] === 1 &&
        this._polyEq(f.rpoly, vars[0].rpoly) && this._isReducedExpr(f.inner));
    });
    if (!ok || squares !== 1 || consts > 1) return { correct: false, advice: 'notCanonical' };
    return u.unsimplified ? { correct: false, advice: 'devFraction' } : { correct: true };
  },

  /** Messages des conseils sans pénalité (bonne valeur, forme à revoir) */
  ADVICE_MESSAGES: {
    radical: ['C\'est la bonne valeur, mais la racine carrée n\'est pas simplifiée !',
      'Extrais les carrés parfaits de la racine : par exemple $\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$.'],
    denominator: ['C\'est la bonne valeur, mais il reste une racine au dénominateur !',
      'Rends le dénominateur rationnel : par exemple $\\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$.'],
    fraction: ['C\'est la bonne valeur, mais la fraction n\'est pas simplifiée !',
      'Simplifie la fraction : divise numérateur et dénominateur par leur plus grand diviseur commun.'],
    fractionForm: ['C\'est la bonne valeur, mais on attend une fraction !',
      'Donne le résultat sous la forme d\'un quotient de deux entiers, par exemple 7/4 pour $\\dfrac{7}{4}$, irréductible si l\'énoncé le demande.'],
    decimalForm: ['C\'est la bonne valeur, mais on attend l\'écriture décimale !',
      'Effectue le calcul et écris le nombre sans fraction ni puissance de 10 : par exemple $\\dfrac{7}{4} = 1{,}75$ et $2{,}5 \\times 10^{3} = 2\\,500$.'],
    scientific: ['C\'est la bonne valeur, mais ce n\'est pas l\'écriture scientifique !',
      'L\'écriture scientifique est $a \\times 10^{n}$ avec $n$ entier et $a$ supérieur ou égal à 1 et strictement inférieur à 10 : par exemple $3{,}2 \\times 10^{-4}$ (saisie 3,2*10^-4).'],
    power10: ['C\'est la bonne valeur, mais on attend une seule puissance de 10 !',
      'Utilise les règles de calcul sur les puissances pour écrire le résultat sous la forme $10^{n}$ (saisie 10^n).'],
    unit: ['La valeur convient, mais pas cette unité !',
      'Relis l\'unité demandée dans l\'énoncé, ou saisis simplement le nombre, sans unité.'],
    form: ['C\'est la bonne valeur, mais l\'expression n\'est pas réduite !',
      'Regroupe les termes semblables : par exemple $\\pi + \\pi = 2\\pi$ et $\\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}$.'],
    unfinished: ['C\'est bien égal, mais le calcul n\'est pas terminé !',
      'On attend un seul nombre, une fois le calcul fait : par exemple $3 + \\dfrac{2}{7} = \\dfrac{21}{7} + \\dfrac{2}{7} = \\dfrac{23}{7}$ (saisie 23/7).'],
    rounding: ['Ta valeur est juste, mais elle n\'est pas arrondie comme demandé !',
      'Relis la précision demandée dans l\'énoncé et arrondis ton résultat (même nombre de décimales).'],
    approx: ['On attend ici une valeur approchée !',
      'Donne l\'écriture décimale arrondie comme demandé dans l\'énoncé (avec la calculatrice si besoin).'],
    factorIncomplete: ['C\'est bien égal, mais la factorisation n\'est pas complète !',
      'Un facteur peut encore être factorisé : mets en facteur le plus grand diviseur commun de ses coefficients, par exemple $5x - 5 = 5(x - 1)$.'],
    factorNotProduct: ['C\'est bien égal, mais ce n\'est pas une forme factorisée !',
      'Une forme factorisée est un produit, par exemple $3(x - 2)(2x + 5)$ : aucun « + » ni « − » entre des termes en dehors des parenthèses.'],
    factorSyntax: ['Écriture non reconnue : vérifie ta saisie.',
      'Écris un produit avec des parenthèses, par exemple 3(x-2)(2x+5) ; un carré s\'écrit (x+1)^2.'],
    factorFraction: ['C\'est bien égal, mais garde des coefficients entiers dans chaque facteur !',
      'Fais passer les dénominateurs dans le coefficient devant : par exemple $2\\left(x - \\frac{1}{2}\\right) = 2x - 1$.'],
    devNotReduced: ['C\'est bien égal, mais l\'expression n\'est pas développée et réduite !',
      'Supprime toutes les parenthèses puis regroupe les termes de même puissance de la variable : une seule fois $x^2$, une seule fois $x$ et un seul nombre, par exemple $6x^2 + 11x + 4$.'],
    devFraction: ['C\'est bien égal, mais une fraction n\'est pas simplifiée !',
      'Écris chaque coefficient sous forme de fraction irréductible : par exemple $\\frac{4}{6}x$ s\'écrit $\\frac{2}{3}x$ (saisie 2/3x).'],
    exprSyntax: ['Écriture non reconnue : vérifie ta saisie.',
      'Écris par exemple 6x^2+11x-4 : un carré s\'écrit x^2, une fraction 2/3x ou (2/3)x ; une seule lettre, celle de l\'énoncé.'],
    order: ['Les valeurs sont justes, mais pas dans l\'ordre demandé !',
      'Écris-les dans l\'ordre croissant : la plus petite d\'abord. Avec deux nombres négatifs, le plus petit est le plus éloigné de zéro.'],
    exponent: ['C\'est la bonne expression, mais l\'exposant n\'est pas reconnu !',
      'Pour écrire $x^2$, tape x^2 ou x² (le clavier mathématique a la touche) : « x2 » se lit $x \\times 2$.'],
    exprVariable: ['C\'est bien la bonne expression, mais pas avec la bonne variable !',
      'Écris l\'expression avec la lettre de l\'énoncé : souvent $x$ pour une fonction, $n$ pour une suite, $X$ pour un polynôme.'],
    eqNotReduced: ['C\'est bien la bonne droite, mais l\'équation n\'est pas réduite !',
      'Développe et regroupe pour obtenir $y = mx + p$ : un seul terme en $x$ et un seul nombre, par exemple $y = -\\frac{2}{3}x + 5$.'],
    eqDroiteSyntax: ['Écriture non reconnue : vérifie ta saisie.',
      'Écris l\'équation réduite, par exemple y=3x-2 ou y=-2/3x+5 (le « y = » est facultatif).'],
    notCanonical: ['C\'est bien égal, mais ce n\'est pas la forme canonique !',
      'La forme canonique s\'écrit $a(x - \\alpha)^2 + \\beta$, par exemple $2(x - 3)^2 - 5$ : un seul carré, dont la parenthèse est $x - \\alpha$, et un nombre.'],
    tuple: ['Je n\'arrive pas à séparer tes nombres !',
      'Mets un point-virgule entre eux, par exemple (3 ; 5) ou (1,5 ; -2). Les espaces sont facultatifs.'],
    percent: ['C\'est le bon nombre, mais on l\'attend sans le signe % !',
      'Écris-le sous forme décimale : par exemple $35\\,\\% = 0{,}35$.'],
    toPercent: ['C\'est la bonne proportion, mais on l\'attend en pourcentage !',
      'Multiplie par 100 : par exemple $0{,}35 = \\frac{35}{100} = 35\\,\\%$.'],
    interval: ['On attend un intervalle !',
      'Traduis ton inégalité avec des crochets : par exemple $-1 \\leq x < 5$ s\'écrit $[-1 ; 5[$, et $x \\leq 3$ s\'écrit $]-\\infty ; 3]$ (saisie ]-inf ; 3]).'],
    oneNumber: ['On attend un seul nombre !',
      'Relis la question : elle demande une seule valeur (par exemple seulement l\'abscisse, ou seulement l\'ordonnée), pas toutes les coordonnées.'],
    onlyValue: ['On attend seulement la valeur demandée, pas une expression !',
      'Relis la question : elle demande un nombre (par exemple la valeur de $m$ ou de $p$). Repère-le dans ta forme factorisée et saisis-le seul.'],
    exact: ['Ta réponse est une valeur approchée : on attend la valeur exacte !',
      'Garde une écriture exacte : fraction (ex. 1/3), racine carrée (ex. 2√3 ou 2sqrt(3)) ou π (ex. 3π/4 ou 3pi/4).']
  },


  /**
   * Vérifie si l'élève a saisi une fraction exacte numériquement mais non irréductible
   */
  checkUnsimplifiedFraction(userAnswer, exercise) {
    if (!exercise || exercise.type !== 'exact' || userAnswer === null || userAnswer === undefined) return null;
    // Chapitres où la forme irréductible n'est pas exigible (4N2 : notion de 3e) : toute fraction égale est acceptée
    if (exercise.acceptUnreduced) return null;
    const cleanUser = this._stripDecorations(this._normalizeMath(this._readTyped(userAnswer, exercise)));
    const cleanExpected = this._stripDecorations(this._normalizeMath(exercise.answer));

    const fracMatch = cleanUser.match(/^(-?[0-9]+)\/(-?[0-9]+)$/);
    if (!fracMatch) return null;

    let num = parseInt(fracMatch[1], 10);
    let den = parseInt(fracMatch[2], 10);
    if (den === 0) return null;
    if (den < 0) { num = -num; den = -den; }

    const userVal = num / den;
    const parsedExpected = this.parseMathExpression(cleanExpected);
    // L'attendu lui-même non réduit (lecture d'une graduation : 14/8) ne réclame aucune simplification
    if (parsedExpected && parsedExpected.unreduced) return null;
    if (this._requiredForm(exercise.statement).decimal) return null;
    if ([].concat(exercise.acceptedAnswers || []).some((a) => this._stripDecorations(this._normalizeMath(a)) === cleanUser)) return null;
    const expVal = parsedExpected && parsedExpected.plain ? parsedExpected.value : NaN;

    if (!isNaN(userVal) && !isNaN(expVal) && this._closeEnough(userVal, expVal)) {
      const gcd = (a, b) => {
        a = Math.abs(Math.round(a));
        b = Math.abs(Math.round(b));
        while (b) { const t = b; b = a % b; a = t; }
        return a;
      };
      const g = gcd(num, den);
      // Non irréductible si gcd > 1 ou si dénominateur simplifiable en entier (ex: 4/2 = 2, 6/1 = 6)
      if (g > 1 || (den !== 1 && num % den === 0)) {
        const simpNum = num / g;
        const simpDen = den / g;
        return {
          isUnsimplified: true,
          userFraction: `${num}/${den}`,
          simplifiedFraction: simpDen === 1 ? `${simpNum}` : `${simpNum}/${simpDen}`
        };
      }
    }
    return null;
  },

  /**
   * Enregistre une réponse dans la progression d'un chapitre : fenêtre du palier, validation, maîtrise, badges.
   * Partagé par l'entraînement et par les réparations du destructeur de lacunes ; ne lit jamais this.state, car un
   * exercice d'entraînement peut être ouvert au même moment.
   * first : première soumission de la question ; keepFlawless : une erreur ne fait pas perdre le sans-faute.
   */
  recordTrace(chapterId, { exercise, entryTier, isCorrect, credit, mistakesBefore = 0, hintsUsed = 0, first = true, keepFlawless = false }) {
    const prevValidated = new Set(window.MathsStorage.getChapterProgress(chapterId).validatedTiers || []);
    let newlyValidatedTiers = [];
    let masteryPercent = 0;
    let frontierBefore = 1;
    let supportMessage = '';

    let prevPracticedAt = null;
    const progressAfter = window.MathsStorage.updateChapterProgress(chapterId, p => {
      this.ensureProgressModel(p);
      prevPracticedAt = p.lastPracticedAt || null;
      frontierBefore = this.countValidatedTiers(p) + 1;
      // Sans-faute : possible seulement pour un chapitre commencé à 0 %, perdu à la première erreur
      // ou au premier indice (choix du professeur : ni erreur ni indice)
      if (typeof p.flawless !== 'boolean') {
        p.flawless = !(p.attempts > 0) && !(p.mastery > 0) && !(p.validatedTiers || []).length;
      }
      if (!keepFlawless && (!isCorrect || hintsUsed > 0)) p.flawless = false;
      p.attempts = (p.attempts || 0) + 1;
      p.lastPracticedAt = Date.now();
      p.tierLastAt = p.tierLastAt || {};
      p.tierLastAt[entryTier] = Date.now();
      const win = p.tierWindows[entryTier] || (p.tierWindows[entryTier] = []);
      // Pastilles (couleur de chaque question), alignées sur la fenêtre des traces
      p.tierMarks = p.tierMarks || {};
      let marks = p.tierMarks[entryTier];
      if (!Array.isArray(marks) || marks.length !== win.length) marks = p.tierMarks[entryTier] = win.map(c => this.markFromCredit(c));
      const mark = this.answerMark(isCorrect, mistakesBefore, hintsUsed);
      if (first) {
        win.push(Math.round(credit * 100) / 100);
        marks.push(mark);
        p.tierAnswered[entryTier] = (p.tierAnswered[entryTier] || 0) + 1;
      } else if (isCorrect && win.length) {
        win[win.length - 1] = Math.max(win[win.length - 1], Math.round(credit * 100) / 100);
        const rank = { r: 0, o: 1, h: 2, g: 3 };
        if (rank[mark] > rank[marks[marks.length - 1]]) marks[marks.length - 1] = mark;
      }
      // On garde un peu d'historique au-delà de la fenêtre (affichage / analyse), sans croissance infinie
      if (win.length > 2 * this.PROGRESSION.WINDOW) {
        const cut = win.length - 2 * this.PROGRESSION.WINDOW;
        win.splice(0, cut);
        marks.splice(0, cut);
      }

      if (isCorrect) {
        if (!/-dyn-|-gen-|fallback/.test(exercise.id) && !p.completed.includes(exercise.id)) {
          p.completed.push(exercise.id);
        }
        p.successes = (p.successes || 0) + 1;
        p.streak = (p.streak || 0) + 1;
        p.mistakeStreak = 0;
        p.successesByTier = p.successesByTier || { 1: 0, 2: 0, 3: 0, 4: 0 };
        p.successesByTier[entryTier] = (p.successesByTier[entryTier] || 0) + 1;
      } else {
        p.streak = 0;
        p.mistakeStreak = (p.mistakeStreak || 0) + 1;
      }

      // Validation du palier frontière : sur une bonne réponse, un seul palier à la fois,
      // jamais de rétrogradation
      const frontier = this.countValidatedTiers(p) + 1;
      if (isCorrect && frontier <= 4 && entryTier === frontier && this.isTierObjectiveMet(p, frontier)) {
        p.validatedTiers = [...new Set([...(p.validatedTiers || []), frontier])].sort((a, b) => a - b);
      }
      p.validatedTiers.forEach(t => { if (!prevValidated.has(t)) newlyValidatedTiers.push(t); });
      p.mastery = this.computeMastery(p);
      masteryPercent = p.mastery;

      // Séquence difficile sur le palier en cours : on propose de l'aide, sans rien retirer
      const recent = (p.tierWindows[frontier] || []).slice(-5);
      if (!isCorrect && entryTier === frontier && recent.length >= 5 && recent.reduce((s, c) => s + Math.max(0, c), 0) <= 1) {
        supportMessage = frontier > 1
          ? 'Ce palier résiste un peu : relis le cours ou consolide le palier précédent. Tu ne perds aucun palier déjà validé.'
          : 'Ce palier résiste un peu : relis le cours et utilise les indices, c\'est ainsi qu\'on progresse. Chaque réussite compte.';
      }
      return p;
    });

    // Compteurs des badges à niveaux (js/badges.js)
    if (window.MathsBadges) {
      const chap = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
      window.MathsBadges.recordAnswer({
        chapterId,
        domain: chap ? chap.domain : null,
        isCorrect, firstSubmission: first, mistakesBefore, hintsUsed, prevPracticedAt,
        newlyValidated: newlyValidatedTiers.map(t => ({ tier: t, marks: (progressAfter.tierMarks || {})[t] || [] }))
      });
    }
    return { progressAfter, newlyValidatedTiers, masteryPercent, frontierBefore, supportMessage };
  },

  /**
   * Question faite seul pendant une réparation (js/lacunesUi.js) : elle compte dans le palier d'origine de l'exercice,
   * juste ou fausse, avec les mêmes points qu'à l'entraînement.
   */
  recordRepairAnswer(exercise, isCorrect) {
    const entryTier = parseInt(exercise.tier, 10) || 1;
    const trace = this.recordTrace(exercise.chapterId, {
      exercise, entryTier, isCorrect, credit: this.answerCredit(exercise, isCorrect, 0, 0), keepFlawless: true
    });
    const reached = Math.max(0, ...trace.newlyValidatedTiers) + 1;
    if (reached > 1 && reached <= 4 && (trace.progressAfter.currentTier || 1) < reached) {
      window.MathsStorage.updateChapterProgress(exercise.chapterId, p => { p.currentTier = reached; return p; });
    }
    const xpEarned = isCorrect ? ({ 1: 10, 2: 15, 3: 25, 4: 40 }[entryTier] || 10) : 0;
    if (xpEarned) window.MathsStorage.addXp(xpEarned);
    return { xpEarned, newlyValidatedTiers: trace.newlyValidatedTiers, mastery: trace.masteryPercent };
  },

  /**
   * Conseil de forme (fraction à simplifier, racine, arrondi…) : la réponse n'est pas comptée, l'élève la corrige.
   * null si la réponse peut être jugée.
   */
  formAdvice(userAnswer, exercise) {
    // Détection bienveillante : fraction juste mais non simplifiée au maximum
    const unsimplifiedInfo = this.checkUnsimplifiedFraction(userAnswer, exercise);
    if (unsimplifiedInfo) {
      return {
        isCorrect: false,
        needsSimplification: true,
        feedback: "C'est la bonne fraction, mais il faut la simplifier !",
        userFraction: unsimplifiedInfo.userFraction
      };
    }

    // Détection bienveillante : bonne valeur sous une forme à revoir (racine non simplifiée, valeur
    // approchée au lieu d'exacte, arrondi non fait…) : conseil sans compter d'erreur
    if (exercise.type === 'exact') {
      const analysis = this.analyzeAnswer(userAnswer, exercise);
      const msg = analysis.advice && this.ADVICE_MESSAGES[analysis.advice];
      if (!analysis.correct && msg) {
        return {
          isCorrect: false,
          needsSimplification: true,
          adviceKind: analysis.advice,
          feedback: msg[0],
          adviceText: msg[1]
        };
      }
    }
    return null;
  },

  /**
   * Traite la soumission et met en œuvre l'algorithme ZPD
   */
  submitAnswer(userAnswer) {
    const exercise = this.state.currentExercise;
    if (!exercise) return null;

    if (!exercise.id) {
      exercise.id = `${this.state.chapterId}-q-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }
    if (!exercise.tier) {
      exercise.tier = this.state.currentTier || 1;
    }

    const advice = this.formAdvice(userAnswer, exercise);
    if (advice) return advice;

    const isCorrect = this.validateAnswer(userAnswer, exercise);

    // Question du palier de fête : correction à part (aucune trace dans la progression du chapitre)
    if (exercise.seasonEvent) return this._submitSeasonalAnswer(exercise, isCorrect);

    this.state.sessionHistory.push({
      exerciseId: exercise.id,
      isCorrect,
      tier: this.state.currentTier,
      hintsUsed: this.state.usedHintsCount
    });

    // --- Trace de la question dans le modèle de progression (fenêtre glissante par palier) ---
    // La trace est créée dès la première soumission (passer à la question suivante après une erreur
    // ne l'efface donc pas), puis améliorée si l'élève corrige sa réponse.
    const mistakesBefore = this.state.mistakesOnCurrent;
    const hintsUsed = this.state.usedHintsCount;
    const credit = this.answerCredit(exercise, isCorrect, mistakesBefore, hintsUsed);
    const entryTier = exercise.isReview
      ? (parseInt(exercise.tier, 10) || 1)
      : (parseInt(this.state.currentTier, 10) || 1);
    const isReview = !!exercise.isReview;
    const trace = this.recordTrace(this.state.chapterId, {
      exercise, entryTier, isCorrect, credit, mistakesBefore, hintsUsed, first: !this.state.answerEntry
    });
    if (!this.state.answerEntry) this.state.answerEntry = { tier: entryTier };
    const { progressAfter, newlyValidatedTiers, masteryPercent, frontierBefore, supportMessage } = trace;

    const status = this.getTierProgressStatus(this.state.chapterId, progressAfter);
    const progressMessage = isReview
      ? `Question de rappel du Palier ${entryTier} : elle entretient tes acquis sans modifier l'objectif du palier en cours. ${status.message}`
      : status.message;

    if (isCorrect) {
      // --- RÉUSSITE ---
      this.state.consecutiveSuccesses++;

      // Points d'expérience selon le palier ; légère retenue par indice ou essai supplémentaire
      const basePoints = { 1: 10, 2: 15, 3: 25, 4: 40 }[entryTier] || 10;
      const penalty = (hintsUsed + mistakesBefore) * 3;
      const xpEarned = Math.max(5, basePoints - penalty);
      const xpResult = window.MathsStorage.addXp(xpEarned);

      let leveledUp = false;
      let levelUpMessage = '';
      let unlockedTier = null;
      let tierCapReached = false;
      let tierCapMessage = '';
      let nextTierToAdvance = null;

      if (newlyValidatedTiers.length > 0) {
        const maxValidated = Math.max(...newlyValidatedTiers);
        leveledUp = true;
        if (maxValidated < 4) {
          const nextUnlocked = maxValidated + 1;
          unlockedTier = nextUnlocked;
          this.state.currentTier = nextUnlocked;
          this.state.manualTierSelected = true; // Bascule sur le palier supérieur pour la question suivante
          window.MathsStorage.updateChapterProgress(this.state.chapterId, p => { p.currentTier = nextUnlocked; return p; });
          levelUpMessage = `🚀 Bravo ! Tu as validé le Palier ${maxValidated} et débloqué le ${this.getTierDisplayName(nextUnlocked)} !`;
        } else {
          levelUpMessage = `👑 Félicitations ! Tu as validé tous les paliers et maîtrisé cette notion à 100 % !`;
        }
      } else if (!isReview && entryTier < frontierBefore && frontierBefore <= 4) {
        // Entraînement volontaire sur un palier déjà validé
        tierCapReached = true;
        nextTierToAdvance = frontierBefore;
        tierCapMessage = `Palier ${entryTier} déjà validé : c'est une bonne révision ! Pour faire progresser ta maîtrise, passe au Palier ${frontierBefore}.`;
      }

      const newlyUnlockedBadges = this.checkBadges(xpResult, masteryPercent);

      return {
        isCorrect: true,
        leveledUp,
        levelUpMessage,
        newTier: this.state.currentTier,
        unlockedTier,
        newlyValidatedTiers,
        newlyUnlockedBadges,
        tierCapReached,
        tierCapMessage,
        nextTierToAdvance,
        xpEarned,
        totalXp: xpResult.xp,
        userLevel: xpResult.level,
        leveledUpProfile: xpResult.leveledUp,
        mastery: masteryPercent,
        credit,
        isReview,
        progress: status,
        progressMessage: leveledUp ? (status.complete ? '' : status.objective + '.') : progressMessage,
        solution: this.formatSolutionWithInitialExpr(exercise.statement, exercise.solution),
        feedback: ({
          g: "Bravo ! Réponse correcte.",
          h: "Réponse correcte ! (avec un indice : il faut alors 7 bonnes réponses sur 8 pour valider le palier)",
          o: "Réponse correcte ! (trouvée après une erreur : elle ne compte pas pour valider le palier)",
          r: "Réponse correcte ! (trouvée après plusieurs erreurs : elle ne compte pas pour valider le palier)"
        })[this.answerMark(true, mistakesBefore, hintsUsed)]
      };
    }

    // --- ERREUR / ÉCHAFAUDAGE BIENVEILLANT ---
    this.state.mistakesOnCurrent++;
    // Ce qui a pu se passer dans cette réponse (js/fautes.js, s'il est chargé) ; si le texte donne la solution, il attend la correction
    const found = window.MathsFautes ? window.MathsFautes.mistakeFor(userAnswer, exercise, exercise.chapterId || this.state.chapterId) : null;
    // Étude de cas : chaque étape n'a qu'un essai, la correction complète suit directement
    if (exercise.type === 'case3') this.state.mistakesOnCurrent = Math.max(3, this.state.mistakesOnCurrent);
    this.state.consecutiveSuccesses = 0;
    const common = {
      isCorrect: false,
      mastery: masteryPercent,
      credit,
      isReview,
      progress: status,
      progressMessage,
      supportMessage,
      mistake: found && (this.state.mistakesOnCurrent >= 3 || !found.reveals) ? found.text : null
    };

    if (this.state.mistakesOnCurrent === 1) {
      return Object.assign(common, {
        stage: 'hint1',
        hint: exercise.hint1,
        message: "Pas tout à fait ! Voici un coup de pouce :"
      });
    }
    if (this.state.mistakesOnCurrent === 2) {
      return Object.assign(common, {
        stage: 'hint2',
        hint: this._secondHint(exercise),
        message: "Toujours pas ! Voici un rappel de cours :"
      });
    }
    const canStepDown = this.state.currentTier > 1;
    return Object.assign(common, {
      stage: 'solution',
      solution: this.formatSolutionWithInitialExpr(exercise.statement, exercise.solution),
      message: "Voici la correction, étape par étape.",
      canStepDown,
      stepDownMessage: canStepDown ? "Si cette notion te paraît difficile, tu peux revenir au palier précédent pour consolider tes bases en douceur." : null
    });
  },

  /**
   * L'élève demande volontairement un indice
   */
  /**
   * Étude de cas en trois étapes : mélange les choix de chaque étape (bonne réponse jamais prévisible).
   * steps[i] = { label, question, options[], correctIndex, hint, explanation }.
   */
  shuffleCase3(exo) {
    if (!exo || !Array.isArray(exo.steps)) return exo;
    exo.steps.forEach(st => {
      if (!Array.isArray(st.options) || st.options.length < 2) return;
      const ci = (typeof st.correctIndex === 'number') ? st.correctIndex : 0;
      const items = st.options.map((opt, i) => ({ opt, ok: i === ci }));
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      st.options = items.map(it => it.opt);
      st.correctIndex = items.findIndex(it => it.ok);
    });
    exo._case3Shuffled = true;
    return exo;
  },

  /** Exercice du même type que la question en cours, ou null (palier de fête, question sans variante). */
  _twinOfCurrent() {
    const exercise = this.state.currentExercise;
    const G = window.MathsGenerators;
    if (!exercise || this.state.seasonEvent || !G || typeof G.drawTwin !== 'function') return null;
    return G.drawTwin(exercise, this.state.chapterId);
  },

  /** Après une erreur : une question du même type. false si le générateur n'en propose pas d'autre. */
  nextTwin() {
    const twin = this._twinOfCurrent();
    if (!twin) return false;
    this.nextExercise(twin);
    return true;
  },

  /**
   * Exemple résolu : un exercice du même type, corrigé. Compte comme un indice.
   * Le même exemple est rendu si l'élève le redemande ; null si le générateur n'a pas d'autre énoncé.
   */
  requestExample() {
    const exercise = this.state.currentExercise;
    if (!exercise) return null;
    if (this.state.example && this.state.example.of === exercise.id) return this.state.example;
    const twin = this._twinOfCurrent();
    if (!twin) return null;
    this._countHint();
    // Le corrigé d'un QCM peut supposer les choix visibles : la bonne réponse est rappelée
    const answer = Array.isArray(twin.options || twin.choices) ? (twin.options || twin.choices)[twin.correctIndex] : null;
    this.state.example = { of: exercise.id, statement: twin.statement, answer, solution: this.formatSolutionWithInitialExpr(twin.statement, twin.solution) };
    return this.state.example;
  },

  requestHint(hintNumber) {
    const exercise = this.state.currentExercise;
    if (!exercise) return null;
    this._countHint();
    if (hintNumber === 1) {
      if (exercise.hint1 && exercise.hint1.trim()) return exercise.hint1;
      return "Observe bien les données de l'énoncé, repère les mots-clés et commence par appliquer les règles opératoires prioritaires.";
    }
    if (hintNumber === 2) return this._secondHint(exercise);
    return exercise.hint1;
  },

  _countHint() {
    this.state.usedHintsCount++;
    // Un indice fait perdre le trophée Grand Maître (sans erreur ni indice), même si la question est ensuite passée
    if (this.state.chapterId && window.MathsStorage) {
      window.MathsStorage.updateChapterProgress(this.state.chapterId, p => {
        if (typeof p.flawless !== 'boolean') p.flawless = !(p.attempts > 0) && !(p.mastery > 0) && !(p.validatedTiers || []).length;
        p.flawless = false;
        return p;
      });
    }
  },

  /** Indice 2 : celui de l'exercice, sinon un rappel tiré du cours du chapitre. */
  _secondHint(exercise) {
    if (exercise.hint2 && exercise.hint2.trim()) return exercise.hint2;
    // Fallback 1: Si le cours du chapitre existe dans window.MATHS_COURSES
    const course = (window.MATHS_COURSES || {})[this.state.chapterId];
    if (course) {
      if (course.recap && course.recap.length) return `**À retenir du cours :**\n${course.recap.slice(0, 3).map((r) => `• ${r}`).join('\n')}`;
      if (course.traps && course.traps.length > 0) {
        const trap = course.traps[0];
        const kp = (course.keyPoints && course.keyPoints[0]) ? `\n\n**Règle clé :**\n${course.keyPoints[0].content}` : '';
        return `**Conseil du cours (${course.title || this.state.chapterId}) :**\n${trap}${kp}`;
      }
      if (course.keyPoints && course.keyPoints.length > 0) {
        return `**Propriété essentielle (${course.title || this.state.chapterId}) :**\n${course.keyPoints[0].content}`;
      }
    }
    // Fallback 2: Si l'exercice a une explication ou un indice 1
    if (exercise.explanation) {
      return `**Rappel méthodologique :**\n${exercise.explanation}`;
    }
    return `**Rappel de cours :**\nPense à appliquer les définitions et propriétés fondamentales du chapitre. Tu peux également consulter l'onglet **📖 Cours** pour retrouver toutes les formules complètes !`;
  },

  getChapterRankTitle(chapter, tier) {
    const ranks = {
      1: 'Novice',
      2: 'Apprenti',
      3: 'Chevalier',
      4: 'Maître',
      5: 'Grand Maître'
    };
    const rank = ranks[tier] || 'Explorateur';
    if (!chapter) return `${rank} des Maths`;

    const specialNotions = {
      // 6ème
      '6N1': 'des Décimaux',
      '6N2': 'des Encadrements',
      '6N3': 'des Additions',
      '6N4': 'des Multiplications',
      '6N5': 'des Divisions',
      '6N6': 'des Fractions',
      '6N7': 'du Calcul Fractionnaire',
      '6N8': 'de l\'Algèbre',
      '6P1': 'de la Proportionnalité',
      '6M1': 'des Périmètres',
      '6M2': 'des Aires',
      '6M3': 'des Volumes',
      '6M4': 'des Durées',
      '6G1': 'des Droites',
      '6G2': 'de la Symétrie',
      '6G3': 'des Angles',
      '6G4': 'des Triangles',
      '6G5': 'de l\'Espace',
      '6D1': 'des Données',
      '6D2': 'des Probabilités',
      '6A1': 'Codeur Scratch',

      // 3ème
      'N1': 'des Fractions',
      'N2': 'du Calcul Littéral',
      'N3': 'des Puissances',
      'N4': 'des Équations',
      'N5': 'Arithméticien',
      'G0': 'Pythagoricien',
      '3G0': 'Pythagoricien',
      'G1': 'Thalésien',
      'G2': 'Trigonomètre',
      'G2bis': 'du Bon Outil',
      'G3': 'des Homothéties',
      'G4': 'de la Sphère',
      'G5': 'de la Géométrie 3D',
      'G6': 'des Rotations',
      'G7': 'des Triangles',
      'Org1': 'des Fonctions',
      'Org2': 'Statisticien',
      'Org3': 'des Fonctions Affines',
      'Org4': 'des Probabilités',
      'Algo': 'Codeur Scratch',
      '3T1': 'du Tableur',

      // 4ème
      '4N1': 'des Relatifs',
      '4N2': 'des Fractions',
      '4N3': 'des Puissances',
      '4N4': 'des Racines Carrées',
      '4N5': 'du Calcul Littéral',
      '4G1': 'Pythagoricien',
      '4G2': 'du Cercle Circonscrit',
      '4G3': 'des Translations',
      '4G4': 'des Pyramides',
      '4D1': 'Statisticien',
      '4D2': 'des Probabilités',
      '4P1': 'des Pourcentages',
      '4P2': 'des Fonctions',
      '4A1': 'Codeur Scratch',

      // 5ème
      '5N1': 'des Priorités',
      '5N2': 'des Relatifs',
      '5N3': 'des Fractions',
      '5N4': 'des Puissances',
      '5N5': 'du Calcul Littéral',
      '5G1': 'du Repérage',
      '5G2': 'des Symétries',
      '5G3': 'des Angles',
      '5G4': 'des Triangles',
      '5G5': 'des Parallélogrammes',
      '5G7': 'des Surfaces',
      '5G6': 'des Solides & Volumes',
      '5D1': 'Statisticien',
      '5D2': 'des Probabilités',
      '5P1': 'de la Proportionnalité',
      '5P2': 'des Tableaux',
      '5A1': 'Codeur Scratch'
    };

    const notion = specialNotions[chapter.id];
    if (notion) return `${rank} ${notion}`;
    // Sans libellé prévu, un tiret évite les accords et élisions fautifs (« Novice des Notion de fonction »)
    const name = chapter.shortTitle || chapter.title;
    return name ? `${rank} — ${name}` : `${rank} des Mathématiques`;
  },

  /**
   * Vérifie et débloque les badges de réussite et trophées par palier
   */
  checkBadges(xpResult, masteryPercent = 0) {
    const chapterId = this.state.chapterId;
    const chapter = (window.MATHS_CHAPTERS || []).find(c => c.id === chapterId);
    const newlyUnlockedBadges = [];

    // 1. Badges d'étape globale
    if (window.MathsStorage.unlockBadge('first_step', 'Premier Pas', 'Avoir complété son premier exercice avec succès.', '🎯')) {
      newlyUnlockedBadges.push({ kind: 'general', id: 'first_step', title: 'Premier Pas', desc: 'Avoir complété son premier exercice avec succès.', icon: '🎯' });
    }

    if (xpResult && xpResult.level >= 3) {
      if (window.MathsStorage.unlockBadge('level_3', 'Apprenti Géomètre', "Atteindre le Niveau 3 d'expérience.", '📐')) {
        newlyUnlockedBadges.push({ kind: 'general', id: 'level_3', title: 'Apprenti Géomètre', desc: "Atteindre le Niveau 3 d'expérience.", icon: '📐' });
      }
    }

    if (xpResult && xpResult.level >= 5) {
      if (window.MathsStorage.unlockBadge('level_5', 'Maître du Calcul', "Atteindre le Niveau 5 d'expérience.", '⚡')) {
        newlyUnlockedBadges.push({ kind: 'general', id: 'level_5', title: 'Maître du Calcul', desc: "Atteindre le Niveau 5 d'expérience.", icon: '⚡' });
      }
    }

    if (this.state.currentTier === 4) {
      const lvl = this.getCurrentLevel();
      let tier4Title = 'Cap vers la Seconde';
      let tier4Desc = 'Avoir débloqué le palier 4 (Défi Seconde).';
      if (lvl === '6eme') {
        tier4Title = 'Cap vers la 5ème';
        tier4Desc = 'Avoir débloqué le palier 4 (Défi).';
      } else if (lvl === '5eme') {
        tier4Title = 'Cap vers la 4ème';
        tier4Desc = 'Avoir débloqué le palier 4 (Défi).';
      } else if (lvl === '4eme') {
        tier4Title = 'Cap vers la 3ème';
        tier4Desc = 'Avoir débloqué le palier 4 (Défi).';
      } else if (lvl === '2nde') {
        tier4Title = 'Cap vers la 1ère Spé';
        tier4Desc = 'Avoir débloqué le palier 4 (Défi 1ère Spé).';
      } else if (lvl === '1ere' || lvl === '1tc' || lvl === '1techno' || lvl === 'tale' || lvl === 'lycee') {
        tier4Title = 'Excellence Baccalauréat';
        tier4Desc = 'Avoir débloqué le palier 4 (Défi & Approfondissement).';
      } else if (lvl === 'crpe') {
        tier4Title = 'Prêt pour le concours';
        tier4Desc = 'Avoir débloqué le palier 4 (Problèmes & Justifications).';
      } else if (lvl === 'sante' || lvl === 'pass') {
        tier4Title = lvl === 'pass' ? 'Prêt pour les partiels de santé' : 'Prêt pour les études de santé';
        tier4Desc = 'Avoir débloqué le palier 4 (Problèmes & Interprétation).';
      } else if (lvl === 'agreg') {
        tier4Title = 'En route vers l’oral de l’agrégation';
        tier4Desc = 'Avoir débloqué le palier 4 (Niveau Oral & Rigueur).';
      } else if (lvl === 'veto') {
        tier4Title = 'Prêt pour le concours véto';
        tier4Desc = 'Avoir débloqué le palier 4 (Problèmes & Démonstrations).';
      } else if (['L1', 'L2', 'L3', 'licence'].includes(lvl)) {
        tier4Title = 'Rigueur Universitaire';
        tier4Desc = 'Avoir débloqué le palier 4 (Démonstrations & Rigueur).';
      }
      if (window.MathsStorage.unlockBadge('tier_4_unlocked', tier4Title, tier4Desc, '🚀')) {
        newlyUnlockedBadges.push({ kind: 'tier', tier: 4, id: 'tier_4_unlocked', title: tier4Title, desc: tier4Desc, icon: '🚀', chapter });
      }
    }

    // 2. Trophées et Rangs honorifiques par Palier (Novice, Apprenti, Chevalier, Maître)
    if (chapter) {
      const p = window.MathsStorage.getChapterProgress(chapterId);
      const valTiers = p.validatedTiers || [];

      // Déblocage strict demandé :
      // - Si tout le palier 1 est validé -> débloque Novice
      // - Si tout le palier 2 est validé -> débloque Apprenti
      // - Si tout le palier 3 est validé -> débloque Chevalier
      // - Pour Maître -> il faut 100% de la notion
      const tiersToUnlock = [];
      if (valTiers.includes(1) || masteryPercent >= 25 || p.mastery >= 25) tiersToUnlock.push(1);
      if (valTiers.includes(2) || masteryPercent >= 50 || p.mastery >= 50) tiersToUnlock.push(2);
      if (valTiers.includes(3) || masteryPercent >= 75 || p.mastery >= 75) tiersToUnlock.push(3);
      if (masteryPercent >= 100 || p.mastery >= 100) tiersToUnlock.push(4);

      tiersToUnlock.forEach(t => {
        const badgeId = `${chapterId}_tier_${t}`;
        const title = this.getChapterRankTitle(chapter, t);
        const icon = { 1: '🥉', 2: '🥈', 3: '🥇', 4: '💎' }[t];
        const desc = t === 4 
          ? `100 % de maîtrise atteint sur ${chapter.shortTitle || chapter.title}`
          : `Validation du Palier ${t} (${chapter.shortTitle || chapter.title})`;

        const newlyUnlocked = window.MathsStorage.unlockBadge(badgeId, title, desc, icon);
        if (newlyUnlocked) {
          newlyUnlockedBadges.push({
            kind: 'rank',
            tier: t,
            badgeId,
            title,
            desc,
            icon,
            chapter
          });
        }
      });

      // (L'ancien badge « Grand Maître » à 100 % est remplacé par le trophée sans faute ci-dessous ;
      //  100 % reste récompensé par le rang 💎 Maître.)

      // Trophée supérieur « Grand Maître » : chapitre mené de 0 % à 100 % sans aucune erreur
      if ((masteryPercent >= 100 || p.mastery >= 100) && p.flawless === true) {
        const perfectId = `${chapterId}_perfect`;
        const perfectTitle = this.getChapterRankTitle(chapter, 5);
        const perfectDesc = `Chapitre ${chapter.shortTitle || chapter.title} réussi de 0 % à 100 % sans aucune erreur ni indice.`;
        if (window.MathsStorage.unlockBadge(perfectId, perfectTitle, perfectDesc, '🌟')) {
          newlyUnlockedBadges.push({ kind: 'rank', tier: 5, badgeId: perfectId, title: perfectTitle, desc: perfectDesc, icon: '🌟', chapter });
        }
      }
    }

    // 2 bis. Badges à niveaux (Bronze → Légende), évalués après les trophées
    if (window.MathsBadges) {
      window.MathsBadges.evaluate().forEach(u => newlyUnlockedBadges.push({ kind: 'badge', id: u.def.id, upgrade: u }));
    }

    // 3. Badges de régularité quotidienne (Daily Streak)
    if (xpResult && xpResult.newlyUnlockedStreakBadges && xpResult.newlyUnlockedStreakBadges.length > 0) {
      newlyUnlockedBadges.push(...xpResult.newlyUnlockedStreakBadges);
    }

    return newlyUnlockedBadges;
  },

  /**
   * L'expression de l'énoncé peut-elle précéder la première étape du corrigé : « A = départ = étape » ?
   * Oui si les deux ont la même valeur (lettres remplacées par des nombres), ou si l'étape est le départ avec des nombres à la place des lettres.
   * Équation « f(x) = départ = 0 » : juste aussi, si l'énoncé ne définit pas plusieurs fonctions de même nom (equation).
   * Une expression qui ne se lit pas ici (intégrale, somme à points, fonction) est reprise, sauf si l'énoncé peut contenir une égalité fausse (doute).
   */
  _canPrefix(depart, etape, doute, equation) {
    if (/\\approx|≈/.test(depart)) return false; // calcul déjà terminé
    let niveau = 0;
    for (let i = 0; i < depart.length; i++) { // liste de valeurs (« n = 1, 2, 3 ») : virgule ou point-virgule hors de toute parenthèse
      const c = depart[i];
      if ('([{'.includes(c)) niveau++; else if (')]}'.includes(c)) niveau--;
      else if (niveau === 0 && (c === ';' || c === ',') && depart[i - 1] !== '\\') return false;
    }
    const prepare = (t) => t.split(/\\approx|≈|\\iff|\\implies|\\Rightarrow|\\quad/)[0].replace(/\\(?:left|right|displaystyle|[,;! ])/g, '').replace(/\{,\}/g, '.')
      .replace(/\\[dt]frac/g, '\\frac').replace(/\\times|\\cdot/g, '*').replace(/\\pi(?![a-z])/g, 'π').replace(/\^\{?\\circ\}?/g, '').replace(/\s+/g, '').replace(/[.,]$/, '');
    const a = prepare(depart), b = prepare(etape);
    const valeur = (t, k) => {
      if (/\\(?!frac|sqrt|div)|e\^|[_'…]|[oO]\(|[a-zA-Z]\([a-z0-9]\)/.test(t) || /i/.test(t.replace(/\\[a-z]+/g, ''))) return null; // i : nombre complexe
      let s = t.replace(/\\[a-z]+|[a-zA-Z]/g, (m) => (m[0] === '\\' ? m : `(${(k ? 1.3 + (m.charCodeAt(0) % 17) * 0.37 : 7.9 - (m.charCodeAt(0) % 13) * 0.41).toFixed(2)})`));
      for (let j = 0; j < 3; j++) s = s.replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
      const e = this.parseMathExpression(this._normalizeMath(s));
      return e && Number.isFinite(e.value) ? e.value : null;
    };
    const egales = [0, 1].map((k) => { const x = valeur(a, k), y = valeur(b, k); return x === null || y === null ? null : Math.abs(x - y) <= 1e-7 * Math.max(1, Math.abs(x), Math.abs(y)); });
    if (egales.includes(null)) return !doute;
    if (egales[0] && egales[1]) return true;
    if (/[a-zA-Z]/.test(b.replace(/\\[a-z]+/g, ''))) return false;
    if (equation && /^-?[\d.]+$/.test(b)) return true;
    const nu = (t) => t.replace(/\\(frac|sqrt|div)/g, (m, c) => ({ frac: '§', sqrt: '√', div: '÷' })[c]).replace(/[()*{}]/g, '');
    const motif = nu(a).replace(/[a-zA-Z]+|[^a-zA-Z]+/g, (m) => (/^[a-zA-Z]/.test(m) ? '-?\\d+(?:\\.\\d+)?' : m.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')));
    return /[a-zA-Z]/.test(a.replace(/\\[a-z]+/g, '')) && new RegExp(`^${motif}$`).test(nu(b));
  },

  /**
   * Garantit que l'explication / solution détaillée renote systématiquement l'expression de départ
   * au tout début de la chaîne de calculs (ex: E = 2 \times 5/7 = (2*5)/7 = 10/7)
   * et élimine les doublons stricts en fin d'égalités.
   */
  formatSolutionWithInitialExpr(statement, solution) {
    if (!statement || !solution || typeof solution !== 'string') return solution;
    // « Trouver l'erreur » : l'énoncé contient des lignes fausses, rien n'en est repris dans le corrigé
    // étapes à remettre dans l'ordre : le corrigé les reprend telles quelles
    if (solution.includes('**Travail corrigé.**') || solution.startsWith('L\'ordre est **')) return solution;

    // 1. Nettoyer les doublons stricts en chaîne d'égalités (ex: "= \frac{10}{7} = \frac{10}{7}" ou "= 5 = 5")
    let cleanedSol = solution;
    let prev;
    do {
      prev = cleanedSol;
      cleanedSol = cleanedSol.replace(/=\s*(-?\d+)\s*=\s*\1(?=[\s$])/g, '= $1').replace(/=\s*(-?)(\\[dt]?frac)(\{[^{}]+\}\{[^{}]+\})\s*=\s*\1\\[dt]?frac\3(?=[\s$])/g, '= $1$2$3');
    } while (cleanedSol !== prev);

    // Affirmations à juger, travail à corriger : l'énoncé peut contenir une égalité fausse
    const doute = /vrai ou faux|affirmation|contient une erreur|lignes? fausses?|l'erreur d/i.test(statement) || /\*\*[A-H]\. (?:Vrai|Faux|Juste)/.test(solution);

    // Même expression, aux espaces près et quelle que soit la taille des fractions
    const plain = (tex) => tex.replace(/\s+/g, '').replace(/\\[dt]frac/g, '\\frac');

    // Fonction d'échappement pour regex
    const escapeRegex = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

    // 2. Expression nommée dans l'énoncé : $$E = ...$$ ou $A = ...$ ou $$f(x) = ...$$
    const namedMatch = statement.match(/(?:\$\$|\$)\s*([A-Za-z](?:\([a-z]\))?|[A-Za-z]{1,3})\s*=\s*([^$\n=]+?)\s*(?:\$\$|\$)/);
    if (namedMatch) {
      const varName = namedMatch[1].trim();
      const initialRHS = namedMatch[2].trim().replace(/\s*[.,;]$/, ''); // ponctuation de la phrase

      // Pour une valeur numérique d'expression littérale, l'expression avec x
      // n'est pas égale à son calcul après remplacement de x. On rappelle donc
      // l'expression de départ séparément, puis on garde la chaîne de calcul substituée.
      const substitutionMatch = statement.match(/\bpour\s+\$?([a-z])\$?\s*=\s*\$?(-?\d+)/i);
      if (substitutionMatch && new RegExp(`\\b${escapeRegex(substitutionMatch[1])}\\b`).test(initialRHS)) {
        const startLabel = `**Expression de départ :** $${varName} = ${initialRHS}$.`;
        return cleanedSol.includes('**Expression de départ :**')
          ? cleanedSol
          : `${startLabel}\n\n${cleanedSol}`;
      }

      if (initialRHS.length >= 1) {
        // Trouver la première occurrence de $$varName = ou $varName = dans la solution
        const solRegex = new RegExp("((?:\\$\\$|\\$)\\s*" + escapeRegex(varName) + "\\s*=\\s*)([^$=]+?)(?=\\s*=|\\s*(?:\\$\\$|\\$))", "");
        const match = cleanedSol.match(solRegex);
        if (match) {
          const fullMatch = match[0];
          const prefix = match[1];
          const firstTerm = match[2].trim();
          const normInitial = plain(initialRHS);
          const normFirst = plain(firstTerm);

          // Si le premier terme de la solution ne commence pas déjà par l'expression initiale
          // Une donnée de l'énoncé (« x = 5 », « AB = 12 cm ») n'est pas une expression à recopier ; deux nombres différents non plus
          const number = (t) => { const m = /^(-?)(?:\\d?frac\{(\d+)\}\{(\d+)\}|(\d+(?:(?:\{,\}|[.,])\d+)?))$/.exec(t); return m ? (m[1] ? -1 : 1) * (m[2] ? m[2] / m[3] : parseFloat(m[4].replace('{,}', '.').replace(',', '.'))) : null; };
          const [given, first] = [number(normInitial), number(normFirst)];
          const before = cleanedSol.slice(0, cleanedSol.indexOf(fullMatch));
          const isDatum = /(?:^|[\s(])(?:avec|en|pour|si|prenons|prendre|choisir)\s*$/i.test(before) || /^-?\d+(?:(?:\{,\}|[.,])\d+)?(?:\\text\{[^{}]*\})?$/.test(normInitial) || (given !== null && first !== null && Math.abs(given - first) > 1e-9) || !this._canPrefix(initialRHS, firstTerm, doute, /\(/.test(varName) && !/^#/m.test(statement));
          if (!isDatum && !normFirst.startsWith(normInitial) && !normInitial.startsWith(normFirst)) {
            cleanedSol = cleanedSol.replace(fullMatch, () => {
              const delim = prefix.startsWith('$$') ? '$$' : '$';
              return `${delim}${varName} = ${initialRHS} = ${firstTerm}`;
            });
          }
        }
      }
      return cleanedSol;
    }

    // 3. Expression anonyme dans l'énoncé (sans nom de variable) : ex: "Calculer : $$2 + 3 \times 4$$"
    const anonMatch = statement.match(/\$\$\s*([^$\n=]+?)\s*\$\$/);
    if (anonMatch) {
      const initialExpr = anonMatch[1].trim().replace(/\s*[.,;]$/, '');
      if (/[\+\-\*\/\\^]/.test(initialExpr) && initialExpr.length > 2) {
        const solAnonRegex = /^(\s*\$\$\s*)([^$=]+?)(?=\s*=)/;
        const m = cleanedSol.match(solAnonRegex);
        if (m) {
          const firstTerm = m[2].trim();
          const normInitial = plain(initialExpr);
          const normFirst = plain(firstTerm);
          if (!normFirst.startsWith(normInitial) && !normInitial.startsWith(normFirst) && this._canPrefix(initialExpr, firstTerm, doute)) {
            cleanedSol = cleanedSol.replace(solAnonRegex, () => `$$${initialExpr} = ${firstTerm}`);
          }
        }
      }
    }

    return cleanedSol;
  }
};

/**
 * L'Établi des Maths — Page d'accueil, explications des modes, modales de série et de niveau.
 * Méthodes de window.MathsApp (voir js/app.js), ajoutées avant l'initialisation.
 */
Object.assign(window.MathsApp, {
  currentExplainerMode: 'adaptive',

  MODE_EXPLAINERS: {
    adaptive: {
      icon: '🎯',
      title: "Entraînement Adaptatif",
      subtitle: "4 paliers de difficulté",
      actionLabel: "Tester l'entraînement 🎯",
      contentHtml: `
        <div class="mode-explainer-concept">
          L'algorithme s'adapte en continu à ton niveau grâce aux <strong>4 paliers de difficulté calibrés</strong>. Tu progresses à ton rythme, sans blocage ni frustration, en consolidant chaque étape avant de passer au palier supérieur.
        </div>

        <div class="mode-explainer-example-card">
          <div class="mode-explainer-example-header">
            <span>Exemple concret : Résolution d'équations</span>
            <span class="mode-explainer-example-badge">Progression par paliers</span>
          </div>
          <div class="mode-explainer-tiers-list">
            <div class="mode-explainer-tier-item tier-1">
              <div class="mode-explainer-tier-head">
                <span>Palier 1 : Socle & Automatismes</span>
                <span class="mode-explainer-tier-tag">Niveau 1</span>
              </div>
              <div class="mode-explainer-tier-math">
                Résoudre $2x = 8$. Solution immédiate : $x = \\frac{8}{2} = 4$.
              </div>
            </div>
            <div class="mode-explainer-tier-item tier-2">
              <div class="mode-explainer-tier-head">
                <span>Palier 2 : Entraînement Guidé</span>
                <span class="mode-explainer-tier-tag">Niveau 2</span>
              </div>
              <div class="mode-explainer-tier-math">
                Résoudre $3x + 5 = 20$. Étapes : $3x = 15$ puis $x = 5$.
              </div>
            </div>
            <div class="mode-explainer-tier-item tier-3">
              <div class="mode-explainer-tier-head">
                <span>Palier 3 : Niveau Examen Officiel</span>
                <span class="mode-explainer-tier-tag">Brevet / Bac</span>
              </div>
              <div class="mode-explainer-tier-math">
                Résoudre $5(x - 2) = 2x + 8$. Développement et regroupement : $3x = 18 \\implies x = 6$.
              </div>
            </div>
            <div class="mode-explainer-tier-item tier-4">
              <div class="mode-explainer-tier-head">
                <span>Palier 4 : Défis & Dépassement</span>
                <span class="mode-explainer-tier-tag">Expert</span>
              </div>
              <div class="mode-explainer-tier-math">
                Mise en équation d'un problème concret avec calcul de coût ou optimisation géométrique.
              </div>
            </div>
          </div>
        </div>

        <div class="mode-explainer-benefits-grid">
          <div class="mode-explainer-benefit-pill">
            <span>⚡</span>
            <div><strong>Feedback immédiat :</strong> Explication détaillée à chaque réponse pour comprendre ses erreurs.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>🛡️</span>
            <div><strong>Ni note ni sanction :</strong> Seule la maîtrise compte. Tu avances sans stress et peux retenter jusqu'à la réussite.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>🚀</span>
            <div><strong>Autonomie complète :</strong> Choix libre du palier ou guidage intelligent par le moteur adaptatif.</div>
          </div>
        </div>
      `
    },

    rituel: {
      icon: '⏱️',
      title: "Rituels Flash Chronométrés",
      subtitle: "Calcul mental & automatismes",
      actionLabel: "Lancer un Rituel Flash ⏱️",
      contentHtml: `
        <div class="mode-explainer-concept">
          Le rituel flash est idéal pour démarrer chaque séance : une série courte de questions défilant avec un <strong>compte à rebours dynamique</strong>, parfaite pour la vidéoprojection en classe ou l'échauffement individuel.
        </div>

        <div class="mode-explainer-example-card">
          <div class="mode-explainer-example-header">
            <span>Exemple d'une question projetée</span>
            <span class="mode-explainer-example-badge">⏱️ 15 secondes</span>
          </div>
          <div class="mode-explainer-tier-item tier-2">
            <div class="mode-explainer-tier-head">
              <span>Énoncé flash à l'écran</span>
              <span class="mode-explainer-tier-tag">Calcul Mental</span>
            </div>
            <div class="mode-explainer-tier-math" style="font-size: 1.05rem; font-weight: 600; color: var(--text-main); margin: 0.25rem 0;">
              Calculer : $(-7) + (-5) \\times 3$
            </div>
            <div class="mode-explainer-tier-math" style="border-top: 1px dashed var(--border-color); padding-top: 0.4rem; margin-top: 0.4rem;">
              <strong>Phase de correction pas à pas :</strong><br/>
              1. Priorité opératoire : $(-5) \\times 3 = -15$<br/>
              2. Somme de nombres négatifs : $(-7) + (-15) = \\mathbf{-22}$
            </div>
          </div>
        </div>

        <div class="mode-explainer-benefits-grid">
          <div class="mode-explainer-benefit-pill">
            <span>🧠</span>
            <div><strong>Mémoire de travail :</strong> Automatiser les calculs simples libère l'esprit pour raisonner sur les problèmes complexes.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>📽️</span>
            <div><strong>Vidéoprojection 1 clic :</strong> Mode plein écran sans pub, adapté aux vidéoprojecteurs et TNI en classe.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>⚙️</span>
            <div><strong>100 % Paramétrable :</strong> Règle le nombre de questions (5, 10, 15) et le temps par question (10s à 60s).</div>
          </div>
        </div>
      `
    },

    quiz: {
      icon: '📝',
      title: "Devoirs Blancs & Évaluations",
      subtitle: "Sujets complets avec barèmes officiels et corrigés rédigés",
      actionLabel: "Générer un Devoir Blanc 📝",
      contentHtml: `
        <div class="mode-explainer-concept">
          Génère en un clic une évaluation complète et équilibrée couvrant le programme. Chaque devoir est calibré sur un <strong>barème officiel</strong> (ex : 100 points pour le Brevet des Collèges, épreuve type Bac au Lycée) avec un corrigé rédigé prêt pour l'auto-évaluation ou l'impression.
        </div>

        <div class="mode-explainer-example-card">
          <div class="mode-explainer-example-header">
            <span>Structure type d'un devoir Brevet</span>
            <span class="mode-explainer-example-badge">Sur 100 points</span>
          </div>
          <div class="mode-explainer-tiers-list">
            <div class="mode-explainer-tier-item tier-1">
              <div class="mode-explainer-tier-head">
                <span>Exercice 1 : QCM d'automatismes</span>
                <span class="mode-explainer-tier-tag">20 pts</span>
              </div>
              <div class="mode-explainer-tier-math">Fractions, puissances, décomposition en facteurs premiers.</div>
            </div>
            <div class="mode-explainer-tier-item tier-2">
              <div class="mode-explainer-tier-head">
                <span>Exercice 2 : Géométrie & Trigonométrie</span>
                <span class="mode-explainer-tier-tag">25 pts</span>
              </div>
              <div class="mode-explainer-tier-math">Théorème de Thalès et calcul d'angles dans un repère réel.</div>
            </div>
            <div class="mode-explainer-tier-item tier-3">
              <div class="mode-explainer-tier-head">
                <span>Exercice 3 : Fonctions & Modélisation</span>
                <span class="mode-explainer-tier-tag">20 pts</span>
              </div>
              <div class="mode-explainer-tier-math">Comparaison graphique de formules tarifaires et lectures d'images/antécédents.</div>
            </div>
          </div>
        </div>

        <div class="mode-explainer-benefits-grid">
          <div class="mode-explainer-benefit-pill">
            <span>🎯</span>
            <div><strong>Conditions réelles :</strong> Apprends à gérer ton temps et la longueur d'une épreuve officielle.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>📖</span>
            <div><strong>Corrigé rédigé :</strong> Modèle de rédaction mathématique soignée avec justification des théorèmes.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>🖨️</span>
            <div><strong>Format papier & PDF :</strong> Bouton d'impression optimisé pour les élèves et les enseignants.</div>
          </div>
        </div>
      `
    },

    mix: {
      icon: '🔀',
      title: "Séance mélangée",
      subtitle: "Reconnaître la méthode, comme le jour du contrôle",
      actionLabel: "Commencer une séance 🔀",
      contentHtml: `
        <div class="mode-explainer-concept">
          Dans un chapitre, tu sais déjà quel outil prendre : c'est écrit dans le titre. Ici, dix questions viennent de <strong>plusieurs chapitres</strong> et rien ne dit lesquels. Tu dois d'abord <strong>reconnaître la méthode</strong>.
        </div>

        <div class="mode-explainer-example-card">
          <div class="mode-explainer-example-header">
            <span>Trois énoncés qui se ressemblent</span>
            <span class="mode-explainer-example-badge">Quelle méthode ?</span>
          </div>
          <div class="mode-explainer-tiers-list">
            <div class="mode-explainer-tier-item tier-1">
              <div class="mode-explainer-tier-head"><span>Deux côtés connus, on cherche le troisième</span><span class="mode-explainer-tier-tag">Pythagore</span></div>
              <div class="mode-explainer-tier-math">$ABC$ est rectangle en $A$, $AB = 6$ cm et $AC = 8$ cm. Calculer $BC$.</div>
            </div>
            <div class="mode-explainer-tier-item tier-2">
              <div class="mode-explainer-tier-head"><span>Un côté et un angle connus</span><span class="mode-explainer-tier-tag">Trigonométrie</span></div>
              <div class="mode-explainer-tier-math">$ABC$ est rectangle en $A$, $BC = 10$ cm et $\\widehat{ABC} = 35^\\circ$. Calculer $AB$.</div>
            </div>
            <div class="mode-explainer-tier-item tier-3">
              <div class="mode-explainer-tier-head"><span>Deux droites parallèles</span><span class="mode-explainer-tier-tag">Thalès</span></div>
              <div class="mode-explainer-tier-math">$M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. Calculer $MN$.</div>
            </div>
          </div>
        </div>

        <div class="mode-explainer-benefits-grid">
          <div class="mode-explainer-benefit-pill">
            <span>🧭</span>
            <div><strong>Choisir la méthode :</strong> c'est la première difficulté d'un contrôle, et on ne s'y entraîne presque jamais.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>🧠</span>
            <div><strong>Retenir plus longtemps :</strong> dans une étude menée dans 54 classes, les élèves qui mélangeaient les types d'exercices réussissaient bien mieux un mois plus tard.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>🎯</span>
            <div><strong>Adaptée à toi :</strong> les chapitres travaillés il y a longtemps reviennent en premier, à un palier que tu connais.</div>
          </div>
        </div>
      `
    },

    flashcards: {
      icon: '🗂️',
      title: "Boîte de Leitner (Flashcards)",
      subtitle: "Mémorisation active & Répétition espacée à long terme",
      actionLabel: "Ouvrir les Flashcards 🗂️",
      contentHtml: `
        <div class="mode-explainer-concept">
          Basée sur la méthode scientifique de Sebastian Leitner et la courbe de l'oubli, la <strong>Boîte de Leitner</strong> permet d'ancrer durablement les théorèmes, formules et définitions grâce au principe de la <strong>répétition espacée</strong>.
        </div>

        <div class="mode-explainer-example-card">
          <div class="mode-explainer-example-header">
            <span>Exemple d'une carte d'ancrage</span>
            <span class="mode-explainer-example-badge">Recto / Verso</span>
          </div>
          <div class="mode-explainer-tier-item tier-3">
            <div class="mode-explainer-tier-head">
              <span>🔲 Recto (Question / Défi)</span>
              <span class="mode-explainer-tier-tag">Évocation active</span>
            </div>
            <div class="mode-explainer-tier-math" style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin: 0.25rem 0;">
              « Théorème de Pythagore : Énoncé précis et formule dans un triangle rectangle. »
            </div>
            <div class="mode-explainer-tier-head" style="margin-top: 0.5rem;">
              <span>🔄 Verso (Réponse mémorisée)</span>
              <span class="mode-explainer-tier-tag">Validation</span>
            </div>
            <div class="mode-explainer-tier-math" style="margin-top: 0.2rem;">
              Si un triangle $ABC$ est rectangle en $A$, alors :<br/>
              $$BC^2 = AB^2 + AC^2$$
              <em>(Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.)</em>
            </div>
          </div>
        </div>

        <div class="mode-explainer-benefits-grid">
          <div class="mode-explainer-benefit-pill">
            <span>📈</span>
            <div><strong>Système 5 boîtes :</strong> Une carte réussie monte de boîte (révisée moins souvent), une carte ratée redescend en Boîte 1.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>⏱️</span>
            <div><strong>5 min par jour :</strong> Infiniment plus efficace que le bachotage de dernière minute la veille du contrôle.</div>
          </div>
          <div class="mode-explainer-benefit-pill">
            <span>💾</span>
            <div><strong>Sauvegarde locale :</strong> Ta progression est conservée dans ton navigateur sans création de compte.</div>
          </div>
        </div>
      `
    }
  },

  openStreakModal() {
    const streakInfo = (window.MathsStorage && typeof window.MathsStorage.getDailyStreakInfo === 'function')
      ? window.MathsStorage.getDailyStreakInfo()
      : { streak: 0, bestStreak: 0, isActiveToday: false };
    const modal = document.getElementById('streak-modal');
    if (!modal) return;

    const countEl = document.getElementById('streak-modal-count');
    const statusEl = document.getElementById('streak-modal-status');
    const currentEl = document.getElementById('streak-modal-current');
    const bestEl = document.getElementById('streak-modal-best');
    const todayEl = document.getElementById('streak-modal-today');

    const s = streakInfo.streak || 0;
    const daysStr = s > 1 ? `${s} jours` : `${s} jour`;
    const b = Math.max(streakInfo.bestStreak || 0, s);
    const bestStr = b > 1 ? `${b} jours` : `${b} jour`;

    if (countEl) countEl.textContent = daysStr;
    if (currentEl) currentEl.textContent = daysStr;
    if (bestEl) bestEl.textContent = bestStr;

    if (todayEl) {
      todayEl.innerHTML = streakInfo.isActiveToday 
        ? `<span class="streak-today-ok">Validé ✓</span>`
        : `<span class="streak-today-wait">En attente <span aria-hidden="true">⏳</span></span>`;
    }

    if (statusEl) {
      if (streakInfo.isActiveToday) {
        statusEl.textContent = `Bravo ! Défi du jour validé. Reviens demain pour passer à ${s + 1} jours !`;
      } else if (s > 0) {
        statusEl.textContent = `Ta série d'hier est préservée ! Résous un exercice aujourd'hui pour passer à ${s + 1} jours.`;
      } else {
        statusEl.textContent = `Complète un exercice aujourd'hui pour allumer ta flamme et démarrer ta série !`;
      }
    }

    // Rendu dynamique de la grille des 6 trophées de série (1 sem, 2 sem, 1 mois, 2 mois, 6 mois, 1 an)
    const trophiesContainer = document.getElementById('streak-modal-trophies-list');
    if (trophiesContainer && typeof window.MathsStorage.getStreakMilestones === 'function') {
      const milestones = window.MathsStorage.getStreakMilestones();
      trophiesContainer.innerHTML = milestones.map(m => `
        <div class="streak-trophy-modal-card ${m.isUnlocked ? 'unlocked fx-t' + this.streakTierClass(m.days) : 'locked'}">
          <span class="streak-trophy-icon fx-medal" aria-hidden="true">${this.streakMedal(m)}</span>
          <div class="streak-trophy-details">
            <div class="streak-trophy-top">
              <span class="streak-trophy-title" title="${m.title}">${m.title}</span>
              <span class="streak-trophy-pill">${m.label}</span>
            </div>
            <div class="streak-trophy-sub" title="${m.desc}">${m.desc}</div>
            <div class="streak-trophy-progress-wrap">
              <div class="streak-trophy-bar-bg">
                <div class="streak-trophy-bar-fill" style="width: ${m.progressPct}%;"></div>
              </div>
              <span class="streak-trophy-progress-lbl">${m.isUnlocked ? 'Débloqué ✓' : `${m.current}/${m.days} j`}</span>
            </div>
          </div>
        </div>
      `).join('');
    }

    modal.style.display = 'flex';
  },

  closeStreakModal() {
    const modal = document.getElementById('streak-modal');
    if (modal) modal.style.display = 'none';
  },

  openLevelModal() {
    const info = (window.MathsStorage && typeof window.MathsStorage.getLevelProgressInfo === 'function')
      ? window.MathsStorage.getLevelProgressInfo()
      : {
          level: 1,
          nextLevel: 2,
          totalXp: 0,
          xpInLevel: 0,
          xpNeeded: 50,
          xpToNext: 50,
          progressPct: 0,
          rankTitle: "Apprenti de l'Établi"
        };
    const modal = document.getElementById('level-modal');
    if (!modal) return;

    const numEl = document.getElementById('level-modal-num');
    const titleEl = document.getElementById('level-modal-title');
    const rankEl = document.getElementById('level-modal-rank');
    const nextEl = document.getElementById('level-modal-next-level');
    const xpInLevelEl = document.getElementById('level-modal-xp-in-level');
    const xpNeededEl = document.getElementById('level-modal-xp-needed');
    const stepNeededEl = document.getElementById('level-modal-step-needed');
    const progressFillEl = document.getElementById('level-modal-progress-fill');
    const progressBgEl = document.getElementById('level-modal-progressbar');
    const remainingEl = document.getElementById('level-modal-remaining-banner');
    const totalXpEl = document.getElementById('level-modal-total-xp');

    if (numEl) numEl.textContent = info.level;
    if (titleEl) titleEl.textContent = `Niveau ${info.level}`;
    if (rankEl) rankEl.textContent = info.rankTitle;
    if (nextEl) nextEl.textContent = `Niveau ${info.nextLevel}`;
    if (xpInLevelEl) xpInLevelEl.textContent = info.xpInLevel;
    if (xpNeededEl) xpNeededEl.textContent = info.xpNeeded;
    if (stepNeededEl) stepNeededEl.textContent = `${info.xpNeeded} XP`;
    if (progressFillEl) progressFillEl.style.width = `${info.progressPct}%`;
    if (progressBgEl) {
      progressBgEl.setAttribute('aria-valuenow', info.progressPct);
      progressBgEl.setAttribute('aria-valuetext', `${info.xpInLevel} XP sur ${info.xpNeeded}`);
    }
    if (remainingEl) {
      remainingEl.innerHTML = `🚀 Plus que <strong>${info.xpToNext} XP</strong> nécessaires pour passer au <strong>Niveau ${info.nextLevel}</strong>&#8239;!`;
    }
    if (totalXpEl) totalXpEl.textContent = `${info.totalXp} XP`;

    modal.style.display = 'flex';
  },

  closeLevelModal() {
    const modal = document.getElementById('level-modal');
    if (modal) modal.style.display = 'none';
  },

  showHomeView() {
    this.setExerciseFocus(false);
    document.documentElement.removeAttribute('data-deep-link');
    this.syncUrl({});
    this.isHomeView = true;
    document.body.classList.add('home-view-active');
    const homeView = document.getElementById('home-view');
    const sidebar = document.getElementById('sidebar-chapters');
    const workspace = document.querySelector('.main-workspace');
    const mobileBar = document.getElementById('mobile-chapter-trigger-bar');
    const appContainer = document.querySelector('.app-container');

    if (homeView) homeView.style.display = 'flex';
    if (sidebar) sidebar.style.display = 'none';
    if (workspace) workspace.style.display = 'none';
    if (mobileBar) mobileBar.style.display = 'none';
    if (appContainer) appContainer.classList.add('home-active');

    // Mettre en surbrillance l'onglet Accueil dans le header et désactiver les autres
    document.querySelectorAll('.cycle-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.id === 'cycle-tab-home');
    });
    // Retirer la sélection active des pilules de niveaux sur la page d'accueil
    document.querySelectorAll('.level-pill').forEach(pill => { pill.classList.remove('active'); pill.removeAttribute('aria-current'); });

    // L'accueil concerne tous les niveaux : badge, pied de page et titre du fichier
    const levelTag = document.getElementById('app-level-tag');
    if (levelTag) {
      levelTag.className = 'brand-level-tag';
      levelTag.textContent = 'De la 6e au supérieur';
    }
    const footerTitle = document.getElementById('app-footer-title');
    if (footerTitle) footerTitle.textContent = this._homeFooterTitle;
    this.syncLevelSelect();
    this.updateDocumentTitle();

    this.renderHomeView();
    window.scrollTo({ top: 0, behavior: this.scrollBehavior() });
  },

  hideHomeView() {
    if (!this.isHomeView) return;
    this.isHomeView = false;
    this.syncLevelSelect();
    document.body.classList.remove('home-view-active');
    const homeView = document.getElementById('home-view');
    const sidebar = document.getElementById('sidebar-chapters');
    const workspace = document.querySelector('.main-workspace');
    const mobileBar = document.getElementById('mobile-chapter-trigger-bar');
    const appContainer = document.querySelector('.app-container');

    if (homeView) homeView.style.display = 'none';
    // Pas de display inline : la feuille de style décide (toujours visible sur ordinateur,
    // tiroir replié ouvert par la barre « Chapitre » sur téléphone / tablette).
    if (sidebar) sidebar.style.display = '';
    if (workspace) workspace.style.display = 'flex';
    if (mobileBar) mobileBar.style.display = '';
    if (appContainer) appContainer.classList.remove('home-active');

    const homeTab = document.getElementById('cycle-tab-home');
    if (homeTab) homeTab.classList.remove('active');

    const currentCycle = window.MathsStorage.getCycleForLevel(this.currentLevel);
    document.querySelectorAll('.cycle-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cycle') === currentCycle);
      btn.setAttribute('aria-current', btn.getAttribute('data-cycle') === currentCycle ? 'true' : 'false');
    });

    // Première sortie de l'accueil (ou niveau changé entre-temps) : l'espace de travail n'est pas encore construit
    if (this._workspaceLevel !== this.currentLevel && this.isLevelReady(this.currentLevel)) {
      this.switchLevel(this.currentLevel, false);
    }
    this.updateLevelLabels();
    this.updateDocumentTitle();
  },

  /** Chapitre à reprendre : uniquement après une vraie activité (rien à la première visite). */
  getResumeTarget() {
    const progress = window.MathsStorage.load().chapters || {};
    const chapters = window.MATHS_CHAPTERS || [];
    // Lecture directe : getChapterProgress créerait une entrée vide pour un chapitre jamais ouvert
    const worked = id => !!progress[id] && (progress[id].attempts > 0 || progress[id].mastery > 0);
    const last = window.MathsStorage.getLastActiveChapter ? window.MathsStorage.getLastActiveChapter() : null;
    const lastChapter = last && worked(last.chapterId) ? chapters.find(c => c.id === last.chapterId) : null;
    if (lastChapter) {
      // Dernier palier travaillé déjà validé : on reprend au palier ouvert
      const done = progress[lastChapter.id].validatedTiers || [];
      const open = [1, 2, 3, 4].find(t => !done.includes(t));
      const tier = last.tier || 1;
      return { chapter: lastChapter, tier: done.includes(tier) && open > tier ? open : tier };
    }
    const mostWorked = chapters.filter(c => worked(c.id)).sort((a, b) => (progress[b.id].attempts || 0) - (progress[a.id].attempts || 0))[0];
    return mostWorked ? { chapter: mostWorked, tier: 1 } : null;
  },

  renderHomeView() {
    // 1. Mise à jour de la flamme / série quotidienne
    const streakStatus = window.MathsStorage && window.MathsStorage.getDailyStreakInfo ? window.MathsStorage.getDailyStreakInfo() : null;
    const streakDays = streakStatus ? streakStatus.streak : ((window.MathsStorage.load().user || {}).streak || 0);
    const streakDaysEl = document.getElementById('home-streak-days');
    if (streakDaysEl) streakDaysEl.textContent = streakDays;
    const streakLbl = document.getElementById('home-streak-lbl');
    if (streakLbl) streakLbl.textContent = streakDays > 0 ? 'Série quotidienne active' : 'Fais un exercice pour lancer ta série';

    // 2. Carte de reprise s'il y a une vraie progression, sinon choix de la classe et portes enseignant / parent
    const target = this.getResumeTarget();
    const chap = target ? target.chapter : null;
    const lastActive = target ? { tier: target.tier } : null;
    const resumeCard = document.getElementById('home-resume-card');
    const doors = document.getElementById('home-doors');
    const greeting = document.getElementById('home-greeting-title');
    if (resumeCard) resumeCard.style.display = chap ? '' : 'none';
    if (doors) doors.style.display = chap ? 'none' : 'flex';
    const homeView = document.getElementById('home-view');
    if (homeView) homeView.classList.toggle('is-returning', !!chap);
    const changeBtn = document.getElementById('home-change-class');
    if (changeBtn) { changeBtn.hidden = !chap; changeBtn.setAttribute('aria-expanded', 'false'); }
    if (greeting) {
      if (this._homeGreeting === undefined) this._homeGreeting = greeting.textContent;
      greeting.textContent = chap ? 'Bon retour ! Prêt pour ta séance de maths ?' : this._homeGreeting;
    }

    const badgeEl = document.getElementById('home-resume-badge');
    const tagEl = document.getElementById('home-resume-tag');
    const nameEl = document.getElementById('home-resume-chap-name');
    const tierEl = document.getElementById('home-resume-tier-pill');
    const subEl = document.getElementById('home-resume-sub');
    const btnEl = document.getElementById('home-resume-btn');

    if (chap && lastActive) {
      this.homeResumeTarget = { chapterId: chap.id, tier: lastActive.tier || 1 };
      if (badgeEl) badgeEl.textContent = chap.id;
      if (tagEl) tagEl.textContent = "🎯 Reprendre où tu t'es arrêté";
      if (nameEl) nameEl.textContent = chap.shortTitle || chap.title;
      let tierLabel = 'Socle';
      if (lastActive.tier) {
        tierLabel = this.getTierButtonLabel(lastActive.tier, chap.level).replace(/^Palier \d+\s*:\s*/, '');
      }
      if (tierEl) {
        tierEl.style.display = 'inline-block';
        tierEl.textContent = `Palier ${lastActive.tier || 1} : ${tierLabel}`;
      }
      const progress = window.MathsStorage.getChapterProgress(chap.id);
      const mastery = progress ? (progress.mastery || 0) : 0;
      if (subEl) subEl.innerHTML = `Maîtrise : <strong id="home-resume-percent">${mastery} %</strong>${streakDays > 0 ? `<span class="home-mobile-only"> · 🔥 ${streakDays} jour${streakDays > 1 ? 's' : ''}</span>` : ''}`;
      if (btnEl) btnEl.innerHTML = 'Continuer ➔';
    } else {
      this.homeResumeTarget = null;
      if (badgeEl) badgeEl.textContent = '🚀';
      if (tagEl) tagEl.textContent = '🎯 Démarrage Rapide';
      if (nameEl) nameEl.textContent = 'Choisis ton cycle pour démarrer';
      if (tierEl) tierEl.style.display = 'none';
      if (subEl) subEl.textContent = 'Collège, Lycée ou prépare ton Brevet / Bac';
      if (btnEl) btnEl.innerHTML = 'Découvrir les cycles ▾';
    }

    // 3. Défi de la semaine (js/app/defi.js)
    if (typeof this.renderDefiCard === 'function') this.renderDefiCard();

    // 4. Événement saisonnier en cours (calendrier de l'Avent…) : js/app/events.js
    if (typeof this.renderEventCard === 'function') this.renderEventCard();
    this.renderLacunesCard();
    this.syncHomeRows();
    this.renderHomeNext(chap);
  },

  /** Élève qui revient : deux conseils (js/app/stats.js) en plus du chapitre à reprendre, puis les chapitres de sa classe. */
  renderHomeNext(resumed) {
    const box = document.getElementById('home-next');
    if (!box) return;
    box.hidden = !resumed;
    if (!resumed) { box.innerHTML = ''; return; }
    const level = this.chapterInLevel(resumed, this.currentLevel) ? this.currentLevel : (resumed.level || '3eme');
    const progress = window.MathsStorage.load().chapters || {};
    const chapters = (window.MATHS_CHAPTERS || []).filter(c => this.chapterInLevel(c, level));
    const steps = this.nextSteps(level, { max: 2, except: resumed.id }).filter(s => s.action !== 'MathsApp.openLacunes');
    const name = this.getLevelName(level);
    box.innerHTML = `
      ${steps.length ? `<h3 class="home-section-title" id="home-next-title">À travailler ensuite</h3>${this.nextStepsListHtml(steps)}` : ''}
      <h3 class="home-section-title home-desktop-only"${steps.length ? '' : ' id="home-next-title"'}>Mes chapitres — ${name}</h3>
      <div class="home-chapters home-desktop-only">${chapters.map(c => {
        const mastery = (progress[c.id] && progress[c.id].mastery) || 0;
        return `<a class="home-chapter${mastery ? '' : ' is-new'}" href="?chapitre=${encodeURIComponent(c.id)}" data-click="MathsApp.openHomeChapter" data-args='${JSON.stringify([c.id])}' data-prevent>
          <span class="home-chapter-code">${c.num}</span><span class="home-chapter-name">${c.shortTitle || c.title}</span><span class="home-chapter-pct">${mastery} %</span>
          <span class="home-chapter-bar" aria-hidden="true"><span style="width:${mastery}%"></span></span></a>`;
      }).join('')}</div>
      <button type="button" class="home-change-class home-mobile-only" data-click="MathsApp.openChapterList" data-args='${JSON.stringify([level])}'>Tous mes chapitres — ${name}</button>`;
  },

  /** Chapitre choisi sur l'accueil : ouvert au palier où l'élève en est. */
  openHomeChapter(chapterId) {
    const p = window.MathsStorage.load().chapters[chapterId];
    this.startChapterTier(chapterId, Math.min(4, Math.max(1, (p && p.currentTier) || 1)));
  },

  /** Destructeur de lacunes : réparations à vérifier ou test en pause, lus dans la sauvegarde sans charger l'outil. */
  renderLacunesCard() {
    const book = window.MathsStorage.getLacunes();
    const today = window.MathsBadges.dayKey(window.MathsSeason ? window.MathsSeason.now() : new Date());
    const recs = Object.values(book.skills);
    const due = recs.filter(r => r.st === 'reparee' && r.due <= today).length;
    const gaps = recs.filter(r => r.st === 'lacune' || r.st === 'fragile').length;
    const paused = !!book.test && !book.test.done && book.test.answers.length > 0;
    const s = n => (n > 1 ? 's' : '');
    const [long, short, label] = due
      ? [`${due} réparation${s(due)} à vérifier : deux questions par compétence, pour voir si c'est retenu.`, `${due} réparation${s(due)} à vérifier`, 'Vérifier']
      : paused ? ['Ton test est en pause : reprends-le là où il s\'est arrêté.', 'Un test est en pause', 'Reprendre']
      : gaps ? [`${gaps} compétence${s(gaps)} à réparer. Une à la fois, en commençant par la plus utile.`, `${gaps} compétence${s(gaps)} à réparer`, 'Continuer']
        : ['De la 5e aux études supérieures : trouve en quelques questions ce qui te manque des années précédentes, puis répare-le.', 'Trouver et réparer ce qui te manque', 'Commencer'];
    const set = (el, text) => { if (el) el.textContent = text; };
    set(document.getElementById('home-lacunes-sub'), this.frPunctuation(long));
    set(document.getElementById('home-lacunes-btn'), label);
    set(document.querySelector('#home-row-lacunes .home-row-sub'), short);
    document.querySelectorAll('.home-lacunes, #home-row-lacunes').forEach(el => el.classList.toggle('is-due', due > 0));
  },

  // ---- Accueil sur téléphone : les gros blocs sont repliés derrière des lignes courtes (css/style.css, « Accueil compact »)

  /** Sous-titres des lignes « Aujourd'hui » : état de l'événement en cours et du défi de la semaine. */
  syncHomeRows() {
    const setRow = (key, title, sub, icon) => {
      const row = document.getElementById(`home-row-${key}`);
      if (!row) return;
      row.hidden = !title;
      if (!title) return;
      row.querySelector('strong').textContent = title;
      row.querySelector('.home-row-sub').textContent = this.frPunctuation(sub || '');
      if (icon) row.querySelector('.home-row-icon').textContent = icon;
    };
    const card = document.getElementById('home-event');
    const E = window.MathsEvents;
    const ev = E && card && !card.hidden ? E.active() : null;
    if (!ev) setRow('event', '');
    else {
      const prog = E.getProgress(window.MathsStorage.load(), ev.id);
      const cycle = this.getEventCycle();
      if (ev.advent) {
        const today = E.adventToday(ev.id);
        const p = today ? (prog.advent[E.adventKey(cycle, today)] || {}) : {};
        const n = E.counts(window.MathsStorage.load(), ev.id).adventSolved;
        const found = `${n} énigme${n > 1 ? 's' : ''} résolue${n > 1 ? 's' : ''}`;
        setRow('event', ev.advent.title, !today ? `${found} · corrigés et ornements`
          : p.solved ? `Case du jour résolue · ${found}` : p.revealed ? `Case du jour consultée · ${found}` : 'La case du jour t\'attend', '🎁');
      } else if (ev.epreuves && E.epreuveCurrent(ev.id)) {
        const k = E.epreuveCurrent(ev.id);
        const ep = ev.epreuves.list[k - 1];
        setRow('event', 'Épreuve de la semaine', `${ep.discipline} · ${this.epreuveSolved(ev, prog, cycle, k)}/${ev.epreuves.riddles} énigmes`, ep.icon || ev.icon);
      } else setRow('event', ev.label, 'Épreuves, badges et ornements', ev.icon);
    }
    const defi = document.getElementById('home-defi');
    const title = document.getElementById('home-defi-title');
    const solved = defi && defi.querySelector('.home-defi-feedback.is-ok');
    setRow('defi', defi && !defi.hidden ? 'Défi de la semaine' : '', title ? `${title.textContent}${solved ? ' · relevé ✅' : ''}` : '');
    const backup = document.getElementById('home-backup-mobile');
    if (backup) backup.hidden = !window.MathsStorage.getBackupStatus().due;
  },

  /** Ouvre (ou ferme, si open vaut false) un bloc replié de l'accueil : « event », « defi » ou « pages ». Sans effet visible sur ordinateur. */
  openHomePanel(key, open = true) {
    const view = document.getElementById('home-view');
    const row = document.getElementById(`home-row-${key}`);
    if (view) view.classList.toggle(`show-${key}`, open);
    if (row) row.setAttribute('aria-expanded', String(open));
  },

  toggleHomePanel(key) {
    const view = document.getElementById('home-view');
    this.openHomePanel(key, !(view && view.classList.contains(`show-${key}`)));
  },

  /** « Changer de classe » (élève qui revient) : affiche ou masque le choix de la classe. */
  toggleHomeDoors() {
    const doors = document.getElementById('home-doors');
    const btn = document.getElementById('home-change-class');
    if (!doors) return;
    const open = doors.style.display === 'none';
    doors.style.display = open ? 'flex' : 'none';
    if (btn) btn.setAttribute('aria-expanded', String(open));
  },

  /** « Après… » : licence, concours et études de santé. */
  toggleHomeAfterBac() {
    const list = document.getElementById('home-after-list');
    const btn = document.getElementById('home-after-btn');
    if (!list) return;
    list.hidden = !list.hidden;
    if (btn) btn.setAttribute('aria-expanded', String(!list.hidden));
  },

  handleResumeOrStart() {
    if (this.homeResumeTarget) {
      this.resumeLastActivity();
    } else {
      this.scrollToCycles();
    }
  },

  scrollToCycles() {
    const el = document.querySelector('.home-cycles-grid') || document.querySelector('.home-section-header');
    if (el) {
      el.scrollIntoView({ behavior: this.scrollBehavior(), block: 'start' });
    }
  },

  resumeLastActivity() {
    const target = this.homeResumeTarget || { chapterId: 'N1', tier: 1 };
    const chap = (window.MATHS_CHAPTERS || []).find(c => c.id === target.chapterId);
    const level = chap ? (chap.level || '3eme') : this.currentLevel;
    if (!this.isLevelReady(level)) return this.whenLevelReady(level, () => this.resumeLastActivity());
    this.startChapterTier(target.chapterId, target.tier);
  },

  showModeExplainer(modeKey) {
    const explainer = this.MODE_EXPLAINERS[modeKey];
    if (!explainer) return;

    this.currentExplainerMode = modeKey;
    const modal = document.getElementById('mode-explainer-modal');
    const iconEl = document.getElementById('mode-explainer-icon');
    const titleEl = document.getElementById('mode-explainer-title');
    const subEl = document.getElementById('mode-explainer-subtitle');
    const bodyEl = document.getElementById('mode-explainer-body');
    const actionBtn = document.getElementById('mode-explainer-action-btn');

    if (iconEl) iconEl.textContent = explainer.icon;
    if (titleEl) titleEl.textContent = explainer.title;
    if (subEl) subEl.textContent = explainer.subtitle;
    if (bodyEl) {
      bodyEl.innerHTML = explainer.contentHtml;
      if (window.MathsRenderer && typeof window.MathsRenderer.renderElement === 'function') {
        window.MathsRenderer.renderElement(bodyEl);
      }
    }
    if (actionBtn) {
      actionBtn.innerHTML = explainer.actionLabel;
    }

    if (modal) {
      modal.style.display = 'flex';
      modal.scrollTop = 0;
    }
  },

  closeModeExplainer() {
    const modal = document.getElementById('mode-explainer-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  },

  launchCurrentExplainerMode() {
    const mode = this.currentExplainerMode || 'adaptive';
    this.closeModeExplainer();
    if (mode === 'adaptive') {
      this.whenLevelReady(this.currentLevel, () => {
        this.hideHomeView();
        this.switchTab('train');
      });
    } else if (mode === 'rituel') {
      this.openDiaporamaModal();
    } else if (mode === 'quiz') {
      this.openQuizModal();
    } else if (mode === 'mix') {
      this.openMix();
    } else if (mode === 'flashcards') {
      this.openFlashcardsModal();
    }
  },
});

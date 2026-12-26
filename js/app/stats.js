/**
 * L'Établi des Maths — Onglet Bilan : statistiques, badges, trophées, sauvegarde de la progression.
 * Méthodes de window.MathsApp (voir js/app.js), ajoutées avant l'initialisation.
 */
Object.assign(window.MathsApp, {
  // =========================================================================
  // 4. ESPACE PASSEPORT, BILAN & STATISTIQUES
  // =========================================================================
  renderStatsView() {
    const container = document.getElementById('stats-content-container');
    if (!container) return;

    const data = window.MathsStorage.load();
    const levelChapters = (window.MATHS_CHAPTERS || []).filter(c => window.MathsChapterLevels.has(c, this.currentLevel));
    const levelName = this.getLevelName(this.currentLevel);

    // Calcul des stats du niveau
    let totalMastery = 0;
    let completedExosCount = 0;
    levelChapters.forEach(c => {
      const p = data.chapters[c.id];
      if (p) {
        totalMastery += (p.mastery || 0);
        completedExosCount += (p.completed || []).length;
      }
    });
    const globalProgress = levelChapters.length ? Math.round(totalMastery / levelChapters.length) : 0;
    // Aucun exercice encore fait : un appel à commencer plutôt qu'un mur de zéros
    const isEmpty = completedExosCount === 0 && !data.user.xp;
    const card = (icon, value, label) => `<div class="stat-card"><span class="stat-icon" aria-hidden="true">${icon}</span><span class="stat-val">${value}</span><span class="stat-lbl">${label}</span></div>`;

    // Ce qui sert à travailler d'abord (conseils, chapitres), les récompenses ensuite, repliées par famille
    container.innerHTML = `
      ${isEmpty ? `<div class="stats-section stats-empty">
        <h3>Ton bilan apparaîtra après ton premier exercice</h3>
        <button type="button" class="btn-primary" data-click="MathsApp.switchTab" data-args='["train"]'>Commencer</button>
      </div>` : `<div class="stats-overview-grid">
        ${card('🎓', `Niveau ${data.user.level}`, 'Titre d\'élève')}
        ${card('⚡', `${data.user.xp} XP`, 'Points d\'expérience')}
        ${card('🎯', completedExosCount, `Exercice${completedExosCount > 1 ? 's' : ''} maîtrisé${completedExosCount > 1 ? 's' : ''}`)}
        ${card('📊', `${globalProgress} %`, `Programme ${levelName} validé`)}
      </div>
      ${this.renderNextStepsHtml()}
      <section class="stats-section" aria-labelledby="stats-chapters-title">
        <h3 id="stats-chapters-title"><span aria-hidden="true">🗺️</span> Mes chapitres — ${levelName}</h3>
        <div class="chapters-mastery-list">${levelChapters.map(c => this.renderMasteryRowHtml(c, data)).join('')}</div>
      </section>`}

      <section class="stats-section badge-showcase" aria-labelledby="stats-badges-title">
        <h3 id="stats-badges-title"><span aria-hidden="true">🏅</span> Mes badges</h3>
        <p class="stats-intro">Chaque badge monte de niveau : 🥉 <strong>Bronze</strong> ➔ 🥈 <strong>Argent</strong> ➔ 🥇 <strong>Or</strong> ➔ 💎 <strong>Diamant</strong> ➔ 🌟 <strong>Légende</strong>. Un niveau gagné ne se perd jamais. Touche une famille pour l'ouvrir, puis ☆ pour afficher ton badge préféré à côté de ton niveau.</p>
        ${this.renderBadgeShowcaseHtml(data)}
        ${isEmpty ? '' : this.renderStreakBadgesHtml(data) + this.renderChapterTrophiesHtml(levelChapters, data.badges, data.chapters)}
      </section>

      ${this.renderBackupNoticeHtml()}
      <div class="stats-footer-actions no-print">
        <button class="btn-secondary" data-click="MathsStorage.exportToJson" title="Télécharger un fichier de sauvegarde de ta progression">💾 Sauvegarder ma progression</button>
        <button class="btn-secondary" data-click="MathsApp.handleImportProgress" title="Restaurer une progression depuis un fichier de sauvegarde">📂 Restaurer une sauvegarde</button>
        <button class="btn-danger" data-click="MathsApp.handleResetProgress">🔄 Réinitialiser ma progression</button>
      </div>
      <div class="passport-author-banner">
        <span>📐 <strong>L'Établi des Maths • ${levelName}</strong> • Application et contenus conçus par <strong>Loïc Delaporte</strong>, Professeur de Mathématiques</span>
      </div>
    `;
    // Une famille ouverte le reste quand l'écran est redessiné (badge préféré, ornement porté)
    this._statsOpen = this._statsOpen || new Set();
    container.querySelectorAll('details[data-fold]').forEach(d => {
      d.open = this._statsOpen.has(d.dataset.fold);
      d.addEventListener('toggle', () => this._statsOpen[d.open ? 'add' : 'delete'](d.dataset.fold));
    });
  },

  // ---- « À travailler maintenant » : conseils tirés de la progression (Bilan et accueil)

  /**
   * Au plus max conseils pour ce niveau, un par chapitre, du plus utile au moins pressé : réparations à vérifier,
   * chapitre qui résiste, palier presque validé, chapitre validé mais pas revu depuis trois semaines, chapitre suivant.
   * Chaque conseil : { icon, title, why, label, action, args, chapterId }.
   */
  nextSteps(level, { max = 4, except = null } = {}) {
    const engine = window.MathsAdaptiveEngine;
    if (!engine) return [];
    const data = window.MathsStorage.load();
    const now = window.MathsSeason ? window.MathsSeason.now() : new Date();
    const chapters = (window.MATHS_CHAPTERS || []).filter(c => window.MathsChapterLevels.has(c, level));
    const steps = [];
    const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

    const today = window.MathsBadges.dayKey(now);
    const due = Object.values(window.MathsStorage.getLacunes().skills).filter(r => r.st === 'reparee' && r.due <= today).length;
    if (due) steps.push({ icon: '🧱', title: `${plural(due, 'réparation')} à vérifier`, why: 'Deux questions par compétence, pour voir si c\'est retenu.', label: 'Vérifier', action: 'MathsApp.openLacunes', args: [] });

    const worked = chapters.filter(c => data.chapters[c.id] && data.chapters[c.id].attempts > 0).map(c => {
      const status = engine.getTierProgressStatus(c.id, data.chapters[c.id]);
      const good = status.window.filter(credit => credit > 0.5).length;
      const days = Math.floor((now.getTime() - (data.chapters[c.id].lastPracticedAt || now.getTime())) / 86400000);
      return { c, status, good, days, seen: status.window.length };
    });
    const add = (list, build) => list.forEach(w => { if (w.c.id !== except && !steps.some(s => s.chapterId === w.c.id)) steps.push(Object.assign({ chapterId: w.c.id, title: w.c.shortTitle || w.c.title }, build(w))); });

    add(worked.filter(w => !w.status.complete && w.seen >= 6 && w.good <= w.seen / 2).sort((a, b) => a.good / a.seen - b.good / b.seen).slice(0, 1), w => ({
      icon: '📖', why: `${plural(w.good, 'réussite')} sur les ${w.seen} dernières questions : relis le cours, puis reprends.`, label: 'Relire le cours', action: 'MathsApp.openChapterCourse', args: [w.c.id]
    }));
    add(worked.filter(w => !w.status.complete && w.seen >= 3 && w.status.remaining <= 3).sort((a, b) => a.status.remaining - b.status.remaining).slice(0, 2), w => ({
      icon: '🎯', why: `Encore ${plural(Math.max(1, w.status.remaining), 'réussite')} pour valider le palier ${w.status.tier}.`, label: 'Terminer', action: 'MathsApp.startChapterTier', args: [w.c.id, w.status.tier]
    }));
    add(worked.filter(w => w.status.validatedCount > 0 && w.days >= 21).sort((a, b) => b.days - a.days).slice(0, 1), w => ({
      icon: '🔁', why: `Pas revu depuis ${plural(Math.floor(w.days / 7), 'semaine')} : quelques questions pour ne pas oublier.`, label: 'Réviser', action: 'MathsApp.startChapterTier', args: [w.c.id, Math.min(4, w.status.validatedCount)]
    }));
    // Suite du programme : le premier chapitre pas commencé après le plus avancé de ceux déjà travaillés
    const last = Math.max(-1, ...worked.map(w => chapters.indexOf(w.c)));
    const fresh = chapters.filter(c => !(data.chapters[c.id] && data.chapters[c.id].attempts > 0));
    const following = fresh.find(c => chapters.indexOf(c) > last) || fresh[0];
    if (following) add([{ c: following }], () => ({ icon: '🚀', why: 'Pas encore commencé.', label: 'Commencer', action: 'MathsApp.startChapterTier', args: [following.id, 1] }));
    return steps.slice(0, max);
  },

  /** Conseils en liste ; vide s'il n'y a rien à conseiller. */
  nextStepsListHtml(steps) {
    return `<ul class="next-steps">${steps.map(s => `
          <li><button type="button" class="next-step" data-click="${s.action}" data-args='${JSON.stringify(s.args)}'>
            <span class="next-step-icon" aria-hidden="true">${s.icon}</span>
            <span class="next-step-text"><strong>${this.escapeHtml(s.title)}</strong><span>${this.frPunctuation(this.escapeHtml(s.why))}</span></span>
            <span class="next-step-go">${s.label} ➔</span>
          </button></li>`).join('')}</ul>`;
  },

  renderNextStepsHtml() {
    const steps = this.nextSteps(this.currentLevel);
    if (!steps.length) return '';
    return `<section class="stats-section" aria-labelledby="stats-next-title">
        <h3 id="stats-next-title"><span aria-hidden="true">🧭</span> À travailler maintenant</h3>
        ${this.nextStepsListHtml(steps)}
      </section>`;
  },

  /** Ouvre le cours d'un chapitre (conseil « Relire le cours »). */
  openChapterCourse(chapterId) {
    this.hideHomeView();
    this.selectChapter(chapterId);
    this.switchTab('course');
  },

  /** Rang d'un chapitre : 0 (rien), 1 à 4 (paliers validés), 5 (Grand Maître : de 0 à 100 % sans faute). */
  chapterRank(chapterId, data) {
    const p = data.chapters[chapterId] || {};
    const has = suffix => (data.badges || []).some(b => b.id === `${chapterId}_${suffix}`);
    const valid = p.validatedTiers || [];
    const reached = [4, 3, 2, 1].find(t => valid.includes(t) || has(`tier_${t}`) || (p.mastery || 0) >= 25 * t || (t < 4 && p.currentTier > t)) || 0;
    return reached === 4 && has('perfect') ? 5 : reached;
  },

  /** Une ligne par chapitre : médaille du rang, maîtrise ; toute la ligne ouvre l'entraînement au palier en cours. */
  renderMasteryRowHtml(c, data) {
    const p = data.chapters[c.id] || {};
    const rank = this.chapterRank(c.id, data);
    const engine = window.MathsAdaptiveEngine;
    const mastery = p.mastery || 0;
    const title = rank ? (engine ? engine.getChapterRankTitle(c, rank) : `Palier ${rank}`) : (p.attempts > 0 ? 'Palier 1 en cours' : 'Pas commencé');
    return `<button type="button" class="mastery-row${mastery ? '' : ' is-new'}" data-click="MathsApp.startChapterTier" data-args='${JSON.stringify([c.id, Math.min(4, Math.max(1, p.currentTier || 1))])}'>
              <span class="mastery-medal" aria-hidden="true">${this.rankMedal(rank)}</span>
              <span class="mastery-left"><span class="mastery-name"><span class="mastery-code" style="color: color-mix(in srgb, ${c.color} 40%, var(--text-main));">${c.num}</span> ${c.shortTitle || c.title}</span><span class="mastery-rank">${title}</span></span>
              <span class="mastery-bar-wrapper" aria-hidden="true"><span class="mastery-bar-fill" style="width:${mastery}%; background-color:${c.color};"></span></span>
              <span class="mastery-percent">${mastery} %</span>
            </button>`;
  },

  /** Rappel de sauvegarde au-dessus des boutons : le site est sans compte, le fichier est le seul filet. */
  renderBackupNoticeHtml() {
    const status = window.MathsStorage.getBackupStatus();
    const last = status.lastExportAt
      ? `Dernière sauvegarde&nbsp;: ${new Date(status.lastExportAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}.`
      : 'Aucune sauvegarde pour le moment.';
    const text = status.blocked
      ? '⚠️ <strong>Le stockage de ce navigateur est plein ou bloqué</strong>&nbsp;: ta progression sera perdue à la fermeture de la page si tu ne la sauvegardes pas dans un fichier.'
      : status.due
        ? `💾 <strong>Pense à sauvegarder ta progression.</strong> Sans compte, elle n'existe que dans ce navigateur : un fichier permet de la retrouver s'il est effacé, ou sur un autre appareil. ${last}`
        : `💾 Sans compte, ta progression n'existe que dans ce navigateur. ${last}`;
    const tone = status.blocked || status.due ? 'warning' : 'info';
    return `<p class="no-print" style="margin: 1rem 0 0; padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); font-size: 0.9rem; background: var(--${tone}-bg); color: var(--${tone}-text); border: 1px solid var(--${tone}-border);">${text}</p>`;
  },

  /** Stockage plein ou bloqué : prévient l'élève une fois, avec un accès direct à la sauvegarde. */
  showStorageWarning() {
    if (document.getElementById('storage-warning')) return;
    const el = document.createElement('div');
    el.id = 'storage-warning';
    el.className = 'app-toast visible no-print';
    el.setAttribute('role', 'alert');
    el.style.cssText = 'top: 1rem; bottom: auto; left: 1rem; right: 1rem; max-width: 32rem; margin: 0 auto; transform: none; pointer-events: auto; border-radius: 1rem;';
    el.innerHTML = `⚠️ <strong>Ta progression ne pourra pas être conservée sur cet appareil</strong> (stockage plein ou bloqué). Elle compte pendant cette visite&nbsp;: pense à la sauvegarder.
      <span style="display: flex; justify-content: center; gap: 0.5rem; margin-top: 0.5rem;">
        <button type="button" class="btn-secondary" data-click="MathsStorage.exportToJson">💾 Sauvegarder</button>
        <button type="button" class="btn-secondary" data-storage-warning-close>Fermer</button>
      </span>`;
    el.querySelector('[data-storage-warning-close]').addEventListener('click', () => el.remove());
    // Pas de disparition automatique : il part sous la modale de badge du premier XP, l'élève ne le verrait pas.
    document.body.appendChild(el);
  },

  /** Après un téléchargement de sauvegarde : confirme et retire les rappels devenus inutiles. */
  onProgressExported() {
    this.showToast('💾 <strong>Sauvegarde téléchargée</strong>&nbsp;: garde ce fichier pour retrouver ta progression.', 5000);
    ['storage-warning', 'home-backup-reminder'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    if (this.currentTab === 'stats') this.renderStatsView();
  },

  /** Médailles des rangs de chapitre (0 à 5) et des trophées de régularité (js/badges.js). */
  rankMedal(rank, cls) {
    return window.MathsBadges ? window.MathsBadges.rankMedalHtml(rank, cls) : '🏅';
  },
  streakMedal(m, cls) {
    return window.MathsBadges ? window.MathsBadges.streakMedalHtml(m.days, m.icon, cls) : m.icon;
  },

  /** Niveau d'animation d'un trophée de régularité selon sa durée. */
  streakTierClass(days) {
    return days >= 180 ? 5 : days >= 60 ? 4 : days >= 30 ? 3 : days >= 14 ? 2 : 1;
  },

  /** Vitrine des badges à niveaux (js/badges.js), par famille. */
  renderBadgeShowcaseHtml(data) {
    const B = window.MathsBadges;
    if (!B) return '';
    const lvl = this.getCurrentChapterLevel();
    const fav = data.user && data.user.favoriteBadge;
    const all = B.getShowcase(data).filter(d => d.family !== 'niveau' || d.schoolLevel === lvl);
    const esc = t => this.escapeHtml(t);
    const card = d => {
      const lv = d.level;
      const tc = B.tierClass(d, lv);
      const hidden = d.secret && !lv;
      // Badge d'une fête passée : il ne progresse plus, on affiche le niveau atteint
      const over = !!d.eventId && !!window.MathsEvents && !window.MathsEvents.isActive(d.eventId);
      const max = lv >= d.thresholds.length || over;
      const next = max ? null : d.thresholds[lv];
      const isRank = d.unit === 'rank';
      const cur = Math.min(d.value, next || d.value);
      const pct = max ? 100 : Math.max(0, Math.min(100, Math.round(100 * (isRank ? d.value : cur) / next)));
      const nextLabel = max ? '' : (d.secret ? '' : B.tierLabel(Object.assign({}, d), lv + 1));
      const goal = hidden
        ? `Indice : <em>${esc(d.riddle || '…')}</em>`
        : max ? `✓ ${esc(d.desc(d.thresholds[Math.max(0, lv - 1)]))}${over ? ` · édition ${esc(d.eventLabel || '')} terminée` : ''}` : `${nextLabel ? `<b>${nextLabel}</b> : ` : ''}${esc(d.desc(next))}`;
      const progress = (max || d.secret) ? '' : `
            <div class="badge-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${next}" aria-valuenow="${cur}" aria-label="Progression vers le niveau suivant">
              <div class="badge-progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="badge-progress-txt">${isRank ? `Chapitre le moins avancé : ${['aucun palier', 'palier 1', 'palier 2', 'palier 3', '100 %', 'Grand Maître'][Math.max(0, Math.min(5, d.value))]}` : `${cur} / ${next}`}</span>`;
      const star = lv > 0 ? `<button type="button" class="badge-fav-btn${fav === d.id ? ' is-fav' : ''}" data-click="MathsApp.setFavoriteBadge" data-args='["${d.id}"]' aria-pressed="${fav === d.id}" title="${fav === d.id ? 'Retirer de l’en-tête' : 'Afficher ce badge à côté de mon niveau'}">${fav === d.id ? '★' : '☆'}</button>` : '';
      return `
          <div class="badge-item level-badge ${lv > 0 ? 'unlocked fx-t' + tc : 'locked'}${d.secret ? ' is-secret' : ''}">
            <span class="badge-emoji fx-medal" aria-hidden="true">${hidden ? B.medalHtml('badge-coffre', '❔') : B.medalHtml(d.art, d.icon)}</span>
            <div class="badge-info">
              <div class="badge-head">
                <strong>${hidden ? '???' : esc(d.title)}</strong>
                ${lv > 0 ? `<span class="badge-tier-pill tier-pill-${tc}">${B.tierLabel(d, lv)}${!d.secret && d.thresholds.length > 1 ? ` · ${lv}/${d.thresholds.length}` : ''}</span>` : ''}
                ${star}
              </div>
              <small>${goal}</small>${progress}
            </div>
          </div>`;
    };
    const shelf = typeof this.ornamentShelfHtml === 'function' ? this.ornamentShelfHtml(data) : '';
    return B.FAMILIES.map(f => {
      const list = all.filter(d => d.family === f.id);
      if (!list.length) return f.id === 'evenements' ? shelf : '';
      const won = list.filter(d => d.level > 0);
      return this.badgeFoldHtml(f.id, f.title, `${won.length} / ${list.length}`, won.map(d => B.medalHtml(d.art, d.icon)), `<p class="badge-family-intro">${f.intro}</p>
          <div class="badges-grid">${list.map(card).join('')}</div>`) + (f.id === 'evenements' ? shelf : '');
    }).join('');
  },

  /** Famille repliée : son nom, le compte et les médailles déjà gagnées (douze au plus) restent visibles. */
  badgeFoldHtml(id, title, count, medals, body) {
    const shown = medals.slice(0, 12);
    return `
        <details class="badge-family" data-fold="${id}">
          <summary class="badge-family-title"><span class="badge-family-name">${title}</span> <span class="badge-family-count">${count}</span>${shown.length ? `<span class="badge-family-medals" aria-hidden="true">${shown.join('')}${medals.length > shown.length ? `<span>+${medals.length - shown.length}</span>` : ''}</span>` : ''}</summary>
          ${body}
        </details>`;
  },

  renderStreakBadgesHtml(data) {
    const milestones = (window.MathsStorage && typeof window.MathsStorage.getStreakMilestones === 'function')
      ? window.MathsStorage.getStreakMilestones(data)
      : [];

    const won = milestones.filter(m => m.isUnlocked);
    const cards = milestones.map(m => {
      const statusText = m.isUnlocked
        ? '<span style="color: var(--success-text); font-weight: 700;">Obtenu ✓</span>'
        : `<span style="color: var(--text-muted);">${m.current} / ${m.days} j (${m.progressPct}%)</span>`;

      return `
        <div class="badge-item streak-badge ${m.isUnlocked ? 'unlocked fx-t' + this.streakTierClass(m.days) : 'locked'}">
          <span class="badge-emoji fx-medal" aria-hidden="true">${this.streakMedal(m)}</span>
          <div class="badge-info">
            <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 0.35rem;">
              <strong>${m.title}</strong>
              <span class="streak-trophy-pill" style="font-size: 0.7rem;">${m.label}</span>
            </div>
            <small>${m.desc} • ${statusText}</small>
          </div>
        </div>
      `;
    }).join('');
    return this.badgeFoldHtml('regularite', '🔥 Trophées de régularité', `${won.length} / ${milestones.length}`, won.map(m => this.streakMedal(m)),
      `<p class="badge-family-intro">S'entraîner chaque jour entretient ta flamme et débloque des trophées : 1 semaine, 2 semaines, 1 mois, 2 mois, 6 mois et 1 an de persévérance !</p>
          <div class="badges-grid">${cards}</div>`);
  },

  renderChapterTrophiesHtml(chapters, unlockedBadges = [], chaptersData = {}) {
    const engine = window.MathsAdaptiveEngine;
    const data = { badges: unlockedBadges, chapters: chaptersData };
    const labels = { 1: 'Palier 1 validé', 2: 'Palier 2 validé', 3: 'Palier 3 validé', 4: '100 % de la notion', 5: '100 % sans erreur ni indice' };
    const ranks = chapters.map(c => this.chapterRank(c.id, data));
    const won = ranks.filter(Boolean).sort((a, b) => b - a);
    const cards = chapters.map((c, i) => {
      const p = chaptersData[c.id] || {};
      const rank = ranks[i];
      // Sans-faute en cours (chapitre commencé à 0 % et aucune erreur jusqu'ici)
      const flawlessLine = (p.flawless === true && rank < 4)
        ? `<div class="chapter-trophy-flawless" title="Aucune erreur ni indice depuis le début : continue pour décrocher le trophée Grand Maître 🌟">🌟 Sans faute en cours</div>`
        : '';
      const title = engine ? engine.getChapterRankTitle(c, rank || 1) : `Palier ${rank || 1}`;
      return `
        <button type="button" class="chapter-trophy-card ${rank ? `unlocked tier-${rank} fx-t${rank}` : 'locked'}" data-click="MathsApp.startChapterTier" data-args='${JSON.stringify([c.id, Math.min(4, rank || 1)])}'>
          <span class="chapter-trophy-header">
            <span class="chapter-trophy-title-wrap">
              <span class="chapter-trophy-code" style="color: color-mix(in srgb, ${c.color} 40%, var(--text-main)); border-color: ${c.color}40; background-color: ${c.color}15;">${c.num}</span>
              <strong class="chapter-trophy-name">${c.shortTitle || c.title}</strong>
            </span>
            <span class="chapter-trophy-mastery">${p.mastery || 0} %</span>
          </span>
          <span class="chapter-single-rank-banner">
            ${rank === 5 ? '<span class="gm-sparkles" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i></span>' : ''}
            <span class="rank-single-medal" aria-hidden="true">${this.rankMedal(rank)}</span>
            <span class="rank-single-text">
              <span class="rank-single-status">${rank ? labels[rank] : 'Objectif : Palier 1'}</span>
              <strong class="rank-single-title">${rank ? title : `Objectif : ${title}`}</strong>
            </span>
          </span>
          ${flawlessLine}
        </button>`;
    }).join('');
    return this.badgeFoldHtml('chapitres', '🎖️ Rangs par chapitre', `${won.length} / ${chapters.length}`, won.map(r => this.rankMedal(r)),
      `<p class="badge-family-intro">Valide les paliers pour faire évoluer ton titre : ${this.rankMedal(1)} <strong>Novice</strong> (palier 1) ➔ ${this.rankMedal(2)} <strong>Apprenti</strong> (palier 2) ➔ ${this.rankMedal(3)} <strong>Chevalier</strong> (palier 3) ➔ ${this.rankMedal(4)} <strong>Maître</strong> (100 %) ➔ ${this.rankMedal(5)} <strong>Grand Maître</strong> (de 0 % à 100 % sans erreur ni indice) !</p>
          <div class="chapter-trophies-grid">${cards}</div>`);
  },

  handleImportProgress() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      file.text().then(text => {
        if (!confirm('Remplacer ta progression actuelle par celle de ce fichier ?')) return;
        if (window.MathsStorage.importFromJson(text)) {
          if (!window.MathsStorage.isSavingBlocked()) {
            location.reload();
            return;
          }
          // Stockage plein ou bloqué : recharger la page ferait perdre la copie en mémoire
          this.updateHeaderProfile();
          this.renderStatsView();
          this.showToast('⚠️ <strong>Progression restaurée pour cette visite seulement</strong>&nbsp;: le stockage de ce navigateur est plein ou bloqué.', 6000);
        } else {
          this.showToast('❌ Ce fichier n\'est pas une sauvegarde valide de L\'Établi des Maths.', 4000);
        }
      }, () => this.showToast('❌ Ce fichier n\'a pas pu être lu. Enregistre-le d\'abord sur cet appareil, puis réessaie.', 6000));
    });
    input.click();
  },

  handleResetProgress() {
    if (confirm('Attention : ta progression, tes XP, tes badges et tes flashcards seront effacés de cet appareil, y compris la copie de secours. Confirmer ?')) {
      window.MathsStorage.resetAll();
      location.reload();
    }
  },
});

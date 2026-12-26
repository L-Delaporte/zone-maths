/**
 * L'Établi des Maths — Événements saisonniers : interface (accueil, ornements, décor).
 * Moteur, dates et récompenses : js/events.js (MathsEvents) et js/themeInit.js (MATHS_SEASONS).
 * Hors période, la carte de l'accueil reste masquée : le site redevient normal sans mise en ligne.
 */
Object.assign(window.MathsApp, {
  EVENT_ADVENT_XP: 10,

  /** Cycle du calendrier affiché : celui de l'élève (le supérieur voit le calendrier du lycée). */
  getEventCycle() {
    if (!this._eventCycle) {
      const c = window.MathsStorage.getCurrentCycle();
      this._eventCycle = c === 'college' ? 'college' : 'lycee';
    }
    return this._eventCycle;
  },

  renderEventCard() {
    const root = document.getElementById('home-event');
    const E = window.MathsEvents;
    if (!root) return;
    this.maybeShowSeasonAnnouncement();
    const ev = E ? E.active() : null;
    if (!ev || !ev.advent) { root.hidden = true; root.innerHTML = ''; this.renderEventBanner(null); return; }
    root.hidden = false;
    const failed = () => { root.innerHTML = `<p class="event-sub">${this.escapeHtml(ev.advent.title)} : le contenu n'a pas pu être chargé. Vérifie ta connexion, puis recharge la page.</p>`; };
    if (!E.riddle(ev.id, 'college', 1)) {
      if (this._eventLoadTried === ev.id) { failed(); return; } // contenu chargé mais vide : pas de boucle
      root.innerHTML = `<p class="event-sub">${this.escapeHtml(ev.advent.title)} : chargement…</p>`;
      E.ensureContent(ev.id).then(() => { this._eventLoadTried = ev.id; this.renderEventCard(); }).catch(failed);
      return;
    }
    const esc = s => this.escapeHtml(s);
    const data = window.MathsStorage.load();
    const prog = E.getProgress(data, ev.id);
    const cycle = this.getEventCycle();
    const today = E.adventToday(ev.id);
    if (!this._eventDay) this._eventDay = today || 0;
    const counts = E.counts(data, ev.id);
    const ended = !today && E.dayNumber(E.now()) > E.dayNumber(ev.advent.start);

    // Cases en papier cadeau ; une case résolue s'ouvre sur un dessin (animation juste après la bonne réponse)
    const doors = ev.doors || [];
    const cells = [];
    for (let d = 1; d <= ev.advent.days; d++) {
      const st = E.adventStatus(ev.id, d);
      const p = prog.advent[E.adventKey(cycle, d)] || {};
      const mark = p.solved ? '' : p.revealed ? '📖' : st === 'future' ? '🔒' : st === 'closed' ? '⌛' : '';
      const label = p.solved ? 'résolue' : p.revealed ? 'corrigé consulté' : st === 'future' ? 'pas encore ouverte' : st === 'open' ? 'ouverte' : 'fermée';
      const cls = ['advent-cell', `is-${st}`, `wrap-${(d + Math.floor(d / 4)) % 4}`];
      if (p.solved) cls.push('is-solved');
      if (p.revealed) cls.push('is-revealed');
      if (d === today) cls.push('is-today');
      if (d === this._eventDay) cls.push('is-selected');
      if (p.solved && this._adventJustSolved === `${cycle}-${d}`) cls.push('is-opening');
      const cellDate = new Date(ev.advent.start[0], ev.advent.start[1] - 1, ev.advent.start[2] + d - 1);
      const art = p.solved && doors.length ? E.artHtml(doors[(d - 1) % doors.length], '✅', 'advent-art') : '';
      cells.push(`<button type="button" class="${cls.join(' ')}" data-advent-day="${d}" aria-label="${E.dateLabel(cellDate)} : ${label}"${d === this._eventDay ? ' aria-current="true"' : ''}>${art}<span class="advent-num">${d}</span>${mark ? `<small aria-hidden="true">${mark}</small>` : ''}</button>`);
    }
    this._adventJustSolved = null;
    this.renderEventBanner(ev, today, prog, cycle);

    const tabs = ['college', 'lycee'].map(c => `<button type="button" class="event-tab" data-event-cycle="${c}" aria-pressed="${c === cycle}">${c === 'college' ? 'Collège' : 'Lycée'}</button>`).join('');
    const ornaments = E.ornaments(data).filter(o => o.eventId === ev.id);
    const worn = E.equippedOrnament(data);
    const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
    const rewards = ornaments.map(o => o.unlocked
      ? `<button type="button" class="event-reward" data-event-ornament="${esc(o.id)}" aria-pressed="${!!worn && worn.id === o.id}" title="${esc(o.how)}">${E.artHtml(o.art, `<span aria-hidden="true">${o.icon}</span>`)} ${esc(o.title)}${worn && worn.id === o.id ? ' · porté' : ' · le porter'}</button>`
      : `<span class="event-reward is-locked" title="${esc(o.how)}">${E.artHtml(o.art, '', 'is-dim') || '<span aria-hidden="true">🔒</span>'} ${esc(o.title)} : ${esc(lowerFirst(o.how))}</span>`).join('');

    const until = E.endLabel(ev);
    const firstDay = E.dateLabel(ev.advent.start);
    const lastAdvent = new Date(ev.advent.start[0], ev.advent.start[1] - 1, ev.advent.start[2] + ev.advent.days - 1);
    const sub = ended
      ? `Le calendrier est terminé : retrouve les corrigés de chaque case. Le ${esc(ev.palier.label)} reste ouvert dans chaque chapitre jusqu'au ${until}.`
      : `Une énigme par jour, du ${firstDay} au ${E.dateLabel(lastAdvent)}. Chaque case reste ouverte ${['un', 'deux', 'trois', 'quatre'][ev.advent.grace] || ev.advent.grace + 1} jours : le jour même et les ${['', 'un', 'deux', 'trois'][ev.advent.grace] || ev.advent.grace} jours suivants.`;

    root.innerHTML = `
      <div class="event-head">
        <h2 id="home-event-title"><span aria-hidden="true">${ev.icon || '🎉'}</span> ${esc(ev.advent.title)} · ${esc(ev.label)}</h2>
        <div class="event-tabs" role="group" aria-label="Choisir le calendrier">${tabs}</div>
      </div>
      <p class="event-sub">${this.frPunctuation(sub)}</p>
      <div class="advent-grid" role="group" aria-label="Cases du calendrier de l'Avent">${cells.join('')}</div>
      <div id="advent-panel">${this._eventDay ? this.renderAdventPanel(ev, cycle, this._eventDay, prog) : ''}</div>
      <div class="event-rewards" aria-label="Ornements de ${esc(ev.label)}">${rewards}</div>
      <div class="event-foot">
        <span>🏅 ${counts.adventSolved} énigme${counts.adventSolved > 1 ? 's' : ''} résolue${counts.adventSolved > 1 ? 's' : ''} · ${esc(ev.palier.icon)} ${esc(ev.palier.label)} dans chaque chapitre du collège et du lycée jusqu'au ${until}</span>
        <button type="button" class="event-link" data-event-action="decor" aria-pressed="${E.isDecorOn()}">${E.isDecorOn() ? 'Désactiver' : 'Activer'} le ${esc(ev.decorName || 'décor de fête')}</button>
      </div>`;

    root.querySelectorAll('[data-advent-day]').forEach(btn => btn.addEventListener('click', () => this.openAdventDay(+btn.getAttribute('data-advent-day'))));
    root.querySelectorAll('[data-event-cycle]').forEach(btn => btn.addEventListener('click', () => {
      this._eventCycle = btn.getAttribute('data-event-cycle');
      this.renderEventCard();
      const again = root.querySelector(`[data-event-cycle="${this._eventCycle}"]`);
      if (again) again.focus();
    }));
    root.querySelectorAll('[data-event-ornament]').forEach(btn => btn.addEventListener('click', () => this.toggleOrnament(btn.getAttribute('data-event-ornament'))));
    const decor = root.querySelector('[data-event-action="decor"]');
    if (decor) decor.addEventListener('click', () => {
      E.setDecor(!E.isDecorOn());
      this.renderEventCard();
      const again = root.querySelector('[data-event-action="decor"]');
      if (again) again.focus();
    });
    const form = root.querySelector('.advent-form');
    if (form) form.addEventListener('submit', e => { e.preventDefault(); this.submitAdvent(); });
    const reveal = root.querySelector('[data-advent-action="reveal"]');
    if (reveal) reveal.addEventListener('click', () => this.revealAdvent());
    this.syncHomeRows();
    if (window.MathsRenderer) window.MathsRenderer.renderElement(root);
  },

  /**
   * Bannière de fête en haut de l'accueil (décor activé seulement) : paysage d'hiver, compte à rebours,
   * accès direct à la case du jour. Le paysage est un dessin (aria-hidden) : le texte reste sur fond uni.
   */
  renderEventBanner(ev, today, prog, cycle) {
    const el = document.getElementById('home-event-banner');
    const E = window.MathsEvents;
    if (!el) return;
    if (!ev || !ev.banner || !E || !E.isDecorOn()) { el.hidden = true; el.innerHTML = ''; return; }
    const esc = s => this.escapeHtml(s);
    const p = today ? (prog.advent[E.adventKey(cycle, today)] || {}) : {};
    let sub;
    let action = '';
    if (today && !p.solved && !p.revealed) {
      sub = `La case du ${E.dateLabel(new Date(ev.advent.start[0], ev.advent.start[1] - 1, ev.advent.start[2] + today - 1))} t'attend dans le calendrier de l'Avent.`;
      action = `<button type="button" class="season-banner-btn" data-event-action="today">🎁 Ouvrir la case du jour</button>`;
    } else if (today) {
      sub = 'Case du jour résolue : bravo ! Rendez-vous demain pour la suivante.';
    } else {
      const ph = ev.banner.phases && ev.banner.phases[E.phase()];
      sub = ph && ph.sub
        ? ph.sub(E.feveFound(), E.now())
        : `Le ${ev.palier.label} t'attend dans chaque chapitre du collège et du lycée, jusqu'au ${E.endLabel(ev)}.`;
    }
    el.hidden = false;
    el.classList.toggle('has-action', !!action); // sur téléphone, la ligne « Aujourd'hui » remplace le bouton
    el.innerHTML = `
      <div class="season-banner-text">
        <p class="season-banner-kicker">${esc(ev.banner.kicker)}</p>
        <p class="season-banner-title">${this.frPunctuation(esc(E.bannerTitle(ev)))}</p>
        <p class="season-banner-sub">${this.frPunctuation(esc(sub))}</p>
        ${action}
      </div>
      ${this.seasonSceneSvg()}`;
    if (E.phase() === 'nouvel-an') this.startBannerFireworks(el);
    const btn = el.querySelector('[data-event-action="today"]');
    if (btn) btn.addEventListener('click', () => {
      const card = document.getElementById('home-event');
      this.openHomePanel('event');
      if (card && card.scrollIntoView) card.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      this.openAdventDay(today);
    });
  },

  /**
   * Nouvel An : petits feux d'artifice dans la bannière de l'accueil, une douzaine de gerbes puis arrêt.
   * Rien si l'élève demande moins d'animations ou l'affichage simplifié. Le dessin est décoratif (aria-hidden).
   */
  startBannerFireworks(banner) {
    if (this._fireworksRaf) cancelAnimationFrame(this._fireworksRaf);
    this._fireworksRaf = 0;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || document.documentElement.hasAttribute('data-simple')) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'season-fireworks';
    canvas.setAttribute('aria-hidden', 'true');
    banner.appendChild(canvas);
    const w = canvas.width = banner.clientWidth || 600;
    const h = canvas.height = banner.clientHeight || 160;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const colors = ['#fde047', '#fbbf24', '#f472b6', '#60a5fa', '#ffffff'];
    let sparks = [];
    let frame = 0;
    let bursts = 0;
    const tick = () => {
      if (!canvas.isConnected) { this._fireworksRaf = 0; return; }
      frame++;
      if (bursts < 12 && frame % 50 === 1) {
        bursts++;
        const x = w * (0.45 + Math.random() * 0.5);
        const y = h * (0.15 + Math.random() * 0.35);
        const c = colors[bursts % colors.length];
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * Math.PI * 2;
          const v = 1.1 + Math.random() * 0.6;
          sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 55, c });
        }
      }
      ctx.clearRect(0, 0, w, h);
      sparks = sparks.filter(s => s.life-- > 0);
      sparks.forEach(s => {
        s.x += s.vx; s.y += s.vy; s.vy += 0.025;
        ctx.globalAlpha = s.life / 55;
        ctx.fillStyle = s.c;
        ctx.fillRect(s.x, s.y, 2, 2);
      });
      ctx.globalAlpha = 1;
      if (bursts >= 12 && !sparks.length) { canvas.remove(); this._fireworksRaf = 0; return; }
      this._fireworksRaf = requestAnimationFrame(tick);
    };
    this._fireworksRaf = requestAnimationFrame(tick);
  },

  /**
   * Épiphanie : une fève cachée dans l'en-tête d'un chapitre du niveau affiché (le même à chaque visite).
   * Appelée à chaque changement de chapitre ; un clic sur la fève donne le badge « Fève de l'Épiphanie ».
   */
  placeFeve(chapter) {
    const E = window.MathsEvents;
    const old = document.getElementById('season-feve');
    if (old) old.remove();
    if (!E || !chapter || typeof E.feveActive !== 'function' || !E.feveActive() || E.feveFound()) return;
    // Tous les chapitres du niveau (sans les filtres de domaine ni la recherche) : la fève ne change pas de place
    const level = this.currentLevel;
    const ids = (window.MATHS_CHAPTERS || []).filter(c => this.chapterInLevel(c, level)).map(c => c.id);
    if (E.feveChapter(ids, level) !== chapter.id) return;
    // Téléphone et tablette : l'en-tête du chapitre est la barre de sélection, la bannière est masquée (css/style.css)
    const small = window.matchMedia('(max-width: 1024px)');
    if (!this._feveBound) {
      this._feveBound = true;
      small.addEventListener('change', () => this.placeFeve((window.MATHS_CHAPTERS || []).find(c => c.id === this.currentChapterId)));
    }
    const hero = small.matches ? document.getElementById('mobile-chapter-trigger-bar') : document.querySelector('.main-workspace > .chapter-hero-banner');
    if (!hero) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'season-feve';
    btn.className = 'season-feve';
    btn.setAttribute('aria-label', 'Une fève est cachée ici : clique pour la ramasser');
    btn.innerHTML = E.artHtml('noel-feve', '🫘');
    btn.addEventListener('click', () => {
      if (!E.findFeve()) return;
      btn.remove();
      if (window.MathsConfetti) window.MathsConfetti.launch(1600);
      this.showToast('👑 <strong>Bravo, tu as trouvé la fève !</strong> Badge « Fève de l\'Épiphanie 2027 » gagné.', 5000);
      if (window.MathsBadges) window.MathsBadges.check();
      if (typeof this.renderEventCard === 'function') this.renderEventCard();
    });
    hero.appendChild(btn);
  },

  /**
   * Fenêtre de présentation de la fête, sur l'accueil : « avant » (annonce, compte à rebours) puis « pendant ».
   * Une fois par appareil et par phase, jamais deux fois dans la même session, jamais par-dessus une autre fenêtre.
   */
  maybeShowSeasonAnnouncement() {
    const E = window.MathsEvents;
    if (this._announceChecked || !E || typeof E.announcement !== 'function') return;
    this._announceChecked = true;
    const a = E.announcement();
    if (!a || E.announcementSeen(a)) return;
    setTimeout(() => {
      const home = document.getElementById('home-view');
      const busy = document.querySelector('.season-announce-backdrop')
        || [...document.querySelectorAll('.modal-overlay')].some(m => m.style.display && m.style.display !== 'none');
      if (!home || home.offsetParent === null || busy) return;
      this.showSeasonAnnouncement(a);
    }, 900);
  },

  showSeasonAnnouncement(a) {
    const E = window.MathsEvents;
    const c = a.event.announce[a.phase];
    if (!c) return;
    const esc = s => this.escapeHtml(s);
    E.markAnnouncementSeen(a);
    const opener = document.activeElement;
    const kicker = a.phase === 'before'
      ? (a.daysLeft === 1 ? 'C\'est demain !' : `Rendez-vous dans ${a.daysLeft} jours`)
      : esc(a.event.label);
    const back = document.createElement('div');
    back.className = 'season-announce-backdrop';
    back.innerHTML = `
      <div class="season-announce" role="dialog" aria-modal="true" aria-labelledby="season-announce-title" aria-describedby="season-announce-intro">
        <div class="season-announce-head">
          <div class="season-announce-arts" aria-hidden="true">${['noel-sapin', 'noel-cadeau', 'noel-etoile', 'noel-cadeau', 'noel-sapin'].map(k => E.artHtml(k, '')).join('')}</div>
          <p class="season-announce-kicker">${this.frPunctuation(kicker)}</p>
          <h2 class="season-announce-title" id="season-announce-title">${this.frPunctuation(esc(c.title))}</h2>
          <button type="button" class="season-announce-close" data-announce="close" aria-label="Fermer la présentation">✕</button>
        </div>
        <div class="season-announce-body">
          <p id="season-announce-intro">${this.frPunctuation(esc(c.intro))}</p>
          <ul class="season-announce-list">${c.items.map(it => `<li>${E.artHtml(it.art, '🎄')}<span>${this.frPunctuation(esc(it.text))}</span></li>`).join('')}</ul>
          ${this.seasonThemeTipHtml(c)}
          <div class="season-announce-actions">
            ${c.later ? `<button type="button" class="btn-secondary" data-announce="close">${esc(c.later)}</button>` : ''}
            <button type="button" class="btn-primary" data-announce="ok">${this.frPunctuation(esc(c.ok))}</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(back);
    const dialog = back.querySelector('.season-announce');
    const close = (goCalendar) => {
      document.removeEventListener('keydown', onKey, true);
      back.remove();
      if (goCalendar && a.phase === 'during') {
        const card = document.getElementById('home-event');
        const today = E.adventToday(a.event.id);
        this.openHomePanel('event');
        if (card && card.scrollIntoView) card.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        if (today) this.openAdventDay(today);
        return;
      }
      if (opener && typeof opener.focus === 'function' && document.contains(opener)) opener.focus();
    };
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); close(false); return; }
      if (e.key !== 'Tab') return;
      const f = [...dialog.querySelectorAll('button')];
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    back.addEventListener('click', e => { if (e.target === back) close(false); });
    back.querySelectorAll('[data-announce="close"]').forEach(b => b.addEventListener('click', () => close(false)));
    back.querySelector('[data-announce="ok"]').addEventListener('click', () => close(true));
    const dark = back.querySelector('[data-announce="dark"]');
    if (dark) dark.addEventListener('click', () => {
      if (document.documentElement.getAttribute('data-theme') !== 'dark' && typeof this.toggleTheme === 'function') this.toggleTheme();
      const tip = back.querySelector('.season-announce-tip');
      if (tip) tip.outerHTML = this.seasonThemeTipHtml(c);
      const primary = back.querySelector('[data-announce="ok"]');
      if (primary) primary.focus();
    });
    const primary = back.querySelector('[data-announce="ok"]');
    if (primary) primary.focus();
  },

  /** Conseil du mode sombre dans la présentation (texte fixe, ou bouton pour basculer si l'élève est en clair). */
  seasonThemeTipHtml(c) {
    const esc = s => this.escapeHtml(s);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    let text = c.tip;
    let button = '';
    if (c.tipLight) {
      text = isDark ? c.tipDark : c.tipLight;
      if (!isDark && c.tipButton) button = `<button type="button" class="btn-secondary season-announce-tip-btn" data-announce="dark">🌙 ${esc(c.tipButton)}</button>`;
    }
    if (!text) return '';
    return `<div class="season-announce-tip" role="status"><span aria-hidden="true">🌙</span><p>${this.frPunctuation(esc(text))}</p>${button}</div>`;
  },

  /** Paysage d'hiver de la bannière : collines enneigées et sapins (dessin décoratif). */
  seasonSceneSvg() {
    // Collines étirées à la largeur ; sapins dessinés à part, à taille fixe, pour ne jamais être coupés
    const tree = (x, s) => `<g transform="translate(${x} ${(70 - 52 * s).toFixed(1)}) scale(${s})"><path d="M20 0 34 18h-7l11 14h-8l12 14H2l12-14H6l11-14h-7z" fill="#14532d"/><path d="M20 0 26 8h-4l3 4h-9l3-4h-4z" fill="#f8fafc" opacity=".85"/><path d="M8 32h24M5 46h30" stroke="#f8fafc" stroke-width="2" opacity=".55"/><rect x="17" y="46" width="6" height="6" fill="#5b3a1e"/></g>`;
    const group = (cls, list) => `<svg class="season-banner-trees ${cls}" viewBox="0 0 130 72" aria-hidden="true" focusable="false">${list.map(t => tree(t[0], t[1])).join('')}</svg>`;
    return `<svg class="season-banner-scene" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 30C90 8 170 14 260 26s200 4 340-16v50H0z" fill="#dbe7f5"/>
      <path d="M0 42c120-14 220-10 330 0s180 4 270-6v24H0z" fill="#f8fafc"/>
    </svg>
    ${group('is-left', [[4, 0.8], [44, 0.55]])}
    ${group('is-right', [[8, 0.75], [44, 1.05], [90, 0.7]])}`;
  },

  /** Contenu de la case choisie : énigme, saisie si la case est ouverte, corrigé une fois la case terminée ou fermée. */
  renderAdventPanel(ev, cycle, day, prog) {
    const E = window.MathsEvents;
    const r = E.riddle(ev.id, cycle, day);
    if (!r) return '';
    const esc = s => this.escapeHtml(s);
    const st = E.adventStatus(ev.id, day);
    const p = prog.advent[E.adventKey(cycle, day)] || {};
    const tries = p.tries || 0;
    const done = p.solved || p.revealed;
    const showSolution = done || st === 'closed';
    let feedback = '';
    let fbClass = '';
    if (p.solved) { feedback = `✅ Énigme résolue${tries > 1 ? ` en ${tries} essais` : ' du premier coup'} !`; fbClass = 'ok'; }
    else if (p.revealed) feedback = '📖 Corrigé consulté.';
    else if (st === 'closed') feedback = '⌛ Cette case est fermée : voici son corrigé.';
    else if (tries) { feedback = `❌ Ce n'est pas la bonne réponse (${tries} essai${tries > 1 ? 's' : ''}). Réessaie !`; fbClass = 'ko'; }
    const boxDate = new Date(ev.advent.start[0], ev.advent.start[1] - 1, ev.advent.start[2] + day - 1);
    const lastDay = new Date(boxDate.getFullYear(), boxDate.getMonth(), boxDate.getDate() + ev.advent.grace);
    const until = st === 'open' && !done ? ` · ouverte jusqu'au ${E.dateLabel(lastDay)} inclus` : '';
    return `
      <div class="advent-panel">
        <h3 id="advent-panel-title" tabindex="-1">${E.dateLabel(boxDate)} · ${this.frPunctuation(esc(r.title))}</h3>
        <p class="advent-meta">${esc(r.level)} · ${esc(r.theme)}${until}</p>
        ${this.formatDefiText(r.statement)}
        ${st === 'open' && !done ? `
        <form class="advent-form" novalidate>
          <label for="advent-input">Ta réponse${r.format === 'fraction' ? ' (fraction irréductible, par exemple 3/4)' : ''}</label>
          <input id="advent-input" class="math-text-input" type="text" autocomplete="off" spellcheck="false" aria-describedby="advent-feedback" />
          ${r.unit ? `<span>${esc(r.unit)}</span>` : ''}
          <button type="submit" class="btn-primary">Valider</button>
          ${tries ? '<button type="button" class="btn-secondary" data-advent-action="reveal">📖 Voir le corrigé</button>' : ''}
        </form>
        <details class="home-defi-hint"><summary>💡 Besoin d'un indice&#8239;?</summary><div>${this.formatDefiText(r.hint)}</div></details>` : ''}
        <p id="advent-feedback" class="advent-feedback ${fbClass}" role="status" aria-live="polite">${feedback}</p>
        ${showSolution ? `
        <div class="home-defi-solution" id="advent-solution" tabindex="-1">
          <p class="home-defi-solution-title">Corrigé — réponse&nbsp;: <strong>${esc(r.answer)}${r.unit ? ' ' + esc(r.unit) : ''}</strong></p>
          ${this.formatDefiText(r.solution)}
        </div>` : ''}
      </div>`;
  },

  openAdventDay(day) {
    const E = window.MathsEvents;
    const ev = E && E.active();
    if (!ev) return;
    if (E.adventStatus(ev.id, day) === 'future') {
      const d = E.dateLabel(new Date(ev.advent.start[0], ev.advent.start[1] - 1, ev.advent.start[2] + day - 1));
      this.showToast(`🔒 <strong>Patience !</strong> Cette case s'ouvrira le ${d}.`, 3000);
      return;
    }
    this._eventDay = day;
    this.renderEventCard();
    const title = document.getElementById('advent-panel-title');
    if (title) title.focus();
  },

  submitAdvent() {
    const E = window.MathsEvents;
    const U = window.MATHS_DEFIS_UTILS;
    const ev = E && E.active();
    const input = document.getElementById('advent-input');
    const fb = document.getElementById('advent-feedback');
    if (!ev || !input || !U) return;
    const raw = input.value;
    if (!raw.trim() || !Number.isFinite(U.parseAnswer(raw))) {
      if (fb) { fb.className = 'advent-feedback ko'; fb.textContent = raw.trim() ? 'Réponse attendue : un nombre (virgule décimale ou fraction a/b acceptées).' : 'Écris ta réponse avant de valider.'; }
      input.focus();
      return;
    }
    const before = E.ornaments(window.MathsStorage.load()).filter(o => o.unlocked).map(o => o.id);
    const cycle = this.getEventCycle();
    const res = E.answerAdvent(ev.id, cycle, this._eventDay, raw);
    if (res.status !== 'open') {
      this.showToast('⌛ Cette case n\'est plus ouverte.', 3000);
    } else if (res.correct && res.entry && res.entry.solved) {
      this._adventJustSolved = `${cycle}-${this._eventDay}`;
      if (window.MathsAudio) window.MathsAudio.playCorrect();
      if (window.MathsConfetti) window.MathsConfetti.launch(1800);
      window.MathsStorage.addXp(this.EVENT_ADVENT_XP);
      this.showToast(`🎁 <strong>Énigme résolue !</strong> +${this.EVENT_ADVENT_XP} XP`);
      this.announceNewOrnaments(before);
      if (window.MathsBadges) window.MathsBadges.check();
      if (typeof this.updateHeaderProfile === 'function') this.updateHeaderProfile();
    } else if (window.MathsAudio) {
      window.MathsAudio.playIncorrect();
    }
    this.renderEventCard();
    const target = res.correct ? document.getElementById('advent-solution') : document.getElementById('advent-input');
    if (target) target.focus();
  },

  revealAdvent() {
    const E = window.MathsEvents;
    const ev = E && E.active();
    if (!ev) return;
    E.revealAdvent(ev.id, this.getEventCycle(), this._eventDay);
    this.renderEventCard();
    const sol = document.getElementById('advent-solution');
    if (sol) sol.focus();
  },

  /**
   * Signale les ornements gagnés depuis « before » (liste d'identifiants) : un cadeau s'ouvre sur le premier,
   * les suivants (rare) sont annoncés par un message. Les badges gagnés au même moment passent en messages.
   */
  announceNewOrnaments(before) {
    const E = window.MathsEvents;
    if (!E) return;
    const fresh = E.ornaments(window.MathsStorage.load()).filter(o => o.unlocked && !before.includes(o.id));
    if (!fresh.length) return;
    const [first, ...rest] = fresh;
    if (typeof this.showUnlockPopup === 'function' && document.getElementById('reward-unlock-modal')) {
      this._giftPopupAt = Date.now();
      this.showUnlockPopup({
        icon: first.icon,
        gift: true,
        iconHtml: `<span class="gift-reveal"><svg class="gift-box" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <rect x="5" y="14" width="22" height="15" rx="1.5" fill="#c62828"/><rect x="14" y="14" width="4" height="15" fill="#fbc02d"/>
          <g class="gift-lid"><rect x="3" y="9" width="26" height="6" rx="1.5" fill="#e53935"/><rect x="14" y="9" width="4" height="6" fill="#fbc02d"/>
          <path d="M16 9c-4-6-10-4-7-1 1.5 1.4 4.5 1 7 1 2.5 0 5.5.4 7-1 3-3-3-5-7 1z" fill="#fbc02d"/></g></svg>${E.artHtml(first.art, `<span>${first.icon}</span>`, 'gift-prize')}</span>`,
        category: '🎁 NOUVEL ORNEMENT !',
        title: first.title,
        chapterTitle: first.eventLabel,
        description: 'Porte-le depuis l\'accueil ou le <strong>Bilan</strong> : il s\'affiche devant ton niveau, dans l\'en-tête. Il reste à toi après les fêtes.',
        perks: [`🎀 ${this.escapeHtml(first.title)}`],
        actionLabel: 'Continuer'
      });
    } else {
      rest.unshift(first);
    }
    rest.forEach(o => this.showToast(`${o.icon} <strong>Nouvel ornement : ${this.escapeHtml(o.title)}</strong><br>Porte-le depuis l'accueil ou le Bilan : il s'affiche devant ton niveau.`, 6000));
  },

  /** Porter (ou retirer) un ornement gagné : affiché devant le niveau, dans l'en-tête. */
  toggleOrnament(id) {
    const E = window.MathsEvents;
    if (!E) return;
    const worn = E.equippedOrnament(window.MathsStorage.load());
    E.setOrnament(worn && worn.id === id ? null : id);
    if (typeof this.updateHeaderProfile === 'function') this.updateHeaderProfile();
    if (document.getElementById('home-event') && !document.getElementById('home-event').hidden) this.renderEventCard();
    const shelf = document.getElementById('ornament-shelf');
    if (shelf) shelf.outerHTML = this.ornamentShelfHtml(window.MathsStorage.load());
  },

  /** Étagère des ornements gagnés, dans le Bilan (toute l'année, une fois la fête passée). */
  ornamentShelfHtml(data) {
    const E = window.MathsEvents;
    const won = E ? E.ornaments(data).filter(o => o.unlocked) : [];
    if (!won.length) return '';
    const worn = E.equippedOrnament(data);
    const esc = s => this.escapeHtml(s);
    return `
      <div class="badge-family" id="ornament-shelf">
        <h4 class="badge-family-title">🎀 Mes ornements <span class="badge-family-count">${won.length}</span></h4>
        <p class="badge-family-intro">Gagnés pendant les fêtes, ils restent à toi : l'ornement porté s'affiche devant ton niveau, dans l'en-tête.</p>
        <div class="event-rewards">${won.map(o => `<button type="button" class="event-reward" data-click="MathsApp.toggleOrnament" data-args='["${esc(o.id)}"]' aria-pressed="${!!worn && worn.id === o.id}" title="${esc(o.eventLabel)}">${E.artHtml(o.art, `<span aria-hidden="true">${o.icon}</span>`)} ${esc(o.title)}${worn && worn.id === o.id ? ' · porté' : ' · le porter'}</button>`).join('')}</div>
      </div>`;
  }
});

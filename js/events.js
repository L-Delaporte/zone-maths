/**
 * L'Établi des Maths — Événements saisonniers (Noël, Pâques…).
 *
 * Les DATES de chaque événement sont dans js/themeInit.js (window.MATHS_SEASONS, source unique, lue avant
 * l'affichage de chaque page). Ce fichier décrit le reste : calendrier de l'Avent, palier spécial,
 * badges et ornements de chaque édition.
 *
 * Retour à la normale : rien à mettre en ligne. Hors période, le décor, le palier et le calendrier
 * disparaissent d'eux-mêmes (date de l'appareil) ; les badges et ornements gagnés restent acquis
 * (data.badgeLevels ne baisse jamais, data.events garde les compteurs de chaque édition).
 *
 * Ajouter une édition (ex. Pâques 2027) :
 *   1. une ligne dans MATHS_SEASONS (js/themeInit.js) ;
 *   2. une entrée dans EVENTS ci-dessous (identifiants définitifs : « paques-2027 ») ;
 *   3. son contenu (énigmes) dans js/data/events_<id>.js, déclaré dans index.html ;
 *   4. le décor CSS sous [data-season="<kind>"] (css/style.css).
 *
 * Progression (data.events[id], voir MathsStorage.normalize) :
 *   { advent: { 'college-05': { tries, solved, revealed, solvedAt } },
 *     palier: { answered, correct, chapters: { <chapterId>: bonnes réponses } },
 *     flags:  { reveillon: 1 } }
 */
(function () {
  const pad = n => String(n).padStart(2, '0');

  /**
   * Dessins des fêtes (SVG 32 × 32, couleurs fixes) : badges, ornements, cases ouvertes du calendrier.
   * Mêmes dessins sur tous les appareils, contrairement aux émojis (gardés en secours : champ « icon »).
   * Chargés toute l'année : les récompenses restent visibles dans le Bilan après la fête.
   */
  /** Dessins illustrés (WebP détouré, 192 px) : clés utilisables comme celles de ART. */
  const ART_IMG = {
    'medaille-avent': 'assets/saisons/medaille-avent.webp',
    'medaille-lutin': 'assets/saisons/medaille-lutin.webp',
    'medaille-traineau': 'assets/saisons/medaille-traineau.webp',
    'medaille-reveillon': 'assets/saisons/medaille-reveillon.webp',
    'medaille-galette': 'assets/saisons/medaille-galette.webp',
    'medaille-feve': 'assets/saisons/medaille-feve.webp',
    'noel-bonnet': 'assets/saisons/noel-bonnet.webp',
    'noel-sapin': 'assets/saisons/noel-sapin.webp',
    'noel-etoile': 'assets/saisons/noel-etoile.webp',
    'noel-boule': 'assets/saisons/noel-boule.webp',
    'noel-sucre': 'assets/saisons/noel-sucre.webp',
    'noel-cadeau': 'assets/saisons/noel-cadeau.webp',
    'noel-flocon': 'assets/saisons/noel-flocon.webp',
    'noel-cloche': 'assets/saisons/noel-cloche.webp',
    'noel-bonhomme': 'assets/saisons/noel-bonhomme.webp',
    'noel-feve': 'assets/saisons/noel-feve.webp'
  };

  const ART = {
    sapin: '<path d="M16 2.5 23 12h-4l6 8h-5l7 7.5H5l7-7.5H7l6-8H9z" fill="#1b7a43"/><rect x="14" y="27" width="4" height="4" fill="#8d5a2b"/><circle cx="13" cy="17.5" r="1.5" fill="#e53935"/><circle cx="19" cy="23" r="1.5" fill="#fbc02d"/><circle cx="17.5" cy="13" r="1.2" fill="#60a5fa"/>',
    etoile: '<path d="M16 3l3.2 8.5 9.2.5-7.2 5.7 2.4 8.8L16 21.5l-7.6 5 2.4-8.8L3.6 12l9.2-.5z" fill="#fbc02d" stroke="#b7791f" stroke-width="1" stroke-linejoin="round"/><path d="M13.5 11.5 16 6l1.2 3.4" stroke="#fff7d6" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    boule: '<rect x="13" y="3" width="6" height="5" rx="1" fill="#94a3b8"/><circle cx="16" cy="19" r="11" fill="#c62828"/><path d="M5.5 17.5Q16 23 26.5 17.5" stroke="#fbc02d" stroke-width="2" fill="none"/><circle cx="11.5" cy="14" r="2.6" fill="#fff" opacity=".55"/>',
    sucre: '<path d="M20.5 29V11a5 5 0 0 0-10 0" stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20.5 28V11a5 5 0 0 0-10 0" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="2.6 3.4"/>',
    cadeau: '<rect x="5" y="13" width="22" height="16" rx="1.5" fill="#1b7a43"/><rect x="3" y="9" width="26" height="6" rx="1.5" fill="#22924f"/><rect x="14" y="9" width="4" height="20" fill="#fbc02d"/><path d="M16 9c-4-6-10-4-7-1 1.5 1.4 4.5 1 7 1 2.5 0 5.5.4 7-1 3-3-3-5-7 1z" fill="#fbc02d"/>',
    flocon: '<g stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M16 3v26M4.7 9.5l22.6 13M4.7 22.5l22.6-13"/><path d="M12.5 5.5 16 8.5l3.5-3M12.5 26.5 16 23.5l3.5 3M5.5 14l4.2.8-1.4 4M26.5 14l-4.2.8 1.4 4"/></g>',
    cloche: '<path d="M16 4v3" stroke="#c62828" stroke-width="2"/><path d="M8.5 23C9 12 11 7 16 7s7 5 7.5 16z" fill="#fbc02d"/><rect x="6.5" y="22" width="19" height="3" rx="1.5" fill="#d49b00"/><circle cx="16" cy="27" r="2.5" fill="#b7791f"/>',
    bonhomme: '<circle cx="16" cy="22" r="8" fill="#fff" stroke="#94a3b8"/><circle cx="16" cy="10" r="5.5" fill="#fff" stroke="#94a3b8"/><circle cx="14" cy="9" r="1" fill="#334155"/><circle cx="18" cy="9" r="1" fill="#334155"/><path d="M16 10.4l3.2 1-3.2.7z" fill="#f97316"/><path d="M11 14.8h10" stroke="#c62828" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="20" r="1" fill="#334155"/><circle cx="16" cy="24" r="1" fill="#334155"/>',
    bonnet: '<path d="M5 24C6 13 11 6 18 5c6-1 10 4 10 10h-3.5c-.5-3-2.5-4-4-3 1 4 2 8 2.5 12z" fill="#d32f2f"/><rect x="3" y="22" width="22" height="7" rx="3.5" fill="#fff" stroke="#cbd5e1"/><circle cx="26.5" cy="16" r="3.5" fill="#fff" stroke="#cbd5e1"/>',
    avent: '<rect x="4" y="6" width="24" height="23" rx="3" fill="#fff" stroke="#c62828" stroke-width="1.6"/><path d="M4 9a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v3H4z" fill="#c62828"/><rect x="9" y="3" width="2.4" height="6" rx="1.2" fill="#64748b"/><rect x="20.6" y="3" width="2.4" height="6" rx="1.2" fill="#64748b"/><g fill="#cbd5e1"><rect x="6.5" y="15" width="3" height="3" rx=".8"/><rect x="6.5" y="21" width="3" height="3" rx=".8"/><rect x="22.5" y="15" width="3" height="3" rx=".8"/><rect x="22.5" y="21" width="3" height="3" rx=".8"/></g><rect x="11.5" y="14.5" width="9" height="11" rx="1.2" fill="#1b7a43"/><rect x="15" y="14.5" width="2" height="11" fill="#fbc02d"/><rect x="11.5" y="19" width="9" height="2" fill="#fbc02d"/>',
    lutin: '<path d="M6 25c3-9 9-17 20-21-4 7-5 14-4 21z" fill="#2e7d32"/><path d="M13 13l3 4M18 9l2 4" stroke="#43a047" stroke-width="1.4" stroke-linecap="round"/><rect x="4" y="23" width="20" height="6" rx="3" fill="#c62828"/><circle cx="26.5" cy="4.5" r="2.8" fill="#fbc02d"/>',
    traineau: '<path d="M3 25.5h21a5 5 0 0 0 5-5" stroke="#8d5a2b" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M10 22v3.5M21 22v3.5" stroke="#8d5a2b" stroke-width="2"/><path d="M6 11h12c1 6 4 7 9 7l-2 4H9c-2 0-3-2-3-4z" fill="#c62828"/><path d="M6 15h13" stroke="#fbc02d" stroke-width="1.4"/><rect x="8" y="5" width="7" height="6" fill="#1b7a43"/><rect x="11" y="5" width="1.4" height="6" fill="#fbc02d"/><rect x="15" y="7" width="5" height="4" fill="#fbc02d"/>',
    reveillon: '<circle cx="16" cy="16" r="14" fill="#1e3a8a"/><circle cx="18" cy="14" r="7" fill="#fde68a"/><circle cx="21.5" cy="11.5" r="6" fill="#1e3a8a"/><g fill="#fff"><circle cx="9" cy="10" r="1.1"/><circle cx="10.5" cy="22" r="1.3"/><circle cx="22" cy="23" r="1"/><circle cx="25.5" cy="18" r=".8"/><circle cx="14" cy="6" r=".8"/></g>',
    couronne: '<path d="M4 12l6 5 6-10 6 10 6-5-2.5 14h-19z" fill="#fbc02d" stroke="#b7791f" stroke-width="1.2" stroke-linejoin="round"/><rect x="6" y="24" width="20" height="4" rx="1" fill="#d49b00"/><circle cx="16" cy="18" r="2" fill="#c62828"/><circle cx="10.5" cy="20" r="1.4" fill="#1e88e5"/><circle cx="21.5" cy="20" r="1.4" fill="#43a047"/>',
    feve: '<ellipse cx="16" cy="17" rx="11" ry="8.5" fill="#f5e6c8" stroke="#b08a4a" stroke-width="1.4"/><path d="M10 15q6-5 12 0" stroke="#b08a4a" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M12.5 20l3.5-3 3.5 3" fill="#fbc02d" stroke="#b7791f" stroke-width=".9" stroke-linejoin="round"/>'
  };

  const EVENTS = {
    'noel-2026': {
      icon: '🎄',
      decorName: 'décor de Noël',
      cycles: ['college', 'lycee'],
      advent: { start: [2026, 12, 1], days: 24, grace: 2, title: 'Calendrier de l\'Avent des maths' },
      palier: { label: 'Palier Noël', short: 'Noël', icon: '🎄', xp: 20 },
      // Bannière de l'accueil : compte à rebours jusqu'au jour J, puis message de fin de fête
      banner: {
        kicker: 'Noël 2026 sur l\'Établi des Maths',
        until: [2026, 12, 25],
        before: n => n === 1 ? 'Demain, c\'est Noël !' : `Plus que ${n} jours avant Noël`,
        on: 'Joyeux Noël !',
        after: d => d.getFullYear() >= 2027 ? 'Bonne année 2027 !' : 'Joyeuses fêtes !',
        // Moments de la fête (MATHS_SEASONS.phases) : titre et sous-titre propres, après Noël
        phases: {
          'nouvel-an': {
            title: d => d.getMonth() === 11 ? 'Bonne fin d\'année 2026 !' : 'Bonne année 2027 !',
            sub: (found, d) => d.getMonth() === 11
              ? 'Termine l\'année en beauté : le Palier Noël reste ouvert jusqu\'au 7 janvier.'
              : 'Le Palier Noël reste ouvert jusqu\'au 7 janvier : une belle façon de commencer l\'année.'
          },
          epiphanie: {
            title: () => 'Bonne Épiphanie !',
            sub: found => found
              ? 'Tu as trouvé la fève : bravo ! Le badge « Fève de l\'Épiphanie 2027 » est dans ton Bilan.'
              : 'Une fève est cachée dans l\'en-tête d\'un des chapitres de ton niveau, jusqu\'au 7 janvier. Sauras-tu la trouver ?'
          }
        }
      },
      // Fève de l'Épiphanie : cachée dans un chapitre du niveau de l'élève, phase « epiphanie » seulement
      feve: { phase: 'epiphanie', salt: 'epiphanie-2027' },
      // Fenêtres de présentation (une fois par appareil et par phase) : « avant » dès from, « pendant » dès le début
      announce: {
        from: [2026, 11, 16],
        before: {
          title: 'Noël arrive sur l\'Établi des Maths !',
          intro: 'Du 1er décembre au 7 janvier, le site se met à l\'heure des fêtes :',
          items: [
            { art: 'medaille-avent', text: 'Deux calendriers de l\'Avent, collège et lycée : une énigme de maths par jour, du 1er au 24 décembre.' },
            { art: 'noel-sapin', text: 'Un Palier Noël dans chaque chapitre, ouvert à tous quel que soit ton avancement.' },
            { art: 'noel-bonnet', text: 'Des badges et des ornements « Noël 2026 », à gagner seulement pendant les fêtes et à garder ensuite.' }
          ],
          ok: 'J\'ai hâte !',
          tip: 'Conseil : pendant les fêtes, le site passe en mode sombre si tu n\'as pas choisi de thème. Le décor de Noël y est encore plus beau !'
        },
        during: {
          title: 'Le Noël des maths a commencé !',
          intro: 'Jusqu\'au 7 janvier, profite des surprises de l\'édition Noël 2026 :',
          items: [
            { art: 'medaille-avent', text: 'Le calendrier de l\'Avent, sur cette page : une énigme par jour. Chaque case reste ouverte trois jours, pense à revenir !' },
            { art: 'noel-sapin', text: 'Le Palier Noël, dans chaque chapitre du collège et du lycée : des exercices de fête qui ne touchent pas à ta progression.' },
            { art: 'noel-etoile', text: 'Des badges et des ornements à gagner jusqu\'au 7 janvier : ils restent dans ton Bilan après les fêtes.' }
          ],
          ok: 'Voir le calendrier',
          later: 'Plus tard',
          // Conseil du mode sombre : bouton si l'élève est en mode clair, simple rappel sinon
          tipLight: 'Conseil : le décor de Noël est encore plus beau en mode sombre.',
          tipDark: 'Tu es en mode sombre : c\'est là que le décor de Noël est le plus beau. Le mode clair reste disponible dans les Réglages.',
          tipButton: 'Passer en mode sombre'
        }
      },
      // Dessins des cases résolues du calendrier (un par jour, en boucle)
      doors: ['noel-etoile', 'noel-sapin', 'noel-boule', 'noel-flocon', 'noel-cadeau', 'noel-cloche', 'noel-sucre', 'noel-bonhomme'],
      // Badges de l'édition (famille « Événements ») : value(c) lit les compteurs de l'édition
      badges: [
        { key: 'avent', icon: '📅', art: 'medaille-avent', title: 'Calendrier de l\'Avent 2026', thresholds: [1, 6, 12, 18, 24],
          value: c => c.adventSolved, desc: n => `Résoudre ${n} énigme${n > 1 ? 's' : ''} du calendrier de l'Avent 2026` },
        { key: 'lutin', icon: '🧝', art: 'medaille-lutin', title: 'Lutin des maths 2026', thresholds: [5, 20, 50, 100, 200],
          value: c => c.palierCorrect, desc: n => `${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''} au Palier Noël 2026` },
        { key: 'tournee', icon: '🛷', art: 'medaille-traineau', title: 'Tournée du traîneau 2026', thresholds: [1, 3, 6, 10, 15],
          value: c => c.palierChapters, desc: n => `Réussir 3 questions du Palier Noël dans ${n} chapitre${n > 1 ? 's' : ''}` },
        { key: 'reveillon', icon: '🌟', art: 'medaille-reveillon', title: 'Réveillon studieux 2026', thresholds: [1],
          value: c => c.reveillon, desc: () => 'Réussir une question de Noël un 24, 25 ou 31 décembre, ou un 1er janvier' },
        { key: 'feve', icon: '👑', art: 'medaille-galette', title: 'Fève de l\'Épiphanie 2027', thresholds: [1],
          value: c => c.feve, desc: () => 'Trouver la fève cachée dans un chapitre, le 6 ou le 7 janvier 2027' }
      ],
      // Ornements (décor affiché devant le niveau, dans l'en-tête) : gardés après les fêtes
      ornaments: [
        { key: 'bonnet', icon: '🎅', art: 'noel-bonnet', title: 'Bonnet de Noël 2026', how: 'Résoudre 5 énigmes du calendrier de l\'Avent', ok: c => c.adventSolved >= 5 },
        { key: 'sapin', icon: '🎄', art: 'noel-sapin', title: 'Sapin de Noël 2026', how: '25 bonnes réponses au Palier Noël', ok: c => c.palierCorrect >= 25 },
        { key: 'etoile', icon: '⭐', art: 'noel-etoile', title: 'Étoile de Noël 2026', how: 'Résoudre 20 énigmes du calendrier de l\'Avent', ok: c => c.adventSolved >= 20 }
      ]
    }
  };

  const MathsEvents = {
    EVENTS,
    ART,
    ART_IMG,
    MIN_CHAPTER_CORRECT: 3,

    /** Dessin décoratif (clé de ART) ; repli sur l'émoji « fallback » si la clé est inconnue. */
    artHtml(key, fallback, cls) {
      // « badge-xxx » : médaille des badges permanents (js/badges.js), dans assets/badges/
      const medal = /^badge-([a-z-]+)$/.exec(key || '');
      const img = medal ? `assets/badges/${medal[1]}.webp` : ART_IMG[key];
      if (img) {
        // Image absente (hors connexion, première visite) : l'émoji la remplace, voir l'écouteur « error » plus bas
        const emoji = fallback && !/[<>"&]/.test(fallback) ? ` data-emoji="${fallback}"` : '';
        return `<img class="event-art event-medal${cls ? ' ' + cls : ''}" src="${img}" width="192" height="192" alt="" aria-hidden="true" decoding="async"${medal ? ' loading="lazy"' : ''}${emoji}>`;
      }
      const svg = ART[key];
      if (!svg) return fallback || '';
      return `<svg class="event-art${cls ? ' ' + cls : ''}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${svg}</svg>`;
    },

    /** Phrase du jour de la bannière d'accueil (compte à rebours, puis message de fête). */
    bannerTitle(e, date) {
      const b = e && e.banner;
      if (!b) return '';
      const d = date || this.now();
      const n = this.dayNumber(b.until) - this.dayNumber(d);
      if (n > 0) return b.before(n);
      if (n === 0) return b.on;
      const ph = b.phases && b.phases[this.phase(d)];
      return ph ? ph.title(d) : b.after(d);
    },
    /** Moment de la fête (« avent », « noel », « nouvel-an », « epiphanie »), ou null. */
    phase(date) { return window.MathsSeason && window.MathsSeason.phase ? window.MathsSeason.phase(date || this.now()) : null; },

    // ------------------------------------------------------------ fève de l'Épiphanie
    /** La fève est-elle à chercher aujourd'hui (édition en cours, bonne phase, décor activé) ? */
    feveActive() {
      const e = this.active();
      return !!(e && e.feve && this.phase() === e.feve.phase && this.isDecorOn());
    },
    /** Chapitre qui cache la fève, parmi les chapitres du niveau affiché (même choix à chaque visite). */
    feveChapter(chapterIds, levelKey) {
      const e = this.active();
      if (!e || !e.feve || !chapterIds || !chapterIds.length) return null;
      const key = `${e.feve.salt}|${levelKey || ''}`;
      let h = 0;
      for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
      return chapterIds[h % chapterIds.length];
    },
    feveFound(data) { const e = this.active(); return !!(e && this.counts(data || window.MathsStorage.load(), e.id).feve); },
    /** Fève trouvée : drapeau gardé dans l'édition (badge « Fève de l'Épiphanie »). */
    findFeve() {
      const e = this.active();
      if (!e || !this.feveActive()) return false;
      this.update(e.id, ev => { ev.flags.feve = 1; });
      return true;
    },

    season(id) { return (window.MATHS_SEASONS || []).find(s => s.id === id) || null; },
    get(id) {
      const s = this.season(id);
      return s && EVENTS[id] ? Object.assign({ id }, s, EVENTS[id]) : null;
    },
    /** Liste de toutes les éditions connues (passées, en cours, futures), dans l'ordre des dates. */
    all() { return (window.MATHS_SEASONS || []).map(s => this.get(s.id)).filter(Boolean); },
    now() { return window.MathsSeason ? window.MathsSeason.now() : new Date(); },
    dayNumber(d) { return window.MathsSeason.dayNumber(d); },

    MONTHS: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    /** « 7 janvier » pour [2027, 1, 7] ou une Date. */
    dateLabel(d) {
      const m = Array.isArray(d) ? d[1] - 1 : d.getMonth();
      const j = Array.isArray(d) ? d[2] : d.getDate();
      return `${j === 1 ? '1er' : j} ${this.MONTHS[m]}`;
    },
    /** Dernier jour de l'édition, en toutes lettres (« 7 janvier »). */
    endLabel(e) { return e && e.end ? this.dateLabel(e.end) : ''; },

    /** Édition en cours (configuration complète), ou null. */
    active(date) {
      const s = window.MathsSeason ? window.MathsSeason.active(date || this.now()) : null;
      return s ? this.get(s.id) : null;
    },
    isActive(id, date) { const e = this.active(date); return !!e && e.id === id; },

    /**
     * Présentation à afficher : { event, phase: 'before' | 'during', daysLeft } ou null.
     * « before » : de announce.from à la veille du début ; « during » : pendant l'édition.
     */
    announcement(date) {
      const d = date || this.now();
      const cur = this.active(d);
      if (cur && cur.announce && cur.announce.during) return { event: cur, phase: 'during', daysLeft: 0 };
      const n = this.dayNumber(d);
      const next = this.all().find(e => e.announce && e.announce.before && e.announce.from
        && n >= this.dayNumber(e.announce.from) && n < this.dayNumber(e.start));
      return next ? { event: next, phase: 'before', daysLeft: this.dayNumber(next.start) - n } : null;
    },
    ANNOUNCE_KEY: 'etabli_annonce_saison',
    ANNOUNCE_SESSION_KEY: 'etabli_annonce_session',
    /** Présentation déjà vue sur cet appareil (une fois par édition et par phase), ou déjà montrée dans cette session. */
    announcementSeen(a) {
      try {
        if (sessionStorage.getItem(this.ANNOUNCE_SESSION_KEY)) return true;
        const seen = JSON.parse(localStorage.getItem(this.ANNOUNCE_KEY) || '[]');
        return Array.isArray(seen) && seen.includes(`${a.event.id}:${a.phase}`);
      } catch (e) { return true; } // stockage indisponible : ne pas réafficher à chaque page
    },
    markAnnouncementSeen(a) {
      try {
        sessionStorage.setItem(this.ANNOUNCE_SESSION_KEY, '1');
        let seen = JSON.parse(localStorage.getItem(this.ANNOUNCE_KEY) || '[]');
        if (!Array.isArray(seen)) seen = [];
        const tag = `${a.event.id}:${a.phase}`;
        if (!seen.includes(tag)) seen.push(tag);
        localStorage.setItem(this.ANNOUNCE_KEY, JSON.stringify(seen.slice(-20)));
      } catch (e) { /* stockage indisponible */ }
    },

    /** 'college' | 'lycee' | null pour un niveau scolaire. */
    cycleOfLevel(level) {
      const S = window.MathsStorage;
      const c = S && typeof S.getCycleForLevel === 'function' ? S.getCycleForLevel(level) : null;
      return c === 'college' || c === 'lycee' ? c : null;
    },
    /** Le palier de l'événement en cours est-il proposé pour ce niveau ? */
    palierFor(level, date) {
      const e = this.active(date);
      return e && e.palier && e.cycles.includes(this.cycleOfLevel(level)) ? e : null;
    },

    /**
     * Charge (une seule fois) les contenus d'une édition déclarés dans index.html (<script id="event-bundles">) :
     * énigmes et générateurs ne sont téléchargés que pendant l'événement.
     */
    ensureContent(id) {
      this._content = this._content || {};
      if (this._content[id]) return this._content[id];
      let urls = [];
      try {
        const el = document.getElementById('event-bundles');
        urls = (el ? JSON.parse(el.textContent) : {})[id] || [];
      } catch (e) { urls = []; }
      const L = window.MathsDataLoader;
      if (!L || !urls.length) return Promise.resolve();
      // Dans l'ordre déclaré : les extensions de générateurs s'appuient sur le fichier principal
      this._content[id] = urls.reduce((p, u) => p.then(() => L.loadScript(u)), Promise.resolve()).catch(err => {
        delete this._content[id]; // nouvelle tentative au prochain affichage (retour du réseau)
        throw err;
      });
      return this._content[id];
    },

    // ------------------------------------------------------------ calendrier de l'Avent
    /** État d'une case : 'future' (pas encore), 'open' (jour J à J + grace), 'closed' (passée). */
    adventStatus(id, day, date) {
      const e = this.get(id);
      if (!e || !e.advent || day < 1 || day > e.advent.days) return 'closed';
      const n = this.dayNumber(date || this.now());
      const d0 = this.dayNumber(e.advent.start) + day - 1;
      if (n < d0) return 'future';
      return n <= d0 + e.advent.grace && this.isActive(id, date) ? 'open' : 'closed';
    },
    /** Jour du calendrier correspondant à la date (1…days), ou 0 hors calendrier. */
    adventToday(id, date) {
      const e = this.get(id);
      if (!e || !e.advent) return 0;
      const k = this.dayNumber(date || this.now()) - this.dayNumber(e.advent.start) + 1;
      return k >= 1 && k <= e.advent.days ? k : 0;
    },
    adventKey(cycle, day) { return `${cycle}-${pad(day)}`; },
    riddle(id, cycle, day) {
      const c = (window.MATHS_EVENT_CONTENT || {})[id];
      const list = c && c.advent ? c.advent[cycle] || [] : [];
      return list.find(r => r.day === day) || null;
    },

    // ------------------------------------------------------------ progression
    blank() { return { advent: {}, palier: { answered: 0, correct: 0, chapters: {} }, flags: {} }; },
    getProgress(data, id) {
      const ev = data && data.events && data.events[id];
      const out = this.blank();
      if (!ev || typeof ev !== 'object') return out;
      if (ev.advent && typeof ev.advent === 'object') out.advent = ev.advent;
      if (ev.palier && typeof ev.palier === 'object') Object.assign(out.palier, ev.palier);
      if (!out.palier.chapters || typeof out.palier.chapters !== 'object') out.palier.chapters = {};
      if (ev.flags && typeof ev.flags === 'object') out.flags = ev.flags;
      return out;
    },
    update(id, fn) {
      const S = window.MathsStorage;
      if (!S) return null;
      const data = S.load();
      const ev = this.getProgress(data, id);
      fn(ev);
      data.events = Object.assign({}, data.events, { [id]: ev });
      S.save(data);
      return ev;
    },
    counts(data, id) {
      const ev = this.getProgress(data, id);
      const days = new Set();
      Object.keys(ev.advent).forEach(k => {
        const m = /^(college|lycee)-(\d{2})$/.exec(k);
        if (m && ev.advent[k] && ev.advent[k].solved) days.add(+m[2]);
      });
      return {
        adventSolved: days.size,
        palierCorrect: ev.palier.correct || 0,
        palierAnswered: ev.palier.answered || 0,
        palierChapters: Object.values(ev.palier.chapters).filter(n => n >= this.MIN_CHAPTER_CORRECT).length,
        reveillon: ev.flags.reveillon ? 1 : 0,
        feve: ev.flags.feve ? 1 : 0
      };
    },

    /**
     * Réponse à une case du calendrier. Refusée hors de sa période d'ouverture (jour J à J + 2).
     * Retourne { status, correct, entry, riddle }.
     */
    answerAdvent(id, cycle, day, input, date) {
      const riddle = this.riddle(id, cycle, day);
      const status = this.adventStatus(id, day, date);
      if (!riddle || status !== 'open') return { status, correct: false, riddle };
      const U = window.MATHS_DEFIS_UTILS;
      const correct = !!U && U.isCorrect(input, riddle);
      const key = this.adventKey(cycle, day);
      let entry = null;
      this.update(id, ev => {
        const e = ev.advent[key] || { tries: 0, solved: false, revealed: false };
        if (e.solved || e.revealed) { entry = e; return; }
        e.tries = (e.tries || 0) + 1;
        if (correct) {
          const d = date || this.now();
          e.solved = true;
          e.solvedAt = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        }
        ev.advent[key] = entry = e;
      });
      return { status, correct, entry, riddle };
    },
    /** Afficher la solution d'une case ouverte : elle ne rapporte plus de récompense. */
    revealAdvent(id, cycle, day, date) {
      if (this.adventStatus(id, day, date) !== 'open') return null;
      const key = this.adventKey(cycle, day);
      return this.update(id, ev => {
        const e = ev.advent[key] || { tries: 0, solved: false, revealed: false };
        if (!e.solved) e.revealed = true;
        ev.advent[key] = e;
      });
    },

    /** Bonne réponse au palier spécial (une seule fois par question). */
    recordPalier(id, chapterId, info) {
      if (!this.isActive(id)) return null;
      const now = this.now();
      return this.update(id, ev => {
        if (info.firstSubmission) ev.palier.answered = (ev.palier.answered || 0) + 1;
        if (info.firstCorrect) {
          ev.palier.correct = (ev.palier.correct || 0) + 1;
          if (chapterId) ev.palier.chapters[chapterId] = (ev.palier.chapters[chapterId] || 0) + 1;
          const md = `${now.getMonth() + 1}-${now.getDate()}`;
          if (['12-24', '12-25', '12-31', '1-1'].includes(md)) ev.flags.reveillon = 1;
        }
      });
    },

    // ------------------------------------------------------------ récompenses
    /** Définitions des badges de toutes les éditions (pour js/badges.js, famille « evenements »). */
    badgeDefs(data) {
      const defs = [];
      this.all().forEach(e => {
        const c = this.counts(data, e.id);
        (e.badges || []).forEach(b => defs.push({
          id: `evt_${e.id}_${b.key}`, family: 'evenements', eventId: e.id, eventLabel: e.label,
          icon: b.icon, art: b.art, title: b.title, thresholds: b.thresholds, value: b.value(c), desc: b.desc
        }));
      });
      return defs;
    },
    /** Ornements de toutes les éditions, avec leur état (gagné ou non). */
    ornaments(data) {
      const out = [];
      this.all().forEach(e => {
        const c = this.counts(data, e.id);
        (e.ornaments || []).forEach(o => out.push({
          id: `${e.id}_${o.key}`, eventId: e.id, eventLabel: e.label, icon: o.icon, art: o.art, title: o.title, how: o.how, unlocked: !!o.ok(c)
        }));
      });
      return out;
    },
    /** Ornement porté (s'il est bien gagné), ou null. */
    equippedOrnament(data) {
      const id = data && data.user && data.user.ornament;
      return id ? this.ornaments(data).find(o => o.id === id && o.unlocked) || null : null;
    },
    setOrnament(ornamentId) {
      const S = window.MathsStorage;
      if (!S) return false;
      const data = S.load();
      if (ornamentId && !this.ornaments(data).some(o => o.id === ornamentId && o.unlocked)) return false;
      if (ornamentId) data.user.ornament = ornamentId; else delete data.user.ornament;
      S.save(data);
      return true;
    },

    // ------------------------------------------------------------ décor
    isDecorOn() { return document.documentElement.hasAttribute('data-season'); },
    /** Active ou désactive le décor de l'événement en cours (réglage gardé sur l'appareil). */
    setDecor(on) {
      const e = this.active();
      if (!e) return;
      try {
        if (on) localStorage.removeItem('etabli_decor_saison_off');
        else localStorage.setItem('etabli_decor_saison_off', e.id);
      } catch (err) { /* stockage indisponible : réglage limité à la page */ }
      const root = document.documentElement;
      const phase = this.phase();
      if (on) { root.setAttribute('data-season', e.kind); if (phase) root.setAttribute('data-season-phase', phase); }
      else { root.removeAttribute('data-season'); root.removeAttribute('data-season-phase'); }
    }
  };

  window.MathsEvents = MathsEvents;

  // « error » ne remonte pas : écoute en phase de capture
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('error', e => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.dataset && img.dataset.emoji) img.replaceWith(document.createTextNode(img.dataset.emoji));
    }, true);
  }
})();

// Chargé de façon synchrone dans le <head> de chaque page (pas de script inline : CSP stricte).
// Événements saisonniers (Noël, Pâques…) : SOURCE UNIQUE des dates, relue par js/events.js.
// Le site redevient normal de lui-même à la fin d'une période : tout dépend de la date de l'appareil.
// Dates incluses, en heure locale. Les identifiants (« noel-2026 ») sont définitifs : badges et progression en dépendent.
// darkDefault : pendant l'événement (décor activé), thème sombre par défaut pour qui n'a jamais choisi de thème.
window.MATHS_SEASONS = [
  { id: 'noel-2026', kind: 'noel', label: 'Noël 2026', start: [2026, 12, 1], end: [2027, 1, 7], darkDefault: true,
    // Moments de la fête (attribut data-season-phase) : le décor et la bannière changent d'ambiance
    phases: [
      { id: 'avent', from: [2026, 12, 1], to: [2026, 12, 23] },
      { id: 'noel', from: [2026, 12, 24], to: [2026, 12, 30] },
      { id: 'nouvel-an', from: [2026, 12, 31], to: [2027, 1, 2] },
      { id: 'noel', from: [2027, 1, 3], to: [2027, 1, 5] },
      { id: 'epiphanie', from: [2027, 1, 6], to: [2027, 1, 7] }
    ] }
];
window.MathsSeason = {
  /** Numéro de jour (calendrier local) d'un triplet [année, mois, jour] ou d'une Date : comparaisons sans fuseau. */
  dayNumber: function (d) {
    var y = Array.isArray(d) ? d[0] : d.getFullYear();
    var m = Array.isArray(d) ? d[1] - 1 : d.getMonth();
    var j = Array.isArray(d) ? d[2] : d.getDate();
    return Math.round(Date.UTC(y, m, j) / 86400000);
  },
  /** Aperçu d'une date simulée (?date=AAAA-MM-JJ), réservé au serveur local : sans effet sur le site en ligne. */
  previewDate: function () {
    try {
      var h = location.hostname;
      if (!(h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || /\.localhost$/.test(h))) return null;
      var q = new URLSearchParams(location.search).get('date');
      if (q !== null) {
        if (q) sessionStorage.setItem('etabli_date_apercu', q); else sessionStorage.removeItem('etabli_date_apercu');
      }
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(sessionStorage.getItem('etabli_date_apercu') || '');
      return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null;
    } catch (e) { return null; }
  },
  /** Date du jour (ou date d'aperçu en local). */
  now: function () { return this.previewDate() || new Date(); },
  /** Événement en cours à la date donnée (par défaut aujourd'hui), ou null. */
  active: function (date) {
    var n = this.dayNumber(date || this.now());
    for (var i = 0; i < window.MATHS_SEASONS.length; i++) {
      var s = window.MATHS_SEASONS[i];
      if (n >= this.dayNumber(s.start) && n <= this.dayNumber(s.end)) return s;
    }
    return null;
  },
  /** Moment de la fête en cours (« avent », « noel », « nouvel-an », « epiphanie »…), ou null. */
  phase: function (date) {
    var d = date || this.now();
    var s = this.active(d);
    if (!s || !s.phases) return null;
    var n = this.dayNumber(d);
    for (var i = 0; i < s.phases.length; i++) {
      var p = s.phases[i];
      if (n >= this.dayNumber(p.from) && n <= this.dayNumber(p.to)) return p.id;
    }
    return null;
  },
  /** L'élève a désactivé le décor de cet événement (réglage d'affichage, comme l'affichage simplifié). */
  isDecorOff: function (id) {
    try { return localStorage.getItem('etabli_decor_saison_off') === id; } catch (e) { return false; }
  },
  /** Le thème par défaut est-il le sombre (événement en cours, décor activé, darkDefault) ? */
  darkDefault: function () {
    var s = this.active();
    return !!(s && s.darkDefault && !this.isDecorOff(s.id));
  }
};
// Applique le thème (clair/sombre) choisi dans l'application, avant l'affichage.
(function () {
  var root = document.documentElement;
  function saved() {
    try { return JSON.parse(localStorage.getItem('maths_3e_progress_v1') || '{}').theme || null; } catch (e) { return null; }
  }
  var t = saved();
  if (t) { root.setAttribute('data-theme', t); return; }
  // Aucun choix enregistré : sombre pendant une fête qui le prévoit, sinon le réglage du système.
  if (window.MathsSeason.darkDefault()) { root.setAttribute('data-theme', 'dark'); return; }
  if (!window.matchMedia) { root.setAttribute('data-theme', 'light'); return; }
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var apply = function () { root.setAttribute('data-theme', mq.matches ? 'dark' : 'light'); };
  apply();
  if (mq.addEventListener) mq.addEventListener('change', function () { if (!saved()) apply(); });
})();
(function () {
  var s = window.MathsSeason.active();
  if (s && !window.MathsSeason.isDecorOff(s.id)) {
    document.documentElement.setAttribute('data-season', s.kind);
    var p = window.MathsSeason.phase();
    if (p) document.documentElement.setAttribute('data-season-phase', p);
  }
})();
// Lien direct vers un chapitre ou un outil (mêmes paramètres que resolveUrlRoute, js/app.js) : l'accueil n'apparaît pas
// le temps du chargement. Le marqueur est retiré dès que l'application choisit sa vue ; sans JavaScript, il n'est jamais posé.
try {
  var deepLink = new URLSearchParams(location.search);
  if (['chapitre', 'chapter', 'chap', 'level', 'niveau', 'mode', 'tool'].some(function (k) { return deepLink.get(k); })) {
    document.documentElement.setAttribute('data-deep-link', '');
    // Filet : si l'application n'a pas démarré (script non chargé), l'accueil statique redevient visible
    window.addEventListener('load', function () { document.documentElement.removeAttribute('data-deep-link'); });
  }
} catch (e) { /* navigateur ancien : l'accueil s'affiche comme sans lien direct */ }
// Affichage simplifié (réglage d'accessibilité) : sans animations ni effets visuels.
try {
  if (localStorage.getItem('etabli_affichage_simple') === '1') document.documentElement.setAttribute('data-simple', '');
} catch (e) { /* stockage indisponible : affichage par défaut */ }
// Police adaptée à la dyslexie (OpenDyslexic) : le fichier de police n'est téléchargé que si ce réglage est actif.
try {
  if (localStorage.getItem('etabli_police_dys') === '1') document.documentElement.setAttribute('data-dys', '');
} catch (e) { /* stockage indisponible : police par défaut */ }
// Impression : toujours en thème clair (tableaux et titres du thème sombre seraient illisibles sur papier), puis retour au thème de l'élève.
if (window.addEventListener) (function () {
  var root = document.documentElement, before = null;
  window.addEventListener('beforeprint', function () {
    if (root.getAttribute('data-theme') !== 'dark') return;
    before = 'dark';
    root.setAttribute('data-theme', 'light');
  });
  window.addEventListener('afterprint', function () {
    if (before) root.setAttribute('data-theme', before);
    before = null;
  });
})();

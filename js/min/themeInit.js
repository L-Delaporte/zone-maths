// Copie allégée de js/themeInit.js (scripts/build_versions.js) : modifier la source.
window.MATHS_SEASONS = [
{ id: 'noel-2026', kind: 'noel', label: 'Noël 2026', start: [2026, 12, 1], end: [2027, 1, 7], darkDefault: true,
phases: [
{ id: 'avent', from: [2026, 12, 1], to: [2026, 12, 23] },
{ id: 'noel', from: [2026, 12, 24], to: [2026, 12, 30] },
{ id: 'nouvel-an', from: [2026, 12, 31], to: [2027, 1, 2] },
{ id: 'noel', from: [2027, 1, 3], to: [2027, 1, 5] },
{ id: 'epiphanie', from: [2027, 1, 6], to: [2027, 1, 7] }
] }
];
window.MathsSeason = {
dayNumber: function (d) {
var y = Array.isArray(d) ? d[0] : d.getFullYear();
var m = Array.isArray(d) ? d[1] - 1 : d.getMonth();
var j = Array.isArray(d) ? d[2] : d.getDate();
return Math.round(Date.UTC(y, m, j) / 86400000);
},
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
now: function () { return this.previewDate() || new Date(); },
active: function (date) {
var n = this.dayNumber(date || this.now());
for (var i = 0; i < window.MATHS_SEASONS.length; i++) {
var s = window.MATHS_SEASONS[i];
if (n >= this.dayNumber(s.start) && n <= this.dayNumber(s.end)) return s;
}
return null;
},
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
isDecorOff: function (id) {
try { return localStorage.getItem('etabli_decor_saison_off') === id; } catch (e) { return false; }
},
darkDefault: function () {
var s = this.active();
return !!(s && s.darkDefault && !this.isDecorOff(s.id));
}
};
(function () {
var root = document.documentElement;
function saved() {
try { return JSON.parse(localStorage.getItem('maths_3e_progress_v1') || '{}').theme || null; } catch (e) { return null; }
}
var t = saved();
if (t) { root.setAttribute('data-theme', t); return; }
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
try {
var deepLink = new URLSearchParams(location.search);
if (['chapitre', 'chapter', 'chap', 'level', 'niveau', 'mode', 'tool'].some(function (k) { return deepLink.get(k); })) {
document.documentElement.setAttribute('data-deep-link', '');
window.addEventListener('load', function () { document.documentElement.removeAttribute('data-deep-link'); });
}
} catch (e) { }
try {
if (localStorage.getItem('etabli_affichage_simple') === '1') document.documentElement.setAttribute('data-simple', '');
} catch (e) { }
try {
if (localStorage.getItem('etabli_police_dys') === '1') document.documentElement.setAttribute('data-dys', '');
} catch (e) { }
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

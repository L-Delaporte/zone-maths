// Copie allégée de js/analytics.js (scripts/build_versions.js) : modifier la source.
(function () {
var TRACKING = /^(src|ref|source|campaign|utm_[a-z]+)$/i;
var first = new URLSearchParams(location.search);
var source = (first.get('src') || first.get('ref') || first.get('source') || first.get('utm_source') || '')
.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
var counted = false;
function cleanSearch() {
var p = new URLSearchParams(location.search), drop = [];
p.forEach(function (v, k) { if (TRACKING.test(k)) drop.push(k); });
drop.forEach(function (k) { p.delete(k); });
var q = p.toString();
return q ? '?' + q : '';
}
function countedPath() {
var p = new URLSearchParams(cleanSearch());
p.delete('seed');
var q = p.toString();
return location.pathname + (q ? '?' + q : '');
}
function cleanUrl() {
var target = location.pathname + cleanSearch() + location.hash;
if (window.history && history.replaceState && target !== location.pathname + location.search + location.hash) {
history.replaceState(history.state, '', target);
}
}
window.goatcounter = {
no_onload: true, 
path: function () { return countedPath(); }
};
window.edmCountLanding = function () {
if (counted) return;
var gc = window.goatcounter;
if (!gc || typeof gc.count !== 'function') return;
var go = function () {
counted = true;
gc.count(source ? { path: countedPath(), referrer: source } : { path: countedPath() });
cleanUrl();
};
if (document.visibilityState === 'prerender' || document.visibilityState === 'hidden') {
var onVisible = function () {
if (document.visibilityState !== 'visible') return;
document.removeEventListener('visibilitychange', onVisible);
go();
};
document.addEventListener('visibilitychange', onVisible);
} else {
go();
}
};
window.addEventListener('load', function () { setTimeout(function () { if (!counted) cleanUrl(); }, 5000); });
try { if (localStorage.getItem('skipgc') === 't') return; } catch (e) { }
var s = document.createElement('script');
s.async = true;
s.src = 'https://gc.zgo.at/count.js';
s.setAttribute('data-goatcounter', 'https://etabli-des-maths.goatcounter.com/count');
s.addEventListener('load', function () { window.edmCountLanding(); });
document.body.appendChild(s);
})();

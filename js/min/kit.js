// Copie allégée de js/kit.js (scripts/build_versions.js) : modifier la source.
(function () {
'use strict';
function announce(statusEl, text) {
if (!statusEl) return;
statusEl.textContent = '';
setTimeout(function () { statusEl.textContent = text; }, 50);
clearTimeout(statusEl._kitTimer);
statusEl._kitTimer = setTimeout(function () { statusEl.textContent = ''; }, 6000);
}
function legacyCopy(field) {
field.focus();
field.select();
try { return document.execCommand('copy'); } catch (e) { return false; }
}
function copyFrom(button) {
var field = document.getElementById(button.getAttribute('data-copy-target'));
var statusEl = document.getElementById(button.getAttribute('data-copy-status'));
if (!field) return;
var text = field.value;
var ok = function () { announce(statusEl, '✅ Message copié. Collez-le dans l\'ENT ou un courriel.'); };
var manual = function () {
field.focus();
field.select();
announce(statusEl, 'Texte sélectionné\u00a0: copiez-le avec Ctrl + C (ou ⌘ + C).');
};
var copy = function () {
if (navigator.clipboard && window.isSecureContext) {
navigator.clipboard.writeText(text).then(ok, function () { if (legacyCopy(field)) ok(); else manual(); });
} else if (legacyCopy(field)) {
ok();
} else {
manual();
}
};
if (typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches) {
navigator.share({ text: text }).catch(function (err) { if (err.name !== 'AbortError') copy(); });
} else {
copy();
}
}
document.addEventListener('click', function (event) {
var target = event.target.closest ? event.target.closest('[data-copy-target], [data-print]') : null;
if (!target) return;
if (target.hasAttribute('data-copy-target')) { copyFrom(target); return; }
var only = target.getAttribute('data-print');
if (only) document.body.setAttribute('data-print-only', only);
window.print();
});
window.addEventListener('afterprint', function () { document.body.removeAttribute('data-print-only'); });
document.addEventListener('click', function (event) {
var skip = event.target.closest ? event.target.closest('[data-skip-to]') : null;
if (!skip) return;
var dest = document.getElementById(skip.getAttribute('data-skip-to'));
if (!dest) return;
event.preventDefault();
dest.focus();
dest.scrollIntoView();
});
function isSkipped() {
try { return localStorage.getItem('skipgc') === 't'; } catch (e) { return null; }
}
function showOptOut(button) {
var statusEl = document.getElementById('gc-optout-status');
var skipped = isSkipped();
if (skipped === null) {
button.disabled = true;
statusEl.textContent = 'Ce navigateur bloque le stockage local\u00a0: le choix ne peut pas être enregistré.';
return;
}
button.textContent = skipped ? 'Être de nouveau compté sur cet appareil' : 'Ne plus être compté sur cet appareil';
statusEl.textContent = skipped ? 'Cet appareil n\'est plus compté dans la mesure d\'audience.' : 'Cet appareil est actuellement compté dans les statistiques globales.';
}
var optOutButton = document.querySelector('[data-gc-optout]');
if (optOutButton) {
showOptOut(optOutButton);
optOutButton.addEventListener('click', function () {
try {
if (localStorage.getItem('skipgc') === 't') localStorage.removeItem('skipgc');
else localStorage.setItem('skipgc', 't');
} catch (e) { }
showOptOut(optOutButton);
});
}
var TRACKING = /^(src|ref|source|campaign|utm_[a-z]+)$/i;
function cleanUrl() {
if (!window.history || !history.replaceState) return;
var params = new URLSearchParams(location.search), drop = [];
params.forEach(function (v, k) { if (TRACKING.test(k)) drop.push(k); });
if (!drop.length) return;
drop.forEach(function (k) { params.delete(k); });
var q = params.toString();
history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);
}
function cleanWhenCounted() {
if (document.visibilityState === 'visible') { cleanUrl(); return; }
var onVisible = function () {
if (document.visibilityState !== 'visible') return;
document.removeEventListener('visibilitychange', onVisible);
setTimeout(cleanUrl, 0);
};
document.addEventListener('visibilitychange', onVisible);
}
if (/[?&](src|ref|source|campaign|utm_[a-z]+)=/i.test(location.search)) {
if (window.goatcounter && typeof window.goatcounter.count === 'function') {
cleanWhenCounted();
} else {
var gcScript = document.querySelector('script[data-goatcounter]');
if (gcScript) {
gcScript.addEventListener('load', cleanWhenCounted);
gcScript.addEventListener('error', cleanUrl);
}
window.addEventListener('load', function () { setTimeout(cleanUrl, 5000); });
}
}
})();

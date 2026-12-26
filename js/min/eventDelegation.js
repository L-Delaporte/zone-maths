// Copie allégée de js/eventDelegation.js (scripts/build_versions.js) : modifier la source.
(function () {
'use strict';
const TARGETS = [
'MathsApp', 'MathsFlashcards', 'MathsDiaporama', 'MathsQuizGenerator',
'MathsPwa', 'MathsAudio', 'MathVisualizer', 'MathsLacunesUi', 'MathsMixUi'
];
const EXTRA_ACTIONS = ['MathsStorage.exportToJson'];
function resolve(name) {
if (name === 'print') return { fn: window.print, ctx: window };
const parts = String(name || '').split('.');
if (parts.length !== 2 || !(TARGETS.includes(parts[0]) || EXTRA_ACTIONS.includes(name))) return null;
const target = window[parts[0]];
const method = parts[1];
if (!target || method in Object.prototype || typeof target[method] !== 'function') return null;
return { fn: target[method], ctx: target };
}
function parseArgs(el) {
const raw = el.getAttribute('data-args');
if (!raw) return [];
try {
const args = JSON.parse(raw);
if (!Array.isArray(args)) return [args];
return args.map(a => (a === '$value' ? el.value : a));
} catch (err) {
console.error('data-args invalide :', raw, err);
return [];
}
}
function invoke(el, attr) {
const name = el.getAttribute(attr);
const action = resolve(name);
if (!action) {
console.error(`Action non autorisée ou introuvable : ${name}`);
return;
}
action.fn.apply(action.ctx, parseArgs(el));
}
document.addEventListener('click', e => {
const start = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement;
if (!start || !start.closest) return;
if ((e.ctrlKey || e.metaKey || e.shiftKey) && start.closest('a[href][data-click]:not([href^="#"])')) return;
const chain = [];
for (let el = start.closest('[data-click]'); el; el = el.parentElement && el.parentElement.closest('[data-click]')) {
chain.push(el);
}
for (const el of chain) {
if (el.hasAttribute('data-self') && e.target !== el) continue;
if (el.hasAttribute('data-prevent')) e.preventDefault();
if (el.hasAttribute('data-stop')) e.stopPropagation();
try {
invoke(el, 'data-click');
} catch (err) {
console.error(err);
}
if (el.hasAttribute('data-stop')) break;
}
});
['change', 'input'].forEach(type => {
const attr = `data-${type}`;
document.addEventListener(type, e => {
const el = e.target;
if (!el || el.nodeType !== 1 || !el.hasAttribute(attr)) return;
invoke(el, attr);
});
});
document.addEventListener('error', e => {
const el = e.target;
if (!el || el.nodeType !== 1) return;
if (el.hasAttribute('data-fallback-href')) {
const url = el.getAttribute('data-fallback-href');
el.removeAttribute('data-fallback-href');
el.href = url;
} else if (el.hasAttribute('data-fallback-src')) {
const url = el.getAttribute('data-fallback-src');
el.removeAttribute('data-fallback-src');
if (el.tagName === 'SCRIPT') {
const s = document.createElement('script');
s.src = url;
s.async = false; 
el.after(s);
} else {
el.src = url;
}
}
}, true);
})();

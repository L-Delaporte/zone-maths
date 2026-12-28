'use strict';
/** 6N1 : chaque réponse est retrouvée d'après le seul énoncé affiché, en comptant tout dans la plus petite unité. */
const num = (s) => Number(String(s).replace(/\\,|[$\s]/g, '').replace('{,}', '.').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const net = (x) => Math.round(x * 1e6) / 1e6;
const PETITS = { un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
const lu = (s) => s.replace(/quatre-vingts?/, 'H').split('-').reduce((t, m) => t + (m === 'H' ? 80 : m === 'et' ? 0 : PETITS[m]), 0);
/** Valeur en millièmes d'une écriture : nombre à virgule, somme de fractions, « 31 dixièmes et 2 centièmes » */
const RANGS = { unité: 1000, dixième: 100, centième: 10 };
const milliemes = (t) => {
  let s = 0, reste = t.replace(/\\dfrac\{(\d+)\}\{(\d+)\}/g, (m, a, b) => { s += a * 1000 / b; return ''; });
  reste = reste.replace(/\$(\d+)\$ (unité|dixième|centième)s?/g, (m, a, r) => { s += a * RANGS[r]; return ''; });
  for (const m of reste.matchAll(/\d+(?:\{,\}(\d+))?/g)) s += num(m[0]) * 1000;
  return Math.round(s);
};

module.exports = {
  'Lire un nombre sur un carré de cent cases': (q) => { const d = label(q).split('coloriées :')[1], c = d.match(/(\d+) colonnes? entières?/), k = d.match(/(\d+) cases? de/); return ((c ? +c[1] : 0) * 10 + +k[1]) / 100; },
  'Dictée de nombres à virgule': (q) => { const [, u, k, r] = q.statement.match(/\*\*(?:(\S+) unités et )?(\S+) (dixième|centième|millième)s\*\*/); return net((u ? lu(u) : 0) + lu(k) * { dixième: 0.1, centième: 0.01, millième: 0.001 }[r]); },
  'Zéros utiles et zéros inutiles': (q) => { const x = num(q.statement.match(/égal à \$([\d{},]+)\$/)[1]); return q.options.map((t) => num(t) === x); },
  'Zoom sur une demi-droite graduée': (q) => { const l = label(q).replace(/(\d),(\d)/g, '$1.$2'), m = l.match(/partagée en (\d+) parts égales\. A : (\d+) petites? graduations? après ([\d.]+\d)/), b = l.match(/de ([\d.]*\d) à ([\d.]*\d)/).slice(1).map(Number); return net(+m[3] + m[2] * (b[1] - b[0]) / m[1]); },
  "Toutes les écritures d'un même nombre": (q, o) => { const n = milliemes(q.statement.match(/du nombre (\$[^$]+\$)/)[1]); return o.multi(q, (t) => milliemes(t) === n); },
  'Des échanges entre les rangs': (q) => { const s = q.statement.replace(/pièces de \$1\$ €|barres de \$1\$ m\b|jetons « unité »/, 'U').replace(/pièces de \$10\$ centimes|réglettes de \$1\$ dm|jetons « dixième »/, 'V').replace(/pièces de \$1\$ centime|cubes de \$1\$ cm|jetons « centième »/, 'W'); const v = (l) => +s.match(new RegExp(`\\$(\\d+)\\$ ${l}`))[1]; return (100 * v('U') + 10 * v('V') + v('W')) / 100; },
  'Le compteur qui avance': (q) => { const [, x] = q.statement.match(/affiche \$([\d{},]+)\$/), [, k, r] = q.statement.match(/ \$(\d)\$ (dixième|centième)s de /); let c = Math.round(num(x) * 100); for (let i = 0; i < +k; i++) c += r === 'dixième' ? 10 : 1; return c / 100; },
  'De très grands nombres écrits avec une virgule': (q) => {
    const m = q.statement.match(/\$([\d\\,{}]+)\$ (millions?|milliards?) d/);
    if (m) { const z = /million/.test(m[2]) ? 6 : 9, [e, d = ''] = String(num(m[1])).split('.'); return e + d.padEnd(z, '0'); }
    const n = num(q.statement.match(/\$([\d\\,]+)\$/)[1]); return net(n / 1000 / 1000 / (/de milliards \?/.test(q.statement) ? 1000 : 1));
  },
  "Défi : le moins d'appuis possible": (q) => { const x = Math.round(num(q.statement.match(/affiche \$([^$]+)\$/)[1]) * 100), y = Math.round(num(q.statement.match(/exactement \$([^$]+)\$/)[1]) * 100); let m = 1e9; for (let i = 0; i <= 10; i++) for (let j = 0; 100 * i + 10 * j <= y - x; j++) m = Math.min(m, i + j + (y - x - 100 * i - 10 * j)); return m; },
  'Défi : le numérateur effacé': (q) => {
    const [, X, e, a, b] = q.statement.match(/\$([\d{},]+) = (\d) \+ \\dfrac\{(\\ldots|\d+)\}\{10\} \+ \\dfrac\{(\\ldots|\d+)\}\{100\}\$/), N = Math.round(num(X) * 100);
    for (let k = 0; k < 1000; k++) if (100 * e + 10 * (a === '\\ldots' ? k : +a) + (b === '\\ldots' ? k : +b) === N) return k; return null;
  },
  'Défi : un programme qui fabrique un nombre': (q) => { let n = 0, d = 1; for (const l of q.statement.split('\n')) { let m; if ((m = l.match(/ajouter (\d) à N/))) n += m[1] * d; else if ((m = l.match(/N \/ (\d+)/))) d *= +m[1]; } return net(n / d); }
};

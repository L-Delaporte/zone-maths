'use strict';
/** 4N3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const bas = (s) => Number([...s].map((c) => (c === '⁻' ? '-' : SUP.indexOf(c))).join(''));
/** Valeur d'une expression LaTeX simple : nombres, ^, \times, +, \dfrac, parenthèses */
const val = (t) => {
  const s = t.replace(/\$|\\,|\s/g, '').replace(/\{,\}/g, '.').replace(/\\[dt]?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, '(($1)/($2))').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/[{}]/g, '');
  let i = 0;
  const somme = () => { let x = produit(); while (s[i] === '+' || s[i] === '-') { const c = s[i++]; const y = produit(); x = c === '+' ? x + y : x - y; } return x; };
  const produit = () => { let x = signe(); while (s[i] === '*' || s[i] === '/') { const c = s[i++]; const y = signe(); x = c === '*' ? x * y : x / y; } return x; };
  const signe = () => (s[i] === '-' ? (i++, -signe()) : puissance());
  const puissance = () => { const x = atome(); if (s[i] !== '^') return x; i++; let g = 1; if (s[i] === '-') { g = -1; i++; } let n = 0; while (/\d/.test(s[i] || '')) n = 10 * n + +s[i++]; let r = 1; for (let k = 0; k < n; k++) r = g > 0 ? r * x : r / x; return r; };
  const atome = () => { if (s[i] === '(') { i++; const x = somme(); i++; return x; } const m = s.slice(i).match(/^[\d.]+/); if (!m) throw new Error('illisible : ' + s); i += m[0].length; return +m[0]; };
  const r = somme(); if (i < s.length) throw new Error('reste : ' + s.slice(i)); return r;
};
const proche = (a, b, t = 1e-9) => Math.abs(a - b) <= t * Math.max(Math.abs(a), Math.abs(b));
/** Écriture décimale avec une virgule */
const ecrire = (x) => { const s = Number(x.toPrecision(9)).toFixed(12).replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ','); };
const dizaines = (x) => Math.round(Math.log10(x));
const PREFIXE = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, m: 1e-3, 'µ': 1e-6, n: 1e-9 };

module.exports = {
  // on compte les bouts de traits, étage par étage
  'Compter avec une puissance': (q) => { const [, n, k] = label(q).match(/à (\d+) étages\. .*? partent (\d+) traits/).map(Number); let bouts = [0]; for (let i = 0; i < n; i++) bouts = bouts.flatMap(() => Array(k).fill(0)); return q.options.map((o) => val(o) === bouts.length); },
  'Positif ou négatif ?': (q, o) => { const neg = /sont négatifs/.test(q.statement); return o.multi(q, (t) => (val(t) < 0) === neg); },
  'Des mots aux puissances de 10': (q) => { const m = q.statement.match(/\*\*(\S+)\*\*/)[1]; return m === 'mille' ? 3 : /^dix/.test(m) ? -1 : /^cent/.test(m) ? -2 : (/iard/.test(m) ? 9 : /ion/.test(m) ? 6 : 3) * (/ième/.test(m) ? -1 : 1); },
  'Lire une échelle de tailles': (q) => { const L = Object.fromEntries([...label(q).matchAll(/(?:\. | ; )([^;.:]+) : 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].map((m) => [m[1].toLowerCase(), bas(m[2])])), [, a, b] = q.statement.match(/passer de « (.*?) » à « (.*?) »/); let e = L[a.toLowerCase()], n = 0; while (e < L[b.toLowerCase()]) { e++; n++; } return n; },
  'Nombre décomposé avec des puissances de 10': (q) => ecrire(val(q.statement.match(/\$\$(.*?)\$\$/)[1])),
  "Lire l'écran d'une calculatrice": (q) => ecrire(Number(label(q).match(/affiche (\S+)$/)[1])),
  'Des égalités à juger': (q, o) => o.multi(q, (t) => { const [g, d] = t.split('='); return proche(val(g), val(d)); }),
  'Ranger des grandeurs réelles': (q) => { const L = [...q.statement.matchAll(/\| ([^|$]+?) \| \$([^$]+)\$ \|/g)].map((m) => [m[1], val(m[2])]).sort((a, b) => a[1] - b[1]).map((x) => x[0]).join(' ; '); return q.options.map((o) => o.replace(/\u202f/g, ' ') === L); },
  'Estimer pour choisir le bon résultat': (q) => { const x = val(q.statement.match(/\$\$(.*?)\$\$/)[1]); return q.options.map((o) => proche(val(o), x)); },
  "D'un préfixe à un autre": (q) => { const [, v, u] = q.statement.match(/\$(\d+)\$ (\S+?)\. On/), [, w] = q.statement.match(/10\^n\$ (\S+?)\.\n/); return dizaines(+v * PREFIXE[u[0]] / PREFIXE[w[0]] / +v); },
  'Deux boucles et des puissances de 10': (q) => { let x = +q.statement.match(/mettre x à (\d+)/)[1]; for (const m of q.statement.matchAll(/répéter (\d+) fois\s+mettre x à x ([*/]) 10/g)) for (let i = 0; i < +m[1]; i++) x = m[2] === '*' ? x * 10 : x / 10; return ecrire(x); },
  "Combien d'étapes pour dépasser un nombre ?": (q, o) => {
    const s = q.statement, papier = /papier/.test(s), k = papier || /double/.test(s) ? 2 : +s.match(/multiplié par \$(\d)\$/)[1];
    const but = papier ? (() => { const [, n, u] = s.match(/dépasse .*?\$(\d+)\$ (cm|m) \?/); return +n * (u === 'cm' ? 10 : 1000); })() : o.num(s.match(/(?:plus de|dépasser) \$([\d\\,]+)\$/)[1]);
    let x = papier ? 0.1 : 1, n = 0; while (x <= but) { x *= k; n++; } return n;
  },
  'Combien de chiffres a ce nombre ?': (q) => { const [, a, b] = q.statement.match(/2\^\{(\d+)\} \\times 5\^\{(\d+)\}/).map(Number); return String(2n ** BigInt(a) * 5n ** BigInt(b)).length; },
  'Facteur manquant en écriture scientifique': (q) => {
    const [, g, d] = q.statement.match(/\$\$(.*?) \\times N = (.*?)\$\$/), x = val(d) / val(g); let m = x, e = 0;
    while (m >= 10 * (1 - 1e-9)) { m /= 10; e++; } while (m < 1 - 1e-9) { m *= 10; e--; }
    return `${String(Number(m.toPrecision(6))).replace('.', ',')}*10^${e}`;
  },
  'Affirmations sur les grands nombres': (q, o) => o.multi(q, (t) => {
    const s = t.replace(/\\,/g, '').replace(/\{,\}/g, '.'), n = 10 ** +(s.match(/\$10\^(\d)\$/) || [0, 0])[1], fin = +s.match(/\$([\d.]+)(?: \\times 10\^\d)?\$ [^$]*$/)[1];
    const juste = (x) => proche(x, fin, 0.05);
    if (/secondes/.test(s)) return juste(n / 3600 / (/heures/.test(s) ? 1 : /jours/.test(s) ? 24 : /mois/.test(s) ? 24 * 365.25 / 12 : 24 * 365.25));
    if (/feuilles/.test(s)) return juste(n * 0.1 / 1e6);
    if (/pas de/.test(s)) return juste(n * 70 / 1e5);
    if (/gouttes/.test(s)) return juste(n * 0.05 / 1000);
    if (/riz/.test(s)) return juste(n * 0.03 / 1e6);
    if (/fourmis/.test(s)) return juste(n * 3 / 1000 / (/kg/.test(s) ? 1000 : 1));
    const k = +s.match(/\\times 10\^(\d)/)[1]; return juste(70 * 60 * 24 * 365 / 10 ** k);
  })
};

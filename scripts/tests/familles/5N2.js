'use strict';
/** 5N2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (pas à pas, essais, énumération). */
const lab = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/−/g, '-').replace(/\{,\}/g, '.');
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const dol = (s) => [...s.matchAll(/\$(-?\d+(?:\.\d+)?)\$/g)].map((m) => +m[1]);
/** Calcul lu signe par signe : (-3) - (-8) + 2 */
const calc = (t) => { let x = t.replace(/[$\s]/g, '').replace(/−/g, '-').replace(/\{,\}/g, '.'); while (/[()]|--|\+\+|\+-|-\+/.test(x)) x = x.replace(/[()]/g, '').replace(/--|\+\+/g, '+').replace(/\+-|-\+/g, '-'); return (x.match(/[+-]?[\d.]+/g) || []).reduce((s, n) => s + Number(n), 0); };
/** Marche de n pas, un par un */
const marche = (d, n) => { for (let i = 0; i < Math.abs(n); i++) d += n > 0 ? 1 : -1; return d; };

module.exports = {
  'Lire un thermomètre': (q) => { const [bas, haut, g, n, base] = [/de (-?\d+) à/, /à (-?\d+), un/, /tous les (\d+)/, /jusqu'à (\d+)/, /au-dessus de (-?\d+)/].map((r) => +lab(q).match(r)[1]); const r = marche(base * 5, n * g) / 5; return r > bas && r < haut ? r : NaN; },
  'Trajet en ascenseur': (q) => { const d = +lab(q).match(/à l'étage (-?\d+)/)[1], [, m, n] = sans(q).match(/Elle (monte|descend) de \$(\d+)\$/); return marche(d, m === 'monte' ? +n : -n); },
  'Addition lue sur une droite graduée': (q) => { const [, a, c] = lab(q).match(/part de (-?\d+) et arrive à (-?\d+)/).map(Number); return q.options.map((o) => { const [x, y] = nums(o.replace(/\+(\d)/g, '$1')); return x === a && marche(x, y) === c; }); },
  'Comparaisons de relatifs à juger': (q, o) => o.multi(q, (t) => { const [, a, s, b] = t.replace(/\{,\}/g, '.').match(/(-?[\d.]+) (<|>) (-?[\d.]+)/); return s === '>' ? +a - b > 0 : +a - b < 0; }),
  'Signe d\'un résultat, sans calculer': (q, o) => o.multi(q, (t) => calc(t) < 0),
  'Points gagnés ou perdus dans une manche': (q) => { const [a, b] = dol(sans(q)); for (let x = -200; x <= 200; x++) if (a + x === b) return x; return NaN; },
  'Choisir le bon calcul de relatifs': (q) => { // la valeur attendue est cherchée en rejouant l'histoire
    const t = sans(q), [x, y] = dol(t), neg = Math.min(x, y), h = Math.max(x, y); let r;
    if (/avant \?/.test(t)) { r = -100; while (r + h !== neg) r++; } else if (/nouveau score|fait-il alors/.test(t)) r = marche(neg, h); else { r = 0; while (neg + r !== h) r++; }
    return q.options.map((o) => calc(o) === r);
  },
  'Distance entre deux points d\'une droite': (q) => { const [, a, b] = lab(q).match(/abscisse (-?[\d.]+), .*?abscisse (-?[\d.]+)\./).map(Number); let n = 0; while (a + n / 2 < b) n++; return n / 2; },
  'Températures lues sur un graphique': (q) => {
    const V = {}; for (const m of lab(q).matchAll(/À (\d+) h : (-?\d+)/g)) V[m[1]] = +m[2];
    const e = sans(q).match(/entre (\d+) h et (\d+) h/); let [d, f] = e ? [V[e[1]], V[e[2]]] : [Math.min(...Object.values(V)), Math.max(...Object.values(V))], n = 0;
    while (d !== f) { const p = d < f ? 1 : -1; d += p; n += p; } return n;
  },
  'Retrouver la valeur de départ': (q) => { const [p, r, f] = dol(sans(q)); for (let x = -100; x <= 100; x++) if (x - p + r === f) return x; return NaN; },
  'Simplifier une écriture avec des parenthèses': (q) => { const e = calc(q.statement.match(/\$\$(.+?)\$\$/)[1]); return q.options.map((o) => calc(o) === e && !/[()]/.test(o)); },
  'Position d\'un lutin après un programme': (q) => { const [, d, n, p, f] = sans(q).match(/mettre x à (-?\d+)\s+répéter (\d+) fois\s+ajouter (-?\d+) à x\s+ajouter (-?\d+) à x/).map(Number); let x = d; for (let i = 0; i < n; i++) x += p; return x + f; },
  'Deux nombres à deviner': (q) => { const [p, r, S] = dol(sans(q)), C = [[p, r], [p, -r], [-p, r], [-p, -r]].filter(([x, y]) => x + y === S); if (C.length !== 1) return NaN; const [l, h] = C[0].sort((x, y) => x - y); return /moins/.test(q.statement) ? h - l : l; },
  'Trois cartes pour un résultat record': (q) => { const l = nums(q.statement.match(/\$\$(.+?)\$\$/)[1]), R = []; l.forEach((a, i) => l.forEach((b, j) => l.forEach((c, k) => { if (i !== j && j !== k && i !== k) R.push(a + b - c); }))); return /plus grand résultat/.test(q.statement) ? Math.max(...R) : Math.min(...R); },
  'Une longue suite de calculs': (q) => { const t = q.statement.match(/S = \{\} & (.+?) \\\\ & [+-] \\ldots (.+?) \\end/), [a, b] = [t[1], t[2]].map((x) => nums(x.replace(/- (\d)/g, '-$1'))), k = Math.abs(a[0]), fin = Math.abs(b[1]); let S = 0, sg = Math.sign(a[0]); for (let x = k; x <= fin; x += k) { S += sg * x; if (x === fin && sg !== Math.sign(b[1])) return NaN; sg = -sg; } return S; },
  'Une variation effacée': (q) => { const t = sans(q), d = +t.match(/au niveau \$(-?\d+)\$ cm\. Voici/)[1], f = +t.match(/Vendredi soir, l'eau est au niveau \$(-?\d+)\$/)[1], l = [...t.matchAll(/\| \$([+-]\d+)\$ \|/g)].map((m) => +m[1]); if (l.length !== 4) return NaN; for (let x = -60; x <= 60; x++) if (l.reduce((a, b) => a + b, d + x) === f) return x; return NaN; },
  'Le score d\'un quiz': (q) => { const [n, g, p, S] = dol(sans(q)); for (let b = 0; b <= n; b++) if (g * b - p * (n - b) === S) return /de bonnes réponses/.test(q.statement) ? b : n - b; return NaN; }
};

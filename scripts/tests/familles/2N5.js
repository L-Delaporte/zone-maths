'use strict';
/** 2N5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Nombres d'une description de figure, « 1 200 € » compris */
const lus = (t) => [...t.replace(/(\d)\s(?=\d{3})/g, '$1').matchAll(/\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(',', '.')));

module.exports = {
  // on essaie les coefficients de centième en centième, jusqu'à atteindre l'arrivée
  'Coefficient lu sur un schéma': (q) => { const [d, a] = lus(label(q)); let k = 0; while (d * k < 100 * a) k++; return d * k === 100 * a ? k / 100 : NaN; },
  // on agrandit le tout jusqu'à ce que sa partie soit la bonne
  'Retrouver le tout': (q, o) => { const [, n] = o.grab(q.statement, /\$([\d\\,]+)\$/), [p, v] = lus(label(q)); if (o.num(n) !== v) return NaN; let N = v; while (N * p < 100 * v) N++; return N; },
  // sur 1 000 au lieu de d
  'Une fraction en pourcentage': (q, o) => { const [, n, d] = o.grab(q.statement, /\$(\d+)\$ [^$]*\$(\d+)\$/).map(Number); return n * (1000 / d) / 10; },
  // une évolution se reconnaît au verbe ou au nom qui précède « de … % », ou à « en plus »
  'Proportion ou évolution ?': (q, o) => { const ev = /exprime-t-il une évolution/.test(q.statement); return o.multi(q, (t) => /(baissé|diminué|progressé|réduite|remise) de \$|en plus/.test(t) === ev); },
  // la bonne valeur est celle qui vérifie l'évolution : on la cherche de proche en proche, puis on calcule chaque choix
  'Choisir le calcul': (q, o) => {
    const s = q.statement, v = o.num(o.grab(s, /\$([\d\\,]+)\$ (?:€|habitants|abonnés)|compt(?:e|ait) \$([\d\\,]+)\$/).slice(1).find(Boolean)), p = Number(o.grab(s, /\$(\d+)\\,\\%/)[1]) * (/augment|hausse/.test(s) ? 1 : -1), ensuite = (x) => (100 * x + p * x) / 100;
    let bon; if (/avant\*\*/.test(s)) { bon = 1; while (Math.abs(ensuite(bon) - v) > 1e-9 && bon < 1e5) bon++; } else bon = ensuite(v);
    return q.options.map((t) => { const [, x, op, y] = t.match(/\$([\d\\,{}]+) (\\div|\\times) ([\d\\,{}]+)\$/); return Math.abs((op === '\\div' ? o.num(x) / o.num(y) : o.num(x) * o.num(y)) - bon) < 1e-6; });
  },
  'Points ou pourcentage ?': (q, o) => { const [, a, b] = o.grab(q.statement, /passe de \$(\d+)\\,\\%\$ à \$(\d+)/).map(Number); return Math.abs(100 * b / a - 100); },
  // une hausse l'emporte sur une autre si a'/a > b'/b, comparé par produits en croix sur les hauteurs du diagramme
  'La plus forte hausse en pourcentage': (q) => {
    const B = [...label(q).matchAll(/(20\d\d) (\d+)/g)].map((m) => [m[1], +m[2]]), H = B.slice(1).map(([y, v], i) => [B[i][0], y, B[i][1], v]);
    const [[x, y]] = H.filter(([, , d, a]) => H.every(([, , e, b]) => a * e >= b * d)); return q.options.map((t) => t === `De ${x} à ${y}`);
  },
  // le programme de l'énoncé est exécuté ligne à ligne, en entiers (dix-millionièmes)
  "Lire une boucle Python d'évolutions": (q, o) => {
    const code = o.grab(q.statement, /```python\n([\s\S]*?)```/)[1], [, d, n] = o.grab(q.statement, /l'appel `\w+\((\d+), (\d+)\)`/), F = [...code.matchAll(/ = \w+ \* ([\d.]+)/g)].map((m) => Math.round(m[1] * 100));
    let x = Number(d), q0 = 1; for (let k = 0; k < n; k++) for (const f of F) { x *= f; q0 *= 100; } return x / q0;
  },
  // sur 1 000 individus : combien dans chaque groupe ?
  'Retrouver la proportion qui manque': (q, o) => { const [, p, y] = o.grab(q.statement, /\$(\d+)\\,\\%\$[\s\S]*?\$([\d{},]+)\\,\\%\$/), G = o.num(p) * 10, S = o.num(y) * 10; let x = 0; while (x * G < S * 100 - 1e-9) x += 0.5; return x; },
  // avec un prix de 7 € : on compare les deux prix d'une unité
  'Même prix, paquet plus petit': (q, o) => { const [a, b] = [...q.statement.matchAll(/\$([\d\\,]+)\$ (?:g|mL|cL)/g)].map((m) => o.num(m[1])); return 100 * (7 / b - 7 / a) / (7 / a); },
  // on retire l'eau par pas de 100 g, jusqu'à ce qu'elle ne représente plus que la part annoncée
  'Sécher des fruits': (q, o) => { const [x, y] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), m = +o.grab(q.statement, /\$(\d+)\$ kg/)[1]; let g = 10 * m, eau = g * x / 100; while (eau / g > y / 100 + 1e-9) { g--; eau--; } return g / 10; },
  // on essaie les taux un par un, sur deux années
  'Deux évolutions identiques à retrouver': (q, o) => { const [, a, b] = o.grab(q.statement, /passe de \$([\d\\,]+)\$ à \$([\d\\,]+)\$/).map((x, i) => (i ? o.num(x) : x)), s = /La hausse/.test(q.statement) ? 1 : -1; let t = 0; while (t < 100 && Math.abs(a * (100 + s * t) * (100 + s * t) - 10000 * b) > 1e-6) t++; return t; },
  // un rectangle de 100 sur 100
  "L'aire d'un rectangle modifié": (q) => { const [x, y] = [...label(q).matchAll(/([+-]) (\d+) %/g)].map((m) => (m[1] === '-' ? -m[2] : +m[2])), A = (100 + x) * (100 + y); return /aire augmente/.test(q.statement) === A > 10000 ? Math.abs(A - 10000) / 100 : NaN; },
  'Une remise sur un seul article': (q, o) => { const p = +o.grab(q.statement, /-(\d+)\\,\\%/)[1], [a, b] = [...q.statement.matchAll(/\$(\d+)\$ €/g)].map((m) => +m[1]), paye = Math.max(a, b) + Math.min(a, b) * (100 - p) / 100; return 100 - 100 * paye / (a + b); }
};

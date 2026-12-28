'use strict';
/** 5D1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const nombres = (s) => (s.replace(/\\[,;]/g, '').replace(/\{,\}/g, '.').match(/\d+(\.\d+)?/g) || []).map(Number);
/** « Nom : 12 … » dans une description ou un choix */
const paires = (s) => [...s.matchAll(/([^.;:,]+?)\s: (\d+)/g)].map((m) => [m[1].trim(), +m[2]]);
const cite = (q) => texte(q).match(/« ([^»]+) »/g).map((x) => x.slice(2, -2));

module.exports = {
  // on déplace un cube à la fois, de la plus haute tour vers la plus basse
  'Égaliser des tours de cubes': (q) => { const v = paires(label(q)).map((x) => x[1]); while (Math.max(...v) > Math.min(...v)) { v[v.indexOf(Math.max(...v))]--; v[v.indexOf(Math.min(...v))]++; } return v[0]; },
  'Compter dans une liste de réponses': (q) => { const l = texte(q).split('\n\n')[1].replace(/\.$/, '').split(', '), [m] = cite(q); return l.filter((x) => x === m).length; },
  'Une part lue sur un disque partagé': (q) => { const p = paires(label(q)), n = p.reduce((s, x) => s + x[1], 0), k = p.find((x) => x[0] === cite(q)[0])[1]; let pc = 0; while (pc * n < 100 * k) pc++; return pc; },
  // chaque choix : rapports entre effectifs comparés aux rapports entre angles
  'Quels effectifs pour ce diagramme circulaire': (q) => { const A = Object.fromEntries(paires(label(q))); return q.options.map((t) => { const p = paires(t); return p.length === 4 && p.every(([n, e]) => e * A[p[0][0]] === p[0][1] * A[n]); }); },
  'Deux groupes : où la part est-elle la plus grande': (q) => { const [n1, e1, n2, e2] = [...texte(q).matchAll(/compte \$(\d+)\$ .*?dont \$(\d+)\$/g)].flatMap((m) => [+m[1], +m[2]]), [e, n] = e1 * n2 > e2 * n1 ? [e1, n1] : [e2, n2]; let p = 0; while (p * n < 100 * e) p++; return p; },
  'Quel nombre peut être la moyenne': (q) => { const v = nombres(q.statement.match(/: \$([^$]*)\$/)[1]); return q.options.map((t) => { const x = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return x > Math.min(...v) && x < Math.max(...v); }); },
  // essais successifs du total
  "Retrouver l'effectif total": (q) => { const [e, p] = nombres(q.statement.match(/\$[\d\\,]+\$ (?=adhérents|élèves|livres|spectateurs)/)[0] + q.statement.match(/\$\d+\\,\\%/)[0]); let n = 1; while (n * p < 100 * e) n++; return n; },
  // les trois fréquences justes laissent la quatrième
  'Contrôler un tableau de fréquences': (q) => {
    const N = +q.statement.match(/auprès de \$(\d+)\$/)[1], ligne = (k) => nombres(q.statement.split('\n').find((l) => l.includes(`| ${k}`)).replace(/\\%/g, ''));
    const e = ligne('Effectif'), f = ligne('Fréquence'), ko = e.map((x, i) => i).filter((i) => f[i] * N !== 100 * e[i]);
    if (ko.length !== 1) throw new Error('il faut une seule fréquence fausse');
    return 100 - f.reduce((s, x, i) => s + (i === ko[0] ? 0 : x), 0);
  },
  'Vrai ou faux sur un diagramme en barres': (q, o) => {
    const V = {}; for (const m of label(q).split(' : ').pop().matchAll(/([^,.]+?) (\d+)(?=[,.])/g)) V[m[1].trim()] = +m[2];
    const S = Object.values(V).reduce((s, x) => s + x, 0);
    return o.multi(q, (t) => {
      const [a, b] = (t.match(/« ([^»]+) »/g) || []).map((x) => V[x.slice(2, -2)]), [n] = nombres(t);
      return /^Il y a/.test(t) ? n === S : /double/.test(t) ? a === b + b : /triple/.test(t) ? a === b + b + b : /moitié/.test(t) ? a > S - a : /de plus/.test(t) ? b + n === a : /fréquence/.test(t) ? n * S === 100 * a : NaN;
    });
  },
  'Un secteur connu pour trouver les autres': (q) => { const A = Object.fromEntries(paires(label(q))), [x, y] = cite(q), e = +texte(q).match(/représente \$(\d+)\$/)[1], a = /en tout/.test(q.statement) ? 360 : A[y]; let n = 0; while (n * A[x] < a * e) n++; return n; },
  // on écrit la liste, puis on cherche la valeur commune qui a la même somme
  'Une valeur de plus dans une moyenne': (q) => {
    const s = texte(q), n = +s.match(/[Pp]endant \$(\d+)\$/)[1], m = +s.match(/en moyenne \$(\d+)\$/)[1], x = +s.match(/(?:marque|dure|reçoit) \$(\d+)\$/)[1], l = [...Array(n).fill(m), x];
    let r = 0; while (l.reduce((t, v) => t + v - r, 0) > 0) r++; return r;
  },
  'Réunir deux groupes : la fréquence du tout': (q) => { const [n1, p1, n2, p2] = [...q.statement.matchAll(/il y a \$(\d+)\$ .*?\$(\d+)\\,\\%/g)].flatMap((m) => [+m[1], +m[2]]); let r = 0; while (n1 * (p1 - r) + n2 * (p2 - r) > 0) r++; return r; }
};

'use strict';
/**
 * 5N1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur.
 * Un calcul est effectué comme au tableau : on remplace une opération à la fois par son résultat, et on note chaque opération.
 */
const clair = (s) => s.replace(/\$/g, '').replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/');
const jetons = (s) => clair(s).match(/\d+(\.\d+)?|[-+*/()]/g).map((x) => (/\d/.test(x) ? Number(x) : x));
const op = (a, s, b) => (s === '+' ? a + b : s === '-' ? a - b : s === '*' ? a * b : a / b);
/** Étapes du calcul, dans l'ordre : [[a, signe, b, résultat], …] */
function etapes(s) {
  let J = jetons(s); const E = [];
  while (J.length > 1) {
    let i = 0, j = J.length; const f = J.indexOf(')');
    if (f >= 0) { j = f; i = J.lastIndexOf('(', f) + 1; }
    const L = J.slice(i, j);
    if (L.length === 1) { J = [...J.slice(0, i - 1), L[0], ...J.slice(j + 1)]; continue; }
    let k = L.findIndex((x) => x === '*' || x === '/'); if (k < 0) k = 1;
    const v = op(L[k - 1], L[k], L[k + 1]); E.push([L[k - 1], L[k], L[k + 1], v]);
    J = [...J.slice(0, i + k - 1), v, ...J.slice(i + k + 2)];
  }
  E.valeur = J[0]; return E;
}
const vaut = (s) => etapes(s).valeur;
const pareil = (a, b) => Math.abs(a - b) < 1e-6;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, '\'');
const N = (s) => (clair(s).match(/\d+(\.\d+)?/g) || []).map(Number);
const display = (q) => q.statement.match(/\$\$([^$]*)\$\$/)[1].replace(/^A = /, '');
/** Valeur d'une phrase « la somme de … et du … », lue de gauche à droite */
function phrase(s) {
  const M = s.replace(/\$/g, '').toLowerCase().match(/somme|différence|produit|quotient|\d+/g); let i = 0;
  const lis = () => { const m = M[i++]; if (/\d/.test(m)) return Number(m); const a = lis(), b = lis(); return { somme: a + b, différence: a - b, produit: a * b, quotient: a / b }[m]; };
  return lis();
}

module.exports = {
  "Lire l'arbre d'un calcul": (q) => {
    const R = {}; let der = 0; for (const [, k, a, s, b] of label(q).matchAll(/Case (\d) : (case \d|\d+) (\S) (case \d|\d+)\./g)) { const v = (x) => (/case/.test(x) ? R[x.slice(5)] : Number(x)); der = R[k] = op(v(a), { '×': '*', '÷': '/' }[s] || s, v(b)); }
    return q.options.map((x) => pareil(vaut(x), der));
  },
  'Quelle opération faire en premier ?': (q) => { const [e] = etapes(display(q)); return q.options.map((x) => jetons(x).join() === e.slice(0, 3).join()); },
  'Quel calcul pour cette situation ?': (q) => {
    const s = q.statement, n = N(s.replace(/\*\*/g, '')); let r = 0;
    if (/une boisson/.test(s)) for (let i = 0; i < n[0]; i++) r += n[1] + n[2];
    else if (/pop-corn/.test(s)) { r = n[2]; for (let i = 0; i < n[0]; i++) r += n[1]; }
    else if (/livres/.test(s)) { r = n[0]; for (let i = 0; i < n[1]; i++) r -= n[2]; }
    else if (/images/.test(s)) { while (r * n[2] + n[1] < n[0]) r++; }
    else if (/filets/.test(s)) { while (r * n[2] < n[0] + n[1]) r++; }
    else { r = n[0]; for (let i = 0; i < n[2]; i++) r += n[1]; }
    return q.options.map((x) => pareil(vaut(x), r));
  },
  'De gauche à droite': (q) => { const J = jetons(display(q)); let v = J[0]; for (let i = 1; i < J.length; i += 2) v = op(v, J[i], J[i + 1]); return v; },
  'Quelle histoire pour ce calcul ?': (q) => {
    const but = vaut(display(q));
    return q.options.map((t) => {
      const n = N(t); let r = 0; const seul = /seule? /.test(t), total = /sur le total/.test(t), chacun = /Chacun a une réduction/.test(t);
      for (let i = 0; i < n[0]; i++) r += n[1] + (seul || total ? 0 : chacun ? -n[2] : n[2]);
      return pareil(r + (seul ? n[2] : total ? -n[2] : 0), but);
    });
  },
  'Quelle phrase décrit ce calcul ?': (q) => { const v = vaut(q.statement.match(/le calcul \$([^$]*)\$/)[1]); return q.options.map((x) => pareil(phrase(x), v)); },
  'Traduire un programme de calcul': (q) => {
    let v = 0; for (const l of q.statement.split('\n').filter((x) => /^- /.test(x))) { const [n] = N(l); v = /Choisir/.test(l) ? n : /Ajouter/.test(l) ? v + n : /Soustraire/.test(l) ? v - n : v * n; }
    return q.options.map((x) => pareil(vaut(x), v));
  },
  'Corriger un calcul fait avec un nombre rond': (q) => { const a = N(q.statement); return Math.abs(a[0] * a[1] - a[a.length - 1]); },
  'Des parenthèses utiles ou inutiles ?': (q, o) => o.multi(q, (t) => pareil(vaut(t), vaut(t.replace(/[()]/g, '')))),
  'Que représente ce morceau de calcul ?': (q) => {
    // valeur du morceau, comparée à la quantité que chaque choix désigne dans l'histoire
    const m = q.statement.match(/le morceau \$([^$]*)\$/), v = vaut(m ? m[1] : display(q)), n = N(q.statement.split('On écrit')[0]);
    const Q = /maillots/.test(q.statement) ? { 'tous les maillots': n[1] * n[2], 'tous les ballons': n[3] * n[4], 'dépense totale': n[1] * n[2] + n[3] * n[4], 'qui reste au club': n[0] - n[1] * n[2] - n[3] * n[4] }
      : /château/.test(q.statement) ? { 'toutes les entrées': n[0] * n[2], 'prix total': n[1] + n[0] * n[2], 'sortie pour un élève': n[1] / n[0] + n[2], 'car pour un élève': n[1] / n[0] }
        : { 'dans une rangée': n[1] + n[2], 'mis en terre': n[0] * n[1] + n[0] * n[2], 'qui restent': n[0] * n[1] + n[0] * n[2] - n[3], 'salades mises en terre': n[0] * n[1] };
    return q.options.map((x) => pareil(Q[Object.keys(Q).find((k) => x.includes(k))], v));
  },
  'Remonter un programme de calcul': (q) => {
    const L = label(q), E = [...L.split('Étapes : ')[1].split('. Résultat')[0].matchAll(/([−+×÷]) (\d+)/g)], R = Number(L.match(/Résultat : (\d+)/)[1]);
    for (let x = 0; x < 500; x++) if (pareil(E.reduce((v, [, s, a]) => op(v, { '−': '-', '×': '*', '÷': '/' }[s] || s, Number(a)), x), R)) return x;
    return NaN;
  },
  'Quel résultat est possible ?': (q) => { const v = vaut(display(q)); return q.options.map((x) => pareil(N(x)[0], v)); },
  'Le plus grand ou le plus petit résultat': (q) => {
    const n = N(q.statement.split('On utilise')[0]), s = /le signe \$([-+])\$/.exec(q.statement)[1], V = [];
    for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) for (const k of [0, 1, 2]) if (i !== j && j !== k && i !== k) for (const [p, r] of [[s, '*'], ['*', s]]) V.push(op(op(n[i], p, n[j]), r, n[k]), op(n[i], p, op(n[j], r, n[k])));
    return /plus \*\*petit\*\*/.test(q.statement) ? Math.min(...V) : Math.max(...V);
  },
  'Deux programmes, un nombre inconnu': (q) => { const [a, b, b2, c] = N(q.statement), E = [0, 1, 7, 100].map((x) => Math.abs((x + a) * b - (x * b2 + c))); return E.every((e) => e === E[0]) ? E[0] : NaN; },
  'Un motif de perles': (q) => {
    const p = label(q).match(/ordre : ([RB, ]+)/)[1].match(/[RB]/g), k = p.length / 2, n = Number(q.statement.match(/On enfile \$(\d+)\$/)[1]), c = /\*\*rouges\*\*/.test(q.statement) ? 'R' : 'B'; let s = 0;
    for (let i = 0; i < n; i++) if (p[i % k] === c) s++; return s;
  }
};

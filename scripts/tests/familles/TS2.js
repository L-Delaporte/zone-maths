'use strict';
/** TS2 : chaque réponse est retrouvée d'après le seul énoncé affiché. Les lois de sommes sont construites variable par variable, les seuils cherchés un entier après l'autre. */
const v = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(',', '.').replace(/−/g, '-'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const ar = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
const txt = (x, d) => String(ar(x, d)).replace('.', ',');
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const irr = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
const NB = '\\$(-?[\\d{},\\\\]+)';
/** Nombres entre dollars qui suivent un texte */
const pris = (s, ...l) => l.map((t) => { const m = s.match(new RegExp(t.replace('#', NB))); if (!m) throw new Error(`énoncé non lu : ${t}`); return v(m[1]); });
/** Loi : Map valeur → probabilité ; somme de variables indépendantes par convolution */
const plus = (A, B) => { const C = new Map(); for (const [x, p] of A) for (const [y, q] of B) { const z = ar(x + y, 8); C.set(z, (C.get(z) || 0) + p * q); } return C; };
const fois = (A, n) => { let S = new Map([[0, 1]]); for (let i = 0; i < n; i++) S = plus(S, A); return S; };
const esp = (A) => [...A].reduce((s, [x, p]) => s + x * p, 0);
const va = (A) => { const m = esp(A); return [...A].reduce((s, [x, p]) => s + p * (x - m) ** 2, 0); };
/** Variable à deux valeurs, d'espérance m et d'écart type s */
const deux = (m, s) => new Map([[m - s, 0.5], [m + s, 0.5]]);
/** Suites de n résultats équiprobables parmi f : nombre moyen de fenêtres de longueur l qui conviennent */
const fenetres = (n, f, l, ok) => { let N = 0; const S = []; const rec = (w) => { if (w.length === l) return void (S.push(ok(w) ? 1 : 0)); for (let i = 1; i <= f; i++) rec([...w, i]); }; rec([]); for (let d = 0; d + l <= n; d++) N += S.reduce((a, b) => a + b, 0); return [N, S.length]; };
/** Exemples de lois (X, Y) sur un même univers, pour éprouver une égalité ; ind : indépendantes */
const U = [[[1, 0, 0.25], [1, 3, 0.25], [4, 0, 0.25], [4, 3, 0.25]], [[2, 1, 0.4], [2, 6, 0.1], [5, 1, 0.4], [5, 6, 0.1]]], LIE = [[[1, 1, 0.5], [4, 4, 0.5]], [[0, 5, 0.3], [2, 3, 0.7]], [[1, 0, 0.5], [2, 3, 0.2], [6, 1, 0.3]]];
const EE = (u, f) => u.reduce((s, [x, y, p]) => s + p * f(x, y), 0), VV = (u, f) => { const m = EE(u, f); return EE(u, (x, y) => (f(x, y) - m) ** 2); };
const calc = (e, u) => {
  const j = e.replace(/\\sigma/g, 'σ').replace(/\s/g, ''); let t = 0;
  for (const [, sg, c, op, arg] of j.matchAll(/([+-]?)(\d*)([EVσ])\(([^)]*)\)/g)) {
    const m = arg.match(/^(-?\d*)X(?:([+-])(\d*)(Y?))?$/); if (!m) throw new Error('expression : ' + arg);
    const co = (x) => (x === '' ? 1 : x === '-' ? -1 : +x), g = (x, y) => co(m[1]) * x + (m[2] ? (m[2] === '-' ? -1 : 1) * (m[4] ? co(m[3]) * y : +m[3]) : 0);
    t += (sg === '-' ? -1 : 1) * co(c) * (op === 'E' ? EE(u, g) : op === 'V' ? VV(u, g) : Math.sqrt(VV(u, g)));
  }
  const k = j.match(/\)([+-]\d+)$/); return t + (k ? +k[1] : 0);
};
const calcY = (e, u) => calc(e.replace(/([EV]|\\sigma)\(Y\)/g, '$1(0X + Y)'), u);

module.exports = {
  'Traduire une situation par une somme': (q) => {
    const s = q.statement, bask = /basket/.test(s), n = pris(s, bask ? 'tire #' : /savons/.test(s) ? 'contient #' : /foraine/.test(s) ? 'gratuitement #' : 'On joue #')[0];
    const X = Array.from({ length: n }, (_, i) => (bask ? (i % 3 === 0 ? 1 : 0) : 7 + i * i % 5)), S = X.reduce((a, b) => a + b, 0), c = bask ? 0 : pris(s, /savons/.test(s) ? 'emballage de #' : 'on paie #|On paie #'.split('|')[/On paie/.test(s) ? 1 : 0])[0];
    const vrai = /ratés/.test(s) ? X.filter((x) => !x).length : /fréquence/.test(s) || /masse moyenne/.test(s) ? S / n : /savons/.test(s) ? S + c : /foraine/.test(s) ? S - c : X.reduce((a, x) => a + x - c, 0);
    return q.options.map((o) => {
      let e = o.replace(/\$/g, '').replace(/X_1 \+ \\dots \+ X_\{\d+\}/g, S).replace(/(\d+)X_1/g, (_, k) => k * X[0]).replace(/X_1/g, X[0]).replace(/\\dfrac\{([^{}]*)\}\{(\d+)\}/, (_, a, b) => a.split('+').reduce((x, y) => x + +y, 0) / b).replace(/[()\s]/g, '');
      const val = [...e.matchAll(/([+-]?)([\d.]+)/g)].reduce((x, [, g, y]) => x + (g === '-' ? -1 : 1) * y, 0); return Math.abs(val - vrai) < 1e-9;
    });
  },
  'Traduire un écart à l\'espérance': (q) => {
    const cond = (t) => { const s = t.replace(/\\leq?/g, '<=').replace(/\\geq?/g, '>=').replace(/\$/g, ''); const cmp = (a, o, b) => ({ '<': a < b, '<=': a <= b, '>': a > b, '>=': a >= b }[o]); return (x) => s.split(' ou ').some((p) => {
      let m = p.match(/^\s*(-?\d+) (<=?) X (<=?) (-?\d+)/); if (m) return cmp(+m[1], m[2], x) && cmp(x, m[3], +m[4]);
      m = p.match(/^\s*(\|?)X(?: - (\d+))?(\|?) (<=?|>=?) (-?\d+)/); if (!m) throw new Error('condition : ' + p); const y = x - (m[2] || 0); return cmp(m[1] ? Math.abs(y) : y, m[4], +m[5]); }); };
    const f = cond(q.statement.match(/équivalente à \$([^$]*)\$/)[1]); return q.options.map((o) => { const g = cond(o); for (let x = -200; x <= 300; x += 0.5) if (f(x) !== g(x)) return false; return true; });
  },
  'Associer une dispersion à une taille d\'échantillon': (q) => {
    const e = [...label(q).matchAll(/moyennes, de ([\d,]+) à ([\d,]+?)(?=\.|$)/g)].map((m) => v(m[2]) - v(m[1])), n = q.statement.match(/valeur de \$n\$ : \$(\d+)\$, \$(\d+)\$ et \$(\d+)\$/).slice(1).map(Number).sort((a, b) => b - a);
    const o = e.map((x) => n[e.filter((y) => y < x).length]); return q.options.map((t) => t.match(/\d+/g).map(Number).join() === o.join());
  },
  'Espérance d\'un total en situation': (q) => { const s = q.statement, x = [...s.matchAll(/\$(-?[\d{},\\]+)\$/g)].map((m) => v(m[1])), [c, k, m, a, b] = x; let t = /entrée déduite/.test(s) ? -c : c; for (let i = 0; i < k; i++) t += a; for (let i = 0; i < m; i++) t += b; return txt(t); },
  'Somme ou moyenne d\'un échantillon ?': (q) => {
    const s = q.statement, [m, V, n] = pris(s, 'espérance #', 'variance #', 'échantillon de #'), S = fois(deux(m, Math.sqrt(V)), n), w = s.match(/Calculer \$([EV]\([SM]\))\$/)[1];
    return txt({ 'E(S)': esp(S), 'V(S)': va(S), 'V(M)': va(new Map([...S].map(([x, p]) => [x / n, p]))) }[w], 4);
  },
  'Écart type d\'une somme ou d\'une différence': (q) => { const s = q.statement, x = [...s.matchAll(/\$([\d{},]+)\$/g)].map((m) => v(m[1])).filter((y) => y !== 800), g = /différence/.test(s) ? -1 : 1, B = new Map([...deux(3, x[1])].map(([y, p]) => [g * y, p])); if (x.length !== 2) throw new Error('deux écarts types attendus'); return txt(Math.sqrt(va(plus(deux(50, x[0]), B))), 3); },
  'Vrai avec ou sans indépendance ?': (q, o) => o.multi(q, (t) => { const [a, b] = t.match(/\$([^$]*=[^$]*)\$/)[1].split('=').map((x) => x.trim()); return (/Si \$X\$/.test(t) ? U : [...U, ...LIE]).every((u) => Math.abs(calcY(a, u) - calcY(b, u)) < 1e-9); }),
  'Retrouver la taille d\'un échantillon': (q) => { const s = q.statement, [a] = pris(s, 'écart type #'), [b] = pris(s.split('Cette moyenne').pop().split(/masse totale|durée totale/).pop(), 'écart type #'), moy = /Cette moyenne/.test(s); for (let n = 1; n < 1000; n++) { const V = n * a * a; if (Math.abs((moy ? V / n / n : V) - b * b) < 1e-7) return String(n); } throw new Error('n introuvable'); },
  'Variance d\'un gain total': (q) => { const l = q.statement.split('\n').filter((x) => /^\| \$/.test(x)).map((x) => [...x.matchAll(/\$(-?[\d{},]+)\$/g)].map((m) => v(m[1]))), [n] = pris(q.statement, 'On joue #'); return txt(va(fois(new Map(l[0].map((x, i) => [x, l[1][i]])), n)), 3); },
  // une affirmation est garantie si elle est vraie pour toutes les lois possibles : on cherche des contre-exemples parmi des lois à trois valeurs
  'Que garantit l\'inégalité ?': (q, o) => {
    const [m, s] = pris(q.statement, 'espérance #', 'écart type #'), lois = [];
    for (const k of [1, 1.3, 2, 2.6, 4, 5, 10, 10.5]) { lois.push(new Map([[m - k * s, 1 / (2 * k * k)], [m, 1 - 1 / (k * k)], [m + k * s, 1 / (2 * k * k)]])); for (const g of [1, -1]) { const p = 1 / (1 + k * k); lois.push(new Map([[m + g * k * s, p], [m - g * s / k, 1 - p]])); } }
    const pr = (A, f) => [...A].reduce((t, [x, p]) => t + (f(x) ? p : 0), 0), e = 1e-9;
    return o.multi(q, (t) => {
      const x = [...t.matchAll(/(-?\d[\d{},\\]*)/g)].map((y) => v(y[1])).filter((y) => Number.isFinite(y));
      const ev = /strictement entre/.test(t) ? (y) => y > x[0] + e && y < x[1] - e : /s'écarte/.test(t) ? (y) => Math.abs(y - x[0]) >= x[1] - e : /\\ge/.test(t) ? (y) => y >= x[0] - e : /\\le/.test(t) ? (y) => y <= x[0] + e : (y) => y > x[0] + e;
      const p = x[x.length - 1]; return lois.every((A) => { const P = pr(A, ev); return /impossible/.test(t) ? P < e : /au moins \$0/.test(t.split('probabilité').pop()) ? P >= p - e : /au plus/.test(t) ? P <= p + e : Math.abs(P - p) < e; });
    });
  },
  'Première ligne fausse : inégalité de concentration': (q) => {
    const s = q.statement, [e, n] = pris(s, 'écart type #', 'échantillon de #'), l = s.split('**Ligne ').slice(1), fin = (t) => v(t.match(/= ([\d{},]+)\$\./)[1]), V = fin(l[0]), VM = fin(l[1]), d = v(l[2].match(/\\ge ([\d{},]+)\)/)[1]), B = fin(l[2]);
    if (Math.abs(V - e * e) > 1e-9) return '1'; if (Math.abs(VM * n - V) > 1e-9) return '2'; if (Math.abs(B * d * d - VM) > 1e-9) return '3'; if (/\\le 1 -/.test(l[3])) return '4'; throw new Error('aucune ligne fausse');
  },
  'Prévoir le résultat d\'une simulation': (q) => {
    const s = q.statement, [, a, b] = s.match(/s \+ choice\(\[(\d+), (\d+)\]\)/).map(Number), n = +s.match(/for i in range\((\d+)\)/)[1], M = new Map([...fois(new Map([[a, 0.5], [b, 0.5]]), n)].map(([x, p]) => [x / n, p])), c = s.match(/moyenne\(\) - (\d+)\)\*\*2/);
    let r = c ? [...M].reduce((t, [x, p]) => t + p * (x - c[1]) ** 2, 0) : esp(M); if (/print\(sqrt/.test(s)) r = Math.sqrt(r);
    const D = q.options.map((o) => Math.abs(v(o.replace(/\$/g, '')) - r)); return D.map((x) => x === Math.min(...D));
  },
  'Combien d\'essais prévoir ?': (q) => {
    const s = q.statement, d = v(s.match(/strictement inférieur à \$([\d{},]+)\$/)[1]), c = +s.match(/au moins \$(\d+)\\,\\%/)[1], ent = (x) => BigInt(Math.round(x * 1000)); // tout en millièmes
    const V = /proportion/.test(s) ? 250000n : ent(pris(s, 'écart type #')[0]) ** 2n, D = ent(d) ** 2n; let n = 1n; while (V * 100n > n * D * BigInt(100 - c)) n++; return String(n);
  },
  'Améliorer la précision': (q) => { const s = q.statement, m = [...s.matchAll(/\\ge ([\d{},]+)\) \\le ([\d{},]+)\$/g)].map((x) => [v(x[1]), v(x[2])]), n = v(s.match(/condition \$n \\ge ([\d,\\]+)\$/)[1]), V = n * m[0][1] * m[0][0] ** 2; let k = 1; while (V / (k * m[1][0] ** 2) > m[1][1] + 1e-10) k++; return String(k); },
  'Majorer un risque d\'un seul côté': (q) => {
    const s = q.statement, jeu = /Un jeu est/.test(s), [n] = pris(s, jeu ? 'On joue #' : /avion/.test(s) ? 'emporte #' : 'corrige #'), [m, e] = jeu || /avion/.test(s) ? pris(s, 'espérance #', 'écart type #') : pris(s, 'moyenne #', 'écart type de #'), S = fois(deux(m, e), n), lim = jeu ? 0 : pris(s, /avion/.test(s) ? 'à partir de #' : 'atteint #')[0];
    return txt(va(S) / (lim - esp(S)) ** 2, 4);
  },
  'Démonstration à remettre dans l\'ordre': (q, o) => (/loi des grands nombres/.test(q.statement) ? o.ordre(q, [/^Les variables de/, /^On divise \$S_n/, /^Avec cette variance/, /^Le majorant obtenu/, /^La probabilité est/]) : /binom|mathcal\{B\}/.test(q.statement) ? o.ordre(q, [/^On écrit \$X =/, /^Chaque/, /^De ces deux/, /^Les épreuves/, /^Cette somme de/]) : o.ordre(q, [/^On écrit \$V/, /^Parmi/, /^Dans chaque/, /^Cette somme des/, /^On divise/])),
  'Tout miser ou partager le risque ?': (q) => { const s = q.statement, [e] = pris(s, 'écart type #'), n = +s.match(/\$(\d+)X\$/)[1], A = new Map([...deux(1, e)].map(([x, p]) => [n * x, p])); return txt(Math.sqrt(va(A)) - Math.sqrt(va(fois(deux(1, e), n))), 4); },
  'Compter sans connaître la loi': (q) => {
    const s = q.statement, n = +s.match(/\$(\d+)\$/)[1];
    if (/élèves/.test(s)) { let N = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) N += 10; return irr(N, 100); }
    const [N, D] = /le contraire/.test(s) ? fenetres(n, 2, 2, ([a, b]) => a !== b) : /trois lancers/.test(s) ? fenetres(n, 2, 3, (w) => w.every((x) => x === 1)) : /pile, pile/.test(s) ? fenetres(n, 2, 2, ([a, b]) => a + b === 2) : /le même/.test(s) ? fenetres(n, 6, 2, ([a, b]) => a === b) : fenetres(n, 6, 2, ([a, b]) => b > a);
    return irr(N, D);
  }
};

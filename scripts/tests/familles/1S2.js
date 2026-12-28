'use strict';
/** 1S2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération, exécution, balayage). */
const num = (s) => Number(String(s).replace(/\\,|[$\s]/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace('−', '-'));
const net = (x) => Math.round(x * 1e6) / 1e6;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const rang = (n) => [...Array(n).keys()].map((i) => i + 1);
/** Lignes de données du premier tableau */
const lignes = (s) => s.split('\n').filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+$/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const loi = (s) => { const [x, p] = lignes(s); return x.slice(1).map((v, i) => [num(v), /^\$[pq]\$$/.test(p[i + 1]) ? p[i + 1][1] : num(p[i + 1])]); };
const moyenne = (l) => l.reduce((s, [x, p]) => s + x * p, 0);
/** Dispersion par les écarts à la moyenne, sans la formule de König-Huygens */
const variance = (l) => { const m = moyenne(l); return l.reduce((s, [x, p]) => s + (x - m) * (x - m) * p, 0); };
const proche = (a, b, e = 1e-6) => Math.abs(a - b) < e;
/** Traduit un petit programme Python (affectations, boucle for, test if, print) et l'exécute */
const executer = (code) => {
  let js = 'const range = (n) => [...Array(n).keys()]; let sortie; ', piles = [0];
  code.split('\n').filter((l) => l.trim()).forEach((l) => {
    const d = l.match(/^ */)[0].length; while (d < piles[piles.length - 1]) { js += '} '; piles.pop(); }
    if (d > piles[piles.length - 1]) piles.push(d);
    const t = l.trim(), boucle = t.match(/^for (\w+) in (.+):$/), test = t.match(/^if (.+):$/), print = t.match(/^print\((.+)\)$/);
    js += boucle ? `for (const ${boucle[1]} of ${boucle[2]}) { ` : test ? `if (${test[1]}) { ` : print ? `sortie = ${print[1]}; ` : `var ${t}; `;
  });
  return new Function(`${js}${'} '.repeat(piles.length - 1)}return sortie;`)();
};

module.exports = {
  // on essaie chaque écriture et la phrase sur tous les entiers
  'Du français à l\'écriture d\'un événement': (q) => {
    const e = q.statement.match(/« (.*?) »/)[1], a = +e.match(/\d+/)[0], ok = /au plus|au maximum/.test(e) ? (x) => x < a + 1 : /moins de/.test(e) ? (x) => x < a : /au moins|au minimum/.test(e) ? (x) => x > a - 1 : (x) => x > a;
    return q.options.map((o) => { const [, r, b] = o.match(/X (\S+) (\d+)/), f = { '<': (x) => x - b < 0, '>': (x) => x - b > 0, '\\leqslant': (x) => !(x - b > 0), '\\geqslant': (x) => !(x - b < 0) }[r]; return rang(30).concat(0).every((x) => f(x) === ok(x)); });
  },
  'Valeur prise par un gain algébrique': (q) => {
    const m = num(q.statement.match(/coûte \$(\d+)\$/)[1]), r = q.statement.match(/résultat « (.*?) »/)[1], l = lignes(q.statement).find((x) => x[0] === r);
    let g = 0; for (let k = 0; k < m; k++) g--; for (let k = 0; k < num(l[1].replace('€', '')); k++) g++; return g;
  },
  'Prévoir un total sur un grand nombre d\'expériences': (q) => {
    const n = [...q.statement.matchAll(/\$(-?[\d\\,{}]+)\$/g)].map((m) => num(m[1])), e = q.statement.match(/E\(X\) = (-?[\d{},]+)/);
    if (!e) { const [N, S] = n; let x = S / N; if (!proche(x * N, S)) throw new Error('total'); return net(x); }
    let s = 0; for (let k = 0; k < n[n.length - 1]; k++) s += num(e[1]); return net(s);
  },
  'Loi à partir d\'un tableau à double entrée': (q) => {
    const [a, b] = [...q.statement.matchAll(/partagée en \$(\d+)\$/g)].map((m) => +m[1]), k = +q.statement.match(/P\(X = (\d+)\)/)[1], t = q.statement;
    let c = 0; rang(a).forEach((i) => rang(b).forEach((j) => { const [u, v] = [i, j].sort((x, y) => x - y); if ((/la somme/.test(t) ? u + v : /le produit/.test(t) ? u * v : /l'écart/.test(t) ? v - u : /le plus grand/.test(t) ? v : u) === k) c++; }));
    return irr(c, a * b);
  },
  'Tombola : gain moyen par billet': (q) => {
    const [, N, prix] = q.statement.match(/Il y a \$(\d+)\$ billets, vendus \$(\d+)\$/).map(Number), T = [];
    [...q.statement.matchAll(/(Un|\$(\d+)\$) billets? (?:fait|font) gagner \$(\d+)\$/g)].forEach((m) => { for (let k = 0; k < (m[2] ? +m[2] : 1); k++) T.push(+m[3]); });
    while (T.length < N) T.push(0); return net(T.reduce((s, x) => s + x - prix, 0) / N);
  },
  'Comparer des écarts types sans calcul': (q) => {
    const d = q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-'), L = Object.fromEntries(d.split('Loi de ').slice(1).map((s) => [s[0], [...s.matchAll(/P\(\w = (-?\d+)\) = ([\d,]+)/g)].map((m) => [+m[1], num(m[2])])]));
    const E = Object.values(L).map(moyenne), e = +q.statement.match(/même espérance, \$(-?\d+)\$/)[1]; if (E.length !== 3 || !E.every((x) => proche(x, e)) || !Object.values(L).every((l) => proche(l.reduce((s, x) => s + x[1], 0), 1))) throw new Error('espérances');
    const V = Object.entries(L).map(([n, l]) => [n, variance(l)]).sort((x, y) => x[1] - y[1]), n = V[/plus grand\*\*/.test(q.statement) ? 2 : 0][0];
    return q.options.map((o) => o === `$${n}$`);
  },
  'Affirmations sur une loi': (q, o) => {
    const l = loi(q.statement), E = moyenne(l), m = Math.max(...l.map((x) => x[1]));
    return o.multi(q, (t) => {
      let r = t.match(/^\$E\(X\) = (-?[\d{},]+)\$/); if (r) return proche(num(r[1]), E);
      r = t.match(/plus probable de \$X\$ est \$(-?\d+)\$/); if (r) return l.some(([x, p]) => x === +r[1] && p === m);
      if (/^\$E\(X\)\$ (n'est pas|est) l/.test(t)) return l.some(([x, p]) => proche(x, E) && (/quatre valeurs/.test(t) || p === m)) !== /n'est pas/.test(t);
      r = t.match(/P\(X \\geqslant (-?\d+)\) = ([\d{},]+)/); if (r) return proche(l.reduce((s, [x, p]) => (x < +r[1] ? s - p : s), 1), num(r[2]));
      r = t.match(/E\((\d)X \+ (\d)\) = (-?[\d{},]+)/); if (r) return proche(moyenne(l.map(([x, p]) => [r[1] * x + +r[2], p])), num(r[3]));
      r = t.match(/^\$E\(X\^2\) = ([\d{},]+)\$/); if (r) return proche(variance(l) + E * E, num(r[1]));
      throw new Error(`affirmation inconnue : ${t}`);
    });
  },
  'Lire un programme sur une loi': (q) => net(executer(q.statement.match(/```python\n([\s\S]*?)```/)[1])),
  'Trouver l\'erreur dans un calcul de variance': (q) => {
    const l = loi(q.statement), L = (n) => q.statement.split(`**Ligne ${n}** : `)[1].split('$')[1], v = (n) => num(L(n).split(/=|\\approx/).pop()), [e, e2, V, s] = [1, 2, 3, 4].map(v), faux = [];
    if (!proche(e, moyenne(l))) faux.push(1);
    if (!proche(e2, moyenne(l.map(([x, p]) => [x * x, p])))) faux.push(2);
    if (!proche(V, e2 - e * e, 1e-5)) faux.push(3);
    if (Math.abs(s * s - V) > 0.011 * s + 1e-4) faux.push(4);
    if (faux.length !== 1) throw new Error(`lignes fausses : ${faux}`); return faux[0];
  },
  'Fixer le prix d\'une garantie': (q) => {
    const T = lignes(q.statement).slice(1).map((c) => [num(c[1].replace('€', '')), num(c[2])]), clients = 10000; if (!proche(T.reduce((s, x) => s + x[1], 0), 1)) throw new Error('loi');
    const cout = T.reduce((s, [c, p]) => s + c * Math.round(p * clients), 0), v = q.statement.match(/est vendue \$([\d{},]+)\$/);
    return net(v ? (num(v[1]) * clients - cout) / clients : (num(q.statement.match(/en moyenne \$(\d+)\$/)[1]) * clients + cout) / clients);
  },
  // balayage de toutes les probabilités possibles, de 0,01 en 0,01
  'Deux probabilités manquantes': (q) => {
    const l = loi(q.statement), E = num(q.statement.match(/E\(X\) = (-?[\d{},]+)/)[1]), qui = q.statement.match(/Calculer \$([pq])\$/)[1], sol = [];
    for (let i = 1; i < 100; i++) for (let j = 1; i + j < 100; j++) { const t = l.map(([x, p]) => [x, p === 'p' ? i / 100 : p === 'q' ? j / 100 : p]); if (proche(t.reduce((s, x) => s + x[1], 0), 1) && proche(moyenne(t), E)) sol.push({ p: i / 100, q: j / 100 }); }
    if (sol.length !== 1) throw new Error(`${sol.length} solutions`); return sol[0][qui];
  },
  'Fixer le prix qui rapporte le plus': (q) => {
    const [, c, M] = q.statement.match(/avec \$(\d+) \\leqslant x \\leqslant (\d+)\$/).map(Number), k = num(q.statement.match(/probabilité \$1 - ([\d{},]+)x\$/)[1]), cout = +q.statement.match(/coûte \$(\d+)\$/)[1];
    let best = -1, prix = 0; for (let i = c * 100; i <= M * 100; i++) { const b = (i / 100 - cout) * (1 - k * i / 100); if (b > best + 1e-12) { best = b; prix = i / 100; } }
    return /plus grande valeur/.test(q.statement) ? Math.round(best * 100 + 1e-7) / 100 : prix;
  },
  // loi de la somme construite dé par dé
  'Espérance d\'une somme de dés': (q) => {
    let S = { 0: 1 }; const D = [...q.statement.matchAll(/\$(\d+)\$ dés? équilibrés? à \$(\d+)\$ faces/g)].map((m) => [+m[1], +m[2]]);
    D.forEach(([n, f]) => { for (let i = 0; i < n; i++) { const T = {}; Object.entries(S).forEach(([s, p]) => rang(f).forEach((x) => { T[+s + x] = (T[+s + x] || 0) + p / f; })); S = T; } });
    const k = /le double/.test(q.statement) ? 2 : /la moitié/.test(q.statement) ? 0.5 : /le triple/.test(q.statement) ? 3 : 1, m = q.statement.match(/La mise est de \$(\d+)\$/);
    return net(Object.entries(S).reduce((t, [s, p]) => t + k * s * p, 0) - (m ? +m[1] : 0));
  },
  // toutes les suites d'épreuves, tirées au dixième près
  'Jeu en deux étapes': (q) => {
    const P = [...q.statement.matchAll(/probabilité \$([\d{},]+)\$/g)].map((m) => Math.round(num(m[1]) * 10)), t = q.statement, G = [...t.matchAll(/\$(\d+)\$ €/g)].map((m) => +m[1]); let s = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const a = i < P[0], b = j < (P[1] || P[0]); s += /basketteuse/.test(t) ? (a ? (b ? 2 : 1) : 0) : /appelle au plus/.test(t) ? (a ? 1 : b ? 2 : 3) : a ? (b ? G[0] : G[1]) : 0; }
    return net(s / 100);
  }
};

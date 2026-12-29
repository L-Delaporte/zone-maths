'use strict';
/** Recalcul indépendant des types propres à TX5 (js/familles/TX5.js) : tout est relu dans l'énoncé affiché ou la description de la figure. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const N = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(',', '.').replace(/[$\s]/g, ''));
const mats = (s) => [...s.matchAll(/\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => x.trim())));
const nums = (s) => mats(s).map((M) => M.map((l) => l.map(N)));
/** Flèches de la figure : { AB: poids écrit } */
const fleches = (q) => Object.fromEntries([...label(q).matchAll(/De ([ABC]) vers ([ABC]) : ([^ ]+?)\.(?= |$)/g)].map((m) => [m[1] + m[2], m[3]]));
const produit = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const egales = (A, B) => A.length === B.length && A.every((l, i) => l.length === B[i].length && l.every((x, j) => Math.abs(x - B[i][j]) < 1e-9));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
const dec = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');

module.exports = {
  'Lire un coefficient': (q) => { const [A] = nums(q.statement), [, i, j] = q.statement.match(/valeur de \$a_\{(\d)(\d)\}/); return A.map((l) => l[j - 1])[i - 1]; },
  'Produit possible ou impossible': (q) => {
    const F = Object.fromEntries([...q.statement.matchAll(/\$([ABC])\$ est de format \$(\d) \\times (\d)\$/g)].map((m) => [m[1], [+m[2], +m[3]]]));
    return q.options.map((c) => { const [, x, y] = c.match(/([ABC])([ABC])/); return F[x][1] === F[y][0]; });
  },
  'Poids manquant sur un graphe probabiliste': (q) => { const F = fleches(q), [d] = Object.entries(F).find(([, v]) => v === 'p'); return dec(Object.entries(F).filter(([k, v]) => k[0] === d[0] && v !== 'p').reduce((s, [, v]) => s - N(v), 1)); },
  'Lire une matrice de transition': (q) => {
    const [P] = nums(q.statement), s = q.statement, theme = /sec/.test(s) ? [/^S'il fait sec/, /^S'il pleut/, /qu'il fasse sec/, /qu'il pleuve/] : /panne/.test(s) ? [/^Si la machine est en marche/, /^Si la machine est en panne/, /qu'elle soit en marche/, /qu'elle soit en panne/] : /cantine/.test(s) ? [/^Si elle déjeune à la cantine/, /^Si elle déjeune au parc/, /qu'elle déjeune à la cantine/, /qu'elle déjeune au parc/] : [/^Si elle réussit/, /^Si elle rate/, /qu'elle réussisse/, /qu'elle rate/];
    const [, l, c] = s.match(/ligne \$(\d)\$, colonne \$(\d)\$/).map(Number), v = P[l - 1][c - 1];
    return q.options.map((o) => theme[l - 1].test(o) && theme[c + 1].test(o) && Math.abs(N(o.match(/est \$([^$]*)\$/)[1]) - v) < 1e-9);
  },
  'Du graphe probabiliste à la matrice': (q) => { const F = fleches(q), P = ['A', 'B', 'C'].map((x) => ['A', 'B', 'C'].map((y) => (F[x + y] ? N(F[x + y]) : 0))); return q.options.map((c) => egales(nums(c)[0], P)); },
  // les prix sont retrouvés par leur nom, dans l'ordre des colonnes annoncé
  'Commande et produit de matrices': (q) => {
    const [Q] = nums(q.statement), cle = (t) => t.replace(/^(une?|aux) /, '').slice(0, 3), col = q.statement.match(/dans l'ordre, (aux .*?)\.\n/)[1].split(/, | et /).map(cle);
    const prix = Object.fromEntries([...q.statement.matchAll(/\$(\d+)\$ € pour (une? [^,.]*?)(?=,| et |\.)/g)].map((m) => [cle(m[2]), +m[1]]));
    return `(${Q.map((l) => l.reduce((s, n, k) => s + n * prix[col[k]], 0)).join(';')})`;
  },
  // un choix convient s'il a les mêmes solutions que le système affiché : on teste deux points de chaque droite
  'Écrire un système sous forme matricielle': (q) => {
    const eq = q.statement.match(/\\begin\{cases\}(.*?)\\end\{cases\}/)[1].split('\\\\').map((e) => e.split('=').map((m) => (x, y) => [...m.replace(/\s/g, '').matchAll(/([+-]?)(\d*)([xy]?)/g)].filter((t) => t[0]).reduce((s, t) => s + (t[1] === '-' ? -1 : 1) * (t[2] === '' ? 1 : +t[2]) * (t[3] === 'x' ? x : t[3] === 'y' ? y : 1), 0)));
    return q.options.map((c) => { const [A, , B] = mats(c); return eq.every(([g, d], i) => [[0, 0], [1, 0], [0, 1], [2, 3]].every(([x, y]) => Math.abs(g(x, y) - d(x, y) - (N(A[i][0]) * x + N(A[i][1]) * y - N(B[i][0]))) < 1e-9)); });
  },
  'Deux matrices à examiner': (q, o) => {
    const [A, B] = nums(q.statement.split('\n')[0]);
    return o.multi(q, (t) => {
      if (/AB = BA/.test(t)) return egales(produit(A, B), produit(B, A));
      const m = t.match(/ligne \$(\d)\$, colonne \$(\d)\$ de \$AB\$ est \$(-?\d+)\$/); if (m) return produit(A, B)[m[1] - 1][m[2] - 1] === +m[3];
      if (/inversible/.test(t)) { const M = /A \+ B/.test(t) ? A.map((l, i) => l.map((x, j) => x + B[i][j])) : /\$A\$/.test(t) ? A : B; return M[0][0] * M[1][1] !== M[0][1] * M[1][0]; }
      if (/^\$A\^2/.test(t)) return egales(produit(A, A), nums(t)[0]);
      throw new Error('proposition inconnue : ' + t);
    });
  },
  // toutes les paires de lettres sont codées, et comparées au message reçu
  'Décoder avec une matrice inverse': (q) => { const M = mats(q.statement), K = M[1].map((l) => l.map(N)), U = M[2].map((l) => l.map(N)), R = []; for (let x = 1; x < 27; x++) for (let y = 1; y < 27; y++) if (egales(produit(K, [[x], [y]]), U)) R.push(`(${x};${y})`); if (R.length !== 1) throw new Error('décodage ambigu'); return R[0]; },
  // bilan des clients sur 10 000 : autant de départs que d'arrivées
  'Retrouver une probabilité avec l\'état stable': (q) => { const [a, s] = [...q.statement.replace(/\\,|\\/g, '').matchAll(/\$(\d+)%\$/g)].map((m) => +m[1]); for (let b = 0; b <= 100; b++) if (s * a === (100 - s) * b) return b; throw new Error('pas entier'); },
  // la limite est calculée à partir des trois premiers points, puis lue sur la graduation
  'Lire une évolution vers l\'état stable': (q) => {
    const V = [...label(q).matchAll(/n = \d, ([\d,]+)/g)].map((m) => N(m[1])), lu = N(label(q).match(/hauteur ([\d,]+)/)[1]), [a, b, c] = V, L = a + (b - a) ** 2 / ((b - a) - (c - b)), l = Math.round(10 * L) / 10;
    if (Math.abs(L - lu) > 0.04 || Math.abs(V[8] - lu) > 0.03 || l !== lu) throw new Error('limite incohérente');
    if (/semaine suivante/.test(q.statement)) return dec(b);
    const n = +q.statement.match(/\$(\d+)\$/)[1], B = /À long terme[^?]*\$B\$ \?/.test(q.statement); return Math.round(n * (B ? 1 - l : l));
  },
  'Démonstration à remettre dans l\'ordre': (q, o) => o.ordre(q, /une seule solution/.test(q.statement) ? [/^Soit \$X\$/, /multiplie les deux membres/, /premier membre s'écrit/, /au plus une/, /Réciproquement/]
    : /matrices colonnes vérifie/.test(q.statement) ? [/On pose/, /On calcule/, /se simplifient/, /Par récurrence/, /On revient/]
      : /matrice d'adjacence/.test(q.statement) ? [/On fixe deux/, /On le coupe/, /fixé, on multiplie/, /On additionne/, /Cette somme/] : [/probabilités totales/, /sous forme de matrices/, /Pour \$n = 0\$/, /On suppose/, /donc vraie/]),
  // le programme affiché est exécuté ligne par ligne
  'Programme Python et état stable': (q) => {
    const t = q.statement.replace(/<[^>]*>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<'), [, x0] = t.match(/x = (\d)\s/), [, sg, s] = t.match(/while x ([<>]) ([\d.]+):/), [, p, r] = t.match(/x = ([\d.]+)\*x \+ ([\d.]+)\*\(1 - x\)/).map(Number);
    let x = +x0, n = 0; while (sg === '>' ? x > +s : x < +s) { x = p * x + r * (1 - x); n++; if (n > 99) throw new Error('boucle'); } return n;
  },
  'Deux matrices qui commutent': (q) => {
    const M = mats(q.statement), A = M[0].map((l) => l.map(N)), R = [];
    for (let m = -99; m < 100; m++) { const B = M[1].map((l) => l.map((x) => (x === 'm' ? m : N(x)))); if (egales(produit(A, B), produit(B, A))) R.push(m); }
    if (R.length !== 1) throw new Error('pas une seule valeur'); return R[0];
  },
  // visites simulées : moyenne des puissances de la matrice, puis fraction la plus simple
  'Marche au hasard entre trois pages web': (q) => {
    const F = fleches(q), S = ['A', 'B', 'C'], L = S.map((x) => S.map((y) => +(F[x + y] || 0))), P = L.map((l) => l.map((n) => n / l.reduce((a, b) => a + b, 0)));
    let v = [[1, 0, 0]], m = [0, 0, 0]; const page = S.indexOf(q.statement.match(/sur la page \$([ABC])\$ \?/)[1]);
    for (let k = 0; k < 4000; k++) { const w = produit(v, P); v = [w[0].map((x, i) => (x + v[0][i]) / 2)]; } m = v[0];
    for (let d = 1; d < 200; d++) { const n = Math.round(m[page] * d); if (Math.abs(n / d - m[page]) < 1e-9) return frac(n, d); } throw new Error('fraction introuvable');
  },
  // vérification sur les valeurs propres : si x² = p x + q, alors 1/x = a x + b pour les deux racines
  'Inverse à partir d\'une relation': (q) => {
    const r = q.statement.match(/la relation \$([^$]*)\$/)[1].replace(/\s/g, ''), f = (x) => { const [g, d] = r.split('=').map((m) => [...m.matchAll(/([+-]?)(\d*)(A\^2|A|I|0)/g)].reduce((s, t) => s + (t[1] === '-' ? -1 : 1) * (t[3] === '0' && t[2] === '' ? 0 : (t[2] === '' ? 1 : +t[2]) * (t[3] === 'A^2' ? x * x : t[3] === 'A' ? x : t[3] === 'I' ? 1 : 0)), 0)); return g - d; };
    const c = f(0), u = (f(1) + f(-1)) / 2 - c, v = (f(1) - f(-1)) / 2; return `(${frac(-u, c)};${frac(-v, c)})`; // u x² + v x + c = 0
  }
};

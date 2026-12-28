'use strict';
/** 2G1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const val = (t) => Number(String(t).replace(/\{,\}/g, '.').replace(',', '.'));
/** Points cités : { A: [x, y] }, dans l'énoncé ou dans la description d'une figure */
const points = (s) => Object.fromEntries([...s.replace(/−/g, '-').matchAll(/([A-Z]) ?\((-?[\d.,{}]+) ; (-?[\d.,{}]+)\)/g)].map(([, n, x, y]) => [n, [val(x), val(y)]]));
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const pres = (x, y) => Math.abs(x - y) < 1e-6;
const couple = ([x, y]) => `(${String(x).replace('.', ',')};${String(y).replace('.', ',')})`;
/** Valeur d'un calcul écrit avec +, des carrés et au plus une racine */
const calcul = (t) => { const s = t.replace(/\$/g, ''), r = /sqrt/.test(s), v = s.replace(/\\sqrt\{(.*)\}/, '$1').split('+').reduce((a, z) => a + (/\^2/.test(z) ? parseInt(z, 10) ** 2 : parseInt(z, 10)), 0); return r ? Math.sqrt(v) : v; };

module.exports = {
  'Choisir le calcul d\'une longueur sur une figure': (q) => { const { A, B } = points(label(q)); return q.options.map((t) => pres(calcul(t), dist(A, B))); },
  'Reconnaître un type de repère': (q) => {
    const R = [...label(q).matchAll(/N° (\d) : axes (non )?perpendiculaires, unité de (\d+) pixels .*? et de (\d+) pixels/g)].map((m) => ({ n: m[1], droit: !m[2], egal: m[3] === m[4] }));
    const veut = /pas orthonormé/.test(q.statement) ? R.filter((z) => z.droit && !z.egal) : R.filter((z) => z.droit && z.egal);
    if (veut.length !== 1 || R.length !== 4) throw new Error('repères mal décrits');
    return q.options.map((t) => t.endsWith(veut[0].n));
  },
  // parmi les sommets possibles, celui qui rend les angles droits et les côtés opposés égaux
  'Dernier sommet d\'un rectangle': (q) => {
    const { A, B, C } = points(q.statement);
    for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) if (pres(dist([x, y], A), dist(B, C)) && pres(dist([x, y], C), dist(A, B)) && pres(dist([x, y], B), dist(A, C))) return couple([x, y]);
    return null;
  },
  'Retrouver l\'erreur dans un calcul de milieu': (q) => {
    const { A: [a, b], B: [c, d], I } = points(q.statement), t = (f, x, y) => [f, pres(x, I[0]) && pres(y, I[1])];
    const T = [t(/^Soustraire/, (c - a) / 2, (d - b) / 2), t(/^Oublier/, a + c, b + d), t(/^Faire la moyenne/, (a + b) / 2, (c + d) / 2), t(/^Perdre/, (Math.abs(a) + c) / 2, (b + d) / 2), t(/^Échanger/, (b + d) / 2, (a + c) / 2)];
    return q.options.map((o) => T.find(([f]) => f.test(o))[1]);
  },
  'Zone couverte par une antenne': (q, o) => { const { A } = points(q.statement), r = +o.grab(q.statement, /situés à \$(\d+)\$ km/)[1]; return o.multi(q, (t) => { const [, x, y] = t.match(/\((-?\d+) ; (-?\d+)\)/); return dist(A, [+x, +y]) < r + 1e-9; }); },
  'Raccourci en ligne droite': (q, o) => { const { G, S } = points(q.statement), u = +o.grab(q.statement, /unité représente \$(\d+)\$ m/)[1]; return Math.round(u * (Math.abs(G[0] - S[0]) + Math.abs(G[1] - S[1]) - dist(G, S))); },
  // on essaie chaque égalité sur des figures : elle doit imposer la propriété demandée
  'Choisir l\'égalité qui permet de conclure': (q) => {
    const s = q.statement, noms = /cercle/.test(s) ? [s.match(/de \$\[(\w)(\w)\]\$/)[1], s.match(/de \$\[(\w)(\w)\]\$/)[2], s.match(/que \$(\w)\$ est/)[1]] : (s.match(/\$([A-Z]{4})\$/) || s.match(/triangle \$([A-Z]{3})\$/))[1].split('');
    const essais = []; const R = [-4, -3, -1, 0, 2, 3, 4];
    const ajoute = (l) => essais.push(Object.fromEntries(noms.map((n, i) => [n, l[i]]).concat(/cercle/.test(s) ? [['O', [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2]]] : [])));
    for (const a of R) for (const b of R) for (const c of R) for (const d of [-3, 0, 1, 4]) {
      const M = [0, 0], N = [a, b], P = [c, d]; if (a * d === b * c) continue;
      if (noms.length === 4) { ajoute([M, N, P, [c - a, d - b]]); if (!/est un parallélogramme\. Quelle/.test(s)) for (const e of [[a - c, b - d], [a + c, b + d], [d, c], [c - a, d], [b, a]]) ajoute([M, N, P, e]); } else ajoute([M, N, P]);
    }
    const D = (f, x) => dist(f[x[0]], f[x[1]]), mi = (f, x) => [0, 1].map((i) => (f[x[0]][i] + f[x[1]][i]) / 2), meme = (u, v) => pres(u[0], v[0]) && pres(u[1], v[1]);
    const tient = (t, f) => {
      const seg = t.match(/[A-Z]{2}/g);
      if (/même milieu/.test(t)) return meme(mi(f, seg[0]), mi(f, seg[1]));
      return /\^2/.test(t) ? pres(D(f, seg[0]) ** 2, D(f, seg[1]) ** 2 + D(f, seg[2]) ** 2) : pres(D(f, seg[0]), seg[2] ? D(f, seg[1]) + D(f, seg[2]) : D(f, seg[1]));
    };
    const [m, n, p, z] = noms, dot = (f, a, b, c) => (f[a][0] - f[b][0]) * (f[c][0] - f[b][0]) + (f[a][1] - f[b][1]) * (f[c][1] - f[b][1]);
    const vrai = (f) => (/\*\*rectangle\*\*/.test(s) ? pres(dot(f, m, n, p), 0) : /\*\*losange/.test(s) ? pres(D(f, m + n), D(f, n + p)) : /rectangle en/.test(s) ? pres(dot(f, m, n, p), 0) : /cercle/.test(s) ? pres(dot(f, m, p, n), 0)
      : meme([f[n][0] - f[m][0], f[n][1] - f[m][1]], [f[p][0] - f[z][0], f[p][1] - f[z][1]]));
    return q.options.map((t) => { const F = essais.filter((f) => tient(t, f)); return F.length > 0 && F.every(vrai); });
  },
  'Démonstration à remettre dans l\'ordre': (q, o) => {
    const s = q.statement, P = points(s.split('On veut')[0]), droit = (U, S, V) => pres(dist(U, V) ** 2, dist(U, S) ** 2 + dist(S, V) ** 2);
    if (/centre du cercle/.test(s)) { if (!droit(P.B, P.A, P.C)) throw new Error('pas rectangle'); return o.ordre(q, [/^On calcule les carrés/, /^On trouve \$AB\^2/, /est donc rectangle en/, /a donc pour diamètre/, /^Le centre du cercle/]); }
    const rect = /est un rectangle\./.test(s), { A, B, C, D } = P;
    if (!pres(A[0] + C[0], B[0] + D[0]) || !pres(A[1] + C[1], B[1] + D[1]) || (rect ? !droit(A, B, C) : !pres(dist(A, B), dist(B, C)))) throw new Error('propriété fausse');
    return o.ordre(q, [/^Le milieu de la diagonale/, /^L'autre diagonale/, /^Les diagonales ont donc/, /^On compare/, /^Ce parallélogramme a/]);
  },
  'Retrouver une coordonnée avec une distance': (q, o) => {
    const { A } = points(q.statement), [, u, v] = o.grab(q.statement, /B\((\S+) ; (\S+)\)\$/), h = +o.grab(q.statement, /AB = (\d+)/)[1], [, sens, m] = o.grab(q.statement, /que \$[xy] ([<>]) (-?\d+)\$/), S = [];
    for (let t = -40; t <= 40; t++) if (pres(dist(A, [u === 'x' ? t : +u, v === 'y' ? t : +v]), h) && (sens === '>' ? t > +m : t < +m)) S.push(t);
    if (S.length !== 1) throw new Error(`${S.length} solution(s)`); return S[0];
  },
  // le programme est traduit ligne par ligne, puis exécuté
  'Lire une fonction Python de géométrie': (q, o) => {
    const s = q.statement, arg = o.grab(s, /`f\(([^)]*)\)`/)[1].split(',').map(Number), code = s.slice(s.indexOf('def f'), s.indexOf('Quel nombre')), E = {};
    o.grab(code, /def f\(([^)]*)\)/)[1].split(',').forEach((n, i) => { E[n.trim()] = arg[i]; });
    const facteur = (t) => { t = t.trim(); const p = t.match(/^(\w+)\*\*2$/); return p ? E[p[1]] ** 2 : t in E ? E[t] : Number(t); }, terme = (t) => t.split(' * ').reduce((r, z) => r * facteur(z), 1);
    const somme = (t) => { const m = t.split(/ ([+-]) /); let r = terme(m[0]); for (let i = 1; i < m.length; i += 2) r += (m[i] === '+' ? 1 : -1) * terme(m[i + 1]); return r; };
    for (const [, n, e] of code.matchAll(/^ {4}(\w+) = (.*)$/gm)) E[n] = somme(e);
    const fin = o.grab(code, /return (.*)/)[1], z = fin.match(/^sqrt\((.*)\) \/ 2$/);
    return z ? Math.sqrt(somme(z[1])) / 2 : somme(fin);
  },
  // on essaie les points de la rivière, de plus en plus finement
  'Le plus court chemin par la rivière': (q, o) => {
    const { A, B } = points(q.statement.replace(/<svg[\s\S]*<\/svg>/, '')), u = +o.grab(q.statement, /unité représente \$(\d+)\$ m/)[1], L = (x) => dist(A, [x, 0]) + dist([x, 0], B);
    let a = -30, b = 30; for (let i = 0; i < 200; i++) { const p = a + (b - a) / 3, r = b - (b - a) / 3; if (L(p) < L(r)) b = r; else a = p; }
    return Math.round(u * L((a + b) / 2) * 1e4) / 1e4;
  },
  // on parcourt le quadrillage : D convient si un des trois quadrilatères a ses côtés opposés égaux et parallèles
  'Trois parallélogrammes possibles': (q, o) => {
    const { A, B, C } = points(q.statement), [, sens, axe] = o.grab(q.statement, /a la plus (grande|petite) (abscisse|ordonnée)/), S = [], eg = (P, Q, R, T) => Q[0] - P[0] === T[0] - R[0] && Q[1] - P[1] === T[1] - R[1];
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) { const D = [x, y]; if (eg(A, B, D, C) || eg(A, B, C, D) || eg(A, C, D, B)) S.push(D); }
    const i = axe === 'abscisse' ? 0 : 1, m = (sens === 'grande' ? Math.max : Math.min)(...S.map((p) => p[i])), G = S.filter((p) => p[i] === m);
    if (S.length !== 3 || G.length !== 1) throw new Error('pas trois points, ou ex aequo'); return couple(G[0]);
  },
  // on cherche les deux extrémités par dichotomie, puis la racine qui a cette valeur
  'Longueur de route couverte': (q, o) => {
    const { A } = points(q.statement.replace(/<svg[\s\S]*<\/svg>/, '')), r = +o.grab(q.statement, /situés à \$(\d+)\$ km/)[1];
    const bord = (g) => { let a = A[0], b = A[0] + g * 40; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (dist(A, [m, 0]) <= r) a = m; else b = m; } return a; };
    const n = Math.round((bord(1) - bord(-1)) ** 2); let k = 1; for (let i = 1; i * i <= n; i++) if (n % (i * i) === 0) k = i;
    return n / (k * k) === 1 ? String(k) : `${k === 1 ? '' : k}√${n / (k * k)}`;
  },
  'Points à coordonnées entières d\'un cercle': (q) => { const { K, A } = points(q.statement); let n = 0; for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) if (pres(dist(K, [x, y]), dist(K, A))) n++; return n; }
};

'use strict';
/** 2N4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais de nombres, simulations, comptages). */
const INF = Infinity;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/\u202f|\u00a0/g, ' ');
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const val = (s) => (/infty|∞/.test(s) ? (/-/.test(s) ? -INF : INF) : Number(String(s).replace(/\\,|\s/g, '').replace(/\{,\}|,/g, '.')));
const ecrit = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
/** Valeur d'une expression LaTeX pour des lettres données */
const calcule = (t, v) => {
  let s = t.replace(/\\left|\\right|\$/g, '').replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\pi/g, 'π');
  for (let i = 0; i < 3; i++) s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  s = s.replace(/[[\]]/g, (c) => (c === '[' ? '(' : ')')).replace(/\^(\d)/g, '²$1').replace(/\s+/g, '');
  const u = [...s], out = [];
  u.forEach((c, i) => { const p = u[i - 1]; if (i && /[\d.a-zA-Zπ)]/.test(p) && /[a-zA-Zπ(√]/.test(c) || (i && /[a-zA-Zπ)]/.test(p) && /\d/.test(c) && p !== '²')) if (p !== '²') out.push('*'); out.push(c); });
  let e = out.join('').replace(/²(\d)/g, '**$1').replace(/(\*\*\d)(?=[a-zA-Zπ(])/g, '$1*').replace(/√/g, 'Math.sqrt');
  e = e.replace(/(^|[^*\w.)])-([\w.]+)\*\*/g, '$1-1*$2**');
  const noms = Object.keys(v).filter((k) => k !== 'π');
  return new Function(...noms, 'π', `return ${e};`)(...noms.map((k) => v[k]), Math.PI);
};
const COMP = { '=': (x, y) => Math.abs(x - y) < 1e-7, '<': (x, y) => x < y - 1e-9, '>': (x, y) => x > y + 1e-9, '\\leqslant': (x, y) => x <= y + 1e-9, '\\geqslant': (x, y) => x >= y - 1e-9, '\\neq': (x, y) => Math.abs(x - y) > 1e-7 };
/** Une relation est-elle vraie pour ces valeurs ? Une division par zéro la rend fausse. */
const vrai = (t, v) => { const [, g, o, d] = t.replace(/\$/g, '').match(/^(.*?) (<|>|=|\\leqslant|\\geqslant|\\neq) (.*)$/), x = calcule(g, v), y = calcule(d, v); return Number.isFinite(x) && Number.isFinite(y) && COMP[o](x, y); };
/** Ensemble des x qui vérifient un test : on repère les changements sur une grille, bornes entières */
const ensemble = (test) => {
  const pts = []; for (let x = -200; x <= 200; x++) pts.push(x, x + 0.5);
  const ok = pts.map((x) => !!test(x)), out = [];
  for (let i = 0; i < pts.length; i++) {
    if (!ok[i] || (i && ok[i - 1])) continue;
    let j = i; while (j + 1 < pts.length && ok[j + 1]) j++;
    const g = i === 0 ? ']-∞' : Number.isInteger(pts[i]) ? `[${ecrit(pts[i])}` : `]${ecrit(pts[i - 1])}`, d = j === pts.length - 1 ? '+∞[' : Number.isInteger(pts[j]) ? `${ecrit(pts[j])}]` : `${ecrit(pts[j + 1])}[`;
    out.push(`${g};${d}`);
  }
  return out.join('∪');
};
const lire = (t) => [...t.matchAll(/([[\]])\s*([^;[\]$]+?)\s*;\s*([^;[\]$]+?)\s*([[\]])/g)].map((m) => (x) => (m[1] === '[' ? x >= val(m[2]) : x > val(m[2])) && (m[4] === ']' ? x <= val(m[3]) : x < val(m[3])));
const memeEnsemble = (f, g) => { for (let x = -30; x <= 30; x += 0.25) if (!!f(x) !== !!g(x)) return false; return true; };
/** Tableau de signes affiché : { x: bornes, ligne: signes et marques } */
const tableau = (q) => { const l = q.statement.split('\n').filter((t) => /^\|/.test(t)).map((t) => t.split('|').slice(1, -1).map((c) => c.replace(/\$/g, '').trim())); return { x: l[0].slice(1).filter(Boolean).map(val), ligne: l[2].slice(2, -1) }; };

module.exports = {
  'Signe d\'une expression lu sur une droite': (q, o) => { const t = o.grab(sansFigure(q), /Résoudre \$([^$]+)\$/)[1]; return ensemble((x) => vrai(t, { x })); },
  'Valeur interdite, ou valeur qui annule': (q, o) => {
    const [, n, d] = o.grab(q.statement, /\\dfrac\{([^}]*)\}\{([^}]*)\}/), e = /interdite/.test(q.statement) ? d : n;
    for (let x = -20; x <= 20; x++) if (Math.abs(calcule(e, { x })) < 1e-9) return x;
    throw new Error('aucune valeur entière');
  },
  'Ce nombre est-il solution ?': (q, o) => { const x = +o.grab(q.statement, /teste le nombre \$(-?\d+)\$/)[1]; return o.multi(q, (t) => vrai(t.match(/\$([^$]+)\$/)[1], { x })); },
  'Une expression pour ce tableau de signes': (q) => {
    const { x, ligne } = tableau(q);
    return q.options.map((c) => x.slice(0, -1).every((v, i) => {
      const a = Math.max(v, -50), b = Math.min(x[i + 1], 50), y = calcule(c, { x: (a + b) / 2 + 0.01 }), z = i ? calcule(c, { x: v }) : null, marque = ligne[2 * i - 1];
      return (y > 0 ? '+' : '-') === ligne[2 * i] && (!i || (marque === '0' ? Math.abs(z) < 1e-9 : !Number.isFinite(z)));
    }));
  },
  // la situation est simulée pour chaque n, puis comparée à chaque inéquation
  'Traduire une situation par une inéquation': (q, o) => {
    const s = q.statement, N = o.grab, v = (re) => N(s, re).slice(1).map((t) => val(t));
    let test;
    if (/monte-charge/.test(s)) { const [m, a, c] = v(/au plus \$(\d+)\$ kg\. Une personne de \$(\d+)\$ kg .*?de \$(\d+)\$ kg chacun/); test = (n) => { let t = a; for (let i = 0; i < n; i++) t += c; return t <= m; }; }
    else if (/escalade/.test(s)) { const [f, c, b] = v(/: \$(\d+)\$ € d'inscription, puis \$(\d+)\$ € par séance.*?plus de \$(\d+)\$ €/); test = (n) => { let r = b - f; for (let i = 0; i < n; i++) r -= c; return r >= 0; }; }
    else if (/gâteau/.test(s)) { const [c, f, g] = v(/gâteau à \$(\d+)\$ € .*?coûté \$(\d+)\$ €.*?au moins \$(\d+)\$ €/); test = (n) => { let r = -f; for (let i = 0; i < n; i++) r += c; return r >= g; }; }
    else if (/vélo/.test(s)) { const [f, c, k] = v(/coûte \$(\d+)\$ € d'abonnement, puis \$(\d+)\$ € par jour\. La formule B coûte \$(\d+)\$ €/); test = (n) => { let r = f; for (let i = 0; i < n; i++) r += c - k; return r < 0; }; }
    else { const [d, c, m] = v(/chargée à \$(\d+)\\,\\%\$\. Elle perd \$(\d+)\$ .*?au moins \$(\d+)\\,\\%\$/); test = (n) => { let r = d; for (let i = 0; i < n; i++) r -= c; return r >= m; }; }
    return q.options.map((t) => { for (let n = 0; n <= 150; n++) if (vrai(t, { n }) !== test(n)) return false; return true; });
  },
  // on choisit les lettres, on calcule la grandeur donnée, et chaque formule doit redonner la lettre cherchée
  'Isoler une lettre sans calcul numérique': (q, o) => {
    const [, x] = o.grab(q.statement, /Quelle formule donne \$(\w)\$/), F = [...q.statement.split('Quelle formule')[0].matchAll(/\$([^$]*=[^$]*)\$/g)].map((m) => m[1]).pop(), [g, d] = F.split(' = ');
    const L = { a: 3, b: 11, B: 7, h: 5, r: 2, m: 4, n: 6, g: 9.8, π: Math.PI };
    if (g === 'c^2') { L.c = Math.sqrt(calcule(d, L)); } else if (g === 'v^2') L.v = Math.sqrt(calcule(d, L)); else L[g] = calcule(d, L);
    return q.options.map((t) => Math.abs(calcule(t.replace(/\$/g, '').split(' = ').slice(1).join(' = '), L) - L[x]) < 1e-6);
  },
  'Équation avec un facteur commun': (q, o) => { const t = o.grab(q.statement, /\$\$([^$]+)\$\$/)[1], S = []; for (let x = -40; x <= 40; x++) if (vrai(t, { x })) S.push(x); if (S.length !== 2) throw new Error(`${S.length} solutions entières`); return `(${S.join(';')})`; },
  'Deux droites, un seul signe': (q, o) => {
    const [, f, a, g, b] = label(q).match(/f (monte|descend) .*? en (-?\d+)\. Celle de g (monte|descend) .*? en (-?\d+)\./), F = (x) => (x - a) * (f === 'monte' ? 1 : -1), H = (x) => (x - b) * (g === 'monte' ? 1 : -1);
    const [, e, c] = o.grab(sansFigure(q), /Résoudre \$(.*?) (<|>|\\leqslant|\\geqslant) 0\$/);
    return ensemble((x) => { const y = /frac/.test(e) ? F(x) / H(x) : F(x) * H(x); return Number.isFinite(y) && COMP[c](y, 0); });
  },
  'Trouver l\'erreur : une inéquation quotient': (q, o) => {
    const s = q.statement, [, t, n, d] = o.grab(s, /résout l'inéquation \$(\\dfrac\{([^}]*)\}\{([^}]*)\}[^$]*)\$/), i = +o.grab(s, /valeur interdite est \$(-?\d+)\$/)[1], z = +o.grab(s, /s'annule en \$(-?\d+)\$/)[1];
    if (Math.abs(calcule(d, { x: i })) > 1e-9) return 1;
    if (Math.abs(calcule(n, { x: z })) > 1e-9) return 2;
    const [, u, v] = o.grab(s, /numérateur est (négatif|positif), puis .*? ; le dénominateur est (négatif|positif)/), sg = (e) => (calcule(e, { x: -100 }) < 0 ? 'négatif' : 'positif');
    if (sg(n) !== u || sg(d) !== v) return 3;
    const I = lire(o.grab(s, /donc \$S = ([^$]+)\$/)[1]);
    if (memeEnsemble((x) => I.some((f) => f(x)), (x) => vrai(t, { x }))) throw new Error('aucune erreur');
    return 4;
  },
  'Comparer un quotient à un nombre': (q, o) => { const t = o.grab(q.statement, /inéquation \$([^$]+)\$/)[1]; return ensemble((x) => vrai(t, { x })); },
  'Trois formules, une plage': (q, o) => {
    const s = q.statement, a = +o.grab(s, /formule A : \$(\d+)\$/)[1], [, F, p] = o.grab(s, /formule B : \$(\d+)\$ .*? \$(\d+)\$/).map(Number), c = +o.grab(s, /formule C : \$(\d+)\$/)[1], L = [];
    for (let n = 0; n <= 200; n++) if (F + p * n < Math.min(a * n, c)) L.push(n);
    return /Pour combien/.test(s) ? L.length : /plus petit/.test(s) ? L[0] : L[L.length - 1];
  },
  'Retrouver l\'inéquation': (q, o) => { const I = lire(o.grab(q.statement, /\$S = ([^$]+)\$/)[1]); return q.options.map((t) => memeEnsemble((x) => I.some((f) => f(x)), (x) => vrai(t, { x }))); },
  'Remonter son pourcentage de réussite': (q, o) => { const [, t, s, k] = o.grab(q.statement, /tenté \$(\d+)\$ .*? réussi \$(\d+)\$\..*?au moins \$(\d+)\\,\\%\$/).map(Number); let x = 0; while (100 * (s + x) < k * (t + x)) x++; return x; },
  'Équivalent, ou pas ?': (q, o) => o.multi(q, (t) => {
    const [g, d] = t.replace(/\$/g, '').split(' \\iff '), tout = (e, x) => e.split(/ \\ \\text\{ou\} \\ /).some((u) => vrai(u.replace(/^\{(.*)\}$/, '$1'), { x }));
    for (let x = -100; x <= 100; x += 0.25) if (tout(g, x) !== tout(d, x)) return false;
    return true;
  })
};

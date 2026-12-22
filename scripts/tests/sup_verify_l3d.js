'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL3d.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie : intégration de Runge-Kutta des équations
 * affichées, quadrature, différences finies, balayage d'un paramètre, valeurs propres ; outils : sup_tools.js.
 */
const { matrices, grab, num, ordre, multi, simpson } = require('./sup_tools');

// ---------------------------------------------------------------- lecture d'un énoncé
/** Formule LaTeX → fonction de ses variables : formule('2x^2 - t')({ x: 3, t: 1 }) vaut 17 */
const formule = (src) => {
  const s = src.replace(/\\(?:left|right|displaystyle|,|;|!)/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac/g, '\\frac').replace(/\\(?:times|cdot)/g, '*').replace(/\\mu/g, 'μ').replace(/\s+/g, '');
  let i = 0;
  const bad = () => { throw new Error(`formule non lue : ${src} (${s.slice(i, i + 12)})`); };
  const eat = (c) => { if (s.startsWith(c, i)) { i += c.length; return true; } return false; };
  const need = (c) => { if (!eat(c)) bad(); };
  const FN = { '\\ln': Math.log, '\\sin': Math.sin, '\\cos': Math.cos };
  let expr;
  const arg = () => { if (eat('{')) { const e = expr(); need('}'); return e; } return base(true); };
  const base = (un) => {
    if (eat('(')) { const e = expr(); need(')'); return e; }
    if (eat('\\frac')) { const a = arg(), b = arg(); return (v) => a(v) / b(v); }
    if (eat('\\pi')) return () => Math.PI;
    for (const k of Object.keys(FN)) if (eat(k)) { need('('); const a = expr(); need(')'); return (v) => FN[k](a(v)); }
    const m = s.slice(i).match(un ? /^\d/ : /^\d+(?:\.\d+)?/);
    if (m) { i += m[0].length; return () => +m[0]; }
    const l = s.slice(i).match(/^[a-zμ]/);
    if (!l) bad();
    i += 1; const n = l[0];
    return (v) => { if (n in v) return v[n]; if (n === 'e') return Math.E; throw new Error('variable inconnue ' + n); };
  };
  const factor = () => { const b = base(false); if (eat('^')) { const k = arg(); return (v) => Math.pow(b(v), k(v)); } return b; };
  const term = () => { let a = factor(); while (i < s.length && !/[+\-)}]/.test(s[i])) { eat('*'); const b = factor(), p = a; a = (v) => p(v) * b(v); } return a; };
  expr = () => {
    const neg = eat('-'); let a = term(); if (neg) { const p = a; a = (v) => -p(v); }
    for (;;) { if (eat('+')) { const b = term(), p = a; a = (v) => p(v) + b(v); } else if (eat('-')) { const b = term(), p = a; a = (v) => p(v) - b(v); } else return a; }
  };
  const f = expr(); if (i < s.length) bad();
  return f;
};
const val = (s) => formule(String(s))({});
const tuple = (l) => `(${l.map((x) => (Object.is(x, -0) ? 0 : x)).join(';')})`;
/** Fraction irréductible proche d'un flottant */
const frac = (x, max = 400, e = 1e-7) => { for (let d = 1; d <= max; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < e) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const proche = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const option = (q, re) => { const h = q.options.map((o, i) => [o, i]).filter(([o]) => re.test(o)); if (h.length !== 1) throw new Error(`option ${re} reconnue ${h.length} fois`); return h[0][1]; };
const selon = (s, table) => { const t = table.filter(([re]) => re.test(s)); if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois : ${s.slice(0, 100)}`); return t[0][1]; };

// ---------------------------------------------------------------- outils numériques
/** Runge-Kutta d'ordre 4 pour X' = f(t, X) ; vu(t, X) est appelé à chaque pas et arrête le calcul s'il renvoie false */
const rk = (f, t0, X0, h, n, vu) => {
  const add = (a, b, s) => a.map((x, i) => x + s * b[i]); let X = X0, t = t0;
  for (let i = 0; i < n; i++) {
    const a = f(t, X), b = f(t + h / 2, add(X, a, h / 2)), c = f(t + h / 2, add(X, b, h / 2)), d = f(t + h, add(X, c, h));
    X = X.map((x, j) => x + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); t = t0 + (i + 1) * h;
    if (vu && vu(t, X) === false) break;
  }
  return X;
};
/** Second membre d'un système plan affiché : « x' = … » et « y' = … » */
const systeme = (s) => {
  const f = formule(grab(s, /x' = (.*?)(?:\$| \\\\)/)[1]), g = formule(grab(s, /y' = (.*?)(?:\$| \\end)/)[1]);
  return (t, [x, y]) => [f({ x, y, t }), g({ x, y, t })];
};
/** Matrice jacobienne par différences finies centrées, arrondie à un entier ou à une fraction simple par l'appelant */
const jacobienne = (F, P, h = 1e-5) => {
  const d = (j) => { const u = P.slice(), v = P.slice(); u[j] += h; v[j] -= h; const a = F(0, u), b = F(0, v); return a.map((x, i) => (x - b[i]) / (2 * h)); };
  const [a, b] = [d(0), d(1)]; return [[a[0], b[0]], [a[1], b[1]]];
};
/** Valeurs propres d'une matrice 2 × 2 : [[partie réelle, partie imaginaire], …] */
const spectre = ([[a, b], [c, d]]) => { const m = (a + d) / 2, D = ((a - d) / 2) ** 2 + b * c; return D >= 0 ? [[m - Math.sqrt(D), 0], [m + Math.sqrt(D), 0]] : [[m, -Math.sqrt(-D)], [m, Math.sqrt(-D)]]; };
/** Racines réelles d'une fonction par balayage et dichotomie */
const racines = (f, a, b, n = 4000) => {
  const out = []; let u = a + 0.000123 * (b - a) / n, fu = f(u);
  for (let i = 1; i <= n; i++) {
    const v = a + (b - a) * (i + 0.000123) / n, fv = f(v);
    if (fu * fv < 0) { let l = u, h = v; for (let k = 0; k < 60; k++) { const m = (l + h) / 2; if (f(l) * f(m) <= 0) h = m; else l = m; } out.push((l + h) / 2); }
    u = v; fu = fv;
  }
  return out;
};
/** Bornes d'un ensemble de paramètres, d'après un test booléen : balayage, puis dichotomie */
const intervalle = (test, a = -60, b = 60, n = 2400) => {
  const bords = []; let u = a + 0.00123, tu = test(u); const debut = tu;
  for (let i = 1; i <= n; i++) {
    const v = a + (b - a) * i / n + 0.00123, tv = test(v);
    if (tv !== tu) { let l = u, h = v; for (let k = 0; k < 45; k++) { const m = (l + h) / 2; if (test(m) === tu) l = m; else h = m; } bords.push(frac((l + h) / 2, 60, 1e-6)); }
    u = v; tu = tv;
  }
  if (bords.length === 2 && !debut && !tu) return `]${bords[0]};${bords[1]}[`;
  if (bords.length === 1) return debut ? `]-∞;${bords[0]}[` : `]${bords[0]};+∞[`;
  throw new Error('bornes : ' + bords);
};

const EDQ = {
  // ------------------------------------------------------------------ palier 1
  'L3-EDQ | Première itérée de Picard': (q) => {
    const m = grab(q.statement, /Cauchy \$x' = (.*?)\$, \$x\(0\) = (-?\d+)\$/), f = formule(m[1]), a = +m[2], T = +grab(q.statement, /\\varphi_1\((\d)\)/)[1];
    return frac(a + simpson((s) => f({ t: s, x: a }), 0, T, 200));
  },
  'L3-EDQ | Équilibre stable et équilibre instable': (q) => {
    const f = formule(grab(q.statement, /autonome \$x' = (.*?)\$/)[1]), F = (t, [x]) => [f({ x })], z = racines((x) => f({ x }), -8.3, 8.3).map(Math.round);
    if (z.length !== 2) throw new Error('racines ' + z);
    // Un petit écart diminue ou augmente, des deux côtés
    const stable = z.map((e) => { const g = [-0.1, 0.1].map((u) => Math.abs(rk(F, 0, [e + u], 0.001, 100)[0] - e) < 0.1); if (g[0] !== g[1]) throw new Error('demi-stable'); return g[0]; });
    return tuple([z[stable.indexOf(true)], z[stable.indexOf(false)]]);
  },
  'L3-EDQ | Évolution d\'un petit écart à l\'équilibre': (q) => {
    const e = val(grab(q.statement, /x\^\* = (.*?)\$/)[1]), f = formule(grab(q.statement, /équation \$x' = (.*?)\$/)[1]), u = 1e-5, T = 0.01;
    if (Math.abs(f({ x: e })) > 1e-9) throw new Error('pas un équilibre');
    // Taux de croissance de l'écart entre deux solutions voisines, sur un temps court
    const d = (s) => rk((t, [x]) => [f({ x })], 0, [e + s], T / 20, 20)[0];
    const lam = Math.log((d(u) - d(-u)) / (2 * u)) / T, n = Math.round(lam);
    if (Math.abs(lam - n) > 1e-3) throw new Error('taux ' + lam);
    return n;
  },
  'L3-EDQ | Trace, déterminant et discriminant d\'un système': (q) => {
    const J = jacobienne(systeme(q.statement), [0, 0]), l = spectre(J), re = l[0][0] + l[1][0], pr = l[0][0] * l[1][0] - l[0][1] * l[1][1], ec = (l[1][0] - l[0][0]) ** 2 - (l[1][1] - l[0][1]) ** 2;
    return tuple([re, pr, ec].map((x) => Math.round(x)));
  },
  'L3-EDQ | Lire une ligne de phase, passé et avenir': (q) => {
    const s = grab(q.statement, /aria-label="([^"]*)"/)[1], e = grab(s, /Équilibres : ([^.]*)\./)[1].split(' ; ').map(Number), x0 = +grab(q.statement, /x\(0\) = (-?\d+)/)[1];
    const g = Math.max(...e.filter((v) => v < x0)), d = Math.min(...e.filter((v) => v > x0)), sens = grab(s, new RegExp(`entre ${g} et ${d} : vers la (droite|gauche)`))[1];
    return tuple(sens === 'droite' ? [g, d] : [d, g]);
  },
  'L3-EDQ | Existence et unicité : juger des affirmations': (q) => multi(q, [
    [/deux solutions égales à un instant/, true], [/x\^2 - 1/, true], [/alors \$x\$ est dérivable/, true], [/une infinité de solutions/, true], [/localement lipschitzienne/, true], [/est monotone/, true],
    [/maximales sont définies/, false], [/a une unique solution/, false], [/est lipschitzienne sur/, false], [/en un temps fini/, false], [/a plusieurs solutions/, false], [/peuvent se couper/, false]
  ]),
  'L3-EDQ | Ordonner une preuve : une solution garde son signe': (q) => ordre(q, [/^Le second membre/, /^Supposons/, /^Par unicité/, /^Donc/]),
  'L3-EDQ | Ordonner une preuve : de l\'équation intégrale à l\'équation différentielle': (q) => ordre(q, [/^Comme/, /^L'intégrale/, /^En ajoutant/, /^Il reste/]),

  // ------------------------------------------------------------------ palier 2
  'L3-EDQ | Instant d\'explosion d\'une solution': (q) => {
    const m = grab(q.statement, /x' = (.*?)\$ telle que \$x\((\d)\) = (-?\d+)\$/), f = formule(m[1]), t0 = +m[2], x0 = +m[3];
    // Temps pour aller de x0 à l'infini : intégrale de dx / f(x), avec x = x0 + s / (1 - s)
    return t0 + simpson((s) => { const x = s < 1 ? x0 + s / (1 - s) : 1e12; return (s < 1 ? 1 / (1 - s) : x) ** 2 / f({ x }); }, 0, 1, 4000);
  },
  'L3-EDQ | Nature de l\'origine': (q) => {
    const l = spectre(jacobienne(systeme(q.statement), [0, 0])).map((z) => z.map((x) => Math.round(x * 1e6) / 1e6)), re = l.map((z) => z[0]);
    if (l[1][1]) return option(q, re[0] === 0 ? /^Un centre$/ : re[0] < 0 ? /^Un foyer stable$/ : /^Un foyer instable$/);
    return option(q, re[0] * re[1] < 0 ? /^Un col$/ : re[1] < 0 ? /^Un nœud stable$/ : /^Un nœud instable$/);
  },
  'L3-EDQ | Reconnaître un système à son portrait de phase': (q) => {
    const s = grab(q.statement, /aria-label="([^"]*)"/)[1], n = (x) => +x.replace(',', '.');
    const orb = [...s.matchAll(/parcours : ([^.]*)\./g)].map((m) => [...m[1].matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((p) => [n(p[1]), n(p[2])]));
    if (!orb.length || orb.some((o) => o.length < 2)) throw new Error('orbites non lues');
    // Le bon système mène de chaque point affiché au suivant ; à défaut, du suivant au précédent en remontant le temps (les arrondis y sont amortis)
    return q.options.map((o) => {
      const F = systeme(o), arrive = (A, B, h) => { let m = 9; const D = Math.hypot(B[0] - A[0], B[1] - A[1]); rk(F, 0, A, h, 600, (t, X) => { m = Math.min(m, Math.hypot(X[0] - B[0], X[1] - B[1])); return Math.hypot(X[0] - A[0], X[1] - A[1]) < D + 1; }); return m < 0.06; };
      return orb.every((pts) => pts.slice(1).every((B, i) => arrive(pts[i], B, 0.01) || arrive(B, pts[i], -0.01)));
    });
  },
  'L3-EDQ | Dépendance au point de départ avec Gronwall': (q) => {
    const m = grab(q.statement, /x' = (.*?)\$ telles que \$x\(0\) = (.*?)\$ et \$y\(0\) = (.*?)\$/), f = formule(m[1]), T = +grab(q.statement, /\|x\((\d)\) - y/)[1];
    const k = (t) => { let M = 0; for (let j = 0; j <= 720; j++) { const x = j * Math.PI / 360, h = 1e-5; M = Math.max(M, Math.abs(f({ t, x: x + h }) - f({ t, x: x - h })) / (2 * h)); } return M; };
    const c = num(m[3]) - num(m[2]);
    return `(${[Math.round(c * 1000) / 1000, Math.round(simpson(k, 0, T, 20) * 100) / 100].map((x) => String(x).replace('.', ',')).join(';')})`;
  },
  'L3-EDQ | Équilibre de coexistence de deux espèces': (q) => {
    const F = systeme(q.statement); let P = null;
    // Méthode de Newton depuis plusieurs points, en gardant le zéro à coordonnées non nulles
    for (let a = 0.7; a < 6 && !P; a += 0.9) for (let b = 0.7; b < 6 && !P; b += 0.9) {
      let X = [a, b];
      for (let i = 0; i < 40; i++) { const J = jacobienne(F, X), v = F(0, X), D = J[0][0] * J[1][1] - J[0][1] * J[1][0]; X = [X[0] - (v[0] * J[1][1] - v[1] * J[0][1]) / D, X[1] - (J[0][0] * v[1] - J[1][0] * v[0]) / D]; }
      if (Math.hypot(...F(0, X)) < 1e-6 && Math.abs(X[0]) > 0.01 && Math.abs(X[1]) > 0.01) P = X;
    }
    return tuple(P.map((x) => frac(x, 20, 1e-5)));
  },
  'L3-EDQ | Deux pas de la méthode d\'Euler sur un système': (q) => {
    const F = systeme(q.statement), h = num(grab(q.statement, /pas \$h = (.*?)\$/)[1]), m = grab(q.statement, /\(x_0 ; y_0\) = \((-?\d+) ; (-?\d+)\)/); let X = [+m[1], +m[2]];
    for (let i = 0; i < 2; i++) { const v = F(0, X); X = X.map((x, j) => x + h * v[j]); }
    return `(${X.map((x) => String(Math.round(x * 1e7) / 1e7 + 0).replace('.', ',')).join(';')})`;
  },
  'L3-EDQ | Durée de vie et systèmes linéaires : juger des affirmations': (q) => multi(q, [
    [/est bornée sur \$\[0 ; T_\+\[\$, alors/, true], [/1 \+ 2/, true], [/^Si \$\\delta < 0\$/, true], [/la même période/, true], [/\\tau < 0\$ et/, true], [/3\\int/, true],
    [/x\^2 \+ 1/, false], [/^Si \$\\tau < 0\$, /, false], [/^Si \$T_\+ = /, false], [/valeur exacte/, false], [/même déterminant/, false], [/temps fini/, false]
  ]),
  'L3-EDQ | Ordonner une preuve : monotonie des solutions autonomes': (q) => ordre(q, [/^Supposons d'abord/, /^Cette solution/, /^Supposons maintenant/, /^Cette fonction/, /^Ce signe/]),
  'L3-EDQ | Ordonner une preuve : une limite finie est un équilibre': (q) => ordre(q, [/^Comme/, /^Cette limite/, /^On intègre/, /^Ce minorant/]),

  // ------------------------------------------------------------------ palier 3
  'L3-EDQ | Paramètre qui rend l\'origine asymptotiquement stable': (q) => {
    const M = grab(q.statement, /pmatrix\}(.*?)\\end/)[1].split('\\\\').map((l) => l.split('&').map((c) => formule(c.replace(/m/g, 'x').trim())));
    return intervalle((m) => spectre(M.map((l) => l.map((c) => c({ x: m })))).every((z) => z[0] < 0));
  },
  'L3-EDQ | Linéariser un système en un équilibre': (q) => {
    const F = systeme(q.statement), P = grab(q.statement, /Le point \$\((.*?) ; (.*?)\)\$/).slice(1, 3).map(val), J = jacobienne(F, P);
    if (Math.hypot(...F(0, P)) > 1e-9) throw new Error('pas un équilibre');
    const l = spectre(J); return tuple([l[0][0] + l[1][0], l[0][0] * l[1][0] - l[0][1] * l[1][1]].map(Math.round));
  },
  'L3-EDQ | Coefficient d\'une fonction de Liapounov': (q) => {
    const F = systeme(q.statement), p = +grab(q.statement, /m\\,y\^(\d)/)[1];
    // Dérivée de V le long de la solution ; la partie impaire en x est affine en m et doit être nulle
    const D = (m, x, y) => { const v = F(0, [x, y]); return 2 * x * v[0] + m * p * y ** (p - 1) * v[1]; };
    const imp = (m, x, y) => D(m, x, y) - D(m, -x, y), sol = (x, y) => -imp(0, x, y) / (imp(1, x, y) - imp(0, x, y)), m = sol(1, 1);
    if (!proche(m, sol(0.7, 1.3)) || !proche(m, sol(2, -0.6))) throw new Error('coefficient');
    for (let i = 0; i < 40; i++) { const x = Math.cos(i), y = Math.sin(i); if (!(D(m, x, y) < 0)) throw new Error('V ne décroît pas'); }
    return frac(m, 20);
  },
  'L3-EDQ | Encadrer un instant d\'explosion par comparaison': (q) => {
    const m = grab(q.statement, /x' = \\left\((.*?)\\right\)x\^2\$ telle que \$x\(0\) = (\d)\$/), k = formule(m[1]), c = +m[2]; let lo = Infinity, hi = -Infinity;
    for (let t = 0; t <= 40; t += 0.0005) { const v = k({ t }); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    lo = Math.min(lo, k({ t: 1e6 * Math.PI }), k({ t: 1e8 }));
    const ans = [hi, lo].map((v) => 1 / (Math.round(v) * c)); if (Math.abs(hi - Math.round(hi)) > 1e-3 || Math.abs(lo - Math.round(lo)) > 1e-3) throw new Error('bornes');
    // Contrôle : l'instant réel, où 1/x = 1/c - intégrale de k s'annule, est dans l'encadrement
    let t = 0, I = 0; const h = 1e-4; while (I < 1 / c) { I += h * k({ t: t + h / 2 }); t += h; } if (t < ans[0] - 1e-3 || t > ans[1] + 1e-3) throw new Error('hors encadrement');
    return tuple(ans.map((x) => frac(x, 100)));
  },
  'L3-EDQ | Nombre d\'équilibres selon un paramètre': (q) => {
    const f = formule(grab(q.statement, /équation \$x' = (.*?)\$/)[1]), n = /exactement trois/.test(q.statement) ? 3 : 2;
    // Valeurs du paramètre aux extremums locaux de la partie sans μ, puis comptage des racines de part et d'autre
    const g = (x) => f({ x, 'μ': 0 }), ext = racines((x) => (g(x + 1e-4) - g(x - 1e-4)) / 2e-4, -8, 8), b = ext.map((x) => -g(x)).sort((u, v) => u - v);
    const nb = (mu) => racines((x) => f({ x, 'μ': mu }), -40, 40, 8000).length, B = b.map((x) => frac(x, 16, 1e-5));
    if (n === 3) { if (B.length !== 2 || nb((b[0] + b[1]) / 2 + 0.01) !== 3 || nb(b[0] - 0.5) === 3 || nb(b[1] + 0.5) === 3) throw new Error('comptage'); return `]${B[0]};${B[1]}[`; }
    const g2 = nb(b[0] - 0.5), d2 = nb(b[0] + 0.5); if (B.length !== 1 || (g2 === 2) === (d2 === 2)) throw new Error('comptage');
    return g2 === 2 ? `]-∞;${B[0]}[` : `]${B[0]};+∞[`;
  },
  // Première ligne fausse, établie à la main pour chaque étude
  'L3-EDQ | Trouver l\'erreur : étudier une solution sans la calculer': (q) => selon(q.statement, [[/problème \$x' = x\^2\$/, 3], [/x' = x\(1 - x\)/, 3], [/x' = -y - /, 4], [/x\(0\) = 0\$/, 2], [/X' = AX/, 3], [/\+ t\^2\)x\^2/, 4]]),
  'L3-EDQ | Stabilité et barrières : juger des affirmations': (q) => multi(q, [
    [/toutes les valeurs propres/, true], [/bien que la dérivée/, true], [/alors \$X\^\*\$ est stable/, true], [/^Si une valeur propre/, true], [/reste au-dessous/, true], [/^L'origine est asymptotiquement stable pour/, true],
    [/est un centre, les orbites/, false], [/^Si \$X\^\*\$ est stable/, false], [/alors \$X\^\*\$ est asymptotiquement/, false], [/x' = x\^3\$, car/, false], [/attire toutes/, false], [/ne permet pas de conclure, l'équilibre/, false]
  ]),
  'L3-EDQ | Ordonner une preuve : lemme de Gronwall': (q) => ordre(q, [/^On pose/, /^Comme/, /^On multiplie/, /^Ce produit/, /^Ainsi/]),
  'L3-EDQ | Ordonner une preuve : théorème de Cauchy-Lipschitz par point fixe': (q) => ordre(q, [/^On écrit/, /^Pour contrôler/, /^On prend/, /^Cet espace/, /^Ce point fixe/]),
  'L3-EDQ | Ordonner une preuve : une croissance au plus affine empêche l\'explosion': (q) => ordre(q, [/^On raisonne/, /^L'équation/, /^On applique/, /^Ce majorant/, /^C'est impossible/]),

  // ------------------------------------------------------------------ palier 4
  'L3-EDQ | Vitesse d\'un oscillateur non linéaire par l\'énergie': (q) => {
    const m = grab(q.statement, /x'' = (.*?)\$\. On le lâche sans vitesse en \$x\(0\) = (\d)\$/), f = formule(m[1]), A = +m[2], B = +grab(q.statement, /passage par \$x = (-?\d+)\$/)[1];
    let prec = [A, 0], v2 = null; const F = (t, [x, v]) => [v, f({ x })], h = 0.0005;
    rk(F, 0, [A, 0], h, 60000, (t, X) => {
      if (X[0] > B) { if (X[1] > 0) throw new Error('demi-tour'); prec = X; return true; }
      let l = 0, u = h; for (let i = 0; i < 50; i++) { const c = (l + u) / 2; if (rk(F, 0, prec, c, 1)[0] > B) l = c; else u = c; } v2 = rk(F, 0, prec, l, 1)[1] ** 2; return false;
    });
    return frac(v2, 2, 1e-5);
  },
  'L3-EDQ | Moyennes d\'un système proies et prédateurs perturbé': (q) => {
    const F0 = systeme(q.statement), e = grab(q.statement, /ajoute \$-(.*?)x\$ à \$x'\$ et \$-(.*?)y\$/).slice(1, 3).map(num), F = (t, X) => { const v = F0(t, X); return [v[0] - e[0] * X[0], v[1] - e[1] * X[1]]; };
    // Équilibre cherché par Newton, puis moyennes calculées sur une période d'une orbite partie à côté
    let P = [30, 30]; for (let i = 0; i < 200; i++) { const J = jacobienne(F, P), v = F(0, P), D = J[0][0] * J[1][1] - J[0][1] * J[1][0]; P = [P[0] - (v[0] * J[1][1] - v[1] * J[0][1]) / D, P[1] - (J[0][0] * v[1] - J[1][0] * v[0]) / D]; }
    const J = jacobienne(F, P), T0 = 2 * Math.PI / spectre(J)[1][1], h = T0 / 1500, X0 = [P[0] * 1.5, P[1]]; let S = [0, 0], prec = X0, ang = 0, T = null;
    const phi = (X) => Math.atan2(X[1] / P[1] - 1, X[0] / P[0] - 1);
    rk(F, 0, X0, h, 6000, (t, X) => {
      let d = phi(X) - phi(prec); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      if (Math.abs(ang + d) >= 2 * Math.PI) { const w = (2 * Math.PI - Math.abs(ang)) / Math.abs(d); S = S.map((s, i) => s + w * h * (prec[i] + (prec[i] + w * (X[i] - prec[i]))) / 2); T = t - h + w * h; return false; }
      ang += d; S = S.map((s, i) => s + h * (prec[i] + X[i]) / 2); prec = X; return true;
    });
    return tuple(S.map((s) => frac(s / T, 6, 2e-4)));
  },
  'L3-EDQ | Vitesse nécessaire pour un tour de pendule': (q) => {
    const m = grab(q.statement, /x'' = (.*?)\$, où .*?l'angle \$x\(0\) = (.*?)\$ avec/), f = formule(m[1]), a = val(m[2]), F = (t, [x, v]) => [v, f({ x })];
    // Travail de la force jusqu'à la position la plus défavorable, puis simulation juste au-dessus et juste au-dessous du seuil
    let W = 0, seuil = 0; const n = 2000, h = (Math.PI - a) / n; for (let i = 0; i < n; i++) { W -= h * f({ x: a + (i + 0.5) * h }); seuil = Math.max(seuil, 2 * W); }
    const v2 = Math.round(seuil), tour = (w) => { let ok = false; rk(F, 0, [a, Math.sqrt(w)], 0.01, 3000, (t, X) => { if (X[0] > a + 2 * Math.PI) ok = true; return !ok && X[1] > 0; }); return ok; };
    if (Math.abs(seuil - v2) > 1e-3 || !tour(v2 * 1.02) || tour(v2 * 0.98)) throw new Error('seuil ' + seuil);
    return v2;
  },
  'L3-EDQ | Retrouver une matrice à partir de deux solutions': (q) => {
    const m = [...q.statement.matchAll(/e\^\{(.*?)\}\\begin\{pmatrix\} (-?\d+) \\\\ (-?\d+) \\end/g)].map((x) => [formule(x[1])({ t: 1 }), +x[2], +x[3]]), out = [];
    // Recherche exhaustive des matrices entières A telles que A V = λ V pour les deux solutions
    const [[l, u1, u2], [k, v1, v2]] = m;
    const lignes = (c1, c2) => { const h = []; for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++) if (a * u1 + b * u2 === c1 && a * v1 + b * v2 === c2) h.push([a, b]); if (h.length !== 1) throw new Error('solutions ' + h.length); return h[0]; };
    out.push(...lignes(l * u1, k * v1), ...lignes(l * u2, k * v2)); return tuple(out);
  },
  'L3-EDQ | Bilan des équilibres d\'une compétition': (q) => {
    const F = systeme(q.statement), Q = [[0, 0]], g = (P, i) => F(0, P)[i];
    racines((x) => g([x, 0], 0), 0.05, 12).forEach((x) => Q.push([x, 0])); racines((y) => g([0, y], 1), 0.05, 12).forEach((y) => Q.push([0, y]));
    // Équilibres intérieurs : zéros de y'/y le long de la droite où x'/x = 0
    const y0 = (x) => { const A = F(0, [x, 1])[0] / x, B = F(0, [x, 2])[0] / x; return 1 - A / (B - A); };
    racines((x) => { const y = y0(x); return F(0, [x, y])[1] / y; }, 0.0005, 12, 8000).forEach((x) => { const y = y0(x); if (y > 1e-6 && Math.abs(F(0, [x, y])[1] / y) < 1e-6) Q.push([x, y]); });
    return tuple([Q.length, Q.filter((P) => spectre(jacobienne(F, P)).every((z) => z[0] < -1e-7)).length]);
  },
  'L3-EDQ | Période des petites oscillations': (q) => {
    const s = q.statement, plan = /système/.test(s.split('Autour')[0]), F = plan ? systeme(s) : ((f) => (t, [x, v]) => [v, f({ x })])(formule(grab(s, /x'' = (.*?)\$/)[1]));
    const P = plan ? grab(s, /\\left\((.*?) ; (.*?)\\right\)/).slice(1, 3).map(val) : [val(grab(s, /équilibre \$x = (.*?)\$/)[1]), 0], a = 0.004 * (P[0] || 0.5);
    if (Math.hypot(...F(0, P)) > 1e-9) throw new Error('pas un équilibre');
    let prec = null, t1 = null, T = null; rk(F, 0, [P[0] + a, P[1]], 0.002, 8000, (t, X) => {
      const y = X[0] - P[0]; if (prec !== null && prec < 0 && y >= 0) { const c = t - 0.002 * y / (y - prec); if (t1 === null) t1 = c; else { T = c - t1; return false; } } prec = y; return true;
    });
    const [n, d = '1'] = frac(T / Math.PI, 5, 2e-3).split('/'); return `${n === '1' ? '' : n}π${d === '1' ? '' : '/' + d}`;
  },
  'L3-EDQ | Intégrales premières et orbites : juger des affirmations': (q) => multi(q, [
    [/U'\(x\)\$, la quantité/, true], [/ne dépend pas du point/, true], [/jamais périodique/, true], [/s'éloignent de l'origine/, true], [/augmente avec leur amplitude/, true], [/alors \$H\$ est constante/, true],
    [/entouré d'orbites/, false], [/divisée par \$4\$/, false], [/position haute, atteint/, false], [/peuvent se croiser/, false], [/qui reste bornée/, false], [/diminue le nombre moyen/, false]
  ]),
  'L3-EDQ | Ordonner une preuve : théorème de stabilité de Liapounov': (q) => ordre(q, [/^Soit/, /^Comme/, /^Une solution/, /^Elle ne peut/, /^Elle reste/]),
  'L3-EDQ | Ordonner une preuve : moyenne des proies sur une période': (q) => ordre(q, [/^Comme/, /^On intègre/, /^Le membre/, /^Il reste/]),
  'L3-EDQ | Ordonner une preuve : unicité par le lemme de Gronwall': (q) => ordre(q, [/^On soustrait/, /^On majore/, /^La fonction/, /^Ce lemme/, /^Comme/]),
  'L3-EDQ | Ordonner une preuve : un système dont l\'énergie décroît n\'a pas d\'orbite fermée': (q) => ordre(q, [/^On suppose/, /^Par unicité/, /^Donc/, /^On en déduit/, /^Or/])
};

module.exports = EDQ;

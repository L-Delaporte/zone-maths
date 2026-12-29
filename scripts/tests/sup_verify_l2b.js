'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL2b.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie, le plus souvent numérique :
 * formule() transforme une expression LaTeX de l'énoncé en fonction ; autres outils : sup_tools.js.
 */
const { grab, num, matrices, ordre, multi, propositions, simpson, det } = require('./sup_tools');

// ---------------------------------------------------------------- expression LaTeX → fonction
const fact = (n) => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
const cache = new Map();
/** formule('\\frac{2x + 1}{x^2}', ['x']) : fonction de x. Fractions, racines, puissances, fonctions usuelles, produits implicites. */
const formule = (tex, vars) => {
  const cle = tex + '|' + vars; if (cache.has(cle)) return cache.get(cle);
  const s = tex.replace(/\\(?:left|right|displaystyle|big|Big)(?![a-z])/g, '').replace(/\\[,;!: ]/g, ' ').replace(/\{,\}/g, '.').replace(/\\alpha/g, 'α').replace(/\\theta/g, 'θ').replace(/\\varphi/g, 'φ').replace(/\\lambda/g, 'λ').replace(/\\d?t?frac/g, '\\frac').replace(/\\cdot/g, '\\times');
  let i = 0;
  const sp = () => { while (s[i] === ' ' || s[i] === '\n') i++; };
  const est = (m) => { sp(); return s.startsWith(m, i); };
  const lit = (m) => { if (!est(m)) throw new Error(`« ${m} » attendu dans ${s} (${i})`); i += m.length; };
  const groupe = () => { sp(); if (s[i] === '{') { i++; const e = expr(); lit('}'); return e; } if (s[i] === '\\') return atome(); return lettre(s[i++]); };
  const lettre = (c) => { if (/\d/.test(c)) return c; if (vars.includes(c)) return c; if (c === 'e') return 'Math.E'; throw new Error(`lettre ${c} inconnue dans ${s}`); };
  const FN = { sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan', ln: 'Math.log', arctan: 'Math.atan', sinh: 'Math.sinh', cosh: 'Math.cosh', exp: 'Math.exp' };
  const atome = () => {
    sp(); const c = s[i];
    if (c === '(') { i++; const e = expr(); lit(')'); return `(${e})`; }
    if (c === '{') { i++; const e = expr(); lit('}'); return `(${e})`; }
    if (c === '|') { i++; const e = expr(); lit('|'); return `Math.abs(${e})`; }
    if (/[\d.]/.test(c)) { const m = s.slice(i).match(/^[\d.]+/)[0]; i += m.length; return m; }
    if (c !== '\\') { i++; return lettre(c); }
    if (est('\\frac')) { i += 5; const a = groupe(), b = groupe(); return `((${a})/(${b}))`; }
    if (est('\\sqrt')) { i += 5; let n = '2'; sp(); if (s[i] === '[') { i++; n = expr(); lit(']'); } const a = groupe(); return n === '2' ? `Math.sqrt(${a})` : `Math.pow(${a},1/(${n}))`; }
    if (est('\\pi')) { i += 3; return 'Math.PI'; }
    if (est('\\lfloor')) { i += 7; const e = expr(); lit('\\rfloor'); return `Math.floor(${e})`; }
    const m = s.slice(i).match(/^\\([a-z]+)/); if (!m || !FN[m[1]]) throw new Error(`commande inconnue dans ${s} (${s.slice(i, i + 12)})`);
    i += m[0].length; let p = ''; sp(); if (s[i] === '^') { i++; p = groupe(); }
    sp(); let a;
    if (s[i] === '(') a = atome(); else { a = facteur(); for (;;) { sp(); if (i >= s.length || /[+\-)}|/\]]/.test(s[i]) || s.startsWith('\\times', i) || /^\\(?:sin|cos|ln|arctan|rfloor)/.test(s.slice(i))) break; a += '*' + facteur(); } }
    return p ? `Math.pow(${FN[m[1]]}(${a}),${p})` : `${FN[m[1]]}(${a})`;
  };
  const facteur = () => {
    let b = atome();
    for (;;) { sp(); if (s[i] === '^') { i++; b = `Math.pow(${b},${groupe()})`; } else if (s[i] === '!') { i++; b = `fact(${b})`; } else return b; }
  };
  const terme = () => {
    let e = facteur();
    for (;;) {
      sp(); if (i >= s.length || /[+\-)}|\]]/.test(s[i]) || s.startsWith('\\rfloor', i)) return e;
      if (est('\\times')) { i += 6; sp(); e = s[i] === '-' ? (i++, `${e}*(-${facteur()})`) : `${e}*${facteur()}`; } else if (s[i] === '/') { i++; e = `${e}/${facteur()}`; } else e = `${e}*${facteur()}`;
    }
  };
  const expr = () => {
    sp(); let e; if (s[i] === '-') { i++; e = `-(${terme()})`; } else { if (s[i] === '+') i++; e = `(${terme()})`; }
    for (;;) { sp(); if (s[i] === '+') { i++; e += `+(${terme()})`; } else if (s[i] === '-') { i++; e += `-(${terme()})`; } else return e; }
  };
  const e = expr(); sp(); if (i < s.length) throw new Error(`reste « ${s.slice(i)} » dans ${s}`);
  const f = new Function('fact', ...vars, 'return ' + e).bind(null, fact);
  cache.set(cle, f); return f;
};

// ---------------------------------------------------------------- outils
const tuple = (l) => `(${l.join(';')})`;
/** Fraction de plus petit dénominateur à moins de tol */
const frac = (x, tol = 1e-9, max = 6000) => { for (let d = 1; d <= max; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < tol) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
/** Fraction la plus proche parmi les dénominateurs jusqu'à max, avec contrôle de l'écart */
const proche = (x, max, tol) => { let b = null; for (let d = 1; d <= max; d++) { const n = Math.round(x * d), e = Math.abs(n / d - x); if (!b || e < b[2] - 1e-12) b = [n, d, e]; } if (b[2] > tol) throw new Error(`fraction trop loin : ${x}`); return b[1] === 1 ? String(b[0] + 0) : `${b[0]}/${b[1]}`; };
const essais = (f, a = -60, b = 60) => { const out = []; for (let i = a; i <= b; i++) if (f(i)) out.push(i); return out; };
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + JSON.stringify(l)); return l[0]; };
const demi = (x, tol = 0.03) => { const y = Math.round(2 * x); if (Math.abs(y / 2 - x) > tol) throw new Error('pas un demi-entier : ' + x); return y % 2 ? `${y}/2` : String(y / 2 + 0); };
const entier = (x, tol = 1e-3) => { const y = Math.round(x); if (Math.abs(y - x) > tol) throw new Error('pas un entier : ' + x); return y + 0; };
const derivee = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
/** Intégrale sur [a ; +∞[ par le changement de variable t = a + u/(1 - u) */
const infini = (f, a, n = 4000) => { const g = (u) => (u >= 1 ? 0 : f(a + u / (1 - u)) / (1 - u) ** 2); const y = g(1 - 1e-9); return simpson((u) => (u > 1 - 1e-12 ? (Number.isFinite(y) ? y : 0) : g(u)), 0, 1, n); };
/** Intégrale sur ]a ; b[ à bornes délicates (singularité intégrable), par substitution double exponentielle */
const delicat = (f, a, b, h = 0.02) => { let s = 0; for (let k = -230; k <= 230; k++) { const t = k * h, u = Math.PI / 2 * Math.sinh(t), x = 1 / (Math.exp(2 * u) + 1), w = Math.PI / 2 * Math.cosh(t) / Math.cosh(u) ** 2 / 2; if (x < 1e-300 || w < 1e-300 || x === 1) continue; const y = x < 0.5 ? a + (b - a) * x : b - (b - a) / (Math.exp(-2 * u) + 1); if (y <= a || y >= b) continue; const v = f(y); if (Number.isFinite(v)) s += v * w; } return s * h * (b - a); };
/** Intégrale sur ]a ; +∞[, singularité possible en a : morceau fini, puis t = 1/s */
const delicatInf = (f, a, c = a + 1) => delicat(f, a, c) + delicat((s) => f(1 / s) / (s * s), 0, 1 / c);
/** QCM : [expression de l'énoncé, expression de la bonne option] ; renvoie l'indice de l'option */
const choix = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o));
  if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
const aria = (q) => grab(q.statement, /aria-label="([^"]*)"/)[1];
const points = (s) => [...s.matchAll(/\((-?[\d.]+), (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Texte des lignes d'un « Trouver l'erreur » */
const lignes = (q) => [...q.statement.matchAll(/\*\*Ligne \d\*\* : ([^\n]*)/g)].map((m) => m[1]);
const premiereFausse = (l) => { const k = l.findIndex((x) => !x); if (k < 0) throw new Error('aucune ligne fausse'); return k + 1; };
const egal = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
/** Erreur de raisonnement : la ligne fausse est reconnue par son texte, établi à part */
const ligneTexte = (q, res) => {
  const deja = q.statement.match(/\*\*Déjà vérifié, sans erreur\.\*\* ([^\n]*)/); if (deja && deja[1].split(/\. (?=[A-ZÉÀ])/).some((x) => res.some((re) => re.test(x)))) throw new Error('une ligne donnée comme vérifiée est fausse');
  const l = lignes(q), hit = l.map((t, i) => [t, i]).filter(([t]) => res.some((re) => re.test(t))); if (hit.length !== 1) throw new Error(`ligne fausse reconnue ${hit.length} fois`); return hit[0][1] + 1; };

// ================================================================ L2-SER
const SER = {
  'L2-SER | Retrouver un terme et la somme avec les sommes partielles': (q) => {
    const S = formule(grab(q.statement, /S_n = ([^$]*)\.\$\$/)[1], ['n']), k = +grab(q.statement, /terme \$u_\{(\d)\}/)[1];
    return tuple([frac(S(k) - S(k - 1)), entier(S(1e12))]);
  },
  'L2-SER | Reste d\'une série géométrique': (q) => {
    const u = formule(grab(q.statement, /S = \\sum_\{n=0\}\^\{\+\\infty\} ([^$]*)\$/)[1], ['n']), N = +grab(q.statement, /R_\{(\d)\} = S/)[1];
    let s = 0; for (let n = 300; n > N; n--) s += u(n); return frac(s);
  },
  'L2-SER | Condition nécessaire de convergence : trouver la constante': (q) => frac(formule(grab(q.statement, /u_n = ([^$]*) - \\lambda/)[1], ['n'])(1e8)),
  'L2-SER | Lire un terme sur le graphique des sommes partielles': (q) => { const S = points(aria(q)), k = +grab(q.statement, /et \$u_\{(\d)\}/)[1]; return tuple([S[0][1], S.find(([n]) => n === k)[1] - S.find(([n]) => n === k - 1)[1]]); },
  'L2-SER | Série exponentielle avec un facteur': (q) => {
    const m = grab(q.statement, /\\sum_\{n=0\}\^\{\+\\infty\} ([^$]*) = k\\,e\^\{(-?\d+)\}/), u = formule(m[1], ['n']); let s = 0; for (let n = 60; n >= 0; n--) s += u(n);
    return entier(s / Math.exp(+m[2]), 1e-6);
  },
  'L2-SER | Série géométrique complexe': (q) => {
    const m = grab(q.statement, /z = \\frac\{(-?\d+ )?([+-]? ?)(\d*)i\}\{(\d)\}/), a = (m[1] ? +m[1] : 0) / m[4], b = (m[2].includes('-') ? -1 : 1) * (m[3] || 1) / m[4];
    let x = 1, y = 0, X = 0, Y = 0; for (let n = 0; n < 3000; n++) { X += x; Y += y; [x, y] = [x * a - y * b, x * b + y * a]; } return tuple([frac(X), frac(Y)]);
  },
  'L2-SER | Plus petit exposant entier qui fait converger': (q) => { const u = formule(grab(q.statement, /u_n = ([^$]*)\$/)[1], ['n', 'k']); return essais((k) => Math.log2(u(1e10, k) / u(2e10, k)) > 1.1, 1, 9)[0]; },
  'L2-SER | La règle de d\'Alembert suffit-elle ?': (q) => multi(q, (t) => { const u = formule(grab(t, /\\sum ([^$]*)\$/)[1], ['n']); return Math.abs(u(151) / u(150) - 1) > 0.1; }),
  'L2-SER | Repérer les séries semi-convergentes': (q) => multi(q, (t) => {
    const u = formule(grab(t, /\\sum ([^$]*)\$/)[1], ['n']), n = 1e6, a = Math.abs(u(n)), b = Math.abs(u(2 * n));
    return a > 0 && a < 0.2 && Math.log2(a / b) < 1.001;
  }),
  'L2-SER | Exposant limite par un développement limité': (q) => { const u = formule(grab(q.statement, /u_n = ([^$]*)\$/)[1], ['n', 'α']); return demi(Math.log2(u(1000, 0) / u(2000, 0)) - 1); },
  'L2-SER | Encadrer un reste par deux intégrales': (q) => {
    const m = grab(q.statement, /\\sum_\{k=(\d+)\}\^\{\+\\infty\} \\frac\{1\}\{k\^\{(\d)\}\}/), N = m[1] - 1, p = +m[2], I = (a) => simpson((s) => s ** (p - 2), 0, 1 / a, 200);
    let R = 0; for (let k = 2e5; k > N; k--) R += k ** -p; if (!(I(N + 1) < R + 1e-5 && R < I(N))) throw new Error('encadrement faux');
    return tuple([frac(I(N + 1)), frac(I(N))]);
  },
  'L2-SER | Trouver l\'erreur : nature d\'une série': (q) => {
    // Chaque ligne fausse affirme une convergence démentie par le calcul des sommes partielles, ou sépare deux séries divergentes
    return ligneTexte(q, [/termes généraux sont équivalents, donc/, /règle de d'Alembert, la série converge/, /Donc \$S = \\sum_\{n=1\}\^\{\+\\infty\} \\frac\{1\}\{n\} - /, /tend vers \$0\$, donc la série/, /est décroissante, donc la suite \$\(a_n\)/, /donc la série converge absolument/]);
  },
  'L2-SER | Hypothèse manquante': (q) => choix(q, [
    [/u_n \\sim v_n/, /signe constant/], [/a_n \\to 0/, /\(a_n\)\$ est décroissante/], [/\\frac\{u_\{n\+1\}\}\{u_n\} < 1/, /Il existe \$q < 1/], [/\\int_1\^/, /f\$ est décroissante/], [/u_n v_n/, /u_n \\ge 0\$ et/], [/n'importe quel ordre/, /\|u_n\|\$ converge/]
  ]),
  'L2-SER | Séries : juger des affirmations': (q) => multi(q, [
    [/converge et si \$\\sum v_n\$ diverge/, true], [/\\sum \|u_n\|\$ converge, alors/, true], [/partielles sont majorées/, true], [/n\^2 u_n \\to 0/, true], [/1\\,000/, true], [/\\frac\{u_n\}\{1 \+ u_n\}/, true],
    [/^Si \$u_n \\to 0/, false], [/\$\\sum v_n\$ divergent/, false], [/^Si \$\\sum u_n\$ converge, alors \$\\sum u_n\^2/, false], [/^Si \$n u_n/, false], [/limite strictement inférieure/, false], [/u_n \\le v_n/, false]
  ]),
  'L2-SER | Ordonner une preuve : divergence de la série harmonique': (q) => ordre(q, [/^On suppose/, /suite extraite/, /^Or cette différence/, /^Chacun des/, /contradiction/]),
  'L2-SER | Ordonner une preuve : une série absolument convergente converge': (q) => ordre(q, [/^On sépare/, /^Ces deux nombres/, /^Par comparaison/, /^Enfin/]),
  'L2-SER | Ordonner une preuve : critère spécial des séries alternées': (q) => ordre(q, [/^On regarde d'abord/, /^De même/, /^L'écart/, /adjacentes/, /tout entière/]),
  'L2-SER | Ordonner une preuve : règle de d\'Alembert, cas d\'une limite inférieure à 1': (q) => ordre(q, [/^On choisit/, /^Comme le quotient/, /^On multiplie/, /^Ce majorant/, /^Par comparaison/]),
  'L2-SER | Trouver les coefficients qui font converger': (q) => {
    const u = formule(grab(q.statement, /u_n = ([^$]*)\.\$\$/)[1], ['n', 'a', 'b']), out = [];
    for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if (Math.abs(u(1e6, a, b)) < 3e-7) out.push([a, b]);
    return tuple(seul(out));
  },
  'L2-SER | Équivalent d\'un reste ou d\'une somme partielle': (q) => {
    const u = formule(grab(q.statement, /u_n = ([^$]*)\$/)[1], ['n']), N = 20000, bloc = (a, b) => { let s = 0; for (let n = a + 1; n <= b; n++) s += u(n); return s; };
    const A = bloc(N, 2 * N), B = bloc(2 * N, 4 * N), be = Math.round(Math.log2(B / A));
    return tuple([proche(A / Math.abs((2 * N) ** be - N ** be), 16, 1e-3 * Math.max(1, A)), Math.abs(be)]);
  },
  'L2-SER | Rendre convergente une série alternée perturbée': (q) => { const u = formule(grab(q.statement, /u_n = ([^$]*)\$\./)[1], ['n']), n = 1e7; return demi(-n * (u(n) + u(n + 1)) / 2); },
  'L2-SER | Somme double sur un domaine triangulaire': (q) => {
    const u = formule(grab(q.statement, /\\sum_\{q=p\}\^\{\+\\infty\} ([^$]*)\\right\)\$/)[1], ['p', 'q']); let s = 0;
    for (let p = 0; p < 170; p++) for (let t = p; t < p + 90; t++) s += u(p, t); return frac(s);
  }
};

// ================================================================ L2-RIE
const UNIF = (t) => {
  const m = grab(t, /f_n\(x\) = ([^$]*)\$ sur \$(?:\\left)?\[0 ; ([^$]*?)(?:\\right)?\]\$/), f = formule(m[1], ['n', 'x']), b = num(m[2]), xs = [0];
  for (let i = 0; i <= 400; i++) xs.push(b * i / 400); for (let e = -12; e < 0; e += 0.02) xs.push(b * 10 ** e, b * (1 - 10 ** e));
  return Math.max(...xs.map((x) => Math.abs(f(3000, x) - f(1e13, x)))) < 0.05;
};
const RIE = {
  'L2-RIE | Norme uniforme d\'une fonction': (q) => { const m = grab(q.statement, /g\(x\) = ([^$]*)\$ sur le segment \$\[(-?\d+) ; (-?\d+)\]/), g = formule(m[1], ['x']); let M = 0; for (let i = +m[2] * 100; i <= +m[3] * 100; i++) M = Math.max(M, Math.abs(g(i / 100))); return entier(M, 1e-9); },
  'L2-RIE | Encadrer une intégrale par le minimum et le maximum': (q) => {
    const m = grab(q.statement, /f\(x\) = ([^$]*)\$ sur \$\[(-?\d+) ; (-?\d+)\]/), f = formule(m[1], ['x']), v = []; for (let i = +m[2] * 100; i <= +m[3] * 100; i++) v.push(f(i / 100));
    return tuple([Math.min(...v), Math.max(...v)].map((y) => frac(y * (m[3] - m[2]))));
  },
  'L2-RIE | Somme de Riemann lue sur une courbe': (q) => { const p = points(aria(q)).map(([, y]) => y); if (/à gauche/.test(q.statement)) p.pop(); else p.shift(); return p.reduce((a, b) => a + b, 0); },
  'L2-RIE | Primitive d\'une fonction en escalier': (q) => {
    const m = [...aria(q).matchAll(/Entre (\d) et (\d), elle vaut (-?\d)/g)].map((x) => x.slice(1).map(Number)), X = num(grab(q.statement, /F\\left\((.*?)\\right\)\$\.\*\*/)[1]);
    let s = 0; for (let t = 0.25; t < X; t += 0.5) s += m.find(([a, b]) => a < t && t < b)[2] / 2; return frac(s);
  },
  'L2-RIE | Point donné par la formule de la moyenne': (q) => {
    const m = grab(q.statement, /f\(x\) = ([^$]*)\$ et \$g\(x\) = ([^$]*)\$ sur \$\[0 ; (\d)\]/), f = formule(m[1], ['x']), g = formule(m[2], ['x']), y = simpson((x) => f(x) * g(x), 0, +m[3], 400) / simpson(g, 0, +m[3], 400);
    return frac((y - f(0)) / (f(1) - f(0)), 1e-7, 200);
  },
  'L2-RIE | Distance uniforme à la limite': (q) => {
    const m = grab(q.statement, /f_n\(x\) = ([^$]*)\$ sur \$\[0 ; (\d)\]/), f = formule(m[1], ['n', 'x']), l = q.statement.match(/simplement vers \$f\(x\) = ([^$]*)\$/), g = l ? formule(l[1], ['x']) : () => 0, n = +grab(q.statement, /\\\|f_\{(\d)\}/)[1];
    let M = 0; for (let i = 0; i <= 6000 * m[2]; i++) M = Math.max(M, Math.abs(f(n, i / 6000) - g(i / 6000))); return frac(M);
  },
  'L2-RIE | Repérer les fonctions réglées': (q) => multi(q, [
    [/lfloor/, true], [/x \\sin/, true], [/vaut \$\\frac\{1\}\{n\}\$ en chaque/, true], [/sinon/, true], [/croissante quelconque/, true],
    [/\\cos/, false], [/= \\frac\{\d+\}\{x\}\$/, false], [/rationnel/, false], [/vaut \$\d\$ en chaque/, false]
  ].map(([re, v], i) => (i === 3 ? [/x < \\frac\{1\}\{2\}/, v] : [re, v]))),
  'L2-RIE | Convergence uniforme : repérer les bonnes suites': (q) => multi(q, UNIF),
  'L2-RIE | Limite des intégrales et intégrale de la limite': (q) => {
    const f = formule(grab(q.statement, /f_n\(x\) = ([^$]*)\$ sur/)[1], ['n', 'x']), I = (n) => simpson((x) => f(n, x), 0, 1, 6000), lim = (x) => f(1e6, x);
    return tuple([demi(2 * I(800) - I(400)), demi(simpson((x) => (x < 0.01 ? x / 0.01 * lim(0.01) : lim(x)), 0, 1, 1000))]);
  },
  'L2-RIE | Nombre de rectangles pour une précision donnée': (q) => {
    const m = grab(q.statement, /\\int_\{(\d)\}\^\{(\d)\} f\(x\)\\, dx\$, avec \$f\(x\) = ([^$]*)\$/), f = formule(m[3], ['x']), a = +m[1], b = +m[2], eps = num(grab(q.statement, /d'au plus \$([^$]*)\$/)[1]);
    let K = 0; for (let i = 0; i <= 2000; i++) K = Math.max(K, Math.abs(derivee(f, a + (b - a) * i / 2000))); K = Math.round(2 * K) / 2;
    return Math.ceil(K * (b - a) ** 2 / 2 / eps - 1e-6);
  },
  'L2-RIE | Trouver l\'erreur : limite d\'une somme de Riemann': (q) => {
    const a = +grab(q.statement, /\\frac\{1\}\{n \+ (\d)k\}/)[1], vrai = Math.log(1 + a) / a, l = lignes(q);
    const s = formule(grab(l[0], /\\sum_\{k=1\}\^\{n\} ([^$]*)\$/)[1], ['k', 'n']), m = grab(l[1], /\\int_0\^\{(\d)\} \\frac\{dx\}\{([^}]*)\}/), g = formule(m[2], ['x']), p = formule(grab(l[2], /est \$([^$]*)\$/)[1], ['x']);
    return premiereFausse([egal(s(3, 7), 7 / (7 + a * 3)), egal(simpson((x) => 1 / g(x), 0, +m[1]), vrai), egal(derivee(p, 0.7), 1 / g(0.7)), egal(formule(grab(l[3], /S_n = ([^$]*)\$/)[1], [])(), vrai)]);
  },
  'L2-RIE | Hypothèse manquante': (q) => choix(q, [
    [/\$f\$ est continue sur \$\[a ; b\]\$ et \$\\int/, /positive/], [/réglée et positive/, /f\$ est continue/], [/suite de fonctions continues/, /\\infty \\to 0/], [/F\(x\) = /, /\$f\$ est continue en/], [/\$f\$ et \$g\$ sont continues/, /\$g\$ garde/]
  ]),
  'L2-RIE | Intégrale sur un segment : juger des affirmations': (q) => multi(q, [
    [/Toute fonction croissante/, true], [/même si \$f\$ a des sauts/, true], [/limite uniforme/, true], [/\\le \\int_a\^b \|f\|/, true], [/un seul point/, true], [/classe/, true],
    [/int_a\^b fg/, false], [/converge simplement/, false], [/alors \$f = g/, false], [/bornée/, false], [/Si \$\|f\|\$/, false], [/est dérivable sur/, false]
  ]),
  'L2-RIE | Ordonner une preuve : intégrale nulle d\'une fonction continue positive': (q) => ordre(q, [/^On suppose/, /^Par continuité/, /^Comme \$f\$ est positive/, /^Cette dernière/, /contredit/]),
  'L2-RIE | Ordonner une preuve : échanger limite et intégrale sur un segment': (q) => ordre(q, [/^Soit \$\\varepsilon/, /^Pour un tel/, /^On intègre/, /^L'écart/, /aussi petit/]),
  'L2-RIE | Ordonner une preuve : théorème fondamental de l\'analyse': (q) => ordre(q, [/^Soit \$h/, /^On retranche/, /^Soit \$\\varepsilon/, /^Avec cette/, /^On divise/]),
  'L2-RIE | Ordonner une preuve : première formule de la moyenne': (q) => ordre(q, [/minimum/, /^On multiplie/, /^On divise/, /valeurs intermédiaires/, /^L'égalité/]),
  'L2-RIE | Calculer un reste intégral sans intégrer': (q) => {
    const m = grab(q.statement, /R = \\int_0\^\{(\d)\} (.*)\\,f(\^\{\(\d\)\}|'+)\(t\)/), k = +grab(q.statement, /f\(t\) = \\frac\{(\d)\}/)[1], w = formule(m[2], ['t']), d = m[3][0] === '^' ? +m[3][3] : m[3].length;
    return frac(simpson((t) => w(t) * k * (-1) ** d * fact(d) / (1 + t) ** (d + 1), 0, +m[1], 4000), 1e-7, 50);
  },
  'L2-RIE | Suite d\'intégrales : établir et utiliser une récurrence': (q) => {
    const m = grab(q.statement, /I_n = \\int_\{(\d)\}\^\{(\w)\} (.*?)\\, dx/), n = +grab(q.statement, /\$\$\d?I_\{(\d)\}/)[1], c = +(grab(q.statement, /\$\$(\d?)I_\{\d\}/)[1] || 1), f = formule(m[3], ['n', 'x']);
    const I = c * simpson((x) => f(n, x), +m[1], m[2] === 'e' ? Math.E : 1, 4000), out = [];
    for (let b = -300; b <= 300; b++) { const a = /frac\{b\}\{e\}/.test(q.statement) ? I - b / Math.E : (I - b) / Math.E; if (Math.abs(a - Math.round(a)) < 1e-8 && Math.abs(a) <= 300) out.push([Math.round(a) + 0, b]); }
    return tuple(seul(out));
  },
  'L2-RIE | Retrouver une fonction à partir de son intégrale': (q) => { const H = formule(grab(q.statement, /dt = ([^$]*)\.\$\$/)[1], ['x']), y = +grab(q.statement, /Calculer \$f\((\d+)\)/)[1]; return entier(derivee((t) => H(Math.sqrt(t)), y, 1e-4), 1e-4); }
};

// ================================================================ L2-ING
/** Première intégrale « \int_{a}^{b} expression\, dt » d'un texte : [a, b, fonction] */
const integ = (s, vars = []) => {
  const m = grab(s, /\\int_\{([^{}]*)\}\^\{([^{}]*)\} (.*?)\\, d([a-z])/), b = (x) => (/-\\infty/.test(x) ? -Infinity : /infty/.test(x) ? Infinity : x === 'e' ? Math.E : num(x));
  return [b(m[1]), b(m[2]), formule(m[3], [m[4], ...vars])];
};
const quad = (f, a, b) => (a === -Infinity ? delicatInf((t) => f(t) + f(-t), 0) : b === Infinity ? delicatInf(f, a, Math.max(a + 1, 1)) : delicat(f, a, b));
/** Exposant local : f(t) se comporte comme t^e près de x */
const pente = (f, x, y = 2 * x) => Math.log2(Math.abs(f(y) / f(x))) / Math.log2(y / x);
/** Nature d'une intégrale de fonction positive, borne par borne */
const converge = ([a, b, f]) => {
  const zero = a > 0 || !(Math.abs(f(1e-9)) > 1e-3) || pente(f, 1e-9) > -0.99;
  if (b < Infinity) return zero;
  const u = f(1e6), v = f(2e6); return zero && (u === 0 || (Number.isFinite(u) && Math.log2(v / u) < -1.01));
};
const ING = {
  'L2-ING | Repérer les intégrales convergentes': (q) => multi(q, (t) => converge(integ(t))),
  'L2-ING | Intégrale avec une arctangente': (q) => { const [a, b, f] = integ(q.statement); return frac(quad(f, a, b) / Math.PI, 1e-7, 200); },
  'L2-ING | Aire sous une courbe jusqu\'à l\'infini': (q) => { const m = grab(aria(q), /à t = (\d), .* hauteur (\d)\./), f = formule(grab(q.statement, /f\(t\) = ([^$]*)\$ pour/)[1], ['t']); if (!egal(f(+m[1]), +m[2])) throw new Error('raccord'); return frac(m[1] * m[2] + quad(f, +m[1], Infinity), 1e-7, 50); },
  'L2-ING | Trouver la borne d\'une intégrale': (q) => { const m = grab(q.statement, /\\infty\} (.*?)\\, dt = ([^$]*)\.\$\$/), f = formule(m[1], ['t']), v = num(m[2]); return seul(essais((A) => egal(quad(f, A, Infinity), v), 1, 12)); },
  'L2-ING | Intégration par parties avec un logarithme': (q) => { const [a, b, f] = integ(q.statement); return frac(quad(f, a, b), 1e-7, 60); },
  'L2-ING | Exposant limite en zéro': (q) => { const f = formule(grab(q.statement, /\\frac\{(.*)\}\{t\^\\alpha\}/)[1], ['t']); return demi(pente(f, 1e-4) + 1); },
  'L2-ING | Éléments simples et logarithme': (q) => { const [a, b, f] = integ(q.statement), m = q.statement.match(/\\frac\{\\ln\(q\)\}\{(\d)\}/); return frac(Math.exp(quad(f, a, b) * (m ? +m[1] : 1)), 1e-6, 20); },
  'L2-ING | Sinusoïde amortie': (q) => { const [, , f] = integ(q.statement); return frac(simpson(f, 0, 40, 40000), 1e-7, 60); },
  'L2-ING | Choisir un changement de variable': (q) => { const m = grab(q.statement, /\\int_\{([^{}]*)\}/), f = integ(q.statement)[2]; return frac((m[1] === '0' ? quad(f, 0, Infinity) : simpson(f, -45, 45, 40000)) / Math.PI, 1e-7, 60); },
  'L2-ING | Intervalle des exposants qui font converger': (q) => {
    const g = formule(grab(q.statement, /\\frac\{1\}\{t\^\\alpha\} \\times (.*?)\\, dt/)[1], ['t']), hi = demi(pente(g, 1e-3) + 1, 0.08), s = pente(g, 1e30, 1e40); return `]${demi(s + 1, 0.05)};${hi}[`;
  },
  'L2-ING | Convergente, mais pas absolument': (q) => multi(q, (t) => {
    const e = grab(t, /infty\} (.*?)\\, dt/)[1]; if (/t\^2\)/.test(e)) return true; if (/\^2\(t\)/.test(e) || /^\\cos\(\dt\)$/.test(e)) return false;
    const amp = formule(e.replace(/\\(?:sin|cos)\(\d?t\)/, '1'), ['t']); return Math.abs(amp(1e6)) > 0 && pente(amp, 1e6) > -1.01;
  }),
  'L2-ING | Trouver l\'erreur : intégrale généralisée': (q) => ligneTexte(q, [/^Donc \$I = \\left\[-\\frac\{1\}\{t\}/, /^Par linéarité/, /qui tend vers \$0\$ a une intégrale convergente/, /^En faisant tendre \$R\$/, /^Par comparaison de fonctions positives, \$J\$/, /\\int_\{0\}\^\{1\} .*converge aussi/, /même nature que .*\{u\(u\^2/]),
  'L2-ING | Hypothèse manquante': (q) => choix(q, [
    [/\\sim g\(t\)/, /signe constant/], [/voudrait conclure :\*\* \$f\(t\) \\to 0/, /a une limite, finie ou infinie/], [/\[2 ; \+\\infty\[/, /\\gamma > 1/], [/est bornée\.\n/, /\$f\$ est positive/], [/\]0 ; 1\]/, /^\$\\sqrt\{t\}/]
  ]),
  'L2-ING | Intégrales généralisées : juger des affirmations': (q) => multi(q, [
    [/^Si \$\\int \|f\|/, true], [/si \$\\int f\$ diverge, alors \$\\int g\$ diverge/, true], [/int_x/, true], [/décroissante/, true], [/^Si \$\\int f\$ converge et si \$\\int g\$ diverge/, true], [/\\to 1\$/, true],
    [/^Si \$f\(t\) \\to 0/, false], [/^Si \$\\int f\$ converge, alors \$f\(t\)/, false], [/f\^2/, false], [/^Si \$f \\le g/, false], [/^Si \$\\int \(f \+ g\)/, false], [/si \$\\int g\$ diverge, alors \$\\int f\$ diverge/, false]
  ]),
  'L2-ING | Ordonner une preuve : la convergence absolue entraîne la convergence': (q) => ordre(q, [/^On introduit/, /^Pour tout réel/, /^Par comparaison/, /^On revient/]),
  'L2-ING | Ordonner une preuve : convergence de l\'intégrale de Dirichlet': (q) => ordre(q, [/^On fixe/, /^On obtient/, /^Dans cette égalité/, /^On traite ensuite/, /^Tous les termes/]),
  'L2-ING | Ordonner une preuve : l\'intégrale de Dirichlet ne converge pas absolument': (q) => ordre(q, [/^On découpe/, /^Sur un tel/, /^Il reste/, /^On additionne/, /^Cette somme/]),
  'L2-ING | Ordonner une preuve : deux fonctions positives équivalentes': (q) => ordre(q, [/^Le quotient/, /^On multiplie/, /^Si \$/, /^Réciproquement/, /^Les deux implications/]),
  'L2-ING | Constante qui rend une intégrale convergente': (q) => {
    const f = formule(grab(q.statement, /\\left\((.*)\\right\) dt/)[1], ['t', 'λ']), l = seul(essais((x) => Math.abs(f(1e7, x)) < 1e-9, -12, 12)), k = +(grab(q.statement, /\$(\d?)\\ln\(r\)/)[1] || 1);
    return tuple([l, frac(Math.exp(quad((t) => f(t, l), 0, Infinity) / k), 1e-6, 12)]);
  },
  'L2-ING | Équivalent d\'un reste d\'intégrale': (q) => { const f = formule(grab(q.statement, /f\(t\) = ([^$]*)\$ et/)[1], ['t']), R = (x) => quad(f, x, Infinity), b = Math.round(Math.log2(R(2e3) / R(4e3))); return tuple([proche(2 * R(4e4) * 4e4 ** b - R(2e4) * 2e4 ** b, 24, 2e-3), b]); },
  'L2-ING | Récurrence sur une famille d\'intégrales': (q) => { const f = formule(grab(q.statement, /I = \\int_\{0\}\^\{\+\\infty\} (.*?)\\, dt/)[1], ['t']); return frac(quad(f, 0, Infinity) / Math.PI, 1e-9, 6000); },
  'L2-ING | Utiliser un changement de variable qui inverse': (q) => { const [a, b, f] = integ(q.statement), l = +grab(q.statement, /\\pi\\ln\((\d)\)/)[1]; return frac(quad(f, a, b) / Math.PI / Math.log(l), 1e-7, 40); }
};

// ================================================================ L2-EDO
/** Résolution numérique de X' = F(t, X), X(a) = X0, valeur en b (Runge-Kutta) */
const rk = (F, a, X0, b, n = 4000) => {
  const h = (b - a) / n, add = (X, K, c) => X.map((x, i) => x + c * K[i]); let X = X0.slice(), t = a;
  for (let i = 0; i < n; i++) { const k1 = F(t, X), k2 = F(t + h / 2, add(X, k1, h / 2)), k3 = F(t + h / 2, add(X, k2, h / 2)), k4 = F(t + h, add(X, k3, h)); X = X.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); t += h; }
  return X;
};
/** Coefficients de y'', y' et y dans un premier membre à coefficients constants */
const coefs = (s) => ["y''", "y'(?!')", "y(?!')"].map((l) => { const m = s.match(new RegExp(`([+-]?) ?(\\d*)${l}`)); return m ? (m[1] === '-' ? -1 : 1) * (m[2] || 1) : 0; });
const lineaire = (M) => (t, X) => M.map((l) => l.reduce((s, c, j) => s + c * X[j], 0));
const sys2 = (a, b, c, d, e, f) => { const D = a * d - b * c; return [(e * d - b * f) / D, (a * f - e * c) / D]; };
const EDO = {
  'L2-EDO | Retrouver l\'équation à partir de ses solutions': (q) => {
    const f = formule(grab(q.statement, /y\(t\) = ([\s\S]*?), \\quad/)[1], ['t', 'A', 'B']), h = 1e-3, t = 0.4;
    const L = [[1, 0], [0, 1]].map(([A, B]) => { const g = (x) => f(x, A, B), d1 = (g(t - 2 * h) - 8 * g(t - h) + 8 * g(t + h) - g(t + 2 * h)) / (12 * h), d2 = (-g(t - 2 * h) + 16 * g(t - h) - 30 * g(t) + 16 * g(t + h) - g(t + 2 * h)) / (12 * h * h); return [d1, g(t), -d2]; });
    return tuple(sys2(L[0][0], L[0][1], L[1][0], L[1][1], L[0][2], L[1][2]).map((x) => entier(x, 1e-3)));
  },
  'L2-EDO | Calculer un wronskien': (q) => { const m = grab(q.statement, /y_1\(t\) = ([^$]*)\$ et \$y_2\(t\) = ([^$]*)\$/), f = formule(m[1], ['t']), g = formule(m[2], ['t']), W = (t) => f(t) * derivee(g, t) - derivee(f, t) * g(t); return tuple([entier(W(0)), entier(Math.log(W(0.5) / W(0)) * 2)]); },
  'L2-EDO | Écrire une équation d\'ordre 2 comme un système': (q) => { const [a, b, c] = coefs(grab(q.statement, /équation \$([^$]*) = 0\$/)[1]); return tuple([frac(-c / a), frac(-b / a)]); },
  'L2-EDO | Pente d\'une solution en un point': (q) => { const f = formule(grab(q.statement, /y' = ([^$]*)\$/)[1], ['t', 'y']), m = grab(q.statement, /\((-?\d) ; (-?\d)\)/); return f(+m[1], +m[2]) + 0; },
  'L2-EDO | Prévoir la limite d\'une solution sur une figure': (q) => {
    const a = aria(q), R = grab(a, /en (-?\d), (-?\d), (-?\d)\./).slice(1).map(Number), sg = [...a.matchAll(/elle est (négative|positive)/g)].map((m) => (m[1] === 'positive' ? 1 : -1)); let y = num(grab(q.statement, /y\(0\) = ([^$]*)\$/)[1]);
    for (let i = 0; i < 40000; i++) { const z = R.filter((x) => x < y).length; y += 0.001 * sg[z] * Math.min(1, ...R.map((x) => Math.abs(y - x))); if (Math.abs(y) > 20) throw new Error('solution non bornée'); } return entier(y, 1e-2);
  },
  'L2-EDO | Second membre sinusoïdal': (q) => {
    const m = grab(q.statement, /y' \+ (\d?)y = ([^$]*)\$/), f = formule(m[2], ['t']), w = +(grab(m[2], /\((\d?)t\)/)[1] || 1), F = (t, [y]) => [f(t) - (m[1] || 1) * y], T = 2 * Math.PI / w * Math.ceil(5 * w), X = rk(F, 0, [0], T, 20000);
    return tuple([frac(X[0], 1e-6, 60), frac(rk(F, T, X, T + Math.PI / 2 / w)[0], 1e-6, 60)]);
  },
  'L2-EDO | Équation à coefficient variable': (q) => { const m = grab(q.statement, /t\\,y' \+ (\d?)y = ([^$]*)\$ telle que \$y\(1\) = (-?\d+)\$/), f = formule(m[2], ['t']); return frac(rk((t, [y]) => [(f(t) - (m[1] || 1) * y) / t], 1, [+m[3]], 2)[0], 1e-8, 16); },
  'L2-EDO | Faire évoluer un wronskien sans connaître les solutions': (q) => {
    const m = grab(q.statement, /t\\,y'' ([+-]) (\d?)y' \+ (\d?)t\\,y = 0/), a = (m[1] === '-' ? -1 : 1) * (m[2] || 1), b = +(m[3] || 1), w = +grab(q.statement, /vaut \$(\d)\$/)[1], T = +grab(q.statement, /W\((\d)\)/)[1], F = (t, [y, z]) => [z, -a / t * z - b * y];
    const u = rk(F, 1, [1, 0.5], T), v = rk(F, 1, [0, w], T); return frac(u[0] * v[1] - u[1] * v[0], 1e-6, 100);
  },
  'L2-EDO | Solution constante d\'un système avec second membre': (q) => { const [A, B] = matrices(q.statement.split('a une seule')[0]), out = []; for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) if (A.every((l, i) => l[0] * x + l[1] * y + B[i][0] === 0)) out.push([x, y]); return tuple(seul(out)); },
  'L2-EDO | Résonance avec une racine double': (q) => {
    const m = grab(q.statement, /équation \$([^$]*?) = ([^$]*)\$ a une/), [, b, c] = coefs(m[1]), f = formule(m[2], ['t']), r = -b / 2, F = (t, [y, z]) => [z, f(t) - b * z - c * y], z = (t) => rk(F, 0, [0, 0], t)[0] * Math.exp(-r * t);
    return tuple(sys2(1, 1, 4, 8, z(1), z(2)).map((x) => frac(x, 1e-6, 12)));
  },
  'L2-EDO | Dimension de l\'espace des solutions sur tout ℝ': (q) => { const m = grab(q.statement, /\$\$(\d?)(?:t|\(t [+-] \d\))\\,y'\(t\) = (-?\d*)y\(t\)/), n = (m[2] === '-' ? -1 : +(m[2] || 1)) / (m[1] || 1), taux = (h) => h ** n / h; return taux(1e-40) > 1e3 ? 0 : taux(1e-40) < 1e-1 ? 2 : 1; },
  'L2-EDO | Systèmes dont toutes les solutions tendent vers zéro': (q) => multi(q, (t) => {
    const A = matrices(t)[0], mul = (P, Q) => P.map((l) => [0, 1].map((j) => l[0] * Q[0][j] + l[1] * Q[1][j])); let E = [rk(lineaire(A), 0, [1, 0], 1, 400), rk(lineaire(A), 0, [0, 1], 1, 400)];
    for (let i = 0; i < 7; i++) E = mul(E, E); return Math.max(...E.flat().map(Math.abs)) < 1e-3;
  }),
  'L2-EDO | Loi de refroidissement': (q) => { const a = +grab(q.statement, /\\theta\(t\) - (\d+)/)[1], v = [...q.statement.matchAll(/\\theta\((\d+)\) = (\d+)/g)].map((m) => [+m[1], +m[2]]), T = +grab(q.statement, /Calculer \$\\theta\((\d+)\)/)[1], k = -Math.log((v[1][1] - a) / (v[0][1] - a)) / v[1][0]; return entier(rk((t, [y]) => [-k * (y - a)], 0, [v[0][1]], T)[0], 1e-6); },
  'L2-EDO | Trouver l\'erreur : équation différentielle': (q) => ligneTexte(q, [/^La condition \$y\(0\) = (\d)\$ donne \$C = \1\$/, /il existe une solution de la forme \$\\mu e/, /^Ses solutions sont/, /^On remplace \$t\$ par \$1\$/, /est de dimension \$1\$/, /il reste \$C\(t\)e/, /donne donc \$B = 0\$/]),
  'L2-EDO | Hypothèse manquante': (q) => choix(q, [[/réunion d'intervalles/, /\$D\$ est un intervalle/], [/est une base/, /\\neq 0/], [/y' = g\(y\)/, /mathcal/], [/tendent vers \$0\$/, /valeurs propres de/], [/\$y_1 = y_2\$/, /y_1\(t_0\) = y_2\(t_0\)/]]),
  'L2-EDO | Équations différentielles : juger des affirmations': (q) => multi(q, [
    [/^La différence/, true], [/wronskien/, true], [/y'\(t_0\) = 0/, true], [/dimension \$2\$/, true], [/^Toute solution maximale de \$X'/, true],
    [/^La somme/, false], [/y\^2/, false], [/ne s'annule jamais\.$/, false], [/racines de/, false], [/matrices carrées/, false], [/bornées/, false]
  ].map(([re, v], i) => (i === 7 ? [/^Une solution non nulle/, v] : [re, v]))),
  'L2-EDO | Ordonner une preuve : solutions de l\'équation homogène d\'ordre 1': (q) => ordre(q, [/auxiliaire/, /^On la dérive/, /^Comme \$y\$/, /est un intervalle/, /^On multiplie/]),
  'L2-EDO | Ordonner une preuve : le wronskien est nul partout ou jamais': (q) => ordre(q, [/^On dérive/, /^On remplace/, /^On arrive/, /^Ses solutions/, /^Une exponentielle/]),
  'L2-EDO | Ordonner une preuve : l\'espace des solutions homogènes est de dimension 2': (q) => ordre(q, [/contient la fonction nulle/, /^Sur cet espace/, /^Le théorème de Cauchy/, /isomorphisme\.$/, /^Deux espaces/]),
  'L2-EDO | Ordonner une preuve : une solution bornée et monotone tend vers un équilibre': (q) => ordre(q, [/croissante et majorée/, /^Par continuité/, /^On suppose/, /^Alors/, /^Ce minorant/]),
  'L2-EDO | Variation des constantes : second membre en un sur cosinus': (q) => {
    const m = grab(q.statement, /y'' \+ (\d*)y = (\\frac\{.*?\)\}),/), w = Math.sqrt(+(m[1] || 1)), f = formule(m[2], ['t']), t = [0.5 / w, 1 / w], v = t.map((x) => rk((s, [y, z]) => [z, f(s) - w * w * y], 0, [0, 0], x)[0]);
    const C = (x) => Math.cos(w * x) * Math.log(Math.cos(w * x)), S = (x) => x * Math.sin(w * x); return tuple(sys2(C(t[0]), S(t[0]), C(t[1]), S(t[1]), v[0], v[1]).map((x) => frac(x, 1e-6, 40)));
  },
  'L2-EDO | Variation des constantes avec une racine double': (q) => {
    const m = grab(q.statement, /\$\$([^$]*?) = (\\frac[^$]*?)\$\$/), [, b, c] = coefs(m[1]), f = formule(m[2], ['t']), g = formule(grab(q.statement, /y\(t\) = ([^$]*)\$/)[1].replace('\\mu\\,', ''), ['t']), t = 1.3, h = 1e-3;
    return frac(f(t) / ((g(t + h) - 2 * g(t) + g(t - h)) / h / h + b * derivee(g, t) + c * g(t)), 6e-4, 12);
  },
  'L2-EDO | Système avec une valeur propre double': (q) => { const [A, X] = matrices(q.statement.split('s\'écrit')[0]), l = (A[0][0] + A[1][1]) / 2, x0 = X.map((r) => r[0]), x1 = rk(lineaire(A), 0, x0, 1); return tuple(x1.map((x, i) => entier(x * Math.exp(-l) - x0[i], 1e-6))); },
  'L2-EDO | Système avec des valeurs propres complexes': (q) => { const [A, X] = matrices(q.statement.replace(/\\begin\{pmatrix\} x.*?\\end\{pmatrix\}/, '')), a = (A[0][0] + A[1][1]) / 2, b = Math.sqrt(det(A) - a * a), t = Math.PI / 2 / b; return tuple([a, entier(b), frac(rk(lineaire(A), 0, X.map((r) => r[0]), t)[0] * Math.exp(-a * t), 1e-7, 6)]); }
};

// ================================================================ L2-PAR
const gamma = (x) => delicatInf((t) => t ** (x - 1) * Math.exp(-t), 0);
const PAR = {
  'L2-PAR | Domaine de définition d\'une intégrale à paramètre': (q) => {
    const m = grab(q.statement, /\\int_\{(\d)\}\^\{([^{}]*)\} (.*?)\\, dt\$/), f = formule(m[3], ['t', 'x']), exp = m[1] === '0' && /infty/.test(m[2]) && !/e\^\{-t\}/.test(m[3]);
    const s = exp ? (x) => -Math.log(f(1, x)) : (x) => pente((t) => f(t, x), m[1] === '1' ? 1e3 : 1e-9), but = exp ? 0 : -1, a = s(0), b = s(1); return frac((but - a) / (b - a), 1e-6, 4);
  },
  'L2-PAR | Limite simple en un point fixé': (q) => { const f = formule(grab(q.statement, /f_n\(t\) = (.*?)\$\. La/)[1], ['t', 'n']), t = num(grab(q.statement, /f\\left\((.*?)\\right\)\$\.\*\*/)[1]); return proche(f(t, /t\^n|-nt/.test(q.statement) ? 400 : 3e6), 10, 1e-4); },
  'L2-PAR | Retrouver x avec la fonction Gamma': (q) => { const k = num(grab(q.statement, /= (.*?) \\times \\Gamma\(x\)/)[1]), x = seul(essais((n) => egal(gamma(n / 2 + 2) / gamma(n / 2), k, 1e-7), 1, 20)); return frac(x / 2); },
  'L2-PAR | Reconnaître une bonne fonction dominante': (q) => {
    const f = formule(grab(q.statement, /\\int_0\^\{\+\\infty\} (.*?)\\, dt/)[1], ['x', 't']), xs = []; for (let i = 0; i <= 200; i++) xs.push(i / 20); const ts = []; for (let i = 1; i <= 200; i++) ts.push(i / 10);
    return multi(q, (p) => { const e = grab(p, /= ([^$]*)\$/)[1]; if (/x/.test(e)) return false; const g = formule(e, ['t']); return converge([0, Infinity, g]) && ts.every((t) => xs.every((x) => Math.abs(f(x, t)) <= g(t) + 1e-12)); });
  },
  'L2-PAR | Dominer sur un segment de paramètres': (q) => {
    const m = grab(q.statement, /x \\in \[(\d) ; (\d)\]\$ et \$t \\ge 0\$, soit \$f\(x, t\) = ([^$]*)\$/), e = m[3].replace(/\\cos\(t\)|\\sin\(xt\)/, ''), f = formule(e, ['x', 't']), a = +m[1], b = +m[2]; let C = 0; for (let i = 0; i <= 100; i++) C = Math.max(C, f(a + (b - a) * i / 100, 0));
    // Plus grand k tel que Ce^{-kt} majore pour t grand
    let k = Infinity; for (let i = 0; i <= 100; i++) k = Math.min(k, Math.log(C / f(a + (b - a) * i / 100, 40)) / 40); return tuple([entier(C), Math.round(k - 0.2)]);
  },
  'L2-PAR | Limite d\'intégrales avec des puissances': (q) => {
    const m = grab(q.statement, /\\int_\{0\}\^\{([^{}]*)\} (.*?)\\, dt/), n = 20001, h = formule(m[2], ['t', 'n']), f = (t) => (t > 1.02 && m[1].includes('infty') ? NaN : h(t, n));
    if (!m[1].includes('infty')) return frac(delicat((t) => h(t, 200), 0, 1) + delicat((t) => h(t, 200), 1, +m[1]), 2e-2, 1);
    // Au-delà de 1, la fonction est évaluée à n = 150 sur [1 ; 60], puis prolongée par son comportement en puissance
    const g = (t) => h(t, 150), A = simpson(g, 0, 1, 40000) + simpson(g, 1, 60, 200000), p = -pente(g, 30), B = A + 60 * g(60) / (p - 1); return proche(B, 4, 4e-2);
  },
  'L2-PAR | Dériver deux fois sous l\'intégrale': (q) => { const f = formule(grab(q.statement, /\\int_\{0\}\^\{\+\\infty\} (.*?)\\, dt/)[1], ['t', 'x']), h = 0.002, F = (x) => simpson((t) => f(t, x), 0, 40, 8000), D = (e) => (F(e) - 2 * F(0) + F(-e)) / e / e; return frac((4 * D(h) - D(2 * h)) / 3, 1e-4, 27); },
  'L2-PAR | Limites d\'une intégrale à paramètre': (q) => { const f = formule(grab(q.statement, /\\int_\{0\}\^\{1\} (.*?)\\, dt/)[1], ['t', 'x']), F = (x) => delicat((t) => f(t, x), 0, 1); return tuple([proche(F(1e-7), 5, 1e-3), proche(F(1e7), 5, 1e-3)]); },
  'L2-PAR | Quand la domination est impossible': (q) => { const f = formule(grab(q.statement, /f_n\(t\) = (.*?)\$, et/)[1], ['t', 'n']); return tuple([frac((delicatInf((t) => f(t, 40), 0, 1) + delicatInf((t) => f(t, 40), 0, 40)) / 2, 1e-4, 5), frac(simpson((t) => f(t || 1e-6, 1e12), 0, 40, 20000), 1e-4, 5)]); },
  'L2-PAR | Puissance de logarithme par dérivation': (q) => { const [a, b, f] = integ(q.statement); return frac(quad(f, a, b), 1e-8, 700); },
  'L2-PAR | Trouver l\'erreur : intégrale à paramètre': (q) => ligneTexte(q, [/ne dépend pas de \$n\$ : le théorème/, /l'hypothèse de domination est vérifiée/, /^La dérivée partielle par rapport à \$x\$ de la fonction à intégrer est \$-\d+xt/, /\\Gamma\(n\) = n!/, /^On dérive sous l'intégrale : \$F'\(x\) = -\\int_0\^\{x\}/, /on a aussi \$nI_n \\to 0/]),
  'L2-PAR | Hypothèse manquante': (q) => choix(q, [[/converge simplement vers une fonction continue/, /\|f_n\(t\)\| \\le \\varphi/], [/\$F\$ est continue/, /^Sur chaque segment/], [/conclure :\*\* \$F'\(x\)/, /^Sur chaque segment de valeurs de \$x\$, \$\\left\|/], [/u_n\(t\)/, /\|u_n\|/]]),
  'L2-PAR | Intégrales à paramètre : juger des affirmations': (q) => multi(q, [
    [/il suffit de dominer \$f\$ sur chaque segment/, true], [/= x\\,\\Gamma/, true], [/croissante en/, true], [/convexe/, true], [/^Sur un segment/, true],
    [/uniformément/, false], [/ne peut pas dominer/, false], [/= n!/, false], [/acceptable/, false], [/elle-même/, false], [/x = 0/, false]
  ]),
  'L2-PAR | Ordonner une preuve : continuité sous le signe intégrale': (q) => ordre(q, [/^Soit \$\(x_n\)/, /^Pour chaque \$t\$/, /^De plus/, /^Ces deux points/, /était quelconque/]),
  'L2-PAR | Ordonner une preuve : équation fonctionnelle de Gamma': (q) => ordre(q, [/^On part/, /^On l'intègre/, /^Le crochet/, /^Il reste/, /^On sort/]),
  'L2-PAR | Ordonner une preuve : limite nulle d\'une transformée de Laplace': (q) => ordre(q, [/est bornée : il existe/, /^On multiplie/, /^On intègre/, /^Cette dernière/, /^On fait tendre/]),
  'L2-PAR | Ordonner une preuve : dériver l\'intégrale de Gauss avec un paramètre': (q) => ordre(q, [/^La dérivée partielle/, /^Elle est majorée/, /^Cette domination/, /^On intègre par parties/, /^Le crochet/]),
  'L2-PAR | Équation différentielle vérifiée par F': (q) => { const f = formule(grab(q.statement, /\\int_\{0\}\^\{\+\\infty\} (.*?)\\, dt/)[1], ['t', 'x']), F = (x) => simpson((t) => f(t, x), 0, 9, 4000); return frac(derivee(F, 0.7, 1e-4) / 0.7 / F(0.7), 1e-5, 12); },
  'L2-PAR | Intégrer une série terme à terme': (q) => { const [a, b, f] = integ(q.statement); return frac(quad(f, a, b) / Math.PI ** 2, 1e-7, 200); },
  'L2-PAR | Introduire un paramètre pour calculer une intégrale': (q) => { const [a, b, f] = integ(q.statement); return frac(Math.exp(quad(f, a, b)), 1e-6, 5); },
  'L2-PAR | Sinus sur t avec un facteur exponentiel': (q) => { const [, , f] = integ(q.statement); return frac(simpson((t) => f(t || 1e-9), 0, 45, 60000) / Math.PI, 1e-6, 12); }
};

// ================================================================ L2-MUL
/** Tranche d'un polygone convexe : valeurs de l'autre coordonnée quand la coordonnée d'indice i vaut c */
const tranche = (S, i, c) => { const v = []; S.forEach((p, k) => { const q = S[(k + 1) % S.length]; if (p[i] === c) v.push(p[1 - i]); if ((p[i] - c) * (q[i] - c) < 0) v.push(p[1 - i] + (q[1 - i] - p[1 - i]) * (c - p[i]) / (q[i] - p[i])); }); return [Math.min(...v), Math.max(...v)]; };
/** Intégrale double itérée : x de a à b, y de lo(x) à hi(x) */
const int2 = (f, a, b, lo, hi, n = 60) => simpson((x) => simpson((y) => f(x, y), lo(x), hi(x), n), a, b, n);
/** Même calcul avec des bornes arrondies (racines carrées) */
const int2r = (f, a, b, lo, hi) => delicat((x) => simpson((y) => f(x, y), lo(x), hi(x), 40), a, b, 0.04);
const MUL = {
  'L2-MUL | Lire les bornes d\'une intégrale double': (q) => { const m = grab(q.statement, /Pour \$([xy]) = (\d)\$/); return tuple(tranche(points(aria(q)), m[1] === 'x' ? 0 : 1, +m[2]).map((x) => frac(x))); },
  'L2-MUL | Aire d\'un secteur de couronne': (q) => {
    const m = grab(q.statement, /que \$(?:(\d+) \\le )?x\^2 \+ y\^2 \\le (\d+)\$ et \$([^$]*)\$/), C = m[3], ok = (x, y) => ({ '0 \\le y \\le x': y >= 0 && y <= x, 'x \\ge 0 \\text{ et } y \\ge 0': x >= 0 && y >= 0, 'y \\ge 0': y >= 0, '0 \\le x \\le y': x >= 0 && x <= y, 'y \\ge |x|': y >= Math.abs(x), 'y \\ge 0 \\text{ et } y \\ge -x': y >= 0 && y >= -x }[C]);
    let n = 0; for (let i = 0; i < 3600; i++) if (ok(Math.cos((i + 0.5) * Math.PI / 1800), Math.sin((i + 0.5) * Math.PI / 1800))) n++; return frac((m[2] - (m[1] || 0)) * n / 3600);
  },
  'L2-MUL | Intégrale triple sur un pavé': (q) => { const b = [...grab(q.statement, /P = ([^$]*)\$/)[1].matchAll(/0 ; (\d)/g)].map((m) => +m[1]), f = formule(grab(q.statement, /iiint_P \((.*?)\)\\, dx/)[1], ['x', 'y', 'z']); return frac(simpson((z) => int2((x, y) => f(x, y, z), 0, b[0], () => 0, () => b[1], 10), 0, b[2], 10), 1e-7, 40); },
  'L2-MUL | Nouvelles bornes après inversion': (q) => { const S = points(aria(q)), Y = Math.max(...S.map((p) => p[1])), [u, v] = tranche(S, 1, Y / 2), my = /_\{my\}/.test(q.statement); return tuple(my ? [Y, frac(u / (Y / 2)), v] : [Y, frac(v / (Y / 2))]); },
  'L2-MUL | Intégrale sur un triangle lu sur une figure': (q) => { const [A, B, C] = points(aria(q)), f = formule(grab(q.statement, /iint_T \((.*?)\)\\, dx/)[1], ['x', 'y']), J = Math.abs(det([[B[0] - A[0], C[0] - A[0]], [B[1] - A[1], C[1] - A[1]]])); return frac(J * int2((s, t) => f(A[0] + s * (B[0] - A[0]) + t * (C[0] - A[0]), A[1] + s * (B[1] - A[1]) + t * (C[1] - A[1])), 0, 1, () => 0, (s) => 1 - s, 10), 1e-7, 12); },
  'L2-MUL | Volume par tranches horizontales': (q) => { const m = grab(q.statement, /z = (\d)\$\. .* côtés \$([^$]*)\$ et \$([^$]*)\$/), f = formule(m[2], ['z']), g = formule(m[3], ['z']); return frac(simpson((z) => f(z) * g(z), 0, +m[1], 20), 1e-7, 12); },
  'L2-MUL | Repérer les intégrales nulles par symétrie': (q) => {
    const R = q.statement.match(/rayon \$(\d)\$/), r = q.statement.match(/\[-(\d) ; \d\] \\times \[-(\d) ;/);
    return multi(q, (t) => { const f = formule(grab(t, /= ([^$]*)\$/)[1], ['x', 'y']), I = R ? int2r(f, -R[1], +R[1], (x) => -Math.sqrt(R[1] ** 2 - x * x), (x) => Math.sqrt(R[1] ** 2 - x * x)) : int2(f, -r[1], +r[1], () => -r[2], () => +r[2]); return Math.abs(I) < 1e-9; });
  },
  'L2-MUL | Quart de couronne en polaires': (q) => {
    const m = grab(q.statement, /(?:(\d+) \\le|0 <) x\^2 \+ y\^2 \\le (\d+)/), f = formule(grab(q.statement, /iint_D (.*?)\\, dx/)[1], ['x', 'y']), Q = (R) => (R ? int2r((x, y) => f(x, y || 1e-12), 0, R, () => 0, (x) => Math.sqrt(R * R - x * x)) : 0);
    return proche(Q(Math.sqrt(m[2])) - Q(Math.sqrt(m[1] || 0)), 8, 8e-3);
  },
  'L2-MUL | Intégrale triple en coordonnées cylindriques': (q) => {
    const c = grab(q.statement, /que \$([^$]*)\$\./)[1], f = formule(grab(q.statement, /iiint_V (.*?)\\, dx/)[1], ['x', 'y', 'z']), h = +grab(c, /z \\le (\d)$/)[1], cyl = c.match(/\\le (\d) \\text/), R = /\\le z\^2/.test(c) ? (z) => z : cyl ? () => Math.sqrt(cyl[1]) : (z) => Math.sqrt(z);
    // Section carrée ramenée au disque : intégrale en x puis y
    return proche(simpson((z) => { const r = R(z); return r ? int2r((x, y) => f(x, y, z), -r, r, (x) => -Math.sqrt(Math.max(0, r * r - x * x)), (x) => Math.sqrt(Math.max(0, r * r - x * x))) : 0; }, 0, h, 16) / Math.PI, 10, 1e-2);
  },
  'L2-MUL | Disque décentré': (q) => {
    const e = formule(grab(q.statement, /D = \\\{\(x, y\) : (.*?) \\le 0/)[1], ['x', 'y']), f = formule(grab(q.statement, /iint_D \((.*?)\)\\, dx/)[1], ['x', 'y']), a = -(e(1, 0) - e(-1, 0)) / 4, b = -(e(0, 1) - e(0, -1)) / 4, R = Math.sqrt(a * a + b * b - e(0, 0));
    return frac(int2r(f, a - R, a + R, (x) => b - Math.sqrt(Math.max(0, R * R - (x - a) ** 2)), (x) => b + Math.sqrt(Math.max(0, R * R - (x - a) ** 2))) / Math.PI, 1e-6, 2);
  },
  'L2-MUL | Trouver l\'erreur : intégrale double': (q) => ligneTexte(q, [/par \$dr\\, d\\theta\$/, /^On échange les deux intégrales/, /^Donc, par symétrie/, /^Donc \$I = \\left\(\\int_0/, /dx\\, dy = 2\\, du/, /^Or \$\\int_0/, /décrit par \$0 \\le \\theta \\le \\pi\$/, /^Une primitive de \$\\frac\{\((\d) - x\)\^2\}\{2\}\$ est \$\\frac\{\(\1 - x\)\^3\}/]),
  'L2-MUL | Hypothèse manquante': (q) => choix(q, [[/intégrales itérées/, /\$f\$ est positive/], [/jacobien ne s'annule pas/, /injective/], [/iint_D f = 0/, /positive sur/], [/g\(x\)\\,h\(y\)/, /^\$D = \[a/]]),
  'L2-MUL | Intégrales multiples : juger des affirmations': (q) => multi(q, [
    [/2x, 3y/, true], [/x\^3y\^2/, true], [/rotation/, true], [/même si le résultat est infini/, true], [/m \\le f \\le M/, true],
    [/= dr\\, d/, false], [/= du\\, dv/, false], [/est nulle sur/, false], [/boule/, false], [/iint_D fg/, false], [/int_0\^x/, false]
  ]),
  'L2-MUL | Ordonner une preuve : valeur de l\'intégrale de Gauss': (q) => ordre(q, [/^On écrit \$I\^2/, /^La fonction étant/, /^On passe en polaires/, /^Grâce au/, /^Donc \$I\^2/]),
  'L2-MUL | Ordonner une preuve : volume de la boule par tranches': (q) => ordre(q, [/^On coupe/, /^Cette section/, /^Son aire/, /^D'après Fubini/, /^On trouve/]),
  'L2-MUL | Ordonner une preuve : une intégrale nulle par symétrie': (q) => ordre(q, [/^On fait/, /^Son jacobien/, /^La formule/, /^Dans cette dernière/, /^On obtient/]),
  'L2-MUL | Ordonner une preuve : intégrale d\'une fonction du rayon': (q) => ordre(q, [/^On utilise/, /^On vérifie d'abord/, /^On calcule/, /^La formule/, /^L'intégrale intérieure/]),
  'L2-MUL | Intégrale triple sur un tétraèdre': (q) => {
    const g = formule(grab(q.statement, /z \\ge 0\$ et \$(.*?) \\le 1/)[1], ['x', 'y', 'z']), a = 1 / g(1, 0, 0), b = 1 / g(0, 1, 0), c = 1 / g(0, 0, 1), f = formule(grab(q.statement, /iiint_T (.*?)\\, dx/)[1], ['x', 'y', 'z']);
    return frac(int2((x, y) => simpson((z) => f(x, y, z), 0, c * (1 - x / a - y / b), 12), 0, a, () => 0, (x) => b * (1 - x / a), 80), 2e-5, 60);
  },
  'L2-MUL | Changement de variables non linéaire': (q) => {
    const m = grab(q.statement, /(\d) \\le xy \\le (\d),\\ (\d?)x \\le y \\le (\d)x/), [p, r, a, b] = [+m[1], +m[2], +(m[3] || 1), +m[4]], f = formule(grab(q.statement, /iint_D (.*?)\\, dx/)[1], ['x', 'y']);
    // Coupe à x fixé : max(ax, p/x) <= y <= min(bx, r/x), par morceaux entre les points d'intersection
    const X = [p / b, p / a, r / b, r / a].map(Math.sqrt).sort((u, v) => u - v); let s = 0; for (let i = 0; i < 3; i++) if (X[i + 1] - X[i] > 1e-12) s += int2(f, X[i], X[i + 1], (x) => Math.max(a * x, p / x), (x) => Math.min(b * x, r / x), 200);
    return frac(s / Math.log(b / a), 1e-6, 6);
  },
  'L2-MUL | Inverser l\'ordre pour rendre le calcul possible': (q) => {
    const m = grab(q.statement, /\\int_\{0\}\^\{(\\frac\{\d\}\{\d\}|\d)\} \\left\(\\int_\{(.*?)\}\^\{(\d)\} (.*?)\\, dx/), lo = formule(m[2], ['y']), f = formule(m[4], ['x']), I = simpson((y) => simpson(f, lo(y), +m[3], 200), 0, num(m[1]), 200), M = m[3] ** 2;
    return tuple([frac(I / (/sin\(m\)/.test(q.statement) ? Math.sin(M) : Math.exp(M) - 1), 1e-4, 6), M]);
  },
  'L2-MUL | Constante qui donne une intégrale égale à 1': (q) => { const m = grab(q.statement, /0 \\le ([xy]) \\le [xy] \\le (\d)/), f = formule(grab(q.statement, /iint_T K(?:\\,)?(.*?)\\, dx/)[1] || '1', ['x', 'y']); return frac(1 / int2((s, t) => (m[1] === 'x' ? f(t, s) : f(s, t)), 0, +m[2], () => 0, (s) => s, 200), 1e-6, 800); }
};

// ================================================================ L2-PRB
/** Tableau Markdown d'une loi conjointe : liste de [x, y, probabilité ou NaN] */
const couple = (s) => { const L = s.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim().replace(/\$/g, ''))), xs = L[0].slice(1).map((c) => +c.split('=')[1]); return L.slice(2).flatMap((l) => l.slice(1).map((c, j) => [xs[j], +l[0].split('=')[1], /^[a-z]$/.test(c) ? NaN : num(c)])); };
const esp = (loi, f) => loi.reduce((s, [x, y, p]) => s + f(x, y) * p, 0);
/** Tous les n-uplets d'entiers de 1 à m */
const uplets = (m, n) => (n ? uplets(m, n - 1).flatMap((t) => Array.from({ length: m }, (_, i) => [...t, i + 1])) : [[]]);
const PRB = {
  'L2-PRB | Loi conjointe : case effacée et loi marginale': (q) => { const L = couple(q.statement), a = 1 - L.reduce((s, l) => s + (l[2] || 0), 0), k = +grab(q.statement, /P\(X = (-?\d)\)\\big/)[1]; return tuple([frac(a), frac(L.reduce((s, l) => s + (l[0] === k ? (Number.isNaN(l[2]) ? a : l[2]) : 0), 0))]); },
  'L2-PRB | Événements indépendants : retrouver une probabilité': (q) => { const m = grab(q.statement, /P\(A\) = ([^$]*)\$ et \$P\(A \\cup B\) = ([^$]*)\$/); return frac(1 - (1 - num(m[2])) / (1 - num(m[1]))); },
  'L2-PRB | Loi uniforme sur des entiers consécutifs': (q) => { const m = grab(q.statement, /de \$(-?\d+)\$ à \$(-?\d+)\$/), x = []; for (let i = +m[1]; i <= +m[2]; i++) x.push(i); const e = x.reduce((a, b) => a + b, 0) / x.length; return tuple([frac(e), frac(x.reduce((a, b) => a + (b - e) ** 2, 0) / x.length)]); },
  'L2-PRB | Seuil donné par l\'inégalité de Markov': (q) => { const m = grab(q.statement, /E\(X\) = (\d+)\$/)[1], p = num(grab(q.statement, /P\(X \\ge a\) \\le ([^$]*)\$/)[1].replace('{,}', '.')); return entier(m / p); },
  'L2-PRB | Loi conditionnelle lue dans un tableau': (q) => { const L = couple(q.statement), m = grab(q.statement, /P\(X = (-?\d) \\mid Y = (\d)\)/), C = L.filter((l) => l[1] === +m[2]), S = C.reduce((s, l) => s + l[2], 0); return tuple([frac(C.find((l) => l[0] === +m[1])[2] / S), frac(esp(C, (x) => x) / S)]); },
  'L2-PRB | Formule de Bayes avec trois causes': (q) => { const p = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), z = 'ABC'.indexOf(grab(q.statement, /vienne de \$([ABC])\$/)[1]), w = [0, 1, 2].map((i) => p[i] * p[i + 3]); return frac(w[z] / (w[0] + w[1] + w[2]), 1e-9, 400); },
  'L2-PRB | Tirage sans remise': (q) => {
    const [R, B] = [...q.statement.matchAll(/\$(\d+)\$ boules (?:rouges|bleues)/g)].map((m) => +m[1]), n = +grab(q.statement, /On tire \$(\d)\$/)[1], k = +grab(q.statement, /P\(X = (\d)\)/)[1];
    let tot = 0, ok = 0, s = 0; for (let e = 0; e < 1 << (R + B); e++) { let c = 0, rouge = 0; for (let i = 0; i < R + B; i++) if (e >> i & 1) { c++; if (i < R) rouge++; } if (c === n) { tot++; s += rouge; if (rouge === k) ok++; } }
    return /E\(X\)/.test(q.statement) ? tuple([frac(ok / tot, 1e-9, 1000), frac(s / tot)]) : frac(ok / tot, 1e-9, 1000);
  },
  'L2-PRB | Compléter un tableau de variables indépendantes': (q) => { const L = couple(q.statement), a = L[0][2], b = L[2][2], k = (1 - a - b) / (a + b); return tuple([frac(k * a, 1e-9, 200), frac(k * b, 1e-9, 200)]); },
  'L2-PRB | Loi du plus grand ou du plus petit résultat': (q) => { const n = +grab(q.statement, /lance \$(\d)\$/)[1], m = +grab(q.statement, /à \$(\d)\$ faces/)[1], k = +grab(q.statement, /P\(M = (\d)\)/)[1], g = /plus grand/.test(q.statement), T = uplets(m, n); return frac(T.filter((t) => (g ? Math.max(...t) : Math.min(...t)) === k).length / T.length, 1e-9, 600); },
  'L2-PRB | Covariance calculée sur un tableau': (q) => { const L = couple(q.statement), a = esp(L, (x) => x), b = esp(L, (x, y) => y); return frac(esp(L, (x, y) => (x - a) * (y - b)), 1e-9, 400); },
  'L2-PRB | Taille d\'échantillon garantie': (q) => { const V = +grab(q.statement, /variance \$(\d)\$/)[1], [e, al] = grab(q.statement, /\\ge ([\d{},]+)\\right\) \\le ([\d{},]+)\$/).slice(1).map((x) => +x.replace('{,}', '.')); for (let n = 1; ; n++) if (V / n / e / e <= al + 1e-12) return n; },
  'L2-PRB | Reconnaître une loi par sa fonction génératrice': (q) => { const g = formule(grab(q.statement, /G_X\(t\) = (.*?)\$\.\n/)[1], ['t']), h = 1e-3, a = derivee(g, 1, 1e-4), b = (-g(1 + 2 * h) + 16 * g(1 + h) - 30 * g(1) + 16 * g(1 - h) - g(1 - 2 * h)) / 12 / h / h; return tuple([proche(a, 5, 1e-4), proche(b + a - a * a, 25, 2e-2 * 0.9)]); },
  'L2-PRB | Espérance par une somme d\'indicatrices': (q) => {
    const s = q.statement; if (/dé équilibré/.test(s)) { const n = +grab(s, /lance \$(\d)\$/)[1], m = +grab(s, /à \$(\d)\$ faces/)[1], T = uplets(m, n); return frac(T.reduce((a, t) => a + new Set(t).size, 0) / T.length, 1e-9, 600); }
    if (/pièce/.test(s)) { const n = +grab(s, /lance \$(\d+)\$/)[1], p = num(grab(s, /probabilité \$([^$]*)\$/)[1]); let e = 0; for (let k = 0; k < 1 << n; k++) { let w = 1, c = 0; for (let i = 0; i < n; i++) { w *= k >> i & 1 ? p : 1 - p; if (i && (k >> i & 1) !== (k >> (i - 1) & 1)) c++; } e += w * c; } return frac(e, 1e-9, 25); }
    const n = +grab(s, /hasard \$(\d)\$ livres/)[1]; let c = 0, tot = 0; uplets(n, n).filter((t) => new Set(t).size === n).forEach((t) => { tot++; let M = 0; t.forEach((x) => { if (x > M) { M = x; c++; } }); }); return frac(c / tot);
  },
  'L2-PRB | Trouver l\'erreur : couples et variances': (q) => ligneTexte(q, [/donc \$X\$ et \$Y\$ sont indépendantes/, /V\(X - Y\) = V\(X\) - V\(Y\)/, /^De même, \$V/, /= \\frac\{1\}\{E\(X\)\}/, /^Une combinaison/, /^Les écarts vers le haut/, /lui aussi, l'intersection/]),
  'L2-PRB | Hypothèse manquante': (q) => choix(q, [[/ont une variance\./, /Cov/], [/G_\{X\+Y\}/, /indépendantes/], [/en probabilité/, /indépendantes/], [/\\frac\{E\(X\)\}\{a\}/, /valeurs positives/], [/incompatibles/, /= 1\$/]]),
  'L2-PRB | Probabilités : juger des affirmations': (q) => multi(q, [
    [/^\$E\(X \+ Y\)/, true], [/^\$V\(X - Y\)/, true], [/Cov\}\(X, X\)/, true], [/X\^2/, true], [/V\(X\) = 0/, true], [/sans mémoire/, true],
    [/Cov\}\(X, Y\) = 0/, false], [/E\(XY\)/, false], [/marginales/, false], [/même loi/, false], [/V\(3X\)/, false], [/incompatibles/, false], [/P\(A \\mid B\)/, false]
  ]),
  'L2-PRB | Ordonner une preuve : inégalité de Bienaymé-Tchebychev': (q) => ordre(q, [/^On pose/, /^On applique/, /^Dans cette inégalité/, /^Enfin/]),
  'L2-PRB | Ordonner une preuve : inégalité de Markov': (q) => ordre(q, [/^Par définition/, /^On ne garde/, /^Dans la somme restante/, /^Cette dernière/, /^On divise/]),
  'L2-PRB | Ordonner une preuve : somme de deux lois de Poisson': (q) => ordre(q, [/^Pour \$n/, /^L'indépendance/, /^On remplace/, /^On met/, /^D'après/]),
  'L2-PRB | Ordonner une preuve : indépendance et covariance': (q) => ordre(q, [/^Par la formule/, /^Par indépendance/, /^La somme double/, /^On reconnaît/, /^Donc/]),
  'L2-PRB | Ordonner une preuve : une loi de Poisson triée': (q) => ordre(q, [/^Sachant/, /^On utilise/, /^On simplifie/, /^On reconnaît/, /^Il reste/]),
  'L2-PRB | Loi conjointe avec une constante': (q) => { const m = grab(q.statement, /dans \$\\\{([^}]*)\\\} \\times \\\{([^}]*)\\\}\$/), f = formule(grab(q.statement, /c\\,\((.*?)\)\$/)[1], ['i', 'j']), I = m[1].split(',').map(Number), J = m[2].split(',').map(Number); let S = 0, e = 0; I.forEach((i) => J.forEach((j) => { S += f(i, j); e += i * f(i, j); })); return tuple([frac(1 / S, 1e-9, 200), frac(e / S, 1e-9, 200)]); },
  'L2-PRB | Rendre deux variables non corrélées': (q) => { const m = grab(q.statement, /V\(X\) = (\d)\$, \$V\(Y\) = (\d)\$ et \$\\text\{Cov\}\(X, Y\) = (-?\d)\$/).slice(1).map(Number), g = formule(grab(q.statement, /\\lambda Y, (.*?)\) = 0/)[1], ['X', 'Y']), p = g(1, 0), r = g(0, 1), V = (a, b) => a * a * m[0] + b * b * m[1] + 2 * a * b * m[2], C = (l) => (V(1 + p, l + r) - V(1 - p, l - r)) / 4; return frac(-C(0) / (C(1) - C(0)), 1e-9, 60); },
  'L2-PRB | Expérience en deux étapes': (q) => {
    const n = +grab(q.statement, /entre \$1\$ et \$(\d)\$/)[1], k = +grab(q.statement, /P\(X = (\d)\)/)[1], piece = /pièce/.test(q.statement); let P = 0, E = 0;
    for (let i = 1; i <= n; i++) { if (piece) for (let e = 0; e < 1 << i; e++) { let c = 0; for (let j = 0; j < i; j++) c += e >> j & 1; const w = 1 / n / (1 << i); E += w * c; if (c === k) P += w; } else for (let x = 1; x <= i; x++) { E += x / n / i; if (x === k) P += 1 / n / i; } }
    return tuple([frac(P, 1e-10, 800), frac(E)]);
  },
  'L2-PRB | Deux variables de Bernoulli de covariance donnée': (q) => { const m = grab(q.statement, /paramètres \$([^$]*)\$ et \$([^$]*)\$, et \$\\text\{Cov\}\(X, Y\) = ([^$]*)\$/).slice(1).map(num), a = m[2] + m[0] * m[1]; return frac(/X \\neq Y/.test(q.statement) ? m[0] + m[1] - 2 * a : /X = 0, Y = 0/.test(q.statement) ? 1 - m[0] - m[1] + a : a, 1e-9, 60); }
};

// ================================================================ L2-CAL
const f2 = (s, v = ['x', 'y']) => formule(s, v);
/** Dérivées partielles numériques (formule à 5 points, exacte sur les polynômes de degré 4 au plus) */
const d1 = (f, x, y, h = 0.01) => (-f(x + 2 * h, y) + 8 * f(x + h, y) - 8 * f(x - h, y) + f(x - 2 * h, y)) / 12 / h;
const d2 = (f, x, y, h = 0.01) => d1((v, u) => f(u, v), y, x, h);
const enonceF = (q) => f2(grab(q.statement, /f\(x, y\) = (.*?)\$/)[1]);
const hess = (f, x, y) => { const r = d1((u, v) => d1(f, u, v), x, y), s = d2((u, v) => d1(f, u, v), x, y), t = d2((u, v) => d2(f, u, v), x, y); return [r, s, t]; };
/** Système linéaire par les formules de Cramer */
const solve = (M, B) => B.map((_, j) => det(M.map((l, i) => l.map((x, k) => (k === j ? B[i] : x)))) / det(M));
const coord = (s) => s.split(';').map((x) => +x.replace('{,}', '.'));
const CAL = {
  'L2-CAL | Valeur approchée par la différentielle': (q) => { const f = enonceF(q), [a, b] = coord(grab(q.statement, /près de \$\((.*?)\)\$/)[1]), [x, y] = coord(grab(q.statement, /pour \$f\((.*?)\)\$/)[1]); return Math.round((f(a, b) + d1(f, a, b) * (x - a) + d2(f, a, b) * (y - b)) * 1e4) / 1e4; },
  'L2-CAL | Image d\'un vecteur par la différentielle': (q) => { const m = grab(q.statement, /\\left\((.*?),\\ (.*?)\\right\)\$, \$a = \((.*?)\)\$ et \$h = \((.*?)\)\$/), [a, b] = coord(m[3]), [h, k] = coord(m[4]); return tuple([m[1], m[2]].map((s) => { const F = f2(s); return entier(derivee((t) => F(a + t * h, b + t * k), 0, 1e-3), 1e-4); })); },
  'L2-CAL | Limite le long d\'une droite': (q) => { const f = enonceF(q), m = grab(q.statement, /droite \$y = (-?\d?)x\$/)[1], k = m === '' ? 1 : m === '-' ? -1 : +m; return frac(f(1e-4, k * 1e-4), 1e-8, 60); },
  'L2-CAL | Reconnaître un ouvert': (q) => multi(q, (t) => /privé du point/.test(t) || (!/\\le|\\ge|y = |\(x, 0\)/.test(t) && /<|>|\\neq/.test(t))),
  'L2-CAL | Prolonger par continuité en (0, 0)': (q) => multi(q, (t) => {
    const f = f2(grab(t, /^\$(.*)\$$/)[1]); let M = 0; const r = 1e-4; for (let i = 0; i < 720; i++) M = Math.max(M, Math.abs(f(r * Math.cos(i * Math.PI / 360 + 1e-3), r * Math.sin(i * Math.PI / 360 + 1e-3))));
    for (const [u, v] of [[r, r * r], [r * r, r]]) M = Math.max(M, Math.abs(f(u, v))); return M < 0.05;
  }),
  'L2-CAL | Gradient lu sur des lignes de niveau': (q) => { const L = [...aria(q).matchAll(/niveau (-?\d+) passant par \((-?\d), (-?\d)\), \((-?\d), (-?\d)\)/g)].map((m) => m.slice(1).map(Number)), [A, B] = L, s = solve([[A[1], A[2], 1], [A[3], A[4], 1], [B[1], B[2], 1]], [A[0], A[0], B[0]]); L.forEach((l) => { if (!egal(s[0] * l[1] + s[1] * l[2] + s[2], l[0], 1e-9) || !egal(s[0] * l[3] + s[1] * l[4] + s[2], l[0], 1e-9)) throw new Error('figure incohérente'); }); return tuple(s.slice(0, 2).map((x) => entier(x))); },
  'L2-CAL | Dérivées partielles d\'une fonction composée': (q) => {
    const m = grab(q.statement, /f\\left\((.*?),\\ (.*?)\\right\)\$\. Au point \$\((.*?)\)\$, on sait que \$[^=]* = (-?\d+)\$ et \$[^=]* = (-?\d+)\$/), X = f2(m[1], ['u', 'v']), Y = f2(m[2], ['u', 'v']), [u, v] = coord(grab(q.statement, /\\partial u\}\((.*?)\)/)[1]), P = coord(m[3]);
    if (X(u, v) !== P[0] || Y(u, v) !== P[1]) throw new Error('point incohérent'); const g = (s, t) => +m[4] * X(s, t) + +m[5] * Y(s, t); return tuple([entier(d1(g, u, v), 1e-6), entier(d2(g, u, v), 1e-6)]);
  },
  'L2-CAL | Plan tangent parallèle à un plan donné': (q) => { const f = enonceF(q), g = f2(grab(q.statement, /équation \$z = (.*?)\$/)[1]), h = (x, y) => f(x, y) - g(x, y), [r, s, t] = hess(h, 0, 0); return tuple(solve([[r, s], [s, t]], [-d1(h, 0, 0), -d2(h, 0, 0)]).map((x) => entier(x, 1e-5))); },
  'L2-CAL | Deux points critiques, un seul extremum': (q) => {
    const f = enonceF(q), R = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) if (Math.abs(d1(f, x, y)) < 1e-6 && Math.abs(d2(f, x, y)) < 1e-6) R.push([x, y]); if (R.length !== 2) throw new Error('points critiques');
    const E = R.filter(([x, y]) => { let mn = Infinity, mx = -Infinity; for (let i = 0; i < 360; i++) { const d = f(x + 1e-2 * Math.cos(i * Math.PI / 180), y + 1e-2 * Math.sin(i * Math.PI / 180)) - f(x, y); mn = Math.min(mn, d); mx = Math.max(mx, d); } return mn * mx > 0; }); if (E.length !== 1) throw new Error('extremum'); return tuple([...E[0], f(...E[0])]);
  },
  'L2-CAL | Dérivée selon un vecteur là où la formule échoue': (q) => { const f = enonceF(q), [u, v] = coord(grab(q.statement, /h = \((.*?)\)/)[1]), t = 1e-3; return frac((f(t * u, t * v) - f(-t * u, -t * v)) / 2 / t, 1e-7, 60); },
  'L2-CAL | Limite en (0, 0) par les coordonnées polaires': (q) => { const f = f2(grab(q.statement, /\\to \(0, 0\)\} (.*?)\$\./)[1]); return frac(f(6e-4, 3e-4), 2e-4, 14); },
  'L2-CAL | Trouver l\'erreur : fonctions de deux variables': (q) => ligneTexte(q, [/sur toutes les droites, donc/, /^Comme \$r > 0\$/, /donc \$f\$ est différentiable/, /^Le maximum est donc/, /^D'après la règle de la chaîne/, /que \$rt - s\^2\$ n'est pas négatif/]),
  'L2-CAL | Hypothèse manquante': (q) => choix(q, [[/dérivées partielles en tout point/, /sont continues/], [/minimum local strict/, /> 0\$ et \$r > 0|^\$rt - s\^2 > 0\$ et/], [/sa restriction/, /point intérieur/], [/atteint un maximum/, /fermée et bornée/], [/est constante sur/, /ligne brisée/]]),
  'L2-CAL | Calcul différentiel : juger des affirmations': (q) => multi(q, [
    [/^Si \$f\$ est différentiable en \$a\$/, true], [/C\}\^\{?1\}?\$, alors/, true], [/orthogonal/, true], [/minimum local/, true], [/hessienne/, true], [/linéaire/, true],
    [/^Si les deux/, false], [/^Si \$f\$ est continue et/, false], [/extremum local/, false], [/toute droite/, false], [/= 0\$ en un point critique/, false], [/diminue/, false]
  ]),
  'L2-CAL | Ordonner une preuve : le gradient est orthogonal aux lignes de niveau': (q) => ordre(q, [/^L'arc/, /^On dérive/, /^Pour le membre/, /^On prend/]),
  'L2-CAL | Ordonner une preuve : un extremum est un point critique': (q) => ordre(q, [/^Soit/, /^On peut donc/, /^Cette fonction/, /^Or la/, /^C'est vrai/]),
  'L2-CAL | Ordonner une preuve : une fonction différentiable est continue': (q) => ordre(q, [/^Par définition/, /^Dans cette égalité/, /^Avec cette/, /^Le membre/, /^Donc/]),
  'L2-CAL | Ordonner une preuve : relation d\'Euler': (q) => ordre(q, [/^On fixe/, /^D'une part/, /^D'autre part/, /^On égale/, /^On remplace/]),
  'L2-CAL | Minimum et maximum sur un disque': (q) => { const f = enonceF(q), R = Math.sqrt(+grab(q.statement, /y\^2 \\le (\d+)/)[1]); let mn = Infinity, mx = -Infinity; for (let r = 0; r <= 40; r++) for (let i = 0; i < 7200; i++) { const v = f(R * r / 40 * Math.cos(i * Math.PI / 3600), R * r / 40 * Math.sin(i * Math.PI / 3600)); mn = Math.min(mn, v); mx = Math.max(mx, v); } const [r, s, t] = hess(f, 0, 0), c = solve([[r, s], [s, t]], [-d1(f, 0, 0), -d2(f, 0, 0)]); if (Math.hypot(...c) < R + 1e-6) mn = Math.min(mn, f(...c)); return tuple([entier(mn, 2e-3), entier(mx, 2e-3)]); },
  'L2-CAL | Paramètre pour un minimum strict': (q) => {
    const f = formule(grab(q.statement, /f_k\(x, y\) = (.*?)\$/)[1], ['x', 'y', 'k']), ok = (k) => { for (let i = 0; i < 3600; i++) if (f(1e-3 * Math.cos(i * Math.PI / 3600), 1e-3 * Math.sin(i * Math.PI / 3600), k) <= 1e-11) return false; return true; }, K = []; for (let k = -12; k <= 12; k += 0.25) if (ok(k)) K.push(k); return `]${K[0] - 0.25};${K[K.length - 1] + 0.25}[`;
  },
  'L2-CAL | Équation aux dérivées partielles du premier ordre': (q) => {
    const m = grab(q.statement, /vérifie \$(.*?) = 0\$/)[1].replace('\\frac{\\partial f}{\\partial x}', 'X').replace('\\frac{\\partial f}{\\partial y}', 'Y'), g = f2(m, ['X', 'Y']), a = g(1, 0), b = g(0, 1), P = f2(grab(q.statement, /f\(x, 0\) = (.*?)\$/)[1], ['x']), [x, y] = coord(grab(q.statement, /Calculer \$f\((.*?)\)\$/)[1]);
    // Solution cherchée sous la forme P(x + cy) ; c est fixé par l'équation testée numériquement
    const c = seul(essais((n) => { const F = (u, v) => P(u + n / 6 * v); return [[1.3, 0.7], [-2.1, 1.9], [0.4, -3.2]].every(([u, v]) => Math.abs(a * d1(F, u, v) + b * d2(F, u, v)) < 1e-6); }, -24, 24)) / 6; return entier(P(x + c * y), 1e-6);
  },
  'L2-CAL | Retrouver une fonction par son minimum': (q) => { const f = f2(grab(q.statement, /f\(x, y\) = (.*?) \+ ax/)[1]), [p, r] = coord(grab(q.statement, /au point \$\((.*?)\)\$/)[1]), m = +grab(q.statement, /vaut \$(-?\d+)\$/)[1], a = -d1(f, p, r), b = -d2(f, p, r); return tuple([entier(a, 1e-6), entier(b, 1e-6), entier(m - f(p, r) - a * p - b * r, 1e-5)]); },
  'L2-CAL | Produit maximal sous contrainte': (q) => {
    const g = f2(grab(q.statement, /\$y > 0\$ et \$(.*?) = /)[1]), c = +grab(q.statement, / = (\d+)\$, un seul/)[1], P = f2(grab(q.statement, /P\(x, y\) = (.*?)\$/)[1]), a = g(1, 0), b = g(0, 1), F = (x) => P(x, (c - a * x) / b); let lo = 0, hi = c / a; for (let i = 0; i < 200; i++) { const u = lo + (hi - lo) / 3, v = hi - (hi - lo) / 3; if (F(u) < F(v)) lo = u; else hi = v; }
    return tuple([frac((lo + hi) / 2, 1e-5, 6), frac((c - a * (lo + hi) / 2) / b, 1e-5, 6)]);
  }
};

// Le générateur écrit la borne supérieure 1 « ^{\,1} » : on la relit « ^{1} »
const net = (s) => s.replace(/\^\{\\,1\}/g, '^{1}');
const lu = (f) => (q) => f({ ...q, statement: net(q.statement), options: q.options && q.options.map(net) });
module.exports = Object.fromEntries(Object.entries({ ...SER, ...RIE, ...ING, ...EDO, ...PAR, ...MUL, ...PRB, ...CAL }).map(([k, f]) => [k, lu(f)]));

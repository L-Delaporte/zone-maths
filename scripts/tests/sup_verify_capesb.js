'use strict';
/**
 * Recalcul indépendant des familles de js/complementsCapesB.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils : sup_tools.js.
 */
const { grab, num, matrices, produit, pgcd, rang, det, ordre, multi, propositions, simpson } = require('./sup_tools');

const N = String.raw`(-?(?:\d|\{,\}|\\,)+|-?\\frac\{\d+\}\{\d+\})`;
/** Nombres captés par une expression ; « # » y remplace un nombre écrit en LaTeX */
const lire = (s, re) => grab(s, new RegExp(re.source.replace(/#/g, N), re.flags)).slice(1).map((x) => (x === undefined ? undefined : num(x)));
const tuple = (l) => `(${l.map((x) => (typeof x === 'number' ? frac(x) : x)).join(';')})`;
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const frac = (x) => { for (let d = 1; d <= 20000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-10 * Math.max(1, Math.abs(x))) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + JSON.stringify(l).slice(0, 80)); return l[0]; };
const essais = (f, a = -60, b = 60) => { const out = []; for (let i = a; i <= b; i++) if (f(i)) out.push(i); return out; };
/** Coefficients de « 2x - y + 3 » ; la clé cst donne le terme constant */
const coefs = (s, lettres) => {
  const out = lettres.map(() => 0); let cst = 0;
  (s.replace(/\\,|\s/g, '').replace(/\{,\}/g, '.').match(/[+-]?[^+-]+/g) || []).forEach((t) => {
    const m = t.match(/^([+-]?)([\d.]*)(.*)$/), k = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    if (!m[3]) { cst += k; return; }
    const i = lettres.indexOf(m[3]);
    if (i < 0) throw new Error(`terme non lu : ${t} dans ${s}`);
    out[i] += k;
  });
  out.cst = cst; return out;
};
/** Étapes d'une solution à critiquer */
const etapes = (q) => { const l = [...q.statement.matchAll(/\*\*Étape \d\.\*\* ([\s\S]*?)(?=\n\n\*\*Étape|\n\nCette solution)/g)].map((m) => m[1]); if (l.length < 3) throw new Error('étapes non lues'); return l; };
/** Rang de la seule étape reconnue par une expression : c'est là que le raisonnement est faux */
const fausse = (q, re) => { const l = etapes(q).map((t, i) => [t, i + 1]).filter(([t]) => re.test(t)); if (l.length !== 1) throw new Error(`étape reconnue ${l.length} fois`); return l[0][1]; };
/** QCM : [expression de l'énoncé, expression de la bonne option] ; renvoie l'indice de l'option */
const choix = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o));
  if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
/** Banque d'affirmations : expressions des vraies, puis des fausses */
const vf = (vraies, fausses) => (q) => multi(q, vraies.map((x) => [x, true]).concat(fausses.map((x) => [x, false])));
const resoudre2 = ([[a, b], [c, d]], [e, f]) => { const D = a * d - b * c; if (Math.abs(D) < 1e-12) throw new Error('système singulier'); return [(e * d - b * f) / D, (a * f - e * c) / D]; };
const cnk = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };

/** Dérivée seconde numérique */
const sec = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
/** Fonctions des contre-exemples sur la convexité */
const FCT = { 'x^2': (x) => x * x, x: (x) => x, 'e^x': Math.exp, 'e^{x}': Math.exp, 'x^2 - 3x': (x) => x * x - 3 * x, '|x|': Math.abs, 'x^3': (x) => x ** 3, '\\sqrt{|x|}': (x) => Math.sqrt(Math.abs(x)), 'x^2 - 1': (x) => x * x - 1, 'x^2 + 1': (x) => x * x + 1 };
const convexe = (f) => { for (let a = -6; a <= 6; a += 0.5) for (let b = a + 0.5; b <= 6; b += 0.5) for (const t of [0.25, 0.5, 0.75]) if (f((1 - t) * a + t * b) > (1 - t) * f(a) + t * f(b) + 1e-9 * (1 + Math.abs(f(a)) + Math.abs(f(b)))) return false; return true; };
const V08 = {
  'capes-08 | Majorer avec une corde': (q) => { const [a, fa, b, fb, x] = lire(q.statement, /f\(#\) = #\$ et \$f\(#\) = #\$[\s\S]*?\$f\(#\) \\le/), m = resoudre2([[a, 1], [b, 1]], [fa, fb]); return Math.round((m[0] * x + m[1]) * 1e6) / 1e6; },
  'capes-08 | Minorer avec une tangente': (q) => { const [a, fa, , m, b] = lire(q.statement, /f\(#\) = #\$ et \$f'\(#\) = #\$[\s\S]*?\$f\(#\) \\ge/); return fa - m * a + m * b; },
  'capes-08 | Convexité lue sur la courbe de la dérivée': (q) => {
    const y = [...grab(q.statement, /joint les points ([^"]*)\./)[1].matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => +m[2]), c = []; for (let i = 0; i < 6; i++) if (y[i + 1] > y[i]) c.push(i);
    if (c.some((x, i) => i && x !== c[i - 1] + 1)) throw new Error('plusieurs intervalles'); return `[${c[0]} ; ${c[c.length - 1] + 1}]`;
  },
  'capes-08 | Intervalle où une fonction est concave': (q) => { const c = coefs(grab(q.statement, /f\(x\) = \(([^)]*)\)e/)[1], ['x^2', 'x']), f = (x) => (c[0] * x * x + c[1] * x + c.cst) * Math.exp(x), L = essais((i) => sec(f, i / 2 + 0.01) / Math.exp(i / 2) < 0, -40, 40); return `[${L[0] / 2} ; ${(L[L.length - 1] + 1) / 2}]`; },
  'capes-08 | Prévoir une erreur d\'élève : image d\'une moyenne': (q) => {
    const L = [...q.statement.matchAll(/\$(\d+)\^2 = (\d+)\$ et \$(\d+)\^2 = (\d+)\$, donc \$(\d+)\^2 = ([\d{},]+)\$/g)].map((m) => m.slice(1).map(num)), C = lire(q.statement, /pour \$(\d+)\^2\$, à partir de \$#\^2 = #\$ et \$#\^2 = #\$/);
    const R = [(a, A, b, B) => (A + B) / 2, (a, A, b, B) => A + B, (a, A, b) => ((a + b) / 2) ** 2].filter((f) => L.every((l) => f(...l) === l[5])); return seul(R)(...C.slice(1));
  },
  'capes-08 | Critiquer une solution : points d\'inflexion': (q) => {
    const m = grab(q.statement, /f''\(x\) = (\d*)(?:x|\(x ([+-]) (\d+)\))\^2(?:x|\(x ([+-]) (\d+)\))\$/), z = (s, n) => (n ? (s === '-' ? 1 : -1) * n : 0), a = z(m[2], m[3]), b = z(m[4], m[5]), f2 = (x) => (x - a) ** 2 * (x - b), e = etapes(q), [u, v] = lire(e[0], /en \$#\$ et en \$#\$/);
    if (f2(u) || f2(v)) return 1;
    if (/change donc de signe/.test(e[1]) && f2(a - 0.1) * f2(a + 0.1) > 0) return 2;
    return /convexe là où \$f''\$ est négative/.test(e[2]) ? 3 : 0;
  },
  'capes-08 | Convexité sur l\'ensemble des réels selon un paramètre': (q) => { const b = +(grab(q.statement, /ax\^3 \+ (\d*)x\^2/)[1] || 1), ok = (a) => { const s = -a / 4; return 12 * s * s + 6 * a * s + 2 * b >= -1e-9; }; let a = 0; while (ok(a + 1)) a++; return a; },
  'capes-08 | Produit maximal à somme fixée': (q) => { const s = +grab(q.statement, /x \+ y = (\d+)/)[1], m = grab(q.statement, /produit \$x(?:\^(\d))?y(?:\^(\d))?\$/), p = +(m[1] || 1), r = +(m[2] || 1); let best = [0, -1]; for (let i = 1; i < 100 * s; i++) { const x = i / 100, v = x ** p * (s - x) ** r; if (v > best[1]) best = [x, v]; } return tuple([best[0], s - best[0]]); },
  'capes-08 | Encadrer une valeur avec la convexité': (q) => { const [a, fa, , k, c, fc, x] = lire(q.statement, /f\(#\) = #\$, \$f'\(#\) = #\$ et \$f\(#\) = #\$[\s\S]*?encadrement possible de \$f\(#\)/), s = resoudre2([[a, 1], [c, 1]], [fa, fc]); return tuple([fa + k * (x - a), Math.round((s[0] * x + s[1]) * 1e6) / 1e6]); },
  'capes-08 | Hypothèse manquante': (q) => choix(q, [[/f'\(c\) = 0/, /convexe/], [/circ/, /^\$g\$ est croissante/], [/est continue sur \$I/, /ouvert/], [/point d'inflexion/, /change de signe/]]),
  'capes-08 | Choisir un contre-exemple': (q) => {
    const S = q.statement, F = (o) => [...o.matchAll(/[fg]\(x\) = ([^$]*)\$/g)].map((m) => FCT[m[1]]), pente = (f) => (f(1e-6) - f(0)) / 1e-6 - (f(0) - f(-1e-6)) / 1e-6;
    const t = [[/produit de deux/, ([f, g]) => convexe(f) && convexe(g) && !convexe((x) => f(x) * g(x))], [/a un minimum/, ([f]) => convexe(f) && f(-40) < f(-39)], [/est dérivable/, ([f]) => convexe(f) && Math.abs(pente(f)) > 0.01], [/son carré/, ([f]) => convexe(f) && !convexe((x) => f(x) ** 2)]].filter(([re]) => re.test(S));
    if (t.length !== 1) throw new Error('affirmation non lue'); return q.options.map((o) => t[0][1](F(o)));
  },
  'capes-08 | Convexité : juger des affirmations': vf([/f \+ g/, /\\max/, /tangentes/, /\\frac\{x \+ y\}/, /minimum local/, /majorée/], [/^\$fg/, /f - g/, /est croissante/, /f' \\ge 0/, /a un minimum sur/, /est positive/]),
  'capes-08 | Ordonner une preuve : dérivée croissante et convexité': (q) => ordre(q, [/^On applique/, /^On l'applique/, /^On compare/, /^Comme/, /^On remplace/]),
  'capes-08 | Ordonner une preuve : un minimum local est global': (q) => ordre(q, [/^Pour \$t/, /^Comme/, /^Pour ce/, /^On combine/, /^On divise/]),
  'capes-08 | Ordonner une preuve : position par rapport aux tangentes': (q) => ordre(q, [/^Soit/, /^On soustrait/, /^On fait tendre/, /^Une inégalité/, /^On ajoute/]),
  'capes-08 | Ordonner une preuve : inégalité entre moyennes': (q) => ordre(q, [/^La fonction \$\\ln/, /^Elle est donc/, /^Dans cette/, /^On obtient/, /^La fonction exp/])
};

/** Lit « u_{n+1} = a u_n + b » : [a, b] */
const recur = (s) => { const m = grab(s, /u_\{n\+1\} = (-?(?:\\frac\{\d+\}\{\d+\}|[\d{},]+)?)u_n(?: ([+-]) ((?:\\frac\{\d+\}\{\d+\}|[\d{},\\]+)))?/); return [m[1] === '' ? 1 : num(m[1]), m[3] ? (m[2] === '-' ? -1 : 1) * num(m[3]) : 0]; };
const U0 = (s) => num(grab(s, /u_0 = (-?(?:\\frac\{\d+\}\{\d+\}|\d+))/)[1]);
const iter = (f, u, n) => { for (let i = 0; i < n; i++) u = f(u); return u; };
/** Une série converge-t-elle ? On compare des blocs dyadiques du terme général (ou des sommes de paires pour un signe alterné) */
const converge = (t) => {
  let m;
  if ((m = t.match(/^\\frac\{1\}\{n\^\{(.*)\}\}$/))) { const a = num(m[1]), bloc = (k) => { let s = 0; for (let i = 2 ** k; i < 2 ** (k + 1); i++) s += i ** -a; return s; }; return bloc(16) < bloc(15) * 0.99; }
  const g = [[/^\\left\(\\frac\{(\d+)\}\{(\d+)\}\\right\)\^n$/, (n, a) => Math.exp(n * Math.log(a[0] / a[1]))], [/^\\left\((\d+)\\right\)\^n$/, (n, a) => Math.exp(n * Math.log(a[0]))], [/^\\frac\{(\d+)\^n\}\{n!\}$/, (n, a) => { let s = 0; for (let i = 1; i <= n; i++) s += Math.log(a[0] / i); return Math.exp(s); }], [/^\\frac\{n\^(\d)\}\{(\d)\^n\}$/, (n, a) => Math.exp(a[0] * Math.log(n) - n * Math.log(a[1]))]].find(([re]) => re.test(t));
  if (g) { const a = t.match(g[0]).slice(1).map(Number), u = (n) => g[1](n, a); return u(400) < u(200) / 10; }
  if (/\(-1\)\^nn/.test(t)) { const k = +t.match(/n \+ (\d)/)[1]; return 1e7 / (1e7 + k) < 0.5; }
  if (/\(-1\)\^n/.test(t)) { const f = /sqrt/.test(t) ? Math.sqrt : /n\^2/.test(t) ? (n) => n * n : (n) => n; let s = 0; const S = []; for (let n = 1; n <= 40000; n++) { s += (n % 2 ? -1 : 1) / f(n); if (n >= 39990) S.push(s); } return Math.max(...S) - Math.min(...S) < 0.02; }
  const h = /\\ln/.test(t) ? (/n\^2/.test(t) ? (n) => Math.log1p(1 / n / n) : (n) => Math.log1p(1 / n)) : (() => { const a = t.match(/n \+ (\d)\}\{n\^(\d) \+ (\d)/).slice(1).map(Number); return (n) => (n + a[0]) / (n ** a[1] + a[2]); })();
  const bloc = (k) => { let s = 0; for (let i = 2 ** k; i < 2 ** (k + 1); i++) s += h(i); return s; }; return bloc(16) < 0.8 * bloc(15);
};
const V09 = {
  'capes-09 | Point fixe d\'une suite arithmético-géométrique': (q) => { const [a, b] = recur(q.statement); return Math.round(iter((u) => a * u + b, 0, 400) * 1e6) / 1e6; },
  'capes-09 | Termes construits sur un graphique': (q) => { const y = [...grab(q.statement, /joint les points ([^"]*?)\. La/)[1].matchAll(/\((\d) ; (\d)\)/g)].map((m) => +m[2]); return iter((u) => y[u], U0(q.statement), 3); },
  'capes-09 | Seule limite possible d\'une suite récurrente': (q) => { const c = coefs(grab(q.statement, /\\sqrt\{([^}]*)\}/)[1], ['u_n']); return Math.round(iter((u) => Math.sqrt(c[0] * u + c.cst), U0(q.statement), 3000) * 1e5) / 1e5; },
  'capes-09 | Évolution à long terme d\'une population': (q) => { const L = [...q.statement.matchAll(/\$((?:\d|\\,)+?)(?:\\,\\%)?\$/g)].map((m) => num(m[1])); let u = L[0]; for (let i = 0; i < 2000; i++) u = u - u * L[1] / 100 + L[2]; return Math.round(u); },
  'capes-09 | Terme général d\'une suite arithmético-géométrique': (q) => { const [a, b] = recur(q.statement), u = U0(q.statement), v = a * u + b; return tuple(resoudre2([[1, 1], [a, 1]], [u, v]).map((x) => Math.round(x * 1e6) / 1e6 + 0)); },
  'capes-09 | Terme de rang élevé d\'une suite périodique': (q) => {
    const m = grab(q.statement, /u_0 = (-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))\$/), N = +grab(q.statement, /vaut \$u_\{(\d+)\}/)[1]; let p = (m[1] ? -1 : 1) * (m[2] || m[4]), r = +(m[3] || 1);
    for (let i = 0; i < N; i++) { [p, r] = [p - r, p]; const g = pgcd(p, r) * (r < 0 ? -1 : 1); p /= g; r /= g; } return r === 1 ? String(p) : `${p}/${r}`;
  },
  'capes-09 | Rang à partir duquel l\'écart est petit': (q) => { const [a, b] = recur(q.statement), m = grab(q.statement, /ell\| < (?:10\^\{-(\d)\}|([\d{},]+))\$/), e = m[1] ? 10 ** -m[1] : num(m[2]), l = iter((u) => a * u + b, 0, 500); let u = U0(q.statement), n = 0; while (Math.abs(u - l) >= e * (1 - 1e-9)) { u = a * u + b; n++; } return n; },
  'capes-09 | Critiquer une solution : suite définie par récurrence': (q) => {
    const c = coefs(grab(q.statement, /\\sqrt\{([^}]*)\}/)[1], ['x']), f = (x) => Math.sqrt(c[0] * x + c.cst), u = U0(q.statement), e = etapes(q);
    if (/Donc \$\(u_n\)\$ converge/.test(e[0])) return 1; // un point fixe ne donne que la limite éventuelle
    const croit = f(u) > u; if (/est décroissante\./.test(e[2]) === croit) return 3;
    return /minorée|majorée/.test(e[3]) ? 0 : 4;
  },
  'capes-09 | Reconnaître les séries convergentes': (q) => multi(q, (t) => converge(grab(t, /\\sum (.*)\$ converge\.$/)[1])),
  'capes-09 | Récurrence homographique': (q) => {
    const m = grab(q.statement, /u_\{n\+1\} = \\frac\{([^}]*)\}\{u_n \+ (\d+)\}[\s\S]*?v_n = \\frac\{u_n - (\d+)\}\{u_n \+ (\d+)\}/), c = coefs(m[1], ['u_n']), f = (u) => (c[0] * u + c.cst) / (u + +m[2]), v = (u) => (u - m[3]) / (u + +m[4]), u = U0(q.statement);
    if (!proche(v(f(u)) / v(u), v(f(f(u))) / v(f(u)))) throw new Error('non géométrique'); return frac(v(f(u)) / v(u));
  },
  'capes-09 | Récurrence retrouvée avec trois termes': (q) => { const [a, b, c] = lire(q.statement, /u_0 = #\$, \$u_1 = #\$ et \$u_2 = #\$/); return tuple(resoudre2([[a, 1], [b, 1]], [b, c])); },
  'capes-09 | Hypothèse manquante': (q) => choix(q, [[/croissante de réels/, /majorée/], [/converge vers \$\\ell/, /continue en/], [/sim v_n/, /v_n\$ est positif/], [/raison \$q/, /^\$\|q\| < 1\$$/], [/positive et tend vers/, /est décroissante/]]),
  'capes-09 | Choisir un contre-exemple': (q) => choix(q, [[/tend vers 0, la série/, /\\frac\{1\}\{n\}\$$/], [/Si f est croissante/, /\\frac\{x\}\{2\}/], [/bornée converge/, /^\$u_n = \(-1\)\^n\$$/], [/u_n\^2/, /\(-1\)\^n\}\{\\sqrt/], [/est croissante\. »(?<=\+∞ est croissante\. »)/, /2\(-1\)/]]),
  'capes-09 | Suites et séries : juger des affirmations': vf([/^Si \$\\sum u_n\$/, /est bornée\.$(?<=convergente est bornée\.)/, /\\sum \|u_n/, /\\to 1\$, alors \$u_n/, /u_\{2n\}/, /\\to 2/], [/^Si \$u_n \\to 0/, /- u_n \\to 0/, /\(\|u_n\|\)/, /u_n < 1/, /^« Pour tout/, /u_\{n\+1\}\}\{u_n/]),
  'capes-09 | Ordonner une preuve : théorème de la limite monotone': (q) => ordre(q, [/^L'ensemble/, /^Soit/, /^Pour tout/, /^De plus/, /^On a trouvé/]),
  'capes-09 | Ordonner une preuve : divergence de la série harmonique': (q) => ordre(q, [/^On considère/, /^Cette somme/, /^Donc/, /^Supposons/, /^C'est/]),
  'capes-09 | Ordonner une preuve : suite arithmético-géométrique': (q) => ordre(q, [/^Le réel/, /^On soustrait/, /^On pose/, /^\$\(v_n\)/, /^On revient/]),
  'capes-09 | Ordonner une preuve : suite récurrente croissante et majorée': (q) => ordre(q, [/^Soit/, /^Comme/, /^On étudie/, /^La suite/, /^\$f\$ est continue/]),
  'capes-09 | Ordonner une preuve : critère des séries alternées': (q) => ordre(q, [/^On compare/, /^De la même/, /^L'écart/, /^Une suite/, /^Les termes/])
};

const ppcm = (a, b) => { let m = a; while (m % b) m += a; return m; };
const estPremier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const congruence = (q) => lire(q.statement, /l'équation \$#x \\equiv # \\pmod\{#\}\$/);
const V10 = {
  'capes-10 | Division euclidienne d\'un entier négatif': (q) => { const [a, b] = lire(q.statement, /de \$#\$ par \$#\$/); let x = 0, s = a; while (s < 0) { s += b; x--; } return tuple([x, s]); },
  'capes-10 | Ppcm obtenu avec le pgcd': (q) => { const [a, b] = lire(q.statement, /\$# \\wedge # = /); return ppcm(a, b); },
  'capes-10 | Chiffre effacé et divisibilité': (q) => { const m = grab(q.statement, /\\overline\{([^}]*)\}[\s\S]*?divisible par \$(\d+)\$/), c = [...m[1]]; return seul(essais((x) => +c.map((t) => (t === 'x' ? x : t)).join('') % m[2] === 0, 0, 9)); },
  'capes-10 | Exposant d\'un nombre premier dans une factorielle': (q) => { const [p, n] = lire(q.statement, /exposant de \$#\$ dans la décomposition de \$#!/); let s = 0; for (let k = 2; k <= n; k++) for (let x = k; x % p === 0; x /= p) s++; return s; },
  'capes-10 | Prévoir une erreur d\'élève : divisible par deux nombres': (q) => {
    const L = [...q.statement.matchAll(/par \$(\d+)\$ et par \$(\d+)\$(?: est divisible par \$(\d+)\$)?/g)].map((m) => m.slice(1).map(Number)); if (L.length !== 3) throw new Error('copies');
    return seul([(a, b) => a * b, ppcm, (a, b) => a + b].filter((f) => L.slice(0, 2).every(([a, b, c]) => f(a, b) === c)))(L[2][0], L[2][1]);
  },
  'capes-10 | Critiquer une solution : équation de congruence': (q) => {
    const [a, b, n] = congruence(q), S = essais((x) => (a * x - b) % n === 0, 0, n - 1), e = etapes(q), meme = (T) => T.length === S.length && T.every((x, i) => x === S[i]);
    if (/pas de solution/.test(e[0])) return S.length ? 1 : 0;
    const [a1, b1, n1] = lire(e[1], /\$#x \\equiv # \\pmod\{#\}\$/); if (!meme(essais((x) => (a1 * x - b1) % n1 === 0, 0, n - 1))) return 2;
    const [x0, m] = lire(e[2], /\\equiv # \\pmod\{#\}\$\.$/); return meme(essais((x) => (x - x0) % m === 0, 0, n - 1)) ? 0 : 3;
  },
  'capes-10 | Rectifier une solution : équation de congruence': (q) => { const [a, b, n] = congruence(q); let x = 0; while ((a * x - b) % n) x++; return x; },
  'capes-10 | Pgcd de deux expressions': (q) => { const m = grab(q.statement, /d_n = \(([^)]*)\) \\wedge \(([^)]*)\)/), a = coefs(m[1], ['n']), b = coefs(m[2], ['n']); let n = 0; while (pgcd(a[0] * n + a.cst, b[0] * n + b.cst) === 1) n++; return n; },
  'capes-10 | Couples de pgcd et de ppcm donnés': (q) => { const [g, m] = lire(q.statement, /a \\wedge b = #\$ et \$a \\vee b = #\$/); let s = 0; for (let a = 1; a <= m; a++) if (m % a === 0) for (let b = 1; b <= m; b++) if (m % b === 0 && pgcd(a, b) === g && a * b / g === m) s++; return s; },
  'capes-10 | Diviseurs premiers communs à une famille d\'entiers': (q) => {
    const k = +grab(q.statement, /n\^\{(\d+)\} - n/)[1], ok = (p) => { for (let n = 0; n < p; n++) { let x = 1; for (let i = 0; i < k; i++) x = x * n % p; if ((x - n) % p) return false; } return true; }; return Math.max(...essais((p) => estPremier(p) && ok(p), 2, 200));
  },
  'capes-10 | Hypothèse manquante': (q) => choix(q, [[/divise \$bc\$/, /^\$a\$ et \$b\$ sont/], [/a\^\{n-1\}/, /premier et ne divise/], [/divisent tous les deux/, /premiers entre eux/], [/ax \\equiv ay/, /^\$a\$ et \$n\$/], [/au \+ bv = d/, /divise \$a\$ et \$b\$/]]),
  'capes-10 | Choisir un contre-exemple': (q) => {
    const S = q.statement, N = q.options.map((o) => [...o.matchAll(/\d+/g)].map((m) => +m[0]));
    const t = [[/divise un produit/, ([n, a, b]) => a * b % n === 0 && a % n !== 0 && b % n !== 0], [/n² \+ n \+ 11/, ([n]) => !estPremier(n * n + n + 11)], [/inversible modulo/, ([a, n]) => a % n !== 0 && pgcd(a, n) !== 1], [/augmenté de 1/, ([a, b]) => estPremier(a) && estPremier(b) && !estPremier(a * b + 1)]].filter(([re]) => re.test(S));
    if (t.length !== 1) throw new Error('affirmation non lue'); return N.map((v) => t[0][1](v));
  },
  'capes-10 | Arithmétique : juger des affirmations': vf([/^Si \$a \\equiv b/, /5a/, /wedge bc/, /a\^p/, /racine carrée/, /\\frac\{a\}\{d\}/], [/^Si \$ab/, /a\^\{n-1\}/, /^Si \$a\^2/, /\\vee b = ab/, /b \+ c/, /= 6\$ avec/]),
  'capes-10 | Ordonner une preuve : infinité des nombres premiers': (q) => ordre(q, [/^Supposons/, /^On pose/, /^Cet entier/, /^D'après/, /^Comme/]),
  'capes-10 | Ordonner une preuve : théorème de Gauss': (q) => ordre(q, [/^Comme/, /^On multiplie/, /^Dans cette/, /^Le second/, /^\$a\$ divise/]),
  'capes-10 | Ordonner une preuve : lemme d\'Euclide': (q) => ordre(q, [/^Si \$p/, /^Soit/, /^Le cas/, /^\$p\$ divise/]),
  'capes-10 | Ordonner une preuve : éléments inversibles modulo n': (q) => ordre(q, [/^Supposons/, /^Cette congruence/, /^C'est/, /^Réciproquement/, /^En réduisant/])
};

const D2R = Math.PI / 180, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** Angle PQR en degrés */
const angleEn = (P, Q, R) => { const u = [P[0] - Q[0], P[1] - Q[1]], v = [R[0] - Q[0], R[1] - Q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / D2R; };
const arrondi = (x) => Math.round(x * 1e5) / 1e5 + 0;
/** Triangle A(0;0), B(c;0), C de longueurs données */
const triangle = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; };
const cotes11 = (q) => { const [c, b, a] = lire(q.statement, /AB = #\$, \$AC = #\$ et \$BC = #\$/); return triangle(a, b, c); };
const V11 = {
  'capes-11 | Angle inscrit et angle au centre': (q) => { const [c] = lire(q.statement, /\\widehat\{AOB\} = #\^/), P = (t) => [Math.cos(t * D2R), Math.sin(t * D2R)]; return arrondi(angleEn(P(0), P(c + (360 - c) / 3), P(c))); },
  'capes-11 | Angle au centre et angle inscrit': (q) => { const [m] = lire(q.statement, /\\widehat\{AMB\} = #\^/), P = (t) => [Math.cos(t * D2R), Math.sin(t * D2R)]; return seul(essais((c) => Math.abs(angleEn(P(0), P(c + (360 - c) / 3), P(c)) - m) < 1e-6, 1, 179)); },
  'capes-11 | Rayon du cercle circonscrit': (q) => {
    const S = q.statement, [ang] = lire(S, /\} = #\^/); // cercle de rayon 1 : corde vue sous l'angle donné
    const c = 2 * ang <= 180 ? 2 * ang : 360 - 2 * ang, corde = dist([1, 0], [Math.cos(c * D2R), Math.sin(c * D2R)]);
    return /Quel est le rayon/.test(S) ? arrondi(lire(S, /et \$[ABC]{2} = #\$/)[0] / corde) : arrondi(lire(S, /cercle de rayon \$#\$/)[0] * corde);
  },
  'capes-11 | Angle vu depuis un centre du triangle': (q) => {
    const S = q.statement, g = lire(S, /\\widehat\{A\} = #\^\\circ\$, \$\\widehat\{B\} = #\^\\circ\$ et \$\\widehat\{C\} = #\^/).map((x) => x * D2R), A = [0, 0], c = Math.sin(g[2]), b = Math.sin(g[1]), a = Math.sin(g[0]), B = [c, 0], C = [b * Math.cos(g[0]), b * Math.sin(g[0])];
    const d = 2 * B[0] * C[1], O = [C[1] * c * c / d, (B[0] * (b * b) - C[0] * c * c) / d], H = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]], p = a + b + c, I = [0, 1].map((k) => (a * A[k] + b * B[k] + c * C[k]) / p);
    return arrondi(angleEn(B, /circonscrit/.test(S) ? O : /orthocentre/.test(S) ? H : I, C));
  },
  'capes-11 | Distances sur la droite d\'Euler': (q) => {
    const m = grab(q.statement, /On sait que \$([OGH]{2}) = (\d+)\$[\s\S]*?Que vaut \$([OGH]{2})\$/), A = [0, 0], B = [7, 0], C = [2, 5], y = (C[0] ** 2 + C[1] ** 2 - 7 * C[0]) / (2 * C[1]), O = [3.5, y], G = [3, 5 / 3], Hy = C[0] * (7 - C[0]) / C[1], H = [2, Hy], P = { O, G, H };
    return arrondi(m[2] * dist(P[m[3][0]], P[m[3][1]]) / dist(P[m[1][0]], P[m[1][1]]));
  },
  'capes-11 | Coordonnées de l\'orthocentre': (q) => { const [a, b, c, d, e, f] = lire(q.statement, /\$A\(# ; #\)\$, \$B\(# ; #\)\$ et \$C\(# ; #\)\$/); return tuple(resoudre2([[e - c, f - d], [e - a, f - b]], [(e - c) * a + (f - d) * b, (e - a) * c + (f - b) * d]).map((x) => arrondi(x))); },
  'capes-11 | Prévoir une erreur d\'élève : troisième côté d\'un triangle': (q) => {
    const S = q.statement, z = lire(S, /\\widehat\{A\} = #\^/)[0], L = [...S.matchAll(/AB = (\d+)\$, \$AC = (\d+)\$ : \$BC = (\d+)\$/g)].map((m) => m.slice(1).map(Number)), [b, c] = lire(S, /pour \$AB = #\$ et \$AC = #\$/);
    return seul([(x, y) => Math.hypot(x, y), (x, y) => x + y, (x, y) => dist([x, 0], [y * Math.cos(z * D2R), y * Math.sin(z * D2R)])].filter((f) => L.length === 2 && L.every(([x, y, r]) => proche(f(x, y), r))))(b, c);
  },
  'capes-11 | Critiquer une solution : angle avec Al-Kashi': (q) => {
    const [A, B, C] = cotes11(q), cs = Math.cos(angleEn(B, A, C) * D2R), e = etapes(q), eq = proche(dist(B, C) ** 2, dist(A, B) ** 2 + dist(A, C) ** 2 - (/2AB/.test(e[0]) ? 2 : 1) * dist(A, B) * dist(A, C) * cs);
    if (!eq) return 1; if (!proche(num(grab(e[1], /= (\\frac\{\d+\}\{\d+\}|\d+)\$\.$/)[1]), cs)) return 2; return /aigu/.test(e[2]) === cs > 0 ? 0 : 3;
  },
  'capes-11 | Rectifier une solution : angle avec Al-Kashi': (q) => { const [A, B, C] = cotes11(q); return frac(Math.cos(angleEn(B, A, C) * D2R)); },
  'capes-11 | Longueur d\'une médiane': (q) => { const [A, B, C] = cotes11(q); return arrondi(dist(A, [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2])); },
  'capes-11 | Tangentes issues d\'un point': (q) => { const [k, d] = lire(q.statement, /rayon \$#\$[\s\S]*?OM = #\$/), S = [k * k / d, k * Math.sqrt(1 - (k / d) ** 2)]; return arrondi(/aire/.test(q.statement) ? d * S[1] : dist(S, [d, 0])); },
  'capes-11 | Vecteur normal à un plan dirigé': (q) => { const [a, b, c, d, e, f] = lire(q.statement, /\\vec\{u\}\\,\(# ; # ; #\)\$ et \$\\vec\{v\}\\,\(# ; # ; #\)/); return tuple(resoudre2([[a, b], [d, e]], [-c, -f])); },
  'capes-11 | Hypothèse manquante': (q) => choix(q, [[/AI = IB/, /milieu de/], [/rectangle en \$M/, /^\$\[AB\]\$ est un diamètre/], [/orthogonale au plan/, /sécante à \$\(d_1\)/], [/est un plan/, /\\neq \(0/], [/DA = DB/, /DB = DC/]]),
  'capes-11 | Choisir un contre-exemple': (q) => {
    const S = q.statement; if (/produit scalaire/.test(S)) return q.options.map((o) => { const v = [...o.matchAll(/-?\d+/g)].map((m) => +m[0]); return v[0] * v[2] + v[1] * v[3] === 0 && (v[0] || v[1]) !== 0 && (v[2] || v[3]) !== 0; });
    if (/cercle circonscrit/.test(S)) return q.options.map((o) => /équilatéral/.test(o) ? false : [...o.matchAll(/(\d+)°/g)].some((m) => +m[1] > 90));
    if (/deux côtés et un angle/.test(S)) return q.options.map((o) => { const g = +o.match(/(\d+)°/)[1]; return / en B/.test(o) && 10 * Math.sin(g * D2R) < 6; });
    const X = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
    return q.options.map((o) => { const m = o.match(/: \$\(([A-H])([A-H])\)\$ et \$\(([A-H])([A-H])\)\$/), [a, b, c, d] = m.slice(1).map((l) => X[l]), u = b.map((x, i) => x - a[i]), v = d.map((x, i) => x - c[i]), w = c.map((x, i) => x - a[i]); return Math.abs(det([u, v, w])) > 0; });
  },
  'capes-11 | Triangle, cercle, espace : juger des affirmations': vf([/milieu de l'hypoténuse/, /sommet de l'angle droit/, /BC\^2 \\neq/, /même plan sont/, /plus grand côté/, /sont confondus/], [/même droite sont/, /toujours à l'intérieur/, /losange/, /\\vec\{w\}/, /exactement un point/, /mêmes angles/]),
  'capes-11 | Ordonner une preuve : les médiatrices sont concourantes': (q) => ordre(q, [/^Les droites/, /^\$O\$ est sur/, /^\$O\$ est \*\*aussi/, /^De ces/, /^\$O\$ est donc/]),
  'capes-11 | Ordonner une preuve : les hauteurs sont concourantes': (q) => ordre(q, [/^On traduit/, /^On écrit/, /^Il reste/, /^D'après/, /^Dans les/]),
  'capes-11 | Ordonner une preuve : angle au centre, cas particulier': (q) => ordre(q, [/^\$OA/, /^Ses angles/, /^La somme/, /^Comme/, /^En comparant/]),
  'capes-11 | Ordonner une preuve : cercle de diamètre [AB]': (q) => ordre(q, [/^On introduit/, /^On y remplace/, /^On reconnaît/, /^Ce résultat/, /^Cette dernière/])
};

/** Lit « a + bi » : [a, b] */
const lcx = (s) => { const t = s.replace(/[\s()]/g, ''), m = t.match(/^(-?\d+)?(?:([+-]?)(\d*)i)?$/); if (!m || !t) throw new Error('complexe : ' + s); return [+(m[1] || 0), t.endsWith('i') ? (m[2] === '-' ? -1 : 1) * +(m[3] || 1) : 0]; };
const lcx1 = (s) => { const t = s.replace(/[\s()]/g, ''); return /^-?\d*i$/.test(t) ? [0, t === 'i' ? 1 : t === '-i' ? -1 : +t.slice(0, -1)] : lcx(t); };
const cm = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]], ca = (u, v) => [u[0] + v[0], u[1] + v[1]];
const surd = (s) => { const m = s.match(/^(-?)(\d*)(?:\\sqrt\{(\d+)\})?$/); if (!m) throw new Error('radical ' + s); return (m[1] ? -1 : 1) * +(m[2] || 1) * Math.sqrt(+(m[3] || 1)); };
const V12 = {
  'capes-12 | Argument selon le quadrant': (q) => { const m = grab(q.statement, /z = (-?[^ ]+) ([+-]) ([^$]+)\$/), x = surd(m[1]), y = (m[2] === '-' ? -1 : 1) * surd(m[3].replace('i', '')); return Math.round(Math.atan2(y, x) * 12 / Math.PI * 1e6) / 1e6; },
  'capes-12 | Quatrième sommet d\'un parallélogramme': (q) => { const [a, b, c, d, e, f] = grab(q.statement, /unité 1\. A\((-?\d+) ; (-?\d+)\), B\((-?\d+) ; (-?\d+)\), C\((-?\d+) ; (-?\d+)\)/).slice(1).map(Number), m = [(a + e) / 2, (b + f) / 2]; return tuple([2 * m[0] - c, 2 * m[1] - d]); },
  'capes-12 | Somme de puissances de i': (q) => { const n = +grab(q.statement, /ldots \+ i\^\{(\d+)\}/)[1]; let p = [1, 0], s = [0, 0]; for (let k = 0; k <= n; k++) { s = ca(s, p); p = cm(p, [0, 1]); } return tuple(s.map((x) => x + 0)); },
  'capes-12 | Racine carrée d\'un nombre complexe': (q) => { const z = lcx1(grab(q.statement, /z\^2 = ([^$]+)\$/)[1]), S = []; for (let x = 1; x < 20; x++) for (let y = -20; y < 20; y++) { const c = cm([x, y], [x, y]); if (c[0] === z[0] && c[1] === z[1]) S.push([x, y]); } return tuple(seul(S)); },
  'capes-12 | Module extrême sur un cercle': (q) => { const m = grab(q.statement, /\|z ([+-]) ([^|]*)\| = (\d+)\$/), k = lcx1((m[1] === '-' ? '-' : '') + m[2].replace(/^/, '')), c = [-k[0], -k[1]], R = +m[3], L = []; for (let i = 0; i < 36000; i++) { const t = i * Math.PI / 18000; L.push(Math.hypot(c[0] + R * Math.cos(t), c[1] + R * Math.sin(t))); } const v = /plus grande/.test(q.statement) ? L.reduce((a, b) => Math.max(a, b)) : L.reduce((a, b) => Math.min(a, b)); return Math.round(v * 1000) / 1000; },
  'capes-12 | Prévoir une erreur d\'élève : module': (q) => { const L = [...q.statement.matchAll(/\$\|([^|]+)\| = (\d+)\$/g)].map((m) => [lcx1(m[1]), +m[2]]), z = lcx1(grab(q.statement, /pour \$\|([^|]+)\|/)[1]); return seul([(u) => u[0] + u[1], (u) => u[0] ** 2 + u[1] ** 2, (u) => Math.hypot(...u)].filter((f) => L.length === 2 && L.every(([u, r]) => f(u) === r)))(z); },
  'capes-12 | Critiquer une solution : équation du second degré': (q) => {
    const c = coefs(grab(q.statement, /l'équation \$(.*?) = 0\$/)[1], ['z^2', 'z']), P = (z) => ca(ca(cm(z, z), [c[1] * z[0], c[1] * z[1]]), [c.cst, 0]), nul = (z) => Math.hypot(...P(z)) < 1e-9, e = etapes(q);
    if (num(grab(e[0], /= (-?\d+)(?: = \(|\$\.$)/)[1]) !== c[1] ** 2 - 4 * c.cst) return 1;
    const m = e[1].match(/sont \$(-?\d+) \\pm \\frac\{(\d+)i\}\{2\}/), n = e[1].match(/c'est-à-dire \$([^$]+)\$ et \$([^$]+)\$/), z = m ? [[+m[1], m[2] / 2]] : [lcx1(n[1]), lcx1(n[2])]; if (!z.every(nul)) return 2;
    return +grab(e[2], /= (-?\d+)\$\.$/)[1] === cm(z[0], z[1])[0] ? 0 : 3;
  },
  'capes-12 | Rectifier une solution : équation du second degré': (q) => { const c = coefs(grab(q.statement, /l'équation \$(.*?) = 0\$/)[1], ['z^2', 'z']), S = []; for (let x = -9; x < 10; x++) for (let y = 1; y < 10; y++) if (x * x - y * y + c[1] * x + c.cst === 0 && 2 * x * y + c[1] * y === 0) S.push([x, y]); return tuple(seul(S)); },
  'capes-12 | Point invariant d\'une transformation': (q) => { const m = grab(q.statement, /z' = (.*?)z ([+-]) ([^$]*)\$/), u = m[1] === '-' ? [-1, 0] : lcx1(m[1]), b = lcx1((m[2] === '-' ? '-' : '') + m[3]), S = []; for (let x = -9; x < 10; x++) for (let y = -9; y < 10; y++) { const w = ca(cm(u, [x, y]), b); if (w[0] === x && w[1] === y) S.push([x, y]); } return tuple(seul(S)); },
  'capes-12 | Racine réelle d\'un polynôme réel': (q) => { const c = coefs(grab(q.statement, /P\(z\) = ([^$]*)\$/)[1], ['z^3', 'z^2', 'z']); return seul(essais((x) => x ** 3 + c[1] * x * x + c[2] * x + c.cst === 0, -60, 60)); },
  'capes-12 | Racines de l\'unité communes': (q) => { const [n, m] = lire(q.statement, /z\^\{#\} = 1\$ et \$z\^\{#\} = 1/); return essais((k) => k * m % n === 0, 0, n - 1).length; },
  'capes-12 | Équation avec un conjugué': (q) => { const n = +grab(q.statement, /z\^\{(\d+)\}/)[1], N = 5040 * 143; let s = /\^\*\$/.test(q.statement) ? 0 : 1; for (let k = 0; k < N; k++) if ((n * k + k) % N === 0) s++; return s; },
  'capes-12 | Hypothèse manquante': (q) => choix(q, [[/racine de \$P\$/, /réels/], [/\|z \+ z'\|/, /strictement positif/], [/\\bar z = \\frac/, /^\$\|z\| = 1/], [/AB = AC/, /rectangle en/]]),
  'capes-12 | Choisir un contre-exemple': (q) => {
    const S = q.statement; if (/z³/.test(S)) return q.options.map((o) => { if (/sqrt/.test(o)) { const w = [-0.5, Math.sqrt(3) / 2], c = cm(w, cm(w, w)); return Math.hypot(c[0] - 1, c[1]) < 1e-9; } return false; });
    const Z = q.options.map((o) => [...o.matchAll(/\$(?:z = )?([^$]+)\$/g)].map((m) => lcx1(m[1])));
    if (/même module/.test(S)) return Z.map(([u, v]) => proche(Math.hypot(...u), Math.hypot(...v)) && !(u[0] === v[0] && u[1] === v[1]) && !(u[0] === -v[0] && u[1] === -v[1]));
    if (/\|z\|²/.test(S)) return Z.map(([u]) => { const c = cm(u, u); return c[1] !== 0 || c[0] !== u[0] ** 2 + u[1] ** 2; });
    return Z.map(([u, v]) => u[1] !== 0 && v[1] !== 0 && u[1] + v[1] === 0);
  },
  'capes-12 | Nombres complexes : juger des affirmations': vf([/^\$z \+ \\bar z\$/, /est la distance/, /\\bar zz'/, /imaginaire pur/, /z\^5/, /cinquièmes/], [/^\$\|z \+ z'\|/, /mathrm\{Re\}\(zz'\)/, /^Si \$z\^2/, /est impossible/, /\\pi\^2/, /^Si \$\|z\| = \|z'\|/]),
  'capes-12 | Ordonner une preuve : conjugué d\'une racine': (q) => ordre(q, [/^Par/, /^On conjugue/, /^Dans chaque/, /^Comme/, /^On reconnaît/]),
  'capes-12 | Ordonner une preuve : racines n-ièmes de l\'unité': (q) => ordre(q, [/^Soit/, /^On peut/, /^Avec/, /^On obtient/, /^Ces/]),
  'capes-12 | Ordonner une preuve : inégalité triangulaire': (q) => ordre(q, [/^On part/, /^On développe/, /^Les deux/, /^Or/, /^On obtient/, /^Ces/]),
  'capes-12 | Ordonner une preuve : somme des racines n-ièmes': (q) => ordre(q, [/^On multiplie/, /^Dans/, /^On en/, /^Or/, /^Un produit/])
};

const dec = (x) => Math.round(x * 1e8) / 1e8;
/** Lit l'arbre : [P(A), P_A(B), P_nonA(B)], null si inconnue */
const lireArbre = (q) => { const f = (s) => (s === 'inconnue' ? null : +s.replace(',', '.')), m = grab(q.statement, /Première branche A : probabilité (\d,\d+|inconnue)\.[\s\S]*?Sachant A : B a la probabilité (\d,\d+|inconnue), [\s\S]*?contraire de A : B a la probabilité (\d,\d+|inconnue)/); return m.slice(1).map(f); };
/** Issues d'un dé qui réalisent un événement décrit en français */
const DE = (s) => { const n = +(s.match(/\$(\d)\$/) || [])[1]; return [1, 2, 3, 4, 5, 6].filter((x) => (/impair/.test(s) ? x % 2 : /pair/.test(s) ? x % 2 === 0 : /multiple/.test(s) ? x % n === 0 : /au moins/.test(s) ? x >= n : /au plus/.test(s) ? x <= n : / ou /.test(s) ? [...s.matchAll(/\$(\d)\$/g)].some((m) => +m[1] === x) : x === n)); };
const V13 = {
  'capes-13 | Lecture d\'un arbre pondéré': (q) => {
    const [p, b, c] = lireArbre(q), e = grab(q.statement, /Calculer \$P\((.*?)\)\$/)[1], N = 1000; let s = 0; // on compte des individus
    for (const [A, B, n] of [[1, 1, N * p * b], [1, 0, N * p * (1 - b)], [0, 1, N * (1 - p) * c], [0, 0, N * (1 - p) * (1 - c)]]) if (e.split('\\cap').every((t) => (/A/.test(t) ? A : B) === (/bar/.test(t) ? 0 : 1))) s += n;
    return dec(s / N);
  },
  'capes-13 | Probabilité conditionnelle avec des effectifs': (q) => {
    const S = q.statement, [a, b, c, d] = lire(S, /Internes : \$#\$ étudient l'espagnol et \$#\$ l'allemand\.[\s\S]*?internes : \$#\$ étudient l'espagnol et \$#\$/), m = grab(S, /probabilité qu'il (.*?), sachant qu'il (.*?) \?/), P = [[1, 1, a], [1, 0, b], [0, 1, c], [0, 0, d]];
    const t = (s) => ([i, e]) => (/interne/.test(s) ? i === (/pas/.test(s) ? 0 : 1) : e === (/espagnol/.test(s) ? 1 : 0)), K = P.filter(t(m[2])), n = (L) => L.reduce((x, l) => x + l[2], 0); return frac(n(K.filter(t(m[1]))) / n(K));
  },
  'capes-13 | Probabilité retrouvée avec l\'indépendance': (q) => { const [a, u] = lire(q.statement, /P\(A\) = #\$ et \$P\(A \\cup B\) = #\$/); return dec(1 - (1 - u) / (1 - a)); },
  'capes-13 | Branche manquante d\'un arbre': (q) => { const [p, b, c] = lireArbre(q), [pb] = lire(q.statement, /P\(B\) = #\$/); return seul(essais((i) => Math.abs(p * (b === null ? i / 100 : b) + (1 - p) * (c === null ? i / 100 : c) - pb) < 1e-9, 0, 100)) / 100; },
  'capes-13 | Trois tirages successifs sans remise': (q) => {
    const S = q.statement, [r, v] = lire(S, /contient \$#\$ boules rouges et \$#\$/), m = grab(S, /une boule (rouge|verte), puis une (rouge|verte), puis une (rouge|verte)/).slice(1), U = [...Array(r).fill('rouge'), ...Array(v).fill('verte')]; let ok = 0, n = 0;
    U.forEach((a, i) => U.forEach((b, j) => U.forEach((c, k) => { if (i !== j && j !== k && i !== k) { n++; if (a === m[0] && b === m[1] && c === m[2]) ok++; } }))); return frac(ok / n);
  },
  'capes-13 | Prévoir une erreur d\'élève : intersection ou condition': (q) => {
    const S = q.statement, L = [...S.matchAll(/\$(\d+)\$ élèves, dont \$(\d+)\$ filles ; \$(\d+)\$ filles[^$]*\$P_F\(C\) = ([^$]*)\$/g)].map((m) => [+m[1], +m[2], +m[3], num(m[4])]), z = lire(S, /avec \$#\$ élèves, dont \$#\$ filles, et \$#\$ filles/);
    return frac(seul([(n, f, k) => k / n, (n, f, k) => k / f, (n, f, k) => f / n].filter((f) => L.length === 2 && L.every((l) => proche(f(...l), l[3]))))(...z));
  },
  'capes-13 | Critiquer une solution : test de dépistage': (q) => {
    const [m, s, n] = lire(q.statement, /touche \$#\\,\\%\$[\s\S]*?positif pour \$#\\,\\%\$[\s\S]*?négatif pour \$#\\,\\%\$/).map((x) => x / 100), e = etapes(q), l = (t) => num(grab(t, /= ([\d{},]+)\$\.$/)[1]), eg = (x, y) => Math.abs(x - y) < 1e-9;
    if (!eg(l(e[0]), 1 - n)) return 1; if (!eg(l(e[1]), m * s)) return 2; if (!eg(l(e[2]), m * s + (1 - m) * (1 - n))) return 3; return /= P_M\(T\)/.test(e[3]) ? 4 : 0;
  },
  'capes-13 | Rectifier une solution : test de dépistage': (q) => { const [m, s, n] = lire(q.statement, /touche \$#\\,\\%\$[\s\S]*?positif pour \$#\\,\\%\$[\s\S]*?négatif pour \$#\\,\\%\$/), a = Math.round(m * s), b = Math.round((100 - m) * (100 - n)), g = pgcd(a, a + b); return `${a / g}/${(a + b) / g}`; },
  'capes-13 | Effectif à trouver pour l\'indépendance': (q) => { const [a, b, c] = lire(q.statement, /\$#\$ font de la musique et \$#\$ n'en font pas\.[\s\S]*?\$#\$ font/); return seul(essais((n) => a * (a + b + c + n) === (a + b) * (a + c), 0, 2000)); },
  'capes-13 | Plusieurs indices indépendants': (q) => { const S = q.statement, [p, s, f] = lire(S, /probabilité \$#\$, sinon[\s\S]*?probabilité \$#\$ si[\s\S]*?et \$#\$ si/), n = /trois mesures/.test(S) ? 3 : 2; let u = p; for (let i = 0; i < n; i++) u = u * s / (u * s + (1 - u) * f); return frac(u); },
  'capes-13 | Proportion retrouvée avec un test imparfait': (q) => { const [s, f, t] = lire(q.statement, /positif pour \$#\\,\\%\$[\s\S]*?pour \$#\\,\\%\$[\s\S]*?population, \$#\\,\\%\$/); return seul(essais((i) => Math.abs(i * s + (1000 - i) * f - 1000 * t) < 1e-6, 0, 1000)) / 1000; },
  'capes-13 | Hypothèse manquante': (q) => choix(q, [[/P\(A \\cap B\) = P\(A\)P\(B\)/, /sont indépendants/], [/A_1, A_2, A_3/, /incompatibles/], [/P_A\(B\) = P_B\(A\)/, /^\$P\(A\) = P\(B\)\$/], [/Bernoulli/, /indépendantes/]]),
  'capes-13 | Choisir un contre-exemple': (q) => {
    const S = q.statement, inter = (a, b) => a.filter((x) => b.includes(x)), t = [[/incompatibles sont/, (a, b) => inter(a, b).length === 0 && a.length * b.length !== 0], [/sachant A est égale/, (a, b) => inter(a, b).length > 0 && a.length !== b.length], [/même probabilité/, (a, b) => a.length === b.length && inter(a, b).length !== a.length], [/augmente toujours/, (a, b) => inter(a, b).length / a.length <= b.length / 6]].filter(([re]) => re.test(S));
    if (t.length !== 1) throw new Error('affirmation non lue'); return q.options.map((o) => { const m = o.match(/\$A\$ « (.*?) », \$B\$ « (.*?) »/); return t[0][1](DE(m[1]), DE(m[2])); });
  },
  'capes-13 | Conditionnement et indépendance : juger des affirmations': vf([/P_A\(\\bar B\)/, /\$\\bar B\$ le sont/, /ne sont pas indép/, /P\(B\)P_B/, /est inclus/, /est compris/], [/P_\{\\bar A\}\(B\) = 1/, /^\$P_A\(B\) = P_B/, /= P\(A\) \+ P\(B\)\$/, /0\{,\}9/, /emptyset/, /^Trois/]),
  'capes-13 | Ordonner une preuve : formule des probabilités totales': (q) => ordre(q, [/^La réunion/, /^Ces/, /^La prob/, /^Enfin/]),
  'capes-13 | Ordonner une preuve : indépendance et événement contraire': (q) => ordre(q, [/^\$A\$/, /^Donc/, /^Par/, /^On met/, /^On reconnaît/]),
  'capes-13 | Ordonner une preuve : formule de Bayes': (q) => ordre(q, [/^Par/, /^On transforme/, /^Pour/, /^On applique/, /^En/]),
  'capes-13 | Ordonner une preuve : la probabilité conditionnelle est une probabilité': (q) => ordre(q, [/^Pour/, /^En divisant/, /^Ensuite/, /^Enfin/, /^Donc/])
};

const mo = (l) => l.reduce((a, b) => a + b, 0) / l.length, va = (l) => { const m = mo(l); return mo(l.map((x) => (x - m) ** 2)); }, med = (l) => { const s = [...l].sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
const ar6 = (x) => Math.round(x * 1e6) / 1e6 + 0;
const V14 = {
  'capes-14 | Lecture d\'un diagramme en boîte': (q) => { const [a, b, c, d, e] = lire(q.statement, /Minimum #, premier quartile #, médiane #, troisième quartile #, maximum #/); return /interquartile de/.test(q.statement) ? d - b : /étendue de/.test(q.statement) ? e - a : c; },
  'capes-14 | Moyenne lue sur un diagramme en bâtons': (q) => ar6(mo([...q.statement.matchAll(/[Vv]aleur (\d+) : effectif (\d+)/g)].flatMap((m) => Array(+m[2]).fill(+m[1])))),
  'capes-14 | Résidu d\'un ajustement': (q) => { const m = grab(q.statement, /y = (-?[\d{},]*)x \+ (\d+)\$/), [x, y] = lire(q.statement, /M\(# ; #\)/), a = m[1] === '' ? 1 : m[1] === '-' ? -1 : num(m[1]); return ar6(y - a * x - m[2]); },
  'capes-14 | Somme des carrés retrouvée': (q) => { const [n, m, s] = lire(q.statement, /série de \$#\$ valeurs a pour moyenne \$#\$ et pour écart type \$#\$/); let l = Array(n).fill(m); if (n % 2 === 0) l = l.map((x, i) => (i % 2 ? x + s : x - s)); else { const e = s * Math.sqrt(n / (n - 1)); l = l.map((x, i) => (i ? (i % 2 ? x + e : x - e) : x)); } return ar6(l.reduce((a, x) => a + x * x, 0)); },
  'capes-14 | Moyenne après une correction': (q) => { const [n, m, x, y] = lire(q.statement, /moyenne de \$#\$ mesures est \$#\$[\s\S]*?notée \$#\$ au lieu de \$#\$/), l = Array(n - 1).fill((n * m - x) / (n - 1)); return ar6(mo([...l, y])); },
  'capes-14 | Prévoir une erreur d\'élève : moyenne de deux groupes': (q) => {
    const L = [...q.statement.matchAll(/une classe de \$(\d+)\$ élèves a \$(\d+)\$ de moyenne, une autre de \$(\d+)\$ élèves a \$(\d+)\$(?: : il répond \$([\d{},]+)\$)?/g)].map((m) => m.slice(1).map((x) => (x ? num(x) : null))); if (L.length !== 3) throw new Error('copies');
    return seul([(n, a, p, b) => (a + b) / 2, (n, a, p, b) => (n * a + p * b) / (n + p), (n, a, p, b) => a + b].filter((f) => L.slice(0, 2).every((l) => proche(f(...l), l[4]))))(...L[2]);
  },
  'capes-14 | Critiquer une solution : variance d\'une série': (q) => {
    const l = grab(q.statement, /de la série \$([^$]*)\$/)[1].split(' ; ').map(Number), e = etapes(q), d = (t) => num(grab(t, /= (-?[\d{},]+)\$\.$/)[1]); if (!proche(d(e[0]), mo(l))) return 1; if (!proche(d(e[1]), mo(l.map((x) => x * x)))) return 2; if (!proche(d(e[2]), va(l))) return 3; return /sqrt/.test(e[3]) ? 0 : 4;
  },
  'capes-14 | Rectifier une solution : variance d\'une série': (q) => ar6(va(grab(q.statement, /de la série \$([^$]*)\$/)[1].split(' ; ').map(Number))),
  'capes-14 | Variance de deux groupes réunis': (q) => { const [n, a, v, p, b, w] = lire(q.statement, /groupe de \$#\$ valeurs a pour moyenne \$#\$ et pour variance \$#\$[\s\S]*?groupe de \$#\$ valeurs a pour moyenne \$#\$ et pour variance \$#\$/), f = (k, m, s) => (k % 2 ? [m, ...Array(k - 1).fill(0).map((_, i) => m + (i % 2 ? 1 : -1) * Math.sqrt(s * k / (k - 1)))] : Array(k).fill(0).map((_, i) => m + (i % 2 ? 1 : -1) * Math.sqrt(s))); return ar6(va([...f(n, a, v), ...f(p, b, w)])); },
  'capes-14 | Valeur manquante et droite d\'ajustement': (q) => { const c = coefs(grab(q.statement, /équation \$y = ([^$]*)\$/)[1], ['x']), [x] = lire(q.statement, /des \$x_i\$ est \$#\$/), l = grab(q.statement, /ordonnées sont \$([^$]*)\$/)[1].split(' ; ').map(Number), g = c[0] * x + c.cst; return ar6(l.reduce((s, y) => s + (g - y), g)); },
  'capes-14 | Minimum d\'une somme de carrés': (q) => { const l = grab(q.statement, /f\(t\) = ([^$]*)\$/)[1].match(/\(t [+-] \d+\)\^2|t\^2/g).map((s) => { const m = s.match(/t ([+-]) (\d+)/); return m ? (m[1] === '-' ? 1 : -1) * m[2] : 0; }); let best = Infinity; for (let t = -2000; t <= 2000; t++) best = Math.min(best, l.reduce((s, x) => s + (x - t / 100) ** 2, 0)); return ar6(best); },
  'capes-14 | Deux valeurs retrouvées avec la variance': (q) => { const [m, v, a, b] = lire(q.statement, /moyenne \$#\$ et pour variance \$#\$\. Deux des valeurs sont \$#\$ et \$#\$/), S = []; for (let x = -40; x <= 60; x++) for (let y = x + 1; y <= 60; y++) if (proche(mo([a, b, x, y]), m) && proche(va([a, b, x, y]), v)) S.push([x, y]); return tuple(seul(S)); },
  'capes-14 | Hypothèse manquante': (q) => choix(q, [[/réunit deux/, /même effectif/], [/moindres carrés/, /x_i\$ ne sont pas tous/], [/plus grande valeur d'une/, /n \\ge 3/], [/z_i = ax_i/, /\|a\| = 1/]]),
  'capes-14 | Choisir un contre-exemple': (q) => {
    const S = q.statement, series = (o) => [...o.matchAll(/\$([^$]*)\$/g)].map((m) => m[1].replace(/[()]/g, '').split(' ; ').map(Number)), et = (l) => Math.max(...l) - Math.min(...l);
    if (/même étendue/.test(S)) return q.options.map((o) => { const [a, b] = series(o); return proche(mo(a), mo(b)) && et(a) === et(b) && !proche(va(a), va(b)); });
    if (/supérieure ou égale à sa médiane/.test(S)) return q.options.map((o) => { const [a] = series(o); return mo(a) < med(a) - 1e-9; });
    if (/moitié des valeurs/.test(S)) return q.options.map((o) => { const [a] = series(o); return a.filter((x) => x >= mo(a) - 1e-9).length < a.length / 2; });
    return q.options.map((o) => { const p = series(o), x = p.map((v) => v[0]), y = p.map((v) => v[1]); return Math.abs(mo(p.map(([u, v]) => u * v)) - mo(x) * mo(y)) < 1e-9; });
  },
  'capes-14 | Statistiques : juger des affirmations': vf([/somme des écarts/, /^Ajouter/, /^Si \$r = 1\$/, /passe par le point/, /multiplie toutes/, /centimètres/], [/la cause/, /aucun lien/, /inférieure à son étendue/, /une des valeurs/, /de régression/, /^Multiplier/]),
  'capes-14 | Ordonner une preuve : formule de König-Huygens': (q) => ordre(q, [/^On développe/, /^On additionne/, /^On remplace/, /^On réduit/, /^On divise/]),
  'capes-14 | Ordonner une preuve : la moyenne minimise la somme des carrés': (q) => ordre(q, [/^On fait/, /^On élève/, /^Dans/, /^Il reste/, /^Seul/]),
  'capes-14 | Ordonner une preuve : covariance bornée par les écarts types': (q) => ordre(q, [/^Pour/, /^Une variance/, /^Son/, /^On écrit/, /^On divise/])
};

/** Triangle de Pascal par additions */
const PAS = [[1]]; for (let i = 1; i < 30; i++) PAS.push(Array.from({ length: i + 1 }, (_, k) => (PAS[i - 1][k - 1] || 0) + (PAS[i - 1][k] || 0)));
/** Listes de k valeurs de 0 à n-1 */
const listes = (n, k, f) => { let s = 0; const rec = (l) => { if (l.length === k) { if (f(l)) s++; return; } for (let i = 0; i < n; i++) rec([...l, i]); }; rec([]); return s; };
/** Parties (masques) de n éléments */
const parties = (n, f) => { let s = 0; for (let m = 0; m < 1 << n; m++) if (f(m)) s++; return s; };
const bits = (m) => { let s = 0; for (; m; m &= m - 1) s++; return s; };
const V15 = {
  'capes-15 | Rectangles dans un quadrillage': (q) => { const [a, b] = lire(q.statement, /Quadrillage de # carreaux de large sur # carreaux/); let s = 0; for (let w = 1; w <= a; w++) for (let h = 1; h <= b; h++) s += (a - w + 1) * (b - h + 1); return s; },
  'capes-15 | Relation de Pascal': (q) => { const m = grab(q.statement, /déduire \$\\binom\{(\d+)\}\{(\d+)\}/); return PAS[+m[1]][+m[2]]; },
  'capes-15 | Différence de deux coefficients binomiaux': (q) => { const m = grab(q.statement, /déduire \$\\binom\{(\d+)\}\{(\d+)\}/); return PAS[+m[1]][+m[2]]; },
  'capes-15 | Choix du bon modèle': (q) => {
    const S = q.statement; if (/jury/.test(S)) { const [n, k] = lire(S, /réunit \$#\$ candidats\. On en désigne \$#\$/); return parties(n, (m) => bits(m) === k); }
    if (/différents entre/.test(S)) { const [k, n] = lire(S, /répartit \$#\$ prix différents entre \$#\$/); return listes(n, k, () => true); }
    const [n] = lire(S, /réunit \$#\$/); return listes(n, /troisième/.test(S) ? 3 : 2, (l) => new Set(l).size === l.length);
  },
  'capes-15 | File où deux personnes sont voisines': (q) => files(q, true), 'capes-15 | File où deux personnes sont séparées': (q) => files(q, false),
  'capes-15 | Nombre retrouvé à partir de paires': (q) => {
    const S = q.statement, N = +grab(S, /\$(\d+)\$ (?:poignées|diagonales|matchs)/)[1], f = (n) => { let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (/tournoi/.test(S)) s += i !== j; else if (/polygone/.test(S)) s += j > i + 1 && !(i === 0 && j === n - 1); else s += j > i; } return s; };
    return seul(essais((n) => f(n) === N, 3, 60));
  },
  'capes-15 | Prévoir une erreur d\'élève : nombre de groupes': (q) => {
    const L = [...q.statement.matchAll(/groupe de \$(\d)\$ élèves parmi \$(\d+)\$(?: : il répond \$([\d\\, ]+)\$)?/g)].map((m) => [+m[1], +m[2], m[3] ? num(m[3]) : null]); if (L.length !== 3) throw new Error('copies');
    const f = seul([(k, n) => listes(n, k, (l) => new Set(l).size === k), (k, n) => n ** k, (k, n) => PAS[n][k]].filter((g) => L.slice(0, 2).every(([k, n, v]) => g(k, n) === v))); return f(L[2][0], L[2][1]);
  },
  'capes-15 | Critiquer une solution : comité avec au moins une femme': (q) => { // chaque effectif annoncé est comparé à une énumération des parties
    const [f, h, k] = lire(q.statement, /compte \$#\$ femmes et \$#\$ hommes\. Combien de comités de \$#\$/), F = (1 << f) - 1, c = (ok) => parties(f + h, (m) => bits(m) === k && ok(bits(m & F)));
    const sens = [[/au total/, () => true], [/exactement une femme/, (x) => x === 1], [/exactement deux femmes/, (x) => x === 2], [/avec trois femmes/, (x) => x === 3], [/de ce type/, (x) => x === 0], [/il y (?:en )?a donc/i, (x) => x > 0]], e = etapes(q);
    for (let i = 0; i < e.length; i++) {
      if (/^On choisit d'abord une femme/.test(e[i])) continue;
      if (/une seule fois/.test(e[i])) { if (c((x) => x > 1)) return i + 1; continue; }
      const s = sens.find(([re]) => re.test(e[i])), n = [...e[i].matchAll(/= ((?:\d|\\,)+)\$/g)].pop(); if (!s || !n) throw new Error('étape non lue : ' + e[i]);
      if (num(n[1]) !== c(s[1])) return i + 1;
    }
    return 0;
  },
  'capes-15 | Rectifier une solution : comité avec au moins une femme': (q) => { const [f, h, k] = lire(q.statement, /compte \$#\$ femmes et \$#\$ hommes\. Combien de comités de \$#\$/); return parties(f + h, (m) => bits(m) === k && (m & ((1 << f) - 1)) !== 0); },
  'capes-15 | Multiples de deux nombres': (q) => { const S = q.statement, [N, a, b] = lire(S, /de \$1\$ à \$#\$[\s\S]*?par \$#\$ (?:ni|ou) par \$#\$/); let s = 0; for (let i = 1; i <= N; i++) if ((i % a === 0 || i % b === 0) !== / ni par/.test(S)) s++; return s; },
  'capes-15 | Répartition sans groupe vide': (q) => { const [n] = lire(q.statement, /répartit \$#\$ élèves/), p = /deux ateliers/.test(q.statement) ? 2 : 3; return listes(p, n, (l) => new Set(l).size === p); },
  'capes-15 | Nombre de façons d\'écrire une somme': (q) => { const n = +grab(q.statement, /= (\d+)\$ a-t-elle/)[1], k = q.statement.match(/x_\{\d\}/g).length / 2, m = /strictement/.test(q.statement) ? 1 : 0, f = (j, r) => { if (j === 0) return r === 0 ? 1 : 0; let s = 0; for (let x = m; x <= r; x++) s += f(j - 1, r - x); return s; }; return f(k, n); },
  'capes-15 | Somme de coefficients binomiaux': (q) => { const S = q.statement, n = +grab(S, /k=0\}\^\{(\d+)\}/)[1]; return PAS[n].reduce((s, c, k) => s + (/ k\\binom/.test(S) ? k * c : / 2\^k/.test(S) ? 2 ** k * c : c * c), 0); },
  'capes-15 | Sièges non voisins': (q) => { const [n, k] = lire(q.statement, /compte \$#\$ sièges\. On choisit \$#\$/); return parties(n, (m) => bits(m) === k && !(m & (m << 1))); },
  'capes-15 | Hypothèse manquante': (q) => choix(q, [[/cup B/, /emptyset/], [/injective/, /card\}\(E\) = /], [/boîtes/, /indiscernables/], [/nombre fini d'issues/, /équiprobables/]]),
  'capes-15 | Choisir un contre-exemple': (q) => {
    const S = q.statement, N = q.options.map((o) => [...o.matchAll(/= (\d+)/g)].map((m) => +m[1])), t = [[/augmente avec k/, ([n, k, l]) => PAS[n][l] <= PAS[n][k]], [/premiers entre eux/, ([n, k]) => PAS[n][k] % n === 0 && pgcd(n, k) !== 1], [/autant de listes/, ([n, k]) => listes(n, k, (l) => new Set(l).size === k) !== PAS[n][k]], [/supérieur à n²/, ([n]) => 2 ** n <= n * n]].filter(([re]) => re.test(S));
    if (t.length !== 1) throw new Error('affirmation non lue'); return N.map((v) => t[0][1](v));
  },
  'capes-15 | Dénombrement : juger des affirmations': vf([/n - 2/, /injective/, /= 2\^n/, /couples/, /cardinal pair/, /mois de/], [/2n\$ parties/, /n\^2\$ parties/, /vide n'est/, /^Pour toutes/, /\(a \+ b\)\^n/, /nombre de listes/]),
  'capes-15 | Ordonner une preuve : relation de Pascal': (q) => ordre(q, [/^Soit/, /^On sépare/, /^Pour la première/, /^Pour la seconde/, /^Les deux/]),
  'capes-15 | Ordonner une preuve : formule des combinaisons': (q) => ordre(q, [/^On compte/, /^Ce produit/, /^Autre/, /^Cette/, /^Les deux/]),
  'capes-15 | Ordonner une preuve : nombre de parties, par récurrence': (q) => ordre(q, [/^Initialisation/, /^Hérédité/, /^Les parties de/, /^Les parties qui/, /^Au total/, /^Par/]),
  'capes-15 | Ordonner une preuve : formule du binôme, hérédité': (q) => ordre(q, [/^On écrit/, /^On fait/, /^Dans/, /^Les deux/, /^La relation/])
};
function files(q, v) { const [a] = lire(q.statement, /et \$#\$ autres/), n = a + 2; let s = 0; const rec = (l) => { if (l.length === n) { if ((Math.abs(l.indexOf(0) - l.indexOf(1)) === 1) === v) s++; return; } for (let i = 0; i < n; i++) if (!l.includes(i)) rec([...l, i]); }; rec([]); return s; }

/** Phrases numérotées d'une réponse : numéro de la seule phrase reconnue comme contraire aux règles */
const PH_FAUSSE = [/dis ma religion/, /promets/, /s'il la juge inutile/, /ne s'applique plus/, /appelle ses parents/, /inviter ses élèves/, /donne le nom/, /pour qu'il ait honte/, /négoci/, /fouille/, /interroge moi-même/, /exclus définitivement/, /à titre d'exception/, /refuse sa présence/, /vote de la classe/, /attends d'être certain/, /seul, devant/];
const phrase = (q) => { const P = [...q.statement.matchAll(/\*\*Phrase (\d)\.\*\* ([\s\S]*?)(?=\n\n)/g)].filter((m) => PH_FAUSSE.some((re) => re.test(m[2]))); if (P.length !== 1) throw new Error(`${P.length} phrase(s) reconnue(s)`); return P[0][1]; };
const VO2 = {
  'capes-oral2 | Laïcité et neutralité : juger des affirmations': vf([/loi de 1905 garantit/, /ne manifeste pas/, /ne sont pas soumis/, /vise les signes/, /Avant une procédure/, /ne peut pas invoquer/, /repose sur/], [/interdit aux élèves d'avoir/, /sont d'accord/, /cesse de/, /financer/, /parent qui accompagne/, /^Seuls/, /croyances sont fausses/]),
  'capes-oral2 | Droits et obligations du professeur : juger des affirmations': vf([/peut adhérer/, /menacé par un parent/, /peut refuser un ordre manifestement/, /jurisprudence/, /ne révèle pas/, /^Coopérer/, /ne met ni/], [/peu efficace/, /n'a pas le droit d'avoir/, /récompense/, /ne concerne que les propos/, /militant/, /identique/, /au parent qui/]),
  'capes-oral2 | Protection des élèves : juger des affirmations': vf([/^Une information préoccupante/, /^En cas de danger/, /^Un fonctionnaire/, /explique à l'élève/, /informe sans délai/, /écrit ce qu'il/, /est un délit/], [/promet le secret/, /interroge les camarades/, /appelle d'abord/, /preuve certaine/, /est inutile/, /^Seul/, /ne concerne que l'établissement/]),
  'capes-oral2 | Présentation et échange avec le jury : juger des affirmations': vf([/^Mieux vaut/, /^Chaque étape/, /réorientation/, /ne se souvient plus/, /conclusion provisoire/, /identifier/, /^Une fin/], [/cacher/, /énumère/, /réponse unique/, /même sans en être/, /^Critiquer/, /avant la fin/, /^Changer/]),
  'capes-oral2 | À qui la règle s\'applique-t-elle ?': (q) => { const loi = /signes religieux ostensibles/.test(q.statement); return multi(q, (t) => { const k = /mère d'élève|père d'élève/.test(t) ? 'parent' : /[Éé]lève (?:majeur |de )/.test(t.replace(/ est (concerné|tenu)[\s\S]*/, '')) ? 'eleve' : 'agent'; return k === (loi ? 'eleve' : 'agent'); }); },
  'capes-oral2 | Ordonner une présentation de cinq minutes': (q) => ordre(q, [/^(J'ai une licence|Je suis ingénieur|Je termine|Titulaire)/, /^(Deux étapes|Mon parcours|J'ai commencé|J'ai été bénévole)/, /^(Voici un moment|Lors d'un de|Pendant mon stage|Un soir)/, /conception du métier|J'en retiens|mon idée du métier/, /^(Il me reste|Je dois encore|Pour finir|J'aimerais encore)/]),
  'capes-oral2 | Ordonner une réponse à une question ouverte': (q) => ordre(q, [/^(Que |De quel)/, /^(Dans ce sens|Une fois|Pour la discipline|Prenons)/, /objecter|objection sérieuse|opposer|cependant une objection/, /provisoire|pour l'instant/]),
  'capes-oral2 | Ordonner une conduite face à une situation': (q) => ordre(q, [/^(J'identifie|Je repère|Je nomme|Je reconnais|Je qualifie)/, /^(Dans la classe|Pour cette raison|Au nom|Devant elle|Puisqu'il)/, /^(Après l'heure|À la fin du cours|Je rends compte|Aussitôt|Je transmets)/, /^(Si la contestation|À partir de|Avec )/]),
  'capes-oral2 | Repérer l\'erreur d\'une réponse au jury': phrase,
  'capes-oral2 | Actions conformes aux règles': vf([/^L'écouter/, /capables de l'aider/, /^Informer/, /^Noter/, /avec calme/, /^Éviter/, /^Veiller/, /^Conserver/, /^Prévenir/, /^Demander par écrit/, /^Rester mesuré/, /^Rappeler que le programme/, /^Distinguer/, /^Poursuivre/, /^En informer/], [/^Convoquer/, /^Lui conseiller/, /^Raconter/, /^Lui promettre/, /^Décider/, /^Lui permettre/, /voter/, /a tort/, /^Répondre/, /^Augmenter/, /^Reprocher/, /^Ne rien/, /^Le dispenser/, /^Supprimer/, /^Ouvrir/, /^Se moquer/])
};

/** Temps d'une phrase, d'après ses mots seulement : une règle a pour sujet un principe ou un texte, une action commence par un infinitif */
const tempsDe = (t) => {
  const s = t.replace(/^« | »$/g, ''), action = /^(?:S'|L')?[A-ZÉ]?[a-zéè]*(?:er|ir|re)\b/.test(s) && !/^(L'|Le |Les |Un |Une |En )/.test(s) || /^S'appuyer/.test(s); if (!action) return 'r';
  return /se répètent|jours suivants|Suivre|prévention|Participer|S'appuyer|Demander par écrit|prochains|Faire le point|Rédiger|semaines qui suivent/.test(s) ? 'd' : 'i';
};
const VCAS = {
  'capes-oral2-cas | Reconnaître les trois temps d\'une réponse': (q) => { const m = grab(q.statement, /relève de \*\*(la règle|la réaction|l'action)/)[1], k = { 'la règle': 'r', 'la réaction': 'i', 'l\'action': 'd' }[m]; return multi(q, (t) => tempsDe(t) === k); },
  'capes-oral2-cas | Ordonner la réponse à une étude de cas': (q) => ordre(q, [/^(Je situe|Je qualifie|Je nomme|Je pense)/, /^(En application|Compte tenu|M'appuyant|J'applique)/, /^(Dès la fin|Juste après|S'il refuse|Quand la fin)/, /^(Je transmets|Une fois alertés|J'informe alors|Je signale ensuite)/, /^(Quand la suite|Pendant et après|À partir de|Après ce)/]),
  'capes-oral2-cas | Urgence ou temps du dialogue ?': (q) => multi(q, (t) => /connaissance|mise en sûreté|coups|allergique|couteau/.test(t)),
  'capes-oral2-cas | Choisir le bon relais': vf([/^Harcèlement entre élèves : chef/, /information préoccupante/, /procureur/, /^Atteinte à la laïcité : chef/, /demande de protection/, /infirmier/, /^Refus de travail/], [/appel du professeur aux parents/, /confrontation/, /^Procédure disciplinaire/, /réponse publique/, /débat en classe/, /attente du prochain/, /choix libre/]),
  'capes-oral2-cas | Prévenir la famille ou passer par un autre circuit': vf([/^Pour un refus/, /ne contacte pas la famille/, /^Après une information/, /^Pour des absences/, /^Associer/, /à qui il va parler/], [/toujours prévenir/, /n'est jamais informée/, /confirmer les faits/, /demande le silence/, /accuser/, /intermédiaire/]),
  'capes-oral2-cas | Repérer l\'erreur dans une étude de cas': phrase
};

module.exports = Object.assign({}, V08, V09, V10, V11, V12, V13, V14, V15, VO2, VCAS);

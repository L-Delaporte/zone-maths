/**
 * Recalculs indépendants des générateurs des chapitres d'épreuves de l'agrégation (js/agregGenOraux.js : agreg-26, agreg-27, agreg-28).
 * Chaque fonction relit l'énoncé (LaTeX) et retrouve la réponse par une autre voie que le générateur : simulation, dénombrement
 * complet, systèmes linéaires, limites numériques, modèles finis tirés au sort pour la logique. Les questions de cours
 * (hypothèses, théorèmes, ordre d'une preuve, contre-exemples) sont jugées d'après des tables écrites à part.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';
const r = String.raw;
const sum = (l) => l.reduce((x, y) => x + y, 0);
const pgcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const range = (n) => [...Array(n).keys()];
const entiers = (s) => [...s.matchAll(/-?\d+/g)].map((m) => +m[0]);
/** Valeur d'un entier ou d'une fraction LaTeX */
const val = (s) => { const m = s.match(/(-?)\\frac\{(-?\d+)\}\{(\d+)\}/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : +s.replace(/[^\d.-]/g, ''); };
const lire = (s, re) => { const m = s.match(re); if (!m) throw new Error(`énoncé non reconnu (${re})`); return m; };
/** Fraction de petit dénominateur la plus proche d'une valeur numérique */
const proche = (x, D, tol) => { for (let d = 1; d <= D; d++) { const n = Math.round(x * d); if (Math.abs(x - n / d) < tol) return n / d; } throw new Error(`valeur ${x} non reconnue`); };

/** Expression LaTeX → fonction de n et x (accolades, \frac, \sqrt, \ln, \cos, \sin, e^, puissances, produits implicites) */
function calcul(tex) {
  let s = tex.replace(/\\left|\\right|\\,|\\ |\\displaystyle|\s/g, ''), i = 0;
  const groupe = () => { if (s[i] !== '{') return atome(); i++; const v = somme(); if (s[i] !== '}') throw new Error(`« } » attendu dans ${s} (${i})`); i++; return v; };
  const debut = () => i < s.length && !/[+\-)}\]]/.test(s[i]);
  function somme() {
    let f;
    if (s[i] === '-') { i++; const g = produit(); f = (n, x) => -g(n, x); } else f = produit();
    while (s[i] === '+' || s[i] === '-') { const o = s[i++], a = f, b = produit(); f = o === '+' ? (n, x) => a(n, x) + b(n, x) : (n, x) => a(n, x) - b(n, x); }
    return f;
  }
  function produit() { let f = puissance(); while (debut()) { const a = f, b = puissance(); f = (n, x) => a(n, x) * b(n, x); } return f; }
  function puissance() {
    let f = atome();
    if (s[i] === '^') { i++; const a = f, e = expo(); f = (n, x) => a(n, x) ** e(n, x); }
    return f;
  }
  const expo = () => { if (s[i] !== '{') return atome1(); let j = i + 1, p = 1; while (p) { if (s[j] === '{') p++; if (s[j] === '}') p--; j++; } const t = s.slice(i + 1, j - 1); i = j; const m = t.match(/^(-?\w+)\/(\w+)$/); if (m) { const a = calcul(m[1]), b = calcul(m[2]); return (n, x) => a(n, x) / b(n, x); } return calcul(t); };
  const atome1 = () => { const c = s[i++]; return /\d/.test(c) ? () => +c : c === 'n' ? (n) => n : (n, x) => x; };
  function atome() {
    const reste = s.slice(i); let m;
    if ((m = reste.match(/^\d+/))) { i += m[0].length; const v = +m[0]; return () => v; }
    if ((m = reste.match(/^\\frac/))) { i += 5; const a = groupe1(), b = groupe1(); return (n, x) => a(n, x) / b(n, x); }
    if ((m = reste.match(/^\\sqrt\[3\]/))) { i += 8; const a = groupe(); return (n, x) => Math.cbrt(a(n, x)); }
    if (/^\\sqrt/.test(reste)) { i += 5; const a = groupe(); return (n, x) => Math.sqrt(a(n, x)); }
    if ((m = reste.match(/^\\(ln|cos|sin)/))) { i += m[0].length; const a = s[i] === '(' ? atome() : atome(), f = { ln: Math.log, cos: Math.cos, sin: Math.sin }[m[1]]; return (n, x) => f(a(n, x)); }
    if (reste[0] === '(') { i++; const f = somme(); if (s[i] !== ')') throw new Error(`« ) » attendu dans ${s}`); i++; return f; }
    if (reste[0] === 'e') { i++; return () => Math.E; }
    if (reste[0] === 'n') { i++; return (n) => n; }
    if (reste[0] === 'x') { i++; return (n, x) => x; }
    throw new Error(`expression non lue : ${reste.slice(0, 30)}`);
  }
  const groupe1 = () => (s[i] === '{' ? groupe() : atome1());
  const f = somme();
  if (i < s.length) throw new Error(`expression non lue jusqu'au bout : ${s.slice(i)}`);
  return f;
}
/** Limite en l'infini d'une suite développable en puissances de 1/n (Richardson, quatre niveaux) */
const richardson = (u, n0) => { let T = [1, 2, 4, 8].map((k) => u(k * n0)); for (let p = 1; T.length > 1; p++) T = T.slice(1).map((x, i) => (2 ** p * x - T[i]) / (2 ** p - 1)); return T[0]; };
const simpson = (f, a, b, n) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
/** Rang d'une matrice réelle (pivot de Gauss) */
const rang = (M) => {
  M = M.map((l) => l.slice()); let k = 0;
  for (let j = 0; j < (M[0] || []).length && k < M.length; j++) {
    let p = k; for (let i = k; i < M.length; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
    if (Math.abs(M[p][j]) < 1e-7) continue;
    [M[k], M[p]] = [M[p], M[k]];
    for (let i = k + 1; i < M.length; i++) { const f = M[i][j] / M[k][j]; if (f) for (let c = j; c < M[0].length; c++) M[i][c] -= f * M[k][c]; }
    k++;
  }
  return k;
};
const resoudre = (A, b) => { // système de Cramer
  const n = b.length, M = A.map((l, i) => [...l, b[i]]);
  for (let j = 0; j < n; j++) {
    let p = j; for (let i = j; i < n; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
    [M[j], M[p]] = [M[p], M[j]];
    for (let i = 0; i < n; i++) if (i !== j) { const f = M[i][j] / M[j][j]; for (let c = j; c <= n; c++) M[i][c] -= f * M[j][c]; }
  }
  return M.map((l, i) => l[n] / l[i]);
};
const mul = (A, B) => A.map((l) => B[0].map((_, j) => sum(l.map((x, k) => x * B[k][j]))));
const matrices = (s) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map(Number)));
/** Dimension du commutant d'une matrice, par le système AM - MA = 0 */
const dimCommutant = (A) => { const n = A.length, L = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const l = Array(n * n).fill(0); for (let k = 0; k < n; k++) { l[k * n + j] += A[i][k]; l[i * n + k] -= A[k][j]; } L.push(l); } return n * n - rang(L); };
/** Valeurs propres d'une matrice symétrique (rotations de Jacobi) */
const jacobi = (A) => {
  A = A.map((l) => l.slice()); const n = A.length;
  for (let tour = 0; tour < 60; tour++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (Math.abs(A[p][q]) < 1e-13) continue;
    const t = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]), c = Math.cos(t), s = Math.sin(t);
    for (let k = 0; k < n; k++) { const x = A[k][p], y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
    for (let k = 0; k < n; k++) { const x = A[p][k], y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
  }
  return A.map((l, i) => l[i]);
};

/* ----- Logique : une formule est vraie ou fausse dans un modèle fini tiré au sort ----- */
const OPP = { '\\leq': '>', '\\geq': '<', '=': '\\neq' };
function formule(tex) {
  const parts = tex.replace(/^\$|\$$/g, '').split(/,\\ /), Q = [];
  while (/^\\(forall|exists) /.test(parts[0])) { const m = parts.shift().match(/^\\(forall|exists) (\\?\w+) (.*)$/); Q.push({ q: m[1], v: m[2], dom: m[3] }); }
  const corps = (s) => {
    s = s.trim();
    const coupe = (sep) => { let p = 0, d = 0; const o = []; for (let i = 0; i < s.length; i++) { if (s[i] === '(') p++; if (s[i] === ')') p--; if (!p && s.startsWith(sep, i)) { o.push(s.slice(d, i)); d = i + sep.length; } } o.push(s.slice(d)); return o; };
    for (const [sep, op] of [[r`\Rightarrow`, 'imp'], [r`\text{ ou }`, 'ou'], [r`\text{ et }`, 'et']]) { const c = coupe(sep); if (c.length > 1) return { op, x: c.map(corps) }; }
    if (/^\(.*(\\text|=).*\)$/.test(s)) return corps(s.slice(1, -1));
    const m = s.match(/^(.*?) (\\leq|\\geq|\\neq|=|>|<) (.*)$/); if (!m) throw new Error(`relation non lue : ${s}`);
    return { op: 'rel', g: m[1], s: m[2], d: m[3] };
  };
  return { Q, c: corps(parts.join(',\\ ')) };
}
function modele() { // tables tirées à la demande : domaines non vides et relations
  const T = new Map(), p = Math.random(), hasard = (k, f) => { if (!T.has(k)) T.set(k, f()); return T.get(k); };
  const env2 = (texte, env) => Object.keys(env).filter((v) => new RegExp(`${v.replace('\\', '\\\\')}(?![a-zA-Z])`).test(texte)).map((v) => `${v}=${env[v]}`).join();
  const rel = (c, env) => {
    if (c.op === 'imp') return !rel(c.x[0], env) || rel(c.x[1], env);
    if (c.op === 'et') return c.x.every((y) => rel(y, env));
    if (c.op === 'ou') return c.x.some((y) => rel(y, env));
    const base = OPP[c.s] ? c.s : Object.keys(OPP).find((k) => OPP[k] === c.s), t = hasard(`${c.g}|${base}|${c.d}|${env2(`${c.g} ${c.d}`, env)}`, () => Math.random() < p);
    return base === c.s ? t : !t;
  };
  return function vrai(F, i = 0, env = {}) {
    if (i === F.Q.length) return rel(F.c, env);
    const { q, v, dom } = F.Q[i], D = hasard(`dom ${v} ${dom} ${env2(dom, env)}`, () => { const d = [0, 1, 2].filter(() => Math.random() < 0.6); return d.length ? d : [Math.floor(Math.random() * 3)]; });
    return q === 'forall' ? D.every((x) => vrai(F, i + 1, { ...env, [v]: x })) : D.some((x) => vrai(F, i + 1, { ...env, [v]: x }));
  };
}
/** Définitions écrites à part, pour les énoncés qui ne donnent que le nom de la propriété (la lettre de la suite ou de la fonction est lue dans l'énoncé) */
const DEFS = [
  [/suite \$\((\w)_n\)\$ (?:converge|ne converge pas) vers \$\\ell\$/, (u) => r`\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |${u}_n - \ell| \leq \varepsilon`],
  [/suite \$\((\w)_n\)\$ (?:est|n'est pas) bornée/, (u) => r`\exists M > 0,\ \forall n \in \mathbb{N},\ |${u}_n| \leq M`],
  [/suite \$\((\w)_n\)\$ (?:est|n'est pas) de Cauchy/, (u) => r`\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall p \geq N,\ \forall q \geq N,\ |${u}_p - ${u}_q| \leq \varepsilon`],
  [/suite \$\((\w)_n\)\$ (?:tend|ne tend pas) vers \$\+\\infty\$/, (u) => r`\forall A > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ ${u}_n \geq A`],
  [/valeur d'adhérence de la suite \$\((\w)_n\)\$/, (u) => r`\forall \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \geq N,\ |${u}_n - \ell| \leq \varepsilon`],
  [/fonction \$(\w)\$ (?:est|n'est pas) continue en \$a\$/, (f) => r`\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall x \in I,\ |x - a| \leq \eta \Rightarrow |${f}(x) - ${f}(a)| \leq \varepsilon`],
  [/fonction \$(\w)\$ (?:est|n'est pas) lipschitzienne/, (f) => r`\exists k > 0,\ \forall x \in I,\ \forall y \in I,\ |${f}(x) - ${f}(y)| \leq k|x - y|`],
  [/fonction \$(\w) : E \\to F\$ (?:est|n'est pas) injective/, (f) => r`\forall x \in E,\ \forall y \in E,\ ${f}(x) = ${f}(y) \Rightarrow x = y`],
  [/fonction \$(\w) : E \\to F\$ (?:est|n'est pas) surjective/, (f) => r`\forall y \in F,\ \exists x \in E,\ ${f}(x) = y`],
  [/fonction \$(\w)\$ (?:est|n'est pas) croissante sur \$I\$/, (f) => r`\forall x \in I,\ \forall y \in I,\ x \leq y \Rightarrow ${f}(x) \leq ${f}(y)`],
  [/fonctions \$\((\w)_n\)\$ (?:converge|ne converge pas) simplement/, (f) => r`\forall x \in I,\ \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |${f}_n(x) - \varphi(x)| \leq \varepsilon`],
  [/fonctions \$\((\w)_n\)\$ (?:converge|ne converge pas) uniformément/, (f) => r`\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall x \in I,\ \forall n \geq N,\ |${f}_n(x) - \varphi(x)| \leq \varepsilon`],
  [/fonction \$(\w)\$, définie sur \$\\mathbb\{R\}\$, (?:est|n'est pas) périodique/, (f) => r`\exists T > 0,\ \forall x \in \mathbb{R},\ ${f}(x + T) = ${f}(x)`],
  [/partie \$(D)\$ (?:est|n'est pas) dense/, () => r`\forall x \in \mathbb{R},\ \forall \varepsilon > 0,\ \exists d \in D,\ |x - d| \leq \varepsilon`],
  [/fonction \$(\w)\$ (?:a un|n'a pas de) maximum sur \$I\$/, (f) => r`\exists a \in I,\ \forall x \in I,\ ${f}(x) \leq ${f}(a)`],
  [/fonction \$(\w)\$ (?:a une|n'a pas de) limite réelle/, (f) => r`\exists \ell \in \mathbb{R},\ \forall \varepsilon > 0,\ \exists A > 0,\ \forall x \geq A,\ |${f}(x) - \ell| \leq \varepsilon`],
  [/anneau commutatif \$(A)\$, non nul, (?:est|n'est pas) intègre/, () => r`\forall x \in A,\ \forall y \in A,\ xy = 0 \Rightarrow (x = 0 \text{ ou } y = 0)`]
];

/* ----- Hypothèses des théorèmes, d'après la conclusion ----- */
const HYP = [
  [/théorème de Rolle/, [/continue sur \$\[a ; b\]/, /dérivable sur/, /f\(a\) = f\(b\)/]],
  [/atteint son maximum/, [/non vide/, /fermée et bornée/, /continue sur \$K/]],
  [/lemme de Gauss/, [/divise \$bc/, /\$a\$ et \$b\$ sont premiers entre eux/]],
  [/théorème de Fermat/, [/\$p\$ est un nombre premier/, /\$p\$ ne divise pas/]],
  [/f'\(a\) = 0/, [/extremum local/, /n'est pas une borne/, /dérivable en \$a/]],
  [/séries alternées/, [/décroissante/, /\(a_n\)\$ tend vers/]],
  [/E = F \\oplus G/, [/F \\cap G = /, /\\dim F \+ \\dim G/]],
  [/sous-groupe de \$G/, [/non vide/, /stable par produit/, /est finie$/]],
  [/loi binomiale/, [/indépendantes/, /p = q/]],
  [/convergence dominée/, [/converge simplement/, /\\leq g\$ pour tout/, /\$g\$ est intégrable/]],
  [/unique point fixe/, [/complet/, /f\(E\) \\subset E/, /k < 1/]],
  [/base orthonormée/, [/réels$/, /\$A\$ est symétrique/]],
  [/solution maximale/, [/\$F\$ est continue/, /localement lipschitzienne/]],
  [/\$f\$ est continue sur \$I\$/, [/chaque fonction/, /uniforme sur tout segment/]],
  [/série \$\\sum u_n\$ converge/, [/\\sim/, /v_n \\geq 0/, /\\sum v_n\$ converge/]],
  [/dans une même base/, [/\$u\$ est diag/, /\$v\$ est diag/, /\\circ/]],
  [/Ker\} P\(u\)/, [/premiers entre eux/, /\(PQ\)\(u\) = 0/]],
  [/\\nabla f\(a\) = \\lambda/, [/\\mathcal\{C\}\^1/, /\\neq 0/, /extremum local/]],
  [/difféomorphisme/, [/\$f\$ est de classe/, /injective/, /différentielle/]],
  [/converge en loi/, [/indépendantes/, /variance finie/, /n'est pas constante/]]
];

/* ----- Liens entre deux propriétés : [première, seconde, « > » (la première entraîne seulement), « = » ou « x »] ----- */
const LIENS = [
  [/dérivable$/, /\$f\$ est continue$/, '>'], [/\(u_n\)\$ converge$/, /\(u_n\)\$ est bornée/, '>'], [/sum u_n\$ converge/, /tend vers \$0/, '>'], [/valeurs propres réelles distinctes/, /diagonalisable/, '>'],
  [/cyclique/, /abélien/, '>'], [/de classe/, /lipschitzienne/, '>'], [/compacte/, /\$K\$ est fermée$/, '>'], [/indépendantes/, /Cov/, '>'], [/\$C\$ est convexe/, /connexe/, '>'], [/nilpotente/, /\\det A = 0/, '>'],
  [/un corps/, /\$A\$ est intègre/, '>'], [/converge uniformément/, /converge simplement/, '>'], [/degré impair/, /racine réelle/, '>'], [/isométrie/, /bijectif/, '>'],
  [/nilpotente/, /valeurs propres de \$A\$ sont nulles/, '='], [/\(u_n\)\$ converge$/, /de Cauchy/, '='], [/injectif/, /surjectif/, '='], [/connexe/, /intervalle/, '='], [/compacte/, /fermée et bornée/, '='],
  [/premier$/, /est intègre/, '='], [/inversible dans/, /premiers entre eux/, '='], [/\$f\$ est croissante/, /f'\$ est positive/, '='],
  [/\$f\$ est bornée/, /\$f\$ est continue/, 'x'], [/sum u_n\$ converge/, /sum u_n\^2\$ converge/, 'x'], [/est inversible$/, /diagonalisable/, 'x'], [/abélien/, /puissance d'un nombre premier/, 'x'], [/int_0/, /tend vers \$0\$ en/, 'x'],
  [/\$f\$ est bornée/, /\$f'\$ est bornée/, 'x'], [/convexe/, /croissante/, 'x'], [/\$F\$ est fermée/, /\$F\$ est bornée/, 'x']
];

/* ----- Ordre des démonstrations : un repère par étape ----- */
const PREUVES = [
  [/\\sqrt\{\d+\}\$ est irrationnel/, [/^Supposons/, /au carré/, /divise alors/, /On remplace/, /divise aussi/]],
  [/une suite de Cauchy/, [/est de Cauchy : il/, /valeur d'adhérence/, /dépassent tous/, /ajoute les deux/, /quelconque/]],
  [/théorème de Lagrange/, [/relation «/, /La classe de/, /bijection/, /partition/, /dernière égalité/]],
  [/Ker\} u\^2/, [/^Soit \$y/, /applique/, /par hypothèse/, /Par conséquent/, /théorème du rang/]],
  [/borne supérieure ».$/, [/^Soit \$M/, /compact/, /continuité/, /unicité/]],
  [/réelle et symétrique sont réelles/, [/valeur propre de/, /multiplie/, /transpose/, /différence/, /simplifier/]],
  [/Cesàro/, [/^Soit \$\\varepsilon/, /coupe en deux/, /second morceau/, /Il existe donc/, /^Pour tout \$n > N'/]],
  [/limite uniforme \$f\$/, [/Par convergence uniforme/, /Pour cet entier/, /On écrit/, /trois différences/, /On a trouvé/]],
  [/est linéaire ».$/, [/f\(1\)\$\. Par récurrence/, /f\(0\) = 0/, /tout rationnel/, /suite de rationnels/, /tendre/]],
  [/linéairement indépendants/, [/^Supposons/, /au moins deux termes/, /applique \$u/, /a disparu/, /minimalité/]],
  [/Alembert-Gauss/, [/minimum sur/, /^Supposons/, /premier terme non constant/, /On choisit \$w/, /contradiction/]],
  [/est irrationnel \(|\\frac\{1\}\{k!\}\$ est irrationnel/, [/^Supposons/, /donc \$a > 0/, /en sommant/, /appartient donc/, /^Or/]],
  [/contractante/, [/On choisit/, /On somme/, /de Cauchy/, /limite dans/, /^Si \$b/]],
  [/théorème de Cauchy\)/, [/uplets d'éléments/, /agit sur/, /^Les orbites/, /uplets constants/, /^Comme/]],
  [/A = OH\$, avec/, [/A\^\{\\mathsf T\}A\$ est/, /On la diagonalise/, /racine carrée/, /on pose \$O/, /On vérifie/]],
  [/Weierstrass/, [/de loi/, /continuité uniforme/, /On découpe/, /Tchebychev/, /^Pour \$n\$ assez/]],
  [/groupe multiplicatif d'un corps/, [/On suppose que/, /X\^d - 1/, /Tout élément d'ordre/, /Par conséquent/, /^Or/]],
  [/Riemann-Lebesgue/, [/On traite d'abord/, /^Soit maintenant/, /On écrit/, /dernier terme/]]
];
const etapes = (s) => [...s.matchAll(/^\*\*([A-F])\.\*\* (.*)$/gm)].map((m) => ({ l: m[1], t: m[2] }));
const ordre = (q) => {
  const sujet = q.statement.split('\n')[0], P = PREUVES.filter(([re]) => re.test(sujet)), E = etapes(q.statement);
  if (P.length !== 1 || P[0][1].length !== E.length) throw new Error(`preuve non reconnue (${P.length})`);
  return P[0][1].map((re) => { const e = E.filter((x) => re.test(x.t)); if (e.length !== 1) throw new Error(`étape ${re} : ${e.length}`); return e[0].l; }).join('');
};

/* ----- Contre-exemples : [affirmation, juge d'un exemple] ----- */
const det2 = ([[a, b], [c, d]]) => a * d - b * c, tr2 = ([[a, , ], [, d]]) => a + d, disc = (A) => tr2(A) ** 2 - 4 * det2(A), scalaire = (A) => !A[0][1] && !A[1][0] && A[0][0] === A[1][1];
const diagR = (A) => disc(A) > 0 || scalaire(A), nul = (A) => A.every((l) => l.every((x) => !x));
const parmi = (...L) => (x) => L.some((re) => re.test(x));
const REFUTE = [
  [/continue et bornée sur \$\\mathbb\{R\}\$ a un maximum/, parmi(/arctan/, /-\\frac\{1\}\{1 \+ x\^2\}/)],
  [/extremum local en \$0/, parmi(/x\^3/, /\\sin x/)],
  [/u_\{2n\}/, (x) => { // valeurs calculées loin dans la suite
    const u = /\\sin/.test(x) ? (n) => Math.sin((n * Math.PI) / 2) : /\\cos/.test(x) ? () => 1 : /frac/.test(x) ? (n) => (-1) ** n / (n + 1) : /n\(-1\)/.test(x) ? (n) => n * (-1) ** n : (n) => (-1) ** n;
    const cv = (v) => Math.abs(v(100000) - v(200000)) + Math.abs(v(100001) - v(200002)) + Math.abs(v(100003) - v(100000)) < 1e-3; return cv((n) => u(2 * n)) && !cv(u);
  }],
  [/alors la série \$\\sum u_n\$ converge/, parmi(/sqrt n/, /\\ln/)],
  [/est trigonalisable/, (x) => disc(matrices(x)[0]) < 0],
  [/inversible de .* est diagonalisable/, (x) => { const A = matrices(x)[0]; return det2(A) !== 0 && disc(A) === 0 && !scalaire(A); }],
  [/ordre \$8\$ est abélien/, parmi(/carré/, /quaternions/)],
  [/abélien fini est cyclique/, (x) => { const p = [...x.matchAll(/Z\}\/(\d+)/g)].map((m) => +m[1]), e = x.match(/\)\^(\d)/); if (!p.length) return false; const l = e ? Array(+e[1]).fill(p[0]) : p; return l.some((a, i) => l.some((b, j) => i < j && pgcd(a, b) > 1)); }],
  [/\\bar a\\,\\bar b/, (x) => { const [n, a, b, c] = entiers(x); return a % n !== 0 && (a * b) % n === (a * c) % n && (b - c) % n !== 0; }],
  [/réunion de deux sous-espaces/, (x) => { const v = [...x.matchAll(/Vect\}\((-?\d), (-?\d)\)/g)].map((m) => [+m[1], +m[2]]); return v.length === 2 && v[0][0] * v[1][1] !== v[0][1] * v[1][0]; }],
  [/pas ouverte est fermée/, parmi(/^\$\[0 ; 1\[\$/, /Q\}/)],
  [/alors \$f'\$ tend vers \$0/, parmi(/x\^2/, /e\^\{2x\}/)],
  [/intégrable, alors \$f\$ est bornée/, parmi(/triangles/, /x\^6/)],
  [/la limite simple d'une suite de fonctions continues/, parmi(/= x\^n\$/, /1 \+ nx/)],
  [/f_n' \\to f'/, parmi(/\\sin\(nx\)/, /\\frac\{x\^n\}\{n\}/)],
  [/alors \$A \+ B\$ est diagonalisable/, (x) => { const [A, B] = matrices(x); return diagR(A) && diagR(B) && !diagR(A.map((l, i) => l.map((y, j) => y + B[i][j]))); }],
  [/est nilpotente/, (x) => { const m = x.match(/diag\}\(([^)]*)\)/), A = m ? m[1].split(',').map((v, i) => [0, 1, 2].map((j) => (i === j ? +v : 0))) : matrices(x)[0], c = mul(A, mul(A, A)); const d = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); return A[0][0] + A[1][1] + A[2][2] === 0 && d === 0 && !nul(c); }],
  [/si \$AB = 0\$/, (x) => { const [A, B] = matrices(x); return nul(mul(A, B)) && !nul(mul(B, A)); }],
  [/même polynôme caractéristique/, (x) => { const [A, B] = matrices(x); return tr2(A) === tr2(B) && det2(A) === det2(B) && disc(A) === 0 && scalaire(A) !== scalaire(B); }],
  [/distingué dans \$K\$/, parmi(/H = \\\{\\mathrm\{id\}, \(1\\ 2\)\(3\\ 4\)\\\}/, /réflexions/)],
  [/sur chaque droite/, parmi(/x\^4 \+ y\^2/, /y\^6/)],
  [/uniformément continue/, parmi(/mapsto \\sin/, /\\cos/)],
  [/série entière .* rayon \$1/, parmi(/^\$a_n = \\frac1n/, /\\ln n/)],
  [/a aussi une variance/, parmi(/x\^3\}/, /5\/2/)],
  [/covariance nulle/, parmi(/X\^2/, /Theta/)]
];

/* ----- Théorème qui conclut ----- */
const CONCLUT = [
  [/au moins une racine réelle/, /valeurs intermédiaires/], [/\\sin\(\d+x\) - /, /accroissements finis/], [/racines réelles distinctes\. Montrer que \$P'/, /Rolle/], [/a un minimum/, /bornes atteintes/], [/il existe \$x \\neq 0/, /du rang/],
  [/\\circ/, /noyaux/], [/Montrer que \$x = e\$/, /Bézout/], [/pas d'autre sous-groupe/, /Lagrange/], [/Montrer que la série/, /alternées/], [/\\leq \d+\\displaystyle\\int/, /Cauchy-Schwarz/], [/4n\\varepsilon/, /Tchebychev/],
  [/Calculer la limite, quand/, /convergence dominée/], [/unique solution réelle, limite/, /point fixe/], [/symétrique réelle telle que/, /spectral/], [/est un polynôme en/, /Cayley/], [/Montrer que \$y\$ est nulle/, /Cauchy-Lipschitz/],
  [/en escalier/, /Heine/], [/assez proche de \$I_n/, /inversion locale/], [/graphe d'une fonction/, /implicites/], [/Trouver la limite de \$\\mathbb\{P\}/, /central limite/]
];

/* ----- Lignes fausses des rédactions ----- */
const FAUX = [
  /a trois valeurs propres distinctes/, /est exactement \$\\\{-1/, /La trace de \$A\$ est nulle/, /est égale à \$I_3/, /est donc impair/, /exactement deux solutions/, /élément d'ordre \$4\$/, /sous-groupe distingué/, /f\(\[0 ; 2\]\) = \[0/,
  /^Comme \$f\$ est croissante, la suite/, /majorée par \$\\sqrt3/, /on ne peut pas trancher/, /f'\(2\) = \\frac12/, /= 2t - t\^2/, /densité \$t \\mapsto t\^2/, /Son espérance est \$\\frac12/, /même loi que \$1 - X/, /sont indépendantes, comme/,
  /n\^2 \\equiv 1 \\pmod p\$, donc/, /cela suffit pour dire/, /\$4\$ divise \$p\$/, /\\equiv 3 \\pmod 4/, /divisible par \$5\$/, /\+ \\frac1n \+ O/, /converge absolument/, /d'une série divergente/, /la série \$\\sum u_n\$ converge/,
  /\\leq x\^2\$/, /n'existent pas/, /existent, donc \$f\$ est différentiable/, /tend vers \$0\$ avec \$h/, /n'est pas continue en/, /n'est pas bornée au voisinage/, /\\cos X\}\{X\} \+ \\int/, /qui est intégrable/, /converge donc absolument/, /\\leq \\frac1t\$, elle/
];

/** Points d'un trinôme sur une grille de pas 1/12, qui contient les bornes et le sommet */
const trinome = (s) => {
  const m = lire(s, /f\(x\) = ([^$]*)\$.*?\[(-?\d+) ; (-?\d+)\]/s), f = calcul(m[1]);
  let M = 0; for (let k = 12 * m[2]; k <= 12 * m[3]; k++) M = Math.max(M, Math.abs(f(0, k / 12)));
  return M;
};

module.exports = {
  // ===== agreg-26 : écrit =====
  'agreg-26 | Nier un énoncé quantifié'(q) {
    const D = DEFS.map(([re, f]) => { const m = q.statement.match(re); return m && f(m[1]); }).filter(Boolean);
    if (D.length !== 1) throw new Error(`propriété non reconnue (${D.length})`);
    const def = formule(D[0]), donnee = q.statement.match(/\$\$(.*?)\$\$/), O = q.options.map(formule);
    const bon = O.map(() => true);
    for (let i = 0; i < 400; i++) {
      const vrai = modele(), v = vrai(def);
      if (donnee && vrai(formule(donnee[1])) !== v) throw new Error('la formule de l\'énoncé ne traduit pas la propriété');
      O.forEach((o, j) => { if (vrai(o) === v) bon[j] = false; });
    }
    const L = q.options.filter((o, j) => bon[j]);
    return L.length === 1 ? L[0] : `${L.length} négations possibles`;
  },
  'agreg-26 | Contraposée, réciproque ou négation': (q) => `(S) est ${{ con: 'la contraposée de (P)', rec: 'la réciproque de (P)', neg: 'la négation de (P)', inv: 'la contraposée de la réciproque de (P)' }[forme(q.statement).nom]}`,
  "agreg-26 | Ce qu'un énoncé dit d'un autre"(q) {
    // Un univers est un ensemble non vide de cas (α, β) : on garde ceux où (P) est vraie, et on regarde (S)
    const F = forme(q.statement), cas = [[0, 0], [0, 1], [1, 0], [1, 1]], S = new Set();
    for (let u = 1; u < 16; u++) { const U = cas.filter((_, i) => (u >> i) & 1); if (U.every(([a, b]) => !a || b)) S.add(F.vrai(U)); }
    return S.size === 2 ? 'La vérité de (P) ne permet de rien dire de (S)' : S.has(true) ? '(S) est vraie' : '(S) est fausse';
  },
  'agreg-26 | Hypothèse oubliée dans une rédaction'(q) {
    const but = lire(q.statement, /\*\*Elle conclut :\*\* (.*)/)[1], T = HYP.filter(([re]) => re.test(but));
    if (T.length !== 1) throw new Error(`théorème non reconnu (${T.length}) : ${but}`);
    const cites = [...q.statement.matchAll(/^• (.*)$/gm)].map((m) => m[1]), manque = T[0][1].filter((re) => !cites.some((c) => re.test(c)));
    if (cites.length + manque.length !== T[0][1].length) throw new Error('décompte des hypothèses');
    const O = manque.length ? q.options.filter((o) => manque[0].test(o.replace(/^Il manque : /, ''))) : q.options.filter((o) => /^Rien/.test(o));
    return manque.length <= 1 && O.length === 1 ? O[0] : 'réponse ambiguë';
  },
  "agreg-26 | Portée d'une récurrence"(q) {
    const s = q.statement, E = new Set([...lire(s, /^• (\$P\(\d.*?) ;$/m)[1].matchAll(/P\((\d+)\)/g)].map((m) => +m[1])), M = +lire(s, /entre \$0\$ et \$(\d+)\$/)[1];
    const [, n0, k] = lire(s, /n \\geq (\d+)\$, \$P\(n\)\$ entraîne \$P\(n \+ (\d+)\)/).map(Number), d = s.match(/n \\geq (\d+)\$, \$P\(n\)\$ entraîne \$P\(2n\)/);
    for (let t = -1; t !== E.size;) { t = E.size; [...E].forEach((n) => { if (n >= n0) E.add(n + k); if (d && n >= +d[1]) E.add(2 * n); }); [...E].forEach((n) => { if (n > M) E.delete(n); }); }
    return E.size;
  },
  'agreg-26 | Rang explicite dans une limite'(q) {
    const [, num, den, k] = lire(q.statement, /\\dfrac\{(.*?)\}\{(.*?)\}\$, de limite.*10\^\{-(\d)\}/), f = calcul(num), g = calcul(den);
    const a = f(1) - f(0), c = g(1) - g(0); let dernier = -1;
    for (let n = 0; n < 45000; n++) if (Math.abs(f(n) * c - a * g(n)) * 10 ** k > c * g(n)) dernier = n;
    return dernier + 1;
  },
  'agreg-26 | Condition nécessaire ou suffisante'(q) {
    const A = lire(q.statement, /^\(1\) (.*)\.$/m)[1], B = lire(q.statement, /^\(2\) (.*)\.$/m)[1];
    const R = new Set(LIENS.flatMap(([a, b, l]) => [a.test(A) && b.test(B) ? { '>': 'AB', '=': 'eq', x: 'non' }[l] : '', a.test(B) && b.test(A) ? { '>': 'BA', '=': 'eq', x: 'non' }[l] : '']).filter(Boolean));
    if (R.size !== 1) throw new Error(`lien non reconnu : ${[...R]}`);
    return { AB: '(1) entraîne (2), et la réciproque est fausse', BA: '(2) entraîne (1), et la réciproque est fausse', eq: '(1) et (2) sont équivalentes', non: "Aucune des deux n'entraîne l'autre" }[[...R][0]];
  },
  'agreg-26 | Juger une majoration'(q) {
    const M = trinome(q.statement), c = val(lire(q.statement, /\|f\(x\)\| \\leq (.*?)\$/)[1]);
    return c < M - 1e-9 ? 'Elle est fausse' : c > M + 1e-9 ? 'Elle est juste, mais une constante plus petite convient aussi' : 'Elle est juste, et aucune constante plus petite ne convient';
  },
  "agreg-26 | Meilleure constante d'une majoration": (q) => trinome(q.statement),
  'agreg-26 | Rectifier un passage à la limite'(q) { const f = calcul(lire(q.statement, /\$\$(.*?)\$\$/)[1]); return proche(richardson((n) => f(n), 200), 6, 2e-4); },
  "agreg-26 | Ordonner une rédaction d'écrit": ordre,
  'agreg-26 | Choisir le théorème qui conclut'(q) {
    const T = CONCLUT.filter(([re]) => re.test(q.statement)); if (T.length !== 1) throw new Error(`question non reconnue (${T.length})`);
    const O = q.options.filter((o) => T[0][1].test(o)); return O.length === 1 ? O[0] : 'réponse ambiguë';
  },
  "agreg-26 | Première ligne fausse d'une rédaction"(q) {
    const L = [...q.statement.matchAll(/^\*\*Ligne (\d)\.\*\* (.*)$/gm)].filter((m) => FAUX.some((re) => re.test(m[2])));
    if (L.length > 1) throw new Error('plusieurs lignes fausses'); return L.length ? +L[0][1] : 0;
  },
  "agreg-26 | Limite d'une suite d'intégrales"(q) {
    const [, b, e] = lire(q.statement, /\\int_0\^\{?(\w+?)\}?\s*(\S.*?)\\,\\mathrm\{d\}x|\\int_0\^1 (.*)\\mathrm\{d\}x/).slice(0, 3).length && q.statement.match(/\\int_0\^(?:\{(\d+)\}|(1|n)) ?(.*?)(?:\\,)?\\mathrm\{d\}x/).filter((x, i) => i === 0 || x !== undefined);
    const f = calcul(e), M = 4000;
    const I = (n) => {
      if (b === 'n') return simpson((x) => f(n, x), 0, Math.min(n, 90), 6000);
      let s = simpson((u) => f(n, 1 - (1 - u) ** 3) * 3 * (1 - u) ** 2, 0, 1, M); // points serrés près de 1
      if (+b > 1) s += simpson((u) => { const v = f(n, 1 + (b - 1) * u ** 3); return (Number.isFinite(v) ? v : 0) * 3 * (b - 1) * u * u; }, 0, 1, M);
      return s;
    };
    return proche(richardson(I, b === 'n' ? 400 : 100), 6, 1e-2);
  },

  // ===== agreg-27 : oral =====
  'agreg-27 | Plus grand ordre dans un groupe'(q) {
    const m = q.statement.match(/\\mathfrak\{([SA])\}_\{(\d+)\}/);
    if (m) { // états (points placés, ordre, signature) atteints en ajoutant des cycles
      const n = +m[2], T = range(n + 1).map(() => new Set()); T[0].add('1,0');
      for (let i = 0; i < n; i++) T[i].forEach((e) => { const [o, s] = e.split(',').map(Number); for (let l = 1; i + l <= n; l++) T[i + l].add(`${(o * l) / pgcd(o, l)},${(s + l - 1) % 2}`); });
      return Math.max(...[...T[n]].map((e) => e.split(',').map(Number)).filter(([, s]) => m[1] === 'S' || s === 0).map(([o]) => o));
    }
    const L = [...q.statement.matchAll(/Z\}\/(\d+)/g)].map((x) => +x[1]); let ordres = new Set([1]);
    L.forEach((n) => { const O = new Set(); range(n).forEach((x) => { let k = 1, y = x; while (y % n) { y += x; k++; } ordres.forEach((o) => { let z = o; while (z % k) z += o; O.add(z); }); }); ordres = O; });
    return Math.max(...ordres);
  },
  'agreg-27 | Dimension, question courte'(q) {
    // Nombre d'inconnues moins le rang des équations
    const s = q.statement, eq = [];
    if (/polynômes/.test(s)) {
      const m = +lire(s, /R\}_\{(\d+)\}\[X\]/)[1];
      if (/pairs/.test(s)) [1, 2, 3, 0.5, 1.5, 2.5, 0.25, 0.75, 1.25, 1.75].forEach((x) => eq.push(range(m + 1).map((k) => x ** k - (-x) ** k)));
      else { const e = +lire(s, /\^\{(\d+)\}\$ \?/)[1]; for (let j = 0; j < e; j++) eq.push(range(m + 1).map((k) => { let c = 1; for (let i = 0; i < j; i++) c *= k - i; return c; })); }
      return m + 1 - rang(eq);
    }
    const n = +(s.match(/M\}_\{(\d+)\}/) || s.match(/R\}\^\{(\d+)\}/) || s.match(/de dimension \$(\d+)\$ tels/))[1], N = n * n, ligne = (f) => { const l = Array(N).fill(0); f((i, j, c) => { l[i * n + j] += c; }); eq.push(l); };
    const p = +(s.match(/(?:de rang|sous-espace de dimension) \$(\d+)\$/) || [])[1], deux = (f) => range(n).forEach((i) => range(n).forEach((j) => f(i, j)));
    if (/antisymétriques/.test(s)) deux((i, j) => ligne((a) => { a(i, j, 1); a(j, i, 1); }));
    else if (/quadratiques/.test(s)) { deux((i, j) => ligne((a) => { a(i, j, 1); a(j, i, -1); })); const e = range(n).map((i) => i + 1); ligne((a) => deux((i, j) => a(i, j, e[i] * e[j]))); }
    else if (/symétriques/.test(s)) deux((i, j) => ligne((a) => { a(i, j, 1); a(j, i, -1); }));
    else if (/trace nulle/.test(s)) { ligne((a) => range(n).forEach((i) => a(i, i, 1))); if (/triangulaires/.test(s)) deux((i, j) => { if (i > j) ligne((a) => a(i, j, 1)); }); }
    else if (/AM = 0/.test(s)) { const A = range(n).map((i) => range(n).map((j) => sum(range(p).map((k) => (i + 2) ** k * Math.cos((k + 1) * (j + 1)))) / 50)); deux((i, j) => ligne((a) => range(n).forEach((k) => a(k, j, A[i][k])))); }
    else if (/u\(F\) \\subset F/.test(s)) deux((i, j) => { if (j < p && i >= p) ligne((a) => a(i, j, 1)); });
    else if (/Ker\} u/.test(s)) deux((i, j) => { if (j < p) ligne((a) => a(i, j, 1)); });
    else if (/Im\} u/.test(s)) deux((i, j) => { if (i >= p) ligne((a) => a(i, j, 1)); });
    else if (/somme de chaque ligne/.test(s)) range(n).forEach((i) => ligne((a) => range(n).forEach((j) => a(i, j, 1))));
    else throw new Error('espace non reconnu');
    return N - rang(eq);
  },
  'agreg-27 | Rayon de convergence au tableau'(q) {
    // Croissance de ln|a_n| entre deux rangs très éloignés
    const e = lire(q.statement, /\\sum (.*?)\$\$/)[1], LF = (n) => n * Math.log(n) - n + 0.5 * Math.log(2 * Math.PI * n); let L, m, carre = 1;
    if ((m = e.match(/\\left\((\d+) \+ (?:(\d+) \\times )?\(-1\)\^n\\right\)\^nx/))) L = (n) => n * Math.log(+m[1] + (+(m[2] || 1))); // rangs pairs, les plus gros
    else if ((m = e.match(/^\\left\((\d+)\^n \+ (\d+)\^n/))) L = (n) => { const [a, b] = [Math.log(m[1]), Math.log(m[2])], M = Math.max(a, b); return n * M + Math.log1p(Math.exp(-n * Math.abs(a - b))); };
    else if ((m = e.match(/^\\frac\{n(?:\^\{(\d)\})?\\,(\d+)\^n\}\{(\d+)\^n/))) L = (n) => (m[1] || 1) * Math.log(n) + n * Math.log(m[2] / m[3]);
    else if ((m = e.match(/^\\frac\{(\d+)\^n\(n! \+ \d+\)\}\{n!\}/))) L = (n) => n * Math.log(m[1]);
    else if ((m = e.match(/^\\frac\{1\}\{(\d+)\^n\}\\binom\{2n\}\{n\}/))) L = (n) => LF(2 * n) - 2 * LF(n) - n * Math.log(m[1]);
    else if ((m = e.match(/^\\frac\{\(3n\)!\}\{(\d+)\^n/))) L = (n) => LF(3 * n) - 3 * LF(n) - n * Math.log(m[1]);
    else if ((m = e.match(/^\\frac\{n!\\,\(2n\)!\}\{\(3n\)!\}\\,(\d+)\^n/))) L = (n) => LF(n) + LF(2 * n) - LF(3 * n) + n * Math.log(m[1]);
    else if ((m = e.match(/^\\left\(\\frac\{(\d+)\}\{(\d+)\}\\right\)\^nx\^\{2n\}/))) { L = (n) => n * Math.log(m[1] / m[2]); carre = 2; }
    else if ((m = e.match(/^\\left\(\\sum_\{k=0\}\^n (\d+)\^k\\,(\d+)\^\{n-k\}/))) L = (n) => { const a = Math.max(m[1], m[2]), b = Math.min(m[1], m[2]); let s = 0; for (let k = 0; k < 400; k++) s += (b / a) ** k; return n * Math.log(a) + Math.log(s); };
    else throw new Error('série non reconnue');
    return proche(Math.exp(-(L(4e6) - L(2e6)) / 2e6 / carre), 140, 2e-5);
  },
  'agreg-27 | Compter dans un anneau de congruences'(q) {
    const s = q.statement, n = +lire(s, /Z\}\/(\d+)/)[1], c = lire(s, /vérifient \$(.*?)\$/)[1], Z = range(n); let m;
    const P = (m = c.match(/^(\d+)x = \\bar 0$/)) ? (x) => (m[1] * x) % n === 0 : (m = c.match(/^(\d+)x = \\overline\{(\d+)\}$/)) ? (x) => (m[1] * x) % n === +m[2]
      : c === 'xy = \\bar 1' ? (x) => Z.some((y) => (x * y) % n === 1) : c === 'x^2 = x' ? (x) => (x * x) % n === x : c === 'x^2 = \\bar 1' ? (x) => (x * x) % n === 1 : c === 'x^2 = \\bar 0' ? (x) => (x * x) % n === 0 : null;
    return Z.filter(P).length;
  },
  'agreg-27 | Exemples qui réfutent une affirmation'(q) {
    const A = lire(q.statement, /« (.*?) »/)[1], T = REFUTE.filter(([re]) => re.test(A)); if (T.length !== 1) throw new Error(`affirmation non reconnue (${T.length}) : ${A}`);
    const E = etapes(q.statement); if (new Set(E.map((x) => x.t)).size !== E.length) throw new Error('deux exemples identiques');
    return E.filter((x) => T[0][1](x.t)).map((x) => x.l).join('');
  },
  "agreg-27 | Étapes d'un développement": ordre,
  "agreg-27 | Régularité d'une fonction oscillante": (q) => { const { a, k } = classe(q.statement); return k >= 1 ? r`Elle est de classe $\mathcal{C}^1$ sur $\mathbb{R}$` : a === 0 ? "Elle n'est pas continue en $0$" : a === 1 ? 'Elle est continue en $0$, mais pas dérivable en $0$' : r`Elle est dérivable sur $\mathbb{R}$, mais sa dérivée n'est pas continue en $0$`; },
  "agreg-27 | Classe d'une fonction oscillante": (q) => classe(q.statement).k,
  "agreg-27 | Dimension d'un commutant"(q) {
    const d = []; [...lire(q.statement, /caractéristique \$(.*?)\$/)[1].matchAll(/(X|\(X ([+-]) (\d)\))(?:\^\{(\d)\})?/g)].forEach((m) => { for (let i = 0; i < +(m[4] || 1); i++) d.push(m[1] === 'X' ? 0 : m[2] === '+' ? -m[3] : +m[3]); });
    if (d.length !== +lire(q.statement, /M\}_\{(\d+)\}/)[1]) throw new Error('taille');
    return dimCommutant(d.map((x, i) => d.map((_, j) => (i === j ? x : 0))));
  },
  'agreg-27 | Commutant et blocs de Jordan'(q) {
    const B = [...q.statement.matchAll(/valeur propre \$(-?\d)\$ : (.*?)[;.]?\s*$/gm)].flatMap((m) => { const t = m[2].split(/tailles?/)[1]; return entiers(t).map((k) => [+m[1], k]); }), n = sum(B.map((b) => b[1])), A = range(n).map(() => Array(n).fill(0));
    if (n !== +lire(q.statement, /M\}_\{(\d+)\}/)[1]) throw new Error('taille');
    let o = 0; B.forEach(([l, k]) => { for (let i = 0; i < k; i++) { A[o + i][o + i] = l; if (i) A[o + i - 1][o + i] = 1; } o += k; });
    return dimCommutant(A);
  },
  'agreg-27 | Comparer des modes de convergence'(q) {
    const s = q.statement, e = (t) => { const m = t.match(/n\^\{(\d+)(?:\/(\d+))?\}/); return m ? m[1] / (m[2] || 1) : 1; }, lie = /loi uniforme/.test(s);
    const P = e(lire(s, /\\frac\{1\}\{(n.*?)\}\$/)[1]), V = e(lire(s, lie ? /X_n = (n.*?)\$ si/ : /vaut \$(n.*?)\$ avec/)[1]);
    const at = (n) => { const p = n ** -P, x = n ** V; return { E: x * p, E2: x * x * p, V: x * x * p * (1 - p) }; }, a = at(1e10), b = at(1e20);
    const queue = sum(range(40).map((k) => 2 ** (k + 20) * 2 ** (-P * (k + 20)))) < 1; // somme par paquets de la série des probabilités
    return etapes(s).filter(({ t }) => (/presque sûrement/.test(t) ? lie || queue : /\|X_n\|/.test(t) ? b.E < a.E * 0.99 : /X_n\^2/.test(t) ? b.E2 < a.E2 * 0.99 : b.V <= a.V * 1.01)).map((x) => x.l).join('');
  },
  "agreg-27 | Degré d'une extension de corps"(q) {
    const g = lire(q.statement, /Q\}\((.*?)\)\$ sur/)[1], c = /\\sqrt\[3\]/.test(g), L = [...g.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => +m[1]);
    let rel = 0; for (let u = 0; u < 2 ** L.length; u++) { const p = L.reduce((x, y, i) => ((u >> i) & 1 ? x * y : x), 1); if (Number.isInteger(Math.sqrt(p))) rel++; } // produits qui sont des carrés
    return (2 ** L.length / rel) * (c ? 3 : 1);
  },
  "agreg-27 | Exposant d'un groupe quotient"(q) {
    const [a, b, c, d] = [...lire(q.statement, /engendré par (.*?)\. Le jury/)[1].matchAll(/-?\d+/g)].map((m) => +m[0]), D = a * d - b * c;
    for (let m = 1; ; m++) if ([m * d, -m * b, -m * c, m * a].every((x) => x % D === 0)) return m; // (m, 0) et (0, m) dans H, par Cramer
  },

  // ===== agreg-28 : planches de l'interne =====
  "agreg-28 | Cycles d'une puissance de permutation"(q) {
    const l = entiers(lire(q.statement, /de longueurs (.*?)\. Combien/)[1]), k = +lire(q.statement, /\\sigma\^\{(\d+)\}/)[1], s = []; l.forEach((n) => { const o = s.length; range(n).forEach((i) => s.push(o + ((i + 1) % n))); });
    if (s.length !== +lire(q.statement, /S\}_\{(\d+)\}/)[1]) throw new Error('taille');
    const vus = new Set(); let c = 0; range(s.length).forEach((x) => { if (vus.has(x)) return; c++; while (!vus.has(x)) { vus.add(x); for (let i = 0; i < k; i++) x = s[x]; } }); return c;
  },
  'agreg-28 | PGCD et PPCM imposés : plus petite somme'(q) {
    const g = +lire(q.statement, /PGCD \$(\d+)/)[1], m = +lire(q.statement, /PPCM \$([\d\\,]+)\$/)[1].replace(/\D/g, ''); let v = Infinity;
    for (let a = 1; a <= m; a++) if ((g * m) % a === 0 && pgcd(a, (g * m) / a) === g) v = Math.min(v, a + (g * m) / a); return v;
  },
  "agreg-28 | Rang d'une matrice définie par une formule"(q) {
    // Rang modulo un grand nombre premier
    const [, e, n] = lire(q.statement, /\\left\((.*)\\right\)_\{1 \\leq i, j \\leq (\d+)\}/), p = 1000003, pow = (x, k) => { let y = 1; for (let i = 0; i < k; i++) y = (y * x) % p; return y; }; let m;
    const f = (m = e.match(/^\(i \+ j\)\^\{(\d)\}$/)) ? (i, j) => pow(i + j, +m[1]) : (m = e.match(/^(\d)ij$/)) ? (i, j) => m[1] * i * j : (m = e.match(/^i\^2 \+ (\d)j$/)) ? (i, j) => i * i + m[1] * j : /min/.test(e) ? Math.min
      : (m = e.match(/^(\d)\^\{i \+ j\}$/)) ? (i, j) => pow(+m[1], i + j) : e === '|i - j|' ? (i, j) => Math.abs(i - j) : (m = e.match(/^ij \+ (\d)$/)) ? (i, j) => i * j + +m[1] : e === '(i - j)^2' ? (i, j) => (i - j) ** 2 : null;
    const M = range(+n).map((i) => range(+n).map((j) => f(i + 1, j + 1) % p)); let k = 0;
    for (let j = 0; j < +n; j++) { const l = M.findIndex((x, i) => i >= k && x[j]); if (l < 0) continue; [M[k], M[l]] = [M[l], M[k]]; const inv = pow(M[k][j], p - 2); for (let i = k + 1; i < +n; i++) { const c = (M[i][j] * inv) % p; for (let h = j; h < +n; h++) M[i][h] = (((M[i][h] - c * M[k][h]) % p) + p) % p; } k++; }
    return k;
  },
  'agreg-28 | Somme télescopique'(q) { const f = calcul(lire(q.statement, /\^\{\+\\infty\}(.*?)\$/)[1]); return richardson((N) => { let s = 0; for (let n = N; n >= 1; n--) s += f(n); return s; }, 1000); },
  "agreg-28 | Minimum d'une somme de carrés de distances"(q) {
    const P = [...q.statement.matchAll(/([ABC])\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[2], +m[3]]), w = [...lire(q.statement, /valeur de \$(.*?)\$/)[1].matchAll(/(\d*)M[ABC]\^2/g)].map((m) => +(m[1] || 1)), W = sum(w);
    return sum([[0, 1], [1, 2], [0, 2]].map(([i, j]) => w[i] * w[j] * ((P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2))) / W; // par les distances entre les points
  },
  'agreg-28 | Probabilité retrouvée par indépendance'(q) {
    const s = q.statement, F = [...s.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)].map((m) => m[1] / m[2]), a = F[0], y = F[1];
    const loi = (b) => ({ les2: a * b, A: a * (1 - b), B: (1 - a) * b, aucun: (1 - a) * (1 - b) }), dicho = (f) => { let u = 0, v = 1; const c = f(0) < 0; for (let i = 0; i < 80; i++) { const m = (u + v) / 2; if (f(m) < 0 === c) u = m; else v = m; } return u; };
    if (/A \\cup B\) =/.test(s)) return dicho((b) => { const L = loi(b); return L.les2 + L.A + L.B - y; });
    if (/overline/.test(s)) return dicho((b) => loi(b).aucun - y);
    const L = loi(y); return /un seul/.test(s) ? L.A + L.B : (L.les2 + L.A) / (L.les2 + L.A + L.B);
  },
  'agreg-28 | Mélanges parfaits répétés'(q) {
    const n = +lire(q.statement, /paquet de \$(\d+)\$/)[1], dehors = /restant au-dessus/.test(q.statement); let P = range(n), k = 0;
    do { const h = P.slice(0, n / 2), b = P.slice(n / 2); P = h.flatMap((x, i) => (dehors ? [x, b[i]] : [b[i], x])); k++; } while (P.some((x, i) => x !== i)); return k;
  },
  'agreg-28 | Montants impossibles avec deux jetons'(q) {
    const [, a, b] = lire(q.statement, /valeurs \$(\d+)\$ et \$(\d+)\$/).map(Number), T = [true]; for (let i = 1; i <= a * b + 50; i++) T.push(!!(T[i - a] || T[i - b]));
    const L = range(T.length).filter((i) => !T[i]); return /plus grand/.test(q.statement) ? Math.max(...L) : L.length;
  },
  "agreg-28 | Somme d'une série dérivée"(q) {
    const m = lire(q.statement, /\\infty\}(.*?)\\left\((-?)\\frac\{(\d)\}\{(\d)\}\\right\)\^n/), f = calcul(m[1]), x = ((m[2] ? -1 : 1) * m[3]) / m[4]; let s = 0; for (let n = 1; n < 400; n++) s += f(n) * x ** n; return s;
  },
  'agreg-28 | Bit transmis par des relais'(q) {
    const n = +lire(q.statement, /traverse \$(\d)\$/)[1], p = val(lire(q.statement, /probabilité \$(.*?)\$/)[1]); let bon = 0;
    for (let u = 0; u < 2 ** n; u++) { const e = sum(range(n).map((i) => (u >> i) & 1)); if (e % 2 === 0) bon += p ** e * (1 - p) ** (n - e); } return /différent/.test(q.statement) ? 1 - bon : bon;
  },
  'agreg-28 | Nombre de pas pour une précision donnée'(q) {
    const s = q.statement, L = +lire(s, /\\int_0\^\{(\d)\}/)[1], K = +lire(s, /\\leq (\d+)\$ sur/)[1], c = +lire(s, /\{(\d+)n\^2\}/)[1], k = +lire(s, /10\^\{-(\d)\}/)[1];
    if ((/trapèzes/.test(s) ? 12 : 24) !== c) throw new Error('majoration'); for (let n = 1; ; n++) if (BigInt(K * L ** 3) * 10n ** BigInt(k) <= BigInt(c) * BigInt(n) ** 2n) return n;
  },
  'agreg-28 | Forme quadratique sur la sphère unité'(q) {
    const e = lire(q.statement, /q\([^)]*\) = (.*?)\\ \?/)[1].replace(/\s/g, ''), co = (x) => (x === undefined ? 0 : x === '' || x === '+' ? 1 : x === '-' ? -1 : +x); let A;
    const d = /mathbb\{R\}\^\{?(\d)/.exec(q.statement)[1];
    if (/sum/.test(e)) { const a = co((e.match(/([+-]?\d*)\\sum_\{i=1\}/) || [])[1]), b = co((e.match(/([+-]?\d*)\\sum_\{1/) || [])[1]); A = range(+d).map((i) => range(+d).map((j) => (i === j ? a : b / 2))); }
    else { const c = co((e.match(/([+-]?\d*)\(x\^2\+y\^2\+z\^2\)/) || [])[1]), p = co((e.match(/([+-]?\d*)xy/) || [])[1]), z = co((e.match(/([+-]?\d*)yz/) || [])[1]); A = [[c, p / 2, 0], [p / 2, c, z / 2], [0, z / 2, c]]; }
    return Math[/maximum/.test(q.statement) ? 'max' : 'min'](...jacobi(A));
  },
  "agreg-28 | Degré d'un PGCD de polynômes"(q) {
    // Algorithme d'Euclide modulo un grand nombre premier
    const p = 1000003, inv = (x) => { let y = 1, e = p - 2; while (e) { if (e & 1) y = (y * x) % p; x = (x * x) % p; e >>= 1; } return y; };
    let [A, B] = [...q.statement.matchAll(/X\^\{(\d+)\} ([+-]) 1/g)].map((m) => { const P = Array(+m[1] + 1).fill(0); P[+m[1]] = 1; P[0] = m[2] === '+' ? 1 : p - 1; return P; });
    while (B.length) { const c = inv(B[B.length - 1]); A = A.slice(); while (A.length >= B.length) { const f = (A[A.length - 1] * c) % p, k = A.length - B.length; B.forEach((x, i) => { A[i + k] = (A[i + k] + (p - f) * x) % p; }); while (A.length && !A[A.length - 1]) A.pop(); } [A, B] = [B, A]; }
    return A.length - 1;
  },
  "agreg-28 | Racines distinctes d'un produit"(q) { // arguments des racines, en fractions de tour irréductibles
    const E = new Set(); [...q.statement.matchAll(/X\^\{(\d+)\} ([+-]) 1/g)].forEach((m) => { const n = 2 * m[1]; for (let k = m[2] === '+' ? 1 : 0; k < n; k += 2) { const g = pgcd(k, n); E.add(`${k / g}/${n / g}`); } }); return E.size;
  },
  'agreg-28 | Solution qui explose en temps fini'(q) {
    const m = lire(q.statement, /y' = (\d?)y\^\{(\d)\}\$, \$y\(0\) = (.*?)\$/), c = +(m[1] || 1), k = +m[2], y0 = val(m[3]);
    return simpson((s) => (y0 / (c * y0 ** k)) * s ** (k - 2), 0, 1, 200); // durée : intégrale de dy / (c y^k) de y0 à l'infini, avec y = y0 / s
  },
  "agreg-28 | Compter les solutions d'un problème aux limites"(q) {
    const S = +lire(q.statement, /\]0 ; (\d+)\]/)[1], m = lire(q.statement, /\$y('?)\((\d?)\\pi\) = 0\$/), l = +(m[2] || 1); let v = 0;
    for (let j = 1; j * j <= 4 * l * l * S; j++) if (Math.abs((m[1] ? Math.cos : Math.sin)((j / (2 * l)) * l * Math.PI)) < 1e-9) v++; return v;
  },
  "agreg-28 | Temps d'attente d'une séquence"(q) {
    // Chaîne de Markov : l'état est le plus long début de la séquence déjà obtenu
    const p = val(lire(q.statement, /probabilité \$(.*?)\$/)[1]), w = lire(q.statement, /séquence ([PF](?:, [PF])+)/)[1].replace(/, /g, ''), n = w.length;
    if (n !== +lire(q.statement, /dans \$(\d)\$ lancers/)[1]) throw new Error('longueur');
    const suite = (i, c) => { const s = w.slice(0, i) + c; for (let k = Math.min(n, s.length); k; k--) if (s.endsWith(w.slice(0, k))) return k; return 0; };
    const A = range(n).map((i) => range(n).map((j) => (i === j ? 1 : 0))); range(n).forEach((i) => [['P', p], ['F', 1 - p]].forEach(([c, x]) => { const j = suite(i, c); if (j < n) A[i][j] -= x; }));
    return resoudre(A, Array(n).fill(1))[0];
  },
  'agreg-28 | Joueurs et tiroirs : stratégie des cycles'(q) {
    const n = +lire(q.statement, /^\$(\d+)\$ joueurs/)[1], k = +lire(q.statement, /au plus \$(\d+)\$/)[1], N = [1]; // permutations sans cycle plus long que k, selon le cycle du dernier élément
    for (let m = 1; m <= n; m++) { let s = 0; for (let j = 1; j <= Math.min(m, k); j++) { let a = 1; for (let i = 1; i < j; i++) a *= m - i; s += a * N[m - j]; } N.push(s); }
    let f = 1; for (let i = 2; i <= n; i++) f *= i; return /perde \?/.test(q.statement) ? 1 - N[n] / f : N[n] / f;
  },
  'agreg-28 | Triangle formé par trois céviennes'(q) {
    const [x, y, z] = ['BD', 'CE', 'AF'].map((v) => val(q.statement.split(`\\overrightarrow{${v}} = `)[1].split('\\overrightarrow')[0])), A = [1, 2], B = [6, 3], C = [2, 7], pt = (U, V, t) => [U[0] + t * (V[0] - U[0]), U[1] + t * (V[1] - U[1])];
    const D = [[A, pt(B, C, x)], [B, pt(C, A, y)], [C, pt(A, B, z)]], inter = ([P, Q1], [R1, S]) => { const [s] = resoudre([[Q1[0] - P[0], R1[0] - S[0]], [Q1[1] - P[1], R1[1] - S[1]]], [R1[0] - P[0], R1[1] - P[1]]); return pt(P, Q1, s); };
    const aire = (P, Q1, S) => Math.abs((Q1[0] - P[0]) * (S[1] - P[1]) - (S[0] - P[0]) * (Q1[1] - P[1])); return aire(inter(D[0], D[1]), inter(D[1], D[2]), inter(D[2], D[0])) / aire(A, B, C);
  },
  'agreg-28 | Meilleure approximation en moyenne quadratique'(q) {
    const T = [...lire(q.statement, /\\left\((.*)\\right\)\^2/)[1].matchAll(/([a-c]|\d*)(t(?:\^\{(\d)\})?|(?=\s|$))/g)].filter((m) => m[0]), deg = (m) => (m[2] ? +(m[3] || 1) : 0);
    const c = +(T[0][1] || 1), k = deg(T[0]), E = T.slice(1).filter((m) => /[a-c]/.test(m[1])).map(deg); // projection par les équations d'orthogonalité
    const X = resoudre(E.map((i) => E.map((j) => 1 / (i + j + 1))), E.map((i) => c / (i + k + 1))), g = (t) => c * t ** k - sum(E.map((e, i) => X[i] * t ** e)); return simpson((t) => g(t) ** 2, 0, 1, 400);
  }
};

/** Forme de (S) par rapport à (P) : on apparie les propositions par leurs mots communs, puis on regarde lesquelles sont niées */
function forme(s) {
  const [, A, B] = lire(s, /\(P\) l'énoncé : « Si (.*), alors (.*?)\. »/), S = lire(s, /\(S\) est l'énoncé : « (.*?)\.? »/)[1], ex = S.match(/^Il existe un cas où (.*) et où (.*)$/), im = S.match(/^Si (.*), alors (.*)$/), [, X, Y] = ex || im;
  const mots = (x) => new Set(x.replace(/diverge/g, 'converge').replace(/\bpair/g, 'impair').replace(/\\neq/g, '=').split(/[\s$']+/)), com = (x, y) => { const b = mots(y); return [...mots(x)].filter((w) => b.has(w)).length / Math.max(mots(x).size, b.size); };
  const droit = com(X, A) + com(Y, B) >= com(X, B) + com(Y, A), a = droit ? X : Y, b = droit ? Y : X, na = a !== A, nb = b !== B;
  if (ex) return { nom: droit && !na && nb ? 'neg' : 'autre', vrai: (U) => U.some(([u, v]) => (na ? !u : u) && (nb ? !v : v)) };
  const P = ([u, v]) => { const p = na ? !u : !!u, q = nb ? !v : !!v; return droit ? !p || q : !q || p; };
  return { nom: droit ? (na && nb ? 'inv' : 'autre') : na && nb ? 'con' : !na && !nb ? 'rec' : 'autre', vrai: (U) => U.every(P) };
}

/** Plus grand k tel que x^a·trig(1/x^b) soit de classe C^k : on dérive terme à terme, en gardant { exposant : coefficients de sin et de cos } */
function classe(s) {
  const m = lire(s, /f\(x\) = (\d*)(x(?:\^\{(\d+)\})?)?(?:\\,)?\\(sin|cos)\\left\(\\frac\{1\}\{x(?:\^\{(\d)\})?\}/), a = m[2] ? +(m[3] || 1) : 0, b = +(m[5] || 1);
  let F = new Map([[a, m[4] === 'sin' ? [1, 0] : [0, 1]]]), k = -1;
  const nulle = () => [...F].every(([e, [u, v]]) => e > 0 || (!u && !v)); // tous les termes tendent vers 0
  while (nulle()) {
    k++; const G = new Map(), plus = (e, u, v) => { const g = G.get(e) || [0, 0]; G.set(e, [g[0] + u, g[1] + v]); };
    F.forEach(([u, v], e) => { plus(e - 1, e * u, e * v); plus(e - b - 1, b * v, -b * u); }); F = G;
  }
  return { a, k };
}

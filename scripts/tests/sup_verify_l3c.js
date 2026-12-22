'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL3c.js, L3-HOL (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé ; les formules sont lues par un petit analyseur LaTeX à valeurs complexes,
 * puis tout est calculé par quadrature : intégrales de contour, résidus, coefficients de Laurent, intégrales réelles, indices sur la figure.
 */
const { grab, num, ordre, multi } = require('./sup_tools');

// ---------------------------------------------------------------- nombres complexes [re, im]
const add = (u, v) => [u[0] + v[0], u[1] + v[1]], sub = (u, v) => [u[0] - v[0], u[1] - v[1]], mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
const div = (u, v) => { const d = v[0] * v[0] + v[1] * v[1]; return [(u[0] * v[0] + u[1] * v[1]) / d, (u[1] * v[0] - u[0] * v[1]) / d]; };
const cexp = (u) => { const m = Math.exp(u[0]); return [m * Math.cos(u[1]), m * Math.sin(u[1])]; };
const I = [0, 1], ech = (u, k) => [u[0] * k, u[1] * k], abs = (u) => Math.hypot(u[0], u[1]);
const ccos = (u) => ech(add(cexp(mul(I, u)), cexp(ech(mul(I, u), -1))), 0.5), csin = (u) => div(sub(cexp(mul(I, u)), cexp(ech(mul(I, u), -1))), [0, 2]);
const cpow = (u, n) => { if (!Number.isInteger(n)) throw new Error('exposant ' + n); let p = [1, 0]; for (let k = 0; k < Math.abs(n); k++) p = mul(p, u); return n < 0 ? div([1, 0], p) : p; };

/** Expression LaTeX en fonction de { z, x, y, n, m, θ… } à valeurs complexes ; multiplication implicite comprise */
const lire = (tex) => {
  const s = tex.replace(/\\left|\\right|\\displaystyle|\\,|\\!/g, '').replace(/\{,\}/g, '.').replace(/\\[dt]frac/g, '\\frac').replace(/\\theta/g, ' t');
  const tok = s.match(/\\[a-z]+|\d+(?:\.\d+)?|[a-z]|[-+^(){}/]/g) || []; let i = 0;
  const veut = (c) => { if (tok[i++] !== c) throw new Error(`« ${c} » attendu : ${tex}`); };
  const groupe = () => { veut('{'); const f = somme(); veut('}'); return f; };
  const entre = () => { if (tok[i] === '{') return groupe(); if (tok[i] === '(') { i++; const f = somme(); veut(')'); return f; } return atome(); };
  const exposant = () => { if (tok[i] !== '^') return null; i++; if (tok[i] === '{') return groupe(); return atome(); };
  function atome() {
    const t = tok[i++];
    if (/^\d/.test(t)) return () => [+t, 0];
    if (t === '(') { const f = somme(); veut(')'); return f; }
    if (t === '\\frac') { const a = groupe(), b = groupe(); return (v) => div(a(v), b(v)); }
    if (t === '\\sqrt') { const a = groupe(); return (v) => [Math.sqrt(a(v)[0]), 0]; }
    if (t === '\\overline') { const a = groupe(); return (v) => { const w = a(v); return [w[0], -w[1]]; }; }
    if (t === '\\pi') return () => [Math.PI, 0];
    if (t === '\\sin' || t === '\\cos') { const a = entre(), f = t === '\\sin' ? csin : ccos; return (v) => f(a(v)); }
    if (t === 'e') { const a = exposant(); return (v) => cexp(a ? a(v) : [1, 0]); }
    if (t === 'i') return () => I;
    if (/^[a-z]$/.test(t)) return (v) => { if (!(t in v)) throw new Error(`variable ${t} : ${tex}`); return typeof v[t] === 'number' ? [v[t], 0] : v[t]; };
    throw new Error(`symbole ${t} : ${tex}`);
  }
  const facteur = () => { const a = atome(), e = exposant(); return e ? (v) => cpow(a(v), e(v)[0]) : a; };
  const terme = () => { let f = facteur(); while (i < tok.length && !/^(?:[-+)}]|\^)$/.test(tok[i])) { const op = tok[i] === '\\times' || tok[i] === '/' ? tok[i++] : '', g = facteur(), h = f; f = op === '/' ? (v) => div(h(v), g(v)) : (v) => mul(h(v), g(v)); } return f; };
  function somme() {
    let sg = 1; if (tok[i] === '-' || tok[i] === '+') sg = tok[i++] === '-' ? -1 : 1;
    const t0 = terme(); let f = sg < 0 ? (v) => ech(t0(v), -1) : t0;
    while (tok[i] === '+' || tok[i] === '-') { const k = tok[i++] === '-' ? -1 : 1, g = terme(), h = f; f = (v) => add(h(v), ech(g(v), k)); }
    return f;
  }
  const f = somme(); if (i !== tok.length) throw new Error(`reste « ${tok.slice(i).join('')} » : ${tex}`);
  return f;
};
const val = (tex) => lire(tex)({});

// ---------------------------------------------------------------- quadratures
/** (1/2iπ) ∫ f sur le cercle C(a, r), sens direct */
const cercle = (f, a, r, N = 720) => { let s = [0, 0]; for (let k = 0; k < N; k++) { const w = cexp([0, 2 * Math.PI * (k + 0.5) / N]), z = add(a, ech(w, r)); s = add(s, mul(f(z), ech(w, r))); } return ech(s, 1 / N); };
const enZ = (tex, plus = {}) => { const f = lire(tex); return (z) => f(Object.assign({ z }, plus)); };
const reel = (w) => { if (Math.abs(w[1]) > 1e-7 * Math.max(1, abs(w))) throw new Error('résultat non réel : ' + w); return w[0]; };
const frac = (x) => { for (let d = 1; d <= 30000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 2e-10 * Math.max(1, Math.abs(x))) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const couple = (l) => `(${l.map(frac).join(';')})`;

// ---------------------------------------------------------------- figures
/** Indices lus sur le tracé : somme des angles vus depuis chaque point (l'axe des ordonnées de l'écran est inversé) */
const indices = (q) => {
  const d = grab(q.statement, /<path d="M([^"]+)"/)[1].split(' L').map((p) => p.split(' ').map(Number));
  const pts = [...q.statement.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]), noms = [...q.statement.matchAll(/>([ABC])<\/text>/g)].map((m) => m[1]);
  if (pts.length !== noms.length || String(d[0]) !== String(d[d.length - 1])) throw new Error('figure illisible');
  const out = {};
  pts.forEach(([x, y], k) => {
    let t = 0;
    for (let i = 1; i < d.length; i++) { const u = [d[i - 1][0] - x, y - d[i - 1][1]], v = [d[i][0] - x, y - d[i][1]]; t += Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]); }
    out[noms[k]] = Math.round(t / (2 * Math.PI));
  });
  return out;
};

// ---------------------------------------------------------------- lecture de l'énoncé
const F = (q) => grab(q.statement, /\$f\(z\) = (.*?)\$/)[1];
const option = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement)); if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o)); if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
const ligneFausse = (q, table) => {
  const lignes = [...q.statement.matchAll(/\*\*Ligne (\d)\*\* : ([^\n]*)/g)].map((m) => [m[1], m[2]]), t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = lignes.filter(([, s]) => t[0][1].test(s)); if (hit.length !== 1) throw new Error(`ligne reconnue ${hit.length} fois`);
  return hit[0][0];
};
const surCercle = (q) => { const [, r, tex] = grab(q.statement, /\\int_\{C\(0, (\d+)\)\} (\\frac\{.*?)\\,dz = 2i\\pi k/); return frac(reel(cercle(enZ(tex), [0, 0], +r))); };
const residu = (q) => { const a = num(grab(q.statement, /\\operatorname\{Res\}\(f, (-?\d+)\)/)[1]); return frac(reel(cercle(enZ(F(q)), [a, 0], 0.5))); };
/** Coefficient de z^n du développement de Laurent, sur le cercle de rayon r */
const coefLaurent = (f, n, r) => cercle((z) => mul(f(z), cpow(z, -n - 1)), [0, 0], r);

module.exports = {
  // ------------------------------------------------------------ palier 1
  // f'(z0) par la formule de Cauchy pour la dérivée
  'L3-HOL | Nombre dérivé en un point complexe': (q) => { const f = enZ(F(q)), a = val(grab(q.statement, /Calculer \$f'\((.*?)\)\$/)[1]); return couple(cercle((z) => div(f(z), cpow(sub(z, a), 2)), a, 1)); },
  'L3-HOL | Logarithme principal : module et argument': (q) => {
    const z = val(grab(q.statement, /Soit \$z = (.*?)\$/)[1]), r2 = Math.round(z[0] ** 2 + z[1] ** 2), r = Math.sqrt(r2), t = frac(Math.atan2(z[1], z[0]) / Math.PI).match(/^(-?)(\d+)\/(\d+)$/);
    const rho = Number.isInteger(r) ? String(r) : `${Math.round(r / Math.SQRT2) === 1 ? '' : Math.round(r / Math.SQRT2)}√2`;
    return `(${rho};${t[1]}${t[2] === '1' ? '' : t[2]}π/${t[3]})`;
  },
  // Quadrature le long d'une ligne brisée qui fait un détour : le résultat ne doit pas en dépendre
  'L3-HOL | Intégrale entre deux points avec une primitive': (q) => {
    const [, u, v, tex] = grab(q.statement, /qui va de \$(.*?)\$ à \$(.*?)\$\. \*\*Calculer \$\\displaystyle\\int_\\gamma \((.*?)\)\\,dz\$/), f = enZ(tex), a = val(u), b = val(v);
    const seg = (p, w) => { const d = sub(w, p), n = 200; let s = [0, 0]; for (let k = 0; k <= n; k++) s = add(s, ech(f(add(p, ech(d, k / n))), k === 0 || k === n ? 1 : k % 2 ? 4 : 2)); return mul(ech(s, 1 / (3 * n)), d); };
    const c = [2.3, -1.7]; return couple(add(seg(a, c), seg(c, b)));
  },
  'L3-HOL | Intégrale d\'une somme de puissances sur un cercle': (q) => { const [, a, r, sens] = grab(q.statement, /centre \$(-?\d+)\$ et de rayon \$(\d+)\$, parcouru une fois dans le sens \*\*(direct|indirect)/); return Math.round(reel(cercle(enZ(F(q)), [+a, 0], +r))) * (sens === 'direct' ? 1 : -1); },
  'L3-HOL | Résidu en un pôle simple': residu,
  'L3-HOL | Lire deux indices sur une figure': (q) => { const d = indices(q); return `(${d.A};${d.B})`; },
  // Conditions de Cauchy-Riemann par différences finies en plusieurs points
  'L3-HOL | Reconnaître une fonction holomorphe': (q) => multi(q, (t) => {
    const f = lire(grab(t, /^\$f\(z\) = (.*)\$$/)[1]), g = (x, y) => f({ x, y, z: [x, y] }), h = 1e-4;
    return [[0.3, 0.7], [-1.1, 0.4], [0.9, -1.3]].every(([x, y]) => abs(add(sub(g(x + h, y), g(x - h, y)), mul(I, sub(g(x, y + h), g(x, y - h))))) / (2 * h) < 1e-4);
  }),
  'L3-HOL | Ordonner une preuve : la conjugaison n\'est dérivable en aucun point': (q) => ordre(q, [/On écrit le quotient/, /se simplifie en/, /d'abord \$h\$ réel/, /ensuite \$h = it\$/]),
  'L3-HOL | Ordonner une preuve : une fonction holomorphe à valeurs réelles est constante': (q) => ordre(q, [/sa partie imaginaire \$Q\$ est nulle/, /dérivées partielles de \$Q\$/, /On reporte/, /f'\(z\) = 0/, /est connexe/]),

  // ------------------------------------------------------------ palier 2
  // f(z) = (α + iβ)z² : on lit α (coefficient de x² dans P) et -β (coefficient de y² dans Q)
  'L3-HOL | Compléter les conditions de Cauchy-Riemann': (q) => {
    const k = (s) => (s === '' || s === '+' ? 1 : s === '-' ? -1 : num(s)), al = k(grab(q.statement, /P\(x, y\) &= (-?\d*)x\^2/)[1]), be = -k(grab(q.statement, /dxy ([+-] ?\d*)y\^2/)[1].replace(/[+ ]/g, ''));
    const c = [al, be], g = (x, y) => mul(c, cpow([x, y], 2)), P = (x, y) => g(x, y)[0], Q = (x, y) => g(x, y)[1];
    return couple([P(1, 1) - P(1, 0) - P(0, 1), P(0, 1), Q(1, 0), Q(1, 1) - Q(1, 0) - Q(0, 1)]);
  },
  'L3-HOL | Formule de Cauchy : un point dedans, un point dehors': surCercle,
  'L3-HOL | Formule de Cauchy pour les dérivées': surCercle,
  'L3-HOL | Résidu en un pôle double': residu,
  // Balayage du disque entier, bord compris
  'L3-HOL | Maximum du module sur un disque fermé': (q) => { const f = enZ(F(q)), R = +grab(q.statement, /\\overline\{D\}\(0, (\d+)\)/)[1]; let m = 0; for (let j = 0; j <= 20; j++) for (let k = 0; k < 360; k++) m = Math.max(m, abs(f(ech(cexp([0, Math.PI * k / 180]), R * j / 20)))); return Math.round(m * 1e7) / 1e7; },
  'L3-HOL | Résidu en une singularité essentielle': (q) => frac(reel(cercle(enZ(F(q)), [0, 0], 1.5))),
  'L3-HOL | Théorème des résidus sur une figure': (q) => { const d = indices(q); return ['A', 'B', 'C'].reduce((s, p) => s + d[p] * +grab(q.statement, new RegExp(`Res\\}\\(f, ${p}\\) = (-?\\d+)`))[1], 0); },
  // Partie principale calculée par quadrature
  'L3-HOL | Nature d\'une singularité en 0': (q) => multi(q, (t) => {
    const [, tex] = grab(t, / de \$(.*)\$\.$/), f = enZ(tex), non = [...Array(12)].map((_, k) => abs(coefLaurent(f, -k - 1, 1)) > 1e-10), dernier = non.lastIndexOf(true) + 1;
    if (/effaçable/.test(t)) return dernier === 0;
    if (/essentielle/.test(t)) return dernier > 7;
    return dernier <= 7 && dernier === +grab(t, /pôle d'ordre \$(\d)\$/)[1];
  }),
  'L3-HOL | Ordonner une preuve : les inégalités de Cauchy': (q) => ordre(q, [/La formule de Cauchy pour les dérivées/, /sous cette intégrale/, /longueur du cercle/, /Il reste à diviser/]),
  'L3-HOL | Ordonner une preuve : une singularité où la fonction est bornée est effaçable': (q) => ordre(q, [/On pose \$h\(z\)/, /est dérivable en \$a\$/, /commence au degré/, /On divise ce développement/, /Le membre de droite/]),

  // ------------------------------------------------------------ palier 3
  // x = tan u
  'L3-HOL | Intégrale d\'une fraction rationnelle sur ℝ': (q) => { const f = lire(grab(q.statement, /\\infty\} (\\dfrac.*?)\\,dx/)[1]), N = 4000; let s = 0; for (let k = 0; k < N; k++) { const u = Math.PI * ((k + 0.5) / N - 0.5), x = Math.tan(u); s += reel(f({ x })) * (1 + x * x); } return frac(s / N); },
  'L3-HOL | Intégrale d\'une fonction de cosinus ou de sinus': (q) => { const f = lire(grab(q.statement, /\\int_0\^\{2\\pi\} (\\frac.*?)\\,d\\theta/)[1]), N = 2000; let s = 0; for (let k = 0; k < N; k++) s += reel(f({ t: 2 * Math.PI * k / N })); return frac(2 * s / N); },
  // Une singularité compte seulement si |f| explose à son voisinage
  'L3-HOL | Rayon de convergence sans calculer la série': (q) => {
    const f = enZ(F(q)), a = +grab(q.statement, /au voisinage de \$(-?\d+)\$/)[1], cand = [];
    for (let k = -9; k <= 9; k++) cand.push([k, 0], [0, k]);
    const vraies = cand.filter((p) => abs(f(add(p, [1e-7, 2e-7]))) > 1e3);
    if (vraies.length < 2) throw new Error('singularités non trouvées');
    return Math.min(...vraies.map((p) => (p[0] - a) ** 2 + p[1] ** 2));
  },
  'L3-HOL | Intégrale sur un cercle avec trois pôles': surCercle,
  // n = 1/z avec z = i
  'L3-HOL | Identifier une fonction par ses valeurs en 1/n': (q) => couple(lire(grab(q.statement, /\\right\) = (\\dfrac.*?)\$ pour tout/)[1])({ n: [0, -1] })),
  'L3-HOL | Quel théorème permet de conclure ?': (q) => option(q, [
    [/est entière et \$\|f\(z\)\| \\le 10\$/, /Liouville/], [/est connu pour \$z\$ réel/, /prolongement analytique/], [/\|f\| \\le 3\$ sur le cercle/, /principe du maximum/], [/holomorphe et bornée sur \$D\(0, 1\)\$ privé/, /Riemann/],
    [/demi-cercle supérieur/, /Jordan/], [/par une intégrale/, /formule de Cauchy/], [/\\sin z\}\{z - 4\}/, /Cauchy sur un ouvert étoilé/], [/singularité essentielle en \$0\$/, /Casorati/]
  ]),
  'L3-HOL | Trouver l\'erreur : analyse complexe': (q) => ligneFausse(q, [
    [/Log\}\\left\(\(-1 \+ i\)\^2\\right\)\$\.\n/, /est le double du logarithme/], [/\\frac\{\\cos x\}\{x\^2 \+ 1\}/, /\|\\cos z\| \\le 1/], [/est constante\.\n/, /bornée sur \$\\mathbb\{C\}\$/], [/\(z - 1\)\^2\}\\,dz\$\.\n/, /est \$g\(1\)/],
    [/étudie \$\\displaystyle\\int_\{C\(0, 1\)\} \\frac\{dz\}\{z\}/, /D'après le théorème de Cauchy/], [/\*\*inférieur\*\*/, /donc \$\|e\^\{iz\}\| \\le 1/], [/\\sin\\dfrac\{\\pi\}\{z\}/, /zéros isolés/], [/cherche le résidu en \$0\$/, /Res\}\(f, 0\) = 0/],
    [/\{2 \+ \\cos\\theta\}/, /sont tous les deux/], [/calcule \$\\operatorname\{Log\}\(-1 - i\)\$/, /^Donc \$\\operatorname\{Log\}\(-1 - i\)/], [/\$f\(z\) = \|z\|\^2\$/, /petit disque/], [/calcule \$\\displaystyle\\int_\{C\(0, 2\)\} \\frac\{e\^z\}/, /est holomorphe sur le disque \$D\(0, 3\)/]
  ]),
  'L3-HOL | Fonctions holomorphes : juger des affirmations': (q) => multi(q, [
    [/alors \$f'\$ est holomorphe/, true], [/si \$\|f\|\$ est constante/, true], [/a une primitive holomorphe/, true], [/\\overline\{f\(\\overline\{z\}\)\}/, true], [/partie imaginaire est bornée/, true], [/x \\in \[0 ; 1\]/, true],
    [/son intégrale sur \$C\(0, 1\)\$/, false], [/bornée sur \$\\mathbb\{R\}\$/, false], [/existent en \$z_0\$/, false], [/si \$f' = 0\$/, false], [/Log\}\(zz'\)/, false], [/en tous les points \$\\frac\{1\}\{n\}\$/, false]
  ]),
  'L3-HOL | Ordonner une preuve : le théorème de Liouville': (q) => ordre(q, [/est holomorphe sur \$\\mathbb\{C\}\$/, /inégalités de Cauchy/, /vraie pour tout \$r > 0\$/, /que le terme \$a_0\$/]),
  'L3-HOL | Ordonner une preuve : le théorème de d\'Alembert-Gauss': (q) => ordre(q, [/On suppose que \$P\$/, /à l'infini/, /Il reste le disque/, /Liouville/, /contredit/]),
  'L3-HOL | Ordonner une preuve : la formule de Cauchy': (q) => ordre(q, [/On pose \$g\(w\)/, /privé de \$z\$, et continue/, /Le théorème de Cauchy s'applique/, /On remplace \$g\$/, /La dernière intégrale/]),

  // ------------------------------------------------------------ palier 4
  // Troncature régulière de l'intégrale : l'erreur est négligeable grâce aux oscillations
  'L3-HOL | Intégrale avec cos(λx) ou sin(λx)': (q) => {
    const tex = grab(q.statement, /\\infty\} (\\frac.*?)\\,dx/)[1], f = lire(tex), l = +(grab(tex, /\\(?:cos|sin)\((\d*)x\)/)[1] || 1), a = Math.sqrt(+grab(tex, /x\^2 \+ (\d+)/)[1]), L = 600, h = 0.06;
    const w = (s) => { if (s <= 0) return 1; if (s >= 1) return 0; const u = Math.exp(-1 / s), v = Math.exp(-1 / (1 - s)); return v / (u + v); };
    let s = 0; for (let x = h / 2; x < L; x += h) s += reel(f({ x })) * w((x - L / 8) / (7 * L / 8));
    const V = 2 * h * s, m = l * a, k = V * Math.exp(m) / Math.PI;
    for (let d = 1; d <= 130; d++) { const n = Math.round(k * d); if (Math.abs(V - n / d * Math.PI * Math.exp(-m)) < 1e-10 && Math.abs(n / d - k) < 0.2 / d / d) return `(${d === 1 ? n : `${n}/${d}`};${m})`; }
    throw new Error(`k = ${k}, m = ${m}`);
  },
  // Le résidu est une fonction affine de m
  'L3-HOL | Un paramètre pour annuler toutes les intégrales': (q) => { const tex = F(q), a = +grab(q.statement, /ne passe pas par \$(-?\d+)\$/)[1], R = (m) => cercle(enZ(tex, { m }), [a, 0], 1), r0 = R(0), r1 = R(1); return frac(reel(div(r0, sub(r0, r1)))); },
  // x = e^u ; puis on reconnaît la forme N√rπ/D
  'L3-HOL | Choisir un secteur angulaire': (q) => {
    const f = lire(grab(q.statement, /\\infty\} (\\frac.*?)\\,dx/)[1]), h = 0.02; let s = 0; for (let u = -25; u <= 25; u += h) { const x = Math.exp(u); s += reel(f({ x })) * x; }
    const v = s * h / Math.PI;
    for (const r of [1, 2, 3]) for (let d = 1; d <= 40; d++) { const n = Math.round(v / Math.sqrt(r) * d); if (n && n < 10 && Math.abs(n * Math.sqrt(r) / d - v) < 1e-9) return `${n === 1 ? '' : n}${r === 1 ? '' : '√' + r}π${d === 1 ? '' : '/' + d}`; }
    throw new Error('valeur non reconnue : ' + v);
  },
  'L3-HOL | Une fonction entière à croissance contrôlée': (q) => { const n = +(grab(q.statement, /\\,\|z\|(?:\^(\d))?\$/)[1] || 1), [, u, w, v] = grab(q.statement, /et \$f\((.*?)\) = (.*?)\$\. \*\*Calculer \$f\((.*?)\)\$/); return couple(mul(val(w), cpow(div(val(v), val(u)), n))); },
  'L3-HOL | Coefficient de Laurent dans une couronne': (q) => { const [, a, b] = grab(q.statement, /couronne \$(\d+) < \|z\| < (\d+)\$/), n = +grab(q.statement, /Calculer \$a_\{?(-?\d+)\}?\$/)[1]; return frac(reel(coefLaurent(enZ(F(q)), n, (+a + +b) / 2))); },
  'L3-HOL | Singularités et résidus : juger des affirmations': (q) => multi(q, [
    [/pôle d'ordre \$m \+ 1\$/, true], [/Le résidu de \$f'\$/, true], [/est paire et holomorphe/, true], [/\\frac\{f'\}\{f\}/, true], [/a une limite finie/, true], [/= g\(a\)\\operatorname/, true],
    [/\\times \\operatorname\{Res\}\(g, a\)/, false], [/^Si \$\\operatorname\{Res\}\(f, a\) = 0\$/, false], [/en un pôle double est toujours nul/, false], [/alors \$f \+ g\$/, false], [/n'est défini que si/, false], [/\\frac\{1\}\{\\operatorname/, false]
  ]),
  'L3-HOL | Ordonner une preuve : le théorème des résidus': (q) => ordre(q, [/^Soit \$p\(z\)/, /On retire cette partie/, /est étoilé/, /On intègre maintenant/, /Ce dernier terme/]),
  'L3-HOL | Ordonner une preuve : le lemme de Jordan': (q) => ordre(q, [/On paramètre/, /L'intégrale à étudier/, /Par symétrie/, /Sur ce demi-intervalle/, /se simplifie/]),
  'L3-HOL | Ordonner une preuve : une primitive sur un ouvert étoilé': (q) => ordre(q, [/On peut donc poser/, /Pour étudier la dérivée/, /bord de ce triangle/, /On divise cette égalité/, /Ce maximum/])
};

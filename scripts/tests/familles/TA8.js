'use strict';
/** TA8 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (évaluation des formules, pentes de sécantes, balayage). */

const N = (s) => +String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/,/g, '.').replace(/−/g, '-').replace(/[\s$]|\\,/g, '');
/** Formule LaTeX d'une variable -> fonction : + - \times / puissances, \sqrt, \ln, \dfrac, e^ */
const lire = (tex, v = 'x') => {
  let t = tex.replace(/\{,\}/g, '.').replace(/\\left|\\right|\\big|\\,|\s|\$/g, '').replace(/(\d)\\?,(?=\d{3})/g, '$1'), i = 0;
  const voir = (m) => t.startsWith(m, i), prend = (m) => voir(m) && ((i += m.length), true), faut = (m) => { if (!prend(m)) throw new Error(`« ${m} » attendu : ${t.slice(i)}`); };
  const groupe = () => { if (prend('{')) { const f = somme(); faut('}'); return f; } const c = t[i++]; if (/\d/.test(c)) return () => +c; if (c === v) return (x) => x; throw new Error('groupe : ' + t.slice(i - 1)); };
  const atome = () => {
    let m;
    if (prend('(')) { const f = somme(); faut(')'); return f; }
    if (prend('\\sqrt')) { const f = groupe(); return (x) => Math.sqrt(f(x)); }
    if (prend('\\dfrac') || prend('\\frac')) { const a = groupe(), b = groupe(); return (x) => a(x) / b(x); }
    if (prend('\\ln')) { const f = voir('(') ? atome() : groupe(); return (x) => Math.log(f(x)); }
    if (prend('e')) return () => Math.E;
    if (prend(v)) return (x) => x;
    if ((m = t.slice(i).match(/^\d+(?:\.\d+)?/))) { i += m[0].length; return () => +m[0]; }
    throw new Error('atome : ' + t.slice(i));
  };
  const puiss = () => { const f = atome(); if (!prend('^')) return f; const g = groupe(); return (x) => f(x) ** g(x); };
  const produit = () => { let f = puiss(); while (i < t.length && !/^[+\-)}]/.test(t.slice(i))) { prend('\\times'); const a = f, b = puiss(); f = (x) => a(x) * b(x); } return f; };
  const somme = () => { let s = prend('-') ? -1 : (prend('+'), 1); const p0 = produit(), s0 = s; let f = (x) => s0 * p0(x); while (voir('+') || voir('-')) { s = t[i++] === '-' ? -1 : 1; const a = f, b = produit(), k = s; f = (x) => a(x) + k * b(x); } return f; };
  const f = somme(); if (i < t.length) throw new Error('reste : ' + t.slice(i)); return f;
};
const pente = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const pres = (a, b, e = 1e-6) => Math.abs(a - b) < e * (1 + Math.abs(b));
const entier = (x) => { if (!pres(x, Math.round(x), 1e-4)) throw new Error('pas entier : ' + x); return Math.round(x); };
const def = (q, o, n = 'f(x)') => o.grab(q.statement, new RegExp(`\\$${n.replace(/[()]/g, '\\$&')} = ([^$]*)\\$`))[1];
/** Dichotomie sur un changement de signe */
const zero = (f, a, b) => { let s = f(a) > 0; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (f(m) > 0 === s) a = m; else b = m; } return (a + b) / 2; };
const fraction = (x) => { for (let d = 1; d < 40; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-6 * d) return d === 1 ? String(Math.round(x)) : `${Math.round(x * d)}/${d}`; throw new Error('fraction : ' + x); };

module.exports = {
  'Deux fonctions à la suite': (q, o) => {
    const F = { u: lire(def(q, o, 'u(x)')), g: lire(def(q, o, 'g(x)')) }, [, b, a, x] = o.grab(q.statement, /\(([ug]) \\circ ([ug])\)\((-?\d+)\)/);
    return F[b](F[a](+x));
  },
  // on compose les deux fonctions de chaque choix et on compare en plusieurs nombres
  'Trouver la fonction intérieure': (q, o) => {
    const f = lire(def(q, o)), X = [1.3, 2.7, 4.1, 5.9].concat([3.3]);
    return q.options.map((t) => { const [, u, g] = t.match(/u\(x\) = ([^$]*)\$ et \$g\(x\) = ([^$]*)\$/), U = lire(u), H = lire(g), l = X.map((x) => [f(x), H(U(x))]).filter(([a]) => Number.isFinite(a)); return l.length > 1 && l.every(([a, b]) => Math.abs(a - b) < 1e-9 * Math.abs(a)); });
  },
  // polynôme de degré 2 au plus : retrouvé par trois valeurs de la différence seconde exacte
  'Dériver deux fois un polynôme': (q, o) => {
    const f = lire(def(q, o)), h = 0.5, s = (x) => (-f(x + 2 * h) + 16 * f(x + h) - 30 * f(x) + 16 * f(x - h) - f(x - 2 * h)) / (12 * h * h), [a, b, c] = [s(-1), s(0), s(1)].map((x) => entier(x)), k = (a + c - 2 * b) / 2, l = (c - a) / 2;
    return [[k, 'x^2'], [l, 'x'], [b, '']].filter(([n]) => n).map(([n, m]) => (n < 0 ? '-' : '+') + (Math.abs(n) === 1 && m ? '' : Math.abs(n)) + m).join('').replace(/^\+/, '');
  },
  // dernière opération : on lit la structure de l'expression
  'Choisir la formule de dérivation': (q, o) => {
    const t = def(q, o).replace(/\\,/g, ''); let k;
    const seul = (re) => { const m = t.match(re); if (!m) return false; let p = 0; for (let i = m[0].length - 1; i < t.length; i++) { if (/[({]/.test(t[i])) p++; if (/[)}]/.test(t[i]) && --p === 0) return t.slice(i + 1); } return false; };
    if (seul(/^e\^\{/) === '') k = /e\^u/; else if (seul(/^\\sqrt\{/) === '') k = /^\$\(\\sqrt/; else if (seul(/^\\ln\(/) === '') k = /^\$\(\\ln/; else if (/^\\dfrac\{1\}/.test(t)) k = /^\$\\left/; else if (/^\^\d$/.test(seul(/^\(/) || '')) k = /^\$\(u\^n/; else k = /^\$\(uv/;
    return q.options.map((c) => k.test(c) && (k.source !== 'e\\^u' || /^\$\(e/.test(c)));
  },
  'Ensemble de définition d\'une composée': (q, o) => {
    const f = lire(def(q, o)), ok = (x) => Number.isFinite(f(x)), l = []; for (let x = -40; x <= 40; x++) if (ok(x)) l.push(x);
    const droite = l.includes(40), b = droite ? l[0] : l[l.length - 1], ferme = !ok(b + (droite ? -0.5 : 0.5));
    return droite ? `${ferme ? '[' : ']'}${ferme ? b : b - 1};+∞[` : `]-∞;${ferme ? b : b + 1}${ferme ? ']' : '['}`;
  },
  'Vitesse et accélération d\'une rame de métro': (q, o) => {
    const f = lire(o.grab(q.statement, /d\(t\) = ([^$]*)\$/)[1], 't'), T = +o.grab(q.statement, /en \$(\d+)\$ secondes/)[1], h = 0.01, v = (t) => (f(t + h) - f(t - h)) / (2 * h), R = (z) => String(Math.round(z * 1000) / 1000).replace('.', ',');
    const m = q.statement.match(/l'instant \$t = (\d+)\$/); if (m) return R((v(+m[1] + 1) - v(+m[1] - 1)) / 2);
    let b = 0; for (let t = 0; t <= T; t += 0.5) if (v(t) > v(b)) b = t;
    return /À quel instant/.test(q.statement) ? R(b) : R(v(b));
  },
  // fonctions affines ayant les valeurs et les pentes lues : pente de la composée
  'Dériver une composée avec un tableau de valeurs': (q, o) => {
    const L = (n) => q.statement.split('\n').find((l) => l.includes(`$${n}(x)$`)).split('|').slice(2, 6).map(N), a = +o.grab(q.statement, /h'\((\d)\)/)[1];
    const [u, u1, g, g1] = ['u', 'u\'', 'g', 'g\''].map(L), y = u[a - 1], U = (x) => y + u1[a - 1] * (x - a), H = (x) => g[y - 1] + g1[y - 1] * (x - y);
    return entier((H(U(a + 1)) - H(U(a - 1))) / 2);
  },
  // u remplacée par une fonction affine par morceaux conforme au tableau
  'Variations de composées à partir d\'un tableau': (q, o) => {
    const lig = q.statement.split('\n').filter((l) => /^\|/.test(l) && !/---/.test(l)), num = (l) => (l.match(/-?\d+/g) || []).map(Number), [A, m, B] = num(lig[0]), [a, b, c] = num(lig[1]);
    const u = (x) => (x <= m ? a + ((b - a) * (x - A)) / (m - A) : b + ((c - b) * (x - m)) / (B - m));
    return o.multi(q, (t) => {
      const F = /\\ln\(u\)/.test(t) ? Math.log : /\\dfrac\{1\}\{u\}/.test(t) ? (y) => 1 / y : /e\^\{-u\}/.test(t) ? (y) => Math.exp(-y) : /e\^\{u\}/.test(t) ? Math.exp : /\\sqrt\{u\}/.test(t) ? Math.sqrt : null; if (!F) throw new Error(t);
      const s = t.match(/(dé)?croissante sur \$\[(-?\d+) ; (-?\d+)\]/);
      if (s) { let ok = true; for (let i = 0; i < 20; i++) { const p = +s[2] + (i * (s[3] - s[2])) / 20, r = p + (s[3] - s[2]) / 20, d = F(u(r)) - F(u(p)); if (s[1] ? d >= 0 : d <= 0) ok = false; } return ok; }
      const e = t.match(/pour (minimum|maximum) \$(.*?)\$/), v = [A, m, B].map((x) => F(u(x)));
      return Math.abs((e[1] === 'minimum' ? Math.min : Math.max)(...v) - lire(e[2])(0)) < 1e-9;
    });
  },
  // balayage des couples (a ; b) : minimum à la bonne place et à la bonne hauteur
  'Retrouver une fonction d\'après son minimum': (q, o) => {
    const [, p, s] = o.grab(q.statement, /S\((-?\d+) ; (\d+)\)/).map(Number), r = [];
    for (let a = -20; a <= 20; a++) for (let b = 0; b <= 60; b++) { const f = (x) => x * x + a * x + b; if (f(p) === s * s && f(p - 0.01) > f(p) && f(p + 0.01) > f(p)) r.push(`(${a};${b})`); }
    if (r.length !== 1) throw new Error('couples : ' + r.length); return r[0];
  },
  'Ce que calcule un programme Python': (q, o) => {
    const e = o.grab(q.statement, /return (.*)/)[1].replace(/sqrt\((.*)\)$/, '\\sqrt{$1}').replace(/\*\*(\d)/g, '^$1').replace(/\*/g, ''), f = lire(e), a = +o.grab(q.statement, /\na = (-?\d+)/)[1], h = +o.grab(q.statement, /\nh = ([\d.]+)/)[1];
    return entier((f(a + h) - f(a - h)) / (2 * h));
  },

  'La pente la plus forte': (q, o) => { const f = lire(def(q, o)), l = +o.grab(q.statement, /de \$0\$ à \$(\d+)\$/)[1]; let m = 0; for (let i = 0; i <= 2000; i++) m = Math.min(m, pente(f, (i * l) / 2000)); return String(Math.round(-m * 1e5) / 1e3).replace('.', ','); },
  'Le trajet le moins cher': (q, o) => { const f = lire(def(q, o, 'C(x)').replace(/\\,/g, '')), l = N(o.grab(q.statement, /OA = ([^$]*)\$/)[1]); return entier(zero((x) => pente(f, x, 1e-3), 0, l)); },
  // zéro de f(t) - t f'(t), cherché par balayage
  'Une tangente qui passe par l\'origine': (q, o) => {
    const f = lire(def(q, o)), g = (t) => f(t) - t * pente(f, t, 1e-6), r = [];
    for (let i = -20000; i < 20000; i += 1) { const a = i / 1000 + 0.0004, b = a + 0.001, u = g(a), v = g(b); if (Number.isFinite(u) && Number.isFinite(v) && Math.abs(u) < 1e3 && Math.abs(v) < 1e3 && u * v < 0) r.push(zero(g, a, b)); }
    if (r.length !== 1) throw new Error('points : ' + r); return fraction(Math.round(r[0] * 1e5) / 1e5 === Math.round(r[0]) ? Math.round(r[0]) : [...Array(20).keys()].map((d) => Math.round(r[0] * (d + 1)) / (d + 1)).find((z) => Math.abs(z - r[0]) < 1e-5));
  },
  // on dérive n fois m(x - r)e^{kx} en suivant deux coefficients
  'Dériver encore et encore': (q, o) => {
    const [, c, k0] = o.grab(q.statement, /f\(x\) = \(x ([+-] \d+)\)e\^\{?(-?\d*)x/), k = k0 === '' ? 1 : k0 === '-' ? -1 : +k0, n = +o.grab(q.statement, /Après \$(\d+)\$ dérivations/)[1]; let a = 1n, b = BigInt(c.replace(' ', ''));
    for (let i = 0; i < n; i++) { b = b * BigInt(k) + a; a *= BigInt(k); }
    if (b % a !== 0n) throw new Error('pas entier'); return String(-b / a);
  }
};

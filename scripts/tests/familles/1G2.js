'use strict';
/** 1G2 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const RAD = Math.PI / 180;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const val = (s, n) => { const m = s.match(new RegExp(`${n} = (\\d+)`)); if (!m) throw new Error(`donnée ${n} non lue`); return +m[1]; };
const norme = (s, n) => +s.match(new RegExp(`\\\\\\|\\\\vec\\{${n}\\}\\\\\\| = (\\d+)`))[1];
const fleches = (s) => [...s.matchAll(/\\overrightarrow\{(\w)(\w)\}/g)].map((m) => [m[1], m[2]]);
const moins = (P, Q) => [Q[0] - P[0], Q[1] - P[1]], ps = (u, v) => u[0] * v[0] + u[1] * v[1];
const angle = (u, v) => { const a = Math.abs(Math.atan2(u[1], u[0]) - Math.atan2(v[1], v[0])) / RAD; return a > 180 ? 360 - a : a; };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
/** Écriture décimale exacte d'un nombre qui en a une courte */
const dec = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
/** Racine d'une fonction par dichotomie */
const zero = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return (a + b) / 2; };

/** Valeur d'un petit calcul écrit en LaTeX : + - \times, puissance, \frac{1}{2}, cosinus et sinus en degrés */
const calcul = (t) => {
  const s = t.replace(/\$/g, '').replace(/\\frac\{1\}\{2\}/g, '0.5*').replace(/\\times/g, '*').replace(/\\(cos|sin)\((\d+)\^\\circ\)/g, (_, f, d) => `${f[0]}${d}`).replace(/\s/g, '');
  let i = 0;
  const atome = () => {
    if (s[i] === '(') { i++; const v = somme(); i++; return puis(v); }
    if (s[i] === '-') { i++; return -atome(); }
    const m = s.slice(i).match(/^([cs]?)(\d+(?:\.\d+)?)/); if (!m) throw new Error(`calcul non lu : ${t}`);
    i += m[0].length; return puis(m[1] === 'c' ? Math.cos(m[2] * RAD) : m[1] === 's' ? Math.sin(m[2] * RAD) : +m[2]);
  };
  const puis = (v) => { if (s[i] === '^') { i += 2; return v * v; } return v; };
  const produit = () => { let v = atome(); while (s[i] === '*') { i++; v *= atome(); } return v; };
  const somme = () => { let v = produit(); while (s[i] === '+' || s[i] === '-') { const p = s[i++] === '+' ? 1 : -1; v += p * produit(); } return v; };
  return somme();
};

/** Nature d'une écriture : 'n' nombre, 'v' vecteur, null si elle n'a pas de sens */
const nature = (t) => {
  let s = t.replace(/\$/g, '').replace(/\\vec\{\w\}/g, 'v').replace(/\\\|/g, '|').replace(/\\cdot/g, '.').replace(/\\times/g, '*').replace(/\\,/g, '').replace(/\d+/g, 'n').replace(/\^n/g, '^').replace(/\s/g, '');
  for (let k = 0; k < 30; k++) {
    const u = s.replace(/\|v\|/, 'n').replace(/n\^/, 'n').replace(/\((\w)\)/, '$1').replace(/v\.v/, 'n').replace(/n\*n/, 'n').replace(/nv/, 'v').replace(/nn/, 'n');
    if (u !== s) { s = u; continue; }
    const w = s.replace(/(^|[^.*\w])([nv])[+-]\2(?![.*\w^])/, '$1$2'); if (w === s) break; s = w;
  }
  return s.length === 1 ? s : null;
};

const POINTS = (a, b, e, f) => ({ A: [0, 0], E: e, F: f, B: [a, 0], D: [0, b] });

module.exports = {
  // le triangle est reconstruit, puis la formule des trois longueurs
  'Produit scalaire et projeté sur une figure cotée': (q) => {
    const d = label(q), [, S, R] = [...fleches(texte(q))[0]].reduce((l, x) => [...l, x], ['']), AB = val(d, 'AB'), h = val(d, `${S}H`), c = val(d, `${S}C`), x = / est entre H et /.test(d) ? -h : h;
    if (R === S) throw new Error('flèche non lue');
    const BC2 = (AB - x) ** 2 + (c * c - h * h); return (AB * AB + c * c - BC2) / 2;
  },
  'Signe d\'un produit scalaire sur une figure': (q, o) => {
    const V = {}; for (const m of label(q).matchAll(/([uabcd]) : ([^;.]*)/g)) { const g = (re) => +(m[2].match(re) || [0, 0])[1]; V[m[1]] = [g(/(\d+) vers la droite/) - g(/(\d+) vers la gauche/), g(/(\d+) vers le haut/) - g(/(\d+) vers le bas/)]; }
    return o.multi(q, (t) => { const m = t.match(/\\cdot \\vec\{(\w)\} ([<=>]) 0/), a = angle(V.u, V[m[1]]), s = Math.abs(a - 90) < 1e-6 ? '=' : a < 90 ? '>' : '<'; return s === m[2]; });
  },
  'Nombre, vecteur ou écriture impossible': (q, o) => o.multi(q, (t) => nature(t) === 'n'),
  'Angle entre deux vecteurs portés par un triangle': (q) => {
    const d = label(q), [a, b] = ['A', 'B'].map((k) => +d.match(new RegExp(`angle ${k} : (\\d+)`))[1] * RAD), P = { A: [0, 0], B: [1, 0] }, t = Math.tan(b) / (Math.tan(a) + Math.tan(b)); P.C = [t, t * Math.tan(a)];
    const [u, v] = fleches(texte(q)).map(([x, y]) => moins(P[x], P[y])); return Math.round(angle(u, v));
  },
  'Retrouver un angle à partir du produit scalaire': (q) => {
    const s = q.statement, m = s.match(/\\vec\{v\} = (-?)(\d*)(?:\\sqrt\{(\d)\})?\$/), p = (m[1] ? -1 : 1) * (m[2] || 1) * Math.sqrt(m[3] || 1), k = norme(s, 'u') * norme(s, 'v');
    for (let t = 0; t <= 180; t++) if (Math.abs(k * Math.cos(t * RAD) - p) < 1e-6) return t;
    throw new Error('aucun angle entier');
  },
  // chaque choix est calculé, et comparé à la valeur obtenue avec des coordonnées
  'Choisir le calcul adapté aux données': (q) => {
    const s = q.statement, P = { A: [0, 0] }, l = (n) => val(s, n), an = +(s.match(/= (\d+)\^\\circ/) || [])[1] * RAD;
    if (/rectangle/.test(s)) Object.assign(P, { B: [l('AB'), 0], D: [0, l('AD')], C: [l('AB'), l('AD')] });
    else {
      P.B = [l('AB'), 0];
      if (/projeté/.test(s)) { const x = (/entre \$H\$ et \$B\$/.test(s) ? -1 : 1) * l('AH'); P.C = [x, Math.sqrt(l('AC') ** 2 - x * x)]; }
      else if (/BAC/.test(s)) P.C = [l('AC') * Math.cos(an), l('AC') * Math.sin(an)];
      else if (/ABC\} = /.test(s)) P.C = [l('AB') - l('BC') * Math.cos(an), l('BC') * Math.sin(an)];
      else { const f = (x) => Math.hypot(x - l('AB'), Math.sqrt(Math.max(0, l('AC') ** 2 - x * x))) - l('BC'), x = zero(f, -l('AC'), l('AC')); P.C = [x, Math.sqrt(l('AC') ** 2 - x * x)]; }
    }
    if (P.C.some(Number.isNaN)) throw new Error('figure impossible');
    const [u, v] = fleches(s).slice(-2).map(([x, y]) => moins(P[x], P[y])), r = ps(u, v);
    return q.options.map((t) => Math.abs(calcul(t) - r) < 1e-6);
  },
  'Travail d\'une force': (q, o) => { const s = q.statement, d = o.num(o.grab(s, /sur \$(\d+)\$ m/)[1]), f = o.num(o.grab(s, /de \$(\d+)\$ N/)[1]), t = +o.grab(s, /de \$(\d+)\^/)[1] * RAD; return Math.round((d * d + f * f - ((d - f * Math.cos(t)) ** 2 + (f * Math.sin(t)) ** 2)) / 2); },
  'Coordonnées et vecteurs de la base': (q, o) => {
    const s = q.statement, n = s.match(/pour norme \$(\d+)\$ .*?angle de \$(\d+)\^/); if (n) return Math.round(n[1] * Math.sin((90 - n[2]) * RAD));
    const [p, r] = ['imath', 'jmath'].map((k) => +o.grab(s, new RegExp(`\\\\vec\\{u\\} \\\\cdot \\\\vec\\{\\\\${k}\\} = (-?\\d+)`))[1]), m = o.grab(s, /\\vec\{v\} = (-?\d+)\\vec\{\\imath\} ([+-]) (\d+)/), a = +m[1], b = +(m[2] + m[3]);
    return ((p + a) ** 2 + (r + b) ** 2 - (p - a) ** 2 - (r - b) ** 2) / 4;
  },
  // on construit deux vecteurs qui ont ces normes et ce produit scalaire, puis on contrôle la fraction
  'Un coefficient pour rendre deux vecteurs orthogonaux': (q, o) => {
    const s = q.statement, a = norme(s, 'u'), b = norme(s, 'v'), p = +o.grab(s, /\\vec\{u\} \\cdot \\vec\{v\} = (-?\d+)/)[1], u = [a, 0], v = [p / a, Math.sqrt(b * b - p * p / a / a)], w = /k\\vec\{v\}\$ et \$\\vec\{u\}/.test(s) ? u : v;
    const k = -ps(u, w) / ps(v, w); for (let d = 1; d < 60; d++) if (Math.abs(k * d - Math.round(k * d)) < 1e-9) return irr(Math.round(k * d), d);
    throw new Error('fraction non trouvée');
  },
  'En quel sommet le triangle est-il rectangle ?': (q, o) => {
    const P = {}; for (const k of 'RST') P[k] = o.grab(q.statement, new RegExp(`${k}\\((-?\\d+) ; (-?\\d+)\\)`)).slice(1).map(Number);
    const d2 = (x, y) => (P[x][0] - P[y][0]) ** 2 + (P[x][1] - P[y][1]) ** 2, S = 'RST'.split('').find((k) => { const [x, y] = 'RST'.replace(k, ''); return d2(k, x) + d2(k, y) === d2(x, y); });
    return q.options.map((t) => (S ? t.includes(`en $${S}$`) : /pas rectangle/.test(t)));
  },
  'Deux projections pour un même produit scalaire': (q) => { const s = texte(q), a = val(s, 'AB'), b = val(s, 'AC'), h = val(s, 'AH'), C = [h, Math.sqrt(b * b - h * h)], f = (k) => ps([k * C[0] / b - a, k * C[1] / b], C); return dec(zero(f, 0, b)); },
  'Un angle droit dans un rectangle': (q) => { const s = texte(q), a = val(s, 'AB'), b = val(s, 'AD'), e = val(s, 'AE'), f = (y) => (e * e + b * b) + ((a - e) ** 2 + y * y) - (a * a + (b - y) ** 2); return dec(zero(f, 0, b)); },
  'Mesurer un angle dans un rectangle': (q, o) => {
    const s = texte(q), a = val(s, 'AB'), b = val(s, 'AD'), P = POINTS(a, b, [a, val(s, 'BE')], [val(s, 'DF'), b]), [, m, k, n] = o.grab(s, /widehat\{(\w)(\w)(\w)\}/);
    return Math.round(angle(moins(P[k], P[m]), moins(P[k], P[n])));
  },
  'Remettre dans l\'ordre une démonstration vectorielle': (q, o) => o.ordre(q, /isocèle/.test(q.statement) ? [/^On décompose/, /^Avec ces deux/, /^On développe le membre/, /^Cette différence/, /^Le produit scalaire/]
    : /Pythagore/.test(q.statement) ? [/^Avec la relation/, /^On prend le carré/, /^On développe ce carré/, /^Dans ce développement/, /^Il reste/]
      : [/^On exprime/, /^Ces deux vecteurs/, /^On développe les deux/, /^Cette dernière/, /^Deux côtés/]),
  // chaque affirmation est essayée sur tous les triplets de petits vecteurs, ou lue sur l'intervalle des valeurs possibles
  'Juger des affirmations sur le produit scalaire': (q, o) => {
    const L = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) L.push([x, y]);
    const n = (u) => Math.hypot(...u), pl = (u, v) => [u[0] + v[0], u[1] + v[1]], mo = (u, v) => [u[0] - v[0], u[1] - v[1]], eg = (x, y) => Math.abs(x - y) < 1e-9, tous = (f) => L.every((u) => L.every((v) => L.every((w) => f(u, v, w))));
    return o.multi(q, (t) => {
      const m = t.match(/\\\| = (\d+)\$ et .*?\\\| = (\d+)\$.*valoir \$(-?\d+)\$/); if (m) return Math.abs(m[3]) <= m[1] * m[2];
      const k = t.match(/^\$\((\d)\\vec\{u\}\) .*?= (\d+)/); if (k) return tous((u, v) => eg(ps(u.map((z) => k[1] * z), v.map((z) => k[1] * z)), k[2] * ps(u, v)));
      if (/^Si.*= 0\$, alors .*- \\vec\{v\}/.test(t)) return tous((u, v) => ps(u, v) !== 0 || eg(n(pl(u, v)), n(mo(u, v))));
      if (/^Si.*= 0\$, alors/.test(t)) return tous((u, v) => ps(u, v) !== 0 || eg(n(pl(u, v)), n(u) + n(v)));
      if (/sont orthogonaux à/.test(t)) return tous((u, v, w) => ps(u, w) !== 0 || ps(v, w) !== 0 || ps(pl(u, v), w) === 0);
      if (/> 0/.test(t)) return tous((u, v, w) => !(ps(u, v) > 0 && ps(v, w) > 0) || ps(u, w) > 0);
      if (/colinéaires/.test(t)) return tous((u, v) => !eg(ps(u, v), -n(u) * n(v)) || u[0] * v[1] === u[1] * v[0]);
      if (/^\$\(\\vec\{u\} \\cdot \\vec\{v\}\)\^2/.test(t)) return tous((u, v) => eg(ps(u, v) ** 2, ps(u, u) * ps(v, v)));
      if (/^\$\(\\vec\{u\} \+/.test(t)) return tous((u, v) => ps(pl(u, v), mo(u, v)) === ps(u, u) - ps(v, v));
      if (/^\$\(\\vec\{u\} -/.test(t)) return tous((u, v) => ps(mo(u, v), mo(u, v)) === ps(u, u) - ps(v, v));
      throw new Error(`affirmation non reconnue : ${t}`);
    });
  },
  'Longueur d\'une médiane': (q, o) => { const s = texte(q), a = val(s, 'AB'), b = val(s, 'AC'), t = +o.grab(s, /= (\d+)\^/)[1] * RAD; return dec(Math.hypot((a + b * Math.cos(t)) / 2, b * Math.sin(t) / 2)); }
};

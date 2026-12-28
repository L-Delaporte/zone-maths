'use strict';
/** 1G1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (valeurs approchées, simulation, comptage). */
const PI = Math.PI;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
/** Valeur approchée d'une expression LaTeX du chapitre, terme par terme ; x : valeur de la lettre */
const calc = (tex, x) => {
  let s = tex.replace(/\\left|\\right|\\,/g, '').replace(/\{,\}/g, '.').replace(/\\d?frac/g, 'F').replace(/\\times/g, '*').replace(/\\sqrt/g, 'R').replace(/\\pi/g, 'P').replace(/\\cos/g, 'C').replace(/\\sin/g, 'S').replace(/\s/g, ''), i = 0;
  const groupe = (o, f) => { if (s[i] !== o) throw new Error(`« ${o} » attendu : ${tex}`); i++; const v = somme(); if (s[i] !== f) throw new Error(`« ${f} » attendu : ${tex}`); i++; return v; };
  const atome = () => {
    const c = s[i];
    if (c === '(') return groupe('(', ')');
    if (c === '-') { i++; return -produit(); }
    if (/[\d.]/.test(c)) { const m = s.slice(i).match(/^[\d.]+/)[0]; i += m.length; return Number(m); }
    i++;
    if (c === 'P') return PI;
    if (c === 'x') return x;
    if (c === 'R') return Math.sqrt(groupe('{', '}'));
    if (c === 'F') { const a = groupe('{', '}'); return a / groupe('{', '}'); }
    if (c === 'C' || c === 'S') { const carre = s.startsWith('^2', i); if (carre) i += 2; const v = Math[c === 'C' ? 'cos' : 'sin'](groupe('(', ')')); return carre ? v * v : v; }
    throw new Error(`signe inconnu « ${c} » : ${tex}`);
  };
  const produit = () => { let v = atome(); while (i < s.length && !/[+\-)}]/.test(s[i])) { if (s[i] === '*') i++; v *= atome(); } return v; };
  const somme = () => { let v = produit(); while (s[i] === '+' || s[i] === '-') { const g = s[i++] === '+' ? 1 : -1; v += g * produit(); } return v; };
  const v = somme();
  if (i < s.length) throw new Error(`fin non lue : ${tex}`);
  return v;
};
const pres = (a, b) => Math.abs(a - b) < 1e-9;
/** Choix d'un QCM dont les signes (cosinus, sinus) sont ceux du point associé à t */
const parSignes = (q, t) => q.options.map((s) => (/cos\(x\) > 0/.test(s) === Math.cos(t) > 0) && (/sin\(x\) > 0/.test(s) === Math.sin(t) > 0));

module.exports = {
  // on marche par petits pas le long du cercle, puis on regarde entre quels points on se trouve
  'Enrouler un fil autour du cercle': (q, o) => {
    const l = o.num(o.grab(q.statement, /longueur \$([\d{,}]+)\$/)[1]), g = /cercle de rayon \$1\$, dans le sens direct/.test(q.statement) ? 1 : -1; let x = 1, y = 0; const n = 200000, h = g * l / n, c = Math.cos(h), s = Math.sin(h);
    for (let i = 0; i < n; i++) [x, y] = [x * c - y * s, x * s + y * c];
    const nom = y > 0 ? (x > 0 ? '$I$ et $J$' : '$J$ et $K$') : (x > 0 ? '$L$ et $I$' : '$K$ et $L$');
    return q.options.map((t) => t.includes(nom));
  },
  'Cosinus et sinus lus sur un quadrillage': (q) => { const [, a, h, b, v] = label(q).match(/M est à (\d) carreaux à (droite|gauche) du centre O et (\d) carreaux plus (haut|bas)/); return /valeur de \$\\cos/.test(q.statement) ? (h === 'droite' ? 1 : -1) * a * 0.2 : (v === 'haut' ? 1 : -1) * b * 0.2; },
  'Signes du cosinus et du sinus': (q, o) => parSignes(q, calc(o.grab(q.statement, /x = (.+?)\$/)[1])),
  'Ces nombres peuvent-ils être un cosinus ou un sinus ?': (q, o) => o.multi(q, (t) => !Number.isNaN(Math.acos(calc(t.replace(/\$/g, ''))))),
  // on construit le symétrique de M point par point, puis on compare aux points associés à chaque choix
  'Reconnaître une symétrie sur le cercle': (q) => { const t = 0.4, [x, y] = [Math.cos(t), Math.sin(t)], s = q.statement, [u, v] = /axe des abscisses/.test(s) ? [x, -y] : /axe des ordonnées/.test(s) ? [-x, y] : /centre \$O\$/.test(s) ? [-x, -y] : [y, x]; return q.options.map((c) => { const z = calc(c.replace(/\$/g, ''), t); return pres(Math.cos(z), u) && pres(Math.sin(z), v); }); },
  'Une calculatrice bien réglée ?': (q, o) => {
    const s = q.statement, f = /\*\*cosinus/.test(s) ? 'cos' : 'sin', g = f === 'cos' ? 'sin' : 'cos', deg = /angle de/.test(s), a = o.num(o.grab(s, /(?:angle de|du réel) \$([\d{,}]+)/)[1]), v = o.num(o.grab(s, /environ \$(-?[\d{,}]+)\$/)[1]), R = Math.PI / 180, ok = (x) => Math.abs(x - v) < 0.0006;
    return q.options.map((t) => (/juste/.test(t) ? ok(Math[f](deg ? a * R : a)) : /réglage est bon/.test(t) ? ok(Math[g](deg ? a * R : a)) : /est réglée en degrés/.test(t) ? !deg && ok(Math[f](a * R)) : deg && ok(Math[f](a))));
  },
  // on essaie tous les réels de l'intervalle qui ont le même dénominateur
  'Deux réels de même sinus ou de même cosinus': (q, o) => { const s = q.statement, x = calc(o.grab(s, /L'un est \$(.+?)\$/)[1]), d = +o.grab(s, /L'un est \$\\dfrac\{\d*\\pi\}\{(\d+)\}/)[1], f = /\*\*sinus/.test(s) ? 'sin' : 'cos', N = /2\\pi\[/.test(s) ? 2 * d - 1 : d; for (let k = 0; k <= N; k++) if (!pres(k * PI / d, x) && pres(Math[f](k * PI / d), Math[f](x))) return irr(k, d).replace(/^1(?=\/|$)/, '').replace(/^(\d*)/, '$1π'); throw new Error('aucun'); },
  'Repérer la ligne fausse dans un calcul de valeur exacte': (q) => { const L = [...q.statement.matchAll(/\*\*Ligne (\d)\*\* : \$(.+?)\$/g)]; if (L.length !== 4) throw new Error('lignes'); const f = L.find((m) => { const [a, b] = m[2].split(' = '); return !pres(calc(a), calc(b)); }); return f[1]; },
  'Une démonstration à remettre dans l\'ordre': (q, o) => o.ordre(q, /périmètre/.test(q.statement) ? [/vus de \$O\$/, /isocèle \$OAB\$/, /rectangle en \$H\$/, /en doublant/, /nombre de côtés/] : /60\^/.test(q.statement) ? [/^Soit \$M\$/, /^De plus/, /médiane/, /^Ainsi/, /^Avec ce cosinus/, /ce sinus est positif/] : [/^Le point \$M\$/, /^Par conséquent/, /^Avec cette notation/, /deux valeurs possibles/, /valeur positive/]),
  // proportion du tour de la Terre
  'Distance le long d\'un méridien': (q, o) => { const [, a, b, h] = o.grab(q.statement, /latitude \$(\d+)\^\\circ\$ nord.*?latitude \$(\d+)\^\\circ\$ (nord|sud)/); return Math.round((a - (h === 'sud' ? -b : +b)) / 360 * 2 * PI * 6400 / 10) * 10; },
  // rotation d'un vecteur, petit pas par petit pas, pendant que la roue avance
  'Le réflecteur d\'une roue de vélo': (q, o) => { const R = +o.grab(q.statement, /pour rayon \$(\d+)\$/)[1], r = +o.grab(q.statement, /à \$(\d+)\$ cm de l'axe/)[1], d = o.grab(q.statement, /avance de \$(\d+)\\pi\$/)[1] * PI; const n = 100000, c = Math.cos(d / R / n), z = Math.sin(d / R / n); let x = 0, y = -r; for (let i = 0; i < n; i++) [x, y] = [x * c + y * z, y * c - x * z]; return Math.round(100 * (R + y)) / 100; },
  'Des sauts réguliers autour du cercle': (q, o) => { const [, a, b] = o.grab(q.statement, /longueur \$\\dfrac\{(\d+)\\pi\}\{(\d+)\}/).map(Number); let p = 0, n = 0, t = 0; do { p += a; n++; if (p >= 2 * b) { p -= 2 * b; t++; } } while (p); return /combien de sauts/i.test(q.statement) ? n : t; },
  // distances entre les sommets, calculées avec leurs coordonnées approchées
  'Un rectangle dans le cercle trigonométrique': (q, o) => {
    const s = q.statement, [, f, m, a, b] = o.grab(s, /\\(cos|sin)\(x\) = (-?)\\dfrac\{(\d+)\}\{(\d+)\}/), v = (m ? -1 : 1) * a / b, gauche = /\\pi\\right\[/.test(s), x = f === 'cos' ? Math.acos(v) : gauche ? PI - Math.asin(v) : Math.asin(v);
    if (Math.cos(x) > 0 === gauche) throw new Error('intervalle');
    const P = [x, PI - x, PI + x, -x].map((t) => [Math.cos(t), Math.sin(t)]), D = (i, j) => Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), l = D(0, 1), h = D(1, 2), z = /Calculer l'aire/.test(s) ? [l * h, b * b] : [D(0, 1) + D(1, 2) + D(2, 3) + D(3, 0), +b], n = Math.round(z[0] * z[1]);
    if (Math.abs(n - z[0] * z[1]) > 1e-6) throw new Error('fraction');
    return irr(n, z[1]);
  },
  'Une longue somme de carrés': (q, o) => { const [, e] = o.grab(q.statement, /augmentent de \$\\dfrac\{\\pi\}\{(\d+)\}/), T = [...q.statement.split('$$')[1].matchAll(/\\(cos|sin)\^2(?:\(0\)|\\left\(\\dfrac\{(\d*)\\pi\})/g)].map((m) => [m[1], m[2] === undefined ? 0 : +(m[2] || 1)]); let s = 0; for (let k = T[0][1]; k <= T[T.length - 1][1]; k++) s += Math[T[0][0]](k * PI / e) ** 2; return Math.round(s * 1e6) / 1e6; },
  'Vrai pour tous les réels ?': (q, o) => o.multi(q, (t) => { const s = t.replace(/\$/g, ''); return [...Array(60).keys()].every((k) => { const x = k * 0.37 - 9; if (/leqslant/.test(s)) { const [a, b] = s.split('\\leqslant'); return calc(a, x) <= calc(b, x); } const [a, b] = s.split(' = '); return pres(calc(a, x), calc(b, x)); }); })
};

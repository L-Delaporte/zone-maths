'use strict';
/** 2G3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/\{,\}/g, '.').replace(/\\,/g, '');
const points = (s) => { const P = {}; for (const [, n, x, y] of s.matchAll(/([A-Z])\((-?\d+) ; (-?\d+)\)/g)) P[n] = [+x, +y]; return P; };
const colonne = (s, n) => s.match(new RegExp(`vec\\{${n}\\}\\\\begin\\{pmatrix\\} (\\S+) \\\\\\\\ (\\S+) \\\\end`)).slice(1);
/** Écart entre les deux membres d'une équation, au point (x ; y) ; k : valeurs des autres lettres */
const membre = (t, V) => {
  let s = 0; const e = t.replace(/\\d?frac\{(\d+)\}\{(\d+)\}/g, (_, n, d) => String(n / d)).replace(/\s/g, '');
  for (const [m, g, n, w] of e.matchAll(/([+-]?)(\d+\.?\d*(?:e-\d+)?)?([a-z]*)/g)) if (m) s += (g === '-' ? -1 : 1) * (n === undefined ? 1 : +n) * [...w].reduce((p, l) => p * V[l], 1);
  return s;
};
const ecart = (eq, V) => { const [g, d] = eq.replace(/\$/g, '').split(' = '); return membre(g, V) - membre(d, V); };
const nul = (x) => Math.abs(x) < 1e-6;
const surDroite = (eq, P) => nul(ecart(eq, { x: P[0], y: P[1] }));
/** Le seul point à coordonnées entières qui vérifie toutes les conditions */
const seul = (test, n = 40) => { const R = []; for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) if (test([x, y])) R.push(`(${x};${y})`); if (R.length !== 1) throw new Error(`${R.length} points`); return R[0]; };
const equations = (s) => [...s.matchAll(/d_\d(?: :|\$ : \$)([^$]*)\$/g)].map((m) => m[1].trim());
/** Deux points d'une droite, par balayage */
const deuxPoints = (eq) => { const R = []; for (let x = -2; x <= 2 && R.length < 2; x++) { const y = -ecart(eq, { x, y: 0 }) / (ecart(eq, { x, y: 1 }) - ecart(eq, { x, y: 0 })); if (Number.isFinite(y)) R.push([x, y]); } return R; };

module.exports = {
  // On avance pas à pas de A vers B, ou en sens contraire
  'Compléter un vecteur directeur': (q) => { const { A, B } = points(label(q)), u = colonne(texte(q), 'u'), i = u.indexOf('?'); for (let k = -6; k <= 6; k++) if (k * (B[1 - i] - A[1 - i]) === +u[1 - i]) return k * (B[i] - A[i]); return null; },
  // On teste des points du plan
  'Reconnaître une droite particulière': (q) => {
    const eq = texte(q).match(/équation \$([^$]*)\$/)[1], O = surDroite(eq, [0, 0]), e = (x, y) => ecart(eq, { x, y }), sansX = nul(e(0, 0) - e(1, 0)), sansY = nul(e(0, 0) - e(0, 1));
    return q.options.map((o) => (/axe des abscisses/.test(o) ? sansX : /axe des ordonnées/.test(o) ? sansY : /origine/.test(o) ? O : !O && !sansX && !sansY));
  },
  'Se déplacer le long d\'une droite': (q) => { const s = texte(q), m = membre(s.match(/pente \$([^$]*)\$/)[1], {}), { A } = points(s), h = +s.match(/(?:augmentée|diminuée) de \$(\d+)\$/)[1]; let y = A[1]; for (let i = 0; i < h; i++) y += /augmentée/.test(s) ? m : -m; return Math.round(y * 1e6) / 1e6; },
  // Deux points de d vérifient-ils l'équation proposée ?
  'Plusieurs équations pour une même droite': (q, o) => { const P = deuxPoints(texte(q).match(/pour équation \$([^$]*)\$/)[1]); return o.multi(q, (t) => P.every((X) => surDroite(t.match(/\$([^$]*)\$/)[1], X))); },
  'Une pente en pourcentage': (q) => {
    const s = texte(q), p = +(s.match(/pente (?:de )?\$(\d+)\\%\$/) || [])[1], h = +(s.match(/élève de \$(\d+)\$/) || [])[1], L = +(s.match(/longue de \$(\d+)\$/) || [])[1], cm = +(s.match(/surélevée de \$(\d+)\$ cm/) || [])[1];
    if (cm) { let l = 0; while (l * p < cm - 1e-9) l += 0.5; return l; }
    if (!p) { let k = 0; while (k * L < 100 * h) k++; return k; }
    if (L) return p * (L / 100);
    let l = 0; while (l * p < 100 * h) l += 50; return l;
  },
  'Le nombre manquant d\'une équation cartésienne': (q) => { const s = texte(q), eq = s.match(/équation \$([^$]*)\$/)[1], l = s.match(/Combien vaut \$(\w)\$/)[1], [x, y] = points(s).A; for (let k = -60; k <= 60; k++) if (nul(ecart(eq, { x, y, [l]: k }))) return k; return null; },
  'Intersection de deux droites, deux écritures': (q) => { const E = equations(texte(q)); return seul((P) => E.every((e) => surDroite(e, P))); },
  // Aires des triangles : nulles quand trois points sont alignés
  'L\'intrus parmi quatre points': (q) => { const P = points(texte(q)), N = ['E', 'F', 'G', 'H'], R = N.filter((n) => { const [a, b, c] = N.filter((k) => k !== n).map((k) => P[k]); return a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]) === 0; }); if (R.length !== 1) throw new Error('intrus multiple'); return R[0]; },
  // On translate d pour qu'elle passe par A
  'Parallèle à une droite passant par un point': (q, o) => {
    const s = texte(q), [U, W] = deuxPoints(s.match(/équation \$([^$]*)\$/)[1]), { A } = points(s), B = [A[0] + W[0] - U[0], A[1] + W[1] - U[1]];
    const [g, d] = q.answer.replace(/\s/g, '').split('='); if (g !== 'y') return null;
    const [, m, p] = d.match(/^(.*)x(.*)$/), v = (t) => (t === '' || t === '+' ? null : t === '-' ? -1 : t.split('/').reduce((a, b) => a / b)), M = v(m) === null ? 1 : +v(m), k = p ? +v(p) : 0;
    return [A, B].every((X) => nul(M * X[0] + k - X[1])) ? q.answer : 'fausse';
  },
  // Les étapes s'enchaînent : chacune reprend un élément de la précédente
  'Rédiger la recherche d\'une équation cartésienne': (q, o) => o.ordre(q, [...(/dirige la droite/.test(q.statement) ? [/dirige la droite/] : []), /est (?:donc )?sur \$d\$ si/, /condition de colinéarité/, /ce déterminant nul/, /On développe/, /On réduit/]),
  // Tableau de valeurs, unité par unité
  'Deux tarifs, un même prix': (q) => {
    const s = texte(q), [[n1, c1], [n2, c2]] = [...s.matchAll(/\$(\d+)\$ (?:km|t-shirts|heures) coûte \$([\d.]+)\$ €/g)].map((m) => [+m[1], +m[2]]), [, f, r] = s.match(/ de \$(\d+)\$ €, puis \$([\d.]+)\$ €/).map(Number), pas = (c2 - c1) / (n2 - n1), R = [];
    for (let n = 1; n <= 60; n++) if (nul(c1 + (n - n1) * pas - f - n * r)) R.push(n);
    if (R.length !== 1) throw new Error('prix égaux plusieurs fois'); return R[0];
  },
  // Quatre droites de la famille
  'Un point commun à une famille de droites': (q) => { const e = texte(q).match(/équation \$([^$]*)\$/)[1].replace(/\(m ([+-]) (\d+)\)x/, (_, g, n) => `mx ${g} ${n}x`); return seul(([x, y]) => [-7, 2, 5, 11].every((m) => nul(ecart(e, { x, y, m })))); },
  // On marche depuis A et depuis B
  'Localiser avec deux directions': (q) => { const s = texte(q), { A, B } = points(s), [u, v] = ['u', 'v'].map((n) => colonne(s, n).map(Number)); for (let i = 1; i < 40; i++) for (let j = 1; j < 40; j++) if (A[0] + i * u[0] === B[0] + j * v[0] && A[1] + i * u[1] === B[1] + j * v[1]) return `(${A[0] + i * u[0]};${A[1] + i * u[1]})`; return null; },
  // Aire par tranches verticales
  'Aire d\'un triangle entre deux droites': (q) => {
    const E = equations(texte(q)), h = (x) => ecart(E[0], { x, y: 0 }) - ecart(E[1], { x, y: 0 }), g = Math.sign(h(0)), sens = Math.abs(h(1)) < Math.abs(h(0)) ? 1 : -1; let S = 0;
    for (let i = 0; i < 80000; i++) { const x = sens * (i + 0.5) / 1000; if (Math.sign(h(x)) !== g) break; S += Math.abs(h(x)) / 1000; }
    return Math.round(S * 100) / 100;
  },
  'Un programme qui compte des points': (q) => { const [, a, b, c] = q.statement.match(/if (\d+)\*x \+ (\d+)\*y == (\d+)/).map(Number); let n = 0; for (let x = 0; x < 21; x++) for (let y = 0; y < 21; y++) if (a * x + b * y === c) n++; return n; }
};

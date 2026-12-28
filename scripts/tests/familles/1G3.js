'use strict';
/** 1G3 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const RAD = Math.PI / 180;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const lu = (s, re) => { const m = s.match(re); if (!m) throw new Error(`donnée non lue : ${re}`); return m.slice(1).map(Number); };
const val = (s, n) => lu(s, new RegExp(`${n} = (\\d+)`))[0];
const pt = (s, n) => lu(s, new RegExp(`${n}\\((-?\\d+) ; (-?\\d+)\\)`));
const moins = (P, Q) => [Q[0] - P[0], Q[1] - P[1]], ps = (u, v) => u[0] * v[0] + u[1] * v[1], d2 = (P, Q) => ps(moins(P, Q), moins(P, Q));
const zero = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const pres = (x, y) => Math.abs(x - y) < 1e-6;
/** Écriture attendue d'un nombre : entier, k√m, ou fraction */
const racine = (c) => { const n = Math.round(c); if (!pres(n, c)) throw new Error(`carré non entier : ${c}`); for (let k = Math.floor(Math.sqrt(n)); k > 0; k--) if (n % (k * k) === 0) { const m = n / k / k; return m === 1 ? String(k) : `${k === 1 ? '' : k}√${m}`; } return '0'; };
const fraction = (x, dec) => { for (let d = 1; d < 400; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-7) return d === 1 ? String(Math.round(x)) : dec && pres(x * 10, Math.round(x * 10)) ? String(Math.round(x * 10) / 10).replace('.', ',') : `${Math.round(x * d)}/${d}`; throw new Error('fraction non trouvée'); };

/** Valeur d'une expression en x et y, écrite en LaTeX : + - \times, carrés, parenthèses, cosinus en degrés */
const calc = (t, v = {}) => {
  const s = t.replace(/\\cos\((\d+)\^\\circ\)/g, (_, d) => `c${d}`).replace(/\\cos\(\\widehat\{\w+\}\)/g, 'w').replace(/\\times/g, '*').replace(/[\s$]/g, ''); let i = 0;
  const puis = (x) => (s[i] === '^' ? (i += 2, x * x) : x);
  const atome = () => {
    if (s[i] === '(') { i++; const x = somme(); i++; return puis(x); }
    if (s[i] === '-') { i++; return -atome(); }
    if (s[i] in v) return puis(v[s[i++]]);
    const m = s.slice(i).match(/^(c?)(\d+)/); if (!m) throw new Error(`calcul non lu : ${t} (${s.slice(i)})`);
    i += m[0].length; return puis(m[1] ? Math.cos(m[2] * RAD) : +m[2]);
  };
  const produit = () => { let x = atome(); while (i < s.length && !'+-)='.includes(s[i])) { if (s[i] === '*') i++; x *= atome(); } return x; };
  const somme = () => { let x = produit(); while (s[i] === '+' || s[i] === '-') { const p = s[i++] === '+' ? 1 : -1; x += p * produit(); } return x; };
  return somme();
};
/** Écart entre les deux membres d'une équation, au point P */
const ecart = (e, [x, y]) => { const [g, d] = e.split('='); return calc(g, { x, y }) - calc(d, { x, y }); };
const eq = (s, re) => { const m = s.match(re); if (!m) throw new Error('équation non lue'); return m[1]; };
/** Point d'une droite le plus proche de A : la droite est parcourue, et la distance minimisée */
const proche = (e, A) => {
  const c = ecart(e, [0, 0]), a = ecart(e, [1, 0]) - c, b = ecart(e, [0, 1]) - c, P = b ? [0, -c / b] : [-c / a, 0], u = [-b, a], M = (t) => [P[0] + t * u[0], P[1] + t * u[1]];
  if (!pres(ecart(e, P), 0)) throw new Error('point hors de la droite');
  let g = -300, h = 300; for (let i = 0; i < 200; i++) { const x = g + (h - g) / 3, y = h - (h - g) / 3; if (d2(M(x), A) < d2(M(y), A)) h = y; else g = x; }
  return { H: M((g + h) / 2), M };
};
const rond = (x) => Math.round(x * 1e5) / 1e5;

module.exports = {
  // le triangle est construit ; chaque égalité est essayée sur ses vraies longueurs
  'Choisir l\'égalité d\'Al-Kashi': (q) => {
    const d = label(q), N = d.match(/Triangle (\w)(\w)(\w)/).slice(1), [S, P, Q] = N, p = val(d, S + P), r = val(d, S + Q);
    if (/cherché\.$/.test(d) && !/angle \w : /.test(d)) throw new Error('angle absent');
    const m = d.match(/angle \w : (\d+)/), g = m ? Math.sqrt(p * p + r * r - 2 * p * r * Math.cos(m[1] * RAD)) : val(d, P + Q), w = zero((t) => Math.hypot(p - r * Math.cos(t), r * Math.sin(t)) - g, 1e-6, Math.PI);
    return q.options.map((t) => { const [a, b] = t.replace(/\$/g, '').split(' = '), c = /^[A-Z]{2}\^2/.test(a) ? g * g : /^[A-Z]{2}/.test(a) ? g : calc(a); return pres(c, calc(b, { w: Math.cos(w) })); });
  },
  'Droite et vecteur normal lus sur une figure': (q) => { const d = label(q), A = pt(d, 'A'), n = pt(d, 'n'), B = [A[0] - n[1], A[1] + n[0]]; return q.options.map((t) => ecart(t, A) === 0 && ecart(t, B) === 0); },
  // le centre annule les deux carrés, et le rayon se compte à partir du centre
  'Lire le centre et le rayon sur une équation': (q) => {
    const e = eq(q.statement, /équation \$(.*?)\$/); let c = null, v = Infinity; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) { const z = ecart(e, [x, y]); if (z < v) { v = z; c = [x, y]; } }
    let r = 0; while (ecart(e, [c[0] + r, c[1]]) < 0) r++; return `(${c[0]};${c[1]};${r})`;
  },
  // des points M placés autour de I, à la distance donnée
  'Un produit scalaire avec le milieu': (q) => { const s = q.statement, m = lu(s, /longueur \$(\d+)\$/)[0] / 2, d = val(s, 'MI'), l = [0.3, 1.2, 2.5].map((t) => { const M = [d * Math.cos(t), d * Math.sin(t)]; return ps(moins(M, [-m, 0]), moins(M, [m, 0])); }); if (!l.every((x) => pres(x, l[0]))) throw new Error('valeur variable'); return Math.round(l[0]); },
  // on construit le triangle et on mesure ses angles
  'Triangles qui ont un angle obtus': (q, o) => o.multi(q, (t) => { const [a, b, c] = t.match(/\d+/g).map(Number).sort((x, y) => x - y); if (c >= a + b) throw new Error('triangle impossible'); const w = zero((x) => Math.hypot(a - b * Math.cos(x), b * Math.sin(x)) - c, 1e-6, Math.PI - 1e-9) / RAD; return w > 90 + 1e-6; }),
  'Équation d\'un cercle tracé': (q) => { const d = label(q), O = pt(d, 'Ω'), A = pt(d, 'A'), u = moins(O, A), P = [A, [O[0] - u[1], O[1] + u[0]], [O[0] - u[0], O[1] - u[1]], [O[0] + u[1], O[1] - u[0]]]; return q.options.map((t) => P.every((M) => ecart(t, M) === 0)); },
  // m est essayé : on mesure l'angle de deux directions
  'Deux droites à rendre perpendiculaires': (q) => {
    const s = q.statement, dir = (e, m) => { const f = e.replace(/m([xy])/, (_, z) => `(${m < 0 ? `-${'w'}` : 'w'})${z}`), v = { w: Math.abs(m) }, k = (x, y) => { const [g] = f.split('='); return calc(g, { x, y, ...v }); }; const c = k(0, 0); return [-(k(0, 1) - c), k(1, 0) - c]; };
    const d = eq(s, /d : (.*?)\$/), e = eq(s, /d' : (.*?)\$/), u = dir(d, 0), f = (m) => ps(u, dir(e, m)); return fraction(zero(f, -200, 200));
  },
  'Une distance qu\'on ne peut pas mesurer': (q) => { const d = label(q), [S, A, B] = d.match(/Triangle (\w)(\w)(\w)/).slice(1), t = lu(d, /angle \w : (\d+)/)[0] * RAD, s = texte(q), p = val(s, S + A), r = val(s, S + B), a = 0.7; if (!s.includes(`${Math.round(t / RAD)}^`)) throw new Error('angle'); return Math.round(Math.sqrt(d2([p * Math.cos(a), p * Math.sin(a)], [r * Math.cos(a + t), r * Math.sin(a + t)]))); },
  // plus petite valeur du membre de gauche : négative pour un cercle seulement
  'Cercle ou non ?': (q, o) => o.multi(q, (t) => { let v = Infinity; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) v = Math.min(v, ecart(t, [x, y])); return v < 0; }),
  'Rayon d\'un ensemble de points': (q) => { const s = q.statement, m = val(s, 'AB') / 2, k = lu(s, /\{MB\} = (-?\d+)/)[0], r = zero((x) => { const M = [0.6 * x, 0.8 * x]; return ps(moins(M, [-m, 0]), moins(M, [m, 0])) - k; }, 0, 100); return rond(r); },
  'Reconstituer une démonstration du chapitre': (q, o) => o.ordre(q, /est un cercle/.test(q.statement) ? [/^On fait apparaître/, /^Dans cette expression/, /^On développe le produit/, /^Cette différence/, /est donc à une distance fixe/]
    : /projeté/.test(q.statement) ? [/^Par définition/, /^Cette perpendicularité/, /^Dans ce triangle/, /^Or/, /^Les longueurs/] : [/^On prend deux points/, /^Les coordonnées/, /^On soustrait/, /^Le membre de gauche/, /^Ce produit scalaire/]),
  'Distance d\'un point à une droite': (q) => { const s = q.statement, A = pt(s, 'A'), e = eq(s, /d : (.*?)\$/); return racine(rond(d2(A, proche(e, A).H))); },
  // la droite est parcourue de chaque côté du point le plus proche du centre, jusqu'au cercle
  'Longueur d\'une corde': (q) => {
    const s = q.statement, O = pt(s, 'Omega'), C = eq(s, /mathcal\{C\} : (.*?)\$/), e = eq(s, /droite \$d : (.*?)\$/), { M } = proche(e, O);
    if (![0, 1].every((k) => ecart(C, [O[0] + k, O[1]]) === ecart(C, O) + k)) throw new Error('centre');
    let t0 = 0, v = Infinity; for (let t = -60; t <= 60; t += 0.01) { const z = ecart(C, M(t)); if (z < v) { v = z; t0 = t; } }
    const g = (t) => ecart(C, M(t)); if (!(v < 0)) throw new Error('pas de corde'); return racine(rond(d2(M(zero(g, t0, t0 + 80)), M(zero(g, t0 - 80, t0)))));
  },
  // la condition et chaque choix sont comparés sur un nuage de points pris sur tous les ensembles proposés
  'Quel ensemble de points ?': (q) => {
    const s = q.statement, l = val(s, 'AB'), k = lu(s, /= (-?\d+)\$ \?/)[0], A = [0, 0], B = [l, 0], I = [l / 2, 0];
    const cond = /MA\^2 \+/.test(s) ? (M) => d2(M, A) + d2(M, B) : /\{MA\}/.test(s) ? (M) => ps(moins(M, A), moins(M, B)) : (M) => ps(B, M);
    const T = [0.4, 1.3, 2.2, 3.3, 4.1, 5.6, 0, Math.PI, 1.5], ce = (O, r) => ({ est: (M) => pres(d2(M, O), r * r), pts: T.map((t) => [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)]) }), v = (h) => ({ est: (M) => pres(M[0], h), pts: [-7, -1, 0, 2, 9].map((y) => [h, y]) });
    const E = q.options.map((t) => {
      const h = +(t.match(/AH = (\d+)/) || [])[1], c = t.match(/centre \$(\w)\$ et de rayon \$(\d+)\$/);
      if (/perpendiculaire/.test(t)) return v(h); if (/seul point/.test(t)) return { est: (M) => pres(M[0], h) && pres(M[1], 0), pts: [[h, 0]] }; if (/médiatrice/.test(t)) return v(l / 2);
      if (/diamètre/.test(t)) return ce(I, l / 2); if (c) return ce(c[1] === 'A' ? A : I, +c[2]); return { est: (M) => pres(M[1], 0), pts: [-7, 0, 3, 20].map((x) => [x, 0]) };
    }), P = E.flatMap((e) => e.pts); return E.map((e) => P.every((M) => e.est(M) === pres(cond(M), k)));
  },
  // P est cherché sur l'axe : le triangle ΩAP est rectangle en A
  'Où la tangente coupe-t-elle un axe ?': (q) => {
    const s = q.statement, C = eq(s, /équation \$(.*?)\$/), A = pt(s, 'A'); let O = null, v = Infinity; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) { const z = ecart(C, [x, y]); if (z < v) { v = z; O = [x, y]; } }
    if (ecart(C, A) !== 0) throw new Error('A hors du cercle'); const f = (t) => { const P = /axe des abscisses/.test(s) ? [t, 0] : [0, t]; return d2(O, P) - d2(O, A) - d2(A, P); }; return fraction(zero(f, -500, 500));
  },
  // toutes les longueurs entières sont essayées
  'Un côté de l\'angle est inconnu': (q) => { const s = q.statement, c = val(s, 'AB'), a = val(s, 'BC'), t = lu(s, /= (\d+)\^/)[0] * RAD, l = []; for (let x = 1; x < 100; x++) if (pres(Math.hypot(c - x * Math.cos(t), x * Math.sin(t)), a)) l.push(x); if (/plus/.test(s) !== (l.length === 2) || !l.length) throw new Error('solutions'); return /petite/.test(s) ? l[0] : l[l.length - 1]; },
  'Une distance dans un rectangle': (q) => { const s = texte(q), a = val(s, 'AB'), b = val(s, 'AD'), e = val(s, 'BE'), u = [a, e], D = [0, b], g = (t) => ps(moins(D, [t * a, t * e]), u), t = zero(g, -9, 9); return fraction(Math.sqrt(d2(D, [t * a, t * e])), true); }
};

#!/usr/bin/env node
/**
 * Chapitre 1T8 « Géométrie et arts appliqués » (1re technologique, série STD2A).
 * Usage : node scripts/tests/test_1T8.js [N=400 tirages par palier] [--samples]
 *
 * 1. js/generators1T8.js : chaque réponse est recalculée à partir de l'énoncé, de l'aria-label ou des coordonnées de la figure,
 *    par une autre voie que le générateur (sommets placés par leurs coordonnées, aires par la formule des lacets, sections du cube
 *    obtenues en coupant ses douze arêtes, lentilles intégrées numériquement).
 * 2. js/data/data_1T8.js : cours, exercices, fiches et devoirs (structure, KaTeX, figures, indices, réponses recalculées).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, courseFiles, dataFilesFromIndex, createSandbox } = require('./load_site');
const { hintIssues, hintTemplate } = require('./hint_checks');

const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 400;
const ID = '1T8';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const sandbox = createSandbox();
const files = dataFilesFromIndex().filter((f) => /js\/data\/chapters/.test(f) || /data_1T8/.test(f)).concat('js/generatorsCore.js', 'js/adaptiveEngine.js', 'js/generators1T8.js');
if (!files.includes('js/data/data_1T8.js')) files.push('js/data/data_1T8.js');
[...files, ...courseFiles((c) => c.id === ID).filter((f) => !files.includes(f))].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
const W = sandbox.window, GEN = W.MathsGenerators, ENGINE = W.MathsAdaptiveEngine;
const kCtx = {};
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);

const errors = new Map();
const err = (id, msg, q) => { const k = `${id} · ${msg.replace(/-?\d+(?:[.,]\d+)?/g, '#').slice(0, 120)}`; if (!errors.has(k)) errors.set(k, { n: 0, msg: `${id} · ${msg}`, q }); errors.get(k).n++; };

// ---------------------------------------------------------------------------
// Outils de calcul
// ---------------------------------------------------------------------------
const nums = (s) => (String(s).replace(/\{,\}/g, ',').match(/-?\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.'));
const num = (s, re) => { const m = re.exec(String(s).replace(/\{,\}/g, ',')); if (!m) throw new Error(`motif absent : ${re}`); return +m[1].replace(',', '.'); };
const rad = (t) => t * Math.PI / 180;
const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const moins = (p, q) => p.map((v, i) => v - q[i]);
const vect = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const scal = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const angle = (u, v) => Math.acos(scal(u, v) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI;
/** Valeur d'une réponse : entier, décimal, a√b, aπ, et sommes de tels termes */
const valeur = (txt) => {
  const s = String(txt).replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.');
  let total = 0;
  const reste = s.replace(/([+-]?)(\d+(?:\.\d+)?)?(√(\d+)|π)?/g, (m, signe, a, sym, rac) => {
    if (!a && !sym) return m;
    total += (signe === '-' ? -1 : 1) * (a ? +a : 1) * (sym === 'π' ? Math.PI : rac ? Math.sqrt(+rac) : 1);
    return '';
  });
  if (reste) throw new Error(`réponse illisible : ${txt}`);
  return total;
};
/** Sommets d'un polygone régulier, par le rayon r ou par le côté c */
const polygone = (n, { r, c }) => {
  if (!r) { const P = polygone(n, { r: 1 }); r = c / dist(P[0], P[1]); }
  return Array.from({ length: n }, (_, k) => [r * Math.cos(2 * Math.PI * k / n), r * Math.sin(2 * Math.PI * k / n)]);
};
const lacets = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const tour = (P) => P.reduce((s, p, i) => s + dist(p, P[(i + 1) % P.length]), 0);
const interieur = (n) => { const P = polygone(n, { r: 1 }); return angle(moins(P[0], P[1]), moins(P[2], P[1])); };
const NOMS = [['triangle équilatéral', 3], ['triangles équilatéraux', 3], ['carré', 4], ['pentagone', 5], ['hexagone', 6], ['octogone', 8], ['ennéagone', 9], ['décagone', 10], ['dodécagone', 12]];
const cotes = (s) => { const m = /à \$?(\d+)\$? côtés/.exec(s); if (m) return +m[1]; const e = NOMS.filter(([k]) => new RegExp(`(^|[^a-zé])${k}`).test(s)); if (e.length !== 1) throw new Error(`polygone non reconnu : ${s.slice(0, 80)}`); return e[0][1]; };

/** Cube d'arête a : A origine, B sur x, D sur y, E sur z */
const sommet = (l, a = 1) => { const i = 'ABCDEFGH'.indexOf(l), j = i % 4; return [j === 1 || j === 2 ? a : 0, j >= 2 ? a : 0, i >= 4 ? a : 0]; };
const milieu = (e, a) => sommet(e[0], a).map((v, i) => (v + sommet(e[1], a)[i]) / 2);
const surArete = (e, d, a) => sommet(e[0], a).map((v, i) => v + (sommet(e[1], a)[i] - v) * d / a);
/** Section du cube d'arête a par le plan (PQR) : points d'intersection avec les douze arêtes, dans l'ordre */
const couper = (a, P, Q, R) => {
  const n = vect(moins(Q, P), moins(R, P)), pts = [];
  for (const e of ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH']) {
    const U = sommet(e[0], a), V = sommet(e[1], a), u = scal(n, moins(U, P)), v = scal(n, moins(V, P));
    const add = (X) => { if (!pts.some((Y) => dist(X, Y) < 1e-9)) pts.push(X); };
    if (Math.abs(u) < 1e-9) add(U);
    if (Math.abs(v) < 1e-9) add(V);
    if (u * v < -1e-12) add(U.map((x, i) => x + (V[i] - x) * u / (u - v)));
  }
  const c = [0, 1, 2].map((i) => pts.reduce((s, p) => s + p[i], 0) / pts.length), e1 = moins(pts[0], c), e2 = vect(n, e1), l1 = Math.hypot(...e1), l2 = Math.hypot(...e2);
  const plan = pts.map((p) => [scal(moins(p, c), e1) / l1, scal(moins(p, c), e2) / l2]).sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
  return { pts, perimetre: tour(plan), aire: lacets(plan), n: pts.length };
};
const contient = (S, P) => S.pts.some((p) => dist(p, P) < 1e-9);

/** Polygones dessinés sur un quadrillage, en carreaux (y vers le haut) */
const surQuadrillage = (svg) => {
  const xs = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="\1"/g)].map((m) => +m[1]), u = xs[1] - xs[0];
  return [...svg.matchAll(/<polygon points="([^"]*)"/g)].map((m) => m[1].split(' ').map((p) => { const [x, y] = p.split(',').map(Number); return [(x - xs[0]) / u, -(y - 10) / u]; }));
};
const memes = (P, Q, tol = 0.08) => P.length === Q.length && P.every((p) => Q.some((q) => dist(p, q) < tol));
const periode = (svg) => {
  const S = surQuadrillage(svg);
  for (let t = 1; t < 40; t++) if (S.slice(1).some((Q) => memes(S[0].map(([x, y]) => [x + t, y]), Q))) return t;
  throw new Error('aucune translation');
};

/** Perspective cavalière à 45°, coefficient 0,5 : plan du dessin (x, z), fuyante y */
let FA = 45, FK = 0.5; // angle et coefficient des fuyantes
const cav = ([x, y, z]) => [x + FK * y * Math.cos(rad(FA)), z + FK * y * Math.sin(rad(FA))];
const cavS = (l) => cav(sommet(l));
const seg = (l) => moins(cavS(l[1]), cavS(l[0]));
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const long = (e) => Math.hypot(...seg(e)), egal = (...l) => l.every((v) => Math.abs(v - l[0]) < 1e-9), droit = (e, f) => Math.abs(scal(seg(e), seg(f))) < 1e-9;
/** Cercle inscrit dans une face (u, v dans [0 ; 1] -> point de l'espace) : son dessin est-il un cercle ? */
const rond = (P) => { const d = Array.from({ length: 36 }, (_, i) => dist(cav(P(0.5 + 0.5 * Math.cos(rad(10 * i)), 0.5 + 0.5 * Math.sin(rad(10 * i)))), cav(P(0.5, 0.5)))); return Math.max(...d) - Math.min(...d) < 1e-9; };
const AVANT = ['AB', 'EF', 'AE', 'BF'], FUITE = ['AD', 'BC', 'EH', 'FG'], FOND = ['DC', 'HG', 'DH', 'CG'];
const LEMMES = [
  [/^Le milieu d'une arête/, () => ['AB', 'AD', 'AE', 'CG', 'GH'].every((e) => dist(cav(milieu(e, 1)), cavS(e[0]).map((v, i) => (v + cavS(e[1])[i]) / 2)) < 1e-9)],
  [/^Deux arêtes parallèles/, () => ['DC', 'EF', 'HG'].every((e) => Math.abs(det(seg('AB'), seg(e))) < 1e-9) && ['BC', 'EH', 'FG'].every((e) => Math.abs(det(seg('AD'), seg(e))) < 1e-9)],
  [/^La face avant est dessinée par un carré/, () => egal(...AVANT.map(long)) && droit('AB', 'AE')],
  [/^Deux droites qui ont un point commun dans l'espace/, () => dist(cav(sommet('B')), cavS('B')) < 1e-12],
  [/^Trois points alignés/, () => { const p = [0.1, 0.2, 0.9], u = [0.3, 0.5, -0.4], P = [0, 0.4, 1.7].map((k) => cav(p.map((v, i) => v + k * u[i]))); return Math.abs(det(moins(P[1], P[0]), moins(P[2], P[0]))) < 1e-9; }],
  [/^Un point situé au tiers d'une arête/, () => ['AB', 'AD', 'CG'].every((e) => Math.abs(dist(cav(surArete(e, 1 / 3, 1)), cavS(e[0])) - long(e) / 3) < 1e-9)],
  [/^Un cercle tangent à une arête/, () => { // la direction de la tangente au point de contact est celle du côté
    const c = (t) => cav([0.5 + 0.5 * Math.sin(t), 0.5 - 0.5 * Math.cos(t), 1]), t = moins(c(1e-6), c(-1e-6)); return Math.abs(det(t, seg('EF'))) / Math.hypot(...t) < 1e-6 && Math.abs(det(moins(c(0), cavS('E')), seg('EF'))) < 1e-9;
  }],
  [/^Le centre d'une face/, () => { const c = cav([0.5, 0.5, 1]); return Math.abs(det(moins(c, cavS('E')), seg('EG'))) < 1e-9 && Math.abs(det(moins(c, cavS('F')), seg('FH'))) < 1e-9; }],
  [/^La face du dessus est dessinée par un parallélogramme/, () => dist(seg('EF'), seg('HG')) < 1e-9 && dist(seg('EH'), seg('FG')) < 1e-9],
  [/^Un cercle de la face avant/, () => rond((u, v) => [u, 0, v])],
  [/^Les quatre fuyantes/, () => egal(...FUITE.map(long))],
  [/^La face arrière est dessinée aussi grande/, () => egal(...AVANT.concat(FOND).map(long))],
  [/^Un angle droit de la face avant/, () => droit('AB', 'AE')],
  [/^Une fuyante est dessinée plus courte/, () => FUITE.every((e) => AVANT.every((f) => long(e) < long(f) - 1e-9))],
  [/^Tous les angles droits/, () => droit('AB', 'AD') && droit('AD', 'AE') && droit('AB', 'AE')],
  [/^Une fuyante est dessinée perpendiculairement/, () => droit('AD', 'AB') && droit('AD', 'AE')],
  [/^Toutes les arêtes/, () => egal(...AVANT.concat(FUITE).map(long))],
  [/^Deux segments de même longueur/, () => egal(long('AB'), long('AD'))],
  [/^Un cercle de la face du dessus/, () => rond((u, v) => [u, v, 1])],
  [/^Deux droites qui se coupent sur le dessin/, () => { // [BF] et [DC] sont disjointes dans l'espace ; leurs dessins se coupent-ils ?
    const p = cavS('B'), u = seg('BF'), q = cavS('D'), v = seg('DC'), d = det(u, v), s = det(moins(q, p), v) / d, t = det(moins(q, p), u) / d;
    return !(s > 0 && s < 1 && t > 0 && t < 1);
  }],
  [/^La face du dessus est dessinée par un carré/, () => egal(long('EF'), long('EH')) && droit('EF', 'EH')],
  [/^Les diagonales de la face du dessus sont dessinées avec la même longueur/, () => egal(long('EG'), long('FH'))],
  [/^Les diagonales de la face du dessus sont dessinées perpendiculaires/, () => droit('EG', 'FH')],
  [/^La face de droite/, () => droit('BC', 'BF')],
  [/^La face arrière est dessinée plus petite/, () => long('DC') < long('AB') - 1e-9],
  [/^Deux points différents/, () => { // un point de la face avant et le point de la face arrière qu'il cache
    const P = [0.9, 0, 0.9], [dx, dy] = seg('AD'), Q = [0.9 - dx, 1, 0.9 - dy]; if (Math.min(...Q) < 0) throw new Error('point hors du cube'); return dist(cav(P), cav(Q)) > 1e-9;
  }],
  [/^Prolongées, les fuyantes/, () => Math.abs(det(seg('AD'), seg('BC'))) > 1e-9],
  [/^Un triangle équilatéral/, () => { const P = polygone(3, { r: 0.4 }).map(([x, y]) => cav([0.5 + x, 0.5 + y, 1])); return egal(dist(P[0], P[1]), dist(P[1], P[2]), dist(P[2], P[0])); }]
];
/** Plus petit décalage qui superpose une suite de motifs à elle-même, là où les deux se recouvrent */
const decalage = (l, meme) => {
  const fin = Math.max(...l.map((m) => m.x));
  for (let t = 1; t < fin; t++) if (l.every((m) => m.x + t > fin + 0.1 || l.some((n) => Math.abs(n.x - m.x - t) < 0.1 && meme(m, n, t))) && l.every((n) => n.x - t < l[0].x - 0.1 || l.some((m) => Math.abs(n.x - m.x - t) < 0.1))) return t;
  throw new Error('aucune translation');
};

const arrondi = (v) => Math.round(v * 10) / 10;
/** Valeur arrondie au dixième ; refuse une valeur trop proche d'un cas d'égalité */
const auDixieme = (v) => { if (Math.abs(Math.abs(v * 10 % 1) - 0.5) < 1e-4) throw new Error(`arrondi ambigu : ${v}`); return arrondi(v); };

// ---------------------------------------------------------------------------
// Vérificateurs : titre -> (énoncé sans figure, aria-label, svg, question) -> valeur attendue
// ---------------------------------------------------------------------------
const V = {
  'Angle au centre d\'un polygone régulier': (t, d) => { const P = polygone(d ? cotes(d) : num(t, /\$(\d+)\$ (?:motifs|secteurs|fleurs)/), { r: 1 }); return Math.round(angle(P[0], P[1]) * 1e6) / 1e6; },
  'Nombre de côtés à partir de l\'angle au centre': (t) => { const a = num(t, /(\d+)\^\\circ/); let n = 0; for (let x = 0; x < 360 - 1e-9; x += a) n++; return n; },
  'Périmètre d\'un polygone régulier': (t) => { const n = cotes(t); return /de côté/.test(t) ? tour(polygone(n, { c: num(t, /côté \$([\d,]+)\$/) })) : dist(...polygone(n, { r: 1 }).slice(0, 2)) * num(t, /périmètre \$([\d,]+)\$/) / tour(polygone(n, { r: 1 })); },
  'Translation d\'une frise': (t, d, svg) => { const g = nums(d.split('graduations')[1]); if (g[1] - g[0] !== periode(svg) || g[2] - g[1] !== g[1] - g[0]) throw new Error('description et figure différentes'); return periode(svg); },
  'Coordonnées d\'un sommet d\'un pavé droit': (t, d) => { const s = sommet(/coordonnées du point \$(\w)\$/.exec(t)[1]), l = ['AB', 'AD', 'AE'].map((e) => num(d, new RegExp(`${e} = (\\d+)`))); return s.map((v, i) => v * l[i]); },
  'Longueur d\'une fuyante': (t) => { const k = num(t, /réduction de \$([\d,]+)\$/), l = num(t, /mesure (?:en réalité )?\$([\d,]+)\$ cm/); return /en réalité/.test(t) ? k * l : l / k; },
  'Rapport de longueurs sur un dessin en perspective': (t) => { const l = num(t, /mesure \$([\d,]+)\$ cm/), f = /dfrac\{(\d+)\}\{(\d+)\}/.exec(t); return f ? l * f[1] / f[2] : l / 2; },
  'Vrai ou faux : la perspective cavalière': (t, d, svg, q) => {
    [FA, FK] = [Number(t.match(/inclinées à \$(\d+)/)[1]), Number(t.match(/réduction est \$([\d{},]+)\$/)[1].replace('{,}', '.'))];
    const veut = /est \*\*vraie\*\*/.test(t), l = q.options.filter((o) => { const L = LEMMES.filter(([re]) => re.test(o)); if (L.length !== 1) throw new Error(`affirmation reconnue ${L.length} fois : ${o}`); return L[0][1]() === veut; });
    [FA, FK] = [45, 0.5];
    if (l.length !== 1) throw new Error(`${l.length} affirmations conviennent`); return l[0];
  },
  'Section d\'un cylindre par un plan contenant l\'axe': (t, d) => { const r = /Diamètre/.test(d) ? num(d, /Diamètre : (\d+)/) / 2 : num(d, /Rayon : (\d+)/), h = num(d, /hauteur : (\d+)/); return lacets([[-r, 0], [r, 0], [r, h], [-r, h]]); },

  'Côté d\'un polygone régulier': (t, d) => { const P = polygone(cotes(d), { r: num(d, /OA = (\d+)/) }); return auDixieme(dist(P[0], P[1])); },
  'Apothème d\'un polygone régulier': (t, d) => { const P = polygone(cotes(d), /OA =/.test(d) ? { r: num(d, /OA = (\d+)/) } : { c: num(d, /AB = (\d+)/) }); return auDixieme(Math.hypot((P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2)); },
  'Angle entre deux côtés d\'un polygone régulier': (t) => {
    if (!/forment un angle de/.test(t)) return Math.round(interieur(cotes(t)) * 1e6) / 1e6;
    const a = num(t, /angle de \$(\d+)/); for (let n = 3; n < 100; n++) if (Math.abs(interieur(n) - a) < 1e-6) return n; return null;
  },
  'Reconnaître la transformation d\'un motif': (t, d, svg) => {
    const [P, Q] = surQuadrillage(svg), cst = (f) => { const v = P.map((p, i) => f(p, Q[i])); return Math.max(...v) - Math.min(...v) < 0.05; };
    const [dit1, dit2] = d.split('Motif 2').map((s) => [...s.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]));
    [[P, dit1], [Q, dit2]].forEach(([A, B]) => { if (!A.every((p, i) => dist(moins(p, P[0]), moins(B[i], dit1[0])) < 0.05)) throw new Error('description et figure différentes'); });
    const gx = cst((p, q) => q[0] - p[0]), gy = cst((p, q) => q[1] - p[1]), sx = cst((p, q) => q[0] + p[0]), sy = cst((p, q) => q[1] + p[1]);
    const ok = [gx && gy && 'Une translation', sx && gy && 'Une symétrie d\'axe vertical', gx && sy && 'Une symétrie d\'axe horizontal', sx && sy && 'Une symétrie centrale'].filter(Boolean);
    // le motif ne doit avoir aucune symétrie : une seule des quatre transformations convient aussi sans l'ordre des sommets
    const c = (X, i) => X.reduce((s, p) => s + p[i], 0) / X.length, C = X => X.map((p) => [p[0] - c(X, 0), p[1] - c(X, 1)]), libres = [[1, 1], [-1, 1], [1, -1], [-1, -1]].filter(([a, b]) => memes(C(P).map(([x, y]) => [a * x, b * y]), C(Q)));
    if (ok.length !== 1 || libres.length !== 1) throw new Error('transformation non unique');
    return ok[0];
  },
  'Frise à motifs alternés': (t, d, svg) => {
    const F = surQuadrillage(svg).map((P) => ({ x: Math.min(...P.map((p) => p[0])), P })).sort((a, b) => a.x - b.x), [, a, b] = d.split('graduations').map((s) => nums(s.split(';')[0]));
    const D = [...a.map((x) => ({ x, s: 0 })), ...b.map((x) => ({ x, s: 1 }))].sort((u, v) => u.x - v.x);
    const f = decalage(F, (m, n, k) => memes(m.P.map(([x, y]) => [x + k, y]), n.P)), g = decalage(D, (m, n) => m.s === n.s);
    if (f !== g || F.length !== D.length || !F.every((m, i) => Math.abs(m.x - D[i].x) < 0.1)) throw new Error('description et figure différentes');
    return f;
  },
  'Distance entre deux points de l\'espace': (t) => { const P = [...t.matchAll(/\((-?\d+) ; (-?\d+) ; (-?\d+)\)/g)].map((m) => m.slice(1).map(Number)); return dist(P[0], P[1]); },
  'Placer un point sur un quadrillage en perspective': (t, d) => { const P = ['I', 'J', 'K'].map((k) => new RegExp(`${k}\\((\\d+) ; (\\d+)\\)`).exec(d).slice(1).map(Number)), M = /coordonnées \$\((\d+) ; (\d+) ; (\d+)\)/.exec(t).slice(1).map(Number); return [0, 1].map((i) => M.reduce((s, m, k) => s + m * P[k][i], 0)); },
  'Section d\'un cylindre par un plan parallèle à l\'axe': (t, d) => { const [r, h, e] = nums(d), c = 2 * r * Math.sin(Math.acos(e / r)); return /aire/.test(t.split('rectangle.')[1]) ? c * h : c; },
  'Section du cube par deux arêtes opposées': (t, d) => { const a = num(d, /arête (\d+)/), S = /quadrilatère (\w{4})/.exec(d)[1].split('').map((l) => sommet(l, a)), C = couper(a, S[0], S[1], S[2]); if (C.n !== 4 || !contient(C, S[3])) throw new Error('section fausse'); return /aire/.test(t) ? C.aire : C.perimetre; },
  'Nombre de motifs d\'un pavage': (t) => {
    if (/rectangulaire/.test(t)) { const [L, l, a, b] = nums(t.replace(/\$/g, '')); if (L % a || l % b) throw new Error('pavage impossible'); return L * l / (a * b / 2); }
    if (/hexagone/.test(t)) return lacets(polygone(6, { c: num(t, /régulier de côté \$(\d+)\$/) })) / lacets(polygone(3, { c: num(t, /équilatéraux de côté \$(\d+)\$/) }));
    const [p, q] = [num(t, /côtés de \$(\d+)\$/), num(t, /cm et \$(\d+)\$/)], c = num(t, /équilatéraux de côté \$(\d+)\$/); if (p % c || q % c) throw new Error('pavage impossible');
    return p * q * Math.sin(rad(60)) / lacets(polygone(3, { c }));
  },

  'Aire exacte d\'un polygone régulier': (t, d) => lacets(polygone(cotes(d), /OA =/.test(d) ? { r: num(d, /OA = (\d+)/) } : { c: num(d, /AB = (\d+)/) })),
  'Polygones réguliers autour d\'un point': (t, d) => { const k = nums(d.split('côtés :')[1]).filter((x) => x > 2), reste = 360 - k.reduce((s, n) => s + interieur(n), 0); for (let n = 3; n < 100; n++) if (Math.abs(interieur(n) - reste) < 1e-6) return n; return null; },
  'Section triangulaire du cube': (t, d) => {
    const a = num(d, /arête (\d+)/), l = num(d, /P = (\d+) cm/), S = [...d.matchAll(/[MNP] est sur \[(\w\w)\]/g)].map((m) => surArete(m[1], l, a)), C = couper(a, ...S);
    if (l >= a || C.n !== 3 || !S.every((p) => contient(C, p))) throw new Error('section fausse'); return /aire exacte/.test(t) ? C.aire : C.perimetre;
  },
  'Grand axe d\'une section de cylindre': (t, d) => { const r = num(d, /rayon (\d+)/), [z1, z2] = [num(d, /hauteur (\d+) cm\. Q/), num(d, /à la hauteur (\d+) cm\.$/)], P = (a) => [r * Math.cos(a), r * Math.sin(a), (z1 + z2) / 2 + (z2 - z1) / 2 * Math.cos(a)]; let m = 0; for (let i = 0; i < 360; i++) m = Math.max(m, dist(P(rad(i / 2)), P(rad(i / 2 + 180)))); return Math.round(m * 1e9) / 1e9; },
  'Raccorder un segment à un cercle': (t, d) => { const r = num(d, /OT = (\d+)/); return /OM =/.test(d) ? r * Math.tan(Math.acos(r / num(d, /OM = (\d+)/))) : r / Math.cos(Math.atan(num(d, /MT = (\d+)/) / r)); },
  'Distance entre deux points d\'un cube': (t, d, svg) => { const a = num(d, /arête (\d+)/), M = milieu(/M est le milieu de \[(\w\w)\]/.exec(d)[1], a), n = /N est le milieu de \[(\w\w)\]/.exec(d); const P = n ? milieu(n[1], a) : sommet(/segment \[M(\w)\]/.exec(d)[1], a), vu = [[0, a], [1, 0], [2, a]].some(([i, v]) => M[i] === v && P[i] === v); // face de droite, avant ou dessus
    if (/<line[^>]*fig-rouge[^>]*dasharray/.test(svg) === vu) throw new Error('trait plein ou tirets'); return dist(M, P); },
  'Longueur d\'une frise d\'arcs': (t, d, svg) => { const n = num(t, /formée de \$(\d+)\$/), r = num(t, /diamètre \$(\d+)\$/) / 2, vus = (svg.match(/ A /g) || []).length; if (vus !== num(d, /montre (\d+)/) || (vus < n) !== /ne montre que les/.test(t)) throw new Error('nombre de demi-cercles dessinés'); return n * Math.PI * r; },

  'Section hexagonale du cube': (t, d) => {
    const a = num(d, /arête (\d+)/), S = [...d.split('milieux')[1].matchAll(/\[(\w\w)\]/g)].map((m) => milieu(m[1], a)), C = couper(a, S[0], S[1], S[2]);
    const cote = dist(S[0], S[1]), R = dist(S[0], [a / 2, a / 2, a / 2]);
    if (C.n !== 6 || !S.every((p, i) => contient(C, p) && Math.abs(dist(p, S[(i + 1) % 6]) - cote) < 1e-9 && Math.abs(dist(p, [a / 2, a / 2, a / 2]) - R) < 1e-9)) throw new Error('hexagone non régulier');
    return /son aire exacte/.test(t) ? C.aire : C.perimetre;
  },
  'Section du cube en trapèze': (t, d) => { const a = num(d, /arête (\d+)/); if (/À quelle distance/.test(t)) { const c = num(d, /AM = CN = (\d+)/), S = Array.from({ length: a - 1 }, (_, i) => i + 1).filter((x) => Math.abs(dist(sommet('A', a), surArete('FE', x, a)) - c) < 1e-9); if (S.length !== 1 || num(t, /mesurent \$(\d+)\$/) !== c) throw new Error('point M introuvable'); return S[0]; } const l = num(d, /FM = FN = (\d+)/), M = surArete('FE', l, a), Q = surArete('FG', l, a), C = couper(a, sommet('A', a), sommet('C', a), M); if (C.n !== 4 || !contient(C, Q)) throw new Error('section fausse'); return C.perimetre; },
  'Points d\'une ellipse sur les diagonales': (t, d) => { // cercle inscrit dans le carré : distance au centre rapportée à la demi-diagonale
    const D = num(d, /(?:AC|BD) = ([\d,]+) cm/), P = polygone(4, { c: 2 }), k = 1 / Math.hypot(...P[0]); return auDixieme(D / 2 * k);
  },
  'Inclinaison d\'un plan de coupe': (t, d) => { const [p, g] = [num(d, /petit axe (\d+)/), num(d, /PQ = (\d+)/)], v = Math.atan2(Math.sqrt(g * g - p * p), p) * 180 / Math.PI; if (Math.abs(v % 1 - 0.5) < 0.01) throw new Error('arrondi ambigu'); return Math.round(v); },
  'Rosace à six pétales': (t, d) => {
    const r = num(d, /cercle de rayon (\d+)/), H = polygone(6, { r });
    if (/longueur totale/.test(t)) return 12 * r * rad(angle(moins([0, 0], H[0]), moins(H[1], H[0])));
    // un pétale est l'intersection des disques de centres H0 et H2 : aire par la méthode des trapèzes, en tranches selon la corde
    const e = dist(H[0], H[2]) / 2, y0 = Math.sqrt(r * r - e * e), n = 20000; let A = 0;
    for (let i = 0; i < n; i++) { const y = y0 * Math.sin(Math.PI * ((i + 0.5) / n - 0.5)); A += 2 * (Math.sqrt(r * r - y * y) - e) * y0 * Math.cos(Math.PI * ((i + 0.5) / n - 0.5)) * Math.PI / n; }
    return /hors des pétales/.test(t) ? Math.PI * r * r - 6 * A : 6 * A;
  },
  'Contour à coins arrondis': (t, d) => {
    const [a, b, r] = nums(d);
    if (/quatre coins/.test(t)) return tour([[0, 0], [a - 2 * r, 0], [a - 2 * r, b - 2 * r], [0, b - 2 * r]]) + 2 * Math.PI * r;
    let L = (a - r) + (b - r); const P = (i) => [r - r * Math.cos(rad(90 * i / 4000)), r - r * Math.sin(rad(90 * i / 4000))]; for (let i = 0; i < 4000; i++) L += dist(P(i), P(i + 1));
    return L;
  },
  'Chutes d\'une découpe dans un disque': (t, d) => { const r = num(d, /OA = (\d+)/); return Math.PI * r * r - lacets(polygone(cotes(d), { r })); }
};

// ---------------------------------------------------------------------------
// Contrôles communs
// ---------------------------------------------------------------------------
const katex = (texte, id, q) => {
  const sansSvg = String(texte).replace(/<svg[\s\S]*?<\/svg>/g, '');
  const reste = sansSvg.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => {
    const tex = a || b;
    try { kCtx.katex.renderToString(tex, { throwOnError: true, strict: (c) => (c === 'unknownSymbol' ? 'error' : 'ignore') }); } catch (e) { err(id, `KaTeX : ${tex}`, q); }
    if (/\d,\d/.test(tex.replace(/\{,\}/g, ''))) err(id, `virgule sans accolades : ${tex}`, q);
    if (/\d\.\d/.test(tex)) err(id, `point décimal : ${tex}`, q);
    return '';
  });
  if (reste.includes('$')) err(id, '« $ » orphelin', q);
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(sansSvg)) err(id, 'texte manquant ou « undefined »', q);
  if (/[^\s ( «][;:?!](?!\/)/.test(reste.replace(/<[^>]*>|\*+|https?:/g, '').replace(/[a-z]:[a-z]/g, '')) && /[a-zà-ÿ»][;:?!]/.test(reste.replace(/<[^>]*>|\*+/g, ''))) err(id, 'espace manquant avant « ; : ? ! »', q);
};
const figures = (texte, id, q) => (String(texte).match(/<svg[\s\S]*?<\/svg>/g) || []).forEach((svg) => {
  const label = (/aria-label="([^"]*)"/.exec(svg) || [])[1];
  if (!label || !/role="img"/.test(svg)) err(id, 'figure sans description', q);
  if (/\sid=|url\(#|\son[a-z]+=/.test(svg)) err(id, 'identifiant ou attribut interdit dans la figure', q);
  if (/\n\s*\n/.test(svg)) err(id, 'ligne vide dans la figure', q);
  if (/(?:fill|stroke)="(?!none|var\()/.test(svg)) err(id, 'couleur hors du thème', q);
  if (/undefined|NaN|null/.test(svg)) err(id, 'coordonnée absente dans la figure', q);
  const dits = new Set(nums(label).map(Math.abs));
  [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].forEach((m) => nums(m[1]).forEach((x) => { if (!dits.has(Math.abs(x)) && !/Deux motifs/.test(label)) err(id, `étiquette « ${m[1]} » absente de la description`, q); }));
  // tout ce qui est dessiné tient dans le cadre
  const [x0, y0, w, h] = /viewBox="([^"]*)"/.exec(svg)[1].split(' ').map(Number);
  [...svg.matchAll(/<(?:polygon|polyline) points="([^"]*)"/g)].forEach((m) => m[1].split(' ').forEach((p) => { const [x, y] = p.split(',').map(Number); if (x < x0 - 1 || y < y0 - 1 || x > x0 + w + 1 || y > y0 + h + 1) err(id, `point hors du cadre (${x} ; ${y})`, q); }));
  [...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"/g)].forEach((m) => { if (+m[1] < x0 + 3 || +m[2] < y0 + 8 || +m[1] > x0 + w - 3 || +m[2] > y0 + h) err(id, `étiquette hors du cadre (${m[1]} ; ${m[2]})`, q); });
});
const juste = (r) => r === true || !!(r && (r.isCorrect || r.correct));
const accepte = (saisie, q) => juste(ENGINE.validateAnswer(saisie, Object.assign({ chapterId: ID }, q)));

/** Réponse q.answer comparée à la valeur attendue */
const comparer = (attendu, reponse) => {
  if (typeof attendu === 'string') return attendu === reponse;
  if (Array.isArray(attendu)) return JSON.stringify(nums(reponse)) === JSON.stringify(attendu);
  return attendu !== null && Math.abs(valeur(reponse) - attendu) <= 2e-6 * Math.max(1, Math.abs(attendu));
};

// ---------------------------------------------------------------------------
// 1. Exercices générés
// ---------------------------------------------------------------------------
let total = 0;
const indices = new Map(); // gabarit d'indice -> titres
for (let tier = 1; tier <= 4; tier++) {
  const vus = new Map();
  for (let i = 0; i < N; i++) {
    let q;
    try { q = GEN._polishQuestion(GEN.generate1T8(tier)); } catch (e) { err(`palier ${tier}`, `exception : ${e.message}`); continue; }
    total++;
    const id = `palier ${tier} · ${q.title}`;
    if (!vus.has(q.title)) {
      vus.set(q.title, new Set());
      if (args.includes('--samples')) console.log(`\n### ${id}\n${q.statement.replace(/<svg[\s\S]*?aria-label="([^"]*)"[\s\S]*?<\/svg>/g, '[$1]').trim()}\n→ ${q.answer}\nindice 1 : ${q.hint1}\nindice 2 : ${q.hint2}\n${q.solution}`);
    }
    vus.get(q.title).add(q.statement);
    if (q.chapterId !== ID || q.tier !== tier) err(id, 'chapitre ou palier absent', q);
    [q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].forEach((t) => { if (typeof t !== 'string' || !t.trim()) err(id, 'champ vide', q); else katex(t, id, q); });
    figures(q.statement, id, q);
    if (ENGINE.formatSolutionWithInitialExpr(q.statement, q.solution) !== q.solution) err(id, 'corrigé modifié à l\'affichage', q);
    hintIssues(q).filter((h) => h.kind !== 'INDICE_NOMBRE_ETRANGER').forEach((h) => err(id, `${h.kind} ${h.msg}`, q));
    ['hint1', 'hint2'].forEach((f) => { const k = hintTemplate(q[f]); if (!indices.has(k)) indices.set(k, new Set()); indices.get(k).add(q.title); });
    if (!V[q.title]) { err(id, 'aucun vérificateur', q); continue; }
    const svg = (/<svg[\s\S]*?<\/svg>/.exec(q.statement) || [''])[0], label = (/aria-label="([^"]*)"/.exec(svg) || [])[1] || '';
    try {
      const attendu = V[q.title](q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), label, svg, q);
      if (!comparer(attendu, q.answer)) err(id, `réponse ${q.answer}, recalcul ${attendu}`, q);
    } catch (e) { err(id, `vérificateur : ${e.message}`, q); continue; }
    if (q.type === 'mcq') {
      if (new Set(q.options).size !== 4 || q.options[q.correctIndex] !== q.answer) err(id, 'QCM mal formé', q);
      if (!accepte(q.correctIndex, q) || accepte((q.correctIndex + 1) % 4, q)) err(id, 'QCM mal corrigé', q);
      continue;
    }
    if (!accepte(q.answer, q)) err(id, `réponse attendue refusée : ${q.answer}`, q);
    if (/^-?\d/.test(q.answer) && accepte(`${q.answer}+1`, q)) err(id, `réponse fausse acceptée : ${q.answer}+1`, q);
    if (/√|π/.test(q.answer)) {
      if (!accepte(q.answer.replace(/√(\d+)/g, 'sqrt($1)').replace(/π/g, 'pi'), q)) err(id, `écriture au clavier refusée : ${q.answer}`, q);
      if (accepte(String(Math.round(valeur(q.answer) * 1000) / 1000), q)) err(id, `valeur approchée acceptée : ${q.answer}`, q);
      const S = /^(\d+)([+-])(.+)$/.exec(q.answer);
      if (S && S[2] === '+' && !accepte(`${S[3]} + ${S[1]}`, q)) err(id, `ordre des termes refusé : ${q.answer}`, q);
    }
    if (/^\d+(?:,\d+)?$/.test(q.answer) && /cm²/.test(q.statement.split('</svg>').pop()) && !accepte(`${q.answer} cm²`, q)) err(id, 'unité cm² refusée', q);
    if (/^\d+(?:,\d+)?$/.test(q.answer) && /en centimètres/.test(q.statement) && !accepte(`${q.answer} cm`, q)) err(id, 'unité cm refusée', q);
    if (/en degrés/.test(q.statement) && !accepte(`${q.answer}°`, q)) err(id, 'unité ° refusée', q);
  }
  if (vus.size < 5) err(`palier ${tier}`, `seulement ${vus.size} familles`);
  if (N >= 300) for (const [titre, s] of vus) if (s.size < 10) err(`palier ${tier} · ${titre}`, `peu de variété : ${s.size} énoncés`);
  // Aiguillage du site : le repli générique trouve bien generate1T8
  const q = GEN.generateForChapter(ID, tier);
  if (!q || q.chapterId !== ID || !V[q.title]) err(`palier ${tier}`, 'generateForChapter ne passe pas par generate1T8');
}
Object.keys(V).forEach((t) => { if (N >= 300 && ![...indices.values()].some((s) => s.has(t))) err('vérificateurs', `titre jamais tiré : ${t}`); });
for (const [k, s] of indices) if (s.size > 1) err('indices', `même indice pour ${[...s].join(' / ')} : ${k}`);

// ---------------------------------------------------------------------------
// 2. Cours, exercices rédigés, fiches et devoirs
// ---------------------------------------------------------------------------
const cours = W.MATHS_COURSES[ID], exos = W.MATHS_EXERCISES[ID] || [], fiches = W.MATHS_WORKSHEETS[ID] || [], devoirs = W.MATHS_DS_BANK[ID] || [];
const parcourir = (o, id) => { if (typeof o === 'string') { katex(o, id); figures(o, id); } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => parcourir(o[k], `${id}.${(o[k] && o[k].id) || k}`)); };
parcourir(cours, 'cours'); parcourir(exos, 'exercices'); parcourir(fiches, 'fiches'); parcourir(devoirs, 'devoirs');
if (!cours || cours.objectives.length < 5 || cours.keyPoints.length < 6 || cours.methods.length < 4 || cours.traps.length < 4 || cours.flashcards.length < 12) err('cours', 'cours incomplet');
if (exos.length !== 12 || [1, 2, 3, 4].some((t) => exos.filter((e) => e.tier === t).length !== 3)) err('exercices', 'il faut trois exercices par palier');
if (fiches.length !== 2) err('fiches', 'il faut deux fiches');
if (devoirs.length < 12 || [1, 2, 3, 4].some((d) => devoirs.filter((e) => e.difficulty === d).length < 3)) err('devoirs', 'banque incomplète');
[['exercice', exos], ['devoir', devoirs]].forEach(([nom, L]) => { if (new Set(L.map((e) => e.id)).size !== L.length) err(nom, 'identifiant en double'); });
const vusIndices = new Set();
exos.forEach((e) => ['hint1', 'hint2'].forEach((h) => { if (vusIndices.has(e[h])) err(e.id, 'indice déjà utilisé', e); vusIndices.add(e[h]); }));

// Réponses des exercices rédigés, recalculées par coordonnées
const rayonDe = (n, c) => Math.hypot(...polygone(n, { c })[0]);
const pave = (a, b, c) => (l) => sommet(l).map((v, i) => v * [a, b, c][i]);
const goutte = (r, d) => { // contour et aire d'une goutte : tangentes issues de M, puis grand arc découpé en petits segments
  const t = Math.acos(r / d), n = 40000, P = [[d, 0]];
  for (let i = 0; i <= n; i++) { const a = t + (2 * Math.PI - 2 * t) * i / n; P.push([r * Math.cos(a), r * Math.sin(a)]); }
  return { contour: tour(P), aire: lacets(P), tangente: dist(P[0], P[1]), angle: t * 180 / Math.PI };
};
const zero = (f, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return a; };
const coupe = (c) => zero((x) => dist([x, 0], [0, x]) - dist([x, 0], [c - x, 0]), 0, c / 2); // coins coupés d'un carré
const boite = pave(8, 4, 8), coffret = pave(6, 2, 3), cyl = (r, z1, z2) => dist([-r, z1], [r, z2]);
const REPONSES = {
  '1T8-1': () => { const P = polygone(18, { r: 1 }); return Math.round(angle(P[0], P[1]) * 1e6) / 1e6; },
  '1T8-3': () => boite('F').map((v, i) => (v + boite('G')[i]) / 2),
  '1T8-4': () => auDixieme(dist(...polygone(8, { r: 10 }).slice(0, 2))),
  '1T8-5': () => Math.max(...'ABCDEFGH'.split('').flatMap((p) => 'ABCDEFGH'.split('').map((q) => dist(boite(p), boite(q))))),
  '1T8-7': () => couper(6, sommet('A', 6), sommet('B', 6), sommet('G', 6)).aire,
  '1T8-8': () => auDixieme(goutte(5, 13).contour),
  '1T8-9': () => cyl(6, 6, 11),
  '1T8-10': () => couper(12, milieu('AB', 12), milieu('BC', 12), milieu('CG', 12)).aire,
  '1T8-11': () => auDixieme(coupe(80)),
  '1T8-12': () => couper(8, sommet('A', 8), sommet('C', 8), milieu('EF', 8)).aire
};
const QCM = { '1T8-2': 'Une symétrie d\'axe horizontal, puis une translation', '1T8-6': 'Un triangle' };
exos.forEach((e) => {
  hintIssues(e).filter((h) => h.kind !== 'INDICE_NOMBRE_ETRANGER').forEach((h) => err(e.id, `${h.kind} ${h.msg}`, e));
  if (ENGINE.formatSolutionWithInitialExpr(e.statement, e.solution) !== e.solution) err(e.id, 'corrigé modifié à l\'affichage', e);
  if (e.type === 'mcq') {
    if (e.options[e.correctIndex] !== QCM[e.id] || e.answer !== QCM[e.id]) err(e.id, 'bonne option inattendue', e);
    if (new Set(e.options).size !== e.options.length || !accepte(e.correctIndex, e) || accepte((e.correctIndex + 1) % 4, e)) err(e.id, 'QCM mal formé', e);
    return;
  }
  const attendu = REPONSES[e.id] ? REPONSES[e.id]() : null;
  if (!comparer(attendu, e.answer)) err(e.id, `réponse ${e.answer}, recalcul ${attendu}`, e);
  if (!accepte(e.answer, e) || accepte(`${e.answer}1`, e)) err(e.id, `réponse mal corrigée : ${e.answer}`, e);
});

// Résultats des fiches et des devoirs : [texte présent dans le corrigé, valeur recalculée, décimales affichées ou null si exact]
const hexagone = (a) => couper(a, milieu('AB', a), milieu('BC', a), milieu('CG', a)), trapeze = couper(4, sommet('A', 4), sommet('C', 4), milieu('EF', 4)), beg = couper(10, sommet('B', 10), sommet('E', 10), sommet('G', 10)), bche = couper(5, sommet('B', 5), sommet('C', 5), sommet('H', 5));
const pent = polygone(5, { r: 5 }), rosace = V['Rosace à six pétales'], deg = (o, a) => Math.atan(o / a) * 180 / Math.PI, x60 = coupe(60);
const RESULTATS = {
  '1T8-fiche_plan': [['72^\\circ', angle(pent[0], pent[1]), 6], ['5{,}9', dist(pent[0], pent[1]), 1], ['4{,}0', Math.hypot((pent[0][0] + pent[1][0]) / 2, (pent[0][1] + pent[1][1]) / 2), 1], ['29{,}4', tour(pent), 1], ['59{,}4', lacets(pent), 1], ['29{,}5', (14 * 4 + 3) * 0.5, 6], ['135^\\circ', interieur(8), 6], ['= 108$', interieur(5), 6], ['20 + 6\\pi', 20 + 6 * Math.PI, null], ['38{,}8', 20 + 6 * Math.PI, 1], ['60 + 9\\pi', 60 + 9 * Math.PI, null], ['88{,}3', 60 + 9 * Math.PI, 1]],
  '1T8-fiche_espace': [['= 7$', dist(coffret('A'), coffret('G')), 6], ['\\sqrt{22}', dist(coffret('A'), [3, 2, 3]), null], ['4{,}7', dist(coffret('A'), [3, 2, 3]), 1], ['10\\sqrt{2}', beg.perimetre / 3, null], ['50\\sqrt{3}', beg.aire, null], ['86{,}6', beg.aire, 1], ['= 15$', cyl(6, 5, 14), 6], ['37^\\circ', deg(9, 12), 0], ['45\\pi', Math.PI * 6 * cyl(6, 5, 14) / 2, null]],
  '1T8-ds-01': [['60^\\circ', angle(...polygone(6, { r: 1 }).slice(0, 2)), 6], ['= 24$', tour(polygone(6, { c: 4 })), 6]],
  '1T8-ds-02': [['= 3$', lacets([[0, 0], [3, 0], [0, 2]]), 6], ['= 60$', 20 * lacets([[0, 0], [3, 0], [0, 2]]), 6]],
  '1T8-ds-03': [['4\\sqrt{6}', dist([4, 0, 0], boite('G')), null], ['9{,}8', dist([4, 0, 0], boite('G')), 1]],
  '1T8-ds-04': [['= 3$', 5 * 0.6, 6], ['1{,}5', 5 * 0.6 / 2, 6]],
  '1T8-ds-05': [['30{,}2', Math.sqrt(rayonDe(8, 25) ** 2 - 12.5 ** 2), 1], ['3\\,018', lacets(polygone(8, { c: 25 })), 0], ['= 200$', tour(polygone(8, { c: 25 })), 6]],
  '1T8-ds-06': [['120^\\circ', interieur(6), 6], ['25\\sqrt{3}', lacets(polygone(3, { c: 10 })), null], ['150\\sqrt{3}', lacets(polygone(6, { c: 10 })), null], ['259{,}8', lacets(polygone(6, { c: 10 })), 1], ['0{,}75', lacets(polygone(6, { c: 10 })) / (lacets(polygone(6, { c: 10 })) + 2 * lacets(polygone(3, { c: 10 }))), 6]],
  '1T8-ds-07': [['5\\sqrt{2}', dist(sommet('B', 5), sommet('E', 5)), null], ['10 + 10\\sqrt{2}', bche.perimetre, null], ['24{,}1', bche.perimetre, 1], ['25\\sqrt{2}', bche.aire, null], ['35{,}4', bche.aire, 1]],
  '1T8-ds-08': [['= 15$', goutte(8, 17).tangente, 6], ['28^\\circ', 90 - goutte(8, 17).angle, 0]],
  '1T8-ds-09': [['= 640$', 40 * 2 * zero((x) => Math.hypot(6, x) - 10, 0, 10), 6], ['= 29$', cyl(10, 8, 29), 6], ['46^\\circ', deg(21, 20), 0]],
  '1T8-ds-10': [['4\\sqrt{2}', dist([0, 0], [4, 4]), null], ['4{,}0', 5.6 * 4 / dist([0, 0], [4, 4]), 1], ['2{,}1', 2.95 * 4 / dist([0, 0], [4, 4]), 1]],
  '1T8-ds-11': [['24\\pi', rosace('longueur totale', 'cercle de rayon 6'), null], ['9\\sqrt{3}', lacets(polygone(3, { c: 6 })), null], ['6\\pi', Math.PI * 36 / 6, null], ['12\\pi - 18\\sqrt{3}', rosace('', 'cercle de rayon 6') / 6, null], ['72\\pi - 108\\sqrt{3}', rosace('', 'cercle de rayon 6'), null], ['39{,}1', rosace('', 'cercle de rayon 6'), 1]],
  '1T8-ds-12': [['= 9$', dist([0, 0, 0], [4, 4, 7]), 6], ['= 9$', dist([8, 0, 0], [4, 4, 7]), 6], ['= 36$', ['A', 'B', 'C', 'D'].reduce((s, l) => s + dist(sommet(l, 8), [4, 4, 7]), 0), 6], ['\\sqrt{65}', dist([4, 0, 0], [4, 4, 7]), null], ['4\\sqrt{65}', Math.hypot(...vect([8, 0, 0], [4, 4, 7])) / 2, null], ['32{,}2', Math.hypot(...vect([8, 0, 0], [4, 4, 7])) / 2, 1], ['4\\sqrt{2}', dist([2, 2, 3.5], [6, 6, 3.5]), null], ['8\\sqrt{2}', dist([0, 0, 0], [8, 8, 0]), null]],
  '1T8-ds-13': [['4\\sqrt{2}', dist(milieu('AB', 8), [4, 4, 4]), null], ['24\\sqrt{2}', hexagone(8).perimetre, null], ['48\\sqrt{3}', hexagone(8).aire, null], ['83{,}1', hexagone(8).aire, 1], ['1{,}30', hexagone(8).aire / 64, 2]],
  '1T8-ds-14': [['17{,}6', x60, 1], ['617{,}7', 2 * x60 * x60, 1], ['17{,}2', 100 * 2 * x60 * x60 / 3600, 1]],
  '1T8-ds-15': [['2\\sqrt{5}', dist(sommet('A', 4), milieu('EF', 4)), null], ['2\\sqrt{2}', dist(milieu('EF', 4), milieu('FG', 4)), null], ['3\\sqrt{2}', dist(milieu('AC', 4), milieu('EF', 4).map((v, i) => (v + milieu('FG', 4)[i]) / 2)), null], ['= 18$', trapeze.aire, 6], ['4{,}2', 3 * Math.SQRT2, 1], ['1{,}4', Math.SQRT2, 1]],
  '1T8-ds-16': [['60^\\circ', goutte(6, 12).angle, 6], ['6\\sqrt{3}', goutte(6, 12).tangente, null], ['12\\sqrt{3} + 8\\pi', goutte(6, 12).contour, null], ['45{,}9', goutte(6, 12).contour, 1], ['36\\sqrt{3} + 24\\pi', goutte(6, 12).aire, null], ['137{,}8', goutte(6, 12).aire, 1]]
};
const enTexte = (tex) => tex.replace(/^=|\$|\^\\circ|\\,/g, '').replace(/\{,\}/g, ',').replace(/\\sqrt\{(\d+)\}/g, '√$1').replace(/\\pi/g, 'π').trim();
fiches.concat(devoirs).forEach((d) => {
  if (!RESULTATS[d.id]) err(d.id, 'aucun résultat recalculé');
  (RESULTATS[d.id] || []).forEach(([tex, v, dec]) => {
    if (!d.solution.includes(tex)) err(d.id, `« ${tex} » absent du corrigé`);
    const lu = valeur(enTexte(tex)), ecart = dec === null || dec === 6 ? 1e-5 * Math.max(1, Math.abs(v)) : 0.5 * 10 ** -dec;
    if (Math.abs(lu - v) > ecart) err(d.id, `${tex} écrit, ${v} recalculé`);
  });
});

console.log(`Chapitre ${ID} : ${total} exercices générés recalculés, ${(W.MATHS_EXERCISES[ID] || []).length} exercices rédigés, ${(W.MATHS_DS_BANK[ID] || []).length} exercices de devoir.`);
if (errors.size) {
  [...errors.values()].forEach((e) => console.log(`✗ ${e.msg} (${e.n} fois)${e.q ? `\n    ${String(e.q.statement).replace(/<svg[\s\S]*?aria-label="([^"]*)"[\s\S]*?<\/svg>/g, '[$1]').replace(/\n+/g, ' | ').slice(0, 420)}` : ''}`));
  process.exit(1);
}
console.log('✓ Tout est cohérent.');

#!/usr/bin/env node
/**
 * Recalcul indépendant des sujets du CRPE (js/data/sujets/crpe.js) : node scripts/tests/sujets_verify_crpe.js
 *
 * Chaque résultat est recalculé à partir des données de l'énoncé, puis cherché dans le corrigé de la même partie.
 * Les scripts Scratch des énoncés sont exécutés par un petit interprète. Les figures à l'échelle sont mesurées.
 */
'use strict';
const { loadSujets } = require('../sujets_pages.js');
const sujets = Object.fromEntries(loadSujets().filter((s) => s.level === 'crpe').map((s) => [s.id, s]));
const errors = [];
let tests = 0;
const ok = (c, m) => { tests++; if (!c) errors.push(m); };
const proche = (a, b, m, e = 1e-9) => ok(Math.abs(a - b) <= e, `${m} : ${a} au lieu de ${b}`);
const arr = (x, d = 0) => (Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-9) / 10 ** d).toFixed(d);
/** Écriture normalisée : virgule simple, sans séparateur de milliers ni espace fine. */
const norme = (s) => s.replace(/\{,\}/g, ',').replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/\u00a0/g, ' ');
const partie = (id, i) => sujets[id].parties[i - 1];
/** Les nombres attendus figurent dans le corrigé (ou l'énoncé) de l'exercice i. */
function dit(id, i, attendus, champ = 'corrige') {
  const t = norme(partie(id, i)[champ]);
  for (const a of attendus) {
    const s = String(a).replace('.', ',');
    ok(new RegExp(`(?<![\\d,])${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\d]|,\\d)`).test(t), `${id}, exercice ${i} : « ${s} » absent (${champ})`);
  }
}
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const deg = (x) => x * 180 / Math.PI;

/** Interprète minimal des scripts Scratch du site (imbrication par quatre espaces). */
function executer(code) {
  const lignes = code.split('\n').filter((l) => l.trim()).map((l) => ({ n: l.match(/^ */)[0].length / 4, t: l.trim() }));
  const v = {}; const e = { x: 0, y: 0, cap: 0, long: 0, dits: [], segments: [], pas: 0 };
  const val = (s) => {
    const js = s.replace(/[a-zà-ÿ]+/gi, (m) => { if (!(m in v)) throw new Error(`variable inconnue ${m}`); return `(${v[m]})`; });
    if (!/^[\d\s.()+\-*/<>=]+$/.test(js)) throw new Error(`expression ${s}`);
    return Function(`return (${js});`)();
  };
  function bloc(i, niv) {
    while (i < lignes.length && lignes[i].n >= niv) {
      if (++e.pas > 1e5) throw new Error('boucle sans fin');
      const t = lignes[i].t; let m, fin = i + 1;
      while (fin < lignes.length && lignes[fin].n > niv) fin++;
      if (/^(quand|effacer|stylo)/.test(t)) { /* sans effet sur le calcul */ }
      else if ((m = t.match(/^s'orienter à \(?(-?\d+)\)?$/))) e.cap = 90 - m[1];
      else if ((m = t.match(/^mettre (\S+) à (.+)$/))) v[m[1]] = val(m[2]);
      else if ((m = t.match(/^ajouter (.+) à (\S+)$/))) v[m[2]] += val(m[1]);
      else if ((m = t.match(/^avancer de (.+) pas$/))) {
        const d = val(m[1]), a = e.cap * Math.PI / 180, x = e.x + d * Math.cos(a), y = e.y + d * Math.sin(a);
        e.segments.push([[e.x, e.y], [x, y]]); e.x = x; e.y = y; e.long += d;
      } else if ((m = t.match(/^tourner à (gauche|droite) de (.+) degrés$/))) e.cap += (m[1] === 'gauche' ? 1 : -1) * val(m[2]);
      else if ((m = t.match(/^dire (.+)$/))) e.dits.push(val(m[1]));
      else if ((m = t.match(/^répéter (\d+) fois$/))) { for (let k = 0; k < +m[1]; k++) bloc(i + 1, niv + 1); }
      else if ((m = t.match(/^répéter jusqu'à ce que (.+)$/))) { while (!val(m[1])) bloc(i + 1, niv + 1); }
      else throw new Error(`instruction inconnue : ${t}`);
      i = fin;
    }
  }
  bloc(0, 0);
  return { ...e, v };
}
const scripts = (id, i) => [...partie(id, i).enonce.matchAll(/```scratch\n([\s\S]*?)```/g)].map((m) => m[1]);

/** Barème : le total des questions est celui de l'exercice. */
for (const s of Object.values(sujets)) s.parties.forEach((p, i) => {
  const nq = new Set([...p.enonce.matchAll(/^\*\*(\d+)\./gm)].map((m) => m[1])).size;
  const tot = p.bareme.reduce((a, b) => { const m = b.match(/^(.*?) : ([\d,]+) points?/); return a + +m[2].replace(',', '.') * (/^Chaque/.test(m[1]) ? nq : 1); }, 0);
  proche(tot, p.points, `${s.id}, exercice ${i + 1}, barème`);
});
const minutes = (d) => +(d.match(/(\d+) min/) || [0, 0])[1];
for (const [id, max] of [['crpe-bac3-1', 120], ['crpe-bac3-2', 120], ['crpe-bac3-3', 120], ['crpe-bac5-1', 180], ['crpe-bac5-2', 180]]) {
  const t = sujets[id].parties.reduce((a, p) => a + minutes(p.duree), 0);
  ok(t <= max && t >= max - 10, `${id} : durée conseillée ${t} min`);
}

// ===== crpe-bac3-1 =====
{
  const id = 'crpe-bac3-1';
  const sol = []; for (let g = 0; g <= 42; g++) if (8 * (42 - g) + 13 * g === 421) sol.push(g);
  ok(sol.length === 1 && sol[0] === 17, 'paniers'); dit(id, 1, [17, 25, 421]);
  const parts = [3, 5, 2].map((k) => k * 4.5 / 10); dit(id, 1, parts.map((x) => +x.toFixed(4)));
  proche(13 * 1.08 * 0.92, 12.9168, 'remise'); dit(id, 1, ['12,9168', '12,92', arr(13 * 1.08, 2)]);
  const bus = 421 * 2 / 5, livres = (421 - bus) / 4, reste = 421 - bus - livres;
  proche(reste, 421 * 9 / 20, 'reste'); dit(id, 1, [arr(bus, 2), arr(421 - bus, 2), arr(livres, 2), arr(reste, 2)]);

  // Motif : bâtonnets distincts comptés sur le dessin
  const motif = (n) => { const S = new Set(); for (let i = 0; i < n; i++) { S.add(`h0${i}`); S.add(`h1${i}`); S.add(`d${i}`); S.add(`v${i}`); S.add(`v${i + 1}`); } return S.size; };
  for (let k = 1; k <= 200; k++) ok(motif(k) === 4 * k + 1, `motif ${k}`);
  dit(id, 2, [motif(4), motif(5), motif(10), motif(20), motif(37)]);
  ok(motif(37) <= 150 && motif(38) > 150 && 150 - motif(37) === 1 && motif(20) !== 2 * motif(10), 'étape 37');
  const svg = partie(id, 2).enonce.match(/<svg[\s\S]*?<\/svg>/)[0], traits = [...svg.matchAll(/<line /g)].length;
  ok(traits === (2 + 2 + 1) + (2 + 3 + 2) + (2 + 4 + 3), 'figure du motif'); // deux longs traits horizontaux par étape, verticales, diagonales

  proche(0.3 / 0.05, 6, 'rampe');
  const AC = Math.hypot(6.4, 0.3); dit(id, 3, [arr(AC, 2), arr(deg(Math.atan(0.3 / 6.4)), 1), +(0.3 / 6.4).toFixed(9), +(0.3 * 4.8 / 6.4).toFixed(9), arr(30 * 4.8 / 6.4, 1)]);
  const V = 6.4 * 0.3 / 2 * 1.4; proche(V, 1.344, 'béton'); dit(id, 3, [arr(V, 3), arr(V * 2400, 1), arr(V * 2.4, 1), 640 / 50, 30 / 50]);

  ok((6 + 12) % 12 !== 0, 'A1'); proche(7 / 40, 0.175, 'A2'); proche(1.1 ** 2, 1.21, 'A3');
  proche(Math.hypot(3, 2), Math.sqrt(13), 'A4');
  const T = partie(id, 4).corrige.match(/polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  proche(d(T[0], T[2]), d(T[1], T[3]), 'diagonales du trapèze', 0.05); ok(d(T[0], T[1]) !== d(T[2], T[3]), 'pas un rectangle');

  const e = executer(scripts(id, 5)[0]); proche(e.long, 280, 'escalier'); proche(e.x, 140, 'x', 1e-6); proche(e.y, 140, 'y', 1e-6);
  dit(id, 5, [280, arr(Math.hypot(e.x, e.y))]);
}

// ===== crpe-bac3-2 =====
{
  const id = 'crpe-bac3-2';
  const f = (x) => 0.25 * x + 8, g = (x) => 0.19 * x + 20;
  dit(id, 1, [arr(f(150), 2), arr(g(150), 2), 248, 180, 310, arr(f(310), 2), arr(g(310), 2), arr(f(310) - g(310), 2)]);
  proche(f(248), 70, 'f(248)'); proche(f(200), g(200), 'f(200)=g(200)'); proche(f(200), 58, 'f(200)');
  for (let x = 0; x <= 1000; x++) ok((g(x) < f(x) - 1e-9) === (x > 200), `tarif ${x}`);
  proche(1.5 * 4 * 30, 180, 'radiateur');
  // Droites du graphique : mêmes valeurs que les fonctions, échelle retrouvée sur les axes
  const L = [...partie(id, 1).enonce.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="var\(--fig-(bleu|rouge)/g)].map((m) => [...m.slice(1, 5).map(Number), m[5]]);
  ok(L.length === 2, 'deux droites'); const Y = (y) => (240 - y) / 2, X = (x) => (x - 40) / 0.7;
  for (const [x1, y1, x2, y2, c] of L) { const h = c === 'bleu' ? f : g; proche(Y(y1), h(X(x1)), 'droite', 0.01); proche(Y(y2), h(X(x2)), 'droite', 0.01); }

  const J = ['R1', 'R2', 'R3', 'B1', 'B2']; let bb = 0, meme = 0;
  for (const a of J) for (const b of J) { if (a[0] === 'B' && b[0] === 'B') bb++; if (a[0] === b[0]) meme++; }
  ok(bb === 4 && meme === 13, 'jetons'); proche(300 * bb / 25, 48, 'lots'); proche(300 - 48 * 5, 60, 'bénéfice'); proche(57 / 300, 0.19, 'fréquence'); proche(bb / 25, 0.16, 'probabilité');
  dit(id, 2, [48, 240, 60, '0,19', '0,16']);

  proche(6 ** 2 + 4.5 ** 2, 7.5 ** 2, 'triangle');
  const B = [0, 0], C = [7.5, 0], xA = (36 - 20.25 + 56.25) / 15, A = [xA, Math.sqrt(36 - xA * xA)], M = [3.75, 0], D = [2 * M[0] - A[0], -A[1]];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), dot = (o, p, q) => (p[0] - o[0]) * (q[0] - o[0]) + (p[1] - o[1]) * (q[1] - o[1]);
  [dot(A, B, C), dot(B, A, D), dot(D, B, C), dot(C, A, D)].forEach((x) => proche(x, 0, 'rectangle'));
  proche(dist(A, M), 3.75, 'AM'); proche(A[1], 3.6, 'AH'); proche(3.75 * A[1] / 2, 6.75, 'aires'); dit(id, 3, ['56,25', '3,75', '13,5', '3,6', '6,75']);
  const P = partie(id, 3).corrige.match(/polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map((x) => x / 36)); // A, B, D, C
  proche(dist(P[0], P[1]), 6, 'figure AB', 0.01); proche(dist(P[0], P[3]), 4.5, 'figure AC', 0.01); proche(dist(P[1], P[3]), 7.5, 'figure BC', 0.01); proche(dot(P[0], P[1], P[3]), 0, 'figure angle', 0.01);

  ok(Math.floor(2345067 / 100) === 23450 && Math.floor(2345067 / 100) % 10 === 0, 'centaines'); ok(3 / 7 < 1 / 2 && 1 / 2 < 4 / 7, 'fraction');
  proche(240 / (120 / 60 + 120 / 40), 48, 'vitesse'); ok(executer(scripts(id, 4)[0]).dits[0] === 64, 'script 64');

  const pate = 2.5 * (1000 + 650 + 20 + 8); proche(pate, 4195, 'pâte'); ok(Math.floor(pate / 350) === 11 && pate % 350 === 345, 'pâtons');
  proche(350 * 0.82, 287, 'pain'); proche(2500 * (0.7 - 0.65), 125, 'eau'); ok(Math.floor((pate + 125) / 350) === 12, 'douzième'); dit(id, 5, [1678, 4195, 11, 345, 287, 1625, 1750, 125, 4320, 4200]);
}

// ===== crpe-bac3-3 =====
{
  const id = 'crpe-bac3-3', q = partie(id, 1).enonce;
  const rep = (k, l) => norme(q.split(new RegExp(`\\*\\*${k}\\.\\*\\*`))[1].match(new RegExp(`réponse ${l} : ([^\\n]+?) ?[;.](?:\\n|$)`))[1]).replace(/\$/g, '');
  const lettre = [...partie(id, 1).corrige.matchAll(/^\*\*(\d)\. Réponse ([A-D])/gm)].map((m) => m[2]);
  const attendu = [String(-(3 ** 2) + 2 * (-4) ** 2), '2 h 24 min', String(3 + 2 * 8), `${54 / 3} cm³`];
  attendu.forEach((a, k) => ['A', 'B', 'C', 'D'].forEach((l) => ok((rep(k + 1, l) === a) === (l === lettre[k]), `QCM ${k + 1}${l} : ${rep(k + 1, l)}`)));
  proche(2.4 * 60, 144, 'durée');

  const V = Math.PI * 0.36 * 1.5 * 1000; ok(Math.round(V) === 1696, 'citerne'); proche(45 * 0.012 * 1000 * 0.9, 486, 'pluie');
  ok(arr(0.486 / (Math.PI * 0.36), 2) === '0.43', 'niveau'); ok(Math.round(V / 8) === 212 && 212 === 3 * 60 + 32, 'vidange'); ok(Math.floor(V / 104) === 16, 'jours');
  dit(id, 2, [1696, 540, 486, '0,43', 212, 26, 104, arr(V / 104, 1), 1.5 ** 3, arr(V * 1.5 ** 3 / 1000, 1)]);

  const t = [8, 9, 10, 11, 12, 13], n = [2, 3, 6, 8, 7, 4], serie = t.flatMap((x, i) => Array(n[i]).fill(x));
  const som = serie.reduce((a, b) => a + b, 0); ok(serie.length === 30 && som === 327, 'haricots'); ok(serie[14] === 11 && serie[15] === 11, 'médiane');
  const en = norme(partie(id, 3).enonce); ok(en.includes('| ' + t.map((x) => `$${x}$`).join(' | ')) && en.includes('| ' + n.map((x) => `$${x}$`).join(' | ')), 'tableau');
  proche(som / 30, 10.9, 'moyenne'); proche((10.9 + 8.5) / 2, 9.7, 'moyenne des moyennes'); dit(id, 3, [som, '10,9', 24 * 8.5, som + 204, arr((som + 204) / 54, 2), arr((som + 204) / 54, 1), '9,7', 13 - 8]);

  const carres = []; for (let k = 1; k + 8 <= 31; k++) if (k % 7) carres.push(k);
  carres.forEach((k) => ok((k + 1) * (k + 7) - k * (k + 8) === 7, `carré ${k}`));
  const S = (k) => 4 * k + 16; ok(carres.filter((k) => S(k) === 84).join() === '17' && !carres.some((k) => S(k) === 70), 'sommes'); dit(id, 4, [17, 18, 24, 25, '13,5']);
  ok(carres.includes(9) && carres.includes(4), 'carrés cités'); for (const k of carres) proche(k + k + 8, S(k) / 2, 'diagonale');

  proche(24 / 6 * 4.5, 18, 'rivière'); proche(6 * 4.5 / 2 * 16, 24 * 18 / 2, 'aires'); dit(id, 5, [18, 16, '13,5', 216]);
  const [T1, T2] = [...partie(id, 5).enonce.matchAll(/polygon points="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map((x) => x / 8)));
  const [A, B, O] = T1, [, D, E] = T2; proche(B[1] - A[1], 18, 'figure AB', 0.01); proche(O[0] - B[0], 24, 'figure BO', 0.01); proche(D[0] - O[0], 6, 'figure OD', 0.01); proche(E[1] - D[1], 4.5, 'figure DE', 0.01);
  proche((O[0] - A[0]) * (E[1] - A[1]) - (O[1] - A[1]) * (E[0] - A[0]), 0, 'A, O, E alignés', 0.01);
}

// ===== crpe-bac5-1 =====
{
  const id = 'crpe-bac5-1';
  proche(Math.hypot(4.8, 3.6), 6, 'toit'); const u = 6 - 0.8, v = 14 - 0.8, fl = (x) => Math.floor(x + 1e-9);
  const pose = (a, b) => fl(u / a) * fl(v / b); ok(pose(1.75, 1.1) === 24 && pose(1.1, 1.75) === 28, 'panneaux');
  dit(id, 1, [arr(deg(Math.atan(0.75))), 24, 28, arr(u / 1.75, 2), arr(u / 1.1, 1), arr(v / 1.75, 1), arr(28 * 1.925, 1), arr(28 * 1.925 / 84, 2), arr(u * v, 2), arr(u * v / 1.925, 1)]);
  const P = [2050, 4480, 4320, 1640], C = [5600, 3900, 2100, 5900], sp = P.reduce((a, b) => a + b), sc = C.reduce((a, b) => a + b);
  P.forEach((p, i) => dit(id, 1, [p, C[i]], 'enonce'));
  const pc = P.map((p, i) => 100 * p / C[i]); dit(id, 1, [sp, sc, arr(100 * sp / sc, 1), ...pc.map((x) => arr(x, 1)), arr(pc.reduce((a, b) => a + b) / 4, 1)]);
  const Bn = (n) => 1700 * n - 16450; proche(23500 * 0.7, 16450, 'subvention');
  let a = 0; while (Bn(a) <= 0) a++; ok(a === 10, 'bilan'); let b = 0; while (Bn(b) <= 700 * b) b++; ok(b === 17, 'location'); dit(id, 1, [550, 1150, 12450, 11900, '16,45', arr(16450 / 1700, 1)]);
  ok(Bn(9) === -1150 && Bn(10) === 550 && Bn(17) === 12450, 'contrôles');

  for (let x = -50; x <= 50; x += 0.37) { proche((2 * x - 3) ** 2 - (x + 1) ** 2, (x - 4) * (3 * x - 2), 'identité', 1e-6); proche((x - 4) * (3 * x - 2), 3 * x * x - 14 * x + 8, 'développement', 1e-6); }
  let ent = 0; for (let x = -100; x <= 100; x++) if (Math.abs(x - 5) <= 2) ent++; ok(ent === 5, 'entiers'); ok(30 % 6 === 0 && 30 % 15 === 0 && 30 % 90, 'divisibilité');
  proche(Math.sqrt(50) - Math.sqrt(18) + Math.sqrt(8), 4 * Math.SQRT2, 'racines');

  proche(10000 / 16, 625, 'A4'); proche(21 * 29.7, 623.7, 'A4 réel'); ok(297 * 70 === 210 * 99 && 99 ** 2 === 9801 && 70 ** 2 * 2 === 9800, '99/70');
  dit(id, 3, [625, '623,7', '1,3', arr(100 * 1.3 / 625, 1), 9801, 9800, arr(12 * Math.SQRT2, 1), arr(100 * Math.SQRT2), '31,25', 2500]); proche(500 / 16 * 80, 2500, 'ramette');
  for (let p = 1; p <= 3000; p++) { if (!(p * p % 2) !== !(p % 2)) ok(false, 'parité'); const q = Math.round(p / Math.SQRT2); ok(p * p !== 2 * q * q, `racine de 2 : ${p}`); }

  const F = [50, 25, 75, 40], G = [50, 25, 40, 75, 120]; let meme = 0, sup = 0, un = 0;
  for (const x of F) for (const y of G) { if (x === y) meme++; if (x + y > 100) sup++; if (x + y === 100) un++; }
  ok(meme === 4 && sup === 9 && un === 3, `cartes ${meme} ${sup} ${un}`); proche(36 / 150, 0.24, 'fréquence');
  const lignes = norme(partie(id, 4).corrige).split('\n').filter((l) => /^\| \$\\frac/.test(l)).map((l) => l.split('|').slice(2, 7).map((c) => +c.replace(/[$* ]/g, '').replace(',', '.')));
  F.forEach((x, i) => G.forEach((y, j) => { proche(lignes[i][j], (x + y) / 100, `somme ${i} ${j}`); ok(/\*\*/.test(partie(id, 4).corrige.split('\n').filter((l) => /^\| \$\\frac/.test(l))[i].split('|')[j + 2]) === (x + y > 100), `gras ${i} ${j}`); }));

  const e = executer(scripts(id, 5)[0]); proche(e.long, 1540, 'carrés'); ok(e.segments.length === 28, 'sept carrés'); proche(Math.hypot(e.x, e.y), 0, 'retour', 1e-6); ok(e.cap % 360 === 0 && e.v.côté === 115, 'fin');
  const tri = executer(scripts(id, 5)[0].replace('répéter 4 fois', 'répéter 3 fois').replace('de 90 degrés', 'de 120 degrés')); proche(Math.hypot(tri.x, tri.y), 0, 'triangles', 1e-6); ok(tri.segments.length === 21, 'sept triangles');
  dit(id, 5, [7, 385, 1540, 115]); ok((partie(id, 5).corrige.match(/<polygon /g) || []).length === 7, 'figure des carrés');
}

// ===== crpe-bac5-2 =====
{
  const id = 'crpe-bac5-2';
  const m = 840 * 0.95, jus = m * 0.65, cuve = (Math.PI * 1600 * 90 + Math.PI * 1600 * 30 / 3);
  proche(cuve, 160000 * Math.PI, 'cuve', 1e-6); dit(id, 1, [arr(m), arr(jus, 1), arr(cuve), arr(cuve / 1000, 1), arr(jus - cuve / 1000), arr(jus / 0.75, 1), 691]); ok(cuve / 1000 < jus && Math.floor(jus / 0.75) === 691, 'bouteilles');
  ok(8 * 9 * 5 === 360 && 4 * 9 * 7 === 252 && pgcd(360, 252) === 36, 'pgcd');
  const lots = []; for (let k = 1; k <= 252; k++) if (360 % k === 0 && 252 % k === 0 && 612 / k >= 15 && 612 / k <= 40) lots.push(k); ok(lots.join() === '18,36', `lots ${lots}`); dit(id, 1, [17, 34, 51, 20, 14, 10, 7]);
  const b = (x, p) => (p - 1.15) * x - 330; let k = 0; while (b(k, 2.9) < -1e-9) k++; ok(k === 189, 'seuil'); proche(b(612, 2.9), 741, 'bénéfice', 1e-6);
  let j = 0; while (b(j, 2.61) < 741 - 1e-6) j++; ok(j === 734, 'baisse'); dit(id, 1, [189, 741, 1071, '2,61', '1,46', arr(1071 / 1.46, 1), 734, arr(100 * (1 - 1.46 / 1.75))]);

  const O = [0, 0], A = [-4, 0], B = [0, 3], C = [4, 0], I = [-2, 1.5], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  proche(d(A, B), 5, 'côté'); proche(d(O, I), 2.5, 'OI'); proche(d(I, A), 2.5, 'IA'); proche((I[0] - O[0]) * (C[1] - B[1]) - (I[1] - O[1]) * (C[0] - B[0]), 0, 'parallèles');
  proche(8 * 6 / 2 / 5, 4.8, 'hauteur'); dit(id, 2, [24, '4,8', arr(deg(Math.acos(0.8)), 2), arr(2 * deg(Math.acos(0.8)), 1), '2,5']);
  const L = partie(id, 2).corrige.match(/polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map((x) => x / 32));
  for (let i = 0; i < 4; i++) proche(d(L[i], L[(i + 1) % 4]), 5, 'figure, côté', 0.01); proche(d(L[0], L[2]), 8, 'figure, AC', 0.01); proche(d(L[1], L[3]), 6, 'figure, BD', 0.01);

  proche(21 / 280, 0.075, 'décimal'); proche(1.25 * 0.8, 1, 'évolutions'); ok(0.5 ** 2 < 0.5, 'carré'); proche(Math.SQRT2 * Math.sqrt(8), 4, 'produit');
  const PA = (x) => (x + 3) * x - 10, PB = (x) => 3 * x + 6; ok(PA(-4) === -6 && PB(-4) === -6 && PA(4) === 18 && PB(4) === 18 && PA(2) === 0 && PA(-5) === 0, 'programmes');
  for (let i = -4000; i <= 4000; i++) { const x = i / 100; proche(PA(x), (x - 2) * (x + 5), 'factorisation', 1e-8); if (Math.abs(Math.abs(x) - 4) > 1e-9) ok((PA(x) > PB(x)) === (x < -4 || x > 4), `inéquation ${x}`); }

  const eff = [118, 384, 371, 127]; ok(eff.reduce((a, c) => a + c) === 1000, 'effectifs'); dit(id, 5, eff, 'enonce'); const tot = eff.reduce((a, c, i) => a + c * i, 0); ok(tot === 1507, 'moyenne'); dit(id, 5, [1507, '1,507', '0,371', '0,375']);
  let deux = 0, un = 0; for (let i = 0; i < 8; i++) { const s = (i & 1) + (i >> 1 & 1) + (i >> 2); if (s === 2) deux++; if (s >= 1) un++; } ok(deux === 3 && un === 7, 'pièces');
}

if (errors.length) {
  console.error(`✖ sujets_verify_crpe : ${errors.length} écart(s)`);
  errors.slice(0, 40).forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`✔ sujets_verify_crpe : ${Object.keys(sujets).length} sujets, ${tests} vérifications`);

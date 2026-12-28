'use strict';
/** 5G7 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, "'");
const num = (s) => Number(String(s).replace(/\\,|[\s\u00a0\u202f]/g, '').replace('{,}', '.').replace(',', '.'));
const nombres = (s) => (s.match(/\d+(?:[.,]\d+)?/g) || []).map(num);
/** Côté, en millimètres, du carré qui sert d'unité d'aire */
const COTE = { mm: 1, cm: 10, dm: 100, m: 1000, a: 10000, ha: 100000, km: 1000000 };
const mm2 = (x, u) => x * COTE[u.replace('²', '')] ** 2;
const egal = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
/** Aire d'un polygone par la formule des lacets */
const lacets = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [z, t] = P[(i + 1) % P.length]; return s + x * t - z * y; }, 0)) / 2;
/** Valeur d'un calcul écrit en LaTeX : somme de produits, fraction, π et carré */
const valeur = (t) => {
  const s = t.replace(/\$/g, ''), f = s.match(/^\\dfrac\{(.*)\}\{(\d+)\}$/);
  if (f) return valeur(f[1]) / Number(f[2]);
  return s.split('+').reduce((u, x) => u + x.split('\\times').reduce((p, y) => { const z = y.trim(), c = z.match(/^(\d+)\^2$/); return p * (z === '\\pi' ? Math.PI : c ? c[1] * c[1] : Number(z)); }, 1), 0);
};
/** Aire sous une courbe, par tranches fines */
const tranches = (f, a, b, n = 200000) => { const d = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * d) * d; return s; };

module.exports = {
  // les dimensions sont d'abord converties en petite unité
  'Remplir un rectangle de petits carrés': (q) => { const [l, h] = nombres(label(q)); let n = 0; for (let i = 0; i < 10 * l; i++) n += 10 * h; return n; },
  'Choisir le bon calcul d\'une aire': (q) => {
    const t = label(q), n = nombres(t); let S;
    if (/^Disque/.test(t)) S = Math.PI * (/diamètre/.test(t) ? n[0] / 2 : n[0]) ** 2;
    else if (/rectangle/.test(t)) S = lacets([[0, 0], [n[0], 0], [0, n[1]]]);
    else { const [b, s, h] = n, d = Math.sqrt(s * s - h * h); S = lacets(/^Triangle/.test(t) ? [[0, 0], [b, 0], [d, h]] : [[0, 0], [b, 0], [b + d, h], [d, h]]); }
    return q.options.map((o) => egal(valeur(o), S));
  },
  'Aire ou périmètre ?': (q, o) => { const tour = /calculer un périmètre/.test(q.statement); return o.multi(q, (t) => /clôture|ruban|tour d'un lac|baguettes|guirlande|lignes/.test(t) === tour); },
  'Compter les carreaux et les demi-carreaux': (q) => lacets([...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]])),
  // intervalle plausible, en m²
  'Une aire plausible': (q) => {
    const quoi = q.statement.match(/\*\*(.*?)\*\*/)[1], B = { timbre: [2e-4, 2e-3], touche: [1e-4, 5e-4], A4: [0.05, 0.08], carte: [0.003, 0.009], téléphone: [0.006, 0.015], cahier: [0.02, 0.1], porte: [1.2, 2.2], 'ping-pong': [3, 5], basket: [300, 500], 'une chambre': [7, 30], classe: [40, 80], blé: [1e4, 5e5], Corse: [8e9, 9e9], Paris: [9e7, 1.2e8], département: [5e8, 1.5e10] };
    const k = /porte/.test(quoi) ? 'porte' : Object.keys(B).find((x) => quoi.includes(x));
    return q.options.map((t) => { const m = t.match(/^\$(.*)\$ (.*)$/), v = mm2(num(m[1]), m[2]) / 1e6; return v >= B[k][0] && v <= B[k][1]; });
  },
  'Retrouver une longueur à partir d\'une aire': (q, o) => { // recherche par essais
    const S = num(o.grab(q.statement, /est \$([^$]*)\$ cm²/)[1]), t = label(q), b = nombres(t)[0]; let h = 0;
    const aire = (y) => lacets(/^Triangle/.test(t) ? [[0, 0], [b, 0], [1, y]] : [[0, 0], [b, 0], [b + 1, y], [1, y]]);
    while (aire(h) < S - 1e-9) h += 0.5;
    return h;
  },
  'Égalités entre des aires': (q, o) => o.multi(q, (t) => { const m = t.match(/^\$([^$]*)\$ (\S+) \$= ([^$]*)\$ (\S+?)\.?$/); return egal(mm2(num(m[1]), m[2]), mm2(num(m[3]), m[4])); }),
  'Aire d\'une part de disque, avec π': (q) => {
    const t = label(q), n = nombres(t)[0], r = /diamètre/.test(t) ? n / 2 : n, quarts = /^Trois/.test(t) ? 3 : /^Quart/.test(t) ? 1 : /^Demi/.test(t) ? 2 : 4;
    const quart = tranches((x) => Math.sqrt(r * r - x * x), 0, r); return `${Math.round(quart * quarts / Math.PI * 1000) / 1000}π`;
  },
  'Carreler un sol': (q, o) => { // on pose les carreaux un par un
    const [, L, l, c] = o.grab(q.statement, /de \$([^$]*)\$ m sur \$([^$]*)\$ m\..*?carrés de \$(\d+)\$ cm/).map(num); let n = 0;
    for (let x = 0; x < Math.round(L * 100); x += c) for (let y = 0; y < Math.round(l * 100); y += c) n++;
    const b = q.statement.match(/boîtes de \$(\d+)\$/); if (!b) return n;
    let k = 0; while (n > 0) { n -= +b[1]; k++; } return k;
  },
  'Aire d\'une pièce en L': (q) => { const [W, w, H, h] = nombres(label(q)); return lacets([[0, 0], [W, 0], [W, h], [w, h], [w, H], [0, H]]); },
  'Bosses et creux': (q, o) => {
    const [, L, l, r] = o.grab(q.statement, /de \$(\d+)\$ cm sur \$(\d+)\$ cm, .*?rayon \$(\d+)\$ cm/).map(num), t = label(q);
    const d = (t.match(/bosse/g) || []).length - (t.match(/creux/g) || []).length, demi = tranches((x) => Math.sqrt(r * r - x * x), -r, r);
    return Math.round((L * l + d * demi) * 10) / 10;
  },
  'L\'enclos le plus grand possible': (q, o) => { const N = +o.grab(q.statement, /Avec \$(\d+)\$ m/)[1], mur = /\*\*trois\*\*/.test(q.statement); let M = 0; for (let x = 1; x < N; x++) for (let y = 1; y < N; y++) if ((mur ? 2 * x + y : 2 * x + 2 * y) === N) M = Math.max(M, x * y); return M; },
  'Le juste prix du grand modèle': (q, o) => { const [, d, p] = o.grab(q.statement, /de \$(\d+)\$ cm de diamètre à \$(\d+)\$ €/).map(num), D = +o.grab(q.statement, /un diamètre de \$(\d+)\$ cm/)[1], parCm2 = p / (Math.PI * d * d / 4); return Math.round(parCm2 * Math.PI * D * D / 4 * 1e4) / 1e4; },
  'La bordure autour d\'un rectangle': (q) => { // on compte les carrés de la bordure
    const t = label(q), [L, l, e] = nombres(t), dedans = /à l'intérieur/.test(t), W = dedans ? L : L + 2 * e, H = dedans ? l : l + 2 * e; let n = 0;
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (x < e || y < e || x >= W - e || y >= H - e) n++;
    return n;
  }
};

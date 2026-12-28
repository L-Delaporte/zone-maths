'use strict';
/** 6M1 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et figure), par une autre voie que le générateur. */
const MM = { km: 1e6, hm: 1e5, dam: 1e4, m: 1000, dm: 100, cm: 10, mm: 1 };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const dec = (s) => Number(String(s).replace(/\\,|[\s\u202f\u00a0]/g, '').replace(/\{,\}|,/g, '.'));
const net = (x) => Math.round(x * 1e6) / 1e6;
const NB = '([\\d\\\\{},]*\\d)';
/** Tailles possibles, en mètres */
const TAILLES = [[/stylo/, 0.1, 0.2], [/porte/, 1.8, 2.6], [/fourmi/, 0.001, 0.02], [/Marseille/, 6e5, 9e5], [/table/, 0.6, 1.1], [/girafe/, 4, 6], [/épaisseur d'une pièce/, 0.001, 0.004], [/marathon/, 42000, 42500], [/baleine/, 18, 33], [/fourchette/, 0.12, 0.25],
  [/diamètre d'une pièce/, 0.01, 0.03], [/Eiffel/, 300, 340], [/Seine/, 7e5, 8e5], [/football/, 90, 120], [/taille d'un enfant/, 0.5, 0.9], [/riz/, 0.004, 0.012], [/New York/, 5e6, 7e6], [/cahier/, 0.15, 0.25], [/livre de poche/, 0.008, 0.04], [/autobus/, 9, 20]];
/** Valeur d'un calcul sans parenthèses, avec × ÷ + - et π */
const valeur = (t) => t.replace(/\\,|[$\s]/g, '').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/-/g, '+-').split('+').reduce((s, terme) => {
  const signe = terme[0] === '-' ? -1 : 1; let v = 1, op = '×';
  for (const m of terme.replace('-', '').match(/\\pi|[\d{},]+|[×÷]/g)) { if (m === '×' || m === '÷') { op = m; continue; } const x = m === '\\pi' ? Math.PI : dec(m); v = op === '×' ? v * x : v / x; }
  return s + signe * v;
}, 0);
/** Longueur de la ligne fermée qui passe par les points d'un polygone dessiné, en unités de sa première arête */
const tour = (q) => { const P = q.statement.match(/<polygon points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number)), l = P.map((p, i) => { const n = P[(i + 1) % P.length]; return Math.hypot(n[0] - p[0], n[1] - p[1]); }); return l.reduce((s, x) => s + x, 0) / l[0]; };

module.exports = {
  'L\'unité qui convient': (q, o) => { const [, s, n] = o.grab(q.statement, new RegExp(`« (.*) est à peu près \\$${NB}\\$`)), [, a, b] = TAILLES.find(([re]) => re.test(s)); return q.options.map((u) => { const x = dec(n) * MM[u] / 1000; return x >= a && x <= b; }); },
  // périmètre mesuré sur le dessin, à l'échelle d'une longueur écrite
  'Des côtés codés': (q, o) => {
    const [, A, a] = o.grab(label(q), /écrites : (\w\w) = (\d+) cm/), S = label(q).match(/[A-D]{3,4}(?=[.,])/)[0], P = q.statement.match(/<polygon points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number));
    const pt = (k) => P[S.indexOf(k)], d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]), l = P.reduce((s, p, i) => s + d(p, P[(i + 1) % P.length]), 0), r = l * a / d(pt(A[0]), pt(A[1]));
    if (Math.abs(r - Math.round(r)) > 0.2) throw new Error('figure infidèle'); return Math.round(r);
  },
  'Rayon ou diamètre, sur une figure': (q, o) => { const v = dec(o.grab(label(q), /segment bleu de ([\d,]+) cm/)[1]), rayon = /va de O/.test(label(q)); return /\*\*diamètre\*\*/.test(q.statement) ? (rayon ? v + v : v) : (rayon ? v : v / 2); },
  'Multiplier ou diviser pour convertir': (q, o) => { const [, n, u, v] = o.grab(q.statement, new RegExp(`mesure \\$${NB}\\$ (\\w+)\\. On veut l'écrire en \\*\\*(\\w+)`)), x = dec(n) * MM[u]; return q.options.map((t) => Math.abs(valeur(t) * MM[v] - x) < 1e-6 * x); },
  'Comparer des longueurs': (q) => { const v = q.options.map((t) => { const m = t.match(new RegExp(`\\$${NB}\\$ (\\w+)`)); return dec(m[1]) * MM[m[2]]; }), c = /plus grande\*\*/.test(q.statement) ? Math.max(...v) : Math.min(...v); return v.map((x) => x === c); },
  'Deux cercles, un seul calcul': (q, o) => {
    const [, d, P] = o.grab(q.statement, new RegExp(`diamètre \\$${NB}\\$ cm\\. On a trouvé \\$${NB}\\$`)).map(dec), t = q.statement.split('\n\n')[1];
    if (Math.abs(P - 3.14 * d) > 1e-6) throw new Error('premier cercle faux');
    if (/trouver son diamètre/.test(t)) return net(dec(o.grab(t, new RegExp(`donne \\$${NB}\\$`))[1]) / 3.14);
    return net(3.14 * (/rayon/.test(t) ? 2 * (d / 2) * o.grab(t, /est \$(\d+)\$ fois/)[1] : o.grab(t, /est \$(\d+)\$ cm/)[1]));
  },
  'A-t-on besoin d\'un périmètre ?': (q, o) => o.multi(q, (t) => /autour|tout le bord|le tour|Entourer|les bords/.test(t)),
  'Quel calcul pour ce contour ?': (q, o) => { const a = +o.grab(label(q), / (\d+) m/)[1], L = a * tour(q); return q.options.map((t) => Math.abs(valeur(t) - L) < 0.03); },
  // essais successifs : quelle longueur complète le contour ?
  'Le côté effacé': (q, o) => { const m = o.grab(q.statement, new RegExp(`Le fil mesure \\$${NB}\\$ (\\w+)\\.`)), P = Math.round(dec(m[1]) * MM[m[2]]), c = [...label(q).split(' : ').pop().matchAll(/(\d+) cm/g)].map((x) => +x[1]); let x = 1; while (c.reduce((s, v) => s + v, x) * 10 < P) x++; return x; },
  'Un morceau en moins': (q, o) => { const A = +o.grab(q.statement, /de \$(\d+)\$ cm sur/)[1], P = q.statement.match(/<polygon points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number)), X = P.map((p) => p[0]); return Math.round(P.reduce((s, p, i) => { const n = P[(i + 1) % P.length]; return s + Math.hypot(n[0] - p[0], n[1] - p[1]); }, 0) * A / (Math.max(...X) - Math.min(...X))); },
  // on essaie toutes les largeurs, de demi-unité en demi-unité
  'Défi : la même ficelle': (q, o) => {
    const c = dec(o.grab(q.statement, new RegExp(`côté \\$${NB}\\$ cm`))[1]), f = q.statement.match(/est \$(\d+)\$ fois/), e = q.statement.match(/de \$(\d+)\$ cm\.\n/); let l = 0.5;
    const L = (x) => (f ? x * f[1] : x + +e[1]); while (l + L(l) + l + L(l) < 4 * c) l += 0.5;
    if (2 * (l + L(l)) !== 4 * c) throw new Error('pas de solution'); return /\*\*largeur\*\*/.test(q.statement) ? l : L(l);
  },
  'Défi : les tables bout à bout': (q, o) => { const [, x, y] = o.grab(label(q), /de (\d+) cm sur (\d+) cm/).map(Number), G = Math.round(dec(o.grab(q.statement, new RegExp(`mesure \\$${NB}\\$ m`))[1]) * 100); let n = 1, P = 2 * x + 2 * y; while (P < G) { n++; P += 2 * (x + y) - 2 * y; } if (P !== G) throw new Error('pas de solution'); return n; },
  'Défi : deux tours de promenade': (q, o) => {
    const D = +o.grab(q.statement, /diamètre \$(\d+)\$ m/)[1], t = (d) => 3.14 * d, inv = q.statement.match(new RegExp(`mesure \\$${NB}\\$ m de plus`));
    if (!inv) { const e = dec(o.grab(q.statement, new RegExp(`à \\$${NB}\\$ m du bord`))[1]); return net(t(D + e + e) - t(D)); }
    let e = 0.5; while (t(D + e + e) - t(D) < dec(inv[1]) - 1e-6) e += 0.5; return e;
  }
};

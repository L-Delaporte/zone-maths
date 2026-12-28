'use strict';
/** 5G4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const V = (s) => Number(s.replace('{,}', '.').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, '\'');
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const sommets = (s) => [...s.matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Aire à partir des coordonnées des sommets (formule des lacets) */
const lacets = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0)) / 2;
const dist = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]);
const tex = (s) => s.replace(/\$/g, '');

module.exports = {
  // on exécute chaque construction proposée, puis on mesure la figure obtenue
  'Placer le troisième sommet': (q) => {
    const s = tex(q.statement), [, P, Q, l] = s.match(/avec (\w)(\w) = (\d+) cm/), S = s.match(/trouver le point (\w)/)[1], O = { [P]: [0, 0], [Q]: [+l, 0] }, rad = Math.PI / 180;
    const cotes = [...s.matchAll(/(\w)(\w) = (\d+) cm/g)].filter((m) => m[2] === S).map((m) => [m[1], +m[3]]), angles = [...s.matchAll(/\\widehat\{(\w)\} = (\d+)/g)].map((m) => [m[1], +m[2]]);
    const mesure = (X, M) => { const Y = X === P ? Q : P, u = [O[Y][0] - O[X][0], 0], v = [M[0] - O[X][0], M[1]]; return Math.acos((u[0] * v[0]) / Math.abs(u[0]) / Math.hypot(...v)) / rad; };
    const convient = (M) => cotes.every(([X, d]) => Math.abs(dist(O[X], M) - d) < 1e-6) && angles.every(([X, a]) => Math.abs(mesure(X, M) - a) < 1e-6);
    const vrais = q.options.map(tex).map((t) => {
      let m = t.match(/centre (\w) et de rayon (\d+) cm, puis un arc de centre (\w) et de rayon (\d+)/);
      if (m) { const [r, k] = [+m[2], +m[4]], x = (r * r - k * k + l * l) / 2 / l; return r + k > l && Math.abs(r - k) < l && convient([x, Math.sqrt(r * r - x * x)]); }
      m = t.match(/angle de (\d+)\^\\circ en (\w), puis un angle de (\d+)\^\\circ en (\w)/);
      if (m) { const [a, b] = [Math.tan(m[1] * rad), Math.tan(m[3] * rad)], x = l * b / (a + b); return convient([x, a * x]); }
      m = t.match(/angle de (\d+)\^\\circ en (\w), puis placer \w sur son côté, à (\d+) cm de (\w)/);
      if (m[2] !== m[4]) return false; // la longueur ne se reporte pas depuis le sommet de l'angle
      const c = m[3] * Math.cos(m[1] * rad), h = m[3] * Math.sin(m[1] * rad); return convient([m[2] === P ? c : l - c, h]);
    });
    if (vrais.filter(Boolean).length !== 1) throw new Error('il faut une seule construction juste');
    return vrais;
  },
  // formule de Héron avec les trois côtés, sans la hauteur
  'Choisir la base et la hauteur': (q) => {
    const [a, b, c] = label(q).match(/côtés ([\d,]+) cm, ([\d,]+) cm et ([\d,]+) cm/).slice(1).map(V), p = (a + b + c) / 2, A = Math.sqrt(p * (p - a) * (p - b) * (p - c));
    const e = q.options.map((t) => { const n = t.replace(/\\dfrac/, '').match(/\d+(?:\{,\}\d+)?/g).map(V); return Math.abs(n[0] * n[1] / (/dfrac/.test(t) ? 2 : 1) - A); }), m = Math.min(...e);
    if (m > 0.08 * A) throw new Error(`aucun choix proche de ${A}`);
    return e.map((x) => x === m);
  },
  'Aire d\'un triangle sur un quadrillage': (q) => lacets(sommets(label(q))),
  'Quels triangles peut-on construire ?': (q, o) => o.multi(q, (t) => {
    const s = tex(t), deg = [...s.matchAll(/(\d+)\^/g)].map((m) => +m[1]), cm = [...s.matchAll(/(\d+) cm/g)].map((m) => +m[1]);
    if (deg.length === 3) return deg[0] + deg[1] + deg[2] === 180;
    if (deg.length === 2) return 180 - deg[0] - deg[1] > 0;
    const [x, y, z] = /isocèle/.test(s) ? [cm[0], cm[0], cm[1]] : cm;
    return x < y + z && y < x + z && z < x + y;
  }),
  'Quelle droite pour ce problème ?': (q) => {
    const s = tex(sansFigure(q)), T = s.match(/triang(?:le|ulaire) (\w)(\w)(\w)/).slice(1);
    let r;
    if (/chemin le plus court|calculer l'aire/.test(s)) r = `la hauteur issue de ${T[0]}`;
    else if (/deux parcelles|centre de gravité/.test(s)) r = `la médiane issue de ${T[0]}`;
    else if (/même distance|cercle/.test(s)) r = `la médiatrice de [${T[1]}${T[2]}]`;
    return q.options.map((t) => tex(t) === r);
  },
  'Programme de construction dans l\'ordre': (q, o) => {
    const s = q.statement;
    if (/centre de gravité/.test(s)) return o.ordre(q, [/^Tracer un triangle/, /premier côté/, /première médiane/, /deuxième médiane\.$/, /^Nommer/]);
    if (/cercle circonscrit/.test(s)) return o.ordre(q, [/^Tracer un triangle/, /premier côté/, /deuxième médiatrice/, /^Nommer/, /compas/]);
    if (/obtus\. Les/.test(s)) return o.ordre(q, [/^Tracer un triangle/, /^Prolonger/, /équerre sur ce/, /le long de l'équerre/, /^Coder/]);
    if (/rapporteur/.test(s)) return o.ordre(q, [/^Tracer le segment/, /rapporteur/, /^Sur cette/, /^Relier/]);
    return o.ordre(q, [/^Tracer le segment/, /premier arc/, /deuxième arc/, /^Nommer/, /^Relier/]);
  },
  // chaque ligne est contrôlée avec les données
  'Trouver l\'erreur : aire d\'un triangle': (q) => {
    const s = tex(q.statement), [, R, S, U] = s.match(/triangle (\w)(\w)(\w)/), D = Object.fromEntries([...s.split('Voici')[0].matchAll(/(\w\w) = (\d+) cm/g)].map((m) => [m[1], +m[2]]));
    const ligne = [...s.matchAll(/\*\*Ligne \d\*\* : (.*)/g)].map((m) => m[1]), calc = (t) => t.split('\\div').map((x) => x.split('\\times').map(V).reduce((a, b) => a * b, 1)).reduce((a, b) => a / b), A = lacets([[0, 0], [D[S + U], 0], [1, D[`${R}H`]]]);
    const nombres = (t) => t.replace(/[A-Z]{2}/g, (k) => D[k]).split('=').slice(1);
    const ok = [ligne[0].includes(`[${S}${U}]`), ...[1, 2, 3].map((i) => nombres(ligne[i].replace('\\mathcal{A}', 'x')).every((t) => Math.abs(calc(t) - A) < 1e-9)), /cm²/.test(ligne[4]) && V(ligne[4].match(/est ([\d{},]+)/)[1]) === A];
    return ok.indexOf(false) + 1;
  },
  // un triangle précis : base 4 cm
  'Changer la base et la hauteur': (q) => {
    const s = tex(q.statement), S = +s.match(/aire de (\d+) cm/)[1], f = (t) => (/double/.test(t) ? 2 : /triple/.test(t) ? 3 : /multiplie par 4/.test(t) ? 4 : /divise par 2/.test(t) ? 0.5 : 1);
    const [, u, v] = s.match(/géométrie, (.*?) la longueur de sa base et (.*?) celle/), b = 4 * f(u), h = 2 * S / 4 * f(v);
    return lacets([[0, 0], [b, 0], [7, h]]);
  },
  'Triangles de même aire sur un quadrillage': (q, o) => {
    const T = Object.fromEntries([...label(q).matchAll(/Triangle (bleu|\d) : ([^.]*)\./g)].map((m) => [m[1], lacets(sommets(m[2]))]));
    return o.multi({ ...q, statement: sansFigure(q) }, (t) => T[t.match(/\d/)[0]] === T.bleu);
  },
  'Triangle de travers sur un quadrillage': (q) => lacets(sommets(label(q))),
  // les aires sont proportionnelles aux bases
  'Deux triangles côte à côte': (q) => {
    const s = tex(sansFigure(q)), a = +s.match(/L = (\d+) cm/)[1], b = +s.match(/L\w = (\d+) cm/)[1], S = V(s.match(/est ([\d{},]+) cm²/)[1]);
    return S / a * (/triangle \w\w\w, en/.test(s) && !/triangle \wL\w, en/.test(s) ? a + b : b);
  },
  // on essaie tous les points de la carte
  'Carte au trésor': (q) => {
    const s = tex(sansFigure(q)), P = Object.fromEntries([...label(q).matchAll(/([RSKT])\s*\((\d+) ?; ?(\d+)\)/g)].map((m) => [m[1], [+m[2], +m[3]]])), bons = [];
    const perp = (M, A, B, D) => (M[0] - A[0]) * (D[0] - B[0]) + (M[1] - A[1]) * (D[1] - B[1]) === 0;
    for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) {
      const M = [x, y], d = (k) => Math.round(1e6 * dist(M, P[k]));
      const m = s.match(/distance d(?:es points|e) (\w)(?:, (\w))? et de (\w)|distance des points (\w), (\w) et (\w)/), l = m.slice(1).filter(Boolean);
      const h = s.match(/issue de T du triangle (\w)(\w)T/);
      if (l.every((k) => d(k) === d(l[0])) && (!h || perp(M, P.T, P[h[1]], P[h[2]]))) bons.push(M);
    }
    if (bons.length !== 1) throw new Error(`${bons.length} points possibles`);
    return `(${bons[0].join(';')})`;
  },
  'Triangles en bâtonnets': (q) => {
    const s = tex(q.statement), n = +s.match(/dispose de (\d+)/)[1], vus = new Set(); let max = 0;
    for (let a = 1; a < n; a++) for (let b = 1; b < n - a; b++) { const c = n - a - b; if (a < b + c && b < a + c && c < a + b) { vus.add([a, b, c].sort((x, y) => x - y).join()); max = Math.max(max, a, b, c); } }
    return /au plus/.test(s) ? max : vus.size;
  }
};

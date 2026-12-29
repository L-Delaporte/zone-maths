'use strict';
/** TX2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais, mesures, simulations). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const sans = (q) => q.statement.replace(/<svg[^]*?<\/svg>/g, '');
/** « -2 + 3i », « 4i\sqrt{3} », « -\sqrt{3} - i » : [partie réelle, partie imaginaire] */
const cplx = (t) => {
  const z = [0, 0];
  for (const m of t.replace(/\$/g, '').matchAll(/([+-]?)\s*((?:\d+|i|\\sqrt\{\d+\})+)/g)) {
    const r = m[2].match(/sqrt\{(\d+)\}/), n = m[2].match(/^\d+/);
    z[m[2].replace(/\\sqrt\{\d+\}/, '').includes('i') ? 1 : 0] += (m[1] === '-' ? -1 : 1) * (n ? +n[0] : 1) * (r ? Math.sqrt(+r[1]) : 1);
  }
  return z;
};
const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], pres = (x, y) => Math.abs(x - y) < 1e-7, egal = (u, v) => pres(u[0], v[0]) && pres(u[1], v[1]), dist = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
const angle = (t) => { const m = t.match(/(-?)\\[dt]?frac\{(\d*)\\pi\}\{(\d+)\}/); return m ? (m[1] ? -1 : 1) * (m[2] || 1) * Math.PI / m[3] : /-\s*\\pi/.test(t) ? -Math.PI : /\\pi/.test(t) ? Math.PI : 0; };
const piT = (x) => { for (let d = 1; d < 40; d++) { const k = Math.round(x * d / Math.PI); if (pres(k * Math.PI / d, x)) return k ? `${k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}π${d === 1 ? '' : `/${d}`}` : '0'; } return '?'; };
/** Longueur écrite k√m, m sans facteur carré */
const racine = (x) => { for (const m of [1, 2, 3, 5, 6, 7, 10, 11, 13]) { const k = Math.round(x / Math.sqrt(m)); if (k && pres(k * Math.sqrt(m), x)) return m === 1 ? `${k}` : `${k === 1 ? '' : k}√${m}`; } for (let n = 14; n < 400; n++) { let k = 25; while (k > 1 && n % (k * k)) k--; if (k === 1) for (let j = 1; j < 20; j++) if (pres(j * Math.sqrt(n), x)) return `${j === 1 ? '' : j}√${n}`; } return '?'; };
const fraction = (x) => { for (let d = 1; d < 200; d++) if (pres(Math.round(x * d), x * d)) return d === 1 ? `${Math.round(x)}` : `${Math.round(x * d)}/${d}`; return '?'; };
const affixe = (s, n) => cplx(s.match(new RegExp(`${n} = ([^$]*)\\$`))[1]);

module.exports = {
  'Distance entre deux points avec les affixes': (q) => racine(dist(affixe(sans(q), 'z_A'), affixe(sans(q), 'z_B'))),
  'Forme exponentielle lue sur une cible': (q) => {
    const m = label(q).match(/et (\d+) segments .*cercle de rayon (\d), sur le segment numéro (\d+)/), t = 2 * Math.PI * m[3] / m[1], P = [m[2] * Math.cos(t), m[2] * Math.sin(t)];
    return q.options.map((o) => { const x = o.replace(/\$|z = /g, ''), i = x.indexOf('e^'), r = i < 0 ? 1 : Number(x.slice(0, i) || 1), s = angle(x.slice(i).replace(/i/, '')); return egal([r * Math.cos(s), r * Math.sin(s)], P); });
  },
  'Reconnaître l\'image de −z, de iz ou d\'un conjugué': (q) => {
    const P = [...label(q).matchAll(/Point (\w)\((-?\d+) ; (-?\d+)\)/g)].map((m) => [m[1], [+m[2], +m[3]]]), z = P[0][1], t = sans(q).match(/point d'affixe \$([^$]*)\$/)[1];
    let w = /bar/.test(t) ? [z[0], -z[1]] : z; if (/i/.test(t.replace('bar', ''))) w = mul([0, 1], w); if (t[0] === '-') w = mul([-1, 0], w);
    return P.slice(1).find((p) => egal(p[1], w))[0];
  },
  'Ensemble de points défini par une condition': (q) => {
    // on place des points sur l'ensemble décrit par chaque choix, puis on teste la condition
    const e = sans(q).match(/tels que(?:, modulo \$2\\pi\$,)? \$(.*?)\$ \?/)[1], dans = (z, t) => { const a = cplx(t.replace('z', '')); return [z[0] + a[0], z[1] + a[1]]; };
    const mod = [...e.matchAll(/\|([^|]*)\|/g)].map((m) => m[1]).filter((t) => t.includes('z')), ok = (z) => {
      if (/arg/.test(e)) { const w = dans(z, e.match(/arg\((.*?)\)/)[1]), t = angle(e.split('= ')[1]); return Math.hypot(...w) > 1e-9 && egal([w[0] / Math.hypot(...w), w[1] / Math.hypot(...w)], [Math.cos(t), Math.sin(t)]); }
      const d = Math.hypot(...dans(z, mod[0])); return pres(d, mod.length > 1 ? Math.hypot(...dans(z, mod[1])) : Number(e.split('= ')[1]));
    };
    return q.options.map((o) => {
      const n = [...o.matchAll(/\$([^$]*)\$/g)].map((m) => m[1]), A = cplx(n[0]), D = { gauche: [-1, 0], droite: [1, 0], haut: [0, 1], bas: [0, -1] }, va = (d, t) => [A[0] + t * d[0], A[1] + t * d[1]], pts = [];
      if (/^Le (cercle|disque) de centre/.test(o)) for (let k = 1; k < 9; k++) { pts.push([A[0] + n[1] * Math.cos(k), A[1] + n[1] * Math.sin(k)]); if (/disque/.test(o)) pts.push(A); }
      else if (/^La demi-droite/.test(o)) [0.5, 2, 9].forEach((t) => pts.push(va(D[o.match(/vers l[ea] (\w+)/)[1]], t)));
      else if (/^La droite (vert|horiz)/.test(o)) [-3, 4].forEach((t) => pts.push(va(/vert/.test(o) ? [0, 1] : [1, 0], t)));
      else {
        const B = cplx(n[1]), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2], v = [-u[1], u[0]];
        [-2, 0.5, 3].forEach((t) => { const [p, r] = /médiatrice/.test(o) ? [0, t] : /cercle/.test(o) ? [Math.cos(t), Math.sin(t)] : [t, 0]; pts.push([M[0] + p * u[0] + r * v[0], M[1] + p * u[1] + r * v[1]]); });
      }
      return pts.length > 0 && pts.every(ok);
    });
  },
  'Argument trouvé avec la tangente': (q) => { const z = affixe(sans(q), 'z'); return piT(Math.atan2(z[1], z[0])); },
  'Modules et arguments : démêler le vrai du faux': (q, o) => {
    const [, r, a, s, b] = sans(q).match(/pour module \$(\d+)\$ et pour argument \$(.*?)\$ ; .*?pour module \$(\d+)\$ et pour argument \$(.*?)\$/), P = (R, t) => [R * Math.cos(t), R * Math.sin(t)];
    const z = P(+r, angle(a)), w = P(+s, angle(b)), N = (v) => Math.hypot(...v), inv = (v) => [v[0] / N(v) ** 2, -v[1] / N(v) ** 2];
    const V = { "zz'": mul(z, w), "z + z'": [z[0] + w[0], z[1] + w[1]], 'z^3': mul(z, mul(z, z)), "\\dfrac{z}{z'}": mul(z, inv(w)), '-z': [-z[0], -z[1]], iz: mul([0, 1], z) };
    return o.multi(q, (t) => {
      const m = t.match(/^\$(?:\\left)?\|(.*?)(?:\\right)?\| (=|<) (-?\d+)\$/), g = t.match(/argument de \$(.*?)\$ est \$(.*?)\$/);
      if (m) return m[2] === '<' ? N(V[m[1]]) < +m[3] - 1e-9 : pres(N(V[m[1]]), +m[3]);
      const x = g[2].split('\\times').map(angle).reduce((u, v) => u * v), v = V[g[1]]; return egal([v[0] / N(v), v[1] / N(v)], [Math.cos(x), Math.sin(x)]);
    });
  },
  'Première puissance d\'une forme donnée': (q) => {
    const z = affixe(sans(q), 'z'), N = Math.hypot(...z), u = [z[0] / N, z[1] / N], c = sans(q).match(/soit (.*?) \?/)[1]; let p = u;
    for (let n = 1; n < 40; n++) { if (/imaginaire/.test(c) ? pres(p[0], 0) : pres(p[1], 0) && (/positif/.test(c) ? p[0] > 0 : /négatif/.test(c) ? p[0] < 0 : true)) return n; p = mul(p, u); }
    return 0;
  },
  'Angle double d\'un argument inconnu': (q) => { const z = affixe(sans(q), 'z'), t = 2 * Math.atan2(z[1], z[0]); return fraction(/\\cos\(2/.test(sans(q)) ? Math.cos(t) : Math.sin(t)); },
  'Régler un point pour un alignement ou un angle droit': (q) => {
    const s = sans(q), a = affixe(s, 'a'), b = affixe(s, 'b'), c = s.match(/c = ([^$]*)\$/)[1], w = [b[0] - a[0], b[1] - a[1]], L = [];
    for (let t = -80; t <= 80; t++) { const p = c.startsWith('t') ? [t, cplx(c.slice(1))[1]] : [parseInt(c, 10), t], v = [p[0] - a[0], p[1] - a[1]]; if ((/alignés/.test(s) ? w[0] * v[1] - w[1] * v[0] : w[0] * v[0] + w[1] * v[1]) === 0) L.push(t); }
    return L.length === 1 ? L[0] : '?';
  },
  'Démonstration à remettre dans l\'ordre': (q, o) => {
    const s = q.statement;
    if (/module d'un produit/.test(s)) return o.ordre(q, [/^Le carré d'un module/, /^Le conjugué de ce produit/, /^On regroupe/, /^On reconnaît/, /^Les modules sont positifs/]);
    if (/résolution de l'équation/.test(s)) return o.ordre(q, [/^Le nombre \$0\$/, /^Avec cette écriture/, /^On compare/, /^Comme \$r\$/, /^Deux de ces angles/]);
    if (/\\sin a\\sin b\$\.$/m.test(s) || /démonstration de \$\\cos/.test(s)) return o.ordre(q, [/^On choisit/, /^Leurs coordonnées/, /^Avec ces coordonnées/, /^Or ce produit/, /^Les deux résultats/]);
    if (/omega/.test(s)) return o.ordre(q, [/^On note/, /^On multiplie/, /^Dans cette nouvelle/, /^On factorise/, /^Comme/]);
    return o.ordre(q, [/^On écrit le quotient/, /^Cette écriture/, /^Or ce module/, /^On traduit/, /^Le triangle/]);
  },
  'Retrouver le centre d\'une rotation': (q) => {
    const s = sans(q), a = affixe(s, 'a'), b = affixe(s, 'b'), e = /angle \$-/.test(s) ? -1 : 1;
    for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) { const u = [a[0] - x, a[1] - y], v = [b[0] - x, b[1] - y]; if (u[0] * v[0] + u[1] * v[1] === 0 && Math.hypot(...u) === Math.hypot(...v) && (u[0] * v[1] - u[1] * v[0]) * e > 0) return `(${x};${y})`; }
    return '?';
  },
  'Polygone des solutions d\'une équation': (q) => {
    const s = sans(q), [, n, t] = s.match(/z\^\{(\d)\} = (-?\d+i?)\$/), c = cplx(t), R = Math.hypot(...c) ** (1 / n), f = Math.atan2(c[1], c[0]) / n, P = [...Array(+n + 1).keys()].map((k) => [R * Math.cos(f + 2 * k * Math.PI / n), R * Math.sin(f + 2 * k * Math.PI / n)]);
    if (!P.every((z) => { let w = [1, 0]; for (let k = 0; k < n; k++) w = mul(w, z); return dist(w, c) < 1e-6; })) return '?';
    if (/aire \?/.test(s)) return racine(P.slice(1).reduce((x, p, k) => x + (P[k][0] * p[1] - P[k][1] * p[0]) / 2, 0));
    const l = P.slice(1).map((p, k) => dist(p, P[k])); return racine(/périmètre/.test(s) ? l.reduce((x, y) => x + y) : l[0]);
  },
  'Somme des carrés des distances aux sommets': (q) => { const s = sans(q), n = +s.match(/images des \$(\d+)\$/)[1], m = affixe(s, 'm'); let x = 0; for (let k = 0; k < n; k++) x += dist(m, [Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n)]) ** 2; return Math.round(x * 1e6) / 1e6; },
  'Le trésor et le puits disparu': (q) => {
    // on refait le trajet depuis deux puits choisis au hasard
    const s = sans(q), A = affixe(s, 'a'), B = affixe(s, 'b'), T = [...s.matchAll(/quart de tour à \*\*(gauche|droite)\*\*/g)].map((m) => m[1]);
    const drapeau = (m, X, t) => { const [dx, dy] = [X[0] - m[0], X[1] - m[1]]; return t === 'gauche' ? [X[0] - dy, X[1] + dx] : [X[0] + dy, X[1] - dx]; };
    const [u, v] = [[1, 2], [-7, 5]].map((m) => { const P = drapeau(m, A, T[0]), Q = drapeau(m, B, T[1]); return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; });
    return egal(u, v) ? `(${u[0]};${u[1]})` : '?';
  },
  'Programme Python et puissances d\'un complexe': (q) => {
    const s = q.statement.replace(/&lt;/g, '<').replace(/<[a-z/][^>]*>/g, ''), lire = (t) => cplx(t.replace(/j/g, 'i').replace(/\b1i/g, 'i')); let z = lire(s.match(/\bz = (-?\d+j?)\s/)[1]), n = 0;
    const p = lire(s.match(/z \* \(([^)]*)\)/)[1]), a = s.match(/abs\(z\) < (\d+)/), b = s.match(/z\.real < (\d+)/);
    while ((a ? Math.sqrt(z[0] ** 2 + z[1] ** 2) < +a[1] : z[1] !== 0 || z[0] < +b[1]) && n < 100) { z = mul(z, p); n++; }
    return n;
  }
};

'use strict';
/** 1TC6 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const val = (s) => Number(String(s).replace(/\\,|\s|\u202f|\u00a0/g, '').replace(/\{,\}|,/g, '.').replace('−', '-'));
const NB = '(\\d[\\d\\\\,{}]*)';
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const net = (x, k = 6) => +x.toFixed(k);
const lit = (s, re) => { const m = s.match(new RegExp(re)); if (!m) throw new Error(`introuvable : ${re}`); return val(m[1]); };
const points = (t) => [...t.matchAll(/\(([\d,]+) ; ([\d,\s\u202f\u00a0]+)\)/g)].map((m) => [val(m[1]), val(m[2])]);
/** Évolution « une hausse de 25 % » */
const evolution = (s) => { const m = s.match(new RegExp(`une (hausse|baisse) de \\$${NB}\\\\,\\\\%`)); return (m[1] === 'baisse' ? -1 : 1) * val(m[2]); };
/** Valeur en n d'un choix « 500 \times 1{,}2^n », « 500 + 100n », « 5 - x » */
const formule = (t, n) => {
  const s = t.replace(/\$|\\,|\s/g, '').replace(/\{,\}/g, '.').replace(/^.*?=/, '');
  let m = s.match(/^([\d.]+)\\times([\d.]+)\^[nx]$/); if (m) { let v = +m[1]; for (let i = 0; i < n; i++) v *= +m[2]; return v; }
  m = s.match(/^([\d.]+)([+-])([\d.]*)[nx]$/); return +m[1] + (m[2] === '-' ? -1 : 1) * (m[3] === '' ? 1 : +m[3]) * n;
};

module.exports = {
  'Somme fixe ou pourcentage fixe ?': (q, o) => {
    const veut = /façon exponentielle \?/.test(q.statement);
    return o.multi(q, (t) => { const mult = /double|triple|de ce qui reste|un an plus tôt|due à ce moment|\\%\$ chaque année/.test(t); return mult === veut; });
  },
  'Faire parler une formule': (q) => net(100 * lit(q.statement, `(?:\\\\times |u\\(n\\+1\\) = )(\\d+(?:\\{,\\}\\d+)?)(?:\\^n| )`) - 100),
  'Lire une courbe de décroissance': (q) => {
    const P = points(label(q)), s = q.statement.replace(/<svg[\s\S]*<\/svg>/, ' ');
    if (/Quelle quantité/.test(s)) return P.find(([x]) => x === lit(s, 'bout de \\$(\\d+)\\$'))[1];
    const y = /divisée par/.test(s) ? P[0][1] / lit(s, 'divisée par \\$(\\d+)\\$') : lit(s, 'reste-t-il \\$(\\d+)\\$');
    return P.find((p) => p[1] === y)[0];
  },
  "Trouver le modèle d'un tableau de mesures": (q) => {
    const L = q.statement.split('\n').filter((l) => /^\|/.test(l)).pop().split('|').slice(2, 6).map((x) => val(x.replace(/\$/g, '')));
    return q.options.map((t) => L.every((v, n) => Math.abs(formule(t, n) - v) < 1e-6));
  },
  "Reconnaître la formule d'une courbe": (q) => {
    const P = points(label(q)), droite = !/sans être une droite/.test(label(q));
    return q.options.map((t) => P.every(([x, y]) => Math.abs(formule(t, x) - y) < 1e-6) && /\^/.test(t) !== droite);
  },
  'Plus ou moins que la somme des pourcentages ?': (q, o) => o.multi(q, (t) => {
    const n = [...t.matchAll(/\$(\d+)\$ (hausses|baisses)/g)].map((m) => +m[1])[0], T = [...t.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), d = /baisses/.test(t) ? -1 : 1;
    let v = 100; if (/puis baisse/.test(t)) { v += v * T[0] / 100; v -= v * T[1] / 100; return /exactement/.test(t) ? Math.abs(v - 100) < 1e-9 : /plus élevé/.test(t) ? v > 100 : v < 100; }
    for (let i = 0; i < n; i++) v += d * v * T[0] / 100;
    if (/reste/.test(t)) return /plus rien/.test(t) ? v < 1e-9 : v > 1e-9;
    if (/doublé/.test(t)) return Math.abs(v - 200) < 1e-9;
    if (/multipliée/.test(t)) return / plus de /.test(t) ? v > 200 : v < 200;
    const e = Math.abs(v - 100); return /exactement/.test(t) ? Math.abs(e - T[1]) < 1e-9 : / de plus de /.test(t) ? e > T[1] : e < T[1];
  }),
  "Prévoir l'affichage d'un programme de seuil": (q) => {
    const m = q.statement.match(/u = (\d+)\n(\w+) = (\d+)\nwhile u (<=|>=) (\d+):\n\s+u = u \* ([\d.]+)\n/); let u = +m[1], n = +m[3];
    while (m[4] === '<=' ? u <= +m[5] : u >= +m[5]) { u *= +m[6]; n++; } return n;
  },
  'Retrouver la valeur du milieu': (q) => { // l'entier dont le quotient avec chaque extrémité est le même
    const s = q.statement, m = s.match(new RegExp(`\\$${NB}\\$ \\S+ en (\\d+) et \\$${NB}\\$ \\S+ en (\\d+)`)), a = val(m[1]), z = val(m[3]), y = lit(s, "en (\\d+) \\?");
    if (2 * y !== +m[2] + +m[4]) return null;
    for (let v = Math.min(a, z); v <= Math.max(a, z); v++) if (v * v === a * z) return v; return null;
  },
  'Un taux par mois, un taux par an': (q) => {
    const s = q.statement, t = lit(s, `(?:de|coûte|rapporte) \\$${NB}\\\\,\\\\%`), an = (x) => { let v = 100; for (let i = 0; i < 12; i++) v += v * x / 100; return v - 100; };
    if (/par mois/.test(s)) return net(an(t), 1);
    let a = 0, b = t; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (an(c) < t) a = c; else b = c; } return net(a, 2);
  },
  "Quand l'exponentielle dépasse la droite": (q) => {
    const P = points(label(q)).map((p) => p[1]), [a, b] = [P.slice(0, 3), P.slice(3, 6)]; let x = a[2], y = b[2], n = 2;
    while (y <= x) { x += a[1] - a[0]; y *= b[1] / b[0]; n++; } return n;
  },
  'Rattraper le taux moyen visé': (q) => {
    const s = q.statement, m = (/baisse(nt)? en moyenne/.test(s) ? -1 : 1) * lit(s, `moyenne de \\$${NB}\\\\,`), x = evolution(s), but = 100 * (1 + m / 100) * (1 + m / 100), v = 100 + x;
    let a = -100, b = 300; for (let i = 0; i < 80; i++) { const c = (a + b) / 2; if (v + v * c / 100 < but) a = c; else b = c; } return net(a, 4);
  },
  "Deux prises d'un médicament": (q) => { // heure par heure
    const s = q.statement, h = lit(s, 'toutes les \\$(\\d+)\\$'), m = s.match(/reçoit \$(\d+)\$ mg à \$(\d+)\$ h, puis \$(\d+)\$ mg à \$(\d+)\$ h.*?à \$(\d+)\$ h/).slice(1).map(Number);
    let v = 0; for (let t = m[1]; t <= m[4]; t++) { if (t > m[1]) v *= 2 ** (-1 / h); if (t === m[1]) v += m[0]; if (t === m[3]) v += m[2]; } return net(v, 4);
  },
  'Un motif qui se répète': (q) => {
    const s = q.statement.replace(/<svg[\s\S]*<\/svg>/, ' '), d = label(q), P = +d.match(/partagé en (\d+)/)[1], k = +d.match(/et (\d+) sont coloriés/)[1]; let part = 1;
    if (/en cm²/.test(s)) { const A = lit(s, `aire de \\$${NB}\\$`), e = lit(s, "à l'étape \\$(\\d+)\\$"); part = A; for (let i = 0; i < e; i++) part -= part * (P - k) / P; return net(part, 4); }
    const x = lit(s, `inférieure à \\$${NB}\\\\,\\\\%`) / 100; let e = 0; while (part >= x) { part -= part * (P - k) / P; e++; } return e;
  },
  'Une chaîne de messages': (q) => {
    const s = q.statement, k = lit(s, "l'envoie à \\$(\\d+)\\$ personnes"), but = /combien de jours/.test(s) ? lit(s, `Il y a \\$${NB}\\$ personnes`) : Infinity, J = but === Infinity ? lit(s, 'bout de \\$(\\d+)\\$ jours') : 99;
    let total = 1, veille = 1, j = 0; while (j < J && total < but) { veille *= k; total += veille; j++; } return but === Infinity ? total : j;
  }
};

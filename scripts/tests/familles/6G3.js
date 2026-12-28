'use strict';
/** 6G3 : chaque réponse est retrouvée d'après l'énoncé affiché (textes, descriptions et traits des figures), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;|&apos;/g, '\'').replace(/’/g, '\'');
const nus = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const nat = (x) => (x < 90 ? 'aigu' : x > 90 ? 'obtus' : 'droit');
/** Traits d'une figure : direction en degrés, vue depuis la première extrémité */
const directions = (q) => [...q.statement.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].map((m) => m.slice(1, 5).map(Number)).map(([a, b, c, d]) => ((Math.atan2(b - d, c - a) * 180 / Math.PI) + 360) % 360);
const ecart = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
/** Demi-droites dans l'ordre et angles entre voisines */
const eventail = (q) => { const [, l, m] = label(q).match(/dans l'ordre : ([A-Z, ]+)\. .*dans l'ordre : ([\d, ]+) degrés/); return { noms: l.split(', '), s: m.split(', ').map(Number) }; };
const nom = (t) => t.match(/widehat\{([^}]+)\}/)[1];

module.exports = {
  // l'angle est mesuré sur les traits de la figure
  'Estimer un angle à l\'œil': (q) => { const [a, b] = directions(q), x = ecart(a, b), v = q.options.map((t) => Number(t.match(/\d+/)[0])), m = Math.min(...v.map((y) => Math.abs(y - x))); return v.map((y) => Math.abs(y - x) === m); },
  'Comparer deux angles dessinés': (q) => { const d = directions(q), x = ecart(d[0], d[1]), y = ecart(d[2], d[3]); return q.options.map((t) => (Math.abs(x - y) < 1 ? /même mesure/ : x > y ? /angle 1 est/ : /angle 2 est/).test(t)); },
  'Nommer l\'angle marqué': (q) => { const [, S, U, V] = label(q).match(/pour sommet (\w)\. Ses côtés passent par (\w) et par (\w)/); return q.options.map((t) => { const n = nom(t); return n[1] === S && n.includes(U) && n.includes(V); }); },
  'Contrôler une mesure au rapporteur': (q) => {
    const d = label(q), dit = Number(nus(q).match(/mesure \$(\d+)/)[1]), [a, b] = [...d.matchAll(/(\d+) sur la graduation extérieure et (\d+) sur/g)].map((m) => [+m[1], +m[2]]);
    const k = a.indexOf(0), r = !/est au centre/.test(d) ? /centre du rapporteur n/ : k < 0 ? /ne passe par un zéro/ : b[k] === dit ? /^Elle est juste/ : /mauvaise graduation/;
    return q.options.map((t) => r.test(t.replace(/’/g, '\'')));
  },
  // on donne à chaque demi-droite une direction qui respecte l'ordre et les alignements, puis on applique les définitions
  'Adjacents, supplémentaires, opposés : que dire ?': (q, o) => {
    const l = label(q).match(/dans l'ordre ([A-Z, ]+)\. /)[1].split(', '), dir = Object.fromEntries(l.map((X, i) => [X, [0, 67, 121, 180, 247][i]]));
    return o.multi(q, (t) => {
      const [m, n] = [...t.matchAll(/widehat\{(\w)\w(\w)\}/g)].map((x) => [x[1], x[2]]), T = (c) => ecart(dir[c[0]], dir[c[1]]), pr = (X, Y) => ecart(dir[X], dir[Y]) === 180;
      if (/supplémentaires/.test(t)) return T(m) + T(n) === 180;
      if (/opposés/.test(t)) return (pr(m[0], n[0]) && pr(m[1], n[1])) || (pr(m[0], n[1]) && pr(m[1], n[0]));
      const c = m.find((X) => n.includes(X)), [X, Y] = [m, n].map((p) => p.find((Z) => Z !== c));
      return !!c && [ecart(dir[X], dir[Y]), 360 - ecart(dir[X], dir[Y])].includes(T(m) + T(n)) && ecart(dir[X], dir[Y]) > Math.abs(T(m) - T(n));
    });
  },
  'Tourner sur la rose des vents': (q) => {
    const R = { nord: 0, 'nord-est': 45, est: 90, 'sud-est': 135, sud: 180, 'sud-ouest': 225, ouest: 270, 'nord-ouest': 315 }, lu = (t) => R[t.replace(/’/g, '\'').match(/vers l(?:e |')([a-z-]+)/)[1]], s = nus(q);
    let c = lu(s); for (const m of s.matchAll(/de \$(\d+)\^\\circ\$ vers la (droite|gauche)/g)) c += (m[2] === 'droite' ? 1 : -1) * m[1];
    return q.options.map((t) => lu(t) === (c + 720) % 360);
  },
  // lecture sur la graduation intérieure, alors que le corrigé suit l'autre
  'Mesurer sans placer le zéro': (q) => { const [a, b] = [...label(q).matchAll(/et (\d+) sur la graduation intérieure/g)].map((m) => +m[1]); return Math.abs(a - b); },
  'Construction d\'angle à remettre dans l\'ordre': (q, o) => {
    const s = nus(q);
    if (/\*\*compas/.test(s)) return o.ordre(q, [/^Tracer un arc de centre/, /^Choisir un écartement/, /premier arc à/, /^Sans changer/, /^Tracer la demi-droite/]);
    if (/\*\*rapporteur/.test(s)) return o.ordre(q, [/^Mesurer/, /^Diviser/, /^Le zéro/, /^Tracer/, /^Contrôler/]);
    if (/\*\*pliage/.test(s)) return o.ordre(q, [/^Plier/, /^Bien marquer/, /^Repasser/, /^Mesurer/, /^Comparer/]);
    return o.ordre(q, [/^Tracer/, /^Poser/, /^En suivant/, /^Retirer/, /^Contrôler/]);
  },
  'Quelle demi-droite est la bissectrice ?': (q) => {
    const { noms, s } = eventail(q), som = (l) => l.reduce((a, b) => a + b, 0), i = [1, 2, 3].find((k) => som(s.slice(0, k)) === som(s.slice(k)));
    return q.options.map((t) => (i ? /^\$/.test(t) && t[3] === noms[i] : /aucune/.test(t)));
  },
  'La grande aiguille tourne': (q) => {
    const s = nus(q), a = s.match(/tourne de \$(\d+)/); // l'aiguille avance d'une minute à la fois
    if (a) { let k = 0, t = 0; while (t < +a[1]) { t += 360 / 60; k++; } return k; }
    const [x, y] = [...s.matchAll(/\$(\d+)\$ h(?: \$(\d+)\$)?/g)].map((m) => 60 * m[1] + +(m[2] || 0)); let t = 0; for (let k = x; k < y; k++) t += 6; return t;
  },
  // on essaie toutes les mesures possibles
  'Deux angles, l\'un plus grand que l\'autre': (q) => {
    const s = nus(q), T0 = /est droit/.test(s) ? 90 : 180, e = s.match(/mesure \$(\d+)\^\\circ\$ \*\*de plus/), k = s.match(/\*\*\$(\d+)\$ fois/), [, petit] = s.match(/(?:que|celle de) \$\\widehat\{(\w+)\}/), dem = s.match(/Combien mesure \$\\widehat\{(\w+)\}/)[1];
    for (let p = 1; p < T0; p++) if (e ? T0 - p === p + +e[1] : T0 - p === k[1] * p) return dem === petit ? p : T0 - p;
    return null;
  },
  'Des angles avec deux équerres': (q, o) => { const R = new Set(); for (const a of [30, 60, 90]) for (const b of [45, 45, 90]) { R.add(a + b); R.add(Math.abs(a - b)); } return o.multi(q, (t) => R.has(+t.match(/\d+/)[0])); },
  'Le bord de la feuille plié': (q) => {
    const m = label(q).match(/L'angle (\w)\w\w'? mesure (\d+) degrés/), bord = label(q).match(/passe par (\w),/)[1];
    for (let y = 1; y < 90; y++) { if (m[1] === bord ? 180 - y - y === +m[2] : y === +m[2]) return m[1] === bord ? y : 180 - y - y; }
    return null;
  },
  'Compter tous les angles d\'une figure': (q) => {
    const { s } = eventail(q), k = /\*\*obtus/.test(q.statement) ? 'obtus' : 'aigu', d = [0]; for (const x of s) d.push(d[d.length - 1] + x);
    let n = 0; for (const a of d) for (const b of d) if (b > a && nat(b - a) === k) n++; return n;
  }
};

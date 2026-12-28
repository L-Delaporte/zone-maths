'use strict';
/**
 * 6G2 : chaque réponse est retrouvée d'après le seul énoncé affiché. Les figures sont relues dans le dessin (coordonnées en pixels) :
 * symétrie par projection sur l'axe tracé, distances mesurées, essai de tous les repères.
 */
const dessin = (q) => q.statement.match(/<svg[\s\S]*?<\/svg>/)[0];
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<[^>]*>/g, ' ');
const att = (s, k) => { const m = s.match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`)); return m && m[1]; };
const balises = (s, nom) => [...s.matchAll(new RegExp(`<${nom}\\b([^>]*)>`, 'g'))].map((m) => m[1]);
const traits = (s) => balises(s, 'line').map((a) => ({ P: [+att(a, 'x1'), +att(a, 'y1')], Q: [+att(a, 'x2'), +att(a, 'y2')], c: att(a, 'stroke'), w: +att(a, 'stroke-width'), d: att(a, 'stroke-dasharray') }));
const polys = (s) => balises(s, 'polygon').map((a) => ({ c: att(a, 'stroke'), P: att(a, 'points').split(' ').map((p) => p.split(',').map(Number)) }));
const pions = (s) => [...s.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="9\.5" fill="([^"]*)"[^>]*\/><text[^>]*>([^<]*)</g)].map((m) => ({ P: [+m[1], +m[2]], c: m[3], n: m[4] }));
const axes = (s) => traits(s).filter((t) => t.d === '8 5');
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const proche = (P, Q, e = 1.5) => dist(P, Q) < e;
/** Symétrique : on projette le point sur la droite, puis on continue d'autant */
const sym = ({ P, Q }, M) => { const u = [Q[0] - P[0], Q[1] - P[1]], t = ((M[0] - P[0]) * u[0] + (M[1] - P[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2), H = [P[0] + t * u[0], P[1] + t * u[1]]; return [2 * H[0] - M[0], 2 * H[1] - M[1]]; };
const memes = (A, B) => A.length === B.length && A.every((P) => B.some((Q) => proche(P, Q)));
const seul = (l) => { if (l.length !== 1) throw new Error(`${l.length} réponses possibles`); return l[0]; };
const quelPoint = (q) => { const s = dessin(q), l = pions(s), A = l.find((p) => p.n === 'A'), B = sym(seul(axes(s)), A.P); return seul(l.filter((p) => p.n !== 'A' && proche(p.P, B))).n; };
/** Milieux des cases coloriées, et fermeture par symétrie jusqu'à ce que rien ne change */
const aColorier = (q) => {
  const s = dessin(q), A = axes(s), l = balises(s, 'rect').map((a) => [+att(a, 'x') + att(a, 'width') / 2, +att(a, 'y') + att(a, 'height') / 2]), n = l.length;
  for (let i = 0; i < l.length; i++) for (const a of A) { const M = sym(a, l[i]); if (!l.some((P) => proche(P, M))) l.push(M); }
  return l.length - n;
};

module.exports = {
  'La figure rouge est-elle le symétrique ?': (q) => {
    const s = dessin(q), a = seul(axes(s)), p = polys(s), B = p.find((x) => /bleu/.test(x.c)).P, R = p.find((x) => /rouge/.test(x.c)).P, I = B.map((M) => sym(a, M)), v = [R[0][0] - B[0][0], R[0][1] - B[0][1]], w = [R[0][0] - I[0][0], R[0][1] - I[0][1]];
    const glisse = memes(R, B.map((M) => [M[0] + v[0], M[1] + v[1]])), long = Math.abs(a.P[0] - a.Q[0]) < 1 ? 1 : 0;
    if (!glisse && !memes(R, I.map((M) => [M[0] + w[0], M[1] + w[1]]))) throw new Error('figure rouge non reconnue');
    const mot = memes(R, I) ? /^Oui/ : glisse ? /glissé/ : Math.abs(w[1 - long]) < 1 ? /décalée/ : Math.abs(w[long]) < 1 ? /distance/ : /jamais/;
    return q.options.map((t) => mot.test(t));
  },
  'Quel point est le symétrique ?': quelPoint,
  'Droites tracées : combien sont des axes ?': (q) => {
    const s = dessin(q), S = polys(s)[0].P, l = traits(s).filter((t) => t.d === '6 4');
    if (l.length !== +texte(q).match(/tracé \$(\d)\$ droites/)[1]) throw new Error('nombre de droites');
    return l.filter((t) => memes(S.map((P) => sym(t, P)), S)).length;
  },
  'Symétrique avec un axe en diagonale': quelPoint,
  "Construction à remettre dans l'ordre": (q, o) => {
    const s = q.statement;
    if (/a été effacé/.test(s)) return o.ordre(q, [/^Tracer le segment/, /^Ouvrir/, /^Avec cet écartement/, /^Garder/, /^Tracer la droite/]);
    if (/sans équerre/.test(s)) return o.ordre(q, [/^Placer deux points/, /premier arc/, /deuxième arc/, /^Nommer/]);
    if (/cercle de centre/.test(s)) return o.ordre(q, [/^Tracer la perp/, /^Sur cette perp/, /étant placé/, /tracer le cercle/]);
    if (/équerre et un compas/.test(s)) return o.ordre(q, [/^Avec l'équerre/, /^Nommer \$H/, /^Piquer/, /^Avec cet/, /^Nommer \$\w'/]);
    return o.ordre(q, [/^Ouvrir/, /^Avec cet/, /^Sans changer/, /^Tracer la droite/]);
  },
  "Cases à colorier pour obtenir un axe": aColorier,
  'Plus près de quel point ?': (q) => { const [, a, b] = texte(q).match(/plus près de \$(\w)\$ que de \$(\w)\$/), l = pions(dessin(q)), P = (n) => l.find((x) => x.n === n).P; return l.filter((x) => /\d/.test(x.n) && dist(x.P, P(a)) < dist(x.P, P(b)) - 0.5).length; },
  'À égale distance de deux maisons': (q) => {
    const s = dessin(q), [A, B] = pions(s).map((x) => x.P), y = Math.max(...traits(s).filter((t) => t.w === 4).map((t) => t.P[1]));
    return seul([...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>(\d+)<\/text>/g)].filter((m) => +m[2] > y).filter((m) => Math.abs(dist([+m[1], y], A) - dist([+m[1], y], B)) < 0.5))[3];
  },
  'Juger une figure et son symétrique': (q, o) => {
    const t = texte(q), n = (re) => +t.match(re)[1], AB = n(/AB = (\d+)/), BC = n(/BC = (\d+)/), xA = n(/\$A\$ est à \$(\d+)\$ cm/), xB = n(/\$B\$ à \$(\d+)\$ cm/);
    if (xA - xB !== AB) throw new Error('distances à l\'axe');
    const P = { A: [-xA, 0], B: [-xB, 0], C: [-xB, BC] }; for (const k of 'ABC') P[k + "'"] = [-P[k][0], P[k][1]];
    const d = (a, b) => dist(P[a], P[b]), eq = (x, y) => Math.abs(x - y) < 1e-9, per = (k) => d('A' + k, 'B' + k) + d('B' + k, 'C' + k) + d('A' + k, 'C' + k);
    return o.multi(q, (s) => {
      let m = s.match(/^\$(\w'?)(\w') = (\d+)\$ cm/); if (m) return eq(d(m[1], m[2]), +m[3]);
      if (/périmètre/.test(s)) return eq(per("'"), (/double/.test(s) ? 2 : 1) * per(''));
      m = s.match(/rectangle en \$(\w')\$/); if (m) { const [u, v] = ["A'", "B'", "C'"].filter((x) => x !== m[1]); return eq(d(m[1], u) ** 2 + d(m[1], v) ** 2, d(u, v) ** 2); }
      m = s.match(/médiatrice du segment \$\[(\w)(\w')\]/); if (m) return [0, 1, 7].every((y) => eq(dist([0, y], P[m[1]]), dist([0, y], P[m[2]])));
      m = s.match(/^Le milieu/); if (m) { const e = Math.abs(P.B[0] + P["B'"][0]) / 2, k = s.match(/à \$(\d+)\$ cm/); return eq(e, k ? +k[1] : 0); }
      throw new Error('affirmation non lue : ' + s);
    });
  },
  'Le sommet mal placé': (q) => { const s = dessin(q), a = seul(axes(s)), l = pions(s), R = l.filter((x) => /rouge/.test(x.c)); return seul(l.filter((x) => /bleu/.test(x.c) && !proche(sym(a, x.P), R.find((y) => y.n === x.n).P))).n; },
  // les demi-droites sont placées dans un repère, leur symétrique par rapport à l'axe, puis l'angle est mesuré ; pour la question inverse, on essaie tous les angles
  'Angle entre une demi-droite et un symétrique': (q) => {
    const t = texte(q), v = (d) => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], ecart = (u, w) => Math.round(Math.acos(u[0] * w[0] + u[1] * w[1]) * 180 / Math.PI), bas = ([x, y]) => [x, -y], n = [...t.matchAll(/(\d+)\^/g)].map((m) => +m[1]);
    if (/On sait que/.test(t)) return seul(Array.from({ length: 89 }, (_, i) => i + 1).filter((a) => ecart(v(a), bas(v(a))) === n[0]));
    return /\{BOA'\}/.test(t) ? ecart(v(n[1]), bas(v(n[0]))) : ecart(v(n[0]), bas(v(n[0])));
  },
  // on fait le tour du trou déplié, coupe après coupe
  'Papier plié puis découpé': (q) => {
    const t = texte(q), l = label(q);
    if (/l'autre côté coupé/.test(t)) { const T = +t.match(/mesure \$(\d+)\$ cm/)[1], a = +l.match(/côté coupé mesure (\d+)/)[1]; return seul(Array.from({ length: T }, (_, i) => i + 1).filter((x) => a + x + x + a === T)); }
    if (/en quatre/.test(l)) { const [a, b] = l.match(/plis : (\d+) cm et (\d+) cm/).slice(1).map(Number), S = [[a, 0], [0, b], [-a, 0], [0, -b]]; return Math.round(S.reduce((s, P, i) => s + dist(P, S[(i + 1) % 4]), 0) * 1e6) / 1e6; }
    const c = l.match(/côtés coupés mesurent ([^.]*?)(?:, le côté|\.)/)[1].match(/\d+/g).map(Number);
    return c.concat(c.slice().reverse()).reduce((s, x) => s + x, 0);
  },
  'Une mosaïque à deux axes': aColorier,
  'Une horloge vue dans un miroir': (q) => {
    const l = traits(dessin(q)).filter((t) => /bleu|rouge/.test(t.c)), tour = (c) => { const [x, y] = l.find((t) => c.test(t.c)).Q, O = l[0].P; return (Math.atan2(-(x - O[0]), -(y - O[1])) / (2 * Math.PI) + 1) % 1; };
    const H = tour(/bleu/) * 12, M = Math.round(tour(/rouge/) * 60) % 60;
    return q.options.map((o) => { const [, h, m] = o.match(/^(\d+) h (\d+)$/).map(Number); return m === M && Math.abs(h + m / 60 - H) < 0.06; });
  },
  // le bon repère est celui qui donne le trajet le plus court : on les essaie tous
  'Le bon rebond au billard': (q) => {
    const s = dessin(q), l = pions(s), [A, B] = ['A', 'B'].map((n) => l.find((x) => x.n === n).P), y = traits(s).find((t) => t.w === 5).P[1];
    return [...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>(\d+)<\/text>/g)].filter((m) => +m[2] > y).map((m) => [dist([+m[1], y], A) + dist([+m[1], y], B), m[3]]).sort((a, b) => a[0] - b[0])[0][1];
  }
};

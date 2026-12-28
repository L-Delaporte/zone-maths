'use strict';
/** 5G3 : chaque réponse est retrouvée d'après l'énoncé et la description de la figure, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const degres = (s) => [...s.matchAll(/(\d+)\^\\circ/g)].map((m) => +m[1]);
const seul = (l) => { if (l.length !== 1) throw new Error(`une seule solution attendue, ${l.length} trouvée(s)`); return l[0]; };
/** Tous les triangles à angles entiers qui conviennent */
const triangles = (ok) => { const l = []; for (let a = 1; a < 179; a++) for (let b = 1; a + b < 180; b++) if (ok(a, b, 180 - a - b)) l.push([a, b, 180 - a - b]); return l; };
/** Direction d'un angle autour d'une droite horizontale coupée par une sécante montante : milieu du secteur */
const PLACES = { 'au-dessus, à droite de la sécante': [1, 1], 'au-dessus, à gauche de la sécante': [1, -1], 'au-dessous, à gauche de la sécante': [-1, -1], 'au-dessous, à droite de la sécante': [-1, 1] };
const P = Math.PI / 180;
/** Angle PSQ en degrés, pour des points en coordonnées */
const mesure = (A, S, B) => { const u = [A[0] - S[0], A[1] - S[1]], v = [B[0] - S[0], B[1] - S[1]]; return Math.round(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / P * 1e6) / 1e6; };

module.exports = {
  // chaque angle est repéré par (droite, haut ou bas, droite ou gauche) ; la définition choisit l'autre
  'Huit angles numérotés': (q) => {
    const l = label(q), n = +q.statement.match(/l'angle \$(\d)\$/)[1], Q = [];
    for (const [, d, s] of l.matchAll(/Sur \((d'?)\) : ([^.]*)\./g)) for (const m of s.matchAll(/angle (\d) ([^;]*?)(?= ;|$)/g)) Q.push({ d, n: +m[1], h: PLACES[m[2]][0], c: PLACES[m[2]][1] });
    if (Q.length !== 8) throw new Error('huit angles attendus');
    const x = Q.find((z) => z.n === n), dedans = (z) => (z.d === 'd' ? z.h < 0 : z.h > 0);
    const ok = /alterne/.test(q.statement) ? (z) => z.d !== x.d && dedans(z) && dedans(x) && z.c === -x.c : /correspondant/.test(q.statement) ? (z) => z.d !== x.d && z.h === x.h && z.c === x.c : (z) => z.d === x.d && z.h === -x.h && z.c === -x.c;
    return seul(Q.filter(ok)).n;
  },
  // on retire les angles l'un après l'autre d'un demi-tour : il ne doit rien rester
  'Trois angles pour un triangle': (q) => q.options.map((o) => degres(q.statement + o).reduce((r, a) => r - a, 180) === 0),
  'Compléter un angle droit, plat ou plein': (q) => {
    const tour = { droit: 1 / 4, plat: 1 / 2, plein: 1 }[q.statement.match(/un angle \*\*(\w+)\*\*/)[1]] * 360, l = [...label(q).matchAll(/un angle de (\d+) degrés/g)].map((m) => +m[1]);
    let x = 0; while (l.reduce((a, b) => a + b, x) < tour) x++; return x;
  },
  // on place les deux rayons et on mesure l'angle entre eux
  'Deux équerres': (q) => {
    const l = label(q), a = /bleue a son plus petit/.test(l) ? 30 : /bleue a le plus grand/.test(l) ? 60 : 90, b = /rouge a un angle aigu/.test(l) ? 45 : 90, sens = /côte à côte/.test(q.statement) ? -1 : 1, r = (t) => [Math.cos(t * P), Math.sin(t * P)];
    return Math.round(mesure(r(a), [0, 0], r(sens * b)));
  },
  "Nature d'un triangle d'après deux angles": (q) => {
    const [a, b] = degres(q.statement), t = seul(triangles((x, y) => x === a && y === b)), droit = t.includes(90), n = new Set(t).size;
    return q.options.map((o) => (o === 'équilatéral' ? n === 1 : o === 'rectangle et isocèle' ? droit && n === 2 : /^rectangle, mais/.test(o) ? droit && n === 3 : /^isocèle/.test(o) ? !droit && n === 2 : !droit && n === 3));
  },
  // hypothèse et conclusion du texte, comparées à celles de chaque phrase
  'Quelle phrase du cours justifie ?': (q) => {
    const [avant, apres] = q.statement.match(/« ([\s\S]*?) »/)[1].split(', donc '), paire = (s) => (/alternes/.test(s) ? 'alt' : /correspondants/.test(s) ? 'cor' : '');
    const but = /parallèles/.test(apres) ? `angles>droites ${paire(avant)}` : /parallèles/.test(avant) ? `droites>angles ${paire(avant)}` : /isocèle/.test(avant) ? 'iso>angles' : /coupent/.test(avant) ? 'opposés' : 'angles>iso';
    return q.options.map((o) => (/opposés/.test(o) ? 'opposés' : /somme/.test(o) ? 'somme' : /^Si un triangle est iso/.test(o) ? 'iso>angles' : /^Si un triangle a/.test(o) ? 'angles>iso' : `${/^Si deux droites parallèles/.test(o) ? 'droites>angles' : 'angles>droites'} ${paire(o)}`) === but);
  },
  // pente de chaque droite par rapport à la sécante, puis comparaison
  'Quelles droites sont parallèles ?': (q) => {
    const pente = {};
    for (const m of label(q).matchAll(/Sur \((\w)\) : (\d+) degrés, ([^.]*)\./g)) { const [h, c] = PLACES[m[3]]; pente[m[1]] = h * c > 0 ? +m[2] : 180 - m[2]; }
    if (Object.keys(pente).length !== 4) throw new Error('quatre droites attendues');
    return q.options.map((o) => { const [x, y] = [...o.matchAll(/\((\w)\)/g)].map((m) => m[1]); return pente[x] === pente[y]; });
  },
  // on construit la table avec des coordonnées, puis on mesure l'angle
  'La table à repasser': (q) => {
    const [, a, b] = label(q).match(/\[AD\], mesure (\d+) degrés.*\[BC\], mesure (\d+) degrés/).map(Number), h = 1, A = [0, h], B = [2, h], D = [h / Math.tan(a * P), 0], K = [2 - h / Math.tan(b * P), 0];
    const t = 2 * Math.tan(b * P) / (Math.tan(a * P) + Math.tan(b * P)), O = [t, h - t * Math.tan(a * P)];
    return Math.round(/widehat\{AOB\}/.test(q.statement) ? mesure(A, O, B) : mesure(B, O, [O[0] + (D[0] - A[0]), O[1] + (D[1] - A[1])])) + 0 * K[0];
  },
  "Justification à remettre dans l'ordre": (q, o) => o.ordre(q, /somme des angles d'un triangle \$ABC\$/.test(q.statement)
    ? [/On trace/, /forment un angle plat/, /remplace d'abord/, /remplace ensuite/, /On obtient/]
    : /isocèle en \$D\$, \$/.test(q.statement) ? [/ont pour somme/, /en mesure la moitié/, /On compare cette mesure/, /pour les droites/, /sont donc parallèles/]
      : [/sont alternes-internes, et les droites/, /donc la même mesure/, /On connaît maintenant/, /On retire cette somme/]),
  // on plie vraiment : image du bord par la symétrie d'axe (AB)
  'La bande de papier pliée': (q) => {
    const x = degres(q.statement)[0], inverse = /widehat\{ACB\} = /.test(q.statement);
    const plie = (t) => { const c = Math.cos(2 * t * P), s = Math.sin(2 * t * P); return mesure([0, 0], [c / s, 1], [1 / Math.tan(t * P), 1]); }; // A(0 ; 0), B et C sur la droite y = 1
    if (!inverse) return Math.round(plie(x));
    return seul(Array.from({ length: 88 }, (_, k) => k + 1).filter((t) => Math.abs(plie(t) - x) < 1e-4));
  },
  // on fait avancer le robot : au total, il fait un tour complet
  'Le robot qui trace un triangle': (q) => {
    const tours = [...q.statement.matchAll(/tourner à gauche de (\d+) degrés/g)].map((m) => +m[1]), inverse = /Combien de degrés/.test(q.statement);
    if (inverse) return seul(Array.from({ length: 178 }, (_, k) => k + 1).filter((a) => tours[0] + tours[1] + 180 - a === 360));
    const a = +q.statement.match(/widehat\{BAC\} = (\d+)/)[1], B = [1, 0], u = [Math.cos(tours[0] * P), Math.sin(tours[0] * P)], v = [Math.cos(a * P), Math.sin(a * P)], r = v[1] / (u[0] * v[1] - u[1] * v[0]) * -1, K = [B[0] + r * u[0], r * u[1]];
    return Math.round(180 - mesure(B, K, [0, 0]));
  },
  // somme des angles d'un polygone régulier, mesurés sur ses coordonnées
  'Découper un polygone en triangles': (q, o) => {
    const S = (n) => { const s = (i) => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n)]; return n * mesure(s(0), s(1), s(2)); }, texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '');
    if (/Combien ce polygone/.test(texte)) { const T = o.num(o.grab(texte, /est \$([\d\\,]+)\^/)[1]); let n = 3; while (S(n) < T - 0.01) n++; return n; }
    const n = +o.grab(texte, /à \$(\d+)\$ côtés|a \$(\d+)\$ côtés/).slice(1).find(Boolean); return Math.round(/chacun/.test(texte) ? S(n) / n : S(n));
  },
  // on cherche l'angle en B pour lequel la construction redonne la mesure connue
  'Deux triangles isocèles côte à côte': (q) => {
    const [, nom, v] = q.statement.match(/On sait que \$\\widehat\{(\w+)\} = (\d+)/), cible = q.statement.match(/Calculer \$\\widehat\{(\w+)\}/)[1];
    const pts = (a) => { const A = [2 * Math.cos(a * P) ** 2, 2 * Math.cos(a * P) * Math.sin(a * P)]; return { A, B: [0, 0], D: [1, 0], C: [2 * A[0] - 1, 0] }; }; // BD = DA = AC = 1
    const m = (a, n) => { const p = pts(a); return mesure(p[n[0]], p[n[1]], p[n[2]]); };
    const a = seul(Array.from({ length: 43 }, (_, k) => k + 1).filter((t) => Math.abs(m(t, nom) - v) < 1e-4)); return Math.round(m(a, cible));
  }
};

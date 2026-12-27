'use strict';
/** 4G2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (points placés dans le plan, comptage, angles). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const entre = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const val = (s) => Number(s.replace(/\{,\}/g, '.').replace(/\\,|\s/g, '').replace(',', '.'));
/** Longueurs « XY = 4{,}5 » écrites dans un texte */
const longueurs = (s) => Object.fromEntries([...s.matchAll(/([A-Z]{2}) = ([\d{},]+)\$ c?m/g)].map((m) => [m[1], val(m[2])]));
/** Triangle quelconque S P Q et droite (MN) parallèle à (PQ) : points d'après les noms */
const thales = (s, t) => { const [, S, P, Q] = s.match(/[Tt]riangle \$?([A-Z])([A-Z])([A-Z])/), X = { [S]: [0.3, 5.1], [P]: [-2.2, 0.4], [Q]: [6.7, 1.3] }; return { S, P, Q, X, place: (n, a, b) => { X[n] = entre(X[a], X[b], t); } }; };

module.exports = {
  // points placés au hasard : seule l'égalité vraie donne deux quotients égaux
  'Des quotients égaux sur une figure': (q) => {
    const s = label(q), { S, P, Q, X, place } = thales(s, 0.37), [, M, N] = s.match(/([A-Z]) est sur \[[A-Z]{2}\], ([A-Z]) est sur/);
    place(M, S, P); place(N, S, Q);
    return q.options.map((o) => { const [a, b, c, d] = [...o.matchAll(/dfrac\{(\w)(\w)\}\{(\w)(\w)\}/g)].flatMap((m) => [dist(X[m[1]], X[m[2]]), dist(X[m[3]], X[m[4]])]); return Math.abs(a / b - c / d) < 1e-9; });
  },
  // largeur du triangle mesurée étagère après étagère
  "Les étagères d'un meuble triangulaire": (q) => {
    const [B, , n, k] = label(q).match(/\d+/g).map(Number); let w = 0; for (let i = 0; i < k; i++) w += B / n;
    return Math.round(w * 1e6) / 1e6;
  },
  // le point de l'arc est retrouvé avec Pythagore, puis l'angle, puis son cosinus
  'Lire un cosinus sur un quart de cercle': (q) => {
    const s = label(q), R = +s.match(/rayon (\d+)/)[1], x = +s.match(/graduation (\d+)/)[1];
    return Math.round(Math.cos(Math.atan2(Math.sqrt(R * R - x * x), x)) * 1e9) / 1e9;
  },
  // on cherche des figures compatibles avec les données : une conclusion est juste si elle est vraie dans toutes
  "Que peut-on déduire d'un milieu ?": (q) => {
    const s = label(q), [, S, P, Q] = s.match(/Triangle (\w)(\w)(\w)/), [, I] = s.match(/\. (\w) est sur \[\w\w\], avec le codage/), J = s.match(/(\w) est sur \[\w\w\](?:, avec le codage \w+ = \w+)?(?:, sans codage)?\. Le segment/)[1];
    const deux = (s.match(/avec le codage/g) || []).length === 2, para = /On sait aussi que/.test(q.statement), figures = [];
    for (const z of [[0, 0], [1.3, 6]]) for (const t of [0.2, 0.5, 0.8]) {
      const X = { [S]: z, [P]: [-3, -2], [Q]: [5, -1] }; X[I] = entre(X[S], X[P], 0.5); X[J] = entre(X[S], X[Q], t);
      const v = (a, b) => [X[b][0] - X[a][0], X[b][1] - X[a][1]], cr = (u, w) => Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9, sc = (u, w) => Math.abs(u[0] * w[0] + u[1] * w[1]) < 1e-9, d = (a, b) => dist(X[a], X[b]);
      if ((deux && t !== 0.5) || (para && !cr(v(I, J), v(P, Q)))) continue;
      figures.push({ par: cr(v(I, J), v(P, Q)), mil: Math.abs(d(S, J) - d(J, Q)) < 1e-9, iso: Math.abs(d(S, P) - d(S, Q)) < 1e-9, dbl: Math.abs(2 * d(I, J) - d(S, Q)) < 1e-9, perp: sc(v(I, J), v(S, Q)) });
    }
    const sens = (o) => (/parallèle/.test(o) ? 'par' : /est le milieu/.test(o) ? 'mil' : /isocèle/.test(o) ? 'iso' : /moitié/.test(o) ? 'dbl' : /perpendiculaire/.test(o) ? 'perp' : null);
    const vrais = q.options.map((o) => (sens(o) ? figures.every((f) => f[sens(o)]) : false));
    return vrais.some(Boolean) ? vrais : q.options.map((o) => !sens(o));
  },
  // points placés sur un cercle, angle droit cherché par produit scalaire
  'Des triangles dans un cercle': (q, o) => {
    const D = [...label(q).matchAll(/\[(\w)(\w)\]/g)].map((m) => [m[1], m[2]]), X = {}, autres = ['R', 'S', 'T', 'U', 'V'].filter((l) => !D.flat().includes(l));
    const met = (l, a) => { X[l] = [Math.cos(a), Math.sin(a)]; };
    D.forEach(([a, b], i) => { met(a, 0.4 + 1.3 * i); met(b, 0.4 + 1.3 * i + Math.PI); }); autres.forEach((l, i) => met(l, 2.6 + 0.77 * i + i * i * 0.31));
    return o.multi(q, (t) => { const l = t.match(/triangle \$(\w)(\w)(\w)/).slice(1); return l.some((a, i) => { const [b, c] = l.filter((_, j) => j !== i); return Math.abs((X[b][0] - X[a][0]) * (X[c][0] - X[a][0]) + (X[b][1] - X[a][1]) * (X[c][1] - X[a][1])) < 1e-9; }); });
  },
  'Quel outil choisir ?': (q) => {
    const s = texte(q), r = /superposables|face à face/.test(s) ? /égalité/ : /prouver que .* parallèle/.test(s) ? /réciproque/ : /\\circ|l'angle que/.test(s) ? /cosinus/ : /parallèle/.test(s) ? /^Le théorème de Thalès/ : /Pythagore/;
    return q.options.map((o) => r.test(o));
  },
  // les vraies longueurs, mesurées sur une figure, sont mises dans chaque ligne
  'Une copie à corriger': (q) => {
    const s = texte(q), { S, P, Q, X } = thales(s, 0), don = longueurs(s.split('calcule')[0]), [M, N] = [...s.matchAll(/\$([A-Z])\$ est sur/g)].map((m) => m[1]);
    const a = don[S + M], g = a + don[M + P], c = don[P + Q], V = { [S + M]: a, [M + P]: g - a, [S + P]: g, [P + Q]: c, [M + N]: c * a / g };
    const num = (t) => { const f = t.match(/dfrac\{(.*?)\}\{(.*?)\}(?=$|\s|\$)/); if (f) return num(f[1]) / num(f[2]); return t.trim().split(/(\\times|\+| - )/).reduce((acc, x, i, l) => { if (i % 2) return acc; const y = V[x.trim()] !== undefined ? V[x.trim()] : val(x); return i === 0 ? y : l[i - 1] === '\\times' ? acc * y : l[i - 1] === '+' ? acc + y : acc - y; }, 0); };
    const lignes = s.split(/\*\*Ligne \d\.\*\*/).slice(1).map((l) => l.split(/\n\nQuel/)[0]);
    return 1 + lignes.findIndex((l) => [...l.matchAll(/\$([^$]*=[^$]*)\$/g)].some((m) => { const v = m[1].split('=').map(num); return v.some((x) => Math.abs(x - v[0]) > 0.006); }));
  },
  // hauteur du toit, puis distance entre deux points
  "Le pan d'un toit": (q) => { const s = texte(q), w = val(s.match(/façade de \$([\d{},]+)\$/)[1]), a = +s.match(/angle de \$(\d+)/)[1]; return Math.round(dist([0, 0], [w / 2, w / 2 * Math.tan(a * Math.PI / 180)]) * 10) / 10; },
  // on éloigne l'objet centimètre par centimètre jusqu'à ce que son angle ne dépasse plus celui de la Lune
  'Cacher la Lune': (q) => { const t = val(texte(q).match(/place .*? de \$([\d{},]+)\$ cm/)[1]), angle = 2 * Math.atan(3500 / 2 / 384000); let d = 1; while (2 * Math.atan(t / 2 / d) > angle) d += 0.01; return Math.round(d); },
  'Une démonstration à reconstituer': (q, o) => (/milieu de chacun/.test(q.statement) ? o.ordre(q, [/est le milieu des deux/, /opposés par le sommet/, /compris entre deux côtés/, /sont homologues/, /Ces côtés homologues/])
    : /Pythagore/.test(q.statement) ? o.ordre(q, [/Pythagore/, /^Donc l'hypoténuse/, /côté adjacent/, /calculatrice/]) : o.ordre(q, [/On commence par/, /De même/, /réciproque/, /^Comme ces droites/, /Il reste à calculer/])),
  // on essaie des largeurs jusqu'à ce que T, Q et S soient alignés
  "La largeur d'une rivière": (q) => { const L = longueurs(texte(q)); let x = 1; while (Math.abs(Math.atan(L.PQ / x) - Math.atan(L.RS / (x + L.PR))) > 1e-9) if (++x > 500) throw new Error('largeur introuvable'); return x; },
  // aire du triangle = aire de deux triangles de hauteur x
  'Un carré dans un triangle rectangle': (q) => { const L = Object.values(longueurs(texte(q))); let x = 0; while (L[0] * x / 2 + L[1] * x / 2 < L[0] * L[1] / 2 - 1e-9) x += 0.5; return x; },
  // milieu de l'échelle en coordonnées, puis distance à l'origine
  "Le chat sur l'échelle": (q) => { const s = texte(q), l = val(s.match(/échelle de \$([\d{},]+)\$ m/)[1]), e = val(s.match(/s'arrête à \$([\d{},]+)\$ m/)[1]); return Math.round(dist([0, 0], [e / 2, Math.sqrt(l * l - e * e) / 2]) * 1e6) / 1e6; }
};

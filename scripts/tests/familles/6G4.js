'use strict';
/** 6G4 : chaque réponse est retrouvée d'après l'énoncé affiché et la description de la figure, par une autre voie que le générateur. */
const label = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/&#39;/g, "'");
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const degres = (s) => [...s.matchAll(/(\d+)(?:\^\\circ|°)/g)].map((m) => +m[1]);
const cm = (s) => [...s.matchAll(/(\d+)\$ cm/g)].map((m) => +m[1]);
/** Le seul entier x de 1 à 359 qui convient */
const seul = (f) => { const l = []; for (let x = 1; x < 360; x++) if (f(x)) l.push(x); if (l.length !== 1) throw new Error(`${l.length} solutions`); return l[0]; };
/** Trois longueurs forment un triangle : on cherche le troisième sommet par le signe de la hauteur au carré (Héron) */
const existe = (a, b, c) => (a + b + c) * (a + b - c) * (a - b + c) * (b + c - a) > 0;

module.exports = {
  'Un triangle posé de travers': (q) => {
    const s = label(q), dr = /Angle droit codé/.test(s), n = /sur les trois côtés/.test(s) && /^.*Même codage sur les/.test(s) ? 3 : /Même codage sur [A-Z]/.test(s) ? 2 : 0;
    return q.options.map((c) => (/rectangle/.test(c) && !/ni.*rectangle/.test(c)) === dr && (n === 3 ? c === 'équilatéral' : n === 2 ? /isocèle/.test(c) && !/pas isocèle|ni isocèle/.test(c) : /pas isocèle|ni isocèle/.test(c)));
  },
  // les deux angles égaux sont aux sommets qui ne portent qu'un seul des côtés égaux
  'Les deux angles égaux': (q) => {
    const s = `${texte(q)} ${label(q)}`; let m, S;
    if ((m = s.match(/isocèle en \$([A-Z])\$/))) S = m[1];
    else if ((m = s.match(/base est \$\[([A-Z])([A-Z])\]\$/))) S = [...s.match(/triangle \$([A-Z]{3})\$/)[1]].find((x) => x !== m[1] && x !== m[2]);
    else { m = s.match(/\$([A-Z])([A-Z]) = ([A-Z])([A-Z])\$/) || s.match(/codage sur ([A-Z])([A-Z]) et ([A-Z])([A-Z])/); S = [m[1], m[2]].find((x) => x === m[3] || x === m[4]); }
    return q.options.map((c) => !/trois/.test(c) && !c.includes(`{${S}}`));
  },
  'Angles lus sur une figure': (q) => { const s = label(q), a = degres(s).concat(/Angle droit/.test(s) ? [90] : []); return seul((x) => x + a[0] + a[1] === 180 && a.length === 2); },
  'Une construction dans le désordre': (q, o) => {
    const s = texte(q);
    if (/circonscrit/.test(s)) return o.ordre(q, [/^Tracer un triangle/, /première médiatrice/, /deuxième médiatrice/, /^Nommer/, /^Placer/, /^Tracer le cercle/]);
    if (/premier arc/.test(s)) return o.ordre(q, [/^Tracer le segment/, /premier arc/, /deuxième arc/, /^Nommer/, /^Relier/]);
    if (/première demi-droite/.test(s)) return o.ordre(q, [/^Tracer le segment/, /première demi-droite/, /deuxième demi-droite/, /^Nommer/]);
    return o.ordre(q, [/^Tracer le segment \$\[..\]\$ de/, /^Au rapporteur/, /^Sur cette/, /^Tracer le segment \$\[..\]\$\.$/]);
  },
  // on liste les longueurs et les angles connus, propriété du triangle isocèle comprise, puis on regarde ce que chaque tracé demande
  'Quel tracé pour placer le troisième sommet ?': (q) => {
    const s = texte(q), [, R, S, U] = s.match(/le triangle \$([A-Z])([A-Z])([A-Z])\$/), sait = new Set(), cle = (a, b) => [a, b].sort().join('');
    for (const m of s.matchAll(/\$([A-Z])([A-Z]) = \d+\$ cm/g)) sait.add(cle(m[1], m[2]));
    for (const m of s.matchAll(/widehat\{([A-Z])\} = \d+/g)) sait.add(m[1]);
    if (/rectangle en/.test(s)) sait.add(s.match(/rectangle en \$([A-Z])/)[1]).add('droit');
    if (/isocèle en/.test(s)) { if (sait.has(cle(R, U))) sait.add(cle(S, U)); if (sait.has(R)) sait.add(S); }
    return q.options.map((c) => (/deux arcs/.test(c) ? sait.has(cle(R, U)) && sait.has(cle(S, U)) : /médiatrice/.test(c) ? false : /perpendiculaire/.test(c) ? sait.has('droit') && sait.has(cle(R, U)) : /et un angle/.test(c) ? sait.has(R) && sait.has(S) : sait.has(R) && sait.has(cle(R, U))));
  },
  'Un triangle caché dans un objet': (q) => { const s = label(q), a = degres(s)[0]; let r = 0; for (let x = 0.5; x < 180; x += 0.5) if ((/angle droit/.test(s) ? x + a + 90 : /, en haut : \d/.test(s) ? 2 * x + a : 2 * a + x) === 180) r = x; return r; },
  'Une mesure lue sur la mauvaise graduation': (q) => { const a = degres(texte(q)), l = [0, 1, 2].filter((i) => a.reduce((s, x, j) => s + (i === j ? 180 - x : x), 0) === 180); if (l.length !== 1) throw new Error('mesure ambiguë'); return 180 - a[l[0]]; },
  'Triangles possibles ou impossibles': (q, o) => o.multi(q, (t) => {
    const a = degres(t), l = cm(t);
    if (l.length === 3) return existe(...l);
    if (/rectangle et isocèle/.test(t)) return true;
    if (/rectangle et équilatéral|un seul angle de/.test(t)) return false;
    if (/chaque angle à la base/.test(t)) return 180 - 2 * a[0] > 0;
    if (/sommet principal/.test(t)) return a[0] < 180;
    return 180 - a[0] - (/rectangle/.test(t) ? 90 : a[1]) > 0;
  }),
  'Isocèle avec deux longueurs connues': (q) => { const [a, b] = cm(texte(q)); let min = Infinity; for (let c = 1; c < 100; c++) if ((c === a || c === b) && existe(a, b, c)) min = Math.min(min, a + b + c); return min; },
  'Trouver le centre du cercle circonscrit': (q) => {
    const s = label(q), P = [...s.matchAll(/([A-Z]|\d) \((\d+) ; (\d+)\)/g)].map((m) => [m[1], +m[2], +m[3]]), S = P.filter(([n]) => /[A-Z]/.test(n));
    const l = P.filter(([n]) => /\d/.test(n)).filter(([, x, y]) => new Set(S.map(([, u, v]) => Math.hypot(u - x, v - y).toFixed(6))).size === 1);
    if (S.length !== 3 || l.length !== 1) throw new Error('centre ambigu'); return +l[0][0];
  },
  // toutes les valeurs de l'angle au sommet principal pour lesquelles l'angle donné apparaît
  'Un angle connu, mais lequel ?': (q) => { const s = texte(q), x = degres(s)[0], l = []; for (let y = 1; y < 180; y++) if (y === x || (180 - y) / 2 === x) l.push(y); return /plus grande/.test(s) ? Math.max(...l) : Math.min(...l); },
  // coordonnées : A au-dessus de [BC], C à l'origine ; on mesure l'angle demandé
  'Deux triangles isocèles côte à côte': (q) => {
    const s = texte(q), [, B, E, F] = s.match(/points \$(.)\$, \$(.)\$ et \$(.)\$/), A = s.match(/On sait que \$(.)/)[1], [, u, v, w, d] = s.match(/widehat\{(.)(.)(.)\} = (\d+)/), but = s.match(/Calculer \$\\widehat\{(.)(.)(.)\}/).slice(1);
    const pose = (b) => { const t = b * Math.PI / 180; return { [E]: [0, 0], [F]: [1, 0], [B]: [-2 * Math.cos(t), 0], [A]: [-Math.cos(t), Math.sin(t)] }; };
    const mes = (P, x, y, z) => { const a = [P[x][0] - P[y][0], P[x][1] - P[y][1]], c = [P[z][0] - P[y][0], P[z][1] - P[y][1]]; return Math.acos((a[0] * c[0] + a[1] * c[1]) / Math.hypot(...a) / Math.hypot(...c)) * 180 / Math.PI; };
    const b = seul((x) => x < 90 && Math.abs(mes(pose(x), u, v, w) - d) < 1e-6); return Math.round(mes(pose(b), ...but) * 1e6) / 1e6;
  },
  'Le quatrième angle d\'un quadrilatère': (q) => { const s = label(q), a = degres(s).concat(/Angles droits/.test(s) ? [90, 90] : []); if (a.length !== 3) throw new Error('trois angles attendus'); return seul((x) => (x + a[0] + a[1] + a[2]) / 180 === 2); },
  // on ajoute des triangles jusqu'à revenir au départ
  'Des triangles autour d\'un point': (q) => { const s = texte(q); if (/Combien de triangles/.test(s)) { const b = degres(s)[0]; let t = 0, n = 0; while (t < 360) { t += 180 - b - b; n++; } if (t !== 360) throw new Error('tour incomplet'); return n; } const n = +s.match(/\$(\d+)\$ triangles/)[1], x = seul((y) => 180 * n - 2 * y * n === 360); return /polygone à/.test(s) ? 2 * x : x; }
};

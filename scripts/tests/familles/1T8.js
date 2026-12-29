'use strict';
/** 1T8 : chaque réponse est retrouvée d'après le seul énoncé affiché et la description des figures, par une autre voie que le générateur. */
const label = (q, i = 0) => [...q.statement.matchAll(/aria-label="([^"]*)"/g)][i][1].replace(/−/g, '-');
const brut = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\{,\}/g, '.');
const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const moins = (p, q) => p.map((v, i) => v - q[i]), scal = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0), norme = (u) => Math.hypot(...u);
const vect = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const points = (s) => [...s.matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]);
const memes = (a, b) => a.length === b.length && a.every((p) => b.some((r) => r[0] === p[0] && r[1] === p[1]));
/** Section du cube unité par le plan passant par P et de normale n : points des douze arêtes, triés autour du centre */
const coupeCube = (P, n) => {
  const pts = [];
  for (const [a, b] of ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'].map((x) => [S[x[0]], S[x[1]]])) {
    const u = scal(moins(a, P), n), v = scal(moins(b, P), n);
    if (u * v <= 1e-12 && Math.abs(u - v) > 1e-9) { const t = u / (u - v), M = a.map((x, i) => x + t * (b[i] - x)); if (!pts.some((r) => norme(moins(r, M)) < 1e-6)) pts.push(M); }
  }
  const c = [0, 1, 2].map((i) => pts.reduce((s, p) => s + p[i], 0) / pts.length), e = moins(pts[0], c), g = vect(n, e), ang = (p) => Math.atan2(scal(moins(p, c), g) / norme(g), scal(moins(p, c), e) / norme(e));
  return pts.sort((p, r) => ang(p) - ang(r));
};
const nature = (P) => {
  const l = P.map((p, i) => norme(moins(P[(i + 1) % P.length], p))), egal = l.every((x) => Math.abs(x - l[0]) < 1e-6), droit = P.every((p, i) => Math.abs(scal(moins(P[(i + 1) % P.length], p), moins(P[(i + P.length - 1) % P.length], p))) < 1e-6);
  return P.length === 3 && egal ? 'Un triangle équilatéral' : P.length === 4 && droit ? (egal ? 'Un carré' : "Un rectangle qui n'est pas un carré") : 'autre';
};

module.exports = {
  // cube : on coupe les douze arêtes et on mesure la section ; cylindre : direction du plan
  "Forme réelle d'une section": (q) => {
    const t = brut(q); let r;
    if (/cylindre/.test(t)) r = /perpendiculaire à son axe/.test(t) ? 'Un cercle' : /incliné/.test(t) ? "Une ellipse qui n'est pas un cercle" : /plus haut que large/.test(t) ? "Un rectangle qui n'est pas un carré" : '';
    else {
      let m, P, n;
      if ((m = t.match(/parallèle à la face \$([A-H]{4})\$/))) { const [a, b, c] = m[1].split('').map((k) => S[k]); n = vect(moins(b, a), moins(c, a)); P = [0.37, 0.37, 0.37]; }
      else if ((m = t.match(/arêtes \$\[(..)\]\$ et \$\[(..)\]\$/))) { P = S[m[1][0]]; n = vect(moins(S[m[1][1]], P), moins(S[m[2][0]], P)); }
      else if ((m = t.match(/avec \$(.)M = .N = .P\$/))) { P = S[m[1]].map((x) => (x ? 0.8 : 0.2)); n = S[m[1]].map((x) => (x ? 1 : -1)); P = [S[m[1]][0] ? 0.6 : 0.4, S[m[1]][1], S[m[1]][2]]; }
      else if (/parallèle à l'arête \$\[BF\]\$/.test(t)) { P = [0.45, 0, 0]; n = vect([0, 0, 1], moins([1, 0.5, 0], P)); }
      r = nature(coupeCube(P, n));
    }
    return q.options.map((o) => o === r);
  },
  // on fait tourner les coordonnées du point
  "Image d'un sommet par une rotation": (q) => {
    const L = label(q).match(/sommets sont (.*)\./)[1].split(', '), [, a, sens] = brut(q).match(/tourne de \$([\d.]+)\^\\circ\$ autour de \$O\$, dans le sens (inverse )?/), dep = L.indexOf(brut(q).match(/image du point \$(.)\$/)[1]);
    const pt = (j) => [Math.sin(2 * Math.PI * j / L.length), Math.cos(2 * Math.PI * j / L.length)], w = (sens ? 1 : -1) * a * Math.PI / 180, [x, y] = pt(dep), im = [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
    return L.find((k, j) => Math.hypot(pt(j)[0] - im[0], pt(j)[1] - im[1]) < 1e-6);
  },
  // position du point rouge lue dans le dessin
  'Repérer un point sur un sol en perspective': (q) => {
    const [, cx, cy] = q.statement.match(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="3\.6"/).map(Number);
    for (let x = 0; x < 7; x++) for (let y = 0; y < 6; y++) if (Math.hypot(35 * x + 17 * y - cx, -16 * y - cy) < 0.2) return '(' + x + ';' + y + ')';
    return null;
  },
  'Un motif vu en perspective': (q) => {
    const M = points(label(q)), bons = [...label(q, 1).matchAll(/Dessin (\d), sommets du motif : ([^.]*)\./g)].filter((m) => memes(points(m[2]), M)).map((m) => m[1]);
    if (bons.length !== 1) throw new Error('un seul dessin doit convenir');
    return q.options.map((o) => o === 'Le dessin ' + bons[0]);
  },
  // image de chaque sommet par les deux symétries, puis comparaison avec chaque choix
  'Deux symétries à la suite': (q) => {
    const d = label(q), M = points(d.split("L'axe")[0]), ax = [...d.matchAll(/L'axe d.? est (vertical|horizontal), à la (?:graduation|hauteur) (\d+)/g)].map((m) => [m[1], +m[2]]);
    if (ax.length !== 2) throw new Error('axes non lus');
    const im = M.map((p) => ax.reduce(([x, y], [k, z]) => (k === 'vertical' ? [2 * z - x, y] : [x, 2 * z - y]), p));
    const v = [im[0][0] - M[0][0], im[0][1] - M[0][1]], glisse = im.every((p, i) => p[0] - M[i][0] === v[0] && p[1] - M[i][1] === v[1]);
    return q.options.map((o) => {
      const m = o.match(/translation de \$(\d+)\$ carreaux vers (.*)$/);
      if (m) { const u = { 'la droite': [1, 0], 'la gauche': [-1, 0], 'le haut': [0, 1], 'le bas': [0, -1] }[m[2]]; return glisse && v[0] === u[0] * m[1] && v[1] === u[1] * m[1]; }
      const f = /centrale/.test(o) ? [-1, -1] : /vertical/.test(o) ? [-1, 1] : [1, -1], c = [0, 1].map((i) => im[0][i] - f[i] * M[0][i]);
      return im.every((p, i) => [0, 1].every((j) => p[j] - f[j] * M[i][j] === c[j]));
    });
  },
  // on essaie toutes les profondeurs
  'Retrouver une profondeur réelle': (q, o) => {
    const t = brut(q), e = +o.grab(t, /échelle \$1\/(\d+)\$/)[1], k = +o.grab(t, /réduction de \$([\d.]+)\$/)[1], f = +o.grab(t, /profondeur mesure \$([\d.]+)\$/)[1];
    return Array.from({ length: 400 }, (_, i) => i).filter((p) => Math.abs(p / e * k - f) < 1e-9)[0];
  },
  "Une construction à remettre dans l'ordre": (q, o) => o.ordre(q, /ellipse de centre/.test(q.statement) && /touche les quatre côtés/.test(q.statement) ? [/^On trace un premier diamètre/, /^Aux extrémités/, /^Ces deux tangentes/, /^En \$U\$/, /^On repasse/]
    : /image d'un cercle/.test(q.statement) ? [/^On dessine le parallélogramme/, /^On trace les diagonales/, /^Par \$O\$/, /^On trace l'ellipse/]
      : /du cube par le plan/.test(q.statement) ? [/^Les points \$A\$/, /^La face du dessus/, /^Cette parallèle/, /^Les points \$N\$/, /^Il ne manque/]
        : /octogone/.test(q.statement) ? [/^On trace un premier/, /^On trace le diamètre/, /^On trace les bissectrices/, /^Ces bissectrices/, /^On relie/] : [/^On trace le segment/, /^On trace le cercle/, /^Ce deuxième/, /^\$\[OM\]\$ est/, /^La droite/]),
  // O en 0, T en R1 : on cherche P par essais
  'Raccorder deux arcs de cercle': (q, o) => {
    const t = brut(q), entre = /T est entre O et P/.test(label(q)), g = /grand arc a pour rayon \$(\d+)\$/.exec(t), p = /petit (?:arc a pour rayon )?\$(\d+)\$/.exec(t), d = /distants de \$(\d+)\$/.exec(t);
    for (let R = 1; R < 80; R++) for (let r = 1; r < R; r++) { const D = Math.abs(entre ? R + r : R - r); if ((!g || R === +g[1]) && (!p || r === +p[1]) && (!d || D === +d[1])) return !g ? R : !p ? r : D; }
    return null;
  },
  "Ce que montre le dessin d'un cube": (q, o) => {
    const k = +o.grab(brut(q), /fuyantes est \$([\d.]+)\$/)[1], seg = (s) => moins(S[s[1]], S[s[0]]), plan = ([x, y, z]) => [x + 0.5 * k * y, z + 0.866 * k * y], dl = (s) => norme(moins(plan(S[s[1]]), plan(S[s[0]])));
    return o.multi(q, (t) => {
      let m;
      if ((m = t.match(/\$(..) = (..)\$/))) return Math.abs(norme(seg(m[1])) - norme(seg(m[2]))) < 1e-9;
      if ((m = t.match(/triangle \$(...)\$ est rectangle en \$(.)\$/))) { const [a, b] = m[1].replace(m[2], '').split(''); return Math.abs(scal(moins(S[a], S[m[2]]), moins(S[b], S[m[2]]))) < 1e-9; }
      if ((m = t.match(/droites \$\((..)\)\$ et \$\((..)\)\$/))) { const u = seg(m[1]), v = seg(m[2]), n = vect(u, v); return norme(n) > 1e-9 && Math.abs(scal(n, moins(S[m[2][0]], S[m[1][0]]))) < 1e-9; }
      if ((m = t.match(/\$\[(..)\]\$ est (plus court que|aussi long que) le segment \$\[(..)\]\$/))) return m[2] === 'plus court que' ? dl(m[1]) < dl(m[3]) - 1e-9 : Math.abs(dl(m[1]) - dl(m[3])) < 1e-9;
      if (/centre de la face/.test(t)) { const c = plan([0.5, 0.5, 1]), a = norme(moins(c, plan(S.E))), b = norme(moins(c, plan(S.G))); return /milieu/.test(t) ? Math.abs(a - b) < 1e-9 : a < b - 1e-9; }
      throw new Error(t);
    });
  },
  // équation du plan z = αx + βy passant par A
  "Quatrième sommet d'une section": (q, o) => {
    const t = brut(q), a = +o.grab(t, /arête \$(\d+)\$/)[1], don = {}; for (const m of t.matchAll(/(BM|DN|CP) = (\d+)/g)) don[m[1]] = +m[2];
    const but = o.grab(t, /Calculer \$(..)\$/)[1], sol = [];
    for (let x = 1; x < a; x++) for (let y = 1; y < a; y++) { const z = (u, v) => x / a * u + y / a * v, h = { BM: z(a, 0), DN: z(0, a), CP: z(a, a) }; if (Object.keys(don).every((k) => Math.abs(h[k] - don[k]) < 1e-9)) sol.push(but === 'GP' ? a - h.CP : h[but]); }
    if (sol.length !== 1) throw new Error('plan non déterminé'); return Math.round(sol[0] * 1e6) / 1e6;
  },
  // longueur de l'hélice, ajoutée petit morceau par petit morceau
  "Une bande enroulée autour d'un cylindre": (q, o) => {
    const t = brut(q), T0 = +o.grab(t, /de \$(\d+)\$ cm de \*\*tour/)[1], k = /exactement un tour/.test(t) ? 1 : +o.grab(t, /exactement \$(\d)\$ tours/)[1], R = T0 / (2 * Math.PI);
    const helice = (H) => { let s = 0, N = 6000 * k, P = [R, 0, 0]; for (let i = 1; i <= N; i++) { const w = 2 * Math.PI * k * i / N, Q = [R * Math.cos(w), R * Math.sin(w), H * i / N]; s += norme(moins(Q, P)); P = Q; } return s; };
    const L = t.match(/mesure \$(\d+)\$ cm de long/);
    if (!L) return Math.round(helice(+o.grab(t, /est \$(\d+)\$ cm\. Quelle est la longueur/)[1]) * 1000) / 1000;
    let a = 0, b = +L[1]; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (helice(c) < +L[1]) a = c; else b = c; } return Math.round(a * 1000) / 1000;
  },
  // on compte les carreaux d'un réseau hexagonal, selon leur distance au centre
  "Mosaïque en couronnes d'hexagones": (q) => {
    const t = brut(q), c = Array(40).fill(0); for (let i = -30; i <= 30; i++) for (let j = -30; j <= 30; j++) { const d = Math.max(Math.abs(i), Math.abs(j), Math.abs(i + j)); if (d < 30) c[d]++; }
    const somme = (n) => c.slice(0, n + 1).reduce((s, x) => s + x, 0); let m;
    if ((m = t.match(/dispose de \$(\d+)\$/))) { let n = 0; while (somme(n + 1) <= +m[1]) n++; return n; }
    if ((m = t.match(/terminée compte \$(\d+)\$/))) return somme(+m[1]);
    return somme(c.indexOf(+t.match(/couronne compte \$(\d+)\$ carreaux\. Combien/)[1]));
  }
};

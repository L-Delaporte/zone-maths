'use strict';
/** G7 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte, description et tracé de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\\,|\u202f/g, '').replace(/\{,\}|,/g, '.'));
const nombres = (s) => (String(s).match(/\d+(?:\{,\}\d+|,\d+)?/g) || []).map(nombre);
const dist = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]);
const proche = (x, y, e = 1e-6) => Math.abs(x - y) <= e * Math.max(1, Math.abs(x), Math.abs(y));

/** Triangles tracés avec un contour de l'épaisseur w : listes de trois points */
const triangles = (q, w) => [...q.statement.matchAll(/<polygon points="([^"]+)"[^>]*stroke-width="([\d.]+)"/g)].filter((m) => m[2] === w).map((m) => m[1].trim().split(/\s+/).map((p) => p.split(',').map(Number)));
/** Textes de la figure : [x, y, texte] */
const mots = (q) => [...q.statement.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]+)</g)].map((m) => [Number(m[1]), Number(m[2]) - 5, m[3]]);
/** Mesure de l'angle au sommet i, en degrés */
const angle = (P, i) => { const [S, A, B] = [P[i], P[(i + 1) % 3], P[(i + 2) % 3]], u = [A[0] - S[0], A[1] - S[1]], v = [B[0] - S[0], B[1] - S[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
/** Pour chaque triangle tracé : { lettre : mesure de l'angle }, chaque lettre étant celle du sommet le plus proche */
const angles = (q, w = '2.2') => triangles(q, w).map((P) => Object.fromEntries(P.map((S, i) => [mots(q).filter((m) => /^[A-Z]$/.test(m[2])).sort((x, y) => dist(x, S) - dist(y, S))[0][2], angle(P, i)])));
/** Lettre du second triangle dont l'angle a la même mesure que celui de la lettre s dans le premier */
const homologue = ([T1, T2], s) => { const l = Object.keys(T2).filter((t) => Math.abs(T2[t] - T1[s]) < 1); if (l.length !== 1) throw new Error(`${l.length} sommets homologues de ${s}`); return l[0]; };

module.exports = {
  // ------------------------------------------------------------------ palier 1
  // les angles sont mesurés sur le tracé, sans regarder les codages
  'Nommer les triangles dans le même ordre': (q, o) => {
    const T = angles(q), nom = o.grab(texte(q), /Celui de gauche s'appelle \$([A-Z]{3})\$/)[1];
    if (T.length !== 2 || T.some((t) => Object.keys(t).length !== 3)) throw new Error('sommets mal lus');
    const code = Object.fromEntries([...label(q).matchAll(/(un|deux|trois) arcs? en ([A-Z])/g)].map((m) => [m[2], m[1]])), r = nom.split('').map((s) => homologue(T, s)).join('');
    if (nom.split('').some((s, i) => code[s] !== code[r[i]])) throw new Error('codages faux');
    return r;
  },
  'Lire les côtés homologues dans les noms': (q, o) => {
    const t = texte(q), [, u, v] = o.grab(t, /triangles \$([A-Z]{3})\$ et \$([A-Z]{3})\$/), [, a, b, c] = o.grab(t, /\\frac\{([A-Z]{2})\}\{([A-Z]{2})\} = \\frac\{\?\}\{([A-Z]{2})\}/), traduit = (s) => s.split('').map((x) => v[u.indexOf(x)]).join('');
    if (traduit(b) !== a) throw new Error('premier quotient faux');
    return traduit(c);
  },
  // les triangles sont comparés par leurs angles, calculés avec les trois côtés
  'Semblables, égaux, ou ni l\'un ni l\'autre ?': (q) => {
    const n = nombres(texte(q)), [p, s] = [n.slice(0, 3), n.slice(3)], ang = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]].map(([x, y, z]) => Math.acos((y * y + z * z - x * x) / (2 * y * z))).sort((x, y) => x - y), tri = (l) => [...l].sort((x, y) => x - y);
    const sem = ang(p).every((x, i) => proche(x, ang(s)[i], 1e-9)), ega = tri(p).join() === tri(s).join();
    if (n.length !== 6 || [p, s].some((l) => 2 * Math.max(...l) >= l[0] + l[1] + l[2] - 1e-9)) throw new Error('triangle impossible');
    return q.options.map((c) => ({ 'Semblables et égaux': sem && ega, 'Semblables, mais pas égaux': sem && !ega, 'Égaux, mais pas semblables': !sem && ega, 'Ni semblables ni égaux': !sem && !ega })[c]);
  },
  // les triangles sont mesurés sur le tracé, puis comparés à la description
  'Même forme sur un quadrillage': (q) => {
    const T = triangles(q, '2').map((P) => { const d = [dist(P[0], P[1]), dist(P[1], P[2]), dist(P[2], P[0])].map((x) => x / 15).sort((x, y) => x - y); if (!proche(d[0] ** 2 + d[1] ** 2, d[2] ** 2, 1e-3)) throw new Error('triangle non rectangle'); return d; });
    const dit = nombres(label(q).replace(/Triangle \d :/g, '')), forme = T.map((d) => d[0] / d[2]), bons = [1, 2, 3, 4].filter((k) => proche(forme[k], forme[0], 1e-3));
    if (T.length !== 5 || T.some((d, i) => !proche(d[0], dit[2 * i], 0.01) || !proche(d[1], dit[2 * i + 1], 0.01))) throw new Error('description fausse');
    if (bons.length !== 1) throw new Error(`${bons.length} triangles semblables`);
    return bons[0];
  },

  // ------------------------------------------------------------------ palier 2
  // les longueurs sont mesurées sur le tracé : une égalité est vraie si les deux quotients mesurés sont les mêmes
  'Choisir la bonne égalité de quotients': (q) => {
    const S = {}; for (const P of triangles(q, '2.2')) for (const X of P) S[mots(q).filter((m) => /^[A-Z]$/.test(m[2])).sort((x, y) => dist(x, X) - dist(y, X))[0][2]] = X;
    if (Object.keys(S).length !== 6) throw new Error('sommets mal lus');
    const l = (c) => dist(S[c[0]], S[c[1]]);
    return q.options.map((c) => { const [, a, b, x, y] = c.match(/^\$\\dfrac\{(\w\w)\}\{(\w\w)\} = \\dfrac\{(\w\w)\}\{(\w\w)\}\$$/), e = Math.abs(l(a) / l(b) / (l(x) / l(y)) - 1); if (e > 0.01 && e < 0.03) throw new Error('égalité presque vraie'); return e <= 0.01; });
  },
  // toutes les formes de triangle (angles entiers) qui vérifient la condition sont dénombrées : il en faut une seule
  'Semblables à coup sûr': (q, o) => {
    const formes = []; for (let a = 1; a < 60; a++) for (let b = a; 180 - a - b >= b; b++) formes.push([a, b, 180 - a - b]);
    formes.push([60, 60, 60]);
    return o.multi(q, (t) => {
      const d = [...t.matchAll(/(\d+)\^\\circ/g)].map((m) => Number(m[1])), iso = /isocèles/.test(t), rect = /rectangles/.test(t);
      if (/retourné|même aire|même périmètre/.test(t)) return /retourné/.test(t);
      return formes.filter((f) => (!iso || f[0] === f[1] || f[1] === f[2]) && (!rect || f.includes(90)) && (!/équilatéraux/.test(t) || f[0] === f[2]) && d.every((x) => f.includes(x))).length === 1;
    });
  },

  // ------------------------------------------------------------------ palier 3
  // la figure est à l'échelle : on y mesure la longueur cherchée, puis on vérifie que les droites ne sont pas parallèles
  'Un papillon sans parallèles': (q, o) => {
    const dit = Object.fromEntries([...label(q).matchAll(/([A-Z]{2}) : ([\d,]+) cm/g)].map((m) => [m[1], nombre(m[2])])), but = o.grab(texte(q), /longueur \$([A-Z]{2})\$/)[1], T = triangles(q, '2.2'), [, t1, t2] = o.grab(label(q), /triangles, ([A-Z]{3}) et ([A-Z]{3})\./);
    const S = {}; t1.split('').forEach((x, i) => { S[x] = T[0][i]; }); t2.split('').forEach((x, i) => { S[x] = T[1][i]; });
    const l = (c) => dist(S[c[0]], S[c[1]]), [a, b] = Object.entries(dit)[0], u = l(a) / b;
    for (const [c, x] of Object.entries(dit)) if (!proche(l(c) / u, x, 0.01)) throw new Error(`figure fausse pour ${c}`);
    if (Math.abs(angle(T[0], 1) - angle(T[1], 1)) > 0.6) throw new Error('angles codés différents');
    const [k, m] = [t1[1], t2[2]], ouv = Math.abs(((S[k][0] - S[t1[2]][0]) * (S[m][1] - S[t2[1]][1]) - (S[k][1] - S[t1[2]][1]) * (S[m][0] - S[t2[1]][0])) / l(k + t1[2]) / l(m + t2[1]));
    if (ouv < 0.1) throw new Error('droites presque parallèles');
    return Math.round(10 * l(but) / u) / 10;
  },
  'Une rédaction de brevet en désordre': (q, o) => {
    const sujet = texte(q).split('Voici, dans le désordre')[0], v = Object.fromEntries([...sujet.matchAll(/\$([A-Z]{2}) = ([\d{},]+)\$/g)].map((m) => [m[1], nombre(m[2])])), [t1, t2] = [...sujet.matchAll(/riangle \$([A-Z]{3})\$/g)].map((m) => m[1]), mes = Object.fromEntries([...sujet.matchAll(/\\widehat\{([A-Z])\} = (\d+)/g)].map((m) => [m[1], +m[2]]));
    const traduit = (s) => s.split('').map((x) => t2[t1.indexOf(x)]).join(''), k = Object.keys(v).filter((c) => v[traduit(c)]).map((c) => v[traduit(c)] / v[c]);
    if (!k.length || k.some((x) => !proche(x, k[0], 1e-9))) throw new Error('données incohérentes');
    // variante par les angles : la longueur écrite dans la dernière étape est recalculée avec le coefficient
    const fin = texte(q).match(/Donc \$([A-Z]{2}) = .*? = ([\d{},]+)\$ cm/);
    if (fin && (!proche(nombre(fin[2]), v[t1[0] + t1[2]] * k[0]) || mes[t1[0]] !== mes[t2[0]] || 180 - mes[t1[0]] - mes[t1[1]] !== mes[t2[2]])) throw new Error('rédaction fausse');
    if (!fin && k.length !== 3) throw new Error('trois quotients attendus');
    return o.ordre(q, fin ? [/la somme des angles/, /^Donc \$\\widehat/, /^Deux paires d'angles/, /^Leurs côtés homologues/, /^On remplace/, /^Donc \$[A-Z]{2} =/] : [/^On range/, /^On calcule les quotients/, /^Les trois quotients sont égaux/, /sont donc semblables/, /^Leurs angles homologues/, /^On conclut/]);
  },

  // ------------------------------------------------------------------ palier 4
  // tracé vérifié (angles droits, angles en O égaux) ; longueurs calculées avec le cosinus de l'angle en O, triangle après triangle
  'Un escargot de triangles': (q, o) => {
    const T = triangles(q, '2'), t = texte(q), [, a, b] = o.grab(t, /\$O[KM] = ([\d{},]+)\$ cm et \$O[LN] = ([\d{},]+)\$ cm/).map(nombre), cos = a / b;
    if (T.length !== 3 || T.some((P) => Math.abs(angle(P, 1) - 90) > 1 || Math.abs(angle(P, 0) - Math.acos(cos) * 180 / Math.PI) > 1)) throw new Error('figure fausse');
    if (/longueur \$ON\$/.test(t)) return +(b / cos / cos).toFixed(4);
    if (/longueur \$OK\$/.test(t)) return +(a * cos * cos).toFixed(4);
    const seuil = 100 * Number(o.grab(t, /dépasse \$(\d+)\$ m/)[1]); let n = 0, cote = a; while (cote <= seuil) { cote /= cos; n++; }
    return n;
  },
  // le pli est l'ensemble des points à égale distance de P et de R ; tout est calculé avec les coordonnées, LM est seulement contrôlé
  'Plier une feuille carrée': (q, o) => {
    const t = texte(q), [, c] = o.grab(t, /carrée de \$([\d{},]+)\$ cm/).map(nombre), [, lp, lm] = o.grab(t, /\$LP = ([\d{},]+)\$ cm et \$LM = ([\d{},]+)\$ cm/).map(nombre), P = [c - lp, 0], R = [c, c];
    const h = (c * c - lp * lp) / (2 * c); if (!proche(h, lm, 1e-6) || !proche(dist(P, [c, h]), dist(R, [c, h]))) throw new Error('LM impossible');
    // image de S (0, c) par la symétrie d'axe le pli, qui passe au milieu de [PR] et lui est perpendiculaire
    const m = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], n = [R[0] - P[0], R[1] - P[1]], e = 2 * ((0 - m[0]) * n[0] + (c - m[1]) * n[1]) / (n[0] ** 2 + n[1] ** 2), S = [-e * n[0], c - e * n[1]], N = [0, P[1] + (S[1] - P[1]) * P[0] / (P[0] - S[0])];
    return +(/longueur \$PN\$/.test(t) ? dist(P, N) : N[1]).toFixed(6);
  },
  // toutes les façons d'associer les côtés sont essayées ; celle qui redonne le premier triangle est écartée
  'Deux triangles presque égaux': (q) => {
    const n = nombres(texte(q)), [p, s] = [n.slice(0, 3), n.slice(3)], trouves = new Set();
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j && proche(s[0] / p[i], s[1] / p[j], 1e-6)) { const x = p[3 - i - j] * s[0] / p[i]; if (!proche(x, p.find((y) => !s.includes(y)), 1e-6)) trouves.add(+x.toFixed(4)); }
    if (n.length !== 5 || trouves.size !== 1) throw new Error(`${trouves.size} réponses`);
    const l = [...p].sort((x, y) => x - y); if (l[0] + l[1] <= l[2]) throw new Error('triangle impossible');
    return [...trouves][0];
  },
  'Un côté connu, mais lequel ?': (q) => {
    const t = texte(q), n = nombres(t), p = n.slice(0, 3), x = n[3], l = [...p].sort((a, b) => a - b); if (n.length !== 4 || l[0] + l[1] <= l[2]) throw new Error('énoncé mal lu');
    const fils = p.map((c) => p.reduce((s, a) => s + a * x / c, 0));
    return +(/plus petite longueur/.test(t) ? Math.min(...fils) : Math.max(...fils)).toFixed(4);
  }
};

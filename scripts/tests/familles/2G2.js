'use strict';
/** 2G2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '');
/** Points A(1 ; 2) et vecteurs u, v, … écrits en colonne */
const points = (s) => { const P = {}; for (const [, n, x, y] of s.matchAll(/(\w) ?\((-?\d+) ; (-?\d+)\)/g)) P[n] = [+x, +y]; return P; };
const vecteurs = (s) => { const W = {}; for (const [, n, x, y] of s.matchAll(/vec\{(\w)\}\\begin\{pmatrix\} (-?\d+) \\\\ (-?\d+) \\end/g)) W[n] = [+x, +y]; return W; };
const moins = (B, A) => [B[0] - A[0], B[1] - A[1]];
const meme = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
/** « 3 carreaux vers la droite et 1 carreau vers le haut » */
const depl = (t) => { const d = [0, 0]; for (const [, n, s] of t.matchAll(/(\d+) carreaux? vers (la droite|la gauche|le haut|le bas)/g)) d[/droite|gauche/.test(s) ? 0 : 1] = /droite|haut/.test(s) ? +n : -n; return d; };
const numero = (P, X) => String([1, 2, 3, 4, 5].find((i) => meme(P[i], X)));
/** Valeur d'une expression vectorielle, connaissant les points */
const vaut = (t, P) => {
  const S = [0, 0];
  for (const [, sg, nb, n, d, a, b] of t.matchAll(/([+-]?) ?(\d*)(?:\\d?frac\{(\d+)\}\{(\d+)\})?\\overrightarrow\{(\w)(\w)\}/g)) { const k = (sg === '-' ? -1 : 1) * (n ? n / d : nb ? +nb : 1); S[0] += k * (P[b][0] - P[a][0]); S[1] += k * (P[b][1] - P[a][1]); }
  return S;
};
const egalite = (t, P) => { const [g, d] = t.replace(/\$/g, '').split(' = '); return meme(vaut(g, P), vaut(d, P)); };
const norme = (t) => Math.hypot(...t);

module.exports = {
  'Image d\'un point sur un quadrillage': (q) => { const s = label(q), P = points(s), d = depl(s); return numero(P, [P.M[0] + d[0], P.M[1] + d[1]]); },
  // On compare les angles et les longueurs des deux déplacements
  'Direction, sens et norme': (q) => {
    const [a, b] = label(q).split('Le vecteur v').map(depl), t = Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]), c = Math.cos(t), l = Math.abs(norme(a) - norme(b)) < 1e-9;
    return q.options.map((o) => (/égaux/.test(o) ? c > 0.999999 && l : /opposés/.test(o) ? c < -0.999999 && l : /même sens/.test(o) ? c > 0.999999 && !l : /contraires/.test(o) ? c < -0.999999 && !l : l && Math.abs(c) < 0.999999));
  },
  'Vecteur déplacement': (q) => { const M = [0, 0], D = { est: [1, 0], ouest: [-1, 0], nord: [0, 1], sud: [0, -1] }; for (const [, n, d] of texte(q).matchAll(/\$(\d+)\$ [a-z ]+? vers (?:l'|le )(est|ouest|nord|sud)/g)) for (let i = 0; i < n; i++) { M[0] += D[d][0]; M[1] += D[d][1]; } return `(${M.join(';')})`; },
  // Le milieu de [AC] est aussi celui de [BD]
  'Construire une somme de même origine': (q) => { const P = points(label(q)); return numero(P, [P.B[0] + P.D[0] - P.A[0], P.B[1] + P.D[1] - P.A[1]]); },
  // On place un vrai triangle, puis on mesure
  'Vecteurs ou longueurs ?': (q, o) => {
    const [, a, b, c] = texte(q).match(/AB = (\d+)\$, \$BC = (\d+)\$ et \$AC = (\d+)/).map(Number), x = (a * a + c * c - b * b) / (2 * a), P = { A: [0, 0], B: [a, 0], C: [x, Math.sqrt(c * c - x * x)] };
    return o.multi(q, (t) => {
      if (/^Si/.test(t)) { const D = /\{CD\}/.test(t) ? [P.C[0] + a, P.C[1]] : [P.C[0] - a, P.C[1]]; return meme([P.A[0] + P.C[0], P.A[1] + P.C[1]], [P.B[0] + D[0], P.B[1] + D[1]]); }
      if (/\\\|/.test(t)) return Math.abs(norme(vaut(t.split(' = ')[0].replace(/\\\|/g, ''), P)) - Number(t.split(' = ')[1].replace(/\$.*/, ''))) < 1e-9;
      return egalite(t, P);
    });
  },
  'Traduire une phrase par une égalité de vecteurs': (q) => {
    const s = texte(q), P = {}, m = (r) => s.match(r); let t;
    if ((t = m(/\$(\w)(\w)(\w)(\w)\$ est un parall/))) [[0, 0], [5, 1], [7, 4], [2, 3]].forEach((p, i) => { P[t[i + 1]] = p; });
    else if ((t = m(/\$(\w)\$ est l'image de \$(\w)\$ .*\{(\w)(\w)\}/))) Object.assign(P, { [t[1]]: [6, 3], [t[2]]: [2, 1], [t[3]]: [-3, 8], [t[4]]: [1, 10] });
    else if ((t = m(/\$(\w)\$ est le symétrique de \$(\w)\$ par rapport à \$(\w)\$/))) Object.assign(P, { [t[1]]: [9, 5], [t[2]]: [1, 1], [t[3]]: [5, 3] });
    else if ((t = m(/\$(\w)\$ est le point du segment \$\[(\w)(\w)\]\$ .*frac\{(\d)\}\{(\d)\}/))) Object.assign(P, { [t[2]]: [0, 0], [t[3]]: [60, 120], [t[1]]: [60 * t[4] / t[5], 120 * t[4] / t[5]] });
    else { t = m(/va de \$(\w)\$ à \$(\w)\$, puis de \$\w\$ à \$(\w)\$/); Object.assign(P, { [t[1]]: [0, 0], [t[2]]: [4, 1], [t[3]]: [3, 6] }); }
    return q.options.map((o) => egalite(o, P));
  },
  // On suit le mobile pas à pas
  'Avec le vent ou le courant': (q) => { const s = texte(q), { u, w } = vecteurs(s), t = +s.match(/en \$(\d+)\$ (?:heures|secondes)/)[1], M = [0, 0]; for (let i = 0; i < t; i++) { M[0] += u[0] + w[0]; M[1] += u[1] + w[1]; } return Math.round(norme(M) * 1e6) / 1e6; },
  'Que fait ce programme ?': (q) => { const A = q.statement.match(/if det\((.*?)\) == 0/)[1].split(', '), f = (e, m) => (/m/.test(e) ? m + Number(e.replace(/[m ]/g, '')) : +e), R = []; for (let m = -20; m <= 20; m++) { const [x, y, z, t] = A.map((e) => f(e, m)); if (x * t - y * z === 0) R.push(m); } if (R.length !== 1) throw new Error('plusieurs valeurs affichées'); return R[0]; },
  // Pentes et longueurs
  'Que conclure de deux vecteurs ?': (q) => {
    const { A, B, C, D } = points(texte(q)), pente = (P, Q) => (Q[1] - P[1]) / (Q[0] - P[0]), par = Math.abs(pente(A, B) - pente(C, D)) < 1e-9, l = Math.abs(norme(moins(B, A)) - norme(moins(D, C))) < 1e-9, milieux = (P, Q, R, S) => meme([P[0] + Q[0], P[1] + Q[1]], [R[0] + S[0], R[1] + S[1]]);
    if (Math.abs(pente(A, B) - pente(A, C)) < 1e-9) throw new Error('points alignés');
    return q.options.map((o) => (/ABCD/.test(o) ? milieux(A, C, B, D) : /ABDC/.test(o) ? milieux(A, D, B, C) : /ne sont pas/.test(o) ? !par : par && !l));
  },
  // On essaie tous les points à coordonnées entières
  'Le point qui annule une somme': (q) => { const s = texte(q), P = points(s), e = s.split('$$')[1].split(' = ')[0]; for (let x = -80; x <= 80; x++) for (let y = -80; y <= 80; y++) if (meme(vaut(e, { ...P, M: [x, y] }), [0, 0])) return `(${x};${y})`; return null; },
  'Deux robots se rencontrent': (q) => { const s = texte(q), { A, B } = points(s), { u, v } = vecteurs(s); for (let t = 0; t < 200; t++) { if (meme(A, B)) return `(${A.join(';')})`; for (const i of [0, 1]) { A[i] += u[i]; B[i] += v[i]; } } return null; },
  // Pour chaque abscisse entière, l'ordonnée est-elle entière ?
  'Points à coordonnées entières d\'un segment': (q) => { const { A, B } = points(texte(q)), [d, f] = A[0] < B[0] ? [A, B] : [B, A]; let n = 0; for (let x = d[0]; x <= f[0]; x++) if (((f[1] - d[1]) * (x - d[0])) % (f[0] - d[0]) === 0) n++; return n; },
  'Déplacements répétés': (q) => { const s = texte(q), { D } = points(s), W = vecteurs(s), n = +s.match(/après \$(\d+)\$/)[1]; for (let i = 0; i < n; i++) { const d = W['uvw'[i % 3]]; D[0] += d[0]; D[1] += d[1]; } return `(${D.join(';')})`; },
  // On vérifie la propriété sur une figure, puis on reconnaît chaque étape
  'Une démonstration à remettre dans l\'ordre': (q, o) => {
    const s = texte(q);
    if (/\(EF\)/.test(s)) {
      const [, sg, n, d, e] = s.match(/\{AE\} = (-?)(?:\\d?frac\{(\d+)\}\{(\d+)\}|(\d+))/), k = (sg ? -1 : 1) * (n ? n / d : +e), x = moins([1 + 3 * k, 2 + 7 * k], [1 + 6 * k, 2 + k]);
      if (Math.abs(x[0] * 6 + x[1] * 3) > 1e-9) throw new Error('pas parallèles');
      return o.ordre(q, [/^D'après la relation de Chasles/, /^En remplaçant/, /on factorise/, /^Avec de nouveau/, /sont donc colinéaires/]);
    }
    if (/est le milieu/.test(s)) return o.ordre(q, [/^D'après/, /^En additionnant/, /^Dans cette somme/, /^Il reste/]);
    const [, a, b] = s.match(/\{AM\} = (\d)\\overrightarrow\{AB\} - (\d)/).map(Number), x = [6 * a - 3 * b - 6, a - 7 * b - 1];
    if (x[0] * 6 + x[1] * 3) throw new Error('pas alignés');
    return o.ordre(q, [/^D'après/, /^En remplaçant/, /^On réduit/, /^Avec de nouveau/, /sont donc colinéaires/]);
  },
  // Carré unité : intersection de la droite (EC) avec l'axe des ordonnées
  'Aligner trois points dans un parallélogramme': (q, o) => {
    const m = texte(q).match(/\{AE\} = (-?)(?:\\dfrac\{(\d+)\}\{(\d+)\}|(\d*))\\overrightarrow\{A([BD])\}/), n = (m[1] ? -1 : 1) * (m[2] ? +m[2] : +(m[4] || 1)), d = +(m[3] || 1);
    if (!texte(q).includes(`\\overrightarrow{AF} = k\\overrightarrow{A${m[5] === 'B' ? 'D' : 'B'}}`)) return null;
    const k = 1 - 1 / (1 - n / d); // ordonnée en x = 0 de la droite qui passe par (1 ; 1) et (n/d ; 0) ; E sur (AD) : les deux axes échangés
    for (let b = 1; b < 60; b++) { const a = Math.round(k * b); if (Math.abs(a / b - k) < 1e-9) return b === 1 ? String(a) : `${a}/${b}`; }
    return null;
  }
};

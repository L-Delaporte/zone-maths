'use strict';
/** 5G2 : chaque réponse est retrouvée d'après l'énoncé et la description de la figure, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const couples = (s) => [...s.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
const OPPOSE = { haut: 'bas', bas: 'haut', droite: 'gauche', gauche: 'droite', dessus: 'dessous', dessous: 'dessus' };
const milieu = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
const egal = (A, B) => Math.abs(A[0] - B[0]) < 1e-6 && Math.abs(A[1] - B[1]) < 1e-6;

module.exports = {
  // chaque mot de position est remplacé par son contraire
  'Reconnaître un demi-tour': (q) => {
    const l = [...label(q).matchAll(/(Modèle|Dessin \d) : (?:toile|lame|pancarte) (?:en|à) (haut|bas|droite|gauche), (?:à |au-)(droite|gauche|dessus|dessous)/g)].map((m) => `${m[2]} ${m[3]}`);
    const but = l[0].split(' ').map((x) => OPPOSE[x]).join(' '), bons = [1, 2, 3, 4].filter((i) => l[i] === but);
    if (l.length !== 5 || bons.length !== 1) throw new Error('dessins mal décrits');
    return bons[0];
  },
  // le point dont le milieu avec A est O
  "Symétrique d'un point sur un quadrillage": (q) => { const [A, O, ...l] = couples(label(q)); const bons = l.map((P, i) => (egal(milieu(A, P), O) ? i + 1 : 0)).filter(Boolean); if (bons.length !== 1) throw new Error('un seul point attendu'); return bons[0]; },
  // positions sur le cercle : deux points opposés ont des coordonnées opposées
  'Juste en face': (q, o) => {
    const n = +label(q).match(/^(\d+) places/)[1], k = +o.grab(q.statement, /(?:place|cheval|numéro) \$(\d+)\$/)[1], P = (i) => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n)];
    for (let i = 1; i <= n; i++) if (egal(P(i), P(k).map((x) => -x))) return i;
    return 'aucune';
  },
  // les sommets sont placés sur un cercle ; l'image d'un point est le point de coordonnées opposées
  'Images dans un polygone régulier': (q) => {
    const [, N, bleu] = label(q).match(/régulier ([A-Z]+), .* En bleu : (?:le|la) \w+ ([^.]*)\./), n = N.length, P = (c) => (c === 'O' ? [0, 0] : [Math.cos(2 * Math.PI * N.indexOf(c) / n), Math.sin(2 * Math.PI * N.indexOf(c) / n)]);
    const lettres = (s) => s.replace(/^\D*?(?=\$)|[^A-Z]/g, ''), im = (c) => [...`${N}O`].find((x) => egal(P(x), P(c).map((y) => -y))), but = [...lettres(bleu)].map(im).sort().join('');
    return q.options.map((x) => [...lettres(x)].sort().join('') === but);
  },
  // un demi-tour autour de chaque point proposé : le triangle bleu arrive-t-il sur le rouge ?
  "Centre d'un demi-tour sur un quadrillage": (q) => {
    const l = couples(label(q)), bleu = l.slice(0, 3), rouge = l.slice(3, 6), bons = l.slice(6).map((c, i) => (bleu.every((S) => rouge.some((R) => egal(milieu(S, R), c))) ? i + 1 : 0)).filter(Boolean);
    if (l.length !== 11 || bons.length !== 1) throw new Error('un seul centre attendu');
    return bons[0];
  },
  // chaque chiffre est une croix de barres sur une grille ; on retourne tout l'écran, puis on relit les chiffres
  "La calculatrice à l'envers": (q) => {
    const DESSIN = { 0: ' _ | ||_|', 2: ' _  _||_ ', 5: ' _ |_  _|', 6: ' _ |_ |_|', 8: ' _ |_||_|', 9: ' _ |_| _|' };
    // barres allumées d'un chiffre, par position (colonne, hauteur) ; un demi-tour change (x, y) en (-x, -y)
    const barres = (c) => { const d = DESSIN[c].match(/.{3}/g), s = []; if (d[0][1] === '_') s.push([0, 2]); if (d[1][1] === '_') s.push([0, 0]); if (d[2][1] === '_') s.push([0, -2]); if (d[1][0] === '|') s.push([-1, 1]); if (d[1][2] === '|') s.push([1, 1]); if (d[2][0] === '|') s.push([-1, -1]); if (d[2][2] === '|') s.push([1, -1]); return s; };
    const cle = (s) => s.map((x) => x.map((y) => y + 0).join()).sort().join(' '), lu = Object.fromEntries(Object.keys(DESSIN).map((c) => [cle(barres(c)), c]));
    const ch = label(q).match(/chiffres ((?:\d ?)+)/)[1].trim().split(' ');
    return ch.map((c) => lu[cle(barres(c).map(([x, y]) => [-x, -y]))]).reduce((s, c) => c + s, '');
  },
  // la mosaïque est relue ligne par ligne ; lue à l'envers, elle donne son image : on compte les différences
  'Mosaïque à compléter': (q) => {
    const d = label(q), [, l, c] = d.match(/(\d+) lignes et (\d+) colonnes/).map(Number), M = Array.from({ length: l }, () => Array(c).fill(0));
    for (const m of d.matchAll(/ligne (\d+), colonnes? ([\d, et]+)/g)) for (const j of m[2].match(/\d+/g)) M[m[1] - 1][j - 1] = 1;
    const a = M.flat(), b = a.slice().reverse();
    return a.filter((x, k) => x !== b[k]).length / 2;
  },
  "Justification à remettre dans l'ordre": (q, o) => o.ordre(q, /parallélogramme/.test(q.statement)
    ? [/centre de symétrie du parallélogramme/, /notée \$P\$/, /^De plus/, /point commun/, /^Ainsi/]
    : [/la somme des trois angles/, /^On en déduit le troisième angle/, /^Par la symétrie de centre/, /^Les deux angles ont donc/]),
  // abscisses sur l'axe de l'haltère, O à l'origine : l'image du centre C est de l'autre côté
  "Longueur d'un haltère": (q, o) => {
    const [, r, d] = o.grab(label(q), /gauche : (\d+) cm\. De C à O : (\d+) cm/).map(Number), gauche = -d, droite = -gauche;
    return /totale/.test(q.statement.split('</svg>')[1]) ? (droite + r) - (gauche - r) : (droite - r) - (gauche + r);
  },
  // le plateau est rempli, puis lu à l'envers
  'Case symétrique sur un plateau numéroté': (q, o) => {
    const [, l, c] = label(q).match(/(\d+) lignes et (\d+) colonnes/).map(Number), k = +o.grab(q.statement, /de la case \$(\d+)\$ par rapport/)[1], M = []; let n = 0;
    for (let i = 0; i < l; i++) { M.push([]); for (let j = 0; j < c; j++) M[i].push(++n); }
    for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) if (M[i][j] === k) return M[l - 1 - i][c - 1 - j];
    return 'aucune';
  },
  // toutes les tailles de roue sont essayées ; les deux nacelles doivent être diamétralement opposées
  "Nacelles d'une grande roue": (q, o) => {
    const [, a, b] = o.grab(label(q), /nacelle (\d+) et la nacelle (\d+)/).map(Number), bons = [];
    for (let n = b; n <= 200; n++) { const P = (i) => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n)]; if (egal(P(a), P(b).map((x) => -x))) bons.push(n); }
    if (bons.length !== 1) throw new Error('une seule taille attendue');
    return bons[0];
  },
  // la figure est reconstruite avec des coordonnées : la pente des côtés vient de AD et de MN
  "Clôture d'une parcelle": (q, o) => {
    const [, L, AD, m, MN] = o.grab(q.statement, /AB = (\d+)\$ m, \$AD = (\d+)\$ m, \$AM = (\d+)\$ m et \$MN = (\d+)\$/).map(Number), e = L - 2 * m, dx = (MN * MN - AD * AD - e * e) / (2 * e), h = Math.sqrt(AD * AD - dx * dx);
    const A = [0, 0], M = [m, 0], D = [dx, h], O = [(L + dx) / 2, h / 2], N = [2 * O[0] - M[0], 2 * O[1] - M[1]], long = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
    if (!(m < L && N[0] > D[0] && N[0] < D[0] + L && Math.abs(long(M, N) - MN) < 1e-6)) throw new Error('figure impossible');
    return Math.round((long(A, M) + long(M, N) + long(N, D) + long(D, A)) * 1e6) / 1e6;
  },
  // les triangles sont construits un par un par demi-tours ; un côté tracé deux fois est à l'intérieur
  "Périmètre d'une frise de triangles": (q, o) => {
    const [, b, g, d] = label(q).match(/base (\d+) cm, côté gauche (\d+) cm, côté droit (\d+) cm/).map(Number), n = +o.grab(q.statement, /compte \$(\d+)\$ triangles/)[1], x = (b * b + g * g - d * d) / (2 * b), bord = new Map();
    let S = [[0, 0], [b, 0], [x, Math.sqrt(g * g - x * x)]];
    for (let i = 0; i < n; i++) {
      for (const [P, Q] of [[S[0], S[1]], [S[1], S[2]], [S[2], S[0]]]) { const k = milieu(P, Q).map((z) => Math.round(z * 1e4)).join(); if (bord.has(k)) bord.delete(k); else bord.set(k, Math.hypot(P[0] - Q[0], P[1] - Q[1])); }
      const c = i % 2 ? milieu(S[0], S[2]) : milieu(S[1], S[2]); S = S.map((P) => [2 * c[0] - P[0], 2 * c[1] - P[1]]);
    }
    return Math.round([...bord.values()].reduce((s, z) => s + z, 0) * 1e6) / 1e6;
  }
};

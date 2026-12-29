/**
 * 5G6 (5e, Prismes droits, cylindres et volumes) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5G6.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, liste, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, T, L, rect, polygone, cercle, ellipse, fleche, cote, droit } = G.atelierFigures;
  const range = (n) => [...Array(n).keys()], N = (x) => Math.round(x * 10) / 10, PT = { d: '5 4', w: 1.5, c: C.gris };
  const cm = (x) => `${txt(x)} cm`, demi = (x) => Math.abs(x * 2 - Math.round(x * 2)) < 1e-9;
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [4.5, 6, 7.5], [7.5, 10, 12.5]]; // triangles rectangles
  /** L'un des triangles ; choix : rangs permis. Pour 6-8-10 et 5-12-13, aire et périmètre sont le même nombre. */
  const tri = (choix) => { const [a, b, c] = TRI[pick(choix)]; return pick([[a, b, c], [b, a, c]]); };

  // ------------------------------------------------------------------ dessins
  /** Prisme : P base vue en entier (devant ou dessus), v décalage vers l'autre base, plein : base coloriée */
  const prisme = (P, v, plein) => {
    const n = P.length, S = (i) => (i + 1) % n, Q = P.map((p) => [p[0] + v[0], p[1] + v[1]]), t = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
    const s = Math.sign(P.reduce((x, p, i) => x + p[0] * P[S(i)][1] - P[S(i)][0] * p[1], 0));
    const vu = P.map((p, i) => s * ((P[S(i)][1] - p[1]) * v[0] - (P[S(i)][0] - p[0]) * v[1]) > 1e-6), lat = (i) => vu[i] || vu[(i + n - 1) % n], I = range(n);
    return I.map((i) => (vu[i] ? '' : t(Q[i], Q[S(i)], PT)) + (lat(i) ? '' : t(P[i], Q[i], PT))).join('') + polygone(P, plein ? { fond: C.bleu, f: 0.22 } : {}) + I.map((i) => (vu[i] ? t(Q[i], Q[S(i)]) : '') + (lat(i) ? t(P[i], Q[i]) : '')).join('');
  };
  const arc = (x, y, a, s, o = {}) => `<path d="M ${N(x - a)} ${N(y)} A ${N(a)} ${N(a * 0.28)} 0 0${s} ${N(x + a)} ${N(y)}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  /** Cylindre debout, centre du haut en (x ; y) ; eau : hauteur du liquide */
  const cyl = (x, y, a, h, eau) => (eau ? rect(x - a, y + h - eau, 2 * a, eau, { fond: C.bleu, f: 0.2, w: 0 }) + ellipse(x, y + h - eau, a, a * 0.28, { fond: C.bleu, f: 0.35, w: 1.2, c: C.bleu }) : '')
    + arc(x, y + h, a, 1, PT) + arc(x, y + h, a, 0) + L(x, y + h + a * 0.28, x, y + h + a * 0.28, { w: 0.1 }) + ellipse(x, y, a, a * 0.28, eau ? {} : { fond: C.bleu, f: 0.22 }) + L(x - a, y, x - a, y + h) + L(x + a, y, x + a, y + h);
  /** Prisme couché à base en triangle rectangle : a en bas, b vertical, c le côté oblique, h la hauteur du prisme ; s = -1 : dessin retourné */
  const couche = ([a, b, c], h, s, plein) => {
    const k = Math.min(112 / a, 92 / b), W = Math.max(64, a * k), H = Math.max(66, b * k), v = [s * 56, -Math.min(34, H * 50 / W)], x = (t) => (s > 0 ? t : -t);
    const P = [[0, 0], [x(W), 0], [x(W), -H]];
    return prisme(P, v, plein) + droit(P[1], P[0], P[2]) + T(x(W / 2), 19, cm(a)) + T(x(W + 64), -H / 2 + v[1] + 5, cm(b), { a: s > 0 ? 'start' : 'end' }) + cote(P[0], P[2], cm(c), P[1]) + T(x(W + 34), 8, cm(h), { a: s > 0 ? 'start' : 'end' });
  };
  /** Le même prisme debout : base horizontale vue de dessus */
  const debout = ([a, b, c], h, s, plein) => {
    const x = (t) => (s > 0 ? t : -t), H = Math.min(120, Math.max(62, 40 + 4 * h)), P = [[0, 0], [x(96), 0], [x(168), -42]];
    return prisme(P, [0, H], plein) + T(x(48), 20, cm(a)) + T(x(132), 8, cm(b)) + cote(P[0], P[2], cm(c), P[1]) + T(x(176), H / 2 - 38, cm(h), { a: s > 0 ? 'start' : 'end' });
  };
  /** Prisme couché à base en forme de maison : w largeur, m murs ; à gauche des murs, texte t écrit en plus par l'appelant */
  const MAISON = [[0, 0], [104, 0], [104, -52], [52, -92], [0, -52]];
  const maison = (w, m, h, plein) => prisme(MAISON, [56, -34], plein) + T(52, 19, cm(w)) + T(-8, -21, cm(m), { a: 'end' }) + T(140, 6, cm(h), { a: 'start' });
  const EN_L = (W, H, w, y, h, plein) => prisme([[0, 0], [150, 0], [150, -40], [62, -40], [62, -110], [0, -110]], [44, -28], plein) + L(62, -110, 150, -110, PT) + L(150, -110, 150, -40, PT)
    + T(75, 19, cm(W)) + T(-8, -50, cm(H), { a: 'end' }) + T(130, -116, cm(w)) + T(156, -84, cm(y), { a: 'start' }) + T(178, -4, cm(h), { a: 'start' });
  /**
   * Patron d'un prisme : base P (sommets dans l'ordre), hauteur h en pixels ; bases collées aux rectangles i (haut) et j (bas).
   * Rend le dessin, les abscisses X des plis et les sommets des deux bases.
   */
  const patron = (P, h, i, j) => {
    const n = P.length, l = P.map((p, k) => Math.hypot(P[(k + 1) % n][0] - p[0], P[(k + 1) % n][1] - p[1])), X = [0];
    l.forEach((v) => X.push(X[X.length - 1] + v));
    const pose = (k, bas) => { const A = P[k], e = [(P[(k + 1) % n][0] - A[0]) / l[k], (P[(k + 1) % n][1] - A[1]) / l[k]]; return P.map((q) => { const d = [q[0] - A[0], q[1] - A[1]], u = Math.abs(d[0] * e[1] - d[1] * e[0]); return [X[k] + d[0] * e[0] + d[1] * e[1], bas ? h + u : -u]; }); };
    const haut = pose(i), bas = pose(j, true);
    return { X, haut, bas, d: polygone(haut, { fond: C.bleu, f: 0.22 }) + polygone(bas, { fond: C.bleu, f: 0.22 }) + rect(0, 0, X[n], h) + range(n - 1).map((k) => L(X[k + 1], 0, X[k + 1], h, { d: '6 4', w: 1.6 })).join('') };
  };
  /** Triangle de côtés p, q, r (pixels) : sommets 0, 1, 2, avec p entre 0 et 1, q entre 1 et 2, r entre 2 et 0 */
  const trois = (p, q, r) => { const x = (p * p + r * r - q * q) / (2 * p); return [[0, 0], [p, 0], [x, Math.sqrt(r * r - x * x)]]; };
  const regulier = (n, c) => range(n).map((k) => { const R = c / 2 / Math.sin(Math.PI / n), t = 2 * Math.PI * k / n; return [R * Math.cos(t), R * Math.sin(t)]; });

  // ------------------------------------------------------------------ messages communs
  const SOLIDES = [
    { a: /pyramide/i, m: 'Une pyramide n\'a qu\'une base, et ses autres faces se rejoignent en un point. Est-ce le cas ici ?' },
    { a: /c[oô]ne/i, m: 'Un cône n\'a qu\'une base, un disque, et il se termine en pointe. Cherche ces deux éléments.' },
    { a: /cylindre/i, m: 'Un cylindre de révolution a deux bases en forme de disque et une surface courbe. Cherche-les ici.' },
    { a: /boule/i, m: 'Une boule n\'a ni base ni sommet : elle est ronde de tous les côtés.' },
    { a: /prisme/i, m: 'Un prisme droit a deux bases superposables et des faces latérales rectangulaires. Compte aussi les côtés de la base annoncée.' },
    { a: /cube/i, m: 'Toutes les faces d\'un cube sont des carrés. Est-ce le cas ici ?' },
    { a: /pavé/i, m: 'Toutes les faces d\'un pavé droit sont des rectangles. Cherche une face qui n\'en est pas un.' }
  ];
  const REGLES = [
    [/arêtes cachées/, 'On doit reconnaître les arêtes cachées au premier coup d\'œil, sans les confondre avec les autres.'],
    [/face avant|base à l'avant|face à nous/, 'Cette face est juste devant nous, parallèle à la feuille. Demande-toi si le dessin la déforme.'],
    [/dire des fuyantes/, 'Les fuyantes représentent des arêtes parallèles du solide. Que devient ce parallélisme sur le dessin ?'],
    [/longueur d'une fuyante/, 'Pense au coefficient, souvent $0{,}5$ : quel effet a-t-il sur une longueur ?'],
    [/Deux arêtes parallèles/, 'Regarde deux arêtes opposées d\'une même face sur le dessin d\'un pavé droit.'],
    [/face du dessus/, 'Deux côtés de cette face sont des fuyantes : ils sont inclinés et réduits. Que devient la figure ?'],
    [/Combien d'arêtes/, 'Cherche le sommet que l\'on ne voit pas, puis compte les arêtes qui en partent.'],
    [/quelle partie/, 'On regarde le cylindre d\'un peu au-dessus. Cherche ce que le cylindre lui-même nous cache.'],
    [/bases d'un cylindre/, 'Ces bases sont horizontales : on les voit de biais. Quelle forme prend alors un disque ?'],
    [/angles droits/, 'Compare la face avant, le dessus et le côté sur le dessin d\'un cube : où les angles sont-ils déformés ?']
  ];
  const COTES = { triangle: 3, quadrilatère: 4, pentagone: 5, hexagone: 6, heptagone: 7, octogone: 8 };
  const DIAM = 'Tu as utilisé le diamètre à la place du rayon. Dans l\'aire d\'un disque, c\'est le rayon qui est au carré.';
  const DOUBLE = 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même, et non par $2$.';
  const MILLE = 'Entre m³, dm³ et cm³, on passe d\'une unité à la suivante en multipliant ou en divisant par $1\\,000$.';
  const MOITIE = 'La base est un triangle : son aire est la moitié de celle d\'un rectangle. As-tu divisé par $2$ ?';

  Object.assign(G, {
    fautes_5G6(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), [a, b, c, d] = o.nombres(texte), pi = Math.PI, au = (x, n = 0) => o.decimal(Math.round(x * 10 ** n) / 10 ** n), bon = Number(String(q.answer).replace(',', '.'));
      switch (q.title) {
        case 'Reconnaître un solide en perspective cavalière': case 'Reconnaître un solide': return SOLIDES;
        case 'Règles de la perspective cavalière': { const r = REGLES.find(([k]) => k.test(texte)); return r ? [{ a: /./, m: r[1] }] : []; }
        case 'Aire d\'un disque : quelle expression ?':
          return [{ a: /^2/, m: 'C\'est le périmètre du cercle, une longueur. Pour une surface, le rayon est multiplié par lui-même.' }, { a: /^\(/, m: 'Ici, $\\pi$ est aussi au carré. Dans la formule, seul le rayon est au carré.' }, { a: /./, m: 'Il manque quelque chose : dans une aire, on multiplie deux longueurs entre elles.' }];
        case 'Périmètre ou aire : quelle expression ?':
          return [{ a: /^\(/, m: 'On cherche une longueur : il n\'y a pas de carré dans la formule du périmètre.' }, { a: /\^2/, m: 'C\'est l\'aire du disque, une surface. Ici, on cherche la longueur du tour.' }, { a: /./, m: 'Pour le tour complet, on multiplie $\\pi$ par le diamètre. Ici, il est multiplié par le rayon.' }];
        case 'Volume et contenance': case 'Conversion de volume : dm³ et Litres': case 'Conversion de volume : m³ en Litres': case 'Conversions de volumes': {
          const f = [1, 10, 100, 1000, 0.1, 0.01, 0.001].filter((k) => Math.abs(a * k - bon) > 1e-9), sens = bon > a ? 0.001 : 1000;
          if (Math.abs(bon - a) < 1e-9) return [{ a: f.map((k) => o.decimal(a * k, 6)), m: 'Compare d\'abord une seule unité de chaque sorte : laquelle est la plus grande ? Récite les égalités entre volumes et contenances.' }];
          return [{ a: o.decimal(a * sens, 6), m: 'Tu as converti dans l\'autre sens. Avec une unité plus petite, il en faut davantage ; avec une unité plus grande, il en faut moins.' }, { a: o.decimal(a), m: 'Le nombre n\'a pas changé. Ces deux unités sont-elles vraiment de même taille ?' }, { a: f.filter((k) => k !== 1 && k !== sens).map((k) => o.decimal(a * k, 6)), m: /mL/.test(texte) ? 'Un litre contient $1\\,000$ mL : c\'est ce nombre qui sert à convertir.' : MILLE + ' Et $1$ dm³, c\'est $1$ L.' }];
        }
        case 'Volume d\'un pavé droit':
          return [{ a: 2 * (a * b + b * c + a * c), m: 'C\'est l\'aire totale des six faces. Le volume compte les cubes à l\'intérieur.' }, { a: [a + b + c, a * b, b * c, a * c], m: 'Tu as additionné les dimensions, ou multiplié deux d\'entre elles seulement. Pour un volume, les trois se multiplient.' }];
        case 'Aire exacte d\'un disque': if (q.fautes) return []; // falls through
        case 'Aire d\'un disque (valeur exacte)':
          return [{ a: 2 * a, m: 'Tu as calculé le double du rayon. ' + DOUBLE }, { a: a, m: 'C\'est le rayon. Dans la formule de l\'aire, il est au carré.' }, { a: 4 * a * a, m: 'Tu as doublé le rayon avant de calculer le carré. L\'énoncé donne déjà le rayon.' }, { a: [au(pi * a * a, 1), au(pi * a * a, 2), au(pi * a * a), au(3.14 * a * a, 2)], m: 'C\'est une valeur approchée de l\'aire. On demande seulement le nombre qui multiplie $\\pi$.' }];
        case 'Aire d\'un disque connaissant son diamètre':
          if (q.fautes) return []; // demi-disque : messages écrits avec la question
          return [{ a: a * a, m: DIAM }, { a: a / 2, m: 'C\'est le rayon : l\'étape est juste. Il reste à calculer son carré.' }, { a: a, m: 'C\'est ce qu\'on obtient avec le double du rayon. ' + DOUBLE }, { a: a * a / 2, m: 'Partage d\'abord le diamètre en deux, puis calcule le carré : l\'ordre change le résultat.' }];
        case 'Aire d\'un disque (valeur approchée)': {
          const r = /diamètre/.test(texte) ? a / 2 : a, A = pi * r * r;
          return [{ a: au(4 * A, 1), m: r === a ? 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' : DIAM }, { a: au(2 * pi * r, 1), m: 'C\'est le périmètre du cercle. ' + DOUBLE }, { a: r * r, m: 'C\'est le carré du rayon. Il reste à le multiplier par $\\pi$.' }, { a: [au(3.14 * r * r, 1), au(3.14 * r * r, 2), au(3 * r * r, 1), au(3.1 * r * r, 1)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
        }
        case 'Faces latérales d\'un prisme droit': case 'Prisme droit : nombre de faces': case 'Prisme droit : nombre de sommets': case 'Prisme droit : nombre d\'arêtes': {
          if (q.fautes && q.fautes.length) return []; // nombre à retrouver : messages écrits avec la question
          const n = Number((texte.match(/\((\d+) côtés\)/) || [])[1]) || COTES[Object.keys(COTES).find((k) => texte.includes(k))], quoi = /latérales/.test(q.title) ? 0 : /faces/.test(q.title) ? 1 : /sommets/.test(q.title) ? 2 : 3;
          return [
            [{ a: n + 2, m: 'Tu as compté les deux bases avec les autres faces. On demande seulement les faces latérales.' }, { a: 3 * n, m: 'C\'est le nombre d\'arêtes du prisme. Combien de rectangles entourent la base ?' }, { a: 2 * n, m: 'C\'est le nombre de sommets du prisme. Combien de rectangles entourent la base ?' }],
            [{ a: n, m: 'C\'est le nombre de faces latérales. As-tu compté toutes les faces du solide ?' }, { a: n + 1, m: 'Un prisme droit a deux bases, une de chaque côté : les as-tu comptées toutes les deux ?' }, { a: [2 * n, 3 * n], m: 'Compte les faces, et non les sommets ou les arêtes : les rectangles, puis les bases.' }],
            [{ a: n, m: 'C\'est le nombre de sommets d\'une seule base. As-tu regardé tout le solide ?' }, { a: 3 * n, m: 'C\'est le nombre d\'arêtes. Un sommet est un point où des arêtes se rejoignent.' }, { a: n + 2, m: 'C\'est le nombre de faces. Un sommet est un point où des arêtes se rejoignent.' }],
            [{ a: 2 * n, m: 'As-tu compté les arêtes des deux bases, et aussi celles qui les relient ?' }, { a: n, m: 'C\'est le nombre d\'arêtes d\'une seule base. As-tu regardé tout le solide ?' }, { a: n + 2, m: 'C\'est le nombre de faces. Une arête est un segment, au bord de deux faces.' }]
          ][quoi];
        }
        case 'Patron d\'un prisme droit':
          return [{ a: (a + b + c) * d, m: 'C\'est l\'aire du grand rectangle. On demande seulement sa longueur.' }, { a: [a + b, b + c, a + c], m: 'Tu as pris deux côtés du triangle. Combien de faces latérales sont mises côte à côte ?' }, { a: a + b + c + d, m: 'Tu as aussi ajouté la hauteur du prisme : c\'est l\'autre dimension du rectangle.' }, { a: a * b * c, m: 'Les faces sont posées bout à bout : leurs longueurs s\'ajoutent.' }];
        case 'Volume d\'un prisme droit : V = B × h': case 'Volume d\'un prisme droit (aire de base donnée)':
          return [{ a: a + b, m: 'Tu as additionné l\'aire et la hauteur. On compte des couches : c\'est une multiplication.' }, { a: a * b / 2, m: 'Tu as divisé par $2$. L\'énoncé donne déjà l\'aire de la base.' }, { a: a * a * b, m: 'L\'aire de la base est déjà calculée : il ne faut pas la mettre au carré.' }];
        case 'Volume d\'un prisme à base triangulaire':
          return [{ a: a * b * c, m: MOITIE }, { a: a * b / 2, m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }, { a: a * b * c / 4, m: 'Tu as divisé deux fois par $2$. Une seule fois suffit, pour l\'aire du triangle.' }, { a: (a + b) * c, m: 'Tu as additionné les deux côtés de l\'angle droit. Pour l\'aire du triangle, on les multiplie, puis on divise par $2$.' }];
        case 'Compléter un dessin en perspective cavalière':
          return [{ a: /./, m: /quadrillage/.test(texte) ? 'Compte les carreaux sur la fuyante déjà tracée, vers le côté puis vers le haut. Les autres fuyantes font le même déplacement.' : 'Cherche le seul sommet que l\'on ne voit pas. Les arêtes cachées sont celles qui en partent.' }];
        case 'Perspective cavalière : le sommet caché':
          return [{ a: /./, m: 'Ce sommet appartient à une face que l\'on voit : la face avant, ou une face du côté où vont les fuyantes.' }];
        case 'Perspective cavalière : longueur d\'une fuyante': {
          const k = +o.nombres(texte.split('coefficient de réduction')[1])[0], P = +o.nombres((texte.match(/(?:profondeur|arête|hauteur) \$[\d{},]+\$ cm(?! et de profondeur)/g) || ['0']).pop())[0];
          return [{ a: P, m: 'C\'est la longueur réelle. Une arête qui part vers l\'arrière est réduite sur le dessin.' }, { a: au(P / k, 3), m: 'Tu as divisé par le coefficient. Une fuyante doit être plus courte que l\'arête réelle.' }, { a: au(P - k, 3), m: 'Tu as soustrait le coefficient. Réduire par un coefficient, c\'est multiplier.' }];
        }
        case 'Perspective cavalière : retrouver une longueur réelle':
          return [{ a: au(a * b, 4), m: 'Tu as réduit une deuxième fois. La longueur réelle est plus grande que celle du dessin.' }, { a: b, m: 'C\'est la longueur sur le dessin. Dans la réalité, cette arête n\'est pas réduite.' }];
        case 'Perspective cavalière : face avant': { const k = +o.nombres(texte.split('coefficient de réduction')[1])[0]; return [{ a: au(bon * k, 3), m: 'Tu as appliqué le coefficient de réduction. Quelles longueurs sont réduites sur le dessin ?' }]; }
        case 'Corriger l\'erreur : volume d\'un cylindre': {
          const r = b / 2, faux = o.nombres(texte.split('**Ligne').pop().split('=').pop())[0];
          return [{ a: faux, m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie chaque ligne avec l\'énoncé.' }, { a: [b * b * a].filter((x) => x !== +faux), m: DIAM }, { a: [2 * r * a].filter((x) => x !== +faux), m: 'Tu as multiplié le rayon par $2$. ' + DOUBLE }, { a: r * r, m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: [au(pi * bon, 1), au(pi * bon), au(pi * bon, 2)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }];
        }
        case 'Trouver l\'erreur : volume d\'un cylindre':
          return [{ a: ['1', '2', '3'].filter((k) => k !== String(q.answer)), m: 'Refais le calcul ligne par ligne, à partir de l\'énoncé. Cherche la première ligne qui n\'est pas d\'accord avec le tien.' }];
        case 'Aire d\'un triangle rectangle': case 'Aire d\'un triangle (Base et Hauteur)':
          return [{ a: a * b, m: 'C\'est l\'aire d\'un rectangle. Le triangle en occupe la moitié.' }, { a: a + b, m: 'Tu as additionné. Pour une aire, on multiplie deux longueurs.' }, { a: 2 * a * b, m: 'Tu as multiplié par $2$. Le triangle est plus petit que le rectangle de mêmes dimensions.' }];
        case 'Du dessin en perspective au volume réel': {
          const n = o.nombres(texte), k = n[0], [B, X] = /cylindre/.test(texte) ? [n[1] * n[1], n[2]] : [n[1] * n[2], n[3]], t = /triangle/.test(texte) ? 2 : 1;
          return [{ a: au(B / t * X, 2), m: 'Tu as utilisé la longueur mesurée sur le dessin. Elle est réduite : cherche d\'abord la longueur réelle.' }, { a: au(B / t * X * k, 3), m: 'Tu as réduit une deuxième fois la longueur du dessin. Pour retrouver la longueur réelle, on divise par le coefficient.' }].concat(t > 1 ? [{ a: au(B * X / k, 2), m: MOITIE }] : []);
        }
        case 'Contenance d\'un récipient':
          return [{ a: a * b * c, m: 'C\'est le volume en cm³. Il reste à le convertir en litres.' }, { a: [a * b * c / 100, a * b * c / 10, a * b * c / 10000].map((x) => o.decimal(x, 4)), m: 'Le volume en cm³ est bon, mais pas la conversion : combien de cm³ y a-t-il dans un litre ?' }];
        case 'Aire d\'un anneau':
          return [{ a: (b - a) ** 2, m: 'Tu as soustrait les rayons, puis calculé un carré. Calcule d\'abord l\'aire de chaque disque.' }, { a: a * a + b * b, m: 'Tu as ajouté les deux aires. L\'anneau est ce qui reste quand on enlève le petit disque.' }, { a: b * b, m: 'C\'est l\'aire du grand disque entier. Il y a un trou au milieu.' }];
        case 'Volume d\'un cylindre (valeur approchée)':
          return [{ a: au(4 * pi * a * a * b), m: 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' }, { a: au(2 * pi * a * b), m: 'C\'est ce qu\'on obtient avec $2 \\times R$ au lieu de $R^2$. ' + DOUBLE }, { a: au(pi * a * a), m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: a * a * b, m: 'Il manque $\\pi$ : la base est un disque, et non un carré.' }, { a: au(pi * a * a * b, 1), m: 'Le calcul est bon. Relis la consigne d\'arrondi.' }, { a: [au(3.14 * a * a * b), au(3.14 * a * a * b, 2), au(3 * a * a * b)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
        case 'Volume exact d\'un cylindre de révolution': case 'Volume d\'un cylindre de révolution (valeur exacte)':
          return [{ a: 2 * a * b, m: 'Tu as multiplié le rayon par $2$. ' + DOUBLE }, { a: 4 * a * a * b, m: 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' }, { a: a * b, m: 'Il manque le carré : l\'aire de la base utilise deux fois le rayon.' }, { a: a * a, m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: [au(pi * a * a * b, 1), au(pi * a * a * b), au(pi * a * a * b, 2)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }];
        case 'Patron d\'un cylindre':
          return [{ a: au(pi * a, 1), m: 'C\'est la moitié du tour. L\'énoncé donne le rayon : le périmètre du cercle utilise le diamètre.' }, { a: 2 * a, m: 'C\'est le diamètre. Le rectangle fait tout le tour du disque.' }, { a: au(pi * a * a, 1), m: 'C\'est l\'aire du disque. On cherche une longueur : celle du tour.' }, { a: [au(6.28 * a, 1), au(6.28 * a, 2)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
        case 'Périmètre exact d\'un cercle (Rayon)': return [{ a: a * a, m: 'C\'est le nombre qui sert pour l\'aire du disque. Le périmètre est une longueur : il n\'y a pas de carré.' }, { a: a, m: 'Tu as multiplié $\\pi$ par le rayon. Pour le tour complet, il faut le diamètre.' }];
        case 'Périmètre exact d\'un cercle (Diamètre)': return [{ a: 2 * a, m: 'C\'est ce qu\'on obtient en doublant le diamètre. C\'est le rayon que l\'on double pour obtenir le diamètre.' }, { a: a / 2, m: 'C\'est le rayon. Le périmètre s\'obtient en multipliant $\\pi$ par le diamètre.' }, { a: a * a / 4, m: 'C\'est le nombre qui sert pour l\'aire du disque. Ici, on cherche la longueur du tour.' }];
        case 'Retrouver le rayon d\'un disque': return [{ a: a / 2, m: 'Tu as divisé par $2$. On cherche un nombre qui, multiplié par lui-même, donne le nombre placé devant $\\pi$.' }, { a: 2 * bon, m: 'C\'est le diamètre du disque. L\'énoncé demande son rayon.' }, { a: a, m: 'C\'est le carré du rayon. Quel nombre a ce carré ?' }];
        case 'Retrouver le diamètre d\'un disque': return [{ a: bon / 2, m: 'C\'est le rayon : l\'étape est juste. Il reste à trouver le diamètre.' }, { a: a / 2, m: 'Tu as divisé par $2$. Cherche d\'abord le nombre qui, multiplié par lui-même, donne le nombre placé devant $\\pi$.' }, { a: a, m: 'C\'est le carré du rayon. Quel nombre a ce carré ?' }, { a: 2 * a, m: 'Tu as doublé le carré du rayon. Trouve d\'abord le rayon.' }];
        case 'Défi : hauteur d\'un prisme':
          return [{ a: o.decimal(c / (a * b), 4), m: MOITIE }, { a: a * b / 2, m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser le volume.' }, { a: c * a * b / 2, m: 'Tu as multiplié le volume par l\'aire de la base. Pour retrouver un facteur, on divise.' }, { a: o.decimal(c / (a + b), 4), m: 'Tu as divisé par la somme des deux côtés. On divise par l\'aire de la base.' }];
        case 'Défi : remplir un aquarium': {
          const V = a * b * c;
          return [{ a: V / 1000, m: 'C\'est le volume en litres. Il reste à trouver la durée, avec le débit du robinet.' }, { a: au(V / d, 1), m: 'Tu as divisé des cm³ par des litres. Convertis d\'abord le volume en litres.' }, { a: V / 1000 * d, m: 'Tu as multiplié par le débit. Chaque minute, le robinet verse une partie du volume : combien de fois ?' }, { a: [au(V / 100 / d, 1), au(V / 10000 / d, 2)], m: 'Vérifie la conversion : combien de cm³ y a-t-il dans un litre ?' }];
        }
        case 'Défi : Aire d\'une surface complexe par soustraction':
          return [{ a: a * b - c * d, m: 'Tu as enlevé un rectangle entier. Le coin découpé est un triangle.' }, { a: a * b, m: 'C\'est l\'aire de la plaque avant la découpe.' }, { a: a * b + c * d / 2, m: 'Tu as ajouté le coin. Il est découpé : la plaque devient plus petite.' }, { a: c * d / 2, m: 'C\'est l\'aire du coin découpé. On demande ce qui reste de la plaque.' }];
        case 'Défi : cylindre dans un pavé': {
          const P = c * c * b, V = pi * a * a * b;
          return [{ a: au(V), m: 'C\'est le volume du cylindre. On demande la place qui reste autour.' }, { a: P, m: 'C\'est le volume de la boîte vide. Le cylindre en occupe une partie.' }, { a: [au(P - V, 1), au(P - V, 2)], m: 'Le calcul est bon. Relis la consigne d\'arrondi.' }, { a: au(P - 2 * pi * a * b), m: DOUBLE + ' Reprends l\'aire de la base du cylindre.' }];
        }
        case 'Défi : Contenance d\'une citerne en litres':
          return [{ a: ['1,57', '1,6', '1,571', '1,5708'], m: 'C\'est le volume en m³. Il reste à le convertir en litres.' }, { a: ['157', '157,1', '15708', '16'], m: MILLE + ' Et $1$ dm³, c\'est $1$ L.' }, { a: ['6283', '6283,2'], m: DIAM }, { a: ['1570', '1570,8'], m: 'Le calcul est bon. Relis la consigne d\'arrondi, et garde la touche $\\pi$ jusqu\'au bout.' }];
        default: return [];
      }
    },

    familles_5G6() {
      return {
        1: [
          () => { // hauteur d'un prisme couché ou debout
            const s = pick([1, -1]), f = pick([0, 0, 1, 1, 2]), t = tri([0, 1, 2, 3, 4, 5]), w = pick([6, 8, 10, 12]), m = cherche(() => rnd(3, 9), (x) => x !== w), base = f < 2 ? t : [w, m], h = cherche(() => rnd(3, 24), (x) => !base.includes(x));
            const S = (p) => (f === 2 ? maison(w, m, h, p) : (f ? debout : couche)(t, h, s, p));
            const dit = f === 2 ? `Prisme droit posé sur une face rectangulaire. Une base, face à nous, a la forme d'une maison : largeur ${w} cm, murs de ${m} cm, toit pointu. L'arête qui part vers l'arrière mesure ${h} cm.`
              : `Prisme droit ${f ? 'debout' : 'couché'}. ${f ? 'Ses bases sont horizontales' : 'Une base est face à nous'} : ce sont des triangles rectangles de côtés ${t[0]} cm, ${t[1]} cm et ${t[2]} cm. ${f ? 'Les arêtes verticales mesurent' : 'Les arêtes qui partent vers l\'arrière mesurent'} ${h} cm.`;
            return exo({
              title: 'Hauteur d\'un prisme couché ou debout', skill: 'Repérer les bases et la hauteur d\'un prisme droit',
              statement: `Voici un prisme droit. Le dessin n'est pas à l'échelle. ${fig(dit, S())}**Quelle est la hauteur de ce prisme, en cm ?**`, answer: String(h),
              hint1: 'Cherche d\'abord les deux bases : deux faces superposables et parallèles. Toutes les autres faces sont des rectangles.', hint2: 'La hauteur est la longueur d\'une arête qui relie les deux bases.',
              solution: `Les bases sont ${f === 2 ? 'les deux faces en forme de maison' : 'les deux triangles'}. L'une d'elles est coloriée ci-dessous.${fig('Le même prisme, avec une base coloriée. ' + dit, S(true))}La hauteur du prisme est la longueur des arêtes qui relient les deux bases : $${h}$ cm.`,
              fautes: base.map((x, i) => ({ a: String(x), m: i === 1 && f !== 1 ? 'Cette longueur est verticale sur le dessin, mais c\'est un côté de la base. La hauteur du prisme relie les deux bases.' : 'C\'est la longueur d\'un côté de la base. La hauteur du prisme relie les deux bases.' }))
            });
          },
          () => { // du patron au solide
            const k = pick(['cube', 'pave', 'tri', 'tri', 'poly', 'cyl']); let d, dit, bon, faux, pourquoi;
            if (k === 'cyl') {
              const a = rnd(18, 27), h = rnd(50, 95), W = 2 * Math.PI * a, x = rnd(a, W - a), y = rnd(a, W - a);
              d = rect(0, 0, W, h) + cercle(x, -a, a, { fond: C.bleu, f: 0.22 }) + cercle(y, h + a, a, { fond: C.bleu, f: 0.22 });
              dit = 'Patron formé d\'un rectangle et de deux disques de même rayon, l\'un au-dessus et l\'autre en dessous.'; bon = 'Un cylindre de révolution'; faux = ['Un cône de révolution', 'Un pavé droit', 'Un prisme droit à base triangulaire', 'Une boule'];
              pourquoi = 'Les deux disques sont les bases. Le rectangle s\'enroule autour d\'eux : il forme la surface courbe.';
            } else {
              const n = k === 'tri' ? 3 : k === 'poly' ? pick([5, 6]) : 4, c = rnd(44, 58), l = cherche(() => rnd(30, 80), (x) => Math.abs(x - c) > 12), u = rnd(26, 46);
              const P = k === 'tri' ? trois(...cherche(() => [rnd(55, 95), rnd(55, 95), rnd(55, 95)], ([x, y, z]) => x + y > z + 25 && x + z > y + 25 && y + z > x + 25)) : k === 'poly' ? regulier(n, n === 5 ? 44 : 38) : k === 'cube' ? [[0, 0], [c, 0], [c, c], [0, c]] : [[0, 0], [c, 0], [c, u], [0, u]];
              const h = k === 'cube' ? c : k === 'pave' ? l : rnd(55, 100), Q = patron(P, h, rnd(0, n - 1), rnd(0, n - 1)), nom = { 5: 'pentagon', 6: 'hexagon' }[n];
              d = Q.d; dit = { cube: 'Patron formé de six carrés superposables : quatre en ligne, un au-dessus et un en dessous.', pave: 'Patron formé de six rectangles : quatre en ligne, un au-dessus et un en dessous. Ils ne sont pas tous carrés.', tri: 'Patron formé de trois rectangles en ligne et de deux triangles superposables, l\'un au-dessus et l\'autre en dessous.', poly: `Patron formé de ${n === 5 ? 'cinq' : 'six'} rectangles en ligne et de deux ${nom}es superposables, l'un au-dessus et l'autre en dessous.` }[k];
              bon = { cube: 'Un cube', pave: 'Un pavé droit', tri: 'Un prisme droit à base triangulaire', poly: `Un prisme droit à base ${nom}ale` }[k];
              faux = { cube: ['Une pyramide à base carrée', 'Un prisme droit à base triangulaire', 'Un cylindre de révolution'], pave: ['Un cube', 'Une pyramide à base rectangulaire', 'Un prisme droit à base triangulaire'], tri: ['Une pyramide à base triangulaire', 'Un pavé droit', 'Un prisme droit à base pentagonale', 'Un cône de révolution'], poly: [`Une pyramide à base ${nom}ale`, `Un prisme droit à base ${n === 5 ? 'hexagonale' : 'pentagonale'}`, 'Un prisme droit à base triangulaire', 'Un cylindre de révolution'] }[k];
              pourquoi = { cube: 'Les six faces sont des carrés superposables.', pave: 'Les six faces sont des rectangles, superposables deux à deux, et elles ne sont pas toutes carrées.', tri: 'Les deux triangles sont les bases. Les trois rectangles sont les faces latérales.', poly: `Les deux bases ont $${n}$ côtés. Il y a donc $${n}$ faces latérales, des rectangles.` }[k];
            }
            return qcm({
              title: 'Quel solide obtient-on avec ce patron ?', skill: 'Relier un patron et un solide',
              statement: `Voici le patron d'un solide.${fig(dit, d)}**Quel solide obtient-on en le pliant ?**`, bon, faux: melange(faux).map((x) => [x, SOLIDES.find((y) => y.a.test(x)).m]),
              hint1: 'Compte les rectangles, puis regarde la forme des autres faces.', hint2: 'Les faces coloriées sont deux faces parallèles du solide. Quelle est leur forme ?',
              solution: `${pourquoi}\n\nOn obtient ${bon.charAt(0).toLowerCase()}${bon.slice(1)}.`
            });
          }
        ],
        2: [
          () => { // choisir le calcul, avec une longueur inutile
            const p = 'Quel calcul donne le volume ?', sk = 'Choisir les longueurs utiles pour un volume';
            if (rnd(1, 3) === 1) {
              const r = rnd(3, 9), h = cherche(() => rnd(4, 20), (x) => x !== r && x !== 2 * r), a = 26 + 3 * r, H = 60 + 3 * h;
              return qcm({
                title: p, skill: sk, statement: `Voici un cylindre de révolution. Le dessin n'est pas à l'échelle.${fig(`Cylindre de révolution debout, de diamètre ${2 * r} cm et de hauteur ${h} cm.`, cyl(0, 0, a, H) + L(-a, 0, a, 0, { c: C.rouge }) + T(0, -a * 0.28 - 8, `diamètre ${2 * r} cm`, { c: C.rouge }) + T(a + 8, H / 2, cm(h), { a: 'start' }))}**Quel calcul donne son volume, en cm³ ?**`,
                bon: `$\\pi \\times ${r}^2 \\times ${h}$`, faux: melange([[`$\\pi \\times ${2 * r}^2 \\times ${h}$`, DIAM], [`$2 \\times \\pi \\times ${r} \\times ${h}$`, 'Tu as pris le périmètre de la base. Pour un volume, on multiplie l\'aire de la base par la hauteur.'], [`$\\pi \\times ${r} \\times ${h}$`, 'Il manque le carré : dans l\'aire d\'un disque, le rayon est multiplié par lui-même.'], [`$(\\pi \\times ${r})^2 \\times ${h}$`, 'Ici, $\\pi$ est aussi au carré. Dans la formule, seul le rayon est au carré.']]),
                hint1: 'Le volume est l\'aire de la base multipliée par la hauteur. Quelle est la forme de la base ?', hint2: `La longueur ${2 * r} cm est un diamètre. Quel est le rayon ?`,
                solution: `La base est un disque de rayon $${2 * r} \\div 2 = ${r}$ cm. Son aire est $\\pi \\times ${r}^2$ cm².\n\nOn multiplie par la hauteur : $\\pi \\times ${r}^2 \\times ${h}$.`
              });
            }
            const t = tri([0, 3, 4, 5]), [a, b, c] = t, h = cherche(() => rnd(4, 24), (x) => !t.includes(x)), f = rnd(0, 1), s = pick([1, -1]);
            return qcm({
              title: p, skill: sk, statement: `Voici un prisme droit. Sa base est un triangle rectangle. Le dessin n'est pas à l'échelle.${fig(`Prisme droit ${f ? 'debout' : 'couché'}. Sa base est un triangle rectangle : les côtés de l'angle droit mesurent ${a} cm et ${b} cm, le troisième côté ${c} cm. La hauteur du prisme est ${h} cm.`, (f ? debout : couche)(t, h, s, true) + (f ? droit([s * 96, 0], [0, 0], [s * 168, -42]) : ''))}**Quel calcul donne son volume, en cm³ ?**`,
              bon: `$\\dfrac{${a} \\times ${b}}{2} \\times ${h}$`,
              faux: melange([[`$${a} \\times ${b} \\times ${h}$`, MOITIE], [`$\\dfrac{${a} \\times ${c}}{2} \\times ${h}$`, 'Ces deux côtés du triangle ne sont pas perpendiculaires. Pour l\'aire, prends les deux côtés de l\'angle droit.'], [`$(${a} + ${b} + ${c}) \\times ${h}$`, 'Tu as pris le périmètre de la base. On obtient ainsi l\'aire des faces latérales, et non le volume.'], [`$\\dfrac{${b} \\times ${c}}{2} \\times ${h}$`, 'Ces deux côtés du triangle ne sont pas perpendiculaires. Pour l\'aire, prends les deux côtés de l\'angle droit.']]),
              hint1: 'Le volume est l\'aire de la base multipliée par la hauteur du prisme.', hint2: 'Pour l\'aire du triangle, il faut deux côtés perpendiculaires. Une des longueurs du dessin ne sert pas.',
              solution: `La base est un triangle rectangle. Son aire est $\\dfrac{${a} \\times ${b}}{2}$ cm². Le côté de $${c}$ cm ne sert pas.\n\nOn multiplie par la hauteur du prisme : $\\dfrac{${a} \\times ${b}}{2} \\times ${h}$.`
            });
          },
          () => { // segments qui se recollent
            const l = melange(pick([[4, 5, 7], [5, 6, 8], [5, 7, 9], [6, 7, 10], [6, 8, 9], [4, 6, 7]])), u = 285 / (l[0] + l[1] + l[2]), h = rnd(52, 76), i = rnd(0, 2), j = rnd(0, 2), Q = patron(trois(...l.map((x) => x * u)), h, i, j);
            const n = pick(['EFGHIJKLMN', 'KLMNPQRSTU', 'GHIJKLMNPQ']).split(''), X = Q.X, t = X.map((x, k) => n[k]), b = X.map((x, k) => n[4 + k]), U = n[8], V = n[9], seg = (x, y) => `$[${x}${y}]$`;
            const nomme = (x, y, s, k, m, bas) => T(x + (k === m ? -11 : k === m + 1 ? 11 : 0), y, s, { g: 700, c: C.vert, h: bas });
            const d = Q.d + X.map((x, k) => nomme(x, -8, t[k], k, i) + nomme(x, h + 18, b[k], k, j)).join('') + T(Q.haut[(i + 2) % 3][0], Q.haut[(i + 2) % 3][1] - 8, U, { g: 700, c: C.vert }) + T(Q.bas[(j + 2) % 3][0], Q.bas[(j + 2) % 3][1] + 18, V, { g: 700, c: C.vert });
            // côté k + 1 ou k + 2 de la base du haut ou du bas, et le segment du grand rectangle de même rang
            const [z, k, pt] = pick([[t, i, U], [b, j, V]]), r = rnd(1, 2), rang = (k + r) % 3, cotes = seg(...(r === 1 ? [z[k + 1], pt] : [pt, z[k]])), bon = seg(z[rang], z[rang + 1]), autre = z === t ? b : t;
            const inverse = rnd(0, 2) === 0, q0 = inverse ? bon : cotes, rep0 = inverse ? cotes : bon;
            const loin = 'Ce segment se recolle ailleurs. Suis le pliage : les faces qui se touchent doivent avoir ici un côté de même longueur.';
            const faux = inverse ? [[seg(...(r === 1 ? [pt, z[k]] : [z[k + 1], pt])), 'C\'est un côté du bon triangle, mais compare sa longueur avec celle du segment demandé.'], [seg(t[0], b[0]), 'Ce segment est au bout du grand rectangle : il se recolle avec l\'autre bout.'], [seg(z[(rang + 1) % 3], z[(rang + 1) % 3 + 1]), loin]]
              : [[seg(z[3 - k - rang], z[4 - k - rang]), 'Ce segment borde bien le grand rectangle, mais compare sa longueur avec celle du segment demandé.'], [seg(autre[rang], autre[rang + 1]), 'La longueur convient, mais ce segment est de l\'autre côté du grand rectangle : il touche l\'autre base.'], [seg(t[3], b[3]), 'Ce segment est au bout du grand rectangle : il se recolle avec l\'autre bout.']];
            return qcm({
              title: 'Deux segments qui se recollent', skill: 'Imaginer le pliage d\'un patron',
              statement: `Voici le patron d'un prisme droit à base triangulaire. Les pointillés sont des plis.${fig(`Patron d'un prisme droit. Un grand rectangle est partagé en trois faces de largeurs ${liste(l)} unités. Ses points sont, de gauche à droite, ${t.join(', ')} en haut et ${b.join(', ')} en bas. Un triangle de sommets ${t[i]}, ${t[i + 1]} et ${U} est au-dessus, un triangle de sommets ${b[j]}, ${b[j + 1]} et ${V} est en dessous.`, d)}**Quand on plie, quel segment se recolle avec ${q0} ?**`,
              bon: rep0, faux: faux.filter(([x]) => x !== q0), hint1: 'Deux segments qui se recollent ont la même longueur.', hint2: `Imagine que l'on relève le triangle ${z === t ? 'du haut' : 'du bas'} : ses trois côtés viennent border les trois faces rectangulaires.`,
              solution: `Le triangle ${z === t ? 'du haut' : 'du bas'} touche déjà le grand rectangle le long de ${seg(z[k], z[k + 1])}. Ses deux autres côtés se recollent avec les deux autres faces, sur le même bord du grand rectangle.\n\nOn compare les longueurs : ${cotes} et ${bon} sont égaux. Le segment ${q0} se recolle donc avec ${rep0}.`
            });
          },
          () => { // égalités de volumes
            const v = () => rnd(0, 1) === 1, x = () => rnd(2, 9), y = () => rnd(11, 95) / 10, E = [
              (o) => { const n = y(), k = o ? 1000 : pick([100, 10]); return [`$${nb(n)}$ L $= ${nb(n * k)}$ cm³`, '$1$ L $= 1$ dm³ $= 1\\,000$ cm³']; },
              (o) => { const n = y(), k = o ? 1000 : pick([100, 10, 10000]); return [`$${nb(n)}$ m³ $= ${nb(n * k)}$ L`, '$1$ m³ $= 1\\,000$ dm³ $= 1\\,000$ L']; },
              (o) => { const n = 25 * rnd(2, 30), k = o ? 1000 : 100; return [`$${nb(n)}$ cm³ $= ${nb(n / k)}$ dm³`, 'il faut $1\\,000$ cm³ pour faire $1$ dm³']; },
              (o) => { const n = 5 * rnd(3, 19), k = o ? 10 : pick([1, 100]); return [`$${n}$ cL $= ${nb(n * k)}$ mL`, '$1$ L $= 100$ cL $= 1\\,000$ mL, donc $1$ cL $= 10$ mL']; },
              (o) => { const n = 10 * x() + x(), k = o ? 1 : pick([10, 1000, 0.1]); return [`$${n}$ dm³ $= ${nb(n * k)}$ L`, '$1$ dm³ $= 1$ L']; },
              (o) => { const n = 10 * x() + 5, k = o ? 1 : pick([10, 1000]); return [`$${n}$ mL $= ${nb(n * k)}$ cm³`, '$1$ cm³ $= 1$ mL']; }];
            const P = cherche(() => melange(E).slice(0, 4).map((e) => { const o = v(), [t, p] = e(o); return { t, v: o, p: `${p}.`.replace(/^il/, 'Il') }; }), (l) => l.some((e) => e.v) && l.filter((e) => !e.v).length > 0);
            return multi({ titre: 'Des égalités de volumes à trier', competence: 'Convertir des volumes et des contenances', sujet: `${prenom().nom} a écrit ces égalités sur une fiche de révision.`, question: 'Quelles égalités sont justes ?', propositions: P, indice: 'Pour chaque égalité, pars d\'une seule unité : combien en faut-il de l\'autre sorte ?', indice2: 'Retiens $1$ dm³ $= 1$ L. Entre m³, dm³ et cm³, on multiplie ou on divise par $1\\,000$.' });
          }
        ],
        3: [
          () => { // base composée
            const h = rnd(5, 20);
            if (pick([0, 1])) {
              const [W, H, w, y] = cherche(() => [rnd(7, 15), rnd(6, 12), rnd(3, 10), rnd(2, 9)], ([A, B, x, z]) => x < A - 1 && z < B - 1 && x > A / 3 && A !== B && new Set([A, B, x, z]).size === 4), B = W * H - w * y;
              return exo({
                title: 'Volume d\'un prisme à base composée', skill: 'Découper une base pour calculer un volume',
                statement: `La base de ce prisme droit a la forme d'un L : un rectangle auquel on a enlevé un coin rectangulaire. Le dessin n'est pas à l'échelle. ${fig(`Prisme droit couché. Sa base, face à nous, a la forme d'un L : un rectangle de ${W} cm sur ${H} cm auquel il manque un rectangle de ${w} cm sur ${y} cm. La hauteur du prisme est ${h} cm.`, EN_L(W, H, w, y, h, true))}**Quel est son volume, en cm³ ?**`, answer: String(B * h),
                hint1: 'Calcule d\'abord l\'aire de la base coloriée. Tu peux partir du grand rectangle.', hint2: `L'aire du grand rectangle est $${W} \\times ${H} = ${W * H}$ cm². Il faut enlever le coin, puis utiliser la hauteur du prisme.`,
                solution: `On calcule l'aire de la base : $${W} \\times ${H} - ${w} \\times ${y} = ${W * H} - ${w * y} = ${B}$ cm².\n\nOn multiplie par la hauteur du prisme : $${B} \\times ${h} = ${B * h}$. Le volume est $${nb(B * h)}$ cm³.`,
                fautes: [{ a: String(W * H * h), m: 'Tu as calculé le volume du grand pavé droit, sans enlever le coin.' }, { a: String(B), m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }, { a: String((W * H + w * y) * h), m: 'Tu as ajouté l\'aire du coin. Ce coin est vide : on l\'enlève.' }, { a: String(w * y * h), m: 'C\'est le volume du morceau enlevé. On demande celui du prisme.' }]
              });
            }
            const [w, m, k] = cherche(() => [2 * rnd(3, 7), rnd(3, 10), rnd(2, 6)], ([x, y, z]) => z < y && y !== z * 2 && x !== y && x !== y + z), t = m + k, B = w * m + w * k / 2;
            return exo({
              title: 'Volume d\'un prisme à base composée', skill: 'Découper une base pour calculer un volume',
              statement: `La base de ce prisme droit est formée d'un rectangle surmonté d'un triangle. Le dessin n'est pas à l'échelle.${fig(`Prisme droit couché. Sa base, face à nous, a la forme d'une maison : un rectangle de ${w} cm de large et ${m} cm de haut, surmonté d'un triangle. La hauteur totale de cette face est ${t} cm. La hauteur du prisme est ${h} cm.`, maison(w, m, h, true) + L(-58, 0, -58, -92, { c: C.rouge }) + L(-63, 0, -53, 0, { c: C.rouge }) + L(-63, -92, 52, -92, { c: C.rouge, d: '3 4', w: 1.2 }) + T(-64, -41, cm(t), { a: 'end', c: C.rouge }))}**Quel est son volume, en cm³ ?**`, answer: rep(B * h),
              hint1: 'Partage la base coloriée en un rectangle et un triangle.', hint2: `Le triangle a pour base $${w}$ cm. Sa hauteur est $${t} - ${m} = ${k}$ cm.`,
              solution: `Le rectangle a une aire de $${w} \\times ${m} = ${w * m}$ cm².\n\nLa hauteur du triangle est $${t} - ${m} = ${k}$ cm. Son aire est $\\dfrac{${w} \\times ${k}}{2} = ${w * k / 2}$ cm².\n\nL'aire de la base est $${w * m} + ${w * k / 2} = ${B}$ cm². Le volume est $${B} \\times ${h} = ${nb(B * h)}$ cm³.`,
              fautes: [{ a: rep((w * m + w * t / 2) * h), m: 'Pour le triangle, tu as pris la hauteur totale de la face. Elle comprend aussi la hauteur du rectangle.' }, { a: rep((w * m + w * k) * h), m: 'Tu as compté le triangle comme un rectangle. As-tu divisé son aire par $2$ ?' }, { a: rep(w * m * h), m: 'Il manque le haut : tu as calculé le volume de la partie rectangulaire seulement.' }, { a: rep(B), m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }]
            });
          },
          () => { // deux unités de longueur
            const [f, Ls, ls, es] = pick([
              [(L0, l, e) => `Pour une terrasse, on coule une dalle de béton en forme de pavé droit : $${nb(L0)}$ m de long, $${nb(l)}$ m de large et $${e}$ cm d'épaisseur. **Quel volume de béton faut-il, en m³ ?**`, [4, 5, 6, 7, 8, 9], [3, 3.5, 4, 5], [12, 15, 16, 18]],
              [(L0, l, e) => `Dans le jardin, on recouvre une allée rectangulaire de gravier. Elle mesure $${nb(L0)}$ m sur $${nb(l)}$ m. La couche a une épaisseur de $${e}$ cm. **Quel volume de gravier faut-il, en m³ ?**`, [12, 14, 15, 18, 20, 25], [1.5, 2], [4, 5, 6, 8]],
              [(L0, l, e) => `Le bac à sable d'une école a un fond rectangulaire de $${nb(L0)}$ m sur $${nb(l)}$ m. On y met une couche de sable de $${e}$ cm. **Quel volume de sable faut-il, en m³ ?**`, [3, 4, 5, 6], [2, 2.5, 3], [25, 30, 35, 40]]]);
            const L0 = pick(Ls), l = cherche(() => pick(ls), (x) => x !== L0), e = pick(es), S = L0 * l, V = Math.round(S * e * 10) / 1000;
            return exo({
              title: 'Volume avec deux unités de longueur', skill: 'Convertir avant de calculer un volume', statement: f(L0, l, e) + ' Ne pas arrondir.', answer: rep(V),
              hint1: 'Les trois longueurs ont-elles la même unité ?', hint2: `Convertis l'épaisseur en mètres : il y a $100$ cm dans $1$ m.`,
              solution: `On convertit d'abord l'épaisseur : $${e}$ cm $= ${nb(e / 100)}$ m.\n\nLe volume est $${nb(L0)} \\times ${nb(l)} \\times ${nb(e / 100)} = ${nb(V)}$. Il faut $${nb(V)}$ m³.`,
              fautes: [{ a: rep(S * e), m: 'Tu as multiplié des mètres par des centimètres. Convertis d\'abord l\'épaisseur en mètres.' }, { a: [rep(S * e / 10), rep(Math.round(S * e * 10) / 10000)], m: 'Vérifie la conversion de l\'épaisseur : combien de centimètres y a-t-il dans un mètre ?' }, { a: rep(S), m: 'C\'est l\'aire du sol, en m². Il reste à utiliser l\'épaisseur, après l\'avoir convertie.' }, { a: rep(Math.round((L0 + l + e / 100) * 100) / 100), m: 'Tu as additionné les trois longueurs. Pour un volume, on les multiplie.' }]
            });
          },
          () => { // hauteur d'eau
            const [a, b, H, n] = cherche(() => [10 * rnd(3, 8), 5 * rnd(4, 8), 5 * rnd(6, 10), rnd(6, 60)], ([x, y, z, k]) => { const e = 1000 * k / (x * y); return x > y && demi(e) && e >= 8 && e <= z - 3 && e !== z - e && e !== y; }), e = 1000 * n / (a * b), W = 150, D = [48, -30], P = H * 2.4, E = P * e / H;
            return exo({
              title: 'Jusqu\'où monte l\'eau ?', skill: 'Retrouver une hauteur à partir d\'un volume',
              statement: `Un aquarium vide a la forme d'un pavé droit : $${a}$ cm de long, $${b}$ cm de large et $${H}$ cm de haut. On y verse $${n}$ L d'eau.${fig(`Aquarium en forme de pavé droit, de ${a} cm de long, ${b} cm de large et ${H} cm de haut. L'eau occupe la partie basse, sa hauteur est marquée d'un point d'interrogation.`, polygone([[0, 0], [W, 0], [W + D[0], D[1]], [W + D[0], D[1] - E], [D[0], D[1] - E], [0, -E]], { fond: C.bleu, f: 0.25, w: 0 }) + L(0, -E, W, -E, { c: C.bleu }) + L(W, -E, W + D[0], D[1] - E, { c: C.bleu }) + prisme([[0, 0], [W, 0], [W, -P], [0, -P]], D) + T(W / 2, 19, cm(a)) + T(W + 32, 6, cm(b), { a: 'start' }) + T(-8, -P + 12, cm(H), { a: 'end' }) + T(-8, -E / 2 + 5, '?', { a: 'end', c: C.bleu, g: 800, t: 17 }))}**Quelle est la hauteur de l'eau, en cm ?** Ne pas arrondir.`, answer: rep(e),
              hint1: 'L\'eau forme un pavé droit. Tu connais son volume et sa base : que cherches-tu ?', hint2: `$${n}$ L $= ${nb(1000 * n)}$ cm³. L'aire du fond est $${a} \\times ${b} = ${nb(a * b)}$ cm².`,
              solution: `On convertit le volume d'eau : $${n}$ L $= ${nb(1000 * n)}$ cm³.\n\nL'aire du fond est $${a} \\times ${b} = ${nb(a * b)}$ cm².\n\nLa hauteur vérifie $${nb(a * b)} \\times h = ${nb(1000 * n)}$, donc $h = ${nb(1000 * n)} \\div ${nb(a * b)} = ${nb(e)}$. L'eau monte à $${nb(e)}$ cm.`,
              fautes: [{ a: rep(H - e), m: 'C\'est la hauteur qui reste vide au-dessus de l\'eau.' }, { a: [rep(e / 10), rep(e / 100), rep(e * 10), rep(Math.round(e * 1000) / 1e6)], m: 'La méthode est bonne, mais vérifie la conversion : combien de cm³ y a-t-il dans un litre ?' }, { a: rep(H), m: 'C\'est la hauteur de l\'aquarium. Est-il rempli jusqu\'en haut ?' }]
            });
          }
        ],
        4: [
          () => { // brique couchée
            const [a, b, H, x] = cherche(() => [rnd(6, 11), rnd(7, 14), rnd(16, 30), rnd(8, 26)], ([p, q, z, k]) => k < z - 2 && k > z / 3 && k !== z / 2 && q !== p && Math.abs(p * k / z * 10 - Math.round(p * k / z * 10)) < 1e-9 && p * k / z !== p / 2 && p * k !== z * (z - k) && p * q * z <= 2100), y = Math.round(a * x * 10 / H) / 10, u = Math.min(118 / H, 200 / (a + H + 1.1 * b)), A = a * u, D = [b * u * 0.55, -b * u * 0.36];
            const bac = (X, W, P, E) => { const m = (p) => [p[0] + X, p[1]]; return polygone([[0, 0], [W, 0], [W + D[0], D[1]], [W + D[0], D[1] - E], [D[0], D[1] - E], [0, -E]].map(m), { fond: C.bleu, f: 0.25, w: 0 }) + L(X, -E, X + W, -E, { c: C.bleu }) + L(X + W, -E, X + W + D[0], D[1] - E, { c: C.bleu }) + prisme([[0, 0], [W, 0], [W, -P], [0, -P]].map(m), D); };
            const X2 = A + D[0] + 74;
            return exo({
              title: 'La brique de jus que l\'on couche', skill: 'Raisonner avec un volume qui ne change pas',
              statement: `Une brique de jus fermée a la forme d'un pavé droit. Debout, elle mesure $${a}$ cm sur $${b}$ cm au sol et $${H}$ cm de haut. Le jus monte à $${x}$ cm. On couche la brique sur sa face de $${b}$ cm sur $${H}$ cm.${fig(`À gauche, la brique debout : ${a} cm sur ${b} cm au sol, ${H} cm de haut, le jus monte à ${x} cm. À droite, la même brique couchée sur sa face de ${b} cm sur ${H} cm : la hauteur du jus est marquée d'un point d'interrogation.`, bac(0, A, H * u, x * u) + T(A / 2, 19, cm(a)) + T(A + D[0] / 2 + 8, 10, cm(b), { a: 'start' }) + T(-8, -H * u + 10, cm(H), { a: 'end' }) + T(-8, -x * u / 2 + 5, cm(x), { a: 'end', c: C.bleu }) + bac(X2, H * u, A, y * u) + T(X2 + H * u / 2, 19, cm(H)) + T(X2 - 8, -y * u / 2 + 6, '?', { a: 'end', c: C.bleu, g: 800, t: 17 }))}**À quelle hauteur monte alors le jus, en cm ?** Ne pas arrondir.`, answer: rep(y),
              hint1: 'Qu\'est-ce qui ne change pas quand on couche la brique ?', hint2: `Le volume de jus est $${a} \\times ${b} \\times ${x} = ${nb(a * b * x)}$ cm³. Quelle est l'aire de la face posée sur la table ?`,
              solution: `Le volume de jus ne change pas : $${a} \\times ${b} \\times ${x} = ${nb(a * b * x)}$ cm³.\n\nCouchée, la brique est posée sur une face d'aire $${b} \\times ${H} = ${nb(b * H)}$ cm².\n\nLa hauteur du jus est donc $${nb(a * b * x)} \\div ${nb(b * H)} = ${nb(y)}$ cm.`,
              fautes: [{ a: String(x), m: 'C\'est la hauteur du jus quand la brique est debout. La face posée sur la table a changé : la hauteur change aussi.' }, { a: String(a * b * x), m: 'C\'est le volume de jus, en cm³. Il reste à trouver sa hauteur sur la nouvelle face.' }, { a: rep(a - y), m: 'C\'est la hauteur d\'air au-dessus du jus, une fois la brique couchée.' }, { a: rep(Math.round(b * x / H * 100) / 100), m: 'C\'est ce qu\'on obtient en couchant la brique sur son autre face. Relis les dimensions de la face posée.' }, { a: String(H - x), m: 'C\'est la hauteur d\'air quand la brique est debout.' }]
            });
          },
          () => { // transvaser
            const [r, h, R] = cherche(() => [rnd(3, 10), rnd(4, 18), rnd(3, 10)], ([p, k, q]) => { const y = p * p * k / (q * q); return p !== q && q !== p * p && Math.abs(y * 10 - Math.round(y * 10)) < 1e-9 && y >= 1.5 && y <= 22 && p * p * k <= 1000 && y !== p && y !== q; }), y = r * r * h / (R * R), z = 5, k = Math.min(7, 88 / (r + R)), E = Math.max(h, y) * z + 26, g = r * k, G2 = R * k, X = g + 74 + G2;
            return exo({
              title: 'Transvaser l\'eau d\'un vase dans un autre', skill: 'Comparer deux cylindres de même volume',
              statement: `Deux vases ont la forme de cylindres de révolution. Le premier a un rayon de $${r}$ cm et l'eau y monte à $${h}$ cm. On verse toute cette eau dans le second, qui est vide et a un rayon de $${R}$ cm. Rien ne déborde.${fig(`À gauche, un vase cylindrique de rayon ${r} cm : l'eau y monte à ${h} cm. À droite, un vase cylindrique de rayon ${R} cm : la hauteur de l'eau est marquée d'un point d'interrogation.`, cyl(0, -E, g, E, h * z) + cyl(X, -E, G2, E, y * z) + T(-g - 8, -h * z / 2 + 5, cm(h), { a: 'end', c: C.bleu }) + T(X + G2 + 8, -y * z / 2 + 5, '?', { a: 'start', c: C.bleu, g: 800, t: 17 }) + T(0, g * 0.28 + 20, `rayon ${r} cm`) + T(X, G2 * 0.28 + 20, `rayon ${R} cm`))}**À quelle hauteur l'eau monte-t-elle dans le second vase, en cm ?** Ne pas arrondir.`, answer: rep(y),
              hint1: 'Le volume d\'eau est le même dans les deux vases. Écris-le sans remplacer $\\pi$ par une valeur approchée.', hint2: `Le volume d'eau est $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³. L'aire du fond du second vase est $${R * R}\\pi$ cm².`,
              solution: `Le volume d'eau est $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³.\n\nLe fond du second vase a une aire de $\\pi \\times ${R}^2 = ${R * R}\\pi$ cm².\n\nLa hauteur de l'eau est le quotient de ces deux nombres. Le nombre $\\pi$ se simplifie : $${r * r * h} \\div ${R * R} = ${nb(y)}$ cm.`,
              fautes: [{ a: rep(Math.round(h * r / R * 100) / 100), m: 'Tu as utilisé les rayons sans les mettre au carré. Compare plutôt les aires des deux fonds.' }, { a: String(h), m: 'C\'est la hauteur dans le premier vase. Le second n\'a pas le même fond : la hauteur change.' }, { a: rep(Math.round(h * R * R / (r * r) * 100) / 100), m: `Tu as inversé les deux vases. Le second est plus ${R > r ? 'large' : 'étroit'} : l'eau y monte-t-elle plus haut ou moins haut ?` }, { a: [String(r * r * h), rep(Math.round(Math.PI * r * r * h)), rep(Math.round(Math.PI * r * r * h * 10) / 10)], m: 'C\'est le volume d\'eau, et non sa hauteur. Il faut maintenant l\'aire du fond du second vase.' }]
            });
          },
          () => { // la plus grande boîte sans couvercle
            const vol = (A, B) => range(Math.ceil(Math.min(A, B) / 2) - 1).map((k) => (A - 2 * k - 2) * (B - 2 * k - 2) * (k + 1));
            const [A, B] = cherche(() => [rnd(10, 26), rnd(9, 15)], ([p, q]) => { const v = vol(p, q), m = Math.max(...v); return p >= q && p <= 2 * q && v.filter((t) => t === m).length === 1; }), v = vol(A, B), m = Math.max(...v), x = v.indexOf(m) + 1, k = 210 / A, c = Math.max(26, x * k), W = A * k, H = Math.max(B * k, 84);
            return exo({
              title: 'La plus grande boîte sans couvercle', skill: 'Chercher le plus grand volume par essais',
              statement: `Dans un carton rectangulaire de $${A}$ cm sur $${B}$ cm, on découpe un même carré à chaque coin. On relève les quatre bords : on obtient une boîte sans couvercle. Le côté des carrés est un nombre entier de centimètres.${fig(`Rectangle de ${A} cm sur ${B} cm. Un carré est découpé à chaque coin. Le côté des carrés est marqué d'un point d'interrogation. Les plis sont en pointillés.`, rect(0, 0, W, H) + [[0, 0], [W - c, 0], [0, H - c], [W - c, H - c]].map(([p, q]) => rect(p, q, c, c, { fond: C.gris, f: 0.25 })).join('') + L(c, c, W - c, c, PT) + L(c, H - c, W - c, H - c, PT) + L(c, c, c, H - c, PT) + L(W - c, c, W - c, H - c, PT) + T(W / 2, -8, cm(A)) + T(W + 8, H / 2 + 5, cm(B), { a: 'start' }) + T(c / 2, c / 2 + 6, '?', { g: 800, t: 17 }))}**Quel est le plus grand volume que l'on peut obtenir, en cm³ ?**`, answer: String(m),
              hint1: 'Essaie avec des carrés de $1$ cm de côté. Quelles sont alors les trois dimensions de la boîte ?', hint2: `Avec des carrés de $1$ cm, la boîte mesure $${A - 2}$ cm sur $${B - 2}$ cm, et $1$ cm de haut. Son volume est $${v[0]}$ cm³. Essaie $2$ cm, puis $3$ cm…`,
              solution: `Avec des carrés de côté $x$ cm, chaque dimension du carton perd **deux** fois $x$ cm, et la boîte a pour hauteur $x$ cm.\n\n| Côté (cm) | Boîte (cm) | Volume (cm³) |\n|---|---|---|\n${v.map((t, i) => `| $${i + 1}$ | $${A - 2 * i - 2} \\times ${B - 2 * i - 2} \\times ${i + 1}$ | $${nb(t)}$ |`).join('\n')}\n\nLe plus grand volume est $${nb(m)}$ cm³, avec des carrés de $${x}$ cm de côté.`,
              fautes: [{ a: String(x), m: 'C\'est peut-être un côté de carré. On demande un volume, en cm³.' }, { a: v.filter((t) => t !== m).map(String), m: 'On peut obtenir ce volume, mais on peut faire mieux. As-tu essayé tous les côtés entiers possibles ?' }, { a: String(A * B), m: 'C\'est l\'aire du carton, en cm². On cherche le volume de la boîte.' }, { a: range(Math.min(A, B) - 1).map((i) => String((A - i - 1) * (B - i - 1) * (i + 1))).filter((t) => !v.map(String).includes(t)), m: 'On découpe un carré à chaque bout : combien de fois son côté est-il enlevé à chaque dimension du carton ?' }]
            });
          },
          () => { // du patron au volume
            const [a, b, c] = tri([3, 4, 5, 6, 7]), h = cherche(() => rnd(4, 16), (x) => ![a, b, c].includes(x)), P = a + b + c, k = 262 / P, H = Math.min(100, Math.max(56, h * k)), Q = patron([[0, 0], [a * k, 0], [a * k, b * k]], H, 1, 1), S = Q.haut[0], y = Q.bas[0][1] + 16, V = a * b / 2 * h;
            return exo({
              title: 'Du patron au volume', skill: 'Retrouver les dimensions d\'un prisme sur son patron',
              statement: `Voici le patron d'un prisme droit. Ses bases sont des triangles rectangles. Le dessin n'est pas à l'échelle. ${fig(`Patron d'un prisme droit. Les trois faces latérales, côte à côte, forment un grand rectangle de ${txt(P)} cm de long et ${h} cm de large. Les deux bases sont des triangles rectangles : un côté de l'angle droit mesure ${txt(a)} cm et le côté opposé à l'angle droit mesure ${txt(c)} cm. L'autre côté de l'angle droit n'est pas indiqué.`, Q.d + droit(Q.haut[1], Q.haut[0], Q.haut[2]) + droit(Q.bas[1], Q.bas[0], Q.bas[2]) + T(S[0] - 8, S[1] / 2 + 5, cm(a), { a: 'end' }) + cote(Q.haut[2], S, cm(c), Q.haut[1]) + T(Q.X[3] + 8, H / 2 + 5, cm(h), { a: 'start' }) + fleche([P * k / 2, y], [0, y], { c: C.rouge }) + fleche([P * k / 2, y], [P * k, y], { c: C.rouge }) + T(P * k / 2, y + 19, cm(P), { c: C.rouge }))}**Quel est le volume du prisme, en cm³ ?** Ne pas arrondir.`, answer: rep(V),
              hint1: 'La longueur du grand rectangle est le périmètre du triangle. Quelle longueur peux-tu en déduire ?', hint2: `Le côté qui manque mesure $${nb(P)} - ${nb(a)} - ${nb(c)} = ${nb(b)}$ cm. Calcule maintenant l'aire du triangle.`,
              solution: `Le grand rectangle a pour longueur le périmètre du triangle. Le côté qui manque mesure donc $${nb(P)} - ${nb(a)} - ${nb(c)} = ${nb(b)}$ cm.\n\nL'aire d'une base est $\\dfrac{${nb(a)} \\times ${nb(b)}}{2} = ${nb(a * b / 2)}$ cm².\n\nLa hauteur du prisme est la largeur du grand rectangle, $${h}$ cm. Le volume est $${nb(a * b / 2)} \\times ${h} = ${nb(V)}$ cm³.`,
              fautes: [{ a: rep(a * c / 2 * h), m: 'Tu as utilisé les deux longueurs écrites sur le triangle. Elles ne sont pas toutes les deux des côtés de l\'angle droit.' }, { a: rep(a * b * h), m: MOITIE }, { a: rep(P * h), m: 'C\'est l\'aire du grand rectangle, donc des trois faces latérales. On demande un volume.' }, { a: rep(a * b / 2), m: 'C\'est l\'aire d\'une base, en cm². Il reste à utiliser la hauteur du prisme.' }]
            });
          },
          () => { // deux cylindres : gâteau à étages ou tube
            const fin = 'Le volume exact s\'écrit $n\\pi$ cm³. **Combien vaut $n$ ?**', sk = 'Ajouter ou soustraire des volumes de cylindres';
            if (pick([0, 1])) {
              const [R, r, H, h] = cherche(() => [rnd(9, 15), rnd(5, 11), rnd(5, 10), rnd(5, 10)], ([p, q, s, t]) => p >= q + 3 && s !== t), n = R * R * H + r * r * h, k = 7;
              return exo({
                title: 'Une pièce faite de deux cylindres', skill: sk,
                statement: `Un gâteau de fête a deux étages. Ce sont des cylindres de révolution posés l'un sur l'autre. L'étage du bas a un diamètre de $${2 * R}$ cm et une hauteur de $${H}$ cm. Celui du haut a un diamètre de $${2 * r}$ cm et une hauteur de $${h}$ cm.${fig(`Gâteau à deux étages. En bas, un cylindre de diamètre ${2 * R} cm et de hauteur ${H} cm. En haut, un cylindre de diamètre ${2 * r} cm et de hauteur ${h} cm.`, cyl(0, 0, R * k, H * k) + rect(-r * k, -h * k, 2 * r * k, h * k, { fond: C.fond, f: 1, w: 0 }) + ellipse(0, 0, r * k, r * k * 0.28, { fond: C.fond, f: 1, w: 0 }) + cyl(0, -h * k, r * k, h * k) + T(R * k + 8, H * k / 2 + 5, cm(H), { a: 'start' }) + T(r * k + 8, -h * k / 2 - 6, cm(h), { a: 'start' }) + T(0, H * k + R * k * 0.28 + 20, `diamètre ${2 * R} cm`) + T(0, -h * k - r * k * 0.28 - 8, `diamètre ${2 * r} cm`))}${fin}`, answer: String(n),
                hint1: 'Calcule séparément le volume de chaque étage, en gardant $\\pi$.', hint2: `L'étage du bas a un rayon de $${R}$ cm. Son volume est $\\pi \\times ${R}^2 \\times ${H} = ${nb(R * R * H)}\\pi$ cm³.`,
                solution: `Étage du bas : le rayon est $${2 * R} \\div 2 = ${R}$ cm, le volume est $\\pi \\times ${R}^2 \\times ${H} = ${nb(R * R * H)}\\pi$ cm³.\n\nÉtage du haut : le rayon est $${2 * r} \\div 2 = ${r}$ cm, le volume est $\\pi \\times ${r}^2 \\times ${h} = ${nb(r * r * h)}\\pi$ cm³.\n\nEn tout : $${nb(R * R * H)}\\pi + ${nb(r * r * h)}\\pi = ${nb(n)}\\pi$ cm³, donc $n = ${nb(n)}$.`,
                fautes: [{ a: String(4 * n), m: DIAM }, { a: [String(R * R * H), String(r * r * h)], m: 'C\'est le volume d\'un seul étage. Le gâteau en a deux.' }, { a: String(2 * R * H + 2 * r * h), m: DOUBLE + ' Reprends l\'aire de chaque base.' }, { a: String(R * R * (H + h)), m: 'Tu as pris le même rayon pour les deux étages. Celui du haut est plus petit.' }, { a: [String(Math.round(Math.PI * n)), rep(Math.round(Math.PI * n * 10) / 10)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }]
              });
            }
            const [R, r, l] = cherche(() => [rnd(4, 10), rnd(2, 8), 5 * rnd(4, 20)], ([p, q]) => q < p && p - q <= 3), n = (R * R - r * r) * l, o = 62 / R;
            return exo({
              title: 'Une pièce faite de deux cylindres', skill: sk,
              statement: `Un tuyau en béton a la forme d'un cylindre de révolution, percé d'un trou cylindrique sur toute sa longueur. Il est long de $${l}$ cm. Son diamètre extérieur est $${2 * R}$ cm. Le diamètre du trou est $${2 * r}$ cm.${fig(`Tuyau vu debout. Diamètre extérieur ${2 * R} cm, diamètre du trou ${2 * r} cm, longueur ${l} cm.`, cyl(0, 0, 62, 100) + ellipse(0, 0, r * o, r * o * 0.28, { fond: C.fond, f: 1 }) + T(70, 56, cm(l), { a: 'start' }))}On cherche le volume de béton. ${fin}`, answer: String(n),
              hint1: 'Imagine le cylindre plein, puis enlève le trou.', hint2: `Le cylindre plein a un rayon de $${R}$ cm. Son volume est $\\pi \\times ${R}^2 \\times ${l} = ${nb(R * R * l)}\\pi$ cm³.`,
              solution: `Cylindre plein : le rayon est $${2 * R} \\div 2 = ${R}$ cm, le volume est $\\pi \\times ${R}^2 \\times ${l} = ${nb(R * R * l)}\\pi$ cm³.\n\nTrou : le rayon est $${2 * r} \\div 2 = ${r}$ cm, le volume est $\\pi \\times ${r}^2 \\times ${l} = ${nb(r * r * l)}\\pi$ cm³.\n\nBéton : $${nb(R * R * l)}\\pi - ${nb(r * r * l)}\\pi = ${nb(n)}\\pi$ cm³, donc $n = ${nb(n)}$.`,
              fautes: [{ a: String(4 * n), m: DIAM }, { a: String((R - r) ** 2 * l), m: 'Tu as soustrait les rayons, puis calculé un carré. Calcule d\'abord chaque volume, puis soustrais.' }, { a: String(R * R * l), m: 'C\'est le volume du cylindre plein. Le tuyau est percé.' }, { a: String((R * R + r * r) * l), m: 'Tu as ajouté le volume du trou. Il n\'y a pas de béton dans le trou.' }, { a: [String(Math.round(Math.PI * n)), rep(Math.round(Math.PI * n * 10) / 10)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }]
            });
          }
        ]
      };
    }
  });
})();

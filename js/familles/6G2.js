/**
 * 6G2 (6e, Médiatrice et symétrie axiale) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, d'après les coordonnées des figures : scripts/tests/familles/6G2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, pl, liste, rep, exo, qcm, ordre, multi } = G.atelier;
  const { C, T, L, rect, polygone, ligne, cercle, fig, point, angle, droit, fleche, cote, plan } = G.atelierFigures;
  const AXE = { d: '8 5', w: 2.4, c: C.orange };
  const BLEU = { fond: C.bleu, c: C.bleu, f: 0.3 }, ROUGE = { fond: C.rouge, c: C.rouge, f: 0.3 };
  const egal = (P, Q) => P[0] === Q[0] && P[1] === Q[1];
  const distincts = (l) => l.every((P, i) => l.every((Q, j) => i === j || !egal(P, Q)));
  const cx = (n) => `$${n}$ ${pl(n, 'carreau', 'carreaux')}`;

  // ---------------------------------------------------------------- quadrillage : colonnes vers la droite, lignes vers le bas
  const quad = (nx, ny, u) => {
    let s = ''; const o = { c: C.gris, w: 0.6 };
    for (let i = 0; i <= nx; i++) s += L(i * u, 0, i * u, ny * u, o);
    for (let j = 0; j <= ny; j++) s += L(0, j * u, nx * u, j * u, o);
    return s;
  };
  /** Axe : { t: 'v', k } (x = k), 'h' (y = k), 'm' (diagonale montante x + y = k), 'd' (diagonale descendante y - x = k) */
  const image = (a, [x, y]) => (a.t === 'v' ? [2 * a.k - x, y] : a.t === 'h' ? [x, 2 * a.k - y] : a.t === 'm' ? [a.k - y, a.k - x] : [y - a.k, x + a.k]);
  const cote1 = (a, [x, y]) => (a.t === 'v' ? x - a.k : a.t === 'h' ? y - a.k : a.t === 'm' ? x + y - a.k : y - x - a.k);
  const traceAxe = (a, nx, ny, u) => {
    if (a.t === 'v') return L(a.k * u, -8, a.k * u, ny * u + 8, AXE) + T(a.k * u, -14, '(d)', { c: C.orange });
    if (a.t === 'h') return L(-8, a.k * u, nx * u + 8, a.k * u, AXE) + T(nx * u + 24, a.k * u + 5, '(d)', { c: C.orange });
    const m = a.t === 'm', x0 = Math.max(0, m ? a.k - ny : -a.k), x1 = Math.min(nx, m ? a.k : ny - a.k), y = (x) => (m ? a.k - x : x + a.k), e = 7;
    return L(x0 * u - e, y(x0) * u + (m ? e : -e), x1 * u + e, y(x1) * u + (m ? -e : e), AXE) + T(x1 * u + 24, y(x1) * u + (m ? -6 : 14), '(d)', { c: C.orange });
  };
  const nomAxe = (a) => ({ v: 'verticale', h: 'horizontale', m: 'en diagonale, qui monte vers la droite', d: 'en diagonale, qui descend vers la droite' })[a.t];
  /** Place de l'axe, pour les descriptions : colonne, ligne, ou un point du quadrillage par lequel il passe */
  const ouAxe = (a) => nomAxe(a) + (a.t === 'v' ? `, sur la colonne ${a.k}` : a.t === 'h' ? `, sur la ligne ${a.k}` : `, et passe par le point ${place(a.t === 'm' ? [a.k - Math.floor(a.k / 2), Math.floor(a.k / 2)] : [4, 4 + a.k])}`);
  /** Point avec son numéro ou son nom écrit dedans */
  const pion = (P, u, s, c) => cercle(P[0] * u, P[1] * u, 9.5, { fond: c, c, f: 1, w: 1 }) + T(P[0] * u, P[1] * u + 4.5, s, { t: 12, g: 700, c: C.fond });
  const place = (P) => `colonne ${P[0]}, ligne ${P[1]}`;
  /** Points numérotés dans un ordre tiré au sort : [[point, message], …], le premier est le bon */
  const numerote = (l) => melange(l.map(([P, m], i) => ({ P, m, bon: !i }))).map((x, i) => Object.assign(x, { n: i + 1 }));
  const reperage = (l) => `Les lignes se comptent du haut vers le bas, les colonnes de gauche à droite, à partir de 0. ${l}`;

  // ---------------------------------------------------------------- figures et droites candidates : [nom de la droite, P, Q, axe ou non]
  const mil = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const reg = (n, R, t = -90) => Array.from({ length: n }, (_, k) => [R * Math.cos((t + 360 * k / n) * Math.PI / 180), R * Math.sin((t + 360 * k / n) * Math.PI / 180)]);
  const quadri = (S, d, m) => { const [A, B, D, E] = S; return [['une diagonale', A, D, d], ['l\'autre diagonale', B, E, d], ['la droite des milieux de deux côtés opposés', mil(A, B), mil(D, E), m], ['la droite des milieux des deux autres côtés', mil(B, D), mil(E, A), m]]; };
  const FIGURES = [
    () => { const S = [[-55, -55], [55, -55], [55, 55], [-55, 55]]; return { nom: 'ce carré', S, l: quadri(S, true, true).concat([['la droite qui joint un sommet et le milieu d\'un côté', S[0], mil(S[2], S[3]), false]]) }; },
    () => { const w = rnd(70, 84), h = rnd(36, 48), S = [[-w, -h], [w, -h], [w, h], [-w, h]]; return { nom: 'ce rectangle, qui n\'est pas un carré', S, l: quadri(S, false, true) }; },
    () => { const w = rnd(76, 88), h = rnd(38, 50), S = [[-w, 0], [0, -h], [w, 0], [0, h]]; return { nom: 'ce losange, qui n\'est pas un carré', S, l: quadri(S, true, false) }; },
    () => { const S = [[-80, 42], [40, 42], [80, -42], [-40, -42]]; return { nom: 'ce parallélogramme, qui n\'est ni un rectangle ni un losange', S, l: quadri(S, false, false) }; },
    () => { const S = reg(3, 66); return { nom: 'ce triangle équilatéral', S, l: S.map((P, i) => ['la droite qui joint un sommet et le milieu du côté opposé', P, mil(S[(i + 1) % 3], S[(i + 2) % 3]), true]).concat([['la droite des milieux de deux côtés', mil(S[0], S[1]), mil(S[0], S[2]), false]]) }; },
    () => { const S = [[0, -68], [42, 50], [-42, 50]]; return { nom: 'ce triangle isocèle, qui n\'est pas équilatéral', S, l: S.map((P, i) => ['la droite qui joint un sommet et le milieu du côté opposé', P, mil(S[(i + 1) % 3], S[(i + 2) % 3]), !i]) }; },
    () => { const S = [[-40, -40], [40, -40], [84, 40], [-84, 40]]; return { nom: 'ce trapèze, dont les deux côtés penchés ont la même longueur', S, l: quadri(S, false, false).map((d, i) => (i === 2 ? [d[0], d[1], d[2], true] : d)) }; },
    () => { const S = reg(6, 64, 0); return { nom: 'cet hexagone régulier', S, l: [0, 1].map((i) => ['une grande diagonale', S[i], S[i + 3], true]).concat([[1, 4], [2, 5]].map(([i, j]) => ['la droite des milieux de deux côtés opposés', mil(S[i], S[(i + 1) % 6]), mil(S[j], S[(j + 1) % 6]), true]), [['une petite diagonale', S[0], S[2], false], ['une petite diagonale', S[1], S[5], false]]) }; }
  ];

  // Formes sans axe vertical ni horizontal, sur un quadrillage
  const FORMES = [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [3, 2], [3, 3], [0, 3]], [[0, 0], [1, 0], [3, 3], [0, 3]], [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [3, 2], [3, 3], [0, 3]], [[0, 1], [2, 0], [3, 3], [1, 3]]];

  /** Cases coloriées : autour d'un ou de deux axes */
  const cases = (cells, nx, ny, u, c = C.bleu, o = {}) => cells.map(([i, j]) => rect(i * u, j * u, u, u, Object.assign({ fond: c, f: 0.45, c, w: 1.2 }, o))).join('');
  const cle = (P) => P.join(',');

  const heure = (h, m) => `${h} h ${String(m).padStart(2, '0')}`;

  /** Erreurs fréquentes des exercices déjà présents dans le chapitre */
  const remarques = (q, o) => {
    const S = q.statement.replace(/<[^>]*>/g, ' '), N = o.nombres(S), d = (x) => o.decimal(x, 2), titre = q.title.replace(/’/g, '\'');
    const rep1 = Number(String(q.answer).replace(',', '.'));
    switch (titre) {
      case 'Axes de symétrie des figures usuelles': {
        const F = [[/rectangle \$|un rectangle/, /^4$/, 'Tu as peut-être compté les diagonales. Plie une feuille le long d\'une diagonale : les coins ne se superposent pas.'], [/losange \$|un losange/, /^4$/, 'Tu as peut-être compté les médiatrices des côtés. Imagine le pli : les sommets d\'un losange ne se superposent pas ainsi.'],
          [/parallélogramme/, /^[24]$/, 'Une diagonale partage bien la figure en deux triangles identiques. Mais quand on plie, ils ne se superposent pas.']].find(([f]) => f.test(S) && !(/parallélogramme/.test(S) && !/parallélogramme/.test(f.source)));
        return [...(F ? [{ a: F[1], m: F[2] }] : []),
          ...(/cercle/.test(S) ? [{ a: /^\d+$/, m: 'Tu as peut-être imaginé quelques plis seulement. Plie un disque en deux, puis recommence en le tournant un peu : que remarques-tu ?' }] : []),
          { a: /aucun/, m: 'Imagine la figure découpée dans du papier : cherche au moins un pli qui pose une moitié exactement sur l\'autre.' },
          { a: /infinité/, m: 'Cela voudrait dire qu\'on peut plier dans toutes les directions. Essaie avec un pli très penché.' },
          { a: /^\d+$/, m: 'Imagine chaque pli, l\'un après l\'autre : les deux parties doivent se superposer exactement, et une même droite ne se compte qu\'une fois.' }];
      }
      case 'Définition de la médiatrice':
        return [{ a: /parallèle/, m: 'La médiatrice coupe le segment. Une droite parallèle au segment ne le coupe pas à angle droit.' }, { a: /passant par [A-Z]$/, m: 'L\'angle droit est là, mais cette droite passe par une extrémité. Où la médiatrice coupe-t-elle le segment ?' },
          { a: /^Toute droite passant/, m: 'Une droite penchée peut aussi passer par le milieu. Il manque une condition sur l\'angle.' }, { a: /^Toute droite perp/, m: 'Il existe beaucoup de perpendiculaires à un segment. Il manque une condition sur l\'endroit où elle le coupe.' }, { a: /^[Ll]a droite \([A-Z]+\)$/, m: 'C\'est la droite qui porte le segment. La médiatrice, elle, le coupe à angle droit.' }];
      case 'Nommer la médiatrice':
        return [{ a: /^le milieu/, m: 'Le milieu est un point. Ici, on nomme une droite.' }, { a: /parallèle/, m: 'La droite $(d)$ coupe le segment à angle droit : elle ne peut pas lui être parallèle.' }, { a: /^la droite/, m: 'Cette droite porte le segment. La droite $(d)$, elle, le coupe à angle droit.' }];
      case 'Reconnaître une médiatrice':
        return [{ a: /^Oui/, m: 'Une seule condition ne suffit pas. La médiatrice doit être perpendiculaire au segment, et aussi passer par son milieu.' }, { a: /^Non/, m: 'Relis l\'énoncé : la condition que tu cites est bien remplie. Vérifie l\'autre.' }];
      case 'Reconnaître la médiatrice sur une figure':
        return [{ a: /./, m: 'Cette droite ne remplit pas les deux conditions. Cherche le codage de l\'angle droit, puis le milieu du segment.' }];
      case 'Point à égale distance de deux points': case 'Point équidistant de deux points':
        return [{ a: /milieu/, m: 'Le milieu est à égale distance des extrémités, mais il est sur le segment : chaque distance vaudrait la moitié de la longueur. Compare.' }, { a: /cercle/, m: 'Pour cela, il faudrait que les deux longueurs mesurées depuis ce centre soient égales. Compare-les.' },
          { a: /perpendiculaire/, m: 'Un point de cette droite est plus près d\'une extrémité que de l\'autre. Compare les deux distances données.' }, { a: /droite/, m: 'Sur cette droite, un seul point est à égale distance des deux extrémités : le milieu. Compare les longueurs données.' }];
      case 'Axe de symétrie et médiatrice':
        return [{ a: /parallèle/, m: 'Relie un point et son symétrique : ce segment traverse l\'axe. Il ne lui est donc pas parallèle.' }, { a: /elle-même/, m: 'Cette droite passe par le point et par son symétrique. L\'axe, lui, la coupe.' }, { a: /./, m: 'Une seule condition ne suffit pas. Quand on plie, les deux moitiés du segment se superposent, et les deux angles aussi.' }];
      case 'Point situé sur l\'axe':
        return [{ a: /pas de symétrique/, m: 'Tout point a un symétrique. Imagine le pli : où va un point posé juste sur le pli ?' }, { a: /./, m: 'Pose ton doigt sur le pli, puis plie la feuille : un point du pli se déplace-t-il ?' }];
      case 'Défi : Construire une médiatrice avec deux points':
        return [{ a: /parallèle/, m: 'Fais un dessin avec les deux longueurs égales : la droite obtenue traverse le segment.' }, { a: /passant par/, m: 'Une extrémité du segment n\'est pas à égale distance des deux extrémités. Cette droite ne peut donc pas convenir.' }, { a: /^la droite \(/, m: 'C\'est la droite qui porte le segment. Les deux points donnés sont-ils sur ce segment ?' }];
      case 'Lettres et axes de symétrie': {
        const l = (S.match(/mathsf\{([A-Z])\}/g) || []).map((x) => x[7]), n = (s) => l.filter((x) => s.includes(x)).length, t = l.find((x) => 'NSZ'.includes(x));
        return [...(t ? [{ a: String(rep1 + n('NSZ')), m: `As-tu compté la lettre ${t} ? Si on la plie, les deux moitiés ne se superposent pas : elle se superpose à elle-même en tournant, pas en pliant.` }] : []),
          ...(n('AHIMOTUVWXY') === n('BCDEHIKOX') ? [{ a: String(n('BCDEHIKOX')), m: 'As-tu cherché les axes dans une seule direction ? Essaie un pli vertical, puis un pli horizontal, pour chaque lettre.' }] : [{ a: String(n('AHIMOTUVWXY')), m: 'As-tu cherché seulement les axes verticaux ? Essaie aussi un pli horizontal pour chaque lettre.' }, { a: String(n('BCDEHIKOX')), m: 'As-tu cherché seulement les axes horizontaux ? Essaie aussi un pli vertical pour chaque lettre.' }]),
          { a: String(5 - rep1), m: 'C\'est le nombre de lettres qui n\'ont pas d\'axe. Relis la question.' }];
      }
      case 'La symétrie axiale conserve les mesures': case 'Propriété de la médiatrice': case 'Propriété caractéristique': {
        const x = N[N.length - 1], M = /conserve/.test(titre) ? 'Le symétrique se superpose à la figure de départ quand on plie. Rien n\'est agrandi, rien n\'est réduit.' : 'Tu as peut-être pensé au segment entier. Ici, on compare les distances du point aux deux extrémités.';
        return [{ a: [d(2 * x), d(x / 2)], m: M }];
      }
      case 'Conservation par symétrie':
        return [{ a: '12', m: 'C\'est l\'aire, en cm². On demande le périmètre.' }, { a: ['34.8', '8.7'], m: 'Le symétrique se superpose à la figure de départ : rien n\'est agrandi, rien n\'est réduit.' }];
      case 'Axes de symétrie':
        return [{ a: '4', m: 'Tu as peut-être compté les diagonales. Plie une feuille le long d\'une diagonale : les coins ne se superposent pas.' }, { a: '1', m: 'Imagine les deux plis possibles, dans la longueur puis dans la largeur.' }];
      case 'Défi : Point équidistant':
        return [{ a: '180', m: 'Ce serait un angle plat, avec $P$ sur la droite $(AB)$. Fais un dessin : où est $P$ ?' }, { a: ['45', '60'], m: 'Ne lis pas l\'angle sur un dessin rapide. Sur quelle droite particulière le point $P$ se trouve-t-il ?' }];
      case 'Symétrique d\'un point sur quadrillage':
        return [{ a: String(rep1 / 2), m: 'C\'est la distance du point à l\'axe. On demande la distance entre le point et son symétrique.' }, { a: [String(rep1 + 1), ...(rep1 > 2 ? [String(rep1 - 1)] : [])], m: 'Compte les carreaux traversés, et non les lignes du quadrillage.' }];
      case 'Compléter une figure par symétrie':
        return [{ a: String(rep1 / 2), m: 'C\'est le nombre de carreaux de la figure de départ. La figure complète contient aussi son symétrique.' }, { a: [String(rep1 - 1), String(rep1 - 2)], m: 'Compte de nouveau. L\'axe est entre deux carreaux : aucun carreau ne sert à la fois des deux côtés.' }];
      case 'Périmètre du symétrique d\'un triangle': {
        const [a, b, c] = N;
        return [{ a: d(2 * (a + b + c)), m: 'C\'est le total des deux triangles. On demande le périmètre du symétrique seul.' }, { a: [d(a + b), d(b + c), d(a + c)], m: 'Tu as additionné deux côtés seulement. Un triangle en a trois.' }];
      }
      case 'Distance d\'un point à l\'axe de symétrie':
        return [{ a: d(2 * rep1), m: 'C\'est la distance entre les deux points. L\'axe est au milieu, entre eux.' }, { a: d(4 * rep1), m: 'Tu as multiplié par deux. Le point est plus près de l\'axe que de son symétrique.' }];
      case 'Médiatrice et périmètre': {
        const [x, y] = N.slice(-2);
        return [{ a: d(x + y), m: 'Tu as additionné deux longueurs. Un triangle a trois côtés : la médiatrice donne le troisième.' }, { a: d(2 * x), m: 'C\'est la somme des deux côtés égaux. Il reste un côté à ajouter.' }, { a: d(x + 2 * y), m: 'Tu as compté deux fois le mauvais côté. Quelles longueurs la médiatrice rend-elle égales ?' }];
      }
      case 'Symétrique d\'un rectangle': {
        const [a, b] = N, aire = /aire/.test(S), A = a * b, P = 2 * (a + b);
        return [{ a: String(aire ? P : A), m: aire ? 'C\'est le périmètre, en cm. On demande l\'aire, en cm².' : 'C\'est l\'aire, en cm². On demande le périmètre, en cm.' }, { a: String(a + b), m: 'C\'est la somme de la longueur et de la largeur. Relis ce qu\'on demande.' }, { a: String(2 * rep1), m: 'C\'est le total des deux rectangles. On demande la mesure du symétrique seul.' }];
      }
      case 'Symétrique sur un quadrillage repéré': {
        const a = o.nombres(S.match(/ligne numéro \$(\d+)\$/)[1])[0], x = 2 * a - rep1;
        return [{ a: String(x), m: 'C\'est la ligne de $M$. On cherche celle de son symétrique, de l\'autre côté de l\'axe.' }, { a: String(a), m: 'C\'est la ligne de l\'axe. Le point $M$ n\'est pas sur l\'axe, donc son symétrique non plus.' },
          { a: String(Math.abs(x - a)), m: 'C\'est un nombre de carreaux entre $M$ et l\'axe. On demande le numéro de la ligne où se trouve $M\'$.' }, { a: String(Math.abs(2 * x - a)), m: 'Compte à partir de l\'axe, et non à partir de $M$, en passant de l\'autre côté.' }];
      }
      case 'Symétrie axiale et angles d\'un triangle': {
        const [a, b] = N.slice(-2);
        return [{ a: [String(a), String(b)], m: 'C\'est l\'un des angles donnés. Repère le sommet de l\'angle demandé, puis le sommet qui lui correspond dans le triangle de départ.' }, { a: String(a + b), m: 'C\'est la somme des deux angles connus. Les trois angles d\'un triangle font ensemble $180^\\circ$.' }];
      }
      case 'Défi : Point commun à deux médiatrices': {
        const x = N[N.length - 1];
        return [/\+/.test(S.split('Calcule')[1] || '') ? { a: d(x), m: 'C\'est une seule des trois distances. On demande leur somme.' } : { a: d(3 * x), m: 'C\'est la somme des trois distances. On en demande une seule.' }, { a: d(2 * x), m: 'Écris une égalité pour chaque médiatrice : elles comparent des distances, elles ne les doublent pas.' }];
      }
      case 'Défi : Quadrilatère obtenu par symétrie': {
        const [a, b] = N.slice(-2);
        return [{ a: d(a + b), m: 'Tu as additionné deux côtés. Le quadrilatère en a quatre : que devient chaque côté par la symétrie ?' }, { a: [d(2 * a + b), d(a + 2 * b)], m: 'Il manque un côté. Fais un dessin, puis fais le tour du quadrilatère.' }];
      }
      case 'Défi : Deux symétries successives': {
        const [e, x] = [/distantes de \$(\d+)/, /est à \$(\d+)/].map((r) => Number(S.match(r)[1])); // pas N : il lirait les indices de d₁ et d₂
        return [{ a: String(e), m: 'C\'est la distance entre les deux droites. Place les trois points sur un dessin, puis mesure le trajet.' }, { a: String(2 * x), m: 'C\'est le déplacement de la première symétrie. Il reste celui de la deuxième.' }, { a: [String(Math.abs(2 * (e - x))), String(Math.abs(2 * e - x))], m: 'Cette longueur ne part pas du point de départ. On demande la distance entre le premier point et le dernier.' }, { a: String(2 * e + 2 * x), m: 'Le deuxième déplacement se compte à partir du point déjà déplacé : il est plus près de la deuxième droite.' }];
      }
      case 'Défi : Axes de symétrie d\'un polygone régulier':
        return [{ a: String(2 * rep1), m: 'Chaque axe a été compté deux fois : une droite passe par deux endroits du bord du polygone.' }, ...(rep1 % 2 ? [] : [{ a: d(rep1 / 2), m: 'As-tu compté les axes qui passent par les sommets, et aussi ceux qui passent par les milieux des côtés ?' }])];
      case 'Corriger l\'erreur : médiatrice': {
        const [a, b] = N;
        return [{ a: [String(a), String(b)], m: 'C\'est une longueur de l\'énoncé. Place les points sur un dessin et repasse la longueur demandée.' }, { a: String(a + b), m: 'Tu as additionné les deux longueurs de l\'énoncé. Que demande-t-on exactement ?' }];
      }
      case 'Trouver l\'erreur : médiatrice':
        return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais un dessin et vérifie chaque ligne : que dit la médiatrice, exactement, sur les longueurs ?' }];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_6G2(q, o) {
      if (q.fautes && /Axes de symétrie d.un polygone/.test(q.title)) return []; // messages écrits par le générateur
      // Deux erreurs peuvent mener au même nombre : seule la première est gardée
      const vus = new Set(), neuf = (x) => !vus.has(String(x)) && vus.add(String(x));
      return remarques(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter(neuf), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
    },

    familles_6G2() {
      return {
        1: [
          () => { // retournée, glissée, mauvaise distance ou décalée
            const cas = pick(['oui', 'glisse', 'dist', 'decale']), hor = rnd(0, 1), F0 = pick(FORMES), h = Math.max(...F0.map((p) => p[1])), w = Math.max(...F0.map((p) => p[0]));
            const nx = 11, ny = 6, F = rnd(0, 1) ? F0 : F0.map(([x, y]) => [w - x, y]);
            const [a, e, f, y, dy] = cherche(() => [rnd(5, 6), rnd(1, 2), rnd(0, 3), rnd(0, ny - h), pick([-2, -1, 1, 2])], ([a1, e1, f1, y1, g]) => e1 + w <= a1 && e1 + w <= nx - a1 && f1 !== e1 && f1 + w <= nx - a1 && y1 + g >= 0 && y1 + g + h <= ny);
            const dep = F.map(([p, r]) => [a - e - w + p, y + r]);
            const arr = cas === 'glisse' ? dep.map(([p, r]) => [p + 2 * e + w, r]) : dep.map(([p, r]) => [2 * a - p + (cas === 'dist' ? f - e : 0), r + (cas === 'decale' ? dy : 0)]);
            const tour = (P) => (hor ? [P[1], P[0]] : P), u = hor ? 21 : 26, [X, Y] = hor ? [ny, nx] : [nx, ny], axe = { t: hor ? 'h' : 'v', k: a }, px = (l) => l.map(tour).map((p) => [p[0] * u, p[1] * u]);
            const R = { oui: 'Oui, c\'est son symétrique.', glisse: 'Non, elle a glissé sans se retourner.', dist: 'Non, elle n\'est pas à la même distance de l\'axe.', decale: 'Non, elle est décalée le long de l\'axe.' };
            const M = { oui: 'Imagine le pli le long de l\'axe : chaque sommet bleu doit se poser sur un sommet rouge.', glisse: 'Compare le sens des deux figures : une figure glissée garde le même sens, une figure symétrique est retournée.', dist: 'Compte les carreaux entre l\'axe et le bord le plus proche de chaque figure.', decale: 'Les deux figures sont-elles face à face, de chaque côté de l\'axe ? Regarde où chacune commence et où elle finit.' };
            const P = { oui: 'Elle est retournée, à la même distance de l\'axe et juste en face. Par pliage, les deux figures se superposent.', glisse: 'Elle a gardé le même sens que la figure bleue. Un symétrique est toujours retourné, comme dans un miroir.', dist: `La figure bleue est à ${cx(e)} de l'axe, la rouge à ${cx(f)}. Un symétrique est à la même distance.`, decale: 'Elle est retournée, à la bonne distance, mais elle n\'est pas en face de la figure bleue.' };
            return qcm({
              title: 'La figure rouge est-elle le symétrique ?', skill: 'Reconnaître une figure symétrique par rapport à une droite',
              statement: `La figure rouge est-elle le symétrique de la figure bleue par rapport à la droite $(d)$ ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${hor ? 'Au-dessus' : 'À gauche'} : une figure bleue. ${hor ? 'Au-dessous' : 'À droite'} : une figure rouge de même forme. ${reperage(`Sommets bleus : ${dep.map(tour).map(place).join(' ; ')}. Sommets rouges : ${arr.map(tour).map(place).join(' ; ')}.`)}`, quad(X, Y, u) + polygone(px(dep), BLEU) + polygone(px(arr), ROUGE) + traceAxe(axe, X, Y, u))}`,
              bon: R[cas], faux: Object.keys(R).filter((k) => k !== cas).map((k) => [R[k], M[k]]),
              hint1: 'Imagine que tu plies la feuille le long de l\'axe. Que se passe-t-il ?', hint2: 'Vérifie trois choses : la figure rouge est retournée, elle est juste en face, elle est à la même distance de l\'axe.',
              solution: `${P[cas]}\n\nLa réponse est : ${R[cas]}`
            });
          },
          () => { // choisir le symétrique d'un point, axe vertical ou horizontal
            const hor = rnd(0, 1), nx = hor ? 8 : 10, ny = hor ? 8 : 6, u = 27, t = hor ? 'h' : 'v', D = hor ? ny : nx, W = hor ? nx : ny;
            const v = cherche(() => { const k = rnd(3, D - 3), e = rnd(2, 4), s = pick([-1, 1]), y = rnd(1, W - 1), y2 = rnd(1, W - 1), f = e + pick([-1, 1]), A = [k + s * e, y]; return { k, A, C1: [[k - s * e, y], [k - s * f, y], [k - s * e, y2], [k + s * e, y2], [k, y]] }; },
              (z) => distincts([z.A, ...z.C1]) && z.C1.concat([z.A]).every(([p, r]) => p >= 0 && p <= D && r >= 0 && r <= W) && Math.abs(z.C1[2][1] - z.A[1]) > 1);
            const tour = (P) => (hor ? [P[1], P[0]] : P), axe = { t, k: v.k }, A = tour(v.A);
            const msg = ['', 'Ce point est bien en face, mais il n\'est pas à la même distance de l\'axe. Compte les carreaux des deux côtés.', 'Ce point est à la bonne distance de l\'axe, mais il n\'est pas en face de $A$. On traverse l\'axe à angle droit.', 'Ce point est du même côté de l\'axe que $A$. En pliant, on passe de l\'autre côté.', 'Ce point est sur l\'axe : il est son propre symétrique. Le point $A$ n\'est pas sur l\'axe.'];
            const l = numerote(v.C1.map((P, i) => [tour(P), msg[i]])), bon = l.find((x) => x.bon), e = Math.abs(cote1(axe, A));
            return exo({
              title: 'Quel point est le symétrique ?', skill: 'Trouver le symétrique d\'un point sur un quadrillage',
              statement: `Quel est le numéro du symétrique du point $A$ par rapport à la droite $(d)$ ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${reperage(`Point A : ${place(A)}. ${l.map((x) => `Point ${x.n} : ${place(x.P)}`).join('. ')}.`)}`, quad(nx, ny, u) + traceAxe(axe, nx, ny, u) + pion(A, u, 'A', C.bleu) + l.map((x) => pion(x.P, u, x.n, C.rouge)).join(''))}`,
              answer: String(bon.n), hint1: 'Pars de $A$ et va jusqu\'à l\'axe, tout droit, à angle droit.', hint2: `Le point $A$ est à ${cx(e)} de l'axe. Continue tout droit, de l'autre côté.`,
              solution: `Le point $A$ est à ${cx(e)} de l'axe. Son symétrique est juste en face, à ${cx(e)} de l'axe, de l'autre côté.\n\nC'est le point $${bon.n}$.`,
              fautes: l.filter((x) => !x.bon).map((x) => ({ a: String(x.n), m: x.m }))
            });
          },
          () => { // compter les axes parmi des droites tracées
            const but = rnd(0, 4), [F, l] = cherche(() => { const f = pick(FIGURES)(); return [f, tire(f.l, Math.min(f.l.length, rnd(3, 4)))]; }, ([, z]) => z.filter((x) => x[3]).length === but);
            const n = l.filter((x) => x[3]).length, num = l.map((x, i) => [i + 1, ...x]), bons = num.filter((x) => x[4]).map((x) => `$${x[0]}$`), faux = num.filter((x) => !x[4]).map((x) => `$${x[0]}$`);
            const vus = [];
            const s = num.map(([k, , P0, Q0]) => { const bout = ([P, Q]) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [0, 1].map((i) => Q[i] + (Q[i] - P[i]) / d * 29); }, sens = [[P0, Q0], [Q0, P0]], [P, Q] = sens.find((z) => vus.every((V) => Math.hypot(V[0] - bout(z)[0], V[1] - bout(z)[1]) > 24)) || sens[0]; vus.push(bout([P, Q])); const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), v = [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d], e = 16, A = [P[0] - v[0] * e, P[1] - v[1] * e], B = [Q[0] + v[0] * (e + 4), Q[1] + v[1] * (e + 4)]; return { t: L(A[0], A[1], B[0], B[1], { c: C.orange, w: 2, d: '6 4' }), p: cercle(B[0] + v[0] * 9, B[1] + v[1] * 9, 9, { fond: C.fond, c: C.orange, f: 1, w: 1.5 }) + T(B[0] + v[0] * 9, B[1] + v[1] * 9 + 4.5, k, { t: 12, g: 700 }) }; });
            return exo({
              title: 'Droites tracées : combien sont des axes ?', skill: 'Reconnaître les axes de symétrie d\'une figure',
              statement: `On a tracé $${l.length}$ droites sur ${F.nom}.${fig(`${F.nom[0].toUpperCase()}${F.nom.slice(1)}. ${num.map((x) => `Droite ${x[0]} : ${x[1]}`).join('. ')}.`.replace(/^Cet? /, 'Un '), polygone(F.S, BLEU) + s.map((x) => x.t).join('') + s.map((x) => x.p).join(''))}Combien de ces droites sont des **axes de symétrie** de la figure ?`,
              answer: String(n), hint1: 'Imagine que tu plies la figure le long de chaque droite. Les deux parties se superposent-elles ?', hint2: 'Regarde où vont les sommets. Deux parties de même forme ne se superposent pas toujours en pliant.',
              solution: `On plie, en imagination, le long de chaque droite.\n\n${n ? `Les deux parties se superposent pour ${pl(n, 'la droite', 'les droites')} ${liste(bons)}.` : 'Pour aucune de ces droites les deux parties ne se superposent.'}${faux.length ? ` Pour ${pl(faux.length, 'la droite', 'les droites')} ${liste(faux)}, les sommets ne se posent pas les uns sur les autres.` : ''}\n\nIl y a donc $${n}$ ${pl(n, 'axe', 'axes')} de symétrie parmi ces droites.`,
              fautes: [...(n === l.length ? [] : n ? [{ a: String(l.length), m: 'C\'est le nombre de droites tracées. Plie, en imagination, le long de chacune : les sommets se superposent-ils ?' }] : [{ a: String(l.length), m: 'Chacune de ces droites coupe bien la figure en deux. Cela ne suffit pas : il faut que les deux parties se superposent en pliant.' }]),
                { a: ['0', '1', '2', '3', '4'].filter((x) => x !== String(n) && x !== String(l.length)), m: 'Vérifie chaque droite, l\'une après l\'autre. Pour un axe, chaque sommet se pose sur un sommet, ou reste sur le pli.' }]
            });
          }
        ],
        2: [
          () => { // symétrique par rapport à une diagonale du quadrillage
            const n = 8, u = 30, t = pick(['m', 'd']);
            const v = cherche(() => {
              const axe = { t, k: t === 'm' ? pick([7, 8, 9]) : pick([-1, 0, 1]) }, A = [rnd(0, n), rnd(0, n)], B = image(axe, A), dx = B[0] - A[0], dy = B[1] - A[1], g = pick([-1, 1]), s = Math.sign(dx), z = Math.sign(dy);
              return { axe, A, C1: [B, [A[0] + 2 * dx, A[1]], [A[0], A[1] + 2 * dy], [B[0] + g * s, B[1] + g * z], [A[0] + dx, A[1]]], d: Math.abs(dx) };
            }, (z) => z.d >= 2 && z.d <= 4 && distincts([z.A, ...z.C1]) && z.C1.filter(([p, r]) => p >= 0 && p <= n && r >= 0 && r <= n).length >= 4 && z.C1[0].every((p) => p >= 0 && p <= n));
            const msg = ['', 'Tu t\'es déplacé seulement à l\'horizontale. Avec un axe penché, on traverse l\'axe à angle droit : le trajet est penché aussi.', 'Tu t\'es déplacé seulement à la verticale. Avec un axe penché, on traverse l\'axe à angle droit : le trajet est penché aussi.', 'La direction est bonne : ce point est bien en face de $A$. Mais compare les distances à l\'axe.', 'Ce point est sur l\'axe. Le point $A$ n\'y est pas, donc son symétrique non plus.'];
            const l = numerote(v.C1.map((P, i) => [P, msg[i]]).filter(([[p, r]]) => p >= 0 && p <= n && r >= 0 && r <= n)), bon = l.find((x) => x.bon), B = bon.P, A = v.A;
            const h = B[0] > A[0] ? 'droite' : 'gauche', w = B[1] > A[1] ? 'descend' : 'monte';
            return exo({
              title: 'Symétrique avec un axe en diagonale', skill: 'Trouver un symétrique quand l\'axe est une diagonale du quadrillage',
              statement: `L'axe $(d)$ suit les diagonales des carreaux. Quel est le numéro du symétrique du point $A$ par rapport à $(d)$ ?${fig(`Quadrillage de 8 carreaux sur 8. La droite (d) est ${ouAxe(v.axe)}. ${reperage(`Point A : ${place(A)}. ${l.map((x) => `Point ${x.n} : ${place(x.P)}`).join('. ')}.`)}`, quad(n, n, u) + traceAxe(v.axe, n, n, u) + pion(A, u, 'A', C.bleu) + l.map((x) => pion(x.P, u, x.n, C.rouge)).join(''))}`,
              answer: String(bon.n), hint1: 'Penche la tête pour voir l\'axe tout droit. Le symétrique est en face de $A$, de l\'autre côté.', hint2: `Va de $A$ jusqu'à l'axe en suivant une ligne horizontale, et compte les carreaux. Tourne ensuite d'un quart de tour pour traverser.`,
              solution: `De $A$, on avance de ${cx(v.d)} vers la ${h} : on arrive sur l'axe. On ${w} ensuite de ${cx(v.d)}.\n\nOn arrive au point $${bon.n}$. Il est en face de $A$, à la même distance de l'axe.`,
              fautes: l.filter((x) => !x.bon).map((x) => ({ a: String(x.n), m: x.m }))
            });
          },
          () => { // constructions à remettre dans l'ordre
            const [A, B] = tire(['A', 'B', 'E', 'F', 'K', 'M', 'R', 'S'], 2), O = pick(['O', 'C', 'I']);
            const P = pick([
              { sujet: `On veut construire la médiatrice du segment $[${A}${B}]$ avec une règle et un compas. Voici les étapes, dans le désordre.`, etapes: [`Ouvrir le compas : l'écartement est plus grand que la moitié de $${A}${B}$.`, `Avec cet écartement, tracer deux arcs de centre $${A}$, un de chaque côté du segment.`, `Sans changer l'écartement, tracer deux arcs de centre $${B}$ qui coupent les deux premiers.`, 'Tracer la droite qui passe par les deux points où les arcs se coupent.'], retenir: `Les deux points obtenus sont à égale distance de $${A}$ et de $${B}$ : ils sont sur la médiatrice.` },
              { sujet: `On veut construire le symétrique $${A}'$ du point $${A}$ par rapport à une droite $(d)$, avec une équerre et un compas. Voici les étapes, dans le désordre.`, etapes: [`Avec l'équerre, tracer la perpendiculaire à $(d)$ qui passe par $${A}$.`, 'Nommer $H$ le point où cette perpendiculaire coupe $(d)$.', `Piquer le compas en $H$ et l'ouvrir jusqu'au point $${A}$.`, 'Avec cet écartement, tracer un arc de l\'autre côté de $(d)$.', `Nommer $${A}'$ le point où cet arc coupe la perpendiculaire.`], retenir: `La droite $(d)$ est la médiatrice de $[${A}${A}']$ : angle droit en $H$, et $H${A} = H${A}'$.` },
              { sujet: `On veut construire le symétrique d'un cercle de centre $${O}$ par rapport à une droite $(d)$. Voici les étapes, dans le désordre.`, etapes: [`Tracer la perpendiculaire à $(d)$ qui passe par $${O}$.`, `Sur cette perpendiculaire, placer $${O}'$ de l'autre côté de $(d)$, à la même distance que $${O}$.`, `Le point $${O}'$ étant placé, ouvrir le compas : l'écartement est le rayon du cercle de départ.`, `Avec cet écartement, tracer le cercle de centre $${O}'$.`], retenir: 'On construit le symétrique du centre. Le rayon ne change pas, car la symétrie conserve les longueurs.' },
              { sujet: `Le point $${A}'$ est le symétrique de $${A}$, mais l'axe a été effacé. On veut le retrouver avec une règle et un compas. Voici les étapes, dans le désordre.`, etapes: [`Tracer le segment $[${A}${A}']$.`, 'Ouvrir le compas : l\'écartement est plus grand que la moitié de ce segment.', `Avec cet écartement, tracer deux arcs de centre $${A}$, un de chaque côté du segment.`, `Garder le même écartement et tracer deux arcs de centre $${A}'$ qui coupent les deux premiers.`, 'Tracer la droite qui passe par les deux points où les arcs se coupent.'], retenir: `L'axe est la médiatrice de $[${A}${A}']$.` },
              { sujet: `On veut construire le symétrique $${A}'$ du point $${A}$ par rapport à une droite $(d)$, sans équerre. Voici les étapes, dans le désordre.`, etapes: ['Placer deux points $P$ et $Q$ sur la droite $(d)$.', `Tracer un premier arc : son centre est $P$ et il passe par $${A}$.`, `Tracer un deuxième arc, qui coupe le premier : son centre est $Q$ et il passe par $${A}$.`, `Nommer $${A}'$ l'autre point où les deux arcs se coupent.`], retenir: `$P$ et $Q$ sont à égale distance de $${A}$ et de $${A}'$ : la droite $(d)$ est donc la médiatrice de $[${A}${A}']$.` }
            ]);
            return ordre({ titre: 'Construction à remettre dans l\'ordre', competence: 'Suivre et rédiger un programme de construction', sujet: P.sujet, etapes: P.etapes, retenir: P.retenir, redaction: true, indice: 'Cherche l\'étape qui n\'a besoin d\'aucun autre tracé. Ensuite, regarde ce que chaque étape utilise.' });
          },
          () => { // cases à colorier : un seul axe
            const hor = rnd(0, 1), nx = 8, ny = 6, u = hor ? 30 : 32, n = nx / 2;
            const but = rnd(2, 6), [l, add] = cherche(() => { const p = rnd(1, 2), P = tire(Array.from({ length: 24 }, (_, k) => [k % 4, Math.floor(k / 4)]), p + but), m = ([i, j]) => [7 - i, j], z = P.slice(p).map((c) => (rnd(0, 1) ? c : m(c))); return [melange([...P.slice(0, p), ...P.slice(0, p).map(m), ...z]), z.map(m)]; },
              ([P, a]) => P.length !== 2 * a.length && ![a.length, P.length - a.length].includes(Math.abs(P.filter((c) => c[0] < n).length * 2 - P.length)));
            const g = l.filter((c) => c[0] < n).length, r = l.length - g, tour = (c) => (hor ? [c[1], c[0]] : c), axe = { t: hor ? 'h' : 'v', k: n }, [X, Y] = hor ? [ny, nx] : [nx, ny], ou = hor ? ['au-dessus', 'au-dessous'] : ['à gauche', 'à droite'];
            const base = quad(X, Y, u);
            return exo({
              title: 'Cases à colorier pour obtenir un axe', skill: 'Compléter une figure pour qu\'elle ait un axe de symétrie',
              statement: `On peut colorier de nouvelles cases, mais pas en effacer.${fig(`Quadrillage de ${X} colonnes et ${Y} lignes. La droite (d) est ${nomAxe(axe)}, au milieu. ${g} ${pl(g, 'case coloriée', 'cases coloriées')} ${ou[0]} et ${r} ${ou[1]}. Cases coloriées : ${l.map(tour).map(([i, j]) => `colonne ${i + 1}, ligne ${j + 1}`).join(' ; ')}.`, base + cases(l.map(tour), X, Y, u) + traceAxe(axe, X, Y, u))}Combien de cases faut-il colorier, au minimum, pour que $(d)$ soit un axe de symétrie de la figure coloriée ?`,
              answer: String(add.length), hint1: 'Prends les cases coloriées une par une. Celle qui est en face est-elle déjà coloriée ?', hint2: `Certaines cases ont déjà leur symétrique. Compte seulement celles qui n'en ont pas, des deux côtés de l'axe.`,
              solution: `Chaque case coloriée doit avoir sa case symétrique coloriée. Les cases à ajouter sont en rouge.${fig(`La même figure, avec les cases ajoutées en rouge : ${add.length}.`, quad(X, Y, 26) + cases(l.map(tour), X, Y, 26) + cases(add.map(tour), X, Y, 26, C.rouge) + traceAxe(axe, X, Y, 26))}Il faut colorier $${add.length}$ cases.`,
              fautes: [{ a: String(l.length), m: 'C\'est le nombre de cases déjà coloriées. Certaines ont déjà leur symétrique de l\'autre côté.' }, ...(g === r ? [{ a: '0', m: 'Il y a autant de cases de chaque côté, mais cela ne suffit pas : elles doivent être face à face.' }] : [{ a: String(Math.abs(g - r)), m: 'As-tu seulement comparé le nombre de cases de chaque côté ? Elles doivent aussi être face à face.' }]),
                { a: String(l.length - add.length), m: 'C\'est le nombre de cases qui ont déjà leur symétrique. On cherche celles qu\'il faut ajouter.' }]
            });
          },
          () => { // de quel côté de la médiatrice ?
            const but = rnd(1, 5), u = 28, [nx, ny] = [10, 7], [P, Q] = tire(['A', 'B', 'E', 'F', 'K', 'R', 'S', 'T'], 2);
            const v = cherche(() => {
              const t = pick(['v', 'h', 'm', 'd']), axe = { t, k: { v: rnd(4, 6), h: rnd(3, 4), m: rnd(7, 10), d: rnd(-3, 0) }[t] }, A = [rnd(0, nx), rnd(0, ny)], B = image(axe, A), S = Math.sign(cote1(axe, A)), sur = rnd(1, 2);
              const N = Array.from({ length: (nx + 1) * (ny + 1) }, (_, k) => [k % (nx + 1), Math.floor(k / (nx + 1))]).filter((p) => !egal(p, A) && !egal(p, B)), du = (e, k) => tire(N.filter((p) => Math.sign(cote1(axe, p)) === e), k);
              return { axe, A, B, sur, z: melange([...du(S, but), ...tire(N.filter((p) => !cote1(axe, p) && p[0] > 0 && p[0] < nx && p[1] > 0 && p[1] < ny), sur), ...du(-S, 7 - but - sur)]) };
            }, (w) => Math.abs(cote1(w.axe, w.A)) >= 2 && w.B[0] >= 0 && w.B[0] <= nx && w.B[1] >= 0 && w.B[1] <= ny && w.z.length === 7 && but + w.sur < 7 && ![but, but + w.sur].includes(7 - but - w.sur));
            const s = v.z.map((p) => Math.sign(cote1(v.axe, p)) * Math.sign(cote1(v.axe, v.A))), oui = v.z.map((_, i) => i + 1).filter((i) => s[i - 1] > 0), sur = v.z.map((_, i) => i + 1).filter((i) => !s[i - 1]), b = 7 - oui.length - sur.length;
            return exo({
              title: 'Plus près de quel point ?', skill: 'Utiliser la médiatrice pour comparer des distances',
              statement: `La droite $(d)$ est la médiatrice du segment $[${P}${Q}]$.${fig(`Quadrillage. La droite (d) est ${ouAxe(v.axe)}. ${reperage(`Point ${P} : ${place(v.A)}. Point ${Q} : ${place(v.B)}. ${v.z.map((p, i) => `Point ${i + 1} : ${place(p)}`).join('. ')}.`)}`, quad(nx, ny, u) + L(v.A[0] * u, v.A[1] * u, v.B[0] * u, v.B[1] * u, { c: C.bleu, w: 1.6 }) + traceAxe(v.axe, nx, ny, u) + pion(v.A, u, P, C.bleu) + pion(v.B, u, Q, C.bleu) + v.z.map((p, i) => pion(p, u, i + 1, C.vert)).join(''))}Combien de points numérotés sont **plus près de $${P}$ que de $${Q}$** ?`,
              answer: String(oui.length), hint1: 'Que sait-on des points situés sur la médiatrice ? Et de ceux qui sont d\'un côté ou de l\'autre ?', hint2: `La médiatrice partage la feuille en deux. Les points plus près de $${P}$ sont du même côté que $${P}$.`,
              solution: `Les points plus près de $${P}$ sont du même côté de la médiatrice que $${P}$ : ${pl(oui.length, 'le point', 'les points')} ${liste(oui.map((i) => `$${i}$`))}.\n\n${pl(sur.length, 'Le point', 'Les points')} ${liste(sur.map((i) => `$${i}$`))} ${pl(sur.length, 'est', 'sont')} sur la médiatrice : ${pl(sur.length, 'il est', 'ils sont')} à égale distance de $${P}$ et de $${Q}$, on ne ${pl(sur.length, 'le', 'les')} compte pas.\n\nLa réponse est $${oui.length}$.`,
              fautes: [{ a: String(b), m: `Ce sont les points plus près de $${Q}$. Relis la question.` }, { a: String(oui.length + sur.length), m: `As-tu compté aussi les points de la médiatrice ? Ils sont à égale distance de $${P}$ et de $${Q}$.` }, { a: '7', m: `C'est le nombre de points numérotés. Repère ceux qui sont du même côté de $(d)$ que $${P}$.` }]
            });
          }
        ],
        3: [
          () => { // à égale distance de deux maisons, sur une route
            const u = 28, nx = 10, ny = 7, p = prenom();
            const v = cherche(() => { const x = rnd(0, 10), a = rnd(1, 5), b = rnd(1, 6), s = pick([-1, 1]); return { x, P: [x + s * a, b], Q: [x + s * b, a] }; }, (z) => { const [[a, b], [c, d]] = [z.P, z.Q]; return Math.abs(a - c) >= 2 && [a, c].every((k) => k >= 0 && k <= nx) && (a + c) / 2 !== z.x && ![a, c].includes(z.x) && b !== d; });
            const [A, B] = melange([v.P, v.Q]), px = ([x, y]) => [x, ny - y], M = (A[0] + B[0]) / 2, e = (P) => Math.abs(P[0] - v.x);
            let s = quad(nx, ny, u) + L(-8, ny * u, nx * u + 8, ny * u, { w: 4, c: C.gris }); for (let i = 0; i <= nx; i++) s += T(i * u, ny * u + 20, i, { t: 12 });
            const [m1, m2, lieu, quoi] = pick([['A', 'B', 'la route', 'l\'arrêt de bus'], ['R', 'S', 'le chemin', 'la fontaine'], ['E', 'F', 'la rive du lac', 'le ponton'], ['K', 'L', 'la rue', 'la boîte aux livres']]);
            return exo({
              title: 'À égale distance de deux maisons', skill: 'Résoudre un problème avec la médiatrice',
              statement: `Deux maisons sont en $${m1}$ et en $${m2}$. ${p.nom} veut installer ${quoi} sur ${lieu}, à égale distance des deux maisons, en ligne droite.${fig(`Quadrillage. En bas, ${lieu}, avec des repères numérotés de 0 à 10. Maison ${m1} : au-dessus du repère ${A[0]}, à ${A[1]} ${pl(A[1], 'carreau', 'carreaux')} de hauteur. Maison ${m2} : au-dessus du repère ${B[0]}, à ${B[1]} ${pl(B[1], 'carreau', 'carreaux')} de hauteur.`, s + pion(px(A), u, m1, C.bleu) + pion(px(B), u, m2, C.bleu))}À quel repère faut-il installer ${quoi} ?`,
              answer: String(v.x), hint1: `Tous les points à égale distance de $${m1}$ et de $${m2}$ sont sur une même droite. Laquelle ?`, hint2: `Trace la médiatrice de $[${m1}${m2}]$. Ici, elle suit les diagonales des carreaux. Où coupe-t-elle ${lieu} ?`,
              solution: `L'endroit cherché est sur la médiatrice de $[${m1}${m2}]$. Elle coupe ${lieu} au repère $${v.x}$.${fig(`La médiatrice du segment coupe le bas du quadrillage au repère ${v.x}.`, (() => { const w = 24, q = (P) => [P[0] * w, (ny - P[1]) * w], X = [v.x, 0], g = Math.sign(v.P[0] - v.x), h = Math.min(ny, g > 0 ? nx - v.x : v.x), Z = [v.x + g * h, h]; let z = quad(nx, ny, w) + L(-6, ny * w, nx * w + 6, ny * w, { w: 4, c: C.gris }); for (let i = 0; i <= nx; i++) z += T(i * w, ny * w + 20, i, { t: 12 }); return z + L(...q(A), ...q(B), { c: C.bleu, w: 1.8 }) + L(...q(X), ...q(Z), AXE) + pion([A[0], ny - A[1]], w, m1, C.bleu) + pion([B[0], ny - B[1]], w, m2, C.bleu) + point(q(X), C.rouge); })())}On vérifie depuis le repère $${v.x}$. Pour aller en $${m1}$ : ${cx(e(A))} en largeur et ${cx(A[1])} en hauteur. Pour aller en $${m2}$ : ${cx(e(B))} en largeur et ${cx(B[1])} en hauteur. Les deux distances sont égales.`,
              fautes: [{ a: Number.isInteger(M) ? String(M) : [rep(M), String(Math.floor(M)), String(Math.ceil(M))], m: 'Ce repère est au milieu quand on regarde seulement la largeur. Les maisons ne sont pas à la même hauteur : les distances sont-elles vraiment égales ?' }, { a: [String(A[0]), String(B[0])], m: 'Ce repère est juste au-dessous d\'une maison. Compte les carreaux du trajet vers chaque maison, en largeur et en hauteur : obtient-on les mêmes nombres ?' }].map((f) => (Array.isArray(f.a) ? { a: f.a.filter((x) => x !== String(v.x)), m: f.m } : f))
            });
          },
          () => { // affirmations sur un triangle et son symétrique
            const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), e = rnd(1, 4), k = Math.min(17, 142 / (a + e)), X = [-(a + e) * k, b * k], Y = [-e * k, b * k], Z = [-e * k, 0], P = [X, Y, Z], Q = P.map(([x, y]) => [-x, y]), g = [(X[0] + 2 * Y[0]) / 3, b * k * 2 / 3], g2 = [-g[0], g[1]];
            const l = cherche(() => {
              const B = Array.from({ length: 6 }, () => Math.random() < 0.5);
              return tire([
                { v: B[0], t: `$A'C' = ${B[0] ? c : b}$ cm`, p: `La symétrie conserve les longueurs : $A'C' = AC = ${c}$ cm.` },
                { v: B[1], t: `$AA' = ${B[1] ? 2 * (a + e) : a + e}$ cm`, p: `Le point $A$ est à $${a + e}$ cm de $(d)$, et $A'$ aussi, de l'autre côté : $AA' = 2 \\times ${a + e} = ${2 * (a + e)}$ cm.` },
                { v: B[2], t: `Le périmètre de $A'B'C'$ est ${B[2] ? 'égal au' : 'le double du'} périmètre de $ABC$.`, p: 'Les trois côtés gardent leur longueur, donc le périmètre ne change pas.' },
                { v: B[3], t: `Le triangle $A'B'C'$ est rectangle en $${B[3] ? 'B' : 'A'}'$.`, p: 'La symétrie conserve les angles : l\'angle droit en $B$ devient un angle droit en $B\'$.' },
                { v: B[4], t: `$(d)$ est la médiatrice du segment $[${B[4] ? 'CC' : 'AC'}']$.`, p: 'L\'axe est la médiatrice d\'un segment qui joint un point et **son** symétrique : $[AA\']$, $[BB\']$ ou $[CC\']$.' },
                { v: B[5], t: `Le milieu de $[BB']$ est ${B[5] ? 'sur la droite $(d)$' : 'à ' + `$${e}$ cm de la droite $(d)$`}.`, p: '$(d)$ est la médiatrice de $[BB\']$ : elle passe par le milieu de ce segment.' }
              ], 4);
            }, (z) => z.some((x) => x.v) && z.some((x) => !x.v));
            const noms = (S, G0, ap, o) => ['A', 'B', 'C'].map((n, i) => { const p = S[i], d = Math.sign(p[0] - G0[0]) || 1; return T(p[0] + (i === 0 ? d * 4 : 0), p[1] + (i === 2 ? -8 : 17), n + ap, { g: 700, c: o.c }); }).join('');
            return multi({
              titre: 'Juger une figure et son symétrique', competence: 'Utiliser les propriétés de la symétrie axiale',
              sujet: `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à la droite $(d)$. On sait que $AB = ${a}$ cm, $BC = ${b}$ cm, $AC = ${c}$ cm, et que $ABC$ est rectangle en $B$. Le point $A$ est à $${a + e}$ cm de $(d)$, le point $B$ à $${e}$ cm.${fig('Un triangle bleu ABC, à gauche d\'une droite (d) verticale, et son symétrique rouge A\'B\'C\', à droite. L\'angle droit est en B. Le côté [AB] est perpendiculaire à (d).', polygone(P, BLEU) + polygone(Q, ROUGE) + droit(Y, X, Z, { c: C.vert }) + L(0, -18, 0, b * k + 14, AXE) + T(0, -24, '(d)', { c: C.orange }) + noms(P, g, '', BLEU) + noms(Q, g2, '\'', ROUGE))}`,
              question: 'Quelles sont les affirmations justes ?', propositions: l, indice: 'Imagine le pliage le long de $(d)$ : qu\'est-ce qui se superpose ?', indice2: 'La symétrie conserve les longueurs et les angles. L\'axe est la médiatrice du segment qui joint un point et son symétrique.'
            });
          },
          () => { // un sommet mal placé
            const t = pick(['v', 'm', 'd']), nx = t === 'v' ? 10 : 9, ny = t === 'v' ? 7 : 9, u = t === 'v' ? 29 : 31, axe = { t, k: t === 'v' ? 5 : t === 'm' ? 9 : 0 };
            const v = cherche(() => {
              const z = Array.from({ length: 5 }, () => [rnd(0, nx), rnd(0, ny)]), g = [z.reduce((s, p) => s + p[0], 0) / 5, z.reduce((s, p) => s + p[1], 0) / 5], S = z.slice().sort((p, q) => Math.atan2(p[1] - g[1], p[0] - g[0]) - Math.atan2(q[1] - g[1], q[0] - g[0])), i = rnd(0, 4), B = S.map((p) => image(axe, p)), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
              return { S, B, i, F: B.map((p, j) => (j === i ? [p[0] + d[0], p[1] + d[1]] : p)), g };
            }, (z) => {
              const s = z.S.map((p) => cote1(axe, p)), f = z.F.map((p) => cote1(axe, p)), aire = Math.abs(z.S.reduce((r, p, i) => { const q = z.S[(i + 1) % 5]; return r + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
              const ang = z.S.map((p) => Math.atan2(p[1] - z.g[1], p[0] - z.g[0]));
              const plat = (l) => l.some((p, i) => { const q = l[(i + 1) % 5], r = l[(i + 2) % 5]; return (q[0] - p[0]) * (r[1] - p[1]) === (q[1] - p[1]) * (r[0] - p[0]); });
              return s.every((x) => x < 0) && f.every((x) => x > 0) && !plat(z.S) && distincts(z.S) && distincts(z.F) && z.F.every(([x, y]) => x >= 0 && x <= nx && y >= 0 && y <= ny) && aire >= 5 && ang.every((x, i) => i === 0 || x - ang[i - 1] > 0.35) && ang[4] - ang[0] < 5.9;
            });
            const px = (l) => l.map((p) => [p[0] * u, p[1] * u]), n = v.i + 1, p = prenom(), A = v.S[v.i], d = Math.abs(v.B[v.i][0] - A[0]);
            return exo({
              title: 'Le sommet mal placé', skill: 'Contrôler un symétrique sur un quadrillage',
              statement: `${p.nom} a construit le symétrique de la figure bleue par rapport à $(d)$. Chaque sommet et son symétrique portent le même numéro. Un seul sommet rouge est mal placé. Quel est son numéro ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${reperage(`Sommets bleus : ${v.S.map((q, i) => `${i + 1} : ${place(q)}`).join(' ; ')}. Sommets rouges : ${v.F.map((q, i) => `${i + 1} : ${place(q)}`).join(' ; ')}.`)}`, quad(nx, ny, u) + polygone(px(v.S), Object.assign({}, BLEU, { f: 0.12 })) + polygone(px(v.F), Object.assign({}, ROUGE, { f: 0.12 })) + traceAxe(axe, nx, ny, u) + v.S.map((q, i) => pion(q, u, i + 1, C.bleu)).join('') + v.F.map((q, i) => pion(q, u, i + 1, C.rouge)).join(''))}`,
              answer: String(n), hint1: 'Vérifie les sommets un par un. Le point rouge est-il en face du point bleu, à la même distance de l\'axe ?', hint2: t === 'v' ? 'Un sommet et son symétrique sont sur la même ligne horizontale, à autant de carreaux de l\'axe.' : 'L\'axe est en diagonale. Va du point bleu à l\'axe en comptant les carreaux, tourne d\'un quart de tour, puis compte autant de carreaux.',
              solution: t === 'v' ? `Le sommet bleu $${n}$ est à ${cx(d / 2)} de l'axe. Son symétrique est sur la même ligne horizontale, à ${cx(d / 2)} de l'axe, de l'autre côté. Le point rouge $${n}$ n'y est pas.\n\nLes quatre autres sommets sont bien placés : le sommet mal placé est le $${n}$.` : `Du sommet bleu $${n}$, on avance de ${cx(d)} à l'horizontale pour arriver sur l'axe. On tourne, puis on avance encore de ${cx(d)}. On n'arrive pas sur le point rouge $${n}$.\n\nLes quatre autres sommets sont bien placés : le sommet mal placé est le $${n}$.`,
              fautes: [{ a: ['1', '2', '3', '4', '5'].filter((x) => x !== String(n)), m: 'Ce sommet rouge est bien placé : il est en face du sommet bleu, à la même distance de l\'axe. Vérifie les autres de la même façon.' }]
            });
          },
          () => { // angle formé avec le symétrique
            const cas = rnd(1, 3), [al, be] = cherche(() => [rnd(24, 74), rnd(12, 50)], ([x, y]) => x - y >= 14 && ![30, 45, 60].includes(x) && x !== 2 * y), O = [0, 0], R = 128, d = (t, r = R) => [r * Math.cos(t * Math.PI / 180), -r * Math.sin(t * Math.PI / 180)], X = [170, 0];
            const A = d(al), A2 = d(-al), B = d(be), base = L(-24, 0, 176, 0, AXE) + T(192, 5, '(d)', { c: C.orange }) + L(0, 0, ...A, { c: C.bleu }) + L(0, 0, ...A2, { c: C.rouge }) + point(O) + T(-6, 19, 'O', { g: 700 }) + T(d(al, R + 14)[0], d(al, R + 14)[1] + 5, 'A', { g: 700, c: C.bleu }) + T(d(-al, R + 16)[0], d(-al, R + 16)[1] + 5, 'A\'', { g: 700, c: C.rouge });
            const V = [
              [`La demi-droite $[OA)$ fait un angle de $${al}^\\circ$ avec l'axe $(d)$.`, angle(O, X, A, `${al}°`, { r: 34 }), '\\widehat{AOA\'}', 2 * al, `Par pliage, la demi-droite $[OA')$ fait elle aussi un angle de $${al}^\\circ$ avec $(d)$, de l'autre côté.\n\n$${al} + ${al} = ${2 * al}$, donc $\\widehat{AOA'} = ${2 * al}^\\circ$.`, [[al, 'C\'est l\'angle entre $[OA)$ et l\'axe. On demande l\'angle entre $[OA)$ et $[OA\')$.'], [180 - al, 'Tu as soustrait à $180^\\circ$. Regarde la figure : l\'angle demandé est formé de deux angles égaux.'], [90 - al, 'Tu as cherché le complément à un angle droit. Il n\'y a pas d\'angle droit ici : que donne le pliage ?']], `L'axe partage l'angle demandé en deux parties qui se superposent.`],
              [`On sait que $\\widehat{AOA'} = ${2 * al}^\\circ$.`, angle(O, A2, A, `${2 * al}°`, { r: 34 }), null, al, `Par pliage le long de $(d)$, les deux angles que forment $[OA)$ et $[OA')$ avec l'axe se superposent. Ils sont égaux.\n\n$${2 * al} \\div 2 = ${al}$ : l'angle entre $[OA)$ et $(d)$ mesure $${al}^\\circ$.`, [[2 * al, 'C\'est l\'angle entre $[OA)$ et $[OA\')$. L\'axe le partage en deux.'], [4 * al, 'Tu as multiplié par deux. L\'angle demandé est une partie de l\'angle donné.'], [180 - 2 * al, 'Tu as soustrait à $180^\\circ$. Regarde plutôt comment l\'axe partage l\'angle donné.']], 'L\'axe partage l\'angle donné en deux parties qui se superposent.'],
              [`La demi-droite $[OA)$ fait un angle de $${al}^\\circ$ avec l'axe $(d)$, et la demi-droite $[OB)$ un angle de $${be}^\\circ$, du même côté.`, L(0, 0, ...B, { c: C.vert }) + T(d(be, R + 14)[0], d(be, R + 14)[1] + 5, 'B', { g: 700, c: C.vert }), '\\widehat{BOA\'}', al + be, `Par pliage, la demi-droite $[OA')$ fait elle aussi un angle de $${al}^\\circ$ avec $(d)$, de l'autre côté.\n\nOn additionne l'angle entre $[OB)$ et l'axe, et l'angle entre l'axe et $[OA')$ : $${be} + ${al} = ${al + be}$. Donc $\\widehat{BOA'} = ${al + be}^\\circ$.`, [[al - be, 'C\'est l\'angle entre $[OB)$ et $[OA)$. On demande l\'angle avec $[OA\')$, de l\'autre côté de l\'axe.'], [2 * al, 'C\'est l\'angle entre $[OA)$ et $[OA\')$. La demi-droite de départ est $[OB)$.'], [al, 'C\'est l\'angle entre $[OA\')$ et l\'axe. Il reste à aller de l\'axe à $[OB)$.'], [2 * be, 'Ce serait l\'angle entre $[OB)$ et son symétrique. On demande l\'angle avec $[OA\')$.']], 'Pour aller de $[OB)$ à $[OA\')$, on traverse l\'axe. Il y a donc deux angles à additionner.']
            ][cas - 1];
            return exo({
              title: 'Angle entre une demi-droite et un symétrique', skill: 'Utiliser la conservation des angles',
              statement: `Le point $O$ est sur la droite $(d)$. La demi-droite $[OA')$ est le symétrique de $[OA)$ par rapport à $(d)$. ${V[0]}${fig(`Une droite (d) horizontale et un point O sur (d). Une demi-droite bleue [OA) au-dessus, son symétrique rouge [OA') au-dessous.${cas === 3 ? ' Une demi-droite verte [OB) est entre [OA) et l\'axe.' : ''}`, base + V[1])}${V[2] ? `Combien mesure l'angle $${V[2]}$, en degrés ?` : 'Combien mesure l\'angle entre $[OA)$ et $(d)$, en degrés ?'}`,
              answer: String(V[3]), hint1: 'Imagine le pliage le long de $(d)$. Quels angles se superposent ?', hint2: V[6], solution: V[4], fautes: V[5].filter(([x]) => x > 0 && x !== V[3]).map(([x, m]) => ({ a: String(x), m }))
            });
          }
        ],
        4: [
          () => { // feuille pliée, découpée, dépliée
            const p = prenom(), cas = rnd(1, 4), W = { w: 2.2, c: C.encre }, PLI = Object.assign({}, AXE), COUPE = { c: C.rouge, w: 3 }, k = (n) => `${n} cm`;
            const Z = 'On n\'a coupé que sur la feuille pliée. Quand on la déplie, chaque coup de ciseaux apparaît plusieurs fois.';
            let dit, s, txt1, total, coupe, autre, faux;
            if (cas === 1 || cas === 4) {
              const [a, b, c] = cherche(() => [rnd(4, 9), rnd(4, 9), rnd(5, 11)], ([x, y, z]) => x !== y && x + y > z + 1 && Math.abs(x - y) < z - 1 && z !== x && z !== y && z !== x + y), y = (a * a - b * b + c * c) / (2 * c), x = Math.sqrt(a * a - y * y), haut = Math.min(0, y), z = Math.min(118 / (Math.max(c, y) - haut), 120 / x), y0 = 26 - haut * z; // en vraie forme, dans la feuille
              const P = [0, y0], Q = [0, y0 + c * z], S = [x * z, y0 + y * z], t = [S, P, Q];
              s = rect(0, 0, 165, 170, W) + polygone(t, { fond: C.gris, w: 0, f: 0.25 }) + L(0, -8, 0, 178, PLI) + L(...P, ...S, COUPE) + L(...S, ...Q, COUPE) + (cas === 1 ? cote(P, S, k(a), Q) + cote(S, Q, k(b), P) + T(-8, y0 + c * z / 2 + 5, k(c), { a: 'end' }) : cote(P, S, k(a), Q) + cote(S, Q, '?', P) + T(-8, y0 + c * z / 2 + 5, k(c), { a: 'end' })) + T(0, -14, 'pli', { c: C.orange });
              coupe = a + b; autre = b; total = 2 * coupe; dit = `Une feuille pliée, le pli est à gauche. Un triangle a un côté sur le pli.${cas === 1 ? ` Les deux côtés coupés mesurent ${a} cm et ${b} cm, le côté sur le pli ${c} cm.` : ` Un côté coupé mesure ${a} cm, l'autre est inconnu, le côté sur le pli mesure ${c} cm.`}`;
              txt1 = cas === 1 ? `${p.nom} plie une feuille en deux. ${p.il === 'elle' ? 'Elle' : 'Il'} découpe un triangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux.` : `${p.nom} plie une feuille en deux et découpe un triangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux. ${p.il === 'elle' ? 'Elle' : 'Il'} déplie la feuille : le bord du trou mesure $${total}$ cm.`;
              faux = [[2 * (a + b + c), 'Tu as compté le côté posé sur le pli. Il n\'est pas coupé : une fois la feuille dépliée, il est à l\'intérieur du trou.'], [a + b + c, 'C\'est le tour du triangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?'], [a + b, `C'est la longueur coupée sur la feuille pliée. ${Z}`]];
              if (cas === 4) faux = [[a + b, 'C\'est la longueur totale coupée sur la feuille pliée. Retire ce que tu connais déjà.'], [2 * b, 'Tu as bien retiré deux fois le côté connu. Mais le côté cherché apparaît lui aussi deux fois sur le bord du trou.'], [total - a, 'Le côté connu apparaît deux fois sur le bord du trou. Le côté cherché aussi.'], [total - a - c, 'Tu as calculé comme si le trou était le triangle de la feuille pliée. Le côté sur le pli n\'est pas coupé.'], [total - 2 * a - c, 'Tu as retiré le côté posé sur le pli. Il n\'est pas coupé : il ne fait pas partie du bord du trou.']];
            } else if (cas === 2) {
              const [a, b] = cherche(() => [rnd(2, 8), rnd(3, 9)], ([x, y]) => x !== y && y !== 2 * x), z = Math.min(110 / a, 118 / b), y0 = 26, S = [[0, y0], [a * z, y0], [a * z, y0 + b * z], [0, y0 + b * z]];
              s = rect(0, 0, 165, 170, W) + polygone(S, { fond: C.gris, w: 0, f: 0.25 }) + L(0, -8, 0, 178, PLI) + ligne(S, COUPE) + T(a * z / 2, y0 - 7, k(a)) + T(a * z / 2, y0 + b * z + 17, k(a)) + T(a * z + 7, y0 + b * z / 2 + 5, k(b), { a: 'start' }) + T(0, -14, 'pli', { c: C.orange });
              coupe = 2 * a + b; total = 2 * coupe; dit = `Une feuille pliée, le pli est à gauche. Un rectangle a un côté sur le pli. Les trois côtés coupés mesurent ${a} cm, ${b} cm et ${a} cm.`;
              txt1 = `${p.nom} plie une feuille en deux. ${p.il === 'elle' ? 'Elle' : 'Il'} découpe un rectangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux.`;
              faux = [[2 * (2 * a + 2 * b), 'Tu as compté le côté posé sur le pli. Il n\'est pas coupé : une fois la feuille dépliée, il est à l\'intérieur du trou.'], [2 * a + 2 * b, 'C\'est le tour du rectangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?'], [coupe, `C'est la longueur coupée sur la feuille pliée. ${Z}`]];
            } else {
              const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), z = 105 / Math.max(a, b), P = [a * z, 0], Q = [0, b * z];
              s = rect(0, 0, 165, 150, W) + polygone([[0, 0], P, Q], { fond: C.gris, w: 0, f: 0.25 }) + L(-8, 0, 172, 0, PLI) + L(0, -8, 0, 158, PLI) + L(...P, ...Q, COUPE) + cote(P, Q, k(c), [0, 0]) + T(a * z / 2, -8, k(a)) + T(-8, b * z / 2 + 5, k(b), { a: 'end' });
              coupe = c; total = 4 * c; dit = `Une feuille pliée en quatre. Les deux plis sont en haut et à gauche, à angle droit. On coupe le coin formé par les deux plis. Longueur du coup de ciseaux : ${c} cm. Côtés du coin posés sur les plis : ${a} cm et ${b} cm.`;
              txt1 = `${p.nom} plie une feuille en deux, puis encore en deux : les deux plis, en pointillés, sont perpendiculaires. ${p.il === 'elle' ? 'Elle' : 'Il'} coupe le coin formé par les plis. Le trait épais est le coup de ciseaux.`;
              faux = [[4 * (a + b + c), 'Tu as compté les côtés posés sur les plis. Ils ne sont pas coupés : ils sont à l\'intérieur du trou.'], [2 * c, 'La feuille est pliée deux fois. En la dépliant une première fois, on voit deux coupes. Et la deuxième fois ?'], [c, 'C\'est un seul coup de ciseaux. Combien de fois apparaît-il quand on déplie toute la feuille ?'], [a + b + c, 'C\'est le tour du triangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?']];
            }
            const inv = cas === 4, calc = cas === 3 ? `$4 \\times ${coupe} = ${total}$` : `$2 \\times ${coupe} = ${total}$`;
            return exo({
              title: 'Papier plié puis découpé', skill: 'Raisonner avec un pliage',
              statement: `${txt1}${fig(dit, s)}${inv ? 'Combien mesure l\'autre côté coupé, en cm ?' : `${p.il === 'elle' ? 'Elle' : 'Il'} déplie la feuille. Quel est le périmètre du trou, en cm ?`}`,
              answer: String(inv ? autre : total), hint1: 'Imagine la feuille dépliée. Le trou est formé de la partie découpée et de ses symétriques par rapport aux plis.', hint2: 'Ce qui est posé sur un pli n\'est pas coupé : cela ne fait pas partie du bord du trou.',
              solution: inv ? `Le bord du trou est formé des deux coups de ciseaux et de leurs symétriques par rapport au pli. Chaque longueur coupée y apparaît donc deux fois.\n\n$${total} \\div 2 = ${coupe}$ : sur la feuille pliée, les deux côtés coupés mesurent ensemble $${coupe}$ cm. L'autre côté mesure donc $${coupe} - ${coupe - autre} = ${autre}$ cm.` : `${cas === 3 ? `Le bord du trou est formé de la coupe et de ses symétriques : elle apparaît $4$ fois.` : `Sur la feuille pliée, les ciseaux coupent $${coupe}$ cm. La symétrie conserve les longueurs : en dépliant, chaque coupe apparaît deux fois.`} Ce qui est sur un pli ne compte pas.\n\n${calc} : le périmètre du trou est $${total}$ cm.`,
              fautes: faux.filter(([x]) => x > 0 && x !== (inv ? autre : total)).filter(([x], i, t) => t.findIndex((e) => e[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
            });
          },
          () => { // cases à colorier : deux axes
            const but = rnd(5, 11), nx = 8, ny = 6, u = 31, orb = ([i, j]) => [[i, j], [7 - i, j], [i, 5 - j], [7 - i, 5 - j]], id = ([i, j]) => cle([Math.min(i, 7 - i), Math.min(j, 5 - j)]);
            const v = cherche(() => { const z = [].concat(...tire(Array.from({ length: 12 }, (_, k) => [k % 4, Math.floor(k / 4)]), rnd(2, 4)).map((c) => tire(orb(c), rnd(1, 3)))), s = new Set(z.map(cle)), R = [...new Set(z.map(id))], tout = [].concat(...z.map(orb)).filter((c, i, t) => t.findIndex((e) => egal(e, c)) === i); return { z, R, add: tout.filter((c) => !s.has(cle(c))), un: z.map(([i, j]) => [7 - i, j]).filter((c) => !s.has(cle(c))).length, deux: z.map(([i, j]) => [i, 5 - j]).filter((c) => !s.has(cle(c))).length }; },
              (w) => w.add.length === but && w.z.length > w.R.length && w.z.length >= 4 && ![w.un, w.deux, w.un + w.deux, w.z.length, 3 * w.z.length].includes(w.add.length));
            const n = v.z.length, r = v.R.length, ax = (e) => L(4 * e, -8, 4 * e, 6 * e + 8, AXE) + L(-8, 3 * e, 8 * e + 8, 3 * e, AXE);
            const f = [[n, 'C\'est le nombre de cases déjà coloriées. On demande combien il faut en ajouter.'], [4 * r, 'C\'est le nombre total de cases coloriées à la fin. On demande combien il faut en ajouter.'], [3 * n, 'Une case a trois symétriques, mais certaines cases déjà coloriées sont symétriques entre elles : elles sont comptées plusieurs fois.'], [v.un + v.deux, 'Compléter pour un axe, puis pour l\'autre, sur la figure de départ, ne suffit pas : les cases ajoutées ont aussi des symétriques.'], [v.un, 'As-tu utilisé seulement l\'axe vertical ? Les deux droites doivent être des axes.'], [v.deux, 'As-tu utilisé seulement l\'axe horizontal ? Les deux droites doivent être des axes.']];
            return exo({
              title: 'Une mosaïque à deux axes', skill: 'Compléter une figure par deux symétries',
              statement: `On prépare une mosaïque. On peut colorier de nouvelles cases, mais pas en effacer.${fig(`Quadrillage de 8 colonnes et 6 lignes. Deux droites en pointillés passent par le centre, l'une verticale, l'autre horizontale. ${n} cases sont coloriées : ${v.z.map(([i, j]) => `colonne ${i + 1}, ligne ${j + 1}`).join(' ; ')}.`, quad(nx, ny, u) + cases(v.z, nx, ny, u) + ax(u))}Combien de cases faut-il colorier, au minimum, pour que les **deux** droites en pointillés soient des axes de symétrie ?`,
              answer: String(v.add.length), hint1: 'Commence par compléter la figure par rapport à un axe. Puis complète la figure obtenue par rapport à l\'autre.', hint2: 'Une case coloriée doit apparaître dans les quatre parties de la mosaïque, à des places symétriques.',
              solution: `Chaque case doit apparaître dans les quatre parties, à des places symétriques. Les cases à ajouter sont en rouge.${fig(`La mosaïque complétée, avec ${v.add.length} cases ajoutées en rouge.`, quad(nx, ny, 27) + cases(v.z, nx, ny, 27) + cases(v.add, nx, ny, 27, C.rouge) + ax(27))}La figure terminée a $4 \\times ${r} = ${4 * r}$ cases, et $${n}$ étaient déjà coloriées. Il faut en colorier $${4 * r} - ${n} = ${4 * r - n}$.`,
              fautes: f.filter(([x], i) => x !== v.add.length && f.findIndex((e) => e[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
            });
          },
          () => { // horloge dans un miroir
            const h = rnd(1, 10), m = pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]), R = 72, P = (t, r) => [r * Math.sin(t * Math.PI / 180), -r * Math.cos(t * Math.PI / 180)];
            let s = cercle(0, 0, R, { fond: C.gris, f: 0.08 }); for (let i = 0; i < 12; i++) s += L(...P(30 * i, R - (i % 3 ? 7 : 12)), ...P(30 * i, R - 1), { w: i % 3 ? 1.6 : 3 });
            s += L(0, 0, ...P(30 * h + m / 2, 36), { c: C.bleu, w: 5 }) + L(0, 0, ...P(6 * m, 56), { c: C.rouge, w: 3 }) + point([0, 0]);
            const H = 11 - h, M = 60 - m, p = prenom();
            return qcm({
              title: 'Une horloge vue dans un miroir', skill: 'Utiliser la symétrie dans une situation réelle',
              statement: `Une horloge sans chiffres est accrochée au mur. ${p.nom} la voit dans un miroir placé en face. Voici ce que montre le miroir.${fig(`Cadran sans chiffres, avec douze traits. Dans le miroir, en tournant depuis le haut vers la droite, la petite aiguille bleue est entre le trait ${h} et le trait ${h + 1}. La grande aiguille rouge est sur le trait ${m / 5}.`, s)}Quelle heure est-il vraiment ?`,
              bon: heure(H, M), faux: [[heure(h, m), 'C\'est l\'heure lue directement dans le miroir. L\'image est retournée : la droite et la gauche sont échangées.'], [heure(H + 1, M), 'La grande aiguille est bien retournée. Regarde de nouveau la petite : entre quels traits est-elle, une fois retournée ? L\'heure est le premier des deux.'], [heure(H, m), 'Tu as retourné la petite aiguille, mais pas la grande.']],
              hint1: 'Le miroir échange la droite et la gauche. L\'axe de symétrie est la droite verticale qui passe par le centre de l\'horloge.', hint2: 'Dessine le symétrique de chaque aiguille par rapport à l\'axe vertical. Lis ensuite l\'heure.',
              solution: `On trace le symétrique de chaque aiguille par rapport à la droite verticale qui passe par le centre.\n\nLa grande aiguille, sur le trait $${m / 5}$, va sur le trait $${12 - m / 5}$ : elle indique $${M}$ minutes.\n\nLa petite aiguille, entre les traits $${h}$ et $${h + 1}$, va entre les traits $${H}$ et $${H + 1}$ : l'heure est $${H}$.\n\nIl est ${heure(H, M)}.`
            });
          },
          () => { // billard
            const u = 28, nx = 10, v = cherche(() => ({ a: [rnd(0, 10), rnd(1, 5)], b: [rnd(0, 10), rnd(1, 5)] }), ({ a, b }) => a[1] !== b[1] && Math.abs(a[0] - b[0]) >= 3 && ((b[0] - a[0]) * a[1]) % (a[1] + b[1]) === 0), [A, B] = [v.a, v.b], x = A[0] + (B[0] - A[0]) * A[1] / (A[1] + B[1]), y2 = B[0] - (x - A[0]), ny = Math.max(A[1], B[1]);
            const des = (e, plus) => { const q = (P) => [P[0], ny - P[1]]; let s = quad(nx, ny, e) + L(-8, ny * e, nx * e + 8, ny * e, { w: 5, c: C.vert }); for (let i = 0; i <= nx; i++) s += T(i * e, ny * e + 21, i, { t: 12, h: 1 }); return s + (plus || '') + pion(q(A), e, 'A', C.bleu) + pion(q(B), e, 'B', C.rouge); };
            const w = 25, mi = (A[0] + B[0]) / 2, p = prenom();
            return exo({
              title: 'Le bon rebond au billard', skill: 'Utiliser un symétrique pour trouver un trajet',
              statement: `${p.nom} joue au billard. La bille part de $A$, touche la bande du bas une seule fois, puis doit passer en $B$. Après le rebond, elle roule comme si elle venait tout droit du point $A'$, symétrique de $A$ par rapport à la bande.${fig(`Quadrillage. En bas, la bande, avec des repères numérotés de 0 à 10. Point A : au-dessus du repère ${A[0]}, à ${A[1]} ${pl(A[1], 'carreau', 'carreaux')} de la bande. Point B : au-dessus du repère ${B[0]}, à ${B[1]} ${pl(B[1], 'carreau', 'carreaux')} de la bande.`, des(u))}Quel repère de la bande faut-il viser ?\n\n*Refais la figure sur une feuille quadrillée.*`,
              answer: String(x), hint1: 'Construis le point $A\'$, de l\'autre côté de la bande.', hint2: `Le point $A'$ est à ${cx(A[1])} au-dessous de la bande, sous le repère $${A[0]}$. Trace $[A'B]$ à la règle.`,
              solution: `On place $A'$ à ${cx(A[1])} au-dessous de la bande, sous le repère $${A[0]}$. On trace le segment $[A'B]$.${fig(`Le segment qui joint A' et B coupe la bande au repère ${x}. La bille va de A à ce repère, puis à B.`, (() => { const q = (P) => [P[0] * w, (ny - P[1]) * w], z = [A[0], -A[1]]; let s = ''; for (let i = 0; i <= nx; i++) s += L(i * w, ny * w, i * w, (ny + A[1]) * w, { c: C.gris, w: 0.6 }); for (let j = 1; j <= A[1]; j++) s += L(0, (ny + j) * w, nx * w, (ny + j) * w, { c: C.gris, w: 0.6 }); s += L(...q(z), ...q([x, 0]), { c: C.gris, w: 2, d: '5 4' }) + fleche(q(A), q([x, 0]), { c: C.orange, w: 2.4 }) + fleche(q([x, 0]), q(B), { c: C.orange, w: 2.4 }); for (let i = 0; i <= nx; i++) if (![A, B].some((P) => P[0] === i && P[1] === 1)) s += T(i * w, ny * w - 8, i, { t: 12, h: 1 }); return quad(nx, ny, w) + L(-8, ny * w, nx * w + 8, ny * w, { w: 5, c: C.vert }) + s + pion([A[0], ny - A[1]], w, 'A', C.bleu) + pion([B[0], ny - B[1]], w, 'B', C.rouge) + pion([A[0], ny + A[1]], w, 'A\'', C.bleu); })())}Il coupe la bande au repère $${x}$ : c'est celui qu'il faut viser.`,
              fautes: [{ a: Number.isInteger(mi) ? String(mi) : rep(mi), m: 'C\'est le milieu entre les deux repères. Les points $A$ et $B$ ne sont pas à la même distance de la bande : le rebond n\'est pas au milieu.' }, { a: String(A[0]), m: 'Ce repère est juste au-dessous de $A$. En visant là, la bille remonterait tout droit.' }, { a: String(B[0]), m: 'Ce repère est juste au-dessous de $B$. Trace le trajet depuis $A\'$ : passe-t-il par là ?' }, { a: String(y2), m: 'C\'est ce qu\'on obtient quand on échange les distances de $A$ et de $B$ à la bande. Le point $A\'$ est aussi loin de la bande que $A$.' }]
            });
          }
        ]
      };
    }
  });
})();

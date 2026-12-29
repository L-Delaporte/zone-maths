/**
 * 5G2 (5e, Symétrie centrale) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, d'après l'énoncé et la description des figures : scripts/tests/familles/5G2.js.
 * Figures : en bleu la figure de départ, en rouge son image.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenoms, liste, pl, rep, exo, qcm, ordre } = G.atelier;
  const { C, T, L, rect, polygone, ligne, cercle, point, nom, cote, fig, grille, plan } = G.atelierFigures;

  const DEPART = { fond: C.bleu, c: C.bleu }, IMAGE = { fond: C.rouge, c: C.rouge };
  const couple = (x, y) => `(${rep(x)};${rep(y)})`;
  /** Erreurs prévues, sans celles qui redonnent la bonne réponse ni deux messages pour la même valeur */
  const tri = (bonne, l) => {
    const plat = (x) => String(x).replace(/\s/g, ''), vus = new Set([plat(bonne)]);
    return l.map(({ a, m }) => ({ a: [].concat(a).map(String).filter((x) => !vus.has(plat(x)) && vus.add(plat(x))), m })).filter((f) => f.a.length);
  };
  /** Trajet en carreaux, y vers le haut : « 3 carreaux vers la droite et 2 vers le bas » */
  const trajet = (x, y) => {
    const X = Math.abs(x), Y = Math.abs(y), car = (n) => `$${n}$ ${pl(n, 'carreau', 'carreaux')}`;
    return [x && `${car(X)} vers la ${x > 0 ? 'droite' : 'gauche'}`, y && `${x ? `$${Y}$` : car(Y)} vers le ${y > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et ');
  };
  /** Quadrillage de c carreaux sur l, de côté u ; place([x, y]) : le point compté depuis le coin en bas à gauche */
  const papier = (c, l, u) => {
    const s = [], o = { c: C.gris, w: 0.5 };
    for (let x = 0; x <= c; x++) s.push(L(x * u, 0, x * u, l * u, o));
    for (let y = 0; y <= l; y++) s.push(L(0, y * u, c * u, y * u, o));
    return { fond: s.join(''), place: ([x, y]) => [x * u, (l - y) * u], dedans: ([x, y]) => x >= 0 && x <= c && y >= 0 && y <= l };
  };
  const COIN = 'Quadrillage. Positions comptées en carreaux depuis le coin en bas à gauche, vers la droite puis vers le haut.';
  const dit = ([x, y]) => `(${x} ; ${y})`;
  /** Points numérotés sur un quadrillage : le numéro est écrit dans le point, pour ne pas le confondre avec celui du voisin */
  const numeros = (l, place, c) => l.map((P, i) => { const [x, y] = place(P); return cercle(x, y, 10, { fond: C.fond, f: 1, c }) + T(x, y + 4.7, i + 1, { c, t: 13, g: 700 }); }).join('');

  /** Cote horizontale entre les abscisses a et b, à la hauteur y ; texte t, décalé de h */
  const mesure = (a, b, y, t, h) => { const o = { c: C.gris, w: 1.3 }; return L(a, y, b, y, o) + L(a, y - 4, a, y + 4, o) + L(b, y - 4, b, y + 4, o) + T((a + b) / 2, y + h, t, { t: 13 }); };

  // Objets sans symétrie : une tige verticale, une partie attachée en haut, à droite (y vers le bas, milieu de la tige en 0)
  const OBJETS = [
    { un: 'ce drapeau', tige: 'mât', bout: 'toile', P: [[0, -30], [27, -17], [0, -4]] },
    { un: 'cette hache', tige: 'manche', bout: 'lame', P: [[-5, -23], [16, -31], [23, -15], [16, 1], [-5, -7]] },
    { un: 'ce panneau', tige: 'poteau', bout: 'pancarte', P: [[0, -29], [17, -29], [28, -18], [17, -7], [0, -7]] }
  ];
  const objet = (ob, f, [x, y], o) => {
    const g = (P) => { const Q = f(P); return [x + Q[0], y + Q[1]]; };
    return ligne([g([0, 31]), g([0, -31])], { c: o.c, w: 4 }) + polygone(ob.P.map(g), { fond: o.fond, f: 0.35, c: o.c });
  };
  /** Où se trouve la partie attachée, une fois l'objet transformé par f */
  const ou = (ob, f) => {
    const [bx, by] = f([0, -1]), [sx, sy] = f([1, 0]);
    return by ? `en ${by < 0 ? 'haut' : 'bas'}, à ${sx > 0 ? 'droite' : 'gauche'} du ${ob.tige}` : `à ${bx > 0 ? 'droite' : 'gauche'}, au-${sy < 0 ? 'dessus' : 'dessous'} du ${ob.tige}`;
  };

  // Chiffres à sept barres d'une calculatrice : les quatre bouts de chaque barre, puis les barres de chaque chiffre
  const BARRES = { a: [3, 0, 19, 0], b: [22, 3, 22, 19], c: [22, 25, 22, 41], d: [3, 44, 19, 44], e: [0, 25, 0, 41], f: [0, 3, 0, 19], g: [3, 22, 19, 22] };
  const CHIFFRES = { 0: 'abcdef', 2: 'abdeg', 5: 'acdfg', 6: 'acdefg', 8: 'abcdefg', 9: 'abcdfg' };
  const RETOURNE = { 0: 0, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 };
  /** Calculatrice qui affiche les chiffres ch, à l'endroit ou après un demi-tour */
  const calculatrice = (ch, tournee) => {
    const W = 180, H = 122, f = (x, y) => (tournee ? [W - x, H - y] : [x, y]), boite = (x, y, w, h, o) => rect(tournee ? W - x - w : x, tournee ? H - y - h : y, w, h, o), x0 = (W - 34 * ch.length + 12) / 2;
    let s = boite(0, 0, W, H, { fond: C.gris, f: 0.14, w: 2 }) + boite(14, 12, W - 28, 64, { fond: C.vert, f: 0.12, c: C.gris, w: 1.4 });
    for (let i = 0; i < 10; i++) s += boite(18 + 30 * (i % 5), 85 + 15 * Math.floor(i / 5), 24, 10, { fond: C.gris, f: 0.35, c: C.gris, w: 1 });
    ch.forEach((c, i) => { for (const b of CHIFFRES[c]) { const [x, y, z, t] = BARRES[b]; s += L(...f(x0 + 34 * i + x, 22 + y), ...f(x0 + 34 * i + z, 22 + t), { w: 5 }); } });
    return s;
  };

  Object.assign(G, {
    fautes_5G2(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const N = o.nombres(q.statement), v = Number(String(q.answer).replace(',', '.')), d = (x) => o.decimal(x), F = (l) => tri(q.answer, l);
      const moitie = [
        { a: d(2 * v), m: 'C\'est la longueur du segment $[AA\']$ en entier. Où se trouve $O$ sur ce segment ?' },
        { a: d(4 * v), m: 'Tu as multiplié par $2$. Or $[OA\']$ n\'est qu\'une partie du segment $[AA\']$ : il est plus court.' },
        { a: d(v / 2), m: 'C\'est le quart de $[AA\']$. Le point $O$ partage ce segment en deux parties égales, pas en quatre.' }];
      switch (q.title) {
        case 'Distance entre le point et son image': return []; // messages écrits avec la question
        case 'Symétrique et milieu (longueur totale)':
          return F([
            { a: d(v / 2), m: 'C\'est la distance de $A$ au centre. Pour arriver en $A\'$, on continue de l\'autre côté de $O$, sur la même longueur.' },
            { a: d(v / 4), m: 'Tu as divisé par $2$. Or $O$ est entre $A$ et $A\'$ : le segment $[AA\']$ est plus long que $[OA]$.' }
          ]);
        case 'Symétrique et milieu (demi-longueur)':
          return F(moitie);
        case 'Longueur du segment image': case 'Conservation de la longueur d\'un segment (5ème)': case 'Conservation des longueurs':
          return F([
            { a: d(2 * v), m: 'Tu as doublé la longueur. Ne confonds pas avec $AA\'$, qui est le double de $OA$ : ici, on compare un segment et son image, qui sont superposables.' },
            { a: d(v / 2), m: 'Tu as divisé par $2$. « Demi-tour » ne veut pas dire « moitié » : la figure tourne, elle ne rétrécit pas.' }
          ]);
        case 'Conservation du périmètre par symétrie centrale': {
          const [x, y, z] = N;
          return F([
            { a: d(2 * v), m: 'Tu as doublé le périmètre. Après un demi-tour, chaque côté garde sa longueur : le triangle image n\'est pas plus grand.' },
            { a: [x + y, y + z, x + z].map(d), m: 'Il manque un côté : le périmètre d\'un triangle est la somme de ses trois côtés.' }
          ]);
        }
        case 'Figures ayant un centre de symétrie':
          return F([{ a: [0, 1, 2, 3, 4, 5], m: 'Reprends chaque figure : après un demi-tour, se retrouve-t-elle exactement à la même place ? Avoir un axe de symétrie ne suffit pas.' }]);
        case 'Symétrique par rapport à l\'origine': {
          const [x, y] = o.nombres(q.answer);
          return F([
            { a: couple(-x, -y), m: 'Ce sont les coordonnées de $A$, bien lues. Il reste à faire le demi-tour autour de l\'origine.' },
            { a: [couple(-x, y), couple(x, -y)], m: 'Tu n\'as changé qu\'un seul signe : c\'est l\'image par une symétrie axiale. Un demi-tour échange la gauche et la droite, mais aussi le haut et le bas.' }
          ]);
        }
        case 'Symétrique d\'un point par rapport à un centre': case 'Défi : retrouver un point à partir de son image': {
          const l = String(q.solution).match(/\((-?\d+) ; (-?\d+)\)\$ et \$Ω\((-?\d+) ; (-?\d+)\)/); // la figure n'est pas décrite : point et centre relus dans le corrigé
          if (!l) return [];
          const [x, y, a, b] = l.slice(1).map(Number);
          return F([
            { a: couple(x, y), m: 'Ce sont les coordonnées du point déjà placé. Il reste à passer de l\'autre côté de $Ω$, à la même distance.' },
            { a: couple(a, b), m: 'Ce sont les coordonnées du centre : tu n\'as fait que la moitié du trajet. Refais le même déplacement à partir de $Ω$.' },
            { a: couple(-x, -y), m: 'Tu as pris les opposés des coordonnées. Cela marche seulement quand le centre est l\'origine du repère.' },
            { a: [couple(x, 2 * b - y), couple(2 * a - x, y)], m: 'Un seul des deux nombres a changé : c\'est l\'image par une symétrie axiale. Refais les deux déplacements, en largeur et en hauteur.' }
          ]);
        }
        case 'Retrouver le centre de symétrie': {
          const [x2, y2, x, y] = N;
          return F([
            { a: couple(x + x2, y + y2), m: 'Tu as additionné les coordonnées. Il reste à prendre la moitié de chaque somme : le centre est à mi-chemin entre les deux points.' },
            { a: [couple((x2 - x) / 2, (y2 - y) / 2), couple((x - x2) / 2, (y - y2) / 2)], m: 'C\'est la moitié de l\'écart entre les deux points. Pars maintenant de $M$ et avance de cette moitié, en abscisse puis en ordonnée.' },
            { a: couple(2 * x2 - x, 2 * y2 - y), m: 'Tu as construit un nouveau symétrique. Ici, on connaît déjà un point et son image : on cherche leur milieu.' }
          ]);
        }
        case 'Angle dans un triangle image': {
          const [a, b] = N;
          return F([
            { a: [a, b], m: 'C\'est un des deux angles donnés. Relis le nom de l\'angle demandé : quel est son sommet ?' },
            { a: d(a + b), m: 'C\'est la somme des deux angles connus. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
            { a: d(360 - a - b), m: 'Tu es parti de $360^\\circ$, la somme des angles d\'un quadrilatère. Dans un triangle, la somme des angles est $180^\\circ$.' }
          ]);
        }
        case 'Conservation des angles (5ème)':
          return F([
            { a: [d(180 - v), d(180 + v)], m: 'Les $180^\\circ$ du demi-tour disent de combien la figure tourne. Ils ne changent pas l\'ouverture de l\'angle.' },
            { a: [d(2 * v), d(v / 2)], m: 'Un demi-tour ne double pas les angles et ne les partage pas. Pense au calque qui tourne : l\'ouverture change-t-elle ?' }
          ]);
        case 'Corriger l\'erreur : symétrie centrale': {
          const [OA, AB] = N; // AA' est peut-être donné à la place de OA
          return F(/sait que \$AA'/.test(q.statement) ? [...moitie, { a: [d(AB), d(AB / 2)], m: 'La longueur $AB$ ne sert pas ici : on cherche la distance entre le centre et l\'image de $A$.' }] : [
            { a: d(OA), m: 'C\'est le résultat de la ligne fausse. Le point $O$ est entre $A$ et $A\'$ : le segment entier est plus long que $[OA]$.' },
            { a: d(AB), m: 'C\'est la longueur $AB$, que la symétrie conserve. On demande la distance de $A$ à son image.' },
            { a: d(2 * AB), m: 'Tu as doublé $AB$. La longueur $AA\'$ se trouve avec $OA$, pas avec $AB$.' },
            { a: d(OA + AB), m: 'Tu as additionné $OA$ et $AB$. Le segment $[AA\']$ est formé de deux morceaux : $[AO]$ et $[OA\']$.' }
          ]);
        }
        case 'Trouver l\'erreur : symétrie centrale':
          return ['1', '2', '3'].filter((i) => i !== String(q.answer)).map((i) => ({ a: i, m: // l'ordre des lignes change : on relit la ligne choisie
            String(q.statement).split(`Ligne ${i}**`)[1].split('\n')[0].includes('conserve') ? 'Cette ligne est juste : un demi-tour ne change pas les longueurs, donc $A\'B\' = AB$.'
              : i > String(q.answer) ? 'Cette longueur est fausse, mais elle reprend une erreur faite plus haut. On cherche la **première** ligne fausse.'
                : 'Cette ligne est juste : $O$ est le milieu de $[AA\']$, il est donc à la même distance des deux points.' }));
        case 'Défi : parallélogramme et centre de symétrie': {
          const [AC, BD, AB] = N;
          return F([
            { a: d(AC + BD + AB), m: 'Tu as pris les diagonales entières. Or le triangle s\'arrête en $O$, qui est le milieu de chaque diagonale.' },
            { a: d((AC + BD) / 2), m: 'Il manque un côté : le triangle a deux côtés sur les diagonales, et un troisième qui est un côté du parallélogramme.' },
            { a: d((AC + BD + AB) / 2), m: 'Tu as tout divisé par $2$. Seules les diagonales sont coupées en deux par le point $O$.' }
          ]);
        }
        case 'Défi : deux symétries successives': {
          const [a, c, p] = N;
          return F([
            { a: d(2 * c - a), m: 'C\'est l\'abscisse de $A_1$. Il reste une symétrie à faire, par rapport à $P$.' },
            { a: d(2 * p - a), m: 'Tu as fait seulement la symétrie par rapport à $P$. Il faut d\'abord placer $A_1$, le symétrique de $A$ par rapport à $O$.' },
            { a: d(2 * c - 2 * p + a), m: 'Tu as fait les deux symétries dans l\'autre ordre. On commence par le centre $O$, puis on passe au centre $P$.' }
          ]);
        }
        case 'Défi : Conservation de l\'aire (5ème)': { // deux triangles qui se recouvrent, ou (ancien énoncé) l'aire d'un symétrique
          const c = Number((String(q.statement).match(/violette a une aire de \$(\d+)/) || [])[1]), S = (v + c) / 2, t = 2 * v - c;
          if (!c) return F([{ a: [d(2 * v), d(v / 2), d(4 * v)], m: 'Tu as changé l\'aire. Or la figure image est superposable à la figure de départ : elle recouvre autant de surface.' }]);
          return F(/aire du triangle bleu/.test(q.statement) ? [
            { a: d(t / 2), m: 'Tu as partagé la surface en deux. Or la partie violette compte en entier dans chacun des deux triangles.' },
            { a: d(v - c), m: 'C\'est le triangle bleu sans la partie violette. Or elle en fait partie : on demande le triangle entier.' },
            { a: d(t - c), m: 'Tu as retiré la partie violette : il reste deux morceaux, un bleu et un rouge. On demande un seul triangle, en entier.' },
            { a: d(2 * v), m: 'C\'est la somme des aires des deux triangles. Compare maintenant leurs aires : quelle est celle d\'un seul ?' },
            { a: d(t), m: 'C\'est l\'aire de toute la surface coloriée. Le triangle bleu n\'en couvre qu\'une partie.' }
          ] : [
            { a: d(2 * S), m: 'Tu as additionné les aires des deux triangles. Or la partie violette est dans les deux : tu l\'as comptée deux fois.' },
            { a: d(v - c), m: 'Il manque la partie violette. Elle est coloriée, elle aussi : il faut la compter une fois, et une seule.' },
            { a: d(S), m: 'C\'est l\'aire d\'un seul triangle. L\'autre dépasse : il couvre aussi une partie de la surface.' },
            { a: d(S + c), m: 'Tu as ajouté la partie violette au triangle bleu. Or elle est déjà dedans : c\'est le reste du triangle rouge qui manque.' },
            { a: d(S - c), m: 'C\'est le triangle bleu sans la partie violette. On demande toute la surface coloriée : bleue, violette et rouge.' },
            { a: d(2 * S + c), m: 'Tu as tout additionné. Or la partie violette est déjà comptée dans chacun des deux triangles.' }
          ]);
        }
        case 'Aire d\'une frise de triangles': {
          const [n, x] = N;
          return F([
            { a: d(x), m: 'C\'est l\'aire d\'un seul triangle. La frise en contient plusieurs, tous superposables.' },
            { a: d(n + x), m: `Tu as additionné. Il y a $${n}$ aires égales à réunir : quelle opération remplace une longue addition ?` },
            { a: d(n * x / 2), m: 'Tu as divisé par $2$. L\'aire donnée est déjà celle d\'un triangle entier.' }
          ]);
        }
        case 'Centre de symétrie : lettres':
          return /ne possède pas/.test(q.statement)
            ? [{ a: /^[HINOSXZ]$/, m: 'Tourne cette lettre d\'un demi-tour autour de son milieu : elle garde le même aspect. Elle a donc un centre de symétrie.' }]
            : [{ a: /^[AMTUVWY]$/, m: 'Cette lettre a un axe de symétrie vertical : on peut la plier en deux. Mais après un demi-tour, elle a la tête en bas.' },
              { a: /^[BCDEK]$/, m: 'Cette lettre a un axe de symétrie horizontal : on peut la plier en deux. Mais après un demi-tour, elle est tournée de l\'autre côté.' },
              { a: /^[FGJLPQR]$/, m: 'Tourne cette lettre d\'un demi-tour autour de son milieu : elle n\'a plus du tout le même aspect.' }];
        case 'Définition de la symétrie centrale (5ème)':
          if (/symétrique/.test(q.answer)) return F(q.options.map((x) => ({ a: x, m: 'Dans cette phrase, le centre de la symétrie est le dernier point cité. Est-il au milieu des deux autres ?' })));
          return [{ a: /médiatrice/, m: 'Un point de la médiatrice est bien à la même distance des deux points, mais il n\'est pas forcément aligné avec eux.' },
            { a: /extrémité/, m: 'Un point et son image sont à la même distance du centre. À une extrémité du segment, l\'une des deux distances serait nulle.' },
            { a: /plus proche/, m: 'Un point et son image sont à la même distance du centre : il ne peut pas être plus proche de l\'un que de l\'autre.' }];
        case 'Angle du demi-tour en symétrie centrale': { // une symétrie, ce qu'il reste à tourner, ou deux symétries de suite
          const x = Number((String(q.statement).match(/déjà[^$]*\$(\d+)/) || [])[1]);
          return F(x ? [
            { a: `${360 - x}°`, m: 'Avec cet angle, le calque ferait un tour complet et reviendrait à sa place. Une symétrie centrale est un demi-tour.' },
            { a: `${x}°`, m: 'C\'est l\'angle déjà fait. Compare-le à l\'angle d\'un demi-tour : que manque-t-il ?' },
            { a: '180°', m: 'C\'est l\'angle d\'un demi-tour entier. Or le calque en a déjà fait une partie.' }
          ] : /en tout/.test(q.statement) ? [
            { a: '180°', m: 'C\'est l\'angle d\'une seule symétrie. Ici, on en fait deux, l\'une après l\'autre.' },
            { a: '90°', m: '$90^\\circ$, c\'est un quart de tour. Une seule symétrie fait déjà tourner la figure de plus que cela.' },
            { a: '270°', m: '$270^\\circ$, ce sont trois quarts de tour. Compte plutôt les demi-tours : il y en a un par symétrie.' }
          ] : [
            { a: '90°', m: '$90^\\circ$, c\'est un quart de tour. Il en faut encore un pour arriver juste en face.' },
            { a: '360°', m: '$360^\\circ$, c\'est un tour complet : la figure revient à sa place de départ.' },
            { a: '45°', m: '$45^\\circ$, c\'est la moitié d\'un quart de tour : on est encore loin d\'arriver en face.' },
            { a: '270°', m: '$270^\\circ$, ce sont trois quarts de tour : la figure a dépassé la position d\'en face.' }
          ]);
        }
        case 'Position relative d\'une droite et de son image':
          return [{ a: /Perpendiculaires/, m: 'Pour obtenir une droite perpendiculaire, il faudrait un quart de tour. Après un demi-tour, la droite garde sa direction.' },
            { a: /Sécantes/, m: 'Une droite et son image ont la même direction : elles ne peuvent pas se croiser en un seul point.' },
            { a: /Confondues/, m: 'Ce serait vrai si la droite passait par le centre. Relis bien l\'énoncé.' },
            { a: /distinctes/, m: 'Le centre est sur la droite, et il ne bouge pas : l\'image passe donc aussi par ce point.' }];
        default: return [];
      }
    },

    familles_5G2() {
      return {
        1: [
          () => { // quel dessin montre le demi-tour ?
            const ob = pick(OBJETS), m = pick([1, -1]), k = pick([0, 0, 2, 1]), s = pick([1, -1]);
            const f = (P) => { let Q = [m * P[0], P[1]]; for (let i = 0; i < k; i++) Q = [-Q[1], Q[0]]; return Q; }, apres = (g) => (P) => g(f(P));
            const demi = apres(([x, y]) => [-x, -y]), D = melange([
              { f: demi },
              { f: apres(([x, y]) => [-x, y]), miroir: 1, m: 'C\'est une image dans un miroir : la gauche et la droite sont échangées, mais pas le haut et le bas. Un demi-tour échange les deux.' },
              { f: apres(([x, y]) => [x, -y]), miroir: 1, m: 'C\'est une image dans un miroir : le haut et le bas sont échangés, mais pas la gauche et la droite. Un demi-tour échange les deux.' },
              { f: apres(([x, y]) => [-s * y, s * x]), m: `Ce dessin n'a fait qu'un quart de tour : le ${ob.tige} a changé de direction. Continue de tourner, encore d'un quart de tour.` }
            ]);
            const n = D.findIndex((x) => !x.m) + 1, quart = D.findIndex((x) => x.m && !x.miroir) + 1, [u, v] = D.map((x, i) => (x.miroir ? i + 1 : 0)).filter(Boolean), X = (i) => 39 + 83 * i, cadre = { c: C.gris, w: 1 };
            const vu = fig(`Modèle : ${ob.bout} ${ou(ob, f)}. ${D.map((x, i) => `Dessin ${i + 1} : ${ob.bout} ${ou(ob, x.f)}.`).join(' ')}`,
              T(116, 44, 'modèle', { a: 'end' }) + rect(124.5, 0, 78, 78, cadre) + objet(ob, f, [163.5, 39], DEPART)
              + D.map((x, i) => T(X(i), 101, i + 1, { g: 700 }) + rect(X(i) - 39, 108, 78, 78, cadre) + objet(ob, x.f, [X(i), 147], IMAGE)).join(''));
            return exo({
              title: 'Reconnaître un demi-tour', skill: 'Reconnaître l\'image d\'une figure par un demi-tour',
              statement: `On fait tourner ${ob.un} d'un demi-tour. Quel dessin obtient-on ?${vu}*Écrire le numéro du dessin.*`, answer: String(n),
              hint1: 'Imagine que tu tournes la feuille d\'un demi-tour. Où passe le haut ? Où passe la gauche ?', hint2: `Dans le modèle, la ${ob.bout} est ${ou(ob, f)}. Un demi-tour change **les deux** indications.`,
              solution: `Un demi-tour échange le haut et le bas, et aussi la gauche et la droite.\n\nDans le modèle, la ${ob.bout} est ${ou(ob, f)}. Après le demi-tour, elle est ${ou(ob, demi)} : c'est le dessin $${n}$.\n\nLes dessins $${u}$ et $${v}$ sont des images dans un miroir. Le dessin $${quart}$ n'a fait qu'un quart de tour.`,
              fautes: D.map((x, i) => ({ a: String(i + 1), m: x.m })).filter((x) => x.m)
            });
          },
          () => { // symétrique d'un point, sur un quadrillage
            const u = 27, { fond, place, dedans } = papier(11, 9, u), O = [rnd(5, 6), rnd(4, 5)], [a, b] = cherche(() => [rnd(-4, 4, [0]), rnd(-4, 4, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y));
            const de = (x, y) => [O[0] + x, O[1] + y], A = de(a, b), pli = 'Ce point et $A$ sont comme dans un miroir. Pour un demi-tour, le trajet continue dans le même sens, en largeur **et** en hauteur.';
            const l = melange([[de(-a, -b)], [de(a, -b), pli], [de(-a, b), pli], [de(-b, -a), 'Tu as échangé les deux déplacements. Refais le trajet de $A$ à $O$ dans le même ordre : en largeur, puis en hauteur.'],
              [de(-a - Math.sign(a), -b), 'Compte de nouveau les carreaux en largeur : il doit y en avoir autant de chaque côté de $O$.']]).filter(([P]) => dedans(P));
            const n = l.findIndex((x) => !x[1]) + 1, [xA, yA] = place(A), [xO, yO] = place(O);
            return exo({
              title: 'Symétrique d\'un point sur un quadrillage', skill: 'Construire le symétrique d\'un point',
              statement: `Quel point numéroté est le symétrique de $A$ par rapport à $O$ ?${fig(`${COIN} Point A ${dit(A)}, point O ${dit(O)}, ${l.map(([P], i) => `point ${i + 1} ${dit(P)}`).join(', ')}.`,
                fond + numeros(l.map((x) => x[0]), place, C.rouge) + point([xA, yA], C.bleu) + T(xA - 10, yA - 7, 'A', { c: C.bleu, g: 700, h: 1 }) + point([xO, yO]) + T(xO - 10, yO - 7, 'O', { g: 700, h: 1 }))}*Écrire son numéro.*`, answer: String(n),
              hint1: 'Compte les carreaux pour aller de $A$ à $O$ : d\'abord en largeur, puis en hauteur.', hint2: `De $A$ à $O$, on avance de ${trajet(-a, -b)}. Refais le même trajet à partir de $O$.`,
              solution: `De $A$ à $O$, on avance de ${trajet(-a, -b)}.\n\nOn refait le même trajet à partir de $O$ : on arrive au point $${n}$. Le point $O$ est bien le milieu du segment qui joint $A$ à ce point.`,
              fautes: l.map((x, i) => ({ a: String(i + 1), m: x[1] })).filter((x) => x.m)
            });
          },
          () => { // la place d'en face, autour d'un cercle
            const n = pick([8, 10, 12, 14, 16, 18]), h = n / 2, k = rnd(2, n - 1, [h]), v = k > h ? k - h : k + h, [p] = prenoms(1), R = 88;
            const [debut, un, la] = pick([
              [`Autour d'une table ronde, $${n}$ places régulièrement espacées sont numérotées dans l'ordre. ${p.nom} est à la place $${k}$.`, 'de la place', 'la place'],
              [`Un manège a $${n}$ chevaux régulièrement espacés, numérotés dans l'ordre. ${p.nom} est sur le cheval $${k}$.`, 'du cheval', 'le cheval'],
              [`$${n}$ enfants font une ronde, régulièrement espacés. On les numérote dans l'ordre. ${p.nom} a le numéro $${k}$.`, 'de l\'enfant', 'l\'enfant']]);
            let s = cercle(0, 0, 58, { fond: C.orange, f: 0.12, c: C.gris, w: 1.4 }) + point([0, 0]);
            for (let i = 1; i <= n; i++) { const t = 2 * Math.PI * (i - 1) / n - Math.PI / 2, x = R * Math.cos(t), y = R * Math.sin(t); s += cercle(x, y, 12, { fond: C.bleu, f: 0.18, c: C.bleu, w: 1.5 }) + (i < 4 ? T(x, y + 5, i, { t: 13 }) : ''); }
            return exo({
              title: 'Juste en face', skill: 'Reconnaître un demi-tour dans une situation',
              statement: `${debut} Quel est le numéro ${un} **juste en face** ?${fig(`${n} places régulièrement espacées autour d'un cercle. Les numéros 1, 2 et 3 sont écrits, dans le sens des aiguilles d'une montre.`, s)}`, answer: String(v),
              hint1: 'Pour arriver juste en face, on fait un demi-tour. Combien de numéros faut-il avancer ?', hint2: `Un tour complet, c'est $${n}$ numéros. Un demi-tour, c'est $${n} \\div 2 = ${h}$ numéros.`,
              solution: `Juste en face, c'est à un demi-tour. Un tour complet compte $${n}$ numéros, un demi-tour en compte $${n} \\div 2 = ${h}$.\n\n${k > h ? `On recule de $${h}$ numéros : $${k} - ${h} = ${v}$` : `On avance de $${h}$ numéros : $${k} + ${h} = ${v}$`}. Juste en face, c'est ${la} $${v}$.`,
              fautes: tri(v, [
                { a: k, m: 'C\'est le numéro de départ. On cherche celui qui est de l\'autre côté du cercle, à un demi-tour.' },
                { a: [v + 1, v - 1].filter((x) => x > 0 && x <= n), m: 'Tu y es presque. Compte les pas d\'un numéro au suivant, et non les numéros : le numéro de départ ne compte pas.' },
                { a: h, m: `C'est le nombre de numéros d'un demi-tour. Il faut maintenant avancer d'autant à partir du numéro $${k}$.` },
                { a: k + h, m: `Il n'y a que $${n}$ numéros : après le dernier, on recommence à $1$. Tu peux aussi reculer d'un demi-tour.` },
                { a: [n + 2 - k, (3 * h - k + 1) % n + 1], m: 'Ces deux numéros sont placés comme dans un miroir. Juste en face, le trait qui les joint passe par le centre du cercle.' },
                { a: n - k, m: 'Tu as soustrait le numéro du nombre total. Pour aller juste en face, on avance ou on recule d\'un demi-tour à partir de ce numéro.' },
                { a: [...Array(n)].map((_, i) => i + 1), m: `Ce numéro n'est pas juste en face. Pars du numéro $${k}$ et compte un pas par numéro, jusqu'à la moitié du tour.` }])
            });
          }
        ],
        2: [
          () => { // image d'une figure dans un polygone régulier
            const n = pick([6, 8]), h = n / 2, N = pick(n === 6 ? ['ABCDEF', 'MNPQRS', 'EFGHIJ'] : ['ABCDEFGH', 'KLMNPQRS']), i = rnd(0, n - 1), j = i + rnd(1, 2), S = (k) => N[k % n];
            const [le, du, ecrit] = pick([['le triangle', 'du triangle', (x, y) => `$O${S(x)}${S(y)}$`], ['le segment', 'du segment', (x, y) => `$[${S(x)}${S(y)}]$`], ['la droite', 'de la droite', (x, y) => `$(${S(x)}${S(y)})$`]]);
            const P = [...N].map((_, k) => { const t = 2 * Math.PI * (k - 0.5) / n - Math.PI / 2; return [96 * Math.cos(t), 96 * Math.sin(t)]; }), tri3 = /triangle/.test(le), trop = 'Cette figure a tourné autour de $O$, mais pas d\'un demi-tour. Chaque point doit arriver juste en face de lui.';
            const A = P[i], B = P[j % n], bout = (X, Y) => [X[0] + (X[0] - Y[0]) * 0.18, X[1] + (X[1] - Y[1]) * 0.18];
            const s = polygone(P, { c: C.encre, w: 1.6 }) + P.slice(0, h).map((X, k) => L(...X, ...P[k + h], { c: C.gris, w: 1.2, d: '4 4' })).join('')
              + (tri3 ? polygone([[0, 0], A, B], DEPART) : /droite/.test(le) ? L(...bout(A, B), ...bout(B, A), { c: C.bleu, w: 3 }) : L(...A, ...B, { c: C.bleu, w: 3.4 })) + point([0, 0]) + T(0, 23, 'O', { g: 700, h: 1 }) + P.map((X, k) => nom(X, N[k], [0, 0])).join('');
            return qcm({
              title: 'Images dans un polygone régulier', skill: 'Trouver l\'image d\'une figure dans une configuration',
              statement: `$${N}$ est un ${n === 6 ? 'hexagone' : 'octogone'} régulier de centre $O$.${fig(`Polygone régulier ${N}, sommets dans cet ordre, avec son centre O et ses grandes diagonales en pointillés. En bleu : ${le} ${ecrit(i, j).replace(/\$/g, '')}.`, s)}Quelle est l'image ${du} ${ecrit(i, j)} par la symétrie de centre $O$ ?`,
              bon: `${le} ${ecrit(i + h, j + h)}`,
              faux: melange([[`${le} ${ecrit(i + 1, j + 1)}`, trop], [`${le} ${ecrit(i + h - 1, j + h - 1)}`, trop], [`${le} ${ecrit(i + h, j)}`, `Le point $${S(j)}$ n'a pas bougé. Un demi-tour déplace tous les points, sauf le centre $O$.`]]
                .concat(tri3 ? [[`le triangle $${S(i + h)}${S(j + h)}${S(j + h + 1)}$`, 'Le centre $O$ ne bouge pas : il est encore un sommet du triangle image.']] : [])),
              hint1: 'Cherche l\'image de chaque point, l\'un après l\'autre : elle est juste en face, de l\'autre côté de $O$.', hint2: `Le point $${S(i)}$ a pour image le point $${S(i + h)}$.`,
              solution: `Le point $O$ est le milieu de $[${S(i)}${S(i + h)}]$ et de $[${S(j)}${S(j + h)}]$ : l'image de $${S(i)}$ est $${S(i + h)}$, et l'image de $${S(j)}$ est $${S(j + h)}$.${tri3 ? ' Le centre $O$ est sa propre image.' : ''}\n\nL'image est donc ${le} ${ecrit(i + h, j + h)}.${/droite/.test(le) ? ' Les deux droites sont bien parallèles.' : ''}`
            });
          },
          () => { // autour de quel point a-t-on tourné ?
            const { fond, place, dedans } = papier(11, 9, 27), presque = 'Ce point n\'est pas à mi-chemin. Compte les carreaux entre les deux angles droits, en largeur puis en hauteur, et prends la moitié.';
            const [S, I, O, l] = cherche(() => {
              const [a, b] = pick([[2, 3], [3, 2], [1, 3], [3, 1], [2, 4], [4, 2], [3, 4], [4, 3]]).map((x) => x * pick([1, -1])), A = [rnd(0, 11), rnd(0, 9)], c = [rnd(3, 8), rnd(2, 7)], de = (x, y) => [c[0] + x, c[1] + y];
              const X = [A, [A[0] + a, A[1]], [A[0], A[1] + b]], Y = X.map((Q) => [2 * c[0] - Q[0], 2 * c[1] - Q[1]]), melee = 'Ce point est au milieu de deux sommets qui ne se correspondent pas. Associe d\'abord les deux angles droits.';
              const mal = [a % 2 ? 0 : [a / 2, 0], b % 2 ? 0 : [0, b / 2]].filter(Boolean).map((e) => { const t = pick([1, -1]); return [de(t * e[0], t * e[1]), melee]; });
              const autres = tire([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]], 4).map(([x, y]) => [de(x, y), presque]).filter(([Q]) => !mal.some(([M]) => dit(M) === dit(Q)));
              return [X, Y, c, melange([[c], ...mal.concat(autres).slice(0, 4)])];
            }, ([X, Y, c, m]) => X.concat(Y).every(dedans) && m.length === 5 && [0, 1].some((k) => X.every((Q) => Q[k] < c[k]) || X.every((Q) => Q[k] > c[k])) && Math.abs(X[0][0] - c[0]) + Math.abs(X[0][1] - c[1]) > 3 && !m.some(([Q]) => X.concat(Y).some((Z) => dit(Z) === dit(Q))));
            const n = l.findIndex((x) => !x[1]) + 1, [dx, dy] = [2 * (O[0] - S[0][0]), 2 * (O[1] - S[0][1])];
            return exo({
              title: 'Centre d\'un demi-tour sur un quadrillage', skill: 'Retrouver le centre d\'une symétrie centrale',
              statement: `Un demi-tour amène le triangle bleu sur le triangle rouge. Autour de quel point numéroté a-t-on tourné ?${fig(`${COIN} Triangle bleu de sommets ${S.map(dit).join(', ')}. Triangle rouge de sommets ${I.map(dit).join(', ')}. ${l.map(([Q], i) => `Point ${i + 1} ${dit(Q)}`).join(', ')}.`,
                fond + polygone(S.map(place), DEPART) + polygone(I.map(place), IMAGE) + numeros(l.map((x) => x[0]), place, C.encre))}*Écrire son numéro.*`, answer: String(n),
              hint1: 'Choisis un sommet du triangle bleu. Quel sommet du triangle rouge est son image ?', hint2: 'Les deux angles droits se correspondent. Le centre est au milieu du segment qui joint leurs sommets.',
              solution: `Les sommets des deux angles droits se correspondent. Du bleu au rouge, on avance de ${trajet(dx, dy)}.\n\nLe centre est à mi-chemin. À partir du sommet bleu, on avance de ${trajet(dx / 2, dy / 2)} : on arrive au point $${n}$.`,
              fautes: l.map((x, i) => ({ a: String(i + 1), m: x[1] })).filter((x) => x.m)
            });
          },
          () => { // un nombre lu sur une calculatrice à l'envers
            const envers = (l) => l.slice().reverse(), ch = cherche(() => Array.from({ length: rnd(3, 4) }, () => pick([0, 2, 5, 6, 8, 9])), (l) => l[0] && l[l.length - 1] && l.some((c) => c === 6 || c === 9) && new Set(l).size > 2 && envers(l).map((c) => RETOURNE[c]).join('') !== l.join(''));
            const v = envers(ch).map((c) => RETOURNE[c]), S = (l) => l.join('');
            return exo({
              title: 'La calculatrice à l\'envers', skill: 'Prévoir l\'effet d\'un demi-tour',
              statement: `On fait tourner cette calculatrice d'un demi-tour.${fig(`Calculatrice, les touches en bas. L'écran affiche les chiffres ${ch.join(' ')}, dessinés avec des barres.`, calculatrice(ch))}Quel nombre lit-on alors sur l'écran ?`, answer: S(v),
              hint1: 'Après un demi-tour, où se trouve le chiffre qui était à droite ? Et que devient un $6$ ?', hint2: 'Les chiffres $0$, $2$, $5$ et $8$ ont un centre de symétrie : ils gardent le même aspect. Le $6$ et le $9$ s\'échangent.',
              solution: `Un demi-tour échange la gauche et la droite : les chiffres se lisent dans l'ordre inverse. Il échange aussi le haut et le bas : un $6$ devient un $9$, et un $9$ devient un $6$.${fig(`La même calculatrice après le demi-tour, les touches en haut. L'écran affiche les chiffres ${v.join(' ')}.`, calculatrice(ch, 1))}On lit $${S(v)}$.`,
              fautes: tri(S(v), [
                { a: S(envers(ch)), m: 'L\'ordre des chiffres est bon. Mais un demi-tour échange aussi le haut et le bas : que devient un $6$ ? Et un $9$ ?' },
                { a: S(ch.map((c) => RETOURNE[c])), m: 'Tu as bien retourné chaque chiffre, mais leur ordre change aussi : le chiffre de droite passe à gauche.' },
                { a: S(ch), m: 'C\'est le nombre de départ. Tourne vraiment la feuille d\'un demi-tour et lis de nouveau, de gauche à droite.' }])
            });
          }
        ],
        3: [
          () => { // mosaïque à compléter
            const l = rnd(4, 5), c = rnd(5, 7), K = l * c, col = (k) => k % c, lig = (k) => (k - col(k)) / c, face = (k) => K - 1 - k, manque = (X, f) => X.filter((k) => !X.includes(f(k))), plis = [(x) => x - 2 * col(x) + c - 1, (x) => (l - 1 - lig(x)) * c + col(x)]; // plier donnerait un autre nombre
            const S = cherche(() => tire([...Array(K).keys()], rnd(7, 9)), (X) => { const m = manque(X, face).length; return m > 2 && m < X.length - 1 && plis.every((f) => manque(X, f).length !== m); }).sort((x, y) => x - y), M = manque(S, face), m = M.length, k = M[0], case_ = (x) => `ligne $${lig(x) + 1}$, colonne $${col(x) + 1}$`;
            const dessin = (couleur, description) => grille(l, c, (i, j) => couleur(i * c + j), { u: 36, dit: description, plus: (u) => point([c * u / 2, l * u / 2]) + T(c * u / 2 + 11, l * u / 2 - 6, 'O', { g: 700, h: 1 }) });
            const bleus = [...Array(l).keys()].map((i) => [i, S.filter((x) => lig(x) === i).map((x) => col(x) + 1)]).filter(([, x]) => x.length).map(([i, x]) => `ligne ${i + 1}, ${pl(x.length, 'colonne')} ${liste(x)}`).join(' ; ');
            return exo({
              title: 'Mosaïque à compléter', skill: 'Compléter une figure pour qu\'elle ait un centre de symétrie',
              statement: `Cette mosaïque doit avoir le point $O$ pour centre de symétrie.${dessin((x) => (S.includes(x) ? C.bleu : null), `Mosaïque de ${l} lignes et ${c} colonnes, de centre O. Carreaux bleus : ${bleus}. Les autres sont vides.`)}Combien de carreaux faut-il encore colorier en bleu, au minimum ?`, answer: String(m),
              hint1: 'Prends les carreaux bleus un par un. Le carreau symétrique par rapport à $O$ est-il déjà bleu ?', hint2: `Le carreau de la ${case_(k)}, a pour symétrique celui de la ${case_(face(k))} : il faut le colorier.`,
              solution: `On cherche le symétrique de chaque carreau bleu. S'il est vide, on le colorie (en rouge ici).${dessin((x) => (S.includes(x) ? C.bleu : S.includes(face(x)) ? C.rouge : null), `La même mosaïque, complétée. ${m} carreaux rouges sont les symétriques des carreaux bleus qui étaient seuls.`)}Il faut colorier $${m}$ carreaux. Les autres carreaux bleus sont déjà symétriques deux par deux${K % 2 && S.includes((K - 1) / 2) ? ', et celui du centre est son propre symétrique' : ''}.`,
              fautes: tri(m, [
                { a: S.length, m: 'Tu as ajouté un carreau pour chaque carreau bleu. Regarde mieux : certains ont déjà leur symétrique, ils n\'ont besoin de rien.' },
                { a: S.length + m, m: 'C\'est le nombre de carreaux bleus à la fin. On demande seulement ceux qu\'il faut ajouter.' },
                { a: plis.map((f) => manque(S, f).length), m: 'C\'est ce qu\'il faudrait pour un pliage. Ici, on fait un demi-tour : la gauche passe à droite **et** le haut passe en bas.' }])
            });
          },
          () => { // justification à remettre dans l'ordre
            const titre = 'Justification à remettre dans l\'ordre', competence = 'Rédiger une justification avec une symétrie centrale', a = rnd(35, 80), b = rnd(35, 80, [a]), x = 180 - a - b, g = (s) => `\\widehat{${s}}`;
            if (rnd(0, 2)) {
              const [D, E, F] = pick(['ABC', 'DEF', 'KLM', 'RST']);
              return ordre({
                titre, competence, redaction: true, sujet: `Le triangle $${D}'${E}'${F}'$ est le symétrique du triangle $${D}${E}${F}$ par rapport à un point $O$. On sait que $${g(D)} = ${a}^\\circ$ et $${g(E)} = ${b}^\\circ$. On veut démontrer que $${g(`${F}'`)} = ${x}^\\circ$.`,
                etapes: [`Dans le triangle $${D}${E}${F}$, la somme des trois angles est $180^\\circ$.`, `On en déduit le troisième angle : $${g(F)} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${x}^\\circ$.`,
                  `Par la symétrie de centre $O$, cet angle a pour image $${g(`${F}'`)}$. Or, une symétrie centrale conserve les angles.`, `Les deux angles ont donc la même mesure : $${g(`${F}'`)} = ${x}^\\circ$.`],
                retenir: 'On travaille d\'abord dans la figure connue. Ensuite, on cite la propriété de la symétrie, puis on conclut avec « donc ».', indice: 'Par quel triangle commencer : celui dont on connaît deux angles, ou son image ?'
              });
            }
            const [A, B, D, E, M, N] = pick(['ABCDMN', 'EFGHMN', 'RSTUKL']);
            return ordre({
              titre, competence, redaction: true, sujet: `$${A}${B}${D}${E}$ est un parallélogramme de centre $O$. Le point $${M}$ est sur le côté $[${A}${B}]$. La droite $(${M}O)$ coupe le côté $[${D}${E}]$ en $${N}$. On veut démontrer que $O${M} = O${N}$.`,
              etapes: [`Le point $O$ est le centre de symétrie du parallélogramme : le côté $[${A}${B}]$ a pour image le côté $[${D}${E}]$.`, `Le point $${M}$ est sur $[${A}${B}]$, donc son image, notée $P$, est sur $[${D}${E}]$.`,
                `De plus, $P$ est sur la droite $(${M}O)$ : un point, son image et le centre sont alignés.`, `Le point $P$ est donc le point commun à $[${D}${E}]$ et à $(${M}O)$ : c'est $${N}$.`, `Ainsi, $O$ est le milieu de $[${M}${N}]$, donc $O${M} = O${N}$.`],
              retenir: 'Une droite qui passe par le centre d\'un parallélogramme coupe deux côtés opposés en deux points symétriques.', indice: 'Que sait-on du centre d\'un parallélogramme ? C\'est le point de départ.'
            });
          },
          () => { // haltère : longueur totale, ou longueur de la barre
            const r = rnd(5, 9), d = rnd(2 * r + 1, Math.floor(2.7 * r)), barre = rnd(0, 1), u = 300 / (2 * (d + r)), R = r * u, X = d * u, e = barre ? d - r : d + r, bord = barre ? X - R : X + R, y = barre ? -20 : -R - 14;
            const s = rect(-X + R, -6, 2 * (X - R), 12, { fond: C.gris, f: 0.35, w: 1.6 }) + cercle(-X, 0, R, DEPART) + cercle(X, 0, R, IMAGE) + L(-X, 0, -X, -R, { c: C.bleu, w: 1.8 }) + T(-X - 4, -R / 2 + 4, `${r} cm`, { a: 'end', t: 12 })
              + point([-X, 0], C.bleu) + T(-X - 11, 6, 'C', { c: C.bleu, g: 700 }) + point([0, 0]) + T(0, 24, 'O', { g: 700 }) + mesure(-X, 0, R + 16, `${d} cm`, 18) + mesure(-bord, bord, y, '?', -7);
            const quoi = barre ? 'la longueur de la barre entre les deux boules' : 'la longueur totale de l\'haltère', moitie = barre ? `$${d} - ${r} = ${e}$` : `$${r} + ${d} = ${e}$`;
            return exo({
              title: 'Longueur d\'un haltère', skill: 'Calculer une longueur avec un centre de symétrie',
              statement: `Le point $O$ est le centre de symétrie de cet haltère. Le point $C$ est le centre de la boule de gauche.${fig(`Haltère : deux boules identiques reliées par une barre. Rayon de la boule de gauche : ${r} cm. De C à O : ${d} cm. Un point d'interrogation marque ${quoi}.`, s)}Quelle est ${quoi}, en cm ?`, answer: String(2 * e),
              hint1: `Calcule d'abord la moitié gauche ${barre ? 'de la barre' : 'de l\'haltère'}. Que sais-tu de l'autre moitié ?`, hint2: `Du bord de la boule${barre ? '' : ', tout à gauche,'} jusqu'à $O$, il y a ${moitie} cm.`,
              solution: `Du bord de la boule${barre ? '' : ', tout à gauche,'} jusqu'à $O$, il y a ${moitie} cm.\n\nUn demi-tour autour de $O$ amène la moitié gauche sur la moitié droite. Il conserve les longueurs : la moitié droite mesure aussi $${e}$ cm.\n\n${quoi[0].toUpperCase()}${quoi.slice(1)} est $2 \\times ${e} = ${2 * e}$ cm.`,
              fautes: tri(2 * e, barre ? [
                { a: e, m: 'C\'est la moitié gauche de la barre. De l\'autre côté de $O$, il y en a autant.' },
                { a: 2 * d, m: 'C\'est la distance entre les centres des deux boules. Une partie de cette longueur est à l\'intérieur des boules.' },
                { a: 2 * d - r, m: 'Tu as enlevé un seul rayon. Or la barre s\'arrête au bord de chacune des deux boules.' },
                { a: 2 * d - 4 * r, m: 'Tu as enlevé deux diamètres. Entre les deux centres, il n\'y a que la moitié de chaque boule.' },
                { a: 2 * (d + r), m: 'C\'est la longueur totale de l\'haltère. On demande seulement la barre, entre les deux boules.' }
              ] : [
                { a: e, m: 'C\'est la moitié gauche, du bord jusqu\'à $O$. De l\'autre côté de $O$, il y en a autant.' },
                { a: 2 * d, m: 'C\'est la distance entre les centres des deux boules. L\'haltère continue un peu de chaque côté.' },
                { a: 2 * d + r, m: 'Tu as ajouté un seul rayon. Or l\'haltère dépasse des deux côtés.' },
                { a: 2 * d + 4 * r, m: 'Tu as ajouté deux diamètres. Or la moitié de chaque boule est déjà comptée entre les deux centres.' }])
            });
          }
        ],
        4: [
          () => { // plateau numéroté ligne par ligne
            const l = rnd(5, 8), c = rnd(6, 9), K = l * c, k = rnd(c + 1, K - c, K % 2 ? [(K + 1) / 2] : []), v = K + 1 - k, i = Math.ceil(k / c) - 1, j = k - i * c - 1;
            const vus = [...Array(c + 2).keys()].map((x) => x + 1).concat(K), num = (u) => vus.map((x) => T(((x - 1) % c + 0.5) * u, (Math.ceil(x / c) - 0.5) * u + 5, x, { t: 13 })).join('') + point([c * u / 2, l * u / 2], C.rouge) + T(c * u / 2 + 10, l * u / 2 - 6, 'O', { c: C.rouge, g: 700, h: 1 });
            return exo({
              title: 'Case symétrique sur un plateau numéroté', skill: 'Trouver une règle avec un centre de symétrie',
              statement: `Les cases de ce plateau sont numérotées de $1$ à $${K}$, de gauche à droite, puis ligne après ligne. Le point $O$ est le centre du plateau.${grille(l, c, () => null, { u: 32, dit: `Plateau de ${l} lignes et ${c} colonnes, de centre O. Les cases sont numérotées de 1 à ${K}, de gauche à droite, puis ligne après ligne.`, plus: num })}Quel est le numéro de la case symétrique de la case $${k}$ par rapport à $O$ ?`, answer: String(v),
              hint1: 'Commence par les coins. Quelle case est la symétrique de la case $1$ ? Et de la case $2$ ?', hint2: `La case $1$ a pour symétrique la case $${K}$, et la case $2$ a pour symétrique la case $${K - 1}$. Que remarques-tu si tu additionnes les deux numéros ?`,
              solution: `Le demi-tour échange la première case et la dernière : $1$ et $${K}$. Il échange aussi $2$ et $${K - 1}$, puis $3$ et $${K - 2}$.\n\nQuand un numéro augmente de $1$, l'autre diminue de $1$ : la somme des deux numéros est toujours $${K + 1}$.\n\n$${K + 1} - ${k} = ${v}$ : la case symétrique porte le numéro $${v}$.`,
              fautes: tri(v, [
                { a: k, m: 'C\'est la case de départ. Sa symétrique est de l\'autre côté de $O$, à la même distance.' },
                { a: [K - k, K + 2 - k], m: 'C\'est tout près. Contrôle ta règle avec la case $1$ : sa symétrique est dans le coin opposé. Quel est son numéro ?' },
                { a: i * c + c - j, m: 'Cette case est sur la même ligne que la case de départ : c\'est l\'image par un pliage. Un demi-tour échange aussi le haut et le bas.' },
                { a: (l - 1 - i) * c + j + 1, m: 'Cette case est dans la même colonne que la case de départ : c\'est l\'image par un pliage. Un demi-tour échange aussi la gauche et la droite.' }])
            });
          },
          () => { // grande roue : deux nacelles face à face
            const h = rnd(9, 24), a = rnd(2, h - 1), b = a + h, [p, r] = prenoms(2), t = rnd(-60, 60, [0]) * Math.PI / 180, X = 84 * Math.cos(t), Y = 84 * Math.sin(t), nacelle = (x, y, k, c) => cercle(x, y, 17, { fond: C.fond, f: 1 }) + cercle(x, y, 17, { fond: c, f: 0.2, c }) + T(x, y + 5, k, { t: 13 });
            const s = L(0, 0, -44, 122, { c: C.gris, w: 4 }) + L(0, 0, 44, 122, { c: C.gris, w: 4 }) + L(-64, 122, 64, 122, { c: C.gris, w: 4 }) + cercle(0, 0, 84, { c: C.encre, w: 2.4 }) + L(-X, -Y, X, Y, { c: C.gris, w: 1.4, d: '4 4' }) + point([0, 0]) + nacelle(-X, -Y, a, C.bleu) + nacelle(X, Y, b, C.rouge);
            return exo({
              title: 'Nacelles d\'une grande roue', skill: 'Raisonner avec un demi-tour et un tour complet',
              statement: `Les nacelles d'une grande roue sont régulièrement espacées et numérotées dans l'ordre, à partir de $1$. ${p.nom} est dans la nacelle $${a}$. Juste en face, ${r.nom} est dans la nacelle $${b}$. Le dessin montre seulement ces deux nacelles.${fig(`Grande roue. Seules deux nacelles sont dessinées, face à face : la nacelle ${a} et la nacelle ${b}.`, s)}Combien de nacelles cette roue a-t-elle en tout ?`, answer: String(2 * h),
              hint1: 'D\'une nacelle à celle d\'en face, on fait un demi-tour. De combien de numéros avance-t-on ?', hint2: `De la nacelle $${a}$ à la nacelle $${b}$, on avance de $${b} - ${a} = ${h}$ numéros. C'est un demi-tour.`,
              solution: `Les deux nacelles sont symétriques par rapport au centre de la roue. De l'une à l'autre, on fait un demi-tour et on avance de $${b} - ${a} = ${h}$ numéros.\n\nUn tour complet, ce sont deux demi-tours : $2 \\times ${h} = ${2 * h}$. La roue a $${2 * h}$ nacelles.`,
              fautes: tri(2 * h, [
                { a: h, m: 'C\'est le nombre de nacelles sur un demi-tour. Il reste l\'autre moitié de la roue.' },
                { a: 2 * h - 2, m: `Tu as compté les nacelles qui sont entre les deux, de chaque côté. Il manque celles ${p.de} et ${r.de}.` },
                { a: 2 * h + 2, m: `Tu as compté deux fois les nacelles ${p.de} et ${r.de} : une fois dans chaque moitié.` },
                { a: a + b, m: 'Tu as additionné les deux numéros. Cherche plutôt de combien de numéros on avance pour aller de l\'une à l\'autre.' },
                { a: [b, 2 * b], m: 'Tu as utilisé seulement le plus grand numéro. Un demi-tour, c\'est l\'écart entre les deux : de combien avance-t-on de l\'un à l\'autre ?' }])
            });
          },
          () => { // parcelle limitée par un chemin qui passe par le centre d'un parallélogramme ; hauteur 24, longueurs entières
            const Q = [[7, 25], [10, 26], [18, 30], [32, 40]], [[x, AD], [w, MN], m, B] = cherche(() => { const e = pick(Q), f = pick(Q), a = rnd(10, 32); return [e, f, a, 2 * a + pick([1, -1]) * f[0] - e[0]]; }, ([, , a, y]) => y > 31 && y < 61 && y - a > 7 && Math.abs(y - 2 * a) > 3);
            const N = B - m, v = B + MN + AD, P = plan({ A: [0, 0], B: [B, 0], C: [B + x, 24], D: [x, 24], M: [m, 0], N: [x + N, 24], O: [(B + x) / 2, 12] }, 280, 190), dedans = P.O;
            const s = polygone([P.A, P.M, P.N, P.D], { fond: C.vert, f: 0.28, c: C.vert, w: 0 }) + polygone([P.A, P.B, P.C, P.D]) + L(...P.M, ...P.N, { c: C.orange, w: 4 }) + point(P.O) + T(P.O[0] + 14, P.O[1] + 5, 'O', { g: 700, h: 1 }) + 'ABCDMN'.split('').map((k) => (k === 'M' ? T(P.M[0] + 9, P.M[1] + 17, k, { g: 700 }) : nom(P[k], k, dedans))).join('')
              + T((P.A[0] + P.M[0]) / 2 + 2, P.A[1] + 18, `${m} m`, { t: 13 }) + cote(P.A, P.D, `${AD} m`, dedans, { t: 13 }) + mesure(P.A[0], P.B[0], P.A[1] + 36, `${B} m`, 17);
            return exo({
              title: 'Clôture d\'une parcelle', skill: 'Résoudre un problème avec le centre d\'un parallélogramme',
              statement: `Un champ a la forme d'un parallélogramme $ABCD$ de centre $O$. Un chemin droit, en orange, passe par $O$ et va de $M$ à $N$. On sait que $AB = ${B}$ m, $AD = ${AD}$ m, $AM = ${m}$ m et $MN = ${MN}$ m.${fig('Parallélogramme ABCD de centre O. Le point M est sur le côté AB, le point N est sur le côté CD. Le segment MN passe par O. La parcelle AMND est coloriée en vert.', s)}On clôture tout le tour de la parcelle verte $AMND$. Quelle longueur de clôture faut-il, en mètres ?`, answer: String(v),
              hint1: 'Il manque la longueur $ND$. Quelle est l\'image du segment $[ND]$ par la symétrie de centre $O$ ?', hint2: `Le demi-tour autour de $O$ amène $N$ sur $M$, et $D$ sur $B$. Donc $ND = MB = ${B} - ${m} = ${N}$ m.`,
              solution: `Le point $O$ est le centre de symétrie du parallélogramme. Le demi-tour autour de $O$ échange $M$ et $N$, et il échange $B$ et $D$ : l'image de $[ND]$ est $[MB]$.\n\nUne symétrie centrale conserve les longueurs : $ND = MB = ${B} - ${m} = ${N}$ m.\n\nLa clôture mesure $${m} + ${MN} + ${N} + ${AD} = ${v}$ m.`,
              fautes: tri(v, [
                { a: 2 * m + MN + AD, m: 'Tu as pris $ND = AM$. Cherche l\'image de $D$ par la symétrie de centre $O$ : ce n\'est pas $A$.' },
                { a: m + MN + AD, m: 'Il manque un côté de la parcelle : $[ND]$. Quelle est son image par la symétrie de centre $O$ ?' },
                { a: m + B + MN + AD, m: 'Tu as additionné toutes les longueurs de l\'énoncé. Suis le bord de la parcelle verte avec le doigt : le côté $[AB]$ n\'y est pas en entier.' },
                { a: 2 * (B + AD), m: 'C\'est le périmètre du champ entier. La clôture entoure seulement la parcelle verte.' }])
            });
          },
          () => { // frise : quels côtés sont sur le bord ?
            const [b, g, d] = pick([[5, 4, 6], [6, 5, 7], [4, 5, 6], [7, 5, 6], [6, 4, 5], [5, 6, 7], [8, 5, 7], [7, 6, 8]]), n = rnd(9, 24), pair = n % 2 === 0, fin = pair ? g : d, v = n * b + g + fin;
            const x = (b * b + g * g - d * d) / (2 * b), y = Math.sqrt(g * g - x * x), u = 250 / (3 * b), W = (k, haut) => [(k * b + (haut ? x : 0)) * u, haut ? 0 : y * u], X = 90, H = y * u + 34, modele = [[X, y * u], [X + b * u, y * u], [X + x * u, 0]], centre = [X + (b + x) * u / 3, y * u * 2 / 3];
            let s = polygone(modele, DEPART) + cote(modele[0], modele[1], `${b} cm`, centre) + cote(modele[0], modele[2], `${g} cm`, centre) + cote(modele[1], modele[2], `${d} cm`, centre), f = '';
            for (let k = 0; k < 5; k++) { const q = Math.floor(k / 2), t = k % 2 ? [W(q + 1), W(q, 1), W(q + 1, 1)] : [W(q), W(q + 1), W(q, 1)]; f += polygone(t.map(([z, e]) => [z, e + H]), k % 2 ? IMAGE : DEPART); }
            s += f + T(W(3)[0] + 14, H + y * u / 2 + 5, '…', { t: 22, a: 'start' });
            return exo({
              title: 'Périmètre d\'une frise de triangles', skill: 'Raisonner sur une frise construite par demi-tours',
              statement: `Voici un triangle et le début d'une frise. Chaque triangle est l'image du précédent par un demi-tour autour du milieu de leur côté commun.${fig(`Triangle bleu : base ${b} cm, côté gauche ${g} cm, côté droit ${d} cm. En dessous, les cinq premiers triangles de la frise, serrés les uns contre les autres : un bleu pointe en haut, un rouge pointe en bas, et ainsi de suite. La frise continue vers la droite.`, s)}La frise complète compte $${n}$ triangles. Quel est son périmètre, en cm ?`, answer: String(v),
              hint1: 'Quels côtés sont sur le bord de la frise ? Essaie avec deux, puis trois, puis quatre triangles.', hint2: `En haut ou en bas, chaque triangle apporte un seul côté : celui de $${b}$ cm. Il faut encore ajouter les deux bouts de la frise.`,
              solution: `Un côté commun à deux triangles est à l'intérieur de la frise : il ne compte pas.\n\nEn haut ou en bas, chaque triangle apporte un seul côté de $${b}$ cm : $${n} \\times ${b} = ${n * b}$ cm.\n\nÀ gauche, la frise se termine par un côté de $${g}$ cm. À droite, le triangle numéro $${n}$ est tourné comme le ${pair ? 'deuxième' : 'premier'} : la frise se termine par un côté de $${fin}$ cm.\n\nLe périmètre est $${n * b} + ${g} + ${fin} = ${v}$ cm.`,
              fautes: tri(v, [
                { a: n * (b + g + d), m: 'Tu as compté tous les côtés de tous les triangles. Un côté commun à deux triangles est à l\'intérieur de la frise, pas sur son bord.' },
                { a: n * b, m: 'C\'est la longueur du haut et du bas réunis. Il manque les deux bouts de la frise.' },
                { a: n * b + g + (pair ? d : g), m: 'Le haut et le bas sont justes. Vérifie le bout de droite : dans quel sens est tourné le dernier triangle ?' },
                { a: 2 * n * b + g + fin, m: `Tu as compté $${n}$ côtés en haut et $${n}$ en bas. Or chaque triangle n'en a qu'un : soit en bas, soit en haut.` }])
            });
          }
        ]
      };
    }
  });
})();

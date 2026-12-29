/**
 * G5 (3e, Géométrie dans l'espace et sections planes) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Sur les figures, comme dans le cours : le solide en bleu, la section en rouge, les hauteurs et les distances en vert.
 * Recalcul indépendant : scripts/tests/familles/G5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, fr, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, point, polygone, ligne, rect, cercle, ellipse, L, T } = G.atelierFigures;

  // ------------------------------------------------------------------ messages
  /** Une valeur fausse, comme l'élève peut l'écrire : décimale, ou fraction et arrondis (à l'unité seulement si la réponse attendue est entière) */
  const ecrits = (v, juste) => {
    const f = (n) => String(+v.toFixed(n)).replace('.', ',');
    if (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6) return [f(4)];
    let d = 2;
    while (d < 100 && Math.abs(v * d - Math.round(v * d)) > 1e-7) d++;
    return [...(d < 100 ? [`${Math.round(v * d)}/${d}`] : []), ...(Number.isInteger(juste) ? [2, 1, 0] : v < 1 ? [3, 2] : [3, 2, 1]).map(f).filter((x) => x !== '0')];
  };
  /** Erreurs prévues : [valeur, message] ; les valeurs trop proches de la bonne réponse ou déjà prévues sont retirées */
  const prevues = (juste, l) => {
    const vues = [juste];
    return l.flatMap(([v, m]) => (v > 0 && !vues.some((x) => Math.abs(x - v) < 0.004 * x) ? (vues.push(v), [{ a: ecrits(v, juste), m }]) : []));
  };
  const POINTU = 'C\'est le volume du solide droit de même base et de même hauteur. Une pyramide ou un cône finit en pointe : son volume est plus petit.';
  const DROIT = 'On ne divise par $3$ que pour une pyramide ou un cône. Ce solide garde la même largeur jusqu\'en haut.';
  const DEMI = 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Relis la formule du volume d\'un solide pointu.';
  const BASE = 'C\'est l\'aire de la base. Pour un volume, il faut aussi la hauteur.';
  const CARRE = 'C\'est ce qu\'on obtient avec $2 \\times r$ à la place de $r^2$. L\'aire d\'un disque est $\\pi \\times r \\times r$.';
  const SANS_CARRE = 'Le rayon n\'est pris qu\'une fois. L\'aire d\'un disque est $\\pi \\times r \\times r$.';
  const HAUTEUR2 = 'Tu as mis la hauteur au carré. C\'est le rayon qui est au carré, dans l\'aire de la base.';
  const DIAMETRE = 'C\'est ce qu\'on obtient avec le diamètre à la place du rayon.';
  const GARDE_PI = 'On demande le nombre placé devant $\\pi$. Ne multiplie pas par $3{,}14$.';
  const VOLUME = 'C\'est un volume. On demande une aire : la figure est plate, elle n\'a que deux dimensions.';
  const DEPUIS_BASE = 'Tu as mesuré depuis la base. La réduction part du **sommet** : quelle est la distance du sommet à la section ?';
  const LIGNE = [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];

  /** Choix faux des anciens QCM : [expression, message] selon le solide et le plan de l'énoncé */
  const section = (s) => {
    const rond = /cylindre|cône|sphère|boule/.test(s), pointe = /cône|pyramide/.test(s), bases = /parallèles? (à sa|à ses|aux) bases?/.test(s);
    return [
      [/sphère plus|boule plus/, 'Une section est une figure plate. Un plan ne découpe pas une boule entière.'],
      [/plus petit que la base/, 'Un cylindre ou un prisme garde la même largeur jusqu\'en haut : la section n\'est pas plus petite que la base.'],
      [/même rayon|même côté|superposable/, 'Un cône ou une pyramide rétrécit quand on monte : la section ne peut pas être aussi grande que la base.'],
      [/ellipse/, 'Un disque vu de biais ressemble à une ellipse. Imagine la tranche posée à plat devant toi.'],
      [/dans tous les cas/, 'Un côté est la hauteur du cylindre, l\'autre dépend de la position du plan. Rien n\'oblige ces deux longueurs à être égales.'],
      [/^Un cercle/, /boule|cylindre/.test(s) ? 'Un cercle n\'est qu\'une ligne. Ce solide est plein : la section a un intérieur.' : 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.'],
      [/^Un disque/, /sphère/.test(s) ? 'Une sphère est creuse, comme un ballon : la section n\'est qu\'une ligne.' : /cylindre/.test(s) ? (bases ? 'La forme est bonne, mais pas la taille : tu as pris le diamètre pour le rayon.' : 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.') : 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.'],
      [/^Un triangle/, /cylindre/.test(s) ? 'C\'est un cône qui donne un triangle. Un cylindre a la même largeur en haut et en bas.' : /cône/.test(s) ? 'Un triangle s\'obtient quand le plan contient l\'axe du cône.' : pointe ? 'Les triangles sont les faces de côté. Un plan parallèle à la base donne la forme de la base.' : /prisme/.test(s) ? 'Un triangle s\'obtient quand le plan est parallèle aux bases du prisme.' : 'Le plan est parallèle à une arête : il coupe quatre faces du solide. Chaque face coupée donne un côté, et un triangle n\'en a que trois.'],
      [/^Un rectangle de/, /pavé/.test(s) ? 'C\'est bien un rectangle, mais aux dimensions d\'une autre face. Quelles sont les deux arêtes de la face citée ?' : bases ? 'Un rectangle s\'obtient quand le plan est parallèle à l\'axe.' : 'Le plan contient l\'axe : il traverse toute la base. Un rayon ne va que du centre au bord.'],
      [/^Un rectangle/, /cylindre/.test(s) ? 'Un rectangle s\'obtient quand le plan est parallèle à l\'axe.' : /prisme/.test(s) ? 'Un rectangle s\'obtient quand le plan est parallèle aux arêtes de côté du prisme.' : /cube/.test(s) ? 'Toutes les arêtes d\'un cube ont la même longueur, et la section a les dimensions d\'une face.' : 'Un plan parallèle à la base donne la **forme** de la base. Regarde la base de ce solide.'],
      [/^Un (carré|pentagone)/, rond ? 'Ce solide est rond : le plan ne coupe aucune arête droite.' : pointe ? 'La section a la forme de la base. Combien de côtés la base a-t-elle ?' : 'Le plan est parallèle à une arête : il ne coupe que quatre faces. Chaque face coupée donne un côté.'],
      [/trapèze/, 'Un trapèze se resserre d\'un côté. Ici, les arêtes coupées par le plan sont toutes parallèles et de même longueur.']
    ];
  };
  const vue = (s) => {
    const dessus = /de dessus/.test(s), pointe = /cône|pyramide/.test(s), rond = /cylindre|cône|boule/.test(s);
    return [
      [/segment/, 'Quatre arêtes montent vers le sommet de la pyramide. De dessus, on les voit aussi.'],
      [/trapèze/, pointe ? 'Ce solide finit en pointe : la figure n\'a pas de bord en haut.' : 'Ce solide a la même largeur en haut et en bas : la figure ne se resserre pas.'],
      [/disque/, rond ? 'Le disque est ce qu\'on voit de **dessus**. De face, on voit la hauteur du solide.' : 'Ce solide n\'a que des faces planes : sa vue n\'a que des bords droits.'],
      [/rectangle/, /boule/.test(s) ? 'Une boule n\'a aucun bord droit, de quelque côté qu\'on la regarde.' : dessus && /cône/.test(s) ? 'La base de ce solide est ronde. De dessus, c\'est elle qu\'on voit : aucun bord droit.' : dessus ? 'Le rectangle est ce qu\'on voit de **face**. De dessus, on voit la base.' : 'Un rectangle a la même largeur en haut et en bas. Ce solide, lui, finit en pointe.'],
      [/triangle/, /boule/.test(s) ? 'Une boule n\'a aucun bord droit, de quelque côté qu\'on la regarde.' : dessus && pointe ? 'Le triangle est ce qu\'on voit de **face**. De dessus, on voit la base.' : /prisme/.test(s) ? 'Le triangle est la base : on la voit de **dessus**.' : 'Ce solide ne finit pas en pointe : sa largeur est la même en haut et en bas.'],
      [/carré/, rond ? 'Ce solide est rond : aucun bord droit n\'apparaît vu de cette façon.' : /prisme/.test(s) ? 'Compte les côtés de la base de ce prisme.' : 'Le carré est la base de la pyramide : on la voit de **dessus**.']
    ];
  };
  const choix = (l) => l.map(([a, m]) => ({ a, m }));
  /** Sommets d'un pavé droit ABCDEFGH dans le repère d'origine A */
  const sommets = (x, y, z) => ({ A: [0, 0, 0], B: [x, 0, 0], C: [x, y, 0], D: [0, y, 0], E: [0, 0, z], F: [x, 0, z], G: [x, y, z], H: [0, y, z] });

  // ------------------------------------------------------------------ dessins (comme dans le cours) ; y vers le bas, sauf dans espace()
  const CACHE = { c: C.gris, w: 1.5, d: '5 4' }, COUPE = { fond: C.rouge, f: 0.32, c: C.rouge, w: 2.2 }, PLAT = { fond: C.bleu, f: 0.12, w: 2 }, GRAS = { g: 700, t: 13 };
  const plein = (f) => ({ fond: C.bleu, f, w: 0 }), trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  /** Perspective cavalière, u pixels par unité : x vers la droite, y vers le haut, z vers le fond ; (X, Y) : image de l'origine */
  const espace = (X, Y, u) => (x, y, z) => [X + u * (x + 0.44 * z), Y - u * (y + 0.3 * z)];
  /** Arc d'ellipse de centre (x, y), de l'angle d à l'angle f en degrés : 0 à droite, 90 en bas */
  const arc = (x, y, a, b, d, f) => Array.from({ length: 17 }, (_, i) => { const t = (d + (f - d) * i / 16) * Math.PI / 180; return [x + a * Math.cos(t), y + b * Math.sin(t)]; });
  /** Pavé droit : a de large, c de haut, b de profondeur ; dedans : ce qui se voit à travers */
  const pave = (P, a, c, b, dedans = '') => {
    const S = (...t) => t.map((s) => P(...s));
    return polygone(S([0, 0, 0], [a, 0, 0], [a, c, 0], [0, c, 0]), plein(0.1)) + polygone(S([a, 0, 0], [a, 0, b], [a, c, b], [a, c, 0]), plein(0.22)) + polygone(S([0, c, 0], [a, c, 0], [a, c, b], [0, c, b]), plein(0.05))
      + ligne(S([0, 0, 0], [0, 0, b], [a, 0, b]), CACHE) + ligne(S([0, 0, b], [0, c, b]), CACHE) + dedans
      + ligne(S([0, 0, 0], [a, 0, 0], [a, 0, b], [a, c, b], [0, c, b], [0, c, 0], [0, 0, 0])) + ligne(S([0, c, 0], [a, c, 0], [a, 0, 0])) + ligne(S([a, c, 0], [a, c, b]));
  };
  /** Cylindre, cône : centre de la base (x, y), rayon a, hauteur h */
  const cylindre = (x, y, a, h, dedans = '', e = a * 0.3) => polygone([...arc(x, y, a, e, 0, 180), ...arc(x, y - h, a, e, 180, 360)], plein(0.12)) + ligne(arc(x, y, a, e, 180, 360), CACHE) + dedans
    + ligne(arc(x, y, a, e, 0, 180)) + ellipse(x, y - h, a, e, { fond: C.bleu, f: 0.12 }) + L(x - a, y, x - a, y - h) + L(x + a, y, x + a, y - h);
  const cone = (x, y, a, h, dedans = '', e = a * 0.28) => {
    const s = Math.asin(e / h) * 180 / Math.PI, avant = arc(x, y, a, e, -s, 180 + s), S = [x, y - h];
    return polygone([S, ...avant], plein(0.12)) + ligne(arc(x, y, a, e, 180 + s, 360 - s), CACHE) + dedans + ligne([S, ...avant, S]);
  };
  const pyramide = (P, a, b, h, dedans = '') => {
    const [A, Q, K, D, S] = [P(0, 0, 0), P(a, 0, 0), P(a, 0, b), P(0, 0, b), P(a / 2, h, b / 2)];
    return polygone([S, A, Q], plein(0.1)) + polygone([S, Q, K], plein(0.22)) + ligne([A, D, K], CACHE) + trait(S, D, CACHE) + dedans + ligne([A, Q, K, S, A]) + trait(S, Q);
  };

  /** Hauteur ou distance cotée en vert, à droite (cote = 1) ou à gauche (-1) du trait */
  const hauteur = (x, y1, y2, s, cote = 1) => L(x, y1, x, y2, { c: C.vert, w: 2 }) + [y1, y2].map((y) => L(x - 4, y, x + 4, y, { c: C.vert, w: 2 })).join('') + T(x + 8 * cote, (y1 + y2) / 2 + 5, s, { c: C.vert, g: 700, h: 1, a: cote < 0 ? 'end' : 'start' });

  /** Pyramide ou cône coupé au rapport k, avec sa hauteur totale à gauche, et à droite les distances du sommet à la section, puis de la section à la base */
  const reduction = (conique, k, total, haute, basse) => {
    const [h, a, t] = [165, 62, 86], P = espace(-a, 0, 1), M = h + 0.15 * t, haut = conique ? -h : P(t / 2, M, t / 2)[1], bas = conique ? 0 : P(t / 2, 0, t / 2)[1], y = haut + k * (bas - haut), X = 107, vers = (z, f) => L(0, z, f, z, { c: C.vert, w: 1.2, d: '3 3' }), c = (z) => t / 2 + k * (z * t - t / 2);
    return (conique ? cone(0, 0, a, h, ellipse(0, y, k * a, 0.28 * k * a, COUPE)) : pyramide(P, t, t, M, polygone([[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => P(c(u), M * (1 - k), c(v))), COUPE)))
      + (haute || !total ? vers(haut, X) : '') + vers(y, X) + vers(bas, X) + (total ? vers(haut, -X) + vers(bas, -X) + hauteur(-X, haut, bas, total, -1) : '') + (haute ? hauteur(X, haut, y, haute) : '') + (basse ? hauteur(X, y, bas, basse) : '');
  };

  // ------------------------------------------------------------------ palier 1 : la section sans déformation
  /** Figures plates, en centimètres : polygone (P) ou disque et ovale (R : demi-largeur, demi-hauteur) */
  const rec = (a, b) => ({ dit: a === b ? `carré de ${txt(a)} cm de côté` : `rectangle de ${txt(a)} cm sur ${txt(b)} cm`, P: [[0, 0], [a, 0], [a, b], [0, b]] });
  const dis = (a) => ({ dit: `disque de rayon ${txt(a)} cm`, R: [a, a] }), ovale = (a) => ({ dit: 'ovale aplati', R: [a, 0.3 * a] });
  const tri = (a, b) => ({ dit: `triangle isocèle de base ${txt(a)} cm et de hauteur ${txt(b)} cm`, P: [[0, 0], [a, 0], [a / 2, b]] });
  const penche = (...P) => ({ dit: P.length === 3 ? 'triangle penché' : 'parallélogramme penché', P });
  /** Largeur, hauteur, plus petite abscisse et plus petite ordonnée */
  const boite = (f) => {
    if (f.R) return [2 * f.R[0], 2 * f.R[1], 0, 0];
    const [X, Y] = [0, 1].map((i) => f.P.map((p) => p[i])), [x, y] = [Math.min(...X), Math.min(...Y)];
    return [Math.max(...X) - x, Math.max(...Y) - y, x, y];
  };
  const BIAIS = 'C\'est la section vue de biais, comme sur le dessin du haut. Posée à plat, elle n\'est plus écrasée.';
  /** Coupe d'un cylindre par un plan parallèle à son axe, à la distance d × r, vue en perspective (y vers le haut) */
  const bande = (r, h, d) => { const [a, b, w] = [Math.cos(0.6) * r, Math.sin(0.6) * r, Math.sqrt(1 - d * d)], [[x, y], [X, Y]] = [-1, 1].map((s) => [s * w * a - d * b, -0.3 * (d * a + s * w * b)]); return [[x, y], [X, Y], [X, Y + h], [x, y + h]]; };
  const coupes = () => {
    const [r, h] = cherche(() => [pick([2.5, 3, 3.5]), rnd(6, 8)], ([r, h]) => h !== 2 * r), k = pick([0.5, 0.6]), [a, b, c] = [rnd(7, 8), rnd(3, 4), rnd(5, 6)], ct = Math.cos(0.6) * r, st = Math.sin(0.6) * r;
    const cyl = `Un cylindre de rayon ${txt(r)} cm et de hauteur ${h} cm`, con = `Un cône de rayon ${txt(r)} cm et de hauteur ${h} cm`, pav = `Un pavé droit de ${a} cm de large, ${b} cm de profondeur et ${c} cm de haut`;
    const long = (d) => bande(r, h, d);
    const place = (S, x, u) => polygone(S.map(([p, q]) => [x + p * u, -q * u]), COUPE), TRAVERSE = 'Le plan passe par le centre de la base : il la traverse entièrement. Cette figure n\'a que la largeur d\'un rayon.';
    const rond = [2 * r, h + 0.6 * r], carre = [1.44 * c, h + 0.15 * c], boites = [a + 0.44 * b, c + 0.3 * b];
    return [
      () => [`${cyl}, coupé par un plan perpendiculaire à son axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, ellipse(x, -h * u / 2, r * u, 0.3 * r * u, COUPE)), 'Compare la section avec une base du cylindre : a-t-elle la même forme ? la même taille ?', `Le plan est parallèle aux bases. La section est un disque de même rayon que les bases : $${nb(r)}$ cm.`,
        [dis(r)], [ovale(r), BIAIS], [dis(0.6 * r), 'Un cylindre garde la même largeur jusqu\'en haut : la section n\'est pas plus petite que la base.'], [rec(2 * r, h), 'Un rectangle s\'obtient en fendant le cylindre dans la longueur.']],
      () => [`${cyl}, coupé par un plan qui contient son axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, place(long(0), x, u)), 'Deux côtés de la section sont des hauteurs du cylindre. Les deux autres traversent les bases en passant par le centre.', `Le plan est parallèle à l'axe : la section est un rectangle, de hauteur $${h}$ cm. Elle traverse toute la base : sa largeur est un diamètre, $${nb(2 * r)}$ cm.`,
        [rec(2 * r, h)], [rec(r, h), TRAVERSE], [dis(r), 'Un disque s\'obtient en coupant le cylindre en travers, comme une rondelle.'], [penche(...long(0)), BIAIS]],
      () => [`${cyl}, coupé par un plan parallèle à son axe, à ${txt(0.6 * r)} cm de cet axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, place(long(0.6), x, u)), 'Deux côtés de la section sont des hauteurs du cylindre. Les deux autres traversent les bases, mais à côté du centre.', `Le plan est parallèle à l'axe : la section est un rectangle, de hauteur $${h}$ cm. Le plan passe à côté du centre de la base : la section est un peu moins large que le cylindre.`,
        [rec(1.6 * r, h)], [rec(2 * r, h), 'Cette figure est aussi large que le cylindre. Or le plan passe à côté de l\'axe : il ne coupe pas la base en son milieu.'], [dis(r), 'Un disque s\'obtient en coupant le cylindre en travers, comme une rondelle.'], [penche(...long(0.6)), BIAIS]],
      () => [`${con}, coupé par un plan parallèle à sa base, à ${txt(k * h)} cm du sommet`, rond, (x, u) => cone(x, 0, r * u, h * u, ellipse(x, -h * u * (1 - k), k * r * u, 0.28 * k * r * u, COUPE)), 'La section a la forme de la base. A-t-elle aussi sa taille ?', 'Le plan est parallèle à la base : la section est un disque. Le cône rétrécit quand on monte : ce disque est plus petit que la base.',
        [dis(k * r)], [dis(r), 'Cette figure est aussi grande que la base. Or un cône rétrécit quand on monte.'], [ovale(k * r), BIAIS], [tri(2 * r, h), 'Un triangle s\'obtient quand le plan passe par la pointe du cône.']],
      () => [`${con}, coupé par un plan qui contient son axe`, rond, (x, u) => cone(x, 0, r * u, h * u, place([[0, h], [ct, -0.28 * st], [-ct, 0.28 * st]], x, u)), 'Le plan passe par la pointe et par le centre de la base. Quelle est alors la largeur de la figure, en bas ?', `La section est un triangle isocèle, de hauteur $${h}$ cm. Sa base traverse tout le disque : c'est un diamètre, $${nb(2 * r)}$ cm.`,
        [tri(2 * r, h)], [tri(r, h), TRAVERSE], [dis(r), 'Un disque s\'obtient quand le plan est parallèle à la base.'], [penche([0, h], [ct, -0.28 * st], [-ct, 0.28 * st]), BIAIS]],
      () => [`Une pyramide de ${h} cm de haut, à base carrée de ${c} cm de côté, coupée par un plan parallèle à sa base, à ${txt(k * h)} cm du sommet`, carre, (x, u) => { const P = espace(x - 0.72 * c * u, 0, u), v = (p) => c / 2 + k * (p - c / 2), y = h * (1 - k); return pyramide(P, c, c, h, polygone([P(v(0), y, v(0)), P(v(c), y, v(0)), P(v(c), y, v(c)), P(v(0), y, v(c))], COUPE)); }, 'La section a la forme de la base. A-t-elle aussi sa taille ?', 'Le plan est parallèle à la base : la section est un carré. La pyramide rétrécit quand on monte : ce carré est plus petit que la base.',
        [rec(k * c, k * c)], [rec(c, c), 'Cette figure est aussi grande que la base. Or une pyramide rétrécit quand on monte.'], [penche([0, 0], [k * c, 0], [1.44 * k * c, 0.3 * k * c], [0.44 * k * c, 0.3 * k * c]), BIAIS], [tri(c, h), 'Un triangle s\'obtient quand le plan passe par la pointe de la pyramide.']],
      () => [`${pav}, coupé par un plan parallèle à la face de droite`, boites, (x, u) => { const P = espace(x - (a + 0.44 * b) * u / 2, 0, u); return pave(P, a, c, b, polygone([P(0.6 * a, 0, 0), P(0.6 * a, c, 0), P(0.6 * a, c, b), P(0.6 * a, 0, b)], COUPE)); }, 'La section a les mêmes dimensions que la face de droite. Quelles sont-elles ?', `La section a la forme et la taille de la face de droite : un rectangle de $${b}$ cm sur $${c}$ cm.`,
        [rec(b, c)], [rec(a, c), 'C\'est la face avant. Le plan n\'est pas parallèle à cette face.'], [penche([0, 0], [0.44 * b, 0.3 * b], [0.44 * b, 0.3 * b + c], [0, c]), BIAIS], [tri(b, c), 'Le plan coupe quatre faces du pavé. Chaque face coupée donne un côté de la section.']],
      () => [`${pav}, coupé par un plan parallèle à la face du dessous`, boites, (x, u) => { const P = espace(x - (a + 0.44 * b) * u / 2, 0, u), y = 0.55 * c; return pave(P, a, c, b, polygone([P(0, y, 0), P(a, y, 0), P(a, y, b), P(0, y, b)], COUPE)); }, 'La section a les mêmes dimensions que la face du dessous. Quelles sont-elles ?', `La section a la forme et la taille de la face du dessous : un rectangle de $${a}$ cm sur $${b}$ cm.`,
        [rec(a, b)], [rec(a, c), 'C\'est la face avant. Le plan n\'est pas parallèle à cette face.'], [penche([0, 0], [a, 0], [a + 0.44 * b, 0.3 * b], [0.44 * b, 0.3 * b]), BIAIS], [rec(b, c), 'C\'est la face de droite. Le plan n\'est pas parallèle à cette face.']]
    ];
  };

  Object.assign(G, {
    /** Erreurs reconnues dans les exercices du chapitre qui existent déjà (js/randomGenerators.js, js/erreursCollege.js, js/data/exercises.js) */
    fautes_G5(q, o) {
      if (q.fautes && /Quel est ce solide/.test(q.statement)) return []; // messages écrits par le générateur
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').trim(), N = o.nombres(s), [a, b, c] = N, PI = Math.PI, juste = Number(String(q.answer).replace(',', '.'));
      const E = (...l) => prevues(juste, l);
      switch (q.title) {
        case 'Nature d\'une section plane': case 'Nature et dimensions d\'une section plane': return choix(section(s.split('.\n')[0]));
        case 'Vue d\'un solide': return choix(vue(s));
        case 'Se repérer dans un pavé droit': return Object.entries(sommets(a, b, c)).filter(([, P]) => `(${P.join(';')})` !== q.answer).map(([n, P]) => ({ a: `(${P.join(';')})`, m: `Ce sont les coordonnées du point $${n}$. Pars de $A$ : de combien avances-tu le long de $[AB]$, puis de $[AD]$, puis en montant ?` }));
        case 'Patrons et solides : compter faces, arêtes, sommets': {
          const prisme = /prisme/.test(s), quoi = /faces \?/.test(s) ? 0 : /arêtes \?/.test(s) ? 1 : 2, F = prisme ? a + 2 : a + 1, A = prisme ? 3 * a : 2 * a, S = prisme ? 2 * a : a + 1;
          return E(...[
            [[a, prisme ? 'Ce sont les faces de côté. Pense aussi aux bases.' : 'Ce sont les triangles. Pense aussi à la base.'], [prisme ? a + 1 : a + 2, prisme ? 'Un prisme a deux bases, une en bas et une en haut.' : 'Une pyramide n\'a qu\'une base. En haut, il y a une pointe.'], [A, 'C\'est le nombre d\'arêtes. Une face est une surface plate.'], [S, 'C\'est le nombre de sommets. Une face est une surface plate.']],
            [[a, 'Ce sont les arêtes d\'une seule base. Pense à celles qui montent.'], [2 * a, 'Tu as compté les arêtes du bas et celles du haut. Pense à celles qui relient les deux bases.'], [F, 'C\'est le nombre de faces. Une arête est un segment, au bord de deux faces.'], [3 * a, 'Une pyramide n\'a pas de base en haut : les arêtes de côté se rejoignent en un point.'], [S, 'C\'est le nombre de sommets. Une arête est un segment.']],
            [[a, prisme ? 'Ce sont les sommets d\'une seule base. Un prisme en a deux.' : 'Ce sont les sommets de la base. Pense aussi à la pointe.'], [A, 'C\'est le nombre d\'arêtes. Un sommet est un point, un coin du solide.'], [F, 'C\'est le nombre de faces. Un sommet est un point, un coin du solide.'], [2 * a, 'Une pyramide n\'a pas de base en haut : les arêtes de côté se rejoignent en un seul point.'], [a + 1, 'Un prisme n\'a pas de pointe : il a une deuxième base en haut.']]
          ][quoi]);
        }
        case 'Volume d\'un pavé droit': return E([a + b + c, 'Tu as additionné les trois longueurs. Un volume se calcule en les multipliant.'], [2 * (a * b + b * c + a * c), 'C\'est l\'aire totale des six faces. Un volume se calcule en multipliant les trois dimensions.'],
          ...[a * b, b * c, a * c].map((v) => [v, 'C\'est l\'aire d\'une seule face. Il manque une dimension.']), [a * b + c, 'Tu as multiplié deux dimensions, puis ajouté la troisième. Un volume est un produit.'], [a * b * c / 3, DROIT]);
        case 'Volume d\'une pyramide': {
          const h = /carrée/.test(s) ? b : c, B = /carrée/.test(s) ? a * a : a * b, p = /carrée/.test(s) ? 4 * a : 2 * (a + b);
          return E([B * h, POINTU], [B * h / 2, DEMI], [B, BASE], [p * h / 3, 'Tu as pris le périmètre de la base. Il faut son aire.'], [p * h / 6, 'Tu as additionné les côtés de la base. Son aire est un produit.'], [B + h, 'Tu as additionné l\'aire de la base et la hauteur. Un volume est un produit.']);
        }
        case 'Volume d\'un prisme droit': return E([a * b * c, 'C\'est le volume du pavé droit. La base est un triangle : son aire est plus petite que celle du rectangle.'], [a * b * c / 6, DROIT], [a * b * c / 3, DROIT], [a * b / 2, BASE], [a * b, 'C\'est l\'aire d\'un rectangle. La base est un triangle, et il faut aussi la hauteur.'], [(a + b) * c, 'Tu as additionné les côtés de l\'angle droit. L\'aire d\'un triangle rectangle est un produit, divisé par $2$.'], [(a + b) * c / 2, 'Tu as additionné les côtés de l\'angle droit. L\'aire d\'un triangle rectangle est leur produit, divisé par $2$.']);
        case 'Volume d\'un cylindre': return E([2 * a * b, CARRE], [a * b, SANS_CARRE], [a * a, BASE], [a * b * b, HAUTEUR2], [a * a * b / 3, DROIT], [4 * a * a * b, DIAMETRE], [PI * a * a * b, GARDE_PI]);
        case 'Volume d\'un cône': return E([a * a * b, POINTU], [a * a * b / 2, DEMI], [2 * a * b / 3, CARRE], [a * b / 3, SANS_CARRE], [a * b * b / 3, HAUTEUR2], [4 * a * a * b / 3, DIAMETRE], [a * a, BASE], [PI * a * a * b / 3, GARDE_PI]);
        case 'Retrouver un sommet à partir de ses coordonnées': { const P = sommets(...N.slice(-6, -3)); return Object.entries(P).map(([n, p]) => ({ a: [`$${n}$`, `Le point $${n}$`], m: `Le point $${n}$ a pour coordonnées $(${p.join('\\,;\\,')})$. Avance le long de $[AB]$, puis de $[AD]$, puis monte : où arrives-tu ?` })); }
        case 'Patron d\'un cône : longueur de l\'arc': return E([2 * PI * b, 'C\'est le tour d\'un cercle entier de rayon la génératrice. L\'arc du secteur s\'enroule autour de la base du cône.'], [PI * a, 'C\'est la moitié du tour de la base. Le périmètre d\'un cercle utilise le **diamètre**, ou deux rayons.'], [PI * a * a, 'C\'est l\'aire de la base. L\'arc est une longueur : pense à un périmètre.'], [PI * a * b, 'C\'est l\'aire du secteur. On demande la longueur de son arc.'], [2 * a, 'C\'est le diamètre de la base. L\'arc fait tout le tour de cette base.']);
        case 'Patron d\'un cylindre': return E([PI * a, 'C\'est la moitié du tour de la base. Le périmètre d\'un cercle utilise le **diamètre**, ou deux rayons.'], [PI * a * a, 'C\'est l\'aire de la base. Le côté cherché est une longueur : pense à un périmètre.'], [2 * a, 'C\'est le diamètre de la base. Le rectangle, enroulé, fait tout le tour de cette base.'], [2 * PI * a * b, 'C\'est l\'aire du rectangle. On demande seulement la longueur d\'un côté.'], [2 * PI * b, 'Tu as utilisé la hauteur. Le rectangle s\'enroule autour de la base : c\'est son rayon qui compte.']);
        case 'Aire de la section d\'un pavé droit': {
          const [u, v] = /ABFE/.test(s) ? [a, c] : /BCGF/.test(s) ? [b, c] : [a, b];
          return E([2 * (u + v), 'C\'est le périmètre de la section. On demande son aire.'], ...[a * b, b * c, a * c].map((x) => [x, 'C\'est l\'aire d\'une autre face. Quelles sont les deux arêtes de la face citée dans l\'énoncé ?']), [a * b * c, VOLUME]);
        }
        case 'Volume d\'un solide composé (cube et pyramide)': return E([a ** 3 + a * a * b, POINTU], [a ** 3 + a * a * b / 2, DEMI], [a ** 3, 'C\'est le volume du cube seul. Ajoute celui de la pyramide.'], [a * a * b / 3, 'C\'est le volume de la pyramide seule. Ajoute celui du cube.'], [a * a + a * a * b / 3, 'Pour le cube, tu as calculé l\'aire d\'une face. Son volume est un produit de trois longueurs.'], [3 * a + a * a * b / 3, 'Pour le cube, tu as calculé $3$ fois l\'arête. Son volume est arête $\\times$ arête $\\times$ arête.'], [(a ** 3 + a * a * b) / 3, 'Tu as tout divisé par $3$. Seule la pyramide est pointue : le cube garde son volume entier.']);
        case 'Section d\'un cylindre par un plan contenant l\'axe': case 'Aire de la vue de face d\'un cylindre': return E([a * b, 'Tu as pris le rayon pour largeur. Le rectangle va d\'un bord à l\'autre du cylindre.'], [PI * a * a, 'C\'est l\'aire d\'une base. La figure à étudier contient la hauteur du cylindre.'], [PI * a * a * b, VOLUME], [2 * PI * a * b, 'C\'est l\'aire de la surface courbe, déroulée. Ici, la figure est plate et ne fait pas le tour du cylindre.'], [2 * (2 * a + b), 'C\'est le périmètre du rectangle. On demande son aire.']);
        case 'Section d\'un cylindre perpendiculaire à l\'axe': return E([2 * a, 'Avec ce nombre, tu obtiens le **périmètre** du disque. On demande son aire.'], [a, SANS_CARRE], [a * a * b, VOLUME], [4 * a * a, DIAMETRE], [2 * a * b, 'La section ne contient pas la hauteur. Quelle est sa forme quand le plan est perpendiculaire à l\'axe ?'], [PI * a * a, GARDE_PI]);
        case 'Aire de la vue de face d\'une pyramide': return E([a * b, 'C\'est l\'aire d\'un rectangle. De face, la pyramide finit en pointe : quelle est la forme vue ?'], [a * a * b / 3, VOLUME], [a * a, 'C\'est l\'aire de la base. On la voit de dessus, pas de face.'], [a * b / 3, 'On divise par $3$ pour un volume. Ici, la figure est plate : c\'est un triangle.'], [a * a * b, VOLUME]);
        case 'Aire de la vue de face d\'un cône': return E([a * b / 2, 'Tu as pris le rayon pour base du triangle. De face, on voit la largeur entière du cône.'], [2 * a * b, 'C\'est l\'aire d\'un rectangle. De face, le cône finit en pointe : quelle est la forme vue ?'], [PI * a * a, 'C\'est l\'aire de la base. On la voit de dessus, pas de face.'], [PI * a * a * b / 3, VOLUME]);
        case 'Section d\'un pavé par un plan contenant deux arêtes opposées': return E([a * c, 'C\'est l\'aire de la face $ABFE$. Le rectangle $ACGE$ traverse le pavé : son côté $[AC]$ est une diagonale.'], [b * c, 'C\'est l\'aire de la face $BCGF$. Le rectangle $ACGE$ traverse le pavé : son côté $[AC]$ est une diagonale.'], [(a + b) * c, 'Tu as ajouté $AB$ et $BC$. La diagonale $[AC]$ est plus courte que ce détour : pense au triangle rectangle $ABC$.'], [Math.hypot(a, b), 'C\'est la longueur $AC$. Il reste à calculer l\'aire du rectangle $ACGE$.'], [(a * a + b * b) * c, 'Tu as utilisé $AC^2$. Il manque la racine carrée pour obtenir $AC$.'], [a * b * c, VOLUME], [a * b, 'C\'est l\'aire de la base $ABCD$. La section, elle, est debout.']);
        case 'Contenance d\'un récipient conique': {
          const r = /diamètre/.test(s) ? a / 2 : a, d = /centilitres/.test(s) ? 10 : 1, V = PI * r * r * b / d;
          return E([V, POINTU], [V / 2, DEMI], [4 * V / 3, DIAMETRE], [V / 12, 'Tu as divisé le rayon par $2$. L\'énoncé donne-t-il le rayon ou le diamètre ?'], [r * r * b / 3 / d, 'Il manque le facteur $\\pi$ : la base est un disque.'], [2 * PI * r * b / 3 / d, CARRE], ...(d === 10 ? [[V * 10 / 3, 'C\'est le volume en cm³. Convertis-le : $1$ cL vaut $10$ cm³.'], [V / 30, 'Vérifie la conversion : $1$ cL vaut $10$ cm³.']] : []));
        }
        case 'Section d\'une pyramide parallèle à la base': case 'Section d\'un cône parallèle à la base': {
          const [L, H] = /cône/.test(s) ? [b, a] : [a, b], k = c / H;
          return E([L * (1 - k), DEPUIS_BASE], [L * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande une longueur.'], [L * k ** 3, 'Tu as multiplié par $k^3$, comme pour un volume. On demande une longueur.'], [L, 'C\'est la mesure de la base. Le solide rétrécit quand on monte : la section est plus petite.'], [L - (H - c), 'Tu as enlevé la même longueur à la base et à la hauteur. Dans une réduction, on **multiplie** toutes les longueurs par le même nombre.'], [L / k, 'Tu as divisé par $k$. La section est plus petite que la base : son côté ou son rayon doit diminuer.']);
        }
        case 'Vue de face d\'un solide composé': return E([2 * a * b + 2 * a * c, 'Le cône, vu de face, est un triangle. Son aire est la moitié de celle d\'un rectangle.'], [a * b + a * c / 2, 'Tu as pris le rayon pour largeur. De face, on voit la largeur entière du silo.'], [2 * a * b, 'C\'est le rectangle du bas. Ajoute la partie du haut.'], [a * c, 'C\'est le triangle du haut. Ajoute la partie du bas.'], [2 * a * b + a * c / 2, 'Le rectangle est juste. Pour le triangle, la base est aussi le diamètre du silo.'], [a * b + a * c, 'Le triangle est juste. Pour le rectangle, la largeur est aussi le diamètre du silo.'], [PI * a * a * (b + c / 3), VOLUME]);
        case 'Patron d\'un cône : génératrice et angle du secteur': case 'Patron d\'un cône : angle du secteur': {
          const h = /hauteur/.test(s), g = h ? Math.hypot(a, b) : b;
          return E(...(h ? [[360 * a / b, 'Tu as utilisé la hauteur. Le rayon du secteur est la **génératrice**, à calculer avec le théorème de Pythagore.']] : []), [180 * a / g, 'As-tu pris la bonne mesure pour un tour complet ? Vérifie-la avant de refaire le calcul.'], [360 * (1 - a / g), 'C\'est l\'angle de la partie enlevée du disque. On demande celui du secteur.'], [a / g, 'C\'est la fraction du disque occupée par le secteur. Il reste à la prendre sur un tour complet.'], [g, 'C\'est la génératrice. Il reste à calculer l\'angle du secteur.'], [100 * a / g, 'C\'est un pourcentage du disque. On demande un angle : un tour complet mesure $360^\\circ$.']);
        }
        case 'Problème type brevet : volume de la petite pyramide': {
          const V = a * a * b / 3, k = c / b;
          return E([V, 'C\'est le volume de la grande pyramide. Il reste à trouver celui de la petite, au-dessus de la section.'], [V * k, 'La hauteur est réduite, mais les deux dimensions de la base le sont aussi : le rapport $k$ n\'agit pas qu\'une fois.'], [V * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande un volume.'], [V * (1 - k ** 3), 'C\'est le volume de la partie du bas. On demande celui de la petite pyramide, au sommet.'], [V * (1 - k) ** 3, DEPUIS_BASE], [Math.abs(3 * k - 1) < 1e-9 ? 0 : 3 * V * k ** 3, POINTU]);
        }
        case 'Problème type brevet : montée de l\'eau dans un aquarium': { const V = 4 / 3 * PI * c ** 3; return E([V, 'C\'est le volume de la boule. Cette eau s\'étale sur tout le fond : quelle est l\'épaisseur de la couche ?'], [4 * PI * c * c / (a * b), 'Tu as utilisé l\'aire de la boule. C\'est son volume qui pousse l\'eau.'], [PI * c ** 3 / (a * b), 'Il manque le facteur $\\frac{4}{3}$ dans le volume de la boule.'], [V / (2 * (a + b)), 'Tu as divisé par le périmètre du fond. Il faut son aire.'], [V * 8 / (a * b), DIAMETRE]); }
        case 'Problème type brevet : verre conique rempli en partie': {
          const p = /\\?%/.test(s), k = p ? a / 100 : c / a, V = p ? 100 : b;
          return E([V * k, 'Le volume n\'est pas proportionnel à la hauteur : le verre est plus étroit près de la pointe. L\'eau forme une réduction du cône entier.'], [V * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande un volume.'], [V * (1 - k ** 3), 'C\'est la partie vide du verre. On demande la partie occupée par l\'eau.'], [V * (1 - k), 'Tu as soustrait les hauteurs. Compare plutôt le cône d\'eau et le verre entier : l\'un est une réduction de l\'autre.'], [k ** 3, 'C\'est la fraction du verre occupée par l\'eau. Il reste une étape pour répondre à la question.'], [3 * k * V, 'Le cube d\'un nombre n\'est pas son triple : $k^3 = k \\times k \\times k$.']);
        }
        case 'Problème type brevet : pyramide dans un pavé': case 'Problème type brevet : pyramide dans un cube': { const V = /cubique/.test(s) ? a ** 3 : a * b * c; return E([V / 3, 'C\'est le volume de la pyramide. On demande l\'espace libre **autour** d\'elle.'], [V, 'C\'est le volume de la boîte entière. Il faut enlever celui de la pyramide.'], [V / 2, 'Tu as pris la moitié de la boîte pour la pyramide. Relis la formule du volume d\'un solide pointu.']); }
        case 'Défi : Volume d\'un tronc de cône': return E([2, 'C\'est le volume du petit cône. On demande la partie entre la section et la base.'], [48, 'Tu as utilisé $\\frac{1}{9}$ pour le volume. Ce nombre compare les **aires** : quel est le rapport des longueurs ?'], [6, 'Le nombre $\\frac{1}{9}$ compare les aires, pas les volumes. Et on demande la partie du bas.'], [36, 'Tu as utilisé le rapport des longueurs pour le volume. Un volume dépend de trois longueurs.'], [18, 'Tu as utilisé le rapport des longueurs pour le volume. Et on demande la partie du bas.']);
        case 'Reconnaître un solide à partir de ses vues': return choix([[/cylindre/i, 'De face, un cylindre posé sur sa base montre un rectangle : il ne finit pas en pointe.'], [/pyramide/i, 'De dessus, une pyramide montre sa base, qui a des bords droits.'], [/prisme/i, 'De dessus, un prisme montre une base aux bords droits, pas un disque.'], [/boule|sphère/i, 'Une boule montre un disque de tous les côtés, même de face.'], [/pavé|cube/i, 'Un pavé droit n\'a que des faces rectangulaires : aucune de ses vues n\'est ronde ni pointue.']]);
        case 'Section plane d\'un cylindre (Brevet)': return choix([[/Disque/, 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.'], [/Triangle/, 'C\'est un cône qui donne un triangle. Un cylindre a la même largeur en haut et en bas.'], [/Trapèze/, 'Un trapèze se resserre d\'un côté. Un cylindre a la même largeur en haut et en bas.']]);
        case 'Corriger l\'erreur : réduction et volume': {
          const n = /mi-hauteur/.test(s) ? 2 : 3;
          return E([n === 3 ? 8 * a / 27 : 0, DEPUIS_BASE], [a / n, 'Tu as divisé une seule fois. La hauteur diminue, mais aussi les deux dimensions de la base.'], [a / n ** 2, 'Tu as compté deux dimensions, comme pour une aire. Un volume en a trois.'], [a * (1 - 1 / n ** 3), 'C\'est le volume de la partie du bas. On demande celui de la petite pyramide.'], [n === 2 ? a / 6 : 0, 'Le cube d\'un nombre n\'est pas son triple : $n^3 = n \\times n \\times n$.']);
        }
        case 'Trouver l\'erreur : réduction et volume': return LIGNE;
        default: return [];
      }
    },

    familles_G5() {
      return {
        1: [
          () => { // la section, posée à plat
            const [texte, [large, haut], dessin, aide, raison, ...F] = pick(coupes())(), l = melange(F), n = l.indexOf(F[0]) + 1, B = l.map(([f]) => boite(f));
            const u = Math.min(11, 262 / B.reduce((t, x) => t + x[0], 0), 92 / haut), H = Math.max(...B.map((x) => x[1])) * u + 34; let x = 0, bas = '';
            l.forEach(([f], i) => {
              const [w, t, x0, y0] = B[i], c = x + w * u / 2;
              bas += (f.R ? ellipse(c, H - t * u / 2, f.R[0] * u, f.R[1] * u, COUPE) : polygone(f.P.map(([p, q]) => [x + (p - x0) * u, H - (q - y0) * u]), COUPE)) + T(c, H + 19, String(i + 1), { g: 700 });
              x += w * u + 18;
            });
            return exo({
              title: 'Reconnaître la section, sans déformation', skill: 'Dessiner une section en vraie grandeur',
              statement: `${texte.replace(/, coupé/, ' est coupé')}. La section est en rouge. Quelle figure du bas la montre **sans déformation**, à la même échelle que le solide ?${fig(`En haut : u${texte.slice(1)}. En bas, quatre figures à la même échelle. ${l.map(([f], i) => `Figure ${i + 1} : ${f.dit}`).join('. ')}.`, dessin((x - 18) / 2, u) + bas)}*Écrire seulement son numéro.*`, answer: String(n),
              hint1: 'Un dessin en perspective écrase les figures vues de biais. Imagine que tu poses la tranche rouge à plat, devant toi.', hint2: aide,
              solution: `${raison}\n\nC'est la figure **${n}**.`,
              fautes: [...l.flatMap(([, m], i) => (m ? [{ a: String(i + 1), m }] : [])), { a: /./, m: 'Les figures du bas sont numérotées de $1$ à $4$. Écris seulement l\'un de ces numéros.' }]
            });
          },
          () => { // un patron, un solide
            const u = 21, r = rnd(10, 13) / 10, h = rnd(28, 40) / 10, [a, b, c] = [rnd(28, 36) / 10, rnd(18, 24) / 10, rnd(11, 15) / 10], P = (l) => polygone(l.map(([x, y]) => [x * u, y * u]), PLAT), D = (x, y) => cercle(x * u, y * u, r * u, PLAT), R = (x, y, w, z) => rect(x * u, y * u, w * u, z * u, PLAT), t = 2 * Math.PI * r;
            const part = (x, y, R0, d, f) => [[x, y], ...Array.from({ length: 25 }, (_, i) => { const w = (d + (f - d) * i / 24) * Math.PI / 180; return [x + R0 * Math.cos(w), y + R0 * Math.sin(w)]; })];
            const S = [
              ['Un cylindre', 'Un rectangle et deux disques de même rayon', () => R(0, 0, t, h) + D(t * 0.4, -r) + D(t * 0.6, h + r), 'Le rectangle s\'enroule autour des deux disques, qui deviennent les bases', 'Le patron d\'un cylindre a **deux** disques et un rectangle.'],
              ['Un cône', 'Une part de disque et un disque plus petit', () => { const g = 3 * r + 0.4, w = 180 * r / g; return P(part(0, 0, g, 90 - w, 90 + w)) + D(0, g + r); }, 'La part de disque s\'enroule autour du petit disque et forme une pointe', 'Le patron d\'un cône a un seul disque. Sa surface courbe, déroulée, est une **part de disque**.'],
              ['Un prisme droit à base triangulaire', 'Trois rectangles côte à côte et deux triangles superposables', () => { const [p, q] = [b, 0.45 * b], m = Math.hypot(b / 2, q + 0.5), v = q + 0.5; return R(0, 0, m, h) + R(m, 0, p, h) + R(m + p, 0, m, h) + P([[m, 0], [m + p, 0], [m + p / 2, -v]]) + P([[m, h], [m + p, h], [m + p / 2, h + v]]); }, 'Les deux triangles sont les bases, les trois rectangles relient leurs côtés', 'Un prisme à base triangulaire a deux triangles et **trois** rectangles.'],
              ['Une pyramide à base carrée', 'Un carré et quatre triangles isocèles superposables, un sur chaque côté du carré', () => { const v = b * 1.15; return R(0, 0, b, b) + P([[0, 0], [b, 0], [b / 2, -v]]) + P([[0, b], [b, b], [b / 2, b + v]]) + P([[0, 0], [0, b], [-v, b / 2]]) + P([[b, 0], [b, b], [b + v, b / 2]]); }, 'Les quatre triangles se relèvent et se rejoignent en un point', 'Une pyramide à base carrée a un carré et **quatre** triangles.'],
              ['Une pyramide à base triangulaire', 'Quatre triangles équilatéraux superposables, assemblés en un grand triangle', () => { const l = a * 1.8, v = l * Math.sqrt(3) / 2; return P([[0, 0], [l, 0], [l / 2, -v]]) + ligne([[l / 2, 0], [l / 4, -v / 2], [3 * l / 4, -v / 2], [l / 2, 0]].map(([x, y]) => [x * u, y * u])); }, 'Trois triangles se relèvent autour du quatrième et se rejoignent en un point', 'Une pyramide à base triangulaire n\'a que des triangles : quatre en tout.'],
              ['Un pavé droit', 'Six rectangles, superposables deux à deux', () => R(0, 0, a, b) + R(0, b, a, c) + R(0, b + c, a, b) + R(0, -c, a, c) + R(-c, 0, c, b) + R(a, 0, c, b), 'Les six rectangles sont les six faces', 'Un pavé droit a **six** faces, et toutes sont des rectangles.']
            ], [nom, dit, trace, plie] = pick(S);
            return qcm({
              title: 'Quel solide avec ce patron ?', skill: 'Reconnaître un solide à partir de son patron',
              statement: `Voici le patron d'un solide.${fig(`${dit}.`, trace())}**Quel solide obtient-on en le pliant ?**`, bon: nom, faux: [...tire(S.filter((x) => x[0] !== nom), 4).map((x) => [x[0], x[4]]), ['Une boule', 'Une boule est ronde de tous les côtés : aucune feuille plate ne se plie pour en faire une.']],
              hint1: 'Chaque morceau du patron est une face du solide. Combien y a-t-il de morceaux, et de quelle forme ?', hint2: `Compte : ${dit[0].toLowerCase()}${dit.slice(1)}. Lesquels peuvent servir de base ?`,
              solution: `Le patron est formé de ces morceaux : ${dit[0].toLowerCase()}${dit.slice(1)}.\n\n${plie}.\n\nOn obtient **${nom[0].toLowerCase()}${nom.slice(1)}**.`
            });
          },
          () => { // l'expression du volume d'un objet
            const D = (x) => `$\\dfrac{${x}}{3}$`, [r, h] = [rnd(3, 9), rnd(11, 19)], [a, b] = cherche(() => [rnd(5, 9), rnd(5, 9)], ([x, y]) => x < y);
            const [texte, forme, bon, ...faux] = pick([
              () => [`Une bougie a la forme d'un cône de rayon $${r}$ cm et de hauteur $${h}$ cm`, 'un cône : on calcule l\'aire de la base, un disque, fois la hauteur, puis on divise par $3$', D(`\\pi \\times ${r}^2 \\times ${h}`), [`$\\pi \\times ${r}^2 \\times ${h}$`, POINTU], [D(`2 \\times \\pi \\times ${r} \\times ${h}`), 'Tu as pris le périmètre de la base. Pour un volume, il faut son aire.'], [`$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{2}$`, DEMI], [D(`\\pi \\times ${r} \\times ${h}^2`), HAUTEUR2]],
              () => [`Une boîte de conserve a la forme d'un cylindre de **diamètre** $${2 * r}$ cm et de hauteur $${h}$ cm`, `un cylindre : on calcule l'aire de la base, un disque de rayon $${2 * r} \\div 2 = ${r}$ cm, fois la hauteur`, `$\\pi \\times ${r}^2 \\times ${h}$`, [`$\\pi \\times ${2 * r}^2 \\times ${h}$`, 'Tu as pris le diamètre à la place du rayon. Relis l\'énoncé.'], [`$\\pi \\times ${2 * r} \\times ${h}$`, 'Tu as pris le périmètre de la base : c\'est l\'aire de l\'étiquette qui fait le tour de la boîte.'], [D(`\\pi \\times ${r}^2 \\times ${h}`), DROIT], [`$\\pi \\times ${r} \\times ${h}^2$`, HAUTEUR2]],
              () => [`Un chapiteau a la forme d'une pyramide de hauteur $${a}$ m ; sa base est un carré de $${b}$ m de côté`, 'une pyramide : on calcule l\'aire de la base, un carré, fois la hauteur, puis on divise par $3$', D(`${b}^2 \\times ${a}`), [`$${b}^2 \\times ${a}$`, POINTU], [D(`4 \\times ${b} \\times ${a}`), 'Tu as pris le périmètre de la base. Pour un volume, il faut son aire.'], [`$\\dfrac{${b}^2 \\times ${a}}{2}$`, DEMI], [D(`${b} \\times ${a}^2`), 'Tu as mis la hauteur au carré. C\'est le côté de la base qui est au carré.']],
              () => [`Un morceau de fromage a la forme d'un prisme droit de hauteur $${h}$ cm ; sa base est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm`, 'un prisme droit : on calcule l\'aire de la base, un triangle rectangle, fois la hauteur', `$\\dfrac{${a} \\times ${b}}{2} \\times ${h}$`, [`$${a} \\times ${b} \\times ${h}$`, 'C\'est le volume d\'un pavé droit. L\'aire d\'un triangle rectangle est plus petite que celle du rectangle.'], [D(`${a} \\times ${b} \\times ${h}`), DROIT], [`$\\dfrac{${a} + ${b}}{2} \\times ${h}$`, 'Tu as additionné les côtés de la base. L\'aire d\'un triangle rectangle utilise leur produit.'], [`$\\dfrac{${a} \\times ${b}}{2} + ${h}$`, 'Tu as ajouté la hauteur. Un volume est un produit : aire de la base **fois** hauteur.']]
            ])();
            return qcm({
              title: 'Choisir le calcul d\'un volume', skill: 'Choisir la bonne formule de volume', statement: `${texte}. **Quel calcul donne son volume, en $\\text{${/chapiteau/.test(texte) ? 'm' : 'cm'}}^3$ ?**`, bon, faux,
              hint1: 'Le solide finit-il en pointe, ou garde-t-il la même largeur jusqu\'en haut ?', hint2: 'Commence par l\'aire de la base : quelle est sa forme, et quelle longueur de l\'énoncé faut-il utiliser ?',
              solution: `C'est ${forme}.\n\nLe bon calcul est ${bon}.`
            });
          }
        ],
        2: [
          () => { // des coupes, vrai ou faux
            const r = rnd(3, 6), h = 2 * rnd(r + 1, r + 4), c = 2 * rnd(3, 6), maj = (p) => `${p[0].toUpperCase()}${p.slice(1)}.`, V = (t, p) => ({ t, v: true, p: maj(p) }), F = (t, p) => ({ t, v: false, p: maj(p) });
            const [solide, paires, aide] = pick([
              [`un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm`, [
                [V(`Un plan parallèle aux bases donne un disque de rayon $${r}$ cm.`, 'la largeur du cylindre est la même à toutes les hauteurs'), F('Plus le plan parallèle aux bases est haut, plus le disque obtenu est petit.', 'un cylindre ne rétrécit pas : tous ces disques sont superposables')],
                [V(`Un plan qui contient l'axe donne un rectangle de $${2 * r}$ cm sur $${h}$ cm.`, 'il traverse les bases selon un diamètre'), F(`Un plan qui contient l'axe donne un rectangle de $${r}$ cm sur $${h}$ cm.`, `il traverse les bases selon un diamètre, soit $${2 * r}$ cm`)],
                [V('Un plan parallèle à l\'axe, mais qui ne le contient pas, donne un rectangle.', 'deux côtés sont des hauteurs du cylindre, les deux autres traversent les bases'), F(`Tous les plans parallèles à l'axe donnent un rectangle de largeur $${2 * r}$ cm.`, 'plus le plan est loin de l\'axe, plus le rectangle est étroit')],
                [V('En coupant parallèlement aux bases, on obtient deux cylindres.', 'chaque morceau a deux bases superposables et parallèles'), F('En coupant par un plan qui contient l\'axe, on obtient deux cylindres.', 'chaque morceau est un demi-cylindre : ses bases sont des demi-disques')],
                [F('Un plan parallèle à l\'axe peut donner un triangle.', 'la section a deux côtés parallèles : les hauteurs du cylindre')]
              ], 'La largeur d\'un cylindre change-t-elle avec la hauteur ? Et quand le plan s\'éloigne de l\'axe ?'],
              [`un cône de rayon $${r}$ cm et de hauteur $${h}$ cm`, [
                [V('Un plan parallèle à la base donne un disque plus petit que la base.', 'le cône rétrécit quand on monte'), F(`Un plan parallèle à la base donne toujours un disque de rayon $${r}$ cm.`, 'le cône rétrécit quand on monte')],
                [V(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un disque de rayon $${nb(r / 2)}$ cm.`, 'à la moitié de la hauteur, le rapport de réduction est $\\frac{1}{2}$')],
                [V(`Un plan qui contient l'axe donne un triangle dont un côté mesure $${2 * r}$ cm.`, 'ce côté est un diamètre de la base'), F(`Un plan qui contient l'axe donne un triangle de base $${r}$ cm.`, `la base de ce triangle est un diamètre : $${2 * r}$ cm`)],
                [V('En coupant parallèlement à la base, le morceau du haut est un cône.', 'c\'est une réduction du cône entier'), F('En coupant parallèlement à la base, le morceau du bas est un cône.', 'il n\'a plus de pointe : c\'est un tronc de cône')],
                [F('Un plan qui contient l\'axe donne un rectangle.', 'il passe par le sommet : la section a une pointe')]
              ], 'Le cône rétrécit régulièrement jusqu\'à sa pointe. Que devient alors un disque coupé plus haut ?'],
              [`une pyramide de hauteur $${h}$ cm, dont la base est un carré de $${c}$ cm de côté`, [
                [V('Un plan parallèle à la base donne un carré.', 'la section est une réduction de la base'), F('Un plan parallèle à la base donne un triangle.', 'la section a la forme de la base, un carré')],
                [V(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un carré de $${c / 2}$ cm de côté.`, 'à la moitié de la hauteur, le rapport de réduction est $\\frac{1}{2}$'), F(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un carré de $${c}$ cm de côté.`, 'la pyramide rétrécit quand on monte')],
                [V('En coupant parallèlement à la base, le morceau du haut est une pyramide.', 'c\'est une réduction de la pyramide entière'), F('En coupant parallèlement à la base, le morceau du bas est une pyramide.', 'il n\'a plus de pointe : c\'est un tronc de pyramide')],
                [V('Un plan qui passe par le sommet et par une diagonale de la base donne un triangle.', 'deux côtés sont des arêtes de la pyramide, le troisième est la diagonale'), F('Un plan qui passe par le sommet et par une diagonale de la base donne un carré.', 'il coupe la pyramide selon deux arêtes qui se rejoignent au sommet : c\'est un triangle')],
                [F(`À $${h / 2}$ cm du sommet, l'aire de la section est la moitié de celle de la base.`, 'les longueurs sont divisées par $2$, donc l\'aire est divisée par $4$')]
              ], 'La pyramide rétrécit régulièrement jusqu\'à sa pointe. Que devient alors un carré coupé plus haut ?']
            ]);
            return multi({
              titre: 'Des coupes, vrai ou faux', competence: 'Prévoir la section d\'un solide', sujet: `On coupe ${solide}.`,
              propositions: cherche(() => paires.map((l) => pick(l)), (l) => { const v = l.filter((p) => p.v).length; return v > 1 && v < 4; }), indice: 'Fais un croquis du solide pour chaque proposition, et trace le plan.', indice2: aide
            });
          },
          () => { // le rapport, lu sur une figure
            const [H, d] = cherche(() => [rnd(9, 24), rnd(3, 18)], ([x, y]) => y < x - 1 && 2 * y !== x && y / x > 0.24 && y / x < 0.81 && y > 2), k = d / H, e = H - d, total = pick([true, false]), conique = pick([true, false]);
            return exo({
              title: 'Le rapport d\'une réduction, sur une figure', skill: 'Calculer un rapport de réduction',
              statement: `On coupe ${conique ? 'un cône' : 'une pyramide'} par un plan parallèle à la base. La section est en rouge.${fig(`${conique ? 'Un cône coupé' : 'Une pyramide coupée'} par un plan parallèle à la base. ${total ? `Hauteur totale, de la base au sommet : ${H} cm.` : `Distance du sommet à la section : ${d} cm.`} Distance de la section à la base : ${e} cm.`,
                reduction(conique, k, total ? `${H} cm` : '', total ? '' : `${d} cm`, `${e} cm`))}${conique ? 'Le petit cône' : 'La petite pyramide'}, en haut, est une réduction ${conique ? 'du grand' : 'de la grande'}. **Quel est le rapport de cette réduction ?** *Donner une fraction irréductible.*`,
              answer: rep(d, H),
              hint1: 'Compare deux hauteurs qui partent toutes les deux du **sommet**.', hint2: total ? `Calcule d'abord la distance du sommet à la section : $${H} - ${e}$.` : `Calcule d'abord la hauteur totale : $${d} + ${e}$.`,
              solution: `Le rapport est le quotient de la hauteur ${conique ? 'du petit cône' : 'de la petite pyramide'} par celle ${conique ? 'du grand' : 'de la grande'}.\n\n${total ? `Du sommet à la section, il y a $${H} - ${e} = ${d}$ cm. La hauteur totale est $${H}$ cm.` : `Du sommet à la section, il y a $${d}$ cm. La hauteur totale est $${d} + ${e} = ${H}$ cm.`}\n\n$$k = \\dfrac{${d}}{${H}}${fr(d, H) === `\\dfrac{${d}}{${H}}` ? '' : ` = ${fr(d, H)}`}$$\n\nLe rapport de la réduction est $${fr(d, H)}$.`,
              fautes: [{ a: [rep(e, H)], m: DEPUIS_BASE }, { a: [rep(d, e)], m: `Tu as comparé les deux morceaux de la hauteur. Le grand solide va du sommet à la base : quelle est sa hauteur ?` }, { a: [rep(e, d)], m: 'Tu as comparé les deux morceaux de la hauteur. Compare plutôt la hauteur du petit solide à celle du grand.' }, { a: /./, m: 'Cherche deux nombres : la hauteur du petit solide, puis celle du grand. Le rapport est inférieur à $1$, car c\'est une réduction.' }]
            });
          },
          () => { // un drone repéré par ses distances aux murs
            const D = [rnd(20, 40), rnd(12, 19), rnd(7, 11)], [m, loin] = cherche(() => [[rnd(3, 15), rnd(2, 9), rnd(2, 5)], [0, 1, 2].map(() => rnd(0, 1))], ([x, l]) => l.includes(1) && x.every((d, i) => 2 * d !== D[i] && D[i] - d > 0) && new Set([...x, ...x.map((d, i) => D[i] - d)]).size === 6), R = m.map((d, i) => (loin[i] ? D[i] - d : d)), p = prenom();
            const P = espace(0, 0, 21), S = sommets(9, 5, 4), lieux = [['du mur de gauche, $ADHE$', 'du mur de droite, $BCGF$'], ['du mur de devant, $ABFE$', 'du mur du fond, $DCGH$'], ['au-dessus du sol', 'au-dessous du plafond']].map((l, i) => l[loin[i]]), ecrit = (l) => `(${l.join(';')})`, latex = (l) => `$(${l.join('\\,;\\,')})$`;
            const nomme = Object.entries(S).map(([n, [x, y, z]]) => { const [X, Y] = P(x, z, y); return T(X + ({ D: 12, F: -12 }[n] || (x ? 11 : -11)), Y + ({ D: -6, F: 17 }[n] || (z ? -3 : 12)), n, { g: 700, h: 1 }); }).join(''), axes = ['en largeur', 'en profondeur', 'en hauteur'], cote = ['AB', 'AD', 'AE'];
            return exo({
              title: 'Un drone dans un hangar', skill: 'Se repérer dans un pavé droit',
              statement: `Un hangar a la forme du pavé droit $ABCDEFGH$ : $AB = ${D[0]}$ m, $AD = ${D[1]}$ m et $AE = ${D[2]}$ m.${fig(`Hangar en forme de pavé droit ABCDEFGH. AB = ${D[0]} m, AD = ${D[1]} m, AE = ${D[2]} m. Le sol est ABCD, le plafond est EFGH. A est en bas à gauche, devant.`, pave(P, 9, 4, 5) + nomme + point(P(0, 0, 0), C.vert))}Le drone ${p.de} est à $${m[0]}$ m ${lieux[0]}, à $${m[1]}$ m ${lieux[1]}, et à $${m[2]}$ m ${lieux[2]}.\n\n**Quelles sont ses coordonnées dans le repère d'origine $A$ ?** *L'abscisse se lit sur $[AB]$, l'ordonnée sur $[AD]$, l'altitude sur $[AE]$, en mètres. Écrire $(x\\,;\\,y\\,;\\,z)$.*`,
              answer: ecrit(R),
              hint1: 'Une coordonnée se compte **à partir de $A$**. Quelles distances de l\'énoncé partent d\'un mur, ou du sol, qui contient $A$ ?', hint2: `Pour ${loin.reduce((s, x) => s + x, 0) > 1 ? 'les distances comptées' : 'la distance comptée'} depuis l'autre côté du hangar, soustrais : dimension du hangar $-$ distance.`,
              solution: `On cherche chaque coordonnée en partant de $A$.\n\n${R.map((x, i) => `- ${['Abscisse', 'Ordonnée', 'Altitude'][i]}, le long de $[${cote[i]}]$ : ${loin[i] ? `la distance est comptée depuis l'autre côté, donc $${D[i]} - ${m[i]} = ${x}$.` : `la distance part du côté de $A$, donc $${x}$.`}`).join('\n')}\n\nLe drone a pour coordonnées ${latex(R)}.`,
              fautes: [{ a: ecrit(m), m: 'Tu as recopié les distances. Certaines sont comptées depuis le côté opposé à $A$ : il faut alors soustraire.' }, { a: ecrit(m.map((d, i) => D[i] - d)), m: 'Tu as peut-être soustrait partout. Quand la distance part d\'un côté qui contient $A$, on la garde.' }].filter((f) => f.a !== ecrit(R))
                .concat([0, 1, 2].map((i) => ({ a: ecrit(R.map((x, j) => (j === i ? D[i] - x : x))), m: `Vérifie la position ${axes[i]} : de quel côté du hangar cette distance est-elle comptée ? Et de quel côté est $A$ ?` })).filter((f) => f.a !== ecrit(m) && f.a !== ecrit(m.map((d, j) => D[j] - d))))
            });
          }
        ],
        3: [
          () => { // une planche dans un rondin : Pythagore dans le disque
            const [d, m, r] = cherche(() => { const [x, y, z] = pick([[7, 24, 25], [8, 15, 17], [20, 21, 29], [12, 16, 20], [10, 24, 26], [18, 24, 30], [9, 12, 15], [15, 20, 25]]); return pick([[x, y, z], [y, x, z]]); }, ([x, y]) => y > 8), h = 10 * Math.round(r / 3.4), large = pick([true, false]), u = 46 / r, w = 2 * m, z = 78 / r, S = [-m * z, -d * z];
            const face = cercle(0, 0, 78, PLAT) + L(-m * z, -d * z, m * z, -d * z, { c: C.rouge, w: 3 }) + L(0, 0, 0, -d * z, { c: C.vert, w: 2 }) + L(0, 0, S[0], S[1]) + point([0, 0]) + T(0, 19, 'O', GRAS) + T(8, -d * z / 2 + 5, `${d} cm`, { c: C.vert, g: 700, h: 1, a: 'start' }) + T(0, d > 0.6 * r ? -88 : -d * z - 9, `${w} cm`, { c: C.rouge, g: 700, h: 1 }) + T(S[0] / 2 - 34 * d / r, S[1] / 2 + 14 * m / r + 5, `${r} cm`, { h: 1 });
            return exo({
              title: 'Une planche dans un rondin', skill: 'Calculer les dimensions d\'une section de cylindre',
              statement: `Un rondin de bois est un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm. On le scie de haut en bas, parallèlement à son axe${large ? `, à $${d}$ cm de cet axe` : ''}.${fig(`Rondin en forme de cylindre, posé sur une base. La section, en rouge, est parallèle à l'axe et passe à côté de lui.`, cylindre(0, 0, r * u, h * u, polygone(bande(r, h, d / r).map(([x, y]) => [x * u, -y * u]), COUPE)))}La section est un rectangle${large ? '' : ` de $${w}$ cm de large et de $${h}$ cm de haut`}. **${large ? 'Quelle est la largeur de ce rectangle, en cm' : 'À quelle distance de l\'axe a-t-on scié, en cm'} ?**`, answer: String(large ? w : d),
              hint1: 'Regarde le rondin de dessus : dessine la base, son centre et le trait de scie.', hint2: `Le centre, une extrémité du trait de scie et le milieu de ce trait forment un triangle rectangle. Son hypoténuse est un rayon : $${r}$ cm.`,
              solution: `On regarde le rondin de dessus : la base est un disque de centre $O$, et le trait de scie est en rouge.${fig(`Disque de rayon ${r} cm. Le trait de scie mesure ${w} cm, à ${d} cm du centre O.`, face)}Le centre, une extrémité du trait et son milieu forment un triangle rectangle d'hypoténuse $${r}$ cm. D'après le théorème de Pythagore :\n\n${large ? `$$\\sqrt{${r}^2 - ${d}^2} = \\sqrt{${m * m}} = ${m}$$\n\nC'est la moitié de la largeur, et $2 \\times ${m} = ${w}$.\n\nLe rectangle mesure $${w}$ cm de large.` : `$$\\sqrt{${r}^2 - ${m}^2} = \\sqrt{${d * d}} = ${d}$$\n\nOn a utilisé la moitié de la largeur : $${w} \\div 2 = ${m}$.\n\nOn a scié à $${d}$ cm de l'axe.`}`,
              fautes: prevues(large ? w : d, large ? [[m, 'C\'est la moitié de la largeur. Le trait de scie dépasse autant de l\'autre côté.'], [2 * r, 'C\'est le diamètre. Le trait de scie passe à côté du centre : il est plus court.'], [2 * (r - d), 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [r - d, 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [2 * Math.hypot(r, d), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [Math.hypot(r, d), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [h, 'C\'est la hauteur du rondin, l\'autre côté du rectangle.']]
                : [[Math.sqrt(Math.max(0, w * w - r * r)), 'Tu as utilisé la largeur entière. Un côté du triangle rectangle va seulement du **milieu** du trait à son extrémité.'], [r - m, 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [Math.hypot(r, m), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [m, 'C\'est la moitié de la largeur. On cherche la distance entre le trait de scie et le centre.'], [2 * d, 'C\'est le double de la distance. On va seulement du centre au trait de scie.']]).concat({ a: /\d/, m: 'Dessine la base vue de dessus. Dans ton triangle rectangle, quel côté est un rayon du rondin ?' })
            });
          },
          () => { // deux vues, un volume
            const [w, h] = [2 * rnd(3, 7), rnd(8, 17)], p = rnd(5, 9), u = Math.min(105 / h, 76 / w), W = w * u, H = h * u, x = W + 58, y = -H / 2, R = w / 2;
            const pointu = polygone([[0, 0], [W, 0], [W / 2, -H]], PLAT), droit = rect(0, -H, W, H, PLAT), rond = cercle(x + W / 2, y, W / 2, PLAT), haut = y - W / 2;
            const [nom, vues, face, dessus, V, calcul, faux] = pick([
              ['un cylindre', 'un rectangle et un disque', droit, rond, Math.PI * R * R * h, `\\pi \\times ${R}^2 \\times ${h}`, [[4 * Math.PI * R * R * h, DIAMETRE], [Math.PI * R * R * h / 3, DROIT], [2 * Math.PI * R * h, 'Tu as multiplié le périmètre du disque par la hauteur. Pour un volume, il faut l\'aire du disque.'], [w * w * h, 'C\'est le volume d\'un pavé droit. De dessus, ce solide est rond.']]],
              ['un cône', 'un triangle et un disque', pointu, rond + point([x + W / 2, y]), Math.PI * R * R * h / 3, `\\dfrac{\\pi \\times ${R}^2 \\times ${h}}{3}`, [[Math.PI * R * R * h, POINTU], [4 * Math.PI * R * R * h / 3, DIAMETRE], [Math.PI * R * R * h / 2, DEMI], [2 * Math.PI * R * h / 3, CARRE], [w * w * h / 3, 'C\'est le volume d\'une pyramide à base carrée. De dessus, ce solide est rond.']]],
              ['une pyramide à base carrée', 'un triangle et un carré avec ses diagonales', pointu, rect(x, haut, W, W, PLAT) + L(x, haut, x + W, haut + W) + L(x + W, haut, x, haut + W), w * w * h / 3, `\\dfrac{${w}^2 \\times ${h}}{3}`, [[w * w * h, POINTU], [w * w * h / 2, DEMI], [4 * w * h / 3, 'Tu as pris le périmètre du carré. Pour un volume, il faut son aire.'], [Math.PI * R * R * h / 3, 'C\'est le volume d\'un cône. De dessus, ce solide a des bords droits.']]],
              ['un prisme droit à base triangulaire', 'un rectangle et un triangle', droit, polygone([[x, y + p * u / 2], [x + W, y + p * u / 2], [x + W / 2, y - p * u / 2]], PLAT) + hauteur(x + W + 13, y - p * u / 2, y + p * u / 2, `${p} cm`), w * p / 2 * h, `\\dfrac{${w} \\times ${p}}{2} \\times ${h}`, [[w * p * h, 'C\'est le volume d\'un pavé droit. De dessus, ce solide est un triangle, plus petit que le rectangle.'], [w * p * h / 3, DROIT], [w * p * h / 6, DROIT], [w * p / 2, BASE], [w * h, 'C\'est l\'aire de la vue de face. Pour un volume, il faut aussi la profondeur du solide.']]]
            ]), v = Math.round(V), bas = Math.max(0, y + W / 2) + 22, g = T(W / 2, 20, `${w} cm`, { h: 1 });
            return exo({
              title: 'Deux vues, un volume', skill: 'Reconnaître un solide d\'après ses vues et calculer son volume',
              statement: `Un solide est posé sur une table. Voici ce qu'on voit de face, puis de dessus.${fig(`Vue de face : ${vues.split(' et ')[0]} de ${w} cm de large et de ${h} cm de haut. Vue de dessus : ${vues.split(' et ').slice(1).join(' et ')}${/prisme/.test(nom) ? `, de base ${w} cm et de hauteur ${p} cm` : `, de ${w} cm de large`}.`, face + hauteur(-13, -H, 0, `${h} cm`, -1) + g + dessus + T(W / 2, bas + 22, 'de face', GRAS) + T(x + W / 2, bas + 22, 'de dessus', GRAS))}**Quel est son volume, en $\\text{cm}^3$, arrondi à l'unité si besoin ?**`, answer: String(v),
              hint1: 'De dessus, on voit la base. De face, on voit si le solide finit en pointe. Quel est ce solide ?', hint2: /cy|cô/.test(nom) ? `La base est un disque. Sur les deux vues, $${w}$ cm est la largeur entière : quel est le rayon ?` : 'Calcule d\'abord l\'aire de la base, celle qu\'on voit de dessus. La hauteur se lit sur la vue de face.',
              solution: `Ces deux vues, ${vues}, sont celles d'**${nom}**.${/cy|cô/.test(nom) ? ` La base a un diamètre de $${w}$ cm, donc un rayon de $${R}$ cm.` : ''}\n\n$$${calcul} ${Math.abs(V - v) < 1e-9 ? '=' : '\\approx'} ${nb(v)}$$\n\nLe volume du solide est ${Math.abs(V - v) < 1e-9 ? 'de' : 'd\'environ'} $${nb(v)}$ cm³.`,
              fautes: prevues(v, faux)
            });
          },
          () => { // le même jus, une autre base
            const [a, b, H, n] = cherche(() => [rnd(5, 7), rnd(8, 10), pick([16, 18, 20, 24, 25]), rnd(5, 19)], ([a, b, H, n]) => n > 0.3 * H && n < 0.8 * H && 2 * n !== H && 10 * a * n % H === 0 && a * n / H !== H - n && a * n / H !== a - 1), x = a * n / H, u = Math.min(7, 196 / (1.44 * b + H)), P = espace(0, 0, u), Q = espace(b * u + 66, 0, u), O = { fond: C.orange, f: 0.3, c: C.orange, w: 1.5 };
            const jus = (P, l, y, p) => polygone([P(0, 0, 0), P(l, 0, 0), P(l, 0, p), P(l, y, p), P(l, y, 0), P(0, y, 0)], Object.assign({}, O, { w: 0 })) + polygone([P(0, y, 0), P(l, y, 0), P(l, y, p), P(0, y, p)], O);
            return exo({
              title: 'La brique couchée', skill: 'Utiliser la conservation d\'un volume',
              statement: `Une brique de jus, bien fermée, est un pavé droit de $${b}$ cm sur $${a}$ cm à la base et de $${H}$ cm de haut. Debout, le jus monte à $${n}$ cm. On couche la brique sur sa plus grande face.${fig(`À gauche, la brique debout : base de ${b} cm sur ${a} cm, hauteur ${H} cm, jus à ${n} cm. À droite, la même brique couchée sur sa plus grande face ; la hauteur du jus est inconnue.`, pave(P, b, H, a, jus(P, b, n, a)) + hauteur(-12, -n * u, 0, `${n} cm`, -1) + T(b * u / 2, 20, `${b} cm`) + pave(Q, H, a, b, jus(Q, H, x, b)) + hauteur(b * u + 54, -x * u, 0, '?', -1) + T(b * u + 66 + H * u / 2, 20, `${H} cm`))}**À quelle hauteur monte maintenant le jus, en cm ?**`, answer: rep(x),
              hint1: 'Qu\'est-ce qui ne change pas quand on couche la brique ?', hint2: `Calcule le volume de jus. Une fois la brique couchée, ce jus forme un pavé droit dont la base mesure $${H}$ cm sur $${b}$ cm.`,
              solution: `Le volume de jus ne change pas. Debout, le jus est un pavé droit :\n\n$$${b} \\times ${a} \\times ${n} = ${nb(a * b * n)}\\text{ cm}^3$$\n\nCouchée, la brique repose sur sa plus grande face, d'aire $${H} \\times ${b} = ${H * b}$ cm². On cherche donc le nombre qui, multiplié par $${H * b}$, donne $${nb(a * b * n)}$ :\n\n$$${nb(a * b * n)} \\div ${H * b} = ${nb(x)}$$\n\nLe jus monte à $${nb(x)}$ cm.`,
              fautes: prevues(x, [[n, 'C\'est la hauteur quand la brique est debout. Couchée, le jus s\'étale sur une base plus grande.'], [b * n / H, `Tu as posé la brique sur une autre face. La plus grande face mesure $${H}$ cm sur $${b}$ cm.`], [a - x, 'C\'est l\'épaisseur d\'air au-dessus du jus. On demande la hauteur du jus.'], [a * b * n, 'C\'est le volume du jus. Il reste à trouver sa hauteur sur la nouvelle base.'], [H - n, 'C\'est la hauteur d\'air quand la brique est debout. Pars plutôt du volume de jus, qui ne change pas.'], [a, 'C\'est la hauteur de la brique couchée. Le jus ne la remplit pas entièrement.']]).concat({ a: /\d/, m: 'Calcule le volume de jus, puis divise-le par l\'aire de la face posée sur la table.' })
            });
          }
        ],
        4: [
          () => { // la pyramide en chantier
            const m = pick([1, 2, 3, 4, 6, 7, 8]), H = 10 * rnd(3, 14), h = H * m / 10, k = (10 - m) / 10, v = Math.round(1000 * (1 - k ** 3)) / 10, petit = Math.round(1000 * k ** 3) / 10;
            return exo({
              title: 'Le chantier de la pyramide', skill: 'Utiliser une réduction pour calculer une proportion',
              statement: `On construit une pyramide pleine, couche après couche. Terminée, elle mesurera $${H}$ m de haut. Aujourd'hui, le chantier atteint $${h}$ m.${fig(`Pyramide de ${H} m de haut. Le plan rouge, parallèle à la base, est à ${h} m au-dessus de la base.`, reduction(false, k, `${H} m`, '', `${h} m`))}**Quel pourcentage du volume total est déjà construit ?**`, answer: rep(v),
              hint1: 'Regarde ce qui **manque** : quelle est la forme de la partie qui reste à construire ?', hint2: `La partie manquante est une pyramide de $${H} - ${h} = ${H - h}$ m de haut. C'est une réduction de la pyramide entière : quel est son rapport ?`,
              solution: `La partie qui manque est une petite pyramide, réduction de la pyramide entière. Sa hauteur est $${H} - ${h} = ${H - h}$ m, donc :\n\n$$k = \\dfrac{${H - h}}{${H}} = ${nb(k)}$$\n\nSon volume est celui de la pyramide entière multiplié par $k^3 = ${nb(k)}^3 = ${nb(Math.round(1e3 * k ** 3) / 1e3)}$. Il manque donc $${nb(petit)}\\,\\%$ du volume.\n\n$$100 - ${nb(petit)} = ${nb(v)}$$\n\nLe chantier a déjà utilisé $${nb(v)}\\,\\%$ du volume total${m < 5 ? ` : bien plus que $${10 * m}\\,\\%$, car le bas est la partie la plus large` : ''}.`,
              fautes: prevues(v, [[k, 'C\'est le rapport de la réduction. On demande un pourcentage du volume.'], [10 * m, 'Le volume n\'est pas proportionnel à la hauteur : les couches du bas sont bien plus larges que celles du haut.'], [petit, 'C\'est la partie qui reste à construire. On demande celle qui est déjà faite.'], [100 * (1 - k * k), 'Tu as utilisé $k^2$, comme pour une aire. On compare des volumes.'], [100 * (m / 10) ** 3, 'La partie construite n\'est pas une pyramide : elle n\'a pas de pointe. Laquelle des deux parties est une réduction ?'], [100 * k, 'C\'est la part de la hauteur qui reste à construire. On demande une part du volume déjà fait.'], [v / 100, 'C\'est la proportion écrite en nombre décimal. On demande un pourcentage.']]).concat({ a: /\d/, m: 'Travaille sur la partie qui manque : c\'est elle qui est une réduction de la pyramide entière.' })
            });
          },
          () => { // la graduation d'un récipient conique
            const c = pick([2, 3, 4, 6, 7, 8, 9]), H = pick([20, 30, 40, 50]), v = c ** 3, y = H * c / 10, k = c / 10, [a, h] = [66, 165];
            return exo({
              title: 'Placer une graduation', skill: 'Retrouver un rapport de réduction à partir des volumes',
              statement: `Un récipient a la forme d'un cône, pointe en bas, de $${H}$ cm de haut. Plein, il contient $1\\,000$ mL. On veut tracer dessus le trait « $${v}$ mL ».${fig(`Récipient conique, pointe en bas, de ${H} cm de haut, rempli en partie. La hauteur du liquide, depuis la pointe, est inconnue.`, polygone([[0, 0], [k * a, -k * h], [-k * a, -k * h]], { fond: C.orange, f: 0.3, w: 0 }) + ellipse(0, -k * h, k * a, 0.25 * k * a, { fond: C.orange, f: 0.35, c: C.orange, w: 1.8 }) + ellipse(0, -h, a, 0.25 * a, PLAT) + ligne([[-a, -h], [0, 0], [a, -h]]) + hauteur(-a - 18, -h, 0, `${H} cm`, -1) + hauteur(a + 18, -k * h, 0, '?'))}**À quelle hauteur, mesurée depuis la pointe, faut-il le tracer, en cm ?**`, answer: rep(y),
              hint1: 'Le liquide forme un petit cône, réduction du récipient. Quel lien y a-t-il entre le rapport $k$ et les volumes ?', hint2: `Les volumes sont multipliés par $k^3$, donc $k^3 = \\dfrac{${v}}{1\\,000}$. Cherche le nombre $k$ en essayant $0{,}1$, puis $0{,}2$, et ainsi de suite.`,
              solution: `Le liquide forme un cône, réduction du récipient. Soit $k$ le rapport de cette réduction. Les volumes sont multipliés par $k^3$ :\n\n$$k^3 = \\dfrac{${v}}{1\\,000} = ${nb(v / 1000)}$$\n\nOr $${nb(k)} \\times ${nb(k)} \\times ${nb(k)} = ${nb(v / 1000)}$, donc $k = ${nb(k)}$.\n\nLes hauteurs sont multipliées par $k$ : $${H} \\times ${nb(k)} = ${nb(y)}$.\n\nIl faut tracer le trait à $${nb(y)}$ cm de la pointe.`,
              fautes: prevues(y, [[k, 'C\'est le rapport de la réduction. Il reste à calculer une hauteur.'], [H * v / 1000, 'Tu as fait comme si la hauteur était proportionnelle au volume. Le récipient est étroit près de la pointe : le liquide y monte plus vite.'], [H - y, 'C\'est la distance entre le trait et le bord du haut. On mesure depuis la pointe.'], [H * Math.sqrt(v / 1000), 'Tu as cherché un nombre dont le **carré** convient. Pour des volumes, c\'est le cube.'], [H * v / 3000, 'Diviser par $3$ ne défait pas un cube. Cherche le nombre qui, multiplié trois fois par lui-même, convient.']]).concat({ a: /\d/, m: 'Cherche d\'abord le rapport $k$ entre le cône de liquide et le récipient. Son cube est le quotient des volumes.' })
            });
          },
          () => { // la même feuille, roulée de deux façons
            const vol = (t, h) => t * t * h / (4 * Math.PI), [A, B] = cherche(() => [rnd(24, 40), rnd(14, 30)], ([x, y]) => { const f = vol(x, y) % 1; return x - y > 5 && Math.abs(f - 0.5) > 0.1; }), V = vol(A, B), v = Math.round(V), R = A / (2 * Math.PI), q = B / (2 * Math.PI), u = 3.4, x = 125;
            return exo({
              title: 'Deux tubes avec la même feuille', skill: 'Comparer les volumes de deux cylindres',
              statement: `On roule une feuille de $${A}$ cm sur $${B}$ cm, bord contre bord, pour faire un tube. Il y a deux façons de la rouler.${fig(`Deux tubes obtenus avec la même feuille. Le premier a une hauteur de ${B} cm, le second une hauteur de ${A} cm.`, cylindre(0, 0, R * u, B * u) + hauteur(R * u + 13, -B * u, 0, `${B} cm`) + cylindre(x, 0, q * u, A * u) + hauteur(x + q * u + 13, -A * u, 0, `${A} cm`))}On ferme chaque tube par deux disques. **Quel est le volume du plus grand des deux cylindres ?** *En $\\text{cm}^3$, arrondi à l'unité. Utiliser la touche $\\pi$ et n'arrondir qu'à la fin.*`, answer: String(v),
              hint1: 'Quand on roule la feuille, un de ses côtés devient la hauteur du tube. Que devient l\'autre côté ?', hint2: `L'autre côté fait le tour de la base : c'est son périmètre, $2 \\times \\pi \\times r$. Calcule le rayon de chaque tube, puis compare les deux volumes.`,
              solution: `Un côté de la feuille est la hauteur du tube. L'autre est le périmètre $2 \\times \\pi \\times r$ de sa base, donc $r$ est égal à ce côté divisé par $2\\pi$.\n\n- Tube de $${B}$ cm de haut : $r = \\dfrac{${A}}{2\\pi} \\approx ${nb(+R.toFixed(2))}$ cm, et $\\pi \\times r^2 \\times ${B} \\approx ${nb(v)}$.\n- Tube de $${A}$ cm de haut : $r = \\dfrac{${B}}{2\\pi} \\approx ${nb(+q.toFixed(2))}$ cm, et $\\pi \\times r^2 \\times ${A} \\approx ${nb(Math.round(vol(B, A)))}$.\n\nLe tube le plus bas est le plus large, et son rayon compte deux fois dans le volume. Le plus grand volume est d'environ $${nb(v)}$ cm³.`,
              fautes: prevues(v, [[vol(B, A), 'C\'est le volume de l\'autre tube. Calcule les deux, puis compare-les.'], [Math.PI * A * A * B / 4, 'Tu as pris un côté de la feuille pour diamètre. Roulé, ce côté devient le **tour** de la base.'], [Math.PI * A * A * B, 'Tu as pris un côté de la feuille pour rayon. Roulé, ce côté devient le **tour** de la base.'], [4 * V, 'Tu as divisé le tour de la base par $\\pi$ seulement : cela donne le diamètre, pas le rayon.'], [V / 3, DROIT], [A * B, 'C\'est l\'aire de la feuille. On demande un volume : trouve d\'abord le rayon de chaque tube.']]).concat({ a: /\d/, m: 'Un côté de la feuille est la hauteur, l\'autre est le **périmètre** de la base. Cherche le rayon avec ce périmètre.' })
            });
          },
          () => { // un solide dont on coupe tous les coins
            const [nom, F, A, S] = pick([['un cube', 6, 12, 8], ['une pyramide à base triangulaire', 4, 6, 4], ...[[3, 'triangulaire'], [5, 'pentagonale'], [6, 'hexagonale'], [8, 'octogonale']].map(([n, b]) => [`un prisme droit à base ${b}`, n + 2, 3 * n, 2 * n])]), i = rnd(0, 2), quoi = ['faces', 'arêtes', 'sommets'][i], v = [F + S, A + 3 * S, 3 * S][i];
            const coin = (x, coupe) => { const O = [x, -40], B = [[x - 62, -8], [x + 62, -8], [x, -112]], M = B.map((b) => [O[0] + 0.42 * (b[0] - O[0]), O[1] + 0.42 * (b[1] - O[1])]); return B.map((b, j) => polygone([O, b, [b[0] + B[(j + 1) % 3][0] - x, b[1] + B[(j + 1) % 3][1] + 40], B[(j + 1) % 3]], plein([0.1, 0.22, 0.05][j]))).join('') + B.map((b, j) => trait(coupe ? M[j] : O, b)).join('') + (coupe ? polygone(M, { fond: C.fond, f: 1, w: 0 }) + polygone(M, COUPE) : point(O)); };
            return exo({
              title: 'Couper tous les coins', skill: 'Raisonner sur les faces, les arêtes et les sommets',
              statement: `On coupe **tous** les coins d'${nom}, chacun par un petit plan. Les coupes sont trop petites pour se toucher.${fig('Un coin du solide, avant et après la coupe. Avant : trois arêtes se rejoignent en un sommet. Après : le coin est remplacé par une petite face triangulaire, en rouge.', coin(0, false) + coin(170, true) + T(0, 45, 'avant', GRAS) + T(170, 45, 'après', GRAS))}**Combien ${i === 1 ? 'd\'arêtes' : `de ${quoi}`} le nouveau solide a-t-il ?**`, answer: String(v),
              hint1: `Compte d'abord les faces, les arêtes et les sommets ${nom.startsWith('un ') ? 'du' : 'de la'} ${nom.replace(/^une? /, '')}. Que devient chaque coin ?`, hint2: ['Une face de départ est rognée, mais elle ne disparaît pas. Chaque coin coupé ajoute une face.', 'Une arête de départ est raccourcie, mais elle ne disparaît pas. Combien d\'arêtes chaque petit triangle ajoute-t-il ?', 'Chaque sommet de départ disparaît. Combien de nouveaux sommets le petit triangle apporte-t-il ?'][i],
              solution: `Au départ, le solide a $${F}$ faces, $${A}$ arêtes et $${S}$ sommets. Il a donc $${S}$ coins à couper, et chaque coupe crée un petit triangle.\n\n${[`Les $${F}$ faces de départ restent, même si elles sont rognées. Chaque coin ajoute une face :\n\n$$${F} + ${S} = ${v}$$`, `Les $${A}$ arêtes de départ restent, même si elles sont raccourcies. Chaque petit triangle ajoute $3$ arêtes :\n\n$$${A} + 3 \\times ${S} = ${v}$$`, `Les $${S}$ sommets de départ disparaissent. Chacun est remplacé par les $3$ sommets d'un petit triangle :\n\n$$3 \\times ${S} = ${v}$$`][i]}\n\nLe nouveau solide a $${v}$ ${quoi}.`,
              fautes: prevues(v, [
                [[F, 'C\'est le nombre de faces de départ. Chaque coupe en crée une nouvelle.'], [S, 'Ce sont les petites faces créées par les coupes. Les faces de départ sont toujours là.'], [F + 3 * S, 'Chaque coupe n\'ajoute qu\'une seule face, un triangle.'], [3 * S, 'C\'est le nombre de sommets du nouveau solide. On demande ses faces.'], [A + 3 * S, 'C\'est le nombre d\'arêtes du nouveau solide. On demande ses faces.']],
                [[A, 'C\'est le nombre d\'arêtes de départ. Chaque coupe en crée de nouvelles.'], [3 * S, 'Ce sont les arêtes des petits triangles. Les arêtes de départ, raccourcies, sont toujours là.'], [A + S, 'Chaque coupe crée un triangle : elle ajoute plus d\'une arête.'], [F + S, 'C\'est le nombre de faces du nouveau solide. On demande ses arêtes.'], [A + 6 * S, 'Tu as peut-être compté certaines arêtes deux fois. Combien de côtés chaque petit triangle a-t-il ?']],
                [[S, 'C\'est le nombre de sommets de départ. Chacun est remplacé par un petit triangle.'], [4 * S, 'Tu as gardé les sommets de départ. Ils ont disparu avec les coins.'], [F + S, 'C\'est le nombre de faces du nouveau solide. On demande ses sommets.'], [A + 3 * S, 'C\'est le nombre d\'arêtes du nouveau solide. On demande ses sommets.'], [2 * S, 'Trois arêtes arrivaient à chaque coin : la coupe crée un sommet sur **chacune** d\'elles.']]
              ][i]).concat({ a: /\d/, m: `Vérifie d'abord le solide de départ : combien a-t-il de faces, d'arêtes et de sommets ? Puis suis un seul coin.` })
            });
          }
        ]
      };
    }
  });
})();

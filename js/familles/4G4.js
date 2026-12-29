/**
 * 4G4 (4e, Pyramides, cônes de révolution et volumes) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4G4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, fr, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, polygone, ligne, ellipse, rect, L, T, point, cote, droit, milieu, triangle } = G.atelierFigures;
  const CACHE = { c: C.gris, w: 1.4, d: '5 4' };
  const t = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const rond = (x) => Math.round(x * 1e6) / 1e6;

  const TIERS = 'As-tu pensé au tiers ? $\\mathcal{B} \\times h$ est le volume du solide à deux bases identiques. Un solide en pointe en occupe le tiers.';
  const DIAM = 'Tu as pris le diamètre pour le rayon. Divise-le par $2$ avant de calculer l\'aire du disque.';
  const FAUX_K = 'Tu as multiplié par $k$, comme pour une longueur. Un volume a trois dimensions : chacune est multipliée par $k$.';

  /** Pavé droit : sommets 0 à 3 en bas (avant gauche, avant droit, arrière droit, arrière gauche), 4 à 7 au-dessus */
  const COINS = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]];
  const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [1, 2, 6, 5], [0, 3, 7, 4]];
  const OU = ['du bas', 'du haut', 'de devant', 'du fond', 'de droite', 'de gauche'];
  const paveNu = (P, plus) => polygone([P[0], P[1], P[5], P[4]], { w: 1.8 }) + ligne([P[1], P[2], P[6], P[5]], { w: 1.8 }) + ligne([P[4], P[7], P[6]], { w: 1.8 }) + [[0, 3], [3, 2], [3, 7]].map(([i, j]) => t(P[i], P[j], CACHE)).join('') + (plus || '');

  /** Pyramide à base rectangulaire, avec une arête latérale mesurée */
  const pyramideFig = (n) => {
    const A = [0, 150], B = [150, 150], D = [62, 106], E = [212, 106], O = milieu(A, E), S = [O[0], 0];
    return fig(`Pyramide à base rectangulaire, dessinée en perspective. Côtés de la base : ${n.L} et ${n.l}. Hauteur, en pointillés, du sommet au centre de la base : ${n.h}. Arête latérale : ${n.a}.`,
      polygone([A, B, E, D], { fond: C.bleu, f: 0.16, w: 0 }) + t(A, D, CACHE) + t(D, E, CACHE) + t(S, D, CACHE) + t(S, O, { c: C.vert, d: '5 4' }) + droit(O, S, milieu(B, E), { c: C.vert }) + t(A, B) + t(B, E) + t(S, A) + t(S, B) + t(S, E, { c: C.orange, w: 2.6 })
      + T(75, 170, n.L) + T(190, 142, n.l, { a: 'start' }) + T(172, 46, n.a, { a: 'start', c: C.orange }) + T(14, 40, n.h, { a: 'end', c: C.vert }) + L(18, 36, O[0] - 3, 52, { c: C.vert, w: 1 }) + (n.noms ? T(A[0] - 10, A[1] + 8, 'A', { g: 700 }) + T(B[0] + 2, B[1] + 19, 'B', { g: 700 }) + T(E[0] + 11, E[1] + 5, 'C', { g: 700 }) + T(D[0] - 9, D[1] - 4, 'D', { g: 700, h: 1 }) + T(S[0], S[1] - 8, 'S', { g: 700 }) + point(O, C.vert) + T(O[0] - 11, O[1] + 14, 'O', { g: 700, c: C.vert, h: 1 }) : ''));
  };

  /** Cône dont les longueurs sont écrites autour du dessin, reliées par un trait fin */
  const coneFig = (n, r, h) => {
    const k = 130 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.28, y = H * 0.55, arc = (z) => Array.from({ length: 31 }, (_, i) => [a * Math.cos(Math.PI * i / 30), H + z * e * Math.sin(Math.PI * i / 30)]);
    return fig(`Cône de révolution${n.r ? `, rayon de la base ${n.r}` : ''}, hauteur ${n.h}, génératrice ${n.g}.`,
      polygone([[0, 0]].concat(arc(1)), { fond: C.bleu, f: 0.14, w: 0 }) + ligne(arc(1)) + ligne(arc(-1), CACHE) + L(0, 0, -a, H) + L(0, 0, a, H, { c: C.orange, w: 2.6 }) + L(0, 0, 0, H, { c: C.vert, d: '5 4' }) + L(0, H, a, H, { c: C.rouge }) + droit([0, H], [0, 0], [a, H], { c: C.vert })
      + L(-a - 14, y, -3, y, { c: C.vert, w: 1 }) + T(-a - 18, y + 5, n.h, { a: 'end', c: C.vert }) + T(a * 0.5 + 14, H * 0.45, n.g, { a: 'start', c: C.orange }) + (n.r ? L(a * 0.55, H + 2, a * 0.7, H + e + 10, { c: C.rouge, w: 1 }) + T(a * 0.7 + 4, H + e + 24, n.r, { c: C.rouge }) : ''));
  };

  /** Rectangle L × l, demi-diagonale d, hauteur h, arête latérale a : a² = h² + d² */
  const RECT = [[8, 6, 5, 12, 13], [16, 12, 10, 24, 26], [12, 9, 7.5, 10, 12.5], [24, 18, 15, 8, 17], [24, 18, 15, 20, 25], [32, 24, 20, 15, 25], [32, 24, 20, 21, 29], [24, 7, 12.5, 30, 32.5], [20, 15, 12.5, 30, 32.5], [12, 9, 7.5, 18, 19.5], [28, 21, 17.5, 42, 45.5], [30, 16, 17, 144, 145], [24, 10, 13, 84, 85], [40, 30, 25, 60, 65], [16, 12, 10, 10.5, 14.5], [48, 14, 25, 60, 65], [36, 27, 22.5, 30, 37.5], [36, 27, 22.5, 12, 25.5]].filter((x) => x[3] <= 60 && x[0] <= 40);
  const RHG = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 5, 13], [7, 24, 25]];
  const POLY = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' };

  Object.assign(G, {
    fautes_4G4(q, o) {
      if (q.fautes && /^Représenter un solide|pyramide dans un cube|^Agrandissement ou|^Patron d'un solide|^Volume d'un cône de rév|sa génératrice|un cône à partir/.test(q.title)) return []; // messages écrits par le générateur
      const enonce = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/cm\}?\^3|cm\}?\^2/g, 'cm');
      const N = o.nombres(enonce), [a, b, c] = N, d = (x, n = 4) => o.decimal(rond(x), n), F = o.fractions(enonce);
      const titre = q.title.replace(/^Défi : /, ''), juste = Number(String(q.answer).replace(',', '.'));
      const rapport = () => { const f = F[F.length - 1]; if (f) return f[0] / f[1]; const m = enonce.match(/k = (\d+)/); return m ? +m[1] : NaN; };
      switch (titre) {
        case 'Se repérer dans un pavé droit': case 'Coordonnées d\'un sommet d\'un pavé droit': {
          const D = (enonce.match(/A[BDE] = (\d+)/g) || []).map((s) => +s.replace(/\D/g, '')), m = String(q.answer).match(/\d+/g).map(Number);
          if (m.length < 3) return [{ a: D.filter((x) => x !== juste).map(String), m: 'Ce nombre ne correspond pas à l\'axe demandé, ou bien le point ne s\'en éloigne pas. L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$, l\'altitude le long de $(AE)$.' },
            { a: '0', m: 'Pour aller de $A$ à ce point, il faut se déplacer le long de l\'axe demandé. Suis les arêtes avec le doigt.' }];
          const [x, y, z] = m;
          return [{ a: [[x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]].map((l) => `(${l.join(';')})`), m: 'Les trois nombres sont bons, mais pas leur ordre : l\'abscisse le long de $(AB)$, l\'ordonnée le long de $(AD)$, puis l\'altitude le long de $(AE)$.' },
            { a: `(${D.join(';')})`, m: 'Ce sont les coordonnées de $G$, le sommet opposé à $A$. Pour ce point, on ne se déplace pas le long de tous les axes.' }];
        }
        case 'Milieu ou centre dans un pavé droit': {
          const D = (enonce.match(/A[BDE] = (\d+)/g) || []).map((s) => +s.replace(/\D/g, ''));
          const [x, y, z] = String(q.answer).replace(/[()]/g, '').split(';').map((s) => +s.replace(',', '.'));
          return [{ a: `(${D.map((v) => d(v / 2)).join(';')})`, m: 'Tu as pris la moitié des trois dimensions : c\'est le centre du pavé. Regarde où est placé le point demandé.' },
            { a: [[x, z, y], [y, x, z], [z, y, x]].map((l) => `(${l.map((v) => d(v)).join(';')})`), m: 'Les trois nombres sont bons, mais pas leur ordre : abscisse, ordonnée, puis altitude.' },
            { a: `(${D.join(';')})`, m: 'Ce sont les coordonnées de $G$. Pour un milieu, on fait la moyenne des coordonnées des deux extrémités.' }];
        }
        case 'Volume d\'une pyramide connaissant l\'aire de sa base':
          return [{ a: d(a * b), m: TIERS }, { a: d(a * b / 2), m: 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Pour le volume d\'une pyramide, on divise par $3$.' },
            { a: d(a * a * b / 3), m: `Tu as élevé $${a}$ au carré, mais c'est déjà l'aire de la base, en cm².` }];
        case 'Décrire une pyramide': {
          const ar = /arêtes/.test(enonce), n = ar ? juste / 2 : juste - 1;
          return ar ? [{ a: String(n), m: 'Tu n\'as compté qu\'une partie des arêtes : il y a celles du tour de la base, et celles qui montent au sommet principal.' }, { a: String(n + 1), m: 'C\'est le nombre de faces, et aussi le nombre de sommets. On demande les arêtes, donc les segments.' }]
            : [{ a: String(n), m: 'C\'est le nombre de côtés de la base. As-tu tout compté : la base et ce qui est au-dessus ?' }, { a: String(2 * n), m: 'C\'est le nombre d\'arêtes. Relis le mot en gras dans la question.' }, { a: String(n + 2), m: 'Tu as peut-être compté deux bases : c\'est le cas d\'un prisme. Une pyramide n\'en a qu\'une.' }];
        }
        case 'Longueur après un agrandissement': case 'Longueur après une réduction': {
          const k = rapport();
          return [{ a: d(a * k * k), m: 'Tu as multiplié deux fois par le rapport : c\'est la règle des aires. Une longueur est multipliée une seule fois.' },
            { a: d(a / k), m: 'Tu as divisé par le rapport. Dans un agrandissement comme dans une réduction, on multiplie par $k$.' }, { a: [d(a + k), d(a - k)], m: 'Agrandir ou réduire, c\'est multiplier par le rapport. On ne l\'ajoute pas et on ne l\'enlève pas.' }];
        }
        case 'Patron d\'un solide': case 'Patron d\'un cône de révolution': {
          if (!q.options) return [];
          const bon = q.options[q.correctIndex];
          if (/cône/.test(enonce)) return /^Un disque/.test(bon) ? [{ a: /^Deux/, m: 'Un cône n\'a qu\'une seule base. De l\'autre côté, il finit en pointe.' }, { a: /rectangle|triangle/, m: 'La surface latérale d\'un cône tourne autour de la pointe. À plat, son bord est un arc de cercle, et non un segment.' }]
            : /pi/.test(bon) ? [{ a: `$${2 * c}\\pi$ cm`, m: `C'est le tour d'un disque entier de rayon $${c}$ cm. La portion de disque n'en contient qu'une partie.` }, { a: `$${a}\\pi$ cm`, m: 'Le périmètre d\'un disque est $2 \\times \\pi \\times r$. As-tu compté le rayon une seule fois ?' }, { a: /./, m: 'La hauteur est à l\'intérieur du cône : elle n\'apparaît pas sur le patron.' }]
              : [{ a: `$${a}$ cm`, m: 'C\'est le rayon de l\'autre morceau du patron : le disque de base.' }, { a: `$${b}$ cm`, m: 'La hauteur est à l\'intérieur du cône : elle n\'apparaît pas sur le patron.' }, { a: /./, m: 'C\'est le diamètre de la base. Le bord droit de la portion de disque, lui, monte jusqu\'au sommet du cône.' }];
          if (/cylindre/.test(enonce)) return [{ a: /portion/, m: 'Une portion de disque donne une surface qui finit en pointe : c\'est le patron d\'un cône.' }, { a: /^Un /, m: 'Compte les bases : un cylindre a un disque en bas et un autre en haut.' }, { a: /triangle/, m: 'Déroule l\'étiquette d\'une boîte de conserve : ses quatre coins sont des angles droits.' }];
          const pyr = /pyramide/.test(enonce);
          return [{ a: pyr ? /^Deux/ : /^Un /, m: pyr ? 'Une pyramide n\'a qu\'une seule base : de l\'autre côté, elle finit en pointe.' : 'Un prisme droit a deux bases superposables, une en bas et une en haut.' },
            { a: pyr ? /rectangles/ : /triangles$/, m: pyr ? 'Les faces latérales d\'une pyramide se rejoignent en un seul point : elles ne peuvent pas être des rectangles.' : 'Les faces latérales d\'un prisme droit relient deux bases identiques : ce ne sont pas des triangles.' },
            { a: /./, m: 'La forme des faces est bonne, mais pas leur nombre. Il y a une face latérale par côté de la base.' }];
        }
        case 'Volume d\'un prisme droit à base triangulaire':
          return [{ a: d(a * b * c), m: 'As-tu divisé par $2$ ? La base est un triangle : son aire est la moitié de celle du rectangle.' }, { a: d(a * b * c / 6), m: 'Tu as divisé par $3$ en trop : ce solide est un prisme, avec deux bases identiques. Il ne finit pas en pointe.' }, { a: d(a * b * c / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe. Ici, on divise par $2$, pour l\'aire du triangle de base.' }];
        case 'Représenter un solide en perspective':
          return [{ a: /^Un (carré|cercle)$/, m: 'C\'est la vraie forme quand on regarde d\'en haut, ou bien celle d\'un autre solide. Sur le dessin, la base est vue de biais, comme écrasée.' }, { a: /^Un triangle$/, m: 'C\'est la forme d\'une face latérale, ou de la silhouette. On demande la base, posée sur la table.' },
            { a: /trait plein|traits? plus/, m: 'Avec ce trait, on ne distinguerait plus ce qui est devant de ce qui est derrière.' }, { a: /ne les dessine pas/, m: 'Le dessin doit permettre d\'imaginer tout le solide : on montre aussi les arêtes de derrière, d\'une autre façon.' },
            { a: /milieu d'un côté|sommet de la base|extérieur/, m: 'La hauteur arrive au centre de la base. Comment retrouver le centre d\'un carré, même déformé par le dessin ?' }, { a: /^Par deux/, m: 'Pense aux fuyantes d\'un pavé droit : comment sont-elles placées les unes par rapport aux autres ?' }];
        case 'Volume d\'un pavé droit':
          return [{ a: d(a * b * c / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe. Un pavé droit a deux bases identiques.' }, { a: d(a + b + c), m: 'Tu as additionné les trois dimensions. Pour compter les petits cubes, on les multiplie.' }];
        case 'Volume d\'un cube':
          return [{ a: d(3 * a), m: `$${a}^3$ ne veut pas dire $${a} \\times 3$ : on multiplie $${a}$ par lui-même, avec trois facteurs.` }, { a: d(a * a), m: 'C\'est l\'aire d\'une face, en cm². Il reste à multiplier par la hauteur du cube.' }, { a: d(a * a * a / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe, pas pour un cube.' }];
        case 'Agrandissement ou réduction ?':
          return [{ a: /Ni/, m: 'Toutes les longueurs sont multipliées par un même nombre : c\'est forcément l\'un des deux, sauf si ce nombre est $1$.' }, { a: /./, m: 'Compare le rapport à $1$. Une longueur de $10$ cm devient-elle plus grande ou plus petite ?' }];
        case 'Longueur sur un dessin en perspective': {
          const [, l, , k] = N;
          return [{ a: d(l), m: 'Cette longueur est celle de l\'objet réel. Sur le dessin, une fuyante est réduite : on la multiplie par le coefficient.' }, { a: [a * k, c * k, l * k].filter((x) => Math.abs(x - juste) > 1e-6).map((x) => d(x)), m: 'Regarde le mot en gras. Seule la largeur est sur une fuyante : les autres longueurs gardent leur vraie grandeur.' }, { a: d(l / k), m: 'Tu as divisé par le coefficient. Une longueur réduite s\'obtient en multipliant.' }];
        }
        case 'Trouver le rapport':
          return [{ a: o.fraction(a, b), m: 'Ton quotient est à l\'envers. On divise la longueur obtenue par la longueur de départ, puis on contrôle : plus grand que $1$ si la figure grandit.' }, { a: d(Math.abs(b - a)), m: 'Tu as calculé une différence. Le rapport est le nombre par lequel on multiplie les longueurs.' }];
        case 'Effet sur une aire': {
          const k = rapport();
          return [{ a: d(a * k), m: 'Tu as multiplié par $k$, comme pour une longueur. Une aire a deux dimensions, et chacune est multipliée par $k$.' }, { a: d(a * k * k * k), m: 'Tu as multiplié par $k^3$ : c\'est la règle des volumes. Une aire n\'a que deux dimensions.' }, { a: d(a * 2 * k), m: `$k^2$ veut dire $k \\times k$, et non $k \\times 2$.` }];
        }
        case 'Rapport d\'agrandissement et aire de la base': {
          const k = c / b;
          return [{ a: d(a * k), m: 'Tu as multiplié l\'aire par le rapport des longueurs. Une aire a deux dimensions, et chacune est multipliée.' }, { a: d(a * k * k * k), m: 'Tu as utilisé la règle des volumes. Une aire n\'a que deux dimensions.' }];
        }
        case 'Effet sur un volume': case 'Volume après un agrandissement': {
          const k = rapport();
          return [{ a: d(a * k), m: FAUX_K }, { a: d(a * k * k), m: 'Tu as multiplié par $k^2$ : c\'est la règle des aires. Un volume a trois dimensions.' }, { a: d(a * k * 3), m: '$k^3$ veut dire $k \\times k \\times k$, et non $k \\times 3$.' }];
        }
        case 'Volume d\'une pyramide à base rectangulaire':
          return [{ a: d(a * b * c), m: TIERS }, { a: d(a * b * c / 2), m: 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Pour le volume d\'une pyramide, on divise par $3$.' }, { a: d(2 * (a + b) * c / 3), m: 'Tu as utilisé le périmètre de la base. La formule demande son aire.' }];
        case 'Volume d\'une pyramide à base carrée':
          return [{ a: d(a * a * b), m: TIERS }, { a: d(a * b / 3), m: 'Pour l\'aire du carré, on multiplie le côté par lui-même. As-tu utilisé le côté une seule fois ?' }, { a: [d(2 * a * b / 3), d(4 * a * b / 3)], m: 'L\'aire d\'un carré est $c \\times c$, et non $2 \\times c$ ni $4 \\times c$.' }, { a: d(a * a * b / 2), m: 'Tu as divisé par $2$, comme pour un triangle. Pour une pyramide, on divise par $3$.' }];
        case 'Volume d\'un cône connaissant le diamètre':
          return [{ a: d(a * a * b / 3), m: DIAM }, { a: d(a * a * b / 4), m: TIERS }, { a: d(a * b / 6), m: 'Le rayon est au carré dans l\'aire du disque : $\\pi \\times r \\times r$. Tu ne l\'as compté qu\'une fois.' }, { a: d(a * a * b), m: 'Tu as pris le diamètre pour le rayon, et le tiers manque. Reprends la formule pas à pas.' }];
        case 'Volume d\'un cône de révolution':
          return [{ a: d(a * a * b), m: TIERS }, { a: d(a * b / 3), m: 'Le rayon est au carré dans l\'aire du disque : $\\pi \\times r \\times r$. Tu ne l\'as compté qu\'une fois.' }, { a: d(2 * a * b / 3), m: '$r^2$ veut dire $r \\times r$, et non $2 \\times r$.' }, { a: d(a * b * b / 3), m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }];
        case 'Volume d\'un cône : valeur arrondie': {
          const v = (x) => String(Math.round(x));
          return [{ a: v(Math.PI * a * a * b), m: TIERS }, { a: v(a * a * b / 3), m: 'As-tu multiplié par $\\pi$ ? L\'aire du disque de base est $\\pi \\times r^2$.' }, { a: v(Math.PI * a * b / 3), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }, { a: [Math.floor(Math.PI * a * a * b / 3), Math.ceil(Math.PI * a * a * b / 3)].filter((x) => x !== juste).map(String), m: 'Le calcul semble juste, mais pas l\'arrondi : regarde le chiffre des dixièmes affiché par la calculatrice.' }];
        }
        case 'Trouver l\'erreur : volume d\'une pyramide':
          return [{ a: ['1', '2', '3'], m: 'Cette ligne n\'est pas la première ligne fausse. Refais chaque calcul dans l\'ordre, en partant de l\'énoncé, et arrête-toi à la première différence.' }];
        case 'Corriger l\'erreur : volume d\'une pyramide': {
          const h = a, s = b;
          return [{ a: d(s * s * h), m: TIERS }, { a: d(4 * s * h / 3), m: `L'aire d'un carré de côté $${s}$ n'est pas son périmètre : on calcule $${s} \\times ${s}$.` }, { a: d(s * s * h / 9), m: 'Tu as divisé par $3$ deux fois. Calcule d\'abord $\\mathcal{B} \\times h$, puis divise une seule fois.' }, { a: d(s * s * h / 2), m: 'Pour une pyramide, on divise par $3$. Le facteur $\\dfrac{1}{2}$ sert pour l\'aire d\'un triangle.' }];
        }
        case 'Angle du secteur d\'un cône': case 'Angle du secteur dans le patron d\'un cône':
          return [{ a: d(180 * a / b), m: 'As-tu compté un demi-tour au lieu d\'un tour complet ? Un disque entier correspond à $360^\\circ$.' }, { a: d(360 * b / a, 2), m: 'La fraction est à l\'envers : on divise le rayon de la base par la génératrice, qui est plus grande.' }, { a: d(360 - 360 * a / b), m: 'C\'est l\'angle du morceau qui manque pour faire un disque entier. On demande celui du secteur.' }];
        case 'Angle du secteur à partir du rayon et de la hauteur': {
          const g = Math.hypot(a, b);
          return [{ a: d(360 * a / b, 2), m: 'Tu as divisé par la hauteur. Le rayon du secteur est la génératrice : calcule-la d\'abord avec le théorème de Pythagore.' }, { a: d(360 * b / g), m: 'Tu as utilisé la hauteur à la place du rayon de la base au numérateur.' }, { a: d(360 * a / (a + b), 2), m: 'La génératrice n\'est pas $r + h$ : c\'est l\'hypoténuse d\'un triangle rectangle.' }];
        }
        case 'Hauteur d\'un cylindre connaissant son volume':
          return [{ a: d(b / a), m: 'As-tu divisé par le rayon ? Pour un cylindre, on divise le volume, sans le modifier, par l\'aire de la base, $\\pi R^2$.' }, { a: d(3 * b / (a * a)), m: 'Tu as multiplié par $3$ en trop : c\'est la règle du cône. Un cylindre a deux bases identiques.' }, { a: d(b / (2 * a)), m: '$R^2$ veut dire $R \\times R$, et non $2 \\times R$.' }];
        case 'Volume d\'un cylindre de révolution':
          return [{ a: d(a * a * b / 3), m: 'Diviser par $3$, c\'est pour un cône. Un cylindre a deux bases identiques.' }, { a: d(2 * a * b), m: '$R^2$ veut dire $R \\times R$, et non $2 \\times R$.' }, { a: d(a * b), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }];
        case 'Aire de la base d\'un cylindre':
          return [{ a: d(2 * a), m: 'C\'est le périmètre du disque, $2 \\pi R$. L\'aire est $\\pi \\times R \\times R$.' }, { a: d(4 * a * a), m: 'Tu as utilisé le diamètre à la place du rayon.' }];
        case 'Pyramide dans un pavé repéré':
          return [{ a: d(a * b * c), m: 'C\'est le volume du pavé entier. La pyramide a la même base et la même hauteur, mais elle finit en pointe.' }, { a: d(a * b * c / 2), m: 'Pour une pyramide, on divise par $3$, et non par $2$.' }, { a: d(a * b), m: 'C\'est l\'aire de la base. Il reste à utiliser la hauteur, puis à diviser par $3$.' }];
        case 'Hauteur d\'une pyramide connaissant son volume':
          return [{ a: d(b / (a * a)), m: 'Il manque une étape : $\\mathcal{B} \\times h$ est égal à trois fois le volume. Multiplie d\'abord le volume par $3$.' }, { a: d(3 * b / a), m: 'Tu as divisé par le côté. On divise par l\'aire de la base.' }, { a: d(b / (3 * a * a), 3), m: 'Tu as divisé par $3$ une fois de trop. Pour revenir en arrière, on fait l\'opération inverse : multiplier.' }];
        case 'Aire du patron d\'une pyramide': {
          const h = Math.sqrt(b * b - a * a / 4), f = a * h / 2, tout = /totale du patron/.test(enonce), B = tout ? a * a : 0;
          return [{ a: tout ? d(4 * f) : d(4 * f + a * a), m: tout ? 'C\'est l\'aire des quatre triangles. Le patron contient une face de plus.' : 'Tu as compté toute la surface du patron. On demande seulement les quatre faces latérales.' }, { a: d(f), m: 'C\'est l\'aire d\'un seul triangle. Compte les faces demandées.' }, { a: d(2 * a * b + B), m: `$${b}$ cm est la longueur d'un côté du triangle, pas sa hauteur. Calcule la hauteur avec le théorème de Pythagore.` }, { a: d(4 * a * h + B), m: 'As-tu divisé par $2$ dans l\'aire de chaque triangle ?' }];
        }
        case 'longueur de la grande diagonale':
          return [{ a: d(a + b + c), m: 'Tu as additionné les trois longueurs : c\'est le chemin le long des arêtes. La diagonale est plus courte.' }, { a: d(a * a + b * b + c * c), m: 'C\'est $AG^2$. Il reste à chercher le nombre positif dont le carré est ce résultat.' }, { a: d(Math.sqrt(a * a + b * b), 2), m: 'C\'est la longueur $AC$, dans la face du bas. Il reste à monter jusqu\'à $G$.' }];
        case 'Pour aller plus loin : volume d\'un tronc de pyramide': {
          const V = N.find((x) => x > 3), k = rapport();
          return [{ a: d(V * k * k * k), m: 'C\'est le volume de la petite pyramide enlevée. On demande le morceau qui reste.' }, { a: d(V - V * k), m: 'Tu as multiplié le volume par $k$. Les trois dimensions sont réduites : c\'est $k^3$ qu\'il faut.' }, { a: d(V - V * k * k), m: 'Tu as utilisé $k^2$, la règle des aires. Pour un volume, c\'est $k^3$.' }];
        }
        case 'contenance d\'un verre conique': {
          const v = (x) => String(Math.round(x));
          return [{ a: v(Math.PI * a * a * b / 10), m: TIERS }, { a: v(Math.PI * a * a * b / 3), m: 'C\'est le volume en cm³. Il reste à le convertir : $1$ cL correspond à $10$ cm³.' }, { a: v(a * a * b / 30), m: 'As-tu multiplié par $\\pi$ ? L\'aire du disque est $\\pi \\times r^2$.' }];
        }
        case 'retrouver le rapport à partir des volumes':
          return [{ a: o.fraction(b, a), m: 'C\'est le rapport des volumes, donc $k^3$. Cherche le nombre dont le cube donne ce résultat.' }, { a: o.fraction(b, 3 * a), m: 'Tu as divisé par $3$ le rapport des volumes. $k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$ : cherche un nombre dont le cube convient.' }, { a: d(b - a), m: 'Tu as calculé une différence. Compare les volumes avec un quotient.' }];
        case 'retrouver un cône à partir de son patron': case 'Retrouver un cône à partir de son patron': {
          const r = a * b / 360, h = Math.sqrt(a * a - r * r);
          return [{ a: d(r * r * h), m: TIERS }, { a: d(r * r * a / 3), m: 'Tu as pris la génératrice pour la hauteur. Le rayon, la hauteur et la génératrice forment un triangle rectangle.' }, { a: d(a * a * h / 3), m: 'Tu as pris le rayon du secteur pour celui de la base : c\'est la génératrice.' }];
        }
        case 'Contenance d\'un prisme droit et conversion en Litres':
          return [{ a: d(a * b * c / 1000), m: 'As-tu divisé par $2$ ? La base est un triangle rectangle : son aire est la moitié de celle du rectangle.' }, { a: d(a * b * c / 2), m: 'C\'est le volume en cm³. Un litre correspond à $1\\,000$ cm³.' }, { a: d(a * b * c / 6000), m: 'Tu as divisé par $3$ en trop : ce bac est un prisme, il ne finit pas en pointe.' }, { a: d(a * b * c / 3000), m: 'Ce bac est un prisme : on divise par $2$ pour l\'aire du triangle, et non par $3$.' }];
        case 'cône connaissant sa génératrice': {
          const h = Math.sqrt(b * b - a * a);
          return [{ a: d(a * a * h), m: TIERS }, { a: d(a * a * b / 3), m: 'Tu as pris la génératrice pour la hauteur. Elle est penchée : la hauteur, perpendiculaire à la base, est plus courte.' }, { a: d(h * h * a / 3), m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }];
        }
        case 'pyramide dans un cube':
          return [{ a: d(a * a * a), m: 'C\'est le volume du cube entier. La pyramide a la même base et la même hauteur, mais elle finit en pointe.' }, { a: d(a * a * a / 2), m: 'La pyramide n\'occupe pas la moitié du cube : pour un solide en pointe, on divise par $3$.' }, { a: d(a * a * a / 6), m: 'Le sommet est sur la face opposée : la hauteur est l\'arête entière, et non sa moitié.' }];
        case 'Base d\'une pyramide en perspective cavalière':
          return [{ a: /carré/, m: 'C\'est sa forme réelle, vue d\'en haut. Sur le dessin, deux côtés sont des fuyantes, inclinées et réduites.' }, { a: /ercle/, m: 'C\'est ainsi qu\'on dessine la base d\'un cône. Ici, la base a quatre côtés.' }, { a: /riangle/, m: 'C\'est la forme des faces latérales. On demande la base, posée sur la table.' }];
        default: return [];
      }
    },

    familles_4G4() {
      return {
        1: [
          () => { // hauteur, arête latérale : une pyramide dans un pavé droit
            const N = pick([['E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'], ['M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U']]), f = rnd(0, 5), F = FACES[f], s = pick(FACES[f % 2 ? f - 1 : f + 1]);
            const [W, H, dx, dy] = pick([[130, 84, 56, 40], [104, 104, 50, 36], [150, 66, 60, 42]]), P = COINS.map(([x, y, z]) => [x * W + z * dx, (1 - y) * H - z * dy]);
            const voisin = (i, j) => COINS[i].reduce((n, v, k) => n + (v !== COINS[j][k] ? 1 : 0), 0) === 1, pied = F.find((i) => voisin(i, s)), seg = (i, j) => `$[${N[i]}${N[j]}]$`, u = rnd(0, 3);
            const PLACE = [[-10, 12], [4, 18], [13, 6], [-9, -5], [-11, 2], [-9, 16], [10, -5], [-5, -8]];
            const dessin = paveNu(P) + F.map((i, k) => polygone([P[s], P[i], P[F[(k + 1) % 4]]], { fond: C.bleu, f: 0.08, c: C.bleu, w: 1.8 })).join('') + polygone(F.map((i) => P[i]), { fond: C.bleu, f: 0.3, c: C.bleu, w: 1.8 }) + point(P[s], C.bleu) + P.map((p, i) => T(p[0] + PLACE[i][0], p[1] + PLACE[i][1], N[i], { g: 700, h: 1 })).join('');
            return qcm({
              title: 'La hauteur parmi les arêtes', skill: 'Reconnaître la hauteur d\'une pyramide',
              statement: `$${N.join('')}$ est un pavé droit. On a dessiné la pyramide de sommet $${N[s]}$ et de base $${F.map((i) => N[i]).join('')}$ (la face ${OU[f]}).${fig(`Pavé droit ${N.join('')} en perspective : ${N.slice(0, 4).join('')} est la face du bas, et ${N.slice(4).join(', ')} sont au-dessus de ${N.slice(0, 4).join(', ')}. La pyramide de sommet ${N[s]} et de base ${F.map((i) => N[i]).join('')} est coloriée, sa base plus fort.`, dessin)}Quel segment est la **hauteur** de cette pyramide ?`,
              bon: seg(s, pied),
              faux: melange(F.filter((i) => i !== pied).map((i) => [seg(s, i), 'Ce segment part bien du sommet, mais il est penché par rapport à la base : c\'est la diagonale d\'une face ou du pavé.']).concat([[seg(F[u], F[(u + 1) % 4]), 'Ce segment est un côté de la base. La hauteur part du sommet principal.']])),
              hint1: 'La hauteur part du sommet principal, et elle est perpendiculaire à la base.', hint2: `Dans un pavé droit, chaque arête est perpendiculaire à deux faces. Quelle arête part de $${N[s]}$ et arrive sur la base ?`,
              solution: `La hauteur part de $${N[s]}$ et elle est perpendiculaire à la face ${OU[f]}. Dans un pavé droit, l'arête ${seg(s, pied)} convient.\n\nLa hauteur est ${seg(s, pied)}. Ici, elle est aussi une arête latérale de la pyramide. Les autres arêtes latérales sont penchées : elles sont plus longues.`
            });
          },
          () => { // le tiers, sans formule
            const co = pick([true, false]), v = rnd(7, 60), k = rnd(0, 3), n = rnd(2, 12, [3]), petit = co ? 'cône' : 'pyramide', grand = co ? 'cylindre' : 'pavé droit', le = co ? 'le cône' : 'la pyramide', du = co ? 'du cône' : 'de la pyramide';
            const P = COINS.map(([x, y, z]) => [x * 96 + z * 42, (1 - y) * 100 - z * 30]), S = milieu(P[4], P[6]), base = { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.8 };
            const dessin = co ? rect(-50, 0, 100, 112, { w: 0 }) + polygone([[-50, 112], [0, 0], [50, 112]], { fond: C.bleu, f: 0.22, w: 0 }) + ellipse(0, 0, 50, 14) + ellipse(0, 112, 50, 14, { fond: C.bleu, f: 0.22 }) + L(-50, 0, -50, 112) + L(50, 0, 50, 112) + L(0, 0, -50, 112, { c: C.bleu }) + L(0, 0, 50, 112, { c: C.bleu })
              : paveNu(P) + polygone([P[0], P[1], P[2], P[3]], base) + [0, 1, 2, 3].map((i) => t(S, P[i], { c: C.bleu, w: 1.8 })).join('') + point(S, C.bleu);
            const Q = [
              { e: `Le ${grand} a un volume de $${3 * v}$ cm³. Quel est le volume ${du}, en cm³ ?`, r: v, h: `${le[0].toUpperCase()}${le.slice(1)} occupe le tiers du ${grand}.`, s: `$${3 * v} \\div 3 = ${v}$. Le volume ${du} est $${v}$ cm³.`,
                f: [{ a: String(9 * v), m: `Tu as multiplié par $3$. Regarde la figure : ${le} est à l'intérieur du ${grand}.` }, { a: rep(3 * v / 2), m: 'Tu as pris la moitié. Un solide en pointe occupe une part plus petite que la moitié.' }, { a: String(2 * v), m: `C'est ce qui reste autour ${du}. On demande le volume ${du}, à l'intérieur.` }] },
              { e: `Le volume ${du} est $${v}$ cm³. Quel est le volume du ${grand}, en cm³ ?`, r: 3 * v, h: `Le ${grand} est trois fois plus grand que ${le}.`, s: `$3 \\times ${v} = ${3 * v}$. Le ${grand} a un volume de $${3 * v}$ cm³.`,
                f: [{ a: rep(v, 3), m: `Tu as divisé par $3$. Regarde la figure : le ${grand} contient ${le}.` }, { a: String(2 * v), m: `Avec deux solides en pointe comme celui-ci, on ne remplit pas encore le ${grand}.` }, { a: String(4 * v), m: 'Tu as multiplié par $4$. Rappelle-toi la formule : par combien divise-t-on $\\mathcal{B} \\times h$ ?' }] },
              { e: `Le ${grand} a un volume de $${3 * v}$ cm³. Quel volume reste-t-il **autour** ${du}, dans le ${grand}, en cm³ ?`, r: 2 * v, h: `Calcule d'abord le volume ${du}.`, s: `Le volume ${du} est $${3 * v} \\div 3 = ${v}$ cm³.\n\n$${3 * v} - ${v} = ${2 * v}$. Il reste $${2 * v}$ cm³.`,
                f: [{ a: String(v), m: `C'est le volume ${du}. On demande ce qui reste autour.` }, { a: rep(3 * v / 2), m: 'Tu as pris la moitié. Quelle part un solide en pointe occupe-t-il ?' }] },
              { e: `On remplit d'eau un récipient qui a la forme ${du}, et on le vide dans le ${grand}. Combien de fois faut-il le faire pour remplir $${n}$ ${co ? 'cylindres' : 'pavés droits'} comme celui-ci ?`, r: 3 * n, h: `Combien de fois pour remplir un seul ${grand} ?`, s: `${le[0].toUpperCase()}${le.slice(1)} occupe le tiers du ${grand} : il faut le vider $3$ fois pour en remplir un.\n\nPour $${n}$, il faut $3 \\times ${n} = ${3 * n}$ fois.`,
                f: [{ a: String(n), m: 'À ce compte, un seul versement suffirait pour chaque récipient. Compare les deux solides sur la figure.' }, { a: String(2 * n), m: 'Deux versements par récipient ne suffisent pas. Rappelle-toi la formule du volume.' }, { a: '3', m: 'C\'est le nombre de versements pour un seul récipient.' }] }
            ][k];
            return exo({
              title: 'Le solide et sa boîte', skill: 'Utiliser le tiers sans formule',
              statement: `Dans ce ${grand}, on a placé ${co ? 'un cône' : 'une pyramide'} de même base et de même hauteur.${fig(co ? 'Un cylindre. À l\'intérieur, un cône colorié a la même base et la même hauteur.' : 'Un pavé droit. À l\'intérieur, une pyramide coloriée a la même base, et son sommet est au centre de la face du haut.', dessin)}${Q.e}`, answer: String(Q.r),
              hint1: `Quelle part du ${grand} ${le} occupe-t-${co ? 'il' : 'elle'} ?`, hint2: Q.h, solution: `${le[0].toUpperCase()}${le.slice(1)} et le ${grand} ont la même base et la même hauteur : le volume ${du} est le tiers de celui du ${grand}.\n\n${Q.s}`, fautes: Q.f
            });
          },
          () => { // compter à l'envers
            const n = pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), k = rnd(0, 3), v = [2 * n, n + 1, n + 1, 2 * n + 2][k], quoi = ['arêtes', 'sommets', 'faces', 'faces et sommets'][k], m = prenom();
            const e = [`Une pyramide a $${v}$ arêtes.`, `Une pyramide a $${v}$ sommets, en comptant le sommet principal.`, `Une pyramide a $${v}$ faces, en comptant la base.`, `${m.nom} compte les faces d'une pyramide, puis ses sommets. ${m.il === 'elle' ? 'Elle' : 'Il'} trouve $${v}$ éléments en tout.`][k];
            const s = [`Il y a autant d'arêtes autour de la base que d'arêtes latérales. La base a donc $${v} \\div 2 = ${n}$ côtés.`, `On enlève le sommet principal : il reste $${v} - 1 = ${n}$ sommets autour de la base.`, `On enlève la base : il reste $${v} - 1 = ${n}$ triangles, un par côté de la base.`, `Une pyramide a autant de faces que de sommets : $${v} \\div 2 = ${n + 1}$ de chaque.\n\nOn enlève la base : il reste $${n + 1} - 1 = ${n}$ triangles, un par côté de la base.`][k];
            return exo({
              title: 'Retrouver la base d\'une pyramide', skill: 'Compter les faces, les arêtes et les sommets',
              statement: `${e}\n\nCombien de **côtés** sa base a-t-elle ?`, answer: String(n),
              hint1: 'Essaie d\'abord avec une pyramide à base carrée : combien de faces, de sommets, d\'arêtes ?', hint2: ['Il y a deux sortes d\'arêtes : autour de la base, et vers le sommet principal. Elles sont aussi nombreuses.', 'Un seul sommet n\'est pas sur la base.', 'Une seule face n\'est pas un triangle qui monte au sommet principal.', 'Une pyramide a autant de faces que de sommets.'][k],
              solution: `${s}\n\nLa base est un ${POLY[n]} : elle a $${n}$ côtés.`,
              fautes: k === 0 ? [{ a: String(v - 1), m: 'Enlever un seul élément, c\'est la règle pour les faces ou les sommets. Pour les arêtes, il y en a autant en haut qu\'autour de la base.' }, { a: rep(v, 3), m: 'Tu as divisé par $3$. Combien d\'arêtes y a-t-il pour chaque côté de la base ?' }, { a: String(v), m: `C'est le nombre total d'arêtes. Certaines montent vers le sommet principal.` }]
                : k === 3 ? [{ a: String(n + 1), m: 'C\'est le nombre de faces, et aussi le nombre de sommets. Une de ces faces est la base.' }, { a: String(v - 1), m: 'Les faces et les sommets sont comptés ensemble. Combien y a-t-il de faces seules ?' }]
                  : [{ a: String(v), m: `C'est le nombre de ${quoi}. ${k === 1 ? 'L\'un d\'eux n\'est pas sur la base.' : 'L\'une d\'elles est la base elle-même.'}` }, { a: String(v - 2), m: 'Tu as enlevé deux éléments, comme pour un prisme. Une pyramide a une seule base et une seule pointe.' }].concat(v > 4 ? [{ a: rep(v, 2), m: 'Diviser par $2$, c\'est la règle pour les arêtes.' }] : [])
            });
          }
        ],
        2: [
          () => { // reconnaître les données utiles, sans calculer
            const k = rnd(0, 2), OBL = 'Tu as pris une longueur penchée. La hauteur est perpendiculaire à la base : sur la figure, elle porte l\'angle droit ou part du centre de la base.';
            const SANS = 'Ce calcul donne le volume du solide à deux bases identiques. Celui-ci finit en pointe.', DEMI = 'Le facteur $\\dfrac{1}{2}$ sert pour l\'aire d\'un triangle. Pour le volume d\'un solide en pointe, c\'est un tiers.';
            let e, bon, faux, expl, h2;
            if (k === 0) {
              const [A, B, , h, a] = pick(RECT);
              e = `Voici une pyramide à base rectangulaire.${pyramideFig({ L: `${A} cm`, l: `${B} cm`, h: `${txt(h)} cm`, a: `${txt(a)} cm` })}`;
              bon = `$\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{3}$`; h2 = `La base est un rectangle : son aire est $${A} \\times ${B}$.`;
              faux = [[`$\\dfrac{${A} \\times ${B} \\times ${nb(a)}}{3}$`, OBL], [`$${A} \\times ${B} \\times ${nb(h)}$`, SANS], [`$\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{2}$`, DEMI], [`$\\dfrac{2 \\times (${A} + ${B}) \\times ${nb(h)}}{3}$`, 'Ce calcul utilise le périmètre du rectangle. La formule demande l\'aire de la base.']];
              expl = `La base est un rectangle d'aire $${A} \\times ${B}$ cm². La hauteur, perpendiculaire à la base, mesure $${nb(h)}$ cm. L'arête latérale de $${nb(a)}$ cm ne sert pas.`;
            } else {
              const [r, h, g] = pick(RHG), D = k === 2;
              e = `Voici un cône de révolution${D ? `. Sa base a pour **diamètre** $${2 * r}$ cm` : ''}.${coneFig({ h: `${h} cm`, g: `${g} cm`, r: D ? '' : `${r} cm` }, r, h)}`;
              bon = `$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3}$`; h2 = `La base est un disque de rayon $${r}$ cm : son aire est $\\pi \\times ${r}^2$.`;
              faux = [[`$\\dfrac{\\pi \\times ${r}^2 \\times ${g}}{3}$`, OBL], [`$\\pi \\times ${r}^2 \\times ${h}$`, SANS], [`$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{2}$`, DEMI], D ? [`$\\dfrac{\\pi \\times ${2 * r}^2 \\times ${h}}{3}$`, DIAM] : [`$\\dfrac{2 \\times \\pi \\times ${r} \\times ${h}}{3}$`, 'Ce calcul utilise le périmètre du disque. La formule demande l\'aire de la base.']];
              if (D) faux = [faux[3]].concat(melange(faux.slice(0, 3)));
              expl = `La base est un disque de rayon $${r}$ cm${D ? `, la moitié du diamètre` : ''}. Son aire est $\\pi \\times ${r}^2$ cm². La hauteur mesure $${h}$ cm. La génératrice de $${g}$ cm ne sert pas.`;
            }
            return qcm({
              title: 'Quel calcul donne le volume ?', skill: 'Choisir les données utiles et la formule',
              statement: `${e}Quel calcul donne son volume, en cm³ ?`, bon, faux: k === 2 ? faux : melange(faux),
              hint1: 'Le solide finit-il en pointe ? Quelle longueur est perpendiculaire à la base ?', hint2: h2, solution: `${expl}\n\nUn solide en pointe occupe le tiers de $\\mathcal{B} \\times h$. Le bon calcul est ${bon}.`
            });
          },
          () => { // solide engendré par un triangle rectangle
            const [h, r] = cherche(() => [rnd(2, 12), rnd(2, 10)], ([x, y]) => x !== y && x !== 3 && y !== 3 * x && x !== 3 * y && x * y * y % 3 === 0 && x * y * y <= 1200 && Math.max(x, y) / Math.min(x, y) <= 3.5), couche = pick([true, false]), n = h * r * r / 3;
            const pts = couche ? { K: [0, 0], L: [h, 0], M: [0, r] } : { K: [0, 0], L: [0, h], M: [r, 0] };
            return exo({
              title: 'Faire tourner un triangle rectangle', skill: 'Trouver le rayon et la hauteur d\'un cône engendré',
              statement: `Le triangle $KLM$ est rectangle en $K$. On le fait tourner autour du côté $[KL]$ : on obtient un cône de révolution.${triangle(pts, { cotes: { KL: `${h} cm`, KM: `${r} cm` }, droit: 'K', l: couche ? 210 : 150, h: 150, plus: (P) => t(P.K, P.L, { c: C.orange, w: 5 }), dit: `Triangle KLM rectangle en K, avec KL = ${h} cm et KM = ${r} cm. Le côté [KL] est tracé plus épais : c'est l'axe de rotation.` })}Son volume exact s'écrit $n\\pi$ cm³. Donner la valeur de $n$.`, answer: String(n),
              hint1: 'Le côté autour duquel on tourne ne bouge pas. Que devient l\'autre côté de l\'angle droit ?', hint2: `En tournant, $[KM]$ balaie un disque de rayon $${r}$ cm.`,
              solution: `Le côté $[KL]$ ne bouge pas : c'est la hauteur, $${h}$ cm. Le côté $[KM]$ balaie la base : c'est le rayon, $${r}$ cm.\n\nLe volume est $\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3} = ${n}\\pi$ cm³, donc $n = ${n}$.`,
              fautes: [{ a: rep(h * h * r, 3), m: 'Tu as échangé le rayon et la hauteur. Le côté qui sert d\'axe reste au centre du cône.' }, { a: String(h * r * r), m: TIERS }, { a: rep(h * r, 3), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }, { a: rep(h * r, 2), m: 'C\'est l\'aire du triangle. En tournant, il engendre un solide : on cherche un volume.' }, { a: String(h * h * r), m: 'Tu as échangé le rayon et la hauteur, et le tiers manque. L\'axe est la hauteur du cône.' }]
            });
          },
          () => { // patron d'un tétraèdre : les côtés qui se recollent
            const d2 = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
            const pose = (p, q, c) => { const x = (p * p - q * q + c * c) / (2 * c), y = p * p - x * x; return y > 0 ? [x, Math.sqrt(y)] : null; };
            // sommet d'un triangle posé sur [PQ], à p de P et à q de Q, du côté opposé à R
            const dehors = (P, Q, R, p, q) => {
              const c = d2(P, Q), z = pose(p, q, c), u = [(Q[0] - P[0]) / c, (Q[1] - P[1]) / c], s = (R[0] - P[0]) * u[1] - (R[1] - P[1]) * u[0] > 0 ? 1 : -1;
              return [P[0] + z[0] * u[0] - s * z[1] * u[1], P[1] + z[0] * u[1] + s * z[1] * u[0]];
            };
            const ang = (x, y, z) => Math.acos((x * x + y * y - z * z) / (2 * x * y)) * 180 / Math.PI;
            const ok = (x, y, z) => x + y > z && x + z > y && y + z > x && [ang(x, y, z), ang(y, z, x), ang(x, z, y)].every((v) => v > 38 && v < 100);
            const [c, a, b, x, y, z] = cherche(() => [5, 5, 5, 6, 6, 6].map((m) => rnd(m, m + 6)), ([c1, a1, b1, x1, y1, z1]) => {
              if (new Set([x1, y1, z1]).size < 3 || c1 + a1 + b1 === x1 + y1 + z1 || !ok(c1, a1, b1) || !ok(x1, y1, c1) || !ok(y1, z1, a1) || !ok(z1, x1, b1)) return false;
              const R = pose(b1, a1, c1), X = (x1 * x1 - y1 * y1 + c1 * c1) / (2 * c1), Y = (x1 * x1 - z1 * z1 + b1 * b1 - 2 * X * R[0]) / (2 * R[1]);
              return x1 * x1 - X * X - Y * Y > 4; // le solide existe vraiment
            });
            const A = [0, 0], B = [c, 0], D = pose(b, a, c), S1 = dehors(A, B, D, x, y), S2 = dehors(B, D, A, y, z), S3 = dehors(D, A, B, z, x), Z = [A, B, D, S1, S2, S3];
            const x0 = Math.min(...Z.map((p) => p[0])), y0 = Math.max(...Z.map((p) => p[1])), k = Math.min(230 / (Math.max(...Z.map((p) => p[0])) - x0), 230 / (y0 - Math.min(...Z.map((p) => p[1])))), [pA, pB, pD, p1, p2, p3] = Z.map((p) => [(p[0] - x0) * k, (y0 - p[1]) * k]);
            const somme = x + y + z, base = a + b + c;
            return exo({
              title: 'Le tour d\'un patron', skill: 'Repérer les côtés qui se recollent',
              statement: `Voici le patron d'une pyramide à base triangulaire. La base est coloriée, les pointillés sont les plis. Les longueurs sont en centimètres.${fig(`Patron formé d'un triangle colorié, la base, et de trois triangles posés sur ses côtés. Côtés de la base, sur les plis : ${c}, ${a} et ${b}. Une seule longueur est écrite sur chaque triangle extérieur : ${x}, ${y} et ${z}. Chacune est celle d'une arête latérale différente.`,
                polygone([pA, pB, pD], { fond: C.bleu, f: 0.25, w: 0 }) + polygone([pA, p1, pB, p2, pD, p3]) + t(pA, pB, CACHE) + t(pB, pD, CACHE) + t(pD, pA, CACHE)
                + cote(pA, p1, x, pB) + cote(pB, p2, y, pD) + cote(pD, p3, z, pA) + cote(pA, pB, c, pD, { c: C.bleu }) + cote(pB, pD, a, pA, { c: C.bleu }) + cote(pD, pA, b, pB, { c: C.bleu }))}On colle un ruban tout autour du patron, sur le bord. Quelle longueur de ruban faut-il, en cm ?`, answer: String(2 * somme),
              hint1: 'Le bord du patron est formé de six segments. Lesquels se recollent deux à deux ?', hint2: 'Deux côtés qui partent du même sommet de la base, sur deux triangles voisins, forment la même arête latérale.',
              solution: `Quand on plie le patron, les côtés du bord se recollent deux à deux : chaque arête latérale y est donc dessinée deux fois. Les arêtes latérales mesurent $${x}$ cm, $${y}$ cm et $${z}$ cm.\n\nLongueur du bord : $2 \\times (${x} + ${y} + ${z}) = 2 \\times ${somme} = ${2 * somme}$. Il faut $${2 * somme}$ cm de ruban.`,
              fautes: [{ a: String(somme), m: 'Tu as additionné les trois longueurs écrites sur le bord. Combien de segments le bord a-t-il ?' }, { a: String(somme + base), m: 'Tu as additionné tous les nombres de la figure. Les plis ne sont pas sur le bord.' }, { a: String(2 * somme + base), m: 'Les côtés de la base sont des plis, à l\'intérieur du patron : le ruban ne passe pas dessus.' }, { a: String(base), m: 'C\'est le tour de la base. Le ruban suit le bord extérieur du patron.' }]
            });
          }
        ],
        3: [
          () => { // une seule dimension change
            const co = pick([true, false]), [p, q] = pick([[2, 1], [3, 1], [1, 2], [1, 3], [2, 1 / 2], [3, 1 / 3], [1 / 2, 1], [1 / 3, 1], [1 / 2, 2], [2, 3], [1 / 2, 3], [1, 1 / 3]]);
            const V = cherche(() => 6 * rnd(2, 45), (v) => [v * p * p * q, v * p * q].every((x) => Math.abs(x - Math.round(x)) < 1e-9)), W = Math.round(V * p * p * q);
            const verbe = (k) => ({ 2: 'double', 3: 'triple' }[k] || `divise par $${Math.round(1 / k)}$`), dim = co ? 'le rayon de sa base' : 'le côté de sa base', M = (k) => (k > 1 ? `multiplié par $${k}$` : `divisé par $${Math.round(1 / k)}$`), carre = p > 1 ? p * p : Math.round(1 / (p * p));
            const op = q === 1 ? `On ${verbe(p)} ${dim}, sans changer sa hauteur.` : p === 1 ? `On ${verbe(q)} sa hauteur, sans changer ${dim}.` : `On ${verbe(p)} ${dim}, et on ${verbe(q)} sa hauteur.`;
            const f = p === 1 ? [{ a: rep(V * q * q * q), m: 'Tu as utilisé la règle des agrandissements. Elle sert quand toutes les longueurs sont multipliées ; ici, seule la hauteur change.' }, { a: rep(V * q * q), m: 'La hauteur n\'apparaît qu\'une seule fois dans la formule du volume : elle n\'est pas au carré.' }]
              : [{ a: rep(V * p * q), m: `Écris la formule : ${co ? 'le rayon' : 'le côté'} y apparaît deux fois, dans l'aire de la base.` }, { a: rep(V * p * p * p), m: 'Tu as utilisé la règle des agrandissements. Elle sert quand toutes les longueurs sont multipliées par le même nombre.' }];
            if (p !== 1 && q !== 1) f.push({ a: rep(V * p * p), m: 'Tu as bien tenu compte de la base. Il reste l\'effet du changement de hauteur.' });
            return exo({
              title: 'Changer certaines dimensions', skill: 'Prévoir l\'effet d\'un changement sur un volume',
              statement: `${co ? 'Un cône de révolution' : 'Une pyramide à base carrée'} a un volume de $${V}$ cm³. ${op}\n\nQuel est le nouveau volume, en cm³ ?`, answer: String(W),
              hint1: `Écris la formule du volume. Combien de fois ${co ? 'le rayon' : 'le côté de la base'} y apparaît-il ? Et la hauteur ?`, hint2: p === 1 ? 'L\'aire de la base ne change pas. Le volume est proportionnel à la hauteur.' : `L'aire de la base est ${p > 1 ? `multipliée par $${p} \\times ${p}$` : `divisée par $${Math.round(1 / p)} \\times ${Math.round(1 / p)}$`}.`,
              solution: `Le volume est $\\dfrac{\\mathcal{B} \\times h}{3}$.\n\n${p === 1 ? 'L\'aire de la base ne change pas.' : `${co ? 'Le rayon' : 'Le côté'} est ${M(p)}, donc l'aire de la base est ${p > 1 ? 'multipliée' : 'divisée'} par $${carre}$.`} ${q === 1 ? 'La hauteur ne change pas.' : `La hauteur est ${M(q).replace('é par', 'ée par')}.`}\n\nLe nouveau volume est $${V}${p === 1 ? '' : p > 1 ? ` \\times ${carre}` : ` \\div ${carre}`}${q === 1 ? '' : q > 1 ? ` \\times ${q}` : ` \\div ${Math.round(1 / q)}`} = ${W}$ cm³.`, fautes: f
            });
          },
          () => { // volume d'air dans une tente
            const co = pick([true, false]), [x, h, e] = cherche(() => [rnd(co ? 30 : 25, co ? 60 : 50) / 10, rnd(20, 40) / 10, pick([2, 2.5, 3.5])], ([X, H, E]) => {
              const B = co ? Math.PI * X * X / 4 : X * X, v = B * H / 3, n = Math.floor(v / E), f = v / E - n, R = [n, n + 1, Math.floor(3 * v / E), Math.floor(v)].concat(co ? [Math.floor(4 * v / E)] : []);
              return n >= 2 && n <= 9 && f > 0.12 && f < 0.88 && B / n > 1.8 && H < X && new Set(R).size === R.length;
            });
            const B = co ? Math.PI * x * x / 4 : x * x, v = B * h / 3, n = Math.floor(v / e), u = (z) => String(Math.floor(z)), dx = nb(Math.round(v * 100) / 100), exact = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
            return exo({
              title: 'Combien dans la tente ?', skill: 'Résoudre un problème avec un volume',
              statement: `${co ? `Un tipi a la forme d'un cône de révolution. Au sol, son **diamètre** est $${nb(x)}$ m` : `Une tente a la forme d'une pyramide. Au sol, elle occupe un carré de côté $${nb(x)}$ m`}, et sa hauteur est $${nb(h)}$ m. Pour bien respirer la nuit, on prévoit au moins $${nb(e)}$ m³ d'air par personne.\n\nCombien de personnes peuvent y dormir, au maximum ?`, answer: String(n),
              hint1: 'Calcule d\'abord le volume d\'air, en m³.', hint2: co ? `Le rayon est $${nb(x / 2)}$ m, donc $V = \\dfrac{\\pi \\times ${nb(x / 2)}^2 \\times ${nb(h)}}{3}$.` : `L'aire de la base est $${nb(x)} \\times ${nb(x)} = ${nb(rond(x * x))}$ m².`,
              solution: `**Volume.** En m³ :\n$$V = \\dfrac{${co ? `\\pi \\times ${nb(x / 2)}^2` : `${nb(x)}^2`} \\times ${nb(h)}}{3} ${exact ? '=' : '\\approx'} ${dx}$$\n\n**Nombre de personnes.** $${nb(n)} \\times ${nb(e)} = ${nb(rond(n * e))}$ et $${nb(n + 1)} \\times ${nb(e)} = ${nb(rond((n + 1) * e))}$. Le volume est compris entre ces deux nombres.\n\nAu maximum, $${n}$ personnes peuvent y dormir.`,
              fautes: [{ a: String(n + 1), m: 'Pour ce nombre de personnes, il faudrait un peu plus d\'air que la tente n\'en contient. Compare les volumes.' }, { a: u(3 * v / e), m: 'As-tu pensé au tiers ? Une tente qui finit en pointe contient moins d\'air qu\'une tente à parois droites.' }].concat(co ? [{ a: u(4 * v / e), m: DIAM }] : [], [{ a: u(v), m: 'C\'est le volume d\'air de la tente, en m³. Il reste à le partager entre les personnes.' }])
            });
          },
          () => { // maquette d'une pyramide connue
            const [nomP, c, h] = pick([['de Khéops', 230, 147], ['de Khéphren', 215, 144], ['rouge de Dahchour', 220, 105], ['de Meïdoum', 144, 92]]), k = pick([8, 10, 20, 25, 50]), m = prenom(), a = c / k, b = h / k, v = a * a * b / 3, ar = (z) => String(Math.round(z));
            return exo({
              title: 'Maquette d\'une pyramide d\'Égypte', skill: 'Utiliser une échelle, puis calculer un volume',
              statement: `À sa construction, la pyramide ${nomP} avait une base carrée de côté $${c}$ m et une hauteur de $${h}$ m (valeurs arrondies). ${m.nom} en fabrique une maquette en plâtre, pleine : $1$ cm sur la maquette représente $${k}$ m.\n\nQuel est le volume de plâtre, **arrondi au cm³** ?`, answer: ar(v),
              hint1: 'Cherche d\'abord les dimensions de la maquette, en centimètres.', hint2: `Le côté de la maquette mesure $${c} \\div ${k} = ${nb(rond(a))}$ cm.`,
              solution: `**Dimensions de la maquette.** Côté : $${c} \\div ${k} = ${nb(rond(a))}$ cm. Hauteur : $${h} \\div ${k} = ${nb(rond(b))}$ cm.\n\n**Volume.** En cm³ :\n$$V = \\dfrac{${nb(rond(a))}^2 \\times ${nb(rond(b))}}{3} \\approx ${nb(Math.round(v))}$$\n\nIl faut environ $${nb(Math.round(v))}$ cm³ de plâtre.`,
              fautes: [{ a: ar(3 * v), m: TIERS }, { a: ar(c * c * h / 3 / k), m: 'Tu as divisé le volume réel une seule fois par l\'échelle. Chacune des trois dimensions est réduite.' }, { a: ar(c * c * h / 3), m: 'C\'est le volume de la vraie pyramide, en m³. Calcule d\'abord les dimensions de la maquette.' }, { a: ar(a * b / 3), m: 'L\'aire de la base est le côté multiplié par lui-même. Tu ne l\'as compté qu\'une fois.' }, { a: [Math.floor(v), Math.ceil(v)].filter((z) => z !== Math.round(v)).map(String), m: 'Le calcul semble juste, mais pas l\'arrondi : regarde le chiffre des dixièmes.' }]
            });
          },
          () => { // effets d'un agrandissement, affirmations à juger
            const co = pick([true, false]), agr = rnd(0, 3) > 0, k = agr ? pick([2, 3, 4, 5]) : pick([2, 3, 4]), X = agr ? 'multiplié' : 'divisé', k2 = k * k, k3 = k2 * k, choix = (vrai, ...faux) => (Math.random() < 0.5 ? [vrai, true] : [pick(faux), false]);
            const L4 = cherche(() => melange([
              (([n, v]) => ({ t: `${co ? 'La génératrice est' : 'Chaque arête latérale est'} ${X}e par $${n}$.`, v, p: `C'est une longueur : elle est ${X}e par $${k}$.` }))(choix(k, k2)),
              (([n, v]) => ({ t: `${co ? 'L\'aire du disque de base est' : 'L\'aire de la base est'} ${X}e par $${n}$.`, v, p: `C'est une aire : elle est ${X}e par $${k}^2 = ${k2}$.` }))(choix(k2, k, 2 * k === k2 ? k3 : 2 * k)),
              (([n, v]) => ({ t: `Le volume est ${X} par $${n}$.`, v, p: `Il est ${X} par $${k}^3 = ${k3}$.` }))(choix(k3, k, 3 * k, k2)),
              Math.random() < 0.5 ? { t: `Les angles sont ${X}s par $${k}$.`, v: false, p: 'Les angles ne changent pas : la forme reste la même.' } : { t: 'Les angles ne changent pas.', v: true, p: 'La forme reste la même.' },
              (([n, v]) => ({ t: `Le périmètre de la base est ${X} par $${n}$.`, v, p: `Un périmètre est une longueur : il est ${X} par $${k}$.` }))(choix(k, k2))
            ]).slice(0, 4), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
            return multi({
              titre: 'Après un agrandissement ou une réduction', competence: 'Prévoir l\'effet sur les longueurs, les angles, les aires et les volumes',
              sujet: `On ${agr ? `agrandit ${co ? 'un cône' : 'une pyramide'} : toutes les longueurs sont multipliées par $${k}$` : `réduit ${co ? 'un cône' : 'une pyramide'} : toutes les longueurs sont divisées par $${k}$`}.`, question: 'Quelles affirmations sont vraies ?',
              propositions: L4, indice: 'Pour chaque grandeur, demande-toi : longueur, aire, volume ou angle ?', indice2: `Une aire a deux dimensions, un volume en a trois. Chacune est ${agr ? 'multipliée' : 'divisée'} par $${k}$.`
            });
          }
        ],
        4: [
          () => { // sablier : volume réduit au cube du rapport
            const [n, m, mots, part, L0] = pick([[1, 2, 'à la moitié', 'la moitié', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]], [1, 3, 'au tiers', 'le tiers', [9, 18, 27]], [2, 3, 'aux deux tiers', 'les deux tiers', [9, 18, 27]]]), min = pick(L0), T0 = 60 * min, k = n / m, f3 = [n ** 3, m ** 3], reste = T0 * f3[0] / f3[1], enc = pick([true, false]), rp = enc ? reste : T0 - reste, y = 96 * (1 - k), w = 62 * k;
            const dessin = polygone([[-w, y], [w, y], [0, 96]], { fond: C.orange, f: 0.45, w: 0 }) + polygone([[-44, 192], [0, 166], [44, 192]], { fond: C.orange, f: 0.45, w: 0 }) + ellipse(0, y, w, w * 0.2, { fond: C.orange, f: 0.35, w: 1.4 }) + ellipse(0, 0, 62, 12) + ellipse(0, 192, 62, 12) + L(-62, 0, 62, 192) + L(62, 0, -62, 192);
            return exo({
              title: 'Le sable du sablier', skill: 'Utiliser l\'effet d\'une réduction sur un volume',
              statement: `Le haut d'un sablier est un cône, pointe en bas. Au départ, il est plein de sable. Le sable s'écoule régulièrement, et le cône se vide en $${min}$ minutes. La surface du sable reste toujours plate.${fig(`Sablier formé de deux cônes opposés par la pointe. Dans le cône du haut, le sable, colorié, n'arrive plus qu'${mots} de la hauteur.`, dessin)}À un moment, la hauteur du sable n'est plus que ${part} de celle du cône. ${enc ? 'Dans combien de **secondes** le cône du haut sera-t-il vide ?' : 'Depuis combien de **secondes** le sable s\'écoule-t-il ?'}`, answer: String(rp),
              hint1: 'Le sable qui reste forme un petit cône : c\'est une réduction du grand. Quel est son rapport ?', hint2: `Le volume est multiplié par $\\left(${fr(n, m)}\\right)^3 = ${fr(...f3)}$. Et $${min}$ minutes font $${T0}$ secondes.`,
              solution: `Le sable qui reste forme un cône, réduction du grand de rapport $${fr(n, m)}$. Son volume est multiplié par $\\left(${fr(n, m)}\\right)^3 = ${fr(...f3)}$.\n\nLe sable s'écoule régulièrement : la durée est proportionnelle au volume. Il reste donc $${fr(...f3)}$ de $${T0}$ secondes, soit $${reste}$ secondes.\n\n${enc ? `Le cône sera vide dans $${reste}$ secondes.` : `Le sable s'écoule depuis $${T0} - ${reste} = ${rp}$ secondes.`}`,
              fautes: [{ a: [rep(rond(T0 * k)), rep(rond(T0 - T0 * k))], m: 'Tu as raisonné sur la hauteur. Le petit cône est aussi plus étroit : compare les volumes.' }, { a: [rep(rond(T0 * k * k)), rep(rond(T0 - T0 * k * k))], m: 'Tu as utilisé la règle des aires, $k^2$. Le temps dépend du volume de sable.' }, { a: String(enc ? T0 - reste : reste), m: enc ? 'C\'est la durée déjà écoulée. Relis la question.' : 'C\'est la durée qu\'il reste à attendre. Relis la question.' }, { a: rep(rond(rp / 60)), m: 'Ta réponse est en minutes. On la demande en secondes.' }]
            });
          },
          () => { // hauteur cachée derrière une demi-diagonale
            const [A, B, D, h, a] = pick(RECT), v = rond(A * B * h / 3);
            return exo({
              title: 'De l\'arête latérale au volume', skill: 'Enchaîner deux fois le théorème de Pythagore et un volume',
              statement: `$SABCD$ est une pyramide à base rectangulaire. Sa hauteur $[SO]$ arrive au centre $O$ du rectangle. On donne $AB = ${A}$ cm, $BC = ${B}$ cm et $SC = ${nb(a)}$ cm.${pyramideFig({ L: `${A} cm`, l: `${B} cm`, h: '?', a: `${txt(a)} cm`, noms: true })}Calculer le volume de cette pyramide, en cm³.`, answer: rep(v),
              hint1: 'Il manque la hauteur. Dans quel triangle rectangle se trouvent $[SO]$ et $[SC]$ ?', hint2: `Dans $ABC$, rectangle en $B$, le théorème de Pythagore donne $AC = ${nb(2 * D)}$ cm. Le point $O$ est le milieu de $[AC]$.`,
              solution: `**Diagonale de la base.** Le triangle $ABC$ est rectangle en $B$ :\n$$AC^2 = ${A}^2 + ${B}^2 = ${nb(4 * D * D)}$$\ndonc $AC = ${nb(2 * D)}$ cm et $OC = ${nb(D)}$ cm.\n\n**Hauteur.** Le triangle $SOC$ est rectangle en $O$ :\n$$SO^2 = ${nb(a)}^2 - ${nb(D)}^2 = ${nb(rond(h * h))}$$\ndonc $SO = ${nb(h)}$ cm.\n\n**Volume.** $\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{3} = ${nb(v)}$ cm³.`,
              fautes: [{ a: rep(rond(A * B * a), 3), m: 'Tu as pris l\'arête latérale pour la hauteur. Elle est penchée, donc plus longue que $SO$.' }, { a: rep(3 * v), m: TIERS }].concat([{ a: rep(h), m: 'C\'est la hauteur $SO$. Il reste à calculer le volume.' }, { a: rep(rond(A * B * h / 2)), m: 'Pour une pyramide, on divise par $3$, et non par $2$.' }])
            });
          },
          () => { // du rapport des aires au rapport des volumes
            const [n, m] = pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [4, 3]]), k = n / m, [u, w] = cherche(() => [rnd(2, 12), rnd(1, 12)], ([x, y]) => { const b1 = x * m * m, v1 = y * m ** 3, h = 3 * v1 / b1; return h >= 3 && h <= 15 && b1 * k * k <= 400 && v1 * k ** 3 <= 1500 && x !== y; });
            const b1 = u * m * m, b2 = u * n * n, v1 = w * m ** 3, v2 = w * n ** 3, sens = pick([true, false]), quoi = pick([['Deux bougies', 'pyramide', 'e'], ['Deux flacons', 'cône', ''], ['Deux moules', 'cône', '']]), [un, deux] = quoi[2] ? ['petite', 'grande'] : ['petit', 'grand'], LE = quoi[2] ? 'la' : 'le', K = fr(n, m), P = (e) => `\\left(${K}\\right)^${e}`, pq = (e) => (m === 1 ? `${n}^${e}` : P(e));
            return exo({
              title: 'Des aires aux volumes', skill: 'Trouver un rapport caché, puis l\'utiliser',
              statement: `${quoi[0]} ont la forme d'${quoi[1] === 'cône' ? 'un cône' : 'une pyramide'}. ${LE[0].toUpperCase()}${LE.slice(1)} ${deux} est un agrandissement ${quoi[2] ? 'de la' : 'du'} ${un}.\n\n${sens ? `Leurs bases ont pour aires $${b1}$ cm² et $${b2}$ cm². ${LE[0].toUpperCase()}${LE.slice(1)} ${un} a un volume de $${v1}$ cm³. Quel est le volume ${quoi[2] ? 'de la' : 'du'} ${deux}, en cm³ ?` : `Leurs volumes sont $${v1}$ cm³ et $${v2}$ cm³. La base ${quoi[2] ? 'de la' : 'du'} ${un} a une aire de $${b1}$ cm². Quelle est l'aire de la base ${quoi[2] ? 'de la' : 'du'} ${deux}, en cm² ?`}`, answer: String(sens ? v2 : b2),
              hint1: `Cherche d'abord le rapport $k$ de l'agrandissement. Les ${sens ? 'aires sont multipliées par $k^2$' : 'volumes sont multipliés par $k^3$'}.`, hint2: sens ? `$k^2 = \\dfrac{${b2}}{${b1}} = ${fr(b2, b1)}$. Quel nombre positif a ce carré ?` : `$k^3 = \\dfrac{${v2}}{${v1}} = ${fr(v2, v1)}$. Quel nombre a ce cube ?`,
              solution: sens ? `**Rapport.** $k^2 = \\dfrac{${b2}}{${b1}} = ${fr(b2, b1)}$, donc $k = ${K}$.\n\n**Volume.** Il est multiplié par $${pq(3)} = ${fr(n ** 3, m ** 3)}$ : $${v1} \\times ${fr(n ** 3, m ** 3)} = ${v2}$.\n\nLe volume cherché est $${v2}$ cm³.` : `**Rapport.** $k^3 = \\dfrac{${v2}}{${v1}} = ${fr(v2, v1)}$, donc $k = ${K}$.\n\n**Aire.** Elle est multipliée par $${pq(2)} = ${fr(n * n, m * m)}$ : $${b1} \\times ${fr(n * n, m * m)} = ${b2}$.\n\nL'aire cherchée est $${b2}$ cm².`,
              fautes: sens ? [{ a: rep(v1 * k * k), m: 'Tu as multiplié le volume par le rapport des aires. Ce nombre est $k^2$ : trouve $k$, puis $k^3$.' }, { a: rep(v1 * k), m: FAUX_K }, { a: String(v1 + b2 - b1), m: 'Tu as ajouté la même quantité. Dans un agrandissement, on multiplie.' }]
                : [{ a: rep(b1 * k ** 3), m: 'Tu as multiplié l\'aire par le rapport des volumes. Ce nombre est $k^3$ : trouve $k$, puis $k^2$.' }, { a: rep(b1 * k), m: 'Tu as trouvé $k$, mais une aire a deux dimensions : elle est multipliée par $k^2$.' }, { a: String(b1 + v2 - v1), m: 'Tu as ajouté la même quantité. Dans un agrandissement, on multiplie.' }]
            });
          }
        ]
      };
    }
  });
})();

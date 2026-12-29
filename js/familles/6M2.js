/** 6M2 (6e, aires) : erreurs reconnues, ['fautes_' + id], et exercices propres au chapitre, ['familles_' + id]. Recalcul : scripts/tests/familles/6M2.js. */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, pl, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, rect, polygone, ligne, T, L } = G.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const net = (x) => Math.round(x * 1e6) / 1e6;
  const somme = (l) => net(l.reduce((s, x) => s + x, 0));
  /** Nombres tous différents : aucune erreur prévue ne donne la bonne réponse ni le nombre d'une autre erreur */
  const differents = (l) => new Set(l.map(net)).size === l.length;
  const TOUR = 'C\'est un calcul de périmètre, la longueur d\'un tour. L\'aire mesure la surface : pense aux rangées de carreaux.';
  const seuls = (l) => l.filter((x) => l.filter((y) => String(y.a) === String(x.a)).length === 1);
  const PLUS = 'Tu as additionné deux longueurs. Pour une aire, imagine les rangées de carreaux : combien de rangées, et combien de carreaux dans chacune ?';
  /** Quadrillage de l colonnes et h lignes, de côté u */
  const quad = (l, h, u, x = 0, y = 0) => range(l + 1).map((i) => L(x + i * u, y, x + i * u, y + h * u, { c: C.gris, w: 0.8 })).join('') + range(h + 1).map((i) => L(x, y + i * u, x + l * u, y + i * u, { c: C.gris, w: 0.8 })).join('');
  const m2 = (u) => `${u}²`;
  const CENT = 'Un carré de côté $10$ fois plus grand contient $10$ rangées de $10$ petits carrés.';

  /** Situations : ce qu'on cherche est une aire (v vrai) ou une longueur, sur le même objet */
  const SITUATIONS = [
    ['la quantité de graines pour semer une pelouse', 'la longueur de clôture à poser autour d\'une pelouse'], ['la quantité de peinture pour repeindre un plafond', 'la longueur de baguette à coller tout autour d\'un plafond'],
    ['la quantité de tissu pour couvrir une table', 'la longueur de ruban à coudre au bord d\'une nappe'], ['le nombre de carreaux pour recouvrir le sol d\'une cuisine', 'la longueur de plinthe à poser au bas des murs d\'une cuisine'],
    ['la place occupée par une photo sur un mur', 'la longueur de bois pour encadrer une photo'], ['la quantité de vernis pour couvrir le dessus d\'un bureau', 'la longueur de bande à coller sur les bords d\'un bureau'],
    ['la surface de glace d\'une patinoire à lisser', 'la distance parcourue en faisant le tour d\'une patinoire'], ['la quantité d\'engrais à répandre sur un champ', 'la distance parcourue en longeant tous les bords d\'un champ'],
    ['la quantité de papier pour fabriquer une affiche', 'la longueur de ruban adhésif à coller autour d\'une affiche'], ['la taille de la moquette qui couvre une chambre', 'la longueur de guirlande qui fait le tour d\'une chambre']];

  /** Objets : aire plausible, puis aires impossibles, avec ce qu'elles représentent */
  const VILLAGE = 'la taille de plusieurs villages', CHAMBRE = 'le sol d\'une chambre', ONGLES = 'la place de quelques ongles', MAIN = 'la place d\'une ou deux paumes de main', TABLE = 'le dessus d\'une petite table', EPINGLE = 'la place de quelques têtes d\'épingle', TERRAIN = 'plus que le sol d\'une grande maison', CAHIER = 'la place d\'une page de cahier';
  const OBJETS = [
    ['d\'une porte de chambre', '2 m²', [['20 dm²', 'à peu près la place de trois pages de cahier'], ['200 cm²', MAIN], ['20 m²', 'le sol d\'une grande chambre']]],
    ['d\'une feuille de papier pour imprimante', '600 cm²', [['60 cm²', 'moins que la place d\'une paume de main'], ['60 dm²', TABLE], ['6 m²', 'le sol d\'une petite pièce']]],
    ['de l\'écran d\'un téléphone', '100 cm²', [['100 mm²', 'la place d\'un ongle'], ['100 dm²', 'un carré d\'un mètre de côté'], ['10 cm²', 'la place de dix ongles']]],
    ['d\'un timbre', '6 cm²', [['6 mm²', EPINGLE], ['6 dm²', CAHIER], ['60 cm²', 'plus que la place d\'une carte à jouer']]],
    ['d\'un terrain de football', '7 000 m²', [['70 m²', 'le sol d\'un appartement'], ['7 km²', VILLAGE], ['700 dm²', 'le sol d\'une petite pièce']]],
    ['du sol d\'une salle de classe', '50 m²', [['5 m²', 'le sol d\'une salle de bain'], ['50 dm²', TABLE], ['5 000 m²', TERRAIN]]],
    ['d\'une pièce de $1$ euro', '4 cm²', [['4 mm²', EPINGLE], ['4 dm²', 'plus que la couverture d\'un livre de poche'], ['4 m²', 'le dessus d\'une table de ping-pong']]],
    ['du dessus d\'une table de ping-pong', '4 m²', [['40 dm²', TABLE], ['400 cm²', 'la place de quatre paumes de main'], ['40 m²', 'le sol d\'un petit appartement']]],
    ['de la couverture d\'un livre de poche', '2 dm²', [['2 cm²', ONGLES], ['2 m²', 'la surface d\'une porte'], ['20 mm²', 'la place d\'un confetti']]],
    ['de la ville de Paris', '105 km²', [['1 km²', 'la taille d\'un petit village'], ['10 000 m²', 'à peine plus qu\'un terrain de football'], ['1 000 m²', 'beaucoup moins qu\'un terrain de football']]],
    ['d\'une carte bancaire', '46 cm²', [['46 mm²', 'la moitié d\'un ongle'], ['46 dm²', TABLE], ['460 cm²', CAHIER]]],
    ['d\'un court de tennis', '260 m²', [['26 m²', 'le sol d\'une très grande chambre'], ['260 dm²', 'plus petit que le dessus d\'une table de ping-pong'], ['26 km²', VILLAGE]]],
    ['d\'une piscine olympique', '1 250 m²', [['125 m²', 'le sol d\'une maison'], ['1 250 dm²', CHAMBRE], ['125 km²', 'plus grand que la ville de Paris']]],
    ['d\'une petite photo à coller dans un album', '150 cm²', [['15 cm²', 'moins que la place d\'une carte à jouer'], ['150 mm²', 'à peine plus que la place d\'un ongle'], ['150 dm²', 'presque la surface d\'une porte']]],
    ['d\'un confetti', '20 mm²', [['20 cm²', 'la place d\'une vingtaine d\'ongles'], ['2 dm²', 'la couverture d\'un livre de poche'], ['200 cm²', MAIN]]],
    ['de la France métropolitaine', '550 000 km²', [['550 km²', 'cinq fois la ville de Paris'], ['5 500 km²', 'à peu près la taille d\'un seul département'], ['550 000 m²', 'moins de cent terrains de football']]]];

  Object.assign(G, {
    fautes_6M2(q, o) {
      const s = q.statement, sans = s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\^2/g, ''), N = o.nombres(sans);
      const etiq = [...s.matchAll(/>([^<>]*\d[^<>]*)<\/text>/g)].flatMap((m) => [...m[1].matchAll(/(\d+(?:,\d+)?) (?:km|m|cm|mm)(?![²\w])/g)].map((x) => Number(x[1].replace(',', '.'))));
      const e = (x, m) => ({ a: net(x), m });
      const titre = q.title.replace(/’/g, '\'').replace(/^Défi : /, '');
      switch (titre) {
        case 'Aire par comptage de carreaux': {
          const R = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"[^>]*fill="rgba\(37/g)].map((m) => [Math.round(m[1] / m[3]), Math.round(m[2] / m[3])]), K = new Set(R.map(String));
          const tour = R.reduce((t, [x, y]) => t + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !K.has(String([x + a, y + b]))).length, 0), l = new Set(R.map((c) => c[0])).size, h = new Set(R.map((c) => c[1])).size;
          return R.length ? l * h === tour ? [e(tour, 'Compte seulement les carreaux colorés : ni les côtés du contour, ni les carreaux vides autour de la figure.')] : [e(tour, 'Tu as compté les côtés de carreaux sur le contour : c\'est le périmètre. Pour l\'aire, compte les carreaux colorés.'), ...(l * h === R.length ? [] : [e(l * h, 'C\'est l\'aire du rectangle qui entoure la figure. Certains de ces carreaux ne sont pas colorés.')])] : [];
        }
        case 'Comparer deux aires en comptant les carreaux':
          return [{ a: /même aire/, m: 'Compte les carreaux de chaque figure, colonne par colonne. Trouves-tu deux fois le même nombre ?' }, { a: /figure/, m: 'Une figure plus haute ou plus large ne recouvre pas toujours plus de carreaux. Compte-les, colonne par colonne.' }];
        case 'Conversion d\'aires': case 'Conversion d\'aires (nombres décimaux)': case 'Conversion d\'aire': {
          const m = s.match(/\$\$([\d{},\\]+)\\text\{\s*(\w+)\}\^2 = \\dots\\text\{\s*(\w+)\}/); if (!m) return [];
          const v = o.nombres(`$${m[1]}$`)[0], petit = ['m', 'dm', 'cm'].indexOf(m[3]) > ['m', 'dm', 'cm'].indexOf(m[2]);
          return [e(petit ? v * 10 : v / 10, `Tu as utilisé $10$, comme pour des longueurs. ${CENT}`), e(petit ? v / 100 : v * 100, petit ? `Tu as divisé. Le ${m[3]}² est plus petit que le ${m[2]}² : il en faut davantage pour la même surface.` : `Tu as multiplié. Le ${m[3]}² est plus grand que le ${m[2]}² : il en faut moins pour la même surface.`),
            e(petit ? v / 10 : v * 10, `Vérifie deux choses : le nombre $10$ sert pour des longueurs, et il faut ${petit ? 'davantage de petits carrés' : 'moins de grands carrés'}.`), e(petit ? v * 1000 : v / 1000, 'Tu as utilisé $1\\,000$. Combien de petits carrés y a-t-il dans le grand : $10$ rangées de combien ?')];
        }
        case 'Aire d\'un rectangle': case 'Aire d\'un rectangle (décimaux)': case 'Ne pas confondre aire et périmètre': {
          const D = etiq.length > 1 ? etiq : N, a = D[0], b = D.length > 1 ? D[1] : a;
          if (!q.options) return [e(2 * (a + b), TOUR), e(a + b, PLUS)];
          const val = (t) => o.nombres(t.replace(/\^2/g, ''))[0], aire = /Quelle est son aire/.test(s), carre = (t) => /\^2/.test(t);
          return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
            if (aire) return { a: t, m: !carre(t) ? 'Une aire s\'écrit avec une unité « carrée », comme le cm². Le cm mesure une longueur.' : val(t) === net(a + b) ? PLUS : val(t) === net(2 * (a + b)) ? TOUR : 'Ce nombre est deux fois trop grand pour ces dimensions. Compte les rangées de carreaux une seule fois.' };
            return { a: t, m: carre(t) ? 'Un périmètre est une longueur : il s\'écrit en cm. Le cm² est une unité d\'aire.' : val(t) === net(a * b) ? 'Tu as multiplié les deux dimensions : c\'est le calcul de l\'aire. Le périmètre est la longueur du tour.' : 'Il manque des côtés dans ton addition. Un rectangle a deux longueurs et deux largeurs.' };
          });
        }
        case 'Aire d\'un carré': { const c = N[0]; return [e(4 * c, 'Tu as calculé $4 \\times$ côté : c\'est le périmètre du carré. L\'aire compte les carreaux : combien de rangées, de combien de carreaux ?'), e(2 * c, 'Tu as multiplié le côté par $2$, ou additionné deux côtés. L\'aire du carré est le côté multiplié par **lui-même**.')]; }
        case 'Choisir une unité adaptée': {
          const tour = /le tour/.test(s);
          return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => ({ a: t, m: tour ? 'Le tour est une longueur. Les unités « carrées » mesurent des surfaces.' : !/\^2/.test(t) ? 'Le mètre mesure une longueur. Pour une surface, il faut une unité « carrée ».' : /km/.test(t) ? 'Un km² est un carré de $1$ km de côté : c\'est la taille d\'un petit village.' : /mm/.test(t) ? 'Un mm² est un carré de $1$ mm de côté : c\'est minuscule. Il en faudrait beaucoup trop.' : /cm/.test(t) ? 'Un cm² est à peu près la taille d\'un ongle. Est-ce pratique pour mesurer cette surface ?' : 'Un m² est un carré de $1$ m de côté. Compare-le à la surface à mesurer.' }));
        }
        case 'Découper et recoller : aire et périmètre':
          if (/en jetant/.test(s)) return [{ a: /la même aire/, m: 'Un morceau a été jeté. Compte les carreaux de chaque figure : y en a-t-il autant ?' }, { a: /périmètre/, m: 'Étudie les deux grandeurs l\'une après l\'autre : les carreaux pour l\'aire, le tour pour le périmètre. As-tu suivi aussi les bords créés par la découpe ?' }];
          return [{ a: /aire différente|une aire et un périmètre différents/, m: 'Les deux figures sont faites des mêmes morceaux, sans trou ni chevauchement. La surface à colorier a-t-elle changé ?' }, { a: /périmètre/, m: 'Étudie les deux grandeurs l\'une après l\'autre : les morceaux pour l\'aire, le tour pour le périmètre. As-tu compté les côtés de carreaux sur chaque contour ?' }];
        case 'Comparer les aires ou les périmètres de deux figures': {
          const mot = /grand périmètre/.test(s) ? 'le périmètre, c\'est-à-dire la longueur du tour,' : 'l\'aire, c\'est-à-dire la surface,';
          return [{ a: /égaux/, m: `Calcule ${mot} de chaque figure : les deux nombres sont-ils les mêmes ?` }, { a: /./, m: `Relis la question : on compare ${mot} des deux figures. Fais les deux calculs avant de choisir.` }];
        }
        case 'Retrouver une dimension': { const [A, a] = N; return [e(A - a, 'Tu as soustrait. L\'aire est le **produit** des deux dimensions : cherche le facteur qui manque.'), e(A * a, 'Tu as multiplié. L\'aire est déjà le produit des deux dimensions : on fait l\'opération inverse.'), e(A / 2 - a, 'Tu as fait comme si le nombre donné était un périmètre. Ici, c\'est une aire.')]; }
        case 'Du périmètre à l\'aire d\'un carré': { const P = N[0]; return [e(P / 4, 'C\'est la longueur du côté. Il reste à calculer l\'aire.'), e(P * P, 'Tu as multiplié le périmètre par lui-même. Il faut d\'abord trouver le côté.'), e(P * P / 4, 'Tu as pris la moitié du périmètre comme côté. Un carré a quatre côtés égaux.'), e(P / 2, 'Tu as doublé le côté, ou partagé le périmètre en deux. L\'aire est le côté multiplié par lui-même.')]; }
        case 'Corriger l\'erreur : aire ou périmètre': { const [a, b] = N; return /Quel est le périmètre/.test(q.statement) ? [e(a * b, 'Longueur $\\times$ largeur, c\'est un calcul d\'aire. Le périmètre est la longueur du tour.'), e(a + b, 'Tu as compté deux côtés seulement. Fais le tour complet du rectangle.')] : [e(2 * (a + b), TOUR), e(a + b, PLUS)]; }
        case 'Corriger l\'erreur : aire d\'un triangle rectangle': case 'aire d\'un triangle rectangle (pour aller plus loin)': { const [a, b] = N.length > 1 && /mesurent/.test(sans) ? o.nombres(sans.slice(sans.indexOf('mesurent'))) : etiq; return [e(a * b, 'C\'est l\'aire du rectangle entier. Combien de triangles identiques contient-il ?'), e(a + b, 'Tu as additionné les deux côtés. Commence par l\'aire du rectangle qui contient le triangle.'), e((a + b) / 2, 'Tu as additionné les côtés, puis pris la moitié. L\'aire du rectangle est un **produit**.'), e(2 * a * b, 'Tu as doublé l\'aire du rectangle. Le triangle est-il plus grand ou plus petit que lui ?')]; }
        case 'Trouver l\'erreur : aire ou périmètre': case 'Trouver l\'erreur : aire d\'un triangle rectangle':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Refais chaque ligne dans l\'ordre, et demande-toi à chaque fois quelle surface ou quelle longueur elle calcule.' }];
        case 'Aire avec des unités différentes': { const [M, c] = N; return [e(M * c, 'Tu as multiplié des mètres par des centimètres. Écris d\'abord les deux longueurs en centimètres.'), e(10 * M * c, 'La conversion est fausse. Combien de centimètres y a-t-il dans $1$ m ?'), e(2 * (100 * M + c), TOUR), e(100 * M + c, PLUS), e(M * c / 100, 'Ce nombre est l\'aire en m². On la demande en cm².')]; }
        case 'Aire d\'une figure composée': {
          const [W, H, a, b] = etiq; if (!b) return [];
          return seuls([e(W * H, 'C\'est l\'aire du grand rectangle, sans enlever le coin qui manque.'), e(W * H + a * b, 'Tu as ajouté le petit rectangle. Ce coin ne fait pas partie de la figure.'), e((W - a) * (H - b), 'Tu as soustrait les longueurs avant de multiplier. Ce calcul ne garde qu\'un morceau de la figure.'), e(2 * (W + H), TOUR), e(a * b, 'C\'est l\'aire du coin qui manque. On demande celle de la figure.'), e((W - a) * H + W * (H - b), 'Tes deux rectangles se chevauchent : un morceau est compté deux fois.')]);
        }
        case 'Aire d\'une figure découpée en rectangles': {
          const D = etiq; if (D.length !== 6) return []; const S = [0, 1, 2].map((i) => D[2 * i] * D[2 * i + 1]), t = somme(S), l = D[0] + D[2] + D[4];
          return [{ a: S.map((x) => t - x), m: 'Ce nombre ne compte que deux des trois rectangles.' }, e(l * D[1], 'C\'est l\'aire du grand rectangle qui entoure la figure. Elle compte des morceaux vides.'), e(l * (D[1] + D[3] + D[5]), 'Tu as multiplié la somme des largeurs par la somme des hauteurs. Calcule plutôt chaque rectangle séparément.'), ...(S.some((x) => t - x === somme(D)) ? [] : [e(somme(D), 'Tu as additionné toutes les longueurs. Pour chaque rectangle, multiplie la largeur par la hauteur.')])];
        }
        case 'Aire d\'un cadre': { const [W, H, a, b] = N; return [e(W * H, 'C\'est l\'aire du grand rectangle. L\'ouverture n\'est pas colorée : il faut l\'enlever.'), e((W - a) * (H - b), 'Tu as soustrait les longueurs avant de multiplier. Calcule plutôt les deux aires, puis leur différence.'), e(W * H + a * b, 'Tu as ajouté l\'aire de l\'ouverture. Cette partie a été découpée.'), e(a * b, 'C\'est l\'aire de l\'ouverture. On demande celle de la partie colorée.'), e(2 * (W + H) - 2 * (a + b), 'Tu as utilisé des périmètres. Pour une surface, on multiplie la longueur par la largeur.')]; }
        case 'Pour aller plus loin : aire par découpage en rectangle et triangle rectangle': {
          if (etiq.length < 3) return []; const [a, g, h] = etiq;
          return [e(a * h, 'C\'est l\'aire du rectangle seul. Il reste à ajouter celle du triangle.'), e(g * h, 'C\'est l\'aire d\'un grand rectangle qui entoure la figure. Le triangle n\'en remplit que la moitié d\'un bout.'), e(a * h + g * h / 2, 'La base du triangle n\'est pas toute la longueur du bas. Enlève d\'abord la longueur du rectangle.'), e((g - a) * h / 2, 'C\'est l\'aire du triangle seul. Il reste à ajouter celle du rectangle.')];
        }
        case 'Même périmètre, aires différentes': { const [a, b] = N; return [e(a * b, 'C\'est l\'aire du rectangle. Le carré a le même périmètre, pas forcément la même aire.'), e(2 * (a + b), 'C\'est le périmètre commun aux deux figures. Il sert à trouver le côté du carré.'), e((a + b) / 2, 'C\'est le côté du carré. Il reste à calculer son aire.'), e((a + b) * (a + b), 'Tu as pris la moitié du périmètre comme côté. Un carré a quatre côtés égaux.')]; }
        case 'Peindre un mur': {
          const [W, H, w, h, c] = N, x = net((W * H - w * h) / c), haut = Math.ceil(x);
          return [...(Math.floor(x) !== haut && Math.floor(x) ? [e(Math.floor(x), 'Avec ce nombre de pots, il reste un morceau de mur sans peinture.')] : []), ...(Math.ceil(net(W * H / c)) === haut ? [] : [e(Math.ceil(net(W * H / c)), 'As-tu enlevé la fenêtre ? On ne la peint pas.')]), e(net(W * H - w * h), 'C\'est l\'aire à peindre, en m². On demande un nombre de pots.'), e(W * H, 'C\'est l\'aire du mur entier, en m². On demande un nombre de pots.')];
        }
        case 'Carreler une pièce': case 'Carrelage': {
          const [a, b, c] = N, l = net(100 * a / c), h = net(100 * b / c);
          return [e(l + h, 'C\'est une somme. Les carreaux forment des rangées complètes : on multiplie.'), e(2 * (l + h), 'Tu as compté des carreaux le long du tour. Il faut recouvrir toute la surface.'), ...([2 * (l + h), l + h].includes(net(100 * a * b / c)) ? [] : [e(net(100 * a * b / c), 'Tu as converti une seule longueur, ou divisé une seule fois. Compte les carreaux d\'une rangée, puis les rangées.')]), { a: [l, h], m: 'C\'est le nombre de carreaux le long d\'un seul côté de la pièce.' }, ...([l, h, l + h].includes(a * b) ? [] : [e(a * b, 'C\'est l\'aire de la pièce, en m². Un carreau est beaucoup plus petit qu\'un m².')])];
        }
        case 'Aire ou périmètre ?':
          return [{ a: /aire vaut\D*20/, m: 'Les deux nombres sont échangés. Côté $\\times$ côté donne la surface, et $4 \\times$ côté donne le tour.' }, { a: /tous les deux/, m: 'Calcule les deux séparément : côté $\\times$ côté pour l\'aire, $4 \\times$ côté pour le périmètre.' }, { a: /aire vaut\D*10/, m: 'Pour l\'aire, tu as doublé le côté. L\'aire du carré est le côté multiplié par lui-même.' }];
        case 'Figure en L': { const [a, b, c] = N; return [e(a * b, 'C\'est l\'aire du grand rectangle, sans enlever le coin.'), e(a * b + c * c, 'Tu as ajouté le coin. Il a été retiré du jardin.'), e(a * b - c, 'Tu as enlevé une longueur, pas une aire. Quelle est l\'aire du coin carré ?'), e(a * b - 4 * c, 'Tu as enlevé le périmètre du coin. Il faut enlever son aire.'), e((a - c) * (b - c), 'Tu as soustrait les longueurs avant de multiplier. Calcule plutôt les deux aires.')]; }
        default: return [];
      }
    },

    familles_6M2() {
      return {
        1: [
          () => { // première rangée et première colonne posées
            const [l, h] = cherche(() => [rnd(5, 12), rnd(3, 8)], ([a, b]) => a !== b && differents([a * b, a + b - 1, a + b, (a - 1) * (b - 1), 2 * (a + b)])), u = Math.min(28, 300 / l), haut = pick([true, false]), gauche = pick([true, false]);
            const y = haut ? 0 : h - 1, x = gauche ? 0 : l - 1, o = { fond: C.bleu, f: 0.3, w: 1.3 };
            const s = rect(0, 0, l * u, h * u, { w: 2.4 }) + range(l).map((i) => rect(i * u, y * u, u, u, o)).join('') + range(h).filter((j) => j !== y).map((j) => rect(x * u, j * u, u, u, o)).join('');
            return exo({
              title: 'Un pavage à terminer', skill: 'Déterminer une aire par pavage',
              statement: `On veut recouvrir ce rectangle de carreaux identiques. La rangée du ${haut ? 'haut' : 'bas'} et la colonne de ${gauche ? 'gauche' : 'droite'} sont déjà posées.${fig(`Rectangle à paver. La rangée du ${haut ? 'haut' : 'bas'}, complète, contient ${l} carreaux. La colonne de ${gauche ? 'gauche' : 'droite'}, complète, contient ${h} carreaux. Le carreau du coin est dans les deux. Le reste du rectangle est vide.`, s)}Combien de carreaux y aura-t-il **en tout**, quand le rectangle sera recouvert ?`, answer: String(l * h),
              hint1: 'Toutes les rangées auront le même nombre de carreaux.', hint2: `Une rangée contient $${l}$ carreaux. La colonne posée te dit combien il y a de rangées.`,
              solution: `Il y aura $${h}$ rangées de $${l}$ carreaux.\n\n$${h} \\times ${l} = ${h * l}$ : il y aura $${h * l}$ carreaux en tout.`,
              fautes: [{ a: l + h - 1, m: 'C\'est le nombre de carreaux déjà posés. Imagine maintenant toutes les rangées remplies.' }, { a: l + h, m: 'Tu as additionné une rangée et une colonne. Il faut compter toutes les rangées.' }, { a: (l - 1) * (h - 1), m: 'C\'est le nombre de carreaux qui restent à poser. On demande le total.' }, { a: 2 * (l + h), m: 'Tu as fait le tour du rectangle. Il faut compter les carreaux de toute la surface.' }]
            });
          },
          () => { // une partie du mètre carré
            const [g, p] = pick([['m', 'dm'], ['dm', 'cm']]), n = cherche(() => rnd(3, 97), (x) => x % 10 !== 0), u = 20, d = Math.floor(n / 10), r = n % 10, bleu = { fond: C.bleu, f: 0.35, w: 0 };
            const s = (d ? rect(0, 0, 10 * u, d * u, bleu) : '') + rect(0, d * u, r * u, u, bleu) + quad(10, 10, u) + rect(0, 0, 10 * u, 10 * u, { w: 2.2 }) + T(5 * u, 10 * u + 20, `1 ${g}`) + T(10 * u + 9, 5 * u + 5, `1 ${g}`, { a: 'start' });
            return exo({
              title: 'Une partie du grand carré', skill: 'Relier deux unités d\'aire',
              statement: `Ce carré a une aire de $1$ ${m2(g)}. Il est pavé de petits carrés de $1$ ${p} de côté.${fig(`Carré de 1 ${g} de côté, partagé en 10 rangées de 10 petits carrés. En bleu : ${d ? `${d} ${pl(d, 'rangée complète', 'rangées complètes')} en haut, puis ` : ''}${r} ${pl(r, 'petit carré', 'petits carrés')} dans la rangée ${d ? 'suivante' : 'du haut'}.`, s)}Quelle est l'aire de la partie bleue, **en ${m2(g)}** ?`, answer: rep(net(n / 100)),
              hint1: 'En combien de petits carrés le grand carré est-il partagé ?', hint2: `Un petit carré est un centième du grand : son aire est $0{,}01$ ${m2(g)}.`,
              solution: `Le grand carré contient $10 \\times 10 = 100$ petits carrés. Un petit carré a donc une aire de $\\dfrac{1}{100}$ ${m2(g)}.\n\nIl y a $${n}$ ${pl(n, 'petit carré bleu', 'petits carrés bleus')} : l'aire bleue est $\\dfrac{${n}}{100}$ ${m2(g)}, soit $${nb(net(n / 100))}$ ${m2(g)}.`,
              fautes: [{ a: n, m: `C'est le nombre de petits carrés, donc l'aire en ${m2(p)}. On la demande en ${m2(g)}.` }, { a: net(n / 10), m: `Le côté est partagé en $10$, mais la surface est partagée en $10$ rangées de $10$ petits carrés.` }, { a: net(1 - n / 100), m: 'C\'est l\'aire de la partie qui n\'est pas bleue.' }]
            });
          },
          () => { // aire ou longueur
            const S = tire(SITUATIONS, 4), v = cherche(() => S.map(() => pick([true, false])), (l) => l.includes(true) && l.includes(false));
            return multi({
              titre: 'A-t-on besoin d\'une aire ?', competence: 'Distinguer une aire et une longueur', sujet: 'On veut calculer chacune de ces quantités.', question: 'Quelles quantités demandent de connaître une aire ?',
              propositions: S.map(([a, l], i) => ({ t: v[i] ? a : l, v: v[i], p: v[i] ? 'On recouvre une surface : il faut une aire.' : 'On suit un bord : il faut une longueur, pas une aire.' })),
              indice: 'Imagine ton doigt : suit-il un bord, ou frotte-t-il toute la surface ?', indice2: 'Recouvrir, peindre, semer : c\'est une surface. Entourer, longer, border : c\'est une longueur.'
            });
          }
        ],
        2: [
          () => { // moitiés de carreaux
            const [H, plein, demi] = cherche(() => { const p = [rnd(1, 3)]; range(rnd(4, 6)).forEach(() => p.push(p[p.length - 1] + rnd(-1, 1))); return [p, somme(p.slice(1).map((x, i) => Math.min(x, p[i]))), p.slice(1).filter((x, i) => x !== p[i]).length]; }, ([p, , d]) => Math.min(...p) > 0 && Math.max(...p) < 5 && d > 1 && p.slice(2).some((x, i) => x === p[i + 1])), n = H.length - 1, h = Math.max(...H), u = 30;
            const A = net(plein + demi / 2), P = [...H.map((x, i) => [(i + 1) * u, (h + 1 - x) * u]), [(n + 1) * u, (h + 1) * u], [u, (h + 1) * u]];
            const s = polygone(P, { fond: C.bleu, f: 0.28, c: C.bleu, w: 0 }) + quad(n + 2, h + 2, u) + polygone(P, { c: C.bleu, w: 2.6 });
            return exo({
              title: 'Des moitiés de carreaux', skill: 'Déterminer une aire sur un quadrillage',
              statement: `Chaque carreau du quadrillage a une aire de $1$ cm². Quelle est l'aire de la figure bleue, en cm² ?${fig(`Figure bleue sur un quadrillage, posée sur une ligne horizontale. Sur les traits verticaux, de gauche à droite, sa hauteur en carreaux est : ${H.join(', ')}. Son bord du haut relie ces points ; quand il monte ou descend, il suit la diagonale d'un carreau.`, s)}`, answer: rep(A),
              hint1: 'Compte d\'abord les carreaux entiers. Un carreau coupé selon sa diagonale compte pour une moitié.', hint2: `Il y a $${demi}$ moitiés de carreau. Deux moitiés font un carreau.`,
              solution: `On compte $${plein}$ carreaux entiers et $${demi}$ moitiés de carreau.\n\n$${demi}$ moitiés font $${nb(net(demi / 2))}$ ${pl(demi / 2, 'carreau', 'carreaux')}, donc l'aire est $${plein} + ${nb(net(demi / 2))} = ${nb(A)}$ cm².`,
              fautes: [{ a: plein + demi, m: 'Chaque carreau coupé a été compté comme un carreau entier. Il n\'en reste que la moitié.' }, { a: plein, m: 'Tu as compté les carreaux entiers seulement. Les moitiés font aussi partie de la figure.' }]
            });
          },
          () => { // ordre de grandeur
            const [nom, bon, faux] = pick(OBJETS), f = (t) => t.replace(/^([\d ]+) /, (m, n) => `$${n.replace(/ /g, '\\,')}$ `);
            return qcm({
              title: 'Quelle aire est possible ?', skill: 'Estimer une aire', statement: `Une seule de ces aires est possible. Quelle est l'aire ${nom} ?`,
              bon: f(bon), faux: melange(faux).map(([t, m]) => [f(t), `${f(t)}, c'est ${m}. Est-ce la bonne taille ?`]),
              hint1: 'Compare avec ce que tu connais : un ongle, une main, le sol d\'une pièce.', hint2: 'Repères : $1$ cm², un ongle ; $1$ dm², une paume de main ; $1$ m², un peu plus de la moitié d\'une porte ; $1$ km², un petit village.',
              solution: `On compare chaque aire à un objet connu, et on garde celle qui a la bonne taille.\n\n${faux.map(([t, m]) => `• ${f(t)} : c'est ${m}.`).join('\n')}\n\nL'aire ${nom} est à peu près ${f(bon)}.`
            });
          },
          () => { // comparer dans la même unité
            const grand = pick([true, false]), ecrit = [(d) => [net(d / 100), 'm²'], (d) => [d, 'dm²'], (d) => [net(d * 100), 'cm²']];
            const V = cherche(() => melange([0, 1, 2, rnd(0, 2)]).map((k) => { const d = pick([rnd(12, 98), rnd(12, 98), 10 * rnd(2, 9)]); return { d, n: ecrit[k](d)[0], u: ecrit[k](d)[1] }; }), (l) => {
              if (!differents(l.map((x) => x.d)) || !differents(l.map((x) => x.n))) return false;
              const t = l.slice().sort((a, b) => (grand ? b.d - a.d : a.d - b.d)), brut = l.slice().sort((a, b) => (grand ? b.n - a.n : a.n - b.n)); return brut[0] !== t[0] && Math.abs(t[0].d - t[1].d) < 30;
            });
            const fem = pick([true, false]), quoi = fem ? 'affiche' : 'tapi'; V.forEach((x, i) => { x.c = (fem ? ['l\'affiche rouge', 'l\'affiche bleue', 'l\'affiche verte', 'l\'affiche jaune'] : ['le tapis rouge', 'le tapis bleu', 'le tapis vert', 'le tapis jaune'])[i]; });
            const t = V.slice().sort((a, b) => (grand ? b.d - a.d : a.d - b.d)), dit = (x) => `$${nb(x.n)}$ ${x.u}`, mot = grand ? 'grande' : 'petite';
            return qcm({
              title: 'Comparer des aires', skill: 'Comparer des aires écrites dans des unités différentes', statement: `Voici les aires de quatre ${quoi}s.\n\n${V.map((x) => `• ${x.c} : ${dit(x)}`).join('\n')}\n\n${fem ? 'Quelle affiche' : 'Quel tapis'} a la plus **${mot}** aire ?`, bon: t[0].c,
              faux: t.slice(1).map((x) => [x.c, `${x.u === 'dm²' ? 'Cette aire est déjà en dm².' : `En dm², cela fait $${nb(x.d)}$ dm².`} Écris aussi les autres aires en dm², puis compare.`]),
              hint1: 'Les unités sont différentes : on ne compare pas directement les nombres.', hint2: 'Écris tout en dm² : $1$ m² $= 100$ dm² et $100$ cm² $= 1$ dm².',
              solution: `On écrit toutes les aires en dm² :\n${V.map((x) => `• ${dit(x)}${x.u === 'dm²' ? '' : ` $= ${nb(x.d)}$ dm²`}`).join('\n')}\n\nLa plus ${mot} aire est ${dit(t[0])} : c'est celle ${fem ? 'de' : 'du'} ${fem ? t[0].c : t[0].c.slice(3)}.`
            });
          },
          () => { // un carreau de plus ou de moins
            const plus = pick([true, false]), effet = pick([-1, 0, 1]);
            const [H, i] = cherche(() => { const h = range(rnd(4, 6)).map(() => rnd(1, 4)); return [h, rnd(0, h.length - 1)]; }, ([h, k]) => { const v = [h[k - 1] || 0, h[k + 1] || 0]; return (plus ? h[k] < 4 : h[k] > 1) && effet === 1 - v.filter((x) => (plus ? x > h[k] : x < h[k])).length && new Set(h).size > 1; });
            const n = H.length, h = 4, u = 27, tour = (l) => 2 * n + l[0] + l[n - 1] + somme(l.slice(1).map((x, k) => Math.abs(x - l[k]))), A = H.slice(); A[i] += plus ? 1 : -1;
            const j = plus ? H[i] + 1 : H[i], bas = h + 0.5, s = quad(n, h, u, 0, 0.5 * u) + H.map((x, k) => range(x).filter((y) => plus || k !== i || y !== x - 1).map((y) => rect(k * u, (bas - y - 1) * u, u, u, { fond: C.bleu, f: 0.35, w: 1.2 })).join('')).join('') + rect(i * u, (bas - j) * u, u, u, { fond: C.orange, f: plus ? 0.3 : 0.6, c: C.orange, w: 2.4, d: plus ? '5 4' : undefined });
            const aire = plus ? 'l\'aire augmente' : 'l\'aire diminue', per = { '-1': 'le périmètre diminue', 0: 'le périmètre ne change pas', 1: 'le périmètre augmente' }, p1 = tour(H), p2 = tour(A), D = somme(H);
            return qcm({
              title: 'Un carreau de plus ou de moins', skill: 'Distinguer aire et périmètre',
              statement: `La figure est formée de carreaux ${plus ? 'bleus. On lui **ajoute** le carreau orange, en pointillés.' : 'bleus et d\'un carreau orange. On **enlève** le carreau orange.'}${fig(`Figure sur un quadrillage, posée sur une ligne horizontale. Nombre de carreaux dans chaque colonne, de gauche à droite : ${H.join(', ')}. ${plus ? `On ajoute un carreau orange en haut de la colonne ${i + 1}.` : `Le carreau du haut de la colonne ${i + 1}, orange, est enlevé.`}`, s)}Que deviennent l'aire et le périmètre ?`,
              bon: `${aire}, ${per[effet]}`,
              faux: [-1, 0, 1].filter((x) => x !== effet).map((x) => [`${aire}, ${per[x]}`, `${x === (plus ? 1 : -1) ? 'Le périmètre ne suit pas toujours l\'aire. ' : ''}Compte les côtés de carreaux sur le contour, avant puis après. Certains disparaissent, d'autres apparaissent.`]).concat([[`l'aire ne change pas, ${per[effet]}`, `On ${plus ? 'ajoute' : 'enlève'} un carreau : la surface est-elle restée la même ?`]]),
              hint1: 'Étudie l\'aire et le périmètre séparément.', hint2: `Pour le périmètre, compte les côtés du carreau orange qui sont sur le contour avant, puis ceux qui y sont après.`,
              solution: `**Aire** : elle passe de $${D}$ à $${D + (plus ? 1 : -1)}$ carreaux.\n\n**Périmètre** : $${2 - effet}$ ${effet === 1 ? 'côté de carreau disparaît' : 'côtés de carreau disparaissent'} du contour, et $${2 + effet}$ ${effet === -1 ? 'apparaît' : 'apparaissent'}. Le tour passe de $${p1}$ à $${p2}$ côtés de carreau.\n\nDonc ${aire} et ${per[effet]}.`
            });
          }
        ],
        3: [
          () => { // choisir le calcul d'après la figure
            const k = rnd(0, 4), [W, H, a, b] = cherche(() => [rnd(9, 14), rnd(6, 9), rnd(3, 6), rnd(2, 4)], ([W, H, a, b]) => b < H - 2 && a < W - 4 && (k !== 1 || b !== H - b) && differents([W * H - a * b, W * H + a * b, (W - a) * (H - b), W * H, 2 * (W + H)]) && differents([(W - a) * H + a * (H - b), W * H, (W - a) * H, W * (2 * H - b), 2 * (W + H)]) && differents([W * (H - b) + a * b, W * (H - b) - a * b, W * H, (W + a) * H, W * (H - b)]));
            const u = 230 / W, h = H - b, c = W - a, x = k === 4 ? rnd(2, W - a - 2) : rnd(1, W - a - 1), P = (l) => l.map(([i, j]) => [i * u, j * u]), cm = (n) => `${n} cm`, tir = { c: C.rouge, d: '5 4', w: 1.8 }, bleu = { fond: C.bleu, f: 0.22, w: 2.4 };
            const lab = (i, j, n, ancre, dy = 5) => T(i * u + (ancre === 'end' ? -7 : ancre === 'start' ? 7 : 0), j * u + dy, cm(n), { a: ancre || 'middle', t: 13 });
            const L1 = [[0, 0], [c, 0], [c, b], [W, b], [W, H], [0, H]], m1 = `${W} \\times ${H}`, m2x = `${a} \\times ${b}`;
            const cadreFaux = [[`$${m1} + ${m2x}$`, 'Le petit rectangle ne fait pas partie de la figure bleue. Faut-il ajouter son aire ?'], [`$(${W} - ${a}) \\times (${H} - ${b})$`, 'Tu soustrais des longueurs avant de multiplier. Ce calcul donne un rectangle plus petit, pas la figure bleue.'], [`$${m1}$`, 'C\'est l\'aire du grand rectangle entier. La figure bleue ne le remplit pas.'], [`$2 \\times (${W} + ${H})$`, 'C\'est un calcul de périmètre. Pour une aire, on cherche des rectangles et on multiplie leurs dimensions.']];
            const F = [
              () => ({ s: polygone(P(L1), bleu) + ligne(P([[c, 0], [W, 0], [W, b]]), tir) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + lab(c + a / 2, 0, a, '', -8) + lab(W, b / 2, b, 'start'), dit: `Grand rectangle de ${W} cm sur ${H} cm auquel il manque un coin de ${a} cm sur ${b} cm, en pointillés`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On complète la figure en un grand rectangle, puis on enlève le coin.' }),
              () => ({ s: polygone(P(L1), bleu) + L(c * u, b * u, c * u, H * u, tir) + lab(c / 2, H, c, '', 19) + lab(c + a / 2, H, a, '', 19) + lab(0, H / 2, H, 'end') + lab(W, b + h / 2, h, 'start'), dit: `Deux rectangles collés, séparés par des pointillés : à gauche, ${c} cm de large et ${H} cm de haut ; à droite, ${a} cm de large et ${h} cm de haut`, bon: `${c} \\times ${H} + ${a} \\times ${h}`,
                faux: [[`$(${c} + ${a}) \\times ${H}$`, 'C\'est l\'aire d\'un grand rectangle. Le morceau de droite est moins haut que celui de gauche.'], [`$${c} \\times ${H}$`, 'C\'est l\'aire d\'un seul des deux rectangles.'], [`$(${c} + ${a}) \\times (${H} + ${h})$`, 'Tu additionnes toutes les largeurs et toutes les hauteurs. Traite chaque rectangle séparément.'], [`$2 \\times (${c} + ${a} + ${H})$`, 'C\'est un calcul de périmètre. Pour une aire, on multiplie les dimensions de chaque rectangle.']], r: 'Les pointillés découpent la figure en deux rectangles : on additionne leurs aires.' }),
              () => ({ s: polygone(P([[0, b], [x, b], [x, 0], [x + a, 0], [x + a, b], [W, b], [W, H], [0, H]]), bleu) + L(x * u, b * u, (x + a) * u, b * u, tir) + lab(W / 2, H, W, '', 19) + lab(0, b + h / 2, h, 'end') + lab(x + a / 2, 0, a, '', -8) + lab(x + a, b / 2, b, 'start'), dit: `Rectangle de ${W} cm sur ${h} cm, surmonté d'un petit rectangle de ${a} cm de large et ${b} cm de haut ; des pointillés les séparent`, bon: `${W} \\times ${h} + ${m2x}`,
                faux: [[`$${W} \\times (${h} + ${b})$`, 'Ce grand rectangle entoure la figure : il compte aussi les deux coins vides du haut.'], [`$(${W} + ${a}) \\times (${h} + ${b})$`, 'Tu additionnes toutes les largeurs et toutes les hauteurs. Traite chaque rectangle séparément.'], [`$${W} \\times ${h} - ${m2x}$`, 'Le petit rectangle du haut fait partie de la figure bleue. Faut-il l\'enlever ?'], [`$${W} \\times ${h}$`, 'C\'est l\'aire du rectangle du bas seulement.']], r: 'Les pointillés découpent la figure en deux rectangles : on additionne leurs aires.' }),
              () => ({ s: polygone(P([[0, 0], [x, 0], [x, b], [x + a, b], [x + a, 0], [W, 0], [W, H], [0, H]]), bleu) + L(x * u, 0, (x + a) * u, 0, tir) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + lab(x + a / 2, 0, a, '', -8) + T((x + a / 2) * u, b * u / 2 + 5, cm(b), { t: 13 }) + L((x + a) * u - 5, 4, (x + a) * u - 5, b * u - 4, { c: C.gris, w: 1.4 }), dit: `Grand rectangle de ${W} cm sur ${H} cm, creusé en haut par un creux rectangulaire de ${a} cm de large et ${b} cm de profondeur`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On complète la figure en un grand rectangle, puis on enlève le creux.' }),
              () => { const y = Math.max(1.5, (H - b) / 2); return { s: polygone(P([[0, 0], [W, 0], [W, H], [0, H]]), bleu) + polygone(P([[x, y], [x + a, y], [x + a, y + b], [x, y + b]]), { fond: C.fond, f: 1, w: 2 }) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + T((x + a / 2) * u, y * u - 6, cm(a), { t: 13 }) + T((x + a / 2) * u, (y + b / 2) * u + 5, cm(b), { t: 13 }) + L((x + a) * u - 5, y * u + 4, (x + a) * u - 5, (y + b) * u - 4, { c: C.gris, w: 1.4 }), dit: `Rectangle bleu de ${W} cm sur ${H} cm, percé d'un trou rectangulaire de ${a} cm de large et ${b} cm de haut`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On calcule l\'aire du grand rectangle, puis on enlève celle du trou.' }; }
            ][k]();
            return qcm({
              title: 'Quel calcul pour cette aire ?', skill: 'Choisir un découpage', statement: `Tous les angles sont droits. Quel calcul donne l'aire de la figure bleue, en cm² ?${fig(`${F.dit}.`, F.s)}`,
              bon: `$${F.bon}$`, faux: melange(F.faux), hint1: 'Quels rectangles vois-tu ? Lesquels sont bleus, lesquels ne le sont pas ?', hint2: `Regarde les pointillés ou le bord intérieur : ${/\+/.test(F.bon) ? 'ils séparent deux rectangles bleus' : 'ils bordent un rectangle qui n\'est pas bleu'}.`,
              solution: `${F.r}\n\nLe calcul est $${F.bon}$. Il donne $${F.bon.split(/ [+-] /).map((t) => t.split(' \\times ').reduce((p, n) => p * n, 1)).join(/\+/.test(F.bon) ? ' + ' : ' - ')} = ${k === 1 ? c * H + a * h : k === 2 ? W * h + a * b : W * H - a * b}$ cm².`
            });
          },
          () => { // même aire
            const lieu = pick(['jardin', 'potager', 'terrain de jeu', 'enclos', 'champ de fleurs']), carre = pick([true, false, false]);
            const [a, b, c] = carre ? pick([[9, 4, 6], [16, 4, 8], [12, 3, 6], [25, 4, 10], [18, 8, 12], [20, 5, 10], [27, 3, 9], [16, 9, 12], [32, 8, 16], [18, 2, 6], [49, 4, 14], [45, 5, 15]])
              : cherche(() => [rnd(8, 30), rnd(4, 12), rnd(8, 40)], ([x, y, z]) => x > y && z !== x && x * y % z === 0 && x * y / z >= 3 && x * y / z < z && x * y / z !== y && differents([x * y / z, x * y, Math.abs(x + y - z), x * y - z, 2 * (x + y)]) && x + y > z);
            const r = carre ? c : a * b / c, fautes = carre
              ? [{ a: net((a + b) / 2), m: 'Tu as cherché un carré de même **périmètre**. Ici, c\'est l\'aire qui est la même.' }, { a: a * b, m: 'C\'est l\'aire commune aux deux figures. On demande la longueur du côté.' }, { a: net(a * b / 4), m: 'Tu as divisé l\'aire par $4$. Cela marche avec le périmètre, pas avec l\'aire.' }, { a: net(a * b / 2), m: 'Tu as pris la moitié de l\'aire. Cherche plutôt un nombre qui, multiplié par lui-même, donne l\'aire.' }]
              : [{ a: a + b - c, m: 'Tu as cherché un rectangle de même **périmètre**. Ici, c\'est l\'aire qui est la même.' }, { a: a * b, m: 'C\'est l\'aire commune aux deux figures. On demande la largeur du deuxième.' }, { a: a * b - c, m: 'Tu as soustrait la longueur à l\'aire. L\'aire est le **produit** de la longueur par la largeur.' }, { a: 2 * (a + b), m: 'C\'est le périmètre du premier. On travaille ici avec les aires.' }];
            return exo({
              title: 'Même aire, autre forme', skill: 'Retrouver une longueur à partir d\'une aire',
              statement: `Un ${lieu} rectangulaire mesure $${a}$ m sur $${b}$ m. Un deuxième ${lieu} a la **même aire**${carre ? ', mais il est carré. Quelle est la longueur de son côté, en m ?' : `. C'est un rectangle d'une longueur de $${c}$ m. Quelle est sa largeur, en m ?`}`, answer: String(r),
              hint1: 'Quelle grandeur les deux figures ont-elles en commun ? Commence par la calculer.', hint2: `L'aire commune est $${a} \\times ${b} = ${a * b}$ m².`,
              solution: `L'aire du premier est $${a} \\times ${b} = ${a * b}$ m². Le deuxième a la même aire.\n\n${carre ? `On cherche un nombre qui, multiplié par lui-même, donne $${a * b}$ : $${r} \\times ${r} = ${a * b}$. Le côté mesure $${r}$ m.` : `$${a * b} \\div ${c} = ${r}$ : la largeur est $${r}$ m.`}`, fautes
            });
          },
          () => { // multiplier les dimensions
            const carre = pick([true, false, false]), [A, p, q] = cherche(() => { const x = rnd(2, 5); return [rnd(5, 40), x, carre ? x : rnd(2, 5)]; }, ([n, x, y]) => differents([n * x * y, n * (x + y), ...(x === y ? [n * x] : [n * x, n * y]), n + x * y])), M = { 2: 'double', 3: 'triple' };
            const dit = carre ? (M[p] ? `On ${M[p]} la longueur de son côté.` : `On multiplie la longueur de son côté par $${p}$.`) : p === q ? `On multiplie sa longueur et sa largeur par $${p}$.` : `On multiplie sa longueur par $${p}$ et sa largeur par $${q}$.`;
            const o = { fond: C.bleu, f: 0.22, w: 1.6 }, u = carre ? 36 : 44, v = 30, h = carre ? u : v;
            return exo({
              title: 'Agrandir un rectangle', skill: 'Prévoir l\'effet d\'un agrandissement sur l\'aire',
              statement: `Un ${carre ? 'carré' : 'rectangle'} a une aire de $${A}$ cm². ${dit} Quelle est l'aire du nouveau ${carre ? 'carré' : 'rectangle'}, en cm² ?`, answer: String(A * p * q),
              hint1: `Dessine la nouvelle figure. Combien de copies ${carre ? 'du carré' : 'du rectangle'} de départ peut-on y ranger ?`, hint2: `Dans la longueur, on peut mettre $${p}$ copies côte à côte. Combien de rangées faut-il ensuite ?`,
              solution: `Dans la nouvelle figure, on range $${q}$ rangées de $${p}$ copies de la figure de départ.${fig(`Nouvelle figure pavée par ${q} rangées de ${p} copies de la figure de départ, chacune d'aire ${A} cm².`, range(q).map((j) => range(p).map((i) => rect(i * u, j * h, u, h, { ...o, f: i + j ? 0.12 : 0.45 })).join('')).join(''))}Cela fait $${q} \\times ${p} = ${p * q}$ copies. L'aire est donc $${p * q} \\times ${A} = ${A * p * q}$ cm².`,
              fautes: [...(p === q ? [{ a: A * p, m: 'Tu as multiplié l\'aire une seule fois. La figure grandit dans **deux** directions.' }] : [{ a: [A * p, A * q], m: 'Tu n\'as tenu compte que d\'une seule des deux dimensions.' }]), { a: A * (p + q), m: 'Tu as additionné les deux multiplicateurs. Dessine les copies en rangées et compte-les.' }, { a: A + p * q, m: 'Tu as ajouté le nombre de copies. Chaque copie a l\'aire de la figure de départ.' }]
            });
          }
        ],
        4: [
          () => { // allée autour d'un bassin
            const [a, b, k] = cherche(() => [rnd(5, 14), rnd(4, 9), rnd(1, 2)], ([x, y, z]) => x > y && differents([2 * z * (x + y) + 4 * z * z, z * (x + y) + z * z, (x + 2 * z) * (y + 2 * z), x * y, 2 * z * (x + y), (x + z) * (y + z)])), u = 230 / (a + 2 * k), W = a + 2 * k, H = b + 2 * k, R = W * H - a * b;
            const s = rect(0, 0, W * u, H * u, { fond: C.orange, f: 0.35, w: 2 }) + rect(k * u, k * u, a * u, b * u, { fond: C.fond, f: 1, w: 0 }) + rect(k * u, k * u, a * u, b * u, { fond: C.bleu, f: 0.3, w: 2 }) + T(W * u / 2, k * u + 20, `${a} m`) + T(k * u + 7, H * u / 2 + 5, `${b} m`, { a: 'start' }) + L((a + k) * u, H * u / 2, W * u, H * u / 2, { c: C.rouge, w: 3 }) + T(W * u + 8, H * u / 2 + 5, `${k} m`, { a: 'start', c: C.rouge });
            return exo({
              title: 'Défi : l\'allée autour du bassin', skill: 'Calculer une aire par différence',
              statement: `Un bassin rectangulaire mesure $${a}$ m sur $${b}$ m. Une allée de $${k}$ m de large en fait tout le tour.${fig(`Bassin rectangulaire bleu de ${a} m sur ${b} m. Il est entouré d'une allée orange, large de ${k} m sur les quatre côtés, dont le bord extérieur est un rectangle.`, s)}Quelle est l'aire de l'allée, en m² ?`, answer: String(R),
              hint1: 'L\'allée est un grand rectangle auquel on a enlevé le bassin. Quelles sont les dimensions du grand rectangle ?', hint2: 'L\'allée ajoute sa largeur à chaque bout : à gauche et à droite, en haut et en bas.',
              solution: `Le grand rectangle mesure $${a} + 2 \\times ${k} = ${W}$ m sur $${b} + 2 \\times ${k} = ${H}$ m. Son aire est $${W} \\times ${H} = ${W * H}$ m².\n\nL'aire du bassin est $${a} \\times ${b} = ${a * b}$ m².\n\n$${W * H} - ${a * b} = ${R}$ : l'allée a une aire de $${R}$ m².`,
              fautes: [{ a: k * (a + b) + k * k, m: 'Tu n\'as ajouté la largeur de l\'allée qu\'à un seul bout. Regarde la figure : l\'allée est des deux côtés du bassin.' }, { a: W * H, m: 'C\'est l\'aire du grand rectangle, avec le bassin. On demande l\'allée seule.' }, { a: a * b, m: 'C\'est l\'aire du bassin. On demande celle de l\'allée.' }, { a: 2 * k * (a + b), m: 'Ce nombre compte seulement les bandes le long des quatre côtés du bassin. Regarde les coins de l\'allée.' }, { a: (a + k) * (b + k), m: 'Tu as calculé un grand rectangle en ajoutant l\'allée à un seul bout. Il faut aussi enlever le bassin.' }]
            });
          },
          () => { // trois côtés de grillage
            const best = (F) => Math.max(...range(Math.ceil(F / 2)).map((x) => x * (F - 2 * x))), quatre = (F) => Math.floor(Math.floor(F / 2) / 2) * Math.ceil(Math.floor(F / 2) / 2);
            const F = cherche(() => rnd(11, 36), (f) => differents([best(f), quatre(f), f, ...(f % 3 ? [] : [f * f / 9])])), R = best(F), x = range(Math.ceil(F / 2)).find((i) => i * (F - 2 * i) === R), X = range(5).map((i) => x - 2 + i).filter((i) => i > 0 && 2 * i < F), p = prenom(), qui = pick(['ses poules', 'ses lapins', 'ses canards', 'ses chèvres']);
            const s = rect(0, 0, 220, 12, { fond: C.gris, f: 0.6, c: C.gris, w: 1 }) + ligne([[45, 12], [45, 72], [175, 72], [175, 12]], { c: C.bleu, w: 3 }) + T(110, 48, 'enclos') + T(110, -7, 'mur', { c: C.gris });
            return exo({
              title: 'Défi : l\'enclos contre le mur', skill: 'Chercher une aire maximale',
              statement: `${p.nom} construit un enclos rectangulaire pour ${qui}, contre un long mur. Il ne faut pas de grillage du côté du mur.${fig('Schéma : un mur, tracé en haut, et un enclos rectangulaire collé au mur. Trois côtés de l\'enclos sont en grillage, en bleu ; le quatrième est le mur.', s)}${p.nom} a $${F}$ m de grillage et l'utilise en entier. Les côtés mesurent un nombre entier de mètres. Quelle est la **plus grande aire** possible, en m² ?`, answer: String(R),
              hint1: 'Fais des essais, et range-les dans un tableau : largeur, longueur, aire. La largeur est le côté qui part du mur.', hint2: `Si la largeur est $1$ m, il reste $${F} - 2 \\times 1 = ${F - 2}$ m pour la longueur : l'aire est $${F - 2}$ m². Essaie $2$ m, puis $3$ m, et continue.`,
              solution: `Le grillage fait deux largeurs et une seule longueur. On essaie toutes les largeurs ; voici les essais autour du meilleur.\n\n| Largeur (m) | ${X.map((i) => `$${i}$`).join(' | ')} |\n|${':---:|'.repeat(X.length + 1)}\n| Longueur (m) | ${X.map((i) => `$${F - 2 * i}$`).join(' | ')} |\n| Aire (m²) | ${X.map((i) => `$${i * (F - 2 * i)}$`).join(' | ')} |\n\nAvant et après, les aires sont plus petites. La plus grande aire est $${R}$ m².`,
              fautes: [{ a: quatre(F), m: 'As-tu mis du grillage sur les quatre côtés ? Le mur en remplace un : il ne faut que trois côtés de grillage.' }, ...(F % 3 ? [] : [{ a: F * F / 9, m: 'Tu as pris trois côtés de même longueur. Essaie d\'autres dimensions : un carré n\'est pas toujours le meilleur choix.' }]), { a: range(Math.ceil(F / 2)).map((i) => i * (F - 2 * i)).filter((v, i) => i && v !== R && v !== quatre(F) && v !== F * F / 9), m: 'Cet enclos est possible, mais un autre a une plus grande aire. Continue tes essais.' }]
            });
          },
          () => { // deux carrés et un rectangle
            const [a, b] = cherche(() => [rnd(6, 13), rnd(3, 9)], ([x, y]) => y < x - 1 && differents([y * (x - y), x * x - y * y, (x - y) * (x - y), x * y, x * (x + y), y * y])), u = Math.min(18, 240 / (a + b)), R = b * (a - b);
            const s = rect(0, 0, a * u, a * u, { fond: C.bleu, f: 0.25 }) + rect(a * u, (a - b) * u, b * u, b * u, { fond: C.vert, f: 0.3 }) + rect(a * u, 0, b * u, (a - b) * u, { fond: C.orange, f: 0.3, d: '5 4' }) + T(a * u / 2, a * u / 2 + 5, `${a * a} cm²`) + T((a + b / 2) * u, (a - b / 2) * u + 5, `${b * b} cm²`, { t: 13 }) + T((a + b / 2) * u, (a - b) * u / 2 + 5, '?', { t: 16 });
            return exo({
              title: 'Défi : le rectangle complété', skill: 'Passer d\'une aire à une longueur',
              statement: `Un grand carré bleu et un petit carré vert sont posés côte à côte. Le rectangle orange les complète pour former un seul grand rectangle.${fig(`À gauche, un carré bleu d'aire ${a * a} cm². À droite, contre lui, un carré vert d'aire ${b * b} cm², aligné sur le bas. Au-dessus du carré vert, un rectangle orange va jusqu'à la hauteur du carré bleu.`, s)}Quelle est l'aire du rectangle orange, en cm² ?`, answer: String(R),
              hint1: 'Avec l\'aire d\'un carré, on peut trouver son côté.', hint2: `Le carré bleu a un côté de $${a}$ cm, car $${a} \\times ${a} = ${a * a}$. Trouve de même celui du carré vert, puis les dimensions du rectangle orange.`,
              solution: `$${a} \\times ${a} = ${a * a}$ : le côté du carré bleu mesure $${a}$ cm. $${b} \\times ${b} = ${b * b}$ : celui du carré vert mesure $${b}$ cm.\n\nLe rectangle orange a la largeur du carré vert, $${b}$ cm. Sa hauteur est $${a} - ${b} = ${a - b}$ cm.\n\n$${b} \\times ${a - b} = ${R}$ : son aire est $${R}$ cm².`,
              fautes: [{ a: a * a - b * b, m: 'Tu as soustrait les deux aires. Le rectangle orange n\'est pas ce qui reste du grand carré quand on enlève le petit.' }, { a: (a - b) * (a - b), m: 'Tu as pris $' + (a - b) + '$ cm pour les deux dimensions. Quelle est la largeur du rectangle orange, juste au-dessus du carré vert ?' }, { a: a * b, m: 'Ce calcul va du haut jusqu\'en bas : il compte aussi le carré vert.' }, { a: a * (a + b), m: 'C\'est l\'aire du grand rectangle entier. On demande la partie orange.' }]
            });
          },
          () => { // quatre rectangles, trois aires connues
            const [h, w, r, k] = cherche(() => [tire([3, 4, 5, 6, 7, 8, 9], 2), tire([3, 4, 5, 6, 7, 8, 9], 2), rnd(0, 1), rnd(0, 1)], ([[a, b], [c, d]]) => differents([a * c, a * d, b * c, b * d])), A = (i, j) => h[i] * w[j], r2 = 1 - r, k2 = 1 - k, ligneConnue = pick([true, false]);
            const R = A(r, k), add = A(r, k2) + A(r2, k) - A(r2, k2), X = [0, 230 * w[0] / (w[0] + w[1]), 230], Y = [0, 130 * h[0] / (h[0] + h[1]), 130], cel = ['en haut', 'en bas'], cot = ['à gauche', 'à droite'];
            const s = range(2).map((i) => range(2).map((j) => { const m = i === r && j === k; return rect(X[j], Y[i], X[j + 1] - X[j], Y[i + 1] - Y[i], { fond: m ? C.orange : C.bleu, f: m ? 0.35 : 0.14 }) + T((X[j] + X[j + 1]) / 2, (Y[i] + Y[i + 1]) / 2 + 5, m ? '?' : `${A(i, j)} cm²`); }).join('')).join('') + (ligneConnue ? T(-8, (Y[r2] + Y[r2 + 1]) / 2 + 5, `${h[r2]} cm`, { a: 'end', c: C.rouge }) : T((X[k2] + X[k2 + 1]) / 2, -9, `${w[k2]} cm`, { c: C.rouge }));
            const [H, W, H2, W2] = [h[r2], w[k2], h[r], w[k]], div = (n, d, q) => `$${n} \\div ${d} = ${q}$ cm`;
            return exo({
              title: 'Défi : l\'aire qui manque', skill: 'Enchaîner des calculs d\'aires et de longueurs',
              statement: `Un grand rectangle est partagé en quatre rectangles. On connaît trois aires et une seule longueur. La figure n'est pas à l'échelle.${fig(`Grand rectangle partagé en deux lignes et deux colonnes. Aires : ${range(2).flatMap((i) => range(2).map((j) => `${cel[i]} ${cot[j]}, ${i === r && j === k ? 'inconnue' : `${A(i, j)} cm²`}`)).join(' ; ')}. ${ligneConnue ? `La ligne ${r2 ? 'du bas' : 'du haut'} a une hauteur de ${H} cm` : `La colonne de ${k2 ? 'droite' : 'gauche'} a une largeur de ${W} cm`}.`, s)}Quelle est l'aire du rectangle orange, en cm² ?`, answer: String(R),
              hint1: 'Commence par les rectangles qui touchent la longueur connue. L\'aire est un produit : quel est l\'autre facteur ?', hint2: ligneConnue ? `Dans la ligne ${r2 ? 'du bas' : 'du haut'}, un rectangle a une aire de $${A(r2, k2)}$ cm² et une hauteur de $${H}$ cm : sa largeur est ${div(A(r2, k2), H, W)}.` : `Dans la colonne de ${k2 ? 'droite' : 'gauche'}, un rectangle a une aire de $${A(r2, k2)}$ cm² et une largeur de $${W}$ cm : sa hauteur est ${div(A(r2, k2), W, H)}.`,
              solution: (ligneConnue ? `Les deux rectangles de hauteur $${H}$ cm ont pour largeurs ${div(A(r2, k2), H, W)} et ${div(A(r2, k), H, W2)}.\n\nLe rectangle d'aire $${A(r, k2)}$ cm² a une largeur de $${W}$ cm. Sa hauteur est ${div(A(r, k2), W, H2)}.` : `Les deux rectangles de largeur $${W}$ cm ont pour hauteurs ${div(A(r2, k2), W, H)} et ${div(A(r, k2), W, H2)}.\n\nLe rectangle d'aire $${A(r2, k)}$ cm² a une hauteur de $${H}$ cm. Sa largeur est ${div(A(r2, k), H, W2)}.`) + `\n\nLe rectangle orange mesure donc $${W2}$ cm sur $${H2}$ cm : son aire est $${W2} \\times ${H2} = ${R}$ cm².`,
              fautes: [...(add > 0 ? [{ a: add, m: 'Tu as raisonné avec des additions et des soustractions d\'aires. Passe plutôt par les longueurs des côtés.' }] : []), { a: A(0, 0) + A(0, 1) + A(1, 0) + A(1, 1) - R, m: 'Tu as additionné les trois aires connues. On demande la quatrième.' }]
            });
          },
          () => { // un morceau manque à gauche, le même dépasse à droite
            const k = rnd(0, 2), [l, h, p] = cherche(() => [rnd(8, 15), rnd(6, 9), rnd(2, 3)], ([x, y, z]) => y > 2 * z + 1 && differents([x * y, (x + z) * y, (x - z) * y, 2 * (x + z + y), x + z + y])), u = 210 / (l + p);
            const M = [['un demi-disque', 'demi-disque', 'identique'], ['un triangle', 'triangle', 'identique'], ['un petit rectangle', 'petit rectangle', 'identique']][k], haut = h / 2 - p, bas = h / 2 + p;
            const bord = (x, sens) => { const Q = k === 0 ? range(25).map((i) => [x + p * Math.sin(Math.PI * i / 24), h / 2 - p * Math.cos(Math.PI * i / 24)]) : k === 1 ? [[x, haut], [x + p, h / 2], [x, bas]] : [[x, haut], [x + p, haut], [x + p, bas], [x, bas]]; return sens ? Q : Q.reverse(); };
            const P = [[0, 0], [l, 0], ...bord(l, true), [l, h], [0, h], ...bord(0, false)].map(([x, y]) => [x * u, y * u]), t = l + p, y = h * u + 16;
            const s = polygone(P, { fond: C.bleu, f: 0.25, w: 2.4 }) + L(l * u, haut * u, l * u, bas * u, { c: C.gris, d: '5 4', w: 1.6 }) + L(0, haut * u, 0, bas * u, { c: C.gris, d: '5 4', w: 1.6 }) + L(l * u, -8, t * u, -8, { c: C.rouge, w: 2.4 }) + T((l + p / 2) * u, -15, `${p} cm`, { c: C.rouge }) + L(0, y, t * u, y, { c: C.gris, w: 1.6 }) + L(0, y - 5, 0, y + 5, { c: C.gris, w: 1.6 }) + L(t * u, y - 5, t * u, y + 5, { c: C.gris, w: 1.6 }) + T(t * u / 2, y + 18, `${t} cm`) + T(-8, h * u / 2 + 5, `${h} cm`, { a: 'end' });
            return exo({
              title: 'Défi : un morceau manque, un morceau dépasse', skill: 'Comparer des aires par découpage et recollement',
              statement: `Dans un rectangle, on a creusé ${M[0]} à gauche. À droite, un ${M[1]} identique dépasse.${fig(`Rectangle de ${h} cm de haut. À gauche, ${M[0]} de ${p} cm de profondeur est creusé dans le rectangle. À droite, un ${M[1]} identique dépasse de ${p} cm. La longueur totale, du bord gauche du rectangle jusqu'au bout du morceau qui dépasse, est ${t} cm.`, s)}Le rectangle a une hauteur de $${h}$ cm. La longueur totale est $${t}$ cm, et le morceau de droite dépasse de $${p}$ cm. Quelle est l'aire de la figure bleue, en cm² ?`, answer: String(l * h),
              hint1: 'Et si on découpait le morceau qui dépasse ? Où pourrait-on le recoller ?', hint2: `Une fois le morceau recollé dans le creux, on obtient un rectangle. Sa longueur n'est pas $${t}$ cm.`,
              solution: `On découpe le morceau qui dépasse, et on le recolle dans le creux : il le remplit exactement. L'aire n'a pas changé.\n\nOn obtient un rectangle de longueur $${t} - ${p} = ${l}$ cm et de hauteur $${h}$ cm.\n\n$${l} \\times ${h} = ${l * h}$ : l'aire de la figure est $${l * h}$ cm².`,
              fautes: [{ a: t * h, m: 'Tu as pris la longueur totale. Une fois le morceau recollé dans le creux, le rectangle est-il aussi long ?' }, { a: (l - p) * h, m: 'Tu as enlevé la largeur du morceau deux fois. Le morceau qui dépasse va remplir le creux.' }, { a: 2 * (t + h), m: TOUR }, { a: t + h, m: PLUS }]
            });
          }
        ]
      };
    }
  });
})();

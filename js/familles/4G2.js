/**
 * 4G2 (4e, Thalès, triangles égaux, cosinus, droite des milieux et cercle) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4G2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, frac, rep, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, polygone, L, T, cote, droit, angle, code, cercle, point, nom, rect } = G.atelierFigures;
  /** Une erreur qui tombe sur la bonne réponse, ou deux erreurs qui donnent le même nombre : on se tait */
  const seules = (liste, juste) => {
    const v = (x) => Number(String(x).replace(',', '.')), tous = liste.flatMap((f) => [...new Set([].concat(f.a).map(String))]);
    return liste.map((f) => ({ m: f.m, a: [].concat(f.a).filter((x) => x instanceof RegExp || isNaN(v(x)) || (v(x) !== juste && tous.filter((y) => v(y) === v(x)).length === 1)) })).filter((f) => f.a.length);
  };
  const PLUS = '**Pour aller plus loin** (non exigible en 4e).\n\n';
  const RAD = Math.PI / 180, dix = (x) => Math.round(x * 10) / 10;
  /** Arrondi sans ambiguïté : ni entier, ni tout près d'un changement d'arrondi */
  const net = (x, p = 10) => { const f = (x * p) % 1; return Math.abs(f - 0.5) > 0.06; };
  const sur = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const trait = (P, Q, c, w = 2.6, d) => L(P[0], P[1], Q[0], Q[1], { c, w, d });
  const gras = (P, s) => T(P[0], P[1], s, { g: 700, h: 1 });
  const cos = (a) => Math.cos(a * RAD);
  /** Lettres de deux triangles emboîtés : sommet commun, grand triangle, petit triangle */
  const LETTRES = [['R', 'S', 'T', 'U', 'V'], ['E', 'F', 'G', 'K', 'L'], ['O', 'P', 'Q', 'I', 'J'], ['H', 'K', 'L', 'M', 'N']];

  Object.assign(G, {
    fautes_4G2(q, o) {
      if (q.fautes && /droite des milieux et parallélisme|distance du centre|troisième côté via|périmètre et droite|après Pythagore|: théorème de la droite/i.test(q.title)) return []; // messages écrits par le générateur
      const enonce = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/non exigible en 4e/g, '');
      const N = o.nombres(enonce), [a, b, c] = N, d = (x, n = 4) => o.decimal(x, n), t = q.title.replace(/^(Défi, p|P)our aller plus loin : /, '').replace(/^Défi : /, '');
      const juste = Number(String(q.answer).replace(',', '.'));
      const angleDe = (q.statement.match(/widehat\{(\w)(\w)(\w)\}/) || []).slice(1);
      const RAYON = 'C\'est la longueur d\'un diamètre du cercle. Un rayon va du centre à un point du cercle.';
      const QUOT = 'Calcule séparément les deux quotients, sous forme décimale ou simplifiée, puis compare-les de nouveau.';
      const CAS = [
        { a: /trois côtés/, m: 'Compte les côtés cités : pour ce cas, il faut trois égalités de longueurs, et aucune égalité d\'angles.' },
        { a: /angle compris/, m: 'Ce cas demande deux côtés et un angle. Le sommet de cet angle doit être commun aux deux côtés cités.' },
        { a: /côté compris/, m: 'Ce cas demande deux angles et un côté. Les extrémités de ce côté doivent être les sommets des deux angles cités.' },
        { a: /Aucun|^Non/, m: 'Compte les côtés et les angles cités, puis regarde leur place : retrouves-tu l\'un des trois cas du cours ?' }
      ];
      const liste = () => { switch (t) {
        case 'Réciproque de Thalès : les droites sont-elles parallèles ?': case 'Réciproque de Thalès : comparer deux quotients': case 'Réciproque de Thalès : démontrer un parallélisme':
          return [
            { a: /mesurer des angles/, m: 'Pas besoin d\'angles : les longueurs données sur deux côtés du triangle permettent de comparer deux quotients.' },
            { a: /sans connaître/, m: 'Le troisième quotient n\'est pas utile : les longueurs données sur deux côtés du triangle permettent déjà de répondre.' },
            { a: /d'après le théorème de Thalès/, m: 'Le théorème part de droites qu\'on sait déjà parallèles. Ici, le parallélisme est justement ce qu\'on cherche.' },
            { a: /^Oui|^Non/, m: t === 'Réciproque de Thalès : comparer deux quotients' ? 'Refais les deux divisions. Chaque quotient va du sommet commun jusqu\'au point, puis on divise par le côté entier.' : QUOT }
          ];
        case 'Théorème de Thalès : longueur du segment parallèle':
          return [
            { a: d(c - (b - a)), m: 'Tu as enlevé la même longueur à chaque côté. Dans une réduction, on multiplie toutes les longueurs par le même nombre.' },
            { a: [d(b * c / a), d(a * b / c)], m: 'Un des quotients est à l\'envers. Écris les longueurs du petit triangle en haut, partout, puis contrôle : le petit triangle a les côtés les plus courts.' }
          ];
        case 'Théorème de Thalès : produit en croix': case 'Théorème de Thalès : calculer une longueur': case 'Réciproque de Thalès : où placer le point ?':
          return [{ a: [a * b / c, a * c / b, b * c / a].filter((x) => Math.abs(x - juste) > 1e-9).map((x) => d(x)), m: 'Le produit en croix ne correspond pas aux bons quotients. Écris le petit triangle en haut et le grand en bas, partout, avant de remplacer.' }];
        case 'Cas d\'égalité : reconnaître le bon cas': case 'Cas d\'égalité : les données suffisent-elles ?':
          return CAS;
        case 'Écrire un cosinus': {
          const S = angleDe[1], D = (q.statement.match(/rectangle en \$(\w)/) || [])[1], hyp = angleDe.filter((x) => x !== D).sort().join(''), cl = (x) => x.split('').sort().join('');
          return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
            const [h, k] = (x.match(/dfrac\{(\w+)\}\{(\w+)\}/) || []).slice(1).map(cl);
            return { a: x, m: h === hyp ? 'L\'hypoténuse est en haut. Dans un cosinus, elle est toujours en bas, car c\'est le plus grand côté.' : k === hyp ? `L'hypoténuse est bien en bas. Mais le côté du haut ne touche pas $${S}$ : c'est le côté opposé à l'angle.` : 'L\'hypoténuse n\'apparaît pas dans ce quotient. Repère-la d\'abord : elle est en face de l\'angle droit.' };
          });
        }
        case 'Repérer le côté adjacent': {
          const D = (q.statement.match(/rectangle en \$(\w)/) || [])[1];
          return q.options.filter((x, i) => i !== q.correctIndex).map((x) => ({ a: x, m: x.includes(D) ? `Ce côté ne touche pas le sommet $${angleDe[1]}$ de l'angle : c'est le côté opposé.` : 'Ce côté est en face de l\'angle droit : c\'est l\'hypoténuse. Le côté adjacent est l\'autre côté de l\'angle.' }));
        }
        case 'Triangles égaux : côté homologue': case 'Triangles égaux : démontrer, puis en déduire un côté':
          return [{ a: N.filter((x) => x !== juste).map((x) => d(x)), m: 'Cette longueur est celle d\'un autre côté. Associe les sommets un par un, puis cherche le côté qui joint les deux sommets homologues.' }];
        case 'Rayon du cercle circonscrit': case 'Rayon du cercle circonscrit à un triangle rectangle': case 'rayon du cercle circonscrit': case 'rayon du cercle circonscrit à un triangle rectangle':
          return [{ a: d(a), m: RAYON }, { a: d(2 * a), m: 'Tu as doublé l\'hypoténuse. L\'hypoténuse est un diamètre : le rayon est plus court.' }];
        case 'longueur de l\'hypoténuse via le cercle circonscrit':
          return [{ a: d(a), m: 'C\'est le rayon du cercle. L\'hypoténuse est un diamètre du cercle : elle traverse tout le cercle.' }, { a: d(a / 2), m: 'Tu as divisé le rayon par deux. L\'hypoténuse est un diamètre : elle est plus longue que le rayon.' }];
        case 'Valeur exacte d\'un cosinus':
          return [{ a: o.fraction(b, c), m: 'Tu as pris le côté opposé à l\'angle. Le côté adjacent est celui qui touche le sommet de l\'angle.' }, { a: o.fraction(a, b), m: 'Il manque l\'hypoténuse : dans un cosinus, elle est toujours en bas.' }];
        case 'segment joignant les milieux de deux côtés': case 'théorème de la droite des milieux':
          return [{ a: d(2 * a), m: 'Tu as doublé. Sur la figure, le segment des milieux est-il plus long ou plus court que le troisième côté ?' }, { a: d(a), m: 'C\'est la longueur du troisième côté. Le segment des milieux lui est parallèle, mais il est plus court.' }];
        case 'calcul du troisième côté via les milieux': case 'Corriger l\'erreur : droite des milieux':
          return [{ a: d(a + 2), m: 'Tu as ajouté deux centimètres. « Deux fois plus long » se calcule avec une multiplication.' }, { a: d(a / 2), m: 'Tu as divisé par deux. Le troisième côté est plus long que le segment qui joint les milieux.' }, { a: d(a), m: 'C\'est la longueur du segment des milieux. Le troisième côté lui est parallèle, mais il est plus long.' }];
        case 'position du centre du cercle circonscrit':
          return [
            { a: /^Le point|sommet de l'angle droit/, m: 'Ce sommet est sur le cercle : il ne peut pas en être le centre. Le centre est à la même distance des trois sommets.' },
            { a: /intérieur/, m: 'C\'est le cas d\'un triangle dont tous les angles sont aigus. Ici, un des côtés est un diamètre du cercle.' },
            { a: /segment|côtés de l'angle droit/, m: 'Ce milieu est celui d\'un côté de l\'angle droit. Quel côté d\'un triangle rectangle est un diamètre du cercle ?' }
          ];
        case 'Calculer un angle avec le cosinus':
          return [{ a: d(90 - juste), m: 'C\'est la mesure de l\'autre angle aigu. As-tu bien pris le côté adjacent, et la touche $\\cos^{-1}$ ?' }, { a: [d(a / b, 1), d(a / b, 2), d(a / b, 3)], m: 'C\'est une valeur du cosinus, pas celle de l\'angle. Il reste à utiliser la touche $\\cos^{-1}$.' }];
        case 'L\'angle d\'une échelle avec le sol':
          return [{ a: d(90 - juste), m: 'C\'est l\'angle entre l\'échelle et le mur. On demande l\'angle avec le sol.' }];
        case 'Choisir le bon calcul':
          return [
            { a: /dfrac\{\\cos/, m: 'Remplace dans l\'égalité du cosinus : le côté cherché est divisé par l\'hypoténuse. Pour l\'isoler, faut-il multiplier ou diviser ?' },
            { a: /dfrac\{\d+\}\{\\cos/, m: 'Ce calcul donne un résultat plus long que l\'hypoténuse : c\'est impossible pour un côté de l\'angle droit.' },
            { a: /times/, m: 'Le cosinus se calcule pour un angle, en degrés, et non pour une longueur : les deux nombres ont été échangés.' }
          ];
        case 'Calculer un côté adjacent':
          return [
            { a: [d(dix(a / cos(b)), 1)], m: 'Tu as divisé par le cosinus. Le résultat est plus long que l\'hypoténuse : c\'est impossible.' },
            { a: [d(dix(a * Math.sin(b * RAD)), 1)], m: 'C\'est la longueur du côté opposé à cet angle. Le cosinus donne le côté qui touche le sommet de l\'angle.' }
          ];
        case 'Calculer une hypoténuse':
          return [{ a: [d(dix(a * cos(b)), 1)], m: 'Tu as multiplié par le cosinus. Le résultat est plus court que le côté donné, alors que l\'hypoténuse est le plus long côté.' }];
        case 'médiane issue de l\'angle droit': case 'longueur de la médiane issue de l\'angle droit': case 'distance du centre du cercle aux sommets': case 'Corriger l\'erreur : cercle circonscrit':
          return [{ a: d(a), m: 'C\'est la longueur de l\'hypoténuse, donc d\'un diamètre. Le segment cherché part du centre : c\'est un rayon.' }, { a: d(2 * a), m: 'Tu as doublé l\'hypoténuse. Le segment cherché est un rayon du cercle, plus court que le diamètre.' }];
        case 'parallèle passant par un milieu':
          return [{ a: d(a), m: 'C\'est la longueur de tout le côté. Le point où la parallèle coupe ce côté est entre ses extrémités.' }, { a: d(2 * a), m: 'Tu as doublé. Le segment cherché est une partie du côté donné : il est plus court.' }];
        case 'réciproque de la médiane':
          return [
            { a: /quilatéral/, m: 'Rien ne dit que les trois côtés ont la même longueur. Compare plutôt la médiane avec la moitié du côté qu\'elle coupe.' },
            { a: /isocèle/, m: 'La médiane n\'est pas un côté du triangle. Compare sa longueur avec la moitié du côté qu\'elle coupe.' },
            { a: /savoir|pas rectangle/, m: 'Calcule la moitié du côté coupé par la médiane, puis compare avec la médiane. Que dit le cours ?' },
            { a: /rectangle/, m: 'Compare la médiane avec la moitié du côté qu\'elle coupe, puis repère le sommet d\'où part cette médiane.' }
          ];
        case 'droite des milieux et parallélisme':
          return [
            { a: /perpendiculaires/, m: 'Rien ne parle ici d\'angle droit. Quelle propriété du cours utilise deux milieux ?' },
            { a: /sécantes|se coupent/, m: 'La droite passe par deux points donnés, qui ne sont pas sur le troisième côté. Relis ce qu\'on sait de chacun de ces points.' },
            { a: /rien affirmer/, m: 'Relis l\'énoncé : que sait-on de chacun des deux points ? Aucune mesure n\'est nécessaire.' },
            { a: /parallèles/, m: 'Le théorème de la droite des milieux demande deux milieux. Relis ce que l\'énoncé dit de chaque point.' }
          ];
        case 'périmètre du triangle formé avec deux milieux':
          return [{ a: d(a + b + c), m: 'C\'est le périmètre du grand triangle. On demande celui du petit.' }, { a: d(a / 2 + b / 2 + c), m: 'Tu as gardé le troisième côté en entier. Le segment qui joint les deux milieux est plus court que lui.' }];
        case 'droite des milieux et angles correspondants':
          return [{ a: d(180 - a), m: 'Ces deux angles ne sont pas supplémentaires. Repère leur position par rapport aux deux parallèles et à la sécante.' }, { a: d(a / 2), m: 'Les longueurs sont divisées par deux, mais pas les angles : une réduction ne change pas les angles.' }];
        case 'Réciproque de Thalès : quelle longueur reste-t-il ?':
          return [{ a: d(c * a / (a + b)), m: 'C\'est la distance du sommet commun au point. On demande l\'autre morceau du côté.' }];
        case 'Cosinus et triangles emboîtés':
          return [{ a: d(c * a / b), m: 'Un des quotients est à l\'envers. Dans chaque triangle, le côté adjacent est en haut et l\'hypoténuse en bas.' }, { a: d(b - (a - c)), m: 'Tu as enlevé la même longueur aux deux côtés. Écris plutôt l\'égalité des deux cosinus.' }];
        case 'Triangles égaux dans un triangle isocèle':
          return [{ a: d(180 - 2 * a), m: 'C\'est l\'angle entier au sommet du triangle isocèle. On en demande seulement une partie.' }, { a: d(a), m: 'C\'est l\'angle à la base. Utilise la somme des angles dans l\'un des deux petits triangles.' }];
        case 'Théorème de Thalès : terminer par une soustraction':
          return [{ a: d(a * c / b), m: 'Le théorème de Thalès est bien utilisé. Il reste à trouver l\'autre morceau du côté.' }];
        case 'Théorème de Thalès : calculer d\'abord un côté':
          return [{ a: d(c * b / a), m: 'C\'est le morceau qui reste, et non le côté entier. On écrit le quotient avec le côté entier, depuis le sommet commun.' }];
        case 'Théorème de Thalès : côté en deux morceaux':
          return [{ a: d(a * c / b), m: 'Tu as divisé par un morceau du côté. Il faut le côté entier, depuis le sommet commun.' }];
        case 'périmètre et droite des milieux':
          return [{ a: d(2 * a), m: 'Tu as doublé. Le petit triangle est à l\'intérieur du grand : son périmètre est plus petit.' }, { a: d(a / 4), m: 'C\'est l\'aire qui est divisée par quatre. Chaque côté du petit triangle mesure la moitié d\'un côté du grand.' }, { a: d(a), m: 'C\'est le périmètre du grand triangle. Compare un côté du petit triangle avec le côté du grand qui lui est parallèle.' }];
        case 'rayon du cercle circonscrit après Pythagore':
          return [{ a: d(2 * juste), m: 'C\'est l\'hypoténuse, donc un diamètre du cercle. On demande le rayon.' }, { a: d((a + b) / 2), m: 'Tu as additionné les côtés de l\'angle droit. L\'hypoténuse se calcule avec les carrés, grâce au théorème de Pythagore.' }];
        case 'Triangles égaux : périmètre du second triangle': case 'Triangles égaux : se ramener au cas d\'égalité':
          return [{ a: [d(a + b), d(b + c), d(a + c)], m: 'Tu as additionné deux longueurs seulement. Le périmètre est la somme des trois côtés.' }, { a: d(2 * (a + b + c)), m: 'C\'est le périmètre des deux triangles ensemble. On en demande un seul.' }];
        case 'Trouver l\'erreur : droite des milieux': case 'Trouver l\'erreur : cercle circonscrit':
          return ['1', '2', '3'].filter((x) => x !== q.answer).map((x) => ({ a: x, m: x < q.answer ? 'Cette ligne est juste. Compare-la avec la propriété du cours, puis relis les lignes suivantes.' : 'On cherche la première ligne fausse. Vérifie aussi les lignes placées avant celle-ci.' }));
        case 'triangles égaux dans un parallélogramme':
          return [{ a: d(a), m: 'Cet angle est égal à l\'angle opposé du parallélogramme, pas à l\'angle voisin.' }, { a: d((180 - a) / 2), m: 'La diagonale ne partage pas l\'angle en deux parties égales. Additionne les deux angles, sans les séparer.' }];
        case 'quadrilatère des milieux':
          return [{ a: d((a + b) / 2), m: 'C\'est la moitié du périmètre : tu as compté un seul côté de chaque longueur. Un quadrilatère a quatre côtés.' }, { a: d(2 * (a + b)), m: 'Chaque côté joint deux milieux : il mesure la moitié d\'une diagonale, et non une diagonale entière.' }];
        case 'angle dans un rectangle':
          return [{ a: d(90 - juste), m: 'C\'est l\'autre angle aigu du triangle. Vérifie quel côté est adjacent à l\'angle demandé.' }];
        case 'angles d\'un triangle inscrit':
          return [{ a: d(180 - a), m: 'Il reste un troisième angle dans ce triangle. Combien mesure l\'angle dont le sommet n\'est pas sur le diamètre ?' }, { a: d((180 - a) / 2), m: 'Rien ne dit que les deux autres angles sont égaux. L\'un des côtés est un diamètre : quel angle connais-tu alors ?' }, { a: d(a), m: 'C\'est la mesure de l\'angle donné. Les deux angles aigus d\'un triangle rectangle ont pour somme $90^\\circ$.' }];
        case 'angle au centre dans un triangle rectangle':
          return [{ a: d(2 * a), m: 'C\'est l\'angle d\'à côté, dans l\'autre triangle isocèle. Vérifie les lettres de l\'angle demandé.' }, { a: d(180 - a), m: 'Tu as enlevé un seul angle à la base. Dans un triangle isocèle, il y en a deux, de même mesure.' }, { a: d(90 - a), m: 'C\'est l\'autre angle aigu du grand triangle. L\'angle demandé a pour sommet le milieu de l\'hypoténuse.' }, { a: d(a), m: 'C\'est la mesure de l\'angle donné. L\'angle demandé a pour sommet le milieu de l\'hypoténuse.' }];
        case 'la hauteur atteinte par une échelle':
          return [{ a: d(dix(a * cos(b)), 1), m: 'C\'est la distance entre le pied de l\'échelle et le mur. Il reste à calculer la hauteur, avec le théorème de Pythagore.' }];
        case 'cosinus puis théorème de Pythagore':
          return [{ a: d(dix(a / cos(b)), 1), m: 'C\'est la longueur de l\'hypoténuse. Il reste à utiliser le théorème de Pythagore.' }];
        case 'triangles égaux dans un cerf-volant':
          return [{ a: d(360 - a - b), m: 'Il manque un angle : il y en a quatre dans le quadrilatère. Les deux triangles égaux donnent le troisième.' }, { a: d(180 - a / 2 - b), m: 'C\'est l\'angle dans un seul des deux triangles. L\'angle demandé est formé de deux parties égales.' }];
        case 'triangle inscrit dans un demi-cercle': case 'démontrer qu\'un triangle est rectangle':
          return [
            { a: /quilatéral/, m: 'Rien ne dit que les trois côtés ont la même longueur. Que sait-on d\'un triangle dont un côté est un diamètre ?' },
            { a: /isocèle/, m: 'Rien ne dit que deux côtés ont la même longueur. Que sait-on d\'un triangle dont un côté est un diamètre ?' },
            { a: /centre/, m: 'Ce point est un sommet du triangle inscrit : il est sur le cercle, il n\'en est pas le centre.' },
            { a: /rectangle/, m: 'Ce sommet est une extrémité du diamètre. Or le diamètre est l\'hypoténuse : l\'angle droit est en face.' }
          ];
        case 'Pythagore puis Thalès':
          return [{ a: d(Math.hypot(a, b)), m: 'C\'est la longueur du côté entier. Il reste à utiliser le théorème de Thalès.' }];
        default: return [];
      } };
      return seules(liste(), juste);
    },

    familles_4G2() {
      /** Triangle S P Q coupé par (MN), parallèle à (PQ), aux k du sommet S ; forme : 0 sommet en haut, 1 sommet à gauche */
      const emboite = (l, k, forme, dit) => {
        const [S, P, Q] = forme ? [[14, 96], [216, 14], [250, 140]] : [[100, 14], [14, 136], [246, 136]], [M, N] = [sur(S, P, k), sur(S, Q, k)], g = [(S[0] + P[0] + Q[0]) / 3, (S[1] + P[1] + Q[1]) / 3];
        return fig(dit, polygone([S, P, Q], { fond: C.gris, f: 0.08, c: C.gris, w: 1 }) + trait(S, P, C.bleu) + trait(S, Q, C.orange) + trait(P, Q, C.rouge) + trait(M, N, C.rouge)
          + nom(S, l[0], g) + nom(P, l[1], g) + nom(Q, l[2], g) + (forme ? gras([M[0] - 6, M[1] - 9], l[3]) + gras([N[0], N[1] + 21], l[4]) : gras([M[0] - 13, M[1] - 2], l[3]) + gras([N[0] + 13, N[1] - 2], l[4])));
      };
      return {
        1: [
          () => { // écrire l'égalité de Thalès d'après la figure
            const l = pick(LETTRES), [S, P, Q, M, N] = l, k = pick([0.36, 0.42, 0.6, 0.66]), forme = rnd(0, 1);
            const q1 = [`${S}${M}`, `${S}${P}`], q2 = [`${S}${N}`, `${S}${Q}`], q3 = [`${M}${N}`, `${P}${Q}`], e = (x, y) => `$\\dfrac{${x[0]}}{${x[1]}} = \\dfrac{${y[0]}}{${y[1]}}$`, inv = (x) => [x[1], x[0]];
            const [x, y] = pick([[q1, q2], [q1, q3], [q2, q3]]), z = x === q1 ? [`${S}${M}`, `${M}${P}`] : [`${S}${N}`, `${N}${Q}`], w = y === q3 ? [`${P}${Q}`, `${M}${N}`] : inv(y);
            return qcm({
              title: 'Des quotients égaux sur une figure', skill: 'Écrire l\'égalité du théorème de Thalès',
              statement: `Sur cette figure, les droites $(${M}${N})$ et $(${P}${Q})$ sont parallèles.${emboite(l, k, forme, `Triangle ${S}${P}${Q}. ${M} est sur [${S}${P}], ${N} est sur [${S}${Q}], et (${M}${N}) est parallèle à (${P}${Q}).`)}Quelle égalité le théorème de Thalès donne-t-il ?`,
              bon: e(x, y),
              faux: melange([
                [e(z, y === q3 ? y : q3), `$[${z[1]}]$ n'est qu'un morceau de côté. Les quotients partent du sommet commun $${S}$ et vont jusqu'au bout du côté.`],
                [e(x, w), 'Le petit triangle est en haut d\'un côté de l\'égalité et en bas de l\'autre. Il faut le même ordre des deux côtés.'],
                [e([x[0], y[1]], [y[0], x[1]]), 'Dans chaque quotient, les deux longueurs doivent être celles de côtés qui se correspondent.'],
                [e(x, [y === q3 ? `${N}${Q}` : `${N}${Q}`, `${S}${Q}`]), `$[${N}${Q}]$ n'est pas un côté du petit triangle : c'est ce qui reste quand on l'enlève.`]
              ]),
              hint1: `Quels sont les trois côtés du petit triangle $${S}${M}${N}$ ? Et ceux du grand triangle $${S}${P}${Q}$ ?`, hint2: `Le côté $[${S}${M}]$ correspond à $[${S}${P}]$. Continue avec les deux autres côtés, toujours le petit en haut.`,
              solution: `Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$. D'après le théorème de Thalès :\n$$\\frac{${q1[0]}}{${q1[1]}} = \\frac{${q2[0]}}{${q2[1]}} = \\frac{${q3[0]}}{${q3[1]}}$$\n\nParmi les choix, la seule égalité tirée de cette ligne est ${e(x, y)}.`
            });
          },
          () => { // parts égales : lecture directe d'une réduction
            const n = rnd(4, 6), k = cherche(() => rnd(1, n - 1), (x) => 2 * x !== n), u = rnd(11, 32), B = n * u, S = [110, 10], P = [10, 160], Q = [250, 160], p = prenom();
            let s = polygone([S, P, Q], { fond: C.gris, f: 0.1, c: C.encre, w: 2.4 });
            for (let i = 1; i < n; i++) s += trait(sur(S, P, i / n), sur(S, Q, i / n), i === k ? C.rouge : C.gris, i === k ? 5 : 3);
            const X = sur(S, P, k / n), Y = sur(S, Q, k / n);
            s += T((X[0] + Y[0]) / 2, X[1] - 7, '?', { c: C.rouge, g: 700, t: 18, h: 1 }) + T(130, 180, `${B} cm`, { g: 700 });
            const rang = k === 1 ? 'première' : ['', '', 'deuxième', 'troisième', 'quatrième', 'cinquième'][k];
            return exo({
              title: 'Les étagères d\'un meuble triangulaire', skill: 'Calculer une longueur dans une réduction',
              statement: `${p.nom} fabrique un meuble vu de face comme un triangle. Des étagères parallèles à la base partagent les deux montants en $${n}$ parts égales.${fig(`Triangle de base ${B} cm. ${n - 1} étagères parallèles à la base partagent les deux autres côtés en ${n} parts égales. La longueur cherchée est celle de l'étagère numéro ${k} en partant du haut.`, s)}Combien mesure l'étagère marquée « ? », la ${rang} en partant du haut (en cm) ?`, answer: String(k * u),
              hint1: 'Quelle fraction du montant va du sommet jusqu\'à cette étagère ?', hint2: `L'étagère est à $${frac(k, n)}$ du montant en partant du sommet : elle mesure $${frac(k, n)}$ de la base.`,
              solution: `En partant du sommet, l'étagère est au bout de $${k}$ ${k > 1 ? 'parts' : 'part'} sur $${n}$. Elle est parallèle à la base : d'après le théorème de Thalès, elle mesure $${frac(k, n)}$ de la base.\n\n$$${frac(k, n)} \\times ${B} = ${k * u}$$\n\nL'étagère mesure $${k * u}$ cm.`,
              fautes: [{ a: String((n - k) * u), m: 'Tu as compté les parts en partant du bas. Le quotient part du sommet commun des deux triangles, en haut.' }, { a: String(B), m: 'C\'est la longueur de la base. L\'étagère est plus courte : c\'est une réduction de la base.' }]
                .concat(k === n - 1 ? [] : k > 1 ? [{ a: String(u), m: 'C\'est la longueur de la plus petite étagère. Compte les parts entre le sommet et l\'étagère marquée.' }] : [{ a: String(2 * u), m: 'C\'est la longueur de l\'étagère du dessous. Compte les parts en partant du sommet.' }])
            });
          },
          () => { // cosinus lu sur un quart de cercle
            const R = pick([4, 5, 8, 10]), k = cherche(() => rnd(1, R - 1), (x) => x / R > 0.15 && x / R < 0.93), [O, H, M] = pick([['O', 'H', 'M'], ['S', 'K', 'T'], ['P', 'I', 'N'], ['R', 'G', 'L']]), u = 210 / R;
            const x = k * u, y = -Math.sqrt(210 * 210 - x * x), arc = []; for (let i = 0; i <= 30; i++) arc.push([210 * Math.cos(i * 3 * RAD), -210 * Math.sin(i * 3 * RAD)]);
            let s = arc.slice(1).map((p, i) => trait(arc[i], p, C.gris, 1.8)).join('') + trait([0, 0], [0, -210], C.gris, 1.8) + trait([0, 0], [210, 0], C.gris, 1.8);
            for (let i = 0; i <= R; i++) s += L(i * u, -4, i * u, 5, { w: 1.6 }) + T(i * u, 21, i, { t: 13 });
            s += polygone([[0, 0], [x, 0], [x, y]], { fond: C.bleu, f: 0.1, c: C.gris, w: 1 }) + trait([0, 0], [x, 0], C.bleu, 4) + trait([x, 0], [x, y], C.orange) + trait([0, 0], [x, y], C.rouge, 3) + droit([x, 0], [0, 0], [x, y], { c: C.encre }) + angle([0, 0], [x, 0], [x, y], '', { c: C.encre, r: 22 })
              + gras([-12, -4], O) + gras([x + 12, -8], H) + gras([x + 9, y - 6], M);
            return exo({
              title: 'Lire un cosinus sur un quart de cercle', skill: 'Lire le côté adjacent et l\'hypoténuse sur une figure',
              statement: `Ce quart de cercle a pour centre $${O}$. L'axe est gradué en centimètres. Le triangle $${O}${H}${M}$ est rectangle en $${H}$.${fig(`Quart de cercle de centre ${O} et de rayon ${R} cm, avec un axe gradué de 0 à ${R}. Le point ${M} est sur l'arc. Le point ${H} est sur l'axe, à la graduation ${k}. Le triangle ${O}${H}${M} est rectangle en ${H}.`, s)}Calculer $\\cos(\\widehat{${H}${O}${M}})$, en fraction ou en nombre décimal, sans arrondir.`, answer: rep(k / R),
              hint1: `Quel côté est l'hypoténuse ? Combien mesure-t-il, sachant que $${M}$ est sur le cercle ?`, hint2: `$[${O}${M}]$ est un rayon : il mesure $${R}$ cm. Le côté adjacent se lit sur l'axe.`,
              solution: `$[${O}${M}]$ est l'hypoténuse. C'est aussi un rayon : $${O}${M} = ${R}$ cm.\n\nLe côté adjacent est $[${O}${H}]$ : on lit $${O}${H} = ${k}$ cm sur l'axe.\n\n$$\\cos(\\widehat{${H}${O}${M}}) = \\frac{${O}${H}}{${O}${M}} = \\frac{${k}}{${R}}${` = ${nb(k / R)}`}$$`,
              fautes: [{ a: String(k), m: 'C\'est la longueur du côté adjacent, en cm. Pour le cosinus, divise-la par l\'hypoténuse.' }].concat(2 * k === R ? [] : [{ a: rep(R - k, R), m: `Tu as pris le morceau de l'axe situé après $${H}$. Le côté adjacent part du sommet $${O}$.` }])
            });
          }
        ],
        2: [
          () => { // hypothèses de la droite des milieux
            const [S, P, Q] = melange(['F', 'G', 'H']), [I, J] = pick([['M', 'N'], ['R', 'S'], ['K', 'L']]), cas = rnd(1, 3), pts = [[106, 14], [14, 140], [250, 140]], [s0, p0, q0] = pts, m = sur(s0, p0, 0.5), n = sur(s0, q0, 0.5);
            const des = `Triangle ${S}${P}${Q}. ${I} est sur [${S}${P}], avec le codage ${S}${I} = ${I}${P}. ${J} est sur [${S}${Q}]${cas === 1 ? `, avec le codage ${S}${J} = ${J}${Q}` : ', sans codage'}. Le segment [${I}${J}] est tracé.`;
            const f = fig(des, polygone(pts, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 }) + trait(m, n, C.orange) + code(s0, m, 1) + code(m, p0, 1) + (cas === 1 ? code(s0, n, 2) + code(n, q0, 2) : '') + point(m) + point(n) + gras([106, 6], S) + gras([4, 154], P) + gras([260, 154], Q) + gras([m[0] - 14, m[1] - 2], I) + gras([n[0] + 14, n[1] - 2], J));
            const par = `$(${I}${J})$ est parallèle à $(${P}${Q})$`, mil = `$${J}$ est le milieu de $[${S}${Q}]$`, rien = `Rien de plus sur le point $${J}$ ni sur la droite $(${I}${J})$`, iso = `$${S}${P}${Q}$ est isocèle en $${S}$`, dbl = `$${I}${J}$ est la moitié de $${S}${Q}$`, perp = `$(${I}${J})$ est perpendiculaire à $(${S}${Q})$`;
            const M = {
              iso: `Les petits traits codent deux morceaux d'un même côté. Ils ne comparent pas $${S}${P}$ et $${S}${Q}$.`, dbl: `$[${I}${J}]$ ne se compare pas à ce côté : $${J}$ est justement un point de $[${S}${Q}]$.`, perp: 'Aucun angle droit n\'est codé ni donné dans l\'énoncé.'
            };
            return qcm({
              title: 'Que peut-on déduire d\'un milieu ?', skill: 'Vérifier les conditions de la droite des milieux',
              statement: `${PLUS}Voici un triangle $${S}${P}${Q}$ codé. $${I}$ est sur le côté $[${S}${P}]$ et $${J}$ est sur le côté $[${S}${Q}]$.${cas === 2 ? ` On sait aussi que $(${I}${J})$ est parallèle à $(${P}${Q})$.` : ''}${f}Sans mesurer, que peut-on en déduire ?`,
              bon: [par, mil, rien][cas - 1],
              faux: cas === 1 ? [[rien, 'Observe tout le codage, sur les deux côtés. Quelle propriété du cours utilise ces informations ?'], ...melange([[iso, M.iso], [dbl, M.dbl], [perp, M.perp]])]
                : cas === 2 ? [[rien, 'L\'énoncé donne un milieu et une droite parallèle. Une propriété du cours utilise ces deux informations ensemble.'], ...melange([[iso, M.iso], [dbl, M.dbl], [perp, M.perp]])]
                  : [[par, `C'est vrai si $${I}$ et $${J}$ sont deux milieux. Est-ce codé ou écrit pour les deux points ?`], [mil, `$${J}$ a peut-être l'air au milieu, mais on ne se fie pas à l'œil. Cherche un codage sur $[${S}${Q}]$.`], pick([[iso, M.iso], [perp, M.perp]])],
              hint1: 'Fais la liste de ce qui est codé et de ce qui est écrit. Ne te fie pas à l\'allure de la figure.', hint2: 'Avec deux milieux, on prouve un parallélisme. Avec un milieu et une parallèle, on prouve un deuxième milieu.',
              solution: cas === 1 ? `D'après le codage, $${I}$ est le milieu de $[${S}${P}]$ et $${J}$ est le milieu de $[${S}${Q}]$. D'après le théorème de la droite des milieux, $(${I}${J})$ est parallèle au troisième côté, $(${P}${Q})$.`
                : cas === 2 ? `La droite $(${I}${J})$ passe par le milieu $${I}$ de $[${S}${P}]$ et elle est parallèle à $(${P}${Q})$. Elle coupe donc le troisième côté $[${S}${Q}]$ en son milieu : $${J}$ est le milieu de $[${S}${Q}]$.`
                  : `On sait seulement que $${I}$ est le milieu de $[${S}${P}]$. Le point $${J}$ peut être n'importe où sur $[${S}${Q}]$ : la droite $(${I}${J})$ peut donc avoir beaucoup de directions. On ne peut rien déduire de plus.`
            });
          },
          () => { // cercle : seul un diamètre donne un angle droit
            const l = melange(['R', 'S', 'T', 'U', 'V']), [E, F, H, K, W] = l, deux = rnd(0, 2) > 0, ecart = (z) => z.map((v, i) => Math.min(...z.filter((_, j) => j !== i).map((y) => { const e = Math.abs(v - y) % 360; return Math.min(e, 360 - e); })));
            const A = cherche(() => { const x = rnd(0, 179), y = rnd(0, 359); return deux ? [x, x + 180, y, y + 180, rnd(0, 359)] : [x, x + 180, y, rnd(0, 359), rnd(0, 359)]; }, (z) => ecart(z).every((e) => e >= 32) && (deux || [[2, 3], [2, 4], [3, 4]].every(([i, j]) => { const e = Math.abs(z[i] - z[j]) % 360; return Math.abs(e - 180) > 18; })));
            const R = 92, pos = A.map((x) => [R * Math.cos(x * RAD), -R * Math.sin(x * RAD)]), diam = [[0, 1]].concat(deux ? [[2, 3]] : []);
            const tous = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) tous.push([i, j, k]);
            const dd = (z) => diam.find(([i, j]) => z.includes(i) && z.includes(j)), oui = tous.filter(dd), non = tous.filter((z) => !dd(z)), v = rnd(1, 3), choix = tire(oui, v).concat(tire(non, 4 - v));
            const s = cercle(0, 0, R, { c: C.gris, w: 2 }) + diam.map(([i, j]) => trait(pos[i], pos[j], C.bleu)).join('') + pos.map((p) => point(p)).join('') + point([0, 0]) + pos.map((p, i) => nom(p, l[i], [0, 0])).join('');
            const loin = (x) => Math.min(...A.slice(0, deux ? 4 : 2).map((y) => { const e = Math.abs(x - y) % 360; return Math.min(e, 360 - e); })), vide = Array.from({ length: 72 }, (_, i) => 5 * i).reduce((x, y) => (loin(y) > loin(x) ? y : x));
            return multi({
              titre: 'Des triangles dans un cercle', competence: 'Reconnaître un triangle rectangle inscrit dans un cercle',
              sujet: `${PLUS}Les points $R$, $S$, $T$, $U$ et $V$ sont sur un cercle de centre $O$. ${deux ? `Les segments $[${E}${F}]$ et $[${H}${K}]$ passent` : `Seul le segment $[${E}${F}]$, parmi ceux qui joignent deux de ces points, passe`} par $O$.${fig(`Cercle de centre O avec cinq points R, S, T, U et V. ${deux ? `[${E}${F}] et [${H}${K}] sont des diamètres.` : `[${E}${F}] est un diamètre.`}`, s + T(20 * Math.cos(vide * RAD), -20 * Math.sin(vide * RAD) + 5, 'O', { g: 700, h: 1 }))}`,
              question: 'Quels triangles sont rectangles ?',
              propositions: choix.map((z) => { const x = dd(z), N3 = melange(z).map((i) => l[i]).join(''); return x ? { t: `Le triangle $${N3}$`, v: true, p: `$[${l[x[0]]}${l[x[1]]}]$ est un diamètre et $${l[z.find((i) => !x.includes(i))]}$ est un autre point du cercle : l'angle droit est en $${l[z.find((i) => !x.includes(i))]}$.` } : { t: `Le triangle $${N3}$`, v: false, p: 'Aucun de ses côtés n\'est un diamètre. S\'il était rectangle, son hypoténuse serait un diamètre.' }; }),
              indice: 'Tout triangle dont les sommets sont sur le cercle est-il rectangle ? Quelle condition faut-il en plus ?', indice2: `Cherche les triangles dont un côté est ${deux ? `$[${E}${F}]$ ou $[${H}${K}]$` : `$[${E}${F}]$`}.`
            });
          },
          () => { // choisir l'outil
            const p = prenom(), O = {
              thales: ['Le théorème de Thalès', 'Le théorème de Thalès demande deux droites parallèles qui coupent les côtés d\'un triangle. Y en a-t-il ici ?'],
              recip: ['La réciproque du théorème de Thalès', 'La réciproque de Thalès sert à prouver que deux droites sont parallèles. Est-ce ce qu\'on cherche ?'],
              pyth: ['Le théorème de Pythagore', 'Le théorème de Pythagore relie les trois côtés d\'un triangle rectangle, sans utiliser d\'angle aigu. Relis ce qui est donné et ce qui est demandé.'],
              cos: ['Le cosinus d\'un angle aigu', 'Le cosinus relie un angle aigu et deux côtés d\'un triangle rectangle. Relis ce qui est donné et ce qui est demandé.'],
              egal: ['Un cas d\'égalité des triangles', 'Un cas d\'égalité sert à prouver que deux triangles sont superposables. Est-ce utile ici ?']
            };
            const x = rnd(3, 9), y = rnd(20, 60), z = rnd(14, 30), S = pick([
              ['thales', () => `Une cloison verticale de $${x * 10 + 60}$ cm est installée sous un toit en pente. Elle est parallèle au mur. On connaît les distances au sol, depuis le bas de la pente. ${p.nom} cherche la hauteur du mur.`, 'La cloison et le mur sont parallèles, et on cherche une longueur.'],
              ['thales', () => `Dans un triangle $ABC$, $M$ est placé sur $[AB]$ aux $${frac(2, 5)}$ de ce côté en partant de $A$. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$, et $MN = ${x}$ cm. ${p.nom} cherche la longueur $BC$.`, 'On connaît deux droites parallèles dans un triangle, et on cherche une longueur.'],
              ['recip', () => `Une tablette est fixée sur les deux montants d'un chevalet, qui se rejoignent en haut. Ses fixations sont à $${3 * z}$ cm du haut sur un montant de $${5 * z}$ cm, et à $${3 * z + 6}$ cm du haut sur un montant de $${5 * z + 10}$ cm. Le sol est horizontal. ${p.nom} veut prouver que la tablette est parallèle au sol.`, 'On connaît des longueurs sur deux côtés d\'un triangle, et on veut savoir si deux droites sont parallèles.'],
              ['pyth', () => `Un écran rectangulaire mesure $${y + 20}$ cm sur $${y}$ cm. ${p.nom} cherche la longueur de sa diagonale.`, 'La diagonale est l\'hypoténuse d\'un triangle rectangle dont on connaît les deux autres côtés.'],
              ['pyth', () => `Un cerf-volant est au bout d'un fil tendu de $${y + 5}$ m. Il vole au-dessus d'un point du sol situé à $${y - 10}$ m de ${p.nom}, qui tient le fil au ras du sol. On cherche l'altitude du cerf-volant.`, 'On connaît deux côtés d\'un triangle rectangle, et on cherche le troisième.'],
              ['cos', () => `Un câble tendu part du haut d'un mât et arrive au sol, à $${x}$ m du pied du mât. Il forme un angle de $${y}^\\circ$ avec le sol. ${p.nom} cherche la longueur du câble.`, 'Dans un triangle rectangle, on connaît un angle aigu et son côté adjacent, et on cherche l\'hypoténuse.'],
              ['cos', () => `Une échelle de $${x}$ m est posée contre un mur vertical. Son pied est à $${nb(x / 4)}$ m du mur. ${p.nom} cherche l'angle que l'échelle forme avec le sol horizontal.`, 'Dans un triangle rectangle, on connaît le côté adjacent et l\'hypoténuse, et on cherche un angle.'],
              ['egal', () => `Deux tiges de longueurs différentes sont fixées l'une à l'autre en leur milieu. ${p.nom} joint les bouts des tiges et veut prouver que deux des segments obtenus, face à face, ont la même longueur.`, 'On connaît deux côtés égaux et l\'angle compris entre eux : on prouve que deux triangles sont superposables.'],
              ['egal', () => `Deux pièces triangulaires ont chacune un côté de $${x}$ cm, avec un angle de $${y}^\\circ$ à une extrémité et un angle de $${y + 15}^\\circ$ à l'autre. ${p.nom} veut prouver qu'elles sont superposables.`, 'On connaît un côté compris entre deux angles, et on veut prouver que les triangles sont superposables.']
            ]);
            return qcm({
              title: 'Quel outil choisir ?', skill: 'Reconnaître la propriété adaptée à une situation',
              statement: `${S[1]()}\n\nQuel outil permet de répondre directement ?`, bon: O[S[0]][0], faux: melange(Object.keys(O).filter((k) => k !== S[0]).map((k) => O[k])),
              hint1: 'Fais un schéma. Que connaît-on : des droites parallèles, un angle droit, un angle aigu, des longueurs ?', hint2: 'Que cherche-t-on : une longueur, un angle, un parallélisme, ou des triangles superposables ?',
              solution: `${S[2]}\n\nL'outil adapté est donc **${O[S[0]][0][0].toLowerCase() + O[S[0]][0].slice(1)}**.`
            });
          }
        ],
        3: [
          () => { // copie à corriger : la ligne fausse change
            const l = pick(LETTRES), [S, P, Q, M, N] = l, faux = rnd(1, 4), p = prenom();
            const [a, b, c] = cherche(() => [rnd(2, 9), rnd(3, 14), rnd(6, 30)], ([x, y, z]) => y > x + 1 && [z * x / (x + y), [z * x / y, z * x / (y - x), z * (x + y) / x][Math.min(faux, 3) - 1]].every((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6) && z !== x + y);
            const g = a + b, F = (u, v) => `\\dfrac{${u}}{${v}}`, SB = faux === 1 ? b : faux === 2 ? b - a : g;
            const lignes = [
              `$(${M}${N}) \\parallel (${P}${Q})$. D'après le théorème de Thalès, ${faux === 1 ? `$${F(S + M, M + P)} = ${F(M + N, P + Q)}$` : `$${F(S + M, S + P)} = ${F(M + N, P + Q)}$`}.`,
              faux === 1 ? `On connaît $${M}${P} = ${b}$ cm.` : `$${S}${P} = ${faux === 2 ? `${b} - ${a} = ${b - a}` : `${a} + ${b} = ${g}`}$ cm.`,
              faux === 3 ? `Donc $${F(a, g)} = ${F(c, M + N)}$.` : `Donc $${F(a, SB)} = ${F(M + N, c)}$.`,
              faux === 3 ? `$${M}${N} = ${F(`${g} \\times ${c}`, a)} = ${nb(g * c / a)}$ cm.` : faux === 4 ? `$${M}${N} = ${F(`${g} \\times ${c}`, a)} = ${nb(g * c / a)}$ cm.` : `$${M}${N} = ${F(`${a} \\times ${c}`, SB)} = ${nb(a * c / SB)}$ cm.`
            ];
            const juste = ['', `Elle ne contient pas d'erreur : les quotients partent bien du sommet commun $${S}$.`, faux === 1 ? 'Elle recopie une donnée juste de l\'énoncé.' : `Elle ne contient pas d'erreur : $${M}$ est entre $${S}$ et $${P}$, donc on additionne les deux morceaux.`, 'Elle remplace correctement les lettres par les nombres de la ligne d\'avant.'];
            const pourquoi = ['', `$[${M}${P}]$ est un morceau du côté, pas le côté entier. Il faut $${F(S + M, S + P)}$.`, `$${M}$ est entre $${S}$ et $${P}$ : le côté entier est la somme des deux morceaux, pas leur différence.`, `À droite, le quotient est à l'envers : $[${M}${N}]$ est dans le petit triangle, donc en haut.`, `Le produit en croix est faux : pour isoler $${M}${N}$, on multiplie $${a}$ par $${c}$, puis on divise par $${g}$.`][faux];
            return exo({
              title: 'Une copie à corriger', skill: 'Relire une démonstration avec le théorème de Thalès',
              statement: `Dans le triangle $${S}${P}${Q}$, $${M}$ est sur $[${S}${P}]$ et $${N}$ est sur $[${S}${Q}]$. Les droites $(${M}${N})$ et $(${P}${Q})$ sont parallèles. On donne $${S}${M} = ${a}$ cm, $${M}${P} = ${b}$ cm et $${P}${Q} = ${c}$ cm.\n\n${p.nom} calcule $${M}${N}$ :\n\n${lignes.map((x, i) => `**Ligne ${i + 1}.** ${x}`).join('\n\n')}\n\nQuel est le numéro de la **première** ligne fausse ?`, answer: String(faux),
              hint1: `Fais un schéma, puis refais le travail ligne par ligne. Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$.`, hint2: 'Vérifie dans l\'ordre : les quotients, le côté entier, le remplacement par les nombres, le produit en croix.',
              solution: `La première ligne fausse est la ligne **${faux}**. ${pourquoi}\n\n**Travail juste.** $${F(S + M, S + P)} = ${F(M + N, P + Q)}$ avec $${S}${P} = ${a} + ${b} = ${g}$ cm, donc $${F(a, g)} = ${F(M + N, c)}$ et $${M}${N} = ${F(`${a} \\times ${c}`, g)} = ${nb(a * c / g)}$ cm.`,
              fautes: [1, 2, 3, 4].filter((i) => i !== faux).map((i) => ({ a: String(i), m: i < faux ? `Relis cette ligne. ${juste[i]}` : 'On demande la première ligne fausse. Vérifie aussi les lignes placées avant celle-ci.' }))
            });
          },
          () => { // pan de toit : partager le triangle isocèle
            const [w, a] = cherche(() => [rnd(12, 26) / 2, rnd(25, 48)], ([x, y]) => { const r = x / 2 / cos(y); return net(r) && !Number.isInteger(dix(r)) && dix(r) !== dix(x * cos(y)) && dix(r) !== dix(x / 2 * cos(y)); }), r = dix(w / 2 / cos(a)), [S, P, Q, H] = pick([['S', 'P', 'Q', 'H'], ['F', 'G', 'K', 'H'], ['T', 'R', 'U', 'M']]);
            const h = 125 * Math.tan(a * RAD), s0 = [125, 0], p0 = [0, h], q0 = [250, h], h0 = [125, h];
            return exo({
              title: 'Le pan d\'un toit', skill: 'Faire apparaître un triangle rectangle pour utiliser le cosinus',
              statement: `Une maison a une façade de $${nb(w)}$ m de large. Les deux pans du toit ont la même longueur et forment un angle de $${a}^\\circ$ avec l'horizontale.${fig(`Triangle ${S}${P}${Q} isocèle en ${S}, de base ${P}${Q} = ${txt(w)} m. Les angles en ${P} et en ${Q} mesurent ${a}°. Le codage indique ${S}${P} = ${S}${Q}.`, polygone([s0, p0, q0], { fond: C.orange, f: 0.12, c: C.orange, w: 2.8 }) + rect(0, h, 250, 46, { c: C.gris, w: 1.8 }) + code(s0, p0, 1) + code(s0, q0, 1) + angle(p0, q0, s0, `${a}°`, { c: C.encre }) + angle(q0, p0, s0, `${a}°`, { c: C.encre }) + L(0, h + 58, 250, h + 58, { c: C.gris, w: 1.4 }) + T(125, h + 76, `${txt(w)} m`, { g: 700 }) + gras([125, -8], S) + gras([-13, h + 5], P) + gras([264, h + 5], Q))}Quelle est la longueur $${S}${P}$ d'un pan ? Arrondir au dixième de mètre.`, answer: rep(r),
              hint1: `Le triangle $${S}${P}${Q}$ n'est pas rectangle. Quelle droite trace-t-on pour obtenir deux triangles rectangles ?`, hint2: `Trace la hauteur $[${S}${H}]$. Le triangle est isocèle en $${S}$ : $${H}$ est le milieu de $[${P}${Q}]$, donc $${P}${H} = ${nb(w / 2)}$ m.`,
              solution: `On trace la hauteur $[${S}${H}]$. Le triangle $${S}${P}${Q}$ est isocèle en $${S}$, donc $${H}$ est le milieu de $[${P}${Q}]$ : $${P}${H} = ${nb(w / 2)}$ m.\n\nDans le triangle $${S}${P}${H}$ rectangle en $${H}$, $\\cos(${a}^\\circ) = \\dfrac{${P}${H}}{${S}${P}}$, donc :\n$$${S}${P} = \\frac{${nb(w / 2)}}{\\cos(${a}^\\circ)} \\approx ${nb(r)}$$\n\nChaque pan mesure environ $${nb(r)}$ m.`,
              fautes: [{ a: rep(dix(w / cos(a))), m: 'Tu as pris toute la largeur de la façade. Le triangle rectangle obtenu avec la hauteur n\'en contient que la moitié.' }, { a: rep(dix(w / 2 * cos(a))), m: 'Tu as multiplié par le cosinus. Le pan est l\'hypoténuse : il doit être plus long que la moitié de la façade.' }, { a: rep(dix(w * cos(a))), m: 'Le grand triangle n\'est pas rectangle : son côté de base n\'est pas une hypoténuse. Trace d\'abord la hauteur.' }]
            });
          },
          () => { // cacher la Lune : très grandes longueurs
            const [ob, le] = pick([['un petit pois', 'le petit pois'], ['une perle', 'la perle'], ['une gommette ronde', 'la gommette'], ['un jeton', 'le jeton'], ['un bouton', 'le bouton']]), bornes = { 'un petit pois': [6, 9], 'une perle': [5, 12], 'une gommette ronde': [8, 20], 'un jeton': [15, 24], 'un bouton': [10, 22] }[ob], p = prenom();
            const t = cherche(() => rnd(...bornes) / 10, (x) => net(x * 384000 / 3500, 1) && !Number.isInteger(x)), r = Math.round(t * 384000 / 3500);
            const o = [0, 60], a1 = [80, 46], a2 = [80, 74], b1 = [270, 12.75], b2 = [270, 107.25];
            return exo({
              title: 'Cacher la Lune', skill: 'Utiliser le théorème de Thalès avec de très grandes longueurs',
              statement: `Un soir de pleine lune, ${p.nom} ferme un œil et place ${ob} de $${nb(t)}$ cm de diamètre devant l'autre, sur un support, de façon à cacher **exactement** la Lune. La Lune a un diamètre de $3\\,500$ km, et elle est à $384\\,000$ km de la Terre.${fig(`Schéma de profil, pas à l'échelle. L'œil est au point O. L'objet, de diamètre ${txt(t)} cm, et la Lune, de diamètre 3 500 km, sont parallèles. Les deux rayons qui partent de l'œil touchent les bords de l'objet et ceux de la Lune.`, trait(o, b1, C.bleu, 1.8) + trait(o, b2, C.bleu, 1.8) + trait(a1, a2, C.orange, 5) + cercle(270, 60, 47, { fond: C.gris, f: 0.15, c: C.gris, w: 1.8 }) + trait(b1, b2, C.orange, 5) + point(o) + gras([-2, 48], 'O') + T(80, 34, `${txt(t)} cm`, { c: C.orange, g: 700, h: 1 }) + T(270, 128, '3 500 km', { c: C.orange, g: 700 }) + L(0, 88, 78, 88, { c: C.encre, w: 1.4 }) + T(39, 106, '?', { g: 700, t: 17 }))}À quelle distance de l'œil doit se trouver ${le} ? Répondre en centimètres, en arrondissant à l'unité.`, answer: String(r),
              hint1: `L'œil est le sommet commun de deux triangles emboîtés. Le diamètre de l'objet et celui de la Lune sont parallèles.`, hint2: `Si $d$ est la distance cherchée, en cm : $\\dfrac{d}{384\\,000} = \\dfrac{${nb(t)}}{3\\,500}$. Les kilomètres se simplifient dans les quotients.`,
              solution: `Les deux diamètres sont parallèles. On compare la distance et le diamètre de l'objet à ceux de la Lune, avec le théorème de Thalès. Si $d$ est la distance cherchée, en cm :\n$$\\frac{d}{384\\,000} = \\frac{${nb(t)}}{3\\,500}$$\n\nOn fait le produit en croix :\n$$d = \\frac{384\\,000 \\times ${nb(t)}}{3\\,500} \\approx ${r}$$\n\nIl faut placer l'objet à environ $${r}$ cm de l'œil. La Lune est très grande, mais très loin : un petit objet suffit à la cacher.`,
              fautes: [{ a: '110', m: 'C\'est la distance pour un objet de $1$ cm de diamètre. Multiplie par le diamètre de celui-ci.' }, { a: rep(Math.round(384000 / 3500 / t)), m: 'Tu as divisé par le diamètre de l\'objet. Un objet plus grand se place plus loin de l\'œil : il faut multiplier.' }, { a: rep(Math.round(t * 38400 / 3500)), m: 'Vérifie le nombre de zéros de la distance entre la Terre et la Lune : il en manque un dans ton calcul.' }]
            });
          },
          () => { // démonstration à reconstituer
            const v = rnd(1, 3), sauf = 'Quelle étape ne fait que relire l\'énoncé ? C\'est le départ. Les mots « donc », « de plus », « comme » aident à trouver la suite.';
            if (v === 1) {
              const [E, F, H, K, O] = pick([['R', 'S', 'T', 'U', 'O'], ['P', 'Q', 'M', 'N', 'I'], ['K', 'L', 'G', 'H', 'J']]);
              return ordre({
                titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
                sujet: `Les segments $[${E}${F}]$ et $[${H}${K}]$ se coupent en $${O}$, qui est le milieu de chacun d'eux. On veut démontrer que $${E}${H} = ${F}${K}$.`,
                etapes: [`$${O}$ est le milieu des deux segments : $${O}${E} = ${O}${F}$ et $${O}${H} = ${O}${K}$.`, `De plus, les angles $\\widehat{${E}${O}${H}}$ et $\\widehat{${F}${O}${K}}$ sont opposés par le sommet : ils ont donc aussi la même mesure.`, `On a ainsi un angle égal, compris entre deux côtés égaux : les triangles $${E}${O}${H}$ et $${F}${O}${K}$ sont égaux.`, `Dans ces triangles égaux, les côtés $[${E}${H}]$ et $[${F}${K}]$ sont homologues.`, `Ces côtés homologues ont la même longueur : $${E}${H} = ${F}${K}$.`],
                retenir: 'On rassemble trois égalités, on cite le cas d\'égalité, puis on compare des éléments homologues.', indice: sauf
              });
            }
            const l = pick(LETTRES), [S, P, Q, M, N] = l;
            if (v === 2) {
              const k = pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), [x, y, z] = cherche(() => [rnd(1, 4) * 5, rnd(1, 5) * 5, rnd(2, 6) * 5], ([a, b, c]) => a !== b && c !== a && c !== b && c < a + b && a < b + c && b < a + c);
              const dg = (t) => nb(Math.round(t * 100) / 100);
              return ordre({
                titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
                sujet: `Dans le triangle $${S}${P}${Q}$, $${M} \\in [${S}${P}]$ et $${N} \\in [${S}${Q}]$. On donne $${S}${M} = ${dg(k * x)}$ cm, $${S}${P} = ${x}$ cm, $${S}${N} = ${dg(k * y)}$ cm, $${S}${Q} = ${y}$ cm et $${P}${Q} = ${z}$ cm. On veut calculer $${M}${N}$.`,
                etapes: [`On commence par le côté $[${S}${P}]$ : $\\dfrac{${S}${M}}{${S}${P}} = ${nb(k)}$.`, `De même, sur l'autre côté, $\\dfrac{${S}${N}}{${S}${Q}} = ${nb(k)}$ : les deux quotients sont égaux.`, `D'après la réciproque du théorème de Thalès, $(${M}${N})$ et $(${P}${Q})$ sont donc parallèles.`, `Comme ces droites sont parallèles, le théorème de Thalès donne $\\dfrac{${M}${N}}{${P}${Q}} = ${nb(k)}$.`, `Il reste à calculer : $${M}${N} = ${nb(k)} \\times ${z} = ${dg(k * z)}$ cm.`],
                retenir: 'La réciproque prouve le parallélisme. C\'est seulement après qu\'on peut utiliser le théorème pour calculer une longueur.', indice: sauf
              });
            }
            const [a, b, c] = pick([[9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [20, 21, 29], [5, 12, 13], [12, 5, 13], [10, 24, 26], [24, 7, 25]]), an = Math.round(Math.acos(a / c) / RAD);
            return ordre({
              titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
              sujet: `$${S}${P}${Q}$ est un triangle rectangle en $${P}$, avec $${S}${P} = ${a}$ cm et $${P}${Q} = ${b}$ cm. On veut calculer l'angle $\\widehat{${P}${S}${Q}}$, arrondi au degré.`,
              etapes: [`Le triangle est rectangle en $${P}$. D'après le théorème de Pythagore, $${S}${Q}^2 = ${a}^2 + ${b}^2$, soit $${S}${Q}^2 = ${c * c}$.`, `Donc l'hypoténuse mesure $${S}${Q} = ${c}$ cm.`, `On connaît maintenant l'hypoténuse et le côté adjacent : $\\cos(\\widehat{${P}${S}${Q}}) = \\dfrac{${a}}{${c}}$.`, `Avec la touche $\\cos^{-1}$ de la calculatrice, on trouve un angle d'environ $${an}^\\circ$.`],
              retenir: 'Il manquait l\'hypoténuse pour écrire le cosinus : on la calcule d\'abord.', indice: sauf
            });
          }
        ],
        4: [
          () => { // largeur d'une rivière
            const [a, b, d, x] = cherche(() => { const i = rnd(6, 24), j = rnd(8, 32), k = rnd(4, 18); return [i, j, k, k * i / (j - i)]; }, ([i, j, k, y]) => j > i && Number.isInteger(y) && y >= 12 && y <= 60 && y !== i && y !== j && k !== i && k !== j && y !== k * i / j && y + k !== k * j / i), p = prenom();
            const A = [120, 0], P = [120, 92], Q = [196, 92], R = [120, 138], S = [234, 138];
            return exo({
              title: 'La largeur d\'une rivière', skill: 'Écrire une équation avec le théorème de Thalès',
              statement: `${p.nom} veut mesurer la largeur $TP$ d'une rivière sans la traverser. Un arbre $T$ est sur l'autre rive. ${p.il === 'il' ? 'Il' : 'Elle'} plante quatre piquets $P$, $Q$, $R$ et $S$ : $T$, $P$, $R$ sont alignés, $T$, $Q$, $S$ aussi, et $(PQ)$ est parallèle à $(RS)$.${fig(`Vue de dessus, pas à l'échelle. L'arbre T est sur une rive, P et Q sont sur l'autre rive. T, P et R sont alignés, ainsi que T, Q et S. (PQ) est parallèle à (RS). PQ = ${a} m, RS = ${b} m et PR = ${d} m. La largeur TP est cherchée.`, rect(20, 0, 260, 92, { fond: C.bleu, f: 0.16, c: C.bleu, w: 1 }) + trait(A, R, C.encre, 2.2) + trait(A, S, C.encre, 2.2) + trait(P, Q, C.rouge) + trait(R, S, C.rouge) + [A, P, Q, R, S].map((z) => point(z)).join('') + gras([120, -9], 'T') + gras([107, 88], 'P') + gras([210, 88], 'Q') + gras([107, 150], 'R') + gras([248, 150], 'S') + T(108, 50, '?', { g: 700, t: 18, c: C.orange, h: 1 }) + T(154, 110, `${a} m`, { c: C.rouge, g: 700, h: 1 }) + T(176, 158, `${b} m`, { c: C.rouge, g: 700 }) + T(94, 120, `${d} m`, { g: 700, h: 1 }))}On mesure $PQ = ${a}$ m, $RS = ${b}$ m et $PR = ${d}$ m. Quelle est la largeur $TP$ de la rivière, en mètres ?`, answer: String(x),
              hint1: 'Appelle $x$ la largeur cherchée. Comment s\'écrit alors la longueur $TR$ ?', hint2: `$TR = x + ${d}$. Le théorème de Thalès donne $\\dfrac{x}{x + ${d}} = \\dfrac{${a}}{${b}}$. Écris l'égalité des produits en croix.`,
              solution: `On note $x$ la largeur $TP$, en mètres. $P$ est entre $T$ et $R$, donc $TR = x + ${d}$.\n\n$(PQ) \\parallel (RS)$ : d'après le théorème de Thalès dans le triangle $TRS$, $\\dfrac{x}{x + ${d}} = \\dfrac{${a}}{${b}}$.\n\nLes produits en croix sont égaux :\n$$\\begin{aligned} ${b} \\times x &= ${a} \\times (x + ${d}) \\\\ ${b}x &= ${a}x + ${a * d} \\\\ ${b - a === 1 ? '' : `${b - a}x &= ${a * d} \\\\ `}x &= ${x} \\end{aligned}$$\n\nLa rivière a une largeur de $${x}$ m. On contrôle : $\\dfrac{${x}}{${x + d}}$ et $\\dfrac{${a}}{${b}}$ sont égaux.`,
              fautes: [{ a: String(x + d), m: 'C\'est la longueur $TR$. Il reste à enlever la partie qui est sur la berge.' }, { a: rep(Math.round(d * a / b * 100) / 100), m: 'Tu as pris $PR$ comme côté du grand triangle. Le côté entier part de $T$ : c\'est $TR$.' }, { a: rep(Math.round(d * b / a * 100) / 100), m: '$[PR]$ n\'est un côté ni du petit triangle, ni du grand. Écris les quotients à partir du sommet $T$.' }]
            });
          },
          () => { // carré inscrit dans un triangle rectangle
            const [a, b] = pick([[3, 6], [4, 12], [6, 12], [5, 20], [10, 15], [8, 24], [9, 18], [12, 24], [14, 35], [20, 30], [12, 36], [15, 30], [10, 40], [18, 36], [21, 28], [24, 40]]), x = a * b / (a + b), [R, S, T1, U, V, W] = pick([['R', 'S', 'T', 'U', 'V', 'W'], ['F', 'G', 'H', 'K', 'L', 'M'], ['P', 'Q', 'R', 'I', 'J', 'K']]);
            const u = 235 / b, h = Math.max(a * u, 70), s0 = [0, h], r0 = [0, 0], t0 = [235, h], c0 = h * 235 / (h + 235), v0 = [c0, h - c0];
            return exo({
              title: 'Un carré dans un triangle rectangle', skill: 'Combiner le théorème de Thalès et une équation',
              statement: `Le triangle $${R}${S}${T1}$ est rectangle en $${S}$, avec $${R}${S} = ${a}$ cm et $${S}${T1} = ${b}$ cm. On y découpe le carré $${S}${U}${V}${W}$ : $${U}$ est sur $[${R}${S}]$, $${V}$ sur $[${R}${T1}]$ et $${W}$ sur $[${S}${T1}]$.${fig(`Triangle ${R}${S}${T1} rectangle en ${S}, ${R}${S} = ${a} cm et ${S}${T1} = ${b} cm. ${S}${U}${V}${W} est un carré placé dans le coin de l'angle droit : ${U} est sur [${R}${S}], ${V} sur [${R}${T1}] et ${W} sur [${S}${T1}].`, polygone([r0, s0, t0], { fond: C.gris, f: 0.1, c: C.encre, w: 2.2 }) + polygone([[0, h - c0], v0, [c0, h], s0], { fond: C.orange, f: 0.25, c: C.orange, w: 2.4 }) + droit(s0, r0, t0, { c: C.encre }) + gras([-4, -9], R) + gras([-12, h + 14], S) + gras([248, h + 8], T1) + gras([-13, h - c0 + 5], U) + gras([c0 + 11, h - c0 - 5], V) + gras([c0, h + 19], W))}Combien mesure le côté du carré, en cm ?`, answer: String(x),
              hint1: `Appelle $x$ le côté du carré. Que vaut $${R}${U}$ en fonction de $x$ ? Quelles droites sont parallèles ?`, hint2: `$(${U}${V}) \\parallel (${S}${T1})$, donc $\\dfrac{${R}${U}}{${R}${S}} = \\dfrac{${U}${V}}{${S}${T1}}$, soit $\\dfrac{${a} - x}{${a}} = \\dfrac{x}{${b}}$.`,
              solution: `On note $x$ le côté du carré, en cm. Alors $${R}${U} = ${a} - x$ et $${U}${V} = x$.\n\nLe quadrilatère est un carré, donc $(${U}${V}) \\parallel (${S}${T1})$. D'après le théorème de Thalès dans le triangle $${R}${S}${T1}$, $\\dfrac{${a} - x}{${a}} = \\dfrac{x}{${b}}$.\n\nLes produits en croix sont égaux :\n$$\\begin{aligned} ${b} \\times (${a} - x) &= ${a} \\times x \\\\ ${a * b} - ${b}x &= ${a}x \\\\ ${a * b} &= ${a + b}x \\\\ x &= ${x} \\end{aligned}$$\n\nLe côté du carré mesure $${x}$ cm.`,
              fautes: [{ a: rep(a / 2), m: `Le carré n'arrive pas au milieu de $[${R}${S}]$ : ce serait le cas seulement avec deux côtés de l'angle droit de même longueur.` }, { a: rep(a - x), m: `C'est la longueur $${R}${U}$, le morceau au-dessus du carré. On demande le côté du carré.` }, { a: rep(b - x), m: `C'est la longueur $${W}${T1}$, le morceau à côté du carré. On demande le côté du carré.` }]
            });
          },
          () => { // le chat sur l'échelle
            const [l, e1, e2] = cherche(() => [rnd(26, 60) / 10, rnd(5, 14) / 10, rnd(10, 26) / 10], ([x, y, z]) => z > y + 0.3 && z < x * 0.6 && !Number.isInteger(x) && [x / 2, dix(Math.sqrt(x * x - z * z) / 2), Math.round(Math.sqrt(x * x - z * z) * 50) / 100].every((w) => Math.abs(w - z) > 0.01)), p = prenom(), h = Math.round(Math.sqrt(l * l - e2 * e2) / 2 * 100) / 100;
            const S = [30, 150], H = [30, 24], P = [112, 150], H2 = [30, 52], P2 = [146, 150], M = sur(H2, P2, 0.5);
            return exo({
              title: 'Le chat sur l\'échelle', skill: 'Utiliser la médiane issue de l\'angle droit',
              statement: `${PLUS}Une échelle de $${nb(l)}$ m est appuyée contre un mur vertical, sur un sol horizontal. Un chat dort exactement au milieu de l'échelle. Au départ, le pied de l'échelle est à $${nb(e1)}$ m du mur. L'échelle glisse, et son pied s'arrête à $${nb(e2)}$ m du mur. Le chat n'a pas bougé de son barreau.${fig(`Un mur vertical et un sol horizontal se coupent au point S, le bas du mur. L'échelle est dessinée deux fois : au départ, en pointillés, puis après la glissade, en trait plein. Le chat, au point M, est au milieu de l'échelle, d'après le codage. Le segment [SM] est tracé.`, trait([30, 4], S, C.gris, 3) + trait(S, [210, 150], C.gris, 3) + trait(H, P, C.gris, 2.2, '6 5') + trait(H2, P2, C.orange, 4) + trait(S, M, C.rouge, 2.6) + code(H2, M, 1, { c: C.encre }) + code(M, P2, 1, { c: C.encre }) + droit(S, H, P, { c: C.encre }) + point(M) + gras([19, 164], 'S') + gras([M[0] + 14, M[1] - 7], 'M') + T(M[0] - 32, M[1] + 14, '?', { c: C.rouge, g: 700, t: 17, h: 1 }))}À quelle distance $SM$ du bas du mur se trouve-t-il maintenant, en mètres ? Ne pas arrondir.`, answer: rep(l / 2),
              hint1: 'Le mur, le sol et l\'échelle forment un triangle rectangle. Que représente $[SM]$ dans ce triangle ?', hint2: '$M$ est le milieu de l\'hypoténuse : c\'est le centre du cercle circonscrit au triangle rectangle.',
              solution: `Le mur et le sol sont perpendiculaires : l'échelle est l'hypoténuse d'un triangle rectangle en $S$.\n\nLe chat est au milieu $M$ de cette hypoténuse, donc $[SM]$ est la médiane issue de l'angle droit. Elle mesure la moitié de l'hypoténuse :\n$$SM = ${nb(l)} \\div 2 = ${nb(l / 2)}$$\n\nLe chat est à $${nb(l / 2)}$ m du point $S$. C'était déjà vrai avant la glissade : pendant que l'échelle glisse, il se déplace sur un cercle de centre $S$.`,
              fautes: [{ a: rep(l), m: 'C\'est la longueur de toute l\'échelle. Le chat est au milieu.' }, { a: rep(e2 / 2), m: 'C\'est la distance du chat au mur, mesurée à l\'horizontale. On demande sa distance au point $S$.' }, { a: [rep(h), rep(dix(h))], m: 'C\'est la hauteur du chat au-dessus du sol. On demande sa distance au point $S$, en ligne droite.' }, { a: rep(e2), m: 'C\'est la distance entre le pied de l\'échelle et le mur. Repère le point $M$ et le segment $[SM]$.' }]
            });
          }
        ]
      };
    }
  });
})();

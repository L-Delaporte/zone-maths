/**
 * Org4 (3e, Probabilités et expériences aléatoires) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/Org4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, fr, frac, pl, rep, IRR, exo, qcm, multi, ordre, tableau, programme } = G.atelier;
  const { C, T, L, rect, polygone, ligne, point, cercle, fig, repere } = G.atelierFigures;

  /** Quotient, puis fraction simplifiée s'il y a lieu : quo(4, 10) donne \dfrac{4}{10} = \dfrac{2}{5} */
  const quo = (n, d) => `${frac(n, d)}${G.gcd(n, d) > 1 ? ` = ${fr(n, d)}` : ''}`;

  // --------------------------------------------------------------- messages communs
  const NOMBRE = 'C\'est le nombre d\'issues qui conviennent, pas encore une probabilité : divise-le par le nombre total d\'issues.';
  const CONTRAIRE = 'C\'est la probabilité de l\'événement contraire. Relis la question, puis compte les issues qui réalisent l\'événement demandé.';
  const RESTE = 'C\'est ce qu\'on obtient en divisant par le nombre d\'issues qui ne conviennent pas. Au dénominateur, il faut **toutes** les issues.';
  /** Trois erreurs de comptage possibles partout, pour n issues favorables sur d */
  const comptage = (n, d) => [[rep(d - n, d), CONTRAIRE], [rep(n), NOMBRE], ...(n % (d - n) ? [[rep(n, d - n), RESTE]] : [])];
  const F = (l) => l.map(([a, m]) => ({ a, m }));

  // --------------------------------------------------------------- roue
  const TEINTES = { B: ['bleu', 'bleus', C.bleu], O: ['orange', 'orange', C.orange], R: ['rouge', 'rouges', C.rouge], V: ['vert', 'verts', C.vert] };
  /** Roue à secteurs égaux, lettres dans le sens des aiguilles d'une montre ; la flèche fixe désigne le milieu du premier */
  const roue = (S) => {
    const a = 2 * Math.PI / S.length, P = (r, t) => [r * Math.sin(t), -r * Math.cos(t)];
    return fig(`Roue partagée en ${S.length} secteurs de même taille. Dans le sens des aiguilles d'une montre : ${S.map((s) => TEINTES[s][0]).join(', ')}. Une flèche fixe, en haut, désigne un secteur.`,
      S.map((s, i) => { const [x, y] = P(60, a * i); return polygone([[0, 0], ...Array.from({ length: 9 }, (_, k) => P(84, a * (i - 0.5 + k / 8)))], { fond: TEINTES[s][2], f: 0.3, w: 1.6 }) + T(x, y + 6, s, { t: 16, g: 700 }); }).join('')
      + polygone([[0, -80], [-7, -100], [7, -100]], { fond: C.encre, f: 1, w: 1 }));
  };

  // --------------------------------------------------------------- situations
  /** Un objet choisi au hasard : total annoncé, ou les deux effectifs */
  const HASARDS = [
    { N: [20, 25, 40, 50], un: (k, n) => `Une liste de lecture contient $${n}$ chansons, dont $${k}$ en français.`, deux: (k, l) => `Une liste de lecture contient $${k}$ chansons en français et $${l}$ en anglais.`, puis: 'Le téléphone en choisit une au hasard.', que: 'que ce soit une chanson en français', tout: 'chansons', chance: 'chacune a la même chance d\'être choisie' },
    { N: [20, 25, 40, 50], un: (k, n) => `Un sac contient $${n}$ jetons, dont $${k}$ gagnants.`, deux: (k, l) => `Un sac contient $${k}$ jetons gagnants et $${l}$ jetons perdants.`, puis: 'On tire un jeton au hasard.', que: 'qu\'il soit gagnant', tout: 'jetons', chance: 'chacun a la même chance d\'être tiré' },
    { N: [20, 25], un: (k, n) => `Dans une classe de $${n}$ élèves, $${k}$ viennent au collège à pied.`, deux: (k, l) => `Dans une classe, $${k}$ élèves viennent au collège à pied et les $${l}$ autres en bus.`, puis: 'On tire au sort un élève.', que: 'qu\'il vienne à pied', tout: 'élèves', chance: 'chacun a la même chance d\'être tiré au sort' },
    { N: [20, 25, 40, 50], un: (k, n) => `Un quiz contient $${n}$ questions, dont $${k}$ sur le sport.`, deux: (k, l) => `Un quiz contient $${k}$ questions sur le sport et $${l}$ sur la musique.`, puis: 'L\'ordinateur en choisit une au hasard.', que: 'qu\'elle porte sur le sport', tout: 'questions', chance: 'chacune a la même chance d\'être choisie' }
  ];
  const aucun = (cas) => `${cas}, aucun des deux événements ne se produit. Or, de deux contraires, il s'en produit toujours un.`;
  const deux = (cas) => `${cas}, les deux événements se produisent. Or deux contraires ne se produisent jamais ensemble.`;
  const MEME = 'C\'est le même événement, dit autrement : il se produit exactement dans les mêmes cas.';
  /** Expérience, événement, contraire, explication, choix faux avec un cas qui les écarte */
  const CONTRAIRES = [
    () => {
      const N = rnd(14, 30), k = rnd(6, N - 5), sac = `On tire au hasard un jeton numéroté de $1$ à $${N}$.`, jeton = (n) => `Avec le jeton $${n}$`;
      return pick([
        [sac, `obtenir un nombre strictement supérieur à $${k}$`, `obtenir $${k}$ ou moins`, `E ne se produit pas avec les jetons $1$, $2$, et ainsi de suite jusqu'à $${k}$. Le jeton $${k}$ en fait partie : $${k}$ n'est pas **strictement** supérieur à $${k}$.`,
          [[`obtenir un nombre strictement inférieur à $${k}$`, aucun(jeton(k))], [`obtenir $${k + 1}$ ou plus`, MEME], [`obtenir $${k + 1}$ ou moins`, deux(jeton(k + 1))], [`obtenir exactement $${k}$`, aucun(jeton(1))]]],
        [sac, `obtenir $${k}$ ou plus`, `obtenir un nombre strictement inférieur à $${k}$`, `E ne se produit pas avec les jetons $1$, $2$, et ainsi de suite jusqu'à $${k - 1}$. Le jeton $${k}$ n'en fait pas partie, puisqu'il réalise E.`,
          [[`obtenir $${k}$ ou moins`, deux(jeton(k))], [`obtenir un nombre strictement supérieur à $${k}$`, deux(jeton(k + 1))], [`obtenir $${k - 2}$ ou moins`, aucun(jeton(k - 1))], [`obtenir exactement $${k - 1}$`, aucun(jeton(1))]]]
      ]);
    },
    () => {
      const n = rnd(3, 5), [p, f] = melange(['pile', 'face']), piece = `On lance $${n}$ fois de suite une pièce.`, toujours = `Si la pièce tombe toujours sur ${p}`, un = `Avec ${p} au premier lancer et ${f} à tous les autres`;
      return pick([
        [piece, `obtenir au moins une fois ${p}`, `obtenir ${f} à chaque lancer`, `E se produit dès qu'un lancer tombe sur ${p}. Il ne reste qu'un cas où E ne se produit pas : tous les lancers tombent sur ${f}.`,
          [[`obtenir au moins une fois ${f}`, deux(un)], [`obtenir ${p} à chaque lancer`, deux(toujours)], [`obtenir une seule fois ${p}`, deux(un)]]],
        [piece, `obtenir ${p} à chaque lancer`, `obtenir au moins une fois ${f}`, `Un seul ${f} suffit pour que E ne se produise pas, mais il peut y en avoir plusieurs : c'est « au moins un ».`,
          [[`obtenir ${f} à chaque lancer`, aucun(un)], [`obtenir une seule fois ${f}`, aucun(`Avec deux fois ${f}`)], [`obtenir au moins une fois ${p}`, deux(toujours)]]]
      ]);
    },
    () => {
      const K = ['bleu', 'rouge', 'vert'], [x, y, z] = melange(K), sac = 'Un sac contient des jetons bleus, rouges et verts. On tire un jeton au hasard.', ou = (...c) => `tirer un jeton ${K.filter((k) => c.includes(k)).join(' ou ')}`, un = (c) => `Avec un jeton ${c}`;
      return pick([
        [sac, ou(x), ou(y, z), `E ne se produit pas quand le jeton n'est pas ${x}. Il est alors de l'une des deux autres couleurs.`, [[ou(y), aucun(un(z))], [ou(z), aucun(un(y))], [ou(x, y), deux(un(x))]]],
        [sac, ou(y, z), ou(x), 'E se produit avec deux des trois couleurs. Il ne se produit pas avec la troisième.', [[`ne pas tirer un jeton ${x}`, MEME], [ou(x, y), deux(un(y))], [ou(z), deux(un(z))]]]
      ]);
    },
    () => {
      const [a, b] = melange(['pair', 'impair']), des = 'On lance deux dés.', cas = 'Avec un $2$ et un $3$', A = a === 'pair' ? 'Avec un $2$ et un $4$' : 'Avec un $1$ et un $3$', B = a === 'pair' ? 'Avec un $1$ et un $3$' : 'Avec un $2$ et un $4$';
      return pick([
        [des, `obtenir deux nombres ${a}s`, `obtenir au moins un nombre ${b}`, `Un seul nombre ${b} suffit pour que E ne se produise pas, mais il peut y en avoir deux : c'est « au moins un ».`,
          [[`obtenir deux nombres ${b}s`, aucun(cas)], [`obtenir un seul nombre ${b}`, aucun(B)], [`obtenir au moins un nombre ${a}`, deux(A)]]],
        [des, `obtenir au moins un nombre ${a}`, `obtenir deux nombres ${b}s`, `E se produit dès qu'un des deux nombres est ${a}. Il ne reste qu'un cas où E ne se produit pas : les deux nombres sont ${b}s.`,
          [[`obtenir au moins un nombre ${b}`, deux(cas)], [`obtenir deux nombres ${a}s`, deux(A)], [`obtenir un seul nombre ${a}`, deux(cas)]]]
      ]);
    },
    () => {
      const k = rnd(4, 8), { nom } = prenom(), quiz = `${nom} répond au hasard aux $10$ questions d'un quiz.`, avec = (n) => `Avec exactement $${n}$ bonnes réponses`, br = (n) => `$${n}$ bonnes réponses`;
      return pick([
        [quiz, `avoir au moins ${br(k)}`, `avoir au plus ${br(k - 1)}`, `E se produit avec ${br(k)}, $${k + 1}$, et ainsi de suite. Il ne se produit pas avec ${br(k - 1)} ou moins.`,
          [[`avoir au plus ${br(k)}`, deux(avec(k))], [`avoir strictement moins de ${br(k - 1)}`, aucun(avec(k - 1))], [`avoir exactement ${br(k - 1)}`, aucun('Sans aucune bonne réponse')]]],
        [quiz, `avoir au plus ${br(k)}`, `avoir au moins ${br(k + 1)}`, `E se produit avec ${br(k)}, $${k - 1}$, et ainsi de suite en descendant. Il ne se produit pas avec ${br(k + 1)} ou plus.`,
          [[`avoir au moins ${br(k)}`, deux(avec(k))], [`avoir strictement plus de ${br(k + 1)}`, aucun(avec(k + 1))], [`avoir exactement ${br(k - 1)}`, deux(avec(k - 1))]]]
      ]);
    }
  ];

  /** Effectifs à deux entrées : [en-tête, façon de le dire après le nom] pour chaque ligne et chaque colonne */
  const TABLEAUX = [
    { intro: 'Ce tableau indique comment des élèves de 4e et de 3e viennent au collège.', un: 'élève', des: 'd\'élèves', l: [['4e', 'de 4e'], ['3e', 'de 3e']], c: [['à pied', 'qui vient à pied'], ['en bus', 'qui vient en bus'], ['à vélo', 'qui vient à vélo']] },
    { intro: 'Ce tableau donne les effectifs d\'un club de sport.', un: 'adhérent', des: 'd\'adhérents', l: [['moins de 15 ans', 'de moins de 15 ans'], ['15 ans et plus', 'de 15 ans ou plus']], c: [['judo', 'qui fait du judo'], ['danse', 'qui fait de la danse'], ['natation', 'qui fait de la natation']] },
    { intro: 'Ce tableau donne le nombre de livres rendus un samedi dans une médiathèque.', un: 'livre', des: 'de livres', l: [['jeunesse', 'du rayon jeunesse'], ['adulte', 'du rayon adulte']], c: [['français', 'en français'], ['anglais', 'en anglais'], ['espagnol', 'en espagnol']] },
    { intro: 'Ce tableau donne le nombre de vélos à louer dans trois stations.', un: 'vélo', des: 'de vélos', l: [['électriques', 'électrique'], ['sans moteur', 'sans moteur']], c: [['gare', 'garé à la gare'], ['port', 'garé au port'], ['parc', 'garé au parc']] }
  ];
  /** Des issues de même chance, ou non */
  const EGALES = [
    () => { const n = pick([4, 8, 10, 12, 20]); return [`On lance un dé équilibré à $${n}$ faces. Les issues : les nombres de $1$ à $${n}$.`, `Le dé est équilibré : ses $${n}$ faces ont la même chance de sortir.`]; },
    () => ['On tire une carte dans un jeu de $32$ cartes bien mélangé. Les issues : les $32$ cartes.', 'Les cartes sont mélangées et on tire sans regarder : aucune n\'est favorisée.'],
    () => { const n = rnd(3, 6); return [`On tire une boule dans un sac de $${n}$ boules rouges et $${n}$ boules vertes. Les issues : rouge, verte.`, `Il y a autant de boules de chaque couleur : rouge et verte ont chacune $${n}$ chances sur $${2 * n}$.`]; },
    () => { const m = pick(['LAPIN', 'TIGRE', 'POIRE', 'SALON', 'CHIEN', 'NUAGE']); return [`On tire au hasard une lettre du mot ${m}. Les issues : ${[...m].join(', ')}.`, 'Chaque lettre figure une seule fois dans le mot : elles ont toutes la même chance.']; },
    () => ['On lance un dé équilibré à $6$ faces. Les issues : un nombre pair, un nombre impair.', 'Trois faces portent un nombre pair, trois un nombre impair : les chances sont égales.'],
    () => { const n = rnd(3, 9); return [`On fait tourner une roue partagée en $${n}$ secteurs de même taille. Les issues : les $${n}$ secteurs.`, `Les $${n}$ secteurs ont la même taille : la roue n'en favorise aucun.`]; },
    () => ['On lance deux fois une pièce équilibrée. Les issues : pile puis pile, pile puis face, face puis pile, face puis face.', 'Ce sont les quatre cases d\'un tableau à double entrée : elles ont la même chance.'],
    () => { const n = rnd(23, 29); return [`On tire au sort un élève dans une classe de $${n}$ élèves. Les issues : les $${n}$ élèves.`, 'Le tirage au sort donne la même chance à chaque élève.']; }
  ];
  const INEGALES = [
    () => { const a = rnd(2, 4), b = rnd(5, 8); return [`On tire une boule dans un sac de $${a}$ boules rouges et $${b}$ boules vertes. Les issues : rouge, verte.`, `Il y a plus de boules vertes que de rouges : verte a $${b}$ chances sur $${a + b}$ de sortir, rouge en a seulement $${a}$.`]; },
    () => ['On lance deux dés équilibrés et on ajoute les nombres obtenus. Les issues : les sommes de $2$ à $12$.', 'La somme $7$ s\'obtient de six façons, la somme $2$ d\'une seule : un double $1$.'],
    () => ['On lance deux pièces équilibrées. Les issues : deux fois pile, deux fois face, une fois chacun.', 'Une fois chacun s\'obtient de deux façons : pile puis face, ou face puis pile. Les deux autres issues, d\'une seule façon.'],
    () => { const k = rnd(1, 6); return [`On lance un dé équilibré à $6$ faces. Les issues : obtenir $${k}$, ne pas obtenir $${k}$.`, `Une seule face donne $${k}$, cinq ne le donnent pas. Deux issues, cela ne veut pas dire une chance sur deux.`]; },
    () => ['On lance un gobelet en carton. Les issues : il tombe debout, à l\'envers ou sur le côté.', 'La forme du gobelet ne donne aucune raison de penser que ces trois positions ont la même chance. Il faut des essais pour estimer leurs probabilités.'],
    () => ['Deux équipes jouent un match. Les issues : victoire de l\'une, victoire de l\'autre, match nul.', 'Les deux équipes n\'ont pas forcément le même niveau : rien ne dit que ces trois issues ont la même chance.'],
    () => { const [m, x, n, y] = pick([['BANANE', 'A', 2, 'B'], ['ANANAS', 'A', 3, 'S'], ['TOMATE', 'T', 2, 'M'], ['CERISE', 'E', 2, 'C'], ['OURSON', 'O', 2, 'R']]); return [`On tire au hasard une lettre du mot ${m}. Les issues : ${[...new Set(m)].join(', ')}.`, `La lettre ${x} figure $${n}$ fois dans le mot, la lettre ${y} une seule fois : ${x} a plus de chances de sortir.`]; },
    () => { const n = rnd(3, 5); return [`On répond au hasard à une question à $${n}$ choix, dont un seul est juste. Les issues : réponse juste, réponse fausse.`, `Un seul choix est juste, $${n - 1}$ sont faux : on a plus de chances de se tromper.`]; }
  ];
  /** Ce que l'on peut dire du hasard : énoncé, bonne réponse, explication, premier indice, second indice, choix faux */
  const PREVISIONS = [
    // les tirages passés ne changent pas le suivant
    () => {
      const { nom, il } = prenom(), n = rnd(12, 20), k = rnd(1, 6), s = rnd(5, 8);
      const [fait, sujet, sur, objet, elle, essai, autre] = pick([
        [`${nom} lance un dé équilibré. En $${n}$ lancers, ${il} n'a pas obtenu un seul $${k}$.`, `Le $${k}$`, 6, 'Le dé', 'il', 'lancer', 'une autre face peut encore sortir'],
        [`Une roue équilibrée a $${s}$ secteurs de même taille, dont un seul gagnant. ${nom} l'a fait tourner $${n}$ fois sans gagner.`, 'Le secteur gagnant', s, 'La roue', 'elle', 'tour', 'un secteur perdant peut encore sortir'],
        [`${nom} lance une pièce équilibrée. Elle tombe $${rnd(5, 8)}$ fois de suite sur pile.`, 'Face', 2, 'La pièce', 'elle', 'lancer', 'pile peut encore sortir']
      ]);
      return [`${fait}\n\n**Que peut-on dire du ${essai} suivant ?**`, `${sujet} a $1$ chance sur $${sur}$ de sortir, comme à chaque ${essai}.`, `${objet} n'a pas de mémoire. À chaque ${essai}, les chances sont les mêmes, quoi qu'il soit arrivé avant.`,
        `${objet} peut-${elle} « savoir » ce qui est sorti avant ?`, `${objet} est équilibré${elle === 'il' ? '' : 'e'} et n'a pas changé : compare le ${essai} suivant avec le tout premier.`, [
          [`${sujet} a plus de chances de sortir que d'habitude, pour rattraper son retard.`, `${objet} n'a pas de mémoire : rien ne vient « rattraper » ce qui est arrivé avant.`],
          [`${sujet} a moins de chances de sortir que d'habitude : la série va continuer.`, `${objet} n'a pas changé : ce qui est arrivé avant ne modifie pas ses chances.`],
          [`${sujet} va sortir, c'est certain.`, `Rien n'est certain : au ${essai} suivant, ${autre}.`]]];
    },
    // une probabilité annonce une tendance, pas un résultat exact
    () => {
      const N = 60 * rnd(5, 20), k = rnd(1, 6), [n, fait, quoi] = pick([[6, `On lance $${nb(N)}$ fois un dé équilibré.`, `le $${k}$`], [5, `Une roue équilibrée a $5$ secteurs de même taille, dont un rouge. On la fait tourner $${nb(N)}$ fois.`, 'le secteur rouge'], [4, `Une roue équilibrée a $4$ secteurs de même taille, dont un bleu. On la fait tourner $${nb(N)}$ fois.`, 'le secteur bleu']]);
      return [`${fait}\n\n**Combien de fois ${quoi} va-t-il sortir ?**`, `Environ $${nb(N / n)}$ fois, un peu plus ou un peu moins.`, `La probabilité de sortir est $\\dfrac{1}{${n}}$ à chaque essai. Sur un grand nombre d'essais, la fréquence est proche de cette probabilité : $${nb(N)} \\div ${n} = ${nb(N / n)}$. Mais le hasard donne rarement ce nombre exact.`,
        'Pour un seul essai, on ne peut rien prévoir. Et pour un très grand nombre d\'essais ?', `Calcule la probabilité de sortir en un essai, puis demande-toi ce qu'elle annonce pour $${nb(N)}$ essais.`, [
          [`Exactement $${nb(N / n)}$ fois.`, 'Une probabilité annonce une tendance, pas un résultat exact. Si deux personnes font la même série d\'essais, elles obtiennent rarement le même nombre.'],
          [`Environ $${nb(N / 2)}$ fois, un peu plus ou un peu moins.`, `Sortir ou ne pas sortir, cela fait deux issues, mais elles n'ont pas la même chance : combien de ${n === 6 ? 'faces' : 'secteurs'} correspondent à chacune ?`],
          ['On ne peut rien prévoir : c\'est le hasard.', 'C\'est vrai pour un seul essai. Mais, sur un grand nombre d\'essais, la fréquence d\'un résultat se rapproche de sa probabilité.']]];
    },
    // petite série, grande série
    () => {
      const [A, B] = prenoms(2), a = pick([10, 20]), b = pick([1000, 2000]), loin = rnd(0, 1), L = melange([[A, a], [B, b]]), dit = ([p, n]) => `Celle ${p.de}, sur $${nb(n)}$ lancers.`;
      return [`Une pièce est équilibrée. ${L[0][0].nom} la lance $${nb(L[0][1])}$ fois, puis ${L[1][0].nom} la lance $${nb(L[1][1])}$ fois. On calcule la fréquence de pile de chaque série.\n\n**${loin ? 'Laquelle de ces fréquences a le plus de chances de dépasser $0{,}6$ ?' : 'Laquelle de ces fréquences sera sans doute la plus proche de $0{,}5$ ?'}**`, dit(loin ? [A, a] : [B, b]),
        `Sur $${a}$ lancers, la fréquence peut être très différente de $0{,}5$ : il suffit de $${0.7 * a}$ fois pile pour qu'elle vaille $0{,}7$. Sur $${nb(b)}$ lancers, elle est presque toujours proche de $0{,}5$.`,
        'Comment évolue la fréquence quand on augmente le nombre de lancers ?', `Combien de fois pile faut-il pour obtenir une fréquence de $0{,}7$ sur $${a}$ lancers ? Et sur $${nb(b)}$ lancers ? Est-ce facile à obtenir par hasard ?`, [
          [dit(loin ? [B, b] : [A, a]), 'Plus on fait de lancers, plus la fréquence a tendance à se rapprocher de la probabilité. Relis la question avec cette idée.'],
          ['Les deux de la même façon, puisque la pièce est la même.', 'La pièce est la même, mais pas le nombre de lancers. Que peut-il arriver en très peu de lancers ?']]];
    },
    // une fréquence estime une probabilité inconnue
    () => {
      const { nom } = prenom(), N = pick([200, 500, 1000]), [objet, pos, cas, f, faux, non] = pick([
        () => ['une capsule de bouteille', 'côté creux', 'cette capsule tombe côté creux', pick([rnd(33, 42), rnd(58, 67)]), 'égale à $0{,}5$, car il y a deux côtés', 'Les deux côtés d\'une capsule n\'ont pas la même forme : rien ne dit qu\'ils ont la même chance.'],
        () => ['un gobelet en carton', 'debout', 'ce gobelet tombe debout', rnd(6, 18), 'égale à $\\dfrac{1}{3}$, car il y a trois positions', 'Debout, à l\'envers, sur le côté : rien ne dit que ces trois positions ont la même chance.'],
        () => ['un coquillage', 'avec l\'ouverture vers le haut', 'ce coquillage tombe avec l\'ouverture vers le haut', pick([rnd(24, 42), rnd(58, 76)]), 'égale à $0{,}5$, car il y a deux façons de tomber', 'Un coquillage n\'a pas une forme régulière : rien ne dit que ses deux façons de tomber ont la même chance.']])();
      return [`${nom} lance ${objet} $${nb(N)}$ fois. ${objet.startsWith('une') ? 'Elle' : 'Il'} tombe $${nb(f * N / 100)}$ fois ${pos}.\n\n**Que peut-on dire de la probabilité que ${cas} ?**`, `Elle est sans doute proche de $${nb(f / 100)}$.`,
        `La fréquence observée est $\\dfrac{${nb(f * N / 100)}}{${nb(N)}} = ${nb(f / 100)}$. Sur un grand nombre de lancers, elle est proche de la probabilité : c'est une **estimation**. Une autre série donnerait une valeur un peu différente.`,
        'Aucun calcul ne donne cette probabilité à l\'avance. Que nous apprennent les lancers déjà faits ?', `Calcule la fréquence observée, $${nb(f * N / 100)}$ sur $${nb(N)}$. Une autre série de $${nb(N)}$ lancers donnerait-elle le même nombre ?`, [
          [`Elle est exactement égale à $${nb(f / 100)}$.`, `Si l'on recommençait $${nb(N)}$ lancers, on obtiendrait sans doute un nombre un peu différent. Une fréquence observée n'est donc pas la valeur exacte de la probabilité.`],
          [`Elle est ${faux}.`, `${non} Que montrent les lancers ?`],
          ['On ne peut rien en dire : c\'est le hasard.', `Le hasard décide de chaque lancer. Mais une série de $${nb(N)}$ lancers donne un renseignement : lequel ?`]]];
    }
  ];
  /** Premier tirage connu et gardé, puis un second : contenu et premier tirage, second tirage, question, ce qui reste */
  const SANS = [
    { n: ['chocolats au lait', 'chocolats noirs'], tout: 'chocolats', le: 'le chocolat mangé était au lait', debut: (a, b, A) => `Une boîte contient $${a}$ chocolats au lait et $${b}$ chocolats noirs. ${A.nom} en prend un au hasard : c'est un chocolat au lait, et ${A.il} le mange.`, puis: (B) => `${B.nom} en prend un à son tour, au hasard.`, que: (B, i) => `${B.que} prenne un chocolat ${['au lait', 'noir'][i]}` },
    { rare: 1, n: ['tickets gagnants', 'tickets perdants'], tout: 'tickets', le: 'le ticket gardé était gagnant', debut: (a, b, A) => `À la tombola, il reste dans l'urne $${a}$ tickets gagnants et $${b}$ tickets perdants. ${A.nom} tire un ticket au hasard : il est gagnant, et ${A.il} le garde.`, puis: (B) => `${B.nom} tire un ticket juste après.`, que: (B, i) => `que le ticket ${B.de} soit ${['gagnant', 'perdant'][i]}` },
    { n: ['chaussettes grises', 'chaussettes noires'], tout: 'chaussettes', le: 'la chaussette gardée était grise', debut: (a, b, A) => `Un tiroir contient $${a}$ chaussettes grises et $${b}$ chaussettes noires. ${A.nom} en sort une sans regarder : elle est grise. ${A.il === 'il' ? 'Il' : 'Elle'} la garde à la main et en sort une seconde, toujours sans regarder.`, puis: () => '', que: (B, i) => `que la seconde chaussette soit ${['grise', 'noire'][i]}` },
    { n: ['cartes rouges', 'cartes noires'], tout: 'cartes', le: 'la carte retournée était rouge', debut: (a, b) => `Un paquet mélangé contient $${a}$ cartes rouges et $${b}$ cartes noires. On retourne la première carte : elle est rouge, et on la laisse sur la table.`, puis: () => 'On retourne ensuite la deuxième carte du paquet.', que: (B, i) => `qu'elle soit ${['rouge', 'noire'][i]}` }
  ];

  // --------------------------------------------------------------- deux dés
  const DES = [1, 2, 3, 4, 5, 6], COUPLES = DES.flatMap((b) => DES.map((r) => [b, r]));
  /** Tableau de deux dés, une ligne par face du dé bleu (B), une colonne par face du dé rouge (R) ; ok(b, r) : case coloriée */
  const deuxDes = (ok, u = 34, B = DES, R = DES) => fig(`Tableau de deux dés : une ligne pour chaque face du dé bleu, une colonne pour chaque face du dé rouge. Cases coloriées (bleu ; rouge) : ${B.flatMap((b) => R.filter((r) => ok(b, r)).map((r) => `(${b} ; ${r})`)).join(', ')}.`,
    B.flatMap((b, i) => R.map((r, j) => rect(j * u, i * u, u, u, { fond: ok(b, r) ? C.violet : undefined, f: 0.5, w: 1.3 }))).join('')
    + DES.map((n, i) => T(-14, (i + 0.5) * u + 6, B[i], { t: 15, g: 700, c: C.bleu }) + T((i + 0.5) * u, -10, R[i], { t: 15, g: 700, c: C.rouge })).join('') + T(-32, 3 * u + 5, 'dé bleu', { a: 'end', t: 13, c: C.bleu }) + T(3 * u, -34, 'dé rouge', { t: 13, c: C.rouge }));
  /** Événements que l'on confond : phrase, condition, ce que l'on voit dans le tableau */
  const EVENEMENTS = [
    () => { const k = rnd(2, 5); return [
      [`Au moins un des deux dés donne $${k}$.`, (b, r) => b === k || r === k, `On retrouve toute la ligne du $${k}$ et toute la colonne du $${k}$, y compris la case où elles se croisent.`],
      [`Un seul des deux dés donne $${k}$.`, (b, r) => (b === k) !== (r === k), `On retrouve la ligne et la colonne du $${k}$, sans la case où elles se croisent : elle correspond à un double $${k}$.`],
      [`Le plus grand des deux nombres est $${k}$.`, (b, r) => Math.max(b, r) === k, `Dans chaque case coloriée, l'un des nombres est $${k}$ et l'autre ne le dépasse pas.`],
      [`Le plus petit des deux nombres est $${k}$.`, (b, r) => Math.min(b, r) === k, `Dans chaque case coloriée, l'un des nombres est $${k}$ et l'autre est au moins aussi grand.`]]; },
    () => [
      ['Le dé bleu donne un nombre plus grand que le dé rouge.', (b, r) => b > r, 'Les cases sont toutes du même côté de la diagonale des doubles. La diagonale n\'est pas coloriée : avec un double, les deux nombres sont égaux.'],
      ['Le dé bleu donne un nombre au moins égal à celui du dé rouge.', (b, r) => b >= r, 'Les cases sont toutes du même côté de la diagonale des doubles, et cette diagonale est coloriée aussi : l\'égalité est permise.'],
      ['Les deux dés donnent des nombres qui se suivent.', (b, r) => Math.abs(b - r) === 1, 'Les cases longent la diagonale des doubles, des deux côtés : l\'un des nombres est égal à l\'autre plus $1$.'],
      ['Le dé bleu donne $1$ de plus que le dé rouge.', (b, r) => b === r + 1, 'Les cases longent la diagonale des doubles d\'un seul côté : celui où le dé bleu est le plus grand.'],
      ['Les deux dés donnent des nombres différents.', (b, r) => b !== r, 'Seule la diagonale des doubles n\'est pas coloriée.']],
    () => { const s = rnd(4, 10); return [
      [`La somme des deux nombres est égale à $${s}$.`, (b, r) => b + r === s, `Les cases sont en diagonale : quand un dé donne $1$ de plus, l'autre doit donner $1$ de moins pour que la somme reste $${s}$.`],
      [`La somme des deux nombres est au plus égale à $${s}$.`, (b, r) => b + r <= s, `Les cases où la somme vaut $${s}$ sont coloriées, avec toutes celles où elle est plus petite.`],
      [`La somme des deux nombres est au moins égale à $${s}$.`, (b, r) => b + r >= s, `Les cases où la somme vaut $${s}$ sont coloriées, avec toutes celles où elle est plus grande.`],
      [`La somme des deux nombres est strictement supérieure à $${s}$.`, (b, r) => b + r > s, `Les cases où la somme vaut $${s}$ ne sont pas coloriées : la première diagonale coloriée est celle de la somme $${s + 1}$.`]]; },
    () => { const k = rnd(3, 4); return [
      [`Aucun des deux dés ne dépasse $${k}$.`, (b, r) => b <= k && r <= k, `Les cases forment un carré : les lignes de $1$ à $${k}$ et les colonnes de $1$ à $${k}$.`],
      [`Chacun des deux dés donne au moins $${k}$.`, (b, r) => b >= k && r >= k, `Les cases forment un carré : les lignes de $${k}$ à $6$ et les colonnes de $${k}$ à $6$.`],
      [`Au moins un des deux dés dépasse $${k}$.`, (b, r) => b > k || r > k, `Les seules cases blanches sont celles où les deux nombres sont au plus égaux à $${k}$.`],
      [`Le dé bleu ne dépasse pas $${k}$.`, (b) => b <= k, `Les lignes de $1$ à $${k}$ sont coloriées en entier : le dé rouge peut donner n'importe quel nombre.`]]; },
    () => { const [m, z] = pick([['pair', 0], ['impair', 1]]), p = (x) => x % 2 === z; return [
      [`Chacun des deux dés donne un nombre ${m}.`, (b, r) => p(b) && p(r), `Chaque case coloriée est dans une ligne et dans une colonne de nombres ${m}s.`],
      [`Au moins un des deux dés donne un nombre ${m}.`, (b, r) => p(b) || p(r), `Les lignes et les colonnes des nombres ${m}s sont coloriées en entier.`],
      [`Un seul des deux dés donne un nombre ${m}.`, (b, r) => p(b) !== p(r), `Les cases coloriées forment un damier : un nombre est ${m}, et l'autre ne l'est pas.`],
      [`Le dé bleu donne un nombre ${m}.`, (b) => p(b), `Seules des lignes entières sont coloriées : le dé rouge peut donner n'importe quel nombre.`]]; }
  ];
  /** Jeux simulés avec deux dés a et b : règle, condition juste, ce qu'elle traduit, conditions fausses ; chaque condition est [texte, fonction] */
  const JEUX = [
    () => { const k = rnd(3, 5); return [`au moins un des deux dés donne $${k}$`, [`a = ${k} ou b = ${k}`, (a, b) => a === k || b === k], `Un seul $${k}$ suffit pour gagner : les deux conditions sont reliées par « ou ». La partie est gagnée aussi quand les deux dés donnent $${k}$.`,
      [[`a = ${k} et b = ${k}`, (a, b) => a === k && b === k], [`a + b = ${k}`, (a, b) => a + b === k], [`a + b > ${k}`, (a, b) => a + b > k]]]; },
    () => { const k = rnd(2, 4); return [`les deux dés donnent chacun un nombre strictement supérieur à $${k}$`, [`a > ${k} et b > ${k}`, (a, b) => a > k && b > k], `Il faut dépasser $${k}$ avec **chacun** des deux dés : les deux conditions sont reliées par « et ».`,
      [[`a > ${k} ou b > ${k}`, (a, b) => a > k || b > k], [`a + b > ${k}`, (a, b) => a + b > k], [`a + b > ${2 * k}`, (a, b) => a + b > 2 * k]]]; },
    () => { const s = rnd(8, 11); return [`la somme des deux dés est au moins égale à $${s}$`, [`a + b > ${s - 1}`, (a, b) => a + b > s - 1], `La somme $${s}$ est gagnante. Les sommes sont des nombres entiers : « au moins $${s}$ » veut dire « strictement plus que $${s - 1}$ ».`,
      [[`a + b > ${s}`, (a, b) => a + b > s], [`a + b = ${s}`, (a, b) => a + b === s], [`a + b < ${s}`, (a, b) => a + b < s]]]; },
    () => ['les deux dés donnent le même nombre', ['a = b', (a, b) => a === b], 'Un double, c\'est la même valeur dans les deux variables, quelle que soit cette valeur.',
      [['a = 1 et b = 1', (a, b) => a === 1 && b === 1], ['a + b = 12', (a, b) => a + b === 12], ['a > b', (a, b) => a > b]]],
    () => ['aucun des deux dés ne donne $6$', ['a < 6 et b < 6', (a, b) => a < 6 && b < 6], 'Il faut éviter le $6$ avec **chacun** des deux dés : les deux conditions sont reliées par « et ».',
      [['a < 6 ou b < 6', (a, b) => a < 6 || b < 6], ['a + b < 6', (a, b) => a + b < 6], ['a + b < 12', (a, b) => a + b < 12]]],
    () => { const k = rnd(2, 3); return [`l'un des deux dés, au moins, donne $${k}$ ou moins`, [`a < ${k + 1} ou b < ${k + 1}`, (a, b) => a <= k || b <= k], `Un seul petit nombre suffit : les deux conditions sont reliées par « ou ». Et « $${k}$ ou moins » veut dire « strictement moins que $${k + 1}$ ».`,
      [[`a < ${k + 1} et b < ${k + 1}`, (a, b) => a <= k && b <= k], [`a < ${k} ou b < ${k}`, (a, b) => a < k || b < k], [`a + b < ${k + 1}`, (a, b) => a + b < k + 1]]]; }
  ];

  // --------------------------------------------------------------- simulations
  /** Nuage de points sur une droite graduée : un point par série simulée, et les dés observés [valeur, couleur, nom] dans un corrigé */
  const nuage = (V, bords, quoi, vus = []) => {
    const a = Math.floor((bords[0] - 3) / 10) * 10, z = Math.ceil((bords[1] + 3) / 10) * 10, u = (vus.length ? 200 : 290) / (z - a), X = (n) => (n - a) * u, haut = [];
    return fig(`Droite graduée de ${a} à ${z} : ${quoi}. Vingt points bleus, un par série simulée : ${V.join(', ')}.${vus.map(([v, , k]) => ` Dé ${k} : ${v}.`).join('')}`,
      L(-6, 0, X(z) + 6, 0, { w: 2 }) + Array.from({ length: (z - a) / 5 + 1 }, (_, i) => a + 5 * i).map((n) => L(X(n), -5, X(n), n % 10 ? 3 : 6, { w: n % 10 ? 1.1 : 1.8 }) + (n % (z - a > 90 ? 20 : 10) ? '' : T(X(n), 23, n, { t: 13 }))).join('')
      + V.map((v) => { let k = 0; while (haut[k] !== undefined && X(v) - haut[k] < 8.4) k++; haut[k] = X(v); return point([X(v), -12 - 8.6 * k], C.bleu); }).join('')
      + vus.slice().sort((p, q) => q[0] - p[0]).map(([v, c, k], i) => cercle(X(v), 0, 5, { fond: c, f: 1, c }) + L(X(v), 30, X(v), 42 + 18 * i, { c }) + T(X(v) + 6, 44 + 18 * i, `${k} : ${v}`, { t: 13, c, a: 'start' })).join('')
      + (vus.length ? '' : T(X((a + z) / 2), 43, quoi, { t: 13 })));
  };
  const OBSERVES = [['rouge', C.rouge], ['vert', C.vert], ['violet', C.violet], ['orange', C.orange]];
  /** Nombres de tirages où l'on relève la fréquence */
  const RELEVES = [...Array(10).keys()].map((i) => 10 * (i + 1)).concat([...Array(36).keys()].map((i) => 125 + 25 * i));

  /** Trois sortes d'objets : contenu avec l'effectif connu, tirage, probabilités données, questions */
  const MELANGES = [
    { debut: (n) => `Une urne contient des boules rouges, des boules vertes et $${n}$ boules bleues. On tire une boule au hasard.`, p: ['de tirer une rouge', 'de tirer une verte', 'de tirer une bleue'], q: ['Combien de boules y a-t-il en tout dans l\'urne ?', 'Combien de boules rouges y a-t-il dans l\'urne ?'], tout: 'boules', n: ['boules rouges', 'boules vertes', 'boules bleues'] },
    { debut: (n) => `Un sachet contient des bonbons à la fraise, des bonbons au citron et $${n}$ bonbons à la menthe. On prend un bonbon au hasard.`, p: ['qu\'il soit à la fraise', 'qu\'il soit au citron', 'qu\'il soit à la menthe'], q: ['Combien de bonbons y a-t-il en tout dans le sachet ?', 'Combien de bonbons à la fraise y a-t-il dans le sachet ?'], tout: 'bonbons', n: ['bonbons à la fraise', 'bonbons au citron', 'bonbons à la menthe'] },
    { debut: (n) => `Un jeu est composé de cartes « question », de cartes « défi » et de $${n}$ cartes « bonus ». On tire une carte au hasard.`, p: ['de tirer une carte « question »', 'de tirer une carte « défi »', 'de tirer une carte « bonus »'], q: ['Combien de cartes y a-t-il en tout dans ce jeu ?', 'Combien de cartes « question » y a-t-il dans ce jeu ?'], tout: 'cartes', n: ['cartes « question »', 'cartes « défi »', 'cartes « bonus »'] }
  ];

  // --------------------------------------------------------------- problèmes
  /** Stand : règle du jeu, comptage des cases gagnantes, leur nombre, ce nombre quand on oublie un ordre, et deux nombres gagnants à échanger */
  const STANDS = [
    ['la somme des deux dés est au moins égale à $10$', '$3$ pour la somme $10$, $2$ pour la somme $11$ et $1$ pour la somme $12$', 6, 4, [5, 6]],
    ['la somme des deux dés est au moins égale à $9$', '$4$ pour la somme $9$, $3$ pour $10$, $2$ pour $11$ et $1$ pour $12$', 10, 6, [5, 6]],
    ['la somme des deux dés est égale à $7$', '$1$ et $6$, $2$ et $5$, $3$ et $4$, chacun dans les deux ordres', 6, 3, [3, 4]],
    ['la somme des deux dés est au moins égale à $11$', '$2$ pour la somme $11$ et $1$ pour la somme $12$', 3, 2, [5, 6]],
    ['les deux dés donnent chacun un nombre pair', '$3$ nombres pairs pour chaque dé, donc $3 \\times 3$ cases', 9, 6, [2, 4]],
    ['les deux dés donnent chacun un nombre strictement supérieur à $4$', '$5$ ou $6$ pour chaque dé, donc $2 \\times 2$ cases', 4, 3, [5, 6]]
  ];
  /** « Au moins un » en deux étapes : situation, probabilité cherchée, contraire, comptage de tous les cas, des cas du contraire */
  const AU_MOINS = [
    () => { const r = rnd(2, 4), b = rnd(3, 5), t = r + b, n = b * (b - 1), d = t * (t - 1); return [`Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire deux boules l'une après l'autre, sans remettre la première.`, 'd\'obtenir au moins une boule rouge', 'obtenir deux boules bleues', `$${t}$ choix pour la première boule, puis $${t - 1}$ pour la seconde, soit $${t} \\times ${t - 1} = ${d}$ tirages équiprobables`, `Parmi ces $${d}$ tirages, $${b} \\times ${b - 1} = ${n}$ donnent deux boules bleues.`, n, d]; },
    () => { const [quoi, k] = pick([['multiple de $3$', 4], ['nombre premier', 3], ['nombre strictement supérieur à $4$', 4], ['diviseur de $6$', 2]]); return ['On lance deux dés équilibrés.', `d'obtenir au moins un ${quoi}`, `n'obtenir aucun ${quoi}`, 'le tableau à double entrée a $6 \\times 6 = 36$ cases équiprobables', `Parmi ces $36$ résultats, $${k} \\times ${k} = ${k * k}$ ne contiennent aucun ${quoi}.`, k * k, 36]; },
    () => { const s = rnd(4, 7), g = rnd(1, 2), p = s - g; return [`Une roue a $${s}$ secteurs de même taille, dont $${g}$ ${pl(g, 'gagnant')}. On la fait tourner deux fois.`, 'de gagner au moins une fois', 'perdre les deux fois', `$${s}$ secteurs au premier tour, $${s}$ au second, soit $${s} \\times ${s} = ${s * s}$ résultats équiprobables`, `Parmi ces $${s * s}$ résultats, $${p} \\times ${p} = ${p * p}$ sont perdants les deux fois.`, p * p, s * s]; },
    () => { const c = rnd(1, 9); return ['Un coffre s\'ouvre avec un code de deux chiffres, choisis au hasard entre $0$ et $9$.', `que le code contienne au moins un $${c}$`, `le code ne contient aucun $${c}$`, '$10$ choix pour chaque chiffre, soit $10 \\times 10 = 100$ codes équiprobables', `Parmi ces $100$ codes, $9 \\times 9 = 81$ ne contiennent aucun $${c}$.`, 81, 100]; }
  ];
  /** Essais répétés : énoncé, question, le contraire, les cases sans succès, un essai, nombre d'issues dont une seule est un succès */
  const REPETES = [
    () => ['On lance plusieurs fois une pièce équilibrée.', 'Combien de lancers faut-il, au minimum, pour que la probabilité d\'obtenir au moins une fois pile', 'n\'obtenir aucun pile', 'sans pile', 'un lancer', 2],
    (d) => [`Une roue a $${d}$ secteurs de même taille, dont un seul gagnant. On la fait tourner plusieurs fois.`, 'Combien de tours faut-il, au minimum, pour que la probabilité de gagner au moins une fois', 'ne jamais gagner', 'sans secteur gagnant', 'un tour', d],
    (d) => [`À un quiz, chaque question propose $${d}$ réponses, dont une seule est juste. ${prenom().nom} répond au hasard.`, 'Combien de questions faut-il, au minimum, pour que la probabilité d\'avoir au moins une réponse juste', 'n\'avoir aucune réponse juste', 'sans réponse juste', 'une question', d],
    () => ['On lance plusieurs fois un dé équilibré.', 'Combien de lancers faut-il, au minimum, pour que la probabilité d\'obtenir au moins un $6$', 'n\'obtenir aucun $6$', 'sans $6$', 'un lancer', 6]
  ];

  // --------------------------------------------------------------- erreurs fréquentes des autres exercices du chapitre
  const valeur = (t) => { const [a, b = 1] = String(t).replace(',', '.').split('/'); return a / b; };
  /** a est-il la bonne réponse, ou l'un de ses arrondis ? */
  const juste = (a, bon) => Math.abs(valeur(a) - valeur(bon)) < 0.5001 * 10 ** -(String(a).split(',')[1] || '000000000').length;
  const d4 = (x) => rep(+x.toFixed(4));
  /** La bonne fraction, écrite en pourcentage : exact, ou arrondi à l'unité ou au dixième */
  const pourcent = (n, d) => { const p = 100 * n / d; return new RegExp(`^ *(${[p, 10 * p].map((x) => Math.round(x)).concat(Math.floor(10 * p)).map((x, i) => String(i ? x / 10 : x).replace('.', '[.,]')).join('|')}) *%`); };
  const POURCENT = 'C\'est la bonne valeur, écrite en pourcentage. On attend ici une fraction irréductible : elle est toujours exacte, alors qu\'un pourcentage est parfois arrondi.';
  const SEUL = 'C\'est la probabilité pour **un seul** essai. Ici, il y en a deux : imagine un tableau à double entrée et compte ses cases.';
  const AJOUT = 'C\'est ce qu\'on obtient en additionnant les probabilités des deux essais. Or réussir les deux est plus rare que réussir un seul.';
  const AVEC = 'C\'est le résultat d\'un tirage **avec** remise. Ici, la première boule n\'est pas remise : elle ne peut pas sortir deux fois.';
  const SANS_REMISE = 'C\'est le résultat d\'un tirage **sans** remise. Relis l\'énoncé : ici, on remet ce que l\'on a tiré avant de recommencer.';
  const UN_ORDRE = 'Tu n\'as peut-être compté qu\'un seul ordre. « Rouge puis verte » et « verte puis rouge » sont deux cas différents, et les deux conviennent.';
  const MOITIE = 'Même couleur ou couleurs différentes : cela fait deux cas, mais ils n\'ont pas la même chance. Compte les cases du tableau.';
  const PAIRES = (a, b) => `Tu as peut-être compté une seule fois « $${a}$ et $${b}$ » et « $${b}$ et $${a}$ ». Chaque dé a sa place : ce sont deux cases différentes.`;
  const CASES = 'Tu as peut-être ajouté le nombre de lignes et le nombre de colonnes. Pour compter toutes les cases du tableau, il faut les multiplier.';
  /** Borne mal lue : « ou égal » oublié, « strictement » oublié */
  const borne = (t, c, n) => { const k = (t.match(/\d+/g) || []).pop(); return /ou égal/.test(t) ? [[rep(c - 1, n), `« Ou égal » veut dire que le nombre $${k}$ lui-même convient. Refais la liste de ce qui convient.`]] : /strictement/.test(t) ? [[rep(c + 1, n), `« Strictement » veut dire que le nombre $${k}$ lui-même ne convient pas. Refais la liste de ce qui convient.`]] : []; };
  const premiers = (c, n) => [[rep(c + 1, n), 'Tu as peut-être compté $1$. Il n\'est pas premier : il n\'a qu\'un seul diviseur. Vérifie aussi les autres nombres impairs.'], [rep(c - 1, n), 'Il manque peut-être un nombre premier. Il y en a un qui est pair : y as-tu pensé ?']];
  /** Faces d'un dé à six faces qui réalisent l'événement cité dans l'énoncé, et sa phrase */
  const faces = (s) => {
    const t = s.match(/d'obtenir (?:« \w+ » ET )?(.*?) \?/)[1], k = +(t.match(/\d/) || [])[0], non = /n'est pas|différent/.test(t);
    const f = /multiple/.test(t) ? (x) => x % k === 0 : /diviseur/.test(t) ? (x) => k % x === 0 : /pair/.test(t) ? (x) => (x % 2 === 0) !== /impair/.test(t) : /premier/.test(t) ? (x) => [2, 3, 5].includes(x)
      : /supérieur ou/.test(t) ? (x) => x >= k : /inférieur ou/.test(t) ? (x) => x <= k : /supérieur/.test(t) ? (x) => x > k : /inférieur/.test(t) ? (x) => x < k : (x) => x === k;
    return [t, DES.filter((x) => f(x) !== non).length];
  };
  /** Faces comptées par la condition « dé > 5 » d'un script, sur un dé à n faces */
  const comptees = (s, n, k) => { const signe = s.match(/dé<\/span>\s*<span>([<=>]|&[lg]t;)</)[1]; return /=/.test(signe) ? 1 : /<|l/.test(signe) ? k - 1 : n - k; };
  /** e succès sur t essais simulés, de probabilité c/n */
  const frequence = (t, e, c, n, mot) => [[[rep(c, n), ...[2, 3, 4].map((d) => rep(+(c / n).toFixed(d)))], `C'est la probabilité. La fréquence se calcule avec les résultats de la simulation : le nombre de succès, divisé par le nombre de ${mot}.`],
    [rep(e), `C'est le nombre de succès. Pour la fréquence, divise-le par le nombre total de ${mot}.`], [d4(1 - e / t), 'C\'est la fréquence de l\'événement contraire. Relis ce que l\'on demande de compter.']];
  /** Titre, puis réponses fausses et messages, d'après les nombres de l'énoncé, l'énoncé, l'exercice et les outils de js/fautes.js */
  const FAUTES = [
    [/tirer une lettre/, (N, s) => {
      const L = [...s.match(/\*\*([A-Z]+)/)[1]], v = /une voyelle/.test(s), bon = (l) => l.filter((c) => 'AEIOUY'.includes(c) === v).length, D = [...new Set(L)];
      return [[[rep(bon(D), D.length), rep(bon(D), L.length)], 'Chaque lettre du mot a sa carte : une lettre écrite deux fois dans le mot est sur deux cartes. Compte toutes les cartes.'],
        [rep(v ? 6 : 20, 26), 'C\'est la part de ces lettres dans l\'alphabet. Ici, on tire une carte parmi celles du mot, et non parmi $26$ lettres.'], ...comptage(bon(L), L.length)];
    }],
    [/roue de loterie/, (N, s) => {
      const n = N[0], k = N[N.length - 1], t = s.split('**')[1], c = Array.from({ length: n }, (_, i) => i + 1).filter((x) => (/multiple/.test(t) ? x % k === 0 : /premier/.test(t) ? [2, 3, 5, 7, 11, 13, 17, 19].includes(x) : x > k)).length;
      return [...(/multiple/.test(t) ? [[rep(1, k), `Un nombre sur $${k}$ est multiple de $${k}$, mais les numéros s'arrêtent à $${n}$ : écris la liste des multiples et compte-les.`]] : /premier/.test(t) ? premiers(c, n) : borne(t, c, n)), ...comptage(c, n)];
    }],
    [/irage dans une urne/, (N, s) => {
      const B = [...s.matchAll(/(\d+)\$? boules (?!au)([a-z]+)/g)], c = s.match(/tirer une boule ([a-z]+)/)[1], k = +B.find((b) => b[2] === `${c}s`)[1];
      return [[rep(1, B.length), `Il y a $${B.length}$ couleurs, mais elles n'ont pas toutes la même chance. Ce sont les **boules** qu'il faut compter.`], ...comptage(k, B.reduce((x, b) => x + +b[1], 0))];
    }],
    [/^(Probabilité de l'é|É)vénement contraire$/, ([n, k]) => (k ? [[rep(k, n), 'C\'est la probabilité de tirer une boule gagnante. On cherche celle de tirer une boule **perdante**.'], ...comptage(n - k, n)]
      : [[rep(n), 'C\'est la probabilité donnée dans l\'énoncé. On cherche celle de l\'événement contraire : que vaut la somme des deux ?'], ...(n > 0.1 ? [[d4(1.1 - n), 'Vérifie ta soustraction : ajoute ta réponse à la probabilité de l\'énoncé. La somme doit être égale à $1$.']] : [])])],
    [/dé à 6 faces|de dé équilibré/i, (N, s) => { const [t, c] = faces(s); return [...borne(t, c, 6), ...(/premier/.test(t) ? premiers(c, 6) : []), ...(c > 1 ? [['1/6', 'C\'est la probabilité d\'un seul numéro. Ici, plusieurs numéros conviennent : lesquels ?']] : []), ...comptage(c, 6)]; }],
    [/imulation au tableur/, (N) => { const [t, a, b, , e] = N.slice(-6); return frequence(t, e, 1, b - a + 1, 'cellules'); }],
    [/^Probabilité manquante/, ([r, b]) => {
      const dix = (x) => Number.isInteger(+(10 * x).toFixed(6)), court = dix(r) ? r : b;
      return [[d4(r + b), 'C\'est la probabilité de tirer une rouge **ou** une bleue. Que vaut la somme des probabilités des trois couleurs ?'], ...[[r, 'rouge', 'bleue'], [b, 'bleue', 'rouge']].map(([p, x, y]) => [d4(1 - p), `Tu n'as retiré que la probabilité de la boule ${x}. Il faut aussi retirer celle de la boule ${y}.`]),
        ...(dix(r) !== dix(b) ? [[d4(1 - r - b + 0.9 * court), `Vérifie ton addition : $${nb(court)}$, c'est aussi $${nb(court)}0$. Ajoute les dixièmes aux dixièmes et les centièmes aux centièmes.`]] : []), [['1/3', '0,33'], 'Il y a trois couleurs, mais rien ne dit qu\'elles ont la même chance. Utilise les deux probabilités données.']];
    }],
    [/^Corriger l'erreur/, ([n, r], s, q, o) => {
      const fin = s.split('**Ligne 3**')[1].split('Ce travail')[0];
      return [[rep(2 * r, n), AJOUT], [rep(...(o.fractions(fin).pop() || [o.nombres(fin).pop(), 1])), 'C\'est le résultat du travail proposé, et il est faux. Vérifie chaque ligne avec un tableau à double entrée.'], [rep(r, n), SEUL], [rep(r * (r - 1), n * (n - 1)), SANS_REMISE], ...comptage(r * r, n * n)];
    }],
    [/^Trouver l'erreur/, (N, s, q) => ['1', '2', '3'].map((i) => [i, i < q.answer ? `La ligne $${i}$ est juste : refais son calcul pour t'en convaincre, puis vérifie les suivantes.` : 'On cherche la **première** ligne fausse. Relis depuis le début : dessine le tableau à double entrée et compte ses cases.'])],
    [/prévoir un résultat/, ([N], s) => {
      const n = /dé équ/.test(s) ? 6 : /pièce/.test(s) ? 2 : +s.match(/à (\d+) secteurs/)[1];
      return [[[rep(1, n), d4(1 / n)], `C'est la probabilité de réussir en **un** essai. Combien de succès cela représente-t-il sur $${nb(N)}$ essais ?`], [rep(N - N / n), 'C\'est le nombre d\'échecs que l\'on peut attendre. On cherche le nombre de succès.'],
        [rep(N / 2), 'Réussir ou échouer : cela fait deux issues, mais elles n\'ont pas la même chance. Quelle est la probabilité de réussir ?'], [rep(N * n), 'Il ne peut pas y avoir plus de succès que d\'essais. Quelle **part** des essais est réussie, environ ?']];
    }],
    [/^Retrouver une composition/, ([N, p, q]) => [[rep(N - N * p / q), 'C\'est le nombre de jetons noirs. On cherche le nombre de jetons rouges.'], [rep(N / q), `C'est $${fr(1, q)}$ du total. Regarde le numérateur de la probabilité donnée.`], [rep(p), `La probabilité $${fr(p, q)}$ est une proportion : $${p}$ sur $${q}$. Quelle part des $${N}$ jetons représente-t-elle ?`]]],
    [/^Simulation avec Scratch : f/, (N, s) => { const [t, , n, , , e, k] = N.slice(-7); return frequence(t, e, comptees(s, n, k), n, 'lancers'); }],
    [/^Simulation avec Scratch : p/, (N, s) => {
      const n = N[0], k = N[N.length - 2], c = comptees(s, n, k);
      return [[rep(c + 1, n), `Vérifie le cas où le dé donne $${k}$ : la condition est-elle vraie ? Fais la liste des nombres qui font augmenter le compteur.`], [rep(c, 6), `Lis bien le script : ce dé n'a pas $6$ faces, mais $${n}$. Combien de nombres font augmenter le compteur ?`], ...comptage(c, n)];
    }],
    [/^Tableau à double entrée/, (N, s) => {
      const a = N[0], b = N[a + 1], t = s.split('**')[1], k = +(t.match(/\d+/) || [])[0], V = N.slice(1, a + 1).flatMap((x) => N.slice(a + 2, a + b + 2).map((y) => (/somme/.test(t) ? x + y : x * y)));
      const ok = /pair/.test(t) ? (v) => v % 2 === 0 : /sup/.test(t) ? (v) => v >= k : (v) => v === k, c = V.filter(ok).length, D = [...new Set(V)];
      return [...(/sup/.test(t) ? [[rep(V.filter((v) => v > k).length, V.length), `« Ou égal » : les cases où l'on trouve $${k}$ conviennent aussi. Recompte les cases favorables.`]] : []),
        [rep(D.filter(ok).length, D.length), 'Un même résultat peut être écrit dans plusieurs cases. Ce sont les **cases** qui ont la même chance : compte-les toutes.'], [rep(c, a + b), CASES], ...comptage(c, V.length)];
    }],
    [/^Une pièce et un dé/, (N, s) => { const [t, c] = faces(s); return [[rep(c, 6), 'C\'est la probabilité pour le dé seul. Il faut aussi que la pièce tombe du bon côté.'], [rep(c + 3, 6), AJOUT], [rep(c, 8), CASES], ...borne(t, c, 12), ...comptage(c, 12)]; }],
    [/^Deux dés : probabilité d'une somme/, (N) => {
      const n = N[0], k = N[N.length - 1], c = n - Math.abs(k - n - 1), u = Math.ceil(c / 2), petit = Math.max(1, k - n);
      return [[rep(1, 2 * n - 1), `Il y a $${2 * n - 1}$ sommes possibles, mais elles n'ont pas toutes la même chance. Ce sont les **cases** du tableau qu'il faut compter.`], [[rep(u, n * n), rep(u, n * (n + 1) / 2)], PAIRES(petit, k - petit)], [rep(c, 2 * n), CASES], ...comptage(c, n * n)];
    }],
    [/^Deux dés : obtenir un double/, ([n], s) => {
      const c = /ne pas/.test(s) ? n * n - n : /pairs/.test(s) ? n / 2 : n;
      return [[rep(1, n * n), 'C\'est la probabilité d\'**une seule** case du tableau, par exemple celle du double $1$. Compte toutes les cases qui conviennent.'], [rep(1, n), 'C\'est la probabilité d\'obtenir un double, quel qu\'il soit. Relis la question.'], ...(c > n ? [] : [[rep(c, 2 * n), CASES]]), ...comptage(c, n * n)];
    }],
    [/avec remise : tableau/, ([r, v, n], s) => { const [x, y] = /rouges consécutives/.test(s) ? [r, v] : [v, r]; return [[rep(x, n), SEUL], [rep(2 * x, n), AJOUT], [rep(x * (x - 1), n * (n - 1)), SANS_REMISE], [rep(y * y, n * n), 'C\'est la probabilité de tirer deux billes de l\'autre couleur. Relis la question.'], ...comptage(x * x, n * n)]; }],
    [/avec remise : deux/, ([r, v, n]) => [[rep(r * v, n * n), UN_ORDRE], [rep(2 * r * v, n * (n - 1)), SANS_REMISE], ['1/2', MOITIE], ...comptage(2 * r * v, n * n)]],
    [/SANS remise \(D/, ([r, , n]) => [[rep(r * r, n * n), AVEC], [rep(r, n), SEUL], [rep(2 * r, n), AJOUT], [rep(r * (r - 1), n * n), 'Une boule ne peut pas sortir deux fois : certaines cases du tableau sont impossibles. Lesquelles faut-il barrer ?'], ...comptage(r * (r - 1), n * (n - 1))]],
    [/SANS remise \(C/, ([r, v, n]) => [[rep(2 * r * v, n * n), AVEC], [rep(r * v, n * (n - 1)), UN_ORDRE], ['1/2', MOITIE], ...comptage(2 * r * v, n * (n - 1))]],
    [/SANS remise \(M/, ([r, v, n]) => [[rep(r * r + v * v, n * n), AVEC], [[r, v].map((x) => rep(x * (x - 1), n * (n - 1))), 'C\'est la probabilité pour une seule des deux couleurs. Deux rouges conviennent, et deux vertes aussi.'], ['1/2', MOITIE], ...comptage(r * (r - 1) + v * (v - 1), n * (n - 1))]],
    [/gagner à un jeu de dés/, (N, s) => {
      const k = N[N.length - 1], f = /somme/.test(s) ? ([a, b]) => a + b : ([a, b]) => a * b, combien = (g) => COUPLES.filter(g).length, u = combien((x) => f(x) >= k && x[0] <= x[1]);
      return [[rep(combien((x) => f(x) > k), 36), `« Ou égal » : on gagne aussi avec exactement $${k}$. Recompte les cases favorables.`], [[rep(u, 36), rep(u, 21)], PAIRES(5, 6)], ...comptage(combien((x) => f(x) >= k), 36)];
    }],
    [/au moins une fois|Au moins un Pile/, ([n], s) => {
      const D = 2 ** n, c = s.match(/une fois (?:« )?(\w+)/)[1].toLowerCase();
      return [[rep(n, D), `C'est la probabilité d'obtenir ${c} **une seule** fois. « Au moins une fois », c'est une fois ou plus.`], [rep(1, D), `C'est la probabilité d'une seule suite de résultats. Combien de suites contiennent au moins un ${c} ?`],
        ['1/2', `C'est la probabilité pour un seul lancer. Avec plusieurs lancers, a-t-on plus ou moins de chances d'obtenir au moins un ${c} ?`], [rep(n, n + 1), `Zéro ${c}, un seul, deux… : ces cas n'ont pas tous la même chance. Compte plutôt les suites de résultats.`]];
    }],
    [/obtenir au moins une rouge/, ([r, v]) => {
      const T = r + v, plus = '« Au moins une », c\'est une **ou** deux.';
      return [[rep(r * r, T * T), `C'est la probabilité d'obtenir deux rouges. ${plus}`], [rep(2 * r * v, T * T), `C'est la probabilité d'obtenir une seule rouge. ${plus}`], [rep(r, T), SEUL], [rep(2 * r, T), 'C\'est ce qu\'on obtient en additionnant les probabilités des deux tirages. Mais les tirages de deux rouges sont alors comptés deux fois.'],
        [rep(T * (T - 1) - v * (v - 1), T * (T - 1)), SANS_REMISE], ...comptage(T * T - v * v, T * T)];
    }],
    [/modifier une urne/, ([r, v, p, q], s, x) => {
      const fixe = p * (r + v) / q - r;
      return [[rep(r + +x.answer), 'C\'est le nombre de boules rouges **après** l\'ajout. On demande combien il faut en ajouter.'], ...(fixe > 0 ? [[d4(fixe), 'As-tu gardé le même nombre total de boules ? Quand on ajoute des boules rouges, ce total augmente aussi.']] : []),
        [/^\d+$/, 'Vérifie ta réponse : ajoute ces boules rouges dans l\'urne, puis calcule la nouvelle probabilité. Le nombre total de boules change aussi.']];
    }],
    [/^Deux lancers/, () => [['1/2', SEUL], ['1/3', 'Deux piles, deux faces, un de chaque : ces trois cas n\'ont pas la même chance. Compte les cases du tableau.'], ['1', AJOUT], ['3/4', CONTRAIRE]]]
  ];

  Object.assign(G, {
    fautes_Org4(q, o) {
      const [, erreurs] = (!q.fautes && FAUTES.find(([titre]) => titre.test(q.title))) || [], vus = [], [, n, d] = String(q.answer).match(/^(\d+)\/(\d+)$/) || [];
      // une réponse juste, ou déjà expliquée, est retirée
      const garde = (a) => !juste(a, q.answer) && !vus.includes(valeur(a)) && vus.push(valeur(a));
      const l = erreurs ? erreurs(o.nombres(q.statement), q.statement, q, o).map(([a, m]) => ({ a: [].concat(a).filter(garde), m })).filter((f) => f.a.length) : [];
      return d ? [...l, { a: pourcent(n, d), m: POURCENT }] : l;
    },

    familles_Org4() {
      return {
        1: [
          // roue à secteurs égaux : une couleur, « pas cette couleur », ou deux couleurs
          () => {
            const K = tire(['B', 'O', 'R', 'V'], 3), N = melange(pick([[1, 3, 4], [1, 2, 5], [2, 3, 4], [1, 3, 5], [1, 4, 5], [1, 3, 6], [2, 3, 7], [3, 4, 5], [1, 4, 7], [1, 5, 6]])), n = N[0] + N[1] + N[2];
            const i = cherche(() => rnd(0, 2), (k) => N[k] * 2 !== n && N[k] * 3 !== n), [x, y, z] = [0, 1, 2].map((k) => (i + k) % 3), c = K.map((k) => TEINTES[k]), forme = rnd(0, 2), k = forme ? n - N[x] : N[x];
            const dit = [`désigne un secteur ${c[x][0]}`, `ne désigne pas un secteur ${c[x][0]}`, `désigne un secteur ${c[y][0]} ou ${c[z][0]}`][forme], des = (j) => `$${N[j]}$ ${pl(N[j], 'secteur', 'secteurs')} ${c[j][N[j] > 1 ? 1 : 0]}`;
            return exo({
              title: 'Lire une roue coloriée', skill: 'Calculer une probabilité sur une roue',
              statement: `On fait tourner cette roue. Ses secteurs ont tous la même taille (${K.slice().sort().map((s) => `${s} :\u00a0${TEINTES[s][0]}`).join(', ')}).${roue(melange(K.flatMap((s, j) => Array(N[j]).fill(s))))}**Quelle est la probabilité que la flèche ${dit} ?**${IRR}`,
              answer: rep(k, n),
              hint1: 'Les secteurs ont la même taille : ils ont tous la même chance d\'être désignés. Combien y en a-t-il en tout ?',
              hint2: `${[`Compte les secteurs ${c[x][1]}`, `Compte tous les secteurs qui ne sont pas ${c[x][1]}`, `Compte ensemble les secteurs ${c[y][1]} et les secteurs ${c[z][1]}`][forme]}, puis divise par $${n}$, le nombre total de secteurs.`,
              solution: `La roue compte $${n}$ secteurs de même taille : ce sont $${n}$ issues équiprobables.\n\n${[`On compte ${des(x)}.`, `On compte ${des(x)}, donc $${n} - ${N[x]} = ${k}$ secteurs d'une autre couleur.`, `On compte ${des(y)} et ${des(z)} : $${N[y]} + ${N[z]} = ${k}$ secteurs conviennent.`][forme]}\n\n$$P = ${quo(k, n)}$$\n\nLa probabilité que la flèche ${dit} est $${fr(k, n)}$.`,
              fautes: F([[rep(forme ? 2 : 1, 3), 'Les couleurs n\'occupent pas toutes la même place : ce sont les **secteurs** qui ont la même chance. Compte-les, puis divise par leur nombre total.'],
                ...(forme === 2 ? [[y, z], [z, y]].map(([u, v]) => [rep(N[u], n), `Tu n'as compté que les secteurs ${c[u][1]}. Un secteur ${c[v][0]} convient aussi.`]) : []), ...comptage(k, n)])
            });
          },
          // total annoncé, ou à calculer avec les deux effectifs
          () => {
            const S = pick(HASARDS), somme = rnd(0, 1), [n, k] = cherche(() => { const t = pick(S.N); return [t, rnd(Math.ceil(t * 0.14), Math.floor(t * 0.82))]; }, ([t, j]) => Number.isInteger(100 * j / t) && ![t, 2 * t, 3 * t].includes(4 * j) && !(t === 25 && j === 20));
            const p = 100 * k / n, total = somme ? `Il y a $${k} + ${n - k} = ${n}$ ${S.tout} en tout` : `Il y a $${n}$ ${S.tout} en tout`;
            return exo({
              title: 'Écrire une probabilité en pourcentage', skill: 'Passer d\'une écriture à une autre',
              statement: `${somme ? S.deux(k, n - k) : S.un(k, n)} ${S.puis}\n\n**Quelle est, en pourcentage, la probabilité ${S.que} ?**\n\n*Écrire seulement le nombre, sans le symbole %.*`,
              answer: rep(p),
              hint1: `Écris d'abord la probabilité sous forme de fraction. Que faut-il mettre au dénominateur ?`,
              hint2: `La probabilité est $${frac(k, n)}$. ${n === 40 ? 'Simplifie cette fraction, puis cherche' : 'Cherche'} la fraction égale de dénominateur $100$.`,
              solution: `${total}, et ${S.chance}.\n\n$$P = ${frac(k, n)}${n === 40 ? ` = ${frac(k / 2, 20)}` : ''} = ${frac(p, 100)}$$\n\nLa probabilité ${S.que} est de $${nb(p)}\\,\\%$.`,
              fautes: F([[rep(k / n), 'C\'est bien la probabilité, mais elle n\'est pas écrite en pourcentage. Cherche combien cela représente **pour cent**.'], [rep(100 - p), CONTRAIRE], [rep(k), NOMBRE],
                [[...new Set([0, 1, 2].map((d) => rep(+(100 * k / (n - k)).toFixed(d))))], RESTE]])
            });
          },
          // l'événement contraire, en mots : chaque choix faux est écarté par un cas précis
          () => {
            const [exp, E, bon, dit, faux] = pick(CONTRAIRES)();
            return qcm({
              title: 'Choisir l\'événement contraire', skill: 'Reconnaître deux événements contraires',
              statement: `${exp} On considère l'événement E : « ${E} ».\n\n**Quel est l'événement contraire de E ?**`,
              bon, faux: melange(faux),
              hint1: 'Le contraire de E se produit exactement quand E ne se produit pas. Cherche une issue où E ne se produit pas.',
              hint2: 'Pour chaque choix, cherche une issue où les deux événements se produisent, ou une issue où aucun des deux ne se produit. Si tu en trouves une, ce n\'est pas le contraire.',
              solution: `${dit}\n\nLe contraire de E est donc l'événement « ${bon} ».`
            });
          },
          // trois écritures à comparer ; le plus grand est tantôt la fraction, tantôt le pourcentage, tantôt le nombre décimal
          () => {
            const J = tire(['la roue', 'les cartes', 'les jetons', 'les dés'], 3), but = rnd(0, 2), dec = (x) => Math.round(1000 * x) / 1000, egal = (x) => (Math.abs(x - dec(x)) < 1e-9 ? '=' : '\\approx');
            const [d, p, [a, b]] = cherche(() => { const u = pick([0.3, 0.4, 0.6, 0.7]); return [u, Math.round(100 * u) + rnd(-7, 7), pick([[1, 3], [3, 8], [2, 5], [5, 8], [2, 3], [3, 5], [7, 20], [9, 20], [11, 20], [13, 20]])]; },
              ([u, v, [x, y]]) => { const V = [x / y, v / 100, u], M = Math.max(...V); return v % 5 !== 0 && V[but] === M && V.every((w, i) => V.every((t, j) => i === j || Math.abs(w - t) > 0.009)) && M - Math.min(...V) < 0.09; });
            const V = [a / b, p / 100, d], ecrit = [`$${frac(a, b)}$`, `$${p}\\,\\%$`, `$${nb(d)}$`], rang = melange([0, 1, 2]), tri = [0, 1, 2].sort((i, j) => V[i] - V[j]), autres = 'Écris aussi les deux autres probabilités';
            return qcm({
              title: 'Quel jeu donne le plus de chances ?', skill: 'Comparer des probabilités',
              statement: `À une fête, trois jeux de hasard affichent leur probabilité de gagner :\n\n${rang.map((i) => `- pour ${J[i]} : ${ecrit[i]}`).join('\n')}\n\n**À quel jeu a-t-on le plus de chances de gagner ?**`,
              bon: J[but],
              faux: [0, 1, 2].filter((i) => i !== but).map((i) => [J[i], [`$${frac(a, b)} ${egal(a / b)} ${nb(dec(a / b))}$. ${autres} sous forme décimale, puis compare les trois nombres.`, `$${p}\\,\\%$ s'écrit aussi $${nb(p / 100)}$. ${autres} sous forme décimale, puis compare les trois nombres.`, `$${nb(d)}$ s'écrit aussi $${Math.round(100 * d)}\\,\\%$. ${autres} en pourcentage, puis compare.`][i]]),
              hint1: 'Une fraction, un pourcentage et un nombre décimal ne se comparent pas tels quels. Écris d\'abord les trois probabilités de la même façon.',
              hint2: `Écris-les sous forme décimale : $${p}\\,\\%$ signifie $${p}$ pour $100$, et $${frac(a, b)}$ se calcule en divisant $${a}$ par $${b}$.`,
              solution: `On écrit les trois probabilités sous forme décimale.\n\n${rang.map((i) => `- Pour ${J[i]} : ${[`$${frac(a, b)} ${egal(a / b)} ${nb(dec(a / b))}$`, `$${p}\\,\\% = ${nb(p / 100)}$`, `$${nb(d)}$`][i]}.`).join('\n')}\n\nOn compare : $${tri.map((i) => nb(dec(V[i]))).join(' < ')}$. C'est donc avec ${J[but]} qu'on a le plus de chances de gagner.`
            });
          }
        ],
        2: [
          // effectifs à deux entrées, sans les totaux : une case, une ligne ou une colonne
          () => {
            const S = pick(TABLEAUX), t = pick(['case', 'case', 'ligne', 'colonne']), i = rnd(0, 1), j = rnd(0, 2);
            const [M, tot] = cherche(() => { const T0 = pick([40, 50, 60, 80, 100, 120]), m = [0, 1].map(() => [0, 1, 2].map(() => rnd(3, 32))); return [m, m.flat().reduce((x, y) => x + y) === T0 ? T0 : 0]; }, ([m, x]) => x && new Set(m.flat()).size === 6 && 2 * (m[i][0] + m[i][1] + m[i][2]) !== x);
            const lig = M[i].reduce((x, y) => x + y), col = M[0][j] + M[1][j], n = t === 'case' ? M[i][j] : t === 'ligne' ? lig : col, [enL, deL] = S.l[i], [enC, deC] = S.c[j];
            const dit = `que ce soit un ${S.un} ${t === 'colonne' ? deC : t === 'ligne' ? deL : `${deL} ${deC}`}`, parmi = (quoi) => `Tu as divisé par le nombre ${S.des} de ${quoi}. On choisit parmi **tous** les ${S.un}s du tableau.`;
            return exo({
              title: 'Choisir au hasard dans un tableau d\'effectifs', skill: 'Lire un tableau pour calculer une probabilité',
              statement: `${S.intro}${tableau([['', ...S.c.map((x) => x[0])], ...S.l.map((x, u) => [`**${x[0]}**`, ...M[u].map((v) => `$${v}$`)])])}On choisit un ${S.un} au hasard parmi tous ceux du tableau.\n\n**Quelle est la probabilité ${dit} ?**${IRR}`,
              answer: rep(n, tot),
              hint1: `On choisit parmi tous les ${S.un}s du tableau. Quel nombre faut-il mettre au dénominateur ?`,
              hint2: `Il y a $${tot}$ ${S.un}s en tout. ${t === 'case' ? `Lis la case où la ligne « ${enL} » croise la colonne « ${enC} ».` : `Ajoute les nombres de la ${t} « ${t === 'ligne' ? enL : enC} ».`}`,
              solution: `On compte tous les ${S.un}s, ligne par ligne :\n\n${M.map((x, u) => `- ${S.l[u][0]} : $${x.join(' + ')} = ${u === i ? lig : tot - lig}$`).join('\n')}\n\nEn tout : $${i ? tot - lig : lig} + ${i ? lig : tot - lig} = ${tot}$. Chacun a la même chance d'être choisi.\n\n${t === 'case' ? `La ligne « ${enL} » croise la colonne « ${enC} » dans la case $${n}$.` : `Dans la ${t} « ${t === 'ligne' ? enL : enC} », il y en a $${t === 'ligne' ? n : `${M[0][j]} + ${M[1][j]} = ${n}`}$.`}\n\n$$P = ${quo(n, tot)}$$\n\nLa probabilité ${dit} est $${fr(n, tot)}$.`,
              fautes: F([...(t === 'case' ? [[rep(n, lig), parmi(`la ligne « ${enL} »`)], [rep(n, col), parmi(`la colonne « ${enC} »`)]]
                : (t === 'ligne' ? M[i] : [M[0][j], M[1][j]]).map((v) => [rep(v, tot), `Tu n'as pris qu'une case. L'événement regroupe toute la ${t} « ${t === 'ligne' ? enL : enC} ».`])), ...comptage(n, tot)])
            });
          },
          // l'équiprobabilité ne se suppose pas ; « ACD » est l'exemple de saisie affiché, jamais la réponse
          () => cherche(() => {
            const n = rnd(1, 3), P = (l, m, v) => tire(l, m).map((f) => { const [t, p] = f(); return { t, p, v }; });
            return multi({
              titre: 'Toutes les issues ont-elles la même chance ?', competence: 'Reconnaître une situation d\'équiprobabilité',
              sujet: 'La formule « nombre d\'issues favorables sur nombre d\'issues possibles » ne marche que si toutes les issues ont la même chance.', question: 'Dans quelles situations les issues citées ont-elles toutes la même chance ?',
              propositions: [...P(EGALES, n, true), ...P(INEGALES, 4 - n, false)],
              indice: 'Pour chaque situation, demande-toi si une issue peut s\'obtenir de plus de façons qu\'une autre.',
              indice2: 'Compte les faces, les boules ou les cases qui donnent chaque issue. Quand il n\'y a rien à compter, rien ne dit que les chances sont égales.'
            });
          }, (q) => q.answer !== 'ACD'),
          // ce que l'on peut prévoir, et ce que l'on ne peut pas
          () => {
            const [enonce, bon, dit, hint1, hint2, faux] = pick(PREVISIONS)();
            return qcm({ title: 'Ce que le hasard permet de prévoir', skill: 'Distinguer fréquence et probabilité', statement: enonce, bon, faux: melange(faux), hint1, hint2, solution: `${dit}\n\nLa bonne réponse est donc : « ${bon} »` });
          },
          // le premier objet tiré est connu et n'est pas remis
          () => {
            const S = pick(SANS), [A, B] = prenoms(2), i = rnd(0, 1), [a, b] = cherche(() => (S.rare ? [rnd(3, 6), rnd(7, 14)] : [rnd(3, 9), rnd(2, 9)]), ([x, y]) => x - 1 !== y && x !== y), n = i ? b : a - 1, t = a + b - 1, quoi = S.n[i];
            const avant = 'C\'est la probabilité au **premier** tirage. Depuis, le contenu et le total ont changé.';
            return exo({
              title: 'Un second tirage, sans remettre', skill: 'Tenir compte du premier tirage',
              statement: `${S.debut(a, b, A)} ${S.puis(B)}`.trim() + `\n\n**Quelle est la probabilité ${S.que(B, i)} ?**${IRR}`,
              answer: rep(n, t),
              hint1: `Le premier tirage a changé le contenu. Combien reste-t-il de ${S.tout}, et de quelle sorte ?`,
              hint2: `Il reste $${t}$ ${S.tout}. Comme ${S.le}, combien reste-t-il de ${quoi} ?`,
              solution: `Après le premier tirage, il reste $${a} - 1 = ${a - 1}$ ${S.n[0]} et $${b}$ ${S.n[1]}, soit $${a - 1} + ${b} = ${t}$ ${S.tout} en tout. Au second tirage, ces $${t}$ ${S.tout} ont la même chance.\n\n$$P = ${quo(n, t)}$$\n\nLa probabilité ${S.que(B, i)} est $${fr(n, t)}$.`,
              fautes: F([[rep(i ? b : a, a + b), avant], ...(i ? [[rep(b - 1, t), `Tu as diminué le nombre de ${S.n[1]}. Or ${S.le} : ce nombre n'a pas changé.`]]
                : [[rep(a, t), `Le total a bien diminué de $1$. Mais ${S.le} : le nombre de ${S.n[0]} a diminué, lui aussi.`], [rep(a - 1, a + b), `Tu as bien tenu compte du premier tirage pour les ${S.n[0]}. Mais le nombre **total** a changé, lui aussi.`]]), ...comptage(n, t)])
            });
          },
          // reconnaître un événement dans le tableau de deux dés ; chaque choix faux est écarté par une case
          () => {
            const L = pick(EVENEMENTS)(), [phrase, ok, vu] = pick(L), n = COUPLES.filter((c) => ok(...c)).length;
            const faux = L.filter((e) => e[0] !== phrase).map(([p, f]) => { const [b, r] = pick(COUPLES.filter((c) => f(...c) !== ok(...c))); return [p, ok(b, r) ? `La case du $${b}$ bleu et du $${r}$ rouge est coloriée. Or, avec ces deux nombres, la phrase choisie est fausse.` : `Avec un $${b}$ bleu et un $${r}$ rouge, la phrase choisie est vraie. Or cette case n'est pas coloriée.`]; });
            return qcm({
              title: 'Reconnaître un événement dans un tableau', skill: 'Lire un tableau à double entrée',
              statement: `On lance deux dés équilibrés, un bleu et un rouge. Dans ce tableau, on a colorié les cases qui réalisent un événement.${deuxDes(ok)}**Quel est cet événement ?**`,
              bon: phrase, faux: melange(faux),
              hint1: 'Chaque case est un résultat : la ligne donne le dé bleu, la colonne donne le dé rouge. Choisis une case coloriée et lis les deux nombres.',
              hint2: 'Pour chaque phrase, vérifie deux choses : elle est vraie dans toutes les cases coloriées, et fausse dans toutes les cases blanches.',
              solution: `${vu}\n\nL'événement est donc : « ${phrase} »\n\nLes $36$ cases sont équiprobables et $${n}$ sont coloriées : sa probabilité est $${quo(n, 36)}$.`
            });
          }
        ],
        3: [
          // vingt séries simulées disent jusqu'où va le hasard ; un résultat hors de cette zone est suspect
          () => {
            const n = pick([240, 300, 360, 420, 480]), f = rnd(1, 6), mu = n / 6, s = Math.sqrt(5 * n) / 6, serie = () => { let k = 0; for (let i = 0; i < n; i++) if (rnd(1, 6) === f) k++; return k; };
            const V = cherche(() => Array.from({ length: 20 }, serie).sort((a, b) => a - b), (v) => v[0] < mu - 1.2 * s && v[19] > mu + 1.2 * s && Math.max(mu - v[0], v[19] - mu) < 2.8 * s), [m, M] = [V[0], V[19]];
            const D = tire(OBSERVES, 3), i = rnd(0, 3), normaux = cherche(() => [0, 1, 2].map(() => rnd(m, M)), (l) => new Set(l).size === 3 && Math.max(...l.map((v) => Math.abs(v - mu))) > 1.1 * s && Math.abs(l[(i + 1) % 3] - mu) > 1.1 * s);
            const vus = D.map(([k, c], j) => [j === i ? (rnd(0, 1) ? M : m - 2 * Math.round(3 * s)) + rnd(Math.ceil(2.2 * s), Math.floor(3.8 * s)) : normaux[j], c, k]), bords = [Math.min(m, ...vus.map((x) => x[0])), Math.max(M, ...vus.map((x) => x[0]))], quoi = `nombre de ${f} sur ${n} lancers`;
            const non = 'Non, aucun des trois.', oui = (j) => `Oui, le dé ${D[j][0]}.`, choix = [0, 1, 2].filter((j) => j !== i).map((j) => [oui(j), `Ce dé a donné $${vus[j][0]}$ fois le $${f}$. Cherche ce nombre sur la droite : un dé équilibré peut-il donner un tel résultat par hasard ?`]);
            return qcm({
              title: 'Trouver un dé truqué grâce à une simulation', skill: 'Juger un résultat avec une simulation',
              statement: `Un ordinateur a simulé $20$ séries de $${n}$ lancers d'un dé **équilibré**. Chaque point bleu donne le nombre de $${f}$ obtenus dans une série.${nuage(V, bords, quoi)}On lance ensuite trois vrais dés, $${n}$ fois chacun. Voici combien de fois ils ont donné $${f}$ :\n\n${vus.map(([v, , k]) => `- dé ${k} : $${v}$ fois`).join('\n')}\n\n**L'un de ces trois dés est-il sans doute truqué ?**`,
              bon: i === 3 ? non : oui(i),
              faux: i === 3 ? choix : [...choix, [non, 'Place les trois résultats sur la droite, l\'un après l\'autre. Sont-ils tous là où se trouvent les points bleus ?']],
              hint1: 'Place le résultat de chaque dé sur la droite graduée. Est-il parmi les points bleus, ou loin d\'eux ?',
              hint2: `Dans les simulations, un dé équilibré donne entre $${m}$ et $${M}$ fois le $${f}$. Compare les trois résultats à ces deux nombres.`,
              solution: `Sur $${n}$ lancers, un dé équilibré donne environ $${n} \\div 6 = ${nb(mu)}$ fois le $${f}$. Mais ce nombre varie : dans les simulations, il va de $${m}$ à $${M}$.${nuage(V, bords, quoi, vus)}${i === 3 ? 'Les trois résultats sont dans la zone des points bleus : un dé équilibré peut très bien les donner. Rien ne permet de dire qu\'un de ces dés est truqué.' : `Le dé ${D[i][0]} a donné $${vus[i][0]}$ fois le $${f}$ : aucune simulation ne s'en approche. Il est **sans doute** truqué. Les deux autres sont dans la zone des points bleus : un dé équilibré peut très bien donner ces résultats.`}`
            });
          },
          // la fréquence se stabilise près de la probabilité, et le contenu est un nombre entier
          () => {
            const N = pick([5, 6, 8, 10, 12]), k = cherche(() => rnd(1, N - 1), (x) => 2 * x !== N), p = k / N, d2 = (x) => Math.round(100 * x) / 100;
            const H = cherche(() => { let r = 0, t = 0; return RELEVES.map((x) => { for (; t < x; t++) if (rnd(1, N) <= k) r++; return r / x; }); }, (h) => Math.abs(h[45] - p) < 0.011 && h.slice(22).every((v) => Math.abs(v - p) < 0.03) && Math.round(N * h[0]) !== k && Math.round(N * h[0]) !== N - k && h[0] < 0.95);
            const f = d2(H[45]), dits = [0, 4, 9, 13, 21, 29, 37, 45];
            return exo({
              title: 'Estimer le contenu d\'une urne avec des fréquences', skill: 'Lire une fréquence qui se stabilise',
              statement: `Une urne contient $${N}$ boules, rouges ou blanches. On tire une boule, on note sa couleur, on la remet, et on recommence $1\\,000$ fois. Cette courbe donne la fréquence des boules rouges au fil des tirages.${repere({ x: [0, 1000], y: [0, 1], pasX: 200, pasY: 0.1,
                dit: `Fréquence des boules rouges selon le nombre de tirages, de 0 à 1 000. ${dits.map((i) => `Après ${txt(RELEVES[i])} tirages : ${txt(d2(H[i]))}`).join('. ')}.`,
                plus: ({ X, Y }) => ligne(H.map((h, i) => [X(RELEVES[i]), Y(h)]), { c: C.rouge, w: 2.4 }) + T(X(0) + 10, Y(1) - 4, 'fréquence des rouges', { a: 'start', t: 13, h: 1 }) + T(X(1000) + 6, Y(0) + 34, 'nombre de tirages', { a: 'end', t: 13 }) })}**Combien de boules rouges l'urne contient-elle sans doute ?**`,
              answer: rep(k), acceptedAnswers: ['boule', 'boules', 'boule rouge', 'boules rouges', 'rouge', 'rouges'].map((m) => `${k} ${m}`),
              hint1: 'Au début, la fréquence varie beaucoup. Vers quelle valeur se stabilise-t-elle quand le nombre de tirages devient grand ?',
              hint2: `Cette valeur est proche de la probabilité de tirer une rouge, c'est-à-dire du quotient « nombre de rouges sur $${N}$ ». Quel nombre entier de rouges convient le mieux ?`,
              solution: `Après de nombreux tirages, la fréquence se stabilise autour de $${nb(f)}$. La probabilité de tirer une rouge est donc proche de ce nombre.\n\nSur $${N}$ boules, cela représente environ $${nb(f)} \\times ${N} = ${nb(f * N)}$ ${pl(f * N, 'boule rouge', 'boules rouges')}.${Math.abs(f * N - k) < 1e-9 ? '' : ' Or le nombre de boules est entier.'}\n\nL'urne contient donc sans doute $${k}$ ${pl(k, 'boule rouge', 'boules rouges')}.`,
              fautes: F([[rep(N - k), 'C\'est le nombre de boules blanches. La courbe donne la fréquence des boules **rouges**.'], [rep(Math.round(N * H[0])), 'Tu as peut-être lu le début de la courbe. Après quelques tirages, la fréquence n\'est pas encore stable : lis la partie de droite.'],
                [[rep(k, N), /^ *(?:0?[.,]\d+|\d+(?:[.,]\d+)? *%) *$/], `C'est une fréquence, et non un nombre de boules. Quelle part des $${N}$ boules représente-t-elle ?`],
                [/^ *\d+ *$/, `Vérifie ta réponse : divise ce nombre de boules rouges par $${N}$, le nombre total de boules. Le résultat est-il proche de la hauteur de la courbe, à droite ?`]])
            });
          },
          // une règle de jeu à traduire par une condition ; chaque choix faux est écarté par une partie
          () => {
            const { nom } = prenom(), [regle, [bon, ok], dit, L0] = pick(JEUX)(), code = (t) => `\`${t}\``, n = COUPLES.filter((c) => ok(...c)).length;
            return qcm({
              title: 'Compléter un script qui simule un jeu', skill: 'Traduire une règle de jeu par une condition',
              statement: `On lance deux dés équilibrés. On gagne quand ${regle}. ${nom} simule $1\\,000$ parties avec ce script.${programme(['mettre [gagné] à 0', 'répéter 1000 fois', '    mettre [a] à (nombre aléatoire entre 1 et 6)', '    mettre [b] à (nombre aléatoire entre 1 et 6)', '    si (…) alors', '        ajouter 1 à [gagné]', 'dire (gagné)'], 'scratch')}**Quelle condition faut-il écrire à la place des points de suspension ?**`,
              bon: code(bon),
              faux: melange(L0).map(([t, g]) => { const [a, b] = pick(COUPLES.filter((c) => g(...c) !== ok(...c))); return [code(t), `Avec a $= ${a}$ et b $= ${b}$, cette condition est ${ok(a, b) ? 'fausse' : 'vraie'}. Pourtant, la partie est ${ok(a, b) ? 'gagnée' : 'perdue'}.`]; }),
              hint1: 'Le compteur doit augmenter pour toutes les parties gagnées, et seulement pour elles. Invente une partie gagnée et une partie perdue.',
              hint2: 'Remplace a et b par les nombres de tes deux parties dans chaque condition : est-elle vraie quand on gagne, et fausse quand on perd ?',
              solution: `${dit}\n\nLa condition est donc :\n\n${code(bon)}\n\nParmi les $36$ résultats possibles, $${n}$ font gagner. Sur $1\\,000$ parties, le lutin doit donc dire un nombre proche de $${frac(n, 36)} \\times 1\\,000${Number.isInteger(1000 * n / 36) ? ' =' : ' \\approx'} ${Math.round(1000 * n / 36)}$.`
            });
          },
          // probabilité manquante, puis total retrouvé à partir d'une part connue
          () => {
            const S = pick(MELANGES), q = rnd(0, 1), [t, a, b, c] = cherche(() => { const n = pick([20, 30, 40, 50, 60, 70, 80, 90, 120]), x = pick([[1, 2], [1, 4], [2, 5], [1, 5], [3, 10], [3, 5]]), v = n * x[0] / x[1], w = n * rnd(3, 11) / 20; return [n, v, w, n - v - w]; },
              ([n, x, y, z]) => [x, y, z].every(Number.isInteger) && z >= 4 && z / n > 0.09 && z / n < 0.46 && new Set([x, y, z, n]).size === 4 && x !== y + z && ![x, 100 * z / n].includes(Math.round(z * n / (n - z))));
            const pa = a / t, pb = b / t, pc = Math.round(100 * c / t) / 100, somme = Math.round(100 * (pa + pb)) / 100;
            return exo({
              title: 'Passer des probabilités aux effectifs', skill: 'Raisonner à partir d\'une probabilité',
              statement: `${S.debut(c)} La probabilité ${S.p[0]} est $${fr(a, t)}$, celle ${S.p[1]} est $${nb(pb)}$.\n\n**${S.q[q]}**`,
              answer: rep(q ? a : t), acceptedAnswers: [`${q ? a : t} ${S.tout}`, ...(q ? [`${a} ${S.n[0]}`] : [])],
              hint1: 'La somme des probabilités de toutes les issues est égale à $1$. Quelle probabilité peux-tu en déduire ?',
              hint2: `La probabilité ${S.p[2]} est $1 - ${nb(pa)} - ${nb(pb)}$. Les $${c}$ ${S.n[2]} représentent donc cette part du total.`,
              solution: `Il n'y a que trois issues. La probabilité ${S.p[2]} est donc :\n\n$$1 - (${nb(pa)} + ${nb(pb)}) = 1 - ${nb(somme)} = ${nb(pc)}$$\n\nLes $${c}$ ${S.n[2]} représentent $${nb(100 * pc)}\\,\\%$ du total. Le nombre total de ${S.tout} multiplié par $${nb(pc)}$ est donc égal à $${c}$ : ce total est $${c} \\div ${nb(pc)} = ${t}$.\n\n${q ? `Le nombre de ${S.n[0]} est $${fr(a, t)} \\times ${t} = ${a}$.` : `Il y a $${t}$ ${S.tout} en tout.`}`,
              fautes: F([[[rep(pc), ...((q ? [t, b] : [t, a]).includes(Math.round(100 * pc)) ? [] : [rep(100 * pc)])], `C'est la probabilité ${S.p[2]}. C'est aussi la part du total que représentent les $${c}$ ${S.n[2]} : quel est donc ce total ?`], ...(q ? [[rep(t), `C'est le nombre total de ${S.tout}. Relis la question : on cherche une partie de ce total.`], [rep(b), `C'est le nombre de ${S.n[1]}. Relis la question.`]] : [[rep(t - c), `C'est le nombre de ${S.n[0]} et de ${S.n[1]} réunies. Il manque les ${S.n[2]}.`.replace('réunies', S.tout === 'bonbons' ? 'réunis' : 'réunies')], [rep(a), `C'est seulement le nombre de ${S.n[0]}. On demande le nombre total.`]]),
                [rep(+(c * pc).toFixed(4)), `Tu as pris une part de $${c}$. Mais $${c}$ est déjà une part du total : le total est plus grand.`], [[...new Set([0, 1, 2].map((d) => rep(+(c / somme).toFixed(d))))], `Tu as peut-être divisé par la probabilité des deux autres issues. Les $${c}$ ${S.n[2]} correspondent à la troisième.`]])
            });
          }
        ],
        4: [
          // deux dés de même somme, avec des faces répétées : le duel n'est pas équitable pour autant
          () => {
            const total = (D) => D.reduce((x, y) => x + y), de = () => { const V = tire([1, 2, 3, 4, 5, 6, 7, 8, 9], rnd(2, 3)); return [0, 1, 2, 3, 4, 5].map((i) => V[i] || pick(V)).sort((x, y) => x - y); };
            const bat = (R, B) => R.reduce((s, r) => s + B.filter((b) => b < r).length, 0), seuls = (D) => [...new Set(D)];
            const [R, B] = cherche(() => [de(), de()], ([X, Y]) => total(X) === total(Y) && !X.some((x) => Y.includes(x)) && bat(X, Y) > 9 && bat(X, Y) < 27 && bat(X, Y) !== 18 && ![bat(X, Y), 18, 36 - bat(X, Y)].includes(36 * bat(seuls(X), seuls(Y)) / (seuls(X).length * seuls(Y).length)));
            const n = bat(R, B), u = 36, L0 = seuls(R).map((r) => [r, R.filter((x) => x === r).length, B.filter((b) => b < r).length]), plein = L0.filter((l) => l[2]);
            return exo({
              title: 'Un duel entre deux dés inhabituels', skill: 'Dénombrer dans un tableau à double entrée',
              statement: `Deux dés équilibrés ont des faces inhabituelles. Les voici, avec leurs six faces.${fig(`Faces du dé rouge : ${R.join(', ')}. Faces du dé bleu : ${B.join(', ')}.`, [['dé rouge', R, C.rouge], ['dé bleu', B, C.bleu]].map(([nom, D, c], i) => T(-14, 52 * i + 24, nom, { a: 'end', c }) + D.map((v, j) => rect(j * (u + 5), 52 * i, u, u, { fond: c, f: 0.15, c, w: 1.8 }) + T(j * (u + 5) + u / 2, 52 * i + 24, v, { t: 17, g: 700, c })).join('')).join(''))}Sur chaque dé, la somme des six nombres est $${total(R)}$. On lance les deux dés : celui qui donne le plus grand nombre gagne.\n\n**Quelle est la probabilité que le dé rouge gagne ?**${IRR}`,
              answer: rep(n, 36),
              hint1: 'Les six faces d\'un dé ont la même chance de sortir, même si elles portent le même nombre. Quel tableau peux-tu dresser ?',
              hint2: 'Dresse un tableau à double entrée : six colonnes pour les faces du dé rouge, six lignes pour celles du dé bleu. Dans combien de cases le nombre rouge est-il le plus grand ?',
              solution: `On dresse le tableau des faces : $6 \\times 6 = 36$ cases équiprobables. On colorie celles où le nombre rouge est le plus grand.${deuxDes((b, r) => r > b, 29, B, R)}${L0.map(([r, f, g]) => `- Le $${r}$ rouge est sur $${f}$ ${pl(f, 'face')}. ${g ? `Il bat $${g}$ ${pl(g, 'face bleue', 'faces bleues')} : $${f} \\times ${g} = ${f * g}$ ${pl(f * g, 'case')}.` : 'Il ne bat aucune face bleue.'}`).join('\n')}\n\n${plein.length > 1 ? `En tout, $${plein.map((l) => l[1] * l[2]).join(' + ')} = ${n}$ cases conviennent.` : `En tout, $${n}$ cases conviennent.`}\n\n$$P = ${quo(n, 36)}$$\n\nLa probabilité que le dé rouge gagne est $${fr(n, 36)}$. Les deux dés ont la même somme, mais le duel n'est pas équitable.`,
              fautes: F([['1/2', 'Les deux dés ont la même somme, mais cela ne rend pas le duel équitable. Compte les cas où le nombre rouge est le plus grand.'], [rep(36 - n, 36), 'C\'est la probabilité que le dé **bleu** gagne. Relis la question.'],
                [rep(bat(seuls(R), seuls(B)), seuls(R).length * seuls(B).length), 'C\'est ce qu\'on obtient en comptant chaque nombre une seule fois. Or un nombre écrit sur plusieurs faces a plus de chances de sortir.'], [rep(n), NOMBRE]])
            });
          },
          // du nombre de gagnants prévu au bénéfice prévu
          () => {
            // bénéfice, recette, prix des lots, nombre de lots, puis deux erreurs : sept valeurs toutes différentes
            const [regle, dit, k, oubli, paire] = pick(STANDS), compte = (x, y, z) => { const n = z * k / 36; return [z * x - n * y, z * x, n * y, n, z * x - y, z * x - z * oubli / 36 * y, z]; };
            const [m, lot, N] = cherche(() => [rnd(1, 3), rnd(3, 25), 36 * rnd(2, 10)], (t) => { const V = compte(...t), part = V[2] / V[1]; return t[1] >= 2.5 * t[0] && part > 0.4 && part < 0.85 && V[0] >= 40 && new Set(V).size === 7; }), [gain, , , g, unLot, unSens] = compte(m, lot, N);
            return exo({
              title: 'Prévoir le bénéfice d\'un stand', skill: 'Utiliser une probabilité pour prévoir',
              statement: `À une kermesse, une partie coûte $${m}$ €. Le joueur lance deux dés équilibrés. Si ${regle}, il reçoit un lot. Chaque lot a coûté $${lot}$ € aux organisateurs, qui prévoient $${N}$ parties.\n\n**Quel bénéfice, en euros, peuvent-ils prévoir ?**`,
              answer: rep(gain),
              hint1: 'Le bénéfice, c\'est l\'argent des joueurs moins le prix des lots distribués. Combien de lots faut-il prévoir ?',
              hint2: `Calcule la probabilité de gagner avec les $36$ cases du tableau de deux dés, puis multiplie-la par $${N}$ pour prévoir le nombre de lots.`,
              solution: `**Probabilité de gagner.** Le tableau de deux dés a $36$ cases équiprobables. On compte les cases gagnantes : ${dit}. Cela fait $${k}$ cases : $P = ${quo(k, 36)}$.\n\n**Nombre de lots.** Sur $${N}$ parties, on prévoit environ $${fr(k, 36)} \\times ${N} = ${g}$ lots.\n\n**Bénéfice.** Les joueurs paient $${N} \\times ${m} = ${nb(N * m)}$ €. Les lots coûtent $${g} \\times ${lot} = ${nb(g * lot)}$ €.\n\n$$${nb(N * m)} - ${nb(g * lot)} = ${nb(gain)}$$\n\nOn peut prévoir un bénéfice d'environ $${nb(gain)}$ €. Le résultat réel sera un peu différent, car le nombre de gagnants dépend du hasard.`,
              fautes: F([[rep(N * m), 'C\'est l\'argent payé par les joueurs. Il faut en retirer le prix des lots distribués.'], [rep(g * lot), 'C\'est le prix des lots distribués. Compare-le avec l\'argent payé par les joueurs.'], [rep(g), 'C\'est le nombre de gagnants que l\'on peut prévoir. Il reste à calculer ce que paient les joueurs et ce que coûtent les lots.'],
                [rep(unLot), 'C\'est ce qu\'on obtient en retirant le prix d\'un seul lot. Combien de joueurs vont gagner, environ ?'], [rep(unSens), PAIRES(...paire)]])
            });
          },
          // « au moins un » : les cinq étapes de la rédaction
          () => {
            const [sujet, cherchee, contraire, tous, ceux, n, d] = pick(AU_MOINS)();
            return ordre({
              titre: 'Rédiger avec l\'événement contraire', competence: 'Organiser un raisonnement', redaction: true,
              sujet: `${sujet} Voici, dans le désordre, le calcul de la probabilité ${cherchee}.`,
              etapes: [`On cherche la probabilité ${cherchee}. L'événement contraire est : « ${contraire} ».`, `Pour trouver la probabilité de ce contraire, on compte d'abord tous les cas : ${tous}.`, ceux, `La probabilité du contraire est donc $${quo(n, d)}$.`, `On soustrait cette probabilité à $1$ : la probabilité cherchée est $1 - ${fr(n, d)} = ${fr(d - n, d)}$.`],
              retenir: '« Au moins un » peut se produire de plusieurs façons. Son contraire, « aucun », est plus simple à compter : on calcule sa probabilité, puis on la soustrait à $1$.',
              indice: 'Cherche l\'étape qui dit ce que l\'on veut calculer : elle vient en premier. Ensuite, repère les mots qui renvoient à une autre étape.'
            });
          },
          // plus petit nombre d'essais, par le contraire de « au moins un »
          () => {
            const [debut, question, contraire, sans, essai, d] = pick(REPETES)(rnd(3, 5)), e = d - 1, essais = `${essai.split(' ')[1]}s`, P = (n) => 1 - (e / d) ** n, ajoute = (x) => Math.floor(x * d / 100) + 1;
            const [s, n] = cherche(() => { const x = pick([55, 60, 65, 70, 75, 80, 85, 90, 95, 98, 99]); let j = 1; while (P(j) <= x / 100) j++; return [x, j]; }, ([x, j]) => j > 2 && j < 9 && j !== d && j !== ajoute(x) && [j, j - 1].every((i) => Math.abs(P(i) - x / 100) > 0.002));
            const add = ajoute(s), val = (j) => { const v = Math.round(1000 * P(j)) / 1000; return `1 - \\left(${frac(e, d)}\\right)^{${j}} ${Math.abs(v - P(j)) < 1e-9 ? '=' : '\\approx'} ${nb(v)}`; };
            return exo({
              title: 'Combien d\'essais faut-il prévoir ?', skill: 'Utiliser l\'événement contraire',
              statement: `**Pour aller plus loin — Complément (utile en seconde).**\n\n${debut}\n\n**${question} dépasse $${s}\\,\\%$ ?**\n\n*La calculatrice est utile.*`,
              answer: rep(n), acceptedAnswers: [`${n} ${essais}`, `${n} fois`],
              hint1: `Pense à l'événement contraire : ${contraire}. Quelle est sa probabilité pour ${essai} ? Pour deux ${essais} ?`,
              hint2: `Pour ${essai}, la probabilité de ce contraire est $${frac(e, d)}$. Avec ${essai} de plus, elle est encore multipliée par $${frac(e, d)}$. Continue jusqu'à passer sous $${nb((100 - s) / 100)}$.`,
              solution: `On passe par l'événement contraire : ${contraire}.\n\nPour deux ${essais}, le tableau à double entrée a $${d} \\times ${d}$ cases, dont $${e} \\times ${e}$ ${sans}. La probabilité du contraire est donc $${frac(e, d)} \\times ${frac(e, d)}$. Avec ${essai} de plus, elle est encore multipliée par $${frac(e, d)}$.\n\nOn essaie plusieurs nombres de ${essais} :\n\n- pour $${n - 1}$ ${essais} : $${val(n - 1)}$, c'est moins que $${nb(s / 100)}$ ;\n- pour $${n}$ ${essais} : $${val(n)}$, c'est plus que $${nb(s / 100)}$.\n\nIl faut donc au moins $${n}$ ${essais}.`,
              fautes: F([[rep(add), `C'est ce qu'on obtient en additionnant les probabilités : $1$ chance sur $${d}$ à chaque essai. Or, même avec $${add}$ ${essais}, il est possible de ${contraire}.`], ...(d === add ? [] : [[rep(d), `Une chance sur $${d}$ ne garantit pas un succès en $${d}$ ${essais}. Calcule la probabilité de ${contraire} en $${d}$ ${essais}.`]]),
                [/./, `Vérifie ta réponse : calcule la probabilité de ${contraire} avec ce nombre de ${essais}, puis avec ${essai} de moins.`]])
            });
          }
        ]
      };
    }
  });
})();

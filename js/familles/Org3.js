/**
 * Org3 (3e, Fonctions linéaires et affines) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/Org3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, txt, fr, par, poly, repPoly, rep, pl, qcm, multi, tableau } = G.atelier;
  const { C, T, rect, cercle, polygone, fig, repere } = G.atelierFigures;

  const pas = ([a, b, p = 1]) => a + p * rnd(0, Math.round((b - a) / p));
  const Maj = (s) => s[0].toUpperCase() + s.slice(1);
  /** Exercice dont les erreurs prévues sont écrites en texte : le nombre 0 serait lu comme une erreur sans valeur */
  const exo = (o) => G.atelier.exo({ ...o, fautes: o.fautes.map(({ a, m }) => ({ a: [].concat(a).map((x) => (typeof x === 'number' ? rep(x) : x)), m })) });
  /** Somme en euros : « 2,60 » */
  const eur = (x) => (Math.round(x * 100) % 100 ? x.toFixed(2).replace('.', '{,}') : nb(Math.round(x)));

  // ------------------------------------------------------------------ situations affines, f(x) = ax + b
  /** [départ, variation, sens, récit, scène, f(x), sens de b, sens de a, sens de f(1), sens de x, question sur un écart] ; départ et variation : [min, max, pas] */
  const RECITS = [
    [[8, 20], [2, 5], 1, 'Une plante mesure #b cm. Elle grandit de #a cm par semaine.', 'Une plante grandit régulièrement.', 'la hauteur de la plante, en centimètres, au bout de $x$ semaines', 'la hauteur de la plante au départ', 'la hauteur gagnée chaque semaine', 'la hauteur de la plante au bout d\'une semaine', 'le nombre de semaines', 'De combien de centimètres la plante grandit-elle en #h semaines ?'],
    [[200, 400, 20], [15, 35, 5], -1, 'Une cuve contient #b L d\'eau de pluie. On en utilise #a L par jour pour le potager.', 'L\'eau de pluie d\'une cuve sert à arroser un potager.', 'le volume d\'eau qui reste, en litres, au bout de $x$ jours', 'le volume d\'eau au départ', 'le volume d\'eau utilisé chaque jour', 'le volume d\'eau qui reste au bout d\'un jour', 'le nombre de jours', 'De combien de litres le volume diminue-t-il en #h jours ?'],
    [[900, 1400, 50], [200, 350, 50], 1, 'Une randonneuse part à #b m d\'altitude. Elle monte de #a m par heure.', 'Une randonneuse monte vers un sommet.', 'son altitude, en mètres, au bout de $x$ heures', 'son altitude au départ', 'la hauteur montée chaque heure', 'son altitude au bout d\'une heure', 'le nombre d\'heures de marche', 'De combien de mètres monte-t-elle en #h heures ?'],
    [[20, 60, 5], [6, 15], 1, 'Une tirelire contient #b €. On y ajoute #a € chaque mois.', 'On met de l\'argent dans une tirelire tous les mois.', 'la somme, en euros, dans la tirelire au bout de $x$ mois', 'la somme dans la tirelire au départ', 'la somme ajoutée chaque mois', 'la somme dans la tirelire au bout d\'un mois', 'le nombre de mois', 'De combien d\'euros la somme augmente-t-elle en #h mois ?'],
    [[30, 80, 5], [14, 28], 1, 'Jade a déjà lu #b pages d\'un roman. Elle lit maintenant #a pages par jour.', 'Jade a commencé un roman et continue sa lecture.', 'le nombre de pages lues au bout de $x$ jours', 'le nombre de pages déjà lues au départ', 'le nombre de pages lues chaque jour', 'le nombre total de pages lues au bout d\'un jour', 'le nombre de jours', 'Combien de pages Jade lit-elle en #h jours ?'],
    [[14, 28], [6, 6], -1, 'Au niveau de la mer, il fait #b °C. La température baisse de #a °C par kilomètre d\'altitude.', 'Plus on monte en altitude, plus il fait froid.', 'la température, en degrés Celsius, à $x$ km d\'altitude', 'la température au niveau de la mer', 'la baisse de température pour chaque kilomètre', 'la température à un kilomètre d\'altitude', 'l\'altitude, en kilomètres', 'On monte de #h km. De combien de degrés la température baisse-t-elle ?'],
    [[30, 50, 5], [42, 60, 2], 1, 'Un plombier demande #b € pour se déplacer, puis #a € par heure de travail.', 'Un plombier vient réparer une fuite.', 'le prix à payer, en euros, pour $x$ heures de travail', 'le prix du déplacement', 'le prix d\'une heure de travail', 'le prix total pour une heure, déplacement compris', 'le nombre d\'heures de travail', 'Le travail dure #h heures de plus que prévu. De combien d\'euros le prix augmente-t-il ?']
  ];
  const recit = () => { const [B, A, s, t, scene, quoi, depart, taux, un, nombre, question] = pick(RECITS), b = pas(B), a = pas(A), v = (t2) => t2.replace('#a', `$${nb(a)}$`).replace('#b', `$${nb(b)}$`); return { a, b, s, dit: v(t), scene, quoi, depart, taux, un, nombre, question }; };
  /** Situations proportionnelles : b = 0 */
  const SIMPLES = [
    [[8, 15], 'Un robinet verse #a L d\'eau par minute dans une baignoire vide.', 'le volume d\'eau dans la baignoire, en litres, au bout de $x$ minutes', 'Au bout de $2$ minutes'],
    [[2.2, 3.4, 0.2], 'Au marché, un kilogramme de pommes coûte #a €.', 'le prix à payer, en euros, pour $x$ kg de pommes', 'Pour $2$ kg']
  ];

  const traduire = () => {
    const T = 'Traduire une situation par une expression', skill = 'Écrire l\'expression d\'une fonction';
    if (rnd(1, 4) === 1) {
      const [A, t, quoi, deux] = pick(SIMPLES), a = Math.round(pas(A) * 10) / 10;
      return exo({
        title: T, skill, answerType: 'developpement', answer: repPoly([a, 0]),
        statement: `${t.replace('#a', `$${eur(a)}$`)}\n\nOn note $f(x)$ ${quoi}. Donner l'expression de $f(x)$.`,
        hint1: `${deux}, quel calcul fais-tu ? Refais le même calcul avec $x$ à la place de $2$.`,
        hint2: `${deux}, on calcule $${eur(a)} \\times 2$. Remplace $2$ par $x$.`,
        solution: `${deux}, on calcule $${eur(a)} \\times 2$. Pour $x$, on calcule de même $${eur(a)} \\times x$.\n\nDonc $f(x) = ${poly([a, 0])}$. Rien ne s'ajoute au départ : la fonction est linéaire.`,
        fautes: [
          { a: [repPoly([1, a])], m: `Tu as ajouté $${eur(a)}$ une seule fois. ${deux}, on le compte deux fois : le calcul est une multiplication.` },
          { a: [`x/${txt(a)}`, `${txt(a)}/x`], m: 'Tu as divisé. Contrôle ta formule avec $x = 2$ : elle doit donner deux fois plus que pour $x = 1$.' }
        ]
      });
    }
    const { a, b, s, dit, quoi, depart, taux, un } = recit();
    return exo({
      title: T, skill, answerType: 'developpement', answer: repPoly([s * a, b]),
      statement: `${dit}\n\nOn note $f(x)$ ${quoi}. Donner l'expression de $f(x)$.`,
      hint1: 'Un des deux nombres est compté une seule fois, au départ. L\'autre se répète $x$ fois : lequel ?',
      hint2: `$${nb(a)}$ se répète $x$ fois : cela fait $${poly([a, 0])}$. ${s > 0 ? 'Ajoute-le au' : 'Retire-le du'} nombre de départ.`,
      solution: `• $${nb(b)}$, c'est ${depart} : on le compte une seule fois.\n• $${nb(a)}$, c'est ${taux} : on ${s > 0 ? 'l\'ajoute' : 'le retire'} $x$ fois, soit $${poly([a, 0])}$.\n\nDonc $f(x) = ${s > 0 ? poly([a, b]) : `${nb(b)} - ${poly([a, 0])}$, ou encore $f(x) = ${poly([-a, b])}`}$.\n\nContrôle avec $x = 1$ : $${nb(b)} ${s > 0 ? '+' : '-'} ${nb(a)} = ${nb(b + s * a)}$, c'est bien ${un}.`,
      fautes: [
        { a: [repPoly([b, a]), repPoly([b, -a])], m: 'Tu as échangé les rôles : la valeur de départ ne se répète pas. C\'est l\'autre nombre, celui qui se répète, qui multiplie $x$.' },
        { a: [repPoly([a + b, 0]), repPoly([b + s * a, 0])], m: 'Ta formule compte les deux nombres $x$ fois. Un seul des deux se répète : l\'autre n\'est compté qu\'une fois, au départ.' },
        { a: [repPoly([a, 0]), repPoly([-a, 0])], m: 'Pour $x = 0$, ta formule donne $0$. Relis la situation : au départ, ce n\'est pas $0$. Il manque un nombre.' },
        { a: [s > 0 ? repPoly([-a, b]) : repPoly([a, b]), repPoly([a, -b])], m: `Contrôle ta formule avec $x = 1$, puis $x = 2$ : le résultat doit ${s > 0 ? 'augmenter' : 'diminuer'} à chaque fois, en partant de $${nb(b)}$.` }
      ]
    });
  };

  const sensNombre = () => {
    const { a, b, s, scene, quoi, depart, taux, un, nombre } = cherche(recit, (r) => r.a !== r.b), surB = rnd(1, 2) === 1, fin = s < 0 && (!surB || rnd(1, 2) === 1);
    const f = fin || (s > 0 && rnd(1, 2) === 1) ? `${nb(b)} ${s > 0 ? '+' : '-'} ${poly([a, 0])}` : poly([s * a, b]);
    const faux = [
      surB ? [Maj(taux), 'C\'est le rôle de l\'autre nombre, écrit devant $x$. Calcule $f(0)$ : lequel des deux nombres reste ?']
        : [Maj(depart), 'Au départ, $x = 0$. Calcule $f(0)$ : le nombre écrit devant $x$ disparaît, ce n\'est donc pas lui.'],
      [Maj(un), 'Pour le savoir, on calcule $f(1)$ : les deux nombres de la formule servent, pas un seul.'],
      [Maj(nombre), 'Ça, c\'est $x$ : il change d\'un calcul à l\'autre. Le nombre de la question, lui, ne change jamais.']
    ];
    return qcm({
      title: 'Que représente ce nombre ?', skill: 'Interpréter les coefficients d\'une fonction affine',
      statement: `${scene} On note $f(x)$ ${quoi} :\n$$f(x) = ${f}$$\nQue représente le nombre $${nb(surB ? b : a)}$ ?`,
      bon: Maj(surB ? depart : taux), faux: melange(faux),
      hint1: 'Calcule $f(0)$, puis $f(1)$. Qu\'est-ce qui a changé ?',
      hint2: `$f(0) = ${nb(b)}$ et $f(1) = ${nb(b + s * a)}$. Entre les deux, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${nb(a)}$.`,
      solution: `${surB ? `On remplace $x$ par $0$ : $f(0) = ${nb(b)}$. C'est la valeur au départ.` : `$f(0) = ${nb(b)}$ et $f(1) = ${nb(b + s * a)}$. Quand $x$ augmente de $1$, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${nb(a)}$.`}\n\nLe nombre $${nb(surB ? b : a)}$ représente donc ${surB ? depart : taux}.`
    });
  };

  const DROITES = [C.bleu, C.rouge, C.vert, C.violet];
  const NOM = ['(d₁)', '(d₂)', '(d₃)', '(d₄)'];
  const coupDoeil = () => {
    const cas = pick(['lineaire', 'constante', 'baisse', 'monte', 'origine', 'origine']), P = [0.5, 1, 2], B = [-3, -2, -1, 1, 2, 3], k = pick(B);
    const distinctes = (l) => new Set(l.map((d) => d[1])).size === 4 && l.every(([a, b]) => Math.abs(b) <= 3) && new Set(l.map((d) => d.join())).size === 4;
    const D = cas === 'origine'
      ? cherche(() => { const z = pick([1, -1, 0.5, -0.5]); return [[pick([-2, -1, -0.5, 0.5, 1, 2]), k], [z, -z * k], [k, pick([0, ...B])], [pick([-1, 1, 0.5]), pick([0, ...B])]]; }, (l) => distinctes(l) && l[0][0] !== k && l.every(([, b]) => b % 1 === 0))
      : cherche(() => [[cas === 'baisse' ? pick(P) : cas === 'monte' ? -pick(P) : pick([1, -1]) * pick(P), 0], [0, pick(B)], [pick(P), pick(B)], [-pick(P), pick(B)]], distinctes);
    const juste = { lineaire: 0, constante: 1, monte: 2, baisse: 3, origine: 0 }[cas], M = melange([0, 1, 2, 3]), rang = (i) => `$(d_${M.indexOf(i) + 1})$`;
    const demande = { lineaire: 'représente une fonction linéaire', constante: 'représente une fonction constante', monte: 'a un coefficient directeur positif', baisse: 'a un coefficient directeur négatif', origine: `a pour ordonnée à l'origine $${nb(k)}$` }[cas];
    const pourquoi = ([a, b]) => {
      const sens = a > 0 ? 'monte' : 'descend';
      if (cas === 'lineaire') return a ? `Cette droite coupe l'axe vertical en $${nb(b)}$, pas en $0$. Avec une fonction linéaire, l'image de $0$ est $0$.` : 'Cette droite est horizontale : la fonction est constante. Avec une fonction linéaire, l\'image de $0$ est $0$.';
      if (cas === 'constante') return `Cette droite ${sens} : les images changent quand $x$ change. Avec une fonction constante, elles sont toutes égales.`;
      if (cas === 'origine') return -b / a === k ? `C'est sur l'axe horizontal que cette droite passe en $${nb(k)}$. L'ordonnée à l'origine se lit sur l'axe vertical.` : a === k ? `$${nb(k)}$ est le coefficient directeur de cette droite. Pour l'ordonnée à l'origine, regarde où elle coupe l'axe vertical.` : `Cette droite coupe l'axe vertical en $${nb(b)}$. C'est là, pour $x = 0$, qu'on lit l'ordonnée à l'origine.`;
      return a ? `Suis cette droite de gauche à droite : elle ${sens}. Son coefficient directeur est donc ${a > 0 ? 'positif' : 'négatif'}.` : 'Cette droite est horizontale : son coefficient directeur est $0$, ni positif ni négatif.';
    };
    const [aj, bj] = D[juste];
    return qcm({
      title: 'Reconnaître une droite d\'un coup d\'œil', skill: 'Lire une droite',
      statement: `Quelle droite ${demande} ?\n\n${repere({ x: [-4, 4], y: [-4, 4], pasX: 1, pasY: 1, courbes: M.map((i, r) => ({ f: (x) => D[i][0] * x + D[i][1], nom: NOM[r], c: DROITES[r], passe: [0, 1] })) })}`,
      bon: rang(juste), faux: melange([0, 1, 2, 3].filter((i) => i !== juste)).map((i) => [rang(i), pourquoi(D[i])]),
      hint1: { lineaire: 'Avec une fonction linéaire, quelle est l\'image de $0$ ?', constante: 'Une fonction constante donne toujours le même résultat. À quoi ressemble sa droite ?', monte: 'Suis chaque droite de gauche à droite, comme quand tu lis.', baisse: 'Suis chaque droite de gauche à droite, comme quand tu lis.', origine: 'L\'ordonnée à l\'origine se lit sur un seul des deux axes. Lequel ?' }[cas],
      hint2: { lineaire: 'Sa droite passe par l\'origine du repère, le point $(0 ; 0)$.', constante: 'Cherche une droite horizontale.', monte: 'Coefficient directeur positif : la droite monte.', baisse: 'Coefficient directeur négatif : la droite descend.', origine: `Cherche la droite qui passe par le point $(0 ; ${nb(k)})$, sur l'axe vertical.` }[cas],
      solution: `${{ lineaire: `La droite ${rang(juste)} passe par l'origine du repère : l'image de $0$ est $0$. La fonction s'écrit $f(x) = ${poly([aj, 0])}$, elle est linéaire.`, constante: `La droite ${rang(juste)} est horizontale : toutes les images valent $${nb(bj)}$. La fonction s'écrit $f(x) = ${nb(bj)}$, elle est constante.`, monte: `La droite ${rang(juste)} est la seule qui monte de gauche à droite : son coefficient directeur est positif.`, baisse: `La droite ${rang(juste)} est la seule qui descend de gauche à droite : son coefficient directeur est négatif.`, origine: `La droite ${rang(juste)} coupe l'axe vertical au point $(0 ; ${nb(k)})$ : son ordonnée à l'origine est $${nb(k)}$.` }[cas]}`
    });
  };

  // ------------------------------------------------------------------ palier 2
  const de = (s) => (/^[aeéiouh]/.test(s) ? `d'${s}` : `de ${s}`);
  /** Deux tarifs, en carreaux : sans carte y = αx, avec carte y = βx + γ ; largeur du graphique */
  const GRAPHES = [[1, 0.5, 2, 10], [1, 0.5, 3, 10], [1, 0.5, 4, 10], [1, 0, 4, 10], [1, 0, 6, 10], [1, 0, 7, 10], [2, 1, 2, 6], [2, 1, 3, 6], [2, 1, 4, 6], [1.5, 0.5, 4, 8], [1.5, 0.5, 6, 8], [1.5, 1, 2, 8], [1.5, 1, 3, 8], [2, 0.5, 3, 6], [2, 0.5, 6, 6], [2, 0, 6, 6]];
  /** [lieu, un, des, euros par carreau] */
  const LIEUX = [['À la patinoire', 'entrée', 'entrées', [4, 5]], ['Au bowling', 'partie', 'parties', [4, 5]], ['À la laverie', 'lavage', 'lavages', [4, 5]], ['Au manège', 'tour', 'tours', [2]], ['Au karting', 'session', 'sessions', [10]]];
  const deuxTarifs = () => {
    const [lieu, un, des, P] = pick(LIEUX), p = pick(P), cas = pick(['egal', 'ecart', 'budget']), ent = (...l) => l.every((v) => v % 1 === 0);
    // m : nombre donné ; k : budget, en carreaux ; tout se lit sur le quadrillage
    const { g: [a, b, c, X], m, k } = cherche(() => ({ g: pick(GRAPHES), m: rnd(2, 10), k: rnd(3, 12) }), ({ g: [i, j, l, z], m: u, k: v }) => (cas === 'egal' || (cas === 'ecart' ? u <= z && u !== l / (i - j) && ent(i * u, j * u) && 2 * i * u !== j * u + l && i * u !== 2 * (j * u + l)
      : j > 0 && v <= i * z && v > l && ent(v / i, (v - l) / j) && (v - l) / j <= z && v / i !== (v - l) / j)));
    const n = c / (a - b), sans = (x) => a * x * p, avec = (x) => (b * x + c) * p, qui = (q) => `$${nb(q)}$ ${pl(q, un, des)}`, u = k / a, v = (k - c) / b;
    const D = Math.abs(sans(m) - avec(m)), [bas, prix] = sans(m) < avec(m) ? ['sans', avec(m)] : ['avec', sans(m)];
    const o = cas === 'egal' ? {
      d: `Pour combien ${de(des)} le prix est-il le même avec et sans carte ?`, answer: rep(n), acceptedAnswers: [`${rep(n)} ${pl(n, un, des)}`],
      hint1: 'Que font les deux droites quand les deux prix sont égaux ?', hint2: 'Repère le point où les droites se coupent, puis descends jusqu\'à l\'axe horizontal.',
      solution: `Les deux droites se coupent au point $(${nb(n)} ; ${nb(sans(n))})$.\n\nPour ${qui(n)}, le prix est donc le même avec et sans carte : $${nb(sans(n))}$ €.`,
      fautes: [{ a: sans(n), m: `C'est un prix, lu sur l'axe vertical. On demande un nombre ${de(des)} : il se lit sur l'axe horizontal.` }]
    } : cas === 'ecart' ? {
      d: `Pour ${qui(m)}, combien d'euros économise-t-on avec le tarif le moins cher ?`, answer: rep(D),
      hint1: `Pars de $${m}$ sur l'axe horizontal. En montant, tu rencontres les deux droites.`, hint2: `Pour ${qui(m)}, on paie $${nb(sans(m))}$ € sans carte. Lis aussi le prix avec carte, puis compare.`,
      solution: `Au-dessus de $${m}$, on lit $${nb(sans(m))}$ € sans carte et $${nb(avec(m))}$ € avec carte.\n\n$${nb(prix)} - ${nb(prix - D)} = ${nb(D)}$ : on économise $${nb(D)}$ € en payant ${bas} carte.`,
      fautes: [{ a: [rep(sans(m)), rep(avec(m))], m: 'C\'est un des deux prix. L\'économie est l\'écart entre les deux droites : lis aussi l\'autre prix.' }]
    } : {
      d: `Avec $${nb(k * p)}$ €, combien ${de(des)} peut-on payer au maximum ?`, answer: rep(Math.max(u, v)), acceptedAnswers: [`${rep(Math.max(u, v))} ${pl(Math.max(u, v), un, des)}`],
      hint1: `Pars de $${nb(k * p)}$ € sur l'axe vertical. À cette hauteur, tu rencontres les deux droites.`, hint2: `Sans carte, on peut payer ${qui(u)}. Lis aussi le nombre avec carte, puis choisis.`,
      solution: `À la hauteur $${nb(k * p)}$, on lit $${nb(u)}$ sur la droite « sans carte » et $${nb(v)}$ sur la droite « avec carte ».\n\nLe plus grand nombre est $${nb(Math.max(u, v))}$ : on peut payer ${qui(Math.max(u, v))} au maximum, ${u > v ? 'sans' : 'avec'} carte.`,
      fautes: [{ a: Math.min(u, v), m: 'Tu as suivi une seule des deux droites. Avec la même somme, l\'autre tarif permet d\'aller plus loin.' }]
    };
    const dessin = repere({
      x: [0, X], y: [0, a * X * p], pasX: 1, pasY: p, dit: `Prix total, en euros, selon le nombre ${de(des)}. Sans carte : droite qui passe par (0 ; 0) et (${X} ; ${txt(sans(X))}). Avec carte : droite qui passe par (0 ; ${txt(avec(0))}) et (${X} ; ${txt(avec(X))}).`, courbes: [{ f: sans, nom: 'sans carte', c: C.bleu, passe: [0, X] }, { f: avec, nom: 'avec carte', c: C.rouge, passe: [0, X] }],
      plus: ({ X: x, Y: y }) => T(x(X) + 8, y(0) + 34, `nombre ${de(des)}`, { a: 'end', t: 12, c: C.gris }) + T(x(0) - 8, y(a * X * p) - 22, 'prix (en €)', { a: 'start', t: 12, c: C.gris })
    });
    return exo(Object.assign({ title: 'Lire deux tarifs sur un même graphique', skill: 'Comparer deux fonctions sur un graphique', statement: `${lieu}, on peut payer **sans carte**, ou acheter d'abord une carte et ${b ? 'payer moins cher ensuite' : 'ne plus rien payer ensuite'} (**avec carte**). Voici le prix total selon le nombre ${de(des)}.\n\n${dessin}\n\n${o.d}` }, o, { d: undefined }));
  };

  /** [phrase, frais, des, quantités, prix à l'unité] */
  const FRAIS = [
    ['Une imprimerie demande #f € pour régler la machine, puis le même prix pour chaque affiche.', [20, 40, 5], 'affiches', [20, 30, 40], [1.5, 2, 2.5]],
    ['Un restaurant demande #f € pour la livraison, puis le même prix pour chaque pizza.', [3, 7], 'pizzas', [2, 3, 4], [9, 10, 11, 12]],
    ['Un fleuriste demande #f € pour la livraison, puis le même prix pour chaque rose.', [5, 9], 'roses', [6, 8, 10], [2, 2.5, 3]],
    ['Un jardinier demande #f € pour le déplacement, puis le même prix pour chaque heure de travail.', [15, 30, 5], 'heures de travail', [2, 3, 4], [25, 28, 30, 32]]
  ];
  const fraisFixes = () => {
    const [t, F, des, N, U] = pick(FRAIS), [f, u, q, k] = cherche(() => [pas(F), pick(U), pick(N), pick([2, 2, 3, 0.5])], (l) => l[3] > 1 || (2 * l[1] * l[2] !== 3 * l[0] && l[1] * l[2] !== l[0])), n = k < 1 ? 2 * q : q, m = k * n, P = f + u * n, R = f + u * m;
    const combien = k < 1 ? 'deux fois moins' : k === 2 ? 'deux fois plus' : 'trois fois plus', op = k < 1 ? '\\div 2' : `\\times ${k}`;
    return exo({
      title: 'Des frais qui ne se paient qu\'une fois', skill: 'Distinguer fonction affine et proportionnalité', answer: rep(R),
      statement: `${t.replace('#f', `$${f}$`)} Pour $${n}$ ${des}, on paie $${nb(P)}$ € en tout.\n\nCombien d'euros paie-t-on en tout pour $${m}$ ${des} ?`,
      hint1: `De $${n}$ à $${m}$ ${des}, qu'est-ce qui change dans le prix ? Et qu'est-ce qui ne change pas ?`, hint2: `Sans les frais, on paie $${nb(P)} - ${f} = ${nb(P - f)}$ € pour $${n}$ ${des}.`,
      solution: `• Sans les frais, $${n}$ ${des} coûtent $${nb(P)} - ${f} = ${nb(P - f)}$ €.\n• Pour ${combien} ${de(des)}, on paie $${nb(P - f)} ${op} = ${nb(R - f)}$ €.\n• On ajoute les frais, une seule fois : $${nb(R - f)} + ${f} = ${nb(R)}$ €.\n\nOn paie $${nb(R)}$ € en tout, et non $${nb(P)} ${op} = ${eur(P * k)}$ € : avec des frais fixes, le prix n'est pas proportionnel à la quantité.`,
      fautes: [
        { a: P * k, m: `Tu as ${k < 1 ? 'divisé' : 'multiplié'} tout le prix par $${k < 1 ? 2 : k}$, frais compris. Or les frais ne changent pas : mets-les à part d'abord.` },
        { a: R - f, m: 'C\'est le prix sans les frais. Ils ne dépendent pas de la quantité, mais il faut les payer une fois.' },
        { a: P * k + f, m: 'Tu as ajouté les frais à un prix qui les contenait déjà. Retire-les d\'abord, puis remets-les à la fin.' },
        { a: P - f, m: `Bonne première étape : tu as retiré les frais. Il reste à passer à $${m}$ ${des}, puis à remettre les frais.` }
      ]
    });
  };

  const ecarts = () => {
    const T = 'Raisonner sur les écarts', skill = 'Utiliser le coefficient directeur comme une variation', cas = pick(['recit', 'recit', 'lettre', 'retour']);
    if (cas === 'recit') {
      const { a, b, s, scene, quoi, taux, question } = recit(), h = rnd(2, 5), E = a * h;
      return exo({
        title: T, skill, answer: rep(E), ...(/pages/.test(quoi) ? { acceptedAnswers: [`${rep(E)} pages`] } : {}), statement: `${scene} On note $f(x)$ ${quoi} :\n$$f(x) = ${s > 0 && rnd(1, 2) === 1 ? poly([a, b]) : `${nb(b)} ${s > 0 ? '+' : '-'} ${poly([a, 0])}`}$$\n${question.replace('#h', `$${h}$`)}`,
        hint1: 'On cherche un écart entre deux résultats. Le nombre de départ compte-t-il ?', hint2: `Quand $x$ augmente de $1$, le résultat change de $${nb(a)}$. Ici, $x$ augmente de $${h}$.`,
        solution: `Le nombre $${nb(a)}$, écrit devant $x$, représente ${taux}.\n\nQuand $x$ augmente de $${h}$, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${h} \\times ${nb(a)} = ${nb(E)}$. Le nombre $${nb(b)}$ ne compte pas : il est le même avant et après.`,
        fautes: [{ a: [rep(b + s * E), rep(b + E)], m: `Tu as calculé une valeur de $f(x)$, avec le nombre de départ. On demande seulement de combien le résultat a changé.` }, { a, m: 'C\'est l\'écart quand $x$ augmente de $1$ seulement. Relis de combien $x$ augmente ici.' }]
      });
    }
    const a = pick([2, 3, 4, 5, 6, 1.5, 2.5]), s = cas === 'retour' ? 1 : pick([1, -1]), b = rnd(-9, 9, [0]), h = rnd(2, 9) * (a % 1 ? 2 : 1), E = a * h, sens = s > 0 ? 'augmente' : 'diminue';
    const f = `$f$ est la fonction affine définie par $f(x) = ${poly([s * a, b])}$.`;
    if (cas === 'lettre') {
      return exo({
        title: T, skill, answer: rep(E), statement: `${f}\n\nQuand $x$ augmente de $${h}$, de combien $f(x)$ ${sens}-t-il ?`,
        hint1: `De combien $f(x)$ ${sens}-t-il quand $x$ augmente de $1$ ?`, hint2: `$f(x)$ ${sens} de $${nb(a)}$ chaque fois que $x$ augmente de $1$.`,
        solution: `Quand $x$ augmente de $1$, $f(x)$ ${sens} de $${nb(a)}$. Quand $x$ augmente de $${h}$, $f(x)$ ${sens} donc de $${h} \\times ${nb(a)} = ${nb(E)}$.\n\nContrôle : $f(0) = ${nb(b)}$ et $f(${h}) = ${nb(b + s * E)}$. L'écart est bien $${nb(E)}$.`,
        fautes: [{ a: [rep(b + s * E), rep(b + E)], m: `Tu as calculé une image. On cherche un écart : compare $f(0)$ et $f(${h})$, par exemple.` }, { a, m: 'C\'est l\'écart quand $x$ augmente de $1$ seulement. Relis de combien $x$ augmente ici.' }]
      });
    }
    return exo({
      title: T, skill, answer: rep(h), statement: `${f}\n\nDe combien faut-il augmenter $x$ pour que $f(x)$ augmente de $${nb(E)}$ ?`,
      hint1: 'De combien $f(x)$ augmente-t-il quand $x$ augmente de $1$ ?', hint2: `$f(x)$ augmente de $${nb(a)}$ à chaque fois. Combien de fois faut-il le faire pour gagner $${nb(E)}$ ?`,
      solution: `Quand $x$ augmente de $1$, $f(x)$ augmente de $${nb(a)}$. Pour gagner $${nb(E)}$, il faut donc augmenter $x$ de $${nb(E)} \\div ${nb(a)} = ${h}$.\n\nContrôle : $f(0) = ${nb(b)}$ et $f(${h}) = ${nb(b + E)}$. L'écart est bien $${nb(E)}$.`,
      fautes: [{ a: (E - b) / a, m: `Tu as cherché $x$ tel que $f(x) = ${nb(E)}$. Or $${nb(E)}$ est une augmentation : le nombre $${nb(b)}$ ne compte pas.` }, { a: E * a, m: `Tu as multiplié par $${nb(a)}$. Quand $x$ augmente de $1$, $f(x)$ gagne déjà $${nb(a)}$ : cherche combien de fois.` }]
    });
  };

  // ------------------------------------------------------------------ palier 3
  /** [récit, mesure, unité de y, unité de x, taille d'un pas de x, sens, variation par pas, départ, question, sujet et verbe, participe] */
  const MESURES = [
    ['Au printemps, une couche de neige fond régulièrement.', 'elle mesure', 'cm', 'jours', 1, -1, [4, 9], [70, 120], 'Combien de centimètres la couche mesurait-elle au départ ?', 'la couche perd', 'perdu'],
    ['Une voiture consomme toujours autant d\'essence pour $100$ km.', 'il reste', 'L', 'km', 100, -1, [5, 7], [48, 60], 'Combien de litres d\'essence y avait-il au départ ?', 'la voiture consomme', 'consommé'],
    ['Un bambou grandit chaque jour de la même hauteur.', 'il mesure', 'cm', 'jours', 1, 1, [7, 15], [30, 80], 'Combien de centimètres mesurait-il au départ ?', 'le bambou gagne', 'gagné'],
    ['Pendant une crue, le niveau d\'une rivière monte régulièrement.', 'il est de', 'cm', 'heures', 1, 1, [6, 15], [50, 110], 'Quel était le niveau au départ, en centimètres ?', 'le niveau gagne', 'gagné']
  ];
  const versDepart = () => {
    const [t, mesure, u, ux, k, s, A, B, question, agit, fait] = pick(MESURES), a = pas(A), b = pas(B), [i, d] = cherche(() => [rnd(2, 4), rnd(2, 5)], ([p, q]) => p !== q && b + s * a * (p + q) > 5);
    const j = i + d, y = (n) => b + s * a * n, E = a * d, un = k === 1 ? `par ${ux === 'heures' ? 'heure' : 'jour'}` : `pour $${k}$ km`;
    return exo({
      title: 'Deux mesures pour retrouver le départ', skill: 'Retrouver une fonction affine avec deux valeurs', answer: rep(b),
      statement: `${t} Après $${k * i}$ ${ux}, ${mesure} $${y(i)}$ ${u}. Après $${k * j}$ ${ux}, ${mesure} $${y(j)}$ ${u}.\n\n${question}`,
      hint1: `Compare les deux mesures : quel est l'écart, et en combien ${de(ux)} ?`,
      hint2: `Entre les deux mesures, ${agit} $${E}$ ${u} en $${k * d}$ ${ux}. Calcule ce que ${agit} ${un}, puis reviens au départ.`,
      solution: `• Entre les deux mesures, il y a $${k * j} - ${k * i} = ${k * d}$ ${ux}, et ${agit} $${s > 0 ? `${y(j)} - ${y(i)}` : `${y(i)} - ${y(j)}`} = ${E}$ ${u}.\n• $${E} \\div ${d} = ${a}$ : ${agit} $${a}$ ${u} ${un}.\n• Pendant les $${k * i}$ ${ux === 'heures' ? 'premières' : 'premiers'} ${ux}, cela fait $${i} \\times ${a} = ${i * a}$ ${u} ${s > 0 ? 'de plus' : 'de moins'}.\n• On revient au départ : $${y(i)} ${s > 0 ? '-' : '+'} ${i * a} = ${b}$.\n\nLa réponse est $${b}$ ${u}. C'est la valeur pour $x = 0$ : l'ordonnée à l'origine de la fonction affine.`,
      fautes: [
        { a, m: `C'est ce que ${agit} ${un}. Il reste à revenir au départ, $${k * i}$ ${ux} avant la première mesure.` },
        { a: y(2 * i), m: `Tu as continué dans le même sens. Pour revenir au départ, on ${s > 0 ? 'retire' : 'rajoute'} ce qui a été ${fait}.` },
        { a: y(i) - s * a, m: `Tu es revenu d'un seul pas en arrière. Entre le départ et la première mesure, il y a $${k * i}$ ${ux}.` },
        { a: y(i) - s * E, m: `Tu as ${s > 0 ? 'retiré' : 'rajouté'} tout l'écart entre les deux mesures. Or cet écart correspond à $${k * d}$ ${ux}, pas à $${k * i}$.` }
      ]
    });
  };

  const valeurFausse = () => {
    const a = pick([2, 3, 4, 5, -2, -3, -4, -5]), b = rnd(-9, 9), w = rnd(1, 3), f = (x) => a * x + b;
    // la colonne fausse suit un saut de 2 ou 3 : l'élève n'a ajouté a qu'une fois
    const X = cherche(() => { const l = [rnd(-4, 0)]; for (let i = 0; i < 4; i++) l.push(l[i] + pick([1, 1, 2, 3])); return l; }, (l) => l[w] - l[w - 1] > 1 && l[w + 1] - l[w] !== l[w] - l[w - 1] && f(l[w - 1]) !== 0 && f(l[w + 1]) !== 2 * a && f(l[w - 1]) + f(l[w + 1]) !== 2 * a);
    const Y = X.map(f), juste = Y[w], g = X[w] - X[w - 1]; Y[w] = Y[w - 1] + a;
    const p = w === 1 ? 2 : 0, pente = (i) => `de $${X[i]}$ à $${X[i + 1]}$ : $${X[i + 1] - X[i] === 1 ? `${Y[i + 1]} - ${par(Y[i])}` : `\\dfrac{${Y[i + 1]} - ${par(Y[i])}}{${X[i + 1] - X[i]}}`} = ${fr(Y[i + 1] - Y[i], X[i + 1] - X[i])}$`;
    return exo({
      title: 'Une valeur fausse dans un tableau', skill: 'Reconnaître une fonction affine dans un tableau', answer: rep(juste),
      statement: `Un élève a calculé cinq images par une fonction affine $f$. Une seule est fausse.${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$f(x)$', ...Y.map((y) => `$${y}$`)]])}Quelle valeur faut-il écrire à la place de l'image fausse ?`,
      hint1: 'Quand $x$ augmente de $1$, $f(x)$ change toujours du même nombre. Regarde bien les sauts de la première ligne.',
      hint2: `De $x = ${X[p]}$ à $x = ${X[p + 1]}$, tout est juste : le coefficient directeur est $${a}$. Contrôle les autres colonnes.`,
      solution: `On calcule le coefficient directeur entre deux colonnes voisines :\n${[0, 1, 2, 3].map((i) => `• ${pente(i)}`).join(' ;\n')}.\n\nLes deux résultats qui ne valent pas $${a}$ utilisent tous les deux $f(${X[w]})$ : c'est l'image fausse.\n\nDe $${X[w - 1]}$ à $${X[w]}$, $x$ augmente de $${g}$, donc $f(${X[w]}) = ${Y[w - 1]} + ${g} \\times ${par(a)} = ${juste}$. L'élève avait oublié que $x$ augmente de $${g}$, et non de $1$.`,
      fautes: [
        { a: Y[w], m: 'Tu as trouvé la colonne qui ne va pas. Mais cette valeur est la fausse : calcule maintenant celle qui devrait y être.' },
        { a: (Y[w - 1] + Y[w + 1]) / 2, m: 'Tu as pris le milieu des deux images voisines. Or, sur la première ligne, les nombres ne sont pas régulièrement espacés.' },
        { a: Y[w + 1] - a, m: 'Tu as reculé d\'une colonne comme si $x$ changeait de $1$. Regarde l\'écart sur la première ligne.' },
        { a, m: 'C\'est le coefficient directeur : bonne première étape. Sers-t\'en pour trouver la colonne fausse, puis la corriger.' }
      ].filter((e) => e.a !== juste)
    });
  };

  /** [récit, lieu, vitesses, km par carreau] : le trait passe par des nœuds à 0, 20 et 40 min */
  const TRAJETS = [
    ['Un train roule à vitesse constante.', 'à la gare', [60, 90, 120], 10],
    ['Une cycliste roule à vitesse constante.', 'au village', [12, 18, 24], 2],
    ['Un bateau avance à vitesse constante.', 'au port', [15, 30, 45], 5],
    ['Un randonneur marche à vitesse constante.', 'au refuge', [3, 6], 1]
  ];
  const vitesseLue = () => {
    const [t, lieu, V, p] = pick(TRAJETS), v = pick(V), s = pick([1, 1, -1]), E = v / 3, bout = Math.ceil(v * 50 / 60 / p - 1e-9) * p, m = p * cherche(() => rnd(0, 3), (k) => s > 0 || ![1, 4 / 3, 5 / 3].some((c) => Math.abs(bout + p * k - c * v) < 1e-9)), M = bout + m;
    const d = s > 0 ? m : M, f = (x) => d + s * v * x / 60, dix = (x) => rep(Math.round(x * 100) / 100), partiel = [10, 20, 30, 40, 50].map((x) => dix(v * x / 60)); // d : distance à midi
    return exo({
      title: 'Lire une vitesse sur un graphique', skill: 'Interpréter un coefficient directeur', answer: rep(v),
      statement: `${t} Le graphique donne sa distance ${lieu} ${s > 0 ? 'de départ' : 'd\'arrivée'}, en kilomètres, selon le temps écoulé depuis midi.\n\n${repere({
        x: [0, 50], y: [0, M], pasX: 10, pasY: p, courbes: [{ f, c: C.bleu, passe: [0, 20, 40] }],
        plus: ({ X, Y }) => T(X(50) + 8, Y(0) + 34, 'temps (en min)', { a: 'end', t: 12, c: C.gris }) + T(X(0) - 8, Y(M) - 22, 'distance (en km)', { a: 'start', t: 12, c: C.gris })
      })}\n\nQuelle est sa vitesse, en km/h ?`,
      hint1: 'Choisis deux points faciles à lire. De combien la distance change-t-elle entre les deux, et en combien de minutes ?',
      hint2: `En $20$ min, la distance passe de $${nb(d)}$ km à $${nb(f(20))}$ km. Combien de fois $20$ min y a-t-il dans une heure ?`,
      solution: `• À midi, on lit $${nb(d)}$ km. Au bout de $20$ min, on lit $${nb(f(20))}$ km.\n• En $20$ min, la distance ${s > 0 ? 'augmente' : 'diminue'} de $${nb(Math.max(d, f(20)))} - ${nb(Math.min(d, f(20)))} = ${nb(E)}$ km.\n• Dans une heure, il y a $3$ fois $20$ min : $3 \\times ${nb(E)} = ${nb(v)}$ km.\n\nLa vitesse est de $${nb(v)}$ km/h.${s < 0 ? ' La droite descend, car on se rapproche de l\'arrivée, mais une vitesse est un nombre positif.' : d === 1 ? ' Le kilomètre lu à midi ne compte pas : il a été parcouru avant.' : d ? ` Les $${nb(d)}$ km lus à midi ne comptent pas : ils ont été parcourus avant.` : ''}`,
      fautes: [
        ...(d ? [{ a: [20, 40, 50].map((x) => dix(f(x) * 60 / x)).filter((x) => x !== '0' && !partiel.includes(x)), m: 'Tu as divisé une distance lue par le temps. À midi, la distance n\'était pas $0$ : cherche plutôt de combien elle a changé.' }] : []),
        { a: partiel, m: 'C\'est la distance parcourue en moins d\'une heure. La vitesse en km/h est la distance parcourue en une heure entière.' },
        { a: rep(Math.round(v / 60 * 1000) / 1000), m: 'C\'est une vitesse en kilomètres par minute. On la veut en kilomètres par heure : une heure contient soixante minutes.' }
      ]
    });
  };

  const evolutions = () => {
    const pc = (x) => `$${nb(x)}\\,\\%$`, n = (x) => `$${nb(Math.round(x * 1e4) / 1e4)}$`, t = rnd(2, 9), r = pick([10, 20, 30, 40, 60, 70, 80, 90]), d = pick([10, 20, 30, 40]), e = pick([10, 30, 40, 50]), V = () => rnd(1, 2) === 1;
    const reste = (1 - d / 100) ** 2, retour = (1 + e / 100) * (1 - e / 100);
    const paires = [
      V() ? { t: `Augmenter de ${pc(t)}, c'est multiplier par ${n(1 + t / 100)}.`, v: true, p: `On garde $100\\,\\%$ et on ajoute ${pc(t)} : cela fait ${pc(100 + t)}, soit ${n(1 + t / 100)}.` }
        : { t: `Augmenter de ${pc(t)}, c'est multiplier par ${n(1 + t / 10)}.`, v: false, p: `Multiplier par ${n(1 + t / 10)}, c'est augmenter de ${pc(10 * t)}. Pour ${pc(t)}, on multiplie par ${n(1 + t / 100)}.` },
      V() ? { t: `Multiplier par ${n(r / 100)}, c'est baisser de ${pc(100 - r)}.`, v: true, p: `Il reste ${pc(r)} de la valeur, donc elle a baissé de $100\\,\\% - ${r}\\,\\% = ${100 - r}\\,\\%$.` }
        : { t: `Multiplier par ${n(r / 100)}, c'est baisser de ${pc(r)}.`, v: false, p: `${pc(r)}, c'est ce qui reste. La baisse est de $100\\,\\% - ${r}\\,\\% = ${100 - r}\\,\\%$.` },
      { t: `Baisser de ${pc(d)}, puis encore de ${pc(d)}, c'est baisser de ${pc(2 * d)}.`, v: false, p: `$${nb(1 - d / 100)} \\times ${nb(1 - d / 100)} = ${nb(Math.round(reste * 1e4) / 1e4)}$ : il reste ${pc(Math.round(reste * 100))}, la baisse est de ${pc(Math.round(100 - reste * 100))}. La seconde baisse porte sur une valeur plus petite.` },
      V() ? { t: 'Augmenter de $100\\,\\%$, c\'est doubler.', v: true, p: 'On ajoute la valeur entière à elle-même : $1 + 1 = 2$.' } : { t: 'Augmenter de $200\\,\\%$, c\'est doubler.', v: false, p: '$1 + 2 = 3$ : augmenter de $200\\,\\%$, c\'est tripler. Doubler, c\'est augmenter de $100\\,\\%$.' },
      V() ? { t: 'Doubler, puis baisser de $50\\,\\%$, c\'est revenir au départ.', v: true, p: '$2 \\times 0{,}5 = 1$ : on retrouve la valeur de départ.' } : { t: `Augmenter de ${pc(e)}, puis baisser de ${pc(e)}, c'est revenir au départ.`, v: false, p: `$${nb(1 + e / 100)} \\times ${nb(1 - e / 100)} = ${nb(Math.round(retour * 1e4) / 1e4)}$ : ce n'est pas $1$. La baisse porte sur une valeur plus grande que la hausse.` }
    ];
    const propositions = cherche(() => tire(paires, 4), (l) => l.some((x) => x.v) || !paires.some((x) => x.v));
    if (!propositions.some((x) => x.v)) propositions[0] = { t: 'Baisser de $50\\,\\%$, c\'est diviser par $2$.', v: true, p: 'On multiplie par $1 - 0{,}5 = 0{,}5$, ce qui revient à diviser par $2$.' };
    return multi({
      titre: 'Hausses et baisses : quelles phrases sont vraies ?', competence: 'Utiliser un coefficient multiplicateur', sujet: 'Voici quatre phrases sur des hausses et des baisses.', question: 'Quelles phrases sont vraies ?', propositions,
      indice: 'Essaie chaque phrase avec une valeur de départ de $100$.', indice2: 'Une hausse ou une baisse, c\'est une multiplication : écris le coefficient de chaque phrase.'
    });
  };

  // ------------------------------------------------------------------ palier 4
  /** n tables bout à bout : c chaises sur chaque long côté, e à chaque bout ; le tout centré */
  const rangee = (n, c, e, y) => {
    const w = 20 * c + 8, x0 = -n * w / 2; let s = '';
    for (let i = 0; i < n; i++) {
      s += rect(x0 + i * w, y, w, 30, { fond: C.orange, f: 0.25, w: 1.6 });
      for (let k = 0; k < c; k++) for (const h of [y - 9, y + 39]) s += cercle(x0 + i * w + 14 + 20 * k, h, 5.5, { fond: C.bleu, f: 0.7, c: C.bleu, w: 1 });
    }
    for (let k = 0; k < e; k++) for (const x of [x0 - 9, x0 + n * w + 9]) s += cercle(x, y + (e === 1 ? 15 : 7 + 16 * k), 5.5, { fond: C.bleu, f: 0.7, c: C.bleu, w: 1 });
    return s;
  };
  const tables = () => {
    const [c, e] = pick([[2, 1], [3, 1], [2, 2], [3, 2]]), a = 2 * c, b = 2 * e, [n, t] = cherche(() => [rnd(7, 18), rnd(1, b)], ([p, q]) => p !== a + b && (q === b || Math.ceil((a * p + q) / (a + b)) !== p - 1)), N = a * n + t, places = (k) => a * k + b, exact = t === b, x = Math.round((N - b) / a * 100) / 100;
    const dessin = fig(`Tables rectangulaires mises bout à bout, avec ${c} chaises sur chaque long côté d'une table et ${e} ${pl(e, 'chaise')} à chaque bout de la rangée. Avec 1 table, ${places(1)} chaises ; avec 2 tables, ${places(2)} chaises ; avec 3 tables, ${places(3)} chaises.`, [1, 2, 3].map((k) => rangee(k, c, e, 70 * k)).join(''));
    return exo({
      title: 'Défi : des tables bout à bout', skill: 'Modéliser par une fonction affine', answer: rep(n), acceptedAnswers: [`${n} tables`],
      statement: `Pour une fête, on met des tables bout à bout, en une seule rangée. Voici les chaises autour de $1$, $2$ et $3$ tables.\n\n${dessin}\n\nOn attend $${N}$ personnes. Combien de tables faut-il au minimum ?`,
      hint1: 'Compte les chaises autour de $1$, $2$, puis $3$ tables. De combien augmente leur nombre à chaque fois ?',
      hint2: `Chaque table ajoutée apporte $${a}$ chaises. Avec $x$ tables, il y a $${a}x + ${b}$ chaises.`,
      solution: `• Avec $1$, $2$, $3$ tables, il y a $${places(1)}$, $${places(2)}$, $${places(3)}$ chaises : chaque table ajoutée apporte $${a}$ chaises.\n• Les $${b}$ chaises des deux bouts ne se répètent pas. Pour $x$ tables, il y a donc $f(x) = ${a}x + ${b}$ chaises.\n• On cherche quand $${a}x + ${b}$ atteint $${N}$ : $${a}x = ${N - b}$ donne $x ${a * x === N - b ? '=' : '\\approx'} ${nb(x)}$.${exact ? '' : ' On prend le nombre entier au-dessus, car il faut asseoir tout le monde.'}\n\nContrôle : $f(${n - 1}) = ${places(n - 1)}$, c'est trop peu ; $f(${n}) = ${places(n)}$, cela suffit. Il faut $${n}$ tables.`,
      fautes: [
        { a: Math.ceil(N / (a + b)), m: `Tu as compté $${a + b}$ places par table. Mais quand deux tables se touchent, il n'y a plus de chaises entre elles.` },
        { a: Math.ceil(N / a), m: `Tu as oublié les $${b}$ chaises des deux bouts de la rangée : elles aussi accueillent du monde.` },
        ...(exact ? [] : [{ a: n - 1, m: `Compte les places avec ce nombre de tables : $${a} \\times ${n - 1} + ${b} = ${places(n - 1)}$. Tout le monde est-il assis ?` }])
      ]
    });
  };

  /** [lieu, un, des, prix pleins] */
  const ABONNES = [['Un théâtre', 'spectacle', 'spectacles', [14, 22]], ['Un aquarium', 'visite', 'visites', [9, 15]], ['Un centre équestre', 'séance', 'séances', [16, 24]], ['Un parc de loisirs', 'journée', 'journées', [18, 28]]];
  const fixerTarif = () => {
    const [lieu, un, des, P] = pick(ABONNES), p = pas(P), n = rnd(4, 12), [r, S] = cherche(() => { const x = rnd(3, p - 2); return [x, (p - x) * n]; }, ([x, y]) => y !== p && y / n !== x && y >= 15 && y <= 90), prix = rnd(1, 2) === 1;
    return exo({
      title: 'Défi : fixer un tarif', skill: 'Choisir un coefficient pour que deux droites se coupent au bon endroit', answer: rep(prix ? r : S),
      statement: `${lieu} fait payer $${p}$ € ${un === 'spectacle' ? 'le' : 'la'} ${un}. Le directeur veut créer un abonnement : ${prix ? `on paie $${S}$ € au départ, puis un prix réduit pour chaque ${un}` : `on paie une somme au départ, puis seulement $${r}$ € par ${un}`}.\n\nIl veut que les deux tarifs coûtent autant pour $${n}$ ${des}. ${prix ? 'Quel doit être le prix réduit, en euros ?' : 'Quelle somme faut-il payer au départ, en euros ?'}`,
      hint1: `Calcule d'abord ce que coûtent $${n}$ ${des} sans abonnement.`,
      hint2: prix ? `Sans abonnement, on paie $${n} \\times ${p} = ${n * p}$ €. Avec l'abonnement, $${S}$ € sont déjà payés : que reste-t-il pour les $${n}$ ${des} ?` : `Sans abonnement, on paie $${n} \\times ${p} = ${n * p}$ €. Avec l'abonnement, les $${n}$ ${des} coûtent $${n} \\times ${r} = ${n * r}$ €, sans compter la somme de départ.`,
      solution: `Sans abonnement, $${n}$ ${des} coûtent $${n} \\times ${p} = ${n * p}$ €. L'abonné doit payer autant.\n\n${prix ? `• Il paie déjà $${S}$ € au départ. Il reste $${n * p} - ${S} = ${n * p - S}$ € pour $${n}$ ${des}.\n• $${n * p - S} \\div ${n} = ${r}$ : le prix réduit doit être de $${r}$ €.` : `• Il paie $${n} \\times ${r} = ${n * r}$ € pour les ${des}.\n• $${n * p} - ${n * r} = ${S}$ : il faut payer $${S}$ € au départ.`}\n\nLes droites des fonctions $x \\mapsto ${p}x$ et $x \\mapsto ${r}x + ${S}$ se coupent alors au point d'abscisse $${n}$.`,
      fautes: prix ? [
        { a: S / n, m: `C'est la part de l'abonnement dans chaque ${un}, donc ce que l'abonné doit économiser à chaque fois. Que paie-t-il alors ?` },
        { a: n * p - S, m: `C'est ce qui reste à payer pour les $${n}$ ${des}. Il faut maintenant le prix d'une seule.`.replace('d\'une seule', un === 'spectacle' ? 'd\'un seul' : 'd\'une seule') },
        { a: (n * p + S) / n, m: 'Tu as ajouté l\'abonnement au prix total. Il est déjà payé : il faut le retirer de ce qui reste à payer.' }
      ] : [
        { a: n * p, m: 'C\'est le prix total sans abonnement. L\'abonné paie déjà quelque chose à chaque fois : retire-le.' },
        { a: n * r, m: `C'est ce que l'abonné paie pour les $${n}$ ${des}. Compare avec le prix total sans abonnement.` },
        { a: p - r, m: `C'est l'économie pour ${un === 'spectacle' ? 'un seul' : 'une seule'} ${un}. Il faut la compter $${n}$ fois.` }
      ]
    });
  };

  const compenser = () => {
    const hausse = rnd(1, 2) === 1, prix = rnd(1, 2) === 1; // [hausse, baisse] qui se compensent, réalistes pour un prix
    const [h, d] = pick([[25, 20], [150, 60], ...(prix ? [[60, 37.5]] : []), ...(prix && hausse ? [] : [[300, 75], [400, 80]])]), x = hausse ? h : d, y = hausse ? d : h;
    const k = hausse ? 1 + h / 100 : 1 - d / 100, inv = Math.round(1e6 / k) / 1e6, pc = (v) => `$${nb(v)}\\,\\%$`, somme = prix ? eur : nb, N = somme(100 * k), [fait, defait, inverse] = hausse ? ['augmente', 'baisse', 'baisser'] : ['baisse', 'augmente', 'augmenter'];
    const [t, suite, u] = prix ? [`Un magasin ${fait} un prix de ${pc(x)}. Il veut ensuite revenir exactement au prix de départ.`, `De quel pourcentage doit-il ${inverse} le nouveau prix ?`, '€']
      : pick([[`${hausse ? 'L\'été' : 'L\'hiver'}, le nombre de visiteurs d'un château ${fait} de ${pc(x)}. ${hausse ? 'À l\'automne' : 'Au printemps'}, il revient exactement au nombre de départ.`, `De quel pourcentage ce nombre ${defait}-t-il ${hausse ? 'à l\'automne' : 'au printemps'} ?`, 'visiteurs'],
        [`En mars, le nombre de vues d'une chaîne vidéo ${fait} de ${pc(x)}. En avril, il revient exactement au nombre de départ.`, `De quel pourcentage ce nombre ${defait}-t-il en avril ?`, 'vues']]);
    return exo({
      title: 'Défi : revenir à la valeur de départ', skill: 'Enchaîner deux coefficients multiplicateurs', answer: rep(y), statement: `${t}\n\n${suite}`,
      hint1: `Pars de $100$ ${u}. Combien en obtient-on après la première évolution ?`,
      hint2: `$100$ ${u} deviennent $${N}$ ${u}. Pour revenir, il faut ${hausse ? 'retirer' : 'ajouter'} $${somme(x)}$. Quel pourcentage de $${N}$ cela représente-t-il ?`,
      solution: `On part de $100$ ${u}. Après la première évolution, on obtient $100 \\times ${nb(k)} = ${N}$ ${u}.\n\nPour revenir à $100$, il faut ${hausse ? 'retirer' : 'ajouter'} $${somme(x)}$. Mais le pourcentage se calcule maintenant sur $${N}$ :\n$$\\frac{${somme(x)}}{${N}} = ${nb(y / 100)}$$\nIl faut donc ${inverse} de ${pc(y)}.\n\nContrôle avec les coefficients multiplicateurs : $${nb(k)} \\times ${nb(inv)} = 1$.`,
      fautes: [
        { a: x, m: hausse && x > 100 ? `Une baisse ne peut pas dépasser $100\\,\\%$. Pars de $100$ : on arrive à $${N}$. Quelle part de $${N}$ faut-il retirer pour revenir à $100$ ?`
          : `Ce pourcentage se calcule maintenant sur une autre valeur. Pars de $100$ : on arrive à $${N}$. ${hausse ? 'Baisse' : 'Augmente'} $${N}$ de ${pc(x)} : retombes-tu sur $100$ ?` },
        { a: 100 * inv, m: `C'est ce que représente la valeur de départ par rapport à la nouvelle. Il reste à dire de combien on ${defait}.` }
      ]
    });
  };

  const aireTriangle = () => {
    const [u, v] = cherche(() => [rnd(-8, 8, [0]), rnd(-8, 8, [0])], ([p, q]) => Math.abs(p) > 2 && Math.abs(q) > 2 && Math.abs(q) !== Math.abs(p) && Math.abs(q / p * 20 - Math.round(q / p * 20)) < 1e-9 && 2 * Math.abs(q) !== p * p);
    const a = -v / u, A = Math.abs(u * v) / 2, X = [Math.min(u, 0) - 1, Math.max(u, 0) + 1], Y = [Math.min(v, 0) - 1, Math.max(v, 0) + 1];
    return exo({
      title: 'Défi : un triangle entre une droite et les axes', skill: 'Trouver où une droite coupe les axes', answer: rep(A),
      statement: `Dans un repère d'origine $O$, on trace la droite qui représente la fonction affine $f$ définie par $f(x) = ${poly([a, v])}$. Elle coupe l'axe des ordonnées en $A$ et l'axe des abscisses en $B$.\n\nL'unité est le centimètre sur les deux axes. Calculer l'aire du triangle $OAB$, en cm².`,
      hint1: 'Fais un dessin. Quelles sont les coordonnées de $A$ ? Et quelle est l\'image de l\'abscisse de $B$ ?',
      hint2: `$A$ a pour coordonnées $(0 ; ${nb(v)})$. Pour trouver l'abscisse de $B$, résous $${poly([a, v])} = 0$.`,
      solution: `• $A$ est sur l'axe des ordonnées : $f(0) = ${nb(v)}$, donc $OA = ${Math.abs(v)}$ cm.\n• $B$ est sur l'axe des abscisses : son ordonnée est $0$. On résout $${poly([a, v])} = 0$, donc $${poly([a, 0])} = ${nb(-v)}$ et $x = ${nb(-v)} \\div ${par(a)} = ${nb(u)}$. Ainsi $OB = ${Math.abs(u)}$ cm.\n\n${repere({ l: 220, norme: true, x: X, y: Y, pasX: 1, pasY: 1, courbes: [{ f: (x) => a * x + v }], points: [[0, v, 'A', C.rouge], [u, 0, 'B', C.rouge]], plus: ({ X: x, Y: y }) => polygone([[x(0), y(0)], [x(0), y(v)], [x(u), y(0)]], { fond: C.bleu, f: 0.15, w: 0 }), dit: `Droite qui passe par A(0 ; ${txt(v)}) et B(${txt(u)} ; 0). Le triangle OAB est rectangle en O.` })}\n\nLe triangle $OAB$ est rectangle en $O$ : son aire est $\\dfrac{${Math.abs(v)} \\times ${Math.abs(u)}}{2} = ${nb(A)}$ cm².`,
      fautes: [
        { a: 2 * A, m: 'Tu as calculé l\'aire d\'un rectangle de côtés $OA$ et $OB$. Quelle part de ce rectangle occupe le triangle ?' },
        { a: Math.round(Math.abs(a * v) * 500) / 1000, m: 'Tu as pris le coefficient directeur pour l\'abscisse de $B$. Cette abscisse est la solution de $f(x) = 0$.' },
        { a: Math.abs(u), m: 'C\'est la longueur $OB$. Pour l\'aire du triangle, il faut aussi la longueur $OA$.' },
        { a: Math.round(Math.abs(a * v) * 1000) / 1000, m: 'Le coefficient directeur n\'est pas une longueur. Cherche l\'abscisse de $B$, celle dont l\'image est $0$.' }
      ]
    });
  };

  // ------------------------------------------------------------------ erreurs fréquentes des exercices existants
  /** Coefficients [a, b] de « f(x) = … » dans un énoncé */
  const lu = (s, f = 'f') => {
    const m = s.match(new RegExp(`${f}\\(x\\) = ([^$]*)\\$`)), r = [0, 0];
    for (const t of (m ? m[1].replace(/[{}\s]/g, '').replace(/,/g, '.') : '').match(/[+-]?[^+-]+/g) || []) { if (/x/.test(t)) r[0] += Number(t.replace('x', '').replace(/^([+-]?)$/, '$11')); else r[1] += Number(t); }
    return r;
  };
  /** Droites [a, b] et points [x, y] des graphiques d'origine : fenêtre de -5 à 5, 26 px par unité, origine en (154 ; 154) */
  const attr = (t, l) => l.map((k) => Number(t.match(new RegExp(` ${k}="([\\d.-]+)"`))[1]));
  const traits = (s) => (s.match(/<line[^>]*stroke-width="2\.2"/g) || []).map((t) => { const [x, y, u, v] = attr(t, ['x1', 'y1', 'x2', 'y2']), a = Math.round(2 * (y - v) / (u - x)) / 2; return [a, Math.round((154 - y - a * (x - 154)) / 26)]; });
  const noeuds = (s) => (s.match(/<circle[^>]*>/g) || []).map((t) => { const [x, y] = attr(t, ['cx', 'cy']); return [Math.round((x - 154) / 26), Math.round((154 - y) / 26)]; });
  const AXE = 'C\'est là que la droite coupe l\'axe horizontal. L\'ordonnée à l\'origine se lit sur l\'axe vertical, pour $x = 0$.';
  const RETIRER = 'Tu as ajouté le produit du coefficient directeur par l\'abscisse. Pour isoler l\'ordonnée à l\'origine, il faut le retirer.';
  const ECHANGE = 'Tu as échangé les deux nombres : le coefficient directeur multiplie $x$, l\'ordonnée à l\'origine s\'ajoute.';
  const DIVISER = 'C\'est l\'écart entre les ordonnées. Il reste à le diviser par l\'écart entre les abscisses.';

  const fautes = (q, o) => {
    const s = q.statement, n = o.nombres(s), der = n[n.length - 1], [a, b] = lu(s), rep = Number(String(q.answer).replace(',', '.')), vus = [rep, -rep];
    /** Erreur à réponse écrite, sans la bonne réponse, son opposé (règle commune) ni une valeur déjà expliquée */
    const F = (l, m) => ({ a: [].concat(l).filter((x) => Number.isFinite(x) && !vus.some((y) => Math.abs(x - y) < 1e-6) && vus.push(x)).map((x) => o.decimal(x, 4)), m });
    /** QCM : un message par choix faux */
    const bon = q.options && q.options[q.correctIndex], choix = (f) => q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: f(t) }));
    switch (q.title) {
      // palier 1
      case 'Coefficient d\'une fonction linéaire': return [
        F(n[1] - n[0], `Tu as cherché combien ajouter à $${n[0]}$. Une fonction linéaire multiplie : par quel nombre faut-il multiplier $${n[0]}$ ?`),
        F(n[0] * n[1], `Tu as multiplié les deux nombres. Cherche plutôt par quel nombre on multiplie $${n[0]}$ pour obtenir $${n[1]}$.`)];
      case 'Convertir une vitesse en km/h': return [
        F(der / 3.6, 'Tu as divisé par $3{,}6$. Pense à $1$ m/s : en une heure, cela fait $3\\,600$ m, donc plus de $1$ km.'),
        F(der * 3600, 'C\'est la distance parcourue en une heure, mais en mètres. Il reste à la convertir en kilomètres.'),
        F(der * 0.06, 'C\'est la distance parcourue en une minute. On cherche celle qu\'on parcourt en une heure.')];
      case 'Convertir une vitesse en m/s': return [
        F(der * 3.6, 'Tu as multiplié par $3{,}6$. Pense à $3{,}6$ km/h : cela fait $3\\,600$ m en une heure, soit seulement $1$ m par seconde.'),
        F(der * 1000, 'C\'est la distance parcourue en une heure, en mètres. On cherche celle qu\'on parcourt en une seconde.'),
        F(der * 1000 / 60, 'C\'est la distance parcourue en une minute, en mètres. On cherche celle qu\'on parcourt en une seconde.')];
      case 'Fonction linéaire, affine ou constante ?': return choix((t) => (/ni lin/.test(t) ? (/constante$/.test(bon) ? 'Suis la droite de gauche à droite : elle ne monte pas et ne descend pas. Ce cas a un nom particulier.' : 'Regarde l\'image de $0$ : cette droite passe par l\'origine du repère. Ce cas a un nom particulier.')
        : /constante/.test(t) ? 'La droite d\'une fonction constante est horizontale : toutes les images sont égales. Ici, les images changent.' : 'La droite d\'une fonction linéaire passe par l\'origine du repère. Regarde où celle-ci coupe l\'axe vertical.'));
      case 'Reconnaître une fonction linéaire': {
        const forme = (t) => s.match(new RegExp(`${t.match(/\$(\w)\$/)[1]}\\(x\\) = (.*?)(?: \\\\qquad|\\$\\$)`))[1];
        return choix((t) => {
          const e = forme(t);
          if (/n'est pas/.test(s)) return /frac/.test(e) ? 'Diviser par un nombre, c\'est multiplier par son inverse : cette fonction s\'écrit bien $ax$. On cherche celle qui ne s\'écrit pas ainsi.' : /times/.test(e) ? 'On peut réduire cette expression : un seul nombre multiplie $x$. On cherche celle qui ne s\'écrit pas $ax$.' : 'Cette fonction multiplie $x$ par un nombre fixe : elle est linéaire. Relis la question.';
          return /\^2/.test(e) ? 'Dans cette fonction, $x$ est au carré. Une fonction linéaire multiplie $x$ par un nombre fixe, sans exposant.' : /\{x\}/.test(e) ? 'Dans cette fonction, on divise par $x$. Une fonction linéaire multiplie $x$ par un nombre fixe.' : /x/.test(e) ? 'Calcule l\'image de $0$ : on ne trouve pas $0$. Avec une fonction linéaire, l\'image de $0$ est toujours $0$.' : 'Cette fonction donne toujours le même résultat : elle est constante. Une fonction linéaire multiplie $x$ par un nombre.';
        });
      }
      case 'Image par une fonction affine': return [
        F(a * der, `Après la multiplication, il faut encore ${b > 0 ? 'ajouter' : 'retirer'} $${Math.abs(b)}$.`),
        F(a * (der + b), `Tu n'as pas commencé par la multiplication. Elle est prioritaire : calcule d'abord $${a} \\times ${par(der)}$.`),
        F((der - b) / a, 'Tu as cherché un antécédent. Ici, le nombre donné est $x$ : remplace $x$ par ce nombre dans la formule.')];
      case 'Image par une fonction linéaire': return [
        F(a + der, `Tu as ajouté. Dans $${a}x$, le nombre $${a}$ multiplie $x$.`),
        F(der / a, 'Tu as divisé, comme pour un antécédent. Ici, le nombre donné est $x$ : remplace $x$ par ce nombre dans la formule.')];
      case 'Lire l\'ordonnée à l\'origine sur un graphique': { const [[c, d]] = traits(s); return [F(-d / c, AXE), F(c, 'C\'est le coefficient directeur : de combien on monte quand on avance de $1$. Regarde plutôt où la droite coupe l\'axe vertical.')]; }
      case 'Ordonnée à l\'origine d\'une droite affine': case 'Ordonnée à l\'origine': return [
        F(a, 'C\'est le nombre qui multiplie $x$ : le coefficient directeur. L\'ordonnée à l\'origine est l\'image de $0$.'), F(-b / a, AXE)];
      case 'Un point appartient-il à une droite ?': return q.fautes ? [] : [{ a: q.answer === 'oui' ? 'non' : 'oui', m: 'Remplace $x$ par l\'abscisse du point dans $f(x)$, puis compare le résultat avec l\'ordonnée du point.' }];
      // palier 2
      case 'Antécédent par une fonction affine': case 'Antécédent par une fonction linéaire': return [
        F(a * der + b, 'Tu as calculé une image. Ici, le nombre donné est le résultat $f(x)$ : c\'est $x$ que l\'on cherche.'),
        ...(b ? [F(der - b, `Tu as trouvé la valeur de $${a}x$. Il reste à diviser pour trouver $x$.`), F((der + b) / a, `Pour isoler $${a}x$, on fait l'opération contraire : on ${b > 0 ? 'retire' : 'ajoute'} $${Math.abs(b)}$ des deux côtés.`)]
          : [F(der - a, `Tu as retiré $${a}$. Pour défaire une multiplication, on divise.`)])];
      case 'Corriger l\'erreur : coefficient directeur': case 'Calcul du coefficient directeur (Brevet)': {
        const [x, y, u, v] = n;
        return [F(v - y, DIVISER), ...(x < 0 || y < 0 ? [F([(v - y) / (u + x), (v + y) / (u - x), (v + y) / (u + x)], 'Reprends les soustractions : retirer un nombre négatif, c\'est ajouter son opposé.')] : [])];
      }
      case 'Lire le coefficient directeur sur un graphique': {
        const [[, d]] = traits(s), [[, y], [, v]] = noeuds(s);
        return [F(d, 'C\'est l\'ordonnée à l\'origine, lue sur l\'axe vertical. Le coefficient directeur dit de combien on monte quand on avance de $1$.'),
          F([v - y, y - v], 'C\'est ce dont on monte ou descend entre les deux points. Il faut diviser par le nombre de carreaux dont on avance.')];
      }
      case 'Corriger l\'erreur : ordonnée à l\'origine': case 'Défi Seconde : Déterminer l\'ordonnée à l\'origine b': return [
        F(n[2] + n[0] * n[1], RETIRER), F(n[2], 'C\'est l\'ordonnée du point $A$. L\'ordonnée à l\'origine est celle du point d\'abscisse $0$.'), F(n[1] - n[0] * n[2], 'Tu as échangé les coordonnées de $A$ : la première remplace $x$, la seconde est son image.')];
      case 'Distance, durée et vitesse': return [
        F(n[0] * n[1], 'Tu as multiplié par des minutes. La vitesse est en km par heure : écris d\'abord la durée en heures.'),
        F(n[0] * n[1] / 100, 'Une heure contient soixante minutes, pas cent : reprends la conversion de la durée en heures.'),
        F([n[0] / n[1], n[0] * 60 / n[1]], 'Tu as divisé par la durée. Quand la durée double, la distance double aussi : c\'est une multiplication.')];
      case 'Fonction affine et tableau de valeurs': {
        const [x, , , , y, z] = n, p = z - y;
        return [F(p, 'C\'est ce qu\'on ajoute d\'une colonne à la suivante : le coefficient directeur. On cherche l\'image de $0$.'), F(y, `C'est l'image de $${x}$, dans la première colonne. Recule jusqu'à $x = 0$.`),
          F(y - p, `Tu as reculé d'une seule colonne. De $${x}$ à $0$, il en faut davantage.`), F(y + p * x, 'Tu as avancé dans le tableau au lieu de reculer. Pour aller vers $x = 0$, on fait l\'opération contraire.')];
      }
      case 'Fonction constante lue sur un graphique': return [
        F([der, rep * der], 'Sur une droite horizontale, tous les points ont la même ordonnée : l\'image ne dépend pas du nombre choisi.')];
      case 'Partage selon un ratio': return [
        F(n[0] - rep, 'C\'est la quantité de l\'autre ingrédient. Relis lequel est demandé, et combien de parts il représente.'), F(n[0] / (n[1] + n[2]), 'C\'est la valeur d\'une seule part. Combien de parts faut-il prendre ?'),
        F([n[0] / n[1], n[0] / n[2]], 'Tu as partagé par un seul des deux nombres du ratio. Compte d\'abord toutes les parts du mélange.')];
      case 'Pourcentage et coefficient multiplicateur': return [
        F(n[0] / 100, rep > 1 ? 'C\'est la hausse seule. Le nouveau prix, c\'est l\'ancien prix entier, plus la hausse.' : 'C\'est la part retirée. Le coefficient multiplicateur donne la part du prix qui reste.'),
        F(2 - rep, `Avec ce coefficient, les prix ${rep > 1 ? 'baisseraient' : 'augmenteraient'}. Relis l'énoncé.`),
        ...(n[0] < 10 ? [F(rep > 1 ? 1 + n[0] / 10 : 1 - n[0] / 10, `Ce coefficient correspond à $${10 * n[0]}\\,\\%$. Écris d'abord $${n[0]}\\,\\%$ en fraction de $100$, puis en nombre décimal.`)] : [])];
      case 'Évolution : coefficient multiplicateur': return [
        F((n[1] - n[0]) / n[0], 'C\'est le taux d\'évolution. Le coefficient multiplicateur compare la valeur d\'arrivée, tout entière, à la valeur de départ.'),
        F(n[1] - n[0], 'C\'est l\'écart entre les deux valeurs. Cherche par quel nombre on multiplie la première pour obtenir la seconde.')];
      case 'Évolution : taux d\'évolution': return [
        F(n[1] - n[0], 'C\'est l\'écart entre les deux valeurs. Un taux compare cet écart à la valeur de départ.'),
        F(100 * (n[1] - n[0]) / n[1], 'Tu as comparé l\'écart à la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'),
        F(100 * n[1] / n[0], 'C\'est ce que représente toute la valeur d\'arrivée. Le taux d\'évolution ne compte que la hausse ou la baisse.')];
      case 'Sens de variation d\'une fonction affine': return q.fautes ? [] : /^Constante/.test(bon) ? choix((t) => (/savoir/.test(t) ? 'Calcule quelques images, par exemple $f(0)$ et $f(1)$ : elles suffisent pour imaginer la droite.' : 'Le nombre écrit ne multiplie pas $x$. Calcule $f(0)$ et $f(1)$ : que remarques-tu ?')) : choix((t) => (/savoir/.test(t) ? 'Le signe du nombre qui multiplie $x$ suffit : pas besoin de tracer la droite.' : /Constante/.test(t) ? 'La fonction serait constante si $x$ était multiplié par $0$. Ce n\'est pas le cas ici.'
        : 'Tu as peut-être regardé le signe du mauvais nombre. Seul compte celui qui multiplie $x$ : est-il positif ou négatif ?'));
      // palier 3
      case 'Associer une droite à son expression': {
        const [c, d] = lu(bon);
        return choix((t) => { const [u, v] = lu(t); return u === d && v === c ? ECHANGE : v !== d ? `Avec cette expression, l'image de $0$ serait $${nb(v)}$. Regarde où la droite coupe l'axe vertical.` : `Avec cette expression, ${u ? `on ${u > 0 ? 'monterait' : 'descendrait'} de $${nb(Math.abs(u))}$ en avançant de $1$` : 'la droite serait horizontale'}. Contrôle sur le quadrillage.`; });
      }
      case 'Associer une fonction affine à sa droite': {
        const D = traits(s);
        return choix((t) => { const [u, v] = D[t.match(/d_(\d)/)[1] - 1]; return v !== b ? `Cette droite coupe l'axe vertical en $${nb(v)}$. Calcule $f(0)$, puis compare.` : `Cette droite ${u ? `${u > 0 ? 'monte' : 'descend'} de $${nb(Math.abs(u))}$ quand on avance de $1$` : 'est horizontale'}. Compare avec le nombre qui multiplie $x$.`; });
      }
      case 'Débit d\'un robinet': return [
        F(n[0] * n[1] * 60, 'C\'est un volume en litres. Il reste à le convertir : combien de litres contient un mètre cube ?'), F([n[0] * n[1], n[0] * n[1] / 1000], 'Le débit est donné par minute. Convertis d\'abord les heures en minutes.')];
      case 'Déterminer l\'expression d\'une fonction affine': {
        const [x, y, u, v] = n, c = (v - y) / (u - x);
        return /valeur de \$b/.test(s) ? [F(c, 'C\'est $a$, le coefficient directeur. Pour trouver $b$, remplace $x$ et $f(x)$ par une des deux valeurs données.'), F([y + c * x, v + c * u], RETIRER)]
          : [F(y - c * x, 'C\'est $b$, l\'image de $0$. Le coefficient $a$ dit de combien $f(x)$ change quand $x$ augmente de $1$.'), F(v - y, DIVISER)];
      }
      case 'Expression d\'une fonction affine à partir de sa droite': {
        const [[c, d]] = traits(s);
        return [F(c * der, 'Il manque l\'ordonnée à l\'origine : cette droite ne passe pas par l\'origine du repère.'), F(d * der + c, ECHANGE)];
      }
      case 'Fonction linéaire en contexte : prix hors taxe': return [
        F(1.2 * der, 'Tu as ajouté la taxe à un prix qui la contient déjà. Ici, le prix TTC est le résultat $f(x)$ : cherche $x$.'),
        F(0.8 * der, 'Retirer $20\\,\\%$ du prix TTC ne redonne pas le prix HT : la taxe a été calculée sur le prix HT, qui est plus petit.'), F(der - 20, 'Tu as retiré $20$ €. Or $20\\,\\%$ n\'est pas une somme en euros : c\'est une part du prix HT.')];
      case 'Ratio et fonction linéaire': return [F(7.2, 'Tu as échangé les deux couleurs. Relis le ratio : quel nombre correspond à la peinture bleue ?'), F(7.5, 'Tu as partagé les $12$ litres entre les deux couleurs. Or ces $12$ litres sont tous de la peinture bleue.')];
      // palier 4
      case 'Défi : coordonnées d\'un point d\'intersection': case 'Lire puis calculer les coordonnées d\'un point d\'intersection': {
        const [c, d] = lu(s, 'g'), x = (d - b) / (a - c);
        return [F(x, 'C\'est l\'abscisse de $K$. Son ordonnée est l\'image de ce nombre par $f$, ou par $g$.'), F(a * x + b, 'C\'est l\'ordonnée de $K$. Son abscisse est le nombre $x$ pour lequel $f(x)$ et $g(x)$ sont égaux.')];
      }
      case 'Défi : droite parallèle passant par un point': {
        const [, x, y] = s.match(/P\((-?\d+) ; (-?\d+)\)/).map(Number);
        return [F(y + a * x, RETIRER), F(b, 'C\'est l\'ordonnée à l\'origine de $(d)$. Deux droites parallèles ont le même coefficient directeur, mais elles ne coupent pas l\'axe vertical au même endroit.'),
          F(y, 'C\'est l\'ordonnée de $P$. L\'ordonnée à l\'origine est celle du point d\'abscisse $0$.')];
      }
      case 'Défi : vitesse moyenne d\'un aller-retour': return [
        F((n[1] + n[2]) / 2, 'Tu as pris la moyenne des deux vitesses. Or on roule plus longtemps à la vitesse la plus lente : calcule la durée de chaque trajet.'), F(rep / 2, 'Tu as compté la durée des deux trajets, mais la distance d\'un seul.')];
      case 'Défi : à partir de quand une offre est-elle plus avantageuse ?': return [
        F(rep - 1, 'Compare les deux prix pour ce nombre de séances : la formule A n\'est pas encore strictement moins chère.'), F([n[0] / n[2], Math.ceil(n[0] / n[2])], 'Tu as comparé l\'adhésion au prix de la formule B. Mais avec la formule A, on paie aussi chaque séance.')];
      case 'Défi : De deux images à un antécédent': return [F(5, 'C\'est l\'image de $0$. On cherche l\'antécédent de $0$ : le nombre dont l\'image est $0$.'), F(-2, 'C\'est le coefficient directeur : bonne première étape. Il reste à trouver $b$, puis à résoudre $f(x) = 0$.')];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_Org3: (q, o) => fautes(q, o).filter((f) => f.a.length),
    familles_Org3() { return { 1: [traduire, sensNombre, coupDoeil], 2: [deuxTarifs, fraisFixes, ecarts], 3: [versDepart, valeurFausse, vitesseLue, evolutions], 4: [tables, fixerTarif, compenser, aireTriangle] }; }
  });
})();

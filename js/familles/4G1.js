/**
 * 4G1 (4e, Théorème de Pythagore et réciproque) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4G1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, rep, exo, qcm, multi, programme } = G.atelier;
  const { C, fig, polygone, rect, L, T, nom, cote, droit, code, point, plan } = G.atelierFigures;
  const trait = (P, Q, c, w = 3, d) => L(P[0], P[1], Q[0], Q[1], { c, w, d });
  const r1 = (x) => Math.round(x * 10) / 10;
  const entier = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  /** Triplets [a, b, c] avec a² + b² = c² */
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34], [12, 35, 37], [9, 40, 41], [21, 28, 35], [15, 36, 39]];
  const noms = () => pick(['EFGH', 'KLMN', 'RSTU', 'MNPQ']).split('');

  // Erreurs communes : on cherche l'hypoténuse (deux côtés a et b), ou un côté (hypoténuse c, côté a)
  const HYP = (o, a, b) => [
    { a: a + b, m: 'Tu as ajouté les deux longueurs. Ce sont leurs carrés qui s\'ajoutent : calcule d\'abord chaque carré.' },
    { a: a * a + b * b, m: 'C\'est le carré de la longueur cherchée. Il reste une étape : la racine carrée.' },
    { a: (a * a + b * b) / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' },
    { a: 2 * a + 2 * b, m: 'As-tu multiplié les longueurs par $2$ ? Le carré d\'un nombre est ce nombre multiplié par lui-même.' },
    ...(a === b ? [] : [{ a: o.decimal(Math.sqrt(Math.abs(a * a - b * b)), 1), m: 'Tu as soustrait les carrés. Ici, on cherche l\'hypoténuse, le plus long côté : les carrés s\'ajoutent.' }])
  ];
  const COTE = (o, c, a) => [
    { a: c - a, m: 'Tu as soustrait les longueurs. L\'égalité de Pythagore porte sur les carrés : calcule-les d\'abord.' },
    { a: c * c - a * a, m: 'C\'est le carré de la longueur cherchée. Il reste une étape : la racine carrée.' },
    { a: c + a, m: 'Ta réponse dépasse l\'hypoténuse, le plus long côté : c\'est impossible. As-tu ajouté les longueurs ? Écris l\'égalité avec les carrés.' },
    { a: o.decimal(Math.sqrt(c * c + a * a), 1), m: 'Tu as ajouté les carrés : ta réponse dépasse l\'hypoténuse, qui est pourtant le plus long côté. Ici, il faut soustraire.' },
    { a: (c * c - a * a) / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' }
  ];

  /** Figure nommée : points, segments, angles droits, codages ; les noms s'écartent du centre */
  const figure = (dit, pts, o) => {
    const P = plan(pts, o.l || 220, o.h || 130), cles = Object.keys(pts);
    const g = [0, 1].map((k) => cles.reduce((s, n) => s + P[n][k], 0) / cles.length);
    return fig(dit, o.seg.map(([a, b, d]) => trait(P[a], P[b], C.encre, d ? 1.6 : 2.2, d)).join('') + o.droits.map((t) => droit(P[t[1]], P[t[0]], P[t[2]])).join('')
      + (o.codes || []).map(([a, b, n]) => code(P[a], P[b], n)).join('') + cles.map((n) => (o.nom && o.nom[n] ? T(P[n][0] + o.nom[n][0], P[n][1] + o.nom[n][1], n, { g: 700 }) : nom(P[n], n, g))).join(''));
  };

  Object.assign(G, {
    fautes_4G1(q, o) {
      if (q.fautes && /^Sommet de l'angle droit|échelle|rectangles accolés|diagonale d'un écran/.test(q.title)) return []; // messages écrits par le générateur
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/\b4e\b/g, ''), n = o.nombres(s), [a, b, c] = n;
      switch (q.title) {
        case 'Carré de l\'hypoténuse':
          return [
            { a: (a + b) ** 2, m: 'Tu as ajouté les longueurs avant de mettre au carré. On calcule chaque carré, puis on les ajoute.' },
            { a: a + b, m: 'C\'est ce qu\'on obtient en ajoutant les longueurs. Dans l\'égalité de Pythagore, ce sont les carrés qui s\'ajoutent.' },
            { a: 2 * a + 2 * b, m: 'As-tu multiplié les longueurs par $2$ ? Le carré d\'un nombre est ce nombre multiplié par lui-même.' },
            { a: Math.abs(a * a - b * b), m: 'Tu as soustrait les carrés. Ici, on cherche le carré de l\'hypoténuse : les deux autres carrés s\'ajoutent.' },
            { a: o.decimal(Math.sqrt(a * a + b * b), 1), m: 'Tu as pris la racine carrée. Relis la question : c\'est le carré de la longueur qui est demandé.' },
            { a: a * b, m: 'Tu as multiplié les deux longueurs. Écris l\'égalité de Pythagore : elle contient une somme de carrés.' }
          ];
        case 'Dernière étape : de la longueur au carré à la longueur': {
          const v = n[n.length - 1];
          return [
            { a: v, m: 'C\'est le carré de la longueur. Quel nombre positif, multiplié par lui-même, donne ce résultat ?' },
            { a: v / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' },
            { a: v * v, m: 'Tu as calculé un carré de plus. Ici, il faut faire le contraire : une racine carrée.' }
          ];
        }
        case 'Égalité de Pythagore (Triangle rectangle)':
          return [
            { a: /^[^²^]*$/, m: 'Il manque les carrés : la somme des deux petits côtés est toujours plus grande que l\'hypoténuse.' },
            { a: /./, m: 'Le côté écrit seul doit être l\'hypoténuse, en face de l\'angle droit. Quel côté ne passe pas par le sommet de l\'angle droit ?' }
          ];
        case 'Identifier l\'hypoténuse d\'un triangle rectangle':
          return [
            { a: /savoir/, m: 'Les longueurs ne sont pas nécessaires : l\'hypoténuse est le côté en face de l\'angle droit.' },
            { a: /\[/, m: 'Ce côté passe par le sommet de l\'angle droit. L\'hypoténuse est en face de l\'angle droit : elle n\'y touche pas.' }
          ];
        case 'Sommet de l\'angle droit à partir de l\'égalité':
          return [{ a: /./, m: 'Ce point est une extrémité de l\'hypoténuse, le côté écrit seul dans l\'égalité. L\'angle droit est en face.' }];
        case 'Hypoténuse : valeur arrondie au dixième': case 'Diagonale d\'un rectangle': case 'Calcul de l\'hypoténuse': case 'Réciproque : quelle longueur pour un angle droit ?':
        case 'Défi : diagonale d\'un écran': case 'Défi : Longueur de l\'échelle nécessaire (Calcul de l\'hypoténuse)': case 'Défi : Longueur d\'une échelle nécessaire (Calcul de l\'hypoténuse)':
          return HYP(o, a, b);
        case 'Côté de l\'angle droit connaissant l\'hypoténuse': case 'Côté de l\'angle droit : valeur arrondie': case 'Calcul d\'un côté de l\'angle droit':
        case 'Défi : Hauteur atteinte par une échelle (Pythagore)': case 'Défi : Modélisation géométrique (Échelle et mur)':
          return COTE(o, Math.max(a, b), Math.min(a, b));
        case 'Corriger l\'erreur : théorème de Pythagore': {
          const x = s.match(/calcule \$([A-Z]{2})\$/), AC = x && x[1] === 'AC', faux = Math.sqrt(a * a + b * b);
          const m = 'C\'est le résultat du travail faux. Cherche la ligne fausse, puis refais la suite du calcul.';
          return !x ? [] : [{ a: AC ? [o.decimal(faux, 1), o.decimal(faux, 2)] : faux * faux / 2, m }].concat((AC ? COTE : HYP)(o, a, b).filter((_, i) => i !== (AC ? 3 : 2)));
        }
        case 'Trouver l\'erreur : théorème de Pythagore':
          return [
            ...(String(q.answer) === '1' ? [] : [{ a: '1', m: 'La ligne 1 est l\'égalité de Pythagore, bien écrite : $[BC]$ est en face de l\'angle droit. Regarde la suite.' }]),
            { a: ['2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais chaque ligne à partir de la précédente. Une ligne fausse peut rendre faux les résultats suivants : on demande la première.' }
          ];
        case 'Périmètre d\'un triangle rectangle': {
          const t = Math.round(Math.sqrt(a * a - b * b));
          return [
            { a: t, m: 'C\'est la longueur du troisième côté. Il reste à calculer le périmètre.' },
            { a: a + b, m: 'Tu as ajouté les deux longueurs connues. Le périmètre compte trois côtés : calcule d\'abord celui qui manque.' },
            { a: o.decimal(a + b + Math.sqrt(a * a + b * b), 1), m: 'As-tu ajouté les carrés pour trouver le troisième côté ? Le plus long côté est déjà donné : il faut soustraire.' },
            { a: b * t / 2, m: 'Tu as calculé l\'aire. Le périmètre est la somme des trois côtés.' },
            { a: 2 * a, m: 'As-tu soustrait les longueurs pour trouver le troisième côté ? On soustrait leurs carrés.' }
          ];
        }
        case 'Réciproque du théorème de Pythagore': case 'Pour aller plus loin : contraposée du théorème de Pythagore':
          return [
            { a: /mesurer/, m: 'Les trois longueurs suffisent : compare le carré du plus grand côté avec la somme des deux autres carrés.' },
            { a: /^Non/, m: 'Dans tout triangle, la somme de deux côtés est plus grande que le troisième : cela ne prouve rien. Compare les carrés.' },
            { a: /proche/, m: 'Presque égal ne suffit pas : l\'angle n\'est droit que si les deux nombres sont exactement égaux.' },
            { a: /plus grand côté/, m: 'Tout triangle a un plus grand côté, sauf égalité : cela ne prouve pas qu\'il est rectangle. Compare les carrés.' },
            { a: /./, m: 'L\'égalité est bonne, mais pas le sommet : l\'angle droit est en face du plus grand côté.' }
          ];
        case 'Défi, pour aller plus loin : contrôler un angle droit (contraposée)':
          return [{ a: c, m: 'C\'est la longueur mesurée. Vérifie si elle donne un angle droit : compare son carré avec la somme des deux autres.' }].concat(HYP(o, a, b));
        case 'Défi : côté d\'un losange à partir de ses diagonales': {
          const k = Math.sqrt(a * a + b * b) / 2;
          return [
            { a: k, m: 'C\'est la longueur d\'un côté. Il reste à calculer le périmètre du losange.' },
            { a: 8 * k, m: 'As-tu utilisé les diagonales entières ? Elles se coupent en leur milieu : dans le triangle rectangle, on prend leurs moitiés.' },
            { a: 2 * k, m: 'As-tu utilisé les diagonales entières ? Dans le triangle rectangle, on prend leurs moitiés. Pense ensuite au périmètre.' },
            { a: 2 * (a + b), m: 'Tu as ajouté des longueurs sans passer par leurs carrés. Calcule d\'abord un côté dans un triangle rectangle.' },
            { a: a * b / 2, m: 'C\'est l\'aire du losange. On demande son périmètre, donc la longueur d\'un côté.' },
            { a: a + b, m: 'Tu as ajouté les diagonales. Le périmètre est la somme des quatre côtés.' }
          ];
        }
        case 'Défi : deux triangles rectangles accolés': {
          const d = Math.sqrt(a * a + b * b);
          return [
            { a: d, m: 'C\'est la longueur $AC$. Elle sert maintenant dans le triangle $ACD$.' },
            { a: d + c, m: 'Tu as ajouté $AC$ et $CD$. Dans le triangle $ACD$, rectangle en $C$, ce sont les carrés qui s\'ajoutent.' },
            { a: d * d + c * c, m: 'C\'est le carré de $AD$. Il reste à prendre la racine carrée.' },
            { a: a + b + c, m: 'Tu as ajouté les longueurs des trois côtés donnés. Calcule d\'abord $AC$ avec le théorème de Pythagore.' }
          ];
        }
        default: return [];
      }
    },

    familles_4G1() {
      return {
        1: [
          () => { // aires des trois carrés
            const [A, B] = cherche(() => [rnd(9, 60), rnd(9, 60)], ([x, y]) => Math.max(x, y) < 4 * Math.min(x, y) && Math.abs(x - y) > 3 && x !== 2 * y && y !== 2 * x), H = A + B, k = rnd(0, 2);
            const [a, b] = [Math.sqrt(A), Math.sqrt(B)], u = 235 / (Math.max(a + b + b, a + b + a)), sx = pick([1, -1]), sy = pick([1, -1]);
            const p = (x, y) => [x * u * sx, y * u * sy], O = p(0, 0), P = p(a, 0), Q = p(0, -b);
            const carre = (l, c) => polygone(l, { fond: c, f: 0.18, c, w: 2 }), X = [A, B, H].map((x, i) => (i === k ? '?' : `${x} cm²`)), t = (i, x, y, c) => T(...((z) => [z[0], z[1] + 5])(p(x, y)), X[i], { c, g: 700, t: i === k ? 20 : 14 });
            const cote2 = k < 2, connu = k === 0 ? B : A;
            return exo({
              title: 'L\'aire du troisième carré', skill: 'Lire l\'égalité de Pythagore sur une figure',
              statement: `On a construit un carré sur chaque côté d'un triangle rectangle. Deux aires sont connues.${fig(`Triangle rectangle avec un carré construit sur chaque côté. Carrés construits sur les côtés de l'angle droit : ${k === 0 ? 'aire inconnue' : `${A} cm²`} et ${k === 1 ? 'aire inconnue' : `${B} cm²`}. Carré construit sur l'hypoténuse : ${k === 2 ? 'aire inconnue' : `${H} cm²`}.`,
                carre([O, P, p(a, a), p(0, a)], C.bleu) + carre([O, Q, p(-b, -b), p(-b, 0)], C.orange) + carre([P, Q, p(b, -b - a), p(a + b, -a)], C.rouge) + polygone([O, P, Q], { c: C.encre, w: 2.4 }) + droit(O, P, Q)
                + t(0, a / 2, a / 2, C.bleu) + t(1, -b / 2, -b / 2, C.orange) + t(2, (a + b) / 2, -(a + b) / 2, C.rouge))}Quelle est l'aire du carré marqué « ? », en cm² ?`,
              answer: String([A, B, H][k]),
              hint1: 'Repère le carré construit sur l\'hypoténuse : c\'est le plus grand. Est-ce celui que l\'on cherche ?', hint2: 'L\'aire du plus grand carré est la somme des aires des deux autres.',
              solution: `L'aire d'un carré est le carré de son côté. D'après le théorème de Pythagore, l'aire du carré construit sur l'hypoténuse est la somme des deux autres aires.\n\n` + (cote2 ? `Ici, on connaît le plus grand carré : $${H} - ${connu} = ${H - connu}$.` : `$${A} + ${B} = ${H}$.`) + `\n\nL'aire cherchée est $${[A, B, H][k]}$ cm².`,
              fautes: cote2 ? [{ a: H + connu, m: 'Tu as ajouté les deux aires. Le plus grand carré est déjà connu : l\'aire cherchée est plus petite que la sienne.' }, { a: rep(H / 2), m: 'Les deux petits carrés n\'ont pas la même aire : on ne partage pas le grand en deux moitiés.' }]
                : [{ a: Math.abs(A - B), m: 'Tu as soustrait les deux aires. Le carré cherché est construit sur l\'hypoténuse : c\'est le plus grand des trois.' }, { a: 2 * H, m: 'Tu as compté deux fois la somme des aires. L\'aire du grand carré est égale à cette somme.' }]
            });
          },
          () => { // l'hypoténuse d'un triangle pris dans une figure
            const [e, f, g, h] = noms(), S = (...l) => l.map((x) => x.split('')), k = rnd(0, 5), m = pick([1, -1]), F = (o) => Object.fromEntries(Object.entries(o).map(([n, [x, y]]) => [n, [m * x, y]]));
            let dit, dessin, tri, bon, autre;
            const angles = (l) => ` Angles droits : ${l.join(', ')}.`;
            if (k === 0) {
              [dit, tri, bon, autre] = [`$${e + f + g + h}$ est un rectangle.`, pick([[e, f, g], [e, h, g]]), e + g, f + h];
              dessin = figure(`Rectangle ${e + f + g + h} et sa diagonale [${e + g}].${angles([e + f + g, e + h + g])}`, F({ [e]: [0, 0], [f]: [5, 0], [g]: [5, 2.8], [h]: [0, 2.8] }), { seg: S(e + f, f + g, g + h, h + e, e + g), droits: [[e, f, g], [e, h, g]] });
            } else if (k === 1) {
              const d = pick([f, g]);
              [dit, tri, bon, autre] = [`$${e + f + g}$ est un triangle isocèle en $${e}$, et $[${e + h}]$ est une hauteur.`, [e, h, d], e + d, f + g];
              dessin = figure(`Triangle ${e + f + g} isocèle en ${e}, avec la hauteur [${e + h}].${angles([e + h + f, e + h + g])}`, F({ [e]: [2.4, 3.2], [f]: [0, 0], [g]: [4.8, 0], [h]: [2.4, 0] }), { seg: S(e + f, f + g, g + e, e + h), droits: [[e, h, d]], codes: [[e, f, 2], [e, g, 2]] });
            } else if (k === 2) {
              [dit, tri, bon, autre] = [`$${e + f + g + h}$ est un losange. Ses diagonales se coupent en $O$.`, [e, 'O', f], e + f, e + g];
              dessin = figure(`Losange ${e + f + g + h}, dont les diagonales se coupent en O.${angles([`${e}O${f}`])}`, F({ [e]: [0, 1.7], [f]: [2.8, 3.4], [g]: [5.6, 1.7], [h]: [2.8, 0], O: [2.8, 1.7] }), { seg: S(e + f, f + g, g + h, h + e, e + g, f + h), droits: [[e, 'O', f]], nom: { O: [m * 12, 17] } });
            } else {
              [tri, bon, autre] = [[[f, e, g], f + g, e + h], [[e, h, f], e + f, f + g], [[e, h, g], e + g, f + g]][k - 3];
              dit = `$${e + f + g}$ est un triangle rectangle en $${e}$, et $[${e + h}]$ est une hauteur.`;
              dessin = figure(`Triangle ${e + f + g} rectangle en ${e}, avec la hauteur [${e + h}].${angles([f + e + g, e + h + f, e + h + g])}`, F({ [e]: [1.8, 2.4], [f]: [0, 0], [g]: [5, 0], [h]: [1.8, 0] }), { seg: S(e + f, f + g, g + e, e + h), droits: [[f, e, g], [e, h, g]] });
            }
            const [x, y, z] = tri, t = melange(tri).join(''), touche = `Ce côté touche l'angle droit du triangle $${t}$. L'hypoténuse est en face de cet angle.`;
            return qcm({
              title: 'Trouver l\'hypoténuse dans une figure', skill: 'Repérer l\'hypoténuse d\'un triangle rectangle',
              statement: `${dit}${dessin}Quelle est l'hypoténuse du triangle $${t}$ ?`, bon: `$[${bon}]$`,
              faux: [[`$[${y + x}]$`, touche], [`$[${y + z}]$`, touche], [`$[${autre}]$`, `Ce segment n'est pas un côté du triangle $${t}$ : ses extrémités doivent être deux sommets de ce triangle.`]],
              hint1: `Repasse au crayon les trois côtés du triangle $${t}$, puis cherche son angle droit.`, hint2: `Le triangle $${t}$ est rectangle en $${y}$.`,
              solution: `${['Un rectangle a quatre angles droits', 'Une hauteur est perpendiculaire au côté opposé', 'Les diagonales d\'un losange sont perpendiculaires', 'L\'énoncé donne l\'angle droit', 'Une hauteur est perpendiculaire au côté opposé', 'Une hauteur est perpendiculaire au côté opposé'][k]} : le triangle $${t}$ est rectangle en $${y}$.\n\nSon hypoténuse est le côté en face de $${y}$ : c'est $[${bon}]$.`
            });
          },
          () => { // le triangle est-il rectangle ?
            const [e, f, g, h] = noms(), t = `$${e + f + g}$`, a = rnd(22, 68, [45]), b = rnd(22, 68, [90 - a, 45, a]);
            const V = [[`$[${e + f}]$ et $[${f + g}]$ sont perpendiculaires.`, `Deux côtés perpendiculaires forment un angle droit, en $${f}$.`],
              [`${t} a un angle de $${a}^\\circ$ et un angle de $${90 - a}^\\circ$.`, `Le troisième angle mesure $180^\\circ - ${a}^\\circ - ${90 - a}^\\circ = 90^\\circ$.`],
              [`$${e}$, $${f}$ et $${g}$ sont trois sommets d'un ${pick(['rectangle', 'carré'])}.`, 'Cette figure a quatre angles droits : trois de ses sommets forment un triangle rectangle.']];
            const N = [[`${t} est isocèle en $${e}$.`, 'Il a deux côtés égaux, mais ses angles ne sont pas connus.'],
              [`${t} est équilatéral.`, 'Ses trois angles mesurent $60^\\circ$.'],
              [`${t} a un angle de $${a}^\\circ$ et un angle de $${b}^\\circ$.`, `Le troisième angle mesure $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.`],
              [`On connaît les longueurs $${e + f}$ et $${f + g}$.`, 'Deux longueurs ne disent rien de l\'angle entre ces deux côtés.'],
              [`${t} a l'air rectangle sur un dessin à main levée.`, 'Un dessin ne prouve rien : il faut un codage ou une information.']];
            const v = rnd(1, 3), l = melange([...melange(V).slice(0, v), ...melange(N).slice(0, 4 - v)]);
            return multi({
              titre: 'Peut-on utiliser le théorème de Pythagore ?', competence: 'Vérifier les conditions du théorème de Pythagore',
              sujet: `On veut utiliser le théorème de Pythagore dans le triangle ${t}. Il faut être sûr qu'il est rectangle.`, question: 'Quelles informations suffisent, à elles seules, pour en être sûr ?',
              propositions: l.map(([x, y]) => ({ t: x, v: V.some((w) => w[0] === x), p: y })),
              indice: 'Pour chaque information, demande-toi si elle donne un angle de $90^\\circ$.', indice2: 'La somme des trois angles d\'un triangle est $180^\\circ$.'
            });
          }
        ],
        2: [
          () => { // segment penché sur un quadrillage
            const [dx, dy] = cherche(() => [rnd(2, 8), rnd(1, 5)], ([x, y]) => !entier(r1(Math.hypot(x, y))) && x !== y), u = 28, up = pick([1, -1]), X0 = rnd(0, 9 - dx), Y0 = rnd(0, 6 - dy), v = r1(Math.hypot(dx, dy)), [m, n] = pick([['M', 'N'], ['R', 'S'], ['E', 'F'], ['P', 'Q']]);
            const M = [X0 * u, (up > 0 ? Y0 + dy : Y0) * u], N = [(X0 + dx) * u, (up > 0 ? Y0 : Y0 + dy) * u], K = [N[0], M[1]];
            const fond = [...Array(10)].map((_, i) => L(i * u, 0, i * u, 6 * u, { c: C.gris, w: 0.8 })).join('') + [...Array(7)].map((_, i) => L(0, i * u, 9 * u, i * u, { c: C.gris, w: 0.8 })).join('');
            const dessin = (plus) => fond + plus + trait(M, N, C.rouge, 3) + point(M) + point(N) + T(M[0] - 11, M[1] + (up > 0 ? 17 : -8), m, { g: 700, h: 1 }) + T(N[0] + 11, N[1] + (up > 0 ? -8 : 17), n, { g: 700, h: 1 });
            return exo({
              title: 'Longueur d\'un segment sur un quadrillage', skill: 'Faire apparaître un triangle rectangle pour calculer une longueur',
              statement: `Chaque carreau du quadrillage mesure $1$ cm de côté.${fig(`Quadrillage de 9 carreaux sur 6. Le segment [${m + n}] est l'hypoténuse d'un triangle rectangle qui suit les lignes : ${dx} carreaux en largeur et ${dy} en hauteur.`, dessin(''))}Calculer la longueur $${m + n}$, arrondie au dixième de centimètre.`, answer: rep(v),
              hint1: `Trace un triangle rectangle dont $[${m + n}]$ est l'hypoténuse, en suivant les lignes du quadrillage.`, hint2: `Compte les carreaux : les côtés de l'angle droit mesurent $${dx}$ cm et $${dy}$ cm.`,
              solution: `On suit les lignes du quadrillage pour former un triangle rectangle d'hypoténuse $[${m + n}]$.${fig(`Le même quadrillage avec le triangle rectangle, en pointillés : ${dx} carreaux en largeur, ${dy} en hauteur.`, dessin(trait(M, K, C.bleu, 2.6, '6 4') + trait(K, N, C.orange, 2.6, '6 4') + droit(K, M, N)))}Les côtés de l'angle droit mesurent $${dx}$ cm et $${dy}$ cm. D'après le théorème de Pythagore :\n$$${m + n}^2 = ${dx}^2 + ${dy}^2 = ${dx * dx + dy * dy}$$\nDonc $${m + n} = \\sqrt{${dx * dx + dy * dy}} \\approx ${nb(v)}$ cm.`,
              fautes: [{ a: dx, m: 'Tu as compté les carreaux en largeur seulement. Le segment est penché : il est plus long que cela.' }, { a: dy, m: 'Tu as compté les carreaux en hauteur seulement. Le segment est penché : il est plus long que cela.' }, { a: dx + dy, m: 'C\'est la longueur du chemin qui suit les lignes. En ligne droite, c\'est plus court.' }, { a: dx * dx + dy * dy, m: 'C\'est le carré de la longueur. Il reste à prendre la racine carrée.' },
                { a: rep(r1(Math.sqrt(Math.abs(dx * dx - dy * dy)))), m: 'Tu as soustrait les carrés. Le segment est l\'hypoténuse : les carrés s\'ajoutent.' }]
            });
          },
          () => { // choisir le calcul
            const p = prenom(), plus = pick([true, false]);
            const [x, y, texte] = plus ? pick([
              () => { const h = rnd(8, 18), d = rnd(4, 7); return [h, d, `Un mât vertical mesure $${h}$ m. Un câble tendu relie son sommet à un piquet planté dans le sol horizontal, à $${d}$ m de son pied. Quelle est la longueur du câble, en mètres ?`]; },
              () => { const h = rnd(30, 60), d = rnd(12, 28); return [h, d, `Un drone monte à la verticale jusqu'à $${h}$ m de haut. ${p.nom} a fait $${d}$ m sur le sol horizontal depuis le point de décollage. Quelle distance sépare le drone des pieds ${p.de}, en mètres ?`]; },
              () => { const h = rnd(9, 20), d = rnd(3, 8); return [h, d, `Un voilier avance de $${h}$ km vers le nord, puis de $${d}$ km vers l'est. À quelle distance de son point de départ se trouve-t-il, en kilomètres ?`]; }
            ])() : pick([
              () => { const h = rnd(30, 60), d = rnd(10, 25); return [h, d, `${p.nom} tient un cerf-volant au bout d'un fil tendu de $${h}$ m. Le cerf-volant est à la verticale d'un point du sol situé à $${d}$ m ${p.de}. À quelle hauteur est-il au-dessus de la main ${p.de}, en mètres ?`]; },
              () => { const h = rnd(30, 60) * 10, d = rnd(3, 9) * 10; return [h, d, `Une planche de $${h}$ cm relie le sol horizontal à un quai haut de $${d}$ cm. Quelle distance sépare le bas de la planche du pied du quai, en centimètres ?`]; },
              () => { const h = rnd(24, 60), d = rnd(9, Math.floor(0.6 * h)); return [h, d, `Un cadre rectangulaire a une diagonale de $${h}$ cm et une largeur de $${d}$ cm. Quelle est sa longueur, en centimètres ?`]; }
            ])();
            const add = `$\\sqrt{${x}^2 + ${y}^2}$`, sub = `$\\sqrt{${x}^2 - ${y}^2}$`;
            return qcm({
              title: 'Quel calcul donne la longueur cherchée ?', skill: 'Choisir entre la somme et la différence des carrés',
              statement: `${texte}\n\nQuel calcul donne cette longueur ?`, bon: plus ? add : sub,
              faux: [plus ? [sub, `Avec cette différence, tu fais de $${x}$ l'hypoténuse. Fais un schéma : la longueur cherchée est-elle en face de l'angle droit ?`] : [add, 'Avec cette somme, la longueur cherchée serait l\'hypoténuse. Fais un schéma : quel côté est en face de l\'angle droit ?'],
                plus ? [`$${x}^2 + ${y}^2$`, 'Cette somme donne le carré de la longueur, et non la longueur elle-même.'] : [`$${x}^2 - ${y}^2$`, 'Cette différence donne le carré de la longueur, et non la longueur elle-même.'],
                plus ? [`$${x} + ${y}$`, 'C\'est la longueur du trajet qui suit les deux côtés de l\'angle droit, pas celle du troisième côté.'] : [`$${x} - ${y}$`, 'L\'égalité de Pythagore porte sur les carrés des longueurs. On ne soustrait pas les longueurs elles-mêmes.']],
              hint1: 'Fais un schéma, code l\'angle droit et marque la longueur cherchée d\'un point d\'interrogation.', hint2: 'La longueur cherchée est-elle en face de l\'angle droit, ou est-ce un côté de l\'angle droit ?',
              solution: (plus ? 'Les deux longueurs données sont celles des côtés de l\'angle droit. On cherche l\'hypoténuse : on **ajoute** les carrés, puis on prend la racine carrée.' : `L'hypoténuse est connue : elle mesure $${x}$. On cherche un côté de l'angle droit : on **soustrait** les carrés, puis on prend la racine carrée.`) + `\n\nLe calcul est ${plus ? add : sub}.`
            });
          },
          () => { // ordre de grandeur
            const [e, f, g] = noms(), hyp = pick([true, false]);
            const [a, b] = hyp ? cherche(() => [rnd(4, 15), rnd(4, 15)], ([x, y]) => x < y && y < 2.2 * x && !entier(Math.hypot(x, y))) : cherche(() => [rnd(4, 14), rnd(8, 20)], ([x, y]) => x + 3 <= y && x * 1.35 > y - x && !entier(Math.sqrt(y * y - x * x)) && y - x !== r1(Math.sqrt(y * y - x * x)));
            const w = (x) => `$${nb(x)}$ cm`, d = pick([1.2, 1.7, 2.3]), v = r1(hyp ? Math.hypot(a, b) : Math.sqrt(b * b - a * a));
            return qcm({
              title: 'Une longueur possible, sans calculer', skill: 'Contrôler un résultat par un ordre de grandeur',
              statement: `Le triangle $${e + f + g}$ est rectangle en $${f}$. On donne ` + (hyp ? `$${e + f} = ${a}$ cm et $${f + g} = ${b}$ cm. Une seule de ces longueurs peut être celle de $[${e + g}]$, arrondie au dixième. Laquelle ?` : `$${e + g} = ${b}$ cm et $${e + f} = ${a}$ cm. Une seule de ces longueurs peut être celle de $[${f + g}]$, arrondie au dixième. Laquelle ?`),
              bon: w(v),
              faux: hyp ? [[w(r1(b - d)), `$[${e + g}]$ est l'hypoténuse : c'est le plus long côté du triangle. Compare avec les longueurs données.`], [w(a + b), 'C\'est la somme des deux autres côtés : le triangle serait plat. En ligne droite, c\'est plus court.'], [w(r1(a + b + d)), 'C\'est plus long que le trajet par les deux autres côtés : le triangle ne pourrait pas se fermer.']]
                : [[w(r1(b + d)), `L'hypoténuse est $[${e + g}]$ : aucun autre côté ne peut être plus long qu'elle.`], [w(b - a), 'Avec cette longueur, le triangle serait plat : la somme des deux petits côtés serait égale au plus grand.'], [w(r1(Math.hypot(a, b))), 'Cette longueur dépasse celle de l\'hypoténuse. C\'est ce qu\'on trouve en ajoutant les carrés au lieu de les soustraire.']],
              hint1: `Quel côté est l'hypoténuse ? $[${e + g}]$ ou $[${f + g}]$ ?`, hint2: hyp ? 'L\'hypoténuse est plus longue que chaque autre côté, mais plus courte que leur somme.' : 'Un côté de l\'angle droit est plus court que l\'hypoténuse. Mais, avec l\'autre côté, il doit la dépasser.',
              solution: (hyp ? `$[${e + g}]$ est l'hypoténuse. Sa longueur est plus grande que $${b}$ cm, et plus petite que $${a} + ${b} = ${a + b}$ cm. Seule ${w(v)} convient.\n\nOn vérifie par le calcul : $${a}^2 + ${b}^2 = ${a * a + b * b}$ et $\\sqrt{${a * a + b * b}} \\approx ${nb(v)}$.`
                : `$[${e + g}]$ est l'hypoténuse, donc $${f + g}$ est plus petit que $${b}$ cm. Et $${e + f} + ${f + g}$ doit dépasser $${b}$ cm, donc $${f + g}$ est plus grand que $${b} - ${a} = ${b - a}$ cm. Seule ${w(v)} convient.\n\nOn vérifie par le calcul : $${b}^2 - ${a}^2 = ${b * b - a * a}$ et $\\sqrt{${b * b - a * a}} \\approx ${nb(v)}$.`)
            });
          }
        ],
        3: [
          () => { // aire d'un triangle isocèle
            const [m, h, c] = cherche(() => { const [x, y, z] = pick(TRI.slice(0, 12)); return pick([[x, y, z], [y, x, z]]); }, ([x, y, z]) => x < 3 * y && y < 3 * x && x * y !== 4 * (x + z) && x * y !== 2 * (x + z) && 2 * y !== 2 * (x + z)), [e, f, g] = noms(), P = plan({ [e]: [m, h], [f]: [0, 0], [g]: [2 * m, 0] }, 210, 140);
            const cotes = cote(P[e], P[f], `${c} cm`, P[g]) + cote(P[f], P[g], `${2 * m} cm`, P[e]), base = polygone([P[e], P[f], P[g]], { fond: C.bleu, f: 0.12, c: C.encre, w: 2.2 }) + code(P[e], P[f], 2) + code(P[e], P[g], 2) + cotes + T(P[e][0], P[e][1] - 8, e, { g: 700 }) + T(P[f][0] - 13, P[f][1] + 6, f, { g: 700 }) + T(P[g][0] + 13, P[g][1] + 6, g, { g: 700 });
            return exo({
              title: 'Aire d\'un triangle isocèle', skill: 'Tracer une hauteur pour utiliser le théorème de Pythagore',
              statement: `Le triangle $${e + f + g}$ est isocèle en $${e}$.${fig(`Triangle ${e + f + g} isocèle en ${e}. ${e + f} = ${e + g} = ${c} cm et ${f + g} = ${2 * m} cm.`, base)}Calculer l'aire de ce triangle, en cm².`, answer: String(m * h),
              hint1: `Il manque une hauteur. Trace celle qui part de $${e}$ : où coupe-t-elle $[${f + g}]$ ?`, hint2: `Dans un triangle isocèle, cette hauteur passe par le milieu $H$ de $[${f + g}]$. Donc $${f}H = ${m}$ cm.`,
              solution: `On trace la hauteur $[${e}H]$. Le triangle est isocèle en $${e}$, donc $H$ est le milieu de $[${f + g}]$ et $${f}H = ${2 * m} \\div 2 = ${m}$ cm.\n\nLe triangle $${e}H${f}$ est rectangle en $H$. D'après le théorème de Pythagore :\n$$\\begin{aligned} ${e + f}^2 &= ${e}H^2 + ${f}H^2 \\\\ ${e}H^2 &= ${c}^2 - ${m}^2 \\\\ &= ${c * c - m * m} \\end{aligned}$$\nDonc $${e}H = ${h}$ cm. L'aire est $\\dfrac{${2 * m} \\times ${h}}{2} = ${m * h}$ cm².`,
              fautes: [{ a: h, m: `C'est la hauteur issue de $${e}$. Il reste à calculer l'aire du triangle.` }, { a: 2 * m * h, m: 'Tu as multiplié la base par la hauteur : c\'est l\'aire d\'un rectangle. Celle du triangle est la moitié.' }, { a: m * c, m: `As-tu pris $${c}$ cm pour la hauteur ? Ce côté est penché : la hauteur est perpendiculaire à la base.` }, { a: 2 * m * c, m: 'Tu as multiplié les longueurs de deux côtés. Pour l\'aire, il faut une base et la hauteur qui lui est perpendiculaire.' }, { a: 2 * (m + c), m: 'C\'est le périmètre. On demande l\'aire : il faut une base et une hauteur.' }, { a: rep(m * h / 2), m: 'As-tu calculé l\'aire d\'une moitié du triangle ? La hauteur le partage en deux triangles superposables.' }]
            });
          },
          () => { // quel outil ?
            const [e, f, g, h] = noms(), t = `$${e + f + g}$`, [a, b, c] = pick(TRI), k = rnd(0, 3), u = rnd(20, 70, [45]);
            const O = ['Le théorème de Pythagore', 'La réciproque du théorème de Pythagore', 'La somme des angles d\'un triangle', 'Aucun : il manque une information'];
            const [d1, d2] = cherche(() => [rnd(5, 14), rnd(5, 14)], ([x, y]) => x !== y);
            const texte = [
              () => pick([`${t} est rectangle en $${e}$, avec $${e + f} = ${d1}$ cm et $${e + g} = ${d2}$ cm. On veut calculer $${f + g}$.`, `$${e + f + g + h}$ est un rectangle, avec $${e + f} = ${d1}$ cm et $${f + g} = ${d2}$ cm. On veut calculer $${e + g}$.`, `${t} est rectangle en $${f}$, avec $${e + g} = ${c}$ cm et $${e + f} = ${a}$ cm. On veut calculer $${f + g}$.`]),
              () => { const l = melange([a, b, c]); return `Dans le triangle ${t}, $${e + f} = ${l[0]}$ cm, $${f + g} = ${l[1]}$ cm et $${e + g} = ${l[2]}$ cm. On veut prouver que ce triangle est rectangle.`; },
              () => pick([`Dans le triangle ${t}, l'angle en $${e}$ mesure $${u}^\\circ$ et l'angle en $${f}$ mesure $${90 - u}^\\circ$. On veut prouver que ce triangle est rectangle.`, `Le triangle ${t} est rectangle en $${g}$ et son angle en $${e}$ mesure $${u}^\\circ$. On veut calculer l'angle en $${f}$.`]),
              () => pick([`Dans le triangle ${t}, $${e + f} = ${d1}$ cm et $${f + g} = ${d2}$ cm. On veut calculer $${e + g}$.`, `Le triangle ${t} est tel que $${e + g} = ${d1}$ cm et $${e + f} = ${d2}$ cm. On veut prouver qu'il est rectangle.`])
            ][k]();
            const M = [
              [null, 'La réciproque sert à prouver qu\'un triangle est rectangle. Ici, l\'angle droit est déjà connu : que cherche-t-on ?', 'La somme des angles donne une mesure d\'angle. Ici, on cherche une longueur.', 'L\'énoncé donne bien un angle droit et deux longueurs. Fais un schéma pour les repérer.'],
              ['Le théorème s\'utilise dans un triangle que l\'on sait déjà rectangle. Ici, c\'est ce qu\'il faut prouver.', null, 'L\'énoncé ne donne aucun angle, seulement des longueurs.', 'On connaît les trois longueurs : c\'est assez pour comparer des carrés.'],
              ['L\'égalité de Pythagore porte sur des longueurs. Ici, l\'énoncé ne donne que des angles.', 'La réciproque compare les carrés de trois longueurs. Ici, l\'énoncé ne donne que des angles.', null, 'Relis l\'énoncé et complète un schéma : les mesures données permettent déjà de conclure.'],
              ['Le théorème s\'utilise dans un triangle que l\'on sait déjà rectangle. Relis l\'énoncé : parle-t-il d\'un angle droit ?', 'La réciproque demande les trois longueurs du triangle. Combien en connaît-on ici ?', 'L\'énoncé ne donne aucune mesure d\'angle.', null]
            ][k];
            return qcm({
              title: 'Théorème ou réciproque ?', skill: 'Choisir la propriété qui répond à la question',
              statement: `${texte}\n\nQue faut-il utiliser ?`, bon: O[k], faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [O[i], M[i]]),
              hint1: 'Que sait-on : un angle droit, des longueurs, des angles ? Et que cherche-t-on ?', hint2: 'Théorème : on sait que le triangle est rectangle, on cherche une longueur. Réciproque : on connaît trois longueurs, on cherche si le triangle est rectangle.',
              solution: ['On sait que le triangle est rectangle et on connaît deux longueurs. On cherche la troisième : c\'est le **théorème** de Pythagore.', 'On connaît les trois longueurs et on veut prouver que l\'angle est droit : c\'est la **réciproque** du théorème de Pythagore.', 'L\'énoncé parle d\'angles, et non de longueurs. La **somme des angles** d\'un triangle vaut $180^\\circ$ : elle suffit.', 'On connaît deux longueurs, mais rien ne dit que le triangle est rectangle. On ne peut utiliser ni le théorème, ni la réciproque : il **manque une information**.'][k]
            });
          },
          () => { // programme de test
            const [A, B, D] = melange(TRI.slice(0, 11)), e = ([x, y, z]) => `$x = ${x}$, $y = ${y}$, $z = ${z}$`, mix = pick([[0, 1], [1, 0]]), F = (t) => [t[mix[0]], t[mix[1]], t[2]];
            const presque = (() => { const t = [B[0], B[1], B[2] + pick([1, -1])]; return t[2] > t[1] ? t : [B[0], B[1], B[2] + 1]; })();
            const juste = F(A), ordre = pick([[D[2], D[0], D[1]], [D[0], D[2], D[1]]]), somme = pick([[4, 5, 9], [6, 7, 13], [3, 8, 11], [5, 9, 14]]), autre = cherche(() => pick(TRI.slice(0, 11)), (t) => ![A, B, D].includes(t));
            const calc = ([x, y, z]) => `$${x}^2 + ${y}^2 = ${x * x + y * y}$ et $${z}^2 = ${z * z}$`;
            const l = [{ t: e(juste), v: true, p: `${calc(juste)} : les deux nombres sont égaux.` }, { t: e(ordre), v: false, p: `${calc(ordre)} : ils sont différents. Ce triangle est pourtant rectangle : il fallait entrer le plus grand côté en dernier.` }]
              .concat(melange([{ t: e(presque), v: false, p: `${calc(presque)} : ils sont différents.` }, { t: e(F(autre)), v: true, p: `${calc(F(autre))} : les deux nombres sont égaux.` }, { t: e(somme), v: false, p: `${calc(somme)} : ils sont différents. L'égalité $${somme[0]} + ${somme[1]} = ${somme[2]}$ porte sur les longueurs, et non sur leurs carrés.` }]).slice(0, 2));
            return multi({
              titre: 'Un programme qui teste un triangle', competence: 'Relier un algorithme à la réciproque du théorème de Pythagore',
              sujet: `Ce programme demande trois longueurs.\n\n${programme(['demander x, y et z', 'mettre s à x × x + y × y', 'si s = z × z alors', '    dire « rectangle »', 'sinon', '    dire « non rectangle »'])}`,
              question: 'Quelles valeurs lui font dire « rectangle » ?', propositions: melange(l),
              indice: 'Exécute le programme ligne par ligne, avec les valeurs dans l\'ordre donné.', indice2: 'Calcule d\'abord $s$, puis compare-le avec le carré de $z$, la troisième valeur.'
            });
          }
        ],
        4: [
          () => { // patron de deux faces
            const [s, h, d] = cherche(() => { const [x, y, z] = pick(TRI.slice(1, 13)); return pick([[x, y, z], [y, x, z]]); }, ([x, y]) => x >= 8 && y >= 5 && y < 2 * x && x < 3.2 * y), p = cherche(() => rnd(3, s - 3), (x) => x !== s - x && Math.max(x, s - x) < 3 * Math.min(x, s - x)), q = s - p;
            const u = Math.min(210 / (p + 0.62 * q), 160 / (h + 0.36 * q)), P = (x, y, z) => [(x + 0.62 * y) * u, (h - z - 0.36 * y) * u], M = P(0, 0, 0), N = P(p, q, h), v = Math.min(230 / s, 150 / h);
            const boite = fig(`Boîte en forme de pavé droit, de hauteur ${h} cm. La face avant, bleue, a une largeur de ${p} cm ; la face de droite, orange, a une largeur de ${q} cm. Le point M est en bas à gauche de la face avant, le point N en haut à droite de la face de droite, au bout le plus éloigné.`,
              polygone([P(0, 0, 0), P(p, 0, 0), P(p, 0, h), P(0, 0, h)], { fond: C.bleu, f: 0.2, c: C.encre, w: 2 }) + polygone([P(p, 0, 0), P(p, q, 0), P(p, q, h), P(p, 0, h)], { fond: C.orange, f: 0.25, c: C.encre, w: 2 }) + polygone([P(0, 0, h), P(p, 0, h), P(p, q, h), P(0, q, h)], { c: C.encre, w: 2 })
              + cote(P(0, 0, 0), P(p, 0, 0), `${p} cm`, P(p, 0, h)) + cote(P(p, 0, 0), P(p, q, 0), `${q} cm`, P(0, 0, h)) + cote(P(0, 0, 0), P(0, 0, h), `${h} cm`, P(p, 0, 0)) + point(M, C.rouge) + point(N, C.rouge) + T(M[0] - 13, M[1] + 12, 'M', { g: 700 }) + T(N[0] + 14, N[1] - 4, 'N', { g: 700 }));
            const patron = fig(`Les deux faces posées à plat, côte à côte : un rectangle de ${s} cm sur ${h} cm. Le chemin le plus court est sa diagonale [MN].`,
              rect(0, 0, p * v, h * v, { fond: C.bleu, f: 0.2, c: C.encre, w: 2 }) + rect(p * v, 0, q * v, h * v, { fond: C.orange, f: 0.25, c: C.encre, w: 2 }) + trait([0, h * v], [s * v, 0], C.rouge, 3) + T(-12, h * v + 5, 'M', { g: 700 }) + T(s * v + 12, 5, 'N', { g: 700 }) + T(p * v / 2, h * v + 18, `${p} cm`) + T((p + q / 2) * v, h * v + 18, `${q} cm`));
            return exo({
              title: 'Le plus court chemin d\'une fourmi', skill: 'Déplier un solide pour se ramener à un triangle rectangle',
              statement: `Une fourmi va de $M$ à $N$ en marchant seulement sur les deux faces colorées de cette boîte.${boite}Quelle est la longueur du chemin le plus court, en centimètres ?`, answer: String(d),
              hint1: 'Imagine qu\'on déplie la boîte pour poser les deux faces colorées à plat. Quel est alors le chemin le plus court ?', hint2: `À plat, les deux faces forment un rectangle de $${s}$ cm sur $${h}$ cm.`,
              solution: `On pose les deux faces à plat, côte à côte. Elles forment un seul rectangle, et le chemin le plus court est le segment $[MN]$.${patron}Ce rectangle a pour longueurs $${p} + ${q} = ${s}$ cm et $${h}$ cm. $[MN]$ est l'hypoténuse d'un triangle rectangle :\n$$\\begin{aligned} MN^2 &= ${s}^2 + ${h}^2 \\\\ &= ${s * s + h * h} \\end{aligned}$$\nDonc $MN = ${d}$ cm : c'est la longueur du chemin le plus court.`,
              fautes: [{ a: p + q + h, m: 'C\'est la longueur du chemin qui suit les arêtes. La fourmi peut couper en travers des faces : c\'est plus court.' },
                { a: rep(r1(Math.hypot(p, q, h))), m: 'C\'est la distance en ligne droite à travers la boîte. La fourmi doit rester sur les deux faces.' },
                { a: [rep(r1(Math.hypot(p, h) + q)), rep(r1(Math.hypot(q, h) + p)), rep(r1(Math.hypot(p, h) + Math.hypot(q, h)))], m: 'As-tu calculé un chemin pour chaque face, puis ajouté ? Le chemin le plus court est droit quand les deux faces sont à plat.' },
                { a: s * s + h * h, m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }]
            });
          },
          () => { // échelle qui glisse, longueurs en décimètres
            const E = { 25: [[7, 24], [15, 20]], 50: [[14, 48], [30, 40]], 65: [[16, 63], [25, 60], [33, 56], [39, 52]], 75: [[21, 72], [45, 60]], 85: [[13, 84], [36, 77], [40, 75], [51, 68]] };
            const l = +pick(['25', '50', '65', '65', '75', '85', '85']), [[x1, y1], [x2, y2]] = cherche(() => [pick(E[l]), pick(E[l])], ([a, b]) => a !== b && Math.abs(a[0] - b[0]) !== Math.abs(a[1] - b[1])), bas = x2 > x1, dx = Math.abs(x1 - x2), dy = Math.abs(y1 - y2), k = 170 / l, m = (v) => nb(v / 10), sol = l * k, Z = Math.max(x1, x2) * k;
            const dessin = fig(`Un mur vertical et un sol horizontal. Une échelle est dessinée dans sa première position, en pointillés, puis dans sa seconde position, en trait plein, avec le pied plus ${bas ? 'loin' : 'près'} du mur.`,
              L(0, -8, 0, sol, { c: C.gris, w: 2.4 }) + L(0, sol, Z + 40, sol, { c: C.gris, w: 2.4 }) + [...Array(12)].map((_, i) => L(0, i * sol / 12, -8, i * sol / 12 + 8, { c: C.gris, w: 1.2 })).join('')
              + trait([0, sol - y1 * k], [x1 * k, sol], C.bleu, 3, '7 5') + trait([0, sol - y2 * k], [x2 * k, sol], C.rouge, 3.5) + droit([0, sol], [0, 0], [Z, sol]) + T(x1 * k, sol + 18, 'avant', { c: C.bleu, a: bas ? 'end' : 'start' }) + T(x2 * k, sol + 18, 'après', { c: C.rouge, a: bas ? 'start' : 'end' }));
            return exo({
              title: 'L\'échelle qui glisse', skill: 'Utiliser deux fois le théorème de Pythagore',
              statement: `Une échelle de $${m(l)}$ m est appuyée contre un mur vertical. Son pied est à $${m(x1)}$ m du mur, sur un sol horizontal. ${bas ? `Le pied glisse et s'éloigne encore de $${m(dx)}$ m.` : `On avance le pied de $${m(dx)}$ m vers le mur.`}${dessin}De combien de mètres le haut de l'échelle ${bas ? 'descend-il' : 'monte-t-il'} ?`, answer: rep(dy / 10),
              hint1: 'La longueur de l\'échelle ne change pas. Calcule la hauteur atteinte avant, puis après.', hint2: `Après le déplacement, le pied est à $${m(x2)}$ m du mur.`,
              solution: `Le mur et le sol sont perpendiculaires. L'échelle est l'hypoténuse d'un triangle rectangle, avant et après.\n\n**Avant.** Le carré de la hauteur est $${m(l)}^2 - ${m(x1)}^2 = ${nb((l * l - x1 * x1) / 100)}$. La hauteur est $${m(y1)}$ m.\n\n**Après.** Le pied est à $${m(x1)} ${bas ? '+' : '-'} ${m(dx)} = ${m(x2)}$ m du mur. Le carré de la hauteur est $${m(l)}^2 - ${m(x2)}^2 = ${nb((l * l - x2 * x2) / 100)}$. La hauteur est $${m(y2)}$ m.\n\n$${m(Math.max(y1, y2))} - ${m(Math.min(y1, y2))} = ${m(dy)}$ : le haut de l'échelle ${bas ? 'descend' : 'monte'} de $${m(dy)}$ m.`,
              fautes: [{ a: rep(dx / 10), m: 'Le haut et le pied ne se déplacent pas de la même longueur. Calcule la hauteur avant et après.' }, { a: rep(y2 / 10), m: 'C\'est la hauteur atteinte après le déplacement. On demande de combien elle a changé.' }, { a: rep(y1 / 10), m: 'C\'est la hauteur atteinte au départ. Calcule aussi celle d\'après, puis compare.' }, { a: rep(r1(Math.abs(Math.sqrt(l * l - dx * dx) - y1)) / 10), m: `As-tu pris $${m(dx)}$ m pour la nouvelle distance au mur ? C'est seulement le déplacement du pied.` }]
            });
          },
          () => { // deux cas
            const [a, b] = cherche(() => [rnd(4, 15), rnd(6, 18)], ([x, y]) => x + 1 < y && y < 2.6 * x && !entier(r1(Math.hypot(x, y))) && !entier(r1(Math.sqrt(y * y - x * x)))), p = r1(Math.sqrt(b * b - a * a)), g = r1(Math.hypot(a, b)), [x, y] = melange([a, b]);
            return exo({
              title: 'Un triangle rectangle, deux possibilités', skill: 'Distinguer deux cas selon la place de l\'angle droit',
              statement: `Un triangle rectangle a un côté de $${x}$ cm et un côté de $${y}$ cm. On ne sait pas où est l'angle droit. Quelles sont les **deux** longueurs possibles du troisième côté ?\n\n*Arrondir au dixième de centimètre. Écrire la plus petite, un point-virgule, puis la plus grande.*`, answer: `${rep(p)};${rep(g)}`, acceptedAnswers: [`${rep(g)};${rep(p)}`],
              hint1: `Le côté de $${b}$ cm est-il forcément l'hypoténuse ? Dessine les deux cas.`, hint2: `Premier cas : l'hypoténuse mesure $${b}$ cm. Second cas : l'hypoténuse est le côté inconnu.`,
              solution: `**Premier cas : le côté de $${b}$ cm est l'hypoténuse.** Le carré du troisième côté est $${b}^2 - ${a}^2 = ${b * b - a * a}$. Sa longueur est $\\sqrt{${b * b - a * a}} \\approx ${nb(p)}$ cm.\n\n**Second cas : le troisième côté est l'hypoténuse.** Son carré est $${a}^2 + ${b}^2 = ${a * a + b * b}$. Sa longueur est $\\sqrt{${a * a + b * b}} \\approx ${nb(g)}$ cm.\n\nLe côté de $${a}$ cm ne peut pas être l'hypoténuse : il est plus court que celui de $${b}$ cm.\n\nLes deux longueurs possibles sont $${nb(p)}$ cm et $${nb(g)}$ cm.`,
              fautes: [{ a: [`${b * b - a * a};${a * a + b * b}`, `${a * a + b * b};${b * b - a * a}`], m: 'Ce sont les carrés des longueurs cherchées. Il reste à prendre les racines carrées.' }, { a: [`${b - a};${a + b}`, `${a + b};${b - a}`], m: 'Tu as ajouté et soustrait les longueurs. L\'égalité de Pythagore porte sur leurs carrés.' }]
            });
          }
        ]
      };
    }
  });
})();

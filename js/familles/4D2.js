/**
 * 4D2 (4e, Probabilités : événement contraire, deux épreuves) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4D2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, fr, frac, pl, rep, IRR, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, cercle, T, barres } = G.atelierFigures;
  const pgcd = (a, b) => G.gcd(a, b);
  const PLUS = '**Pour aller plus loin** (deux épreuves).\n\n';
  const suite = (n) => [...Array(n).keys()].map((i) => i + 1);
  /** Quotient, puis fraction simplifiée s'il y a lieu */
  const quo = (n, d) => `${frac(n, d)}${pgcd(n, d) > 1 ? ` = ${fr(n, d)}` : ''}`;
  const r2 = (x) => Math.round(x * 1e6) / 1e6;

  // --------------------------------------------------------------- messages communs
  const CONTRAIRE = 'C\'est la probabilité de l\'événement contraire. Relis la question : que veut-on voir se produire ?';
  const DONNEE = 'C\'est la probabilité de l\'événement donné. On demande celle de son contraire : ensemble, elles font $1$.';
  const NOMBRE = 'C\'est un nombre d\'issues, pas encore une probabilité : divise-le par le nombre total d\'issues.';
  const LONGUEURS = 'Tu as comparé des longueurs. La fléchette tombe sur une surface : compare l\'aire de la zone et l\'aire de la cible.';
  const LONG_CHEMIN = 'Tu as additionné les probabilités des deux épreuves. Le long d\'un chemin de l\'arbre, on multiplie.';
  const LIGNE = 'Refais toi-même le calcul de chaque ligne, en partant de la première. On cherche la première erreur, pas celles qui en découlent.';
  const UN_CHEMIN = 'C\'est la probabilité d\'un seul chemin de l\'arbre. Un autre chemin réalise-t-il aussi l\'événement ?';

  // --------------------------------------------------------------- phrases et leur contraire
  const PHRASES = [
    () => { const n = pick([6, 8, 10, 12]), k = rnd(3, n - 2); return pick([
      [n, `obtenir plus de $${k}$`, `obtenir $${k}$ ou moins`, [[`obtenir moins de $${k}$`, `Si le dé donne $${k}$, aucune des deux phrases n'est vraie. Une issue est oubliée.`], [`obtenir $${k}$ ou plus`, `Si le dé donne $${n}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir $${k}$`, 'Ces deux phrases oublient plusieurs issues. Le contraire doit être vrai chaque fois que l\'événement ne se produit pas.']]],
      [n, `obtenir $${k}$ ou plus`, `obtenir moins de $${k}$`, [[`obtenir $${k}$ ou moins`, `Si le dé donne $${k}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir plus de $${k}$`, `Si le dé donne $${n}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir un nombre différent de $${k}$`, `Si le dé donne $${n}$, les deux phrases sont vraies : ce n'est pas possible pour un événement et son contraire.`]]],
      [n, `obtenir moins de $${k}$`, `obtenir $${k}$ ou plus`, [[`obtenir plus de $${k}$`, `Si le dé donne $${k}$, aucune des deux phrases n'est vraie. Une issue est oubliée.`], [`obtenir $${k}$ ou moins`, 'Si le dé donne $1$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], [`obtenir $${n}$`, 'Ces deux phrases oublient plusieurs issues. Le contraire doit être vrai chaque fois que l\'événement ne se produit pas.']]],
      [n, 'obtenir un multiple de $3$', 'obtenir un nombre qui n\'est pas un multiple de $3$', [['obtenir un nombre impair', 'Si le dé donne $3$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], ['obtenir un nombre pair', 'Si le dé donne $6$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], ['obtenir $1$ ou $2$', 'Si le dé donne $4$, aucune des deux phrases n\'est vraie : il manque des issues.']]]
    ]).map((x, i) => (i ? x : `On lance un dé équilibré à $${x}$ faces, numérotées de $1$ à $${x}$.`)); },
    () => { const [a, b, c] = melange(['rouge', 'verte', 'jaune', 'noire']); return ['Un sac contient des boules ' + [a, b, c].map((x) => x + 's').join(', ').replace(/, ([^,]*)$/, ' et $1') + '. On en tire une au hasard.', `tirer une boule ${a}`, `tirer une boule ${b} ou une boule ${c}`, [[`tirer une boule ${b}`, `Et si la boule est ${c} ? Aucune des deux phrases n'est vraie : une couleur est oubliée.`], [`tirer une boule ${c}`, `Et si la boule est ${b} ? Aucune des deux phrases n'est vraie : une couleur est oubliée.`], [`tirer une boule ${a} ou une boule ${b}`, `Si la boule est ${a}, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`]]]; },
    () => { const n = rnd(3, 5), [ctx, oui, non, m] = pick([[`Un archer tire $${n}$ flèches.`, 'atteint la cible', 'manque la cible', 'flèche'], [`On sème $${n}$ graines.`, 'germe', 'ne germe pas', 'graine'], [`On allume $${n}$ lampes.`, 'fonctionne', 'est en panne', 'lampe']]);
      const plur = { 'atteint la cible': 'atteignent la cible', germe: 'germent', fonctionne: 'fonctionnent' }[oui], nég = { 'atteint la cible': 'n\'atteint la cible', germe: 'ne germe', fonctionne: 'ne fonctionne' }[oui];
      const A = `au moins une ${m} ${oui}`, Z = `aucune ${m} ${nég}`, B = `au moins une ${m} ${non}`, Q = `toutes les ${m}s ${plur}`, U = `une seule ${m} ${oui}`;
      return pick([[ctx, A, Z, [[B, `Imagine une ${m} qui ${oui} et une autre qui ${non} : les deux phrases sont vraies. Ce ne sont pas des contraires.`], [Q, `Si toutes les ${m}s conviennent, l'événement de départ est vrai lui aussi. Ce ne sont pas des contraires.`], [U, '« Au moins une » veut dire une ou plus. Avec une seule, les deux phrases sont vraies.']]],
        [ctx, Q, B, [[Z, `Imagine une ${m} qui ${oui} et une autre qui ${non} : aucune des deux phrases n'est vraie. Il manque des cas.`], [U, `Imagine $2$ ${m}s sur $${n}$ : aucune des deux phrases n'est vraie. Il manque des cas.`], [A, 'Cette phrase est vraie dès que l\'événement de départ est vrai. Ce ne sont pas des contraires.']]]]); }
  ];

  // --------------------------------------------------------------- boules dessinées
  const TEINTE = { B: ['bleue', C.bleu], O: ['orange', C.orange], V: ['verte', C.vert] };
  const boules = (S) => { const c = Math.ceil(S.length / 2); return fig(`${S.length} boules numérotées : ${S.map((x, i) => `${i + 1} ${TEINTE[x][0]}`).join(', ')}.`,
    S.map((x, i) => { const X = 48 * (i % c), Y = 50 * Math.floor(i / c); return cercle(X, Y, 21, { fond: TEINTE[x][1], f: 0.25, w: 1.8, c: TEINTE[x][1] }) + T(X, Y + 1, i + 1, { t: 16, g: 700 }) + T(X, Y + 15, x, { t: 12 }); }).join('')); };

  // --------------------------------------------------------------- travaux d'élèves sur deux épreuves (la ligne fausse est tirée au sort)
  const TRAVAUX = {
    1: [
      () => { const s = rnd(4, 10); return [`On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit $${s}$ ?`, ['Les sommes vont de $2$ à $12$ : il y a $11$ issues équiprobables.', `Une seule de ces issues est la somme $${s}$.`, `La probabilité est $${frac(1, 11)}$.`], [], 'Les sommes n\'ont pas toutes la même chance. Les issues équiprobables sont les $6 \\times 6 = 36$ couples de nombres.', `$${quo(6 - Math.abs(s - 7), 36)}$`]; },
      () => { const n = rnd(4, 9), p = n - 1; return [`Une roue a $${n}$ secteurs égaux, dont un seul gagnant. On la fait tourner deux fois. Quelle est la probabilité de gagner au moins une fois ?`, ['Le contraire de « gagner au moins une fois » est « perdre au moins une fois ».', `La probabilité de perdre un tour est $${frac(p, n)}$.`, `La probabilité cherchée est $1 - ${frac(p, n)} = ${frac(1, n)}$.`], [], 'Si on gagne un tour et qu\'on perd l\'autre, les deux phrases sont vraies. Le contraire est « perdre les deux fois ».', `$1 - ${frac(p, n)} \\times ${frac(p, n)} = ${frac(n * n - p * p, n * n)}$`]; }
    ],
    2: [
      () => { const [n, a] = pick([[5, 2], [7, 2], [7, 3], [8, 3], [9, 2], [9, 4], [11, 3], [11, 4]]); return [`Une roue a $${n}$ secteurs égaux, dont $${a}$ rouges. On la fait tourner deux fois. Quelle est la probabilité d'obtenir deux fois rouge ?`, [`À chaque tour, la probabilité d'obtenir rouge est $${frac(a, n)}$.`, `Pour les deux tours, on calcule $${frac(a, n)} + ${frac(a, n)}$.`, `La probabilité est $${frac(2 * a, n)}$.`], ['Cette ligne est juste : on compte les secteurs rouges parmi tous les secteurs.'], 'Le long d\'un chemin, on multiplie. Avec l\'addition, réussir deux fois serait plus facile que réussir une fois.', `$${frac(a, n)} \\times ${frac(a, n)} = ${frac(a * a, n * n)}$`]; },
      () => { const s = rnd(3, 6), k = Math.floor(s / 2), L = suite(k).map((i) => `$(${i} ; ${s - i})$`); return [`On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit $${s}$ ?`, ['Il y a $6 \\times 6 = 36$ issues équiprobables.', `${k > 1 ? 'Les seules issues favorables sont' : 'La seule issue favorable est'} ${L.join(' et ')}.`, `La probabilité est $${quo(k, 36)}$.`], ['Cette ligne est juste : chaque nombre du premier dé se combine avec chaque nombre du second.'], `$(1 ; ${s - 1})$ et $(${s - 1} ; 1)$ sont deux issues différentes : l'élève en a oublié. Il y en a $${s - 1}$ en tout.`, `$${quo(s - 1, 36)}$`]; }
    ],
    3: [
      () => { const n = rnd(4, 9), p = n - 1; return [`Une roue a $${n}$ secteurs égaux, dont un seul gagnant. On la fait tourner deux fois. Quelle est la probabilité de gagner au moins une fois ?`, ['Le contraire de « gagner au moins une fois » est « perdre les deux fois ».', `La probabilité de perdre les deux fois est $${frac(p, n)} \\times ${frac(p, n)} = ${frac(p * p, n * n)}$.`, `La probabilité cherchée est $${frac(p * p, n * n)}$.`], ['Cette ligne est juste : ne jamais gagner, c\'est perdre à chaque tour.', 'Cette ligne est juste : le long d\'un chemin, on multiplie.'], 'L\'élève a donné la probabilité de l\'événement contraire. Il restait à la soustraire de $1$.', `$1 - ${frac(p * p, n * n)} = ${frac(n * n - p * p, n * n)}$`]; },
      () => { const [a, b] = cherche(() => [rnd(1, 5), rnd(1, 5)], ([x, y]) => x + y > 3 && x !== y && pgcd(x, y) === 1), n = a + b; return [`Un sac contient $${a}$ ${pl(a, 'boule rouge', 'boules rouges')} et $${b}$ ${pl(b, 'boule noire', 'boules noires')}. On tire une boule, on la remet, puis on en tire une autre. Quelle est la probabilité d'obtenir deux couleurs différentes ?`, [`La probabilité de « rouge puis noire » est $${frac(a, n)} \\times ${frac(b, n)} = ${frac(a * b, n * n)}$.`, `La probabilité de « noire puis rouge » est aussi $${frac(a * b, n * n)}$.`, `La probabilité cherchée est $${frac(a * b, n * n)} \\times ${frac(a * b, n * n)}$.`], ['Cette ligne est juste : le long d\'un chemin, on multiplie.', 'Cette ligne est juste : on multiplie les deux mêmes fractions, dans l\'autre ordre.'], 'Deux chemins différents réalisent l\'événement : on additionne leurs probabilités.', `$${frac(a * b, n * n)} + ${frac(a * b, n * n)} = ${quo(2 * a * b, n * n)}$`]; }
    ]
  };

  // --------------------------------------------------------------- paris sur deux dés
  const PARIS = [
    ...[3, 4, 5, 6, 7, 8, 9, 10, 11].map((s) => [`La somme est $${s}$`, (i, j) => i + j === s]),
    ['On obtient un double', (i, j) => i === j], ['L\'écart est $1$', (i, j) => Math.abs(i - j) === 1], ['L\'écart est $2$', (i, j) => Math.abs(i - j) === 2],
    ['La somme est $10$ ou plus', (i, j) => i + j >= 10], ['La somme est $5$ ou moins', (i, j) => i + j <= 5], ['Les deux nombres sont impairs', (i, j) => i % 2 === 1 && j % 2 === 1],
    ['On obtient au moins un $6$', (i, j) => i === 6 || j === 6], ['On obtient exactement un $1$', (i, j) => (i === 1) !== (j === 1)], ['Les deux nombres sont plus petits que $4$', (i, j) => i < 4 && j < 4]
  ].map(([t, f]) => [t, suite(6).reduce((s, i) => s + suite(6).filter((j) => f(i, j)).length, 0)]);

  Object.assign(G, {
    fautes_4D2(q, o) {
      const s = q.statement, N = o.nombres(s), F = o.fractions(s), x = (n, d) => o.fraction(n, d), dec = (v) => o.decimal(v, 6);
      switch (q.title) {
        case 'Probabilité de la dernière issue': {
          const [a, b] = N;
          return [
            { a: dec(a + b), m: 'C\'est la probabilité d\'obtenir l\'un des deux premiers secteurs. Que manque-t-il pour arriver à $1$ ?' },
            { a: [dec(1 - a), dec(1 - b)], m: 'Tu n\'as soustrait qu\'une des deux probabilités données. Les trois ensemble doivent faire $1$.' },
            { a: ['1/3', '0,33'], m: 'Il y a trois secteurs, mais ils n\'ont pas la même chance : sers-toi des probabilités données.' }
          ];
        }
        case 'Probabilité sur une roue à secteurs inégaux': case 'Roue à secteurs inégaux : lire les angles': {
          const T0 = s.replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/, '$1 '), nom = (T0.match(/(?:secteur|obtenir) (rouge|bleu|vert|jaune) \?/) || [])[1];
          const A = [...T0.matchAll(/(rouge|bleu|vert|jaune) (?:\(\$|: )(\d+)/g)].map((m) => [m[1], +m[2]]), connu = A.reduce((t, l) => t + l[1], 0), v = (A.find((l) => l[0] === nom) || [0, 360 - connu])[1], n = /: \?/.test(T0) ? 3 : A.length;
          return [
            { a: x(1, n), m: `Il y a $${n}$ secteurs, mais ils n'ont pas la même taille. Compare l'angle du secteur à un tour complet.` },
            ...(v === 180 ? [{ a: '1', m: '$1$ est la probabilité d\'un événement certain. La roue s\'arrête-t-elle toujours sur ce secteur ?' }] : []),
            { a: String(v), m: 'C\'est l\'angle du secteur, en degrés. Pour une probabilité, on le compare à un tour complet.' },
            { a: x(v, 100), m: 'Tu as divisé par $100$. Un tour complet mesure $360^\\circ$.' },
            { a: x(360 - v, 360), m: CONTRAIRE },
            { a: v !== 180 && x(v, 180), m: 'Tu as divisé par $180$. Un tour complet mesure $360^\\circ$.' },
            { a: v !== 180 && x(v, 360 - v), m: 'Tu as divisé par l\'angle des autres secteurs. Au dénominateur, il faut le tour complet.' }
          ].filter((z) => z.a);
        }
        case 'Probabilités d\'un osselet': {
          const [a, b, c] = N, ou = /face A ou sur/.test(s), non = /ne retombe pas/.test(s);
          return ou ? [{ a: dec(1 - a - b), m: CONTRAIRE }, { a: [dec(a), dec(b)], m: 'C\'est la probabilité d\'une seule des deux faces. L\'événement est réalisé par l\'une **ou** l\'autre.' }, { a: dec(a * b), m: 'Tu as multiplié. Pour « A ou B », on additionne les probabilités des issues favorables.' }]
            : non ? [{ a: dec(a), m: DONNEE }, { a: dec(b + c), m: 'Tu as oublié une face : il y en a quatre. Pense plutôt à soustraire de $1$.' }]
              : [{ a: dec(a + b + c), m: CONTRAIRE }, { a: '0,25', m: 'Il y a quatre faces, mais l\'énoncé dit qu\'elles ne sont pas équiprobables.' }, { a: [dec(1 - a - b), dec(1 - a - c), dec(1 - b - c)], m: 'Tu as oublié une des trois probabilités données. Les quatre faces ensemble doivent faire $1$.' }];
        }
        case 'Calcul de l\'événement contraire': {
          const p = N[0];
          return [{ a: dec(p), m: DONNEE }, { a: dec(1.1 - p), m: 'Vérifie ta soustraction : ajoute ta réponse à la probabilité donnée. Trouves-tu exactement $1$ ?' }, { a: dec(100 - p), m: 'Tu as soustrait de $100$. La probabilité est écrite en décimal : ensemble, les deux font $1$.' }];
        }
        case 'Événement contraire sous forme de fraction': {
          const [[n, d]] = F;
          return [{ a: x(n, d), m: DONNEE }, { a: String(d - n), m: `Pense au dénominateur : $1$ s'écrit $${frac(d, d)}$, et on soustrait des parts de même taille.` }, { a: x(d, n), m: 'Tu as inversé la fraction. Le contraire se trouve par une soustraction : pars de $1$.' }, { a: x(n - 1, d), m: `Tu as retiré $1$ au numérateur. Ici, $1$ s'écrit $${frac(d, d)}$.` }];
        }
        case 'Somme des probabilités de toutes les issues':
          return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
            const l = o.nombres(t);
            if (l.length === 3) return { a: t, m: `Additionne ces trois nombres : on trouve $${nb(r2(l[0] + l[1] + l[2]))}$. Est-ce la probabilité d'un événement certain ?` };
            return { a: t, m: t === '100' ? 'Il faut penser à $100\\,\\%$, et non à $100$. Comment s\'écrit $100\\,\\%$ sans le signe % ?' : t === '0' ? '$0$ est la probabilité d\'un événement impossible. Ici, on est sûr d\'obtenir l\'une des issues.' : /\//.test(t) ? 'C\'est la probabilité d\'une seule issue. On demande ce qu\'elles font toutes ensemble.' : 'C\'est le nombre d\'issues. On additionne leurs probabilités, qui sont des nombres plus petits que $1$.' };
          });
        case 'Probabilité d\'une issue en situation d\'équiprobabilité':
          return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => ({ a: t, m: t === '1' ? '$1$ est la probabilité d\'un événement certain. Ici, plusieurs issues sont possibles.' : t === '1/2' ? 'Il y a bien plus de deux issues. Compte-les, puis partage $1$ en parts égales.' : /\//.test(t) ? 'Il manque une issue au dénominateur. Compte toutes les issues, celle que tu regardes comprise.' : 'C\'est le nombre d\'issues. Une probabilité ne dépasse jamais $1$.' }));
        case 'Événement contraire en pourcentage': {
          const p = N[0];
          return [{ a: dec(p / 100), m: DONNEE }, { a: String(100 - p), m: 'Le calcul est bon en pourcentage. On demande une écriture décimale : divise par $100$.' }];
        }
        case 'Pour aller plus loin : nombre d\'issues d\'une expérience à plusieurs épreuves': {
          if (/trois fois/.test(s)) return [{ a: '6', m: 'Tu as additionné les issues. À chaque lancer, le nombre de chemins de l\'arbre est multiplié par $2$.' }, { a: '4', m: 'C\'est le nombre d\'issues de deux lancers. Ajoute une étape à ton arbre.' }];
          const urne = /urne/.test(s), a = /pièce/.test(s) ? 2 : N[0], b = urne ? N[0] : N[N.length - 1];
          return [{ a: String(a + b), m: urne && a === 3 ? 'Dessine l\'arbre. De chaque première boule partent autant de branches qu\'il y a de boules, car la boule est remise.' : 'Tu as additionné. Chaque issue de la première épreuve se combine avec toutes celles de la seconde.' }, ...(urne ? [{ a: String(a * (a - 1)), m: 'La première boule est remise dans l\'urne : on peut la tirer une seconde fois.' }] : [])];
        }
        case 'Ne pas obtenir un résultat donné au dé': {
          const n = N[0], k = +(s.match(/le nombre (\d+)/) || [])[1];
          return [{ a: x(1, n), m: CONTRAIRE }, { a: x(k, n), m: `Le nombre $${k}$ est inscrit sur une seule face. On compte les faces, pas ce qui est écrit dessus.` }, { a: [x(n - k, n)], m: `Tu as retiré $${k}$ faces. Une seule face porte le nombre $${k}$.` }, { a: String(n - 1), m: NOMBRE }];
        }
        case 'Probabilité de ne pas tirer une couleur': {
          const L = [...s.matchAll(/\$(\d+)\$ boules (rouge|verte|bleue|jaune)s/g)].map((m) => [m[2], +m[1]]), t = L.reduce((u, l) => u + l[1], 0), c = L.find((l) => l[0] === s.match(/PAS (\w+)/)[1])[1];
          return [{ a: x(c, t), m: CONTRAIRE }, { a: x(c, t - c), m: 'Tu as divisé par le nombre des autres boules. Au dénominateur, il faut toutes les boules.' }, { a: String(t - c), m: NOMBRE }, { a: x(L.length - 1, L.length), m: 'Tu as compté les couleurs. Ce sont les boules qui ont toutes la même chance : compte les boules.' }, { a: L.filter((l) => l[1] !== c).map((l) => x(l[1], t)), m: 'Tu n\'as compté qu\'une seule des autres couleurs. Toutes les autres conviennent.' }];
        }
        case 'Roue à secteurs inégaux : calculs avec des fractions': {
          const [[a, b], [c, d]] = F, n = a * d + b * c, D = b * d;
          return [
            ...(/ne pas obtenir/.test(s) && 3 * a === b ? [] : [{ a: '1/3', m: 'Est-ce une chance sur trois parce qu\'il y a trois secteurs ? Ils n\'ont pas la même taille : sers-toi des probabilités données.' }]),
            ...(/rouge ou bleu/.test(s) ? [{ a: x(D - n, D), m: CONTRAIRE }] : /ne pas obtenir/.test(s) ? [{ a: x(a, b), m: DONNEE }, { a: x(d - c, d), m: 'Tu as pris le contraire de bleu. Relis la couleur demandée.' }] : [{ a: x(n, D), m: CONTRAIRE }, { a: [x(b - a, b), x(d - c, d)], m: 'Tu n\'as soustrait qu\'une des deux probabilités. Les trois secteurs ensemble font $1$.' }]),
            { a: [x(a + c, b + d), x(b + d - a - c, b + d)], m: 'Tu as additionné les dénominateurs. Écris d\'abord les deux fractions avec le même dénominateur.' }
          ];
        }
        case 'Tirage sans succès': {
          const [t, g] = N;
          return [{ a: dec(g / t), m: 'C\'est la probabilité de tirer un billet gagnant. On demande un billet perdant.' }, { a: String(t - g), m: 'C\'est le nombre de billets perdants. Pour une probabilité, divise-le par le nombre total de billets.' }, { a: dec(+(g / (t - g)).toFixed(3)), m: 'Tu as divisé par le nombre de billets perdants. Au dénominateur, il faut tous les billets.' }];
        }
        case 'Probabilité sur une cible : rapport d\'aires': case 'Cible : ne pas atteindre la zone': case 'Probabilité sur une cible carrée': {
          const L = N.filter((v) => v > 1), W = L[0], H = /cible carrée/.test(s) ? W : L[1], k = /cible carrée/.test(s) ? 1 : 2, a = L[k], b = /zone (rouge )?carrée/.test(s) ? a : L[k + 1], z = a * b, S = W * H, non = /ne pas atteindre/.test(s);
          return [{ a: non ? x(z, S) : x(S - z, S), m: CONTRAIRE }, { a: [x(a, W), x(b, H), x(a + b, W + H)].concat(non ? [x(W - a, W), x(H - b, H)] : []), m: LONGUEURS }, { a: x(z, S - z), m: 'Tu as divisé par l\'aire du reste de la cible. Au dénominateur, il faut l\'aire de toute la cible.' }, { a: String(z), m: 'C\'est l\'aire de la zone, en cm². Compare-la à l\'aire de la cible.' }];
        }
        case 'Trouver l\'erreur : somme des probabilités': return [{ a: ['1', '2', '3'], m: LIGNE }];
        case 'Corriger l\'erreur : somme des probabilités': {
          const l = o.nombres(s.split('**Ligne 3**')[1] || '');
          return [{ a: l.slice(1, 3).map(dec), m: 'Ce nombre vient du travail à corriger. Trouve la première ligne fausse, puis refais les calculs à partir d\'elle.' }];
        }
        case 'Cible circulaire : atteindre le disque central': case 'Cible circulaire : rester hors du disque central': {
          const [R, r] = N, non = /en dehors/.test(s), c = r * r, S = R * R;
          return [{ a: non ? x(c, S) : x(S - c, S), m: CONTRAIRE }, { a: [x(r, R), x(R - r, R)], m: LONGUEURS }, { a: x((R - r) * (R - r), S), m: 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }, { a: x(c, S - c), m: 'Tu as divisé par l\'aire de l\'anneau. Au dénominateur, il faut l\'aire de toute la cible.' }];
        }
        case 'Osselet : estimer une probabilité par la fréquence': case 'Estimer des probabilités avec un osselet': {
          const n = N[0], E = /Effectif/.test(s) ? o.nombres(s.split('Effectif')[1]).slice(0, 4) : N.slice(1, 5), u = Number(String(q.answer).replace(',', '.')) * n, f = (v) => dec(v / n);
          return [{ a: f(n - u), m: CONTRAIRE }, { a: dec(u), m: `C'est un effectif. Divise-le par le nombre total de lancers, $${nb(n)}$.` }, ...(/ni sur/.test(s) || /face A ou/.test(s) ? [{ a: E.map(f), m: 'C\'est la fréquence d\'une seule face. Deux faces réalisent l\'événement.' }] : []), { a: ['0,25', '0,5'], m: 'Les faces ne sont pas équiprobables : sers-toi des effectifs observés.' }];
        }
        case 'Dé truqué : une situation non équiprobable': {
          const j = +s.match(/la face \$(\d)\$/)[1], k = +s.match(/a \$(\d)\$ fois/)[1], ask = s.split('**')[1] || '', D = 5 + k;
          const faces = /nombre pair/.test(ask) ? [2, 4, 6] : /nombre impair/.test(ask) ? [1, 3, 5] : /ne pas/.test(ask) ? suite(6).filter((v) => v !== j) : [+(ask.match(/face \$(\d)\$/) || [0, j])[1]], v = faces.reduce((t, i) => t + (i === j ? k : 1), 0);
          const L = [
            { a: x(faces.length, 6), m: 'Tu as fait comme si les six faces avaient la même chance. Ce dé est truqué : ce n\'est pas le cas.' },
            { a: x(D - v, D), m: faces.length === D - v && faces.includes(j) ? `As-tu compté la face $${j}$ comme une face ordinaire, ou pris l'événement contraire ? Cette face convient, et elle compte pour $${k}$ faces ordinaires.` : CONTRAIRE },
            { a: [x(v, 6 + k), ...(faces.includes(j) ? [x(v, 6)] : [])], m: `La somme des six probabilités doit faire $1$ : cinq faces ordinaires, et une face qui compte pour $${k}$.` },
            faces.includes(j) && faces.length !== D - v && { a: x(faces.length, D), m: `La face $${j}$ convient aussi, mais elle compte pour $${k}$ faces ordinaires, pas pour une.` },
            { a: [x(1, k), x(k, 1)], m: 'Ce nombre compare deux faces entre elles. Écris que les six probabilités ont pour somme $1$.' }
          ].filter(Boolean);
          return L.map((l, i) => ({ m: l.m, a: [].concat(l.a).filter((t) => !L.slice(0, i).some((p) => [].concat(p.a).includes(t))) })).filter((l) => l.a.length); // une réponse, un seul message
        }
        case 'Pour aller plus loin : au moins une fois, passer par le contraire': {
          const n = +s.match(/(?:à|en) \$(\d+)\$ (?:faces|secteurs)/)[1], u = s.split('au moins une fois')[1], v = o.nombres(u)[0], k = /pair/.test(u) ? n / 2 : /inférieur/.test(u) ? v : /supérieur/.test(u) ? n - v + 1 : 1;
          if (2 * k === n) return [{ a: '1/2', m: 'C\'est la probabilité de réussir à un essai donné. Avec deux essais, on a plus de chances.' }, { a: '1/4', m: 'C\'est la probabilité d\'un seul des quatre chemins de l\'arbre. Lesquels contiennent au moins une réussite ?' }, { a: '1', m: 'Tu as additionné les deux essais. Est-on vraiment certain de gagner ? Pense au contraire.' }];
          return [
            { a: x(k, n), m: 'C\'est la probabilité de réussir en un seul essai. Avec deux essais, on a plus de chances.' },
            { a: x((n - k) * (n - k), n * n), m: 'C\'est la probabilité de ne jamais réussir. Que faut-il encore faire pour obtenir le contraire ?' },
            { a: x(2 * k, n), m: 'Tu as additionné les deux essais : le cas où l\'on réussit deux fois est compté deux fois. Pense au contraire.' },
            { a: x(k * k, n * n), m: 'C\'est la probabilité de réussir **deux** fois. « Au moins une fois » veut dire une fois ou deux.' },
            { a: x(k * (n - k), n * n), m: UN_CHEMIN }, { a: x(2 * k * (n - k), n * n), m: 'C\'est la probabilité de réussir exactement une fois. « Au moins une fois » contient aussi deux réussites.' }
          ];
        }
        case 'Pour aller plus loin : deux lancers de pièces': case 'Pour aller plus loin : deux lancers d\'un jeton bicolore': case 'Pour aller plus loin : deux tours de roue': case 'Pour aller plus loin : expérience à deux épreuves (pièces)':
          return [
            { a: ['1/3', '2/3'], m: 'Tu as compté trois cas. Mais « un de chaque » correspond à deux issues, selon l\'ordre : dessine l\'arbre.' },
            { a: '1/4', m: 'C\'est la probabilité d\'un seul des quatre chemins. Écris les quatre issues, puis entoure toutes celles qui conviennent.' },
            { a: '1/2', m: 'C\'est la probabilité de deux chemins sur quatre. Écris les quatre issues, puis relis la question pour chacune.' },
            { a: '3/4', m: 'C\'est la probabilité de trois chemins sur quatre. Vérifie que chacun des trois réalise l\'événement.' }
          ];
        case 'Pour aller plus loin : événement à deux épreuves successives': {
          const n = N[0], good = q.options[q.correctIndex], [g, h] = good.split('/').map(Number), k = Math.round(2 * n * g / h);
          return [
            { a: x(k, n), m: 'C\'est la probabilité pour le dé tout seul. Il faut aussi que la pièce donne le bon côté.' },
            { a: x(n + 2 * k, 2 * n), m: LONG_CHEMIN },
            { a: x(k + 1, n + 2), m: 'Tu as additionné les faces de la pièce et celles du dé. Chaque côté de la pièce se combine avec chaque face : multiplie.' },
            { a: x(1, 2 * n), m: 'C\'est la probabilité d\'une seule issue, par exemple « Pile » et $1$. Compte tous les nombres qui conviennent.' },
            { a: x(k + 1, 2 * n), m: 'Recompte les nombres du dé qui conviennent, en les écrivant tous.' }
          ];
        }
        case 'Pour aller plus loin : deux urnes, probabilité d\'un chemin': {
          const [r, b, u, v] = [...s.matchAll(/\$(\d+)\$ boule/g)].map((m) => +m[1]);
          return [
            { a: x(r * (u + v) + u * (r + b), (r + b) * (u + v)), m: LONG_CHEMIN }, { a: x(r + u, r + b + u + v), m: 'Tu as mélangé les deux urnes. On tire une boule dans chacune : calcule deux probabilités, puis multiplie.' },
            { a: [x(r, r + b), x(u, u + v)], m: 'C\'est la probabilité de tirer une rouge dans une seule des deux urnes.' }, { a: x(b * v, (r + b) * (u + v)), m: 'C\'est la probabilité d\'obtenir deux boules vertes. Relis la couleur demandée.' }
          ];
        }
        case 'Pour aller plus loin : obtenir un double avec deux dés':
          return [{ a: '1/36', m: 'C\'est la probabilité d\'un seul double, par exemple $(1 ; 1)$. Il y en a d\'autres.' }, { a: '1/12', m: 'Compte les cases de la diagonale du tableau, puis toutes les cases.' }, { a: ['2/7', '6/21'], m: 'Tu as compté $(1 ; 2)$ et $(2 ; 1)$ pour une seule issue. Le tableau a $6 \\times 6$ cases.' }];
        case 'Pour aller plus loin : somme de deux dés': case 'Pour aller plus loin : écart entre deux dés': {
          const ec = /écart/i.test(q.title), v = o.nombres(s.split('**')[3] || s).pop(), ok = (i, j) => (ec ? Math.abs(i - j) === v : /supérieure/.test(s) ? i + j >= v : /inférieure/.test(s) ? i + j <= v : i + j === v);
          let c = 0, c2 = 0, e = 0; for (const i of suite(6)) for (const j of suite(6)) { if (ok(i, j)) { c++; if (i <= j) c2++; } if (!ec && i + j === v) e++; }
          const L = ec ? 6 : /égale à/.test(s) && !/ou égale/.test(s) ? 1 : /supérieure/.test(s) ? 13 - v : v - 1;
          return [
            { a: [x(c2, 36), x(c2, 21)], m: 'Attention à l\'ordre : $(1 ; 2)$ et $(2 ; 1)$ sont deux issues différentes, donc deux cases du tableau.' },
            ...(ec ? [] : [{ a: x(L, 11), m: 'Tu as compté les sommes de $2$ à $12$. Elles n\'ont pas la même chance : compte les $36$ cases du tableau.' }, { a: L > 1 && x(e, 36), m: `Tu n'as compté que la somme égale à $${v}$. Relis la question : d'autres sommes conviennent.` }, { a: x(c - e, 36), m: `La somme $${v}$ convient aussi : relis « ou égale ».` }].filter((z) => z.a)),
            { a: [String(c), x(c, 12)], m: 'Deux dés donnent $6 \\times 6$ issues : c\'est ce nombre qui va au dénominateur.' }
          ];
        }
        case 'Défi : nombre de réussites attendu sur une cible': {
          const n = N[N.length - 1], v = Number(q.answer);
          return [{ a: x(v, n), m: 'C\'est la probabilité d\'atteindre la zone. On demande un nombre de fléchettes.' }, { a: String(n - v), m: 'C\'est le nombre de fléchettes attendues en dehors de la zone.' }, { a: String(n), m: 'C\'est le nombre de fléchettes lancées. Toutes n\'atteindront pas la zone.' }];
        }
        case 'Défi : cible à trois zones': case 'Défi : une cible à trois zones': {
          const [a, b, c] = N, S = c * c, m = /anneau du milieu/.test(s.split('la probabilité')[1]) && !/ou l'anneau/.test(s), e = /l'anneau extérieur \?/.test(s);
          return [
            ...(m ? [{ a: x(b * b, S), m: 'Tu as compté aussi le disque central. L\'anneau du milieu commence après lui : soustrais.' }, { a: x(b - a, c), m: LONGUEURS }, { a: x((b - a) * (b - a), S), m: b === 2 * a ? 'L\'anneau du milieu n\'a pas la même aire que le disque central. Soustrais les aires des deux disques qui le bordent.' : 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }]
              : e ? [{ a: x(b * b, S), m: CONTRAIRE }, { a: x(c - b, c), m: LONGUEURS }, { a: x((c - b) * (c - b), S), m: 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }]
                : [{ a: x(b * b - a * a, S), m: 'Tu as compté seulement l\'anneau du milieu. Le disque central convient aussi.' }, { a: x(b, c), m: LONGUEURS }, { a: x(S - b * b, S), m: CONTRAIRE }, { a: x(a * a + b * b, S), m: 'Le disque de rayon moyen contient déjà le disque central : tu l\'as compté deux fois.' }]),
            ...(m && b === 2 * a ? [] : [{ a: x(a * a, S), m: 'C\'est la probabilité d\'atteindre le disque central seul.' }]), { a: '1/3', m: 'Il y a trois zones, mais elles n\'ont pas la même aire : compare les aires.' }
          ];
        }
        case 'Défi : roue à quatre secteurs inégaux': {
          const p = N[0], mot = { double: 2, triple: 3, quadruple: 4 }, [u, v] = [...s.matchAll(/le (double|triple|quadruple)/g)].map((m) => mot[m[1]] * p), J = 1 - p - u - v;
          return /pas obtenir rouge/.test(s) ? [{ a: dec(u), m: 'C\'est la probabilité d\'obtenir rouge. On demande celle de l\'événement contraire.' }, { a: dec(1 - p), m: 'C\'est la probabilité de ne pas obtenir bleu. Relis la couleur demandée.' }]
            : /rouge ou jaune/.test(s) ? [{ a: dec(J), m: 'C\'est la probabilité du jaune seul. Le rouge convient aussi.' }, { a: dec(u), m: 'C\'est la probabilité du rouge seul. Le jaune convient aussi.' }, { a: dec(p + v), m: CONTRAIRE }]
              : [{ a: dec(p + u + v), m: CONTRAIRE }, { a: dec(1 - u - v), m: 'Tu as oublié le bleu : les quatre couleurs ensemble doivent faire $1$.' }, { a: dec(1 - p), m: 'Il faut aussi retirer les probabilités du rouge et du vert, que tu peux calculer.' }];
        }
        case 'Pour aller plus loin : deux tirages sans remise': {
          const [r, b] = N, t = r + b, D = t * (t - 1), S = r * (r - 1) + b * (b - 1);
          return [{ a: x(r * r + b * b, t * t), m: 'Tu as fait comme si la première boule était remise. Ici, il reste une boule de moins au second tirage.' }, { a: x(D - S, D), m: 'C\'est la probabilité d\'obtenir deux couleurs différentes : l\'événement contraire.' }, { a: [x(r * (r - 1), D), x(b * (b - 1), D)], m: UN_CHEMIN }, { a: x(S, t * t), m: 'Au second tirage, il reste une boule de moins : le deuxième dénominateur change aussi.' }];
        }
        case 'Pour aller plus loin : produit pair avec deux dés': {
          const L = [...s.matchAll(/\$([\d ;]+)\$/g)].map((m) => m[1].split(';').map(Number)).filter((l) => l.length > 2), P = L.length === 2 ? L.map((l) => l.filter((v) => v % 2 === 0).length / l.length) : [0.5, 0.5], n = L.length === 2 ? 6 : N[0], m2 = L.length === 2 ? 6 : N[1], D = n * m2, a = Math.round(P[0] * n), b = Math.round(P[1] * m2);
          const impair = /produit soit impair/.test(s), I = (n - a) * (m2 - b);
          return [{ a: impair ? x(D - I, D) : x(I, D), m: !impair && a * b === I ? 'As-tu cherché quand les deux nombres sont pairs, ou quand le produit est impair ? Un seul nombre pair suffit pour que le produit soit pair.' : 'C\'est la probabilité que le produit soit de l\'autre sorte. Relis la question, puis pense à $1$.' }, ...(a * b === (impair ? D - I : I) ? [] : [{ a: x(a * b, D), m: 'C\'est la probabilité que les **deux** nombres soient pairs. Un seul nombre pair suffit pour que le produit soit pair.' }]), { a: x(a * m2 + b * n, D), m: 'As-tu additionné les probabilités d\'avoir un nombre pair avec chaque dé ? Le cas où les deux sont pairs est alors compté deux fois.' }, { a: '1/2', m: 'Pair et impair font deux cas, mais ils n\'ont pas la même chance. Dans quels cas un produit est-il impair ?' }];
        }
        case 'Pour aller plus loin : deux boules de couleurs distinctes avec remise': {
          const [a, b] = N, t = a + b;
          return [{ a: x(a * b, t * t), m: 'Un seul ordre est compté. « Blanche puis noire » et « noire puis blanche » sont deux chemins différents.' }, { a: x(a * a + b * b, t * t), m: 'C\'est la probabilité d\'obtenir deux boules de la même couleur : l\'événement contraire.' }, { a: x(2 * a * b, t * (t - 1)), m: 'La première boule est remise : au second tirage, il y a autant de boules qu\'au premier.' }, { a: '1', m: LONG_CHEMIN }];
        }
        case 'Pour aller plus loin : tirage successif avec remise': case 'Pour aller plus loin : tirage avec remise': {
          let [a, b] = N; if (/2 boules blanches/.test(s) && !/\$/.test(s)) [a, b] = [b, a]; const t = a + b;
          return [{ a: x(a, t), m: 'C\'est la probabilité pour un seul tirage. Il faut réussir deux fois de suite.' }, { a: x(2 * a, t), m: LONG_CHEMIN }, { a: x(a * (a - 1), t * (t - 1)), m: 'La première boule est remise : au second tirage, il y a autant de boules qu\'au premier.' }, { a: x(b * b, t * t), m: 'C\'est la probabilité d\'obtenir deux fois l\'autre couleur.' }];
        }
        default: return [];
      }
    },

    familles_4D2() {
      return {
        1: [
          () => { // reconnaître le contraire d'une phrase
            const [ctx, A, bon, faux] = pick(PHRASES)();
            return qcm({
              title: 'Dire l\'événement contraire en français', skill: 'Reconnaître l\'événement contraire',
              statement: `${ctx}\n\nQuel est l'événement contraire de « ${A} » ?`, bon: `«\u00a0${bon}\u00a0»`, faux: melange(faux.map(([t, m]) => [`«\u00a0${t}\u00a0»`, m])),
              hint1: 'Dans quels cas l\'événement ne se produit-il pas ? Pense à tous ces cas.', hint2: 'Essaie chaque phrase sur un résultat précis : une seule des deux phrases doit être vraie, jamais les deux, jamais aucune.',
              solution: `L'événement contraire se produit chaque fois que « ${A} » ne se produit pas.\n\nC'est « ${bon} » : quel que soit le résultat, une seule des deux phrases est vraie.`
            });
          },
          () => { // encadrement d'une probabilité par 0 et 1
            const d = rnd(4, 9), D = pick([10, 20, 50]), p = rnd(2, 9), OK = [[`$${nb(p / 100)}$`, 'Ce nombre est compris entre $0$ et $1$.'], [`$${frac(rnd(1, d - 1), d)}$`, 'Le numérateur est plus petit que le dénominateur : ce nombre est compris entre $0$ et $1$.'], [`$${pick([35, 65, 85, 95])}\\,\\%$`, 'Ce pourcentage est compris entre $0\\,\\%$ et $100\\,\\%$.'], ['$0$', 'C\'est la probabilité d\'un événement impossible.'], ['$1$', 'C\'est la probabilité d\'un événement certain.']];
            const NON = [[`$${nb(1 + rnd(1, 9) / 10)}$`, 'Ce nombre est plus grand que $1$.'], [`$-${nb(rnd(1, 9) / 10)}$`, 'Ce nombre est négatif.'], [`$${frac(D + rnd(1, 3), D)}$`, 'Le numérateur est plus grand que le dénominateur : ce nombre dépasse $1$.'], [`$${pick([105, 110, 120, 150])}\\,\\%$`, 'Ce pourcentage dépasse $100\\,\\%$ : le nombre est plus grand que $1$.']], k = rnd(2, 3);
            return multi({
              titre: 'Nombres qui peuvent être une probabilité', competence: 'Encadrer une probabilité par 0 et 1',
              sujet: 'Voici cinq nombres.', question: 'Quels nombres peuvent être la probabilité d\'un événement ?', propositions: melange([...tire(OK, k).map(([t, m]) => ({ t, v: true, p: m })), ...tire(NON, 5 - k).map(([t, m]) => ({ t, v: false, p: m }))]),
              indice: 'Entre quels nombres une probabilité est-elle toujours comprise ?', indice2: 'Place chaque nombre par rapport à $0$ et à $1$. Pour un pourcentage, $1$ correspond à $100\\,\\%$.'
            });
          },
          () => { // boules numérotées et coloriées
            const n = pick([10, 11, 12, 13, 14]), S = cherche(() => suite(n).map(() => pick(['B', 'O', 'V'])), (l) => ['B', 'O', 'V'].every((c) => { const w = l.filter((x) => x === c).length; return w > 1 && 3 * w !== 2 * n && [2, 3, 4].every((d) => d * w !== n); })), c = pick(['B', 'O', 'V']), k = rnd(3, n - 3);
            const [t, f, dit, m] = cherche(() => pick([
              [`que la boule soit ${TEINTE[c][0]}`, (x) => x === c, `Les boules ${TEINTE[c][0]}${c === 'O' ? '' : 's'}`, 1], [`que la boule ne soit pas ${TEINTE[c][0]}`, (x) => x !== c, 'Les boules des deux autres couleurs', 1],
              [`que la boule soit ${TEINTE[c][0]} et porte un nombre pair`, (x, i) => x === c && i % 2 === 0, 'Ces boules', 0], [`que la boule porte un nombre plus grand que $${k}$`, (x, i) => i > k, 'Ces boules', 0]
            ]), ([, g]) => { const w = S.filter((x, i) => g(x, i + 1)).length; return w > 1 && 2 * w !== n && 3 * w !== n && 3 * w !== 2 * n && 4 * w !== n && 4 * w !== 3 * n && (w + 1) * (n - w) !== w * n; }), L = suite(n).filter((i) => f(S[i - 1], i)), w = L.length;
            return exo({
              title: 'Boules numérotées : lire et compter', skill: 'Calculer une probabilité en comptant des issues',
              statement: `Un sac contient ces $${n}$ boules (B : bleue, O : orange, V : verte). On en tire une au hasard.${boules(S)}Quelle est la probabilité ${t} ?${IRR}`, answer: rep(w, n),
              hint1: 'Combien de boules peut-on tirer en tout ? Combien conviennent ?', hint2: 'Pointe une à une les boules qui conviennent, puis divise par le nombre total de boules.',
              solution: `${dit} portent les numéros ${G.atelier.liste(L.map((i) => `$${i}$`))} : il y en a $${w}$ sur $${n}$.\n\nToutes les boules ont la même chance d'être tirées. La probabilité est $${quo(w, n)}$.`,
              fautes: [{ a: rep(n - w, n), m: CONTRAIRE }, { a: String(w), m: NOMBRE }, { a: rep(w, n - w), m: 'Tu as divisé par le nombre de boules qui ne conviennent pas. Au dénominateur, il faut toutes les boules.' }].concat(m ? [{ a: ['1/3', '2/3'], m: 'Il y a trois couleurs, mais pas le même nombre de boules de chaque couleur. Compte les boules.' }] : [{ a: [rep(w + 1, n), rep(w - 1, n)], m: 'Recompte les boules en les pointant une à une. « Plus grand que » ne contient pas le nombre cité, et une boule doit remplir toutes les conditions.' }])
            });
          }
        ],
        2: [
          () => { // de la probabilité à l'angle
            const k = rnd(1, 14, [10]), p = k / 20, A = 18 * k, sens = rnd(0, 1), v = sens ? 360 - A : A, ecr = pick([`$${nb(p)}$`, `$${5 * k}\\,\\%$`]), pr = prenom();
            return exo({
              title: 'Fabriquer une roue : retrouver un angle', skill: 'Relier une probabilité et l\'angle d\'un secteur',
              statement: `Pour une fête, ${pr.nom} fabrique une roue à deux secteurs, « gagné » et « perdu ». La probabilité de gagner doit être égale à ${ecr}. Quel angle, en degrés, faut-il donner au secteur « ${sens ? 'perdu' : 'gagné'} » ?`, answer: String(v),
              hint1: `Quelle est la probabilité que la roue s'arrête sur « ${sens ? 'perdu' : 'gagné'} » ? Et combien mesure un tour complet ?`, hint2: `L'angle cherché est la partie du tour qui correspond à la probabilité $${nb(sens ? r2(1 - p) : p)}$.`,
              solution: `${sens ? `Perdre est l'événement contraire de gagner : sa probabilité est $1 - ${nb(p)} = ${nb(r2(1 - p))}$.\n\n` : ''}Un tour complet mesure $360^\\circ$ : $360 \\times ${nb(sens ? r2(1 - p) : p)} = ${v}$.\n\nLe secteur « ${sens ? 'perdu' : 'gagné'} » mesure $${v}^\\circ$.`,
              fautes: [{ a: String(360 - v), m: 'C\'est l\'angle de l\'autre secteur. Relis le nom du secteur demandé.' }, { a: [rep(5 * k), rep(100 - 5 * k)], m: 'C\'est un pourcentage. Un tour complet ne mesure pas $100^\\circ$ : combien mesure-t-il ?' }, { a: [rep(9 * k), rep(180 - 9 * k)], m: 'Tu as pris $180^\\circ$ pour un tour complet : c\'est seulement un demi-tour.' }]
            });
          },
          () => { // diagramme en barres et « au moins »
            const [V, n, k, t, f, e, L, w] = cherche(() => { const l = [rnd(2, 6), rnd(6, 12), rnd(4, 9), rnd(1, 5), rnd(1, 3)]; const k = rnd(1, 3), [t, f, e] = pick([[`au moins $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i >= k, `$${k}$ ou plus`], [`au plus $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i <= k, `$${k}$ ou moins`], [`plus de $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i > k, k === 3 ? '$4$' : `$${k + 1}$ ou plus`]]), L = [0, 1, 2, 3, 4].filter(f);
              return [l, l.reduce((a, b) => a + b, 0), k, t, f, e, L, L.reduce((s, i) => s + l[i], 0)];
            }, ([v, n, k, , f, , L, w]) => [20, 24, 25, 28, 30].includes(n) && L.length > 1 && new Set([w, n - w, f(k) ? w - v[k] : w + v[k], v[k], L.length * n / 5]).size === 5);
            const sans = L.filter((i) => i !== k).reduce((s, i) => s + V[i], 0), avec = f(k) ? sans : w + V[k];
            return exo({
              title: 'Tirer au sort un élève dans un diagramme', skill: 'Lire un diagramme pour calculer une probabilité',
              statement: `Le diagramme donne le nombre d'animaux de compagnie des élèves d'une classe.${barres({ noms: ['0', '1', '2', '3', '4'], valeurs: V, pas: 2, axe: 'Nombre d\'élèves', dit: `Diagramme en barres. Nombre d'animaux, puis nombre d'élèves : ${V.map((v, i) => `${i} : ${v}`).join(' ; ')}.` })}On tire au sort un élève. Quelle est la probabilité qu'il ait ${t} ?${IRR}`, answer: rep(w, n),
              hint1: 'Combien y a-t-il d\'élèves dans la classe ? Quelles barres conviennent ?', hint2: `« ${t[0].toUpperCase()}${t.slice(1)} » veut dire ${e}. Additionne les hauteurs de ces barres.`,
              solution: `La classe compte $${V.join(' + ')} = ${n}$ élèves.\n\n« ${t[0].toUpperCase()}${t.slice(1)} », c'est ${e} : $${L.length > 1 ? `${L.map((i) => V[i]).join(' + ')} = ` : ''}${w}$ ${pl(w, 'élève', 'élèves')}.\n\nLa probabilité est $${quo(w, n)}$.`,
              fautes: [{ a: rep(n - w, n), m: CONTRAIRE }, { a: rep(f(k) ? sans : avec, n), m: f(k) ? `Un élève qui a $${k}$ ${pl(k, 'animal', 'animaux')} convient aussi : « au moins » et « au plus » contiennent le nombre cité.` : `« Plus de $${k}$ » ne contient pas $${k}$ : une barre est comptée en trop.` }, { a: rep(w), m: 'C\'est un nombre d\'élèves. Pour une probabilité, divise-le par le nombre total d\'élèves.' }, { a: rep(L.length, 5), m: 'Tu as compté les barres. Ce sont les élèves qui ont la même chance d\'être tirés : lis leurs hauteurs.' }, { a: rep(V[k], n), m: `C'est la probabilité d'avoir exactement $${k}$ ${pl(k, 'animal', 'animaux')}. D'autres barres conviennent.` }]
            });
          },
          () => { // comparer des chances, pas des nombres de gagnants
            const noms = ['bleu', 'rouge', 'vert'], pareil = rnd(1, 5) === 1, piege = rnd(0, 4), [L, m] = cherche(() => {
              const l = pareil ? (() => { const a = rnd(1, 4), b = rnd(2, 7), K = tire([1, 2, 3, 4], 3); return K.map((k) => [a * k, b * k]); })() : suite(3).map(() => { const n = pick([5, 10, 20, 25]), g = rnd(1, n - 1); return [g, n - g]; });
              return [l, l.map(([g, p]) => g / (g + p))];
            }, ([l, p]) => new Set(l.map((x) => x[0])).size === 3 && new Set(l.map((x) => x[1])).size === 3 && (pareil ? l[0][0] < l[0][1] : (([a, b, c]) => a - b > 0.05 && b - c > 0.03 && a < 0.8)([...p].sort((a, b) => b - a)) && (piege > 1 || p.indexOf(Math.max(...p)) !== l.map((x) => x[0]).indexOf(Math.max(...l.map((x) => x[0])))) && (piege < 2 || p.indexOf(Math.max(...p)) !== l.map((x) => x[1]).indexOf(Math.min(...l.map((x) => x[1]))))));
            const best = m.indexOf(Math.max(...m)), G1 = L.map((x) => x[0]), P1 = L.map((x) => x[1]), plus = G1.indexOf(Math.max(...G1)), moins = P1.indexOf(Math.min(...P1)), nom = (i) => `Le sac ${noms[i]}`, EGAL = 'Les trois sacs donnent la même chance';
            const dit = (i) => (i === plus ? 'Ce sac a le plus de jetons gagnants, mais combien a-t-il de jetons en tout ? Compare les probabilités.' : i === moins ? 'Ce sac a le moins de jetons perdants, mais il a aussi peu de jetons gagnants. Compare les probabilités.' : 'Calcule la probabilité de gagner avec chaque sac : nombre de gagnants divisé par le total du sac.');
            return qcm({
              title: 'Quel sac choisir pour gagner ?', skill: 'Comparer des probabilités',
              statement: `On choisit un sac, puis on y tire un jeton au hasard.${tableau([['Sac', ...noms], ['jetons gagnants', ...G1.map((x) => `$${x}$`)], ['jetons perdants', ...P1.map((x) => `$${x}$`)]])}Quel sac donne le plus de chances de gagner ?`,
              bon: pareil ? EGAL : nom(best), faux: pareil ? [0, 1, 2].map((i) => [nom(i), dit(i)]) : [...[0, 1, 2].filter((i) => i !== best).map((i) => [nom(i), dit(i)]), [EGAL, 'Écris la probabilité de gagner avec chaque sac, sous forme de nombre décimal ou de pourcentage : les trois nombres sont-ils égaux ?']],
              hint1: 'Le nombre de jetons gagnants ne suffit pas. Que faut-il encore regarder ?', hint2: `Commence par le nombre total de jetons de chaque sac. Pour le sac bleu : $${G1[0]} + ${P1[0]} = ${G1[0] + P1[0]}$.`,
              solution: `On calcule la probabilité de gagner avec chaque sac.\n\n${L.map(([g, p], i) => `• Sac ${noms[i]} : $${quo(g, g + p)}${pareil || g + p === 1 ? '' : ` = ${nb(r2(g / (g + p)))}`}$`).join('\n')}\n\n${pareil ? 'Les trois probabilités sont égales : les trois sacs donnent la même chance.' : `La plus grande est celle du sac ${noms[best]}.`}`
            });
          }
        ],
        3: [
          () => { // première ligne fausse d'un raisonnement
            const k = rnd(1, 3), [sujet, L, juste, pourquoi, val] = pick(TRAVAUX[k])();
            return exo({
              title: 'Pour aller plus loin : la première ligne fausse', skill: 'Juger un raisonnement sur deux épreuves',
              statement: `${PLUS}${sujet}\n\nVoici le travail d'un élève.\n\n${L.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nQuelle est la première ligne fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
              hint1: 'Pour chaque ligne, demande-toi : quelle règle utilise-t-elle ? Quelles sont les issues ?', hint2: 'Vérifie trois points : les issues ont-elles la même chance ? A-t-on oublié un ordre ? Fallait-il multiplier, additionner ou soustraire de $1$ ?',
              solution: `La première ligne fausse est la ligne $${k}$. ${pourquoi}\n\nLa probabilité juste est ${val}.`,
              fautes: [1, 2, 3].filter((i) => i !== k).map((i) => ({ a: String(i), m: i < k ? juste[i - 1] : 'Avant de juger cette ligne, reprends depuis la ligne $1$ : la règle utilisée est-elle la bonne à chaque fois ?' }))
            });
          },
          () => { // composition d'un sac à partir de deux probabilités
            const n = pick([20, 24, 30, 36, 40]), [r, v] = cherche(() => [rnd(3, n / 2), rnd(3, n / 2)], ([a, b]) => { const c = n - a - b; return c > 2 && new Set([a, b, c, a + b, b + c, Math.max(-1, c - a)]).size === 6 && [[a, n], [a + b, n]].every(([x, y]) => y / pgcd(x, y) <= 12); }), b = n - r - v;
            return exo({
              title: 'Retrouver les boules d\'une couleur', skill: 'Utiliser une probabilité pour retrouver un nombre',
              statement: `Un sac contient $${n}$ boules : des rouges, des bleues et des vertes. On en tire une au hasard.\n\n• La probabilité de tirer une rouge est $${fr(r, n)}$.\n• La probabilité de **ne pas** tirer une bleue est $${fr(r + v, n)}$.\n\nCombien y a-t-il de boules **vertes** ?`, answer: String(v),
              hint1: 'Calcule d\'abord le nombre de boules rouges.', hint2: `Il y a $${r}$ boules rouges. Quelles couleurs contient « ne pas tirer une bleue » ?`,
              solution: `Boules rouges : $${n} \\times ${fr(r, n)} = ${r}$.\n\nBoules qui ne sont pas bleues : $${n} \\times ${fr(r + v, n)} = ${r + v}$. Ce sont les rouges et les vertes.\n\nIl y a donc $${r + v} - ${r} = ${v}$ boules vertes.`,
              fautes: [{ a: String(r + v), m: 'C\'est le nombre de boules qui ne sont pas bleues : il contient aussi les rouges.' }, { a: String(b), m: 'C\'est le nombre de boules bleues. Relis la couleur demandée.' }, { a: String(r), m: 'C\'est le nombre de boules rouges. Relis la couleur demandée.' }, { a: String(n - r), m: 'Tu as retiré seulement les rouges. Il reste les vertes, mais aussi les bleues.' }, ...(n - 2 * r - v > 0 ? [{ a: String(n - 2 * r - v), m: 'La seconde probabilité est celle de **ne pas** tirer une bleue. Tu l\'as prise pour celle des bleues.' }] : []), { a: rep(v, n), m: 'C\'est la probabilité de tirer une verte. On demande un nombre de boules.' }]
            });
          },
          () => { // arbre avec une branche à compléter
            const [a, b] = cherche(() => [rnd(2, 8), rnd(2, 8)], ([x, y]) => x !== y && x + y !== 10 && x !== 5 && y !== 5), c = [a, 10 - a], d = [b, 10 - b], D = (x) => txt(x / 10), cas = pick(['GP', 'PG', 'PP', '='])
            const P = { GP: a * d[1], PG: c[1] * b, PP: c[1] * d[1], '=': a * b + c[1] * d[1] }, v = P[cas] / 100, pr = prenom();
            const cache = cas === 'PG' ? 1 : 2, br = [{ nom: 'G', p: D(b) }, { nom: 'P', p: cache === 2 ? '?' : D(d[1]) }];
            const dessin = (p1, p2) => G.atelierTableaux.arbre([{ nom: 'G', p: D(a), suites: [{ nom: 'G', p: D(b) }, { nom: 'P', p: p2 }] }, { nom: 'P', p: p1, suites: [{ nom: 'G', p: D(b) }, { nom: 'P', p: p2 }] }], { dit: `Arbre pondéré. Première roue : G, ${D(a)} ; P, ${p1}. Seconde roue, après G comme après P : G, ${D(b)} ; P, ${p2}.` });
            const t = { GP: 'de gagner à la première roue, puis de perdre à la seconde', PG: 'de perdre à la première roue, puis de gagner à la seconde', PP: 'de perdre deux fois', '=': 'd\'obtenir deux fois le même résultat' }[cas], x = cas[0] === 'G' ? a : c[1], y = cas[1] === 'G' ? b : d[1], m = (u, w) => `$${nb(u / 10)} \\times ${nb(w / 10)} = ${nb(u * w / 100)}$`;
            const fautes = cas === '=' ? [{ a: [rep(a * b / 100), rep(c[1] * d[1] / 100)], m: UN_CHEMIN }, { a: rep(r2(1 - v)), m: CONTRAIRE }, { a: rep(r2(a * b * c[1] * d[1] / 10000)), m: 'Le long d\'un chemin, on multiplie. Mais pour réunir deux chemins différents, on additionne.' }]
              : [{ a: rep((x + y) / 10), m: LONG_CHEMIN }, { a: [rep(x / 10), rep(y / 10)], m: 'C\'est la probabilité d\'une seule branche. Suis le chemin jusqu\'au bout.' }, { a: Object.keys(P).filter((z) => z !== cas && z !== '=' && P[z] !== P[cas]).map((z) => rep(P[z] / 100)).concat(rep(a * b / 100)), m: 'C\'est la probabilité d\'un autre chemin de l\'arbre. Suis du doigt les branches demandées, dans l\'ordre.' }];
            return exo({
              title: 'Pour aller plus loin : compléter et lire un arbre', skill: 'Utiliser un arbre pondéré',
              statement: `${PLUS}${pr.nom} fait tourner une roue, puis une autre. L'arbre donne la probabilité de gagner (G) ou de perdre (P) à chacune.${dessin(cache === 1 ? '?' : D(c[1]), br[1].p)}Quelle est la probabilité ${t} ?\n\n*Donner un nombre décimal.*`, answer: rep(v),
              hint1: 'Quelle probabilité manque sur l\'arbre ? Les branches qui partent d\'un même point ont pour somme $1$.', hint2: `La probabilité cachée est $${nb((cache === 1 ? c : d)[1] / 10)}$. ${cas === '=' ? 'Deux chemins conviennent : lesquels ?' : 'Suis ensuite le chemin demandé, branche par branche.'}`,
              solution: `La probabilité cachée est $1 - ${nb((cache === 1 ? a : b) / 10)} = ${nb((cache === 1 ? c : d)[1] / 10)}$.\n\n` + (cas === '=' ? `Deux chemins conviennent.\n\n• Gagner deux fois : ${m(a, b)}.\n• Perdre deux fois : ${m(c[1], d[1])}.\n\nOn additionne : $${nb(a * b / 100)} + ${nb(c[1] * d[1] / 100)} = ${nb(v)}$.` : `Un seul chemin convient. Le long de ce chemin, on multiplie : ${m(x, y)}.`),
              fautes
            });
          }
        ],
        4: [
          () => { // ajouter des boules pour atteindre une probabilité
            const [u, w, k, r] = cherche(() => { const d = rnd(3, 6), n = rnd(1, d - 1), m = rnd(2, 6); return [n, d, m, rnd(1, n * m - 1)]; }, ([n, d, m, a]) => pgcd(n, d) === 1 && a > 1 && n * m - a > 1 && (d - n) * m > 1), b = (w - u) * k, tot = w * k, add = tot - r - b, [A, B, X, Y] = pick([['rouges', 'noires', 'rouge', 'boules'], ['jaunes', 'vertes', 'jaune', 'billes']]);
            return exo({
              title: 'Combien de boules faut-il ajouter ?', skill: 'Raisonner sur une probabilité à atteindre',
              statement: `Un sac contient $${r}$ ${Y} ${A} et $${b}$ ${Y} ${B}. Combien de ${Y} **${A}** faut-il ajouter pour que la probabilité de tirer une ${X} soit égale à $${frac(u, w)}$ ?`, answer: String(add),
              hint1: `Le nombre de ${Y} ${B} ne change pas. Quelle sera la probabilité de tirer une ${B.slice(0, -1)} à la fin ?`, hint2: `À la fin, les $${b}$ ${Y} ${B} représentent $${frac(w - u, w)}$ du sac.`,
              solution: `À la fin, la probabilité de tirer une ${B.slice(0, -1)} est $1 - ${frac(u, w)} = ${frac(w - u, w)}$.\n\nLes $${b}$ ${Y} ${B} représentent donc $${frac(w - u, w)}$ du sac${w - u > 1 ? ` : $${frac(1, w)}$ du sac, c'est $${b} \\div ${w - u} = ${k}$ ${Y}` : ''}. Le sac contient alors $${w} \\times ${k} = ${tot}$ ${Y}.\n\nIl y en avait $${r} + ${b} = ${r + b}$ : il faut en ajouter $${tot} - ${r + b} = ${add}$.\n\nOn vérifie : $${quo(r + add, tot)}$.`,
              fautes: [{ a: String(tot), m: `C'est le nombre total de ${Y} à la fin. On demande combien on en ajoute.` }, { a: String(r + add), m: `C'est le nombre de ${Y} ${A} à la fin. Il y en avait déjà dans le sac.` }, ...((r + b) * u % w === 0 && (r + b) * u / w > r ? [{ a: String((r + b) * u / w - r), m: `Quand on ajoute des ${Y}, le nombre total augmente aussi. Pars plutôt des ${Y} ${B}, dont le nombre ne change pas.` }] : [])]
            });
          },
          () => { // dimension d'une zone à partir d'une probabilité
            const c = pick([10, 20, 30, 40, 50, 60]), m = rnd(2, 8, [5]), l = c * m / 10, p = m * m / 100, rond = rnd(0, 1), non = rnd(0, 2) === 0, q = r2(1 - p), quoi = rond ? 'rayon' : 'côté';
            return exo({
              title: 'Régler une cible pour une probabilité donnée', skill: 'Passer d\'une probabilité à une longueur',
              statement: `Une cible ${rond ? 'ronde a un rayon' : 'carrée a un côté'} de $${c}$ cm. On veut dessiner au centre ${rond ? 'un disque bleu' : 'un carré bleu'}. Une fléchette atteint la cible en un point pris au hasard. La probabilité ${non ? '**de ne pas atteindre**' : 'd\'atteindre'} ${rond ? 'le disque bleu' : 'le carré bleu'} doit être égale à $${nb(non ? q : p)}$. Quel doit être ${rond ? 'le rayon du disque' : 'le côté du carré'}, en cm ?`, answer: rep(l),
              hint1: `La probabilité compare des aires. Quelle partie de l'aire de la cible la zone bleue occupe-t-elle ?`, hint2: rond ? `Si $r$ est le rayon cherché, alors $r^2 = ${c}^2 \\times ${nb(p)}$, car $\\pi$ se simplifie.` : `L'aire du carré bleu est $${c}^2 \\times ${nb(p)}$ cm².`,
              solution: `${non ? `La probabilité d'atteindre la zone bleue est $1 - ${nb(q)} = ${nb(p)}$.\n\n` : ''}${rond ? `Pour un disque de rayon $r$, la probabilité est $\\dfrac{\\pi \\times r^2}{\\pi \\times ${c}^2}$, et $\\pi$ se simplifie. Donc :\n\n$r^2 = ${nb(c * c)} \\times ${nb(p)} = ${nb(l * l)}$.` : `Aire de la cible : $${c} \\times ${c} = ${nb(c * c)}$ cm². Aire du carré bleu : $${nb(c * c)} \\times ${nb(p)} = ${nb(l * l)}$ cm².`}\n\nOr $${l} \\times ${l} = ${nb(l * l)}$ : ${rond ? 'le rayon' : 'le côté'} doit mesurer $${l}$ cm.`,
              fautes: [{ a: [rep(r2(c * p)), rep(r2(c * q))], m: `Tu as multiplié le ${quoi} par une probabilité. La probabilité compare des **aires** : multiplie l'aire, puis reviens à la longueur.` }, { a: rep(l * l), m: rond ? 'C\'est le carré du rayon cherché. Quel nombre positif faut-il multiplier par lui-même pour l\'obtenir ?' : 'C\'est l\'aire du carré bleu, en cm². On demande la longueur de son côté.' }, { a: rep(c - l), m: `C'est la différence des deux longueurs. On demande le ${quoi} de la zone bleue.` }, { a: rep(l * l / 2), m: `Trouver le nombre dont le carré est connu, ce n'est pas diviser. Vérifie ta réponse en la multipliant par elle-même.` }]
            });
          },
          () => { // au moins une fois, une seule fois : deux probabilités différentes
            const [a, b] = cherche(() => [rnd(1, 7, [5]), rnd(1, 7, [5])], ([x, y]) => x !== y && x + y < 10), pr = prenom(), [ctx, au] = pick([
              [`À vélo, ${pr.nom} passe devant deux feux, réglés sans lien entre eux. ${pr.il === 'il' ? 'Il' : 'Elle'} doit s'arrêter au premier avec la probabilité $${nb(a / 10)}$, et au second avec la probabilité $${nb(b / 10)}$.`, 'A'],
              [`${pr.nom} plante deux graines de fleurs différentes, qui poussent sans lien entre elles. La première germe avec la probabilité $${nb(a / 10)}$, la seconde avec la probabilité $${nb(b / 10)}$.`, 'G'],
              [`${pr.nom} prend deux bus, l'un après l'autre. Le premier est en retard avec la probabilité $${nb(a / 10)}$. Le second l'est avec la probabilité $${nb(b / 10)}$, quoi qu'il arrive au premier.`, 'R']]);
            const mode = pick(['moins', 'moins', 'une']), dit = au === 'G' ? { moins: 'qu\'au moins une graine germe', une: 'qu\'une seule des deux graines germe', non: 'aucune graine ne germe' } : au === 'R' ? { moins: 'qu\'au moins un bus soit en retard', une: 'qu\'un seul des deux bus soit en retard', non: 'aucun bus n\'est en retard' } : { moins: `${pr.que} s'arrête au moins une fois`, une: `${pr.que} s'arrête une seule fois`, non: `${pr.nom} ne s'arrête jamais` };
            const x = a / 10, y = b / 10, X = 1 - x, Y = 1 - y, n = (v) => nb(r2(v)), V = r2(mode === 'moins' ? 1 - X * Y : x * Y + X * y);
            return exo({
              title: 'Pour aller plus loin : deux chances différentes', skill: 'Traiter « au moins un » et « un seul »',
              statement: `${PLUS}${ctx}\n\nQuelle est la probabilité ${dit[mode]} ?\n\n*Donner un nombre décimal.*`, answer: rep(V),
              hint1: mode === 'moins' ? 'Quel est le contraire de « au moins un » ? Il est plus simple à calculer.' : 'Dessine l\'arbre. Quels chemins contiennent une seule fois l\'événement ?', hint2: mode === 'moins' ? `Le contraire est « ${dit.non} » : un seul chemin de l'arbre, avec les probabilités $${n(X)}$ et $${n(Y)}$.` : 'Deux chemins conviennent : la première fois seulement, ou la seconde fois seulement.',
              solution: mode === 'moins' ? `Le contraire est « ${dit.non} ». C'est un seul chemin de l'arbre :\n$$(1 - ${n(x)}) \\times (1 - ${n(y)}) = ${n(X)} \\times ${n(Y)} = ${n(X * Y)}$$\nLa probabilité cherchée est donc $1 - ${n(X * Y)} = ${n(V)}$.` : `Deux chemins de l'arbre conviennent.\n\n• La première fois seulement : $${n(x)} \\times ${n(Y)} = ${n(x * Y)}$.\n• La seconde fois seulement : $${n(X)} \\times ${n(y)} = ${n(X * y)}$.\n\nOn additionne : $${n(x * Y)} + ${n(X * y)} = ${n(V)}$.`,
              fautes: [{ a: rep(r2(x + y)), m: 'Tu as additionné les deux probabilités : le cas où les deux arrivent est alors compté deux fois. Dessine l\'arbre.' }, { a: rep(r2(x * y)), m: 'C\'est la probabilité que les **deux** se produisent. Relis la question.' }, { a: rep(r2(X * Y)), m: 'C\'est la probabilité que rien de cela ne se produise, ni la première fois, ni la seconde.' }, { a: mode === 'moins' ? rep(r2(x * Y + X * y)) : rep(r2(1 - X * Y)), m: mode === 'moins' ? 'C\'est la probabilité que cela arrive exactement une fois. « Au moins un » contient aussi le cas où les deux arrivent.' : 'C\'est la probabilité que cela arrive au moins une fois : une fois, ou les deux. On demande une seule fois.' }, ...(mode === 'une' ? [{ a: [rep(r2(x * Y)), rep(r2(X * y))], m: UN_CHEMIN }] : [])]
            });
          },
          () => { // stratégie : comparer quatre paris sur deux dés
            const L = cherche(() => tire(PARIS, 4), (l) => { const c = l.map((x) => x[1]).sort((a, b) => b - a); return c[0] > c[1] && new Set(c).size > 2; }), best = [...L].sort((a, b) => b[1] - a[1])[0], qui = new Map(G.atelier.prenoms(4).map((p, i) => [L[i], p.nom]));
            return qcm({
              title: 'Pour aller plus loin : choisir le meilleur pari', skill: 'Comparer des événements avec un tableau à double entrée',
              statement: `${PLUS}On va lancer deux dés équilibrés à six faces. Avant, chacun parie sur ce qui va se produire.\n\n${L.map((x) => `• ${qui.get(x)} : « ${x[0]} ».`).join('\n')}\n\nQui a le plus de chances de gagner ?`, bon: qui.get(best),
              faux: melange(L.filter((x) => x !== best).map((x) => [x, x[1]]).map(([t, c]) => [qui.get(t), `Dans le tableau des $36$ issues, ce pari a $${c}$ ${pl(c, 'case favorable', 'cases favorables')}. Un autre pari en a davantage : compte-les.`])),
              hint1: 'Dessine un tableau de six lignes et six colonnes : une case par issue. Combien de cases chaque pari a-t-il ?', hint2: 'Ne compte pas $(1 ; 2)$ et $(2 ; 1)$ pour une seule issue : ce sont deux cases différentes.',
              solution: `Il y a $6 \\times 6 = 36$ issues équiprobables. On compte les cases favorables de chaque pari.\n\n${[...L].sort((a, b) => b[1] - a[1]).map(([t, c]) => `• « ${t} » : $${c}$ ${pl(c, 'case')} sur $36$.`).join('\n')}\n\nLe meilleur pari est celui de ${qui.get(best)}, avec la probabilité $${quo(best[1], 36)}$.`
            });
          }
        ]
      };
    }
  });
})();

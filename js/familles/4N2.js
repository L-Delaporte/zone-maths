/**
 * 4N2 (4e, Fractions et nombres rationnels) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4N2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, fr, frac, pl, rep, IRR, exo, qcm, multi } = G.atelier;
  const { C, droite, bande, fig, rect, T } = G.atelierFigures;
  const SIMPLE = 'Calculer et simplifier si possible';
  const pgcd = (a, b) => G.gcd(a, b);
  const irr = (n, d) => pgcd(n, d) === 1;
  const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  /** Décomposition écrite : [[2, 3], [5, 1]] donne 2^3 \times 5 */
  const dec = (f) => f.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(' \\times ');
  const val = (f) => f.reduce((s, [p, k]) => s * Math.pow(p, k), 1);

  Object.assign(G, {
    fautes_4N2(q, o) {
      if (q.fautes && /division puis addition/.test(q.title)) return []; // messages écrits par le générateur
      const F = o.fractions(q.statement), [a, b] = F[0] || [], [c, d] = F[1] || [], x = (n, m) => o.fraction(n, m);
      switch (q.title) {
        case 'Produit de deux fractions': case 'Multiplication de fractions avec simplification croisée': case 'Produit de fractions de signes quelconques':
          return [
            { a: x(a * d, b * c), m: 'Tu as multiplié « en croix » : c\'est la règle de la division. Dans un produit, on multiplie les numérateurs entre eux et les dénominateurs entre eux.' },
            { a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. Ici, le signe est $\\times$ : pas besoin de dénominateur commun.' },
            { a: [x(a + c, b + d), x(a * c, b + d), x(a + c, b * d)], m: 'Tu as additionné au lieu de multiplier, en haut ou en bas. Dans un produit, tout se multiplie.' }
          ];
        case 'Produit de trois fractions en cascade':
          return [{ a: x(F.reduce((s, f) => s + f[0], 0), F.reduce((s, f) => s + f[1], 0)), m: 'Tu as additionné les numérateurs et les dénominateurs. Dans un produit, tout se multiplie.' }];
        case 'Produit d\'un entier et d\'une fraction': {
          const [k] = o.nombres(q.statement);
          return [
            { a: x(a, b * k), m: `Tu as multiplié le dénominateur par $${k}$. L'entier $${k}$ s'écrit $\\frac{${k}}{1}$ : il multiplie le numérateur.` },
            { a: `${k * a}/${k * b}`, m: `Tu as multiplié en haut et en bas par $${k}$ : la fraction n'a pas changé de valeur. Seul le numérateur est multiplié.` },
            { a: x(k * b + a, b), m: `Tu as additionné $${k}$ et la fraction. Ici, le signe est $\\times$.` }
          ];
        }
        case 'Fraction d\'une quantité': {
          const [, , n] = o.nombres(q.statement);
          return [
            ...(a === 1 ? [] : [{ a: o.decimal(n / b), m: `C'est la valeur d'une seule part, $\\frac{1}{${b}}$ de $${n}$. Il faut en prendre $${a}$.` }]),
            ...(b === 2 * a || b === a + 1 ? [] : [{ a: o.decimal(n - n * a / b), m: 'C\'est ce qui reste. Relis la question : que demande-t-on exactement ?' }]),
            { a: [o.decimal(n * a), o.decimal(n * b / a, 2)], m: `Partage d'abord en $${b}$ parts égales, puis prends-en $${a}$.` }
          ];
        }
        case 'Inverse d\'une fraction': case 'Inverse d\'un nombre relatif': {
          const n = F.length ? [a, b] : [o.nombres(q.statement)[0], 1];
          return [
            { a: [x(-n[0], n[1]), `-${n[0]}/${n[1]}`], m: 'C\'est l\'opposé : opposé et nombre ont pour somme $0$. Pour l\'inverse, c\'est le produit qui vaut $1$.' },
            { a: x(-n[1], n[0]), m: 'Tu as bien échangé le numérateur et le dénominateur, mais un nombre et son inverse ont le même signe.' }
          ];
        }
        case 'Quotient de fractions relatives': case 'Division de fractions (Multiplier par l\'inverse)':
          return [
            { a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions sans inverser la deuxième. Diviser par une fraction, c\'est multiplier par son inverse.' },
            { a: x(b * c, a * d), m: 'Tu as inversé la première fraction. C\'est la deuxième, celle par laquelle on divise, que l\'on inverse.' },
            { a: x(b * d, a * c), m: 'Tu as inversé les deux fractions. On garde la première et on inverse seulement la deuxième.' }
          ];
        case 'Division d\'une fraction par un entier': {
          const k = o.nombres(q.statement).pop();
          return [
            { a: x(a * k, b), m: `Tu as multiplié par $${k}$. Diviser par $${k}$, c'est multiplier par $\\frac{1}{${k}}$ : le résultat doit être plus petit.` },
            { a: x(b * k, a), m: 'Tu as inversé la fraction au lieu de l\'entier. On garde le premier nombre et on inverse le deuxième.' }
          ];
        }
        case 'Division d\'un entier par une fraction': {
          const [k] = o.nombres(q.statement);
          return [
            { a: x(k * a, b), m: 'Tu as multiplié par la fraction sans l\'inverser. Diviser par une fraction, c\'est multiplier par son inverse.' },
            { a: x(a, b * k), m: 'Tu as inversé l\'entier au lieu de la fraction. On garde le premier nombre et on inverse le deuxième.' }
          ];
        }
        case 'Plus petit facteur premier': {
          const [n] = o.nombres(q.statement).slice(-1), p = Number(q.answer);
          return [
            { a: String(n / p), m: 'Ce nombre divise bien le nombre donné, mais il existe un diviseur premier plus petit.' },
            { a: ['1', '0'], m: 'Un nombre premier a exactement deux diviseurs : $1$ n\'en a qu\'un, il n\'est donc pas premier.' },
            { a: String(n), m: 'Ce nombre a d\'autres diviseurs que $1$ et lui-même : il n\'est pas premier.' }
          ];
        }
        case 'Partage en lots identiques': {
          const [n, m] = o.nombres(q.statement), g = Number(q.answer);
          return [
            { a: String((n + m) / g), m: 'C\'est le nombre d\'objets dans chaque lot. La question porte sur le nombre de lots.' },
            { a: [2, 3, 5, 7].filter((k) => k < g && g % k === 0).map(String), m: 'Avec ce nombre de lots, il ne reste rien : c\'est un partage possible, mais on peut en préparer davantage.' },
            { a: String(n * m / g), m: 'C\'est un multiple commun aux deux quantités. Pour partager, il faut un diviseur commun.' }
          ];
        }
        case 'Opérations combinées avec parenthèses prioritaires': {
          const [e, f] = F[2];
          return [{ a: x(a * d * f + b * c * e, b * d * f), m: 'Tu as calculé le produit avant la parenthèse. Ce qui est entre parenthèses se calcule en premier.' },
            { a: x((a + c) * e, (b + d) * f), m: 'Dans la parenthèse, on n\'additionne pas les dénominateurs : on garde le dénominateur commun.' }];
        }
        case 'Opérations combinées : soustraction et produit': case 'Opérations combinées : addition et produit': {
          const [e, f] = F[2], s = /soustraction/.test(q.title) ? -1 : 1;
          return [
            { a: x((a * d + s * b * c) * e, b * d * f), m: a * d + s * b * c === b * c ? 'La multiplication est prioritaire : calcule d\'abord le produit, puis soustrais-le de la première fraction.' : 'Tu as calculé de gauche à droite. La multiplication est prioritaire : commence par le produit.' },
            { a: x(c * e, d * f), m: 'C\'est le résultat du produit. Il reste une opération à faire avec la première fraction.' }
          ];
        }
        case 'Opérations combinées : division puis addition': {
          const [e, f] = F[2];
          return [
            { a: x(a * c * f + b * d * e, b * d * f), m: 'Tu as multiplié au lieu de diviser : la deuxième fraction n\'a pas été inversée.' },
            { a: x(a * d, b * c), m: 'C\'est le résultat de la division. Il reste à ajouter la dernière fraction.' }
          ];
        }
        case 'Enchaînement : différence puis division': {
          const [e, f] = F[2];
          return [
            { a: x((a * d - b * c) * e, b * d * f), m: 'La différence est juste, mais tu as multiplié par la dernière fraction sans l\'inverser.' },
            { a: x(a * d - b * c, b * d), m: 'C\'est la valeur de la parenthèse. Il reste à diviser par la dernière fraction.' }
          ];
        }
        case 'Encadrer une fraction entre deux entiers consécutifs': {
          const n = Number(q.answer);
          return [{ a: String(n + 1), m: 'C\'est l\'entier juste au-dessus de la fraction. On cherche $n$, l\'entier juste en dessous.' },
            { a: String(-n), m: 'La taille est bonne, mais pas le signe : place la fraction sur une droite graduée.' }];
        }
        case 'Problème : fraction d\'une fraction':
          return [
            { a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. « Les … de cette partie » se traduit par une multiplication.' },
            { a: x(a * d, b * c), m: 'Tu as divisé. Prendre une fraction d\'une quantité, c\'est multiplier.' },
            ...(d === 2 * c ? [] : [{ a: x(a * (d - c), b * d), m: 'C\'est la part de ceux qui ne sont pas concernés. Relis la question.' }])
          ];
        case 'Défi : facteur manquant fractionnaire':
          return [{ a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Pour trouver un facteur, on divise le produit par l\'autre facteur.' },
            { a: x(a * d, b * c), m: 'Le quotient est à l\'envers : on divise le produit, à droite du signe égal, par le facteur connu.' }];
        case 'Défi : quatre opérations sur les fractions': {
          const [e, f] = F[2], [g, h] = F[3];
          return [{ a: x((a * d - b * c) * (e * h + f * g), b * d * f * h), m: 'Après la parenthèse, le produit est prioritaire sur la soustraction.' }];
        }
        case 'Reconnaître un nombre premier':
          return q.options.map((t) => Number(t.replace(/\D/g, ''))).map((n) => { const p = PREMIERS.find((k) => k < n && n % k === 0); return p && { a: `$${n}$`, m: `Ce nombre a un autre diviseur que $1$ et lui-même : $${n} = ${p} \\times ${n / p}$. Il n'est pas premier.` }; }).filter(Boolean);
        case 'Comparer deux fractions':
          return [{ a: /=/, m: 'Écris les deux fractions avec le même dénominateur : leurs numérateurs sont-ils égaux ?' },
            { a: /[<>]/, m: 'Le signe est dans le mauvais sens. Avec le même dénominateur positif, la plus grande fraction est celle qui a le plus grand numérateur.' }];
        case 'Décomposition en produit de facteurs premiers': {
          const [n] = o.nombres(q.statement).slice(-1), lu = (t) => t.replace(/[${}\s]/g, '').split('\\times').map((s) => s.split('^').map(Number));
          return q.options.map((t) => {
            const f = lu(t), p = val(f.map(([u, v]) => [u, v || 1])), faux = f.find(([u]) => !PREMIERS.includes(u));
            if (p !== n) return { a: t, m: `Effectue ce produit : il vaut $${nb(p)}$, et non $${n}$.` };
            return faux ? { a: t, m: `Le produit est bon, mais $${faux[0]}$ n'est pas un nombre premier : on peut encore le décomposer.` } : null;
          }).filter(Boolean);
        }
        case 'Écrire un quotient de décimaux comme quotient d\'entiers': {
          const good = q.options[q.correctIndex], [[u, v]] = o.fractions(good);
          return q.options.filter((t) => t !== good).map((t) => { const [[r, s]] = o.fractions(t); return { a: t, m: Math.abs(r * u - s * v) < 1e-9 ? 'Tu as échangé le numérateur et le dénominateur.' : 'On multiplie en haut et en bas par le même nombre, $10$ ou $100$. Ici, un seul des deux a été multiplié comme il faut.' }; });
        }
        case 'Quotient décimal ou non':
          return [{ a: 'Oui', m: 'Pose la division, ou simplifie le quotient : le dénominateur garde un facteur premier autre que $2$ et $5$, elle ne s\'arrête donc jamais.' },
            { a: 'Non', m: 'Simplifie le quotient : son dénominateur n\'a plus que les facteurs premiers $2$ et $5$, la division s\'arrête donc.' }];
        case 'Ranger des fractions': case 'Trouver un diviseur grâce à la décomposition': case 'Trouver une fraction entre deux nombres':
          return q.title === 'Ranger des fractions'
            ? [{ a: /./, m: 'Croissant veut dire du plus petit au plus grand. Entre deux nombres négatifs, le plus petit est le plus éloigné de zéro.' }]
            : /diviseur/.test(q.title)
              ? [{ a: /./, m: 'Décompose ce nombre : l\'un de ses facteurs premiers manque dans $N$, ou y apparaît moins de fois.' }]
              : [{ a: /./, m: 'Écris les trois fractions avec le même dénominateur : le numérateur de celle-ci n\'est pas strictement entre les deux autres.' }];
        default: return [];
      }
    },

    familles_4N2() {
      return {
        1: [
          () => { // lecture d'une aire partagée
            const [b, d] = [rnd(3, 6), rnd(3, 5)], [a, c] = cherche(() => [rnd(1, b - 1), rnd(1, d - 1)], ([x, y]) => x * y > 1 && x !== y), u = Math.min(38, 240 / b);
            let s = '';
            for (let i = 0; i < d; i++) for (let j = 0; j < b; j++) { const x = j < a, y = i < c; s += rect(j * u, i * u, u, u, { fond: x && y ? C.bleu : x || y ? C.gris : undefined, f: x && y ? 0.55 : 0.12, w: 1.3 }); }
            return qcm({
              title: 'Produit lu sur un rectangle partagé', skill: 'Donner du sens au produit de deux fractions',
              statement: `Ce rectangle a une aire égale à $1$. ${fig(`Rectangle partagé en ${b} colonnes et ${d} lignes de même taille. La partie bleue occupe ${a} ${pl(a, 'colonne')} sur ${b} et ${c} ${pl(c, 'ligne')} sur ${d}.`, s)}Quel produit donne l'aire de la partie **bleue** ?`,
              bon: `$${frac(a, b)} \\times ${frac(c, d)}$`,
              faux: [[`$${frac(a, b)} + ${frac(c, d)}$`, 'La somme des deux fractions compte des cases qui ne sont pas bleues. La partie bleue est « une fraction d\'une fraction » du rectangle.'],
                [`$${frac(b - a, b)} \\times ${frac(c, d)}$`, `Compte les colonnes bleues : tu as pris celles qui ne le sont pas. Il y a $${b}$ colonnes en tout.`],
                [`$${frac(a, b)} \\times ${frac(d - c, d)}$`, `Compte les lignes bleues : tu as pris celles qui ne le sont pas. Il y a $${d}$ lignes en tout.`],
                [`$${frac(a, d)} \\times ${frac(c, b)}$`, `Regarde bien les partages : le rectangle a $${b}$ colonnes et $${d}$ lignes. Chaque fraction compare des colonnes entre elles, ou des lignes entre elles.`]],
              hint1: 'Quelle fraction de la largeur la partie bleue occupe-t-elle ? Et quelle fraction de la hauteur ?', hint2: `En largeur, elle occupe $${a}$ ${pl(a, 'colonne')} sur $${b}$.`,
              solution: `La partie bleue occupe $${frac(a, b)}$ de la largeur et $${frac(c, d)}$ de la hauteur : son aire est $${frac(a, b)} \\times ${frac(c, d)}$.\n\nOn vérifie en comptant : $${a * c}$ ${pl(a * c, 'case bleue', 'cases bleues')} sur $${b * d}$, donc $${frac(a * c, b * d)}$.`
            });
          },
          () => { // quotient lu sur une bande
            const b = pick([2, 3, 4, 5]), a = b === 2 ? 1 : pick([1, 2, 3].filter((k) => k < b && irr(k, b))), n = rnd(2, 5) * a * (a === 1 && b < 4 ? 1 : 1), k = n * b / a;
            const u = Math.min(56, 280 / n), long = a / b * u; let s = '';
            for (let i = 0; i < k; i++) s += rect(i * long, 0, long, 34, { fond: i % 2 ? C.orange : C.bleu, f: 0.25, w: 1.2 });
            for (let i = 0; i <= n; i++) s += rect(i * u - 0.6, 40, 1.2, 9, { fond: C.encre, f: 1, w: 0 }) + T(i * u, 66, i, { t: 13 });
            return exo({
              title: 'Quotient lu sur une bande', skill: 'Donner du sens au quotient par une fraction',
              statement: `Une bande de longueur $${n}$ est découpée en morceaux de longueur $${frac(a, b)}$.${fig(`Bande de longueur ${n} découpée en ${k} morceaux égaux, au-dessus d'une droite graduée de 0 à ${n}.`, s)}À l'aide de la figure, donner la valeur de $${n} \\div ${frac(a, b)}$.`, answer: String(k),
              hint1: `$${n} \\div ${frac(a, b)}$ répond à la question : combien de fois $${frac(a, b)}$ dans $${n}$ ?`, hint2: 'Compte les morceaux de la bande.',
              solution: `On compte les morceaux : il y en a $${k}$, donc $${n} \\div ${frac(a, b)} = ${k}$.\n\nPar le calcul, on multiplie par l'inverse : $${n} \\times ${a === 1 ? b : frac(b, a)} = ${k}$.`,
              fautes: [{ a: rep(n * a, b), m: `Tu as multiplié $${n}$ par $${frac(a, b)}$. Ici, on compte combien de morceaux tiennent dans la bande.` }, { a: String(n), m: 'C\'est la longueur de la bande. On demande le nombre de morceaux.' }]
            });
          },
          () => { // relier une phrase à un calcul
            const [a, b] = pick([[2, 3], [3, 4], [2, 5], [4, 5], [5, 6]]), [c, d] = cherche(() => pick([[1, 2], [1, 3], [3, 5], [2, 7], [3, 8]]), ([, y]) => y !== b);
            const p = prenom(), t = pick([
              [`${p.nom} parcourt les $${frac(a, b)}$ d'un trajet à vélo. Ce matin, ${p.il} a déjà fait $${frac(c, d)}$ **de cette partie**. Quelle fraction du trajet cela représente-t-il ?`, 'x'],
              [`${p.nom} mange $${frac(c, d)}$ d'une tarte, et une autre personne mange $${frac(a, b)}$ d'une autre tarte de même taille. Quelle quantité de tarte ont-elles mangée ensemble ?`, '+'],
              [`Une bouteille contient $${frac(a, b)}$ de litre. On la vide dans des verres de $${frac(c, d)}$ de litre. Combien de verres pleins cela fait-il, en comptant la fraction de verre qui reste ?`, '/']
            ]);
            const X = [`$${frac(a, b)} \\times ${frac(c, d)}$`, `$${frac(a, b)} + ${frac(c, d)}$`, `$${frac(a, b)} \\div ${frac(c, d)}$`], k = 'x+/'.indexOf(t[1]);
            const M = ['Une multiplication sert à prendre une fraction **de** quelque chose. Cherche ce mot dans l\'énoncé.', 'Une addition sert à réunir deux quantités. Dans l\'énoncé, réunit-on vraiment deux quantités ?', 'Une division sert à compter combien de fois une quantité est contenue dans une autre.'];
            return qcm({
              title: 'Choisir la bonne opération', skill: 'Reconnaître l\'opération qui traduit une situation',
              statement: `${t[0]}\n\nQuel calcul répond à la question ?`, bon: X[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], M[i]]),
              hint1: 'Reformule la question : est-ce « une fraction de », « en tout » ou « combien de fois » ?', hint2: ['Le mot « de » entre deux fractions annonce une multiplication.', 'On réunit deux quantités de tarte.', 'On cherche combien de verres sont contenus dans la bouteille.'][k],
              solution: ['Prendre une fraction **de** cette partie, c\'est multiplier les deux fractions.', 'On réunit deux quantités mesurées avec la même unité (une tarte) : on les additionne.', 'On cherche combien de fois la contenance d\'un verre est contenue dans celle de la bouteille : c\'est une division.'][k] + `\n\nLe calcul est ${X[k]}.`
            });
          }
        ],
        2: [
          () => { // plus grand ou plus petit, sans calculer
            const n = rnd(6, 60), P = [
              [`$${n} \\times ${frac(rnd(2, 4), 5)}$`, false, 'on multiplie par un nombre plus petit que $1$, le résultat est plus petit'],
              [`$${n} \\div ${frac(rnd(2, 6), 7)}$`, true, 'on divise par un nombre plus petit que $1$, le résultat est plus grand'],
              [`$${n} \\times ${frac(pick([5, 7, 9]), 4)}$`, true, 'on multiplie par un nombre plus grand que $1$, le résultat est plus grand'],
              [`$${n} \\div ${frac(pick([4, 5, 7, 8]), 3)}$`, false, 'on divise par un nombre plus grand que $1$, le résultat est plus petit'],
              [`$${n} \\times ${frac(9, 8)}$`, true, 'on multiplie par $\\dfrac{9}{8}$, plus grand que $1$, le résultat est plus grand'],
              [`$${n} \\div ${frac(1, rnd(2, 9))}$`, true, 'on divise par un nombre plus petit que $1$, le résultat est plus grand']];
            const choix = cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
            return multi({
              titre: 'Plus grand que le nombre de départ, sans calculer', competence: 'Prévoir l\'ordre de grandeur d\'un produit ou d\'un quotient',
              sujet: `Sans effectuer les calculs, trouver les résultats **plus grands que $${n}$**.`, propositions: choix.map(([t, v, p]) => ({ t, v, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
              indice: 'Compare d\'abord chaque fraction à $1$.', indice2: 'Multiplier par un nombre plus petit que $1$ diminue ; diviser par un nombre plus petit que $1$ augmente.'
            });
          },
          () => { // lire l'abscisse d'un point
            const b = pick([3, 4, 5, 6]), m = rnd(-2, 0), k = cherche(() => rnd(1, 3 * b - 1), (x) => irr(x + m * b, b)), n = m * b + k;
            return exo({
              title: 'Lire une fraction sur une droite graduée', skill: 'Repérer un nombre rationnel sur une droite',
              statement: `Quelle est l'abscisse du point $A$ ?${droite({ min: m, max: m + 3, sous: b, points: [[n / b, 'A']] })}Donner une fraction irréductible.`, answer: rep(n, b),
              hint1: 'En combien de parts égales chaque unité est-elle partagée ?', hint2: `Une petite graduation vaut $${frac(1, b)}$. Pars de $0$ et compte.`,
              solution: `Chaque unité est partagée en $${b}$ parts égales : une petite graduation vaut $${frac(1, b)}$.\n\nÀ partir de $0$, on compte $${Math.abs(n)}$ ${pl(n, 'graduation', 'graduations')} vers la ${n > 0 ? 'droite' : 'gauche'} : l'abscisse de $A$ est $${fr(n, b)}$.`,
              fautes: [{ a: rep(-n, b), m: 'La distance à zéro est bonne, mais pas le côté : à gauche de $0$, les nombres sont négatifs.' }, { a: [rep(n, b + 1), rep(n, b - 1 || 1)], m: 'Compte les intervalles entre $0$ et $1$, et non les traits : tu trouveras le bon dénominateur.' }].concat(m < 0 ? [{ a: rep(k, b), m: `Tu as compté à partir de $${m}$. L'abscisse se compte à partir de $0$.` }] : [])
            });
          },
          () => { // vitesse, durée fractionnaire : division en situation
            const [n, d] = pick([[3, 4], [2, 3], [1, 3], [1, 4], [5, 6]]), v = cherche(() => rnd(3, 24), (x) => x * n % d === 0 && x > 3), D = v * n / d, p = prenom();
            return exo({
              title: 'Retrouver une vitesse avec une durée en fraction', skill: 'Diviser par une fraction dans un problème',
              statement: `${p.nom} parcourt $${D}$ km en $${frac(n, d)}$ d'heure, toujours à la même vitesse. Quelle est cette vitesse, en km/h ?`, answer: String(v),
              hint1: 'La vitesse est la distance divisée par la durée en heures.', hint2: `Il faut calculer $${D} \\div ${frac(n, d)}$.`,
              solution: `$$${D} \\div ${frac(n, d)} = ${D} \\times ${n === 1 ? d : frac(d, n)} = ${v}$$\n\nLa vitesse est $${v}$ km/h. On vérifie : ${n === 1 ? '' : 'les '}$${frac(n, d)}$ de $${v}$ ${n === 1 ? 'fait' : 'font'} bien $${D}$.`,
              fautes: [{ a: rep(D * n, d), m: 'Tu as multiplié par la durée. En une heure entière, la distance est plus grande qu\'en une partie d\'heure.' }].concat(n > 1 ? [{ a: rep(D, d), m: `Tu as divisé par $${d}$ seulement. On divise par la fraction, donc on multiplie par son inverse.` }] : [])
            });
          }
        ],
        3: [
          () => { // compléter une décomposition
            const [p, e] = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4]]);
            const reste = cherche(() => tire([2, 3, 5, 7, 11].filter((x) => x !== p), rnd(1, 2)).sort((a, b) => a - b).map((x) => [x, 1]), (l) => val(l) * p ** e <= 900);
            const f = [...reste, [p, e]].sort((a, b) => a[0] - b[0]), n = val(f);
            return exo({
              title: 'Exposant manquant dans une décomposition', skill: 'Décomposer un entier en facteurs premiers',
              statement: `La décomposition de $${n}$ en produit de facteurs premiers est de la forme $${p}^n \\times ${dec(reste)}$. Combien vaut l'exposant $n$ ?`.replace(/\^n/, '^{\\,n}'), answer: String(e),
              hint1: `Calcule $${dec(reste)}$, puis divise $${n}$ par le résultat.`, hint2: `$${n} \\div ${val(reste)} = ${n / val(reste)}$ : c'est une puissance de $${p}$.`,
              solution: `$${dec(reste)} = ${val(reste)}$ et $${n} \\div ${val(reste)} = ${n / val(reste)}$.\n\nOr $${n / val(reste)} = ${Array(e).fill(p).join(' \\times ')}$, donc l'exposant est $${e}$ : $${n} = ${dec(f)}$.`,
              fautes: [{ a: String(n / val(reste)), m: `C'est la valeur de la puissance de $${p}$. On demande l'exposant : combien de fois le facteur $${p}$ apparaît-il ?` }, { a: String(e + 1), m: `Avec cet exposant, le produit est trop grand. Compte de nouveau les facteurs $${p}$.` }]
            });
          },
          () => { // programme de calcul
            const a = rnd(2, 5), b = cherche(() => rnd(2, 7), (x) => irr(a, x)), [c, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), x = rnd(-4, 4, [0]), n = (x * a * d + b * c), m = b * d;
            return exo({
              title: 'Programme de calcul avec des fractions', skill: 'Enchaîner des opérations sur des fractions',
              statement: `Voici un programme de calcul.\n\n- Choisir un nombre.\n- Le multiplier par $${frac(a, b)}$.\n- Ajouter $${frac(c, d)}$ au résultat.\n\nQuel résultat obtient-on si on choisit $${x}$ ?${IRR}`, answer: rep(n, m),
              hint1: 'Écris les étapes l\'une après l\'autre, sans tout calculer d\'un coup.', hint2: `La première étape donne $${fr(x * a, b)}$.`,
              solution: `On multiplie : $${x} \\times ${frac(a, b)} = ${fr(x * a, b)}$.\n\nOn ajoute, avec un dénominateur commun :\n$$${fr(x * a, b)} + ${frac(c, d)} = ${fr(n, m)}$$`,
              fautes: [{ a: rep(x * a, b), m: 'C\'est le résultat de la première étape. Il reste à ajouter la dernière fraction.' }, { a: rep((x * b + a) * d + b * c, m), m: 'Tu as ajouté la première fraction. La première étape est une multiplication.' }].concat(x < 0 ? [{ a: rep(-x * a * d + b * c, m), m: 'Vérifie le signe du produit de la première étape : on multiplie un nombre négatif par un nombre positif.' }] : [])
            });
          },
          () => { // partage : combien de billes de chaque sorte dans un lot
            const g = pick([6, 8, 9, 10, 12, 14, 15, 18]), [u, v] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => irr(x, y)), [A, B, L] = pick([['roses', 'tulipes', 'bouquets'], ['pommes', 'poires', 'corbeilles'], ['stylos', 'cahiers', 'pochettes']]);
            return exo({
              title: 'Contenu d\'un lot dans un partage', skill: 'Utiliser un diviseur commun dans un problème',
              statement: `Avec $${g * u}$ ${A} et $${g * v}$ ${B}, on prépare le plus grand nombre possible de ${L} identiques, en utilisant tout. Combien de **${A}** y a-t-il dans chaque lot ?`, answer: String(u),
              hint1: `Trouve d'abord le plus grand nombre de lots : il divise $${g * u}$ et $${g * v}$.`, hint2: `On peut préparer $${g}$ lots.`,
              solution: `Le plus grand nombre qui divise à la fois $${g * u}$ et $${g * v}$ est $${g}$ : on prépare $${g}$ ${L}.\n\n$${g * u} \\div ${g} = ${u}$ : chaque lot contient $${u}$ ${A}, et $${v}$ ${B}.`,
              fautes: [{ a: String(g), m: `C'est le nombre de lots. On demande combien de ${A} il y a dans chacun.` }, { a: String(v), m: `C'est le nombre de ${B} dans chaque lot. Relis la question.` }, { a: String(u + v), m: `C'est le nombre total d'objets dans un lot. On demande seulement les ${A}.` }]
            });
          }
        ],
        4: [
          () => { // réservoir : fraction d'un reste
            const [a, b] = pick([[1, 3], [2, 5], [1, 4], [3, 8]]), [c, d] = pick([[1, 2], [2, 3], [3, 4]]), k = rnd(2, 9), n = b * d * k * 5, r = n * (b - a) / b * (d - c) / d, w = rep(r, 1);
            return exo({
              title: 'Fraction d\'un reste', skill: 'Résoudre un problème avec une fraction d\'un reste',
              statement: `Une cuve contient $${nb(n)}$ litres d'eau. Le matin, on en utilise ${a === 1 ? 'le' : 'les'} $${frac(a, b)}$. L'après-midi, on utilise ${c === 1 ? 'la moitié' : `les $${frac(c, d)}$`} **de ce qui reste**. Combien de litres reste-t-il le soir ?`.replace(/le \$\\dfrac\{1\}\{(\d)\}\$/, (m, x) => (x === '3' ? 'le tiers' : 'le quart')), answer: w,
              hint1: 'Quelle fraction de la cuve reste-t-il à midi ?', hint2: `À midi, il reste $${frac(b - a, b)}$ de la cuve, soit $${nb(n * (b - a) / b)}$ litres.`,
              solution: `À midi, il reste $1 - ${frac(a, b)} = ${frac(b - a, b)}$ de la cuve : $${frac(b - a, b)} \\times ${nb(n)} = ${nb(n * (b - a) / b)}$ litres.\n\nLe soir, il reste $${frac(d - c, d)}$ de cette quantité : $${frac(d - c, d)} \\times ${nb(n * (b - a) / b)} = ${nb(r)}$ litres.`,
              fautes: [{ a: rep(n * (b - a) / b), m: 'C\'est ce qui reste à midi. L\'après-midi, on utilise encore de l\'eau.' }, { a: rep(Math.round(n * (1 - a / b - c / d) * 100) / 100), m: 'La deuxième fraction porte sur ce qui reste à midi, et non sur toute la cuve.' }].concat(d > 2 ? [{ a: rep(n * (b - a) / b * c / d), m: 'C\'est la quantité utilisée l\'après-midi. On demande ce qui reste le soir.' }] : [])
            });
          },
          () => { // suite de produits qui se simplifient
            const n = rnd(8, 40), m = rnd(2, 5), f = (k) => frac(k, k + 1);
            return exo({
              title: 'Un long produit qui se simplifie', skill: 'Simplifier avant de calculer',
              statement: `Calculer ce produit, où chaque numérateur est égal au dénominateur précédent :\n\n$$${f(m)} \\times ${f(m + 1)} \\times ${f(m + 2)} \\times \\cdots \\times ${f(n)}$$${IRR}`, answer: rep(m, n + 1),
              hint1: 'Essaie d\'abord avec deux fractions, puis trois. Que remarques-tu ?', hint2: `Le facteur $${m + 1}$ est en bas de la première fraction et en haut de la deuxième.`,
              solution: `Chaque dénominateur se simplifie avec le numérateur suivant. Il reste seulement le premier numérateur, $${m}$, et le dernier dénominateur, $${n + 1}$.\n\n$$${frac(m, n + 1)}${irr(m, n + 1) ? '' : ` = ${fr(m, n + 1)}`}$$`,
              fautes: [{ a: rep(m, n), m: 'Presque : le dernier dénominateur ne se simplifie avec rien. Lis-le bien.' }, { a: rep(1, n + 1), m: 'Le premier numérateur reste aussi : aucun dénominateur ne se simplifie avec lui.' }, { a: '1', m: 'Il reste un numérateur au début et un dénominateur à la fin : tout ne se simplifie pas.' }]
            });
          },
          () => { // engrenages : plus petit multiple commun
            const [a, b] = cherche(() => [rnd(12, 40), rnd(12, 40)], ([x, y]) => x < y && pgcd(x, y) >= 4 && pgcd(x, y) < x && x * y / pgcd(x, y) < 400), g = pgcd(a, b), m = a * b / g;
            return exo({
              title: 'Deux roues dentées', skill: 'Chercher un multiple commun avec des facteurs premiers',
              statement: `Deux roues dentées sont en contact : la petite a $${a}$ dents, la grande en a $${b}$. On marque les deux dents qui se touchent au départ. Combien de tours la **petite** roue doit-elle faire pour que ces deux dents se touchent de nouveau, pour la première fois ?`, answer: String(m / a),
              hint1: 'Le nombre de dents passées au point de contact doit être un multiple des deux nombres.', hint2: `Le plus petit multiple commun à $${a}$ et $${b}$ est $${m}$.`,
              solution: `Les deux dents marquées se retrouvent quand le nombre de dents passées est un multiple de $${a}$ et de $${b}$. Le plus petit est $${m}$, car $${m} = ${a} \\times ${m / a} = ${b} \\times ${m / b}$.\n\nLa petite roue fait donc $${m / a}$ tours, et la grande $${m / b}$.`,
              fautes: [{ a: String(m / b), m: 'C\'est le nombre de tours de la grande roue. On demande la petite.' }, { a: String(m), m: 'C\'est le nombre de dents passées au point de contact. Il reste à le convertir en tours de la petite roue.' }, { a: String(b), m: 'Après ce nombre de tours, les dents se touchent bien, mais ce n\'est pas la première fois.' }]
            });
          }
        ]
      };
    }
  });
})();

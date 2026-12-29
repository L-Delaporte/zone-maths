/**
 * 5N4 (5e, Carré et cube d'un nombre) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5N4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, rep, pl, exo, qcm } = G.atelier;
  const { C, fig, rect, L, T, polygone, cercle, cote } = G.atelierFigures;
  const suite = (n) => Array.from({ length: n }, (_, k) => k);
  const rond = (x) => Math.round(x * 1e6) / 1e6;

  /* ---- Lecture d'un calcul, juste ou avec une erreur d'élève ---- */
  const jetons = (s) => s.replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/\\frac\{([^}]*(?:\{\d\}[^}]*)*)\}\{([^}]*(?:\{\d\}[^}]*)*)\}/g, '(($1)÷($2))').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\{|\}/g, '').match(/[\d.]+|[+\-×÷()^]/g) || [];
  const PUIS = (a, n) => a ** n, FOIS = (a, n) => a * n;
  /** p : ce que l'élève fait d'un exposant ; bloc : l'exposant porte sur tout le produit ; gauche : calcul de gauche à droite après les puissances */
  const lit = (J, { p = PUIS, bloc = false, gauche = false } = {}) => {
    let i = 0;
    const base = () => { if (J[i] === '(') { i++; const v = somme(); i++; return v; } return Number(J[i++]); };
    const facteur = () => { let v = base(); while (J[i] === '^' && !bloc) { i++; v = p(v, Number(J[i++])); } return v; };
    const produit = () => { let v = facteur(); while (J[i] === '×' || J[i] === '÷' || (bloc && J[i] === '^')) { const s = J[i++]; v = s === '^' ? p(v, Number(J[i++])) : s === '×' ? v * facteur() : v / facteur(); } return v; };
    const terme = () => (gauche ? facteur() : produit());
    const somme = () => { let v = terme(); while (gauche ? /[+\-×÷]/.test(J[i] || '') : J[i] === '+' || J[i] === '-') { const s = J[i++], w = terme(); v = s === '+' ? v + w : s === '-' ? v - w : s === '×' ? v * w : v / w; } return v; };
    return rond(somme());
  };
  const juste = (q) => Number(String(q.answer).replace(',', '.'));
  /** Garde les erreurs dont la valeur s'écrit simplement, diffère de la réponse, et n'a pas déjà un message */
  const utiles = (q, l) => { const vu = new Set([juste(q)]); return l.filter(({ a }) => Number.isFinite(a) && a >= 0 && Number.isInteger(rond(a * 1e4)) && !vu.has(rond(a)) && vu.add(rond(a))).map(({ a, m }) => ({ a: rep(rond(a)), m })); };
  const BLOC = 'C\'est ce qu\'on obtient en élevant tout le produit au carré ou au cube. Sans parenthèses, l\'exposant ne porte que sur le nombre qu\'il touche.';
  const formule = (q, texte, plus = []) => {
    const f = texte || (q.statement.match(/\$\$([^$]*)\$\$/) || [])[1]; if (!f) return [];
    const J = jetons(f.replace(/^[^=]*=/, '')), nu = J.filter((j) => !/[()]/.test(j));
    return utiles(q, plus.concat([
      { a: lit(J, { p: FOIS }), m: 'C\'est ce qu\'on obtient en multipliant chaque nombre par son exposant. L\'exposant compte les facteurs : $a^2 = a \\times a$ et $a^3 = a \\times a \\times a$.' },
      { a: lit(J, { bloc: true }), m: BLOC },
      { a: lit(J, { gauche: true }), m: 'Les carrés et les cubes sont bons. Ensuite, les multiplications et les divisions passent avant les additions et les soustractions.' }
    ], nu.length < J.length ? [{ a: lit(nu), m: /frac/.test(f) ? 'Le trait de fraction regroupe : calcule tout le haut, puis tout le bas, et divise à la fin.' : 'C\'est ce qu\'on obtient sans les parenthèses. Ce qu\'elles contiennent se calcule en premier.' }] : []));
  };
  /** Une seule puissance a^n */
  const puissance = (q, a, n) => utiles(q, [
    { a: a * n, m: `C'est $${nb(a)} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${nb(a)}$.` },
    ...(n === 3 ? [{ a: a * a, m: `C'est le carré de $${nb(a)}$, avec deux facteurs seulement. Un cube en a trois.` }] : [{ a: a ** 3, m: `C'est le cube de $${nb(a)}$, avec trois facteurs. Un carré n'en a que deux.` }]),
    ...(Number.isInteger(a) ? [] : [10, 100].map((k) => ({ a: rond(a ** n * k), m: 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule de **tous** les facteurs.' })))
  ]);
  /** Retrouver le côté ou l'arête : v est le carré (n = 2) ou le cube (n = 3) */
  const racine = (q, v, n, autres = []) => utiles(q, [{ a: v / n, m: `Tu as divisé $${nb(v)}$ par $${n}$. On cherche un nombre qui, écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur, donne $${nb(v)}$.` }].concat(autres));
  const faux = (q, f) => q.options.filter((_, i) => i !== q.correctIndex).map((x) => ({ a: x, m: f(x) })).filter((x) => x.m);

  /* ---- Figures ---- */
  const grille = (l, c, u, fond, x = 0, y = 0) => suite(l).map((i) => suite(c).map((j) => rect(x + j * u, y + i * u, u, u, { fond, w: 1.2 })).join('')).join('');
  const cube = (n, u, fond = C.bleu) => {
    const d = u * 0.42, P = (x, y, z) => [x * u + z * d, y * u - z * d]; let s = '';
    suite(n).forEach((i) => suite(n).forEach((j) => {
      s += polygone([P(j, i, 0), P(j + 1, i, 0), P(j + 1, i + 1, 0), P(j, i + 1, 0)], { fond, w: 1.2 }) + polygone([P(j, 0, i), P(j + 1, 0, i), P(j + 1, 0, i + 1), P(j, 0, i + 1)], { fond, w: 1.2 }) + polygone([P(n, i, j), P(n, i, j + 1), P(n, i + 1, j + 1), P(n, i + 1, j)], { fond, w: 1.2 });
    }));
    return s;
  };

  Object.assign(G, {
    fautes_5N4(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const N = o.nombres(q.statement), s = q.statement, t = q.title;
      switch (t) {
        case 'Calculer un cube': return q.fautes ? [] : puissance(q, N[0], 3);
        case 'Calculer un carré': case 'Calcul de base d\'une puissance': case 'Carré d\'un nombre décimal': case 'Cube d\'un nombre décimal': {
          const J = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')); return puissance(q, Number(J[0]), Number(J[2]));
        }
        case 'Carrés et cubes à connaître': return []; // messages écrits avec chaque forme de question
        case 'Table des carrés de 0 à 12 (à connaître par cœur)': return puissance(q, N[0], 2);
        case 'Écrire sous forme de puissance puis calculer': return puissance(q, N[0], /cube/.test(s) ? 3 : 2);
        case 'Identifier la base d\'une puissance': case 'Identifier l\'exposant d\'une puissance': {
          const [a, n] = jetons(s.match(/\$([^$]*)\$/)[1]).filter((x) => x !== '^').map(Number), base = /base/.test(t);
          return utiles(q, [{ a: base ? n : a, m: base ? 'C\'est l\'exposant, le petit nombre écrit en haut. La base est le nombre que l\'on multiplie par lui-même.' : 'C\'est la base, le nombre que l\'on multiplie par lui-même. L\'exposant est écrit en petit, en haut.' },
            { a: a ** n, m: 'C\'est la valeur de cette puissance. On demande seulement de lire l\'écriture.' }, { a: a * n, m: 'Tu as multiplié les deux nombres. On demande seulement de lire l\'écriture.' }]);
        }
        case 'Écrire un nombre comme un carré': case 'Retrouver le nombre positif dont le carré est donné': return racine(q, N[0] === 2 ? N[1] : N[0], 2);
        case 'Écrire un nombre comme un cube': return /propose/.test(s) ? utiles(q, [{ a: N[1], m: 'C\'est le nombre proposé, et l\'énoncé dit qu\'il ne convient pas. Calcule son cube pour savoir s\'il est trop grand ou trop petit.' }, { a: N[0] / 3, m: `Tu as divisé $${nb(N[0])}$ par $3$. On cherche un nombre qui, écrit trois fois comme facteur, donne $${nb(N[0])}$.` }]) : racine(q, N[0], 3, N[0] === 64 ? [{ a: 8, m: '$8$ est le nombre dont le carré est $64$. Ici, l\'exposant est $3$ : il faut trois facteurs égaux.' }] : []);
        case 'Côté d\'un carré d\'aire donnée': return utiles(q, [{ a: N[0] / 4, m: 'Tu as divisé par $4$ : ce serait juste avec le périmètre. Ici, on connaît l\'aire, qui est le côté multiplié par lui-même.' }, { a: N[0] / 2, m: 'Tu as divisé par $2$. L\'aire est le côté multiplié par lui-même, pas le double du côté.' }]);
        case 'Aire d\'un carré': case 'Aire d\'un carré de côté décimal': return utiles(q, [{ a: rond(4 * N[0]), m: 'C\'est le périmètre du carré, la longueur de son contour. L\'aire est le produit de deux côtés.' }]).concat(puissance(q, N[0], 2));
        case 'Volume d\'un cube': case 'Volume d\'un cube d\'arête décimale': return q.fautes ? [] : puissance(q, N[0], 3).concat(utiles(q, [{ a: rond(6 * N[0] ** 2), m: 'C\'est l\'aire des six faces du cube. Le volume est le produit de trois arêtes.' }]));
        case 'Priorités : produit avec un carré ou un cube': { const [k, a, n] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q).concat(utiles(q, [{ a: a ** n, m: `C'est la valeur de $${a}^${n}$, et elle est juste. Il reste à multiplier par $${k}$.` }])); }
        case 'Priorités opératoires avec les puissances : a + b²': { const [a, b] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q, '', [{ a: (a + b) ** 2, m: 'Tu as additionné avant d\'élever au carré. Sans parenthèses, le carré ne porte que sur le nombre qu\'il touche.' }]).concat(utiles(q, [{ a: b * b, m: 'Le carré est juste. Il reste une addition à faire.' }])); }
        case 'Calcul avec des carrés': { const [a, b, c] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number).filter((_, i) => i % 2 === 0); return formule(q, '', [{ a: (a + b - c) ** 2, m: 'Tu as calculé $' + `${a} + ${b} - ${c}` + '$, puis élevé au carré. Chaque nombre a son propre carré : calcule-les un par un.' }, { a: a * a + b * b, m: 'C\'est la somme des deux premiers carrés. As-tu soustrait le dernier ?' }, { a: a * a + b * b + c * c, m: 'Tu as ajouté les trois carrés. Regarde le dernier signe.' }]); }
        case 'Valeur d\'une expression avec un carré ou un cube': {
          const x = N[0], [, a, n, g, c] = s.match(/A = (\d+)x\^\{?(\d)\}? ([+-]) (\d+)/); return formule(q, `${a} \\times ${x}^${n} ${g} ${c}`).concat(utiles(q, [{ a: a * x ** n, m: 'La puissance et la multiplication sont justes. Il reste la dernière opération.' }, { a: Number(`${a}${x ** n}`) + (g === '+' ? 1 : -1) * c, m: 'Entre un nombre et une lettre, il y a une multiplication cachée : $' + a + 'x$ signifie $' + a + ' \\times x$.' }]));
        }
        case 'Encadrer par deux carrés consécutifs': { const n = juste(q), X = N.find((x) => x > 2); return utiles(q, [{ a: n + 1, m: `Le carré de ce nombre dépasse $${X}$. On cherche $n$, le plus petit des deux entiers qui se suivent.` }, { a: n * n, m: 'C\'est le carré de $n$. On demande $n$ lui-même.' }]); }
        case 'Un nombre à la fois carré et cube': return []; // messages écrits avec chaque forme de question
        case 'Défi : construire un grand cube': { const [A, a] = N, n = A / a; return utiles(q, [{ a: n * n, m: 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?' }, { a: n, m: 'C\'est le nombre de petits cubes alignés sur une arête. Il faut remplir tout le grand cube.' }, { a: 3 * n, m: 'Tu as multiplié par $3$. Un volume est un produit de trois longueurs.' }, { a: 6 * n * n, m: 'Tu as compté les carrés visibles sur les six faces. Il faut aussi les petits cubes de l\'intérieur.' }]); }
        case 'Pour aller plus loin : doublement': { const [d, n] = N.filter((x) => x > 2); return utiles(q, [{ a: 2 * d * n, m: 'Tu as multiplié par $2$, puis par le nombre d\'heures. Le nombre de bactéries double **chaque** heure : avance heure par heure.' }, { a: d + 2 * n, m: 'Tu as ajouté $2$ à chaque heure. Doubler, c\'est multiplier par $2$.' }, { a: 2 ** n, m: 'As-tu tenu compte du nombre de bactéries au départ ?' }, { a: d * 2 ** (n - 1), m: 'Compte de nouveau les heures : il y a un doublement par heure.' }]); }
        case 'Pour aller plus loin : chaîne de messages': { const v = juste(q), p = N[0], n = Math.round(Math.log(v) / Math.log(p)); return utiles(q, [{ a: p * n, m: `Tu as ajouté $${p}$ personnes chaque jour. Mais **chacun** de ceux qui reçoivent le message l'envoie à $${p}$ personnes.` }, { a: v / p, m: `Compte de nouveau les jours à partir du lundi, où $${p}$ personnes reçoivent le message.` }, { a: (p * v - p) / (p - 1), m: 'C\'est le total depuis lundi. On demande seulement ce jour-là.' }]); }
        case 'Pour aller plus loin : dépasser un seuil': { const n = juste(q), S = N[N.length - 1]; return utiles(q, [{ a: S / 2, m: 'Tu as divisé par $2$ une seule fois. Ici, on multiplie par $2$ encore et encore : combien de fois ?' }]).concat([{ a: [String(n - 1), String(n + 1), String(n - 2), String(n + 2)], m: 'Continue la liste $2$, $4$, $8$, $16$… et compte combien de fois tu multiplies par $2$. À quel moment dépasse-t-on le seuil pour la première fois ?' }]); }
        case 'Écriture sous la forme d\'un carré ou d\'un cube': return [{ a: '3^6', m: 'Tu as échangé la base et l\'exposant. La base est le nombre qui se répète.' }, { a: '6^2', m: 'Compte les facteurs, pas les signes $\\times$.' }];
        case 'Trouver l\'erreur : carré d\'un nombre': case 'Trouver l\'erreur : carré et priorité': case 'Trouver l\'erreur : carré d\'une somme':
          return ['1', '2', '3', '4'].filter((x) => x !== q.answer).map((x) => ({ a: x, m: x === '1' ? 'La ligne 1 est le calcul donné. Cherche la première ligne qui n\'a pas la même valeur.' : 'Calcule toi-même la valeur de la ligne 1, puis celle de chaque ligne. Laquelle change la première ?' }));
        case 'Corriger l\'erreur : carré d\'un nombre': case 'Corriger l\'erreur : carré et priorité': case 'Corriger l\'erreur : carré d\'une somme':
          return utiles(q, [{ a: Number(((s.match(/= ([\d\\,]+)\$\s*\n\nCe travail/) || [])[1] || '').replace(/\\,/g, '') || NaN), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul depuis la ligne 1.' }]);
        case 'Un carré, un cube, ou les deux ?': {
          const n = N[0], c = Number.isInteger(Math.sqrt(n)), k = Number.isInteger(rond(Math.cbrt(n)));
          return faux(q, (x) => (/^Un carré/.test(x) ? (c ? 'Le carré est bon. As-tu essayé les cubes $2^3$, $3^3$, $4^3$, $5^3$ ?' : 'Place ce nombre dans la liste des carrés : tombe-t-il exactement sur l\'un d\'eux ?')
            : /^Un cube/.test(x) ? (k ? 'Le cube est bon. As-tu aussi regardé la liste des carrés ?' : 'Essaie $2^3$, $3^3$, $4^3$, $5^3$, $6^3$ : l\'un d\'eux donne-t-il exactement ce nombre ?')
              : /^Ni/.test(x) ? 'Cherche encore : essaie deux facteurs égaux, puis trois facteurs égaux.' : 'Il faudrait l\'écrire avec deux facteurs égaux, et aussi avec trois facteurs égaux. As-tu vérifié les deux ?'));
        }
        case 'Comparer deux puissances avec <, > ou =': case 'Comparaison de deux puissances : 2³ et 3²':
          return faux(q, () => 'Écris chaque puissance comme un produit et calcule les deux résultats avant de comparer. L\'exposant compte les facteurs, il ne multiplie pas.');
        case 'Vrai ou Faux ? (Justification par le calcul)':
          return faux(q, () => 'Calcule séparément chaque côté. Rappel : $a^2 = a \\times a$, et ce qui est entre parenthèses se calcule en premier.');
        default: return /mcq/.test(q.type) ? [] : formule(q);
      }
    },

    familles_5N4() {
      return {
        1: [
          () => { // figure -> calcul
            const k = rnd(0, 3), n = k === 2 ? rnd(3, 7, [6]) : k === 3 ? rnd(3, 7) : rnd(3, 9, k ? [] : [4]), r = k === 1 ? rnd(2, 5, [n]) : 2, u = Math.min(28, (k === 3 ? 130 : 190) / n);
            const X = { carre: `$${n}^2$`, deux: `$${r} \\times ${n}$`, paire: `$2 \\times ${n}^2$`, cube: `$${n}^3$`, quatre: `$4 \\times ${n}$`, plus: `$${n} + ${r}$`, trois: `$3 \\times ${n}$`, faces: `$6 \\times ${n}^2$` };
            const dit = [`Carré formé de ${n} rangées de ${n} carreaux.`, `Rectangle formé de ${r} rangées de ${n} carreaux.`, `Grand cube plein formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`, `Deux carrés identiques, séparés. Chacun est formé de ${n} rangées de ${n} carreaux.`][k];
            const L3 = [[X.deux, 'Ce calcul compte seulement deux rangées. Combien y en a-t-il ?'], [X.cube, 'Un cube a trois facteurs égaux. Ici, la figure est plate : compte les rangées et les carreaux d\'une rangée.'], [X.quatre, 'Ce calcul ajoute les quatre côtés. On compte tous les carreaux, ceux de l\'intérieur aussi.']];
            const F = [L3, [[X.carre, `Il faudrait $${n}$ rangées de $${n}$ carreaux. Combien y a-t-il de rangées ?`], [X.cube, 'Un cube a trois facteurs égaux. Ici, compte les rangées et les carreaux d\'une rangée.'], [X.plus, `On ajoute $${r}$ carreaux à une rangée. Ici, il y a plusieurs rangées de $${n}$.`]],
              [[X.carre, 'Ce calcul compte une seule couche. Combien y a-t-il de couches ?'], [X.trois, 'Ce calcul additionne trois arêtes. Compte les petits cubes d\'une couche, puis les couches.'], [X.faces, 'Ce calcul compte les carrés dessinés sur les six faces, pas les petits cubes de l\'intérieur.']], [[X.carre, 'Ce calcul compte les carreaux d\'un seul carré. Combien y en a-t-il ?'], [X.deux, `Ce calcul compte $2$ rangées de $${n}$ carreaux. Chaque carré a plus d'une rangée.`], [X.cube, 'Un cube a trois facteurs égaux. Ici, compte les carreaux d\'un carré, puis les carrés.']]][k];
            const mot = k === 2 ? 'petits cubes' : 'carreaux';
            return qcm({
              title: 'Quel calcul compte ces carreaux ?', skill: 'Relier une figure à un carré ou à un cube',
              statement: `Observer la figure${k === 2 ? ' : ce grand cube est plein' : ''}.${fig(dit, k === 2 ? cube(n, Math.min(30, 120 / n)) : grille(k === 1 ? r : n, n, u, C.bleu) + (k === 3 ? grille(n, n, u, C.bleu, n * u + 16) : ''))}Quel calcul donne le nombre de ${mot} ?`,
              bon: [X.carre, X.deux, X.cube, X.paire][k], faux: F, hint1: k === 2 ? 'Compte d\'abord les petits cubes d\'une seule couche.' : k === 3 ? 'Compte d\'abord les carreaux d\'un seul carré.' : 'Compte les rangées, puis les carreaux d\'une rangée.',
              hint2: [`Il y a $${n}$ rangées, et chacune compte $${n}$ carreaux.`, `Il y a $${r}$ rangées, et chacune compte $${n}$ carreaux.`, `Une couche contient $${n} \\times ${n}$ petits cubes, et il y a $${n}$ couches.`, `Chaque carré a $${n}$ rangées de $${n}$ carreaux, et il y a deux carrés.`][k],
              solution: [`Il y a $${n}$ rangées de $${n}$ carreaux : $${n} \\times ${n} = ${n}^2$. Le calcul $${n}^2$ donne le nombre de carreaux, soit $${n * n}$.`, `Il y a $${r}$ rangées de $${n}$ carreaux. Le calcul $${r} \\times ${n}$ donne le nombre de carreaux, soit $${r * n}$.`, `Il y a $${n}$ couches de $${n} \\times ${n}$ petits cubes : $${n} \\times ${n} \\times ${n} = ${n}^3$. Le calcul $${n}^3$ donne le nombre de petits cubes, soit $${n ** 3}$.`, `Un carré a $${n}$ rangées de $${n}$ carreaux : $${n}^2 = ${n * n}$ carreaux. Il y a deux carrés. Le calcul $2 \\times ${n}^2$ donne le nombre de carreaux, soit $${2 * n * n}$.`][k]
            });
          },
          () => { // vocabulaire : double, triple, carré, cube
            const a = rnd(4, 15), k = rnd(0, 3), nom = ['Le double', 'Le carré', 'Le triple', 'Le cube'].map((x) => `${x} de $${a}$`), n = k < 2 ? 2 : 3, add = k % 2 === 0, w = add && rnd(0, 1);
            const calcul = w ? `${n} \\times ${a}` : Array(n).fill(a).join(add ? ' + ' : ' \\times ');
            const M = [`Le double de $${a}$, c'est deux fois $${a}$ : on ajoute $${a}$ à lui-même.`, `Le carré de $${a}$ est un produit de deux facteurs, tous les deux égaux à $${a}$.`, `Le triple de $${a}$, c'est trois fois $${a}$ : on ajoute trois nombres égaux à $${a}$.`, `Le cube de $${a}$ est un produit de trois facteurs, tous égaux à $${a}$.`];
            return qcm({
              title: 'Double, carré, triple ou cube ?', skill: 'Connaître le vocabulaire des carrés et des cubes',
              statement: `Que calcule-t-on en effectuant $${calcul}$ ?`, bon: nom[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [nom[i], M[i] + ' Compare avec le calcul donné.']),
              hint1: 'Est-ce une somme de nombres égaux ou un produit de facteurs égaux ?', hint2: 'Combien de fois le nombre est-il répété ? Double et triple parlent d\'additions répétées, carré et cube de multiplications répétées.',
              solution: `${M[k]}\n\n$${calcul}$ est donc ${nom[k][0].toLowerCase()}${nom[k].slice(1)}, soit $${nb([2 * a, a * a, 3 * a, a ** 3][k])}$.`
            });
          },
          () => { // une partie est cachée : on ne peut pas compter un par un
            const n = rnd(6, 12), u = Math.min(24, 220 / n), [lieu, objet, cache] = pick([['Un mur carré est couvert de', 'carreaux', 'Une affiche'], ['Une terrasse carrée est couverte de', 'dalles', 'Une bâche'], ['Une grande mosaïque carrée est faite de', 'carreaux', 'Un drap']]);
            return exo({
              title: 'Un carré en partie caché', skill: 'Utiliser un carré pour dénombrer',
              statement: `${lieu} ${objet} identiques. ${cache} en cache une partie.${fig(`Carré vu de face. On voit toute la première rangée, de ${n} cases, et toute la première colonne, de ${n} cases. Le reste est caché.`, grille(1, n, u, C.bleu) + suite(n - 1).map((i) => rect(0, (i + 1) * u, u, u, { fond: C.bleu, w: 1.2 })).join('') + rect(u, u, (n - 1) * u, (n - 1) * u, { fond: C.gris, w: 1.5 }) + T((n + 1) * u / 2, (n + 1) * u / 2 + 5, 'caché', { t: 15 }))}Combien y a-t-il de ${objet} **en tout**, en comptant aussi ce qui est caché ?`, answer: String(n * n),
              hint1: `Compte les ${objet} de la première rangée. Combien y a-t-il de rangées ?`, hint2: `Il y a $${n}$ rangées de $${n}$ ${objet}.`,
              solution: `On compte $${n}$ ${objet} dans la première rangée et $${n}$ rangées : $${n}^2 = ${n} \\times ${n} = ${n * n}$.\n\nIl y a $${n * n}$ ${objet} en tout.`,
              fautes: [{ a: String(2 * n - 1), m: `Tu as compté ce que l'on voit. Il faut aussi compter ce qui est caché.` }, { a: String(2 * n), m: 'Tu as ajouté une rangée et une colonne. Compte plutôt combien il y a de rangées, toutes pareilles.' }, { a: [String(4 * n), String(4 * n - 4)], m: 'Tu as compté seulement le tour du carré. Il faut aussi l\'intérieur.' }, { a: String((n - 1) ** 2), m: 'Tu as compté seulement la partie cachée. Il faut ajouter ce que l\'on voit.' }]
            });
          }
        ],
        2: [
          () => { // plier et percer
            const p = prenom(), [b, k, mot] = pick([[2, 3, 'deux'], [3, 2, 'trois']]), v = b ** k, h = rnd(3, 9, b === 2 ? [4, 8] : [3]);
            return exo({
              title: 'Des trous dans un papier plié', skill: 'Reconnaître une multiplication répétée',
              statement: `${p.nom} plie une feuille en ${mot} parts égales${k === 3 ? ', puis encore en deux, puis encore en deux' : ', puis encore en trois parts égales'}. Ensuite, ${p.il} perce $${h}$ trous à travers toutes les épaisseurs, loin des plis. Combien de trous compte-t-on dans la feuille dépliée ?`, answer: String(h * v),
              hint1: 'Cherche d\'abord combien il y a d\'épaisseurs de papier après chaque pliage.', hint2: `Après le premier pliage, il y a $${b}$ épaisseurs. Au pliage suivant, **chacune** en donne $${b}$.`,
              solution: `À chaque pliage, le nombre d'épaisseurs est multiplié par $${b}$ : il y a $${Array(k).fill(b).join(' \\times ')} = ${b}^${k} = ${v}$ épaisseurs.\n\nChaque trou traverse $${v}$ épaisseurs : $${h} \\times ${v} = ${h * v}$.\n\nOn compte $${h * v}$ trous dans la feuille dépliée.`,
              fautes: [{ a: String(h * b * k), m: `C'est ce qu'on obtient avec $${b * k}$ épaisseurs. Au deuxième pliage, combien d'épaisseurs chaque épaisseur donne-t-elle ?` }, { a: String(h * b), m: 'C\'est le nombre de trous après un seul pliage. Relis combien de fois la feuille est pliée.' }, { a: String(v), m: 'C\'est le nombre d\'épaisseurs de papier. Combien de trous a-t-on percés dans chacune ?' }].concat(k === 3 ? [{ a: String(h * 4), m: 'C\'est le nombre de trous après deux pliages. Relis combien de fois la feuille est pliée.' }] : [], [{ a: String(h + v), m: 'Tu as additionné. Chaque épaisseur contient tous les trous percés.' }]).filter((x) => x.a !== String(h * v))
            });
          },
          () => { // emboîtements
            const [n, k] = cherche(() => [pick([3, 4, 5, 6, 7, 10]), rnd(2, 3)], ([x, y]) => x > 3 || y > 2), [A, B, D, a1, b1, e] = pick([['cartons', 'boîtes', 'crayons', 'carton', 'boîte', 'e'], ['bureaux', 'tiroirs', 'dossiers', 'bureau', 'tiroir', ''], ['classeurs', 'pochettes', 'photos', 'classeur', 'pochette', 'e'], ['cageots', 'sacs', 'oranges', 'cageot', 'sac', '']]);
            const u = Math.min(30, 214 / n), X = (i) => u * (i + 0.5), col = [C.bleu, C.orange, C.vert]; let d = '';
            suite(3).forEach((l) => { suite(n).forEach((i) => { if (l) d += L(X(0), 52 * (l - 1), X(i), 52 * l, { c: C.gris, w: 1.3 }); }); });
            suite(3).forEach((l) => { suite(n).forEach((i) => { d += cercle(X(i), 52 * l, 8, { fond: col[l], f: 1, c: col[l] }); }); d += T(n * u + 12, 52 * l + 5, [A, B, D][l], { a: 'start', c: col[l], g: 700, t: 14 }); });
            const v = n ** k, mot = k === 2 ? B : D, de = (x) => (/^o/.test(x) ? `d'${x}` : `de ${x}`), deGras = /^o/.test(mot) ? `d'**${mot}**` : `de **${mot}**`;
            return exo({
              title: 'Des paquets dans des paquets', skill: 'Reconnaître un carré ou un cube dans une situation',
              statement: `Il y a $${n}$ ${A}. Dans chaque ${a1}, il y a $${n}$ ${B}. Dans chaque ${b1}, il y a $${n}$ ${D}. Le schéma détaille **un seul** ${a1} et **un${e ? 'e seule' : ' seul'}** ${b1}.${fig(`Schéma en trois lignes. En haut, ${n} ${A}. Le premier est relié à ${n} ${B}. Au milieu, le premier rond est relié à ${n} ${D}.`, d)}Combien y a-t-il ${deGras} en tout ?`, answer: String(v),
              hint1: `Combien y a-t-il ${de(B)} dans les $${n}$ ${A} réunis ?`, hint2: k === 2 ? `Chacun des $${n}$ ${A} contient $${n}$ ${B} : c'est $${n}$ fois $${n}$.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}, et $${n}$ ${D} dans chaque ${b1}.`,
              solution: k === 2 ? `Il y a $${n}$ ${A}, et $${n}$ ${B} dans chacun : $${n} \\times ${n} = ${n}^2 = ${v}$.\n\nIl y a $${v}$ ${B} en tout.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}. Chaque ${b1} contient $${n}$ ${D} : $${n} \\times ${n} \\times ${n} = ${n}^3 = ${nb(v)}$.\n\nIl y a $${nb(v)}$ ${D} en tout.`,
              fautes: (k === 2 ? [{ a: String(n ** 3), m: `C'est le nombre ${de(D)}. Relis la question.` }, { a: String(2 * n), m: `Tu as additionné. Chacun des $${n}$ ${A} contient $${n}$ ${B}.` }] : [{ a: String(n * n), m: `C'est le nombre ${de(B)}. Dans chaque ${b1}, il y a encore $${n}$ ${D}.` }, { a: String(n * n * 2), m: 'Tu as pris deux produits au lieu de continuer à multiplier. Avance ligne par ligne.' }, { a: String(n + n * n + n ** 3), m: `Tu as tout ajouté. On demande seulement les ${D}.` }]).concat(n === 3 ? [] : [{ a: String(3 * n), m: 'Tu as additionné ce qui est dessiné. Le schéma ne détaille qu\'une petite partie de la situation.' }])
            });
          },
          () => { // somme ou différence de deux carrés
            const [a, b] = cherche(() => [rnd(5, 12), rnd(2, 9)], ([x, y]) => x - y > 2 && x - y !== 4 && x !== 2 * y), trou = rnd(0, 1), A = a * a, B = b * b, S = 116, h = S * b / a, v = trou ? A - B : A + B;
            const dit = trou ? `Carré bleu de côté ${a} m. À l'intérieur, un carré non colorié de côté ${b} m.` : `Deux carrés bleus posés côte à côte, de côtés ${a} m et ${b} m.`, x0 = (S - h) / 2;
            const s = trou ? `<path d="M0 0H${S}V${S}H0Z M${x0} ${x0}V${x0 + h}H${x0 + h}V${x0}Z" fill="${C.bleu}" fill-opacity="0.2" fill-rule="evenodd" stroke="${C.encre}" stroke-width="1.8"/>` + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + (h > 50 ? T(S / 2, x0 + h - 8, `${b} m`) : T(S / 2, x0 + h + 17, `${b} m`))
              : rect(0, 0, S, S, { fond: C.bleu }) + rect(S, S - h, h, h, { fond: C.bleu }) + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + cote([S, S], [S + h, S], `${b} m`, [S + h / 2, S / 2]);
            const st = trou ? pick([`Une place carrée de côté $${a}$ m contient un bassin carré de côté $${b}$ m. Le reste de la place est pavé. Quelle est l'aire de la **partie pavée**, en m² ?`, `Un jardin carré de côté $${a}$ m contient un potager carré de côté $${b}$ m. Le reste est en herbe. Quelle est l'aire de la **partie en herbe**, en m² ?`])
              : pick([`Une terrasse est faite de deux carrés, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** de la terrasse, en m² ?`, `On sème du gazon sur deux parcelles carrées, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** à semer, en m² ?`]);
            return exo({
              title: 'Une figure faite de deux carrés', skill: 'Calculer avec deux carrés',
              statement: `${st}${fig(dit, s)}`, answer: String(v),
              hint1: 'Calcule séparément l\'aire de chaque carré.', hint2: `Les deux aires sont $${a}^2$ et $${b}^2$, en m². ${trou ? 'Une partie du grand carré est enlevée.' : 'On réunit les deux carrés.'}`,
              solution: `Grand carré : $${a}^2 = ${A}$. Petit carré : $${b}^2 = ${B}$.\n\n$${A} ${trou ? '-' : '+'} ${B} = ${v}$ : l'aire cherchée est $${v}$ m².`,
              fautes: [{ a: String(trou ? (a - b) ** 2 : (a + b) ** 2), m: `C'est l'aire d'un seul carré, de côté $${trou ? a - b : a + b}$ m. Regarde la figure : est-ce bien sa forme ?` }, { a: String(trou ? A + B : A - B), m: trou ? 'Tu as ajouté les deux aires. Le petit carré est à l\'intérieur du grand.' : 'Tu as soustrait les deux aires. Ici, les deux carrés sont côte à côte.' }, { a: String(A), m: 'C\'est l\'aire du grand carré. Que faut-il faire du petit ?' }, { a: String(trou ? 4 * a - 4 * b : 4 * a + 4 * b), m: 'Tu as utilisé les périmètres. L\'aire d\'un carré est le côté multiplié par lui-même.' }, { a: String(trou ? 2 * a - 2 * b : 2 * a + 2 * b), m: 'Tu as multiplié chaque côté par $2$. Un carré, c\'est le nombre multiplié par lui-même.' }]
            });
          }
        ],
        3: [
          () => { // situation -> expression
            const i = rnd(0, 4), [n, k] = cherche(() => [rnd(3, 9), rnd(2, 6)], ([x, y]) => x !== y), x = (s) => `$${s}$`;
            const D = [
              { s: `On prépare $${k}$ plateaux. Sur chaque plateau, on range $${n}$ rangées de $${n}$ gâteaux. Quel calcul donne le nombre total de gâteaux ?`, b: `${k} \\times ${n}^2`, h: 'Combien de gâteaux y a-t-il sur un seul plateau ?', p: `Un plateau porte $${n}^2$ gâteaux. Il y a $${k}$ plateaux identiques : on multiplie par $${k}$.`,
                f: [[`(${k} \\times ${n})^2`, `Avec ces parenthèses, $${k}$ serait aussi élevé au carré. Les rangées d'un plateau ne comptent que $${n}$ gâteaux.`], [`${k} + ${n}^2`, 'Ce calcul ajoute quelques gâteaux à un seul plateau.'], [`${k}^2 \\times ${n}`, 'Le carré porte sur le mauvais nombre. Lequel est à la fois le nombre de rangées et la taille d\'une rangée ?']] },
              { s: `On remplit $${k}$ boîtes cubiques avec de petits cubes. Dans chaque boîte, on aligne $${n}$ petits cubes sur chaque arête. Quel calcul donne le nombre total de petits cubes ?`, b: `${k} \\times ${n}^3`, h: 'Combien de petits cubes y a-t-il dans une seule boîte ?', p: `Une boîte contient $${n}$ couches de $${n} \\times ${n}$ petits cubes, donc $${n}^3$. Il y a $${k}$ boîtes : on multiplie par $${k}$.`,
                f: [[`(${k} \\times ${n})^3`, `Avec ces parenthèses, on remplirait une seule boîte géante, avec $${k * n}$ petits cubes par arête.`], [`${k} \\times ${n}^2`, 'Ce calcul ne compte qu\'une couche dans chaque boîte.'], [`${k} + ${n}^3`, 'Ce calcul ajoute quelques petits cubes à une seule boîte.']] },
              { s: `Un carré a un côté de $${n}$ cm. On allonge tous ses côtés de $${k}$ cm pour obtenir un carré plus grand. Quel calcul donne l'aire du **grand** carré, en cm² ?`, b: `(${n} + ${k})^2`, h: 'Quelle est la longueur du côté du grand carré ?', p: `Le côté du grand carré mesure $${n} + ${k}$ cm. On élève toute cette somme au carré : il faut des parenthèses.`,
                f: [[`${n}^2 + ${k}^2`, 'Ce calcul donne l\'aire de deux carrés séparés. Fais un dessin : le grand carré contient aussi deux rectangles.'], [`${n}^2 + ${k}`, 'Ce calcul ajoute une longueur à une aire. C\'est le côté qui augmente.'], [`${n} + ${k}^2`, 'Sans parenthèses, le carré ne porte que sur le dernier nombre.']] },
              { s: `Dans une salle, des chaises forment un carré de $${n}$ rangées de $${n}$ chaises. On ajoute $${k}$ chaises contre le mur. Quel calcul donne le nombre total de chaises ?`, b: `${n}^2 + ${k}`, h: 'Combien de chaises forment le carré ?', p: `Le carré compte $${n}^2$ chaises. On en ajoute $${k}$ : l'addition se fait après le carré.`,
                f: [[`(${n} + ${k})^2`, `Avec ces parenthèses, il y aurait $${n + k}$ rangées de $${n + k}$ chaises.`], [`${n}^2 + ${k}^2`, 'Les chaises ajoutées ne forment pas un deuxième carré : combien y en a-t-il exactement ?'], [`2 \\times ${n} + ${k}`, `Il n'y a pas $2$ rangées de $${n}$ chaises : relis le nombre de rangées.`]] },
              { s: `Un carreleur pose deux carrés séparés : l'un a $${n}$ rangées de $${n}$ carreaux, l'autre a $${k}$ rangées de $${k}$ carreaux. Quel calcul donne le nombre total de carreaux ?`, b: `${n}^2 + ${k}^2`, h: 'Compte les carreaux de chaque carré séparément.', p: `Le premier carré compte $${n}^2$ carreaux, le deuxième $${k}^2$. On les ajoute.`,
                f: [[`(${n} + ${k})^2`, `Ce calcul donne un seul grand carré de $${n + k}$ rangées. Il compte trop de carreaux.`], [`2 \\times ${n} + 2 \\times ${k}`, 'Ce calcul compte deux rangées de chaque sorte. Relis le nombre de rangées de chaque carré.'], [`${n}^2 \\times ${k}^2`, 'On réunit deux quantités de carreaux : quelle opération faut-il ?']] }][i];
            return qcm({ title: 'Quelle expression pour cette situation ?', skill: 'Traduire une situation avec un carré ou un cube', statement: D.s, bon: x(D.b), faux: D.f.map(([e, m]) => [x(e), m]), hint1: D.h, hint2: 'L\'exposant ne porte que sur le nombre qu\'il touche. S\'il doit porter sur tout un calcul, il faut des parenthèses.', solution: `${D.p}\n\nLe calcul est ${x(D.b)}.` });
          },
          () => { // agrandir un carré
            const [n, k] = cherche(() => [rnd(3, 11), rnd(1, 3)], ([x, y]) => x + y <= 12 && x !== y), m = n + k, u = 170 / m, v = m * m - n * n;
            return exo({
              title: 'Agrandir un carré de carreaux', skill: 'Calculer une différence de deux carrés',
              statement: `Une mosaïque carrée a $${n}$ carreaux par côté (en bleu). On veut l'agrandir pour obtenir une mosaïque carrée de $${m}$ carreaux par côté. Combien de carreaux faut-il **ajouter** ?${fig(`Carré de ${m} rangées de ${m} carreaux. Dans un coin, ${n} rangées de ${n} carreaux sont en bleu. Les autres carreaux sont en orange.`, suite(m).map((i) => suite(m).map((j) => rect(j * u, i * u, u, u, { fond: i < n && j < n ? C.bleu : C.orange, w: 1.1 })).join('')).join(''))}`, answer: String(v),
              hint1: 'Combien de carreaux y a-t-il avant ? Combien y en aura-t-il après ?', hint2: `Avant, il y a $${n}^2 = ${n * n}$ carreaux. Après, il y en a $${m}^2$.`,
              solution: `Après : $${m}^2 = ${m * m}$ carreaux. Avant : $${n}^2 = ${n * n}$ carreaux.\n\n$${m * m} - ${n * n} = ${v}$ : il faut ajouter $${v}$ carreaux.`,
              fautes: [{ a: k === 2 ? '4' : [String(k * k), String(2 * k)], m: `Tu es parti de la différence $${m} - ${n}$. Cherche plutôt le nombre de carreaux de chaque mosaïque, puis soustrais.` }, { a: String(2 * k * n), m: 'Regarde le coin où les deux bandes orange se rencontrent : as-tu compté ses carreaux ?' }, { a: String(m * m), m: 'C\'est le nombre total de carreaux de la grande mosaïque. Certains sont déjà posés.' }, { a: String(2 * k * m), m: 'Les carreaux du coin orange sont dans les deux bandes : tu les as comptés deux fois.' }]
            });
          },
          () => { // le plus grand carré possible
            const [n, X] = cherche(() => { const a = rnd(4, 11); return [a, rnd(a * a + 2, a * a + 2 * a - 1)]; }, ([a, x]) => x - a * a !== a && x - a * a !== a + 1), reste = rnd(0, 1), R = X - n * n, M = (n + 1) ** 2 - X;
            const [obj, il, e] = pick([['chaises', 'elles', 'es'], ['jetons', 'ils', 's'], ['photos', 'elles', 'es'], ['pots de fleurs', 'ils', 's']]);
            return exo({
              title: 'Ranger en carré', skill: 'Placer un nombre entre deux carrés',
              statement: `On a $${X}$ ${obj}, à ranger en carré : autant de rangées que d'objets dans une rangée. ${reste ? `On forme le plus grand carré possible. Combien de ${obj} ne sont pas utilisé${e} ?` : `On veut utiliser **tous** les ${obj}. Combien faut-il en ajouter, au minimum, pour former un carré complet ?`}`.replace('**tous** les chaises', '**toutes** les chaises').replace('**tous** les photos', '**toutes** les photos'), answer: String(reste ? R : M),
              hint1: `Entre quels carrés qui se suivent le nombre $${X}$ se place-t-il ?`, hint2: reste ? `Le plus grand carré qui ne dépasse pas $${X}$ est $${n}^2 = ${n * n}$.` : `Le premier carré plus grand que $${X}$ est $${n + 1}^2 = ${(n + 1) ** 2}$.`,
              solution: `$${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) ** 2}$, donc $${n}^2 < ${X} < ${n + 1}^2$.\n\n${reste ? `Le plus grand carré possible a $${n}$ rangées. $${X} - ${n * n} = ${R}$ : il reste $${R}$ ${obj}.` : `Il faut au moins $${n + 1}$ rangées. $${(n + 1) ** 2} - ${X} = ${M}$ : il faut ajouter $${M}$ ${obj}.`}`,
              fautes: [{ a: String(reste ? M : R), m: reste ? 'C\'est ce qu\'il faudrait ajouter pour former le carré suivant. On demande ce qui reste.' : `C'est ce qui dépasse du plus grand carré possible. Ici, on veut tout utiliser : il faut un carré plus grand.` }, { a: [String(n), String(n + 1)], m: 'C\'est un nombre de rangées. Relis ce que l\'on demande.' }, { a: [String(n * n), String((n + 1) ** 2)], m: 'C\'est le nombre d\'objets d\'un carré complet. Relis ce que l\'on demande.' }]
            });
          }
        ],
        4: [
          () => { // programme remonté
            const f = rnd(0, 2), a = rnd(2, 5), b = rnd(2, 9), x = f === 2 ? rnd(2, 5) : f ? cherche(() => rnd(3, 10), (y) => y + b <= 12) : rnd(3, 12), n = f === 2 ? 3 : 2;
            const [E, R, S, F] = f === 1
              ? [[`Lui ajouter $${b}$.`, 'Élever le résultat au carré.', `Multiplier par $${a}$.`], a * (x + b) ** 2, [`Avant de multiplier par $${a}$, on avait $${a * (x + b) ** 2} \\div ${a} = ${(x + b) ** 2}$.`, `Le nombre positif dont le carré est $${(x + b) ** 2}$ est $${x + b}$.`, `Avant d'ajouter $${b}$, on avait $${x + b} - ${b} = ${x}$.`],
                [{ a: String(x + b), m: `C'est le nombre obtenu après la première étape. Il reste à défaire l'addition de $${b}$.` }, { a: String((x + b) ** 2), m: 'C\'est le nombre juste après le carré. Il reste deux étapes à défaire.' }, { a: rep((x + b) ** 2 / 2 - b), m: 'Pour défaire un carré, on ne divise pas par $2$ : on cherche le nombre qui, multiplié par lui-même, donne ce résultat.' }, { a: String(x + 2 * b), m: 'Pour défaire une addition, on soustrait.' }]]
              : [[`L'élever au ${n === 2 ? 'carré' : 'cube'}.`, `Multiplier le résultat par $${a}$.`, `Ajouter $${b}$.`], a * x ** n + b, [`Avant d'ajouter $${b}$, on avait $${a * x ** n + b} - ${b} = ${a * x ** n}$.`, `Avant de multiplier par $${a}$, on avait $${a * x ** n} \\div ${a} = ${x ** n}$.`, `Le nombre positif dont le ${n === 2 ? 'carré' : 'cube'} est $${x ** n}$ est $${x}$.`],
                [{ a: String(x ** n), m: `C'est le nombre juste après le ${n === 2 ? 'carré' : 'cube'}. Il reste une étape à défaire.` }, { a: rep(x ** n / n), m: `Pour défaire un ${n === 2 ? 'carré' : 'cube'}, on ne divise pas par $${n}$ : on cherche le nombre écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur.` }, { a: String(a * x ** n), m: 'Tu as défait la dernière étape. Il en reste deux.' }].filter((z) => /^\d+(,\d)?$/.test(z.a))];
            return exo({
              title: 'Remonter un programme avec un carré ou un cube', skill: 'Retrouver un nombre de départ',
              statement: `Voici un programme de calcul.\n\n- Choisir un nombre positif.\n${E.map((z) => `- ${z}`).join('\n')}\n\nOn obtient $${nb(R)}$. Quel nombre a-t-on choisi ?`, answer: String(x),
              hint1: 'Pars du résultat et défais les étapes, de la dernière à la première.', hint2: S[0],
              solution: `On remonte le programme à partir du résultat.\n\n${S.map((z, i) => `${i + 1}. ${z}`).join('\n')}\n\nLe nombre choisi est $${x}$. On vérifie : $${f === 1 ? `(${x} + ${b})^2 \\times ${a} = ${(x + b) ** 2} \\times ${a} = ${nb(R)}` : `${x}^${n} \\times ${a} + ${b} = ${x ** n} \\times ${a} + ${b} = ${nb(R)}`}$.`,
              fautes: F.filter((z, i) => z.a !== String(x) && F.findIndex((y) => y.a === z.a) === i)
            });
          },
          () => { // nombre mystère
            const som = (v) => [...String(v)].reduce((s, c) => s + Number(c), 0), carres = suite(13).map((i) => i * i);
            const [t, A, B, I] = cherche(() => {
              const r = rnd(3, 12), v = r * r, i = rnd(0, 4), a = 10 * rnd(1, 11) + 5, b = a + 10 * rnd(4, 8);
              const T0 = [[v % 2 ? 'Je suis impair.' : 'Je suis pair.', (z) => z % 2 === v % 2], [v % 3 ? 'Je ne suis pas un multiple de $3$.' : 'Je suis un multiple de $3$.', (z) => (z % 3 === 0) === (v % 3 === 0)], [`La somme de mes chiffres est $${som(v)}$.`, (z) => som(z) === som(v)], [`Mon chiffre des unités est $${v % 10}$.`, (z) => z % 10 === v % 10], [v % 5 ? 'Je ne suis pas un multiple de $5$.' : 'Je suis un multiple de $5$.', (z) => (z % 5 === 0) === (v % 5 === 0)]][i];
              return [v, a, b, T0];
            }, ([v, a, b, [, f]]) => { const E = carres.filter((c) => c > a && c < b); return b < 165 && E.includes(v) && E.length >= 3 && E.filter(f).length === 1; });
            const E = carres.filter((c) => c > A && c < B), autres = E.filter((c) => c !== t), r = Math.sqrt(t);
            return exo({
              title: 'Le nombre mystère', skill: 'Utiliser la liste des carrés avec d\'autres indices',
              statement: `Je suis le carré d'un nombre entier.\n\nJe suis compris entre $${A}$ et $${B}$.\n\n${I[0]}\n\nQuel nombre suis-je ?`, answer: String(t),
              hint1: `Écris tous les carrés compris entre $${A}$ et $${B}$.`, hint2: `Il y a $${E.length}$ carrés possibles : utilise le dernier indice pour choisir.`,
              solution: `Les carrés compris entre $${A}$ et $${B}$ sont ${E.map((c) => `$${c}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nUn seul convient au dernier indice (« ${I[0].replace(/\.$/, '')} ») : $${t} = ${r}^2$.\n\nLe nombre mystère est $${t}$.`,
              fautes: [{ a: autres.map(String), m: 'C\'est bien un carré de la bonne taille. Mais vérifie le dernier indice.' }, { a: String(r), m: 'C\'est le nombre que l\'on élève au carré. On demande le carré lui-même.' }, { a: carres.filter((c) => c > 9 && !E.includes(c) && c !== r).map(String), m: `C'est bien un carré, mais est-il compris entre $${A}$ et $${B}$ ?` }, { a: suite(B - A - 1).map((i) => A + 1 + i).filter((c) => I[1](c) && !carres.includes(c)).map(String), m: 'Ce nombre est entre les deux bornes et convient au dernier indice. Mais est-ce le carré d\'un nombre entier ?' }].filter((z) => z.a.length)
            });
          },
          () => { // cube peint
            const n = rnd(4, 7), i = n - 2, k = rnd(0, 2), p = prenom(), v = [i ** 3, n ** 3 - i ** 3, 6 * i * i][k];
            const Q = ['n\'ont **aucune** face peinte', 'ont **au moins une** face peinte', 'ont **exactement une** face peinte'][k], int = `$${n} - 2 = ${i}$`;
            return exo({
              title: 'Le grand cube peint', skill: 'Dénombrer avec des carrés et des cubes',
              statement: `${p.nom} assemble de petits cubes blancs pour former un grand cube plein, avec $${n}$ petits cubes par arête. ${p.il === 'elle' ? 'Elle' : 'Il'} peint les six faces du grand cube, puis le démonte.${fig(`Grand cube formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`, cube(n, 128 / n, C.orange))}Combien de petits cubes ${Q} ?`, answer: String(v),
              hint1: ['Imagine qu\'on enlève toute la couche extérieure. Que reste-t-il ?', 'Compte plutôt les petits cubes qui n\'ont aucune face peinte, puis retire-les du total.', 'Sur une face du grand cube, lesquels ne touchent aucune arête ?'][k],
              hint2: [`Le bloc intérieur est un cube : on enlève un petit cube à chaque bout, il en reste ${int} par arête.`, `Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Le bloc intérieur a ${int} petits cubes par arête.`, `Sur une face, ils forment un carré de ${int} petits cubes de côté.`][k],
              solution: [`On enlève la couche peinte : un petit cube à chaque bout d'une arête. Le bloc intérieur est un cube de ${int} petits cubes par arête.\n\n$${i}^3 = ${i ** 3}$ : $${v}$ petits cubes n'ont aucune face peinte.`,
                `Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Ceux qui n'ont aucune face peinte forment un cube intérieur de ${int} par arête : $${i}^3 = ${i ** 3}$.\n\n$${n ** 3} - ${i ** 3} = ${v}$ : $${v}$ petits cubes ont au moins une face peinte.`,
                `Un petit cube a une seule face peinte s'il est sur une face, sans toucher une arête du grand cube. Sur chaque face, ils forment un carré de ${int} de côté : $${i}^2 = ${i * i}$.\n\nIl y a six faces : $6 \\times ${i * i} = ${v}$ petits cubes ont exactement une face peinte.`][k],
              fautes: [{ a: String(n ** 3), m: 'C\'est le nombre total de petits cubes. Relis la question.' }, { a: String(6 * n * n), m: 'C\'est le nombre de petits carrés peints. Un petit cube placé au bord en a plusieurs.' }, { a: String(i ** 3), m: 'C\'est le nombre de petits cubes du bloc intérieur, sans peinture. Relis la question.' }, { a: String(n ** 3 - i ** 3), m: 'C\'est le nombre de petits cubes qui ont de la peinture, sur une ou plusieurs faces. Relis la question.' }, { a: String(6 * i * i), m: 'C\'est le nombre de petits cubes peints sur une seule face. Relis la question.' }, { a: String((n - 1) ** 3), m: 'La peinture touche les **deux** bouts de chaque arête, pas un seul.' }, { a: String(i * i), m: 'Tu as calculé un carré : c\'est une seule couche, ou une seule face. Continue le calcul.' }].filter((z, j, l) => z.a !== String(v) && l.findIndex((y) => y.a === z.a) === j)
            });
          },
          () => { // doubler, puis remonter le temps
            const k = rnd(1, 3), D = cherche(() => rnd(10, 40), (d) => d % 8 !== 0 || k === 0), part = ['', 'la moitié', 'un quart', 'un huitième'][k], c = pick([['Des nénuphars envahissent un étang', 'Chaque jour, la surface couverte **double**', 'jours', 'l\'étang est entièrement couvert', 'jour', 'de l\'étang'], ['Des bactéries se développent dans un bocal', 'Chaque heure, la place occupée **double**', 'heures', 'le bocal est plein', 'heure', 'du bocal'], ['Une algue recouvre la vitre d\'un aquarium', 'Chaque semaine, la surface couverte **double**', 'semaines', 'la vitre est entièrement couverte', 'semaine', 'de la vitre']]);
            const v = D - k, F = D / 2 ** k, u = c[2], un = c[4], e = un === 'jour' ? '' : 'e', L0 = suite(k).map((i) => `- ${i ? `$${i + 1}$ ${u} plus tôt` : `un${e} ${un} plus tôt`} : ${['la moitié', 'un quart', 'un huitième'][i]} ;`).join('\n').replace(/ ;$/, '.');
            return exo({
              title: 'La surface qui double', skill: 'Raisonner sur une quantité qui double',
              statement: `${c[0]}. ${c[1]}. Au bout de $${D}$ ${u}, ${c[3]}. Au bout de combien ${/^h/.test(u) ? 'd\'' : 'de '}${u} ${part} ${c[5]} était-${k === 1 ? 'elle' : 'il'} ${c[3].includes('plein') ? 'occupé' : 'couvert'}${k === 1 ? 'e' : ''} ?`, answer: String(v),
              hint1: `Pars de la fin et recule d'un${e} ${un} : quelle part était couverte ou occupée ?`, hint2: `Un${e} ${un} avant la fin, c'était la moitié. Et l${e ? 'a précédente' : 'e précédent'} ?`,
              solution: `La quantité double, donc on la divise par $2$ chaque fois qu'on recule d'un${e} ${un}.\n\n${L0}\n\n$${D} - ${k} = ${v}$ : c'était au bout de $${v}$ ${u}.`,
              fautes: [{ a: Number.isInteger(F) ? String(F) : rep(F), m: `Tu as partagé la durée. Mais la croissance n'est pas régulière : la quantité double d'un${e} ${un} à l'autre.` }, ...(k > 1 ? [{ a: String(D - 2 ** k), m: `Tu as retiré $${2 ** k}$. Recule pas à pas : que devient la part chaque fois que l'on recule d'un${e} ${un} ?` }] : []), { a: [D - 3, D - 2, D - 1].filter((z) => z !== v && (k === 1 || z !== D - 2 ** k)).map(String), m: 'L\'idée de reculer est bonne. Reprends étape par étape, à partir de la fin, en écrivant la part à chaque fois.' }, { a: String(D + 1), m: 'Ce moment vient après la fin. La part demandée est plus petite que le tout : était-ce avant ou après ?' }]
            });
          }
        ]
      };
    }
  });
})();

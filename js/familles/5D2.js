/**
 * 5D2 (5e, Probabilités) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * L'événement contraire est au programme de 4e : ici, on compte les issues, sans formule. Recalcul indépendant : scripts/tests/familles/5D2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenoms, nb, frac, fr, liste, pl, rep, IRR, exo, qcm, ordre, multi, tableau } = G.atelier;
  const { C, fig, L, T, rect, point, polygone } = G.atelierFigures;
  const suite = (n) => [...Array(n).keys()];
  const quo = (n, d) => (G.gcd(n, d) > 1 ? `${frac(n, d)} = ${fr(n, d)}` : frac(n, d));

  // --------------------------------------------------------------- messages repris par plusieurs exercices
  const AUTRES = 'C\'est la probabilité de tout ce qui **ne convient pas**. Relis bien l\'événement demandé.';
  const RESTE = 'Tu as divisé par le nombre d\'issues qui ne conviennent pas. En bas de la fraction, on compte **toutes** les issues.';
  const NOMBRE = 'C\'est un nombre d\'issues favorables. Pour une probabilité, il faut encore le comparer au total des issues.';
  const COULEURS = 'As-tu compté les couleurs ? Elles ne sont pas toutes aussi nombreuses : compte plutôt les objets.';
  const MOITIE = 'Est-ce une chance sur deux parce qu\'il y a deux résultats possibles ? Compte plutôt les issues favorables et le total.';
  /** Une réponse fausse, un seul message : le premier ; jamais la bonne réponse */
  const uniques = (F, bonne) => { const vus = [String(bonne)]; return F.map(({ a, m }) => ({ m, a: [].concat(a).map(String).filter((x) => !vus.includes(x) && vus.push(x)) })).filter((l) => l.a.length); };
  const COPIE = 'Ce nombre vient du travail à corriger. Trouve la première ligne fausse, puis refais les calculs à partir d\'elle.';

  // --------------------------------------------------------------- événements sur des numéros de 1 à n : [phrase, condition]
  const evenements = (n) => [
    ['un nombre pair', (x) => x % 2 === 0], ['un nombre impair', (x) => x % 2 === 1],
    ...[3, 4, 5].map((m) => [`un multiple de $${m}$`, (x) => x % m === 0]),
    [`un diviseur de $${n}$`, (x) => n % x === 0],
    ...suite(n - 4).map((i) => i + 2).flatMap((s) => [
      [`un nombre strictement supérieur à $${s}$`, (x) => x > s], [`un nombre supérieur ou égal à $${s}$`, (x) => x >= s],
      [`un nombre strictement inférieur à $${s + 1}$`, (x) => x < s + 1], [`un nombre inférieur ou égal à $${s}$`, (x) => x <= s],
      [`un nombre pair **et** strictement supérieur à $${s}$`, (x) => x % 2 === 0 && x > s], [`un nombre impair **et** strictement inférieur à $${s + 2}$`, (x) => x % 2 === 1 && x < s + 2]])
  ].map(([t, f]) => ({ t, n: suite(n).map((i) => i + 1).filter(f) })).filter((e) => e.n.length > 1 && e.n.length < n);
  const num = (l) => liste(l.map((x) => `$${x}$`));
  /** Un choix de QCM s'affiche sans mise en gras */
  const net = (t) => t.split('**').join('');
  const choix = (e) => `Obtenir ${net(e.t)}`;

  // --------------------------------------------------------------- roue à secteurs inégaux, bord gradué
  const TEINTE = { rouge: C.rouge, bleu: C.bleu, vert: C.vert, orange: C.orange };
  const bord = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  const roue = (n, parts) => {
    let t = 0;
    const S = parts.map(([c, k]) => { const de = t, a = 360 * k / n, M = bord(k === 1 ? 62 : 54, de + a / 2); t += a; return polygone([[0, 0], ...suite(6 * k + 1).map((i) => bord(86, de + a * i / (6 * k)))], { fond: TEINTE[c], f: 0.3, w: 1.6 }) + T(M[0], M[1] + 5, c); }).join('');
    return fig(`Roue dont le bord est partagé en ${n} parts égales par de petits traits. Dans le sens des aiguilles d'une montre : ${parts.map(([c, k]) => `${c}, ${k} ${pl(k, 'part')}`).join(' ; ')}.`,
      S + suite(n).map((i) => { const A = bord(78, 360 * i / n), B = bord(94, 360 * i / n); return L(A[0], A[1], B[0], B[1], { w: 2 }); }).join('') + polygone([[0, -96], [-7, -112], [7, -112]], { fond: C.encre, f: 1, w: 1 }));
  };

  // --------------------------------------------------------------- expériences où les issues citées ont, ou non, la même chance
  const EGALES = [
    () => { const n = pick([6, 8, 10, 12]); return [`On lance un dé équilibré à $${n}$ faces. Issues : les nombres de $1$ à $${n}$.`, 'Le dé est équilibré, et chaque nombre est écrit sur une seule face.']; },
    () => [`On tire un carton parmi les lettres du mot ${pick(['MARDI', 'JUIN', 'TABLE', 'CRAYON', 'NUAGE'])}. Issues : les lettres.`, 'Dans ce mot, chaque lettre est écrite sur un seul carton.'],
    () => [`On fait tourner une roue à $${rnd(4, 8)}$ secteurs égaux, chacun d'une couleur différente. Issues : les couleurs.`, 'Chaque couleur occupe un seul secteur, et les secteurs sont égaux.'],
    () => { const k = rnd(3, 9); return [`On tire une bille dans un sac de $${k}$ billes rouges et $${k}$ billes bleues. Issues : rouge, bleu.`, 'Il y a autant de billes de chaque couleur.']; },
    () => [`On tire au sort un papier parmi ceux des $${rnd(22, 29)}$ élèves d'une classe. Issues : les élèves.`, 'Chaque élève a un seul papier dans la boîte.']
  ];
  const INEGALES = [
    () => { const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => Math.abs(x - y) > 1); return [`On tire une bille dans un sac de $${a}$ billes rouges et $${b}$ billes bleues. Issues : rouge, bleu.`, `Compte les billes : il y en a $${a}$ d'une couleur et $${b}$ de l'autre. Une couleur sort donc plus souvent.`]; },
    () => { const [m, l] = pick([['BANANE', 'le A'], ['CERISE', 'le E'], ['TOMATE', 'le T'], ['ANANAS', 'le A'], ['CAROTTE', 'le T']]); return [`On tire un carton parmi les lettres du mot ${m}. Issues : les lettres.`, `Ce sont les cartons qui ont la même chance. Certaines lettres, comme ${l}, sont écrites sur plusieurs cartons.`]; },
    () => { const c = pick(['rouge', 'verte', 'bleue']); return [`On fait tourner une roue dont une moitié est ${c}, un quart est jaune et un quart est noir. Issues : les couleurs.`, 'Les secteurs de cette roue n\'ont pas la même taille : la flèche s\'arrête plus souvent sur le plus grand.']; },
    () => { const f = rnd(1, 6); return [`On lance un dé équilibré à $6$ faces. Issues : « $${f}$ », « un autre nombre ».`, `Il y a bien deux issues citées. Mais combien de faces du dé correspondent à « un autre nombre » ?`, `« Un autre nombre » correspond à cinq faces sur six : cette issue sort bien plus souvent que « $${f}$ ».`]; },
    () => pick([['On lance un bouchon de bouteille. Issues : « à plat », « sur le côté ».', 'Un bouchon n\'a pas la même forme de tous les côtés. Rien ne permet de supposer que ces deux issues ont la même chance.'], ['On lance une chaussure. Issues : « sur la semelle », « sur le côté », « à l\'envers ».', 'Une chaussure n\'est pas symétrique. Rien ne permet de supposer que ces trois issues ont la même chance.']])
  ];

  // --------------------------------------------------------------- événements connus, du moins probable au plus probable
  const RANGS = [
    () => pick(['Obtenir $7$ avec un dé à six faces', 'Tirer une boule verte dans un sac qui n\'a que des boules rouges']),
    () => 'Obtenir dix fois de suite $1$ avec un dé équilibré',
    () => { const n = pick([20, 25, 30]); return `Tirer la seule boule gagnante d'un sac de $${n}$ boules`; },
    () => `Obtenir $${rnd(1, 6)}$ avec un dé équilibré à six faces`,
    () => { const [a, n] = pick([[1, 3], [2, 5], [3, 8]]); return `Gagner avec une roue de $${n}$ secteurs égaux, dont $${a}$ ${pl(a, 'gagnant')}`; },
    () => 'Obtenir pile avec une pièce équilibrée',
    () => { const n = pick([8, 10, 12]); return `Ne pas obtenir $1$ avec un dé équilibré à $${n}$ faces`; },
    () => 'Ne pas avoir la bonne combinaison au loto',
    () => 'Obtenir un nombre plus petit que $10$ avec un dé à six faces'
  ];

  /** Erreurs reconnues, type par type ; deux erreurs peuvent encore donner la même réponse */
  const erreurs = (q, o) => {
    const s = q.statement, N = o.nombres(s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ')), x = (n, d) => o.fraction(n, d), dec = (v) => o.decimal(v, 6), t = q.title;
    const mots = (q.options || []).filter((c, i) => i !== q.correctIndex), val = (c) => { const [, a, b] = c.match(/(\d+)\D+(\d+)/); return a / b; };
    if (/^Lancer d'un dé à|^Tirage d'une carte/.test(t)) {
      const n = N[0], f = Math.round(val(q.options[q.correctIndex]) * n), de = /dé/.test(t), nom = de ? 'faces' : 'cartes', borne = /strictement|ou égal/.test(s), M = [
        [(n - f) / n, `C'est la part des ${nom} qui **ne conviennent pas**. Relis l'événement demandé.`],
        [f / (n - f), RESTE],
        [1 / n, `C'est la probabilité d'obtenir une ${nom.slice(0, -1)} précise. Combien de ${nom} conviennent ici ?`],
        ...(borne ? [[(f + 1) / n, 'Écris la liste des faces qui conviennent. « Strictement » : le nombre cité ne compte pas. « Ou égal » : il compte.'], [(f - 1) / n, 'Écris la liste des faces qui conviennent. « Strictement » : le nombre cité ne compte pas. « Ou égal » : il compte.']] : [[(f + 1) / n, `Écris la liste des ${nom} qui conviennent, sans en ajouter, puis recompte-la.`]]),
        ...(de ? [] : [[f / (84 - n), `Ce résultat correspond à un jeu de $${84 - n}$ cartes. Combien de cartes y a-t-il dans celui-ci ?`], [1 / 4, 'C\'est la part d\'une seule des quatre couleurs : cœur, carreau, pique ou trèfle. Compte les cartes qui conviennent.'], [1 / 2, 'C\'est la part de la moitié du jeu, par exemple des cartes rouges. Compte les cartes qui conviennent.'], [1 / 13, `Compte les cartes qui conviennent parmi les $${n}$ cartes du jeu, puis simplifie la fraction.`]])
      ];
      return mots.map((c) => ({ a: c, m: (M.find((l) => Math.abs(l[0] - val(c)) < 1e-9) || [])[1] || (de && 'Combien de faces conviennent ? Combien de faces le dé a-t-il en tout ? Écris la fraction avec ces deux nombres.') })).filter((l) => l.m);
    }
    switch (t) {
      case 'Placer un événement sur l\'échelle des probabilités': {
        const M = { Impossible: '« Impossible » veut dire qu\'aucune issue ne convient. Cherche s\'il y en a au moins une.', Certain: '« Certain » veut dire que toutes les issues conviennent. En vois-tu une qui ne convient pas ?', 'Une chance sur deux': '« Une chance sur deux » veut dire que la moitié des issues conviennent. Compte-les, puis compare au total.', 'Peu probable': '« Peu probable » veut dire que quelques issues conviennent, mais bien moins de la moitié. Compte-les.', 'Très probable': '« Très probable » veut dire que presque toutes les issues conviennent, mais pas toutes. Compte-les.' };
        return mots.filter((c) => M[c]).map((c) => ({ a: c, m: M[c] }));
      }
      case 'Comparer deux probabilités': {
        const [n, a, m, b] = N, plus = a > b ? 'Le sac A' : a < b ? 'Le sac B' : '';
        return mots.map((c) => ({ a: c, m: /deux/.test(c) ? 'Les deux fractions sont-elles vraiment égales ? Écris-les avec le même dénominateur, ou en écriture décimale.' : c === plus ? 'Ce sac a le plus de boules rouges, mais ce n\'est pas ce nombre qui compte. Compare la **part** de rouges dans chaque sac.' : 'Écris la fraction de boules rouges dans chaque sac, puis compare ces deux fractions avec le même dénominateur.' }));
      }
      case 'Comparer les chances de deux joueurs':
        return mots.map((c) => ({ a: c, m: /deux/.test(c) ? 'Écris la liste des numéros gagnants de chaque joueur. Les deux listes ont-elles vraiment la même longueur ?' : 'Écris la liste des numéros gagnants de chaque joueur, puis compte-les. Attention à « strictement supérieur ».' }));
      case 'Compter les issues d\'une expérience': {
        const mot = (s.match(/mot \*\*([A-Z]+)\*\*/) || [])[1];
        return [mot && { a: String(new Set(mot).size), m: 'As-tu compté chaque lettre une seule fois ? Deux cartons qui portent la même lettre restent deux cartons.' }, /ticket/.test(s) && { a: String(N[1] - N[0]), m: 'C\'est la différence des deux numéros du bout. Essaie avec les tickets de $1$ à $3$ : la différence donne-t-elle le nombre de tickets ?' }, /ticket/.test(s) && { a: String(N[1]), m: 'Les numéros ne commencent pas à $1$. Compte seulement les tickets de la boîte.' }, { a: ['1', x(1, +q.answer)], m: 'On ne demande pas une probabilité, mais le nombre de résultats possibles de l\'expérience.' }].filter(Boolean);
      }
      case 'Fréquence dans une expérience répétée': {
        const [n, e] = N;
        return [{ a: String(e), m: 'C\'est l\'effectif : le nombre de fois où l\'issue est arrivée. Divise-le par le nombre total de lancers.' }, { a: dec((n - e) / n), m: 'C\'est la fréquence des autres lancers, ceux où l\'objet n\'est pas tombé sur le côté.' }, ...(n !== 100 ? [{ a: dec(e / 100), m: `Tu as divisé par $100$. Combien de lancers a-t-on faits ici ?` }] : [])];
      }
      case 'Roue équilibrée : probabilité de gagner': case 'Roue équilibrée : probabilité de perdre': {
        const l = s.match(/égaux : ([GP ]+)\./)[1].split(' '), n = l.length, f = l.filter((c) => c === (/perdre/.test(t) ? 'P' : 'G')).length;
        return [{ a: '1/2', m: MOITIE }, { a: x(n - f, n), m: `C'est la probabilité de ${/perdre/.test(t) ? 'gagner' : 'perdre'}. Relis la question.` }, { a: x(f, n - f), m: 'Tu as comparé les secteurs $G$ et les secteurs $P$ entre eux. En bas de la fraction, on compte **tous** les secteurs.' }, { a: String(f), m: NOMBRE }, { a: x(1, n), m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs conviennent ?' }];
      }
      case 'Probabilité dans une urne': case 'Urne : probabilité de « ne pas obtenir »': {
        const [r, b, v] = N, n = r + b + v, non = /ne pas/.test(t), f = non ? b + v : b;
        return non ? [{ a: x(r, n), m: 'C\'est la probabilité d\'obtenir une boule rouge. Quelles boules ne sont **pas** rouges ?' }, { a: String(f), m: NOMBRE }, { a: x(f, r), m: RESTE }, { a: [x(b, n), x(v, n)], m: 'Tu n\'as compté qu\'une seule couleur. Deux couleurs conviennent.' }, { a: '2/3', m: COULEURS }]
          : [{ a: '1/3', m: COULEURS }, { a: x(b, r + v), m: RESTE }, { a: x(r + v, n), m: AUTRES }, { a: [x(r, n), x(v, n)], m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: String(b), m: NOMBRE }];
      }
      case 'Événement certain ou impossible': case 'Événement certain': case 'Événement impossible': case 'Événement certain et impossible': {
        const n = N[0];
        return [...(String(q.answer) === '1' ? [{ a: '0', m: '$0$, c\'est pour un événement qui ne se réalise **jamais**. Est-ce le cas ici ?' }] : [{ a: '1', m: '$1$, c\'est pour un événement qui se réalise **toujours**. Est-ce le cas ici ?' }]), { a: ['1/2'], m: '$\\dfrac{1}{2}$, c\'est une chance sur deux. Écris la liste des issues qui réalisent l\'événement.' }, ...(n > 2 ? [{ a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces réalisent l\'événement ?' }, { a: String(n), m: 'C\'est le nombre de faces du dé. Une probabilité est toujours comprise entre $0$ et $1$.' }] : [])];
      }
      case 'Compléter un tableau d\'effectifs': {
        const n = N[0], E = N.slice(1, 3), v = n - E[0] - E[1];
        return [{ a: String(v), m: `C'est l'effectif effacé. Pour la fréquence, divise-le par le nombre total de tours, $${n}$.` }, { a: E.map((e) => dec(e / n)), m: 'C\'est la fréquence d\'une autre couleur. Relis la couleur demandée.' }, { a: dec((n - v) / n), m: 'C\'est la fréquence des deux autres couleurs ensemble. Retrouve d\'abord l\'effectif effacé.' }];
      }
      case 'Lister les issues favorables': {
        const n = N[0], k = +s.match(/multiple de \$(\d+)\$/)[1], u = +s.match(/supérieur à \$(\d+)\$/)[1];
        return [...(u % k === 0 ? [{ a: String(Math.floor(n / k) - u / k + 1), m: `Le numéro $${u}$ est-il dans ta liste ? « Strictement supérieur » veut dire plus grand, pas égal.` }] : []), { a: String(Math.floor(n / k)), m: 'Tu as compté tous les multiples. Il faut aussi que la seconde condition soit vraie : « **et** », ce sont les deux à la fois.' }, { a: String(n - u), m: 'Tu as utilisé seulement la seconde condition. Garde aussi la première : le numéro doit être un multiple.' }];
      }
      case 'Trouver l\'erreur : issues possibles': return [{ a: ['1', '2', '3'], m: 'Reprends chaque ligne dans l\'ordre et refais le raisonnement toi-même. Tout ce qui précède la première ligne fausse doit être juste.' }];
      case 'Corriger l\'erreur : issues possibles': {
        const [r, b] = N, F = o.fractions(s), [u, v] = F[F.length - 1];
        return [{ a: [x(u, v)], m: COPIE }, { a: x(b, r + b), m: 'C\'est la probabilité d\'obtenir une boule verte. On demande une rouge.' }, ...(u * b !== v * r ? [{ a: x(r, b), m: RESTE }] : []), ...(2 * u !== v ? [{ a: '1/2', m: COULEURS }] : [])];
      }
      case 'Probabilité en pourcentage sur 20 boules (5ème)': case 'Probabilité en pourcentage dans une urne (5ème)': {
        const [f, g] = N, n = f + g;
        return [{ a: String(100 * g / n), m: 'C\'est le pourcentage de l\'autre couleur. Relis la couleur demandée.' }, { a: String(f), m: 'C\'est le nombre d\'objets qui conviennent. Pour un pourcentage, cherche combien il y en aurait sur $100$.' }, ...(n !== 10 ? [{ a: String(10 * f), m: 'Tu as multiplié par $10$. Par combien faut-il multiplier le nombre total d\'objets pour arriver à $100$ ?' }] : []), { a: [dec(f / n), x(f, n)], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }];
      }
      case 'Probabilité : lettres d\'un mot': {
        const w = s.match(/\*\*([A-Z]+)\*\*/)[1], l = (s.match(/la lettre ([A-Z]) \?/) || [])[1], v = [...w].filter((c) => (l ? c === l : 'AEIOUY'.includes(c) !== /obtenir une consonne/.test(s))), n = w.length, k = v.length, d = new Set(w).size, e = new Set(v).size;
        return [{ a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: RESTE }, ...(d < n ? [{ a: [x(e, d), x(e, n), x(k, d)], m: 'As-tu compté une lettre répétée une seule fois ? Chaque carton compte, même si deux cartons portent la même lettre.' }] : []), { a: String(k), m: NOMBRE }];
      }
      case 'Roue de loterie à 8 secteurs (5ème)': {
        if (/ : /.test(s)) {
          const c = s.match(/un secteur (\S+) \?/)[1], E = N.slice(1, /perdant/.test(c) ? 2 : 4), f = /perdant/.test(c) ? 8 - E[0] : E[{ rouge: 0, bleu: 1, vert: 2 }[c]];
          return [...(E.length > 1 ? [{ a: '1/3', m: COULEURS }, { a: E.map((e) => x(e, 8)).filter((e) => e !== x(f, 8)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }] : [{ a: '1/2', m: MOITIE }]), { a: x(8 - f, 8), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, 8 - f), m: RESTE }, { a: '1/8', m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs conviennent ?' }];
        }
        const f = N[1];
        return [{ a: '1/2', m: MOITIE }, { a: x(8 - f, 8), m: AUTRES }, { a: x(f, 8 - f), m: RESTE }, { a: '1/8', m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs sont gagnants ?' }];
      }
      case 'Tirage d\'un nombre premier de 1 à 5 (5ème)': {
        const j = [1, 2, 3, 4, 5], bis = [...s.matchAll(/numéro \$(\d)\$/g)].map((m) => +m[1]), P = [2, 3, 5], non = /n'est pas premier/.test(s), imp = /impair/.test(s);
        if (/deux autres/.test(s)) bis.push(bis[0]);
        j.push(...bis);
        const n = j.length, c = (f) => j.filter(f).length, f = c((v) => P.includes(v) !== non && (!imp || v % 2 === 1));
        return [...(imp ? [{ a: [x(c((v) => P.includes(v) !== non), n), x(c((v) => v % 2 === 1), n)], m: `Deux conditions à la fois : le numéro doit être impair **et** ${non ? 'ne pas être premier' : 'premier'}. Écris d'abord les diviseurs de chaque numéro.` }] : []), { a: x(c((v) => (P.includes(v) || v === 1) !== non && (!imp || v % 2 === 1)), n), m: 'As-tu compté le $1$ parmi les nombres premiers ? Il n\'a qu\'un seul diviseur, donc il n\'est pas premier.' }, { a: x(n - f, n), m: AUTRES }, { a: [x(f, 5), x([1, 2, 3, 4, 5].filter((v) => P.includes(v) !== non && (!imp || v % 2 === 1)).length, 5)], m: 'Combien y a-t-il de jetons en tout ? Relis ce qu\'on ajoute dans l\'urne.' }, { a: x(f, n - f), m: RESTE }];
      }
      case 'Nombre choisi entre deux bornes': {
        const [a, b] = N, m = +s.match(/multiple de \$(\d+)\$/)[1], n = b - a + 1, f = Math.floor(b / m) - Math.floor((a - 1) / m);
        return [{ a: x(1, m), m: `Un nombre sur $${m}$ est un multiple de $${m}$, mais ce n'est exact que sur certains intervalles. Écris la liste et compte.` }, { a: x(f, b - a), m: `Combien y a-t-il de nombres possibles ? En calculant seulement $${b} - ${a}$, on oublie une des deux bornes.` }, { a: [x(f, b), x(Math.floor(b / m), b)], m: `Les nombres possibles commencent à $${a}$, pas à $1$. Compte seulement ceux-là.` }, { a: x(Math.floor(b / m), n), m: `As-tu compté des multiples plus petits que $${a}$ ? Ils ne font pas partie des nombres possibles.` }, { a: String(f), m: NOMBRE }];
      }
      case 'Tombola : compter les billets perdants': {
        const [n, g] = N, p = 100 * g / n;
        return /pourcentage/.test(s) ? [{ a: String(p), m: 'C\'est le pourcentage de billets gagnants. On demande les perdants.' }, { a: String(n - g), m: 'C\'est le nombre de billets perdants. Compare-le au nombre total, puis écris le résultat sur $100$.' }] : [{ a: x(g, n), m: 'C\'est la probabilité que le billet soit gagnant. On demande un billet perdant.' }, { a: String(n - g), m: NOMBRE }, { a: [x(g, n - g), x(n - g, g)], m: 'Tu as comparé les gagnants et les perdants entre eux. En bas de la fraction, il faut **tous** les billets.' }];
      }
      case 'Roue de loterie : compter les secteurs': case 'Compter les issues d\'une roue de loterie': {
        const [n, r, b] = N, v = n - r - b;
        return [{ a: '1/3', m: COULEURS }, { a: x(r + b, n), m: 'C\'est la probabilité d\'obtenir rouge ou bleu. On demande un secteur vert.' }, { a: [x(r, n), x(b, n)], m: 'C\'est la probabilité d\'une autre couleur. Cherche d\'abord combien de secteurs sont verts.' }, { a: String(v), m: NOMBRE }, { a: x(v, r + b), m: RESTE }];
      }
      case 'Prévoir un effectif à partir d\'une probabilité': {
        const [a, b, n] = N, p = n * b / a;
        return [...(b > 1 ? [{ a: dec(n / a), m: `C'est la part d'un seul des $${a}$ cas possibles. Combien de cas conviennent ?` }] : []), { a: dec(n - p), m: 'C\'est le nombre de fois où l\'événement ne se produit pas. Relis ce que l\'on demande.' }, { a: x(b, a), m: 'C\'est la probabilité à chaque essai. On demande un nombre de fois : prends cette part du nombre total d\'essais.' }, { a: dec(n * b), m: 'L\'événement se produirait à chaque essai, ou même plus souvent. Pense à partager le nombre d\'essais en parts égales.' }];
      }
      case 'Défi : combien de boules ajouter ?': {
        const [r, b] = N, deux = /dfrac\{2\}\{3\}|frac\{2\}\{3\}/.test(s), f = deux ? 2 * b : b;
        return [{ a: String(f), m: 'C\'est le nombre total de boules rouges qu\'il faut avoir. Combien y en a-t-il déjà dans le sac ?' }, ...(deux ? [{ a: String(b - r), m: 'Avec cet ajout, il y a autant de rouges que de bleues : la probabilité est $\\dfrac{1}{2}$. On veut plus.' }] : []), { a: String(r + b), m: 'C\'est le nombre de boules au départ. Combien de rouges faut-il pour la probabilité voulue ?' }];
      }
      case 'Défi : retrouver le nombre total': {
        const f = N[0], [[a, d]] = o.fractions(s), n = f * d / a;
        return [{ a: String(n - f), m: 'C\'est le nombre de jetons noirs. On demande le nombre **total** de jetons.' }, { a: dec(f * a / d), m: 'Tu as pris une fraction des jetons jaunes. Ce sont les jaunes qui sont une fraction du total.' }, ...(a > 1 ? [{ a: String(f * d), m: `Tu as multiplié par $${d}$. Mais $${f}$ jetons, cela représente $${a}$ parts, pas une seule.` }] : []), { a: String(f + d - a), m: 'Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, il faut **multiplier** en haut et en bas.' }];
      }
      case 'Défi : estimer le contenu d\'une urne': {
        const [n, e, r] = N, v = r * n / e;
        return [{ a: String(n - Math.round(v)), m: 'C\'est plutôt le nombre de boules noires. On demande les rouges.' }, { a: dec(v), m: 'Le calcul est bon, mais un nombre de boules est un entier : choisis le plus proche.' }, { a: dec(r / e), m: `C'est la fréquence des rouges. Il reste à la rapporter aux $${n}$ boules de l'urne.` }, { a: String(n / 2), m: 'Est-ce la moitié parce qu\'il y a deux couleurs ? Sers-toi du nombre de rouges obtenues.' }];
      }
      case 'Défi : événement « ou »': case 'Défi : événement « et »': {
        const n = N[0], [, a, b] = s.match(/multiple de \$(\d+)\$[\s\S]*multiple de \$(\d+)\$/).map(Number), A = Math.floor(n / a), B = Math.floor(n / b), I = suite(n).filter((i) => (i + 1) % a === 0 && (i + 1) % b === 0).length, ou = /« ou »/.test(t);
        return uniques(ou ? [{ a: x(A + B, n), m: 'As-tu compté deux fois les numéros qui sont dans les deux listes ? Chaque numéro compte une seule fois.' }, { a: x(I, n), m: 'Tu as gardé les numéros qui vérifient les deux conditions. Avec « **ou** », une seule suffit.' }, { a: x(A + B - 2 * I, n), m: 'Les numéros qui vérifient les deux conditions conviennent aussi : garde-les, une fois chacun.' }, { a: [x(A, n), x(B, n)], m: 'Tu n\'as compté qu\'une des deux listes de multiples. Avec « ou », les deux listes comptent.' }, { a: String(A + B - I), m: NOMBRE }]
          : [{ a: x(A + B - I, n), m: 'Tu as gardé les numéros d\'une liste **ou** de l\'autre. Avec « **et** », il faut les deux conditions à la fois.' }, { a: x(A + B, n), m: 'Tu as ajouté les deux listes. Avec « **et** », on garde seulement les numéros qui sont dans les deux.' }, { a: x(Math.floor(n / (a * b)), n), m: `As-tu cherché les multiples de $${a} \\times ${b}$ ? Des numéros plus petits peuvent aussi être dans les deux listes : écris-les.` }, { a: [x(A, n), x(B, n)], m: 'Tu n\'as utilisé qu\'une des deux conditions. Le numéro doit être un multiple des deux nombres.' }, { a: String(I), m: NOMBRE }], x(ou ? A + B - I : I, n));
      }
      case 'Défi : Dé à 8 faces (5ème)': case 'Défi : Dé à 10 faces (5ème)': case 'Défi : Dé à 12 faces (5ème)': case 'Défi : Multiple sur un dodécaèdre (5ème)': {
        const n = N[0], A = [...s.matchAll(/multiple de \$(\d+)\$/g)].map((m) => +m[1]), c = (h) => suite(n).filter((i) => h(i + 1)).length, r = String(q.answer);
        const reste = (f) => [{ a: x(n - f, n), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, n - f), m: RESTE }, { a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces conviennent ?' }];
        const f = /\//.test(r) ? Math.round(n * r.split('/')[0] / r.split('/')[1]) : 0;
        if (/numéro caché/.test(s)) {
          const h = +r, inf = /inférieur au/.test(s), k = inf ? h - 1 : n - h;
          return [{ a: String(k), m: 'C\'est le nombre de faces qui conviennent. De quel numéro ces faces sont-elles voisines ?' }, { a: String(inf ? h - 1 : h + 1), m: 'Ce numéro fait partie des faces qui conviennent. « Strictement » veut dire que le numéro caché n\'en fait pas partie.' }, { a: String(n - k), m: 'Tu as retiré les faces qui conviennent du total. Écris tous les numéros du dé dans l\'ordre et entoure ceux qui conviennent.' }];
        }
        if (/par son double/.test(s)) {
          const S = +(s.match(/supérieur à \$(\d+)\$/) || [])[1], ok = (y) => (S ? y > S : y % 2 === (/impair/.test(s) ? 1 : 0));
          return [{ a: x(c(ok), n), m: 'C\'est la probabilité avec le dé de départ. Certaines faces ont changé : écris leurs nouveaux nombres.' }, ...reste(f)];
        }
        if (/peint/.test(s)) return [{ a: x(Math.floor(n / A[0]), n), m: 'C\'est la probabilité d\'obtenir une face rouge. Relis la couleur demandée.' }, { a: x(n / 2, n), m: 'Des faces étaient déjà rouges avant la seconde étape. Elles ne changent plus de couleur : retire-les.' }, ...reste(f)];
        if (/multiplie le nombre|au nombre obtenu/.test(s)) return [{ a: x(Math.floor(n / A[0]), n), m: 'Tu as compté les numéros du dé qui sont des multiples. C\'est le résultat du calcul qui doit en être un : fais-le pour chaque face.' }, ...reste(f)];
        const [a, b] = A, u = c((v) => v % a === 0 || v % b === 0), d = c((v) => v % a === 0 && v % b === 0);
        return [{ a: x(u, n), m: /ni un/.test(s) ? 'Ce sont les faces qui portent un multiple. Relis bien les deux « ni ».' : 'As-tu gardé les numéros qui sont dans les deux listes ? On veut un multiple d\'un seul des deux nombres.' }, ...(d ? [{ a: x(/ni un/.test(s) ? n - u - d : u + d, n), m: 'As-tu compté deux fois les numéros présents dans les deux listes ?' }] : []), { a: [x(Math.floor(n / a), n), x(Math.floor(n / b), n), x(n - Math.floor(n / a), n), x(n - Math.floor(n / b), n)], m: 'Tu n\'as utilisé qu\'une des deux listes de multiples. Écris aussi l\'autre.' }, ...reste(f)];
      }
      case 'Lancer un dé : deux conditions': {
        const n = N[0], u = +s.match(/supérieur à \$(\d+)\$/)[1], par = /pair/.test(s), ou = /pair ou/.test(s), P = (v) => !par || v % 2 === (/impair/.test(s) ? 1 : 0), c = (h) => suite(n).filter((i) => h(i + 1)).length;
        const p = c(P), g = n - u, deux = c((v) => P(v) && v > u), f = ou ? p + g - deux : deux;
        return [...(par ? [{ a: x(ou ? deux : p + g - deux, n), m: ou ? 'Tu as gardé les numéros qui vérifient les deux conditions. Avec « ou », une seule suffit.' : 'As-tu gardé aussi les numéros qui vérifient une seule des deux conditions ? Avec « et », il faut les deux à la fois.' }, ...(ou ? [{ a: x(p + g, n), m: 'As-tu compté deux fois les numéros qui vérifient les deux conditions ? Chaque face compte une seule fois.' }] : []), { a: [x(p, n), x(g, n)], m: 'As-tu utilisé une seule des deux conditions ? Écris les deux listes de numéros, puis relis le mot qui les relie : « et » ou « ou ».' }] : []),
          { a: x(c((v) => (ou ? P(v) || v >= u : P(v) && v >= u)), n), m: `As-tu compté le $${u}$ ? « Strictement supérieur » veut dire plus grand, pas égal.` }, { a: x(n - f, n), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, n - f), m: RESTE }, { a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces conviennent ?' }];
      }
      case 'Probabilité d\'une issue avec un dé': return [{ a: '4/6', m: '$4$ est le numéro écrit sur la face, pas le nombre de faces qui conviennent.' }, { a: '1/4', m: '$4$ est le numéro de la face. En bas de la fraction, on compte toutes les faces du dé.' }, { a: '1/2', m: 'Est-ce une chance sur deux, « obtenir 4 ou pas » ? Compte plutôt les faces du dé.' }];
      case 'Tirage dans une urne': return [{ a: ['0,3', '0,2'], m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: '1', m: 'Tu as divisé les verts par les autres jetons. Et $1$ voudrait dire qu\'on tire un vert à coup sûr !' }, { a: '5', m: NOMBRE }];
      case 'Défi : Nombre pair sur un dé': return [{ a: '50', m: 'C\'est la probabilité avec le dé de départ. Quelles faces ont changé de parité ?' }, { a: '80', m: 'Tu as ajouté tous les multiples de $3$. Certains étaient déjà pairs, donc déjà comptés.' }, { a: '35', m: 'C\'est le pourcentage de nombres impairs. Relis l\'événement demandé.' }, { a: '13', m: NOMBRE }, { a: ['0,65', '13/20'], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }, { a: '30', m: 'C\'est la part des multiples de $3$. On demande la part de **tous** les nombres pairs, après le remplacement.' }];
    }
    return null;
  };

  Object.assign(G, {
    fautes_5D2(q, o) { if (q.fautes && q._v && q._v.f) return []; const F = erreurs(q, o); return F && uniques(F, q.answer); },

    familles_5D2() {
      return {
        1: [
          () => { // reconnaître l'équiprobabilité
            const non = rnd(1, 3) === 1, [P] = prenoms(1), F = tire(non ? EGALES : INEGALES, 4).map((f) => f()), B = pick(non ? INEGALES.slice(0, 4) : EGALES)(); // bouchon, chaussure : on ne sait pas, donc jamais la réponse
            return qcm({
              title: 'Des issues qui ont la même chance', skill: 'Reconnaître une situation d\'équiprobabilité',
              statement: `${P.nom} compare quatre expériences. Dans une seule, les issues citées ${non ? '**n\'ont pas** toutes la même chance' : 'ont **toutes la même chance**'} de se produire. Laquelle ?`, bon: B[0], faux: F.map(([t, m]) => [t, non ? `On demande celle où une issue sort plus souvent qu'une autre. ${m}` : m]),
              hint1: 'Pour chaque expérience, demande-toi si une issue pourrait sortir plus souvent qu\'une autre.', hint2: 'Compte les faces, les cartons ou les billes qui donnent chaque issue. Regarde aussi la taille des secteurs.',
              solution: `Dans cette expérience, ${non ? 'les issues n\'ont pas toutes la même chance' : 'on peut supposer l\'équiprobabilité'}. ${B[2] || B[1]}\n\nDans les autres expériences proposées, ${non ? 'aucune issue n\'est favorisée' : 'certaines issues sont favorisées, ou bien on ne peut rien supposer'}.`
            });
          },
          () => { // « 3 chances sur 20 » en pourcentage ou en décimal
            const pc = pick([true, false]), [k, n] = cherche(() => { const m = pick([4, 5, 10, 20, 25, 50]); return [rnd(1, m - 1), m]; }, ([a, m]) => 2 * a !== m && 100 * a / m !== a), p = 100 * k / n, c = `$${k}$ ${pl(k, 'chance')} sur $${n}$`;
            const t = pick([`Dans un jeu vidéo, un coffre a ${c} de contenir une épée.`, `Dans un sac de billes, on a ${c} de tirer une bille transparente.`, ...(n < 25 ? [`La météo annonce ${c} de pluie pour demain.`] : []), ...(2 * k < n ? [`À la fête du collège, on a ${c} de gagner un lot.`] : [])]);
            return exo({
              title: 'Écrire des chances en décimal ou en pourcentage', skill: 'Écrire une probabilité sous plusieurs formes',
              statement: `${t}\n\nÉcrire cette probabilité ${pc ? '**en pourcentage**.\n\n*Écrire seulement le nombre, sans le signe %.*' : 'sous la forme d\'un **nombre décimal**.'}`, answer: rep(pc ? p : p / 100),
              hint1: `« ${k} ${pl(k, 'chance')} sur ${n} », c'est une fraction. Laquelle ?`, hint2: `Écris $${frac(k, n)}$ avec le dénominateur $100$.`,
              solution: `« ${k} ${pl(k, 'chance')} sur ${n} » se traduit par une fraction :\n\n$$${frac(k, n)} = ${frac(p, 100)} = ${nb(p / 100)} = ${nb(p)}\\,\\%$$\n\nLa probabilité est donc $${pc ? `${nb(p)}\\,\\%` : nb(p / 100)}$.`,
              fautes: pc ? [{ a: String(k), m: `Il y a ${c}. Pour un pourcentage, cherche combien cela ferait **sur $100$**.` }, { a: rep(100 - p), m: 'C\'est la probabilité que cela n\'arrive pas. Relis la question.' }, { a: [rep(k, n), rep(p / 100)], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }, ...(n !== 10 ? [{ a: String(10 * k), m: `Tu as multiplié par $10$. Par combien faut-il multiplier $${n}$ pour arriver à $100$ ?` }] : [])]
                : [{ a: [rep(k + n / (n > 9 ? 100 : 10))], m: `« ${k} sur ${n} » n'est pas « ${k} virgule ${n} » : c'est une fraction, donc une division.` }, ...(n !== 10 ? [{ a: rep(k / 10), m: `Tu as divisé par $10$. Il y a ${c} : divise par $${n}$.` }] : []), { a: rep(1 - p / 100), m: 'C\'est la probabilité que cela n\'arrive pas. Relis la question.' }, { a: rep(p), m: 'C\'est la probabilité en pourcentage. En écriture décimale, elle est comprise entre $0$ et $1$.' }]
            });
          },
          () => { // idée fausse : une probabilité plus grande que 1
            const V = [() => { const d = rnd(5, 12), n = rnd(2, d - 1); return { t: `$${frac(n, d)}$`, v: true, p: `$${n}$ est plus petit que $${d}$ : cette fraction est comprise entre $0$ et $1$.` }; }, () => ({ t: `$0{,}00${rnd(1, 9)}$`, v: true, p: 'Ce nombre est très petit, mais il est compris entre $0$ et $1$.' }), () => { const p = rnd(55, 98); return { t: `$${p}\\,\\%$`, v: true, p: `$${p}\\,\\% = ${nb(p / 100)}$, qui est compris entre $0$ et $1$.` }; }, () => pick([{ t: '$1$', v: true, p: 'C\'est la probabilité d\'un événement certain.' }, { t: '$0$', v: true, p: 'C\'est la probabilité d\'un événement impossible.' }])];
            const X = [() => { const d = rnd(3, 9), n = d + rnd(1, 4); return { t: `$${frac(n, d)}$`, v: false, p: `$${n}$ est plus grand que $${d}$ : cette fraction est plus grande que $1$.` }; }, () => ({ t: `$1{,}${rnd(1, 9)}$`, v: false, p: 'Ce nombre est plus grand que $1$.' }), () => { const p = 10 * rnd(11, 25); return { t: `$${p}\\,\\%$`, v: false, p: `$${p}\\,\\%$, c'est plus que $100\\,\\%$ : on dépasse « certain ».` }; }, () => ({ t: `$${rnd(3, 60)}$`, v: false, p: 'Ce nombre est bien plus grand que $1$. En pourcentage, il faudrait écrire le signe %.' })];
            const a = rnd(2, 3);
            return multi({
              titre: 'Des nombres qui peuvent être des probabilités', competence: 'Savoir qu\'une probabilité est comprise entre 0 et 1',
              sujet: 'Voici cinq nombres.', question: 'Quels nombres peuvent être une probabilité ?', propositions: melange([...tire(V, a), ...tire(X, 5 - a)].map((f) => f())),
              indice: 'Quelle est la plus petite probabilité possible ? Et la plus grande ?', indice2: 'Compare chaque nombre à $0$ et à $1$. Pour un pourcentage, compare à $100\\,\\%$.'
            });
          }
        ],
        2: [
          () => { // événement dont la probabilité est marquée sur l'échelle
            const n = pick([8, 10, 12]), P = evenements(n), W = 270;
            const [b, F] = cherche(() => { const e = pick(P), k = e.n.length, A = melange(P).filter((y) => y.n.length !== k); return [e, [A.find((y) => Math.abs(y.n.length - k) === 1), A.find((y) => y.n.length === n - k), ...A.slice(0, 3)].filter(Boolean)]; }, ([e, f]) => 2 * e.n.length !== n && new Set(f.map((y) => y.t)).size > 2), k = b.n.length;
            return qcm({
              title: 'Un événement marqué sur l\'échelle', skill: 'Placer un événement sur l\'échelle des probabilités',
              statement: `${fig(`Échelle des probabilités de 0 à 1, partagée en ${n} parts égales. Un point est placé ${k} ${pl(k, 'graduation')} après 0.`, L(0, 0, W, 0, { w: 3 }) + suite(n + 1).map((i) => { const h = i % n ? 6 : 10; return L(W * i / n, -h, W * i / n, h, { w: i % n ? 1.6 : 2.4 }); }).join('') + T(0, 30, '0', { t: 16 }) + T(W, 30, '1', { t: 16 }) + point([W * k / n, 0], C.bleu))}On tire au hasard un jeton parmi $${n}$ jetons numérotés de $1$ à $${n}$. Le point marque la probabilité d'un de ces événements. Lequel ?`,
              bon: choix(b), faux: F.map((e) => [choix(e), `Cet événement a $${e.n.length}$ issues favorables. Compte les graduations depuis $0$ jusqu'au point : en trouves-tu $${e.n.length}$ ?`]),
              hint1: 'En combien de parts égales l\'échelle est-elle partagée ? Combien de parts y a-t-il entre $0$ et le point ?', hint2: `Le point marque $${frac(k, n)}$. Cherche l'événement qui a $${k}$ issues favorables.`,
              solution: `L'échelle est partagée en $${n}$ parts égales. Le point est à la graduation $${k}$ : la probabilité est $${quo(k, n)}$.\n\nIl faut donc $${k}$ jetons favorables sur $${n}$. « ${choix(b)} » est réalisé par ${num(b.n)} : c'est bien $${k}$ jetons.`
            });
          },
          () => { // roue à trois couleurs, secteurs inégaux
            const n = pick([8, 10, 12]), K = cherche(() => { const a = rnd(1, n - 2), b = rnd(1, n - 2); return [a, b, n - a - b]; }, (l) => Math.min(...l) > 0 && new Set(l).size > 1 && Math.max(...l) < n - 2 && !l.some((v) => 3 * v === n)), H = cherche(() => tire(Object.keys(TEINTE), 3), (h) => K.every((v, j) => v > 1 || h[j].length < 5)), i = cherche(() => rnd(0, 2), (j) => 2 * K[j] !== n), k = K[i];
            return exo({
              title: 'Roue à secteurs inégaux : compter les parts', skill: 'Calculer une probabilité en se ramenant à des parts égales',
              statement: `${roue(n, H.map((c, j) => [c, K[j]]))}On fait tourner cette roue. Les petits traits partagent le bord en **parts égales**. Quelle est la probabilité que la flèche désigne la couleur « ${H[i]} » ?${IRR}`, answer: rep(k, n),
              hint1: 'Les secteurs n\'ont pas tous la même taille. Combien y a-t-il de parts égales sur tout le bord ?', hint2: `Il y a $${n}$ parts égales en tout. Compte celles de la couleur « ${H[i]} ».`,
              solution: `Le bord est partagé en $${n}$ parts égales : chacune a la même chance d'être désignée.\n\nLa couleur « ${H[i]} » occupe $${k}$ ${pl(k, 'part')} sur $${n}$. La probabilité est $${quo(k, n)}$.`,
              fautes: uniques([{ a: '1/3', m: 'Est-ce une chance sur trois à cause des trois couleurs ? Les secteurs n\'ont pas tous la même taille : compte les parts égales, et divise par leur nombre total.' }, { a: rep(k, n - k), m: 'Tu as divisé par les parts des autres couleurs. En bas de la fraction, on compte **toutes** les parts.' }, { a: rep(n - k, n), m: 'C\'est la probabilité des deux autres couleurs ensemble. Relis la couleur demandée.' }, { a: K.filter((v) => v !== k).map((v) => rep(v, n)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: String(k), m: 'C\'est un nombre de parts. Compare-le au nombre total de parts de la roue.' }], rep(k, n))
            });
          },
          () => { // de la liste des issues à la phrase
            const n = pick([10, 12]), P = evenements(n), ecart = (a, b) => a.n.filter((v) => !b.n.includes(v)).length + b.n.filter((v) => !a.n.includes(v)).length;
            const [b, F] = cherche(() => { const e = pick(P), vus = []; const f = melange(P).filter((y) => ecart(y, e) > 0).sort((y, z) => ecart(y, e) - ecart(z, e)).filter((y) => { const c = y.n.join(); if (vus.includes(c)) return false; vus.push(c); return true; }).slice(0, 5); return [e, tire(f, 4)]; }, ([e, f]) => e.n.length > 1 && e.n.length < n - 1 && f.length === 4), m = 2 * n > 20 ? 6 : 5;
            return qcm({
              title: 'Quel événement est représenté ?', skill: 'Relier un événement et ses issues favorables',
              statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de $1$ à $${n}$. Les issues favorables d'un événement sont en couleur et marquées d'un point.${fig(`Cartes numérotées de 1 à ${n}. Cartes en couleur, marquées d'un point : ${b.n.join(', ')}.`, suite(n).map((i) => { const oui = b.n.includes(i + 1), X = 46 * (i % m), Y = 54 * Math.floor(i / m); return rect(X, Y, 38, 46, { fond: oui ? C.bleu : undefined, f: 0.3, c: oui ? C.bleu : C.gris, w: oui ? 2.6 : 1.4 }) + T(X + 19, Y + 25, i + 1, { t: 17, g: oui ? 700 : 500 }) + (oui ? `<circle cx="${X + 19}" cy="${Y + 37}" r="3.5" fill="${C.bleu}"/>` : ''); }).join(''))}Quel est cet événement ?`,
              bon: choix(b), faux: F.map((e) => { const plus = e.n.find((v) => !b.n.includes(v)); return [choix(e), plus ? `Avec cette phrase, la carte $${plus}$ conviendrait aussi. Est-elle en couleur ?` : `Avec cette phrase, la carte $${b.n.find((v) => !e.n.includes(v))}$ ne conviendrait pas. Pourtant, elle est en couleur.`]; }),
              hint1: 'Écris la liste des cartes en couleur. Qu\'ont-elles en commun ?', hint2: 'Pour chaque phrase, écris les cartes qui conviennent. La liste doit être exactement celle des cartes en couleur.',
              solution: `Les cartes en couleur sont ${num(b.n)}.\n\n« ${choix(b)} » est réalisé par ces cartes, et par aucune autre. Avec les autres phrases, il y a au moins une carte en trop ou une carte oubliée.`
            });
          },
          () => { // du moins probable au plus probable
            const I = cherche(() => tire(suite(9), 5).sort((a, b) => a - b), (l) => l.some((i) => i < 2) && l.some((i) => i > 6) && l.filter((i) => i > 1 && i < 7).length > 1);
            const POURQUOI = ['probabilité $0$, c\'est impossible', 'presque $0$, mais c\'est possible', 'une seule boule, donc peu de chances', 'une face sur six', 'moins d\'une chance sur deux', 'une chance sur deux', 'toutes les faces sauf une', 'presque $1$, mais ce n\'est pas certain', 'probabilité $1$, c\'est certain'];
            const ex = ordre({
              titre: 'Du moins probable au plus probable', competence: 'Placer des événements sur l\'échelle des probabilités', sujet: 'Ranger ces événements **du moins probable au plus probable**.',
              etapes: I.map((i) => `${RANGS[i]()}.`), retenir: `Dans l'ordre : ${I.map((i) => POURQUOI[i]).join(' ; ')}.`,
              indice: 'Cherche d\'abord s\'il y a un événement impossible ou certain. Place ensuite les autres par rapport à « une chance sur deux ».'
            });
            return { ...ex, statement: ex.statement.replace(' étapes ?', ' événements ?'), hint2: ex.hint2.split('étape').join('événement') };
          }
        ],
        3: [
          () => { // le hasard n'a pas de mémoire
            const v = rnd(0, 2), non = pick([true, false]), [P] = prenoms(1);
            let n, f, t, q, r, k;
            if (v === 0) { n = pick([6, 8, 10, 12, 20]); const c = rnd(1, n); f = non ? n - 1 : 1; k = rnd(3, 5, [f, n]); t = `${P.nom} lance un dé équilibré à $${n}$ faces, numérotées de $1$ à $${n}$. Le dé vient de tomber $${k}$ fois de suite sur $${c}$.`; q = `${non ? 'de **ne pas** obtenir' : 'd\'obtenir'} $${c}$ au lancer suivant`; r = non ? `$${n - 1}$ faces sur $${n}$ ne portent pas le numéro $${c}$` : `une seule face sur $${n}$ porte le numéro $${c}$`; }
            if (v === 1) { [f, n] = cherche(() => { const m = rnd(5, 12); return [rnd(1, m - 1), m]; }, ([a, m]) => 2 * a !== m); k = rnd(3, 6, [f, n]); t = `Une roue a $${n}$ secteurs égaux : $${f}$ ${pl(f, 'secteur gagnant', 'secteurs gagnants')}, les autres sont perdants. ${P.nom} vient de ${non ? 'gagner' : 'perdre'} $${k}$ fois de suite.`; q = 'de **gagner** au tour suivant'; r = `$${f}$ ${pl(f, 'secteur', 'secteurs')} sur $${n}$ ${pl(f, 'est gagnant', 'sont gagnants')}`; }
            if (v === 2) { let b; [f, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y); n = f + b; k = rnd(3, 6, [f, n]); t = `Un sac contient $${f}$ boules rouges et $${b}$ boules noires, indiscernables au toucher. ${P.nom} tire une boule, note sa couleur et la **remet** dans le sac. ${P.il === 'elle' ? 'Elle' : 'Il'} a déjà obtenu $${k}$ fois de suite une boule ${non ? 'noire' : 'rouge'}.`; q = 'd\'obtenir une boule **rouge** au tirage suivant'; r = `$${f}$ boules sur $${n}$ sont rouges`; }
            return exo({
              title: 'Après une longue série', skill: 'Savoir que le hasard n\'a pas de mémoire',
              statement: `${t} Quelle est la probabilité ${q} ?${IRR}`, answer: rep(f, n),
              hint1: `Les résultats précédents ont-ils changé ${['le dé', 'la roue', 'le contenu du sac'][v]} ?`, hint2: `Oublie la série : compte ${['les faces', 'les secteurs', 'les boules'][v]} qui conviennent, puis le total.`,
              solution: `Les résultats précédents ne changent rien : ${['le dé n\'a pas de mémoire', 'la roue n\'a pas de mémoire', 'on remet la boule à chaque fois, donc le contenu du sac est toujours le même'][v]}.\n\nIci, ${r}. La probabilité est $${quo(f, n)}$, comme à chaque essai.`,
              fautes: uniques([{ a: rep(n - f, n), m: AUTRES }, { a: ['0', '1'], m: 'Une longue série n\'oblige pas le hasard à continuer, ni à changer. Le résultat suivant n\'est ni impossible, ni certain.' }, { a: [rep(k, n), rep(1, k)], m: `As-tu utilisé les $${k}$ essais déjà faits ? Ils n'ont aucun effet sur le suivant : compte seulement ce qui convient et le total.` }, { a: rep(f, n - f), m: 'Tu as divisé par ce qui ne convient pas. En bas de la fraction, on compte **toutes** les issues.' }, { a: '1/2', m: 'Avoir deux résultats possibles ne veut pas dire une chance sur deux. Compte ce qui convient et le total.' }], rep(f, n))
            });
          },
          () => { // tableau à double entrée, un élève tiré au sort
            const [LI, CO, QL, QC] = pick([
              [['5e A', '5e B'], ['à pied', 'en bus', 'à vélo'], ['en 5e A', 'en 5e B'], ['vienne à pied', 'vienne en bus', 'vienne à vélo']],
              [['demi-pensionnaires', 'externes'], ['chorale', 'théâtre', 'échecs'], ['demi-pensionnaire', 'externe'], ['fasse de la chorale', 'fasse du théâtre', 'fasse des échecs']],
              [['5e', '4e'], ['anglais', 'espagnol', 'allemand'], ['en 5e', 'en 4e'], ['ait choisi l\'anglais', 'ait choisi l\'espagnol', 'ait choisi l\'allemand']]
            ]), quoi = rnd(0, 2), i = rnd(0, 1), j = rnd(0, 2), som = (l) => l.reduce((a, b) => a + b, 0);
            const M = cherche(() => suite(2).map(() => suite(3).map(() => rnd(2, 14))), (m) => { const t = som(m.flat()), l = som(m[i]), c = m[0][j] + m[1][j], f = [m[i][j], l, c][quoi]; return [24, 25, 30, 40, 50].includes(t) && 2 * f !== t && l * 2 !== t && new Set(m.flat()).size > 4; });
            const n = som(M.flat()), l = som(M[i]), c = M[0][j] + M[1][j], f = [M[i][j], l, c][quoi], ev = [`soit ${QL[i]} et ${QC[j]}`, `soit ${QL[i]}`, QC[j]][quoi], calc = [`$${f}$`, `$${M[i].join(' + ')} = ${f}$`, `$${M[0][j]} + ${M[1][j]} = ${f}$`][quoi];
            return exo({
              title: 'Un élève tiré au sort dans un tableau', skill: 'Calculer une probabilité à partir d\'un tableau à double entrée',
              statement: `Un collège organise une sortie. Ce tableau donne le nombre d'élèves inscrits.${tableau([['', ...CO], ...LI.map((x, a) => [`**${x}**`, ...M[a].map((v) => `$${v}$`)])])}On tire au sort **un élève parmi tous les inscrits**. Quelle est la probabilité que cet élève ${ev} ?${IRR}`, answer: rep(f, n),
              hint1: 'Combien y a-t-il d\'élèves en tout ? Quelles cases du tableau conviennent ?', hint2: `Il y a $${n}$ élèves en tout. ${['Une seule case convient', 'Une ligne entière convient', 'Une colonne entière convient'][quoi]}.`,
              solution: `Chaque élève a la même chance d'être tiré.\n\n**Total.** $${M.map((x) => x.join(' + ')).join(' + ')} = ${n}$ élèves.\n\n**Élèves qui conviennent.** ${calc}.\n\nLa probabilité est $${quo(f, n)}$.`,
              fautes: uniques([...(quoi === 0 ? [{ a: [rep(f, l), rep(f, c)], m: 'Tu as divisé par le total d\'une ligne ou d\'une colonne. Le tirage se fait parmi **tous** les inscrits.' }, { a: [rep(l, n), rep(c, n)], m: 'Tu as utilisé une seule des deux conditions. L\'élève doit vérifier les deux à la fois.' }] : [{ a: (quoi === 1 ? M[i] : [M[0][j], M[1][j]]).map((v) => rep(v, n)), m: 'Tu n\'as pris qu\'une case du tableau. Plusieurs cases conviennent : additionne-les.' }]), { a: rep(f, n - f), m: 'Tu as divisé par le nombre d\'élèves qui ne conviennent pas. En bas de la fraction, on compte **tous** les élèves.' }, { a: String(f), m: 'C\'est un nombre d\'élèves. Compare-le au nombre total d\'inscrits.' }, { a: rep(n - f, n), m: 'C\'est la probabilité que l\'élève ne convienne pas. Relis la question.' }], rep(f, n))
            });
          },
          () => { // le contenu du sac a changé
            const [R, B] = pick([['rouge', 'noire'], ['verte', 'jaune'], ['bleue', 'blanche']]), [r, b, d] = cherche(() => [rnd(3, 9), rnd(3, 9), pick([[1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 1], [1, 2]])], ([x, y, e]) => { const f = x - e[0], n = x + y - e[0] - e[1]; return 2 * f !== n && x !== n - f && 3 * f !== n && f * (x + y) !== x * n && x !== y; }), f = r - d[0], n = r + b - d[0] - d[1], tot = r + b;
            const mot = (k, c) => `$${k}$ ${pl(k, 'boule')} ${pl(k, c)}`, tirees = d.map((k, i) => k && mot(k, [R, B][i])).filter(Boolean).join(' et ');
            return exo({
              title: 'La boule tirée n\'est pas remise', skill: 'Calculer une probabilité quand le contenu du sac change',
              statement: `Un sac contient $${r}$ boules ${R}s et $${b}$ boules ${B}s, indiscernables au toucher. On a déjà tiré ${tirees}, **sans ${d[0] + d[1] > 1 ? 'les' : 'la'} remettre** dans le sac. On tire encore une boule au hasard. Quelle est la probabilité qu'elle soit ${R} ?${IRR}`, answer: rep(f, n),
              hint1: 'Le sac n\'est plus comme au départ. Que contient-il maintenant ?', hint2: `Il reste $${n}$ boules dans le sac. Combien sont ${R}s ?`,
              solution: `**Le sac maintenant.** Il reste $${d[0] ? `${r} - ${d[0]} = ${f}` : f}$ ${pl(f, 'boule')} ${pl(f, R)} et $${d[1] ? `${b} - ${d[1]} = ${b - d[1]}` : b}$ ${pl(b - d[1], 'boule')} ${pl(b - d[1], B)}, soit $${n}$ boules.\n\n**La probabilité.** $${f}$ ${pl(f, 'boule convient', 'boules conviennent')} sur $${n}$ : la probabilité est $${quo(f, n)}$.`,
              fautes: uniques([{ a: '1/2', m: 'Avoir deux couleurs ne veut pas dire une chance sur deux. Compte les boules de chaque couleur.' }, { a: rep(r, tot), m: 'C\'était la probabilité avec le sac de départ. Le contenu a changé : recompte les boules qui restent.' }, { a: [...(d[0] ? [rep(f, tot)] : []), ...(d[0] ? [rep(r, n)] : [])], m: 'Tu n\'as changé qu\'un des deux nombres. Recompte les boules qui conviennent **et** le total.' }, { a: rep(n - f, n), m: `C'est la probabilité d'obtenir une boule ${B}. Relis la couleur demandée.` }, { a: rep(f, n - f), m: 'Tu as comparé les deux couleurs entre elles. En bas de la fraction, on compte **toutes** les boules qui restent.' }], rep(f, n))
            });
          }
        ],
        4: [
          () => { // tiroirs : être certain
            const v = rnd(0, 3), c = v % 3 ? rnd(3, 5) : 3, N = tire([3, 4, 5, 6, 7, 8, 9], c), H = tire(['rouge', 'bleu', 'vert', 'noir', 'blanc'], c), t = N.reduce((x, y) => x + y, 0), i = rnd(0, 2), min = Math.min(...N);
            const [but, a, pire, faux] = [
              [`au moins un jeton ${H[i]}`, t - N[i] + 1, `on tire d'abord tous les jetons qui ne sont pas ${H[i]}s : il y en a $${N.filter((x, j) => j !== i).join(' + ')} = ${t - N[i]}$`, [[N[i], `C'est le nombre de jetons ${H[i]}s. Compte plutôt ceux des autres couleurs : combien peut-on en tirer avant d'avoir un ${H[i]} ?`], [t - N[i], `Avec ce nombre de jetons, imagine que tu n'aies vraiment pas de chance. Es-tu certain d'avoir un jeton ${H[i]} ?`]]],
              ['deux jetons **de la même couleur**', c + 1, `les $${c}$ premiers jetons sont tous de couleurs différentes`, [[2, 'Les deux premiers jetons peuvent être de couleurs différentes. Imagine le pire des cas.'], [c, `Il y a $${c}$ couleurs. Avec ce nombre de jetons, peuvent-ils être tous différents ?`], [Math.max(...N) + 1, 'Avec ce nombre de jetons, on est certain, mais ce n\'est pas le minimum. Combien de jetons peuvent être tous de couleurs différentes ?']]],
              ['trois jetons **de la même couleur**', 2 * c + 1, `on tire deux jetons de chaque couleur, soit $${c} \\times 2 = ${2 * c}$ jetons`, [[3, 'Les trois premiers jetons peuvent être de couleurs différentes. Imagine le pire des cas.'], [c + 1, 'Avec ce nombre de jetons, on est certain d\'en avoir deux pareils, pas trois. Continue le raisonnement.'], [2 * c, 'Avec ce nombre de jetons, on peut en avoir deux de chaque couleur. Est-on certain d\'en avoir trois pareils ?'], [3 * c, 'Combien de jetons peut-on tirer au plus sans en avoir trois pareils ? Compare avec ta réponse.']]],
              ['au moins un jeton **de chaque couleur**', t - min + 1, `on tire d'abord tous les jetons des deux couleurs les plus nombreuses : il y en a $${N.slice().sort((x, y) => y - x).slice(0, 2).join(' + ')} = ${t - min}$`, [[3, 'Avec trois jetons, on peut avoir trois fois la même couleur. Imagine le pire des cas.'], [t - min, 'Avec ce nombre de jetons, une couleur peut-elle encore manquer ? Imagine que tu n\'aies vraiment pas de chance.'], [N.filter((x) => t - x + 1 !== t - min + 1).map((x) => t - x + 1), 'Ce nombre suffit pour être certain d\'avoir une des couleurs. Mais une autre peut encore manquer.']]]
            ][v];
            return exo({
              title: 'Défi : être certain du résultat', skill: 'Raisonner sur un événement certain',
              statement: `Une boîte contient ${liste(N.map((x, j) => `$${x}$ jetons ${H[j]}s`))}. On tire des jetons un par un, sans regarder et sans les remettre. Combien de jetons faut-il tirer, au minimum, pour être **certain** d'avoir ${but} ?`, answer: String(a),
              hint1: 'Imagine le joueur le plus malchanceux du monde. Combien de jetons peut-il tirer sans réussir ?', hint2: `Dans le pire des cas, ${pire.replace(/ ?: il y en a .*|, soit .*/, '')}. Compte ces jetons. Que se passe-t-il au jeton suivant ?`,
              solution: `On imagine le pire des cas : ${pire}. À ce moment-là, on n'a pas encore réussi.\n\nMais le jeton suivant fait réussir à coup sûr. Il faut donc tirer $${a - 1} + 1 = ${a}$ jetons.\n\nAvec moins de jetons, on peut réussir, mais ce n'est pas certain.`,
              fautes: uniques([...faux.map(([x, m]) => ({ a: Array.isArray(x) ? x.map(String) : String(x), m })), { a: String(t), m: 'En tirant tous les jetons, on réussit bien sûr. Mais peut-on être certain avec moins de jetons ?' }], a)
            });
          },
          () => { // jeu équitable, sans gagnants en commun
            const n = pick([10, 12]), P = evenements(n), [p, q] = prenoms(2), commun = (a, b) => a.n.filter((v) => b.n.includes(v));
            const [A, b, F] = cherche(() => { const a = pick(P), J = P.filter((e) => e.n.length === a.n.length && !commun(a, e).length), S = melange(P.filter((e) => e.n.length === a.n.length && commun(a, e).length && e.n.join() !== a.n.join())), D = melange(P.filter((e) => e.n.length !== a.n.length && Math.abs(e.n.length - a.n.length) < 3)); return [a, J.length ? pick(J) : null, [...S.slice(0, 2), ...D.filter((e) => !commun(a, e).length).slice(0, 1), ...D.slice(0, 1)]]; }, ([, y, f]) => y && f.length > 3 && new Set(f.map((e) => e.t)).size > 3);
            return qcm({
              title: 'Défi : inventer une règle équitable', skill: 'Construire un jeu équitable',
              statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de $1$ à $${n}$. ${p.nom} gagne si on tire ${A.t}.\n\nOn cherche la règle ${q.de}. Les deux joueurs doivent avoir **la même probabilité** de gagner, et **jamais gagner en même temps**. Quelle règle convient ?`,
              bon: `${q.nom} gagne si on tire ${net(b.t)}`, faux: melange(F).map((e) => { const c = commun(A, e); return [`${q.nom} gagne si on tire ${net(e.t)}`, c.length ? `Avec cette règle, qui gagne si on tire la carte $${c[0]}$ ? Relis la seconde condition.` : `Compte les cartes gagnantes de chaque joueur. Cette règle en donne $${e.n.length}$ à ${q.nom} : est-ce autant que pour ${p.nom} ?`]; }),
              hint1: `Écris la liste des cartes qui font gagner ${p.nom}.`, hint2: `${p.nom} gagne avec $${A.n.length}$ cartes. Il en faut autant pour ${q.nom}, mais toutes différentes.`,
              solution: `**Cartes gagnantes ${p.de}.** ${num(A.n)} : la probabilité est $${quo(A.n.length, n)}$.\n\n**Avec la bonne règle.** ${q.nom} gagne avec ${num(b.n)}. Il y a aussi $${b.n.length}$ cartes, et aucune n'est commune : les deux conditions sont vérifiées.\n\n${A.n.length * 2 < n ? 'Avec les cartes qui restent, personne ne gagne.' : 'Il y a donc un gagnant à chaque tirage.'}`
            });
          },
          () => { // l'ajout de boules rouges donne une chance sur deux
            const m = pick([4, 5, 6, 7]), r = rnd(2, 6), k = r * (m - 2), b = r * (m - 1), v = rnd(0, 1), n = m * r, a = v ? b : n, [R, B] = pick([['rouge', 'noire'], ['verte', 'jaune'], ['bleue', 'blanche']]);
            return exo({
              title: 'Défi : un ajout qui change les chances', skill: 'Retrouver le contenu d\'un sac',
              statement: `Un sac contient des boules ${R}s et des boules ${B}s, indiscernables au toucher. On a une chance sur $${m}$ de tirer une boule ${R}.\n\nOn ajoute $${k}$ boules ${R}s. On a maintenant une chance sur $2$ de tirer une boule ${R}.\n\nCombien y avait-il ${v ? `de boules ${B}s` : 'de boules **en tout**'} dans le sac au départ ?`, answer: String(a),
              hint1: `Au départ, pour une boule ${R}, combien y a-t-il de boules ${B}s ?`, hint2: `Au départ, il y a $${m - 1}$ fois plus de boules ${B}s que de ${R}s. À la fin, il y en a autant. Combien de « paquets » l'ajout représente-t-il ?`,
              solution: `**Au départ.** Une boule sur $${m}$ est ${R} : pour $1$ part de ${R}s, il y a $${m - 1}$ parts de ${B}s.\n\n**À la fin.** Il y a autant de boules ${R}s que de ${B}s, donc $${m - 1}$ parts de ${R}s. On a ajouté $${m - 1} - 1 = ${m - 2}$ parts.\n\n**Une part.** Ces $${m - 2}$ parts font $${k}$ boules, donc une part fait $${k} \\div ${m - 2} = ${r}$ boules.\n\nAu départ, il y avait $${r}$ boules ${R}s et $${m - 1} \\times ${r} = ${b}$ boules ${B}s, soit $${n}$ boules en tout. La réponse est donc $${a}$.\n\n**Vérification.** $${frac(r, n)} = ${fr(1, m)}$, puis $${frac(r + k, n + k)} = ${fr(1, 2)}$.`,
              fautes: uniques([{ a: String(r), m: `C'est le nombre de boules ${R}s au départ. Relis ce qui est demandé.` }, { a: String(v ? n : b), m: v ? `C'est le nombre total de boules au départ. On demande les boules ${B}s.` : `C'est le nombre de boules ${B}s. On demande toutes les boules du départ.` }, { a: String(n + k), m: 'C\'est le nombre de boules **après** l\'ajout. On demande le sac de départ.' }, { a: String(k), m: `C'est le nombre de boules ajoutées. Vérifie avec ta réponse : a-t-on une chance sur $${m}$ au départ ?` }, { a: String(k * m), m: `As-tu pris les boules ajoutées pour les boules ${R}s du départ ? Vérifie la seconde information avec ta réponse.` }], a)
            });
          }
        ]
      };
    }
  });
})();

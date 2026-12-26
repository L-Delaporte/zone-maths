/**
 * N2 (3e, Calcul littéral et développement) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/N2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, poly, repPoly, pl, qcm, multi, ordre } = G.atelier;
  const { C, T, L, rect, fig, grille } = G.atelierFigures;
  const BLEU = { fond: C.bleu, f: 0.2, w: 1.8 }, ORANGE = { fond: C.orange, f: 0.25, w: 1.8 };
  const signes = (f) => f.replace(/\\[a-z]+/g, 'x').replace(/[\s{}^$]/g, '').length;
  /** Dans une phrase, une formule de plus de 14 signes ne passe à la ligne qu'après un signe = : chaque membre est mis entre accolades (seulement ses parenthèses s'il est trop long) */
  const tenir = (s) => s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (f) => (f[1] === '$' || signes(f) < 15 ? f : `$${f.slice(1, -1).split(' = ').map((m) => (signes(m) < 17 ? `{${m}}` : m.replace(/\([^()]*\)(\^2)?/g, '{$&}'))).join(' = ')}$`));
  const exo = (q) => G.atelier.exo(Object.assign(q, { hint1: tenir(q.hint1), hint2: tenir(q.hint2), solution: tenir(q.solution) }));
  /** Calcul présenté ligne par ligne, l'expression de départ seule sur la première : suite('(x + 3)^2', 'x^2 + 3x + 3x + 9', 'x^2 + 6x + 9') */
  const suite = (...l) => `\n\n$$\\begin{aligned} & ${l.join(' \\\\ & = ')} \\end{aligned}$$\n\n`;

  /** Phrases que l'on confond : [phrase, expression, ordre des calculs, valeur pour x = 10] */
  const phrases = () => {
    const a = rnd(3, 9), k = rnd(2, 4), mul = ['double', 'triple', 'quadruple'][k - 2];
    const carreSomme = (b) => [`le carré de la somme de $x$ et de $${b}$`, `(x + ${b})^2`, `on ajoute d'abord $${b}$ à $x$, puis on élève la somme au carré`, (10 + b) ** 2];
    const sommeCarre = (b) => [`la somme de $${b}$ et du carré de $x$`, `x^2 + ${b}`, `on élève d'abord $x$ au carré, puis on ajoute $${b}$`, 100 + b];
    return pick([
      [carreSomme(a), sommeCarre(a),
        [`la somme du carré de $x$ et du carré de $${a}$`, `x^2 + ${a}^2`, 'on élève d\'abord chaque nombre au carré, puis on additionne les deux carrés', 100 + a * a],
        [`la somme de $x$ et du carré de $${a}$`, `x + ${a}^2`, `on élève d'abord $${a}$ au carré, puis on ajoute $x$`, 10 + a * a]],
      [[`le carré de la différence entre $x$ et $${a}$`, `(x - ${a})^2`, `on retire d'abord $${a}$ à $x$, puis on élève la différence au carré`, (10 - a) ** 2],
        [`la différence entre le carré de $x$ et le carré de $${a}$`, `x^2 - ${a}^2`, 'on élève d\'abord chaque nombre au carré, puis on soustrait les deux carrés', 100 - a * a],
        [`la différence entre $x$ et le carré de $${a}$`, `x - ${a}^2`, `on élève d'abord $${a}$ au carré, puis on le retire à $x$`, 10 - a * a],
        [`la différence entre le carré de $x$ et $${a}$`, `x^2 - ${a}`, `on élève d'abord $x$ au carré, puis on retire $${a}$`, 100 - a]],
      [carreSomme(k), sommeCarre(k),
        [`le carré du ${mul} de $x$`, `(${k}x)^2`, `on multiplie d'abord $x$ par $${k}$, puis on élève le produit au carré`, 100 * k * k],
        [`le ${mul} du carré de $x$`, `${k}x^2`, `on élève d'abord $x$ au carré, puis on multiplie par $${k}$`, 100 * k]],
      [carreSomme(a), sommeCarre(a),
        [`le produit de $x$ par la somme de $x$ et de $${a}$`, `x(x + ${a})`, `on ajoute d'abord $${a}$ à $x$, puis on multiplie la somme par $x$`, 10 * (10 + a)],
        [`le produit de $${a}$ par le carré de $x$`, `${a}x^2`, `on élève d'abord $x$ au carré, puis on multiplie par $${a}$`, 100 * a]],
      [carreSomme(a),
        [`le ${mul} de la somme de $x$ et de $${a}$`, `${k}(x + ${a})`, `on ajoute d'abord $${a}$ à $x$, puis on multiplie la somme par $${k}$`, k * (10 + a)],
        [`la somme du ${mul} de $x$ et de $${a}$`, `${k}x + ${a}`, `on multiplie d'abord $x$ par $${k}$, puis on ajoute $${a}$`, 10 * k + a],
        [`la somme de $x$ et du ${mul} de $${a}$`, `x + ${k} \\times ${a}`, `on multiplie d'abord $${a}$ par $${k}$, puis on ajoute $x$`, 10 + k * a]]
    ]);
  };

  /** Expression an + b : [texte, valeur pour un entier n] ; puissance n^k */
  const lin = (a, b) => [poly([a, b], 'n'), (n) => a * n + b], puis = (k) => [`n^${k}`, (n) => n ** k];
  /** an + b avec k en facteur : fois(2, 4, 6) donne 2(2n + 3) */
  const fois = (k, a, b) => (b ? `${k}(${poly([a / k, b / k], 'n')})` : `${k}${a === k ? '' : ' \\times '}${poly([a / k, 0], 'n')}`);
  /** Ce qui est toujours impair, ou toujours multiple de m : une expression juste, sa preuve, et des expressions qu'un contre-exemple écarte */
  const toujours = () => {
    const m = pick([1, 1, 2, 2, 3, 4, 5, 10]), s = rnd(2, 4);
    if (m === 1) {
      const [a, b] = pick([[2, 1], [2, 3], [2, 5], [2, 7], [4, 1], [4, 3], [6, 1], [6, 5]]);
      return { nom: 'un nombre impair', bon: poly([a, b], 'n'), preuve: `${fois(2, a, b - 1)} + 1`, ok: (x) => x % 2 === 1, regle: 'Un nombre impair est le double d\'un entier, plus $1$.', faux: [lin(1, 1), lin(3, 0), lin(2, 2), lin(3, 2), lin(1, 3), lin(5, 0), puis(2)] };
    }
    const [a, b] = pick([[m, 0], [m, m * s], [2 * m, m], [2 * m, 0], [3 * m, 0], [m, -m]]);
    return {
      nom: m === 2 ? 'un nombre pair' : `un multiple de $${m}$`, bon: poly([a, b], 'n'), preuve: fois(m, a, b), ok: (x) => x % m === 0,
      regle: m === 2 ? 'Un nombre pair est le double d\'un entier.' : `Un multiple de $${m}$ est le produit de $${m}$ par un entier.`,
      faux: [lin(1, m), lin(m, 1), lin(2, m === 2 ? 3 : m), lin(m === 3 ? 4 : 3, m), lin(m - 1, m + 1), m < 10 ? puis(m) : lin(5, 10)]
    };
  };
  /** [ce que l'on désigne, expression, valeur pour n = 10, raison, choix faux] */
  const DESIGNER = [
    ['le carré de l\'entier qui suit $n$', '(n + 1)^2', 121, 'L\'entier qui suit $n$ est $n + 1$. On l\'élève au carré tout entier, donc avec des parenthèses.', [['n^2 + 1', 'C\'est l\'entier qui suit $n^2$ : le carré a été calculé trop tôt.'], ['2(n + 1)', 'C\'est le double de l\'entier qui suit $n$. Un carré est le produit d\'un nombre par lui-même.'], ['n(n + 1)', 'C\'est le produit de $n$ par l\'entier qui le suit : les deux facteurs sont différents.']]],
    ['la somme de $n$ et de l\'entier qui le suit', '2n + 1', 21, 'L\'entier qui suit $n$ est $n + 1$. La somme est $n + (n + 1) = 2n + 1$.', [['n(n + 1)', 'C\'est le produit de $n$ par l\'entier qui le suit. Ici, on demande une somme.'], ['2n + 2', 'C\'est le double de l\'entier qui suit $n$. Un des deux termes doit être $n$.'], ['n + 1', 'C\'est seulement l\'entier qui suit $n$. Il reste à l\'ajouter à $n$.']]],
    ['le produit de $n$ par l\'entier qui le suit', 'n(n + 1)', 110, 'L\'entier qui suit $n$ est $n + 1$. Pour le multiplier tout entier par $n$, il faut des parenthèses.', [['n^2 + 1', 'C\'est ce qu\'on obtient quand on oublie les parenthèses : $n \\times n + 1$.'], ['2n + 1', 'C\'est la somme de $n$ et de l\'entier qui le suit. Ici, on demande un produit.'], ['(n + 1)^2', 'C\'est le carré de l\'entier qui suit $n$. Un des deux facteurs doit être $n$.']]],
    ['la somme de trois entiers qui se suivent, le plus petit étant $n$', '3n + 3', 33, 'Ces trois entiers sont $n$, $n + 1$ et $n + 2$. Leur somme est $n + n + 1 + n + 2 = 3n + 3$.', [['3n', 'C\'est $n + n + n$ : trois fois le même entier. Les trois entiers doivent se suivre.'], ['3n + 1', 'Essaie $n = 1$ : la somme $1 + 2 + 3$ vaut $6$, et ce choix donne $4$.'], ['3n + 2', 'Essaie $n = 1$ : la somme $1 + 2 + 3$ vaut $6$, et ce choix donne $5$.'], ['n^3', 'C\'est le produit $n \\times n \\times n$. Ici, on demande une somme.']]],
    ['l\'entier qui précède le double de $n$', '2n - 1', 19, 'Le double de $n$ est $2n$. L\'entier qui le précède s\'obtient en retirant $1$.', [['2(n - 1)', 'C\'est le double de l\'entier qui précède $n$ : on a retiré $1$ trop tôt.'], ['n - 2', 'Ici, on retire $2$ à $n$. Un double s\'obtient avec une multiplication.'], ['2n + 1', 'C\'est l\'entier qui suit le double de $n$, pas celui qui le précède.']]],
    ['le double de l\'entier qui précède $n$', '2(n - 1)', 18, 'L\'entier qui précède $n$ est $n - 1$. Pour le doubler tout entier, il faut des parenthèses.', [['2n - 1', 'C\'est l\'entier qui précède le double de $n$ : on a doublé trop tôt.'], ['n - 2', 'Ici, on retire $2$ à $n$. Un double s\'obtient avec une multiplication.'], ['(n - 1)^2', 'C\'est le carré de l\'entier qui précède $n$. Un double s\'obtient en multipliant par $2$.']]],
    ['le nombre impair qui suit $2n + 1$', '2n + 3', 23, 'Les nombres impairs vont de $2$ en $2$ : après $2n + 1$ vient $2n + 1 + 2 = 2n + 3$.', [['2n + 2', 'C\'est l\'entier qui suit $2n + 1$, mais il est pair.'], ['3n + 1', 'Essaie $n = 1$ : après $3$ vient l\'impair $5$, et ce choix donne $4$.'], ['4n + 1', 'Essaie $n = 2$ : après $5$ vient l\'impair $7$, et ce choix donne $9$.']]],
    ['la somme de deux nombres pairs qui se suivent, le plus petit étant $2n$', '4n + 2', 42, 'Les nombres pairs vont de $2$ en $2$ : après $2n$ vient $2n + 2$. La somme est $2n + 2n + 2 = 4n + 2$.', [['4n', 'C\'est $2n + 2n$ : deux fois le même nombre pair.'], ['4n + 1', 'C\'est $2n + (2n + 1)$, mais $2n + 1$ est impair. Les nombres pairs vont de $2$ en $2$.'], ['4n + 4', 'Essaie $n = 1$ : la somme $2 + 4$ vaut $6$, et ce choix donne $8$.']]]
  ];

  /** Preuves sur les entiers : [propriété, étapes] ; une dernière étape redit la propriété */
  const PREUVES = [
    ['Le produit de deux nombres pairs est toujours un multiple de $4$.', ['On prend deux nombres pairs quelconques : $2n$ et $2p$, où $n$ et $p$ sont des entiers.', 'Leur produit est $2n \\times 2p$.', 'On regroupe les facteurs : on obtient $4np$.', 'Comme $np$ est un entier, ce résultat est $4$ fois un entier.']],
    ['La somme de deux nombres impairs qui se suivent est toujours un multiple de $4$.', ['On prend un nombre impair quelconque : $2n + 1$, où $n$ est un entier.', 'Le nombre impair qui le suit est $2n + 3$.', 'La somme des deux est $2n + 1 + 2n + 3 = 4n + 4$.', 'On factorise : $4n + 4 = 4(n + 1)$, et $n + 1$ est un entier.']],
    ['La somme de deux nombres impairs est toujours un nombre pair.', ['On prend deux nombres impairs quelconques : $2n + 1$ et $2p + 1$, où $n$ et $p$ sont des entiers.', 'Leur somme est $2n + 1 + 2p + 1$.', 'On réduit : on obtient $2n + 2p + 2$.', 'On factorise : $2(n + p + 1)$ est le double d\'un entier.']],
    ['La somme de cinq entiers qui se suivent est toujours un multiple de $5$.', ['On note $n$ l\'entier du milieu.', 'Les cinq entiers sont alors $n - 2$, $n - 1$, $n$, $n + 1$ et $n + 2$.', 'Quand on les additionne, $-2$ et $2$ s\'annulent, $-1$ et $1$ aussi : il reste $5n$.', 'Comme $n$ est un entier, $5n$ est $5$ fois un entier.']],
    ['Le produit d\'un nombre pair par un nombre impair est toujours un nombre pair.', ['On prend un nombre pair $2n$ et un nombre impair $2p + 1$, où $n$ et $p$ sont des entiers.', 'Leur produit est $2n(2p + 1)$.', 'On l\'écrit avec le facteur $2$ devant : $2 \\times n(2p + 1)$.', 'Comme $n(2p + 1)$ est un entier, ce produit est le double d\'un entier.']],
    ['La différence entre les carrés de deux nombres impairs qui se suivent est toujours un multiple de $8$.', ['On prend deux nombres impairs qui se suivent : $2n + 1$ et $2n + 3$, où $n$ est un entier.', 'La différence de leurs carrés est $(2n + 3)^2 - (2n + 1)^2$.', 'On développe : $4n^2 + 12n + 9 - (4n^2 + 4n + 1)$.', 'On réduit : il reste $8n + 8$.', 'On factorise : $8(n + 1)$ est $8$ fois un entier.']],
    ['Le produit de deux nombres pairs qui se suivent, augmenté de $1$, est toujours le carré d\'un entier.', ['On prend deux nombres pairs qui se suivent : $2n$ et $2n + 2$, où $n$ est un entier.', 'Leur produit, augmenté de $1$, est $2n(2n + 2) + 1$.', 'On développe : on obtient $4n^2 + 4n + 1$.', 'Or $(2n + 1)^2 = 4n^2 + 2n + 2n + 1$ : c\'est la même expression.']],
    ['Le carré d\'un multiple de $3$ est toujours un multiple de $9$.', ['On prend un multiple de $3$ quelconque : $3n$, où $n$ est un entier.', 'Son carré est $3n \\times 3n$.', 'On regroupe les facteurs : on obtient $9n^2$.', 'Comme $n^2$ est un entier, ce résultat est $9$ fois un entier.']]
  ];
  /** Égalités à juger, par paires : une identité, puis une égalité fausse écartée par le premier contre-exemple parmi 1, 2, 3… */
  const egalites = () => {
    const a = rnd(2, 9), b = rnd(2, 9, [a]), k = rnd(2, 5), c = a * a, V = (t, p) => ({ t: `$${t}$`, v: true, p: tenir(p) });
    const F = (t, g, d, p) => { let x = 1; while (g(x) === d(x)) x++; return { t: `$${t}$`, v: false, p: `Pour $x = ${x}$, on a $${g(x)}$ à gauche et $${d(x)}$ à droite. ${p}` }; };
    return [
      [V(`(x + ${a})^2 = x^2 + ${2 * a}x + ${c}`, `On développe $(x + ${a})(x + ${a})$ : on obtient $x^2 + ${a}x + ${a}x + ${c}$.`), F(`(x + ${a})^2 = x^2 + ${c}`, (x) => (x + a) ** 2, (x) => x * x + c, `Il manque les deux produits $${a}x$.`)],
      [V(`(x - ${a})^2 = (${a} - x)^2`, `$x - ${a}$ et $${a} - x$ sont opposés : ils ont le même carré.`), F(`(x - ${a})^2 = x^2 - ${c}`, (x) => (x - a) ** 2, (x) => x * x - c, 'Le carré d\'une différence n\'est pas la différence des carrés.')],
      [V(`(${k}x)^2 = ${k * k}x^2`, `$${k}x \\times ${k}x = ${k * k}x^2$.`), F(`(${k}x)^2 = ${k}x^2`, (x) => k * k * x * x, (x) => k * x * x, `Le carré porte aussi sur le facteur $${k}$.`)],
      [V(`${b} - (x - ${a}) = ${a + b} - x`, `On change les deux signes : $${b} - x + ${a} = ${a + b} - x$.`), F(`${b} - (x - ${a}) = ${b} - x - ${a}`, (x) => b - x + a, (x) => b - x - a, 'Le signe $-$ change le signe des **deux** termes.')],
      [V('x + x + x = 3x', 'On ajoute trois fois le même nombre.'), F('x + x = x^2', (x) => 2 * x, (x) => x * x, 'La somme $x + x$ est le double de $x$, pas son carré.')],
      [V(`${k}(x + ${a}) = ${k}x + ${k * a}`, `Chaque terme de la parenthèse est multiplié par $${k}$.`), F(`${k}(x + ${a}) = ${k}x + ${a}`, (x) => k * (x + a), (x) => k * x + a, `Le nombre $${a}$ est aussi multiplié par $${k}$.`)],
      [V(`(x - ${a})(x + ${a}) = x^2 - ${c}`, `On développe : $x^2 + ${a}x - ${a}x - ${c}$. Les termes en $x$ s'annulent.`), F(`(x + ${a})(x + ${b}) = x^2 + ${a * b}`, (x) => (x + a) * (x + b), (x) => x * x + a * b, `Il manque les produits $${b}x$ et $${a}x$.`)],
      [V(`${k}x + ${b}x = ${k + b}x`, `On regroupe les termes en $x$ : $${k} + ${b} = ${k + b}$.`), F(`${k}x + ${b} = ${k + b}x`, (x) => k * x + b, (x) => (k + b) * x, 'On ne regroupe pas un terme en $x$ et un nombre.')],
      [V('x^2 + x^2 = 2x^2', 'On ajoute deux fois le même nombre $x^2$.'), F('x^2 + x^2 = x^4', (x) => 2 * x * x, (x) => x ** 4, 'La somme de deux carrés égaux est le double de ce carré.')]
    ];
  };

  /** Bordures d'un bassin : [forme du bassin, longueur selon n, rangées, expressions justes, expressions fausses avec leur valeur pour n] */
  const BORDURES = [
    ['carré a $n$ carreaux de côté', (n) => n, 1,
      [['4n + 4', 'Quatre côtés de $n$ dalles, plus les quatre coins.'], ['4(n + 1)', 'Quatre bandes de $n + 1$ dalles, avec un coin chacune. On développe : $4n + 4$.'], ['(n + 2)^2 - n^2', 'Le grand carré moins le bassin : $n^2 + 4n + 4 - n^2$, soit $4n + 4$.'], ['4(n + 2) - 4', 'Quatre côtés de $n + 2$ dalles, moins les quatre coins comptés deux fois : $4n + 8 - 4$, soit $4n + 4$.'], ['2(n + 2) + 2n', 'Deux bandes de $n + 2$ dalles et deux bandes de $n$ dalles : $2n + 4 + 2n$, soit $4n + 4$.']],
      [['4n', (n) => 4 * n, 'Les quatre coins sont oubliés.'], ['4(n + 2)', (n) => 4 * n + 8, 'Les quatre coins sont comptés deux fois.'], ['(n + 2)^2', (n) => (n + 2) ** 2, 'C\'est le grand carré entier, bassin compris.'], ['(n + 1)^2 - n^2', (n) => 2 * n + 1, 'Il y a une dalle de chaque côté du bassin : le grand carré a pour côté $n + 2$.'], ['n^2 + 4', (n) => n * n + 4, 'C\'est le nombre de carreaux du bassin, plus $4$.']]],
    ['rectangulaire mesure $n$ carreaux sur $2n$', (n) => 2 * n, 1,
      [['6n + 4', 'Deux côtés de $2n$ dalles, deux côtés de $n$ dalles, plus les quatre coins.'], ['2(3n + 2)', 'On développe : $6n + 4$. Ce sont deux côtés de $2n$ dalles, deux de $n$ dalles et quatre coins.'], ['(n + 2)(2n + 2) - 2n^2', 'Le grand rectangle moins le bassin : $2n^2 + 2n + 4n + 4 - 2n^2$, soit $6n + 4$.'], ['2(2n + 2) + 2n', 'Deux bandes de $2n + 2$ dalles et deux bandes de $n$ dalles : $4n + 4 + 2n$, soit $6n + 4$.']],
      [['6n', (n) => 6 * n, 'Les quatre coins sont oubliés.'], ['6n + 8', (n) => 6 * n + 8, 'Les quatre coins sont comptés deux fois.'], ['(n + 1)(2n + 1) - 2n^2', (n) => 3 * n + 1, 'Il y a une dalle de chaque côté du bassin : le grand rectangle mesure $n + 2$ sur $2n + 2$.'], ['3n + 4', (n) => 3 * n + 4, 'Le bassin a deux côtés de chaque longueur.']]],
    ['rectangulaire mesure $n$ carreaux sur $n + 1$', (n) => n + 1, 1,
      [['4n + 6', 'Deux côtés de $n$ dalles, deux côtés de $n + 1$ dalles, plus les quatre coins : $2n + 2n + 2 + 4$.'], ['2(2n + 3)', 'On développe : $4n + 6$. Ce sont deux côtés de $n$ dalles, deux de $n + 1$ dalles et quatre coins.'], ['(n + 2)(n + 3) - n(n + 1)', 'Le grand rectangle moins le bassin : $n^2 + 5n + 6 - n^2 - n$, soit $4n + 6$.'], ['2(n + 3) + 2n', 'Deux bandes de $n + 3$ dalles et deux bandes de $n$ dalles : $2n + 6 + 2n$, soit $4n + 6$.']],
      [['4n + 2', (n) => 4 * n + 2, 'Les quatre coins sont oubliés.'], ['4n + 10', (n) => 4 * n + 10, 'Les quatre coins sont comptés deux fois.'], ['(n + 1)(n + 2) - n(n + 1)', (n) => 2 * n + 2, 'Il y a une dalle de chaque côté du bassin : le grand rectangle mesure $n + 2$ sur $n + 3$.'], ['2n + 1', (n) => 2 * n + 1, 'Le bassin a deux côtés de chaque longueur, et quatre coins.']]],
    ['carré a $n$ carreaux de côté', (n) => n, 2,
      [['8n + 16', 'Quatre bandes de $2n$ dalles, plus quatre coins de $4$ dalles.'], ['8(n + 2)', 'Quatre bandes de $2(n + 2)$ dalles, avec un coin chacune. On développe : $8n + 16$.'], ['(n + 4)^2 - n^2', 'Le grand carré moins le bassin : $n^2 + 8n + 16 - n^2$, soit $8n + 16$.'], ['4(n + 1) + 4(n + 3)', 'La rangée intérieure, puis la rangée extérieure, plus longue : $4n + 4 + 4n + 12$, soit $8n + 16$.']],
      [['8n', (n) => 8 * n, 'Les quatre coins sont oubliés.'], ['8n + 8', (n) => 8 * n + 8, 'La rangée extérieure est plus longue que la rangée intérieure : on ne double pas la première.'], ['(n + 2)^2 - n^2', (n) => 4 * n + 4, 'C\'est la première rangée seule. Avec deux rangées, le grand carré a pour côté $n + 4$.'], ['8n + 4', (n) => 8 * n + 4, 'Chaque coin contient $4$ dalles, pas une seule.']]]
  ];

  // Erreurs fréquentes des exercices d'avant
  /** « -3x + 5 » donne [-3, 5], « x - 2 » donne [1, -2] */
  const lire = (s) => { const m = s.replace(/\s/g, '').match(/^(-?\d*)x([+-]\d+)?$/); return m && [m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], +(m[2] || 0)]; };
  const nombre = (s, re) => (s.match(re) || []).slice(1).map((x) => Number(String(x).replace(/\s/g, '')));
  const fois2 = ([a, b], [c, d]) => [a * c, a * d + b * c, b * d];
  const MELANGE = 'Tu as réuni des termes en $x$ et des nombres. Cela ne se réduit pas : $x$ peut prendre n\'importe quelle valeur.';
  /** Erreurs sur (ax + b)^2 + kx */
  const auCarre = ([a, b], k = 0) => [
    [[[a * a, k, b * b], ...(b < 0 ? [[a * a, k, -b * b]] : [])], 'Tu as élevé chaque terme au carré. Or un carré est un produit de deux parenthèses : il donne aussi deux produits en $x$.'],
    [[[a * a, a * b + k, b * b]], 'Tu n\'as compté qu\'un seul produit en $x$. Écris les deux parenthèses l\'une à côté de l\'autre : il y en a deux.'],
    a > 1 && [[[a, 2 * a * b + k, b * b]], `Le carré porte sur $${a}x$ tout entier. Calcule $${a}x \\times ${a}x$.`],
    b < 0 && [[[a * a, 2 * a * b + k, -b * b]], `Le dernier produit est $(${b}) \\times (${b})$ : le produit de deux nombres négatifs est positif.`],
    [[[2 * a + k, 2 * b]], 'Tu as doublé la parenthèse. Élever au carré, c\'est la multiplier par elle-même.']
  ];
  /** Erreurs sur (ax + b)(cx + d) */
  const enProduit = ([a, b], [c, d]) => [
    [[[a * c, 0, b * d]], 'Tu as multiplié les premiers termes entre eux, puis les derniers. Il y a quatre produits : chaque terme de la première parenthèse multiplie les deux termes de la seconde.'],
    [[[a * c, a * d, b * d], [a * c, b * c, b * d]], 'Tu n\'as compté qu\'un seul produit en $x$. Relie chaque terme de la première parenthèse à chaque terme de la seconde : il y en a deux.'],
    a * c === 1 && [[[1, b * d, b + d]], 'Tu as mis le produit des deux nombres devant $x$ et leur somme toute seule. Écris les quatre produits pour voir d\'où vient chaque terme.'],
    [[[a + c, b + d]], 'C\'est la somme des deux parenthèses. Ici, elles sont multipliées.'],
    a * d * b * c < 0 && [[[a * c, a * d - b * c, b * d], [a * c, b * c - a * d, b * d]], 'Le terme en $x$ est à reprendre. Garde devant chaque nombre le signe qu\'il a dans sa parenthèse, puis additionne les deux produits.']
  ];
  /** [début du titre, (parenthèses, énoncé, réponse juste, outils) → [[réponses fausses, message], …]] ; une liste de nombres est un polynôme */
  const ERREURS = [
    ['Aire manquante', ([[, a], [, b]], s, r) => {
      const k = parseInt(r, 10);
      return /x/.test(r)
        ? [[[k], 'C\'est un des côtés de ce petit rectangle. Son aire est le produit de ses deux côtés.'], [[[a + b - k, 0]], 'Cette aire est déjà écrite sur la figure. Regarde ce qui borde la case marquée, en haut et à gauche.'],
          [[[1, k]], 'Tu as additionné les deux côtés. L\'aire d\'un rectangle est le produit de ses côtés.']]
        : [[[a + b], 'Tu as additionné les deux côtés. L\'aire d\'un rectangle est le produit de ses côtés.'], [[[k, 0], [a + b, 0]], 'Les deux côtés de ce petit rectangle sont des nombres : son aire ne contient pas $x$.']];
    }],
    ['Développer avec la distributivité', ([[a, b]], s) => {
      const [k] = nombre(s, /= (-?\d+)\(/), dit = 'Le nombre placé devant la parenthèse multiplie ses deux termes.';
      return [[[[k * a, b]], `Tu as multiplié seulement le premier terme. ${dit}`], [[[a, k * b]], `Tu as multiplié seulement le second terme. ${dit}`],
        [[[k * a, -k * b]], `Le premier produit est juste. Le second est $${k} \\times ${b < 0 ? `(${b})` : b}$ : reprends la règle des signes.`],
        [[[k * a + k * b, 0]], MELANGE], [[[k + a, b], [k + a, k + b]], `Tu as additionné. ${dit}`]];
    }],
    ['Réduire un produit', (P, s) => {
      const [a, b] = nombre(s, /= (-?\d+)x \\times \(?(-?\d+)\)?x/);
      return [[[[a * b, 0]], 'Le nombre est juste. Regarde les lettres : le produit $x \\times x$ n\'est pas égal à $x$.'], [[[a + b, 0, 0], [a + b, 0]], 'Tu as additionné les deux nombres. Ici, les deux termes sont multipliés.'], [[a * b], 'Tu as oublié les lettres. Il reste à calculer $x \\times x$.']];
    }],
    ['Réduire une somme', (P, s) => {
      const [a, b, c, d] = [...s.match(/= ([^$]+)\$/)[1].replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)/g)].filter((m) => m[0]).map((m) => (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]));
      return [[[[a + b + c + d, 0]], MELANGE], [[[a + c, 0, b + d]], 'Des termes en $x$ que l\'on additionne restent des termes en $x$ : $2x + 3x = 5x$, et non $5x^2$.'],
        [[[a + c, b - d], [a + c, d - b]], 'Le terme en $x$ est juste. Pour les nombres, garde devant chacun le signe qui le précède.'], [[[a - c, b + d], [c - a, b + d]], 'Le nombre seul est juste. Pour les termes en $x$, garde devant chacun le signe qui le précède.']];
    }],
    ['Supprimer des parenthèses', ([[a, b], [c, d]], s) => (/\) \+ \(/.test(s)
      ? [[[[a + b + c + d, 0]], MELANGE], [[fois2([a, b], [c, d])], 'Tu as multiplié les deux parenthèses. Entre elles, il y a un signe $+$ : supprime-les, puis regroupe les termes de même nature.'],
        [[[a + c, b - d], [a + c, d - b]], 'Le terme en $x$ est juste. Pour les nombres, garde devant chacun le signe qui le précède.']]
      : [[[[a - c, b + d]], 'Tu as changé le signe du premier terme seulement. Le signe $-$ change le signe de chaque terme de la seconde parenthèse.'], [[[a + c, b + d]], 'Tu as additionné les deux parenthèses. La seconde est soustraite : chacun de ses termes change de signe.'],
        [[[a + c, b - d]], 'Tu as changé le signe du second terme seulement. Le signe $-$ change le signe de chaque terme de la seconde parenthèse.'], [[[a + b - c - d, 0]], MELANGE]])],
    ['Valeur numérique', (P, s) => {
      const [a, b] = nombre(s, /= (\d+)x ([+-] \d+)\$/), [v] = nombre(s, /\$x = (-?\d+)\$/);
      return [v < 0 && [[b - a * v], `Tu as perdu le signe de $${v}$. Remplace $x$ par $(${v})$, avec des parenthèses.`], v && [[a * v], 'C\'est la valeur du premier terme seulement. Il reste le second.'], [[a + v + b], `Tu as fait une addition. $${a}x$ signifie $${a} \\times x$.`],
        [[a * (v + b)], 'La multiplication est prioritaire : calcule d\'abord le terme en $x$.']];
    }],
    ['Calcul mental', (P, s) => {
      const [n, , m] = nombre(s, /\$\$(\d+)(\^2)?(?: \\times (\d+))?\$\$/);
      if (m) { const t = (n + m) / 2, e = Math.abs(n - m) / 2; return [[[t * t + e * e], `Le dernier produit est $${e} \\times (-${e})$ : il est négatif.`], [[t * t], `C'est $${t}^2$. Développe $(${t} + ${e})(${t} - ${e})$ : il reste un autre produit.`]]; }
      const b = 10 * Math.floor(n / 10), h = b + 10, u = n - b, w = h - n;
      return [[[b * b + u * u, h * h + w * w, h * h - w * w], 'Tu as calculé seulement deux carrés. Un carré est un produit de deux parenthèses : il donne quatre produits.'], [[b * b + b * u + u * u, h * h - h * w + w * w], 'Tu n\'as compté qu\'un seul des deux produits du milieu. Écris les deux parenthèses l\'une à côté de l\'autre.'],
        [[(h + w) ** 2], `C'est $${h + w}^2$. Or $${n} = ${h} - ${w}$ : les deux produits du milieu sont négatifs.`]];
    }],
    ['Corriger l\'erreur', ([p], s) => {
      // Ligne 1 : (ax + b)^2 + cx, ou cx - (ax + b)^2
      const [avant] = nombre(s, /\$(\d+)x - \(/), [c] = avant ? [avant] : nombre(s, /\^2 \+ (\d+)x/), z = avant ? -1 : 1, fin = s.match(/\$= [^$]+\$/g).pop().replace(/[$=\s]/g, '');
      return [[[fin], 'C\'est la dernière ligne de ce travail : elle contient encore l\'erreur. Reprends toi-même le calcul à partir de la ligne 1.'], [[fois2(p, p)], `C'est le développement du carré seul. Dans la ligne 1, il y a aussi le terme $${c}x$.`],
        avant && [[[p[0] ** 2, c + 2 * p[0] * p[1], p[1] ** 2]], 'Tu as ajouté le carré. Il est précédé du signe $-$ : chaque terme de son développement change de signe.'],
        ...auCarre(p, z * c).filter((e, i) => e && i !== (avant ? -1 : /Ligne 4/.test(s) ? 1 : 0)).map(([l, m]) => [l.map((v) => v.map((t) => z * t)), m])];
    }],
    ['Trouver l\'erreur', (P, s, r) => {
      const rangs = (f) => ['2', '3', '4'].filter((n) => s.includes(`Ligne ${n}`) && f(n));
      return [[['1'], 'La ligne 1 est l\'expression de départ : c\'est à partir d\'elle qu\'on juge les autres.'], [rangs((n) => n < r), 'Cette ligne est juste : avec $x = 1$, elle donne le même nombre que la ligne 1. Continue plus bas.'],
        [rangs((n) => n > r), 'Cette ligne est fausse, mais l\'erreur a été faite plus haut. On cherche la première ligne fausse.'], [[/./], 'Réponds par le numéro d\'une ligne. Pour comparer deux lignes, essaie-les avec $x = 1$.']];
    }],
    ['Produit d\'une somme par', ([[a, b], [, d]]) => {
      const c = b * b, u = `${a > 1 ? a : ''}x`;
      return [[[[a * a, 0, c]], `Le dernier produit est $${b < 0 ? `(${b}) \\times ${d}` : `${b} \\times (${d})`}$ : il est négatif.`], a > 1 && [[[a, 0, -c]], `Le nombre $${a}$ est dans les deux parenthèses. Calcule $${u} \\times ${u}$.`],
        [[[a * a, -c]], `Le produit $${u} \\times ${u}$ donne un terme en $x^2$, pas en $x$.`], [[[a * a, 2 * a * b, -c], [a * a, -2 * a * b, -c]], 'Les deux produits en $x$ sont opposés : ils s\'annulent.'], [[[a * a, 2 * a * b, c], [a * a, -2 * a * b, c]], 'C\'est le développement d\'un carré. Ici, les deux parenthèses n\'ont pas le même signe.']];
    }],
    ['Développer un carré', ([p]) => auCarre(p)],
    ['Le carré d\'une somme', ([p]) => auCarre(p)],
    ['Double distributivité', ([p, q]) => enProduit(p, q)],
    ['Développer deux parenthèses', ([p, q]) => enProduit(p, q)],
    ['Développer et réduire une expression', ([p, u, v]) => {
      const [a, b, c] = fois2(p, p), [d, e, f] = fois2(u, v);
      return [[[[a - d, b + e, c + f]], 'Le signe $-$ placé devant le produit change le signe de tous ses termes, pas seulement du premier. Garde ce produit développé entre parenthèses.'], [[[a + d, b + e, c + f]], 'Tu as ajouté le second produit. Il est précédé du signe $-$ : chacun de ses termes change de signe.'],
        [[[a - d, -e, c - f]], 'Le carré n\'est pas complet : un carré est un produit de deux parenthèses, il donne aussi deux produits en $x$.'], [[[a - d, b / 2 - e, c - f]], 'Dans le carré, tu n\'as compté qu\'un seul produit en $x$. Il y en a deux.']];
    }],
    ['Programme de calcul', (P, s) => {
      const [a] = nombre(s, /plus (\d+)\) par/), [b] = nombre(s, /par \(\$x\$ (?:plus|moins) (\d+)/), d = /par \(\$x\$ moins/.test(s) ? -b : b;
      return [[[[1, a + d, a * d]], 'Tu as bien développé le produit. Il reste la dernière étape du programme : soustraire le carré du nombre choisi.'], [[a * d], 'Le produit des deux parenthèses donne quatre termes. Il te manque les deux produits en $x$.'],
        d < 0 && [[[a - d, a * d], [-a - d, a * d]], `Le terme en $x$ est à reprendre : la seconde parenthèse contient $${d}$, un nombre négatif.`]];
    }],
    ['Défi : aire', (P, s, r, o) => {
      const [a, b] = nombre(s, /ajoute (\d+) cm[^$]*? et (\d+) cm/), [S] = nombre(s, /de \$(\d+)\$ cm/);
      return [[[o.fraction(S, a + b)], 'L\'aire ajoutée comprend deux bandes, mais aussi un petit rectangle dans le coin. Tiens compte de ce morceau.'], [[S - a * b], 'C\'est l\'aire des deux bandes réunies. Il reste à trouver $x$.'], [[+r + a, +r + b], 'C\'est un côté du rectangle agrandi. On demande le côté du carré de départ.']];
    }],
    ['Défi : démontrer', ([[a, b]]) => [[['0'], 'Les deux parenthèses sont différentes : leurs carrés aussi. Développe-les séparément, avec tous leurs termes.'], [[[2 * a * b, 0]], 'C\'est ce qu\'on obtient en comptant un seul produit en $x$ dans chaque carré. Chacun en donne deux.'],
      [[4 * a * b], 'Les termes qui restent à la fin contiennent la lettre $x$ : ne la perds pas en route.'], [[2 * b * b], 'Chaque carré donne deux produits en $x$, et le signe $-$ change le signe de tous les termes du second carré. Reprends ces deux points.']]],
    ['Défi : expression', ([[, a], , [, b]]) => [[[-a * a - b * b, a * a + b * b], 'Reprends les signes. Chaque produit donne $x^2$ moins un carré, et le signe $-$ du milieu change les deux signes du second.']]],
    ['Défi : retrouver', (P, s, r, o) => {
      const [a] = nombre(s, /ajouter (\d+)/), [R] = nombre(s, /est \$(-?\d+)\$/), M = R - a * a, avec = `Avec $x$ au départ, le carré $(x + ${a})^2$ donne`;
      return [[[+r + a], 'C\'est le nombre obtenu après la première étape. On demande celui que l\'on a choisi au départ.'], [[o.fraction(R, 2 * a)], avec + (R === 2 * a * a ? ' quatre termes, dont deux en $x$ et un sans $x$. Reprends le développement.' : ' aussi un terme sans $x$. Retire-le du résultat avant de diviser.')], [[o.fraction(M, a)], `${avec} deux produits en $x$, pas un seul. Reprends le développement.`], [[M], 'Avec $x$ au départ, tu as trouvé le terme en $x$ tout entier. Il reste à diviser pour isoler $x$.']];
    }],
    ['Développer une expression avec', () => [[['6'], 'Tu as additionné les deux termes en $x^2$. Le signe $-$ change le signe de tous les termes du second produit.'], [['4'], 'C\'est le terme en $x^2$ du premier carré. Il reste à tenir compte du second produit.'], [['11', '12'], 'C\'est un autre nombre de l\'expression réduite. On demande celui qui multiplie $x^2$.']]]
  ];

  Object.assign(G, {
    fautes_N2(q, o) {
      const plat = (x) => String(x).replace(/[\u00a0\u202f]/g, ' '), titre = plat(q.title), regle = ERREURS.find(([t]) => titre.startsWith(t));
      if (!regle) return [];
      const s = plat(q.statement).replace(/<svg[\s\S]*?<\/svg>/g, ''), juste = String(q.answer).replace(/\s/g, '');
      const P = [...s.matchAll(/\(([^()$]*x[^()$]*)\)/g)].map((m) => lire(m[1])).filter(Boolean);
      return regle[1](P, s, juste, o).filter(Boolean)
        .map(([r, m]) => ({ a: r.map((x) => (Array.isArray(x) ? o.polynome(x) : typeof x === 'number' ? o.decimal(x) : x)).filter((x) => x !== juste), m })).filter((f) => f.a.length);
    },

    familles_N2() {
      return {
        1: [
          () => {
            const [bon, ...autres] = melange(phrases()), [phrase, expr, ordre, v] = bon, vers = rnd(0, 1);
            return qcm({
              title: 'Associer une phrase et une expression', skill: 'Traduire une phrase par une expression littérale',
              statement: vers ? `Quelle expression traduit cette phrase ?\n\n« ${phrase} »` : `Quelle phrase décrit cette expression ?\n\n$$${expr}$$`,
              bon: vers ? `$${expr}$` : phrase,
              faux: autres.map((w) => (vers ? [`$${w[1]}$`, `Avec cette expression, ${w[2]}. Ce n'est pas ce que dit la phrase.`] : [w[0], `Cette phrase décrit un autre calcul : ${w[2]}.`])),
              hint1: vers ? 'Le premier mot de la phrase annonce la **dernière** opération du calcul.' : 'Quelle est la **dernière** opération de ce calcul ? Son nom commence la phrase.',
              hint2: `Fais un essai avec $x = 10$ : ${vers ? 'en suivant la phrase' : 'avec l\'expression'}, on trouve $${v}$. Quel choix donne aussi $${v}$ ?`,
              solution: `${vers ? 'Dans cette phrase' : 'Dans ce calcul'}, ${ordre}.\n\nL'expression $${expr}$ est donc **${phrase}**.\n\n**À retenir.** Le premier mot de la phrase annonce la dernière opération.`
            });
          },
          () => {
            // [membre de gauche, membre de droite, valeur essayée, calcul de gauche, calcul de droite, résultats, développement juste]
            const [g, d, x, cg, cd, M, N, juste] = cherche(() => {
              const v = rnd(2, 5), a = rnd(2, 9), b = rnd(2, 6), k = rnd(2, 4), u = v + a, c = v + 2 * a + rnd(1, 9), aa = a * a;
              return pick([
                [`(x + ${a})^2`, `x^2 + ${aa}`, v, `(${v} + ${a})^2 = ${u}^2`, `${v}^2 + ${aa} = ${v * v} + ${aa}`, u * u, v * v + aa, poly([1, 2 * a, aa])],
                [`(x - ${a})^2`, `x^2 - ${aa}`, u, `(${u} - ${a})^2 = ${v}^2`, `${u}^2 - ${aa} = ${u * u} - ${aa}`, v * v, u * u - aa, poly([1, -2 * a, aa])],
                [`(${k}x)^2`, `${k}x^2`, v, `(${k} \\times ${v})^2 = ${k * v}^2`, `${k} \\times ${v}^2 = ${k} \\times ${v * v}`, k * k * v * v, k * v * v, `${k * k}x^2`],
                [`${c} - (x - ${a})`, `${c} - x - ${a}`, u, `${c} - (${u} - ${a}) = ${c} - ${v}`, `${c} - ${u} - ${a} = ${c - u} - ${a}`, c - v, c - u - a, `${c} - x + ${a}`],
                [`${k}(x + ${a})`, `${k}x + ${a}`, v, `${k} \\times (${v} + ${a}) = ${k} \\times ${u}`, `${k} \\times ${v} + ${a} = ${k * v} + ${a}`, k * u, k * v + a, `${k}x + ${k * a}`],
                [`x(x + ${a})`, `x^2 + ${a}`, v, `${v} \\times (${v} + ${a}) = ${v} \\times ${u}`, `${v}^2 + ${a} = ${v * v} + ${a}`, v * u, v * v + a, `x^2 + ${a}x`],
                [`(x + ${b + 1})(x + ${b})`, `x^2 + ${b * b + b}`, v, `(${v} + ${b + 1}) \\times (${v} + ${b}) = ${v + b + 1} \\times ${v + b}`, `${v}^2 + ${b * b + b} = ${v * v} + ${b * b + b}`, (v + b + 1) * (v + b), v * v + b * b + b, poly([1, 2 * b + 1, b * b + b])]
              ]);
            }, ([, , x, , , m, n]) => x <= 12 && Math.max(m, n) <= 150 && ![0, m, n].includes(Math.abs(m - n)) && n !== 0);
            const p = prenom(), max = Math.max(M, N), min = Math.min(M, N);
            return exo({
              title: 'Tester une égalité avec un nombre', skill: 'Contrôler un développement avec une valeur', placeholder: 'Un nombre',
              statement: `${p.nom} pense que cette égalité est vraie pour tous les nombres $x$.\n\n$$${g} = ${d}$$\n\nPour vérifier, ${p.il} calcule chaque membre avec $x = ${x}$. **Quel est l'écart entre les deux résultats ?**`,
              answer: String(max - min),
              hint1: `Remplace $x$ par $${x}$ à gauche, puis à droite. Calcule d'abord ce qui est entre parenthèses.`,
              hint2: `À gauche : $${cg}$. À droite : $${cd}$. Termine ces deux calculs, puis compare.`,
              solution: `On calcule chaque membre avec $x = ${x}$.\n\n- À gauche : $${cg}$, soit $${M}$.\n- À droite : $${cd}$, soit $${N}$.\n\nL'écart est $${max} - ${min} = ${max - min}$. Un seul essai suffit : cette égalité n'est **pas** vraie pour tous les nombres.\n\n**Développement juste** : $${g} = ${juste}$.`,
              fautes: [
                { a: M, m: 'C\'est le résultat du membre de gauche seul. Calcule aussi le membre de droite, puis compare-les.' },
                { a: N, m: 'C\'est le résultat du membre de droite seul. Calcule aussi le membre de gauche, puis compare-les.' },
                { a: M + N, m: 'Tu as additionné les deux résultats. Un écart se trouve avec une soustraction.' },
                { a: '0', m: 'Les deux membres ne donnent pas le même nombre. Refais le calcul de gauche : d\'abord ce qui est entre parenthèses.' }
              ]
            });
          },
          () => {
            const f = rnd(0, 3), a = rnd(2, 9), k = rnd(3, 9, [a]), h = f % 2 ? k : 'x', g = f === 2 ? '2x' : 'x';
            const aire = (l) => `$${l}$ est une longueur, pas une aire`, somme = 'C\'est la somme de la hauteur et de la largeur. Une aire se calcule avec un produit.', trois = 'Les trois longueurs ont été multipliées entre elles. Les aires des deux morceaux s\'ajoutent.';
            const total = `On multiplie la hauteur $${h}$ par la largeur totale $${g} + ${a}$.`, tourne = 'C\'est la largeur multipliée par la hauteur.';
            const [V, F] = [
              [[[`x(x + ${a})`, total], [`(x + ${a}) \\times x`, tourne], [`x^2 + ${a}x`, `On ajoute les aires des deux morceaux : $x \\times x = x^2$ et $${a} \\times x = ${a}x$.`]],
                [[`x^2 + ${a}`, `${aire(a)} : le morceau orange a pour aire $${a}x$.`], [`2x + ${a}`, somme], [`${a}x^2`, trois]]],
              [[[`${k}(x + ${a})`, total], [`(x + ${a}) \\times ${k}`, tourne], [`${k}x + ${k * a}`, `On ajoute les aires des deux morceaux : $${k} \\times x = ${k}x$ et $${k} \\times ${a} = ${k * a}$.`]],
                [[`${k}x + ${a}`, `${aire(a)} : le morceau orange a pour aire $${k} \\times ${a} = ${k * a}$.`], [`x + ${k * a}`, `${aire('x')} : le morceau bleu a pour aire $${k}x$.`], [`${k} + x + ${a}`, somme], [`${k * a}x`, trois]]],
              [[[`x(2x + ${a})`, total], [`(2x + ${a}) \\times x`, tourne], [`2x^2 + ${a}x`, `On ajoute les aires des deux morceaux : $2x \\times x = 2x^2$ et $${a} \\times x = ${a}x$.`]],
                [[`2x^2 + ${a}`, `${aire(a)} : le morceau orange a pour aire $${a}x$.`], [`2x + ${a}x`, `${aire('2x')} : le morceau bleu a pour aire $2x \\times x = 2x^2$.`], [`3x + ${a}`, somme]]],
              [[[`${k}(x - ${a})`, `La partie bleue a pour largeur $x - ${a}$ et pour hauteur $${k}$.`], [`(x - ${a}) \\times ${k}`, tourne], [`${k}x - ${k * a}`, `On retire du grand rectangle le morceau en pointillés : $${k} \\times x - ${k} \\times ${a}$.`]],
                [[`${k}x - ${a}`, `${aire(a)} : le morceau en pointillés a pour aire $${k} \\times ${a} = ${k * a}$.`], [`x - ${k * a}`, `${aire('x')} : le grand rectangle a pour aire $${k}x$.`], [`${k} + x - ${a}`, somme]]]
            ][f];
            const n = rnd(1, 3), H = h === 'x' ? 80 : 34 + 7 * k, X = f === 2 ? 160 : h === 'x' ? 80 : f === 3 ? 200 : 120, A = 36 + 5 * a, D = X - A;
            const dessin = f === 3
              ? rect(D, 0, A, H, { c: C.gris, d: '5 4', w: 1.6 }) + rect(0, 0, D, H, BLEU) + T(D + A / 2, H + 18, a) + L(0, -10, X, -10, { c: C.gris, w: 1.4 }) + L(0, -15, 0, -5, { c: C.gris, w: 1.4 }) + L(X, -15, X, -5, { c: C.gris, w: 1.4 }) + T(X / 2, -18, 'x')
              : rect(0, 0, X, H, BLEU) + rect(X, 0, A, H, ORANGE) + T(X / 2, -10, g) + T(X + A / 2, -10, a);
            const dit = f === 3 ? `Rectangle de hauteur ${k} et de largeur totale x. À droite, un morceau de largeur ${a}, en pointillés, est retiré. Le reste est en bleu.` : `Rectangle de hauteur ${h} partagé en deux morceaux : le bleu, de largeur ${g}, et l'orange, de largeur ${a}.`;
            return multi({
              titre: 'Deux façons d\'écrire une aire', competence: 'Relier une figure, un produit et une somme',
              sujet: `Les longueurs sont en centimètres.${fig(dit, dessin + T(-14, H / 2 + 5, h))}`,
              question: `Quelles expressions donnent l'aire ${f === 3 ? 'de la partie bleue' : 'du grand rectangle'}, en cm² ?`,
              propositions: [...tire(V, n).map(([t, p]) => ({ t: `$${t}$`, v: true, p })), ...tire(F, 4 - n).map(([t, p]) => ({ t: `$${t}$`, v: false, p }))],
              indice: f === 3 ? 'Deux chemins : trouver la largeur de la partie bleue, ou retirer une aire à une autre.' : 'Deux chemins : multiplier la hauteur par la largeur totale, ou ajouter les aires des deux morceaux.',
              indice2: f === 3 ? `La partie bleue a pour largeur $x - ${a}$. Le grand rectangle a pour aire $${k} \\times x$, le morceau en pointillés $${k} \\times ${a}$.` : `La largeur totale est $${g} + ${a}$. Le morceau bleu a pour aire $${g} \\times ${h}$, le morceau orange $${a} \\times ${h}$.`
            });
          }
        ],
        2: [
          () => {
            const Q = '\\square', f = rnd(0, 4), [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([a, b]) => a !== b && (f || a * b !== a + 2 * b) && (f < 4 || (b !== 2 * a && a !== 2 * b)) && (f < 2 || f > 3 || (a > 2 && a !== 4))), k = rnd(2, 5, [-1, 0, 1].map((e) => a + e - a / b)), p = a * b, c = a * a;
            const enX = 'C\'est le nombre qui multiplie $x$ dans le résultat. Il regroupe deux termes : regarde plutôt le terme sans $x$.', tout = `C'est le terme sans $x$ tout entier. Il vient d'un produit de deux facteurs : le nombre caché est l'un d'eux.`;
            const autres = [{ a: b, m: 'C\'est le nombre de l\'autre parenthèse. Cherche par quoi le multiplier pour obtenir le terme sans $x$.' }, ...(a > 2 ? [{ a: p - b, m: 'Tu as fait une soustraction. Le terme sans $x$ vient d\'un produit : c\'est une division qui permet de remonter.' }] : [])];
            const carre = [{ a: c, m: 'C\'est le terme sans $x$ tout entier. Cherche le nombre positif qui, multiplié par lui-même, donne ce résultat.' }, { a: c / 2, m: 'Tu as divisé par $2$. Le terme sans $x$ vient d\'un nombre multiplié par lui-même.' }];
            // [membre de gauche, résultat développé, d'où vient le terme sans x, calcul du nombre caché, contrôle avec les termes en x, erreurs]
            const [g, d, vient, calcul, controle, fautes] = [
              () => [`(x + ${Q})(x + ${b})`, [1, a + b, p], `$${Q} \\times ${b}$`, `$${p} \\div ${b} = ${a}$`, `$${a}x + ${b}x = ${a + b}x$`, [{ a: a + b, m: enX }, { a: p, m: tout }, ...autres]],
              () => [`(${k}x + ${Q})(x + ${b})`, [k, k * b + a, p], `$${Q} \\times ${b}$`, `$${p} \\div ${b} = ${a}$`, `$${k}x \\times ${b} + ${a} \\times x = ${k * b}x + ${a}x = ${k * b + a}x$`, [{ a: k * b + a, m: enX }, { a: p, m: tout }, { a: k * b + a - b, m: `Tu as calculé $${k * b + a} - ${b}$. Or $${b}$ multiplie $${k}x$, pas $x$ : ce produit donne $${k * b}x$.` }, ...autres]],
              () => [`(x + ${Q})^2`, [1, 2 * a, c], `$${Q} \\times ${Q}$, car $(x + ${Q})^2 = (x + ${Q})(x + ${Q})$`, `$${a} \\times ${a} = ${c}$`, `$${a}x + ${a}x = ${2 * a}x$`, [{ a: 2 * a, m: 'C\'est le nombre qui multiplie $x$ dans le résultat. Or un carré donne deux produits en $x$, pas un seul.' }, ...carre]],
              () => [`(x - ${Q})(x + ${Q})`, [1, 0, -c], `$-${Q} \\times ${Q}$`, `$${a} \\times ${a} = ${c}$`, `$${a}x - ${a}x = 0$`, carre],
              () => [`(x - ${Q})(x + ${b})`, [1, b - a, -p], `$-${Q} \\times ${b}$`, `$${p} \\div ${b} = ${a}$`, `$${b}x - ${a}x = ${poly([b - a, 0])}$`, [{ a: [b - a, a - b], m: enX }, { a: p, m: tout }, ...autres]]
            ][f]();
            const t = d[2] < 0 ? `$-${-d[2]}$` : `$${d[2]}$`;
            return exo({
              title: 'Un nombre caché dans une parenthèse', skill: 'Remonter d\'un développement à ses facteurs', placeholder: 'Un nombre',
              statement: `Cette égalité est vraie pour tous les nombres $x$. ${f === 3 ? 'Le même nombre positif y est caché deux fois.' : 'Un nombre positif y est caché.'}\n\n$$${g} = ${poly(d)}$$\n\n**Quel nombre faut-il écrire à la place de $${Q}$ ?**`,
              answer: String(a),
              hint1: 'Imagine que tu développes le membre de gauche. Quel produit donne le terme sans $x$ ?',
              hint2: `Le terme sans $x$ vient de ${vient}. Dans le résultat, il vaut ${t}.`,
              solution: `Le terme sans $x$ vient de ${vient}. Il vaut ${t}, et ${calcul}. Le nombre caché est **${a}**.\n\n**Contrôle avec les termes en $x$** : ${controle}. C'est bien ce que donne le résultat.`,
              fautes
            });
          },
          () => {
            const base = { title: 'Écrire un entier avec une lettre', skill: 'Traduire une propriété des entiers par une expression' };
            if (rnd(0, 2)) {
              const { nom, bon, preuve, ok, regle, faux } = toujours(), F = tire(faux, 3).map(([t, val]) => { let n = 1; while (ok(val(n))) n++; return [t, n, val(n)]; });
              return qcm(Object.assign(base, {
                statement: `$n$ désigne un nombre entier positif. Quelle expression donne **toujours** ${nom}, quelle que soit la valeur de $n$ ?`,
                bon: `$${bon}$`, faux: F.map(([t, n, v]) => [`$${t}$`, `Essaie $n = ${n}$ : on trouve $${v}$, et ce n'est pas ${nom}. Un seul contre-exemple suffit pour écarter ce choix.`]),
                hint1: 'Le mot « toujours » compte : un seul essai raté suffit pour écarter une expression.', hint2: `${regle} Quel choix peut s'écrire ainsi ?`,
                solution: `${regle} ${preuve === bon ? `C'est la forme de $${bon}$` : `Or $${bon} = ${preuve}$`} : cette expression convient pour tous les entiers.\n\nLes autres choix ont chacun un contre-exemple :\n\n${F.map(([t, n, v]) => `- $${t}$ donne $${v}$ pour $n = ${n}$ ;`).join('\n').replace(/ ;$/, '.')}`
              }));
            }
            const [quoi, bon, v, raison, faux] = pick(DESIGNER);
            return qcm(Object.assign(base, {
              statement: `$n$ désigne un nombre entier. Quelle expression désigne **${quoi}** ?`, bon: `$${bon}$`, faux: melange(faux).map(([t, m]) => [`$${t}$`, m]),
              hint1: 'Écris d\'abord, avec la lettre $n$, chaque entier dont parle la phrase. Assemble-les ensuite.', hint2: `Fais un essai avec $n = 10$ : la phrase donne $${v}$. Quel choix donne aussi $${v}$ ?`,
              solution: `${raison}\n\nL'expression cherchée est **$${bon}$**. Contrôle avec $n = 10$ : la phrase et l'expression donnent toutes les deux $${v}$.`
            }));
          },
          () => {
            const a = rnd(3, 9), b = rnd(2, 12, [a, a * a]), k = rnd(2, 5, [a]), h = Math.max(3, k), s = pick([1, -1]), c = a * a, X = 'le nombre choisi', B = s > 0 ? `Ajouter $${b}$` : `Soustraire $${b}$`, sb = `${s > 0 ? '+' : '-'} ${b}`;
            const tout = 'La multiplication porte sur tout le résultat précédent. Écris-le entre parenthèses avant de le multiplier.', deux = 'Tu as multiplié un seul terme de la parenthèse. Chacun des deux termes est multiplié.';
            const quatre = 'Un carré est un produit : écris deux fois la parenthèse, puis fais les quatre produits.', croise = 'Un carré donne deux produits en $x$, un pour chaque parenthèse. Tu n\'en as compté qu\'un.';
            // [étapes et leurs résultats], calcul intermédiaire, coefficients, erreurs
            const [E, inter, R, fautes] = pick([
              () => [[[`Ajouter $${a}$`, `x + ${a}`], [`Multiplier le résultat par ${X}`, `x(x + ${a})`], [B, `x(x + ${a}) ${sb}`]], '', [1, a, s * b], [[[a + 1, s * b], tout], [[1, 0, a + s * b], deux]]],
              () => [[[`Multiplier par $${k}$`, `${k}x`], [`Soustraire $${a}$`, `${k}x - ${a}`], [`Multiplier le résultat par ${X}`, `x(${k}x - ${a})`]], '', [k, -a, 0], [[[k - a, 0], tout], [[k, 0, -a], deux]]],
              () => [[[`Ajouter $${a}$`, `x + ${a}`], ['Élever le résultat au carré', `(x + ${a})^2`], [`Soustraire $${b}$`, `(x + ${a})^2 - ${b}`]], `x^2 + ${a}x + ${a}x + ${c} - ${b}`, [1, 2 * a, c - b], [[[1, 0, c - b], quatre], [[1, a, c - b], croise]]],
              () => [[[`Soustraire $${a}$`, `x - ${a}`], ['Élever le résultat au carré', `(x - ${a})^2`], [`Ajouter $${b}$`, `(x - ${a})^2 + ${b}`]], `x^2 - ${a}x - ${a}x + ${c} + ${b}`, [1, -2 * a, c + b], [[[1, 0, c + b], quatre], [[1, 0, b - c], quatre], [[1, -a, c + b], croise], [[1, -2 * a, b - c], `Le dernier produit est $(-${a}) \\times (-${a})$ : le produit de deux nombres négatifs est positif.`]]],
              () => [[[`Ajouter $${a}$`, `x + ${a}`], [`Multiplier le résultat par $${k}$`, `${k}(x + ${a})`], [`Soustraire ${X}`, `${k}(x + ${a}) - x`]], `${k}x + ${k * a} - x`, [k - 1, k * a], [[[k - 1, a], deux], [[0, k * a], tout]]],
              () => [[[`Ajouter $${a}$`, `x + ${a}`], [`Multiplier le résultat par $${k}$`, `${k}(x + ${a})`], [`Soustraire le carré du nombre choisi`, `${k}(x + ${a}) - x^2`]], `${k}x + ${k * a} - x^2`, [-1, k, k * a], [[[-1, k, a], deux], [[-1, 1, k * a], tout]]],
              () => [[[`Multiplier par $${h}$`, `${h}x`], ['Élever le résultat au carré', `(${h}x)^2`], [B, `(${h}x)^2 ${sb}`]], `${h}x \\times ${h}x ${sb}`, [h * h, 0, s * b], [[[h, 0, s * b], `Le carré porte sur $${h}x$ tout entier. Écris $${h}x \\times ${h}x$, puis calcule.`], [[2 * h, 0, s * b], 'Tu as doublé au lieu d\'élever au carré. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.']]]
            ])();
            const brut = E[2][1], fin = poly(R);
            return exo({
              title: 'Du programme de calcul à l\'expression', skill: 'Traduire un programme de calcul, puis développer', answerType: 'developpement', placeholder: 'Une expression avec x',
              statement: `Voici un programme de calcul.\n\n- Choisir un nombre.\n${E.map(([t]) => `- ${t}.`).join('\n')}\n\nOn note $x$ le nombre choisi. **Écrire le résultat du programme en fonction de $x$, sous une forme développée et réduite.**`,
              answer: repPoly(R),
              hint1: 'Écris le résultat après chaque ligne. S\'il contient deux termes, mets-le entre parenthèses avant de le multiplier ou de l\'élever au carré.',
              hint2: `À la fin du programme, on a $${brut}$. Il reste à développer, puis à réduire.`,
              solution: `On suit le programme avec $x$.\n\n- Choisir un nombre : $x$.\n${E.map(([t, e]) => `- ${t} : on obtient $${e}$.`).join('\n')}\n\nOn développe et on réduit :${suite(brut, ...(inter ? [inter] : []), fin)}Le programme donne toujours $${fin}$.`,
              fautes: fautes.map(([p, m]) => ({ a: repPoly(p), m }))
            });
          }
        ],
        3: [
          () => {
            const [propriete, etapes] = pick(PREUVES);
            return ordre({
              titre: 'Remettre dans l\'ordre une preuve sur les entiers', competence: 'Rédiger une preuve avec des lettres', redaction: true,
              sujet: `Voici, dans le désordre, la preuve de cette propriété :\n\n« ${propriete} »`, etapes: [...etapes.map(tenir), `Donc ${propriete[0].toLowerCase()}${propriete.slice(1)}`],
              indice: 'Une preuve commence par donner un nom aux nombres. Elle finit par la phrase à prouver.',
              retenir: 'La lettre désigne un entier **quelconque** : un seul calcul prouve la propriété pour tous les entiers.'
            });
          },
          () => {
            const n = rnd(1, 4);
            return multi({
              titre: 'Vraie pour tous les nombres ?', competence: 'Reconnaître une identité, trouver un contre-exemple', sujet: 'Voici cinq égalités.', question: 'Quelles égalités sont vraies pour tous les nombres $x$ ?',
              propositions: tire(egalites(), 5).map((e, i) => e[i < n ? 0 : 1]),
              indice: 'Essaie chaque égalité avec $x = 2$, puis avec $x = 3$. Un seul échec suffit pour l\'écarter.',
              indice2: `Il faut garder $${n}$ ${pl(n, 'égalité')}. Un essai réussi ne prouve rien : développe et réduis les deux membres.`
            });
          },
          () => {
            const [long, large] = cherche(() => [pick([20, 24, 25, 30, 32, 35, 40, 45, 50, 60]), pick([10, 12, 15, 18, 20, 25, 30])], ([u, v]) => v < u && v > 0.35 * u), v = rnd(1, 2), S = long * large, s = long + v * large, vx = v > 1 ? '2x' : 'x';
            const W = 240, H = W * large / long, e = 20, X = v > 1 ? [58, 150] : [84], Y = 0.42 * H - e / 2, bords = [0, ...X.flatMap((x) => [x, x + e]), W], PRE = { fond: C.vert, f: 0.25, w: 1.6 }, INC = { c: C.rouge, t: 16 };
            let d = T(W / 2, -10, `${long} m`) + T(-9, H / 2 + 5, `${large} m`, { a: 'end' }) + T(W + 10, Y + e / 2 + 5, 'x', { ...INC, a: 'start' }) + X.map((x) => T(x + e / 2, H + 17, 'x', INC)).join('');
            for (let i = 0; i < bords.length; i += 2) d += rect(bords[i], 0, bords[i + 1] - bords[i], Y, PRE) + rect(bords[i], Y + e, bords[i + 1] - bords[i], H - Y - e, PRE);
            const fin = poly([v, -s, S]);
            return exo({
              title: 'La pelouse entre les allées', skill: 'Exprimer une aire et la développer', answerType: 'developpement', placeholder: 'Une expression avec x',
              statement: `Un jardin rectangulaire mesure $${long}$ m sur $${large}$ m. ${v > 1 ? 'Trois allées de même largeur $x$, en mètres, le traversent : deux dans un sens, une dans l\'autre.' : 'Deux allées de même largeur $x$, en mètres, se croisent à angle droit.'} Le reste est de la pelouse, en vert sur la figure.${fig(`Jardin rectangulaire de ${long} m sur ${large} m vu de dessus. Allées de largeur x : ${v} dans le sens de la hauteur, 1 dans le sens de la longueur. La pelouse, en vert, est en ${2 * v + 2} morceaux.`, d)}**Quelle est l'aire de la pelouse, en m², en fonction de $x$ ?** Donner une expression développée et réduite.`,
              answer: repPoly([v, -s, S]),
              hint1: 'Imagine que l\'on pousse les morceaux de pelouse les uns contre les autres. Quelle figure forment-ils, et quelles sont ses dimensions ?',
              hint2: `Ils forment un rectangle de $${long} - ${vx}$ sur $${large} - x$. Développe le produit de ces deux longueurs.`,
              solution: `On pousse les morceaux les uns contre les autres : ils forment un rectangle de $${long} - ${vx}$ sur $${large} - x$. Son aire est :${suite(`(${long} - ${vx})(${large} - x)`, `${poly([S])} - ${long}x - ${v > 1 ? 2 * large : large}x + ${v > 1 ? '2' : ''}x^2`, fin)}L'aire de la pelouse est $${fin}$, en m².\n\n**Autre chemin.** On retire du jardin l'aire de chaque allée. ${v > 1 ? 'Les deux croisements sont alors retirés deux fois. On les ajoute une fois : c\'est le terme $2x^2$.' : 'Le croisement est alors retiré deux fois. On l\'ajoute une fois : c\'est le terme $x^2$.'}`,
              fautes: [
                { a: repPoly([0, -s, S]), m: `Tu as retiré les allées une par une. Regarde ${v > 1 ? 'les croisements : ils ont été retirés' : 'le croisement : il a été retiré'} deux fois.` },
                { a: repPoly([-v, -s, S]), m: `En retirant chaque allée, on enlève déjà ${v > 1 ? 'les croisements une fois de trop. Il faut les ajouter, pas les' : 'le croisement une fois de trop. Il faut l\'ajouter, pas le'} retirer encore.` },
                { a: [repPoly([-v, s, 0]), repPoly([0, s, 0])], m: 'C\'est l\'aire des allées. On demande celle de la pelouse, c\'est-à-dire de tout le reste.' },
                { a: repPoly([v, 0, S]), m: 'Le produit de deux différences donne quatre termes. Il te manque les deux termes en $x$.' },
                ...(v > 1 ? [{ a: repPoly([1, -long - large, S]), m: 'Tu as compté deux allées. Il y en a trois : deux dans un sens, une dans l\'autre.' }] : [])
              ]
            });
          },
          () => {
            const Q = '\\square', a = rnd(3, 9, [5]), b = rnd(2, 9, [a]), k = rnd(3, 9), c = a * a, [p, q] = prenoms(2), fois = 'multiplier le résultat par le nombre choisi', carre = 'élever le résultat au carré', demi = (o) => `Développer $(x ${o} ${a})^2$ donne deux produits en $x$, pas un seul.`, parti = `$${c}$ est le terme sans $x$ du carré. Or le premier programme le soustrait : il disparaît.`;
            // [premier programme, second programme, nombre caché, première expression, son développement, seconde expression, son développement, erreurs]
            const [A, B, juste, ea, da, eb, db, fautes] = pick([
              () => [`ajouter $${a}$, ${carre}, soustraire $${c}$`, `ajouter $${Q}$, ${fois}`, 2 * a, `(x + ${a})^2 - ${c}`, `x^2 + ${a}x + ${a}x + ${c} - ${c} = x^2 + ${2 * a}x`, `x(x + ${Q})`, `x^2 + ${Q} \\times x`, [[a, demi('+')], [c, parti]]],
              () => [`soustraire $${a}$, ${carre}, soustraire $${c}$`, `soustraire $${Q}$, ${fois}`, 2 * a, `(x - ${a})^2 - ${c}`, `x^2 - ${a}x - ${a}x + ${c} - ${c} = x^2 - ${2 * a}x`, `x(x - ${Q})`, `x^2 - ${Q} \\times x`, [[a, demi('-')], [c, parti]]],
              () => [`ajouter $${a}$, ${carre}, soustraire le carré du nombre choisi`, `multiplier par $${Q}$, ajouter $${c}$`, 2 * a, `(x + ${a})^2 - x^2`, `x^2 + ${a}x + ${a}x + ${c} - x^2 = ${2 * a}x + ${c}`, `${Q} \\times x + ${c}`, '', [[a, demi('+')], [c, `$${c}$ est déjà ajouté dans le second programme. Cherche le nombre qui multiplie $x$ dans le premier, une fois développé.`]]],
              () => [`ajouter $${a}$, ${carre}`, `ajouter $${2 * a}$, ${fois}, ajouter $${Q}$`, c, `(x + ${a})^2`, `x^2 + ${a}x + ${a}x + ${c} = x^2 + ${2 * a}x + ${c}`, `x(x + ${2 * a}) + ${Q}`, `x^2 + ${2 * a}x + ${Q}`, [[2 * a, `Ce nombre est déjà ajouté au début du second programme. Cherche le terme sans $x$ de $(x + ${a})^2$.`], [a, `Le terme sans $x$ de $(x + ${a})^2$ est un produit de deux facteurs, pas $${a}$ seul.`]]],
              () => [`multiplier le nombre augmenté de $${a}$ par le nombre diminué de $${a}$`, `élever au carré, soustraire $${Q}$`, c, `(x + ${a})(x - ${a})`, `x^2 - ${a}x + ${a}x - ${c} = x^2 - ${c}`, `x^2 - ${Q}`, '', [[a, `Le terme sans $x$ vient d'un produit de deux facteurs, pas de $${a}$ seul.`], [2 * a, `Le terme sans $x$ est le produit $${a} \\times ${a}$, et non la somme.`]]],
              () => [`multiplier le nombre augmenté de $${a}$ par le nombre augmenté de $${b}$, soustraire $${a * b}$`, `ajouter $${Q}$, ${fois}`, a + b, `(x + ${a})(x + ${b}) - ${a * b}`, `x^2 + ${b}x + ${a}x + ${a * b} - ${a * b} = x^2 + ${a + b}x`, `x(x + ${Q})`, `x^2 + ${Q} \\times x`, [[a * b, `$${a * b}$ est le terme sans $x$. Or le premier programme le soustrait : il disparaît.`], [[a, b], 'Le développement donne deux produits en $x$. Tu n\'en as compté qu\'un.']]],
              () => [`ajouter $${a}$, multiplier le résultat par $${k}$, soustraire le nombre choisi`, `multiplier par $${Q}$, ajouter $${k * a}$`, k - 1, `${k}(x + ${a}) - x`, `${k}x + ${k * a} - x = ${k - 1}x + ${k * a}`, `${Q} \\times x + ${k * a}`, '', [[k, 'Le premier programme soustrait aussi le nombre choisi, à la fin. Tiens-en compte dans les termes en $x$.'], [k + 1, 'Le nombre choisi est soustrait à la fin du premier programme, pas ajouté.']]]
            ])();
            return exo({
              title: 'Deux programmes toujours d\'accord', skill: 'Comparer deux programmes de calcul', placeholder: 'Un nombre',
              statement: `${p.nom} et ${q.nom} partent du même nombre et suivent deux programmes.\n\n- **Programme ${p.de}** : ${A}.\n- **Programme ${q.de}** : ${B}.\n\nLes deux résultats sont égaux, quel que soit le nombre choisi. **Quel nombre est caché par $${Q}$ ?**`,
              answer: String(juste),
              hint1: 'Note $x$ le nombre choisi et écris le résultat de chaque programme. Que faut-il pour que les deux expressions soient toujours égales ?',
              hint2: `Le premier programme donne $${ea}$, le second $${eb}$. Développe et réduis, puis compare.`,
              solution: `On note $x$ le nombre choisi. Le programme ${p.de} donne :${suite(ea, ...da.split(' = '))}Le programme ${q.de} donne $${eb}${db ? ` = ${db}` : ''}$.\n\nLes deux expressions sont égales pour tous les nombres $x$ quand le nombre caché est **${juste}**.\n\nUn essai avec un nombre permet aussi de le trouver. Mais seul le calcul avec $x$ prouve que les deux programmes sont **toujours** d'accord.`,
              fautes: fautes.map(([r, m]) => ({ a: r, m }))
            });
          }
        ],
        4: [
          () => {
            const [p, q, w] = cherche(() => [rnd(1, 3), rnd(1, 3), rnd(6, 12)], ([p, q, w]) => p * q > 1 && p * q !== w), D = p * q * w, u = 34, v = 30, devine = rnd(0, 1), bas = q * w, B = { fond: C.bleu, f: 0.35, w: 1.4 }, R = { fond: C.rouge, f: 0.35, w: 1.4 };
            let d = '';
            for (let i = 0; i <= q + 3; i++) d += L(0, i * v, (p + 3) * u, i * v, { c: C.gris, w: 0.7 });
            for (let j = 0; j <= p + 3; j++) d += L(j * u, 0, j * u, (q + 3) * v, { c: C.gris, w: 0.7 });
            d += rect(u, v, u, v, B) + rect((p + 1) * u, (q + 1) * v, u, v, B) + rect((p + 1) * u, v, u, v, R) + rect(u, (q + 1) * v, u, v, R) + rect(u, v, (p + 1) * u, (q + 1) * v, { w: 2.6 }) + T(1.5 * u, 1.5 * v + 5, 'n', { t: 16 });
            const figure = fig(`Extrait du tableau : un rectangle de ${q + 1} lignes et ${p + 1} colonnes est encadré. Deux coins sont bleus, en haut à gauche, où est écrit n, et en bas à droite. Les deux autres coins sont rouges.`, d);
            const x = (k, s) => `${k > 1 ? k : ''}${s}`, coin = `D'un coin à l'autre, compte les déplacements, pas les cases : avec $${q + 1}$ lignes et $${p + 1}$ colonnes, on descend de $${q}$ et on avance de $${p}$.`;
            const fautes = devine
              ? [{ a: D, m: 'C\'est la différence des deux produits. Écris les quatre coins avec $n$ et le nombre de colonnes.' }, ...(p > 1 && q > 1 ? [{ a: [D / p, D / q], m: 'Tu as tenu compte d\'une seule dimension du rectangle. D\'un coin à l\'autre, on avance vers la droite et on descend.' }] : []), ...[(p + 1) * q, p * (q + 1), (p + 1) * (q + 1)].filter((k) => D % k === 0).map((k) => ({ a: D / k, m: coin }))]
              : [{ a: w, m: 'C\'est ce qu\'on trouverait avec un carré de deux cases sur deux. Ici, le rectangle encadré est plus grand.' }, { a: p * q, m: `Descendre d'une ligne n'ajoute pas $1$ : avec $${w}$ colonnes, la case juste en dessous contient $${w}$ de plus.` }, { a: p + bas, m: 'C\'est l\'écart entre les deux nombres bleus. On demande de comparer les deux produits.' }, { a: [(p + 1) * q * w, p * (q + 1) * w, (p + 1) * (q + 1) * w], m: coin }];
            return exo({
              title: 'Deux produits dans un tableau de nombres', skill: 'Prouver et utiliser une régularité avec une lettre', placeholder: 'Un nombre',
              statement: `Un tableau contient les entiers $1$, $2$, $3$, $4$… écrits dans l'ordre, ligne par ligne, ${devine ? 'mais on ne connaît pas son nombre de colonnes' : `sur $${w}$ colonnes`}. On y encadre, n'importe où, un rectangle de $${q + 1}$ lignes et $${p + 1}$ colonnes.${figure}On multiplie entre eux les deux nombres rouges, puis les deux nombres bleus. La différence « produit rouge − produit bleu » ${devine ? `vaut toujours $${D}$. **Combien le tableau a-t-il de colonnes ?**` : 'est toujours la même. **Combien vaut-elle ?**'}`,
              answer: String(devine ? w : D),
              hint1: 'Écris les quatre coins avec la lettre $n$. Que devient un nombre du tableau quand on avance d\'une case, puis quand on descend d\'une ligne ?',
              hint2: devine ? `Avec $c$ colonnes, les nombres rouges sont $n + ${p}$ et $n + ${x(q, 'c')}$, et le second nombre bleu $n + ${p} + ${x(q, 'c')}$. Développe les deux produits.` : `Les nombres rouges sont $n + ${p}$ et $n + ${bas}$, et le second nombre bleu $n + ${p + bas}$. Développe les deux produits.`,
              solution: devine
                ? `On note $c$ le nombre de colonnes. Avancer d'une case ajoute $1$, descendre d'une ligne ajoute $c$.\n\n- Nombres rouges : $n + ${p}$ et $n + ${x(q, 'c')}$.\n- Nombres bleus : $n$ et $n + ${p} + ${x(q, 'c')}$.\n\nProduit rouge :${suite(`(n + ${p})(n + ${x(q, 'c')})`, `n^2 + ${x(q, 'cn')} + ${x(p, 'n')} + ${p * q}c`)}Produit bleu :${suite(`n(n + ${p} + ${x(q, 'c')})`, `n^2 + ${x(p, 'n')} + ${x(q, 'cn')}`)}La différence est $${p * q}c$, et elle vaut $${D}$. Donc $c = ${D} \\div ${p * q} = ${w}$ : le tableau a **${w} colonnes**.`
                : `On regarde les quatre coins. Avancer d'une case ajoute $1$, descendre d'une ligne ajoute $${w}$.\n\n- Nombres rouges : $n + ${p}$ et $n + ${bas}$.\n- Nombres bleus : $n$ et $n + ${p + bas}$.\n\nProduit rouge :${suite(`(n + ${p})(n + ${bas})`, `n^2 + ${bas}n + ${x(p, 'n')} + ${D}`, `n^2 + ${p + bas}n + ${D}`)}Produit bleu :${suite(`n(n + ${p + bas})`, `n^2 + ${p + bas}n`)}La différence vaut toujours **${D}**, où que soit le rectangle.`,
              fautes
            });
          },
          () => {
            const [a, b] = cherche(() => [rnd(1, 9), rnd(1, 9)], ([a, b]) => Math.abs(a - b) > 1), N = 10 * a + b, M = 10 * b + a, s = a + b, e = Math.abs(a - b), D = 9 * e, parDiff = rnd(0, 1), plus = a > b;
            const [x, y] = plus ? ['a', 'b'] : ['b', 'a'];
            return exo({
              title: 'Un nombre dont on échange les chiffres', skill: 'Écrire un nombre avec ses chiffres, puis réduire', placeholder: 'Un nombre',
              statement: `On choisit un nombre de deux chiffres, puis on échange ses deux chiffres.\n\n${parDiff ? `- Le nouveau nombre vaut $${D}$ de ${plus ? 'moins' : 'plus'} que le premier.\n- La somme des deux chiffres est $${s}$.` : `- La somme des deux nombres est $${N + M}$.\n- Dans le premier nombre, le chiffre des ${plus ? 'dizaines' : 'unités'} dépasse de $${e}$ celui des ${plus ? 'unités' : 'dizaines'}.`}\n\n**Quel est le premier nombre ?**`,
              answer: String(N),
              hint1: 'Avec $a$ dizaines et $b$ unités, un nombre s\'écrit $10a + b$. Comment s\'écrit-il quand on échange ses deux chiffres ?',
              hint2: parDiff ? `La différence des deux nombres se réduit à $9${x} - 9${y}$. Factorise : quel est l'écart entre les deux chiffres ?` : 'La somme des deux nombres se réduit à $11a + 11b$. Factorise : quelle est la somme des deux chiffres ?',
              solution: `On note $a$ le chiffre des dizaines du premier nombre et $b$ celui des unités. Les deux nombres s'écrivent $10a + b$ et $10b + a$.\n\n${parDiff ? `Le plus grand moins le plus petit :${suite(`(10${x} + ${y}) - (10${y} + ${x})`, `10${x} + ${y} - 10${y} - ${x}`, `9${x} - 9${y}`, `9(${x} - ${y})`)}Donc $9(${x} - ${y}) = ${D}$ et $${x} - ${y} = ${e}$.` : `Leur somme est :${suite('(10a + b) + (10b + a)', '11a + 11b', '11(a + b)')}Donc $11(a + b) = ${N + M}$ et $a + b = ${s}$.`}\n\nOn cherche deux chiffres de somme $${s}$ et d'écart $${e}$. Ce sont $${Math.max(a, b)}$ et $${Math.min(a, b)}$, car $${Math.max(a, b)} + ${Math.min(a, b)} = ${s}$ et $${Math.max(a, b)} - ${Math.min(a, b)} = ${e}$. Le chiffre des dizaines est le plus ${plus ? 'grand' : 'petit'} : le premier nombre est **${N}**.\n\n**Contrôle** : ${parDiff ? `$${Math.max(N, M)} - ${Math.min(N, M)} = ${D}$` : `$${N} + ${M} = ${N + M}$`}.`,
              fautes: [
                { a: M, m: 'C\'est le nombre obtenu après l\'échange. Relis ce que l\'énoncé dit du premier nombre.' },
                parDiff ? { a: e, m: 'C\'est l\'écart entre les deux chiffres. Il reste à trouver les chiffres, puis le nombre.' } : { a: s, m: 'C\'est la somme des deux chiffres. Il reste à trouver les chiffres, puis le nombre.' }
              ]
            });
          },
          () => {
            const k = rnd(1, 2), n = rnd(6, 20), t = 2 * k * n + k * k, r = rnd(2, 2 * n - 1), m = t - r, N = n * n + r, p = prenom(), il = p.il, u = 96, z = k > 1 ? 44 : 30, kn = k > 1 ? '2n' : 'n';
            const dessin = rect(0, 0, u, u, BLEU) + rect(u, 0, z, u, ORANGE) + rect(0, u, u, z, ORANGE) + rect(u, u, z, z, ORANGE) + T(u / 2, u / 2 + 5, 'n²', { t: 16 }) + T(u + z / 2, u / 2 + 5, kn) + T(u / 2, u + z / 2 + 5, kn) + T(u + z / 2, u + z / 2 + 5, k * k) + T(u / 2, -8, 'n') + T(u + z / 2, -8, k) + T(-12, u / 2 + 5, 'n') + T(-12, u + z / 2 + 5, k);
            return exo({
              title: 'Un carré de jetons incomplet', skill: 'Mettre en équation avec le carré d\'une somme', placeholder: 'Un nombre de jetons',
              statement: `${p.nom} range ses jetons en carré, avec autant de lignes que de colonnes. Il lui en reste $${r}$.\n\n${il === 'il' ? 'Il' : 'Elle'} recommence avec ${k > 1 ? 'deux lignes et deux colonnes' : 'une ligne et une colonne'} de plus. Cette fois, il lui en manque $${m}$ pour finir le carré.\n\n**Combien ${p.nom} a-t-${il} de jetons ?**`,
              answer: String(N),
              hint1: 'Note $n$ le nombre de lignes du premier carré. Le nombre de jetons s\'écrit alors de deux façons.',
              hint2: `Le nombre de jetons est $n^2 + ${r}$, mais aussi $(n + ${k})^2 - ${m}$. Développe le carré, puis compare.`,
              solution: `On note $n$ le nombre de lignes du premier carré. On développe le second carré :${suite(`(n + ${k})^2`, `n^2 + ${kn} + ${kn} + ${k * k}`, `n^2 + ${2 * k}n + ${k * k}`)}${fig(`Carré de côté n + ${k} partagé en quatre : un carré bleu n², deux rectangles orange ${kn} et un carré orange ${k * k}.`, dessin)}Pour passer d'un carré à l'autre, il faut donc $${2 * k}n + ${k * k}$ jetons. Ce sont les $${r}$ qui restaient et les $${m}$ qui manquent :\n\n$${2 * k}n + ${k * k} = ${r} + ${m} = ${t}$, donc $${2 * k}n = ${t - k * k}$ et $n = ${n}$.\n\n${p.nom} a $${n}^2 + ${r} = ${n * n} + ${r}$, soit **${N} jetons**.\n\n**Contrôle** : $${n + k}^2 - ${m} = ${(n + k) ** 2} - ${m}$, soit $${N}$.`,
              fautes: [
                { a: n, m: 'C\'est le nombre de lignes du premier carré. On demande le nombre total de jetons.' },
                { a: n * n, m: 'C\'est le nombre de jetons du premier carré. Pense à ceux qui restaient.' },
                { a: (n + k) ** 2, m: 'C\'est le nombre de jetons du second carré, une fois fini. Or il en manque.' },
                { a: t, m: 'C\'est le nombre de jetons à ajouter pour passer du premier carré au second. On demande le nombre total.' },
                { a: [n + k], m: 'C\'est le nombre de lignes du second carré. On demande le nombre total de jetons.' }
              ]
            });
          },
          () => {
            const f = rnd(0, 3), [forme, long, w, V, F] = BORDURES[f], n = f % 2 ? rnd(2, 3) : rnd(2, 4), l = long(n), dalles = (k) => (k + 2 * w) * (long(k) + 2 * w) - k * long(k), N = dalles(n), v = rnd(2, 3), deux = w > 1 ? 'de deux rangées' : 'd\'une rangée';
            return multi({
              titre: 'La bordure d\'un bassin', competence: 'Reconnaître des expressions égales en les développant',
              sujet: `Un bassin ${forme}. On l'entoure ${deux} de dalles de la même taille que les carreaux. La figure montre le cas $n = ${n}$.${grille(n + 2 * w, l + 2 * w, (i, j) => (i >= w && i < n + w && j >= w && j < l + w ? C.bleu : C.orange), { u: 26, dit: `Bassin de ${n} carreaux sur ${l}, en bleu, entouré ${deux} de dalles orange.` })}`,
              question: 'Quelles expressions donnent le nombre de dalles, pour toutes les valeurs de $n$ ?',
              propositions: [...tire(V, v).map(([t, p]) => ({ t: `$${t}$`, v: true, p: tenir(p) })), ...tire(F, 5 - v).map(([t, g, p]) => ({ t: `$${t}$`, v: false, p: `${p} ${g(n) === N ? `Pour $n = ${n}$, on trouve bien $${N}$. Mais pour $n = ${n + 1}$, on trouve $${g(n + 1)}$ et non $${dalles(n + 1)}$.` : `Pour $n = ${n}$, on trouve $${g(n)}$ et non $${N}$.`}` }))],
              indice: `Compte les dalles sur la figure, puis teste chaque expression avec $n = ${n}$. Celles qui échouent sont écartées.`,
              indice2: `Avec $n = ${n}$, il y a $${N}$ dalles. Développe et réduis les expressions qui restent : elles doivent toutes donner le même résultat.`
            });
          }
        ]
      };
    }
  });
})();

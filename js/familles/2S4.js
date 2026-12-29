/**
 * 2S4 (2nde, algorithmique et programmation en Python) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, par exécution des programmes affichés : scripts/tests/familles/2S4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, liste, pl, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, polygone, ligne, fleche, T } = G.atelierFigures;
  const py = (...l) => programme(l, 'python'), mono = (s) => `\`${s}\``, range = (n) => Array.from({ length: n }, (_, i) => i + 1);
  /** Nombre de multiples de d de a à b - 1 */
  const mult = (a, b, d) => Math.floor((b - 1) / d) - Math.floor((a - 1) / d);
  /** Erreurs prévues [[nombre faux, message], …] : ni la bonne réponse, ni deux fois le même nombre */
  const ecarts = (r, l) => { const vu = new Set([r]); return l.filter((x) => x && Number.isFinite(x[0]) && !vu.has(x[0]) && vu.add(x[0])).map(([a, m]) => ({ a: String(rep(Math.round(a * 1e6) / 1e6)), m })); };

  // ------------------------------------------------------------------ lecture d'un programme existant
  const lire = (s) => ((s.match(/```python\n([\s\S]*?)```/) || [])[1] || '').trimEnd().split('\n');
  /** Valeur d'une expression Python simple (nombres, noms, parenthèses, + - * / // % **) avec les variables v */
  const val = (e, v = {}) => {
    const t = e.match(/\d+\.?\d*|\w+|\*\*|\/\/|[-+*/%()]/g) || []; let i = 0;
    const atome = () => { const x = t[i++]; if (x === '(') { const y = somme(); i++; return y; } return x in v ? v[x] : Number(x); };
    const puis = () => { const a = atome(); return t[i] === '**' ? (i++, a ** signe()) : a; };
    const signe = () => (t[i] === '-' ? (i++, -signe()) : puis());
    const produit = () => { let a = signe(); while (['*', '/', '//', '%'].includes(t[i])) { const o = t[i++], b = signe(); a = o === '*' ? a * b : o === '/' ? a / b : o === '//' ? Math.floor(a / b) : a - b * Math.floor(a / b); } return a; };
    const somme = () => { let a = produit(); while (t[i] === '+' || t[i] === '-') a = t[i++] === '+' ? a + produit() : a - produit(); return a; };
    return somme();
  };
  /** Condition Python : comparaisons reliées par and ou or */
  const vrai = (c, v) => c.split(' or ').some((x) => x.split(' and ').every((y) => { const [, a, o, b] = y.match(/^(.*?) ([<>=!]=?) (.*)$/), p = val(a, v), q = val(b, v); return { '<': p < q, '<=': p <= q, '>': p > q, '>=': p >= q, '==': p === q, '!=': p !== q }[o]; }));
  /** Valeurs données par range(…) */
  const bornes = (l) => { const n = l.match(/range\((.*?)\):/)[1].split(', ').map(Number), [a, b, p] = n.length > 1 ? [n[0], n[1], n[2] || 1] : [0, n[0], 1]; return { a, b, p, L: Array.from({ length: Math.max(0, Math.ceil((b - a) / p)) }, (_, i) => a + p * i) }; };

  // ------------------------------------------------------------------ dessin d'un organigramme
  const code = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700" fill="${C.encre}">${s.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>`;
  const boite = (x, y, w, l) => rect(x - w / 2, y, w, 14 + 20 * l.length, { fond: C.bleu, f: 0.12, c: C.bleu, w: 1.5 }) + l.map((s, i) => code(x, y + 22 + 20 * i, s)).join('');
  const organigramme = (debut, test, oui, non, fin) => fig(`Organigramme. Départ : ${debut}. Test : ${test.replace('<', 'plus petit que').replace('>=', 'supérieur ou égal à').replace('%', 'modulo').replace('==', 'égal à')}. Si le test est vrai : ${oui}. Si le test est faux : ${non}. Ensuite, dans les deux cas : ${fin.join(', puis ')}.`,
    boite(150, 0, 100, [debut]) + fleche([150, 34], [150, 58]) + polygone([[70, 94], [150, 60], [230, 94], [150, 128]], { fond: C.orange, f: 0.12, c: C.orange, w: 1.5 }) + code(150, 99, test)
    + ligne([[70, 94], [56, 94]]) + fleche([56, 94], [56, 146]) + ligne([[230, 94], [244, 94]]) + fleche([244, 94], [244, 146]) + T(38, 88, 'vrai', { c: C.vert }) + T(262, 88, 'faux', { c: C.rouge })
    + boite(56, 148, 112, [oui]) + boite(244, 148, 112, [non]) + ligne([[56, 182], [56, 229]]) + fleche([56, 229], [92, 229]) + ligne([[244, 182], [244, 229]]) + fleche([244, 229], [208, 229]) + boite(150, 202, 114, fin));

  // ------------------------------------------------------------------ formules à écrire : [situation, affectation juste, variables, résultat, [écriture fausse, sa valeur, message]…, raison]
  const FORMULES = [
    () => { const a = rnd(3, 7), p = pick([2, 3]), d = rnd(5, 18); return ['Un taxi demande `a` euros au départ, puis `p` euros par kilomètre. Le trajet mesure `d` kilomètres. On veut ranger dans `prix` le prix du trajet, en euros.', 'prix = a + p * d', { a, p, d }, a + p * d,
      [['prix = (a + p) * d', (a + p) * d, 'Avec ces parenthèses, la somme demandée au départ serait payée à chaque kilomètre.'], ['prix = a * d + p', a * d + p, 'Regarde quel nombre est payé à chaque kilomètre, et lequel n\'est payé qu\'une fois.'], ['prix = a + p + d', a + p + d, 'Des euros par kilomètre et des kilomètres ne s\'additionnent pas.']],
      'Le trajet coûte `p * d`, auquel on ajoute une seule fois `a`.']; },
    () => { const l = rnd(3, 9), L = l + rnd(2, 8); return ['Un terrain rectangulaire a pour longueur `L` et pour largeur `l`, en mètres. On veut ranger dans `p` son périmètre, en mètres.', 'p = 2 * (L + l)', { L, l }, 2 * (L + l),
      [['p = 2 * L + l', 2 * L + l, 'Sans parenthèses, une seule des deux dimensions est doublée.'], ['p = L * l', L * l, 'Ce produit donne l\'aire du terrain. On veut la longueur de son contour.'], ['p = L + l', L + l, 'Suis le contour du terrain : combien de côtés faut-il compter ?']],
      'Le contour est formé de deux longueurs et de deux largeurs.']; },
    () => { const [a, b, c] = cherche(() => [rnd(6, 19), rnd(6, 19), rnd(6, 19)], ([x, y, z]) => (x + y + z) % 3 === 0 && x !== y && y !== z && (x + y + z) % 2 === 0); return ['Une élève a eu les notes `a`, `b` et `c`. On veut ranger dans `m` leur moyenne.', 'm = (a + b + c) / 3', { a, b, c }, (a + b + c) / 3,
      [['m = a + b + c / 3', a + b + c / 3, 'La division est calculée avant les additions : ici, seule la dernière note est divisée.'], ['m = (a + b + c) / 2', (a + b + c) / 2, 'Compte les notes : c\'est par ce nombre qu\'on divise leur somme.'], ['m = (a + b + c) * 3', 3 * (a + b + c), 'Une moyenne est comprise entre la plus petite et la plus grande note. Ce résultat est bien plus grand.']],
      'On calcule la somme des trois notes, entre parenthèses, puis on divise par $3$.']; },
    () => { const p = rnd(2, 4), n = rnd(2, 4); return ['On achète `n` cahiers à `p` euros l\'un et on paie avec un billet de $20$ €. On veut ranger dans `r` la monnaie rendue, en euros.', 'r = 20 - n * p', { n, p }, 20 - n * p,
      [['r = (20 - n) * p', (20 - n) * p, 'Un nombre de cahiers ne se retire pas d\'un nombre d\'euros. Calcule d\'abord le prix des cahiers.'], ['r = 20 - n + p', 20 - n + p, 'Pour trouver le prix des cahiers, on multiplie leur nombre par le prix d\'un cahier.'], ['r = n * p - 20', n * p - 20, 'La monnaie rendue serait négative. De quel nombre part-on ?']],
      'Les cahiers coûtent `n * p` euros, qu\'on retire de $20$.']; },
    () => { const b = 2 * rnd(2, 6), h = rnd(3, 9, [b, b / 2]); return ['Un triangle a une base de longueur `b` et une hauteur `h` associée à cette base, en centimètres. On veut ranger dans `s` son aire, en cm².', 's = b * h / 2', { b, h }, b * h / 2,
      [['s = b * h', b * h, 'C\'est l\'aire d\'un rectangle de côtés `b` et `h`. Le triangle n\'en occupe qu\'une partie.'], ['s = (b + h) / 2', (b + h) / 2, 'Une aire se calcule avec un produit de deux longueurs, et non avec leur somme.'], ['s = 2 * b * h', 2 * b * h, 'Cette aire dépasse celle du rectangle de côtés `b` et `h`, qui contient le triangle.']],
      'L\'aire d\'un triangle est la moitié du produit de la base par la hauteur.']; },
    () => { const h = rnd(2, 5), m = 5 * rnd(2, 11); return ['Un film dure `h` heures et `m` minutes. On veut ranger dans `t` sa durée, en minutes.', 't = 60 * h + m', { h, m }, 60 * h + m,
      [['t = h + 60 * m', h + 60 * m, 'Lequel des deux nombres est donné en heures ? C\'est lui qu\'il faut convertir.'], ['t = 60 * (h + m)', 60 * (h + m), 'Avec ces parenthèses, les minutes seraient converties elles aussi.'], ['t = h * m', h * m, 'Une heure contient toujours $60$ minutes : ce nombre doit apparaître dans la formule.']],
      'Les `h` heures font `60 * h` minutes, auxquelles on ajoute `m`.']; },
    () => { const c = pick([6, 8, 12]), q = rnd(3, 8, [c]), n = c * q + rnd(1, c - 1); return [`On range \`n\` œufs dans des boîtes de $${c}$. On veut ranger dans \`b\` le nombre de boîtes **pleines**.`, `b = n // ${c}`, { n }, q,
      [[`b = n % ${c}`, n % c, '`%` donne le reste : c\'est le nombre d\'œufs qui n\'entrent pas dans une boîte pleine.'], [`b = n / ${c}`, n / c, 'Avec `/`, on obtient un nombre à virgule. Un nombre de boîtes pleines est entier.'], [`b = ${c} // n`, 0, 'Les deux nombres sont dans le mauvais ordre : c\'est le nombre d\'œufs qu\'on partage.']],
      'Le nombre de boîtes pleines est le quotient entier : on écrit `//`.']; },
    () => { const c = pick([5, 7, 9]), r = rnd(1, c - 1), q = cherche(() => rnd(3, 9), (x) => x !== r), n = c * q + r; return [`On distribue \`n\` cartes à $${c}$ joueurs. Chacun en reçoit autant que possible, et tous en ont le même nombre. On veut ranger dans \`r\` le nombre de cartes qui restent.`, `r = n % ${c}`, { n }, r,
      [[`r = n // ${c}`, q, '`//` donne le quotient : c\'est le nombre de cartes reçues par chaque joueur.'], [`r = n / ${c}`, n / c, 'Avec `/`, on obtient un nombre à virgule. Un nombre de cartes est entier.'], [`r = ${c} % n`, c, 'Les deux nombres sont dans le mauvais ordre : ce sont les cartes qu\'on partage.']],
      'Les cartes qui restent forment le reste de la division : on écrit `%`.']; },
    () => { const a = pick([2, 4, 5, 6, 7]); return ['Un cube a des arêtes de longueur `a`, en centimètres. On veut ranger dans `v` son volume, en cm³.', 'v = a ** 3', { a }, a ** 3,
      [['v = 3 * a', 3 * a, 'Trois fois `a`, ce n\'est pas `a` au cube. La puissance s\'écrit avec deux étoiles.'], ['v = a ** 2', a * a, 'C\'est l\'aire d\'une face du cube. Combien de dimensions faut-il multiplier ?'], ['v = 3 ** a', 3 ** a, 'Tu as échangé les deux nombres : l\'exposant est écrit après les deux étoiles.']],
      'Le volume est `a` au cube : la puissance s\'écrit `**`.']; },
    () => { const t = pick([2, 3, 4]), v = 5 * rnd(10, 18), d = v * t; return [`${pick(['Un train régional', 'Une voiture', 'Un autocar'])} parcourt \`d\` kilomètres en \`t\` heures. On veut ranger dans \`v\` sa vitesse moyenne, en km/h.`, 'v = d / t', { d, t }, v,
      [['v = t / d', t / d, 'Des km/h, ce sont des kilomètres divisés par des heures. Vérifie l\'ordre.'], ['v = d * t', d * t, 'En une heure, on parcourt moins de kilomètres qu\'en plusieurs heures. Ce produit est trop grand.'], ['v = d - t', d - t, 'Des kilomètres et des heures ne se soustraient pas.']],
      'La vitesse moyenne est la distance divisée par la durée.']; }
  ];

  // ------------------------------------------------------------------ fonctions fausses : [but, programme, appel juste (fonction, arguments), essai qui montre l'erreur, essais qui ne la montrent pas, valeur attendue, valeur renvoyée, raison]
  const vf = (b) => (b ? 'True' : 'False');
  const FAUSSES = [
    () => { const K = pick([4, 6, 12, 18]), p = rnd(3, 9); return [`La fonction \`prix(age)\` doit renvoyer $0$ avant $${K}$ ans, et $${p}$ à partir de $${K}$ ans.`, ['def prix(age):', `    if age <= ${K}:`, '        return 0', '    else:', `        return ${p}`], (x) => `prix(${x})`,
      K, [K - 1, K + 1, K + rnd(5, 20), K - rnd(2, 3)], (x) => (x < K ? 0 : p), (x) => (x <= K ? 0 : p), `Le test \`age <= ${K}\` accepte aussi l'âge limite. Il fallait écrire \`age < ${K}\`.`]; },
    () => { const [a, b, c] = [rnd(5, 8), rnd(1, 4), rnd(10, 15)]; return ['La fonction `maxi(a, b, c)` doit renvoyer le plus grand des trois nombres.', ['def maxi(a, b, c):', '    if a > b:', '        return a', '    elif b > c:', '        return b', '    else:', '        return c'], (x) => `maxi(${x.join(', ')})`,
      [a, b, c], [[c, a, b], [c, b, a], [b, c, a], [a, c, b], [b, a, c]], (x) => Math.max(...x), ([x, y, z]) => (x > y ? x : y > z ? y : z), 'Quand `a > b`, la fonction renvoie `a` sans l\'avoir comparé à `c`.']; },
    () => { const bas = pick([true, false]); return ['La fonction `test(n)` doit renvoyer `True` si l\'entier positif `n` s\'écrit avec exactement deux chiffres, et `False` sinon.', ['def test(n):', bas ? '    return n > 10 and n < 100' : '    return n >= 10 and n <= 100'], (x) => `test(${x})`,
      bas ? 10 : 100, [rnd(2, 8), 9, rnd(11, 30), 99, 101, bas ? 100 : 10, rnd(120, 400)], (x) => vf(x > 9 && x < 100), (x) => vf(bas ? x > 10 && x < 100 : x > 9 && x < 101), bas ? 'Le premier test, `n > 10`, est faux pour $n = 10$, qui a pourtant deux chiffres.' : 'Le second test, `n <= 100`, est vrai pour $n = 100$, qui a trois chiffres.']; },
    () => ['Une année est bissextile si elle est multiple de $4$ sans être multiple de $100$, ou si elle est multiple de $400$. La fonction `biss(n)` doit renvoyer `True` si l\'année `n` est bissextile, et `False` sinon.', ['def biss(n):', '    return n % 4 == 0'], (x) => `biss(${x})`,
      pick([1700, 1800, 1900, 2100, 2200, 2300]), [2000, 2400, 4 * rnd(481, 499), 4 * rnd(501, 520), 4 * rnd(481, 520) + rnd(1, 3)], (x) => vf((x % 4 === 0 && x % 100 !== 0) || x % 400 === 0), (x) => vf(x % 4 === 0), 'Une année multiple de $100$ est toujours multiple de $4$, mais elle n\'est bissextile que si elle est multiple de $400$. La fonction ne le teste pas.'],
    () => { const k = rnd(2, 9); return ['La fonction `test(n)` doit renvoyer `True` si `n` est un multiple de $6$, et `False` sinon.', ['def test(n):', '    a = n % 2 == 0', '    b = n % 3 == 0', '    return a or b'], (x) => `test(${x})`,
      6 * k + pick([2, 3, 4]), [6 * rnd(2, 5), 6 * rnd(6, 9), 6 * rnd(2, 9) + 1, 6 * rnd(2, 9) + 5], (x) => vf(x % 6 === 0), (x) => vf(x % 2 === 0 || x % 3 === 0), 'Un multiple de $6$ est multiple de $2$ **et** de $3$. Avec `or`, un seul des deux tests suffit.']; },
    () => { const [a, b, c] = [rnd(-6, -1), rnd(1, 4), rnd(5, 12)], P = [[a, b], [a, c], [b, c]], x = pick(P); return ['La fonction `dist(a, b)` doit renvoyer la distance entre les nombres `a` et `b` sur une droite graduée.', ['def dist(a, b):', '    return a - b'], (y) => `dist(${y.join(', ')})`,
      x, [...P.map(([u, v]) => [v, u]), [b, b]], ([u, v]) => Math.abs(u - v), ([u, v]) => u - v, 'Une distance n\'est jamais négative. Quand `a` est plus petit que `b`, la fonction renvoie un nombre négatif.']; }
  ];

  // ------------------------------------------------------------------ algorithmes en langage naturel : lignes [langage naturel, Python], rang de la ligne à traduire, choix faux
  const ALGOS = [
    () => { // somme : traduire « pour »
      const a = rnd(2, 5), b = a + rnd(4, 7), [m, p] = pick([['i', 'i'], ['i²', 'i ** 2'], ['2 × i', '2 * i'], ['3 × i', '3 * i']]), f = (x, y) => `for i in range(${x}, ${y}):`, g = (x, y) => `Pour i allant de ${x} à ${y} :`;
      return { l: [['s ← 0', 's = 0'], [g(a, b), f(a, b + 1)], [`    s ← s + ${m}`, `    s = s + ${p}`], ['Afficher s', 'print(s)']], k: 1,
        py: [[f(a, b), 'Quelle est la dernière valeur prise par `i` avec ce `range` ? La borne de droite est exclue.'], [f(a - 1, b), 'Avec ce `range`, quelle est la première valeur de `i` ? Et la dernière ?'], [f(a + 1, b + 1), 'Avec ce `range`, `i` ne commence pas à la bonne valeur.'], [f(a, b + 2), 'Écris la dernière valeur prise par `i` avec ce `range`.']],
        nl: [[g(a, b + 1), 'Tu as recopié les deux nombres écrits dans `range`. La borne de droite est exclue.'], [g(a + 1, b + 1), 'Quelle est la première valeur donnée par ce `range` ? Et la dernière ?'], [g(a, b - 1), 'Écris toutes les valeurs prises par `i` : la dernière est à revoir.'], [g(0, b), '`range` commence au premier nombre écrit, s\'il y en a deux.']],
        ok: `\`range(${a}, ${b + 1})\` donne les entiers de $${a}$ à $${b}$ : la borne de droite est exclue.` };
    },
    () => { // seuil : traduire « tant que »
      const u = rnd(2, 9), m = pick([2, 3]), S = u * m ** rnd(3, 4), i = rnd(0, 3), N = ['<', '≤', '>', '≥'], O = ['<', '<=', '>', '>='], bas = i > 1, d = bas ? u + 7 * rnd(3, 6, [u, u - 1]) : u, s = bas ? u : S, f = (o) => `while u ${o} ${s}:`, g = (o) => `Tant que u ${o} ${s} :`, E = 'L\'égalité est-elle acceptée ? Compare les deux signes.', V = 'Le sens de l\'inégalité a changé.';
      return { l: [[`u ← ${d}`, `u = ${d}`], ['n ← 0', 'n = 0'], [g(N[i]), f(O[i])], [bas ? '    u ← u − 7' : `    u ← ${m} × u`, bas ? '    u = u - 7' : `    u = ${m} * u`], ['    n ← n + 1', '    n = n + 1'], ['Afficher n', 'print(n)']], k: 2,
        py: [[f(O[i ^ 1]), E], [f(O[3 - i]), V], [`if u ${O[i]} ${s}:`, '`if` fait un seul test : les lignes décalées ne seraient pas répétées.'], [`while u == ${s}:`, 'Cette condition teste une égalité. L\'algorithme compare avec une inégalité.']],
        nl: [[g(N[i ^ 1]), E], [g(N[3 - i]), V], [`Si u ${N[i]} ${s}, alors :`, '« Si » ne fait qu\'un seul test. `while` répète les lignes décalées.'], [`Répéter ${s} fois :`, 'Ce nombre n\'est pas un nombre de tours : `u` lui est comparé.']],
        ok: `« Tant que » se traduit par \`while\`, avec la même condition : le signe ${N[i]} s'écrit \`${O[i]}\`.` };
    },
    () => { // compteur : traduire « si »
      const d = rnd(3, 7), n = cherche(() => d * rnd(4, 7) + rnd(0, d - 1), (x) => ![d - 1, mult(1, d + 1, d), range(d).filter((i) => d % i === 0).length].includes(mult(1, x + 1, d)));
      return { l: [['c ← 0', 'c = 0'], [`Pour i allant de 1 à ${n} :`, `for i in range(1, ${n + 1}):`], [`    Si i est multiple de ${d}, alors :`, `    if i % ${d} == 0:`], ['        c ← c + 1', '        c = c + 1'], ['Afficher c', 'print(c)']], k: 2,
        py: [[`if i // ${d} == 0:`, '`//` donne le quotient. Pour savoir si un nombre est multiple d\'un autre, on regarde le reste.'], [`if ${d} % i == 0:`, 'Les nombres sont dans le mauvais ordre : ce test cherche les diviseurs, et non les multiples.'], [`if i == ${d}:`, 'Un nombre a beaucoup de multiples. Ce test n\'en accepte qu\'un seul.'], [`if i % ${d} != 0:`, '`!=` signifie « différent de ». Quand un nombre est multiple d\'un autre, que vaut le reste ?']],
        nl: [[`Si i est diviseur de ${d}, alors :`, 'Le test divise `i` par ce nombre, et non l\'inverse.'], [`Si i est égal à ${d}, alors :`, 'Ce n\'est pas `i` qu\'on compare, mais le reste d\'une division.'], [`Si i n'est pas multiple de ${d}, alors :`, 'Un reste nul signifie que la division tombe juste.'], [`Si i est plus petit que ${d}, alors :`, '`%` donne le reste de la division, et non le quotient.']],
        ok: `Un entier est multiple de $${d}$ quand le reste de sa division par $${d}$ est nul : \`i % ${d} == 0\`.` };
    }
  ];

  // ------------------------------------------------------------------ recherche du premier nombre qui convient
  const PREMIERS_TROUVES = [
    () => { const n = pick([15, 21, 25, 27, 33, 35, 39, 49, 55, 65, 77, 85, 91, 119, 121, 143]), d = [2, 3, 5, 7, 11].find((x) => n % x === 0); return { p: ['def f(n):', '    for k in range(2, n + 1):', '        if n % k == 0:', '            return k', `print(f(${n}))`], r: d, s: `On cherche le premier entier \`k\`, à partir de $2$, qui divise $${n}$. Aucun entier de $2$ à $${d - 1}$ ne convient${d === 3 ? ' (il n\'y a que $2$)' : ''}, et $${n} = ${d} \\times ${n / d}$.`, c: 'le plus petit diviseur de `n` autre que $1$',
      f: [[n, 'C\'est la dernière valeur de `k`. La fonction s\'arrête bien avant : dès le premier `return`.'], [n / d, 'Ce nombre divise aussi `n`, mais la boucle a rencontré un autre diviseur avant lui.'], [2, 'C\'est la première valeur de `k`. Le test est-il vrai pour elle ?'], [1, 'La boucle ne commence pas à cette valeur : lis les bornes de `range`.']] }; },
    () => { const d = rnd(6, 13), a = cherche(() => rnd(20, 90), (x) => x % d > 1), r = a + d - a % d; return { p: ['def f(a, d):', '    for k in range(a, a + d):', '        if k % d == 0:', '            return k', `print(f(${a}, ${d}))`], r, s: `On cherche le premier multiple de $${d}$ à partir de $${a}$. On a $${r - d} < ${a}$ et $${r} = ${d} \\times ${r / d}$ : c'est $${r}$.`, c: 'le premier multiple de `d` à partir de `a`',
      f: [[a, 'C\'est la première valeur de `k`. Le test est-il vrai pour elle ?'], [r - d, 'C\'est un multiple de `d`, mais la boucle commence après lui.'], [a + d - 1, 'C\'est la dernière valeur de `k`. La fonction s\'arrête avant : dès le premier `return`.'], [r / d, 'C\'est le quotient. La fonction renvoie `k` lui-même.']] }; },
    () => { const r = rnd(5, 14), s = rnd((r - 1) ** 2, r * r - 1), e = s === (r - 1) ** 2; return { p: ['def f(s):', '    for k in range(1, s + 2):', '        if k ** 2 > s:', '            return k', `print(f(${s}))`], r, s: `On cherche le premier entier dont le carré dépasse $${s}$. On a $${r - 1}^2 = ${(r - 1) ** 2}$, ${e ? 'qui ne dépasse pas ce nombre' : 'trop petit'}, et $${r}^2 = ${r * r}$.`, c: 'le premier entier dont le carré dépasse `s`',
      f: [[r - 1, e ? 'Le carré de ce nombre est égal à `s`. Le test demande qu\'il le dépasse strictement.' : 'Calcule le carré de ce nombre : il ne dépasse pas encore `s`.'], [r * r, 'C\'est le carré du nombre cherché. La fonction renvoie `k`, et non `k ** 2`.'], [Math.floor(s / 2) + 1, '`k ** 2` est le carré de `k`, et non son double.'], [s + 1, 'C\'est la dernière valeur de `k`. La fonction s\'arrête avant : dès le premier `return`.']] }; }
  ];

  Object.assign(G, {
    fautes_2S4(q, o) {
      const P = lire(q.statement), t = P.join('\n'), bon = String(q.answer).replace(/\$/g, ''), r = Number(bon.replace(/[\s`]/g, '').replace(/\{,\}|,/, '.')), N = (s) => (s.match(/\d+/g) || []).map(Number);
      const E = (...l) => ecarts(r, l), choix = (q.options || []).filter((x) => x !== q.answer), pris = new Set();
      /** Choix reconnus par une expression régulière : la première qui convient */
      const M = (...l) => l.map(([re, m]) => ({ a: choix.filter((x) => !pris.has(x) && re.test(x) && pris.add(x)), m })).filter((x) => x.a.length);
      const couple = (x, y, m) => ({ a: [`(${x};${y})`, `« ${x} ${y} »`], m }), faux = (l) => l.filter((x) => !x.a.includes(q.answer)), v0 = {}, dans = (l) => l.trim().split(' = ');
      const tours = (fin) => { const v = {}, S = []; let n = 0; const i = P.findIndex((l) => /^while/.test(l)); P.slice(0, i).forEach((l) => { const [x, e] = dans(l); v[x] = val(e, v); }); S.push({ ...v }); while (vrai(P[i].slice(6, -1), v) && n++ < 500) { P.slice(i + 1, fin).forEach((l) => { const [x, e] = dans(l); v[x] = val(e, v); }); S.push({ ...v }); } return S; };
      const TABLEAU = 'Refais un tableau, avec une ligne par tour. La condition est testée avant chaque tour.', EXCLU = 'La borne de droite de `range` est exclue.';
      const l = (() => { switch (q.title) {
        // ---------------------------------------------------------------- palier 1
        case 'Évaluer une expression Python': {
          const e = t.slice(6, -1), n = N(e), [a, b, c] = n;
          if (/^\(/.test(e)) return E([a + b * c, 'Les parenthèses sont calculées en premier : commence par la somme.'], [a + b + c, 'Relis les signes : `*` est une multiplication.']);
          if (/ \*\* 2 - /.test(e)) return E([2 * a - c, '`**` est la puissance : élever au carré, ce n\'est pas multiplier par $2$.'], [(a - c) ** 2, 'La puissance est calculée avant la soustraction.'], [a * a, 'La puissance est calculée. Il reste une soustraction.']);
          if (/^2 \*\*/.test(e)) return E([2 * b + c, '`**` est la puissance, et non la multiplication : $2$ est multiplié plusieurs fois par lui-même.'], [2 ** (b + c), 'La puissance est calculée avant l\'addition.'], [b * b + c, 'Dans une puissance, l\'exposant est le nombre écrit après `**`.'], [2 ** b, 'La puissance est calculée. Il reste une addition.']);
          if (/\/\/.*%/.test(e)) return E([Math.floor(a / b), 'C\'est le quotient. L\'expression lui ajoute aussi le reste, donné par `%`.'], [a % b, 'C\'est le reste. L\'expression lui ajoute aussi le quotient, donné par `//`.'], [a / b + (a % b), '`//` donne le quotient entier, sans virgule.']);
          if (/%/.test(e)) return E([a % (b * c), '`%` et `*` ont la même priorité : on calcule de gauche à droite.'], [Math.floor(a / b) * c, '`%` donne le reste de la division, et non le quotient.'], [a % b, 'C\'est le reste. Il faut encore le multiplier.']);
          if (/\/\//.test(e)) return E([a * Math.floor(b / c), '`*` et `//` ont la même priorité : on calcule de gauche à droite, donc la multiplication d\'abord.'], [a * b, 'La multiplication est faite. Il reste à calculer le quotient entier.'], [a * b / c, '`//` donne le quotient entier : on garde seulement la partie entière.']);
          return E([(a + b) * c, 'Tu as calculé de gauche à droite. La multiplication est prioritaire sur l\'addition.'], [a + b + c, 'Relis les signes : `*` est une multiplication.'], [b * c, 'La multiplication est faite. Il reste une addition.']);
        }
        case 'Écrire une affectation':
          return M([/==/, '`==` compare deux valeurs, sans rien ranger. Pour changer une variable, on écrit un seul signe `=`.'], [/^`[^=]+`$/, 'Ce calcul est fait, puis oublié : son résultat n\'est rangé dans aucune variable.'], [/^`[^=]*[+*/][^=]*=/, 'La variable qui reçoit la valeur s\'écrit à gauche du signe `=`.'], [/^`n = 1`$/, 'Cette ligne remplace le compteur, quelle que soit sa valeur. Il faut partir de son ancienne valeur.'],
            [/x \* 2/, 'Cette ligne multiplie par $2$. Le carré d\'un nombre est ce nombre multiplié par lui-même.'], [/a \+ b \/ 2/, 'La division est calculée avant l\'addition : seul `b` serait divisé.'], [/a \/ b/, '`/` donne un résultat à virgule. On demande ici un nombre entier.'], [/[qr] = a % b/, '`%` donne le reste de la division, et non le quotient.'], [/[qr] = a \/\/ b/, '`//` donne le quotient de la division, et non le reste.'],
            [/prix \+ 0/, 'Un pourcentage du prix, ce n\'est pas un nombre fixe d\'euros : il dépend du prix.'], [/= 0\.\d+ \* prix/, 'Tu calcules seulement l\'augmentation. Le nouveau prix contient aussi l\'ancien.']);
        case 'Échanger deux variables': {
          const [x, y] = N(t);
          return (/c = a/.test(t) || /a, b = b, a/.test(t) ? [couple(x, y, /c/.test(t) ? 'Ce sont les valeurs de départ. Suis chaque ligne : les deux variables changent.' : 'Ce sont les valeurs de départ. La troisième ligne change les deux variables en même temps.'), couple(y, y, /c = a/.test(t) ? 'La variable `c` a gardé l\'ancienne valeur de `a` : elle n\'est pas perdue.' : 'Python lit les deux valeurs de droite **avant** de les ranger : aucune n\'est perdue.'), couple(x, x, 'Suis chaque ligne : `a` change en premier.')]
            : [couple(y, x, 'Tu penses à un échange. Que contient `a` au moment où la dernière affectation la lit ?'), couple(x, y, 'Ce sont les valeurs de départ. Suis chaque ligne.'), couple(x, x, 'Dans `a = b`, c\'est `a`, écrite à gauche, qui reçoit la valeur de `b`.')]);
        }
        case 'Corriger une erreur':
          return M([/par `if .*[^:]`$/, 'La ligne d\'un test se termine toujours par deux-points.'], [/===/, 'Ce signe n\'existe pas en Python. Une comparaison s\'écrit avec deux signes `=`.'], [/!=/, '`!=` signifie « différent de » : le programme testerait le contraire.'], [/then/, 'Le mot `then` n\'existe pas en Python : les deux-points jouent ce rôle.'], [/if: /, 'Les deux-points se placent à la fin de la ligne, après la condition.'],
            [/par `x = "/, 'Avec des guillemets, c\'est un texte : on ne peut pas calculer son double.'], [/par `x = \d+;/, 'Le point-virgule sépare deux instructions. Comment écrit-on un nombre à virgule en Python ?'], [/par `[^`]*==/, '`==` compare deux valeurs. Pour donner une valeur à une variable, on écrit un seul signe `=`.'], [/par `s = \d+`/, 'L\'ancienne valeur de `s` serait perdue : il faut partir d\'elle.'],
            [/par `age = "/, 'Avec des guillemets, l\'âge reste un texte : Python refuse encore de lui ajouter $1$.'], [/"1"/, 'Python mettrait deux textes bout à bout, au lieu de faire une addition.']);
        case 'Instruction conditionnelle': {
          const x = N(P[0])[0], c = P[1].slice(3, -1), [f1, f2] = [P[2], P[4]].map((l) => val(dans(l)[1], { x })), ok = vrai(c, { x });
          return E([ok ? f2 : f1, 'Tu as exécuté l\'autre bloc. Remplace `x` par sa valeur dans le test, puis relis-le.'], [x, 'C\'est la valeur de `x`. Le programme affiche `y`.']);
        }
        case 'Suite d\'affectations': case 'Suivre des affectations': {
          if (/print\(a, b\)/.test(t)) return M([/10 3/, 'À la dernière affectation, `a` a déjà changé : utilise sa nouvelle valeur.'], [/5 2/, 'Ce sont les valeurs de départ. Suis les deux affectations suivantes.'], [/10 2/, '`a` est juste. La quatrième ligne change aussi `b`.']);
          const x = t.slice(-2, -1), S = [];
          P.slice(0, -1).forEach((l) => { const [w, e] = dans(l); v0[w] = val(e, v0); S.push({ ...v0 }); });
          const d = S[1], z = { ...d }, y = x === 'a' ? 'b' : 'a';
          P.slice(2, -1).forEach((l) => { const [w, e] = dans(l); z[w] = val(e, d); });
          return E([v0[y], `C'est la valeur finale de \`${y}\`. Le programme affiche \`${x}\`.`], [z[x], 'Tu as calculé avec les valeurs de départ. Chaque ligne utilise les valeurs laissées par la ligne précédente.'], [S[S.length - 2][x], 'Il reste une ligne à exécuter avant d\'arriver à l\'affichage.'], [d[x], `C'est la valeur de départ de \`${x}\`. Elle change ensuite.`]);
        }
        case 'Quotient et reste en Python': {
          const [a, b] = N(t), u = Math.floor(a / b), w = a % b;
          return faux([couple(w, u, '`//` donne le quotient et `%` le reste : regarde l\'ordre dans `print`.'), couple(u + 1, w, `Vérifie ce quotient : $${u + 1} \\times ${b} = ${(u + 1) * b}$ dépasse $${a}$.`), w && { a: [`(${rep(Math.round(a / b * 1e6) / 1e6)};${w})`, ...choix.filter((x) => /\d\.\d/.test(x))], m: '`//` donne le quotient **entier**. C\'est `/` qui donne un nombre à virgule.' }, couple(u, b - w, 'Le quotient est juste. Le reste est ce qui reste après avoir retiré les multiples, et non ce qui manque.')].filter((x) => x));
        }
        case 'Division décimale en Python': {
          const [a, b] = N(t), u = Math.floor(a / b);
          return E([u, '`//` donnerait ce quotient entier. Ici, `/` donne le résultat complet, avec sa partie décimale.'], [a % b, 'C\'est le reste de la division, donné par `%`. `/` calcule un quotient.'], [u + (a % b) / 10, 'Tu as écrit le reste après la virgule. Il faut continuer la division.'], [u + b / 10, 'Le diviseur ne s\'écrit pas après la virgule : pose la division jusqu\'au bout.']);
        }
        case 'Déterminer un type': case 'Choisir un type': {
          const l = P[0];
          return M([/^`str`$/, l ? 'Un texte s\'écrit entre guillemets. Y en a-t-il autour de cette valeur ?' : 'Un texte sert à garder des mots. Demande-toi si on veut calculer avec cette donnée, ou répondre par vrai ou faux.'], [/^`bool`$/, l ? 'Un booléen vaut `True` ou `False`. Est-ce le cas ici ?' : 'Un booléen ne prend que deux valeurs, `True` ou `False`. Est-ce suffisant pour cette donnée ?'],
            [/^`int`$/, /"/.test(l) ? 'Regarde les guillemets : la valeur est un texte, même s\'il est formé de chiffres.' : /\//.test(l) ? 'L\'opérateur `/` ne donne jamais un `int`, même quand la division tombe juste.' : l ? 'Un `int` est un nombre entier, écrit sans point. Relis la valeur rangée dans `x`.' : 'Un `int` est un nombre entier. Cette donnée est-elle toujours un nombre entier ?'],
            [/^`float`$/, /\/\/|%|\*\*/.test(l) ? 'Entre deux entiers, cet opérateur donne un résultat entier. Seul `/` donne toujours un `float`.' : l ? 'Un `float` s\'écrit avec un point. En vois-tu un dans la valeur rangée ?' : 'Un `float` est un nombre à virgule. Cette donnée peut-elle avoir une partie décimale ?']);
        }
        // ---------------------------------------------------------------- palier 2
        case 'Écrire une condition':
          return M([/ or .*!=/, 'Un seul des deux restes non nul suffirait : ce test accepte presque tous les nombres.'], [/ and .*!=/, 'Un reste non nul signifie que le nombre n\'est **pas** un multiple.'], [/ and /, 'Avec `and`, les deux conditions doivent être vraies en même temps. Est-ce ce que dit l\'énoncé ?'], [/ or /, 'Avec `or`, une seule condition vraie suffit. Est-ce ce que dit l\'énoncé ?'],
            [/\/\//, '`//` donne le quotient. C\'est le reste, donné par `%`, qui renseigne sur les multiples.'], [/i \/ /, 'Ce quotient n\'est jamais nul pour les nombres de la boucle : rien ne serait retenu.'], [/^`i [!=]= \d+`$/, 'Ce test compare `i` à un seul nombre. Il ne parle ni de multiple, ni de parité.'], [/% \d+ == 1/, 'Un reste égal à $1$ : quels sont les premiers nombres retenus par ce test ?'], [/% \d+ == 0/, 'Un reste nul : quels sont les premiers nombres retenus par ce test ?'], [/% \d+ != 0/, 'Un reste non nul : quels sont les premiers nombres retenus par ce test ?']);
        case 'Compter avec une boucle': {
          const { b, L } = bornes(P[1]), c = P[2].trim().slice(3, -1), n = (f) => L.filter((i) => vrai(f, { i })).length, B = [...L, b].filter((i) => vrai(c, { i })).length, [x, y] = c.split(/ and | or /);
          return E([B, `Tu as compté aussi $${b}$. ${EXCLU}`], y && / or /.test(c) && [n(x) + n(y), 'Certains nombres vérifient les deux conditions : tu les as comptés deux fois.'], y && / or /.test(c) && [n(`${x} and ${y}`), 'Avec `or`, une seule des deux conditions suffit.'], y && [n(x), 'Tu n\'as utilisé que la première condition.'], y && [n(y), 'Tu n\'as utilisé que la seconde condition.'], !y && [L.length - r, 'Tu as compté les nombres qui ne vérifient pas la condition.'], [L.length, 'C\'est le nombre de tours. Le compteur n\'augmente que si la condition est vraie.'],
            q.options && [r - 1, 'Refais la liste des nombres retenus, sans oublier le premier ni le dernier.']);
        }
        case 'Itérer une affectation': {
          const x = val(dans(P[0])[1]), n = N(P[1])[0], e = dans(P[2])[1], S = [x]; for (let k = 0; k <= n; k++) S.push(val(e, { x: S[k], k }));
          const d = [x]; for (let k = 1; k <= n; k++) d.push(val(e, { x: d[k - 1], k }));
          return E([S[1], 'Tu as fait un seul tour. La ligne décalée est répétée à chaque tour de la boucle.'], / k$/.test(e) && [d[n], `\`k\` commence à $0$ : au premier tour, on ajoute $2 \\times 0$.`], [S[n - 1], `Compte les tours : \`range(${n})\` donne $${n}$ valeurs, de $0$ à $${n - 1}$.`], [S[n + 1], `Compte les tours : \`range(${n})\` donne $${n}$ valeurs, de $0$ à $${n - 1}$.`], [x, 'C\'est la valeur de départ de `x`. La boucle la change à chaque tour.']);
        }
        case 'Somme avec une boucle for': case 'Boucle bornée et accumulateur': {
          const { a, b, p, L } = bornes(P[1]), e = dans(P[2])[1].slice(4), f = (i) => val(e, { i }), S = (l) => l.reduce((s, i) => s + f(i), 0), z = L[L.length - 1] + p;
          return E([S([...L, z]), z === b ? `Tu as ajouté aussi le terme obtenu pour $i = ${b}$. ${EXCLU}` : `\`i\` ne peut pas atteindre $${b}$ : quelle est sa dernière valeur ?`], !a && [S([...L.slice(1), b]), `Tu es parti de $1$. \`range(${b})\` donne $${b}$ valeurs à partir de $0$.`], [S(L.slice(0, -1)), 'Il manque le dernier terme. Écris toutes les valeurs prises par `i`.'], [S(L.slice(1)), 'Il manque le premier terme. Écris toutes les valeurs prises par `i`.'], [L.length, 'C\'est le nombre de tours. `s` additionne un terme à chaque tour.'],
            [f(L[L.length - 1]), 'C\'est le dernier terme ajouté. `s` garde aussi tous les précédents.'], e !== 'i' && [L.reduce((s, i) => s + i, 0), `Tu as additionné les valeurs de \`i\`. À chaque tour, on ajoute \`${e}\`.`]);
        }
        case 'Corriger une boucle':
          return M([/range\(0, .*par.*|par `for i in range\(0/, /^p/.test(t) ? 'Avec $0$ parmi les facteurs, le produit serait nul.' : 'Ajouter $0$ ne change pas une somme. Quel nombre manque-t-il ?'], [/par `for i in range\(2/, 'Écris les nombres additionnés avec ce `range` : lequel n\'y est pas ?'], [/par `for/, 'Écris les nombres additionnés avec ce `range`. En manque-t-il ?'], [/^Placer `s = 0` après/, 'Après la boucle, cette ligne effacerait la somme qui vient d\'être calculée.'], [/par `s = 1`/, 'Une somme part de $0$. Et cette ligne serait encore exécutée à chaque tour.'],
            [/par `s = s \* i`/, 'En partant de $0$, un produit reste nul. On demande une somme.'], [/^Décaler `s = s/, 'Hors de la boucle, cette addition ne serait faite qu\'une seule fois.'], [/^Placer `print/, 'Avant la boucle, `s` vaut encore $0$ : la somme n\'est pas calculée.'], [/par `p = p \+ i`/, 'Le programme calculerait une somme, et non un produit.'], [/par `p = -1`/, 'Le résultat serait négatif. Quel nombre ne change pas un produit ?']);
        case 'Corriger l\'erreur : valeurs d\'un range': case 'Trouver l\'erreur : valeurs d\'un range': {
          const d = N(P[0])[0], n = bornes(P[1]).b, s = n * (n - 1) / 2, k = N(q.statement.split('Ligne 3')[1] || '');
          return /^Trouver/.test(q.title) ? [1, 2, 3].filter((i) => i !== r).map((i) => ({ a: String(i), m: 'Écris les valeurs de `i`, tour après tour, puis relis les lignes de haut en bas. On demande la première qui est fausse.' }))
            : E([d + s + n, `Tu as ajouté $1$, $2$, … jusqu'à $${n}$. \`range(${n})\` commence à $0$ et s'arrête avant $${n}$.`], [s, 'Tu as oublié la valeur de départ de `s`.'], [k[k.length - 1], 'C\'est le résultat écrit dans le travail, où il y a une erreur.'], [d + s - n + 1, `Compte les tours : \`range(${n})\` donne $${n}$ valeurs.`]);
        }
        case 'Écrire l\'accumulateur':
          return M([/^`s \+/, 'Ce calcul est fait, puis oublié : son résultat n\'est rangé dans aucune variable.'], [/^`s = (?!s )/, 'À chaque tour, `s` perdrait ce qui a déjà été additionné.'], [/s \* i/, 'En partant de $0$, un produit reste nul. On demande une somme.'], [/./, 'Calcule ce que cette ligne ajoute aux deux premiers tours : sont-ce les deux premiers termes de la somme demandée ?']);
        case 'Compléter un range': case 'Nombre de tours d\'une boucle': case 'Choisir le pas d\'un range': {
          if (/pas/.test(q.title)) { const M0 = N(P[1])[1]; return E([2 * r, 'Avec ce pas, un multiple sur deux serait oublié.'], [1, 'Avec ce pas, tous les entiers seraient additionnés.'], [0, 'Un pas nul est impossible : `i` n\'avancerait jamais.'], [M0, 'C\'est la borne à ne pas atteindre. On cherche l\'écart entre deux valeurs de `i`.']); }
          if (/tours/.test(q.title)) return E([r - 1, 'La variable s\'arrête à ce nombre, mais elle commence à $0$. Compte les valeurs.'], [r + 1, 'Compte les valeurs données par ce `range`, en partant de $0$.'], [2 * r, 'Le nombre de tours est le nombre de multiplications à faire.'], [N(q.statement.split('afficher')[1])[0], 'C\'est le nombre affiché à la fin. On cherche le nombre de tours.']);
          const a = N(P[1])[0]; return E([r - 1, `Avec ce nombre, le dernier terme manquerait. ${EXCLU}`], [r - a, 'C\'est le nombre d\'entiers à additionner. On cherche la borne de droite.'], [N(q.statement.split('afficher')[1])[0], 'C\'est la somme affichée. On cherche la borne de droite.'], [r + 1, 'Quelle serait la dernière valeur de `i` avec cette borne ?'], [r - 2, 'Quelle serait la dernière valeur de `i` avec cette borne ?']);
        }
        case 'Initialiser un produit': {
          const n = N(P[1])[1] - 1;
          return E([N(P[2])[0], 'C\'est le nombre par lequel on multiplie à chaque tour. On cherche la valeur de `p` avant le premier tour.'], [0, 'Multiplier par $0$ donne toujours $0$ : le produit resterait nul.'], [n, 'C\'est le dernier facteur. On cherche la valeur de `p` avant le premier tour.'], [1, 'En partant de $1$, on obtient seulement le produit des facteurs de la boucle. Compare avec le nombre à afficher.'], [N(q.statement.split('afficher')[1])[0], 'C\'est le nombre affiché à la fin. On cherche la valeur de départ.']);
        }
        // ---------------------------------------------------------------- palier 3
        case 'Écrire la condition d\'un while': case 'Corriger une boucle while': {
          if (/Ajouter|`n = /.test(bon)) return M([/n - 1/, 'Le compteur ne change pas la condition : la boucle ne s\'arrêterait toujours pas.'], [/par `while c >/, 'La boucle ne démarrerait pas : au départ, cette condition est fausse.'], [/^Ajouter `c = \d/, 'Le capital serait remplacé par l\'augmentation. Il faut partir de l\'ancienne valeur.'], [/par `n = 2`/, 'Le compteur partirait encore plus loin. Combien d\'années sont écoulées avant le premier tour ?'], [/par `while c <=/, 'La boucle ferait un tour de plus : le résultat serait encore plus grand.'], [/n \+ 2/, 'Chaque tour représente une seule année : le compteur avancerait trop vite.']);
          const g = bon.match(/([<>])=?(?= \d+:?`?$)/)[1], c = g === '<' ? '>' : '<';
          return M([/par.* ==|^`\w ==/, 'Au départ, cette égalité est fausse : la boucle ne ferait aucun tour.'], [new RegExp(`(?:par.*|^\`\\w) ${c}`), 'C\'est une condition d\'arrêt. Au départ elle est fausse : la boucle ne ferait aucun tour.'], [new RegExp(`(?:par.*|^\`\\w) ${g}`), 'Que doit faire la boucle quand la variable est exactement égale au seuil ? Relis « atteindre » ou « dépasser » dans l\'énoncé.']);
        }
        case 'Boucle non bornée (seuil)': case 'Accumuler jusqu\'à un seuil': case 'Divisions successives': case 'Boucle while et seuil': {
          const S = tours(-1), x = t.match(/print\((\w)\)/)[1], u = /^x/.test(t) ? 'x' : /^s/.test(t) ? 's' : /^c/.test(t) ? 'c' : 'u', c = Object.keys(S[0]).find((k) => k !== u), F = S[S.length - 1], av = S[S.length - 2] || F, m = N(P[2])[0], autre = x === u ? c : u;
          return E([F[autre], `C'est la valeur finale de \`${autre}\`. Le programme affiche \`${x}\`.`], x === u && [av[u], 'Pour cette valeur, la condition est encore vraie : la boucle continue.'], x === u && [m, 'C\'est le seuil. La variable peut le dépasser sans jamais lui être égale.'], x !== u && [av[c], TABLEAU], x !== u && [F[c] + 1, TABLEAU], x === u && q.options && [/./, TABLEAU]);
        }
        case 'Compléter une boucle while':
          return M([/x - 10/, 'Soustraire $10$ ne supprime pas un chiffre. Essaie avec un petit nombre.'], [/x \/ 10/, 'Avec `/`, `x` reste un nombre à virgule : la boucle fait beaucoup trop de tours.'], [/x \/\/ 2/, 'Cette ligne divise par $2$. Par quel nombre divise-t-on pour supprimer un chiffre ?'], [/p \+/, 'La population est multipliée chaque heure, et non augmentée d\'un nombre fixe.'], [/\* h/, 'Cette ligne ne dépend plus de l\'ancienne population.'], [/p \*\*/, '`**` est la puissance. Ici, on multiplie par le même nombre à chaque heure.'],
            [/^`s = k`/, 'À chaque tour, `s` perdrait la somme déjà calculée.'], [/s \+ 1/, 'On ajoute l\'entier `k`, qui change à chaque tour, et non toujours $1$.'], [/2 \* k/, 'Chaque entier est ajouté une seule fois.']);
        case 'Suite de Syracuse': {
          let x = N(t)[0], m = x, n = 0; const S = [x]; while (x !== 1 && n++ < 500) { x = x % 2 ? 3 * x + 1 : x / 2; m = Math.max(m, x); S.push(x); }
          return E([m, 'C\'est la plus grande valeur prise par `x`. Le programme affiche `n`, le nombre de tours.'], [1, 'C\'est la valeur finale de `x`. Le programme affiche `n`.'], [n + 1, 'On compte les tours, c\'est-à-dire les flèches entre les valeurs, et non les valeurs elles-mêmes.'], [n - 1, 'Compte une flèche pour chaque changement de `x`, jusqu\'à la valeur $1$.']);
        }
        case 'Somme des chiffres': {
          const D = String(N(t)[0]).split('').map(Number);
          return E([D.length, 'C\'est le nombre de chiffres. `s` additionne les chiffres eux-mêmes.'], [r - D[0], 'La boucle continue tant que `x` est positif : le dernier chiffre lu compte aussi.'], [D[D.length - 1], 'C\'est le chiffre ajouté au premier tour. La boucle continue.'], [r + 1, 'Refais l\'addition des chiffres, en notant chaque valeur de `s`.'], [r - D[D.length - 1], 'Au premier tour, `x % 10` donne le chiffre des unités : il compte aussi.']);
        }
        case 'Choisir sa boucle':
          if (/^Aucune/.test(bon)) return M([/./, 'Relis la tâche : quelle instruction le programme devrait-il exécuter plusieurs fois ?']);
          return M([/^Aucune/, 'Imagine le programme écrit sans boucle : quelle ligne faudrait-il recopier ?'], [/`for`.*ne connaît pas/, 'Une boucle `for` exige de connaître le nombre de tours : cette raison ne va pas avec ce choix.'], [/`while`, car on connaît/, 'Quand le nombre de tours est connu, une autre boucle est plus simple.'], [/`for`/, 'Peux-tu dire, avant de lancer le programme, combien de tours il fera ?'], [/`while`/, 'Relis l\'énoncé : le nombre de répétitions n\'y est-il pas donné ?']);
        // ---------------------------------------------------------------- palier 4
        case 'Compléter un test en cascade':
          return M([/==/, 'Ce test n\'accepte qu\'un seul âge. Il doit accepter toute une tranche.'], [/age > /, 'Le sens est inversé : quels âges doivent payer ce tarif ?'], [/age >= /, 'Le sens est inversé : quels âges doivent payer ce tarif ?'], [/age <=? /, 'Teste l\'âge limite : paie-t-il ce tarif d\'après l\'énoncé ?']);
        case 'Écrire un test dans une fonction':
          return M([/% 2 = 0/, 'Un seul signe `=` range une valeur. Pour comparer, on en écrit deux.'], [/n % 2`$/, 'Cette fonction renvoie le reste, un nombre, et non `True` ou `False`.'], [/\/\//, '`//` donne le quotient. C\'est le reste qui dit si un nombre est un multiple.'], [/d % n/, 'Les deux nombres sont dans le mauvais ordre : on divise `n` par `d`.'], [/!=/, 'La réponse serait inversée : `True` pour les nombres qui ne conviennent pas.'],
            [/ or /, 'Avec `or`, une seule condition suffit : un nombre trop grand serait accepté.'], [/a < x/, 'Avec ces signes, les bornes de l\'intervalle seraient refusées.'], [/x >= b/, 'Aucun nombre placé entre les deux bornes ne vérifie la seconde condition.'], [/== \d+`$/, 'Ce test n\'accepte qu\'une seule valeur de la variable.'], [/> \d+`$/, '« Au moins » accepte aussi la valeur limite elle-même.'], [/<= \d+`$/, 'Le sens est inversé : relis « au moins ».']);
        case 'Recherche d\'un extremum par balayage': {
          const f = P[1].trim().slice(7), n = t.match(/mystere\((-?\d+), (-?\d+)\)\)/).slice(1).map(Number), X = Array.from({ length: n[1] - n[0] + 1 }, (_, i) => n[0] + i), Y = X.map((x) => val(f, { x })), min = / < m:/.test(t), B = Math[min ? 'min' : 'max'](...Y), xm = X[Y.indexOf(B)], ab = /return xm/.test(t);
          return E(ab ? [B, 'C\'est la valeur de `m`. La fonction renvoie `xm`, le nombre pour lequel elle est atteinte.'] : [xm, 'C\'est le nombre `x` pour lequel cette valeur est atteinte. La fonction renvoie `m`.'], !ab && [Math[min ? 'max' : 'min'](...Y), `Regarde le signe dans \`if\` : \`m\` est remplacé quand \`f(x)\` est plus ${min ? 'petit' : 'grand'}.`], [ab ? X[0] : Y[0], ab ? 'C\'est la valeur de départ de `xm`. Elle change quand on trouve mieux.' : 'C\'est la valeur de départ de `m`. Elle change quand on trouve mieux.'], [ab ? X[X.length - 1] : Y[Y.length - 1], ab ? 'C\'est la dernière valeur de `x`. `xm` ne change que si le test est vrai.' : 'C\'est la dernière valeur calculée. `m` ne change que si le test est vrai.']);
        }
        case 'Enchaîner deux fonctions': {
          const g = P[1].trim().slice(7), f = P[4].trim().slice(7), x = Number(t.match(/g\((-?\d+)\)\)\)/)[1]), y = val(g, { x }), F = (z) => val(f, { x: z }), k = y - x, c = f.match(/^(-?)(\d*)/), a = (c[1] ? -1 : 1) * (Number(c[2]) || 1);
          return E([F(x), '`g` n\'a pas servi. Calcule d\'abord la valeur renvoyée par `g`, puis donne-la à `f`.'], [F(x) + k, 'Tu as appliqué `f` avant `g`. L\'appel écrit à l\'intérieur est exécuté en premier.'], [y, 'C\'est la valeur renvoyée par `g`. Il reste à lui appliquer `f`.'], y < 0 && [F(y) - 2 * a * y * y, 'Le carré d\'un nombre négatif est positif.'], [F(-y), 'Refais le calcul en vérifiant le signe du terme en `x`.']);
        }
        case 'Fonction et tests en cascade': {
          const n = N(t.split('print(')[1])[0], S = [...t.matchAll(/note (>=?) (\d+):\n\s+return "([^"]+)"/g)].map((m) => [m[1], +m[2], m[3]]), k = S.findIndex((x) => x[1] === n), eg = k >= 0 && S[k][0] === '>=' ? (S[k + 1] || [])[2] || 'Insuffisant' : k >= 0 && S[k][2], bord = 'Regarde le cas d\'égalité : `>` refuse le nombre écrit dans le test, `>=` l\'accepte.', bas = 'Python s\'arrête au premier test vrai. Reprends les tests dans l\'ordre, en partant du premier.';
          return [...(eg && eg !== q.answer ? [[eg, bord]] : []), ...['Excellent', 'Très bien', 'Bien', 'Assez bien', 'Insuffisant'].filter((x) => x !== eg).map((x) => [x, bas])].filter(([x]) => !String(q.answer).replace(/[«»\s]/g, '').match(`^${x.replace(' ', '')}$`)).map(([x, m]) => ({ a: [x, `« ${x} »`], m }));
        }
        case 'Fonction et boucle bornée': case 'Fonction et boucle': {
          const n = N(t.split('print(')[1] || '')[0];
          if (!n) return E([6, 'Il manque un facteur. Jusqu\'où va `k` dans `range(1, n + 1)` ?'], [10, 'Tu as additionné. La ligne `p = p * k` multiplie.'], [120, `\`k\` ne va pas jusqu'à $5$. ${EXCLU}`]);
          const e = dans(P[3])[1].slice(4), f = (k) => val(e, { k });
          return E([r - f(n), 'Il manque le dernier terme : avec `range(1, n + 1)`, `k` atteint `n`.'], [r + f(n + 1), `\`k\` s'arrête à \`n\`. ${EXCLU}`], [f(n), 'C\'est le dernier terme. `s` additionne tous les termes.'], [n * (n + 1) / 2, `Tu as additionné les valeurs de \`k\`. À chaque tour, on ajoute \`${e}\`.`], [f(1), 'Tu as fait un seul tour. `return` n\'est pas dans la boucle : il est exécuté à la fin.'], /\*\* 3/.test(e) && [3 * n * (n + 1) / 2, '`k ** 3` est une puissance, et non le triple de `k`.']);
        }
        case 'Écrire une fonction':
          return M([/print/, '`print` affiche la valeur, mais la fonction ne renvoie rien.'], [/f = /, 'Cette ligne range une valeur dans une variable. Avec quel mot une fonction renvoie-t-elle son résultat ?'], [/a \+ b \/ 2/, 'La division est calculée avant l\'addition : seul `b` serait divisé.'], [/\* 2`/, 'Une moyenne est comprise entre les deux nombres. Ici, le résultat serait plus grand.'], [/L \+ l/, 'Cette somme de deux longueurs ne donne pas une aire.'], [/return L`/, 'La largeur `l` n\'est pas utilisée dans ce calcul.'], [/\dx|\)\(/, 'En Python, une multiplication s\'écrit toujours avec `*`.']);
        case 'Fonction avec test': {
          const K = Number(P[1].match(/< (-?\d+)/)[1]), [e, f] = [P[2], P[4]].map((l) => l.trim().slice(7)), [u, w] = [...t.split('print')[1].matchAll(/f\((-?\d+)\)/g)].map((m) => +m[1]), F = (x) => val(x < K ? e : f, { x });
          return E([val(f, { x: u }) + val(e, { x: w }), 'Tu as inversé les deux branches. Teste chaque nombre avant de choisir le calcul.'], [val(e, { x: u }) + val(e, { x: w }), 'Tu as utilisé la première branche pour les deux appels. Refais le test pour chacun.'], [val(f, { x: u }) + val(f, { x: w }), 'Tu as utilisé la seconde branche pour les deux appels. Refais le test pour chacun.'], [F(u), 'C\'est le résultat du premier appel seulement. Le programme additionne les deux.'], [F(w), 'C\'est le résultat du second appel seulement. Le programme additionne les deux.']);
        }
        case 'Corriger une fonction':
          return M([/par `print\(f\(n\)/, '`n` n\'existe pas non plus à cet endroit du programme.'], [/par `print\(s\)/, 'La fonction ne renverrait plus rien, et `print` serait exécuté à chaque tour de la boucle.'], [/par `print/, '`print` affiche encore au lieu de renvoyer : la fonction ne donne rien au programme.'], [/par `y =/, 'La fonction ne renvoie toujours rien : corrige-la d\'abord.'], [/return x \* 2/, 'Le carré d\'un nombre n\'est pas son double : il reste une erreur.'], [/return 3 \+ x/, 'Tripler un nombre, c\'est le multiplier par $3$.'], [/^Décaler `s/, 'La somme ne serait plus calculée dans la boucle.'], [/range\(1, n\)/, 'Le programme s\'arrêterait encore dès le premier tour.'], [/f\(\)/, 'La fonction a besoin d\'un paramètre : l\'appel lui donne un nombre.'], [/par `return \d+ \* x`/, 'Le terme constant de la fonction a disparu.']);
        case 'Fonction booléenne':
          return M([/pair/, 'Essaie avec $n = 9$ : ce nombre est impair, et la fonction renvoie pourtant `False`.'], [/carré/, 'Essaie avec $n = 9$, qui est un carré : que renvoie la fonction quand $d = 3$ ?'], [/divisible/, 'Un seul diviseur trouvé suffit pour renvoyer `False`.']);
        default: return [];
      } })();
      const num = (x) => String(x).replace(/[$\s]/g, '').replace('{,}', ','), autres = /^\$-?[\d{,}]+\$$/.test(String(q.answer)) && P[0] ? choix.filter((x) => !l.some((e) => [].concat(e.a).some((a) => num(a) === num(x)))) : [];
      return autres.length ? [...l, { a: autres, m: /___/.test(t) ? 'Remplace `___` par ce nombre et fais tourner le programme : obtiens-tu le résultat annoncé ?' : 'Fais tourner le programme à la main : un tableau, avec une ligne par instruction exécutée.' }] : l;
    },
    familles_2S4() {
      return {
        1: [
          () => { // tableau d'exécution : une variable ne change que par une affectation
            const [a, b, c, k, v] = cherche(() => [rnd(3, 9), rnd(2, 12), rnd(2, 6), rnd(2, 4), rnd(0, 3)], ([x, y, z, m]) => new Set([x, y, x + z, m * x, m * (x + z), m * y, m * (x + y)]).size === 7 && y !== z && m !== z && y !== x + z);
            const [l1, l2, q, r, F] = [
              [`b = ${k} * a`, `a = a + ${c}`, 'b', k * a, [[k * (a + c), '`b` est calculé avec la valeur de `a` au moment de la ligne 3. Changer `a` ensuite ne recalcule pas `b`.'], [b, 'C\'est l\'ancienne valeur de `b`. La ligne 3 l\'a remplacée.'], [a + c, 'C\'est la nouvelle valeur de `a`. La case demandée est dans la colonne `b`.']]],
              ['a = a + b', `b = ${k} * a`, 'b', k * (a + b), [[k * a, 'À la ligne 4, `a` a déjà changé : utilise sa nouvelle valeur.'], [a + b, 'C\'est la valeur de `a`. La case demandée est dans la colonne `b`.'], [b, 'C\'est l\'ancienne valeur de `b`. La ligne 4 la remplace.']]],
              [`a = a + ${c}`, `a = ${k} * a`, 'a', k * (a + c), [[k * a, 'La ligne 3 a déjà changé `a` : la ligne 4 part de cette nouvelle valeur.'], [a + c, 'C\'est la valeur de `a` après la ligne 3. Il reste une ligne à exécuter.'], [k * a + c, 'Tu as multiplié avant d\'ajouter. Les lignes s\'exécutent de haut en bas.']]],
              [`b = a + ${c}`, `a = ${k} * b`, 'a', k * (a + c), [[k * b, 'À la ligne 4, `b` a déjà changé : utilise sa nouvelle valeur.'], [a + c, 'C\'est la valeur de `b`. La case demandée est dans la colonne `a`.'], [a, 'C\'est l\'ancienne valeur de `a`. La ligne 4 la remplace.']]]
            ][v], P = [`a = ${a}`, `b = ${b}`, l1, l2];
            const E = [[a, ''], [a, b]], x = (s) => (s === `a = a + ${c}` ? a + c : s === 'a = a + b' ? a + b : s === `b = ${k} * a` ? k * a : a + c);
            E.push(l1[0] === 'a' ? [x(l1), b] : [a, x(l1)]); E.push(v === 0 ? [a + c, k * a] : v === 1 ? [a + b, r] : v === 2 ? [r, b] : [r, a + c]);
            const T1 = (plein) => tableau([['Ligne', '`a`', '`b`'], ...P.map((s, i) => [`${i + 1}. \`${s}\``, ...(plein || i < 2 ? E[i] : i === 2 ? ['$\\ldots$', '$\\ldots$'] : [q === 'a' ? '$\\mathbf{?}$' : '$\\ldots$', q === 'b' ? '$\\mathbf{?}$' : '$\\ldots$'])])]);
            return exo({
              title: 'Compléter un tableau d\'exécution', skill: 'Suivre l\'évolution des variables ligne après ligne',
              statement: `Le tableau donne la valeur de \`a\` et de \`b\` après chaque ligne d'un programme.${T1()}Quel nombre faut-il écrire à la place du point d'interrogation ?`, answer: String(r),
              hint1: 'Complète d\'abord la ligne 3 du tableau. Quelle variable change ? Laquelle garde sa valeur ?', hint2: v ? `Après la ligne 3, \`a\` vaut $${E[2][0]}$ et \`b\` vaut $${E[2][1]}$.` : 'La ligne 4 ne change qu\'une seule variable. Laquelle ?',
              solution: `On complète le tableau de haut en bas. À chaque ligne, seule la variable écrite à gauche du signe \`=\` change.${T1(true)}La case demandée contient $${r}$.`, fautes: ecarts(r, F)
            });
          },
          () => { // organigramme
            const [x, K, c, m, i, j] = cherche(() => { const s = rnd(4, 15); return [s, Math.random() < 0.35 ? s : rnd(4, 15), rnd(2, 9), rnd(0, 2), rnd(0, 3), rnd(0, 3)]; }, ([s, k, d, , u, v]) => u !== v && new Set([2 * s, s + 10, 3 * s, s - 1, s, 2 * s + d, s + 10 + d, 3 * s + d, s - 1 + d]).size === 9 && s + d !== k);
            const A = [['y = 2 * x', 2 * x], ['y = x + 10', x + 10], ['y = 3 * x', 3 * x], ['y = x - 1', x - 1]], [test, vrai, dit] = [[`x < ${K}`, x < K, `$${x} < ${K}$`], [`x >= ${K}`, x >= K, `$${x} \\geqslant ${K}$`], ['x % 2 == 0', x % 2 === 0, `« $${x}$ est pair »`]][m];
            const [o, n] = vrai ? [A[i], A[j]] : [A[j], A[i]];
            return exo({
              title: 'Suivre un organigramme', skill: 'Lire une instruction conditionnelle sur un organigramme',
              statement: `Quel nombre est affiché à la fin ?${organigramme(`x = ${x}`, test, A[i][0], A[j][0], [`y = y + ${c}`, 'print(y)'])}`, answer: String(o[1] + c),
              hint1: 'Commence par le losange : le test est-il vrai ou faux ? Suis ensuite un seul chemin.', hint2: 'Les deux chemins se rejoignent : la dernière boîte est toujours exécutée.',
              solution: `On teste : ${dit} est ${vrai ? 'vrai' : 'faux'}. On suit le chemin « ${vrai ? 'vrai' : 'faux'} » : \`${o[0]}\`, donc \`y\` vaut $${o[1]}$.\n\nOn exécute ensuite \`y = y + ${c}\` : \`y\` vaut $${o[1]} + ${c} = ${o[1] + c}$. Le nombre affiché est $${o[1] + c}$.`,
              fautes: ecarts(o[1] + c, [[n[1] + c, 'Tu as suivi l\'autre chemin. Remplace `x` par sa valeur dans le losange, puis relis le test.'], [o[1], 'Il reste une boîte à exécuter : `y` change encore avant l\'affichage.'], [n[1], 'Relis le test, puis va jusqu\'à la dernière boîte : `y` change encore avant l\'affichage.'], [x, 'C\'est la valeur de départ de `x`. Le programme affiche `y`.'], [x + c, 'Avant la dernière boîte, `y` a reçu une valeur sur l\'un des deux chemins.']])
            });
          },
          () => { // écrire une formule
            const [quoi, bon, v, r, F, s] = cherche(() => pick(FORMULES)(), (f) => new Set([f[3], ...f[4].map((x) => x[1])]).size === 4), val = Object.entries(v).map(([n, x]) => `\`${n} = ${x}\``);
            return qcm({
              title: 'Écrire une formule avec des variables', skill: 'Écrire une affectation qui calcule avec plusieurs variables',
              statement: `${quoi}\n\nPar exemple, avec ${liste(val)}, on doit trouver $${nb(r)}$. Quelle instruction convient ?`, bon: `\`${bon}\``, faux: F.map(([t, , m]) => [`\`${t}\``, m]),
              hint1: 'Fais d\'abord le calcul de l\'exemple à la main, en notant les opérations.', hint2: 'Remplace les variables par les valeurs de l\'exemple dans chaque proposition.',
              solution: `${s}\n\nOn écrit \`${bon}\`. Avec l'exemple, on trouve bien $${nb(r)}$.`
            });
          }
        ],
        2: [
          () => { // de l'affichage au range, ou à l'instruction print
            const [a, p, m] = cherche(() => [rnd(1, 9), rnd(2, 6), rnd(4, 5)], ([x, y]) => x !== y && x !== 2 * y), L = Array.from({ length: m }, (_, i) => a + p * i), z = L[m - 1], b = z + rnd(1, p), un = Math.random() < 0.5;
            const R = (...x) => `\`range(${x.join(', ')})\``, X = (s) => `\`${s}\``;
            const faux = un ? [[R(a, z, p), 'La borne de droite est exclue : écris la dernière valeur donnée par ce `range`.'], [R(a, b), 'Sans troisième nombre, `i` avance de $1$ en $1$.'], [R(p, b, a), 'Le premier nombre est la valeur de départ, le troisième est l\'écart entre deux valeurs. Vérifie leur place.'], [R(a, m, p), 'Avec trois nombres, le deuxième est une borne à ne pas atteindre, et non le nombre de valeurs.']]
              : [[X(`${a} * k + ${p}`), 'Calcule la valeur affichée pour $k = 0$, puis l\'écart entre deux valeurs.'], [X(`${p} * k + ${a + p}`), `\`range(${m})\` commence à $0$. Quel nombre serait affiché en premier ?`], [X(`k + ${a}`), 'Avec cette écriture, les nombres affichés augmentent de $1$ à chaque tour.'], [X(`${p} * k`), 'Calcule la valeur affichée pour $k = 0$ : est-ce le premier nombre demandé ?']];
            const bon = un ? R(a, b, p) : X(`${p} * k + ${a}`);
            return qcm({
              title: 'Reconnaître une boucle d\'après son affichage', skill: 'Choisir les valeurs prises par la variable d\'une boucle',
              statement: `Ce programme doit afficher, dans cet ordre, les nombres ${liste(L.map((x) => `$${x}$`))}.${py(...(un ? ['for i in ___:', '    print(i)'] : [`for k in range(${m}):`, '    print(___)']))}Par quoi faut-il remplacer \`___\` ?`, bon, faux: melange(faux),
              hint1: 'Quel est le premier nombre affiché ? De combien augmente-t-on à chaque tour ?', hint2: un ? '`range(a, b, p)` part de `a` et avance de `p` en `p`, sans atteindre `b`.' : `Au premier tour, \`k\` vaut $0$. Au dernier, \`k\` vaut $${m - 1}$.`,
              solution: `Le premier nombre est $${a}$ et on avance de $${p}$ en $${p}$.\n\n` + (un ? `Il faut donc partir de $${a}$, avec un pas de $${p}$, et aller jusqu'à $${z}$ sans atteindre $${z + p}$ : ${bon} convient.` : `Pour $k = 0$, on doit obtenir $${a}$, puis $${p}$ de plus à chaque tour : ${bon} convient. Au dernier tour, $${p} \\times ${m - 1} + ${a} = ${z}$.`)
            });
          },
          () => { // question inverse : valeur de départ
            const op = (t, k) => ({ t: t === '*' ? `x = ${k} * x` : `x = x ${t} ${k}`, f: (x) => (t === '*' ? k * x : t === '+' ? x + k : x - k), g: (x) => (t === '*' ? x / k : t === '+' ? x - k : x + k), d: t === '*' ? `on divise par $${k}$` : t === '+' ? `on soustrait $${k}$` : `on ajoute $${k}$` });
            const boucle = Math.random() < 0.4;
            const d = cherche(() => {
              const x = rnd(3, 12), n = rnd(3, 4), O = boucle ? Array(n).fill(pick([op('+', rnd(4, 15)), op('-', rnd(2, 9)), op('*', 2), op('*', 3)])) : pick([[op(pick(['+', '-']), rnd(2, 9)), op('*', rnd(2, 5)), op(pick(['+', '-']), rnd(2, 9))], [op('*', rnd(2, 4)), op(pick(['+', '-']), rnd(2, 9)), op('*', rnd(2, 3))]]);
              const S = O.reduce((s, o) => [...s, o.f(s[s.length - 1])], [x]), r = S[S.length - 1];
              return { x, n, O, S, r, u: O.reduce((s, o) => o.g(s), r), w: O.reduce((s, o) => o.f(s), r) };
            }, (e) => e.S.every((s) => Math.abs(s) < 400) && new Set(e.S).size === e.S.length && (boucle || (e.u !== e.x && !e.S.includes(e.u))) && e.S.every((s) => s > 0));
            const { x, n, O, S, r, u, w } = d, R = S.slice().reverse();
            return exo({
              title: 'Retrouver la valeur de départ', skill: 'Remonter un programme à partir de son résultat',
              statement: `Ce programme affiche $${r}$. Un nombre de la première ligne est effacé.${py('x = ___', ...(boucle ? [`for k in range(${n}):`, `    ${O[0].t}`] : O.map((o) => o.t)), 'print(x)')}Quel nombre a été effacé ?`, answer: String(x),
              hint1: 'Pars du nombre affiché et remonte le programme, de la dernière instruction à la première.', hint2: `La dernière instruction exécutée sur \`x\` est \`${O[O.length - 1].t}\`. Quelle était la valeur de \`x\` juste avant ?`,
              solution: `On remonte le programme en défaisant chaque opération.${boucle ? ` La boucle fait $${n}$ tours. Pour défaire chacun d'eux, ${O[0].d}.` : ` En partant de la fin, ${liste(O.slice().reverse().map((o) => o.d), 'puis')}.`}\n\nLes valeurs de \`x\`, de la dernière à la première, sont ${liste(R.map((s) => `$${s}$`))}.\n\nLe nombre effacé est $${x}$. On contrôle en exécutant le programme avec ce nombre : il affiche bien $${r}$.`,
              fautes: ecarts(x, [[r, 'C\'est le nombre affiché à la fin. On cherche la valeur de `x` avant toutes les opérations.'], [S[S.length - 2], boucle ? 'Tu as défait un seul tour. La ligne décalée est exécutée plusieurs fois.' : 'Tu as défait seulement la dernière opération. Continue à remonter.'], [S[1], boucle ? 'Compte les tours de la boucle : il faut défaire l\'opération à chacun d\'eux.' : 'C\'est la valeur de `x` après la première opération. Il reste à la défaire.'], !boucle && Number.isInteger(u) && [u, 'Tu as défait les opérations dans l\'ordre du programme. Il faut commencer par la dernière.'], [w, 'Tu as exécuté le programme à partir du nombre affiché. Il faut faire le chemin contraire.']])
            });
          },
          () => { // effet du décalage : nombre de lignes affichées
            const v = rnd(0, 3), [a, b, d] = cherche(() => { const x = rnd(1, 5), t = rnd(6, 14); return [x, x + t, rnd(2, 4)]; }, ([x, y, z]) => { const M = mult(x, y, z); return M > 1 && mult(x, y + 1, z) >= M && 2 * M !== y - x; });
            const t = b - a, M = mult(a, b, d), r = [M, M + t, M + 1, t + 1][v], ens = (l) => liste(l.map((k) => `$${k}$`)), oui = Array.from({ length: t }, (_, i) => a + i).filter((k) => k % d === 0);
            const P = [`for i in range(${a}, ${b}):`, ...(v < 3 ? [`    if i % ${d} == 0:`, '        print(i)'] : ['    print(i)']), ...(v === 1 ? ['    print("suivant")'] : v > 1 ? ['print("fin")'] : [])];
            return exo({
              title: 'Compter les lignes affichées', skill: 'Savoir ce que l\'indentation fait répéter',
              statement: `Chaque \`print\` écrit une ligne à l'écran.${py(...P)}Combien de lignes ce programme affiche-t-il ?`, answer: String(r),
              hint1: 'Combien de tours la boucle fait-elle ? Pour chaque `print`, demande-toi s\'il est dans la boucle, et s\'il dépend du test.', hint2: `La variable \`i\` prend les valeurs entières de $${a}$ à $${b - 1}$.`,
              solution: `La boucle fait $${t}$ tours : \`i\` va de $${a}$ à $${b - 1}$.\n\n${v < 3 ? `\`print(i)\` dépend du test : il est exécuté pour ${ens(oui)}, donc $${M}$ fois.` : `\`print(i)\` est décalé : il est exécuté à chaque tour, donc $${t}$ fois.`}${v === 1 ? ` \`print("suivant")\` est aligné avec \`if\` : il est exécuté à chaque tour, donc $${t}$ fois.` : v > 1 ? ' `print("fin")` n\'est pas décalé : il est exécuté une seule fois, après la boucle.' : ''}\n\nLe programme affiche ${v ? `$${v === 1 ? `${M} + ${t}` : v === 2 ? `${M} + 1` : `${t} + 1`} = ${r}$` : `$${M}$`} lignes.`,
              fautes: ecarts(r, [v > 1 && [2, 'Tu as compté les `print` écrits dans le programme. Celui qui est dans la boucle est exécuté plusieurs fois.'], v < 3 && [v === 1 ? 2 * t : v === 2 ? t + 1 : t, 'As-tu tenu compte du test ? Une ligne placée sous `if` n\'est pas exécutée à chaque tour.'], v === 1 && [M + 1, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v === 2 && [M + t, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v === 3 && [2 * t, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v > 1 && [r - 1, 'N\'oublie aucun `print`, même après la boucle.'], v === 1 && [M, 'Tu as compté les affichages d\'un seul `print`. Il y en a deux.'], v && [t, 'Le nombre de tours ne suffit pas : regarde, pour chaque `print`, combien de fois il est exécuté.'], [[mult(a, b + 1, d), mult(a, b + 1, d) + t + 1, mult(a, b + 1, d) + 1, t + 2][v], `Quelle est la dernière valeur de \`i\` ? \`range(${a}, ${b})\` exclut la borne de droite.`]])
            });
          }
        ],
        3: [
          () => { // affirmations sur une boucle while
            const g = Math.random() < 0.45, [u, k, s, i] = cherche(() => { const x = rnd(2, 12), y = g ? 2 : rnd(4, 15), m = rnd(3, 5), z = g ? x * y ** m : x + y * m; return [x, y, Math.random() < 0.5 ? z : z - rnd(1, 3), m]; }, ([x, y]) => x !== y);
            const l = g ? `u = ${k} * u` : `u = u + ${k}`, f = (x) => (g ? k * x : x + k), S = [u]; while (S[S.length - 1] < s) S.push(f(S[S.length - 1]));
            const n = S.length - 1, fin = S[n], pile = fin === s, [V, W, X, Y] = cherche(() => [pick([0, 0, 1, -1]), pick([true, false]), pick([true, false]), pick([true, false])], (x) => new Set([!x[0], x[1], x[2], x[3], !pile]).size === 2);
            const pool = [
              { t: `La boucle fait $${n + V}$ tours.`, v: !V, p: `Après chaque tour, \`u\` vaut ${liste(S.slice(1).map((x) => `$${x}$`))} : la boucle fait $${n}$ tours.` },
              { t: `À la fin, \`u\` vaut $${W ? fin : S[n - 1]}$.`, v: W, p: `Pour \`u\` égal à $${S[n - 1]}$, la condition est encore vraie, et on fait un tour de plus : \`u\` vaut $${fin}$ à la fin.` },
              X ? { t: `Sans la ligne \`${l}\`, la boucle ne s'arrêterait jamais.`, v: true, p: `\`u\` garderait toujours la valeur $${u}$ : la condition resterait vraie.` } : { t: 'Sans la ligne `n = n + 1`, la boucle ne s\'arrêterait jamais.', v: false, p: 'La condition dépend de `u`, qui change toujours. Seul le compteur `n` resterait à $0$.' },
              { t: `Avec \`while u <= ${s}:\`, le programme afficherait le même nombre.`, v: !pile, p: pile ? `\`u\` prend exactement la valeur $${s}$ : avec \`<=\`, il y aurait un tour de plus.` : `\`u\` ne prend jamais la valeur $${s}$ : les deux conditions donnent le même nombre de tours.` },
              Y ? { t: `Avec \`u = ${s}\` au départ, le programme afficherait $0$.`, v: true, p: `$${s} < ${s}$ est faux dès le premier test : la boucle ne fait aucun tour.` } : { t: `Avec \`u = ${s}\` au départ, la boucle ferait un tour.`, v: false, p: `La condition est testée avant le premier tour, et $${s} < ${s}$ est faux : aucun tour.` }
            ];
            const P = cherche(() => tire(pool, 4), (x) => x.some((y) => y.v) && x.some((y) => !y.v));
            return multi({
              titre: 'Juger une boucle while', competence: 'Analyser une boucle non bornée', sujet: `Voici un programme.${py(`u = ${u}`, 'n = 0', `while u < ${s}:`, `    ${l}`, '    n = n + 1', 'print(n)')}`, propositions: P,
              indice: 'Fais un tableau : une ligne par tour, avec les valeurs de `u` et de `n`.', indice2: 'La condition est testée avant chaque tour. Juge chaque affirmation séparément, en partant du programme d\'origine.'
            });
          },
          () => { // langage naturel et Python
            const A = pick(ALGOS)(), nl = Math.random() < 0.35, [de, vers] = nl ? [1, 0] : [0, 1], bloc = (c, trou) => programme(A.l.map((x, i) => (trou && i === A.k ? `${x[c].match(/^ */)[0]}___` : x[c])), c ? 'python' : 'text'), t = (s) => (nl ? `« ${s.replace(/ :$/, '')} »` : `\`${s}\``), bon = t(A.l[A.k][vers].trim());
            return qcm({
              title: 'Du langage naturel à Python', skill: 'Traduire un algorithme en langage naturel ou en Python',
              statement: `Voici ${nl ? 'un programme en Python' : 'un algorithme en langage naturel'}.${bloc(de)}On le traduit ${nl ? 'en langage naturel' : 'en Python'}.${bloc(vers, true)}Par quoi faut-il remplacer \`___\` ?`, bon, faux: melange(A[nl ? 'nl' : 'py']).map(([s, m]) => [t(s), m]),
              hint1: 'Repère la ligne correspondante dans la première version. Que doit-elle faire exactement ?', hint2: ['', 'Écris la première et la dernière valeur prises par `i`.', 'Compare les conditions, puis essaie sur un petit nombre.'][A.k],
              solution: `${A.ok}\n\nLa ligne manquante est ${bon}.`
            });
          },
          () => { // quotients et restes successifs : le moins de billets possible
            const o = Math.random() < 0.35, D = o ? [12, 6, 1] : pick([[20, 10, 5], [50, 20, 10]]), r = cherche(() => D[2] * (o ? rnd(20, 70) : rnd(9, 38)), (x) => x % D[0] >= D[1] && x % D[0] % D[1] > 0 && x >= D[0]);
            const a = Math.floor(r / D[0]), r1 = r % D[0], b = Math.floor(r1 / D[1]), r2 = r1 % D[1], c = r2 / D[2], p = prenom();
            return exo({
              title: 'Répartir avec des quotients et des restes', skill: 'Suivre les changements d\'une variable',
              statement: `${o ? `Une ferme emballe $${r}$ œufs dans des boîtes de $12$, puis de $6$. Les derniers œufs sont vendus à l'unité.` : `Un distributeur rend $${r}$ € avec des billets de $${D[0]}$ €, $${D[1]}$ € et $${D[2]}$ €. Il utilise d'abord les plus gros billets.`} ${p.nom} écrit ce programme.${py(`r = ${r}`, `a = r // ${D[0]}`, `r = r % ${D[0]}`, `b = r // ${D[1]}`, `r = r % ${D[1]}`, ...(o ? ['c = r'] : [`c = r // ${D[2]}`]), 'print(a + b + c)')}Quel nombre le programme affiche-t-il ?`, answer: String(a + b + c),
              hint1: 'Suis la valeur de `r` : elle change deux fois.', hint2: `\`a\` vaut $${a}$. Il reste ensuite $${r1}$ ${o ? 'œufs à ranger' : '€ à rendre'} : c'est la nouvelle valeur de \`r\`.`,
              solution: `On suit \`r\` pas à pas.\n\n• $${r} = ${D[0]} \\times ${a} + ${r1}$ : \`a\` vaut $${a}$, puis \`r\` vaut $${r1}$.\n• $${r1} = ${D[1]} \\times ${b} + ${r2}$ : \`b\` vaut $${b}$, puis \`r\` vaut $${r2}$.\n• \`c\` vaut $${c}$.\n\nLe programme affiche $${a} + ${b} + ${c} = ${a + b + c}$. ${o ? `Il y a $${a}$ ${pl(a, 'boîte')} de $12$, $${b}$ ${pl(b, 'boîte')} de $6$ et $${c}$ ${pl(c, 'œuf')} à l'unité.` : `C'est le nombre de billets rendus.`}`,
              fautes: ecarts(a + b + c, [[a + Math.floor(r / D[1]) + Math.floor(r / D[2]), 'Tu as gardé la valeur de départ de `r` dans les trois divisions. `r` est remplacé par un reste, deux fois.'], [a, `C'est la valeur de \`a\`. Le programme affiche la somme de trois nombres.`], [a + b, 'Il manque une valeur : le programme affiche `a + b + c`.'], [r1, 'C\'est une valeur de `r` pendant le calcul. Le programme affiche `a + b + c`.'], [r2, 'C\'est la dernière valeur de `r`. Le programme affiche `a + b + c`.'], [r, `C'est le nombre de départ. Le programme affiche \`a + b + c\`.`], [a + b + Math.floor(r1 / D[2]), 'Avant de calculer `c`, le programme change `r` une deuxième fois.']])
            });
          }
        ],
        4: [
          () => { // question inverse : seuil
            const g = Math.random() < 0.5, e = Math.random() < 0.5, M = Math.random() < 0.5, [u, k, n] = cherche(() => [rnd(2, 9), g ? pick([2, 3]) : rnd(6, 15), rnd(3, 5)], ([x, y, z]) => x !== y && (!g || x * y ** z < 1000));
            const S = Array.from({ length: n + 1 }, (_, i) => (g ? u * k ** i : u + k * i)), [av, ap] = [S[n - 1], S[n]], r = M ? (e ? ap - 1 : ap) : (e ? av : av + 1), autre = M ? (e ? av : av + 1) : (e ? ap - 1 : ap), o = e ? '<=' : '<', bord = M ? (e ? ap : ap - 1) : (e ? av + 1 : av);
            return exo({
              title: 'Retrouver le seuil d\'une boucle', skill: 'Raisonner sur la condition d\'arrêt d\'une boucle',
              statement: `Dans ce programme, \`S\` est un nombre entier. Le programme affiche $${n}$.${py(`u = ${u}`, 'n = 0', `while u ${o} S:`, `    u = ${g ? `${k} * u` : `u + ${k}`}`, '    n = n + 1', 'print(n)')}Quelle est la plus ${M ? 'grande' : 'petite'} valeur possible de \`S\` ?`, answer: String(r),
              hint1: 'Écris les valeurs de `u` tour après tour. Pour quelle valeur de `u` la condition est-elle vraie une dernière fois ? Pour laquelle est-elle fausse ?', hint2: `Après $${n - 1}$ tours, \`u\` vaut $${av}$. Après $${n}$ tours, \`u\` vaut $${ap}$.`,
              solution: `Les valeurs de \`u\` sont ${liste(S.map((x) => `$${x}$`))}.\n\n• La boucle a fait le dernier tour : la condition était vraie quand \`u\` valait $${av}$. On a donc $${av} ${e ? '\\leqslant' : '<'} S$.\n• Elle s'est ensuite arrêtée : la condition est fausse quand \`u\` vaut $${ap}$. On a donc $S ${e ? '<' : '\\leqslant'} ${ap}$.\n\nLes entiers possibles vont de $${e ? av : av + 1}$ à $${e ? ap - 1 : ap}$. La plus ${M ? 'grande' : 'petite'} valeur de \`S\` est $${r}$.`,
              fautes: ecarts(r, [[autre, `Avec ce seuil, le programme affiche bien $${n}$. Existe-t-il un seuil plus ${M ? 'grand' : 'petit'} qui convient aussi ?`], [bord, `Que se passe-t-il quand \`u\` est exactement égal à \`S\` ? Regarde le signe \`${o}\`.`], [M ? (g ? k * ap : ap + k) : (g ? av / k : av - k), 'Compte de nouveau les tours : au départ, `n` vaut $0$ et aucun tour n\'est encore fait.']])
            });
          },
          () => { // valeurs possibles d'une fonction aléatoire
            const t = rnd(0, 2), M = Math.random() < 0.5;
            const d = cherche(() => {
              if (t === 0) { const m = pick([4, 6, 8]), q = pick([4, 6, 8, 10]), p = rnd(2, 5); return { l: [`    a = randint(1, ${m})`, `    b = randint(1, ${q})`, `    return ${p} * a - b`], V: range(m).flatMap((a) => range(q).map((b) => p * a - b)), F: M ? [[p * m - q, 'Tu as pris la plus grande valeur de `a` et celle de `b`. Quand `b` augmente, le résultat diminue.'], [p * m, 'As-tu soustrait `b` ? Sa plus petite valeur n\'est pas $0$.'], [m * p - p, 'On soustrait `b`, qui est tiré à part. Quelle valeur de `b` donne le plus grand résultat ?']] : [[p - 1, 'Tu as pris la plus petite valeur de `a` et celle de `b`. Quand `b` augmente, le résultat diminue.'], [0, 'Le résultat peut être négatif : essaie avec une grande valeur de `b`.'], [-q, 'La plus petite valeur de `a` n\'est pas $0$.']], s: M ? `Le résultat est le plus grand quand \`a\` est le plus grand possible et \`b\` le plus petit possible : \`a\` vaut $${m}$ et \`b\` vaut $1$. On obtient $${p} \\times ${m} - 1 = ${p * m - 1}$.` : `Le résultat est le plus petit quand \`a\` est le plus petit possible et \`b\` le plus grand possible : \`a\` vaut $1$ et \`b\` vaut $${q}$. On obtient $${p} \\times 1 - ${q} = ${p - q}$.`, h: 'Faut-il une grande ou une petite valeur de `a` ? Et de `b` ?' }; }
              if (t === 1) { const m = rnd(3, 5) * 2 - pick([0, 1]), k = rnd(2, 4), c = rnd(5, 12), f = (a) => (a % 2 ? a + c : k * a), V = range(m).map(f); return { l: [`    a = randint(1, ${m})`, '    if a % 2 == 0:', `        return ${k} * a`, '    else:', `        return a + ${c}`], V, F: M ? [[f(m), 'Tu as calculé le résultat pour la plus grande valeur de `a`. L\'autre branche peut donner davantage.'], [k * (m % 2 ? m : m - 1), 'Pour cette valeur de `a`, quelle branche est exécutée ? Teste sa parité.'], [m, 'C\'est la plus grande valeur de `a`. La fonction renvoie un résultat calculé à partir de `a`.'], [m % 2 ? m - 1 + c : m + c, 'Pour cette valeur de `a`, quelle branche est exécutée ? Teste sa parité.']] : [[f(1), 'Tu as calculé le résultat pour $a = 1$. L\'autre branche peut donner moins.'], [k, 'Pour $a = 1$, quelle branche est exécutée ? Teste sa parité.'], [1, 'C\'est la plus petite valeur de `a`. La fonction renvoie un résultat calculé à partir de `a`.']], s: `On calcule le résultat pour chaque valeur de \`a\`.${tableau([['`a`', ...range(m)], ['résultat', ...V]])}Le plus ${M ? 'grand' : 'petit'} est $${Math[M ? 'max' : 'min'](...V)}$.`, h: 'Sépare les valeurs paires et les valeurs impaires de `a`.' }; }
              const m = rnd(3, 6), q = rnd(3, 8), k = pick([1, 1, 2]); return { n: true, l: [`    a = randint(1, ${m})`, `    b = randint(1, ${q})`, `    return ${k === 1 ? 'a' : '2 * a'} + b`], V: range(m).flatMap((a) => range(q).map((b) => k * a + b)), F: [[m * q, 'C\'est le nombre de tirages (`a`, `b`). Plusieurs tirages donnent le même résultat.'], [k * m + q, 'C\'est le plus grand résultat possible. Le plus petit n\'est pas $1$.'], [m + q, 'Tu as additionné le nombre de valeurs de `a` et celui de `b`. Écris plutôt le plus petit et le plus grand résultat.'], [k * m + q - k - 1, 'C\'est l\'écart entre le plus grand et le plus petit résultat. Compte les entiers, les deux compris.']], s: `Le plus petit résultat est $${k + 1}$, le plus grand est $${k === 1 ? '' : '2 \\times '}${m} + ${q} = ${k * m + q}$. Tous les entiers entre les deux sont possibles.\n\nDe $${k + 1}$ à $${k * m + q}$, il y a $${k * m + q} - ${k + 1} + 1 = ${k * m + q - k}$ entiers.`, h: 'Quel est le plus petit résultat possible ? Et le plus grand ? Tous les entiers entre les deux sont-ils possibles ?' };
            }, (x) => { const V = x.V, w = x.n ? new Set(V).size : Math[M ? 'max' : 'min'](...V); return !x.n && t === 1 ? w !== V[M ? V.length - 1 : 0] : true; });
            const r = d.n ? new Set(d.V).size : Math[M ? 'max' : 'min'](...d.V);
            return exo({
              title: 'Une fonction qui tire au hasard', skill: 'Prévoir les valeurs renvoyées par une fonction aléatoire',
              statement: `L'instruction \`randint(1, n)\` donne un entier au hasard de $1$ à $n$, bornes comprises.${py('from random import randint', '', 'def jeu():', ...d.l)}${d.n ? 'On appelle `jeu()` un grand nombre de fois. Combien de résultats **différents** peut-on obtenir ?' : `Quel est le plus ${M ? 'grand' : 'petit'} nombre que l'appel \`jeu()\` peut renvoyer ?`}`, answer: String(r),
              hint1: 'Écris les valeurs que `randint` peut donner. À chaque appel, le tirage recommence.', hint2: d.h, solution: d.s, fautes: ecarts(r, d.F)
            });
          },
          () => { // tester une fonction
            const [but, prog, appel, x, ok, juste, rendu, pourquoi] = pick(FAUSSES)(), t = (y) => `\`${appel(y)}\``;
            return qcm({
              title: 'Choisir un essai qui révèle l\'erreur', skill: 'Tester une fonction sur des cas bien choisis',
              statement: `${but}${py(...prog)}Cette fonction contient une erreur. Quel appel permet de s'en rendre compte, parce que son résultat est faux ?`, bon: t(x), faux: tire(ok, 3).map((y) => [t(y), `Compare ce que la fonction devrait renvoyer et ce qu'elle renvoie. Pour cet appel, les deux résultats sont égaux : l'erreur reste cachée.`]),
              hint1: 'Pour chaque appel, trouve d\'abord le résultat attendu, sans regarder le programme.', hint2: 'Exécute ensuite la fonction ligne par ligne, et compare. Pense aux cas limites.',
              solution: `${t(x)} devrait renvoyer ${mono(juste(x))}, mais la fonction renvoie ${mono(rendu(x))}.\n\n${pourquoi}\n\nLes autres appels donnent un résultat juste : ils ne montrent pas l'erreur. Un essai réussi ne prouve pas qu'un programme est correct.`
            });
          },
          () => { // return dans une boucle, avec un test
            const d = cherche(() => pick(PREMIERS_TROUVES)(), (x) => x.r > 2 || Math.random() < 0.3);
            return exo({
              title: 'Chercher la première valeur qui convient', skill: 'Comprendre qu\'un return arrête la boucle et la fonction',
              statement: `Qu'affiche ce programme ?${py(...d.p)}`, answer: String(d.r),
              hint1: 'Que fait `return` dès qu\'il est exécuté ? La boucle continue-t-elle ?', hint2: 'Donne à `k` ses valeurs dans l\'ordre, et arrête-toi à la première qui rend le test vrai.',
              solution: `\`return\` arrête la fonction dès que le test est vrai. La fonction renvoie donc ${d.c}.\n\n${d.s}\n\nLe programme affiche $${d.r}$.`, fautes: ecarts(d.r, d.f)
            });
          }
        ]
      };
    }
  });
})();

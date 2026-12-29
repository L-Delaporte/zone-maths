/**
 * N1 (3e, Ensemble de nombres et fractions) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/N1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, fr, frac, par, pl, rep, IRR, exo, qcm, multi } = G.atelier;
  const { C, fig, rect, polygone, L, T } = G.atelierFigures;
  const irr = (n, d) => G.gcd(n, d) === 1;

  // ------------------------------------------------------------------ familles de nombres, de la plus grande à la plus petite
  const FAMILLE = ['tous les nombres', 'rationnels', 'décimaux', 'entiers relatifs', 'entiers naturels'];
  /** Écriture à virgule qui ne s'arrête pas : sansFin(5, 6) donne 0{,}8333\ldots */
  const sansFin = (n, d) => { const k = d % 11 ? (d % 9 && d !== 3 ? 4 : 3) : 4, N = Math.abs(n); return `${n < 0 ? '-' : ''}${Math.floor(N / d)}{,}${String(Math.floor(N % d * 10 ** k / d)).padStart(k, '0')}\\ldots`; };
  /** Un nombre dont la plus petite famille est FAMILLE[z] : [écriture, ce qu'on trouve en la simplifiant] */
  const nombre = (z) => {
    const s = Math.random() < 0.35 ? -1 : 1, k = rnd(2, 11), m = rnd(3, 9);
    if (z > 2) {
      const v = z === 4 ? 1 : -1, x = pick([`\\sqrt{${(k + 1) ** 2}}`, `\\dfrac{${(k + 1) * m}}{${m}}`]);
      return [`${v < 0 ? '-' : ''}${x}`, `$${v < 0 ? '-' : ''}${x} = ${v * (k + 1)}$`];
    }
    if (z === 2) {
      const d = pick([2, 4, 5, 8, 20]), n = s * cherche(() => rnd(1, 2 * d + 3), (x) => irr(x, d)), g = Math.random() < 0.5 ? 1 : pick([3, 6, 7]);
      if (Math.random() < 0.25) return [nb(s * (10 * k + m) / 10), `$${nb(s * (10 * k + m) / 10)} = ${s < 0 ? '-' : ''}\\dfrac{${10 * k + m}}{10}$`];
      return [frac(n * g, d * g), `$${frac(n * g, d * g)} = ${g > 1 ? `${frac(n, d)} = ` : ''}${nb(n / d)}$`];
    }
    if (z === 1) {
      if (Math.random() < 0.3) { const c = pick([1, 2, 4, 5, 7, 8]); return [`0{,}${c}${c}${c}\\ldots`, `$0{,}${c}${c}${c}\\ldots = \\dfrac{${c}}{9}$`]; }
      const d = pick([3, 6, 9, 11, 15]), n = s * cherche(() => rnd(2, 2 * d), (x) => irr(x, d)), g = Math.random() < 0.7 ? 1 : 2;
      return [frac(n * g, d * g), `$${frac(n * g, d * g)} = ${sansFin(n, d)}$`];
    }
    const n = pick([3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17]), x = pick([['\\pi', 'π'], ['2\\pi'], ['\\dfrac{\\pi}{3}'], n, n, n, n, -n]);
    return typeof x === 'number' ? [`${x < 0 ? '-' : ''}\\sqrt{${n}}`, `$${n}$ n'est pas un carré parfait, donc $${x < 0 ? '-' : ''}\\sqrt{${n}}$ est irrationnel`]
      : [x[0], x[1] ? '$\\pi$ est irrationnel' : `$${x[0]}$ est irrationnel, comme $\\pi$`];
  };
  /** Écriture LaTeX d'un nombre, en texte brut pour une figure */
  const brut = (t) => t.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/, '$1/$2').replace(/\\sqrt\{(\d+)\}/, '√$1').replace('{,}', ',').replace('\\ldots', '…').replace('\\pi', 'π').replace('-', '−');
  /** Cinq rectangles emboîtés ; la zone coloriée est dans le rectangle z, hors du rectangle z + 1 ; un nombre N[i] dans chaque autre zone */
  const zones = (z, N) => {
    const coins = (i) => { const x = 7 * i, y = 37 * i, X = 330 - x, Y = 213 - 7 * i; return [[x, y], [X, y], [X, Y], [x, Y], [x, y]]; };
    const dedans = z < 4 ? coins(z + 1).reverse() : [];
    return fig(`Cinq rectangles emboîtés, du plus grand au plus petit : ${FAMILLE.join(', ')}. La zone coloriée est dans le rectangle « ${FAMILLE[z]} »${z < 4 ? `, mais en dehors du rectangle « ${FAMILLE[z + 1]} »` : ''}. Un nombre est écrit dans la partie propre à chacun des autres rectangles : ${N.map((n, i) => (i === z ? '' : `${n} pour « ${FAMILLE[i]} »`)).filter(Boolean).join(', ')}.`,
      polygone([...coins(z), ...dedans], { fond: C.orange, f: 0.38, w: 0 })
      + FAMILLE.map((nom, i) => polygone(coins(i).slice(0, 4), { w: 1.5 }) + T(7 * i + 11, 37 * i + 24, nom, { a: 'start' }) + (i === z ? T(312 - 7 * i, 37 * i + 25, '?', { t: 17, g: 800, a: 'end' }) : T(319 - 7 * i, 37 * i + 24, N[i], { a: 'end', t: 15 }))).join(''));
  };

  // ------------------------------------------------------------------ erreurs fréquentes des exercices communs à plusieurs chapitres
  /** Sans la bonne réponse, ni celles que deux erreurs différentes expliquent : le message ne serait pas sûr. */
  const nettes = (l, q) => {
    const vues = {}, liste = (f) => [...new Set([].concat(f.a))];
    l.forEach((f) => liste(f).forEach((a) => { vues[a] = (vues[a] || 0) + 1; }));
    return l.map((f) => ({ a: liste(f).filter((a) => a && vues[a] < 2 && a !== q.answer), m: f.m })).filter((f) => f.a.length);
  };

  const erreurs = (q, o) => {
    const S = q.statement, F = o.fractions(S), [[a, b] = [], [c, d] = [], [e, f] = []] = F, x = (n, m) => o.fraction(n, m), moins = /\}\s*-\s*\\d?frac/.test(S) ? -1 : 1;
    const SEPARES = 'Tu as calculé séparément les numérateurs et les dénominateurs. Le dénominateur donne la taille des parts : cherche d\'abord un dénominateur commun.';
    const SIGNES = 'Compte les facteurs négatifs : s\'il y en a un nombre pair, le produit est positif ; sinon, il est négatif.';
    switch (q.title) {
      case 'Nature d\'un nombre': {
        const t = S.match(/nombre \$(.*?)\$/)[1], [, r] = t.match(/sqrt\{(\d+)\}/) || [], moinsUn = t[0] === '-', div = `$${Math.abs(a)} \\div ${b}$`, entier = r ? Number.isInteger(Math.sqrt(r)) : a % b === 0;
        const carre = r ? `Y a-t-il un entier dont le carré est $${r}$ ? Si oui, cette racine carrée se simplifie.` : 'On ne peut pas simplifier $\\pi$. Peut-on l\'écrire comme un quotient de deux entiers ?', simple = b ? `Effectue d'abord la division ${div} : tombe-t-elle juste ?` : carre;
        return [
          { a: 'un entier naturel', m: moinsUn ? 'Un entier naturel n\'est jamais négatif. Regarde le signe devant ce nombre.' : simple },
          { a: 'un entier relatif négatif', m: moinsUn ? simple : 'Ce nombre est positif : il n\'y a pas de signe $-$ devant lui. Simplifie d\'abord son écriture.' },
          { a: 'un nombre décimal non entier', m: entier ? simple : b ? `Pose la division ${div} : s'arrête-t-elle ? L'écriture à virgule d'un nombre décimal s'arrête.` : 'La calculatrice affiche un arrondi. L\'écriture à virgule de ce nombre ne s\'arrête pas.' },
          { a: 'un nombre rationnel non décimal', m: entier ? simple : b ? `Pose la division ${div} jusqu'au bout. Un quotient n'est « non décimal » que si elle ne s'arrête jamais.` : 'Un nombre rationnel s\'écrit comme un quotient de deux entiers. Peut-on trouver ces deux entiers ici ?' },
          { a: 'un nombre non rationnel', m: b ? 'Un quotient de deux entiers est toujours un nombre rationnel, même si son écriture à virgule ne s\'arrête pas.' : carre }
        ];
      }
      case 'Rendre une fraction irréductible': case 'Fraction irréductible grâce aux facteurs premiers': {
        const g = o.pgcd(a, b);
        return [
          { a: String(g), m: 'C\'est le nombre par lequel on peut diviser en haut et en bas. Il reste à écrire la fraction obtenue.' },
          { a: [x(a / g, b), x(a, b / g)], m: 'As-tu divisé seulement en haut, ou seulement en bas ? La fraction change alors de valeur : on divise les deux par le même nombre.' }
        ];
      }
      case 'Somme algébrique de nombres relatifs': {
        const termes = [...S.match(/A = (.*?)\$\$/)[1].matchAll(/(^|[+-] )\(?(-?\d+)\)?/g)].map((m) => [m[1][0] === '-' ? -1 : 1, +m[2]]), som = (g) => String(termes.reduce((t, [s, v], i) => t + g(s, v, i), 0)), moinsMoins = som((s, v) => (s < 0 && v < 0 ? v : s * v)), plusMoins = som((s, v, i) => (i && s > 0 && v < 0 ? -v : s * v)), abs = som((s, v) => Math.abs(v));
        return [
          { a: moinsMoins, m: 'Soustraire un nombre négatif, c\'est ajouter son opposé : les deux signes $-$ qui se suivent deviennent un $+$.' },
          { a: plusMoins, m: 'Ajouter un nombre négatif, c\'est soustraire son opposé : le signe $+$ suivi d\'un signe $-$ devient un $-$.' },
          { a: abs === plusMoins ? '' : abs, m: 'Tu as ajouté tous les nombres sans tenir compte des signes. Regroupe les positifs d\'un côté, les négatifs de l\'autre.' }
        ];
      }
      case 'Produit de nombres relatifs (règle des signes)': {
        const N = o.nombres(S);
        return [{ a: String(-N.reduce((s, v) => s * v, 1)), m: SIGNES }, { a: String(N.reduce((s, v) => s + v, 0)), m: 'Tu as additionné les facteurs. Ici, toutes les opérations sont des multiplications.' }];
      }
      case 'Produit d\'un entier par une fraction': {
        const [k] = o.nombres(S);
        return [
          { a: x(a, b * k), m: `Tu as multiplié le dénominateur par $${k}$. L'entier $${k}$ s'écrit $\\frac{${k}}{1}$ : il multiplie le numérateur.` },
          { a: [`${k * a}/${k * b}`, x(a, b)], m: `As-tu multiplié en haut et en bas par $${k}$ ? La fraction garde alors sa valeur. Seul le numérateur est multiplié.` },
          { a: x(k * b + a, b), m: `Tu as additionné $${k}$ et la fraction. Ici, le signe est $\\times$.` }
        ];
      }
      case 'Multiplication de fractions simples': case 'Multiplication de fractions et simplification':
        return [
          { a: x(a * d, b * c), m: 'Tu as multiplié « en croix » : c\'est la règle de la division. Dans un produit, on multiplie les numérateurs entre eux et les dénominateurs entre eux.' },
          { a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. Ici, le signe est $\\times$ : pas besoin de dénominateur commun.' },
          { a: x(a + c, b + d), m: 'Tu as additionné en haut et en bas. Dans un produit de fractions, tout se multiplie.' }
        ];
      case 'Addition de fractions (même dénominateur)': case 'Addition de fractions de même dénominateur': case 'Soustraction de fractions (même dénominateur)':
        return [
          { a: x(a + moins * c, b + d), m: 'Tu as additionné les dénominateurs. Ce sont des parts de même taille : le dénominateur ne change pas.' },
          { a: x(a - moins * c, b), m: `Relis le signe entre les deux fractions : tu as ${moins > 0 ? 'soustrait' : 'additionné'} les numérateurs.` },
          { a: String(a + moins * c), m: 'Le calcul sur les numérateurs est bon, mais il manque le dénominateur : il donne la taille des parts.' },
          { a: [x(a * c, b), x(a * c, b * d)], m: 'Tu as multiplié les numérateurs. Regarde le signe entre les deux fractions.' }
        ];
      case 'Addition avec dénominateurs multiples': case 'Somme de fractions de dénominateurs différents': case 'Addition avec dénominateurs différents': case 'Soustraction avec dénominateurs multiples':
        if (a + moins * c === 0) return [{ a: '0', m: 'Le même numérateur ne suffit pas pour que deux fractions soient égales : ici, les parts n\'ont pas la même taille.' }];
        return [
          { a: [x(a + moins * c, b + d), x(a + moins * c, b - d)], m: SEPARES },
          { a: [x(a + moins * c, b * d / o.pgcd(b, d)), x(a + moins * c, b * d)], m: 'Tu as changé les dénominateurs, mais pas les numérateurs. On multiplie en haut **et** en bas par le même nombre.' },
          { a: x(a * d - moins * c * b, b * d), m: 'Relis le signe entre les deux fractions : tu as fait l\'autre opération.' },
          ...(a < 0 ? [{ a: x(moins * c * b - a * d, b * d), m: 'As-tu oublié le signe $-$ placé devant la première fraction ?' }] : []),
          { a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Regarde le signe : il faut d\'abord un dénominateur commun.' }
        ];
      case 'Division de fractions (Multiplication par l\'inverse)':
        return [
          { a: x(a * c, b * d), m: 'Tu as multiplié sans inverser la deuxième fraction. Diviser par une fraction, c\'est multiplier par son inverse.' },
          { a: x(b * c, a * d), m: 'Tu as inversé la première fraction. C\'est la deuxième, celle par laquelle on divise, que l\'on inverse.' },
          { a: x(b * d, a * c), m: 'Tu as inversé les deux fractions. On garde la première et on inverse seulement la deuxième.' }
        ];
      case 'Division d\'une fraction par un entier': {
        const k = o.nombres(S).pop();
        return [
          { a: x(a * k, b), m: `Tu as multiplié par $${k}$. Diviser par $${k}$, c'est multiplier par $\\frac{1}{${k}}$ : le résultat doit être plus petit.` },
          { a: x(b * k, a), m: 'Tu as inversé la fraction au lieu de l\'entier. On garde le premier nombre et on inverse le deuxième.' },
          { a: x(b, a * k), m: 'Tu as inversé tout le quotient. On garde la fraction et on inverse seulement l\'entier.' }
        ];
      }
      case 'Écriture décimale d\'une fraction':
        return [
          { a: `${a},${b}`, m: `Le trait de fraction est une division, pas une virgule : calcule $${a} \\div ${b}$.` },
          { a: [2, 3, 4].map((k) => o.decimal(b / a, k)), m: `Tu as divisé le dénominateur par le numérateur. Le trait de fraction se lit de haut en bas : $${a} \\div ${b}$.` }
        ];
      case 'Priorités opératoires avec des relatifs': {
        const [m, n, r, t] = o.nombres(S), forme = /B = \(/.test(S) ? 1 : /\\div/.test(S) ? 2 : 0;
        return [
          [{ a: String((m - n) * (r - t)), m: 'Tu as commencé par la soustraction de gauche. Après la parenthèse, la multiplication passe avant.' }, { a: String(m - n * r - t), m: `Le nombre $${n}$ multiplie **toute** la parenthèse. Calcule d'abord la parenthèse.` }, { a: String(m + n * (r - t)), m: r < t ? 'Le produit est bon, sauf peut-être son signe : soustraire un nombre négatif, c\'est ajouter son opposé.' : 'Tu as ajouté le produit. Relis le signe placé devant lui : il faut le soustraire.' }],
          [{ a: String(m + n * r - t), m: `Le nombre $${r}$ multiplie **toute** la parenthèse, pas seulement son deuxième nombre.` }, { a: String((m + n) * (r - t)), m: 'Tu as fait la soustraction avant la multiplication. Après la parenthèse, la multiplication passe en premier.' }, { a: String((m + n) * r + t), m: 'Vérifie la dernière étape : soustraire un nombre, c\'est ajouter son opposé.' }],
          [{ a: o.decimal((m * n - r) / t, 3), m: 'Tu as calculé de gauche à droite. La multiplication et la division se font toutes les deux avant la soustraction.' }, { a: String(m * n + r / t), m: 'Le produit et le quotient sont bons, sauf peut-être le signe du quotient. Vérifie aussi la soustraction.' }]
        ][forme];
      }
      case 'Corriger l\'erreur : fractions et priorités': {
        const fin = [...S.matchAll(/\*\*Ligne \d\*\* : \$(.*?)\$/g)].pop()[1], [y] = o.fractions(fin);
        return [
          { a: y ? x(...y) : o.nombres(fin).pop() + '', m: 'C\'est le résultat du travail proposé, et il contient une erreur. Refais le calcul depuis la ligne 1.' },
          ...(/Ligne 1\*\* : \$\\dfrac\{\d+\}\{\d+\} [+-] \\dfrac\{\d+\}\{\d+\} \\times/.test(S) ? [{ a: x(c * e, d * f), m: 'C\'est seulement le produit des deux dernières fractions. Le calcul n\'est pas fini.' }] : [])
        ];
      }
      case 'Trouver l\'erreur : fractions et priorités':
        return Array.from(S.matchAll(/Ligne (\d)\*\*/g), (l) => +l[1]).filter((i) => i !== +q.answer).map((i) => ({ a: String(i), m: i === 1 ? 'La ligne 1 recopie le calcul à faire. Compare ensuite chaque ligne à celle du dessus.' : i < +q.answer ? `La ligne ${i} est égale à la ligne ${i - 1}. Continue à comparer chaque ligne à celle du dessus.` : 'On cherche la **première** ligne fausse. Vérifie aussi les lignes placées au-dessus de celle-ci.' }));
      case 'Calcul avec parenthèses prioritaires':
        return [
          { a: x(a * d * f + c * e * b, b * d * f), m: 'Tu as multiplié seulement la deuxième fraction. On calcule d\'abord la parenthèse, puis on multiplie tout le résultat.' },
          { a: x((a + c) * e, (b + d) * f), m: 'Dans la parenthèse, tu as aussi additionné les dénominateurs. Des parts de même taille : le dénominateur ne change pas.' },
          { a: x(a * d + c * b, b * d), m: 'C\'est la valeur de la parenthèse. Il reste à la multiplier par la dernière fraction.' }
        ];
      case 'Expression type Brevet avec priorités': case 'Priorité de la multiplication sur l\'addition':
        return [
          { a: x((a * d + moins * c * b) * e, b * d * f), m: `Tu as calculé de gauche à droite. La multiplication passe avant ${moins > 0 ? 'l\'addition' : 'la soustraction'}.` },
          { a: x(c * e, d * f), m: 'C\'est seulement le produit des deux dernières fractions. Le calcul n\'est pas fini.' },
          { a: [x(a + moins * c * e, b + d * f), x(a + moins * c * e, d * f - b)], m: `Le produit est fait. Ensuite, ${SEPARES[0].toLowerCase()}${SEPARES.slice(1)}` }
        ];
      case 'Priorités opératoires complexes (Brevet)':
        return [
          { a: x((a * d - c * b) * f, b * d * e), m: 'Tu as commencé par la soustraction. La division passe avant.' },
          { a: x(a * d * f - c * e * b, b * d * f), m: 'Tu as multiplié sans inverser. Diviser par une fraction, c\'est multiplier par son inverse.' }
        ];
      case 'Problème : fraction d\'une fraction': {
        const deux = x((b - a) * c, b * d), fin = x((b - a) * (d - c), b * d), B = q.answer === deux;
        return [
          { a: x(a * c, b * d), m: 'Tu as pris une fraction de la première part. « Du reste » : c\'est une fraction de ce qui n\'est pas encore attribué.' },
          B ? { a: x(c, d), m: 'Cette fraction est celle **du reste**, pas celle du tout. Que reste-t-il après la première part ?' } : { a: x(b * d - a * d - c * b, b * d), m: 'Tu as retiré la deuxième fraction du tout. Or c\'est une fraction du reste seulement.' },
          { a: B ? fin : deux, m: B ? 'C\'est ce qui reste à la fin, après les deux premières parts. Relis la question.' : 'C\'est la deuxième part. La question porte sur ce qui reste ensuite.' },
          { a: x(b - a, b), m: 'C\'est ce qui reste après la première part. Il faut encore tenir compte de la deuxième.' }
        ];
      }
      case 'Produit de fractions relatives': {
        const [n, m] = F.reduce(([n, m], [u, v]) => [n * u, m * v], [1, 1]);
        return [{ a: x(-n, m), m: SIGNES }, ...(F.length > 2 ? [{ a: x(a * c, b * d), m: 'Tu n\'as multiplié que les deux premières fractions. Il en reste une.' }] : [])];
      }
      case 'Quotient de fractions avec priorités': {
        const n = a * d - c * b, m = b * d;
        return [
          { a: x(-n * f, m * e), m: 'Vérifie le signe : un quotient est négatif quand les deux nombres sont de signes contraires, positif sinon.' },
          { a: x(n * e, m * f), m: 'Tu as multiplié sans inverser. Diviser par une fraction, c\'est multiplier par son inverse.' },
          { a: x(m * e, n * f), m: 'Tu as inversé la parenthèse. C\'est la fraction par laquelle on divise qu\'il faut inverser.' },
          { a: x(a * d * e - c * f * b, b * d * e), m: 'Tu as divisé seulement la deuxième fraction. On calcule d\'abord toute la parenthèse.' }
        ];
      }
      case 'Vrai ou faux argumenté : nature d\'une somme':
        return [{ a: q.answer === 'vrai' ? 'faux' : 'vrai', m: `Additionne les deux fractions, puis simplifie. ${/entier/.test(S) ? 'Que devient alors le dénominateur ?' : 'Quels facteurs premiers reste-t-il au dénominateur ?'}` }];
      case 'Problème de partage (type DNB)':
        return [
          { a: x(a * d + c * b, b * d), m: 'C\'est la part de ceux qui ont voté pour A ou pour B. La question porte sur les autres.' },
          { a: [x(a + c, b + d), x(b + d - a - c, b + d)], m: SEPARES }
        ];
      case 'Défi : fraction à étages': {
        const [p, , n, , r] = o.nombres(S), k = n * r + 1;
        return [
          { a: x(r, k), m: `C'est la valeur de la grande fraction seule. Il reste à lui ajouter $${p}$.` },
          { a: [x((p + n) * r + 1, r), x((p + r) * n + 1, n), x(p * n * r + r + n, n * r)], m: 'Calcule d\'abord **tout** le dénominateur de la grande fraction, pour n\'avoir qu\'un seul nombre. C\'est lui que l\'on inverse ensuite.' }
        ];
      }
      case 'Défi : milieu de deux nombres': {
        const n = a * d + c * b, l = c * b - a * d, m = b * d;
        return [
          { a: x(n, m), m: 'C\'est la somme des deux abscisses. Le milieu est leur moyenne : une étape manque.' },
          { a: [x(l, 2 * m), x(-l, 2 * m)], m: 'C\'est la moitié de l\'écart entre les deux abscisses : une distance. Pour le milieu, on part de leur somme.' },
          { a: [x(l, m), x(-l, m)], m: 'C\'est l\'écart entre les deux abscisses : une distance, pas la position du milieu.' },
          { a: x(2 * n, m), m: 'Tu as multiplié la somme par $2$. Une moyenne de deux nombres, c\'est leur somme divisée par $2$.' }
        ];
      }
      case 'Défi Seconde : Fraction à étages complexe': {
        const [g, h] = F[3], n = a * d - c * b, m = e * h + g * f;
        return [
          { a: x(n * m, b * d * f * h), m: 'Tu as multiplié le haut par le bas. Le grand trait de fraction est une division : on multiplie par l\'inverse du bas.' },
          { a: x(n, b * d), m: 'C\'est la valeur du haut. Il reste à la diviser par celle du bas.' },
          { a: x(m, f * h), m: 'C\'est la valeur du bas. Il faut diviser celle du haut par celle-ci.' }
        ];
      }
      case 'Problème type brevet : niveau d\'une cuve': {
        const [C0] = o.nombres(S), v = (z) => o.decimal(C0 * z, 2), p = a / b, r = c / d, u = e / f;
        return [
          { a: v(p - r + u), m: `Tu as retiré $\\frac{${c}}{${d}}$ **de la capacité**. On utilise une fraction de l'eau contenue dans la cuve.` },
          { a: v(p * (1 - r)), m: 'C\'est ce qui reste après l\'arrosage. Il manque l\'averse.' },
          { a: v(p * r + u), m: 'Tu as gardé l\'eau qui sert à arroser. C\'est l\'autre partie qui reste dans la cuve.' },
          { a: v(p * (1 - r) * (1 + u)), m: 'L\'averse ajoute une fraction **de la capacité**, et non de l\'eau qui reste.' },
          { a: v(p + u), m: 'As-tu oublié l\'eau utilisée pour arroser ? Il faut la retirer.' }
        ];
      }
      case 'Trouver le facteur manquant':
        return [
          { a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Ici, $x$ est déjà multiplié par la première : on le retrouve par une division.' },
          { a: x(-c * b, d * a), m: 'Vérifie le signe : que donne le produit de la première fraction par ta réponse ?' },
          { a: x(c * b - a * d, d * b), m: 'Tu as soustrait. Ici, $x$ est multiplié par la première fraction : on le retrouve par une division.' }
        ];
      case 'Trouver le terme manquant':
        return [
          { a: x(c * b + a * d, b * d), m: 'Tu as ajouté les deux fractions. La première est déjà dans la somme : on la retire du résultat.' },
          { a: x(a * d - c * b, b * d), m: 'Tu as soustrait dans l\'autre sens. Ajoute ta réponse à la première fraction : que trouves-tu ?' },
          { a: [x(c - a, d - b), x(c - a, d + b)], m: SEPARES }
        ];
      case 'Défi : Fractions d\'un reste': {
        const k = o.nombres(S).pop(), v = (n, m) => o.decimal(k * n / m, 2);
        return [
          { a: v(b * d, b * d - a * d - c * b), m: 'Tu as retiré la deuxième fraction du trajet entier. Or c\'est une fraction de ce qui reste après le premier jour.' },
          { a: v(d, d - c), m: 'C\'est la distance qui restait après le premier jour. Il faut encore remonter au trajet entier.' },
          { a: v((b - a) * (d - c), b * d), m: 'Tu as pris une fraction de la distance restante. Or cette distance n\'est qu\'une partie du trajet, qui est donc plus long.' }
        ];
      }
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_N1(q, o) { return q.fautes && /^Vrai ou faux argumenté : nature/.test(q.title) ? [] : nettes(erreurs(q, o), q); },

    familles_N1() {
      return {
        1: [
          () => { // de la famille au nombre, sur les rectangles emboîtés
            const z = rnd(0, 4), [N, E] = cherche(() => [0, 1].map(() => [0, 1, 2, 3, 4].map(nombre)), ([A, B]) => A.every((x, i) => x[0] !== B[i][0]));
            const M = N.map(([, e], i) => [`${e}. Il n'entre dans aucun des quatre rectangles intérieurs.`, `${e} : l'écriture à virgule ne s'arrête pas. Il entre dans « rationnels », pas dans « décimaux ».`,
              `${e} : l'écriture à virgule s'arrête. Il entre dans « décimaux », pas dans « entiers relatifs ».`, `${e} : cet entier est négatif. Il entre dans « entiers relatifs », pas dans « entiers naturels ».`, `${e} : c'est un entier naturel. Il va dans le plus petit rectangle.`][i]);
            return qcm({
              title: 'Un nombre pour la zone coloriée', skill: 'Trouver la plus petite famille d\'un nombre',
              statement: `Chaque rectangle représente une famille de nombres. Quatre nombres sont déjà placés.${zones(z, E.map((x) => brut(x[0])))}Quel nombre peut aller dans la zone coloriée ?`,
              bon: `$${N[z][0]}$`, faux: melange([0, 1, 2, 3, 4].filter((i) => i !== z)).map((i) => [`$${N[i][0]}$`, M[i]]),
              hint1: 'Lis le nom du rectangle colorié, puis celui du rectangle juste à l\'intérieur, s\'il y en a un.',
              hint2: z < 4 ? `Le nombre cherché entre dans « ${FAMILLE[z]} », mais pas dans « ${FAMILLE[z + 1]} ». Simplifie chaque écriture.` : 'Le nombre cherché est un entier naturel. Simplifie chaque écriture.',
              solution: `${z < 4 ? `La zone coloriée est dans « ${FAMILLE[z]} », mais en dehors de « ${FAMILLE[z + 1]} ».` : 'La zone coloriée est celle des entiers naturels.'}\n\n${M[z]}\n\nLe nombre qui convient est donc $${N[z][0]}$${/ldots/.test(N[z][0]) ? '' : '.'}`
            });
          },
          () => { // reconnaître les décimaux parmi cinq écritures
            const c = pick([1, 2, 4, 5, 7, 8]), pris = new Set();
            const un = (z) => { const [t, e] = cherche(() => nombre(z), ([x]) => !pris.has(x)); pris.add(t); return { t: `$${t}$`, v: z > 1, p: z > 2 ? `${e} : un entier est aussi un nombre décimal.` : z === 2 ? `${e} : l'écriture à virgule s'arrête.` : z ? `${e} : l'écriture à virgule ne s'arrête pas.` : `${e} : son écriture à virgule ne s'arrête pas.` }; };
            const s3 = { t: `$0{,}${c}${c}${c}$`, v: true, p: `$0{,}${c}${c}${c} = \\dfrac{${c}${c}${c}}{1\\,000}$ : l'écriture s'arrête après trois chiffres.` };
            const sf = { t: `$0{,}${c}${c}${c}\\ldots$`, v: false, p: `Les points de suspension disent que les $${c}$ continuent sans fin : l'écriture ne s'arrête pas.` };
            pris.add(`0{,}${c}${c}${c}\\ldots`);
            const V = tire([un(pick([3, 4])), un(2), un(2), s3], rnd(1, 3)), F = melange([un(1), un(0), un(1), sf]);
            return multi({
              titre: 'Décimal, ou pas ?', competence: 'Reconnaître un nombre décimal, quelle que soit son écriture',
              sujet: 'Des points de suspension veulent dire que les chiffres continuent sans fin.', question: 'Quels nombres sont des nombres décimaux ?',
              propositions: [...V, ...F.slice(0, 5 - V.length)],
              indice: 'Simplifie d\'abord. L\'écriture à virgule s\'arrête-t-elle ?', indice2: 'Une fraction irréductible est un nombre décimal si son dénominateur n\'a que des facteurs $2$ et $5$. Un entier est aussi un nombre décimal.'
            });
          },
          () => { // ordre de grandeur d'une somme ou d'une différence
            const pres = () => { const d = rnd(11, 29), k = rnd(0, 4), s = k ? pick([-1, 1]) : 1; return { k, d, n: k * d + s, f: frac(k * d + s, d) }; };
            const trois = Math.random() < 0.5, S = trois ? [1, 1, -1] : pick([[1, 1], [1, 1], [1, -1]]), somme = (P, g) => P.reduce((t, p, i) => t + S[i] * g(p), 0);
            const P = cherche(() => S.map(pres), (l) => new Set(l.map((p) => p.d)).size === l.length && somme(l, (p) => p.k) > 0 && l.some((p) => p.k > 1) && l.filter((p) => !p.k).length < 2 && [l.reduce((t, p) => t + p.k, 0), somme(l, (p) => p.n), somme(l, (p) => p.d)].every((x, i, X) => i ? x !== somme(l, (p) => p.k) && x !== X[0] : true));
            const r = somme(P, (p) => p.k), A = P.map((p, i) => `${i ? (S[i] < 0 ? '- ' : '+ ') : ''}${p.f}`).join(' '), z = P.find((p) => !p.k), g = P.find((p) => p.k > 1);
            const pas = (p) => `$${p.f}$ est proche de $${p.k}$${p.k > 1 ? `, car $${p.k} \\times ${p.d} = ${p.k * p.d}$` : p.k ? `, car $${p.n}$ et $${p.d}$ sont presque égaux` : ` : une seule part sur $${p.d}$`}`;
            return exo({
              title: 'Prévoir un résultat sans poser le calcul', skill: 'Prévoir l\'ordre de grandeur d\'un résultat',
              statement: `Sans poser le calcul, trouver l'entier le plus proche de $A$.\n\n$$A = ${A}$$`, answer: String(r),
              hint1: 'Compare chaque numérateur à son dénominateur : de quel entier la fraction est-elle proche ?', hint2: `Par exemple, ${pas(g)}.`,
              solution: `On remplace chaque fraction par l'entier le plus proche :\n\n${P.map((p) => `• ${pas(p)}${p === P[P.length - 1] ? '.' : ' ;'}`).join('\n')}\n\nDonc $A$ est proche de $${P.filter((p) => p.k).length > 1 ? `${P.map((p, i) => (p.k ? `${S[i] < 0 ? '-' : '+'} ${p.k}` : '')).filter(Boolean).join(' ').replace('+ ', '').trim()} = ` : ''}${r}$. La calculatrice donne $A \\approx ${nb(Math.round(1000 * somme(P, (p) => p.n / p.d)) / 1000)}$.`,
              fautes: [
                { a: String(somme(P, (p) => p.n)), m: 'Tu as calculé seulement avec les numérateurs. Seul, un numérateur ne dit pas la valeur d\'une fraction : compare-le à son dénominateur.' },
                { a: String(somme(P, (p) => p.d)), m: 'Tu as calculé seulement avec les dénominateurs. Un grand dénominateur veut dire de petites parts, pas un grand nombre.' },
                ...(z ? [{ a: String(r + S[P.indexOf(z)]), m: `As-tu remplacé $${z.f}$ par $1$ ? Une seule part sur $${z.d}$, c'est presque rien.` }] : []),
                ...(S.includes(-1) && P[P.length - 1].k ? [{ a: String(P.reduce((t, p) => t + p.k, 0)), m: 'Tu as tout additionné. Relis les signes : la dernière fraction est soustraite.' }] : [])
              ]
            });
          }
        ],
        2: [
          () => { // égalité juste, ou arrondi
            const arr = (x, k) => Math.round(x * 10 ** k) / 10 ** k, vus = new Set();
            const quotient = (D) => cherche(() => { const d = pick(D); return [rnd(1, 2 * d), d]; }, ([n, d]) => irr(n, d) && !vus.has(n / d) && vus.add(n / d));
            const juste = () => { const [n, d] = quotient([4, 8, 16, 20, 25, 40]), x = nb(n / d); return { t: `$${frac(n, d)} = ${x}$`, v: true, p: `$${d} \\times ${x} = ${n}$ : l'égalité est exacte.` }; };
            const suite = () => { // 0,4545… ; faux : 0,4555…
              const v = Math.random() < 0.6, [n, d] = v ? quotient([3, 6, 9, 11, 15]) : cherche(() => quotient([6, 11]), ([a, b]) => b === 6 || a * 9 % 11 !== a * 90 % 11), x = sansFin(n, d), [, e, a, b] = x.match(/(\d+)\{,\}(\d)(\d)/);
              return { t: `$${frac(n, d)} = ${v ? x : `${e}{,}${d === 6 ? a + b + a + b : a + b + b + b}\\ldots`}$`, v, p: v ? `La division de $${n}$ par $${d}$ ne s'arrête jamais : les points de suspension le disent.` : `La division donne $${x}$ : ce ne sont pas les mêmes chiffres qui se répètent.` };
            };
            const racine = () => { const x = pick([0.3, 0.4, 0.6, 0.7, 0.9, 1.1, 1.2, 1.3, 1.5, 2.5]); return { t: `$\\sqrt{${nb(arr(x * x, 2))}} = ${nb(x)}$`, v: true, p: `$${nb(x)} \\times ${nb(x)} = ${nb(arr(x * x, 2))}$ : l'égalité est exacte.` }; };
            const arrondi = () => { const [n, d] = quotient([3, 6, 7, 9, 11, 12, 13]), x = arr(n / d, pick([2, 3])); return { t: `$${frac(n, d)} = ${nb(x)}$`, v: false, p: `$${d} \\times ${nb(x)} = ${nb(arr(d * x, 4))}$, et non $${n}$ : c'est un arrondi.` }; };
            const irrationnel = () => { const [n, x] = cherche(() => { const n = rnd(3, 30); return [n, arr(Math.sqrt(n), 2)]; }, ([n, x]) => arr(x * x, 6) !== n && !Number.isInteger(x * 10)); return { t: `$\\sqrt{${n}} = ${nb(x)}$`, v: false, p: `$${nb(x)} \\times ${nb(x)} = ${nb(arr(x * x, 4))}$, et non $${n}$ : c'est un arrondi.` }; };
            const pi = () => ({ t: `$\\pi = ${pick(['3{,}14', '3{,}1416', '\\dfrac{22}{7}'])}$`, v: false, p: '$\\pi$ est irrationnel : il n\'est égal à aucun quotient d\'entiers, donc à aucun décimal.' });
            const v = rnd(1, 2);
            return multi({
              titre: 'Égal, ou seulement proche ?', competence: 'Distinguer une égalité d\'un arrondi',
              sujet: 'Le signe $=$ veut dire « est exactement égal à ». Des points de suspension veulent dire que les chiffres continuent sans fin.', question: 'Quelles égalités sont justes ?',
              propositions: [...tire([juste, racine], v), suite, ...tire([arrondi, arrondi, irrationnel, pi], 4 - v)].map((f) => f()),
              indice: 'Contrôle chaque égalité par une multiplication : $\\dfrac{a}{b} = c$ veut dire que $b \\times c = a$, et $\\sqrt{a} = c$ que $c \\times c = a$.', indice2: 'Une calculatrice arrondit : un nombre qui s\'affiche n\'est pas toujours le nombre exact.'
            });
          },
          () => { // une situation, un calcul : retrouver la question
            const [debut, gr, un, de, [a, b], ...Q] = pick([
              ['Un ruban mesure # m.', 'longueur', 'm', 'du ruban', pick([[[9, 4], [3, 8]], [[8, 3], [2, 3]], [[9, 5], [3, 10]]]), 'On coud au bout un morceau de # m. Quelle longueur obtient-on ?', 'On en coupe un morceau de # m. Quelle longueur reste-t-il ?', 'On en coupe les #. Quelle est la longueur de ce morceau ?', 'On le coupe en morceaux de # m. Combien de morceaux obtient-on ?'],
              ['Un sac contient # kg de farine.', 'masse', 'kg', 'de la farine', pick([[[9, 10], [3, 20]], [[3, 2], [3, 10]], [[6, 5], [3, 20]]]), 'On y verse encore # kg. Quelle masse de farine contient-il alors ?', 'On en prend # kg. Quelle masse de farine reste-t-il ?', 'On en prend les #. Quelle masse de farine a-t-on prise ?', 'Un gâteau en demande # kg. Combien de gâteaux peut-on faire ?'],
              ['Un entraînement dure # h.', 'durée', 'h', 'de l\'entraînement', pick([[[3, 2], [3, 10]], [[7, 4], [7, 20]], [[9, 5], [3, 10]]]), 'On le prolonge de # h. Combien de temps dure-t-il alors ?', 'Il a commencé il y a # h. Combien de temps reste-t-il ?', 'On en passe les # à courir. Combien de temps court-on ?', 'On le partage en séances de # h. Combien de séances fait-on ?'],
              ['Un sentier mesure # km.', 'distance', 'km', 'du sentier', pick([[[9, 2], [3, 4]], [[21, 5], [3, 5]], [[16, 3], [2, 3]]]), 'On le parcourt, puis on marche encore # km. Quelle distance a-t-on faite ?', 'On a déjà marché # km. Quelle distance reste-t-il ?', 'On en a parcouru les #. Quelle distance a-t-on faite ?', 'On le partage en étapes de # km. Combien d\'étapes fait-on ?'],
              ['Un bidon contient # L de peinture.', 'quantité', 'L', 'de la peinture', pick([[[15, 4], [3, 4]], [[5, 2], [5, 8]], [[9, 2], [3, 4]]]), 'On y ajoute # L. Quelle quantité de peinture contient-il alors ?', 'On en utilise # L. Quelle quantité de peinture reste-t-il ?', 'On en utilise les #. Quelle quantité de peinture a-t-on utilisée ?', 'On remplit des pots de # L. Combien de pots remplit-on ?']
            ]);
            const k = rnd(0, 3), A = frac(...a), B = frac(...b), calcul = [`${A} + ${B}`, `${A} - ${B}`, `${B} \\times ${A}`, `${A} \\div ${B}`], choix = Q.map((t) => t.replace('#', `$${B}$`).replace(' ?', '\u202f?'));
            const sens = [`on ajoute deux ${gr}s`, `on enlève une ${gr} à une autre`, `on prend une fraction ${de}`, `on cherche combien de fois une ${gr} est contenue dans une autre`], nom = ['addition', 'soustraction', 'multiplication', 'division'];
            const x = [[a[0] * b[1] + b[0] * a[1], a[1] * b[1]], [a[0] * b[1] - b[0] * a[1], a[1] * b[1]], [a[0] * b[0], a[1] * b[1]], [a[0] * b[1], a[1] * b[0]]][k];
            return qcm({
              title: 'À quelle question répond ce calcul ?', skill: 'Associer une opération à une situation',
              statement: `${debut.replace('#', `$${A}$`)}\n\nÀ quelle question répond le calcul $${calcul[k]}$ ?`, bon: choix[k],
              faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [choix[i], `Pour répondre à cette question, ${sens[i]} : il faut une ${nom[i]}.`]),
              hint1: `Dans chaque question, $${B}$ est-il une ${gr} en ${un}, ou une part ${de} ?`, hint2: `Le calcul est une ${nom[k]} : ${sens[k]}.`,
              solution: `Le calcul est une ${nom[k]} : ${sens[k]}.\n\nLa bonne question est donc : « ${choix[k]} » On trouve $${calcul[k]} = ${fr(...x)}$${k < 3 ? ` ${un}` : ''}.`
            });
          },
          () => { // quotient de fractions à interpréter : récipients pleins, récipients nécessaires, dernier récipient
            const [debut, res, resS, caps, T] = pick([
              ['On a récolté # kg de miel. On le met dans des pots de ## kg.', 'pot', 'le miel', [[3, 8], [2, 5], [3, 4]], [2, 9]],
              ['On a pressé # L de jus de pomme. On le met dans des bouteilles de ## L.', 'bouteille', 'le jus', [[3, 4], [3, 10], [3, 2]], [3, 12]],
              ['On a préparé # L de soupe. On la sert dans des bols de ## L.', 'bol', 'la soupe', [[3, 10], [2, 5], [3, 8]], [2, 6]]
            ]);
            const [c, d] = pick(caps), [n, m] = cherche(() => { const m = pick([2, 4, 5]); return [rnd(T[0] * m + 1, T[1] * m), m]; }, ([n, m]) => irr(n, m) && n * d % (m * c) && n * d % (m * c) * 2 !== m * c && n * d / (m * c) > 3 && n * d / (m * c) < 25);
            const [N, D] = G.simplifyFraction(n * d, m * c), q = Math.floor(N / D), reste = N - q * D, k = rnd(0, 2), f = res === 'bouteille', un = res === 'pot' ? 'kg' : 'L';
            const q2 = [`Combien de ${res}s peut-on remplir **entièrement** ?`, `Combien de ${res}s faut-il pour ne rien laisser ?`, `On remplit les ${res}s ${f ? 'l\'une après l\'autre' : 'l\'un après l\'autre'}. Quelle fraction ${f ? 'de la dernière' : 'du dernier'} ${res} est remplie ?${IRR}`];
            return exo({
              title: 'Remplir des récipients', skill: 'Interpréter le quotient de deux fractions',
              statement: `${debut.replace('##', `$${frac(c, d)}$`).replace('#', `$${frac(n, m)}$`)} ${q2[k]}`, answer: k ? k > 1 ? rep(reste, D) : String(q + 1) : String(q),
              hint1: `On cherche combien de fois $${frac(c, d)}$ est contenu dans $${frac(n, m)}$.`, hint2: `$${frac(n, m)} \\div ${frac(c, d)} = ${fr(N, D)}$. Combien d'entiers dans cette fraction ?`,
              solution: `$$${frac(n, m)} \\div ${frac(c, d)} = ${frac(n, m)} \\times ${frac(d, c)} = ${fr(N, D)}$$\n\nOr $${N} = ${q} \\times ${D} + ${reste}$, donc $${fr(N, D)} = ${q} + ${fr(reste, D)}$ : on remplit $${q}$ ${res}s, et il reste de quoi remplir $${fr(reste, D)}$ de ${res}.\n\n${[`On peut remplir entièrement $${q}$ ${res}s.`, `Il faut $${q + 1}$ ${res}s : ${f ? 'la dernière n\'est pas pleine' : 'le dernier n\'est pas plein'}.`, `${f ? 'La dernière' : 'Le dernier'} ${res} est rempli${f ? 'e' : ''} ${reste > 1 ? 'aux' : 'au'} $${fr(reste, D)}$.`][k]}`,
              fautes: [
                ...(k === 0 ? [{ a: String(q + 1), m: `Tu as compté ${f ? 'une bouteille qui ne sera pas pleine' : `un ${res} qui ne sera pas plein`}. Relis la question : que veut dire « entièrement » ?` }] : []),
                ...(k === 1 ? [{ a: String(q), m: `Avec ce nombre de ${res}s, il reste encore ${resS === 'la soupe' ? 'de la soupe' : `du ${resS.slice(3)}`}. La question demande de ne rien laisser.` }] : []),
                ...(k === 2 ? [{ a: rep(reste * c, D * d), m: `C'est la quantité qui reste, en ${un}. On demande quelle part d'${f ? 'une' : 'un'} ${res} elle remplit : compare-la à $${frac(c, d)}$.` }, { a: rep(D - reste, D), m: `C'est la partie vide ${f ? 'de la dernière' : 'du dernier'} ${res}. On demande la partie remplie.` }]
                  : [{ a: [String(Math.floor(n * c / (m * d))), String(Math.ceil(n * c / (m * d)))], m: `As-tu multiplié ? On cherche combien de fois la contenance ${f ? 'd\'une' : 'd\'un'} ${res} entre dans la quantité totale : c'est une division.` }]),
                { a: rep(N, D), m: k === 2 ? `C'est le quotient complet. Il compte aussi les ${res}s ${f ? 'pleines' : 'pleins'}, qu'il faut retirer.` : `C'est bien le quotient, mais on demande un nombre entier de ${res}s. Entre quels entiers se trouve-t-il ?` }
              ]
            });
          },
          () => { // schéma en barre : une fraction du tout, puis une fraction du reste
            const [n, a, b] = cherche(() => { const n = pick([8, 9, 10, 12, 14, 15]); return [n, rnd(2, n - 4), rnd(2, n - 3)]; }, ([n, a, b]) => a + b < n && (a + b) * 2 > n && !irr(a, n) && !irr(b, n - a) && a * 2 !== n && b * 2 !== n - a && b * (2 * n - a) !== n * (n - a)), r = n - a;
            const [tout, le, un, deux] = pick([['un mur à peindre', 'du mur', 'samedi', 'dimanche'], ['une haie à tailler', 'de la haie', 'le matin', 'l\'après-midi'], ['un sentier à baliser', 'du sentier', 'lundi', 'mardi']]);
            const phrase = (x, y, z, t) => `${un[0].toUpperCase()}${un.slice(1)}, $${fr(x, y)}$ ${le}\u202f; ${deux}, $${fr(z, t)}$ du reste`, w = 312 / n;
            const dessin = Array.from({ length: n }, (_, i) => rect(i * w, 0, w, 38, Object.assign({ w: 1.4 }, i < a ? { fond: C.bleu, f: 0.32 } : i < a + b ? { fond: C.orange, f: 0.38 } : {}))).join('') + T(a * w / 2, 60, un, { c: C.bleu }) + T((a + b / 2) * w, 60, deux, { c: C.orange });
            return qcm({
              title: 'Une fraction du reste, sur un schéma', skill: 'Distinguer une fraction du tout et une fraction du reste',
              statement: `Cette bande représente ${tout}. En bleu : la partie faite ${un}. En orange : la partie faite ${deux}.${fig(`Bande partagée en ${n} parts égales : ${a} bleues, puis ${b} orange, puis ${r - b} non ${pl(r - b, 'coloriée')}.`, dessin)}Quelle phrase décrit ce schéma ?`,
              bon: phrase(a, n, b, r),
              faux: melange([
                [phrase(a, n, b, n), `La partie orange occupe bien $${fr(b, n)}$ ${le}. Mais le reste, c'est seulement ce qui n'est pas bleu.`],
                [phrase(a, n, r - b, r), 'La deuxième fraction décrit la partie non coloriée. Compte les parts orange.'],
                [phrase(a, r, b, r), 'La première fraction compare les parts bleues aux parts qui ne le sont pas. Il faut les comparer à toutes les parts.'],
                [phrase(r, n, b, r), 'La première fraction décrit ce qui n\'est pas bleu. Compte les parts bleues.']]),
              hint1: 'Combien de parts en tout ? Combien en reste-t-il après la partie bleue ?', hint2: `La bande a $${n}$ parts. Après la partie bleue, il en reste $${r}$ : c'est sur elles que se compte la deuxième fraction.`,
              solution: `La partie bleue compte $${a}$ parts sur $${n}$ : c'est $${frac(a, n)} = ${fr(a, n)}$ ${le}.\n\nIl reste $${r}$ parts. La partie orange en prend $${b}$ : c'est $${frac(b, r)} = ${fr(b, r)}$ **du reste**.`
            });
          }
        ],
        3: [
          () => { // droite graduée : deux abscisses connues, une troisième à trouver
            const lu = ([d, u, m, i, j, k]) => { // abscisses (m + tu)/d ; P à h intervalles du point connu le plus proche ; e : erreurs prévues
              const v = (t) => m + t * u, B = Math.abs(k - i) < Math.abs(k - j) ? i : j, h = Math.abs(k - B), s = k > B ? 1 : -1, n = j - i, MN = n * u;
              return { v, B, h, s, n, e: [[v(B) * (n + 1) + s * h * MN, d * (n + 1)], [u, d], [v(B) - s * h * u, d], [h * u, d], [v(j) + MN, d], [v(i) - MN, d]] };
            };
            const D = cherche(() => [pick([4, 5, 6, 8, 9, 10, 12]), pick([1, 1, 2, 3]), rnd(-9, 12), rnd(0, 6), rnd(2, 8), rnd(0, 8)], (D) => {
              const [d, u, m, i, j, k] = D, { v, h, n, e } = lu(D), P = v(k) / d, X = e.map(([a, b]) => Math.round(a / b * 1e6));
              return irr(u, d) && n > 1 && n < 6 && h > 1 && v(k) % d && v(i) % d && v(j) && Math.abs(P) < 3 && G.gcd(v(i), d) !== G.gcd(v(j), d) && new Set([...X, Math.round(P * 1e6)]).size === 7;
            });
            const [d, u, , i, j, k] = D, { v, B, h, s: sens, n: e, e: faux } = lu(D), nomB = B === i ? 'M' : 'N', X = (t) => 36 * t, f = (n) => fr(n, d);
            const noms = [[i, 'M', f(v(i))], [j, 'N', f(v(j))], [k, 'P', '?']];
            const dessin = L(-14, 0, X(8) + 14, 0) + Array.from({ length: 9 }, (_, t) => L(X(t), -6, X(t), 6)).join('') + noms.map(([t, nom, x]) => L(X(t), -9, X(t), 9, { c: nom === 'P' ? C.rouge : C.bleu, w: 3.5 }) + T(X(t), -17, nom, { t: 16, c: nom === 'P' ? C.rouge : C.bleu }) + T(X(t), 29, brut(x), { t: 15, c: nom === 'P' ? C.rouge : C.encre })).join('');
            const long = [v(j) - v(i), d], pas = [u, d], P = v(k);
            return exo({
              title: 'Une graduation à retrouver', skill: 'Repérer un nombre rationnel sur une droite graduée',
              statement: `Sur cette droite, les graduations sont régulières. ${fig(`Droite graduée régulièrement, avec 9 graduations. ${noms.map(([t, nom, x]) => `${nom} est sur la graduation numéro ${t + 1}${nom === 'P' ? ', son abscisse est à trouver' : `, son abscisse est ${brut(x)}`}`).join('. ')}.`, dessin)}Quelle est l'abscisse du point $P$ ?${IRR}`, answer: rep(P, d),
              hint1: 'Combien d\'intervalles y a-t-il entre $M$ et $N$ ? Quelle longueur représentent-ils ensemble ?', hint2: `De $M$ à $N$, il y a $${e}$ intervalles, pour une longueur de $${f(v(j))} - ${par(f(v(i)))} = ${fr(...long)}$.`,
              solution: `**Longueur de $M$ à $N$.** $${f(v(j))} - ${par(f(v(i)))} = ${fr(...long)}$\n\n**Longueur d'un intervalle.** Il y a $${e}$ intervalles de $M$ à $N$ : $${fr(...long)} \\div ${e} = ${fr(...pas)}$.\n\n**Abscisse de $P$.** De $${nomB}$ à $P$, on se déplace de $${h}$ ${pl(h, 'intervalle')} vers la ${sens > 0 ? 'droite' : 'gauche'} :\n\n$$${f(v(B))} ${sens > 0 ? '+' : '-'} ${h > 1 ? `${h} \\times ` : ''}${fr(...pas)} = ${f(P)}$$`,
              fautes: [
                { a: rep(...faux[0]), m: 'As-tu compté les traits de $M$ à $N$ ? Ce sont les intervalles entre les traits qu\'il faut compter.' },
                { a: rep(...faux[1]), m: 'C\'est la longueur d\'un intervalle. Il reste à partir d\'un point connu et à aller jusqu\'à $P$.' },
                { a: rep(...faux[2]), m: `Les distances sont bonnes, mais pas le sens : regarde si $P$ est à gauche ou à droite de $${nomB}$.` },
                { a: rep(...faux[3]), m: `C'est la distance de $${nomB}$ à $P$. Ajoute-la, ou retire-la, à l'abscisse de $${nomB}$.` },
                { a: [rep(...faux[4]), rep(...faux[5])], m: 'Tu as ajouté ou retiré toute la longueur de $M$ à $N$. Compte les intervalles jusqu\'à $P$.' }
              ]
            });
          },
          () => { // facteurs premiers du dénominateur : quand le quotient est-il décimal ?
            const [F, [k, K], g] = cherche(() => [pick([[3], [7], [3, 3], [11], [13], [3, 7], [3, 11]]), pick([[1, 1], [1, 1], [3, 3], [6, 3], [7, 7], [14, 7], [15, 3]]), pick([[2, 2], [2, 5], [2, 2, 2], [5], [2, 2, 5], [2]])],
              ([F, [, K], g]) => { const R = F.reduce((a, b) => a * b, K), D = g.reduce((a, b) => a * b, R); return D > 20 && D < 700 && F.join() !== '3,3' | K !== 3; });
            const n = F.reduce((a, b) => a * b), R = n * K, D = g.reduce((a, b) => a * b, R), tous = [...g, ...F, ...(K > 1 ? [K] : [])].sort((a, b) => a - b).join(' \\times '), q = `\\dfrac{${k > 1 ? `${k} \\times ` : ''}n}{${D}}`;
            const div = Array.from({ length: n - 1 }, (_, i) => i + 1).filter((x) => n % x === 0).map(String), mult = [...new Set([2, 3, 4, 5, 6, 8, 10, K, D / n])].filter((x) => x > 1).map((x) => String(x * n));
            return exo({
              title: 'Rendre un quotient décimal', skill: 'Relier nombre décimal et facteurs premiers',
              statement: `Quel est le plus petit entier strictement positif $n$ pour lequel $${q}$ est un nombre décimal ?`, answer: String(n),
              hint1: 'Décompose le dénominateur en facteurs premiers. Lesquels ne peuvent pas rester après simplification ?', hint2: `$${D} = ${tous}$. Seuls des facteurs $2$ et $5$ peuvent rester en bas.${k > 1 ? ` Le numérateur contient déjà $${k}$.` : ''}`,
              solution: `$$${D} = ${tous}$$\n\nUne fraction irréductible est un nombre décimal si son dénominateur n'a que des facteurs $2$ et $5$. Il faut donc simplifier par $${[...F, ...(K > 1 ? [K] : [])].sort((a, b) => a - b).join(' \\times ')}$${K > 1 ? `. Le facteur $${K}$ se simplifie déjà avec $${k}$ : $n$ doit apporter $${F.join(' \\times ')}$` : ''}.\n\nLe plus petit entier qui convient est $n = ${n}$. On vérifie :\n\n$$${k > 1 ? `\\dfrac{${k} \\times ${n}}{${D}}` : frac(n, D)} = ${fr(k * n, D)}${k * n % D ? ` = ${nb(k * n / D)}` : ''}$$`,
              fautes: [
                { a: div, m: 'Avec cet entier, il reste au dénominateur un facteur autre que $2$ et $5$, même après simplification.' },
                { a: mult, m: 'Avec cet entier, le quotient est bien décimal. Mais un entier plus petit convient aussi.' },
                { a: String(D / R), m: 'As-tu gardé les facteurs $2$ et $5$ du dénominateur ? Ce sont justement ceux qui ne gênent pas.' }
              ].filter((f) => ![].concat(f.a).includes(String(n)))
            });
          },
          () => { // affirmations générales : preuve ou contre-exemple
            const c = pick([2, 3, 5, 6, 7]), t = pick([1, 2, 4, 5, 7]), i = pick([3, 6, 7, 9]), k = rnd(3, 9), m = pick([[7, 2], [9, 4], [8, 5], [11, 2]]);
            const X = 'un nombre décimal', Q = 'un nombre rationnel', I = 'un nombre irrationnel';
            const V = [
              [[`La somme de deux nombres décimaux est ${X}.`, 'Si les deux écritures s\'arrêtent, leur somme s\'arrête aussi.'], [`Le produit de deux nombres décimaux est ${X}.`, 'On multiplie les dénominateurs, par exemple $10 \\times 100 = 1\\,000$ : on obtient encore $10$, $100$, $1\\,000$…']],
              [[`La somme de deux nombres rationnels est ${Q}.`, 'Avec un dénominateur commun, on obtient encore un quotient de deux entiers.'], [`Le quotient de deux nombres rationnels non nuls est ${Q}.`, 'On multiplie par l\'inverse : on obtient encore un quotient de deux entiers.'], [`L'inverse d'un nombre rationnel non nul est ${Q}.`, 'L\'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$ : c\'est encore un quotient de deux entiers.']],
              [[`Le double d'un nombre irrationnel est ${I}.`, 'Si le double était un quotient d\'entiers, sa moitié en serait un aussi.']],
              [[`La moitié d'un nombre décimal est ${X}.`, 'Diviser par $2$, c\'est multiplier par $0{,}5$ : l\'écriture s\'arrête encore.']]];
            const N = [
              [[`Le quotient de deux nombres décimaux non nuls est ${X}.`, `Contre-exemple : $${t} \\div 3 = ${sansFin(t, 3)}$`], [`L'inverse d'un nombre décimal non nul est ${X}.`, `Contre-exemple : l'inverse de $${i}$ est $\\dfrac{1}{${i}}$, qui n'est pas décimal.`], [`Le tiers d'un nombre décimal est ${X}.`, `Contre-exemple : le tiers de $${t}$ est $${frac(t, 3)}$, qui n'est pas décimal.`]],
              [['Le quotient de deux entiers non nuls est un entier.', `Contre-exemple : $${m[0]} \\div ${m[1]} = ${nb(m[0] / m[1])}$`]],
              [[`La somme de deux nombres irrationnels est ${I}.`, `Contre-exemple : $\\sqrt{${c}} + (-\\sqrt{${c}}) = 0$`]],
              [[`Le carré d'un nombre irrationnel est ${I}.`, `Contre-exemple : le carré de $\\sqrt{${c}}$ est $${c}$.`], [`Le produit de deux nombres irrationnels est ${I}.`, `Contre-exemple : $\\sqrt{${c}} \\times \\sqrt{${c}} = ${c}$`]],
              [[`La racine carrée d'un entier naturel est ${I}.`, `Contre-exemple : $\\sqrt{${k * k}} = ${k}$`]]];
            const v = rnd(1, 3), prop = (l, x) => l.map((g) => { const [t, p] = pick(g); return { t, v: x, p }; });
            return multi({
              titre: 'Toujours vrai ?', competence: 'Démontrer, ou trouver un contre-exemple',
              sujet: 'Une affirmation est vraie si elle l\'est pour **tous** les nombres de la famille. Un seul contre-exemple suffit pour qu\'elle soit fausse.', question: 'Quelles affirmations sont vraies ?',
              propositions: [...prop(tire(V, v), true), ...prop(tire(N, 5 - v), false)],
              indice: 'Essaie des nombres simples : $1$, $3$, $0{,}5$, $\\dfrac{1}{3}$, $\\sqrt{2}$ et leurs opposés.', indice2: 'Si aucun essai ne contredit l\'affirmation, cherche une raison : que devient l\'écriture $\\dfrac{a}{b}$ ?'
            });
          }
        ],
        4: [
          () => { // travail partagé : on ajoute les parts faites en une minute, pas les durées
            const [a, b] = pick([[10, 15], [12, 24], [14, 35], [15, 30], [18, 36], [20, 30], [21, 28], [24, 40], [28, 70], [30, 45], [30, 60], [30, 70], [36, 45], [40, 60], [42, 56], [45, 90]]), t = a * b / (a + b), m = a * b / G.gcd(a, b);
            const [un, deux, fait, tout] = pick([['une première imprimante', 'une seconde imprimante', 'tire', 'tous les programmes d\'un spectacle'], ['un premier robot', 'un second robot', 'tond', 'toute la pelouse d\'un stade'], ['une première équipe', 'une seconde équipe', 'installe', 'toutes les chaises d\'une salle']]);
            const f = un[2] === 'e', seul = f ? 'seule' : 'seul', le = (x) => x.replace(/^une? /, f ? 'la ' : 'le '), inverse = Math.random() < 0.4, Le = (x) => { const y = le(x); return y[0].toUpperCase() + y.slice(1); };
            return exo({
              title: 'Défi : à deux, combien de temps ?', skill: 'Ajouter des fractions d\'un même travail',
              statement: inverse ? `Ensemble, ${un} et ${deux} ${fait.replace(/e?$/, 'ent')} ${tout} en $${t}$ min. ${f ? 'Seule' : 'Seul'}, ${le(un)} met $${a}$ min.\n\nCombien de minutes met ${le(deux)}, ${f ? 'si elle' : 's\'il'} travaille ${seul} ?`
                : `Pour ${{ tire: 'tirer', tond: 'tondre', installe: 'installer' }[fait]} ${tout}, ${un} met $${a}$ min, et ${deux} $${b}$ min. On les fait travailler en même temps, en partageant le travail.\n\nCombien de minutes faut-il alors ?`,
              answer: String(inverse ? b : t), hint1: `Quelle fraction du travail ${f ? 'chacune fait-elle' : 'chacun fait-il'} en **une** minute ?`,
              hint2: inverse ? `En une minute, ${f ? 'elles' : 'ils'} font ensemble $${frac(1, t)}$ du travail, et ${le(un)} en fait $${frac(1, a)}$.` : `En une minute, ${le(un)} fait $${frac(1, a)}$ du travail, et ${le(deux)} $${frac(1, b)}$.`,
              solution: inverse ? `En une minute, ${f ? 'elles' : 'ils'} font ensemble $${frac(1, t)}$ du travail. ${Le(un)} en fait $${frac(1, a)}$. La part ${f ? 'de la' : 'du'} ${deux.replace(/^une? /, '')} est donc :\n\n$$${frac(1, t)} - ${frac(1, a)} = ${frac((a + b) / G.gcd(a, b), m)} - ${frac(m / a, m)} = ${frac(1, b)}$$\n\n${f ? 'Seule, elle' : 'Seul, il'} fait $${frac(1, b)}$ du travail par minute : il lui faut $${b}$ minutes.`
                : `En une minute, ${le(un)} fait $${frac(1, a)}$ du travail, et ${le(deux)} $${frac(1, b)}$. Ensemble :\n\n$$${frac(1, a)} + ${frac(1, b)} = ${frac(m / a, m)} + ${frac(m / b, m)} = ${frac(1, t)}$$\n\n${f ? 'Elles' : 'Ils'} font $${frac(1, t)}$ du travail par minute : il faut $${t}$ minutes. C'est moins que chacune des deux durées de départ, comme prévu.`,
              fautes: inverse ? [
                { a: String(a - t), m: 'Tu as soustrait les durées. Ce sont les parts du travail faites en une minute qui se soustraient.' },
                { a: [String(a + t), String(2 * t)], m: 'Ce calcul combine des durées. Cherche plutôt quelle part du travail est faite en une minute.' },
                { a: `1/${b}`, m: 'C\'est la part du travail faite en une minute. En combien de minutes tout le travail est-il fait ?' }
              ] : [
                { a: rep((a + b) / 2), m: 'Tu as pris la moyenne des deux durées. Or, à deux, il faut encore moins de temps que la plus courte des deux.' },
                { a: String(a + b), m: 'Tu as ajouté les durées. Or, à deux, il faut moins de temps que la plus courte des deux.' },
                { a: String(b - a), m: 'Tu as soustrait les durées. Cherche plutôt quelle part du travail est faite en une minute.' },
                { a: `1/${t}`, m: 'C\'est la part du travail faite en une minute. En combien de minutes tout le travail est-il fait ?' }
              ]
            });
          },
          () => { // un groupe de chiffres qui se répète : division euclidienne du rang par la longueur du groupe
            const [n, d, bloc, R, r] = cherche(() => {
              const d = pick([7, 7, 13, 13, 37, 27, 41]), n = rnd(1, Math.min(d - 1, 30)), l = { 7: 6, 13: 6, 37: 3, 27: 3, 41: 5 }[d], b = String(Math.floor(n * 10 ** l / d)).padStart(l, '0'), R = rnd(40, 400);
              return [n, d, b, R, R % l];
            }, ([n, d, b, , r]) => irr(n, d) && new Set(b).size > 2 && +b[(r || b.length) - 1] !== r && +b[r % b.length] !== r && b[r % b.length] !== b[(r || b.length) - 1]);
            const l = bloc.length, x = bloc[(r || l) - 1], q = Math.floor(R / l);
            return exo({
              title: 'Défi : une décimale très loin après la virgule', skill: 'Utiliser une écriture à virgule qui se répète',
              statement: `Dans l'écriture à virgule de $${frac(n, d)}$, un même groupe de chiffres se répète sans fin. Quel est le ${R}e chiffre après la virgule ?`, answer: x,
              hint1: 'Pose la division, ou lis la calculatrice : quel groupe de chiffres se répète, et combien en a-t-il ?', hint2: `Le groupe qui se répète a $${l}$ chiffres. Combien de groupes entiers y a-t-il dans $${R}$ chiffres ? Que reste-t-il ?`,
              solution: `$$${frac(n, d)} = 0{,}${bloc}\\,${bloc}\\ldots$$\n\nLe groupe $${bloc}$ a $${l}$ chiffres. On divise $${R}$ par $${l}$ : $${R} = ${q} \\times ${l}${r ? ` + ${r}` : ''}$.\n\n${r ? `Après $${q}$ groupes entiers, il faut encore avancer de $${r}$ ${pl(r, 'chiffre')} dans le groupe` : `Il y a exactement $${q}$ groupes : on tombe sur le dernier chiffre du groupe`}. Le ${R}e chiffre est $${x}$.`,
              fautes: [
                { a: bloc[r % l], m: r ? 'As-tu décalé d\'un rang ? Le premier chiffre du groupe a le rang $1$, pas $0$.' : 'La division tombe juste : le dernier groupe est entier. On s\'arrête donc à sa fin, pas au début du suivant.' },
                ...(r ? [{ a: String(r), m: 'C\'est le reste de la division. Il dit quel rang regarder dans le groupe, pas quel chiffre on y lit.' }] : [])
              ]
            });
          },
          () => { // quatre cartes à placer pour rendre un résultat le plus grand ou le plus petit possible
            const [a, b, c, d] = cherche(() => tire([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y), ([a, b, c, d]) => (d * b + c * a) % (a * b) && (a * d + b * c) % (c * d) && (d * c - b * a) % (a * c)), k = rnd(0, 2);
            // [première fraction, deuxième fraction] : le bon placement, puis un placement tentant
            const [bon, tentant] = [[[[d, a], [c, b]], [[c, a], [d, b]]], [[[a, c], [b, d]], [[a, d], [b, c]]], [[[d, a], [b, c]], [[c, a], [b, d]]]][k], s = k === 2 ? -1 : 1, v = ([[x, y], [z, t]]) => [x * t + s * z * y, y * t], S = ([p, q]) => `${frac(...p)} ${s > 0 ? '+' : '-'} ${frac(...q)}`, vaut = (P) => { const [n, m] = v(P), x = Math.round(n / m * 1000) / 1000; return `$${S(P)} = ${fr(n, m)}${n % m ? ` ${x * m === n ? '=' : '\\approx'} ${nb(x)}` : ''}$`; };
            return exo({
              title: 'Défi : quatre cartes, deux fractions', skill: 'Raisonner sur la taille d\'une fraction',
              statement: `On pose les cartes $${a}$, $${b}$, $${c}$ et $${d}$ sur les quatre cases, une par case :\n\n$$\\dfrac{\\square}{\\square} ${s > 0 ? '+' : '-'} \\dfrac{\\square}{\\square}$$\n\nQuel est le ${k === 1 ? 'plus petit' : 'plus grand'} résultat possible ?${IRR}`, answer: rep(...v(bon)),
              hint1: 'Une fraction est grande quand son numérateur est grand et son dénominateur petit. Où faut-il mettre les grandes cartes ?',
              hint2: [`Les deux plus grandes cartes vont en haut. Il reste à choisir laquelle va au-dessus de $${a}$ : fais les deux essais.`, `Les deux plus petites cartes vont en haut. Il reste à choisir laquelle va au-dessus de $${d}$ : fais les deux essais.`, 'La première fraction doit être la plus grande possible, et la deuxième la plus petite possible.'][k],
              solution: `${[`Pour une grande somme, les grandes cartes $${c}$ et $${d}$ vont en haut, les petites en bas.`, `Pour une petite somme, les petites cartes $${a}$ et $${b}$ vont en haut, les grandes en bas.`, 'La première fraction doit être la plus grande possible, et la deuxième la plus petite possible.'][k]} On compare :\n\n• ${vaut(bon)}\n• ${vaut(tentant)}\n\nLe ${k === 1 ? 'plus petit' : 'plus grand'} résultat possible est $${fr(...v(bon))}$.`,
              fautes: [
                { a: rep(...v(tentant)), m: k < 2 ? 'Les bonnes cartes sont en haut. Essaie d\'échanger les deux cartes du bas : le résultat change.' : 'Tu es proche du bon placement. Essaie d\'échanger deux cartes, et compare les résultats.' },
                { a: rep(...v(k ? k === 1 ? [[d, a], [c, b]] : [[d, b], [a, c]] : [[a, c], [b, d]])), m: ['C\'est le résultat le plus petit. Mets plutôt les grandes cartes en haut.', 'C\'est le résultat le plus grand. Mets plutôt les petites cartes en haut.', 'La deuxième fraction est bien petite, mais la première peut encore grandir : regarde son dénominateur.'][k] }
              ]
            });
          },
          () => { // colorier toujours la même part de ce qui reste
            const [[c, d], n] = pick([[[1, 3], 3], [[1, 3], 4], [[1, 3], 5], [[1, 4], 3], [[1, 4], 4], [[2, 5], 3], [[2, 5], 4], [[1, 5], 3], [[3, 5], 4], [[2, 3], 4]]), P = `${c > 1 ? 'les ' : ''}$${frac(c, d)}$`, k = rnd(0, 2), r = (i) => [(d - c) ** i, d ** i], Z = (i) => { const [x, y] = r(i); return [y - x, y]; };
            const seuil = pick([[3, 4], [4, 5], [9, 10], [19, 20]].filter(([a, b]) => { let i = 1; while (Z(i)[0] / Z(i)[1] <= a / b) i++; return i > 2 && i < 10 && Math.abs(Z(i - 1)[0] / Z(i - 1)[1] - a / b) > 0.004; })); let N = 1;
            while (Z(N)[0] / Z(N)[1] <= seuil[0] / seuil[1]) N++;
            const p = c / d, u = 180, dessin = rect(0, 0, u * p, u, { fond: C.bleu, f: 0.35, w: 0 }) + rect(u * p, 0, u * (1 - p), u * p, { fond: C.orange, f: 0.4, w: 0 }) + rect(0, 0, u, u, { w: 2 }) + L(u * p, 0, u * p, u, { w: 1.6 }) + L(u * p, u * p, u, u * p, { w: 1.6 }) + T(u * p / 2, u / 2 + 6, 1, { t: 18 }) + T(u * (1 + p) / 2, u * p / 2 + 6, 2, { t: 18 });
            const app = (i) => nb(Math.round(Z(i)[0] / Z(i)[1] * 1000) / 1000), R = frac(d - c, d);
            return exo({
              title: 'Défi : colorier toujours la même part du reste', skill: 'Enchaîner des fractions du reste',
              statement: `On colorie ${P} d'un carré, puis ${P} **de ce qui reste**, et on recommence toujours ainsi. Le dessin montre les deux premières étapes.${fig(`Carré. Étape 1 : une bande bleue, sur ${c}/${d} de la largeur du carré. Étape 2 : une bande orange, sur ${c}/${d} de la hauteur de ce qui reste.`, dessin)}${k > 1 ? `Au bout de combien d'étapes la partie coloriée dépasse-t-elle les $${frac(...seuil)}$ du carré ?` : `Quelle fraction du carré ${k ? '**n\'est pas** coloriée' : 'est coloriée'} après $${n}$ étapes ?${IRR}`}`, answer: k > 1 ? String(N) : k ? rep(...r(n)) : rep(...Z(n)),
              hint1: 'Quelle fraction reste-t-il après une étape ? Et après deux ?', hint2: `À chaque étape, il reste $${R}$ de ce qui restait. Après deux étapes, il reste $${R} \\times ${R}$ du carré.`,
              solution: `À chaque étape, il reste $1 - ${frac(c, d)} = ${R}$ de ce qui restait. ${k > 1 ? `Après $n$ étapes, il reste $\\left(${R}\\right)^n$ du carré.\n\nLa partie coloriée vaut environ $${app(N - 1)}$ après $${N - 1}$ étapes, et $${app(N)}$ après $${N}$ étapes. Or $${frac(...seuil)} = ${nb(seuil[0] / seuil[1])}$.\n\nElle dépasse les $${frac(...seuil)}$ du carré au bout de $${N}$ étapes.`
                : `Après $${n}$ étapes, il reste $\\left(${R}\\right)^${n} = ${frac(...r(n))}$ du carré${k ? ' : c\'est la partie non coloriée.' : `.\n\nLa partie coloriée est $1 - ${frac(...r(n))} = ${frac(...Z(n))}$ du carré.`}`}`,
              fautes: k > 1 ? [
                { a: Array.from({ length: N - 1 }, (_, i) => String(i + 1)), m: `Après ce nombre d'étapes, la partie coloriée n'atteint pas encore les $${frac(...seuil)}$ du carré.` },
                { a: [1, 2, 3].map((i) => String(N + i)), m: `La partie coloriée dépasse les $${frac(...seuil)}$ du carré avant cette étape. Cherche la première étape qui convient.` }
              ] : [
                { a: rep(...(k ? Z(n) : r(n))), m: k ? 'C\'est la partie coloriée. Relis la question.' : 'C\'est la partie qui n\'est pas coloriée. Relis la question.' },
                { a: [rep(c ** n, d ** n), rep(d ** n - c ** n, d ** n)], m: `Tu as multiplié $${frac(c, d)}$ par lui-même. Or c'est ce qui **reste** qui est multiplié par le même nombre à chaque étape.` },
                ...(n * c === d ? [] : [{ a: [rep(n * c, d), rep(d - n * c, d)], m: 'Tu as compté la même part à chaque étape. Or chaque étape colorie une part du reste, qui est de plus en plus petit.' }]),
                { a: [n - 1, n + 1].map((i) => rep(...(k ? r(i) : Z(i)))), m: `Recompte les étapes : la première colorie ${P} du carré entier.` }
              ]
            });
          }
        ]
      };
    }
  });
})();

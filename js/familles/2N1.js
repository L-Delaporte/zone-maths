/**
 * 2N1 (2nde, Ensembles de nombres, arithmétique et nombres réels) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2N1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, txt, frac, exo, qcm, ordre, multi, tableau, programme } = G.atelier;
  const { C, fig, droite, rect, ellipse, T, L, point } = G.atelierFigures;
  const S = ['N', 'Z', 'D', 'Q', 'R'], BB = (k) => `$\\mathbb{${S[k]}}$`;
  const COUL = { N: C.bleu, Z: C.violet, D: C.vert, Q: C.orange, R: C.rouge };
  const carre = (n) => Number.isInteger(Math.sqrt(n));
  const pgcd = (a, b) => G.gcd(a, b);
  const rac = (k, d) => `${k === 1 ? '' : k}√${d}`, racT = (k, d) => `${k === 1 ? '' : k}\\sqrt{${d}}`;
  /** Nombres écrits après un motif : nums('9 et 12') donne [9, 12] */
  const nums = (s) => (String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

  // Nombres à classer : [texte de la figure, LaTeX, rang de son plus petit ensemble, pourquoi]
  const NOMBRES = {
    0: () => { const k = rnd(2, 12), m = rnd(2, 6); return pick([[`√${k * k}`, `\\sqrt{${k * k}}`, `$\\sqrt{${k * k}} = ${k}$, un entier naturel`], [`${k * m}/${m}`, frac(k * m, m), `$${frac(k * m, m)} = ${k}$, un entier naturel`]]); },
    1: () => { const k = rnd(2, 12), m = rnd(2, 6); return pick([[`-√${k * k}`, `-\\sqrt{${k * k}}`, `$-\\sqrt{${k * k}} = -${k}$, un entier négatif`], [`-${k * m}/${m}`, `-${frac(k * m, m)}`, `$-${frac(k * m, m)} = -${k}$, un entier négatif`]]); },
    2: () => { const [n, d] = pick([[3, 4], [7, 5], [9, 2], [11, 4], [5, 8], [13, 10], [6, 5], [17, 20]]), s = pick(['', '-']); return pick([[`${s}${n}/${d}`, `${s}${frac(n, d)}`, `$${s}${frac(n, d)} = ${s}${nb(n / d)}$ : l'écriture décimale s'arrête`], [`${s}${txt(n / d)}`, `${s}${nb(n / d)}`, `$${s}${nb(n / d)}$ a une écriture décimale qui s'arrête`]]); },
    3: () => { const [n, d] = pick([[1, 3], [5, 6], [2, 7], [4, 9], [7, 3], [8, 11], [10, 7], [7, 6]]), s = pick(['', '-']); return [`${s}${n}/${d}`, `${s}${frac(n, d)}`, `la division de $${n}$ par $${d}$ ne s'arrête jamais : ce nombre est rationnel, mais pas décimal`]; },
    4: () => { const m = cherche(() => rnd(2, 40), (x) => !carre(x)); return pick([['π', '\\pi', '$\\pi$ est irrationnel'], [`√${m}`, `\\sqrt{${m}}`, `$${m}$ n'est pas le carré d'un entier : $\\sqrt{${m}}$ est irrationnel`], [`-√${m}`, `-\\sqrt{${m}}`, `$${m}$ n'est pas le carré d'un entier : $-\\sqrt{${m}}$ est irrationnel`]]); }
  };
  /** Cinq cadres emboîtés ; contenu[k] : textes placés dans S[k], hors des cadres plus petits */
  const cadres = (contenu) => fig(`Cinq cadres emboîtés, du plus grand au plus petit : R, Q, D, Z, N. ${[4, 3, 2, 1, 0].map((k) => `Dans ${S[k]}${k ? `, hors de ${S[k - 1]}` : ''} : ${contenu[k].join(' et ')}`).join('. ')}.`,
    [4, 3, 2, 1, 0].map((e, i) => rect(12 * i, 8 * i, 324 - 24 * i, 236 - 48 * i, { c: COUL[S[e]], fond: COUL[S[e]], f: 0.06 })
      + T(20 + 12 * i, 224 - 40 * i, S[e], { c: COUL[S[e]], g: 700 }) + T(168, 224 - 40 * i, contenu[e][0], { t: 15 })).join(''));

  // ------------------------------------------------------------------ programmes sur les multiples et les diviseurs
  const PROGS = [
    () => { const a = rnd(6, 19), b = cherche(() => rnd(60, 200), (x) => x % a > 1); return { code: ['def mystere(a, b):', '    return (b // a) * a'], appel: `mystere(${a}, ${b})`, r: b - b % a,
      h1: 'Que calcule `b // a` ? Commence par la parenthèse.', h2: `Le quotient de $${b}$ par $${a}$ est $${Math.floor(b / a)}$.`,
      s: `\`b // a\` est le quotient de la division euclidienne de $${b}$ par $${a}$ : $${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$, donc c'est $${Math.floor(b / a)}$.\n\nLa fonction renvoie $${Math.floor(b / a)} \\times ${a} = ${b - b % a}$ : c'est le plus grand multiple de $${a}$ inférieur ou égal à $${b}$.`,
      f: [{ a: String(b), m: 'On ne retrouve pas toujours le nombre de départ : `//` donne le quotient **entier**, sans le reste.' }, { a: String(Math.floor(b / a)), m: 'C\'est la valeur de la parenthèse. Il reste une multiplication à faire.' }, { a: String(b % a), m: 'C\'est le reste de la division, que donnerait `%`. Le signe `//` donne le quotient.' }] }; },
    () => { const a = rnd(6, 19), b = cherche(() => rnd(60, 200), (x) => x % a > 1); return { code: ['def mystere(a, n):', '    while n % a != 0:', '        n = n + 1', '    return n'], appel: `mystere(${a}, ${b})`, r: b - b % a + a,
      h1: 'La boucle s\'arrête quand `n % a` vaut $0$. Que peut-on dire alors de `n` ?', h2: `$${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$ : \`n\` augmente de $1$ à chaque tour.`,
      s: `La boucle ajoute $1$ à \`n\` tant que \`n\` n'est pas un multiple de $${a}$.\n\n$${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$, donc le premier multiple de $${a}$ rencontré est $${a} \\times ${Math.floor(b / a) + 1} = ${b - b % a + a}$.`,
      f: [{ a: String(b - b % a), m: `C'est bien un multiple de $${a}$, mais \`n\` part de $${b}$ et ne fait qu'augmenter.` }, { a: String(a - b % a), m: 'C\'est le nombre de tours de boucle. La fonction renvoie la valeur finale de `n`.' }, { a: '0', m: 'C\'est la valeur finale de `n % a`. La fonction renvoie `n`.' }] }; },
    () => { const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45]), D = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0); return { code: ['def mystere(n):', '    c = 0', '    for d in range(1, n + 1):', '        if n % d == 0:', '            c = c + 1', '    return c'], appel: `mystere(${n})`, r: D.length,
      h1: 'Quand `n % d` vaut $0$, que représente `d` pour `n` ?', h2: `\`c\` compte les diviseurs de $${n}$. Cherche-les deux par deux : $1$ et $${n}$, $${D[1]}$ et $${n / D[1]}$…`,
      s: `\`n % d == 0\` veut dire que \`d\` est un diviseur de $${n}$ : la fonction compte les diviseurs.\n\nLes diviseurs de $${n}$ sont ${D.map((d) => `$${d}$`).join(', ')} : il y en a $${D.length}$.`,
      f: [{ a: String(D.length - 2), m: 'Relis `range(1, n + 1)` : quelle est la première valeur de `d` ? Et la dernière ?' }, { a: String(n), m: 'C\'est le nombre de tours de boucle. `c` n\'augmente que si la condition est vraie.' }, { a: String(D.reduce((x, y) => x + y, 0)), m: '`c` augmente de $1$ à chaque diviseur : il les compte, il ne les additionne pas.' }] }; },
    () => { const [p, q] = cherche(() => [pick([3, 5, 7, 11]), pick([5, 7, 11, 13, 17])], ([x, y]) => x < y && x * y > 30), n = p * q; return { code: ['def mystere(n):', '    d = 2', '    while n % d != 0:', '        d = d + 1', '    return d'], appel: `mystere(${n})`, r: p,
      h1: 'La boucle s\'arrête dès que `n % d` vaut $0$. Que représente alors `d` ?', h2: `Essaie de diviser $${n}$ par $2$, puis $3$, puis $4$…`,
      s: `\`d\` part de $2$ et augmente jusqu'au premier diviseur de $${n}$.\n\n$${n} = ${p} \\times ${q}$, et aucun entier de $2$ à $${p - 1}$ ne divise $${n}$ : la fonction renvoie $${p}$.`,
      f: [{ a: String(q), m: 'Ce nombre est bien un diviseur, mais la boucle s\'arrête au premier diviseur rencontré.' }, { a: '1', m: '`d` part de $2$ : la valeur $1$ n\'est jamais essayée.' }, { a: String(p - 2), m: 'C\'est le nombre de tours de boucle. La fonction renvoie la valeur finale de `d`.' }] }; }
  ];

  // ------------------------------------------------------------------ sommes à factoriser : [énoncé, coefficient, constante, forme factorisée]
  const SOMMES = () => {
    const m = pick([4, 5, 6, 7, 8, 9]);
    return pick([
      ['trois entiers consécutifs', ['n', 'n + 1', 'n + 2'], 3, 3, 3], ['cinq entiers consécutifs', ['n', 'n + 1', 'n + 2', 'n + 3', 'n + 4'], 5, 10, 5],
      ['trois nombres pairs consécutifs', ['2n', '2n + 2', '2n + 4'], 6, 6, 6], ['quatre nombres pairs consécutifs', ['2n', '2n + 2', '2n + 4', '2n + 6'], 8, 12, 4],
      ['trois nombres impairs consécutifs', ['2n + 1', '2n + 3', '2n + 5'], 6, 9, 3], ['quatre nombres impairs consécutifs', ['2n + 1', '2n + 3', '2n + 5', '2n + 7'], 8, 16, 8],
      [`trois multiples consécutifs de $${m}$`, [`${m}n`, `${m}n + ${m}`, `${m}n + ${2 * m}`], 3 * m, 3 * m, 3 * m],
      [`un multiple de $${m}$ et deux fois le multiple de $${m}$ qui le suit`, [`${m}n`, `2(${m}n + ${m})`], 3 * m, 2 * m, m]
    ]);
  };

  /** Une réponse déjà annoncée par une erreur est retirée des suivantes. */
  const uniques = (l) => { const vu = new Set(); return l.map((e) => ({ m: e.m, a: [].concat(e.a).filter((x) => !vu.has(x) && vu.add(x)) })).filter((e) => e.a.length); };
  const COD = (t) => String(t).replace(/[$\s]/g, '');

  Object.assign(G, {
    fautes_2N1(q, o) {
      if (q.fautes && /^Irrationalité de \$\\sqrt\{2\}/.test(q.title)) return []; // messages écrits par le générateur
      const s = String(q.statement).replace(/<svg[\s\S]*?<\/svg>/g, ''), N = nums(s), d = (x, k = 6) => o.decimal(x, k), faux = (q.options || []).filter((_, i) => i !== q.correctIndex);
      switch (q.title) {
        case 'Plus grand multiple inférieur à un entier': {
          const [a, b] = N, k = Math.floor(b / a);
          return [{ a: String(k), m: `C'est le quotient de $${b}$ par $${a}$. On demande le multiple : il reste une multiplication à faire.` }, { a: String(b % a), m: 'C\'est le reste de la division. Que faut-il en faire pour obtenir un multiple ?' },
            { a: String((k + 1) * a), m: `C'est un multiple de $${a}$, mais il dépasse $${b}$.` }, { a: String(b), m: `$${b}$ n'est pas un multiple de $${a}$ : la division laisse un reste.` },
            { a: Array.from({ length: Math.min(k - 1, 8) }, (_, i) => String((k - 1 - i) * a)), m: `C'est bien un multiple de $${a}$ inférieur à $${b}$. Mais y en a-t-il un plus grand ?` }];
        }
        case 'Encadrement décimal d\'un rationnel': {
          const [[n, e]] = o.fractions(s), k = /0\{,\}01/.test(s) ? 2 : 1, x = n / e, cut = (j) => Math.floor(x * 10 ** j + 1e-9) / 10 ** j;
          return [{ a: d(cut(k) + 1 / 10 ** k), m: `Ce nombre est plus grand que la fraction. $a$ est la borne du bas : on coupe l'écriture décimale, sans arrondir.` },
            { a: d(cut(3 - k)), m: `Relis l'amplitude : combien de chiffres après la virgule faut-il garder ?` }, { a: d(cut(0)), m: 'C\'est la partie entière. L\'encadrement demandé est plus précis.' }];
        }
        case 'Plus petit ensemble de nombres': case 'Ensemble d\'appartenance': {
          const rang = (t) => (/setminus/.test(t) ? 5 : S.findIndex((k) => t.includes(`{${k}}`))), j = rang(q.options[q.correctIndex]);
          return faux.map((t) => { const r = rang(t); return { a: t, m: j >= 4 ? 'Tous les nombres de cet ensemble sont des quotients de deux entiers. Le nombre sous la racine est-il le carré d\'un entier ?' : r === 5 ? 'C\'est l\'ensemble des irrationnels. Or ce nombre est égal à un quotient de deux entiers.' : r > j ? 'Ce nombre est bien dans cet ensemble, mais un ensemble plus petit le contient aussi. Simplifie-le d\'abord.' : 'Ce nombre n\'est pas dans cet ensemble. Calcule-le, puis regarde son signe et ses chiffres après la virgule.' }; });
        }
        case 'Convertir une unité d\'aire ou de volume': {
          const [, x0, de, vers] = s.match(/Convertir \$([^$]*)\$ (\S+) en (\S+)\./), [x] = nums(x0), aire = /²/.test(de), f = aire ? 1e4 : 1e3, gr = de === 'm²' || de === 'm³' || (de === 'L' && vers === 'cm³');
          return [{ a: d(gr ? x / f : x * f, 9), m: 'Le nombre de zéros est bon, mais pas l\'opération : vers une unité plus petite, on multiplie ; vers une unité plus grande, on divise.' },
            { a: [10, 100].concat(aire ? 1e3 : 1e4).map((k) => d(gr ? x * k : x / k, 9)), m: aire ? 'Dans un carré de $1$ m de côté, compte les carrés de $1$ cm de côté : $100$ rangées de combien ?' : 'Dans un cube, on compte dans trois directions : $10 \\times 10 \\times 10$ petits cubes si l\'arête est $10$ fois plus grande.' }];
        }
        case 'Appartenance et inclusion':
          return [{ a: /\\notin/, m: 'Cette phrase dit que le nombre n\'est pas dans l\'ensemble. Un nombre est dans son plus petit ensemble et dans tous ceux qui le contiennent.' },
            { a: /\\subset/, m: 'Le premier ensemble devrait être entièrement dans le second. Cherche un nombre du premier qui n\'est pas dans le second.' },
            { a: /\\in(?![a-z])/, m: 'Simplifie d\'abord ce nombre, puis cherche son plus petit ensemble : est-il vraiment dans celui-ci ?' }];
        case 'Intersection et réunion d\'ensembles de nombres': {
          const inter = /\\cap/.test(s);
          return [{ a: /varnothing/, m: inter ? 'Ces deux ensembles ont des éléments communs : cherche un nombre qui est dans les deux.' : 'Une réunion contient tous les éléments des deux ensembles : elle n\'est pas vide.' },
            { a: /./, m: inter ? 'L\'intersection est formée des nombres qui sont dans les deux ensembles à la fois. Ici, il y en a trop, ou il en manque.' : 'La réunion est formée de tous les nombres des deux ensembles, et d\'aucun autre.' }];
        }
        case 'Trouver un contre-exemple': {
          const [aff, liste] = s.split(/Parmi les /);
          if (/multiple/.test(aff)) {
            const [a, b] = nums(aff);
            return nums(liste).map((x) => ({ a: String(x), m: x % a ? `$${x}$ n'est pas un multiple de $${a}$ : l'affirmation ne dit rien de lui.` : `$${x}$ est un multiple de $${a}$ et aussi de $${b}$ : il est d'accord avec l'affirmation.` }));
          }
          const cond = /alors/.test(aff) ? (/si \$x\^2 >/.test(aff) ? (x) => x * x > nums(aff)[1] : (x) => x < nums(aff)[0]) : () => true;
          return nums(liste).map((x) => ({ a: d(x), m: cond(x) ? 'Remplace $x$ par ce nombre : l\'inégalité annoncée est vraie. Il est donc d\'accord avec l\'affirmation.' : 'Ce nombre ne vérifie pas la condition placée après « si » : l\'affirmation ne dit rien de lui.' }));
        }
        case 'Calcul sur les puissances': {
          const E = [...s.matchAll(/\^\{(-?\d+)\}/g)].map((m) => Number(m[1])), [a, b, c] = E;
          if (/dfrac/.test(s)) return [{ a: String(a + b + c), m: 'Tu as additionné les trois exposants. Pour diviser deux puissances, on soustrait l\'exposant du dénominateur.' }, { a: String(a * b - c), m: 'Au numérateur, tu as multiplié les exposants. Pour un produit de puissances d\'un même nombre, on les additionne.' }, { a: String(a + b), m: 'C\'est l\'exposant du numérateur seul. Il reste à diviser par le dénominateur.' }];
          return [{ a: String(a + b + c), m: 'Tu as additionné tous les exposants. Pour une puissance de puissance, on multiplie les deux exposants.' }, ...(c === 1 ? [] : [{ a: String(a * b * c), m: 'Tu as multiplié tous les exposants. Pour un produit de puissances d\'un même nombre, on additionne.' }]), { a: String(a * b), m: 'C\'est l\'exposant de la parenthèse élevée à la puissance. Il reste un produit à faire.' }];
        }
        case 'Simplification de radicaux': {
          const n = Number(s.match(/\\sqrt\{(\d+)\}\$\./)[1]); let a = 1; for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) a = k;
          const b = n / (a * a), P = (x, y) => [`(${x};${y})`, rac(x, y)], part = []; for (let k = 2; k < a; k++) if (n % (k * k) === 0) part.push(...P(k, n / (k * k)));
          return [{ a: P(a * a, b), m: 'Le carré parfait est bien trouvé, mais il sort de la racine en perdant son carré : $\\sqrt{k^2} = k$.' }, { a: part, m: 'Ce résultat est égal au nombre de départ, mais il reste un carré parfait sous la racine : continue.' }, { a: P(b, a), m: 'Tu as échangé les deux nombres. Celui qui sort de la racine est celui dont on a le carré.' }].filter((e) => e.a.length).concat(q.options ? [{ a: /./, m: `Contrôle ce choix en l'élevant au carré : retrouve-t-on $${n}$ ?` }] : []);
        }
        case 'Somme de radicaux': {
          const R = [...s.split('$B =')[1].matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => Number(m[1])), b = Number(s.match(/a\\sqrt\{(\d+)\}/)[1]), [p, r] = R.map((x) => Math.round(Math.sqrt(x / b))), g = / - \\sqrt/.test(s) ? -1 : 1, P = (k) => [String(k), k < 0 ? `-${rac(-k, b)}` : rac(k, b)];
          return uniques([{ a: P(p + g * r * r).concat(P(p * p + g * r * r)).filter((x) => !P(p * r).includes(x)), m: g < 0 && Math.abs(p - r) === 1 ? 'Contrôle deux choses : $\\sqrt{k^2} = k$ quand un carré parfait sort de la racine, puis le signe entre les deux racines.' : 'Tu as gardé le carré parfait tel quel. Quand il sort de la racine, on écrit sa racine carrée : $\\sqrt{k^2} = k$.' }, { a: P(p - g * r), m: 'Les deux racines sont bien simplifiées. Relis le signe entre les deux.' }, { a: P(p * r), m: 'Tu as multiplié les deux coefficients. Ici, on ajoute ou on retranche, comme dans $3x + 2x$.' }, { a: `√${R[0] + g * R[1]}`, m: 'Tu as réuni les deux nombres sous une seule racine. La racine d\'une somme n\'est pas la somme des racines.' }]).concat(q.options ? [{ a: /./, m: 'Compare une valeur approchée de $B$ et une de ce choix. Puis reprends : on simplifie chaque racine avant de réduire.' }] : []);
        }
        case 'Trouver l\'erreur : nombre rationnel ou décimal': case 'Trouver l\'erreur : carré d\'un nombre impair':
          return [{ a: ['1', '2', '3', '4', '5'], m: 'On cherche la première ligne fausse. Reprends depuis le début et contrôle chaque égalité : ses deux membres sont-ils exactement égaux ?' }];
        case 'Convertir une vitesse': {
          const [x] = N, ms = /en m\/s/.test(s);
          return [{ a: d(ms ? x * 3.6 : x / 3.6, 2), m: 'Le nombre $3{,}6$ est le bon, mais pas l\'opération. En une heure, on parcourt beaucoup plus de mètres qu\'en une seconde.' }, { a: [ms ? x * 1000 / 60 : x * 60 / 1000, ms ? x / 60 : x * 60].map((v) => d(v, 2)), m: 'Une heure compte $60 \\times 60 = 3\\,600$ secondes, et non $60$.' }];
        }
        case 'Problème de conversion':
          if (/roule/.test(s)) { const [v, t] = N; return [{ a: d(v * t), m: 'Tu as multiplié des km/h par des secondes. Convertis d\'abord la vitesse en m/s.' }, { a: d(v / 3.6, 2), m: 'C\'est la vitesse en m/s. Il reste à trouver la distance parcourue.' }]; }
          return [{ a: d(N[0] * N[1] * N[2]), m: 'C\'est le volume en cm³. Il reste à le convertir en litres.' }, { a: [10, 100, 1e4, 1e6].map((k) => d(N[0] * N[1] * N[2] / k)), m: 'Le volume est juste, mais pas la conversion : un litre est un cube de $10$ cm d\'arête.' }];
        case 'Négation d\'une proposition': {
          const mot = / et \$/.test(s) ? ' et ' : / ou \$/.test(s) ? ' ou ' : '';
          if (mot) return [...faux.filter((t) => t.includes(mot)).map((t) => ({ a: t, m: 'Regarde le mot qui relie les deux inégalités : dans une négation, « et » et « ou » s\'échangent.' })), { a: /./, m: 'Prends la négation de chaque inégalité séparément : le contraire de $<$ est $\\geqslant$, celui de $\\leqslant$ est $>$.' }];
          return [{ a: /=/, m: 'Une proposition et sa négation se partagent tous les réels. Une seule valeur de $x$ ne suffit pas.' }, ...faux.filter((t) => nums(t)[0] !== N[0]).map((t) => ({ a: t, m: 'Prendre la négation change le symbole, pas le nombre.' })), { a: /./, m: `Essaie $x = ${N[0]}$ : la proposition et sa négation ne peuvent être ni vraies ensemble, ni fausses ensemble.` }];
        }
        case 'Écriture décimale d\'un nombre décimal': {
          const [[n, e]] = o.fractions(s), x = n / e;
          return [{ a: `${n},${e}`, m: 'Le trait de fraction n\'est pas une virgule : c\'est une division.' }, { a: d(e / n, 3), m: `Tu as divisé $${e}$ par $${n}$. Le numérateur est divisé par le dénominateur.` }, { a: [1, 2].map((k) => d(Math.floor(x * 10 ** k) / 10 ** k)), m: 'Ta division est bien commencée, mais il reste des chiffres : on demande l\'écriture exacte.' }];
        }
        case 'Carré d\'un nombre impair': {
          const n = Number(s.match(/n = (\d+)\$/)[1]), k = (n - 1) / 2;
          return [{ a: String(k), m: 'C\'est la valeur de $k$. Il reste à calculer $m = 2k^2 + 2k$.' }, { a: String(2 * k * k + k), m: 'As-tu oublié un facteur $2$ ? $m = 2k^2 + 2k$ : les deux termes ont le facteur $2$.' }, { a: String(2 * k * k), m: 'C\'est seulement $2k^2$. Il reste à ajouter $2k$.' }, { a: [String(n * n), String(n * n - 1)], m: 'On demande $m$, avec $n^2 = 2m + 1$ : il reste une opération à faire.' }];
        }
        case 'Cardinal d\'une intersection': case 'Cardinal d\'une réunion': {
          const [, M, a, b] = s.match(/à \$(\d+)\$.*multiples de \$(\d+)\$.*multiples de \$(\d+)\$/).map(Number), ppcm = a * b / pgcd(a, b), [x, y, i] = [a, b, ppcm].map((k) => Math.floor(M / k));
          if (/réunion/.test(q.title)) return [{ a: String(x + y), m: 'Les multiples communs aux deux nombres sont comptés deux fois : il faut les retirer une fois.' }, { a: String(i), m: 'C\'est le cardinal de $A \\cap B$. Pour une réunion, on compte les éléments de l\'un **ou** de l\'autre.' }, { a: [x + y - 2 * i].filter((z) => z !== x && z !== y).map(String), m: 'Tu as retiré les éléments communs deux fois. Ils appartiennent à la réunion : on les compte une fois.' }, { a: [String(x), String(y)], m: 'Tu n\'as compté les éléments que d\'un des deux ensembles.' }].filter((z) => z.a.length);
          return [{ a: String(x + y - i), m: 'C\'est le cardinal de $A \\cup B$. Pour une intersection, on compte les éléments qui sont dans $A$ **et** dans $B$.' }, { a: String(x + y), m: 'Tu as additionné les deux cardinaux. On cherche les éléments communs.' }, { a: [String(x), String(y)], m: 'C\'est le nombre d\'éléments d\'un seul des deux ensembles.' }, { a: String(Math.floor(M / (a * b))), m: `Tu as compté les multiples de $${a * b}$. Existe-t-il un multiple commun plus petit ?` }];
        }
        case 'Réciproque d\'une implication':
          return [{ a: /n'a pas/, m: 'La réciproque échange les deux parties de la phrase, sans prendre leur négation.' }, { a: /./, m: 'L\'échange est bien fait. Pour savoir si la phrase est vraie, cherche un cas qui vérifie la condition mais pas la conclusion.' }];
        case 'Fraction irréductible': {
          const [[n, e]] = o.fractions(s);
          return [{ a: o.fraction(e, n), m: 'Tu as échangé le numérateur et le dénominateur.' }, { a: o.fraction(n - e, e), m: 'Pour simplifier, on divise le numérateur et le dénominateur par un même nombre. On ne soustrait pas.' }, ...faux.map((x) => { const [[u, v]] = o.fractions(x); return { a: x, m: u * e === v * n ? 'Cette fraction est bien égale à celle de l\'énoncé, mais on peut encore la simplifier.' : 'Compare les produits en croix : cette fraction n\'est pas égale à celle de l\'énoncé.' }; })];
        }
        case 'Décomposition en facteurs premiers':
          return q.options ? [{ a: /./, m: 'Calcule ce produit : retrouves-tu le nombre de l\'énoncé ?' }] : [];
        case 'Plus petit contre-exemple': {
          const [a, b] = nums(s.match(/nombre \$([^$]*)\$/)[1]), r = Number(q.answer), pr = (x) => { for (let k = 2; k * k <= x; k++) if (x % k === 0) return false; return x > 1; }, I = Array.from({ length: 41 }, (_, i) => i);
          return [{ a: I.filter((i) => pr(a * i + b)).map(String), m: 'Pour cette valeur de $n$, le nombre obtenu est premier : ce n\'est pas un contre-exemple.' }, { a: I.filter((i) => i > r && !pr(a * i + b)).map(String), m: 'C\'est bien un contre-exemple, mais ce n\'est pas le plus petit.' }];
        }
        case 'Un quotient qui n\'est pas décimal':
          return [{ a: /impair/, m: 'Essaie quelques valeurs : la parité de ces deux nombres dépend de $a$ et de $n$.' }, { a: /nul/, m: 'Rien n\'oblige $a$ à être nul : si $a = 0$, la fraction serait nulle.' }, { a: /toujours/, m: 'Essaie $10$ ou $100$ : applique le critère de divisibilité, avec la somme des chiffres.' }, { a: /négatif/, m: '$n$ est un entier naturel par hypothèse. L\'impossibilité vient des deux membres de l\'égalité.' },
            { a: /a ?\\times 10/, m: 'Simplifie chaque membre séparément : $10^n$ disparaît du côté où il est au dénominateur.' }, { a: /10\^n ?= ?a$/, m: 'Multiplie bien les **deux** membres, puis simplifie chacun d\'eux. Où passe le dénominateur de la fraction ?' }];
        case 'Somme de multiples': {
          const M = nums(s.split('.')[0]), a = M.pop(), t = M.reduce((x, y) => x + y, 0);
          return [{ a: String(t), m: 'C\'est la somme. On demande $K$ : combien de fois le multiple commun y est-il contenu ?' }, { a: String(a * t), m: 'Tu as multiplié la somme. Pour trouver $K$, on divise.' }, { a: M.map((x) => String((t - x) / a)), m: 'As-tu oublié l\'un des nombres de la somme ?' }];
        }
        case 'Problème de partage (plus grand diviseur commun)': {
          const [a, b] = N, g = pgcd(a, b);
          return uniques([{ a: Array.from({ length: g }, (_, i) => i + 1).filter((k) => k > 1 && k < g && g % k === 0).map(String), m: 'Ce partage est possible sans reste, mais on peut en faire davantage.' }, { a: String((a + b) / g), m: 'C\'est le nombre d\'objets réunis à chaque fois. La question porte sur le nombre de parts identiques.' }, { a: [String(a / g), String(b / g)], m: 'C\'est le nombre d\'objets d\'une seule sorte dans chaque part. Relis la question.' }]);
        }
        case 'Irrationalité de $\\sqrt{2}$': case 'Irrationalité et parité': case 'Irrationalité de $\\sqrt{3}$':
          return [{ a: /tous deux pairs/, m: 'C\'est ce qu\'on trouvera à la fin. Au départ, on choisit une fraction qu\'on ne peut plus simplifier.' }, { a: /n'est pas le quotient/, m: 'C\'est ce qu\'on veut démontrer. Pour raisonner par l\'absurde, on suppose le contraire.' }, { a: /exactement/, m: 'Une valeur approchée ne sert à rien ici : $1{,}414^2$ ne vaut pas exactement $2$.' }, { a: /réel positif/, m: 'C\'est vrai, mais cela ne contredit pas ce qu\'on veut démontrer.' },
            { a: /n'est jamais pair/, m: 'Un nombre de la forme $2 \\times$ (entier) est toujours pair. Cette égalité, seule, ne contredit rien.' }, { a: /multiple de 4/, m: 'Essaie $p = 6$ : son carré est pair, et pourtant $6$ n\'est pas un multiple de $4$.' }, { a: /p = 2q|a = 3b/, m: 'Le carré ne se « retire » pas ainsi : il faudrait aussi prendre la racine carrée du coefficient.' }, { a: /[Tt]out carré/, m: 'Teste cette phrase sur de petits carrés : $1$, $4$, $25$, $49$. Elle est fausse.' }, { a: /ne peut rien|recommence/, m: 'On peut conclure. Relis l\'égalité obtenue et l\'hypothèse de départ : la fraction est irréductible.' }, { a: /3\(/, m: 'Développe le carré avec soin, puis compare terme à terme avec ce choix.' }, { a: /est un multiple de 3/, m: '$\\sqrt{3}$ est compris entre $1$ et $2$ : ce n\'est même pas un entier.' }, { a: /impair/, m: 'Relis la parité de chaque nombre : un nombre de la forme $2 \\times$ (entier) est pair.' },
            { a: /sont égaux/, m: 'Deux nombres pairs, ou multiples d\'un même nombre, ne sont pas forcément égaux.' }, { a: /est nul|est premier/, m: 'Rien dans la démonstration ne permet de le dire. Reviens à l\'hypothèse faite sur la fraction.' }, { a: /divise \$?b\^2/, m: 'L\'égalité donne une information sur $a^2$, pas sur $b^2$. Reprends-la dans l\'autre sens.' }, { a: /toujours un multiple/, m: 'Essaie avec $5$ ou $7$ : ce n\'est pas vrai.' }, { a: /=/, m: 'Refais la substitution : le carré porte sur tout le produit, coefficient compris. Simplifie ensuite les deux membres par le même nombre.' }];
        case 'Produit de deux entiers impairs': case 'Somme de deux entiers impairs': {
          const [x, y] = nums(s.split('Pour ')[1]), a = (x - 1) / 2, b = (y - 1) / 2;
          if (/Produit/.test(q.title)) return [{ a: [String(x * y), String(x * y - 1)], m: 'On demande $K$, avec $n \\times n\' = 2K + 1$ : il reste une opération à faire.' }, { a: String(a * b + a + b), m: 'As-tu oublié un facteur $2$ ? $K = 2kk\' + k + k\'$.' }, { a: String(2 * a * b), m: 'C\'est seulement $2kk\'$. Il reste à ajouter $k$ et $k\'$.' }];
          return [{ a: String(x + y), m: 'C\'est la somme. On demande $K$, avec $a + b = 2K$.' }, { a: String(a + b), m: 'C\'est $k + k\'$. Relis l\'expression de $K$ : il manque un terme.' }];
        }
        case 'Caractérisation des nombres décimaux': case 'Nombres décimaux et fractions': {
          const non = /n'est PAS/.test(s);
          return [{ a: /./, m: non ? 'Décompose ce dénominateur : il n\'a que les facteurs premiers $2$ et $5$. Cette fraction est donc décimale.' : 'Décompose ce dénominateur : il a un facteur premier autre que $2$ et $5$. La division ne s\'arrête jamais.' }];
        }
        case 'Contraposée d\'une implication': {
          const [, P, Q] = s.match(/« si (.*), alors (.*) »/), lu = (t) => t.match(/^Si (.*), alors (.*)\.$/);
          return faux.map((t) => { const [, u, v] = lu(t); return { a: t, m: u === Q && v === P ? 'C\'est la réciproque : les deux parties sont échangées, mais sans leur négation.' : u === P ? 'Cette phrase garde l\'ordre de départ. Dans la contraposée, on échange les deux parties.' : v === P ? 'La première partie est bien niée. Il faut aussi prendre la négation de la seconde.' : 'Les deux négations sont là, mais il faut aussi échanger les deux parties.' }; });
        }
        case 'Rédiger une démonstration sur les multiples':
          return [{ a: /exemple/, m: 'Un exemple ne démontre rien : il reste une infinité d\'autres cas.' }, { a: /parce que/, m: 'Cette phrase répète la propriété sans la démontrer. Il faut partir de la définition d\'un multiple.' }, { a: /avec \$?k\$? entier/, m: 'Avec une seule lettre, les deux multiples sont égaux. On ne traite pas tous les cas.' }, { a: /./, m: 'Vérifie le calcul en développant la dernière expression : retrouve-t-on bien celle de départ ?' }];
        case 'Rédiger une démonstration sur le carré d\'un impair':
          return [{ a: /exemple/, m: 'Un exemple ne démontre rien : il reste une infinité d\'autres nombres impairs.' }, { a: /On sait que si \$?n\^2\$? est impair/, m: 'Cette phrase part de $n^2$ impair : c\'est la réciproque de la propriété. Ici, on doit partir de $n$ impair.' }, { a: /On sait que/, m: 'Cette phrase est la contraposée de la propriété. On ne peut pas s\'en servir pour la démontrer.' }, { a: /pair, donc/, m: 'Un nombre pair n\'est pas toujours un multiple de $4$ : essaie avec $6$ ou $10$.' }, { a: /n = 2k\$?,/, m: 'Un nombre de la forme $2k$ est pair. Comment s\'écrit un nombre impair ?' }, { a: /./, m: 'Développe le carré avec soin : une identité remarquable a trois termes. N\'en manque-t-il pas un ?' }];
        case 'Simplification de racines carrées':
          return [{ a: '$3\\sqrt{12}$', m: 'C\'est égal, mais $12$ contient encore le carré parfait $4$ : on peut simplifier davantage.' }, { a: /18/, m: 'Le carré parfait $36$ sort de la racine en devenant $\\sqrt{36}$. Combien vaut ce nombre ?' }, { a: /36/, m: 'Le carré parfait est bien repéré, mais il sort de la racine en perdant son carré.' }];
        default: return [];
      }
    },

    familles_2N1() {
      return {
        1: [
          () => { // un nombre mal placé dans le schéma des ensembles
            const [vrai, mis] = pick([[0, 4], [0, 3], [0, 2], [1, 4], [1, 3], [2, 3], [3, 2], [4, 3], [4, 2], [1, 0], [3, 4]]), J = [0, 1, 2, 3, 4].map((k) => NOMBRES[k]());
            const intrus = cherche(NOMBRES[vrai], (x) => !J.some((y) => y[0].replace(/^-/, '') === x[0].replace(/^-/, ''))), contenu = J.map((x) => [x[0]]);
            contenu[mis] = [intrus[0]];
            const autres = melange(J.filter((_, k) => k !== mis));
            return qcm({
              title: 'L\'intrus du schéma des ensembles', skill: 'Classer un nombre dans le plus petit ensemble qui le contient',
              statement: `Chaque nombre doit être écrit dans le plus petit ensemble qui le contient.${cadres(contenu)}Un seul nombre est mal placé. Lequel ?`,
              bon: `$${intrus[1]}$`, faux: autres.map((x) => [`$${x[1]}$`, `Ce nombre est bien placé : ${x[2]}.`]),
              hint1: 'Simplifie chaque nombre, puis cherche le plus petit ensemble qui le contient.', hint2: 'Une racine carrée peut être un entier. Une fraction peut être un entier ou un décimal.',
              solution: `L'intrus est $${intrus[1]}$. En effet, ${intrus[2]}.\n\nSon plus petit ensemble est ${BB(vrai)}, et non ${BB(mis)}.`
            });
          },
          () => { // abscisse irrationnelle lue entre deux graduations
            const k = rnd(2, 6), M = Array.from({ length: 2 * k }, (_, i) => k * k + 1 + i), dix = (n) => Math.floor(Math.sqrt(n) * 10), m = cherche(() => pick(M), (n) => Math.abs(Math.sqrt(n) * 10 - Math.round(Math.sqrt(n) * 10)) > 0.12), x = Math.sqrt(m), a = Math.floor(x * 10) / 10, b = Math.round(a * 10 + 1) / 10;
            const voisins = melange(M.filter((n) => dix(n) !== dix(m))).slice(0, 2), t = Math.abs(x - a) < 0.05 ? a : b;
            const piege = [`$\\sqrt{${nb(t)}}$`, `Le point est près de $${nb(t)}$, mais son abscisse n'est pas la racine carrée de $${nb(t)}$. Compare plutôt des carrés.`];
            return qcm({
              title: 'Un réel sur une droite graduée', skill: 'Reconnaître un irrationnel par un encadrement',
              statement: `Le point $A$ a pour abscisse l'un des nombres proposés.${droite({ min: k, max: k + 1, pas: 0.5, sous: 5, points: [[x, 'A']], dit: `Droite graduée de ${k} à ${k + 1}, de dixième en dixième. Le point A est entre ${txt(a)} et ${txt(b)}.` })}Quelle est l'abscisse de $A$ ?`,
              bon: `$\\sqrt{${m}}$`, faux: [piege, ...voisins.map((n) => [`$\\sqrt{${n}}$`, `Lis les deux graduations qui entourent $A$ et calcule leurs carrés : $${n}$ n'est pas entre ces deux carrés.`])],
              hint1: 'Entre quelles graduations se trouve $A$ ? Calcule le carré de ces deux nombres.', hint2: `$${nb(a)}^2 = ${nb(Math.round(a * a * 100) / 100)}$ et $${nb(b)}^2 = ${nb(Math.round(b * b * 100) / 100)}$.`,
              solution: `Une petite graduation vaut $0{,}1$ : l'abscisse de $A$ est comprise entre $${nb(a)}$ et $${nb(b)}$.\n\nOr $${nb(a)}^2 = ${nb(Math.round(a * a * 100) / 100)}$ et $${nb(b)}^2 = ${nb(Math.round(b * b * 100) / 100)}$. Le nombre $${m}$ est entre ces deux carrés, donc $${nb(a)} < \\sqrt{${m}} < ${nb(b)}$ : l'abscisse de $A$ est $\\sqrt{${m}}$.`
            });
          },
          () => { // cardinaux lus sur un diagramme
            const v = rnd(0, 4), CLES = [['deux', 'sauf', 'i', 'tout'], ['u', 'sauf', 'A', 'tout'], ['seul', 'u', 'i', 'nonA'], ['b', 'h', 'A', 'seul', 'tout'], ['u', 'nonA', 'i', 'tout']][v];
            const [a, c, b, h] = cherche(() => [rnd(2, 4), rnd(1, 3), rnd(2, 4), rnd(1, 4)], ([x, y, z, t]) => { const V = { u: x + y + z, i: y, sauf: x + z, deux: x + 2 * y + z, seul: x, A: x + y, b: z, h: t, nonA: z + t, tout: x + y + z + t }; return new Set([V[['u', 'i', 'A', 'nonA', 'h'][v]], ...CLES.map((k) => V[k])]).size === CLES.length + 1; });
            const E = melange(Array.from({ length: a + b + c + h }, (_, i) => i + 1)), zone = [E.slice(0, a), E.slice(a, a + c), E.slice(a + c, a + b + c), E.slice(a + b + c)].map((l) => l.sort((x, y) => x - y));
            const P = [[[62, 80], [96, 62], [96, 100], [78, 118]], [[160, 62], [160, 88], [160, 114]], [[258, 80], [224, 62], [224, 100], [242, 118]], [[26, 150], [296, 150], [26, 46], [296, 46]]];
            const dessin = rect(0, 0, 322, 168, { c: C.gris }) + ellipse(118, 86, 80, 58, { c: C.bleu, fond: C.bleu, f: 0.12 }) + ellipse(202, 86, 80, 58, { c: C.orange, fond: C.orange, f: 0.12 }) + T(16, 20, 'E', { c: C.gris, g: 700 }) + T(58, 32, 'A', { c: C.bleu, g: 700 }) + T(262, 32, 'B', { c: C.orange, g: 700 }) + zone.map((l, i) => l.map((n, j) => T(P[i][j][0], P[i][j][1] + 5, n, { t: 15 })).join('')).join('');
            const dit = `Un cadre E contient deux ovales A et B qui se croisent. Dans A seulement : ${zone[0].join(', ')}. Dans A et dans B : ${zone[1].join(', ')}. Dans B seulement : ${zone[2].join(', ')}. En dehors de A et de B : ${zone[3].join(', ')}.`;
            const [X, r, sens, l] = [['A \\cup B', a + b + c, 'les éléments de $A$ ou de $B$, partie commune comprise', [0, 1, 2]], ['A \\cap B', c, 'les éléments qui sont à la fois dans $A$ et dans $B$', [1]], ['A', a + c, 'tous les éléments de $A$, y compris ceux qui sont aussi dans $B$', [0, 1]], ['\\overline{A}', b + h, 'les éléments de $E$ qui ne sont pas dans $A$', [2, 3]], ['\\overline{A \\cup B}', h, 'les éléments de $E$ qui ne sont ni dans $A$ ni dans $B$', [3]]][v];
            const M = { u: [a + b + c, 'C\'est le cardinal de $A \\cup B$. Relis le symbole.'], i: [c, 'C\'est le nombre d\'éléments de la partie commune, $A \\cap B$. Relis la question.'], sauf: [a + b, 'Tu n\'as pas compté la partie commune : ses éléments sont dans $A$ **et** dans $B$.'], deux: [a + b + 2 * c, 'Les éléments de la partie commune sont comptés deux fois.'], seul: [a, 'Tu as compté les éléments qui sont seulement dans $A$. Ceux de la partie commune sont aussi dans $A$.'], A: [a + c, 'C\'est le cardinal de $A$. La barre désigne les éléments de $E$ qui n\'y sont pas.'], b: [b, 'As-tu regardé en dehors des deux ovales ? Il y a là aussi des éléments de $E$.'], h: [h, 'Les éléments qui sont seulement dans $B$ ne sont pas dans $A$ : il faut aussi les compter.'], nonA: [b + h, 'Tu as compté les éléments qui ne sont pas dans $A$. Certains sont dans $B$.'], tout: [a + b + c + h, 'C\'est le nombre d\'éléments de $E$ en entier.'] };
            return exo({
              title: 'Lire un diagramme d\'ensembles', skill: 'Utiliser la réunion, l\'intersection et le complémentaire',
              statement: `$A$ et $B$ sont deux sous-ensembles de l'ensemble $E$.${fig(dit, dessin)}Déterminer $\\text{Card}(${X})$, le nombre d'éléments de $${X}$.`, answer: String(r),
              hint1: 'Traduis d\'abord le symbole en mots : « et », « ou », « pas dans ».', hint2: `Compte ${sens}.`,
              solution: `$${X}$ contient ${sens}.\n\n$$${X} = \\{${l.flatMap((i) => zone[i]).sort((x, y) => x - y).join(' ; ')}\\}$$\n\nDonc $\\text{Card}(${X}) = ${r}$.`,
              fautes: CLES.map((k) => ({ a: String(M[k][0]), m: k === 'A' && v === 1 ? 'C\'est le cardinal de $A$ entier. Ses éléments sont-ils tous dans $B$ ?' : M[k][1] }))
            });
          }
        ],
        2: [
          () => { // égalités exactes ou approchées
            const [n, e] = pick([[5, 8], [3, 16], [7, 16], [9, 40], [11, 8], [13, 40], [7, 8]]), k = pick([11, 12, 13, 14, 15, 16]), m = pick([2, 3, 5, 6, 7, 10]), [u, w] = pick([[2, 3], [5, 6], [4, 9], [5, 7], [7, 9]]), long = Math.random() < 0.5, p = long ? 9 : 2, ap = (x, j) => nb(Number(x.toFixed(j)));
            const V = [[`$\\dfrac{${n}}{${e}} = ${nb(n / e)}$`, ''], [`$\\sqrt{${nb(k * k / 100)}} = ${nb(k / 10)}$`], [`$(\\sqrt{${m}})^2 = ${m}$`], [`$\\dfrac{${u * 7}}{${w * 7}} = \\dfrac{${u}}{${w}}$`]];
            V[0][1] = `La division s'arrête : $${nb(n / e)} \\times ${e} = ${n}$.`; V[1][1] = `$${nb(k / 10)}$ est positif et $${nb(k / 10)}^2 = ${nb(k * k / 100)}$.`; V[2][1] = 'C\'est la définition de la racine carrée.'; V[3][1] = 'On a divisé le numérateur et le dénominateur par $7$.';
            const F = [[`$\\sqrt{${m}} = ${ap(Math.sqrt(m), p)}$`, `$\\sqrt{${m}}$ est irrationnel : aucune écriture décimale qui s'arrête ne lui est égale.`], [`$\\dfrac{${u}}{${w}} = ${ap(u / w, p)}$`, `La division de $${u}$ par $${w}$ ne s'arrête pas : le nombre décimal est une valeur approchée.`], [`$\\pi = ${pick(['3{,}14', '3{,}1416', '\\dfrac{22}{7}'])}$`, '$\\pi$ est irrationnel : il n\'est égal à aucun nombre décimal, ni à aucune fraction.']];
            const j = rnd(1, 3), P = [...tire(V, 4 - j), ...tire(F, j)].map(([t, pq], i) => ({ t, v: i < 4 - j, p: pq }));
            return multi({ titre: 'Valeur exacte ou valeur approchée', competence: 'Distinguer une égalité d\'une valeur approchée', sujet: 'Certaines de ces écritures sont fausses : il faudrait remplacer « $=$ » par « $\\approx$ ».', question: 'Quelles égalités sont exactes ?', propositions: P, indice: 'Un nombre irrationnel peut-il être égal à un nombre décimal ? Et une fraction ?', indice2: 'Pour contrôler une fraction, multiplie le nombre décimal par le dénominateur. Pour une racine carrée, élève au carré.' });
          },
          () => { // lire une fonction Python
            const p = pick(PROGS)();
            return exo({
              title: 'Lire une fonction Python sur les multiples', skill: 'Comprendre un algorithme sur les multiples et les diviseurs',
              statement: `Voici une fonction Python. On rappelle que \`a % b\` est le reste et \`a // b\` le quotient de la division euclidienne de \`a\` par \`b\`.${programme(p.code, 'python')}Quelle valeur l'appel \`${p.appel}\` renvoie-t-il ?`, answer: String(p.r), hint1: p.h1, hint2: p.h2, solution: p.s, fautes: p.f
            });
          },
          () => { // encadrement d'une racine carrée lu dans un tableau de carrés
            const n = cherche(() => rnd(6, 95), (x) => { const r = Math.sqrt(x) * 10 % 10; return !carre(x) && r > 1 && r < 9; }), a = Math.floor(Math.sqrt(n) * 10), k0 = a - rnd(0, 3), I = [0, 1, 2, 3, 4].map((i) => k0 + i), cc = (k) => nb(Math.round(k * k) / 100);
            const [quoi, u] = pick([['Un potager carré', 'm'], ['Un carreau carré', 'cm'], ...(n > 40 ? [['Un tapis carré', 'dm'], ['Une cour carrée', 'm']] : [])]);
            return exo({
              title: 'Encadrer une racine carrée avec un tableau', skill: 'Encadrer un réel par deux décimaux d\'amplitude donnée',
              statement: `${quoi} a une aire de $${n}$ ${u}². On cherche la longueur $c$ de son côté, en ${u}.${tableau([['$x$', '$x^2$'], ...I.map((k) => [`$${nb(k / 10)}$`, `$${cc(k)}$`])])}Le nombre $a$ a un seul chiffre après la virgule et $a \\leqslant c < a + 0{,}1$. Combien vaut $a$ ?`, answer: txt(a / 10),
              hint1: `Quelle égalité relie $c$ et $${n}$ ?`, hint2: `Entre quels carrés du tableau se trouve $${n}$ ?`,
              solution: `Le côté vérifie $c^2 = ${n}$, donc $c = \\sqrt{${n}}$.\n\nDans le tableau, $${cc(a)} \\leqslant ${n} < ${cc(a + 1)}$. Des nombres positifs sont rangés comme leurs carrés, donc $${nb(a / 10)} \\leqslant \\sqrt{${n}} < ${nb((a + 1) / 10)}$ et $a = ${nb(a / 10)}$.`,
              fautes: [{ a: txt((a + 1) / 10), m: `Le carré de ce nombre dépasse déjà $${n}$. Or $a$ ne doit pas dépasser $c$.` }, { a: I.filter((k) => k !== a && k !== a + 1).map((k) => txt(k / 10)), m: `Compare $${n}$ aux nombres de la colonne $x^2$ : entre lesquels se trouve-t-il ?` }, { a: [cc(a), cc(a + 1)].map((x) => x.replace('{,}', ',')), m: 'Ce nombre est une aire, lue dans la colonne $x^2$. On cherche une longueur.' }, { a: txt(n / 4), m: 'Tu as divisé l\'aire par $4$. L\'aire d\'un carré est le carré de son côté.' }]
            });
          }
        ],
        3: [
          () => { // démontrer qu'une somme est un multiple
            const [nom, T0, c, k, f] = SOMMES(), i = c / f, j = k / f, dev = `${c}n + ${k}`, fac = `${f}(${i === 1 ? '' : i}n + ${j})`;
            return exo({
              title: 'Un multiple caché dans une somme', skill: 'Démontrer avec le calcul littéral et les multiples',
              statement: `Soit $n$ un entier. On additionne ${nom} : ${T0.map((t) => `$${t}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nÉcrire la somme sous la forme d'un produit, avec le plus grand nombre entier possible en facteur.`, answer: COD(fac), answerType: 'factorisation', placeholder: 'Par exemple 7(n+3)',
              hint1: 'Réduis d\'abord la somme : regroupe les termes en $n$, puis les nombres.', hint2: `La somme réduite est $${dev}$. ${c === k ? 'Quel facteur commun vois-tu ?' : `Par quel nombre peut-on diviser à la fois $${c}$ et $${k}$ ?`}`,
              solution: `La somme réduite est $${dev}$.\n\n${c === k ? `Les deux termes ont $${f}$ en facteur :` : `Le plus grand diviseur commun de $${c}$ et $${k}$ est $${f}$ :`}\n$$${dev} = ${fac}$$\n\nComme $${i === 1 ? '' : i}n + ${j}$ est un entier, cette somme est toujours un multiple de $${f}$.`,
              fautes: [...(k !== j ? [{ a: `${f}(${i === 1 ? '' : i}n+${k})`, m: `Développe ton résultat : le nombre $${k}$ doit lui aussi être divisé par le facteur.` }] : []), { a: `${c}n`, m: 'Tu as additionné les termes en $n$, mais les nombres ont disparu.' }, { a: `${c + k}n`, m: `$${c}n$ et $${k}$ ne s'additionnent pas : l'un contient $n$, l'autre non.` }]
            });
          },
          () => { // deux carrés d'aires connues
            const e = pick([2, 3, 5, 6, 7]), [a, b] = cherche(() => [rnd(2, 5), rnd(2, 5)], ([x, y]) => x !== y && Math.max(x, y) / Math.min(x, y) <= 2.1), [A, B] = [a * a * e, b * b * e], som = Math.random() < 0.6, r = som ? a + b : Math.abs(a - b), g = Math.max(a, b), u = Math.min(270 / (a + b), 34);
            const x1 = a * u, x2 = (a + b) * u, y0 = g * u, petit = Math.min(a, b);
            const s = rect(0, y0 - a * u, a * u, a * u, { fond: C.bleu, f: 0.14, c: C.bleu }) + rect(x1, y0 - b * u, b * u, b * u, { fond: C.orange, f: 0.14, c: C.orange }) + T(a * u / 2, y0 - a * u / 2 + 5, `${A} cm²`, { t: 13 }) + T(x1 + b * u / 2, y0 - b * u / 2 + 5, `${B} cm²`, { t: 13 })
              + (som ? point([0, y0]) + point([x2, y0]) + T(-2, y0 + 20, 'M', { g: 700 }) + T(x2 + 2, y0 + 20, 'P', { g: 700 }) + L(10, y0 + 15, x2 - 10, y0 + 15, { c: C.rouge, w: 1.6, d: '5 4' })
                : point([x1, y0 - petit * u]) + point([x1, y0 - g * u]) + T(x1, y0 - g * u - 9, 'P', { g: 700 }) + T(x1 + (a > b ? 14 : -14), y0 - petit * u - 7, 'M', { g: 700 }) + L(x1, y0 - petit * u, x1, y0 - g * u, { c: C.rouge, w: 3 }));
            const dit = `Deux carrés posés côte à côte sur une même ligne. Aire du carré de gauche : ${A} cm². Aire du carré de droite : ${B} cm². ${som ? 'M est le coin en bas à gauche du premier carré, P le coin en bas à droite du second : le segment MP longe les deux carrés.' : 'M est un sommet du petit carré, P un sommet du grand, juste au-dessus sur la même verticale : MP est la hauteur dont le grand carré dépasse le petit.'}`;
            const op = som ? '+' : '-', [U, V, ku, kv] = som ? [A, B, a, b] : [g * g * e, petit * petit * e, g, petit], P = (k) => rac(k, e);
            return exo({
              title: 'Deux carrés côte à côte', skill: 'Réduire une somme de racines carrées dans un problème',
              statement: `Les aires de ces deux carrés sont écrites à l'intérieur.${fig(dit, s)}Quelle est la longueur exacte $MP$, en cm ?\n\n*Donner la forme $a\\sqrt{b}$ la plus simple, par exemple 4√11.*`, answer: P(r),
              hint1: 'Comment trouve-t-on le côté d\'un carré quand on connaît son aire ?', hint2: `$MP = \\sqrt{${U}} ${op} \\sqrt{${V}}$ : simplifie chaque racine avant de réduire.`,
              solution: `Le côté d'un carré est la racine carrée de son aire : les côtés mesurent $\\sqrt{${A}}$ cm et $\\sqrt{${B}}$ cm.\n\n$$\\begin{aligned} MP &= \\sqrt{${U}} ${op} \\sqrt{${V}} \\\\ &= ${racT(ku, e)} ${op} ${racT(kv, e)} \\\\ &= ${racT(r, e)} \\end{aligned}$$\n\nLa longueur $MP$ est $${racT(r, e)}$ cm.`,
              fautes: uniques([{ a: [`√${U + (som ? V : -V)}`, d2(U + (som ? V : -V))], m: `Tu as ${som ? 'additionné' : 'soustrait'} les aires sous une seule racine. On calcule d'abord chaque côté, car $\\sqrt{a ${op} b}$ n'est pas égal à $\\sqrt{a} ${op} \\sqrt{b}$.` }, { a: P(ku * ku + (som ? 1 : -1) * kv * kv), m: !som && ku - kv === 1 ? 'Contrôle deux choses : $\\sqrt{k^2} = k$ quand un carré parfait sort de la racine, puis l\'opération à faire entre les deux côtés.' : 'Les carrés parfaits sont bien trouvés, mais ils sortent de la racine en perdant leur carré.' }, { a: String(U + (som ? V : -V)), m: 'Tu as calculé avec les aires, en cm². On demande une longueur.' }, { a: P(som ? Math.abs(a - b) : a + b), m: 'Les deux racines sont bien simplifiées. Regarde sur la figure s\'il faut ajouter ou retrancher les côtés.' }, { a: P(a * b), m: 'Tu as multiplié les coefficients. On réduit comme avec des $x$ : seuls les coefficients s\'ajoutent ou se retranchent.' }])
            });
            function d2(x) { const [k, m] = (() => { let z = 1; for (let i = 2; i * i <= x; i++) if (x % (i * i) === 0) z = i; return [z, x / (z * z)]; })(); return m === 1 ? String(k) : rac(k, m); }
          },
          () => { // stabilité des ensembles
            const V = [['La somme de deux nombres décimaux est toujours un nombre décimal.', 'On les écrit avec le même dénominateur $10^n$ : la somme est encore de la forme $\\dfrac{a}{10^n}$.'], ['Le produit de deux nombres rationnels est toujours un nombre rationnel.', '$\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{ac}{bd}$ est un quotient de deux entiers.'], ['La différence de deux entiers relatifs est toujours un entier relatif.', 'Soustraire un entier, c\'est ajouter son opposé, qui est aussi un entier.'], ['La somme d\'un nombre rationnel et d\'un nombre irrationnel est toujours un nombre irrationnel.', 'Sinon, l\'irrationnel serait la différence de deux rationnels, donc un rationnel.'], ['L\'inverse d\'un nombre rationnel non nul est toujours un nombre rationnel.', 'L\'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$, encore un quotient de deux entiers.']];
            const F = [pick([['Le quotient de deux entiers non nuls est toujours un nombre décimal.', 'Contre-exemple : $\\dfrac{5}{6} = 0{,}8333\\ldots$'], ['L\'inverse d\'un nombre décimal non nul est toujours un nombre décimal.', 'Contre-exemple : $3$ est décimal, mais son inverse $\\dfrac{1}{3}$ ne l\'est pas.']]), ['La différence de deux entiers naturels est toujours un entier naturel.', 'Contre-exemple : $2 - 5 = -3$.'], pick([['Le produit de deux nombres irrationnels est toujours un nombre irrationnel.', 'Contre-exemple : $\\sqrt{2} \\times \\sqrt{8} = \\sqrt{16} = 4$.'], ['Le carré d\'un nombre irrationnel est toujours un nombre irrationnel.', 'Contre-exemple : $(\\sqrt{5})^2 = 5$.']]), ['La moyenne de deux nombres entiers est toujours un nombre entier.', 'Contre-exemple : la moyenne de $1$ et de $2$ est $1{,}5$.'], ['La racine carrée d\'un entier naturel est toujours un nombre irrationnel.', 'Contre-exemple : $\\sqrt{9} = 3$.']];
            const j = rnd(1, 3), P = [...tire(V, 4 - j), ...tire(F, j)].map(([t, p], i) => ({ t, v: i < 4 - j, p }));
            return multi({ titre: 'Rester dans le même ensemble', competence: 'Démontrer une propriété ou trouver un contre-exemple', sujet: 'Une affirmation avec « toujours » est vraie si elle est vraie dans **tous** les cas.', question: 'Quelles affirmations sont vraies ?', propositions: P, indice: 'Cherche un contre-exemple avec des nombres simples. Si tu n\'en trouves pas, essaie de démontrer.', indice2: 'Pense aux nombres négatifs, à $\\dfrac{1}{3}$ et aux racines carrées comme $\\sqrt{2}$, $\\sqrt{4}$ ou $\\sqrt{8}$.' });
          },
          () => { // boucle de balayage
            const v = rnd(0, 2), e = v === 2 ? 3 : 2, [m, n] = v === 2 ? cherche(() => { const x = rnd(3, 9); return [x, x ** 3 + rnd(5, 3 * x * x - 5)]; }, () => true) : cherche(() => { const x = rnd(12, 45); return [x, x * x + rnd(4, 2 * x - 4)]; }, () => true);
            const code = v === 1 ? ['k = 0', `while k ** 2 < ${n}:`, '    k = k + 1', 'print(k)'] : ['k = 0', `while (k + 1) ** ${e} <= ${n}:`, '    k = k + 1', 'print(k)'], r = v === 1 ? m + 1 : m, w = (x) => x ** e;
            return exo({
              title: 'Un balayage en Python', skill: 'Lire un encadrement par balayage',
              statement: `Voici un programme Python.${programme(code, 'python')}Quel nombre s'affiche ?`, answer: String(r),
              hint1: 'À quelle condition la boucle s\'arrête-t-elle ? Inutile d\'écrire tous les tours.', hint2: v === 1 ? `Cherche le premier entier dont le carré atteint ou dépasse $${n}$.` : `Cherche le plus grand entier dont le ${e === 2 ? 'carré' : 'cube'} ne dépasse pas $${n}$.`,
              solution: `${v === 1 ? `La boucle continue tant que le carré de \`k\` est strictement plus petit que $${n}$ : elle s'arrête au premier entier qui atteint ou dépasse cette valeur.` : `La boucle avance tant que le ${e === 2 ? 'carré' : 'cube'} de l'entier suivant ne dépasse pas $${n}$ : \`k\` s'arrête juste avant de dépasser.`}\n\n$${m}^${e} = ${nb(w(m))}$ et $${m + 1}^${e} = ${nb(w(m + 1))}$ : le programme affiche $${r}$.${e === 2 ? `\n\nOn en déduit $${m} < \\sqrt{${n}} < ${m + 1}$.` : ''}`,
              fautes: [{ a: String(v === 1 ? m : m + 1), m: v === 1 ? `Avec \`k\` $= ${m}$, la condition est encore vraie : la boucle fait un tour de plus.` : `Pour arriver à cette valeur, il faudrait que son ${e === 2 ? 'carré' : 'cube'} ne dépasse pas $${n}$. Calcule-le.` }, { a: [String(n), String(w(m)), String(w(m + 1))], m: 'Le programme affiche `k`, et non la valeur à laquelle on compare sa puissance.' }, { a: [String(Math.floor(n / e)), String(Math.ceil(n / e))], m: '`**` est une puissance, pas une multiplication.' }]
            });
          }
        ],
        4: [
          () => { // entier caché par quatre conditions, toutes utiles
            const chif = (x) => String(x).split('').reduce((s, c) => s + Number(c), 0);
            const D = cherche(() => {
              const a = pick([7, 8, 9, 11, 12, 13]), b = pick([4, 5, 6, 9, 10]), r = rnd(1, b - 1), lo = pick([100, 200, 300, 400, 500, 600, 700, 800]), hi = lo + 99, s = rnd(5, 17), T3 = pick([['La somme de ses chiffres est $S$.', (x) => chif(x) === s], ['Il est impair.', (x) => x % 2 === 1], ['Il n\'est pas divisible par $3$.', (x) => x % 3 !== 0], ['Il est divisible par $3$.', (x) => x % 3 === 0]]);
              const c = [(x) => x % a === 0, (x) => x % b === r, T3[1]], tous = Array.from({ length: 100 }, (_, i) => lo + i), ok = (l) => tous.filter((x) => l.every((g) => g(x)));
              return { a, b, r, lo, hi, s, t: T3[0].replace('S', s), c, ok, sol: ok(c) };
            }, (x) => x.sol.length === 1 && [0, 1, 2].every((i) => x.ok(x.c.filter((_, j) => j !== i)).length > 1) && x.ok([x.c[0], x.c[1]]).length <= 5);
            const { a, b, r, lo, hi, t, c, ok, sol: [n] } = D, sauf = (i) => ok(c.filter((_, j) => j !== i)).filter((x) => x !== n), deux = ok([c[0], c[1]]);
            return exo({
              title: 'Le nombre du cadenas', skill: 'Combiner des informations sur les multiples et les restes',
              statement: `Le code d'un cadenas est un entier compris entre $${lo}$ et $${hi}$.\n\n- C'est un multiple de $${a}$.\n- Le reste de sa division euclidienne par $${b}$ est $${r}$.\n- ${t}\n\nQuel est ce code ?`, answer: String(n),
              hint1: `Commence par la condition qui laisse le moins de nombres : écris les multiples de $${a}$ à partir de $${Math.ceil(lo / a) * a}$.`, hint2: `Garde ceux qui ont pour reste $${r}$ dans la division par $${b}$${b === 10 ? ' : regarde leur dernier chiffre' : b === 5 ? ' : regarde leur dernier chiffre' : ''}, puis utilise la dernière condition.`,
              solution: `On écrit les multiples de $${a}$ compris entre $${lo}$ et $${hi}$, et on garde ceux dont le reste dans la division par $${b}$ est $${r}$ : ${deux.map((x) => `$${x}$`).join(', ')}.\n\nLa dernière condition n'en laisse qu'un : le code est $${n}$. On vérifie : $${n} = ${a} \\times ${n / a}$ et $${n} = ${b} \\times ${Math.floor(n / b)} + ${r}$.`,
              fautes: [{ a: sauf(2).map(String), m: 'Les deux premières conditions sont vérifiées, mais pas la dernière.' }, { a: sauf(0).map(String), m: `Ce nombre n'est pas un multiple de $${a}$ : pose la division.` }, { a: sauf(1).map(String), m: `Calcule le reste de la division de ce nombre par $${b}$ : ce n'est pas $${r}$.` }].filter((f) => f.a.length)
            });
          },
          () => { // écriture décimale périodique
            const [d, lg] = pick([[7, 6], [7, 6], [13, 6], [37, 3], [27, 3], [41, 5]]), k = cherche(() => rnd(1, d - 1), (x) => pgcd(x, d) === 1), per = String(Math.round(k * (10 ** lg - 1) / d)).padStart(lg, '0'), som = Math.random() < 0.4;
            const s = per.split('').reduce((x, y) => x + Number(y), 0), R = som ? pick([30, 60, 90, 120]) : cherche(() => rnd(40, 400), (x) => { const i = x % lg, z = per[(i + lg - 1) % lg]; return i > 0 && per[i] !== z && per[(i + lg - 2) % lg] !== z; }), t = Math.floor(R / lg), i = R % lg;
            const ec = `0{,}${per.replace(/(...)(?=.)/g, '$1\\,')}\\,${per.replace(/(...)(?=.)/g, '$1\\,')}\\ldots`, deb = `Quand on divise $${k}$ par $${d}$, les mêmes chiffres reviennent sans fin :\n\n$$\\frac{${k}}{${d}} = ${ec}$$\n\n`;
            return exo({
              title: 'Un chiffre très loin après la virgule', skill: 'Utiliser la période d\'un nombre rationnel',
              statement: som ? `${deb}Quelle est la somme des $${R}$ premiers chiffres après la virgule ?` : `${deb}Quel est le $${R}$ᵉ chiffre après la virgule ?`, answer: som ? String(R / lg * s) : per[(i + lg - 1) % lg],
              hint1: 'Quel est le plus petit groupe de chiffres qui se répète ? Combien a-t-il de chiffres ?', hint2: som ? `Combien de groupes de $${lg}$ chiffres y a-t-il dans $${R}$ chiffres ?` : `Le groupe a $${lg}$ chiffres : fais la division euclidienne de $${R}$ par $${lg}$.`,
              solution: som ? `Le groupe $${per}$, de $${lg}$ chiffres, se répète. $${R} \\div ${lg} = ${R / lg}$ : on additionne $${R / lg}$ groupes entiers.\n\nLa somme des chiffres d'un groupe est $${per.split('').filter((x) => x !== '0').join(' + ')} = ${s}$.\n\nLa somme cherchée est $${R / lg} \\times ${s} = ${R / lg * s}$.`
                : `Le groupe $${per}$, de $${lg}$ chiffres, se répète.\n\n$${R} = ${lg} \\times ${t} + ${i}$ : après $${t}$ groupes entiers, il faut encore avancer de $${i}$ ${i > 1 ? 'chiffres' : 'chiffre'}.\n\nLe chiffre cherché est donc à la place $${i}$ dans le groupe : c'est $${per[(i + lg - 1) % lg]}$.`,
              fautes: som ? [{ a: String(s), m: 'C\'est la somme des chiffres d\'un seul groupe. Combien de fois ce groupe apparaît-il ?' }, { a: String(R * s), m: `Tu as multiplié par le nombre de chiffres. Compte plutôt les groupes de $${lg}$ chiffres.` }, { a: String(R / lg), m: 'C\'est le nombre de groupes. Il reste à additionner leurs chiffres.' }]
                : [{ a: String(R), m: 'C\'est le rang du chiffre. On demande le chiffre écrit à cette place.' }, { a: [...new Set(per)].filter((x) => x !== per[(i + lg - 1) % lg]), m: `Ce chiffre est bien dans le groupe, mais pas à la bonne place. Fais la division euclidienne de $${R}$ par la longueur du groupe : que dit le reste ?` }]
            });
          },
          () => { // démonstration par l'absurde à remettre dans l'ordre
            const m = rnd(3, 12, [5]), p = pick([7, 11, 13, 17]), v = rnd(0, 3);
            const [sujet, etapes, retenir] = [
              [`On sait que $\\sqrt{2}$ est irrationnel. On veut démontrer que $N = ${m} + \\sqrt{2}$ est irrationnel aussi.`, [`On suppose que $N$ est égal à un nombre rationnel $r$ : $${m} + \\sqrt{2} = r$.`, `On isole la racine carrée : $\\sqrt{2} = r - ${m}$.`, 'Le membre de droite de cette égalité est la différence de deux rationnels : il est rationnel.', 'Le membre de gauche, $\\sqrt{2}$, est donc rationnel lui aussi.', 'C\'est contraire à ce que l\'on sait : la supposition de départ est fausse.'], 'On se ramène à un résultat déjà démontré, ici l\'irrationalité de $\\sqrt{2}$.'],
              [`On sait que $\\sqrt{2}$ est irrationnel. On veut démontrer que $N = ${m}\\sqrt{2}$ est irrationnel aussi.`, [`On suppose que $N$ est égal à un nombre rationnel $r$ : $${m}\\sqrt{2} = r$.`, `On isole la racine carrée : $\\sqrt{2} = \\dfrac{r}{${m}}$.`, 'Le membre de droite de cette égalité est le quotient de deux rationnels : il est rationnel.', 'Le membre de gauche, $\\sqrt{2}$, est donc rationnel lui aussi.', 'C\'est contraire à ce que l\'on sait : la supposition de départ est fausse.'], 'On se ramène à un résultat déjà démontré, ici l\'irrationalité de $\\sqrt{2}$.'],
              [`On veut démontrer que $\\dfrac{1}{${p}}$ n'est pas un nombre décimal.`, [`On suppose que $\\dfrac{1}{${p}} = \\dfrac{a}{10^n}$, avec $a$ entier et $n$ entier naturel.`, `On multiplie les deux membres par $${p} \\times 10^n$ : $10^n = ${p}a$.`, `D'après cette égalité, $10^n$ est un multiple de $${p}$ : le nombre premier $${p}$ figure donc dans sa décomposition.`, 'Or ce nombre premier n\'y figure pas : cette décomposition ne contient que $2$ et $5$.', `C'est une contradiction : $\\dfrac{1}{${p}}$ n'est pas décimal.`], 'Les seuls facteurs premiers de $10^n$ sont $2$ et $5$ : c\'est ce qui bloque.'],
              ['Soit $n$ un entier dont le carré est pair. On veut démontrer par l\'absurde que $n$ est pair.', ['On suppose que $n$ est impair.', 'Alors il existe un entier $k$ tel que $n = 2k + 1$.', 'On élève cette égalité au carré : $n^2 = 4k^2 + 4k + 1$.', 'On met $2$ en facteur dans les deux premiers termes : $n^2 = 2(2k^2 + 2k) + 1$.', 'Donc $n^2$ est impair, ce qui contredit l\'énoncé : $n$ est pair.'], 'On suppose le contraire de la conclusion, jamais le contraire de l\'énoncé.']
            ][v];
            return ordre({ titre: 'Un raisonnement par l\'absurde à reconstituer', competence: 'Raisonner par l\'absurde', sujet: `${sujet} Les étapes sont mélangées.`, etapes, retenir, redaction: true, indice: 'Un raisonnement par l\'absurde commence par supposer le contraire de ce qu\'on veut démontrer.' });
          }
        ]
      };
    }
  });
})();

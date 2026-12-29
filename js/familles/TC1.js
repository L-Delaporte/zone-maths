/**
 * TC1 (Terminale, maths complémentaires : lois uniformes, géométrique, à densité, exponentielle) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TC1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, fr, frac, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, fig, rect, polygone, ligne, T, L } = G.atelierFigures;
  const NOMBRE = '\n\n*Écrire un entier, un décimal ou une fraction irréductible, par exemple 5/7.*';
  const MILLIEME = '\n\n*Arrondir au millième.*';
  const ar = (x, n = 3) => Math.round(x * 10 ** n + 1e-9) / 10 ** n;
  /** Loin d'une limite d'arrondi à n décimales */
  const net = (x, n) => Math.abs(x * 10 ** n - Math.floor(x * 10 ** n) - 0.5) > 0.05;
  const r6 = (x) => Math.round(x * 1e6) / 1e6;
  /** Nombres d'un texte en LaTeX : 0{,}35 et 10\,000 */
  const N = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, ''));
  const lis = (s, re) => { const m = s.match(re); return m ? m.slice(1).map(N) : []; };
  const CONTRAIRE = 'C\'est la probabilité de l\'événement contraire. Relis l\'événement demandé, puis utilise le fait que les deux probabilités ont pour somme $1$.';
  const TRAVAIL = 'C\'est le résultat annoncé dans le travail, qui contient une erreur. Refais le calcul depuis le début.';

  const LOIS = {
    bin: ['Une loi binomiale', 'Une loi binomiale compte les succès parmi un nombre d\'essais fixé à l\'avance. Ici, que compte ou que mesure $X$ ?'],
    geo: ['Une loi géométrique', 'Une loi géométrique donne le rang du premier succès, quand on répète une épreuve jusqu\'à réussir. Est-ce le cas de $X$ ?'],
    ud: ['Une loi uniforme sur des entiers', 'Cette loi suppose un nombre fini de valeurs entières, toutes équiprobables. Cherche les valeurs que $X$ peut prendre.'],
    uc: ['Une loi uniforme sur un intervalle', 'Cette loi suppose un nombre réel pris au hasard entre deux bornes, sans zone favorisée. Cherche les valeurs que $X$ peut prendre.'],
    exp: ['Une loi exponentielle', 'Une loi exponentielle modélise une durée sans mémoire et sans maximum. Que compte ou que mesure $X$ ?']
  };

  /** Fonction croissante lisse qui passe par les points (0 ; F0), (1 ; F1)… : dérivée continue et positive */
  const lisse = (F) => {
    const n = F.length - 1, d = F.slice(1).map((y, i) => y - F[i]), m = F.map((_, i) => (i === 0 ? d[0] : i === n ? d[n - 1] : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
    return (x) => { const i = Math.min(n - 1, Math.floor(x)), t = x - i; return (2 * t ** 3 - 3 * t * t + 1) * F[i] + (t ** 3 - 2 * t * t + t) * m[i] + (3 * t * t - 2 * t ** 3) * F[i + 1] + (t ** 3 - t * t) * m[i + 1]; };
  };

  /** Deux erreurs peuvent donner le même nombre : seul le premier message est gardé */
  const unique = (l) => {
    const vu = new Set(), val = (a) => { const [n, d = 1] = String(a).replace(',', '.').split('/').map(Number); return Math.round(n / d * 1e6); };
    return l.map((f) => ({ a: [].concat(f.a).filter((a) => !vu.has(val(a)) && vu.add(val(a))), m: f.m })).filter((f) => f.a.length);
  };

  const erreurs = (q, o) => {
    const s = q.statement, lab = (s.match(/aria-label="([^"]*)"/) || [])[1] || '', x = (n, d) => o.fraction(n, d);
    switch (q.title) {
      case 'Loi uniforme sur un intervalle : calculer une probabilité': case 'Densité constante : une probabilité sur une figure': {
        const [a, b] = lis(s, /sur \$\[(\d+) ; (\d+)\]\$/), z = lab ? lis(lab, /sous ce segment entre x = (\d+) et x = (\d+)/) : lis(s, /P\((\d+) \\le X \\le (\d+)\)/), u = lis(s, /P\(X \\le (\d+)\)/), v = lis(s, /P\(X \\ge (\d+)\)/);
        const [c, e] = z.length ? z : u.length ? [a, u[0]] : [v[0], b], l = b - a, w = e - c;
        return [
          { a: x(l - w, l), m: CONTRAIRE },
          { a: String(w), m: lab ? 'C\'est la largeur de la partie coloriée, pas son aire. Il manque la hauteur du rectangle.' : 'C\'est la longueur de l\'intervalle favorable. Une probabilité est le quotient de deux longueurs.' },
          ...(a > 0 ? [{ a: [x(w, b), x(e, b), x(c, b)], m: `Vérifie le dénominateur : la longueur de $[${a} ; ${b}]$ est la différence de ses deux bornes.` }] : []),
          { a: [x(w + 1, l + 1), x(w + 1, l)], m: 'Tu as compté des entiers. Ici, $X$ prend toutes les valeurs de l\'intervalle : ce sont des longueurs que l\'on compare.' }
        ];
      }
      case 'Espérance d\'une loi uniforme discrète': {
        const n = Math.max(...o.nombres(s));
        return [{ a: n / 2, m: 'C\'est le milieu entre $0$ et la plus grande valeur. Or la plus petite valeur est $1$.' }, { a: (n - 1) / 2, m: 'L\'espérance est au milieu entre la plus petite et la plus grande valeur : vérifie l\'opération faite avec $1$.' }, { a: n * (n + 1) / 2, m: 'C\'est la somme de toutes les valeurs. Une moyenne s\'obtient en la divisant par leur nombre.' }, { a: x(1, n), m: 'C\'est la probabilité d\'obtenir un numéro donné. On demande une moyenne des numéros.' }];
      }
      case 'Espérance d\'une loi uniforme sur un intervalle': {
        const [a, b] = lis(s, /sur \$\[(\d+) ; (\d+)\]\$/);
        return [{ a: a ? (b - a) / 2 : b, m: a ? `C'est la moitié de la longueur de l'intervalle. Place-la à partir de la borne $${a}$, et non à partir de $0$.` : 'C\'est la plus grande valeur possible. L\'espérance est une valeur moyenne.' }, { a: a + b, m: 'C\'est la somme des deux bornes. Pour leur moyenne, il reste une division.' }, { a: b - a, m: 'C\'est la longueur de l\'intervalle. L\'espérance est la valeur située en son milieu.' }];
      }
      case 'Espérance d\'une loi exponentielle': {
        const [l] = lis(s, /lambda = ([\d{},]+)/);
        return [{ a: l, m: 'C\'est le paramètre $\\lambda$. La durée moyenne est son inverse.' }, { a: [ar(Math.LN2 / l, 1), ar(Math.LN2 / l, 2)], m: 'C\'est la médiane, $\\dfrac{\\ln 2}{\\lambda}$. La moyenne est différente : c\'est l\'inverse de $\\lambda$.' }, { a: 1 / l / 10, m: 'Vérifie ton inverse : multiplié par $\\lambda$, il doit donner $1$.' }];
      }
      case 'Paramètre d\'une loi exponentielle': {
        const [e] = lis(s, /vaut \$([\d{},]+)\$/);
        return [{ a: e, m: 'C\'est la durée moyenne, donc $E(T)$. Le paramètre $\\lambda$ est son inverse.' }, { a: [ar(Math.LN2 / e), ar(Math.LN2 / e, 4)], m: 'Tu as utilisé la formule de la demi-vie, avec $\\ln 2$. Ici, on donne la durée **moyenne**.' }];
      }
      case 'Loi uniforme discrète : calculer une probabilité': {
        const [n] = lis(s, /de \$1\$ à \$(\d+)\$/), [g] = lis(s, /X \\ge (\d+)/), [p] = lis(s, /X \\le (\d+)/), [m] = lis(s, /multiple de \$(\d+)\$/), k = g ? n - g + 1 : p || Math.floor(n / m);
        return [
          ...(g ? [{ a: x(n - g, n), m: `Compte bien $${g}$ parmi les numéros favorables : l'inégalité est large. De $${g}$ à $${n}$, il y a un numéro de plus que la différence.` }] : p ? [{ a: x(p - 1, n), m: `L'inégalité est large : le numéro $${p}$ fait partie des numéros favorables.` }] : [{ a: x(1, m), m: `Un numéro sur $${m}$ est un multiple de $${m}$ si $${n}$ en est un aussi. Écris plutôt la liste des multiples, puis compte-les.` }, { a: x(k + 1, n), m: 'Compte de nouveau les multiples : le premier numéro est $1$, donc $0$ n\'en fait pas partie.' }]),
          { a: x(n - k, n), m: CONTRAIRE }, { a: x(1, n), m: 'C\'est la probabilité d\'un seul numéro. Combien de numéros réalisent l\'événement ?' }, { a: String(k), m: 'C\'est le nombre de numéros favorables. Pour une probabilité, il reste à diviser par le nombre total de numéros.' }
        ];
      }
      case 'Loi géométrique : rang du premier succès': {
        const [, a, b] = s.match(/probabilité \$\\frac\{(\d+)\}\{(\d+)\}\$/).map(Number), [k] = lis(s, /X = (\d+)/), f = b - a, D = b ** k;
        return [
          { a: x(f ** k * a, D * b), m: `Tu as compté $${k}$ échecs. Si le premier succès a lieu au rang $${k}$, combien d'échecs y a-t-il avant lui ?` },
          { a: x(f ** (k - 1), b ** (k - 1)), m: 'C\'est la probabilité des échecs. Il manque le dernier facteur : la probabilité du succès.' },
          { a: x(a ** (k - 1) * f, D), m: 'Tu as échangé le succès et l\'échec. Avant le premier succès, il n\'y a que des échecs.' },
          { a: x(f ** k, D), m: `C'est $P(X > ${k})$ : aucun succès pendant les $${k}$ premiers essais.` },
          { a: x(k * f ** (k - 1) * a, D), m: `Tu as multiplié par $${k}$, comme pour une loi binomiale. Ici, le succès est forcément à la dernière place.` },
          { a: x(a, b), m: 'C\'est la probabilité de réussir un essai donné. Il faut aussi que tous les essais précédents soient des échecs.' }
        ];
      }
      case 'Espérance d\'une loi géométrique': case 'La carte rare': {
        const [p] = lis(s, /probabilité \$([\d{},]+)\$/);
        return [{ a: [1 / (1 - p), ar(1 / (1 - p), 2), ar(1 / (1 - p), 1)], m: 'Tu as pris l\'inverse de la probabilité d\'un échec. On attend un succès.' }, { a: 1 / p - 1, m: 'C\'est le nombre moyen d\'échecs avant le premier succès. L\'essai réussi compte aussi.' }, { a: 1 / p / 10, m: 'Vérifie ton inverse : multiplié par la probabilité d\'un succès, il doit donner $1$.' }];
      }
      case 'Loi géométrique : aucun succès avant un rang donné': case 'Absence de mémoire d\'une loi géométrique': {
        const [p] = lis(s, /probabilité \$([\d{},]+)\$/), mem = /Absence/.test(q.title), [k] = mem ? lis(s, /les \$(\d+)\$ [\wÀ-ÿ]+ suivants/) : lis(s, /X > (\d+)/), m = mem ? lis(s, /Les \$(\d+)\$ premiers/)[0] : 0, f = 1 - p;
        return [
          ...(mem ? [{ a: ar(f ** (m + k)), m: `Tu as compté aussi les $${m}$ premiers échecs. Ils sont déjà connus : la loi géométrique est sans mémoire.` }, { a: ar(f ** m), m: `C'est la probabilité des $${m}$ premiers échecs. Ils ont déjà eu lieu : la question porte sur la suite.` }] : [{ a: ar(f ** (k - 1)), m: `Dans l'événement $X > ${k}$, l'essai numéro $${k}$ est lui aussi un échec. Combien d'échecs cela fait-il ?` }, { a: [ar(f ** (k - 1) * p), ar(f ** k * p)], m: 'Tu as ajouté un facteur pour un succès. L\'événement dit seulement que ces essais sont tous des échecs.' }]),
          { a: ar(1 - f ** k), m: CONTRAIRE }, { a: ar(p ** k), m: 'C\'est la probabilité que ces essais soient tous des succès. On veut des échecs.' }
        ];
      }
      case 'Loi géométrique : réussir avant un rang donné': {
        const [p] = lis(s, /probabilité \$([\d{},]+)\$/), [k] = lis(s, /numéro \$(\d+)\$/), f = 1 - p;
        return [
          { a: ar(f ** k), m: 'C\'est la probabilité qu\'aucun de ces essais ne réussisse : l\'événement contraire.' },
          { a: ar(f ** (k - 1) * p), m: `C'est la probabilité que le premier succès arrive **exactement** à l'essai numéro $${k}$. « Au plus tard » permet aussi les rangs précédents.` },
          { a: ar(1 - f ** (k - 1)), m: `Tu as compté un essai de moins que prévu : l'essai numéro $${k}$ fait partie des essais autorisés.` },
          { a: ar(1 - p ** k), m: 'Le contraire de « au moins un succès » est « aucun succès » : élève à la puissance la probabilité d\'un échec, pas celle d\'un succès.' },
          { a: r6(k * p), m: 'Tu as additionné les probabilités. Des succès à deux essais différents peuvent arriver ensemble : passe par l\'événement contraire.' }
        ];
      }
      case 'Loi exponentielle : dépasser une durée': case 'Une ampoule encore allumée': {
        const [l] = lis(s, /lambda = ([\d{},]+)/), [t] = /ampoule/.test(q.title) ? [3000] : lis(s, /T > (\d+)/);
        return [{ a: ar(1 - Math.exp(-l * t)), m: 'C\'est $P(T \\le t)$, la probabilité de **ne pas** dépasser cette durée.' }, { a: ar(l * Math.exp(-l * t)), m: 'C\'est la valeur de la densité, $\\lambda e^{-\\lambda t}$. Une probabilité est une aire : ici, elle s\'écrit $e^{-\\lambda t}$.' }, { a: r6(l * t), m: 'C\'est le produit $\\lambda t$. Il reste à calculer une exponentielle.' }];
      }
      case 'Loi exponentielle : durée entre deux valeurs': case 'Du temps continu aux durées facturées': {
        const [l] = lis(s, /lambda = ([\d{},]+)/), fac = /factur/.test(q.title), [k] = fac ? lis(s, /exactement \$(\d+)\$/) : [0], [c, d] = fac ? [k - 1, k] : lis(s, /P\((\d+) \\le T \\le (\d+)\)/), E = (t) => Math.exp(-l * t);
        return [
          ...(fac ? [{ a: ar(E(k) - E(k + 1)), m: `Cet intervalle va de $${k}$ à $${k + 1}$. Une unité commencée est due : quelles durées réelles donnent cette facture ?` }] : []),
          { a: ar(1 - E(d)), m: `C'est $P(T \\le ${d})$. Les durées trop courtes sont comptées aussi : il faut les retirer.` },
          { a: ar(E(c)), m: `C'est $P(T > ${c})$. Les durées trop longues sont comptées aussi : il faut les retirer.` },
          { a: ar(E(d)), m: `C'est $P(T > ${d})$. On cherche la probabilité d'être **entre** deux durées.` },
          ...(c > 0 ? [{ a: [ar(E(d - c)), ar(1 - E(d - c))], m: `Tu as utilisé seulement la durée $${d} - ${c}$. L'absence de mémoire sert quand on sait déjà que $T$ dépasse la première borne.` }] : [])
        ];
      }
      case 'Trouver la constante d\'une densité': {
        const [a] = lis(s, /\[0 ; (\d+)\]/), f = (s.match(/f\(x\) = (k[^$]*)\$/) || [])[1] || '', I = f === 'kx^2' ? [a ** 3, 3] : /^kx\(/.test(f) ? [a ** 3, 6] : [a * a, 2];
        return [{ a: x(I[0], I[1]), m: 'C\'est l\'aire obtenue pour $k = 1$. Il reste à trouver $k$ pour que l\'aire soit égale à $1$.' }, { a: /^kx\(/.test(f) ? x(4, a * a) : x(1, f === 'kx^2' ? a * a : a), m: 'Avec cette valeur, le **maximum** de $f$ vaut $1$. C\'est l\'aire sous la courbe qui doit valoir $1$.' }, { a: x(1, I[0]), m: 'Vérifie ta primitive : il manque un coefficient dans l\'intégrale.' }];
      }
      case 'Aire sous une densité en triangle': {
        const [a] = lis(lab, /sur \[0 ; (\d+)\]/), [c, e] = lis(lab, /entre x = (\d+) et x = (\d+)/), num = e * e - c * c;
        return [{ a: x(a * a - num, a * a), m: 'C\'est l\'aire de la partie **non** coloriée. Les deux aires ont pour somme $1$.' }, { a: x(e - c, a), m: 'Tu as comparé les largeurs. La densité n\'est pas constante : elle augmente avec $x$.' }, ...(c === 0 ? [{ a: x(2 * e * e, a * a), m: 'C\'est l\'aire d\'un rectangle. La partie coloriée est un triangle : il reste à diviser par $2$.' }] : [{ a: x((e - c) ** 2, a * a), m: 'Tu as compté un triangle de largeur $' + (e - c) + '$. La partie coloriée est un trapèze : passe par le triangle non colorié.' }])];
      }
      case 'Utiliser une fonction de répartition': {
        const [a, c, e] = [lis(s, /\[0 ; (\d+)\]/)[0], ...lis(s, /P\((\d+) \\le X \\le (\d+)\)/)], [n] = lis(s, /x\^(\d)/), D = a ** n;
        return [...(c ? [{ a: x(e ** n, D), m: `C'est $F(${e}) = P(X \\le ${e})$. Les valeurs plus petites que $${c}$ sont comptées aussi : il faut les retirer.` }, { a: x(c ** n, D), m: `C'est $F(${c})$, la probabilité d'être sous la première borne.` }, { a: x((e - c) ** n, D), m: 'Tu as calculé $F$ de la différence des bornes. C\'est la différence des deux valeurs de $F$ qu\'il faut calculer.' }, { a: x(e ** n + c ** n, D), m: 'Tu as additionné les deux valeurs de $F$. La première zone est déjà comptée dans la deuxième.' }] : [{ a: x(D - e ** n, D), m: CONTRAIRE }]), { a: x(e - c, a), m: 'Tu as fait comme pour une loi uniforme. Ici, la fonction de répartition n\'est pas une fonction affine.' }];
      }
      case 'Corriger l\'erreur : loi géométrique': case 'Corriger l\'erreur : loi uniforme sur un intervalle':
        { const m = s.match(/(?:= |soit \$)\\dfrac\{(\d+)\}\{(\d+)\}\$\.\s+Ce travail/); return m ? [{ a: x(+m[1], +m[2]), m: TRAVAIL }] : []; }
      case 'Trouver l\'erreur : loi géométrique': case 'Trouver l\'erreur : loi uniforme sur un intervalle':
        return [{ a: ['1', '2', '3'], m: 'Refais le calcul toi-même, puis compare ligne par ligne en partant de la première : la première différence est l\'erreur cherchée.' }];
      case 'Retrouver le paramètre d\'une loi exponentielle': case 'La moitié en panne au bout de cinq ans': {
        const [k, p] = /moitié/.test(q.title) ? [5, 0.5] : lis(s, /P\(T (?:>|\\le) (\d+)\) = ([\d{},]+)/), S = />/.test(s.replace(/<[^>]*>/g, '')) ? p : 1 - p;
        return [
          ...(p === 0.5 ? [] : [{ a: ar(-Math.log(1 - S) / k), m: 'Tu as confondu $P(T \\le t)$ et $P(T > t)$. Laquelle des deux est égale à $e^{-\\lambda t}$ ?' }]),
          { a: [ar(-k / Math.log(S)), ar(-k / Math.log(S), 2), ar(-k / Math.log(S), 1)], m: 'C\'est l\'inverse de $\\lambda$, donc la durée moyenne. On demande le paramètre.' },
          { a: ar(-Math.log(S)), m: 'C\'est la valeur du produit de $\\lambda$ par la durée. Il reste à diviser.' },
          { a: [ar(1 / k), ar(p / k), ar((1 - p) / k)], m: 'Tu as fait comme si la probabilité était proportionnelle à la durée. Écris l\'équation avec $e^{-\\lambda t}$, puis utilise $\\ln$.' }
        ];
      }
      case 'Espérance d\'une variable à densité': case 'Variance d\'une variable à densité': {
        const [a] = lis(s, /\[0 ; (\d+)\]/), E = /- x\)/.test(s) ? [a, 3] : /x\^2/.test(s) ? [3 * a, 4] : [2 * a, 3], M = /- x\)/.test(s) ? [a * a, 6] : /x\^2/.test(s) ? [3 * a * a, 5] : [a * a, 2];
        return /Variance/.test(q.title)
          ? [{ a: x(M[0], M[1]), m: 'C\'est l\'intégrale de $x^2 f(x)$. Il reste à soustraire le carré de l\'espérance.' }, { a: x(E[0], E[1]), m: 'C\'est l\'espérance. Elle sert à calculer la variance, mais il reste deux étapes.' }, { a: x(M[0] * E[1] - E[0] * M[1], M[1] * E[1]), m: 'Tu as soustrait $E(X)$. La formule demande de soustraire son **carré**.' }, { a: x(a * a, 12), m: 'C\'est la variance d\'une loi uniforme. Ici, la densité n\'est pas constante.' }]
          : [{ a: x(a, 2), m: 'C\'est le milieu de l\'intervalle. La densité n\'est pas constante : l\'espérance est du côté où elle est la plus grande.' }, { a: '1', m: 'C\'est l\'intégrale de $f$, l\'aire totale. Pour l\'espérance, on intègre $x\\,f(x)$.' }, { a: x(M[0], M[1]), m: 'Tu as intégré $x^2 f(x)$. Pour l\'espérance, on multiplie $f(x)$ par $x$ une seule fois.' }];
      }
      case 'Loi uniforme et probabilité conditionnelle': {
        const [a, b] = lis(s, /sur \$\[(\d+) ; (\d+)\]\$/), [e] = lis(s, /X \\le (\d+)/), [c] = lis(s, /X \\ge (\d+)/);
        return [{ a: x(e - c, b - a), m: 'C\'est la probabilité que les deux conditions soient vraies. Il reste à diviser par la probabilité de la condition connue.' }, { a: x(e - a, b - a), m: `C'est $P(X \\le ${e})$, sans tenir compte de l'information donnée. Quelles valeurs restent possibles ?` }, { a: x(b - e, b - c), m: 'C\'est la probabilité de dépasser la borne demandée, sachant la condition. Relis le sens de l\'inégalité.' }, { a: x(b - c, b - a), m: 'C\'est la probabilité de la condition connue. Elle va au dénominateur du quotient.' }];
      }
      case 'Variance d\'une loi uniforme sur un intervalle': {
        const [a, b] = lis(s, /sur \$\[(\d+) ; (\d+)\]\$/), l = b - a;
        return [{ a: x(l, 12), m: 'Tu as oublié d\'élever au carré la longueur de l\'intervalle.' }, { a: x(a + b, 2), m: 'C\'est l\'espérance, le milieu de l\'intervalle. On demande la variance.' }, { a: String(l * l), m: 'C\'est le carré de la longueur. Relis la formule : il manque une division.' }, ...(a ? [{ a: [x((a + b) ** 2, 12), x(b * b - a * a, 12), x(b * b, 12)], m: 'La variance dépend de la longueur de l\'intervalle : soustrais d\'abord les bornes, puis élève au carré.' }] : []), { a: [ar(l / Math.sqrt(12), 1), ar(l / Math.sqrt(12), 2)], m: 'C\'est l\'écart type. La variance est son carré.' }];
      }
      case 'Retrouver une borne avec une loi uniforme': {
        const [a, b] = lis(s, /sur \$\[(\d+) ; (\d+)\]\$/), [p] = lis(s, /c\) = ([\d{},]+)/), g = /\\ge c/.test(s), l = b - a;
        return [{ a: r6(g ? a + p * l : b - p * l), m: 'Avec ce nombre, c\'est l\'événement contraire qui a la probabilité donnée. Les valeurs favorables sont-elles à gauche ou à droite de $c$ ?' }, ...(a ? [{ a: r6(p * l), m: 'C\'est la longueur de l\'intervalle favorable. Il reste à la placer à partir de la bonne borne.' }] : []), ...(a ? [{ a: r6(p * b), m: `Tu as utilisé la borne $${b}$ au lieu de la longueur de l'intervalle, qui commence à $${a}$.` }] : [])];
      }
      case 'Absence de mémoire d\'une loi exponentielle': case 'Un standard bien silencieux': {
        const std = /standard/.test(q.title), [E, d, t] = std ? [4, 6, 5] : [lis(s, /espérance \$(\d+)\$/)[0], lis(s, /depuis \$(\d+)\$/)[0], lis(s, /moins \$(\d+)\$/)[0]];
        return [{ a: ar(Math.exp(-(d + t) / E)), m: 'Tu as compté aussi le temps déjà passé. La loi exponentielle est sans mémoire : seule la durée supplémentaire intervient.' }, { a: ar(1 - Math.exp(-t / E)), m: CONTRAIRE }, { a: ar(Math.exp(-d / E)), m: 'Tu as utilisé la durée déjà écoulée. La question porte sur la durée **supplémentaire**.' }, { a: ar(1 - Math.exp(-(d + t) / E)), m: 'Le temps déjà passé n\'intervient pas, et « encore au moins » demande de dépasser une durée.' }];
      }
      case 'Nombre minimal d\'essais': case 'Presque sûr d\'obtenir un six': {
        const six = /six/.test(q.title), p = six ? 1 / 6 : lis(s, /avec la probabilité \$([\d{},]+)\$/)[0], S = six ? 0.99 : lis(s, /égale à \$([\d{},]+)\$/)[0], n = Math.ceil(Math.log(1 - S) / Math.log(1 - p));
        return [{ a: String(Math.ceil(Math.log(S) / Math.log(1 - p))), m: 'Tu as utilisé le seuil lui-même au lieu de $1$ moins le seuil. Écris d\'abord la probabilité de n\'avoir aucun succès.' }, { a: [Math.round(1 / p), Math.ceil(r6(1 / p)), Math.ceil(r6(S / p))].map(String), m: 'Ce nombre vient d\'une division par la probabilité d\'un succès. Ces probabilités ne s\'additionnent pas : passe par l\'événement « aucun succès ».' }, { a: String(n - 1), m: 'Calcule la probabilité d\'au moins un succès avec ce nombre d\'essais, avec quatre décimales, puis compare-la au seuil.' }];
      }
      case 'Médiane d\'une loi exponentielle': {
        const [E] = lis(s, /espérance \$(\d+)\$/);
        return [{ a: E, m: 'C\'est l\'espérance. Pour une loi exponentielle, la médiane est différente de la moyenne.' }, { a: E / 2, m: 'La moitié de la moyenne n\'a pas de rôle particulier ici. Résous l\'équation $e^{-\\lambda t} = 0{,}5$.' }, { a: [ar(Math.LN2 / E), ar(Math.LN2 / E, 2), ar(Math.LN2 / E, 1)], m: 'Tu as pris l\'espérance pour $\\lambda$. Le paramètre est l\'inverse de l\'espérance.' }];
      }
      case 'Durée correspondant à une probabilité': {
        const [E] = lis(s, /espérance \$(\d+)\$/), [p] = lis(s, /égale à \$([\d{},]+)\$/);
        return [{ a: ar(-E * Math.log(p), 2), m: 'C\'est la durée **dépassée** avec cette probabilité. Une panne avant $t$ correspond à $T \\le t$.' }, { a: ar(E * p, 2), m: 'Tu as fait comme si la probabilité était proportionnelle à la durée. Écris l\'équation avec une exponentielle.' }, { a: ar(-Math.log(1 - p) / E, 2), m: 'Tu as pris l\'espérance pour $\\lambda$. Le paramètre est l\'inverse de l\'espérance.' }];
      }
      case 'Deux durées de vie indépendantes': {
        const [a, b] = lis(s, /espérances \$(\d+)\$ et \$(\d+)\$/), [k] = lis(s, /au bout de \$(\d+)\$/), u = Math.exp(-k / a), v = Math.exp(-k / b);
        return [{ a: ar(1 - u * v), m: CONTRAIRE }, { a: [ar(u), ar(v)], m: 'C\'est la probabilité pour un seul des deux. Il faut que les **deux** fonctionnent encore.' }, { a: ar(u + v - u * v), m: 'C\'est la probabilité qu\'au moins un des deux fonctionne. On demande les deux.' }, { a: ar(Math.exp(-k / (a + b))), m: 'Tu as additionné les espérances. Calcule chaque probabilité avec son propre paramètre, puis multiplie-les.' }, { a: ar((1 - u) * (1 - v)), m: 'C\'est la probabilité que les deux soient déjà en panne.' }];
      }
      case 'Attente moyenne quand les passages sont irréguliers': {
        const [a, b] = lis(s, /intervalle de \$(\d+)\$ minutes, puis un intervalle de \$(\d+)\$/);
        return [{ a: x(a + b, 4), m: 'C\'est l\'attente moyenne si les passages étaient réguliers. Ici, on arrive plus souvent pendant le grand intervalle.' }, { a: x(a + b, 2), m: 'C\'est la durée moyenne d\'un intervalle, pas celle de l\'attente.' }, { a: x(a * a + b * b, a + b), m: 'Pendant un intervalle, l\'attente moyenne est la **moitié** de sa durée : il manque une division par $2$.' }, { a: x(b, 2), m: 'C\'est l\'attente moyenne quand on arrive pendant le grand intervalle. Il faut aussi tenir compte du petit.' }];
      }
      case 'Un billet de tombola': return [{ a: x(1, 8), m: 'Un numéro sur $8$ serait un multiple de $8$ si $60$ en était un. Écris la liste des multiples, puis compte-les.' }];
      case 'En attendant le tramway': return [{ a: 0.75, m: CONTRAIRE }, { a: '3', m: 'C\'est la longueur de l\'intervalle favorable, en minutes. Il reste à diviser par la longueur totale.' }];
      case 'Le premier contrôle': return [{ a: ar(0.85 ** 4 * 0.15), m: 'Tu as compté quatre trajets sans contrôle. Le quatrième trajet est celui du contrôle.' }, { a: ar(0.85 ** 4), m: 'C\'est la probabilité de n\'avoir aucun contrôle en quatre trajets.' }, { a: ar(0.85 ** 3), m: 'C\'est la probabilité de trois trajets sans contrôle. Il manque la probabilité du contrôle au quatrième.' }];
      case 'Durée moyenne d\'un entretien': return [{ a: '1', m: 'C\'est le milieu de l\'intervalle, ou l\'aire totale sous la densité. Pour l\'espérance, on intègre $x\\,f(x)$.' }];
      case 'Que calcule ce programme ?': return [{ a: 1.25, m: 'La boucle continue quand le nombre tiré dépasse $0{,}2$. Quelle est alors la probabilité de s\'arrêter à un essai donné ?' }, { a: '1', m: 'La variable $n$ commence à $1$, puis elle augmente à chaque passage dans la boucle.' }];
      case 'Fixer une durée de garantie': return [{ a: '16', m: 'Contrôle : calcule $P(T \\le 16)$ avec trois décimales, puis compare-la au risque accepté.' }, { a: ['182', '183'], m: 'Tu as utilisé la probabilité de panne au lieu de celle de fonctionner encore. Écris $P(T \\le t) = 1 - e^{-t/96}$.' }, { a: '14', m: 'Le risque reste sous la limite avec cette durée. Le fabricant peut-il proposer davantage ?' }];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_TC1(q, o) { return unique(erreurs(q, o)); },

    familles_TC1() {
      return {
        1: [
          () => { // reconnaître la loi
            const n = rnd(12, 40), k = pick(['bin', 'geo', 'ud', 'uc', 'exp']), E = rnd(4, 12), p = nb(pick([0.05, 0.1, 0.2, 0.3]));
            const S = {
              bin: [[`On lance $${n}$ fois un dé équilibré. $X$ est le nombre de $6$ obtenus.`, `il y a $${n}$ essais, et $X$ compte les succès`], [`Dans une usine, chaque pièce a un défaut avec la probabilité $${p}$, indépendamment des autres. On en contrôle $${n}$. $X$ est le nombre de pièces défectueuses.`, `on contrôle $${n}$ pièces, et $X$ compte celles qui ont un défaut`]],
              geo: [['On lance un dé équilibré et on s\'arrête au premier $6$. $X$ est le nombre de lancers.', '$X$ est le rang du premier $6$'], [`Chaque passant accepte de répondre à une enquête avec la probabilité $${p}$, indépendamment des autres. $X$ est le nombre de passants interrogés pour obtenir une première réponse.`, '$X$ est le rang de la première réponse']],
              ud: [[`On mélange un jeu de $${n}$ cartes toutes différentes, dont l'as de cœur. $X$ est le rang de l'as de cœur, compté depuis le dessus du paquet.`, `l'as de cœur a la même probabilité d'être à chacun des $${n}$ rangs`], [`Un professeur choisit au hasard un élève sur une liste numérotée de $1$ à $${n}$. $X$ est le numéro de cet élève.`, `les $${n}$ numéros sont équiprobables`]],
              uc: [[`On coupe une corde de $${n}$ cm en un point choisi au hasard. $X$ est la distance, en cm, entre ce point et l'extrémité gauche.`, `$X$ peut prendre toutes les valeurs entre $0$ et $${n}$, sans zone favorisée`], [`Un métro passe exactement toutes les $${E}$ minutes. On arrive sur le quai à un instant choisi au hasard. $X$ est le temps d'attente, en minutes.`, `$X$ peut prendre toutes les valeurs entre $0$ et $${E}$, sans zone favorisée`]],
              exp: [[`Des appels arrivent à tout moment, un toutes les $${E}$ minutes en moyenne. Le temps déjà attendu ne renseigne pas sur la suite. $X$ est la durée, en minutes, jusqu'au prochain appel.`, 'c\'est une durée sans mémoire'], [`Un composant électronique dure en moyenne $${E}$ ans. Il ne s'use pas : à tout âge, il a les mêmes chances de durer encore un an. $X$ est sa durée de vie, en années.`, 'c\'est une durée sans mémoire']]
            };
            const [t, why] = pick(S[k]);
            return qcm({
              title: 'Quelle loi pour cette situation ?', skill: 'Choisir la loi de probabilité qui modélise une situation',
              statement: `${t}\n\nQuelle loi convient pour $X$ ?`, bon: LOIS[k][0], faux: melange(Object.keys(LOIS).filter((z) => z !== k)).map((z) => LOIS[z]),
              hint1: '$X$ est-il un nombre entier que l\'on compte, ou une grandeur que l\'on mesure ?', hint2: 'Pour un entier : numéro au hasard, nombre de succès ou rang du premier succès ? Pour une mesure : y a-t-il un maximum ?',
              solution: `Ici, ${why}.\n\n${LOIS[k][0]} convient.`
            });
          },
          () => { // hauteur d'une densité, souvent plus grande que 1
            const [forme, l, a] = cherche(() => [pick(['rect', 'mont', 'desc', 'toit']), pick([0.2, 0.25, 0.4, 0.5, 0.8, 1.6, 2.5, 4, 5, 8]), pick([0, 0, 1, 2, 3])], ([f, w, z]) => { const h = (f === 'rect' ? 1 : 2) / w; return !(f === 'rect' && w === 0.4) && ![w, z, r6(z + w), w / 2].some((v) => Math.abs(v - h) < 1e-6); });
            const b = r6(a + l), h = r6((forme === 'rect' ? 1 : 2) / l), X0 = 40, X1 = 230, H = 30, B = 130;
            const P = { rect: [[X0, H], [X1, H]], mont: [[X0, B], [X1, H]], desc: [[X0, H], [X1, B]], toit: [[X0, B], [(X0 + X1) / 2, H], [X1, B]] }[forme];
            const DIT = { rect: 'segment horizontal à la hauteur h', mont: 'segment qui monte de la hauteur 0 à la hauteur h', desc: 'segment qui descend de la hauteur h à la hauteur 0', toit: 'ligne brisée qui monte de la hauteur 0 à la hauteur h au milieu, puis redescend à la hauteur 0' }[forme];
            const dessin = polygone([[X0, B], ...P, [X1, B]], { fond: C.bleu, f: 0.2, c: 'none', w: 0 }) + L(10, B, 262, B, { w: 1.6 }) + L(10, B, 10, 12, { w: 1.6 })
              + (forme === 'mont' ? L(10, H, X1, H, { c: C.gris, w: 1.3, d: '5 4' }) : forme === 'toit' ? L(10, H, (X0 + X1) / 2, H, { c: C.gris, w: 1.3, d: '5 4' }) : L(10, H, X0, H, { c: C.gris, w: 1.3, d: '5 4' }))
              + (forme === 'rect' || forme === 'desc' ? L(X0, B, X0, H, { c: C.gris, w: 1.3, d: '5 4' }) : '') + (forme === 'rect' || forme === 'mont' ? L(X1, B, X1, H, { c: C.gris, w: 1.3, d: '5 4' }) : '')
              + ligne(P, { c: C.bleu, w: 3 }) + T(1, H + 5, 'h', { a: 'end' }) + T(X0, B + 20, txt(a)) + T(X1, B + 20, txt(b));
            const tri = forme !== 'rect';
            return exo({
              title: 'Hauteur d\'une densité', skill: 'Utiliser l\'aire totale sous une densité',
              statement: `Voici la densité d'une variable aléatoire à valeurs dans $[${nb(a)} ; ${nb(b)}]$. La figure n'est pas à l'échelle.${fig(`Densité sur [${txt(a)} ; ${txt(b)}] : ${DIT}. L'aire sous la courbe est coloriée.`, dessin)}Quelle est la hauteur $h$ ?${NOMBRE}`, answer: rep(h),
              hint1: 'Combien vaut l\'aire totale sous une densité ?', hint2: `La base mesure $${nb(b)} - ${nb(a)} = ${nb(l)}$. Quelle formule donne l'aire de ${tri ? 'ce triangle' : 'ce rectangle'} ?`,
              solution: `L'aire coloriée vaut $1$, et la base mesure $${nb(l)}$.\n\n${tri ? `C'est un triangle : $\\dfrac{${nb(l)} \\times h}{2} = 1$, donc $h = \\dfrac{2}{${nb(l)}} = ${nb(h)}$.` : `C'est un rectangle : $${nb(l)} \\times h = 1$, donc $h = \\dfrac{1}{${nb(l)}} = ${nb(h)}$.`}${h > 1 ? '\n\nUne densité peut dépasser $1$ : c\'est l\'aire qui est une probabilité, pas la hauteur.' : ''}`,
              fautes: [{ a: '1', m: 'C\'est l\'aire totale qui vaut $1$, pas la hauteur. La hauteur d\'une densité peut dépasser $1$.' }, { a: rep(r6((tri ? 1 : 2) / l)), m: tri ? 'Avec cette hauteur, l\'aire du triangle est deux fois trop petite. Relis la formule de l\'aire d\'un triangle.' : 'Avec cette hauteur, l\'aire du rectangle est deux fois trop grande. Il n\'y a pas de division par $2$ dans l\'aire d\'un rectangle.' }, { a: rep(l), m: 'C\'est la largeur de la base. Multiplie-la par la hauteur cherchée : que doit-on obtenir ?' }, ...(a ? [{ a: [r6((tri ? 2 : 1) / b), r6(1 / b)], m: 'Tu as pris la borne de droite pour la largeur. La base commence à gauche en ' + `$${nb(a)}$.` }] : [])]
            });
          },
          () => { // diagramme en bâtons d'une loi géométrique
            const v = pick(['deux', 'plus', 'E']), p = pick(v === 'E' ? [0.1, 0.2, 0.4, 0.8] : [0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), f = r6(1 - p), H = 150, u = H / (p + 0.05), n = 6, y = (z) => H - z * u, pas = p > 0.45 ? 0.2 : 0.1;
            const gr = []; for (let g = pas; g <= p + 0.001; g += pas) gr.push(r6(g)); if (!gr.includes(p)) gr.push(p);
            const dessin = Array.from({ length: n }, (_, i) => i + 1).map((k) => { const z = p * f ** (k - 1), cache = v === 'deux' ? k > 1 : v === 'plus' ? k > 1 : false; return (cache ? T(k * 38, H - 8, '?', { c: C.orange, g: 700 }) : rect(k * 38 - 8, y(z), 16, z * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1 })) + T(k * 38, H + 20, k); }).join('')
              + L(8, H, 256, H, { w: 1.6 }) + L(8, H, 8, 0, { w: 1.6 }) + L(8, y(p), 30, y(p), { c: C.gris, w: 1.3, d: '4 4' }) + gr.map((g) => L(3, y(g), 8, y(g), { w: 1.4 }) + T(0, y(g) + 5, txt(g), { a: 'end' })).join('');
            const [t, vit] = pick([['Le numéro', 'essais'], ['Le rang', 'tirages']]), A = v === 'deux' ? r6(p * f) : v === 'plus' ? r6(f * f) : r6(1 / p), D = v === 'deux' ? 'P(X = 2)' : v === 'plus' ? 'P(X > 2)' : 'E(X)';
            return exo({
              title: 'Lire le diagramme d\'une loi géométrique', skill: 'Retrouver le paramètre d\'une loi géométrique sur un graphique',
              statement: `${t} $X$ du premier succès dans une suite d'${vit === 'essais' ? 'essais indépendants' : 'épreuves indépendantes'} suit une loi géométrique. Ce diagramme montre ${v === 'E' ? 'les valeurs de $P(X = k)$ pour les premiers rangs' : 'seulement $P(X = 1)$'}.${fig(`Diagramme en bâtons, rangs 1 à ${n} en abscisse. Le bâton du rang 1 a pour hauteur ${txt(p)}. ${v === 'E' ? 'Les suivants sont de plus en plus courts.' : 'À la place des autres, il y a un point d\'interrogation.'}`, dessin)}Calculer $${D}$.${NOMBRE}`, answer: rep(A),
              hint1: 'Le premier bâton donne $P(X = 1)$. Que vaut alors le paramètre $p$ ?', hint2: v === 'E' ? 'L\'espérance d\'une loi géométrique est $\\dfrac{1}{p}$.' : v === 'deux' ? '$X = 2$ signifie : un échec, puis un succès.' : '$X > 2$ signifie : les deux premiers essais sont des échecs.',
              solution: `Le premier bâton donne $p = P(X = 1) = ${nb(p)}$.\n\n${v === 'E' ? `Donc $E(X) = \\dfrac{1}{${nb(p)}} = ${nb(A)}$.` : v === 'deux' ? `$X = 2$ : un échec, de probabilité $${nb(f)}$, puis un succès. Donc $P(X = 2) = ${nb(f)} \\times ${nb(p)} = ${nb(A)}$.` : `$X > 2$ : deux échecs, chacun de probabilité $${nb(f)}$. Donc $P(X > 2) = ${nb(f)}^2 = ${nb(A)}$.`}`,
              fautes: v === 'E' ? [{ a: p, m: 'C\'est la probabilité de réussir un essai, le paramètre $p$. On demande un nombre moyen d\'essais.' }, { a: '1', m: 'C\'est le rang le plus probable, pas le rang moyen.' }, { a: [ar(1 / f, 2), ar(1 / f, 1)], m: 'Tu as pris l\'inverse de la probabilité d\'un échec.' }]
                : [{ a: f, m: 'C\'est la probabilité d\'un échec au premier essai. Il faut aussi tenir compte du deuxième.' }, { a: r6(p * p), m: 'C\'est la probabilité de deux succès de suite. Au premier essai, il faut un échec.' }, v === 'deux' ? { a: r6(f * f), m: 'C\'est la probabilité de deux échecs. À quel essai le succès arrive-t-il ?' } : { a: r6(1 - f * f), m: CONTRAIRE }, v === 'deux' ? { a: r6(f * f * p), m: 'Tu as compté deux échecs avant le succès : ce serait le rang $3$.' } : { a: r6(p * f), m: 'C\'est $P(X = 2)$. L\'événement $X > 2$ exclut un succès au deuxième essai.' }]
            });
          }
        ],
        2: [
          () => { // P(X = a) = 0, inégalités larges et strictes
            const [u, w, a, e] = cherche(() => { const z = rnd(2, 6) / 10; return [z, r6(z + rnd(1, 3) / 10), rnd(3, 12), rnd(2, 9)]; }, ([z, t]) => t < 0.95 && z !== 0.5 && t !== 0.5 && Math.abs(z + t - 1) > 0.01 && Math.abs(t - 2 * z) > 0.01), b = a + e, p = pick([0.2, 0.3, 0.4]), n = nb, un = pick(['la durée d\'un appel', 'la durée d\'un trajet', 'la durée d\'une réparation']);
            const G1 = [{ t: `$P(X < ${a}) = ${n(u)}$`, v: true, p: `La valeur $${a}$ seule a une probabilité nulle : l'enlever ne change rien.` }, { t: `$P(X < ${a}) < ${n(u)}$`, v: false, p: `La valeur $${a}$ seule a une probabilité nulle : $P(X < ${a}) = P(X \\le ${a})$.` }, { t: `$P(X = ${a}) = 0$`, v: true, p: 'Pour une loi à densité, une valeur seule a une probabilité nulle.' }, { t: `$P(X = ${a}) = f(${a})$`, v: false, p: `$f(${a})$ est une hauteur strictement positive, alors que $P(X = ${a}) = 0$.` }];
            const sg = pick(['\\ge', '>']), G2 = [{ t: `$P(X ${sg} ${a}) = ${n(r6(1 - u))}$`, v: true, p: `$P(X \\ge ${a}) = P(X > ${a}) = 1 - ${n(u)}$.` }, { t: `$P(X ${sg} ${a}) = ${n(u)}$`, v: false, p: `$P(X \\ge ${a}) = P(X > ${a}) = 1 - ${n(u)} = ${n(r6(1 - u))}$.` }];
            const G3 = [{ t: `L'aire sous la courbe de $f$ entre $${a}$ et $${b}$ vaut $${n(r6(w - u))}$.`, v: true, p: `Cette aire est $P(${a} \\le X \\le ${b}) = ${n(w)} - ${n(u)}$.` }, { t: `L'aire sous la courbe de $f$ entre $${a}$ et $${b}$ vaut $${n(w)}$.`, v: false, p: `Cette aire est $P(${a} \\le X \\le ${b}) = ${n(w)} - ${n(u)} = ${n(r6(w - u))}$.` }];
            const G4 = [{ t: `$P(Y \\ge 3) = P(Y > 3)$`, v: false, p: '$Y$ peut être égal à $3$ avec une probabilité non nulle : les deux probabilités sont différentes.' }, { t: '$P(Y \\ge 3) = P(Y > 2)$', v: true, p: '$Y$ est un entier : « au moins $3$ » et « plus de $2$ » disent la même chose.' }];
            const l = cherche(() => [pick(G1), pick(G2), pick(G3), pick(G4)], (z) => z.some((t) => t.v) && z.some((t) => !t.v));
            return multi({
              titre: 'Avec ou sans le signe égal', competence: 'Distinguer une loi à densité et une loi géométrique',
              sujet: `$X$, ${un} en minutes, a une densité $f$ strictement positive sur $]0 ; +\\infty[$. On sait que $P(X \\le ${a}) = ${n(u)}$ et $P(X \\le ${b}) = ${n(w)}$.\n\n$Y$ suit la loi géométrique de paramètre $${n(p)}$.`, propositions: l,
              indice: 'Quelle est la probabilité que $X$ soit exactement égal à une valeur donnée ? Et pour $Y$ ?', indice2: 'Pour $X$, une probabilité est une aire : au-dessus d\'un seul point, l\'aire est nulle. $Y$, lui, est un entier.'
            });
          },
          () => { // courbe d'une fonction de répartition
            const [pas, quoi] = pick([[5, 'La durée $X$ d\'une consultation chez un médecin'], [2, 'Le temps d\'attente $X$ à la caisse d\'un magasin'], [10, 'La durée $X$ du trajet d\'un élève vers son lycée']]);
                        const v = pick(['plus', 'entre', 'entre', 'inv']), [i, j, F] = cherche(() => { const H = [0]; for (let k = 0; k < 5; k++) H.push(H[k] + rnd(1, 4)); return [rnd(1, 3), rnd(2, 4), H]; }, ([x, y, H]) => { const [m, n] = [H[x], H[y]]; return x < y && H[5] === 10 && m !== 5 && n !== 5 && (v !== 'entre' || new Set([n - m, m, n, m + n, 10 - m, 10 - n]).size === 6); }).map((z) => (Array.isArray(z) ? z.map((t) => t / 10) : z)), g = lisse(F), c = i * pas, e = j * pas, X = (z) => z * 48, Y = (z) => 170 - z * 160;
            const dessin = [1, 2, 3, 4, 5].map((k) => L(X(k), Y(0), X(k), Y(1), { c: C.gris, w: 0.6 }) + T(X(k), Y(0) + 20, k * pas)).join('') + Array.from({ length: 10 }, (_, k) => (k + 1) / 10).map((k) => L(X(0), Y(k), X(5), Y(k), { c: C.gris, w: 0.6 }) + (Math.round(k * 10) % 2 ? '' : T(-7, Y(k) + 5, txt(k), { a: 'end' }))).join('')
              + L(0, Y(0), X(5) + 14, Y(0), { w: 1.6 }) + L(0, Y(0), 0, Y(1) - 8, { w: 1.6 }) + T(-7, Y(0) + 14, '0', { a: 'end' }) + ligne(Array.from({ length: 81 }, (_, k) => [X(k / 16), Y(g(k / 16))]), { c: C.bleu, w: 2.8 });
            const S = r6(1 - F[i]), A = v === 'plus' ? S : v === 'entre' ? r6(F[j] - F[i]) : c, Q = v === 'plus' ? `Lire sur la courbe la valeur de $P(X > ${c})$.` : v === 'entre' ? `Lire sur la courbe la valeur de $P(${c} \\le X \\le ${e})$.` : `Quelle durée, en minutes, est dépassée avec la probabilité $${nb(S)}$ ?`, sym = F.indexOf(S);
            return exo({
              title: 'Lire la courbe d\'une fonction de répartition', skill: 'Lire une probabilité sur la courbe d\'une fonction de répartition',
              statement: `${quoi}, en minutes, est à valeurs dans $[0 ; ${5 * pas}]$. Voici la courbe de sa **fonction de répartition** $F$.${fig(`Courbe croissante de F, sur un quadrillage. Elle passe par les points ${F.map((y, k) => `(${k * pas} ; ${txt(y)})`).join(', ')}.`, dessin)}${Q}`, answer: rep(A),
              hint1: 'Que représente l\'ordonnée $F(x)$ d\'un point de cette courbe ?', hint2: v === 'inv' ? `Si $P(X > t) = ${nb(S)}$, que vaut $P(X \\le t)$ ? Cherche cette valeur sur l'axe vertical.` : `On lit $F(${c}) = ${nb(F[i])}$ : c'est la probabilité que $X$ ne dépasse pas $${c}$.`,
              solution: v === 'plus' ? `On lit $F(${c}) = P(X \\le ${c}) = ${nb(F[i])}$ : c'est la probabilité de l'événement contraire.\n\nDonc $P(X > ${c}) = 1 - ${nb(F[i])} = ${nb(A)}$.` : v === 'entre' ? `On lit $F(${c}) = ${nb(F[i])}$ et $F(${e}) = ${nb(F[j])}$.\n\nOn retire les durées plus courtes que $${c}$ minutes : $P(${c} \\le X \\le ${e}) = ${nb(F[j])} - ${nb(F[i])} = ${nb(A)}$.` : `On cherche $t$ tel que $P(X > t) = ${nb(S)}$, donc $F(t) = P(X \\le t) = 1 - ${nb(S)} = ${nb(F[i])}$.\n\nLe point de la courbe d'ordonnée $${nb(F[i])}$ a pour abscisse $${c}$ : la durée est $${c}$ minutes.`,
              fautes: v === 'plus' ? [{ a: F[i], m: `C'est $F(${c})$, la probabilité de **ne pas** dépasser $${c}$ minutes.` }] : v === 'entre' ? [{ a: F[j], m: `C'est $F(${e})$ : les durées plus courtes que $${c}$ minutes y sont comptées aussi.` }, { a: F[i], m: `C'est $F(${c})$, la probabilité de ne pas dépasser la première durée.` }, { a: r6(F[i] + F[j]), m: 'Tu as additionné les deux ordonnées. La première probabilité est déjà comptée dans la deuxième.' }, { a: S, m: `C'est $P(X > ${c})$. Il faut aussi retirer les durées plus longues que $${e}$ minutes.` }, { a: r6(1 - F[j]), m: `C'est $P(X > ${e})$, la probabilité de dépasser la deuxième durée.` }] : [...(sym > 0 ? [{ a: String(sym * pas), m: `Tu as cherché $${nb(S)}$ sur l'axe vertical. Cet axe donne la probabilité de **ne pas** dépasser la durée.` }] : []), { a: F[i], m: 'C\'est une probabilité, lue sur l\'axe vertical. On demande une durée, en minutes.' }]
            });
          },
          () => { // demi-vies
            const [nom, h, u, us] = pick([['d\'iode 123, utilisé en médecine,', 13, 'heures', 'heures'], ['de technétium 99m, utilisé en imagerie médicale,', 6, 'heures', 'heures'], ['de fluor 18, utilisé en imagerie médicale,', 110, 'minutes', 'minutes'], ['de carbone 11, utilisé en imagerie médicale,', 20, 'minutes', 'minutes'], ['de sodium 24', 15, 'heures', 'heures'], ['de radon 222, un gaz naturel,', 3.8, 'jours', 'jours']]);
            const v = pick(['reste', 'parti', 'sachant', 'duree', 'duree']), n = v === 'duree' ? rnd(2, 6) : rnd(3, 5), D = 2 ** n, t = r6(n * h), t0 = r6(h * rnd(1, 2));
            const Q = v === 'reste' ? `Quelle est la probabilité qu'un tel atome soit encore présent au bout de $${nb(t)}$ ${us} ?` : v === 'parti' ? `Quelle est la probabilité qu'un tel atome se désintègre avant $${nb(t)}$ ${us} ?` : v === 'sachant' ? `Un tel atome est encore présent au bout de $${nb(t0)}$ ${us}. Quelle est la probabilité qu'il se désintègre pendant les $${nb(t)}$ ${us} qui suivent ?` : `Au bout de combien ${us === 'heures' ? 'd\'heures' : `de ${us}`} la probabilité qu'un tel atome soit encore présent est-elle égale à $${frac(1, D)}$ ?`;
            const A = v === 'reste' ? rep(1, D) : v === 'duree' ? rep(t) : rep(D - 1, D);
            return exo({
              title: 'Compter en demi-vies', skill: 'Utiliser la demi-vie d\'une loi exponentielle',
              statement: `La durée de vie d'un atome ${nom} suit une loi exponentielle. Sa demi-vie est de $${nb(h)}$ ${us} : à chaque demi-vie, la probabilité d'être encore présent est divisée par $2$. ${Q}${v === 'duree' ? '' : NOMBRE}`, answer: A,
              hint1: v === 'duree' ? `Combien de fois faut-il diviser $1$ par $2$ pour obtenir $${frac(1, D)}$ ?` : `Combien de demi-vies y a-t-il dans $${nb(t)}$ ${us} ?`, hint2: v === 'duree' ? `$${D} = 2^{${n}}$ : il faut $${n}$ demi-vies.` : v === 'sachant' ? `La loi est sans mémoire : les $${nb(t0)}$ premières ${us === 'jours' ? 'journées' : us} ne comptent pas. Il s'écoule ensuite $${n}$ demi-vies.` : `$${nb(t)} \\div ${nb(h)} = ${n}$ : il s'écoule $${n}$ demi-vies.`,
              solution: v === 'duree' ? `$${frac(1, D)} = \\left(\\dfrac{1}{2}\\right)^{${n}}$ : il faut attendre $${n}$ demi-vies.\n\n$${n} \\times ${nb(h)} = ${nb(t)}$ : au bout de $${nb(t)}$ ${us}.` : `${v === 'sachant' ? 'La loi exponentielle est sans mémoire : tout se passe comme si l\'atome venait d\'être formé.\n\n' : ''}$${nb(t)} = ${n} \\times ${nb(h)}$ : il s'écoule $${n}$ demi-vies.\n\nLa probabilité d'être encore présent est $\\left(\\dfrac{1}{2}\\right)^{${n}} = ${frac(1, D)}$.${v === 'reste' ? '' : `\n\nLa probabilité de se désintégrer est donc $1 - ${frac(1, D)} = ${frac(D - 1, D)}$.`}`,
              fautes: v === 'duree' ? [{ a: rep(r6(D * h)), m: `Tu as multiplié la demi-vie par $${D}$. À chaque demi-vie, on divise par $2$ : compte le nombre de divisions.` }, ...(n < 3 ? [] : [{ a: rep(r6(D * h / 2)), m: 'La probabilité ne diminue pas en proportion de la durée : elle est divisée par $2$ à chaque demi-vie.' }]), { a: String(n), m: `C'est un nombre de demi-vies. Convertis-le en ${us}.` }]
                : [{ a: rep(1, 2 * n), m: `Tu as divisé par $2 \\times ${n}$. À chaque demi-vie, on divise encore par $2$ : c'est une puissance.` }, { a: rep(2 * n - 1, 2 * n), m: `Tu as divisé par $2 \\times ${n}$. À chaque demi-vie, on divise encore par $2$ : c'est une puissance.` }, { a: v === 'reste' ? rep(D - 1, D) : rep(1, D), m: CONTRAIRE }].concat(v === 'sachant' ? [{ a: rep(2 ** (n + r6(t0 / h)) - 1, 2 ** (n + r6(t0 / h))), m: 'Tu as compté aussi le temps déjà écoulé. La loi exponentielle est sans mémoire.' }] : [])
            });
          }
        ],
        3: [
          () => { // densité en toit : somme de deux attentes
            const [m, v, c] = cherche(() => [pick([4, 5, 6, 8, 10, 12]), pick(['moins', 'plus']), rnd(1, 23)], ([a, , z]) => z < 2 * a && z !== a && 2 * z !== a && 2 * z !== 3 * a), gauche = c < m, d = gauche ? c : 2 * m - c, n = d * d, D = 2 * m * m, direct = gauche === (v === 'moins'), A = direct ? [n, D] : [D - n, D];
            const X = (z) => z * 230 / (2 * m), H = 110, dessin = polygone([[0, H], [X(m), 20], [X(2 * m), H]], { fond: C.bleu, f: 0.15, c: 'none', w: 0 }) + L(-14, H, 250, H, { w: 1.6 }) + L(-14, H, -14, 6, { w: 1.6 }) + L(-14, 20, X(m), 20, { c: C.gris, w: 1.3, d: '5 4' }) + L(X(m), H, X(m), 20, { c: C.gris, w: 1.3, d: '5 4' }) + ligne([[0, H], [X(m), 20], [X(2 * m), H]], { c: C.bleu, w: 3 }) + T(0, H + 20, '0') + T(X(m), H + 20, m) + T(X(2 * m), H + 20, 2 * m) + T(-21, 25, `1/${m}`, { a: 'end' });
            const [un, dx] = pick([['un bus, puis un tramway', 'Chacun passe'], ['un métro, puis un autre métro', 'Chacun passe'], ['une navette, puis un bus', 'Chacun passe']]);
            return exo({
              title: 'Deux attentes à la suite', skill: 'Calculer une probabilité comme une aire de triangle',
              statement: `Pour aller au travail, on prend ${un}. ${dx} toutes les $${m}$ minutes. On admet que l'attente totale $X$, en minutes, a la densité ci-dessous.${fig(`Densité sur [0 ; ${2 * m}] : ligne brisée qui monte du point (0 ; 0) au point (${m} ; 1/${m}), puis redescend au point (${2 * m} ; 0).`, dessin)}Quelle est la probabilité d'attendre ${v === 'moins' ? 'moins' : 'plus'} de $${c}$ minutes en tout ?${NOMBRE}`, answer: rep(...A),
              hint1: `Place $${c}$ sur l'axe horizontal. Quelle partie de la figure correspond à l'événement ?`, hint2: `Le petit triangle situé à ${gauche ? 'gauche' : 'droite'} de $${c}$ a pour base $${d}$. Sa hauteur est proportionnelle à sa base.`,
              solution: `On calcule l'aire du triangle situé à ${gauche ? 'gauche' : 'droite'} de $${c}$. Sa base est $${gauche ? c : `${2 * m} - ${c} = ${d}`}$.\n\nLa hauteur vaut $${frac(1, m)}$ pour une base de $${m}$, donc ici $${d} \\times ${frac(1, m * m)} = ${fr(d, m * m)}$.\n\nL'aire du triangle est $\\dfrac{1}{2} \\times ${d} \\times ${fr(d, m * m)} = ${fr(n, D)}$.${direct ? '\n\nC\'est la probabilité cherchée.' : `\n\nL'aire totale vaut $1$, donc la probabilité cherchée est $1 - ${fr(n, D)} = ${fr(D - n, D)}$.`}`,
              fautes: [{ a: [rep(c, 2 * m), rep(2 * m - c, 2 * m)], m: 'Tu as pris la même hauteur partout. Ici, la densité n\'est pas constante : la hauteur du petit triangle dépend de sa base.' }, { a: rep(D - A[0], D), m: CONTRAIRE }, { a: [rep(n, m * m), rep(Math.abs(m * m - n), m * m)], m: 'Vérifie l\'aire du petit triangle : base fois hauteur, divisé par $2$.' }]
            });
          },
          () => { // retrouver p à partir de P(X > k) ou P(X ≤ k)
            const [q, k] = cherche(() => [pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), pick([2, 2, 3])], ([a, b]) => a !== 0.5 && !(a === 0.6 && b === 3)), S = r6(q ** k), sup = Math.random() < 0.5, donne = sup ? S : r6(1 - S), p = r6(1 - q), E = [0.1, 0.2, 0.4, 0.8].includes(p) && Math.random() < 0.6;
            const [intro, es] = pick([['Un vieux lecteur de cartes lit une carte avec la même probabilité $p$ à chaque passage, indépendamment des autres.', 'passages'], ['Un robot attrape une balle avec la même probabilité $p$ à chaque essai, indépendamment des autres.', 'essais'], ['Chaque graine d\'un lot germe avec la même probabilité $p$, indépendamment des autres. On les teste une par une.', 'graines']]);
            const que = es === 'graines' ? 'le nombre de graines testées jusqu\'à la première qui germe' : `le nombre ${es === 'essais' ? 'd\'essais' : 'de passages'} jusqu'au premier succès`;
            return exo({
              title: 'Retrouver une loi géométrique', skill: 'Déterminer le paramètre d\'une loi géométrique à partir d\'une probabilité',
              statement: `${intro} On note $X$ ${que}. On sait que $P(X ${sup ? '>' : '\\le'} ${k}) = ${nb(donne)}$. ${E ? 'En déduire l\'espérance $E(X)$.' : 'En déduire la valeur de $p$.'}\n\n*Ne pas arrondir.*`, answer: rep(E ? r6(1 / p) : p),
              hint1: sup ? `Traduis $X > ${k}$ par une phrase : que s'est-il passé aux $${k}$ premiers essais ?` : `Passe à l'événement contraire : que vaut $P(X > ${k})$ ?`, hint2: `La probabilité de $${k}$ échecs de suite est $(1 - p)^{${k}} = ${nb(S)}$. Quel nombre positif a pour ${k === 2 ? 'carré' : 'cube'} $${nb(S)}$ ?`,
              solution: `${sup ? '' : `L'événement contraire donne $P(X > ${k}) = 1 - ${nb(donne)} = ${nb(S)}$.\n\n`}$X > ${k}$ signifie que les $${k}$ premiers essais échouent : $(1 - p)^{${k}} = ${nb(S)}$.\n\nComme $1 - p$ est positif et que $${nb(q)}^${k} = ${nb(S)}$, on a $1 - p = ${nb(q)}$, donc $p = ${nb(p)}$.${E ? `\n\nEnfin, $E(X) = \\dfrac{1}{p} = \\dfrac{1}{${nb(p)}} = ${nb(r6(1 / p))}$.` : ''}`,
              fautes: E ? [{ a: p, m: 'C\'est le paramètre $p$. Il reste à calculer l\'espérance.' }, { a: [ar(1 / q, 2), ar(1 / q, 1), ar(1 / q)], m: 'Tu as pris l\'inverse de la probabilité d\'un échec. L\'espérance est l\'inverse de celle d\'un succès.' }] : [{ a: q, m: 'C\'est la probabilité d\'un échec, $1 - p$. On demande celle d\'un succès.' }, { a: [r6(1 - S)], m: `C'est la probabilité d'au moins un succès en $${k}$ essais. On demande celle d'un succès à **chaque** essai.` }, { a: [ar(S / k), ar((1 - S) / k), ar(1 - S / k)], m: `Tu as divisé par $${k}$. Des essais indépendants donnent un produit, donc une puissance.` }]
            });
          },
          () => { // moyenne affichée par une simulation
            const v = pick(['ent', 'zero', 'uni', 'exp', 'geo', 'geo2']), d = (z) => String(z);
            let corps, A, loi, F;
            if (v === 'ent' || v === 'zero') { const n = rnd(5, 20), z = v === 'zero'; corps = [`    return int(${n} * random())${z ? '' : ' + 1'}`]; A = z ? (n - 1) / 2 : (n + 1) / 2; loi = `La fonction int garde la partie entière : le résultat est un entier de $${z ? 0 : 1}$ à $${z ? n - 1 : n}$, et ces $${n}$ valeurs sont équiprobables.\n\nLa moyenne est $\\dfrac{${z ? 0 : 1} + ${z ? n - 1 : n}}{2} = ${nb(A)}$`; F = [{ a: n / 2, m: 'Fais attention à la plus petite et à la plus grande valeur que int peut donner ici : la moyenne est au milieu des deux.' }, { a: String(n), m: 'Cherche la plus petite et la plus grande valeur possibles, puis leur milieu.' }, { a: z ? (n + 1) / 2 : (n - 1) / 2, m: 'Écris la liste des entiers que la fonction peut renvoyer. Par quel nombre commence-t-elle ?' }]; }
            if (v === 'uni') { const [a, l] = [rnd(2, 9), rnd(3, 12)]; corps = [`    return ${a} + ${l} * random()`]; A = a + l / 2; loi = `Le nombre renvoyé suit la loi uniforme sur $[${a} ; ${a + l}]$.\n\nSon espérance est $\\dfrac{${a} + ${a + l}}{2} = ${nb(A)}$`; F = [{ a: (a + l) / 2, m: `Tu as pris $${a}$ et $${l}$ pour les bornes de l'intervalle. Que renvoie la fonction quand random() est proche de $1$ ?` }, { a: String(a + l), m: 'C\'est la plus grande valeur possible. On demande une moyenne.' }, { a: l / 2, m: `Tu as oublié d'ajouter $${a}$ : l'intervalle ne commence pas à $0$.` }]; }
            if (v === 'exp') { const a = pick([0.2, 0.25, 0.4, 0.5, 4, 5, 8]); corps = [`    return -log(1 - random()) / ${d(a)}`]; A = r6(1 / a); loi = `Cette formule simule la loi exponentielle de paramètre $\\lambda = ${nb(a)}$.\n\nSon espérance est $\\dfrac{1}{${nb(a)}} = ${nb(A)}$`; F = [{ a, m: 'C\'est le paramètre $\\lambda$ de la loi simulée. La moyenne est son inverse.' }, { a: [ar(Math.LN2 / a, 2), ar(Math.LN2 / a)], m: 'C\'est la médiane de la loi simulée. Le programme affiche une moyenne.' }]; }
            if (v === 'geo' || v === 'geo2') { const p = pick(v === 'geo' ? [0.1, 0.32, 0.4, 0.8] : [0.1, 0.4, 0.8]), g = v === 'geo2'; corps = ['    n = 1', `    while random() ${g ? '<' : '>='} ${d(g ? r6(1 - p) : p)}:`, '        n = n + 1', '    return n']; A = r6(1 / p); loi = `La boucle s'arrête quand random() est ${g ? 'au moins égal à' : 'plus petit que'} $${nb(g ? r6(1 - p) : p)}$, donc avec la probabilité $${nb(p)}$. La fonction renvoie le rang du premier succès : c'est la loi géométrique de paramètre $${nb(p)}$.\n\nSon espérance est $\\dfrac{1}{${nb(p)}} = ${nb(A)}$`; F = [{ a: [ar(1 / (1 - p), 2), ar(1 / (1 - p), 1), ar(1 / (1 - p))], m: 'Tu as pris l\'inverse de la probabilité de **continuer** la boucle. L\'espérance est l\'inverse de celle de s\'arrêter.' }, { a: r6(1 / p - 1), m: 'C\'est le nombre moyen de passages dans la boucle. La variable n commence à $1$.' }, { a: p, m: 'C\'est la probabilité de s\'arrêter à un essai donné. Le programme affiche un nombre moyen d\'essais.' }]; }
            return exo({
              title: 'Moyenne affichée par une simulation', skill: 'Reconnaître une loi simulée en Python',
              statement: `On exécute ce programme.${programme(['from random import random', ...(v === 'exp' ? ['from math import log'] : []), '', 'def essai():', ...corps, '', 's = 0', 'for i in range(100000):', '    s = s + essai()', 'print(s / 100000)'], 'python')}La valeur affichée change à chaque exécution, mais elle est presque toujours très proche de l'espérance de la variable simulée. Quelle est cette espérance ?`, answer: rep(A),
              hint1: 'Quelle loi la fonction essai() simule-t-elle ? Cherche les valeurs qu\'elle peut renvoyer.', hint2: v === 'exp' ? 'C\'est la simulation d\'une loi exponentielle : où se trouve son paramètre dans la formule ? En Python, log est le logarithme népérien.' : /geo/.test(v) ? 'Avec quelle probabilité la boucle s\'arrête-t-elle à chaque essai ?' : 'random() donne un nombre entre $0$ et $1$. Quelles sont les valeurs extrêmes du résultat ?',
              solution: `${loi}.\n\nD'après la loi des grands nombres, la moyenne de $100\\,000$ simulations est très probablement voisine de cette espérance.`, fautes: F
            });
          }
        ],
        4: [
          () => { // coût d'une garantie
            const [obj, E, g, B, R] = cherche(() => { const [o, a, b, c, d] = pick([['un aspirateur', 6, 10, [35, 60], [50, 90]], ['un lave-linge', 9, 14, [90, 140], [110, 180]], ['une imprimante', 5, 9, [25, 45], [40, 70]], ['un vélo électrique', 8, 15, [200, 350], [180, 300]], ['une cafetière', 5, 9, [20, 40], [30, 60]]]); return [o, rnd(a, b), rnd(2, 3), 5 * rnd(c[0] / 5, c[1] / 5), 5 * rnd(d[0] / 5, d[1] / 5)]; }, ([, e, t, m, z]) => { const x = m - z * (1 - Math.exp(-t / e)); return x > 5 && m !== z && net(x, 2); });
            const P = 1 - Math.exp(-g / E), A = ar(B - R * P, 2);
            return exo({
              title: 'Bénéfice moyen avec une garantie', skill: 'Utiliser une espérance pour prendre une décision',
              statement: `Un magasin vend ${obj}. La durée $T$ avant la première panne, en années, suit une loi exponentielle d'espérance $${E}$. Chaque vente rapporte $${B}$ €. Si la première panne arrive pendant les $${g}$ ans de garantie, le magasin paie une réparation à $${R}$ €, une seule fois. Quel est le bénéfice moyen par vente, en euros ?\n\n*Arrondir au centime.*`, answer: A.toFixed(2).replace('.', ','),
              hint1: 'Combien le magasin gagne-t-il s\'il n\'y a pas de panne pendant la garantie ? Et s\'il y en a une ?', hint2: `Le magasin paie la réparation avec la probabilité $P(T \\le ${g}) = 1 - e^{-${g}/${E}}$. Combien paie-t-il alors en moyenne ?`,
              solution: `Le paramètre est $\\lambda = ${frac(1, E)}$. La probabilité d'une panne pendant la garantie est $P(T \\le ${g}) = 1 - e^{-${g}/${E}} \\approx ${nb(ar(P, 4))}$.\n\nLe coût moyen des réparations est $${R} \\times \\left(1 - e^{-${g}/${E}}\\right) \\approx ${nb(ar(R * P, 2))}$ € par vente.\n\nLe bénéfice moyen est $${B} - ${R}\\left(1 - e^{-${g}/${E}}\\right) \\approx ${A.toFixed(2).replace('.', '{,}')}$ €.`,
              fautes: [{ a: ar(R * P, 2), m: 'C\'est le coût moyen des réparations. Il reste à le retirer de ce que rapporte la vente.' }, { a: ar(B - R * (1 - P), 2), m: 'Tu as utilisé la probabilité qu\'il n\'y ait **pas** de panne pendant la garantie.' }, { a: String(B - R), m: 'C\'est le résultat d\'une vente suivie d\'une réparation. Toutes les ventes ne sont pas dans ce cas.' }, { a: ar(B - R * g / E, 2), m: 'Tu as fait comme si la probabilité d\'une panne était proportionnelle à la durée. Utilise $1 - e^{-\\lambda t}$.' }, { a: ar(B * (1 - P), 2), m: 'Quand une panne arrive, la vente rapporte quand même : seul le prix de la réparation est à retirer.' }]
            });
          },
          () => { // première panne de plusieurs appareils
            const k = Math.random() < 0.5;
            const [n, E, A] = cherche(() => { const m = rnd(3, 12), e = pick([12, 15, 18, 20, 24, 30, 36, 40]); return [m, e, e / m]; }, ([m, , a]) => Number.isInteger(a * 2) && a > 1 && a !== m), [a, b] = pick([[12, 6], [20, 5], [15, 10], [30, 20], [12, 4], [24, 8], [30, 6], [40, 10], [18, 9], [28, 21], [36, 18], [45, 30], [24, 12]]), c = a * b / (a + b);
            const [ob, un] = pick([['pompes', 'La station de pompage d\'un village'], ['ventilateurs', 'Le système d\'aération d\'un immeuble'], ['capteurs', 'Le système d\'alarme d\'un musée']]);
            const deux = { pompes: 'deux pompes', ventilateurs: 'deux ventilateurs', capteurs: 'deux capteurs' }[ob], R = k ? A : c, le = k ? `les $${n}$ ${ob}` : `les ${deux}`, lam = k ? `${frac(n, E)}` : `${frac(1, a)} + ${frac(1, b)} = ${fr(a + b, a * b)}`;
            return exo({
              title: 'Première panne d\'une installation', skill: 'Reconnaître la loi de la plus petite de plusieurs durées',
              statement: `${un} utilise ${k ? `$${n}$ ${ob} identiques` : deux}. Leurs durées de fonctionnement avant panne, en années, sont indépendantes et suivent ${k ? `la loi exponentielle d'espérance $${E}$` : `des lois exponentielles d'espérances $${a}$ et $${b}$`}. On note $Z$ la durée avant la **première** panne de l'installation. Calculer $E(Z)$, en années.\n\n*Ne pas arrondir.*`, answer: rep(R),
              hint1: `L'événement $Z > t$ signifie que ${le} fonctionnent encore à l'instant $t$. Exprime $P(Z > t)$.`, hint2: `Multiplie les probabilités, puis écris le produit avec une seule exponentielle : tu reconnaîtras la loi de $Z$.`,
              solution: `$Z > t$ signifie que ${le} fonctionnent encore à l'instant $t$. Les durées sont indépendantes, donc les probabilités se multiplient :\n$$P(Z > t) = ${k ? `\\left(e^{-\\frac{t}{${E}}}\\right)^{${n}} = e^{-\\frac{${n}}{${E}}t}` : `e^{-\\frac{t}{${a}}} \\times e^{-\\frac{t}{${b}}} = e^{-\\left(\\frac{1}{${a}} + \\frac{1}{${b}}\\right)t}`}$$\n\n$Z$ suit donc la loi exponentielle de paramètre $\\lambda = ${lam}$.\n\n$E(Z) = \\dfrac{1}{\\lambda} = ${nb(R)}$ ans. En moyenne, elle arrive plus tôt que la panne d'un appareil seul.`,
              fautes: k ? [{ a: String(E), m: 'C\'est la durée moyenne pour un seul appareil. Avec plusieurs appareils, la première panne peut-elle arriver aussi tard en moyenne ?' }, { a: String(E * n), m: 'Tu as multiplié. Plus il y a d\'appareils, plus la première panne arrive tôt.' }, { a: rep(n, E), m: 'C\'est le paramètre de la loi de $Z$. L\'espérance est son inverse.' }]
                : [{ a: rep(a + b, 2), m: 'C\'est la moyenne des deux espérances. La première panne arrive plus tôt : cherche la loi de $Z$.' }, { a: String(b), m: 'C\'est la durée moyenne de l\'appareil le moins solide. L\'autre peut tomber en panne avant lui.' }, { a: rep(a + b, a * b), m: 'C\'est le paramètre de la loi de $Z$. L\'espérance est son inverse.' }, { a: rep(1, a + b), m: 'Tu as additionné les espérances. Ce sont les paramètres, leurs inverses, qui s\'additionnent.' }, { a: String(a + b), m: 'Tu as additionné les deux espérances : ce serait la durée moyenne si le deuxième appareil démarrait après la panne du premier.' }]
            });
          },
          () => { // tige cassée au hasard
            const v = pick(['fois', 'fois', 'min', 'diff']), [o, Lg] = pick([['Un spaghetti sec', 25], ['Une baguette de verre', 30], ['Une branche de fusain', 15], ['Un bâton de craie', 8], ['Une mine de crayon', 6]]), p = prenom();
            const k = rnd(2, 8), m = cherche(() => rnd(1, Math.floor(Lg / 2) - 1), (z) => 4 * z !== Lg && 3 * z !== Lg), d = cherche(() => rnd(1, Lg - 2), (z) => 2 * z !== Lg && 3 * z !== Lg && 5 * z !== 3 * Lg && 3 * z !== 2 * Lg), A = v === 'fois' ? [2, k + 1] : v === 'min' ? [Lg - 2 * m, Lg] : [Lg - d, Lg];
            const Q = v === 'fois' ? `le plus long morceau mesure au moins $${k}$ fois la longueur du plus court` : v === 'min' ? `les deux morceaux mesurent chacun au moins $${m}$ cm` : `la différence entre les longueurs des deux morceaux dépasse $${d}$ cm`;
            return exo({
              title: 'Casser une baguette au hasard', skill: 'Traduire un événement par un ou deux intervalles',
              statement: `${o} de $${Lg}$ cm se casse en deux, en un point choisi au hasard. La distance $X$ entre ce point et l'extrémité gauche, en cm, suit la loi uniforme sur $[0 ; ${Lg}]$. Quelle est la probabilité que ${Q} ?${NOMBRE}`, answer: rep(...A),
              hint1: 'Dessine un segment. Où peut se trouver le point de cassure ? Pense à l\'extrémité gauche et à l\'extrémité droite.', hint2: v === 'fois' ? `Suppose d'abord que le morceau de gauche est le plus court : quand a-t-on $${Lg} - X \\ge ${k}X$ ?` : v === 'min' ? `Les morceaux mesurent $X$ et $${Lg} - X$. Écris les deux inégalités.` : `Suppose d'abord que le morceau de gauche est le plus court : quand a-t-on $(${Lg} - X) - X > ${d}$ ?`,
              solution: v === 'min' ? `Il faut $X \\ge ${m}$ et $${Lg} - X \\ge ${m}$, donc $${m} \\le X \\le ${Lg - m}$.\n\nCet intervalle a pour longueur $${Lg - 2 * m}$. La probabilité est $${frac(Lg - 2 * m, Lg)}${G.gcd(Lg - 2 * m, Lg) > 1 ? ` = ${fr(Lg - 2 * m, Lg)}` : ''}$.`
                : v === 'fois' ? `**Morceau de gauche le plus court.** $${Lg} - X \\ge ${k}X$ donne $${k + 1}X \\le ${Lg}$, soit $X \\le ${frac(Lg, k + 1)}$. La probabilité est $${frac(Lg, k + 1)} \\div ${Lg} = ${frac(1, k + 1)}$.\n\n**Morceau de droite le plus court.** Par symétrie, la probabilité est la même.\n\nCes deux cas sont incompatibles : la probabilité est $2 \\times ${frac(1, k + 1)} = ${fr(2, k + 1)}$. La longueur de départ n'intervient pas.`
                  : `**Morceau de gauche le plus court.** $(${Lg} - X) - X > ${d}$ donne $2X < ${Lg - d}$, soit $X < ${fr(Lg - d, 2)}$. La probabilité est $${fr(Lg - d, 2)} \\div ${Lg} = ${fr(Lg - d, 2 * Lg)}$.\n\n**Morceau de droite le plus court.** Par symétrie, la probabilité est la même.\n\nCes deux cas sont incompatibles : la probabilité est $2 \\times ${fr(Lg - d, 2 * Lg)} = ${fr(Lg - d, Lg)}$.`,
              fautes: v === 'min' ? [{ a: rep(Lg - m, Lg), m: 'Tu as traité une seule extrémité. L\'autre morceau doit aussi être assez long.' }, { a: rep(2 * m, Lg), m: CONTRAIRE }, { a: rep(m, Lg), m: 'C\'est la probabilité que le morceau de gauche soit trop court. Relis l\'événement.' }] : v === 'fois' ? [{ a: rep(1, k + 1), m: 'Tu as traité un seul cas. Le morceau le plus court peut être à gauche ou à droite.' }, { a: rep(1, k), m: `Si le plus long mesure $${k}$ fois le plus court, en combien de parts égales la longueur totale est-elle partagée ?` }, ...(k > 3 ? [{ a: rep(k - 1, k + 1), m: CONTRAIRE }] : []), ...(k > 2 ? [{ a: rep(2, k), m: `Si le plus long mesure $${k}$ fois le plus court, la longueur totale ne se partage pas en $${k}$ parts égales. Résous l'inégalité $${Lg} - X \\ge ${k}X$.` }] : [])]
                : [{ a: rep(Lg - d, 2 * Lg), m: 'Tu as traité un seul cas. Le morceau le plus court peut être à gauche ou à droite.' }, { a: rep(d, Lg), m: CONTRAIRE }, { a: rep(Math.abs(Lg - 2 * d), Lg), m: 'La différence des longueurs n\'est pas la distance entre le point de cassure et une extrémité. Écris les deux longueurs avec $X$.' }]
            });
          },
          () => { // démonstrations du chapitre
            const P = pick([
              ['Soit $X$ une variable à valeurs dans $\\{1 ; 2 ; 3 ; \\dots\\}$, sans mémoire. On note $q = P(X > 1)$, avec $0 < q < 1$. On veut montrer que $X$ suit une loi géométrique.', [
                'L\'absence de mémoire donne $P(X > k + 1) = q \\times P(X > k)$ pour tout entier naturel $k$.', 'La suite des $P(X > k)$ est donc géométrique de raison $q$, et son premier terme est $P(X > 0) = 1$.', 'On obtient alors son terme général : $P(X > k) = q^k$.', 'On remplace dans $P(X = k) = P(X > k - 1) - P(X > k)$, ce qui donne $q^{k - 1} - q^k$.', 'On factorise ce résultat : $q^{k - 1}(1 - q)$. C\'est la loi géométrique de paramètre $1 - q$.'], 'une variable à valeurs entières sans mémoire a des probabilités $P(X > k)$ en suite géométrique']
              , ['$T$ suit la loi exponentielle de paramètre $\\lambda$. On veut montrer que $P_{T > s}(T > s + t) = P(T > t)$ pour tous réels positifs $s$ et $t$.', [
                'La formule des probabilités conditionnelles donne un quotient. Son numérateur est la probabilité de l\'intersection de $T > s$ et de $T > s + t$.', 'Comme $T > s + t$ entraîne $T > s$, ce numérateur est simplement $P(T > s + t)$.', 'On écrit les deux termes du quotient avec des exponentielles : $\\dfrac{e^{-\\lambda(s + t)}}{e^{-\\lambda s}}$.', 'On simplifie cette fraction : il reste $e^{-\\lambda t}$.', 'On reconnaît $P(T > t)$.'], 'dans le quotient, tout ce qui dépend de $s$ se simplifie']
              , ['$U$ suit la loi uniforme sur $[0 ; 1]$ et $T = -\\dfrac{\\ln(1 - U)}{\\lambda}$, avec $\\lambda > 0$. On veut montrer que $T$ suit une loi exponentielle. Soit $t \\ge 0$.', [
                'L\'événement $T \\le t$ s\'écrit $-\\dfrac{\\ln(1 - U)}{\\lambda} \\le t$.', 'On multiplie par $-\\lambda$, qui est négatif : $\\ln(1 - U) \\ge -\\lambda t$.', 'On applique la fonction exponentielle, qui est croissante : $1 - U \\ge e^{-\\lambda t}$.', 'On isole $U$ : $U \\le 1 - e^{-\\lambda t}$.', 'Comme $U$ suit la loi uniforme sur $[0 ; 1]$, cet événement a pour probabilité $1 - e^{-\\lambda t}$.'], 'on transforme l\'inégalité sur $T$ en une inégalité sur $U$, dont on connaît la loi']
              , ['On veut montrer que $f(x) = \\lambda e^{-\\lambda x}$, avec $\\lambda > 0$, est une densité sur $[0 ; +\\infty[$. On a déjà vérifié que $f$ est continue et positive.', [
                'On trouve une primitive de $f$ : $x \\mapsto -e^{-\\lambda x}$.', 'On calcule grâce à elle l\'intégrale de $f$ entre $0$ et $t$ : elle vaut $1 - e^{-\\lambda t}$.', 'Quand $t$ tend vers $+\\infty$, cette intégrale tend vers $1$.', 'L\'aire totale sous la courbe est donc égale à $1$ : $f$ est une densité.'], 'sur $[0 ; +\\infty[$, l\'aire totale est la limite d\'une intégrale']
              , ['$X$ suit la loi uniforme sur $[a ; b]$. On veut montrer que $E(X) = \\dfrac{a + b}{2}$.', [
                'Par définition, $E(X)$ est l\'intégrale de $x \\mapsto \\dfrac{x}{b - a}$ entre $a$ et $b$.', 'On calcule cette intégrale avec la primitive $x \\mapsto \\dfrac{x^2}{2(b - a)}$ : on obtient $\\dfrac{b^2 - a^2}{2(b - a)}$.', 'On factorise le numérateur de cette fraction : $b^2 - a^2 = (b - a)(b + a)$.', 'On simplifie par $b - a$, qui n\'est pas nul : il reste $\\dfrac{a + b}{2}$.'], 'l\'espérance d\'une loi à densité s\'obtient en intégrant $x\\,f(x)$']
            ]);
            return ordre({ titre: 'Démonstration à remettre dans l\'ordre', competence: 'Reconstituer une démonstration du chapitre', sujet: P[0], etapes: P[1], retenir: `${P[2][0].toUpperCase()}${P[2].slice(1)}.`, indice: 'Cherche l\'étape qui part seulement des données. Chaque étape suivante utilise le résultat de la précédente.' });
          }
        ]
      };
    }
  });
})();

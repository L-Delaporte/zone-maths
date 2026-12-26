/**
 * « Trouver l'erreur » : travaux d'élèves fictifs contenant une erreur fréquente, 2nde à Terminale (options comprises).
 *
 * Même principe que js/erreursCollege.js : chaque méthode ['erreur_' + id](palier) renvoie la description lue par
 * _errorQuestion (js/generatorsCore.js). Une ligne est un texte contenant une relation, ou { t: texte affiché, c: relation vérifiée }.
 * type 'equivalence' : chaque ligne a les mêmes solutions que la première. v.xs : valeurs essayées pour la lettre (x, ou v.lettre) ;
 * v.dyn(x) : autres valeurs qui en dépendent ; v.radians : cosinus et sinus en radians.
 * scripts/tests/test_erreurs.js relit les lignes et retrouve seul le rang de l'erreur.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const dec = (x) => G.formatDecimal(x);
  const txt = (x) => G.formatDecimal(x, { text: true });
  const r4 = (x) => Math.round(x * 1e4) / 1e4;
  const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
  const ff = (n, d) => G.formatFraction(n, d);
  const qa = (n, d) => G.fracAnswer(n, d);
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const par = (n) => (n < 0 ? `(${n})` : String(n));
  const poly = (...c) => G.formatPoly(c);
  const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
  const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
  const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
  const XS = [-3, -1.5, 0.5, 1, 2, 4];
  /** Valeurs d'essai pour une équivalence : de -30 à 30, plus les solutions */
  const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
  const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';

  Object.assign(window.MathsGenerators, {
    // ===================================================================== Seconde
    erreur_2N1() {
      if (Math.random() < 0.5) {
        const c = pick([1, 3, 5, 7]), r = (c * c - 1) / 2, fin = r ? ` + ${r}` : '';
        return {
          type: 'relations', sujet: 'carré d\'un nombre impair', intro: `Soit $n$ un entier et $A = (2n + ${c})^2$, le carré d'un nombre impair. ${nom()} veut montrer que $A$ est impair.`, fausse: 2,
          v: { xs: [-3, 1, 2, 5], lettre: 'n', dyn: (n) => ({ A: (2 * n + c) ** 2 }) },
          lignes: [`$A = (2n + ${c})(2n + ${c})$`, `$A = 4n^2 + ${c * c}$`, { t: `$A = 2(2n^2${fin}) + 1$, donc $A$ est impair.`, c: `4n^2 + ${c * c} = 2(2n^2${fin}) + 1` }],
          pourquoi: 'Le carré d\'une somme contient un double produit : $(a + b)^2 = a^2 + 2ab + b^2$. La conclusion est vraie, mais cette démonstration ne la prouve pas.',
          correction: `$A = 4n^2 + ${4 * c}n + ${c * c} = 2(2n^2 + ${2 * c}n${fin}) + 1$ : ce nombre est bien impair.`,
          demande: 'Quelle est l\'expression développée et réduite de $A$ ?', reponse: `4n^2 + ${4 * c}n + ${c * c}`, cible: 'A', plus: { answerType: 'developpement', placeholder: 'Par exemple 3n^2 + 7n + 2' },
          indice: 'Teste chaque ligne avec $n = 1$.', indice2: 'Développe le produit de la première ligne : combien de termes obtiens-tu ?'
        };
      }
      const q = rnd(1, 9), r = rnd(1, 2), n = 3 * q + r, ch = r === 1 ? '33' : '67';
      return {
        type: 'relations', sujet: 'nombre rationnel ou décimal', intro: `${nom()} veut montrer que $${fr(n, 3)}$ est un nombre décimal.`, fausse: 3,
        lignes: [`$${n} = 3 \\times ${q} + ${r}$`, `$${fr(n, 3)} = ${q} + ${fr(r, 3)}$`, `$${fr(n, 3)} = ${q}{,}${ch}$`, { t: `$${q}{,}${ch} = ${fr(`${q}${ch}`, 100)}$, donc $${fr(n, 3)}$ est décimal.`, c: `${n}/3 = ${q}${ch}/100` }],
        pourquoi: `$${q}{,}${ch}$ est une valeur **approchée** : $3 \\times ${q}{,}${ch} = ${dec(3 * (q + +ch / 100))}$, et non $${n}$.`,
        correction: `$${fr(n, 3)} \\approx ${q}{,}${ch}$. Ce nombre est rationnel, mais il n'est pas décimal : son écriture décimale ne s'arrête jamais.`,
        demande: `Pour la trouver, on vérifie la troisième ligne. Combien vaut $3 \\times ${q}{,}${ch}$ ?`, reponse: txt(r4(3 * (q + ch / 100))), cible: `3*${q}.${ch}`,
        indice: 'Multiplie chaque résultat par $3$.', indice2: 'Distingue le signe $=$ et le signe $\\approx$.'
      };
    },

    erreur_2N2() {
      const a = rnd(2, 5), b = rnd(2, 7), c = rnd(2, 9);
      if (Math.random() < 0.6) {
        return {
          type: 'calcul', sujet: 'carré d\'une différence', intro: `Voici le développement ${de(nom())}.`, fausse: 2,
          lignes: [`$(${a}x - ${b})^2 + ${c}x$`, `$= ${a * a}x^2 - ${b * b} + ${c}x$`, `$= ${poly(a * a, c, -b * b)}$`],
          pourquoi: `$(a - b)^2 = a^2 - 2ab + b^2$ : il manque le double produit, et le carré de $${b}$ est précédé du signe $+$.`,
          correction: `$(${a}x - ${b})^2 = ${poly(a * a, -2 * a * b, b * b)}$, donc l'expression est égale à $${poly(a * a, c - 2 * a * b, b * b)}$.`,
          demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: poly(a * a, c - 2 * a * b, b * b), plus: { answerType: 'developpement', placeholder: 'Par exemple x^2 - 5x + 4' },
          indice: 'Teste les lignes avec $x = 0$.', indice2: 'Écris le carré comme un produit de deux parenthèses.'
        };
      }
      const k = rnd(2, 9), m = k * rnd(2, 5);
      return {
        type: 'calcul', sujet: 'simplifier un quotient', intro: `Voici la simplification ${de(nom())}.`, fausse: 2,
        lignes: [`$${fr(`${k}x + ${m}`, k)}$`, `$= x + ${m}$`],
        pourquoi: `On ne peut simplifier que par un **facteur** du numérateur entier : $${k}x + ${m} = ${k}(x + ${m / k})$.`,
        correction: `$${fr(`${k}(x + ${m / k})`, k)} = x + ${m / k}$.`,
        demande: 'Quelle est l\'expression simplifiée juste ?', reponse: `x + ${m / k}`, plus: { answerType: 'developpement', placeholder: 'Par exemple x + 8' },
        indice: 'Teste les deux lignes avec $x = 0$.', indice2: 'Factorise le numérateur avant de simplifier.'
      };
    },

    erreur_2N3() {
      const a = rnd(1, 8), b = a + rnd(2, 9), c = rnd(1, 9, [b - a]);
      return {
        type: 'calcul', sujet: 'valeur absolue', intro: `Voici le calcul ${de(nom())}.`, fausse: 3,
        lignes: [`$|${a} - ${b}| + ${c}$`, `$= |${a - b}| + ${c}$`, `$= ${a - b} + ${c}$`, `$= ${a - b + c}$`],
        pourquoi: `Une valeur absolue est une distance, donc un nombre positif : $|${a - b}| = ${b - a}$.`,
        correction: `$|${a - b}| + ${c} = ${b - a} + ${c} = ${b - a + c}$.`,
        demande: 'Quel est le résultat juste ?', reponse: b - a + c,
        indice: 'Que mesure $|a - b|$ sur la droite graduée ?', indice2: 'Une distance peut-elle être négative ?'
      };
    },

    erreur_2N4() {
      const k = rnd(2, 6), x0 = rnd(-6, 6, [0]), b = rnd(1, 9), d = b - k * x0;
      if (Math.random() < 0.6 && d !== 0) {
        return {
          type: 'equivalence', sujet: 'diviser une inéquation', intro: `${nom()} résout l'inéquation $-${k}x + ${b} \\leqslant ${d}$.`, fausse: 3, v: { xs: essais(x0) },
          lignes: [`$-${k}x + ${b} \\leqslant ${d}$`, `$-${k}x \\leqslant ${d - b}$`, `$x \\leqslant ${x0}$`],
          pourquoi: `On a divisé par $-${k}$, un nombre **négatif** : l'ordre s'inverse.`,
          correction: `$x \\geqslant ${x0}$ : l'ensemble des solutions est $[${x0} ; +\\infty[$.`,
          demande: 'Quel est l\'ensemble des solutions de l\'inéquation ?', reponse: `[${x0} ; +\\infty[`, plus: { answerType: 'intervalle', placeholder: 'Un intervalle, par exemple ]-∞ ; 12]' },
          indice: 'Choisis un nombre qui vérifie la dernière ligne et teste-le dans la première.', indice2: 'Dans quel cas change-t-on le sens d\'une inégalité ?'
        };
      }
      const m = rnd(2, 9), c = rnd(1, 9);
      return {
        type: 'equivalence', sujet: 'perdre une solution', intro: `${nom()} résout l'équation $x^2 + ${c} = ${m}x + ${c}$.`, fausse: 3, v: { xs: essais(0, m) },
        lignes: [`$x^2 + ${c} = ${m}x + ${c}$`, `$x^2 = ${m}x$`, `$x = ${m}$`],
        pourquoi: 'On a divisé par $x$, qui peut être **nul** : la solution $0$ a disparu.',
        correction: `$x^2 - ${m}x = 0$ équivaut à $x(x - ${m}) = 0$ : les solutions sont $0$ et $${m}$.`,
        demande: 'Combien de solutions l\'équation a-t-elle ?', reponse: 2, cible: '2',
        indice: 'Teste $x = 0$ dans chaque ligne.', indice2: 'Pour résoudre $x^2 = kx$, rassemble tout dans un membre et factorise.'
      };
    },

    erreur_2N5() {
      const a = pick([10, 20, 30, 40, 50]), b = pick([10, 20, 30, 40].filter((t) => t !== a)), k = r4((1 + a / 100) * (1 - b / 100));
      const s = a - b;
      return {
        type: 'relations', sujet: 'évolutions successives', intro: `Un prix augmente de $${a}\\,\\%$, puis baisse de $${b}\\,\\%$. ${nom()} cherche le coefficient multiplicateur global $k$.`, fausse: 3, v: { k },
        lignes: [{ t: `La hausse correspond au coefficient $1 + ${fr(a, 100)} = ${dec(1 + a / 100)}$.`, c: `1+${a}/100 = ${1 + a / 100}` }, { t: `La baisse correspond au coefficient $1 - ${fr(b, 100)} = ${dec(1 - b / 100)}$.`, c: `1-${b}/100 = ${1 - b / 100}` }, { t: `Au total, l'évolution est de $${a}\\,\\% - ${b}\\,\\% = ${s}\\,\\%$, donc $k = ${dec(1 + s / 100)}$.`, c: `k = ${1 + s / 100}` }],
        pourquoi: 'La baisse s\'applique au prix **déjà augmenté** : les pourcentages ne se soustraient pas, les coefficients se multiplient.',
        correction: `$k = ${dec(1 + a / 100)} \\times ${dec(1 - b / 100)} = ${dec(k)}$.`,
        demande: 'Combien vaut $k$ ?', reponse: txt(k), cible: 'k',
        indice: 'Essaie avec un prix de départ de $100$ €.', indice2: 'Sur quel prix la baisse est-elle calculée ?'
      };
    },

    erreur_2A1() {
      const r = rnd(2, 9), b = rnd(1, 9), c = r * r + b;
      return {
        type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 3, v: { xs: essais(r, -r) },
        lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 = ${r * r}$`, `$x = \\sqrt{${r * r}}$`, `$x = ${r}$`],
        pourquoi: `Deux nombres ont pour carré $${r * r}$ : $${r}$ et son opposé $-${r}$.`,
        correction: `$x = ${r}$ ou $x = -${r}$ : $${c}$ a deux antécédents.`,
        demande: `Quel antécédent de $${c}$ manque-t-il ?`, reponse: -r, cible: String(-r),
        indice: 'Calcule $f$ pour des nombres négatifs aussi.', indice2: 'Combien de fois une droite horizontale coupe-t-elle la parabole ?'
      };
    },

    erreur_2A2() {
      if (Math.random() < 0.6) {
        const p = rnd(-3, 4), bas = Math.random() < 0.4, M = bas ? rnd(-9, -4) : rnd(5, 12), a = p - rnd(2, 4), b = p + rnd(2, 4);
        const quoi = bas ? 'minimum' : 'maximum', signe = bas ? '\\geqslant' : '\\leqslant';
        return {
          type: 'relations', sujet: `lire un ${quoi}`, fausse: 2, v: { f: bas ? (x) => M + (x - p) ** 2 : (x) => M - (x - p) ** 2 },
          intro: `Une fonction $f$ est ${bas ? 'décroissante sur' : 'croissante sur'} $[${a} ; ${p}]$, puis ${bas ? 'croissante sur' : 'décroissante sur'} $[${p} ; ${b}]$, et $f(${p}) = ${M}$. ${nom()} cherche son ${quoi} sur $[${a} ; ${b}]$.`,
          lignes: [{ t: `Le ${quoi} de $f$ est atteint pour $x = ${p}$.`, c: `f(${a}) ${bas ? '\\geqslant' : '\\leqslant'} f(${p})` }, { t: `Le ${quoi} de $f$ est donc $${p}$.`, c: `f(${p}) = ${p}` }, { t: `Pour tout $x$ de $[${a} ; ${b}]$, on a $f(x) ${signe} ${p}$.`, c: `f(${p}) ${signe} ${p}` }],
          pourquoi: `Le ${quoi} est une **image** : c'est ${bas ? 'la plus petite' : 'la plus grande'} valeur de $f(x)$. Le nombre $${p}$ est celui pour lequel elle est atteinte.`,
          correction: `Le ${quoi} de $f$ sur $[${a} ; ${b}]$ est $f(${p}) = ${M}$, atteint pour $x = ${p}$.`,
          demande: `Quel est le ${quoi} de $f$ sur $[${a} ; ${b}]$ ?`, reponse: M, cible: `f(${p})`,
          indice: `Sur une courbe, un ${quoi} se lit-il sur l'axe des abscisses ou sur l'axe des ordonnées ?`, indice2: `Que vaut $f(x)$ au point ${bas ? 'le plus bas' : 'le plus haut'} de la courbe ?`
        };
      }
      const cr = Math.random() < 0.5;
      if (Math.random() < 0.5) {
        const x1 = rnd(-8, -5), x2 = rnd(-4, -1), a = x1 - rnd(1, 2), b = x2 + rnd(1, 3);
        return {
          type: 'relations', sujet: 'comparer deux images', intro: `Une fonction $f$ est strictement ${cr ? 'croissante' : 'décroissante'} sur $[${a} ; ${b}]$. ${nom()} compare $f(${x1})$ et $f(${x2})$.`, fausse: 2, v: { f: cr ? (x) => x : (x) => -x },
          lignes: [{ t: `$${x1}$ et $${x2}$ appartiennent à $[${a} ; ${b}]$.`, c: `${a} \\leqslant ${x1} < ${x2} \\leqslant ${b}` }, `$${x1} > ${x2}$`, { t: `$f$ est ${cr ? 'croissante' : 'décroissante'}, donc $f(${x1}) ${cr ? '>' : '<'} f(${x2})$.`, c: `f(${x1}) ${cr ? '>' : '<'} f(${x2})` }],
          pourquoi: `Sur la droite graduée, $${x1}$ est à gauche de $${x2}$ : c'est le plus petit des deux.`,
          correction: `$${x1} < ${x2}$ et $f$ est ${cr ? 'croissante' : 'décroissante'}, donc $f(${x1}) ${cr ? '<' : '>'} f(${x2})$.`,
          indice: 'Place les deux nombres sur une droite graduée.', indice2: 'Vérifie chaque ligne, sans te fier à la précédente.'
        };
      }
      const a = rnd(-5, 0), b = a + rnd(6, 10), x1 = a + rnd(1, 2), x2 = b - rnd(1, 2);
      return {
        type: 'relations', sujet: 'comparer deux images', intro: `Une fonction $f$ est strictement ${cr ? 'croissante' : 'décroissante'} sur $[${a} ; ${b}]$. ${nom()} compare $f(${x1})$ et $f(${x2})$.`, fausse: 3, v: { f: cr ? (x) => x : (x) => -x },
        lignes: [{ t: `$${x1}$ et $${x2}$ appartiennent à $[${a} ; ${b}]$.`, c: `${a} \\leqslant ${x1} < ${x2} \\leqslant ${b}` }, `$${x1} < ${x2}$`, { t: `$f$ est ${cr ? 'croissante' : 'décroissante'}, donc $f(${x1}) ${cr ? '>' : '<'} f(${x2})$.`, c: `f(${x1}) ${cr ? '>' : '<'} f(${x2})` }],
        pourquoi: cr ? 'Une fonction croissante range les images dans le **même** ordre que les nombres.' : 'Une fonction décroissante range les images dans l\'ordre **inverse** des nombres.',
        correction: `$f(${x1}) ${cr ? '<' : '>'} f(${x2})$.`,
        indice: 'Dessine une courbe qui convient et place les deux points.', indice2: `Quand on avance vers la droite, une courbe ${cr ? 'croissante monte' : 'décroissante descend'}.`
      };
    },

    erreur_2A3() {
      const r = rnd(2, 9), b = rnd(1, 9);
      if (Math.random() < 0.5) {
        return {
          type: 'equivalence', sujet: 'inéquation avec un carré', intro: `${nom()} résout l'inéquation $x^2 + ${b} \\leqslant ${r * r + b}$.`, fausse: 3, v: { xs: essais(r, -r) },
          lignes: [`$x^2 + ${b} \\leqslant ${r * r + b}$`, `$x^2 \\leqslant ${r * r}$`, `$x \\leqslant ${r}$`],
          pourquoi: `$-${r + 1}$ est inférieur à $${r}$, mais son carré dépasse $${r * r}$ : la fonction carré n'est pas croissante sur $\\mathbb{R}$.`,
          correction: `L'ensemble des solutions est $[-${r} ; ${r}]$.`,
          demande: 'L\'ensemble des solutions est un intervalle $[\\alpha ; ' + r + ']$. Combien vaut $\\alpha$ ?', reponse: -r, cible: String(-r),
          indice: 'Trace la parabole et la droite horizontale.', indice2: 'Teste un nombre négatif très éloigné de $0$.'
        };
      }
      const p = rnd(2, 5), q = p + rnd(1, 5);
      return {
        type: 'relations', sujet: 'comparer des inverses', intro: `${nom()} compare $A = ${fr(1, p)} + 1$ et $B = ${fr(1, q)} + 1$.`, fausse: 2, v: { A: 1 / p + 1, B: 1 / q + 1 },
        lignes: [`$0 < ${p} < ${q}$`, `$${fr(1, p)} < ${fr(1, q)}$`, '$A < B$'],
        pourquoi: 'La fonction inverse est **décroissante** sur $]0 ; +\\infty[$ : l\'ordre s\'inverse.',
        correction: `$${fr(1, p)} > ${fr(1, q)}$, donc $A > B$ : la différence $A - B = ${fr(1, p)} - ${fr(1, q)} = ${ff(q - p, p * q)}$ est positive.`,
        demande: `Combien vaut la différence $A - B$ ?${FRACTION}`, reponse: qa(q - p, p * q), cible: 'A - B',
        indice: 'Compare une part de gâteau partagé en $' + p + '$ et une part de gâteau partagé en $' + q + '$.', indice2: 'Quel est le sens de variation de la fonction inverse ?'
      };
    },

    erreur_2G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13]]);
      const x1 = -rnd(1, 5), y1 = rnd(-4, 5), x2 = x1 + a, y2 = y1 + b;
      if (x2 === 0) return this.erreur_2G1();
      const v = { AB: c };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'distance entre deux points', intro: `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, fausse: 3, v,
          lignes: [`$AB = \\sqrt{(${x2} - ${par(x1)})^2 + (${y2} - ${par(y1)})^2}$`, `$AB = \\sqrt{${a}^2 + ${b}^2}$`, `$AB = ${a} + ${b}$`, `$AB = ${a + b}$`],
          pourquoi: 'La racine carrée d\'une somme n\'est pas la somme des racines carrées.',
          correction: `$AB = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}$.`,
          demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB',
          indice: 'Calcule ce qui est sous la racine avant tout.', indice2: 'Dans un triangle rectangle, l\'hypoténuse est-elle égale à la somme des deux autres côtés ?'
        };
      }
      return {
        type: 'relations', sujet: 'soustraire une coordonnée négative', intro: `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, fausse: 2, v,
        lignes: [`$AB^2 = (${x2} - ${par(x1)})^2 + (${y2} - ${par(y1)})^2$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`],
        pourquoi: `$${x2} - ${par(x1)} = ${x2} + ${-x1} = ${a}$ : soustraire un nombre négatif, c'est ajouter son opposé.`,
        correction: `$AB^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $AB = ${c}$.`,
        demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB',
        indice: 'Refais chaque soustraction en plaçant les abscisses sur une droite graduée.', indice2: 'Attention aux signes : $a - (-b) = a + b$.'
      };
    },

    erreur_2G2() {
      const a = rnd(2, 6), b = rnd(1, 5), c = rnd(2, 6), d = rnd(1, 5);
      if (a * d === b * c) return this.erreur_2G2();
      return {
        type: 'relations', sujet: 'déterminant de deux vecteurs', intro: `On donne $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur déterminant $D$.`, fausse: 2, v: { D: a * d + b * c },
        lignes: [`$D = ${a} \\times ${d} - (-${b}) \\times ${c}$`, `$D = ${a * d} - ${b * c}$`, `$D = ${a * d - b * c}$`],
        pourquoi: `$-(-${b}) \\times ${c} = +${b * c}$ : les deux signes $-$ se compensent.`,
        correction: `$D = ${a * d} + ${b * c} = ${a * d + b * c}$. Il n'est pas nul : les vecteurs ne sont pas colinéaires.`,
        demande: 'Combien vaut $D$ ?', reponse: a * d + b * c, cible: 'D',
        indice: 'Calcule séparément $(-' + b + ') \\times ' + c + '$, puis soustrais.', indice2: 'Garde les parenthèses autour du nombre négatif jusqu\'au bout.'
      };
    },

    erreur_2G3() {
      const p = rnd(2, 5), q = p * rnd(2, 4), m = q / p, x = rnd(1, 4), y = rnd(-5, 9);
      const b = y - m * x;
      return {
        type: 'relations', sujet: 'pente d\'une droite', intro: `Une droite passe par $A(${x} ; ${y})$ et a pour vecteur directeur $\\vec{u}(${p} ; ${q})$. ${nom()} cherche son équation réduite $y = mx + p$.`, fausse: 2, v: { m },
        lignes: [{ t: `$\\vec{u}(${p} ; ${q})$ : quand $x$ augmente de $${p}$, $y$ augmente de $${q}$.`, c: `${p}*m = ${q}` }, `$m = ${fr(p, q)} = ${ff(p, q)}$`, { t: `L'équation est $y = ${ff(p, q)}x + p$, avec $${y} = ${ff(p, q)} \\times ${x} + p$.`, c: `m = ${p}/${q}` }],
        pourquoi: 'Le coefficient directeur est l\'augmentation de $y$ quand $x$ augmente de $1$ : l\'**ordonnée** du vecteur divisée par son abscisse.',
        correction: `$m = ${fr(q, p)} = ${m}$, et l'équation réduite est $y = ${poly(m, b)}$.`,
        demande: 'Combien vaut $m$ ?', reponse: m, cible: 'm',
        indice: 'Trace le vecteur à partir de $A$ : la droite est-elle très pentue ou peu pentue ?', indice2: 'Si $\\vec{u}(a ; b)$ dirige la droite, avec $a \\neq 0$, alors $m = \\frac{b}{a}$.'
      };
    },

    erreur_2S1() {
      const n = pick([10, 14, 18]), k = Math.ceil(n / 4);
      const s = [rnd(1, 4)];
      while (s.length < n) s.push(s[s.length - 1] + rnd(1, 3));
      return {
        type: 'relations', sujet: 'premier quartile', intro: `Voici une série ordonnée de $${n}$ valeurs : $${s.join('$ ; $')}$. ${nom()} cherche le premier quartile $Q_1$.`, fausse: 2, v: { Q_1: s[k - 1] },
        lignes: [`$${n} \\div 4 = ${dec(n / 4)}$`, { t: `On garde la partie entière : $Q_1$ est la ${k - 1}e valeur.`, c: `${k - 1} \\geqslant ${n / 4}` }, `$Q_1 = ${s[k - 2]}$`],
        pourquoi: `Au moins un quart des valeurs doivent être inférieures ou égales à $Q_1$ : avec $${k - 1}$ valeurs sur $${n}$, on n'y est pas. On prend l'entier **supérieur**, $${k}$.`,
        correction: `$Q_1$ est la ${k}e valeur : $Q_1 = ${s[k - 1]}$.`,
        demande: 'Combien vaut $Q_1$ ?', reponse: s[k - 1], cible: 'Q_1',
        indice: `Quel pourcentage de $${n}$ valeurs représentent les $${k - 1}$ premières ?`, indice2: 'Relis la définition : « au moins $25\\,\\%$ des valeurs ».'
      };
    },

    erreur_2S2() {
      const f = rnd(10, 18), fe = rnd(3, 8), ge = rnd(3, 9, [f - fe]), e = fe + ge;
      return {
        type: 'relations', sujet: 'probabilité conditionnelle', intro: `Un club compte $${f}$ filles, dont $${fe}$ font de l'escalade, et des garçons, dont $${ge}$ font de l'escalade. On choisit au hasard une personne **qui fait de l'escalade**. ${nom()} cherche la probabilité $p$ que ce soit une fille.`, fausse: 3, v: { p: fe / e },
        lignes: [{ t: `$${fe} + ${ge} = ${e}$ personnes font de l'escalade.`, c: `${fe}+${ge} = ${e}` }, { t: `Parmi elles, il y a $${fe}$ filles.`, c: `${fe} = ${fe}` }, { t: `Il y a $${f}$ filles, donc $p = ${fr(fe, f)}$.`, c: `p = ${fe}/${f}` }],
        pourquoi: `$${fr(fe, f)}$ est la probabilité qu'une **fille** fasse de l'escalade. Ici, on choisit parmi les $${e}$ personnes qui en font.`,
        correction: `$p = ${fr(fe, e)}$${G.gcd(fe, e) > 1 ? ` $= ${ff(fe, e)}$` : ''}.`,
        demande: `Combien vaut $p$ ?${FRACTION}`, reponse: qa(fe, e), cible: 'p',
        indice: 'Parmi qui choisit-on ? Ce nombre va au dénominateur.', indice2: 'Remplis un tableau croisé et entoure la ligne ou la colonne connue.'
      };
    },

    erreur_2S3() {
      const n1 = pick([100, 200]), n2 = n1 * pick([3, 4]), f1 = rnd(30, 60), f2 = f1 + pick([-20, -15, -10, 10, 15, 20]);
      const k1 = n1 * f1 / 100, k2 = n2 * f2 / 100, F = r4((k1 + k2) / (n1 + n2)), faux = r4((f1 + f2) / 200);
      return {
        type: 'relations', sujet: 'réunir deux échantillons', intro: `Un programme simule $${n1}$ lancers d'une punaise, puis $${n2}$ autres. Elle tombe sur la tête $${k1}$ fois, puis $${k2}$ fois. ${nom()} cherche la fréquence $f$ sur l'ensemble des lancers.`, fausse: 3, v: { f: F },
        lignes: [`$${fr(k1, n1)} = ${dec(f1 / 100)}$`, `$${fr(k2, n2)} = ${dec(f2 / 100)}$`, `$f = ${fr(`${dec(f1 / 100)} + ${dec(f2 / 100)}`, 2)} = ${dec(faux)}$`],
        pourquoi: 'Les deux échantillons n\'ont pas la même taille : le plus grand doit peser davantage.',
        correction: `$f = ${fr(`${k1} + ${k2}`, `${n1} + ${n2}`)} = ${fr(k1 + k2, n1 + n2)} = ${dec(F)}$.`,
        demande: 'Combien vaut $f$, en écriture décimale ?', reponse: txt(F), cible: 'f',
        indice: 'Combien de lancers y a-t-il en tout, et combien de fois la tête ?', indice2: 'La moyenne de deux fréquences ne convient que si les effectifs sont égaux.'
      };
    },

    erreur_2S4() {
      const d = rnd(0, 9), n = rnd(4, 6), t = n * (n - 1) / 2;
      return {
        type: 'relations', sujet: 'valeurs d\'un range', intro: `Voici un programme.${python([`s = ${d}`, `for i in range(${n}):`, '    s = s + i', 'print(s)'])}${nom()} cherche ce qu'il affiche.`, fausse: 2,
        lignes: [{ t: `Au départ, s vaut $${d}$.`, c: `${d} = ${d}` }, { t: `i prend les valeurs entières de $1$ à $${n}$.`, c: `${n} = ${n - 1}` }, { t: `s vaut à la fin $${d} + ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${d + t + n}$.`, c: `${d + t + n} = ${d + t}` }],
        pourquoi: `range(${n}) donne $${n}$ valeurs en partant de $0$ : de $0$ à $${n - 1}$.`,
        correction: `s vaut à la fin $${d} + ${Array.from({ length: n }, (_, i) => i).join(' + ')} = ${d + t}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: d + t, cible: `${d}+${n}*(${n}-1)/2`,
        indice: 'Écris la liste des valeurs de i, une par tour.', indice2: 'Quelle est la première valeur donnée par range ?'
      };
    },

    // ===================================================================== Première spécialité
    erreur_1A1() {
      const a = rnd(1, 4), b = rnd(-7, 7, [0]), c = rnd(1, 6);
      if (b * b === 4 * a * c) return this.erreur_1A1();
      return {
        type: 'relations', sujet: 'calculer un discriminant', intro: `${nom()} calcule le discriminant de $${poly(a, b, -c)}$.`, fausse: 2, v: { '\\Delta': b * b + 4 * a * c },
        lignes: [`$\\Delta = ${par(b)}^2 - 4 \\times ${a} \\times (-${c})$`, `$\\Delta = ${b * b} - ${4 * a * c}$`, `$\\Delta = ${b * b - 4 * a * c}$`],
        pourquoi: `$-4 \\times ${a} \\times (-${c}) = +${4 * a * c}$ : le produit de deux nombres négatifs est positif.`,
        correction: `$\\Delta = ${b * b} + ${4 * a * c} = ${b * b + 4 * a * c}$.`,
        demande: 'Combien vaut $\\Delta$ ?', reponse: b * b + 4 * a * c, cible: '\\Delta',
        indice: 'Compte les facteurs négatifs du second terme.', indice2: 'Quand $a$ et $c$ sont de signes contraires, quel est le signe de $\\Delta$ ?'
      };
    },

    erreur_1A2() {
      const a = rnd(1, 5), b = rnd(-6, 6, [0, 2 * a - a * a, -a * a]), fa = a * a + b, d = 2 * a;
      return {
        type: 'relations', sujet: 'équation d\'une tangente', intro: `Soit $f(x) = x^2 ${pm(b)}$. ${nom()} cherche l'équation de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`, fausse: 3,
        v: { xs: XS, f: (x) => x * x + b, "f'": (x) => 2 * x, T: (x) => d * (x - a) + fa },
        lignes: [`$f(${a}) = ${fa}$`, `$f'(x) = 2x$, donc $f'(${a}) = ${d}$`, { t: `$y = ${fa === 1 ? '' : fa === -1 ? '-' : fa}(x - ${a}) + ${d}$`, c: `T(x) = ${fa}*(x-${a})+${d}` }],
        pourquoi: `Le coefficient directeur de la tangente est le nombre **dérivé** : c'est $f'(${a})$ qui multiplie $(x - ${a})$.`,
        correction: `$y = ${d}(x - ${a}) ${pm(fa)}$, soit $y = ${poly(d, fa - d * a)}$.`,
        demande: 'L\'équation réduite de la tangente est $y = mx + p$. Quelle est l\'expression de $mx + p$ ?', reponse: poly(d, fa - d * a), cible: 'T(x)', plus: { answerType: 'developpement', placeholder: 'Par exemple 3x - 2' },
        indice: 'Quel nombre donne la pente de la tangente ?', indice2: 'Vérifie que ta droite passe par le point de la courbe d\'abscisse $' + a + '$.'
      };
    },

    erreur_1A3() {
      const a = rnd(2, 5), b = rnd(1, 7), c = rnd(2, 5), d = rnd(-7, 7, [0]);
      if (a * d + b * c === 0) return this.erreur_1A3();
      return {
        type: 'relations', sujet: 'dérivée d\'un produit', intro: `Soit $f(x) = (${poly(a, b)})(${poly(c, d)})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${poly(a, b)}$ et $v(x) = ${poly(c, d)}$.`, fausse: 3,
        v: { xs: XS, "u'": () => a, "v'": () => c, "f'": (x) => 2 * a * c * x + a * d + b * c },
        lignes: [`$u'(x) = ${a}$`, `$v'(x) = ${c}$`, `$f'(x) = ${a} \\times ${c}$`, `$f'(x) = ${a * c}$`],
        pourquoi: 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.',
        correction: `$f'(x) = ${a}(${poly(c, d)}) + ${c}(${poly(a, b)}) = ${poly(2 * a * c, a * d + b * c)}$.`,
        demande: 'Quelle est l\'expression juste de $f\'(x)$, développée et réduite ?', reponse: poly(2 * a * c, a * d + b * c), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x + 5' },
        indice: 'Développe $f(x)$ : quel est son degré ? Et celui de sa dérivée ?', indice2: 'La formule contient deux termes, un par facteur dérivé.'
      };
    },

    erreur_1A4() {
      const a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), c = rnd(1, 5);
      return {
        type: 'calcul', sujet: 'propriétés de l\'exponentielle', intro: `Voici la simplification ${de(nom())}.`, fausse: 2, v: { xs: XS },
        lignes: [`$\\left(e^{${a}x}\\right)^{${b}} \\times e^{${c === 1 ? '' : c}x}$`, `$= e^{${a + b}x} \\times e^{${c === 1 ? '' : c}x}$`, `$= e^{${a + b + c}x}$`],
        pourquoi: `$\\left(e^{${a}x}\\right)^{${b}}$ est le produit de $${b}$ facteurs $e^{${a}x}$ : on **multiplie** les exposants.`,
        correction: `$e^{${a * b}x} \\times e^{${c === 1 ? '' : c}x} = e^{${a * b + c}x}$.`,
        demande: 'L\'expression est égale à $e^{kx}$. Combien vaut $k$ ?', reponse: a * b + c, cible: `${a}*${b}+${c}`,
        indice: 'Les règles sont les mêmes qu\'avec les puissances de $10$.', indice2: 'Produit : les exposants s\'ajoutent. Puissance de puissance : ils se multiplient.'
      };
    },

    erreur_1A5() {
      const a = rnd(2, 6), b = rnd(1, 9);
      return {
        type: 'relations', sujet: 'terme suivant d\'une suite', intro: `Soit $u_n = ${a}n^2 + ${b}$ pour tout entier naturel $n$. ${nom()} étudie le sens de variation de la suite.`, fausse: 2,
        v: { xs: [0, 1, 2, 3, 7], lettre: 'n', dyn: (n) => ({ u_n: a * n * n + b, 'u_{n+1}': a * (n + 1) ** 2 + b }) },
        lignes: [`$u_n = ${a}n^2 + ${b}$`, `$u_{n+1} = ${a}n^2 + ${b} + 1$`, `$u_{n+1} - u_n = 1$`],
        pourquoi: '$u_{n+1}$ est le terme de rang $n + 1$ : on remplace $n$ par $n + 1$ **dans la formule**. Ce n\'est pas $u_n + 1$.',
        correction: `$u_{n+1} = ${a}(n + 1)^2 + ${b}$ et $u_{n+1} - u_n = ${2 * a}n + ${a}$, qui est positif : la suite est croissante.`,
        demande: 'Combien vaut $u_1 - u_0$ ?', reponse: a, cible: String(a),
        indice: 'Calcule $u_0$ et $u_1$, puis compare avec la dernière ligne.', indice2: 'Le « $+1$ » est-il dans l\'indice ou à côté ?'
      };
    },

    erreur_1A6() {
      const u0 = rnd(1, 9), r = rnd(2, 5), n = pick([10, 20, 30, 12, 14]), un = u0 + n * r;
      return {
        type: 'relations', sujet: 'nombre de termes d\'une somme', intro: `$(u_n)$ est arithmétique, de premier terme $u_0 = ${u0}$ et de raison $${r}$. ${nom()} calcule $S = u_0 + u_1 + \\dots + u_{${n}}$.`, fausse: 2, v: { S: (n + 1) * (u0 + un) / 2, [`u_{${n}}`]: un },
        lignes: [`$u_{${n}} = ${u0} + ${n} \\times ${r} = ${un}$`, { t: `La somme contient $${n}$ termes.`, c: `${n} = ${n + 1}` }, `$S = ${n} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(n * (u0 + un) / 2)}$`],
        pourquoi: `De $u_0$ à $u_{${n}}$, il y a $${n} + 1 = ${n + 1}$ termes, car on compte aussi $u_0$.`,
        correction: `$S = ${n + 1} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec((n + 1) * (u0 + un) / 2)}$.`,
        demande: 'Combien vaut $S$ ?', reponse: txt((n + 1) * (u0 + un) / 2), cible: 'S',
        indice: 'Combien de termes y a-t-il de $u_0$ à $u_2$ ?', indice2: 'De $u_p$ à $u_n$, il y a $n - p + 1$ termes.'
      };
    },

    erreur_1G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
      return {
        type: 'relations', sujet: 'signe d\'un sinus', intro: `Un réel $x$ de $[-\\pi ; 0]$ vérifie $\\cos(x) = ${fr(a, c)}$. ${nom()} calcule $\\sin(x)$.`, fausse: 3, v: { x: -Math.acos(a / c), radians: true },
        lignes: ['$\\cos^2(x) + \\sin^2(x) = 1$', `$\\sin^2(x) = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}$`, `$\\sin(x) = \\sqrt{${fr(b * b, c * c)}} = ${fr(b, c)}$`],
        pourquoi: 'Sur $[-\\pi ; 0]$, le point du cercle est dans la moitié **inférieure** : son sinus est négatif.',
        correction: `$\\sin(x) = -${fr(b, c)}$.`,
        demande: `Combien vaut $\\sin(x)$ ?${FRACTION}`, reponse: `-${b}/${c}`, cible: `-${b}/${c}`,
        indice: 'Place l\'intervalle donné sur le cercle trigonométrique.', indice2: 'Deux nombres ont le même carré : lequel convient ?'
      };
    },

    erreur_1G2() {
      const a = rnd(2, 7), b = rnd(1, 6), c = rnd(2, 7), d = rnd(1, 6);
      return {
        type: 'relations', sujet: 'produit scalaire en coordonnées', intro: `Dans un repère orthonormé, $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur produit scalaire.`, fausse: 2, v: { S: a * c - b * d },
        lignes: [[`${a} \\times ${c} + (-${b}) \\times ${d}`], [`${a * c} + ${b * d}`], [`${a * c + b * d}`]].map(([e]) => ({ t: `$\\vec{u} \\cdot \\vec{v} = ${e}$`, c: `S = ${e}` })),
        pourquoi: `$(-${b}) \\times ${d} = -${b * d}$ : le produit de deux nombres de signes contraires est négatif.`,
        correction: `$\\vec{u} \\cdot \\vec{v} = ${a * c} - ${b * d} = ${a * c - b * d}$${a * c === b * d ? ' : les vecteurs sont orthogonaux' : ''}.`,
        demande: 'Combien vaut $\\vec{u} \\cdot \\vec{v}$ ?', reponse: a * c - b * d, cible: 'S',
        indice: 'Refais chaque produit en faisant attention à son signe.', indice2: '$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$, avec les signes des coordonnées.'
      };
    },

    erreur_1G3() {
      const b = rnd(2, 8), c = rnd(2, 8, [b]), R = b * b + c * c - b * c;
      return {
        type: 'relations', sujet: 'formule d\'Al-Kashi', intro: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = 60^\\circ$. ${nom()} calcule $BC^2$.`, fausse: 3, v: { BC: Math.sqrt(R), AB: c, AC: b, BAC: 60 },
        lignes: ['$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{BAC})$', `$BC^2 = ${c * c} + ${b * b} - ${2 * b * c} \\times 0{,}5$`, `$BC^2 = ${b * b + c * c - 2 * b * c} \\times 0{,}5$`, `$BC^2 = ${dec((b * b + c * c - 2 * b * c) / 2)}$`],
        pourquoi: `La multiplication est prioritaire : $0{,}5$ ne multiplie que $${2 * b * c}$.`,
        correction: `$BC^2 = ${b * b + c * c} - ${b * c} = ${R}$.`,
        demande: 'Combien vaut $BC^2$ ?', reponse: R, cible: 'BC^2',
        indice: 'Dans quel ordre fait-on les opérations ?', indice2: 'Calcule d\'abord tout le produit $2 \\times AB \\times AC \\times \\cos$.'
      };
    },

    erreur_1S1() {
      const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]), a = pick([0.1, 0.2, 0.3]), b = pick([0.4, 0.5, 0.6]), t = r4(p * a + (1 - p) * b);
      return {
        type: 'relations', sujet: 'probabilités totales', intro: `On donne $P(A) = ${dec(p)}$, $P_A(B) = ${dec(a)}$ et $P_{\\overline{A}}(B) = ${dec(b)}$. ${nom()} calcule $P(B)$.`, fausse: 2, v: { 'P(A)': p, 'P(\\overline{A})': r4(1 - p), 'P(B)': t },
        lignes: [`$P(\\overline{A}) = 1 - ${dec(p)} = ${dec(r4(1 - p))}$`, `$P(B) = ${dec(a)} + ${dec(b)}$`, `$P(B) = ${dec(r4(a + b))}$`],
        pourquoi: 'On a ajouté des probabilités **conditionnelles** : il faut d\'abord multiplier chacune par la probabilité de sa branche.',
        correction: `$P(B) = ${dec(p)} \\times ${dec(a)} + ${dec(r4(1 - p))} \\times ${dec(b)} = ${dec(r4(p * a))} + ${dec(r4((1 - p) * b))} = ${dec(t)}$.`,
        demande: 'Combien vaut $P(B)$ ?', reponse: txt(t), cible: 'P(B)',
        indice: 'Imagine $1\\,000$ personnes : combien sont dans $A$, puis dans $B$ ?', indice2: 'Dessine l\'arbre et suis tous les chemins qui mènent à $B$.'
      };
    },

    erreur_1S2() {
      const x1 = -rnd(1, 4), x2 = rnd(1, 4), x3 = rnd(5, 12), [p1, p2, p3] = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.4, 0.4, 0.2], [0.7, 0.2, 0.1]]);
      const S = r4(x1 * p1 + x2 * p2 + x3 * p3);
      if (S === 0) return this.erreur_1S2();
      return {
        type: 'relations', sujet: 'espérance', intro: `$X$ prend les valeurs $${x1}$, $${x2}$ et $${x3}$ avec les probabilités $${dec(p1)}$, $${dec(p2)}$ et $${dec(p3)}$. ${nom()} calcule son espérance.`, fausse: 3, v: { 'E(X)': S },
        lignes: [`$${dec(p1)} + ${dec(p2)} + ${dec(p3)} = 1$`, `$${x1} \\times ${dec(p1)} + ${x2} \\times ${dec(p2)} + ${x3} \\times ${dec(p3)} = ${dec(S)}$`, { t: `Il y a trois valeurs, donc $E(X) = ${fr(dec(S), 3)}$.`, c: `E(X) = ${S}/3` }],
        pourquoi: 'Les probabilités jouent déjà le rôle des poids, et leur somme vaut $1$ : il n\'y a plus rien à diviser.',
        correction: `$E(X) = ${dec(S)}$.`,
        demande: 'Combien vaut $E(X)$ ?', reponse: txt(S), cible: 'E(X)',
        indice: 'Dans une moyenne pondérée, par quoi divise-t-on ?', indice2: 'La somme des poids est ici la somme des probabilités.'
      };
    },

    erreur_1S3() {
      const L = Array.from({ length: 5 }, () => 0); let z = rnd(2, 5);
      L.forEach((_, i) => { L[i] = z; z += rnd(2, 5); });
      const k = rnd(1, 3);
      return {
        type: 'relations', sujet: 'indices d\'une liste', intro: `Voici un programme.${python([`L = [${L.join(', ')}]`, `L.append(L[${k}] + 1)`, 'print(L[-1])'])}${nom()} cherche ce qu'il affiche.`, fausse: 2,
        lignes: [{ t: `La liste contient d'abord $5$ éléments.`, c: '5 = 5' }, { t: `L[${k}] est le ${k === 1 ? '1er' : `${k}e`} élément : il vaut $${L[k - 1]}$.`, c: `${L[k - 1]} = ${L[k]}` }, { t: `On ajoute $${L[k - 1]} + 1 = ${L[k - 1] + 1}$ à la fin de la liste, et L[-1] vaut $${L[k - 1] + 1}$.`, c: `${L[k - 1] + 1} = ${L[k] + 1}` }],
        pourquoi: `Les indices commencent à $0$ : L[0] est le premier élément, et L[${k}] est le ${k + 1}e.`,
        correction: `L[${k}] vaut $${L[k]}$, et le programme affiche $${L[k]} + 1 = ${L[k] + 1}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: L[k] + 1, cible: `${L[k]}+1`,
        indice: 'Écris l\'indice de chaque élément sous la liste.', indice2: 'En Python, le premier indice n\'est pas $1$.'
      };
    },

    // ===================================================================== Terminale
    erreur_TA1() {
      const a = rnd(2, 5), k = rnd(1, 6), c = rnd(2, 6), b = k * (a - 1);
      return {
        type: 'relations', sujet: 'hérédité d\'une récurrence', intro: `$u_0 = ${c - k}$ et $u_{n+1} = ${a}u_n + ${b}$. ${nom()} veut montrer par récurrence que $u_n = ${c} \\times ${a}^n - ${k}$ et suppose cette égalité vraie au rang $n$.`, fausse: 2,
        v: { xs: [0, 1, 2, 3, 5], lettre: 'n', dyn: (n) => ({ u_n: c * a ** n - k, 'u_{n+1}': c * a ** (n + 1) - k }) },
        lignes: [`$u_{n+1} = ${a}\\left(${c} \\times ${a}^n - ${k}\\right) + ${b}$`, `$u_{n+1} = ${c} \\times ${a}^{n+1} - ${k} + ${b}$`, `$u_{n+1} = ${c} \\times ${a}^{n+1} ${b - k === 0 ? '' : pm(b - k)}$`],
        pourquoi: `$${a}$ multiplie toute la parenthèse : aussi $-${k}$.`,
        correction: `$u_{n+1} = ${c} \\times ${a}^{n+1} - ${a * k} + ${b} = ${c} \\times ${a}^{n+1} - ${k}$ : la propriété est vraie au rang $n + 1$.`,
        demande: `On écrit $u_{n+1} = ${c} \\times ${a}^{n+1} + d$. Combien vaut $d$ ?`, reponse: -k, cible: String(-k),
        indice: 'Écris d\'abord ce que l\'on veut obtenir au rang $n + 1$, puis compare.', indice2: 'Développe en distribuant à chaque terme.'
      };
    },

    erreur_TA2() {
      const c = rnd(2, 5), a = rnd(1, 9, [c]), b = rnd(1, 9), d = rnd(1, 9);
      return {
        type: 'relations', sujet: 'forme indéterminée', intro: `${nom()} cherche la limite $\\ell$ de la suite $u_n = ${fr(`${a === 1 ? '' : a}n^2 + ${b}`, `${c}n^2 + ${d}n`)}$.`, fausse: 3, v: { '\\ell': a / c },
        lignes: [{ t: `Le numérateur tend vers $+\\infty$.`, c: `${a} > 0` }, { t: 'Le dénominateur tend vers $+\\infty$.', c: `${c} > 0` }, { t: 'Le quotient de deux infinis vaut $1$, donc $\\ell = 1$.', c: '\\ell = 1' }],
        pourquoi: '« $\\frac{\\infty}{\\infty}$ » est une forme **indéterminée** : on ne peut rien en conclure directement.',
        correction: `On factorise par $n^2$ : $u_n = ${fr(`${a} + \\frac{${b}}{n^2}`, `${c} + \\frac{${d}}{n}`)}$, donc $\\ell = ${ff(a, c)}$.`,
        demande: `Combien vaut $\\ell$ ?${FRACTION}`, reponse: qa(a, c), cible: '\\ell',
        indice: 'Calcule $u_{100}$ à la calculatrice.', indice2: 'Mets le terme de plus haut degré en facteur en haut et en bas.'
      };
    },

    erreur_TA3() {
      if (Math.random() < 0.5) {
        const m = rnd(1, 4), n = m + 1, f = (x) => x ** 3 - m * m * x, T = m === 1 ? 'x' : `${m * m}x`;
        return {
          type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 - ${T}$, continue sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[-${n} ; ${n}]$.`, fausse: 4, v: { f },
          lignes: [`$f(-${n}) = ${f(-n)}$`, `$f(${n}) = ${f(n)}$`, { t: `$0$ est compris entre $f(-${n})$ et $f(${n})$.`, c: `f(-${n}) \\leqslant 0 \\leqslant f(${n})` }, { t: `$f$ est continue, donc l'équation $f(x) = 0$ a une unique solution dans $[-${n} ; ${n}]$.`, c: `f(${m}) \\neq 0` }],
          pourquoi: 'La continuité donne **au moins** une solution. Pour qu\'elle soit unique, il faut aussi que $f$ soit strictement monotone, et ce n\'est pas le cas ici.',
          correction: `$f(x) = x(x - ${m})(x + ${m})$ : l'équation a trois solutions dans $[-${n} ; ${n}]$, les nombres $-${m}$, $0$ et $${m}$.`,
          demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[-${n} ; ${n}]$ ?`, reponse: 3, cible: '3',
          indice: 'Factorise $f(x)$ par $x$.', indice2: 'Quelles sont les hypothèses qui permettent de conclure que la solution est unique ?'
        };
      }
      const p = rnd(1, 5), a = rnd(1, 3), b = a + 1, q = rnd(1, 9);
      const f = (x) => x ** 3 + p * x + q;
      const T = p === 1 ? 'x' : `${p}x`;
      return {
        type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 + ${T} + ${q}$, continue et strictement croissante sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${a} ; ${b}]$.`, fausse: 3, v: { f },
        lignes: [`$f(${a}) = ${f(a)}$`, `$f(${b}) = ${f(b)}$`, { t: `$0$ est compris entre $f(${a})$ et $f(${b})$.`, c: `f(${a}) \\leqslant 0 \\leqslant f(${b})` }, { t: `L'équation $f(x) = 0$ a donc une unique solution dans $[${a} ; ${b}]$.`, c: `f(${a}) \\leqslant 0` }],
        pourquoi: `$f(${a})$ et $f(${b})$ sont tous les deux **positifs** : $0$ n'est pas entre eux.`,
        correction: `$f$ est croissante et $f(${a}) = ${f(a)} > 0$ : l'équation n'a aucune solution dans $[${a} ; ${b}]$.`,
        demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${a} ; ${b}]$ ?`, reponse: 0, cible: '0',
        indice: 'Vérifie chaque hypothèse du théorème.', indice2: 'Place $f(' + a + ')$, $f(' + b + ')$ et $0$ sur une droite graduée.'
      };
    },

    erreur_TA4() {
      const a = rnd(1, 6), b = rnd(1, 9);
      return {
        type: 'relations', sujet: 'point d\'inflexion', intro: `Soit $f(x) = x^3 - ${3 * a}x^2 + ${b}$. ${nom()} cherche l'abscisse $x_0$ du point d'inflexion de sa courbe.`, fausse: 3, v: { xs: XS, "f''": (x) => 6 * x - 6 * a, "f'": (x) => 3 * x * x - 6 * a * x, x_0: a },
        lignes: [`$f'(x) = 3x^2 - ${6 * a}x$`, `$f''(x) = 6x - ${6 * a}$`, { t: `$f'(x)$ s'annule en changeant de signe en $${2 * a}$, donc $x_0 = ${2 * a}$.`, c: `x_0 = ${2 * a}` }],
        pourquoi: 'Un point d\'inflexion se lit sur le signe de $f\'\'$, et non de $f\'$ : là où $f\'$ change de signe, il y a un extremum.',
        correction: `$f''(x)$ s'annule en changeant de signe en $${a}$, donc $x_0 = ${a}$.`,
        demande: 'Combien vaut $x_0$ ?', reponse: a, cible: 'x_0',
        indice: 'Quelle dérivée renseigne sur la convexité ?', indice2: 'La courbe traverse sa tangente là où la convexité change.'
      };
    },

    erreur_TA5() {
      const c = rnd(2, 5), a = c * rnd(2, 4), b = rnd(2, 7);
      if (a + b === a * b) return this.erreur_TA5();
      return {
        type: 'calcul', sujet: 'propriétés du logarithme', intro: `Voici le calcul ${de(nom())}.`, fausse: 2,
        lignes: [`$\\ln(${a}) + \\ln(${b}) - \\ln(${c})$`, `$= \\ln(${a + b}) - \\ln(${c})$`, `$= \\ln\\left(${ff(a + b, c)}\\right)$`],
        pourquoi: 'Le logarithme transforme un **produit** en somme : $\\ln(a) + \\ln(b) = \\ln(ab)$.',
        correction: `$\\ln(${a * b}) - \\ln(${c}) = \\ln(${a * b / c})$.`,
        demande: 'Le résultat s\'écrit $\\ln(k)$. Combien vaut $k$ ?', reponse: a * b / c, cible: `${a}*${b}/${c}`,
        indice: 'Vérifie chaque ligne à la calculatrice.', indice2: 'Une somme de logarithmes est le logarithme d\'un produit.'
      };
    },

    erreur_TA6() {
      const m = rnd(2, 5), a = 3 * m, b = rnd(2, 9);
      return {
        type: 'relations', sujet: 'chercher une primitive', intro: `Soit $f(x) = ${a}x^2 + ${b}$. ${nom()} cherche la primitive $F$ de $f$ telle que $F(0) = 0$.`, fausse: 2, v: { xs: XS, F: (x) => m * x ** 3 + b * x },
        lignes: [{ t: `Une primitive de $x \\mapsto ${b}$ est $x \\mapsto ${b}x$.`, c: `${b} = ${b}` }, { t: `Une primitive de $x \\mapsto ${a}x^2$ est $x \\mapsto ${a}x^3$.`, c: `${a}*3 = ${a}` }, `$F(x) = ${poly(a, 0, b, 0)}$`],
        pourquoi: `La dérivée de $${a}x^3$ est $${3 * a}x^2$, et non $${a}x^2$ : il faut diviser par $3$.`,
        correction: `Une primitive de $x \\mapsto ${a}x^2$ est $x \\mapsto ${m}x^3$, donc $F(x) = ${poly(m, 0, b, 0)}$.`,
        demande: 'Quelle est l\'expression juste de $F(x)$ ?', reponse: poly(m, 0, b, 0), cible: 'F(x)', plus: { answerType: 'developpement', placeholder: 'Par exemple 2x^3 + 5x' },
        indice: 'Dérive chaque résultat proposé.', indice2: 'Une primitive de $x \\mapsto x^n$ est $x \\mapsto \\frac{x^{n+1}}{n+1}$.'
      };
    },

    erreur_TA7() {
      const a = rnd(1, 4), c = a + rnd(1, 4), b = rnd(1, 4), Fb = b * b + c * b, Fa = a * a - c * a;
      return {
        type: 'relations', sujet: 'calculer une intégrale', intro: `${nom()} calcule $I = \\displaystyle\\int_{-${a}}^{${b}} (2x + ${c})\\,dx$ avec la primitive $F(x) = x^2 + ${c}x$.`, fausse: 3, v: { F: (x) => x * x + c * x, I: Fb - Fa },
        lignes: [`$F(${b}) = ${Fb}$`, `$F(-${a}) = ${a * a} - ${a * c} = ${Fa}$`, `$I = ${Fb} - ${-Fa}$`, `$I = ${Fb + Fa}$`],
        pourquoi: `$I = F(${b}) - F(-${a}) = ${Fb} - (${Fa})$ : soustraire un nombre négatif revient à ajouter son opposé.`,
        correction: `$I = ${Fb} + ${-Fa} = ${Fb - Fa}$.`,
        demande: 'Combien vaut $I$ ?', reponse: Fb - Fa, cible: 'I',
        indice: 'Écris la formule avec des parenthèses avant de remplacer.', indice2: 'Que devient $- F(-' + a + ')$ quand $F(-' + a + ')$ est négatif ?'
      };
    },

    erreur_TA8() {
      const a = rnd(2, 6), b = rnd(1, 9), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'dérivée d\'une composée', intro: `Soit $f(x) = (${a}x + ${b})^${n}$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x + ${b}$.`, fausse: 3, v: { xs: XS, "f'": (x) => n * a * (a * x + b) ** (n - 1), "u'": () => a, f: (x) => (a * x + b) ** n, u: (x) => a * x + b },
        lignes: [`$f(x) = (u(x))^${n}$`, `$u'(x) = ${a}$`, `$f'(x) = ${n}(${a}x + ${b})^${n - 1}$`],
        pourquoi: `Il manque le facteur $u'(x)$ : la dérivée de $u^${n}$ est $${n}u'u^{${n - 1}}$.`,
        correction: `$f'(x) = ${n} \\times ${a} \\times (${a}x + ${b})^${n - 1} = ${n * a}(${a}x + ${b})^${n - 1}$.`,
        demande: `On écrit $f'(x) = k(${a}x + ${b})^${n - 1}$. Combien vaut $k$ ?`, reponse: n * a, cible: `${n}*${a}`,
        indice: 'Que fait-on de $u\'(x)$, calculé à la ligne 2 ?', indice2: '$(g \\circ u)\' = u\' \\times (g\' \\circ u)$.'
      };
    },

    erreur_TA9() {
      const a = rnd(2, 6), m = rnd(2, 6), s = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}\\cos(${a}x)$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x$.`, fausse: 2, v: { xs: XS, radians: true, "u'": () => a, "f'": (x) => -m * a * Math.sin(a * x) },
        lignes: [`$u'(x) = ${a}$`, s ? `$f'(x) = ${m} \\times ${a} \\times \\sin(${a}x)$` : `$f'(x) = -${m}\\sin(${a}x)$`].concat(s ? [`$f'(x) = ${m * a}\\sin(${a}x)$`] : []),
        pourquoi: s ? 'La dérivée du cosinus est **l\'opposé** du sinus.' : `Il manque le facteur $u'(x) = ${a}$.`,
        correction: `$f'(x) = ${m} \\times ${a} \\times (-\\sin(${a}x)) = -${m * a}\\sin(${a}x)$.`,
        demande: `On écrit $f'(x) = k\\sin(${a}x)$. Combien vaut $k$ ?`, reponse: -m * a, cible: `-${m}*${a}`,
        indice: 'La fonction cosinus est décroissante juste après $0$ : quel est le signe de sa dérivée ?', indice2: '$(\\cos u)\' = -u\'\\sin u$.'
      };
    },

    erreur_TG1() {
      const [a, b, c] = [rnd(1, 4), rnd(1, 4), rnd(1, 4)], k = rnd(2, 4), z = k * c + pick([-2, -1, 1, 2]);
      return {
        type: 'relations', sujet: 'points alignés dans l\'espace', intro: `On a $\\overrightarrow{AB}(${a} ; ${b} ; ${c})$ et $\\overrightarrow{AC}(${k * a} ; ${k * b} ; ${z})$. ${nom()} étudie l'alignement de $A$, $B$ et $C$.`, fausse: 3,
        lignes: [`$${k * a} = ${k} \\times ${a}$`, `$${k * b} = ${k} \\times ${b}$`, { t: `Donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$.`, c: `${z} = ${k}*${c}` }, { t: 'Les points $A$, $B$ et $C$ sont alignés.', c: `${z} = ${k}*${c}` }],
        pourquoi: `Il faut vérifier les **trois** coordonnées : $${k} \\times ${c} = ${k * c}$, et non $${z}$.`,
        correction: `Les vecteurs ne sont pas colinéaires : $A$, $B$ et $C$ ne sont pas alignés.`,
        demande: 'Quelle devrait être la troisième coordonnée de $\\overrightarrow{AC}$ pour que les points soient alignés, sans changer les deux autres ?', reponse: k * c, cible: `${k}*${c}`,
        indice: 'Combien de coordonnées un vecteur de l\'espace a-t-il ?', indice2: 'Deux vecteurs sont colinéaires si un **même** nombre fait passer de toutes les coordonnées de l\'un à celles de l\'autre.'
      };
    },

    erreur_TG2() {
      const n = [rnd(1, 4), rnd(-4, 4, [0]), rnd(1, 4)], p = [rnd(1, 5), rnd(1, 4), rnd(-3, 5, [0])], S = n[0] * p[0] + n[1] * p[1] + n[2] * p[2];
      if (S === 0) return this.erreur_TG2();
      const tete = (n[0] === 1 ? 'x' : `${n[0]}x`) + ` ${G.formatSignedTerm(n[1], 'y')} ${G.formatSignedTerm(n[2], 'z')}`;
      return {
        type: 'relations', sujet: 'équation d\'un plan', intro: `Un plan a pour vecteur normal $\\vec{n}(${n.join(' ; ')})$ et passe par $A(${p.join(' ; ')})$. ${nom()} cherche son équation $${tete} + d = 0$.`, fausse: 3, v: { d: -S },
        lignes: [`$${n[0]} \\times ${p[0]} ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1])} \\times ${p[1]} + ${n[2]} \\times ${par(p[2])} + d = 0$`, `$${S} + d = 0$`, `$d = ${S}$`],
        pourquoi: `Pour isoler $d$, on soustrait $${S}$ aux deux membres : $d$ est l'**opposé** de $${S}$.`,
        correction: `$d = ${-S}$, et le plan a pour équation $${tete} ${pm(-S)} = 0$.`,
        demande: 'Combien vaut $d$ ?', reponse: -S, cible: 'd',
        indice: 'Vérifie que les coordonnées de $A$ satisfont l\'équation obtenue.', indice2: 'Deux nombres dont la somme est nulle sont opposés.'
      };
    },

    erreur_TS1() {
      const n = rnd(4, 7), k = rnd(2, n - 1), p = rnd(1, 4);
      const bin = [1]; for (let i = 1; i <= k; i++) bin.push(bin[i - 1] * (n - i + 1) / i);
      const C = Math.round(bin[k]);
      if (C === n * k) return this.erreur_TS1();
      return {
        type: 'relations', sujet: 'coefficient binomial', intro: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; 0{,}${p})$. ${nom()} calcule $P(X = ${k})$.`, fausse: 2, v: { p: C * (p / 10) ** k * (1 - p / 10) ** (n - k) },
        lignes: [`$P(X = ${k}) = \\binom{${n}}{${k}} \\times 0{,}${p}^{${k}} \\times 0{,}${10 - p}^{${n - k}}$`, `$\\binom{${n}}{${k}} = ${n} \\times ${k} = ${n * k}$`, `$P(X = ${k}) = ${n * k} \\times 0{,}${p}^{${k}} \\times 0{,}${10 - p}^{${n - k}}$`].map((t, i) => (i === 1 ? t : { t, c: `p = ${i ? n * k : `binom(${n};${k})`}*0.${p}^${k}*0.${10 - p}^${n - k}` })),
        pourquoi: `$\\binom{${n}}{${k}}$ compte les chemins de l'arbre qui ont $${k}$ succès : ce n'est pas un produit de $${n}$ par $${k}$.`,
        correction: `$\\binom{${n}}{${k}} = ${C}$, donc $P(X = ${k}) = ${C} \\times 0{,}${p}^{${k}} \\times 0{,}${10 - p}^{${n - k}}$.`,
        demande: `Combien vaut $\\binom{${n}}{${k}}$ ?`, reponse: C, cible: `binom(${n};${k})`,
        indice: 'Retrouve ce coefficient dans le triangle de Pascal.', indice2: `De combien de façons peut-on placer $${k}$ succès parmi $${n}$ épreuves ?`
      };
    },

    erreur_TS2() {
      const n = pick([4, 5, 10, 20]), w = rnd(1, 6), V = n * w;
      return {
        type: 'relations', sujet: 'variance d\'une moyenne', intro: `$X_1$, …, $X_{${n}}$ sont indépendantes, de même variance $${V}$. On note $S$ leur somme et $M = ${fr('S', n)}$ leur moyenne. ${nom()} calcule $V(M)$.`, fausse: 2, v: { 'V(S)': n * V, 'V(M)': w },
        lignes: [`$V(S) = ${n} \\times ${V} = ${n * V}$`, `$V(M) = ${fr('V(S)', n)}$`, `$V(M) = ${V}$`],
        pourquoi: `$V(aX) = a^2V(X)$ : diviser par $${n}$ divise la variance par $${n}^2 = ${n * n}$.`,
        correction: `$V(M) = ${fr(n * V, n * n)} = ${w}$.`,
        demande: 'Combien vaut $V(M)$ ?', reponse: w, cible: 'V(M)',
        indice: 'Une moyenne varie-t-elle autant qu\'une seule valeur ?', indice2: 'L\'écart type se comporte comme une longueur, la variance comme un carré.'
      };
    },

    erreur_TS3() {
      const n = rnd(5, 10), A = n * (n - 1) * (n - 2);
      return {
        type: 'relations', sujet: 'l\'ordre compte-t-il ?', intro: `On choisit $3$ délégués parmi $${n}$ élèves, sans ordre. ${nom()} compte les choix possibles.`, fausse: 2,
        lignes: [{ t: `En tenant compte de l'ordre, il y a $${n} \\times ${n - 1} \\times ${n - 2} = ${A}$ choix.`, c: `${n}*${n - 1}*${n - 2} = ${A}` }, { t: 'Chaque groupe de $3$ élèves est ainsi compté $3$ fois.', c: '3 = 3*2*1' }, { t: `Il y a donc $${A} \\div 3 = ${A / 3}$ choix.`, c: `${A}/3 = binom(${n};3)` }],
        pourquoi: '$3$ élèves peuvent être rangés de $3! = 3 \\times 2 \\times 1 = 6$ façons : chaque groupe est compté $6$ fois.',
        correction: `$${A} \\div 6 = ${A / 6}$ choix.`,
        demande: 'Combien y a-t-il de choix possibles ?', reponse: A / 6, cible: `binom(${n};3)`,
        indice: 'Écris toutes les façons de ranger Ana, Bob et Cléo.', indice2: '$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.'
      };
    },

    erreur_TS4() {
      const n = rnd(3, 6), a = rnd(0, 5);
      return {
        type: 'relations', sujet: 'précision d\'une dichotomie', intro: `Une équation a une solution dans $[${a} ; ${a + 1}]$. ${nom()} cherche l'amplitude $h$ de l'intervalle obtenu après $${n}$ étapes de dichotomie.`, fausse: 3, v: { h: 1 / 2 ** n },
        lignes: [{ t: 'L\'intervalle de départ a pour amplitude $1$.', c: `${a + 1}-${a} = 1` }, { t: 'Après une étape, l\'amplitude est $\\dfrac{1}{2}$.', c: '1/2 = 0.5' }, { t: `Après $${n}$ étapes, $h = ${fr(1, `2 \\times ${n}`)} = ${fr(1, 2 * n)}$.`, c: `h = 1/${2 * n}` }],
        pourquoi: `Chaque étape divise l'amplitude par $2$ : on divise $${n}$ fois de suite, donc par $2^{${n}}$.`,
        correction: `$h = ${fr(1, `2^{${n}}`)} = ${fr(1, 2 ** n)}$.`,
        demande: `Combien vaut $h$ ?${FRACTION}`, reponse: `1/${2 ** n}`, cible: 'h',
        indice: 'Calcule l\'amplitude après deux étapes, puis trois.', indice2: 'Les amplitudes forment une suite géométrique.'
      };
    },

    erreur_TX1() {
      const a = rnd(1, 7), b = rnd(1, 7, [a]);
      return {
        type: 'relations', sujet: 'produit par le conjugué', intro: `Soit $z = ${a} + ${b === 1 ? '' : b}i$. ${nom()} calcule $z\\overline{z}$.`, fausse: 2, v: { N: a * a + b * b },
        lignes: [{ t: `$z\\overline{z} = ${a}^2 - (${b === 1 ? '' : b}i)^2$`, c: `N = ${a}^2-(-(${b}^2))` }, { t: `$z\\overline{z} = ${a * a} - ${b * b}$`, c: `N = ${a * a}-${b * b}` }, { t: `$z\\overline{z} = ${a * a - b * b}$`, c: `N = ${a * a - b * b}` }],
        pourquoi: `$i^2 = -1$, donc $(${b === 1 ? '' : b}i)^2 = -${b * b}$, et $-(-${b * b}) = +${b * b}$.`,
        correction: `$z\\overline{z} = ${a * a} + ${b * b} = ${a * a + b * b}$.`,
        demande: 'Combien vaut $z\\overline{z}$ ?', reponse: a * a + b * b, cible: 'N',
        indice: 'Que vaut $i^2$ ?', indice2: '$z\\overline{z}$ est le carré du module : peut-il être négatif ?'
      };
    },

    erreur_TX2() {
      const r = rnd(2, 4), n = rnd(3, 4), k = pick([5, 7, 9]);
      return {
        type: 'relations', sujet: 'puissance d\'un complexe', intro: `Soit $z = ${r}e^{i\\frac{\\pi}{${k}}}$. ${nom()} écrit $z^{${n}}$ sous forme exponentielle.`, fausse: 2,
        lignes: [{ t: `Un argument de $z^{${n}}$ est $${n} \\times \\dfrac{\\pi}{${k}} = \\dfrac{${n}\\pi}{${k}}$.`, c: `${n}*pi/${k} = ${n}*pi/${k}` }, { t: `Le module de $z^{${n}}$ est $${n} \\times ${r} = ${n * r}$.`, c: `${n * r} = ${r}^${n}` }, { t: `$z^{${n}} = ${n * r}e^{i\\frac{${n}\\pi}{${k}}}$`, c: `${n * r} = ${r}^${n}` }],
        pourquoi: 'Les arguments s\'ajoutent, mais les modules se **multiplient** : le module d\'une puissance est la puissance du module.',
        correction: `Le module est $${r}^{${n}} = ${r ** n}$, donc $z^{${n}} = ${r ** n}e^{i\\frac{${n}\\pi}{${k}}}$.`,
        demande: `Quel est le module de $z^{${n}}$ ?`, reponse: r ** n, cible: `${r}^${n}`,
        indice: 'Commence par calculer $z^2 = z \\times z$.', indice2: '$|zz\'| = |z| \\times |z\'|$ et $\\arg(zz\') = \\arg(z) + \\arg(z\')$.'
      };
    },

    erreur_TX3() {
      const p = pick([5, 7, 11]), a = rnd(2, p - 1 > 6 ? 6 : p - 1), r = rnd(2, 3), n = p + r;
      const mod = (e) => { let x = 1; for (let i = 0; i < e; i++) x = x * a % p; return x; };
      if (mod(n) === mod(r)) return this.erreur_TX3();
      return {
        type: 'relations', sujet: 'puissances et congruences', intro: `${nom()} cherche le reste de la division de $${a}^{${n}}$ par $${p}$.`, fausse: 2,
        lignes: [{ t: `$${n} \\equiv ${r} \\pmod{${p}}$`, c: `mod(${n};${p}) = ${r}` }, { t: `Donc $${a}^{${n}} \\equiv ${a}^{${r}} \\pmod{${p}}$.`, c: `mod(${a}^${n};${p}) = mod(${a}^${r};${p})` }, { t: `$${a}^{${r}} = ${a ** r}$ : le reste est $${mod(r)}$.`, c: `mod(${a}^${n};${p}) = ${mod(r)}` }],
        pourquoi: 'On peut remplacer par un nombre congru la **base** d\'une puissance, mais pas son exposant.',
        correction: `$${p}$ est premier et ne divise pas $${a}$ : $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$, donc $${a}^{${n}} \\equiv ${a}^{${n - p + 1}} \\equiv ${mod(n)} \\pmod{${p}}$.`,
        demande: `Quel est le reste de la division de $${a}^{${n}}$ par $${p}$ ?`, reponse: mod(n), cible: `mod(${a}^${n};${p})`,
        indice: 'Calcule les restes des premières puissances : que remarques-tu ?', indice2: 'Avec quelle période ces restes se répètent-ils ?'
      };
    },

    erreur_TX4() {
      const g = pick([1, 1, 2, 3, 4, 5, 6, 7]), e = pick([2, 3, 4, 5]), k = pick([7, 9, 11, 13, 14, 16, 17, 19].filter((x) => G.gcd(x, e) === 1)), a = g * k, h = g * e, b = a + h, debut = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'théorème de Bézout', intro: `${nom()} cherche le PGCD de $${a}$ et de $${b}$.`, fausse: debut ? 3 : 2,
        lignes: [...(debut ? [`$${b} - ${a} = ${h}$`] : []), `$${b} \\times 1 + ${a} \\times (-1) = ${h}$`, { t: `D'après le théorème de Bézout, le PGCD est donc $${h}$.`, c: `pgcd(${a};${b}) = ${h}` }],
        pourquoi: `Si $au + bv = ${h}$, le PGCD **divise** $${h}$, mais il ne lui est pas forcément égal. On ne conclut directement que lorsque $au + bv = 1$.`,
        correction: `Le PGCD divise $${b} - ${a} = ${h}$ et divise $${a}$ : c'est le plus grand diviseur commun à $${h}$ et à $${a}$, soit $${g}$.`,
        demande: 'Quel est ce PGCD ?', reponse: g, cible: `pgcd(${a};${b})`,
        indice: `$${h}$ divise-t-il $${a}$ ?`, indice2: 'Que dit exactement le théorème de Bézout, et dans quel sens ?'
      };
    },

    erreur_TX5() {
      const [a, b, c, d, e, f, g, h] = Array.from({ length: 8 }, () => rnd(1, 5));
      if (a * f + b * h === b * f) return this.erreur_TX5();
      const mat = (p, q, r, s) => `\\begin{pmatrix} ${p} & ${q} \\\\ ${r} & ${s} \\end{pmatrix}`;
      return {
        type: 'relations', sujet: 'produit de deux matrices', intro: `Soit $A = ${mat(a, b, c, d)}$ et $B = ${mat(e, f, g, h)}$. ${nom()} calcule la première ligne de $AB$.`, fausse: 2,
        lignes: [{ t: `Ligne $1$, colonne $1$ : $${a} \\times ${e} + ${b} \\times ${g} = ${a * e + b * g}$.`, c: `${a}*${e}+${b}*${g} = ${a * e + b * g}` }, { t: `Ligne $1$, colonne $2$ : on multiplie les deux coefficients placés au même endroit, $${b} \\times ${f} = ${b * f}$.`, c: `${b * f} = ${a * f + b * h}` }],
        pourquoi: 'Chaque coefficient de $AB$ s\'obtient avec une **ligne** entière de $A$ et une **colonne** entière de $B$.',
        correction: `Ligne $1$, colonne $2$ : $${a} \\times ${f} + ${b} \\times ${h} = ${a * f + b * h}$.`,
        demande: 'Quel est le coefficient de $AB$ situé ligne $1$, colonne $2$ ?', reponse: a * f + b * h, cible: `${a}*${f}+${b}*${h}`,
        indice: 'Compare les méthodes employées aux deux lignes.', indice2: 'Pose la première ligne de $A$ à côté de la seconde colonne de $B$.'
      };
    },

    // ===================================================================== Maths complémentaires
    erreur_TC1() {
      if (Math.random() < 0.5) {
        const n = pick([3, 4, 5, 6, 10]), p = fr(1, n), q = fr(n - 1, n), N = (n - 1) ** 2, D = n ** 3;
        return {
          type: 'relations', sujet: 'loi géométrique', intro: `À chaque essai, on réussit avec la probabilité $${p}$, indépendamment des autres. $X$ est le rang du premier succès. ${nom()} calcule $P(X = 3)$.`, fausse: 3,
          lignes: [{ t: `La probabilité d'un échec est $1 - ${p} = ${q}$.`, c: `1-1/${n} = ${n - 1}/${n}` }, { t: `Deux échecs puis un succès ont pour probabilité $${q} \\times ${q} \\times ${p} = ${fr(N, D)}$.`, c: `${n - 1}/${n}*${n - 1}/${n}*1/${n} = ${N}/${D}` }, { t: `Le succès peut occuper trois places, donc $P(X = 3) = 3 \\times ${fr(N, D)}$.`, c: `3*${N}/${D} = ${N}/${D}` }],
          pourquoi: 'Le **premier** succès a lieu au troisième essai : il n\'a qu\'une place possible. Le facteur $3$ servirait à compter un succès parmi trois essais, avec une loi binomiale.',
          correction: `$P(X = 3) = ${fr(N, D)}$.`,
          demande: 'Combien vaut $P(X = 3)$ ?' + FRACTION, reponse: qa(N, D), cible: `${N}/${D}`,
          indice: 'Que s\'est-il passé aux deux premiers essais ?', indice2: 'Écris la suite des résultats avec E pour échec et S pour succès.'
        };
      }
      const a = rnd(1, 6), l = pick([4, 5, 8, 10]), b = a + l, c = rnd(a + 1, b - 2), d = rnd(c + 1, b - 1);
      return {
        type: 'relations', sujet: 'loi uniforme sur un intervalle', intro: `$X$ suit la loi uniforme sur $[${a} ; ${b}]$. ${nom()} calcule $P(${c} \\leqslant X \\leqslant ${d})$.`, fausse: 2,
        lignes: [{ t: `L'intervalle $[${c} ; ${d}]$ a pour longueur $${d} - ${c} = ${d - c}$.`, c: `${d}-${c} = ${d - c}` }, { t: `La densité est constante, égale à $${fr(1, b)}$ sur $[${a} ; ${b}]$.`, c: `1/${b} = 1/${l}` }, { t: `La probabilité est l'aire d'un rectangle : $${d - c} \\times ${fr(1, b)} = ${fr(d - c, b)}$.`, c: `${d - c}*1/${b} = ${d - c}/${b}` }],
        pourquoi: `L'aire totale sous la densité doit être égale à $1$. L'intervalle $[${a} ; ${b}]$ a pour longueur $${b} - ${a} = ${l}$, donc la densité est $${fr(1, l)}$.`,
        correction: `$P(${c} \\leqslant X \\leqslant ${d}) = ${d - c} \\times ${fr(1, l)} = ${ff(d - c, l)}$.`,
        demande: `Combien vaut $P(${c} \\leqslant X \\leqslant ${d})$ ?` + FRACTION, reponse: qa(d - c, l), cible: `${d - c}/${l}`,
        indice: 'Calcule l\'aire totale sous la densité choisie.', indice2: `Quelle est la longueur de l'intervalle $[${a} ; ${b}]$ ?`
      };
    },

    erreur_TC2() {
      const k = rnd(-6, 6, [0, 1, -1]), C = 2 * k, Vy = 2 * k * k + rnd(1, 4);
      return {
        type: 'relations', sujet: 'droite des moindres carrés', intro: `Une série a pour valeurs $x$ : $1$ ; $2$ ; $3$ ; $4$ ; $5$. On donne $\\text{cov}(x ; y) = ${C}$ et $V(y) = ${Vy}$. ${nom()} calcule le coefficient directeur $a$ de la droite d'ajustement de $y$ en $x$ par la méthode des moindres carrés.`, fausse: 3,
        lignes: [{ t: 'La moyenne de $x$ est $\\dfrac{1 + 2 + 3 + 4 + 5}{5} = 3$.', c: '(1+2+3+4+5)/5 = 3' }, { t: 'La variance de $x$ est $\\dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$.', c: '(4+1+0+1+4)/5 = 2' }, { t: `On divise la covariance par la variance de $y$ : $a = ${fr(C, Vy)}$.`, c: `${par(C)}/${Vy} = ${k}` }],
        pourquoi: 'Pour la droite de $y$ **en** $x$, on divise la covariance par la variance de $x$. Diviser par $V(y)$ donne la droite de $x$ en $y$.',
        correction: `$a = ${fr('\\text{cov}(x ; y)', 'V(x)')} = ${fr(C, 2)} = ${k}$.`,
        demande: 'Combien vaut $a$ ?', reponse: k, cible: String(k),
        indice: 'À quoi sert la variance calculée à la deuxième ligne ?', indice2: 'De combien $y$ varie-t-il en moyenne quand $x$ augmente de $1$ ? Cherche un nombre « par unité de $x$ ».'
      };
    },

    // ===================================================================== Première, série STD2A
    erreur_1T8() {
      const n = pick([5, 6, 8, 9, 10, 12]), c = 360 / n, b = (180 - c) / 2, N = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' }[n];
      return {
        type: 'relations', sujet: 'angle d\'un polygone régulier', intro: `$A$ et $B$ sont deux sommets consécutifs d'un ${N} régulier ($${n}$ côtés) de centre $O$. ${nom()} cherche la mesure des angles de ce polygone.`, fausse: 3,
        lignes: [{ t: `L'angle au centre est $\\widehat{AOB} = 360^\\circ \\div ${n} = ${c}^\\circ$.`, c: `360/${n} = ${c}` }, { t: `Le triangle $OAB$ est isocèle en $O$ : $\\widehat{OAB} = (180^\\circ - ${c}^\\circ) \\div 2 = ${b}^\\circ$.`, c: `(180-${c})/2 = ${b}` }, { t: `L'angle du polygone au sommet $A$ mesure donc $${b}^\\circ$.`, c: `${b} = 2*${b}` }],
        pourquoi: 'Au sommet $A$, deux triangles isocèles identiques se touchent : le rayon $[OA]$ partage l\'angle du polygone en deux angles égaux.',
        correction: `L'angle du polygone mesure $2 \\times ${b}^\\circ = ${2 * b}^\\circ$.`,
        demande: 'Combien mesure un angle de ce polygone, en degrés ?', reponse: 2 * b, cible: `180-360/${n}`,
        indice: 'Dessine le polygone et les triangles voisins qui se touchent au sommet $A$.', indice2: 'Vérifie avec un hexagone régulier, dont les angles mesurent $120^\\circ$.'
      };
    },

    // ===================================================================== Première, tronc commun
    erreur_1TC1() {
      const [h, b] = pick([[25, 20], [100, 50], [60, 37.5], [300, 75], [150, 60]]), P = pick([40, 80, 120, 200]);
      const Q = P * (1 + h / 100), faux = Q * (1 - Math.min(h, 100) / 100);
      return {
        type: 'relations', sujet: 'évolution réciproque', intro: `Un prix de $${P}$ € augmente de $${h}\\,\\%$. ${nom()} cherche la baisse qui ramène au prix de départ.`, fausse: 2, v: { t: b },
        lignes: [{ t: `Le nouveau prix est $${P} \\times ${dec(1 + h / 100)} = ${dec(Q)}$ €.`, c: `${P}*${1 + h / 100} = ${Q}` }, { t: `Pour revenir en arrière, il faut une baisse de $${h}\\,\\%$.`, c: `t = ${h}` }],
        pourquoi: `Une baisse de $${h}\\,\\%$ s'appliquerait à $${dec(Q)}$ € et non à $${P}$ € : elle serait trop forte${h < 100 ? `, on arriverait à $${dec(faux)}$ €` : ''}.`,
        correction: `Le coefficient réciproque est $${fr(1, dec(1 + h / 100))} = ${dec(1 - b / 100)}$ : c'est une baisse de $${dec(b)}\\,\\%$.`,
        demande: 'De quel pourcentage le prix doit-il baisser ?', reponse: txt(b), cible: 't',
        indice: 'De combien d\'euros le prix doit-il baisser, et par rapport à quel prix ?', indice2: 'Le coefficient réciproque est l\'inverse du coefficient multiplicateur.'
      };
    },

    erreur_1TC2() {
      const a = rnd(2, 9), x = rnd(4, 15), b = rnd(3, 40), y = a * x + b;
      return {
        type: 'relations', sujet: 'utiliser un ajustement affine', intro: `Un nuage de points est ajusté par la droite d'équation $y = ${a}x + ${b}$. ${nom()} cherche pour quelle valeur de $x$ on peut prévoir $y = ${y}$.`, fausse: 2, v: { x },
        lignes: [`$${a}x + ${b} = ${y}$`, `$${a}x = ${y} + ${b}$`, `$x = ${ff(y + b, a)}$`],
        pourquoi: `Pour isoler $${a}x$, on **soustrait** $${b}$ aux deux membres.`,
        correction: `$${a}x = ${y} - ${b} = ${a * x}$, donc $x = ${x}$.`,
        demande: 'Quelle est la valeur de $x$ ?', reponse: x, cible: 'x',
        indice: 'Remplace $x$ par le résultat final dans l\'équation de la droite.', indice2: 'L\'opération inverse de l\'addition est la soustraction.'
      };
    },

    erreur_1TC3() {
      const p = rnd(1, 5), q = 10 - p;
      return {
        type: 'relations', sujet: 'au moins un succès', intro: `On répète deux fois, de façon indépendante, une expérience qui réussit avec la probabilité $0{,}${p}$. ${nom()} cherche la probabilité $p$ d'obtenir au moins un succès.`, fausse: 2, v: { p: 1 - (q / 10) ** 2 },
        lignes: [{ t: `À chaque essai, la probabilité d'échec est $1 - 0{,}${p} = 0{,}${q}$.`, c: `1-0.${p} = 0.${q}` }, { t: `Il y a deux essais, donc $p = 0{,}${p} + 0{,}${p}$.`, c: `p = 0.${p}+0.${p}` }, `$p = ${dec(2 * p / 10)}$`],
        pourquoi: `En ajoutant, on compte deux fois le cas où les deux essais réussissent.${p === 5 ? ' Et le succès serait certain, ce qui est faux.' : ''}`,
        correction: `Le contraire est « deux échecs » : $p = 1 - 0{,}${q} \\times 0{,}${q} = ${dec(r4(1 - (q / 10) ** 2))}$.`,
        demande: 'Combien vaut $p$ ?', reponse: txt(r4(1 - (q / 10) ** 2)), cible: 'p',
        indice: 'Dessine l\'arbre des deux essais.', indice2: '« Au moins un » : passe par l\'événement contraire.'
      };
    },

    erreur_1TC4() {
      const a = rnd(2, 9), b = rnd(1, 20), x1 = rnd(1, 4), h = rnd(2, 5), x2 = x1 + h, y1 = a * x1 + b, y2 = a * x2 + b;
      return {
        type: 'relations', sujet: 'pente d\'une fonction affine', intro: `Une grandeur suit une croissance linéaire : $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. ${nom()} cherche $a$ dans $f(x) = ax + b$.`, fausse: 2, v: { a },
        lignes: [{ t: `De $${x1}$ à $${x2}$, $f$ augmente de $${y2} - ${y1} = ${y2 - y1}$.`, c: `${y2}-${y1} = ${y2 - y1}` }, `$a = ${y2 - y1}$`],
        pourquoi: `Cette augmentation correspond à $${h}$ unités : $a$ est l'augmentation pour **une** unité.`,
        correction: `$a = ${fr(y2 - y1, `${x2} - ${x1}`)} = ${fr(y2 - y1, h)} = ${a}$.`,
        demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
        indice: 'De combien $x$ a-t-il augmenté ?', indice2: '$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.'
      };
    },

    erreur_1TC5() {
      const a = rnd(2, 5), r = rnd(1, 8), s = rnd(1, 8, [r]);
      return {
        type: 'equivalence', sujet: 'lire les racines', intro: `Soit $f(x) = ${a}(x - ${r})(x + ${s})$. ${nom()} résout l'équation $f(x) = 0$.`, fausse: 3, v: { xs: essais(r, -s, s) },
        lignes: [`$${a}(x - ${r})(x + ${s}) = 0$`, `$x - ${r} = 0$ ou $x + ${s} = 0$`, `$x = ${r}$ ou $x = ${s}$`],
        pourquoi: `$x + ${s} = 0$ donne $x = -${s}$ : la racine est l'opposé du nombre ajouté à $x$.`,
        correction: `Les racines sont $${r}$ et $-${s}$.`,
        demande: `Une racine est $${r}$. Quelle est l'autre ?`, reponse: -s, cible: String(-s),
        indice: 'Calcule $f$ pour chacune des racines annoncées.', indice2: 'Résous séparément chaque petite équation.'
      };
    },

    erreur_1TC6() {
      const t = pick([10, 20, 30, 40, 50]), k = r4((1 + t / 100) ** 2), T = r4((k - 1) * 100);
      return {
        type: 'relations', sujet: 'taux d\'évolution moyen', intro: `Une population augmente de $${dec(T)}\\,\\%$ en deux ans. ${nom()} cherche le taux annuel moyen $t$, en pourcentage.`, fausse: 2, v: { t },
        lignes: [{ t: `Le coefficient global est $1 + ${fr(dec(T), 100)} = ${dec(k)}$.`, c: `1+${T}/100 = ${k}` }, { t: `Il y a deux ans, donc $t = ${dec(T)} \\div 2$.`, c: `t = ${T}/2` }, `$t = ${dec(T / 2)}$`],
        pourquoi: 'Les hausses se **multiplient** d\'une année sur l\'autre : on ne partage pas le pourcentage en deux.',
        correction: `Le coefficient annuel est $\\sqrt{${dec(k)}} = ${dec(1 + t / 100)}$, donc $t = ${t}$.`,
        demande: 'Combien vaut $t$ ?', reponse: t, cible: 't',
        indice: 'Applique deux fois de suite le taux trouvé à $100$ habitants.', indice2: 'Quel nombre, multiplié par lui-même, donne le coefficient global ?'
      };
    },

    // ===================================================================== Première technologique
    erreur_1T1() {
      const a = rnd(2, 6), b = a + rnd(1, 5);
      return {
        type: 'calcul', sujet: 'différence de fractions', intro: `Voici le calcul ${de(nom())}.`, fausse: 2,
        lignes: [`$${fr(1, a)} - ${fr(1, b)} + 1$`, `$= ${fr(1, b - a)} + 1$`.replace(fr(1, 1), '1'), `$= ${ff(1 + b - a, b - a)}$`],
        pourquoi: 'On ne soustrait pas les dénominateurs : il faut d\'abord réduire au même dénominateur.',
        correction: `$${fr(1, a)} - ${fr(1, b)} = ${fr(`${b} - ${a}`, a * b)} = ${fr(b - a, a * b)}$, donc le résultat est $${ff(b - a + a * b, a * b)}$.`,
        demande: `Quel est le résultat juste ?${FRACTION}`, reponse: qa(b - a + a * b, a * b),
        indice: `Compare $${fr(1, a)}$ avec la différence proposée.`, indice2: `Un dénominateur commun est $${a} \\times ${b}$.`
      };
    },

    // deux travaux : la valeur de départ oubliée (ligne 1 fausse), ou reprise à chaque tour (ligne 2 fausse)
    erreur_1T2() {
      const oubli = Math.random() < 0.5, L = [rnd(2, 9), rnd(2, 9), rnd(2, 9)], d = rnd(oubli ? 1 : 0, 5), S = [d + L[0], d + L[0] + L[1], d + L[0] + L[1] + L[2]], s = S[2], avant = oubli ? [0, L[0], L[0] + L[1]] : [d, d, d];
      return {
        type: 'relations', sujet: 'accumulateur', intro: `Voici un programme.${python([`s = ${d}`, `for x in [${L.join(', ')}]:`, '    s = s + x', 'print(s)'])}${nom()} suit la valeur de s.`, fausse: oubli ? 1 : 2,
        lignes: ['premier', 'deuxième', 'troisième'].map((t, i) => ({ t: `Après le ${t} tour, s vaut $${avant[i]} + ${L[i]} = ${avant[i] + L[i]}$.`, c: `${avant[i] + L[i]} = ${S[i]}` })),
        pourquoi: oubli ? `s part de $${d}$, la valeur écrite avant la boucle, et non de $0$.` : `s garde sa valeur d'un tour à l'autre : au deuxième tour, on ajoute $${L[1]}$ à $${S[0]}$, et non à $${d}$.`,
        correction: `${oubli ? `Premier tour : $${d} + ${L[0]} = ${S[0]}$. ` : ''}Deuxième tour : $${S[0]} + ${L[1]} = ${S[1]}$. Troisième tour : $${S[1]} + ${L[2]} = ${s}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: s, cible: `${d}+${L.join('+')}`,
        indice: 'Fais un tableau avec une ligne par tour et une colonne pour s.', indice2: 'La ligne « s = » placée avant la boucle donne la valeur de départ de s. Elle n\'est exécutée qu\'une fois.'
      };
    },

    erreur_1T3() {
      const u0 = rnd(2, 9), q = rnd(2, 4), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'terme d\'une suite géométrique', intro: `$(u_n)$ est géométrique, de premier terme $u_0 = ${u0}$ et de raison $${q}$. ${nom()} calcule $u_{${n}}$.`, fausse: 2, v: { u_1: u0 * q, [`u_{${n}}`]: u0 * q ** n },
        lignes: [`$u_1 = ${u0} \\times ${q} = ${u0 * q}$`, `$u_{${n}} = ${u0} \\times ${q} \\times ${n}$`, `$u_{${n}} = ${u0 * q * n}$`],
        pourquoi: `On multiplie $${n}$ fois de suite par $${q}$ : cela fait $${q}^{${n}}$, et non $${q} \\times ${n}$.`,
        correction: `$u_{${n}} = ${u0} \\times ${q}^{${n}} = ${u0} \\times ${q ** n} = ${u0 * q ** n}$.`,
        demande: `Combien vaut $u_{${n}}$ ?`, reponse: u0 * q ** n, cible: `u_{${n}}`,
        indice: 'Calcule les termes un par un.', indice2: '$u_n = u_0 \\times q^n$.'
      };
    },

    erreur_1T4() {
      const a = rnd(1, 4), b = a + rnd(1, 5), c = rnd(1, 9);
      return {
        type: 'relations', sujet: 'taux de variation', intro: `Soit $f(x) = x^2 + ${c}$. ${nom()} calcule le taux de variation $T$ de $f$ entre $-${a}$ et $${b}$.`, fausse: 3, v: { f: (x) => x * x + c, T: b - a },
        lignes: [`$f(-${a}) = ${a * a + c}$`, `$f(${b}) = ${b * b + c}$`, `$T = ${fr(`${b * b + c} - ${a * a + c}`, `${b} - ${a}`)}$`, `$T = ${fr(b * b - a * a, b - a)} = ${a + b}$`],
        pourquoi: `Le dénominateur est $${b} - (-${a}) = ${b} + ${a}$ : on soustrait un nombre négatif.`,
        correction: `$T = ${fr(b * b - a * a, a + b)} = ${b - a}$.`,
        demande: 'Combien vaut $T$ ?', reponse: b - a, cible: 'T',
        indice: 'Quelle distance sépare les deux abscisses sur la droite graduée ?', indice2: 'Garde les parenthèses autour de $-' + a + '$.'
      };
    },

    erreur_1T5() {
      const a = rnd(1, 4), b = rnd(2, 9), c = rnd(1, 9);
      return {
        type: 'relations', sujet: 'dériver un polynôme', intro: `Soit $f(x) = ${poly(a, 0, b, c)}$. ${nom()} calcule $f'(x)$.`, fausse: 3, v: { xs: XS, "f'": (x) => 3 * a * x * x + b },
        lignes: [{ t: `La dérivée de $${a === 1 ? '' : a}x^3$ est $${3 * a}x^2$.`, c: `3*${a} = ${3 * a}` }, { t: `La dérivée de $${b}x$ est $${b}$.`, c: `${b} = ${b}` }, { t: `La dérivée de $${c}$ est $${c}$.`, c: `${c} = 0` }, `$f'(x) = ${3 * a}x^2 + ${b} + ${c}$`],
        pourquoi: 'Une fonction constante ne varie pas : sa dérivée est **nulle**.',
        correction: `$f'(x) = ${3 * a}x^2 + ${b}$.`,
        demande: 'Quelle est l\'expression juste de $f\'(x)$ ?', reponse: poly(3 * a, 0, b), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x^2 + 5' },
        indice: 'Quelle est la pente de la courbe d\'une fonction constante ?', indice2: 'Vérifie les dérivées terme à terme.'
      };
    },

    erreur_1T6() {
      const a = rnd(2, 6), X = rnd(3, 9), b = rnd(2, 30), Y = a * X + b;
      return {
        type: 'relations', sujet: 'droite passant par le point moyen', intro: `Une droite d'ajustement de coefficient directeur $${a}$ passe par le point moyen $G(${X} ; ${Y})$ d'un nuage. ${nom()} cherche son équation $y = ${a}x + b$.`, fausse: 2, v: { b },
        lignes: [{ t: `$G$ est sur la droite : $${Y} = ${a} \\times ${X} + b$.`, c: `${Y} = ${a}*${X}+b` }, `$b = ${Y} + ${a * X}$`, `$b = ${Y + a * X}$`],
        pourquoi: `$${a * X}$ est ajouté à $b$ : pour isoler $b$, on le **soustrait** aux deux membres.`,
        correction: `$b = ${Y} - ${a * X} = ${b}$ : la droite a pour équation $y = ${a}x + ${b}$.`,
        demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
        indice: 'Remplace $b$ par le résultat final dans la première ligne.', indice2: 'L\'ordonnée à l\'origine est la valeur de $y$ quand $x = 0$ : est-elle plus grande ou plus petite que celle de $G$ ?'
      };
    },

    erreur_1T7() {
      const n = pick([4, 5, 10]), m = rnd(1, 4), g = n * rnd(1, 6), E = g / n - m;
      return {
        type: 'relations', sujet: 'gain moyen à un jeu', intro: `Une partie coûte $${m}$ €. On gagne un lot de $${g}$ € avec la probabilité $${fr(1, n)}$, et rien sinon. ${nom()} calcule l'espérance $E$ du bénéfice du joueur, en euros.`, fausse: 2, v: { E },
        lignes: [{ t: `La probabilité de ne rien gagner est $1 - ${fr(1, n)} = ${fr(n - 1, n)}$.`, c: `1-1/${n} = ${n - 1}/${n}` }, `$E = ${g} \\times ${fr(1, n)} + 0 \\times ${fr(n - 1, n)}$`, `$E = ${g / n}$`],
        pourquoi: `Le **bénéfice** tient compte du prix de la partie : le joueur gagne $${g} - ${m} = ${g - m}$ € ou perd $${m}$ €.`,
        correction: `$E = ${g - m} \\times ${fr(1, n)} - ${m} \\times ${fr(n - 1, n)} = ${E}$.`,
        demande: 'Combien vaut $E$ ?', reponse: E, cible: 'E',
        indice: 'Que possède le joueur de plus, ou de moins, après une partie perdue ?', indice2: 'Écris les deux valeurs possibles du bénéfice avant de calculer.'
      };
    }
  });
})();

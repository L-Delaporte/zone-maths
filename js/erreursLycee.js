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
        const c = pick([1, 3, 5, 7]), r = (c * c - 1) / 2, fin = r ? ` + ${r}` : '', cas = pick([0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 3]), cn = c === 1 ? 'n' : `${c}n`, m = (c - 1) / 2;
        const produit = `$A = (2n + ${c})(2n + ${c})$`, distribue = `$A = 2n(2n + ${c}) + ${c === 1 ? '(2n + 1)' : `${c}(2n + ${c})`}$`, final = (d, p) => ({ t: `$A = 2(${p}) + 1$, donc $A$ est impair.`, c: `${d} = 2(${p}) + 1` });
        return {
          type: 'relations', sujet: 'carré d\'un nombre impair', intro: `Soit $n$ un entier et $A = (2n + ${c})^2$, le carré d'un nombre impair. ${nom()} veut montrer que $A$ est impair.`, fausse: [2, 3, 2, 4][cas],
          v: { xs: [-3, 1, 2, 5], lettre: 'n', dyn: (n) => ({ A: (2 * n + c) ** 2 }) },
          lignes: [
            [produit, `$A = 4n^2 + ${c * c}$`, final(`4n^2 + ${c * c}`, `2n^2${fin}`)],
            [produit, distribue, `$A = 4n^2 + ${c * c}$`, final(`4n^2 + ${c * c}`, `2n^2${fin}`)],
            [produit, `$A = 2n(2n + ${c}) + ${c}$`, `$A = 4n^2 + ${2 * c}n + ${c}$`, final(`4n^2 + ${2 * c}n + ${c}`, `2n^2 + ${cn}${m ? ` + ${m}` : ''}`)],
            [produit, distribue, `$A = 4n^2 + ${4 * c}n + ${c * c}$`, final(`4n^2 + ${4 * c}n + ${c * c}`, `2n^2 + ${4 * c}n${fin}`)]
          ][cas],
          pourquoi: `${['Le carré d\'une somme contient un double produit : $(a + b)^2 = a^2 + 2ab + b^2$.', 'En développant et en réduisant la ligne 2, on trouve aussi un terme en $n$, qui a disparu ici.', `Le second terme de la première parenthèse, $${c}$, doit multiplier toute la seconde parenthèse.`, `Quand on met $2$ en facteur, chaque terme est divisé par $2$ : $${4 * c}n = 2 \\times ${2 * c}n$.`][cas]} La conclusion est vraie, mais cette démonstration ne la prouve pas.`,
          correction: `$A = 4n^2 + ${4 * c}n + ${c * c} = 2(2n^2 + ${2 * c}n${fin}) + 1$ : ce nombre est bien impair.`,
          demande: 'Quelle est l\'expression développée et réduite de $A$ ?', reponse: cas === 3 ? undefined : `4n^2 + ${4 * c}n + ${c * c}`, cible: cas === 3 ? undefined : 'A', plus: { answerType: 'developpement', placeholder: 'Par exemple 3n^2 + 7n + 2' },
          indice: 'Teste chaque ligne avec $n = 1$.', indice2: 'Développe le produit de la première ligne : combien de termes obtiens-tu ?'
        };
      }
      const q = rnd(1, 9), r = rnd(1, 2), n = 3 * q + r, ch = r === 1 ? '33' : '67', cas = rnd(0, 2);
      return {
        type: 'relations', sujet: 'nombre rationnel ou décimal', intro: `${nom()} veut montrer que $${fr(n, 3)}$ est un nombre décimal.`, fausse: [3, 2, 4][cas],
        lignes: [...(cas === 1 ? [] : [`$${n} = 3 \\times ${q} + ${r}$`]), `$${fr(n, 3)} = ${q} + ${fr(r, 3)}$`, ...(cas === 2 ? [`$${fr(r, 3)} \\approx 0{,}${ch}$`] : []), `$${fr(n, 3)} = ${q}{,}${ch}$`, { t: `$${q}{,}${ch} = ${fr(`${q}${ch}`, 100)}$, donc $${fr(n, 3)}$ est décimal.`, c: `${n}/3 = ${q}${ch}/100` }],
        pourquoi: `$${q}{,}${ch}$ est une valeur **approchée** : $3 \\times ${q}{,}${ch} = ${dec(3 * (q + +ch / 100))}$, et non $${n}$.`,
        correction: `$${fr(n, 3)} \\approx ${q}{,}${ch}$. Ce nombre est rationnel, mais il n'est pas décimal : son écriture décimale ne s'arrête jamais.`,
        demande: `Pour la trouver, on contrôle l'égalité $${fr(n, 3)} = ${q}{,}${ch}$. Combien vaut $3 \\times ${q}{,}${ch}$ ?`, reponse: txt(r4(3 * (q + ch / 100))), cible: `3*${q}.${ch}`,
        indice: 'Multiplie chaque résultat par $3$.', indice2: 'Distingue le signe $=$ et le signe $\\approx$.'
      };
    },

    erreur_2N2() {
      // Ligne fausse variable : 2 (développement ou simplification), 3 (signe « moins »), 4 (réduction)
      const fausse = pick([2, 2, 3, 4]), c = rnd(2, 5), d = rnd(1, 9), a = rnd(2, 5), b = rnd(2, 7, [a]), k = rnd(2, 9), m = k * rnd(2, 5), carre = Math.random() < 0.6;
      const depart = carre ? `(${a}x - ${b})^2` : fr(`${k}x + ${m}`, k), P = carre ? [a * a, -2 * a * b, b * b] : [0, 1, m / k];
      const M = fausse > 2 ? P : carre ? pick([[a * a, 0, -b * b], [a * a, 0, b * b], [a * a, -2 * a * b, -b * b]]) : [0, 1, m];
      const e = fausse === 3 ? -d : d, juste = poly(P[0], P[1] - c, P[2] + d);
      return {
        type: 'calcul', sujet: carre ? 'carré d\'une différence' : 'simplifier un quotient', intro: `Voici le calcul ${de(nom())}.`, fausse,
        lignes: [`$${depart} - (${c}x - ${d})$`, `$= ${poly(...M)} - (${c}x - ${d})$`, `$= ${poly(...M)} - ${c}x ${pm(e)}$`, `$= ${poly(M[0], fausse === 4 ? M[1] + c : M[1] - c, M[2] + e)}$`],
        pourquoi: fausse === 3 ? `Le signe « moins » change le signe des deux termes : $-(${c}x - ${d}) = -${c}x + ${d}$.` : fausse === 4 ? `Les termes en $x$ sont mal réduits : on ajoute $${poly(P[1], 0)}$ et $-${c}x$.`
          : carre ? `$(a - b)^2 = a^2 - 2ab + b^2$ : on obtient $${poly(...P)}$.` : `On ne peut simplifier que par un **facteur** du numérateur entier : $${k}x + ${m} = ${k}(x + ${m / k})$.`,
        correction: `$${depart} = ${poly(...P)}$, donc l'expression est égale à $${poly(...P)} - ${c}x + ${d}$, c'est-à-dire à $${juste}$.`,
        demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: carre ? 'Par exemple x^2 - 5x + 4' : 'Par exemple -2x + 11' },
        indice: 'Teste les lignes avec $x = 1$.', indice2: `Compare chaque ligne à la précédente : ${carre ? 'développement du carré' : 'simplification du quotient'}, signe « moins », puis réduction.`
      };
    },

    erreur_2N3() {
      // Ligne fausse variable : 2 (somme de deux nombres négatifs), 3 (barres mal lues), 4 (dernière soustraction)
      const fausse = pick([2, 3, 3, 4]), [a, b, c] = [rnd(2, 9), rnd(1, 8), rnd(2, 12)], s = a + b, d = fausse === 2 ? b - a : -s, v = Math.abs(d), cas = rnd(0, 1);
      if (a === b || s === c || v === c) return this.erreur_2N3();
      const [x, y] = fausse === 3 ? (cas ? [-s, -c] : [s, c]) : [v, -c], signe = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`), z = fausse === 4 ? c - s : x + y;
      return {
        type: 'calcul', sujet: 'valeur absolue', intro: `Voici le calcul ${de(nom())}.`, fausse,
        lignes: [`$|-${a} - ${b}| - |-${c}|$`, `$= |${d}| - |-${c}|$`, `$= ${x} ${signe(y)}$`, `$= ${z}$`],
        pourquoi: fausse === 2 ? `$-${a} - ${b} = -${s}$ : on part de $-${a}$ et on descend encore de $${b}$.` : fausse === 4 ? `$${s} - ${c} = ${s - c}$ : on ne peut pas échanger les deux termes d'une soustraction.`
          : cas ? `Une valeur absolue est une distance, donc un nombre positif : $|-${s}| = ${s}$.` : `$|-${c}| = ${c}$, mais le signe « moins » placé devant les barres reste : on soustrait $${c}$.`,
        correction: `$|-${s}| - |-${c}| = ${s} - ${c} = ${s - c}$.`,
        demande: 'Quel est le résultat juste ?', reponse: s - c,
        indice: 'Que mesure une valeur absolue sur la droite graduée ?', indice2: 'Compare chaque ligne à la précédente : le calcul entre les barres, puis les barres, puis la soustraction.'
      };
    },

    erreur_2N4() {
      const fausse = pick([2, 3]), n = nom();
      if (Math.random() < 0.5) {
        const k = rnd(2, 6), x0 = rnd(-6, 6, [0]), h = rnd(1, 3, [x0 / 2]), b = h * k, d = b - k * x0, w = x0 - 2 * h;
        if (d === 0) return this.erreur_2N4();
        const s2 = fausse === 2 ? d + b : d - b;
        return {
          type: 'equivalence', sujet: 'diviser une inéquation', intro: `${n} résout l'inéquation $-${k}x + ${b} \\leqslant ${d}$.`, fausse, v: { xs: essais(x0, w) },
          lignes: [`$-${k}x + ${b} \\leqslant ${d}$`, `$-${k}x \\leqslant ${s2}$`, fausse === 2 ? `$x \\geqslant ${w}$` : `$x \\leqslant ${x0}$`],
          pourquoi: fausse === 2 ? `Pour enlever $+${b}$, on soustrait $${b}$ aux **deux** membres : $${d} - ${b} = ${d - b}$.` : `On a divisé par $-${k}$, un nombre **négatif** : l'ordre s'inverse.`,
          correction: `$-${k}x \\leqslant ${d - b}$, donc $x \\geqslant ${x0}$ : l'ensemble des solutions est $[${x0} ; +\\infty[$.`,
          demande: 'Quel est l\'ensemble des solutions de l\'inéquation ?', reponse: `[${x0} ; +\\infty[`, plus: { answerType: 'intervalle', placeholder: 'Un intervalle, par exemple ]-∞ ; 12]' },
          indice: 'Choisis un nombre qui vérifie la dernière ligne et teste-le dans les lignes précédentes.', indice2: 'Quelle opération fait passer d\'une ligne à la suivante ? Est-elle faite sur les deux membres ? Le sens doit-il changer ?'
        };
      }
      const p = rnd(-6, 6, [0]), q = rnd(1, 9), m = rnd(2, 9, [q]), s = m - q;
      if (s === 0 || s === p || s === -p) return this.erreur_2N4();
      const F = `(x ${pm(-p)})`;
      return {
        type: 'equivalence', sujet: 'perdre une solution', intro: `${n} résout l'équation $${F}(x + ${q}) = ${m}${F}$.`, fausse, v: { xs: essais(p, s) },
        lignes: [`$${F}(x + ${q}) = ${m}${F}$`, fausse === 2 ? `$x + ${q} = ${m}$` : `$${F}(x + ${q} - ${m}) = 0$`, `$x = ${s}$`],
        pourquoi: fausse === 2 ? `On a divisé par $x ${pm(-p)}$, qui peut être **nul** : une solution a disparu.` : `Un produit est nul dès que l'**un** de ses facteurs est nul : le facteur $x ${pm(-p)}$ a été oublié.`,
        correction: `$${F}(x + ${q} - ${m}) = 0$ équivaut à $x ${pm(-p)} = 0$ ou $x ${pm(-s)} = 0$ : les solutions sont $${p}$ et $${s}$.`,
        demande: 'Quelle solution a été perdue ?', reponse: p, cible: String(p),
        indice: 'Teste dans chaque ligne la valeur qui annule le facteur commun.', indice2: 'Peut-on toujours diviser par une expression qui contient $x$ ?'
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
      const forme = rnd(1, 3);
      if (forme === 1) {
        const r = rnd(1, 6), s = r + 2 * rnd(1, 3), b = (s * s - r * r) / 2, c = r * r + b;
        return {
          type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 2, v: { xs: essais(r, -r, s, -s) },
          lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 = ${c} + ${b}$`, `$x^2 = ${s * s}$`, `$x = ${s}$ ou $x = -${s}$`],
          pourquoi: `Pour isoler $x^2$, on **soustrait** $${b}$ des deux membres.`,
          correction: `$x^2 = ${c} - ${b} = ${r * r}$, donc $x = ${r}$ ou $x = -${r}$.`,
          demande: `Quel est l'antécédent positif de $${c}$ ?`, reponse: r, cible: String(r),
          indice: 'Calcule l\'image des nombres trouvés à la dernière ligne.', indice2: 'Quelle opération fait disparaître le terme constant du membre de gauche ?'
        };
      }
      const r = rnd(2, 9), b = rnd(1, 9), c = r * r + b;
      if (forme === 2) {
        return {
          type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 4, v: { xs: essais(r, -r) },
          lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 - ${r * r} = 0$`, `$(x - ${r})(x + ${r}) = 0$`, `$x = ${r}$`],
          pourquoi: 'Un produit est nul dès que l\'un **ou** l\'autre de ses facteurs est nul : il y a deux solutions.',
          correction: `$x = ${r}$ ou $x = -${r}$ : $${c}$ a deux antécédents.`,
          demande: `Quel antécédent de $${c}$ manque-t-il ?`, reponse: -r, cible: String(-r),
          indice: 'Combien de nombres annulent chaque ligne ?', indice2: 'Chaque facteur donne sa propre solution.'
        };
      }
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
        const quoi = bas ? 'minimum' : 'maximum', signe = bas ? '\\geqslant' : '\\leqslant', k = pick([1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3]);
        return {
          type: 'relations', sujet: `lire un ${quoi}`, fausse: k, v: { f: bas ? (x) => M + (x - p) ** 2 : (x) => M - (x - p) ** 2 },
          intro: `Une fonction $f$ est ${bas ? 'décroissante sur' : 'croissante sur'} $[${a} ; ${p}]$, puis ${bas ? 'croissante sur' : 'décroissante sur'} $[${p} ; ${b}]$, et $f(${p}) = ${M}$. ${nom()} cherche son ${quoi} sur $[${a} ; ${b}]$.`,
          lignes: [k === 1 ? { t: `Le ${quoi} de $f$ est atteint pour $x = ${M}$.`, c: `f(${M}) = ${M}` } : { t: `Le ${quoi} de $f$ est atteint pour $x = ${p}$.`, c: `f(${a}) ${bas ? '\\geqslant' : '\\leqslant'} f(${p})` }, k === 3 ? { t: `Le ${quoi} de $f$ est donc $${M}$.`, c: `f(${p}) = ${M}` } : { t: `Le ${quoi} de $f$ est donc $${p}$.`, c: `f(${p}) = ${p}` }, { t: `Pour tout $x$ de $[${a} ; ${b}]$, on a $f(x) ${signe} ${p}$.`, c: `f(${p}) ${signe} ${p}` }],
          pourquoi: `Le ${quoi} est une **image** : c'est ${bas ? 'la plus petite' : 'la plus grande'} valeur de $f(x)$. Le nombre $${p}$ est celui pour lequel elle est atteinte.`,
          correction: `Le ${quoi} de $f$ sur $[${a} ; ${b}]$ est $f(${p}) = ${M}$, atteint pour $x = ${p}$.`,
          ...(k === 3 ? {} : { demande: `Quel est le ${quoi} de $f$ sur $[${a} ; ${b}]$ ?`, reponse: M, cible: `f(${p})` }),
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
      const r = rnd(2, 9), b = rnd(1, 9), m = pick([1, 1, 2, 3]);
      if (Math.random() < 0.5) {
        return {
          type: 'equivalence', sujet: 'inéquation avec un carré', intro: `${nom()} résout l'inéquation $${m > 1 ? `${m}x^2 + ${m * b} \\leqslant ${m * (r * r + b)}` : `x^2 + ${b} \\leqslant ${r * r + b}`}$.`, fausse: m > 1 ? 4 : 3, v: { xs: essais(r, -r) },
          lignes: [...(m > 1 ? [`$${m}x^2 + ${m * b} \\leqslant ${m * (r * r + b)}$`] : []), `$x^2 + ${b} \\leqslant ${r * r + b}$`, `$x^2 \\leqslant ${r * r}$`, `$x \\leqslant ${r}$`],
          pourquoi: `$-${r + 1}$ est inférieur à $${r}$, mais son carré dépasse $${r * r}$ : la fonction carré n'est pas croissante sur $\\mathbb{R}$.`,
          correction: `L'ensemble des solutions est $[-${r} ; ${r}]$.`,
          demande: 'L\'ensemble des solutions est un intervalle $[\\alpha ; ' + r + ']$. Combien vaut $\\alpha$ ?', reponse: -r, cible: String(-r),
          indice: 'Trace la parabole et la droite horizontale.', indice2: 'Teste un nombre négatif très éloigné de $0$.'
        };
      }
      const p = rnd(2, 5), q = p + rnd(1, 5), deb = pick([0, 1]);
      return {
        type: 'relations', sujet: 'comparer des inverses', intro: `${nom()} compare $A = ${fr(1, p)} + 1$ et $B = ${fr(1, q)} + 1$.`, fausse: 2 + deb, v: { A: 1 / p + 1, B: 1 / q + 1 },
        lignes: [...(deb ? [`$${p} < ${q}$`] : []), `$0 < ${p} < ${q}$`, `$${fr(1, p)} < ${fr(1, q)}$`, '$A < B$'],
        pourquoi: 'La fonction inverse est **décroissante** sur $]0 ; +\\infty[$ : l\'ordre s\'inverse.',
        correction: `$${fr(1, p)} > ${fr(1, q)}$, donc $A > B$ : la différence $A - B = ${fr(1, p)} - ${fr(1, q)} = ${ff(q - p, p * q)}$ est positive.`,
        demande: `Combien vaut la différence $A - B$ ?${FRACTION}`, reponse: qa(q - p, p * q), cible: 'A - B',
        indice: 'Compare une part de gâteau partagé en $' + p + '$ et une part de gâteau partagé en $' + q + '$.', indice2: 'Quel est le sens de variation de la fonction inverse ?'
      };
    },

    erreur_2G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]);
      const x1 = -rnd(1, 5), y1 = rnd(-4, 5), x2 = x1 + a, y2 = y1 + b;
      if (x2 === 0) return this.erreur_2G1();
      const v = { AB: c }, k = rnd(1, 3), dx = `(${x2} - ${par(x1)})^2`, dy = `(${y2} - ${par(y1)})^2`, intro = `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, commun = { type: 'relations', intro, fausse: k, v, demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB' };
      if (Math.random() < 0.5) {
        const [lignes, pourquoi] = [
          [[`$AB = ${dx} + ${dy}$`, `$AB = ${a}^2 + ${b}^2$`, `$AB = ${c * c}$`], 'Cette somme est égale à $AB^2$, et non à $AB$ : il manque la racine carrée.'],
          [[`$AB = \\sqrt{${dx} + ${dy}}$`, `$AB = \\sqrt{${a} + ${b}}$`, `$AB = \\sqrt{${a + b}}$`], 'Les carrés ont disparu : sous la racine, on additionne les carrés des deux écarts.'],
          [[`$AB = \\sqrt{${dx} + ${dy}}$`, `$AB = \\sqrt{${a}^2 + ${b}^2}$`, `$AB = ${a} + ${b}$`, `$AB = ${a + b}$`], 'La racine carrée d\'une somme n\'est pas la somme des racines carrées.']][k - 1];
        return { ...commun, sujet: 'distance entre deux points', lignes, pourquoi, correction: `$AB = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c * c}} = ${c}$.`,
          indice: 'Retrouve les étapes de la formule : les écarts, leurs carrés, la somme, puis la racine carrée.', indice2: 'Les deux écarts sont les côtés de l\'angle droit d\'un triangle rectangle d\'hypoténuse $[AB]$.' };
      }
      const [lignes, pourquoi] = [
        [[`$AB^2 = (${x2} - ${-x1})^2 + ${dy}$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`], `L'abscisse de $A$ est $${x1}$, et non $${-x1}$ : on écrit $${x2} - ${par(x1)}$, avec des parenthèses.`],
        [[`$AB^2 = ${dx} + ${dy}$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`], `$${x2} - ${par(x1)} = ${x2} + ${-x1} = ${a}$ : soustraire un nombre négatif, c'est ajouter son opposé.`],
        a < b ? [[`$AB^2 = (${x1} - ${par(x2)})^2 + ${dy}$`, `$AB^2 = (-${a})^2 + ${b}^2$`, `$AB^2 = ${b * b - a * a}$`], `Le carré d'un nombre négatif est positif : $(-${a})^2 = ${a * a}$.`]
          : [[`$AB^2 = ${dx} + (${y1} - ${par(y2)})^2$`, `$AB^2 = ${a}^2 + (-${b})^2$`, `$AB^2 = ${a * a - b * b}$`], `Le carré d'un nombre négatif est positif : $(-${b})^2 = ${b * b}$.`]][k - 1];
      return { ...commun, sujet: 'soustraire une coordonnée négative', lignes, pourquoi, correction: `$AB^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $AB = ${c}$.`,
        indice: 'Refais chaque soustraction en plaçant les nombres sur une droite graduée.', indice2: 'Attention aux signes : $a - (-b) = a + b$ et $(-a)^2 = a^2$.' };
    },

    erreur_2G2() {
      const a = rnd(2, 6), b = rnd(1, 5), c = rnd(2, 6), d = rnd(1, 5), f = rnd(1, 3), D = a * d + b * c;
      if (a * d === b * c || c === d || a === b) return this.erreur_2G2();
      const juste = `$D = ${a} \\times ${d} - (-${b}) \\times ${c}$`;
      return {
        type: 'relations', sujet: 'déterminant de deux vecteurs', intro: `On donne $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur déterminant $D$.`, fausse: f, v: { D },
        lignes: [
          [`$D = ${a} \\times ${c} - (-${b}) \\times ${d}$`, `$D = ${a * c} + ${b * d}$`, `$D = ${a * c + b * d}$`],
          [juste, `$D = ${a * d} - ${b * c}$`, `$D = ${a * d - b * c}$`],
          [juste, `$D = ${a * d} - (-${b * c})$`, `$D = ${a * d - b * c}$`]
        ][f - 1],
        pourquoi: f === 1 ? 'Les produits se font en croix : l\'abscisse de $\\vec{u}$ avec l\'ordonnée de $\\vec{v}$, puis l\'ordonnée de $\\vec{u}$ avec l\'abscisse de $\\vec{v}$.' : `$-(-${b}) \\times ${c} = +${b * c}$ : soustraire un nombre négatif, c'est ajouter son opposé.`,
        correction: `$D = ${a} \\times ${d} - (-${b}) \\times ${c} = ${a * d} + ${b * c} = ${D}$. Il n'est pas nul : les vecteurs ne sont pas colinéaires.`,
        demande: 'Combien vaut $D$ ?', reponse: D, cible: 'D',
        indice: 'Écris la formule $xy\' - yx\'$, puis remplace chaque lettre par sa valeur.', indice2: 'Garde les parenthèses autour du nombre négatif jusqu\'au bout.'
      };
    },

    erreur_2G3() {
      const a = rnd(2, 5), m = rnd(-4, 4, [-1, 0, 1]), b = a * m, x = rnd(-5, 5, [0]), y = rnd(-8, 8, [0]), f = rnd(1, 3), o = y - m * x;
      if (new Set([o, m, x - m * y, y + m * x, (y * m - x) / m, 0]).size < 6 || x === y) return this.erreur_2G3();
      const L1 = `$m = ${fr(b, a)} = ${m}$`, L2 = `$${y} = ${m} \\times ${par(x)} + p$`, h = ff(a, b);
      return {
        type: 'relations', sujet: 'pente d\'une droite', intro: `Une droite passe par $A(${x} ; ${y})$ et a pour vecteur directeur $\\vec{u}(${a} ; ${b})$. ${nom()} cherche son équation réduite $y = mx + p$.`, fausse: f, v: { m, p: o },
        lignes: [
          [`$m = ${fr(a, b)} = ${h}$`, `$${y} = ${h} \\times ${par(x)} + p$`, `$p = ${ff(y * m - x, m)}$`],
          [L1, `$${x} = ${m} \\times ${par(y)} + p$`, `$p = ${x} ${pm(-m * y)} = ${x - m * y}$`],
          [L1, L2, `$p = ${y} ${pm(m * x)} = ${y + m * x}$`]
        ][f - 1],
        pourquoi: f === 1 ? 'Le coefficient directeur est la variation de $y$ quand $x$ augmente de $1$ : l\'**ordonnée** du vecteur divisée par son abscisse.' : f === 2 ? 'Les coordonnées de $A$ sont échangées : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.' : `Pour isoler $p$, on **soustrait** $${m} \\times ${par(x)}$ aux deux membres.`,
        correction: `$m = ${fr(b, a)} = ${m}$. Avec $A$ : $${y} = ${m} \\times ${par(x)} + p$, donc $p = ${y} ${pm(-m * x)} = ${o}$. L'équation réduite est $y = ${poly(m, o)}$.`,
        demande: 'Combien vaut $p$ ?', reponse: o, cible: 'p',
        indice: 'Refais le travail sur une feuille : d\'abord la pente, puis l\'égalité vérifiée par les coordonnées de $A$, puis $p$.', indice2: 'Si $\\vec{u}(\\alpha ; \\beta)$ dirige la droite, avec $\\alpha \\neq 0$, alors $m = \\frac{\\beta}{\\alpha}$. De plus, $y_A = m x_A + p$.'
      };
    },

    erreur_2S1() {
      const n = pick([10, 14, 18]), k = Math.ceil(n / 4), forme = rnd(1, 3), s = [rnd(1, 4)];
      while (s.length < n) s.push(s[s.length - 1] + rnd(1, 3));
      if (forme === 3 && s[k - 1] === k) return this.erreur_2S1();
      const donnee = [...s], Q = s[k - 1];
      if (forme === 1) { const [x] = donnee.splice(rnd(0, k - 1), 1); donnee.splice(rnd(k, n - 3), 0, x); }
      const j = donnee.findIndex((x, i) => i && x < donnee[i - 1]), rang = { t: `$${n} \\div 4 = ${dec(n / 4)}$ : $Q_1$ est la ${k}e valeur.`, c: `${n}/4 \\leqslant ${k}` };
      const cas = forme === 1 ? {
        lignes: [{ t: 'La série est bien rangée dans l\'ordre croissant.', c: `${donnee[j - 1]} \\leqslant ${donnee[j]}` }, rang, `$Q_1 = ${donnee[k - 1]}$`],
        pourquoi: `$${donnee[j]}$ est placé après $${donnee[j - 1]}$ : la série n'est pas rangée. Un rang n'a de sens que dans une série rangée.`, correction: `Série rangée : $${s.join('$ ; $')}$. La ${k}e valeur est $Q_1 = ${Q}$.`,
        indice: 'Lis la liste des valeurs, l\'une après l\'autre, avant de compter les rangs.'
      } : forme === 2 ? {
        lignes: [`$${n} \\div 4 = ${dec(n / 4)}$`, { t: `On garde la partie entière : $Q_1$ est la ${k - 1}e valeur.`, c: `${k - 1} \\geqslant ${n / 4}` }, `$Q_1 = ${s[k - 2]}$`],
        pourquoi: `Au moins un quart des valeurs doivent être inférieures ou égales à $Q_1$ : avec $${k - 1}$ valeurs sur $${n}$, on n'y est pas. On prend l'entier **supérieur**, $${k}$.`, correction: `$Q_1$ est la ${k}e valeur : $Q_1 = ${Q}$.`,
        indice: `Quel pourcentage de $${n}$ valeurs représentent les $${k - 1}$ premières ?`
      } : {
        lignes: [{ t: 'La série est bien rangée dans l\'ordre croissant.', c: `${s[0]} \\leqslant ${s[1]}` }, rang, `$Q_1 = ${k}$`],
        pourquoi: `$${k}$ est le **rang** de $Q_1$, pas sa valeur : il dit seulement quelle place regarder dans la série.`, correction: `On lit la ${k}e valeur de la série : $Q_1 = ${Q}$.`,
        indice: 'Que représente chaque nombre écrit : une place dans la série, ou une valeur ?'
      };
      return {
        type: 'relations', sujet: 'premier quartile', intro: `Voici une série de $${n}$ valeurs : $${donnee.join('$ ; $')}$. ${nom()} cherche le premier quartile $Q_1$.`, fausse: forme, v: { Q_1: Q }, ...cas,
        demande: 'Combien vaut $Q_1$ ?', reponse: Q, cible: 'Q_1', indice2: 'Relis la définition : « au moins $25\\,\\%$ des valeurs ».'
      };
    },

    erreur_2S2() {
      const forme = rnd(1, 3);
      let f, fe, ge;
      do { f = rnd(10, 18); fe = rnd(3, 8); ge = rnd(3, 14); } while (ge === f - fe || ge === fe || (forme === 2 && f >= fe + ge));
      const e = fe + ge, haut = forme === 2 ? f : fe, bas = forme === 1 ? f + ge : forme === 2 ? e : f;
      return {
        type: 'relations', sujet: 'probabilité conditionnelle', intro: `Un club compte $${f}$ filles, dont $${fe}$ font de l'escalade, et des garçons, dont $${ge}$ font de l'escalade. On choisit au hasard une personne **qui fait de l'escalade**. ${nom()} cherche la probabilité $p$ que ce soit une fille.`, fausse: forme, v: { p: fe / e },
        lignes: [
          { t: `$${forme === 1 ? f : fe} + ${ge} = ${forme === 1 ? f + ge : e}$ personnes font de l'escalade.`, c: `${fe}+${ge} = ${forme === 1 ? f + ge : e}` },
          { t: `Parmi elles, il y a $${haut}$ filles.`, c: `${haut} = ${fe}` },
          { t: `La probabilité est $p = ${fr(haut, bas)}$.`, c: `p = ${haut}/${bas}` }],
        pourquoi: [`Les $${f}$ filles ne font pas toutes de l'escalade. Les personnes qui en font sont $${fe} + ${ge} = ${e}$.`, `$${f}$ est le nombre de filles du club. Parmi les $${e}$ personnes qui font de l'escalade, il y a seulement $${fe}$ filles.`, `$${fr(fe, f)}$ est la probabilité qu'une **fille** fasse de l'escalade. Ici, on choisit parmi les $${e}$ personnes qui en font.`][forme - 1],
        correction: `$p = ${fr(fe, e)}$${G.gcd(fe, e) > 1 ? ` $= ${ff(fe, e)}$` : ''}.`,
        demande: `Combien vaut $p$ ?${FRACTION}`, reponse: qa(fe, e), cible: 'p',
        indice: 'Parmi qui choisit-on ? Ce nombre va au dénominateur.', indice2: 'Remplis un tableau croisé, puis compare chaque ligne du travail avec lui.'
      };
    },

    erreur_2S3() {
      const forme = rnd(1, 3), n1 = forme === 3 ? pick([100, 200]) : 100, n2 = n1 * (forme === 3 ? pick([3, 4]) : 4), f1 = forme === 2 ? 2 * rnd(15, 30) : rnd(30, 60), f2 = f1 + pick([-20, -15, -10, 10, 15, 20]);
      const k1 = n1 * f1 / 100, k2 = n2 * f2 / 100, S = k1 + k2, N = n1 + n2, F = r4(S / N), lancers = forme === 1 ? n2 : N, tetes = forme === 2 ? S / 2 : S;
      return {
        type: 'relations', sujet: 'réunir deux échantillons', intro: `Un programme simule $${n1}$ lancers d'une punaise, puis $${n2}$ autres. Elle tombe sur la tête $${k1}$ fois, puis $${k2}$ fois. ${nom()} cherche la fréquence $f$ sur l'ensemble des lancers.`, fausse: forme, v: { f: F },
        lignes: [
          { t: `Nombre total de lancers : ${forme === 1 ? `$${n2}$` : `$${n1} + ${n2} = ${N}$`}.`, c: `${n1} + ${n2} = ${lancers}` },
          { t: `Nombre total de « tête » : $${forme === 2 ? fr(`${k1} + ${k2}`, 2) : `${k1} + ${k2}`} = ${tetes}$.`, c: `${k1} + ${k2} = ${tetes}` },
          forme === 3 ? `$f = ${fr(`${dec(f1 / 100)} + ${dec(f2 / 100)}`, 2)} = ${dec(r4((f1 + f2) / 200))}$` : `$f = ${fr(tetes, lancers)} = ${dec(r4(tetes / lancers))}$`],
        pourquoi: ['Les lancers du premier échantillon comptent aussi : on additionne les deux tailles.', 'On réunit les deux échantillons : on additionne les effectifs, sans en prendre la moyenne.', 'C\'est la moyenne des deux fréquences. Mais les deux échantillons n\'ont pas la même taille : le plus grand doit peser davantage.'][forme - 1],
        correction: `$f = ${fr(`${k1} + ${k2}`, `${n1} + ${n2}`)} = ${fr(S, N)} = ${dec(F)}$.`,
        demande: 'Combien vaut $f$, en écriture décimale ?', reponse: txt(F), cible: 'f',
        indice: 'Combien de lancers y a-t-il en tout, et combien de fois la tête ?', indice2: 'Imagine un seul grand échantillon : tous les lancers ensemble, tous les succès ensemble.'
      };
    },

    erreur_2S4() {
      const d = rnd(1, 9), n = rnd(4, 6), t = n * (n - 1) / 2, v = rnd(1, 3), suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i).join(' + ');
      const [a, b, s] = [[0, n - 2, d + t - n + 1], [1, n, d + t + n], [0, n - 1, t]][v - 1], tours = v === 1 ? n - 1 : n;
      return {
        type: 'relations', sujet: 'valeurs d\'un range', intro: `Voici un programme.${python([`s = ${d}`, `for i in range(${n}):`, '    s = s + i', 'print(s)'])}${nom()} cherche ce qu'il affiche.`, fausse: v,
        lignes: [{ t: `La boucle fait $${tours}$ tours.`, c: `${tours} = ${n}` }, { t: `i prend les valeurs entières de $${a}$ à $${b}$.`, c: `${b} = ${n - 1}` }, { t: `s vaut à la fin $${v === 3 ? '' : `${d} + `}${suite(a, b)} = ${s}$.`, c: `${s} = ${d + t}` }],
        pourquoi: v === 3 ? `Avant la boucle, s vaut déjà $${d}$ : ce nombre s'ajoute à la somme des valeurs de i.` : `range(${n}) donne $${n}$ valeurs en partant de $0$ : de $0$ à $${n - 1}$.`,
        correction: `s vaut à la fin $${d} + ${suite(0, n - 1)} = ${d + t}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: d + t, cible: `${d}+${n}*(${n}-1)/2`,
        indice: 'Écris la liste des valeurs de i, une par tour, et la valeur de s après chaque tour.', indice2: 'Quelle est la première valeur donnée par range ? Combien de valeurs donne-t-il ?'
      };
    },

    // ===================================================================== Première spécialité
    erreur_1A1() {
      const a = rnd(1, 4), b = rnd(-7, 7, [0]), c = rnd(1, 6), B = b * b, P = 4 * a * c, D = B + P;
      if (B === P) return this.erreur_1A1();
      const f = rnd(1, 3), carre = f === 2 && b < 0 && rnd(0, 1) === 1; // quatre erreurs : la formule, le carré, le produit, la soustraction
      const juste = `$\\Delta = ${par(b)}^2 - 4 \\times ${a} \\times (-${c})$`;
      const pourquoi = carre ? `$(${b})^2 = ${B}$ : le carré d'un nombre n'est jamais négatif.`
        : f === 1 ? 'La formule est $\\Delta = b^2 - 4ac$, avec un signe moins devant $4ac$.'
          : f === 2 ? `$-4 \\times ${a} \\times (-${c}) = +${P}$ : le produit de deux nombres négatifs est positif.` : `Soustraire un nombre négatif, c'est ajouter son opposé : $${B} - (-${P}) = ${B} + ${P}$.`;
      return {
        type: 'relations', sujet: 'calculer un discriminant', intro: `${nom()} calcule le discriminant de $${poly(a, b, -c)}$.`, fausse: f, v: { '\\Delta': D },
        lignes: carre ? [juste, `$\\Delta = -${B} + ${P}$`, `$\\Delta = ${P - B}$`]
          : [f === 1 ? `$\\Delta = ${par(b)}^2 + 4 \\times ${a} \\times (-${c})$` : juste, `$\\Delta = ${B} - ${f === 3 ? `(-${P})` : P}$`, `$\\Delta = ${B - P}$`],
        pourquoi,
        correction: `$\\Delta = ${B} + ${P} = ${D}$.`,
        demande: 'Combien vaut $\\Delta$ ?', reponse: D, cible: '\\Delta',
        indice: 'Contrôle chaque signe : celui de la formule, celui du carré, puis celui de $c$.', indice2: 'Quand $a$ et $c$ sont de signes contraires, quel est le signe de $\\Delta$ ?'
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
      if (a * d + b * c === 0 || (a === c && b === d) || c + d < 2) return this.erreur_1A3();
      // l'erreur change de place : dérivée d'un facteur, formule, ou développement
      const cas = pick([2, 3, 4]), F = a * d + b * c, dv = cas === 2 ? c + d : c, juste = `$f'(x) = ${a}(${poly(c, d)}) + ${dv}(${poly(a, b)})$`;
      return {
        type: 'relations', sujet: 'dérivée d\'un produit', intro: `Soit $f(x) = (${poly(a, b)})(${poly(c, d)})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${poly(a, b)}$ et $v(x) = ${poly(c, d)}$.`, fausse: cas,
        v: { xs: XS, "u'": () => a, "v'": () => c, "f'": (x) => 2 * a * c * x + a * d + b * c },
        lignes: [`$u'(x) = ${a}$`, `$v'(x) = ${dv}$`, ...(cas === 3 ? [`$f'(x) = ${a} \\times ${c}$`, `$f'(x) = ${a * c}$`] : [juste, cas === 2 ? `$f'(x) = ${poly(a * c + a * dv, a * d + b * dv)}$` : `$f'(x) = ${poly(a * c, F)}$`])],
        pourquoi: cas === 2 ? `Le nombre seul de $v(x)$ est une constante : sa dérivée est $0$, donc $v'(x) = ${c}$.` : cas === 3 ? 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.' : `Chacun des deux termes donne $${a * c}x$ : en tout, $${2 * a * c}x$.`,
        correction: `$f'(x) = ${a}(${poly(c, d)}) + ${c}(${poly(a, b)}) = ${poly(2 * a * c, a * d + b * c)}$.`,
        demande: 'Quelle est l\'expression juste de $f\'(x)$, développée et réduite ?', reponse: poly(2 * a * c, a * d + b * c), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x + 5' },
        indice: 'Refais le calcul sans regarder le travail : dérive d\'abord chaque facteur, puis écris la formule du produit.', indice2: 'Pour contrôler, développe $f(x)$, puis dérive l\'expression obtenue.'
      };
    },

    erreur_1A4() {
      // Ligne fausse variable : 2 (puissance de puissance), 3 (produit) ou 4 (quotient)
      const f = rnd(2, 4), a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), c = rnd(2, 6), d = rnd(2, 5, [c]), e = (k) => `e^{${k === 1 ? '' : k}x}`;
      const juste = a * b + c - d, u = f === 2 ? a + b : a * b, v = f === 3 ? u * c : u + c, w = f === 4 ? v + d : v - d;
      return {
        type: 'calcul', sujet: 'propriétés de l\'exponentielle', intro: `Voici la simplification ${de(nom())}.`, fausse: f, v: { xs: XS },
        lignes: [`$\\dfrac{\\left(${e(a)}\\right)^{${b}} \\times ${e(c)}}{${e(d)}}$`, `$= \\dfrac{${e(u)} \\times ${e(c)}}{${e(d)}}$`, `$= \\dfrac{${e(v)}}{${e(d)}}$`, `$= ${e(w)}$`],
        pourquoi: f === 2 ? `$\\left(${e(a)}\\right)^{${b}}$ est le produit de $${b}$ facteurs $${e(a)}$ : on **multiplie** les exposants.`
          : f === 3 ? 'Dans un produit d\'exponentielles, on **ajoute** les exposants.' : 'Dans un quotient d\'exponentielles, on **soustrait** l\'exposant du dénominateur.',
        correction: `$\\dfrac{${e(a * b)} \\times ${e(c)}}{${e(d)}} = \\dfrac{${e(a * b + c)}}{${e(d)}} = ${e(juste)}$.`,
        demande: 'L\'expression est égale à $e^{kx}$. Combien vaut $k$ ?', reponse: juste, cible: `${a}*${b}+${c}-${d}`,
        indice: 'Les règles sont les mêmes qu\'avec les puissances de $10$.', indice2: 'Produit : les exposants s\'ajoutent. Quotient : ils se soustraient. Puissance de puissance : ils se multiplient.'
      };
    },

    erreur_1A5() {
      // Ligne fausse variable : 2 (u_n + 1 au lieu de u_{n+1}), 3 (carré d'une somme) ou 4 (signe oublié dans la soustraction)
      const f = rnd(2, 4), a = rnd(2, 6), b = rnd(1, 9);
      const dev = f === 2 ? `${a}n^2 + ${b + 1}` : f === 3 ? `${a}n^2 + ${a + b}` : `${a}n^2 + ${2 * a}n + ${a + b}`;
      return {
        type: 'relations', sujet: 'terme suivant d\'une suite', intro: `Soit $u_n = ${a}n^2 + ${b}$ pour tout entier naturel $n$. ${nom()} étudie le sens de variation de la suite.`, fausse: f,
        v: { xs: [0, 1, 2, 3, 7], lettre: 'n', dyn: (n) => ({ u_n: a * n * n + b, 'u_{n+1}': a * (n + 1) ** 2 + b }) },
        lignes: [`$u_n = ${a}n^2 + ${b}$`, f === 2 ? `$u_{n+1} = ${a}n^2 + ${b} + 1$` : `$u_{n+1} = ${a}(n + 1)^2 + ${b}$`, `$u_{n+1} = ${dev}$`, `$u_{n+1} - u_n = ${f === 2 ? 1 : f === 3 ? a : `${2 * a}n + ${a + 2 * b}`}$`],
        pourquoi: f === 2 ? '$u_{n+1}$ est le terme de rang $n + 1$ : on remplace $n$ par $n + 1$ **dans la formule**. Ce n\'est pas $u_n + 1$.'
          : f === 3 ? 'Le carré d\'une somme contient un double produit : $(n + 1)^2 = n^2 + 2n + 1$.' : `On soustrait $u_n$ **entier** : le signe $-$ change aussi le signe de $${b}$, donc les constantes s'éliminent.`,
        correction: `$u_{n+1} = ${a}(n + 1)^2 + ${b} = ${a}n^2 + ${2 * a}n + ${a + b}$, donc $u_{n+1} - u_n = ${2 * a}n + ${a}$. Cette différence est strictement positive : la suite est strictement croissante.`,
        demande: 'Combien vaut $u_2 - u_1$ ?', reponse: 3 * a, cible: String(3 * a),
        indice: 'Calcule $u_1$ et $u_2$ avec la formule de $u_n$, puis compare avec ce que donne chaque ligne pour $n = 1$.', indice2: 'Trois calculs à contrôler : le remplacement de $n$ par $n + 1$, le développement du carré, la soustraction.'
      };
    },

    erreur_1A6() {
      const p = pick([0, 0, 1, 1, rnd(2, 5)]), u0 = rnd(1, 9), r = rnd(2, 5), n = pick([10, 20, 30, 12, 14]), un = u0 + (n - p) * r, k = n - p + 1, faux = p === 1 ? n + 1 : n - p, forme = rnd(0, 2);
      const compte = { t: `La somme contient $${faux}$ termes.`, c: `${faux} = ${k}` }, e = `${u0} + ${n - p} \\times ${r}`;
      return {
        type: 'relations', sujet: 'nombre de termes d\'une somme', intro: `$(u_n)$ est arithmétique, de premier terme $u_${p} = ${u0}$ et de raison $${r}$. ${nom()} calcule $S = u_${p} + u_${p + 1} + \\dots + u_{${n}}$.`, fausse: forme + 1, v: { S: k * (u0 + un) / 2, [`u_{${n}}`]: un },
        lignes: [...[[compte, `$u_{${n}} = ${e} = ${un}$`], [`$u_{${n}} = ${e} = ${un}$`, compte], [`$u_{${n}} = ${e}$`, `$u_{${n}} = ${un}$`, compte]][forme], `$S = ${faux} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(faux * (u0 + un) / 2)}$`],
        pourquoi: `De $u_${p}$ à $u_{${n}}$, il y a $${n}${p ? ` - ${p}` : ''} + 1 = ${k}$ termes, car on compte aussi $u_${p}$.`,
        correction: `$S = ${k} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(k * (u0 + un) / 2)}$.`,
        demande: 'Combien vaut $S$ ?', reponse: txt(k * (u0 + un) / 2), cible: 'S',
        indice: 'Combien de termes y a-t-il de $u_0$ à $u_2$ ?', indice2: 'De $u_p$ à $u_n$, il y a $n - p + 1$ termes.'
      };
    },

    erreur_1G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
      return {
        type: 'relations', sujet: 'signe d\'un sinus', intro: `Un réel $x$ de $[-\\pi ; 0]$ vérifie $\\cos(x) = ${fr(a, c)}$. ${nom()} calcule $\\sin(x)$.`, fausse: 3, v: { x: -Math.acos(a / c), radians: true },
        ...((r, s, f) => ({ fausse: 2 + r + s, lignes: [r ? ['$\\cos^2(x) + \\sin^2(x) = 1$'] : [], s ? [`$\\sin^2(x) = 1 - ${fr(a * a, c * c)}$`, `$\\sin^2(x) = ${fr(b * b, c * c)}$`] : [`$\\sin^2(x) = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}$`], [`$\\sin(x) = \\sqrt{${fr(b * b, c * c)}} = ${fr(b, c)}$`], f ? [`$\\sin(\\pi - x) = \\sin(x) = ${fr(b, c)}$`] : []].flat() }))(...pick([[0, 0], [0, 0], [0, 1], [1, 0], [1, 1], [1, 1]]), pick([0, 1])),
        pourquoi: 'Sur $[-\\pi ; 0]$, le point du cercle est dans la moitié **inférieure** : son sinus est négatif.',
        correction: `$\\sin(x) = -${fr(b, c)}$.`,
        demande: `Combien vaut $\\sin(x)$ ?${FRACTION}`, reponse: `-${b}/${c}`, cible: `-${b}/${c}`,
        indice: 'Place l\'intervalle donné sur le cercle trigonométrique.', indice2: 'Deux nombres ont le même carré : lequel convient ?'
      };
    },

    erreur_1G2() {
      const forme = rnd(1, 3);
      let a, b, c, d;
      do { a = rnd(2, 7); b = rnd(1, 6); c = rnd(2, 7); d = rnd(1, 6); } while (c === d || a * c === b * d);
      const p = a * c, r = b * d, x = forme === 1 ? a * d : p, y = forme === 1 ? b * c : r, z = forme === 2 ? x + y : forme === 3 ? y - x : x - y;
      return {
        type: 'relations', sujet: 'produit scalaire en coordonnées', intro: `Dans un repère orthonormé, $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur produit scalaire.`, fausse: forme, v: { S: p - r },
        lignes: [[forme === 1 ? `${a} \\times ${d} + (-${b}) \\times ${c}` : `${a} \\times ${c} + (-${b}) \\times ${d}`], [`${x} ${forme === 2 ? '+' : '-'} ${y}`], [String(z)]].map(([e]) => ({ t: `$\\vec{u} \\cdot \\vec{v} = ${e}$`, c: `S = ${e}` })),
        pourquoi: [`On multiplie les abscisses entre elles et les ordonnées entre elles : $${a} \\times ${c}$ et $(-${b}) \\times ${d}$.`, `$(-${b}) \\times ${d} = -${r}$ : le produit de deux nombres de signes contraires est négatif.`, `$${p} - ${r} = ${p - r}$ : le résultat est ${p > r ? 'positif' : 'négatif'}, car $${p}$ est plus ${p > r ? 'grand' : 'petit'} que $${r}$.`][forme - 1],
        correction: `$\\vec{u} \\cdot \\vec{v} = ${p} - ${r} = ${p - r}$.`,
        demande: 'Combien vaut $\\vec{u} \\cdot \\vec{v}$ ?', reponse: a * c - b * d, cible: 'S',
        indice: 'Refais le calcul toi-même, puis compare chaque ligne avec la tienne.', indice2: '$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$, avec les signes des coordonnées.'
      };
    },

    erreur_1G3() {
      const forme = rnd(1, 3), b = rnd(2, 8), c = rnd(2, 8, [b]), t = forme === 2 || (forme === 1 && Math.random() < 0.4) ? 120 : 60, S = b * b + c * c, p = b * c, R = t === 60 ? S - p : S + p;
      // forme 1 : facteur 2 oublié ; forme 2 : cos(120°) pris positif ; forme 3 : priorité de la multiplication
      const k = forme === 1 ? p : 2 * p, co = t === 120 && forme !== 2 ? -0.5 : 0.5, z = forme === 3 ? (S - k) / 2 : S - k * co;
      return {
        type: 'relations', sujet: 'formule d\'Al-Kashi', intro: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${t}^\\circ$. ${nom()} calcule $BC^2$.`, fausse: forme, v: { BC: Math.sqrt(R), AB: c, AC: b, BAC: t },
        lignes: [`$BC^2 = AB^2 + AC^2 - ${forme === 1 ? '' : '2 \\times '}AB \\times AC \\times \\cos(\\widehat{BAC})$`, `$BC^2 = ${c * c} + ${b * b} - ${k} \\times ${co < 0 ? '(-0{,}5)' : '0{,}5'}$`, forme === 3 ? `$BC^2 = ${S - k} \\times 0{,}5$` : `$BC^2 = ${S} ${co < 0 ? '+' : '-'} ${dec(k / 2)}$`, `$BC^2 = ${dec(z)}$`],
        pourquoi: ['Il manque un facteur $2$ dans le dernier terme : la formule d\'Al-Kashi vient de $\\|\\vec{u} - \\vec{v}\\|^2$, qui contient un double produit.', '$\\cos(120^\\circ) = -0{,}5$ : le cosinus d\'un angle obtus est négatif.', `La multiplication est prioritaire : $0{,}5$ ne multiplie que $${2 * p}$.`][forme - 1],
        correction: `$BC^2 = ${S} ${t === 60 ? '-' : '+'} ${p} = ${R}$.`,
        demande: 'Combien vaut $BC^2$ ?', reponse: R, cible: 'BC^2',
        indice: 'Écris toi-même la formule d\'Al-Kashi, puis compare chaque ligne avec ton calcul.', indice2: 'Vérifie dans l\'ordre : la formule, la valeur du cosinus, puis la priorité des opérations.'
      };
    },

    erreur_1S1() {
      const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]), a = pick([0.1, 0.2, 0.3]), b = pick([0.4, 0.5, 0.6]), forme = rnd(1, 3), q = r4(1 - p), t = r4(p * a + q * b);
      const x = forme === 1 ? r4(p + a) : r4(p * a), y = forme === 2 ? r4(p * b) : r4(q * b), z = forme === 3 ? r4(x * y) : r4(x + y);
      return {
        type: 'relations', sujet: 'probabilités totales', intro: `On donne $P(A) = ${dec(p)}$, $P_A(B) = ${dec(a)}$ et $P_{\\overline{A}}(B) = ${dec(b)}$. ${nom()} calcule $P(B)$.`, fausse: forme, v: { 'P(B)': t },
        lignes: [
          { t: `$P(A \\cap B) = ${dec(p)} ${forme === 1 ? '+' : '\\times'} ${dec(a)} = ${dec(x)}$`, c: `${r4(p * a)} = ${x}` },
          { t: `$P(\\overline{A} \\cap B) = ${dec(forme === 2 ? p : q)} \\times ${dec(b)} = ${dec(y)}$`, c: `${r4(q * b)} = ${y}` },
          { t: `$P(B) = ${dec(x)} ${forme === 3 ? '\\times' : '+'} ${dec(y)} = ${dec(z)}$`, c: `P(B) = ${z}` }],
        pourquoi: ['Le long d\'un chemin de l\'arbre, on **multiplie** les probabilités : $P(A \\cap B) = P(A) \\times P_A(B)$.', `Ce chemin commence par $\\overline{A}$, et non par $A$ : sa première branche porte $1 - ${dec(p)} = ${dec(q)}$.`, '$B$ se réalise par un chemin **ou** par l\'autre, jamais par les deux : on **additionne** les probabilités des deux chemins.'][forme - 1],
        correction: `$P(B) = ${dec(p)} \\times ${dec(a)} + ${dec(q)} \\times ${dec(b)} = ${dec(r4(p * a))} + ${dec(r4(q * b))} = ${dec(t)}$.`,
        demande: 'Combien vaut $P(B)$ ?', reponse: txt(t), cible: 'P(B)',
        indice: 'Imagine $1\\,000$ personnes : combien sont dans $A$, puis dans $B$ ?', indice2: 'Dessine l\'arbre, puis compare chaque ligne du travail avec un de ses chemins.'
      };
    },

    erreur_1S2() {
      const x1 = -rnd(1, 4), x2 = rnd(1, 4), x3 = rnd(5, 12), [p1, p2, p3] = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.4, 0.4, 0.2], [0.7, 0.2, 0.1]]), f = rnd(1, 4);
      const a = r4(x1 * p1), b = r4(x2 * p2), c = r4(x3 * p3), S = r4(a + b + c);
      if (S === 0) return this.erreur_1S2();
      // f : rang de la ligne fausse ; les lignes suivantes reprennent le résultat faux sans nouvelle erreur
      const a2 = f === 1 ? -a : a, c2 = f === 2 ? r4(c / 10) : c, T = r4((f === 3 ? -a : a2) + b + c2), P = [[x1, p1], [x2, p2], [x3, p3]].map(([x, p]) => `${x} \\times ${dec(p)}`);
      return {
        type: 'relations', sujet: 'espérance', intro: `$X$ prend les valeurs $${x1}$, $${x2}$ et $${x3}$ avec les probabilités $${dec(p1)}$, $${dec(p2)}$ et $${dec(p3)}$. ${nom()} calcule son espérance.`, fausse: f, v: { 'E(X)': S },
        lignes: [`$${P[0]} = ${dec(a2)}$`, { t: `$${P[1]} = ${dec(b)}$ et $${P[2]} = ${dec(c2)}$`, c: `${P[2]} = ${dec(c2)}` }, `$${dec(a2)} + ${dec(b)} + ${dec(c2)} = ${dec(T)}$`,
          f === 4 ? { t: `Il y a trois valeurs, donc $E(X) = ${fr(dec(T), 3)}$.`, c: `E(X) = ${T}/3` } : { t: `Donc $E(X) = ${dec(T)}$.`, c: `E(X) = ${T}` }],
        pourquoi: [`La valeur $${x1}$ est négative et une probabilité est positive : leur produit est négatif, et vaut $${dec(a)}$.`, `La virgule est mal placée : $${P[2]} = ${dec(c)}$.`, `Le premier terme est négatif : il fait diminuer la somme, qui vaut $${dec(S)}$.`, 'Les probabilités jouent déjà le rôle des poids, et leur somme vaut $1$ : il n\'y a plus rien à diviser.'][f - 1],
        correction: `$E(X) = ${P.join(' + ')} = ${dec(S)}$.`,
        demande: 'Combien vaut $E(X)$ ?', reponse: txt(S), cible: 'E(X)',
        indice: 'L\'espérance est la somme des produits « valeur × probabilité ».', indice2: 'Refais chaque produit, avec son signe, puis la somme. Vérifie enfin que la conclusion suit la définition.'
      };
    },

    erreur_1S3() {
      const N = rnd(4, 6), L = Array.from({ length: N }, () => 0); let z = rnd(2, 5);
      L.forEach((_, i) => { L[i] = z; z += rnd(2, 5); });
      const k = rnd(1, N - 2), f = rnd(1, 3), rang = (i) => (i === 1 ? '1er' : `${i}e`);
      const lu = f === 1 ? L[k - 1] : L[k], der = f === 2 ? L[N - 1] : lu + 1, long = f === 3 ? N : N + 1;
      return {
        type: 'relations', sujet: 'indices d\'une liste', intro: `Voici un programme.${python([`L = [${L.join(', ')}]`, `L.append(L[${k}] + 1)`, 'print(L[-1] + len(L))'])}${nom()} cherche ce qu'il affiche.`, fausse: f,
        lignes: [{ t: `L[${k}] est le ${rang(f === 1 ? k : k + 1)} élément : il vaut $${lu}$.`, c: `${lu} = ${L[k]}` },
          { t: f === 2 ? `On ajoute $${lu + 1}$ à la liste. L[-1] vaut $${der}$.` : `On ajoute $${lu} + 1 = ${lu + 1}$ à la fin de la liste : L[-1] vaut $${der}$.`, c: `${der} = ${L[k] + 1}` },
          { t: `La liste contient $${long}$ éléments : len(L) vaut $${long}$.`, c: `${long} = ${N + 1}` },
          { t: `Le programme affiche $${der} + ${long} = ${der + long}$.`, c: `${der + long} = ${L[k] + 1 + N + 1}` }],
        pourquoi: [`Les indices commencent à $0$ : L[0] est le premier élément, et L[${k}] est le ${k + 1}e.`, `append place le nouvel élément à la fin : L[-1] est donc $${L[k] + 1}$, et non l'ancien dernier élément.`, `La liste avait $${N}$ éléments, et append en a ajouté un.`][f - 1],
        correction: `L[${k}] vaut $${L[k]}$, donc on ajoute $${L[k] + 1}$ à la fin. La liste a maintenant $${N + 1}$ éléments. Le programme affiche $${L[k] + 1} + ${N + 1} = ${L[k] + N + 2}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: L[k] + N + 2, cible: `${L[k]}+1+${N + 1}`,
        indice: 'Écris la liste après append, avec l\'indice de chaque élément.', indice2: 'En Python, le premier indice est $0$, et L[-1] est le dernier élément.'
      };
    },

    // ===================================================================== Terminale
    erreur_TA1() {
      const forme = rnd(1, 3), a = forme === 3 ? rnd(2, 5) : rnd(3, 5), k = rnd(1, 6), c = rnd(2, 6), b = k * (a - 1), P = `${c} \\times ${a}^{n+1}`;
      return {
        type: 'relations', sujet: 'hérédité d\'une récurrence', intro: `$u_0 = ${c - k}$ et $u_{n+1} = ${a}u_n + ${b}$. ${nom()} veut montrer par récurrence que $u_n = ${c} \\times ${a}^n - ${k}$ et suppose cette égalité vraie au rang $n$.`, fausse: forme,
        v: { xs: [0, 1, 2, 3, 5], lettre: 'n', dyn: (n) => ({ u_n: c * a ** n - k, 'u_{n+1}': c * a ** (n + 1) - k, u_3: c * a ** 3 - k }) },
        lignes: [
          `$u_{n+1} = ${a}\\left(${c} \\times ${a}^n - ${k}${forme === 1 ? ` + ${b}\\right)` : `\\right) + ${b}`}$`,
          `$u_{n+1} = ${P} - ${forme === 2 ? k : a * k} + ${forme === 1 ? a * b : b}$`,
          `$u_{n+1} = ${P} ${pm([a * b - a * k, b - k, -a * k - b][forme - 1])}$`],
        pourquoi: [`Dans la relation, $${a}$ ne multiplie que $u_n$ : le nombre $${b}$ s'ajoute après, hors de la parenthèse.`, `$${a}$ multiplie toute la parenthèse : aussi $-${k}$.`, `$-${a * k} + ${b} = -${k}$ : on ajoute $${b}$, on ne le soustrait pas.`][forme - 1],
        correction: `$u_{n+1} = ${a}\\left(${c} \\times ${a}^n - ${k}\\right) + ${b} = ${P} - ${a * k} + ${b} = ${P} - ${k}$ : la propriété est vraie au rang $n + 1$. Au rang $3$, on obtient $u_3 = ${c} \\times ${a}^3 - ${k} = ${c * a ** 3 - k}$.`,
        demande: 'Avec le calcul corrigé, combien vaut $u_3$ ?', reponse: c * a ** 3 - k, cible: `${c} \\times ${a}^3 - ${k}`,
        indice: 'Écris d\'abord ce que l\'on veut obtenir au rang $n + 1$, puis compare.', indice2: 'Contrôle chaque ligne avec $n = 0$ : elle doit donner $u_1$.'
      };
    },

    erreur_TA2() {
      const c = rnd(2, 5), a = rnd(1, 9, [c]), b = rnd(1, 9), d = rnd(1, 9), F = pick([1, 2, 3, 4]), g = `${c} + \\frac{${d}}{n}`, h = `${a} + \\frac{${b}}{n^2}`, r = `${c} + \\frac{${d}}{2}`, gauche = `${fr(4 * a + b, 4 * c + 2 * d)} = `;
      const juste = { t: `On factorise par $n^2$ : $u_n = ${fr(h, g)}$.`, c: gauche + fr(`${a} + \\frac{${b}}{4}`, r) }, somme = { t: `Donc $\\ell = ${ff(a + b, c)}$.`, c: `\\ell = ${fr(a + b, c)}` };
      return {
        type: 'relations', sujet: 'forme indéterminée', intro: `${nom()} cherche la limite $\\ell$ de la suite $u_n = ${fr(`${a === 1 ? '' : a}n^2 + ${b}`, `${c}n^2 + ${d}n`)}$.`, fausse: F, v: { '\\ell': a / c },
        lignes: [
          [{ t: `On factorise par $n^2$ : $u_n = ${fr(`${a} + ${b}`, g)}$.`, c: gauche + fr(`${a} + ${b}`, r) }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, somme],
          [juste, { t: `Le numérateur tend vers $${a} + ${b} = ${a + b}$.`, c: `${a} = ${a + b}` }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, somme],
          [{ t: 'Le numérateur tend vers $+\\infty$.', c: `${a} > 0` }, { t: 'Le dénominateur tend vers $+\\infty$.', c: `${c} > 0` }, { t: 'Le quotient de deux infinis vaut $1$, donc $\\ell = 1$.', c: '\\ell = 1' }],
          [juste, { t: `Le numérateur tend vers $${a}$.`, c: `${a} > 0` }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, { t: `Donc $\\ell = ${ff(c, a)}$.`, c: `\\ell = ${fr(c, a)}` }]
        ][F - 1],
        pourquoi: ['En factorisant par $n^2$, il faut diviser **tous** les termes du numérateur par $n^2$, y compris la constante.', `La fraction $\\frac{${b}}{n^2}$ tend vers $0$, et non vers $${b}$.`, '« $\\frac{\\infty}{\\infty}$ » est une forme **indéterminée** : on ne peut rien en conclure directement.', 'La limite du **numérateur** se place en haut : le quotient a été renversé.'][F - 1],
        correction: `On factorise par $n^2$ : $u_n = ${fr(`${a} + \\frac{${b}}{n^2}`, `${c} + \\frac{${d}}{n}`)}$, donc $\\ell = ${ff(a, c)}$.`,
        demande: `Combien vaut $\\ell$ ?${FRACTION}`, reponse: qa(a, c), cible: '\\ell',
        indice: 'Calcule $u_{100}$ à la calculatrice.', indice2: 'Mets le terme de plus haut degré en facteur en haut et en bas.'
      };
    },

    erreur_TA3() {
      if (Math.random() < 0.5) {
        // cube calculé comme un triple : la ligne fausse est la première ou la deuxième
        const un = Math.random() < 0.35, u = un ? rnd(3, 5) : rnd(2, 3), w = u + 1, z = rnd(1, 5), y = un ? u : w;
        const k = rnd(Math.max(y * (3 + z), un ? 0 : u ** 3 + z * u) + 1, y ** 3 + z * y - 1), h = (x) => x ** 3 + z * x - k, F = 3 * y + z * y - k;
        return {
          type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 + ${z === 1 ? '' : z}x - ${k}$, continue et strictement croissante sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${u} ; ${w}]$.`, fausse: un ? 1 : 2, v: { f: h },
          lignes: [`$f(${u}) = ${un ? F : h(u)}$`, `$f(${w}) = ${un ? h(w) : F}$`, { t: `$0$ ${un ? 'est' : 'n\'est pas'} compris entre $f(${u})$ et $f(${w})$.`, c: un ? `f(${u}) \\leqslant 0` : `f(${w}) \\leqslant 0` }, { t: `L'équation $f(x) = 0$ ${un ? 'a donc une unique' : 'n\'a donc aucune'} solution dans $[${u} ; ${w}]$.`, c: un ? `f(${u}) \\leqslant 0` : `f(${w}) \\leqslant 0` }],
          pourquoi: `Le cube a été calculé comme un triple : $${y}^3 = ${y ** 3}$, et non $${3 * y}$. Donc $f(${y}) = ${h(y)}$.`,
          correction: un ? `$f$ est strictement croissante et $f(${u}) = ${h(u)} > 0$ : l'équation n'a aucune solution dans $[${u} ; ${w}]$.` : `$f(${u}) = ${h(u)} < 0$ et $f(${w}) = ${h(w)} > 0$. Comme $f$ est continue et strictement croissante, l'équation a une unique solution dans $[${u} ; ${w}]$.`,
          demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${u} ; ${w}]$ ?`, reponse: un ? 0 : 1, cible: un ? '0' : '1',
          indice: 'Refais chaque calcul, puis vérifie chaque hypothèse du théorème.', indice2: `Place $f(${u})$, $f(${w})$ et $0$ sur une droite graduée.`
        };
      }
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
      // Ligne fausse variable : 1 (dérivée du terme en x²), 2 (dérivée seconde) ou 3 (f' étudiée à la place de f'', ou équation mal résolue)
      const f = rnd(1, 3), a = f === 1 ? pick([2, 4, 6, 8]) : rnd(1, 7), b = rnd(1, 9), signe = f === 3 && Math.random() < 0.5;
      const m = f === 1 ? 3 * a : 6 * a, x0 = f === 1 ? a / 2 : signe ? -a : 2 * a, d = f === 3 && !signe ? 'f\'' : 'f\'\'';
      return {
        type: 'relations', sujet: 'point d\'inflexion', intro: `Soit $f(x) = x^3 - ${3 * a}x^2 + ${b}$. ${nom()} cherche l'abscisse $x_0$ du point d'inflexion de sa courbe.`, fausse: f, v: { xs: XS, "f''": (x) => 6 * x - 6 * a, "f'": (x) => 3 * x * x - 6 * a * x, x_0: a },
        lignes: [`$f'(x) = 3x^2 - ${m}x$`, `$f''(x) = ${f === 2 ? 3 : 6}x - ${m}$`, { t: `$${d}(x)$ s'annule en changeant de signe en $${x0}$, donc $x_0 = ${x0}$.`, c: `x_0 = ${x0}` }],
        pourquoi: f === 1 ? `La dérivée de $x^2$ est $2x$ : celle de $${3 * a}x^2$ est $${6 * a}x$.` : f === 2 ? 'La dérivée de $x^2$ est $2x$ : celle de $3x^2$ est $6x$.'
          : signe ? `L'équation $6x - ${6 * a} = 0$ donne $6x = ${6 * a}$, et non $6x = -${6 * a}$.` : 'Un point d\'inflexion se lit sur le signe de $f\'\'$, et non de $f\'$ : là où $f\'$ change de signe, il y a un extremum.',
        correction: `$f'(x) = 3x^2 - ${6 * a}x$ et $f''(x) = 6x - ${6 * a}$. $f''(x)$ s'annule en changeant de signe en $${a}$, donc $x_0 = ${a}$.`,
        demande: 'Combien vaut $x_0$ ?', reponse: a, cible: 'x_0',
        indice: 'Refais le calcul sans regarder le travail : dérive deux fois, puis cherche le point d\'inflexion.', indice2: 'Trois points à contrôler : les coefficients de chaque dérivée, la fonction étudiée, la résolution de l\'équation.'
      };
    },

    erreur_TA5() {
      const F = rnd(2, 4), a = rnd(2, 5), k = rnd(2, 3), b = rnd(2, 7), c = rnd(2, 9), P = a ** k, A = F === 2 ? k * a : P, S = F === 3 ? A + b : A * b;
      if (P * b % c || P === k * a || P * b === c || P + b === P * b || P * b - c <= 1 || P * b - c === P * b / c) return this.erreur_TA5();
      return {
        type: 'calcul', sujet: 'propriétés du logarithme', intro: `Voici le calcul ${de(nom())}.`, fausse: F,
        lignes: [`$${k}\\ln(${a}) + \\ln(${b}) - \\ln(${c})$`, `$= \\ln(${A}) + \\ln(${b}) - \\ln(${c})$`, `$= \\ln(${S}) - \\ln(${c})$`, `$= \\ln\\left(${F === 4 ? S - c : ff(S, c)}\\right)$`],
        pourquoi: ['Le coefficient devient un **exposant** : $n\\ln(a) = \\ln(a^n)$.', 'Le logarithme transforme un **produit** en somme : $\\ln(a) + \\ln(b) = \\ln(ab)$.', 'Une différence de logarithmes est le logarithme d\'un **quotient** : $\\ln(a) - \\ln(b) = \\ln\\left(\\frac{a}{b}\\right)$.'][F - 2],
        correction: `$\\ln(${P}) + \\ln(${b}) - \\ln(${c}) = \\ln(${P * b}) - \\ln(${c}) = \\ln(${P * b / c})$.`,
        demande: 'Le résultat s\'écrit $\\ln(k)$. Combien vaut $k$ ?', reponse: P * b / c, cible: `${P}*${b}/${c}`,
        indice: 'Calcule chaque ligne à la calculatrice.', indice2: 'Trois propriétés servent ici : pour un coefficient, pour une somme et pour une différence. Contrôle chacune d\'elles.'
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
      // Ligne fausse variable : 1 (F(b) mal calculé), 2 (carré d'un nombre négatif) ou 3 (parenthèses oubliées)
      const f = rnd(1, 3), a = rnd(1, 4), c = a + rnd(1, 4), b = rnd(2, 5), Fb = b * b + c * b, Fa = a * a - c * a;
      const G = f === 1 ? b * b + c : Fb, H = f === 2 ? -a * a - c * a : Fa, J = f === 3 ? Fb + Fa : G - H;
      return {
        type: 'relations', sujet: 'calculer une intégrale', intro: `${nom()} calcule $I = \\displaystyle\\int_{-${a}}^{${b}} (2x + ${c})\\,dx$ avec la primitive $F(x) = x^2 + ${c}x$.`, fausse: f, v: { F: (x) => x * x + c * x, I: Fb - Fa },
        lignes: [`$F(${b}) = ${b * b} + ${f === 1 ? c : c * b} = ${G}$`, `$F(-${a}) = ${f === 2 ? '-' : ''}${a * a} - ${a * c} = ${H}$`, f === 3 ? `$I = ${Fb} - ${-Fa}$` : `$I = ${G} - (${H})$`, `$I = ${J}$`],
        pourquoi: f === 1 ? `Le second terme est $${c}x$ : pour $x = ${b}$, il vaut $${c} \\times ${b} = ${c * b}$, et non $${c}$.` : f === 2 ? `Le carré d'un nombre négatif est positif : $(-${a})^2 = ${a * a}$.` : `$I = F(${b}) - F(-${a}) = ${Fb} - (${Fa})$ : soustraire un nombre négatif revient à ajouter son opposé.`,
        correction: f === 3 ? `$I = ${Fb} + ${-Fa} = ${Fb - Fa}$.` : `${f === 1 ? `$F(${b}) = ${b * b} + ${c * b} = ${Fb}$` : `$F(-${a}) = ${a * a} - ${a * c} = ${Fa}$`}, donc $I = ${Fb} - (${Fa}) = ${Fb - Fa}$.`,
        demande: 'Combien vaut $I$ ?', reponse: Fb - Fa, cible: 'I',
        indice: 'Refais chaque calcul toi-même, avec des parenthèses autour des nombres négatifs.', indice2: `Calcule $F(${b})$, puis $F(-${a})$, et compare avec chaque ligne. Contrôle ensuite la différence.`
      };
    },

    erreur_TA8() {
      // Ligne fausse variable : 1 (dérivée de u), 2 (exposant non baissé, ou n oublié) ou 3 (facteur u' perdu, ou additionné)
      const a = rnd(2, 6), b = rnd(1, 9), n = rnd(3, 5), f = rnd(1, 3), h = Math.random() < 0.5, U = `(${a}x + ${b})`, m = f === 2 && h ? n : n - 1;
      return {
        type: 'relations', sujet: 'dérivée d\'une composée', intro: `Soit $f(x) = (${a}x + ${b})^${n}$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x + ${b}$.`, fausse: f, v: { xs: XS, "f'": (x) => n * a * (a * x + b) ** (n - 1), "u'": () => a, f: (x) => (a * x + b) ** n, u: (x) => a * x + b },
        lignes: [`$u'(x) = ${f === 1 ? `${a}x` : a}$`, `$f'(x) = ${f === 2 && !h ? '' : `${n} \\times `}u'(x) \\times (u(x))^${m}$`, `$f'(x) = ${f === 1 ? `${n * a}x` : f === 2 ? (h ? n * a : a) : h ? n : n + a}${U}^${m}$`],
        pourquoi: f === 1 ? `La dérivée de $${a}x + ${b}$ est le nombre $${a}$, sans $x$.` : f === 2 ? (h ? 'L\'exposant descend de $1$ quand on dérive une puissance.' : `Il manque le facteur $${n}$ : l'exposant passe devant.`) : h ? `Il manque le facteur $u'(x) = ${a}$, pourtant présent à la ligne 2.` : `On multiplie $${n}$ par $${a}$, on ne les additionne pas.`,
        correction: `$u'(x) = ${a}$, donc $f'(x) = ${n} \\times ${a} \\times ${U}^${n - 1} = ${n * a}${U}^${n - 1}$.`,
        demande: `On écrit $f'(x) = k(${a}x + ${b})^${n - 1}$. Combien vaut $k$ ?`, reponse: n * a, cible: `${n}*${a}`,
        indice: 'Refais le calcul sans regarder le travail : dérive $u$, puis applique la formule de $(u^n)\'$.', indice2: 'Trois points à contrôler : la dérivée de $u$, la formule $(u^n)\' = n\\,u\'\\,u^{n-1}$, le calcul du coefficient.'
      };
    },

    erreur_TA9() {
      if (Math.random() < 0.6) {
        // constante dérivée à tort (ligne 1), ou coefficient effacé dans la parenthèse (ligne 3)
        const un = Math.random() < 0.5, a = rnd(2, 6), b = rnd(1, 6, [a]), m = rnd(2, 6), c = Math.random() < 0.5, sg = c ? '-' : '', f = c ? '\\cos' : '\\sin', g = c ? '\\sin' : '\\cos', K = (c ? -1 : 1) * m * a, A = un ? a + b : a, I = `${a}x + ${b}`;
        return {
          type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}${f}(${I})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${I}$.`, fausse: un ? 1 : 3, v: { xs: XS, radians: true, "u'": () => a, "f'": (x) => K * (c ? Math.sin(a * x + b) : Math.cos(a * x + b)) },
          lignes: [`$u'(x) = ${A}$`, `$f'(x) = ${sg}${m} \\times ${A} \\times ${g}(${I})$`, `$f'(x) = ${sg}${m * A}${g}(${un ? I : `x + ${b}`})$`],
          pourquoi: un ? `La dérivée de la constante $${b}$ est $0$, donc $u'(x) = ${a}$.` : `Multiplier par $${a}$ devant ne retire rien dans la parenthèse : on garde $${I}$.`,
          correction: `$f'(x) = ${sg}${m} \\times ${a} \\times ${g}(${I}) = ${K}${g}(${I})$.`,
          demande: `On écrit $f'(x) = k${g}(${I})$. Combien vaut $k$ ?`, reponse: K, cible: `${sg}${m}*${a}`,
          indice: 'Refais chaque ligne : la dérivée de $u$, puis la formule, puis le produit.', indice2: c ? '$(\\cos u)\' = -u\'\\sin u$.' : '$(\\sin u)\' = u\'\\cos u$.'
        };
      }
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
      // C est aligné avec A et B dans les cas 1 et 2 (erreur de signe sur une cote), pas dans le cas 3 (cote non vérifiée)
      const cas = rnd(1, 3), A = [rnd(-3, 3), rnd(-3, 3), rnd(-4, -1)], u = [rnd(1, 4), rnd(1, 4), rnd(1, 4)], k = rnd(2, 3), e = cas === 3 ? pick([-2, -1, 1, 2]) : 0;
      const B = A.map((a, j) => a + u[j]), C = A.map((a, j) => a + k * u[j] + (j === 2 ? e : 0)), w = u[2] + (cas === 1 ? 2 * A[2] : 0), z = C[2] - A[2] + (cas === 2 ? 2 * A[2] : 0);
      const pt = (n, v) => `$${n}(${v.join(' ; ')})$`, V = (n, v) => `$\\overrightarrow{${n}}(${v.join(' ; ')})$`, deux = `Les deux premières coordonnées de $\\overrightarrow{AC}$ sont $${k}$ fois celles de $\\overrightarrow{AB}$`;
      return {
        type: 'relations', sujet: 'points alignés dans l\'espace', intro: `On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', C)}. ${nom()} étudie l'alignement de ces trois points.`, fausse: cas,
        lignes: [{ t: V('AB', [u[0], u[1], w]), c: `${B[2]} - ${par(A[2])} = ${w}` }, { t: V('AC', [k * u[0], k * u[1], z]), c: `${C[2]} - ${par(A[2])} = ${z}` },
          cas === 3 ? { t: `${deux}, donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$.`, c: `${z} = ${k}*${w}` } : { t: `${deux}, mais $${z} \\neq ${k} \\times ${par(w)}$.`, c: `${z} \\neq ${k}*${par(w)}` },
          { t: cas === 3 ? 'Les points $A$, $B$ et $C$ sont alignés.' : 'Les points $A$, $B$ et $C$ ne sont pas alignés.', c: `${C[2] - A[2]} ${cas === 3 ? '=' : '\\neq'} ${k}*${u[2]}` }],
        pourquoi: cas === 3 ? `Il faut vérifier les **trois** coordonnées : $${k} \\times ${w} = ${k * w}$, et non $${z}$.` : `La troisième coordonnée de $A$ est négative, et on la soustrait : $${cas === 1 ? B[2] : C[2]} - ${par(A[2])} = ${cas === 1 ? u[2] : k * u[2]}$.`,
        correction: cas === 3 ? 'Les vecteurs ne sont pas colinéaires : $A$, $B$ et $C$ ne sont pas alignés.' : `${V('AB', u)} et ${V('AC', u.map((x) => k * x))}. Donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$ : les points $A$, $B$ et $C$ sont alignés.`,
        demande: cas === 3 ? 'Quelle devrait être la troisième coordonnée de $\\overrightarrow{AC}$ pour que les points soient alignés, sans changer les deux autres ?' : `Quelle est la troisième coordonnée de $\\overrightarrow{${cas === 1 ? 'AB' : 'AC'}}$ ?`,
        reponse: cas === 1 ? u[2] : k * u[2], cible: cas === 1 ? `${B[2]} - ${par(A[2])}` : `${k}*${u[2]}`,
        indice: 'Refais les soustractions, coordonnée par coordonnée : arrivée moins départ.', indice2: 'Deux vecteurs sont colinéaires si un **même** nombre fait passer de toutes les coordonnées de l\'un à celles de l\'autre.'
      };
    },

    erreur_TG2() {
      // Ligne fausse : le signe du produit (1), l'addition (2) ou le signe de d (3)
      const cas = rnd(1, 3), n = [rnd(1, 4), rnd(-4, 4, [0]), rnd(1, 4)], p = [rnd(1, 5), rnd(1, 4), cas === 1 ? rnd(-4, -1) : rnd(-3, 5, [0])], l = n.map((x, i) => x * p[i]), S = l[0] + l[1] + l[2];
      const m = cas === 1 ? [l[0], l[1], -l[2]] : l, s = m[0] + m[1] + m[2] + (cas === 2 ? pick([-2, 2]) : 0), d = cas === 3 ? s : -s;
      if (!S || !s || S === -s) return this.erreur_TG2();
      const tete = (n[0] === 1 ? 'x' : `${n[0]}x`) + ` ${G.formatSignedTerm(n[1], 'y')} ${G.formatSignedTerm(n[2], 'z')}`, trois = `${m[0]} ${pm(m[1])} ${pm(m[2])}`;
      return {
        type: 'relations', sujet: 'équation d\'un plan', intro: `Un plan a pour vecteur normal $\\vec{n}(${n.join(' ; ')})$ et passe par $A(${p.join(' ; ')})$. ${nom()} remplace $x$, $y$ et $z$ par les coordonnées de $A$ dans l'équation $${tete} + d = 0$.`, fausse: cas, v: { d: -S },
        lignes: [`$${trois} + d = 0$`, { t: `$${s} + d = 0$`, c: `${trois} = ${s}` }, { t: `$d = ${d}$`, c: `${s} + ${par(d)} = 0` }],
        pourquoi: cas === 1 ? `La troisième coordonnée de $A$ est négative : $${n[2]} \\times ${par(p[2])} = ${l[2]}$, et non $${-l[2]}$.` : cas === 2 ? `La somme est mal calculée : $${trois} = ${S}$.` : `La somme de $d$ et de $${S}$ doit être nulle. Or $${S} ${pm(S)}$ n'est pas égal à $0$.`,
        correction: `$${l[0]} ${pm(l[1])} ${pm(l[2])} + d = 0$, donc $d = ${-S}$. Le plan a pour équation $${tete} ${pm(-S)} = 0$.`,
        demande: 'Combien vaut $d$ ?', reponse: -S, cible: 'd',
        indice: 'Refais chaque ligne à partir de la précédente, en commençant par les trois produits de l\'énoncé.', indice2: 'Contrôle dans l\'ordre : les signes des trois produits, leur somme, puis l\'équation à résoudre pour trouver $d$.'
      };
    },

    erreur_TS1() {
      const n = rnd(4, 7), k = rnd(2, n - 1), p = rnd(1, 4), f = rnd(1, 3), m = n - k;
      const bin = [1]; for (let i = 1; i <= k; i++) bin.push(bin[i - 1] * (n - i + 1) / i);
      const C = Math.round(bin[k]), c2 = f === 2 ? n * k : C, e1 = f === 1 ? n : m, [a3, b3] = f === 3 ? [m, k] : [k, e1];
      if (C === n * k || m === k) return this.erreur_TS1();
      const pw = (d, e) => `0{,}${d}^{${e}}`, B = `\\binom{${n}}{${k}}`;
      return {
        type: 'relations', sujet: 'coefficient binomial', intro: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; 0{,}${p})$. ${nom()} calcule $P(X = ${k})$.`, fausse: f, v: { p: C * (p / 10) ** k * (1 - p / 10) ** m },
        lignes: [{ t: `$P(X = ${k}) = ${B} \\times ${pw(p, k)} \\times ${pw(10 - p, e1)}$`, c: `p = binom(${n};${k})*0.${p}^${k}*0.${10 - p}^${e1}` }, f === 2 ? `$${B} = ${n} \\times ${k} = ${n * k}$` : { t: `$${B} = ${C}$`, c: `binom(${n};${k}) = ${C}` }, { t: `$P(X = ${k}) = ${c2} \\times ${pw(p, a3)} \\times ${pw(10 - p, b3)}$`, c: `p = ${c2}*0.${p}^${a3}*0.${10 - p}^${b3}` }],
        pourquoi: f === 1 ? `Un chemin qui a $${k}$ succès sur $${n}$ épreuves a $${m}$ échecs : les deux exposants ont pour somme $${n}$.` : f === 2 ? `$${B}$ compte les chemins de l'arbre qui ont $${k}$ succès : ce n'est pas un produit de $${n}$ par $${k}$.` : `Les exposants ont été échangés en recopiant : $0{,}${p}$, la probabilité du succès, porte le nombre de succès.`,
        correction: `$${B} = ${C}$, donc $P(X = ${k}) = ${C} \\times ${pw(p, k)} \\times ${pw(10 - p, m)}$.`,
        demande: f === 2 ? `Combien vaut $${B}$ ?` : `Dans la formule juste, quel est l'exposant de $0{,}${10 - p}$ ?`, reponse: f === 2 ? C : m, cible: f === 2 ? `binom(${n};${k})` : `${n} - ${k}`,
        indice: 'Un chemin de l\'arbre : combien de succès, combien d\'échecs ? Et combien de chemins de ce type ?', indice2: `Contrôle les exposants, puis compte les façons de placer $${k}$ succès parmi $${n}$ épreuves.`
      };
    },

    erreur_TS2() {
      const n = pick([4, 5, 10, 20]), w = rnd(2, 6), V = n * w, f = rnd(1, 3), T = f === 1 ? n * n * V : n * V;
      return {
        type: 'relations', sujet: 'variance d\'une moyenne', intro: `$X_1$, …, $X_{${n}}$ sont indépendantes, de même variance $${V}$. On note $S$ leur somme et $M = ${fr('S', n)}$ leur moyenne. ${nom()} calcule $V(M)$.`, fausse: f, v: { 'V(S)': n * V, 'V(M)': w },
        lignes: [`$V(S) = ${n}${f === 1 ? '^2' : ''} \\times ${V} = ${T}$`, `$V(M) = ${fr('V(S)', f === 2 ? n : `${n}^2`)}$`, f === 3 ? `$V(M) = ${fr(V, `${n}^2`)}$` : `$V(M) = ${V}$`],
        pourquoi: f === 1 ? 'Les variables sont indépendantes : on additionne leurs variances, sans mettre leur nombre au carré.' : f === 2 ? `$V(aX) = a^2V(X)$ : diviser par $${n}$ divise la variance par $${n}^2 = ${n * n}$.` : `C'est $V(S) = ${n * V}$ que l'on divise par $${n}^2$, et non la variance d'une seule variable.`,
        correction: `$V(S) = ${n} \\times ${V} = ${n * V}$, donc $V(M) = ${fr(n * V, n * n)} = ${w}$.`,
        demande: 'Combien vaut $V(M)$ ?', reponse: w, cible: 'V(M)',
        indice: 'Une moyenne varie-t-elle autant qu\'une seule valeur ?', indice2: 'Deux règles servent ici : celle de la somme de variables indépendantes, puis $V(aX) = a^2V(X)$.'
      };
    },

    erreur_TS3() {
      // l'erreur change de place : un facteur oublié, le nombre d'ordres d'un groupe, ou l'opération finale
      const f = rnd(1, 3), n = f === 1 ? pick([6, 7, 9, 10]) : rnd(5, 10), A = n * (n - 1) * (n - 2), a = f === 1 ? n * (n - 1) : A, d = f === 2 ? pick([2, 3]) : 6, V = f === 3 ? A - 6 : a / d;
      const trois = '$3$ élèves peuvent être rangés de $3! = 3 \\times 2 \\times 1 = 6$ façons';
      return {
        type: 'relations', sujet: 'l\'ordre compte-t-il ?', intro: `On choisit $3$ délégués parmi $${n}$ élèves, sans ordre. ${nom()} compte les choix possibles.`, fausse: f,
        lignes: [{ t: `En tenant compte de l'ordre, il y a $${n} \\times ${n - 1}${f === 1 ? '' : ` \\times ${n - 2}`} = ${a}$ choix.`, c: `${n}*${n - 1}*${n - 2} = ${a}` }, { t: `Chaque groupe de $3$ élèves est ainsi compté $${d}$ fois.`, c: `${d} = 3*2*1` }, { t: `Il y a donc $${a} ${f === 3 ? '-' : '\\div'} ${d} = ${V}$ choix.`, c: `${V} = binom(${n};3)` }],
        pourquoi: [`On choisit $3$ élèves : il faut $3$ facteurs, $${n} \\times ${n - 1} \\times ${n - 2} = ${A}$.`, `${trois} : chaque groupe est compté $6$ fois.`, 'Chaque groupe est compté $6$ fois : pour ne le compter qu\'une fois, on divise par $6$.'][f - 1],
        correction: `${trois}. On divise donc le nombre de listes par $6$ : $${A} \\div 6 = ${A / 6}$ choix.`,
        demande: 'Combien y a-t-il de choix possibles ?', reponse: A / 6, cible: `binom(${n};3)`,
        indice: 'Pour chaque ligne, dis ce que l\'on compte : des listes, les ordres d\'un groupe, ou des groupes.', indice2: 'Vérifie le nombre de facteurs, puis le nombre de façons de ranger Ana, Bob et Cléo, puis l\'opération finale.'
      };
    },

    erreur_TS4() {
      // l'amplitude de départ, la première étape ou le nombre de divisions : la ligne fausse change
      const n = rnd(3, 6), a = rnd(1, 6), w = [1, 1, 3, 5][rnd(0, 3)], b = a + w, f = rnd(1, 3), D = 2 ** n, d = f === 1 ? b : w, m = f === 2 ? a + b : d;
      if (f === 2 && w === 1 && a === 1) return this.erreur_TS4();
      return {
        type: 'relations', sujet: 'précision d\'une dichotomie', intro: `Une équation a une solution dans $[${a} ; ${b}]$. ${nom()} cherche l'amplitude $h$ de l'intervalle obtenu après $${n}$ étapes de dichotomie.`, fausse: f, v: { h: w / D },
        lignes: [{ t: `L'intervalle de départ a pour amplitude $${d}$.`, c: `${b}-${a} = ${d}` }, { t: `Après une étape, l'amplitude est $${fr(m, 2)}$.`, c: `(${b}-${a})/2 = ${m}/2` }, f === 3 ? { t: `Après $${n}$ étapes, $h = ${fr(w, `2 \\times ${n}`)} = ${fr(w, 2 * n)}$.`, c: `h = ${w}/${2 * n}` } : { t: `Après $${n}$ étapes, $h = ${fr(m, `2^{${n}}`)} = ${fr(m, D)}$.`, c: `h = ${m}/${D}` }],
        pourquoi: f === 1 ? `L'amplitude de $[${a} ; ${b}]$ est la différence des bornes : $${b} - ${a} = ${w}$.` : f === 2 ? `$${fr(m, 2)}$ est le milieu de $[${a} ; ${b}]$, pas une amplitude. Une étape divise l'amplitude $${w}$ par $2$.` : `Chaque étape divise l'amplitude par $2$ : on divise $${n}$ fois de suite, donc par $2^{${n}}$.`,
        correction: `$h = ${fr(w, `2^{${n}}`)} = ${fr(w, D)}$.`,
        demande: `Combien vaut $h$ ?${FRACTION}`, reponse: `${w}/${D}`, cible: 'h',
        indice: 'Une amplitude est la différence de deux bornes. Que devient-elle à chaque étape ?', indice2: 'Calcule l\'amplitude de départ, puis après une étape, deux étapes, trois étapes.'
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

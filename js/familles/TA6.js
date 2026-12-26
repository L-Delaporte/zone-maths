/**
 * TA6 (Terminale spécialité, Primitives et équations différentielles) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TA6.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, tire, cherche, nb, fr, par, plus, poly, rep, repPoly, exo, qcm, multi, ordre, tableau } = G.atelier;
  const { C, T, repere } = G.atelierFigures;
  const R = '$\\mathbb{R}$', POS = '$]0 ; +\\infty[$';
  /** E(-2) donne e^{-2x} ; E(2, 3) donne e^{2x + 3} */
  const E = (k, c = 0, v = 'x') => `e^{${poly([k, c], v)}}`;
  /** et(-3, 'b') donne - 3b */
  const et = (k, v) => `${k < 0 ? '-' : '+'} ${poly([Math.abs(k), 0], v)}`;

  /** Coefficients d'un polynôme affiché, terme constant en tête : lu('3x^2 - x') donne [0, -1, 3, 0] */
  const lu = (t, v = 'x') => {
    const c = [0, 0, 0, 0];
    for (const [, s, n, x, k] of t.replace(/\s/g, '').matchAll(new RegExp(`([+-]?)(\\d*)(${v})?(?:\\^(\\d))?`, 'g'))) if (n || x) c[x ? +(k || 1) : 0] += (s === '-' ? -1 : 1) * (n || 1);
    return c;
  };
  const un = (t) => (t === '' ? 1 : t === '-' ? -1 : +t);

  /** Erreurs fréquentes des anciens types : [[réponse fausse, message], …]. Dans un QCM, de() donne un rappel toujours vrai. */
  const fautes = (q, o) => {
    const m = (re) => (q.statement.match(re) || []).slice(1), N = (String(q.answer).match(/-?\d+/g) || []).map(Number), x = (n, d) => o.fraction(n, d);
    const [f = ''] = m(/f\(x\) = (.*?)\$/), [eq = ''] = m(/\$y' = ([^$]*)\$/), [b0, a0] = lu(eq, 'y'), de = (rappel, liste) => (q.options ? [[/./, rappel]] : liste());
    switch (q.title) {
      case 'Primitive prenant une valeur donnée': {
        const [c, b, a] = lu(f), [u, y] = m(/F\((-?\d+)\) = (-?\d+)/).map(Number);
        return [
          ['0', `As-tu oublié la constante ? Sans elle, la condition de l'énoncé n'est pas respectée.`],
          [String(y + a * u ** 3 / 3 + b * u * u / 2 + c * u), 'Reprends la condition : pour isoler la constante, on retire le nombre calculé, on ne l\'ajoute pas.'],
          [String(c), 'C\'est la valeur de $f(0)$. On demande $F(0)$, la valeur de la primitive.']];
      }
      case 'Primitive d\'une fonction polynôme':
        return de('Dérive ton choix : tu ne retrouves pas $f(x)$. Pour chaque terme, l\'exposant augmente de $1$, puis on divise par ce nouvel exposant.', () => {
          const [c, b, a] = lu(f);
          return [
            [repPoly([2 * a, b]), 'Tu as dérivé $f$. Une primitive va dans l\'autre sens : les exposants augmentent de $1$.'],
            [repPoly([a, b, c, 0]), 'Les exposants sont bons, mais il manque les divisions : une primitive de $x^2$ est $\\frac{x^3}{3}$.'],
            [repPoly([fr(a, 2), b, c, 0]), 'Les exposants sont bons. On divise par le **nouvel** exposant : $3$ pour $x^3$, $2$ pour $x^2$.']];
        });
      case 'Primitive de $e^{kx}$': {
        const [a, k] = m(/f\(x\) = (-?\d*)e\^\{(-?\d*)x\}/).map(un);
        return de(`Dérive ton choix : la dérivée de $${E(k)}$ est $${poly([k, 0], E(k))}$. Retrouves-tu exactement $f(x)$ ?`, () => [
          [String(a * k), `Tu as multiplié par le coefficient de $x$ : c'est ce que fait la dérivée. Pour une primitive, on divise.`],
          [String(a), `Dérive ta fonction : le coefficient de $x$ apparaît en facteur devant l'exponentielle. Il faut le compenser.`],
          [x(1, k), `Tu as bien divisé par le coefficient de $x$, mais oublié ce qui est placé devant l'exponentielle dans $f(x)$.`]]);
      }
      case 'Solution constante de $y\' = ay + b$':
        return [
          [q.options ? /./ : x(b0, a0), 'Remplace $y$ par ta réponse dans le second membre : tu dois trouver $0$, car une constante a une dérivée nulle.'],
          ...(q.options ? [] : [[[String(b0), String(-b0)], 'Il reste à diviser par le coefficient de $y$ : résous $0 = ay + b$ jusqu\'au bout.']])];
      case 'Équation $y\' = ay$ avec condition initiale':
        return de('Fais deux contrôles : ta fonction prend-elle la bonne valeur en $0$ ? Sa dérivée vérifie-t-elle l\'équation ?', () => [[`(${N[0] * N[1]};${N[1]})`, 'Calcule la valeur de ta fonction en $0$ : comme $e^0 = 1$, elle vaut $C$. Est-ce la valeur demandée ?']]);
      case 'Équation différentielle vérifiée par une fonction':
        return [[`(${N[0]};${-N[1] / N[0]})`, 'Le nombre $a$ est juste. Mais $b$ n\'est pas la constante ajoutée dans $f(x)$ : cette constante est la solution de $0 = ay + b$.']];
      case 'Équation $y\' = ay + b$ avec condition initiale':
        return de('Fais deux contrôles : ta fonction prend-elle la bonne valeur en $0$ ? Sa partie constante donne-t-elle $y\' = 0$ dans l\'équation ?', () => {
          const [c, a, d] = N;
          return [
            [`(${c + d};${a};${d})`, 'La condition porte sur la fonction complète : $y(0) = C + d$, et non $C$ seul.'],
            [`(${c + 2 * d};${a};${-d})`, 'Contrôle la solution constante $d$ : en remplaçant $y$ par $d$ dans l\'équation, on doit trouver $y\' = 0$.']];
        });
      case 'Nombre dérivé d\'une solution sans résoudre l\'équation': {
        const [u] = m(/f\(0\) = (-?\d+)\$/).map(Number), [v] = m(/directeur \$(-?\d+)\$/).map(Number);
        return [v === undefined ? [String(a0 * u), 'C\'est seulement la valeur du terme en $y$. L\'équation ajoute encore un nombre : relis-la.']
          : [String(a0 * v + b0), `La pente $${v}$ est la valeur de $f'(0)$, et non celle de $f(0)$ : place-la à gauche dans l'équation.`]];
      }
      case 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$':
        return [
          [['$+\\infty$', '+∞'], 'Dans l\'exponentielle, le coefficient de $x$ est négatif : elle tend vers $0$, et non vers $+\\infty$.'],
          [`$${m(/y\(0\) = (-?\d+)/)[0]}$`, 'C\'est la valeur de départ, $y(0)$. Que devient l\'exponentielle quand $x$ est très grand ?'],
          ['$0$', 'C\'est la limite de l\'exponentielle seule. Il reste la solution constante.'],
          [q.options ? /./ : [x(b0, a0), String(b0)], 'La limite est la solution constante : en remplaçant $y$ par ta réponse dans l\'équation, on devrait trouver $y\' = 0$.']];
      case 'Solution particulière affine':
        return de('Remplace $y$ par ton choix dans l\'équation : les deux membres ne sont pas égaux pour tout $x$.', () => {
          const [p, u] = lu(eq.replace(/^-?\d*y/, ''));
          return [
            [`(${u};${p})`, 'Ce sont les nombres de l\'équation elle-même. Remplace plutôt $y$ par $\\alpha x + \\beta$ des deux côtés, puis identifie.'],
            [`(${N[0]};${x(p * N[0], u)})`, 'Le nombre $\\alpha$ est juste. Pour $\\beta$, attention : le membre de gauche vaut $\\alpha$, et non $0$.']];
        });
      case 'Primitive de la forme $\\frac{u\'}{u}$':
        return de('Dérive ton choix. La dérivée de $\\ln(u)$ est $\\frac{u\'}{u}$ : retrouves-tu exactement $f(x)$ ?', () => [
          [[String(2 * N[0]), '1'], 'Calcule $u\'(x)$, puis compare : par quel nombre faut-il multiplier $u\'(x)$ pour obtenir le numérateur ?']]);
      case 'Primitive de la forme $u\'e^{u}$':
        return de('Dérive ton choix. La dérivée de $e^u$ est $u\'e^u$ : retrouves-tu exactement $f(x)$ ?', () => {
          const [k, a] = m(/f\(x\) = (-?\d*)xe\^\{(-?\d*)x\^2\}/).map(un);
          return [
            [String(k), `Dérive ta fonction : la dérivée de l'exposant apparaît en facteur. Le $x$ est bien là, mais il faut compenser son coefficient.`],
            [x(k, a), 'C\'est presque cela : la dérivée de $x^2$ est $2x$, il manque donc une division par $2$.'],
            [x(k, 2), `Tu as compensé le $2$ de $2x$. Il reste à compenser le coefficient de $x^2$ dans l'exposant.`]];
        });
      case 'Trouver l\'erreur : chercher une primitive':
        return [['1', 'Dérive le résultat de la ligne 1 : tu retrouves la fonction de départ. Cette ligne est donc juste.'], ['3', 'Cette ligne reprend une erreur faite plus haut. On demande la **première** ligne fausse.']];
      case 'Corriger l\'erreur : chercher une primitive': {
        const [c, , a] = lu(f);
        return [[repPoly([a, 0, c, 0]), `C'est le résultat du travail proposé. Dérive $${a}x^3$ : retrouves-tu $${a}x^2$ ?`]];
      }
      case 'Équation différentielle linéaire y\' = ay':
        return [
          [/-3x/, 'Isole $y\'$ : l\'équation s\'écrit $y\' = 3y$. Quand $3y$ change de membre, son signe change.'],
          [/3e\^x/, 'Dérive ton choix : tu obtiens $3e^x$, et non $3$ fois la fonction. Le nombre $3$ se place dans l\'exposant.'],
          [/\+ C/, 'On ajoute une constante aux primitives. Ici, la constante **multiplie** l\'exponentielle : dérive ton choix pour le voir.']];
      case 'Condition initiale (problème de Cauchy)':
        return [
          [/7x/, 'Tu as échangé les deux nombres : celui de l\'équation va dans l\'exposant, celui de la condition devant l\'exponentielle.'],
          [/\{2x/, 'La valeur en $0$ est bonne. Mais dérive : tu obtiens $2$ fois la fonction, et non $-2$ fois.'],
          [/\+ 6/, 'La valeur en $0$ est bonne, mais pas l\'équation : la constante multiplie l\'exponentielle, elle ne s\'ajoute pas.']];
      case 'Équation avec second membre constant y\' = ay + b':
        return [
          [/\{3x/, 'Isole $y\'$ : quand $6y$ change de membre, son signe change. Le coefficient de $y$ est donc négatif.'],
          [/\+ 6/, 'Remplace $y$ par la constante $6$ dans l\'équation : $6 \\times 6$ ne donne pas $12$.'],
          [/12/, 'Commence par diviser toute l\'équation par $2$ pour isoler $y\'$. Cherche ensuite la solution constante.']];
      case 'Modélisation de la loi de refroidissement de Newton':
        return [
          [/= 80/, 'Cette température se rapproche de $0$ °C. Elle doit se rapprocher de celle de la pièce.'],
          [/\+ 60/, 'Au départ, on trouve bien $80$ °C. Mais cette température se rapproche de $60$ °C, et non de celle de la pièce.'],
          [/60e\^\{0/, 'Cette température augmente sans fin. Pour un refroidissement, quel est le signe dans l\'exposant ?']];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_TA6(q, o) { // deux erreurs qui donnent la même réponse : seul le premier message est gardé
      const lu = (a) => String(a).replace(/\$/g, ''), vus = new Set([lu(q.answer)]);
      return fautes(q, o).flatMap(([l, m]) => [].concat(l).filter((a) => !vus.has(lu(a)) && vus.add(lu(a))).map((a) => ({ a, m })));
    },

    familles_TA6() {
      return {
        1: [
          () => { // définition : f = F'
            const [a, b, c, d] = cherche(() => [rnd(-4, 4, [0]), rnd(-5, 5), rnd(-7, 7), rnd(-9, 9, [0])], ([, y, z, t]) => (y || z) && z + t), f = [3 * a, 2 * b, c];
            return exo({
              title: 'Retrouver une fonction dont on connaît une primitive', skill: 'Utiliser la définition d\'une primitive',
              statement: `La fonction $F$ définie sur ${R} par $F(x) = ${poly([a, b, c, d])}$ est une primitive d'une fonction $f$. Donner l'expression de $f(x)$.`,
              answer: repPoly(f), answerType: 'developpement', placeholder: 'Par exemple 4x^2 - 3x + 1',
              hint1: 'Quelle égalité relie $f$ et $F$ quand $F$ est une primitive de $f$ ?', hint2: `Par définition, $f = F'$. La dérivée de $${poly([a, 0, 0, 0])}$ est $${poly([3 * a, 0, 0])}$ : continue avec les autres termes.`,
              solution: `$F$ est une primitive de $f$ : par définition, $f = F'$. On dérive donc $F$ terme à terme :\n\n$$f(x) = ${poly(f)}$$\n\nLe terme constant $${d}$ n'apparaît plus, car sa dérivée est nulle.`,
              fautes: [
                { a: repPoly([3 * a, 2 * b, c + d]), m: `Tu as gardé la constante $${d}$. Sa dérivée est nulle : ce terme disparaît quand on dérive.` },
                { a: repPoly([fr(a, 4), fr(b, 3), fr(c, 2), d, 0]), m: 'Tu as cherché une primitive de $F$. Ici, c\'est $F$ la primitive : pour revenir à $f$, on dérive.' }]
            });
          },
          () => { // tableau des primitives usuelles
            const k = rnd(2, 7), d = (t, s = '') => `Dérive ton choix : tu obtiens $${t}$, et non $f(x)$.${s}`, vu = 'C\'est la dérivée de $f$ : tu as dérivé au lieu de chercher une primitive.';
            const [f, I, bon, faux, h] = pick([
              [`${k}\\cos(x)`, R, `${k}\\sin(x)`, [[`-${k}\\sin(x)`, d(`-${k}\\cos(x)`)], [`-${k}\\cos(x)`, d(`${k}\\sin(x)`)], [`${k}\\cos(x)`, d(`-${k}\\sin(x)`)]], '$\\sin(x)$ est $\\cos(x)$'],
              [`${k}\\sin(x)`, R, `-${k}\\cos(x)`, [[`${k}\\cos(x)`, d(`-${k}\\sin(x)`)], [`-${k}\\sin(x)`, d(`-${k}\\cos(x)`)], [`${k}\\sin(x)`, d(`${k}\\cos(x)`)]], '$\\cos(x)$ est $-\\sin(x)$'],
              [`\\dfrac{${k}}{x^2}`, POS, `-\\dfrac{${k}}{x}`, [[`\\dfrac{${k}}{x}`, d(`-\\dfrac{${k}}{x^2}`)], [`-\\dfrac{${2 * k}}{x^3}`, vu], [`${k}\\ln(x^2)`, d(`\\dfrac{${2 * k}}{x}`)]], '$\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$'],
              [`\\dfrac{${k}}{\\sqrt{x}}`, POS, `${2 * k}\\sqrt{x}`, [[`${k}\\sqrt{x}`, d(`\\dfrac{${k}}{2\\sqrt{x}}`)], [`${k}\\ln(\\sqrt{x})`, d(`\\dfrac{${k}}{2x}`)], [`-\\dfrac{${k}}{2x\\sqrt{x}}`, vu]], '$\\sqrt{x}$ est $\\dfrac{1}{2\\sqrt{x}}$'],
              [`\\dfrac{${k}}{x}`, POS, `${k}\\ln(x)`, [[`-\\dfrac{${k}}{x^2}`, vu], [`\\ln(${k}x)`, d('\\dfrac{1}{x}', ` En effet, $\\ln(${k}x) = \\ln(${k}) + \\ln(x)$.`)], [`\\dfrac{${k}}{\\ln(x)}`, 'C\'est la fonction $\\ln$, et non son inverse, qui a pour dérivée $\\dfrac{1}{x}$.']], '$\\ln(x)$ est $\\dfrac{1}{x}$']
            ]);
            return qcm({
              title: 'Primitive d\'une fonction usuelle', skill: 'Lire le tableau des dérivées à l\'envers',
              statement: `Soit $f(x) = ${f}$ sur ${I}. Laquelle de ces expressions définit une primitive de $f$ sur ${I === R ? R : 'cet intervalle'} ?`,
              bon: `$F(x) = ${bon}$`, faux: faux.map(([t, m]) => [`$F(x) = ${t}$`, m]),
              hint1: 'Dérive chaque proposition : une seule redonne $f(x)$.', hint2: `La dérivée de ${h}. Lis cette règle à l'envers.`, solution: `La dérivée de ${h}. Si $F(x) = ${bon}$, on obtient donc bien $F'(x) = ${f}$.`
            });
          },
          () => { // f(a) est la pente de la tangente à la courbe de F
            const [p, q] = pick([[2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [2, 3], [-2, 3]]), s = p / q, c = (p > 0 ? -1 : 1) * (Math.abs(s) < 2 ? 0.4 : 0.8); // tangente raide : courbe plus cintrée, pour ne pas la confondre avec la droite
            const [a, b] = cherche(() => [rnd(-2, 2, [0, -q, s]), rnd(-2, 3, [0, s, -s])], ([x, y]) => y + p >= -2 && y + p <= 3 && x + q <= 4), u = [a + q, b + p];
            return exo({
              title: 'Pente d\'une tangente à la courbe d\'une primitive', skill: 'Relier une fonction et la courbe d\'une primitive',
              statement: `Voici, en bleu, la courbe d'une primitive $F$ d'une fonction $f$. La droite $(AB)$ est sa tangente en $A$.${repere({ x: [-3, 5], y: [-3, 4], courbes: [{ f: (x) => b + s * (x - a) + c * (x - a) ** 2 }, { f: (x) => b + s * (x - a), c: C.rouge }], points: [[a, b, 'A'], [...u, 'B']], dit: `Repère, x de -3 à 5, y de -3 à 4. Courbe de F en bleu, et sa tangente au point A(${a} ; ${b}) en rouge. Cette tangente passe aussi par le point B(${u[0]} ; ${u[1]}).` })}Quelle est la valeur de $f(${a})$ ?`,
              answer: rep(p, q),
              hint1: `$F' = f$, donc $f(${a}) = F'(${a})$. Que représente ce nombre sur la figure ?`, hint2: `C'est la pente de la tangente en $A$. Pour aller de $A$ à $B$, on avance de $${q}$ et on ${p > 0 ? 'monte' : 'descend'} de $${Math.abs(p)}$.`,
              solution: `$F$ est une primitive de $f$, donc $f(${a}) = F'(${a})$ : c'est le coefficient directeur de la tangente en $A$.\n\nDe $A$ à $B$, on avance de $${q}$ et on ${p > 0 ? 'monte' : 'descend'} de $${Math.abs(p)}$. Ainsi, $f(${a}) = ${fr(p, q)}$.`,
              fautes: [
                { a: rep(b), m: `C'est l'ordonnée de $A$, donc $F(${a})$. On demande $f(${a}) = F'(${a})$, qui se lit sur la tangente.` },
                { a: rep(-p, q), m: 'Le calcul de la pente est bon, au signe près : la tangente monte-t-elle ou descend-elle de gauche à droite ?' }]
            });
          },
          () => { // l'écart entre deux primitives est constant
            const x = rnd(-2, 2), y = x + rnd(1, 4), u = rnd(-5, 8), c = rnd(-7, 7, [0, -u]), v = rnd(-6, 9, [u, x - c]);
            return exo({
              title: 'Deux primitives de la même fonction', skill: 'Savoir que deux primitives diffèrent d\'une constante',
              statement: `Sur ${R}, $F$ et $G$ sont deux primitives de la **même** fonction $f$. On connaît quelques valeurs :${tableau([['$x$', `$${x}$`, `$${y}$`], ['$F(x)$', `$${u}$`, `$${v}$`], ['$G(x)$', `$${u + c}$`, '?']])}Quelle est la valeur de $G(${y})$ ?`,
              answer: String(v + c),
              hint1: 'Que sait-on de la différence $G(x) - F(x)$ quand $F$ et $G$ ont la même dérivée ?', hint2: `Cette différence est constante. En $${x}$, elle vaut $${c}$.`,
              solution: `Sur un intervalle, deux primitives d'une même fonction diffèrent d'une **constante** : $G(x) = F(x) + C$ pour tout $x$.\n\nEn $${x}$, on lit $C = ${u + c} - ${par(u)} = ${c}$. Donc $G(${y}) = ${v} ${plus(c)} = ${v + c}$.`,
              fautes: [
                { a: String(v), m: `C'est la valeur de $F$. Deux primitives de la même fonction ne sont pas forcément égales : compare-les en $${x}$.` },
                { a: String(v - c), m: `L'écart est bon, mais dans l'autre sens : en $${x}$, laquelle des deux fonctions prend la plus grande valeur ?` }]
            });
          },
          () => { // de la phrase à l'équation
            const k = nb(pick([0.05, 0.1, 0.2, 0.3, 0.4])), j = nb(pick([0.02, 0.03, 0.04, 0.05])), d = rnd(2, 9), T = rnd(18, 25), fixe = 'Cette équation dit que la vitesse est toujours la même. Ici, elle dépend de ', temps = 'Avec cette équation, la vitesse dépend du temps écoulé. Ici, elle dépend de ', plein = 'Avec cette équation, le réservoir se remplirait de plus en plus vite. Ici, le débit reste le même.';
            const [s, bon, faux, h, c] = pick([
              [`Une colonie de bactéries grandit. On note $y(t)$ sa masse, en mg, au bout de $t$ heures. À chaque instant, cette masse augmente à une vitesse égale à $${k}$ fois la masse elle-même.`, `y' = ${k}y`,
                [[`y' = ${k}`, `${fixe}la masse déjà présente.`], [`y' = ${k}t`, `${temps}la masse, notée $y$.`], [`y = ${k}y'`, `Relis la phrase : c'est la vitesse $y'$ qui vaut $${k}$ fois la masse, et non le contraire.`]],
                `Traduis mot à mot : « la vitesse est égale à $${k}$ fois la masse ».`, `La vitesse est $y'$, et « $${k}$ fois la masse » s'écrit $${k}y$.`],
              [`Un réservoir se remplit : il reçoit $${d}$ litres d'eau par minute. On note $y(t)$ le volume d'eau, en litres, au bout de $t$ minutes.`, `y' = ${d}`,
                [[`y' = ${d}y`, plein], [`y' = ${d}t`, plein], [`y = ${d}`, 'Cela voudrait dire que le volume ne change pas. Or le réservoir se remplit.']],
                'Le débit change-t-il quand le réservoir se remplit ?', `Le volume augmente à une vitesse constante, $${d}$ litres par minute. Cette vitesse est $y'$.`],
              [`Le corps élimine un médicament. On note $y(t)$ la quantité présente, en mg, au bout de $t$ heures. À chaque instant, elle diminue à une vitesse égale à $${k}$ fois cette quantité.`, `y' = -${k}y`,
                [[`y' = ${k}y`, 'Avec cette équation, la quantité augmenterait. Or elle diminue.'], [`y' = -${k}`, `${fixe}la quantité encore présente.`], [`y' = -${k}t`, `${temps}la quantité, notée $y$.`]],
                'La quantité diminue : quel est le signe de $y\'$ ?', `La quantité diminue, donc $y'$ est négative : c'est $${k}$ fois la quantité $y$, avec un signe moins.`],
              [`Un jus de fruits sort du réfrigérateur. On note $y(t)$ sa température, en °C, au bout de $t$ minutes. Elle augmente à une vitesse égale à $${j}$ fois l'écart entre la température de la pièce, $${T}$ °C, et la sienne.`, `y' = ${j}(${T} - y)`,
                [[`y' = ${j}(y - ${T})`, `Le jus est plus froid que la pièce, donc $y - ${T}$ est négatif : avec cette équation, sa température baisserait.`], [`y' = ${j}y`, 'C\'est l\'écart avec la température de la pièce qui compte, et non la température du jus.'], [`y' = ${T} - ${j}y`, `Le facteur $${j}$ porte sur tout l'écart : il manque des parenthèses.`]],
                `L'écart est la différence entre $${T}$ et $y$. Dans quel sens est-il positif ?`, `Le jus est plus froid que la pièce : l'écart est $${T} - y$. La vitesse $y'$ vaut $${j}$ fois cet écart.`]
            ]);
            return qcm({
              title: 'Traduire une phrase par une équation différentielle', skill: 'Modéliser une évolution',
              statement: `${s}\n\nQuelle équation différentielle traduit cette situation ?`, bon: `$${bon}$`, faux: faux.map(([t, m]) => [`$${t}$`, m]),
              hint1: 'La vitesse d\'évolution de $y$ est sa dérivée $y\'$. De quoi dépend-elle ici ?', hint2: h, solution: `${c}\n\nL'équation est donc $${bon}$.`
            });
          }
        ],
        2: [
          () => { // de la vitesse à la distance
            const [o, a, V] = pick([['train', 0.5, [24, 30, 36, 40]], ['avion, sur la piste,', 2, [50, 60, 70]], ['métro', 1, [12, 16, 18, 20]], ['camion', 4, [16, 20, 24]], ['cycliste', 2, [6, 8, 10]]]), v = pick(V), T = v / a, D = v * T / 2, d = poly([-a / 2, v, 0], 't'), at = poly([a, 0], 't');
            return exo({
              title: 'Distance parcourue pendant un freinage', skill: 'Passer de la vitesse à la distance avec une primitive',
              statement: `Un ${o} roule à $${v}$ m/s. À l'instant $t = 0$, il commence à freiner. Sa vitesse, en m/s, est alors $v(t) = ${v} - ${at}$, et il s'arrête au bout de $${T}$ secondes.\n\nOn note $d(t)$ la distance, en mètres, parcourue depuis le début du freinage : $d' = v$ et $d(0) = 0$. Quelle distance parcourt-il avant de s'arrêter ?`,
              answer: rep(D),
              hint1: '$d$ est la primitive de $v$ qui vaut $0$ en $0$. Cherche d\'abord son expression.', hint2: `$d(t) = ${d}$. Il reste à remplacer $t$ par la durée du freinage.`,
              solution: `Les primitives de $v$ sont $t \\mapsto ${d} + C$. Comme $d(0) = 0$, on a $C = 0$.\n\nL'arrêt a lieu pour $t = ${T}$ :\n$$d(${T}) = ${a === 2 ? '-' : `-${nb(a / 2)} \\times `}${T}^2 + ${v} \\times ${T} = ${nb(D)}$$\n\nIl parcourt $${nb(D)}$ mètres avant de s'arrêter.`,
              fautes: [
                { a: rep(v * T), m: 'Tu as multiplié la vitesse de départ par la durée : ce serait juste si la vitesse restait la même. Or elle diminue.' },
                { a: rep(-a), m: 'Tu as dérivé la vitesse. C\'est l\'inverse : la vitesse est la dérivée de la distance, il faut donc une primitive.' },
                { a: '0', m: `Il avance pourtant en freinant. Vérifie la primitive de $${at}$ : quand l'exposant passe à $2$, on divise par $2$.` }]
            });
          },
          () => { // tester des fonctions dans l'équation
            const k = pick([-4, -3, -2, 2, 3, 4, 5]), c = rnd(2, 6), p = rnd(2, 5), e = E(k), f = (t) => `$x \\mapsto ${t}$`;
            const P = [
              [f(`${c}${e}`), true, `Sa dérivée est $${c * k}${e}$ : c'est bien $${k}$ fois la fonction.`],
              [f(E(k, p)), true, `Sa dérivée est $${k}${E(k, p)}$ : c'est bien $${k}$ fois la fonction. D'ailleurs, $${E(k, p)} = e^{${p}} \\times ${e}$.`],
              [f('0'), true, `Sa dérivée est $0$, et $${k} \\times 0 = 0$. C'est le cas $C = 0$ du cours.`],
              [f(`${e} + ${c}`), false, `Sa dérivée est $${k}${e}$, alors que $${k}$ fois la fonction donne $${k}${e} ${plus(k * c)}$.`],
              [f(`${k}e^x`), false, `Sa dérivée est $${k}e^x$, la fonction elle-même, et non $${k}$ fois la fonction.`],
              [f(E(-k)), false, `Sa dérivée est $${poly([-k, 0], E(-k))}$, soit $${-k}$ fois la fonction.`],
              [f(poly([fr(k, 2), 0, 0])), false, `Sa dérivée est $${k}x$ : elle est solution de $y' = ${k}x$, et non de $y' = ${k}y$.`]];
            const choix = cherche(() => tire(P, 4), (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
            return multi({
              titre: 'Reconnaître des solutions de $y\' = ay$', competence: 'Tester une fonction dans une équation différentielle',
              sujet: `Parmi ces fonctions définies sur ${R}, trouver celles qui sont **solutions** de l'équation différentielle $y' = ${k}y$.`, propositions: choix.map(([t, v, j]) => ({ t, v, p: j })),
              indice: `Pour chaque fonction, calcule la dérivée. Est-elle égale à $${k}$ fois la fonction ?`, indice2: `Les solutions sont les fonctions $x \\mapsto C${e}$. Le nombre $C$ peut être nul, ou s'écrire $e^2$.`
            });
          },
          () => { // allure : le côté de l'axe vient de y(0), le sens de variation vient de l'équation
            const [n, m] = pick([[1, 0.5], [1, 1], [2, 0.4], [2, 0.5]]), c = pick([n, -n]), a = pick([m, -m]), N = tire([1, 2, 3, 4], 4), p = a * c, lu = (x) => rep(Math.round(x * 100) / 100);
            const K = [[c, a], [c, -a], [-c, a], [-c, -a]].map(([u, v], i) => ({ n: N[i], u, v, c: [C.bleu, C.rouge, C.vert, C.orange][N[i] - 1], f: (x) => u * Math.exp(v * x) })).sort((x, y) => x.n - y.n);
            return qcm({
              title: 'Courbe d\'une solution de $y\' = ay$', skill: 'Relier une équation différentielle et l\'allure d\'une courbe',
              statement: `Voici quatre courbes, numérotées de $1$ à $4$.${repere({ x: [-4, 4], y: [-4, 4], pasX: 9, pasY: 1, courbes: K, points: [[0, n, '', C.encre], [0, -n, '', C.encre]], plus: ({ X, Y }) => K.map((k) => { const x = Math.log(3.2 / n) / k.v; return T(X(x) + (x > 0 ? 13 : -13), Y(k.f(x)) + 5, k.n, { c: k.c, g: 700, h: 1, t: 16 }); }).join(''), dit: `Repère, y de -4 à 4. ${K.map((k) => `Courbe ${k.n} : elle passe par (-0,5 ; ${lu(k.f(-0.5))}), (0 ; ${k.u}) et (0,5 ; ${lu(k.f(0.5))})`).join('. ')}.` })}Laquelle représente la solution de $y' = ${poly([a, 0], 'y')}$ telle que $y(0) = ${c}$ ?`,
              bon: `La courbe $${N[0]}$`,
              faux: [
                [`La courbe $${N[1]}$`, 'Cette courbe part du bon point. Mais calcule $y\'(0)$ avec l\'équation : la solution doit-elle monter ou descendre en $0$ ?'],
                [`La courbe $${N[2]}$`, 'Cette courbe est bien celle d\'une solution de l\'équation, mais pas de celle qu\'on cherche : lis son ordonnée pour $x = 0$.'],
                [`La courbe $${N[3]}$`, 'Commence par la condition : lis l\'ordonnée de cette courbe pour $x = 0$. Contrôle ensuite le signe de $y\'(0)$ avec l\'équation.']],
              hint1: `La condition $y(0) = ${c}$ élimine deux courbes. Pour les deux autres, que dit l'équation sur le signe de $y'(0)$ ?`,
              hint2: `L'équation donne $y'(0) = ${nb(a)} \\times ${par(c)} = ${nb(p)}$. C'est la pente en $0$ : la courbe monte-t-elle ou descend-elle ?`,
              solution: `**Le point de départ.** $y(0) = ${c}$ : la courbe passe par le point $(0 ; ${c})$. Il reste les courbes $${Math.min(N[0], N[1])}$ et $${Math.max(N[0], N[1])}$.\n\n**Le sens.** L'équation donne $y'(0) = ${nb(a)} \\times ${par(c)} = ${nb(p)}$ : la pente en $0$ est ${p > 0 ? 'positive, la courbe monte' : 'négative, la courbe descend'}. C'est la courbe $${N[0]}$.\n\nOn contrôle avec la formule : $y(x) = ${poly([c, 0], E(a))}$. Ici, $C = ${c}$ est ${c > 0 ? 'positif : la courbe est au-dessus' : 'négatif : la courbe est au-dessous'} de l'axe des abscisses. De plus, $a = ${nb(a)}$ est ${a > 0 ? 'positif : quand $x$ augmente, elle s\'en éloigne' : 'négatif : quand $x$ augmente, elle s\'en rapproche'}.`
            });
          },
          () => { // méthode d'Euler, à la main
            const r = (x) => Math.round(x * 1e4) / 1e4, h = pick([0.1, 0.2, 0.5]), [a, b, y] = cherche(() => [pick([-2, -1, 2, 3]), rnd(-6, 6, [0]), rnd(-3, 5, [0])], ([u, v, w]) => u * w + v && Math.abs(u * w + v) < 9 && u * h > -0.5);
            const p = a * y + b, y1 = r(y + h * p), p1 = r(a * y1 + b), y2 = r(y1 + h * p1), H = nb(h), s = (u) => `${a} \\times ${par(u)} ${plus(b)}`.replace('-1 \\times ', '-');
            return exo({
              title: 'Deux pas de la méthode d\'Euler', skill: 'Approcher une solution pas à pas',
              statement: `Soit $f$ la solution de $y' = ${poly([a, b], 'y')}$ telle que $f(0) = ${y}$. On l'approche par la méthode d'Euler, avec un pas $h = ${H}$. Quelle valeur approchée de $f(${nb(2 * h)})$ obtient-on après deux pas ?\n\n*Ne pas arrondir.*`,
              answer: rep(y2),
              hint1: 'À chaque pas : nouvelle valeur = ancienne valeur + $h$ × pente. L\'équation donne la pente.', hint2: `Au départ, la pente vaut $${s(y)} = ${p}$, donc $f(${H}) \\approx ${y} + ${H} \\times ${par(p)} = ${nb(y1)}$.`,
              solution: `**Premier pas.** La pente en $0$ est $${s(y)} = ${p}$. Donc $f(${H}) \\approx ${y} + ${H} \\times ${par(p)} = ${nb(y1)}$.\n\n**Deuxième pas.** On recalcule la pente avec la nouvelle valeur : $${s(y1)} = ${nb(p1)}$. Donc $f(${nb(2 * h)}) \\approx ${nb(y1)} + ${H} \\times ${par(p1)} = ${nb(y2)}$.`,
              fautes: [
                { a: rep(y1), m: `C'est la valeur obtenue en $${H}$, après un seul pas. Il faut repartir de ce point pour un deuxième pas.` },
                { a: rep(r(y + 2 * h * p)), m: 'C\'est ce qu\'on obtient en gardant la même pente pour les deux pas. Au deuxième pas, l\'équation donne une nouvelle pente.' },
                { a: rep(r(y + p + a * (y + p) + b)), m: `C'est ce qu'on obtient en ajoutant la pente entière à chaque pas. Or on n'avance que de $${H}$ : on ajoute $${H}$ fois la pente.` }]
            });
          }
        ],
        3: [
          () => { // variations de F d'après le signe de f, lu sur sa courbe
            const w = rnd(2, 3), m = rnd(-1, 1), g = pick([1, -1]), s = pick([1, -1]), r = m + g * w, A = m - w + g, B = m + w + g, f = (x) => s * (w * w - (x - m) ** 2) / 2, max = g * s > 0, mot = max ? 'maximale' : 'minimale';
            const sur = (a, b, p) => `- Sur $[${a} ; ${b}]$, la courbe est ${p ? 'au-dessus' : 'au-dessous'} de l'axe des abscisses : $f$ est ${p ? 'positive' : 'négative'}, donc $F$ est ${p ? 'croissante' : 'décroissante'}.`;
            return exo({
              title: 'Extremum d\'une primitive', skill: 'Lire les variations d\'une primitive sur la courbe de sa dérivée',
              statement: `Voici la courbe d'une fonction $f$ définie sur $[${A} ; ${B}]$. On note $F$ une primitive de $f$ sur cet intervalle.${repere({ x: [A - 0.6, B + 0.6], y: s > 0 ? [-w - 1, 2 * w - 1] : [1 - 2 * w, w + 1], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', de: A, a: B, passe: [A, m, r, B].sort((u, v) => u - v) }] })}Pour quelle valeur de $x$ la fonction $F$ est-elle **${mot}** ?`,
              answer: String(r),
              hint1: '$f$ est la dérivée de $F$. Comment lire les variations d\'une fonction avec sa dérivée ?', hint2: '$F$ est croissante là où $f$ est positive, donc là où la courbe est au-dessus de l\'axe des abscisses.',
              solution: `$f$ est la dérivée de $F$ : le **signe** de $f$ donne les variations de $F$.\n\n${sur(A, r, max)}\n${sur(r, B, !max)}\n\nLa fonction $F$ est donc ${mot} pour $x = ${r}$. C'est vrai pour toutes les primitives de $f$ : elles diffèrent d'une constante.`,
              fautes: [
                { a: String(m), m: `C'est là que $f$ est ${s > 0 ? 'la plus grande' : 'la plus petite'}. Pour $F$, il faut regarder le **signe** de $f$, qui est sa dérivée.` },
                { a: [String(A), String(B)], m: 'C\'est une borne de l\'intervalle. Regarde où le signe de $f$ change : c\'est là que $F$ change de sens de variation.' }]
            });
          },
          () => { // y' = ay + b, puis une équation avec le logarithme
            const [n, chaud] = pick([['Un thé, servi', 1], ['Un bol de soupe, servi', 1], ['Un plat, sorti du four', 1], ['Un yaourt, sorti du réfrigérateur', 0], ['Un jus de fruits, sorti du réfrigérateur', 0]]);
            const [k, T, y, m, t] = cherche(() => { const a = pick([0.02, 0.04, 0.05]), u = rnd(18, 24), v = chaud ? 5 * rnd(13, 18) : rnd(3, 6), z = chaud ? 5 * rnd(6, 11) : rnd(9, 15); return [a, u, v, z, Math.log((v - u) / (z - u)) / a]; }, ([, , , , x]) => x > 4 && x < 60 && Math.abs(x % 1 - 0.5) > 0.12);
            const c = y - T, e = E(-k, 0, 't'), min = (x) => rep(Math.round(x)), sol = `${c}${e} + ${T}`;
            return exo({
              title: 'Quand la température atteint-elle une valeur donnée ?', skill: 'Résoudre une équation différentielle, puis chercher un instant',
              statement: `${n} à $${y}$ °C, est posé dans une pièce. Sa température $y(t)$, en °C, au bout de $t$ minutes, vérifie $y' = -${nb(k)}y + ${nb(k * T)}$. Au bout de combien de minutes atteint-il $${m}$ °C ?\n\n*Arrondir à la minute.*`,
              answer: min(t),
              hint1: `Trouve d'abord la solution constante, puis la solution telle que $y(0) = ${y}$.`, hint2: `$y(t) = ${sol}$. Il reste à résoudre $y(t) = ${m}$.`,
              solution: `**La fonction.** La solution constante est $${T}$ : c'est la température de la pièce. Donc $y(t) = C${e} + ${T}$, et $y(0) = ${y}$ donne $C = ${c}$.\n\n**L'équation.** $${sol} = ${m}$ donne $${e} = ${fr(m - T, c)}$. On prend le logarithme :\n$$t = ${Math.round(1 / k)}\\ln\\left(${fr(c, m - T)}\\right) \\approx ${nb(Math.round(t * 100) / 100)}$$\n\nIl atteint $${m}$ °C au bout d'environ $${min(t)}$ minutes.`,
              fautes: [
                ...(chaud ? [
                  [Math.log(y / m) / k, `C'est ce qu'on obtient en résolvant $${y}${e} = ${m}$. Cette fonction tend vers $0$ : il manque la solution constante, la température de la pièce.`],
                  [Math.log(y / (m - T)) / k, `C'est ce qu'on obtient avec $C = ${y}$. Or la condition porte sur la fonction complète : $y(0)$ est la somme de $C$ et de la solution constante.`]] : []),
                [(y - m) / (k * c), 'C\'est ce qu\'on obtient si la température varie toujours à la même vitesse. Or plus l\'écart avec la pièce diminue, plus elle varie lentement.']
              ].map(([x, m]) => ({ a: min(x), m })).filter((x, i, l) => Math.abs(x.a - t) > 1.6 && l.findIndex((z) => z.a === x.a) === i) // à une minute près : plutôt un arrondi
            });
          },
          () => { // trois démonstrations exigibles
            const a = rnd(2, 6), p = rnd(2, 5), e = E(a), f = E(-a);
            const [sujet, etapes, retenir, indice] = pick([
              ['On veut démontrer que deux primitives d\'une même fonction $f$ sur un intervalle $I$ diffèrent d\'une constante.',
                ['Soient $F$ et $G$ deux primitives de $f$ sur $I$. On pose $H = G - F$.', 'La fonction $H$ est dérivable sur $I$, et $H\' = G\' - F\'$.', 'Or $G\' = f$ et $F\' = f$, donc $H\' = 0$ sur $I$.', 'Sur un intervalle, une fonction de dérivée nulle est constante : il existe un réel $C$ tel que $H = C$.', 'Ainsi, $G(x) = F(x) + C$ pour tout $x$ de $I$.'],
                'Pour montrer que deux fonctions diffèrent d\'une constante, on dérive leur **différence**.', 'On étudie la différence des deux fonctions : cherche l\'étape qui lui donne un nom.'],
              [`On veut démontrer que toute solution de $y' = ${a}y$ sur ${R} s'écrit $x \\mapsto C${e}$, où $C$ est un réel.`,
                [`Soit $f$ une solution. On pose $g(x) = f(x)${f}$.`, `On dérive ce produit : $g'(x) = f'(x)${f} - ${a}f(x)${f}$.`, `Or $f'(x) = ${a}f(x)$, donc $g'(x) = 0$ pour tout réel $x$.`, 'Sa dérivée est nulle sur $\\mathbb{R}$ : la fonction $g$ est constante, égale à un réel $C$.', `De $f(x)${f} = C$, on tire $f(x) = C${e}$.`],
                `On multiplie la solution par $${f}$, puis on montre que le produit est **constant**.`, 'On étudie une fonction auxiliaire $g$ : cherche l\'étape qui la définit.'],
              [`On veut trouver toutes les solutions de $y' = ${a}y - ${a * p}$ sur ${R}. On sait déjà résoudre $y' = ${a}y$.`,
                [`On cherche une solution constante : $0 = ${a}y - ${a * p}$ donne $y = ${p}$.`, `Soit $f$ une solution. On compare $f$ à cette constante en posant $g = f - ${p}$.`, `On calcule $g' = f' = ${a}f - ${a * p} = ${a}(f - ${p})$.`, `On reconnaît $g' = ${a}g$, donc $g(x) = C${e}$, où $C$ est un réel.`, `Comme $f = g + ${p}$, on conclut : $f(x) = C${e} + ${p}$.`],
                'On retire la solution constante pour se ramener à une équation $y\' = ay$.', 'La solution constante sert à toute la suite : il faut commencer par elle.']]);
            return ordre({ titre: 'Démonstration du cours à reconstituer', competence: 'Enchaîner les arguments d\'une démonstration', sujet, etapes, retenir, indice });
          }
        ],
        4: [
          () => { // primitive d'un produit par identification
            const k = pick([-3, -2, -1, 2, 3]), [a, b] = cherche(() => [rnd(-5, 5, [0]), rnd(-6, 6, [0])], ([u, v]) => u + k * v), m = k * a, p = a + k * b, e = E(k), ka = poly([k, 0], 'a'), kb = `a ${et(k, 'b')}`;
            return exo({
              title: 'Primitive de la forme $(ax + b)e^{kx}$', skill: 'Identifier les coefficients d\'une primitive',
              statement: `Soit $f(x) = (${poly([m, p])})${e}$ sur ${R}. On cherche une primitive de $f$ de la forme $F(x) = (ax + b)${e}$. Déterminer les réels $a$ et $b$.\n\n*Écrire le couple (a ; b), par exemple (7 ; -8).*`,
              answer: `(${a};${b})`,
              hint1: 'Dérive $F$ comme un produit, puis compare $F\'(x)$ à $f(x)$.', hint2: `$F'(x) = (${ka}x + ${kb})${e}$. Identifie les coefficients de $x$, puis les termes constants.`,
              solution: `On dérive le produit : $F'(x) = a${e} ${et(k, '(ax + b)')}${e} = (${ka}x + ${kb})${e}$.\n\nOn veut $F'(x) = f(x)$ pour tout $x$ :\n\n- coefficients de $x$ : $${ka} = ${m}$, donc $a = ${a}$ ;\n- termes constants : $${kb} = ${p}$, donc $${poly([k, 0], 'b')} = ${p - a}$ et $b = ${b}$.\n\nAinsi, $F(x) = (${poly([a, b])})${e}$.`,
              fautes: [
                { a: `(${a};${rep(p, k)})`, m: `Tu as divisé les deux coefficients par $${k}$. C'est la règle pour $${e}$ seul : ici, la dérivée du produit donne un terme de plus.` },
                { a: `(${m};${p})`, m: 'Tu as recopié les coefficients de $f$. Dérive $F$ : tu ne retrouves pas $f$.' }]
            });
          },
          () => { // u'u^n, à un facteur près
            const n = rnd(2, 5), j = rnd(1, 6), i = rnd(2, 5), [c, v, u] = cherche(() => pick([[2, 'x', `x^2 + ${j}`], [3, 'x^2', `x^3 + ${j}`], [i, '', `${i}x + ${j}`]]), (x) => x[0] !== n + 1 && (x[1] || G.gcd(i, j) === 1)), k = rnd(2, 12), N = n + 1, K = (x) => poly([x, 0], v), f = `${K(k)}(${u})^${n}`, q = fr(k, c), g = `${q === '1' ? '' : q}u'u^${n}`;
            return exo({
              title: 'Primitive d\'une forme $u\'u^n$', skill: 'Reconnaître une forme composée',
              statement: `Soit $f(x) = ${f}$ sur ${R}. Une primitive de $f$ s'écrit $F(x) = \\lambda(${u})^${N}$, où $\\lambda$ est un réel. Déterminer $\\lambda$.`,
              answer: rep(k, c * N),
              hint1: `Pose $u(x) = ${u}$ et calcule $u'(x)$. Par quel nombre faut-il multiplier $u'u^${n}$ pour obtenir $f$ ?`, hint2: `$u'(x) = ${K(c)}$, donc $f = ${g}$. Une primitive de $u'u^${n}$ est $\\dfrac{u^${N}}{${N}}$.`,
              solution: `On pose $u(x) = ${u}$. Alors $u'(x) = ${K(c)}$, et $f = ${g}$.\n\nUne primitive de $u'u^${n}$ est $\\dfrac{u^${N}}{${N}}$, donc $\\lambda = ${q} \\times \\dfrac{1}{${N}} = ${fr(k, c * N)}$.\n\nOn contrôle en dérivant $F$ : le facteur devant $(${u})^${n}$ est $${fr(k, c * N)} \\times ${N} \\times ${K(c)} = ${K(k)}$.`,
              fautes: [
                { a: rep(k, c), m: `Le facteur devant $u'u^${n}$ est bon. Il faut aussi diviser par le nouvel exposant, $${N}$.` },
                { a: rep(k, N), m: `Tu as divisé par le nouvel exposant. Il reste à compenser le facteur $${c}$ qui apparaît dans $u'(x)$.` },
                { a: String(k), m: 'Dérive ta fonction $F$ : des facteurs en trop apparaissent, l\'exposant et celui de $u\'(x)$. Il faut les compenser.' }]
            });
          },
          () => { // trois mesures : l'écart est multiplié par n/d (jamais 1/2 : prolonger tout droit donnerait T)
            const d = rnd(3, 5), n = d - 1, T = rnd(17, 25), D = cherche(() => rnd(2, 9), (x) => d * d * x >= 40 && d * d * x <= 100 - T), [y, z, w] = [d * d, d * n, n * n].map((x) => T + D * x), h = pick(d > 4 ? [5, 10, 15] : [10, 15]), o = pick(['un gâteau', 'un plat', 'un pain']);
            return exo({
              title: 'Température de la pièce à partir de trois mesures', skill: 'Exploiter la forme des solutions d\'une équation différentielle',
              statement: `On laisse refroidir ${o}. Sa température est de $${y}$ °C, puis de $${z}$ °C au bout de $${h}$ minutes et de $${w}$ °C au bout de $${2 * h}$ minutes.\n\nOn la modélise par une solution de $y' = -k(y - T)$, où $T$ est la température de la pièce et $k$ un réel strictement positif. Combien vaut $T$, en °C ?`,
              answer: String(T),
              hint1: `Les solutions s'écrivent $y(t) = Ce^{-kt} + T$. Que devient l'écart $y(t) - T$ toutes les $${h}$ minutes ?`, hint2: `Cet écart est multiplié par un même nombre $q$ toutes les $${h}$ minutes. Les baisses de température aussi : elles valent $${y - z}$, puis $${z - w}$.`,
              solution: `On a $y(t) - T = Ce^{-kt}$ : toutes les $${h}$ minutes, l'écart avec la pièce est multiplié par un même nombre $q$.\n\nLes baisses de température sont donc multipliées par $q$, elles aussi. Elles valent $${y - z}$, puis $${z - w}$ : $q = \\dfrac{${z - w}}{${y - z}} = \\dfrac{${n}}{${d}}$.\n\nAinsi, $${z} - T = \\dfrac{${n}}{${d}}(${y} - T)$, soit $${d}(${z} - T) = ${n}(${y} - T)$. On trouve $T = ${d} \\times ${z} - ${n} \\times ${y} = ${T}$.\n\nLa pièce est à $${T}$ °C. On contrôle : les écarts sont $${y - T}$, $${z - T}$ et $${w - T}$.`,
              fautes: [
                { a: String(w), m: 'C\'est la dernière mesure. Ensuite, la température baisse encore : elle se rapproche de $T$ sans l\'atteindre.' },
                { a: String(2 * w - z), m: `C'est ce qu'on obtient en retirant encore la dernière baisse. Or les baisses sont de plus en plus petites, et elles ne s'arrêtent pas au bout de $${3 * h}$ minutes.` }]
            });
          },
          () => { // les tangentes en 0 de toutes les solutions sont concourantes
            const a = pick([-2, -1, -0.5, 0.5, 1, 2]), m = cherche(() => rnd(-3, 3, [0, -1]), (x) => Number.isInteger(a * x)), b = -a * m, x = -1 / a, p = (c) => poly([a, b], c);
            const f = repere({ l: 220, x: Math.abs(a) > 1 ? [-2, 2] : [-3, 3], y: [m - 4, m + 4], courbes: [-2, 0, 2].flatMap((c) => [{ f: (u) => m + c * Math.exp(a * u) }, { f: (u) => m + c * (1 + a * u), c: C.orange, d: '6 4' }]), points: [[x, m, 'K']], dit: `Trois solutions, dont la solution constante, en bleu, et leurs tangentes en 0, en orange : elles se coupent au point K(${rep(x)} ; ${m}).` });
            return exo({
              title: 'Point commun à toutes les tangentes en 0', skill: 'Exploiter une équation différentielle sans la résoudre',
              statement: `On trace les courbes de toutes les solutions de $y' = ${p('y')}$, puis la tangente à chacune au point d'abscisse $0$. Toutes ces tangentes passent par un même point $K$. Quelles sont les coordonnées de $K$ ?`,
              answer: `(${rep(x)};${m})`,
              hint1: `La pente de la tangente en $0$ est $y'(0)$ : l'équation la donne dès que l'on connaît $y(0)$. Deux solutions bien choisies suffisent.`, hint2: `La solution constante a pour tangente la droite $y = ${m}$. La solution qui vaut $0$ en $0$ a pour tangente la droite $y = ${poly([b, 0])}$.`,
              solution: `Soit $c = y(0)$. La pente en $0$ est $y'(0) = ${p('c')}$ : la tangente a pour équation $y = (${p('c')})x + c$, ou encore $y = c(${poly([a, 1])}) ${et(b, 'x')}$.\n\nPour $x = ${nb(x)}$, la parenthèse est nulle : $y = ${nb(b)} \\times ${par(x)} = ${m}$, quelle que soit la valeur de $c$. Le point commun est $K(${nb(x)} ; ${m})$.\n\nVoici trois solutions, dont la solution constante, en bleu, et leurs tangentes en $0$, en orange.${f}`,
              fautes: [{ a: `(0;${m})`, m: 'Ce point est sur la tangente à la solution constante, mais pas sur les autres. Prends une deuxième solution et cherche l\'intersection.' }]
            });
          },
          () => { // bilan de matière
            const [V, d] = pick([[200, 10], [100, 5], [50, 2], [500, 10], [250, 5], [400, 4], [50, 5], [500, 20], [100, 2]]), s = pick(['sel', 'sucre']), c = 5 * (s === 'sel' ? rnd(2, 7) : rnd(6, 16)), a = -d / V, b = c * d;
            return exo({
              title: 'Mettre une cuve en équation', skill: 'Modéliser un mélange par une équation différentielle',
              statement: `Une cuve contient $${V}$ litres d'eau. On y verse de l'eau ${s === 'sel' ? 'salée' : 'sucrée'} à $${c}$ g de ${s} par litre, à raison de $${d}$ litres par minute. Le mélange reste homogène et s'écoule au même débit.\n\nLa masse de ${s} dans la cuve, $Q(t)$, en grammes, au bout de $t$ minutes, vérifie une équation $Q' = aQ + b$. Déterminer $a$ et $b$.\n\n*Écrire le couple (a ; b), par exemple (-0,3 ; 8).*`,
              answer: `(${rep(a)};${b})`,
              hint1: `$Q'$ est la masse de ${s} qui entre par minute, moins celle qui sort par minute.`, hint2: `Il entre $${d} \\times ${c} = ${b}$ g de ${s} par minute. Un litre du mélange contient $\\dfrac{Q}{${V}}$ g de ${s} : combien en sort-il par minute ?`,
              solution: `**Ce qui entre.** $${d}$ litres par minute, à $${c}$ g par litre : $${d} \\times ${c} = ${b}$ g par minute.\n\n**Ce qui sort.** $${d}$ litres du mélange par minute. Chaque litre contient $\\dfrac{Q}{${V}}$ g de ${s} : il sort $${d} \\times \\dfrac{Q}{${V}} = ${nb(-a)}Q$ grammes par minute.\n\nDonc $Q' = ${nb(a)}Q + ${b}$ : $a = ${nb(a)}$ et $b = ${b}$.`,
              fautes: [
                { a: `(${rep(-a)};${b})`, m: `Les deux nombres sont bons, mais le ${s} qui sort fait diminuer $Q$ : quel signe faut-il devant ce terme ?` },
                { a: `(${-d};${b})`, m: `Il sort $${d}$ litres du mélange par minute. Chaque litre ne contient qu'une petite partie de la masse $Q$ : laquelle ?` },
                { a: `(${rep(a)};${c})`, m: `Le nombre $a$ est juste. Mais $${c}$ g, c'est la masse de ${s} d'un seul litre versé : combien de litres arrivent par minute ?` }]
            });
          }
        ]
      };
    }
  });
})();

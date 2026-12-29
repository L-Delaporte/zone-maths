/**
 * Points des programmes du lycée (2nde et 1re de 2026, Terminale de 2019) qui n'avaient pas d'exercice généré :
 * logique, conversions, rappels de géométrie, diagrammes, motifs, positions relatives, simulations, droite de Mayer,
 * moindres carrés, suites d'intégrales, binôme et racines de l'unité, graphes et transformations du plan.
 *
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une partie des questions. L'aria-label décrit exactement chaque figure : il sert aux lecteurs
 * d'écran et au recalcul indépendant de scripts/tests/test_complements_lycee.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const R = (v) => Math.round(v * 100) / 100;
  /** Nombre en LaTeX : milliers séparés, ou virgule décimale */
  const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
  /** Nombre en texte brut, pour la réponse attendue */
  const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
  /** Nombre entre parenthèses s'il est négatif */
  const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
  /** Nombre précédé de son signe, dans une somme */
  const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
  const ff = (n, d) => G.formatFraction(n, d);
  const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
  const qa = (n, d) => G.fracAnswer(n, d);
  const poly = (...c) => G.formatPoly(c);
  const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
  const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
  const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
  /** Somme écrite : « 3 + 5 - 2 » */
  const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
  const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
  const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';

  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const rect = (x, y, w, h, fill, f) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.4"/>`;
  const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;

  /** Axe vertical gradué de pas en pas, avec lignes de rappel */
  const axeEffectifs = (max, pas, largeur) => {
    const u = 22, bas = 20 + max / pas * u, Y = (v) => bas - v / pas * u;
    let body = '';
    for (let v = 0; v <= max; v += pas) body += L(40, Y(v), largeur, Y(v), { c: v ? SOFT : INK, w: v ? 0.7 : 1.8 }) + T(34, Y(v) + 4.5, String(v), { a: 'end', s: 12.5, w: 500 });
    return { Y, bas, body: body + L(40, 12, 40, bas, { w: 1.8 }) };
  };
  /** Repère quadrillé, axes gradués de 1 en 1 */
  const repere = (xmin, xmax, ymin, ymax, u) => {
    const X = (x) => 26 + (x - xmin) * u, Y = (y) => 14 + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
    body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
    for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 14, String(x), { s: 11, w: 500 });
    for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 5, Y(y) + 4, String(y), { a: 'end', s: 11, w: 500 });
    return { X, Y, body: body + T(X(0) - 6, Y(0) + 14, '0', { s: 11, w: 500 }), w: 44 + (xmax - xmin) * u, h: 32 + (ymax - ymin) * u };
  };

  // ------------------------------------------------------------------ Droite de Mayer (1TC2 et 1T6)
  const MAYER = [
    { x: 'le rang de l\'année', y: 'le nombre d\'adhérents d\'un club, en dizaines', a: [1.5, 2, 3], b: [12, 30] },
    { x: 'le rang du jour', y: 'le nombre de glaces vendues, en dizaines', a: [2, 2.5, 3, 4], b: [5, 20] },
    { x: 'le rang du mois', y: 'la production d\'un atelier, en tonnes', a: [1.5, 2, 2.5, 4], b: [15, 40] },
    { x: 'le prix de vente d\'un article, en euros', y: 'la demande, en centaines d\'articles', a: [-1.5, -2, -3], b: [40, 60] },
    { x: 'le rang du trimestre', y: 'le stock d\'un magasin, en centaines de pièces', a: [-1.5, -2, -2.5], b: [35, 60] }
  ];
  /** Six ou huit points rangés ; dans chaque moitié, les écarts à la droite y = ax + b ont une somme nulle */
  const mayer = () => {
    const c = pick(MAYER), m = pick([3, 4]), a = pick(c.a), b = rnd(...c.b), xs = suite(2 * m, (i) => i + 1);
    const ecarts = () => pick(m === 3 ? [[1, -1, 0], [-1, 1, 0], [0, 1, -1], [1, 0, -1], [-1, 2, -1], [1, -2, 1]] : [[1, -1, 0, 0], [-1, 1, 1, -1], [1, 0, -2, 1], [0, 1, -1, 0], [1, -1, -1, 1], [-1, 2, 0, -1]]);
    const e = [...ecarts(), ...ecarts()], ys = xs.map((x, i) => a * x + b + e[i]);
    const moitie = (t, k) => t.slice(k * m, k * m + m), P = [0, 1].map((k) => [total(moitie(xs, k)) / m, total(moitie(ys, k)) / m]), mots = { 3: 'trois', 4: 'quatre' }[m];
    const table = `\n\n| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |\n|:---:|${':---:|'.repeat(2 * m)}\n| $y$ | ${ys.map((y) => `$${nb(y)}$`).join(' | ')} |\n\n`;
    const calc = (k) => `$\\dfrac{${somme(moitie(xs, k))}}{${m}} = ${nb(P[k][0])}$ et $\\dfrac{${somme(moitie(ys, k))}}{${m}} = ${nb(P[k][1])}$, donc $G_${k + 1}(${nb(P[k][0])} ; ${nb(P[k][1])})$`;
    return {
      m, a, b, P, mots, calc,
      intro: `On relève $x$, ${c.x}, et $y$, ${c.y} :${table}On partage le nuage en deux moitiés : les ${mots} premiers points, de point moyen $G_1$, et les ${mots} derniers, de point moyen $G_2$. La droite $(G_1G_2)$ est la **droite de Mayer**.`,
      equation: `Premier demi-nuage : ${calc(0)}.\n\nSecond demi-nuage : ${calc(1)}.\n\nCoefficient directeur : $a = \\dfrac{${nb(P[1][1])} - ${ent(P[0][1])}}{${nb(P[1][0])} - ${ent(P[0][0])}} = ${nb(a)}$.\n\nLa droite passe par $G_1$ : $${nb(P[0][1])} = ${nb(a)} \\times ${ent(P[0][0])} + b$, donc $b = ${nb(b)}$.\n\nLa droite de Mayer a pour équation $y = ${poly(a, b)}$.`
    };
  };
  const mayerPoints = () => {
    const d = mayer(), k = rnd(0, 1), quels = k ? 'derniers' : 'premiers';
    return exo({
      title: 'Droite de Mayer : point moyen d\'un demi-nuage', skill: 'Calculer les points moyens des deux moitiés d\'un nuage',
      statement: `${d.intro}\n\nQuelles sont les coordonnées de $G_${k + 1}$ ?${COUPLE}`, answer: `(${txt(d.P[k][0])} ; ${txt(d.P[k][1])})`,
      hint1: `Le point $G_${k + 1}$ se calcule avec les ${d.mots} ${quels} points seulement.`, hint2: 'L\'abscisse du point moyen est la moyenne des $x$, son ordonnée est la moyenne des $y$.',
      solution: `On garde les ${d.mots} ${quels} points : ${d.calc(k)}.`
    });
  };
  const mayerEquation = () => {
    const d = mayer();
    return exo({
      title: 'Équation de la droite de Mayer', skill: 'Déterminer la droite passant par les points moyens de deux demi-nuages', answerType: 'equationDroite',
      statement: `${d.intro}\n\nDéterminer l'équation réduite de cette droite.\n\n*Écrire l'équation sous la forme y = ax + b.*`, answer: `y=${poly(d.a, d.b).replace('.', ',')}`,
      hint1: 'Calcule d\'abord les coordonnées de $G_1$ et de $G_2$, une moitié du tableau à la fois.', hint2: 'Le coefficient directeur est la différence des ordonnées de $G_2$ et $G_1$, divisée par la différence de leurs abscisses.',
      solution: d.equation
    });
  };
  const mayerEstimation = () => {
    const d = mayer(), x = 2 * d.m + rnd(1, 4), y = d.a * x + d.b;
    return exo({
      title: 'Estimer une valeur avec la droite de Mayer', skill: 'Utiliser la droite de Mayer pour faire une prévision',
      statement: `${d.intro}\n\nÀ l'aide de cette droite, estimer $y$ pour $x = ${x}$.`, answer: txt(y),
      hint1: 'Il faut d\'abord l\'équation de la droite $(G_1G_2)$ : calcule les deux points moyens.', hint2: `Remplace ensuite $x$ par $${x}$ dans l'équation.`,
      solution: `${d.equation}\n\nPour $x = ${x}$ : $${nb(d.a)} \\times ${x} ${sg(d.b)} = ${nb(y)}$. On estime donc $y$ à $${nb(y)}$. C'est une extrapolation : les données s'arrêtent à $x = ${2 * d.m}$.`
    });
  };

  Object.assign(window.MathsGenerators, {
    // ------------------------------------------------------------------ Seconde
    complement_2N1(tier) {
      const contreMultiples = () => {
        const a = pick([2, 3, 4, 5, 6, 7]), m = pick([2, 3, 4]), b = a * m, k = pick([5, 7, 11, 13]), c = a * k;
        const bons = melange([2, 3, 4, 5, 6].map((j) => b * j)).slice(0, 2), hors = pick(suite(60, (x) => x + 9).filter((x) => x % a));
        return exo({
          title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
          statement: `On considère l'affirmation : « Tout multiple de $${a}$ est un multiple de $${b}$. »\n\nParmi les entiers ${ligne(melange([c, ...bons, hors]))}, un seul est un contre-exemple. Lequel ?`, answer: String(c),
          hint1: `Un contre-exemple vérifie la condition « être un multiple de $${a}$ », mais pas la conclusion.`, hint2: `Écarte les nombres qui ne sont pas des multiples de $${a}$, puis ceux qui sont des multiples de $${b}$.`,
          solution: `$${c} = ${a} \\times ${k}$ est un multiple de $${a}$, mais $${c} = ${b} \\times ${Math.floor(c / b)} + ${c % b}$ n'est pas un multiple de $${b}$ : c'est le contre-exemple, et l'affirmation est fausse.\n\n$${bons[0]}$ et $${bons[1]}$ sont des multiples de $${b}$ : ils sont d'accord avec l'affirmation. $${hors}$ n'est pas un multiple de $${a}$ : l'affirmation ne dit rien de lui.`
        });
      };
      const contreReels = () => {
        const k = rnd(2, 6), j = rnd(1, 5), m = rnd(2, 6), d = rnd(1, 9) / 10;
        const cas = pick([
          { p: 'Pour tout réel $x$, $x^2 \\geqslant x$.', c: d, a: [-rnd(1, 5), pick([0, 1]), rnd(2, 6)], s: `Pour $x = ${nb(d)}$ : $x^2 = ${nb(d * d)}$, qui est strictement inférieur à $${nb(d)}$.` },
          { p: `Pour tout réel $x$, si $x^2 > ${k * k}$, alors $x > ${k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : $x^2 = ${(k + j) ** 2}$ est bien strictement supérieur à $${k * k}$, mais $${-(k + j)}$ n'est pas supérieur à $${k}$.` },
          { p: `Pour tout réel $x$, si $x < ${k}$, alors $x^2 < ${k * k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : on a bien $${-(k + j)} < ${k}$, mais $x^2 = ${(k + j) ** 2}$ n'est pas inférieur à $${k * k}$.` },
          { p: `Pour tout réel $x$, $${m}x \\geqslant x$.`, c: -j, a: [0, rnd(1, 4), rnd(5, 9)], s: `Pour $x = ${-j}$ : $${m}x = ${-m * j}$, qui est strictement inférieur à $${-j}$.` }
        ]);
        return exo({
          title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
          statement: `On considère l'affirmation : « ${cas.p} »\n\nParmi les réels ${ligne(melange([cas.c, ...cas.a]))}, un seul est un contre-exemple. Lequel ?`, answer: txt(cas.c),
          hint1: / si /.test(cas.p) ? 'Un contre-exemple vérifie la condition placée après « si », mais pas la conclusion placée après « alors ».' : 'Un contre-exemple est une valeur de $x$ pour laquelle l\'inégalité est fausse.', hint2: 'Teste les quatre nombres un par un, en faisant attention aux signes.',
          solution: `${cas.s} C'est le contre-exemple, et l'affirmation est fausse.\n\nLes trois autres nombres ne la contredisent pas.`
        });
      };
      const contrePremier = () => {
        const premier = (n) => suite(Math.floor(Math.sqrt(n)) - 1, (i) => i + 2).every((f) => n % f);
        let a, b, n;
        const cible = pick([2, 2, 3, 3, 4]);
        do { a = 2 * rnd(2, 15); b = pick([3, 5, 7, 11, 13, 17, 19, 23]); n = 0; while (premier(a * n + b)) n++; } while (G.gcd(a, b) > 1 || n !== cible);
        const v = a * n + b; let f = 2; while (v % f) f++;
        return exo({
          title: 'Plus petit contre-exemple', skill: 'Infirmer une conjecture par un contre-exemple',
          statement: `**Pour aller plus loin** : on considère la conjecture : « Pour tout entier naturel $n$, le nombre $${a}n + ${b}$ est un nombre premier. »\n\nQuel est le plus petit entier naturel $n$ qui est un contre-exemple ?`, answer: String(n),
          hint1: 'Calcule les premières valeurs, à partir de $n = 0$, et teste si chacune est un nombre premier.', hint2: 'Pour chaque valeur, cherche un diviseur parmi $3$, $5$, $7$, $11$…',
          solution: `${suite(n, (i) => `Pour $n = ${i}$ : on obtient $${a * i + b}$, qui est premier.`).join('\n\n')}\n\nPour $n = ${n}$ : on obtient $${v} = ${f} \\times ${v / f}$, qui n'est pas premier.\n\nLe plus petit contre-exemple est donc $n = ${n}$, et la conjecture est fausse.`
        });
      };
      // Négation d'une inégalité, et erreur courante où l'on garde une inégalité large ou stricte
      const NON = { '<': '\\geqslant', '>': '\\leqslant', '\\leqslant': '>', '\\geqslant': '<' }, FAUX = { '<': '>', '>': '<', '\\leqslant': '\\geqslant', '\\geqslant': '\\leqslant' };
      const negationSimple = () => {
        const op = pick(Object.keys(NON)), a = rnd(-9, 9, [0]), large = /slant/.test(op);
        return qcm({
          title: 'Négation d\'une proposition', skill: 'Formuler la négation d\'une proposition simple',
          statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${op} ${a}$ » ?`,
          options: [`$x ${NON[op]} ${a}$`, `$x ${FAUX[op]} ${a}$`, `$x ${op} ${-a}$`, `$x = ${a}$`],
          hint1: 'La négation est vraie exactement quand la proposition est fausse.', hint2: `Regarde le cas $x = ${a}$ : la proposition est-elle vraie ou fausse pour cette valeur ?`,
          solution: `La proposition est fausse exactement lorsque $x ${NON[op]} ${a}$ : c'est sa négation.\n\nLe nombre $${a}$ lui-même rend la proposition « $x ${op} ${a}$ » ${large ? 'vraie' : 'fausse'} : il ${large ? 'ne vérifie donc pas' : 'vérifie donc'} la négation.`
        });
      };
      const negationDouble = () => {
        const a = rnd(-6, 3), b = a + rnd(3, 8), et = Math.random() < 0.5;
        const [o1, o2] = et ? [pick(['>', '\\geqslant']), pick(['<', '\\leqslant'])] : [pick(['<', '\\leqslant']), pick(['>', '\\geqslant'])], [m, w] = et ? ['et', 'ou'] : ['ou', 'et'];
        return qcm({
          title: 'Négation d\'une proposition', skill: 'Formuler la négation de « A et B » ou de « A ou B »',
          statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${o1} ${a}$ ${m} $x ${o2} ${b}$ » ?`,
          options: [`$x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${m} $x ${NON[o2]} ${b}$`, `$x ${FAUX[o1]} ${a}$ ${w} $x ${FAUX[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${w} $x ${o2} ${b}$`],
          hint1: `Que devient le mot « ${m} » dans la négation d'une proposition de la forme « $A$ ${m} $B$ » ?`, hint2: 'Prends ensuite la négation de chacune des deux inégalités, en distinguant inégalité large et inégalité stricte.',
          solution: `La négation de « $A$ ${m} $B$ » est « non $A$ ${w} non $B$ ».\n\nLa négation de « $x ${o1} ${a}$ » est « $x ${NON[o1]} ${a}$ », et celle de « $x ${o2} ${b}$ » est « $x ${NON[o2]} ${b}$ ».\n\nLa négation cherchée est donc « $x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$ ».`
        });
      };
      const reciproque = () => {
        const k = rnd(2, 12), j = rnd(2, 9), m = pick([2, 3, 5]), RE = 'Soit $x$ un réel. ';
        // [cadre, P, Q, réciproque vraie ?, pourquoi]
        const [cadre, P, Q, vraie, raison] = pick([
          [RE, `$x = ${k}$`, `$x^2 = ${k * k}$`, false, `le nombre $${-k}$ a pour carré $${k * k}$, mais il est différent de $${k}$`],
          [RE, `$x > ${k + j}$`, `$x > ${k}$`, false, `le nombre $${k + 1}$ est strictement supérieur à $${k}$, mais pas à $${k + j}$`],
          [RE, `$x < ${k}$`, `$x < ${k + j}$`, false, `le nombre $${k}$ est strictement inférieur à $${k + j}$, mais pas à $${k}$`],
          [RE, `$x = ${k}$`, `$x + ${j} = ${k + j}$`, true, `si $x + ${j} = ${k + j}$, on retire $${j}$ aux deux membres et l'on trouve $x = ${k}$`],
          [RE, `$x > ${k}$`, `$${j}x > ${k * j}$`, true, `si $${j}x > ${k * j}$, on divise les deux membres par $${j}$, qui est strictement positif, et l'on trouve $x > ${k}$`],
          ['Soit $n$ un entier. ', `$n$ est un multiple de $${j * m}$`, `$n$ est un multiple de $${m}$`, false, `le nombre $${m}$ est un multiple de $${m}$, mais pas de $${j * m}$`],
          ['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un carré', '$ABCD$ est un rectangle', false, 'un rectangle de longueur $3$ cm et de largeur $2$ cm n\'est pas un carré'],
          ['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un losange', '$ABCD$ est un parallélogramme', false, 'un parallélogramme dont deux côtés consécutifs mesurent $2$ cm et $3$ cm n\'est pas un losange'],
          ['Soient $A$, $B$ et $I$ trois points, avec $A$ et $B$ distincts. ', '$I$ est le milieu de $[AB]$', '$IA = IB$', false, 'si $IAB$ est un triangle équilatéral, on a $IA = IB$, mais $I$ n\'est pas le milieu de $[AB]$'],
          ['Soit $ABC$ un triangle. ', '$ABC$ est rectangle en $A$', '$BC^2 = AB^2 + AC^2$', true, 'c\'est la réciproque du théorème de Pythagore']
        ]);
        const rec = `si ${Q}, alors ${P}`;
        return qcm({
          title: 'Réciproque d\'une implication', skill: 'Énoncer une réciproque et dire si elle est vraie',
          statement: `${cadre}L'implication « si ${P}, alors ${Q} » est vraie.\n\nQue peut-on dire de sa réciproque ?`,
          options: [`La réciproque est « ${rec} » ; elle est ${vraie ? 'vraie' : 'fausse'}.`, `La réciproque est « ${rec} » ; elle est ${vraie ? 'fausse' : 'vraie'}.`,
            `La réciproque est « si on n'a pas (${Q}), alors on n'a pas (${P}) » ; elle est vraie.`, `La réciproque est « si on n'a pas (${P}), alors on n'a pas (${Q}) » ; elle est ${vraie ? 'fausse' : 'vraie'}.`],
          hint1: 'La réciproque de « si $P$, alors $Q$ » s\'obtient en échangeant $P$ et $Q$.', hint2: 'Pour savoir si la réciproque est vraie, cherche d\'abord un contre-exemple.',
          solution: `La réciproque est « ${rec} ».\n\nElle est ${vraie ? 'vraie' : 'fausse'} : ${raison}.\n\nQuand une implication est vraie, sa réciproque peut être vraie ou fausse : il faut l'étudier à part.`
        });
      };
      const convertir = () => {
        const [de, vers, f, fait] = pick([['m²', 'cm²', 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm²', 'm²', 1 / 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm³', 'L', 1 / 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['L', 'cm³', 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['m³', 'L', 1000, '$1$ m³ vaut $1\\,000$ L'], ['L', 'm³', 1 / 1000, '$1$ m³ vaut $1\\,000$ L']]);
        const x = f > 1 ? pick([rnd(2, 40) / 10, rnd(2, 95) / 100]) : (f === 1 / 10000 ? rnd(2, 95) * 100 : rnd(2, 95) * 50), y = G.roundNum(x * f, 6), k = f > 1 ? f : Math.round(1 / f);
        return exo({
          title: 'Convertir une unité d\'aire ou de volume', skill: 'Convertir des unités d\'aire et de volume',
          statement: `Convertir $${nb(x)}$ ${de} en ${vers}.`, answer: txt(y),
          hint1: /²/.test(de) ? 'Un carré de $1$ m de côté est un carré de $100$ cm de côté : combien contient-il de carrés de $1$ cm de côté ?' : /m³/.test(de + vers) && !/cm³/.test(de + vers) ? 'Un litre est le volume d\'un cube de $1$ dm de côté. Combien faut-il de ces cubes pour remplir un cube de $1$ m de côté ?' : 'Un litre est le volume d\'un cube de $1$ dm de côté, c\'est-à-dire de $10$ cm de côté.',
          hint2: `L'unité « ${vers} » est plus ${f > 1 ? 'petite' : 'grande'} que l'unité « ${de} » : le nombre cherché est plus ${f > 1 ? 'grand' : 'petit'}.`,
          solution: `On sait que ${fait}. On ${f > 1 ? 'multiplie' : 'divise'} donc par $${nb(k)}$.\n\n$${nb(x)} ${f > 1 ? '\\times' : '\\div'} ${nb(k)} = ${nb(y)}$ : on trouve $${nb(y)}$ ${vers}.`
        });
      };
      const vitesse = () => {
        const v = pick([2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 35, 40, 50, 60, 70]), h = v * 3.6, versMs = Math.random() < 0.5;
        const qui = v <= 5 ? 'Un coureur' : v <= 12.5 ? 'Un cycliste' : v <= 35 ? 'Une voiture' : 'Un train';
        return exo({
          title: 'Convertir une vitesse', skill: 'Passer des km/h aux m/s et inversement',
          statement: `${qui} se déplace à la vitesse de $${nb(versMs ? h : v)}$ ${versMs ? 'km/h' : 'm/s'}. Quelle est cette vitesse, en ${versMs ? 'm/s' : 'km/h'} ?`, answer: txt(versMs ? v : h),
          hint1: versMs ? 'Quelle distance, en mètres, est parcourue en une heure ? Combien y a-t-il de secondes dans une heure ?' : 'Quelle distance, en mètres, est parcourue en une heure, c\'est-à-dire en $3\\,600$ secondes ?', hint2: versMs ? 'Divise le nombre de mètres par $3\\,600$.' : 'Convertis ensuite cette distance en kilomètres.',
          solution: versMs ? `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue est $${nb(h)}$ km, soit $${nb(h * 1000)}$ m.\n\n$${nb(h * 1000)} \\div 3\\,600 = ${nb(v)}$ : la vitesse est $${nb(v)}$ m/s.`
            : `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue en mètres est $${nb(v)} \\times 3\\,600 = ${nb(v * 3600)}$, soit $${nb(h)}$ km.\n\nLa vitesse est donc $${nb(h)}$ km/h.`
        });
      };
      const probleme = () => {
        if (Math.random() < 0.5) {
          const v = pick([5, 7.5, 10, 15, 20, 25, 30]), t = rnd(2, 12) * 4;
          return exo({
            title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
            statement: `Un véhicule roule à la vitesse constante de $${nb(v * 3.6)}$ km/h. Quelle distance, en mètres, parcourt-il en $${t}$ secondes ?`, answer: txt(v * t),
            hint1: 'La durée est en secondes et la distance demandée en mètres : dans quelle unité faut-il exprimer la vitesse ?', hint2: 'Pour passer des km/h aux m/s, on divise par $3{,}6$.',
            solution: `On convertit la vitesse : $${nb(v * 3.6)} \\div 3{,}6 = ${nb(v)}$, soit $${nb(v)}$ m/s.\n\nEn $${t}$ s, le véhicule parcourt en mètres $${nb(v)} \\times ${t} = ${nb(v * t)}$.`
          });
        }
        const a = rnd(5, 9) * 10, b = rnd(2, 4) * 10, h = rnd(2, 5) * 10, V = a * b * h;
        return exo({
          title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
          statement: `Un aquarium a la forme d'un pavé droit de dimensions $${a}$ cm, $${b}$ cm et $${h}$ cm. Quelle est sa contenance, en litres ?`, answer: txt(V / 1000),
          hint1: 'Calcule d\'abord le volume du pavé droit, dans l\'unité donnée par les dimensions.', hint2: 'Convertis ensuite : un litre est le volume d\'un cube de $10$ cm de côté.',
          solution: `Le volume, en cm³, est $${a} \\times ${b} \\times ${h} = ${nb(V)}$.\n\nOr $1$ L vaut $1\\,000$ cm³ : $${nb(V)} \\div 1\\,000 = ${nb(V / 1000)}$. La contenance est $${nb(V / 1000)}$ L.`
        });
      };
      return tire(tier, { 1: [contreMultiples, convertir], 2: [contreReels, negationSimple, vitesse], 3: [negationDouble, reciproque, probleme], 4: [contrePremier] });
    },

    complement_2G1(tier) {
      const figThales = svg(280, 200, 'Triangle ABC ; M est sur le segment [AB], N est sur le segment [AC], les droites (MN) et (BC) sont parallèles. Figure non à l\'échelle.',
        L(110, 22, 30, 176) + L(110, 22, 250, 176) + L(30, 176, 250, 176, { c: BLUE, w: 2.4 }) + L(62, 114.4, 194, 114.4, { c: BLUE, w: 2.4 })
        + T(110, 16, 'A') + T(18, 186, 'B') + T(264, 186, 'C') + T(48, 114, 'M') + T(208, 114, 'N'));
      const figRectangle = svg(260, 180, 'Triangle ABC rectangle en A. Figure non à l\'échelle.',
        L(40, 150, 220, 150) + L(40, 150, 40, 30) + L(40, 30, 220, 150, { c: BLUE, w: 2.4 }) + L(54, 150, 54, 136, { c: RED }) + L(40, 136, 54, 136, { c: RED }) + T(28, 162, 'A') + T(234, 160, 'B') + T(30, 24, 'C'));
      const NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
      /** Côtés [adjacent, opposé] à l'angle B ou C, puis [numérateur, dénominateur] de chaque rapport */
      const cotes = (s) => (s === 'B' ? ['AB', 'AC'] : ['AC', 'AB']);
      const quotient = (s, f) => { const [adj, opp] = cotes(s); return { cos: [adj, 'BC'], sin: [opp, 'BC'], tan: [opp, adj] }[f]; };
      const rad = (t) => t * Math.PI / 180;
      /** Vrai si l'arrondi à d décimales ne se joue pas à presque rien */
      const net = (x, d) => Math.abs(x * 10 ** d % 1 - 0.5) > 0.04;
      const thales = () => {
        const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 4]]), c = rnd(2, 5), AM = p * c, AB = q * c, donneMB = tier === 2;
        const [petit, grand] = pick([['AN', 'AC'], ['MN', 'BC']]), s = rnd(2, 7, [c]), u = p * s, v = q * s, versGrand = Math.random() < 0.5, x = versGrand ? v : u;
        return exo({
          title: 'Calculer une longueur avec le théorème de Thalès', skill: 'Réinvestir le théorème de Thalès',
          statement: `${figThales}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}$ cm, $${donneMB ? 'MB' : 'AB'} = ${donneMB ? AB - AM : AB}$ cm et $${versGrand ? petit : grand} = ${versGrand ? u : v}$ cm.\n\nCalculer $${versGrand ? grand : petit}$, en cm.`, answer: String(x),
          hint1: donneMB ? 'Attention : la longueur $MB$ ne figure pas dans les rapports de Thalès. Calcule d\'abord $AB$.' : 'Écris les trois rapports égaux du théorème de Thalès.', hint2: 'Dans chaque rapport, le numérateur est un côté du triangle $AMN$ et le dénominateur est le côté correspondant du triangle $ABC$.',
          solution: `${donneMB ? `$M$ est sur le segment $[AB]$ : $AB = AM + MB = ${AM} + ${AB - AM} = ${AB}$ cm.\n\n` : ''}Les droites $(MN)$ et $(BC)$ sont parallèles : d'après le théorème de Thalès, $\\dfrac{AM}{AB} = \\dfrac{${petit}}{${grand}}$, soit $${fr(AM, AB)} = ${versGrand ? fr(u, grand) : fr(petit, v)}$.\n\nDonc $${versGrand ? grand : petit} = ${versGrand ? fr(`${u} \\times ${AB}`, AM) : fr(`${v} \\times ${AM}`, AB)} = ${x}$ cm.`
        });
      };
      const rapport = () => {
        const [s1, s2, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = h > 5 ? 1 : rnd(1, 4), l = { AB: s1 * k, AC: s2 * k, BC: h * k };
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [adj, opp] = cotes(s), [n, d] = quotient(s, f);
        return exo({
          title: 'Cosinus, sinus ou tangente d\'un angle aigu', skill: 'Écrire un rapport trigonométrique dans un triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $AB = ${l.AB}$ cm, $AC = ${l.AC}$ cm et $BC = ${l.BC}$ cm.\n\nCalculer $\\${f} \\widehat{${s}}$.${IRR}`, answer: qa(l[n], l[d]),
          hint1: `Repère l'hypoténuse, puis le côté opposé et le côté adjacent à l'angle $\\widehat{${s}}$.`, hint2: { cos: 'Le cosinus est le quotient du côté adjacent par l\'hypoténuse.', sin: 'Le sinus est le quotient du côté opposé par l\'hypoténuse.', tan: 'La tangente est le quotient du côté opposé par le côté adjacent.' }[f],
          solution: `L'hypoténuse est $[BC]$. Pour l'angle $\\widehat{${s}}$, le côté adjacent est $[${adj}]$ et le côté opposé est $[${opp}]$.\n\n$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(l[n], l[d])}${G.gcd(l[n], l[d]) > 1 ? ` = ${ff(l[n], l[d])}` : ''}$.`
        });
      };
      const cote = () => {
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f), diviser = tier > 2, [connu, cherche] = diviser ? [n, d] : [d, n];
        let t, c, x;
        do { t = rnd(20, 70, [30, 45, 60]); c = rnd(4, 15); x = diviser ? c / Math[f](rad(t)) : c * Math[f](rad(t)); } while (!net(x, 1) || Number.isInteger(+x.toFixed(1)));
        return exo({
          title: 'Calculer une longueur par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${connu} = ${c}$ cm et $\\widehat{${s}} = ${t}^\\circ$.\n\nCalculer $${cherche}$, en cm. Arrondir au dixième.`, answer: txt(+x.toFixed(1)),
          hint1: `Par rapport à l'angle $\\widehat{${s}}$, quel est le rôle du côté connu et celui du côté cherché : adjacent, opposé ou hypoténuse ?`, hint2: `Le rapport qui relie ces deux côtés est ${NOM[f]}. Vérifie que la calculatrice est en degrés.`,
          solution: `Dans le triangle $ABC$ rectangle en $A$ : $\\${f} \\widehat{${s}} = ${fr(n, d)}$.\n\nDonc $${cherche} = ${diviser ? `\\dfrac{${connu}}{\\${f} \\widehat{${s}}} = \\dfrac{${c}}{\\${f} ${t}^\\circ}` : `${connu} \\times \\${f} \\widehat{${s}} = ${c} \\times \\${f} ${t}^\\circ`} \\approx ${nb(+x.toFixed(1))}$ cm.`
        });
      };
      const angle = () => {
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f);
        let a, b, x;
        do { a = rnd(3, 12); b = f === 'tan' ? rnd(3, 12, [a]) : a + rnd(1, 9); x = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[f](a / b) * 180 / Math.PI; } while (!net(x, 0) || Math.abs(x - Math.round(x)) < 1e-6);
        return exo({
          title: 'Calculer un angle par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${n} = ${a}$ cm et $${d} = ${b}$ cm.\n\nCalculer la mesure de l'angle $\\widehat{${s}}$, en degrés. Arrondir au degré.`, answer: String(Math.round(x)),
          hint1: `Par rapport à l'angle $\\widehat{${s}}$, quels sont les deux côtés connus : adjacent, opposé, hypoténuse ?`, hint2: `Écris ${NOM[f]} de l'angle, puis utilise la touche inverse de la calculatrice, réglée en degrés.`,
          solution: `$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(a, b)}$.\n\nÀ la calculatrice, on obtient $\\widehat{${s}} \\approx ${Math.round(x)}^\\circ$.`
        });
      };
      const volume = () => {
        const r = rnd(3, 6), h = rnd(3, 12), H = 3 * rnd(1, 5), s = 3 * rnd(2, 5);
        const [de, donnees, k, formule, indice] = pick([
          ['du cylindre', `Un cylindre a pour rayon $${r}$ cm et pour hauteur $${h}$ cm.`, r * r * h, `\\pi r^2 h = \\pi \\times ${r}^2 \\times ${h}`, 'Le volume d\'un cylindre est le produit de l\'aire de sa base par sa hauteur.'],
          ['du cône', `Un cône de révolution a pour rayon $${r}$ cm et pour hauteur $${H}$ cm.`, r * r * H / 3, `\\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${H}`, 'Un cône occupe le tiers du cylindre de même base et de même hauteur.'],
          ['de la boule', `Une boule a pour rayon $${s}$ cm.`, 4 * s ** 3 / 3, `\\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3} \\times \\pi \\times ${s}^3`, 'Le volume d\'une boule dépend du cube de son rayon.']
        ]);
        return exo({
          title: 'Volume d\'un solide usuel', skill: 'Calculer le volume d\'un cylindre, d\'un cône ou d\'une boule', statement: `${donnees} Donner la valeur exacte de son volume, en cm³, en fonction de $\\pi$.\n\n*Par exemple : 5π.*`, answer: `${k}π`,
          hint1: indice, hint2: `Écris la formule du volume ${de}, remplace les lettres par les longueurs et garde $\\pi$ dans le résultat.`,
          solution: `Le volume ${de}, en cm³, est $\\mathcal{V} = ${formule} = ${k}\\pi$.`
        });
      };
      const agrandir = () => {
        const [k, z] = pick([[2, 1], [3, 1], [5, 1], [10, 1], [1.5, 8], [0.5, 8], [0.1, 1000]]), aire = k !== 2 && Math.random() < 0.5, x = z === 1 ? rnd(4, 30) : z === 8 ? 8 * rnd(2, 15) : 1000 * rnd(2, 9), e = aire ? 2 : 3, y = x * k ** e, u = aire ? 'cm²' : 'cm³';
        return exo({
          title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Connaître l\'effet d\'un agrandissement sur les aires et les volumes',
          statement: `Un solide a ${aire ? 'une aire totale' : 'un volume'} de $${nb(x)}$ ${u}. On en fabrique ${k > 1 ? 'un agrandissement' : 'une réduction'} de rapport $${nb(k)}$.\n\nCalculer ${aire ? 'l\'aire totale' : 'le volume'} du nouveau solide, en ${u}.`, answer: txt(y),
          hint1: `Le rapport $${nb(k)}$ multiplie les longueurs. ${aire ? 'Une aire s\'obtient en multipliant deux longueurs.' : 'Un volume s\'obtient en multipliant trois longueurs.'}`, hint2: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.`,
          solution: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.\n\nIci, $${nb(k)}^${e} = ${nb(k ** e)}$, puis $${nb(x)} \\times ${nb(k ** e)} = ${nb(y)}$. On trouve $${nb(y)}$ ${u}.`
        });
      };
      const retrouver = () => {
        const k = pick([2, 3, 4, 5]), S = rnd(3, 20) * 5, V = rnd(2, 12) * 5, versAire = Math.random() < 0.5;
        const [x1, u1, x2, u2, e1, e2] = versAire ? [V, 'cm³', S, 'cm²', 3, 2] : [S, 'cm²', V, 'cm³', 2, 3];
        return exo({
          title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Relier l\'effet d\'un agrandissement sur les aires et sur les volumes',
          statement: `Un solide a ${versAire ? 'un volume' : 'une aire totale'} de $${x1}$ ${u1}. Un agrandissement de ce solide a ${versAire ? 'un volume' : 'une aire totale'} de $${nb(x1 * k ** e1)}$ ${u1}.\n\n${versAire ? 'L\'aire totale' : 'Le volume'} du solide de départ est $${x2}$ ${u2}. Calculer ${versAire ? 'l\'aire totale' : 'le volume'} de l'agrandissement, en ${u2}.`, answer: String(x2 * k ** e2),
          hint1: `Par quel nombre ${versAire ? 'le volume a-t-il été multiplié' : 'l\'aire a-t-elle été multipliée'} ? Déduis-en d'abord le rapport $k$ de l'agrandissement.`, hint2: 'Les longueurs sont multipliées par $k$, les aires par $k^2$ et les volumes par $k^3$.',
          solution: `${versAire ? 'Le volume a été multiplié' : 'L\'aire a été multipliée'} par $${nb(x1 * k ** e1)} \\div ${x1} = ${k ** e1}$. Or $${k}^${e1} = ${k ** e1}$ : le rapport de l'agrandissement est donc $${k}$.\n\n${versAire ? 'L\'aire est multipliée' : 'Le volume est multiplié'} par $${k}^${e2} = ${k ** e2}$, et $${x2} \\times ${k ** e2} = ${nb(x2 * k ** e2)}$. On trouve $${nb(x2 * k ** e2)}$ ${u2}.`
        });
      };
      return tire(tier, { 1: [thales, rapport], 2: [thales, cote, volume], 3: [cote, angle, agrandir], 4: [retrouver] });
    },

    complement_2S1(tier) {
      const THEMES = [
        { q: 'On a demandé à des élèves leur moyen de transport principal', v: ['Bus', 'Vélo', 'Marche', 'Voiture'], u: 'élèves', de: 'd\'élèves', qui: 'qui ont répondu' },
        { q: 'On a demandé à des lycéens leur sport préféré', v: ['Football', 'Natation', 'Tennis', 'Danse'], u: 'lycéens', de: 'de lycéens', qui: 'qui ont répondu' },
        { q: 'On a relevé le genre des films empruntés dans une médiathèque', v: ['Comédie', 'Policier', 'Animation', 'Aventure'], u: 'films', de: 'de films', qui: 'du genre' },
        { q: 'On a relevé les desserts choisis dans un restaurant scolaire', v: ['Fruit', 'Yaourt', 'Gâteau', 'Glace'], u: 'desserts', de: 'de desserts', qui: 'de la catégorie' }
      ];
      const de = (t, i) => `${t.de} ${t.qui} « ${t.v[i]} »`, des = (t, i) => `des ${t.u} ${t.qui} « ${t.v[i]} »`;
      /** Quatre pourcentages différents, multiples de 5, de somme 100 */
      const parts = () => { let p; do { p = [rnd(2, 9), rnd(2, 8), rnd(2, 7)]; p.push(20 - total(p)); } while (p[3] < 2 || p[3] > 9 || new Set(p).size < 4); return p.map((x) => 5 * x); };
      const barres = (noms, val, pas, axe) => {
        const w = 64 * noms.length + 56, A = axeEffectifs(Math.max(...val) + pas, pas, w - 6);
        return svg(w, A.bas + (axe ? 40 : 24), `Diagramme en barres${axe ? `, en abscisse : ${axe.toLowerCase()}` : ''}. Axe des effectifs gradué de ${pas} en ${pas}. Effectifs : ${noms.map((n, i) => `${n} : ${val[i]}`).join(' ; ')}.`,
          A.body + noms.map((n, i) => rect(56 + 64 * i, A.Y(val[i]), 38, A.bas - A.Y(val[i]), BLUE, 0.35) + T(75 + 64 * i, A.bas + 16, n, { s: 12.5 })).join('') + (axe ? T(w / 2 + 16, A.bas + 34, axe, { s: 12, w: 500 }) : ''));
      };
      const disque = (noms, deg, demi) => {
        const r = 95, cx = 180, cy = 118, P = (t, k) => [cx + k * r * Math.sin(t * Math.PI / 180), cy - k * r * Math.cos(t * Math.PI / 180)];
        let a = demi ? -90 : 0;
        const body = noms.map((n, i) => {
          const b = a + deg[i], [x1, y1] = P(a, 1), [x2, y2] = P(b, 1), [tx, ty] = P((a + b) / 2, 0.72), [nx, ny] = P((a + b) / 2, 1.1);
          a = b;
          return `<path d="M ${cx} ${cy} L ${R(x1)} ${R(y1)} A ${r} ${r} 0 0 1 ${R(x2)} ${R(y2)} Z" fill="${[BLUE, RED, SOFT, BLUE][i]}" fill-opacity="${[0.32, 0.24, 0.2, 0.08][i]}" stroke="${INK}" stroke-width="1.6"/>`
            + T(tx, ty + 4, `${deg[i]}°`, { s: 12.5, w: 500 }) + T(nx, ny + 4, n, { s: 13, a: nx > cx + 12 ? 'start' : nx < cx - 12 ? 'end' : 'middle' });
        }).join('');
        return svg(360, demi ? 128 : 236, `Diagramme ${demi ? 'semi-circulaire' : 'circulaire'}. Angles des secteurs : ${noms.map((n, i) => `${n} : ${deg[i]}°`).join(' ; ')}.`, body);
      };
      const enBarres = (question) => {
        const t = pick(THEMES), N = pick(question === 'total' ? [20, 40, 100, 200] : [20, 40, 200]), p = parts(), val = p.map((x) => x * N / 100), i = rnd(0, 3);
        const intro = `${t.q}. Voici les résultats :${barres(t.v, val, N / 20)}`;
        if (question === 'total') return exo({
          title: 'Lire un diagramme en barres', skill: 'Lire des effectifs sur un diagramme en barres', statement: `${intro}Quel est l'effectif total de cette série ?`, answer: String(N),
          hint1: 'Repère d\'abord la graduation de l\'axe vertical : que vaut un intervalle entre deux lignes ?', hint2: 'L\'effectif total est la somme des hauteurs de toutes les barres.',
          solution: `Une graduation vaut $${N / 20}$. On lit les effectifs : ${t.v.map((v, k) => `$${val[k]}$ (${v})`).join(' ; ')}.\n\nL'effectif total est $${val.join(' + ')} = ${N}$.`
        });
        return exo({
          title: 'Fréquence lue sur un diagramme en barres', skill: 'Calculer une fréquence à partir d\'un diagramme en barres', statement: `${intro}Quelle est la fréquence ${des(t, i)}, en pourcentage ?`, answer: String(p[i]), acceptedAnswers: [`${p[i]} %`],
          hint1: 'Une fréquence compare un effectif à l\'effectif total : lis toutes les barres.', hint2: 'Divise l\'effectif de la catégorie par l\'effectif total, puis écris le résultat en pourcentage.',
          solution: `L'effectif total est $${val.join(' + ')} = ${N}$ et l'effectif de la catégorie « ${t.v[i]} » est $${val[i]}$.\n\nLa fréquence est $${fr(val[i], N)} = ${nb(p[i] / 100)}$, soit $${p[i]}\\,\\%$.`
        });
      };
      const NUM = ['Nombre de frères et sœurs', 'Nombre de livres lus', 'Nombre de buts marqués', 'Nombre de sorties au cinéma'], VAL = ['0', '1', '2', '3', '4'];
      const moyenne = () => {
        const axe = pick(NUM), N = 20;
        let e; do { e = [rnd(1, 7), rnd(2, 8), rnd(2, 8), rnd(1, 6)]; e.push(N - total(e)); } while (e[4] < 1 || e[4] > 6);
        const S = total(e.map((v, i) => v * i));
        return exo({
          title: 'Moyenne lue sur un diagramme en barres', skill: 'Calculer une moyenne pondérée à partir d\'un graphique',
          statement: `Le diagramme en barres ci-dessous représente une série statistique.${barres(VAL, e, 1, axe)}Calculer la moyenne de cette série.\n\n*Donner un nombre décimal.*`, answer: txt(S / N),
          hint1: 'La hauteur d\'une barre est l\'effectif, c\'est-à-dire le nombre de fois où la valeur apparaît.', hint2: 'Multiplie chaque valeur par son effectif, additionne, puis divise par l\'effectif total.',
          solution: `On multiplie chaque effectif par la valeur correspondante : $${e.map((v, i) => `${v} \\times ${i}`).join(' + ')} = ${S}$.\n\nL'effectif total est $${e.join(' + ')} = ${N}$. La moyenne est $${fr(S, N)} = ${nb(S / N)}$.`
        });
      };
      const mediane = () => {
        const axe = pick(NUM);
        const but = pick([0, 1, 1, 1, 2, 2, 3, 3, 3, 4]); let e, N, s; do { e = VAL.map(() => rnd(1, but % 4 ? 8 : 4)); if (but % 4 === 0) e[but] = rnd(7, 9); N = total(e); s = 0; } while (N % 2 === 0 || (but % 4 && Math.max(...e) === e[but]) || e.findIndex((x) => (s += x) >= (N + 1) / 2) !== but);
        const r = (N + 1) / 2, cum = e.map((v, i) => total(e.slice(0, i + 1))), m = cum.findIndex((c) => c >= r);
        return exo({
          title: 'Médiane lue sur un diagramme en barres', skill: 'Déterminer une médiane à partir d\'un graphique',
          statement: `Le diagramme en barres ci-dessous représente une série statistique.${barres(VAL, e, 1, axe)}Quelle est la médiane de cette série ?`, answer: String(m),
          hint1: 'La médiane partage la série rangée en deux moitiés. Combien y a-t-il de valeurs en tout ?', hint2: 'Additionne les effectifs de gauche à droite jusqu\'à dépasser la moitié de l\'effectif total.',
          solution: `L'effectif total est $${e.join(' + ')} = ${N}$, un nombre impair. La médiane est la valeur du milieu de la série rangée, c'est-à-dire celle de rang $${r}$.\n\nEffectifs cumulés croissants : ${ligne(cum)}. La valeur de rang $${r}$ est $${m}$ : c'est la médiane.`
        });
      };
      const secteur = (demi) => {
        const t = pick(THEMES), p = parts(), tour = demi ? 180 : 360, angles = p.map((x) => x * tour / 100), i = rnd(0, 3);
        return exo({
          title: demi ? 'Lire un diagramme semi-circulaire' : 'Lire un diagramme circulaire', skill: 'Passer d\'un angle à un pourcentage',
          statement: `${t.q}. Voici les résultats :${disque(t.v, angles, demi)}Quel est le pourcentage ${de(t, i)} ?`, answer: String(p[i]), acceptedAnswers: [`${p[i]} %`],
          hint1: `Les angles sont proportionnels aux effectifs. Quel angle représente $100\\,\\%$ dans ce diagramme ${demi ? 'semi-circulaire' : 'circulaire'} ?`, hint2: 'Divise l\'angle du secteur par l\'angle du diagramme entier.',
          solution: `Le diagramme entier mesure $${tour}^\\circ$ et représente $100\\,\\%$. Le secteur « ${t.v[i]} » mesure $${angles[i]}^\\circ$.\n\n$${fr(angles[i], tour)} = ${nb(p[i] / 100)}$ : le pourcentage est $${p[i]}\\,\\%$.`
        });
      };
      const effectif = () => {
        const t = pick(THEMES), p = parts(), angles = p.map((x) => x * 18 / 5), N = 20 * rnd(2, 15), i = rnd(0, 3);
        return exo({
          title: 'Effectif lu sur un diagramme circulaire', skill: 'Passer d\'un angle à un effectif',
          statement: `${t.q}. Il y a $${N}$ ${t.u} au total.${disque(t.v, angles)}Quel est le nombre ${de(t, i)} ?`, answer: String(p[i] * N / 100),
          hint1: 'Les angles sont proportionnels aux effectifs : le disque entier représente l\'effectif total.', hint2: 'Quelle fraction du disque le secteur occupe-t-il ? Prends la même fraction de l\'effectif total.',
          solution: `Le secteur « ${t.v[i]} » mesure $${angles[i]}^\\circ$ et le disque entier $360^\\circ$. Le secteur représente $${fr(angles[i], 360)} = ${nb(p[i] / 100)}$ de l'effectif total.\n\n$${nb(p[i] / 100)} \\times ${N} = ${p[i] * N / 100}$ : l'effectif cherché est $${p[i] * N / 100}$.`
        });
      };
      const deuxSecteurs = () => {
        const t = pick(THEMES), p = parts(), angles = p.map((x) => x * 18 / 5), N = 20 * rnd(2, 15), i = rnd(0, 3), j = rnd(0, 3, [i]), e = p.map((x) => x * N / 100);
        return exo({
          title: 'Effectif lu sur un diagramme circulaire', skill: 'Utiliser la proportionnalité entre angles et effectifs',
          statement: `${t.q}. Voici les résultats :${disque(t.v, angles)}Le nombre ${de(t, i)} est $${e[i]}$. Quel est le nombre ${de(t, j)} ?`, answer: String(e[j]),
          hint1: 'L\'effectif total n\'est pas donné, mais les angles sont proportionnels aux effectifs.', hint2: `Un angle de $${angles[i]}^\\circ$ correspond à $${e[i]}$ ${t.u}. Fais un tableau de proportionnalité.`,
          solution: `Les effectifs sont proportionnels aux angles : $${angles[i]}^\\circ$ correspondent à $${e[i]}$ ${t.u}, et l'on cherche l'effectif qui correspond à $${angles[j]}^\\circ$.\n\n$${fr(`${e[i]} \\times ${angles[j]}`, angles[i])} = ${e[j]}$ : l'effectif cherché est $${e[j]}$.`
        });
      };
      return tire(tier, { 1: [() => enBarres('total'), () => secteur(false)], 2: [() => enBarres('frequence'), effectif, () => secteur(true)], 3: [moyenne, mediane], 4: [deuxSecteurs] });
    },

    // ------------------------------------------------------------------ Première, spécialité mathématiques
    complement_1A5(tier) {
      const pts = (liste) => liste.map(([x, y]) => dot(x, y, 4)).join('');
      const traits = (liste) => liste.map(([a, b, c, d]) => L(a, b, c, d, { w: 2.6 })).join('') + liste.map(([a, b, c, d]) => dot(a, b, 2.2, RED) + dot(c, d, 2.2, RED)).join('');
      const E = 15;
      /** Dessin d'une liste de points [colonne, ligne] comptés depuis le coin inférieur gauche */
      const grille = (f) => (n, x, y) => pts(f(n).map(([i, j]) => [x + E * i, y - E * j]));
      /** Motifs : u(n) = an² + bn + c ; dessin(n, x, y) part du coin inférieur gauche */
      const lineaires = () => {
        const b = rnd(3, 6), seuls = (e) => (e ? `, avec ${e === 1 ? 'un point isolé' : 'deux points isolés'} à côté` : '');
        return [
          ...suite(2, () => rnd(5, 7)).map((m) => ({ u: 'points', q: [0, 3, m], quoi: `une base de ${m} points et trois colonnes de même hauteur`, w: () => E * (m - 1), dessin: grille((n) => suite(m, (i) => [i, 0]).concat(suite(n, (j) => [0, 2, 4].map((i) => [i, j + 1])).flat())) })),
          { u: 'allumettes', q: [0, 3, 1], quoi: 'des carrés accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [x + 26 * i, y, x + 26 * i, y - 26]).concat(suite(n, (i) => [x + 26 * i, y, x + 26 * i + 26, y]), suite(n, (i) => [x + 26 * i, y - 26, x + 26 * i + 26, y - 26]))) },
          { u: 'allumettes', q: [0, 2, 1], quoi: 'des triangles accolés en ligne', w: (n) => 15 * (n + 1), dessin: (n, x, y) => { const S = suite(n + 2, (i) => [x + 15 * i, i % 2 ? y - 26 : y]); return traits(suite(n + 1, (i) => [...S[i], ...S[i + 1]]).concat(suite(n, (i) => [...S[i], ...S[i + 2]]))); } },
          { u: 'allumettes', q: [0, 5, 1], quoi: 'des hexagones accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n, (i) => { const g = x + 26 * i, d = g + 26, m = g + 13; return [[g, y - 7.5, g, y - 22.5], [g, y - 7.5, m, y], [m, y, d, y - 7.5], [g, y - 22.5, m, y - 30], [m, y - 30, d, y - 22.5]]; }).flat().concat([[x + 26 * n, y - 7.5, x + 26 * n, y - 22.5]])) },
          { u: 'points', q: [0, b, 1], quoi: `une étoile à ${b} branches autour d'un point central`, w: (n) => 2 * 13 * n, dessin: (n, x, y) => pts([[x + 13 * n, y - 13 * n]].concat(suite(b, (k) => suite(n, (i) => { const t = 2 * Math.PI * k / b; return [x + 13 * n + 13 * (i + 1) * Math.sin(t), y - 13 * n - 13 * (i + 1) * Math.cos(t)]; })).flat())) },
          { u: 'points', q: [0, 4, 0], quoi: 'le contour d\'un carré', w: (n) => E * n, dessin: (n, x, y) => pts(suite(n + 1, (i) => suite(n + 1, (j) => [i, j])).flat().filter(([i, j]) => i % n === 0 || j % n === 0).map(([i, j]) => [x + E * i, y - E * j])) },
          ...suite(4, () => { const p = rnd(2, 4), c = rnd(1, 3), e = rnd(0, 2); return { u: 'points', q: [0, p, p * c + e], quoi: `${['deux', 'trois', 'quatre'][p - 2]} rangées de points de même longueur${seuls(e)}`, w: (n) => E * (n + c - 1) + (e ? 24 : 0), dessin: grille((n) => suite(p, (j) => suite(n + c, (i) => [i, j])).flat().concat(suite(e, (j) => [n + c - 1 + 1.6, j]))) }; }),
          { u: 'points', q: [0, 2, 1], quoi: 'deux branches de même longueur, à angle droit', w: (n) => E * n, dessin: grille((n) => suite(n + 1, (i) => [i, 0]).concat(suite(n, (j) => [0, j + 1]))) },
          ...[rnd(3, 5)].map((m) => ({ u: 'points', q: [0, 2, m], quoi: `une base de ${m} points et deux colonnes de même hauteur`, w: () => E * (m - 1), dessin: grille((n) => suite(m, (i) => [i, 0]).concat(suite(n, (j) => [[0, j + 1], [m - 1, j + 1]]).flat())) })),
          { u: 'points', q: [0, 3, 0], quoi: 'le contour d\'un triangle', w: (n) => E * n, dessin: grille((n) => suite(n + 1, (i) => [i, 0]).concat(suite(n, (j) => [0, j + 1]), suite(n - 1, (i) => [i + 1, n - 1 - i]))) },
          { u: 'points', q: [0, 2, 6], quoi: 'le contour d\'un rectangle de trois points de haut', w: (n) => E * (n + 1), dessin: grille((n) => suite(n + 2, (i) => [[i, 0], [i, 2]]).flat().concat([[0, 1], [n + 1, 1]])) },
          { u: 'points', q: [0, 4, 4], quoi: 'le contour d\'un carré', w: (n) => E * (n + 1), dessin: grille((n) => suite(n + 2, (i) => suite(n + 2, (j) => [i, j])).flat().filter(([i, j]) => i % (n + 1) === 0 || j % (n + 1) === 0)) },
          { u: 'allumettes', q: [0, 5, 1], quoi: 'des maisons accolées en ligne, chacune formée d\'un carré et d\'un toit', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [x + 26 * i, y, x + 26 * i, y - 26]).concat(suite(n, (i) => { const g = x + 26 * i; return [[g, y, g + 26, y], [g, y - 26, g + 26, y - 26], [g, y - 26, g + 13, y - 46], [g + 13, y - 46, g + 26, y - 26]]; }).flat())) },
          { u: 'allumettes', q: [0, 5, 2], quoi: 'deux lignes de carrés, l\'une sur l\'autre', w: (n) => 24 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [0, 1].map((j) => [x + 24 * i, y - 24 * j, x + 24 * i, y - 24 * j - 24])).flat().concat(suite(n, (i) => [0, 1, 2].map((j) => [x + 24 * i, y - 24 * j, x + 24 * i + 24, y - 24 * j])).flat())) }
        ];
      };
      const quadratiques = [
        { u: 'points', q: [0.5, 0.5, 0], quoi: 'un triangle, avec une rangée de plus à chaque étape', w: (n) => E * (n - 1), dessin: (n, x, y) => pts(suite(n, (i) => suite(i + 1, (j) => [x + E * j, y - E * (n - 1 - i)])).flat()), pas: 'On ajoute une rangée, qui compte un point de plus que la précédente : l\'étape $n + 1$ a une rangée de $n + 1$ points de plus.', d: [1, 1] },
        ...suite(9, () => {
          // rectangle de n + a lignes et kn + b colonnes, avec e points isolés à droite
          const [a, k, b] = pick([[0, 1, 1], [0, 1, 2], [0, 1, 3], [1, 1, 1], [1, 1, 2], [1, 1, 3], [2, 1, 1], [2, 1, 2], [2, 1, 3], [0, 1, 4], [1, 1, 4], [0, 2, 0], [0, 2, 1], [1, 2, 0], [1, 2, 1], [2, 2, 0], [2, 2, 1]]), e = b > 2 || (k === 2 && b) ? 0 : rnd(0, 2), plus = (c, t) => (t ? `${c} + ${t}` : c), kn = k === 1 ? 'n' : '2n';
          const li = plus('n', a), co = plus(kn, b), carre = k === 1 && a === b, forme = carre ? 'un carré' : 'un rectangle', nom = `${forme} de points${e ? `, avec ${e === 1 ? 'un point isolé' : 'deux points isolés'} à côté` : ''}`;
          return {
            u: 'points', a, k, b, e, q: [k, b + a * k, a * b + e], d: [2 * k, k + b + a * k], quoi: `${nom} ; ${[1, 2, 3].map((n) => `${n + a} ${n + a > 1 ? 'lignes' : 'ligne'} et ${k * n + b} colonnes à l'étape ${n}`).join(', ')}`,
            w: (n) => E * (k * n + b - 1) + (e ? 24 : 0), dessin: grille((n) => suite(n + a, (j) => suite(k * n + b, (i) => [i, j])).flat().concat(suite(e, (j) => [k * n + b - 1 + 1.6, j]))),
            lignes: `L'étape $n$ est formée ${carre ? 'd\'un carré' : 'd\'un rectangle'} de $${li}$ lignes et $${co}$ colonnes${e ? `, et de $${e}$ ${e > 1 ? 'points isolés' : 'point isolé'}` : ''}`,
            produit: `${carre ? `(${li})^2` : `${a ? `(${li})` : 'n'}${b ? `(${co})` : ` \\times ${co}`}`}${e ? ` + ${e}` : ''}`,
            pas: `Pour passer de l'étape $n$ à l'étape $n + 1$, on ajoute ${k === 1 ? 'une colonne' : 'deux colonnes'} de $${li}$ points, puis une ligne de $${plus(kn, k + b)}$ points.`
          };
        })
      ];
      const de = (m) => (m.u === 'points' ? 'de points' : 'd\'allumettes'), combien = (m, n) => `${U(m, n)} ${U(m, n) > 1 ? m.u : 'point'}`;
      const U = (m, n) => m.q[0] * n * n + m.q[1] * n + m.q[2];
      const expr = (c) => G.formatPoly(c).replace(/x/g, 'n');
      /** Énoncé commun : figure des trois premières étapes */
      const pose = (m) => {
        const base = 92; let x = 24, body = '';
        [1, 2, 3].forEach((n) => { const w = Math.max(m.w(n), 48); body += m.dessin(n, x + (w - m.w(n)) / 2, base) + T(x + w / 2, base + 26, `Étape ${n}`, { s: 12.5 }); x += w + 34; });
        return `On construit un motif avec des ${m.u}. Voici les trois premières étapes ; la construction se poursuit de la même façon.${svg(x - 10, 128, `Motif formé ${de(m)} : ${m.quoi}. Étape 1 : ${combien(m, 1)} ; étape 2 : ${combien(m, 2)} ; étape 3 : ${combien(m, 3)}.`, body)}On note $u_n$ le nombre ${de(m)} de l'étape $n$, pour tout entier $n \\geqslant 1$.`;
      };
      const debut = (m) => `On compte $u_1 = ${U(m, 1)}$, $u_2 = ${U(m, 2)}$ et $u_3 = ${U(m, 3)}$.`;
      const terme = () => {
        const lin = Math.random() < 0.6, m = pick(lin ? lineaires() : quadratiques), k = lin ? rnd(5, 9) : rnd(4, 6);
        return exo({
          title: 'Suite issue d\'un motif : calculer un terme', skill: 'Modéliser un motif géométrique par une suite', statement: `${pose(m)}\n\nCalculer $u_{${k}}$.`, answer: String(U(m, k)),
          hint1: `Combien ${de(m)} ajoute-t-on pour passer d'une étape à la suivante ?`, hint2: `Continue les ajouts, étape après étape, jusqu'à l'étape $${k}$.`,
          solution: `${debut(m)}\n\n${lin ? `À chaque étape, on ajoute $${m.q[1]}$ ${m.u}. De l'étape $3$ à l'étape $${k}$, on fait $${k - 3}$ ajouts : $${U(m, 3)} + ${k - 3} \\times ${m.q[1]} = ${U(m, k)}$.`
            : `${m.pas}\n\n${suite(k - 3, (i) => `$${U(m, i + 3)} + ${U(m, i + 4) - U(m, i + 3)} = ${U(m, i + 4)}$ à l'étape $${i + 4}$`).join(', puis ')}.`}\n\nDonc $u_{${k}} = ${U(m, k)}$.`
        });
      };
      const raison = () => {
        const m = pick(lineaires());
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nLa suite $(u_n)$ vérifie une relation de récurrence de la forme $u_{n+1} = u_n + r$. Quelle est la valeur de $r$ ?`, answer: String(m.q[1]),
          hint1: 'Compare l\'étape $1$ et l\'étape $2$ : que faut-il ajouter ?', hint2: 'Vérifie que l\'ajout est le même entre l\'étape $2$ et l\'étape $3$.',
          solution: `${debut(m)}\n\n$${U(m, 2)} - ${U(m, 1)} = ${m.q[1]}$ et $${U(m, 3)} - ${U(m, 2)} = ${m.q[1]}$ : on ajoute toujours $${m.q[1]}$ ${m.u}.\n\nLa relation est $u_{n+1} = u_n + ${m.q[1]}$, donc $r = ${m.q[1]}$.`
        });
      };
      const ajout = () => {
        const m = pick(quadratiques), k = rnd(4, 12), a = U(m, k + 1) - U(m, k);
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nCombien de points faut-il ajouter pour passer de l'étape $${k}$ à l'étape $${k + 1}$ ?`, answer: String(a),
          hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Compte les ajouts entre les étapes dessinées, puis exprime-les en fonction du numéro de l\'étape.',
          solution: `${m.pas} On ajoute donc $${expr(m.d)}$ points.\n\nPour $n = ${k}$, on ajoute $${m.d[0] === 1 ? k : `${m.d[0]} \\times ${k}`} + ${m.d[1]} = ${a}$ points.`
        });
      };
      const recurrence = () => {
        const m = pick(quadratiques);
        if (Math.random() < 0.5) {
          const [x, y] = m.d;
          return exo({
            title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nPour tout entier $n \\geqslant 2$, on a $u_n = u_{n-1} + g(n)$. Exprimer $g(n)$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr([x, y - x]),
            hint1: 'Le nombre $g(n)$ est ce qu\'on ajoute pour obtenir l\'étape $n$ à partir de l\'étape précédente. Regarde où se placent les nouveaux points.', hint2: 'Exprime en fonction de $n$ le nombre de points ajoutés pour arriver à l\'étape $n$, puis contrôle avec $n = 2$.',
            solution: `${m.pas} On ajoute donc $${expr(m.d)}$ points.\n\nIci, on passe de l'étape $n - 1$ à l'étape $n$ : on remplace $n$ par $n - 1$, et $${x === 1 ? '' : x}(n - 1) + ${y} = ${expr([x, y - x])}$. Donc $u_n = u_{n-1} + ${expr([x, y - x])}$.\n\nContrôle avec la figure. ${debut(m)} De l'étape $1$ à l'étape $2$, on ajoute $${U(m, 2)} - ${U(m, 1)} = ${x + y}$ points, ce qui correspond à $n = 2$.`
          });
        }
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nPour tout entier $n \\geqslant 1$, on a $u_{n+1} = u_n + f(n)$. Exprimer $f(n)$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.d),
          hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Exprime en fonction de $n$ le nombre de points ajoutés pour passer de l\'étape $n$ à l\'étape $n + 1$, puis contrôle avec $n = 1$.',
          solution: `${m.pas}\n\nOn ajoute donc $${expr(m.d)}$ points : $u_{n+1} = u_n + ${expr(m.d)}$.\n\nContrôle avec la figure. ${debut(m)} De l'étape $1$ à l'étape $2$, on ajoute $${U(m, 2)} - ${U(m, 1)} = ${m.d[0] + m.d[1]}$ points, ce qui correspond à $n = 1$.`
        });
      };
      const explicite = () => {
        const quad = tier === 4, m = quad ? pick(quadratiques.slice(1)) : pick(lineaires()), r = m.q[1], reste = m.q[2];
        return exo({
          title: 'Suite issue d\'un motif : formule explicite', skill: 'Trouver une formule explicite à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nExprimer $u_n$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.q),
          hint1: quad ? `Combien l'étape $n$ a-t-elle de lignes ? Et de colonnes ?${m.e ? ' Compte à part ce qui est isolé.' : ''}` : `Combien ${de(m)} ajoute-t-on à chaque étape ? Ce nombre est le coefficient de $n$.`, hint2: 'Contrôle la formule avec les trois étapes dessinées.',
          solution: quad ? `${m.lignes} : $u_n = ${m.produit} = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $${3 + m.a} \\times ${3 * m.k + m.b}${m.e ? ` + ${m.e}` : ''} = ${U(m, 3)}$, ce qui correspond à l'étape $3$.`
            : `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}.\n\nDe l'étape $1$ à l'étape $n$, on fait $n - 1$ ajouts : $u_n = ${U(m, 1)} + ${r}(n - 1) = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $${r} \\times 3${reste ? ` + ${reste}` : ''} = ${U(m, 3)}$.`
        });
      };
      const plusGrande = () => {
        const m = pick(lineaires()), n = rnd(12, 40), r = m.q[1], c = m.q[2], N = U(m, n) + rnd(1, r - 1);
        return exo({
          title: 'Suite issue d\'un motif : plus grande étape', skill: 'Utiliser une formule explicite pour chercher un rang', statement: `${pose(m)}\n\nOn dispose de $${N}$ ${m.u}. Quel est le numéro de la plus grande étape que l'on peut construire ?`, answer: String(n),
          hint1: 'Exprime d\'abord $u_n$ en fonction de $n$.', hint2: `Cherche le plus grand entier $n$ tel que $u_n \\leqslant ${N}$.`,
          solution: `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}, donc $u_n = ${expr(m.q)}$.\n\nOn résout $${expr(m.q)} \\leqslant ${N}$, soit ${c ? `$${r}n \\leqslant ${N - c}$, c'est-à-dire ` : ''}$n \\leqslant \\dfrac{${N - c}}{${r}}$, et $\\dfrac{${N - c}}{${r}} ${10 * (N - c) % r ? '\\approx' : '='} ${nb(Math.round((N - c) / r * 10) / 10)}$.\n\nLe plus grand entier qui convient est $${n}$ : l'étape $${n}$ demande $${U(m, n)}$ ${m.u}, et l'étape $${n + 1}$ en demanderait $${U(m, n + 1)}$.`
        });
      };
      const PAIRES = [
        ['Dans une réunion, chaque personne serre une fois la main de chacune des autres.', 'poignées de main', 'personnes', 'personne', 'serre la main de'],
        ['Dans un tournoi, chaque équipe rencontre une fois chacune des autres.', 'matchs', 'équipes', 'équipe', 'rencontre'],
        ['Sur un archipel, une ligne de ferry relie directement chaque île à chacune des autres.', 'lignes', 'îles', 'île', 'est reliée à'],
        ['Dans un réseau, un câble relie directement chaque machine à chacune des autres.', 'câbles', 'machines', 'machine', 'est reliée à'],
        ['Dans un tournoi d\'échecs, chaque joueur affronte une fois chacun des autres.', 'parties', 'joueurs', 'joueur', 'affronte']
      ];
      const paires = () => {
        const [cadre, quoi, qui, un, fait] = pick(PAIRES), k = rnd(5, 15), masculin = un === 'joueur', p = k * (k - 1) / 2;
        const pas = `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, ${masculin ? 'il' : 'elle'} ${fait} chacun${masculin ? '' : 'e'} des $n$ autres : $p_{n+1} = p_n + n$, avec $p_1 = 0$.`;
        if (tier === 2) return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Établir une relation de récurrence par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCombien de ${quoi} y a-t-il de plus avec $${k + 1}$ ${qui} qu'avec $${k}$ ${qui} ?`, answer: String(k),
          hint1: `Imagine ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} qui arrive dans le groupe.`, hint2: `Compte seulement les ${quoi} qui concernent ${masculin ? 'ce nouveau' : 'cette nouvelle'} ${un}.`,
          solution: `${pas}\n\nIci, $n = ${k}$ : il y a $${k}$ ${quoi} de plus.`
        });
        if (tier === 4) return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Utiliser une formule explicite obtenue par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}. On compte en tout $${p}$ ${quoi}.\n\nCombien y a-t-il d${/^[éeî]/.test(qui) ? '\'' : 'e '}${qui} ?`, answer: String(k),
          hint1: `Avec combien d'autres ${qui} chaque ${un} est-${masculin ? 'il' : 'elle'} en relation ? Chaque paire est comptée une seule fois.`, hint2: 'Exprime $p_n$ en fonction de $n$, puis résous une équation du second degré, ou procède par essais.',
          solution: `Chaque ${un} est en relation avec $n - 1$ autres, et chaque paire est comptée deux fois : $p_n = \\dfrac{n(n - 1)}{2}$.\n\nOn cherche $n$ tel que $n(n - 1) = 2 \\times ${p} = ${2 * p}$. Or $${k} \\times ${k - 1} = ${2 * p}$, et $n^2 - n - ${2 * p} = 0$ a une seule solution positive.\n\nIl y a donc $${k}$ ${qui}.`
        });
        return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Calculer un terme d\'une suite définie par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCalculer $p_{${k}}$.`, answer: String(p),
          hint1: `Commence par de petits nombres : $2$ ${qui}, puis $3$ ${qui}…`, hint2: `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, il y a $n$ ${quoi} de plus.`,
          solution: `${pas}\n\nOn additionne les ajouts : $${suite(k - 1, (i) => i + 1).join(' + ')} = ${p}$.\n\nOn retrouve la formule explicite $p_n = \\dfrac{n(n - 1)}{2}$ : pour $n = ${k}$, $\\dfrac{${k} \\times ${k - 1}}{2} = ${p}$.`
        });
      };
      return tire(tier, { 1: [terme], 2: [raison, ajout, paires], 3: [recurrence, explicite, explicite, paires], 4: [explicite, plusGrande, plusGrande, paires] });
    },

    complement_1A3(tier) {
      const CONSIGNE = '\n\n*Écrire un intervalle ou une réunion d\'intervalles.*', INF = '+∞';
      const dessus = Math.random() < 0.5, mot = dessus ? 'au-dessus' : 'au-dessous', signe = dessus ? '>' : '<', nature = dessus ? 'strictement positive' : 'strictement négative';
      /** Intervalles ouverts, de bornes données : saisie et LaTeX */
      const brut = (I) => I.map(([a, b]) => `]${a};${b}[`).join('∪'), tex = (I) => I.map(([a, b]) => `]${String(a).replace('∞', '\\infty')} ; ${String(b).replace('∞', '\\infty')}[`).join(' \\cup ');
      const facteur = (r) => (r === 0 ? 'x' : `(x ${sg(-r)})`), produit = (a, ...r) => `${a === 1 ? '' : a === -1 ? '-' : a}${r.map(facteur).join('')}`;
      const question = `Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de la courbe $\\mathcal{C}_g$ ?${CONSIGNE}`;
      const pose = (f, g) => `On considère les fonctions $f$ et $g$ définies sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$ et $g(x) = ${G.formatPoly(g)}$. ${question}`;
      const plus = (u, v) => { const n = Math.max(u.length, v.length), z = (w) => suite(n - w.length, () => 0).concat(w); return z(u).map((c, i) => c + z(v)[i]); };
      const commun = {
        title: 'Position relative de deux courbes', skill: 'Étudier le signe de f(x) − g(x)', answerType: 'intervalle',
        hint1: 'La position relative des deux courbes est donnée par le signe de la différence $f(x) - g(x)$.'
      };
      const affine = () => {
        const a = pick([1, 2, -1, 3]), m = pick([1, 2, 3, 4, -1, -2, -3, -4]), r = rnd(-6, 6, [0]), g = [a, rnd(-5, 5), rnd(-6, 6)], d = [m, -m * r], f = plus(g, d);
        const droite = (m > 0) === dessus, I = [droite ? [r, INF] : ['-∞', r]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, g), answer: brut(I), hint2: 'Réduis la différence : les termes en $x^2$ s\'éliminent, et il reste une inéquation du premier degré.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)}$ : les termes en $x^2$ s'éliminent.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque $${G.formatPoly(d)} ${signe} 0$, soit $${G.formatPoly([m, 0])} ${signe} ${m * r}$, c'est-à-dire $x ${droite ? '>' : '<'} ${r}$${m < 0 ? ` (on divise par $${m}$, qui est strictement négatif : le sens de l'inégalité change)` : ''}.\n\nL'ensemble cherché est $${tex(I)}$. Les courbes se coupent au point d'abscisse $${r}$.`
        }));
      };
      const trinome = () => {
        const a = tier === 2 ? pick([1, -1]) : pick([1, -1, 2, -2]), r = rnd(-5, 2), s = r + rnd(2, 6), d = [a, -a * (r + s), a * r * s];
        let g; do { g = tier === 2 ? [0, rnd(-5, 5, [0]), rnd(-6, 6)] : [rnd(-3, 3, [0]), rnd(-5, 5), rnd(-6, 6)]; } while (g[0] + a === 0);
        const f = plus(g, d), dehors = (a > 0) === dessus, I = dehors ? [['-∞', r], [s, INF]] : [[r, s]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, tier === 2 ? g.slice(1) : g), answer: brut(I), hint2: 'La différence est un trinôme du second degré : cherche ses racines, puis applique la règle du signe.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)} = ${produit(a, r, s)}$ : ce trinôme a pour racines $${r}$ et $${s}$.\n\nLe coefficient de $x^2$ est ${a > 0 ? 'strictement positif' : 'strictement négatif'} : la différence est ${a > 0 ? 'strictement négative' : 'strictement positive'} entre les racines et ${a > 0 ? 'strictement positive' : 'strictement négative'} à l'extérieur.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque la différence est ${nature}, c'est-à-dire sur $${tex(I)}$.`
        }));
      };
      const cubique = () => {
        const p = rnd(-4, 3, [0]), q = rnd(p + 1, 5, [0]), d = [1, -(p + q), p * q, 0], g = [rnd(-2, 2), rnd(-4, 4), rnd(-5, 5)], f = plus(g, d), [a, b, c] = [0, p, q].sort((x, y) => x - y);
        const I = dessus ? [[a, b], [c, INF]] : [['-∞', a], [b, c]], P = [[a, b], [c, INF]], N = [['-∞', a], [b, c]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, G.formatPoly(g) === '0' ? [0] : g), answer: brut(I), hint2: 'Dans la différence, $x$ est en facteur. Factorise, puis dresse un tableau de signes.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)} = x(${G.formatPoly(d.slice(0, 3))})$.\n\nLe trinôme $${G.formatPoly(d.slice(0, 3))}$ a pour racines $${p}$ et $${q}$ : la différence est égale à $x${facteur(p)}${facteur(q)}$.\n\nUn tableau de signes montre qu'elle est strictement négative sur $${tex(N)}$ et strictement positive sur $${tex(P)}$.\n\nLa courbe $\\mathcal{C}_f$ est donc strictement ${mot} de $\\mathcal{C}_g$ sur $${tex(I)}$.`
        }));
      };
      const tangente = () => {
        const a = pick([-2, -1, 1, 2]), s = rnd(-4, 4, [a]), b = -s - 2 * a, c = rnd(-4, 4), e = rnd(-5, 5), f = [1, b, c, e], F = (x) => x ** 3 + b * x * x + c * x + e, m = 3 * a * a + 2 * b * a + c, t = [m, F(a) - m * a];
        const d = plus(f, t.map((x) => -x)), I = dessus ? (s < a ? [[s, a], [a, INF]] : [[s, INF]]) : (s < a ? [['-∞', s]] : [['-∞', a], [a, s]]);
        return exo({
          title: 'Position relative d\'une courbe et d\'une tangente', skill: 'Étudier la position d\'une courbe par rapport à une tangente', answerType: 'intervalle',
          statement: `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$, et la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $${a}$. Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de $\\mathcal{T}$ ?${CONSIGNE}`, answer: brut(I),
          hint1: 'Détermine l\'équation réduite de la tangente, puis étudie le signe de la différence entre $f(x)$ et l\'expression obtenue.', hint2: `La différence s'annule en $${a}$, et même deux fois : elle se factorise par $${facteur(a)}^2$.`,
          solution: `$f'(x) = ${G.formatPoly([3, 2 * b, c])}$, donc $f'(${a}) = ${m}$. De plus, $f(${a}) = ${F(a)}$.\n\nLa tangente a pour équation $y = ${G.formatPoly(t)}$.\n\nLa différence est $d(x) = f(x) - (${G.formatPoly(t)}) = ${G.formatPoly(d)} = ${facteur(a)}^2${facteur(s)}$ (on le vérifie en développant).\n\nOn a $${facteur(a)}^2 > 0$ pour $x \\neq ${a}$, donc $d(x)$ est du signe de $${G.formatPoly([1, -s])}$ et s'annule en $${a}$ et en $${s}$.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{T}$ sur $${tex(I)}$.`
        });
      };
      return tire(tier, { 1: [affine], 2: [trinome], 3: [trinome, cubique], 4: [tangente] });
    },

    complement_1S2(tier) {
      const X = pick(['le montant, en euros, d\'un achat dans une librairie', 'la durée, en minutes, d\'un trajet', 'la masse, en grammes, d\'une pomme', 'le nombre de points marqués en une partie']);
      const mu = rnd(24, 40) * (/masse/.test(X) ? 5 : 1), rac = pick([5, 10, 20]), n = rac * rac, sigma = pick([1, 1.5, 2, 2.5, 3, 4, 5]) * (/masse/.test(X) ? 5 : 1), e = G.roundNum(2 * sigma / rac, 6), N = pick([200, 500, 1000, 2000]);
      const pose = `Soit $X$ ${X}. Son espérance est $\\mu = ${nb(mu)}$ et son écart-type est $\\sigma = ${nb(sigma)}$.`;
      const calcul = `$\\dfrac{2\\sigma}{\\sqrt{n}} = \\dfrac{2 \\times ${nb(sigma)}}{\\sqrt{${n}}} = \\dfrac{${nb(2 * sigma)}}{${rac}} = ${nb(e)}$`;
      const ecart = () => exo({
        title: 'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$', skill: 'Comparer la moyenne d\'un échantillon à l\'espérance',
        statement: `${pose} On simule des échantillons de taille $n = ${n}$ de $X$.\n\nCalculer $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\n*Donner un nombre décimal.*`, answer: txt(e),
        hint1: 'Remplace $\\sigma$ et $n$ par leurs valeurs, en commençant par la racine carrée.', hint2: `Quel nombre positif a pour carré $${n}$ ?`,
        solution: `${calcul}.\n\nLa moyenne d'un échantillon de cette taille est le plus souvent à une distance d'au plus $${nb(e)}$ de l'espérance.`
      });
      const proportion = () => {
        const dehors = tier === 2;
        let c;
        do { c = Math.round(N * (0.94 + rnd(0, 25) / 1000)); } while (20 * c === 19 * N); // jamais 0,95, la valeur connue d'avance
        return exo({
          title: 'Proportion d\'échantillons proches de l\'espérance', skill: 'Interpréter une simulation de N échantillons',
          statement: `${pose} On simule $N = ${nb(N)}$ échantillons de taille $n = ${n}$ de $X$ et l'on calcule la moyenne $m$ de chacun. ${dehors ? `Pour $${N - c}$ échantillons, la moyenne $m$ est à une distance strictement supérieure à $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.` : `Pour $${nb(c)}$ d'entre eux, la moyenne $m$ est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.`}\n\nQuelle est la proportion d'échantillons pour lesquels $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ ?\n\n*Donner un nombre décimal.*`, answer: txt(c / N),
          hint1: 'On compte des échantillons : l\'effectif total est le nombre $N$ d\'échantillons, pas leur taille $n$.', hint2: dehors ? 'Cherche d\'abord combien d\'échantillons vérifient la condition.' : 'Une proportion est le quotient d\'un effectif par l\'effectif total.',
          solution: `${dehors ? `Le nombre d'échantillons qui vérifient la condition est $${nb(N)} - ${N - c} = ${nb(c)}$.\n\n` : ''}La proportion est $\\dfrac{${nb(c)}}{${nb(N)}} = ${nb(c / N)}$.\n\nElle est proche de $0{,}95$, comme c'est le cas en général pour ce type de simulation.`
        });
      };
      const bornes = () => exo({
        title: 'Moyenne d\'un échantillon : intervalle autour de l\'espérance', skill: 'Déterminer l\'intervalle des moyennes proches de l\'espérance', answerType: 'intervalle',
        statement: `${pose} On note $m$ la moyenne d'un échantillon de taille $n = ${n}$ de $X$.\n\nLa condition $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ signifie que $m$ appartient à un intervalle. Lequel ?\n\n*Écrire les bornes sous forme décimale.*`, answer: `[${txt(mu - e)};${txt(mu + e)}]`,
        hint1: 'L\'intervalle est centré en $\\mu$. Calcule d\'abord $\\dfrac{2\\sigma}{\\sqrt{n}}$.', hint2: 'La distance entre $m$ et $\\mu$ peut être égale à la valeur maximale : dans quel sens faut-il mettre les crochets ?',
        solution: `${calcul}.\n\nLa distance entre $m$ et $${nb(mu)}$ est au plus $${nb(e)}$ : $${nb(mu)} - ${nb(e)} = ${nb(mu - e)}$ et $${nb(mu)} + ${nb(e)} = ${nb(mu + e)}$.\n\nDonc $m \\in [${nb(mu - e)} ; ${nb(mu + e)}]$.`
      });
      const programme = () => {
        const k = 10, bons = rnd(6, 9), pas = e / 10, dedans = (i) => i < bons;
        const v = melange(suite(k, (i) => G.roundNum(mu + (i === k - 1 || Math.random() < 0.5 ? -1 : 1) * pas * (dedans(i) ? rnd(0, 9) : rnd(12, 19)), 4)));
        return exo({
          title: 'Lire un programme sur les moyennes d\'échantillons', skill: 'Lire un programme de simulation en Python',
          statement: `${pose} La liste \`moyennes\` contient les moyennes de $${k}$ échantillons de taille $n = ${n}$ de $X$.${code(['from math import sqrt', '', 'moyennes = [', `    ${v.slice(0, 4).join(', ')},`, `    ${v.slice(4, 8).join(', ')},`, `    ${v.slice(8).join(', ')}]`, `mu, sigma, n = ${mu}, ${sigma}, ${n}`, 'c = 0', 'for m in moyennes:', '    if abs(m - mu) <= 2 * sigma / sqrt(n):', '        c = c + 1', 'print(c / len(moyennes))'])}Quel nombre ce programme affiche-t-il ?`, answer: txt(bons / k),
          hint1: 'La variable `c` compte les moyennes qui vérifient la condition du test.', hint2: 'Calcule la valeur de `2 * sigma / sqrt(n)`, puis l\'intervalle dans lequel la moyenne doit se trouver.',
          solution: `${calcul} : le programme compte les moyennes comprises entre $${nb(mu - e)}$ et $${nb(mu + e)}$.\n\nCelles qui conviennent sont ${ligne(v.filter((x) => Math.abs(x - mu) <= e))} : il y en a $${bons}$.\n\nLe programme affiche la proportion $\\dfrac{${bons}}{${k}} = ${nb(bons / k)}$.`
        });
      };
      const completer = () => qcm({
        title: 'Compléter un programme sur les moyennes d\'échantillons', skill: 'Compléter un programme de simulation en Python',
        statement: `${pose} La fonction \`moyenne(n)\` simule un échantillon de taille \`n\` de $X$ et renvoie sa moyenne. On veut afficher la proportion d'échantillons de taille $${n}$ dont la moyenne est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.${code(['c = 0', `for j in range(${N}):`, `    m = moyenne(${n})`, '    if ___:', '        c = c + 1', `print(c / ${N})`])}Par quoi faut-il remplacer \`___\` ?`,
        options: [`\`abs(m - ${mu}) <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) >= 2 * ${sigma} / sqrt(${n})\``, `\`m - ${mu} <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) <= 2 * ${sigma} / ${n}\``],
        hint1: 'La distance entre deux nombres est la valeur absolue de leur différence.', hint2: 'Le compteur doit augmenter lorsque la moyenne est proche de l\'espérance, que ce soit au-dessus ou au-dessous.',
        solution: `La distance entre $m$ et $\\mu$ se calcule par \`abs(m - ${mu})\`. Elle doit être inférieure ou égale à $\\dfrac{2\\sigma}{\\sqrt{n}}$, qui s'écrit \`2 * ${sigma} / sqrt(${n})\`.\n\nSans la valeur absolue, on compterait aussi des moyennes beaucoup trop petites. Avec \`>=\`, on compterait les échantillons éloignés de l'espérance.`
      });
      const taille = () => {
        const k = rnd(4, 20), d = pick([0.1, 0.2, 0.5, 1]), s = G.roundNum(k * d / 2, 6);
        return exo({
          title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
          statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma = ${nb(s)}$. On simule des échantillons de taille $n$ de $X$.\n\nQuelle est la plus petite taille $n$ pour laquelle $\\dfrac{2\\sigma}{\\sqrt{n}} \\leqslant ${nb(d)}$ ?`, answer: String(k * k),
          hint1: 'Isole d\'abord $\\sqrt{n}$ dans l\'inéquation. Les deux membres sont strictement positifs.', hint2: 'Élève ensuite les deux membres au carré.',
          solution: `$\\dfrac{2 \\times ${nb(s)}}{\\sqrt{n}} \\leqslant ${nb(d)}$ équivaut à $\\sqrt{n} \\geqslant \\dfrac{${nb(2 * s)}}{${nb(d)}}$, soit $\\sqrt{n} \\geqslant ${k}$.\n\nCela équivaut à $n \\geqslant ${k}^2$. La plus petite taille est $${k}^2 = ${k * k}$.`
        });
      };
      const diviser = () => {
        const k = rnd(2, 6), n0 = pick([25, 50, 100, 200, 400]);
        return exo({
          title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
          statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma$. Pour des échantillons de taille $${n0}$, on calcule $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\nQuelle taille d'échantillon faut-il choisir pour que ce nombre soit $${k}$ fois plus petit ?`, answer: String(n0 * k * k),
          hint1: `Par combien faut-il multiplier $\\sqrt{n}$ pour que le quotient soit $${k}$ fois plus petit ?`, hint2: 'Si l\'on multiplie $n$ par un nombre $a$ strictement positif, $\\sqrt{n}$ est multiplié par $\\sqrt{a}$.',
          solution: `Il faut multiplier $\\sqrt{n}$ par $${k}$, donc multiplier $n$ par $${k}^2 = ${k * k}$.\n\n$${n0} \\times ${k * k} = ${n0 * k * k}$ : il faut des échantillons de taille $${nb(n0 * k * k)}$.`
        });
      };
      return tire(tier, { 1: [ecart, proportion], 2: [bornes, proportion], 3: [programme, completer], 4: [taille, diviser] });
    },

    // ------------------------------------------------------------------ Première, tronc commun
    complement_1TC1(tier) {
      const ordre = () => {
        const proche = (A, i) => G.roundNum(A * 10 ** i + pick([-3, -2, -1, 1, 2, 3]) * 10 ** (i - 2), 6), A = rnd(2, 6), B = rnd(2, 5), i = rnd(0, 3), j = rnd(1, 3), fois = Math.random() < 0.6;
        const [x, y, r] = fois ? [proche(A, i), proche(B, j), A * B * 10 ** (i + j)] : [proche(A * B, i + 1), proche(B, j - 1), A * 10 ** (i + 2 - j)];
        const [x0, y0] = fois ? [A * 10 ** i, B * 10 ** j] : [A * B * 10 ** (i + 1), B * 10 ** (j - 1)], op = fois ? '\\times' : '\\div';
        return qcm({
          title: 'Ordre de grandeur d\'un résultat', skill: 'Estimer un ordre de grandeur', statement: `Sans poser l'opération, quel est un ordre de grandeur de $${nb(x)} ${op} ${nb(y)}$ ?`,
          options: [r, r * 10, r / 10, r * 100].map((v) => `$${nb(v)}$`), hint1: 'Remplace chaque nombre par un nombre proche avec lequel on calcule de tête.', hint2: 'Garde un seul chiffre significatif dans chaque nombre, ou deux si le calcul reste simple, puis compte les zéros avec soin.',
          solution: `$${nb(x)}$ est proche de $${nb(x0)}$ et $${nb(y)}$ est proche de $${nb(y0)}$.\n\n$${nb(x0)} ${op} ${nb(y0)} = ${nb(r)}$ : c'est un ordre de grandeur du résultat.`
        });
      };
      /** Ligne brisée de sommets entiers : images et antécédents */
      const courbe = () => {
        let y = [rnd(1, 7)]; while (y.length < 9) { const v = y[y.length - 1] + pick([-2, -1, 1, 2]); if (v >= 0 && v <= 7) y.push(v); }
        const P = repere(0, 8, 0, 7, 26);
        return { y, fig: svg(P.w, P.h, `Courbe d'une fonction f définie sur [0 ; 8], formée de segments, dans un repère gradué de 1 en 1. Elle passe par les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + suite(8, (i) => L(P.X(i), P.Y(y[i]), P.X(i + 1), P.Y(y[i + 1]), { c: BLUE, w: 2.8 })).join('')) };
      };
      const image = () => {
        const { y, fig } = courbe(), a = rnd(1, 8);
        return exo({
          title: 'Lecture graphique d\'une image', skill: 'Lire une image sur une courbe', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${fig}Lire $f(${a})$.`, answer: String(y[a]),
          hint1: `Le nombre $${a}$ se place sur l'axe des abscisses, l'axe horizontal.`, hint2: 'Rejoins la courbe verticalement, puis lis la valeur sur l\'axe des ordonnées.',
          solution: `Le point de la courbe d'abscisse $${a}$ a pour ordonnée $${y[a]}$ : $f(${a}) = ${y[a]}$.`
        });
      };
      const antecedents = () => {
        let c, k, S;
        do { c = courbe(); k = rnd(1, 6); S = c.y.map((v, i) => (v === k ? i : i < 8 && (v - k) * (c.y[i + 1] - k) < 0 ? i + (k - v) / (c.y[i + 1] - v) : null)).filter((x) => x !== null); } while (S.length < 2);
        return exo({
          title: 'Lecture graphique : nombre de solutions d\'une équation', skill: 'Résoudre graphiquement une équation', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${c.fig}Combien l'équation $f(x) = ${k}$ a-t-elle de solutions ?`, answer: String(S.length),
          hint1: `On cherche les points de la courbe dont l'ordonnée est égale à $${k}$.`, hint2: `Imagine la droite horizontale d'équation $y = ${k}$ : combien de fois rencontre-t-elle la courbe ?`,
          solution: `La droite d'équation $y = ${k}$ coupe la courbe aux points d'abscisses ${ligne(S)}.\n\nL'équation $f(x) = ${k}$ a donc $${S.length}$ solutions.`
        });
      };
      const boite = () => {
        const [quoi, pas, dep, unite] = pick([['les notes d\'une classe à un contrôle', 1, 2, 'points'], ['les durées, en minutes, des trajets des employés d\'une entreprise', 5, 5, 'minutes'], ['les masses, en kilogrammes, des colis d\'une livraison', 1, 1, 'kilogrammes'], ['les âges des adhérents d\'un club', 5, 10, 'ans']]);
        const g = [0]; while (g.length < 5) g.push(g[g.length - 1] + rnd(1, 3)); const debut = rnd(0, 1), v = g.map((x) => dep + pas * (x + debut)), nom = ['minimum', 'premier quartile', 'médiane', 'troisième quartile', 'maximum'];
        const fin = debut + g[4] + 1, u = Math.min(24, 250 / fin), X = (x) => 26 + (x - dep) / pas * u, axe = 92, y = 42;
        let body = L(X(dep), axe, X(dep + pas * fin), axe, { w: 1.6 });
        for (let k = 0; k <= fin; k++) { const g = dep + pas * k, ecrit = g % (2 * pas) === 0; body += L(X(g), axe - (ecrit ? 6 : 4), X(g), axe + (ecrit ? 6 : 4), { w: ecrit ? 1.6 : 1.2 }) + (ecrit ? T(X(g), axe + 21, String(g), { s: 14, w: 500 }) : '') + L(X(g), 14, X(g), axe - 4, { c: SOFT, w: 0.4 }); }
        body += L(X(v[0]), y, X(v[1]), y) + L(X(v[3]), y, X(v[4]), y) + L(X(v[0]), y - 10, X(v[0]), y + 10) + L(X(v[4]), y - 10, X(v[4]), y + 10) + rect(X(v[1]), y - 18, X(v[3]) - X(v[1]), 36, BLUE, 0.25) + L(X(v[2]), y - 18, X(v[2]), y + 18, { c: RED, w: 3 });
        const intro = `Le diagramme en boîte (ou boîte à moustaches) ci-dessous résume ${quoi} (axe gradué de ${pas} en ${pas}) :${svg(26 + fin * u + 24, 120, `Diagramme en boîte sur un axe gradué de ${pas} en ${pas}. ${nom.map((x, i) => `${x} : ${v[i]}`).join(' ; ')}.`, body)}`;
        const commun = { title: 'Lire un diagramme en boîte', skill: 'Lire les indicateurs d\'une série sur un diagramme en boîte' };
        const lu = `On lit : ${nom.map((x, i) => `${x} $${v[i]}$`).join(', ')}.`;
        if (tier === 1) {
          const [q, r, h, s] = pick([['la médiane', v[2], 'La médiane est représentée par le trait placé à l\'intérieur de la boîte.', `La médiane est $${v[2]}$.`], ['le premier quartile', v[1], 'Les quartiles sont les deux bords de la boîte.', `Le bord gauche de la boîte donne le premier quartile : $${v[1]}$.`], ['le troisième quartile', v[3], 'Les quartiles sont les deux bords de la boîte.', `Le bord droit de la boîte donne le troisième quartile : $${v[3]}$.`], ['l\'étendue', v[4] - v[0], 'L\'étendue est la différence entre la plus grande valeur et la plus petite.', `L'étendue est $${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`]]);
          return exo(Object.assign({}, commun, { statement: `${intro}Quel${/^l[a']/.test(q) ? 'le' : ''} est ${q} de cette série ?`, answer: String(r), hint1: h, hint2: 'Descends verticalement jusqu\'à l\'axe et regarde bien sa graduation.', solution: `${lu}\n\n${s}` }));
        }
        if (Math.random() < 0.5) return exo(Object.assign({}, commun, {
          statement: `${intro}Quel est l'écart interquartile de cette série ?`, answer: String(v[3] - v[1]), hint1: 'L\'écart interquartile est la longueur de la boîte.', hint2: 'C\'est la différence entre le troisième et le premier quartile.',
          solution: `${lu}\n\nL'écart interquartile est $${v[3]} - ${v[1]} = ${v[3] - v[1]}$.`
        }));
        const k = rnd(1, 3), sup = Math.random() < 0.5, pc = sup ? 100 - 25 * k : 25 * k;
        return exo(Object.assign({}, commun, {
          statement: `${intro}Environ quel pourcentage des valeurs de la série sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$ ${unite} ?`, answer: String(pc), acceptedAnswers: [`${pc} %`], hint1: `À quel indicateur correspond la valeur $${v[k]}$ sur le diagramme ?`, hint2: 'Les quartiles et la médiane partagent la série rangée en quatre parties qui contiennent chacune environ un quart des valeurs.',
          solution: `La valeur $${v[k]}$ est ${['', 'le premier quartile', 'la médiane', 'le troisième quartile'][k]}.\n\nLes trois indicateurs partagent la série en quatre quarts : environ $${pc}\\,\\%$ des valeurs sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$.`
        }));
      };
      const droite = () => {
        const lue = tier === 2;
        const [n, d] = pick(lue ? [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2]] : [[2, 1], [3, 1], [4, 1], [5, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [3, 2], [-1, 2], [-3, 2]]);
        const p = lue ? rnd(-2, n > 2 ? 2 : 3) : rnd(-8, 9), f = (x) => n * x / d + p, eq = `${d === 1 ? G.formatCoef(n) : `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`}x${p ? ` ${sg(p)}` : ''}`, rep = `y=${d === 1 ? G.formatCoef(n) : `${n}/${d}`}x${p ? (p > 0 ? `+${p}` : p) : ''}`;
        const xa = lue ? 0 : d * rnd(-3, 2, [0]), xb = xa + d * (lue ? 1 : rnd(1, 3)), A = [xa, f(xa)], B = [xb, f(xb)];
        const pente = `$\\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${B[1]} - ${ent(A[1])}}{${B[0]} - ${ent(A[0])}} = ${B[0] - A[0] === 1 ? n : fr(B[1] - A[1], B[0] - A[0])}${B[0] - A[0] > 1 && (d === 1 || G.gcd(B[1] - A[1], B[0] - A[0]) > 1) ? ` = ${ff(n, d)}` : ''}$`;
        const CONS = '\n\n*Écrire l\'équation réduite sous la forme y = mx + p.*';
        if (lue) {
          const P = repere(-4, 4, -4, 5, 26), xs = suite(801, (i) => -4 + i / 100).filter((x) => f(x) >= -4 && f(x) <= 5), [a, b] = [xs[0], xs[xs.length - 1]];
          const fig = svg(P.w, P.h, `Droite d tracée dans un repère gradué de 1 en 1. Elle passe par les points A(${A.join(' ; ')}) et B(${B.join(' ; ')}).`, P.body + L(P.X(a), P.Y(f(a)), P.X(b), P.Y(f(b)), { c: BLUE, w: 2.6 }) + dot(P.X(A[0]), P.Y(A[1])) + dot(P.X(B[0]), P.Y(B[1])) + T(P.X(A[0]) + 12, P.Y(A[1]) + (n > 0 ? 15 : -6), 'A') + T(P.X(B[0]) + 12, P.Y(B[1]) + (n > 0 ? 15 : -6), 'B'));
          return exo({
            title: 'Équation d\'une droite', skill: 'Lire l\'équation réduite d\'une droite', answerType: 'equationDroite', statement: `Déterminer l'équation réduite de la droite $d$ qui passe par les points $A$ et $B$ :${fig}${CONS.trim()}`, answer: rep,
            hint1: 'L\'ordonnée à l\'origine se lit sur l\'axe vertical, là où la droite le coupe.', hint2: 'Le coefficient directeur est la variation de $y$ divisée par la variation de $x$ entre $A$ et $B$.',
            solution: `On lit $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. L'ordonnée à l'origine est $${p}$.\n\nLe coefficient directeur est ${pente}.\n\nL'équation réduite est $y = ${eq}$.`
          });
        }
        return exo({
          title: 'Équation d\'une droite', skill: 'Déterminer l\'équation réduite d\'une droite passant par deux points', answerType: 'equationDroite', statement: `Dans un repère, une droite passe par les points $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. Déterminer son équation réduite.${CONS}`, answer: rep,
          hint1: 'Commence par le coefficient directeur : variation des ordonnées divisée par variation des abscisses.', hint2: 'Remplace ensuite $x$ et $y$ par les coordonnées de $A$ pour trouver $p$.',
          solution: `Le coefficient directeur est ${pente}.\n\nLe point $A$ est sur la droite : $${A[1]} = ${ff(n, d)} \\times ${ent(A[0])} + p$, donc $p = ${A[1]} - ${ent(n * A[0] / d)} = ${p}$.\n\nL'équation réduite est $y = ${eq}$.`
        });
      };
      const isoler = () => {
        const f = (u, v) => `\\dfrac{${u}}{${v}}`, m = (...t) => t.join(' \\times ');
        const div = (l) => `On divise les deux membres par $${l}$.`, mul = (l, e) => `On multiplie les deux membres par $${l}$ : $${e}$.`;
        /** Une formule de chaque forme : [formule, lettre à isoler, étapes, bonne réponse, trois erreurs] */
        const produit = (Z, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${m(X, Y)}`, x, div(y), f(Z, y), f(y, Z), m(Z, y), `${Z} - ${y}`]; };
        const quotient = (Z, X, Y) => () => (Math.random() < 0.5
          ? [`${Z} = ${f(X, Y)}`, X, `On multiplie les deux membres par $${Y}$.`, m(Z, Y), f(Z, Y), f(Y, Z), `${Z} + ${Y}`]
          : [`${Z} = ${f(X, Y)}`, Y, `${mul(Y, `${m(Z, Y)} = ${X}`)} On divise ensuite par $${Z}$.`, f(X, Z), f(Z, X), m(Z, X), `${X} - ${Z}`]);
        const triple = (Z, ...T) => () => { const x = pick(T), [y, z] = T.filter((l) => l !== x), p = m(y, z); return [`${Z} = ${m(...T)}`, x, `${div(z)} On divise ensuite par $${y}$.`, f(Z, p), f(p, Z), m(Z, y, z), `${Z} - ${p}`]; };
        const reduit = (Z, X, Y, k) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${f(m(X, Y), k)}`, x, `${mul(k, `${m(k, Z)} = ${m(X, Y)}`)} On divise ensuite par $${y}$.`, f(m(k, Z), y), f(Z, m(k, y)), `${m(k, Z)} - ${y}`, f(m(Z, y), k)]; };
        const ecart = (Z, X, Y) => () => (Math.random() < 0.5
          ? [`${Z} = ${X} - ${Y}`, X, `On ajoute $${Y}$ aux deux membres.`, `${Z} + ${Y}`, `${Z} - ${Y}`, `${Y} - ${Z}`, m(Z, Y)]
          : [`${Z} = ${X} - ${Y}`, Y, `On ajoute $${Y}$ aux deux membres : $${Z} + ${Y} = ${X}$. On retire ensuite $${Z}$.`, `${X} - ${Z}`, `${Z} - ${X}`, `${Z} + ${X}`, f(X, Z)]);
        const affine = (Z, a, X, b) => () => { // Z = aX + b, a et b : lettres ou nombres
          const chiffre = (u) => /^\d/.test(u), v = pick([X, X, ...[a].filter((u) => !chiffre(u))]), y = v === X ? a : X;
          return !chiffre(b) && Math.random() < 0.25 ? [`${Z} = ${m(a, X)} + ${b}`, b, `On retire $${m(a, X)}$ aux deux membres.`, `${Z} - ${m(a, X)}`, `${Z} + ${m(a, X)}`, `${m(a, X)} - ${Z}`, f(Z, m(a, X))]
            : [`${Z} = ${m(a, X)} + ${b}`, v, `On retire $${b}$ aux deux membres : $${Z} - ${b} = ${m(a, X)}$. On divise ensuite par $${y}$.`, f(`${Z} - ${b}`, y), `${f(Z, y)} - ${b}`, f(`${Z} + ${b}`, y), m(y, `(${Z} - ${b})`)];
        };
        const reste = (Z, H, a, X) => () => { const [x, y] = pick([[a, X], [X, a]]); return [`${Z} = ${H} - ${m(a, X)}`, x, `On ajoute $${m(a, X)}$ aux deux membres et on retire $${Z}$ : $${m(a, X)} = ${H} - ${Z}$. On divise ensuite par $${y}$.`, f(`${H} - ${Z}`, y), f(`${Z} - ${H}`, y), f(`${H} + ${Z}`, y), `${H} - ${f(Z, y)}`]; };
        const pause = (Z, X, Y, b) => () => (Math.random() < 0.6
          ? [`${Z} = ${f(X, Y)} + ${b}`, X, `On retire $${b}$ aux deux membres : $${Z} - ${b} = ${f(X, Y)}$. On multiplie ensuite par $${Y}$.`, m(Y, `(${Z} - ${b})`), `${m(Y, Z)} - ${b}`, f(`${Z} - ${b}`, Y), m(Y, `(${Z} + ${b})`)]
          : [`${Z} = ${f(X, Y)} + ${b}`, Y, `On retire $${b}$ : $${Z} - ${b} = ${f(X, Y)}$. On multiplie par $${Y}$, puis on divise par $${Z} - ${b}$.`, f(X, `${Z} - ${b}`), f(`${Z} - ${b}`, X), `${f(X, Z)} - ${b}`, m(X, `(${Z} - ${b})`)]);
        const facteur = (Z, k, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${k} \\times (${X} + ${Y})`, x, `On divise les deux membres par $${k}$ : $${f(Z, k)} = ${X} + ${Y}$. On retire ensuite $${y}$.`, `${f(Z, k)} - ${y}`, f(`${Z} - ${y}`, k), `${f(Z, k)} + ${y}`, `${Z} - ${k} \\times ${y}`]; };
        const moyenne = (Z, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${f(`${X} + ${Y}`, 2)}`, x, `On multiplie les deux membres par $2$ : $2 \\times ${Z} = ${X} + ${Y}$. On retire ensuite $${y}$.`, `2 \\times ${Z} - ${y}`, `2 \\times (${Z} - ${y})`, `${f(Z, 2)} - ${y}`, `2 \\times ${Z} + ${y}`]; };
        const hausse = (Z, D, t) => () => (Math.random() < 0.5
          ? [`${Z} = ${D} \\times (1 + ${t})`, D, `On divise les deux membres par $1 + ${t}$.`, f(Z, `1 + ${t}`), `${Z} \\times (1 - ${t})`, `${Z} \\times (1 + ${t})`, `${Z} - ${t}`]
          : [`${Z} = ${D} \\times (1 + ${t})`, t, `On divise les deux membres par $${D}$ : $${f(Z, D)} = 1 + ${t}$. On retire ensuite $1$.`, `${f(Z, D)} - 1`, `${f(D, Z)} - 1`, `${f(Z, D)} + 1`, f(`${Z} - 1`, D)]);
        const nombre = (...l) => String(pick(l));
        const [cadre, tirage] = pick(tier === 2 ? [
          ['La distance $d$ parcourue à la vitesse $v$ pendant la durée $t$', produit('d', 'v', 't')],
          ['La vitesse moyenne $v$ d\'un trajet de longueur $d$ et de durée $t$', quotient('v', 'd', 't')],
          ['La tension $U$ aux bornes d\'une résistance $R$ traversée par un courant d\'intensité $I$', produit('U', 'R', 'I')],
          ['L\'énergie $E$ consommée par un appareil de puissance $P$ pendant la durée $t$', produit('E', 'P', 't')],
          ['La masse volumique $r$ d\'un objet de masse $m$ et de volume $V$', quotient('r', 'm', 'V')],
          ['Le débit $D$ d\'un robinet qui verse un volume $V$ pendant la durée $t$', quotient('D', 'V', 't')],
          ['La densité de population $D$ d\'une région de $N$ habitants et de superficie $S$', quotient('D', 'N', 'S')],
          ['Le prix $P$ de $n$ articles vendus $u$ euros chacun', produit('P', 'n', 'u')],
          ['La proportion $p$ d\'un groupe de $n$ personnes dans une population de $N$ personnes', quotient('p', 'n', 'N')],
          ['La valeur finale $F$ d\'une grandeur de valeur initiale $D$ et de coefficient multiplicateur $c$', produit('F', 'c', 'D')],
          ['Le coefficient multiplicateur $c$ d\'une grandeur qui passe de la valeur $D$ à la valeur $F$', quotient('c', 'F', 'D')],
          ['Le bénéfice $B$ d\'une entreprise dont la recette est $R$ et les coûts sont $C$', ecart('B', 'R', 'C')],
          ['La marge $M$ d\'un commerçant qui achète un objet au prix $A$ et le revend au prix $V$', ecart('M', 'V', 'A')],
          ['L\'aire $A$ d\'un triangle de base $b$ et de hauteur $h$', reduit('A', 'b', 'h', 2)],
          ['Le volume $V$ d\'un pavé droit de longueur $L$, de largeur $a$ et de hauteur $h$', triple('V', 'L', 'a', 'h')],
          ['Les intérêts simples $I$ d\'un capital $C$ placé au taux annuel $t$ pendant $n$ années', triple('I', 'C', 't', 'n')]
        ] : [
          ['Le périmètre $P$ d\'un rectangle de longueur $L$ et de largeur $a$', facteur('P', 2, 'L', 'a')],
          ['La vitesse $v$ d\'un mobile de vitesse initiale $u$ et d\'accélération $a$, après une durée $t$,', affine('v', 'a', 't', 'u')],
          ['Le coût $C$, en euros, de fabrication de $n$ objets', affine('C', nombre(2, 3, 4, 5, 6, 8), 'n', nombre(120, 150, 250, 400))],
          ['Le prix $P$, en euros, d\'une course en taxi de $d$ kilomètres', affine('P', nombre('1{,}5', '1{,}8', '2{,}2'), 'd', nombre(4, 5, 6))],
          ['La facture $F$ d\'électricité pour $n$ kilowattheures au prix unitaire $p$, avec un abonnement $b$,', affine('F', 'p', 'n', 'b')],
          ['La température $F$ en degrés Fahrenheit qui correspond à $C$ degrés Celsius', affine('F', '1{,}8', 'C', '32')],
          ['Le volume $V$ d\'une pyramide de hauteur $h$ dont la base a pour aire $B$', reduit('V', 'B', 'h', 3)],
          ['Le volume $V$ de carburant, en litres, consommé sur $d$ kilomètres par une voiture qui utilise $c$ litres aux $100$ km', reduit('V', 'c', 'd', 100)],
          ['Le volume $V$ d\'eau dans une citerne, qui contenait $C$ litres et qui se vide avec un débit $d$, après une durée $t$,', reste('V', 'C', 'd', 't')],
          ['La hauteur $h$ d\'une bougie de hauteur initiale $H$, qui diminue de $v$ centimètres par heure, après $t$ heures,', reste('h', 'H', 'v', 't')],
          ['La durée totale $T$ d\'un trajet de longueur $d$ fait à la vitesse $v$, avec une pause de durée $p$,', pause('T', 'd', 'v', 'p')],
          ['La moyenne $M$ de deux notes $a$ et $b$', moyenne('M', 'a', 'b')],
          ['La valeur finale $F$ d\'une grandeur de valeur initiale $D$ qui augmente au taux $t$, écrit en décimal,', hausse('F', 'D', 't')],
          ['Le prix $T$ d\'un article, taxe comprise, quand son prix sans taxe est $H$ et le taux de la taxe est $t$, écrit en décimal,', hausse('T', 'H', 't')]
        ]), [formule, x, etapes, ...reponses] = tirage();
        const lettres = [...new Set(formule.replace(/\\[a-z]+/g, ' ').match(/[A-Za-z]/g))].filter((l) => l !== x);
        return qcm({
          title: 'Isoler une variable dans une formule', skill: 'Exprimer une variable en fonction des autres', statement: `${cadre} ${/^Les /.test(cadre) ? 'sont donnés' : /^Le /.test(cadre) ? 'est donné' : 'est donnée'} par la formule $${formule}$.\n\nExprimer $${x}$ en fonction ${lettres.length > 1 ? 'des autres variables' : `de $${lettres[0]}$`}.`, options: reponses.map((r) => `$${x} = ${r}$`),
          hint1: `On traite la formule comme une équation d'inconnue $${x}$ : on fait la même opération sur les deux membres.`, hint2: 'Contrôle ensuite avec des valeurs simples que la formule de départ reste vraie.', solution: `${etapes}\n\nOn obtient $${x} = ${reponses[0]}$.`
        });
      };
      return tire(tier, { 1: [ordre, image, boite], 2: [antecedents, boite, droite, isoler], 3: [droite, isoler] });
    },

    complement_1TC2(tier) {
      const C = [
        { pop: 'des élèves d\'un lycée selon leur niveau et leur régime', g: ['Seconde', 'Première', 'Terminale'], gd: ['d\'élèves de Seconde', 'd\'élèves de Première', 'd\'élèves de Terminale'], gq: ['les élèves de Seconde', 'les élèves de Première', 'les élèves de Terminale'], s: ['Externes', 'Demi-pensionnaires'], sd: ['d\'externes', 'de demi-pensionnaires'], sq: ['les externes', 'les demi-pensionnaires'] },
        { pop: 'des voyages étudiés dans une enquête, selon le moyen de transport et le motif', g: ['Train', 'Avion', 'Voiture'], gd: ['de voyages en train', 'de voyages en avion', 'de voyages en voiture'], gq: ['les voyages en train', 'les voyages en avion', 'les voyages en voiture'], s: ['Loisirs', 'Travail'], sd: ['de voyages de loisirs', 'de voyages de travail'], sq: ['les voyages de loisirs', 'les voyages de travail'] },
        { pop: 'des adhérents d\'une association selon leur activité et leur âge', g: ['Théâtre', 'Danse', 'Musique'], gd: ['d\'adhérents au théâtre', 'd\'adhérents à la danse', 'd\'adhérents à la musique'], gq: ['les adhérents au théâtre', 'les adhérents à la danse', 'les adhérents à la musique'], s: ['Mineurs', 'Majeurs'], sd: ['de mineurs', 'de majeurs'], sq: ['les mineurs', 'les majeurs'] }
      ];
      /** Diagramme en barres groupées : trois catégories du premier caractère, deux du second */
      const croise = () => {
        const c = pick(C), pas = pick([2, 5, 10]), E = c.g.map(() => { const n = pick([5, 10, 10]), k = n === 5 ? rnd(1, 4) : rnd(2, 8); return [k * pas, (n - k) * pas]; });
        const A = axeEffectifs(Math.max(...E.flat()) + pas, pas, 332), y = A.bas + 44, body = A.body + c.g.map((g, i) => rect(56 + 94 * i, A.Y(E[i][0]), 34, A.bas - A.Y(E[i][0]), BLUE, 0.5) + rect(90 + 94 * i, A.Y(E[i][1]), 34, A.bas - A.Y(E[i][1]), RED, 0.15) + T(90 + 94 * i, A.bas + 16, g, { s: 12.5 })).join('')
          + rect(50, y - 11, 14, 14, BLUE, 0.5) + T(70, y, c.s[0], { a: 'start', s: 12.5, w: 500 }) + rect(170, y - 11, 14, 14, RED, 0.15) + T(190, y, c.s[1], { a: 'start', s: 12.5, w: 500 });
        return { c, E, intro: `Le diagramme ci-dessous donne la répartition ${c.pop}.${svg(340, y + 12, `Diagramme en barres croisant deux caractères. Axe des effectifs gradué de ${pas} en ${pas}. ${c.g.map((g, i) => `${g} : ${c.s[0]} ${E[i][0]}, ${c.s[1]} ${E[i][1]}`).join(' ; ')}.`, body)}` };
      };
      const lecture = () => {
        const { c, E, intro } = croise(), parGroupe = Math.random() < 0.5, i = rnd(0, 2), j = rnd(0, 1), termes = parGroupe ? E[i] : E.map((e) => e[j]);
        return exo({
          title: 'Diagramme croisant deux caractères : lire un effectif', skill: 'Lire un diagramme croisant deux caractères', statement: `${intro}Combien y a-t-il ${parGroupe ? c.gd[i] : c.sd[j]} en tout ?`, answer: String(total(termes)),
          hint1: 'La légende indique à quelle modalité correspond chacune des deux barres d\'un groupe.', hint2: parGroupe ? `Additionne les deux barres du groupe « ${c.g[i]} ».` : `Additionne les trois barres « ${c.s[j]} », une par groupe.`,
          solution: `On lit ${parGroupe ? `les deux barres du groupe « ${c.g[i]} »` : `les trois barres « ${c.s[j]} »`} et l'on additionne : $${termes.join(' + ')} = ${total(termes)}$.`
        });
      };
      const conditionnelle = () => {
        const { c, E, intro } = croise(), i = rnd(0, 2), j = rnd(0, 1), n = total(E[i]), pc = 100 * E[i][j] / n; if (n === 100 || 2 * E[i][j] === n) return conditionnelle();
        return exo({
          title: 'Diagramme croisant deux caractères : fréquence conditionnelle', skill: 'Calculer une fréquence conditionnelle à partir d\'un diagramme', statement: `${intro}Parmi ${c.gq[i]}, quel est le pourcentage ${c.sd[j]} ?`, answer: String(pc), acceptedAnswers: [`${pc} %`],
          hint1: `« Parmi ${c.gq[i]} » désigne la population de référence : seules les deux barres de ce groupe comptent.`, hint2: 'Divise l\'effectif concerné par l\'effectif du groupe, puis écris le résultat en pourcentage.',
          solution: `La population de référence a pour effectif $${E[i][0]} + ${E[i][1]} = ${n}$.\n\nDans ce groupe, la barre « ${c.s[j]} » donne $${E[i][j]}$.\n\n$${fr(E[i][j], n)} = ${nb(pc / 100)}$, soit $${pc}\\,\\%$.`
        });
      };
      const inverse = () => {
        const { c, E, intro } = croise(), i = rnd(0, 2), j = rnd(0, 1), t = E.map((e) => e[j]), n = total(t);
        return exo({
          title: 'Diagramme croisant deux caractères : fréquence conditionnelle', skill: 'Calculer une fréquence conditionnelle à partir d\'un diagramme', statement: `${intro}Parmi ${c.sq[j]}, quelle est la fréquence ${c.gd[i]} ?${IRR}`, answer: qa(E[i][j], n),
          hint1: `La population de référence est formée par ${c.sq[j]}, pris dans les trois groupes.`, hint2: `Le dénominateur est la somme des trois barres « ${c.s[j]} ».`,
          solution: `Les trois barres « ${c.s[j]} » donnent l'effectif de la population de référence : $${t.join(' + ')} = ${n}$.\n\nCelle du groupe « ${c.g[i]} » vaut $${E[i][j]}$. La fréquence est $${fr(E[i][j], n)}${G.gcd(E[i][j], n) > 1 ? ` = ${ff(E[i][j], n)}` : ''}$.`
        });
      };
      /** Nuage proche d'une droite, dans un repère de 0 à 8 et de 0 à 12 ; les points sont répartis de part et d'autre de la droite */
      const nuage = (a) => {
        const xs = [1, 2, 3, 4, 5, 6, 7]; let b, ys, e;
        do { b = a > 0 ? rnd(1, 3) : rnd(9, 11); ys = xs.map((x) => Math.round(a * x + b + pick([-0.8, 0, 0.8]))); e = ys.map((y, i) => y - a * xs[i] - b); } while (ys.some((y) => y < 0 || y > 12) || Math.abs(total(e)) > 1 || Math.abs(total(e.map((t, i) => t * (i - 3)))) > 3 || Math.min(...e) >= 0 || Math.max(...e) <= 0);
        const P = repere(0, 8, 0, 12, 22);
        return { xs, ys, b, P, points: xs.map((x, i) => dot(P.X(x), P.Y(ys[i]), 4, RED)).join(''), dits: xs.map((x, i) => `(${x} ; ${ys[i]})`).join(', ') };
      };
      const auJuge = () => {
        const a = pick([1, 0.5, -0.5, -1]), S = (n, m, p) => total(n.xs.map((x, i) => (n.ys[i] - m * x - p) ** 2));
        let n, autres;
        do { n = nuage(a); const y4 = a * 4 + n.b; autres = [[a, n.b + (a > 0 ? 5 : -5)], [-a, y4 + 4 * a], [2 * a, a > 0 ? n.b + 1 : n.b]]; } while (autres.some(([m, p]) => S(n, m, p) < 4 * S(n, a, n.b) + 4));
        return qcm({
          title: 'Ajustement affine au jugé : choisir une droite', skill: 'Choisir au jugé une droite d\'ajustement', statement: `Voici un nuage de points :${svg(n.P.w, n.P.h, `Nuage de points dans un repère gradué de 1 en 1 : ${n.dits}.`, n.P.body + n.points)}Laquelle de ces droites passe au plus près des points du nuage ?`,
          options: [[a, n.b], ...autres].map(([m, p]) => `$y = ${poly(m, p)}$`), hint1: 'Le nuage monte-t-il ou descend-il ? Le signe du coefficient directeur doit correspondre.', hint2: 'Pour chaque équation, calcule $y$ pour $x = 1$ et pour $x = 7$, puis compare avec les points du nuage.',
          solution: `Le nuage ${a > 0 ? 'monte' : 'descend'} : le coefficient directeur doit être ${a > 0 ? 'positif' : 'négatif'}.\n\nLa droite d'équation $y = ${poly(a, n.b)}$ donne $${nb(a + n.b)}$ pour $x = 1$ et $${nb(7 * a + n.b)}$ pour $x = 7$ ; les points du nuage ont pour ordonnées $${n.ys[0]}$ et $${n.ys[6]}$. Elle passe entre les points, au plus près.\n\nLes autres droites s'en éloignent nettement à une extrémité au moins.`
        });
      };
      const prevision = () => {
        const a = pick([1, 0.5, -0.5]), n = nuage(a), xa = pick([0, 2]), xb = pick([4, 6]), f = (x) => a * x + n.b, x = pick(a > 0 ? [9, 10, 11, 12, 13, 14] : [9, 10, 11, 12]);
        return exo({
          title: 'Ajustement affine au jugé : prévoir une valeur', skill: 'Utiliser une droite tracée au jugé pour faire une prévision',
          statement: `On a tracé au jugé une droite d'ajustement d'un nuage de points. Elle passe par $A(${xa} ; ${f(xa)})$ et $B(${xb} ; ${f(xb)})$ :${svg(n.P.w, n.P.h, `Nuage de points dans un repère gradué de 1 en 1 : ${n.dits}. Droite d'ajustement passant par A(${xa} ; ${f(xa)}) et B(${xb} ; ${f(xb)}).`, n.P.body + n.points + L(n.P.X(0), n.P.Y(f(0)), n.P.X(8), n.P.Y(f(8)), { c: BLUE, w: 2.4 }) + dot(n.P.X(xa), n.P.Y(f(xa)), 3.4) + dot(n.P.X(xb), n.P.Y(f(xb)), 3.4) + T(n.P.X(xa) + 9, n.P.Y(f(xa)) - 9, 'A') + T(n.P.X(xb) + 9, n.P.Y(f(xb)) - 9, 'B'))}À l'aide de cette droite, estimer $y$ pour $x = ${x}$.`, answer: txt(f(x)),
          hint1: 'La valeur demandée est hors de la figure : il faut l\'équation de la droite $(AB)$.', hint2: 'Calcule le coefficient directeur avec les coordonnées de $A$ et de $B$, puis l\'ordonnée à l\'origine.',
          solution: `Coefficient directeur : $\\dfrac{${f(xb)} - ${f(xa)}}{${xb} - ${xa}} = ${nb(a)}$.\n\n${xa ? `La droite passe par $A$ : $${f(xa)} = ${nb(a)} \\times ${xa} + b$, donc $b = ${n.b}$.` : `Le point $A$ est sur l'axe des ordonnées : l'ordonnée à l'origine est $${n.b}$.`} L'équation est $y = ${poly(a, n.b)}$.\n\nPour $x = ${x}$ : $${nb(a)} \\times ${x} + ${n.b} = ${nb(f(x))}$. C'est une extrapolation, à interpréter avec prudence.`
        });
      };
      return tire(tier, { 1: [lecture, auJuge], 2: [conditionnelle, prevision, mayerPoints], 3: [inverse, mayerEquation], 4: [mayerEstimation] });
    },

    complement_1TC3(tier) {
      const EXP = [['lancers d\'un dé équilibré', 'le résultat est $6$', 1 / 6], ['lancers d\'une pièce équilibrée', 'on obtient « pile »', 0.5], ['tirages dans une urne', 'la boule tirée est rouge', 0.3], ['tirs au but', 'le but est marqué', 0.75], ['passages à un carrefour', 'le feu est vert', 0.4]];
      const frequence = () => {
        const [quoi, ev, p] = pick(EXP), n = pick([50, 200, 500, 1000, 2000]), k = Math.round(n * p + (Math.random() - 0.5) * 2.4 * Math.sqrt(n * p * (1 - p))), retour = Math.random() < 0.4;
        const c = { title: 'Fréquence observée dans une simulation', skill: 'Calculer et utiliser une fréquence observée' };
        if (retour) return exo(Object.assign(c, {
          statement: `On simule $${nb(n)}$ ${quoi}. La fréquence observée de l'événement « ${ev} » est $${nb(k / n)}$.\n\nCombien de fois cet événement a-t-il été réalisé ?`, answer: String(k),
          hint1: 'La fréquence observée est le quotient du nombre de réalisations par le nombre d\'essais.', hint2: 'Multiplie la fréquence par le nombre d\'essais.', solution: `$${nb(k / n)} \\times ${nb(n)} = ${nb(k)}$ : l'événement a été réalisé $${nb(k)}$ fois.`
        }));
        return exo(Object.assign(c, {
          statement: `On simule $${nb(n)}$ ${quoi}. L'événement « ${ev} » est réalisé $${nb(k)}$ fois.\n\nQuelle est la fréquence observée de cet événement ?\n\n*Donner un nombre décimal.*`, answer: txt(k / n),
          hint1: 'La fréquence observée est comprise entre $0$ et $1$.', hint2: 'Divise le nombre de réalisations par le nombre d\'essais.', solution: `$f = \\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nUne autre simulation donnerait une fréquence un peu différente : c'est la fluctuation d'échantillonnage.`
        }));
      };
      const urne = () => {
        const M = pick([10, 20]), r = rnd(1, M - 1), n = pick([10000, 20000, 50000]), k = Math.round(n * r / M + (Math.random() - 0.5) * 2 * Math.sqrt(n * r / M * (1 - r / M))), c = pick(['rouge', 'bleue', 'verte']);
        return exo({
          title: 'Estimer une composition par la fréquence', skill: 'Utiliser la loi des grands nombres pour estimer une probabilité',
          statement: `Une urne contient $${M}$ boules indiscernables au toucher, de plusieurs couleurs. On tire une boule au hasard, on note sa couleur et on la remet dans l'urne. On répète l'expérience $${nb(n)}$ fois : une boule ${c} est obtenue $${nb(k)}$ fois.\n\nCombien l'urne contient-elle de boules ${c}s, selon toute vraisemblance ?`, answer: String(r),
          hint1: 'Le nombre de tirages est très grand : la fréquence observée est proche de la probabilité.', hint2: `Si l'urne contient $r$ boules ${c}s, la probabilité d'en tirer une est $\\dfrac{r}{${M}}$.`,
          solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nD'après la loi des grands nombres, elle est proche de la probabilité $\\dfrac{r}{${M}}$ de tirer une boule ${c}. On calcule $${M} \\times ${nb(k / n)} = ${nb(M * k / n)}$ : l'entier le plus proche est $${r}$.\n\nL'urne contient donc très vraisemblablement $${r}$ boule${r > 1 ? 's' : ''} ${c}${r > 1 ? 's' : ''}.`
        });
      };
      const interpreter = () => {
        const p = rnd(3, 17) / 20, F = [0.08, 0.021, 0.004, 0.0013].map((e, i) => G.roundNum(p + pick([-1, 1]) * e * (0.6 + 0.4 * Math.random()), i < 2 ? i + 2 : i + 2)), n = [100, 1000, 10000, 100000];
        F.forEach((f, i) => { F[i] = G.roundNum(f, i + 2); });
        return qcm({
          title: 'Interpréter les fréquences d\'une simulation', skill: 'Interpréter la fluctuation et la loi des grands nombres',
          statement: `On simule la même expérience aléatoire avec des nombres d'essais de plus en plus grands. Voici les fréquences observées d'un événement $A$ :\n\n| Nombre d'essais | ${n.map((x) => `$${nb(x)}$`).join(' | ')} |\n|:---:|:---:|:---:|:---:|:---:|\n| Fréquence de $A$ | ${F.map((f) => `$${nb(f)}$`).join(' | ')} |\n\nQuelle conclusion est correcte ?`,
          options: [`La probabilité de $A$ est sans doute voisine de $${nb(p)}$ ; les écarts entre les fréquences viennent de la fluctuation.`, 'La probabilité de $A$ change lorsque le nombre d\'essais augmente.', `La probabilité de $A$ est exactement égale à $${nb(F[3])}$, car le nombre d'essais est très grand.`, `La probabilité de $A$ est sans doute voisine de $${nb(F[0])}$ : la première simulation donne la valeur à retenir.`],
          hint1: 'Quand le nombre d\'essais est petit, la fréquence observée peut s\'éloigner nettement de la probabilité.', hint2: 'À quelle fréquence peut-on se fier le plus ? Donne-t-elle une valeur exacte ou une estimation ?',
          solution: `La probabilité de $A$ ne dépend pas du nombre d'essais. Ce sont les fréquences observées qui varient : c'est la fluctuation d'échantillonnage.\n\nD'après la loi des grands nombres, la fréquence obtenue avec $${nb(100000)}$ essais est, sauf exception, proche de la probabilité. Elle vaut $${nb(F[3])}$ : la probabilité est voisine de $${nb(p)}$.\n\nCe n'est qu'une estimation : une nouvelle simulation donnerait une fréquence légèrement différente.`
        });
      };
      const tailles = () => {
        const p = rnd(4, 16) / 20, serie = (e, d) => { let t; do { t = suite(6, () => G.roundNum(p + (Math.random() - 0.5) * 2 * e, d)); } while (Math.max(...t) - Math.min(...t) < e); return t; };
        const petite = serie(0.13, 2), grande = serie(0.02, 3), gA = Math.random() < 0.5, [A, B] = gA ? [grande, petite] : [petite, grande], [b, m] = gA ? ['A', 'B'] : ['B', 'A'], [n1, n2] = pick([[50, 2000], [40, 2500], [60, 3000]]);
        const et = (t) => `$${nb(Math.min(...t))}$ et $${nb(Math.max(...t))}$`;
        return qcm({
          title: 'Fluctuation et taille des échantillons', skill: 'Relier la fluctuation à la taille des échantillons',
          statement: `On simule six échantillons d'une même expérience et l'on relève la fréquence observée d'un événement dans chacun. On le fait une fois avec des échantillons de taille $${n1}$, une fois avec des échantillons de taille $${nb(n2)}$. Les deux séries ont été mélangées :\n\n- Série A : ${ligne(A)}\n- Série B : ${ligne(B)}\n\nQuelle série correspond aux échantillons de taille $${nb(n2)}$ ?`,
          options: [`La série ${b}, car ses fréquences sont moins dispersées.`, `La série ${m}, car ses fréquences sont plus dispersées.`, `La série ${m}, car elle contient la plus grande fréquence.`, 'On ne peut pas savoir : la fluctuation ne dépend pas de la taille des échantillons.'],
          hint1: 'Compare l\'étendue des deux séries de fréquences.', hint2: 'Comment évolue en général la fluctuation quand la taille des échantillons augmente ?',
          solution: `Les fréquences de la série A sont comprises entre ${et(A)} ; celles de la série B entre ${et(B)}.\n\nPlus les échantillons sont grands, plus la fluctuation est faible en général. La série ${b}, la moins dispersée, correspond donc aux échantillons de taille $${nb(n2)}$.`
        });
      };
      const utiliser = () => {
        const p = rnd(1, 12) / 100, n = 100000, k = Math.round(n * p + pick([-1, 1]) * rnd(5, 45)), m = rnd(2, 30) * 100, [q, d] = pick([['pièces', 'défectueuses'], ['graines', 'qui ne germent pas'], ['colis', 'livrés en retard']]);
        return exo({
          title: 'Utiliser une probabilité estimée par simulation', skill: 'Exploiter une estimation obtenue par simulation',
          statement: `Une simulation portant sur $${nb(n)}$ ${q} en donne $${nb(k)}$ ${d}. On arrondit la fréquence observée au centième pour estimer la probabilité.\n\nAvec cette estimation, combien de ${q} ${d} peut-on prévoir en moyenne sur $${nb(m)}$ ?`, answer: String(Math.round(m * p)),
          hint1: 'Calcule d\'abord la fréquence observée, arrondie au centième.', hint2: `Applique ensuite cette proportion aux $${nb(m)}$ ${q}.`,
          solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$, soit environ $${nb(p)}$.\n\n$${nb(p)} \\times ${nb(m)} = ${nb(m * p)}$ : on peut prévoir en moyenne $${nb(m * p)}$ ${q} ${d}.\n\nLe nombre réel sera sans doute un peu différent, à cause de la fluctuation.`
        });
      };
      return tire(tier, { 1: [frequence], 2: [urne, interpreter], 3: [tailles, utiliser] });
    },

    // ------------------------------------------------------------------ Première technologique
    complement_1T2(tier) {
      const POP = '`L.pop(i)` supprime l\'élément d\'indice `i` de la liste `L`', INS = '`L.insert(i, x)` insère la valeur `x` à l\'indice `i` et décale les éléments suivants', liste = (t) => `[${t.join(', ')}]`;
      const nombres = (n) => melange(suite(28, (i) => i + 2)).slice(0, n);
      const modifier = () => {
        const L0 = nombres(tier === 1 ? 5 : 6), L1 = [...L0], lignes = [`L = ${liste(L0)}`], etapes = [];
        const pop = () => { const i = rnd(0, L1.length - 3), v = L1[i]; L1.splice(i, 1); lignes.push(`L.pop(${i})`); etapes.push(`\`L.pop(${i})\` supprime $${v}$, l'élément d'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
        const inserer = (sauf) => { const i = rnd(0, L1.length - 2, [sauf]), v = rnd(31, 60); L1.splice(i, 0, v); lignes.push(`L.insert(${i}, ${v})`); etapes.push(`\`L.insert(${i}, ${v})\` place $${v}$ à l'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
        const deux = tier === 2, quoi = deux ? 'deux' : pick(['pop', 'insert']);
        const p = quoi === 'insert' ? -1 : pop(), i = quoi === 'pop' ? p : inserer(p);
        // deux modifications : l'élément affiché est placé entre les deux indices ; ailleurs, la suppression et l'insertion se compensent, et la liste de départ donnait déjà la réponse
        const j = !deux ? rnd(i, L1.length - 1, quoi === 'pop' ? [] : [i]) : p < i ? rnd(p, i - 1) : rnd(i + 1, p);
        return exo({
          title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
          statement: `En Python, ${quoi === 'pop' ? POP : quoi === 'insert' ? INS : `${POP} ; ${INS}`}.${code([...lignes, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(L1[j]),
          hint1: 'Écris la liste après chaque instruction. Les indices commencent à $0$.', hint2: 'Une suppression ou une insertion change l\'indice des éléments placés après.',
          solution: `${etapes.join('\n\n')}\n\nL'élément d'indice $${j}$ est alors $${L1[j]}$ : c'est le nombre affiché.`
        });
      };
      const filtrer = () => {
        const n = rnd(7, 8), s = rnd(8, 14); let L0; do { L0 = suite(n, () => rnd(2, 20)); } while (new Set(L0).size < 6 || L0.filter((x) => x >= s).length < 3 || L0.filter((x) => x >= s).length > n - 2);
        const M = L0.filter((x) => x >= s), i = rnd(0, 1), v = rnd(2, 20), M2 = [...M]; M2.splice(i, 0, v);
        // l'élément affiché change si l'on oublie la deuxième ligne, l'insertion, ou les deux
        const R = M2.map((x, k) => k).filter((k) => k > i && ![L0[k], L0[k - 1], M[k]].includes(M2[k]));
        if (!R.length) return filtrer();
        const j = pick(R);
        return exo({
          title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
          statement: `En Python, ${INS}.${code([`L = ${liste(L0)}`, `L = [x for x in L if x >= ${s}]`, `L.insert(${i}, ${v})`, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(M2[j]),
          hint1: `La deuxième ligne ne garde que les éléments supérieurs ou égaux à $${s}$ : les autres sont supprimés.`, hint2: 'Écris la liste après chaque ligne, puis compte les indices à partir de $0$.',
          solution: `La deuxième ligne donne \`${liste(M)}\`.\n\nL'insertion de $${v}$ à l'indice $${i}$ donne \`${liste(M2)}\`.\n\nL'élément d'indice $${j}$ est $${M2[j]}$ : c'est le nombre affiché.`
        });
      };
      const TAB = [['les élèves d\'un club selon leur classe (une ligne par classe : Seconde, puis Première)', 'leur activité (une colonne par activité : judo, danse, tennis)', ['de Seconde', 'de Première'], ['qui font du judo', 'qui font de la danse', 'qui font du tennis'], 'd\'élèves'], ['les ventes d\'un magasin selon le jour (une ligne par jour : samedi, puis dimanche)', 'le rayon (une colonne par rayon : livres, disques, jeux)', ['du samedi', 'du dimanche'], ['du rayon livres', 'du rayon disques', 'du rayon jeux'], 'de ventes']];
      const tableau = () => {
        const [a, b, l, c, n] = pick(TAB), M = suite(2, () => suite(3, () => rnd(4, 30))), parLigne = Math.random() < 0.5, i = rnd(0, 1), j = rnd(0, 2), t = parLigne ? M[i] : M.map((r) => r[j]);
        return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Lire un tableau croisé représenté par une liste de listes',
          statement: `Le tableau croisé \`T\` répartit ${a} et ${b}. L'écriture \`T[i][j]\` désigne la case de la ligne d'indice \`i\` et de la colonne d'indice \`j\`.${code([`T = [${M.map(liste).join(', ')}]`, 's = 0', ...(parLigne ? ['for j in range(3):', `    s = s + T[${i}][j]`] : ['for i in range(2):', `    s = s + T[i][${j}]`]), 'print(s)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(total(t)),
          hint1: 'Quel indice change dans la boucle : celui de la ligne ou celui de la colonne ?', hint2: 'Écris le tableau sur ton brouillon, une ligne sous l\'autre, et repère les cases parcourues.',
          solution: `L'indice de ${parLigne ? `ligne reste égal à $${i}$` : `colonne reste égal à $${j}$`} : le programme additionne les cases de cette ${parLigne ? 'ligne' : 'colonne'}.\n\n$${t.join(' + ')} = ${total(t)}$ : c'est le nombre total ${n} ${parLigne ? l[i] : c[j]}.`
        });
      };
      const deuxListes = () => {
        // listes de 0 et de 1 : chaque ligne du programme tient sur un écran de téléphone, et les deux valeurs d'une même personne sont l'une sous l'autre
        const n = rnd(8, 10), [qui, meme, mA, mB] = pick([['élèves', 'le même élève', ['Première', 'Seconde'], ['espagnol', 'anglais']], ['personnes', 'la même personne', ['adulte', 'jeune'], ['vélo', 'bus']], ['sacs', 'le même sac', ['grand', 'petit'], ['blanc', 'noir']]]);
        let a, b, u, v, c, d;
        do { a = suite(n, () => rnd(0, 1)); b = suite(n, () => rnd(0, 1)); u = rnd(0, 1); v = rnd(0, 1); c = a.filter((x, i) => x === u && b[i] === v).length; d = a.filter((x) => x === u).length; } while (c < 1 || c === d || d < 4 || d === n || (tier === 4 && ![4, 5, 8].includes(d)));
        const rangsD = suite(n).filter((i) => a[i] === u), rangs = rangsD.filter((i) => b[i] === v), dit = (m) => `$1$ signifie « ${m[1]} » et $0$ « ${m[0]} »`;
        const intro = `Les listes \`A\` et \`B\` décrivent $${n}$ ${qui} : les éléments de même indice concernent ${meme}. Dans \`A\`, ${dit(mA)}. Dans \`B\`, ${dit(mB)}.`, tete = [`A = ${liste(a)}`, `B = ${liste(b)}`];
        if (tier === 4) return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Calculer une fréquence conditionnelle en Python', statement: `${intro}${code([...tete, 'c = 0', 'd = 0', `for i in range(${n}):`, `    if A[i] == ${u}:`, '        d = d + 1', `        if B[i] == ${v}:`, '            c = c + 1', 'print(c / d)'])}Quel nombre ce programme affiche-t-il ?\n\n*Donner un nombre décimal.*`, answer: txt(c / d),
          hint1: 'Le programme a deux compteurs. Quelle condition fait augmenter chacun d\'eux ?', hint2: 'Le compteur `c` n\'augmente que si les deux conditions sont vraies, car le second test est à l\'intérieur du premier.',
          solution: `Le compteur \`d\` augmente quand \`A[i]\` vaut $${u}$ (« ${mA[u]} »), aux indices ${ligne(rangsD)} : $d = ${d}$.\n\nParmi ces indices, \`B[i]\` vaut $${v}$ (« ${mB[v]} ») pour ${ligne(rangs)} : $c = ${c}$.\n\nLe programme affiche $\\dfrac{${c}}{${d}} = ${nb(c / d)}$ : c'est la fréquence conditionnelle de « ${mB[v]} » parmi les ${qui} « ${mA[u]} ».`
        });
        return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Compter les individus qui vérifient deux critères', statement: `${intro}${code([...tete, 'c = 0', `for i in range(${n}):`, `    if A[i] == ${u} and B[i] == ${v}:`, '        c = c + 1', 'print(c)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(c),
          hint1: 'Le mot `and` signifie que les deux conditions doivent être vraies pour le même indice.', hint2: `Repère d'abord les indices où \`A\` contient $${u}$, puis regarde la liste \`B\` à ces indices.`,
          solution: `Le compteur augmente quand les deux conditions sont vraies pour le même indice.\n\nC'est le cas pour ${rangs.length > 1 ? 'les indices' : 'l\'indice'} ${ligne(rangs)} : le programme affiche $${c}$. C'est la case « ${mA[u]} » et « ${mB[v]} » du tableau croisé.`
        });
      };
      return tire(tier, { 1: [modifier], 2: [modifier, tableau], 3: [filtrer, deuxListes], 4: [deuxListes] });
    },

    complement_1T6(tier) {
      const ecart = () => {
        const a = pick([1.5, 2, 2.5, 3, -1.5, -2]), b = rnd(20, 40), x = rnd(2, 9), e = rnd(-4, 4, [0]), y = a * x + b + e;
        return exo({
          title: 'Écart entre un point et une droite d\'ajustement', skill: 'Calculer un écart à une droite d\'ajustement',
          statement: `Un nuage de points est ajusté par la droite d'équation $y = ${poly(a, b)}$. Le point $M(${x} ; ${nb(y)})$ appartient au nuage.\n\nCalculer l'écart au point $M$ : ordonnée du point moins valeur donnée par la droite.`, answer: txt(e),
          hint1: `Quelle valeur la droite donne-t-elle pour $x = ${x}$ ?`, hint2: 'L\'écart peut être négatif : il l\'est quand le point est au-dessous de la droite.',
          solution: `Pour $x = ${x}$, la droite donne $${nb(a)} \\times ${x} + ${b} = ${nb(a * x + b)}$.\n\nL'écart est $${nb(y)} - ${ent(a * x + b)} = ${e}$. Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite.`
        });
      };
      /** Quatre points, une ou deux droites ; écarts entiers */
      const carres = () => {
        const xs = [1, 2, 3, 4], nuage = (a, b) => xs.map((x) => a * x + b + pick([-2, -1, -1, 0, 0, 1, 1, 2]));
        const S = (ys, a, b) => { const v = xs.map((x) => a * x + b), e = ys.map((y, i) => y - v[i]); return { v, e, s: total(e.map((t) => t * t)) }; };
        const detail = (ys, r, nom) => `La droite ${nom ? `$${nom}$ ` : ''}donne ${ligne(r.v)}. Les écarts sont ${ys.map((y, i) => `$${y} - ${ent(r.v[i])} = ${r.e[i]}$`).join(', ')}.\n\nLa somme des carrés des écarts est $${r.e.map((t) => `${ent(t)}^2`).join(' + ')} = ${r.s}$`;
        const montre = (ys) => xs.map((x, i) => `$(${x} ; ${ys[i]})$`).join(', ').replace(/, ([^,]*)$/, ' et $1');
        return { nuage, S, detail, montre };
      };
      const sommeCarres = () => {
        const { nuage, S, detail, montre } = carres(), a = pick([1, 2, 3, -1, -2]), b = rnd(8, 15); let ys, r;
        do { ys = nuage(a, b); r = S(ys, a, b); } while (r.s < 3 || total(r.e.map(Math.abs)) === r.s || total(r.e) ** 2 === r.s || Math.min(...r.e) >= 0);
        return exo({
          title: 'Somme des carrés des écarts', skill: 'Appliquer le principe des moindres carrés',
          statement: `Un nuage est formé des points ${montre(ys)}. On l'ajuste par la droite d'équation $y = ${poly(a, b)}$.\n\nCalculer la somme des carrés des écarts entre les ordonnées des points et les valeurs données par la droite.`, answer: String(r.s),
          hint1: 'Pour chaque point, calcule l\'ordonnée observée moins la valeur donnée par la droite.', hint2: 'Élève chaque écart au carré avant d\'additionner : un carré n\'est jamais négatif.', solution: `${detail(ys, r)}.`
        });
      };
      const comparer = () => {
        const { nuage, S, detail, montre } = carres(); let a, b, a2, b2, ys, r1, r2;
        do { a = pick([1, 2, 3, -1, -2]); b = rnd(8, 14); ys = nuage(a, b); a2 = a + pick([-1, 1]); b2 = b + rnd(-3, 3); r1 = S(ys, a, b); r2 = S(ys, a2, b2); } while (r1.s === r2.s || r1.s < 1 || r2.s < 1 || r2.s > 40 || !a2);
        if (Math.random() < 0.5) [a, b, r1, a2, b2, r2] = [a2, b2, r2, a, b, r1];
        const un = r1.s < r2.s, m = un ? 'd_1' : 'd_2', p = un ? 'd_2' : 'd_1';
        return qcm({
          title: 'Comparer deux droites par les moindres carrés', skill: 'Appliquer le principe des moindres carrés',
          statement: `Un nuage est formé des points ${montre(ys)}. On hésite entre deux droites d'ajustement : $d_1$ d'équation $y = ${poly(a, b)}$ et $d_2$ d'équation $y = ${poly(a2, b2)}$. On note $S_1$ et $S_2$ les sommes des carrés des écarts correspondantes.\n\nLaquelle des deux droites ajuste le mieux le nuage, d'après le principe des moindres carrés ?`,
          options: [`$${m}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r2.s}$ et $S_2 = ${r1.s}$`, `$${m}$, car $S_1 = ${r1.s + 2}$ et $S_2 = ${r2.s + 3}$`],
          hint1: 'Pour chaque droite, calcule les quatre écarts, puis la somme de leurs carrés.', hint2: 'La meilleure droite est celle pour laquelle cette somme est la plus petite.',
          solution: `${detail(ys, r1, 'd_1')} : $S_1 = ${r1.s}$.\n\n${detail(ys, r2, 'd_2')} : $S_2 = ${r2.s}$.\n\nComme $${Math.min(r1.s, r2.s)} < ${Math.max(r1.s, r2.s)}$, la droite $${m}$ ajuste mieux le nuage que la droite $${p}$.`
        });
      };
      return tire(tier, { 1: [ecart], 2: [mayerPoints, sommeCarres], 3: [mayerEquation, sommeCarres], 4: [mayerEstimation, comparer] });
    },

    complement_1T7(tier) {
      const p = rnd(4, 16) / 20, INT = '$[p - 2s ; p + 2s]$', s = pick([0.02, 0.03, 0.04, 0.05, 0.015, 0.025]), a = G.roundNum(p - 2 * s, 4), b = G.roundNum(p + 2 * s, 4), N = pick([100, 200, 400, 500, 1000]);
      const calcul = `$p - 2s = ${nb(p)} - 2 \\times ${nb(s)} = ${nb(a)}$ et $p + 2s = ${nb(p)} + 2 \\times ${nb(s)} = ${nb(b)}$`;
      const lire = () => {
        const n = pick([25, 50, 80, 100, 150, 200]), M = pick([300, 400, 500, 1000, 2000]);
        const [q, r, h, sol] = pick([
          ['Combien d\'échantillons ce programme simule-t-il ?', M, 'Combien de fois la fonction `frequence` est-elle appelée ?', `La dernière ligne appelle la fonction \`frequence\` pour \`k\` allant de $0$ à $${M - 1}$, donc $${nb(M)}$ fois. Chaque appel simule un échantillon : il y en a $${nb(M)}$.`],
          ['Quelle est la taille de chaque échantillon simulé ?', n, 'Quelle valeur le paramètre `n` prend-il à chaque appel de la fonction ?', `Chaque appel est \`frequence(${n})\` : la boucle répète $${n}$ fois l'épreuve de Bernoulli. Les échantillons sont de taille $${n}$.`],
          ['Combien d\'épreuves de Bernoulli ce programme simule-t-il en tout ?', M * n, 'Combien d\'échantillons sont simulés, et combien d\'épreuves contient chacun d\'eux ?', `Le programme simule $${nb(M)}$ échantillons, qui comptent chacun $${n}$ épreuves : $${nb(M)} \\times ${n} = ${nb(M * n)}$.`]
        ]);
        return exo({
          title: 'Lire un programme qui simule des échantillons', skill: 'Lire un programme de simulation en Python',
          statement: `Voici un programme qui simule des échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$ :${code(['from random import random', '', 'def frequence(n):', '    c = 0', '    for i in range(n):', `        if random() < ${p}:`, '            c = c + 1', '    return c / n', '', `F = [frequence(${n})`, `     for k in range(${M})]`])}${q}`, answer: String(r),
          hint1: h, hint2: 'La liste `F` contient une fréquence par échantillon ; chaque fréquence est calculée par une boucle.', solution: sol
        });
      };
      const bornes = () => exo({
        title: 'Calculer l\'intervalle $[p - 2s ; p + 2s]$', skill: 'Étudier la fluctuation d\'échantillonnage', answerType: 'intervalle',
        statement: `On simule $N = ${nb(N)}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. L'écart type des fréquences obtenues est $s = ${nb(s)}$.\n\nCalculer l'intervalle ${INT}.\n\n*Écrire les bornes sous forme décimale.*`, answer: `[${txt(a)};${txt(b)}]`,
        hint1: 'L\'intervalle est centré en $p$. Commence par calculer $2s$.', hint2: 'Retire $2s$ à $p$ pour la première borne, ajoute $2s$ à $p$ pour la seconde.',
        solution: `${calcul}.\n\nL'intervalle est $[${nb(a)} ; ${nb(b)}]$. Il contient environ $95\\,\\%$ des fréquences simulées.`
      });
      const attendus = () => exo({
        title: 'Nombre d\'échantillons attendus dans $[p - 2s ; p + 2s]$', skill: 'Étudier la fluctuation d\'échantillonnage',
        statement: `On simule $N = ${nb(N)}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$ et l'on calcule la fréquence de succès de chacun. L'écart type de ces fréquences est $s = ${nb(s)}$.\n\nD'après le cours, environ combien d'échantillons ont une fréquence dans ${INT} ?`, answer: String(N * 0.95),
        hint1: 'Quel pourcentage des fréquences cet intervalle contient-il environ ?', hint2: 'Applique ce pourcentage au nombre d\'échantillons.',
        solution: `L'intervalle ${INT} contient environ $95\\,\\%$ des fréquences simulées.\n\n$0{,}95 \\times ${nb(N)} = ${nb(0.95 * N)}$ : environ $${nb(0.95 * N)}$ échantillons sont concernés.`
      });
      const compter = () => {
        const k = 10, bons = rnd(6, 9), v = melange(suite(k, (i) => G.roundNum(p + (Math.random() < 0.5 ? -1 : 1) * 2 * s * (i < bons ? rnd(0, 9) / 10 : rnd(12, 16) / 10), 3))), dans = v.filter((x) => x >= a && x <= b), prop = Math.random() < 0.5;
        return exo({
          title: 'Compter les fréquences dans $[p - 2s ; p + 2s]$', skill: 'Lire un programme qui compte des fréquences',
          statement: `On a simulé de nombreux échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. L'écart type des fréquences obtenues est $s = ${nb(s)}$. La liste \`F\` contient $${k}$ de ces fréquences.${code([`F = [${v.slice(0, 4).join(', ')},`, `     ${v.slice(4, 8).join(', ')},`, `     ${v.slice(8).join(', ')}]`, `p, s = ${p}, ${s}`, 'c = 0', 'for f in F:', '    if p - 2 * s <= f <= p + 2 * s:', '        c = c + 1', prop ? 'print(c / len(F))' : 'print(c)'])}Quel nombre ce programme affiche-t-il ?`, answer: txt(prop ? dans.length / k : dans.length),
          hint1: 'Calcule les deux bornes de l\'intervalle avant de lire la liste.', hint2: prop ? 'Le programme n\'affiche pas `c`, mais une proportion : regarde bien la dernière ligne.' : 'La variable `c` compte les fréquences situées entre les deux bornes.',
          solution: `${calcul}.\n\nLes fréquences situées dans l'intervalle sont ${ligne(dans)} : il y en a $${dans.length}$.\n\n${prop ? `Le programme affiche la proportion $\\dfrac{${dans.length}}{${k}} = ${nb(dans.length / k)}$.` : `Le programme affiche $${dans.length}$.`}`
        });
      };
      const repartition = () => {
        const S = pick([0.02, 0.03, 0.04]), M = pick([100, 200]), v = [-3, -2, -1, 0, 1, 2, 3].map((i) => G.roundNum(p + i * S * 0.9, 3)), f = M / 100;
        let eff, m, ec;
        do { eff = [rnd(1, 3), rnd(5, 8), rnd(20, 25), 0, rnd(20, 25), rnd(5, 8), rnd(1, 3)].map((x) => x * f); eff[3] = M - total(eff); m = total(eff.map((x, i) => x * v[i])) / M; ec = Math.sqrt(eff.reduce((t, x, i) => t + x * (v[i] - m) ** 2, 0) / M); } while (Math.abs(ec - S) > 0.0045);
        const dedans = M - eff[0] - eff[6], lo = G.roundNum(p - 2 * S, 4), hi = G.roundNum(p + 2 * S, 4), pc = 100 * dedans / M;
        return exo({
          title: 'Compter les fréquences dans $[p - 2s ; p + 2s]$', skill: 'Étudier la répartition de fréquences simulées',
          statement: `On simule $N = ${M}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. Les fréquences obtenues, dont l'écart type arrondi au centième est $s = ${nb(S)}$, sont regroupées dans ce tableau :\n\n| Fréquence | ${v.map((x) => `$${nb(x)}$`).join(' | ')} |\n|:---:|${':---:|'.repeat(7)}\n| Nombre d'échantillons | ${eff.map((x) => `$${x}$`).join(' | ')} |\n\nQuel est le pourcentage d'échantillons dont la fréquence appartient à ${INT} ?`, answer: txt(pc), acceptedAnswers: [`${txt(pc)} %`],
          hint1: 'Calcule les bornes de l\'intervalle, puis repère les colonnes du tableau qui conviennent.', hint2: 'Il est plus rapide de compter les échantillons situés hors de l\'intervalle.',
          solution: `$p - 2s = ${nb(p)} - 2 \\times ${nb(S)} = ${nb(lo)}$ et $p + 2s = ${nb(p)} + 2 \\times ${nb(S)} = ${nb(hi)}$.\n\nSeules les fréquences $${nb(v[0])}$ et $${nb(v[6])}$ sont hors de l'intervalle, soit $${eff[0]} + ${eff[6]} = ${eff[0] + eff[6]}$ échantillons.\n\nIl en reste $${M} - ${eff[0] + eff[6]} = ${dedans}$, soit $${fr(dedans, M)} = ${nb(pc / 100)}$, c'est-à-dire $${nb(pc)}\\,\\%$. C'est proche de $95\\,\\%$.`
        });
      };
      return tire(tier, { 1: [lire], 2: [bornes, attendus], 3: [compter], 4: [repartition] });
    },

    // ------------------------------------------------------------------ Terminale
    complement_TA7(tier) {
      const COUPLE_FRAC = '\n\n*Écrire un couple de fractions irréductibles, par exemple (1/3 ; 1/2).*';
      const f2 = (n, d) => { const s = ff(n, d); return `${fr(n, d)}${G.gcd(n, d) > 1 ? ` = ${s}` : ''}`; };
      const encadrer = () => {
        const a = rnd(0, 2), l = rnd(1, 3), b = a + l, k = rnd(1, 6), carre = Math.random() < 0.5, c = rnd(1, 5), D = (x) => (carre ? x * x : x) + c;
        const den = carre ? `x^2 + ${c}` : `x + ${c}`, fx = `\\dfrac{${k}}{${den}}`, bas = [k, D(b)], haut = [k, D(a)], t = ([n, d]) => ff(n, d);
        return exo({
          title: 'Encadrer une intégrale par comparaison', skill: 'Encadrer une intégrale à partir d\'un encadrement de la fonction',
          statement: `La fonction $f : x \\mapsto ${fx}$ est décroissante sur $[${a} ; ${b}]$. On note $I = \\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$.\n\nEn encadrant $f$ par son minimum et son maximum sur $[${a} ; ${b}]$, on obtient un encadrement $m' \\leqslant I \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(k * l, D(b))} ; ${qa(k * l, D(a))})`,
          hint1: `La fonction est décroissante : en quelle borne de l'intervalle atteint-elle son maximum ? son minimum ?`, hint2: 'N\'oublie pas de tenir compte de la longueur de l\'intervalle : l\'intégrale d\'une constante est l\'aire d\'un rectangle.',
          solution: `La fonction $f$ est décroissante sur $[${a} ; ${b}]$ : pour tout $x$ de cet intervalle, $f(${b}) \\leqslant f(x) \\leqslant f(${a})$, avec $f(${b}) = ${t(bas)}$ et $f(${a}) = ${t(haut)}$.\n\nPar croissance de l'intégrale, ${l > 1 ? `comme l'intervalle a pour longueur $${l}$, ` : `comme l'intervalle a pour longueur $1$, `}$${l} \\times ${t(bas)} \\leqslant I \\leqslant ${l} \\times ${t(haut)}$.\n\nDonc $${ff(k * l, D(b))} \\leqslant I \\leqslant ${ff(k * l, D(a))}$.`
        });
      };
      const variation = () => {
        const c = rnd(1, 6), g = pick([[`\\dfrac{x^n}{x + ${c}}`, `x + ${c} > 0`, 'x'], [`\\dfrac{x^n}{x^2 + ${c}}`, `x^2 + ${c} > 0`, 'x'], [`x^n e^{${c > 1 ? c : ''}x}`, `e^{${c > 1 ? c : ''}x} > 0`, 'x'], [`x^n e^{-${c > 1 ? c : ''}x}`, `e^{-${c > 1 ? c : ''}x} > 0`, 'x']]);
        const [A, B, dec, puiss, expr, pos] = pick([['0', '1', true, 'x', g[0], g[1]], ['1', String(rnd(2, 4)), false, 'x', g[0], g[1]], ['1', String(rnd(2, 4)), false, 'x', g[0], g[1]], ['1', 'e', true, '(\\ln x)', c > 1 ? `x^${c}(\\ln x)^n` : 'x(\\ln x)^n', c > 1 ? `x^${c} > 0` : 'x > 0']]);
        const base = puiss === 'x' ? 'x' : '\\ln x', op = dec ? '\\leqslant' : '\\geqslant', non = dec ? '\\geqslant' : '\\leqslant', [oui, faux] = dec ? ['décroissante', 'croissante'] : ['croissante', 'décroissante'];
        return qcm({
          title: 'Sens de variation d\'une suite d\'intégrales', skill: 'Comparer deux intégrales par comparaison de fonctions',
          statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_{${A}}^{${B}} ${expr}\\,dx$. Quel est le sens de variation de la suite $(I_n)$ ?`,
          options: [`Elle est ${oui}, car $${puiss}^{n+1} ${op} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${faux}, car $${puiss}^{n+1} ${non} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${dec ? 'croissante, car on intègre une fonction positive' : 'décroissante, car on intègre une fonction positive'}.`, 'On ne peut pas conclure sans calculer $I_n$ en fonction de $n$.'],
          hint1: `Compare les fonctions intégrées aux rangs $n$ et $n + 1$ sur $[${A} ; ${B}]$.`, hint2: `Sur cet intervalle, compare $${base}$ avec $1$, puis multiplie par une quantité positive.`,
          solution: `Sur $[${A} ; ${B}]$, on a $${dec ? `0 \\leqslant ${base} \\leqslant 1` : `${base} \\geqslant 1`}$. En multipliant par $${puiss}^n$, qui est positif, on obtient $${puiss}^{n+1} ${op} ${puiss}^n$.\n\nDe plus, $${pos}$ sur cet intervalle : l'inégalité est conservée pour les fonctions intégrées.\n\nPar croissance de l'intégrale, $I_{n+1} ${op} I_n$ : la suite est ${oui}. Il n'est pas nécessaire de calculer $I_n$.`
        });
      };
      const relation = () => {
        const a = rnd(2, 6), k = rnd(1, 9);
        return exo({
          title: 'Suite d\'intégrales : relation de récurrence', skill: 'Établir une relation de récurrence par linéarité',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nCalculer $I_{${k + 1}} + ${a}I_{${k}}$.${IRR}`, answer: qa(1, k + 1),
          hint1: 'Regroupe les deux intégrales en une seule, par linéarité.', hint2: `Au numérateur, mets $x^{${k}}$ en facteur : une simplification apparaît.`,
          solution: `Par linéarité, $I_{${k + 1}} + ${a}I_{${k}} = \\displaystyle\\int_0^1 \\dfrac{x^{${k + 1}} + ${a}x^{${k}}}{x + ${a}}\\,dx = \\int_0^1 \\dfrac{x^{${k}}(x + ${a})}{x + ${a}}\\,dx = \\int_0^1 x^{${k}}\\,dx$.\n\nOr $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\left[\\dfrac{x^{${k + 1}}}{${k + 1}}\\right]_0^1 = \\dfrac{1}{${k + 1}}$.\n\nLe même calcul donne, pour tout $n$, la relation $I_{n+1} + ${a}I_n = \\dfrac{1}{n + 1}$.`
        });
      };
      const encadrerSuite = () => {
        const a = rnd(1, 6), k = rnd(2, 9);
        return exo({
          title: 'Encadrer le terme d\'une suite d\'intégrales', skill: 'Encadrer une intégrale par comparaison de fonctions',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nEn encadrant $\\dfrac{1}{x + ${a}}$ par son minimum et son maximum sur $[0 ; 1]$, puis en multipliant par $x^{${k}}$, on obtient un encadrement $m' \\leqslant I_{${k}} \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(1, (a + 1) * (k + 1))} ; ${qa(1, a * (k + 1))})`,
          hint1: `Sur $[0 ; 1]$, entre quelles valeurs $x + ${a}$ est-il compris ? Passe ensuite à l'inverse.`, hint2: `Il reste à calculer l'intégrale de $x^{${k}}$ sur $[0 ; 1]$.`,
          solution: `Sur $[0 ; 1]$, $${a} \\leqslant x + ${a} \\leqslant ${a + 1}$, donc $\\dfrac{1}{${a + 1}} \\leqslant \\dfrac{1}{x + ${a}} \\leqslant ${ff(1, a)}$.\n\nOn multiplie par $x^{${k}}$, qui est positif, puis on intègre. Par croissance de l'intégrale : $\\dfrac{1}{${a + 1}} \\displaystyle\\int_0^1 x^{${k}}\\,dx \\leqslant I_{${k}} \\leqslant ${a > 1 ? `\\dfrac{1}{${a}} ` : ''}\\int_0^1 x^{${k}}\\,dx$, avec $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\dfrac{1}{${k + 1}}$.\n\nDonc $\\dfrac{1}{${(a + 1) * (k + 1)}} \\leqslant I_{${k}} \\leqslant \\dfrac{1}{${a * (k + 1)}}$.`
        });
      };
      const parParties = () => {
        const k = rnd(1, 6);
        if (Math.random() < 0.5) {
          const m = rnd(1, 5), xm = m > 1 ? `x^${m}` : 'x', F = `\\dfrac{x^${m + 1}}{${m + 1}}`;
          return exo({
            title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
            statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_1^e ${xm}(\\ln x)^n\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), m + 1),
            hint1: `Dérive la puissance du logarithme et prends une primitive de $${xm}$.`, hint2: `La dérivée de $(\\ln x)^{${k + 1}}$ se calcule avec la formule $(u^n)' = n\\,u'\\,u^{n-1}$.`,
            solution: `On pose $u'(x) = ${xm}$ et $v(x) = (\\ln x)^{${k + 1}}$, donc $u(x) = ${F}$ et $v'(x) = \\dfrac{${k + 1}}{x}${k > 1 ? `(\\ln x)^{${k}}` : '\\ln x'}$.\n\n$I_{${k + 1}} = \\left[${F}(\\ln x)^{${k + 1}}\\right]_1^e - \\displaystyle\\int_1^e ${F} \\times \\dfrac{${k + 1}}{x}(\\ln x)^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${m + 1}}{${m + 1}}$, car $\\ln e = 1$ et $\\ln 1 = 0$. Dans l'intégrale, $\\dfrac{x^${m + 1}}{x} = ${xm}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} - ${fr(k + 1, m + 1)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, m + 1) > 1 ? `-${fr(k + 1, m + 1)} = ` : ''}${ff(-(k + 1), m + 1)}$.`
          });
        }
        const a = rnd(2, 6);
        return exo({
          title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
          statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_0^1 x^n e^{${a}x}\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), a),
          hint1: 'Dérive la puissance de $x$ et prends une primitive de l\'exponentielle.', hint2: `Une primitive de $x \\mapsto e^{ax}$ est $x \\mapsto \\dfrac{e^{ax}}{a}$, pour $a$ non nul.`,
          solution: `On pose $u'(x) = e^{${a}x}$ et $v(x) = x^{${k + 1}}$, donc $u(x) = \\dfrac{e^{${a}x}}{${a}}$ et $v'(x) = ${k + 1}x^{${k}}$.\n\n$I_{${k + 1}} = \\left[\\dfrac{e^{${a}x}}{${a}}x^{${k + 1}}\\right]_0^1 - \\displaystyle\\int_0^1 \\dfrac{e^{${a}x}}{${a}} \\times ${k + 1}x^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${a}}{${a}}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} - ${fr(k + 1, a)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, a) > 1 ? `-${fr(k + 1, a)} = ` : ''}${ff(-(k + 1), a)}$.`
        });
      };
      const majoration = () => {
        const a = pick([1, 2, 4, 5]), p = pick([10, 20, 50, 100, 200, 500, 1000]), N = p / a;
        if (!Number.isInteger(N) || N < 3) return majoration();
        return exo({
          title: 'Majorer une suite d\'intégrales', skill: 'Majorer une intégrale et utiliser la majoration',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$. En minorant $x + ${a}$ par $${a}$ sur $[0 ; 1]$, on obtient une majoration $I_n \\leqslant M_n$, où $M_n$ s'exprime simplement en fonction de $n$.\n\nQuel est le plus petit entier $n$ tel que $M_n \\leqslant ${nb(1 / p)}$ ?`, answer: String(N - 1),
          hint1: `Majore $\\dfrac{x^n}{x + ${a}}$ par une fonction dont tu connais une primitive.`, hint2: 'Exprime $M_n$ en fonction de $n$, puis résous l\'inéquation en passant à l\'inverse : les deux membres sont strictement positifs.',
          solution: `Sur $[0 ; 1]$, $x + ${a} \\geqslant ${a}$, donc $\\dfrac{x^n}{x + ${a}} \\leqslant ${a > 1 ? `\\dfrac{x^n}{${a}}` : 'x^n'}$.\n\nPar croissance de l'intégrale, $I_n \\leqslant ${a > 1 ? `\\dfrac{1}{${a}}` : ''}\\displaystyle\\int_0^1 x^n\\,dx = ${a > 1 ? `\\dfrac{1}{${a}(n + 1)}` : '\\dfrac{1}{n + 1}'}$ : c'est $M_n$.\n\n$M_n \\leqslant ${nb(1 / p)}$ équivaut à $${a > 1 ? `${a}(n + 1)` : 'n + 1'} \\geqslant ${nb(p)}$, soit $n \\geqslant ${nb(N - 1)}$. Le plus petit entier est $${nb(N - 1)}$.`
        });
      };
      return tire(tier, { 2: [encadrer, variation], 3: [relation, encadrerSuite], 4: [parParties, majoration] });
    },

    complement_TX1(tier) {
      const P = (...c) => poly(...c).replace(/x/g, 'z'), M = (a) => (a === 0 ? 'z' : `(z ${sg(-a)})`), dans = (Q, z) => Q.reduce((s, c) => s * z + c, 0);
      /** « a + bi », avec les coefficients 1 et -1 abrégés */
      const im = (b) => (b === 1 ? 'i' : b === -1 ? '-i' : `${b}i`), alg = (a, b) => (b === 0 ? String(a) : a === 0 ? im(b) : `${a} ${b < 0 ? '-' : '+'} ${im(Math.abs(b))}`);
      const racine = () => {
        const a = rnd(-3, 3, [0]), p = rnd(-4, 4), q = rnd(1, 9), c = [1, p - a, q - a * p, -a * q], autres = melange([-3, -2, -1, 1, 2, 3].filter((x) => x !== a && dans(c, x) !== 0)).slice(0, 3);
        if (autres.length < 3) return racine();
        const terme = (k, e) => `${ent(a)}${e > 1 ? `^${e}` : ''}`;
        const lignes = [c[0], c[1], c[2]].map((k, i) => (k === 0 ? '' : `${i ? `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : `${Math.abs(k)} \\times `}` : ''}${terme(k, 3 - i)}`)).filter(Boolean).join(' ');
        return exo({
          title: 'Reconnaître une racine d\'un polynôme de degré 3', skill: 'Vérifier qu\'un nombre est racine d\'un polynôme',
          statement: `On considère le polynôme $P(z) = ${P(...c)}$.\n\nParmi les nombres ${ligne(melange([a, ...autres]))}, un seul est une racine de $P$. Lequel ?`, answer: String(a),
          hint1: 'Un nombre $a$ est une racine de $P$ lorsque $P(a) = 0$.', hint2: 'Remplace $z$ par chacun des nombres proposés, en mettant les nombres négatifs entre parenthèses.',
          solution: `$P(${a}) = ${lignes} ${sg(c[3])} = ${dans(c, a)}$ : $${a}$ est une racine de $P$.\n\nPour les autres nombres : ${autres.map((x) => `$P(${x}) = ${dans(c, x)}$`).join(' ; ')}.\n\nLe polynôme $P$ peut donc se factoriser par $${M(a)}$.`
        });
      };
      const cube = () => {
        const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), re = a ** 3 - 3 * a * b * b, i = 3 * a * a * b - b ** 3, bi = b === 1 ? 'i' : `(${im(b)})`, A = ent(a);
        return exo({
          title: 'Puissance d\'un complexe par la formule du binôme', skill: 'Appliquer la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `Développer $(${alg(a, b)})^3$ avec la formule du binôme de Newton. On écrit le résultat sous forme algébrique $x + iy$.\n\nDonner le couple $(x ; y)$.${COUPLE}`, answer: `(${re} ; ${i})`,
          hint1: 'Les coefficients se lisent dans le triangle de Pascal, sur la ligne de la puissance $3$.', hint2: 'Remplace ensuite $i^2$ et $i^3$ par leurs valeurs, puis regroupe les réels et les imaginaires purs.',
          solution: `$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, avec $a = ${a}$ et $b = ${im(b)}$.\n\nLes quatre termes sont $a^3 = ${a ** 3}$ ; $3a^2b = 3 \\times ${a * a} \\times ${bi} = ${im(3 * a * a * b)}$ ; $3ab^2 = 3 \\times ${A} \\times (${-b * b}) = ${-3 * a * b * b}$ ; $b^3 = ${im(-(b ** 3))}$.\n\nOn regroupe : $${a ** 3} ${sg(-3 * a * b * b)} = ${re}$ pour la partie réelle, et $${3 * a * a * b} ${sg(-(b ** 3))} = ${i}$ pour la partie imaginaire.\n\nDonc $(${alg(a, b)})^3 = ${alg(re, i)}$ : le couple est $(${re} ; ${i})$.`
        });
      };
      const quatre = () => {
        const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), t = [a ** 4, 4 * a ** 3 * b, -6 * a * a * b * b, -4 * a * b ** 3, b ** 4], re = t[0] + t[2] + t[4], i = t[1] + t[3];
        return exo({
          title: 'Puissance d\'un complexe par la formule du binôme', skill: 'Appliquer la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `Développer $(${alg(a, b)})^4$ avec la formule du binôme de Newton. On écrit le résultat sous forme algébrique $x + iy$.\n\nDonner le couple $(x ; y)$.${COUPLE}`, answer: `(${re} ; ${i})`,
          hint1: 'Écris la ligne du triangle de Pascal qui correspond à la puissance $4$.', hint2: 'Les puissances de $i$ sont périodiques : calcule $i^2$, $i^3$ et $i^4$ avant de regrouper.',
          solution: `$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$, avec $a = ${a}$ et $b = ${im(b)}$.\n\nLes cinq termes sont, dans l'ordre, $${t[0]}$ ; $${im(t[1])}$ ; $${t[2]}$ ; $${im(t[3])}$ ; $${t[4]}$.\n\nPartie réelle : $${t[0]} ${sg(t[2])} ${sg(t[4])} = ${re}$. Partie imaginaire : $${t[1]} ${sg(t[3])} = ${i}$.\n\nDonc $(${alg(a, b)})^4 = ${alg(re, i)}$ : le couple est $(${re} ; ${i})$.`
        });
      };
      const identification = (a, b, c) => `On développe : $${M(a)}(z^2 + bz + c) = z^3 + (b ${sg(-a)})z^2 + (c ${a === 1 ? '- b' : a === -1 ? '+ b' : `${sg(-a)}b`})z ${a === 1 ? '- c' : a === -1 ? '+ c' : `${sg(-a)}c`}$.\n\nPar identification, $b ${sg(-a)} = ${b - a}$, donc $b = ${b}$ ; puis $${Math.abs(a) === 1 ? (a === 1 ? '-c' : 'c') : `${-a}c`} = ${-a * c}$, donc $c = ${c}$.`;
      const factoriser = () => {
        const a = rnd(-4, 4, [0]), b = rnd(-5, 5), c = rnd(-6, 9, [0]), Q = [1, b - a, c - a * b, -a * c];
        return exo({
          title: 'Factoriser un polynôme de degré 3 par z − a', skill: 'Factoriser un polynôme dont on connaît une racine',
          statement: `On considère le polynôme $P(z) = ${P(...Q)}$. Le nombre $${a}$ est une racine de $P$.\n\nDéterminer les réels $b$ et $c$ tels que, pour tout complexe $z$, $P(z) = ${M(a)}(z^2 + bz + c)$. Donner le couple $(b ; c)$.${COUPLE}`, answer: `(${b} ; ${c})`,
          hint1: 'Développe le membre de droite et range les termes par puissances décroissantes de $z$.', hint2: 'Deux polynômes égaux pour tout $z$ ont les mêmes coefficients : compare d\'abord les termes en $z^2$, puis les constantes.',
          solution: `${identification(a, b, c)}\n\nContrôle avec le coefficient de $z$ : $${c} - ${ent(a)} \\times ${ent(b)} = ${c - a * b}$.\n\nLe polynôme se factorise donc en $${M(a)}(${P(1, b, c)})$ : le couple est $(${b} ; ${c})$.`
        });
      };
      const resoudre = () => {
        const a = rnd(-4, 4, [0]), p = rnd(-4, 4), q = rnd(1, 5), b = -2 * p, c = p * p + q * q, Q = [1, b - a, c - a * b, -a * c], D = b * b - 4 * c;
        return exo({
          title: 'Résoudre une équation de degré 3 dans ℂ', skill: 'Factoriser pour résoudre une équation dans $\\mathbb{C}$',
          statement: `On considère dans $\\mathbb{C}$ l'équation $${P(...Q)} = 0$, dont $${a}$ est une solution.\n\nUne seule de ses solutions a une partie imaginaire strictement positive. On l'écrit $x + iy$, avec $x$ et $y$ réels. Donner le couple $(x ; y)$.${COUPLE}`, answer: `(${p} ; ${q})`,
          hint1: `Factorise le premier membre par $${M(a)}$.`, hint2: 'Il reste une équation du second degré à coefficients réels : que donne le signe de son discriminant ?',
          solution: `On cherche $b$ et $c$ tels que le premier membre soit égal à $${M(a)}(z^2 + bz + c)$.\n\n${identification(a, b, c)}\n\nL'équation s'écrit $${M(a)}(${P(1, b, c)}) = 0$. Pour le second facteur, $\\Delta = ${ent(b)}^2 - 4 \\times ${c} = ${D}$ : les solutions sont $\\dfrac{${-b} \\pm i\\sqrt{${-D}}}{2}$, soit $${alg(p, q)}$ et $${alg(p, -q)}$.\n\nCelle dont la partie imaginaire est strictement positive est $${alg(p, q)}$ : le couple est $(${p} ; ${q})$.`
        });
      };
      const coefficient = () => {
        const n = rnd(4, 7), m = pick([2, 4].filter((x) => x < n - 1)), a = m === 2 ? pick([1, 3, 4, 5]) : pick([2, 3]), k = n - m, C = G.binomial ? G.binomial(n, k) : suite(m, (i) => (n - i) / (i + 1)).reduce((x, y) => x * y, 1), v = Math.round(C) * a ** m * (m === 2 ? -1 : 1), s = Math.random() < 0.5 ? 1 : -1;
        return exo({
          title: 'Coefficient dans un développement par le binôme', skill: 'Utiliser la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `On développe $(z ${s > 0 ? '+' : '-'} ${im(a)})^${n}$ avec la formule du binôme de Newton.\n\nQuel est le coefficient de $z^${k}$ ?`, answer: String(v),
          hint1: `Écris le terme général de la formule du binôme et cherche celui qui contient $z^${k}$.`, hint2: `Les exposants de $z$ et de l'autre terme ont pour somme $${n}$. Pense aux puissances de $i$.`,
          solution: `Le terme en $z^${k}$ est $\\dbinom{${n}}{${k}} z^${k} (${im(s * a)})^${m}$.\n\n$\\dbinom{${n}}{${k}} = ${Math.round(C)}$ et $(${im(s * a)})^${m} = ${a > 1 ? `${ent(s * a)}^${m} \\times i^${m} = ${a ** m} \\times ${m === 2 ? '(-1)' : '1'} = ` : ''}${a ** m * (m === 2 ? -1 : 1)}$.\n\nLe coefficient est $${Math.round(C)} \\times ${ent(a ** m * (m === 2 ? -1 : 1))} = ${v}$.`
        });
      };
      return tire(tier, { 1: [racine], 2: [cube], 3: [factoriser, quatre], 4: [resoudre, coefficient] });
    },

    complement_TX2(tier) {
      /** Fraction de π, en LaTeX et en texte */
      const piT = (n, d) => { const g = G.gcd(n, d), a = Math.abs(n / g), b = d / g, s = n < 0 ? '-' : ''; return n === 0 ? '0' : b === 1 ? `${s}${a === 1 ? '' : a}\\pi` : `${s}\\dfrac{${a === 1 ? '' : a}\\pi}{${b}}`; };
      const piA = (n, d) => { const g = G.gcd(n, d), a = Math.abs(n / g), b = d / g; return n === 0 ? '0' : `${n < 0 ? '-' : ''}${a === 1 ? '' : a}π${b === 1 ? '' : `/${b}`}`; };
      const OM = (n) => `Soit $\\omega = e^{\\frac{2i\\pi}{${n}}}$.`, cn = (k, u, v = 'x') => `\\${u}${k === 1 ? ` ${v}` : `(${k}${v})`}`;
      const polygone = () => {
        // Quatre questions : 0 compter les sommets, 1 rang du sommet M, 2 argument de M, 3 sommets d'un côté d'un axe
        const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), r = 84, c = 112, S = suite(n, (k) => [c + r * Math.cos(2 * Math.PI * k / n), c - r * Math.sin(2 * Math.PI * k / n)]);
        const Q = pick([0, 1, 1, 2, 2, 3]), marque = Q === 1 || Q === 2, m = rnd(1, n - 1, n % 2 === 0 ? [n / 2] : []), aM = 2 * Math.PI * m / n;
        const [quoi, axe, cote] = pick([['réelle', 'l\'axe des ordonnées', 1], ['réelle', 'l\'axe des ordonnées', -1], ['imaginaire', 'l\'axe des abscisses', 1], ['imaginaire', 'l\'axe des abscisses', -1]]), place = S.map(([x, y]) => Math.round(quoi === 'réelle' ? x - c : c - y)), nb = place.filter((v) => v * cote > 0).length, sur = place.filter((v) => v === 0).length;
        const fig = svg(224, 224, `Cercle trigonométrique et polygone régulier inscrit. Ses sommets correspondent aux angles, en degrés : ${suite(n, (k) => 360 * k / n).join(' ; ')}.${marque ? ` Le sommet M correspond à l'angle ${360 * m / n}°.` : ''}`,
          L(8, c, 216, c, { c: SOFT, w: 1 }) + L(c, 8, c, 216, { c: SOFT, w: 1 }) + `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${SOFT}" stroke-width="1.6"/>` + S.map(([x, y], k) => L(x, y, ...S[(k + 1) % n], { c: BLUE, w: 2.4 })).join('') + S.map(([x, y]) => dot(x, y, 4, RED)).join('') + T(c - 9, c + 15, 'O', { s: 13 }) + T(c + r + 11, c - 6, '1', { s: 13 }) + (marque ? T(c + (r + 15) * Math.cos(aM), c - (r + 15) * Math.sin(aM) + 5, 'M', { s: 14 }) : ''));
        const titre = { title: 'Racines de l\'unité et polygone régulier', skill: 'Interpréter géométriquement les racines $n$-ièmes de l\'unité' }, debut = `Les sommets du polygone régulier ci-dessous sont les images des solutions, dans $\\mathbb{C}$, de l'équation $z^{${n}} = 1$ :${fig}`, pas = `Deux sommets voisins sont séparés par un angle de $\\dfrac{2\\pi}{${n}}$`;
        if (Q === 1) return exo({
          ...titre, statement: `${debut}On pose $\\omega = e^{\\frac{2i\\pi}{${n}}}$. Le sommet $M$ est l'image de $\\omega^k$, avec $0 \\leqslant k < ${n}$. Quelle est la valeur de $k$ ?`, answer: String(m),
          hint1: 'Quel sommet est l\'image de $\\omega^0 = 1$ ? Quel sommet est l\'image de $\\omega$ ?', hint2: 'Pars du point d\'affixe $1$ et tourne dans le sens direct : chaque sommet suivant multiplie l\'affixe par $\\omega$.',
          solution: `${pas}. Multiplier par $\\omega$ fait donc passer d'un sommet au suivant, dans le sens direct.\n\nLe point d'affixe $1$ est l'image de $\\omega^0$. On atteint $M$ après $${m}$ ${m > 1 ? 'pas' : 'seul pas'} : $M$ est l'image de $\\omega^{${m}}$, donc $k = ${m}$.`
        });
        if (Q === 2) return exo({
          ...titre, statement: `${debut}Quel est l'argument de l'affixe du sommet $M$ qui appartient à $[0 ; 2\\pi[$ ?\n\n*Écrire une fraction de $\\pi$ simplifiée, par exemple 3π/7.*`, answer: piA(2 * m, n),
          hint1: 'Quel angle sépare deux sommets voisins, vus du centre $O$ ?', hint2: `Un tour complet mesure $2\\pi$ et contient $${n}$ angles égaux. Compte les pas du point d'affixe $1$ jusqu'à $M$, dans le sens direct.`,
          solution: `${pas}.\n\nDu point d'affixe $1$ jusqu'à $M$, dans le sens direct, on compte $${m}$ pas. L'argument cherché est $${m} \\times \\dfrac{2\\pi}{${n}} = ${piT(2 * m, n)}$.`
        });
        if (Q === 3) return exo({
          ...titre, statement: `${debut}Parmi ces solutions, combien ont une partie ${quoi} strictement ${cote > 0 ? 'positive' : 'négative'} ?`, answer: String(nb),
          hint1: `La partie ${quoi} d'un nombre complexe est l'${quoi === 'réelle' ? 'abscisse' : 'ordonnée'} de son image.`, hint2: `Regarde la position des sommets par rapport à ${axe}. Les points situés sur cet axe comptent-ils ?`,
          solution: `La partie ${quoi} est l'${quoi === 'réelle' ? 'abscisse' : 'ordonnée'} du point. Elle est strictement ${cote > 0 ? 'positive' : 'négative'} pour les sommets situés ${quoi === 'réelle' ? (cote > 0 ? 'à droite' : 'à gauche') : cote > 0 ? 'au-dessus' : 'au-dessous'} de ${axe}.\n\n${sur > 1 ? `$${sur}$ sommets sont sur cet axe : leur partie ${quoi} est nulle, on ne les compte pas.` : sur ? `Un sommet est sur cet axe : sa partie ${quoi} est nulle, on ne le compte pas.` : 'Aucun sommet n\'est sur cet axe.'}\n\nOn compte $${nb}$ ${nb > 1 ? 'sommets, donc' : 'sommet, donc'} $${nb}$ ${nb > 1 ? 'solutions' : 'solution'}.`
        });
        return exo({
          title: 'Racines de l\'unité et polygone régulier', skill: 'Interpréter géométriquement les racines $n$-ièmes de l\'unité',
          statement: `Les sommets du polygone régulier ci-dessous sont les images des solutions, dans $\\mathbb{C}$, de l'équation $z^n = 1$ :${fig}Quelle est la valeur de $n$ ?`, answer: String(n),
          hint1: 'Combien de solutions l\'équation $z^n = 1$ a-t-elle dans $\\mathbb{C}$ ?', hint2: 'Compte les sommets du polygone, sans oublier l\'image du nombre $1$.',
          solution: `L'équation $z^n = 1$ a exactement $n$ solutions dans $\\mathbb{C}$ : les racines $n$-ièmes de l'unité. Leurs images sont les sommets d'un polygone régulier à $n$ côtés.\n\nLa figure compte $${n}$ sommets, donc $n = ${n}$.`
        });
      };
      const nonReelles = () => {
        const n = rnd(5, 40), pair = n % 2 === 0, r = pair ? n - 2 : n - 1;
        return exo({
          title: 'Nombre de racines de l\'unité', skill: 'Connaître les racines $n$-ièmes de l\'unité',
          statement: `Combien l'équation $z^{${n}} = 1$ a-t-elle de solutions non réelles dans $\\mathbb{C}$ ?`, answer: String(r),
          hint1: `Compte d'abord toutes les solutions dans $\\mathbb{C}$, puis les solutions réelles.`, hint2: `Les solutions réelles sont à chercher parmi $1$ et $-1$ : l'exposant est ${pair ? 'pair' : 'impair'}.`,
          solution: `L'équation a $${n}$ solutions dans $\\mathbb{C}$, toutes de module $1$. Les seuls réels de module $1$ sont $1$ et $-1$.\n\n$1^{${n}} = 1$ et $(-1)^{${n}} = ${pair ? 1 : -1}$ : ${pair ? 'il y a deux solutions réelles, $1$ et $-1$' : 'la seule solution réelle est $1$'}.\n\n$${n} - ${pair ? 2 : 1} = ${r}$ : il y a $${r}$ solutions non réelles.`
        });
      };
      const somme0 = () => {
        const n = rnd(3, 12), c = rnd(-9, 9, [1, 0]), k = pick([1, 1, 2, 3]);
        const s = suite(n - 1, (i) => (i ? `\\omega^${i + 1 > 9 ? `{${i + 1}}` : i + 1}` : '\\omega')), mont = n <= 5 ? s.join(' + ') : `${s[0]} + ${s[1]} + \\dots + ${s[n - 2]}`, v = c - k;
        return exo({
          title: 'Somme des racines de l\'unité', skill: 'Utiliser la somme des racines $n$-ièmes de l\'unité',
          statement: `${OM(n)} Calculer $${c} + ${k === 1 ? mont : `${k}(${mont})`}$.`, answer: String(v),
          hint1: `Les nombres $1$, $\\omega$, $\\omega^2$… sont les racines $${n}$-ièmes de l'unité. Que vaut leur somme ?`, hint2: 'Le nombre $1$ ne figure pas dans la somme de l\'énoncé : isole la somme des autres racines.',
          solution: `Les racines $${n}$-ièmes de l'unité sont $1$ et les puissances de $\\omega$ de l'énoncé. Leur somme est nulle : $1 + ${mont} = 0$, donc $${mont} = -1$.\n\nLe nombre cherché est $${c} + ${k === 1 ? '' : `${k} \\times `}(-1) = ${v}$.`
        });
      };
      const argument = () => {
        const n = tier === 2 ? pick([5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20]) : rnd(7, 15), sup = tier === 3, k = sup ? rnd(Math.floor(n / 2) + 1, n - 1) : rnd(2, Math.floor((n - 1) / 2)), num = sup ? 2 * (k - n) : 2 * k;
        return exo({
          title: 'Argument d\'une racine de l\'unité', skill: 'Placer une racine $n$-ième de l\'unité sur le cercle trigonométrique',
          statement: `${OM(n)} Donner l'argument de $\\omega^{${k}}$ qui appartient à $${sup ? ']-\\pi ; \\pi]' : '[0 ; \\pi]'}$.\n\n*Écrire une fraction de $\\pi$ simplifiée, par exemple 3π/4.*`, answer: piA(num, n),
          hint1: 'Quand on élève un nombre complexe à une puissance entière, son argument est multiplié par l\'exposant.', hint2: sup ? 'Le résultat obtenu est trop grand : on peut retirer $2\\pi$ sans changer le nombre complexe.' : 'Simplifie la fraction obtenue.',
          solution: `$\\omega^{${k}} = e^{i\\frac{${2 * k}\\pi}{${n}}}$ : un argument est $${`\\dfrac{${2 * k}\\pi}{${n}}`}${G.gcd(2 * k, n) > 1 ? ` = ${piT(2 * k, n)}` : ''}$.\n\n${sup ? `Il est strictement supérieur à $\\pi$. On retire $2\\pi$ : $\\dfrac{${2 * k}\\pi}{${n}} - \\dfrac{${2 * n}\\pi}{${n}} = ${num % n === 0 || G.gcd(num, n) > 1 ? `-\\dfrac{${-num}\\pi}{${n}} = ` : ''}${piT(num, n)}$, qui appartient à $]-\\pi ; \\pi]$.` : 'Il appartient à $[0 ; \\pi]$.'}`
        });
      };
      const EU = { cos: '\\cos x = \\dfrac{e^{ix} + e^{-ix}}{2}', sin: '\\sin x = \\dfrac{e^{ix} - e^{-ix}}{2i}' };
      const FRACS = (n) => `\n\n*Écrire un ${n === 2 ? 'couple' : 'triplet'} de fractions irréductibles ou d'entiers, par exemple ${n === 2 ? '(1/3 ; -2)' : '(1/3 ; -2 ; 5/4)'}.*`;
      const lin2 = () => {
        const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 10]), p = rnd(1, 3), e = u === 'cos' ? 1 : -1, X = p === 1 ? 'x' : `${p}x`;
        return exo({
          title: 'Linéariser un carré de cosinus ou de sinus', skill: 'Linéariser avec les formules d\'Euler',
          statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^2${p === 1 ? ' x' : `(${p}x)`}$ : déterminer les réels $a$ et $b$ tels que, pour tout réel $x$, elle soit égale à $a + b\\cos(${2 * p}x)$.\n\nDonner le couple $(a ; b)$.${FRACS(2)}`, answer: `(${qa(m, 2)} ; ${qa(e * m, 2)})`,
          hint1: `Écris $${cn(p, u)}$ avec des exponentielles, puis développe le carré.`, hint2: `Regroupe ensuite $e^{${2 * p}ix}$ et $e^{-${2 * p}ix}$.${u === 'sin' ? ' Attention au carré de $2i$.' : ''}`,
          solution: `D'après la formule d'Euler, $\\${u}^2${p === 1 ? ' x' : `(${X})`} = \\left(\\dfrac{e^{${p === 1 ? '' : p}ix} ${e > 0 ? '+' : '-'} e^{-${p === 1 ? '' : p}ix}}{${e > 0 ? '2' : '2i'}}\\right)^2 = \\dfrac{e^{${2 * p}ix} ${e > 0 ? '+' : '-'} 2 + e^{-${2 * p}ix}}{${e > 0 ? 4 : -4}}$.\n\nOr $e^{${2 * p}ix} + e^{-${2 * p}ix} = 2\\cos(${2 * p}x)$, donc $\\${u}^2${p === 1 ? ' x' : `(${X})`} = \\dfrac{1 ${e > 0 ? '+' : '-'} \\cos(${2 * p}x)}{2}$.${m > 1 ? `\n\nOn multiplie par $${m}$ : on obtient $${ff(m, 2)} ${e > 0 ? '+' : '-'} ${m === 2 ? '' : ff(m, 2)}\\cos(${2 * p}x)$.` : ''}\n\nLe couple est $\\left(${ff(m, 2)} ; ${ff(e * m, 2)}\\right)$.`
        });
      };
      const lin3 = () => {
        const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 12]), e = u === 'cos' ? 1 : -1;
        const dev = e > 0 ? 'e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}' : 'e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}';
        return exo({
          title: 'Linéariser un cube de cosinus ou de sinus', skill: 'Linéariser avec les formules d\'Euler et le binôme de Newton',
          statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^3 x$ : déterminer les réels $a$ et $b$ tels que, pour tout réel $x$, elle soit égale à $a\\${u}(3x) + b\\${u} x$.\n\nDonner le couple $(a ; b)$.${FRACS(2)}`, answer: `(${qa(e * m, 4)} ; ${qa(3 * m, 4)})`,
          hint1: `Écris $\\${u} x$ avec des exponentielles, puis développe le cube avec la formule du binôme de Newton.`, hint2: `Regroupe les exponentielles deux par deux : celles d'exposants opposés donnent un ${u === 'cos' ? 'cosinus' : 'sinus'}.${u === 'sin' ? ' Attention au cube de $2i$.' : ''}`,
          solution: `D'après la formule d'Euler, $${EU[u]}$.\n\nLa formule du binôme donne $(e^{ix} ${e > 0 ? '+' : '-'} e^{-ix})^3 = ${dev}$.\n\n${e > 0 ? 'On regroupe : cette somme vaut $2\\cos(3x) + 6\\cos x$. On divise par $2^3 = 8$ : $\\cos^3 x = \\dfrac{1}{4}\\cos(3x) + \\dfrac{3}{4}\\cos x$.' : 'On regroupe : cette somme vaut $2i\\sin(3x) - 6i\\sin x$. On divise par $(2i)^3 = -8i$ : $\\sin^3 x = -\\dfrac{1}{4}\\sin(3x) + \\dfrac{3}{4}\\sin x$.'}${m > 1 ? `\n\nOn multiplie les deux coefficients par $${m}$.` : ''}\n\nLe couple est $\\left(${ff(e * m, 4)} ; ${ff(3 * m, 4)}\\right)$.`
        });
      };
      const lin4 = () => {
        const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 16]), e = u === 'cos' ? 1 : -1, s = e > 0 ? '+' : '-';
        return exo({
          title: 'Linéariser une puissance quatrième', skill: 'Linéariser avec les formules d\'Euler et le binôme de Newton',
          statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^4 x$ : déterminer les réels $a$, $b$ et $c$ tels que, pour tout réel $x$, elle soit égale à $a\\cos(4x) + b\\cos(2x) + c$.\n\nDonner le triplet $(a ; b ; c)$.${FRACS(3)}`, answer: `(${qa(m, 8)} ; ${qa(e * m, 2)} ; ${qa(3 * m, 8)})`,
          hint1: `Écris $\\${u} x$ avec des exponentielles, puis développe la puissance quatrième avec le triangle de Pascal.`, hint2: 'Regroupe les exponentielles d\'exposants opposés. Le terme du milieu est une constante.',
          solution: `D'après la formule d'Euler, $${EU[u]}$, et ${e > 0 ? '$2^4 = 16$' : '$(2i)^4 = 16$'}.\n\nLa formule du binôme donne $(e^{ix} ${s} e^{-ix})^4 = e^{4ix} ${s} 4e^{2ix} + 6 ${s} 4e^{-2ix} + e^{-4ix}$.\n\nOn regroupe : cette somme vaut $2\\cos(4x) ${s} 8\\cos(2x) + 6$. On divise par $16$ : $\\${u}^4 x = \\dfrac{1}{8}\\cos(4x) ${s} \\dfrac{1}{2}\\cos(2x) + \\dfrac{3}{8}$.${m > 1 ? `\n\nOn multiplie les trois coefficients par $${m}$.` : ''}\n\nLe triplet est $\\left(${ff(m, 8)} ; ${ff(e * m, 2)} ; ${ff(3 * m, 8)}\\right)$.`
        });
      };
      const communes = () => {
        const g = rnd(2, 6), [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7]]), a = g * p, b = g * q;
        return exo({
          title: 'Racines de l\'unité communes à deux équations', skill: 'Relier racines de l\'unité et diviseurs',
          statement: `Combien de nombres complexes sont solutions à la fois de $z^{${a}} = 1$ et de $z^{${b}} = 1$ ?`, answer: String(g),
          hint1: `Écris une solution de la première équation sous la forme $e^{\\frac{2ik\\pi}{${a}}}$. À quelle condition sur $k$ est-elle solution de la seconde ?`, hint2: `Le plus grand diviseur commun à $${a}$ et $${b}$ joue un rôle important.`,
          solution: `Le plus grand diviseur commun à $${a}$ et $${b}$ est $${g}$ : $${a} = ${g} \\times ${p}$ et $${b} = ${g} \\times ${q}$.\n\nSi $z^{${g}} = 1$, alors $z^{${a}} = (z^{${g}})^{${p}} = 1$ et $z^{${b}} = (z^{${g}})^{${q}} = 1$.\n\nRéciproquement, d'après l'identité de Bézout, il existe des entiers $u$ et $v$ tels que $${a}u + ${b}v = ${g}$. Si $z$ vérifie les deux équations, alors $z^{${g}} = (z^{${a}})^u \\times (z^{${b}})^v = 1$.\n\nLes solutions communes sont donc les racines $${g}$-ièmes de l'unité : il y en a $${g}$.`
        });
      };
      return tire(tier, { 1: [polygone, nonReelles], 2: [somme0, argument, lin2], 3: [argument, lin3], 4: [lin4, communes] });
    },

    complement_TX5(tier) {
      const mat = (A) => `\\begin{pmatrix} ${A.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`, NOMS = 'ABCDEFGH';
      const produit = (A, B) => A.map((l) => B[0].map((_, j) => total(l.map((v, k) => v * B[k][j]))));
      /** Graphe à n sommets placés sur un cercle ; arêtes : liste de paires d'indices */
      const dessiner = (n, aretes) => {
        const c = [130, 112], r = 82, S = suite(n, (k) => { const t = 2 * Math.PI * k / n + (n % 2 ? 0 : Math.PI / n); return [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t), Math.sin(t), Math.cos(t)]; });
        return svg(260, 224, `Graphe non orienté. Sommets : ${NOMS.slice(0, n).split('').join(', ')}. Arêtes : ${aretes.map(([i, j]) => NOMS[i] + NOMS[j]).join(', ')}.`,
          aretes.map(([i, j]) => L(S[i][0], S[i][1], S[j][0], S[j][1], { c: BLUE, w: 2.4 })).join('') + S.map(([x, y, u, v], k) => dot(x, y, 5) + T(x + 17 * u, y - 17 * v + 5, NOMS[k])).join(''));
      };
      const composantes = (n, E) => { const c = suite(n); let bouge = true; while (bouge) { bouge = false; E.forEach(([i, j]) => { if (c[i] !== c[j]) { const m = Math.min(c[i], c[j]); c[i] = c[j] = m; bouge = true; } }); } return suite(Math.max(...c) + 1).map((k) => suite(n).filter((i) => c[i] === k)).filter((x) => x.length); };
      const graphe = (n, m) => { const T0 = suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat(); let E; do { E = melange(T0).slice(0, m).sort((a, b) => a[0] - b[0] || a[1] - b[1]); } while (composantes(n, E).length > 1); return E; };
      const adj = (n, E) => suite(n, (i) => suite(n, (j) => (E.some(([a, b]) => (a === i && b === j) || (a === j && b === i)) ? 1 : 0)));
      const voisins = (A, i) => suite(A.length).filter((j) => A[i][j]).map((j) => `$${NOMS[j]}$`);
      const enum1 = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0]);
      const degre = () => {
        const n = rnd(4, 6), E = graphe(n, rnd(n, n + 2)), A = adj(n, E), ordre = Math.random() < 0.3, i = rnd(0, n - 1), V = voisins(A, i);
        return exo({
          title: 'Ordre d\'un graphe, degré d\'un sommet', skill: 'Lire l\'ordre d\'un graphe et le degré d\'un sommet',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}${ordre ? 'Quel est l\'ordre de ce graphe ?' : `Quel est le degré du sommet $${NOMS[i]}$ ?`}`, answer: String(ordre ? n : V.length),
          hint1: ordre ? 'L\'ordre d\'un graphe ne dépend pas du nombre d\'arêtes.' : 'Le degré se compte en arêtes.', hint2: ordre ? 'L\'ordre est le nombre de sommets.' : `Compte les arêtes dont $${NOMS[i]}$ est une extrémité.`,
          solution: ordre ? `L'ordre est le nombre de sommets. Le graphe a pour sommets ${enum1(suite(n, (k) => `$${NOMS[k]}$`))} : son ordre est $${n}$.` : `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)} : son degré est $${V.length}$.`
        });
      };
      const aretes = () => {
        const n = rnd(4, 7), E = graphe(n, rnd(n, Math.min(n + 4, n * (n - 1) / 2))), d = adj(n, E).map(total), s = total(d);
        return exo({
          title: 'Degrés et nombre d\'arêtes', skill: 'Relier la somme des degrés et le nombre d\'arêtes',
          statement: `Un graphe non orienté d'ordre $${n}$ a des sommets de degrés ${ligne(d)}.\n\nCombien ce graphe a-t-il d'arêtes ?`, answer: String(s / 2),
          hint1: 'Additionne les degrés de tous les sommets.', hint2: 'Une arête a deux extrémités : combien de fois est-elle comptée dans cette somme ?',
          solution: `La somme des degrés est $${d.join(' + ')} = ${s}$.\n\nChaque arête a deux extrémités : elle est comptée deux fois. Le graphe a donc $${s} \\div 2 = ${s / 2}$ arêtes.`
        });
      };
      const ligneAdj = () => {
        const n = 4, E = graphe(n, rnd(3, 5)), A = adj(n, E), i = rnd(0, 3), V = voisins(A, i);
        return exo({
          title: 'Matrice d\'adjacence d\'un graphe', skill: 'Écrire une ligne de la matrice d\'adjacence',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}On note $M$ sa matrice d'adjacence, les sommets étant rangés dans l'ordre alphabétique. Donner la ligne de $M$ qui correspond au sommet $${NOMS[i]}$.\n\n*Écrire les quatre coefficients entre parenthèses, par exemple (1 ; 1 ; 0 ; 0).*`, answer: `(${A[i].join(' ; ')})`,
          hint1: 'Chaque coefficient est le nombre d\'arêtes entre le sommet de la ligne et celui de la colonne.', hint2: 'Les colonnes correspondent, dans l\'ordre, aux sommets $A$, $B$, $C$ et $D$. Un sommet qui n\'est pas relié à lui-même donne un $0$.',
          solution: `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)}, et à aucun autre.\n\nOn écrit $1$ dans ${V.length > 1 ? 'ces colonnes' : 'cette colonne'} et $0$ ailleurs. La ligne est $(${A[i].join(' ; ')})$.`
        });
      };
      const complet = () => {
        const n = rnd(4, 6), max = n * (n - 1) / 2, E = graphe(n, rnd(n, max - 1)), m = E.length;
        return exo({
          title: 'Rendre un graphe complet', skill: 'Utiliser la définition d\'un graphe complet',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien d'arêtes faut-il ajouter pour que ce graphe soit complet ?`, answer: String(max - m),
          hint1: 'Dans un graphe complet, les sommets sont adjacents deux à deux.', hint2: 'Compte les paires de sommets, puis les arêtes déjà tracées.',
          solution: `Le graphe a $${n}$ sommets. S'il est complet, chaque sommet est relié aux $${n - 1}$ autres, et il y a $\\dfrac{${n} \\times ${n - 1}}{2} = ${max}$ arêtes.\n\nOn en compte déjà $${m}$ : il en manque $${max} - ${m} = ${max - m}$.`
        });
      };
      const connexe = () => {
        // le nombre de groupes est choisi d'abord, de 2 à 5
        const groupes = rnd(2, 5); let n, E, C;
        do { n = rnd(groupes > 3 ? 7 : 6, groupes > 3 ? 8 : 7); E = melange(suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat()).slice(0, rnd(3, 6)).sort((a, b) => a[0] - b[0] || a[1] - b[1]); C = composantes(n, E); } while (C.length !== groupes);
        return exo({
          title: 'Rendre un graphe connexe', skill: 'Utiliser la définition d\'un graphe connexe',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Quel est le nombre minimal d'arêtes à ajouter pour que ce graphe soit connexe ?`, answer: String(C.length - 1),
          hint1: 'Dans un graphe connexe, deux sommets quelconques sont reliés par une chaîne.', hint2: 'Regroupe les sommets que l\'on peut relier par une chaîne. Une arête ajoutée permet de réunir deux groupes.',
          solution: `On regroupe les sommets reliés par une chaîne : ${C.map((g) => `$\\{${g.map((i) => NOMS[i]).join(' ; ')}\\}$`).join(', ')}. Il y a $${C.length}$ groupes, sans arête de l'un à l'autre : le graphe n'est pas connexe.\n\nUne arête ajoutée réunit au plus deux groupes. Il faut donc $${C.length} - 1 = ${C.length - 1}$ ${C.length > 2 ? 'arêtes' : 'arête'} au minimum, et c'est suffisant.`
        });
      };
      const chaines = () => {
        const l = tier === 4 ? 3 : 2; let n, E, A, A2, An, i, j;
        // Longueur 2 : le nombre de chaînes est choisi d'abord, de 0 à 4 ; regarder si les deux sommets sont voisins ne donne jamais la réponse
        if (l === 2) { const but = rnd(0, 4); do { n = but > 3 ? 6 : rnd(5, 6); E = graphe(n, but < 2 ? rnd(n, n + 2) : rnd(n + 2, n + 4)); A = adj(n, E); An = A2 = produit(A, A); [i, j] = melange(suite(n)).slice(0, 2).sort(); } while (An[i][j] !== but || An[i][j] === A[i][j]); } else { const but = rnd(1, 8); do { n = rnd(4, 5); E = graphe(n, rnd(n, n + 2)); A = adj(n, E); A2 = produit(A, A); An = produit(A2, A); [i, j] = melange(suite(n)).slice(0, 2).sort(); } while (An[i][j] !== but || An[i][j] === A2[i][j]); }
        const chemins = l === 2 ? suite(n).filter((k) => A[i][k] && A[k][j]).map((k) => [i, k, j]) : suite(n, (k) => suite(n, (m) => [i, k, m, j])).flat().filter((c) => A[c[0]][c[1]] && A[c[1]][c[2]] && A[c[2]][c[3]]);
        const X = NOMS[i], Y = NOMS[j], r = An[i][j];
        return exo({
          title: 'Compter des chaînes dans un graphe', skill: 'Compter des chaînes avec la matrice d\'adjacence',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien y a-t-il de chaînes de longueur $${l}$ entre les sommets $${X}$ et $${Y}$ ? Une chaîne peut passer plusieurs fois par le même sommet.`, answer: String(r),
          hint1: `La longueur d'une chaîne est son nombre d'arêtes : une chaîne de longueur $${l}$ passe par ${l === 2 ? 'un seul sommet intermédiaire' : 'deux sommets intermédiaires'}.`, hint2: `On peut aussi lire ce nombre dans la puissance $${l}$ de la matrice d'adjacence.`,
          solution: `Avec les sommets dans l'ordre alphabétique, la matrice d'adjacence est $M = ${mat(A)}$.\n\n${l === 3 ? `On calcule $M^2 = ${mat(A2)}$, puis $M^3 = ${mat(An)}$.` : `On calcule $M^2 = ${mat(A2)}$.`}\n\nLe coefficient de $M^${l}$ situé sur la ligne de $${X}$ et dans la colonne de $${Y}$ est $${r}$ : il y a $${r}$ ${r > 1 ? 'chaînes' : 'chaîne'} de longueur $${l}$.\n\n${r ? `${r > 1 ? 'Ce sont' : 'C\'est'} ${enum1(chemins.map((c) => `$${c.map((k) => NOMS[k]).join('$–$')}$`))}` : `En effet, aucun sommet n'est voisin à la fois de $${X}$ et de $${Y}$`}.`
        });
      };
      // Transformations du plan
      const REP = 'Le plan est muni d\'un repère orthonormé d\'origine $O$. ', ANG = [[1, 2], [1, 3], [1, 4], [1, 6]];
      const image = () => {
        const A = suite(2, () => suite(2, () => rnd(-4, 5))), x = rnd(-5, 5, [0]), y = rnd(-5, 5, [0]), r = A.map((l) => l[0] * x + l[1] * y);
        return exo({
          title: 'Image d\'un point par une matrice', skill: 'Calculer l\'image d\'un point par une transformation du plan',
          statement: `${REP}Une transformation du plan est représentée par la matrice $A = ${mat(A)}$.\n\nQuelles sont les coordonnées de l'image du point $M(${x} ; ${y})$ ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
          hint1: 'Multiplie la matrice $A$ par la matrice colonne formée des coordonnées de $M$.', hint2: 'Chaque coordonnée de l\'image est le produit d\'une ligne de $A$ par cette colonne.',
          solution: `Le calcul est $${mat(A)}${mat([[x], [y]])}$.\n\nAbscisse : $${ent(A[0][0])} \\times ${ent(x)} + ${ent(A[0][1])} \\times ${ent(y)} = ${r[0]}$. Ordonnée : $${ent(A[1][0])} \\times ${ent(x)} + ${ent(A[1][1])} \\times ${ent(y)} = ${r[1]}$.\n\nL'image de $M$ a pour coordonnées $(${r.join(' ; ')})$.`
        });
      };
      const reconnaitre = () => {
        const k = pick([-4, -3, -2, 2, 3, 4, 5]), CS = { 2: ['0', '1'], 3: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 4: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 6: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'] }, d = pick([2, 3, 4, 6]), s = pick([1, -1]), [c, si] = CS[d];
        const inverse = Math.random() < 0.5, neg = (v) => (v === '0' ? '0' : `-${v}`), rot = (t, q) => `la rotation de centre $O$ et d'angle $${t < 0 ? '-' : ''}\\frac{\\pi}{${q}}$`, hom = (r) => `l'homothétie de centre $O$ et de rapport $${r}$`, SX = 'la symétrie par rapport à l\'axe des abscisses', SY = 'la symétrie par rapport à l\'axe des ordonnées';
        const [M, juste, faux, sol] = pick([
          [[[c, s > 0 ? neg(si) : si], [s > 0 ? si : neg(si), c]], rot(s, d), [rot(-s, d), d === 4 ? rot(s, 3) : rot(s, { 2: 4, 3: 6, 6: 3 }[d]), SX], `On reconnaît la forme $${mat([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}$, avec $\\cos\\theta = ${c}$ et $\\sin\\theta = ${s > 0 ? si : neg(si)}$ : $\\theta = ${s < 0 ? '-' : ''}\\frac{\\pi}{${d}}$ convient.`],
          [[[k, 0], [0, k]], hom(k), [hom(-k), rot(1, 2), SX], `Le point $(x ; y)$ a pour image $(${k}x ; ${k}y)$ : chaque coordonnée est multipliée par $${k}$.`],
          [[[1, 0], [0, -1]], SX, [SY, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(x ; -y)$ : l\'abscisse est conservée, l\'ordonnée change de signe.'],
          [[[-1, 0], [0, 1]], SY, [SX, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(-x ; y)$ : l\'ordonnée est conservée, l\'abscisse change de signe.']
        ].flatMap((x, i) => (i === 0 ? [x, x, x] : i === 1 ? [x, x] : [x])));
        const maj = (t) => t[0].toUpperCase() + t.slice(1);
        if (inverse) {
          const Rm = (t, q) => { const [x, y] = CS[q]; return [[x, t > 0 ? neg(y) : y], [t > 0 ? y : neg(y), x]]; }, Hm = (r) => [[r, 0], [0, r]], Sx = [[1, 0], [0, -1]], Sy = [[-1, 0], [0, 1]];
          const [, , choix, pq] = pick([
            0, 0, 0,
            [0, 0, [Hm(k), [[k, 0], [0, 1]], Hm(-k), [[0, k], [k, 0]]], `Cette homothétie multiplie chaque coordonnée par $${k}$ : le point $(1 ; 0)$ a pour image $(${k} ; 0)$ et le point $(0 ; 1)$ a pour image $(0 ; ${k})$.`],
            [0, 0, [Sx, Sy, Hm(-1), [[0, 1], [1, 0]]], 'Cette symétrie conserve l\'abscisse et change le signe de l\'ordonnée : le point $(1 ; 0)$ est sa propre image et le point $(0 ; 1)$ a pour image $(0 ; -1)$.'],
            [0, 0, [Sy, Sx, Hm(-1), [[0, 1], [1, 0]]], 'Cette symétrie change le signe de l\'abscisse et conserve l\'ordonnée : le point $(1 ; 0)$ a pour image $(-1 ; 0)$ et le point $(0 ; 1)$ est sa propre image.']
          ]) || [0, 0, [Rm(s, d), Rm(-s, d), ...(d === 2 ? [[[0, 1], [1, 0]]] : d === 4 ? [[[c, si], [si, c]]] : [Rm(s, { 3: 6, 6: 3 }[d])]), [[c, 0], [0, si]]], `La matrice d'une rotation d'angle $\\theta$ est $${mat([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}$. Ici, $\\cos\\theta = ${c}$ et $\\sin\\theta = ${s > 0 ? si : neg(si)}$.`];
          const nom = choix[0] === Sx ? SX : choix[0] === Sy ? SY : choix[0][0][1] === 0 ? hom(k) : rot(s, d);
          return qcm({
            title: 'Reconnaître une transformation du plan', skill: 'Associer une matrice à une transformation du plan', statement: `${REP}Quelle matrice représente ${nom} ?`, options: choix.map((x) => `$${mat(x)}$`),
            hint1: 'Quelles sont les images des points $(1 ; 0)$ et $(0 ; 1)$ par cette transformation ?', hint2: 'L\'image de $(1 ; 0)$ donne la première colonne de la matrice, celle de $(0 ; 1)$ donne la seconde.', solution: `${pq}\n\nLes colonnes de la matrice sont ces deux images : la matrice est $${mat(choix[0])}$.`.replace(/(matrice d'une rotation[\s\S]*?)Les colonnes de la matrice sont ces deux images : la/, '$1La')
          });
        }
        return qcm({
          title: 'Reconnaître une transformation du plan', skill: 'Associer une matrice à une transformation du plan', statement: `${REP}Quelle transformation du plan est représentée par la matrice $A = ${mat(M)}$ ?`, options: [juste, ...faux].map(maj),
          hint1: 'Calcule l\'image d\'un point quelconque $(x ; y)$, ou celles des points $(1 ; 0)$ et $(0 ; 1)$.', hint2: 'Compare la première colonne de la matrice avec $(\\cos\\theta ; \\sin\\theta)$, au cas où il s\'agirait d\'une rotation.', solution: `${sol}\n\nLa transformation est ${juste}.`
        });
      };
      const rotation = () => {
        const [, d] = pick(ANG.slice(1)), k = rnd(1, 6) * 2, s = pick([1, -1]), axe = pick(['x', 'y']);
        const V = { 3: [[1, 1], [1, 3]], 4: [[1, 2], [1, 2]], 6: [[1, 3], [1, 1]] }[d], [cc, ss] = V, m = k / 2; // cos = √cc/2, sin = √ss/2
        const t = (sig, [, r]) => (r === 1 ? String(sig * m) : `${sig * m === 1 ? '' : sig * m === -1 ? '-' : sig * m}√${r}`), lt = (x) => x.replace(/√(\d)/, '\\sqrt{$1}');
        const [x, y] = axe === 'x' ? [t(1, cc), t(s, ss)] : [t(-s, ss), t(1, cc)], P = axe === 'x' ? [k, 0] : [0, k], tc = (sig, [, r]) => `${sig < 0 ? '-' : ''}${r === 1 ? '\\frac{1}{2}' : `\\frac{\\sqrt{${r}}}{2}`}`;
        return exo({
          title: 'Image d\'un point par une rotation', skill: 'Utiliser la matrice d\'une rotation de centre $O$',
          statement: `${REP}On considère la rotation de centre $O$ et d'angle $${s < 0 ? '-' : ''}\\dfrac{\\pi}{${d}}$.\n\nQuelles sont les coordonnées exactes de l'image du point $M(${P.join(' ; ')})$ ?\n\n*Écrire un couple, par exemple (2 ; -5√7).*`, answer: `(${x} ; ${y})`,
          hint1: 'Écris la matrice de la rotation avec les valeurs exactes du cosinus et du sinus de l\'angle.', hint2: `Multiplie cette matrice par la colonne des coordonnées de $M$ : comme l'une d'elles est nulle, une seule colonne de la matrice intervient.`,
          solution: `La matrice de la rotation est $A = ${mat([[tc(1, cc), tc(-s, ss)], [tc(s, ss), tc(1, cc)]])}$.\n\nLe point $M$ a une ${axe === 'x' ? 'ordonnée' : 'abscisse'} nulle : on multiplie par $${k}$ la ${axe === 'x' ? 'première' : 'seconde'} colonne de $A$.\n\nL'image de $M$ a pour coordonnées $(${lt(x)} ; ${lt(y)})$.`
        });
      };
      const composer = () => {
        const k = pick([-3, -2, 2, 3]), F = melange([
          ['la rotation de centre $O$ et d\'angle $\\dfrac{\\pi}{2}$', [[0, -1], [1, 0]]], ['la rotation de centre $O$ et d\'angle $-\\dfrac{\\pi}{2}$', [[0, 1], [-1, 0]]],
          ['la symétrie par rapport à l\'axe des abscisses', [[1, 0], [0, -1]]], [`l'homothétie de centre $O$ et de rapport $${k}$`, [[k, 0], [0, k]]]
        ]).slice(0, 2), [[n1, A], [n2, B]] = F, C = produit(B, A), x = rnd(-6, 6, [0]), y = rnd(-6, 6, [0, x, -x]), z = (v) => (Object.is(v, -0) ? 0 : v), C0 = C.map((l) => l.map(z)), r = C0.map((l) => z(l[0] * x + l[1] * y)), p = A.map((l) => z(l[0] * x + l[1] * y));
        return exo({
          title: 'Appliquer deux transformations successives', skill: 'Composer deux transformations du plan à l\'aide de matrices',
          statement: `${REP}On applique au point $M(${x} ; ${y})$ ${n1}, puis on applique au point obtenu ${n2}.\n\nQuelles sont les coordonnées du point final ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
          hint1: 'Écris la matrice de chacune des deux transformations.', hint2: 'Appliquer la transformation de matrice $A$, puis celle de matrice $B$, revient à appliquer celle de matrice $BA$. On peut aussi calculer les deux images l\'une après l\'autre.',
          solution: `La première transformation a pour matrice $A = ${mat(A)}$ et la seconde $B = ${mat(B)}$.\n\nOn applique $A$, puis $B$ : la matrice à utiliser est $BA = ${mat(C0)}$.\n\nLe point final a pour coordonnées $(${r.join(' ; ')})$.\n\nContrôle : l'image de $M$ par la première transformation est $(${p.join(' ; ')})$, qui a bien pour image $(${r.join(' ; ')})$ par la seconde.`
        });
      };
      return tire(tier, { 1: [degre, aretes], 2: [ligneAdj, complet, connexe, image], 3: [chaines, reconnaitre, rotation], 4: [chaines, composer] });
    }
  });
})();

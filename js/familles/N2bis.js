/**
 * N2bis (3e, Calcul littéral et factorisation) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/N2bis.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, tire, cherche, nb, poly, repPoly, qcm, multi, ordre } = G.atelier;
  const { C, T, L, rect, polygone, cercle, point, droit, fig } = G.atelierFigures;
  const BLEU = { fond: C.bleu, f: 0.2, w: 1.8 }, ORANGE = { fond: C.orange, f: 0.25, w: 1.8 }, OTE = { c: C.gris, w: 1.6, d: '5 4' };
  const gros = (x, y, s, o) => T(x, y + 6, s, Object.assign({ t: 17 }, o));
  /** Longueur mesurée entre deux petits traits */
  const mesure = (x1, y1, x2, y2) => { const o = { c: C.gris, w: 1.6 }, h = y1 === y2 ? 5 : 0, v = 5 - h; return L(x1, y1, x2, y2, o) + L(x1 - v, y1 - h, x1 + v, y1 + h, o) + L(x2 - v, y2 - h, x2 + v, y2 + h, o); };
  const signes = (f) => f.replace(/\\[a-z]+/g, 'x').replace(/[\s{}^$]/g, '').length;
  /** Dans une phrase, une longue formule ne passe à la ligne qu'après un signe = : chaque membre est mis entre accolades (seulement ses parenthèses et ses crochets s'il est trop long) */
  const tenir = (s) => s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (f) => (f[1] === '$' || signes(f) < 14 ? f : `$${f.slice(1, -1).split(' = ').map((m) => (signes(m) < 22 ? `{${m}}` : m.replace(/\([^()]*\)(\^2)?/g, '{$&}').replace(/\[[^[\]]*\]/g, '{$&}'))).join(' = ')}$`));
  const exo = (q) => G.atelier.exo(Object.assign(q, { hint1: tenir(q.hint1), hint2: tenir(q.hint2), solution: tenir(q.solution) }));
  /** Calcul présenté ligne par ligne, l'expression de départ seule sur la première : suite('x^2 - 9', 'x^2 - 3^2', '(x - 3)(x + 3)') */
  const suite = (...l) => `\n\n$$\\begin{aligned} & ${l.join(' \\\\ & = ')} \\end{aligned}$$\n\n`;
  /** Question à plusieurs réponses. Propositions vraies, puis fausses : [[formule ou phrase, justification], …] ; erreurs : [[(texte, juste) => gardée par l'élève ?, message], …] */
  const plusieurs = (o, vraies, fausses, erreurs = []) => {
    const q = multi(Object.assign(o, { propositions: [[vraies, true], [fausses, false]].flatMap(([l, v]) => l.map(([t, p]) => ({ t: t.includes('$') ? t : `$${t}$`, v, p: tenir(p) }))) }));
    const lues = [...q.statement.matchAll(/\*\*([A-E])\.\*\* ([^\n]*)/g)].map((m) => [m[1], m[2], q.answer.includes(m[1])]);
    q.fautes = erreurs.map(([garde, m]) => ({ a: lues.filter(([, t, v]) => garde(t, v)).map((x) => x[0]).join(''), m })).filter((f, i, l) => f.a && f.a !== q.answer && l.findIndex((g) => g.a === f.a) === i);
    return q;
  };
  /** Une erreur de plusieurs() : tout ce qui est juste, et la proposition fausse reconnue */
  const avec = (forme, m) => [(t, v) => v || forme.test(t), m];

  // --- Erreurs fréquentes des anciens types : c'est l'expression de l'énoncé qui dit quoi chercher -----------------------
  const CHAQUE = 'Regarde le signe $-$ placé devant la parenthèse : il change le signe de **tous** ses termes, pas seulement du premier.';
  const DEUX = 'Tu as pris le carré de la différence. $a^2 - b^2$ n\'est pas égal à $(a - b)^2$ : c\'est un produit de deux facteurs **différents**, $a - b$ et $a + b$.';
  const RESTE = 'Le carré est un produit de deux facteurs égaux. Quand l\'un est mis devant, l\'autre reste dans le crochet : il ne devient pas $1$.';
  const racine = (n) => n > 1 && `Le carré de $${n}$ n'est pas $${n}$. Cherche le nombre positif qui a pour carré $${n}$.`;
  const lin = (t) => { const m = t.replace(/\s/g, '').match(/^(-?\d*)x([+-]\d+)?$/); return [m[1] === '-' ? -1 : +(m[1] || 1), +(m[2] || 0)]; };
  const prod = (...l) => l.map((f) => `(${repPoly(f)})`).join('');
  /** Les deux solutions, dans l'ordre croissant, quand les facteurs f et g s'annulent */
  const paire = (o, f, g) => `(${[f, g].sort((u, v) => v[1] / v[0] - u[1] / u[0]).map(([a, b]) => o.fraction(-b, a)).join(';')})`;
  /** Facteurs d'un terme : « (x + 1)^2 », « (x + 1)(2x - 3) » ou « (x + 1) », lu (x + 1) × 1 */
  const cote = (t) => { const l = [...t.replace(/(\([^)]*\))\^2/, '$1$1').matchAll(/\(([^)]*)\)/g)].map((m) => lin(m[1])); return l.length > 1 ? l : [...l, [0, 1]]; };
  const P = '\\((-?\\d*x(?: [+-] \\d+)?)\\)', TERME = `(${P}(?:\\^2|${P})?)`.replace(/\((-)/g, '(?:$1');
  const forme = (t) => new RegExp(`^${t.replace(/[\^+]/g, '\\$&').replace(/P/g, P).replace(/N/g, '(\\d+)')}$`);
  const REGLES = [
    // k(ax + b), x(ax + b) ou kx(ax + b), lu dans la réponse attendue
    [/^-?\d*x [+-] \d+$|^\d*x\^2 [+-] \d*x$/, (m, q) => {
      const l = q.answer.match(/^(-?\d*)(x?)\((\d*)x([+-]\d+)\)$/); if (!l) return [];
      const [, K, X, A, B] = l, k = +(K || 1), a = +(A || 1), b = +B, e = (u, v) => `${K}${X}${prod([u, v])}`;
      const divise = (n) => k !== 1 && `Développe ton résultat : le ${n} terme ne convient pas. Il faut diviser **chaque** terme par $${K}${X}$.`;
      return [[e(a, k * b), divise('second')], [e(k * a, b), k > 0 && divise('premier')],
        [k < 0 && e(a, -b), 'Quand on met un nombre négatif en facteur, **tous** les signes changent dans la parenthèse. Contrôle en développant.'],
        [b * b === 1 && `${K}${X}(${repPoly([a, 0])})`, `Le second terme a disparu. Quand on met $${K}${X}$ en facteur dans $${K}${X}$, que reste-t-il ? Contrôle en développant.`],
        [X && a + b && `${K}x(${a}${B})`, 'Développe ton résultat : il ne contient pas de $x^2$. Comme $x^2 = x \\times x$, il doit rester un $x$ dans la parenthèse.'],
        [X && a + b && `${K}x(${repPoly([a, 0])}${b > 0 ? '+' : ''}${repPoly([b, 0])})`, 'Développe ton résultat : tous ses termes sont en $x^2$. Dans l\'énoncé, l\'un des deux termes ne contient qu\'un seul $x$.']];
    }],
    // m²x² - p² ou p² - m²x²
    [/^(\d*)x\^2 - (\d+)$|^(\d+) - (\d*)x\^2$/, ([, m1, n1, n2, m2]) => {
      const M = +(m1 || m2 || 1), N = +(n1 || n2), m = Math.sqrt(M), p = Math.sqrt(N), d = (u, v, inverse) => { const l = [repPoly([u, 0]), v]; if (!n1 !== !!inverse) l.reverse(); return `(${l.join('-')})(${l.join('+')})`; };
      const coef = `$(${M}x)^2$ n'est pas égal à $${M}x^2$ : le nombre $${M}$ est aussi élevé au carré. Quelle expression a pour carré $${M}x^2$ ?`;
      return [[`${prod([m, -p])}^2`, DEUX], [`${prod([m, p])}^2`, 'Tu as écrit un carré. Développe-le : il donne un terme en $x$, alors qu\'il n\'y en a pas dans l\'expression de départ.'],
        [d(m, p, true), 'Développe ton produit : tu trouves l\'opposé de l\'expression. Dans $(a - b)(a + b)$, c\'est le carré de $b$ qui est soustrait.'],
        [M > 1 && d(M, p), coef], [M > 1 && d(M, N), coef], [d(m, N), racine(N)]];
    }],
    [forme('N^2 - N^2'), ([, u, v]) => {
      const a = +u, b = +v, un = 'Tu as trouvé un seul des deux facteurs. $a^2 - b^2$ est le produit de $a - b$ par $a + b$.';
      return [[String((a - b) ** 2), DEUX], [String(a - b), un], [String(a + b), un], [String(2 * a - 2 * b), `Tu as multiplié chaque nombre par $2$. Le carré de $${a}$, c'est $${a} \\times ${a}$.`], [String(a * a + b * b), 'Tu as ajouté les deux carrés. Relis le signe qui les sépare.']];
    }],
    [forme('P^2 - N'), ([, f, n]) => {
      const [a, b] = lin(f), c = Math.sqrt(n);
      return [[`${prod([a, b - c])}^2`, DEUX], [prod([a, b - n], [a, +n + b]), racine(+n)], [prod([a, -c], [a, c]), `C'est toute la parenthèse qui est au carré. Dans $a - b$ et $a + b$, la lettre $a$ remplace donc $${f}$ en entier.`]];
    }],
    // à factoriser, ou plus grande solution de E = 0
    [forme('P^2 - P^2'), ([, f, g], q, o) => {
      const [a, b] = lin(f), [c, d] = lin(g), R = [a - c, b - d], S = [a + c, b + d], faux = [a - c, b + d], [u, v] = [R, S].map((z) => o.fraction(-z[1], z[0]));
      return /solution/.test(q.statement) ? [[u === q.answer ? v : u, 'C\'est bien une solution de l\'équation, mais pas la plus grande. L\'autre facteur s\'annule pour une autre valeur de $x$.'], [o.fraction(-faux[1], faux[0]), CHAQUE]]
        : [[prod(faux, S), CHAQUE], [`${prod(R)}^2`, DEUX]];
    }],
    [forme('x^2 - N + PP'), ([, n, f, g]) => {
      const F = lin(f), [c, d] = lin(g);
      return [[prod(F, [c + 1, d + F[1]]), `$x^2 - ${n}$ est le produit de deux parenthèses différentes. Quand $${f}$ est mis en facteur, c'est l'autre qui reste.`], [prod(F, [c, d]), `Ton résultat ne tient pas compte de $x^2 - ${n}$. Commence par factoriser cette différence de deux carrés.`]];
    }],
    // F × G ± F × H, avec un carré ou un « × 1 » caché : à factoriser, ou les deux solutions de E = 0
    [new RegExp(`^${TERME} ([+-]) ${TERME}$`), ([, g, signe, h], q, o) => {
      const U = cote(g), V = cote(h), F = U.find((u) => V.some((v) => v.join() === u.join())); if (!F) return [];
      const autre = (l) => l[l.findIndex((u) => u.join() === F.join()) ? 0 : 1], G1 = autre(U), H = autre(V), s = signe === '-' ? -1 : 1, seul = [G1, H].findIndex((u) => !u[0]), deux = s < 0 && seul < 0, pair = /solutions/.test(q.statement);
      const ajout = (u, v, e = s) => [u[0] + e * v[0], u[1] + e * v[1]], R = ajout(G1, H);
      const faux = [[deux && [R[0], G1[1] + H[1]], CHAQUE], [seul >= 0 && [G1, H][1 - seul], `Le terme $${poly(F)}$, écrit tout seul, a disparu. C'est ce terme multiplié par $1$ : que reste-t-il quand il est mis en facteur ?`],
        [/\^2/.test(g) && ajout([0, 1], H), RESTE], [/\^2/.test(h) && ajout(G1, [0, 1]), RESTE], [deux && ajout(G1, H, 1), 'Tu as ajouté ce qui reste des deux termes. Dans l\'énoncé, le second terme est soustrait : dans le crochet aussi.']].map(([r, t]) => [r && r[0] && (pair ? paire(o, F, r) : prod(F, r)), t]);
      return pair ? faux : [...faux, [s < 0 && H[0] === 1 && G1[0] > 1 && G1[0] + R[1] > 1 && `${G1[0] + R[1]}${prod(F)}`, `Dans le crochet, $${G1[0]}x - x$ n'est pas égal à $${G1[0]}$ : quand on enlève un $x$, il en reste encore.`],
        [prod(F, F, R), 'Le facteur commun ne s\'écrit qu\'une fois devant le crochet : $3 \\times 5 + 3 \\times 2 = 3 \\times (5 + 2)$.'],
        ...[G1[1] - H[1], H[1] - G1[1], -G1[1] - H[1]].filter((c) => !deux || c !== G1[1] + H[1]).map((c) => [prod(F, [R[0], c]), 'Le terme en $x$ du crochet est juste. Reprends le calcul des nombres sans $x$, avec leurs signes.'])];
    }]
  ];

  Object.assign(G, {
    fautes_N2bis(q, o) {
      if (q.fautes || q.options || /^[A-F]+$/.test(q.answer) || !/factoris|résou/i.test(q.statement)) return []; // les types de ce fichier déclarent eux-mêmes leurs erreurs
      if (/^Vrai ou faux/.test(q.title)) return [{ a: q.answer === 'vrai' ? 'faux' : 'vrai', m: 'Développe le membre de droite, puis compare-le au membre de gauche : le terme en $x$, le nombre et les signes doivent être les mêmes.' }];
      if (/^Trouver l'erreur/.test(q.title)) { // le numéro de la ligne donnée est comparé à celui de la première ligne fausse
        const bon = +q.answer, avant = 'Cette ligne est juste : son résultat est le même qu\'à la ligne précédente. Continue la lecture.', apres = 'Cette ligne est fausse, mais elle réduit bien la précédente. On cherche la **première** ligne fausse : remonte dans le calcul.';
        return [1, 2, 3, 4].filter((n) => n !== bon && q.statement.includes(`Ligne ${n}*`)).map((n) => ({ a: String(n), m: n === 1 ? 'La ligne 1 est l\'expression à factoriser : c\'est le point de départ, elle ne contient encore aucun calcul.' : n < bon ? avant : apres }));
      }
      const e = (q.statement.match(/(?:\$\$(?:[A-Z] = )?|l'expression \$(?:[A-Z] = )?|On considère \$[A-Z] = |Ligne 1\*\* : \$)([^$]+)\$/) || ['', ''])[1].trim();
      for (const [forme, regle] of REGLES) {
        const m = e.match(forme); if (!m) continue;
        const l = regle(m, q, o).filter(([a, t]) => a && t).map(([a, t]) => ({ a, m: t })), pareil = (a, b) => window.MathsFautes.isSame(a, b, q);
        return l.filter((f) => !pareil(f.a, q.answer) && l.every((g) => g.m === f.m || !pareil(f.a, g.a))); // deux erreurs, un seul résultat : on se tait
      }
      return [];
    },

    familles_N2bis() {
      return {
        1: [
          () => { // la dernière opération dit si l'expression est une somme ou un produit
            const [a, b, c, d, k] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), n = rnd(1, 3);
            const produits = [
              [`${k}(x + ${a})`, `La dernière opération est une multiplication : $${k}$ fois la parenthèse.`],
              [`x(x - ${b})`, `La dernière opération est une multiplication : $x$ fois la parenthèse.`],
              [`(x + ${c})(x - ${d})`, 'La dernière opération multiplie les deux parenthèses.'],
              [`(x + ${b})^2`, `Un carré est un produit : c'est $(x + ${b})(x + ${b})$.`],
              [`(x - ${a}) \\times ${k}`, `La dernière opération est une multiplication : la parenthèse fois $${k}$.`]
            ];
            const sommes = [
              [`${k}(x + ${a}) + ${c}`, `La dernière opération ajoute $${c}$ : c'est une somme.`],
              [`x(x - ${b}) - ${d}`, `La dernière opération soustrait $${d}$ : c'est une différence.`],
              [`${c} + ${k}(x - ${d})`, 'La multiplication est prioritaire, l\'addition se fait en dernier : c\'est une somme.'],
              [`(x + ${a}) + (x - ${d})`, 'La dernière opération ajoute les deux parenthèses : c\'est une somme.'],
              [`x^2 + ${b}x`, `La dernière opération ajoute $x^2$ et $${b}x$ : c'est une somme.`],
              [`(x + ${c})^2 - ${a}`, `La dernière opération soustrait $${a}$ : c'est une différence.`]
            ];
            return plusieurs({
              titre: 'Somme ou produit ?', competence: 'Reconnaître une forme factorisée', sujet: 'Une expression est factorisée quand elle est écrite comme un **produit**.', question: 'Quelles expressions sont des produits ?',
              indice: 'Imagine le calcul avec un nombre à la place de $x$. Quelle opération ferais-tu en **dernier** ?',
              indice2: `Il y a ${['un seul produit', 'deux produits', 'trois produits'][n - 1]}. Des parenthèses ne suffisent pas : elles peuvent être ajoutées, ou suivies d'une addition.`
            }, tire(produits, n), tire(sommes, 4 - n), [
              [(t) => /\(/.test(t), 'Tu as gardé toutes les expressions qui ont des parenthèses. Cela ne suffit pas : regarde quelle opération se fait en dernier.'],
              [(t, v) => v && !/\^2\$/.test(t), 'Tout ce que tu as gardé est juste, mais il manque un produit. Un carré, c\'est un nombre multiplié par lui-même.'],
              ...[/\) \+ \d/, /^\$x\(.*\) - \d/, /^\$\d \+/, /\^2 - /].map((f) => avec(f, 'L\'un de tes choix contient un produit, mais aussi un nombre ajouté ou soustrait. Quelle opération se fait en dernier ?')),
              avec(/\) \+ \(/, 'Dans l\'un de tes choix, les deux parenthèses sont ajoutées, et non multipliées : regarde le signe écrit entre elles.'),
              avec(/^\$x\^2 \+/, 'Dans l\'un de tes choix, les deux termes sont des produits, mais on les ajoute. Quelle opération se fait en dernier ?')
            ]);
          },
          () => { // aire connue, hauteur connue : la largeur totale est l'autre facteur
            const enX = rnd(1, 3) === 1, k = rnd(3, 9), [a, b] = cherche(() => [rnd(1, 6), rnd(2, 9)], ([u, v]) => G.gcd(u, v) === 1); // sinon 5(6x + 3) ne serait pas une factorisation complète
            const ax = a === 1 ? 'x' : `${a}x`, h = enX ? 'x' : String(k), A = enX ? `${ax}^2` : `${k * a}x`, B = enX ? `${b}x` : String(k * b), dit = (s) => s.replace('^2', '²');
            const figure = fig(`Rectangle de hauteur ${h} cm, partagé en deux morceaux. Aire du morceau bleu : ${dit(A)} cm². Aire du morceau orange : ${dit(B)} cm². Largeur totale : inconnue.`,
              rect(0, 0, 146, 78, BLEU) + rect(146, 0, 104, 78, ORANGE) + gros(73, 39, `${dit(A)} cm²`) + gros(198, 39, `${dit(B)} cm²`) + gros(-8, 39, `${h} cm`, { a: 'end' }) + mesure(0, 94, 250, 94) + gros(125, 112, '?'));
            return exo({
              title: 'La largeur cachée d\'un rectangle', skill: 'Factoriser pour retrouver une longueur', answerType: 'developpement', answer: `${ax}+${b}`, placeholder: 'Ex. : 4x+7',
              statement: `L'aire de chaque morceau est écrite à l'intérieur.${figure}**Quelle est la largeur totale du rectangle, en cm ?** Écrire une expression en fonction de $x$.`,
              hint1: 'Cherche la largeur de chaque morceau : par quoi faut-il multiplier la hauteur pour trouver son aire ?',
              hint2: `Morceau bleu : $${h} \\times ${ax} = ${A}$, sa largeur est donc $${ax}$ cm. Fais de même avec le morceau orange.`,
              solution: `L'aire de chaque morceau est le produit de la hauteur par sa largeur.\n\n- Morceau bleu : $${A} = ${h} \\times ${ax}$. Sa largeur est $${ax}$.\n- Morceau orange : $${B} = ${h} \\times ${b}$. Sa largeur est $${b}$.\n\nLa largeur totale est **$${ax} + ${b}$** (en cm).\n\n**L'aire du grand rectangle a donc deux écritures** : $${A} + ${B} = ${h}(${ax} + ${b})$. On a factorisé.`,
              fautes: [
                { a: `${A}+${B}`, m: 'Cette expression est l\'aire totale. On cherche la largeur : l\'aire est le produit de la hauteur par la largeur.' },
                { a: enX ? `${ax}^2+${b}` : [`${ax}+${k * b}`, `${k * a}x+${b}`], m: 'Tu as cherché la largeur d\'un seul morceau, et gardé l\'aire de l\'autre. La hauteur est la même pour les deux morceaux.' },
                { a: `${a + b}x`, m: `${enX ? 'Vérifie la largeur du morceau orange. Ensuite, un' : 'Un'} terme en $x$ et un nombre ne se regroupent pas en un seul terme : la somme des deux largeurs reste une somme.` }
              ]
            });
          },
          () => { // un facteur commun numérique, parfois caché : 37 = 37 × 1
            const k = cherche(() => rnd(12, 98), (n) => n % 10 > 0), N = pick([10, 100, 100, 100, 1000]), b = cherche(() => rnd(2, 48), (n) => n % 10 > 0 && n !== k && 100 - n !== k), cas = rnd(0, 3);
            const [calcul, detail, parenthese, fautes] = [
              () => [`${k} \\times ${nb(N - 1)} + ${k}`, `${k} \\times ${nb(N - 1)} + ${k} \\times 1`, `(${nb(N - 1)} + 1)`, [
                [k * (N - 1), 'Tu as calculé le premier terme seulement : il reste un terme à ajouter.'],
                [k * (N - 1 + k), `Le second terme s'écrit $${k} \\times 1$ : dans la parenthèse, il laisse $1$, et non $${k}$.`]]],
              () => [`${k} \\times ${nb(N + 1)} - ${k}`, `${k} \\times ${nb(N + 1)} - ${k} \\times 1`, `(${nb(N + 1)} - 1)`, [
                [k * (N + 1), 'Tu as calculé le premier terme seulement : il reste un terme à soustraire.'],
                [N + 1, `Tu as retiré le facteur $${k}$ au lieu de soustraire un terme. Écris le second terme sous la forme $${k} \\times 1$.`]]],
              () => [`${k} \\times ${100 - b} + ${k} \\times ${b}`, null, `(${100 - b} + ${b})`, [
                [2 * k * 100, `Tu as ajouté aussi les deux facteurs $${k}$. Le facteur commun s'écrit une seule fois devant la parenthèse.`],
                [k * k * 100, `Tu as multiplié les deux facteurs $${k}$ entre eux. Le facteur commun s'écrit une seule fois devant la parenthèse.`]]],
              () => [`${k} \\times ${100 + b} - ${k} \\times ${b}`, null, `(${100 + b} - ${b})`, [
                [k * (100 + 2 * b), 'Entre les deux produits, il y a une soustraction : dans la parenthèse aussi.'],
                [100, `Le facteur commun $${k}$ ne disparaît pas : il reste devant la parenthèse.`]]]
            ][cas]();
            const resultat = k * (cas < 2 ? N : 100);
            return exo({
              title: 'Calculer de tête avec un facteur commun', skill: 'Factoriser pour calculer', answer: String(resultat), placeholder: 'Un nombre',
              statement: `Calculer **de tête**, sans poser d'opération :\n\n$$${calcul}$$`,
              hint1: 'Un même nombre est un facteur des deux termes. Écris-le devant une parenthèse, et regarde ce qui reste.',
              hint2: `${cas < 2 ? `Le second terme est $${k}$, soit $${k} \\times 1$. ` : ''}Le calcul devient $${k} \\times ${parenthese}$.`,
              solution: `Le facteur commun est $${k}$${cas < 2 ? `, car $${k} = ${k} \\times 1$` : ''}.${suite(calcul, ...(detail ? [detail] : []), `${k} \\times ${parenthese}`, `${k} \\times ${nb(cas < 2 ? N : 100)}`, nb(resultat))}Le résultat est **$${nb(resultat)}$**. Factoriser donne ici une multiplication facile.`,
              fautes: fautes.map(([a, m]) => ({ a: String(a), m }))
            });
          }
        ],
        2: [
          () => { // reconnaître a² - b² ; jamais un nombre qui ne soit pas un carré parfait
            const [a, b, c, d, e] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), m = rnd(2, 5), p = cherche(() => rnd(2, 9), (u) => G.gcd(u, m) === 1), n = rnd(1, 3); // m et p premiers entre eux : 16x² - 36 se factoriserait encore
            const oui = [
              [`x^2 - ${a * a}`, `C'est le carré de $x$ moins le carré de $${a}$ : on obtient $(x - ${a})(x + ${a})$.`],
              [`${b * b} - x^2`, `C'est le carré de $${b}$ moins le carré de $x$ : on obtient $(${b} - x)(${b} + x)$.`],
              [`${m * m}x^2 - ${p * p}`, `$${m * m}x^2 = (${m}x)^2$ et $${p * p} = ${p}^2$ : on obtient $(${m}x - ${p})(${m}x + ${p})$.`],
              [`(x + ${c})^2 - ${d * d}`, `C'est le carré de $x + ${c}$ moins le carré de $${d}$ : on obtient $(${poly([1, c - d])})(x + ${c + d})$.`],
              [`-${e * e} + x^2`, `C'est aussi $x^2 - ${e * e}$ : on obtient $(x - ${e})(x + ${e})$.`],
              [`1 - ${m * m}x^2`, `$1 = 1^2$ et $${m * m}x^2 = (${m}x)^2$ : on obtient $(1 - ${m}x)(1 + ${m}x)$.`]
            ];
            const non = [
              [`x^2 + ${c * c}`, `C'est une **somme** de deux carrés, pas une différence.`],
              [`x^2 - ${d * d}x`, `$${d * d}$ est un carré, mais $${d * d}x$ n'en est pas un. Ici, on factorise avec le facteur commun $x$.`],
              [`(x - ${b})^2`, 'C\'est le carré d\'une différence, et non une différence de deux carrés.'],
              [`-x^2 - ${e * e}`, `Les deux carrés ont le même signe : c'est l'opposé de la somme $x^2 + ${e * e}$.`]
            ];
            return plusieurs({
              titre: 'Différence de deux carrés, ou non ?', competence: 'Reconnaître une différence de deux carrés', sujet: 'On veut factoriser avec cette égalité :\n\n$$a^2 - b^2 = (a - b)(a + b)$$', question: 'Quelles expressions sont des différences de deux carrés ?',
              indice: 'Il faut deux carrés, et un signe $-$ entre les deux. L\'ordre des termes peut changer.',
              indice2: `Il faut garder $${n}$ expression${n > 1 ? 's' : ''}. Pour chaque terme, demande-toi : c'est le carré de quoi ?`
            }, tire(oui, n), tire(non, 4 - n), [
              avec(/^\$x\^2 \+/, 'Parmi tes choix, il y a une **somme** de deux carrés. L\'égalité ne sert que pour une différence.'),
              avec(/^\$\(x - \d+\)\^2\$$/, 'Tu as gardé le carré d\'une différence. Compare $(5 - 2)^2 = 9$ et $5^2 - 2^2 = 21$ : ce ne sont pas les mêmes calculs.'),
              avec(/\dx\$$/, 'Dans l\'un de tes choix, un terme contient $x$ sans exposant : son nombre est un carré, mais pas le terme entier.'),
              avec(/^\$-x/, 'Dans l\'un de tes choix, les deux carrés sont soustraits : chacun a un signe moins devant lui. Dans une différence, un seul est soustrait.'),
              [(t, v) => v && !/^\$-/.test(t), 'Tes choix sont justes, mais il en manque un. L\'ordre des termes peut changer : $-4 + y^2 = y^2 - 4$.']
            ]);
          },
          () => { // quatre découpages, toujours les mêmes quatre choix : la figure décide
            const b = rnd(2, 9), cas = rnd(0, 3), X = 124, B = 38;
            const [dit, dessin, pourquoi] = [
              () => [`Un carré de côté x. Dans un coin, un carré de côté ${b} est enlevé. La partie bleue est tout ce qui reste.`,
                rect(X - B, X - B, B, B, OTE) + polygone([[0, 0], [X, 0], [X, X - B], [X - B, X - B], [X - B, X], [0, X]], BLEU) + gros(X + 15, X - B / 2, b) + gros(X - B / 2, X + 14, b),
                `On enlève un carré de côté $${b}$ à un carré de côté $x$. L'aire bleue est $x^2 - ${b * b}$. C'est une différence de deux carrés : $x^2 - ${b * b} = (x - ${b})(x + ${b})$.`],
              () => [`Un carré de côté x. À droite et en bas, on enlève une bande de largeur ${b}. La partie bleue est le carré qui reste.`,
                rect(0, 0, X, X, OTE) + rect(0, 0, X - B, X - B, BLEU) + gros(X + 15, X - B / 2, b) + gros(X - B / 2, X + 14, b),
                `La partie bleue est un carré. Son côté est $x - ${b}$, donc son aire est $(x - ${b})(x - ${b}) = (x - ${b})^2$.`],
              () => [`Un carré de côté x. À droite, on enlève une bande de largeur ${b}, sur toute la hauteur. La partie bleue est le rectangle qui reste.`,
                rect(0, 0, X, X, OTE) + rect(0, 0, X - B, X, BLEU) + gros(X - B / 2, X + 14, b),
                `La partie bleue est un rectangle. Sa hauteur est $x$ et sa largeur $x - ${b}$, donc son aire est $x(x - ${b})$.`],
              () => [`Un carré de côté x, prolongé à droite par une bande de largeur ${b}, sur toute la hauteur. La partie bleue est le rectangle entier.`,
                rect(0, 0, X + B, X, BLEU) + L(X, 0, X, X, { c: C.gris, w: 1.6, d: '5 4' }) + gros(X + B / 2, X + 14, b),
                `La partie bleue est un rectangle. Sa hauteur est $x$ et sa largeur $x + ${b}$, donc son aire est $x(x + ${b})$.`]
            ][cas]();
            const choix = [
              [`$(x - ${b})(x + ${b})$`, `$(x - ${b})(x + ${b})$ se développe en $x^2 - ${b * b}$ : c'est un carré de côté $x$ auquel on enlève un petit carré de côté $${b}$.`],
              [`$(x - ${b})^2$`, `$(x - ${b})^2$ est l'aire d'un carré de côté $x - ${b}$. La partie bleue n'est pas ce carré.`],
              [`$x(x - ${b})$`, `$x(x - ${b})$ est l'aire d'un rectangle de côtés $x$ et $x - ${b}$. La partie bleue n'est pas ce rectangle.`],
              [`$x(x + ${b})$`, `$x(x + ${b})$ est l'aire d'un rectangle de côtés $x$ et $x + ${b}$. La partie bleue n'est pas ce rectangle.`]
            ];
            return qcm({
              title: 'Quelle écriture pour l\'aire bleue ?', skill: 'Associer une aire et une expression factorisée', bon: choix[cas][0], faux: choix.filter((c, i) => i !== cas),
              statement: `Les longueurs sont en cm. En pointillés : ${cas === 3 ? 'le bord du carré de départ' : 'ce qui est enlevé'}.${fig(dit, mesure(0, -10, X, -10) + gros(X / 2, -25, 'x') + mesure(-10, 0, -10, X) + gros(-24, X / 2, 'x') + dessin)}Quelle expression donne l'aire de la partie bleue, en cm² ?`,
              hint1: 'Écris d\'abord cette aire à ta façon : un seul rectangle, ou un carré moins un autre morceau ?',
              hint2: ['Aire du grand carré moins aire du petit carré : quelle propriété permet de factoriser cette différence ?', `La partie bleue est un carré. Calcule son côté à partir de $x$ et de $${b}$.`, `La partie bleue est un rectangle de hauteur $x$. Calcule sa largeur à partir de $x$ et de $${b}$.`, `La partie bleue est un rectangle de hauteur $x$. Calcule sa largeur à partir de $x$ et de $${b}$.`][cas],
              solution: tenir(`${pourquoi}\n\nLa bonne expression est **${choix[cas][0]}**.`)
            });
          },
          () => { // les lignes d'une factorisation, jusqu'à la forme complète
            const carre = rnd(0, 1), k = rnd(2, 5);
            let A, etapes, retenir;
            if (carre) {
              const [a, b] = cherche(() => [rnd(1, 9), rnd(2, 9)], ([u, v]) => (v - u) % 2 === 0 && u !== v && u % 2 === 1), m = (b - a) / 2, p = (a + b) / 2, f = (u) => `x ${u < 0 ? '-' : '+'} ${Math.abs(u)}`;
              A = `(2x + ${a})^2 - ${b * b}`;
              etapes = [`Comme $${b * b} = ${b}^2$, on reconnaît $a^2 - b^2$, avec $a = 2x + ${a}$ et $b = ${b}$.`, `$A = [(2x + ${a}) - ${b}][(2x + ${a}) + ${b}]$`, `$A = (${poly([2, -2 * m])})(2x + ${2 * p})$`, `$A = 2(${f(-m)}) \\times 2(${f(p)})$`, `$A = 4(${f(-m)})(${f(p)})$`];
              retenir = 'Une différence de deux carrés donne deux parenthèses. On regarde encore chacune d\'elles : elle peut cacher un facteur commun.';
            } else {
              const [a, c, m, e, g] = cherche(() => [rnd(2, 9), rnd(1, 4), rnd(1, 9), rnd(1, 9), rnd(1, 7)], ([t, u, v, w, z]) => w === k * z - v && z !== t && G.gcd(u + k, v) === 1 && u + k < 9 && w !== v);
              A = `(x + ${a})(${poly([c + k, m])}) - (x + ${a})(${poly([c, -e])})`;
              etapes = [`$x + ${a}$ est un facteur des deux termes : on l'écrit devant un crochet.`, `$A = (x + ${a})[(${poly([c + k, m])}) - (${poly([c, -e])})]$`, `$A = (x + ${a})[${poly([c + k, m])} - ${poly([c, 0])} + ${e}]$`, `$A = (x + ${a})(${k}x + ${k * g})$`, `$A = ${k}(x + ${a})(x + ${g})$`];
              retenir = 'Après un signe $-$, on garde la parenthèse dans un crochet. On change ses signes à la ligne suivante.';
            }
            return ordre({
              titre: 'Remettre dans l\'ordre une factorisation', competence: 'Organiser une factorisation complète', redaction: true,
              sujet: `Voici, dans le désordre, les étapes de la factorisation complète de $A$.\n\n$$${carre ? `A = ${A}` : `\\begin{aligned} A = {} & ${A.replace(' - (x', ' \\\\ & - (x')} \\end{aligned}`}$$`, etapes: etapes.map(tenir), retenir,
              indice: carre ? 'Commence par reconnaître les deux carrés. Termine par la forme qui a un seul nombre devant.' : 'Commence par repérer le facteur commun. Termine par la forme qui a un nombre devant et deux parenthèses simples.'
            });
          }
        ],
        3: [
          () => { // trois écritures égales : une parenthèse devient un nombre rond dans une seule
            const N = pick([50, 100, 100, 100, 1000]), cas = rnd(0, 2), [h, m] = cherche(() => [rnd(-6, 6, [0]), rnd(2, 9)], ([u, v]) => v !== Math.abs(u) && (u + [0, v, -v][cas]) % 10 !== 0);
            const x0 = N + h + [0, m, -m][cas], autre = N + [0, 2 * m, -2 * m][cas], f = (u) => (u < 0 ? `(${nb(x0)} - ${-u})` : `(${nb(x0)} + ${u})`);
            const developpee = poly([1, -2 * h, h * h - m * m]), carre = `(${poly([1, -h])})^2 - ${m * m}`, produit = `(${poly([1, -h - m])})(${poly([1, m - h])})`;
            const ronde = [-h, -h - m, m - h][cas], calcul = [`${f(-h)}^2 - ${m * m}`, `${f(-h - m)}${f(m - h)}`, `${f(-h - m)}${f(m - h)}`][cas], resultat = cas ? N * autre : N * N - m * m;
            return exo({
              title: 'Choisir l\'écriture la plus pratique', skill: 'Choisir entre forme développée et forme factorisée', answer: String(resultat), placeholder: 'Un nombre',
              statement: `Voici trois écritures de la même expression $A$. Elles sont égales pour tous les nombres $x$.\n\n$$\\begin{aligned} A &= ${developpee} \\\\ A &= ${carre} \\\\ A &= ${produit} \\end{aligned}$$\n\n**Calculer $A$ pour $x = ${nb(x0)}$**, sans calculatrice, avec l'écriture la plus pratique.`,
              hint1: `Remplace $x$ par $${nb(x0)}$ dans chaque parenthèse. L'une d'elles devient un nombre très simple.`,
              hint2: `$${nb(x0)} ${ronde < 0 ? '-' : '+'} ${Math.abs(ronde)} = ${nb(N)}$ : choisis l'écriture qui contient $${poly([1, ronde])}$.`,
              solution: `On cherche l'écriture où une parenthèse devient un nombre rond.\n\n$${nb(x0)} ${ronde < 0 ? '-' : '+'} ${Math.abs(ronde)} = ${nb(N)}$, on choisit donc $A = ${cas ? produit : carre}$ :${suite(calcul, ...(cas ? [cas === 1 ? `${nb(N)} \\times ${nb(autre)}` : `${nb(autre)} \\times ${nb(N)}`] : [`${nb(N)}^2 - ${m * m}`, `${nb(N * N)} - ${m * m}`]), nb(resultat))}Pour $x = ${nb(x0)}$, on a **$A = ${nb(resultat)}$**.\n\nAvec la première écriture, il faudrait calculer $${nb(x0)}^2$ : c'est plus long.`,
              fautes: cas ? [
                { a: String(N + autre), m: 'Tu as ajouté les valeurs des deux parenthèses. Entre deux parenthèses qui se suivent, il y a une multiplication.' },
                { a: String(N * N), m: `Tu as pris $${nb(N)}$ pour les deux parenthèses. Elles sont différentes : calcule aussi la valeur de l'autre.` }
              ] : [
                { a: String(N * N), m: `Tu as calculé le carré de la parenthèse. L'écriture choisie n'est pas finie : il reste $${m * m}$ à soustraire.` },
                { a: String((N - m) ** 2), m: `Tu as soustrait $${m}$ avant d'élever au carré. Ici, on calcule d'abord le carré de la parenthèse, puis on soustrait $${m * m}$.` }
              ]
            });
          },
          () => { // aire entre deux cercles : pi en facteur, puis a² - b²
            const cas = rnd(0, 2), u = ['cm', 'm', 'mm'][cas], [e, r] = cherche(() => (cas === 1 ? [rnd(2, 5), rnd(6, 28)] : [rnd(2, 20), rnd(5, 60)]), ([x, y]) => y >= 1.2 * x && ((2 * y + x) % 10 === 0 || (cas === 1 && x < 4 && y < 16)));
            const R = r + e, N = R * R - r * r, q = Math.max(44, Math.min(64, 80 * r / R)), w = 80 * Math.SQRT1_2;
            const figure = fig(`Deux cercles de même centre. Rayon du petit cercle : ${r} ${u}. ${cas === 1 ? 'Largeur de la partie bleue' : 'Rayon du grand cercle'} : ${cas === 1 ? e : R} ${u}. La partie comprise entre les deux cercles est bleue.`,
              cercle(0, 0, 80, { fond: C.bleu, f: 0.25, w: 1.8 }) + cercle(0, 0, q, { fond: C.fond, f: 1, w: 1.8 }) + L(0, 0, -q, 0) + gros(-q / 2, -14, `${r} ${u}`, { t: 14 })
              + (cas === 1 ? L(q, 0, 80, 0, { c: C.rouge, w: 3 }) + gros(88, 0, `${e} ${u}`, { a: 'start', c: C.rouge }) : L(0, 0, w, -w, { c: C.rouge }) + gros(w + 6, -w - 4, `${R} ${u}`, { a: 'start', c: C.rouge })) + point([0, 0]));
            return exo({
              title: 'L\'aire entre deux cercles', skill: 'Factoriser pour calculer une aire', answer: `${N}π`, placeholder: 'Ex. : 12π',
              statement: `${[`La zone bleue d'une cible est comprise entre deux cercles de même centre, de rayons $${R}$ cm et $${r}$ cm.`, `Une allée de $${e}$ m de large, en bleu, fait le tour d'un bassin rond de rayon $${r}$ m.`, `Une rondelle en métal, en bleu, est un disque de rayon $${R}$ mm. Son trou a pour rayon $${r}$ mm et le même centre.`][cas]}${figure}**Calculer l'aire de la partie bleue, en ${u}², sans calculatrice.**\n\n*Donner la valeur exacte, avec $\\pi$.*`,
              hint1: `${cas === 1 ? 'Commence par le rayon du grand cercle. Écris ensuite' : 'Écris'} l'aire bleue comme une différence de deux aires. Quel est le facteur commun ?`,
              hint2: `L'aire est $\\pi \\times ${R}^2 - \\pi \\times ${r}^2 = \\pi(${R}^2 - ${r}^2)$. Dans la parenthèse, reconnais une différence de deux carrés.`,
              solution: `${cas === 1 ? `Le grand cercle a pour rayon $${r} + ${e} = ${R}$ m. ` : ''}L'aire bleue est l'aire du grand disque moins celle du petit :${suite(`\\pi \\times ${R}^2 - \\pi \\times ${r}^2`, `\\pi(${R}^2 - ${r}^2)`, `\\pi(${R} - ${r})(${R} + ${r})`, `\\pi \\times ${e} \\times ${R + r}`, `${nb(N)}\\pi`)}L'aire de la partie bleue est **$${nb(N)}\\pi$ ${u}²**.\n\nOn a factorisé deux fois : avec le facteur commun $\\pi$, puis avec la différence de deux carrés.`,
              fautes: [
                { a: `${e * e}π`, m: cas === 1 ? `C'est l'aire d'un disque de rayon $${e}$ m. Or $${e}$ m est la largeur de l'allée : son aire est la différence des aires de deux disques.` : 'Tu as soustrait les deux rayons, puis élevé le résultat au carré. Chaque rayon s\'élève d\'abord au carré : la différence vient après.' },
                ...(cas === 1 ? [{ a: `${Math.abs(r * r - e * e)}π`, m: `$${e}$ m est la largeur de l'allée, pas un rayon. Cherche le rayon du grand cercle, celui qui entoure l'allée.` }] : []),
                { a: `${R * R + r * r}π`, m: 'Tu as ajouté les aires des deux disques. Le petit disque ne fait pas partie de la zone bleue : on l\'enlève.' },
                { a: String(N), m: 'Tu as bien trouvé la différence des deux carrés, mais l\'aire d\'un disque de rayon $r$ est $\\pi r^2$ : que devient $\\pi$ ?' }
              ]
            });
          },
          () => { // toutes les propositions sont des produits ; certaines parenthèses se factorisent encore
            const [a, b, c] = tire([2, 3, 4, 5, 6, 7, 8, 9], 3), [k, l] = tire([2, 3, 5, 7], 2), m = rnd(2, 5), [s, t] = cherche(() => [rnd(2, 5), rnd(2, 9)], ([y, z]) => G.gcd(y, z) === 1), n = rnd(1, 3);
            const finies = [
              [`${k}(x - ${a})(x + ${a})`, `Ni $x - ${a}$ ni $x + ${a}$ ne se factorise.`],
              [`(${m}x + 1)(x - ${b})`, `Les termes de $${m}x + 1$ n'ont pas de facteur commun, ceux de $x - ${b}$ non plus.`],
              [`${l}x(${s}x - ${t})`, `Les termes de $${s}x - ${t}$ n'ont pas de facteur commun.`],
              [`(x + ${c})^2`, `C'est $(x + ${c})(x + ${c})$, et $x + ${c}$ ne se factorise pas.`],
              [`${k}(${s}x + ${t})`, `Les termes de $${s}x + ${t}$ n'ont pas de facteur commun.`]
            ];
            const aFinir = [
              [`(${k}x + ${k * a})(x - ${b})`, `$${k}x + ${k * a} = ${k}(x + ${a})$ : on peut écrire $${k}(x + ${a})(x - ${b})$.`],
              [`${l}(x^2 - ${c * c})`, `$x^2 - ${c * c}$ est une différence de deux carrés : on peut écrire $${l}(x - ${c})(x + ${c})$.`],
              [`x(${k * s}x - ${k * t})`, `Dans la parenthèse, $${k}$ est encore commun : on peut écrire $${k}x(${s}x - ${t})$.`],
              [`${k}(${l * s}x + ${l * t})`, `Dans la parenthèse, $${l}$ est encore commun : on peut écrire $${k * l}(${s}x + ${t})$.`],
              [`${l}(x^2 + ${b}x)`, `Dans la parenthèse, $x$ est encore commun : on peut écrire $${l}x(x + ${b})$.`]
            ];
            return plusieurs({
              titre: 'Factorisation terminée ?', competence: 'Aller au bout d\'une factorisation', sujet: 'Toutes ces expressions sont des produits. Mais une factorisation est **complète** seulement quand aucune parenthèse ne se factorise encore.', question: 'Quelles factorisations sont complètes ?',
              indice: 'Regarde chaque parenthèse toute seule : ses termes ont-ils un facteur commun ? Est-ce une différence de deux carrés ?',
              indice2: `Il y a $${n}$ factorisation${n > 1 ? 's complètes' : ' complète'}. Un facteur commun peut être un nombre ou $x$.`
            }, tire(finies, n), tire(aFinir, 4 - n), [
              avec(/x\^2 - /, 'Dans l\'un de tes choix, la parenthèse contient $x^2$ moins un nombre au carré. Quelle propriété s\'applique ?'),
              avec(/x\^2 \+ /, 'Dans l\'un de tes choix, les deux termes de la parenthèse contiennent $x$ : un facteur commun n\'est pas toujours un nombre.'),
              ...[/^\$\(\d/, /^\$x\(/, /^\$\d\(\d/].map((f) => avec(f, 'Dans l\'un de tes choix, une parenthèse a deux termes divisibles par un même nombre : ce facteur commun peut encore être mis devant.')),
              [(x, v) => v && !/\)\^2\$/.test(x), 'Tes choix sont justes, mais il en manque un. Un carré est un produit de deux parenthèses égales : se factorisent-elles encore ?'],
              [() => true, 'Tu as tout gardé. Ce sont bien des produits, mais au moins une parenthèse se factorise encore : cherche un facteur commun à ses termes.']
            ]);
          }
        ],
        4: [
          () => { // chaque différence de carrés voisins est la somme des deux nombres
            const p = rnd(5, 10), m = rnd(1, 40), n = m + 2 * p - 1, S = p * (n + m);
            return exo({
              title: 'Défi : une longue suite de carrés', skill: 'Factoriser pour simplifier un long calcul', answer: String(S), placeholder: 'Un nombre',
              statement: `Dans ce calcul, les signes $-$ et $+$ alternent, et les nombres diminuent de $1$ en $1$.\n\n$$\\begin{aligned} S = {} & ${n}^2 - ${n - 1}^2 + ${n - 2}^2 - ${n - 3}^2 \\\\ & + \\dots + ${m + 1}^2 - ${m}^2 \\end{aligned}$$\n\n**Calculer $S$, sans calculer les carrés.**`,
              hint1: `Groupe les termes deux par deux : $${n}^2 - ${n - 1}^2$, puis $${n - 2}^2 - ${n - 3}^2$. Factorise chaque différence : que vaut le premier facteur ?`,
              hint2: `$${n}^2 - ${n - 1}^2 = (${n} - ${n - 1})(${n} + ${n - 1}) = ${n} + ${n - 1}$. Il reste à additionner tous les entiers de $${m}$ à $${n}$.`,
              solution: `**Chaque différence se factorise.**\n\n- $${n}^2 - ${n - 1}^2 = (${n} - ${n - 1})(${n} + ${n - 1}) = ${n} + ${n - 1}$\n- $${n - 2}^2 - ${n - 3}^2 = ${n - 2} + ${n - 3}$, et ainsi de suite jusqu'à $${m + 1} + ${m}$.\n\n$S$ est donc la somme des $${2 * p}$ entiers de $${m}$ à $${n}$.\n\n**On ajoute le plus grand et le plus petit, puis les deux suivants.**\n\n- $${n} + ${m} = ${n + m}$\n- $${n - 1} + ${m + 1} = ${n + m}$, et ainsi de suite.\n\nIl y a $${p}$ groupes, et chacun vaut $${n + m}$ : $S = ${p} \\times ${n + m} = ${S}$.\n\nLe calcul donne **$S = ${S}$**.`,
              fautes: [
                { a: String(p), m: 'Dans chaque différence, le facteur $a - b$ vaut bien $1$. Mais il est multiplié par l\'autre facteur, $a + b$.' },
                { a: String(n * n - m * m), m: 'Tu as gardé seulement le premier et le dernier carré. Les autres ne s\'annulent pas : ils sont tous différents.' },
                { a: String(2 * S), m: `Pour additionner ces $${2 * p}$ entiers, on les groupe deux par deux. Compte bien le nombre de groupes.` }
              ]
            });
          },
          () => { // p premier : un seul produit d'entiers, donc a - b = 1 et a + b = p
            const p = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113]), a = (p + 1) / 2, b = a - 1;
            return exo({
              title: 'Défi : un nombre premier, différence de deux carrés', skill: 'Utiliser une factorisation avec des entiers', answer: `(${a};${b})`, placeholder: '(a ; b)',
              statement: `Le nombre $${p}$ est premier : ses seuls diviseurs positifs sont $1$ et $${p}$.\n\nTrouver les deux entiers positifs $a$ et $b$ tels que :\n\n$$a^2 - b^2 = ${p}$$\n\n*Répondre sous la forme (a ; b).*`,
              hint1: 'Factorise $a^2 - b^2$. Les deux facteurs sont des entiers : que sait-on de leur produit ?',
              hint2: `$(a - b)(a + b) = ${p}$, et le seul produit possible est $1 \\times ${p}$. Quel facteur est le plus petit ?`,
              solution: `On factorise : $(a - b)(a + b) = ${p}$. Les deux facteurs sont des entiers positifs, et $${p}$ est premier. Le seul produit possible est $1 \\times ${p}$.\n\nComme $a - b$ est plus petit que $a + b$, on a $a - b = 1$ et $a + b = ${p}$.\n\n- $a - b = 1$ : les deux nombres se suivent, $a = b + 1$.\n- $a + b = ${p}$ devient $2b + 1 = ${p}$, donc $b = ${b}$ et $a = ${a}$.\n\nLa réponse est **(${a} ; ${b})**.\n\n**Contrôle** : $${a}^2 - ${b}^2 = ${nb(a * a)} - ${nb(b * b)} = ${p}$.`,
              fautes: [
                { a: `(${p};1)`, m: `$${p}$ et $1$ sont les deux facteurs, c'est-à-dire $a + b$ et $a - b$. Il reste à trouver $a$ et $b$.` },
                { a: `(${p - 1};1)`, m: `La somme de tes deux nombres est bien $${p}$. Mais la différence $a - b$ doit valoir $1$.` },
                { a: `(${b};${a})`, m: 'Le carré de $a$ doit être le plus grand des deux, puisque la différence $a^2 - b^2$ est positive.' }
              ]
            });
          },
          () => { // Pythagore, puis p² - h² = (p - h)(p + h) avec p + h connu
            const [H, d] = cherche(() => [rnd(5, 24), rnd(2, 18)], ([u, v]) => v >= 0.3 * u && v <= 0.7 * u && (50 * v * v) % u === 0), diff = d * d / H, h = (H - diff) / 2, p = H - h; // hauteurs avec deux décimales au plus
            const quoi = pick(H > 15 ? ['Un arbre', 'Un mât'] : ['Un bambou', 'Un mât', 'Un poteau']), k = Math.min(165 / H, 215 / d), D = d * k, Y = h * k;
            const figure = fig(`Une tige verticale de ${H} m est cassée. La partie qui reste debout est marquée d'un point d'interrogation. La partie penchée relie le haut de cette partie au sol. Au sol, la distance entre le pied et la pointe est ${d} m. En pointillés, la tige avant la casse.`,
              L(-34, 0, D + 26, 0, { c: C.gris, w: 1.6 }) + L(0, -Y, 0, -H * k, { c: C.gris, w: 2, d: '5 4' }) + L(0, 0, 0, -Y, { c: C.bleu, w: 4 }) + L(0, -Y, D, 0, { c: C.orange, w: 4 }) + droit([0, 0], [0, -Y], [D, 0])
              + mesure(-14, 0, -14, -H * k) + gros(-22, -H * k / 2, `${H} m`, { a: 'end' }) + gros(15, -Y / 2, '?', { c: C.bleu, h: 1 }) + mesure(0, 14, D, 14) + gros(D / 2, 32, `${d} m`));
            return exo({
              title: 'Défi : cassé par le vent', skill: 'Factoriser avec le théorème de Pythagore', answer: G.formatDecimal(h, { text: true }), placeholder: 'Un nombre',
              statement: `${quoi} vertical de $${H}$ m est cassé par le vent. La partie du haut n'est pas détachée : sa pointe touche le sol, à $${d}$ m du pied.${figure}**À quelle hauteur est-il cassé, en m ?**`,
              hint1: 'Note $h$ la partie debout et $p$ la partie penchée. Écris deux égalités : leur somme, puis le théorème de Pythagore.',
              hint2: `$p + h = ${H}$ et $p^2 - h^2 = ${d}^2$. Factorise $p^2 - h^2$ : l'un des deux facteurs est déjà connu.`,
              solution: `On note $h$ la partie debout et $p$ la partie penchée, en m. À elles deux, elles mesurent $${H}$ m : $p + h = ${H}$.\n\nLe triangle est rectangle, et $p$ est l'hypoténuse. D'après le théorème de Pythagore, $p^2 = h^2 + ${d}^2$, donc $p^2 - h^2 = ${d * d}$.\n\n**On factorise** : $(p - h)(p + h) = ${d * d}$. Or $p + h = ${H}$, donc $p - h = ${d * d} \\div ${H} = ${nb(diff)}$.\n\nLa somme des deux longueurs est $${H}$, leur différence est $${nb(diff)}$. On enlève la différence à la somme : il reste deux fois $h$. Donc $h = (${H} - ${nb(diff)}) \\div 2 = ${nb(h)}$.\n\nLa cassure est à **$${nb(h)}$ m** du sol.\n\n**Contrôle** : $p = ${nb(p)}$, et $${nb(h)}^2 + ${d}^2 = ${nb(+(h * h + d * d).toFixed(6))} = ${nb(p)}^2$.`,
              fautes: [
                { a: G.formatDecimal(p, { text: true }), m: 'Tu as trouvé la longueur de la partie penchée. On demande la hauteur de la partie restée debout.' },
                { a: G.formatDecimal(diff, { text: true }), m: 'Tu as trouvé la différence entre les deux parties. Avec leur somme et leur différence, on peut trouver chacune.' },
                { a: String(H - d), m: `Les $${d}$ m sont mesurés au sol : ce n'est pas la longueur de la partie penchée. Celle-ci est l'hypoténuse d'un triangle rectangle.` }
              ]
            });
          },
          () => { // prouver avec une factorisation, ou trouver un contre-exemple
            const [a, b, c] = tire([2, 3, 4, 5, 6, 7, 8, 9], 3), [k, l] = tire([3, 5, 7, 9], 2), j = rnd(1, 4), m = rnd(2, 5), n = rnd(1, 3);
            const vraies = [
              [`$(n + ${k})^2 - n^2$ est un multiple de $${k}$.`, `$(n + ${k})^2 - n^2 = [(n + ${k}) - n][(n + ${k}) + n] = ${k}(2n + ${k})$.`],
              [`$n^2 + ${a}n$ est un multiple de $n + ${a}$.`, `$n^2 + ${a}n = n(n + ${a})$.`],
              ['$n^2 + n$ est un nombre pair.', '$n^2 + n = n(n + 1)$. De deux entiers qui se suivent, l\'un est pair : leur produit est pair.'],
              [`$${m * m}n^2 - 1$ est un multiple de $${m}n + 1$.`, `$${m * m}n^2 - 1 = (${m}n)^2 - 1^2 = (${m}n - 1)(${m}n + 1)$.`],
              [`$(n + ${2 * j})^2 - n^2$ est un multiple de $${4 * j}$.`, `$(n + ${2 * j})^2 - n^2 = ${2 * j}(2n + ${2 * j}) = ${4 * j}(n + ${j})$.`]
            ];
            const fausses = [
              [`$(n + ${l})^2 - n^2$ est un multiple de $${2 * l}$.`, `Pour $n = 1$, on trouve $${(1 + l) ** 2} - 1 = ${l * l + 2 * l}$, qui n'est pas un multiple de $${2 * l}$.`],
              [`$n^2 + ${b}n$ est un multiple de $${b}$.`, `Pour $n = 1$, on trouve $1 + ${b} = ${1 + b}$, qui n'est pas un multiple de $${b}$.`],
              [`$n^2 + ${c}$ est un multiple de $n + ${c}$.`, `C'est vrai pour $n = 1$, mais pas pour $n = 2$ : $4 + ${c} = ${4 + c}$ n'est pas un multiple de $2 + ${c} = ${2 + c}$.`],
              ['$4n^2 - 1$ est un nombre premier.', '$4n^2 - 1 = (2n - 1)(2n + 1)$. Pour $n = 1$, on trouve $3$, qui est premier. Mais pour $n = 2$, on trouve $3 \\times 5 = 15$.']
            ];
            return plusieurs({
              titre: 'Défi : toujours un multiple ?', competence: 'Démontrer avec une factorisation, trouver un contre-exemple', sujet: '$n$ désigne un entier positif. On cherche ce qui est vrai **pour tous** les entiers $n$.', question: 'Quelles affirmations sont toujours vraies ?',
              indice: 'Essaie $n = 1$, puis $n = 2$ : un seul échec suffit pour écarter une affirmation. Pour celles qui résistent, factorise.',
              indice2: `Il faut garder $${n}$ affirmation${n > 1 ? 's' : ''}. Un multiple se voit dans une forme factorisée : $15n + 20 = 5(3n + 4)$ est un multiple de $5$.`
            }, tire(vraies, n), tire(fausses, 4 - n), [
              ...[/premier|n\^2 \+ \d+\$/, /premier/, /n\^2 \+ \d+\$/].map((f) => avec(f, 'Un essai réussi avec $n = 1$ ne prouve rien. Reprends chacun de tes choix avec $n = 2$ et $n = 3$.')),
              [(t, v) => v && !/pair/.test(t), 'Tes choix sont justes, mais il en manque un. Factorise $n^2 + n$, puis essaie plusieurs valeurs : que remarques-tu ?'],
              avec(/^\$\(/, 'L\'un de tes choix est faux dès $n = 1$. Remplace $n$ par $1$ dans chaque expression, et calcule vraiment.'),
              avec(/^\$n\^2 \+ \d+n\$ est un multiple de \$\d/, 'Dans l\'un de tes choix, un terme est toujours un multiple du nombre proposé, mais $n^2$ ne l\'est pas toujours. Vérifie avec $n = 1$.')
            ]);
          }
        ]
      };
    }
  });
})();

/**
 * Exercices générés supplémentaires de la filière véto (BCPST), chapitres veto-08 à veto-13 : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice ; generateForChapter (js/generatorsCore.js) en tire une grande
 * partie des questions (COMPLEMENT_RATE_SUP). Recalcul indépendant de chaque famille : scripts/tests/sup_verify_vetob.js, lancé par
 * test_complements_sup.js. Les autres chapitres sont dans js/complementsVeto.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
  /** Borne supérieure 1 d'une intégrale, classe C^1 : écrites {{1}}, pour ne pas les confondre avec un exposant 1 inutile */
  const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
  const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
  const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
  const qa = (n, d) => G.fracAnswer(n, d);
  const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
  const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
  const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
  /** Coefficient devant une lettre : 1 → « », -1 → « - » */
  const co = (a) => G.formatCoef(a);
  const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const col = (v) => mat(v.map((x) => [x]));
  const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
  const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
  const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
  const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
  const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
  const TRIPLET = '\n\n*Écrire un triplet, par exemple (3 ; -2 ; 0).*';
  const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
  /** Plusieurs bonnes réponses : deux banques [proposition, justification], une à trois justes sur quatre */
  const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
  const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
  const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  /** Flèche de (x1, y1) à (x2, y2), en pixels */
  const fleche = (x1, y1, x2, y2, c = BLUE) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 10 * Math.cos(a + t))},${R2(y2 - 10 * Math.sin(a + t))}`;
    return L(x1, y1, x2, y2, { c, w: 2.6 }) + `<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
  /** Repère quadrillé de pas 1 : u et v pixels par unité */
  const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
    const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
    let b = '';
    for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
    for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
    b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
    return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
  };

  // ===================================================================== veto-08 : systèmes et matrices
  const mul08 = (A, B) => A.map((l) => B[0].map((_, j) => total(l.map((x, k) => x * B[k][j]))));
  const coefTransition08 = () => {
    const c = suite(3, () => { let a, b; do { a = rnd(0, 8); b = rnd(0, 8); } while (a + b > 9 || a + b < 2); return [a, b, 10 - a - b]; }), i = rnd(0, 2), j = rnd(0, 2);
    if (!c[j][i]) return coefTransition08();
    const M = suite(3, (l) => suite(3, (k) => (l === i && k === j ? 'a' : nb(c[k][l] / 10)))), et = pick([['sain', 'malade', 'guéri'], ['jeune', 'adulte', 'âgé'], ['en forêt', 'en prairie', 'au bord du lac']]);
    return exo({
      title: 'Coefficient manquant d\'une matrice de transition', skill: 'Utiliser la somme des colonnes',
      statement: r`Un animal est ${et[0]} (état 1), ${et[1]} (état 2) ou ${et[2]} (état 3). Le coefficient de la ligne $i$ et de la colonne $j$ de $M$ est la probabilité de passer de l'état $j$ à l'état $i$ en une étape :

$$M = ${mat(M)}$$

**Calcule $a$.**${DEC}`, answer: txt(c[j][i] / 10), placeholder: 'Un nombre décimal',
      hint1: r`Un animal dans l'état $${j + 1}$ passe forcément dans l'un des trois états.`, hint2: r`Avec cette convention, c'est la somme de chaque **colonne** qui vaut $1$.`,
      solution: r`La colonne $${j + 1}$ contient les probabilités de passer de l'état $${j + 1}$ aux états $1$, $2$ et $3$. Leur somme vaut $1$.

Donc $a = 1 - ${suite(3).filter((l) => l !== i).map((l) => nb(c[j][l] / 10)).join(' - ')} = ${nb(c[j][i] / 10)}$. Sur une ligne, la somme n'a aucune raison de valoir $1$.`
    });
  };
  const secondaires08 = () => {
    const p = rnd(3, 6), rg = rnd(1, p - 1), n = Math.max(rg, rnd(2, 5)), zero = n - rg;
    return exo({
      title: 'Compter les inconnues secondaires', skill: 'Relier rang et nombre de paramètres',
      statement: r`On échelonne un système linéaire de $${n}$ équations à $${p}$ inconnues. ${zero ? `On obtient $${rg}$ pivot${rg > 1 ? 's' : ''} et $${zero}$ équation${zero > 1 ? 's' : ''} $0 = 0$` : `On obtient $${rg}$ pivots, un par équation`}. Il n'y a pas d'équation impossible.

**Combien de paramètres faut-il pour écrire toutes les solutions ?**`, answer: String(p - rg), placeholder: 'Un entier',
      hint1: r`Chaque pivot correspond à une inconnue principale. Que sont les autres inconnues ?`, hint2: r`Nombre d'inconnues secondaires : nombre d'inconnues moins le rang.`,
      solution: r`Le rang est le nombre de pivots : $${rg}$. Il y a donc $${rg}$ inconnue${rg > 1 ? 's' : ''} principale${rg > 1 ? 's' : ''} et $${p} - ${rg} = ${p - rg}$ inconnue${p - rg > 1 ? 's' : ''} secondaire${p - rg > 1 ? 's' : ''}.

On choisit librement les inconnues secondaires : ce sont les paramètres. Le système a une infinité de solutions. Le nombre d'équations de départ, $${n}$, ne suffit pas pour conclure.`
    });
  };
  const pivot08 = () => {
    const a = pick([1, 2, 3, -1, -2]), b = a * rnd(-4, 5, [0]), l1 = [a, rnd(-5, 5, [0]), rnd(-6, 9)], l2 = [b, rnd(-5, 5, [0]), rnd(-6, 9)], be = -b / a, li = ([x, y, c]) => `${poly([x, 0], 'x')} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}y = ${c}`, res = l2.map((x, i) => x + be * l1[i]);
    if (!res[1]) return pivot08();
    return exo({
      title: 'Choisir l\'opération de pivot', skill: 'Éliminer une inconnue',
      statement: r`Dans le système $\begin{cases} ${li(l1)} \\ ${li(l2)} \end{cases}$, on fait $L_2 \leftarrow L_2 + \beta L_1$ pour éliminer $x$ de la seconde équation.

La seconde équation devient $cy = d$. **Donne le triplet $(\beta ; c ; d)$.**${TRIPLET}`, answer: `(${be} ; ${res[1]} ; ${res[2]})`, placeholder: '(β ; c ; d)',
      hint1: r`Le coefficient de $x$ dans $L_2 + \beta L_1$ doit être nul.`, hint2: r`$${b} ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}\beta = 0$. Applique ensuite la même opération aux autres coefficients.`,
      solution: r`On veut $${b} ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}\beta = 0$, donc $\beta = ${be}$.

• Coefficient de $y$ : $${l2[1]} ${pm(be)} \times ${par(l1[1])} = ${res[1]}$.
• Second membre : $${l2[2]} ${pm(be)} \times ${par(l1[2])} = ${res[2]}$.

La seconde équation devient $${co(res[1])}y = ${res[2]}$. Le second membre se transforme comme le reste de la ligne.`
    });
  };
  const graphe08 = (tier) => {
    const p = rnd(1, 9), q = rnd(1, 9, [p]), noms = pick([['S', 'M', 'sain', 'malade'], ['F', 'P', 'en forêt', 'en prairie'], ['E', 'D', 'éveillé', 'endormi']]), a = rnd(1, 9), s1 = (a * (10 - p) + (10 - a) * q) / 100;
    const w = 380, h = 170, xa = 110, xb = 270, y = 88, boucle = (x, s) => `<path d="M ${x + s * 18} ${y - 16} C ${x + s * 62} ${y - 62}, ${x + s * 62} ${y + 62}, ${x + s * 18} ${y + 16}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    const arc = (x1, x2, dy, c) => `<path d="M ${x1} ${y + Math.sign(dy) * 16} Q ${(x1 + x2) / 2} ${y + dy} ${x2} ${y + Math.sign(dy) * 16}" fill="none" stroke="${c}" stroke-width="2.4"/>`, pointe = (x, yy, s, c) => `<polygon points="${x},${yy} ${x - s * 11},${yy - (yy < y ? 9 : -9)} ${x - s * 12},${yy + (yy < y ? 1 : -1)}" fill="${c}"/>`;
    const fig = svg(w, h, `Graphe de transition à deux états ${noms[0]} et ${noms[1]}. De ${noms[0]} vers ${noms[1]} : ${txt(p / 10)}. De ${noms[1]} vers ${noms[0]} : ${txt(q / 10)}. Les boucles, qui restent dans le même état, ne portent pas leur probabilité`,
      boucle(xa, -1) + boucle(xb, 1) + arc(xa + 14, xb - 14, -58, BLUE) + pointe(xb - 14, y - 17, 1, BLUE) + arc(xb - 14, xa + 14, 58, RED) + pointe(xa + 14, y + 17, -1, RED) + [[xa, noms[0]], [xb, noms[1]]].map(([x, n]) => `<circle cx="${x}" cy="${y}" r="22" fill="var(--bg-card, #ffffff)" stroke="${INK}" stroke-width="2"/>` + T(x, y + 6, n, { s: 18 })).join('') + T((xa + xb) / 2, y - 44, txt(p / 10), { c: BLUE, s: 16 }) + T((xa + xb) / 2, y + 56, txt(q / 10), { c: RED, s: 16 }));
    const quoi = tier === 1 ? 'coef' : 'suiv';
    return exo({
      title: 'Lire un graphe de transition', skill: 'Passer du graphe à la matrice ou à l\'évolution',
      statement: r`Un animal est ${noms[2]} (${noms[0]}) ou ${noms[3]} (${noms[1]}). Le graphe donne les probabilités de changer d'état d'un jour au suivant.${fig}${quoi === 'coef' ? r`**Quelle est la probabilité que l'animal reste dans l'état ${pick([0, 1]) ? noms[0] + ' d\'un jour au suivant' : noms[1] + ' d\'un jour au suivant'} ?**${DEC}` : r`Aujourd'hui, $${10 * a}\,\%$ des animaux sont dans l'état ${noms[0]}. **Quelle sera la proportion d'animaux dans l'état ${noms[0]} demain ?**${DEC}`}`, answer: '', placeholder: 'Un nombre décimal',
      hint1: quoi === 'coef' ? r`Les probabilités qui partent d'un même état ont pour somme $1$.` : r`Un animal dans l'état ${noms[0]} demain y était déjà, ou il vient de ${noms[1]}.`, hint2: quoi === 'coef' ? r`L'animal reste dans son état ou le quitte.` : r`Formule des probabilités totales : pondère chaque probabilité de passage par la proportion de départ.`, solution: '',
      _: { p, q, a, s1, noms }
    });
  };
  /** Réponse et corrigé du graphe : l'état demandé est tiré avec l'énoncé */
  const grapheTransition08 = (tier) => {
    const e = graphe08(tier), { p, q, a, s1, noms } = e._; delete e._;
    if (tier === 1) {
      const A = e.statement.includes(`reste dans l'état ${noms[0]} `), v = (10 - (A ? p : q)) / 10;
      return Object.assign(e, { answer: txt(v), solution: r`Depuis l'état ${A ? noms[0] : noms[1]}, l'animal passe dans l'autre état avec la probabilité $${nb((A ? p : q) / 10)}$. Sinon, il reste : la probabilité est $1 - ${nb((A ? p : q) / 10)} = ${nb(v)}$.

C'est un coefficient diagonal de la matrice de transition.` });
    }
    return Object.assign(e, { answer: txt(s1), solution: r`• Reste dans l'état ${noms[0]} : $1 - ${nb(p / 10)} = ${nb((10 - p) / 10)}$, pour une proportion $${nb(a / 10)}$ des animaux.
• Passe de ${noms[1]} à ${noms[0]} : $${nb(q / 10)}$, pour une proportion $${nb((10 - a) / 10)}$.

D'après la formule des probabilités totales, la proportion demain est $${nb(a / 10)} \times ${nb((10 - p) / 10)} + ${nb((10 - a) / 10)} \times ${nb(q / 10)} = ${nb(s1)}$.` });
  };
  const inverseProduit08 = () => {
    const E = () => suite(2, () => suite(2, () => rnd(-3, 4, [0]))), ok = (M) => M[0][0] * M[1][1] !== M[0][1] * M[1][0]; let A, B, R, i, j, W;
    do { A = E(); B = E(); R = mul08(B, A); W = mul08(A, B); i = rnd(0, 1); j = rnd(0, 1); } while (!ok(A) || !ok(B) || R[i][j] === W[i][j]);
    return exo({
      title: 'Inverse d\'un produit', skill: 'Utiliser (AB)⁻¹ = B⁻¹A⁻¹',
      statement: r`Deux matrices $A$ et $B$ sont inversibles, avec $A^{-1} = ${mat(A)}$ et $B^{-1} = ${mat(B)}$.

**Quel est le coefficient de $(AB)^{-1}$ situé sur la ligne $${i + 1}$ et la colonne $${j + 1}$ ?**`, answer: String(R[i][j]), placeholder: 'Un entier',
      hint1: r`Il est inutile de calculer $A$, $B$ ou $AB$.`, hint2: r`$(AB)^{-1} = B^{-1}A^{-1}$ : l'ordre est inversé.`,
      solution: r`$(AB)^{-1} = B^{-1}A^{-1}$. On multiplie la ligne $${i + 1}$ de $B^{-1}$ par la colonne $${j + 1}$ de $A^{-1}$ :

$${par(B[i][0])} \times ${par(A[0][j])} + ${par(B[i][1])} \times ${par(A[1][j])} = ${R[i][j]}$.

Avec $A^{-1}B^{-1}$, on trouverait $${W[i][j]}$ : c'est l'inverse de $BA$, pas celui de $AB$.`
    });
  };
  const programmeCouple08 = () => {
    const a = rnd(1, 3), b = rnd(1, 3), x0 = rnd(1, 4), y0 = rnd(0, 3), n = rnd(2, 3), simult = Math.random() < 0.5, op = pick(['+', '-']), S = [[x0, y0]];
    for (let k = 0; k < n; k++) { const [x, y] = S[k], X = a * x + b * y, z = simult ? x : X; S.push([X, op === '+' ? z + y : z - y]); }
    const m = (c, v) => (c === 1 ? v : `${c} * ${v}`), quoi = pick(['x', 'y']);
    return exo({
      title: 'Programme : deux suites couplées', skill: 'Distinguer affectations successives et simultanées',
      statement: `On suit deux effectifs x et y.${code(['def suivre(n):', `    x = ${x0}`, `    y = ${y0}`, '    for i in range(n):'].concat(simult ? [`        x, y = ${m(a, 'x')} + ${m(b, 'y')}, x ${op} y`] : [`        x = ${m(a, 'x')} + ${m(b, 'y')}`, `        y = x ${op} y`], [`    return ${quoi}`]))}**Que renvoie \`suivre(${n})\` ?**`, answer: String(S[n][quoi === 'x' ? 0 : 1]), placeholder: 'Un entier',
      hint1: 'Fais un tableau avec x et y, et une ligne par tour de boucle.', hint2: simult ? 'Les deux membres de droite sont calculés avant l\'affectation : y utilise l\'ancienne valeur de x.' : 'La seconde ligne utilise la nouvelle valeur de x, qui vient d\'être calculée.',
      solution: r`${S.map(([x, y], k) => (k ? r`• Tour ${k} : $x = ${x}$ et $y = ${y}$` : r`• Départ : $x = ${x}$ et $y = ${y}$`)).join(' ;\n')}.

Le programme renvoie ${quoi}, soit $${S[n][quoi === 'x' ? 0 : 1]}$.

${simult ? r`Ici, l'affectation est simultanée : le programme calcule bien $U_{n+1} = MU_n$ avec $M = ${mat([[a, b], [1, op === '+' ? 1 : -1]])}$.` : r`Attention : $y$ est calculé avec le **nouveau** $x$. Ce n'est donc pas la relation $U_{n+1} = MU_n$ avec $M = ${mat([[a, b], [1, op === '+' ? 1 : -1]])}$. Pour cela, il faudrait une affectation simultanée.`}`
    });
  };
  const commuter08 = () => {
    // A = (a b ; c d), B = (x y ; z t) commute avec A ssi B = u A + v I
    const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), c = rnd(-3, 3, [0]), d = rnd(-3, 3, [0]), u = rnd(-3, 3, [0, 1]), v = rnd(-4, 4, [0]), B = [[u * a + v, u * b], [u * c, u * d + v]];
    if (!B[0][0]) return commuter08();
    return exo({
      title: 'Paramètres pour que deux matrices commutent', skill: 'Traduire AB = BA par un système',
      statement: r`Soit $A = ${mat([[a, b], [c, d]])}$ et $B = ${mat([[B[0][0], 'p'], [B[1][0], 'q']])}$. **Trouve le couple $(p ; q)$ pour lequel $AB = BA$.**${COUPLE}`, answer: `(${B[0][1]} ; ${B[1][1]})`, placeholder: '(p ; q)',
      hint1: r`Calcule d'abord le coefficient en haut à gauche de $AB$ et de $BA$ : il donne $p$.`, hint2: r`En haut à gauche : $${a} \times ${par(B[0][0])} ${pm(b)} \times ${par(B[1][0])}$ pour $AB$, et $${B[0][0]} \times ${par(a)} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}p$ pour $BA$.`,
      solution: r`**En haut à gauche.** $AB$ donne $${a * B[0][0] + b * B[1][0]}$ et $BA$ donne $${a * B[0][0]} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}p$. Donc $${co(c)}p = ${b * B[1][0]}$ et $p = ${B[0][1]}$.

**En bas à gauche.** $AB$ donne $${c} \times ${par(B[0][0])} ${pm(d)} \times ${par(B[1][0])} = ${c * B[0][0] + d * B[1][0]}$ et $BA$ donne $${B[1][0]} \times ${par(a)} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}q = ${B[1][0] * a} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}q$. Donc $q = ${B[1][1]}$.

**Contrôle.** $B = ${co(u)}A ${v < 0 ? '-' : '+'} ${co(Math.abs(v))}I_2$ : une telle matrice commute toujours avec $A$, et les deux autres coefficients sont égaux aussi.`
    });
  };
  const relationPuissance08 = (tier) => {
    const p = rnd(-3, 4, [0]), q = rnd(-4, 4, [0]), a3 = [p * p + q, p * q], a4 = [p * a3[0] + a3[1], q * a3[0]], n = tier === 4 ? 4 : 3, R = n === 4 ? a4 : a3, t = (x, y) => `${x ? co(x) + 'A' : ''} ${x ? (y < 0 ? '-' : '+') : y < 0 ? '-' : ''} ${co(Math.abs(y))}I_n`.trim();
    if (!a3[0] || !R[0]) return relationPuissance08(tier);
    return exo({
      title: 'Puissances à partir d\'une relation', skill: 'Réduire une puissance grâce à une relation',
      statement: r`Une matrice carrée $A$ vérifie $A^2 = ${t(p, q)}$. Alors $A^${n} = \alpha A + \beta I_n$. **Donne le couple $(\alpha ; \beta)$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(α ; β)',
      hint1: r`Écris $A^3 = A \times A^2$ et développe.`, hint2: r`Dès qu'un $A^2$ apparaît, remplace-le par $${t(p, q)}$.`,
      solution: r`$A^3 = A \times A^2 = ${co(p)}A^2 ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}A = ${co(p)}(${t(p, q)}) ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}A = ${t(...a3)}$.${n === 4 ? r`

$A^4 = A \times A^3 = ${co(a3[0])}A^2 ${a3[1] < 0 ? '-' : '+'} ${co(Math.abs(a3[1]))}A = ${t(...a4)}$.` : ''}

Donc $(\alpha ; \beta) = (${R[0]} ; ${R[1]})$. Toutes les puissances de $A$ s'écrivent ainsi : on peut les étudier avec deux suites de nombres.`
    });
  };
  const etatStable08 = () => {
    const k = pick([[2, 1, 2], [5, 2, 3], [4, 1, 5], [5, 4, 1], [10, 4, 6], [10, 5, 5], [8, 2, 10], [4, 2, 4], [10, 2, 8], [5, 1, 4]]), S = total(k), pr = k.map((x) => 1 / x), i = rnd(0, 2), M = [[1 - pr[0], 0, pr[2]], [pr[0], 1 - pr[1], 0], [0, pr[1], 1 - pr[2]]], c = pick([['susceptible', 'infecté', 'immunisé'], ['œuf', 'larve', 'adulte']]);
    const F = (n) => (n === 1 ? '1' : fr(1, n)), D = (n) => (n === 1 ? '0' : fr(n - 1, n)), MM = [[D(k[0]), 0, F(k[2])], [F(k[0]), D(k[1]), 0], [0, F(k[1]), D(k[2])]], lettre = ['x', 'y', 'z'][i];
    if (c[0] === 'œuf') c.fin = 'Un adulte disparu est remplacé par un œuf.'; else c.fin = 'L\'immunité finit par disparaître.';
    return exo({
      title: 'État stable d\'un cycle à trois états', skill: 'Résoudre MU = U avec une somme égale à 1',
      statement: r`Un animal passe par trois états, dans cet ordre : $1$ (${c[0]}), $2$ (${c[1]}), $3$ (${c[2]}), puis retour à l'état $1$. ${c.fin} La matrice de transition, en colonnes, est

$$M = ${mat(MM)}$$

L'état stable est $U = ${col(['x', 'y', 'z'])}$, avec $MU = U$ et $x + y + z = 1$. **Calcule $${lettre}$.**${IRR}`, answer: qa(k[i], S), placeholder: 'Fraction irréductible',
      hint1: r`Écris les équations de $MU = U$ : chacune dit que les entrées dans un état compensent les sorties.`, hint2: r`On trouve $${fr(1, k[0])}x = ${fr(1, k[1])}y = ${fr(1, k[2])}z$. Exprime tout avec une seule inconnue.`.replace(/= 1y/, '= y').replace(/= 1z/, '= z'),
      solution: r`$MU = U$ équivaut à l'égalité des passages : $${fr(1, k[0])}x = ${fr(1, k[1])}y = ${fr(1, k[2])}z$. On note $t$ cette valeur commune : $x = ${co(k[0])}t$, $y = ${co(k[1])}t$, $z = ${co(k[2])}t$.

La somme vaut $1$ : $${S}t = 1$, donc $t = ${fr(1, S)}$ et $${lettre} = ${fr(k[i], S)}$.

**Interprétation.** À l'équilibre, la proportion dans un état est proportionnelle au temps moyen passé dans cet état : $${k[0]}$, $${k[1]}$ et $${k[2]}$ étapes.`.replace(/= 1y/, '= y').replace(/= 1z/, '= z')
    });
  };
  const retrouver08 = () => {
    let al, be, a, b; do { al = rnd(1, 9); be = rnd(1, 9, [al]); a = rnd(1, 9); b = al * a + be * (10 - a); } while (b % 5 || b > 95);
    const quoi = pick(['be', 'al']);
    return exo({
      title: 'Retrouver une probabilité de transition', skill: 'Exploiter une relation de transition à l\'envers',
      statement: r`D'une semaine à la suivante, un animal sain reste sain avec la probabilité $${quoi === 'be' ? nb(al / 10) : 'p'}$, et un animal malade guérit avec la probabilité $${quoi === 'be' ? 'p' : nb(be / 10)}$.

Une semaine donnée, $${10 * a}\,\%$ des animaux sont sains. La semaine suivante, ils sont $${b}\,\%$. **Calcule $p$.**${DEC}`, answer: txt((quoi === 'be' ? be : al) / 10), placeholder: 'Un nombre décimal',
      hint1: r`Écris la proportion d'animaux sains la semaine suivante avec la formule des probabilités totales.`, hint2: quoi === 'be' ? r`$${nb(a / 10)} \times ${nb(al / 10)} + ${nb((10 - a) / 10)}\,p = ${nb(b / 100)}$.` : r`$${nb(a / 10)}\,p + ${nb((10 - a) / 10)} \times ${nb(be / 10)} = ${nb(b / 100)}$.`,
      solution: quoi === 'be' ? r`Les animaux sains viennent des sains restés sains et des malades guéris :

$${nb(a / 10)} \times ${nb(al / 10)} + ${nb((10 - a) / 10)}\,p = ${nb(b / 100)}$, donc $${nb((10 - a) / 10)}\,p = ${nb(b / 100)} - ${nb(a * al / 100)} = ${nb((10 - a) * be / 100)}$.

On obtient $p = ${nb(be / 10)}$, qui est bien compris entre $0$ et $1$.` : r`Les animaux sains viennent des sains restés sains et des malades guéris :

$${nb(a / 10)}\,p + ${nb((10 - a) / 10)} \times ${nb(be / 10)} = ${nb(b / 100)}$, donc $${nb(a / 10)}\,p = ${nb(b / 100)} - ${nb((10 - a) * be / 100)} = ${nb(a * al / 100)}$.

On obtient $p = ${nb(al / 10)}$, qui est bien compris entre $0$ et $1$.`
    });
  };
  const VRAI08 = [
    [r`Si $AB = I_n$, avec $A$ et $B$ carrées de taille $n$, alors $B = A^{-1}$.`, r`Pour des matrices carrées, une seule des deux égalités suffit.`],
    [r`Un système homogène de $2$ équations à $3$ inconnues a une infinité de solutions.`, r`Il a au moins la solution nulle, et au moins une inconnue secondaire : le rang est au plus $2$.`],
    [r`Si $A$ est inversible et $AB = AC$, alors $B = C$.`, r`On multiplie à gauche par $A^{-1}$.`],
    [r`Pour toutes matrices carrées $A$ et $B$ de même taille, $(AB)^{T} = B^{T}A^{T}$.`, r`La transposition inverse l'ordre du produit.`],
    [r`Une matrice triangulaire est inversible si et seulement si aucun de ses coefficients diagonaux n'est nul.`, r`Le système associé est échelonné : il faut un pivot par ligne.`],
    [r`Si $A^2 - 3A + 2I_n = 0$, alors $A$ est inversible.`, r`$A(3I_n - A) = 2I_n$, donc $A^{-1} = \dfrac{1}{2}(3I_n - A)$.`]
  ];
  const FAUX08 = [
    [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, r`Pour $A = ${mat([[0, 1], [0, 0]])}$, $A^2 = 0$, mais $A \neq 0$.`],
    [r`Pour toutes matrices carrées $A$ et $B$ de même taille, $(A + B)^2 = A^2 + 2AB + B^2$.`, r`$(A + B)^2 = A^2 + AB + BA + B^2$ : il faut $AB = BA$.`],
    [r`Si $AB = AC$ avec $A \neq 0$, alors $B = C$.`, r`Il faut $A$ inversible, pas seulement non nulle.`],
    [r`La somme de deux matrices inversibles est inversible.`, r`$I_n + (-I_n) = 0$, qui n'est pas inversible.`],
    [r`Un système de $3$ équations à $3$ inconnues a toujours une unique solution.`, r`Il faut un rang égal à $3$. Avec deux équations contradictoires, il n'y a aucune solution.`],
    [r`Si $A$ et $B$ sont inversibles, $(AB)^{-1} = A^{-1}B^{-1}$.`, r`L'ordre s'inverse : $(AB)^{-1} = B^{-1}A^{-1}$.`]
  ];
  const juger08 = () => juger({
    titre: 'Matrices et systèmes : juger des affirmations', competence: 'Distinguer calcul matriciel et calcul numérique', sujet: r`$A$, $B$ et $C$ sont des matrices carrées de même taille $n \ge 2$.`,
    vrais: VRAI08, faux: FAUX08, indice: 'Une règle vraie pour les nombres peut être fausse pour les matrices : l\'ordre compte, et on ne divise pas.', indice2: r`Teste avec $${mat([[0, 1], [0, 0]])}$ et avec $I_n$ et $-I_n$.`
  });
  const ordre08 = () => pick([
    () => preuve({
      titre: 'l\'inverse d\'un produit', sujet: r`$A$ et $B$ sont deux matrices inversibles de taille $n$. On veut démontrer que $AB$ est inversible, d'inverse $B^{-1}A^{-1}$.`,
      etapes: [
        r`$A$ et $B$ sont inversibles, donc la matrice $C = B^{-1}A^{-1}$ existe. On calcule $(AB)C$.`,
        r`Par associativité, $(AB)C = A(BB^{-1})A^{-1}$.`,
        r`Les deux facteurs du milieu se simplifient : il reste $A\,I_n\,A^{-1} = AA^{-1}$.`,
        r`Ce dernier produit est égal à $I_n$, donc $(AB)C = I_n$.`,
        r`Pour des matrices carrées, cette égalité suffit : $AB$ est inversible, et son inverse est $C$.`
      ],
      retenir: r`Pour prouver qu'une matrice est l'inverse d'une autre, on calcule leur produit.`
    }),
    () => preuve({
      titre: 'une matrice de carré nul', sujet: r`$A$ est une matrice carrée non nulle telle que $A^2 = 0$. On veut démontrer que $A$ n'est pas inversible.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $A^{-1}$ existe.`,
        r`On multiplie l'égalité $A^2 = 0$ à gauche par cette matrice $A^{-1}$ : $A^{-1}A^2 = 0$.`,
        r`Or $A^{-1}A^2 = (A^{-1}A)A = A$. On obtient donc $A = 0$.`,
        r`Cela contredit l'hypothèse : $A$ est non nulle. Donc $A$ n'est pas inversible.`
      ],
      retenir: r`Pour des nombres, $a^2 = 0$ entraîne $a = 0$. Pour des matrices, c'est faux, et cette preuve montre ce qui bloque.`
    }),
    () => preuve({
      titre: 'une formule pour Aⁿ', sujet: r`Une matrice $A$ vérifie $A^2 = 3A$. On veut démontrer par récurrence que $A^n = 3^{n-1}A$ pour tout $n \ge 1$.`,
      etapes: [
        r`**Initialisation.** Pour $n = 1$, $3^0A = A$ : la formule est vraie.`,
        r`**Hérédité.** On fixe $n \ge 1$ tel que $A^n = 3^{n-1}A$. On écrit $A^{n+1} = A^n \times A$.`,
        r`On utilise l'hypothèse de récurrence : $A^{n+1} = 3^{n-1}A \times A = 3^{n-1}A^2$.`,
        r`On remplace alors $A^2$ par $3A$ : $A^{n+1} = 3^{n-1} \times 3A = 3^nA$.`,
        r`C'est la formule au rang $n + 1$. Par récurrence, elle est vraie pour tout $n \ge 1$.`
      ],
      retenir: r`Dans l'hérédité, on fait apparaître $A^n$, on applique l'hypothèse, puis on utilise la relation donnée sur $A^2$.`
    })
  ])();
  const erreurInverse08 = () => {
    let a, b, c, d, D; do { a = rnd(-3, 5); b = rnd(-4, 4, [0]); c = rnd(-4, 4, [0]); d = rnd(-3, 5); D = a * d - b * c; } while (!D || Math.abs(D) > 6 || !(a * d + b * c) || a === d || !a || !d);
    const x = rnd(-3, 4), y = rnd(-3, 4, [0]), Y = [a * x + b * y, c * x + d * y], faux = pick([1, 2, 3]), D1 = faux === 1 ? a * d + b * c : D, C = faux === 2 ? pick([[[a, -b], [-c, d]], [[d, b], [c, a]]]) : [[d, -b], [-c, a]], X = [C[0][0] * Y[0] + C[0][1] * Y[1], C[1][0] * Y[0] + C[1][1] * Y[1]];
    const Xf = faux === 3 ? [C[0][0] * Y[0] + C[1][0] * Y[1], C[0][1] * Y[0] + C[1][1] * Y[1]] : X;
    if (faux === 3 && (Xf[0] === X[0] && Xf[1] === X[1])) return erreurInverse08();
    if (faux === 2 && X[0] === D * x && X[1] === D * y) return erreurInverse08();
    return G._errorQuestion({
      sujet: 'résoudre AX = Y avec un inverse', competence: 'Contrôler un calcul d\'inverse',
      intro: r`Un étudiant résout $AX = Y$ avec $A = ${mat([[a, b], [c, d]])}$ et $Y = ${col(Y)}$.`,
      lignes: [r`$\det A = ${D1} \neq 0$, donc $A$ est inversible.`, r`$A^{-1} = ${fr(1, D1)}${mat(C)}$`, r`$X = A^{-1}Y = ${col([fr(Xf[0], D1), fr(Xf[1], D1)])}$`],
      fausse: faux, pourquoi: { 1: r`$\det A = ${a} \times ${par(d)} - ${par(b)} \times ${par(c)} = ${D}$ : on soustrait le second produit.`, 2: r`Il faut échanger les coefficients diagonaux **et** changer le signe des deux autres : la matrice est $${mat([[d, -b], [-c, a]])}$.`, 3: r`Chaque coordonnée de $X$ s'obtient avec une **ligne** de $A^{-1}$, pas avec une colonne.` }[faux],
      correction: r`$\det A = ${D}$, $A^{-1} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}$, donc $X = ${col([x, y])}$. On vérifie que $AX = Y$.`,
      indice: r`Contrôle le déterminant, puis vérifie que $A \times A^{-1} = I_2$.`, indice2: r`Pour $A = ${mat([['a', 'b'], ['c', 'd']])}$ : $A^{-1} = \dfrac{1}{ad - bc}${mat([['d', '-b'], ['-c', 'a']])}$.`
    }, 'veto-08', 3);
  };

  // ===================================================================== veto-09 : espaces vectoriels, applications linéaires, diagonalisation
  const vec09 = (v) => `(${v.join(', ')})`;
  /** Combinaison linéaire a u + b v… : signes propres */
  const comb09 = (l) => l.filter(([a]) => a).map(([a, n], i) => (i ? `${a < 0 ? '-' : '+'} ${co(Math.abs(a))}${n}` : `${co(a)}${n}`)).join(' ') || '0';
  const coordTaylor09 = () => {
    const a = rnd(-2, 3, [0]), c = [rnd(-5, 6), rnd(-5, 6, [0]), rnd(1, 3)], P = [c[2], c[1] - 2 * a * c[2], c[0] - a * c[1] + a * a * c[2]];
    return exo({
      title: 'Coordonnées dans la base des puissances de X − a', skill: 'Trouver les coordonnées d\'un polynôme dans une base',
      statement: r`Dans $\mathbb{R}_2[X]$, la famille $\left(1, X ${pm(-a)}, (X ${pm(-a)})^2\right)$ est une base. **Quelles sont les coordonnées de $P = ${poly(P, 'X')}$ dans cette base ?**${TRIPLET}`, answer: `(${c.join(' ; ')})`, placeholder: '(… ; … ; …)',
      hint1: r`Écris $P = c_0 + c_1(X ${pm(-a)}) + c_2(X ${pm(-a)})^2$. Quelle valeur de $X$ simplifie tout ?`, hint2: r`$P(${a}) = c_0$ et $P'(${a}) = c_1$. Le coefficient de $X^2$ donne $c_2$.`,
      solution: r`On écrit $P = c_0 + c_1(X ${pm(-a)}) + c_2(X ${pm(-a)})^2$.

• En $X = ${a}$ : $c_0 = P(${a}) = ${c[0]}$.
• $P' = ${poly([2 * P[0], P[1]], 'X')}$, donc $c_1 = P'(${a}) = ${c[1]}$.
• Le coefficient de $X^2$ est $c_2 = ${c[2]}$.

Les coordonnées sont $(${c.join(' ; ')})$. L'ordre suit celui des vecteurs de la base.`
    });
  };
  const imageBase09 = (tier) => {
    const u = [rnd(-3, 5), rnd(-3, 5)], v = [rnd(-3, 5), rnd(-3, 5)], x = rnd(-4, 5, [0]), y = rnd(-4, 5, [0]), w = [x * u[0] + y * v[0], x * u[1] + y * v[1]];
    if (tier === 1) return exo({
      title: 'Image d\'un vecteur à partir des images d\'une base', skill: 'Utiliser la linéarité',
      statement: r`$f$ est un endomorphisme de $\mathbb{R}^2$. On note $(e_1, e_2)$ la base canonique, et on sait que $f(e_1) = ${vec09(u)}$ et $f(e_2) = ${vec09(v)}$.

**Calcule $f(${x}, ${y})$.**${COUPLE}`, answer: `(${w[0]} ; ${w[1]})`, placeholder: '(… ; …)',
      hint1: r`Écris $(${x}, ${y})$ comme combinaison de $e_1$ et $e_2$.`, hint2: r`$f(${comb09([[x, 'e_1'], [y, 'e_2']])}) = ${comb09([[x, 'f(e_1)'], [y, 'f(e_2)']])}$, car $f$ est linéaire.`,
      solution: r`$(${x}, ${y}) = ${comb09([[x, 'e_1'], [y, 'e_2']])}$. Comme $f$ est linéaire :

$f(${x}, ${y}) = ${comb09([[x, 'f(e_1)'], [y, 'f(e_2)']])} = ${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

Les deux images suffisent : elles forment les colonnes de la matrice de $f$.`
    });
    // base (1,1),(1,-1) ou (1,0),(1,1)… : vecteur donné par ses coordonnées canoniques
    const B = pick([[[1, 1], [1, -1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[2, 1], [1, 1]], [[1, 2], [0, 1]], [[1, -1], [0, 1]]]), z = [x * B[0][0] + y * B[1][0], x * B[0][1] + y * B[1][1]];
    return exo({
      title: 'Image d\'un vecteur à partir des images d\'une base', skill: 'Utiliser la linéarité',
      statement: r`$f$ est un endomorphisme de $\mathbb{R}^2$ tel que $f${vec09(B[0])} = ${vec09(u)}$ et $f${vec09(B[1])} = ${vec09(v)}$.

**Calcule $f${vec09(z)}$.**${COUPLE}`, answer: `(${w[0]} ; ${w[1]})`, placeholder: '(… ; …)',
      hint1: r`Cherche $x$ et $y$ tels que $${vec09(z)} = x\,${vec09(B[0])} + y\,${vec09(B[1])}$.`, hint2: r`Ensuite, $f${vec09(z)} = x\,f${vec09(B[0])} + y\,f${vec09(B[1])}$, car $f$ est linéaire.`,
      solution: r`On cherche $x$ et $y$ tels que $${vec09(z)} = x\,${vec09(B[0])} + y\,${vec09(B[1])}$. Le système donne $x = ${x}$ et $y = ${y}$.

Par linéarité, $f${vec09(z)} = ${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

Une application linéaire est connue dès que l'on connaît les images des vecteurs d'une base.`
    });
  };
  const figureVP09 = (tier) => {
    const u = pick([[1, 1], [2, 1], [1, 2], [1, -1], [2, -1], [1, -2], [-1, 1], [-2, 1]]), l = pick([2, -1, -2, 3, 2, -1].filter((k) => Math.max(...u.map((c) => Math.abs(c * k))) <= 4)), g = repere(-4, 4, -4, 4, 32), Au = u.map((x) => l * x), w = pick([[3, 0], [0, 3], [-3, 0]]), k2 = pick([1, 2].filter((k) => k !== l)), dernier = tier === 1;
    const F = (p, c, n, dx) => fleche(g.X(0), g.Y(0), g.X(p[0]), g.Y(p[1]), c) + T(Math.min(g.X(p[0]) + dx, g.w - 12), Math.max(g.Y(p[1]) + (p[1] > 0 ? -8 : 18), 15), n, { c, s: 16 });
    const fig = svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et Au de coordonnées (${Au[0]} ; ${Au[1]})`, g.b + F(Au, RED, 'Au', Au[0] >= 0 ? 16 : -14) + F(u, BLUE, 'u', u[0] >= 0 ? 14 : -12)), n = rnd(3, 5), v = l ** n * u[0];
    return exo({
      title: 'Lire une valeur propre sur une figure', skill: 'Reconnaître Au = λu',
      statement: r`$A$ est une matrice carrée d'ordre $2$. La figure montre un vecteur $u$ et son image $Au$.${fig}${dernier ? r`**À quelle valeur propre $\lambda$ le vecteur $u$ est-il associé ?**` : r`**Quelle est la première coordonnée de $A^{${n}}u$ ?**`}`, answer: String(dernier ? l : v), placeholder: 'Un entier',
      hint1: r`Les vecteurs $u$ et $Au$ sont colinéaires. Compare leurs coordonnées.`, hint2: dernier ? r`$Au = \lambda u$ : le signe de $\lambda$ dit si les deux flèches ont le même sens.` : r`Si $Au = \lambda u$, alors $A^nu = \lambda^nu$.`,
      solution: r`On lit $u = ${vec09(u)}$ et $Au = ${vec09(Au)}$, donc $Au = ${co(l)}u$ : $u$ est un vecteur propre associé à la valeur propre $${l}$${l < 0 ? ', négative car les deux flèches sont de sens opposés' : ''}.${dernier ? '' : r`

Donc $A^{${n}}u = ${par(l)}^{${n}}u = ${co(l ** n)}u$. Sa première coordonnée est $${l ** n} \times ${par(u[0])} = ${v}$.`}`
    });
  };
  /** Rang choisi d'abord : base échelonnée, puis un ou deux paramètres superflus ; le nombre de paramètres ne donne donc pas la dimension */
  const dimensionParam09 = () => {
    const d = rnd(1, 3), m = d + (d === 1 ? pick([0, 1, 1, 2]) : pick([0, 1])), forme = pick(['vecteur', 'vecteur', 'polynome', 'matrice']), n = forme === 'vecteur' ? rnd(Math.max(3, d + 1), 5) : 4;
    const pivots = G.shuffle(suite(n)).slice(0, d);
    let libres, rel, U;
    do {
      libres = pivots.map((p) => suite(n, (j) => (j === p ? 1 : pivots.includes(j) ? 0 : pick([-2, -1, 0, 0, 1, 1, 2]))));
      rel = suite(m - d, () => libres.map(() => pick(d === 1 ? [-2, -1, 2, 3] : [-1, 0, 1, 1, 2]))); // coordonnées des vecteurs superflus dans la base
      U = libres.concat(rel.map((c) => suite(n, (j) => total(c.map((x, i) => x * libres[i][j])))));
    } while (U.some((u) => u.filter((x) => x).length < 2) || U.flat().some((x) => Math.abs(x) > 4) || rel.some((c, i) => c.filter((x) => x).length < Math.min(2, d) || rel.some((o, k) => k !== i && String(o) === String(c))) || suite(n).filter((j) => U.every((u) => !u[j])).length > 1);
    const ordre = G.shuffle(suite(m)), noms = 'abcd'.slice(0, m).split(''), place = (i) => ordre.indexOf(i); // le vecteur i de U est associé à la lettre noms[place(i)]
    const comps = suite(n, (j) => comb09(ordre.map((i, k) => [U[i][j], noms[k]]).filter(([x]) => x)) || '0'), ecrit = (v) => (forme === 'vecteur' ? vec09(v) : forme === 'matrice' ? mat([v.slice(0, 2), v.slice(2)]) : poly(v, 'X'));
    const pol = comps.map((c, j) => [c, ['X^3', 'X^2', 'X', ''][j]]).filter(([c]) => c !== '0').map(([c, x]) => (/ /.test(c) && x ? `(${c})${x}` : c + x)).reduce((s, x) => (!s ? x : x[0] === '-' ? `${s} - ${x.slice(1)}` : `${s} + ${x}`), '');
    const e = forme === 'vecteur' ? `(${comps.join(', ')})` : forme === 'matrice' ? mat([comps.slice(0, 2), comps.slice(2)]) : pol, g = forme === 'matrice' ? ['\\left\\{', '\\right\\}'] : ['\\{', '\\}'];
    const u = (i) => `u_${place(i) + 1}`, tri = (l) => l.slice().sort((x, y) => place(x) - place(y)), et = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0]), base = tri(suite(d));
    return exo({
      title: 'Dimension d\'un espace décrit par des paramètres', skill: 'Trouver une famille génératrice, puis une base',
      statement: r`Quelle est la dimension du sous-espace vectoriel $F = ${g[0]}${e} \,;\, ${noms.join(', ')} \in \mathbb{R}${g[1]}$ ?`, answer: String(d), placeholder: 'Un entier',
      hint1: r`Sépare les paramètres : écris un élément de $F$ comme une combinaison de vecteurs fixes.`, hint2: r`Tu obtiens une famille génératrice. Vérifie ensuite si elle est libre : le nombre de paramètres peut être trompeur.`,
      solution: r`En séparant ${m === 1 ? 'le paramètre' : 'les paramètres'}, on voit que $F$ est engendré par ${et(ordre.map((i, k) => `$u_${k + 1} = ${ecrit(U[i])}$`))}.

${m > d ? r`Cette famille est liée : ${et(rel.map((c, i) => `$${u(d + i)} = ${comb09(tri(suite(d)).map((j) => [c[j], u(j)]).filter(([x]) => x))}$`))}. ${m - d > 1 ? 'Ces vecteurs sont inutiles' : 'Ce vecteur est inutile'} pour engendrer $F$.

` : ''}${d === 1 ? `Le vecteur $${u(0)}$ n'est pas nul : il forme` : `La famille $(${base.map(u).join(', ')})$ est libre : une combinaison nulle de ces vecteurs a tous ses coefficients nuls. Elle forme`} une base de $F$, donc $\dim F = ${d}$.${m > d ? ' Il y a plus de paramètres que la dimension : il faut toujours vérifier que la famille est libre.' : ''}`
    });
  };
  const phiPoly09 = (tier) => {
    const a = rnd(-3, 3, [0]), b = rnd(-2, 4), n = 2;
    if (tier === 2) { // image de P par φ
      const c = [rnd(1, 3), rnd(-3, 3), rnd(-4, 4)], d = [2 * c[0], c[1]], R = [d[0] + b * c[0], d[1] + a * d[0] + b * c[1], a * d[1] + b * c[2]];
      if (!R[0]) return phiPoly09(tier);
      return exo({
        title: 'Un endomorphisme de polynômes', skill: 'Calculer une image dans R₂[X]', answerType: 'developpement',
        statement: r`Pour $P \in \mathbb{R}_2[X]$, on pose $\varphi(P) = (X ${pm(a)})P'${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}P` : ''}$. **Calcule $\varphi(${poly(c, 'X')})$ sous forme développée.**`, answer: poly(R, 'X').replace(/ /g, ''), placeholder: 'aX^2 + bX + c',
        hint1: r`Commence par écrire $P'$.`, hint2: r`$P' = ${poly(d, 'X')}$. Développe, puis regroupe les termes de même degré.`,
        solution: r`$P' = ${poly(d, 'X')}$, donc $(X ${pm(a)})P' = ${poly([d[0], d[1] + a * d[0], a * d[1]], 'X')}$.${b ? r`

On ajoute $${co(b)}P = ${poly(c.map((x) => x * b), 'X')}$ : $\varphi(P) = ${poly(R, 'X')}$.` : ''}

Le résultat est encore de degré au plus $2$ : $\varphi$ est bien un endomorphisme de $\mathbb{R}_2[X]$.`
      });
    }
    const vp = [b, 1 + b, 2 + b];
    return exo({
      title: 'Valeurs propres d\'un endomorphisme de polynômes', skill: 'Écrire la matrice dans la base canonique',
      statement: r`Pour $P \in \mathbb{R}_2[X]$, on pose $\varphi(P) = (X ${pm(a)})P'${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}P` : ''}$. C'est un endomorphisme de $\mathbb{R}_2[X]$.

**Donne ses trois valeurs propres, dans l'ordre croissant.**${TRIPLET}`, answer: `(${vp.join(' ; ')})`, placeholder: '(λ₁ ; λ₂ ; λ₃)',
      hint1: r`Calcule $\varphi(1)$, $\varphi(X)$ et $\varphi(X^2)$, puis écris la matrice dans la base $(1, X, X^2)$.`, hint2: r`La matrice est triangulaire : ses valeurs propres sont ses coefficients diagonaux.`,
      solution: r`$\varphi(1) = ${b}$, $\varphi(X) = ${poly([1 + b, a], 'X')}$ et $\varphi(X^2) = ${poly([2 + b, 2 * a, 0], 'X')}$.

Dans la base $(1, X, X^2)$, la matrice de $\varphi$ est $${mat([[b, a, 0], [0, 1 + b, 2 * a], [0, 0, 2 + b]])}$. Elle est triangulaire : les valeurs propres sont $${vp.join('$, $')}$.

Elles sont distinctes, donc $\varphi$ est diagonalisable. Les polynômes $(X ${pm(a)})^k$ sont des vecteurs propres.`
    });
  };
  const coordVP09 = (tier) => {
    // A = P D P^-1 avec det P = ±1
    const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[3, 1], [2, 1]], [[1, -1], [0, 1]], [[1, 2], [1, 1]]]), l = rnd(2, 3), m = pick([1, -1, 0]), D = u[0] * v[1] - u[1] * v[0], A = [[(l * u[0] * v[1] - m * v[0] * u[1]) / D, (-l * u[0] * v[0] + m * v[0] * u[0]) / D], [(l * u[1] * v[1] - m * v[1] * u[1]) / D, (-l * u[1] * v[0] + m * v[1] * u[0]) / D]];
    const x = rnd(1, 3), y = rnd(-3, 3, [0]), w = [x * u[0] + y * v[0], x * u[1] + y * v[1]];
    if (tier === 2) return exo({
      title: 'Décomposer sur des vecteurs propres', skill: 'Trouver des coordonnées dans une base de vecteurs propres',
      statement: r`Les vecteurs $u = ${vec09(u)}$ et $v = ${vec09(v)}$ forment une base de $\mathbb{R}^2$. Soit $w = ${vec09(w)}$. **Donne le couple $(x ; y)$ tel que $w = xu + yv$.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
      hint1: r`Écris une équation par coordonnée.`, hint2: r`$\begin{cases} ${comb09([[u[0], 'x'], [v[0], 'y']])} = ${w[0]} \\ ${comb09([[u[1], 'x'], [v[1], 'y']])} = ${w[1]} \end{cases}$`,
      solution: r`Coordonnée par coordonnée : $${comb09([[u[0], 'x'], [v[0], 'y']])} = ${w[0]}$ et $${comb09([[u[1], 'x'], [v[1], 'y']])} = ${w[1]}$.

La résolution donne $x = ${x}$ et $y = ${y}$. **Contrôle.** $${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

**À quoi ça sert.** Si $u$ et $v$ sont propres pour $A$, on calcule $A^nw$ sans calculer $A^n$.`
    });
    const n = rnd(3, 6), R = [x * l ** n * u[0] + y * m ** n * v[0], x * l ** n * u[1] + y * m ** n * v[1]];
    return exo({
      title: 'Aⁿw sans calculer Aⁿ', skill: 'Décomposer sur une base de vecteurs propres',
      statement: r`Soit $A = ${mat(A)}$ et $w = ${vec09(w)}$. On admet que $u = ${vec09(u)}$ et $v = ${vec09(v)}$ sont des vecteurs propres de $A$.

**Calcule $A^{${n}}w$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(… ; …)',
      hint1: r`Calcule $Au$ et $Av$ pour trouver les valeurs propres. Puis décompose $w$ sur $u$ et $v$.`, hint2: r`$Au = ${co(l)}u$ et $Av = ${m === 0 ? '0' : co(m) + 'v'}$. Si $w = xu + yv$, alors $A^nw = x\,\lambda^nu + y\,\mu^nv$.`,
      solution: r`$Au = ${vec09([l * u[0], l * u[1]])} = ${co(l)}u$ et $Av = ${vec09([m * v[0] + 0, m * v[1] + 0])}${m ? ` = ${co(m)}v` : ''}$ : les valeurs propres sont $${l}$ et $${m}$.

On cherche $x$ et $y$ tels que $w = xu + yv$ : on trouve $x = ${x}$ et $y = ${y}$.

$A^{${n}}w = ${x === 1 ? '' : `${x} \\times `}${l}^{${n}}\,u ${m === 0 ? '' : `${pm(y * m ** n).replace(/ 1$/, ' ')}\\,v `}= ${co(x * l ** n)}${vec09(u)} ${m === 0 ? '' : `${y * m ** n < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} `}= ${vec09(R)}$.`
    });
  };
  const commutant09 = () => {
    const forme = pick([[2, 1], [2, 2], [1, 1], [3, 1], [1, 1, 1], [2, 1, 1]]), vals = G.shuffle([1, 2, 3, 5, -1]).slice(0, forme.length), dg = forme.flatMap((k, i) => Array(k).fill(vals[i])), N = dg.length, v = total(forme.map((k) => k * k));
    return exo({
      title: 'Matrices qui commutent avec une matrice diagonale', skill: 'Compter les coefficients libres',
      statement: r`Soit $D = ${mat(dg.map((x, i) => dg.map((_, j) => (i === j ? x : 0))))}$. Les matrices $M$ de $\mathcal{M}_${N}(\mathbb{R})$ telles que $DM = MD$ forment un sous-espace vectoriel. **Quelle est sa dimension ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Compare le coefficient situé ligne $i$, colonne $j$ dans $DM$ et dans $MD$.`, hint2: r`On obtient $d_im_{ij} = m_{ij}d_j$, soit $(d_i - d_j)m_{ij} = 0$. Quels coefficients restent libres ?`,
      solution: r`Le coefficient $(i, j)$ de $DM$ est $d_im_{ij}$, celui de $MD$ est $m_{ij}d_j$. L'égalité équivaut à $(d_i - d_j)m_{ij} = 0$.

• Si $d_i \neq d_j$, alors $m_{ij} = 0$.
• Si $d_i = d_j$, le coefficient $m_{ij}$ est libre.

On compte les couples $(i, j)$ avec $d_i = d_j$ : ${forme.map((k, i) => r`$${k}^2$ pour la valeur $${vals[i]}$`).join(', ')}. La dimension est $${v}$.${forme.every((k) => k === 1) ? ' Les coefficients diagonaux sont tous distincts : seules les matrices diagonales conviennent.' : ''}`.replace(/\$1\^2\$/g, '$1$')
    });
  };
  const racineMatrice09 = () => {
    const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[1, 2], [0, 1]]]), [l, m] = pick([[1, 2], [1, 3], [2, 3], [3, 1], [2, 1], [4, 1], [2, 0], [3, 2]]), D = u[0] * v[1] - u[1] * v[0];
    const M = (a, b) => [[(a * u[0] * v[1] - b * v[0] * u[1]) / D, (-a * u[0] * v[0] + b * v[0] * u[0]) / D], [(a * u[1] * v[1] - b * v[1] * u[1]) / D, (-a * u[1] * v[0] + b * v[1] * u[0]) / D]].map((r0) => r0.map((x) => x + 0)), A = M(l * l, m * m), B = M(l, m);
    return exo({
      title: 'Une matrice dont le carré est donné', skill: 'Utiliser une diagonalisation',
      statement: r`On admet que $A = ${mat(A)}$ s'écrit $PDP^{-1}$ avec $P = ${mat([[u[0], v[0]], [u[1], v[1]]])}$ et $D = ${mat([[l * l, 0], [0, m * m]])}$.

On pose $\Delta = ${mat([[l, 0], [0, m]])}$ et $B = P\Delta P^{-1}$. Alors $B^2 = A$. **Donne la première ligne de $B$.**${COUPLE}`, answer: `(${B[0][0]} ; ${B[0][1]})`, placeholder: '(b₁₁ ; b₁₂)',
      hint1: r`Calcule $P^{-1}$, puis le produit $P\Delta P^{-1}$.`, hint2: r`$\det P = ${D}$, donc $P^{-1} = ${mat([[v[1] / D, -v[0] / D], [-u[1] / D, u[0] / D]].map((l0) => l0.map((x) => x + 0)))}$.`,
      solution: r`$\det P = ${D}$, donc $P^{-1} = ${mat([[v[1] / D, -v[0] / D], [-u[1] / D, u[0] / D]].map((l0) => l0.map((x) => x + 0)))}$.

$P\Delta = ${mat([[l * u[0], m * v[0]], [l * u[1], m * v[1]]])}$ : chaque colonne de $P$ est multipliée par la valeur correspondante.

$B = P\Delta P^{-1} = ${mat(B)}$, et sa première ligne est $(${B[0][0]} ; ${B[0][1]})$.

**Pourquoi $B^2 = A$.** $B^2 = P\Delta P^{-1}P\Delta P^{-1} = P\Delta^2P^{-1} = PDP^{-1} = A$.`
    });
  };
  const VRAI09 = [
    [r`Tout sous-espace vectoriel contient le vecteur nul.`, r`C'est le premier point à vérifier.`],
    [r`Dans un espace de dimension $3$, une famille de $4$ vecteurs est toujours liée.`, r`Une famille libre a au plus $3$ vecteurs.`],
    [r`Si $f$ est linéaire et si $\text{Ker} f = \{0\}$, alors $f$ est injective.`, r`$f(u) = f(v)$ donne $f(u - v) = 0$, donc $u = v$.`],
    [r`Si $A$ est une matrice carrée d'ordre $3$ avec trois valeurs propres distinctes, elle est diagonalisable.`, r`Il y a trois sous-espaces propres de dimension au moins $1$ : la somme des dimensions vaut $3$.`],
    [r`$0$ est valeur propre de $A$ si et seulement si $A$ n'est pas inversible.`, r`Les deux disent que $AX = 0$ a une solution $X \neq 0$.`],
    [r`Si $u$ et $v$ sont deux vecteurs propres associés à la même valeur propre $\lambda$ et si $u + v \neq 0$, alors $u + v$ est un vecteur propre.`, r`$A(u + v) = \lambda u + \lambda v = \lambda(u + v)$.`]
  ];
  const FAUX09 = [
    [r`Une matrice carrée d'ordre $3$ qui n'a que deux valeurs propres n'est pas diagonalisable.`, r`La matrice diagonale de coefficients $1, 1, 2$ est diagonalisable. Il faut comparer la somme des dimensions à $3$.`],
    [r`Trois vecteurs de $\mathbb{R}^3$ deux à deux non colinéaires forment une famille libre.`, r`$(1, 0, 0)$, $(0, 1, 0)$ et $(1, 1, 0)$ : le troisième est la somme des deux autres.`],
    [r`La réunion de deux sous-espaces vectoriels est toujours un sous-espace vectoriel.`, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ sont dans la réunion des deux axes, mais pas leur somme.`],
    [r`L'espace $\mathbb{R}_3[X]$ est de dimension $3$.`, r`Sa base $(1, X, X^2, X^3)$ a quatre éléments : la dimension est $4$.`],
    [r`Si $f$ est une application linéaire de $\mathbb{R}^3$ dans $\mathbb{R}^2$, elle peut être injective.`, r`Le rang est au plus $2$, donc le noyau est de dimension au moins $1$.`],
    [r`La somme de deux vecteurs propres d'une matrice, quand elle n'est pas nulle, est toujours un vecteur propre.`, r`C'est faux pour deux valeurs propres différentes : $A(u + v) = \lambda u + \mu v$.`]
  ];
  const juger09 = () => juger({
    titre: 'Algèbre linéaire : juger des affirmations', competence: 'Vérifier des propriétés de dimension et de valeurs propres', sujet: r`Pour chaque affirmation, cherche un petit exemple qui la contredit.`,
    vrais: VRAI09, faux: FAUX09, indice: 'Pense aux matrices diagonales et aux vecteurs de la base canonique : ils suffisent souvent.', indice2: r`Diagonalisable : la somme des dimensions des sous-espaces propres est égale à la taille.`
  });
  const ordre09 = () => pick([
    () => preuve({
      titre: 'deux vecteurs propres forment une famille libre', sujet: r`$u$ et $v$ sont deux vecteurs propres de $A$, associés à des valeurs propres $\lambda \neq \mu$. On veut démontrer que la famille $(u, v)$ est libre.`,
      etapes: [
        r`On part d'une combinaison nulle : $xu + yv = 0$, avec $x$ et $y$ réels.`,
        r`On multiplie cette égalité par $A$ : $x\lambda u + y\mu v = 0$.`,
        r`On retranche à cette nouvelle égalité $\lambda$ fois la première : il reste $y(\mu - \lambda)v = 0$.`,
        r`Or $\mu - \lambda \neq 0$ et $v \neq 0$, car un vecteur propre n'est jamais nul. Donc $y = 0$.`,
        r`Il reste $xu = 0$ avec $u \neq 0$, donc $x = 0$ : la famille est libre.`
      ],
      retenir: r`On élimine un vecteur en combinant la relation de départ et son image par $A$.`
    }),
    () => preuve({
      titre: 'noyau nul et injectivité', sujet: r`$f$ est une application linéaire de $E$ dans $F$, avec $\text{Ker} f = \{0\}$. On veut démontrer que $f$ est injective.`,
      etapes: [
        r`Soit $u$ et $v$ deux vecteurs de $E$ tels que $f(u) = f(v)$.`,
        r`On passe tout du même côté : $f(u) - f(v) = 0$. Par linéarité, cela s'écrit $f(u - v) = 0$.`,
        r`Cette égalité signifie que $u - v$ appartient au noyau de $f$.`,
        r`Ce noyau ne contient que le vecteur nul, donc $u - v = 0$ et $u = v$ : $f$ est injective.`
      ],
      retenir: r`Pour une application linéaire, il suffit d'étudier les antécédents de $0$.`
    }),
    () => preuve({
      titre: 'les puissances d\'une matrice diagonalisable', sujet: r`$A = PDP^{-1}$. On veut démontrer par récurrence que $A^n = PD^nP^{-1}$ pour tout $n \ge 0$.`,
      etapes: [
        r`**Initialisation.** $PD^0P^{-1} = PP^{-1} = I$, et $A^0 = I$ : la formule est vraie pour $n = 0$.`,
        r`**Hérédité.** On fixe $n$ tel que $A^n = PD^nP^{-1}$, et on écrit $A^{n+1} = A^nA$.`,
        r`On remplace les deux facteurs : $A^{n+1} = PD^nP^{-1} \times PDP^{-1}$.`,
        r`Au milieu, $P^{-1}P = I$ : il reste $A^{n+1} = PD^nDP^{-1}$.`,
        r`Comme $D^nD = D^{n+1}$, on obtient $A^{n+1} = PD^{n+1}P^{-1}$, et la formule est vraie pour tout $n$ par récurrence.`
      ],
      retenir: r`Toutes les simplifications viennent de $P^{-1}P = I$. Il reste à élever une matrice diagonale à la puissance $n$, ce qui est immédiat.`
    })
  ])();
  const erreurDiago09 = () => {
    const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 1], [1, 3]], [[1, -1], [1, 1]], [[1, 1], [2, 1]], [[1, 2], [1, 1]]]), l = rnd(1, 5), m = rnd(-3, 4, [l, 0]), D = u[0] * v[1] - u[1] * v[0];
    const A = [[(l * u[0] * v[1] - m * v[0] * u[1]) / D, (-l * u[0] * v[0] + m * v[0] * u[0]) / D], [(l * u[1] * v[1] - m * v[1] * u[1]) / D, (-l * u[1] * v[0] + m * v[1] * u[0]) / D]].map((r0) => r0.map((x) => x + 0));
    if (A.flat().some((x) => !Number.isInteger(x) || !x)) return erreurDiago09();
    const faux = pick([1, 2, 3, 4]), s = l + m, p = l * m, eq = (S, P) => `x^2 ${S ? `${S > 0 ? '-' : '+'} ${co(Math.abs(S))}x ` : ''}${pm(P)}`, s1 = faux === 1 ? -s : s, L2 = faux === 1 ? [-l, -m] : faux === 2 ? [-l, -m] : [l, m], perm = (w) => [w[1], w[0]], u1 = faux === 3 ? [u[1], u[0]] : u, v1 = faux === 4 ? pick([[-v[0], v[1]], [v[1], v[0]]]) : v;
    const prop = (w, k) => A[0][0] * w[0] + A[0][1] * w[1] === k * w[0] && A[1][0] * w[0] + A[1][1] * w[1] === k * w[1];
    if ((faux === 1 && !s) || (faux === 2 && l === -m) || (faux === 3 && prop(u1, l)) || (faux === 4 && prop(v1, m)) || perm(u).length !== 2) return erreurDiago09();
    return G._errorQuestion({
      sujet: 'diagonaliser une matrice d\'ordre 2', competence: 'Contrôler des valeurs propres et des vecteurs propres',
      intro: r`Un étudiant diagonalise $A = ${mat(A)}$. On note $x$ l'inconnue qui représente une valeur propre.`,
      lignes: [r`$\det(A - xI_2) = ${eq(s1, p)}$`, r`Les valeurs propres sont $${L2[0]}$ et $${L2[1]}$.`, r`$X_1 = ${col(u1)}$ est un vecteur propre associé à la première.`, r`$X_2 = ${col(v1)}$ est un vecteur propre associé à la seconde.`],
      fausse: faux, pourquoi: { 1: r`$(${A[0][0]} - x)(${A[1][1]} - x) - ${par(A[0][1])} \times ${par(A[1][0])} = ${eq(s, p)}$ : il y a une erreur de signe sur le terme en $x$.`, 2: r`Les solutions de $${eq(s, p)} = 0$ sont $${l}$ et $${m}$ : les signes ont été inversés.`, 3: r`$A${col(u1)} = ${col([A[0][0] * u1[0] + A[0][1] * u1[1], A[1][0] * u1[0] + A[1][1] * u1[1]])}$, qui n'est pas égal à $${co(l)}X_1$.`, 4: r`$A${col(v1)} = ${col([A[0][0] * v1[0] + A[0][1] * v1[1], A[1][0] * v1[0] + A[1][1] * v1[1]])}$, qui n'est pas égal à $${m === 1 ? '' : m === -1 ? '-' : m}X_2$.` }[faux],
      correction: r`Les valeurs propres sont $${l}$ et $${m}$, avec par exemple les vecteurs propres $${col(u)}$ et $${col(v)}$.`,
      indice: r`Un vecteur propre se vérifie en une multiplication : calcule $AX_1$ et $AX_2$.`, indice2: r`$\det(A - xI_2) = (a - x)(d - x) - bc$.`
    }, 'veto-09', 3);
  };

  // ===================================================================== veto-10 : géométrie et produit scalaire
  const ps10 = (u, v) => total(u.map((x, i) => x * v[i]));
  const v10 = (u) => `(${u.join(', ')})`;
  /** Somme de produits écrite sans terme nul : « 2 × 3 - 1 × 4 » */
  const produits10 = (u, v) => u.map((x, i) => (x && v[i] ? r`${par(x)} \times ${par(v[i])}` : null)).filter(Boolean).join(' + ') || '0';
  const TRIPLES10 = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [2, 10, 11, 15]];
  const melange10 = (l) => G.shuffle(l).map((x) => x * pick([1, -1]));
  const unitaire10 = () => {
    const t = pick(TRIPLES10), u = melange10(t.slice(0, 3)), n = t[3], i = rnd(0, 2);
    return exo({
      title: 'Rendre un vecteur unitaire', skill: 'Diviser un vecteur par sa norme',
      statement: r`Soit $u = ${v10(u)}$. On pose $e = \dfrac{1}{\|u\|}u$. **Quelle est la ${['première', 'deuxième', 'troisième'][i]} coordonnée de $e$ ?**${IRR}`, answer: qa(u[i], n), placeholder: 'Fraction irréductible',
      hint1: r`Calcule d'abord la norme de $u$.`, hint2: r`$\|u\| = \sqrt{${u.map((x) => par(x) + '^2').join(' + ')}}$, puis divise la coordonnée par ce nombre.`,
      solution: r`$\|u\| = \sqrt{${u.map((x) => x * x).join(' + ')}} = \sqrt{${n * n}} = ${n}$.

La coordonnée demandée est $${fr(u[i], n)}$. Le vecteur $e$ a la même direction et le même sens que $u$, et sa norme vaut $1$.`
    });
  };
  const gravite10 = () => {
    const G0 = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], A = suite(3, () => rnd(-5, 7)), B = suite(3, () => rnd(-5, 7)), C = G0.map((g, i) => 3 * g - A[i] - B[i]);
    if (C.some((x) => Math.abs(x) > 12) || !A.concat(B, C).every((x) => x)) return gravite10();
    return exo({
      title: 'Centre de gravité d\'un triangle', skill: 'Traduire une égalité de vecteurs en coordonnées',
      statement: r`Dans l'espace, on donne $A${v10(A)}$, $B${v10(B)}$ et $C${v10(C)}$. Le point $G$ vérifie $\vec{GA} + \vec{GB} + \vec{GC} = \vec 0$.

**Donne les coordonnées de $G$.**${TRIPLET}`, answer: `(${G0.join(' ; ')})`, placeholder: '(x ; y ; z)',
      hint1: r`Écris l'égalité pour la première coordonnée seulement.`, hint2: r`$(x_A - x_G) + (x_B - x_G) + (x_C - x_G) = 0$ donne $x_G$ : c'est la moyenne des trois abscisses.`,
      solution: r`Pour chaque coordonnée, l'égalité donne la moyenne des trois points.

• $x_G = \dfrac{${A[0]} ${pm(B[0])} ${pm(C[0])}}{3} = ${G0[0]}$
• $y_G = \dfrac{${A[1]} ${pm(B[1])} ${pm(C[1])}}{3} = ${G0[1]}$
• $z_G = \dfrac{${A[2]} ${pm(B[2])} ${pm(C[2])}}{3} = ${G0[2]}$

Donc $G${v10(G0)}$ : c'est le centre de gravité du triangle.`
    });
  };
  const orthoR410 = () => {
    const u = suite(4, () => rnd(-4, 5, [0])), k = rnd(-6, 7), i = rnd(0, 3), v = suite(4, () => rnd(-4, 5, [0])), s = ps10(u, v) - u[i] * v[i];
    if (s % u[i] || Math.abs(s / u[i]) > 9) return orthoR410();
    const a = -s / u[i];
    return exo({
      title: 'Orthogonalité dans ℝ⁴', skill: 'Utiliser le produit scalaire de ℝⁿ',
      statement: r`Pour quelle valeur de $a$ les vecteurs $u = ${v10(u)}$ et $v = ${v10(v.map((x, j) => (j === i ? 'a' : x)))}$ de $\mathbb{R}^4$ sont-ils orthogonaux ?`, answer: String(a), placeholder: 'Un entier',
      hint1: r`Deux vecteurs sont orthogonaux quand leur produit scalaire est nul.`, hint2: r`$\langle u, v\rangle = u_1v_1 + u_2v_2 + u_3v_3 + u_4v_4$ : c'est la même formule que dans le plan, avec quatre termes.`,
      solution: r`$\langle u, v\rangle = ${s} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}a$, où $${s}$ est la somme des trois autres produits.

$\langle u, v\rangle = 0$ donne $${co(u[i])}a = ${-s}$, donc $a = ${a}$.`.replace(/= 0 ([+-]) /, (m, x) => (x === '-' ? '= -' : '= '))
    });
  };
  const figureScalaire10 = (tier) => {
    let u, v; do { u = [rnd(-4, 4), rnd(-3, 4)]; v = [rnd(-4, 4), rnd(-3, 4)]; } while (u[0] * v[1] === u[1] * v[0] || !(u[0] || u[1]) || !(v[0] || v[1]) || Math.hypot(...u) < 1.5 || Math.hypot(...v) < 1.5);
    const proj = tier === 2, g = repere(-4, 4, -3, 4, 34); if (proj) { u = [rnd(2, 4) * pick([1, -1]), 0]; if (!v[0] || !v[1]) return figureScalaire10(tier); }
    const F = (p, c, n) => fleche(g.X(0), g.Y(0), g.X(p[0]), g.Y(p[1]), c) + T(Math.min(g.X(p[0]) + (p[0] < 0 ? -14 : 14), g.w - 9), Math.max(g.Y(p[1]) + (p[1] < 0 ? 18 : -8), 15), n, { c, s: 16 });
    if (proj) { // carré de la distance entre les extrémités : Al-Kashi autrement
      const w = [u[0] - v[0], u[1] - v[1]], d = ps10(w, w);
      return exo({
        title: 'Produit scalaire lu sur une figure', skill: 'Passer du dessin au calcul',
        statement: r`Le quadrillage a pour côté $1$. **Calcule $\|\vec u - \vec v\|^2$.**${svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et v de coordonnées (${v[0]} ; ${v[1]})`, g.b + F(u, BLUE, 'u') + F(v, RED, 'v'))}`, answer: String(d), placeholder: 'Un entier',
        hint1: r`Lis les coordonnées des deux vecteurs.`, hint2: r`$\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u \cdot \vec v + \|\vec v\|^2$, ou calcule directement les coordonnées de $\vec u - \vec v$.`,
        solution: r`On lit $\vec u${v10(u)}$ et $\vec v${v10(v)}$, donc $\vec u - \vec v$ a pour coordonnées $${v10(w)}$ et $\|\vec u - \vec v\|^2 = ${w[0] ** 2} + ${w[1] ** 2} = ${d}$.

**Contrôle.** $\|\vec u\|^2 - 2\,\vec u \cdot \vec v + \|\vec v\|^2 = ${ps10(u, u)} - 2 \times ${par(ps10(u, v))} + ${ps10(v, v)} = ${d}$. C'est le carré de la distance entre les deux extrémités.`
      });
    }
    const s = ps10(u, v);
    return exo({
      title: 'Produit scalaire lu sur une figure', skill: 'Passer du dessin au calcul',
      statement: r`Le quadrillage a pour côté $1$. **Calcule $\vec u \cdot \vec v$.**${svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et v de coordonnées (${v[0]} ; ${v[1]})`, g.b + F(u, BLUE, 'u') + F(v, RED, 'v'))}`, answer: String(s), placeholder: 'Un entier',
      hint1: r`Lis les coordonnées des deux vecteurs.`, hint2: r`$\vec u \cdot \vec v = xx' + yy'$. Prévois le signe : positif si l'angle est aigu, négatif s'il est obtus.`,
      solution: r`On lit $\vec u${v10(u)}$ et $\vec v${v10(v)}$. Donc $\vec u \cdot \vec v = ${produits10(u, v)} = ${s}$.

**Contrôle.** ${s > 0 ? 'Le résultat est positif : l\'angle dessiné est bien aigu.' : s < 0 ? 'Le résultat est négatif : l\'angle dessiné est bien obtus.' : 'Le résultat est nul : les deux flèches sont bien perpendiculaires.'}`
    });
  };
  const paramDroite10 = () => {
    const A = suite(3, () => rnd(-4, 5, [0])), u = suite(3, () => rnd(-3, 4, [0])), t = rnd(-4, 5, [0, 1]), M = A.map((x, i) => x + t * u[i]), i = rnd(0, 2), j = (i + rnd(1, 2)) % 3, n = ['x', 'y', 'z'];
    return exo({
      title: 'Point d\'une droite paramétrée', skill: 'Utiliser une représentation paramétrique',
      statement: r`Une droite de l'espace a pour représentation paramétrique $\begin{cases} ${A.map((x, k) => `${n[k]} = ${x} ${u[k] < 0 ? '-' : '+'} ${co(Math.abs(u[k]))}t`).join(r` \\ `)} \end{cases}$, avec $t \in \mathbb{R}$.

Un point $M$ de cette droite vérifie $${n[i]} = ${M[i]}$. **Quelle est la valeur de $${n[j]}$ pour ce point ?**`, answer: String(M[j]), placeholder: 'Un entier',
      hint1: r`Un point de la droite correspond à une seule valeur de $t$. Commence par la trouver.`, hint2: r`Résous $${A[i]} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}t = ${M[i]}$.`,
      solution: r`$${A[i]} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}t = ${M[i]}$ donne $t = ${t}$.

Alors $${n[j]} = ${A[j]} ${pm(u[j])} \times ${par(t)} = ${M[j]}$. Le point est $M${v10(M)}$.`
    });
  };
  const coordBON10 = () => {
    const B = pick([[[1, 2, 2], [2, 1, -2], [2, -2, 1], 3], [[2, 3, 6], [3, -6, 2], [6, 2, -3], 7], [[2, -1, 2], [2, 2, -1], [-1, 2, 2], 3], [[1, -2, 2], [2, 2, 1], [-2, 1, 2], 3]]), n = B[3], x = suite(3, () => rnd(-4, 6)), i = rnd(0, 2), s = ps10(x, B[i]);
    if (!x.some((c) => c) || x.filter((c) => c).length < 2) return coordBON10();
    return exo({
      title: 'Coordonnées dans une base orthonormée', skill: 'Remplacer un système par un produit scalaire',
      statement: r`On admet que $e_1 = ${fr(1, n)}${v10(B[0])}$, $e_2 = ${fr(1, n)}${v10(B[1])}$ et $e_3 = ${fr(1, n)}${v10(B[2])}$ forment une base orthonormée de $\mathbb{R}^3$.

**Quelle est la ${['première', 'deuxième', 'troisième'][i]} coordonnée de $x = ${v10(x)}$ dans cette base ?**${IRR}`, answer: qa(s, n), placeholder: 'Fraction irréductible',
      hint1: r`Il n'y a pas de système à résoudre : la base est orthonormée.`, hint2: r`La coordonnée sur $e_{${i + 1}}$ est $\langle x, e_{${i + 1}}\rangle$. N'oublie pas le facteur $${fr(1, n)}$.`,
      solution: r`Dans une base orthonormée, $x = \langle x, e_1\rangle e_1 + \langle x, e_2\rangle e_2 + \langle x, e_3\rangle e_3$.

$\langle x, e_{${i + 1}}\rangle = ${fr(1, n)}\left(${produits10(x, B[i])}\right) = ${fr(s, n)}$.`
    });
  };
  const normalPlan10 = () => {
    let u, v, w; do { u = suite(3, () => rnd(-3, 3)); v = suite(3, () => rnd(-3, 3)); w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; } while (!w[2] || w[0] % w[2] || w[1] % w[2] || (!w[0] && !w[1]) || Math.max(...w.map((x) => Math.abs(x / w[2]))) > 7 || Math.abs(w[2]) < 1);
    const a = w[0] / w[2] + 0, b = w[1] / w[2] + 0, eq = (p) => `${comb10([[p[0], 'a'], [p[1], 'b']])} = ${-p[2] + 0}`;
    return exo({
      title: 'Vecteur normal à un plan engendré par deux vecteurs', skill: 'Traduire deux orthogonalités par un système',
      statement: r`Soit $F = \text{Vect}(u, v)$, avec $u = ${v10(u)}$ et $v = ${v10(v)}$. Le vecteur $n = (a, b, 1)$ est orthogonal à $F$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Il suffit que $n$ soit orthogonal à $u$ et à $v$.`, hint2: r`$\langle n, u\rangle = 0$ donne $${eq(u)}$, et $\langle n, v\rangle = 0$ donne $${eq(v)}$.`,
      solution: r`$n$ est orthogonal à tout vecteur de $F$ dès qu'il est orthogonal à $u$ et à $v$, par linéarité.

On obtient $\begin{cases} ${eq(u)} \\ ${eq(v)} \end{cases}$, dont la solution est $a = ${a}$ et $b = ${b}$.

Le plan $F$ a donc pour équation $${comb10([[a, 'x'], [b, 'y'], [1, 'z']])} = 0$.`
    });
  };
  /** Combinaison ax + by… sans terme nul ni « + -3 » */
  const comb10 = (l) => l.filter(([a]) => a).map(([a, n], i) => (i ? `${a < 0 ? '-' : '+'} ${co(Math.abs(a))}${n}` : `${co(a)}${n}`)).join(' ') || '0';
  const dimOrtho10 = (tier) => {
    const n = rnd(3, 6);
    if (tier === 2) {
      const d = rnd(1, n - 1);
      return exo({
        title: 'Dimension de l\'orthogonal', skill: 'Utiliser dim F + dim F⊥ = n',
        statement: r`$F$ est un sous-espace vectoriel de $\mathbb{R}^{${n}}$ qui a une base de $${d}$ vecteur${d > 1 ? 's' : ''}. **Quelle est la dimension de $F^\perp$ ?**`, answer: String(n - d), placeholder: 'Un entier',
        hint1: r`Tout vecteur de $\mathbb{R}^{${n}}$ s'écrit de façon unique comme somme d'un vecteur de $F$ et d'un vecteur de $F^\perp$.`, hint2: r`En réunissant une base de $F$ et une base de $F^\perp$, on obtient une base de $\mathbb{R}^{${n}}$.`,
        solution: r`$\dim F + \dim F^\perp = ${n}$ et $\dim F = ${d}$, donc $\dim F^\perp = ${n - d}$.

**Exemple.** Dans $\mathbb{R}^3$, l'orthogonal d'un plan est une droite, et l'orthogonal d'une droite est un plan.`
      });
    }
    // F défini par des équations ou des vecteurs, dont l'un peut être inutile
    const N = rnd(4, 5), a = suite(N, () => rnd(-2, 3, [0])), b = suite(N, () => rnd(-2, 3)), k = rnd(-2, 3, [0, 1]), lie = Math.random() < 0.5, c = lie ? a.map((x, i) => x * k) : b, L = [a, c], rg = a.some((x, i) => suite(N).some((j) => x * c[j] !== a[j] * c[i])) ? 2 : 1;
    if (!c.some((x) => x)) return dimOrtho10(tier);
    return exo({
      title: 'Dimension de l\'orthogonal', skill: 'Utiliser dim F + dim F⊥ = n',
      statement: r`Dans $\mathbb{R}^{${N}}$, on pose $F = \text{Vect}(u, v)$ avec $u = ${v10(a)}$ et $v = ${v10(c)}$. **Quelle est la dimension de $F^\perp$ ?**`, answer: String(N - rg), placeholder: 'Un entier',
      hint1: r`Cherche d'abord la dimension de $F$. Attention : deux vecteurs ne font pas toujours une base.`, hint2: r`$u$ et $v$ sont-ils colinéaires ? Ensuite, $\dim F + \dim F^\perp = ${N}$.`,
      solution: r`${rg === 1 ? r`$v = ${co(k)}u$ : les deux vecteurs sont colinéaires et non nuls, donc $\dim F = 1$.` : r`$u$ et $v$ ne sont pas colinéaires, donc $\dim F = 2$.`}

$\dim F^\perp = ${N} - ${rg} = ${N - rg}$. En effet, $F^\perp$ est l'ensemble des solutions d'un système homogène de rang $${rg}$ à $${N}$ inconnues.`
    });
  };
  const symetrique10 = () => {
    // S symétrique 2×2 de vecteurs propres orthogonaux u et u'
    const [a, b, n] = pick([[1, 1, 2], [2, 1, 5], [1, 2, 5], [3, 1, 10], [1, 3, 10], [1, -1, 2], [1, -2, 5], [2, -1, 5]]), l = rnd(-3, 5), m = l + n * pick([1, -1]), u = [a, b], w = [-b, a], x = rnd(-3, 3, [0]), y = rnd(-3, 3, [0]);
    if (!m || !l) return symetrique10();
    const z = [x * a - y * b, x * b + y * a], R = [x * l * a - y * m * b, x * l * b + y * m * a];
    return exo({
      title: 'Second vecteur propre d\'une matrice symétrique', skill: 'Utiliser l\'orthogonalité des vecteurs propres',
      statement: r`$S$ est une matrice symétrique réelle d'ordre $2$, de valeurs propres $${l}$ et $${m}$. Le vecteur $u = ${v10(u)}$ est un vecteur propre associé à $${l}$.

**Calcule $Sw$ pour $w = ${v10(z)}$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(… ; …)',
      hint1: r`Quels sont les vecteurs propres associés à $${m}$ ? Pense à l'orthogonalité.`, hint2: r`Le vecteur $v = ${v10(w)}$ est orthogonal à $u$ : il est propre pour $${m}$. Décompose $w$ sur $u$ et $v$.`,
      solution: r`$S$ est symétrique et ses deux valeurs propres sont distinctes : les vecteurs propres associés à $${m}$ sont orthogonaux à $u$. On peut prendre $v = ${v10(w)}$.

On décompose : $w = ${comb10([[x, 'u'], [y, 'v']])}$. Donc $Sw = ${comb10([[x * l, 'u'], [y * m, 'v']])} = ${v10(R)}$.

Sans la symétrie de $S$, on ne pourrait pas connaître $v$ : c'est l'hypothèse essentielle.`
    });
  };
  const trajectoire10 = (tier) => {
    const u = pick([[1, 2, 2], [2, 1, -2], [1, 1, 0], [1, 0, 2], [2, -1, 1], [1, -1, 1], [0, 1, 1], [1, 1, 2]]), k = rnd(1, 6), A = suite(3, () => rnd(-4, 5)), perp = pick([[2, -1, 0], [0, 2, -1], [1, 0, -1], [2, -2, 1], [1, 1, -2], [1, -1, 0], [0, 1, -1], [2, 0, -1], [1, -1, -1], [1, 2, 0]].filter((p) => ps10(p, u) === 0)), s = pick([1, -1, 2, -2]), P = A.map((x, i) => x + k * u[i] + s * perp[i]);
    if (!perp) return trajectoire10(tier);
    const AP = P.map((x, i) => x - A[i]), d2 = ps10(perp, perp) * s * s, L = ['x', 'y', 'z'], q4 = tier === 4;
    const eq = A.map((x, i) => (u[i] ? `${x ? `${x} ${u[i] < 0 ? '-' : '+'} ` : u[i] < 0 ? '-' : ''}${co(Math.abs(u[i]))}t` : String(x))).join(' ; ');
    return exo({
      title: 'Point le plus proche sur une trajectoire', skill: 'Projeter sur une droite pour minimiser une distance',
      statement: r`Un oiseau équipé d'une balise vole en ligne droite. À l'instant $t \ge 0$ (en minutes), sa position est $M_t(${eq})$, dans un repère orthonormé. Une antenne est au point $P(${P.join(' ; ')})$.

${q4 ? r`**Calcule le carré de la plus petite distance entre l'oiseau et l'antenne.**` : r`**À quel instant $t$ l'oiseau est-il le plus près de l'antenne ?**`}`, answer: String(q4 ? d2 : k), placeholder: 'Un entier',
      hint1: r`Au point le plus proche, le vecteur $\overrightarrow{M_tP}$ est orthogonal à la trajectoire.`, hint2: r`Vecteur directeur : $u = ${v10(u)}$. On part de $A = M_0$ : $\langle\overrightarrow{AP} - tu, u\rangle = 0$, donc $t = \dfrac{\langle\overrightarrow{AP}, u\rangle}{\|u\|^2}$.`,
      solution: r`La trajectoire passe par $A${v10(A)}$ et a pour vecteur directeur $u = ${v10(u)}$. On a $\overrightarrow{AP} = ${v10(AP)}$.

La distance est minimale quand $\overrightarrow{M_tP} = \overrightarrow{AP} - tu$ est orthogonal à $u$ :

$t = \dfrac{\langle\overrightarrow{AP}, u\rangle}{\|u\|^2} = \dfrac{${ps10(AP, u)}}{${ps10(u, u)}} = ${k}$.${q4 ? r`

À cet instant, $\overrightarrow{M_tP} = ${v10(perp.map((x) => x * s + 0))}$, et le carré de la distance est $${perp.map((x) => (x * s) ** 2).join(' + ').replace(/ \+ 0\b/g, '').replace(/^0 \+ /, '')} = ${d2}$.` : r`

Cette valeur est positive : elle convient. On aurait aussi pu minimiser le trinôme $\|\overrightarrow{M_tP}\|^2$.`}`
    });
  };
  const maxLineaire10 = () => {
    const t = pick(TRIPLES10), c = melange10(t.slice(0, 3)), R = rnd(1, 5), v = t[3] * R, mn = Math.random() < 0.4;
    return exo({
      title: 'Maximum d\'une expression linéaire sur une sphère', skill: 'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
      statement: r`Les réels $x$, $y$ et $z$ vérifient $x^2 + y^2 + z^2 = ${R * R}$. **Quelle est la valeur ${mn ? 'minimale' : 'maximale'} de $${comb10([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$ ?**`, answer: String(mn ? -v : v), placeholder: 'Un entier',
      hint1: r`L'expression est un produit scalaire. Avec quel vecteur fixe ?`, hint2: r`$|\langle a, X\rangle| \le \|a\|\,\|X\|$, avec $a = ${v10(c)}$ et $\|X\| = ${R}$. La borne est-elle atteinte ?`,
      solution: r`On pose $a = ${v10(c)}$ et $X = (x, y, z)$. L'expression vaut $\langle a, X\rangle$, avec $\|a\| = \sqrt{${t[3] ** 2}} = ${t[3]}$ et $\|X\| = ${R}$.

D'après l'inégalité de Cauchy-Schwarz, $|\langle a, X\rangle| \le ${t[3]} \times ${R} = ${v}$.

**La borne est atteinte** pour $X = ${fr(mn ? -R : R, t[3])}a$, qui est bien de norme $${R}$ : on obtient $${mn ? -v : v}$. C'est la valeur ${mn ? 'minimale' : 'maximale'}.`
    });
  };
  const meilleur10 = () => {
    const n = 3, x = suite(n, () => rnd(1, 4)), num0 = suite(n, () => rnd(1, 12)), s = ps10(x, num0), q = ps10(x, x), ctx = pick([['la dose reçue', 'l\'effet mesuré'], ['la surface de peau', 'la quantité de crème absorbée'], ['le temps', 'la distance parcourue']]);
    if (new Set(x).size < 2 || new Set(x.map((a, i) => a + ' ' + num0[i])).size < 3 || num0.some((y, i) => y / x[i] > 6 || y / x[i] < 1) || q > 26) return meilleur10();
    return exo({
      title: 'Meilleur modèle proportionnel', skill: 'Voir un ajustement comme une projection',
      statement: r`On cherche un modèle $y = ax$ qui relie ${ctx[0]} $x$ à ${ctx[1]} $y$. On a trois mesures $(x_i ; y_i)$ : ${x.map((a, i) => `$(${a} ; ${num0[i]})$`).join(', ')}.

**Quelle valeur de $a$ rend minimale la somme $\sum_{i=1}^{3}(y_i - ax_i)^2$ ?**${IRR}`, answer: qa(s, q), placeholder: 'Fraction irréductible',
      hint1: r`Pose $x = ${v10(x)}$ et $y = ${v10(num0)}$ dans $\mathbb{R}^3$. La somme est $\|y - ax\|^2$.`, hint2: r`$ax$ est le vecteur de la droite $\text{Vect}(x)$ le plus proche de $y$ : c'est le projeté orthogonal de $y$, donc $a = \dfrac{\langle x, y\rangle}{\|x\|^2}$.`,
      solution: r`La somme vaut $\|y - ax\|^2$ : c'est le carré de la distance de $y$ à un vecteur de la droite $\text{Vect}(x)$. Elle est minimale quand $ax$ est le projeté orthogonal de $y$ sur cette droite.

$a = \dfrac{\langle x, y\rangle}{\|x\|^2} = \dfrac{${x.map((a, i) => r`${a} \times ${num0[i]}`).join(' + ')}}{${x.map((a) => `${a}^2`).join(' + ')}}${`${fr(s, q)}` === r`\dfrac{${s}}{${q}}` ? '' : r` = \dfrac{${s}}{${q}}`} = ${fr(s, q)}$.

Ce n'est pas la moyenne des trois quotients $\dfrac{y_i}{x_i}$ : les grandes valeurs de $x$ comptent davantage.`
    });
  };
  const VRAI10 = [
    [r`Deux vecteurs propres d'une matrice symétrique réelle, associés à des valeurs propres différentes, sont orthogonaux.`, r`$\lambda\langle X, Y\rangle = \langle AX, Y\rangle = \langle X, AY\rangle = \mu\langle X, Y\rangle$, avec $\lambda \neq \mu$.`],
    [r`Trois vecteurs non nuls de $\mathbb{R}^3$, deux à deux orthogonaux, forment une base de $\mathbb{R}^3$.`, r`Une famille de vecteurs non nuls deux à deux orthogonaux est libre, et elle a ici $3$ vecteurs.`],
    [r`Si $P$ est une matrice orthogonale, alors $P^{-1} = P^{T}$.`, r`C'est la traduction de $P^{T}P = I_n$.`],
    [r`Si $\langle x, y\rangle = 0$, alors $\|x + y\|^2 = \|x\|^2 + \|y\|^2$.`, r`C'est le théorème de Pythagore : le terme $2\langle x, y\rangle$ est nul.`],
    [r`Dans l'espace, l'ensemble des points tels que $x + 2y = 3$ est un plan.`, r`Il n'y a pas de condition sur $z$ : c'est un plan de vecteur normal $(1, 2, 0)$.`],
    [r`Si $p$ est la projection orthogonale sur $F$ et si $x \in F$, alors $p(x) = x$.`, r`Le vecteur de $F$ le plus proche de $x$ est $x$ lui-même.`]
  ];
  const FAUX10 = [
    [r`Dans le plan, le vecteur $(2, 3)$ dirige la droite d'équation $2x + 3y - 1 = 0$.`, r`Il lui est **normal**. Un vecteur directeur est $(-3, 2)$.`],
    [r`Si $\|x + y\| = \|x\| + \|y\|$, alors $x$ et $y$ sont orthogonaux.`, r`C'est le contraire : ils sont colinéaires et de même sens.`],
    [r`Une matrice dont les colonnes sont deux à deux orthogonales est une matrice orthogonale.`, r`Il faut aussi que les colonnes soient de norme $1$ : $2I_2$ n'est pas orthogonale.`],
    [r`Dans l'espace, deux droites qui ne se coupent pas sont parallèles.`, r`Elles peuvent être non coplanaires.`],
    [r`Si $\langle x, y\rangle = \langle x, z\rangle$ avec $x \neq 0$, alors $y = z$.`, r`On sait seulement que $y - z$ est orthogonal à $x$.`],
    [r`Toute matrice carrée réelle qui est diagonalisable est symétrique.`, r`$${mat([[1, 1], [0, 2]])}$ a deux valeurs propres distinctes, mais n'est pas symétrique.`]
  ];
  const juger10 = () => juger({
    titre: 'Produit scalaire et géométrie : juger des affirmations', competence: 'Vérifier les hypothèses d\'un énoncé de géométrie', sujet: r`On travaille dans $\mathbb{R}^n$ avec son produit scalaire usuel.`,
    vrais: VRAI10, faux: FAUX10, indice: 'Fais un dessin dans le plan ou dans l\'espace pour chaque affirmation.', indice2: r`Distingue bien normal et directeur, orthogonal et orthonormé.`
  });
  const ordre10 = () => pick([
    () => preuve({
      titre: 'vecteurs propres d\'une matrice symétrique', sujet: r`$A$ est symétrique réelle. $X$ et $Y$ sont des vecteurs propres associés à deux valeurs propres $\lambda \neq \mu$. On veut démontrer que $\langle X, Y\rangle = 0$.`,
      etapes: [
        r`On calcule $\langle AX, Y\rangle$ de deux façons. D'abord, $AX = \lambda X$, donc $\langle AX, Y\rangle = \lambda\langle X, Y\rangle$.`,
        r`Ensuite, avec les matrices : $\langle AX, Y\rangle = (AX)^{T}Y = X^{T}A^{T}Y$.`,
        r`Comme $A^{T} = A$, ce second calcul devient $X^{T}(AY) = \langle X, AY\rangle = \mu\langle X, Y\rangle$.`,
        r`On compare les deux résultats : $(\lambda - \mu)\langle X, Y\rangle = 0$.`,
        r`Or $\lambda - \mu \neq 0$, donc $\langle X, Y\rangle = 0$.`
      ],
      retenir: r`La symétrie de $A$ permet de faire passer $A$ d'un côté à l'autre du produit scalaire.`
    }),
    () => preuve({
      titre: 'le projeté est le point le plus proche', sujet: r`$F$ est un sous-espace de $\mathbb{R}^n$, $x \in \mathbb{R}^n$ et $p(x)$ est son projeté orthogonal sur $F$. On veut démontrer que $\|x - y\| \ge \|x - p(x)\|$ pour tout $y \in F$.`,
      etapes: [
        r`Soit $y \in F$. On écrit $x - y = (x - p(x)) + (p(x) - y)$.`,
        r`Dans cette somme, $p(x) - y$ appartient à $F$, car $p(x)$ et $y$ sont dans $F$.`,
        r`Et $x - p(x)$ est dans $F^\perp$ : les deux termes de la somme sont donc orthogonaux.`,
        r`Le théorème de Pythagore donne alors $\|x - y\|^2 = \|x - p(x)\|^2 + \|p(x) - y\|^2$.`,
        r`Le dernier carré est positif, donc $\|x - y\|^2 \ge \|x - p(x)\|^2$. On conclut en prenant les racines carrées.`
      ],
      retenir: r`On fait apparaître le projeté dans la différence, puis on applique Pythagore.`
    }),
    () => preuve({
      titre: 'l\'inégalité triangulaire', sujet: r`$x$ et $y$ sont deux vecteurs de $\mathbb{R}^n$. On admet l'inégalité de Cauchy-Schwarz et on veut démontrer que $\|x + y\| \le \|x\| + \|y\|$.`,
      etapes: [
        r`On développe le carré de la norme : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y\rangle + \|y\|^2$.`,
        r`On majore le terme du milieu avec l'inégalité de Cauchy-Schwarz : $\langle x, y\rangle \le \|x\|\,\|y\|$.`,
        r`On obtient $\|x + y\|^2 \le \|x\|^2 + 2\|x\|\,\|y\| + \|y\|^2$.`,
        r`On reconnaît une identité remarquable dans ce majorant : c'est $(\|x\| + \|y\|)^2$.`,
        r`Les deux nombres $\|x + y\|$ et $\|x\| + \|y\|$ sont positifs : on peut prendre les racines carrées, et l'inégalité est démontrée.`
      ],
      retenir: r`Avec des normes, on travaille d'abord sur les carrés, puis on vérifie les signes avant de prendre les racines.`
    })
  ])();
  const erreurProjection10 = () => {
    const u = pick([[1, 1, 1], [1, 2, 2], [2, 1, -2], [1, -1, 1], [1, 0, 1], [1, 2, 0], [2, -1, 1], [1, 1, 0]]), n2 = ps10(u, u), k = rnd(-2, 3, [0]), z = pick([[1, -1, 0], [2, -1, 0], [0, 1, -1], [1, 0, -1], [2, 0, -1], [0, 1, 1], [1, 1, 0], [1, 2, 0], [0, 2, -1], [1, 1, 1], [0, 0, 1], [1, 1, -1], [1, 0, 1], [1, -2, 0]].filter((w) => ps10(w, u) === 0)), s = pick([1, -1, 2, 3]), x = u.map((a, i) => k * a + s * z[i]), P = k * n2, faux = pick([1, 2, 3, 4]);
    if (x.filter((a) => a).length < 2) return erreurProjection10();
    const L1 = faux === 1 ? P + pick([-1, 1]) * pick([1, 2, 3]) : P, N = faux === 2 ? u.map(Math.abs).reduce((a, b) => a + b) : n2; if (faux === 2 && N === n2) return erreurProjection10();
    const c = fr(L1, N), pr = faux === 3 ? u.map((a) => a + k) : null, coord = (d) => u.map((a) => (Number.isInteger(L1 * a / d) ? String(L1 * a / d + 0) : fr(L1 * a, d))), px = u.map((a) => L1 * a / N), p3 = faux === 3 ? pr : px; if (faux === 3 && pr.every((a, i) => a === px[i])) return erreurProjection10();
    if (px.some((a) => Math.abs(a * N * 1 - Math.round(a * N)) > 1e-9)) return erreurProjection10();
    const zz = x.map((a, i) => [a * N - (faux === 3 ? pr[i] * N : L1 * u[i]), N]), res = zz.map(([a, b], i) => (faux === 4 ? [a + 2 * (faux === 3 ? 0 : L1 * u[i]), b] : [a, b])), f = ([a, b]) => (Number.isInteger(a / b) ? String(a / b + 0) : fr(a, b));
    return G._errorQuestion({
      sujet: 'projeter sur une droite', competence: 'Contrôler une projection orthogonale',
      intro: r`Un étudiant projette $x = ${v10(x)}$ sur la droite $D = \text{Vect}(u)$, avec $u = ${v10(u)}$, puis sur $D^\perp$.`,
      lignes: [r`$\langle x, u\rangle = ${L1}$`, r`$\|u\|^2 = ${N}$`, r`Le projeté de $x$ sur $D$ est $p(x) = ${faux === 3 ? v10(pr) : `(${coord(N).join(', ')})`}$.`, r`Le projeté de $x$ sur $D^\perp$ est $x ${faux === 4 ? '+' : '-'} p(x) = (${res.map(f).join(', ')})$.`],
      fausse: faux, pourquoi: { 1: r`$\langle x, u\rangle = ${produits10(x, u)} = ${P}$.`, 2: r`$\|u\|^2 = ${u.filter((a) => a).map((a) => `${par(a)}^2`).join(' + ')} = ${n2}$ : on additionne les **carrés** des coordonnées.`, 3: r`On multiplie $u$ par le quotient $\dfrac{\langle x, u\rangle}{\|u\|^2} = ${k}$. On n'ajoute pas ce nombre aux coordonnées.`, 4: r`$x = p(x) + z$ avec $z \in D^\perp$, donc $z = x - p(x)$, et non $x + p(x)$.` }[faux],
      correction: r`$p(x) = \dfrac{${P}}{${n2}}u = ${v10(u.map((a) => k * a + 0))}$ et $x - p(x) = ${v10(z.map((a) => s * a + 0))}$. **Contrôle.** Ce dernier vecteur est bien orthogonal à $u$.`,
      indice: r`Contrôle final : $x - p(x)$ doit être orthogonal à $u$. Si ce n'est pas le cas, remonte les calculs.`, indice2: r`$p(x) = \dfrac{\langle x, u\rangle}{\|u\|^2}u$.`
    }, 'veto-10', 3);
  };

  // ===================================================================== veto-11 : probabilités et variables discrètes
  /** k dixièmes strictement positifs, de somme 10 */
  const dixiemes11 = (k) => { let l; do { l = suite(k - 1, () => rnd(1, 6)); l.push(10 - total(l)); } while (l[k - 1] < 1); return G.shuffle(l); };
  const tableau11 = (a, x, b, p) => r`$$\begin{array}{c|${x.map(() => 'c').join(':')}} ${a} & ${x.join(' & ')} \\ \hline ${b} & ${p.join(' & ')} \end{array}$$`;
  const repartition11 = (tier) => {
    const n = rnd(3, 4), x = G.shuffle([0, 1, 2, 3, 4, 5]).slice(0, n).sort((a, b) => a - b), p = dixiemes11(n), F = p.map((_, i) => total(p.slice(0, i + 1))), u = 52, X = (t) => 60 + (t + 1) * u, Y = (v) => 262 - v * 23.5;
    let b = '';
    for (let k = 0; k <= 10; k++) b += L(X(-1), Y(k), X(6), Y(k), { c: SOFT, w: 0.5 }) + T(X(-1) - 8, Y(k) + 4, txt(k / 10), { s: 12, w: 500, c: SOFT, a: 'end' });
    for (let k = 0; k <= 5; k++) b += L(X(k), Y(0), X(k), Y(10), { c: SOFT, w: 0.5 }) + T(X(k), Y(0) + 18, String(k), { s: 13, w: 500, c: SOFT });
    b += L(X(-1), Y(0), X(6), Y(0), { w: 1.8 }) + L(X(-1), Y(0), X(x[0]), Y(0), { c: BLUE, w: 3.4 });
    x.forEach((v, i) => { b += L(X(v), Y(F[i]), X(i < n - 1 ? x[i + 1] : 6), Y(F[i]), { c: BLUE, w: 3.4 }) + dot(X(v), Y(F[i]), BLUE, 4.5); });
    const fig = svg(X(6) + 14, Y(0) + 30, `Fonction de répartition en escalier. Avant ${x[0]}, elle vaut 0. ${x.map((v, i) => `À partir de ${v}, elle vaut ${txt(F[i] / 10)}`).join('. ')}`, b);
    const i = rnd(1, n - 1), g = rnd(0, n - 2), d = rnd(g + 1, n - 1), un = tier === 1, v = un ? p[i] : total(p.slice(g + 1, d + 1)), ap = un ? (i ? F[i - 1] : 0) : F[g];
    return exo({
      title: 'Fonction de répartition en escalier', skill: 'Lire une loi sur la fonction de répartition',
      statement: r`$X$ est le nombre de jeunes d'une portée. La figure montre sa fonction de répartition $F : x \mapsto P(X \le x)$.${fig}**Calcule $${un ? `P(X = ${x[i]})` : `P(${x[g]} < X \\le ${x[d]})`}$.**${DEC}`, answer: txt(v / 10), placeholder: 'Un nombre décimal',
      hint1: un ? r`Chaque saut de l'escalier correspond à une valeur prise par $X$.` : r`Exprime cette probabilité avec deux valeurs de $F$.`, hint2: un ? r`$P(X = ${x[i]})$ est la hauteur du saut en $${x[i]}$.` : r`$P(a < X \le b) = F(b) - F(a)$.`,
      solution: un ? r`La fonction $F$ passe de $${nb(ap / 10)}$ à $${nb(F[i] / 10)}$ en $${x[i]}$. La hauteur de ce saut est $${nb(F[i] / 10)} - ${nb(ap / 10)} = ${nb(v / 10)}$, donc $P(X = ${x[i]}) = ${nb(v / 10)}$.

$F(${x[i]}) = ${nb(F[i] / 10)}$ est autre chose : c'est la probabilité que $X$ soit inférieur ou égal à $${x[i]}$.` : r`$P(${x[g]} < X \le ${x[d]}) = F(${x[d]}) - F(${x[g]}) = ${nb(F[d] / 10)} - ${nb(ap / 10)} = ${nb(v / 10)}$.

L'inégalité est stricte à gauche : la valeur $${x[g]}$ n'est pas comptée. C'est bien ce que retire $F(${x[g]})$.`
    });
  };
  const reunion11 = () => {
    let a, b, c; do { a = rnd(15, 60); b = rnd(10, 60); c = rnd(3, Math.min(a, b) - 2); } while (a + b - c > 95 || a === b);
    const ctx = pick([['un chien d\'un refuge', 'il est vacciné', 'il est pucé'], ['une vache d\'un troupeau', 'elle est gestante', 'elle a plus de cinq ans'], ['un chat vu en consultation', 'il est en surpoids', 'il vit en appartement'], ['une ruche', 'elle a des varroas', 'elle est affaiblie']]), non = Math.random() < 0.5, v = non ? 100 - a - b + c : a + b - c;
    return exo({
      title: 'Probabilité de « ou », de « ni l\'un ni l\'autre »', skill: 'Compter une seule fois l\'intersection',
      statement: r`On choisit au hasard ${ctx[0]}. On note $A$ : « ${ctx[1]} » et $B$ : « ${ctx[2]} ». On sait que $P(A) = ${nb(a / 100)}$, $P(B) = ${nb(b / 100)}$ et $P(A \cap B) = ${nb(c / 100)}$.

**Calcule la probabilité que ${non ? 'ni $A$ ni $B$ ne soit réalisé' : 'l\'un au moins des deux événements $A$, $B$ soit réalisé'}.**${DEC}`, answer: txt(v / 100), placeholder: 'Un nombre décimal',
      hint1: non ? r`Quel est le contraire de « ni $A$ ni $B$ » ?` : r`« L'un au moins » se traduit par $A \cup B$.`, hint2: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$${non ? ', puis on passe au contraire' : ' : sans la soustraction, l\'intersection serait comptée deux fois'}.`,
      solution: r`$P(A \cup B) = ${nb(a / 100)} + ${nb(b / 100)} - ${nb(c / 100)} = ${nb((a + b - c) / 100)}$.${non ? r`

« Ni $A$ ni $B$ » est le contraire de $A \cup B$ : la probabilité cherchée est $1 - ${nb((a + b - c) / 100)} = ${nb(v / 100)}$.` : ''}

**Contrôle.** ${non ? r`Les quatre cas ($A$ seul, $B$ seul, les deux, aucun) ont pour probabilités $${nb((a - c) / 100)}$, $${nb((b - c) / 100)}$, $${nb(c / 100)}$ et $${nb(v / 100)}$, de somme $1$.` : r`$A$ seul : $${nb((a - c) / 100)}$ ; $B$ seul : $${nb((b - c) / 100)}$ ; les deux : $${nb(c / 100)}$. La somme est bien $${nb(v / 100)}$.`}`
    });
  };
  const transfert11 = () => {
    const n = 4, x = G.shuffle([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, n).sort((a, b) => a - b), p = dixiemes11(n), f = pick([[r`X^2`, (t) => t * t, 'son carré', (t) => `${par(t)}^2`], [r`|X|`, Math.abs, 'sa valeur absolue', (t) => `|${t}|`], [r`2^X`, (t) => 2 ** t, 'la puissance de 2 correspondante', (t) => `2^{${t}}`]]);
    if (f[0] !== 'X^2' && f[0] !== '|X|') x.splice(0, n, ...pick([[0, 1, 2, 3], [0, 1, 2, 4], [0, 1, 3, 4], [1, 2, 3, 4], [0, 2, 3, 4]]));
    if (f[0] !== '2^X' && x[0] >= 0) return transfert11();
    const y = x.map(f[1]), v = total(y.map((t, i) => t * p[i])) / 10;
    return exo({
      title: 'Théorème de transfert', skill: 'Calculer E(u(X)) sans chercher la loi de u(X)',
      statement: r`La loi de $X$ est donnée par le tableau :

${tableau11('x', x, 'P(X = x)', p.map((k) => nb(k / 10)))}

**Calcule $E(${f[0]})$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Remplace chaque valeur $x$ par ${f[2]}, en gardant sa probabilité.`, hint2: r`$E(u(X)) = \sum_x u(x)P(X = x)$.`,
      solution: r`D'après le théorème de transfert :

$E(${f[0]}) = ${y.map((t, i) => (t ? r`${t} \times ${nb(p[i] / 10)}` : null)).filter(Boolean).join(' + ')} = ${nb(v)}$${y.includes(0) ? ' (la valeur $0$ apporte un terme nul)' : ''}.

Ce n'est pas ${f[0] === '2^X' ? '$2^{E(X)}$' : f[0] === 'X^2' ? '$E(X)^2$' : '$|E(X)|$'} : ici, $E(X) = ${nb(total(x.map((t, i) => t * p[i])) / 10)}$.`
    });
  };
  const reconnaitre11 = (tier) => {
    const n = rnd(8, 40), p = pick([10, 20, 30, 40, 60, 70, 80, 90]), k = rnd(3, 12), N = rnd(7, 30), P = nb(p / 100);
    const cas = pick([
      { s: r`Chaque œuf éclot avec la probabilité $${P}$, indépendamment des autres. On met $${n}$ œufs en couveuse et $X$ est le nombre d'éclosions.`, v: [n * p, 100], l: r`$\mathcal{B}(${n}, ${P})$`, q: `on compte les succès parmi $${n}$ essais indépendants`, f: r`np = ${n} \times ${P}` },
      { s: r`Un vétérinaire examine des animaux l'un après l'autre jusqu'au premier porteur d'une puce. Chaque animal en porte une avec la probabilité $\dfrac{1}{${k}}$, indépendamment des autres. $X$ est le nombre d'animaux examinés.`, v: [k, 1], l: r`$\mathcal{G}\left(\dfrac{1}{${k}}\right)$`, q: 'on compte les essais jusqu\'au premier succès, succès compris', f: r`\dfrac{1}{p}` },
      { s: r`On tire au hasard une des $${N}$ fiches d'un classeur, numérotées de $1$ à $${N}$. $X$ est le numéro de la fiche.`, v: [N + 1, 2], l: r`uniforme sur $\{1, \dots, ${N}\}$`, q: 'toutes les valeurs ont la même probabilité', f: r`\dfrac{${N} + 1}{2}` }
    ].concat(tier === 1 ? [] : [
      { s: r`Un saumon tente de franchir une chute. Chaque essai réussit avec la probabilité $\dfrac{1}{${k}}$, indépendamment des autres. $X$ est le nombre d'**échecs** avant la première réussite.`, v: [k - 1, 1], l: r`celle de $Y - 1$, où $Y \sim \mathcal{G}\left(\dfrac{1}{${k}}\right)$ compte tous les essais`, q: 'le succès n\'est pas compté dans $X$', f: r`E(Y) - 1 = ${k} - 1` },
      { s: r`Un test donne un résultat faux avec la probabilité $${P}$, indépendamment d'un animal à l'autre. On teste $${n}$ animaux, et chaque résultat faux coûte $${k}$ euros. $X$ est le coût total des erreurs, en euros.`, v: [n * p * k, 100], l: r`celle de $${k}Y$, où $Y \sim \mathcal{B}(${n}, ${P})$ est le nombre d'erreurs`, q: 'on compte les erreurs, puis on multiplie par le coût', f: r`${k}E(Y) = ${k} \times ${n} \times ${P}` },
      { s: r`On répartit au hasard $${n}$ animaux entre $${k}$ enclos : chacun va dans l'un des enclos avec la même probabilité, indépendamment des autres. $X$ est le nombre d'animaux dans l'enclos n° 1.`, v: [n, k], l: r`$\mathcal{B}\left(${n}, \dfrac{1}{${k}}\right)$`, q: `chaque animal va dans l'enclos n° 1 avec la probabilité $\\dfrac{1}{${k}}$`, f: r`${n} \times \dfrac{1}{${k}}` }
    ]));
    const E = G.fracAnswer(cas.v[0], cas.v[1]), val0 = cas.v[0] / cas.v[1], dec = Number.isInteger(val0 * 100);
    return exo({
      title: 'Reconnaître une loi pour donner une espérance', skill: 'Identifier la loi d\'une variable dans une situation',
      statement: r`${cas.s}

**Calcule $E(X)$.**

*Écrire un entier, un nombre décimal exact ou une fraction irréductible.*`, answer: dec ? txt(val0) : E, placeholder: 'Un nombre',
      hint1: r`Que compte $X$ : des succès parmi $n$ essais, des essais jusqu'au premier succès, un numéro tiré au hasard ?`, hint2: r`$\mathcal{B}(n, p)$ : $E(X) = np$. $\mathcal{G}(p)$ : $E(X) = \dfrac{1}{p}$. Uniforme sur $1, \dots, n$ : $E(X) = \dfrac{n + 1}{2}$.`,
      solution: r`La loi de $X$ est ${cas.l} : ${cas.q}.

Donc $E(X) = ${cas.f}${cas.f === `${k} - 1` ? '' : ` = ${dec ? nb(val0) : fr(cas.v[0], cas.v[1])}`}$.`
    });
  };
  const tirageCumul11 = () => {
    const n = rnd(4, 5), p = n === 5 ? pick([[1, 2, 3, 3, 1], [2, 1, 4, 1, 2], [3, 2, 2, 2, 1], [1, 3, 1, 3, 2], [2, 2, 2, 3, 1], [1, 1, 4, 2, 2]]) : dixiemes11(4), k0 = rnd(1, n - 1), av = total(p.slice(0, k0)), u = (av + rnd(0, p[k0] - 1)) / 10 + 0.05, cum = p.map((_, i) => total(p.slice(0, i + 1)) / 10), s = txt(u).replace(',', '.');
    return exo({
      title: 'Programme : tirer une valeur par cumul', skill: 'Suivre un algorithme de simulation',
      statement: `La liste P contient les probabilités de P(X = 0), P(X = 1), etc. L'argument u est un nombre tiré au hasard entre 0 et 1.${code(['def tirage(P, u):', '    k = 0', '    s = P[0]', '    while u >= s:', '        k = k + 1', '        s = s + P[k]', '    return k'])}**Que renvoie \`tirage([${p.map((x) => `0.${x}`).join(', ')}], ${s})\` ?**`, answer: String(k0), placeholder: 'Un entier',
      hint1: r`Calcule les valeurs successives de s : ce sont des probabilités cumulées.`, hint2: r`La boucle s'arrête dès que s dépasse strictement u, c'est-à-dire $${nb(u)}$.`,
      solution: r`Les cumuls sont $${cum.slice(0, k0 + 1).map(nb).join('$, $')}$. Le premier qui dépasse $${nb(u)}$ est $${nb(cum[k0])}$, obtenu pour $k = ${k0}$.

Le programme renvoie $${k0}$. Il le fait pour tout $u$ entre $${nb(cum[k0 - 1])}$ et $${nb(cum[k0])}$, un intervalle de longueur $${nb(p[k0] / 10)} = P(X = ${k0})$ : c'est pourquoi il simule bien la loi de $X$.`
    });
  };
  const covTableau11 = () => {
    const p = [[rnd(0, 4), rnd(0, 4), rnd(0, 4)], [rnd(0, 4), rnd(0, 4), rnd(0, 4)]], s = total(p.flat()); if (s !== 10 || p.flat().filter((x) => !x).length > 1 || !p[1][1] && !p[1][2]) return covTableau11();
    const mx = total(p[1]), my = p[0].map((x, j) => x + p[1][j]), EY = my[1] + 2 * my[2], EXY = p[1][1] + 2 * p[1][2], v = (10 * EXY - mx * EY) / 100, d = (x) => nb(x / 10), terme = [[1, p[1][1]], [2, p[1][2]]].filter((t) => t[1]).map(([c, x]) => r`1 \times ${c} \times ${d(x)}`).join(' + ');
    return exo({
      title: 'Covariance à partir d\'une loi conjointe', skill: 'Exploiter un tableau à double entrée',
      statement: r`Pour un animal choisi au hasard, $X$ vaut $1$ s'il est traité et $0$ sinon ; $Y$ est le nombre de rechutes. La loi conjointe est :

$$\begin{array}{c|c:c:c} & Y = 0 & Y = 1 & Y = 2 \\ \hline X = 0 & ${p[0].map(d).join(' & ')} \\ X = 1 & ${p[1].map(d).join(' & ')} \end{array}$$

**Calcule $\text{Cov}(X, Y)$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Calcule d'abord les lois marginales en additionnant les lignes et les colonnes.`, hint2: r`$\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Dans $E(XY)$, seules les cases avec $X = 1$ et $Y \ge 1$ comptent.`,
      solution: r`• $E(X) = P(X = 1) = ${p[1].filter((x) => x).map(d).join(' + ')} = ${d(mx)}$.
• $P(Y = 1) = ${d(my[1])}$ et $P(Y = 2) = ${d(my[2])}$, donc $E(Y) = ${d(my[1])} + 2 \times ${d(my[2])} = ${d(EY)}$.
• $E(XY) = ${terme} = ${d(EXY)}$.

$\text{Cov}(X, Y) = ${d(EXY)} - ${d(mx)} \times ${d(EY)} = ${nb(v)}$.

${v < 0 ? 'La covariance est négative : les animaux traités ont en moyenne moins de rechutes. Cela ne prouve pas à soi seul que le traitement en est la cause.' : v > 0 ? 'La covariance est positive : les animaux traités ont ici en moyenne plus de rechutes.' : r`La covariance est nulle. Cela ne suffit pas pour dire que $X$ et $Y$ sont indépendantes : il faudrait vérifier chaque case.`}`
    });
  };
  const indicatrices11 = (tier) => {
    if (tier === 2) {
      const N = pick([10, 12, 15, 20, 24, 25, 30, 40]), K = rnd(3, N - 4), n = rnd(3, Math.min(8, N - 2));
      return exo({
        title: 'Espérance par somme d\'indicatrices', skill: 'Utiliser la linéarité sans indépendance',
        statement: r`Un troupeau compte $${N}$ animaux, dont $${K}$ sont porteurs d'un virus. On en choisit $${n}$ au hasard, **sans remise**. $X$ est le nombre de porteurs parmi les animaux choisis.

**Calcule $E(X)$.**${IRR}`, answer: qa(n * K, N), placeholder: 'Fraction irréductible',
        hint1: r`Pose $X_i = 1$ si le $i$-ième animal choisi est porteur, et $X_i = 0$ sinon.`, hint2: r`Chaque $X_i$ a la même espérance : le $i$-ième animal a autant de chances d'être n'importe quel animal du troupeau.`,
        solution: r`$X = X_1 + \dots + X_{${n}}$, où $X_i$ vaut $1$ si le $i$-ième animal est porteur.

Pour chaque $i$, $P(X_i = 1) = ${fr(K, N)}$ : par symétrie, le $i$-ième animal choisi est n'importe lequel des $${N}$ avec la même probabilité.

Par linéarité, $E(X) = ${n} \times ${fr(K, N)} = ${fr(n * K, N)}$.

Les $X_i$ ne sont pas indépendantes, et $X$ ne suit pas une loi binomiale. Mais la linéarité de l'espérance n'a pas besoin de l'indépendance.`
      });
    }
    const m = rnd(3, 5), n = m === 5 ? rnd(2, 3) : rnd(2, 4), vide = Math.random() < 0.5, D = m ** (n - 1), a = (m - 1) ** n, ctx = pick([['oiseaux', 'nichoirs', 'nichoir', 'oiseau'], ['larves', 'feuilles', 'feuille', 'larve'], ['escargots', 'pots', 'pot', 'escargot']]), fem = ctx[2] === 'feuille';
    return exo({
      title: 'Espérance par somme d\'indicatrices', skill: 'Utiliser la linéarité sans indépendance',
      statement: r`$${n}$ ${ctx[0]} se posent au hasard sur $${m}$ ${ctx[1]}. Chaque ${ctx[3]} choisit ${fem ? 'une feuille' : `un ${ctx[2]}`} avec la même probabilité, indépendamment des autres. $X$ est le nombre de ${ctx[1]} ${vide ? `qui restent vides` : fem ? 'occupées (au moins une fois)' : 'occupés (au moins une fois)'}.

**Calcule $E(X)$.**${IRR}`, answer: vide ? qa(a, D) : qa(m * D - a, D), placeholder: 'Fraction irréductible',
      hint1: r`Pose $Y_i = 1$ si l'emplacement n° $i$ reste vide, et $Y_i = 0$ sinon.`, hint2: r`$P(Y_i = 1) = \left(${fr(m - 1, m)}\right)^{${n}}$, puis on additionne les espérances.`,
      solution: r`Pour chaque emplacement $i$, on pose $Y_i = 1$ s'il reste vide. Les $${n}$ choix sont indépendants et chacun évite cet emplacement avec la probabilité $${fr(m - 1, m)}$ :

$E(Y_i) = P(Y_i = 1) = \left(${fr(m - 1, m)}\right)^{${n}} = \dfrac{${a}}{${m ** n}}$.

Par linéarité, le nombre moyen d'emplacements vides est $${m} \times \dfrac{${a}}{${m ** n}} = ${fr(a, D)}$.${vide ? '' : r`

Le nombre d'emplacements occupés est $${m}$ moins le nombre d'emplacements vides : $E(X) = ${m} - ${fr(a, D)} = ${fr(m * D - a, D)}$.`}

Les $Y_i$ ne sont pas indépendantes, mais la linéarité n'en a pas besoin.`
    });
  };
  const programmeSimule11 = (tier) => {
    const [a, b, c] = [rnd(1, 9), rnd(1, 9), rnd(1, 9)], f = (x) => `0.${x}`, d = (x) => nb(x / 10);
    if (a === b || b === c) return programmeSimule11(tier);
    const cas = pick([
      { l: [`        if random() < ${f(a)} and random() < ${f(b)}:`, '            c = c + 1'], v: a * b / 100, s: r`Les deux appels à random() donnent deux tirages **indépendants**. La condition est vraie avec la probabilité $${d(a)} \times ${d(b)} = ${nb(a * b / 100)}$.` },
      { l: [`        if random() < ${f(a)} or random() < ${f(b)}:`, '            c = c + 1'], v: 1 - (10 - a) * (10 - b) / 100, s: r`La condition est fausse quand les deux tests échouent. Les deux tirages sont **indépendants**, donc cela arrive avec la probabilité $${d(10 - a)} \times ${d(10 - b)} = ${nb((10 - a) * (10 - b) / 100)}$. La condition est vraie avec la probabilité $1 - ${nb((10 - a) * (10 - b) / 100)} = ${nb(1 - (10 - a) * (10 - b) / 100)}$.` },
      { l: ['        u = random()', `        if u > ${f(Math.min(a, b))} and u < ${f(Math.max(a, b))}:`, '            c = c + 1'], v: Math.abs(a - b) / 10, s: r`Un **seul** nombre u est tiré : il doit tomber entre $${d(Math.min(a, b))}$ et $${d(Math.max(a, b))}$. La probabilité est la longueur de cet intervalle : $${d(Math.abs(a - b))}$.` },
      { l: [`        if random() < ${f(a)}:`, `            if random() < ${f(b)}:`, '                c = c + 1', '        else:', `            if random() < ${f(c)}:`, '                c = c + 1'], v: (a * b + (10 - a) * c) / 100, s: r`On reconnaît un arbre : la première branche a la probabilité $${d(a)}$, l'autre $${d(10 - a)}$. D'après la formule des probabilités totales, la probabilité d'augmenter c est $${d(a)} \times ${d(b)} + ${d(10 - a)} \times ${d(c)} = ${nb((a * b + (10 - a) * c) / 100)}$.`, t: 4 }
    ].filter((x) => tier === 4 || !x.t));
    return exo({
      title: 'Programme : de quelle probabilité approche-t-on ?', skill: 'Interpréter une simulation',
      statement: `On étudie ce programme.${code(['from random import random', 'def frequence(n):', '    c = 0', '    for i in range(n):'].concat(cas.l, ['    return c / n']))}Quand n est très grand, \`frequence(n)\` est proche d'un nombre fixe. **Lequel ?**${DEC}`, answer: txt(cas.v), placeholder: 'Un nombre décimal',
      hint1: 'Que compte la variable c ? Cherche la probabilité qu\'elle augmente à un tour de boucle.', hint2: 'random() donne un nombre au hasard entre 0 et 1 : le test random() < p est vrai avec la probabilité p. Deux appels donnent deux tirages indépendants.',
      solution: r`Le programme renvoie la fréquence des tours où c augmente. Quand n est grand, cette fréquence est proche de la probabilité de cet événement (loi des grands nombres).

${cas.s}`
    });
  };
  const rapportPoisson11 = () => {
    const k = rnd(1, 5), n = rnd(1, 9), d = rnd(1, 4), L0 = (k + 1) * n / d, inv = Math.random() < 0.5, ctx = pick(['d\'appels reçus en une heure par une clinique', 'de tiques trouvées sur un chien', 'de cas signalés en une semaine', 'de mutations dans un fragment d\'ADN']);
    if (L0 > 12 || L0 < 0.5 || n === d || !Number.isInteger(L0 * 2) || pgcd11(n, d) > 1) return rapportPoisson11();
    const A = inv ? k + 1 : k, B = inv ? k : k + 1, c = inv ? [d, n] : [n, d], rap = c[1] === 1 ? (c[0] === 1 ? '' : `${c[0]}\\,`) : `${fr(...c)}\\,`;
    return exo({
      title: 'Retrouver le paramètre d\'une loi de Poisson', skill: 'Former le quotient de deux probabilités',
      statement: r`Le nombre $X$ ${ctx} suit une loi de Poisson de paramètre $\lambda > 0$. On observe que $P(X = ${B}) = ${rap}P(X = ${A})$.

**Calcule $\lambda$.**

*Écrire un entier ou un nombre décimal exact.*`, answer: txt(L0), placeholder: 'Un nombre',
      hint1: r`Écris les deux probabilités, puis leur quotient : beaucoup de facteurs se simplifient.`, hint2: r`$P(X = k) = e^{-\lambda}\dfrac{\lambda^k}{k!}$, donc $\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \dfrac{\lambda}{${k + 1}}$.`,
      solution: r`$\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \dfrac{\lambda^{${k + 1}}}{${k + 1}!} \times \dfrac{${k}!}{\lambda^{${k}}} = \dfrac{\lambda}{${k + 1}}$.

L'énoncé donne $\dfrac{P(X = ${k + 1})}{P(X = ${k})} = ${fr(n, d)}$, donc $\lambda = ${k + 1} \times ${fr(n, d)} = ${nb(L0)}$.

On peut diviser car $P(X = ${k}) \neq 0$. En moyenne, on observe donc $${nb(L0)}$ ${ctx.replace(/^(d'|de )/, '')}.`
    });
  };
  const pgcd11 = (a, b) => (b ? pgcd11(b, a % b) : a);
  const maxUniforme11 = () => {
    const N = rnd(4, 9), k = N > 6 ? 2 : rnd(2, 3), m = rnd(2, N - 1), mn = Math.random() < 0.35, a = mn ? N - m + 1 : m, num0 = a ** k - (a - 1) ** k, F = (x) => r`\left(${fr(x, N)}\right)^{${k}}`;
    return exo({
      title: 'Plus grand numéro tiré', skill: 'Passer par P(M ≤ m)',
      statement: r`Un sac contient $${N}$ bagues d'oiseaux numérotées de $1$ à $${N}$. On tire $${k}$ fois une bague, **avec remise**. $M$ est le plus ${mn ? 'petit' : 'grand'} des ${k === 2 ? 'deux' : 'trois'} numéros obtenus.

**Calcule $P(M = ${m})$.**${IRR}`, answer: qa(num0, N ** k), placeholder: 'Fraction irréductible',
      hint1: mn ? r`Calcule d'abord $P(M \ge ${m})$ : tous les numéros sont supérieurs ou égaux à $${m}$.` : r`Calcule d'abord $P(M \le ${m})$ : tous les numéros sont inférieurs ou égaux à $${m}$.`, hint2: mn ? r`$P(M = ${m}) = P(M \ge ${m}) - P(M \ge ${m + 1})$.` : r`$P(M = ${m}) = P(M \le ${m}) - P(M \le ${m - 1})$.`,
      solution: r`Le plus ${mn ? 'petit' : 'grand'} numéro est ${mn ? 'supérieur' : 'inférieur'} ou égal à $${m}$ quand **tous** les numéros le sont. Les tirages sont indépendants :

$P(M ${mn ? r`\ge` : r`\le`} ${m}) = ${F(a)} = \dfrac{${a ** k}}{${N ** k}}$ et $P(M ${mn ? r`\ge ${m + 1}` : r`\le ${m - 1}`}) = ${F(a - 1)} = \dfrac{${(a - 1) ** k}}{${N ** k}}$.

Par différence, $P(M = ${m}) = \dfrac{${a ** k} - ${(a - 1) ** k}}{${N ** k}} = ${fr(num0, N ** k)}$.`
    });
  };
  const extinction11 = (tier) => {
    const a = rnd(1, 5), b = rnd(1, 5), c = 10 - a - b, d = (x) => nb(x / 10); if (c < 1) return extinction11(tier);
    const q = tier === 3 ? 0 : 1, v = q === 0 ? (100 * a + 10 * a * b + a * a * c) / 1000 : (b * b * 10 + 2 * a * b * c) / 1000;
    return exo({
      title: 'Descendance sur deux générations', skill: 'Conditionner par la première génération',
      statement: r`Une bactérie laisse $0$, $1$ ou $2$ descendantes, avec les probabilités $${d(a)}$, $${d(b)}$ et $${d(c)}$, puis disparaît. Chaque descendante fait de même, indépendamment des autres. On part d'une seule bactérie.

$Z_2$ est le nombre de bactéries à la deuxième génération. **Calcule $P(Z_2 = ${q})$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Distingue les cas selon le nombre $Z_1$ de bactéries à la première génération.`, hint2: q === 0 ? r`Si $Z_1 = 2$, les **deux** bactéries doivent ne laisser aucune descendante.` : r`Si $Z_1 = 2$, l'une des deux laisse une descendante et l'autre aucune : il y a deux façons.`,
      solution: q === 0 ? r`Les événements $(Z_1 = 0)$, $(Z_1 = 1)$ et $(Z_1 = 2)$ forment un système complet.

• $Z_1 = 0$ (probabilité $${d(a)}$) : $Z_2 = 0$ à coup sûr.
• $Z_1 = 1$ (probabilité $${d(b)}$) : $Z_2 = 0$ avec la probabilité $${d(a)}$.
• $Z_1 = 2$ (probabilité $${d(c)}$) : il faut que les deux lignées s'arrêtent, soit $${d(a)}^2 = ${nb(a * a / 100)}$.

$P(Z_2 = 0) = ${d(a)} + ${d(b)} \times ${d(a)} + ${d(c)} \times ${nb(a * a / 100)} = ${nb(v)}$.` : r`Les événements $(Z_1 = 0)$, $(Z_1 = 1)$ et $(Z_1 = 2)$ forment un système complet.

• $Z_1 = 0$ : $Z_2 = 1$ est impossible.
• $Z_1 = 1$ (probabilité $${d(b)}$) : $Z_2 = 1$ avec la probabilité $${d(b)}$.
• $Z_1 = 2$ (probabilité $${d(c)}$) : une lignée donne $1$ et l'autre $0$, dans un ordre ou dans l'autre, soit $2 \times ${d(a)} \times ${d(b)} = ${nb(2 * a * b / 100)}$.

$P(Z_2 = 1) = ${d(b)} \times ${d(b)} + ${d(c)} \times ${nb(2 * a * b / 100)} = ${nb(v)}$.`
    });
  };
  const porteurs11 = (tier) => {
    if (tier === 3) {
      const k = rnd(3, 40);
      return exo({
        title: 'Porteurs sains d\'un gène récessif', skill: 'Calculer une probabilité conditionnelle en génétique',
        statement: r`Dans une population, chaque animal reçoit deux allèles, choisis au hasard et indépendamment. Chacun est l'allèle récessif $a$ avec la probabilité $\dfrac{1}{${k}}$, et l'allèle $A$ sinon. Seuls les animaux $aa$ sont malades.

Un animal n'est pas malade. **Quelle est la probabilité qu'il soit porteur de l'allèle $a$ ?**${IRR}`, answer: qa(2, k + 1), placeholder: 'Fraction irréductible',
        hint1: r`Calcule $P(Aa)$ et $P(aa)$. Attention : $Aa$ peut s'obtenir de deux façons.`, hint2: r`On cherche $\dfrac{P(Aa)}{1 - P(aa)}$.`,
        solution: r`$P(aa) = \left(${fr(1, k)}\right)^2 = ${fr(1, k * k)}$ et $P(Aa) = 2 \times ${fr(1, k)} \times ${fr(k - 1, k)} = \dfrac{${2 * (k - 1)}}{${k * k}}$.

Un animal $Aa$ n'est pas malade, donc :

$P_{\text{sain}}(Aa) = \dfrac{P(Aa)}{1 - P(aa)} = \dfrac{${2 * (k - 1)}}{${k * k - 1}} = ${fr(2, k + 1)}$.

La maladie touche un animal sur $${k * k}$ seulement, mais l'allèle est présent chez bien plus d'animaux sains.`
      });
    }
    const frere = Math.random() < 0.5, aa = Math.random() < 0.5, n = rnd(1, aa ? 5 : 3), pr = frere ? [2, 3] : [1, 2], x = aa ? [1, 2] : [3, 4], P = pr[0] * x[0] ** n, S = P + (pr[1] - pr[0]) * x[1] ** n;
    return exo({
      title: 'Porteurs sains d\'un gène récessif', skill: 'Réviser une probabilité après une observation',
      statement: r`Une maladie n'atteint que les chiens $aa$. Un chien sain est $AA$ ou $Aa$. ${frere ? r`Ses deux parents sont $Aa$ : on a donc $P(Aa) = \dfrac{2}{3}$ au départ.` : r`D'après son ascendance, $P(Aa) = \dfrac{1}{2}$ au départ.`}

On le croise avec une chienne ${aa ? 'malade ($aa$)' : 'porteuse ($Aa$)'}. ${n === 1 ? 'Leur unique petit est sain' : `Leurs $${n}$ petits sont tous sains`}. **Quelle est maintenant la probabilité que ce chien soit $Aa$ ?**${IRR}`, answer: qa(P, S), placeholder: 'Fraction irréductible',
      hint1: r`Si le chien est $AA$, tous ses petits sont sains. S'il est $Aa$, avec quelle probabilité un petit est-il sain ?`, hint2: r`Chaque petit reçoit un allèle de chaque parent. Si le chien est $Aa$, un petit est sain avec la probabilité $${fr(...x)}$. Utilise ensuite la formule de Bayes.`,
      solution: r`On note $E$ : « ${n === 1 ? 'le petit est sain' : `les $${n}$ petits sont sains`} ».

• Si le chien est $AA$, $P_{AA}(E) = 1$.
• Si le chien est $Aa$, chaque petit est sain avec la probabilité $${fr(...x)}$, donc $P_{Aa}(E) = ${n === 1 ? fr(...x) : r`\left(${fr(...x)}\right)^{${n}} = ${fr(x[0] ** n, x[1] ** n)}`}$.

D'après la formule de Bayes :

$P_E(Aa) = \dfrac{${fr(...pr)} \times ${fr(x[0] ** n, x[1] ** n)}}{${fr(...pr)} \times ${fr(x[0] ** n, x[1] ** n)} + ${fr(pr[1] - pr[0], pr[1])}} = ${fr(P, S)}$.

**Contrôle.** La probabilité a baissé par rapport à $${fr(...pr)}$ : chaque petit sain est un indice en faveur de $AA$, sans jamais être une preuve.`
    });
  };
  const modeBinomiale11 = () => {
    const n = rnd(7, 30), p = pick([1, 2, 3, 4, 6, 7, 8, 9]), t = (n + 1) * p; if (t % 10 === 0) return modeBinomiale11();
    const v = Math.floor(t / 10), d = nb(p / 10), q = nb(1 - p / 10);
    return exo({
      title: 'Valeur la plus probable d\'une loi binomiale', skill: 'Étudier le quotient de deux probabilités successives',
      statement: r`Chaque graine germe avec la probabilité $${d}$, indépendamment des autres. On en sème $${n}$, et $X$ est le nombre de graines qui germent.

**Quelle est la valeur de $k$ pour laquelle $P(X = k)$ est la plus grande ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Compare $P(X = k)$ et $P(X = k - 1)$ en formant leur quotient.`, hint2: r`$\dfrac{P(X = k)}{P(X = k - 1)} = \dfrac{(n - k + 1)p}{k(1 - p)}$. Pour quels $k$ ce quotient dépasse-t-il $1$ ?`,
      solution: r`$X \sim \mathcal{B}(${n}, ${d})$. Pour $1 \le k \le ${n}$ :

$\dfrac{P(X = k)}{P(X = k - 1)} = \dfrac{(${n + 1} - k) \times ${d}}{k \times ${q}}$.

Ce quotient est supérieur à $1$ quand $${d} \times (${n + 1} - k) > ${q}\,k$, soit $${d} \times ${n + 1} > k$, donc $k < ${nb(t / 10)}$.

Les probabilités augmentent jusqu'à $k = ${v}$, puis diminuent : la valeur la plus probable est $${v}$. Elle est proche de $E(X) = ${nb(n * p / 10)}$.`
    });
  };
  const VRAI11 = [
    [r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline B$ le sont aussi.`, r`$P(A \cap \overline B) = P(A) - P(A)P(B) = P(A)P(\overline B)$.`],
    [r`Pour toutes variables $X$ et $Y$ qui ont une espérance, $E(X + Y) = E(X) + E(Y)$.`, r`La linéarité ne demande pas l'indépendance.`],
    [r`Si $V(X) = 0$, alors $X$ est constante avec une probabilité égale à $1$.`, r`$E((X - m)^2) = 0$ avec des termes positifs : seules les valeurs égales à $m$ ont une probabilité non nulle.`],
    [r`Si $X \sim \mathcal{B}(n, p)$, alors $n - X \sim \mathcal{B}(n, 1 - p)$.`, r`$n - X$ compte les échecs parmi les mêmes $n$ essais.`],
    [r`Si $X$ et $Y$ sont indépendantes, alors $V(X - Y) = V(X) + V(Y)$.`, r`$V(-Y) = V(Y)$ : les variances s'ajoutent toujours.`],
    [r`La somme de deux variables de Poisson indépendantes, de paramètres $\lambda$ et $\mu$, suit une loi de Poisson de paramètre $\lambda + \mu$.`, r`C'est un résultat du cours, qui se démontre avec la formule du binôme.`]
  ];
  const FAUX11 = [
    [r`Deux événements incompatibles, de probabilités non nulles, sont indépendants.`, r`$P(A \cap B) = 0$, alors que $P(A)P(B) > 0$.`],
    [r`Si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, r`Pour $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$, la covariance est nulle, mais $Y$ dépend de $X$.`],
    [r`Pour tous événements de probabilité non nulle, $P_A(B) = P_B(A)$.`, r`Les deux ont le même numérateur, mais on divise par $P(A)$ ou par $P(B)$.`],
    [r`Si $X$ a une espérance non nulle, alors $E\left(\dfrac{1}{X}\right) = \dfrac{1}{E(X)}$.`, r`Pour $X$ qui vaut $1$ ou $2$ avec la probabilité $\dfrac{1}{2}$, on trouve $\dfrac{3}{4}$ et $\dfrac{2}{3}$.`],
    [r`Dans un groupe de $30$ animaux, dont $12$ porteurs, on en choisit $10$ au hasard **sans remise**. Le nombre de porteurs choisis suit une loi binomiale.`, r`Les tirages ne sont pas indépendants : il faudrait une remise.`],
    [r`Si $X$ et $Y$ suivent la loi $\mathcal{B}(n, p)$, alors $X + Y$ suit toujours la loi $\mathcal{B}(2n, p)$.`, r`Il faut l'indépendance. Avec $Y = X$, on obtient $2X$, qui ne prend que des valeurs paires.`]
  ];
  const juger11 = () => juger({
    titre: 'Probabilités : juger des affirmations', competence: 'Vérifier les hypothèses d\'un résultat de probabilités', sujet: r`$A$ et $B$ sont des événements, $X$ et $Y$ des variables aléatoires discrètes qui ont une variance.`,
    vrais: VRAI11, faux: FAUX11, indice: 'Pour chaque affirmation, cherche l\'hypothèse qui manque peut-être : indépendance, remise.', indice2: r`Teste avec un cas extrême : $Y = X$, ou une variable qui ne prend que deux valeurs.`
  });
  const ordre11 = () => pick([
    () => preuve({
      titre: 'de Markov à Bienaymé-Tchebychev', sujet: r`$X$ a pour espérance $m$ et pour variance $V(X)$. On admet l'inégalité de Markov, et on veut démontrer que $P(|X - m| \ge \varepsilon) \le \dfrac{V(X)}{\varepsilon^2}$ pour tout $\varepsilon > 0$.`,
      etapes: [
        r`On pose $Y = (X - m)^2$. Cette variable est positive.`,
        r`L'espérance de $Y$ est, par définition, $V(X)$ : elle existe, et on peut appliquer à $Y$ l'inégalité de Markov.`,
        r`Avec le seuil $\varepsilon^2 > 0$, cette inégalité s'écrit $P(Y \ge \varepsilon^2) \le \dfrac{V(X)}{\varepsilon^2}$.`,
        r`Enfin, $(Y \ge \varepsilon^2)$ et $(|X - m| \ge \varepsilon)$ sont le même événement : on obtient l'inégalité voulue.`
      ],
      retenir: r`Une inégalité sur les carrés donne une inégalité sur les écarts à la moyenne.`
    }),
    () => preuve({
      titre: 'la formule de König-Huygens', sujet: r`$X$ est une variable qui a une variance. On note $m = E(X)$ et on veut démontrer que $V(X) = E(X^2) - m^2$.`,
      etapes: [
        r`On part de la définition : $V(X) = E\left((X - m)^2\right)$.`,
        r`On développe le carré : $V(X) = E(X^2 - 2mX + m^2)$.`,
        r`Par linéarité, et comme $m$ est une constante, $V(X) = E(X^2) - 2mE(X) + m^2$.`,
        r`On remplace $E(X)$ par $m$ : $V(X) = E(X^2) - 2m^2 + m^2$.`,
        r`Il reste $V(X) = E(X^2) - m^2$.`
      ],
      retenir: r`L'espérance $m$ est un nombre : on peut le sortir de l'espérance.`
    }),
    () => preuve({
      titre: 'l\'espérance d\'une loi de Poisson', sujet: r`$X$ suit la loi $\mathcal{P}(\lambda)$. On veut démontrer que $E(X) = \lambda$. La convergence de la série est admise.`,
      etapes: [
        r`Par définition, $E(X) = \sum_{k=0}^{+\infty} k\,e^{-\lambda}\dfrac{\lambda^k}{k!}$.`,
        r`Le terme $k = 0$ est nul : on peut commencer cette somme à $k = 1$.`,
        r`Pour $k \ge 1$, $\dfrac{k}{k!} = \dfrac{1}{(k-1)!}$, donc $E(X) = \lambda e^{-\lambda}\sum_{k=1}^{+\infty}\dfrac{\lambda^{k-1}}{(k-1)!}$.`,
        r`On pose $j = k - 1$ dans cette dernière somme, qui devient $\sum_{j=0}^{+\infty}\dfrac{\lambda^j}{j!}$.`,
        r`On reconnaît la série de l'exponentielle, de somme $e^{\lambda}$. Donc $E(X) = \lambda e^{-\lambda}e^{\lambda} = \lambda$.`
      ],
      retenir: r`On simplifie $k$ avec $k!$, puis on change d'indice pour retrouver une série connue.`
    }),
    () => preuve({
      titre: 'la loi géométrique n\'a pas de mémoire', sujet: r`$X$ suit la loi $\mathcal{G}(p)$, avec $0 < p < 1$ et $q = 1 - p$. On veut démontrer que $P_{(X > n)}(X > n + k) = P(X > k)$ pour tous entiers naturels $n$ et $k$.`,
      etapes: [
        r`L'événement $(X > j)$ signifie que les $j$ premiers essais échouent, donc $P(X > j) = q^j$ pour tout $j \ge 0$.`,
        r`Par définition, $P_{(X > n)}(X > n + k) = \dfrac{P\left((X > n + k) \cap (X > n)\right)}{P(X > n)}$.`,
        r`Au numérateur de ce quotient, l'intersection se simplifie : $(X > n + k)$ entraîne $(X > n)$. Il reste $P(X > n + k)$.`,
        r`Avec la formule de la première étape, on obtient $\dfrac{q^{n + k}}{q^n} = q^k$.`,
        r`Or $q^k = P(X > k)$ : l'égalité est démontrée.`
      ],
      retenir: r`On calcule d'abord $P(X > j)$. Une intersection d'événements emboîtés est égale au plus petit des deux.`
    })
  ])();
  const erreurBayes11 = () => {
    const a = pick([1, 2, 4, 5, 10, 20]), s = pick([80, 90, 95, 98]), f = pick([2, 5, 10, 20]), d = (x) => nb(x / 100), h = (x) => nb(G.roundNum(x / 10000, 6)), A = a * s, B = (100 - a) * f, S = A + B, faux = pick([1, 2, 3, 4]);
    const a1 = faux === 1 ? s * 100 : A, b1 = faux === 2 ? pick([f * 100, a * f]) : B, t = faux === 3 ? Math.abs(a1 - b1) : a1 + b1, num1 = faux === 4 ? b1 : a1, res = num1 / t; if (t <= 0 || t > 10000 || a1 === b1 || (faux === 4 && Math.abs(num1 - A) < 200)) return erreurBayes11();
    const ar = (x) => nb(Math.round(x * 100) / 100);
    if (ar(res) === ar(A / S) || res > 1) return erreurBayes11();
    return G._errorQuestion({
      sujet: 'un test de dépistage', competence: 'Contrôler une application de la formule de Bayes',
      intro: r`Une maladie touche $${a}\,\%$ d'un cheptel. Le test est positif chez $${s}\,\%$ des animaux malades et chez $${f}\,\%$ des animaux sains. On note $M$ : « l'animal est malade » et $T$ : « le test est positif ». Un étudiant calcule $P_T(M)$.`,
      lignes: [r`$P(M \cap T) = ${h(a1)}$`, r`$P(\overline M \cap T) = ${h(b1)}$`, r`$P(T) = ${h(t)}$`, r`$P_T(M) \approx ${ar(res)}$ (arrondi au centième)`],
      fausse: faux, pourquoi: { 1: r`$${h(a1)}$ est $P_M(T)$. Il faut multiplier par $P(M)$ : $${d(a)} \times ${d(s)} = ${h(A)}$.`, 2: b1 === f * 100 ? r`$${h(b1)}$ est $P_{\overline M}(T)$. Il faut multiplier par $P(\overline M) = ${d(100 - a)}$ : on trouve $${h(B)}$.` : r`Il faut multiplier par la probabilité d'être **sain** : $${d(100 - a)} \times ${d(f)} = ${h(B)}$.`, 3: r`D'après la formule des probabilités totales, on **additionne** : $${h(A)} + ${h(B)} = ${h(S)}$.`, 4: r`Le numérateur doit être $P(M \cap T)$, et non $P(\overline M \cap T)$ : ce résultat est la probabilité d'être sain sachant que le test est positif.` }[faux],
      correction: r`$P(M \cap T) = ${h(A)}$, $P(\overline M \cap T) = ${h(B)}$, $P(T) = ${h(S)}$, donc $P_T(M) = \dfrac{${h(A)}}{${h(S)}} \approx ${ar(A / S)}$.`,
      indice: r`Fais un arbre, ou imagine un cheptel de $10\,000$ animaux et compte.`, indice2: r`$P_T(M) = \dfrac{P(M)P_M(T)}{P(M)P_M(T) + P(\overline M)P_{\overline M}(T)}$.`
    }, 'veto-11', 3);
  };

  // ===================================================================== veto-12 : variables à densité et théorèmes limites
  /** Valeurs de Φ données dans les énoncés */
  const PHI12 = [[0.25, 0.5987], [0.5, 0.6915], [0.75, 0.7734], [0.8, 0.7881], [1, 0.8413], [1.2, 0.8849], [1.25, 0.8944], [1.5, 0.9332], [1.75, 0.9599], [2, 0.9772], [2.5, 0.9938]];
  const QUATRE12 = '\n\n*Écrire un nombre décimal avec quatre chiffres après la virgule.*';
  const densiteFigure12 = (tier) => {
    const W = 300, X0 = 54, Y0 = 210;
    if (tier === 1) { // densité constante par morceaux, hauteurs en vingtièmes
      const n = 5; let h; do { h = suite(n - 1, () => rnd(1, 7)); h.push(20 - total(h)); } while (h[n - 1] < 1 || h[n - 1] > 8 || new Set(h).size < 3);
      const u = W / (n + 1), X = (t) => X0 + t * u, Y = (v) => Y0 - v * 22; let b = '';
      for (let k = 0; k <= 8; k += 2) b += L(X(0), Y(k), X(6), Y(k), { c: SOFT, w: 0.5 }) + T(X(0) - 8, Y(k) + 4, txt(k / 20), { s: 12, w: 500, c: SOFT, a: 'end' });
      for (let k = 1; k <= 7; k += 2) b += L(X(0), Y(k), X(6), Y(k), { c: SOFT, w: 0.3 });
      h.forEach((v, i) => { b += `<rect x="${R2(X(i))}" y="${R2(Y(v))}" width="${R2(u)}" height="${R2(v * 22)}" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2"/>`; });
      for (let k = 0; k <= 6; k++) b += T(X(k), Y0 + 18, String(k), { s: 13, w: 500, c: SOFT });
      b += L(X(0), Y0, X(6), Y0, { w: 1.8 }) + L(X(0), Y0, X(0), Y(8.4), { w: 1.8 });
      const g = rnd(0, 3), d = rnd(g + 1, 4 + (g > 0 ? 1 : 0)), v = total(h.slice(g, d));
      return exo({
        title: 'Lire une probabilité sur la courbe d\'une densité', skill: 'Traduire une probabilité par une aire',
        statement: r`$X$ est la durée d'une consultation, en dizaines de minutes. La figure montre sa densité, constante sur chaque intervalle de longueur $1$ et nulle en dehors de $[0 ; 5]$.${svg(X(6) + 14, Y0 + 30, `Densité constante par morceaux : ${h.map((x, i) => `${txt(x / 20)} de ${i} à ${i + 1}`).join(' ; ')}`, b)}**Calcule $P(${g} \le X \le ${d})$.**${DEC}`, answer: txt(v / 20), placeholder: 'Un nombre décimal',
        hint1: r`Pour une variable à densité, une probabilité est une aire sous la courbe.`, hint2: r`Chaque rectangle a pour largeur $1$ : son aire est égale à sa hauteur.`,
        solution: r`$P(${g} \le X \le ${d})$ est l'aire sous la courbe entre $${g}$ et $${d}$ : $${h.slice(g, d).map((x) => nb(x / 20)).join(' + ')} = ${nb(v / 20)}$.

**Contrôle.** L'aire totale vaut $${h.map((x) => nb(x / 20)).join(' + ')} = 1$. Une inégalité stricte ne changerait rien, car $P(X = ${g}) = 0$.`
      });
    }
    const b0 = pick([4, 5, 6, 8, 10]), p = rnd(2, b0 - 1), x = rnd(1, p), montee = Math.random() < 0.5, u = W / b0, X = (t) => X0 + t * u, h = 130, x1 = montee ? x : rnd(p, b0 - 1), num0 = montee ? x1 * x1 : (b0 - x1) ** 2, den = montee ? b0 * p : b0 * (b0 - p);
    const f = (t) => (t <= p ? t / p : (b0 - t) / (b0 - p)) * h, zone = montee ? `${X(0)},${Y0} ${R2(X(x1))},${R2(Y0 - f(x1))} ${R2(X(x1))},${Y0}` : `${R2(X(b0))},${Y0} ${R2(X(x1))},${R2(Y0 - f(x1))} ${R2(X(x1))},${Y0}`;
    let b = `<polygon points="${zone}" fill="${BLUE}" fill-opacity="0.22"/>` + L(X(0), Y0, X(b0) + 26, Y0, { w: 1.8 }) + L(X(0), Y0, X(0), Y0 - h - 22, { w: 1.8 }) + L(X(0), Y0 - h, X(p), Y0 - h, { c: SOFT, w: 1.2, d: '5 4' }) + L(X(p), Y0, X(p), Y0 - h, { c: SOFT, w: 1.2, d: '5 4' }) + trace([[X(0), Y0], [X(p), Y0 - h], [X(b0), Y0]]) + T(X(0) - 14, Y0 - h + 5, 'h', { s: 16 });
    for (const t of new Set([0, x1, p, b0])) b += T(X(t), Y0 + 18, String(t), { s: 14, w: 600, c: t === x1 ? BLUE : SOFT });
    return exo({
      title: 'Lire une probabilité sur la courbe d\'une densité', skill: 'Traduire une probabilité par une aire',
      statement: r`$X$ est la durée de sommeil d'un animal, en heures. Sa densité est nulle en dehors de $[0 ; ${b0}]$, et sa courbe forme un triangle avec l'axe des abscisses. La hauteur $h$ n'est pas donnée.${svg(X(b0) + 40, Y0 + 30, `Densité en triangle de sommets (0 ; 0), (${p} ; h) et (${b0} ; 0). La zone entre ${montee ? `0 et ${x1}` : `${x1} et ${b0}`} est coloriée`, b)}**Calcule $P(X ${montee ? r`\le` : r`\ge`} ${x1})$.**${IRR}`, answer: qa(num0, den), placeholder: 'Fraction irréductible',
      hint1: r`Trouve d'abord $h$ : quelle doit être l'aire totale sous la courbe ?`, hint2: r`$\dfrac{${b0} \times h}{2} = 1$. Ensuite, la zone coloriée est un triangle : trouve sa hauteur par proportionnalité.`,
      solution: r`**Hauteur.** L'aire totale vaut $1$ : $\dfrac{${b0}h}{2} = 1$, donc $h = ${fr(2, b0)}$.

**Zone coloriée.** ${x1 === p ? r`Elle va jusqu'au sommet : sa hauteur est $h = ${fr(2, b0)}$.` : montee ? r`Entre $0$ et $${p}$, la densité est proportionnelle à $x$ : en $${x1}$, elle vaut $${fr(x1, p)} \times h = ${fr(2 * x1, b0 * p)}$.` : r`Entre $${p}$ et $${b0}$, la densité est proportionnelle à $${b0} - x$ : en $${x1}$, elle vaut $${fr(b0 - x1, b0 - p)} \times h = ${fr(2 * (b0 - x1), b0 * (b0 - p))}$.`}

L'aire de ce triangle est $\dfrac{1}{2} \times ${montee ? x1 : b0 - x1} \times ${fr(2 * (montee ? x1 : b0 - x1), den)} = ${fr(num0, den)}$. C'est la probabilité cherchée.`
    });
  };
  /** Fonctions de répartition simples : [écriture, intervalle, valeur (x) → [num, dén], réciproque] */
  const FF12 = () => { const k = rnd(3, 10), m = rnd(2, 5); return pick([
    { t: k === 1 ? 'x^2' : r`\dfrac{x^2}{${k * k}}`, i: r`[0 ; ${k}]`, f: (x) => [x * x, k * k], xs: suite(k - 1, (j) => j + 1), av: 0, inv: (n, d) => r`$x^2 = ${k * k} \times ${fr(n, d)}$`, s: 'x \\ge 0' },
    { t: r`\dfrac{x^3}{${m ** 3}}`, i: r`[0 ; ${m}]`, f: (x) => [x ** 3, m ** 3], xs: suite(m - 1, (j) => j + 1), av: 0, inv: (n, d) => r`$x^3 = ${m ** 3} \times ${fr(n, d)}$` },
    { t: r`1 - \dfrac{1}{x^2}`, i: r`[1 ; +\infty[`, f: (x) => [x * x - 1, x * x], xs: suite(8, (j) => j + 2), av: 1, inv: (n, d) => r`$\dfrac{1}{x^2} = 1 - ${fr(n, d)} = ${fr(d - n, d)}$`, s: 'x \\ge 1' },
    { t: r`1 - \dfrac{${k}}{x}`, i: r`[${k} ; +\infty[`, f: (x) => [x - k, x], xs: suite(8, (j) => k + (j + 1) * (k % 2 ? 1 : 2)), av: k, inv: (n, d) => r`$\dfrac{${k}}{x} = 1 - ${fr(n, d)} = ${fr(d - n, d)}$` }
  ]); };
  const probaF12 = () => {
    const F = FF12(), a = pick(F.xs.slice(0, -1).concat(F.xs.length < 2 ? F.xs : [])), b = pick(F.xs.filter((x) => x > a)); if (!a || !b) return probaF12();
    const [n1, d1] = F.f(a), [n2, d2] = F.f(b), n = n2 * d1 - n1 * d2, d = d1 * d2, op = pick([['<', r`\le`], [r`\le`, r`\le`], ['<', '<']]);
    return exo({
      title: 'Probabilité avec une fonction de répartition', skill: 'Utiliser P(a < X ≤ b) = F(b) − F(a)',
      statement: r`$X$ est une variable à densité. Sur $${F.i}$, sa fonction de répartition est $F(x) = ${F.t}$.

**Calcule $P(${a} ${op[0]} X ${op[1]} ${b})$.**${IRR}`, answer: qa(n, d), placeholder: 'Fraction irréductible',
      hint1: r`Il n'y a pas d'intégrale à calculer : $F$ est déjà une fonction de répartition.`, hint2: r`$P(a < X \le b) = F(b) - F(a)$. Les inégalités larges ou strictes ne changent rien ici.`,
      solution: r`$P(${a} ${op[0]} X ${op[1]} ${b}) = F(${b}) - F(${a}) = ${fr(n2, d2)} - ${fr(n1, d1)} = ${fr(n, d)}$.

$X$ est à densité : chaque valeur isolée a une probabilité nulle, donc inégalités larges et strictes donnent le même résultat.`
    });
  };
  const seuilF12 = () => {
    const F = FF12(), x = pick(F.xs), [n, d] = F.f(x), haut = Math.random() < 0.5, [a, b] = haut ? [d - n, d] : [n, d];
    return exo({
      title: 'Trouver un seuil avec une fonction de répartition', skill: 'Résoudre F(x) = p',
      statement: r`Le temps de réaction $X$ d'un animal, en secondes, est une variable à densité. Sur $${F.i}$, sa fonction de répartition est $F(x) = ${F.t}$.

**Pour quelle valeur de $x$ a-t-on $P(X ${haut ? '>' : r`\le`} x) = ${fr(a, b)}$ ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: haut ? r`$P(X > x) = 1 - F(x)$ : quelle est donc la valeur de $F(x)$ ?` : r`$P(X \le x)$ est exactement $F(x)$ : il reste une équation à résoudre.`, hint2: r`Résous $${F.t} = ${fr(n, d)}$ sur $${F.i}$.`,
      solution: r`${haut ? r`$P(X > x) = 1 - F(x) = ${fr(a, b)}$, donc $F(x) = 1 - ${fr(a, b)} = ${fr(n, d)}$.` : r`On cherche $x$ tel que $F(x) = ${fr(n, d)}$.`}

On obtient ${F.inv(n, d)}, donc $x = ${x}$${F.s ? ` (car $${F.s}$)` : ''}.

Cette solution est la seule : $F$ est strictement croissante sur $${F.i}$.`
    });
  };
  const symetriePhi12 = () => {
    const [a, v] = pick(PHI12), cas = pick([
      { q: r`P(-${nb(a)} \le Z \le ${nb(a)})`, r: 2 * v - 1, s: r`$P(-a \le Z \le a) = \Phi(a) - \Phi(-a) = \Phi(a) - (1 - \Phi(a)) = 2\Phi(a) - 1$. Avec $a = ${nb(a)}$ : $2 \times ${nb(v)} - 1 = ${nb(2 * v - 1)}$.` },
      { q: r`P(Z \le -${nb(a)})`, r: 1 - v, s: r`$P(Z \le -a) = P(Z \ge a) = 1 - \Phi(a)$. Avec $a = ${nb(a)}$ : $1 - ${nb(v)} = ${nb(1 - v)}$.` },
      { q: r`P(|Z| \ge ${nb(a)})`, r: 2 - 2 * v, s: r`Il y a deux queues, de même aire par symétrie : $P(|Z| \ge a) = 2(1 - \Phi(a))$. Avec $a = ${nb(a)}$ : $2 \times (1 - ${nb(v)}) = ${nb(2 - 2 * v)}$.` },
      { q: r`P(0 \le Z \le ${nb(a)})`, r: v - 0.5, s: r`Par symétrie, $\Phi(0) = 0{,}5$. Donc $P(0 \le Z \le a) = \Phi(a) - 0{,}5$. Avec $a = ${nb(a)}$ : $${nb(v)} - 0{,}5 = ${nb(v - 0.5)}$.` }]);
    return exo({
      title: 'Utiliser la symétrie de la loi normale', skill: 'Passer de Φ(a) à une autre probabilité',
      statement: r`$Z$ suit la loi $\mathcal{N}(0, 1)$, de fonction de répartition $\Phi$. On donne $\Phi(${nb(a)}) \approx ${nb(v)}$.

**Donne une valeur approchée de $${cas.q}$.**${QUATRE12}`, answer: txt(cas.r), placeholder: 'Un nombre décimal',
      hint1: r`Dessine la cloche, symétrique par rapport à $0$, et colorie la zone cherchée.`, hint2: r`$\Phi(-a) = 1 - \Phi(a)$ et $\Phi(0) = 0{,}5$.`,
      solution: r`${cas.s}

**Contrôle.** Le résultat est compris entre $0$ et $1$, et il correspond à la zone dessinée.`
    });
  };
  const survieExp12 = () => {
    const k = pick([2, 3, 4, 5, 10]), a = pick([2, 3, 4, 5, 6, 10, 12]), m = rnd(1, 3), n = rnd(1, 4), inf = Math.random() < 0.4; if (m === n || k ** n > 1000 || k ** m > 1000) return survieExp12();
    const N = k ** n, rep = inf ? [N - 1, N] : [1, N], g = G.fracAnswer(n, m); if (!Number.isInteger(a * n)) return survieExp12();
    const A = a * m, B = a * n;
    return exo({
      title: 'Survie exponentielle sans calculatrice', skill: 'Utiliser les puissances au lieu de chercher λ',
      statement: r`La durée de vie $X$ d'un marqueur dans le sang, en heures, suit une loi exponentielle. On sait que $P(X > ${A}) = ${fr(1, k ** m)}$.

**Calcule $P(X ${inf ? r`\le` : '>'} ${B})$.**${IRR}`, answer: qa(...rep), placeholder: 'Fraction irréductible',
      hint1: r`Il est inutile de calculer $\lambda$. Écris $P(X > ${A})$ et $P(X > ${B})$ avec l'exponentielle.`, hint2: r`$P(X > x) = e^{-\lambda x}$, donc $P(X > ${B}) = \left(e^{-${a}\lambda}\right)^{${n}}$. Trouve $e^{-${a}\lambda}$.`.replace(/\^\{1\}/g, ''),
      solution: r`Pour $x \ge 0$, $P(X > x) = e^{-\lambda x}$.

${m === 1 ? r`On connaît $e^{-${a}\lambda} = ${fr(1, k)}$.` : r`$\left(e^{-${a}\lambda}\right)^{${m}} = e^{-${A}\lambda} = ${fr(1, k ** m)}$, et $e^{-${a}\lambda} > 0$, donc $e^{-${a}\lambda} = ${fr(1, k)}$.`}

${n === 1 ? r`C'est exactement $P(X > ${B})$.` : r`Alors $P(X > ${B}) = \left(${fr(1, k)}\right)^{${n}} = ${fr(1, N)}$.`}${inf ? r` On passe au contraire : $P(X \le ${B}) = 1 - ${fr(1, N)} = ${fr(N - 1, N)}$.` : ''}

À chaque durée de $${a}$ heures, la probabilité de survie est multipliée par $${fr(1, k)}$.`
    });
  };
  const combNormale12 = () => {
    const m1 = rnd(5, 40), m2 = rnd(5, 40), s1 = rnd(1, 6), s2 = rnd(1, 6), [a, b] = pick([[1, -1], [1, -1], [2, -1], [1, 2], [2, 1], [1, -2], [3, -1]]), m = a * m1 + b * m2, v = a * a * s1 * s1 + b * b * s2 * s2, e = `${co(a)}X ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}Y`;
    return exo({
      title: 'Combinaison de deux variables normales', skill: 'Trouver l\'espérance et la variance d\'une combinaison',
      statement: r`$X \sim \mathcal{N}(${m1}, ${s1 * s1})$ et $Y \sim \mathcal{N}(${m2}, ${s2 * s2})$ sont indépendantes. Alors $${e}$ suit une loi $\mathcal{N}(\mu, \sigma^2)$.

**Donne le couple $(\mu ; \sigma^2)$.**${COUPLE}`, answer: `(${m} ; ${v})`, placeholder: '(μ ; σ²)',
      hint1: r`Calcule séparément l'espérance et la variance.`, hint2: r`L'espérance est linéaire. Pour la variance, $V(aX + bY) = a^2V(X) + b^2V(Y)$, car $X$ et $Y$ sont indépendantes.`,
      solution: r`• $\mu = ${a === 1 ? '' : `${a} \\times `}${m1} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${m2} = ${m}$.
• $\sigma^2 = ${a === 1 ? '' : `${a * a} \\times `}${s1 * s1} + ${b * b === 1 ? '' : `${b * b} \\times `}${s2 * s2} = ${v}$.

${b < 0 ? 'Les variances s\'**ajoutent**, même pour une différence : retrancher une quantité incertaine ajoute de l\'incertitude.' : 'On additionne les variances, jamais les écarts-types.'}`
    });
  };
  const programmeRejets12 = () => {
    const n = rnd(6, 7), T0 = suite(n, () => pick([1, -1]) * (Math.random() < 0.5 ? rnd(2, 19) / 10 : rnd(20, 32) / 10)), dec = pick([['1.96', 1.96, '5'], ['2.58', 2.58, '1']]), bil = Math.random() < 0.7, c = T0.filter((t) => t > dec[1] || (bil && t < -dec[1])).length, f = (t) => String(t), piege = T0.filter((t) => t < -dec[1]).length;
    if (!piege || c === n) return programmeRejets12();
    return exo({
      title: 'Programme : compter les rejets d\'un test', skill: 'Lire une règle de décision dans un programme',
      statement: `La liste T contient les statistiques de test calculées dans plusieurs élevages.${code(['def rejets(T):', '    c = 0', '    for t in T:', bil ? `        if t > ${dec[0]} or t < -${dec[0]}:` : `        if t > ${dec[0]}:`, '            c = c + 1', '    return c'])}**Que renvoie \`rejets([${T0.map(f).join(', ')}])\` ?**`, answer: String(c), placeholder: 'Un entier',
      hint1: 'Parcours la liste et note les valeurs qui remplissent la condition.', hint2: bil ? `La condition revient à |t| > ${dec[1] === 1.96 ? '1,96' : '2,58'} : pense aux valeurs négatives.` : 'Seules les grandes valeurs positives sont comptées ici : lis bien la condition.',
      solution: r`Valeurs comptées : ${T0.filter((t) => t > dec[1] || (bil && t < -dec[1])).map((t) => `$${nb(t)}$`).join(', ') || 'aucune'}. Le programme renvoie $${c}$.

${bil ? r`La condition équivaut à $|t| > ${nb(dec[1])}$ : c'est la règle de rejet du test au seuil de $${dec[2]}\,\%$.` : r`Attention : ce programme oublie les écarts négatifs. La règle du test au seuil de $${dec[2]}\,\%$ est $|t| > ${nb(dec[1])}$. Il faudrait ajouter « or t < -${dec[0]} ».`.replace(`-${dec[0]} »`, `-${dec[1] === 1.96 ? '1.96' : '2.58'} »`)}`
    });
  };
  const comparerNormales12 = () => {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 16, 20]]), [z, v] = pick(PHI12.filter(([x]) => Number.isInteger(x * c * 2))), m1 = rnd(50, 90), d = z * c, plus = Math.random() < 0.5, m2 = G.roundNum(m1 - d, 4), sup = Math.random() < 0.5, x = sup ? v : 1 - v;
    const [X, Y] = plus ? [[m1, a], [m2, b]] : [[m2, a], [m1, b]], t = plus === sup; // P(X > Y) = Φ(z) si X a la plus grande moyenne
    return exo({
      title: 'Comparer deux variables normales', skill: 'Étudier la différence de deux variables normales',
      statement: r`La masse $X$ d'un mâle suit $\mathcal{N}(${nb(X[0])}, ${X[1]}^2)$ et celle $Y$ d'une femelle suit $\mathcal{N}(${nb(Y[0])}, ${Y[1]}^2)$, en kg. Les deux animaux sont choisis au hasard, indépendamment. On donne $\Phi(${nb(z)}) \approx ${nb(v)}$.

**Donne une valeur approchée de $P(X ${t ? '>' : '<'} Y)$.**${QUATRE12}`, answer: txt(x), placeholder: 'Un nombre décimal',
      hint1: r`Pose $D = X - Y$ : la question porte sur le signe de $D$.`, hint2: r`$D$ suit une loi normale d'espérance $${nb(X[0])} - ${nb(Y[0])}$ et de variance $${a}^2 + ${b}^2$. Ensuite, centre et réduis.`,
      solution: r`$D = X - Y$ suit une loi normale, avec $E(D) = ${nb(X[0])} - ${nb(Y[0])} = ${nb(X[0] - Y[0])}$ et $V(D) = ${a * a} + ${b * b} = ${c * c}$, car $X$ et $Y$ sont indépendantes. Son écart-type est donc $${c}$.

On cherche $P(D ${t ? '>' : '<'} 0)$. On pose $Z = \dfrac{D ${pm(-(X[0] - Y[0]))}}{${c}}$, qui suit $\mathcal{N}(0, 1)$ :

$P(D ${t ? '>' : '<'} 0) = P\left(Z ${t ? '>' : '<'} ${nb(-(X[0] - Y[0]) / c)}\right) ${sup ? r`= \Phi(${nb(z)})`.replace('${nb(z)}', nb(z)) : r`= 1 - \Phi(${nb(z)})`.replace('${nb(z)}', nb(z))} \approx ${nb(x)}$.

**Contrôle.** ${X[0] > Y[0] ? 'Les mâles sont en moyenne plus lourds' : 'Les femelles sont en moyenne plus lourdes'} : la probabilité est bien ${x > 0.5 ? 'supérieure' : 'inférieure'} à $0{,}5$.`
    });
  };
  const loiFonction12 = () => {
    const l = rnd(1, 4), y = l > 2 ? rnd(2, 4) : rnd(2, 7), c = pick([
      { x: r`X \sim \mathcal{E}(${l})`, u: 'e^X', n: y ** l - 1, d: y ** l, i: r`\ln ${y}`, s: r`$e^X \le ${y}$ équivaut à $X \le \ln ${y}$, car le logarithme est strictement croissant. Donc $P(Y \le ${y}) = 1 - e^{-${l === 1 ? '' : l}\ln ${y}} = 1 - ${l === 1 ? fr(1, y) : r`\dfrac{1}{${y}^{${l}}}`} = ${fr(y ** l - 1, y ** l)}$.`, y },
      { x: r`X \sim \mathcal{U}([0 ; ${l + 1}])`, u: r`\sqrt{X}`, n: 1, d: 0, s: '', racine: true },
      { x: r`X \sim \mathcal{E}(${l})`, u: r`e^{-X}`, n: 1, d: y ** l, s: r`$e^{-X} \le ${fr(1, y)}$ équivaut à $-X \le -\ln ${y}$, soit $X \ge \ln ${y}$ : le sens de l'inégalité change. Donc $P\left(Y \le ${fr(1, y)}\right) = P(X \ge \ln ${y}) = e^{-${l === 1 ? '' : l}\ln ${y}} = ${fr(1, y ** l)}$.`, y: r`${fr(1, y)}`, yn: 1 / y }
    ]);
    if (c.racine) { const m = pick([4, 9, 16, 25, 5, 10, 12, 20]), k = rnd(1, Math.floor(Math.sqrt(m - 1))); Object.assign(c, { x: r`X \sim \mathcal{U}([0 ; ${m}])`, n: k * k, d: m, y: k, s: r`$\sqrt{X} \le ${k}$ équivaut à $X \le ${k * k}$, car $X \ge 0$ et le carré est croissant sur $[0 ; +\infty[$. Donc $P(Y \le ${k}) = P(X \le ${k * k}) = ${fr(k * k, m)}$.` }); }
    return exo({
      title: 'Loi d\'une fonction d\'une variable à densité', skill: 'Passer par la fonction de répartition',
      statement: r`$${c.x}$ et $Y = ${c.u}$. **Calcule $P\left(Y \le ${c.y}\right)$.**${IRR}`, answer: qa(c.n, c.d), placeholder: 'Fraction irréductible',
      hint1: r`Traduis l'événement $\left(Y \le ${c.y}\right)$ avec $X$, sans toucher à la densité.`, hint2: r`Isole $X$ dans l'inégalité. Attention au sens si la fonction est décroissante. Puis utilise la fonction de répartition de $X$.`,
      solution: r`${c.s}

Faire la même chose avec $y$ quelconque donne la fonction de répartition de $Y$. On la dérive ensuite pour obtenir une densité.`
    });
  };
  const quantile12 = (tier) => {
    const b = rnd(1, 9), k = tier === 3 ? 1 : rnd(2, 3), p = [2 ** k - 1, 2 ** k], ctx = pick(['La durée de vie $T$ d\'un insecte, en semaines,', 'Le délai $T$ avant une récidive, en mois,', 'La distance $T$ parcourue par une graine, en mètres,']);
    return exo({
      title: 'Médiane et quantiles d\'une densité', skill: 'Résoudre P(T ≤ m) = p',
      statement: r`${ctx} a pour densité $f(t) = ${b === 1 ? 't' : r`\dfrac{t}{${b}}`}\,e^{-t^2/${2 * b}}$ pour $t \ge 0$, et $f(t) = 0$ pour $t < 0$.

Soit $m > 0$ le réel tel que $P(T \le m) = ${fr(...p)}$. On peut écrire $m^2 = k\ln 2$, avec $k$ entier. **Donne $k$.**`, answer: String(2 * b * k), placeholder: 'Un entier',
      hint1: r`Calcule $P(T > m)$ ou $P(T \le m)$ : la densité est de la forme $-u'e^{u}$.`, hint2: r`$\int_0^m f(t)\,dt = 1 - e^{-m^2/${2 * b}}$. Résous ensuite l'équation avec le logarithme.`,
      solution: r`Une primitive de $f$ sur $[0 ; +\infty[$ est $t \mapsto -e^{-t^2/${2 * b}}$, donc $P(T \le m) = 1 - e^{-m^2/${2 * b}}$.

On veut $1 - e^{-m^2/${2 * b}} = ${fr(...p)}$, soit $e^{-m^2/${2 * b}} = ${fr(1, p[1])}$, donc $\dfrac{m^2}{${2 * b}} = \ln ${p[1]}${k > 1 ? ` = ${k}\\ln 2` : ''}$.

On obtient $m^2 = ${2 * b * k}\ln 2$ : $k = ${2 * b * k}$. ${tier === 3 ? 'Ce réel $m$ est la médiane : une fois sur deux, $T$ est plus petit.' : r`Une fois sur $${p[1]}$ seulement, $T$ dépasse cette valeur.`}`
    });
  };
  const tailleTest12 = () => {
    const [z, c, s0] = pick([[1.96, 3.8416, 5], [2.58, 6.6564, 1]]), k = pick([3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10]), d = pick([0.1, 0.2, 0.4, 0.5, 1, 2]), s = G.roundNum(k * d, 4), m0 = rnd(10, 60), n = Math.ceil(c * k * k), x = G.roundNum(m0 + pick([1, -1]) * d, 4);
    return exo({
      title: 'Taille minimale pour rejeter l\'hypothèse', skill: 'Étudier l\'effet de la taille de l\'échantillon',
      statement: r`Une référence donne une masse moyenne $m_0 = ${m0}$ kg. Dans un élevage, un échantillon a une moyenne $\overline x = ${nb(x)}$ kg et un écart-type empirique $s = ${nb(s)}$ kg.

On suppose que ces deux valeurs resteraient les mêmes avec un échantillon plus grand. **À partir de quelle taille $n$ rejette-t-on l'hypothèse $m = m_0$ au seuil de $${s0}\,\%$ ?** On donne $${nb(z)}^2 = ${nb(c)}$.`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris la statistique de test $t = \dfrac{\overline x - m_0}{s/\sqrt n}$ en fonction de $\sqrt n$.`, hint2: r`On rejette quand $|t| > ${nb(z)}$. Isole $\sqrt n$, puis élève au carré : les deux membres sont positifs.`,
      solution: r`$|t| = \dfrac{|${nb(x)} - ${m0}|}{${nb(s)}}\sqrt n = \dfrac{${nb(d)}}{${nb(s)}}\sqrt n = \dfrac{\sqrt n}{${nb(k)}}$.

On rejette quand $|t| > ${nb(z)}$, soit $\sqrt n > ${nb(z)} \times ${nb(k)}$, donc $n > ${nb(c)} \times ${nb(k * k)} = ${nb(c * k * k)}$.

Le plus petit entier est $n = ${n}$, assez grand pour utiliser l'approximation normale. Un écart fixe finit toujours par être significatif si l'échantillon est assez grand : « significatif » ne veut pas dire « important ».`
    });
  };
  const sommeUniformes12 = () => {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [4, 5], [3, 2], [4, 3], [5, 3], [5, 4], [7, 4], [6, 5], [8, 5]]), sup = Math.random() < 0.4, petit = a < b, base = petit ? [a * a, 2 * b * b] : [2 * b * b - (2 * b - a) ** 2, 2 * b * b], R = sup ? [base[1] - base[0], base[1]] : base, s = fr(a, b);
    return exo({
      title: 'Somme de deux durées uniformes', skill: 'Trouver la densité d\'une somme avec la formule rappelée',
      statement: r`Deux soins successifs durent $X$ et $Y$ heures. $X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $[0 ; 1]$. On pose $S = X + Y$, et on rappelle que $f_S(x) = \int_{-\infty}^{+\infty} f_X(t)f_Y(x - t)\,dt$.

**Calcule $P\left(S ${sup ? '>' : r`\le`} ${s}\right)$.**${IRR}`, answer: qa(...R), placeholder: 'Fraction irréductible',
      hint1: r`$f_X(t)f_Y(x - t)$ vaut $1$ quand $0 \le t \le 1$ **et** $0 \le x - t \le 1$, et $0$ sinon.`, hint2: r`$f_S(x) = x$ sur $[0 ; 1]$ et $f_S(x) = 2 - x$ sur $[1 ; 2]$. La courbe est un triangle.`,
      solution: r`Le produit vaut $1$ quand $t$ est à la fois dans $[0 ; 1]$ et dans $[x - 1 ; x]$. La densité est la longueur de l'intersection :

• pour $0 \le x \le 1$ : $f_S(x) = x$ ;
• pour $1 \le x \le 2$ : $f_S(x) = 2 - x$.

${petit ? r`$P\left(S \le ${s}\right) = \int_0^{${a}/${b}} x\,dx = \dfrac{1}{2} \times \left(${s}\right)^2 = ${fr(...base)}$.` : r`$P\left(S > ${s}\right) = \int_{${a}/${b}}^{2}(2 - x)\,dx = \dfrac{1}{2} \times \left(${fr(2 * b - a, b)}\right)^2 = ${fr((2 * b - a) ** 2, 2 * b * b)}$${sup ? '' : r`, donc $P\left(S \le ${s}\right) = 1 - ${fr((2 * b - a) ** 2, 2 * b * b)} = ${fr(...base)}$`}.`}${petit && sup ? r` Donc $P\left(S > ${s}\right) = 1 - ${fr(...base)} = ${fr(...R)}$.` : ''}

$S$ ne suit pas une loi uniforme : les valeurs proches de $1$ sont les plus fréquentes.`
    });
  };
  const VRAI12 = [
    [r`Une densité de probabilité peut prendre des valeurs supérieures à $1$.`, r`La densité de la loi uniforme sur $\left[0 ; \dfrac{1}{2}\right]$ vaut $2$. C'est l'intégrale qui vaut $1$.`],
    [r`Si $X$ est une variable à densité, $P(X = a) = 0$ pour tout réel $a$.`, r`C'est l'intégrale de la densité de $a$ à $a$.`],
    [r`Si $X \sim \mathcal{E}(\lambda)$, sa médiane est plus petite que son espérance.`, r`La médiane est $\dfrac{\ln 2}{\lambda}$ et l'espérance $\dfrac{1}{\lambda}$, avec $\ln 2 < 1$.`],
    [r`Si on multiplie par $4$ la taille de l'échantillon, l'écart-type de la moyenne est divisé par $2$.`, r`Cet écart-type est $\dfrac{\sigma}{\sqrt n}$.`],
    [r`Un test qui rejette $H_0$ au seuil de $1\,\%$ la rejette aussi au seuil de $5\,\%$.`, r`Si $|t| > 2{,}58$, alors $|t| > 1{,}96$.`],
    [r`Si $X \sim \mathcal{N}(0, 1)$, alors $-X \sim \mathcal{N}(0, 1)$.`, r`La densité est paire. On a aussi $E(-X) = 0$ et $V(-X) = 1$.`]
  ];
  const FAUX12 = [
    [r`Dans la loi $\mathcal{N}(50, 16)$, l'écart-type est $16$.`, r`Le second paramètre est la variance : l'écart-type est $4$.`],
    [r`Si on ne rejette pas $H_0$, on a démontré que $H_0$ est vraie.`, r`Les données ne la contredisent pas, c'est tout. Un échantillon plus grand pourrait conduire au rejet.`],
    [r`Si $X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $[0 ; 1]$, alors $X + Y$ suit la loi uniforme sur $[0 ; 2]$.`, r`La densité de $X + Y$ est un triangle : les valeurs proches de $1$ sont les plus probables.`],
    [r`Pour des variables $X$ et $Y$ indépendantes, $\sigma(X + Y) = \sigma(X) + \sigma(Y)$.`, r`Ce sont les **variances** qui s'ajoutent.`],
    [r`Le théorème central limite exige que chaque variable suive une loi normale.`, r`La loi de départ est quelconque : il suffit que les variables soient indépendantes, de même loi, avec une variance finie et non nulle.`],
    [r`Au seuil de $5\,\%$, la probabilité que $H_0$ soit vraie est de $5\,\%$.`, r`Le seuil est la probabilité de rejeter $H_0$ **quand elle est vraie**.`]
  ];
  const juger12 = () => juger({
    titre: 'Densités, théorèmes limites et tests : juger des affirmations', competence: 'Interpréter correctement une densité ou un test', sujet: r`$H_0$ désigne l'hypothèse testée dans un test de conformité.`,
    vrais: VRAI12, faux: FAUX12, indice: 'Pour les densités, pense à des aires. Pour les tests, demande-toi ce que l\'on suppose et ce que l\'on observe.', indice2: r`$\mathcal{N}(\mu, \sigma^2)$ : le second paramètre est la variance, et $\sigma(\overline X_n) = \dfrac{\sigma}{\sqrt n}$.`
  });
  const ordre12 = () => pick([
    () => preuve({
      titre: 'le minimum de deux lois exponentielles', sujet: r`$X \sim \mathcal{E}(\lambda)$ et $Y \sim \mathcal{E}(\mu)$ sont indépendantes. On veut démontrer que $M = \min(X, Y)$ suit la loi $\mathcal{E}(\lambda + \mu)$.`,
      etapes: [
        r`Soit $x \ge 0$. Le minimum dépasse $x$ si et seulement si les deux variables dépassent $x$ : $(M > x) = (X > x) \cap (Y > x)$.`,
        r`Par indépendance, on en déduit $P(M > x) = P(X > x)P(Y > x)$.`,
        r`On remplace ces deux facteurs par leurs valeurs : $P(M > x) = e^{-\lambda x}e^{-\mu x} = e^{-(\lambda + \mu)x}$.`,
        r`On passe au contraire : la fonction de répartition de $M$ est $F_M(x) = 1 - e^{-(\lambda + \mu)x}$ pour $x \ge 0$.`,
        r`Pour $x < 0$, $F_M(x) = 0$. On reconnaît sur tout $\mathbb{R}$ la fonction de répartition de $\mathcal{E}(\lambda + \mu)$.`
      ],
      retenir: r`Pour un minimum, on part de $P(M > x)$. Pour un maximum, on part de $P(M \le x)$.`
    }),
    () => preuve({
      titre: 'la loi faible des grands nombres', sujet: r`$X_1, \dots, X_n$ sont indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2$. Soit $\varepsilon > 0$. On veut démontrer que $P(|\overline X_n - m| \ge \varepsilon) \to 0$ quand $n \to +\infty$. On calcule d'abord l'espérance de $\overline X_n$, puis sa variance.`,
      etapes: [
        r`Par linéarité, $E(\overline X_n) = \dfrac{1}{n}(m + \dots + m) = m$.`,
        r`Par indépendance, les variances s'ajoutent : $V(\overline X_n) = \dfrac{1}{n^2} \times n\sigma^2 = \dfrac{\sigma^2}{n}$.`,
        r`Avec cette espérance et cette variance, l'inégalité de Bienaymé-Tchebychev donne $P(|\overline X_n - m| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2}$.`,
        r`Ce majorant tend vers $0$ quand $n \to +\infty$, car $\sigma$ et $\varepsilon$ sont fixés.`,
        r`Une probabilité est positive : par encadrement, elle tend elle aussi vers $0$.`
      ],
      retenir: r`Espérance, variance, inégalité, puis encadrement : l'indépendance ne sert que pour la variance.`
    }),
    () => preuve({
      titre: 'l\'absence de mémoire de la loi exponentielle', sujet: r`$X \sim \mathcal{E}(\lambda)$, $s \ge 0$ et $t \ge 0$. On veut démontrer que $P_{(X > s)}(X > s + t) = P(X > t)$.`,
      etapes: [
        r`On calcule d'abord, pour $x \ge 0$ : $P(X > x) = 1 - F(x) = e^{-\lambda x}$.`,
        r`Par définition d'une probabilité conditionnelle, on cherche $\dfrac{P\left((X > s + t) \cap (X > s)\right)}{P(X > s)}$.`,
        r`Comme $t \ge 0$, $(X > s + t)$ entraîne $(X > s)$ : le numérateur est simplement $P(X > s + t)$.`,
        r`On remplace dans le quotient les deux probabilités par des exponentielles : $\dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t}$.`,
        r`C'est la valeur de $P(X > t)$ : l'égalité est démontrée.`
      ],
      retenir: r`Un composant qui suit une loi exponentielle ne vieillit pas : ce qu'il a déjà vécu ne compte pas.`
    })
  ])();
  const erreurTest12 = () => {
    const n = pick([36, 49, 64, 81, 100, 144, 225, 400]), q = Math.sqrt(n), e = pick([0.1, 0.2, 0.25, 0.5, 1]), s = G.roundNum(e * q, 4), t = pick([1.2, 1.4, 1.6, 1.8, 2.2, 2.4, 2.8, 3, 3.2]) * pick([1, -1]), m0 = rnd(12, 60), x = G.roundNum(m0 + t * e, 4), faux = pick([1, 2, 3]);
    const e1 = faux === 1 ? pick([G.roundNum(s / n, 5), s]) : e, t1 = faux === 2 ? G.roundNum(faux === 2 ? pick([(x - m0) * e, -t, (x - m0) / s]) : t, 4) : G.roundNum((x - m0) / e1, 4), rej = Math.abs(t1) > 1.96, dit = faux === 3 ? !rej : rej;
    if (faux === 2 && (Math.abs(t1 - t) < 1e-6 || !Number.isInteger(Math.round(t1 * 1e6) / 1e2))) return erreurTest12();
    if (!Number.isInteger(Math.round(t1 * 1e6) / 1e2) || Math.abs(t1) > 60) return erreurTest12();
    return G._errorQuestion({
      sujet: 'un test de conformité à la moyenne', competence: 'Contrôler les étapes d\'un test',
      intro: r`Une référence donne une taille moyenne $m_0 = ${m0}$ cm. Sur $n = ${n}$ animaux, on trouve $\overline x = ${nb(x)}$ cm et $s = ${nb(s)}$ cm. Un étudiant teste l'hypothèse $m = m_0$ au seuil de $5\,\%$.`,
      lignes: [r`$\dfrac{s}{\sqrt n} = ${nb(e1)}$`, r`La statistique de test vaut $t = ${nb(t1)}$.`, r`${dit ? 'On rejette' : 'On ne rejette pas'} l'hypothèse $m = m_0$ au seuil de $5\,\%$.`],
      fausse: faux, pourquoi: { 1: e1 === s ? r`Il manque la division par $\sqrt n = ${q}$ : $\dfrac{${nb(s)}}{${q}} = ${nb(e)}$.` : r`On divise par $\sqrt n = ${q}$, et non par $n$ : $\dfrac{${nb(s)}}{${q}} = ${nb(e)}$.`, 2: t1 === G.roundNum(-t, 4) ? r`$t = \dfrac{\overline x - m_0}{s/\sqrt n} = \dfrac{${nb(x)} - ${m0}}{${nb(e)}} = ${nb(t)}$ : le signe est celui de $\overline x - m_0$.` : r`$t = \dfrac{\overline x - m_0}{s/\sqrt n} = \dfrac{${nb(x)} - ${m0}}{${nb(e)}} = ${nb(t)}$ : on divise l'écart par $\dfrac{s}{\sqrt n}$.`, 3: r`$|t| = ${nb(Math.abs(t1))}$ est ${rej ? 'supérieur' : 'inférieur'} à $1{,}96$ : ${rej ? 'on rejette l\'hypothèse' : 'on ne rejette pas l\'hypothèse'}.` }[faux],
      correction: r`$\dfrac{s}{\sqrt n} = ${nb(e)}$, $t = ${nb(t)}$, et $|t| ${Math.abs(t) > 1.96 ? '>' : r`\le`} 1{,}96$ : ${Math.abs(t) > 1.96 ? 'on rejette l\'hypothèse' : 'on ne rejette pas l\'hypothèse'}.`,
      indice: r`Refais les calculs dans l'ordre : $\dfrac{s}{\sqrt n}$, puis $t$, puis la comparaison.`, indice2: r`$t = \dfrac{\overline x - m_0}{s/\sqrt n}$, et on rejette au seuil de $5\,\%$ quand $|t| > 1{,}96$.`
    }, 'veto-12', 3);
  };

  // ===================================================================== veto-13 : statistique descriptive
  const liste13 = (l) => l.map(nb).join(r` \ ;\ `);
  const residu13 = () => {
    const a = rnd(-15, 25, [0, 10, -10]) / 10, b = rnd(10, 90) / 10, x = rnd(2, 9), e = rnd(-12, 12, [0]) / 10, yc = G.roundNum(a * x + b, 6), y = G.roundNum(yc + e, 6), inv = Math.random() < 0.4;
    if (yc < 1 || y < 0) return residu13();
    const d = `y = ${nb(a)}x + ${nb(b)}`;
    return exo({
      title: 'Calculer un résidu', skill: 'Comparer une observation à la droite de régression',
      statement: r`Pour des jeunes animaux, la droite des moindres carrés de la masse $y$ (en kg) en fonction de l'âge $x$ (en semaines) est $${d}$.

${inv ? r`À $${x}$ semaines, un animal a un résidu de $${nb(e)}$ kg. **Quelle masse, en kg, a-t-on observée ?**` : r`À $${x}$ semaines, un animal pèse $${nb(y)}$ kg. **Calcule son résidu, en kg.**`}${DEC}`, answer: txt(inv ? y : e), placeholder: 'Un nombre décimal',
      hint1: r`Calcule d'abord la masse donnée par la droite pour $x = ${x}$.`, hint2: r`Résidu : valeur observée moins valeur donnée par la droite. Il peut être négatif.`,
      solution: r`La droite donne $${nb(a)} \times ${x} + ${nb(b)} = ${nb(yc)}$ kg.

${inv ? r`Masse observée : $${nb(yc)} ${pm(e)} = ${nb(y)}$ kg.` : r`Résidu : $${nb(y)} - ${nb(yc)} = ${nb(e)}$ kg.`} Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite : l'animal est ${e > 0 ? 'plus lourd' : 'plus léger'} que ce que prévoit l'ajustement.`
    });
  };
  const ecartsNuls13 = () => {
    const n = rnd(4, 6), e = suite(n - 1, () => rnd(-9, 9, [0])), d = -total(e), m = rnd(20, 60), v = Math.random() < 0.5; if (!d || Math.abs(d) > 15) return ecartsNuls13();
    return exo({
      title: 'Écarts à la moyenne', skill: 'Utiliser la somme nulle des écarts',
      statement: r`Une série de $${n}$ masses, en kg, a pour moyenne $${m}$. Les écarts à la moyenne $x_i - \overline x$ des $${n - 1}$ premières valeurs sont : $${liste13(e)}$.

**${v ? 'Quelle est la dernière valeur de la série ?' : 'Quel est l\'écart à la moyenne de la dernière valeur ?'}**`, answer: String(v ? m + d : d), placeholder: 'Un entier',
      hint1: r`Que vaut la somme de tous les écarts à la moyenne ?`, hint2: r`$\sum(x_i - \overline x) = \sum x_i - n\overline x = 0$.`,
      solution: r`La somme des écarts à la moyenne est toujours nulle, car $\sum x_i = n\overline x$.

Les $${n - 1}$ premiers écarts ont pour somme $${-d}$ : le dernier est donc $${d}$.${v ? r` La valeur correspondante est $${m} ${pm(d)} = ${m + d}$ kg.` : ''}

C'est pour cela que l'on mesure la dispersion avec les **carrés** des écarts : leur somme, elle, n'est pas nulle.`
    });
  };
  const nuage13 = (tier) => {
    const n = tier === 1 ? 5 : 4; let x, y; do { x = G.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n).sort((a, b) => a - b); y = suite(n, () => rnd(0, 7)); } while (total(x) % n || total(y) % n || new Set(y).size < 3);
    const mx = total(x) / n, my = total(y) / n, g = repere(0, 9, 0, 7, 34, 30), cov = total(x.map((a, i) => (a - mx) * (y[i] - my))) / n, un = tier === 1; if (!un && !cov) return nuage13(tier);
    const fig = svg(g.w, g.h, `Nuage de ${n} points : ${x.map((a, i) => `(${a} ; ${y[i]})`).join(', ')}`, g.b + x.map((a, i) => dot(g.X(a), g.Y(y[i]), RED, 5.5)).join(''));
    const t = x.map((a, i) => [a - mx, y[i] - my]).filter(([a, b]) => a * b);
    return exo({
      title: 'Lire un nuage de points', skill: 'Calculer à partir d\'un nuage',
      statement: r`Chaque point du nuage représente un animal.${fig}${un ? r`**Donne les coordonnées $(\overline x ; \overline y)$ du point moyen.**${COUPLE}` : r`**Calcule la covariance $s_{xy}$.**${DEC}`}`, answer: un ? `(${mx} ; ${my})` : txt(cov), placeholder: un ? '(… ; …)' : 'Un nombre décimal',
      hint1: r`Lis les coordonnées des $${n}$ points, de gauche à droite.`, hint2: un ? r`$\overline x$ est la moyenne des abscisses, $\overline y$ celle des ordonnées.` : r`Ici, les moyennes sont entières. $s_{xy} = \dfrac{1}{n}\sum(x_i - \overline x)(y_i - \overline y)$.`,
      solution: r`Les points sont ${x.map((a, i) => `$(${a} ; ${y[i]})$`).join(', ')}.

$\overline x = \dfrac{${total(x)}}{${n}} = ${mx}$ et $\overline y = \dfrac{${total(y)}}{${n}} = ${my}$.${un ? r`

Le point moyen est $G(${mx} ; ${my})$. La droite des moindres carrés passe toujours par ce point.` : r`

On calcule les produits des écarts, sans les produits nuls :

$s_{xy} = \dfrac{1}{${n}}\big(${t.map(([a, b]) => r`${par(a)} \times ${par(b)}`).join(' + ')}\big) = \dfrac{${G.roundNum(cov * n, 4)}}{${n}} = ${nb(cov)}$.

${cov > 0 ? 'La covariance est positive : le nuage est plutôt croissant.' : 'La covariance est négative : le nuage est plutôt décroissant.'}`}`
    });
  };
  const histo13 = (tier) => {
    const l = pick([[1, 1, 2, 4], [2, 1, 1, 4], [1, 2, 2, 3], [2, 1, 2, 3], [1, 1, 3, 3], [3, 1, 2, 2]]), h = suite(4, () => rnd(2, 10)), b = [0]; l.forEach((x) => b.push(b[b.length - 1] + x)); const n = l.map((x, i) => x * h[i]), N = total(n); if (new Set(h).size < 3) return histo13(tier);
    const u = 36, X = (t) => 52 + t * u, Y = (v) => 218 - v * 19; let s = '';
    for (let k = 0; k <= 10; k += 2) s += L(X(0), Y(k), X(b[4]) + 14, Y(k), { c: SOFT, w: 0.5 }) + T(X(0) - 8, Y(k) + 4, String(k), { s: 12, w: 500, c: SOFT, a: 'end' });
    h.forEach((v, i) => { s += `<rect x="${X(b[i])}" y="${Y(v)}" width="${l[i] * u}" height="${v * 19}" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2"/>` + T((X(b[i]) + X(b[i + 1])) / 2, Y(v) + 16, String(v), { s: 13, c: BLUE }); });
    b.forEach((v) => { s += T(X(v), Y(0) + 18, String(v), { s: 13, w: 500, c: SOFT }); }); s += L(X(0), Y(0), X(b[4]) + 14, Y(0), { w: 1.8 });
    const i = pick([0, 1, 2, 3].filter((k) => l[k] > 1)), un = tier === 1, m = un ? n[i] : N;
    return exo({
      title: 'Histogramme à classes inégales', skill: 'Lire un effectif comme une aire',
      statement: r`L'histogramme montre l'âge, en années, des chiens d'un refuge. Les classes n'ont pas toutes la même largeur : la hauteur est l'effectif divisé par la largeur de la classe.${svg(X(b[4]) + 28, Y(0) + 30, `Histogramme. ${h.map((v, k) => `De ${b[k]} à ${b[k + 1]} ans : hauteur ${v}`).join('. ')}`, s)}**Combien de chiens ${un ? `ont entre $${b[i]}$ et $${b[i + 1]}$ ans` : 'compte ce refuge'} ?**`, answer: String(m), placeholder: 'Un entier',
      hint1: r`Dans un histogramme, c'est l'aire du rectangle qui compte, pas sa hauteur.`, hint2: r`Effectif d'une classe : hauteur $\times$ largeur.${un ? '' : ' Calcule celui de chaque classe, puis additionne.'}`,
      solution: un ? r`La classe a pour largeur $${b[i + 1]} - ${b[i]} = ${l[i]}$ et pour hauteur $${h[i]}$. L'effectif est $${h[i]} \times ${l[i]} = ${m}$ chiens.

La hauteur $${h[i]}$ seule est le nombre de chiens **par année d'âge** dans cette classe.` : r`On calcule l'aire de chaque rectangle :

${h.map((v, k) => r`• de $${b[k]}$ à $${b[k + 1]}$ ans : $${v} \times ${l[k]} = ${n[k]}$`).join(' ;\n')}.

Le total est $${n.join(' + ')} = ${N}$ chiens. Additionner les hauteurs donnerait $${total(h)}$, ce qui est faux car les classes n'ont pas la même largeur.`
    });
  };
  const triInsertion13 = () => {
    const n = rnd(5, 6), L0 = G.shuffle(suite(14, (i) => i + 2)).slice(0, n), T0 = L0.slice(), dep = suite(n - 1, (i) => T0.slice(0, i + 1).filter((v) => v > T0[i + 1]).length), c = total(dep); if (!c || c > 9) return triInsertion13();
    return exo({
      title: 'Programme : compter les décalages d\'un tri', skill: 'Suivre un tri par insertion',
      statement: `On ajoute un compteur c au tri par insertion.${code(['def decalages(L):', '    T = L[:]', '    c = 0', '    for i in range(1, len(T)):', '        x = T[i]', '        j = i', '        while j > 0 and T[j - 1] > x:', '            T[j] = T[j - 1]', '            j = j - 1', '            c = c + 1', '        T[j] = x', '    return c'])}**Que renvoie \`decalages([${L0.join(', ')}])\` ?**`, answer: String(c), placeholder: 'Un entier',
      hint1: r`À chaque tour, la valeur x passe devant toutes les valeurs déjà rangées qui sont plus grandes qu'elle.`, hint2: r`Pour chaque valeur de la liste, compte combien de valeurs situées **avant** elle sont plus grandes. Additionne.`,
      solution: r`Pour chaque valeur, on compte les valeurs plus grandes placées avant elle :

${dep.map((d, i) => r`• insertion de $${L0[i + 1]}$ : $${d}$ décalage${d > 1 ? 's' : ''}`).join(' ;\n')}.

Le programme renvoie $${c}$. Une liste déjà triée donnerait $0$, et une liste rangée à l'envers donnerait le maximum, $\dfrac{${n} \times ${n - 1}}{2} = ${n * (n - 1) / 2}$.`
    });
  };
  const mystere13 = () => {
    const n = rnd(6, 7), l = suite(n, () => rnd(1, 15)), m = total(l) / n, cas = pick([
      { nom: 'f', c: ['def f(L):', '    s = 0', '    for i in range(1, len(L) - 1):', '        if L[i] > L[i - 1] and L[i] > L[i + 1]:', '            s = s + 1', '    return s'], v: suite(n).filter((i) => i > 0 && i < n - 1 && l[i] > l[i - 1] && l[i] > l[i + 1]).length, e: (v) => r`La fonction compte les **pics** : les valeurs plus grandes que leurs deux voisines. ${v ? r`Il s'agit de ${suite(n).filter((i) => i > 0 && i < n - 1 && l[i] > l[i - 1] && l[i] > l[i + 1]).map((i) => `$${l[i]}$`).join(', ')} : elle renvoie $${v}$.` : 'Il n\'y en a aucun : elle renvoie $0$.'} La première et la dernière valeur ne sont jamais testées.` },
      { nom: 'g', c: ['def g(L):', '    d = 0', '    for i in range(1, len(L)):', '        e = abs(L[i] - L[i - 1])', '        if e > d:', '            d = e', '    return d'], v: Math.max(...suite(n - 1).map((i) => Math.abs(l[i + 1] - l[i]))), e: (v) => r`La fonction cherche le plus grand écart entre deux mesures **successives**. Les écarts sont $${suite(n - 1).map((i) => Math.abs(l[i + 1] - l[i])).join('$, $')}$ : elle renvoie $${v}$. Ce n'est pas l'étendue de la série, qui vaut $${Math.max(...l) - Math.min(...l)}$.` },
      { nom: 'h', c: ['def h(L):', '    m = sum(L) / len(L)', '    c = 0', '    for x in L:', '        if x > m:', '            c = c + 1', '    return c'], v: l.filter((x) => x > m).length, ok: Number.isInteger(m), e: (v) => r`La fonction compte les valeurs strictement supérieures à la moyenne. Ici, la moyenne est $\dfrac{${total(l)}}{${n}} = ${nb(m)}$, et les valeurs ${l.filter((x) => x > m).map((x) => `$${x}$`).join(', ')} la dépassent : elle renvoie $${v}$. Ce n'est pas toujours la moitié des valeurs : cela, c'est la médiane.` }
    ]);
    if (cas.ok === false || (cas.nom === 'f' && !cas.v)) return mystere13();
    return exo({
      title: 'Programme : que mesure cette fonction ?', skill: 'Reconnaître ce que calcule un programme',
      statement: `La liste L contient des mesures relevées heure par heure.${code(cas.c)}**Que renvoie \`${cas.nom}([${l.join(', ')}])\` ?**`, answer: String(cas.v), placeholder: 'Un entier',
      hint1: 'Avant de calculer, décris en une phrase ce que fait la boucle.', hint2: { f: 'La condition compare une valeur à ses deux voisines.', g: 'La variable e contient l\'écart entre deux valeurs voisines, et d garde le plus grand.', h: 'La variable m est la moyenne de la liste. Le compteur augmente quand la valeur la dépasse.' }[cas.nom],
      solution: cas.e(cas.v)
    });
  };
  const dichotomie13 = (tier) => {
    const src = ['def tours(T, x):', '    g = 0', '    d = len(T) - 1', '    c = 0', '    while g <= d:', '        c = c + 1', '        m = (g + d) // 2', '        if T[m] == x:', '            return c', '        if T[m] < x:', '            g = m + 1', '        else:', '            d = m - 1', '    return c'];
    if (tier === 3) {
      const n = pick([20, 30, 50, 60, 100, 120, 200, 250, 300, 500, 600, 1000, 2000, 5000]), k = Math.floor(Math.log2(n)) + 1;
      return exo({
        title: 'Programme : recherche dans une liste triée', skill: 'Évaluer le nombre d\'étapes d\'un algorithme',
        statement: `La fonction compte les tours de boucle d'une recherche dans une liste triée T.${code(src)}${r`La liste contient $${nb(n)}$ masses différentes. **Quel est le plus grand nombre de tours possible ?**`}`, answer: String(k), placeholder: 'Un entier',
        hint1: r`À chaque tour, combien de valeurs reste-t-il au plus à examiner ?`, hint2: r`On passe de $n$ valeurs à au plus $\dfrac{n}{2}$ (partie entière). Compte les divisions jusqu'à ce qu'il n'en reste aucune, ou encadre $n$ par deux puissances de $2$.`,
        solution: r`À chaque tour, on retire la valeur du milieu et on garde au plus la moitié des autres : il reste au plus $\lfloor n/2 \rfloor$ valeurs.

$${suite(k + 1, (i) => nb(Math.floor(n / 2 ** i))).join(r` \to `)}$ : au plus $${k}$ tours. Dans le pire des cas, ce nombre est atteint.

**Contrôle.** $2^{${k - 1}} = ${nb(2 ** (k - 1))} \le ${nb(n)} < 2^{${k}} = ${nb(2 ** k)}$. En parcourant la liste du début à la fin, il faudrait jusqu'à $${nb(n)}$ tours.`
      });
    }
    const n = rnd(9, 13), l = G.shuffle(suite(40, (i) => i + 3)).slice(0, n).sort((a, b) => a - b), x = Math.random() < 0.7 ? pick(l) : pick(suite(30, (i) => i + 5).filter((t) => !l.includes(t))), et = []; let g = 0, d = n - 1, f = false;
    while (g <= d && !f) { const m = Math.floor((g + d) / 2); et.push([m, l[m]]); if (l[m] === x) f = true; else if (l[m] < x) g = m + 1; else d = m - 1; }
    return exo({
      title: 'Programme : recherche dans une liste triée', skill: 'Suivre une recherche par dichotomie',
      statement: `La fonction compte les tours de boucle d'une recherche dans une liste triée T.${code(src)}**Que renvoie \`tours([${l.join(', ')}], ${x})\` ?**`, answer: String(et.length), placeholder: 'Un entier',
      hint1: 'Numérote les valeurs à partir de 0, puis suis les valeurs de g, d et m.', hint2: 'À chaque tour, on compare x à la valeur du milieu T[m], puis on ne garde que la moitié qui peut contenir x.',
      solution: r`${et.map(([m, v], i) => r`• Tour ${i + 1} : m = ${m}, et on compare $${x}$ à $${v}$`).join(' ;\n')}.

${f ? r`La valeur est trouvée au tour ${et.length}` : r`Il ne reste plus de valeur à examiner : $${x}$ n'est pas dans la liste`}. Le programme renvoie $${et.length}$.`
    });
  };
  const sommeResidus13 = () => {
    const R = pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.4]) * pick([1, -1]), n = pick([10, 20, 25, 40, 50]), v = pick([2, 3, 4, 5, 6, 8, 10, 12]), s = G.roundNum(n * v * (1 - R * R), 6), inv = Math.random() < 0.3;
    if (inv) return exo({
      title: 'Somme des carrés des résidus', skill: 'Relier r et la qualité d\'un ajustement',
      statement: r`Sur $${n}$ animaux, la variance de $y$ est $s_y^2 = ${v}$. Pour la droite des moindres carrés, la somme des carrés des résidus vaut $${nb(s)}$, et cette somme est égale à $ns_y^2(1 - r^2)$. La droite est ${R > 0 ? 'croissante' : 'décroissante'}.

**Calcule le coefficient de corrélation $r$.**${DEC}`, answer: txt(R), placeholder: 'Un nombre décimal',
      hint1: r`Calcule d'abord $1 - r^2$.`, hint2: r`$r$ a le même signe que la pente de la droite.`,
      solution: r`$1 - r^2 = \dfrac{${nb(s)}}{${n} \times ${v}} = ${nb(1 - R * R)}$, donc $r^2 = ${nb(R * R)}$ et $r = \pm ${nb(Math.abs(R))}$.

La pente $\dfrac{s_{xy}}{s_x^2}$ a le signe de $s_{xy}$, donc celui de $r$. La droite est ${R > 0 ? 'croissante' : 'décroissante'} : $r = ${nb(R)}$.`
    });
    return exo({
      title: 'Somme des carrés des résidus', skill: 'Relier r et la qualité d\'un ajustement',
      statement: r`Sur $${n}$ animaux, la variance de $y$ est $s_y^2 = ${v}$ et le coefficient de corrélation entre $x$ et $y$ est $r = ${nb(R)}$. On admet que la plus petite valeur de $\sum_{i=1}^{n}(y_i - ax_i - b)^2$ est $ns_y^2(1 - r^2)$.

**Calcule cette plus petite valeur.**${DEC}`, answer: txt(s), placeholder: 'Un nombre décimal',
      hint1: r`Calcule $r^2$, puis $1 - r^2$.`, hint2: r`Remplace $n$ par $${n}$ et $s_y^2$ par $${v}$, qui est déjà la variance : ne l'élève pas au carré.`,
      solution: r`$r^2 = ${nb(R * R)}$, donc $1 - r^2 = ${nb(1 - R * R)}$. La somme minimale est $${n} \times ${v} \times ${nb(1 - R * R)} = ${nb(s)}$.

**Interprétation.** Avec une droite horizontale, la somme serait $ns_y^2 = ${n * v}$. L'ajustement en supprime une part égale à $r^2$, soit $${nb(100 * R * R)}\,\%$. Si $|r| = 1$, la somme est nulle : les points sont alignés.`
    });
  };
  const lineweaver13 = () => {
    const V = pick([2, 4, 5, 10, 20, 25, 40, 50]), K = pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), a = G.roundNum(K / V, 6), b = G.roundNum(1 / V, 6);
    return exo({
      title: 'Linéariser un modèle d\'enzyme', skill: 'Changer de variable pour obtenir une droite',
      statement: r`La vitesse $v$ d'une réaction enzymatique dépend de la concentration $s$ du substrat : $v = \dfrac{V s}{K + s}$, avec $V > 0$ et $K > 0$. On pose $x = \dfrac{1}{s}$ et $y = \dfrac{1}{v}$. Les points $(x_i, y_i)$ sont presque alignés, et la droite des moindres carrés est $y = ${a === 1 ? '' : nb(a)}x + ${nb(b)}$.

**Donne le couple $(V ; K)$.**${COUPLE}`, answer: `(${V} ; ${K})`, placeholder: '(V ; K)',
      hint1: r`Écris $\dfrac{1}{v}$ en fonction de $\dfrac{1}{s}$.`, hint2: r`$\dfrac{1}{v} = \dfrac{K + s}{Vs} = \dfrac{K}{V} \times \dfrac{1}{s} + \dfrac{1}{V}$. L'ordonnée à l'origine donne $V$.`,
      solution: r`$\dfrac{1}{v} = \dfrac{K + s}{Vs} = \dfrac{K}{V} \times \dfrac{1}{s} + \dfrac{1}{V}$ : $y$ est bien une fonction affine de $x$.

• Ordonnée à l'origine : $\dfrac{1}{V} = ${nb(b)}$, donc $V = ${V}$.
• Pente : $\dfrac{K}{V} = ${nb(a)}$, donc $K = ${nb(a)} \times ${V} = ${K}$.

$V$ est la vitesse maximale, et $K$ est la concentration qui donne la moitié de cette vitesse.`
    });
  };
  const deuxValeurs13 = () => {
    const l = suite(5, () => rnd(1, 14)).sort((a, b) => a - b), [i, j] = G.shuffle([0, 1, 2, 3, 4]).slice(0, 2).sort(), a = l[i], b = l[j], S = total(l), Q = total(l.map((x) => x * x)); if (S % 5 || a === b) return deuxValeurs13();
    const m = S / 5, V = Q / 5 - m * m, c = l.filter((_, k) => k !== i && k !== j), s = a + b, q = a * a + b * b, p = a * b;
    return exo({
      title: 'Retrouver deux valeurs effacées', skill: 'Utiliser la moyenne et la variance à l\'envers',
      statement: r`Cinq portées ont donné ces nombres de petits : $${liste13(c)}$, et deux nombres effacés, $a$ et $b$, avec $a < b$. La moyenne des cinq valeurs est $${m}$ et leur variance est $${nb(V)}$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`La moyenne donne $a + b$. La variance donne $a^2 + b^2$.`, hint2: r`$\sum x_i^2 = n(s_x^2 + \overline x^2)$. Ensuite, $2ab = (a + b)^2 - (a^2 + b^2)$, et tu connais la somme et le produit.`,
      solution: r`**Somme.** $5 \times ${m} = ${S}$, donc $a + b = ${S} - ${c.join(' - ')} = ${s}$.

**Somme des carrés.** $\sum x_i^2 = 5\left(${nb(V)} + ${m}^2\right) = ${Q}$, donc $a^2 + b^2 = ${Q} - ${c.map((x) => x * x).join(' - ')} = ${q}$.

**Produit.** $2ab = ${s}^2 - ${q} = ${2 * p}$, donc $ab = ${p}$.

$a$ et $b$ sont les solutions de $x^2 - ${s}x + ${p} = 0$, de discriminant $${s * s - 4 * p} = ${b - a}^2$. On trouve $a = ${a}$ et $b = ${b}$.`
    });
  };
  const ajoutMoyen13 = () => {
    const n = rnd(4, 19), k = rnd(1, 9), V = pick([(n + 1) * k, (n + 1) * k, n * k + 1]), q = pick([0, 0, 1]);
    if (V > 120) return ajoutMoyen13();
    return exo({
      title: 'Ajouter une observation égale à la moyenne', skill: 'Suivre l\'effet d\'une nouvelle donnée',
      statement: r`Une série de $${n}$ mesures a pour ${q ? r`covariance avec une seconde série $s_{xy} = ${V}$. On ajoute à ces $${n}$ points le point moyen $G(\overline x, \overline y)$ lui-même` : r`moyenne $\overline x$ et pour variance $${V}$. On ajoute une mesure égale à $\overline x$`}.

**Quelle est la nouvelle ${q ? 'covariance' : 'variance'} ?**${IRR}`, answer: qa(n * V, n + 1), placeholder: 'Fraction irréductible',
      hint1: r`La moyenne change-t-elle ? Combien vaut le nouvel écart à la moyenne ?`, hint2: q ? r`La somme des produits $(x_i - \overline x)(y_i - \overline y)$ ne change pas, mais on divise maintenant par $${n + 1}$.` : r`La somme des carrés des écarts ne change pas, mais on divise maintenant par $${n + 1}$.`,
      solution: r`La nouvelle mesure est égale à la moyenne : la moyenne ne change pas, et l'écart ajouté est nul.

La somme des ${q ? 'produits des écarts' : 'carrés des écarts'} reste $${n} \times ${V} = ${n * V}$. On la divise par $${n + 1}$ au lieu de $${n}$ :

$\dfrac{${n * V}}{${n + 1}}${fr(n * V, n + 1) === `\\dfrac{${n * V}}{${n + 1}}` ? '' : ` = ${fr(n * V, n + 1)}`}$.

${q ? r`La variance de $x$ est multipliée par le même nombre $${fr(n, n + 1)}$ : la pente $\dfrac{s_{xy}}{s_x^2}$ de la droite des moindres carrés ne change donc pas.` : 'La série paraît moins dispersée, car une valeur de plus est placée au centre.'}`
    });
  };
  const VRAI13 = [
    [r`La somme des écarts à la moyenne, $\sum(x_i - \overline x)$, est toujours nulle.`, r`$\sum x_i - n\overline x = 0$ par définition de la moyenne.`],
    [r`Si on ajoute $5$ à toutes les valeurs, la variance ne change pas.`, r`Les écarts à la moyenne restent les mêmes.`],
    [r`La droite des moindres carrés passe toujours par le point moyen.`, r`$b = \overline y - a\overline x$, donc $\overline y = a\overline x + b$.`],
    [r`Si $s_x = 0$, toutes les valeurs de la série sont égales.`, r`Une somme de carrés est nulle seulement si chaque terme est nul.`],
    [r`Le coefficient de corrélation ne change pas si on mesure les masses en grammes au lieu de kilogrammes.`, r`La covariance et l'écart-type sont multipliés par le même nombre positif.`],
    [r`Si on remplace la plus grande valeur d'une série de $9$ valeurs différentes par une valeur encore plus grande, la médiane ne change pas.`, r`La valeur centrale reste la même. La moyenne, elle, augmente.`]
  ];
  const FAUX13 = [
    [r`Si $r = 0$, il n'y a aucun lien entre les deux grandeurs.`, r`Il n'y a pas de lien **affine**. Des points placés symétriquement sur une parabole peuvent donner $r = 0$.`],
    [r`Si on multiplie toutes les valeurs par $3$, la variance est multipliée par $3$.`, r`Elle est multipliée par $9$. C'est l'écart-type qui est multiplié par $3$.`],
    [r`Si $r = 0{,}95$, l'une des deux grandeurs est la cause de l'autre.`, r`Une troisième grandeur, comme l'âge, peut faire varier les deux à la fois.`],
    [r`La moyenne et la médiane d'une série sont toujours proches.`, r`Une seule valeur très grande déplace la moyenne, mais pas la médiane.`],
    [r`Pour prévoir $x$ à partir de $y$, on résout l'équation de la droite de $y$ en $x$.`, r`On utilise la droite de $x$ en $y$, qui est différente si $|r| \neq 1$.`],
    [r`Dans un histogramme dont les classes ont des largeurs différentes, le rectangle le plus haut est celui de la classe qui a le plus grand effectif.`, r`L'effectif est l'aire du rectangle. Le plus haut peut être très étroit.`]
  ];
  const juger13 = () => juger({
    titre: 'Statistique descriptive : juger des affirmations', competence: 'Interpréter les indicateurs d\'une série', sujet: r`On considère des séries statistiques, simples ou doubles.`,
    vrais: VRAI13, faux: FAUX13, indice: 'Teste chaque affirmation sur une petite série de trois ou quatre valeurs.', indice2: r`$s_x^2 = \dfrac{1}{n}\sum(x_i - \overline x)^2$ et $r = \dfrac{s_{xy}}{s_xs_y}$.`
  });
  const ordre13 = () => pick([
    () => preuve({
      titre: 'moyenne et variance après un changement d\'unité', sujet: r`On pose $y_i = \alpha x_i + \beta$ pour $1 \le i \le n$. On veut démontrer que $s_y = |\alpha|s_x$.`,
      etapes: [
        r`On calcule la moyenne : $\overline y = \dfrac{1}{n}\sum(\alpha x_i + \beta) = \alpha\overline x + \beta$.`,
        r`On en déduit chaque écart à cette moyenne : $y_i - \overline y = \alpha(x_i - \overline x)$. Le nombre $\beta$ a disparu.`,
        r`On élève ces écarts au carré, puis on fait la moyenne : $s_y^2 = \dfrac{1}{n}\sum\alpha^2(x_i - \overline x)^2$.`,
        r`Le facteur $\alpha^2$ sort de la somme : $s_y^2 = \alpha^2s_x^2$.`,
        r`On prend la racine carrée de cette égalité. Comme $\sqrt{\alpha^2} = |\alpha|$, on obtient $s_y = |\alpha|s_x$.`
      ],
      retenir: r`Une translation ne change pas la dispersion. La valeur absolue est nécessaire si $\alpha < 0$.`
    }),
    () => preuve({
      titre: 'la seconde formule de la covariance', sujet: r`On veut démontrer que $s_{xy} = \dfrac{1}{n}\sum x_iy_i - \overline x\,\overline y$, à partir de la définition de la covariance.`,
      etapes: [
        r`On part de la définition : $s_{xy} = \dfrac{1}{n}\sum(x_i - \overline x)(y_i - \overline y)$.`,
        r`On développe le produit dans la somme : $(x_i - \overline x)(y_i - \overline y) = x_iy_i - \overline y\,x_i - \overline x\,y_i + \overline x\,\overline y$.`,
        r`On fait la moyenne des quatre termes obtenus : $s_{xy} = \dfrac{1}{n}\sum x_iy_i - \overline y \times \dfrac{1}{n}\sum x_i - \overline x \times \dfrac{1}{n}\sum y_i + \overline x\,\overline y$.`,
        r`On reconnaît deux moyennes dans les termes du milieu : chacun vaut $-\overline x\,\overline y$.`,
        r`Il reste $s_{xy} = \dfrac{1}{n}\sum x_iy_i - 2\overline x\,\overline y + \overline x\,\overline y$, ce qui donne la formule.`
      ],
      retenir: r`Les moyennes sont des constantes : elles sortent des sommes. Avec $y = x$, on retrouve la formule de König-Huygens.`
    }),
    () => preuve({
      titre: 'le coefficient de corrélation est entre −1 et 1', sujet: r`On suppose $s_x > 0$ et $s_y > 0$. On veut démontrer que $|r| \le 1$, avec l'inégalité de Cauchy-Schwarz dans $\mathbb{R}^n$.`,
      etapes: [
        r`On pose $u = (x_1 - \overline x, \dots, x_n - \overline x)$ et $v = (y_1 - \overline y, \dots, y_n - \overline y)$, deux vecteurs de $\mathbb{R}^n$.`,
        r`On traduit les indicateurs avec ces vecteurs : $\langle u, v\rangle = ns_{xy}$, $\|u\| = \sqrt n\,s_x$ et $\|v\| = \sqrt n\,s_y$.`,
        r`On applique l'inégalité $|\langle u, v\rangle| \le \|u\|\,\|v\|$ : elle devient $n|s_{xy}| \le n s_xs_y$.`,
        r`On divise cette dernière inégalité par $ns_xs_y$, qui est strictement positif : $\dfrac{|s_{xy}|}{s_xs_y} \le 1$.`,
        r`Le membre de gauche est $|r|$, par définition de $r$ : on a bien $-1 \le r \le 1$.`
      ],
      retenir: r`La corrélation est un produit scalaire divisé par des normes, comme le cosinus d'un angle.`
    })
  ])();
  const erreurDroite13 = () => {
    const n = 4; let x, y; do { x = G.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, n).sort((a, b) => a - b); y = suite(n, () => rnd(1, 12)); } while (total(x) % n || total(y) % n);
    const mx = total(x) / n, my = total(y) / n, P = total(x.map((a, i) => a * y[i])) / n, c = P - mx * my, vx = total(x.map((a) => a * a)) / n - mx * mx, a = c / vx, faux = pick([1, 2, 3, 4]); if (!c || !Number.isInteger(G.roundNum(a * 100, 6)) || !mx || !Number.isInteger(vx * 100)) return erreurDroite13();
    const P1 = faux === 1 ? pick([P * n, P + pick([-1, 1, 0.5])]) : P, c1 = faux === 2 ? pick([P1, P1 + mx * my]) : P1 - mx * my, a1 = faux === 3 ? pick([c1 * vx, vx / c1]) : c1 / vx, b1 = faux === 4 ? pick([my + a1 * mx, mx - a1 * my, my]) : my - a1 * mx;
    const ok = (t) => Number.isInteger(G.roundNum(t * 1000, 6)); if (!ok(a1) || !ok(b1) || !b1 || Math.abs(a1) > 200 || (faux === 3 && Math.abs(a1 - c1 / vx) < 1e-9) || (faux === 4 && Math.abs(b1 - my + a1 * mx) < 1e-9) || (faux === 2 && Math.abs(c1 - P1 + mx * my) < 1e-9)) return erreurDroite13();
    return G._errorQuestion({
      sujet: 'la droite des moindres carrés', competence: 'Contrôler le calcul d\'une droite de régression',
      intro: r`Pour les points ${x.map((v, i) => `$(${v} ; ${y[i]})$`).join(', ')}, on a $\overline x = ${mx}$, $\overline y = ${my}$ et $s_x^2 = ${nb(vx)}$. Un étudiant cherche la droite de $y$ en $x$.`,
      lignes: [r`$\dfrac{1}{4}\sum x_iy_i = ${nb(P1)}$`, r`$s_{xy} = ${nb(c1)}$`, r`$a = ${nb(a1)}$`, r`$b = ${nb(b1)}$`],
      fausse: faux, pourquoi: { 1: r`$\sum x_iy_i = ${x.map((v, i) => (v ? r`${v} \times ${y[i]}` : null)).filter(Boolean).join(' + ')} = ${P * n}$, donc la moyenne des produits est $${nb(P)}$.`, 2: r`$s_{xy} = \dfrac{1}{4}\sum x_iy_i - \overline x\,\overline y = ${nb(P)} - ${mx * my} = ${nb(c)}$.`, 3: r`$a = \dfrac{s_{xy}}{s_x^2} = \dfrac{${nb(c)}}{${nb(vx)}} = ${nb(a)}$ : on divise la covariance par la variance de $x$.`, 4: r`$b = \overline y - a\overline x = ${my} - ${par(a)} \times ${mx} = ${nb(my - a * mx)}$ : la droite passe par le point moyen.` }[faux],
      correction: r`La moyenne des produits est $${nb(P)}$, $s_{xy} = ${nb(c)}$, $a = ${nb(a)}$ et $b = ${nb(my - a * mx)}$.`,
      indice: r`Refais chaque calcul dans l'ordre, puis vérifie que la droite passe par le point moyen.`, indice2: r`$s_{xy} = \dfrac{1}{n}\sum x_iy_i - \overline x\,\overline y$, $a = \dfrac{s_{xy}}{s_x^2}$ et $b = \overline y - a\overline x$.`
    }, 'veto-13', 3);
  };

  Object.assign(G, {
    'complement_veto-08'(tier) {
      return tire(tier, { 1: [coefTransition08, secondaires08, pivot08, grapheTransition08], 2: [grapheTransition08, inverseProduit08, programmeCouple08, commuter08, juger08], 3: [relationPuissance08, retrouver08, commuter08, juger08, ordre08, erreurInverse08], 4: [etatStable08, relationPuissance08, ordre08, retrouver08] });
    },
    'complement_veto-09'(tier) {
      return tire(tier, { 1: [coordTaylor09, imageBase09, figureVP09], 2: [imageBase09, dimensionParam09, phiPoly09, coordVP09, figureVP09, juger09], 3: [phiPoly09, commutant09, coordVP09, juger09, ordre09, erreurDiago09], 4: [racineMatrice09, coordVP09, ordre09, commutant09] });
    },
    'complement_veto-10'(tier) {
      return tire(tier, { 1: [unitaire10, gravite10, orthoR410, figureScalaire10], 2: [figureScalaire10, paramDroite10, coordBON10, normalPlan10, dimOrtho10, juger10], 3: [symetrique10, dimOrtho10, trajectoire10, juger10, ordre10, erreurProjection10], 4: [maxLineaire10, meilleur10, trajectoire10, ordre10] });
    },
    'complement_veto-11'(tier) {
      return tire(tier, { 1: [repartition11, reunion11, transfert11, reconnaitre11], 2: [repartition11, reconnaitre11, tirageCumul11, covTableau11, indicatrices11, juger11], 3: [programmeSimule11, rapportPoisson11, maxUniforme11, extinction11, porteurs11, juger11, ordre11, erreurBayes11], 4: [porteurs11, indicatrices11, modeBinomiale11, extinction11, programmeSimule11, ordre11] });
    },
    'complement_veto-12'(tier) {
      return tire(tier, { 1: [densiteFigure12, probaF12, symetriePhi12, survieExp12], 2: [densiteFigure12, seuilF12, survieExp12, combNormale12, programmeRejets12, juger12], 3: [comparerNormales12, loiFonction12, quantile12, juger12, ordre12, erreurTest12], 4: [tailleTest12, sommeUniformes12, quantile12, ordre12] });
    },
    'complement_veto-13'(tier) {
      return tire(tier, { 1: [residu13, ecartsNuls13, nuage13, histo13], 2: [nuage13, histo13, triInsertion13, mystere13, dichotomie13, juger13], 3: [sommeResidus13, dichotomie13, lineweaver13, juger13, ordre13, erreurDroite13], 4: [deuxValeurs13, ajoutMoyen13, lineweaver13, ordre13] });
    }
  });
})();

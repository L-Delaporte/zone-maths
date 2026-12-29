/**
 * Exercices générés supplémentaires de L1 (L1-LOG, L1-CMP, L1-MAT, L1-EV1, L1-APP, L1-GEO) : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l1b.js, lancé par test_complements_sup.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  /** Nombre en LaTeX : « -2{,}5 », « 10\,000 » */
  const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
  const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
  /** Fraction réduite, en LaTeX (« -\frac{3}{4} ») et à saisir (« -3/4 ») */
  const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
  const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
  const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
  /** Somme écrite proprement : lin([[2, 'x'], [-1, 'y'], [3, '']]) = « 2x - y + 3 » */
  const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  /** Quatre propositions tirées d'une banque [texte, vrai ou faux, justification], dont une à trois justes */
  const juger = (o, banque) => {
    const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
    return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
  };
  /** Raisonnement repris en cours de route : les premières lignes, justes, sont données comme vérifiées ; le rang de la ligne fausse varie ainsi d'un tirage à l'autre */
  const amorcer = (o) => {
    const j = rnd(0, Math.max(0, Math.min(o.fausse - 1, o.lignes.length - 2)));
    return j ? Object.assign({}, o, { intro: `${o.intro}\n\n**Déjà vérifié, sans erreur.** ${o.lignes.slice(0, j).join(' ')}`, lignes: o.lignes.slice(j), fausse: o.fausse - j }) : o;
  };
  /** Même message pour toute autre ligne : il ne dit pas où est l'erreur, et les règles communes (« il reste à prendre la racine carrée ») se taisent */
  const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
  /** Travail en lignes numérotées, dont une est la première fausse */
  const fautive = (o) => (o.amorce ? fautive(Object.assign(amorcer(o), { amorce: false })) : exo({
    title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
    statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], fautes: autresLignes(o.fausse), placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
    solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
  }));
  const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
  /** Repère gradué : o = { x: [min, max], y: [min, max], ux, uy (pixels par unité), px?, py? (pas des graduations), titre, corps: (X, Y) => contenu } */
  const repere = (o) => {
    const [x0, x1] = o.x, [y0, y1] = o.y, W = Math.round((x1 - x0) * o.ux + 50), H = Math.round((y1 - y0) * o.uy + 36);
    const f2 = (v) => Math.round(v * 100) / 100, X = (x) => f2(30 + (x - x0) * o.ux), Y = (y) => f2(H - 20 - (y - y0) * o.uy), ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
    const lbl = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
    let s = '';
    for (let x = x0; x <= x1 + 1e-9; x += o.px || 1) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/><text x="${X(x)}" y="${Y(ay) + 14}" font-size="11" text-anchor="middle" fill="${GRIS}">${lbl(x)}</text>`;
    for (let y = y0; y <= y1 + 1e-9; y += o.py || 1) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/>${Math.abs(y - ay) < 1e-9 ? '' : `<text x="${X(ax) - 5}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${GRIS}">${lbl(y)}</text>`}`;
    s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" stroke="${GRIS}" stroke-width="1.5"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="1.5"/>`;
    return `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${o.titre}" xmlns="http://www.w3.org/2000/svg">${s}${o.corps(X, Y)}</svg>`;
  };
  /** Courbe d'une fonction, par petits segments */
  const courbe = (X, Y, f, a, b, color = BLEU) => { const p = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; p.push(`${X(x)},${Y(f(x))}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${color}" stroke-width="2.2"/>`; };
  const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;

  // ===================================================================== L1-LOG : raisonnement, ensembles, applications
  const svgLOG = (W, H, titre, s) => `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${titre}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const flecheLOG = (x1, y1, x2, y2, c, courbe = 0) => { // flèche, droite ou courbée, avec sa pointe
    const mx = (x1 + x2) / 2 - (y2 - y1) * courbe, my = (y1 + y2) / 2 + (x2 - x1) * courbe, a = Math.atan2(y2 - my, x2 - mx), f = (v) => Math.round(v * 10) / 10;
    const p = [[x2, y2], [x2 - 10 * Math.cos(a - 0.4), y2 - 10 * Math.sin(a - 0.4)], [x2 - 10 * Math.cos(a + 0.4), y2 - 10 * Math.sin(a + 0.4)]].map((u) => u.map(f).join(',')).join(' ');
    return `<path d="M${f(x1)},${f(y1)} Q${f(mx)},${f(my)} ${f(x2)},${f(y2)}" fill="none" stroke="${c}" stroke-width="1.8"/><polygon points="${p}" fill="${c}"/>`;
  };
  const txtLOG = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" font-size="15" font-weight="600" text-anchor="${a}" fill="${NOIR}">${t}</text>`;

  const diagLOG = () => {
    const n = 5, m = 4, f = Array.from({ length: n }, () => rnd(1, m)), L = 'abcd', B = G.shuffle([1, 2, 3, 4]).slice(0, 2).sort(), A = G.shuffle([1, 2, 3, 4, 5]).slice(0, 3).sort(), y = (i, k) => 30 + (i - 0.5) * 200 / k;
    let s = `<ellipse cx="70" cy="130" rx="42" ry="118" fill="none" stroke="${GRIS}" stroke-width="1.4"/><ellipse cx="290" cy="130" rx="42" ry="118" fill="none" stroke="${GRIS}" stroke-width="1.4"/>`;
    for (let i = 1; i <= n; i++) s += txtLOG(62, y(i, n) + 5, i) + flecheLOG(76, y(i, n), 276, y(f[i - 1], m), BLEU);
    for (let j = 1; j <= m; j++) s += txtLOG(292, y(j, m) + 5, L[j - 1]);
    const fig = svgLOG(360, 262, `Diagramme d'une application f de {1, 2, 3, 4, 5} dans {a, b, c, d} : ${f.map((v, i) => `${i + 1} a pour image ${L[v - 1]}`).join(', ')}.`, s);
    const im = (S) => [...new Set(S.map((i) => f[i - 1]))].sort(), ec = (S) => (S.length ? r`\{${S.join(', ')}\}` : r`\varnothing`), ecL = (S) => (S.length ? r`\{${S.map((j) => L[j - 1]).join(', ')}\}` : r`\varnothing`);
    const pre = [1, 2, 3, 4, 5].filter((i) => B.includes(f[i - 1])), tout = im([1, 2, 3, 4, 5]), aller = [1, 2, 3, 4, 5].filter((i) => im(A).includes(f[i - 1]));
    const [quoi, rep, sol, i2] = pick([
      [r`Combien d'éléments l'image réciproque $f^{-1}(${ecL(B)})$ contient-elle ?`, pre.length, r`$f^{-1}(${ecL(B)})$ est l'ensemble des éléments de départ dont l'image est $${L[B[0] - 1]}$ ou $${L[B[1] - 1]}$ : c'est $${ec(pre)}$.`, r`Remonte les flèches qui arrivent en $${L[B[0] - 1]}$ ou en $${L[B[1] - 1]}$.`],
      [r`Combien d'éléments l'image directe $f(${ec(A)})$ contient-elle ?`, im(A).length, r`$f(${ec(A)})$ est l'ensemble des images de $${A.join('$, $')}$ : c'est $${ecL(im(A))}$. Une image atteinte plusieurs fois ne compte qu'une fois.`, r`Suis les flèches qui partent de $${A.join('$, $')}$ et note les images, sans répétition.`],
      [r`Combien d'éléments de $\{a, b, c, d\}$ n'ont aucun antécédent par $f$ ?`, 4 - tout.length, r`L'ensemble des images est $${ecL(tout)}$. ${tout.length === 4 ? 'Tous les éléments sont atteints : $f$ est surjective.' : r`Les autres éléments ne sont pas atteints : $f$ n'est pas surjective.`}`, `Cherche les lettres où n'arrive aucune flèche.`],
      [r`On pose $A = ${ec(A)}$. Combien d'éléments $f^{-1}(f(A))$ contient-il ?`, aller.length, r`$f(A) = ${ecL(im(A))}$, puis $f^{-1}(f(A)) = ${ec(aller)}$. ${aller.length > 3 ? 'Cet ensemble contient $A$ et d\'autres éléments : $f$ n\'est pas injective.' : 'On retrouve exactement $A$, ce qui n\'est pas toujours le cas.'}`, r`Calcule d'abord $f(A)$, puis cherche **tous** les antécédents de ses éléments.`]
    ]);
    return exo({
      title: 'Lire le diagramme d\'une application', skill: 'Déterminer une image directe ou réciproque sur un diagramme', statement: `Voici le diagramme d'une application $f : \\{1, 2, 3, 4, 5\\} \\to \\{a, b, c, d\\}$.\n\n${fig}\n\n**${quoi}**`,
      answer: String(rep), placeholder: 'Un entier', hint1: r`Une image directe est une partie de l'ensemble d'arrivée. Une image réciproque est une partie de l'ensemble de départ.`, hint2: i2, solution: `${sol}\n\nLa réponse est $${rep}$.`
    });
  };

  const sommeLOG = () => {
    const a = rnd(2, 7), b = rnd(-6, 6, [0]), n = rnd(8, 30), p = pick([0, 1]), v = a * n * (n + 1) / 2 + b * (n + 1 - p);
    return exo({
      title: 'Somme d\'expressions affines', skill: 'Utiliser la linéarité de la somme', statement: r`**Calculer $S = \displaystyle\sum_{k=${p}}^{${n}} (${lin([[a, 'k'], [b, '']])})$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Sépare la somme en deux : les termes en $k$, et les termes constants.`, hint2: r`$\displaystyle\sum_{k=1}^{n} k = \dfrac{n(n + 1)}{2}$. De $k = ${p}$ à $k = ${n}$, il y a $${n + 1 - p}$ termes.`,
      solution: r`Par linéarité, $S = ${a}\displaystyle\sum_{k=${p}}^{${n}} k ${b < 0 ? '-' : '+'} \sum_{k=${p}}^{${n}} ${Math.abs(b)}$.

$\displaystyle\sum_{k=${p}}^{${n}} k = \dfrac{${n} \times ${n + 1}}{2} = ${n * (n + 1) / 2}$ et la seconde somme a $${n + 1 - p}$ termes, donc elle vaut $${n + 1 - p} \times ${Math.abs(b)} = ${(n + 1 - p) * Math.abs(b)}$.

$S = ${a} \times ${n * (n + 1) / 2} ${b < 0 ? '-' : '+'} ${(n + 1 - p) * Math.abs(b)} = ${v}$.`
    });
  };

  const implLOG = () => {
    const a = rnd(2, 6), c = a * a, K = [[r`$x > ${a}$ entraîne $x^2 > ${c}$`, true, r`Pour $x > ${a} > 0$, la fonction carré est croissante sur $[0 ; +\infty[$.`], [r`$x < -${a}$ entraîne $x^2 > ${c}$`, true, r`$|x| > ${a}$, donc $x^2 > ${c}$.`], [r`$x^2 < ${c}$ entraîne $x < ${a}$`, true, r`$x^2 < ${c}$ équivaut à $-${a} < x < ${a}$.`], [r`$x^2 \neq ${c}$ entraîne $x \neq ${a}$`, true, r`La contraposée est « $x = ${a}$ entraîne $x^2 = ${c}$ », qui est vraie.`], [r`$x^2 > ${c}$ est nécessaire pour avoir $x > ${a}$`, true, r`Cela signifie que $x > ${a}$ entraîne $x^2 > ${c}$, ce qui est vrai.`],
      [r`$x^2 > ${c}$ entraîne $x > ${a}$`, false, r`Pour $x = -${a + 1}$, $x^2 = ${(a + 1) ** 2} > ${c}$, mais $x < ${a}$.`], [r`$x < ${a}$ entraîne $x^2 < ${c}$`, false, r`Pour $x = -${a + 2}$, $x < ${a}$, mais $x^2 = ${(a + 2) ** 2}$.`], [r`$x^2 = ${c}$ est suffisant pour avoir $x = ${a}$`, false, r`$x = -${a}$ vérifie aussi $x^2 = ${c}$.`], [r`$x \neq ${a}$ entraîne $x^2 \neq ${c}$`, false, r`Pour $x = -${a}$, $x \neq ${a}$ et $x^2 = ${c}$.`], [r`$x > ${a}$ équivaut à $x^2 > ${c}$`, false, r`La réciproque est fausse : pour $x = -${a + 1}$, $x^2 > ${c}$ et $x < ${a}$.`]];
    return juger({ titre: 'Implications entre conditions sur un réel', competence: 'Distinguer condition nécessaire et condition suffisante', sujet: r`$x$ est un réel quelconque.`, indice: r`N'oublie pas les réels négatifs.`, indice2: r`« $P$ suffit pour $Q$ » signifie « $P$ entraîne $Q$ ». « $P$ est nécessaire pour $Q$ » signifie « $Q$ entraîne $P$ ».` }, K);
  };

  const telescLOG = () => {
    const n = rnd(5, 40), p = pick([1, 2]), [u, w, d] = p === 1 ? [r`\dfrac{1}{k(k + 1)}`, red(n, n + 1), r`$\dfrac{1}{k(k + 1)} = \dfrac{1}{k} - \dfrac{1}{k + 1}$. La somme se réduit à $1 - \dfrac{1}{${n + 1}}$`] : [r`\dfrac{2}{(2k - 1)(2k + 1)}`, red(2 * n, 2 * n + 1), r`$\dfrac{2}{(2k - 1)(2k + 1)} = \dfrac{1}{2k - 1} - \dfrac{1}{2k + 1}$. La somme se réduit à $1 - \dfrac{1}{${2 * n + 1}}$`];
    return exo({
      title: 'Somme télescopique à calculer', skill: 'Reconnaître une somme télescopique', statement: r`**Calculer $S = \displaystyle\sum_{k=1}^{${n}} ${u}$.**

*Donner une fraction irréductible.*`,
      answer: `${w[0]}/${w[1]}`, placeholder: 'Ex. : 4/5', hint1: r`Écris le terme général comme une différence de deux fractions simples.`, hint2: p === 1 ? r`$\dfrac{1}{k} - \dfrac{1}{k + 1}$ se réduit au même dénominateur.` : r`$\dfrac{1}{2k - 1} - \dfrac{1}{2k + 1}$ se réduit au même dénominateur.`,
      solution: r`${d}, car chaque terme négatif est détruit par le terme positif suivant.

Donc $S = \dfrac{${w[0]}}{${w[1]}}$.`
    });
  };

  const binomeLOG = () => {
    const n = rnd(4, 7), k = rnd(2, n - 1), a = pick([1, 2, 3]), b = rnd(-3, 3, [0]), C = (p, q) => { let v = 1; for (let i = 0; i < q; i++) v = v * (p - i) / (i + 1); return Math.round(v); }, v = C(n, k) * a ** k * b ** (n - k);
    if (Math.abs(v) > 5000) return binomeLOG();
    return exo({
      title: 'Coefficient dans un binôme développé', skill: 'Appliquer la formule du binôme', statement: r`On développe $(${lin([[a, 'x'], [b, '']])})^{${n}}$.

**Quel est le coefficient de $x^{${k}}$ ?**

*Donner un entier, avec son signe.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Écris le terme général de la formule du binôme.`, hint2: r`$\displaystyle\binom{${n}}{${k}}${a === 1 ? 'x' : `(${a}x)`}^{${k}} \times ${par(b)}^{${n - k}}$ : ${a === 1 ? 'attention au signe' : r`le nombre $${a}$ est aussi élevé à la puissance $${k}$`}.`.replace(/\^\{1\}(?!\d)/g, ''),
      solution: r`Le terme en $x^{${k}}$ est $\displaystyle\binom{${n}}{${k}}${a === 1 ? 'x' : `(${a}x)`}^{${k}} \times ${par(b)}^{${n - k}}$.

$\displaystyle\binom{${n}}{${k}} = ${C(n, k)}$, ${a === 1 ? '' : r`$${a}^{${k}} = ${a ** k}$, `}$${par(b)}^{${n - k}} = ${b ** (n - k)}$. Le coefficient est $${C(n, k)}${a === 1 ? '' : r` \times ${a ** k}`} \times ${par(b ** (n - k))} = ${v}$.`.replace(/\^\{1\}(?!\d)/g, '')
    });
  };

  const relLOG = () => {
    const E = [1, 2, 3, 4], types = [[[1, 2], [3, 4]], [[1, 2, 3], [4]], [[1, 3], [2], [4]]];
    let R; const mode = rnd(1, 4);
    if (mode === 1) { const p = pick(types); R = E.flatMap((i) => E.filter((j) => p.some((c) => c.includes(i) && c.includes(j))).map((j) => [i, j])); if (rnd(0, 1)) R = R.filter(([i, j]) => i !== 4 || j !== 4 || p.some((c) => c.length > 1 && c.includes(4))); }
    else if (mode === 2) { const T = pick([[[1, 2], [2, 3], [1, 3]], [[1, 2], [1, 3], [1, 4]], [[1, 2], [3, 4]]]); R = [...E.map((i) => [i, i]), ...T]; if (rnd(0, 2) === 0) R = R.filter(([i, j]) => i !== 2 || j !== 2); }
    else if (mode === 3) R = [...E.map((i) => [i, i]), ...pick([[[1, 2], [2, 3]], [[1, 2], [2, 1], [2, 3], [3, 2]], [[1, 4], [4, 1], [2, 3]]])];
    else R = pick([[[1, 2], [2, 3], [1, 3]], [[1, 2], [2, 1], [3, 3]], [[1, 1], [2, 2], [1, 2], [2, 1]], [[1, 4], [4, 2], [1, 2], [3, 3]]]).map((x) => x.slice());
    const s = G.shuffle(E); R = R.map(([i, j]) => [s[i - 1], s[j - 1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    const has = (i, j) => R.some((x) => x[0] === i && x[1] === j);
    const mR = E.find((i) => !has(i, i)), mS = R.find(([i, j]) => !has(j, i)), mA = R.find(([i, j]) => i !== j && has(j, i)); let mT = null; for (const [i, j] of R) for (const [k, l] of R) if (j === k && !has(i, l)) mT = mT || [i, j, l];
    const P = { 1: [70, 50], 2: [250, 50], 3: [250, 190], 4: [70, 190] };
    let g = '';
    for (const [i, j] of R) {
      const [x1, y1] = P[i], [x2, y2] = P[j];
      if (i === j) { const sx = x1 < 160 ? -1 : 1, sy = y1 < 100 ? -1 : 1; g += `<circle cx="${x1 + sx * 20}" cy="${y1 + sy * 16}" r="16" fill="none" stroke="${ROUGE}" stroke-width="1.8"/>`; } else { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d * 18, uy = (y2 - y1) / d * 18; g += flecheLOG(x1 + ux, y1 + uy, x2 - ux, y2 - uy, BLEU, has(j, i) ? 0.12 : 0.03); }
    }
    for (const i of E) g += `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="15" fill="var(--bg-card, #ffffff)" stroke="${NOIR}" stroke-width="1.6"/>` + txtLOG(P[i][0], P[i][1] + 5, i);
    const fig = svgLOG(320, 240, `Graphe d'une relation sur {1, 2, 3, 4}. Boucles : ${E.filter((i) => has(i, i)).join(', ') || 'aucune'}. Flèches : ${R.filter(([i, j]) => i !== j).map(([i, j]) => `${i} vers ${j}`).join(', ') || 'aucune'}.`, g);
    const V4 = [[r`$\mathcal{R}$ est réflexive.`, !mR, mR ? r`Il n'y a pas de boucle en $${mR}$.` : 'Il y a une boucle en chaque point.'], [r`$\mathcal{R}$ est symétrique.`, !mS, mS ? r`$${mS[0]} \mathrel{\mathcal{R}} ${mS[1]}$, mais il n'y a pas de flèche de $${mS[1]}$ vers $${mS[0]}$.` : 'Chaque flèche a sa flèche de retour.'], [r`$\mathcal{R}$ est antisymétrique.`, !mA, mA ? r`Il y a une flèche dans chaque sens entre $${mA[0]}$ et $${mA[1]}$, qui sont différents.` : 'Entre deux points différents, il n\'y a jamais les deux flèches.'], [r`$\mathcal{R}$ est transitive.`, !mT, mT ? r`$${mT[0]} \mathrel{\mathcal{R}} ${mT[1]}$ et $${mT[1]} \mathrel{\mathcal{R}} ${mT[2]}$, mais on n'a pas $${mT[0]} \mathrel{\mathcal{R}} ${mT[2]}$.` : r`Chaque chemin de deux flèches a son raccourci.`]];
    if (!V4.some((x) => x[1])) return relLOG();
    return G._multiQuestion({
      titre: 'Propriétés d\'une relation lue sur un graphe', competence: 'Vérifier la réflexivité, la symétrie, l\'antisymétrie et la transitivité', sujet: `Le graphe représente une relation $\\mathcal{R}$ sur $\\{1, 2, 3, 4\\}$ : une flèche de $x$ vers $y$ signifie $x \\mathrel{\\mathcal{R}} y$. Une boucle rouge sur un point $x$ signifie $x \\mathrel{\\mathcal{R}} x$.\n\n${fig}`,
      propositions: V4.map(([t, v, p]) => ({ t, v, p })), indice: 'Traduis chaque propriété en flèches : boucles, flèches de retour, raccourcis.', indice2: r`Pour la transitivité, prends aussi le cas où l'on revient au départ : $x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} x$ obligent à avoir une boucle en $x$.`
    });
  };

  const LOG_BANQUE = [
    [r`$f(A \cup B) = f(A) \cup f(B)$`, true, r`Un élément de $A \cup B$ est dans $A$ ou dans $B$, donc son image est dans $f(A)$ ou dans $f(B)$. L'autre inclusion est immédiate.`],
    [r`$f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$`, true, r`$f(x) \in C \cap D$ équivaut à $f(x) \in C$ et $f(x) \in D$.`],
    [r`$A \subset f^{-1}(f(A))$`, true, r`Si $x \in A$, alors $f(x) \in f(A)$.`],
    [r`$f(A \cap B) \subset f(A) \cap f(B)$`, true, r`Si $x \in A \cap B$, alors $f(x)$ est dans $f(A)$ et dans $f(B)$.`],
    [r`$f(f^{-1}(C)) \subset C$`, true, r`Si $x \in f^{-1}(C)$, alors $f(x) \in C$ par définition.`],
    [r`$f^{-1}(F \setminus C) = E \setminus f^{-1}(C)$`, true, r`$f(x) \notin C$ équivaut à $x \notin f^{-1}(C)$.`],
    [r`$f(A \cap B) = f(A) \cap f(B)$`, false, r`Pour $f(x) = x^2$ sur $\mathbb{R}$, $A = \{-1\}$ et $B = \{1\}$ : $f(A \cap B) = \varnothing$, mais $f(A) \cap f(B) = \{1\}$.`],
    [r`$f^{-1}(f(A)) = A$`, false, r`Pour $f(x) = x^2$ sur $\mathbb{R}$ et $A = \{1\}$ : $f^{-1}(f(A)) = \{-1, 1\}$. C'est vrai si $f$ est injective.`],
    [r`$f(f^{-1}(C)) = C$`, false, r`Pour $f(x) = x^2$ de $\mathbb{R}$ dans $\mathbb{R}$ et $C = \{-1\}$ : $f(f^{-1}(C)) = \varnothing$. C'est vrai si $f$ est surjective.`],
    [r`$f(E \setminus A) = F \setminus f(A)$`, false, r`Pour $f$ constante et $A$ une partie de $E$ différente de $E$ et de $\varnothing$, $f(E \setminus A)$ et $f(A)$ sont le même singleton.`],
    [r`si $f(A) \subset f(B)$, alors $A \subset B$`, false, r`Pour $f(x) = x^2$ sur $\mathbb{R}$, $A = \{-1\}$ et $B = \{1\}$ : $f(A) = f(B)$, mais $A \not\subset B$.`]
  ];
  const ensLOG = () => juger({ titre: 'Images et opérations : juger des affirmations', competence: 'Connaître les règles sur les images directes et réciproques', sujet: r`$f : E \to F$ est une application quelconque. $A$ et $B$ sont des parties de $E$, $C$ et $D$ des parties de $F$. Une proposition est juste si elle est vraie pour **tout** choix de $f$, $A$, $B$, $C$ et $D$.`, indice: r`Teste avec $f(x) = x^2$ de $\mathbb{R}$ dans $\mathbb{R}$, $A = \{-1\}$ et $B = \{1\}$.`, indice2: r`L'image réciproque respecte toutes les opérations. L'image directe ne respecte que la réunion.` }, LOG_BANQUE);

  const cardLOG = () => {
    const [a, b, c] = pick([[2, 3, 5], [2, 3, 7], [3, 5, 7], [2, 5, 7], [4, 3, 5]]), N = pick([100, 120, 150, 200, 210, 300]), F = (d) => Math.floor(N / d), v = F(a) + F(b) + F(c) - F(a * b) - F(a * c) - F(b * c) + F(a * b * c);
    return exo({
      title: 'Compter une réunion de trois ensembles', skill: 'Utiliser la formule du crible', statement: r`**Combien d'entiers de $1$ à $${N}$ sont divisibles par $${a}$, par $${b}$ ou par $${c}$ ?**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Note $A$, $B$ et $C$ les ensembles des multiples de $${a}$, de $${b}$ et de $${c}$, et cherche le cardinal de $A \cup B \cup C$.`, hint2: r`On ajoute les trois cardinaux, on retranche ceux des trois intersections deux à deux, puis on ajoute celui de $A \cap B \cap C$.`,
      solution: r`Il y a $\left\lfloor \dfrac{${N}}{d} \right\rfloor$ multiples de $d$ entre $1$ et $${N}$. Les nombres $${a}$, $${b}$ et $${c}$ sont premiers entre eux deux à deux : être multiple de deux d'entre eux, c'est être multiple de leur produit.

• Un par un : $${F(a)} + ${F(b)} + ${F(c)} = ${F(a) + F(b) + F(c)}$.
• Deux à deux ($${a * b}$, $${a * c}$ et $${b * c}$) : $${F(a * b)} + ${F(a * c)} + ${F(b * c)} = ${F(a * b) + F(a * c) + F(b * c)}$.
• Les trois ($${a * b * c}$) : $${F(a * b * c)}$.

$${F(a) + F(b) + F(c)} - ${F(a * b) + F(a * c) + F(b * c)}${F(a * b * c) ? ` + ${F(a * b * c)}` : ''} = ${v}$.`
    });
  };

  const erreurLOG = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : raisonnement et ensembles', competence: 'Repérer un raisonnement incorrect' }, pick([
    () => ({
      intro: r`Soit $\mathcal{R}$ une relation symétrique et transitive sur un ensemble $E$. On veut démontrer que $\mathcal{R}$ est réflexive.`, lignes: [r`Soit $x \in E$. On choisit $y \in E$ tel que $x \mathrel{\mathcal{R}} y$.`, r`Par symétrie, $y \mathrel{\mathcal{R}} x$.`, r`Par transitivité, $x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} x$ donnent $x \mathrel{\mathcal{R}} x$.`], fausse: 1,
      indice: r`Peut-on toujours faire ce qui est annoncé au début ?`, indice2: r`Pense à une relation où un élément n'est en relation avec personne.`, pourquoi: r`Rien ne garantit qu'un tel $y$ existe : $x$ peut n'être en relation avec aucun élément.`, correction: r`L'énoncé est faux. La relation vide (aucun couple en relation) sur $E = \{1\}$ est symétrique et transitive, mais pas réflexive.`
    }),
    () => ({
      intro: r`Soit $f : E \to F$ et $A$, $B$ deux parties de $E$. On veut démontrer que $f(A) \cap f(B) \subset f(A \cap B)$.`, lignes: [r`Soit $y \in f(A) \cap f(B)$.`, r`$y \in f(A)$ : il existe $x \in A$ tel que $y = f(x)$.`, r`$y \in f(B)$, donc ce même $x$ est dans $B$.`, r`Ainsi $x \in A \cap B$ et $y = f(x) \in f(A \cap B)$.`], fausse: 3,
      indice: r`Traduis $y \in f(B)$ avec soin.`, indice2: r`Teste avec $f(x) = x^2$, $A = \{-1\}$ et $B = \{1\}$.`, pourquoi: r`$y \in f(B)$ donne un antécédent $x' \in B$, qui n'a aucune raison d'être égal à $x$.`, correction: r`L'inclusion est vraie si $f$ est injective : $f(x) = f(x')$ entraîne alors $x = x'$. Pour $f(x) = x^2$, $A = \{-1\}$ et $B = \{1\}$, elle est fausse.`
    }),
    () => {
      const p = pick([2, 3, 5]);
      return {
        intro: r`On veut démontrer que $${p}^n = 1$ pour tout $n \in \mathbb{N}$, par récurrence forte.`, lignes: [r`Initialisation : $${p}^0 = 1$.`, r`Soit $n \ge 0$. On suppose que $${p}^k = 1$ pour tout entier $k$ de $0$ à $n$.`, r`Par hypothèse, $${p}^n = 1$ et $${p}^{n-1} = 1$.`, r`Donc $${p}^{n+1} = \dfrac{${p}^n \times ${p}^n}{${p}^{n-1}} = \dfrac{1 \times 1}{1} = 1$.`], fausse: 3,
        indice: r`Suis le raisonnement pour passer de $n = 0$ à $n + 1 = 1$.`, indice2: r`Pour $n = 0$, que vaut $n - 1$ ?`, pourquoi: r`Pour $n = 0$, l'entier $n - 1 = -1$ n'est pas dans la liste $0, \dots, n$ : l'hypothèse de récurrence ne dit rien de $${p}^{-1}$, qui vaut $\dfrac{1}{${p}}$.`, correction: r`L'hérédité ne marche qu'à partir de $n = 1$. Il faudrait aussi vérifier le rang $1$, qui est faux : $${p}^1 = ${p}$.`.replace('^1 =', r`^{\,1} =`)
      };
    },
    () => {
      const a = rnd(2, 9);
      return {
        intro: r`On veut résoudre $\sqrt{x + ${a * a + a}} = x$ dans $\mathbb{R}$.`, lignes: [r`Si $x$ est solution, alors $x + ${a * a + a} = x^2$.`, r`Donc $x^2 - x - ${a * a + a} = 0$, c'est-à-dire $(x - ${a + 1})(x + ${a}) = 0$.`, r`Donc $x = ${a + 1}$ ou $x = -${a}$.`, r`L'équation a donc deux solutions : $${a + 1}$ et $-${a}$.`], fausse: 4,
        indice: r`Remplace $x$ par chaque valeur trouvée dans l'équation de départ.`, indice2: r`Élever au carré donne une implication, pas une équivalence.`, pourquoi: r`Les trois premières lignes montrent seulement que **si** $x$ est solution, alors $x$ vaut $${a + 1}$ ou $-${a}$. Or une racine carrée n'est pas négative : $-${a}$ ne convient pas.`, correction: r`Il manque la synthèse : $\sqrt{${a + 1} + ${a * a + a}} = ${a + 1}$ convient, mais $\sqrt{-${a} + ${a * a + a}} = ${a} \neq -${a}$. La seule solution est $${a + 1}$.`
      };
    },
    () => ({
      intro: r`On veut nier l'assertion « pour tout $\varepsilon > 0$, il existe $N \in \mathbb{N}$ tel que, pour tout $n \ge N$, $|u_n| \le \varepsilon$ ».`, lignes: [r`« Pour tout » devient « il existe » : on commence par « il existe $\varepsilon > 0$ ».`, r`« Il existe $N$ » devient « pour tout $N \in \mathbb{N}$ ».`, r`« Pour tout $n \ge N$ » devient « il existe $n < N$ ».`, r`« $|u_n| \le \varepsilon$ » devient « $|u_n| > \varepsilon$ ».`], fausse: 3,
      indice: r`Quelle partie de la phrase est un quantificateur, et quelle partie est l'ensemble où l'on choisit $n$ ?`, indice2: r`La négation de « tous les élèves de la classe ont réussi » est « un élève **de la classe** n'a pas réussi ».`, pourquoi: r`Seul le quantificateur change. L'ensemble $\{n \ge N\}$ dans lequel on choisit $n$ reste le même.`, correction: r`Il existe $\varepsilon > 0$ tel que, pour tout $N \in \mathbb{N}$, il existe $n \ge N$ avec $|u_n| > \varepsilon$.`
    })
  ])()));

  const ordreLOG = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : injectivité et intersection', sujet: r`Soit $f : E \to F$ **injective** et $A$, $B$ deux parties de $E$. On veut démontrer que $f(A) \cap f(B) \subset f(A \cap B)$.`,
      etapes: [r`Soit $y \in f(A) \cap f(B)$.`, r`Comme $y$ est dans $f(A)$ et dans $f(B)$, il existe $x \in A$ et $x' \in B$ tels que $y = f(x) = f(x')$.`, r`De $f(x) = f(x')$ et de l'injectivité de $f$, on déduit $x = x'$.`, r`Ce nombre $x$, égal à $x'$, est donc à la fois dans $A$ et dans $B$ : $x \in A \cap B$.`.replace('Ce nombre', 'Cet élément'), r`Ainsi $y = f(x)$ est l'image d'un élément de $A \cap B$ : $y \in f(A \cap B)$.`],
      retenir: r`Pour démontrer une inclusion, on prend un élément du premier ensemble et on montre qu'il est dans le second.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : diviseur premier par récurrence forte', sujet: r`On veut démontrer que tout entier $n \ge 2$ a un diviseur premier, par récurrence forte, en commençant par l'initialisation.`,
      etapes: [r`Le nombre $2$ est premier et se divise lui-même : la propriété est vraie au rang $2$.`, r`Soit $n \ge 2$. On suppose que tout entier $k$ de $2$ à $n$ a un diviseur premier.`, r`On étudie alors $n + 1$. S'il est premier, il est son propre diviseur premier.`, r`Sinon, $n + 1 = ab$ avec $a$ et $b$ entiers et $2 \le a \le n$.`, r`On applique l'hypothèse à cet entier $a$ : il a un diviseur premier $p$.`, r`Ce nombre $p$ divise $a$, donc il divise $ab = n + 1$ : la propriété est vraie au rang $n + 1$.`],
      retenir: r`La récurrence forte est utile ici, car on ne sait pas à l'avance quel entier $a$ on va rencontrer.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : classes égales ou disjointes', sujet: r`Soit $\mathcal{R}$ une relation d'équivalence sur $E$. On note $[x]$ la classe de $x$. On veut démontrer que si $[x]$ et $[y]$ ont un élément commun, alors $[x] = [y]$.`,
      etapes: [r`Soit $z$ un élément commun : $x \mathrel{\mathcal{R}} z$ et $y \mathrel{\mathcal{R}} z$.`, r`Par symétrie, la seconde relation donne $z \mathrel{\mathcal{R}} y$. Avec la première, la transitivité donne $x \mathrel{\mathcal{R}} y$.`, r`Soit alors $t \in [y]$, c'est-à-dire $y \mathrel{\mathcal{R}} t$. Avec $x \mathrel{\mathcal{R}} y$, on obtient $x \mathrel{\mathcal{R}} t$.`, r`On a donc $t \in [x]$, ce qui prouve $[y] \subset [x]$.`, r`En échangeant $x$ et $y$, on obtient l'autre inclusion, donc $[x] = [y]$.`],
      retenir: r`On relie d'abord $x$ et $y$ grâce à l'élément commun, puis on démontre une double inclusion.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : réciproque d\'une composée', sujet: r`Soient $f : E \to F$ et $g : F \to G$ deux bijections. On veut démontrer que $g \circ f$ est bijective et que $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.`,
      etapes: [r`Soit $z \in G$. On cherche les $x \in E$ tels que $g(f(x)) = z$.`, r`Comme $g$ est bijective, cette équation équivaut à $f(x) = g^{-1}(z)$.`, r`Comme $f$ est bijective, cette nouvelle équation équivaut à $x = f^{-1}(g^{-1}(z))$.`, r`L'équation de départ a donc une solution et une seule, pour tout $z \in G$ : $g \circ f$ est bijective.`, r`L'expression de cette solution unique donne la réciproque : $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.`],
      retenir: r`On défait d'abord la dernière application faite : l'ordre s'inverse.`
    })
  ])();

  const synthLOG = () => { // f(x) + k f(c - x) = px + q
    const k = pick([2, 3, -2, 4, -3]), c = rnd(1, 5), m = rnd(-4, 5, [0]), n = rnd(-5, 5), p = m - k * m, q = n + k * (m * c + n), K = k === 1 ? '' : k;
    if (!q || !p) return synthLOG();
    return exo({
      title: 'Analyse-synthèse : équation avec f(x) et f(c - x)', skill: 'Mener une analyse sur une équation fonctionnelle', statement: r`Une seule fonction $f : \mathbb{R} \to \mathbb{R}$ vérifie, pour tout réel $x$, $f(x) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(${c} - x) = ${lin([[p, 'x'], [q, '']])}$. Elle s'écrit $f(x) = mx + n$.

**Donner le couple $(m, n)$.**

*Écrire $(m ; n)$.*`,
      answer: `(${m} ; ${n})`, placeholder: '(m ; n)', hint1: r`L'égalité est vraie pour tout $x$ : on peut donc remplacer $x$ par $${c} - x$.`, hint2: r`On obtient un système de deux équations, d'inconnues $f(x)$ et $f(${c} - x)$.`,
      solution: r`**Analyse.** Au point $x$ : $f(x) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(${c} - x) = ${lin([[p, 'x'], [q, '']])}$.

Au point $${c} - x$ : $f(${c} - x) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(x) = ${lin([[p, `(${c} - x)`], [q, '']])} = ${lin([[-p, 'x'], [q + p * c, '']])}$.

On élimine $f(${c} - x)$ : première égalité moins $${par(k)}$ fois la seconde. Il reste $${1 - k * k}f(x) = ${lin([[p + k * p, 'x'], [q - k * (q + p * c), '']])}$, donc $f(x) = ${lin([[m, 'x'], [n, '']])}$.

**Synthèse.** On vérifie que cette fonction convient : $${lin([[m, 'x'], [n, '']])} ${k < 0 ? '-' : '+'} ${Math.abs(k)}\big(${lin([[-m, 'x'], [m * c + n, '']])}\big) = ${lin([[p, 'x'], [q, '']])}$. Le couple est $(${m}, ${n})$.`
    });
  };

  const timbreLOG = () => {
    const [a, b] = pick([[3, 5], [3, 7], [4, 5], [3, 8], [5, 6], [4, 7], [5, 7], [3, 10], [3, 11], [4, 9], [5, 8], [4, 11]]), N = (a - 1) * (b - 1), dec = (n) => { for (let y = 0; y * b <= n; y++) if ((n - y * b) % a === 0) return [(n - y * b) / a, y]; return null; };
    return exo({
      title: 'Récurrence avec plusieurs cas de départ', skill: 'Choisir le rang d\'initialisation d\'une récurrence', statement: r`On dispose de timbres à $${a}$ et à $${b}$ centimes, en quantité illimitée. On note $P(n)$ : « on peut obtenir exactement $n$ centimes ».

**Quel est le plus petit entier $N$ tel que $P(n)$ soit vraie pour tout $n \ge N$ ?**

*Donner un entier.*`,
      answer: String(N), placeholder: 'Un entier', hint1: r`Si $P(n)$ est vraie, alors $P(n + ${a})$ l'est aussi : il suffit d'ajouter un timbre à $${a}$ centimes.`, hint2: r`Cherche les $${a}$ premiers entiers **consécutifs** pour lesquels $P(n)$ est vraie.`,
      solution: r`**$${N - 1}$ centimes sont impossibles.** On retire $0, 1, 2, \dots$ timbres à $${b}$ centimes : ${Array.from({ length: Math.floor((N - 1) / b) + 1 }, (_, y) => `$${N - 1 - y * b}$`).join(', ')} ${N - 1 >= b ? 'ne sont pas des multiples' : 'n\'est pas un multiple'} de $${a}$.

**Cas de départ.** ${Array.from({ length: a }, (_, i) => { const d = dec(N + i); return r`$${N + i} = ${[d[0] ? r`${d[0]} \times ${a}` : '', d[1] ? r`${d[1]} \times ${b}` : ''].filter(Boolean).join(' + ')}$`; }).join(' ; ')}.

**Hérédité.** Si $P(n)$ est vraie, $P(n + ${a})$ l'est aussi. Avec $${a}$ entiers consécutifs au départ, on atteint tous les entiers suivants. Donc $N = ${N}$.`
    });
  };

  const ordreLOG4 = () => { // ordre d'une permutation
    const n = 7, c = pick([[3, 4], [2, 5], [2, 4], [3, 2, 2], [2, 3], [5], [4, 3], [6]]), e = G.shuffle([1, 2, 3, 4, 5, 6, 7]), f = Array(8).fill(0).map((_, i) => i); let i = 0; const cyc = [];
    for (const L of c) { const z = e.slice(i, i + L); z.forEach((x, j) => { f[x] = z[(j + 1) % L]; }); cyc.push(z); i += L; }
    const ppcm = c.reduce((a, b) => a * b / pgcd(a, b), 1), fix = e.slice(i).sort();
    return exo({
      title: 'Itérer une bijection jusqu\'à l\'identité', skill: 'Étudier les itérées d\'une bijection d\'un ensemble fini', statement: r`Une bijection $f$ de $\{1, 2, 3, 4, 5, 6, 7\}$ dans lui-même est donnée par ce tableau.

$\begin{array}{c|c:c:c:c:c:c:c} x & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ \hline f(x) & ${f.slice(1).join(' & ')} \end{array}$

**Quel est le plus petit entier $k \ge 1$ tel que $f^k = \mathrm{id}$ ?** (On note $f^k = f \circ f \circ \dots \circ f$, avec $k$ facteurs.)`,
      answer: String(ppcm), placeholder: 'Un entier', hint1: r`Pars d'un élément et applique $f$ plusieurs fois, jusqu'à revenir au départ. Recommence avec un élément non visité.`, hint2: r`$f^k(x) = x$ pour tous les éléments d'un cycle de longueur $L$ si et seulement si $k$ est un multiple de $L$.`,
      solution: r`On suit les éléments : ${cyc.map((z) => `$${z.concat(z[0]).join(r` \to `)}$ (cycle de longueur $${z.length}$)`).join(' ; ')}${fix.length ? ` ; ${fix.map((x) => `$${x}$`).join(', ')} ${fix.length > 1 ? 'sont fixes' : 'est fixe'}` : ''}.

Il faut que $k$ soit un multiple de chaque longueur. Le plus petit est ${cyc.length > 1 ? r`le PPCM de $${c.join('$, $')}$, c'est-à-dire $${ppcm}$` : r`la longueur du seul cycle, $${ppcm}$`}.`
    });
  };

  const surjLOG = () => {
    const n = rnd(4, 7), v = 3 ** n - 3 * 2 ** n + 3, mots = pick([[r`de façons de répartir $${n}$ élèves différents en trois ateliers numérotés, sans laisser d'atelier vide`], [r`de surjections d'un ensemble à $${n}$ éléments sur $\{1, 2, 3\}$`], [r`de mots de $${n}$ lettres, écrits seulement avec les lettres A, B et C, où chacune des trois lettres apparaît au moins une fois`]])[0];
    return exo({
      title: 'Compter des surjections sur trois éléments', skill: 'Compter par complémentaire et par la formule du crible', statement: r`**Combien y a-t-il ${mots} ?**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Compte d'abord toutes les applications d'un ensemble à $${n}$ éléments dans un ensemble à trois éléments, puis enlève celles qui oublient au moins un élément.`, hint2: r`Il y a $2^{${n}}$ applications qui oublient un élément donné. Celles qui en oublient deux sont comptées deux fois.`,
      solution: r`Il s'agit de compter les surjections d'un ensemble à $${n}$ éléments sur un ensemble à $3$ éléments.

• Applications en tout : $3^{${n}} = ${3 ** n}$.
• Applications qui oublient un élément donné : $2^{${n}} = ${2 ** n}$. Il y a $3$ choix pour cet élément.
• Applications qui oublient deux éléments donnés : une seule (elle est constante). Il y a $3$ choix, et elles ont été retranchées deux fois : on les rajoute une fois.

$${3 ** n} - 3 \times ${2 ** n} + 3 = ${v}$.`
    });
  };

  Object.assign(G, {
    'complement_L1-LOG'(tier) {
      return tire(tier, {
        1: [diagLOG, sommeLOG, implLOG],
        2: [diagLOG, relLOG, telescLOG, binomeLOG, implLOG, ensLOG],
        3: [relLOG, cardLOG, erreurLOG, ordreLOG, ensLOG],
        4: [synthLOG, timbreLOG, ordreLOG4, surjLOG, ordreLOG]
      });
    }
  });

  // ===================================================================== L1-CMP : complexes, polynômes, arithmétique
  const cxL = (a, b) => lin([[a, ''], [b, 'i']]); // a + bi
  const evalP = (P, x) => P.reduceRight((s, c) => s * x + c, 0); // P : coefficients par degrés croissants
  const mulP = (A, B) => { const R = Array(A.length + B.length - 1).fill(0); A.forEach((a, i) => B.forEach((b, j) => { R[i + j] += a * b; })); return R; };
  const polX = (P) => lin(P.map((c, i) => [c, i === 0 ? '' : i === 1 ? 'X' : `X^${i}`]).reverse());

  const quotCMP = () => {
    const c = rnd(1, 4), d = rnd(-4, 4, [0]), a = rnd(-6, 6, [0]), b = rnd(-6, 6, [0]), n = c * c + d * d, x = a * c + b * d, y = b * c - a * d;
    if (!x || !y) return quotCMP();
    return exo({
      title: 'Quotient de deux nombres complexes', skill: 'Mettre un quotient sous forme algébrique', statement: r`On écrit $\dfrac{${cxL(a, b)}}{${cxL(c, d)}} = x + iy$, avec $x$ et $y$ réels.

**Donner le couple $(x, y)$.**

*Écrire $(x ; y)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(x, n)} ; ${ft(y, n)})`, placeholder: 'Ex. : (1/2 ; -3)', hint1: 'Rends le dénominateur réel.', hint2: r`Multiplie le numérateur et le dénominateur par $${cxL(c, -d)}$, le conjugué du dénominateur.`,
      solution: r`On multiplie par le conjugué du dénominateur : $\dfrac{${cxL(a, b)}}{${cxL(c, d)}} = \dfrac{(${cxL(a, b)})(${cxL(c, -d)})}{${c}^2 + ${par(d)}^2} = \dfrac{${cxL(x, y)}}{${n}}$.

Donc $x = ${fr(x, n)}$ et $y = ${fr(y, n)}$.`
    });
  };

  const formeCMP = () => {
    const R = rnd(1, 5), [t, re, im, k, kl] = pick([[1, `${R === 1 ? '' : R}`, `${R === 1 ? '' : R}\\sqrt{3}`, '1/3', r`\dfrac{\pi}{3}`], [2, `-${R === 1 ? '' : R}`, `${R === 1 ? '' : R}\\sqrt{3}`, '2/3', r`\dfrac{2\pi}{3}`], [3, `${R === 1 ? '' : R}\\sqrt{3}`, `${R === 1 ? '' : R}`, '1/6', r`\dfrac{\pi}{6}`], [4, `-${R === 1 ? '' : R}\\sqrt{3}`, `${R === 1 ? '' : R}`, '5/6', r`\dfrac{5\pi}{6}`], [5, `${R === 1 ? '' : R}`, `-${R === 1 ? '' : R}\\sqrt{3}`, '-1/3', r`-\dfrac{\pi}{3}`], [6, `-${R === 1 ? '' : R}\\sqrt{3}`, `-${R === 1 ? '' : R}`, '-5/6', r`-\dfrac{5\pi}{6}`], [7, `-${R === 1 ? '' : R}`, `-${R === 1 ? '' : R}\\sqrt{3}`, '-2/3', r`-\dfrac{2\pi}{3}`]]);
    const seul = (s) => (s === '' ? '1' : s === '-' ? '-1' : s), neg = im.startsWith('-'), I = neg ? im.slice(1) : im, z = `${seul(re)} ${neg ? '-' : '+'} ${I}i`;
    const cs = { 1: [r`\frac{1}{2}`, r`\frac{\sqrt{3}}{2}`], 2: [r`-\frac{1}{2}`, r`\frac{\sqrt{3}}{2}`], 3: [r`\frac{\sqrt{3}}{2}`, r`\frac{1}{2}`], 4: [r`-\frac{\sqrt{3}}{2}`, r`\frac{1}{2}`], 5: [r`\frac{1}{2}`, r`-\frac{\sqrt{3}}{2}`], 6: [r`-\frac{\sqrt{3}}{2}`, r`-\frac{1}{2}`], 7: [r`-\frac{1}{2}`, r`-\frac{\sqrt{3}}{2}`] }[t];
    return exo({
      title: 'Module et argument', skill: 'Passer à la forme exponentielle', statement: r`On écrit $z = ${z}$ sous la forme $z = re^{ik\pi}$, avec $r > 0$ et $-1 < k \le 1$.

**Donner le couple $(r, k)$.**

*Écrire $(r ; k)$. Par exemple, $3e^{i\pi/4}$ se note $(3 ; 1/4)$.*`,
      answer: `(${2 * R} ; ${k})`, placeholder: 'Ex. : (3 ; 1/4)', hint1: 'Calcule d\'abord le module, puis mets-le en facteur.', hint2: r`Cherche ensuite l'angle dont le cosinus est $${cs[0]}$ et le sinus $${cs[1]}$. Les **deux** signes comptent.`,
      solution: r`$|z|^2 = ${R * R} + ${3 * R * R} = ${4 * R * R}$, donc $r = ${2 * R}$.

$z = ${2 * R}\left(${cs[0]} ${cs[1].startsWith('-') ? '-' : '+'} ${cs[1].replace('-', '')}i\right)$. L'angle dont le cosinus est $${cs[0]}$ et le sinus $${cs[1]}$ est $${kl}$.

Donc $z = ${2 * R}e^{i\theta}$ avec $\theta = ${kl}$, et le couple est $(${2 * R} ; ${k})$.`
    });
  };

  const planCMP = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), [t, x, y, e] = pick([['iz', -b, a, 'une rotation d\'un quart de tour, dans le sens direct, autour de $O$'], [r`\overline{z}`, a, -b, 'une symétrie par rapport à l\'axe des réels'], ['-iz', b, -a, 'une rotation d\'un quart de tour, dans le sens indirect, autour de $O$'], [r`-\overline{z}`, -a, b, 'une symétrie par rapport à l\'axe des imaginaires purs'], [r`i\overline{z}`, b, a, 'une symétrie par rapport à l\'axe des réels, puis une rotation d\'un quart de tour'], ['(1 + i)z', a - b, a + b, r`une rotation d'angle $\frac{\pi}{4}$ et un agrandissement de rapport $\sqrt{2}$`]]);
    const fig = repere({ x: [-4, 4], y: [-4, 4], ux: 32, uy: 32, titre: `Plan complexe. Le point M a pour abscisse ${String(a).replace('-', '−')} et pour ordonnée ${String(b).replace('-', '−')}.`, corps: (X, Y) => `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a)}" y2="${Y(b)}" stroke="${BLEU}" stroke-width="2"/>${point(X, Y, a, b)}<text x="${X(a) + 8}" y="${Y(b) - 7}" font-size="15" font-weight="700" fill="${ROUGE}">M</text>` });
    return exo({
      title: 'Transformer un point du plan complexe', skill: 'Associer une opération sur z à une transformation du plan', statement: `Le point $M$ de la figure a pour affixe $z$.\n\n${fig}\n\n**Quelles sont les coordonnées du point $M'$ d'affixe $${t}$ ?**\n\n*Écrire $(x ; y)$.*`,
      answer: `(${x} ; ${y})`, placeholder: '(x ; y)', hint1: r`Lis l'affixe de $M$, puis fais le calcul.`, hint2: t.includes('overline') ? r`$z = ${cxL(a, b)}$ et $\overline{z} = ${cxL(a, -b)}$.` : r`$z = ${cxL(a, b)}$ et $i^2 = -1$.`,
      solution: r`On lit $z = ${cxL(a, b)}$. Alors $${t} = ${cxL(x, y)}$, donc $M'$ a pour coordonnées $(${x} ; ${y})$.

Géométriquement, on passe de $M$ à $M'$ par ${e}. C'est un bon moyen de contrôler le résultat sur la figure.`
    });
  };

  const invCMP = () => {
    const n = pick([7, 11, 13, 17, 19, 10, 9, 14, 15, 20, 26]); let a; do a = rnd(3, n - 2); while (pgcd(a, n) !== 1);
    let x = 1; while ((a * x) % n !== 1) x++;
    return exo({
      title: 'Inverse modulo n', skill: 'Trouver l\'inverse d\'un entier modulo n', statement: r`**Quel est l'entier $x$ compris entre $1$ et $${n - 1}$ tel que $${a}x \equiv 1 \pmod{${n}}$ ?**`,
      answer: String(x), placeholder: 'Un entier', hint1: r`Un tel $x$ existe car $${a}$ et $${n}$ sont premiers entre eux.`, hint2: r`Cherche une relation de Bézout $${a}x + ${n}y = 1$ avec l'algorithme d'Euclide, ou teste les multiples de $${a}$.`,
      solution: r`$${a}$ et $${n}$ sont premiers entre eux : l'inverse existe et il est unique modulo $${n}$.

$${a} \times ${x} = ${a * x} = ${(a * x - 1) / n} \times ${n} + 1$, donc $${a} \times ${x} \equiv 1 \pmod{${n}}$ et $x = ${x}$.`
    });
  };

  const dioCMP = () => {
    const a = rnd(5, 17), b = rnd(5, 19); if (pgcd(a, b) !== 1 || a === b) return dioCMP();
    const c = rnd(2, 9); let x = 0; while ((c - a * x) % b !== 0) x++; const y = (c - a * x) / b; if (!y || !x) return dioCMP();
    return exo({
      title: 'Équation ax + by = c en entiers', skill: 'Résoudre une équation diophantienne', statement: r`On cherche les couples d'entiers relatifs $(x, y)$ tels que $${a}x + ${b}y = ${c}$.

**Donner la solution pour laquelle $0 \le x \le ${b - 1}$.**

*Écrire $(x ; y)$.*`,
      answer: `(${x} ; ${y})`, placeholder: '(x ; y)', hint1: r`Cherche d'abord $u$ et $v$ tels que $${a}u + ${b}v = 1$ avec l'algorithme d'Euclide.`, hint2: r`Multiplie par $${c}$, puis utilise la forme générale $(x_0 + ${b}k,\ y_0 - ${a}k)$ pour ramener $x$ entre $0$ et $${b - 1}$.`,
      solution: r`$${a}$ et $${b}$ sont premiers entre eux : l'équation a des solutions. Deux solutions ont des $x$ qui diffèrent d'un multiple de $${b}$ (théorème de Gauss) : une seule vérifie $0 \le x \le ${b - 1}$.

On trouve $x = ${x}$ et $y = ${y}$. **Contrôle.** $${a} \times ${x} + ${b} \times ${par(y)} = ${c}$.

Toutes les solutions sont $(${x} + ${b}k,\ ${y} - ${a}k)$, avec $k \in \mathbb{Z}$.`
    });
  };

  const viteCMP = () => {
    const a = pick([1, 1, 2]), b = rnd(-6, 6, [0]), c = rnd(-7, 7, [0]), d = rnd(-9, 9, [0]), s1 = [-b, a], s2 = [c, a], s3 = [-d, a], [q, n, D, sol, h] = pick([
      [r`\alpha^2 + \beta^2 + \gamma^2`, b * b - 2 * a * c, a * a, r`$\alpha^2 + \beta^2 + \gamma^2 = (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha)$`, r`Développe $(\alpha + \beta + \gamma)^2$.`],
      [r`\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}`, -c, d, r`$\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma} = \dfrac{\beta\gamma + \alpha\gamma + \alpha\beta}{\alpha\beta\gamma}$`, r`Réduis les trois fractions au même dénominateur.`]
    ]);
    return exo({
      title: 'Somme et produit des racines', skill: 'Utiliser les relations entre coefficients et racines', statement: r`On note $\alpha$, $\beta$ et $\gamma$ les trois racines complexes, comptées avec leur multiplicité, de $P = ${polX([d, c, b, a])}$.

**Sans chercher les racines, calculer $${q}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(n, D), placeholder: 'Ex. : -5/3', hint1: r`Écris $P = ${a === 1 ? '' : a}(X - \alpha)(X - \beta)(X - \gamma)$ et développe : tu obtiens $\alpha + \beta + \gamma$, $\alpha\beta + \beta\gamma + \gamma\alpha$ et $\alpha\beta\gamma$.`, hint2: h,
      solution: r`En comparant les coefficients : $\alpha + \beta + \gamma = ${fr(...s1)}$, $\ \alpha\beta + \beta\gamma + \gamma\alpha = ${fr(...s2)}$, $\ \alpha\beta\gamma = ${fr(...s3)}$.

${sol}, ce qui donne $${fr(n, D)}$.${n < 0 && q.includes('^2') ? ' Une somme de carrés strictement négative montre que les trois racines ne sont pas toutes réelles.' : ''}`
    });
  };

  const desCMP = () => {
    const p = rnd(-4, 5), q = rnd(-4, 5, [p]), A = rnd(-5, 5, [0]), B = rnd(-5, 5, [0]), a = A + B, b = -A * q - B * p, f = (t) => (t === 0 ? 'X' : `(${lin([[1, 'X'], [-t, '']])})`), g = (t) => lin([[1, 'X'], [-t, '']]);
    if (!a && !b) return desCMP();
    return exo({
      title: 'Éléments simples avec deux pôles simples', skill: 'Décomposer une fraction en éléments simples', statement: r`On écrit $\dfrac{${lin([[a, 'X'], [b, '']])}}{${p === 0 || q !== 0 ? f(p) + f(q) : f(q) + f(p)}} = \dfrac{a}{${g(p)}} + \dfrac{b}{${g(q)}}$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${A} ; ${B})`, placeholder: '(a ; b)', hint1: r`Pour obtenir $a$, multiplie l'égalité par $${g(p)}$, puis remplace $X$ par une valeur bien choisie.`, hint2: r`$a$ s'obtient avec $X = ${p}$, et $b$ avec $X = ${q}$ : on remplace dans ce qui reste de la fraction.`,
      solution: r`On multiplie par $${g(p)}$ et on remplace $X$ par $${p}$ : $a = \dfrac{${a * p + b}}{${p - q}} = ${A}$.

On multiplie par $${g(q)}$ et on remplace $X$ par $${q}$ : $b = \dfrac{${a * q + b}}{${q - p}} = ${B}$.

**Contrôle.** Le coefficient de $X$ au numérateur est $a + b = ${a}$.`
    });
  };

  const racnCMP = () => {
    const n = pick([3, 4, 5, 6]), m = pick([1, 2, 3]), [t, kl, k] = pick([[r`-${m ** n}`, r`\pi`, [1, 1]], [r`${m ** n === 1 ? '' : m ** n}i`, r`\dfrac{\pi}{2}`, [1, 2]], [r`-${m ** n === 1 ? '' : m ** n}i`, r`-\dfrac{\pi}{2}`, [-1, 2]]]), S = [];
    for (let j = 0; j < 2 * n; j++) { const x = red(k[0] + 2 * j * k[1], n * k[1]), v = x[0] / x[1]; if (v > 0 && v < 2) S.push(x); }
    if (m ** n > 300) return racnCMP();
    const z = S[0], grand = rnd(0, 1), w = grand ? S[S.length - 1] : z;
    if (S.length !== n) return racnCMP();
    return exo({
      title: 'Solution d\'une équation zⁿ = a', skill: 'Trouver les racines n-ièmes d\'un nombre complexe', statement: r`On résout $z^{${n}} = ${t}$ dans $\mathbb{C}$. On écrit les solutions sous la forme $re^{ik\pi}$, avec $r > 0$ et $0 < k < 2$.

**Donner le couple $(r, k)$ de la solution dont l'argument est le plus ${grand ? 'grand' : 'petit'}.**

*Écrire $(r ; k)$, par exemple $(3 ; 7/4)$ pour $3e^{7i\pi/4}$.*`,
      answer: `(${m} ; ${ft(...w)})`, placeholder: 'Ex. : (3 ; 7/4)', hint1: r`Écris le second membre sous forme exponentielle.`, hint2: r`$r^{${n}} = ${m ** n}$ et $${n}k\pi = ${kl} + 2j\pi$, avec $j$ entier : on trouve $${n}$ solutions.`,
      solution: r`$${t} = ${m ** n === 1 ? '' : m ** n}e^{i\theta}$ avec $\theta = ${kl}$. On cherche $z = re^{ik\pi}$ : $r^{${n}} = ${m ** n}$, donc $r = ${m}$, et $k = \dfrac{1}{${n}}\left(${fr(...k)} + 2j\right)$ avec $j \in \mathbb{Z}$.

Les valeurs de $k$ dans $]0 ; 2[$ sont ${S.map((x) => `$${fr(...x)}$`).join(', ')}. La plus ${grand ? 'grande' : 'petite'} est $${fr(...w)}$ : le couple est $(${m} ; ${ft(...w)})$.`
    });
  };

  const linearCMP = () => {
    const [f, e, w, d] = pick([
      [r`\cos^3 x`, r`a\cos(3x) + b\cos x`, ['1/4', '3/4'], r`$\cos^3 x = \dfrac{(e^{ix} + e^{-ix})^3}{8} = \dfrac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8} = \dfrac{2\cos(3x) + 6\cos x}{8}$`],
      [r`\sin^3 x`, r`a\sin(3x) + b\sin x`, ['-1/4', '3/4'], r`$\sin^3 x = \dfrac{(e^{ix} - e^{-ix})^3}{(2i)^3} = \dfrac{e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}}{-8i} = \dfrac{2i\sin(3x) - 6i\sin x}{-8i}$`],
      [r`\cos^4 x`, r`a\cos(4x) + b\cos(2x) + \dfrac{3}{8}`, ['1/8', '1/2'], r`$\cos^4 x = \dfrac{(e^{ix} + e^{-ix})^4}{16} = \dfrac{2\cos(4x) + 8\cos(2x) + 6}{16}$`],
      [r`\sin^4 x`, r`a\cos(4x) + b\cos(2x) + \dfrac{3}{8}`, ['1/8', '-1/2'], r`$\sin^4 x = \dfrac{(e^{ix} - e^{-ix})^4}{(2i)^4} = \dfrac{2\cos(4x) - 8\cos(2x) + 6}{16}$`],
      [r`\cos^5 x`, r`a\cos(5x) + b\cos(3x) + \dfrac{5}{8}\cos x`, ['1/16', '5/16'], r`$\cos^5 x = \dfrac{(e^{ix} + e^{-ix})^5}{32} = \dfrac{2\cos(5x) + 10\cos(3x) + 20\cos x}{32}$`],
      [r`\sin^5 x`, r`a\sin(5x) + b\sin(3x) + \dfrac{5}{8}\sin x`, ['1/16', '-5/16'], r`$\sin^5 x = \dfrac{(e^{ix} - e^{-ix})^5}{(2i)^5} = \dfrac{2i\sin(5x) - 10i\sin(3x) + 20i\sin x}{32i}$`],
      [r`\cos^2 x \sin x`, r`a\sin(3x) + b\sin x`, ['1/4', '1/4'], r`$\cos^2 x \sin x = \dfrac{(e^{2ix} + 2 + e^{-2ix})(e^{ix} - e^{-ix})}{8i} = \dfrac{e^{3ix} + e^{ix} - e^{-ix} - e^{-3ix}}{8i} = \dfrac{2i\sin(3x) + 2i\sin x}{8i}$`],
      [r`\sin^2 x \cos x`, r`a\cos(3x) + b\cos x`, ['-1/4', '1/4'], r`$\sin^2 x \cos x = \dfrac{(e^{2ix} - 2 + e^{-2ix})(e^{ix} + e^{-ix})}{-8} = \dfrac{e^{3ix} - e^{ix} - e^{-ix} + e^{-3ix}}{-8} = \dfrac{2\cos(3x) - 2\cos x}{-8}$`]
    ]), m = pick([1, 1, 2, 4, 8, 16, 32]), M = m === 1 ? '' : m, W = w.map((s) => { const [p, q] = s.split('/').map(Number); return ft(m * p, q); }), cte = (s) => s.replace(/\\dfrac\{(\d)\}\{8\}/, (z, p) => fr(m * p, 8).replace(/\\frac/, '\\dfrac')).replace(/\+ 1\\/, '+ \\');
    return exo({
      title: 'Linéariser une puissance', skill: 'Linéariser avec les formules d\'Euler', statement: r`Pour tout réel $x$, $${M}${f} = ${cte(e)}$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$, avec des entiers ou des fractions.*`,
      answer: `(${W[0]} ; ${W[1]})`, placeholder: 'Ex. : (1/2 ; -3/4)', hint1: r`Remplace $\cos x$ et $\sin x$ par les formules d'Euler, puis développe avec le binôme.`, hint2: r`$\cos x = \dfrac{e^{ix} + e^{-ix}}{2}$ et $\sin x = \dfrac{e^{ix} - e^{-ix}}{2i}$. Regroupe ensuite $e^{inx}$ et $e^{-inx}$.`,
      solution: r`${d}.

On obtient $(a ; b) = (${w[0]} ; ${w[1]})$ pour $${f}$${m === 1 ? '' : r`, puis $(${W[0]} ; ${W[1]})$ après multiplication par $${m}$`}.

**Contrôle.** On peut tester l'égalité pour $x = 0$ ou $x = \dfrac{\pi}{2}$.`
    });
  };

  const resteCMP = () => {
    const [p, q] = pick([[1, -1], [1, 2], [2, -1], [0, 1], [0, 2], [1, -2], [2, 3], [0, -1]]), n = p === 0 || Math.abs(p * q) < 2 ? rnd(8, 60) : rnd(5, q === 3 ? 6 : 9), P = q ** n, Q = p ** n, u = (P - Q) / (q - p), v = Q - u * p;
    const S = [p + q, p * q], D = lin([[1, 'X^2'], [-S[0], 'X'], [S[1], '']]);
    if (Math.abs(P) > 5000) return resteCMP();
    return exo({
      title: 'Reste de la division de Xⁿ', skill: 'Trouver un reste sans faire la division', statement: r`Le reste de la division euclidienne de $X^{${n}}$ par $${D}$ s'écrit $aX + b$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${u} ; ${v})`, placeholder: '(a ; b)', hint1: r`Écris la division : $X^{${n}} = (${D})Q(X) + aX + b$. On ne calcule pas $Q$.`, hint2: r`Remplace $X$ par les deux racines du diviseur, $${p}$ et $${q}$.`,
      solution: r`$${D}$ a pour racines $${p}$ et $${q}$. On remplace $X$ par ces racines dans $X^{${n}} = (${D})Q(X) + aX + b$ :

• $X = ${p}$ : $${Q} = ${lin([[p, 'a'], [1, 'b']])}$ ;
• $X = ${q}$ : $${P} = ${lin([[q, 'a'], [1, 'b']])}$.

En soustrayant, $${q - p === 1 ? '' : q - p === -1 ? '-' : q - p}a = ${P - Q}$, donc $a = ${u}$, puis $b = ${v}$.`
    });
  };

  const bezCMP = () => {
    const a = rnd(-3, 3), s = rnd(-4, 4), k = rnd(-5, 5, [0]), Q = [k - a * s, s - a, 1]; // Q = (X - a)(X + s) + k
    const u = [-1, k], v = [-s, k], A = lin([[1, 'X'], [-a, '']]);
    if (k === 1 && s === 0) return bezCMP();
    return exo({
      title: 'Relation de Bézout entre deux polynômes', skill: 'Écrire une relation de Bézout', statement: r`Les polynômes $A = ${A}$ et $B = ${polX(Q)}$ sont premiers entre eux. Il existe un seul triplet de réels $(u, v, w)$ tel que $(uX + v)A + wB = 1$.

**Donner le couple $(u, v)$.**

*Écrire $(u ; v)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(...u)} ; ${ft(...v)})`, placeholder: 'Ex. : (-1/3 ; 2/3)', hint1: r`Fais la division euclidienne de $B$ par $A$.`, hint2: r`Le reste est la constante $B(${a}) = ${evalP(Q, a)}$. Divise l'égalité par cette constante.`,
      solution: r`La division euclidienne donne $B = A \times (${lin([[1, 'X'], [s, '']])}) ${pm(k)}$.

Donc $B - (${lin([[1, 'X'], [s, '']])})A = ${k}$. On divise par $${k}$ : $w = ${fr(1, k)}$ et $uX + v = ${k === -1 ? '' : k === 1 ? '-' : `${fr(-1, k)}`}${k === -1 ? lin([[1, 'X'], [s, '']]) : `(${lin([[1, 'X'], [s, '']])})`}$.

Ainsi $u = ${fr(...u)}$ et $v = ${fr(...v)}$.`
    });
  };

  const CMP_BANQUE = [
    [r`Si $P \in \mathbb{R}[X]$ a pour racine $2 + i$, alors $2 - i$ est aussi une racine de $P$.`, true, r`Les coefficients sont réels : $P(\overline{z}) = \overline{P(z)}$.`],
    [r`Tout polynôme de $\mathbb{R}[X]$ de degré impair a une racine réelle.`, true, r`Ses limites en $-\infty$ et $+\infty$ sont infinies et de signes contraires : le théorème des valeurs intermédiaires s'applique.`],
    [r`Un polynôme non nul de degré $n$ a au plus $n$ racines distinctes.`, true, r`Chaque racine $a$ donne un facteur $X - a$, et le produit de ces facteurs divise $P$.`],
    [r`Si $P$ n'est pas le polynôme nul, $a$ est racine multiple de $P$ si et seulement si $P(a) = P'(a) = 0$.`, true, r`C'est le lien entre multiplicité et dérivées.`],
    [r`Pour tout $z \in \mathbb{C}$, $|z|^2 = z\overline{z}$.`, true, r`Si $z = a + ib$, alors $z\overline{z} = a^2 + b^2$.`],
    [r`$X^4 + 1$ n'est pas irréductible dans $\mathbb{R}[X]$.`, true, r`$X^4 + 1 = (X^2 + \sqrt{2}X + 1)(X^2 - \sqrt{2}X + 1)$.`],
    [r`Un polynôme de $\mathbb{R}[X]$ sans racine réelle est irréductible dans $\mathbb{R}[X]$.`, false, r`$(X^2 + 1)^2$ n'a pas de racine réelle, mais il est le produit de deux facteurs de degré $2$.`],
    [r`Pour tout $z \in \mathbb{C}$, $|z|^2 = z^2$.`, false, r`Pour $z = i$ : $|i|^2 = 1$ et $i^2 = -1$.`],
    [r`Si $P \in \mathbb{C}[X]$ a pour racine $i$, alors $-i$ est aussi une racine de $P$.`, false, r`$P = X - i$ n'a que la racine $i$. La propriété demande des coefficients réels.`],
    [r`Si $P'(a) = 0$, alors $a$ est une racine multiple de $P$.`, false, r`Il faut aussi $P(a) = 0$. Pour $P = X^2 + 1$ et $a = 0$ : $P'(0) = 0$, mais $P(0) = 1$.`],
    [r`Pour tous $z, z' \in \mathbb{C}$, $|z + z'| = |z| + |z'|$.`, false, r`Pour $z = 1$ et $z' = -1$, on obtient $0$ et $2$.`],
    [r`$\deg(P + Q) = \max(\deg P, \deg Q)$ pour tous polynômes $P$ et $Q$.`, false, r`Pour $P = X$ et $Q = 1 - X$, la somme est la constante $1$.`],
    [r`Si $a$ divise $bc$, alors $a$ divise $b$ ou $a$ divise $c$, pour tous entiers $a$, $b$, $c$ non nuls.`, false, r`$6$ divise $4 \times 9$, mais ne divise ni $4$ ni $9$. Il faut par exemple que $a$ soit premier.`]
  ];
  const jugerCMP = () => juger({ titre: 'Complexes et polynômes : juger des affirmations', competence: 'Connaître les propriétés des complexes et des polynômes', sujet: r`Pour chaque affirmation, on demande si elle est vraie.`, indice: r`Teste avec des exemples simples : $z = i$, $P = X - i$, $P = (X^2 + 1)^2$.`, indice2: r`Vérifie toujours où sont les coefficients : dans $\mathbb{R}$ ou dans $\mathbb{C}$ ?` }, CMP_BANQUE);

  const erreurCMP = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : complexes et polynômes', competence: 'Repérer un raisonnement incorrect' }, pick([
    () => {
      const a = rnd(1, 9), A = a === 1 ? '' : a;
      return {
        intro: r`On cherche un argument de $z = -${a} - ${A}i$.`, lignes: [r`$|z| = \sqrt{${a * a} + ${a * a}} = ${A}\sqrt{2}$.`, r`Si $\theta$ est un argument de $z$, alors $\tan\theta = \dfrac{-${a}}{-${a}} = 1$.`, r`Comme $\arctan(1) = \dfrac{\pi}{4}$, un argument de $z$ est $\dfrac{\pi}{4}$.`], fausse: 3,
        indice: r`Place $z$ dans le plan complexe.`, indice2: r`Deux angles qui diffèrent de $\pi$ ont la même tangente.`, pourquoi: r`$z$ est dans le quart de plan où les deux coordonnées sont négatives, alors que $e^{i\pi/4}$ a des coordonnées positives. La tangente ne distingue pas $\theta$ et $\theta + \pi$.`, correction: r`$\cos\theta = \sin\theta = -\dfrac{\sqrt{2}}{2}$, donc un argument est $-\dfrac{3\pi}{4}$.`
      };
    },
    () => {
      const a = rnd(2, 6);
      return {
        intro: r`On veut résoudre $z^3 = ${a ** 3}$ dans $\mathbb{C}$.`, lignes: [r`$z^3 = ${a ** 3}$ équivaut à $z^3 - ${a}^3 = 0$.`, r`On factorise : $(z - ${a})(z^2 + ${a}z + ${a * a}) = 0$.`, r`Le discriminant de $z^2 + ${a}z + ${a * a}$ est $${a * a} - ${4 * a * a} = -${3 * a * a} < 0$ : ce trinôme n'a pas de racine.`, r`La seule solution est $z = ${a}$.`], fausse: 3,
        indice: r`Dans quel ensemble résout-on l'équation ?`, indice2: r`Combien de racines cubiques un nombre complexe non nul a-t-il ?`, pourquoi: r`Un discriminant négatif exclut les racines **réelles**. Dans $\mathbb{C}$, le trinôme a deux racines conjuguées.`, correction: r`Les trois solutions sont $${a}$, $${a}e^{2i\pi/3}$ et $${a}e^{-2i\pi/3}$.`
      };
    },
    () => {
      const p = rnd(1, 5), q = rnd(1, 5);
      return {
        intro: r`Soit $P \in \mathbb{C}[X]$ de degré $3$ tel que $P(${p}) = 0$ et $P(${q === 1 ? '' : q}i) = 0$. On cherche toutes ses racines.`, lignes: [r`$P$ est de degré $3$ : il a trois racines dans $\mathbb{C}$, comptées avec leur multiplicité.`, r`$${q === 1 ? '' : q}i$ est racine de $P$, donc son conjugué $-${q === 1 ? '' : q}i$ aussi.`, r`Les racines de $P$ sont donc $${p}$, $${q === 1 ? '' : q}i$ et $-${q === 1 ? '' : q}i$.`], fausse: 2,
        indice: r`Quelle hypothèse faut-il sur les coefficients de $P$ ?`, indice2: r`Teste avec $P = (X - ${p})^2(X - ${q === 1 ? '' : q}i)$.`, pourquoi: r`La propriété des racines conjuguées demande des coefficients **réels**. Ici, $P$ est dans $\mathbb{C}[X]$.`, correction: r`On ne peut pas trouver la troisième racine : $(X - ${p})^2(X - ${q === 1 ? '' : q}i)$ vérifie toutes les hypothèses et n'a pas $-${q === 1 ? '' : q}i$ pour racine.`
      };
    },
    () => {
      const [a, b, c] = pick([[4, 6, 10], [6, 10, 4], [6, 4, 8], [4, 10, 6]]), g = pgcd(a, c), k = c / g;
      return {
        intro: r`On veut résoudre $${a}x \equiv ${a * b % c} \pmod{${c}}$ dans $\mathbb{Z}$, en remarquant que $${a} \times ${b % c} \equiv ${a * b % c} \pmod{${c}}$.`, lignes: [r`L'équation équivaut à $${a}x \equiv ${a} \times ${b % c} \pmod{${c}}$.`, r`On simplifie par $${a}$ : $x \equiv ${b % c} \pmod{${c}}$.`, r`Les solutions sont donc les entiers $${b % c} + ${c}k$, avec $k \in \mathbb{Z}$.`], fausse: 2,
        indice: r`A-t-on toujours le droit de simplifier une congruence ?`, indice2: r`Calcule $\text{pgcd}(${a}, ${c})$.`, pourquoi: r`On ne peut simplifier par $${a}$ que s'il est premier avec $${c}$. Ici, $\text{pgcd}(${a}, ${c}) = ${g}$.`, correction: r`$${c}$ divise $${a}(x - ${b % c})$ équivaut à : $${k}$ divise $${a / g === 1 ? '' : a / g}(x - ${b % c})$, donc à $x \equiv ${b % c % k} \pmod{${k}}$. Il y a plus de solutions : par exemple, $${b % c + k}$ convient.`
      };
    }
  ])()));

  const ordreCMP = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : racines conjuguées', sujet: r`Soit $P = a_nX^n + \dots + a_1X + a_0$ un polynôme à coefficients **réels**. On veut démontrer que si $z$ est racine de $P$, alors $\overline{z}$ aussi.`,
      etapes: [r`Comme $z$ est racine de $P$, on a $a_nz^n + \dots + a_1z + a_0 = 0$.`, r`On prend le conjugué des deux membres : $\overline{a_nz^n + \dots + a_1z + a_0} = 0$.`, r`Le conjugué d'une somme est la somme des conjugués, et de même pour un produit. On obtient $\overline{a_n}\,\overline{z}^{\,n} + \dots + \overline{a_1}\,\overline{z} + \overline{a_0} = 0$.`, r`Dans cette égalité, on peut remplacer chaque $\overline{a_k}$ par $a_k$, car les coefficients sont réels.`, r`L'égalité devient $P(\overline{z}) = 0$ : $\overline{z}$ est racine de $P$.`],
      retenir: r`Les coefficients réels servent à une seule étape, mais elle est indispensable : $X - i$ a pour racine $i$, et pas $-i$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : racine et facteur X - a', sujet: r`Soit $P$ un polynôme et $a$ un nombre complexe tel que $P(a) = 0$. On veut démontrer que $X - a$ divise $P$.`,
      etapes: [r`On écrit la division euclidienne de $P$ par $X - a$ : $P = (X - a)Q + R$, avec $\deg R < 1$.`, r`La condition sur le degré montre que ce reste $R$ est une constante $c$.`, r`On remplace $X$ par $a$ dans $P = (X - a)Q + c$ : on obtient $P(a) = 0 \times Q(a) + c$.`, r`Ainsi $c = P(a)$. Or $P(a) = 0$ par hypothèse, donc $c = 0$.`, r`Le reste est nul : $P = (X - a)Q$.`],
      retenir: r`La division euclidienne donne même plus : le reste de la division de $P$ par $X - a$ est toujours $P(a)$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : somme des racines de l\'unité', sujet: r`Soit $n \ge 2$ et $\omega = e^{2i\pi/n}$. On veut démontrer que la somme $S = 1 + \omega + \omega^2 + \dots + \omega^{n-1}$ est nulle.`,
      etapes: [r`Comme $n \ge 2$, l'angle $\dfrac{2\pi}{n}$ n'est pas un multiple de $2\pi$ : $\omega \neq 1$.`, r`On peut donc appliquer la formule de la somme géométrique : $S = \dfrac{1 - \omega^n}{1 - \omega}$.`, r`On calcule la puissance qui apparaît au numérateur : $\omega^n = e^{2i\pi} = 1$.`, r`Le numérateur est donc nul, d'où $S = 0$.`],
      retenir: r`Il faut vérifier $\omega \neq 1$ **avant** d'utiliser la formule.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : théorème de Gauss', sujet: r`Soient $a$, $b$ et $c$ des entiers non nuls. On suppose que $a$ divise $bc$ et que $a$ et $b$ sont premiers entre eux. On veut démontrer que $a$ divise $c$.`,
      etapes: [r`D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$.`, r`On multiplie cette égalité par $c$ : $acu + bcv = c$.`, r`Dans cette somme, $a$ divise le premier terme $acu$. Il divise aussi le second, car $a$ divise $bc$.`, r`$a$ divise donc la somme de ces deux termes, c'est-à-dire $c$.`],
      retenir: r`Multiplier la relation de Bézout par $c$ est le geste à retenir. La même preuve marche pour les polynômes.`
    })
  ])();

  const lagCMP = () => {
    const c = rnd(-3, 3, [0]), b = rnd(-5, 5), a = rnd(-6, 6), X3 = pick([[0, 1, 2], [-1, 0, 1], [0, 1, -1], [-1, 0, 2], [0, 1, 3], [-1, 1, 2]]).sort((u, v) => u - v), P = [a, b, c], Y = X3.map((x) => evalP(P, x)), L = X3.map((x, i) => { const o = X3.filter((z) => z !== x); return r`${o.map((z) => (z === 0 ? 'x' : `(${lin([[1, 'x'], [-z, '']])})`)).sort((u, v) => u.length - v.length).join('')}`; });
    return exo({
      title: 'Polynôme passant par trois points', skill: 'Construire un polynôme d\'interpolation', answerType: 'developpement', statement: r`**Quel est le polynôme $P$, de degré inférieur ou égal à $2$, tel que ${X3.map((x, i) => `$P(${x}) = ${Y[i]}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')} ?**

*Écrire $P(x)$ sous forme développée, avec la lettre $x$.*`,
      answer: lin([[c, 'x^2'], [b, 'x'], [a, '']]), placeholder: 'Ex. : 2x^2 - x + 3', hint1: r`Deux méthodes : écrire $P(x) = \alpha + \beta x + \gamma x^2$ et résoudre un système, ou utiliser les polynômes de Lagrange.`, hint2: X3.includes(0) ? r`$P(0) = ${evalP(P, 0)}$ donne tout de suite $\alpha$.` : r`Calcule $P(1) - P(-1)$ : il ne reste que $2\beta$.`,
      solution: r`On pose $P(x) = \alpha + \beta x + \gamma x^2$. Les trois conditions s'écrivent : ${X3.map((x, i) => `$${lin([[1, r`\alpha`], [x, r`\beta`], [x * x, r`\gamma`]])} = ${Y[i]}$`).join(' ; ')}.

La résolution donne $\alpha = ${a}$, $\beta = ${b}$ et $\gamma = ${c}$, donc $P(x) = ${lin([[c, 'x^2'], [b, 'x'], [a, '']])}$.

**Unicité.** La différence de deux solutions serait de degré au plus $2$ et aurait trois racines : elle est nulle.

**Avec Lagrange.** Le polynôme associé à la valeur $${X3[0]}$ est proportionnel à $${L[0]}$, qui s'annule aux deux autres points.`
    });
  };

  const doubleCMP = () => {
    const a = rnd(1, 5), s = pick([1, -1]), p = 3 * a * a, m = 2 * a ** 3;
    return exo({
      title: 'Paramètre et racine double', skill: 'Trouver un paramètre qui crée une racine double', statement: r`Pour quelles valeurs du réel $m$ le polynôme $P = X^3 - ${p}X + m$ a-t-il une racine double ?

**Donner la valeur ${s > 0 ? 'positive' : 'négative'} de $m$.**`,
      answer: String(s * m), placeholder: 'Un entier', hint1: r`Une racine double $\alpha$ vérifie $P(\alpha) = 0$ et $P'(\alpha) = 0$. L'une de ces équations ne contient pas $m$.`, hint2: r`$P' = 3X^2 - ${p}$ : trouve d'abord $\alpha$, puis calcule $m = ${p}\alpha - \alpha^3$.`,
      solution: r`$\alpha$ est racine double si $P(\alpha) = P'(\alpha) = 0$. $P'(\alpha) = 3\alpha^2 - ${p} = 0$ donne $\alpha = ${a}$ ou $\alpha = -${a}$.

$P(\alpha) = 0$ donne $m = ${p}\alpha - \alpha^3$ :
• pour $\alpha = ${a}$ : $m = ${p * a} - ${a ** 3} = ${m}$ ;
• pour $\alpha = -${a}$ : $m = -${m}$.

La valeur demandée est $${s * m}$. **Contrôle.** $P''(\alpha) = 6\alpha \neq 0$ : la racine est bien double, et pas triple. On a $P = (X ${s > 0 ? '-' : '+'} ${a})^2(X ${s > 0 ? '+' : '-'} ${2 * a})$.`
    });
  };

  const prodCMP = () => {
    const n = rnd(3, 9), a = pick([2, 3, -1, -2, 2, 3]), un = rnd(0, 1), t = a ** n - 1, v = un ? t / (a - 1) : t;
    if (Math.abs(v) > 20000 || !v) return prodCMP();
    return exo({
      title: 'Produit sur les racines de l\'unité', skill: 'Reconnaître la factorisation de Xⁿ - 1', statement: r`On pose $\omega = e^{2i\pi/${n}}$.

**Calculer $\displaystyle\prod_{k=${un}}^{${n - 1}} \left(${a} - \omega^k\right)$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Quelles sont les racines du polynôme $X^{${n}} - 1$ ?`, hint2: r`$X^{${n}} - 1 = \displaystyle\prod_{k=0}^{${n - 1}} (X - \omega^k)$. On remplace $X$ par $${a}$.${un ? ' Attention : ici, le facteur $k = 0$ manque.' : ''}`,
      solution: r`Les nombres $\omega^k$, pour $k$ de $0$ à $${n - 1}$, sont les $${n}$ racines de $X^{${n}} - 1$, qui est unitaire. Donc $X^{${n}} - 1 = \displaystyle\prod_{k=0}^{${n - 1}} (X - \omega^k)$.

Pour $X = ${a}$ : $\displaystyle\prod_{k=0}^{${n - 1}} (${a} - \omega^k) = ${par(a)}^{${n}} - 1 = ${t}$.${un ? r`

Le facteur $k = 0$ vaut $${a} - 1 = ${a - 1}$. En divisant, on trouve $\dfrac{${t}}{${a - 1}} = ${v}$.` : ''}`
    });
  };

  const chinCMP = () => {
    const [p, q, s] = pick([[3, 5, 7], [4, 5, 7], [3, 4, 5], [5, 6, 7], [3, 7, 8], [2, 5, 9]]), a = rnd(0, p - 1), b = rnd(1, q - 1), c = rnd(1, s - 1); let x = 0; while (x % p !== a || x % q !== b || x % s !== c) x++;
    if (x < 10) return chinCMP();
    let y = 0; while (y % p !== a || y % q !== b) y++;
    return exo({
      title: 'Système de congruences', skill: 'Utiliser le lemme chinois', statement: r`Un entier $x$ vérifie $x \equiv ${a} \pmod{${p}}$, $\ x \equiv ${b} \pmod{${q}}$ et $\ x \equiv ${c} \pmod{${s}}$.

**Quelle est la plus petite valeur positive de $x$ ?**`,
      answer: String(x), placeholder: 'Un entier', hint1: r`Résous d'abord les deux premières congruences : on obtient une seule congruence modulo $${p * q}$.`, hint2: r`Les deux premières donnent $x \equiv ${y} \pmod{${p * q}}$. Écris $x = ${y ? `${y} + ` : ''}${p * q}k$ et cherche $k$ avec la troisième.`,
      solution: r`$${p}$, $${q}$ et $${s}$ sont premiers entre eux deux à deux : d'après le lemme chinois, il y a une seule solution modulo $${p} \times ${q} \times ${s} = ${p * q * s}$.

• Les deux premières congruences donnent $x \equiv ${y} \pmod{${p * q}}$.
• On teste $${y}$, $${y + p * q}$, $${y + 2 * p * q}$, … jusqu'à obtenir le reste $${c}$ dans la division par $${s}$ : $x = ${x}$.

**Contrôle.** $${x} = ${Math.floor(x / p)} \times ${p}${a ? ` + ${a}` : ''} = ${Math.floor(x / q)} \times ${q} + ${b} = ${Math.floor(x / s)} \times ${s} + ${c}$.`
    });
  };

  Object.assign(G, {
    'complement_L1-CMP'(tier) {
      return tire(tier, {
        1: [quotCMP, formeCMP, planCMP, invCMP],
        2: [viteCMP, desCMP, racnCMP, dioCMP, planCMP, jugerCMP],
        3: [linearCMP, resteCMP, bezCMP, jugerCMP, erreurCMP, ordreCMP],
        4: [lagCMP, doubleCMP, prodCMP, chinCMP, ordreCMP, linearCMP]
      });
    }
  });

  // ===================================================================== L1-MAT : matrices et systèmes
  const d2MAT = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const pMAT = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
  const aleaMAT = (n, m, a, b) => Array.from({ length: n }, () => Array.from({ length: m }, () => rnd(a, b)));
  const sysMAT = (L) => r`\begin{cases} ${L.map(([g, d]) => `${g} = ${d}`).join(r` \\ `)} \end{cases}`;

  const detopMAT = () => {
    const n = pick([2, 3]), a = rnd(-5, 5, [0, 1, -1]), b = rnd(-4, 4, [0, 1, -1]), k = pick([2, 3, -1, -2]), K = k === -1 ? '-' : k, kn = k ** n;
    const [e, p, q, s] = pick([
      [`${K}A`, kn * a, 1, r`Chacune des $${n}$ lignes est multipliée par $${k}$ : $\det(${K}A) = ${par(k)}^${n}\det(A) = ${kn} \times ${par(a)}$`], [r`${K}AB`, kn * a * b, 1, r`$\det(${K}AB) = ${par(k)}^${n}\det(A)\det(B) = ${kn} \times ${par(a)} \times ${par(b)}$`],
      [r`A^2B^{-1}`, a * a, b, r`$\det(A^2B^{-1}) = \dfrac{\det(A)^2}{\det(B)} = \dfrac{${a * a}}{${b}}$`], [r`${K}A^{-1}`, kn, a, r`$\det(${K}A^{-1}) = ${par(k)}^${n}\det(A^{-1}) = \dfrac{${kn}}{${a}}$`], [r`A^\top B`, a * b, 1, r`$\det(A^\top B) = \det(A^\top)\det(B) = \det(A)\det(B) = ${par(a)} \times ${par(b)}$`], [r`B^{-1}AB`, a, 1, r`$\det(B^{-1}AB) = \dfrac{1}{\det(B)} \times \det(A) \times \det(B) = \det(A)$`]
    ]);
    return exo({
      title: 'Déterminant et opérations', skill: 'Utiliser les propriétés du déterminant', statement: r`$A$ et $B$ sont deux matrices carrées de taille $${n}$, avec $\det(A) = ${a}$ et $\det(B) = ${b}$.

**Calculer $\det(${e})$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(p, q), placeholder: 'Ex. : -9/4', hint1: r`Le déterminant d'un produit est le produit des déterminants.`, hint2: e.startsWith(String(K)) ? r`Pour une matrice de taille $${n}$, $\det(\lambda M) = \lambda^${n}\det(M)$, et non $\lambda\det(M)$.` : r`$\det(M^{-1}) = \dfrac{1}{\det(M)}$ et $\det(M^\top) = \det(M)$.`,
      solution: r`On applique les propriétés du déterminant : ${s}.

Le résultat est $${fr(p, q)}$.`
    });
  };

  const coefMAT = () => {
    const A = aleaMAT(3, 3, -4, 5), B = aleaMAT(3, 3, -4, 5), i = rnd(0, 2), j = rnd(0, 2); if (A[i].includes(0) || B.some((l) => !l[j])) return coefMAT();
    const T = A[i].map((x, k) => [x, B[k][j]]), v = T.reduce((s, [x, y]) => s + x * y, 0);
    return exo({
      title: 'Un seul coefficient d\'un produit', skill: 'Calculer un coefficient d\'un produit de matrices', statement: r`$A = ${mat(A)}$ et $B = ${mat(B)}$. On pose $C = AB$.

**Calculer le coefficient $c_{${i + 1}${j + 1}}$ (ligne $${i + 1}$, colonne $${j + 1}$), sans calculer les autres.**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Il ne faut qu'une ligne de $A$ et une colonne de $B$.`, hint2: r`$c_{${i + 1}${j + 1}} = \displaystyle\sum_{k=1}^{3} a_{${i + 1}k}b_{k${j + 1}}$.`,
      solution: r`On utilise la ligne $${i + 1}$ de $A$ et la colonne $${j + 1}$ de $B$.

$c_{${i + 1}${j + 1}} = ${T.map(([x, y], k) => r`${k ? par(x) : x} \times ${par(y)}`).join(' + ')} = ${v}$.`
    });
  };

  const symMAT = () => {
    const M = aleaMAT(3, 3, -6, 7), [i, j] = pick([[0, 1], [0, 2], [1, 2], [1, 0], [2, 0], [2, 1]]), a = M[i][j], b = M[j][i];
    if (a === b || a === -b) return symMAT();
    return exo({
      title: 'Partie symétrique et partie antisymétrique', skill: 'Décomposer une matrice carrée', statement: r`On écrit $M = ${mat(M)} = S + N$, avec $S$ symétrique et $N$ antisymétrique.

**Donner le couple $(s_{${i + 1}${j + 1}}, n_{${i + 1}${j + 1}})$ des coefficients de la ligne $${i + 1}$ et de la colonne $${j + 1}$.**

*Écrire $(s ; n)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(a + b, 2)} ; ${ft(a - b, 2)})`, placeholder: 'Ex. : (5/2 ; -1/2)', hint1: r`Transpose l'égalité $M = S + N$ : que devient-elle ?`, hint2: r`$S = \dfrac{1}{2}(M + M^\top)$ et $N = \dfrac{1}{2}(M - M^\top)$.`,
      solution: r`$M^\top = S - N$. En ajoutant et en soustrayant : $S = \dfrac{1}{2}(M + M^\top)$ et $N = \dfrac{1}{2}(M - M^\top)$.

$m_{${i + 1}${j + 1}} = ${a}$ et $m_{${j + 1}${i + 1}} = ${b}$, donc $s_{${i + 1}${j + 1}} = \dfrac{${lin([[a, ''], [b, '']])}}{2} = ${fr(a + b, 2)}$ et $n_{${i + 1}${j + 1}} = \dfrac{${a} - ${par(b)}}{2} = ${fr(a - b, 2)}$.

**Contrôle.** La somme est $${fr(a + b, 2)} ${a - b < 0 ? '-' : '+'} ${fr(Math.abs(a - b), 2)} = ${a}$.`
    });
  };

  const figMAT = () => {
    const u = [rnd(-3, 4), rnd(-3, 4)], v = [rnd(-3, 4), rnd(-3, 4)], d = u[0] * v[1] - u[1] * v[0], w = [u[0] + v[0], u[1] + v[1]];
    if (Math.abs(d) < 2 || Math.max(...w.map(Math.abs)) > 5) return figMAT();
    const lo = (k) => Math.min(-1, u[k], v[k], w[k]), hi = (k) => Math.max(2, u[k], v[k], w[k]), sg = (n) => String(n).replace('-', '−');
    const fig = repere({
      x: [lo(0), hi(0)], y: [lo(1), hi(1)], ux: 34, uy: 34, titre: `Parallélogramme construit sur deux vecteurs issus de l'origine : u, image du premier vecteur de base, a pour coordonnées (${sg(u[0])} ; ${sg(u[1])}) et v, image du second, a pour coordonnées (${sg(v[0])} ; ${sg(v[1])}).`,
      corps: (X, Y) => `<polygon points="${[[0, 0], u, w, v].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${BLEU}" fill-opacity="0.12" stroke="${GRIS}" stroke-width="1" stroke-dasharray="4 3"/>${[[u, BLEU, 'u'], [v, ROUGE, 'v']].map(([p, c, n]) => `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(p[0])}" y2="${Y(p[1])}" stroke="${c}" stroke-width="2.4"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.6" fill="${c}"/><text x="${X(p[0]) + 8}" y="${Y(p[1]) - 6}" font-size="15" font-weight="700" fill="${c}">${n}</text>`).join('')}`
    });
    return exo({
      title: 'Lire un déterminant sur un parallélogramme', skill: 'Relier déterminant, aire et orientation', statement: `$A$ est une matrice $2 \\times 2$. Elle transforme $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $u$ et $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$ en $v$.\n\n${fig}\n\n**Combien vaut $\\det(A)$ ?**\n\n*Donner un entier, avec son signe.*`,
      answer: String(d), placeholder: 'Un entier', hint1: r`Les images des deux vecteurs de base sont les colonnes de $A$, dans cet ordre.`, hint2: r`La première colonne est $u = (${u.join(', ')})$ et la seconde $v = (${v.join(', ')})$. Applique ensuite $ad - bc$.`,
      solution: r`On lit les colonnes de $A$ : $A = ${mat([[u[0], v[0]], [u[1], v[1]]])}$.

$\det(A) = ${u[0]} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}$.

L'aire du parallélogramme est $${Math.abs(d)}$. Le déterminant est ${d > 0 ? 'positif : on tourne de $u$ vers $v$ dans le sens direct' : 'négatif : on tourne de $u$ vers $v$ dans le sens indirect'}.`
    });
  };

  const infMAT = () => {
    const p = rnd(-4, 5), q = rnd(-3, 3, [0]), s = rnd(-4, 5), t = rnd(-3, 3, [0]), k = rnd(-3, 3, [0]), m = rnd(2, 4), n = rnd(-3, 4, [0, m * k]);
    const c1 = -q - k * t, c2 = -m * q - n * t; if (!c1 || !c2) return infMAT();
    const E = (a, b, c) => [lin([[a, 'x'], [b, 'y'], [c, 'z']]), a * p + b * s];
    return exo({
      title: 'Système à une inconnue libre', skill: 'Paramétrer une infinité de solutions', statement: r`On résout le système $${sysMAT([E(1, k, c1), E(m, n, c2)])}$ en gardant $z$ comme paramètre. On obtient $x = a + bz$ et $y = c + dz$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${p} ; ${q})`, placeholder: '(a ; b)', hint1: r`Élimine $x$ dans la seconde équation avec une opération sur les lignes.`, hint2: r`$L_2 \leftarrow L_2 - ${m}L_1$ donne $y$ en fonction de $z$. Remonte ensuite dans $L_1$.`,
      solution: r`$L_2 \leftarrow L_2 - ${m}L_1$ donne $${lin([[n - m * k, 'y'], [c2 - m * c1, 'z']])} = ${(n - m * k) * s}$, donc $y = ${lin([[s, ''], [t, 'z']])}$.

On remplace dans $L_1$ : $x = ${lin([[p + k * s, ''], [-k, 'y'], [-c1, 'z']])} = ${lin([[p, ''], [q, 'z']])}$.

Les solutions sont les triplets $(${lin([[p, ''], [q, 'z']])},\ ${lin([[s, ''], [t, 'z']])},\ z)$ avec $z \in \mathbb{R}$. Le couple est $(${p} ; ${q})$.`
    });
  };

  const eqMAT = () => {
    let A; do A = aleaMAT(2, 2, -3, 5); while (Math.abs(d2MAT(A)) !== 1 || A.flat().includes(0));
    const X = aleaMAT(2, 2, -4, 5), g = rnd(0, 1), B = g ? pMAT(A, X) : pMAT(X, A), d = d2MAT(A), I = [[A[1][1] * d, -A[0][1] * d], [-A[1][0] * d, A[0][0] * d]], R = g ? [X[0][0], X[1][0]] : [X[0][0], X[0][1]];
    return exo({
      title: 'Équation matricielle', skill: 'Résoudre une équation avec une inverse, du bon côté', statement: r`$A = ${mat(A)}$ et $B = ${mat(B)}$. On cherche la matrice $X$ telle que $${g ? 'AX' : 'XA'} = B$.

**Donner ${g ? 'la première colonne de $X$, de haut en bas' : 'la première ligne de $X$, de gauche à droite'}.**

*Écrire un couple $(x ; y)$.*`,
      answer: `(${R.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`$A$ est inversible : calcule $A^{-1}$.`, hint2: r`On multiplie les deux membres par $A^{-1}$, du **même côté** que $A$ : $X = ${g ? 'A^{-1}B' : 'BA^{-1}'}$.`,
      solution: r`$\det(A) = ${d}$, donc $A$ est inversible et $A^{-1} = ${mat(I)}$.

On multiplie ${g ? 'à gauche' : 'à droite'} par $A^{-1}$ : $X = ${g ? 'A^{-1}B' : 'BA^{-1}'} = ${mat(X)}$.

**Contrôle.** On vérifie que $${g ? 'AX' : 'XA'} = B$. L'ordre compte : en général, $A^{-1}B \neq BA^{-1}$.`
    });
  };

  const compMAT = () => {
    const l1 = [rnd(1, 2), rnd(-3, 3, [0]), rnd(-3, 3, [0])], l2 = [rnd(1, 3), rnd(-3, 3, [0]), rnd(-3, 3, [0])], a = rnd(-2, 3, [0]), b = rnd(1, 3), l3 = l1.map((x, i) => a * x + b * l2[i]), c = rnd(-4, 5), d = rnd(-4, 5), m = a * c + b * d;
    if (l3.includes(0) || l3.some((x) => Math.abs(x) > 12) || (l1[0] * l2[1] === l1[1] * l2[0])) return compMAT();
    const E = (l, s) => [lin([[l[0], 'x'], [l[1], 'y'], [l[2], 'z']]), s];
    return exo({
      title: 'Condition pour qu\'un système ait des solutions', skill: 'Trouver une condition de compatibilité', statement: r`**Pour quelle valeur du réel $m$ le système $${sysMAT([E(l1, c), E(l2, d), E(l3, 'm')])}$ a-t-il au moins une solution ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Fais apparaître une ligne de zéros à gauche avec le pivot, ou cherche une relation entre les trois premiers membres.`, hint2: r`$L_3 = ${lin([[a, 'L_1'], [b, 'L_2']])}$ pour les premiers membres.`,
      solution: r`Les premiers membres vérifient $L_3 = ${lin([[a, 'L_1'], [b, 'L_2']])}$. L'opération $L_3 \leftarrow L_3 ${pm(-a)}L_1 ${pm(-b)}L_2$ donne donc $0 = m - ${par(m)}$.`.replace(/([-+]) 1L/g, '$1 L') + r`

Si $m \neq ${m}$, le système est incompatible. Si $m = ${m}$, il reste deux équations indépendantes pour trois inconnues : il y a une infinité de solutions.`
    });
  };

  const discMAT = () => {
    const a = rnd(1, 6), b = rnd(1, 6), s2 = a * b, s = Math.sqrt(s2), e = pick([1, -1]), t = rnd(1, 4);
    if (!Number.isInteger(s) || s2 === 1 && rnd(0, 2)) return discMAT();
    const c = a * t, d = e * s * t; // m = e s : lignes proportionnelles
    return exo({
      title: 'Discuter un système selon un paramètre', skill: 'Discuter le nombre de solutions d\'un système', statement: r`$m$ est un réel. On étudie le système $${sysMAT([[lin([[1, 'mx'], [a, 'y']]), c], [lin([[b, 'x'], [1, 'my']]), d]])}$

On note $m_1$ la valeur de $m$ pour laquelle il n'y a **aucune** solution, et $m_2$ celle pour laquelle il y en a une **infinité**.

**Donner le couple $(m_1, m_2)$.**

*Écrire $(m_1 ; m_2)$.*`,
      answer: `(${-e * s} ; ${e * s})`, placeholder: 'Ex. : (3 ; -3)', hint1: r`Cherche d'abord pour quelles valeurs de $m$ le déterminant du système est nul.`, hint2: r`Le déterminant est $m^2 - ${s2}$. Remplace ensuite $m$ par chaque valeur et compare les deux équations.`,
      solution: r`Le déterminant est $m^2 - ${s2}$. S'il n'est pas nul, il y a une seule solution. Il est nul pour $m = ${s}$ et $m = -${s}$.

• Pour $m = ${e * s}$ : ${`les équations sont $${lin([[e * s, 'x'], [a, 'y']])} = ${c}$ et $${lin([[b, 'x'], [e * s, 'y']])} = ${d}$. La première, multipliée par $${fr(b * e, s)}$, donne la seconde : il y a une infinité de solutions.`}
• Pour $m = ${-e * s}$ : ${`les équations sont $${lin([[-e * s, 'x'], [a, 'y']])} = ${c}$ et $${lin([[b, 'x'], [-e * s, 'y']])} = ${d}$. La première, multipliée par $${fr(-b * e, s)}$, donne $${lin([[b, 'x'], [-e * s, 'y']])} = ${-d}$ : c'est incompatible avec la seconde.`}`
    });
  };

  const puisMAT = () => {
    let A; do A = aleaMAT(2, 2, -2, 3); while (A.flat().filter((x) => x === 0).length > 1 || !(A[0][0] + A[1][1]) || !d2MAT(A) || !(A[0][1] || A[1][0]));
    const t = A[0][0] + A[1][1], d = d2MAT(A), n = rnd(3, 5); let a = 1, b = 0; const E = []; for (let k = 1; k < n; k++) { [a, b] = [t * a + b, -d * a]; E.push(r`$A^${k + 1} = ${lin([[a, 'A'], [b, 'I_2']])}$`); }
    if (Math.abs(a) > 300 || !a || !b) return puisMAT();
    return exo({
      title: 'Puissance par une relation du second degré', skill: 'Calculer une puissance avec un polynôme annulateur', statement: r`$A = ${mat(A)}$ vérifie $A^2 = ${lin([[t, 'A'], [-d, 'I_2']])}$. On peut donc écrire $A^${n} = aA + bI_2$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Multiplie la relation par $A$, puis remplace $A^2$ par $${lin([[t, 'A'], [-d, 'I_2']])}$. Recommence.`, hint2: r`Si $A^k = aA + bI_2$, alors $A^{k+1} = aA^2 + bA = (${lin([[t, 'a'], [1, 'b']])})A ${d > 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}a\,I_2$.`,
      solution: r`On multiplie par $A$ à chaque étape et on remplace $A^2$ :

${E.map((x) => `• ${x}`).join('\n')}

Le couple est $(${a} ; ${b})$. On évite ainsi $${n - 1}$ produits de matrices.`
    });
  };

  const nilMAT = () => {
    const a = rnd(-4, 4, [0]), b = rnd(-5, 5), c = rnd(-4, 4, [0]), e = pick([1, -1]), N = [[0, a, b], [0, 0, c], [0, 0, 0]], v = a * c + e * b; // (I - eN)^-1 = I + eN + N²
    return exo({
      title: 'Inverse avec une matrice nilpotente', skill: 'Inverser I - N quand N est nilpotente', statement: r`$N = ${mat(N)}$ vérifie $N^3 = 0$. On pose $M = I_3 ${e > 0 ? '-' : '+'} N$.

**Quel est le coefficient de $M^{-1}$ situé sur la première ligne et la troisième colonne ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Pense à la factorisation $1 - x^3 = (1 - x)(1 + x + x^2)$.`, hint2: e > 0 ? r`$(I_3 - N)(I_3 + N + N^2) = I_3 - N^3 = I_3$.` : r`$(I_3 + N)(I_3 - N + N^2) = I_3 + N^3 = I_3$.`,
      solution: r`$${e > 0 ? '(I_3 - N)(I_3 + N + N^2) = I_3 - N^3' : '(I_3 + N)(I_3 - N + N^2) = I_3 + N^3'} = I_3$, donc $M^{-1} = I_3 ${e > 0 ? '+' : '-'} N + N^2$.

Le seul coefficient non nul de $N^2$ est en ligne $1$, colonne $3$ : $${a} \times ${par(c)} = ${a * c}$. Celui de $N$ à cette place est $${b}$.

Le coefficient cherché est $${e > 0 ? par(b) : `-${par(b)}`} + ${par(a * c)} = ${v}$.`.replace(/\$\((-?\d+)\) \+/, '$$$1 +')
    });
  };

  const diagMAT = () => {
    const a = rnd(-4, 4, [0]), n = pick([3, 3, 4]), M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 'm' : a))), S = [a, -(n - 1) * a].sort((x, y) => x - y);
    return exo({
      title: 'Valeurs qui rendent une matrice non inversible', skill: 'Déterminer quand une matrice à paramètre est inversible', statement: r`Pour deux valeurs du réel $m$, la matrice $M = ${mat(M)}$ n'est **pas** inversible.

**Donner ces deux valeurs, dans l'ordre croissant.**

*Écrire $(m_1 ; m_2)$ avec $m_1 < m_2$.*`,
      answer: `(${S.join(' ; ')})`, placeholder: 'Ex. : (-6 ; 3)', hint1: r`Ajoute toutes les lignes à la première : que remarques-tu ?`, hint2: r`La somme des lignes a tous ses coefficients égaux à $m ${pm((n - 1) * a)}$. Une autre valeur rend toutes les lignes égales.`,
      solution: r`**Méthode.** $L_1 \leftarrow L_1 + \dots + L_${n}$ donne une première ligne dont tous les coefficients valent $m ${pm((n - 1) * a)}$.

• Si $m = ${-(n - 1) * a}$, cette ligne est nulle : $M$ n'est pas inversible.
• Sinon, on la divise par $m ${pm((n - 1) * a)}$ : elle devient $(1, \dots, 1)$. On retranche $${par(a)}$ fois cette ligne aux autres : il reste une matrice triangulaire, avec $m ${pm(-a)}$ sur le reste de la diagonale. Elle n'est pas inversible si et seulement si $m = ${a}$.

Les deux valeurs sont $${S[0]}$ et $${S[1]}$.`
    });
  };

  const MAT_BANQUE = [
    [r`$(AB)^\top = B^\top A^\top$`, true, r`La transposée d'un produit inverse l'ordre des facteurs.`], [r`$\text{tr}(AB) = \text{tr}(BA)$`, true, r`Les deux traces sont égales à $\displaystyle\sum_{i, j} a_{ij}b_{ji}$.`], [r`$\det(AB) = \det(BA)$`, true, r`Les deux valent $\det(A)\det(B)$.`], [r`Si $A$ est inversible et $AB = AC$, alors $B = C$.`, true, r`On multiplie à gauche par $A^{-1}$.`],
    [r`$AA^\top$ est symétrique.`, true, r`$(AA^\top)^\top = (A^\top)^\top A^\top = AA^\top$.`], [r`Si $AB = I_2$, alors $BA = I_2$.`, true, r`Pour des matrices carrées, un inverse d'un côté est un inverse des deux côtés.`], [r`Si $A^2 = 0$, alors $I_2 - A$ est inversible.`, true, r`$(I_2 - A)(I_2 + A) = I_2 - A^2 = I_2$.`],
    [r`$(A + B)^2 = A^2 + 2AB + B^2$`, false, r`On trouve $A^2 + AB + BA + B^2$. L'égalité n'est vraie que si $AB = BA$.`], [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, false, r`Pour $A = B = ${mat([[0, 1], [0, 0]])}$, $AB = 0$.`], [r`$\det(A + B) = \det(A) + \det(B)$`, false, r`Pour $A = B = I_2$ : $\det(2I_2) = 4$, mais $1 + 1 = 2$.`], [r`$\text{tr}(AB) = \text{tr}(A)\text{tr}(B)$`, false, r`Pour $A = B = I_2$ : $2$ et $4$.`],
    [r`$(AB)^{-1} = A^{-1}B^{-1}$ si $A$ et $B$ sont inversibles.`, false, r`$(AB)^{-1} = B^{-1}A^{-1}$ : l'ordre s'inverse.`], [r`Si $A$ et $B$ sont symétriques, alors $AB$ est symétrique.`, false, r`$(AB)^\top = BA$, qui n'est pas toujours égal à $AB$.`], [r`Si $A$ et $B$ sont inversibles, alors $A + B$ est inversible.`, false, r`Pour $B = -A$, la somme est nulle.`]
  ];
  const jugerMAT = () => juger({ titre: 'Calcul matriciel : juger des affirmations', competence: 'Connaître les règles du calcul matriciel', sujet: r`$A$, $B$ et $C$ sont des matrices $2 \times 2$ quelconques. Une proposition est juste si elle est vraie pour **toutes** ces matrices.`, indice: r`Teste avec $I_2$ et avec $${mat([[0, 1], [0, 0]])}$.`, indice2: r`Méfie-toi de toute règle qui utilise $AB = BA$ sans le dire.` }, MAT_BANQUE);

  const erreurMAT = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : matrices et systèmes', competence: 'Repérer un calcul matriciel incorrect' }, pick([
    () => {
      const a = rnd(2, 9);
      return {
        intro: r`On cherche toutes les matrices $A$ de taille $2$ telles que $A^2 = ${a * a}I_2$.`, lignes: [r`$A^2 - ${a * a}I_2 = 0$.`, r`Comme $A$ et $I_2$ commutent, $(A - ${a}I_2)(A + ${a}I_2) = 0$.`, r`Donc $A - ${a}I_2 = 0$ ou $A + ${a}I_2 = 0$.`, r`Les seules solutions sont $${a}I_2$ et $-${a}I_2$.`], fausse: 3,
        indice: r`Essaie avec $A = ${mat([[a, 0], [0, -a]])}$.`, indice2: r`Un produit de matrices peut être nul sans qu'aucun facteur le soit.`, pourquoi: r`Pour $A = ${mat([[a, 0], [0, -a]])}$, le produit est nul, mais aucun des deux facteurs ne l'est.`, correction: r`On peut seulement conclure que les deux facteurs ne sont pas tous les deux inversibles. Il y a d'autres solutions, comme $${mat([[a, 0], [0, -a]])}$.`
      };
    },
    () => {
      const k = rnd(2, 5), n = pick([2, 3]), d = rnd(2, 6);
      return {
        intro: r`$A$ est une matrice de taille $${n}$, avec $\det(A) = ${d}$. On veut calculer $\det(${k}A^{-1})$.`, lignes: [r`$AA^{-1} = I_${n}$, donc $\det(A)\det(A^{-1}) = 1$.`, r`Donc $\det(A^{-1}) = \dfrac{1}{${d}}$.`, r`On en déduit $\det(${k}A^{-1}) = ${k}\det(A^{-1}) = ${fr(k, d)}$.`], fausse: 3,
        indice: r`Calcule $\det(${k}I_${n})$.`, indice2: r`Combien de lignes sont multipliées par $${k}$ ?`, pourquoi: r`Les $${n}$ lignes sont toutes multipliées par $${k}$ : on sort un facteur $${k}$ par ligne.`, correction: r`$\det(${k}A^{-1}) = ${k}^${n} \times \dfrac{1}{${d}} = ${fr(k ** n, d)}$.`
      };
    },
    () => {
      const a = rnd(2, 6), b = rnd(1, 6);
      return {
        intro: r`On résout le système $${sysMAT([['x + y', a], ['x - y', b]])}$`, lignes: [r`On fait en même temps $L_1 \leftarrow L_1 + L_2$ et $L_2 \leftarrow L_2 + L_1$. Le nouveau système est équivalent au premier.`, r`On obtient deux fois l'équation $2x = ${a + b}$.`, r`Donc $x = ${fr(a + b, 2)}$, et $y$ est quelconque.`], fausse: 1,
        indice: r`Le système de départ a-t-il une infinité de solutions ? Calcule son déterminant.`, indice2: r`Après la première opération, la ligne $L_1$ a changé : laquelle utilise-t-on dans la seconde ?`, pourquoi: r`Les opérations se font **l'une après l'autre**. Ici, on a remplacé les deux équations par leur somme : une information est perdue, et le système n'est plus équivalent.`, correction: r`$L_1 \leftarrow L_1 + L_2$ donne $x = ${fr(a + b, 2)}$. On garde $L_2$ telle quelle : $y = x - ${b} = ${fr(a - b, 2)}$.`
      };
    },
    () => {
      const a = rnd(2, 5);
      return {
        intro: r`$A = ${mat([[1, a], [0, 1]])}$ et $B = ${mat([[1, 0], [a, 1]])}$. On veut calculer $(AB)^{-1}$.`, lignes: [r`$A^{-1} = ${mat([[1, -a], [0, 1]])}$ et $B^{-1} = ${mat([[1, 0], [-a, 1]])}$.`, r`$(AB)^{-1} = A^{-1}B^{-1}$.`, r`Donc $(AB)^{-1} = ${mat([[1 + a * a, -a], [-a, 1]])}$.`], fausse: 2,
        indice: r`Calcule $AB$, puis multiplie par le résultat annoncé.`, indice2: r`$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I_2$.`, pourquoi: r`L'inverse d'un produit est le produit des inverses dans l'ordre **inverse**.`, correction: r`$(AB)^{-1} = B^{-1}A^{-1} = ${mat([[1, -a], [-a, 1 + a * a]])}$.`
      };
    }
  ])()));

  const ordreMAT = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : unicité de l\'inverse', sujet: r`Soit $A$ une matrice carrée de taille $n$. On suppose que $B$ et $C$ vérifient $AB = BA = I_n$ et $AC = CA = I_n$. On veut démontrer que $B = C$.`,
      etapes: [r`On part de $B = BI_n$.`, r`On y remplace $I_n$ par $AC$ : $B = B(AC)$.`, r`Le produit est associatif, donc $B(AC) = (BA)C$.`, r`Dans cette dernière expression, $BA = I_n$. On obtient $B = I_nC = C$.`],
      retenir: r`On insère $AC$, puis on déplace les parenthèses. On ne change jamais l'ordre des facteurs.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : structure des solutions', sujet: r`Le système $AX = B$ a une solution $X_0$. On veut démontrer que ses solutions sont exactement les $X_0 + Y$, où $Y$ est solution de $AY = 0$.`,
      etapes: [r`Soit $X$ une solution. On pose $Y = X - X_0$.`, r`On calcule $AY = AX - AX_0 = B - B = 0$.`, r`Donc $Y$ est solution du système homogène, et $X = X_0 + Y$ a bien la forme annoncée.`, r`Réciproquement, soit $Y$ une solution quelconque de $AY = 0$, et $X = X_0 + Y$.`, r`Pour cette colonne $X$, $AX = AX_0 + AY = B$ : $X$ est solution. Les deux ensembles sont donc égaux.`],
      retenir: r`C'est une double inclusion : toute solution a cette forme, et tout ce qui a cette forme est solution.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : trace de AB et de BA', sujet: r`Soient $A = (a_{ij})$ et $B = (b_{ij})$ deux matrices carrées de taille $n$. On veut démontrer que $\text{tr}(AB) = \text{tr}(BA)$.`,
      etapes: [r`Le coefficient $(i, i)$ de $AB$ est $\displaystyle\sum_{k=1}^{n} a_{ik}b_{ki}$.`, r`En ajoutant ces coefficients diagonaux, $\text{tr}(AB) = \displaystyle\sum_{i=1}^{n}\sum_{k=1}^{n} a_{ik}b_{ki}$.`, r`On échange les deux sommes, qui sont finies : $\text{tr}(AB) = \displaystyle\sum_{k=1}^{n}\sum_{i=1}^{n} b_{ki}a_{ik}$.`, r`Dans ce résultat, la somme intérieure est le coefficient $(k, k)$ de $BA$.`, r`La somme de ces coefficients pour $k$ de $1$ à $n$ est la trace de $BA$ : $\text{tr}(AB) = \text{tr}(BA)$.`],
      retenir: r`On écrit les coefficients avec des indices, puis on échange deux sommes finies.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : I - N est inversible', sujet: r`Soit $N$ une matrice carrée de taille $n$ telle que $N^p = 0$, avec $p \ge 1$. On veut démontrer que $I_n - N$ est inversible.`,
      etapes: [r`On pose $S = I_n + N + N^2 + \dots + N^{p-1}$.`, r`On multiplie cette somme par $N$ : $NS = N + N^2 + \dots + N^p$.`, r`On soustrait : $(I_n - N)S = S - NS = I_n - N^p$.`, r`Or $N^p = 0$, donc $(I_n - N)S = I_n$.`, r`Ce produit égal à $I_n$ montre que $I_n - N$ est inversible, d'inverse $S$.`],
      retenir: r`C'est la preuve de la somme géométrique, avec des matrices.`
    })
  ])();

  Object.assign(G, {
    'complement_L1-MAT'(tier) {
      return tire(tier, {
        1: [detopMAT, coefMAT, symMAT, figMAT],
        2: [infMAT, eqMAT, figMAT, detopMAT, jugerMAT],
        3: [compMAT, discMAT, puisMAT, jugerMAT, erreurMAT, ordreMAT],
        4: [nilMAT, diagMAT, discMAT, puisMAT, ordreMAT]
      });
    }
  });

  // ===================================================================== L1-EV1 : espaces vectoriels
  const vec = (v) => `(${v.join(', ')})`;
  const vsEV1 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const vaEV1 = (n, a, b) => Array.from({ length: n }, () => rnd(a, b));
  const cbEV1 = (a, u, b, v) => u.map((x, i) => a * x + b * v[i]);

  const combEV1 = () => {
    const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4), a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), w = cbEV1(a, u, b, v);
    if (vsEV1(u, v).filter(Boolean).length < 2 || u.filter((x) => !x).length > 1 || v.filter((x) => !x).length > 1) return combEV1();
    return exo({
      title: 'Écrire un vecteur comme combinaison linéaire', skill: 'Trouver les coefficients d\'une combinaison linéaire', statement: r`Dans $\mathbb{R}^3$, on donne $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. Le vecteur $w$ s'écrit $w = au + bv$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Écris l'égalité coordonnée par coordonnée : cela donne trois équations à deux inconnues.`, hint2: r`Résous avec deux équations, puis vérifie que la troisième est vraie.`,
      solution: r`$w = au + bv$ équivaut au système $${sysMAT(u.map((x, i) => [lin([[x, 'a'], [v[i], 'b']]), w[i]]))}$

La résolution donne $a = ${a}$ et $b = ${b}$.

**Contrôle.** Les trois équations doivent être vérifiées : ${u.map((x, i) => `$${lin([[a * x, ''], [b * v[i], '']])}${a * x && b * v[i] ? ` = ${w[i]}` : ''}$`).join(', ')}. S'il y avait une contradiction, $w$ ne serait pas dans $\text{Vect}(u, v)$.`
    });
  };

  const figEV1 = () => {
    const [u, v] = pick([[[1, 1], [-1, 1]], [[2, 1], [-1, 1]], [[1, 2], [1, -1]], [[2, 1], [1, 2]], [[1, 1], [2, -1]], [[2, -1], [1, 1]], [[1, 2], [-1, 1]]]), a = rnd(-2, 3, [0]), b = rnd(-2, 3, [0]), w = cbEV1(a, u, b, v), sg = (n) => String(n).replace('-', '−');
    if (Math.max(...w.map(Math.abs)) > 5 || !w[0] && !w[1]) return figEV1();
    const lo = (k) => Math.min(-1, u[k], v[k], w[k]), hi = (k) => Math.max(1, u[k], v[k], w[k]);
    const fig = repere({
      x: [lo(0), hi(0)], y: [lo(1), hi(1)], ux: 36, uy: 36, titre: `Trois vecteurs du plan dessinés depuis l'origine : u de coordonnées (${sg(u[0])} ; ${sg(u[1])}), v de coordonnées (${sg(v[0])} ; ${sg(v[1])}) et w de coordonnées (${sg(w[0])} ; ${sg(w[1])}).`,
      corps: (X, Y) => [[w, VERT, 'w'], [u, BLEU, 'u'], [v, ROUGE, 'v']].map(([p, c, n]) => { const L = Math.hypot(...p), dx = p[0] / L, dy = p[1] / L, x = X(p[0]), y = Y(p[1]); return `<line x1="${X(0)}" y1="${Y(0)}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2.4"/><polygon points="${[[x, y], [x - 11 * dx + 4.5 * dy, y + 11 * dy + 4.5 * dx], [x - 11 * dx - 4.5 * dy, y + 11 * dy - 4.5 * dx]].map((z) => z.map((t) => t.toFixed(1)).join(',')).join(' ')}" fill="${c}"/><text x="${(x + 9).toFixed(1)}" y="${(y - 5).toFixed(1)}" font-size="15" font-weight="700" fill="${c}">${n}</text>`; }).join('')
    });
    return exo({
      title: 'Coordonnées dans une base, sur un quadrillage', skill: 'Lire les coordonnées d\'un vecteur dans une base du plan', statement: `$(u, v)$ est une base du plan.\n\n${fig}\n\n**Quelles sont les coordonnées de $w$ dans la base $(u, v)$ ?**\n\n*Écrire $(a ; b)$, avec $w = au + bv$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Il ne s'agit pas des coordonnées lues sur les axes : on veut savoir combien de fois $u$ et combien de fois $v$ il faut pour aller à $w$.`, hint2: r`On lit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. Résous $au + bv = w$.`,
      solution: r`On lit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. On résout $${sysMAT(u.map((x, i) => [lin([[x, 'a'], [v[i], 'b']]), w[i]]))}$

On trouve $a = ${a}$ et $b = ${b}$ : $w = ${lin([[a, 'u'], [b, 'v']])}$. On peut le vérifier sur le dessin, en mettant les vecteurs bout à bout.`
    });
  };

  const SEV_BANQUE = [
    [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x - 2y + 3z = 0\}$`, true, r`C'est l'ensemble des solutions d'une équation linéaire homogène.`], [r`$\{(a + b, a, b) \mid a, b \in \mathbb{R}\}$`, true, r`C'est $\text{Vect}\big((1, 1, 0), (1, 0, 1)\big)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x = y = 2z\}$`, true, r`C'est la droite $\text{Vect}\big((2, 2, 1)\big)$.`], [r`L'ensemble des polynômes $P \in \mathbb{R}[X]$ tels que $P(1) = 0$`, true, r`Il contient $0$, et si $P(1) = Q(1) = 0$, alors $(\lambda P + Q)(1) = 0$.`],
    [r`L'ensemble des fonctions paires de $\mathbb{R}$ dans $\mathbb{R}$`, true, r`Une combinaison linéaire de fonctions paires est paire, et la fonction nulle est paire.`], [r`L'ensemble des suites réelles qui convergent`, true, r`Une combinaison linéaire de suites convergentes converge.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x^2 + y^2 = 0\}$`, true, r`Sur $\mathbb{R}$, $x^2 + y^2 = 0$ équivaut à $x = y = 0$ : c'est $\text{Vect}\big((0, 0, 1)\big)$.`],
    [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x + y + z = 1\}$`, false, r`Il ne contient pas le vecteur nul.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid xy = 0\}$`, false, r`$(1, 0, 0)$ et $(0, 1, 0)$ y sont, mais pas leur somme $(1, 1, 0)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x \ge 0\}$`, false, r`$(1, 0, 0)$ y est, mais pas $-(1, 0, 0)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x^2 = y^2\}$`, false, r`$(1, 1, 0)$ et $(1, -1, 0)$ y sont, mais pas leur somme $(2, 0, 0)$.`],
    [r`L'ensemble des polynômes de $\mathbb{R}[X]$ de degré exactement $2$`, false, r`Il ne contient pas le polynôme nul. De plus, la somme de $X^2$ et de $-X^2 + 1$ n'est pas de degré $2$.`], [r`L'ensemble des fonctions croissantes de $\mathbb{R}$ dans $\mathbb{R}$`, false, r`$x \mapsto x$ est croissante, mais $x \mapsto -x$ ne l'est pas.`], [r`L'ensemble des suites réelles qui tendent vers $1$`, false, r`Il ne contient pas la suite nulle.`]
  ];
  const sevEV1 = () => juger({ titre: 'Reconnaître les sous-espaces vectoriels', competence: 'Reconnaître un sous-espace vectoriel', sujet: r`Une proposition est juste si l'ensemble décrit est un **sous-espace vectoriel** (de $\mathbb{R}^3$, de $\mathbb{R}[X]$, de l'espace des fonctions ou de l'espace des suites).`, indice: r`Commence par le vecteur nul, puis teste une somme et un multiple négatif.`, indice2: r`Un contre-exemple avec deux vecteurs simples suffit pour refuser. Pour accepter, cherche une équation linéaire homogène ou une écriture $\text{Vect}(\dots)$.` }, SEV_BANQUE);

  const eqEV1 = () => {
    const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4); let n = vsEV1(u, v); if (n.some((x) => !x)) return eqEV1();
    const g = pgcd(pgcd(n[0], n[1]), n[2]) * Math.sign(n[2]); n = n.map((x) => x / g);
    if (Math.max(...n.map(Math.abs)) > 12) return eqEV1();
    return exo({
      title: 'Équation d\'un plan engendré par deux vecteurs', skill: 'Passer d\'une famille génératrice à une équation', statement: r`Dans $\mathbb{R}^3$, on pose $F = \text{Vect}\big(${vec(u)}, ${vec(v)}\big)$. Ce plan a une équation de la forme $ax + by + ${n[2] === 1 ? '' : n[2]}z = 0$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${n[0]} ; ${n[1]})`, placeholder: '(a ; b)', hint1: r`Les deux vecteurs qui engendrent $F$ vérifient l'équation.`, hint2: r`Remplace $(x, y, z)$ par chacun des deux vecteurs : on obtient un système de deux équations d'inconnues $a$ et $b$.`,
      solution: r`Les deux vecteurs doivent vérifier l'équation : $${sysMAT([u, v].map((w) => [lin([[w[0], 'a'], [w[1], 'b'], [w[2] * n[2], '']]), 0]))}$

On trouve $a = ${n[0]}$ et $b = ${n[1]}$ : l'équation est $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$.

**Pourquoi est-ce suffisant ?** $F$ est inclus dans l'ensemble des solutions, et les deux sont de dimension $2$ : ils sont égaux.`
    });
  };

  const decEV1 = () => {
    const n = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), pick([1, -1])], w = vaEV1(3, -2, 3), s = n[0] * w[0] + n[1] * w[1] + n[2] * w[2], l = rnd(-3, 3, [0]), f0 = rnd(-4, 4), f1 = rnd(-4, 4), f = [f0, f1, -n[2] * (n[0] * f0 + n[1] * f1)], x = f.map((t, i) => t + l * w[i]);
    if (!s || !f0 || !f1 || w.filter((t) => !t).length > 1 || Math.max(...x.map(Math.abs)) > 20) return decEV1();
    return exo({
      title: 'Décomposer un vecteur sur F ⊕ G', skill: 'Décomposer un vecteur sur deux sous-espaces supplémentaires', statement: r`Dans $\mathbb{R}^3$, $F$ est le plan d'équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$ et $G = \text{Vect}\big(${vec(w)}\big)$. On a $\mathbb{R}^3 = F \oplus G$.

On écrit $${vec(x)} = f + g$ avec $f \in F$ et $g \in G$. **Donner les deux premières coordonnées de $f$.**

*Écrire $(x ; y)$.*`,
      answer: `(${f0} ; ${f1})`, placeholder: '(x ; y)', hint1: r`Écris $g = \lambda ${vec(w)}$, donc $f = ${vec(x)} - \lambda ${vec(w)}$.`, hint2: r`$f$ doit vérifier l'équation de $F$ : cela donne $\lambda$.`,
      solution: r`On pose $g = \lambda ${vec(w)}$ et $f = ${vec(x)} - \lambda ${vec(w)}$.

Pour $(x, y, z)$, on note $\varphi(x, y, z) = ${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])}$. On a $\varphi(${x.join(', ')}) = ${s * l}$ et $\varphi(${w.join(', ')}) = ${s}$. La condition $f \in F$ s'écrit $${s * l} - ${s === 1 ? '' : s === -1 ? '(-1)' : par(s)}\lambda = 0$, donc $\lambda = ${l}$.

Ainsi $g = ${vec(w.map((t) => l * t))}$ et $f = ${vec(f)}$. **Contrôle.** $f + g = ${vec(x)}$ et $\varphi(f) = 0$.`.replace(/\$0 - /, '$0 - ')
    });
  };

  const polEV1 = () => {
    const a = rnd(-3, 3, [0]), A = rnd(-6, 6, [0]), B = rnd(-5, 5, [0]), C = rnd(-3, 4, [0]), P = [A - a * B + a * a * C, B - 2 * a * C, C], t = lin([[1, 'X'], [-a, '']]);
    if (!P[0] || !P[1]) return polEV1();
    return exo({
      title: 'Coordonnées d\'un polynôme dans une autre base', skill: 'Changer de base dans un espace de polynômes', statement: r`Dans $\mathbb{R}_2[X]$, on écrit $P = ${lin([[C, 'X^2'], [P[1], 'X'], [P[0], '']])}$ dans la base $\big(1,\ ${t},\ (${t})^2\big)$ : $P = \alpha + \beta(${t}) + \gamma(${t})^2$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, sans les lettres.*`,
      answer: `(${A} ; ${B})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Quelle valeur de $X$ fait disparaître $\beta$ et $\gamma$ ?`, hint2: r`$P(${a}) = \alpha$. Dérive ensuite l'égalité et recommence : $P'(${a}) = \beta$.`,
      solution: r`• $X = ${a}$ : $\alpha = P(${a}) = ${A}$.
• On dérive : $P' = ${lin([[2 * C, 'X'], [P[1], '']])} = \beta + 2\gamma(${t})$. Pour $X = ${a}$, $\beta = P'(${a}) = ${B}$.
• Le coefficient de $X^2$ donne $\gamma = ${C}$.

Donc $P = ${lin([[A, ''], [B, `(${t})`], [C, `(${t})^2`]])}$. C'est la formule de Taylor pour les polynômes.`
    });
  };

  const completEV1 = () => {
    const u = vaEV1(3, -2, 3), v = vaEV1(3, -2, 3), n = vsEV1(u, v), E = [[[1, 0, 0], 'e_1'], [[0, 1, 0], 'e_2'], [[0, 0, 1], 'e_3'], [[1, 1, 1], 'e_1 + e_2 + e_3'], [[1, -1, 0], 'e_1 - e_2'], [[0, 1, -1], 'e_2 - e_3']], L = E.map(([w, t]) => [t, n[0] * w[0] + n[1] * w[1] + n[2] * w[2]]);
    const oui = L.filter((x) => x[1]), non = L.filter((x) => !x[1]); if (!non.length || !oui.length || !n.some(Boolean) || u.filter(Boolean).length < 2 || v.filter(Boolean).length < 2) return completEV1();
    const k = Math.min(non.length, rnd(1, 3)), S = G.shuffle(non).slice(0, k).concat(G.shuffle(oui).slice(0, 4 - k)); if (S.length < 4) return completEV1();
    return G._multiQuestion({
      titre: 'Compléter une famille libre en une base', competence: 'Vérifier qu\'une famille est une base', sujet: r`Dans $\mathbb{R}^3$ de base canonique $(e_1, e_2, e_3)$, on pose $u = ${vec(u)}$ et $v = ${vec(v)}$. Une proposition est juste si l'ajout du vecteur donne une **base** $(u, v, w)$ de $\mathbb{R}^3$.`,
      propositions: S.map(([t, d]) => ({ t: `$w = ${t}$`, v: d !== 0, p: d ? r`$\det(u, v, w) = ${d} \neq 0$.` : r`$\det(u, v, w) = 0$ : $w$ est dans $\text{Vect}(u, v)$.` })),
      indice: r`$(u, v)$ est libre. Quels vecteurs $w$ ne conviennent pas ?`, indice2: r`Le plan $\text{Vect}(u, v)$ a pour équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$. Le vecteur $w$ convient s'il n'est pas dans ce plan.`
    });
  };

  const nbdimEV1 = () => {
    const n = rnd(4, 9), p = rnd(2, n - 1), q = rnd(2, n - 1), mi = Math.max(0, p + q - n), ma = Math.min(p, q);
    if (ma === mi) return nbdimEV1();
    return exo({
      title: 'Dimensions possibles d\'une intersection', skill: 'Encadrer une dimension avec la formule de Grassmann', statement: r`$F$ et $G$ sont deux sous-espaces de $\mathbb{R}^${n}$, avec $\dim F = ${p}$ et $\dim G = ${q}$.

**Entre quelles valeurs $\dim(F \cap G)$ est-elle comprise ?**

*Écrire $(m ; M)$ : la plus petite et la plus grande valeur possibles.*`,
      answer: `(${mi} ; ${ma})`, placeholder: '(m ; M)', hint1: r`Écris la formule de Grassmann et isole $\dim(F \cap G)$.`, hint2: r`$F \cap G$ est inclus dans $F$ et dans $G$. De plus, $\dim(F + G) \le ${n}$.`,
      solution: r`$\dim(F \cap G) = ${p} + ${q} - \dim(F + G)$.

• **Minimum.** $\dim(F + G) \le ${n}$, donc $\dim(F \cap G) \ge ${p + q - n}$. ${p + q - n <= 0 ? 'Une dimension est positive ou nulle : le minimum est $0$.' : ''}
• **Maximum.** $F \cap G$ est inclus dans le plus petit des deux : $\dim(F \cap G) \le ${ma}$.

Les deux bornes sont atteintes, en prenant pour $F$ et $G$ des sous-espaces engendrés par des vecteurs de la base canonique. Le couple est $(${mi} ; ${ma})$.`
    });
  };

  const interEV1 = () => {
    const d = [rnd(-4, 4, [0]), rnd(-4, 4, [0]), rnd(1, 3)], P = () => { for (;;) { const a = rnd(-3, 3), b = rnd(-3, 3), s = a * d[0] + b * d[1]; if (s % d[2] === 0 && (a && b) && s) return [a, b, -s / d[2]]; } }, m = P(), n = P(), c = vsEV1(m, n);
    if (!c.some(Boolean) || pgcd(pgcd(d[0], d[1]), d[2]) !== 1) return interEV1();
    return exo({
      title: 'Droite d\'intersection de deux plans vectoriels', skill: 'Trouver une base d\'une intersection', statement: r`Dans $\mathbb{R}^3$, $F$ a pour équation $${lin([[m[0], 'x'], [m[1], 'y'], [m[2], 'z']])} = 0$ et $G$ a pour équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$. Leur intersection est une droite, engendrée par un vecteur de la forme $(a, b, ${d[2]})$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${d[0]} ; ${d[1]})`, placeholder: '(a ; b)', hint1: r`Un vecteur de $F \cap G$ vérifie les deux équations à la fois.`, hint2: r`Remplace $z$ par $${d[2]}$ : il reste un système de deux équations d'inconnues $a$ et $b$.`,
      solution: r`On cherche $(a, b, ${d[2]})$ qui vérifie les deux équations : $${sysMAT([m, n].map((w) => [lin([[w[0], 'a'], [w[1], 'b']]), -w[2] * d[2]]))}$

On trouve $a = ${d[0]}$ et $b = ${d[1]}$. Donc $F \cap G = \text{Vect}\big(${vec(d)}\big)$.

**Contrôle avec Grassmann.** $\dim(F + G) = 2 + 2 - 1 = 3$ : la somme est $\mathbb{R}^3$, mais elle n'est pas directe.`
    });
  };

  const EV_BANQUE = [
    [r`Une famille qui contient le vecteur nul est liée.`, true, r`$1 \times 0 = 0$ est une combinaison linéaire nulle dont un coefficient n'est pas nul.`], [r`Toute sous-famille d'une famille libre est libre.`, true, r`Une relation entre certains vecteurs est une relation entre tous, avec des coefficients nuls.`], [r`Si $F \subset G$ et $\dim F = \dim G$ (finie), alors $F = G$.`, true, r`Une base de $F$ est une famille libre de $G$ qui a le bon nombre de vecteurs : c'est une base de $G$.`],
    [r`L'intersection de deux sous-espaces vectoriels est un sous-espace vectoriel.`, true, r`Les deux propriétés (vecteur nul, stabilité) se vérifient dans chacun des deux.`], [r`Dans $\mathbb{R}^4$, deux sous-espaces de dimension $3$ ont une intersection de dimension au moins $2$.`, true, r`$3 + 3 - 4 = 2$, d'après la formule de Grassmann.`], [r`Dans un espace de dimension $n$, une famille libre de $n$ vecteurs est une base.`, true, r`C'est l'un des avantages de la dimension : la liberté suffit.`],
    [r`Trois vecteurs deux à deux non colinéaires forment une famille libre.`, false, r`$(1, 0)$, $(0, 1)$ et $(1, 1)$ sont deux à deux non colinéaires, mais le troisième est la somme des deux autres.`], [r`La réunion de deux sous-espaces vectoriels est un sous-espace vectoriel.`, false, r`Deux droites distinctes de $\mathbb{R}^2$ : la somme d'un vecteur de chaque n'est dans aucune des deux.`], [r`Si $\dim F + \dim G = \dim E$, alors $E = F \oplus G$.`, false, r`Il faut aussi $F \cap G = \{0\}$. Dans $\mathbb{R}^2$, une droite $F$ et $G = F$ donnent un contre-exemple.`],
    [r`Un sous-espace vectoriel a un seul supplémentaire.`, false, r`Dans $\mathbb{R}^2$, toute droite vectorielle différente de $F$ est un supplémentaire de la droite $F$.`], [r`Toute famille génératrice de $E$ est libre.`, false, r`Dans $\mathbb{R}^2$, $\big((1, 0), (0, 1), (1, 1)\big)$ est génératrice et liée.`], [r`Si $F \cap G = F \cap H = G \cap H = \{0\}$, alors la somme $F + G + H$ est directe.`, false, r`Trois droites distinctes de $\mathbb{R}^2$ : $1 + 1 + 1 > 2$. Le critère demande $(F + G) \cap H = \{0\}$.`]
  ];
  const jugerEV1 = () => juger({ titre: 'Familles, sommes et dimension : juger des affirmations', competence: 'Connaître les théorèmes sur la dimension', sujet: r`$E$ est un espace vectoriel de dimension finie, $F$, $G$ et $H$ sont des sous-espaces de $E$. Une proposition est juste si elle est toujours vraie.`, indice: r`Cherche des contre-exemples avec des droites de $\mathbb{R}^2$.`, indice2: r`Regarde les vecteurs $(1, 0)$, $(0, 1)$ et $(1, 1)$, et les droites qu'ils engendrent.` }, EV_BANQUE);

  const erreurEV1 = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : espaces vectoriels', competence: 'Repérer un raisonnement incorrect sur les sous-espaces', amorce: true }, pick([
    () => {
      const n = rnd(2, 6), a = rnd(-4, 4), c = rnd(1, 5), X = a === 0 ? 'X' : `(X ${a < 0 ? '+' : '-'} ${Math.abs(a)})`;
      return {
        intro: r`On étudie $F = \{P \in \mathbb{R}_{${n}}[X] \mid P(${a}) = ${c}\}$.`, lignes: [r`$\dim \mathbb{R}_{${n}}[X] = ${n + 1}$.`, r`Si $P$ et $Q$ sont dans $F$, alors $(P - Q)(${a}) = ${c} - ${c} = 0$.`, r`L'ensemble des polynômes de $\mathbb{R}_{${n}}[X]$ qui s'annulent en $${a}$ est un sous-espace de dimension $${n}$.`, r`$F$ est défini lui aussi par une seule équation : c'est un sous-espace de dimension $${n}$.`, r`$F$ a donc une base formée de $${n}$ polynômes.`], fausse: 4,
        indice: r`Quel polynôme appartient à tout sous-espace de $\mathbb{R}_{${n}}[X]$ ?`, indice2: r`Le second membre de l'équation est $${c}$, et non $0$.`, pourquoi: r`Le polynôme nul vérifie $P(${a}) = 0 \neq ${c}$ : il n'est pas dans $F$, qui n'est donc pas un sous-espace vectoriel.`, correction: r`$F$ est un sous-espace **affine** : ses éléments sont les polynômes $${c} + ${X}Q$, avec $\deg Q \le ${n - 1}$. L'équation homogène $P(${a}) = 0$ donne, elle, un sous-espace vectoriel de dimension $${n}$.`
      };
    },
    () => {
      const a = rnd(1, 5), b = rnd(1, 5);
      return {
        intro: r`Dans $\mathbb{R}^3$, on donne $u = (1, 0, 0)$, $v = (0, 1, 0)$, $w = ${vec([a, b, 0])}$ et $t = (0, 0, 1)$.`, lignes: [r`Quatre vecteurs de $\mathbb{R}^3$ forment toujours une famille liée.`, r`Il existe donc des réels non tous nuls tels que $\lambda_1u + \lambda_2v + \lambda_3w + \lambda_4t = 0$.`, r`On divise par $\lambda_4$ : $t$ est une combinaison linéaire de $u$, $v$ et $w$.`, r`Donc $\text{Vect}(u, v, w, t) = \text{Vect}(u, v, w)$.`], fausse: 3,
        indice: r`Regarde la troisième coordonnée de $u$, de $v$ et de $w$.`, indice2: r`« Non tous nuls » veut-il dire que chaque coefficient est non nul ?`, pourquoi: r`On sait seulement que l'un des coefficients n'est pas nul. Ici, $\lambda_4 = 0$ dans toute relation, car $t$ est le seul vecteur dont la troisième coordonnée n'est pas nulle.`, correction: r`La relation est $${lin([[a, 'u'], [b, 'v']])} - w = 0$ : c'est $w$ qui est de trop. $\text{Vect}(u, v, w, t) = \text{Vect}(u, v, t) = \mathbb{R}^3$.`
      };
    },
    () => {
      const a = rnd(1, 4), b = rnd(1, 4), w = [a, b, a + b];
      return {
        intro: r`On étudie la famille $\mathcal{F} = \big((1, 0, 1), (0, 1, 1), ${vec(w)}\big)$ de $\mathbb{R}^3$.`, lignes: [r`Aucun de ces vecteurs n'est nul.`, r`Ils sont deux à deux non colinéaires, donc $\mathcal{F}$ est libre.`, r`C'est une famille libre de trois vecteurs dans $\mathbb{R}^3$ : c'est une base.`], fausse: 2,
        indice: r`Cherche si le troisième vecteur est une combinaison des deux premiers.`, indice2: r`« Deux à deux non colinéaires » ne suffit que pour une famille de **deux** vecteurs.`, pourquoi: r`$${vec(w)} = ${lin([[a, '(1, 0, 1)'], [b, '(0, 1, 1)']])}$ : la famille est liée.`, correction: r`Pour trois vecteurs, il faut résoudre $\lambda_1v_1 + \lambda_2v_2 + \lambda_3v_3 = 0$. Ici, le rang est $2$ : $\mathcal{F}$ engendre un plan.`
      };
    },
    () => {
      const p = pick([[3, 1], [2, 2]]), k = rnd(1, 4);
      return {
        intro: r`Dans $\mathbb{R}^3$, $F$ est le plan d'équation $z = 0$ et $G = \text{Vect}\big((1, ${k}, 0)\big)$.`, lignes: [r`$F$ est un plan : $\dim F = 2$.`, r`$G$ est une droite : $\dim G = 1$.`, r`$\dim F + \dim G = 3 = \dim \mathbb{R}^3$, donc $\mathbb{R}^3 = F \oplus G$.`, r`Tout vecteur de $\mathbb{R}^3$ s'écrit donc d'une seule façon $f + g$, avec $f \in F$ et $g \in G$.`], fausse: 3,
        indice: r`Le vecteur $(1, ${k}, 0)$ est-il dans $F$ ?`, indice2: r`Il y a deux conditions à vérifier pour une somme directe égale à $E$.`, pourquoi: r`$(1, ${k}, 0)$ vérifie $z = 0$ : $G \subset F$, donc $F \cap G = G \neq \{0\}$.`, correction: r`Il faut l'égalité des dimensions **et** $F \cap G = \{0\}$. Ici, $F + G = F$.`
      };
    },
    () => {
      const k = rnd(2, 6);
      return {
        intro: r`$F$ et $G$ sont deux sous-espaces d'un espace $E$. On veut démontrer que $F \cup G$ est un sous-espace.`, lignes: [r`$0 \in F$, donc $0 \in F \cup G$.`, r`Si $x \in F \cup G$ et $\lambda \in \mathbb{R}$, alors $\lambda x$ reste dans le même sous-espace que $x$, donc dans $F \cup G$. Par exemple, $${k}x \in F \cup G$.`, r`Si $x \in F \cup G$ et $y \in F \cup G$, alors $x$ et $y$ sont dans $F$ ou dans $G$, donc $x + y \in F \cup G$.`, r`$F \cup G$ contient $0$ et est stable par combinaison linéaire : c'est un sous-espace.`], fausse: 3,
        indice: r`Essaie avec deux droites de $\mathbb{R}^2$.`, indice2: r`Que se passe-t-il si $x \in F$ et $y \in G$ ?`, pourquoi: r`Si $x$ est seulement dans $F$ et $y$ seulement dans $G$, rien ne place $x + y$ dans l'un des deux. Dans $\mathbb{R}^2$ : $(1, 0) + (0, 1) = (1, 1)$.`, correction: r`$F \cup G$ est un sous-espace si et seulement si $F \subset G$ ou $G \subset F$. Le plus petit sous-espace qui contient $F$ et $G$ est $F + G$.`
      };
    },
    () => {
      const a = rnd(2, 6);
      return {
        intro: r`On veut démontrer que les fonctions $f(x) = e^x$ et $g(x) = e^{${a}x}$ forment une famille libre.`, lignes: [r`On suppose $\lambda e^x + \mu e^{${a}x} = 0$ pour tout $x \in \mathbb{R}$.`, r`Pour $x = 0$, on obtient $\lambda + \mu = 0$.`, r`Donc $\lambda = \mu = 0$, et la famille est libre.`, r`L'espace $\text{Vect}(f, g)$ est donc de dimension $2$.`], fausse: 3,
        indice: r`L'équation $\lambda + \mu = 0$ a-t-elle une seule solution ?`, indice2: r`Il faut deux équations indépendantes. Quelle autre information peut-on tirer de l'égalité de fonctions ?`, pourquoi: r`$\lambda + \mu = 0$ a une infinité de solutions, par exemple $\lambda = 1$ et $\mu = -1$.`, correction: r`La conclusion est vraie, mais il faut une seconde équation. En dérivant puis en prenant $x = 0$ : $\lambda + ${a}\mu = 0$. Avec $\lambda + \mu = 0$, on obtient $${a - 1 === 1 ? '' : a - 1}\mu = 0$, donc $\mu = 0$ et $\lambda = 0$.`
      };
    }
  ])()));

  const ordreEV1 = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : unicité de la décomposition', sujet: r`On suppose $F \cap G = \{0\}$. On veut démontrer qu'un vecteur $x \in F + G$ s'écrit d'une **seule** façon $x = f + g$, avec $f \in F$ et $g \in G$.`,
      etapes: [r`On suppose que $x = f + g = f' + g'$, avec $f, f' \in F$ et $g, g' \in G$.`, r`On regroupe dans cette égalité les vecteurs de $F$ d'un côté et ceux de $G$ de l'autre : $f - f' = g' - g$.`, r`Le membre de gauche est dans $F$ et celui de droite est dans $G$ : ce vecteur commun est dans $F \cap G$.`, r`Par hypothèse, cette intersection ne contient que $0$. Donc $f - f' = 0$ et $g' - g = 0$.`, r`Ainsi $f = f'$ et $g = g'$ : il n'y a qu'une décomposition.`],
      retenir: r`On regroupe chaque sous-espace d'un côté : le vecteur obtenu est dans l'intersection.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : réunion de deux sous-espaces', sujet: r`$F$ et $G$ sont deux sous-espaces de $E$. On suppose que $F \cup G$ est un sous-espace. On veut démontrer que $F \subset G$ ou $G \subset F$.`,
      etapes: [r`Par l'absurde, on suppose qu'il existe $x \in F$ avec $x \notin G$, et $y \in G$ avec $y \notin F$.`, r`Ces deux vecteurs $x$ et $y$ sont dans $F \cup G$, qui est un sous-espace : $x + y \in F \cup G$.`, r`Cette somme est donc dans $F$ ou dans $G$. Si $x + y \in F$, alors $y = (x + y) - x \in F$ : c'est impossible.`, r`Il reste le cas $x + y \in G$. Alors $x = (x + y) - y \in G$ : c'est impossible aussi.`, r`Les deux cas sont exclus : c'est une contradiction, donc l'un des sous-espaces est inclus dans l'autre.`],
      retenir: r`On ajoute un vecteur propre à $F$ et un vecteur propre à $G$ : la somme n'a sa place nulle part.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : polynômes de degrés différents', sujet: r`Soient $P$, $Q$ et $R$ trois polynômes, avec $\deg P < \deg Q < \deg R$ et $P \neq 0$. On veut démontrer que la famille $(P, Q, R)$ est libre.`,
      etapes: [r`On suppose $aP + bQ + cR = 0$, avec $a, b, c \in \mathbb{R}$.`, r`Si $c$ n'était pas nul, ce polynôme aurait le même degré que $R$ et ne serait pas nul. Donc $c = 0$.`, r`Il reste $aP + bQ = 0$. Le même argument avec $Q$ donne $b = 0$.`, r`Il ne reste plus que $aP = 0$. Comme $P \neq 0$, on obtient $a = 0$.`, r`Les trois coefficients sont nuls : la famille est libre.`],
      retenir: r`On élimine les coefficients en partant du plus haut degré.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : ajouter un vecteur à une famille libre', sujet: r`Soit $(v_1, \dots, v_p)$ une famille libre et $w$ un vecteur qui n'est **pas** dans $\text{Vect}(v_1, \dots, v_p)$. On veut démontrer que $(v_1, \dots, v_p, w)$ est libre.`,
      etapes: [r`On suppose $\lambda_1v_1 + \dots + \lambda_pv_p + \mu w = 0$.`, r`Si $\mu \neq 0$, on isole $w$ : $w = -\dfrac{\lambda_1}{\mu}v_1 - \dots - \dfrac{\lambda_p}{\mu}v_p$.`, r`Cette écriture place $w$ dans $\text{Vect}(v_1, \dots, v_p)$, ce qui est exclu. Donc $\mu = 0$.`, r`L'égalité de départ devient alors $\lambda_1v_1 + \dots + \lambda_pv_p = 0$.`, r`Comme $(v_1, \dots, v_p)$ est libre, tous les $\lambda_i$ sont nuls. La nouvelle famille est donc libre.`],
      retenir: r`C'est l'étape qui permet de compléter une famille libre en une base.`
    })
  ])();

  const suitEV1 = () => {
    const a = pick([1, 2, 3, -1, -2]), b = pick([1, 2, 3, -1, -2, 4].filter((x) => x !== a)), A = rnd(-4, 5, [0]), B = rnd(-4, 5, [0]), s = a + b, p = a * b, P = (x) => (x === 1 ? 'v_n = 1' : x < 0 ? `v_n = (${x})^n` : `v_n = ${x}^n`);
    if (!s) return suitEV1();
    return exo({
      title: 'Coordonnées d\'une suite récurrente dans une base', skill: 'Décomposer une suite dans une base d\'un espace de suites', statement: r`L'espace $E$ des suites réelles telles que $u_{n+2} = ${lin([[s, 'u_{n+1}'], [-p, 'u_n']])}$ pour tout $n \in \mathbb{N}$ est de dimension $2$. Les suites $${P(a)}$ et $${P(b).replace('v_n', 'w_n')}$ forment une base de $E$.

La suite $(u_n)$ est dans $E$, avec $u_0 = ${A + B}$ et $u_1 = ${A * a + B * b}$. **Donner ses coordonnées $(\alpha, \beta)$ dans cette base.**

*Écrire $(\alpha ; \beta)$, avec $u_n = \alpha v_n + \beta w_n$, sans les lettres.*`,
      answer: `(${A} ; ${B})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Une suite de $E$ est entièrement déterminée par ses deux premiers termes.`, hint2: r`Écris $u_n = \alpha v_n + \beta w_n$ pour $n = 0$ et pour $n = 1$.`,
      solution: r`On écrit $u_n = \alpha v_n + \beta w_n$ pour $n = 0$ et $n = 1$ : $${sysMAT([[r`\alpha + \beta`, A + B], [lin([[a, r`\alpha`], [b, r`\beta`]]), A * a + B * b]])}$

On trouve $\alpha = ${A}$ et $\beta = ${B}$.

**Pourquoi deux termes suffisent-ils ?** La suite $\alpha v + \beta w$ est dans $E$ et a les mêmes deux premiers termes que $(u_n)$. La relation de récurrence donne alors tous les autres : les deux suites sont égales.`
    });
  };

  const racdEV1 = () => {
    const a = rnd(-3, 3, [0, 1, -1]) || 2, al = rnd(-4, 4, [0]), be = rnd(-3, 4, [0]), c = pick([a + 1, a - 1]), P0 = al * a * a, Pc = (al + be * c) * (c - a) ** 2, t = lin([[1, 'X'], [-a, '']]);
    return exo({
      title: 'Polynômes ayant une racine double imposée', skill: 'Trouver une base d\'un sous-espace de polynômes et l\'utiliser', statement: r`$F$ est l'ensemble des polynômes $P \in \mathbb{R}_3[X]$ tels que $P(${a}) = P'(${a}) = 0$. Une base de $F$ est $\big((${t})^2,\ X(${t})^2\big)$.

Le polynôme $P \in F$ vérifie $P(0) = ${P0}$ et $P(${c}) = ${Pc}$. **Donner ses coordonnées $(\alpha, \beta)$ dans cette base.**

*Écrire $(\alpha ; \beta)$, sans les lettres.*`,
      answer: `(${al} ; ${be})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Écris $P = (\alpha + \beta X)(${t})^2$.`, hint2: r`$P(0) = ${a * a}\alpha$. Utilise ensuite $P(${c})$.`,
      solution: r`$${a}$ est racine double de $P$, donc $(${t})^2$ divise $P$ : $P = (\alpha + \beta X)(${t})^2$, ce qui justifie la base donnée.

• $P(0) = ${a * a}\alpha = ${P0}$, donc $\alpha = ${al}$.
• $P(${c}) = \alpha ${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}\beta = ${Pc}$, car $(${c} - ${par(a)})^2 = 1$. Donc $\beta = ${be}$.

Ainsi $P = (${lin([[al, ''], [be, 'X']])})(${t})^2$.`
    });
  };

  Object.assign(G, {
    'complement_L1-EV1'(tier) {
      return tire(tier, {
        1: [combEV1, figEV1, sevEV1],
        2: [eqEV1, polEV1, figEV1, sevEV1, completEV1],
        3: [decEV1, nbdimEV1, interEV1, completEV1, jugerEV1, erreurEV1, ordreEV1],
        4: [suitEV1, racdEV1, decEV1, ordreEV1, jugerEV1]
      });
    }
  });

  // ===================================================================== L1-APP : applications linéaires
  const basesAPP = [[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 1], [0, 1]], [[1, 0], [1, 1]], [[1, 2], [1, 1]], [[1, -1], [0, 1]], [[2, 1], [3, 2]], [[1, -1], [-1, 2]], [[3, 1], [2, 1]], [[1, 2], [0, 1]]]; // bases du plan de déterminant 1 ou -1
  const cb2APP = (a, u, b, v) => [a * u[0] + b * v[0], a * u[1] + b * v[1]];

  const imgAPP = () => {
    const [e, f] = pick(basesAPP), U = vaEV1(2, -4, 5), W = vaEV1(2, -4, 5), a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), x = cb2APP(a, e, b, f), y = cb2APP(a, U, b, W), direct = rnd(0, 1);
    if (Math.max(...x.map(Math.abs)) > 15) return imgAPP();
    return exo({
      title: 'Image d\'un vecteur à partir de deux images', skill: 'Utiliser la linéarité', statement: r`$u : \mathbb{R}^2 \to \mathbb{R}^2$ est linéaire, avec $u(${e.join(', ')}) = ${vec(U)}$ et $u(${f.join(', ')}) = ${vec(W)}$.

**Calculer $u(${x.join(', ')})$.**${direct ? r` On donne $${vec(x)} = ${lin([[a, vec(e)], [b, vec(f)]])}$.` : ''}

*Écrire $(x ; y)$.*`,
      answer: `(${y.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Écris $${vec(x)}$ comme une combinaison linéaire des deux vecteurs dont on connaît l'image.`, hint2: r`Si $x = ae + bf$, alors $u(x) = au(e) + bu(f)$.`,
      solution: r`$${vec(x)} = ${lin([[a, vec(e)], [b, vec(f)]])}$.

Par linéarité, $u(${x.join(', ')}) = ${lin([[a, vec(U)], [b, vec(W)]])} = ${vec(y)}$.

On n'a pas eu besoin de la matrice de $u$ : une application linéaire est déterminée par les images d'une base.`
    });
  };

  const LIN_BANQUE = [
    [r`$f(x, y) = (2x - y,\ x + 3y)$`, true, r`Chaque coordonnée est une expression du premier degré sans terme constant.`], [r`$f(x, y) = (y,\ x)$`, true, r`C'est l'application de matrice $${mat([[0, 1], [1, 0]])}$.`], [r`$f(x, y) = (0,\ x + y)$`, true, r`Une coordonnée nulle est permise : la matrice est $${mat([[0, 0], [1, 1]])}$.`], [r`$f(x, y) = \big((x + y)^2 - (x - y)^2 - 4xy,\ x\big)$`, true, r`La première coordonnée est nulle après simplification : $f(x, y) = (0, x)$.`], [r`$f(x, y) = (\sqrt{2}\,x,\ -y)$`, true, r`Les coefficients peuvent être des réels quelconques.`],
    [r`$f(x, y) = (x + 1,\ y)$`, false, r`$f(0, 0) = (1, 0) \neq (0, 0)$.`], [r`$f(x, y) = (xy,\ y)$`, false, r`$f(2, 2) = (4, 2)$, mais $2f(1, 1) = (2, 2)$.`], [r`$f(x, y) = (|x|,\ y)$`, false, r`$f(-1, 0) = (1, 0)$, mais $-f(1, 0) = (-1, 0)$.`], [r`$f(x, y) = (x^2,\ y^2)$`, false, r`$f(2, 0) = (4, 0)$, mais $2f(1, 0) = (2, 0)$.`], [r`$f(x, y) = (\sin x,\ y)$`, false, r`$f(\pi, 0) = (0, 0)$, mais $2f\left(\frac{\pi}{2}, 0\right) = (2, 0)$.`]
  ];
  const linAPP = () => juger({ titre: 'Reconnaître une application linéaire', competence: 'Vérifier la linéarité', sujet: r`Une proposition est juste si l'application $f : \mathbb{R}^2 \to \mathbb{R}^2$ est **linéaire**.`, indice: r`Commence par calculer $f(0, 0)$, puis compare $f(2x, 2y)$ et $2f(x, y)$.`, indice2: r`$f$ est linéaire si et seulement si chaque coordonnée peut s'écrire $ax + by$. Simplifie avant de conclure.` }, LIN_BANQUE);

  const figAPP = () => {
    const [a, b] = pick([[[1, 0], [1, 1]], [[1, 1], [-1, 1]], [[2, 1], [0, 1]], [[1, 1], [0, 1]], [[1, 0], [-1, 1]], [[2, 1], [-1, 1]], [[1, 2], [1, 0]], [[1, -1], [1, 0]], [[0, 1], [2, 1]]]), p = rnd(-2, 3, [0]), q = rnd(-2, 2, [0]), M = cb2APP(p, a, q, b), sym = rnd(0, 1), P = [p * a[0], p * a[1]], R = sym ? [2 * P[0] - M[0], 2 * P[1] - M[1]] : P, sg = (n) => String(n).replace('-', '−');
    if (Math.max(...M.map(Math.abs), ...R.map(Math.abs)) > 4) return figAPP();
    const bout = (v) => { const t = 4 / Math.max(Math.abs(v[0]), Math.abs(v[1])); return [v[0] * t, v[1] * t]; };
    const fig = repere({
      x: [-4, 4], y: [-4, 4], ux: 32, uy: 32, titre: `Deux droites passant par l'origine : D, qui passe par le point (${sg(a[0])} ; ${sg(a[1])}), et D', qui passe par le point (${sg(b[0])} ; ${sg(b[1])}). Le point M a pour coordonnées (${sg(M[0])} ; ${sg(M[1])}).`,
      corps: (X, Y) => [[a, BLEU, 'D'], [b, VERT, 'D\'']].map(([v, c, n]) => { const t = bout(v), L = Math.hypot(...t), s = t[0] ? 14 / L : -14 / L; return `<line x1="${X(-t[0])}" y1="${Y(-t[1])}" x2="${X(t[0])}" y2="${Y(t[1])}" stroke="${c}" stroke-width="2.2"/><text x="${(X(t[0] * 0.86) - s * t[1]).toFixed(1)}" y="${(Y(t[1] * 0.86) - s * t[0] + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${c}">${n}</text>`; }).join('') + point(X, Y, ...M) + `<text x="${X(M[0]) + (M[0] > 3 ? -21 : 7)}" y="${Y(M[1]) - 7}" font-size="15" font-weight="700" fill="${ROUGE}">M</text>`
    });
    return exo({
      title: 'Projection et symétrie sur un dessin', skill: 'Construire l\'image d\'un point par une projection ou une symétrie', statement: `Les droites $D$ (bleue) et $D'$ (verte) sont supplémentaires dans $\\mathbb{R}^2$.\n\n${fig}\n\n**Quelles sont les coordonnées de l'image de $M$ par la ${sym ? 'symétrie par rapport à $D$, parallèlement à $D\'$' : 'projection sur $D$, parallèlement à $D\'$'} ?**\n\n*Écrire $(x ; y)$.*`,
      answer: `(${R.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Trace par $M$ la parallèle à $D'$ : où coupe-t-elle $D$ ?`, hint2: sym ? r`Si $M = f + g$ avec $f \in D$ et $g \in D'$, le symétrique est $f - g$ : on dépasse $D$ d'autant.` : r`Écris $M = f + g$ avec $f \in D$ et $g \in D'$. L'image est $f$.`,
      solution: r`$D = \text{Vect}\big(${vec(a)}\big)$ et $D' = \text{Vect}\big(${vec(b)}\big)$. On décompose $M = ${vec(M)} = ${lin([[p, vec(a)], [q, vec(b)]])}$.

${sym ? r`La symétrie garde la partie dans $D$ et change le signe de la partie dans $D'$ : l'image est $${vec(P)} - ${vec([q * b[0], q * b[1]])} = ${vec(R)}$.` : r`La projection garde la partie dans $D$ : l'image est $${p === 1 ? '' : `${lin([[p, vec(a)]])} = `}${vec(R)}$.`} La projection n'est pas forcément orthogonale : la direction $D'$ compte.`
    });
  };

  const noyAPP = () => {
    const k = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), 1], L = () => { const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]); return [a, b, -a * k[0] - b * k[1]]; }, l1 = L(), l2 = L(), s = rnd(-2, 2, [0]), l3 = l1.map((x, i) => x + s * l2[i]), M = [l1, l2, l3];
    if (!vsEV1(l1, l2).some(Boolean) || Math.max(...M.flat().map(Math.abs)) > 12) return noyAPP();
    return exo({
      title: 'Vecteur directeur d\'un noyau', skill: 'Calculer un noyau', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^3$ de matrice $A = ${mat(M)}$ dans la base canonique. Son noyau est la droite engendrée par un vecteur $(a, b, 1)$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${k[0]} ; ${k[1]})`, placeholder: '(a ; b)', hint1: r`Le noyau est l'ensemble des solutions de $AX = 0$.`, hint2: r`Remplace $X$ par la colonne de coefficients $a$, $b$, $1$ et résous avec deux des trois équations.`,
      solution: r`On résout $AX = 0$ avec $X$ de coefficients $a$, $b$, $1$. Les deux premières lignes donnent $${sysMAT([l1, l2].map((l) => [lin([[l[0], 'a'], [l[1], 'b']]), -l[2]]))}$

On trouve $a = ${k[0]}$ et $b = ${k[1]}$. La troisième équation est une conséquence des deux premières, car $L_3 = ${lin([[1, 'L_1'], [s, 'L_2']])}$.

$\text{Ker}(u) = \text{Vect}\big(${vec(k)}\big)$ est de dimension $1$, donc $\text{rg}(u) = 3 - 1 = 2$ : $u$ n'est ni injectif, ni surjectif.`
    });
  };

  const imeqAPP = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), C = () => { const x = rnd(-3, 3), y = rnd(-3, 3); return [x, y, -a * x - b * y]; }, c1 = C(), c2 = C(), s = pick([1, -1]), t = pick([1, -1, 2]), c3 = cbEV1(s, c1, t, c2), M = [0, 1, 2].map((i) => [c1[i], c2[i], c3[i]]);
    if (!vsEV1(c1, c2).some(Boolean) || Math.max(...M.flat().map(Math.abs)) > 14) return imeqAPP();
    return exo({
      title: 'Équation d\'une image', skill: 'Trouver une équation de l\'image d\'un endomorphisme', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^3$ de matrice $A = ${mat(M)}$ dans la base canonique. Son image est un plan d'équation $ax + by + z = 0$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`L'image est engendrée par les colonnes de $A$.`, hint2: r`Deux colonnes non colinéaires vérifient l'équation : cela donne deux équations d'inconnues $a$ et $b$.`,
      solution: r`$\text{Im}(u)$ est engendrée par les trois colonnes, et $C_3 = ${lin([[s, 'C_1'], [t, 'C_2']])}$ : les deux premières suffisent.

Elles vérifient l'équation : $${sysMAT([c1, c2].map((c) => [lin([[c[0], 'a'], [c[1], 'b']]), -c[2]]))}$ On trouve $a = ${a}$ et $b = ${b}$.

$\text{Im}(u)$ est donc le plan d'équation $${lin([[a, 'x'], [b, 'y'], [1, 'z']])} = 0$.`
    });
  };

  const matprojAPP = () => {
    const [a, b] = pick(basesAPP), d = a[0] * b[1] - a[1] * b[0], sym = rnd(0, 1), P = [[a[0] * b[1] / d, -a[0] * b[0] / d], [a[1] * b[1] / d, -a[1] * b[0] / d]].map((l) => l.map((x) => x + 0)), S = P.map((l, i) => l.map((x, j) => 2 * x - (i === j ? 1 : 0))), M = sym ? S : P, j = rnd(0, 1), c1 = b[1] / d, c2 = -a[1] / d, e = j ? [-b[0] / d, a[0] / d] : [c1, c2], ej = j ? [0, 1] : [1, 0];
    return exo({
      title: `Colonne de la matrice d'une projection ou d'une symétrie`, skill: 'Écrire la matrice d\'une projection ou d\'une symétrie', statement: r`Dans $\mathbb{R}^2$, $D = \text{Vect}\big(${vec(a)}\big)$ et $D' = \text{Vect}\big(${vec(b)}\big)$. $M$ est la matrice, dans la base canonique, de la ${sym ? 'symétrie par rapport à' : 'projection sur'} $D$, parallèlement à $D'$.

**Donner la ${j ? 'seconde' : 'première'} colonne de $M$, de haut en bas.**

*Écrire un couple $(x ; y)$.*`,
      answer: `(${M[0][j] + 0} ; ${M[1][j] + 0})`, placeholder: '(x ; y)', hint1: r`Cette colonne contient les coordonnées de l'image de $${vec(ej)}$.`, hint2: r`Décompose $${vec(ej)}$ sur $${vec(a)}$ et $${vec(b)}$, puis applique la définition de la ${sym ? 'symétrie : $f + g \\mapsto f - g$' : 'projection : $f + g \\mapsto f$'}.`,
      solution: r`On décompose : $${vec(ej)} = ${lin([[e[0], vec(a)], [e[1], vec(b)]])}$.

L'image est $${sym ? lin([[e[0], vec(a)], [-e[1], vec(b)]]) : e[0] ? lin([[e[0], vec(a)]]) : '(0, 0)'}${Math.abs(e[0]) === 1 && !sym && e[0] > 0 ? '' : e[0] || sym ? ` = ${vec([M[0][j] + 0, M[1][j] + 0])}` : ''}$ : ce sont les coefficients de la colonne.

**Contrôle.** ${sym ? r`On doit avoir $M^2 = I_2$ et $\text{tr}(M) = 1 - 1 = 0$` : r`On doit avoir $M^2 = M$ et $\text{tr}(M) = 1$, la dimension de $D$`}. Ici, $M = ${mat(M)}$.`
    });
  };

  const diagAPP = () => {
    const [e, f] = pick(basesAPP), d = e[0] * f[1] - e[1] * f[0], l = rnd(-3, 4), m = rnd(-3, 4, [l]), A = [[(l * e[0] * f[1] - m * f[0] * e[1]) / d, (m - l) * e[0] * f[0] / d], [(l - m) * e[1] * f[1] / d, (m * e[0] * f[1] - l * f[0] * e[1]) / d]].map((x) => x.map((y) => y + 0));
    return { e, f, l, m, A };
  };
  const changeAPP = () => {
    const { e, f, l, m, A } = diagAPP();
    return exo({
      title: 'Matrice diagonale dans une base bien choisie', skill: 'Calculer la matrice d\'un endomorphisme dans une nouvelle base', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^2$ de matrice $A = ${mat(A)}$ dans la base canonique. On pose $e'_1 = ${vec(e)}$ et $e'_2 = ${vec(f)}$. Dans la base $(e'_1, e'_2)$, la matrice de $u$ est $${mat([['\\lambda', 0], [0, '\\mu']])}$.

**Donner le couple $(\lambda, \mu)$.**

*Écrire $(\lambda ; \mu)$, sans les lettres.*`,
      answer: `(${l} ; ${m})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`On n'a pas besoin de calculer $P^{-1}AP$ : lis ce que veut dire la première colonne.`, hint2: r`$u(e'_1) = \lambda e'_1$ et $u(e'_2) = \mu e'_2$. Calcule $A$ fois la colonne de $e'_1$.`,
      solution: r`Les colonnes donnent les images des vecteurs de la base : $u(e'_1) = \lambda e'_1$ et $u(e'_2) = \mu e'_2$.

• $u(${e.join(', ')}) = ${vec([l * e[0], l * e[1]])}$${l === 1 ? '' : r`, c'est-à-dire $${l === 0 ? r`0 \times ` : lin([[l, '']]) === '-1' ? '-' : l}${vec(e)}$`}, donc $\lambda = ${l}$.
• $u(${f.join(', ')}) = ${vec([m * f[0], m * f[1]])}$${m === 1 ? '' : r`, c'est-à-dire $${m === 0 ? r`0 \times ` : m === -1 ? '-' : m}${vec(f)}$`}, donc $\mu = ${m}$.

**Contrôle.** La trace ne dépend pas de la base : $${A[0][0]} ${pm(A[1][1])} = ${l} ${pm(m)}$.`.replace(/ [-+] 0(?= =|\$)/g, '')
    });
  };

  const iterAPP = () => {
    const { e, f, l, m, A } = diagAPP(), n = rnd(3, 6), a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), x = cb2APP(a, e, b, f), y = cb2APP(a * l ** n, e, b * m ** n, f);
    if (l * m === 0 || Math.max(...y.map(Math.abs)) > 5000 || Math.max(Math.abs(l), Math.abs(m)) < 2) return iterAPP();
    return exo({
      title: 'Itérer un endomorphisme dans une base adaptée', skill: 'Calculer une puissance d\'endomorphisme', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^2$ de matrice $A = ${mat(A)}$ dans la base canonique. On donne $u(${e.join(', ')}) = ${vec([l * e[0], l * e[1]])}$ et $u(${f.join(', ')}) = ${vec([m * f[0], m * f[1]])}$.

**Calculer $u^${n}(${x.join(', ')})$**, où $u^${n} = u \circ u \circ \dots \circ u$ ($${n}$ fois).

*Écrire $(x ; y)$.*`,
      answer: `(${y.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Compare chaque vecteur donné et son image : ils sont colinéaires.`, hint2: r`$u^${n}(${e.join(', ')}) = ${par(l)}^${n}${vec(e)}$ et $u^${n}(${f.join(', ')}) = ${par(m)}^${n}${vec(f)}$. Décompose $${vec(x)}$ sur ces deux vecteurs.`,
      solution: r`On pose $e = ${vec(e)}$ et $f = ${vec(f)}$ : $u(e) = ${lin([[l, 'e']])}$ et $u(f) = ${lin([[m, 'f']])}$. Donc $u^${n}(e) = ${lin([[l ** n, 'e']])}$ et $u^${n}(f) = ${lin([[m ** n, 'f']])}$.

$${vec(x)} = ${lin([[a, 'e'], [b, 'f']])}$, donc $u^${n}(${x.join(', ')}) = ${lin([[a * l ** n, 'e'], [b * m ** n, 'f']])} = ${vec(y)}$.

On évite ainsi de calculer $A^${n}$.`
    });
  };

  const invAPP = () => {
    const a = rnd(-4, 5, [0]), b = rnd(-6, 6, [0]);
    return exo({
      title: 'Inverse d\'un endomorphisme par une relation', skill: 'Inverser un endomorphisme avec un polynôme annulateur', statement: r`$u$ est un endomorphisme de $E$ tel que $${lin([[1, 'u^2'], [-a, 'u'], [-b, r`\mathrm{id}`]])} = 0$ (avec $u^2 = u \circ u$). Alors $u$ est bijectif et $u^{-1} = \alpha u + \beta\,\mathrm{id}$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, sans les lettres, avec des entiers ou des fractions.*`,
      answer: `(${ft(1, b)} ; ${ft(-a, b)})`, placeholder: 'Ex. : (1/3 ; -2/3)', hint1: r`Isole le terme en $\mathrm{id}$, puis mets $u$ en facteur de l'autre côté.`, hint2: r`$u \circ (${lin([[1, 'u'], [-a, r`\mathrm{id}`]])}) = ${lin([[b, r`\mathrm{id}`]])}$. Il reste à diviser.`,
      solution: r`La relation s'écrit $u \circ (${lin([[1, 'u'], [-a, r`\mathrm{id}`]])}) = ${lin([[b, r`\mathrm{id}`]])}$. On divise par $${b}$ : $u \circ \left[${fr(1, b)}(${lin([[1, 'u'], [-a, r`\mathrm{id}`]])})\right] = \mathrm{id}$. L'égalité est aussi vraie dans l'autre sens, car $u$ commute avec $u$ et avec $\mathrm{id}$.

Donc $u$ est bijectif et $u^{-1} = ${fr(1, b)}(${lin([[1, 'u'], [-a, r`\mathrm{id}`]])})$ : $\alpha = ${fr(1, b)}$ et $\beta = ${fr(-a, b)}$.`
    });
  };

  const nilAPP = () => {
    const c = pick([[3, 2], [4, 1], [2, 2, 1], [3, 1, 1], [4, 2], [3, 3], [3, 2, 1], [2, 2, 2], [5, 1]]), n = c.reduce((a, b) => a + b, 0), E = G.shuffle(Array.from({ length: n }, (_, i) => i + 1)), im = {}; let i = 0; const ch = [];
    for (const L of c) { const z = E.slice(i, i + L); z.forEach((x, j) => { im[x] = j ? z[j - 1] : 0; }); ch.push(z); i += L; }
    const k = rnd(1, Math.max(1, c[0] - 1)), quoi = rnd(0, 2), dim = c.reduce((s, L) => s + Math.min(L, k), 0), idx = c[0], up = k === 1 ? 'u' : `u^${k}`;
    return exo({
      title: 'Endomorphisme nilpotent donné sur une base', skill: 'Étudier les noyaux des puissances d\'un endomorphisme', statement: r`$(e_1, \dots, e_${n})$ est une base de $E$. L'endomorphisme $u$ vérifie ${Object.entries(im).map(([x, y]) => `$u(e_${x}) = ${y ? `e_${y}` : 0}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.

**${quoi ? r`Quelle est la dimension de $\text{Ker}(${up})$ ?` : r`Quel est le plus petit entier $p \ge 1$ tel que $u^p = 0$ ?`}**`,
      answer: String(quoi ? dim : idx), placeholder: 'Un entier', hint1: r`Applique $u$ plusieurs fois à chaque vecteur de la base : on obtient des chaînes qui finissent par $0$.`, hint2: quoi ? r`Compte les vecteurs de la base qui sont envoyés sur $0$ après ${k === 1 ? 'une application' : `$${k}$ applications`} de $u$.` : r`$u^p = 0$ si et seulement si $u^p$ annule tous les vecteurs de la base.`,
      solution: r`Les chaînes sont : ${ch.map((z) => `$${z.slice().reverse().map((x) => `e_${x}`).join(r` \mapsto `)} \\mapsto 0$`).join(' ; ')}.

${quoi ? r`$${up}$ envoie chaque vecteur ${k === 1 ? 'sur le suivant de sa chaîne' : `$${k}$ crans plus loin dans sa chaîne`}. Les vecteurs de la base envoyés sur $0$ sont les ${k === 1 ? 'derniers' : `$${k}$ derniers`} de chaque chaîne (ou toute la chaîne si elle est plus courte) : il y en a $${dim}$. Les autres ont pour images des vecteurs distincts de la base, donc une famille libre.

Donc $\text{rg}(${up}) = ${n - dim}$ et $\dim\text{Ker}(${up}) = ${n} - ${n - dim} = ${dim}$.` : r`La plus longue chaîne contient $${idx}$ vecteurs : il faut appliquer $${idx}$ fois $u$ pour annuler son premier vecteur. Donc $u^${idx} = 0$, mais $u^${idx - 1} \neq 0$ : $p = ${idx}$.`}`
    });
  };

  const formeAPP = () => {
    const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0]), c = rnd(-4, 5, [0]), T = pick([[[1, 1, 0], [0, 1, 1], [1, 0, 1]], [[1, 1, 1], [1, 1, 0], [1, 0, 0]], [[1, 0, 1], [0, 1, 1], [0, 0, 1]], [[1, 1, 1], [0, 1, 2], [0, 0, 1]], [[1, -1, 0], [0, 1, -1], [1, 1, 1]]]), V3 = T.map((v) => a * v[0] + b * v[1] + c * v[2]);
    return exo({
      title: 'Retrouver une forme linéaire', skill: 'Déterminer une forme linéaire par ses valeurs sur une base', statement: r`$\varphi : \mathbb{R}^3 \to \mathbb{R}$ est une forme linéaire, donc $\varphi(x, y, z) = ax + by + cz$. On donne ${T.map((v, i) => `$\\varphi(${v.join(', ')}) = ${V3[i]}$`).join(', ').replace(/, ([^,]*,[^,]*,[^,]*)$/, ' et $1')}.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Chaque valeur donne une équation d'inconnues $a$, $b$ et $c$.`, hint2: r`Combine les équations (somme ou différence) pour isoler un coefficient à la fois.`,
      solution: r`Les trois valeurs donnent $${sysMAT(T.map((v, i) => [lin([[v[0], 'a'], [v[1], 'b'], [v[2], 'c']]), V3[i]]))}$

La résolution donne $a = ${a}$, $b = ${b}$ et $c = ${c}$.

Comme les trois vecteurs forment une base de $\mathbb{R}^3$, $\varphi$ est entièrement déterminée. Son noyau est le plan d'équation $${lin([[a, 'x'], [b, 'y'], [c, 'z']])} = 0$ : un hyperplan de $\mathbb{R}^3$.`
    });
  };

  const APP_BANQUE = [
    [r`Si $u$ est injective et $(v_1, \dots, v_p)$ est libre, alors $(u(v_1), \dots, u(v_p))$ est libre.`, true, r`Si $\sum \lambda_iu(v_i) = 0$, alors $\sum \lambda_iv_i \in \text{Ker}(u) = \{0\}$, donc les $\lambda_i$ sont nuls.`], [r`Si $\dim E > \dim F$, alors $u : E \to F$ n'est pas injective.`, true, r`$\text{rg}(u) \le \dim F < \dim E$, donc le noyau n'est pas réduit à $\{0\}$.`], [r`Un endomorphisme injectif de $E$ est bijectif.`, true, r`$E$ est de dimension finie : le théorème du rang donne $\text{Im}(u) = E$.`], [r`Si $p$ est un projecteur, alors $E = \text{Ker}(p) \oplus \text{Im}(p)$.`, true, r`Tout $x$ s'écrit $x = p(x) + (x - p(x))$, et l'intersection est réduite à $\{0\}$.`],
    [r`$\text{Ker}(u) \subset \text{Ker}(v \circ u)$ pour $v$ linéaire de $F$ dans $F$.`, true, r`Si $u(x) = 0$, alors $v(u(x)) = v(0) = 0$.`], [r`Deux matrices semblables ont la même trace.`, true, r`$\text{tr}(P^{-1}AP) = \text{tr}(APP^{-1}) = \text{tr}(A)$.`], [r`Pour un endomorphisme $u$ de $E$, on a toujours $E = \text{Ker}(u) \oplus \text{Im}(u)$.`, false, r`Pour $u(x, y) = (y, 0)$, le noyau et l'image sont égaux.`],
    [r`Si $u \circ u = 0$, alors $u = 0$.`, false, r`$u(x, y) = (y, 0)$ vérifie $u \circ u = 0$ et n'est pas nul.`], [r`Si $u$ est linéaire et $(v_1, \dots, v_p)$ est libre, alors $(u(v_1), \dots, u(v_p))$ est libre.`, false, r`C'est faux pour $u = 0$. Il faut que $u$ soit injective.`], [r`Deux matrices de même trace et de même déterminant sont semblables.`, false, r`$I_2$ et $${mat([[1, 1], [0, 1]])}$ ont la même trace et le même déterminant, mais $P^{-1}I_2P = I_2$ pour toute matrice $P$.`],
    [r`Si $\dim E < \dim F$, alors $u : E \to F$ est injective.`, false, r`L'application nulle n'est pas injective. On sait seulement que $u$ n'est pas surjective.`], [r`Si $\text{rg}(u) = \text{rg}(v)$, alors $\text{Im}(u) = \text{Im}(v)$.`, false, r`$u(x, y) = (x, 0)$ et $v(x, y) = (0, y)$ ont le même rang, mais des images différentes.`]
  ];
  const jugerAPP = () => juger({ titre: 'Noyau, image et rang : juger des affirmations', competence: 'Connaître les théorèmes sur les applications linéaires', sujet: r`$E$ et $F$ sont des espaces vectoriels non nuls de dimension finie. Sauf autre indication, $u$ et $v$ sont des applications linéaires de $E$ dans $F$. Une proposition est juste si elle est toujours vraie.`, indice: r`Teste avec l'application nulle et avec $u(x, y) = (y, 0)$.`, indice2: r`Écris le théorème du rang : $\dim E = \dim\text{Ker}(u) + \text{rg}(u)$.` }, APP_BANQUE);

  const erreurAPP = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : applications linéaires', competence: 'Repérer un raisonnement incorrect sur les applications linéaires', amorce: true }, pick([
    () => {
      const p = rnd(2, 5), n = p + rnd(1, 3);
      return {
        intro: r`Soit $u : \mathbb{R}^{${n}} \to \mathbb{R}^{${p}}$ une application linéaire quelconque.`, lignes: [r`$\text{Im}(u) \subset \mathbb{R}^{${p}}$, donc $\text{rg}(u) \le ${p}$.`, r`D'après le théorème du rang, $\dim \text{Ker}(u) = ${n} - \text{rg}(u)$.`, r`Donc $\dim \text{Ker}(u) \ge ${n - p}$ : $u$ n'est pas injective.`, r`L'espace de départ est plus grand que l'espace d'arrivée, donc $u$ est surjective.`, r`Finalement, $\text{rg}(u) = ${p}$ et $\dim \text{Ker}(u) = ${n - p}$.`], fausse: 4,
        indice: r`Teste chaque ligne avec l'application nulle.`, indice2: r`Que donnent les dimensions : l'impossibilité d'être injective, ou l'obligation d'être surjective ?`, pourquoi: r`L'application nulle va aussi de $\mathbb{R}^{${n}}$ dans $\mathbb{R}^{${p}}$, et elle n'est pas surjective.`, correction: r`Quand $\dim E > \dim F$, on sait seulement que $u$ n'est **pas injective**. Elle est surjective si et seulement si $\text{rg}(u) = ${p}$, ce qui dépend de $u$.`
      };
    },
    () => {
      const k = rnd(2, 6), b = rnd(1, 4);
      return {
        intro: r`Soit $f(x, y) = (x + ${k}y,\ ${b === 1 ? '' : b}xy)$. On étudie $f : \mathbb{R}^2 \to \mathbb{R}^2$.`, lignes: [r`On calcule $f(0, 0) = (0, 0)$.`, r`L'image du vecteur nul est le vecteur nul, donc $f$ est linéaire.`, r`$f(1, 0) = (1, 0)$ et $f(0, 1) = (${k}, 0)$ : la matrice de $f$ est $${mat([[1, k], [0, 0]])}$.`, r`Cette matrice est de rang $1$ : le noyau de $f$ est une droite.`], fausse: 2,
        indice: r`Compare $f(1, 1)$ et $f(1, 0) + f(0, 1)$.`, indice2: r`« $f(0) = 0$ » est une condition nécessaire pour être linéaire. Est-elle suffisante ?`, pourquoi: r`$f(1, 1) = (${1 + k}, ${b})$, alors que $f(1, 0) + f(0, 1) = (${1 + k}, 0)$ : $f$ n'est pas linéaire.`, correction: r`Il faut vérifier $f(\lambda X + \mu Y) = \lambda f(X) + \mu f(Y)$ pour tous les vecteurs. Le terme $${b === 1 ? '' : b}xy$ l'empêche : $f$ n'a ni matrice, ni rang.`
      };
    },
    () => {
      const k = rnd(2, 6);
      return {
        intro: r`Soit $u : \mathbb{R}[X] \to \mathbb{R}[X]$ définie par $u(P) = ${k}P'$.`, lignes: [r`$u$ est linéaire, et tout polynôme $Q$ a une primitive $R$ : $Q = u\left(\frac{1}{${k}}R\right)$. Donc $u$ est surjective.`, r`$u$ est un endomorphisme surjectif, donc, d'après le théorème du rang, $u$ est injective.`, r`On conclut que $\text{Ker}(u) = \{0\}$.`], fausse: 2,
        indice: r`Que vaut $u(1)$ ?`, indice2: r`Quelle hypothèse sur l'espace de départ faut-il dans le théorème du rang ?`, pourquoi: r`Le théorème du rang demande un espace de dimension **finie**. $\mathbb{R}[X]$ est de dimension infinie.`, correction: r`$u(1) = 0$ : le noyau est l'ensemble des polynômes constants. En dimension infinie, un endomorphisme peut être surjectif sans être injectif.`
      };
    },
    () => {
      const a = rnd(2, 5), b = rnd(1, 5);
      return {
        intro: r`Soit $u(x, y) = (x + y,\ ${a}x + ${a}y)$ et $v = (${b}, -${b})$. On veut montrer que $u$ est injectif.`, lignes: [r`$u$ est linéaire, donc $u(0, 0) = (0, 0)$.`, r`Donc $(0, 0)$ est dans $\text{Ker}(u)$.`, r`Ainsi $\text{Ker}(u) = \{(0, 0)\}$, et $u$ est injectif.`, r`D'après le théorème du rang, $\text{rg}(u) = 2$.`], fausse: 3,
        indice: r`Calcule $u(${b}, -${b})$.`, indice2: r`Le vecteur nul est dans le noyau de **toute** application linéaire.`, pourquoi: r`On a montré $\{0\} \subset \text{Ker}(u)$, ce qui est toujours vrai. Il fallait prouver l'autre inclusion, et elle est fausse : $u(${b}, -${b}) = (0, 0)$.`, correction: r`$\text{Ker}(u) = \text{Vect}\big((1, -1)\big)$ : $u$ n'est pas injectif.`
      };
    },
    () => {
      const l = rnd(2, 5);
      return {
        intro: r`Soit $u$ un endomorphisme de $\mathbb{R}^2$ tel que $u^2 = ${l}u$, avec $u^2 = u \circ u$.`, lignes: [r`$u^2 - ${l}u = 0$, donc $u \circ (u - ${l}\,\mathrm{id}) = 0$.`, r`Donc, pour tout $x$, $u(x) - ${l}x$ est dans $\text{Ker}(u)$.`, r`Un produit nul a un facteur nul : $u = 0$ ou $u = ${l}\,\mathrm{id}$.`, r`Dans les deux cas, $u$ multiplie tous les vecteurs par un même nombre.`], fausse: 3,
        indice: r`Teste avec $u(x, y) = (${l}x, 0)$.`, indice2: r`$u \circ v = 0$ signifie seulement $\text{Im}(v) \subset \text{Ker}(u)$.`, pourquoi: r`$u(x, y) = (${l}x, 0)$ vérifie $u^2 = ${l}u$, mais n'est ni nul ni égal à $${l}\,\mathrm{id}$.`, correction: r`On obtient $\text{Im}(u - ${l}\,\mathrm{id}) \subset \text{Ker}(u)$. Ici, $\frac{1}{${l}}u$ est un projecteur : il peut projeter sur n'importe quel sous-espace.`
      };
    },
    () => {
      const [e, f] = pick(basesAPP.slice(0, 2)), n = [f, e][0] && [[f[1], -f[0]], [-e[1], e[0]]];
      return {
        intro: r`$A$ est la matrice de $u$ dans la base canonique. La base $\mathcal{B}'$ est formée de $e'_1 = ${vec(e)}$ et $e'_2 = ${vec(f)}$. On cherche la matrice $A'$ de $u$ dans $\mathcal{B}'$.`, lignes: [r`La matrice de passage de la base canonique à $\mathcal{B}'$ est $P = ${mat([[e[0], f[0]], [e[1], f[1]]])}$.`, r`$\det(P) = ${e[0] * f[1] - e[1] * f[0]}$, donc $P$ est inversible et $P^{-1} = ${mat([[f[1], -f[0]], [-e[1], e[0]]])}$.`, r`La formule de changement de base donne $A' = PAP^{-1}$.`, r`On calcule donc $PA$, puis on multiplie le résultat à droite par $P^{-1}$.`], fausse: 3,
        indice: r`Teste la formule : dans $A'$, la première colonne doit contenir les coordonnées de $u(e'_1)$ dans $\mathcal{B}'$.`, indice2: r`Lis le produit de droite à gauche : on part des coordonnées dans $\mathcal{B}'$. Quelle matrice donne les anciennes coordonnées ?`, pourquoi: r`$X = PX'$ donne les anciennes coordonnées en fonction des nouvelles : c'est $P$ qui agit en premier, donc à droite.`, correction: r`$Y = AX$ s'écrit $PY' = APX'$, donc $Y' = P^{-1}APX'$ et $A' = P^{-1}AP$.`
      };
    }
  ])()));

  const ordreAPP = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : injectivité et noyau', sujet: r`Soit $u : E \to F$ linéaire. On suppose $\text{Ker}(u) = \{0\}$ et on veut démontrer que $u$ est injective.`,
      etapes: [r`Soient $x$ et $x'$ dans $E$ tels que $u(x) = u(x')$.`, r`On soustrait : $u(x) - u(x') = 0$.`, r`Par linéarité, cette différence est $u(x - x')$. Donc $u(x - x') = 0$.`, r`Le vecteur $x - x'$ est ainsi dans $\text{Ker}(u)$, qui ne contient que $0$.`, r`On obtient $x - x' = 0$, c'est-à-dire $x = x'$ : $u$ est injective.`],
      retenir: r`La linéarité ramène l'égalité de deux images à une équation $u(y) = 0$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : noyau et image d\'un projecteur', sujet: r`Soit $p$ un endomorphisme de $E$ tel que $p \circ p = p$. On veut démontrer que $E = \text{Ker}(p) \oplus \text{Im}(p)$, en commençant par la somme.`,
      etapes: [r`**Somme.** Soit $x \in E$. On écrit $x = \big(x - p(x)\big) + p(x)$.`, r`Le second terme de cette écriture est dans $\text{Im}(p)$. Le premier est dans $\text{Ker}(p)$, car $p\big(x - p(x)\big) = p(x) - p(p(x)) = 0$. Donc $E = \text{Ker}(p) + \text{Im}(p)$.`, r`**Intersection.** Il reste à montrer que la somme est directe. Soit $y \in \text{Ker}(p) \cap \text{Im}(p)$.`, r`Comme $y$ est dans l'image, il existe $z \in E$ tel que $y = p(z)$.`, r`On applique $p$ à $y = p(z)$ : $p(y) = p(p(z)) = p(z) = y$.`, r`Or $p(y) = 0$, car $y$ est aussi dans le noyau. Donc $y = 0$ et la somme est directe.`],
      retenir: r`L'écriture $x = (x - p(x)) + p(x)$ est à connaître.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : image d\'une famille libre', sujet: r`Soit $u : E \to F$ une application linéaire **injective** et $(v_1, \dots, v_p)$ une famille libre de $E$. On veut démontrer que $(u(v_1), \dots, u(v_p))$ est libre.`,
      etapes: [r`On suppose $\lambda_1u(v_1) + \dots + \lambda_pu(v_p) = 0$.`, r`Par linéarité, cette égalité s'écrit $u(\lambda_1v_1 + \dots + \lambda_pv_p) = 0$.`, r`Le vecteur $\lambda_1v_1 + \dots + \lambda_pv_p$ est donc dans $\text{Ker}(u)$. Comme $u$ est injective, il est nul.`, r`Cette combinaison nulle des $v_i$ a tous ses coefficients nuls, car $(v_1, \dots, v_p)$ est libre.`, r`On a donc $\lambda_1 = \dots = \lambda_p = 0$ : la famille des images est libre.`],
      retenir: r`Chaque hypothèse sert une fois : linéarité, puis injectivité, puis liberté.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : famille d\'un endomorphisme nilpotent', sujet: r`Soit $u$ un endomorphisme de $E$ et $x \in E$ tels que $u^3 = 0$ et $u^2(x) \neq 0$. On veut démontrer que $(x, u(x), u^2(x))$ est libre.`,
      etapes: [r`On suppose $ax + bu(x) + cu^2(x) = 0$.`, r`On applique $u^2$ à cette égalité. Comme $u^3 = 0$ et $u^4 = 0$, il reste $au^2(x) = 0$.`, r`Or $u^2(x) \neq 0$, donc $a = 0$, et l'égalité de départ devient $bu(x) + cu^2(x) = 0$.`, r`On applique $u$ à cette nouvelle égalité : il reste $bu^2(x) = 0$, donc $b = 0$.`, r`Il ne reste que $cu^2(x) = 0$, donc $c = 0$. Les trois coefficients sont nuls : la famille est libre.`],
      retenir: r`On applique la plus grande puissance de $u$ qui ne fait pas tout disparaître : elle isole le premier coefficient.`
    })
  ])();

  Object.assign(G, {
    'complement_L1-APP'(tier) {
      return tire(tier, {
        1: [imgAPP, linAPP, figAPP],
        2: [noyAPP, imeqAPP, figAPP, matprojAPP, linAPP],
        3: [changeAPP, matprojAPP, formeAPP, jugerAPP, erreurAPP, ordreAPP],
        4: [iterAPP, invAPP, nilAPP, jugerAPP, ordreAPP]
      });
    }
  });

  // ===================================================================== L1-GEO : géométrie du plan et de l'espace
  const scGEO = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const ptGEO = (v) => `(${v.join(' ; ')})`;
  const versGEO = (A, B) => B.map((x, i) => x - A[i]);
  const melGEO = (...L) => { const p = G.shuffle([0, 1, 2]), s = [0, 1, 2].map(() => pick([1, -1])); return L.map((v) => p.map((i, j) => s[j] * v[i])); }; // même isométrie pour tous
  const sgGEO = (n) => String(n).replace('-', '−');
  const NORMGEO = [[[1, 2, 2], 3], [[2, 3, 6], 7], [[1, 4, 8], 9], [[4, 4, 7], 9], [[2, 6, 9], 11]]; // vecteurs de norme entière
  const planGEO = (n, d) => `${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = ${d}`;

  const angGEO = () => {
    let [u, v, t] = pick([[[1, 1, 0], [0, 1, 1], 60], [[1, 1, 0], [0, -1, 1], 120], [[1, 0, 0], [1, 1, 0], 45], [[1, 0, 0], [-1, 1, 0], 135], [[1, 1, 0], [2, 1, 1], 30], [[1, 1, 0], [-2, -1, 1], 150], [[1, 2, 1], [2, 1, -1], 60], [[1, 2, 1], [-1, 1, 2], 60], [[2, 1, 2], [0, 1, 1], 45], [[1, 1, 1], [1, 1, -2], 90], [[1, 2, 2], [2, 1, -2], 90]]);
    [u, v] = melGEO(u, v); const a = rnd(1, 3), b = rnd(1, 2); u = u.map((x) => a * x); v = v.map((x) => b * x); if (rnd(0, 1)) [u, v] = [v, u];
    const s = scGEO(u, v), U = scGEO(u, u), W = scGEO(v, v), cos = { 30: r`\frac{\sqrt{3}}{2}`, 45: r`\frac{\sqrt{2}}{2}`, 60: r`\frac{1}{2}`, 90: '0', 120: r`-\frac{1}{2}`, 135: r`-\frac{\sqrt{2}}{2}`, 150: r`-\frac{\sqrt{3}}{2}` }[t];
    return exo({
      title: 'Angle de deux vecteurs de l\'espace', skill: 'Calculer un angle avec le produit scalaire', statement: r`Dans l'espace muni d'un repère orthonormé, on donne $\vec{u} = ${vec(u)}$ et $\vec{v} = ${vec(v)}$.

**Quelle est la mesure, en degrés, de l'angle entre $\vec{u}$ et $\vec{v}$ ?** (entre $0$ et $180$)`,
      answer: String(t), placeholder: 'Un nombre de degrés', hint1: r`Calcule le produit scalaire et les deux normes.`, hint2: r`$\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}$, puis reconnais une valeur remarquable.`,
      solution: r`$\vec{u} \cdot \vec{v} = ${s}$, $\|\vec{u}\|^2 = ${U}$ et $\|\vec{v}\|^2 = ${W}$.

Donc $\cos\theta = \dfrac{${s}}{\sqrt{${U} \times ${W}}} = ${cos}$ et l'angle mesure $${t}^\circ$. ${s < 0 ? 'Le produit scalaire est négatif : l\'angle est obtus.' : s ? 'Le produit scalaire est positif : l\'angle est aigu.' : 'Le produit scalaire est nul : les vecteurs sont orthogonaux.'}`
    });
  };

  const aireGEO = () => {
    const A = vaEV1(2, -3, 4), B = vaEV1(2, -3, 4), C = vaEV1(2, -3, 4), u = versGEO(A, B), v = versGEO(A, C), d = u[0] * v[1] - u[1] * v[0], pts = [A, B, C], pr = [0, 1].map((k) => [Math.min(-1, ...pts.map((p) => p[k])), Math.max(1, ...pts.map((p) => p[k]))]);
    if (Math.abs(d) < 7 || u.some((x) => !x) || v.some((x) => !x) || B[0] === C[0] || B[1] === C[1]) return aireGEO();
    const g = [0, 1].map((k) => pts.reduce((s, p) => s + p[k], 0) / 3);
    const fig = repere({
      x: pr[0], y: pr[1], ux: 36, uy: 36, titre: `Triangle ABC dans un repère orthonormé, avec A(${A.map(sgGEO).join(' ; ')}), B(${B.map(sgGEO).join(' ; ')}) et C(${C.map(sgGEO).join(' ; ')}).`,
      corps: (X, Y) => `<polygon points="${pts.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="${BLEU}" fill-opacity="0.14" stroke="${BLEU}" stroke-width="2.2"/>` + pts.map((p, i) => { const dx = p[0] - g[0], dy = p[1] - g[1], L = Math.hypot(dx, dy) || 1; return point(X, Y, ...p, ROUGE) + `<text x="${(X(p[0]) + 15 * dx / L).toFixed(1)}" y="${(Y(p[1]) - 15 * dy / L + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${NOIR}">${'ABC'[i]}</text>`; }).join('')
    });
    return exo({
      title: 'Aire d\'un triangle par un déterminant', skill: 'Calculer une aire avec un déterminant', statement: `Le repère est orthonormé, d'unité $1$.\n\n${fig}\n\n**Quelle est l'aire du triangle $ABC$ ?**`,
      answer: d % 2 ? `${Math.abs(d)}/2` : String(Math.abs(d) / 2), placeholder: 'Ex. : 15/2 ou 7,5', hint1: r`Lis les coordonnées des trois points, puis celles de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`, hint2: r`L'aire du triangle est $\frac{1}{2}\left|\det(\overrightarrow{AB}, \overrightarrow{AC})\right|$.`,
      solution: r`On lit $A${ptGEO(A)}$, $B${ptGEO(B)}$ et $C${ptGEO(C)}$. Donc $\overrightarrow{AB} = ${vec(u)}$ et $\overrightarrow{AC} = ${vec(v)}$.

$\det(\overrightarrow{AB}, \overrightarrow{AC}) = ${par(u[0])} \times ${par(v[1])} - ${par(u[1])} \times ${par(v[0])} = ${d}$.

L'aire est $\frac{1}{2} \times ${Math.abs(d)} = ${fr(Math.abs(d), 2)}$. La valeur absolue est nécessaire : le signe dépend seulement du sens de parcours.`
    });
  };

  const pvGEO = () => {
    const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4), w = vsEV1(u, v); if (w.filter(Boolean).length < 3 || u.concat(v).filter((x) => !x).length > 1) return pvGEO();
    return exo({
      title: 'Coordonnées d\'un produit vectoriel', skill: 'Calculer un produit vectoriel', statement: r`Dans l'espace muni d'une base orthonormée directe, on donne $\vec{u} = ${vec(u)}$ et $\vec{v} = ${vec(v)}$. Le produit vectoriel s'écrit $\vec{u} \wedge \vec{v} = (${w[0]}, b, c)$.

**Donner le couple $(b, c)$.**

*Écrire $(b ; c)$.*`,
      answer: `(${w[1]} ; ${w[2]})`, placeholder: '(b ; c)', hint1: r`Chaque coordonnée est un déterminant $2 \times 2$. Attention à l'ordre pour la deuxième.`, hint2: r`$(x, y, z) \wedge (x', y', z') = (yz' - zy',\ zx' - xz',\ xy' - yx')$.`,
      solution: r`• $b = zx' - xz' = ${par(u[2])} \times ${par(v[0])} - ${par(u[0])} \times ${par(v[2])} = ${w[1]}$.
• $c = xy' - yx' = ${par(u[0])} \times ${par(v[1])} - ${par(u[1])} \times ${par(v[0])} = ${w[2]}$.

**Contrôle.** Le vecteur $${vec(w)}$ doit être orthogonal à $\vec{u}$ : $${w.map((x, i) => `${par(x)} \\times ${par(u[i])}`).filter((_, i) => u[i]).join(' + ')} = 0$.`
    });
  };

  const plan3GEO = () => {
    const A = vaEV1(3, -2, 3), B = vaEV1(3, -2, 4), C = vaEV1(3, -2, 4), u = versGEO(A, B), v = versGEO(A, C); let n = vsEV1(u, v); if (n.some((x) => !x)) return plan3GEO();
    const g = pgcd(pgcd(n[0], n[1]), n[2]) * Math.sign(n[2]), n0 = n; n = n.map((x) => x / g); const d = scGEO(n, A); if (Math.max(...n.map(Math.abs)) > 9) return plan3GEO();
    return exo({
      title: 'Plan passant par trois points', skill: 'Trouver une équation d\'un plan avec un produit vectoriel', statement: r`Dans un repère orthonormé de l'espace, on donne $A${ptGEO(A)}$, $B${ptGEO(B)}$ et $C${ptGEO(C)}$. Le plan $(ABC)$ a une équation de la forme $ax + by + ${n[2] === 1 ? '' : n[2]}z = d$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${n[0]} ; ${n[1]})`, placeholder: '(a ; b)', hint1: r`Un vecteur normal au plan est orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$.`, hint2: r`Calcule $\overrightarrow{AB} \wedge \overrightarrow{AC}$, puis multiplie ce vecteur par un nombre pour que sa troisième coordonnée soit $${n[2]}$.`,
      solution: r`$\overrightarrow{AB} = ${vec(u)}$ et $\overrightarrow{AC} = ${vec(v)}$, donc $\overrightarrow{AB} \wedge \overrightarrow{AC} = ${vec(n0)}$.

${g === 1 ? 'Ce vecteur est normal au plan' : r`On divise par $${g}$ : le vecteur $${vec(n)}$ est normal au plan`}. L'équation est donc $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = d$, et le point $A$ donne $d = ${d}$.

**Contrôle.** $B$ et $C$ vérifient aussi $${planGEO(n, d)}$. Le couple est $(${n[0]} ; ${n[1]})$.`
    });
  };

  const distpGEO = () => {
    const [n0, N] = pick(NORMGEO), [n] = melGEO(n0), M = vaEV1(3, -3, 4), d = rnd(-9, 9), s = scGEO(n, M) - d; if (!s || Math.abs(s) > 60) return distpGEO();
    return exo({
      title: 'Distance d\'un point à un plan', skill: 'Calculer une distance dans l\'espace', statement: r`Dans un repère orthonormé de l'espace, on donne le plan $P$ d'équation $${planGEO(n, d)}$ et le point $M${ptGEO(M)}$.

**Quelle est la distance du point $M$ au plan $P$ ?**

*Donner un entier ou une fraction.*`,
      answer: ft(Math.abs(s), N), placeholder: 'Ex. : 7/3', hint1: r`Commence par écrire l'équation sous la forme $ax + by + cz + e = 0$ et par calculer la norme du vecteur normal.`, hint2: r`La distance est $\dfrac{|ax_M + by_M + cz_M + e|}{\sqrt{a^2 + b^2 + c^2}}$.`,
      solution: r`Le vecteur normal $${vec(n)}$ a pour norme $\sqrt{${n.map((x) => x * x).join(' + ')}} = ${N}$.

On remplace $x$, $y$ et $z$ par les coordonnées de $M$ : $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [-d, '']])}$ vaut $${s}$.

La distance est $\dfrac{|${s}|}{${N}} = ${fr(Math.abs(s), N)}$.`
    });
  };

  const tanGEO = () => {
    const O = [rnd(-2, 2), rnd(-2, 2)], [dx, dy] = pick([[1, 1], [2, 1], [1, -1], [2, -1], [-1, 1], [-2, 1], [-1, -1], [-2, -1], [2, 2], [-2, 2], [2, -2], [3, 1], [3, -1]]), A = [O[0] + dx, O[1] + dy], m = -dx / dy + 0, p = A[1] - m * A[0], R = Math.hypot(dx, dy), b = [0, 1].map((k) => [Math.min(-1, Math.floor(O[k] - R - 0.3)), Math.max(1, Math.ceil(O[k] + R + 0.3))]);
    const fig = repere({
      x: b[0], y: b[1], ux: 34, uy: 34, titre: `Cercle de centre I(${O.map(sgGEO).join(' ; ')}) qui passe par le point A(${A.map(sgGEO).join(' ; ')}), avec la tangente au cercle au point A.`,
      corps: (X, Y) => { const S = [], f = (x) => m * x + p; for (const x of b[0]) if (f(x) >= b[1][0] && f(x) <= b[1][1]) S.push([x, f(x)]); for (const y of b[1]) { const x = (y - p) / m; if (x > b[0][0] && x < b[0][1]) S.push([x, y]); } return `<circle cx="${X(O[0])}" cy="${Y(O[1])}" r="${(R * 34).toFixed(1)}" fill="none" stroke="${BLEU}" stroke-width="2.2"/><line x1="${X(S[0][0])}" y1="${Y(S[0][1])}" x2="${X(S[1][0])}" y2="${Y(S[1][1])}" stroke="${VERT}" stroke-width="2.2"/><line x1="${X(O[0])}" y1="${Y(O[1])}" x2="${X(A[0])}" y2="${Y(A[1])}" stroke="${GRIS}" stroke-dasharray="4 3"/>` + point(X, Y, ...O, NOIR) + point(X, Y, ...A, ROUGE) + `<text x="${X(O[0]) - 13}" y="${Y(O[1]) - 6}" font-size="15" font-weight="700" fill="${NOIR}">I</text><text x="${X(A[0]) + (dx > 0 ? 9 : -20)}" y="${Y(A[1]) + (dy > 0 ? -9 : 19)}" font-size="15" font-weight="700" fill="${ROUGE}">A</text>`; }
    });
    return exo({
      title: 'Tangente à un cercle en un point', skill: 'Trouver l\'équation d\'une tangente à un cercle', statement: `Le cercle de centre $I$ passe par $A$. Les coordonnées de $I$ et de $A$ sont entières, dans un repère orthonormé.\n\n${fig}\n\n**La tangente au cercle en $A$ (en vert) a pour équation $y = mx + p$. Donner le couple $(m, p)$.**\n\n*Écrire $(m ; p)$.*`,
      answer: `(${m} ; ${p})`, placeholder: '(m ; p)', hint1: r`La tangente en $A$ est perpendiculaire au rayon $[IA]$.`, hint2: r`$M(x ; y)$ est sur la tangente si et seulement si $\overrightarrow{IA} \cdot \overrightarrow{AM} = 0$.`,
      solution: r`On lit $I${ptGEO(O)}$ et $A${ptGEO(A)}$, donc $\overrightarrow{IA} = ${vec([dx, dy])}$ est un vecteur normal à la tangente.

$M(x ; y)$ est sur la tangente si et seulement si $\overrightarrow{IA} \cdot \overrightarrow{AM} = 0$, c'est-à-dire $${lin([[dx, 'x'], [dy, 'y']])} = ${dx * A[0] + dy * A[1]}$.

Donc $y = ${lin([[m, 'x'], [p, '']])}$ : $m = ${m}$ et $p = ${p}$. **Contrôle.** Le produit de $m$ par la pente du rayon, $${fr(dy, dx)}$, vaut $-1$.`
    });
  };

  const simGEO = () => {
    const [a, txt, R, t] = pick([[[0, 2], '2i', 2, 90], [[0, 3], '3i', 3, 90], [[0, -2], '-2i', 2, -90], [[0, -3], '-3i', 3, -90], [[-2, 0], '-2', 2, 180], [[-3, 0], '-3', 3, 180], [[0, 1], 'i', 1, 90], [[0, -1], '-i', 1, -90], [[1, r`\sqrt{3}`], r`(1 + i\sqrt{3})`, 2, 60], [[1, -1], r`(1 - i\sqrt{3})`, 2, -60], [[-1, 1], r`(-1 + i\sqrt{3})`, 2, 120], [[-1, -1], r`(-1 - i\sqrt{3})`, 2, -120], [[1, 1], r`(\sqrt{3} + i)`, 2, 30], [[1, 1], r`(\sqrt{3} - i)`, 2, -30], [[2, 1], r`(2\sqrt{3} + 2i)`, 4, 30], [[2, 1], r`(2 + 2i\sqrt{3})`, 4, 60]]), b = [rnd(-5, 5, [0]), rnd(-5, 5, [0])];
    return exo({
      title: 'Rapport et angle d\'une similitude directe', skill: 'Reconnaître une similitude à son écriture complexe', statement: r`Dans le plan complexe, $s$ est la transformation qui associe au point d'affixe $z$ le point d'affixe $z' = ${txt}z ${cxL(...b).startsWith('-') ? '-' : '+'} ${cxL(...b).replace(/^-/, '')}$.

**Donner le rapport de $s$ et la mesure de son angle, en degrés, dans $]-180 ; 180]$.**

*Écrire $(k ; \theta)$, par exemple $(2 ; -45)$.*`,
      answer: `(${R} ; ${t})`, placeholder: '(rapport ; angle)', hint1: r`Regarde seulement le coefficient de $z$ : l'autre terme ne change ni le rapport, ni l'angle.`, hint2: r`Le rapport est le module de ce coefficient, l'angle est son argument.`,
      solution: r`$s$ est de la forme $z' = az + b$ avec $a = ${txt.replace(/^\((.*)\)$/, '$1')}$.

• Le rapport est $|a| = ${R}$.
• L'angle est un argument de $a$ : $a = ${R === 1 ? '' : R}\left(\cos ${t}^\circ + i\sin ${t < 0 ? `(${t}^\\circ)` : `${t}^\\circ`}\right)$, donc $\theta = ${t}^\circ$.

${R === 1 ? '$s$ est une rotation, car son rapport est $1$.' : r`Les distances sont multipliées par $${R}$ et les aires par $${R * R}$.`}`.replace(/\\cos (-\d+)\^\\circ/, r`\cos ($1^\circ)`)
    });
  };

  const centreGEO = () => {
    const a = pick([[0, 1], [0, -1], [1, 1], [1, -1], [0, 2], [2, 1], [2, -1], [-1, 1], [1, 2], [-1, -1]]), w = [rnd(-4, 4), rnd(-4, 4)], q = [1 - a[0], -a[1]], b = [q[0] * w[0] - q[1] * w[1], q[0] * w[1] + q[1] * w[0]]; if (!w[0] && !w[1]) return centreGEO();
    const t = cxL(...b), A = cxL(...a), Q = cxL(...q);
    return exo({
      title: 'Centre d\'une similitude directe', skill: 'Trouver le point fixe d\'une transformation complexe', statement: r`Dans le plan complexe, $s$ est la similitude $z \mapsto z' = ${a[0] ? `(${A})` : A}z ${t.startsWith('-') ? '-' : '+'} ${t.replace(/^-/, '')}$.

**Donner les coordonnées de son centre $\Omega$.**

*Écrire $(x ; y)$.*`,
      answer: `(${w[0]} ; ${w[1]})`, placeholder: '(x ; y)', hint1: r`Le centre est le seul point invariant.`, hint2: r`Résous $\omega = a\omega + b$, c'est-à-dire $\omega = \dfrac{b}{1 - a}$. Multiplie en haut et en bas par le conjugué.`,
      solution: r`L'affixe $\omega$ du centre vérifie $\omega = ${a[0] ? `(${A})` : A}\omega ${t.startsWith('-') ? '-' : '+'} ${t.replace(/^-/, '')}$, donc $(${Q})\omega = ${t}$.

$\omega = \dfrac{${t}}{${Q}} = \dfrac{(${t})(${cxL(q[0], -q[1])})}{${q[0] ** 2 + q[1] ** 2}} = ${cxL(...w)}$.

Le centre est $\Omega${ptGEO(w)}$, et la similitude s'écrit $z' - \omega = ${a[0] ? `(${A})` : A}(z - \omega)$.`
    });
  };

  const apolGEO = () => {
    const k = pick([2, 2, 3]), A = [rnd(-4, 4), rnd(-4, 4)], d = k === 2 ? [3 * rnd(-2, 2), 3 * rnd(-2, 2)] : pick([[8, 0], [0, 8], [-8, 0], [0, -8], [8, 8], [-8, 8]]), B = [A[0] + d[0], A[1] + d[1]], c = k * k - 1, C = B.map((x, i) => x + d[i] / c); if (!d[0] && !d[1]) return apolGEO();
    const eq = (P) => ['x', 'y'].map((v, i) => (P[i] ? `(${lin([[1, v], [-P[i], '']])})^2` : `${v}^2`)).join(' + ');
    return exo({
      title: 'Points dont le rapport des distances est fixé', skill: 'Reconnaître un ensemble de points', statement: r`Dans un repère orthonormé du plan, on donne $A${ptGEO(A)}$ et $B${ptGEO(B)}$. L'ensemble des points $M$ tels que $MA = ${k}MB$ est un cercle.

**Donner les coordonnées de son centre.**

*Écrire $(x ; y)$.*`,
      answer: `(${C.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Les distances sont positives : élève l'égalité au carré.`, hint2: r`$MA^2 = ${k * k}MB^2$. Écris cette égalité avec $x$ et $y$, puis mets sous la forme $(x - a)^2 + (y - b)^2 = R^2$.`,
      solution: r`$MA = ${k}MB$ équivaut à $MA^2 = ${k * k}MB^2$, soit $${eq(A)} = ${k * k}\left[${eq(B)}\right]$.

On développe et on regroupe. Les termes en $x^2$ et $y^2$ ont pour coefficient $${c}$, et après division par $${c}$ on lit le centre $${ptGEO(C)}$.

**Autre méthode.** $MA^2 - ${k * k}MB^2 = 0$ : le centre est le barycentre de $(A, 1)$ et $(B, -${k * k})$, c'est-à-dire $\dfrac{${k * k}B - A}{${c}}$. On retrouve $${ptGEO(C)}$.`
    });
  };

  const cordeGEO = () => {
    const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15]]), n = pick([[3, 4], [4, 3], [3, -4], [4, -3]]), O = [rnd(-3, 3), rnd(-3, 3)], c = scGEO(n, O) + 5 * a * pick([1, -1]); if (Math.abs(c) > 60 || !c) return cordeGEO();
    return exo({
      title: 'Longueur d\'une corde', skill: 'Étudier l\'intersection d\'une droite et d\'un cercle', statement: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $I${ptGEO(O)}$ et pour rayon $${h}$. La droite $D$ d'équation $${lin([[n[0], 'x'], [n[1], 'y']])} = ${c}$ coupe $\mathcal{C}$ en deux points $E$ et $F$.

**Quelle est la longueur $EF$ ?**`,
      answer: String(2 * b), placeholder: 'Un entier', hint1: r`Il est inutile de calculer les coordonnées de $E$ et $F$. Commence par la distance de $I$ à $D$.`, hint2: r`Le projeté orthogonal $H$ de $I$ sur $D$ est le milieu de $[EF]$. Utilise le théorème de Pythagore dans le triangle $IHE$.`,
      solution: r`La distance de $I$ à $D$ est $IH = \dfrac{|${lin([[n[0] * O[0], ''], [n[1] * O[1], ''], [-c, '']])}|}{\sqrt{${n[0] ** 2} + ${n[1] ** 2}}} = \dfrac{${5 * a}}{5} = ${a}$.

Elle est inférieure au rayon $${h}$ : la droite coupe bien le cercle.

Le triangle $IHE$ est rectangle en $H$ : $HE = \sqrt{${h}^2 - ${a}^2} = \sqrt{${b * b}} = ${b}$. Comme $H$ est le milieu de $[EF]$, $EF = 2 \times ${b} = ${2 * b}$.`
    });
  };

  const GEO_BANQUE = [
    [r`Dans l'espace, si $\vec{u} \wedge \vec{v} = \vec{0}$, alors $\vec{u}$ et $\vec{v}$ sont colinéaires.`, true, r`$\|\vec{u} \wedge \vec{v}\| = \|\vec{u}\|\|\vec{v}\|\sin\theta$ : l'un des vecteurs est nul ou $\sin\theta = 0$.`], [r`$|\vec{u} \cdot \vec{v}| \le \|\vec{u}\|\,\|\vec{v}\|$`, true, r`C'est l'inégalité de Cauchy-Schwarz.`], [r`Si $\|\vec{u} + \vec{v}\| = \|\vec{u} - \vec{v}\|$, alors $\vec{u}$ et $\vec{v}$ sont orthogonaux.`, true, r`La différence des carrés est $4\,\vec{u} \cdot \vec{v}$.`], [r`$(\vec{u} \wedge \vec{v}) \cdot \vec{u} = 0$`, true, r`Le produit vectoriel est orthogonal à chacun des deux vecteurs.`], [r`Dans le plan, si une droite est à une distance du centre d'un cercle égale au rayon, elle est tangente au cercle.`, true, r`Le projeté du centre est alors le seul point commun.`], [r`La transformation $z \mapsto iz + 1$ est une rotation.`, true, r`$|i| = 1$ et $i \neq 1$ : c'est une rotation d'angle $\frac{\pi}{2}$.`],
    [r`$\vec{u} \wedge \vec{v} = \vec{v} \wedge \vec{u}$ pour tous vecteurs de l'espace.`, false, r`$\vec{v} \wedge \vec{u} = -\vec{u} \wedge \vec{v}$.`], [r`Si $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$ avec $\vec{u} \neq \vec{0}$, alors $\vec{v} = \vec{w}$.`, false, r`On sait seulement que $\vec{u}$ est orthogonal à $\vec{v} - \vec{w}$.`], [r`Dans l'espace, l'équation $x + y = 1$ est celle d'une droite.`, false, r`C'est un plan, de vecteur normal $(1, 1, 0)$. Une droite demande deux équations.`], [r`L'équation $x^2 + y^2 - 2x + 4y + 9 = 0$ est celle d'un cercle.`, false, r`Elle s'écrit $(x - 1)^2 + (y + 2)^2 = -4$ : l'ensemble est vide.`],
    [r`Dans l'espace, deux droites qui ne se coupent pas sont parallèles.`, false, r`Elles peuvent être non coplanaires.`], [r`La transformation $z \mapsto 2z + 1$ est une translation.`, false, r`Le coefficient de $z$ est $2$ : c'est une homothétie de rapport $2$. Une translation s'écrit $z \mapsto z + b$.`]
  ];
  const jugerGEO = () => juger({ titre: 'Géométrie du plan et de l\'espace : juger des affirmations', competence: 'Connaître les propriétés des produits, des droites et des cercles', sujet: r`Les repères sont orthonormés (et directs dans l'espace). Une proposition est juste si elle est toujours vraie.`, indice: r`Teste avec les vecteurs de la base et des cas très simples.`, indice2: r`Pour une équation de cercle, mets sous forme canonique. Pour une transformation $z \mapsto az + b$, regarde $a$.` }, GEO_BANQUE);

  const erreurGEO = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : géométrie analytique', competence: 'Repérer une erreur dans un calcul de géométrie' }, pick([
    () => {
      const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 6), S = a * a + b * b + c;
      return {
        intro: r`On cherche le centre et le rayon du cercle d'équation $x^2 + y^2 - ${2 * a}x + ${2 * b}y - ${c} = 0$.`, lignes: [r`$x^2 - ${2 * a}x = (x - ${a})^2 - ${a * a}$ et $y^2 + ${2 * b}y = (y + ${b})^2 - ${b * b}$.`, r`L'équation devient $(x - ${a})^2 + (y + ${b})^2 = ${S}$.`, r`Le centre est donc $(${a} ; ${b})$ et le rayon est $\sqrt{${S}}$.`], fausse: 3,
        indice: r`Contrôle les formes canoniques en développant.`, indice2: r`Compare avec la forme $(x - x_0)^2 + (y - y_0)^2 = R^2$.`, pourquoi: r`$(y + ${b})^2 = (y - (-${b}))^2$ : l'ordonnée du centre est $-${b}$.`, correction: r`Le centre est $(${a} ; -${b})$ et le rayon est $\sqrt{${S}}$.`
      };
    },
    () => {
      const p = rnd(1, 3), q = rnd(1, 3), t = p + 2 * q + 6;
      return {
        intro: r`On cherche la distance du point $M(${p} ; ${q} ; 3)$ au plan $P$ d'équation $x + 2y + 2z = 0$.`, lignes: [r`Le vecteur $\vec{n} = (1, 2, 2)$ est normal à $P$.`, r`$\|\vec{n}\| = 1 + 4 + 4 = 9$.`, r`La distance est $\dfrac{|${p} + ${2 * q} + 6|}{\|\vec{n}\|} = ${fr(t, 9)}$.`], fausse: 2,
        indice: r`Vérifie la formule de la norme.`, indice2: r`La norme est la racine carrée de la somme des carrés.`, pourquoi: r`On a calculé $\|\vec{n}\|^2$. La norme est $\sqrt{9} = 3$.`, correction: r`La distance est $\dfrac{${t}}{3}${t % 3 ? '' : ` = ${t / 3}`}$.`
      };
    },
    () => {
      const a = rnd(1, 4), b = rnd(1, 4);
      return {
        intro: r`On cherche l'ensemble des points $M(x ; y)$ du plan tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$, avec $A(-${a} ; 0)$ et $B(${a} ; 0)$.`, lignes: [r`$\overrightarrow{MA} = (-${a} - x, -y)$ et $\overrightarrow{MB} = (${a} - x, -y)$.`, r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = (-${a} - x)(${a} - x) + y^2 = ${a * a} - x^2 + y^2$.`, r`L'ensemble cherché a donc pour équation $x^2 - y^2 = ${a * a}$.`], fausse: 2,
        indice: r`Développe toi-même le produit $(-${a} - x)(${a} - x)$.`, indice2: r`$(-${a} - x)(${a} - x) = -(${a} + x)(${a} - x)$.`, pourquoi: r`$(-${a} - x)(${a} - x) = x^2 - ${a * a}$ : tous les signes ont été changés.`, correction: r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = x^2 + y^2 - ${a * a}$ : l'ensemble est le cercle $x^2 + y^2 = ${a * a}$, de diamètre $[AB]$.`
      };
    },
    () => {
      const k = rnd(2, 5);
      return {
        intro: r`Dans l'espace, on étudie les droites $D$, passant par $A(0 ; 0 ; 0)$ et dirigée par $(1, 0, 0)$, et $D'$, passant par $B(0 ; 0 ; ${k})$ et dirigée par $(0, 1, 0)$.`, lignes: [r`Un point de $D$ s'écrit $(t ; 0 ; 0)$ et un point de $D'$ s'écrit $(0 ; s ; ${k})$.`, r`L'égalité demanderait $0 = ${k}$ pour la troisième coordonnée : les droites n'ont pas de point commun.`, r`Donc $D$ et $D'$ sont parallèles.`], fausse: 3,
        indice: r`Compare les vecteurs directeurs.`, indice2: r`Dans l'espace, deux droites peuvent n'être ni sécantes, ni parallèles.`, pourquoi: r`$(1, 0, 0)$ et $(0, 1, 0)$ ne sont pas colinéaires : les droites ne sont pas parallèles.`, correction: r`$D$ et $D'$ sont non coplanaires (et orthogonales). Leur distance est $${k}$.`
      };
    }
  ])()));

  const ordreGEO = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : inégalité de Cauchy-Schwarz', sujet: r`On veut démontrer que $|\vec{u} \cdot \vec{v}| \le \|\vec{u}\|\,\|\vec{v}\|$, avec $\vec{v} \neq \vec{0}$.`,
      etapes: [r`On pose, pour $t \in \mathbb{R}$, $f(t) = \|\vec{u} + t\vec{v}\|^2$.`, r`On développe cette expression : $f(t) = \|\vec{v}\|^2t^2 + 2(\vec{u} \cdot \vec{v})t + \|\vec{u}\|^2$, un trinôme du second degré en $t$.`, r`Ce trinôme est le carré d'une norme : il est positif pour tout $t$. Son discriminant $\Delta$ est donc négatif ou nul.`, r`Or $\Delta = 4(\vec{u} \cdot \vec{v})^2 - 4\|\vec{u}\|^2\|\vec{v}\|^2$. On obtient $(\vec{u} \cdot \vec{v})^2 \le \|\vec{u}\|^2\|\vec{v}\|^2$.`, r`On prend la racine carrée des deux membres, qui sont positifs : c'est l'inégalité annoncée.`],
      retenir: r`Un trinôme de signe constant a un discriminant négatif ou nul.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : distance d\'un point à une droite', sujet: r`La droite $D$ a pour équation $ax + by + c = 0$ et pour vecteur normal $\vec{n} = (a, b)$. Soit $M(x_0 ; y_0)$. On veut calculer la distance de $M$ à $D$.`,
      etapes: [r`On note $H(x_H ; y_H)$ le projeté orthogonal de $M$ sur $D$ : la distance cherchée est $MH$.`, r`Le vecteur $\overrightarrow{HM}$ est alors orthogonal à $D$, donc colinéaire à $\vec{n}$. Ainsi $|\overrightarrow{HM} \cdot \vec{n}| = MH \times \|\vec{n}\|$.`, r`On calcule ce produit scalaire avec les coordonnées : $\overrightarrow{HM} \cdot \vec{n} = ax_0 + by_0 - (ax_H + by_H)$.`, r`Comme $H$ est sur $D$, $ax_H + by_H = -c$. Le produit scalaire vaut donc $ax_0 + by_0 + c$.`, r`On égale les deux expressions et on divise par $\|\vec{n}\|$ : $MH = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`],
      retenir: r`On calcule un même produit scalaire de deux façons.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : cercle de diamètre donné', sujet: r`Soient $A$ et $B$ deux points distincts, et $I$ le milieu de $[AB]$. On veut démontrer que les points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ forment le cercle de diamètre $[AB]$.`,
      etapes: [r`On fait apparaître $I$ dans chaque vecteur : $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$.`, r`Dans la seconde égalité, on remplace $\overrightarrow{IB}$ par $-\overrightarrow{IA}$, car $I$ est le milieu de $[AB]$.`, r`Le produit scalaire devient $(\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA})$, une identité remarquable.`, r`En la développant, on trouve $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - IA^2$.`, r`Ce nombre est nul si et seulement si $MI = IA$ : $M$ est sur le cercle de centre $I$ et de rayon $IA$.`],
      retenir: r`Introduire le milieu simplifie presque toujours un calcul avec deux points.`
    })
  ])();

  const ddGEO = () => {
    const [n0, N] = pick(NORMGEO.slice(0, 1).concat([[[1, 0, 0], 1], [[2, 1, 2], 3], [[0, 3, 4], 5]])), [n] = melGEO(n0), P = () => { for (;;) { const v = vaEV1(3, -3, 3); if (!scGEO(v, n) && v.some(Boolean)) return v; } }, u = P(), v = P(), c = vsEV1(u, v), A = vaEV1(3, -2, 3), B = vaEV1(3, -3, 5), w = versGEO(A, B), h = scGEO(w, n);
    if (!c.some(Boolean) || !h || Math.max(...c.map(Math.abs)) > 15) return ddGEO();
    const k = c.find(Boolean) / n[c.findIndex(Boolean)], L = Math.abs(k) * N, s = scGEO(w, c);
    return exo({
      title: 'Distance de deux droites de l\'espace', skill: 'Calculer la distance de deux droites non coplanaires', statement: r`Dans un repère orthonormé direct de l'espace, $D$ passe par $A${ptGEO(A)}$ et est dirigée par $\vec{u} = ${vec(u)}$. $D'$ passe par $B${ptGEO(B)}$ et est dirigée par $\vec{v} = ${vec(v)}$.

**Quelle est la distance entre les droites $D$ et $D'$ ?**

*Donner un entier ou une fraction.*`,
      answer: ft(Math.abs(h), N), placeholder: 'Ex. : 7/3', hint1: r`Cherche un vecteur $\vec{n}$ orthogonal aux deux droites.`, hint2: r`Avec $\vec{n} = \vec{u} \wedge \vec{v}$, la distance est $\dfrac{|\overrightarrow{AB} \cdot \vec{n}|}{\|\vec{n}\|}$.`,
      solution: r`$\vec{n} = \vec{u} \wedge \vec{v} = ${vec(c)}$ n'est pas nul : les droites ne sont pas parallèles. Sa norme est $\sqrt{${c.reduce((t, x) => t + x * x, 0)}} = ${L}$.

$\overrightarrow{AB} = ${vec(w)}$, donc $\overrightarrow{AB} \cdot \vec{n} = ${s}$.

La distance est $\dfrac{|${s}|}{${L}} = ${fr(Math.abs(h), N)}$. Elle n'est pas nulle : les droites sont non coplanaires.`
    });
  };

  const sphGEO = () => {
    const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), [n0, N] = pick(NORMGEO.slice(0, 2)), [n] = melGEO(n0), O = vaEV1(3, -3, 3), d = scGEO(n, O) + N * a * pick([1, -1]), eq = ['x', 'y', 'z'].map((v, i) => (O[i] ? `(${lin([[1, v], [-O[i], '']])})^2` : `${v}^2`)).join(' + ');
    return exo({
      title: 'Intersection d\'une sphère et d\'un plan', skill: 'Déterminer l\'intersection d\'une sphère et d\'un plan', statement: r`Dans un repère orthonormé de l'espace, la sphère $S$ a pour équation $${eq} = ${h * h}$ et le plan $P$ a pour équation $${planGEO(n, d)}$. Leur intersection est un cercle.

**Quel est le rayon de ce cercle ?**`,
      answer: String(b), placeholder: 'Un entier', hint1: r`Lis le centre et le rayon de la sphère, puis calcule la distance du centre au plan.`, hint2: r`Si $\delta$ est cette distance, le rayon $\rho$ du cercle vérifie $\rho^2 + \delta^2 = R^2$.`,
      solution: r`La sphère a pour centre $\Omega${ptGEO(O)}$ et pour rayon $R = ${h}$.

La distance de $\Omega$ au plan est $\delta = \dfrac{|${lin([...n.map((x, i) => [x * O[i], '']), [-d, '']])}|}{\sqrt{${n.map((x) => x * x).join(' + ')}}} = \dfrac{${N * a}}{${N}} = ${a}$. Elle est inférieure à $R$ : l'intersection est bien un cercle.

Son centre est le projeté de $\Omega$ sur $P$, et le théorème de Pythagore donne $\rho = \sqrt{${h}^2 - ${a}^2} = ${b}$.`
    });
  };

  const projGEO = () => {
    const n = pick([[1, 1, 1], [1, -1, 1], [1, 2, 1], [2, 1, 1], [1, 1, -1], [1, -2, 1], [2, -1, 1], [1, 2, 2], [2, 1, -2], [-1, 1, 2]]), H = vaEV1(3, -3, 4), t = rnd(-2, 3, [0]), M = H.map((x, i) => x + t * n[i]), d = scGEO(n, H), q = scGEO(n, n), sy = rnd(0, 1), Rz = sy ? H.map((x, i) => x - t * n[i]) : H;
    return exo({
      title: 'Projeté ou symétrique par rapport à un plan', skill: 'Construire un projeté orthogonal dans l\'espace', statement: r`Dans un repère orthonormé de l'espace, on donne le plan $P$ d'équation $${planGEO(n, d)}$ et le point $M${ptGEO(M)}$. On note ${sy ? r`$M'(a ; b ; c)$ le symétrique de $M$ par rapport à $P$` : r`$H(a ; b ; c)$ le projeté orthogonal de $M$ sur $P$`}.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${Rz[0]} ; ${Rz[1]})`, placeholder: '(a ; b)', hint1: r`La droite qui passe par $M$ et le point cherché est dirigée par un vecteur normal à $P$.`, hint2: r`Écris $H = M + t\,${vec(n)}$ et trouve $t$ pour que $H$ soit dans $P$.${sy ? ' Le point $H$ est le milieu de $[MM\']$.' : ''}`,
      solution: r`Le projeté $H$ s'écrit $H = M + t\,${vec(n)}$.

On remplace dans l'équation de $P$ : $${scGEO(n, M)} + ${q}t = ${d}$, donc $t = ${-t}$ et $H${ptGEO(H)}$.

${sy ? r`$H$ est le milieu de $[MM']$, donc $M' = M ${-2 * t < 0 ? '-' : '+'} ${2 * Math.abs(t)}\,${vec(n)}$, c'est-à-dire $M'${ptGEO(Rz)}$.` : r`**Contrôle.** $H$ vérifie l'équation de $P$, et $\overrightarrow{MH} = ${vec(n.map((x) => -t * x))}$ est colinéaire au vecteur normal.`}`.replace(/\$0 \+ /, '$')
    });
  };

  const ltanGEO = () => {
    const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), O = [rnd(-4, 4), rnd(-4, 4)], v = pick(h === 13 ? [[5, 12], [12, 5], [13, 0]] : h === 10 ? [[6, 8], [8, 6], [10, 0]] : [[3, 4], [4, 3], [0, 5]]).map((x) => x * pick([1, -1])), M = [O[0] + v[0], O[1] + v[1]], c = O[0] ** 2 + O[1] ** 2 - a * a;
    if (!O[0] || !O[1] || !c) return ltanGEO();
    return exo({
      title: 'Longueur d\'une tangente issue d\'un point', skill: 'Utiliser la perpendicularité du rayon et de la tangente', statement: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2 + y^2 ${pm(-2 * O[0])}x ${pm(-2 * O[1])}y ${pm(c)} = 0$. Du point $M${ptGEO(M)}$, extérieur au cercle, on mène une tangente, qui touche $\mathcal{C}$ en $T$.

**Quelle est la longueur $MT$ ?**`,
      answer: String(b), placeholder: 'Un entier', hint1: r`Trouve d'abord le centre $I$ et le rayon du cercle.`, hint2: r`Le triangle $MTI$ est rectangle en $T$ : $MT^2 = MI^2 - R^2$.`,
      solution: r`Forme canonique : $(x ${pm(-O[0])})^2 + (y ${pm(-O[1])})^2 = ${a * a}$. Le centre est $I${ptGEO(O)}$ et le rayon est $${a}$.

$MI^2 = ${v.filter(Boolean).map((x) => `${par(-x)}^2`).join(' + ')} = ${h * h}$.

La tangente est perpendiculaire au rayon $[IT]$, donc $MT = \sqrt{${h * h} - ${a * a}} = ${b}$.

**Remarque.** $MT^2 = ${b * b}$ est aussi la valeur du premier membre de l'équation quand on y remplace $x$ et $y$ par les coordonnées de $M$.`
    });
  };

  const sommeGEO = () => {
    const I = [rnd(-3, 4), rnd(-3, 4)], d = [rnd(-3, 3), rnd(-3, 3)], A = [I[0] - d[0], I[1] - d[1]], B = [I[0] + d[0], I[1] + d[1]], R = rnd(2, 7), D = d[0] ** 2 + d[1] ** 2, k = 2 * R * R + 2 * D; if (!D) return sommeGEO();
    return exo({
      title: 'Ensemble défini par une somme de carrés de distances', skill: 'Réduire une somme de carrés avec un barycentre', statement: r`Dans un repère orthonormé du plan, on donne $A${ptGEO(A)}$ et $B${ptGEO(B)}$. L'ensemble des points $M$ tels que $MA^2 + MB^2 = ${k}$ est un cercle.

**Quel est son rayon ?**`,
      answer: String(R), placeholder: 'Un entier', hint1: r`Introduis le milieu $I$ de $[AB]$ dans les deux vecteurs.`, hint2: r`$MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$.`,
      solution: r`Soit $I$ le milieu de $[AB]$. On écrit $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} - \overrightarrow{IA}$ : les doubles produits s'annulent, donc $MA^2 + MB^2 = 2MI^2 + 2IA^2 = 2MI^2 + \dfrac{AB^2}{2}$.

$AB^2 = ${4 * D}$, donc la condition s'écrit $2MI^2 = ${k} - ${2 * D} = ${2 * R * R}$, soit $MI^2 = ${R * R}$.

L'ensemble est le cercle de centre $I${ptGEO(I)}$ et de rayon $${R}$.`
    });
  };

  Object.assign(G, {
    'complement_L1-GEO'(tier) {
      return tire(tier, {
        1: [angGEO, aireGEO, pvGEO],
        2: [plan3GEO, distpGEO, tanGEO, simGEO, aireGEO],
        3: [centreGEO, cordeGEO, apolGEO, plan3GEO, simGEO, jugerGEO, erreurGEO, ordreGEO],
        4: [ddGEO, sphGEO, projGEO, ltanGEO, sommeGEO, apolGEO, ordreGEO]
      });
    }
  });
})();

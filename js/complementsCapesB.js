/**
 * Exercices générés supplémentaires du CAPES, compléments 08 à 10, leçons 11 à 15 et entretien : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Formes propres au concours : solution fausse à critiquer ou à rectifier, hypothèse manquante, contre-exemple, preuve à ordonner, erreur d'élève à prévoir.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_capesb.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list.slice());
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  /** Nombre en LaTeX : « -2{,}5 », « 10\,000 » */
  const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
  const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
  /** Fraction réduite, en LaTeX (« -\frac{3}{4} ») et à saisir (« -3/4 ») */
  const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
  const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
  const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
  const parF = (a, b = 1) => (a * b < 0 ? r`\left(${fr(a, b)}\right)` : fr(a, b));
  /** Nombre décimal à saisir, avec une virgule */
  const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
  /** Somme écrite proprement : lin([[2, 'x'], [-1, 'y'], [3, '']]) = « 2x - y + 3 » */
  const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const cpl = (l) => `(${l.join(' ; ')})`;
  /** Réponse attendue d'un couple ou d'un triplet */
  const rep = (l) => `(${l.join(';')})`;
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  /** Quatre ou cinq affirmations [texte, justification] tirées de deux banques, de une à trois justes */
  const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
  const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
  /** Hypothèse manquante : { s: ce qu'on sait, c: ce qu'on veut conclure, h: [bonne hypothèse, trois autres], f: [ce qui ne va pas dans chacune des trois autres], p: raison et contre-exemple } */
  const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
      options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };
  /** Contre-exemple à choisir : { a: affirmation fausse, o: [contre-exemple, trois autres objets], f: [pourquoi chacun des trois autres ne convient pas], p: pourquoi } */
  const refuter = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Choisir un contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
      statement: `Un étudiant affirme : « ${b.a} »\n\nC'est faux. **Quel exemple le prouve ?**`,
      options: b.o, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `Le contre-exemple est : ${b.o[0]}\n\n${b.p}`
    });
  };
  /**
   * Solution fausse à critiquer, comme dans la première partie du second écrit. o : { titre, enonce, etapes, fausse, pourquoi, correction, indice, indice2 }.
   * Avec o.juste = { demande, answer, placeholder }, on demande le bon résultat au lieu du numéro de l'étape.
   */
  const critique = (o) => exo(Object.assign({
    title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
    statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
    hint1: o.indice, hint2: o.indice2,
    solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
  }, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
  /** Production d'élève : on reconnaît la règle fausse et on prévoit le résultat d'un autre calcul */
  const prevoir = (o) => exo({
    title: `Prévoir une erreur d'élève : ${o.titre}`, skill: 'Comprendre une procédure d\'élève',
    statement: `${o.contexte}\n\n${o.copies.map((c) => `• ${c}`).join('\n\n')}\n\nIl fait toujours la même erreur. **${o.demande}**${o.note ? `\n\n*${o.note}*` : ''}`,
    answer: o.answer, placeholder: o.placeholder || 'Ce que l\'élève écrirait',
    hint1: 'Refaire les calculs de l\'élève pour trouver la règle qu\'il applique, au lieu de chercher tout de suite le bon résultat.', hint2: o.indice,
    solution: `**La règle de l'élève.** ${o.regle}\n\n**Ce qu'il répondrait.** ${o.calcul}\n\n**Le bon résultat.** ${o.juste}\n\n**Pour l'aider.** ${o.aide}`
  });

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
  const poly = (pts, c, w = 2.4) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  /** Quadrillage d'unité u, axes gradués par 1 : renvoie { X, Y, w, h, body } */
  const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
    const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
    body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
  };

  // ===================================================================== capes-08 : convexité
  const cvxCorde = () => {
    const a = rnd(-4, 3), h = pick([2, 4, 5, 10]), k = rnd(1, h - 1), b = a + h, fa = rnd(-6, 8), d = rnd(-3, 3, [0]), fb = fa + h * d, v = fa + k * d;
    return exo({
      title: 'Majorer avec une corde', skill: 'Utiliser l\'inégalité de convexité',
      statement: r`Une fonction $f$ est convexe sur $\mathbb{R}$, avec $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$. On ne sait rien d'autre sur $f$.

**Quel est le plus petit nombre $M$ tel que l'on soit sûr que $f(${a + k}) \le M$ ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Entre $${a}$ et $${b}$, la courbe d'une fonction convexe est au-dessous de la corde.`, hint2: r`Écrire $${a + k} = (1 - t) \times ${par(a)} + t \times ${par(b)}$ avec $t \in [0 ; 1]$.`,
      solution: r`$${a + k} = (1 - t) \times ${par(a)} + t \times ${par(b)}$ avec $t = \frac{${k}}{${h}}$.

Par convexité, $f(${a + k}) \le (1 - t)f(${a}) + tf(${b}) = ${fa} + \frac{${k}}{${h}} \times (${fb} - ${par(fa)}) = ${v}$.

On ne peut pas faire mieux : la fonction affine qui passe par les deux points est convexe et vaut exactement $${v}$ en $${a + k}$.`
    });
  };

  const cvxTangente = () => {
    const a = rnd(-4, 5), fa = rnd(-6, 9), m = rnd(-5, 5, [0]), b = a + rnd(-5, 5, [0]), v = fa + m * (b - a);
    return exo({
      title: 'Minorer avec une tangente', skill: 'Utiliser la position de la courbe et de ses tangentes',
      statement: r`Une fonction $f$ est convexe et dérivable sur $\mathbb{R}$, avec $f(${a}) = ${fa}$ et $f'(${a}) = ${m}$. On ne sait rien d'autre sur $f$.

**Quel est le plus grand nombre $m$ tel que l'on soit sûr que $f(${b}) \ge m$ ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: 'La courbe d\'une fonction convexe dérivable est au-dessus de toutes ses tangentes.', hint2: r`La tangente au point d'abscisse $${a}$ a pour équation $y = f(${a}) + f'(${a})(x - ${par(a)})$.`,
      solution: r`La courbe est au-dessus de sa tangente au point d'abscisse $${a}$, d'équation $y = ${fa} ${pm(m)}(x - ${par(a)})$.

En $x = ${b}$ : $f(${b}) \ge ${fa} + ${par(m)} \times (${b} - ${par(a)}) = ${v}$.

On ne peut pas faire mieux : la fonction affine dont la courbe est cette tangente est convexe et vérifie les deux conditions.`
    });
  };

  const cvxFigure = () => {
    let y, seg; do { y = [rnd(-2, 3)]; const s = pick([1, -1]), c1 = rnd(1, 3), c2 = c1 + rnd(1, 3); for (let i = 0; i < 6; i++) y.push(y[i] + (i < c1 || i >= c2 ? s : -s) * rnd(1, 2)); seg = s < 0 ? [c1, c2] : null; } while (!seg || seg[1] > 5 || y.some((v) => v < -3 || v > 4));
    const P = plan(0, 6, Math.min(...y, 0) - 1, Math.max(...y, 1) + 1, 34);
    return exo({
      title: 'Convexité lue sur la courbe de la dérivée', skill: 'Relier convexité et variations de la dérivée',
      statement: r`Une fonction $f$ est dérivable sur $[0 ; 6]$. Voici la courbe de sa **dérivée** $f'$.${svg(P.w, P.h, `Courbe de la dérivée de f. Quadrillage d'unité 1. La ligne brisée joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + poly(y.map((v, i) => [P.X(i), P.Y(v)]), RED) + y.map((v, i) => dot(P.X(i), P.Y(v), RED)).join(''))}**Donner le plus grand intervalle sur lequel $f$ est convexe.**

*Écrire un intervalle fermé $[a ; b]$.*`,
      answer: `[${seg.join(' ; ')}]`, answerType: 'intervalle', placeholder: '[a ; b]', hint1: 'Regarder les variations de la courbe donnée, et non son signe.', hint2: r`$f$ est convexe sur un intervalle si et seulement si $f'$ y est croissante.`,
      solution: r`$f$ est convexe sur un intervalle si et seulement si sa dérivée y est **croissante**.

Sur le graphique, $f'$ est croissante entre $${seg[0]}$ et $${seg[1]}$, et décroissante ailleurs.

L'intervalle cherché est $[${seg.join(' ; ')}]$. Le signe de $f'$ donnerait les variations de $f$, ce qui est une autre question.`
    });
  };

  const cvxIntervalle = () => {
    const p = rnd(-6, 4), q = p + rnd(1, 6), s = -(p + q), t = p * q, a = s - 4, b = t - 2 - 2 * a, P = lin([[1, 'x^2'], [a, 'x'], [b, '']]);
    return exo({
      title: 'Intervalle où une fonction est concave', skill: 'Étudier le signe de la dérivée seconde',
      statement: r`Soit $f(x) = (${P})e^{x}$ sur $\mathbb{R}$.

**Donner le plus grand intervalle sur lequel $f$ est concave.**

*Écrire un intervalle fermé $[a ; b]$.*`,
      answer: `[${p} ; ${q}]`, answerType: 'intervalle', placeholder: '[a ; b]', hint1: r`Calculer $f''$ et la mettre sous la forme d'un polynôme multiplié par $e^x$.`, hint2: r`Si $f = Pe^x$, alors $f' = (P + P')e^x$ et $f'' = (P + 2P' + P'')e^x$. Une exponentielle est strictement positive.`,
      solution: r`Avec $P(x) = ${P}$ : $f''(x) = (P(x) + 2P'(x) + P''(x))e^x = (${lin([[1, 'x^2'], [s, 'x'], [t, '']])})e^x$.

Comme $e^x > 0$, $f''(x)$ a le signe de $${lin([[1, 'x^2'], [s, 'x'], [t, '']])}$, trinôme de racines $${p}$ et $${q}$.

Il est négatif entre ses racines : $f$ est concave sur $[${p} ; ${q}]$, et convexe sur $]-\infty ; ${p}]$ et sur $[${q} ; +\infty[$.`
    });
  };

  const cvxEleve = () => {
    const f = () => { const a = rnd(0, 8), d = 2 * rnd(1, 4); return [a, a + d]; }; let A, B, C; do { A = f(); B = f(); C = f(); } while (new Set([A, B, C].map(String)).size < 3);
    const m = ([a, b]) => (a * a + b * b) / 2;
    return prevoir({
      titre: 'image d\'une moyenne', contexte: r`Un élève travaille avec la fonction carré, $f(x) = x^2$. Voici deux de ses réponses.`,
      copies: [r`$${A[0]}^2 = ${A[0] ** 2}$ et $${A[1]}^2 = ${A[1] ** 2}$, donc $${(A[0] + A[1]) / 2}^2 = ${nb(m(A))}$`, r`$${B[0]}^2 = ${B[0] ** 2}$ et $${B[1]}^2 = ${B[1] ** 2}$, donc $${(B[0] + B[1]) / 2}^2 = ${nb(m(B))}$`],
      demande: r`Que trouverait-il pour $${(C[0] + C[1]) / 2}^2$, à partir de $${C[0]}^2 = ${C[0] ** 2}$ et $${C[1]}^2 = ${C[1] ** 2}$ ?`, answer: vir(m(C)), placeholder: 'Un nombre',
      indice: r`Comparer $${nb(m(A))}$ aux nombres $${A[0] ** 2}$ et $${A[1] ** 2}$.`,
      regle: r`Il calcule la moyenne des deux images : $\frac{${A[0] ** 2} + ${A[1] ** 2}}{2} = ${nb(m(A))}$. Il croit que l'image de la moyenne est la moyenne des images.`,
      calcul: r`$\frac{${C[0] ** 2} + ${C[1] ** 2}}{2} = ${nb(m(C))}$.`, juste: r`$${(C[0] + C[1]) / 2}^2 = ${((C[0] + C[1]) / 2) ** 2}$, plus petit que $${nb(m(C))}$ : la fonction carré est convexe.`,
      aide: r`Lui faire placer les trois points de la courbe et la corde : le milieu de la corde est au-dessus de la courbe. La règle n'est vraie que pour les fonctions affines.`
    });
  };

  const cvxCritique = () => {
    const a = rnd(-5, 5), b = rnd(-5, 5, [a]), k = rnd(1, 4), F = (t, e = '') => (t ? `(${lin([[1, 'x'], [-t, '']])})${e}` : `x${e}`), bad = rnd(1, 3), S = (x) => `(${lin([[1, 'x'], [-x, '']])})`, lo = Math.min(a, b), hi = Math.max(a, b);
    const neg = bad === 1 ? [-a, -b] : [a, b];
    if (bad === 1 && (!a || !b || a === -b)) return cvxCritique();
    return critique({
      titre: 'points d\'inflexion', enonce: r`$f$ est deux fois dérivable sur $\mathbb{R}$ et $f''(x) = ${k === 1 ? '' : k}${F(a, '^2')}${F(b)}$. Donner les abscisses des points d'inflexion de la courbe de $f$.`,
      etapes: [r`La dérivée seconde s'annule en $${neg[0]}$ et en $${neg[1]}$.`,
        bad === 2 ? r`Elle change donc de signe en $${a}$ et en $${b}$.` : r`Le facteur au carré est positif : $f''(x)$ a le signe ${bad === 1 ? 'du dernier facteur, qui change de signe une seule fois' : r`de $${lin([[1, 'x'], [-b, '']])}$`}.`,
        bad === 2 ? r`Donc $f$ est convexe sur $]-\infty ; ${lo}]$, concave sur $[${lo} ; ${hi}]$ et convexe sur $[${hi} ; +\infty[$, ou l'inverse.` : bad === 3 ? r`Donc $f$ est convexe là où $f''$ est négative, c'est-à-dire sur $]-\infty ; ${b}]$, et concave sur $[${b} ; +\infty[$.` : r`Donc $f$ est concave sur $]-\infty ; ${neg[1]}]$ et convexe sur $[${neg[1]} ; +\infty[$.`,
        bad === 2 ? r`Il y a deux points d'inflexion, d'abscisses $${a}$ et $${b}$.` : r`Il y a un seul point d'inflexion, d'abscisse $${neg[1]}$.`],
      fausse: bad,
      pourquoi: [r`$${F(a) === 'x' ? 'x' : lin([[1, 'x'], [-a, '']])} = 0$ donne $x = ${a}$, et $${lin([[1, 'x'], [-b, '']])} = 0$ donne $x = ${b}$ : les signes sont inversés.`,
        r`S'annuler ne suffit pas pour changer de signe. $${F(a, '^2')}$ est positif des deux côtés de $${a}$ : $f''$ ne change de signe qu'en $${b}$.`,
        r`C'est l'inverse : $f$ est convexe là où $f'' \ge 0$. Le point d'inflexion trouvé est juste, mais pas la convexité.`][bad - 1],
      correction: r`$f''$ s'annule en $${a}$ et en $${b}$, mais elle a le signe de $${lin([[1, 'x'], [-b, '']])}$ : elle ne change de signe qu'en $${b}$. $f$ est concave sur $]-\infty ; ${b}]$, convexe sur $[${b} ; +\infty[$, et le seul point d'inflexion a pour abscisse $${b}$.`,
      indice: 'Distinguer « la dérivée seconde s\'annule » et « la dérivée seconde change de signe ».', indice2: 'Un point d\'inflexion est un point où la convexité change : dresser le tableau de signes de la dérivée seconde.'
    });
  };

  const cvxParam = () => {
    const b = rnd(1, 40), M = Math.floor(Math.sqrt(8 * b / 3) + 1e-9), c = rnd(-9, 9, [0]), eg = 3 * M * M === 8 * b;
    return exo({
      title: 'Convexité sur l\'ensemble des réels selon un paramètre', skill: 'Traduire la convexité par une condition sur un trinôme',
      statement: r`Pour un réel $a$, on pose $f(x) = x^4 + ax^3 + ${b === 1 ? '' : b}x^2 ${pm(c)}x$.

**Quel est le plus grand entier $a$ pour lequel $f$ est convexe sur $\mathbb{R}$ ?**`,
      answer: String(M), placeholder: 'Un entier', hint1: r`Calculer $f''(x)$ : c'est un trinôme du second degré.`, hint2: r`Un trinôme dont le coefficient dominant est positif reste positif sur $\mathbb{R}$ si et seulement si son discriminant est négatif ou nul.`,
      solution: r`$f''(x) = 12x^2 + 6ax + ${2 * b}$. $f$ est convexe sur $\mathbb{R}$ si et seulement si $f'' \ge 0$ sur $\mathbb{R}$.

Le discriminant est $\Delta = 36a^2 - 4 \times 12 \times ${2 * b} = 36a^2 - ${96 * b}$. La condition $\Delta \le 0$ donne $a^2 \le ${fr(8 * b, 3)}$.

$${M}^2 = ${M * M}$ et $${M + 1}^2 = ${(M + 1) ** 2}$ : le plus grand entier est $${M}$.${eg ? r` Dans ce cas, $f''$ s'annule une fois sans changer de signe : $f$ est bien convexe.` : ''} Le terme en $x$ ne joue aucun rôle.`
    });
  };

  const cvxProduit = () => {
    const p = rnd(1, 4), q = rnd(1, 4), k = rnd(1, 5), s = k * (p + q);
    if (p === q) return cvxProduit();
    const D = (v, e) => (e === 1 ? v : r`\frac{${v}}{${e}}`), X = (v, e) => (e === 1 ? v : `${v}^${e}`);
    return exo({
      title: 'Produit maximal à somme fixée', skill: 'Appliquer l\'inégalité de Jensen avec des poids',
      statement: r`Les réels $x$ et $y$ sont strictement positifs et $x + y = ${s}$.

**Pour quel couple $(x ; y)$ le produit $${X('x', p)}${X('y', q)}$ est-il maximal ?**`,
      answer: rep([k * p, k * q]), placeholder: '(x ; y)', hint1: r`Prendre le logarithme du produit : $\ln$ est concave.`, hint2: r`$${p === 1 ? '' : p}\ln x + ${q === 1 ? '' : q}\ln y = ${p === 1 ? '' : p}\ln ${D('x', p)} + ${q === 1 ? '' : q}\ln ${D('y', q)} + \text{constante}$. Appliquer l'inégalité de Jensen avec les poids $\frac{${p}}{${p + q}}$ et $\frac{${q}}{${p + q}}$.`,
      solution: r`On cherche le maximum de $${p === 1 ? '' : p}\ln x + ${q === 1 ? '' : q}\ln y$. Comme $\ln$ est concave, avec les poids $\frac{${p}}{${p + q}}$ et $\frac{${q}}{${p + q}}$ :

$\frac{${p}}{${p + q}}\ln ${D('x', p)} + \frac{${q}}{${p + q}}\ln ${D('y', q)} \le \ln\left(\frac{x + y}{${p + q}}\right) = \ln ${k === 1 ? '1' : k}$.

Le membre de droite ne dépend pas de $x$ et $y$. Comme $\ln$ est strictement concave, il y a égalité si et seulement si $${D('x', p)} = ${D('y', q)} = ${k}$.

Le maximum est atteint pour $(x ; y) = ${cpl([k * p, k * q])}$. On le retrouve en étudiant la fonction $x \mapsto ${X('x', p)}(${s} - x)${q === 1 ? '' : `^${q}`}$.`
    });
  };

  const cvxMinimum = () => {
    const a = rnd(-3, 4), m = rnd(-4, 5), k = rnd(1, 4), b = a + rnd(2, 6), v = m + k * (b - a) + rnd(0, 0);
    return exo({
      title: 'Encadrer une valeur avec la convexité', skill: 'Combiner tangente et corde',
      statement: r`Une fonction $f$ est convexe et dérivable sur $\mathbb{R}$. On sait que $f(${a}) = ${m}$, $f'(${a}) = ${k}$ et $f(${b + 1}) = ${m + (k + 2) * (b + 1 - a)}$.

**Donner le meilleur encadrement possible de $f(${b})$, sous la forme d'un couple (minorant ; majorant).**`,
      answer: rep([v, m + (k + 2) * (b - a)]), placeholder: '(minorant ; majorant)', hint1: 'Utiliser la tangente pour minorer et une corde pour majorer.', hint2: r`Tangente en $${a}$ : $f(x) \ge ${m} ${pm(k)}(x - ${par(a)})$. Corde entre les points d'abscisses $${a}$ et $${b + 1}$ : pente $${k + 2}$.`,
      solution: r`• La courbe est au-dessus de sa tangente en $${a}$ : $f(${b}) \ge ${m} + ${k} \times ${b - a} = ${v}$.

• La corde entre les points d'abscisses $${a}$ et $${b + 1}$ a pour pente $\frac{${m + (k + 2) * (b + 1 - a)} - ${par(m)}}{${b + 1 - a}} = ${k + 2}$. La courbe est au-dessous de cette corde : $f(${b}) \le ${m} + ${k + 2} \times ${b - a} = ${m + (k + 2) * (b - a)}$.

Donc $${v} \le f(${b}) \le ${m + (k + 2) * (b - a)}$. On ne peut pas faire mieux : le minorant est atteint par une fonction égale à sa tangente jusqu'en $${b}$, et l'on s'approche du majorant autant que l'on veut avec des fonctions très proches de la corde.`
    });
  };

  const cvxManque = () => manque([
    { s: r`$f$ est dérivable sur un intervalle ouvert $I$ et $f'(c) = 0$, avec $c \in I$.`, c: r`$f$ a un minimum en $c$ sur $I$.`, h: [r`$f$ est convexe sur $I$.`, r`$f$ est concave sur $I$.`, r`$f$ est bornée sur $I$.`, r`$f$ est deux fois dérivable sur $I$.`],
      f: [
        r`Une fonction concave est au-dessous de ses tangentes : en $c$, elle aurait un maximum.`,
        r`$f(x) = x^3$ sur $]-1 ; 1[$ est bornée et $f'(0) = 0$, mais $0$ n'est pas un minimum.`,
        r`$f(x) = x^3$ est deux fois dérivable et $f'(0) = 0$, mais $0$ n'est pas un minimum : la régularité ne suffit pas.`
      ],
      p: r`Une fonction convexe est au-dessus de sa tangente en $c$, qui est horizontale. Sans convexité, $f(x) = x^3$ sur $]-1 ; 1[$ est bornée, deux fois dérivable, et $f'(0) = 0$ sans minimum.` },
    { s: r`$f$ et $g$ sont convexes sur $\mathbb{R}$.`, c: r`$g \circ f$ est convexe sur $\mathbb{R}$.`, h: [r`$g$ est croissante.`, r`$f$ est croissante.`, r`$f$ et $g$ sont positives.`, r`$f$ et $g$ sont dérivables.`],
      f: [
        r`Avec $f(x) = e^x$, croissante, et $g(x) = -x$, $g \circ f(x) = -e^x$ n'est pas convexe. Laquelle des deux fonctions conserve l'inégalité ?`,
        r`Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, positives, la composée $(x^2 - 1)^2$ a deux minimums et une bosse en $0$.`,
        r`Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, dérivables, la composée $(x^2 - 1)^2$ n'est pas convexe : regardez-la près de $0$.`
      ],
      p: r`$g(f((1 - t)x + ty)) \le g((1 - t)f(x) + tf(y))$ demande que $g$ soit croissante. Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, positives et dérivables, $g \circ f(x) = (x^2 - 1)^2$ n'est pas convexe. Avec $f(x) = e^x$, croissante, et $g(x) = -x$, $g \circ f(x) = -e^x$ n'est pas convexe non plus.` },
    { s: r`$f$ est convexe sur l'intervalle $I$.`, c: r`$f$ est continue sur $I$.`, h: [r`$I$ est ouvert.`, r`$I$ est borné.`, r`$f$ est positive.`, r`$f$ est croissante.`],
      f: [
        r`Sur $[0 ; 1]$, intervalle borné, la fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe, avec un saut.`,
        r`La fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe et positive, et elle a un saut en $1$.`,
        r`La fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe et croissante, et elle a un saut en $1$.`
      ],
      p: r`Une fonction convexe peut avoir un saut au bord : la fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe, positive et croissante sur $[0 ; 1]$, et elle n'est pas continue en $1$.` },
    { s: r`$f$ est deux fois dérivable sur un intervalle ouvert contenant $c$, et $f''(c) = 0$.`, c: r`Le point d'abscisse $c$ est un point d'inflexion.`, h: [r`$f''$ change de signe en $c$.`, r`$f'(c) = 0$.`, r`$f''$ est continue.`, r`$f$ est croissante.`],
      f: [
        r`Avec $f(x) = x^4$, $f'(0) = f''(0) = 0$, mais la courbe reste au-dessus de sa tangente.`,
        r`Avec $f(x) = x^4$, $f''$ est continue et $f''(0) = 0$, mais la courbe ne traverse pas sa tangente.`,
        r`Une fonction croissante peut être convexe des deux côtés de $c$ : pensez à $x^4 + x$ près de $0$.`
      ],
      p: r`Pour $f(x) = x^4$, on a $f''(0) = f'(0) = 0$ et $f''$ est continue, mais $f$ est convexe : pas de point d'inflexion. De même pour $x \mapsto x^4 + x$ sur l'intervalle $\left]-\frac{1}{2} ; \frac{1}{2}\right[$, où cette fonction est croissante.` }
  ], 'Tester la conclusion sur $x^2$, $x^3$ et $x^4$.', 'Faire une figure : où la courbe est-elle par rapport à ses tangentes ?');

  const cvxRefuter = () => refuter([
    { a: 'Le produit de deux fonctions convexes est convexe.', o: [r`$f(x) = x^2$ et $g(x) = x$ sur $\mathbb{R}$`, r`$f(x) = x^2$ et $g(x) = x^2$ sur $\mathbb{R}$`, r`$f(x) = x$ et $g(x) = x$ sur $\mathbb{R}$`, r`$f(x) = e^x$ et $g(x) = e^x$ sur $\mathbb{R}$`],
      f: [
        r`Le produit est $x^4$, qui est convexe : cet exemple vérifie l'affirmation.`,
        r`Le produit est $x^2$, qui est convexe : cet exemple vérifie l'affirmation.`,
        r`Le produit est $e^{2x}$, qui est convexe : cet exemple vérifie l'affirmation.`
      ],
      p: r`$f$ et $g$ sont convexes ($g$ est affine), et leur produit $x^3$ est concave sur $]-\infty ; 0]$. Les autres produits, $x^4$, $x^2$ et $e^{2x}$, sont convexes.` },
    { a: 'Une fonction convexe sur ℝ a un minimum.', o: [r`$f(x) = e^x$`, r`$f(x) = x^2 - 3x$`, r`$f(x) = |x|$`, r`$f(x) = x^3$`],
      f: [
        r`Cette fonction du second degré est convexe et a un minimum, en $\frac{3}{2}$ : elle vérifie l'affirmation.`,
        r`Cette fonction est convexe et a un minimum en $0$ : elle vérifie l'affirmation.`,
        r`Cette fonction n'a pas de minimum, mais elle n'est pas convexe sur $\mathbb{R}$ : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$e^x$ est convexe, de limite $0$ en $-\infty$, et ne prend jamais la valeur $0$ : pas de minimum. $x^3$ n'a pas de minimum non plus, mais elle n'est pas convexe sur $\mathbb{R}$.` },
    { a: 'Une fonction convexe est dérivable.', o: [r`$f(x) = |x|$`, r`$f(x) = x^2$`, r`$f(x) = \sqrt{|x|}$`, r`$f(x) = e^{x}$`],
      f: [
        r`Cette fonction est convexe et dérivable partout : elle vérifie l'affirmation.`,
        r`Cette fonction n'est pas dérivable en $0$, mais elle n'est pas convexe non plus : l'hypothèse n'est pas vérifiée.`,
        r`L'exponentielle est convexe et dérivable partout : elle vérifie l'affirmation.`
      ],
      p: r`$|x|$ est convexe (inégalité triangulaire) et n'est pas dérivable en $0$. $\sqrt{|x|}$ ne l'est pas non plus, mais elle n'est pas convexe.` },
    { a: 'Si f est convexe, alors son carré f² est convexe.', o: [r`$f(x) = x^2 - 1$`, r`$f(x) = x^2 + 1$`, r`$f(x) = e^x$`, r`$f(x) = x$`],
      f: [
        r`Ici $f$ est positive : son carré $x^4 + 2x^2 + 1$ est convexe. Que faut-il changer pour créer une bosse ?`,
        r`Le carré est $e^{2x}$, qui est convexe : cet exemple vérifie l'affirmation.`,
        r`Le carré est $x^2$, qui est convexe : cet exemple vérifie l'affirmation.`
      ],
      p: r`$f(x)^2 = (x^2 - 1)^2$ a pour dérivée seconde $12x^2 - 4$, négative en $0$. L'affirmation est vraie si $f$ est convexe **et positive**.` }
  ], 'Vérifier d\'abord que l\'exemple satisfait l\'hypothèse.', 'Calculer la dérivée seconde quand elle existe, ou esquisser la courbe.');

  const cvxJuger = (n) => juger({
    titre: 'Convexité : juger des affirmations', sujet: r`$f$ et $g$ sont deux fonctions convexes sur $\mathbb{R}$.`,
    indice: r`Tester avec $x^2$, $e^x$, $|x|$ et les fonctions affines.`, indice2: r`Une fonction affine est à la fois convexe et concave.`
  }, [
    [r`$f + g$ est convexe.`, r`On ajoute les deux inégalités de convexité.`],
    [r`La fonction $x \mapsto \max(f(x), g(x))$ est convexe.`, r`$f$ et $g$ sont toutes deux majorées par la corde du maximum.`],
    [r`Si $f$ est dérivable, sa courbe est au-dessus de toutes ses tangentes.`, r`C'est une caractérisation des fonctions convexes dérivables.`],
    [r`$f\left(\frac{x + y}{2}\right) \le \frac{f(x) + f(y)}{2}$ pour tous réels $x$ et $y$.`, r`C'est l'inégalité de convexité avec $t = \frac{1}{2}$.`],
    [r`Si $f$ a un minimum local, c'est un minimum sur $\mathbb{R}$ tout entier.`, r`Sinon, la corde vers un point plus bas passerait au-dessous de la courbe près du minimum local.`],
    [r`Si $f$ est majorée sur $\mathbb{R}$, alors $f$ est constante.`, r`Une corde de pente non nulle, prolongée, obligerait $f$ à tendre vers $+\infty$ d'un côté.`]
  ], [
    [r`$fg$ est convexe.`, r`Faux avec $f(x) = x^2$ et $g(x) = x$ : $x^3$ n'est pas convexe sur $\mathbb{R}$.`],
    [r`$f - g$ est convexe.`, r`Faux avec $f = 0$ et $g(x) = x^2$.`],
    [r`$f$ est croissante sur $\mathbb{R}$.`, r`Faux avec $f(x) = x^2$. C'est $f'$, quand elle existe, qui est croissante.`],
    [r`Si $f$ est dérivable, alors $f' \ge 0$.`, r`C'est la dérivée **seconde**, quand elle existe, qui est positive. Exemple : $f(x) = -x$.`],
    [r`$f$ a un minimum sur $\mathbb{R}$.`, r`Faux avec $f(x) = e^x$, qui tend vers $0$ sans l'atteindre.`],
    [r`$f$ est positive.`, r`Faux avec $f(x) = x^2 - 1$ : la convexité ne dit rien du signe.`]
  ], n);

  const cvxOrdre = () => pick([
    () => preuve('dérivée croissante et convexité', r`Soit $f$ dérivable sur un intervalle $I$, avec $f'$ croissante. Soit $a < x < b$ dans $I$. On veut démontrer que $\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(x)}{b - x}$, ce qui équivaut à la convexité.`, [
      r`On applique le théorème des accroissements finis sur $[a ; x]$ : il existe $c_1 \in \,]a ; x[$ tel que $\frac{f(x) - f(a)}{x - a} = f'(c_1)$.`, r`On l'applique aussi sur $[x ; b]$ : il existe $c_2 \in \,]x ; b[$ tel que $\frac{f(b) - f(x)}{b - x} = f'(c_2)$.`, r`On compare les deux points obtenus : $c_1 < x < c_2$.`, r`Comme $f'$ est croissante, cette comparaison donne $f'(c_1) \le f'(c_2)$.`, r`On remplace $f'(c_1)$ et $f'(c_2)$ par les taux d'accroissement : c'est l'inégalité annoncée.`
    ], 'On passe de la dérivée aux pentes des cordes grâce au théorème des accroissements finis, utilisé deux fois.'),
    () => preuve('un minimum local est global', r`Soit $f$ convexe sur $\mathbb{R}$, avec un minimum local en $c$. Soit $x \neq c$. On veut démontrer que $f(x) \ge f(c)$.`, [
      r`Pour $t \in \,]0 ; 1]$, on pose $x_t = (1 - t)c + tx$. Ce point tend vers $c$ quand $t$ tend vers $0$.`, r`Comme $c$ est un minimum local, on a donc $f(x_t) \ge f(c)$ pour un $t > 0$ assez petit, que l'on fixe.`, r`Pour ce $t$, la convexité donne $f(x_t) \le (1 - t)f(c) + tf(x)$.`, r`On combine ces deux inégalités : $f(c) \le (1 - t)f(c) + tf(x)$, soit $tf(c) \le tf(x)$.`, r`On divise par $t > 0$ : $f(c) \le f(x)$.`
    ], 'On part d\'un point quelconque $x$ et on se rapproche de $c$ le long du segment : c\'est là que l\'information locale est disponible.'),
    () => preuve('position par rapport aux tangentes', r`Soit $f$ dérivable et convexe sur un intervalle $I$, et $a, x \in I$ avec $x \neq a$. On veut démontrer que $f(x) \ge f(a) + f'(a)(x - a)$.`, [
      r`Soit $t \in \,]0 ; 1]$. La convexité donne $f(a + t(x - a)) \le f(a) + t(f(x) - f(a))$.`, r`On soustrait $f(a)$ et on divise par $t > 0$ : $\frac{f(a + t(x - a)) - f(a)}{t} \le f(x) - f(a)$.`, r`On fait tendre $t$ vers $0$ dans cette inégalité. Le membre de gauche tend vers $f'(a)(x - a)$, dérivée en $0$ de $t \mapsto f(a + t(x - a))$.`, r`Une inégalité large passe à la limite, donc $f'(a)(x - a) \le f(x) - f(a)$.`, r`On ajoute $f(a)$ aux deux membres : la courbe est au-dessus de la tangente au point d'abscisse $a$.`
    ], 'Le membre de droite ne dépend pas de $t$ : c\'est ce qui permet de passer à la limite.'),
    () => preuve('inégalité entre moyennes', r`Soit $x_1, \ldots, x_n$ des réels strictement positifs. On veut démontrer que $\sqrt[n]{x_{1}x_2 \cdots x_n} \le \frac{x_1 + \ldots + x_n}{n}$.`, [
      r`La fonction $\ln$ a pour dérivée seconde $x \mapsto -\frac{1}{x^2}$, strictement négative sur $]0 ; +\infty[$.`, r`Elle est donc concave, et l'inégalité de Jensen avec les poids $\frac{1}{n}$ donne $\frac{1}{n}\sum \ln x_i \le \ln\left(\frac{1}{n}\sum x_i\right)$.`, r`Dans cette inégalité, le membre de gauche est $\frac{1}{n}\ln(x_{1}x_2 \cdots x_n) = \ln\sqrt[n]{x_{1}x_2 \cdots x_n}$.`, r`On obtient $\ln\sqrt[n]{x_{1}x_2 \cdots x_n} \le \ln\left(\frac{x_1 + \ldots + x_n}{n}\right)$.`, r`La fonction exponentielle est croissante : on l'applique aux deux membres et on obtient l'inégalité annoncée.`
    ], r`Le logarithme transforme un produit en somme : c'est ce qui permet d'appliquer l'inégalité de Jensen.`)
  ])();

  // ===================================================================== capes-09 : suites et séries
  /** Coefficient a = p/q d'une suite arithmético-géométrique, sous forme [p, q] */
  const RAISONS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [-1, 2], [-1, 3], [3, 5]];

  const suPointFixe = () => {
    const [p, q] = pick(RAISONS), l = rnd(-6, 8, [0]), b = [l * (q - p), q], u0 = rnd(-9, 9, [l]);
    return exo({
      title: 'Point fixe d\'une suite arithmético-géométrique', skill: 'Trouver la constante à soustraire',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${fr(p, q)}u_n ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$.

**Pour quel réel $\ell$ la suite $(u_n - \ell)$ est-elle géométrique ?**`,
      answer: String(l), placeholder: 'Un entier', hint1: r`$\ell$ est la valeur que la relation de récurrence laisse inchangée.`, hint2: r`Résoudre $\ell = ${fr(p, q)}\ell ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$.`,
      solution: r`On cherche $\ell$ tel que $\ell = ${fr(p, q)}\ell ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$ : $${fr(q - p, q)}\ell = ${fr(...b)}$, donc $\ell = ${l}$.

Par soustraction des deux relations, $u_{n+1} - ${par(l)} = ${fr(p, q)}(u_n - ${par(l)})$ : la suite $(u_n - ${par(l)})$ est géométrique de raison $${fr(p, q)}$.

Comme $\left|${fr(p, q)}\right| < 1$, on en déduit aussi que $u_n \to ${l}$.`
    });
  };

  const suEscalier = () => {
    let y, u, t; do { y = Array.from({ length: 7 }, () => rnd(0, 6)); u = rnd(0, 6); t = [u, y[u], y[y[u]], y[y[y[u]]]]; } while (new Set(t).size < 4 || y.some((v, i) => i && Math.abs(v - y[i - 1]) > 3));
    const P = plan(0, 6, 0, 6, 34);
    return exo({
      title: 'Termes construits sur un graphique', skill: 'Itérer une fonction graphiquement',
      statement: r`Voici la courbe d'une fonction $f$ (en bleu) et la droite d'équation $y = x$ (en pointillés).${svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de f, en bleu, est la ligne brisée qui joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}. La droite d'équation y = x est en pointillés.`, P.body + L(P.X(0), P.Y(0), P.X(6), P.Y(6), { c: GREEN, d: '6 4', w: 1.8 }) + poly(y.map((v, i) => [P.X(i), P.Y(v)]), BLUE) + y.map((v, i) => dot(P.X(i), P.Y(v), BLUE)).join(''))}La suite $(u_n)$ est définie par $u_0 = ${u}$ et $u_{n+1} = f(u_n)$.

**Que vaut $u_3$ ?**`,
      answer: String(t[3]), placeholder: 'Un entier', hint1: r`Lire d'abord $u_1 = f(${u})$ : c'est une ordonnée.`, hint2: r`La droite $y = x$ sert à reporter $u_1$ sur l'axe des abscisses. On recommence alors avec $f(u_1)$.`,
      solution: r`$u_1 = f(${u}) = ${t[1]}$, puis $u_2 = f(${t[1]}) = ${t[2]}$, et $u_3 = f(${t[2]}) = ${t[3]}$.

À chaque étape, on lit une ordonnée, puis on la reporte en abscisse avec la droite d'équation $y = x$.`
    });
  };

  const suLimitePossible = () => {
    const l = rnd(2, 9), a = rnd(1, 2 * l - 1), b = l * l - a * l;
    if (!b || b < 0) return suLimitePossible();
    const u0 = rnd(0, 12, [l]);
    return exo({
      title: 'Seule limite possible d\'une suite récurrente', skill: 'Passer à la limite dans une relation de récurrence',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = \sqrt{${lin([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ **converge**.

**Quelle est sa limite ?**`,
      answer: String(l), placeholder: 'Un entier', hint1: r`La fonction $x \mapsto \sqrt{${lin([[a, 'x'], [b, '']])}}$ est continue : on peut passer à la limite.`, hint2: r`La limite $\ell$ est positive et vérifie $\ell^2 = ${lin([[a, r`\ell`], [b, '']])}$.`,
      solution: r`Tous les termes sont positifs, donc $\ell \ge 0$. La fonction est continue : en passant à la limite, $\ell = \sqrt{${lin([[a, r`\ell`], [b, '']])}}$.

Donc $\ell^2 - ${lin([[a, r`\ell`]])} - ${b} = 0$, soit $(\ell - ${l})(\ell + ${l - a}) = 0$. La seule solution positive est $\ell = ${l}$.

Ce calcul ne démontre pas la convergence : il donne la limite **si** elle existe.`
    });
  };

  const suTerme = () => {
    const [p, q] = pick(RAISONS), l = rnd(-5, 8, [0]), C = rnd(-9, 9, [0]), n = rnd(2, 3), u0 = l + C, v = [l * q ** n + C * p ** n, q ** n], b = l * (q - p);
    return exo({
      title: 'Terme général d\'une suite arithmético-géométrique', skill: 'Écrire le terme général',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${fr(p, q)}u_n${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$.

On peut écrire $u_n = A \times \left(${fr(p, q)}\right)^n + B$. **Donner le couple $(A ; B)$.**`,
      answer: rep([C, l]), placeholder: '(A ; B)', hint1: r`Chercher d'abord le réel $\ell$ tel que $\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$.`, hint2: r`La suite $(u_n - \ell)$ est géométrique : $u_n - \ell = (u_0 - \ell)\left(${fr(p, q)}\right)^n$.`,
      solution: r`L'équation $\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$ donne $\ell = ${l}$.

La suite $(u_n - \ell)$ est géométrique de raison $${fr(p, q)}$ et de premier terme $u_0 - \ell = ${u0} - ${par(l)} = ${C}$.

Donc $u_n = ${C} \times \left(${fr(p, q)}\right)^n${l ? ` ${pm(l)}` : ''}$ : $(A ; B) = ${cpl([C, l])}$. Contrôle : la formule donne $u_{${n}} = ${fr(...v)}$, comme la récurrence.`
    });
  };

  const suModele = () => {
    const d = pick([10, 20, 25, 40, 50]), l = 100 * rnd(3, 30), k = l * d / 100, u0 = 100 * rnd(1, 40), [ctx, add] = pick([[`Une médiathèque compte $${nb(u0)}$ abonnés en 2026. Chaque année, $${d}\\,\\%$ des abonnés ne se réinscrivent pas, et`, 'nouveaux abonnés s\'inscrivent'], [`Un étang contient $${nb(u0)}$ poissons. Chaque année, leur nombre diminue de $${d}\\,\\%$, puis`, 'poissons sont ajoutés'], [`Une association a $${nb(u0)}$ adhérents. Chaque année, elle en perd $${d}\\,\\%$ et`, 'personnes la rejoignent']]);
    if (u0 === l) return suModele();
    return exo({
      title: 'Évolution à long terme d\'une population', skill: 'Modéliser par une suite arithmético-géométrique',
      statement: r`${ctx} $${nb(k)}$ ${add}.

**Vers quelle valeur cet effectif tend-il à long terme ?**`,
      answer: String(l), placeholder: 'Un entier', hint1: r`Noter $u_n$ l'effectif après $n$ années et écrire $u_{n+1}$ en fonction de $u_n$.`, hint2: r`Perdre $${d}\,\%$, c'est multiplier par $${nb(1 - d / 100)}$. Chercher ensuite la valeur stable.`,
      solution: r`$u_{n+1} = ${nb(1 - d / 100)}u_n + ${nb(k)}$.

La valeur stable vérifie $\ell = ${nb(1 - d / 100)}\ell + ${nb(k)}$, donc $${nb(d / 100)}\ell = ${nb(k)}$ et $\ell = ${nb(l)}$.

$(u_n - ${nb(l)})$ est géométrique de raison $${nb(1 - d / 100)}$, comprise entre $-1$ et $1$ : elle tend vers $0$, donc $u_n \to ${nb(l)}$. L'effectif de départ ne change pas cette limite.`
    });
  };

  const suPeriode = () => {
    const [p, q] = pick([[3, 1], [2, 1], [4, 1], [5, 1], [3, 2], [5, 2], [-1, 1], [-2, 1], [2, 3], [1, 3], [5, 3]]), f = ([a, b]) => { const n = [a - b, a]; return red(...n); }, u = [[p, q]]; for (let i = 0; i < 3; i++) u.push(f(u[i]));
    const N = rnd(60, 900) * 3 + rnd(1, 2), k = N % 3;
    return exo({
      title: 'Terme de rang élevé d\'une suite périodique', skill: 'Conjecturer puis exploiter une période',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${fr(p, q)}$ et $u_{n+1} = 1 - \frac{1}{u_n}$.

**Que vaut $u_{${N}}$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...u[k]), placeholder: 'Un nombre', hint1: 'Calculer les quatre premiers termes.', hint2: r`Si $u_3 = u_0$, la suite se répète de trois en trois : seul compte le reste de $${N}$ dans la division par $3$.`,
      solution: r`$u_1 = ${fr(...u[1])}$, $u_2 = ${fr(...u[2])}$ et $u_3 = ${fr(...u[3])} = u_0$.

Chaque terme ne dépend que du précédent, donc $u_{n+3} = u_n$ pour tout $n$ (récurrence immédiate).

$${N} = 3 \times ${(N - k) / 3} + ${k}$, donc $u_{${N}} = u_{${k}} = ${fr(...u[k])}$. Cette suite est bornée et diverge.`
    });
  };

  const suSeuil = () => {
    const [p, q] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [1, 5]]), l = rnd(-5, 8), C = rnd(-9, 9, [0]), k = rnd(1, 3), eps = 10 ** -k; let n = 0; while (Math.abs(C) * (p / q) ** n >= eps) n++;
    if (n < 2) return suSeuil();
    const b = l * (q - p);
    return exo({
      title: 'Rang à partir duquel l\'écart est petit', skill: 'Contrôler la vitesse de convergence',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${l + C}$ et $u_{n+1} = ${fr(p, q)}u_n${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$. Elle converge vers un réel $\ell$.

**Quel est le plus petit entier $n$ tel que $|u_n - \ell| < ${k > 1 ? `10^{-${k}}` : nb(0.1)}$ ?**`,
      answer: String(n), placeholder: 'Un entier', hint1: r`Exprimer $u_n - \ell$ en fonction de $n$.`, hint2: r`$|u_n - \ell| = |u_0 - \ell| \times \left(${fr(p, q)}\right)^n$. Calculer les puissances successives, ou utiliser le logarithme.`,
      solution: r`$\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$ donne $\ell = ${l}$, et $u_0 - \ell = ${C}$.

Donc $|u_n - \ell| = ${Math.abs(C) === 1 ? '' : r`${Math.abs(C)} \times `}\left(${fr(p, q)}\right)^n$. Cette suite est décroissante.

Pour $n = ${n - 1}$, l'écart vaut environ $${nb(+(Math.abs(C) * (p / q) ** (n - 1)).toPrecision(3))}$ ; pour $n = ${n}$, environ $${nb(+(Math.abs(C) * (p / q) ** n).toPrecision(3))}$. Le premier rang qui convient est $${n}$.`
    });
  };

  const suCritique = () => {
    const l = rnd(3, 9), a = rnd(1, l - 1), b = l * l - a * l, up = Math.random() < 0.5, u0 = up ? rnd(l + 1, l + 9) : rnd(0, l - 1), bad = up ? rnd(1, 3) : pick([1, 3]), f = r`\sqrt{${lin([[a, 'x'], [b, '']])}}`, J = up ? r`[${l} ; +\infty[` : `[0 ; ${l}]`, mono = up ? 'décroissante' : 'croissante';
    return critique({
      titre: 'suite définie par récurrence', enonce: r`Étudier la suite définie par $u_0 = ${u0}$ et $u_{n+1} = f(u_n)$, où $f(x) = ${f}$.`,
      etapes: [bad === 1 ? r`Sur $[0 ; +\infty[$, l'équation $f(x) = x$ a une seule solution, $${l}$. Donc $(u_n)$ converge vers $${l}$.` : r`Sur $[0 ; +\infty[$, l'équation $f(x) = x$ a une seule solution, $${l}$ : c'est la seule limite possible.`,
        r`$f$ est croissante et $f(${l}) = ${l}$, donc l'intervalle $${J}$ est stable par $f$. Il contient $u_0$, donc tous les $u_n$.`,
        bad === 2 ? r`$f$ est croissante, donc la suite $(u_n)$ est croissante.` : r`$u_1 ${up ? '<' : '>'} u_0$ et $f$ est croissante, donc par récurrence $(u_n)$ est ${mono}.`,
        bad === 3 ? r`$(u_n)$ est ${mono}, donc elle converge.` : bad === 2 ? r`$(u_n)$ est croissante et on connaît sa seule limite possible : on conclut.` : r`$(u_n)$ est ${mono} et ${up ? 'minorée' : 'majorée'} par $${l}$, donc elle converge, et sa limite est $${l}$.`],
      fausse: [1, 3, 4][bad - 1],
      pourquoi: [r`Résoudre $f(x) = x$ donne les limites **possibles**. Cela ne démontre pas la convergence : la suite définie par $v_{n+1} = -v_n$ et $v_0 = 1$ diverge, et pourtant $0$ est la seule solution de $-x = x$.`,
        r`Le sens de variation de $f$ donne seulement que $(u_n)$ est monotone. Le sens dépend du signe de $u_1 - u_0$ : ici $u_1 < u_0$, donc la suite est décroissante.`,
        r`Une suite ${mono} converge si elle est ${up ? 'minorée' : 'majorée'}. Cette hypothèse, obtenue à l'étape 2, doit être citée : sans elle, la suite pourrait tendre vers $${up ? '-' : '+'}\infty$.`][bad - 1],
      correction: r`L'intervalle $${J}$ est stable par $f$ et contient $u_0$. $f$ est croissante et $u_1 ${up ? '<' : '>'} u_0$, donc $(u_n)$ est ${mono}. Elle est ${up ? 'minorée' : 'majorée'} par $${l}$, donc elle converge. $f$ est continue : la limite vérifie $f(\ell) = \ell$, donc $\ell = ${l}$.`,
      indice: 'Pour chaque conclusion, chercher le théorème utilisé et vérifier que toutes ses hypothèses sont là.', indice2: r`Une suite monotone converge si elle est bornée du bon côté. Le sens de variation se lit sur le signe de $u_1 - u_0$.`
    });
  };

  /** Séries à classer : [terme général, converge ?, raison] */
  const serieAlea = () => pick([
    () => { const p = rnd(1, 5), q = rnd(2, 4); return p % q === 0 && p / q === 1 ? serieAlea() : [r`\frac{1}{n^{${fr(p, q)}}}`, p > q, r`Série de Riemann d'exposant $${fr(p, q)}$, ${p > q ? 'strictement supérieur' : 'inférieur ou égal'} à $1$.`]; },
    () => { const p = rnd(1, 7), q = rnd(2, 6, [p]); return pgcd(p, q) > 1 ? serieAlea() : [r`\left(${fr(p, q)}\right)^n`, p < q, r`Série géométrique de raison $${fr(p, q)}$, ${p < q ? 'comprise entre $-1$ et $1$' : 'supérieure à $1$ : le terme général ne tend pas vers $0$'}.`]; },
    () => { const p = rnd(1, 3); return [r`\frac{(-1)^n}{${p === 1 ? 'n' : p === 2 ? r`\sqrt{n}` : 'n^2'}}`, true, r`Critère des séries alternées : la valeur absolue du terme général décroît vers $0$.`]; },
    () => { const k = rnd(2, 6); return [r`\frac{(-1)^nn}{n + ${k}}`, false, r`La valeur absolue du terme général tend vers $1$, et non vers $0$.`]; },
    () => { const k = rnd(2, 9); return [r`\frac{${k}^n}{n!}`, true, r`Règle de d'Alembert : le quotient de deux termes successifs vaut $\frac{${k}}{n + 1}$, qui tend vers $0$.`]; },
    () => { const k = rnd(2, 5), a = rnd(1, 5); return [r`\frac{n^${k}}{${a + 1}^n}`, true, r`Règle de d'Alembert : le quotient de deux termes successifs tend vers $\frac{1}{${a + 1}} < 1$.`]; },
    () => { const a = rnd(1, 2); return [r`\ln\left(1 + \frac{1}{${a === 1 ? 'n' : 'n^2'}}\right)`, a === 2, r`Terme positif équivalent à $\frac{1}{${a === 1 ? 'n' : 'n^2'}}$ : même nature que cette série de Riemann.`]; },
    () => { const a = rnd(1, 4), b = rnd(1, 9), k = rnd(2, 3); return [r`\frac{n + ${a}}{n^${k} + ${b}}`, k === 3, r`Terme positif équivalent à $\frac{1}{${k === 2 ? 'n' : 'n^2'}}$.`]; }
  ])();
  const suNature = () => {
    for (;;) {
      const L = Array.from({ length: 4 }, serieAlea), c = L.filter((s) => s[1]).length;
      if (new Set(L.map((s) => s[0])).size < 4 || !c || c === 4) continue;
      return G._multiQuestion({
        titre: 'Reconnaître les séries convergentes', competence: 'Choisir un critère de convergence', sujet: r`Chaque proposition affirme la convergence d'une série (les sommes commencent à $n = 1$).`,
        propositions: L.map(([t, v, p]) => ({ t: r`La série $\sum ${t}$ converge.`, v, p })), indice: r`Regarder d'abord si le terme général tend vers $0$.`, indice2: r`Ensuite : comparaison à une série de Riemann ou géométrique pour les termes positifs, règle de d'Alembert avec des puissances ou des factorielles, critère des séries alternées.`
      });
    }
  };

  const suHomographie = () => {
    // u -> (au + b)/(u + d), points fixes s et t : raison (a - s)/(a - t) de (u - s)/(u - t)
    const s = rnd(1, 4), t = -rnd(1, 4), a = rnd(1, 6, [s]), d = a - s - t, b = -s * t, k = red(a - s, a - t), u0 = rnd(5, 9);
    if (d <= 0 || a * d - b === 0 || Math.abs(k[0]) === k[1]) return suHomographie();
    return exo({
      title: 'Récurrence homographique', skill: 'Se ramener à une suite géométrique',
      statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = \frac{${lin([[a, 'u_n'], [b, '']])}}{u_n + ${d}}$. On admet qu'elle est bien définie et que ses termes sont strictement positifs. On pose $v_n = \frac{u_n - ${s}}{u_n + ${-t}}$.

La suite $(v_n)$ est géométrique. **Quelle est sa raison ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...k), placeholder: 'Un nombre', hint1: r`Calculer $u_{n+1} - ${s}$ et $u_{n+1} + ${-t}$, en réduisant au même dénominateur.`, hint2: r`On peut factoriser le premier numérateur par $u_n - ${s}$ et le second par $u_n + ${-t}$. Le dénominateur commun se simplifie dans le quotient.`,
      solution: r`$u_{n+1} - ${s} = \frac{${lin([[a, 'u_n'], [b, '']])} - ${s === 1 ? '' : s}(u_n + ${d})}{u_n + ${d}} = \frac{${a - s === 1 ? '' : a - s === -1 ? '-' : a - s}(u_n - ${s})}{u_n + ${d}}$.

$u_{n+1} + ${-t} = \frac{${lin([[a, 'u_n'], [b, '']])} + ${-t === 1 ? '' : -t}(u_n + ${d})}{u_n + ${d}} = \frac{${a - t === 1 ? '' : a - t}(u_n + ${-t})}{u_n + ${d}}$.

Par quotient, $v_{n+1} = ${fr(...k)}v_n$ : la raison est $${fr(...k)}$. Comme elle est comprise entre $-1$ et $1$, $v_n \to 0$ et $u_n \to ${s}$.`
    });
  };

  const suRetrouver = () => {
    const a = pick([-3, -2, 2, 3, 4, 5]), b = rnd(-9, 9, [0]), u0 = rnd(-4, 5), u1 = a * u0 + b, u2 = a * u1 + b;
    if (u1 === u0) return suRetrouver();
    return exo({
      title: 'Récurrence retrouvée avec trois termes', skill: 'Résoudre un problème inverse',
      statement: r`Une suite vérifie $u_{n+1} = au_n + b$ pour tout $n$, avec $a$ et $b$ réels. On connaît $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_2 = ${u2}$.

**Donner le couple $(a ; b)$.**`,
      answer: rep([a, b]), placeholder: '(a ; b)', hint1: r`Écrire la relation pour $n = 0$ et pour $n = 1$, puis soustraire.`, hint2: r`$u_2 - u_1 = a(u_1 - u_0)$ : les différences successives forment une suite géométrique.`,
      solution: r`$u_1 = au_0 + b$ et $u_2 = au_1 + b$. Par différence, $u_2 - u_1 = a(u_1 - u_0)$ : $${u2 - u1} = ${lin([[u1 - u0, 'a']])}$, donc $a = ${a}$.

Puis $b = u_1 - au_0 = ${u1} - ${par(a)} \times ${par(u0)} = ${b}$.

Contrôle : $${a} \times ${par(u1)} ${pm(b)} = ${u2}$.`
    });
  };

  const suManque = () => manque([
    { s: r`$(u_n)$ est une suite croissante de réels.`, c: r`$(u_n)$ converge.`, h: [r`$(u_n)$ est majorée.`, r`$(u_n)$ est minorée.`, r`$u_{n+1} - u_n \to 0$.`, r`$(u_n)$ est positive.`],
      f: [
        r`Une suite croissante est toujours minorée, par son premier terme : cela n'apporte rien.`,
        r`$u_n = \sqrt{n}$ est croissante, avec $u_{n+1} - u_n \to 0$, et elle tend vers $+\infty$.`,
        r`$u_n = n$ est croissante et positive, et elle tend vers $+\infty$. Qu'est-ce qui l'en empêcherait ?`
      ],
      p: r`C'est le théorème de la limite monotone. $u_n = \sqrt{n}$ est croissante, positive, minorée, avec $u_{n+1} - u_n \to 0$, et elle tend vers $+\infty$.` },
    { s: r`$u_{n+1} = f(u_n)$ pour tout $n$, et $(u_n)$ converge vers $\ell$, où $f$ est définie sur $\mathbb{R}$.`, c: r`$f(\ell) = \ell$.`, h: [r`$f$ est continue en $\ell$.`, r`$f$ est croissante.`, r`$f$ est bornée.`, r`$(u_n)$ est monotone.`],
      f: [
        r`Une fonction croissante peut avoir un saut en $\ell$ : dans ce cas, $f(u_n)$ ne tend pas forcément vers $f(\ell)$.`,
        r`Une fonction bornée peut avoir un saut en $\ell$ : dans ce cas, $f(u_n)$ ne tend pas forcément vers $f(\ell)$.`,
        r`La monotonie de $(u_n)$ aide à prouver sa convergence, qui est déjà donnée. Quelle étape du passage à la limite dans $u_{n+1} = f(u_n)$ reste à justifier ?`
      ],
      p: r`On passe à la limite dans $u_{n+1} = f(u_n)$ : cela demande $f(u_n) \to f(\ell)$. Prendre $u_0 = 1$ et $f$ égale à $-1$ pour $x \le 0$, à $\frac{x}{2}$ sur $]0 ; 1]$ et à $\frac{1}{2}$ pour $x > 1$ : $f$ est croissante et bornée, la suite est monotone et tend vers $0$, mais $f(0) = -1$.` },
    { s: r`$u_n \sim v_n$ et la série $\sum v_n$ converge.`, c: r`La série $\sum u_n$ converge.`, h: [r`$v_n$ est positif à partir d'un certain rang.`, r`$v_n$ tend vers $0$.`, r`$(u_n)$ est bornée.`, r`$u_n - v_n$ tend vers $0$.`],
      f: [
        r`C'est déjà vrai, puisque $\sum v_n$ converge : cela n'apporte rien.`,
        r`Une suite équivalente à une suite qui tend vers $0$ est déjà bornée : cela n'apporte rien.`,
        r`Avec $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = v_n + \frac{1}{n}$, la différence tend vers $0$, mais $\sum u_n$ diverge.`
      ],
      p: r`Sans signe constant, c'est faux : $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = v_n + \frac{1}{n}$ sont équivalents, $\sum v_n$ converge et $\sum u_n$ diverge.` },
    { s: r`$(u_n)$ est géométrique de raison $q$, avec $u_0 \neq 0$.`, c: r`$\sum u_n$ converge.`, h: [r`$|q| < 1$`, r`$q < 1$`, r`$|q| \le 1$`, r`$q > 0$`],
      f: [
        r`Cette condition laisse passer $q = -2$, pour lequel la suite n'est même pas bornée.`,
        r`Cette condition laisse passer $q = 1$ et $q = -1$, pour lesquels le terme général ne tend pas vers $0$.`,
        r`Cette condition laisse passer $q = 2$, pour lequel le terme général ne tend pas vers $0$.`
      ],
      p: r`$q < 1$ laisse passer $q = -2$, pour lequel $(u_n)$ n'est même pas bornée. $|q| \le 1$ laisse passer $q = 1$ et $q = -1$, pour lesquels le terme général ne tend pas vers $0$.` },
    { s: r`$(u_n)$ est positive et tend vers $0$.`, c: r`La série $\sum (-1)^nu_n$ converge.`, h: [r`$(u_n)$ est décroissante.`, r`$(u_n)$ est majorée.`, r`$u_n \le 1$ pour tout $n$.`, r`$u_n \neq 0$ pour tout $n$.`],
      f: [
        r`Une suite positive qui tend vers $0$ est déjà majorée : cela n'apporte rien.`,
        r`Avec $u_n = \frac{1}{n}$ pour $n$ pair et $\frac{1}{n^2}$ pour $n$ impair, tous les termes sont inférieurs ou égaux à $1$, et la série alternée diverge.`,
        r`Avec $u_n = \frac{1}{n}$ pour $n$ pair et $\frac{1}{n^2}$ pour $n$ impair, aucun terme n'est nul, et la série alternée diverge.`
      ],
      p: r`C'est le critère des séries alternées. Avec $u_n = \frac{1}{n}$ pour $n$ pair et $u_n = \frac{1}{n^2}$ pour $n$ impair, la suite est positive, majorée, tend vers $0$, et la série diverge.` }
  ], 'Chercher une suite qui vérifie tout ce qui est donné, mais pas la conclusion.', r`Penser à $\sqrt{n}$, à $\frac{(-1)^n}{\sqrt{n}}$, et aux raisons négatives.`);

  const suRefuter = () => refuter([
    { a: 'Si le terme général d\'une série tend vers 0, la série converge.', o: [r`$u_n = \frac{1}{n}$`, r`$u_n = \frac{1}{n^2}$`, r`$u_n = \frac{n}{n + 1}$`, r`$u_n = \frac{(-1)^n}{n}$`],
      f: [
        r`$\sum \frac{1}{n^2}$ converge (série de Riemann) : cet exemple vérifie l'affirmation.`,
        r`La série diverge, mais $\frac{n}{n + 1}$ tend vers $1$, pas vers $0$ : l'hypothèse n'est pas vérifiée.`,
        r`Cette série converge, par le critère des séries alternées : cet exemple vérifie l'affirmation.`
      ],
      p: r`$\frac{1}{n} \to 0$ et la série harmonique diverge. Pour $\frac{n}{n + 1}$, la série diverge aussi, mais le terme général tend vers $1$ : l'hypothèse n'est pas vérifiée.` },
    { a: 'Si f est croissante, la suite définie par u_{n+1} = f(u_n) est croissante.'.replace('u_{n+1} = f(u_n)', '$u_{n+1} = f(u_n)$'), o: [r`$f(x) = \frac{x}{2}$ et $u_0 = 1$`, r`$f(x) = x + 1$ et $u_0 = 1$`, r`$f(x) = 2x$ et $u_0 = 1$`, r`$f(x) = -x$ et $u_0 = 1$`],
      f: [
        r`$f$ est croissante, et la suite $1, 2, 3, \ldots$ aussi : cet exemple vérifie l'affirmation.`,
        r`$f$ est croissante, et la suite $1, 2, 4, \ldots$ aussi : cet exemple vérifie l'affirmation.`,
        r`La suite n'est pas croissante, mais $f(x) = -x$ ne l'est pas non plus : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$f$ est croissante et $u_n = \frac{1}{2^n}$ est décroissante. La fonction $-x$ donne une suite non monotone, mais elle n'est pas croissante : elle ne contredit pas l'affirmation.` },
    { a: 'Une suite bornée converge.', o: [r`$u_n = (-1)^n$`, r`$u_n = n$`, r`$u_n = \frac{(-1)^n}{n}$`, r`$u_n = (-1)^nn$`],
      f: [
        r`Cette suite diverge, mais elle n'est pas bornée : l'hypothèse n'est pas vérifiée.`,
        r`Cette suite change de signe, mais elle est bornée et tend vers $0$ : elle vérifie l'affirmation.`,
        r`Cette suite n'a pas de limite, mais elle n'est pas bornée non plus : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$(-1)^n$ reste entre $-1$ et $1$ et n'a pas de limite. $n$ et $(-1)^nn$ divergent, mais ne sont pas bornées.` },
    { a: 'Si la série de terme général u_n converge, la série de terme général u_n² converge.'.replace('u_n converge', '$u_n$ converge').replace('u_n²', '$u_n^2$'), o: [r`$u_n = \frac{(-1)^n}{\sqrt{n}}$`, r`$u_n = \frac{(-1)^n}{n}$`, r`$u_n = \frac{1}{n^2}$`, r`$u_n = \frac{1}{\sqrt{n}}$`],
      f: [
        r`Ici $u_n^2 = \frac{1}{n^2}$, et les deux séries convergent : cet exemple vérifie l'affirmation.`,
        r`Ici $u_n^2 = \frac{1}{n^4}$, et les deux séries convergent : cet exemple vérifie l'affirmation.`,
        r`$\sum \frac{1}{\sqrt{n}}$ diverge : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`La série converge par le critère des séries alternées, et $u_n^2 = \frac{1}{n}$ donne la série harmonique, qui diverge. L'affirmation est vraie pour des termes positifs.` },
    { a: 'Une suite qui tend vers +∞ est croissante.', o: [r`$u_n = n + 2(-1)^n$`, r`$u_n = n^2$`, r`$u_n = (-1)^nn$`, r`$u_n = -n$`],
      f: [
        r`$n^2$ tend vers $+\infty$ et la suite est croissante : cet exemple vérifie l'affirmation.`,
        r`Cette suite n'est pas croissante, mais elle ne tend pas vers $+\infty$ : ses termes de rang impair tendent vers $-\infty$.`,
        r`Cette suite tend vers $-\infty$ : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$u_n \ge n - 2$, donc $u_n \to +\infty$. Mais $u_{n+1} - u_n = 1 - 4(-1)^n$ est négatif pour $n$ pair. $(-1)^nn$ n'est pas croissante, mais elle ne tend pas vers $+\infty$.` }
  ], 'L\'exemple doit vérifier l\'hypothèse, et contredire la conclusion.', 'Calculer les premiers termes de chaque suite.');

  const suJuger = (n) => juger({
    titre: 'Suites et séries : juger des affirmations', sujet: r`$(u_n)$ est une suite de réels.`, indice: r`Distinguer la suite $(u_n)$, sa limite et la série $\sum u_n$.`, indice2: r`Attention à l'ordre des quantificateurs, et aux signes : $(-1)^n$ réfute beaucoup d'affirmations.`
  }, [
    [r`Si $\sum u_n$ converge, alors $u_n \to 0$.`, r`$u_n = S_n - S_{n-1}$ est la différence de deux suites de même limite.`],
    [r`Toute suite convergente est bornée.`, r`À partir d'un certain rang, elle reste dans $]\ell - 1 ; \ell + 1[$ ; il reste un nombre fini de termes.`],
    [r`Si $\sum |u_n|$ converge, alors $\sum u_n$ converge.`, r`La convergence absolue entraîne la convergence.`],
    [r`Si $u_n \to 1$, alors $u_n > 0$ à partir d'un certain rang.`, r`On applique la définition de la limite avec $\varepsilon = \frac{1}{2}$ : $u_n > \frac{1}{2}$ à partir d'un certain rang.`],
    [r`Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite, alors $(u_n)$ converge.`, r`Un rang convient pour les termes pairs, un autre pour les impairs : on prend le plus grand.`],
    [r`Si $u_{n+1} = \frac{1}{2}u_n + 1$, alors $u_n \to 2$, quel que soit $u_0$.`, r`$u_n - 2 = \frac{1}{2^n}(u_0 - 2) \to 0$.`]
  ], [
    [r`Si $u_n \to 0$, alors $\sum u_n$ converge.`, r`Faux avec $u_n = \frac{1}{n}$.`],
    [r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, r`Faux avec $u_n = \sqrt{n}$ ou $u_n = \ln n$.`],
    [r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, r`Faux avec $u_n = (-1)^n$. C'est vrai si la limite de $|u_n|$ est $0$.`],
    [r`Si $u_n < 1$ pour tout $n$ et si $u_n \to \ell$, alors $\ell < 1$.`, r`On a seulement $\ell \le 1$ : une inégalité stricte devient large à la limite. Exemple : $1 - \frac{1}{n}$.`],
    [r`« Pour tout $n$, il existe $M$ tel que $|u_n| \le M$ » signifie que $(u_n)$ est bornée.`, r`Les quantificateurs sont échangés : cette phrase est toujours vraie. Il faut un même $M$ pour tous les $n$.`],
    [r`Si $\frac{u_{n+1}}{u_n} \to 1$, avec $u_n > 0$, alors $\sum u_n$ diverge.`, r`La règle de d'Alembert ne conclut pas dans ce cas : $\sum \frac{1}{n^2}$ converge.`]
  ], n);

  const suOrdre = () => pick([
    () => preuve('théorème de la limite monotone', r`Soit $(u_n)$ une suite croissante et majorée. On veut démontrer qu'elle converge.`, [
      r`L'ensemble des termes de la suite est non vide et majoré : il a une borne supérieure, notée $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le **plus petit** majorant, $\ell - \varepsilon$ n'est pas un majorant : il existe $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, la croissance de la suite donne $u_n \ge u_N > \ell - \varepsilon$.`, r`De plus $u_n \le \ell$, car $\ell$ est un majorant. Donc, pour $n \ge N$ : $\ell - \varepsilon < u_n \le \ell$.`, r`On a trouvé, pour tout $\varepsilon > 0$, un rang à partir duquel $|u_n - \ell| < \varepsilon$ : la suite converge vers $\ell$.`
    ], 'Tout repose sur la propriété de la borne supérieure, vraie dans ℝ et fausse dans ℚ.'),
    () => preuve('divergence de la série harmonique', r`On pose $H_n = 1 + \frac{1}{2} + \ldots + \frac{1}{n}$. On veut démontrer que $(H_n)$ diverge.`, [
      r`On considère la différence $H_{2n} - H_n = \frac{1}{n + 1} + \frac{1}{n + 2} + \ldots + \frac{1}{2n}$.`, r`Cette somme a $n$ termes, et chacun est supérieur ou égal à $\frac{1}{2n}$.`, r`Donc $H_{2n} - H_n \ge n \times \frac{1}{2n} = \frac{1}{2}$ pour tout $n \ge 1$.`, r`Supposons maintenant que $(H_n)$ converge vers $\ell$. Alors $H_{2n} - H_n \to \ell - \ell = 0$.`, r`C'est incompatible avec la minoration par $\frac{1}{2}$ : la suite $(H_n)$ diverge.`
    ], 'On minore un paquet de termes par un nombre fixe. Une suite convergente ne le permet pas.'),
    () => preuve('suite arithmético-géométrique', r`Soit $a \neq 1$, $b \in \mathbb{R}$ et $(u_n)$ telle que $u_{n+1} = au_n + b$. On veut démontrer que $u_n = \ell + a^n(u_0 - \ell)$, avec $\ell = \frac{b}{1 - a}$.`, [
      r`Le réel $\ell = \frac{b}{1 - a}$ existe car $a \neq 1$, et il vérifie $\ell = a\ell + b$.`, r`On soustrait cette égalité de $u_{n+1} = au_n + b$ : on obtient $u_{n+1} - \ell = a(u_n - \ell)$.`, r`On pose $v_n = u_n - \ell$. La relation précédente s'écrit $v_{n+1} = av_n$.`, r`$(v_n)$ est donc géométrique de raison $a$ : $v_n = a^nv_0$ pour tout $n$.`, r`On revient à $u_n = \ell + v_n$, avec $v_0 = u_0 - \ell$ : $u_n = \ell + a^n(u_0 - \ell)$.`
    ], r`Le nombre $\ell$ est la valeur que la récurrence ne change pas. On mesure l'écart à cette valeur.`),
    () => preuve('suite récurrente croissante et majorée', r`Soit $u_0 = 0$ et $u_{n+1} = \sqrt{u_n + 2}$. On veut démontrer que $(u_n)$ converge vers $2$.`, [
      r`Soit $f(x) = \sqrt{x + 2}$. $f$ est croissante, $f(0) = \sqrt{2} \ge 0$ et $f(2) = 2$ : l'intervalle $[0 ; 2]$ est stable par $f$.`, r`Comme $u_0$ est dans cet intervalle stable, $0 \le u_n \le 2$ pour tout $n$, par récurrence.`, r`On étudie la monotonie : $u_0 \le u_1$, et $f$ est croissante, donc $u_n \le u_{n+1}$ pour tout $n$, par récurrence.`, r`La suite est croissante et majorée par $2$ : elle converge vers un réel $\ell \in [0 ; 2]$.`, r`$f$ est continue, donc $\ell = \sqrt{\ell + 2}$, soit $\ell^2 - \ell - 2 = 0$. La seule solution dans $[0 ; 2]$ est $\ell = 2$.`
    ], 'L\'équation $f(\\ell) = \\ell$ vient en dernier : elle identifie la limite, dont l\'existence est déjà démontrée.'),
    () => preuve('critère des séries alternées', r`Soit $(a_n)$ une suite décroissante de limite $0$ et $S_n = \sum_{k=0}^{n} (-1)^ka_k$. On veut démontrer que $(S_n)$ converge.`, [
      r`On compare deux termes de rang pair : $S_{2n+2} - S_{2n} = a_{2n+2} - a_{2n+1} \le 0$, donc $(S_{2n})$ décroît.`, r`De la même façon, on compare deux termes de rang impair : $S_{2n+3} - S_{2n+1} = a_{2n+2} - a_{2n+3} \ge 0$, donc $(S_{2n+1})$ croît.`, r`L'écart entre ces deux suites extraites est $S_{2n+1} - S_{2n} = -a_{2n+1}$, qui tend vers $0$.`, r`Une suite décroît, l'autre croît et leur différence tend vers $0$ : elles sont adjacentes, donc convergent vers une même limite $S$.`, r`Les termes pairs et les termes impairs tendent vers le même réel $S$ : la suite $(S_n)$ converge vers $S$.`
    ], 'La décroissance de $(a_n)$ sert à la monotonie des deux suites extraites, et la limite nulle à leur écart.')
  ])();

  // ===================================================================== capes-10 : arithmétique
  const ppcm = (a, b) => a * b / pgcd(a, b);
  const premiersDe = (n) => { const f = []; for (let p = 2; p <= n; p++) if (n % p === 0) { let e = 0; while (n % p === 0) { n /= p; e++; } f.push([p, e]); } return f; };
  const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  /** « a ≡ b », ou « b » seul si les deux nombres sont égaux */
  const reduit = (a, b) => (a === b ? String(b) : r`${a} \equiv ${b}`);
  const ecrire = (F) => F.map(([p, e]) => (e === 1 ? String(p) : `${p}^${e > 9 ? `{${e}}` : e}`)).join(r` \times `);

  const ariDivision = () => {
    const b = rnd(5, 23), q = -rnd(2, 19), rr = rnd(1, b - 1), a = b * q + rr;
    return exo({
      title: 'Division euclidienne d\'un entier négatif', skill: 'Respecter la condition sur le reste',
      statement: r`**Donner le couple (quotient ; reste) de la division euclidienne de $${a}$ par $${b}$.**`,
      answer: rep([q, rr]), placeholder: '(q ; r)', hint1: r`Le reste d'une division euclidienne n'est jamais négatif.`, hint2: r`On cherche $q$ et $r$ tels que $${a} = ${b}q + r$ avec $0 \le r < ${b}$. Chercher le plus grand multiple de $${b}$ inférieur ou égal à $${a}$.`,
      solution: r`Le plus grand multiple de $${b}$ inférieur ou égal à $${a}$ est $${b} \times (${q}) = ${b * q}$.

Donc $${a} = ${b} \times (${q}) + ${rr}$, avec $0 \le ${rr} < ${b}$ : le quotient est $${q}$ et le reste $${rr}$.

L'écriture $${a} = ${b} \times (${q + 1}) - ${b - rr}$ est juste, mais ce n'est pas une division euclidienne.`
    });
  };

  const ariPpcm = () => {
    const g = rnd(2, 15), x = rnd(2, 9), y = rnd(2, 9, [x]);
    if (pgcd(x, y) !== 1) return ariPpcm();
    const a = g * x, b = g * y;
    return exo({
      title: 'Ppcm obtenu avec le pgcd', skill: 'Relier pgcd et ppcm',
      statement: r`L'algorithme d'Euclide a donné $${a} \wedge ${b} = ${g}$.

**En déduire $${a} \vee ${b}$.**`,
      answer: String(g * x * y), placeholder: 'Un entier', hint1: 'Il n\'est pas nécessaire de décomposer les deux nombres.', hint2: r`Pour $a, b \ge 1$ : $(a \wedge b)(a \vee b) = ab$.`,
      solution: r`$(a \wedge b)(a \vee b) = ab$, donc $${a} \vee ${b} = \frac{${a} \times ${b}}{${g}} = ${a} \times ${y} = ${nb(g * x * y)}$.

Contrôle : $${nb(g * x * y)} = ${a} \times ${y} = ${b} \times ${x}$ est bien un multiple des deux nombres.`
    });
  };

  const ariChiffre = () => {
    const d = pick([9, 11]), n = 5, c = Array.from({ length: n }, (_, i) => rnd(i ? 0 : 1, 9)), i = rnd(1, 3), P = c.map((_, k) => (d === 9 ? 1 : (n - 1 - k) % 2 ? -1 : 1)), S = c.reduce((s, x, k) => s + (k === i ? 0 : x * P[k]), 0), sol = Array.from({ length: 10 }, (_, x) => x).filter((x) => (S + P[i] * x) % d === 0);
    if (sol.length !== 1 || i === 1 && c[0] === 1) return ariChiffre();
    const t = c.map((x, k) => (k === i ? 'x' : x)).join('');
    return exo({
      title: 'Chiffre effacé et divisibilité', skill: 'Démontrer et utiliser un critère de divisibilité',
      statement: r`Le nombre de cinq chiffres $\overline{${t}}$, où $x$ est un chiffre effacé, est divisible par $${d}$.

**Que vaut $x$ ?**`,
      answer: String(sol[0]), placeholder: 'Un chiffre', hint1: r`Écrire le nombre avec des puissances de $10$ et raisonner modulo $${d}$.`, hint2: d === 9 ? r`$10 \equiv 1 \pmod{9}$ : un entier est congru à la somme de ses chiffres.` : r`$10 \equiv -1 \pmod{11}$ : un entier est congru à la somme **alternée** de ses chiffres, en partant de la droite avec le signe $+$.`,
      solution: r`${d === 9 ? r`$10 \equiv 1 \pmod{9}$, donc $10^k \equiv 1 \pmod{9}$ : le nombre est congru à la somme de ses chiffres, $${S} + x$.` : r`$10 \equiv -1 \pmod{11}$, donc $10^k \equiv (-1)^k \pmod{11}$ : le nombre est congru à la somme alternée de ses chiffres, $${P[i] < 0 ? `${S} - x` : `${S} + x`}$.`}

Il faut $${P[i] < 0 ? `${S} - x` : `${S} + x`} \equiv 0 \pmod{${d}}$ avec $0 \le x \le 9$. La seule solution est $x = ${sol[0]}$.`
    });
  };

  const ariLegendre = () => {
    const p = pick([2, 3, 5, 7]), n = rnd(p === 7 ? 30 : 20, 130), T = []; for (let q = p; q <= n; q *= p) T.push([q, Math.floor(n / q)]);
    const s = T.reduce((a, t) => a + t[1], 0);
    return exo({
      title: 'Exposant d\'un nombre premier dans une factorielle', skill: 'Compter des multiples',
      statement: r`**Quel est l'exposant de $${p}$ dans la décomposition de $${n}!$ en facteurs premiers ?**`,
      answer: String(s), placeholder: 'Un entier', hint1: r`Compter les multiples de $${p}$ entre $1$ et $${n}$, puis ceux qui apportent un facteur de plus.`, hint2: r`Les multiples de $${p}$ apportent chacun un facteur $${p}$, les multiples de $${p * p}$ un facteur supplémentaire, etc.`,
      solution: r`Entre $1$ et $${n}$ : ${T.map(([q, k]) => r`$${k}$ ${k > 1 ? 'multiples' : 'multiple'} de $${q}$`).join(', ')}.

Chaque multiple de $${p}$ apporte un facteur $${p}$, chaque multiple de $${p * p}$ un de plus, et ainsi de suite. L'exposant est $${T.map((t) => t[1]).join(' + ')} = ${s}$.${p === 5 ? r` C'est aussi le nombre de zéros à la fin de $${n}!$, car le facteur $2$ est plus fréquent que le facteur $5$.` : ''}`
    });
  };

  const ariEleve = () => {
    const L = [[4, 6], [6, 9], [4, 10], [6, 8], [6, 10], [9, 12], [8, 12], [10, 15], [6, 15], [12, 18], [14, 21], [10, 25]], [A, B, C] = melange(L);
    return prevoir({
      titre: 'divisible par deux nombres', contexte: 'Voici deux affirmations écrites par un élève.', copies: [`Un nombre divisible par $${A[0]}$ et par $${A[1]}$ est divisible par $${A[0] * A[1]}$.`, `Un nombre divisible par $${B[0]}$ et par $${B[1]}$ est divisible par $${B[0] * B[1]}$.`],
      demande: r`Quel nombre écrirait-il pour « divisible par $${C[0]}$ et par $${C[1]}$ » ?`, answer: String(C[0] * C[1]), placeholder: 'Un entier', indice: r`Chercher un nombre divisible par $${A[0]}$ et par $${A[1]}$, mais pas par $${A[0] * A[1]}$.`,
      regle: r`Il multiplie les deux nombres. Cette règle est vraie seulement s'ils sont premiers entre eux, d'après une conséquence du théorème de Gauss. Contre-exemple : $${ppcm(...A)}$ est divisible par $${A[0]}$ et par $${A[1]}$, mais pas par $${A[0] * A[1]}$.`,
      calcul: r`$${C[0]} \times ${C[1]} = ${C[0] * C[1]}$.`, juste: r`Les multiples communs de $${C[0]}$ et $${C[1]}$ sont les multiples de leur ppcm, $${ppcm(...C)}$.`,
      aide: r`Lui faire écrire la liste des multiples communs de $${C[0]}$ et $${C[1]}$ : elle commence à $${ppcm(...C)}$. Comparer ensuite avec $2$ et $3$, premiers entre eux, pour lesquels sa règle est juste.`
    });
  };

  const ariCritique = (juste) => {
    const g = rnd(2, 5), a1 = rnd(2, 7), n1 = rnd(3, 11), x0 = rnd(1, n1 - 1);
    if (pgcd(a1, n1) !== 1 || pgcd(g, n1) === n1) return ariCritique(juste);
    const n = g * n1, a = g * a1, b1 = a1 * x0 % n1, b = g * b1, inv = Array.from({ length: n1 }, (_, i) => i).find((i) => i * a1 % n1 === 1), bad = juste === true ? 2 : rnd(1, 3);
    if (!b1 || inv < 2 || b1 % a1 === 0 || bad === 3 && inv * b1 % n1 === (inv + b1) % n1 || pgcd(a1, n) !== 1 && bad === 2 && juste !== true) return ariCritique(juste);
    const M = bad === 2 ? n : n1, i2 = bad === 2 ? Array.from({ length: n }, (_, i) => i).find((i) => i * a1 % n === 1) : inv;
    if (i2 === undefined) return ariCritique(juste);
    const xs = i2 * b1 % M, sols = Array.from({ length: g }, (_, k) => x0 + k * n1);
    return critique({
      titre: 'équation de congruence', enonce: r`Résoudre dans $\mathbb{Z}$ l'équation $${a}x \equiv ${b} \pmod{${n}}$.`,
      etapes: [bad === 1 ? r`$${a}$ n'est pas premier avec $${n}$, donc $${a}$ n'a pas d'inverse modulo $${n}$ : l'équation n'a pas de solution.` : r`$${a} \wedge ${n} = ${g}$ divise $${b}$ : l'équation a des solutions.`,
        bad === 1 ? r`On contrôle ce résultat avec $x = 0$ : $0 \equiv ${b} \pmod{${n}}$ est faux.` : r`On divise par $${g}$ : l'équation équivaut à $${a1}x \equiv ${b1} \pmod{${M}}$.`,
        bad === 1 ? r`L'ensemble des solutions est donc vide.` : bad === 3 ? r`Comme $${a1} \times ${inv} \equiv 1 \pmod{${n1}}$, on ajoute $${inv}$ aux deux membres : $x \equiv ${reduit(b1 + inv, (b1 + inv) % n1)} \pmod{${n1}}$.` : r`Comme $${a1} \times ${i2} \equiv 1 \pmod{${M}}$, on multiplie par $${i2}$ : $x \equiv ${reduit(i2 * b1, xs)} \pmod{${M}}$.`],
      fausse: bad,
      pourquoi: [r`L'absence d'inverse ne prouve pas l'absence de solution. La bonne condition est : $${a} \wedge ${n} = ${g}$ divise $${b}$. Elle est vérifiée, et $x = ${x0}$ est solution : $${a} \times ${x0} = ${a * x0} \equiv ${b} \pmod{${n}}$.`,
        r`$${a}x \equiv ${b} \pmod{${n}}$ signifie $${a}x - ${b} = ${n}k$. En divisant par $${g}$, on divise **aussi le module** : $${a1}x - ${b1} = ${n1}k$.`,
        r`Pour isoler $x$, on **multiplie** les deux membres par l'inverse de $${a1}$. Ajouter $${inv}$ ne fait pas disparaître le coefficient.`][bad - 1],
      correction: r`$${a} \wedge ${n} = ${g}$ divise $${b}$, et l'équation équivaut à $${a1}x \equiv ${b1} \pmod{${n1}}$. L'inverse de $${a1}$ modulo $${n1}$ est $${inv}$, donc $x \equiv ${reduit(inv * b1, x0)} \pmod{${n1}}$. Entre $0$ et $${n - 1}$, il y a $${g}$ solutions : $${sols.join(' ; ')}$.`,
      indice: r`Remplacer $x$ par une valeur proposée, ou par quelques petites valeurs, pour contrôler le résultat.`, indice2: r`Une congruence modulo $n$ est une égalité $ax - b = nk$ : la traduire ainsi avant de simplifier.`,
      juste: juste === true ? { demande: r`**Quel est le plus petit entier positif solution de l'équation ?**`, answer: String(x0), placeholder: 'Un entier' } : null
    });
  };
  const ariRectifier = () => ariCritique(true);

  const ariPgcdParam = () => {
    const a = rnd(2, 7), c = rnd(2, 7, [a]), b = rnd(1, 9), d = rnd(1, 9), D = Math.abs(a * d - b * c);
    if (![5, 7, 11, 13, 17, 19, 23].includes(D) || pgcd(a, D) !== 1 || pgcd(c, D) !== 1) return ariPgcdParam();
    const n = Array.from({ length: D }, (_, i) => i).find((i) => (a * i + b) % D === 0), inv = Array.from({ length: D }, (_, i) => i).find((i) => a * i % D === 1);
    if (n < 2) return ariPgcdParam();
    const s = a * d - b * c > 0 ? 1 : -1, u = lin([[s * a, `(${lin([[c, 'n'], [d, '']])})`], [-s * c, `(${lin([[a, 'n'], [b, '']])})`]]);
    return exo({
      title: 'Pgcd de deux expressions', skill: 'Éliminer la variable par combinaison linéaire',
      statement: r`Pour $n \in \mathbb{N}$, on pose $d_n = (${lin([[a, 'n'], [b, '']])}) \wedge (${lin([[c, 'n'], [d, '']])})$.

**Quel est le plus petit entier naturel $n$ pour lequel $d_n > 1$ ?**`,
      answer: String(n), placeholder: 'Un entier', hint1: r`Un diviseur commun divise toute combinaison des deux nombres : en trouver une qui ne dépend pas de $n$.`, hint2: r`Calculer $${u}$.`,
      solution: r`$d_n$ divise $${u} = ${D}$. Ce nombre est premier, donc $d_n$ vaut $1$ ou $${D}$.

$d_n = ${D}$ si et seulement si $${D}$ divise $${lin([[a, 'n'], [b, '']])}$ (alors $${D}$ divise aussi l'autre nombre, car $${D} \wedge ${a} = 1$).

$${lin([[a, 'n']])} \equiv ${-b} \pmod{${D}}$. L'inverse de $${a}$ est $${inv}$, donc $n \equiv ${-b * inv} \equiv ${n} \pmod{${D}}$.

Le plus petit entier naturel est $${n}$ : on obtient $${a * n + b} \wedge ${c * n + d} = ${D}$.`
    });
  };

  const ariCouples = () => {
    const P = melange([2, 3, 5, 7]), k = rnd(2, 3), g = rnd(2, 9); let F; do F = P.slice(0, k).map((p) => [p, rnd(1, p === 2 ? 3 : p === 3 ? 2 : 1)]); while (F.reduce((a, [p, e]) => a * p ** e, 1) > 300);
    F.sort((x, y) => x[0] - y[0]); const m = F.reduce((a, [p, e]) => a * p ** e, 1);
    return exo({
      title: 'Couples de pgcd et de ppcm donnés', skill: 'Se ramener à des entiers premiers entre eux',
      statement: r`**Combien y a-t-il de couples $(a, b)$ d'entiers strictement positifs tels que $a \wedge b = ${g}$ et $a \vee b = ${nb(g * m)}$ ?**

*Les couples $(a, b)$ et $(b, a)$ comptent séparément.*`,
      answer: String(2 ** k), placeholder: 'Un entier', hint1: r`Écrire $a = ${g}a'$ et $b = ${g}b'$, avec $a'$ et $b'$ premiers entre eux.`, hint2: r`On obtient $a'b' = ${m}$. Chaque facteur premier de $${m}$ va entièrement dans $a'$ ou entièrement dans $b'$.`,
      solution: r`$a = ${g}a'$ et $b = ${g}b'$ avec $a' \wedge b' = 1$. Alors $a \vee b = ${g}a'b'$, donc $a'b' = \frac{${nb(g * m)}}{${g}} = ${m}$.

$${m} = ${ecrire(F)}$. Comme $a'$ et $b'$ sont premiers entre eux, chaque puissance de nombre premier est tout entière dans $a'$ ou dans $b'$.

Il y a $2$ choix pour chacun des $${k}$ nombres premiers, donc $2^${k} = ${2 ** k}$ couples.`
    });
  };

  const ariFermat = () => {
    const k = pick([3, 5, 7, 9, 11, 13, 17, 19, 21, 23, 25, 29, 31]), P = []; for (let p = 2; p <= k; p++) if (premiersDe(p).length === 1 && premiersDe(p)[0][1] === 1 && (k - 1) % (p - 1) === 0) P.push(p);
    const N = P.reduce((a, b) => a * b, 1);
    return exo({
      title: 'Diviseurs premiers communs à une famille d\'entiers', skill: 'Utiliser le petit théorème de Fermat',
      statement: r`On considère les nombres $n^{${k}} - n$, pour tous les entiers $n$.

**Quel est le plus grand nombre premier qui les divise tous ?**`,
      answer: String(P[P.length - 1]), placeholder: 'Un nombre premier', hint1: r`Factoriser $n^{${k}} - n = n(n^{${k - 1}} - 1)$, puis chercher une condition sur $p$ pour que $n^{${k - 1}} \equiv 1 \pmod{p}$ dès que $p$ ne divise pas $n$.`, hint2: r`Petit théorème de Fermat : si $p$ est premier et ne divise pas $n$, alors $n^{p-1} \equiv 1 \pmod{p}$. Chercher les $p$ premiers tels que $p - 1$ divise $${k - 1}$.`,
      solution: r`Soit $p$ premier. Si $p - 1$ divise $${k - 1}$, alors $n^{${k - 1}} \equiv 1 \pmod{p}$ pour tout $n$ non divisible par $p$, et $p$ divise $n^{${k}} - n$ dans tous les cas.

Réciproquement, on admet que le groupe multiplicatif de $\mathbb{Z}/p\mathbb{Z}$ a un élément d'ordre $p - 1$ : la condition est donc nécessaire.

Les diviseurs $d$ de $${k - 1}$ sont $${divis(k - 1).join(' ; ')}$. Parmi les nombres $d + 1$, ceux qui sont premiers sont $${P.join(' ; ')}$. Le plus grand est $${P[P.length - 1]}$.${k === 3 ? '' : r` Tous les nombres $n^{${k}} - n$ sont même divisibles par leur produit, $${nb(N)}$.`}`
    });
  };

  const ariManque = () => manque([
    { s: r`$a$, $b$ et $c$ sont des entiers, et $a$ divise $bc$.`, c: r`$a$ divise $c$.`, h: [r`$a$ et $b$ sont premiers entre eux.`, r`$a$ ne divise pas $b$.`, r`$b$ et $c$ sont premiers entre eux.`, r`$a$ est inférieur à $c$.`],
      f: [
        r`$6$ divise $4 \times 9$ et ne divise pas $4$, mais $6$ ne divise pas $9$ : ses facteurs se partagent entre $4$ et $9$.`,
        r`$4$ et $9$ sont premiers entre eux et $6$ divise $4 \times 9$, mais $6$ ne divise pas $9$. C'est de $a$ qu'il faut parler.`,
        r`$6$ divise $4 \times 9$ et $6 < 9$, mais $6$ ne divise pas $9$ : la taille des nombres ne suffit pas.`
      ],
      p: r`C'est le théorème de Gauss. $6$ divise $4 \times 9$, ne divise pas $4$, $4$ et $9$ sont premiers entre eux et $6 < 9$, mais $6$ ne divise pas $9$.` },
    { s: r`$a$ est un entier et $n$ un entier supérieur ou égal à $2$.`, c: r`$a^{n-1} \equiv 1 \pmod{n}$.`, h: [r`$n$ est premier et ne divise pas $a$.`, r`$n$ est premier.`, r`$a$ et $n$ sont premiers entre eux.`, r`$n$ est impair et ne divise pas $a$.`],
      f: [
        r`Il reste un cas à exclure : si $n$ divise $a$, alors $a^{n-1} \equiv 0 \pmod{n}$.`,
        r`Avec $a = 2$ et $n = 9$, premiers entre eux, $2^8 = 256 \equiv 4 \pmod{9}$. Quelle propriété manque-t-il à $n$ ?`,
        r`Avec $a = 2$ et $n = 9$, impair, $2^8 = 256 \equiv 4 \pmod{9}$ : être impair ne suffit pas.`
      ],
      p: r`C'est le petit théorème de Fermat. Si $n$ est premier et divise $a$, alors $a^{n-1} \equiv 0$. Si $n = 9$ et $a = 2$, premiers entre eux, $2^8 = 256 \equiv 4 \pmod{9}$.` },
    { s: r`$m$ et $n$ divisent tous les deux l'entier $N$.`, c: r`$mn$ divise $N$.`, h: [r`$m$ et $n$ sont premiers entre eux.`, r`$m$ et $n$ sont distincts.`, r`$mn \le N$.`, r`$N$ est pair.`],
      f: [
        r`$4$ et $6$ sont distincts et divisent $36$, mais $24$ ne divise pas $36$.`,
        r`$4$ et $6$ divisent $36$ et $24 \le 36$, mais $24$ ne divise pas $36$ : comparer les tailles ne suffit pas.`,
        r`$4$ et $6$ divisent $36$, qui est pair, mais $24$ ne divise pas $36$. C'est de $m$ et de $n$ qu'il faut parler.`
      ],
      p: r`$4$ et $6$ divisent $36$, sont distincts, $24 \le 36$ et $36$ est pair, mais $24$ ne divise pas $36$.` },
    { s: r`$ax \equiv ay \pmod{n}$, avec $n \ge 2$.`, c: r`$x \equiv y \pmod{n}$.`, h: [r`$a$ et $n$ sont premiers entre eux.`, r`$a \not\equiv 0 \pmod{n}$.`, r`$a$ est premier.`, r`$x$ et $y$ sont premiers entre eux.`],
      f: [
        r`Modulo $6$, $2$ n'est pas nul et $2 \times 1 \equiv 2 \times 4$, mais $1 \not\equiv 4$.`,
        r`$2$ est premier et $2 \times 1 \equiv 2 \times 4 \pmod{6}$, mais $1 \not\equiv 4 \pmod{6}$.`,
        r`$1$ et $4$ sont premiers entre eux et $2 \times 1 \equiv 2 \times 4 \pmod{6}$, mais $1 \not\equiv 4 \pmod{6}$. La condition doit porter sur $a$.`
      ],
      p: r`$n$ divise $a(x - y)$ : le théorème de Gauss conclut si $a \wedge n = 1$. Sinon, $2 \times 1 \equiv 2 \times 4 \pmod{6}$, avec $2$ premier et non nul modulo $6$, et $1$ et $4$ premiers entre eux, mais $1 \not\equiv 4 \pmod{6}$.` },
    { s: r`$a$, $b$ et $d$ sont des entiers strictement positifs, et il existe des entiers $u$ et $v$ tels que $au + bv = d$.`, c: r`$a \wedge b = d$.`, h: [r`$d$ divise $a$ et $b$.`, r`$d$ est inférieur à $a$ et à $b$.`, r`$u$ et $v$ sont premiers entre eux.`, r`$d$ est différent de $1$.`],
      f: [
        r`$5 \times (-1) + 7 \times 1 = 2$, avec $2 < 5$ et $2 < 7$, mais $5 \wedge 7 = 1$.`,
        r`$5 \times (-1) + 7 \times 1 = 2$, et $-1$ et $1$ sont premiers entre eux, mais $5 \wedge 7 = 1$.`,
        r`$5 \times (-1) + 7 \times 1 = 2$, avec $d = 2 \neq 1$, mais $5 \wedge 7 = 1$. Pour $d = 1$, le résultat est justement toujours vrai.`
      ],
      p: r`$au + bv = d$ prouve seulement que $a \wedge b$ divise $d$. Par exemple $5 \times (-1) + 7 \times 1 = 2$, avec $2 < 5$, et $-1$ et $1$ sont premiers entre eux ; pourtant $5 \wedge 7 = 1$. Pour $d = 1$, l'hypothèse est automatique : c'est le théorème de Bézout.` }
  ], 'Chercher un contre-exemple avec de petits nombres non premiers entre eux.', r`Essayer avec $4$ et $6$, ou modulo $6$ et modulo $9$.`);

  const ariRefuter = () => refuter([
    { a: 'Si n divise un produit ab, alors n divise a ou n divise b.', o: [r`$n = 6$, $a = 4$, $b = 9$`, r`$n = 5$, $a = 10$, $b = 3$`, r`$n = 6$, $a = 12$, $b = 5$`, r`$n = 7$, $a = 2$, $b = 3$`],
      f: [
        r`$5$ divise $30$, et il divise aussi $10$ : cet exemple vérifie l'affirmation.`,
        r`$6$ divise $60$, et il divise aussi $12$ : cet exemple vérifie l'affirmation.`,
        r`$7$ ne divise pas $2 \times 3 = 6$ : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$6$ divise $36$, mais ni $4$ ni $9$. Pour $n = 7$, le produit $6$ n'est pas divisible par $7$. L'affirmation est vraie si $n$ est premier (lemme d'Euclide).` },
    { a: 'Pour tout entier naturel n, le nombre n² + n + 11 est premier.', o: [r`$n = 10$`, r`$n = 4$`, r`$n = 9$`, r`$n = 1$`],
      f: [
        r`$4^2 + 4 + 11 = 31$, qui est premier : cet exemple vérifie l'affirmation.`,
        r`$9^2 + 9 + 11 = 101$, qui est premier : cet exemple vérifie l'affirmation.`,
        r`$1^2 + 1 + 11 = 13$, qui est premier : cet exemple vérifie l'affirmation.`
      ],
      p: r`$10^2 + 10 + 11 = 121 = 11^2$. Pour $n = 1$, $4$ et $9$, on trouve $13$, $31$ et $101$, qui sont premiers. Des vérifications, même nombreuses, ne prouvent pas « pour tout ».` },
    { a: 'Si a et n sont deux entiers non nuls tels que n ne divise pas a, alors a est inversible modulo n.', o: [r`$a = 4$ et $n = 6$`, r`$a = 5$ et $n = 6$`, r`$a = 12$ et $n = 6$`, r`$a = 3$ et $n = 7$`],
      f: [
        r`$5 \times 5 = 25 \equiv 1 \pmod{6}$ : $5$ est inversible, l'affirmation est vérifiée.`,
        r`$6$ divise $12$ : l'hypothèse n'est pas vérifiée.`,
        r`$3 \times 5 = 15 \equiv 1 \pmod{7}$ : $3$ est inversible, l'affirmation est vérifiée.`
      ],
      p: r`$4 \wedge 6 = 2 \neq 1$ : les multiples de $4$ sont pairs et ne sont jamais congrus à $1$ modulo $6$. Pour $a = 12$, $6$ divise $a$ : l'hypothèse n'est pas vérifiée.` },
    { a: 'Le produit de deux nombres premiers, augmenté de 1, est premier.', o: [r`$3$ et $5$`, r`$2$ et $3$`, r`$2$ et $5$`, r`$2$ et $11$`],
      f: [
        r`$2 \times 3 + 1 = 7$, qui est premier : cet exemple vérifie l'affirmation.`,
        r`$2 \times 5 + 1 = 11$, qui est premier : cet exemple vérifie l'affirmation.`,
        r`$2 \times 11 + 1 = 23$, qui est premier : cet exemple vérifie l'affirmation.`
      ],
      p: r`$3 \times 5 + 1 = 16$ n'est pas premier. $2 \times 3 + 1 = 7$, $2 \times 5 + 1 = 11$ et $2 \times 11 + 1 = 23$ le sont.` }
  ], 'Calculer sur chaque exemple, sans chercher de théorie.', 'Un contre-exemple vérifie l\'hypothèse et pas la conclusion.');

  const ariJuger = (n) => juger({
    titre: 'Arithmétique : juger des affirmations', sujet: r`$a$, $b$, $c$ et $n$ sont des entiers strictement positifs, avec $n \ge 2$.`,
    indice: r`Tester chaque affirmation avec de petits nombres, en particulier avec $4$ et $6$.`, indice2: r`Gauss et Fermat ont chacun une hypothèse. Sans elle, un contre-exemple existe.`
  }, [
    [r`Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$.`, r`On multiplie la congruence par elle-même.`],
    [r`$a \wedge b = a \wedge (b + 5a)$.`, r`Les diviseurs communs sont les mêmes : c'est le principe de l'algorithme d'Euclide.`],
    [r`Si $a \wedge b = 1$ et $a \wedge c = 1$, alors $a \wedge bc = 1$.`, r`On multiplie les deux relations de Bézout, ou on raisonne sur un facteur premier commun.`],
    [r`Si $p$ est premier, alors $a^p \equiv a \pmod{p}$ pour tout $a$.`, r`C'est la forme du petit théorème de Fermat qui ne demande aucune hypothèse sur $a$.`],
    [r`Un entier supérieur à $1$ et non premier a un diviseur premier inférieur ou égal à sa racine carrée.`, r`Si $N = uv$ avec $u \le v$, alors $u^2 \le N$, et tout facteur premier de $u$ convient.`],
    [r`Si $a \wedge b = d$, alors $\frac{a}{d}$ et $\frac{b}{d}$ sont premiers entre eux.`, r`On divise la relation de Bézout $au + bv = d$ par $d$.`]
  ], [
    [r`Si $ab \equiv 0 \pmod{n}$, alors $a \equiv 0$ ou $b \equiv 0 \pmod{n}$.`, r`Faux modulo $6$ : $2 \times 3 \equiv 0$. C'est vrai si $n$ est premier.`],
    [r`$a^{n-1} \equiv 1 \pmod{n}$ dès que $a \wedge n = 1$.`, r`Il faut que $n$ soit premier : $2^8 \equiv 4 \pmod{9}$.`],
    [r`Si $a^2 \equiv b^2 \pmod{n}$, alors $a \equiv b$ ou $a \equiv -b \pmod{n}$.`, r`Faux modulo $8$ : $1^2 \equiv 3^2$, alors que $3 \not\equiv \pm 1$.`],
    [r`$a \vee b = ab$.`, r`Faux dès que $a$ et $b$ ont un diviseur commun autre que $1$ : $4 \vee 6 = 12$.`],
    [r`Si $a$ divise $b + c$, alors $a$ divise $b$ et $a$ divise $c$.`, r`Faux : $5$ divise $2 + 3$.`],
    [r`Si $au + bv = 6$ avec $u, v \in \mathbb{Z}$, alors $a \wedge b = 6$.`, r`On sait seulement que $a \wedge b$ **divise** $6$ : $6 \times 1 + 5 \times 0 = 6$ et $6 \wedge 5 = 1$.`]
  ], n);

  const ariOrdre = () => pick([
    () => preuve('infinité des nombres premiers', r`On veut démontrer, par l'absurde, qu'il y a une infinité de nombres premiers.`, [
      r`Supposons que la liste $p_1, p_2, \ldots, p_k$ contienne **tous** les nombres premiers.`, r`On pose $N = p_1p_2 \cdots p_k + 1$. C'est un entier supérieur à $1$.`, r`Cet entier $N$ a au moins un diviseur premier $p$, comme tout entier supérieur à $1$.`, r`D'après la supposition, $p$ est l'un des nombres $p_i$ : il divise donc le produit $p_1p_2 \cdots p_k$.`, r`Comme $p$ divise ce produit et $N$, il divise leur différence, qui vaut $1$. C'est absurde.`
    ], r`$N$ lui-même n'est pas toujours premier : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 59 \times 509$. On utilise seulement un de ses diviseurs premiers.`),
    () => preuve('théorème de Gauss', r`Soit $a$, $b$, $c$ des entiers tels que $a$ divise $bc$ et $a \wedge b = 1$. On veut démontrer que $a$ divise $c$.`, [
      r`Comme $a \wedge b = 1$, le théorème de Bézout donne deux entiers $u$ et $v$ tels que $au + bv = 1$.`, r`On multiplie cette égalité par $c$ : $acu + bcv = c$.`, r`Dans cette somme, le premier terme est divisible par $a$ de façon évidente.`, r`Le second terme l'est aussi, car $a$ divise $bc$ par hypothèse.`, r`$a$ divise les deux termes, donc il divise leur somme, qui est $c$.`
    ], 'La relation de Bézout est l\'outil à penser dès que l\'hypothèse est « premiers entre eux ».'),
    () => preuve('lemme d\'Euclide', r`Soit $p$ un nombre premier et $a$, $b$ des entiers tels que $p$ divise $ab$. On veut démontrer que $p$ divise $a$ ou $p$ divise $b$.`, [
      r`Si $p$ divise $a$, il n'y a rien à démontrer. On suppose donc que $p$ ne divise pas $a$.`, r`Soit $d = p \wedge a$. Comme $d$ divise $p$, qui est premier, $d$ vaut $1$ ou $p$.`, r`Le cas $d = p$ est exclu, car $p$ ne divise pas $a$. Donc $p \wedge a = 1$.`, r`$p$ divise $ab$ et il est premier avec $a$ : par le théorème de Gauss, $p$ divise $b$.`
    ], 'Pour démontrer « A ou B », on suppose que A est faux et on démontre B.'),
    () => preuve('éléments inversibles modulo n', r`Soit $n \ge 2$ et $a \in \mathbb{Z}$. On veut démontrer que $a$ est inversible modulo $n$ si et seulement si $a \wedge n = 1$.`, [
      r`Supposons $a$ inversible : il existe $b$ tel que $ab \equiv 1 \pmod{n}$.`, r`Cette congruence signifie qu'il existe $k \in \mathbb{Z}$ tel que $ab - nk = 1$.`, r`C'est une relation de Bézout entre $a$ et $n$, donc $a \wedge n = 1$. Le sens direct est démontré.`, r`Réciproquement, supposons $a \wedge n = 1$. Le théorème de Bézout donne $u$ et $v$ tels que $au + nv = 1$.`, r`En réduisant cette dernière égalité modulo $n$, on obtient $au \equiv 1 \pmod{n}$ : $u$ est un inverse de $a$.`
    ], 'L\'algorithme d\'Euclide étendu fournit $u$ : la preuve donne aussi la méthode de calcul de l\'inverse.')
  ])();

  // ===================================================================== capes-11 : géométrie, triangle et cercle
  /** Trois angles d'un triangle, multiples de 5 ou non, somme 180 */
  const angles = (min = 25) => { let a, b; do { a = rnd(min, 110); b = rnd(min, 110); } while (180 - a - b < min || a === 90 || b === 90 || a + b === 90); return [a, b, 180 - a - b]; };
  const rad = (d) => d * Math.PI / 180;

  const geoInscrit = () => {
    const c = 2 * rnd(18, 80), dir = Math.random() < 0.5, t0 = 270 - c / 2, R = 88, cx = 120, cy = 112, P = (t) => [cx + R * Math.cos(rad(t)), cy - R * Math.sin(rad(t))], A = P(t0), B = P(t0 + c), M = P(rnd(70, 110)), dA = Math.round(c / 2);
    return exo({
      title: dir ? 'Angle inscrit et angle au centre' : 'Angle au centre et angle inscrit', skill: 'Utiliser le théorème de l\'angle au centre',
      statement: r`Les points $A$, $B$ et $M$ sont sur un cercle de centre $O$. $M$ est sur le grand arc $AB$.${svg(240, 224, `Cercle de centre O passant par A, B et M. M est sur le grand arc AB. ${dir ? `L'angle au centre AOB mesure ${c} degrés` : `L'angle inscrit AMB mesure ${dA} degrés`}.`, `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(cx, cy, ...A, { c: BLUE }) + L(cx, cy, ...B, { c: BLUE }) + L(...M, ...A, { c: RED }) + L(...M, ...B, { c: RED }) + dot(cx, cy) + dot(...A) + dot(...B) + dot(...M) + T(cx + 12, cy - 6, 'O') + T(A[0] - 8, A[1] + 15, 'A') + T(B[0] + 8, B[1] + 15, 'B') + T(M[0], M[1] - 9, 'M'))}On donne $${dir ? r`\widehat{AOB} = ${c}` : r`\widehat{AMB} = ${dA}`}^\circ$.

**Combien mesure l'angle $${dir ? r`\widehat{AMB}` : r`\widehat{AOB}`}$, en degrés ?**`,
      answer: String(dir ? dA : c), placeholder: 'Un nombre de degrés', hint1: 'Les deux angles interceptent le même arc.', hint2: r`L'angle au centre est le double de l'angle inscrit qui intercepte le même arc.`,
      solution: r`$\widehat{AMB}$ est un angle inscrit et $\widehat{AOB}$ l'angle au centre qui intercepte le même petit arc $AB$. Donc $\widehat{AOB} = 2\widehat{AMB}$.

On obtient $${dir ? r`\widehat{AMB} = \frac{${c}^\circ}{2} = ${dA}^\circ` : r`\widehat{AOB} = 2 \times ${dA}^\circ = ${c}^\circ`}$. Le résultat ne dépend pas de la position de $M$ sur le grand arc.`
    });
  };

  const geoSinus = () => {
    const [ang, k] = pick([[30, 1], [150, 1]]), a = rnd(3, 14), b = pick([30, 90].filter((x) => x + ang < 180 || x === ang)) || 30, dem = pick(['R', 'a']);
    const nom = pick([['A', 'BC'], ['B', 'AC'], ['C', 'AB']]), R = a * k;
    return exo({
      title: 'Rayon du cercle circonscrit', skill: 'Appliquer la loi des sinus',
      statement: dem === 'R' ? r`Dans un triangle $ABC$, $\widehat{${nom[0]}} = ${ang}^\circ$ et $${nom[1]} = ${a}$.

**Quel est le rayon du cercle circonscrit à $ABC$ ?**` : r`Un triangle $ABC$ est inscrit dans un cercle de rayon $${a}$, et $\widehat{${nom[0]}} = ${ang}^\circ$.

**Quelle est la longueur $${nom[1]}$ ?**`,
      answer: String(R), placeholder: 'Un nombre', hint1: r`Le côté $${nom[1]}$ est opposé à l'angle $\widehat{${nom[0]}}$.`, hint2: r`Loi des sinus : le quotient d'un côté par le sinus de l'angle opposé vaut $2R$, où $R$ est le rayon du cercle circonscrit.`,
      solution: r`Loi des sinus : $\frac{${nom[1]}}{\sin\widehat{${nom[0]}}} = 2R$, et $\sin ${ang}^\circ = \frac{1}{2}$.

${dem === 'R' ? r`Donc $2R = \frac{${a}}{1/2} = ${2 * a}$ et $R = ${a}$.` : r`Donc $${nom[1]} = 2 \times ${a} \times \frac{1}{2} = ${a}$.`}

On peut le voir autrement : l'angle au centre correspondant fait de $O$ et des deux extrémités du côté un triangle équilatéral.`
    });
  };

  const geoCentres = () => {
    const [A, B] = angles(), C = 180 - A - B, aigu = Math.max(A, B, C) < 90; if (!aigu) return geoCentres();
    const [q, v, e1, e2] = pick([
      ['le centre $O$ du cercle circonscrit', 2 * A, r`O`, r`$\widehat{BOC}$ est l'angle au centre qui intercepte le même arc que l'angle inscrit $\widehat{BAC}$ : $\widehat{BOC} = 2 \times ${A}^\circ = ${2 * A}^\circ$.`],
      ['l\'orthocentre $H$', 180 - A, 'H', r`Soit $E$ et $F$ les pieds des hauteurs issues de $B$ et de $C$. Le quadrilatère $AEHF$ a deux angles droits, donc $\widehat{EHF} = 180^\circ - ${A}^\circ = ${180 - A}^\circ$. L'angle $\widehat{BHC}$ lui est opposé par le sommet : il mesure $${180 - A}^\circ$.`],
      ['le centre $I$ du cercle inscrit', 90 + A / 2, 'I', r`$I$ est sur les bissectrices : dans le triangle $BIC$, les angles en $B$ et en $C$ mesurent la moitié de $\widehat{B}$ et de $\widehat{C}$. Donc $\widehat{BIC} = 180^\circ - \frac{${B}^\circ + ${C}^\circ}{2} = ${nb(90 + A / 2)}^\circ$.`]
    ]);
    return exo({
      title: 'Angle vu depuis un centre du triangle', skill: 'Distinguer les centres d\'un triangle',
      statement: r`Un triangle $ABC$ vérifie $\widehat{A} = ${A}^\circ$, $\widehat{B} = ${B}^\circ$ et $\widehat{C} = ${C}^\circ$. Soit ${q} de ce triangle.

**Combien mesure l'angle $\widehat{B${e1}C}$, en degrés ?**`,
      answer: vir(v), placeholder: 'Un nombre de degrés', hint1: r`Le triangle a trois angles aigus : le point $${e1}$ est à l'intérieur du triangle.`, hint2: { O: 'Penser au théorème de l\'angle au centre.', H: 'Les hauteurs font apparaître des angles droits : chercher un quadrilatère dont on connaît trois angles.', I: 'Le centre du cercle inscrit est sur les bissectrices.' }[e1],
      solution: r`${e2}`
    });
  };

  const geoEuler = () => {
    const k = rnd(1, 9), [d, v, t] = pick([['OG', 3 * k, 'OH'], ['OH', k, 'OG'], ['GH', 3 * k, 'OH'], ['OG', 2 * k, 'GH']]), val = { OG: k, OH: 3 * k, GH: 2 * k };
    return exo({
      title: 'Distances sur la droite d\'Euler', skill: 'Utiliser la relation entre les centres',
      statement: r`Dans un triangle $ABC$, on note $G$ le centre de gravité, $O$ le centre du cercle circonscrit et $H$ l'orthocentre. On sait que $${d} = ${val[d]}$.

**Que vaut $${t}$ ?**`,
      answer: String(v), placeholder: 'Un nombre', hint1: r`Ces trois points sont alignés, sur la droite d'Euler.`, hint2: r`$\overrightarrow{OH} = 3\overrightarrow{OG}$. Placer les trois points sur un segment.`,
      solution: r`$\overrightarrow{OH} = 3\overrightarrow{OG}$ : $G$ est entre $O$ et $H$, avec $OH = 3OG$ et $GH = 2OG$.

Comme $${d} = ${val[d]}$, on obtient $${t} = ${v}$.`
    });
  };

  const geoOrthocentre = () => {
    // B(b;0), C(c;0) sur l'axe des abscisses, A(0;a) : H(0 ; -bc/a)
    const a = rnd(2, 8), b = -rnd(1, 8), c = rnd(1, 9), dx = rnd(-3, 4), dy = rnd(-3, 4), h = -b * c / a;
    if (!Number.isInteger(h) || h === a || a === -b && a === c) return geoOrthocentre();
    const X = [[dx, a + dy], [b + dx, dy], [c + dx, dy], [dx, h + dy]], S = X.slice(0, 3), P = plan(Math.min(0, ...X.map((p) => p[0])) - 1, Math.max(0, ...X.map((p) => p[0])) + 1, Math.min(0, ...X.map((p) => p[1])) - 1, Math.max(0, ...X.map((p) => p[1])) + 1, 22);
    return exo({
      title: 'Coordonnées de l\'orthocentre', skill: 'Traduire deux hauteurs par des produits scalaires',
      statement: r`Dans un repère orthonormé, on donne $A${cpl(S[0])}$, $B${cpl(S[1])}$ et $C${cpl(S[2])}$.${svg(P.w, P.h, `Triangle ABC dans un repère orthonormé, avec A(${S[0].join(' ; ')}), B(${S[1].join(' ; ')}) et C(${S[2].join(' ; ')}).`, P.body + poly([...S, S[0]].map((p) => [P.X(p[0]), P.Y(p[1])]), BLUE) + S.map((p) => dot(P.X(p[0]), P.Y(p[1]), RED)).join('') + T(P.X(S[0][0]) + 10, P.Y(S[0][1]) - 6, 'A') + T(P.X(S[1][0]) - 8, P.Y(S[1][1]) + 15, 'B') + T(P.X(S[2][0]) + 8, P.Y(S[2][1]) + 15, 'C'))}**Donner les coordonnées de l'orthocentre $H$ du triangle $ABC$.**`,
      answer: rep(X[3]), placeholder: '(x ; y)', hint1: r`Le côté $[BC]$ est horizontal : la hauteur issue de $A$ est donc verticale.`, hint2: r`Écrire ensuite $\overrightarrow{BH} \cdot \overrightarrow{AC} = 0$, avec $H(${dx} ; y)$.`,
      solution: r`$(BC)$ est horizontale, donc la hauteur issue de $A$ est la droite d'équation $x = ${dx}$ : $H(${dx} ; y)$.

La hauteur issue de $B$ est orthogonale à $(AC)$ : $\overrightarrow{BH}\,(${-b} ; ${lin([[1, 'y'], [-dy, '']])})$ et $\overrightarrow{AC}\,(${c} ; ${-a})$ donnent $${-b} \times ${c} ${pm(-a)}(${lin([[1, 'y'], [-dy, '']])}) = 0$.

Donc $${lin([[1, 'y'], [-dy, '']])} = ${fr(-b * c, a)}$ et $y = ${h + dy}$ : $H${cpl(X[3])}$.${h > a ? ' $H$ est à l\'extérieur du triangle, car l\'angle en $A$ est obtus.' : ''}`
    });
  };

  const geoEleve = () => {
    const L = [[6, 8], [5, 12], [9, 12], [8, 15], [4, 3], [12, 16], [7, 24], [10, 24]], [p, q, s] = melange(L), Z = pick([60, 120]), J = s[0] ** 2 + s[1] ** 2 + (Z === 60 ? -1 : 1) * s[0] * s[1], R = Math.sqrt(J);
    return prevoir({
      titre: 'troisième côté d\'un triangle', contexte: r`Un élève doit calculer $BC$ dans des triangles $ABC$ où $\widehat{A} = ${Z}^\circ$. Voici deux de ses copies.`,
      copies: [r`$AB = ${p[0]}$, $AC = ${p[1]}$ : $BC = ${Math.hypot(...p)}$`, r`$AB = ${q[0]}$, $AC = ${q[1]}$ : $BC = ${Math.hypot(...q)}$`], demande: r`Que trouverait-il pour $AB = ${s[0]}$ et $AC = ${s[1]}$ ?`, answer: String(Math.hypot(...s)), placeholder: 'Un nombre',
      indice: r`Calculer $AB^2 + AC^2$ dans chaque copie.`, regle: r`Il applique le théorème de Pythagore, $BC^2 = AB^2 + AC^2$, sans vérifier que le triangle est rectangle en $A$.`,
      calcul: r`$\sqrt{${s[0]}^2 + ${s[1]}^2} = \sqrt{${s[0] ** 2 + s[1] ** 2}} = ${Math.hypot(...s)}$.`, juste: r`Le théorème d'Al-Kashi donne $BC^2 = ${s[0] ** 2} + ${s[1] ** 2} - 2 \times ${s[0]} \times ${s[1]} \times \cos ${Z}^\circ = ${J}$, donc $BC = \sqrt{${J}}${Number.isInteger(R) ? ` = ${R}` : ''}$.`,
      aide: r`Lui demander à quelle condition le théorème de Pythagore s'applique, puis lui faire construire le triangle et comparer. Un angle de $${Z}^\circ$ donne un côté ${Z === 60 ? 'plus court' : 'plus long'} que l'angle droit.`
    });
  };

  const geoCritique = (juste) => {
    const L = [[4, 6, 5], [6, 9, 7], [5, 8, 7], [4, 7, 6], [7, 9, 8], [6, 8, 7], [5, 9, 8], [8, 9, 7], [6, 7, 5], [7, 11, 10], [8, 12, 11]], [b, c, a] = pick(L), bad = juste === true ? 1 : rnd(1, 3), s = b * b + c * c - a * a, D = 2 * b * c, cs = red(s, D);
    const e1 = bad === 1 ? r`Le théorème d'Al-Kashi donne $BC^2 = AB^2 + AC^2 - AB \times AC \times \cos\widehat{A}$.` : r`Le théorème d'Al-Kashi donne $BC^2 = AB^2 + AC^2 - 2AB \times AC \times \cos\widehat{A}$.`, D1 = bad === 1 ? b * c : D;
    if (bad === 1 && Math.abs(s) >= b * c) return geoCritique(juste);
    const f = bad === 2 ? r`\frac{${a * a}}{${D}}` : fr(s, D1);
    if (bad === 2 && a * a >= D) return geoCritique(juste);
    return critique({
      titre: 'angle avec Al-Kashi', enonce: r`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer $\cos\widehat{A}$ et dire si l'angle $\widehat{A}$ est aigu ou obtus.`,
      etapes: [e1, bad === 2 ? r`Donc $\cos\widehat{A} = \frac{BC^2}{2AB \times AC} = ${f}$.` : r`Donc $\cos\widehat{A} = \frac{${c * c} + ${b * b} - ${a * a}}{${D1}} = ${f}$.`, bad === 3 ? r`Ce cosinus est strictement positif, donc l'angle $\widehat{A}$ est obtus.` : r`Ce cosinus est strictement positif, donc l'angle $\widehat{A}$ est aigu.`],
      fausse: bad, pourquoi: [r`Il manque le facteur $2$ : $BC^2 = AB^2 + AC^2 - \mathbf{2}AB \times AC \times \cos\widehat{A}$. On peut contrôler avec un triangle équilatéral de côté $1$ : $1 = 1 + 1 - 2 \times \frac{1}{2}$.`,
        r`En isolant le cosinus, on obtient $\cos\widehat{A} = \frac{AB^2 + AC^2 - BC^2}{2AB \times AC}$ : les termes $AB^2 + AC^2$ ont été oubliés.`, r`Le cosinus d'un angle de triangle est strictement positif quand l'angle est **aigu**, et strictement négatif quand il est obtus.`][bad - 1],
      correction: r`$\cos\widehat{A} = \frac{AB^2 + AC^2 - BC^2}{2AB \times AC} = \frac{${s}}{${D}} = ${fr(s, D)}$. Ce cosinus est strictement positif : l'angle $\widehat{A}$ est aigu.`,
      indice: r`Redémontrer la formule : $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, puis élever au carré.`, indice2: r`$\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\vec{u} \cdot \vec{v}$.`,
      juste: juste === true ? { demande: r`**Quelle est la valeur exacte de $\cos\widehat{A}$ ?**

*Fraction irréductible.*`, answer: ft(...cs), placeholder: 'Une fraction' } : null
    });
  };
  const geoRectifier = () => geoCritique(true);

  const geoMediane = () => {
    let b, c, a, m; do { b = rnd(3, 14); c = rnd(3, 14); a = 2 * rnd(1, 12); m = Math.sqrt((2 * b * b + 2 * c * c - a * a) / 4); } while (!Number.isInteger(m) || a >= b + c || a <= Math.abs(b - c) || m < 2 || b === c);
    return exo({
      title: 'Longueur d\'une médiane', skill: 'Décomposer des vecteurs avec un milieu',
      statement: r`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Soit $I$ le milieu de $[BC]$.

**Quelle est la longueur $AI$ ?**`,
      answer: String(m), placeholder: 'Un nombre', hint1: r`Écrire $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$ et $\overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IC}$.`, hint2: r`Élever au carré et additionner : comme $\overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$, les doubles produits s'éliminent.`,
      solution: r`$AB^2 = AI^2 + 2\overrightarrow{AI} \cdot \overrightarrow{IB} + IB^2$ et $AC^2 = AI^2 + 2\overrightarrow{AI} \cdot \overrightarrow{IC} + IC^2$.

On additionne. Comme $\overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$ et $IB = IC = \frac{BC}{2}$ : $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$.

Donc $${c * c} + ${b * b} = 2AI^2 + ${a * a / 2}$, soit $AI^2 = ${m * m}$ et $AI = ${m}$.`
    });
  };

  const geoTangentes = () => {
    const [r0, l, d] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13], [15, 8, 17], [20, 21, 29], [21, 20, 29], [9, 40, 41]]), k = d < 20 ? rnd(1, 3) : 1, w = pick([1, 2]);
    return exo({
      title: 'Tangentes issues d\'un point', skill: 'Utiliser les angles droits aux points de contact',
      statement: r`Un cercle a pour centre $O$ et pour rayon $${k * r0}$. Un point $M$ vérifie $OM = ${k * d}$. Les tangentes au cercle issues de $M$ le touchent en $S$ et $T$.

**${w === 1 ? r`Quelle est la longueur $MS$ ?` : r`Quelle est l'aire du quadrilatère $OSMT$ ?`}**`,
      answer: String(w === 1 ? k * l : k * k * r0 * l), placeholder: 'Un nombre', hint1: r`Que peut-on dire de l'angle $\widehat{OSM}$ ?`, hint2: w === 1 ? 'Une tangente est perpendiculaire au rayon au point de contact : appliquer le théorème de Pythagore.' : r`Le quadrilatère est formé de deux triangles rectangles de mêmes dimensions.`,
      solution: r`La tangente est perpendiculaire au rayon au point de contact : $OSM$ est rectangle en $S$.

Le théorème de Pythagore donne $MS^2 = OM^2 - OS^2 = ${(k * d) ** 2} - ${(k * r0) ** 2} = ${(k * l) ** 2}$, donc $MS = ${k * l}$.${w === 2 ? r`

De même, $OTM$ est rectangle en $T$ avec $MT = ${k * l}$. L'aire est $2 \times \frac{${k * r0} \times ${k * l}}{2} = ${k * k * r0 * l}$.` : ''}`
    });
  };

  const geoOrtho = () => {
    let u, v; do { u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; } while (u[0] * v[1] === u[1] * v[0] || u.includes(0) && v.includes(0) && Math.random() < 0.7);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], a = red(n[0], n[2]), b = red(n[1], n[2]);
    if (a[1] !== 1 || b[1] !== 1 || !a[0] || !b[0]) return geoOrtho();
    const E = (w) => lin([[w[0], 'a'], [w[1], 'b'], [w[2], '']]);
    return exo({
      title: 'Vecteur normal à un plan dirigé', skill: 'Démontrer qu\'une droite est orthogonale à un plan',
      statement: r`Dans l'espace muni d'un repère orthonormé, un plan $P$ est dirigé par $\vec{u}\,${cpl(u)}$ et $\vec{v}\,${cpl(v)}$. La droite $(d)$, de vecteur directeur $\vec{n}\,(a ; b ; 1)$, est orthogonale à $P$.

**Donner le couple $(a ; b)$.**`,
      answer: rep([a[0], b[0]]), placeholder: '(a ; b)', hint1: r`Une droite est orthogonale à un plan si et seulement si elle est orthogonale à deux droites sécantes de ce plan.`, hint2: r`Écrire $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$, puis résoudre le système.`,
      solution: r`$\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. $(d)$ est orthogonale à $P$ si et seulement si $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$ :

$${E(u)} = 0$ et $${E(v)} = 0$.

Ce système a une seule solution, $(a ; b) = ${cpl([a[0], b[0]])}$. Un seul vecteur $\vec{u}$ ne suffirait pas : il resterait une infinité de possibilités.`
    });
  };

  const geoManque = () => manque([
    { s: r`$ABC$ est un triangle, $I \in [AB]$, $J \in [AC]$ et $AI = IB$.`, c: r`$IJ = \frac{BC}{2}$.`, h: [r`$J$ est le milieu de $[AC]$.`, r`$ABC$ est isocèle en $A$.`, r`$J$ est distinct de $A$ et de $C$.`, r`$ABC$ est rectangle.`],
      f: [
        r`Dans un triangle isocèle, $J$ peut encore se déplacer sur $[AC]$, et la longueur $IJ$ varie. Où faut-il placer $J$ ?`,
        r`Entre $A$ et $C$, il reste une infinité de positions pour $J$, et la longueur $IJ$ varie.`,
        r`Dans un triangle rectangle, $J$ peut encore se déplacer sur $[AC]$, et la longueur $IJ$ varie.`
      ], p: r`C'est le théorème des milieux. Si $J$ est ailleurs sur $[AC]$, la longueur $IJ$ varie, même dans un triangle isocèle ou rectangle.` },
    { s: r`$A$, $B$ et $M$ sont trois points distincts d'un cercle.`, c: r`Le triangle $AMB$ est rectangle en $M$.`, h: [r`$[AB]$ est un diamètre du cercle.`, r`$MA = MB$.`, r`$[AM]$ est un diamètre du cercle.`, r`$AB$ est égal au rayon du cercle.`],
      f: [
        r`$MA = MB$ dit seulement que $AMB$ est isocèle : sur un cercle, l'angle en $M$ peut alors être aigu, droit ou obtus.`,
        r`Avec ce diamètre, l'angle droit est en $B$, et non en $M$ : l'angle inscrit droit est celui qui n'a pas son sommet sur le diamètre.`,
        r`L'angle au centre mesure alors $60^\circ$ : que vaut l'angle inscrit en $M$ ?`
      ], p: r`L'angle au centre est alors plat, donc l'angle inscrit est droit. Si $[AM]$ est un diamètre, l'angle droit est en $B$.` },
    { s: r`Une droite $(d)$ est orthogonale à une droite $(d_1)$ d'un plan $P$.`, c: r`$(d)$ est orthogonale au plan $P$.`, h: [r`$(d)$ est orthogonale à une autre droite de $P$, sécante à $(d_1)$.`, r`$(d)$ est orthogonale à une autre droite de $P$, parallèle à $(d_1)$.`, r`$(d)$ coupe le plan $P$.`, r`$(d)$ et $(d_1)$ sont sécantes.`],
      f: [
        r`Deux droites parallèles ne donnent qu'une direction : $(d)$ peut encore être oblique, ou même contenue dans $P$.`,
        r`Une droite oblique coupe aussi le plan : cela ne donne aucune nouvelle direction orthogonale à $(d)$.`,
        r`$(d)$ peut couper $(d_1)$ à angle droit et être contenue dans $P$, ou inclinée. Combien de directions du plan faut-il contrôler ?`
      ], p: r`Il faut deux directions différentes dans le plan. Deux droites parallèles ne donnent qu'une seule direction : $(d)$ peut alors être oblique, ou même contenue dans $P$.` },
    { s: r`$P$ est l'ensemble des points $M(x ; y ; z)$ de l'espace tels que $ax + by + cz + d = 0$.`, c: r`$P$ est un plan.`, h: [r`$(a ; b ; c) \neq (0 ; 0 ; 0)$`, r`$d \neq 0$`, r`$a + b + c = 0$`, r`$d = 0$`],
      f: [
        r`Si $a = b = c = 0$ et $d \neq 0$, l'équation devient $d = 0$ : aucun point ne la vérifie.`,
        r`Cette condition laisse passer $a = b = c = 0$ : l'ensemble est alors vide, ou égal à tout l'espace.`,
        r`Si $a = b = c = 0$ et $d = 0$, tous les points de l'espace vérifient l'équation.`
      ], p: r`Si $a = b = c = 0$, l'ensemble est vide (si $d \neq 0$) ou égal à tout l'espace (si $d = 0$). Dès qu'un coefficient est non nul, $\vec{n}\,(a ; b ; c)$ est un vecteur normal.` },
    { s: r`$D$ est un point du plan du triangle $ABC$ et $DA = DB$.`, c: r`$D$ est le centre du cercle circonscrit à $ABC$.`, h: [r`$DB = DC$`, r`$D$ est à l'intérieur du triangle.`, r`$ABC$ est isocèle en $C$.`, r`$D$ est sur la médiane issue de $C$.`],
      f: [
        r`$D$ peut se déplacer sur la médiatrice de $[AB]$ tout en restant à l'intérieur : sa position n'est pas fixée.`,
        r`Dans ce triangle, la médiatrice de $[AB]$ passe par $C$, mais $D$ peut être n'importe où dessus.`,
        r`Dans un triangle non isocèle en $C$, cette condition place $D$ au milieu de $[AB]$, dont la distance à $C$ est en général différente.`
      ], p: r`$DA = DB$ signifie seulement que $D$ est sur la médiatrice de $[AB]$. Il faut une seconde médiatrice.` }
  ], 'Faire une figure où tout est vérifié, sauf la conclusion.', 'Se demander combien de positions restent possibles avec les seules données de l\'énoncé.');

  const geoRefuter = () => refuter([
    { a: 'Le centre du cercle circonscrit est toujours à l\'intérieur du triangle.', o: ['Un triangle dont les angles mesurent 120°, 30° et 30°', 'Un triangle équilatéral', 'Un triangle dont les angles mesurent 80°, 60° et 40°', 'Un triangle dont les angles mesurent 70°, 70° et 40°'],
      f: [
        r`Dans un triangle équilatéral, ce centre est aussi le centre de gravité : il est à l'intérieur.`,
        r`Les trois angles sont aigus : le centre du cercle circonscrit est à l'intérieur du triangle.`,
        r`Les trois angles sont aigus : le centre du cercle circonscrit est à l'intérieur. De quoi dépend la position de ce centre ?`
      ], p: r`Dans un triangle qui a un angle obtus, le centre du cercle circonscrit est à l'extérieur, de l'autre côté du plus grand côté. Les trois autres triangles ont tous leurs angles aigus.` },
    { a: 'Si deux côtés et un angle d\'un triangle sont égaux à deux côtés et un angle d\'un autre, les triangles sont égaux.', o: ['AB = 10, AC = 6 et un angle de 30° en B', 'AB = 10, AC = 6 et un angle de 30° en A', 'AB = 10, AC = 6 et un angle de 90° en A', 'AB = 10, AC = 6 et un angle de 60° en A'],
      f: [
        r`L'angle est compris entre les deux côtés connus : le triangle est déterminé, il n'y a pas de contre-exemple.`,
        r`L'angle droit est compris entre les deux côtés connus : le triangle est déterminé.`,
        r`L'angle de $60^\circ$ est compris entre les deux côtés connus : le triangle est déterminé. Où faut-il placer l'angle pour avoir deux triangles possibles ?`
      ], p: r`L'angle de $30^\circ$ en $B$ n'est pas compris entre les deux côtés. La distance de $A$ à la droite $(BC)$ vaut $10\sin 30^\circ = 5$, inférieure à $6$ : deux positions de $C$ sont possibles. Quand l'angle est en $A$, entre les deux côtés, le triangle est déterminé.` },
    { a: 'Dans l\'espace, deux droites qui ne se coupent pas sont parallèles.', o: [r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(CG)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(HG)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(BC)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AE)$ et $(CG)$`],
      f: [
        r`Ces deux droites ne se coupent pas, mais elles sont parallèles : elles vérifient l'affirmation.`,
        r`Ces deux droites se coupent en $B$ : l'hypothèse n'est pas vérifiée.`,
        r`Ces deux arêtes ne se coupent pas, mais elles sont parallèles : elles vérifient l'affirmation.`
      ], p: r`$(AB)$ et $(CG)$ ne sont pas coplanaires : elles ne se coupent pas et ne sont pas parallèles. $(AB)$ et $(HG)$ sont parallèles, comme $(AE)$ et $(CG)$. $(AB)$ et $(BC)$ se coupent en $B$.` },
    { a: 'Si le produit scalaire de deux vecteurs est nul, l\'un des deux vecteurs est nul.', o: [r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(-3 ; 2)$`, r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(3 ; 2)$`, r`$\vec{u}\,(0 ; 0)$ et $\vec{v}\,(1 ; 4)$`, r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(4 ; 6)$`],
      f: [
        r`Le produit scalaire vaut $2 \times 3 + 3 \times 2 = 12$ : l'hypothèse n'est pas vérifiée.`,
        r`Le produit scalaire est nul, mais $\vec{u}$ est le vecteur nul : cet exemple vérifie l'affirmation.`,
        r`Ces vecteurs sont colinéaires, et leur produit scalaire vaut $8 + 18 = 26$ : l'hypothèse n'est pas vérifiée.`
      ], p: r`$2 \times (-3) + 3 \times 2 = 0$ et les deux vecteurs sont non nuls : ils sont orthogonaux. Dans le troisième cas, un vecteur est nul : l'affirmation y est vérifiée.`.replace('Dans le troisième cas, un vecteur est nul', r`Avec $\vec{u}\,(0 ; 0)$, un vecteur est nul`) }
  ], 'Faire une figure à main levée pour chaque proposition.', 'L\'exemple doit vérifier l\'hypothèse et rendre la conclusion fausse.');

  const geoJuger = (n) => juger({
    titre: 'Triangle, cercle, espace : juger des affirmations', sujet: r`Les triangles considérés ne sont pas aplatis.`, indice: 'Tester sur un triangle équilatéral, sur un triangle rectangle et sur un triangle avec un angle obtus.', indice2: 'Un théorème et sa réciproque sont deux énoncés différents. Dans l\'espace, penser aux arêtes d\'un cube.'
  }, [
    [r`Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse.`, r`L'hypoténuse est un diamètre du cercle circonscrit.`],
    [r`Dans un triangle rectangle, l'orthocentre est le sommet de l'angle droit.`, r`Deux des hauteurs sont les côtés de l'angle droit.`],
    [r`Si $BC^2 \neq AB^2 + AC^2$, le triangle $ABC$ n'est pas rectangle en $A$.`, r`C'est la contraposée du théorème de Pythagore.`],
    [r`Deux droites orthogonales à un même plan sont parallèles.`, r`Leurs vecteurs directeurs sont tous deux normaux au plan, donc colinéaires.`],
    [r`Dans un triangle, le plus grand côté est opposé au plus grand angle.`, r`C'est une conséquence de la loi des sinus, ou du théorème d'Al-Kashi.`],
    [r`Si le centre de gravité et le centre du cercle circonscrit sont confondus, le triangle est équilatéral.`, r`Chaque médiane passe alors par $O$ : c'est aussi une médiatrice, donc les côtés sont égaux deux à deux.`]
  ], [
    [r`Dans l'espace, deux droites orthogonales à une même droite sont parallèles.`, r`Vrai dans le plan, faux dans l'espace : trois arêtes d'un cube issues d'un même sommet sont orthogonales deux à deux.`],
    [r`L'orthocentre est toujours à l'intérieur du triangle.`, r`Il est à l'extérieur quand un angle est obtus.`],
    [r`Un quadrilatère dont les diagonales sont perpendiculaires est un losange.`, r`Un cerf-volant a aussi des diagonales perpendiculaires. Il faut en plus qu'elles se coupent en leur milieu.`],
    [r`Si $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$ et $\vec{u} \neq \vec{0}$, alors $\vec{v} = \vec{w}$.`, r`On sait seulement que $\vec{u}$ est orthogonal à $\vec{v} - \vec{w}$.`],
    [r`Une droite et un plan de l'espace ont toujours exactement un point commun.`, r`La droite peut aussi être parallèle au plan, sans point commun, ou contenue dans le plan.`],
    [r`Deux triangles qui ont les mêmes angles ont les mêmes côtés.`, r`Ils sont seulement semblables : leurs côtés sont proportionnels.`]
  ], n);

  const geoOrdre = () => pick([
    () => preuve('les médiatrices sont concourantes', r`Soit $ABC$ un triangle. On veut démontrer que ses trois médiatrices sont concourantes.`, [
      r`Les droites $(AB)$ et $(AC)$ ne sont pas parallèles, donc les médiatrices de $[AB]$ et de $[AC]$ se coupent. On note $O$ leur point commun.`, r`$O$ est sur la médiatrice de $[AB]$, donc $OA = OB$.`, r`$O$ est **aussi** sur la médiatrice de $[AC]$, donc $OA = OC$.`, r`De ces deux égalités, on déduit $OB = OC$.`, r`$O$ est donc équidistant de $B$ et de $C$ : il est sur la troisième médiatrice.`
    ], 'La médiatrice est caractérisée par une égalité de distances : la propriété directe sert deux fois, la réciproque une fois.'),
    () => preuve('les hauteurs sont concourantes', r`Soit $ABC$ un triangle et $H$ le point d'intersection des hauteurs issues de $A$ et de $B$. On admet que, pour tout point $M$ : $\overrightarrow{MA} \cdot \overrightarrow{BC} + \overrightarrow{MB} \cdot \overrightarrow{CA} + \overrightarrow{MC} \cdot \overrightarrow{AB} = 0$. On veut démontrer que $H$ est sur la troisième hauteur.`, [
      r`On traduit les données : $\overrightarrow{HA} \cdot \overrightarrow{BC} = 0$ et $\overrightarrow{HB} \cdot \overrightarrow{CA} = 0$.`, r`On écrit l'égalité admise pour $M = H$ et on y remplace ces deux produits scalaires par $0$.`, r`Il reste $\overrightarrow{HC} \cdot \overrightarrow{AB} = 0$.`, r`D'après cette dernière égalité, $H = C$, ou bien la droite $(CH)$ est perpendiculaire à $(AB)$.`, r`Dans les deux cas, $H$ appartient à la hauteur issue de $C$ : les trois hauteurs sont concourantes.`
    ], r`L'égalité admise se démontre en écrivant $\overrightarrow{BC} = \overrightarrow{MC} - \overrightarrow{MB}$, et de même pour les autres.`),
    () => preuve('angle au centre, cas particulier', r`Soit $M$, $A$ et $B$ trois points d'un cercle de centre $O$, tels que $[MB]$ soit un **diamètre**. On veut démontrer que $\widehat{AOB} = 2\widehat{AMB}$.`, [
      r`$OA = OM$, car ce sont deux rayons : le triangle $OAM$ est isocèle en $O$.`, r`Ses angles à la base sont donc égaux : $\widehat{OAM} = \widehat{OMA}$.`, r`La somme des angles de ce triangle donne alors $\widehat{AOM} = 180^\circ - 2\widehat{OMA}$.`, r`Comme $O$ est entre $M$ et $B$, on a aussi $\widehat{AOM} + \widehat{AOB} = 180^\circ$.`, r`En comparant ces deux expressions, on obtient $\widehat{AOB} = 2\widehat{OMA} = 2\widehat{AMB}$.`
    ], r`Le cas général s'en déduit en traçant le diamètre issu de $M$ et en additionnant, ou en soustrayant, deux angles.`),
    () => preuve('cercle de diamètre [AB]', r`Soit $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. On veut démontrer que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ si et seulement si $M$ est sur le cercle de diamètre $[AB]$.`, [
      r`On introduit le milieu : $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} + \overrightarrow{IB})$.`, r`On y remplace $\overrightarrow{IB}$ par $-\overrightarrow{IA}$, car $I$ est le milieu de $[AB]$.`, r`On reconnaît alors un produit $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v})$, qui vaut $MI^2 - IA^2$.`, r`Ce résultat est nul si et seulement si $MI^2 = IA^2$, c'est-à-dire $MI = IA$.`, r`Cette dernière égalité signifie que $M$ est sur le cercle de centre $I$ et de rayon $IA = \frac{AB}{2}$, qui est le cercle de diamètre $[AB]$.`
    ], 'Les équivalences donnent les deux sens à la fois : il n\'y a pas de réciproque à rédiger.')
  ])();

  // ===================================================================== capes-12 : nombres complexes
  /** Écriture algébrique de a + ib */
  const cx = (a, b) => (b === 0 ? String(a) : `${a === 0 ? '' : a}${b < 0 ? (a === 0 ? '-' : ' - ') : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
  const cxm = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];

  const cxArgument = () => {
    const [x, y, k, c, s] = pick([['1', r`i\sqrt{3}`, 4], [r`\sqrt{3}`, 'i', 2], ['1', 'i', 3]]).concat([0, 0]), q = rnd(1, 4), m = rnd(1, 5);
    const X = x === '1' ? (m === 1 ? '1' : String(m)) : (m === 1 ? x : `${m}${x}`), Y = `${m === 1 ? '' : m}${y}`, sx = q === 1 || q === 4 ? '' : '-', sy = q < 3 ? '+' : '-', a = [k, 12 - k, k - 12, -k][q - 1];
    return exo({
      title: 'Argument selon le quadrant', skill: 'Choisir le bon argument',
      statement: r`Soit $z = ${sx}${X} ${sy} ${Y}$. Son argument principal, dans $]-\pi ; \pi]$, s'écrit $\frac{k\pi}{12}$ avec $k$ entier.

**Que vaut $k$ ?**`,
      answer: String(a), placeholder: 'Un entier', hint1: r`Placer le point d'affixe $z$ dans le plan : dans quel quart de plan se trouve-t-il ?`, hint2: r`Calculer $|z|$, puis $\cos\theta = \frac{\mathrm{Re}(z)}{|z|}$ **et** $\sin\theta = \frac{\mathrm{Im}(z)}{|z|}$.`,
      solution: r`$|z| = ${k === 3 ? `${m === 1 ? '' : m}\\sqrt{2}` : 2 * m}$, donc $\cos\theta = ${sx}${k === 4 ? r`\frac{1}{2}` : k === 2 ? r`\frac{\sqrt{3}}{2}` : r`\frac{\sqrt{2}}{2}`}$ et $\sin\theta = ${sy === '-' ? '-' : ''}${k === 4 ? r`\frac{\sqrt{3}}{2}` : k === 2 ? r`\frac{1}{2}` : r`\frac{\sqrt{2}}{2}`}$.

L'angle de $]-\pi ; \pi]$ qui a ce cosinus et ce sinus est $\theta = ${fr(a, 12) === '1' ? r`\pi` : fr(a, 12).replace(/\\frac\{(\d+)\}/, (_, n) => r`\frac{${n === '1' ? '' : n}\pi}`)}$, donc $k = ${a}$.

Le quotient $\frac{\mathrm{Im}(z)}{\mathrm{Re}(z)}$ ne suffit pas : il est le même pour $z$ et pour $-z$.`
    });
  };

  const cxFigure = () => {
    let A, B, C, D; do { [A, B, C] = [0, 0, 0].map(() => [rnd(-4, 4), rnd(-3, 3)]); D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; } while (Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) < 4 || Math.abs(D[0]) > 9 || C.includes(0));
    const P = plan(-5, 5, -4, 4, 24), N = [['A', A], ['B', B], ['C', C]];
    return exo({
      title: 'Quatrième sommet d\'un parallélogramme', skill: 'Traduire une égalité de vecteurs par des affixes',
      statement: r`Les points $A$, $B$ et $C$ sont placés dans le plan complexe.${svg(P.w, P.h, `Plan complexe, quadrillage d'unité 1. ${N.map(([n, p]) => `${n}(${p.join(' ; ')})`).join(', ')}.`, P.body + N.map(([n, p]) => dot(P.X(p[0]), P.Y(p[1]), RED) + T(P.X(p[0]) + 9, P.Y(p[1]) - 7, n)).join(''))}**Donner l'affixe $x + iy$ du point $D$ tel que $ABCD$ soit un parallélogramme, sous la forme du couple $(x ; y)$.**`,
      answer: rep(D), placeholder: '(x ; y)', hint1: 'Lire d\'abord les affixes des trois points.', hint2: r`$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$, soit $d - a = c - b$. Attention à l'ordre des lettres.`,
      solution: r`$a = ${cx(...A)}$, $b = ${cx(...B)}$ et $c = ${cx(...C)}$.

$\overrightarrow{AD} = \overrightarrow{BC}$ équivaut à $d - a = c - b$, donc $d = a + c - b$.

Partie réelle : $${A[0]} + ${par(C[0])} - ${par(B[0])} = ${D[0]}$. Partie imaginaire : $${A[1]} + ${par(C[1])} - ${par(B[1])} = ${D[1]}$. Le couple est $${cpl(D)}$.`
    });
  };

  const cxPuissancesI = () => {
    const n = rnd(20, 300), k = (n + 1) % 4, S = [[0, 0], [1, 0], [1, 1], [0, 1]][k];
    return exo({
      title: 'Somme de puissances de i', skill: 'Utiliser une période',
      statement: r`On pose $S = 1 + i + i^2 + \ldots + i^{${n}} = x + iy$.

**Donner le couple $(x ; y)$.**`,
      answer: rep(S), placeholder: '(x ; y)', hint1: r`Calculer la somme de quatre puissances consécutives de $i$.`, hint2: r`$1 + i + i^2 + i^3 = 0$. Combien y a-t-il de termes dans $S$ ?`,
      solution: r`$1 + i + i^2 + i^3 = 1 + i - 1 - i = 0$ : quatre termes consécutifs ont une somme nulle.

$S$ a $${n + 1}$ termes, et $${n + 1} = 4 \times ${(n + 1 - k) / 4}${k ? ` + ${k}` : ''}$. ${k ? r`Il reste ${k === 1 ? 'un terme' : `${k === 2 ? 'deux' : 'trois'} termes`}, égaux à ceux du début : $S = ${['', '1', '1 + i', '1 + i - 1 = i'][k]}$.` : r`Il ne reste aucun terme : $S = 0$.`}

Le couple est $${cpl(S)}$. La formule $\frac{1 - i^{${n + 1}}}{1 - i}$ donne le même résultat.`
    });
  };

  const cxRacine = () => {
    const x = rnd(1, 6), y = rnd(-6, 6, [0]); if (x === Math.abs(y)) return cxRacine();
    const [a, b] = [x * x - y * y, 2 * x * y];
    return exo({
      title: 'Racine carrée d\'un nombre complexe', skill: 'Résoudre z² = a + ib',
      statement: r`L'équation $z^2 = ${cx(a, b)}$ a deux solutions opposées. On cherche celle dont la partie réelle est strictement positive, notée $x + iy$.

**Donner le couple $(x ; y)$.**`,
      answer: rep([x, y]), placeholder: '(x ; y)', hint1: r`Écrire $(x + iy)^2 = x^2 - y^2 + 2ixy$ et utiliser aussi les modules.`, hint2: r`$x^2 + y^2 = |z^2|$ : avec $x^2 - y^2$, on obtient $x^2$ et $y^2$. Le signe de $xy$ donne le reste.`,
      solution: r`On identifie : $x^2 - y^2 = ${a}$ et $2xy = ${b}$. Les modules donnent $x^2 + y^2 = \sqrt{${par(a)}^2 + ${par(b)}^2} = ${x * x + y * y}$.

Par somme et différence : $x^2 = ${x * x}$ et $y^2 = ${y * y}$. Comme $x > 0$, $x = ${x}$.

$xy$ a le signe de $${b}$, donc $y = ${y}$. Le couple est $${cpl([x, y])}$. Contrôle : $(${cx(x, y)})^2 = ${cx(a, b)}$.`
    });
  };

  const cxDisque = () => {
    const [p, q, d] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]), a = p * pick([1, -1]), b = q * pick([1, -1]), R = rnd(1, d - 1), max = Math.random() < 0.5, M = max ? d + R : d - R;
    return exo({
      title: 'Module extrême sur un cercle', skill: 'Interpréter un module comme une distance',
      statement: r`Le nombre complexe $z$ vérifie $|z ${cx(-a, -b).startsWith('-') ? cx(-a, -b).replace('-', '- ') : `+ ${cx(-a, -b)}`}| = ${R}$.

**Quelle est la ${max ? 'plus grande' : 'plus petite'} valeur possible de $|z|$ ?**`,
      answer: String(M), placeholder: 'Un nombre', hint1: r`Écrire la condition sous la forme $|z - a| = ${R}$ et la traduire par une distance.`, hint2: r`$|z|$ est la distance à l'origine. Le point du cercle le plus ${max ? 'loin' : 'près'} de l'origine est sur la droite qui joint l'origine au centre.`,
      solution: r`La condition s'écrit $|z - (${cx(a, b)})| = ${R}$ : le point $M$ d'affixe $z$ est sur le cercle de centre $A$ d'affixe $${cx(a, b)}$ et de rayon $${R}$.

$OA = \sqrt{${par(a)}^2 + ${par(b)}^2} = ${d}$. L'inégalité triangulaire donne $${d} - ${R} \le OM \le ${d} + ${R}$, et les deux valeurs sont atteintes sur la droite $(OA)$.

La ${max ? 'plus grande' : 'plus petite'} valeur est $${M}$.`
    });
  };

  const cxEleve = () => {
    const L = melange([[3, 4], [4, 3], [5, 12], [8, 6], [6, 8], [12, 5], [8, 15], [9, 12], [15, 8], [7, 24]]).slice(0, 3), [regle, e] = pick([[r`Il additionne la partie réelle et la partie imaginaire, comme si $\sqrt{a^2 + b^2} = a + b$.`, ([a, b]) => a + b], [r`Il calcule $a^2 + b^2$ et oublie la racine carrée : il donne le carré du module.`, ([a, b]) => a * a + b * b]]);
    const z = L[2];
    return prevoir({
      titre: 'module', contexte: 'Voici deux calculs d\'un élève.', copies: L.slice(0, 2).map((l) => r`$|${cx(...l)}| = ${e(l)}$`), demande: r`Que trouverait-il pour $|${cx(...z)}|$ ?`, answer: String(e(z)), placeholder: 'Un entier', indice: r`Placer le point d'affixe $${cx(...L[0])}$ et mesurer sa distance à l'origine.`,
      regle, calcul: r`$${e(z)}$.`, juste: r`$|${cx(...z)}| = \sqrt{${z[0]}^2 + ${z[1]}^2} = \sqrt{${z[0] ** 2 + z[1] ** 2}} = ${Math.hypot(...z)}$.`, aide: 'Lui faire tracer le triangle rectangle : le module est la longueur de l\'hypoténuse, donc il est compris entre le plus grand des deux côtés et leur somme.'
    });
  };

  const cxCritique = (juste) => {
    const a = rnd(-3, 3), b = rnd(1, 4), c = a * a + b * b, bad = juste === true ? pick([1, 2]) : rnd(1, 3), D = 4 * a * a - 4 * c;
    if (!a) return cxCritique(juste);
    const D1 = bad === 1 ? 4 * a * a + 4 * c : D, P = lin([[1, 'z^2'], [-2 * a, 'z'], [c, '']]);
    if (bad === 1 && !Number.isInteger(Math.sqrt(D1))) return cxCritique(juste);
    const den = bad === 2 ? [2 * a, b] : [a, b];
    return critique({
      titre: 'équation du second degré', enonce: r`Résoudre dans $\mathbb{C}$ l'équation $${P} = 0$.`,
      etapes: bad === 1 ? [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 + 4 \times ${c} = ${D1}$.`, r`Il est positif, donc l'équation a deux solutions réelles.`, r`Ces solutions sont $\frac{${2 * a} - ${Math.sqrt(D1)}}{2}$ et $\frac{${2 * a} + ${Math.sqrt(D1)}}{2}$.`]
        : bad === 2 ? [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 - 4 \times ${c} = ${D} = (${2 * b}i)^2$.`, r`Les solutions sont $${2 * a} \pm \frac{${2 * b}i}{2}$.`, r`L'équation a donc deux solutions conjuguées : $${cx(...den)}$ et $${cx(den[0], -den[1])}$.`]
          : [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 - 4 \times ${c} = ${D} = (${2 * b}i)^2$.`, r`Les solutions sont $\frac{${2 * a} \pm ${2 * b}i}{2}$, c'est-à-dire $${cx(a, b)}$ et $${cx(a, -b)}$.`, r`La somme de ces solutions vaut $${2 * a}$ et leur produit vaut $${a}^2 - ${b}^2 = ${a * a - b * b}$.`.replace(`$${a}^2`, `$${par(a)}^2`)],
      fausse: bad,
      pourquoi: [r`Le discriminant est $b^2 - 4ac$, et non $b^2 + 4ac$ : ici $\Delta = ${D}$.`, r`Il faut diviser **tout** le numérateur par $2a$ : $\frac{${2 * a} \pm ${2 * b}i}{2} = ${a} \pm ${b === 1 ? '' : b}i$.`, r`$(${cx(a, b)})(${cx(a, -b)}) = ${par(a)}^2 - ${b === 1 ? 'i^2' : `(${b}i)^2`} = ${a * a} + ${b * b} = ${c}$, qui est bien le terme constant.`][bad - 1],
      correction: r`$\Delta = ${D} = (${2 * b}i)^2$. Les solutions sont $${cx(a, b)}$ et $${cx(a, -b)}$. Contrôle : leur somme vaut $${2 * a}$ et leur produit $${c}$.`,
      indice: r`Contrôler avec la somme et le produit des racines.`, indice2: r`Pour $z^2 + pz + q$, la somme des racines est $-p$ et leur produit est $q$. De plus, $(x + iy)(x - iy) = x^2 + y^2$.`,
      juste: juste === true ? { demande: r`**Quelle est la solution $x + iy$ de partie imaginaire strictement positive ? Donner le couple $(x ; y)$.**`, answer: rep([a, b]), placeholder: '(x ; y)' } : null
    });
  };
  const cxRectifier = () => cxCritique(true);

  const cxCentre = () => {
    const u = pick([[0, 1], [0, -1], [2, 0], [1, 1], [1, -1], [3, 0], [-1, 0], [0, 2], [2, 1], [-2, 0]]), w = [rnd(-5, 5), rnd(-5, 5, [0])], uw = cxm(u, w), b = [w[0] - uw[0], w[1] - uw[1]];
    if (!b[0] || !b[1]) return cxCentre();
    const U = u[1] === 0 ? String(u[0]) : u[0] === 0 ? cx(...u) : `(${cx(...u)})`, r2 = u[0] ** 2 + u[1] ** 2, e = [1 - u[0], -u[1]];
    return exo({
      title: 'Point invariant d\'une transformation', skill: 'Reconnaître une transformation du plan',
      statement: r`Une transformation associe au point d'affixe $z$ le point d'affixe $z' = ${U === '-1' ? '-' : U}z ${b[0] < 0 ? '-' : '+'} ${cx(b[0], b[1]).replace(/^-/, '')}$.

**Donner l'affixe $x + iy$ de son unique point invariant, sous la forme du couple $(x ; y)$.**`,
      answer: rep(w), placeholder: '(x ; y)', hint1: r`Un point est invariant si et seulement si $z' = z$.`, hint2: r`Résoudre $(${cx(...e)})z = ${cx(...b)}$ ; diviser en multipliant par le conjugué si nécessaire.`,
      solution: r`$z' = z$ équivaut à $${cx(...e) === '1' ? '' : cx(...e) === '-1' ? '-' : e[1] === 0 || e[0] === 0 ? cx(...e) : `(${cx(...e)})`}z = ${cx(...b)}$, donc $z = \frac{${cx(...b)}}{${cx(...e)}} = ${cx(...w)}$.

Le couple est $${cpl(w)}$. En notant $\omega$ cette affixe, $z' - \omega = ${U === '-1' ? '-' : U}(z - \omega)$ : la transformation est ${u[1] === 0 ? (u[0] === -1 ? 'la symétrie centrale de centre' : r`l'homothétie de rapport $${u[0]}$ et de centre`) : r2 === 1 ? r`la rotation d'angle $${u[1] > 0 ? '' : '-'}\frac{\pi}{2}$ et de centre` : 'une similitude directe de centre'} le point d'affixe $\omega$.`
    });
  };

  const cxPolynome = () => {
    const a = rnd(-3, 3, [0]), b = rnd(1, 4), t = rnd(-5, 5, [0]), s = -2 * a, p = a * a + b * b, c = [s - t, p - t * s, -t * p];
    if (c.includes(0)) return cxPolynome();
    return exo({
      title: 'Racine réelle d\'un polynôme réel', skill: 'Utiliser une racine non réelle et son conjugué',
      statement: r`Soit $P(z) = ${lin([[1, 'z^3'], [c[0], 'z^2'], [c[1], 'z'], [c[2], '']])}$. On sait que $${cx(a, b)}$ est une racine de $P$.

**Quelle est la racine réelle de $P$ ?**`,
      answer: String(t), placeholder: 'Un entier', hint1: r`Les coefficients de $P$ sont réels : on connaît donc une deuxième racine.`, hint2: r`Le conjugué est aussi racine. La somme des trois racines est l'opposé du coefficient de $z^2$.`,
      solution: r`Les coefficients de $P$ sont **réels**, donc $${cx(a, -b)}$ est aussi une racine de $P$.

Les deux facteurs correspondants donnent $(z - (${cx(a, b)}))(z - (${cx(a, -b)})) = ${lin([[1, 'z^2'], [s, 'z'], [p, '']])}$.

La somme des trois racines vaut $${-c[0]}$, et celle des deux racines conjuguées $${2 * a}$. La troisième racine est $${-c[0]} - ${par(2 * a)} = ${t}$.

Contrôle : le terme constant vaut $-${par(t)} \times ${p} = ${c[2]}$.`
    });
  };

  const cxCommunes = () => {
    const d = rnd(2, 6), x = rnd(2, 7), y = rnd(2, 7, [x]); if (pgcd(x, y) !== 1) return cxCommunes();
    const n = d * x, m = d * y;
    return exo({
      title: 'Racines de l\'unité communes', skill: 'Relier racines de l\'unité et arithmétique',
      statement: r`**Combien de nombres complexes $z$ vérifient à la fois $z^{${n}} = 1$ et $z^{${m}} = 1$ ?**`,
      answer: String(d), placeholder: 'Un entier', hint1: r`Si $z^{${n}} = 1$ et $z^{${m}} = 1$, que vaut $z^{${n}u + ${m}v}$ pour $u, v$ entiers ?`, hint2: r`Le théorème de Bézout donne $u$ et $v$ tels que $${n}u + ${m}v = ${n} \wedge ${m}$.`,
      solution: r`Soit $d = ${n} \wedge ${m} = ${d}$. Le théorème de Bézout donne $u, v \in \mathbb{Z}$ tels que $${n}u + ${m}v = ${d}$.

Si $z^{${n}} = z^{${m}} = 1$, alors $z^{${d}} = (z^{${n}})^u(z^{${m}})^v = 1$.

Réciproquement, si $z^{${d}} = 1$, alors $z^{${n}} = z^{${m}} = 1$, car $${d}$ divise $${n}$ et $${m}$.

Les solutions communes sont donc les solutions de $z^{${d}} = 1$, et cette équation a $${d}$ solutions.`
    });
  };

  const cxConjPuissance = () => {
    const n = rnd(2, 12), z = Math.random() < 0.5;
    return exo({
      title: 'Équation avec un conjugué', skill: 'Séparer module et argument',
      statement: r`**Combien l'équation $z^{${n}} = \bar z$ a-t-elle de solutions dans $\mathbb{C}${z ? '$ ?**' : r`^*$ ?**`}`,
      answer: String(n + 1 + (z ? 1 : 0)), placeholder: 'Un entier', hint1: 'Prendre d\'abord le module des deux membres.', hint2: r`$|z|^{${n}} = |z|$ donne $|z| = 0$ ou $|z| = 1$. Si $|z| = 1$, alors $\bar z = \frac{1}{z}$.`,
      solution: r`En prenant les modules, $|z|^{${n}} = |z|$, donc $|z| = 0$ ou $|z| = 1$.

• Si $|z| = 1$, alors $\bar z = \frac{1}{z}$, et l'équation équivaut à $z^{${n + 1}} = 1$ : ce sont les $${n + 1}$ racines $${n + 1}$-ièmes de l'unité, toutes de module $1$.

• $z = 0$ est ${z ? 'aussi solution' : r`exclu, car on cherche les solutions dans $\mathbb{C}^*$`}.

L'équation a donc $${n + 1 + (z ? 1 : 0)}$ solutions. Le degré seul ne permet pas de conclure : l'équation n'est pas polynomiale.`
    });
  };

  const cxManque = () => manque([
    { s: r`$P$ est un polynôme de degré supérieur ou égal à $1$, et $\alpha \in \mathbb{C}$ est une racine de $P$.`, c: r`$\bar\alpha$ est aussi une racine de $P$.`, h: [r`Les coefficients de $P$ sont réels.`, r`$P$ est de degré $2$.`, r`$\alpha$ n'est pas réel.`, r`$|\alpha| = 1$`],
      f: [
        r`$z^2 - iz$ est de degré $2$ et a pour racine $i$, mais pas $-i$.`,
        r`$z^2 - iz$ a pour racine $i$, qui n'est pas réel, mais $-i$ n'est pas racine : cette condition ne suffit pas.`,
        r`$z^2 - iz$ a pour racine $i$, de module $1$, mais $-i$ n'est pas racine.`
      ], p: r`On conjugue $P(\alpha) = 0$ : les coefficients doivent être égaux à leurs conjugués. $z^2 - iz$ est de degré $2$ et a pour racine $i$, de module $1$, mais pas $-i$.` },
    { s: r`$z$ et $z'$ sont deux nombres complexes non nuls.`, c: r`$|z + z'| = |z| + |z'|$.`, h: [r`$\frac{z}{z'}$ est un réel strictement positif.`, r`$\frac{z}{z'}$ est un réel.`, r`$|z| = |z'|$`, r`$z$ et $z'$ sont conjugués.`],
      f: [
        r`Avec $z' = -z$, le quotient est réel, mais $|z + z'| = 0$ : les deux vecteurs sont de sens contraires.`,
        r`Avec $z' = -z$, les modules sont égaux, mais $|z + z'| = 0$. Quelle position des deux vecteurs donne l'égalité ?`,
        r`$i$ et $-i$ sont conjugués, et leur somme est nulle, alors que $|i| + |-i| = 2$.`
      ], p: r`C'est le cas d'égalité de l'inégalité triangulaire : les deux vecteurs doivent être colinéaires **et de même sens**. $z' = -z$ exclut l'hypothèse « réel » et l'hypothèse sur les modules ; $i$ et $-i$ excluent la conjugaison.` },
    { s: r`$z$ est un nombre complexe non nul.`, c: r`$\bar z = \frac{1}{z}$.`, h: [r`$|z| = 1$`, r`$z$ est réel.`, r`$z$ est imaginaire pur.`, r`$\mathrm{Re}(z) = 1$`],
      f: [
        r`$2$ est réel, mais son conjugué est $2$ et son inverse est $\frac{1}{2}$.`,
        r`$2i$ est imaginaire pur, mais son conjugué est $-2i$ et son inverse est $-\frac{i}{2}$.`,
        r`Pour $z = 1 + i$, le conjugué est $1 - i$ et l'inverse est $\frac{1 - i}{2}$.`
      ], p: r`$z\bar z = |z|^2$, donc l'égalité équivaut à $|z| = 1$. Le réel $2$, l'imaginaire $2i$ et $1 + i$ réfutent les trois autres propositions.` },
    { s: r`$A$, $B$ et $C$ sont trois points distincts d'affixes $a$, $b$ et $c$, et $AB = AC$.`, c: r`$\frac{c - a}{b - a} = i$ ou $\frac{c - a}{b - a} = -i$.`, h: [r`$ABC$ est rectangle en $A$.`, r`$ABC$ est rectangle.`.replace('rectangle.', 'équilatéral.'), r`$a = 0$`, r`$A$ est le milieu de $[BC]$.`],
      f: [
        r`Dans un triangle équilatéral, le quotient a bien pour module $1$, mais son argument est $\pm\frac{\pi}{3}$.`,
        r`Placer $A$ à l'origine ne change pas l'angle en $A$ : le quotient peut avoir n'importe quel argument.`,
        r`Dans ce cas, $c - a = -(b - a)$ : que vaut alors le quotient ?`
      ], p: r`$AB = AC$ donne un quotient de module $1$. Son argument est l'angle $(\overrightarrow{AB}, \overrightarrow{AC})$, qui doit valoir $\pm\frac{\pi}{2}$.` }
  ], 'Traduire géométriquement : modules et distances, arguments et angles.', r`Tester les propositions avec $i$, $-i$, $1 + i$ et $2$.`);

  const cxRefuter = () => refuter([
    { a: 'Deux nombres complexes de même module sont égaux ou opposés.', o: [r`$3 + 4i$ et $5i$`, r`$3 + 4i$ et $-3 - 4i$`, r`$3 + 4i$ et $3 + 5i$`, r`$2i$ et $-2i$`],
      f: [
        r`Ces deux nombres sont opposés : cet exemple vérifie l'affirmation.`,
        r`Les modules sont $5$ et $\sqrt{34}$ : l'hypothèse n'est pas vérifiée.`,
        r`$2i$ et $-2i$ sont conjugués, mais aussi opposés : cet exemple vérifie l'affirmation.`
      ], p: r`$|3 + 4i| = 5 = |5i|$, et ces nombres ne sont ni égaux ni opposés. Pour $3 + 5i$, le module est $\sqrt{34}$ : l'hypothèse n'est pas vérifiée.` },
    { a: 'Pour tout nombre complexe z, |z|² = z².', o: [r`$z = i$`, r`$z = 3$`, r`$z = -2$`, r`$z = 0$`],
      f: [
        r`Pour $z = 3$, les deux nombres valent $9$ : l'égalité est vraie pour les réels.`,
        r`Pour $z = -2$, les deux nombres valent $4$ : l'égalité est vraie pour les réels, même négatifs.`,
        r`Pour $z = 0$, les deux nombres sont nuls : l'égalité est vraie.`
      ], p: r`$|i|^2 = 1$ et $i^2 = -1$. L'égalité $|z|^2 = z^2$ est vraie pour les réels. La formule juste est $|z|^2 = z\bar z$.` },
    { a: 'La somme de deux nombres complexes non réels est un nombre non réel.', o: [r`$2 + i$ et $5 - i$`, r`$2 + i$ et $5 + i$`, r`$i$ et $3i$`, r`$4$ et $-1$`],
      f: [
        r`La somme est $7 + 2i$, qui n'est pas réelle : cet exemple vérifie l'affirmation.`,
        r`La somme est $4i$, qui n'est pas réelle : cet exemple vérifie l'affirmation.`,
        r`La somme est réelle, mais $4$ et $-1$ sont eux-mêmes réels : l'hypothèse n'est pas vérifiée.`
      ], p: r`$(2 + i) + (5 - i) = 7$ est réel. $4$ et $-1$ ont une somme réelle, mais ils sont réels : l'hypothèse n'est pas vérifiée.` },
    { a: 'Si z³ = 1, alors z = 1.', o: [r`$z = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$`, r`$z = 1$`, r`$z = -1$`, r`$z = i$`],
      f: [
        r`Ce nombre vérifie l'hypothèse et la conclusion : il ne contredit rien.`,
        r`$(-1)^3 = -1$, pas $1$ : l'hypothèse n'est pas vérifiée.`,
        r`$i^3 = -i$, pas $1$ : l'hypothèse n'est pas vérifiée.`
      ], p: r`Ce nombre est $e^{2i\pi/3}$, et son cube vaut $1$. $(-1)^3 = -1$ et $i^3 = -i$ : l'hypothèse n'est pas vérifiée. L'affirmation est vraie dans $\mathbb{R}$.` }
  ], 'Vérifier d\'abord l\'hypothèse, puis la conclusion.', r`Rappel : $|a + ib| = \sqrt{a^2 + b^2}$.`);

  const cxJuger = (n) => juger({
    titre: 'Nombres complexes : juger des affirmations', sujet: r`$z$ et $z'$ sont deux nombres complexes non nuls.`, indice: r`Tester avec $z = i$ et $z' = 1$, puis chercher une démonstration.`, indice2: r`Règles utiles : $|zz'| = |z||z'|$, $\arg(zz') = \arg z + \arg z'$ modulo $2\pi$, $z\bar z = |z|^2$.`
  }, [
    [r`$z + \bar z$ est un réel.`, r`$z + \bar z = 2\mathrm{Re}(z)$.`],
    [r`$|z - z'|$ est la distance entre les points d'affixes $z$ et $z'$.`, r`$z - z'$ est l'affixe du vecteur qui joint ces deux points.`],
    [r`$z\bar z' + \bar zz'$ est un réel.`, r`Les deux termes sont conjugués l'un de l'autre.`],
    [r`$z$ est imaginaire pur si et seulement si $\bar z = -z$.`, r`$\bar z = -z$ équivaut à $z + \bar z = 0$, soit $\mathrm{Re}(z) = 0$.`],
    [r`Si $|z| = 1$, alors $\left|z^5\right| = 1$.`, r`Le module d'un produit est le produit des modules.`],
    [r`La somme des racines cinquièmes de l'unité est nulle.`, r`C'est une somme géométrique : $\frac{1 - \omega^5}{1 - \omega} = 0$ avec $\omega = e^{2i\pi/5}$.`]
  ], [
    [r`$|z + z'| = |z| + |z'|$.`, r`Faux avec $z = 1$ et $z' = i$ : $\sqrt{2} \neq 2$. On a seulement $|z + z'| \le |z| + |z'|$.`],
    [r`$\mathrm{Re}(zz') = \mathrm{Re}(z)\,\mathrm{Re}(z')$.`, r`Faux avec $z = z' = i$ : $\mathrm{Re}(-1) = -1$ et le produit des parties réelles est nul.`],
    [r`Si $z^2$ est un réel, alors $z$ est un réel.`, r`Faux avec $z = i$.`],
    [r`$z^2 + z'^2 = 0$ est impossible, car un carré est positif.`, r`Un carré de nombre complexe n'a pas de signe : $1^2 + i^2 = 0$.`.replace('$1^2 + i^2 = 0$', '$z = 1$ et $z\' = i$ donnent $0$')],
    [r`Si $\arg z = \frac{\pi}{3}$ modulo $2\pi$, alors $\arg(z^2) = \frac{\pi^2}{9}$ modulo $2\pi$.`, r`L'argument de $z^2$ est le **double** de celui de $z$ : $\frac{2\pi}{3}$ modulo $2\pi$.`],
    [r`Si $|z| = |z'|$, alors $z^2 = z'^2$.`, r`Faux avec $z = 1$ et $z' = i$ : les carrés sont $1$ et $-1$.`]
  ], n);

  const cxOrdre = () => pick([
    () => preuve('conjugué d\'une racine', r`Soit $P = \sum_{k=0}^{n} a_kX^k$ un polynôme à coefficients réels et $\alpha \in \mathbb{C}$ une racine de $P$. On veut démontrer que $\bar\alpha$ est aussi racine de $P$.`, [
      r`Par hypothèse, $\sum_{k=0}^{n} a_k\alpha^k = 0$.`, r`On conjugue cette égalité. Le conjugué d'une somme est la somme des conjugués : $\sum_{k=0}^{n} \overline{a_k\alpha^k} = 0$.`, r`Dans chaque terme de cette nouvelle somme, le conjugué d'un produit est le produit des conjugués : $\overline{a_k\alpha^k} = \overline{a_k}\,\bar\alpha^k$.`, r`Comme les coefficients sont réels, on a de plus $\overline{a_k} = a_k$, et la somme devient $\sum_{k=0}^{n} a_k\bar\alpha^k = 0$.`, r`On reconnaît $P(\bar\alpha) = 0$ : $\bar\alpha$ est racine de $P$.`
    ], 'L\'hypothèse « coefficients réels » sert une seule fois, à l\'avant-dernière étape. Sans elle, le résultat est faux.'),
    () => preuve('racines n-ièmes de l\'unité', r`Soit $n \ge 1$. On veut démontrer que l'équation $z^n = 1$ a exactement $n$ solutions, les nombres $e^{2ik\pi/n}$ pour $0 \le k \le n - 1$.`, [
      r`Soit $z$ une solution. Alors $|z|^n = 1$, donc $|z| = 1$.`, r`On peut donc écrire $z = e^{i\theta}$ avec $\theta \in [0 ; 2\pi[$.`, r`Avec cette écriture, $z^n = 1$ équivaut à $e^{in\theta} = 1$, c'est-à-dire à $n\theta = 2k\pi$ avec $k \in \mathbb{Z}$.`, r`On obtient $\theta = \frac{2k\pi}{n}$. La condition $0 \le \theta < 2\pi$ impose alors $0 \le k \le n - 1$.`, r`Ces $n$ valeurs de $\theta$ sont distinctes dans $[0 ; 2\pi[$ : elles donnent $n$ nombres $z$ distincts.`
    ], r`Le module est traité d'abord, l'argument ensuite. Le choix de l'intervalle $[0 ; 2\pi[$ assure que l'on compte chaque solution une seule fois.`),
    () => preuve('inégalité triangulaire', r`Soit $z$ et $z'$ deux nombres complexes. On veut démontrer que $|z + z'| \le |z| + |z'|$.`, [
      r`On part du carré du module : $|z + z'|^2 = (z + z')(\bar z + \bar z')$.`, r`On développe : $|z + z'|^2 = |z|^2 + |z'|^2 + z\bar z' + \bar zz'$.`, r`Les deux derniers termes sont conjugués : leur somme vaut $2\mathrm{Re}(z\bar z')$.`, r`Or cette partie réelle est majorée par le module : $\mathrm{Re}(z\bar z') \le |z\bar z'| = |z||z'|$.`, r`On obtient $|z + z'|^2 \le |z|^2 + |z'|^2 + 2|z||z'| = (|z| + |z'|)^2$.`, r`Ces deux nombres sont des carrés de réels positifs : on conclut $|z + z'| \le |z| + |z'|$.`
    ], 'On travaille avec les carrés, car le carré du module s\'écrit avec le conjugué.'),
    () => preuve('somme des racines n-ièmes', r`Soit $n \ge 2$ et $\omega = e^{2i\pi/n}$. On veut démontrer que la somme $S = 1 + \omega + \ldots + \omega^{n-1}$ est nulle.`, [
      r`On multiplie par $\omega$ : $\omega S = \omega + \omega^2 + \ldots + \omega^{n-1} + \omega^n$.`, r`Dans cette dernière somme, $\omega^n = e^{2i\pi} = 1$ : on retrouve les mêmes termes que dans $S$, donc $\omega S = S$.`, r`On en déduit $(\omega - 1)S = 0$.`, r`Or $\omega \neq 1$, car $n \ge 2$ et $0 < \frac{2\pi}{n} < 2\pi$.`, r`Un produit de nombres complexes est nul si et seulement si un facteur est nul : le premier facteur ne l'est pas, donc $S = 0$.`
    ], r`Pour $n = 1$, on a $\omega = 1$ et la somme vaut $1$ : l'hypothèse $n \ge 2$ est nécessaire.`)
  ])();

  // ===================================================================== capes-13 : probabilités conditionnelles
  /** Arbre à deux niveaux : p sur A, puis B sachant A, B sachant non A (textes KaTeX interdits dans le SVG : décimaux) */
  const arbre = (pa, ba, bn, noms = ['A', 'B']) => {
    const [A, B] = noms, t = (x) => (x === null ? '?' : vir(x)), n = (x) => (x === null ? 'inconnue' : vir(x)), q = (x) => (x === null ? null : +(1 - x).toFixed(4)), bar = (x, y, s) => T(x, y, s) + L(x - 5, y - 13, x + 5, y - 13, { c: INK });
    const feuille = (y, p, haut, x0, y0) => L(x0, y0, 232, y - 4, { c: SOFT }) + T((x0 + 232) / 2, (y0 + y - 4) / 2 - 6, t(p)) + (haut ? T(246, y, B) : bar(246, y, B));
    return svg(290, 214, `Arbre pondéré. Première branche ${A} : probabilité ${n(pa)}. Branche contraire de ${A} : probabilité ${n(q(pa))}. Sachant ${A} : ${B} a la probabilité ${n(ba)}, son contraire ${n(q(ba))}. Sachant le contraire de ${A} : ${B} a la probabilité ${n(bn)}, son contraire ${n(q(bn))}.`,
      L(20, 107, 102, 57, { c: SOFT }) + L(20, 107, 102, 157, { c: SOFT }) + T(54, 70, t(pa)) + T(54, 156, t(q(pa))) + T(116, 62, A) + bar(116, 164, A) + feuille(32, ba, true, 130, 57) + feuille(86, q(ba), false, 130, 57) + feuille(136, bn, true, 130, 159) + feuille(192, q(bn), false, 130, 159));
  };
  const d2 = (x) => +x.toFixed(4);

  const pbArbre = () => {
    const pa = rnd(1, 9) / 10, ba = rnd(1, 9) / 10, bn = rnd(1, 9) / 10; if (ba === bn || pa === 0.5) return pbArbre();
    const [e, v, s] = pick([
      [r`P(A \cap \bar B)`, pa * (1 - ba), r`$P(A \cap \bar B) = P(A) \times P_A(\bar B) = ${nb(pa)} \times ${nb(d2(1 - ba))}`], [r`P(\bar A \cap B)`, (1 - pa) * bn, r`$P(\bar A \cap B) = P(\bar A) \times P_{\bar A}(B) = ${nb(d2(1 - pa))} \times ${nb(bn)}`], [r`P(\bar A \cap \bar B)`, (1 - pa) * (1 - bn), r`$P(\bar A \cap \bar B) = P(\bar A) \times P_{\bar A}(\bar B) = ${nb(d2(1 - pa))} \times ${nb(d2(1 - bn))}`],
      [r`P(\bar B)`, pa * (1 - ba) + (1 - pa) * (1 - bn), r`$A$ et $\bar A$ forment un système complet d'événements. $P(\bar B) = ${nb(pa)} \times ${nb(d2(1 - ba))} + ${nb(d2(1 - pa))} \times ${nb(d2(1 - bn))}`]
    ]);
    return exo({
      title: 'Lecture d\'un arbre pondéré', skill: 'Multiplier le long d\'un chemin',
      statement: r`On donne l'arbre pondéré suivant ; un trait au-dessus d'une lettre désigne l'événement contraire.${arbre(pa, ba, bn)}**Calculer $${e}$.**

*Écrire un nombre décimal.*`,
      answer: vir(v), placeholder: 'Un nombre décimal', hint1: e.includes('cap') ? 'Repérer le chemin qui correspond à cette intersection.' : r`Combien de chemins mènent à $\bar B$ ?`, hint2: r`La probabilité d'un chemin est le produit des probabilités de ses branches. Les probabilités du second niveau sont **conditionnelles**.`,
      solution: r`Une probabilité du second niveau est conditionnelle : elle se lit sachant l'événement qui la précède.

${s} = ${nb(d2(v))}$.

Contrôle : les probabilités des quatre chemins ont pour somme $1$.`
    });
  };

  const pbEffectifs = () => {
    const [a, b, c, d] = Array.from({ length: 4 }, () => rnd(3, 28)), N = a + b + c + d, [q, num1, den, t] = pick([
      ['étudie l\'espagnol, sachant qu\'il est interne', a, a + b, 'internes'], ['est interne, sachant qu\'il étudie l\'espagnol', a, a + c, 'élèves qui étudient l\'espagnol'], ['n\'est pas interne, sachant qu\'il étudie l\'allemand', d, b + d, 'élèves qui étudient l\'allemand'], ['étudie l\'allemand, sachant qu\'il n\'est pas interne', d, c + d, 'élèves qui ne sont pas internes']]);
    return exo({
      title: 'Probabilité conditionnelle avec des effectifs', skill: 'Changer d\'univers de référence',
      statement: r`Dans un lycée, chaque élève d'un groupe étudie l'espagnol ou l'allemand, mais pas les deux.

• Internes : $${a}$ étudient l'espagnol et $${b}$ l'allemand.

• Non internes : $${c}$ étudient l'espagnol et $${d}$ l'allemand.

On choisit un élève au hasard dans ce groupe. **Quelle est la probabilité qu'il ${q} ?**

*Fraction irréductible.*`,
      answer: ft(num1, den), placeholder: 'Une fraction', hint1: r`« Sachant que » donne la population dans laquelle on travaille.`, hint2: r`$P_A(B) = \frac{\text{nombre d'issues de } A \cap B}{\text{nombre d'issues de } A}$ quand les issues sont équiprobables.`,
      solution: r`Le choix est fait au hasard : les issues sont équiprobables. On ne garde que les ${t}, au nombre de $${den}$.

Parmi eux, $${num1}$ vérifient la condition. La probabilité est $\frac{${num1}}{${den}}${fr(num1, den) === `\\frac{${num1}}{${den}}` ? '' : ` = ${fr(num1, den)}`}$.

Diviser par l'effectif total, $${N}$, donnerait la probabilité de l'intersection.`
    });
  };

  const pbIndep = () => {
    const a = rnd(1, 8) / 10, b = rnd(1, 8) / 10, u = d2(a + b - a * b);
    return exo({
      title: 'Probabilité retrouvée avec l\'indépendance', skill: 'Traduire l\'indépendance par une équation',
      statement: r`$A$ et $B$ sont deux événements **indépendants**, avec $P(A) = ${nb(a)}$ et $P(A \cup B) = ${nb(u)}$.

**Calculer $P(B)$.**

*Écrire un nombre décimal.*`,
      answer: vir(b), placeholder: 'Un nombre décimal', hint1: r`Écrire $P(A \cup B)$ en fonction de $P(A)$, $P(B)$ et $P(A \cap B)$.`, hint2: r`L'indépendance donne $P(A \cap B) = P(A)P(B)$. Il reste une équation du premier degré.`,
      solution: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$, et $P(A \cap B) = P(A)P(B)$ par indépendance.

Avec $x = P(B)$ : $${nb(u)} = ${nb(a)} + x - ${nb(a)}x$, donc $${nb(d2(1 - a))}x = ${nb(d2(u - a))}$ et $x = ${nb(b)}$.

Indépendants ne veut pas dire incompatibles : ici $P(A \cap B) = ${nb(d2(a * b))} \neq 0$.`
    });
  };

  const pbManquant = () => {
    const pa = rnd(2, 8) / 10, ba = rnd(1, 9) / 10, bn = rnd(1, 9) / 10, pb = d2(pa * ba + (1 - pa) * bn); if (ba === bn || pa === 0.5) return pbManquant();
    const w = Math.random() < 0.5;
    return exo({
      title: 'Branche manquante d\'un arbre', skill: 'Utiliser la formule des probabilités totales à l\'envers',
      statement: r`Dans l'arbre pondéré suivant, deux probabilités sont inconnues ; un trait au-dessus d'une lettre désigne l'événement contraire.${arbre(pa, w ? null : ba, w ? bn : null)}On sait de plus que $P(B) = ${nb(pb)}$.

**Calculer $${w ? 'P_A(B)' : r`P_{\bar A}(B)`}$.**

*Écrire un nombre décimal.*`,
      answer: vir(w ? ba : bn), placeholder: 'Un nombre décimal', hint1: r`Écrire $P(B)$ comme une somme de deux termes, un par chemin.`, hint2: r`$P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$ : une seule inconnue reste.`,
      solution: r`$A$ et $\bar A$ forment un système complet d'événements : $P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$.

Donc $${nb(pb)} = ${w ? `${nb(pa)}x + ${nb(d2(1 - pa))} \\times ${nb(bn)}` : `${nb(pa)} \\times ${nb(ba)} + ${nb(d2(1 - pa))}x`}$, soit $${nb(w ? pa : d2(1 - pa))}x = ${nb(d2(w ? pa * ba : (1 - pa) * bn))}$.

On obtient $x = ${nb(w ? ba : bn)}$, qui est bien compris entre $0$ et $1$.`
    });
  };

  const pbEleve = () => {
    const f = () => { const N = 5 * rnd(8, 20), A = rnd(10, N - 10), k = rnd(4, A - 4); return [N, A, k]; }, L = [f(), f(), f()], [p, q, s] = L;
    if (new Set(L.map(([n, a, k]) => a + '/' + k)).size < 3 || L.some(([n, a, k]) => pgcd(k, n) === 1 && n > 60)) return pbEleve();
    return prevoir({
      titre: 'intersection ou condition', contexte: r`Un élève calcule la probabilité $P_F(C)$ dans des groupes où $F$ est « être une fille » et $C$ « faire partie de la chorale ». Voici deux de ses copies.`,
      copies: [p, q].map(([N, A, k]) => r`$${N}$ élèves, dont $${A}$ filles ; $${k}$ filles font partie de la chorale : $P_F(C) = ${fr(k, N)}$`), demande: r`Que trouverait-il avec $${s[0]}$ élèves, dont $${s[1]}$ filles, et $${s[2]}$ filles dans la chorale ? Donner une fraction irréductible.`,
      answer: ft(s[2], s[0]), placeholder: 'Une fraction', indice: r`Dans la copie de départ, par quel effectif a-t-il divisé $${p[2]}$ ?`, regle: r`Il divise par l'effectif total, et non par le nombre de filles. Il calcule donc $P(F \cap C)$ au lieu de $P_F(C)$.`,
      calcul: r`$\frac{${s[2]}}{${s[0]}}${pgcd(s[2], s[0]) > 1 ? ` = ${fr(s[2], s[0])}` : ''}$.`, juste: r`$P_F(C) = \frac{${s[2]}}{${s[1]}}${pgcd(s[2], s[1]) > 1 ? ` = ${fr(s[2], s[1])}` : ''}$.`,
      aide: r`Lui faire dire la phrase en français : « parmi les filles, quelle proportion fait partie de la chorale ? ». Le groupe de référence est celui des filles.`
    });
  };

  const pbTirages = () => {
    const r0 = rnd(3, 7), v = rnd(2, 6), N = r0 + v, m = pick([['R', 'R', 'V'], ['R', 'V', 'R'], ['V', 'R', 'R'], ['V', 'V', 'R'], ['R', 'R', 'R'], ['V', 'R', 'V']]);
    let a = r0, b = v, n = N; const F = m.map((c) => { const t = c === 'R' ? [a--, n--] : [b--, n--]; return t; });
    if (F.some(([x]) => x <= 0)) return pbTirages();
    const P = F.reduce((s, [x, y]) => [s[0] * x, s[1] * y], [1, 1]), nom = { R: 'rouge', V: 'verte' };
    return exo({
      title: 'Trois tirages successifs sans remise', skill: 'Appliquer la formule des probabilités composées',
      statement: r`Une urne contient $${r0}$ boules rouges et $${v}$ boules vertes, indiscernables au toucher. On tire successivement trois boules, **sans remise**.

**Quelle est la probabilité d'obtenir, dans cet ordre, une boule ${m.map((c) => nom[c]).join(', puis une ')} ?**

*Fraction irréductible.*`,
      answer: ft(...P), placeholder: 'Une fraction', hint1: r`Après chaque tirage, la composition de l'urne change.`, hint2: r`$P(A \cap B \cap C) = P(A) \times P_A(B) \times P_{A \cap B}(C)$.`,
      solution: r`Soit $A$, $B$ et $C$ les résultats demandés pour les trois tirages. Formule des probabilités composées :

$P(A \cap B \cap C) = P(A) \times P_A(B) \times P_{A \cap B}(C) = ${F.map(([x, y]) => `\\frac{${x}}{${y}}`).join(r` \times `)} = ${fr(...P)}$.

Les tirages ne sont pas indépendants : la probabilité du deuxième dépend du résultat du premier.`
    });
  };

  const pbCritique = (juste) => {
    const pm1 = pick([1, 2, 4, 5, 10]) / 100, se = pick([90, 95, 98, 80]) / 100, fp = pick([5, 10, 2]) / 100, bad = juste === true ? pick([1, 3]) : rnd(1, 4), vp = d2(pm1 * se), fpn = d2((1 - pm1) * fp), pt = d2(vp + fpn), R = red(Math.round(vp * 10000), Math.round(pt * 10000)), sp = d2(1 - fp);
    const v1 = bad === 1 ? d2((1 - pm1) * sp) : fpn, tot = d2(vp + v1);
    if (bad === 3 && d2(pm1 + fp) === pt) return pbCritique(juste);
    return critique({
      titre: 'test de dépistage', enonce: r`Une maladie touche $${nb(d2(pm1 * 100))}\,\%$ d'une population. Un test est positif pour $${Math.round(se * 100)}\,\%$ des malades et négatif pour $${Math.round(sp * 100)}\,\%$ des personnes saines. On note $M$ « être malade » et $T$ « avoir un test positif ». Calculer $P_T(M)$.`,
      etapes: [bad === 1 ? r`D'après l'énoncé, $P(M) = ${nb(pm1)}$, $P_M(T) = ${nb(se)}$ et $P_{\bar M}(T) = ${nb(sp)}$.` : r`D'après l'énoncé, $P(M) = ${nb(pm1)}$, $P_M(T) = ${nb(se)}$ et $P_{\bar M}(T) = 1 - ${nb(sp)} = ${nb(fp)}$.`,
        bad === 2 ? r`Donc $P(M \cap T) = P_M(T) = ${nb(se)}$.` : r`Donc $P(M \cap T) = P(M)P_M(T) = ${nb(vp)}$.`,
        bad === 2 ? r`Formule des probabilités totales : $P(T) = P(M \cap T) + P(\bar M \cap T) = ${nb(se)} + ${nb(fpn)} = ${nb(d2(se + fpn))}$.` : bad === 3 ? r`Formule des probabilités totales : $P(T) = P_M(T) + P_{\bar M}(T) = ${nb(se)} + ${nb(fp)} = ${nb(d2(se + fp))}$.` : r`Formule des probabilités totales : $P(T) = ${nb(vp)} + ${nb(d2(1 - pm1))} \times ${nb(bad === 1 ? sp : fp)} = ${nb(tot)}$.`,
        bad === 4 ? r`On conclut : $P_T(M) = P_M(T) = ${nb(se)}$.` : r`On conclut : $P_T(M) = \frac{P(M \cap T)}{P(T)} = \frac{${nb(bad === 2 ? se : vp)}}{${nb(bad === 2 ? d2(se + fpn) : bad === 3 ? d2(se + fp) : tot)}}$.`],
      fausse: bad,
      pourquoi: [r`$${nb(sp)}$ est la probabilité d'un test **négatif** pour une personne saine : c'est $P_{\bar M}(\bar T)$. Donc $P_{\bar M}(T) = ${nb(fp)}$.`, r`$P_M(T)$ est une probabilité parmi les malades. Pour l'intersection, il faut multiplier par $P(M)$ : $${nb(pm1)} \times ${nb(se)} = ${nb(vp)}$.`,
        r`Chaque probabilité conditionnelle doit être multipliée par le poids de sa condition : $P(T) = P(M)P_M(T) + P(\bar M)P_{\bar M}(T)$.`, r`On a échangé la condition et l'événement : $P_M(T)$ concerne les malades, $P_T(M)$ les personnes dont le test est positif.`][bad - 1],
      correction: r`$P(M \cap T) = ${nb(pm1)} \times ${nb(se)} = ${nb(vp)}$ et $P(\bar M \cap T) = ${nb(d2(1 - pm1))} \times ${nb(fp)} = ${nb(fpn)}$, donc $P(T) = ${nb(pt)}$ et $P_T(M) = \frac{${nb(vp)}}{${nb(pt)}} = ${fr(...R)}$, ${d2(R[0] / R[1] * 100) % 1 === 0 ? 'soit' : 'soit environ'} $${nb(+(R[0] / R[1]).toFixed(2))}$.`,
      indice: r`Écrire chaque probabilité avec une phrase : « parmi…, la proportion de… ».`, indice2: r`$P(T) = P(M)P_M(T) + P(\bar M)P_{\bar M}(T)$ et $P_T(M) = \frac{P(M \cap T)}{P(T)}$.`,
      juste: juste === true ? { demande: r`**Quelle est la valeur exacte de $P_T(M)$ ?**

*Fraction irréductible.*`, answer: ft(...R), placeholder: 'Une fraction' } : null
    });
  };
  const pbRectifier = () => pbCritique(true);

  const pbTableau = () => {
    const a = rnd(4, 24), b = rnd(4, 24), k = rnd(2, 5), c = a * k;
    return exo({
      title: 'Effectif à trouver pour l\'indépendance', skill: 'Caractériser l\'indépendance par des proportions',
      statement: r`Dans un groupe, on note $S$ « faire du sport » et $M$ « faire de la musique ».

• Parmi ceux qui font du sport, $${a}$ font de la musique et $${b}$ n'en font pas.

• Parmi ceux qui ne font pas de sport, $${c}$ font de la musique et $n$ n'en font pas.

On choisit une personne au hasard. **Pour quel entier $n$ les événements $S$ et $M$ sont-ils indépendants ?**`,
      answer: String(b * k), placeholder: 'Un entier', hint1: r`L'indépendance signifie que la proportion de musiciens est la même parmi les sportifs et parmi les autres.`, hint2: r`$P_S(M) = P_{\bar S}(M)$ s'écrit $\frac{${a}}{${a + b}} = \frac{${c}}{${c} + n}$.`,
      solution: r`$S$ et $M$ sont indépendants si et seulement si $P_S(M) = P(M)$, ce qui équivaut à $P_S(M) = P_{\bar S}(M)$ (formule des probabilités totales).

$\frac{${a}}{${a + b}} = \frac{${c}}{${c} + n}$ équivaut à $${a}(${c} + n) = ${c} \times ${a + b}$, soit $${a}n = ${c * b}$ et $n = ${b * k}$.

Les deux lignes d'effectifs sont proportionnelles : $${c} = ${k} \times ${a}$ et $${b * k} = ${k} \times ${b}$.`
    });
  };

  const pbDeuxTests = () => {
    const [x, y] = [rnd(1, 9), rnd(1, 9)], se = pick([9, 8, 7, 6]), fp = pick([1, 2, 3]), n = rnd(2, 3), A = x * se ** n, B = y * fp ** n, R = red(A, A + B); if (x === y || pgcd(x, y) > 1 || R[1] > 400) return pbDeuxTests();
    return exo({
      title: 'Plusieurs indices indépendants', skill: 'Réviser une probabilité avec plusieurs observations',
      statement: r`Une pièce provient de l'atelier $A$ avec la probabilité $${fr(x, x + y)}$, sinon de l'atelier $B$. Une mesure donne « conforme » avec la probabilité $${nb(se / 10)}$ si la pièce vient de $A$, et $${nb(fp / 10)}$ si elle vient de $B$. On fait ${n === 2 ? 'deux' : 'trois'} mesures, indépendantes une fois l'atelier connu. ${n === 2 ? 'Les deux' : 'Les trois'} résultats sont « conforme ».

**Quelle est la probabilité que la pièce vienne de l'atelier $A$ ?**

*Fraction irréductible.*`,
      answer: ft(...R), placeholder: 'Une fraction', hint1: r`Calculer la probabilité d'avoir ${n === 2 ? 'deux' : 'trois'} résultats « conforme », en distinguant les deux ateliers.`, hint2: r`Sachant l'atelier, les mesures sont indépendantes : on obtient $${nb(se / 10)}^${n}$ ou $${nb(fp / 10)}^${n}$. Puis formule de Bayes.`,
      solution: r`Soit $C$ « tous les résultats sont conformes ». $P_A(C) = ${nb(se / 10)}^${n}$ et $P_B(C) = ${nb(fp / 10)}^${n}$.

$A$ et $B$ forment un système complet d'événements : $P(C) = ${fr(x, x + y)} \times ${nb(se / 10)}^${n} + ${fr(y, x + y)} \times ${nb(fp / 10)}^${n}$.

Formule de Bayes : $P_C(A) = \frac{P(A)P_A(C)}{P(C)} = \frac{${x} \times ${se}^${n}}{${x} \times ${se}^${n} + ${y} \times ${fp}^${n}} = \frac{${A}}{${A + B}}${fr(A, A + B) === `\\frac{${A}}{${A + B}}` ? '' : ` = ${fr(A, A + B)}`}$ (on a multiplié les deux termes par $${x + y} \times 10^${n}$).

Les mesures ne sont pas indépendantes **sans** connaître l'atelier : un résultat « conforme » rend le suivant plus probable.`
    });
  };

  const pbPrevalence = () => {
    const pm1 = rnd(1, 18) * 5 / 100, se = pick([80, 90, 70, 60]) / 100, fp = pick([10, 20, 30]) / 100, pt = d2(pm1 * se + (1 - pm1) * fp);
    return exo({
      title: 'Proportion retrouvée avec un test imparfait', skill: 'Résoudre un problème inverse',
      statement: r`Un test est positif pour $${se * 100 | 0}\,\%$ des personnes atteintes et pour $${Math.round(fp * 100)}\,\%$ des personnes non atteintes. Dans une population, $${nb(d2(pt * 100))}\,\%$ des tests sont positifs.

**Quelle est la proportion de personnes atteintes ?**

*Écrire un nombre décimal entre $0$ et $1$.*`,
      answer: vir(pm1), placeholder: 'Un nombre décimal', hint1: r`Noter $p$ la proportion cherchée et exprimer la probabilité d'un test positif en fonction de $p$.`, hint2: r`Formule des probabilités totales : $P(T) = pP_M(T) + (1 - p)P_{\bar M}(T)$.`,
      solution: r`Soit $p$ la proportion de personnes atteintes. Formule des probabilités totales :

$${nb(pt)} = ${nb(se)}p + ${nb(fp)}(1 - p) = ${nb(fp)} + ${nb(d2(se - fp))}p$.

Donc $${nb(d2(se - fp))}p = ${nb(d2(pt - fp))}$ et $p = ${nb(pm1)}$.

La proportion de tests positifs ($${nb(pt)}$) n'est donc pas la proportion de personnes atteintes.`
    });
  };

  const pbManque = () => manque([
    { s: r`$A$ et $B$ sont deux événements de probabilité strictement positive.`, c: r`$P(A \cap B) = P(A)P(B)$.`, h: [r`$A$ et $B$ sont indépendants.`, r`$A$ et $B$ sont incompatibles.`, r`$A \cup B$ est l'univers.`, r`$P(A) = P(B)$`],
      f: [
        r`Si $A$ et $B$ sont incompatibles, $P(A \cap B) = 0$, alors que $P(A)P(B) > 0$.`,
        r`Prenez un dé, $A$ « au plus $4$ » et $B$ « au moins $3$ » : $P(A \cap B) = \frac{1}{3}$ et $P(A)P(B) = \frac{4}{9}$.`,
        r`Avec $B = A$ et $P(A) = \frac{1}{2}$, $P(A \cap B) = \frac{1}{2}$ et $P(A)P(B) = \frac{1}{4}$.`
      ], p: r`C'est la définition de l'indépendance. Si $A$ et $B$ sont incompatibles, $P(A \cap B) = 0$ alors que $P(A)P(B) > 0$.` },
    { s: r`$A_1, A_2, A_3$ sont trois événements de probabilité non nulle, et leur réunion est l'univers.`, c: r`Pour tout événement $B$ : $P(B) = \sum_{i=1}^{3} P(A_i)P_{A_i}(B)$.`, h: [r`$A_1$, $A_2$ et $A_3$ sont deux à deux incompatibles.`, r`$A_1$, $A_2$ et $A_3$ sont deux à deux indépendants.`, r`$A_1$, $A_2$ et $A_3$ ont la même probabilité.`, r`$B$ est inclus dans $A_1$.`],
      f: [
        r`Des événements indépendants de probabilité non nulle ont des issues communes : elles seraient comptées plusieurs fois.`,
        r`L'égalité des probabilités n'empêche pas les $A_i$ d'avoir des issues communes, qui seraient comptées plusieurs fois.`,
        r`Même si $B$ est inclus dans $A_1$, une partie de $B$ peut aussi être dans $A_2$ : elle serait comptée deux fois.`
      ], p: r`Il faut un système complet d'événements : la réunion est l'univers, **et** les événements sont deux à deux incompatibles. Sinon, certaines issues sont comptées plusieurs fois.` },
    { s: r`$A$ et $B$ sont deux événements de probabilité strictement positive.`, c: r`$P_A(B) = P_B(A)$.`, h: [r`$P(A) = P(B)$`, r`$A$ et $B$ sont indépendants.`, r`$A \cup B$ est l'univers.`, r`$A$ est inclus dans $B$.`],
      f: [
        r`Si $A$ et $B$ sont indépendants, $P_A(B) = P(B)$ et $P_B(A) = P(A)$ : ces deux nombres peuvent être différents.`,
        r`Avec un dé, $A$ « au plus $5$ » et $B$ « au moins $4$ », $P_A(B) = \frac{2}{5}$ et $P_B(A) = \frac{2}{3}$.`,
        r`Si $A$ est inclus dans $B$, $P_A(B) = 1$, mais $P_B(A)$ est en général plus petit.`
      ], p: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$ et $P_B(A) = \frac{P(A \cap B)}{P(B)}$ : l'égalité est vraie si $P(A) = P(B)$. Si $A$ et $B$ sont indépendants, ces deux nombres valent $P(B)$ et $P(A)$, en général différents.` },
    { s: r`$X$ compte les succès dans $n$ répétitions d'une épreuve de Bernoulli de paramètre $p$.`, c: r`$X$ suit la loi binomiale $\mathcal{B}(n ; p)$.`, h: [r`Les répétitions sont indépendantes.`, r`$n$ est grand.`, r`$p = \frac{1}{2}$`, r`Au moins un succès est obtenu.`],
      f: [
        r`Un grand nombre de tirages sans remise reste un cas où les épreuves s'influencent : la loi n'est pas binomiale.`,
        r`La loi binomiale existe pour tout $p$ : cette valeur particulière n'apporte rien. Quel lien y a-t-il entre les épreuves ?`,
        r`Au contraire, une variable binomiale peut valoir $0$. Citez les conditions sur les répétitions.`
      ], p: r`Il faut citer les trois points : $n$ répétitions, identiques, **indépendantes**. Des tirages sans remise sont des épreuves de même paramètre, mais pas indépendantes.` }
  ], 'Écrire la définition ou le théorème complet, puis repérer ce qui manque.', 'Tester avec un lancer de dé équilibré et des événements simples.');

  const pbRefuter = () => refuter([
    { a: 'Deux événements incompatibles sont indépendants.', o: [r`Un dé équilibré : $A$ « obtenir $1$ », $B$ « obtenir $2$ »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir un multiple de $3$ »`, r`Un dé équilibré : $A$ « obtenir $7$ », $B$ « obtenir $1$ »`, r`Un dé équilibré : $A$ « obtenir au moins $3$ », $B$ « obtenir un nombre pair »`],
      f: [
        r`Le nombre $6$ réalise les deux événements : ils ne sont pas incompatibles.`,
        r`$A$ est impossible : $P(A \cap B)$ et $P(A)P(B)$ sont nuls tous les deux, donc l'affirmation est vérifiée.`,
        r`Les nombres $4$ et $6$ réalisent les deux événements : ils ne sont pas incompatibles.`
      ], p: r`$P(A \cap B) = 0$ et $P(A)P(B) = \frac{1}{36}$. Quand $A$ est « obtenir $7$ », événement impossible, les deux membres sont nuls. Dans les deux autres cas, les événements ne sont pas incompatibles.` },
    { a: 'Pour tous événements A et B de probabilité non nulle, la probabilité de B sachant A est égale à celle de A sachant B.', o: [r`Un dé équilibré : $A$ « obtenir $6$ », $B$ « obtenir un nombre pair »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir au plus $3$ »`, r`Un dé équilibré : $A$ « obtenir $1$ », $B$ « obtenir $2$ »`, r`Un dé équilibré : $A$ « obtenir au moins $5$ », $B$ « obtenir un multiple de $3$ »`],
      f: [
        r`$P(A) = P(B) = \frac{1}{2}$ : les deux probabilités conditionnelles sont égales, à $\frac{1}{3}$.`,
        r`Les événements sont incompatibles : les deux probabilités conditionnelles sont nulles, donc égales.`,
        r`$P(A) = P(B) = \frac{1}{3}$ : les deux probabilités conditionnelles sont égales, à $\frac{1}{2}$.`
      ], p: r`$P_A(B) = 1$, car $6$ est pair, et $P_B(A) = \frac{1}{3}$. Dans les trois autres cas, $P(A) = P(B)$ : les deux probabilités sont égales.` },
    { a: 'Si deux événements ont la même probabilité, ils sont égaux.', o: [r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir un nombre impair »`, r`Un dé équilibré : $A$ « obtenir $6$ », $B$ « obtenir un nombre pair »`, r`Un dé équilibré : $A$ « obtenir au moins $5$ », $B$ « obtenir $5$ ou $6$ »`, r`Un dé équilibré : $A$ « obtenir au plus $2$ », $B$ « obtenir au plus $3$ »`],
      f: [
        r`Les probabilités sont $\frac{1}{6}$ et $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée.`,
        r`Ces deux phrases décrivent le même événement, $\{5 ; 6\}$ : l'affirmation est vérifiée.`,
        r`Les probabilités sont $\frac{1}{3}$ et $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée.`
      ], p: r`Ces deux événements ont la probabilité $\frac{1}{2}$ et n'ont aucune issue commune. « Obtenir au moins $5$ » et « obtenir $5$ ou $6$ » sont le même événement.` },
    { a: 'Connaître la réalisation de A augmente toujours la probabilité de B.', o: [r`Un dé équilibré : $A$ « obtenir un nombre impair », $B$ « obtenir $6$ »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir $6$ »`, r`Un dé équilibré : $A$ « obtenir au moins $4$ », $B$ « obtenir au moins $5$ »`, r`Un dé équilibré : $A$ « obtenir au plus $2$ », $B$ « obtenir $1$ »`],
      f: [
        r`La probabilité passe de $\frac{1}{6}$ à $\frac{1}{3}$ : elle augmente, comme le dit l'affirmation.`,
        r`La probabilité passe de $\frac{1}{3}$ à $\frac{2}{3}$ : elle augmente, comme le dit l'affirmation.`,
        r`La probabilité passe de $\frac{1}{6}$ à $\frac{1}{2}$ : elle augmente, comme le dit l'affirmation.`
      ], p: r`$P_A(B) = 0$ et $P(B) = \frac{1}{6}$ : la probabilité diminue. Dans les autres cas, elle passe de $\frac{1}{6}$ à $\frac{1}{3}$, de $\frac{1}{3}$ à $\frac{2}{3}$ et de $\frac{1}{6}$ à $\frac{1}{2}$.` }
  ], 'Écrire la liste des issues de chaque événement.', r`Sur un dé équilibré, $P_A(B)$ est la proportion d'issues de $A$ qui sont aussi dans $B$.`);

  const pbJuger = (n) => juger({
    titre: 'Conditionnement et indépendance : juger des affirmations', sujet: r`$A$ et $B$ sont deux événements tels que $0 < P(A) < 1$ et $0 < P(B) < 1$.`, indice: 'Tester sur un dé équilibré.', indice2: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$. L'application $B \mapsto P_A(B)$ est une probabilité.`
  }, [
    [r`$P_A(B) + P_A(\bar B) = 1$.`, r`$P_A$ est une probabilité, et $B$, $\bar B$ sont contraires.`],
    [r`Si $A$ et $B$ sont indépendants, alors $A$ et $\bar B$ le sont aussi.`, r`$P(A \cap \bar B) = P(A) - P(A)P(B) = P(A)P(\bar B)$.`],
    [r`Si $A$ et $B$ sont incompatibles, ils ne sont pas indépendants.`, r`$P(A \cap B) = 0$ alors que $P(A)P(B) > 0$.`],
    [r`$P(A)P_A(B) = P(B)P_B(A)$.`, r`Ces deux produits sont égaux à $P(A \cap B)$.`],
    [r`Si $A$ est inclus dans $B$, alors $P_A(B) = 1$.`, r`$A \cap B = A$.`],
    [r`$P(B)$ est compris entre $P_A(B)$ et $P_{\bar A}(B)$.`, r`$P(B)$ est leur moyenne pondérée par $P(A)$ et $P(\bar A)$ : c'est la formule des probabilités totales.`]
  ], [
    [r`$P_A(B) + P_{\bar A}(B) = 1$.`, r`Les conditions sont différentes. La formule juste est $P_A(B) + P_A(\bar B) = 1$.`],
    [r`$P_A(B) = P_B(A)$.`, r`C'est vrai seulement si $P(A) = P(B)$ ou $P(A \cap B) = 0$.`],
    [r`$P(A \cup B) = P(A) + P(B)$.`, r`Il faut que $P(A \cap B) = 0$. Sinon, on soustrait $P(A \cap B)$.`],
    [r`Si $P_A(B) = 0{,}9$, alors $P(A \cap B) = 0{,}9$.`, r`$P(A \cap B) = 0{,}9 \times P(A)$, et $P(A) < 1$.`],
    [r`Si $A$ et $B$ sont indépendants, alors $A \cap B = \emptyset$.`, r`Au contraire, $P(A \cap B) = P(A)P(B) > 0$.`],
    [r`Trois événements indépendants deux à deux sont mutuellement indépendants.`, r`Faux : avec deux lancers d'une pièce équilibrée, « premier pile », « second pile » et « les deux résultats sont égaux ».`]
  ], n);

  const pbOrdre = () => pick([
    () => preuve('formule des probabilités totales', r`Soit $(A_1, \ldots, A_n)$ un système complet d'événements de probabilités non nulles, et $B$ un événement. On veut démontrer que $P(B) = \sum P(A_i)P_{A_i}(B)$.`, [
      r`La réunion des $A_i$ est l'univers, donc $B$ est la réunion des événements $A_i \cap B$.`, r`Ces événements sont deux à deux incompatibles, car les $A_i$ le sont.`, r`La probabilité d'une telle réunion est donc une somme : $P(B) = \sum P(A_i \cap B)$.`, r`Enfin, on remplace chaque terme de cette somme par $P(A_i \cap B) = P(A_i)P_{A_i}(B)$, ce qui donne la formule.`
    ], 'Les deux propriétés d\'un système complet servent chacune une fois : la réunion est l\'univers, et les événements sont incompatibles.'),
    () => preuve('indépendance et événement contraire', r`Soit $A$ et $B$ deux événements indépendants. On veut démontrer que $A$ et $\bar B$ sont indépendants.`, [
      r`$A$ est la réunion des événements incompatibles $A \cap B$ et $A \cap \bar B$.`, r`Donc $P(A) = P(A \cap B) + P(A \cap \bar B)$, soit $P(A \cap \bar B) = P(A) - P(A \cap B)$.`, r`Par hypothèse d'indépendance, cette dernière égalité devient $P(A \cap \bar B) = P(A) - P(A)P(B)$.`, r`On met $P(A)$ en facteur : $P(A \cap \bar B) = P(A)(1 - P(B))$.`, r`On reconnaît $P(\bar B)$ dans le second facteur : $P(A \cap \bar B) = P(A)P(\bar B)$.`
    ], 'En appliquant deux fois ce résultat, on obtient aussi l\'indépendance des deux événements contraires.'),
    () => preuve('formule de Bayes', r`Soit $A$ et $B$ deux événements, avec $0 < P(A) < 1$ et $P(B) > 0$. On veut exprimer $P_B(A)$ à l'aide de $P(A)$, $P_A(B)$ et $P_{\bar A}(B)$.`, [
      r`Par définition, $P_B(A) = \frac{P(A \cap B)}{P(B)}$.`, r`On transforme d'abord le numérateur de ce quotient : $P(A \cap B) = P(A)P_A(B)$.`, r`Pour le dénominateur, $A$ et $\bar A$ forment un système complet d'événements : $P(B) = P(A \cap B) + P(\bar A \cap B)$.`, r`On applique à ces deux termes la même formule qu'au numérateur : $P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$.`, r`En remplaçant, on obtient $P_B(A) = \frac{P(A)P_A(B)}{P(A)P_A(B) + P(\bar A)P_{\bar A}(B)}$.`
    ], 'La formule de Bayes n\'est pas à apprendre seule : c\'est la définition, puis la formule des probabilités totales.'),
    () => preuve('la probabilité conditionnelle est une probabilité', r`Soit $A$ un événement avec $P(A) > 0$. On veut démontrer que $P_A$ est une probabilité (cas d'un univers fini).`, [
      r`Pour tout événement $B$, $A \cap B$ est inclus dans $A$ : donc $0 \le P(A \cap B) \le P(A)$.`, r`En divisant cet encadrement par $P(A) > 0$, on obtient $0 \le P_A(B) \le 1$.`, r`Ensuite, pour l'univers : $P_A(\Omega) = \frac{P(A \cap \Omega)}{P(A)} = \frac{P(A)}{P(A)} = 1$.`, r`Enfin, soit $B$ et $C$ incompatibles. Alors $A \cap B$ et $A \cap C$ le sont aussi, et $A \cap (B \cup C)$ est leur réunion.`, r`Donc $P(A \cap (B \cup C)) = P(A \cap B) + P(A \cap C)$, et on divise par $P(A)$ : $P_A(B \cup C) = P_A(B) + P_A(C)$.`
    ], 'Toutes les formules valables pour une probabilité s\'appliquent donc à $P_A$, par exemple celle de l\'événement contraire.')
  ])();

  // ===================================================================== capes-14 : statistiques
  const som = (l) => l.reduce((a, b) => a + b, 0), moy = (l) => som(l) / l.length, varc = (l) => som(l.map((x) => x * x)) / l.length - moy(l) ** 2;
  const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');

  const stBoite = () => {
    const a = rnd(0, 5), v = [a]; for (let i = 0; i < 4; i++) v.push(v[i] + rnd(1, 5)); const X = (x) => 20 + (x - a + 1) * 260 / (v[4] - a + 2), g = [];
    for (let x = a; x <= v[4]; x++) g.push(L(X(x), 74, X(x), 80, { c: INK }) + (v[4] - a > 11 && (x - a) % 2 ? '' : T(X(x), 95, String(x))));
    const [q, val, s] = pick([['l\'écart interquartile', v[3] - v[1], r`L'écart interquartile est $Q_3 - Q_1 = ${v[3]} - ${v[1]} = ${v[3] - v[1]}$ : c'est la longueur de la boîte.`], ['l\'étendue', v[4] - v[0], r`L'étendue est la différence entre la plus grande et la plus petite valeur : $${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`], ['la médiane', v[2], r`La médiane est repérée par le trait à l'intérieur de la boîte : $${v[2]}$.`]]);
    return exo({
      title: 'Lecture d\'un diagramme en boîte', skill: 'Lire des indicateurs de position et de dispersion',
      statement: r`Voici le diagramme en boîte d'une série statistique.${svg(300, 104, `Diagramme en boîte. Minimum ${v[0]}, premier quartile ${v[1]}, médiane ${v[2]}, troisième quartile ${v[3]}, maximum ${v[4]}.`, L(14, 74, 290, 74, { c: INK }) + g.join('') + L(X(v[0]), 40, X(v[1]), 40, { c: BLUE }) + L(X(v[3]), 40, X(v[4]), 40, { c: BLUE }) + poly([[X(v[1]), 24], [X(v[3]), 24], [X(v[3]), 56], [X(v[1]), 56], [X(v[1]), 24]], BLUE) + L(X(v[2]), 24, X(v[2]), 56, { c: RED }) + L(X(v[0]), 32, X(v[0]), 48, { c: BLUE }) + L(X(v[4]), 32, X(v[4]), 48, { c: BLUE }))}**Donner ${q} de cette série.**`,
      answer: String(val), placeholder: 'Un entier', hint1: r`La boîte va du premier au troisième quartile.`, hint2: r`Les extrémités des segments sont le minimum et le maximum ; le trait intérieur est la médiane.`,
      solution: r`On lit : minimum $${v[0]}$, $Q_1 = ${v[1]}$, médiane $${v[2]}$, $Q_3 = ${v[3]}$, maximum $${v[4]}$.

${s}`
    });
  };

  const stBatons = () => {
    const x0 = rnd(0, 4), n = Array.from({ length: 5 }, () => rnd(1, 7)), N = som(n), S = som(n.map((k, i) => k * (x0 + i))), m = S / N;
    if (!Number.isInteger(m * 20) || new Set(n).size < 3) return stBatons();
    const P = plan(0, 6, 0, 8, 26);
    return exo({
      title: 'Moyenne lue sur un diagramme en bâtons', skill: 'Pondérer les valeurs par leurs effectifs',
      statement: r`Le diagramme donne l'effectif de chaque valeur d'une série.${svg(210, 262, `Diagramme en bâtons. ${n.map((k, i) => `Valeur ${x0 + i} : effectif ${k}`).join(', ')}.`, Array.from({ length: 8 }, (_, k) => L(34, 230 - 28 * k, 200, 230 - 28 * k, { c: k ? '#cbd5e1' : INK, w: 1 }) + T(20, 235 - 28 * k, String(k))).join('') + n.map((k, i) => L(56 + 32 * i, 230, 56 + 32 * i, 230 - 28 * k, { c: BLUE, w: 6 }) + T(56 + 32 * i, 249, String(x0 + i))).join(''))}**Calculer la moyenne de cette série.**`,
      answer: vir(m), placeholder: 'Un nombre', hint1: r`L'effectif total est la somme des hauteurs des bâtons.`, hint2: r`$\bar x = \frac{1}{N}\sum n_ix_i$, où $n_i$ est l'effectif de la valeur $x_i$.`,
      solution: r`Effectif total : $${n.join(' + ')} = ${N}$.

Somme des valeurs : $${n.map((k, i) => `${k} \\times ${x0 + i}`).join(' + ')} = ${S}$.

$\bar x = \frac{${S}}{${N}} = ${nb(m)}$. La moyenne des cinq valeurs sans les effectifs, $${x0 + 2}$, serait fausse${m === x0 + 2 ? ' en général, même si elle donne ici le même nombre' : ''}.`
    });
  };

  const stResidu = () => {
    const a = pick([-2, -1.5, -0.5, 0.5, 1.5, 2, 2.5]), b = rnd(1, 20), x = 2 * rnd(1, 8), e = rnd(-4, 4, [0]), p = a * x + b, y = p + e;
    if (y < 0) return stResidu();
    return exo({
      title: 'Résidu d\'un ajustement', skill: 'Comparer une valeur observée et une valeur prévue',
      statement: r`Une série double est ajustée par la droite d'équation $y = ${lin([[1, `${a < 0 ? '-' : ''}${nb(Math.abs(a))}x`.replace(/^(-?)1x/, '$1x')], [b, '']])}$. Un point du nuage est $M(${x} ; ${nb(y)})$.

**Calculer le résidu en ce point : valeur observée moins valeur prévue.**`,
      answer: vir(e), placeholder: 'Un nombre', hint1: r`Calculer d'abord l'ordonnée du point de la droite d'abscisse $${x}$.`, hint2: r`Résidu : $e = y - (ax + b)$. Il est positif si le point est au-dessus de la droite.`,
      solution: r`Valeur prévue : $${nb(a)} \times ${x} + ${b} = ${nb(p)}$.

Résidu : $${nb(y)} - ${par(p)} = ${nb(e)}$. Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite.

La méthode des moindres carrés choisit la droite pour laquelle la somme des **carrés** des résidus est minimale.`
    });
  };

  const stKonig = () => {
    const n = pick([5, 10, 20, 25, 50]), m = rnd(-6, 14, [0]), s = rnd(1, 7), S = n * (s * s + m * m);
    return exo({
      title: 'Somme des carrés retrouvée', skill: 'Utiliser la formule de König-Huygens',
      statement: r`Une série de $${n}$ valeurs a pour moyenne $${m}$ et pour écart type $${s}$.

**Calculer la somme des carrés de ses valeurs.**`,
      answer: String(S), placeholder: 'Un entier', hint1: r`L'écart type est la racine carrée de la variance.`, hint2: r`$V = \frac{1}{n}\sum x_i^2 - \bar x^2$.`,
      solution: r`La variance est $V = ${s}^2 = ${s * s}$.

$V = \frac{1}{n}\sum x_i^2 - \bar x^2$, donc $\sum x_i^2 = n(V + \bar x^2) = ${n} \times (${s * s} + ${m * m}) = ${nb(S)}$.

La somme des carrés n'est pas le carré de la somme, qui vaut $(${n} \times ${par(m)})^2 = ${nb((n * m) ** 2)}$.`
    });
  };

  const stCorrection = () => {
    const n = pick([8, 10, 16, 20, 25]), m = rnd(8, 15), d = n * pick([-1, 1, -0.5, 0.5]), x = rnd(3, 18), y = x + d;
    if (!Number.isInteger(d) || y < 1) return stCorrection();
    return exo({
      title: 'Moyenne après une correction', skill: 'Raisonner sur la somme des valeurs',
      statement: r`La moyenne de $${n}$ mesures est $${m}$. On s'aperçoit qu'une mesure a été notée $${x}$ au lieu de $${y}$.

**Quelle est la moyenne corrigée ?**`,
      answer: vir(m + d / n), placeholder: 'Un nombre', hint1: r`De combien la somme des mesures change-t-elle ?`, hint2: r`La somme des valeurs est $n\bar x$. Une variation de la somme est divisée par $n$ dans la moyenne.`,
      solution: r`La somme des mesures était $${n} \times ${m} = ${n * m}$. La somme corrigée est $${n * m} - ${x} + ${y} = ${n * m + d}$.

La moyenne corrigée est $\frac{${n * m + d}}{${n}} = ${nb(m + d / n)}$.

La médiane, elle, ne changerait pas si les deux valeurs $${x}$ et $${y}$ étaient du même côté.`
    });
  };

  const stEleve = () => {
    const f = () => { let n, p, a, b; do { [n, p] = [rnd(2, 6) * 5, rnd(2, 6) * 5]; [a, b] = [rnd(6, 16), rnd(6, 16)]; } while (n === p || a === b || !Number.isInteger((n * a + p * b) / (n + p) * 10)); return [n, a, p, b]; }, [A, B, C] = [f(), f(), f()], e = ([, a, , b]) => (a + b) / 2, v = ([n, a, p, b]) => (n * a + p * b) / (n + p);
    const t = ([n, a, p, b]) => r`une classe de $${n}$ élèves a $${a}$ de moyenne, une autre de $${p}$ élèves a $${b}$`;
    return prevoir({
      titre: 'moyenne de deux groupes', contexte: 'Un élève calcule la moyenne de l\'ensemble des élèves de deux classes. Voici deux de ses réponses.', copies: [A, B].map((x) => r`${t(x)} : il répond $${nb(e(x))}$`),
      demande: r`Que répondrait-il si ${t(C)} ?`, answer: vir(e(C)), placeholder: 'Un nombre', indice: 'Vérifier s\'il tient compte des effectifs.',
      regle: 'Il calcule la moyenne des deux moyennes, sans tenir compte des effectifs.', calcul: r`$\frac{${C[1]} + ${C[3]}}{2} = ${nb(e(C))}$.`, juste: r`$\frac{${C[0]} \times ${C[1]} + ${C[2]} \times ${C[3]}}{${C[0] + C[2]}} = ${nb(v(C))}$.`,
      aide: 'Lui faire calculer la somme de toutes les notes, puis diviser par le nombre d\'élèves. Un cas extrême aide : une classe de 1 élève et une classe de 30.'
    });
  };

  const stCritique = (juste) => {
    let l; do l = Array.from({ length: 4 }, () => rnd(1, 12)); while (!Number.isInteger(moy(l)) || new Set(l).size < 3 || !Number.isInteger(varc(l) * 2) || moy(l) < 2);
    const m = moy(l), S2 = som(l.map((x) => x * x)), V = varc(l), bad = juste === true ? pick([2, 3]) : rnd(1, 4);
    if (bad === 1 && (som(l) % 3 || som(l) / 3 === m)) return stCritique(juste);
    if (V === 1 || S2 / 4 === m * m || bad === 4 && Number.isInteger(Math.sqrt(V))) return stCritique(juste);
    const m1 = bad === 1 ? som(l) / 3 : m, q = bad === 2 ? som(l) ** 2 : S2, V1 = q / 4 - (bad === 3 ? m : m1 * m1);
    return critique({
      titre: 'variance d\'une série', enonce: r`Calculer la moyenne, la variance et l'écart type de la série $${l.join(' ; ')}$.`,
      etapes: [r`Moyenne : $\bar x = \frac{${plus(l)}}{${bad === 1 ? 3 : 4}} = ${nb(m1)}$.`, bad === 2 ? r`Moyenne des carrés : $\frac{(${plus(l)})^2}{4} = \frac{${q}}{4} = ${nb(q / 4)}$.` : r`Moyenne des carrés : $\frac{${l.map((x) => x + '^2').join(' + ')}}{4} = \frac{${q}}{4} = ${nb(q / 4)}$.`,
        bad === 3 ? r`Variance : $V = ${nb(q / 4)} - ${m} = ${nb(V1)}$.` : r`Variance : $V = ${nb(q / 4)} - ${nb(m1)}^2 = ${nb(V1)}$.`, bad === 4 ? r`Écart type : $\sigma = \frac{V}{2} = ${nb(V1 / 2)}$.` : V1 < 0 ? r`Écart type : $\sigma = \sqrt{V}$, impossible à calculer ici.` : r`Écart type : $\sigma = \sqrt{V} = \sqrt{${nb(V1)}}$.`],
      fausse: bad, pourquoi: [r`La série a $4$ valeurs${new Set(l).size < 4 ? ', en comptant les valeurs répétées' : ''} : il faut diviser par $4$.`, r`Il faut la somme des **carrés**, $${l.map((x) => x + '^2').join(' + ')} = ${S2}$, et non le carré de la somme.`, r`On soustrait le **carré** de la moyenne, $${m}^2 = ${m * m}$, et non la moyenne.`, r`L'écart type est la **racine carrée** de la variance.`][bad - 1],
      correction: r`$\bar x = ${m}$, la moyenne des carrés est $\frac{${S2}}{4} = ${nb(S2 / 4)}$, donc $V = ${nb(S2 / 4)} - ${m * m} = ${nb(V)}$ et $\sigma = \sqrt{${nb(V)}}$.`,
      indice: 'Contrôler la variance avec sa définition : la moyenne des carrés des écarts à la moyenne.', indice2: r`$V = \frac{1}{n}\sum x_i^2 - \bar x^2$ et $\sigma = \sqrt{V}$.`,
      juste: juste === true ? { demande: '**Quelle est la variance de cette série ?**', answer: vir(V), placeholder: 'Un nombre' } : null
    });
  };
  const stRectifier = () => stCritique(true);

  const stReunionVar = () => {
    const [n, p] = pick([[10, 10], [20, 20], [10, 30], [30, 10], [20, 30], [15, 15], [10, 40]]), a = rnd(2, 14), d = pick([2, 4, 6, 10]), b = a + d, v = rnd(1, 9), w = rnd(1, 9), N = n + p, M = (n * a + p * b) / N, V = (n * v + p * w) / N + n * p * d * d / (N * N);
    if (!Number.isInteger(M) || !Number.isInteger(V * 100)) return stReunionVar();
    return exo({
      title: 'Variance de deux groupes réunis', skill: 'Combiner variances et moyennes',
      statement: r`Un premier groupe de $${n}$ valeurs a pour moyenne $${a}$ et pour variance $${v}$. Un second groupe de $${p}$ valeurs a pour moyenne $${b}$ et pour variance $${w}$.

**Calculer la variance de l'ensemble des $${N}$ valeurs.**`,
      answer: vir(V), placeholder: 'Un nombre', hint1: r`Calculer d'abord la somme des carrés dans chaque groupe.`, hint2: r`$\sum x_i^2 = n(V + \bar x^2)$ dans chaque groupe. Appliquer ensuite la formule de König-Huygens à l'ensemble.`,
      solution: r`Moyenne de l'ensemble : $\frac{${n} \times ${a} + ${p} \times ${b}}{${N}} = ${M}$.

Sommes des carrés : $${n} \times (${v} + ${a}^2) = ${n * (v + a * a)}$ et $${p} \times (${w} + ${b}^2) = ${p * (w + b * b)}$.

Variance : $\frac{${n * (v + a * a) + p * (w + b * b)}}{${N}} - ${M}^2 = ${nb(+(V + M * M).toFixed(4))} - ${M * M} = ${nb(+V.toFixed(4))}$.

Elle dépasse la moyenne pondérée des deux variances, $${nb(+((n * v + p * w) / N).toFixed(4))}$ : l'écart entre les deux moyennes ajoute de la dispersion.`
    });
  };

  const stPointMoyen = () => {
    const a = rnd(-3, 4, [0]), mx = rnd(2, 8), b = rnd(-6, 12), n = 5, my = a * mx + b, known = Array.from({ length: 4 }, () => my + rnd(-4, 4)), y5 = 5 * my - som(known);
    if (known.includes(y5)) return stPointMoyen();
    return exo({
      title: 'Valeur manquante et droite d\'ajustement', skill: 'Utiliser le point moyen',
      statement: r`Pour une série double de $5$ points, la droite des moindres carrés de $y$ en $x$ a pour équation $y = ${lin([[a, 'x'], [b, '']])}$. La moyenne des $x_i$ est $${mx}$. Quatre des ordonnées sont $${known.join(' ; ')}$ ; la cinquième a été effacée.

**Quelle est l'ordonnée effacée ?**`,
      answer: String(y5), placeholder: 'Un entier', hint1: r`Par quel point la droite des moindres carrés passe-t-elle toujours ?`, hint2: r`Elle passe par le point moyen $G(\bar x ; \bar y)$, ce qui donne $\bar y$.`,
      solution: r`La droite des moindres carrés passe par le point moyen : $\bar y = ${a} \times ${mx}${b ? ` ${pm(b)}` : ''} = ${my}$.

La somme des cinq ordonnées est $5 \times ${par(my)} = ${5 * my}$. Les quatre ordonnées connues ont pour somme $${som(known)}$.

L'ordonnée effacée est $${5 * my} - ${par(som(known))} = ${y5}$.`
    });
  };

  const stMinimise = () => {
    let l; do l = Array.from({ length: 4 }, () => rnd(-4, 12)); while (!Number.isInteger(moy(l)) || new Set(l).size < 3);
    const m = moy(l), S = som(l.map((x) => (x - m) ** 2));
    return exo({
      title: 'Minimum d\'une somme de carrés', skill: 'Caractériser la moyenne par un minimum',
      statement: r`Pour un réel $t$, on pose $f(t) = ${l.map((x) => (x ? `(${lin([[1, 't'], [-x, '']])})^2` : 't^2')).join(' + ')}$.

**Quelle est la valeur minimale de $f$ sur $\mathbb{R}$ ?**`,
      answer: String(S), placeholder: 'Un entier', hint1: r`$f(t)$ est la somme des carrés des écarts entre $t$ et quatre valeurs. Lesquelles ?`, hint2: r`$\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + n(\bar x - t)^2$ : le minimum est atteint en $t = \bar x$.`,
      solution: r`$f(t) = \sum (x_i - t)^2$ avec la série $${l.join(' ; ')}$, de moyenne $\bar x = ${m}$.

$f(t) = \sum (x_i - \bar x)^2 + 4(\bar x - t)^2$ : le minimum est atteint pour $t = ${m}$ seulement.

Il vaut $${l.filter((x) => x !== m).map((x) => (x < 0 || x - m < 0 ? `(${x - m})^2` : `${x - m}^2`)).join(' + ')} = ${S}$, soit $4$ fois la variance de la série.`
    });
  };

  const stDeuxValeurs = () => {
    const k = [rnd(1, 12), rnd(1, 12)], x = rnd(0, 12), y = x + rnd(1, 8), l = [...k, x, y], m = moy(l), V = varc(l);
    if (!Number.isInteger(m) || !Number.isInteger(V * 2)) return stDeuxValeurs();
    const S = x + y, Q = x * x + y * y;
    return exo({
      title: 'Deux valeurs retrouvées avec la variance', skill: 'Résoudre un système somme et produit',
      statement: r`Une série de quatre valeurs a pour moyenne $${m}$ et pour variance $${nb(V)}$. Deux des valeurs sont $${k[0]}$ et $${k[1]}$. On note $x$ et $y$ les deux autres, avec $x < y$.

**Donner le couple $(x ; y)$.**`,
      answer: rep([x, y]), placeholder: '(x ; y)', hint1: r`Traduire la moyenne et la variance par deux équations.`, hint2: r`On obtient $x + y$ et $x^2 + y^2$, puis $xy = \frac{(x + y)^2 - (x^2 + y^2)}{2}$.`,
      solution: r`Moyenne : $${k[0]} + ${k[1]} + x + y = 4 \times ${m} = ${4 * m}$, donc $x + y = ${S}$.

Variance : $\sum x_i^2 = 4 \times (${nb(V)} + ${m}^2) = ${4 * (V + m * m)}$, donc $x^2 + y^2 = ${4 * (V + m * m)} - ${k[0] ** 2} - ${k[1] ** 2} = ${Q}$.

$xy = \frac{${S}^2 - ${Q}}{2} = ${x * y}$ : $x$ et $y$ sont les solutions de $${lin([[1, 't^2'], [-S, 't'], [x * y, '']])} = 0$.

Comme $x < y$, le couple est $${cpl([x, y])}$.`
    });
  };

  const stManque = () => manque([
    { s: r`On réunit deux séries, de moyennes $\bar x$ et $\bar y$.`, c: r`La moyenne de la série réunie est $\frac{\bar x + \bar y}{2}$.`, h: ['Les deux séries ont le même effectif.', 'Les deux séries ont la même étendue.', 'Les deux séries ont la même variance.', 'Les deux séries n\'ont aucune valeur commune.'],
      f: [
        r`L'étendue ne dit pas combien il y a de valeurs : la série la plus nombreuse pèse davantage dans la moyenne réunie.`,
        r`La variance mesure la dispersion, pas le poids de chaque série. Testez avec $0 ; 2$ et $10 ; 12 ; 10 ; 12$, de même variance.`,
        r`Des valeurs toutes différentes n'équilibrent pas les séries : testez $1$ et $4 ; 5 ; 6$, dont la moyenne réunie est $4$.`
      ], p: r`La moyenne réunie est $\frac{n\bar x + p\bar y}{n + p}$. Elle est égale à la demi-somme si $n = p$, ou si les deux moyennes sont égales.` },
    { s: r`$(x_i ; y_i)$ est une série double de $n$ points, avec $n \ge 2$.`, c: r`La droite des moindres carrés de $y$ en $x$ existe et a pour pente $a = \frac{\mathrm{cov}(x, y)}{V(x)}$.`, h: [r`Les $x_i$ ne sont pas tous égaux.`, r`Les $y_i$ ne sont pas tous égaux.`, r`Les $x_i$ sont tous positifs.`, r`Les points sont presque alignés.`],
      f: [
        r`Si les $y_i$ sont tous égaux, la droite existe quand même : elle est horizontale. Par quel nombre divise-t-on dans la formule ?`,
        r`Des $x_i$ positifs peuvent être tous égaux : les points sont alors sur une droite verticale.`,
        r`L'alignement rend l'ajustement bon, mais la formule a un sens sans cela. Et des points alignés verticalement posent problème.`
      ], p: r`Il faut $V(x) \neq 0$ pour diviser. Si les $y_i$ sont tous égaux, la droite existe et elle est horizontale. Le calcul est possible même si les points ne sont pas alignés, mais l'ajustement est alors mauvais.` },
    { s: r`On remplace la plus grande valeur d'une série de $n$ valeurs distinctes par une valeur encore plus grande.`, c: r`La médiane ne change pas.`, h: [r`$n \ge 3$`, r`La moyenne est positive.`, r`$n \le 2$`, r`La nouvelle valeur est entière.`],
      f: [
        r`Le signe de la moyenne n'intervient pas dans la médiane, qui ne dépend que du rang des valeurs.`,
        r`Pour $n = 1$ ou $n = 2$, la plus grande valeur sert à calculer la médiane, qui augmente donc.`,
        r`Que la valeur soit entière ou non, seul compte son rang : la plus grande valeur intervient-elle dans la médiane ?`
      ], p: r`Pour $n \ge 3$, la plus grande valeur n'intervient pas dans la médiane. Pour $n = 1$ ou $n = 2$, elle intervient, et la médiane augmente.` },
    { s: r`$z_i = ax_i + b$ pour tout $i$.`, c: r`Les séries $(x_i)$ et $(z_i)$ ont le même écart type, non nul.`, h: [r`$|a| = 1$ et les $x_i$ ne sont pas tous égaux.`, r`$b = 0$ et les $x_i$ ne sont pas tous égaux.`, r`$a = 1$ et $b = 0$`, r`$a > 0$ et $b > 0$`],
      f: [
        r`$b$ n'a aucun effet sur l'écart type : avec $b = 0$ et $a = 2$, il est doublé.`,
        r`Les deux séries sont alors identiques, mais leur écart type peut être nul. La condition est aussi plus forte que nécessaire.`,
        r`Avec $a = 2$ et $b = 1$, l'écart type est doublé. Quel effet ont séparément $a$ et $b$ ?`
      ], p: r`$\sigma(z) = |a|\sigma(x)$ : la constante $b$ ne change pas la dispersion. Avec seulement $a = 1$ et $b = 0$, l'écart type peut encore être nul.` }
  ], 'Écrire la formule générale, puis chercher à quelle condition elle donne la conclusion.', 'Tester avec deux ou trois valeurs simples.');

  const stRefuter = () => {
    const F = [
      { a: 'Deux séries qui ont la même moyenne et la même étendue ont le même écart type.', o: [r`$0 ; 5 ; 5 ; 10$ et $0 ; 0 ; 10 ; 10$`, r`$0 ; 5 ; 5 ; 10$ et $10 ; 5 ; 0 ; 5$`, r`$0 ; 2 ; 4$ et $0 ; 5 ; 10$`, r`$0 ; 2 ; 8 ; 10$ et $0 ; 0 ; 10 ; 10$`.replace('0 ; 2 ; 8 ; 10$ et $0 ; 0 ; 10 ; 10', '1 ; 3 ; 5$ et $3 ; 5 ; 7')],
      f: [
        r`La seconde série contient les mêmes valeurs dans un autre ordre : l'écart type est le même.`,
        r`Les moyennes sont $2$ et $5$, les étendues $4$ et $10$ : l'hypothèse n'est pas vérifiée.`,
        r`Les moyennes sont $3$ et $5$ : l'hypothèse n'est pas vérifiée.`
      ], p: r`Les deux séries ont pour moyenne $5$ et pour étendue $10$. Leurs variances sont $12{,}5$ et $25$. Dans les autres propositions, les séries sont les mêmes à l'ordre près, ou bien la moyenne diffère.` },
      { a: 'La moyenne d\'une série est toujours supérieure ou égale à sa médiane.', o: [r`$0 ; 9 ; 10$`, r`$1 ; 2 ; 3$`, r`$1 ; 2 ; 12$`, r`$4 ; 4 ; 4$`],
      f: [
        r`La moyenne et la médiane valent $2$ toutes les deux : l'affirmation est vérifiée.`,
        r`La moyenne vaut $5$ et la médiane $2$ : l'affirmation est vérifiée. Dans quel sens faut-il placer la valeur extrême ?`,
        r`La moyenne et la médiane valent $4$ toutes les deux : l'affirmation est vérifiée.`
      ], p: r`La médiane est $9$ et la moyenne $\frac{19}{3} \approx 6{,}3$. Une valeur très petite fait baisser la moyenne, pas la médiane.` },
      { a: 'Dans toute série, au moins la moitié des valeurs sont supérieures ou égales à la moyenne.', o: [r`$1 ; 1 ; 1 ; 9$`, r`$1 ; 2 ; 3 ; 4$`, r`$0 ; 8 ; 8 ; 8$`, r`$5 ; 5 ; 5 ; 5$`],
      f: [
        r`La moyenne est $2{,}5$, et deux valeurs sur quatre la dépassent : l'affirmation est vérifiée.`,
        r`La moyenne est $6$, et trois valeurs sur quatre la dépassent : l'affirmation est vérifiée.`,
        r`Toutes les valeurs sont égales à la moyenne : l'affirmation est vérifiée.`
      ], p: r`La moyenne est $3$ et une seule valeur sur quatre l'atteint. La propriété est vraie pour la **médiane**.` },
      { a: 'Si la covariance de x et y est nulle, il n\'y a aucun lien entre x et y.', o: [r`Les points $(-1 ; 1)$, $(0 ; 0)$ et $(1 ; 1)$`, r`Les points $(-1 ; -1)$, $(0 ; 0)$ et $(1 ; 1)$`, r`Les points $(-1 ; 2)$, $(0 ; 0)$ et $(1 ; -2)$`, r`Les points $(0 ; 0)$, $(1 ; 1)$ et $(2 ; 4)$`],
      f: [
        r`Ces points sont alignés et la covariance vaut $\frac{2}{3}$ : l'hypothèse n'est pas vérifiée.`,
        r`Ces points sont alignés sur une droite descendante, et la covariance est négative : l'hypothèse n'est pas vérifiée.`,
        r`Ces points sont sur la parabole $y = x^2$, mais la covariance vaut $\frac{4}{3}$ : l'hypothèse n'est pas vérifiée.`
      ], p: r`Ces points vérifient $y = x^2$, et pourtant $\mathrm{cov}(x, y) = 0$. La covariance ne mesure qu'un lien **affine**. Pour les trois autres séries, elle n'est pas nulle.` }
    ];
    return refuter(F, 'Calculer les indicateurs de chaque proposition : les séries sont courtes.', 'L\'exemple doit vérifier l\'hypothèse, puis contredire la conclusion.');
  };

  const stJuger = (n) => juger({
    titre: 'Statistiques : juger des affirmations', sujet: r`$(x_i)$ et $(y_i)$ sont deux séries de même effectif $n \ge 2$, d'écarts types non nuls.`, indice: 'Tester avec deux ou trois valeurs.', indice2: r`$V(ax + b) = a^2V(x)$ ; $r = \frac{\mathrm{cov}(x, y)}{\sigma_x\sigma_y}$ est compris entre $-1$ et $1$.`
  }, [
    [r`La somme des écarts à la moyenne, $\sum (x_i - \bar x)$, est nulle.`, r`$\sum x_i - n\bar x = 0$.`],
    [r`Ajouter $5$ à toutes les valeurs ne change pas l'écart type.`, r`Les écarts à la moyenne sont inchangés.`],
    [r`Si $r = 1$, tous les points du nuage sont sur une même droite de pente positive.`, r`C'est le cas d'égalité de l'inégalité de Cauchy-Schwarz.`],
    [r`La droite des moindres carrés passe par le point moyen.`, r`$b = \bar y - a\bar x$.`],
    [r`Si l'on multiplie toutes les valeurs par $3$, la variance est multipliée par $9$.`, r`$V(ax) = a^2V(x)$.`],
    [r`Le coefficient de corrélation ne change pas si $x$ est exprimé en centimètres au lieu de mètres.`, r`La covariance et $\sigma_x$ sont multipliés par le même nombre positif.`]
  ], [
    [r`Si $r = 0{,}95$, alors les variations de $x$ sont la cause de celles de $y$.`, r`Une corrélation ne prouve pas une causalité : un troisième facteur peut agir sur les deux.`],
    [r`Si $r = 0{,}1$, il n'existe aucun lien entre $x$ et $y$.`, r`Il n'y a pas de lien **affine** marqué. Un autre lien est possible, par exemple $y = x^2$ sur des valeurs symétriques.`],
    [r`La variance d'une série est toujours inférieure à son étendue.`, r`Faux pour $0 ; 10$ : la variance est $25$ et l'étendue $10$.`],
    [r`La moyenne d'une série est toujours une des valeurs de la série.`, r`Faux pour $0 ; 1$ : la moyenne est $0{,}5$.`],
    [r`La droite de régression de $y$ en $x$ est la même que celle de $x$ en $y$.`, r`Elles minimisent des écarts différents, verticaux ou horizontaux. Elles sont confondues seulement si $|r| = 1$.`],
    [r`Multiplier toutes les valeurs par $-2$ multiplie l'écart type par $-2$.`, r`$\sigma(ax) = |a|\sigma(x)$ : un écart type n'est jamais négatif.`]
  ], n);

  const stOrdre = () => pick([
    () => preuve('formule de König-Huygens', r`On veut démontrer que $\frac{1}{n}\sum (x_i - \bar x)^2 = \frac{1}{n}\sum x_i^2 - \bar x^2$.`, [
      r`On développe chaque carré : $(x_i - \bar x)^2 = x_i^2 - 2\bar xx_i + \bar x^2$.`, r`On additionne ces égalités pour $i$ de $1$ à $n$ : $\sum (x_i - \bar x)^2 = \sum x_i^2 - 2\bar x\sum x_i + n\bar x^2$.`, r`On remplace $\sum x_i$ par $n\bar x$ dans cette somme : $\sum (x_i - \bar x)^2 = \sum x_i^2 - 2n\bar x^2 + n\bar x^2$.`, r`On réduit : $\sum (x_i - \bar x)^2 = \sum x_i^2 - n\bar x^2$.`, r`On divise par $n$ pour obtenir la formule.`
    ], r`$\bar x$ ne dépend pas de $i$ : on peut le sortir de la somme.`),
    () => preuve('la moyenne minimise la somme des carrés', r`On veut démontrer que $t \mapsto \sum (x_i - t)^2$ est minimale en $t = \bar x$, et seulement là.`, [
      r`On fait apparaître la moyenne : $x_i - t = (x_i - \bar x) + (\bar x - t)$.`, r`On élève au carré et on additionne : $\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + 2(\bar x - t)\sum (x_i - \bar x) + n(\bar x - t)^2$.`, r`Dans cette expression, le terme du milieu est nul, car $\sum (x_i - \bar x) = n\bar x - n\bar x = 0$.`, r`Il reste $\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + n(\bar x - t)^2$.`, r`Seul le dernier terme dépend de $t$. Il est positif, et nul si et seulement si $t = \bar x$ : le minimum est atteint en $\bar x$ uniquement.`
    ], 'On aurait aussi pu étudier le trinôme en $t$. Cette preuve donne en plus la valeur du minimum.'),
    () => preuve('covariance bornée par les écarts types', r`On suppose $V(x) \neq 0$. On veut démontrer que $\mathrm{cov}(x, y)^2 \le V(x)V(y)$.`, [
      r`Pour tout réel $t$, on considère la variance de la série $tx + y$ : $V(tx + y) = t^2V(x) + 2t\,\mathrm{cov}(x, y) + V(y)$.`, r`Une variance est positive : ce trinôme en $t$ est donc positif ou nul pour tout réel $t$.`, r`Son coefficient dominant $V(x)$ est non nul, et il ne change pas de signe : son discriminant est négatif ou nul.`, r`On écrit cette condition : $4\,\mathrm{cov}(x, y)^2 - 4V(x)V(y) \le 0$.`, r`On divise par $4$ et on obtient $\mathrm{cov}(x, y)^2 \le V(x)V(y)$.`
    ], r`C'est l'inégalité de Cauchy-Schwarz. Elle prouve que le coefficient de corrélation est compris entre $-1$ et $1$.`)
  ])();

  // ===================================================================== capes-15 : dénombrement
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1)), bino = (n, k) => { if (k < 0 || k > n) return 0; let r1 = 1; for (let i = 1; i <= k; i++) r1 = r1 * (n - k + i) / i; return Math.round(r1); }, bn = (n, k) => r`\binom{${n}}{${k}}`;

  const dnRectangles = () => {
    const a = rnd(2, 6), b = rnd(2, 5), u = 34, w = a * u + 20, h = b * u + 20, A = bino(a + 1, 2), B = bino(b + 1, 2);
    return exo({
      title: 'Rectangles dans un quadrillage', skill: 'Compter en choisissant des droites',
      statement: r`Voici un quadrillage.${svg(w, h, `Quadrillage de ${a} carreaux de large sur ${b} carreaux de haut.`, Array.from({ length: a + 1 }, (_, i) => L(10 + i * u, 10, 10 + i * u, 10 + b * u, { c: INK })).join('') + Array.from({ length: b + 1 }, (_, i) => L(10, 10 + i * u, 10 + a * u, 10 + i * u, { c: INK })).join(''))}**Combien de rectangles, de toutes tailles, peut-on dessiner en suivant les lignes de ce quadrillage ?**

*Un carré est un rectangle.*`,
      answer: String(A * B), placeholder: 'Un entier', hint1: r`Par quelles droites un rectangle est-il délimité ?`, hint2: r`Un rectangle est déterminé par deux droites verticales et deux droites horizontales. L'ordre du choix ne compte pas.`,
      solution: r`Il y a $${a + 1}$ droites verticales et $${b + 1}$ droites horizontales.

Un rectangle correspond à une paire de verticales **et** à une paire d'horizontales, et chaque choix donne un seul rectangle : $${bn(a + 1, 2)} \times ${bn(b + 1, 2)} = ${A} \times ${B} = ${A * B}$.

Le principe multiplicatif s'applique, car les deux choix sont indépendants l'un de l'autre.`
    });
  };

  const dnPascal = () => {
    const n = rnd(7, 15), k = rnd(2, n - 3), v = Math.random() < 0.5, [K, N] = v ? [k + 1, n + 1] : [k, n + 1];
    const a = bino(n, k), b = bino(n, k + 1);
    return v ? exo({
      title: 'Relation de Pascal', skill: 'Reconnaître la relation de Pascal',
      statement: r`On donne $${bn(n, k)} = ${nb(a)}$ et $${bn(n, k + 1)} = ${nb(b)}$.

**En déduire $${bn(N, K)}$.**`,
      answer: String(a + b), placeholder: 'Un entier', hint1: r`Placer les trois coefficients dans le triangle de Pascal.`, hint2: r`$\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$.`,
      solution: r`Relation de Pascal : $${bn(n, k)} + ${bn(n, k + 1)} = ${bn(N, K)}$.

Donc $${bn(N, K)} = ${nb(a)} + ${nb(b)} = ${nb(a + b)}$.

Interprétation : parmi les parties à $${K}$ éléments d'un ensemble de $${N}$ éléments, on sépare celles qui contiennent un élément fixé et les autres.`
    }) : exo({
      title: 'Différence de deux coefficients binomiaux', skill: 'Reconnaître la relation de Pascal',
      statement: r`On donne $${bn(n + 1, k + 1)} = ${nb(a + b)}$ et $${bn(n, k)} = ${nb(a)}$.

**En déduire $${bn(n, k + 1)}$.**`,
      answer: String(b), placeholder: 'Un entier', hint1: r`Placer les trois coefficients dans le triangle de Pascal.`, hint2: r`$\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$ : isoler le coefficient cherché.`,
      solution: r`Relation de Pascal : $${bn(n, k)} + ${bn(n, k + 1)} = ${bn(n + 1, k + 1)}$.

Donc $${bn(n, k + 1)} = ${nb(a + b)} - ${nb(a)} = ${nb(b)}$.`
    });
  };

  const dnModele = () => {
    const n = rnd(6, 12), k = rnd(2, 3), [t, v, e, s] = pick([
      [`Un concours réunit $${n}$ candidats. On en désigne $${k}$ pour former un jury, sans rôle particulier.`, bino(n, k), bn(n, k), r`Le jury est un ensemble : l'ordre ne compte pas et il n'y a pas de répétition. C'est une combinaison.`],
      [`Un concours réunit $${n}$ candidats. On attribue ${k === 2 ? 'un premier et un deuxième prix' : 'un premier, un deuxième et un troisième prix'}, à des candidats différents.`, fact(n) / fact(n - k), Array.from({ length: k }, (_, i) => n - i).join(r` \times `), r`Les prix sont différents, donc l'ordre compte, et un candidat a au plus un prix. C'est un arrangement.`],
      [`On répartit $${k}$ prix différents entre $${n}$ candidats ; un même candidat peut en recevoir plusieurs.`, n ** k, `${n}^${k}`, r`Pour chacun des prix, il y a $${n}$ choix, sans contrainte. C'est un $${k}$-uplet.`]
    ]);
    return exo({
      title: 'Choix du bon modèle', skill: 'Distinguer les trois modèles de dénombrement',
      statement: r`${t}

**Combien y a-t-il de possibilités ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Deux questions : l'ordre compte-t-il ? Une répétition est-elle possible ?`, hint2: r`Ordre et répétition : $n^k$. Ordre sans répétition : $n(n - 1) \cdots (n - k + 1)$. Sans ordre ni répétition : $\binom{n}{k}$.`,
      solution: r`${s}

Le nombre de possibilités est $${e} = ${nb(v)}$.`
    });
  };

  const dnVoisins = () => {
    const n = rnd(4, 7), non = Math.random() < 0.5, e = 2 * fact(n - 1), v = non ? fact(n) - e : e;
    return exo({
      title: non ? 'File où deux personnes sont séparées' : 'File où deux personnes sont voisines', skill: 'Regrouper des éléments',
      statement: r`Léa, Marc et $${n - 2}$ autres personnes se placent en file.

**Dans combien de files Léa et Marc ${non ? 'ne sont-ils pas' : 'sont-ils'} l'un juste derrière l'autre ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: non ? 'Compter d\'abord les files où ils sont voisins.' : 'Considérer Léa et Marc comme un seul bloc.', hint2: r`Avec le bloc, il y a $${n - 1}$ objets à ordonner. Le bloc a deux ordres possibles.`,
      solution: r`On regroupe Léa et Marc en un bloc : il reste $${n - 1}$ objets à ordonner, soit $${n - 1}! = ${fact(n - 1)}$ façons. Dans le bloc, il y a $2$ ordres.

Ils sont voisins dans $2 \times ${fact(n - 1)} = ${e}$ files.${non ? r`

Au total, il y a $${n}! = ${nb(fact(n))}$ files. Ils sont donc séparés dans $${nb(fact(n))} - ${e} = ${nb(v)}$ files.` : ''}`
    });
  };

  const dnPoignees = () => {
    const [q, f, dem, eq, rac] = pick([
      [(n) => r`Lors d'une réunion, chaque participant serre une fois la main de chacun des autres. On compte $${n * (n - 1) / 2}$ poignées de main.`, 1, 'Combien y a-t-il de participants ?', (n) => r`\frac{n(n - 1)}{2} = ${n * (n - 1) / 2}`, (n) => r`$n(n - 1) = ${n * (n - 1)} = ${n} \times ${n - 1}$`],
      [(n) => r`Un polygone convexe a $${n * (n - 3) / 2}$ diagonales.`, 1, 'Combien a-t-il de sommets ?', (n) => r`\frac{n(n - 3)}{2} = ${n * (n - 3) / 2}`, (n) => r`$n(n - 3) = ${n * (n - 3)} = ${n} \times ${n - 3}$`],
      [(n) => r`Dans un tournoi, chaque équipe reçoit une fois chacune des autres. On joue $${n * (n - 1)}$ matchs.`, 1, 'Combien y a-t-il d\'équipes ?', (n) => r`n(n - 1) = ${n * (n - 1)}`, (n) => r`$n(n - 1) = ${n} \times ${n - 1}$`]
    ]), n = rnd(6, 20);
    return exo({
      title: 'Nombre retrouvé à partir de paires', skill: 'Résoudre un problème inverse de dénombrement',
      statement: r`${q(n)}

**${dem}**`,
      answer: String(n), placeholder: 'Un entier', hint1: r`Noter $n$ le nombre cherché et compter en fonction de $n$.`, hint2: r`Le nombre de paires d'éléments parmi $n$ est $\binom{n}{2} = \frac{n(n - 1)}{2}$ ; celui des couples ordonnés est $n(n - 1)$.`,
      solution: r`${/polygone/.test(q(n)) ? r`Chaque sommet est relié par une diagonale aux $n - 3$ sommets non voisins, et chaque diagonale est ainsi comptée deux fois.` : /tournoi/.test(q(n)) ? r`Un match est un couple ordonné : l'équipe qui reçoit et l'équipe reçue.` : r`Une poignée de main correspond à une paire de participants.`}

On résout $${eq(n)}$. On a ${rac(n)}, et cette expression augmente avec $n$ : la seule solution entière positive est $n = ${n}$.`
    });
  };

  const dnEleve = () => {
    const f = () => { const n = rnd(5, 11), k = rnd(2, 3); return [n, k]; }, L = []; while (L.length < 3) { const x = f(); if (!L.some((y) => y[0] === x[0])) L.push(x); }
    L[0][1] = 2; L[1][1] = 3; const e = ([n, k]) => fact(n) / fact(n - k), [A, B, C] = L;
    return prevoir({
      titre: 'nombre de groupes', contexte: 'Un élève cherche combien de groupes on peut former avec des élèves d\'une classe. Voici deux de ses réponses.', copies: [A, B].map((x) => r`un groupe de $${x[1]}$ élèves parmi $${x[0]}$ : il répond $${nb(e(x))}$`),
      demande: r`Que répondrait-il pour un groupe de $${C[1]}$ élèves parmi $${C[0]}$ ?`, answer: String(e(C)), placeholder: 'Un entier', indice: r`Décomposer $${A[0]} \times ${A[0] - 1}$, puis se demander combien de fois chaque groupe a été compté.`,
      regle: r`Il multiplie les nombres de choix successifs, $${A[0]} \times ${A[0] - 1}$ pour la première réponse. Il compte des listes ordonnées, et non des groupes.`, calcul: r`$${Array.from({ length: C[1] }, (_, i) => C[0] - i).join(r` \times `)} = ${nb(e(C))}$.`,
      juste: r`Chaque groupe est compté $${C[1]}! = ${fact(C[1])}$ fois. Il y a $${bn(...C)} = \frac{${nb(e(C))}}{${fact(C[1])}} = ${bino(...C)}$ groupes.`, aide: r`Lui faire écrire tous les groupes de $2$ élèves parmi $4$ : il en trouve $6$, et non $12$. Il voit que $AB$ et $BA$ sont le même groupe.`
    });
  };

  const dnCritique = (juste) => {
    const f = rnd(3, 6), h = rnd(4, 7), k = 3, N = f + h, T0 = bino(N, k), H = bino(h, k), v = T0 - H, x1 = f * bino(h, 2), x2 = bino(f, 2) * h, x3 = bino(f, 3), q = bino(N - 1, 2);
    const tot = r`Il y a $${bn(N, k)} = ${T0}$ comités de $${k}$ personnes au total.`, sans = r`Le contraire de « au moins une femme » est « aucune femme » : il y a $${bn(h, k)} = ${H}$ comités de ce type.`;
    const une = r`Comités avec exactement une femme : $${f} \times ${bn(h, 2)} = ${x1}$.`, deux = r`Comités avec exactement deux femmes : $${bn(f, 2)} \times ${h} = ${x2}$.`, trois = r`Comités avec trois femmes : $${bn(f, 3)} = ${x3}$.`;
    const somme = (a, b, c) => r`On additionne les trois cas : il y a donc $${a} + ${b} + ${c} = ${nb(a + b + c)}$ comités.`, moins = (a, b) => r`Il y a donc $${nb(a)} - ${b} = ${nb(a - b)}$ comités.`, L = N * (N - 1) * (N - 2), B = H + x1;
    /** Rang de la première étape fausse, puis erreurs possibles : [étapes, raison] */
    const bad = rnd(1, 3), [etapes, pourquoi] = pick([[
      () => [[r`On compte les listes ordonnées de $${k}$ personnes : il y a donc $${N} \times ${N - 1} \times ${N - 2} = ${nb(L)}$ comités au total.`, sans, moins(L, H)],
        r`Un comité est un ensemble : l'ordre ne compte pas. Chaque comité est compté $${k}! = 6$ fois dans les listes ordonnées. Il y en a $${bn(N, k)} = ${T0}$.`],
      () => [[r`Comités avec exactement une femme : on choisit cette femme, puis deux autres personnes, soit $${f} \times ${bn(N - 1, 2)} = ${f * q}$.`, deux, trois, somme(f * q, x2, x3)],
        r`Pour avoir **exactement** une femme, les deux autres personnes sont des hommes : il y a $${bn(h, 2)}$ choix, et non $${bn(N - 1, 2)}$.`]
    ], [
      () => [[r`On choisit d'abord une femme, ce qui assure la condition : $${f}$ possibilités.`, r`On complète avec deux personnes quelconques parmi les $${N - 1}$ restantes : $${bn(N - 1, 2)} = ${q}$ possibilités. Chaque comité est obtenu une seule fois.`, r`Il y a donc $${f} \times ${q} = ${f * q}$ comités.`],
        r`Un comité qui contient deux femmes $F_1$ et $F_2$ est compté deux fois : une fois avec $F_1$ choisie d'abord, une fois avec $F_2$. Avec trois femmes, il est compté trois fois.`],
      () => [[tot, r`Le contraire de « au moins une femme » est « au plus une femme ». Il y a $${H} + ${f} \times ${bino(h, 2)} = ${B}$ comités de ce type.`, moins(T0, B)],
        r`Le contraire de « au moins une » est « **aucune** ». Ici, on a retiré aussi les comités qui ont exactement une femme.`],
      () => [[une, r`Comités avec exactement deux femmes : $${f} \times ${f - 1} \times ${h} = ${f * (f - 1) * h}$.`, trois, somme(x1, 2 * x2, x3)],
        r`Les deux femmes ne sont pas ordonnées : choisir $F_1$ puis $F_2$, ou $F_2$ puis $F_1$, donne le même comité. Il y a $${bn(f, 2)} = ${bino(f, 2)}$ paires, et non $${f * (f - 1)}$.`]
    ], [
      () => [[une, deux, r`« Au moins une femme » veut dire une ou deux femmes : il y a donc $${x1} + ${x2} = ${x1 + x2}$ comités.`],
        r`« Au moins une » veut dire une, deux **ou trois** : on a oublié ${x3 === 1 ? 'le comité formé' : r`les $${bn(f, 3)} = ${x3}$ comités formés`} seulement de femmes.`],
      () => [[tot, sans, r`Les autres comités ont une femme et deux hommes : il y en a donc $${f} \times ${bn(h, 2)} = ${x1}$.`],
        r`Les comités qui ont au moins une femme peuvent aussi en avoir deux ou trois. Il suffisait de soustraire les deux nombres précédents.`],
      () => [[une, deux, r`Comités avec trois femmes : $${f} \times ${f - 1} \times ${f - 2} = ${6 * x3}$.`, somme(x1, x2, 6 * x3)],
        r`Les trois femmes ne sont pas ordonnées : chaque comité est compté $3! = 6$ fois. Il y en a $${bn(f, 3)} = ${x3}$.`]
    ]][bad - 1])();
    return critique({
      titre: 'comité avec au moins une femme', enonce: r`Un groupe compte $${f}$ femmes et $${h}$ hommes. Combien de comités de $${k}$ personnes contiennent au moins une femme ?`, etapes, fausse: bad, pourquoi,
      correction: r`Il y a $${bn(N, k)} = ${T0}$ comités au total, dont $${bn(h, k)} = ${H}$ sans aucune femme. Il y a donc $${T0} - ${H} = ${v}$ comités avec au moins une femme.`,
      indice: r`À chaque étape : l'ordre compte-t-il ? Un même comité est-il compté plusieurs fois ? Un cas est-il oublié ?`, indice2: r`Prendre des comités particuliers (une, deux ou trois femmes) et regarder combien de fois chaque étape les compte.`,
      juste: juste === true ? { demande: '**Quel est le bon nombre de comités ?**', answer: String(v), placeholder: 'Un entier' } : null
    });
  };
  const dnRectifier = () => dnCritique(true);

  const dnCrible = () => {
    const [a, b] = pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [4, 6], [6, 9], [5, 7], [4, 10], [6, 10]]), N = 10 * rnd(5, 30), g = pgcd(a, b), m = a * b / g, A = Math.floor(N / a), B = Math.floor(N / b), C = Math.floor(N / m), non = Math.random() < 0.5, u = A + B - C;
    return exo({
      title: 'Multiples de deux nombres', skill: 'Appliquer la formule du cardinal d\'une réunion',
      statement: r`**Combien d'entiers de $1$ à $${N}$ ${non ? r`ne sont divisibles ni par $${a}$ ni par $${b}$` : r`sont divisibles par $${a}$ ou par $${b}$`} ?**

*Le « ou » est inclusif.*`.replace(non ? '\n\n*Le « ou » est inclusif.*' : '\u0000', ''),
      answer: String(non ? N - u : u), placeholder: 'Un entier', hint1: r`Compter les multiples de $${a}$, puis ceux de $${b}$. Lesquels sont comptés deux fois ?`, hint2: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B) - \mathrm{card}(A \cap B)$. Les multiples communs sont les multiples du **ppcm**.`,
      solution: r`Multiples de $${a}$ : $${A}$. Multiples de $${b}$ : $${B}$. Multiples communs, c'est-à-dire multiples de $${a} \vee ${b} = ${m}$ : $${C}$.

Réunion : $${A} + ${B} - ${C} = ${u}$.${non ? r`

Le complémentaire contient $${N} - ${u} = ${N - u}$ entiers.` : ''}${g > 1 ? r`

Le ppcm n'est pas le produit $${a * b}$, car $${a}$ et $${b}$ ne sont pas premiers entre eux.` : ''}`
    });
  };

  const dnSurjections = () => {
    const n = rnd(4, 9), p = pick([2, 3]); if (p === 3 && n > 7) return dnSurjections();
    const v = p === 2 ? 2 ** n - 2 : 3 ** n - 3 * 2 ** n + 3;
    return exo({
      title: 'Répartition sans groupe vide', skill: 'Retirer les cas interdits',
      statement: r`On répartit $${n}$ élèves dans ${p === 2 ? 'deux' : 'trois'} ateliers différents. Chaque élève va dans un seul atelier, et **aucun atelier ne doit être vide**.

**Combien y a-t-il de répartitions ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Compter d'abord toutes les répartitions, sans la condition sur les ateliers vides.`, hint2: p === 2 ? r`Il y a $2^{${n}}$ répartitions en tout. Dans lesquelles un atelier est-il vide ?` : r`Il y a $3^{${n}}$ répartitions en tout. Pour les cas interdits, distinguer « exactement un atelier vide » et « exactement deux ateliers vides ».`,
      solution: p === 2 ? r`Chaque élève a $2$ choix : $2^{${n}} = ${2 ** n}$ répartitions.

Un atelier est vide quand tous les élèves sont dans l'autre : $2$ répartitions.

Il en reste $${2 ** n} - 2 = ${v}$.` : r`Chaque élève a $3$ choix : $3^{${n}} = ${nb(3 ** n)}$ répartitions.

• Exactement deux ateliers vides : tous les élèves sont dans le même atelier, $3$ répartitions.

• Exactement un atelier vide : $3$ façons de choisir cet atelier, puis $2^{${n}} - 2 = ${2 ** n - 2}$ façons de remplir les deux autres, soit $${3 * (2 ** n - 2)}$.

Il reste $${nb(3 ** n)} - 3 - ${3 * (2 ** n - 2)} = ${nb(v)}$ répartitions. Ce sont les surjections de l'ensemble des élèves dans celui des ateliers.`
    });
  };

  const dnSolutions = () => {
    const n = rnd(5, 14), k = pick([3, 4]), str = Math.random() < 0.5, v = str ? bino(n - 1, k - 1) : bino(n + k - 1, k - 1), X = Array.from({ length: k }, (_, i) => `x_{${i + 1}}`);
    return exo({
      title: 'Nombre de façons d\'écrire une somme', skill: 'Coder un problème par des barres de séparation',
      statement: r`**Combien l'équation $${X.join(' + ')} = ${n}$ a-t-elle de solutions $(${X.join(' ; ')})$ formées d'entiers ${str ? 'strictement positifs' : 'positifs ou nuls'} ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Représenter $${n}$ par $${n}$ points alignés, et la séparation entre les $${k}$ termes par $${k - 1}$ barres.`, hint2: str ? r`Aucun terme n'est nul : on place au plus une barre dans chacun des $${n - 1}$ intervalles entre deux points.` : r`Les barres peuvent se suivre : on choisit la position des $${k - 1}$ barres parmi $${n + k - 1}$ symboles.`,
      solution: r`On code une solution par $${n}$ points et $${k - 1}$ barres : le nombre de points entre deux barres donne chaque terme. Ce codage est une bijection.

${str ? r`Les termes sont non nuls : les barres sont dans des intervalles différents, parmi $${n - 1}$. Il y a $${bn(n - 1, k - 1)} = ${v}$ solutions.` : r`Les termes peuvent être nuls : on choisit les places des barres parmi $${n} + ${k - 1} = ${n + k - 1}$ symboles. Il y a $${bn(n + k - 1, k - 1)} = ${v}$ solutions.`}`
    });
  };

  const dnSomme = () => {
    const n = rnd(5, 10), [e, v, s] = pick([
      [r`\sum_{k=0}^{${n}} k${bn(n, 'k')}`, n * 2 ** (n - 1), r`Pour $k \ge 1$, $k${bn(n, 'k')} = ${n}${bn(n - 1, 'k - 1')}$. Donc la somme vaut $${n}\sum_{k=1}^{${n}} ${bn(n - 1, 'k - 1')} = ${n} \times 2^{${n - 1}} = ${nb(n * 2 ** (n - 1))}$.

Interprétation : on compte les parties d'un ensemble de $${n}$ éléments avec un élément distingué.`],
      [r`\sum_{k=0}^{${n}} 2^k${bn(n, 'k')}`, 3 ** n, r`C'est la formule du binôme de Newton avec $a = 2$ et $b = 1$ : la somme vaut $(2 + 1)^{${n}} = 3^{${n}} = ${nb(3 ** n)}$.

Interprétation : on classe chaque élément dans l'une de trois catégories.`],
      [r`\sum_{k=0}^{${n}} ${bn(n, 'k')}^2`, bino(2 * n, n), r`$${bn(n, 'k')}^2 = ${bn(n, 'k')}${bn(n, `${n} - k`)}$. On compte ainsi les façons de choisir $${n}$ personnes parmi $${n}$ femmes et $${n}$ hommes, selon le nombre $k$ de femmes.

La somme vaut donc $${bn(2 * n, n)} = ${nb(bino(2 * n, n))}$.`]
    ]);
    return exo({
      title: 'Somme de coefficients binomiaux', skill: 'Utiliser une interprétation ou la formule du binôme',
      statement: r`**Calculer $${e}$.**`, answer: String(v), placeholder: 'Un entier', hint1: r`Chercher une situation de dénombrement, ou reconnaître un développement du binôme.`,
      hint2: r`Outils possibles : $k\binom{n}{k} = n\binom{n - 1}{k - 1}$ ; $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$ ; $\binom{n}{k} = \binom{n}{n - k}$.`, solution: s
    });
  };

  const dnSepares = () => {
    const n = rnd(7, 14), k = rnd(2, 4); if (n - k + 1 < k + 1) return dnSepares();
    return exo({
      title: 'Sièges non voisins', skill: 'Transformer un problème par une bijection',
      statement: r`Une rangée compte $${n}$ sièges. On choisit $${k}$ sièges, sans que deux sièges choisis soient côte à côte.

**Combien y a-t-il de choix possibles ?**`,
      answer: String(bino(n - k + 1, k)), placeholder: 'Un entier', hint1: r`Partir des $${n - k}$ sièges **non** choisis, placés en ligne.`, hint2: r`Entre ces sièges et aux deux bouts, il y a $${n - k + 1}$ emplacements. Chacun reçoit au plus un siège choisi.`,
      solution: r`On aligne les $${n - k}$ sièges non choisis. Ils laissent $${n - k + 1}$ emplacements : entre deux sièges, et aux deux bouts.

Deux sièges choisis ne sont pas voisins si et seulement si chaque emplacement en reçoit au plus un. Il suffit de choisir $${k}$ emplacements parmi $${n - k + 1}$.

Il y a $${bn(n - k + 1, k)} = ${bino(n - k + 1, k)}$ choix.`
    });
  };

  const dnManque = () => manque([
    { s: r`$A$ et $B$ sont deux ensembles finis non vides.`, c: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B)$.`, h: [r`$A \cap B = \emptyset$`, r`$A \neq B$`, r`$A$ n'est pas inclus dans $B$.`, r`$\mathrm{card}(A) = \mathrm{card}(B)$`],
      f: [
        r`$\{1 ; 2\}$ et $\{2 ; 3\}$ sont différents, mais leur réunion a $3$ éléments : $2$ serait compté deux fois.`,
        r`$\{1 ; 2\}$ n'est pas inclus dans $\{2 ; 3\}$, mais leur réunion a $3$ éléments, et non $4$.`,
        r`$\{1 ; 2\}$ et $\{2 ; 3\}$ ont le même cardinal, mais leur réunion a $3$ éléments, et non $4$.`
      ], p: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B) - \mathrm{card}(A \cap B)$. Avec $A = \{1 ; 2\}$ et $B = \{2 ; 3\}$, les trois autres conditions sont vérifiées, et la réunion a $3$ éléments.` },
    { s: r`$E$ et $F$ sont deux ensembles finis et $f : E \to F$ est injective.`, c: r`$f$ est bijective.`, h: [r`$\mathrm{card}(E) = \mathrm{card}(F)$`, r`$\mathrm{card}(E) \le \mathrm{card}(F)$`, r`$E$ est inclus dans $F$.`, r`$f$ est croissante.`],
      f: [
        r`C'est déjà une conséquence de l'injectivité : cela n'apporte rien. Combien d'éléments l'image de $f$ a-t-elle ?`,
        r`L'inclusion laisse la place à des éléments de $F$ sans antécédent : prenez $E = \{1\}$ et $F = \{1 ; 2\}$.`,
        r`La croissance ne garantit pas que tout élément de $F$ est atteint. Comparez le nombre d'éléments de l'image et celui de $F$.`
      ], p: r`L'image de $f$ a $\mathrm{card}(E)$ éléments : c'est $F$ tout entier si et seulement si les deux cardinaux sont égaux. $\mathrm{card}(E) \le \mathrm{card}(F)$ est une conséquence de l'injectivité, elle n'apporte rien.` },
    { s: r`$n$ et $k$ sont deux entiers tels que $1 \le k \le n$. On range $k$ boules dans $n$ boîtes numérotées, avec au plus une boule par boîte.`, c: r`Il y a $\binom{n}{k}$ rangements.`, h: [r`Les boules sont indiscernables.`, r`Les boules sont numérotées.`, r`$k < n$`, r`Les boîtes sont toutes de même taille.`],
      f: [
        r`Avec des boules numérotées, échanger deux boules donne un autre rangement : on en compte $k!$ fois plus.`,
        r`La formule vaut aussi pour $k = n$. La question est de savoir si échanger deux boules change le rangement.`,
        r`La taille des boîtes ne change pas le nombre de rangements. Que se passe-t-il si l'on échange deux boules ?`
      ], p: r`Un rangement est alors déterminé par l'ensemble des $k$ boîtes occupées. Avec des boules numérotées, on obtient $n(n - 1) \cdots (n - k + 1)$ rangements.` },
    { s: r`Une expérience a un nombre fini d'issues, et $A$ est un événement.`, c: r`$P(A) = \frac{\mathrm{card}(A)}{\mathrm{card}(\Omega)}$.`, h: ['Les issues sont équiprobables.', 'Les issues sont incompatibles.', r`$A$ est non vide.`, 'L\'expérience peut être répétée.'],
      f: [
        r`Les issues d'une expérience sont toujours incompatibles deux à deux : cela n'apporte rien.`,
        r`Avec la somme de deux dés, « obtenir $2$ » n'est pas vide, mais sa probabilité n'est pas $\frac{1}{11}$.`,
        r`Pouvoir répéter l'expérience permet d'observer des fréquences, mais ne donne pas la même probabilité à chaque issue.`
      ], p: r`Compter ne donne une probabilité que si toutes les issues ont la même. Pour la somme de deux dés, les valeurs $2$ à $12$ ne sont pas équiprobables.` }
  ], 'Chercher un petit exemple où la conclusion est fausse.', 'Se demander ce qui serait compté deux fois, ou oublié.');

  const dnRefuter = () => refuter([
    { a: 'Pour tous entiers n et k avec 0 ≤ k ≤ n, le nombre de parties à k éléments augmente avec k.', o: [r`$n = 4$ : $k = 2$ et $k = 3$`, r`$n = 5$ : $k = 1$ et $k = 2$`, r`$n = 7$ : $k = 2$ et $k = 3$`, r`$n = 6$ : $k = 2$ et $k = 3$`],
      f: [
        r`$\binom{5}{1} = 5$ et $\binom{5}{2} = 10$ : le nombre augmente, l'affirmation est vérifiée.`,
        r`$\binom{7}{2} = 21$ et $\binom{7}{3} = 35$ : le nombre augmente, l'affirmation est vérifiée.`,
        r`$\binom{6}{2} = 15$ et $\binom{6}{3} = 20$ : le nombre augmente, l'affirmation est vérifiée. Que se passe-t-il après le milieu de la ligne ?`
      ], p: r`$\binom{4}{2} = 6$ et $\binom{4}{3} = 4$. Les coefficients d'une ligne augmentent jusqu'au milieu, puis diminuent, par symétrie.` },
    { a: 'Si n divise le nombre de parties à k éléments d\'un ensemble à n éléments, alors n et k sont premiers entre eux.', o: [r`$n = 10$ et $k = 4$`, r`$n = 6$ et $k = 2$`, r`$n = 6$ et $k = 3$`, r`$n = 7$ et $k = 3$`],
      f: [
        r`$\binom{6}{2} = 15$ n'est pas divisible par $6$ : l'hypothèse n'est pas vérifiée.`,
        r`$\binom{6}{3} = 20$ n'est pas divisible par $6$ : l'hypothèse n'est pas vérifiée.`,
        r`$7$ divise $\binom{7}{3} = 35$, et $7$ et $3$ sont premiers entre eux : l'affirmation est vérifiée.`
      ], p: r`$\binom{10}{4} = 210$ est divisible par $10$, et pourtant $10$ et $4$ ne sont pas premiers entre eux. $\binom{6}{2} = 15$ et $\binom{6}{3} = 20$ ne sont pas divisibles par $6$ : l'hypothèse n'est pas vérifiée. $7$ et $3$ sont premiers entre eux.` },
    { a: 'Dans un ensemble à n éléments, il y a autant de listes de k éléments distincts que de parties à k éléments.', o: [r`$n = 3$ et $k = 2$`, r`$n = 3$ et $k = 1$`, r`$n = 8$ et $k = 1$`, r`$n = 5$ et $k = 1$`],
      f: [
        r`Pour $k = 1$, il y a $3$ listes et $3$ parties : les deux nombres sont égaux.`,
        r`Pour $k = 1$, il y a $8$ listes et $8$ parties : les deux nombres sont égaux.`,
        r`Pour $k = 1$, il y a $5$ listes et $5$ parties : l'affirmation est vérifiée.`
      ], p: r`Il y a $3 \times 2 = 6$ listes et $\binom{3}{2} = 3$ parties. Il y a $k!$ fois plus de listes que de parties : l'égalité est vraie pour $k = 1$.` },
    { a: 'Pour tout entier n, le nombre de parties d\'un ensemble à n éléments est supérieur à n².', o: [r`$n = 3$`, r`$n = 5$`, r`$n = 0$`, r`$n = 10$`],
      f: [
        r`$2^5 = 32$ est supérieur à $5^2 = 25$ : l'affirmation est vérifiée.`,
        r`$2^0 = 1$ est supérieur à $0^2 = 0$ : l'affirmation est vérifiée.`,
        r`$2^{10} = 1\,024$ est supérieur à $10^2 = 100$ : l'affirmation est vérifiée.`
      ], p: r`$2^3 = 8 < 9 = 3^2$. Pour $n = 5$, $32 > 25$ ; pour $n = 0$, $1 > 0$ ; pour $n = 10$, $1024 > 100$.` }
  ], 'Calculer les deux nombres pour chaque proposition.', r`$\binom{n}{k} = \frac{n!}{k!(n - k)!}$.`);

  const dnJuger = (n) => juger({
    titre: 'Dénombrement : juger des affirmations', sujet: r`$E$ est un ensemble fini à $n$ éléments, avec $n \ge 3$.`, indice: r`Tester avec $n = 3$ ou $n = 4$, en écrivant la liste.`, indice2: r`Formules : $2^n$ parties, $\binom{n}{k}$ parties à $k$ éléments, $n!$ permutations, $n^k$ listes de $k$ éléments.`
  }, [
    [r`$E$ a autant de parties à $2$ éléments que de parties à $n - 2$ éléments.`, r`Le passage au complémentaire est une bijection.`],
    [r`Une application injective de $E$ dans $E$ est bijective.`, r`Vrai, car $E$ est fini : l'image a $n$ éléments.`],
    [r`$\binom{n}{0} + \binom{n}{1} + \ldots + \binom{n}{n} = 2^n$.`, r`On compte toutes les parties de $E$ selon leur nombre d'éléments.`],
    [r`Il y a $n^2$ couples $(x ; y)$ d'éléments de $E$, en comptant ceux où $x = y$.`, r`Il y a $n$ choix pour $x$ et $n$ choix pour $y$.`],
    [r`$E$ a autant de parties de cardinal pair que de parties de cardinal impair.`, r`La formule du binôme donne $\sum (-1)^k\binom{n}{k} = (1 - 1)^n = 0$.`],
    [r`Si $n = 13$, deux éléments de $E$ au moins ont le même mois de naissance, quand $E$ est un groupe de personnes.`, r`Principe des tiroirs : $13$ personnes et $12$ mois.`]
  ], [
    [r`$E$ a $2n$ parties.`, r`Il y en a $2^n$ : chaque élément est pris ou non.`],
    [r`Il y a $n^2$ parties à $2$ éléments dans $E$.`, r`Il y en a $\binom{n}{2} = \frac{n(n - 1)}{2}$ : l'ordre ne compte pas et les deux éléments sont distincts.`],
    [r`L'ensemble vide n'est pas une partie de $E$.`, r`$\emptyset$ est inclus dans tout ensemble : il compte parmi les $2^n$ parties.`],
    [r`Pour toutes parties $A$ et $B$ de $E$, $\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B)$.`, r`Il faut retirer $\mathrm{card}(A \cap B)$.`],
    [r`$(a + b)^n = a^n + b^n$ pour tous réels $a$ et $b$.`, r`Il manque les termes $\binom{n}{k}a^kb^{n - k}$ pour $1 \le k \le n - 1$.`],
    [r`Le nombre de listes de $2$ éléments distincts de $E$ est $\binom{n}{2}$.`, r`C'est $n(n - 1)$, deux fois plus : dans une liste, l'ordre compte.`]
  ], n);

  const dnOrdre = () => pick([
    () => preuve('relation de Pascal', r`Soit $1 \le k \le n - 1$. On veut démontrer, sans calcul de factorielles, que $\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$.`, [
      r`Soit $E$ un ensemble à $n$ éléments. On fixe un élément $a$ de $E$.`, r`On sépare les parties à $k$ éléments de $E$ en deux familles : celles qui contiennent $a$ et celles qui ne le contiennent pas.`, r`Pour la première famille, il reste $k - 1$ éléments à choisir parmi les $n - 1$ autres que $a$ : il y a $\binom{n - 1}{k - 1}$ parties.`, r`Pour la seconde, on choisit les $k$ éléments parmi ces mêmes $n - 1$ éléments : il y a $\binom{n - 1}{k}$ parties.`, r`Les deux familles sont disjointes et recouvrent tout : on additionne les deux résultats et on obtient $\binom{n}{k}$.`
    ], 'Compter le même ensemble de deux façons donne une égalité, sans aucun calcul.'),
    () => preuve('formule des combinaisons', r`Soit $E$ un ensemble à $n$ éléments et $1 \le k \le n$. On note $\binom{n}{k}$ le nombre de parties à $k$ éléments de $E$. On veut démontrer que $\binom{n}{k} = \frac{n!}{k!(n - k)!}$.`, [
      r`On compte de deux façons les listes de $k$ éléments **distincts** de $E$. En choisissant les termes l'un après l'autre, on trouve $n(n - 1) \cdots (n - k + 1)$ listes.`, r`Ce produit s'écrit aussi $\frac{n!}{(n - k)!}$.`, r`Autre façon de compter les mêmes listes : on choisit d'abord l'ensemble des $k$ éléments, puis leur ordre.`, r`Cette seconde méthode donne $\binom{n}{k} \times k!$ listes.`, r`Les deux résultats sont égaux : $\binom{n}{k} \times k! = \frac{n!}{(n - k)!}$. On divise par $k!$ pour conclure.`
    ], r`Le facteur $k!$ corrige l'ordre : chaque partie correspond à $k!$ listes.`),
    () => preuve('nombre de parties, par récurrence', r`On veut démontrer par récurrence que tout ensemble à $n$ éléments a $2^n$ parties.`, [
      r`Initialisation : pour $n = 0$, l'ensemble vide a une seule partie, lui-même, et $2^0 = 1$.`, r`Hérédité : on suppose le résultat vrai pour un entier $n$. Soit $E$ un ensemble à $n + 1$ éléments ; on fixe $a \in E$.`, r`Les parties de $E$ qui ne contiennent pas cet élément $a$ sont les parties de $E \setminus \{a\}$ : par hypothèse de récurrence, il y en a $2^n$.`, r`Les parties qui contiennent $a$ s'obtiennent en ajoutant $a$ à chacune des précédentes : il y en a aussi $2^n$.`, r`Au total, $E$ a $2^n + 2^n = 2^{n + 1}$ parties : l'hérédité est démontrée.`, r`Par récurrence, le résultat est vrai pour tout entier naturel $n$.`
    ], r`Une preuve directe existe : une partie correspond à une suite de $n$ réponses « pris » ou « non pris ».`),
    () => preuve('formule du binôme, hérédité', r`On suppose que $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$. On veut en déduire la formule au rang $n + 1$.`, [
      r`On écrit $(a + b)^{n + 1} = (a + b)(a + b)^n = a\sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k} + b\sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$.`, r`On fait entrer $a$ et $b$ dans ces deux sommes : on obtient $\sum_{k=0}^{n} \binom{n}{k}a^{k + 1}b^{n - k}$ et $\sum_{k=0}^{n} \binom{n}{k}a^kb^{n + 1 - k}$.`, r`Dans la première, on décale l'indice pour retrouver $a^k$ : elle devient $\sum_{k=1}^{n + 1} \binom{n}{k - 1}a^kb^{n + 1 - k}$.`, r`Les deux sommes ont maintenant les mêmes puissances : pour $1 \le k \le n$, le coefficient de $a^kb^{n + 1 - k}$ est $\binom{n}{k - 1} + \binom{n}{k}$.`, r`La relation de Pascal remplace ce coefficient par $\binom{n + 1}{k}$. Les termes extrêmes, $a^{n + 1}$ et $b^{n + 1}$, ont bien le coefficient $1$ : la formule est vraie au rang $n + 1$.`
    ], 'Le décalage d\'indice sert à regrouper les termes de même puissance : c\'est l\'étape à soigner.')
  ])();

  // ===================================================================== capes-oral2 : épreuve d'entretien (seulement ce que disent les fiches)
  const etapesDe = (titre, competence, sujet, etapes, retenir, indice) => G._orderQuestion({ titre, competence, sujet, etapes, retenir, indice });
  /** Réponse de candidat dont une phrase contredit une règle : { cas, ph: phrases, faux: rang de la phrase, p: raison, juste } */
  const phraseFausse = (titre, b) => exo({
    title: titre, skill: 'Repérer ce qui contredit une règle',
    statement: `**Situation.** ${b.cas}\n\n**Réponse d'un candidat.**\n\n${b.ph.map((t, i) => `**Phrase ${i + 1}.** ${t}`).join('\n\n')}\n\nUne seule de ces phrases est contraire à une règle donnée dans la fiche. **Laquelle ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(b.faux), acceptedAnswers: [`phrase ${b.faux}`], placeholder: 'Numéro de la phrase',
    hint1: 'Pour chaque phrase, se demander : est-ce le rôle du professeur, et est-ce que la règle le permet ?', hint2: 'Points à vérifier : neutralité, secret, enquête, règle négociée, élève humilié, famille prévenue à tort.',
    solution: `C'est la **phrase ${b.faux}**. ${b.p}\n\n**Ce que l'on peut dire à la place.** ${b.juste}\n\nD'autres formulations sont possibles : le jury regarde le respect de la règle et la justesse du geste.`
  });

  const orLaicite = (n) => juger({
    titre: 'Laïcité et neutralité : juger des affirmations', competence: 'Énoncer une règle avec précision', sujet: 'Les affirmations portent sur l\'enseignement public.', indice: 'Se demander d\'abord de qui l\'on parle : un agent public, un élève ou un parent.',
    indice2: 'La neutralité s\'impose à l\'État et à ses agents. La liberté de conscience appartient à tous.'
  }, [
    ['La loi de 1905 garantit la liberté de conscience et le libre exercice des cultes.', 'Elle ajoute que la République ne reconnaît, ne salarie ni ne subventionne aucun culte.'],
    ['Un professeur ne manifeste pas ses convictions religieuses pendant son service.', 'Agent public, il est tenu à la neutralité dans l\'exercice de ses fonctions.'],
    ['Les élèves ne sont pas soumis à l\'obligation de neutralité des agents publics.', 'Ils sont usagers du service public. Leur liberté de conscience est protégée, dans les limites de la loi du 15 mars 2004 et du règlement intérieur.'],
    ['La loi du 15 mars 2004 vise les signes et tenues qui manifestent ostensiblement une appartenance religieuse.', 'Elle s\'applique aux élèves des écoles, collèges et lycées publics.'],
    ['Avant une procédure disciplinaire pour un signe ostensible, un dialogue avec l\'élève est prévu.', 'La loi du 15 mars 2004 fait précéder la procédure disciplinaire d\'un dialogue.'],
    ['Un élève ne peut pas invoquer une conviction religieuse pour contester l\'étude d\'une question au programme.', 'C\'est un point de la Charte de la laïcité à l\'École.'],
    ['La laïcité repose sur la neutralité de l\'État, l\'égalité des citoyens et le respect des croyances.', 'Ce sont les trois idées de la définition donnée dans la fiche.']
  ], [
    ['La laïcité interdit aux élèves d\'avoir des convictions religieuses.', 'Elle protège la liberté de conscience de chacun. Elle encadre les manifestations, pas les convictions.'],
    ['Un professeur peut porter un signe religieux visible en classe si ses élèves sont d\'accord.', 'La neutralité ne dépend pas de l\'accord des élèves : c\'est une obligation de l\'agent.'],
    ['La loi du 15 mars 2004 cesse de s\'appliquer à un élève de lycée devenu majeur.', 'Elle vise les élèves des écoles, collèges et lycées publics, sans distinction d\'âge.'],
    ['La loi de 1905 autorise l\'État à financer les cultes, à condition de les traiter tous de la même façon.', 'La République ne salarie ni ne subventionne aucun culte.'],
    ['Un parent qui accompagne une sortie est soumis à la loi du 15 mars 2004.', 'Cette loi concerne les élèves. Le parent accompagnateur est un usager ; le prosélytisme lui reste interdit.'],
    ['Seuls les professeurs, et non les autres agents de l\'établissement, sont tenus à la neutralité.', 'Tout agent du service public de l\'enseignement y est tenu dans l\'exercice de ses fonctions.'],
    ['La laïcité conduit l\'enseignant à dire aux élèves quelles croyances sont fausses.', 'L\'enseignant ne juge pas les croyances. Il montre comment un savoir s\'établit.']
  ], n);

  const orAgent = (n) => juger({
    titre: 'Droits et obligations du professeur : juger des affirmations', competence: 'Énoncer une règle avec précision', sujet: 'Un professeur de l\'enseignement public est un fonctionnaire de l\'État.', indice: 'Distinguer ce qui vaut en service et ce qui vaut en dehors du service.',
    indice2: 'Chercher les mots trop forts : « toujours », « jamais », « tout ordre », « aucun ».'
  }, [
    ['Un professeur peut adhérer à un parti politique ou à une association.', 'Sa liberté d\'opinion est garantie. Il reste neutre en classe et garde le devoir de réserve dans son expression publique.'],
    ['Un professeur menacé par un parent en raison de ses fonctions peut demander la protection fonctionnelle.', 'Elle est due par l\'administration à l\'agent attaqué en raison de ses fonctions. Elle se demande par écrit.'],
    ['Un professeur peut refuser un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.', 'C\'est l\'exception prévue à l\'obligation d\'obéissance hiérarchique. Les deux conditions sont exigées ensemble.'],
    ['Le devoir de réserve a été dégagé par la jurisprudence.', 'Il modère l\'expression publique de l\'agent, y compris en dehors du service.'],
    ['Un professeur ne révèle pas à un parent ce qu\'il a appris sur un autre élève dans ses fonctions.', 'Il est tenu au secret professionnel et à la discrétion professionnelle.'],
    ['Coopérer au sein d\'une équipe et avec les parents fait partie des compétences attendues d\'un professeur.', 'C\'est une des compétences du référentiel de 2013.'],
    ['Un professeur ne met ni sa fonction ni ses élèves au service de son engagement personnel.', 'Il est libre de s\'engager en dehors de ses fonctions, mais sans utiliser sa fonction, ses élèves ou le nom de son établissement.']
  ], [
    ['Un professeur peut ne pas appliquer une consigne dès qu\'il la juge peu efficace.', 'Un désaccord pédagogique ne suffit pas. Il faut un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.'],
    ['Un fonctionnaire n\'a pas le droit d\'avoir une opinion politique.', 'Sa liberté d\'opinion est garantie. Il ne la manifeste pas dans son service.'],
    ['La protection fonctionnelle est une récompense accordée aux agents bien notés.', 'Elle est due par l\'administration à tout agent attaqué en raison de ses fonctions.'],
    ['Le devoir de réserve ne concerne que les propos tenus pendant les cours.', 'Il concerne l\'expression publique de l\'agent. En classe, c\'est la neutralité qui s\'impose.'],
    ['Un professeur peut distribuer à ses élèves un texte militant s\'il précise que c\'est son avis personnel.', 'Le préciser ne change rien : en classe, le professeur reste neutre.'],
    ['Pour être équitable, un professeur traite tous les élèves de façon identique, sans tenir compte de leurs besoins.', 'Prendre en compte la diversité des élèves est une compétence attendue. L\'équité n\'est pas l\'uniformité.'],
    ['Un professeur demande la protection fonctionnelle au parent qui l\'a injurié.', 'Il la demande par écrit à son administration.']
  ], n);

  const orProtection = (n) => juger({
    titre: 'Protection des élèves : juger des affirmations', competence: 'Connaître les circuits de protection', sujet: 'Un professeur recueille la parole d\'un élève ou constate des faits inquiétants.', indice: 'Distinguer un risque, un danger grave et immédiat, et un délit.',
    indice2: 'Trois circuits : information préoccupante pour un risque, procureur de la République en cas de danger grave et immédiat, article 40 du Code de procédure pénale pour un crime ou un délit.'
  }, [
    ['Une information préoccupante est transmise à la cellule départementale chargée de la recueillir.', 'Elle est adressée au président du conseil départemental, par cette cellule.'],
    ['En cas de danger grave et immédiat, le procureur de la République est saisi directement.', 'L\'urgence ne permet pas d\'attendre une évaluation.'],
    ['Un fonctionnaire qui apprend un crime ou un délit dans ses fonctions doit en aviser le procureur de la République.', 'C\'est l\'article 40 du Code de procédure pénale. Il s\'applique quand un élève révèle des violences qu\'il a subies.'],
    ['Le professeur explique à l\'élève qu\'il devra parler à des personnes capables de le protéger.', 'Il ne promet pas le secret, et il dit pourquoi.'],
    ['Le professeur informe sans délai le chef d\'établissement et les personnels sociaux ou de santé.', 'Il ne reste pas seul : ces personnels voient ce qu\'il ne voit pas.'],
    ['Le professeur écrit ce qu\'il a vu et entendu, sans interprétation.', 'Une trace écrite factuelle aide les services compétents.'],
    ['Le harcèlement scolaire est un délit.', 'C\'est le cas depuis la loi du 2 mars 2022.']
  ], [
    ['Le professeur promet le secret, pour ne pas perdre la confiance de l\'élève.', 'Une promesse trahie romprait la confiance bien plus sûrement. Il explique qu\'il doit prévenir des personnes capables d\'aider.'],
    ['Le professeur interroge les camarades et les voisins pour vérifier les faits avant de prévenir.', 'Il n\'enquête pas lui-même. Il transmet ce qu\'il a vu et entendu.'],
    ['Si un élève dénonce des violences à la maison, le professeur appelle d\'abord les parents.', 'Cela peut exposer l\'élève. L\'information passe par les circuits de protection de l\'enfance.'],
    ['Le professeur attend d\'avoir une preuve certaine avant de transmettre ses inquiétudes.', 'Un risque suffit pour une information préoccupante. Établir les faits est le rôle des services compétents.'],
    ['Prévenir le chef d\'établissement est inutile si l\'élève demande de ne rien dire.', 'La protection de l\'élève passe avant sa demande de silence, et il faut la lui expliquer.'],
    ['Seul un professeur principal peut signaler qu\'un élève est en danger.', 'Tout personnel qui a connaissance d\'un danger doit transmettre l\'information.'],
    ['Le harcèlement scolaire ne concerne que l\'établissement, et jamais la justice.', 'C\'est un délit depuis la loi du 2 mars 2022.']
  ], n);

  const orEntretien = (n) => juger({
    titre: 'Présentation et échange avec le jury : juger des affirmations', competence: 'Préparer l\'épreuve d\'entretien', sujet: 'Les affirmations portent sur les conseils de la fiche.', indice: 'Se demander ce que le jury peut apprendre du candidat dans chaque cas.',
    indice2: 'Le jury n\'attend pas une réponse type : il regarde si le candidat écoute, nuance et raisonne.'
  }, [
    ['Mieux vaut retenir les idées clés et leur ordre que réciter un texte.', 'Le jury 2026 a souvent entendu des présentations apprises par cœur, dites sur un autre ton que le reste de l\'entretien.'],
    ['Chaque étape citée du parcours doit éclairer le choix du métier.', 'La présentation montre une cohérence. Ce n\'est pas un curriculum vitae récité.'],
    ['On peut parler d\'une réorientation, en disant ce qu\'on en a appris.', 'Le jury apprécie la sincérité et les parcours variés.'],
    ['Si l\'on ne se souvient plus d\'un numéro d\'article, on énonce le principe avec précision.', 'Un numéro d\'article faux dessert le candidat.'],
    ['Une réponse à une question ouverte peut contenir une objection et une conclusion provisoire.', 'C\'est la méthode proposée : préciser, donner une idée, donner une objection, conclure provisoirement.'],
    ['On raconte une expérience sans donner d\'élément qui permette d\'identifier un élève.', 'La fiche le rappelle pour le troisième temps de la présentation.'],
    ['Une fin de présentation réussie donne au jury une question à poser.', 'C\'est le rôle du cinquième temps : dire ce que l\'on cherche encore à apprendre.']
  ], [
    ['Il faut cacher un échec au jury, car il fait mauvaise impression.', 'Mieux vaut dire ce qui s\'est passé en une phrase, puis ce que l\'on en a appris.'],
    ['Une bonne présentation énumère toutes les dates et tous les diplômes.', 'Deux ou trois étapes suffisent, chacune reliée à ce qu\'elle a appris.'],
    ['Pour chaque question ouverte, le jury attend une réponse unique, à réciter.', 'Il n\'attend pas une réponse type. Il regarde si la réflexion évolue.'],
    ['Citer beaucoup d\'articles, même sans en être sûr, renforce une réponse.', 'On ne cite que des textes dont on est sûr.'],
    ['Critiquer les collègues observés en stage montre son esprit critique.', 'La présentation évoque les élèves, l\'équipe et le service public, sans jugement sur des collègues.'],
    ['Pour gagner du temps, il vaut mieux répondre avant la fin de la question.', 'Il faut écouter la question en entier, puis la préciser.'],
    ['Changer d\'avis pendant l\'échange est toujours un signe de faiblesse.', 'Faire évoluer son propos après une objection est au contraire ce que le jury observe.']
  ], n);

  /** Qui est tenu à quoi : affirmations sur des personnes, tirées au sort */
  const orPersonnes = (n) => {
    const loi = Math.random() < 0.5, A = [['Un professeur de mathématiques, pendant son cours', 1], ['Une assistante d\'éducation qui surveille la cour', 1], ['Un professeur stagiaire, pendant une réunion avec des parents', 1], ['La conseillère principale d\'éducation, dans son bureau', 1], ['Un professeur, pendant un voyage scolaire qu\'il encadre', 1]], E = [['Une élève de sixième d\'un collège public', 2], ['Un élève majeur de terminale d\'un lycée public', 2], ['Une élève de CM2 d\'une école publique', 2], ['Un élève de seconde d\'un lycée public', 2]], P = [['Une mère d\'élève qui accompagne une sortie au musée', 3], ['Un père d\'élève qui vient à la réunion parents-professeurs', 3]];
    const fin = loi ? ' est concerné par l\'interdiction faite aux élèves (loi du 15 mars 2004).' : ' est tenu à l\'obligation de neutralité des agents publics.', acc = (t) => fin.replace(/ est (concerné|tenu)/, (m, w) => ` est ${/^(Une|La) /.test(t) ? w + 'e' : w}`);
    const ok = loi ? E : A, ko = loi ? A.concat(P) : E.concat(P), why = { 1: 'C\'est un agent public dans l\'exercice de ses fonctions : il est tenu à la neutralité, et cette règle est différente de la loi du 15 mars 2004.', 2: 'C\'est un élève d\'un établissement public : la loi du 15 mars 2004 s\'applique, sans distinction d\'âge. L\'élève n\'est pas tenu à la neutralité des agents.', 3: 'Un parent est un usager : il n\'est ni agent public, ni élève. Il serait tenu à la neutralité s\'il animait en classe une activité comparable à celle d\'un enseignant.' };
    return juger({ titre: 'À qui la règle s\'applique-t-elle ?', competence: 'Qualifier une personne avant d\'appliquer une règle', sujet: loi ? 'On considère l\'interdiction des signes religieux ostensibles.' : 'On considère l\'obligation de neutralité religieuse.', indice: 'Classer chaque personne : agent public, élève ou parent.', indice2: loi ? 'La loi du 15 mars 2004 vise les élèves des écoles, collèges et lycées publics.' : 'La neutralité s\'impose aux agents publics dans l\'exercice de leurs fonctions, qu\'ils enseignent ou non.' },
      ok.map(([t, k]) => [`${t}${t.includes(', ') ? ',' : ''}${acc(t)}`, why[k]]), ko.map(([t, k]) => [`${t}${t.includes(', ') ? ',' : ''}${acc(t)}`, why[k]]), n);
  };

  const orPresentation = () => {
    const b = pick([
      ['J\'ai une licence de mathématiques et je prépare le concours depuis un an.', 'Deux étapes expliquent mon choix : du tutorat auprès d\'élèves de sixième, puis un emploi d\'animateur, où j\'ai appris à donner des consignes claires.', 'Voici un moment précis de ce tutorat : une élève ajoutait les numérateurs et les dénominateurs. Je lui ai fait plier une bande de papier, et elle a corrigé elle-même.', 'De ces expériences, je tire une conception du métier : faire accéder chacun au raisonnement, avec l\'aide de toute une équipe.', 'Il me reste à apprendre à gérer une classe entière aux niveaux très différents, et j\'aimerais en parler avec vous.'],
      ['Je suis ingénieur de formation, et je me présente aujourd\'hui au concours de professeur de mathématiques.', 'Mon parcours a deux étapes : cinq ans en entreprise, puis des cours du soir donnés à des adultes, qui m\'ont fait préférer la transmission.', 'Lors d\'un de ces cours, un adulte était bloqué par les pourcentages. Nous sommes partis de sa fiche de paie, et il a fini par expliquer la méthode aux autres.', 'J\'en retiens que l\'enseignant relie les notions à des questions qui ont du sens, au service de tous les élèves.', 'Je dois encore découvrir le travail en équipe dans un collège : c\'est la question que je me pose le plus.'],
      ['Je termine un master et j\'ai choisi le concours de mathématiques.', 'J\'ai commencé par des études de biologie, puis j\'ai changé d\'orientation. Ce changement m\'a appris à demander de l\'aide et à reprendre les bases.', 'Pendant mon stage d\'observation, j\'ai ensuite animé une séance sur les aires. Des élèves découpaient des figures, et leurs erreurs m\'ont servi de point de départ.', 'Cette séance a précisé ma conception du métier : partir de ce que les élèves pensent, pour les amener à prouver.', 'Pour finir, je voudrais progresser sur l\'évaluation : comment noter sans décourager ?'],
      ['Titulaire d\'une licence de physique, je souhaite enseigner les mathématiques.', 'J\'ai été bénévole dans un club d\'échecs, puis surveillante dans un collège : j\'y ai découvert les élèves en dehors de la classe.', 'Un soir d\'étude, dans ce collège, trois élèves refusaient un problème de géométrie. Je leur ai demandé une figure à main levée, et la discussion est partie de leurs dessins.', 'C\'est ce qui fonde mon idée du métier : donner à chacun un moyen de commencer.', 'J\'aimerais encore apprendre à travailler avec les familles, et je serais heureuse d\'en discuter.']
    ]);
    return etapesDe('Ordonner une présentation de cinq minutes', 'Construire une présentation cohérente', 'Voici cinq extraits de la présentation d\'une personne candidate. Elle suit les cinq temps proposés dans la fiche.', b,
      'Les cinq temps sont : se situer, les étapes du parcours, une expérience précise, une conception du métier, ce que l\'on cherche encore à apprendre. C\'est une trame possible : une autre organisation peut convenir si elle reste cohérente.', 'Commencer par la phrase qui dit seulement qui parle. La dernière ouvre l\'échange.');
  };

  const orQuestion = () => {
    const [q, l] = pick([
      ['Les mathématiques servent-elles à former l\'esprit critique ?', ['Que veut-on dire par « esprit critique » ? J\'entends ici : savoir demander une preuve et accepter d\'avoir tort.', 'Dans ce sens, je dirais d\'abord oui. En classe, une conjecture vérifiée sur cent exemples peut être réfutée par un seul contre-exemple.', 'On peut pourtant objecter à cette première idée que l\'on peut réussir en mathématiques en appliquant des recettes, sans rien critiquer.', 'Compte tenu de cette objection, je conclurais provisoirement que tout dépend des activités proposées : il faut des moments de recherche et de débat.']],
      ['Faut-il donner du travail à la maison ?', ['De quel travail parle-t-on, et pour quel âge ? Je distingue relire une leçon et chercher un problème nouveau.', 'Une fois cette distinction faite, je pense qu\'un entraînement court aide à mémoriser : par exemple, trois calculs déjà vus en classe.', 'Une objection sérieuse à cet entraînement : tous les élèves n\'ont pas les mêmes conditions de travail chez eux.', 'Cette inégalité me conduit à une position provisoire : un travail court, faisable seul, et une aide dans l\'établissement.']],
      ['Un professeur doit-il tout savoir ?', ['Que signifie « tout savoir » ? Il y a les savoirs de la discipline, et la façon de les enseigner.', 'Pour la discipline, ma première idée est qu\'il faut une maîtrise solide, bien au-delà du programme, pour répondre à une question imprévue.', 'Mais on peut opposer à cette exigence qu\'aucun enseignant ne connaît toutes les réponses, et que le cacher aux élèves serait une erreur.', 'Je dirais donc, pour l\'instant, qu\'il doit savoir dire « je ne sais pas, cherchons », puis revenir avec une réponse exacte.']],
      ['L\'erreur est-elle utile pour apprendre ?', ['De quelle erreur s\'agit-il ? Une étourderie et une règle fausse ne se traitent pas de la même façon.', 'Prenons ce second cas : une règle fausse, appliquée avec constance, montre au professeur comment l\'élève raisonne. Elle est donc utile.', 'Il y a cependant une objection à cette utilité : une erreur soulignée sans explication peut décourager.', 'J\'en conclus provisoirement que l\'erreur est utile quand elle est analysée, dans une classe où l\'on peut se tromper sans être jugé.']]
    ]);
    return etapesDe('Ordonner une réponse à une question ouverte', 'Répondre en nuançant', `Le jury demande : « ${q} » Voici une réponse possible, qui suit la méthode de la fiche.`, l,
      'La méthode proposée : préciser la question, donner une première idée avec un exemple, donner une objection, conclure provisoirement. Une autre opinion serait tout aussi recevable : c\'est la construction qui est évaluée ici.', 'On ne peut pas répondre avant d\'avoir précisé les mots de la question.');
  };

  const orConduite = () => {
    const [q, l] = pick([
      ['Un élève conteste un exercice sur la datation d\'un fossile au nom de sa religion.', ['J\'identifie l\'enjeu : le programme s\'impose à tous, et la liberté de conscience de l\'élève est protégée.', 'Dans la classe, je m\'appuie sur ce principe : je distingue savoir et croyance, sans juger, et le cours continue.', 'Après l\'heure, j\'informe le professeur principal et le chef d\'établissement de cet échange.', 'Si la contestation persiste malgré ce premier échange avec l\'équipe, l\'établissement engage un dialogue avec la famille et peut saisir l\'équipe académique Valeurs de la République.']],
      ['Pendant un travail de groupe, des moqueries visent toujours le même élève.', ['Je repère d\'abord de quoi il s\'agit : des moqueries répétées peuvent relever du harcèlement, et la sécurité de l\'élève est en jeu.', 'Pour cette raison, je les fais cesser immédiatement, sans discours humiliant, et je protège l\'élève visé.', 'À la fin du cours, une fois le calme revenu, je signale les faits au conseiller principal d\'éducation et au chef d\'établissement.', 'À partir de ce signalement, l\'établissement traite la situation avec le protocole pHARe, et je participe au suivi.']],
      ['Un élève refuse de travailler avec une camarade parce qu\'elle est une fille.', ['Je nomme l\'enjeu : l\'égalité entre les filles et les garçons, qui s\'impose à tous.', 'Au nom de ce principe, je maintiens le groupe et je rappelle la règle, calmement, sans ouvrir de débat.', 'Je rends compte ensuite de cet incident au conseiller principal d\'éducation et au professeur principal.', 'Avec ces collègues, nous prévoyons un entretien avec l\'élève et sa famille, puis un travail en classe sur l\'égalité.']],
      ['Une élève confie qu\'elle est frappée à la maison.', ['Je reconnais la gravité de la situation : une mineure est en danger, et sa protection passe avant tout.', 'Devant elle, je l\'écoute donc sans mener d\'enquête, et je lui explique que je ne peux pas promettre le secret.', 'Aussitôt après cette conversation, j\'alerte le chef d\'établissement et l\'assistant de service social, sans contacter la famille.', 'Avec eux, un signalement est adressé sans délai au procureur de la République, avec copie au président du conseil départemental.']],
      ['Un parent injurie le professeur dans un message après une mauvaise note.', ['Je qualifie la situation : un agent public est attaqué en raison de ses fonctions.', 'Puisqu\'il s\'agit d\'une attaque, je ne réponds pas sur le même ton et je conserve le message.', 'Je transmets ce message au chef d\'établissement et je lui décris les faits.', 'Avec son appui, je demande par écrit la protection fonctionnelle à mon administration.']]
    ]);
    return etapesDe('Ordonner une conduite face à une situation', 'Construire une réponse à une mise en situation', `**Situation.** ${q}\n\nVoici une réponse possible, dans l'ordre de la fiche : analyser, agir sur le moment, ne pas rester seul, assurer la suite.`, l,
      'Le jury attend une démarche : nommer l\'enjeu, agir avec calme, s\'appuyer sur l\'équipe, assurer la suite. En cas de danger immédiat, on alerte sans attendre. D\'autres gestes que ceux-ci peuvent être justifiés.', 'Chercher la phrase qui nomme l\'enjeu, puis repérer les mots qui renvoient à une phrase précédente.');
  };

  const orErreur = () => phraseFausse('Repérer l\'erreur d\'une réponse au jury', pick([
    { cas: 'Un élève demande au professeur quelle est sa religion.', ph: ['Je réponds avec courtoisie que cette question est personnelle.', 'Je lui dis ma religion, puisqu\'il la demande, en précisant que je respecte les autres.', 'Je rappelle qu\'un professeur est neutre pendant son service.', 'Je reviens ensuite à l\'exercice en cours.'], faux: 2, p: 'Le professeur, agent public, ne manifeste pas ses convictions religieuses dans l\'exercice de ses fonctions, même si un élève l\'interroge.', juste: '« Je ne réponds pas à cette question en classe : la neutralité garantit que chacun est traité de la même façon. »' },
    { cas: 'Une élève se confie sur des messages humiliants reçus chaque soir. Elle demande de ne rien dire.', ph: ['Je l\'écoute et je la remercie de m\'avoir parlé.', 'J\'informe sans délai le conseiller principal d\'éducation et le chef d\'établissement.', 'Je garde une trace écrite de ce qu\'elle m\'a dit.', 'Je lui promets auparavant de garder le secret, pour préserver sa confiance.'], faux: 4, p: 'On ne promet pas le secret à un élève qui révèle une situation de danger.', juste: '« Je ne peux pas te promettre de garder cela pour moi, mais je vais chercher de l\'aide avec toi. »' },
    { cas: 'Un collègue conteste une décision de la direction, qu\'il trouve peu efficace.', ph: ['Un professeur est tenu à l\'obéissance hiérarchique.', 'Il peut exprimer son désaccord dans les réunions prévues.', 'Il peut aussi ne pas appliquer la décision s\'il la juge inutile.', 'Il pourrait refuser un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.'], faux: 3, p: 'Juger une décision inutile ne suffit pas pour ne pas l\'appliquer. L\'exception demande un ordre manifestement illégal et de nature à compromettre gravement un intérêt public.', juste: 'Il l\'applique, et il fait part de son désaccord par les voies prévues.' },
    { cas: 'Un élève de lycée, majeur, porte un signe religieux ostensible.', ph: ['Je qualifie d\'abord la situation : la loi du 15 mars 2004 est en jeu.', 'Comme cet élève est majeur, la loi ne s\'applique plus à lui.', 'Je rappelle calmement la règle, sans débat sur les croyances.', 'J\'informe le chef d\'établissement, qui organise le dialogue.'], faux: 2, p: 'La loi vise les élèves des écoles, collèges et lycées publics, sans distinction d\'âge.', juste: 'La majorité peut changer le destinataire de certaines informations, mais pas cette règle.' },
    { cas: 'Un élève dénonce des violences subies à la maison.', ph: ['Je recueille sa parole sans insister.', 'J\'appelle ses parents le soir même pour entendre leur version.', 'J\'alerte sans délai le chef d\'établissement et les personnels sociaux.', 'J\'écris ce que l\'élève m\'a dit, sans interprétation.'], faux: 2, p: 'Contacter la famille peut exposer l\'élève. Ce n\'est pas non plus au professeur d\'établir les faits.', juste: 'On transmet l\'information par les circuits de protection de l\'enfance, et les services compétents décident.' },
    { cas: 'Un professeur est engagé dans une association.', ph: ['Il est libre de s\'engager en dehors de ses fonctions.', 'En classe, il reste neutre.', 'Dans son expression publique, il garde le devoir de réserve.', 'Il peut inviter ses élèves à rejoindre l\'association, si l\'adhésion est gratuite.'], faux: 4, p: 'Le professeur n\'utilise ni sa fonction ni ses élèves au service de son engagement. La gratuité n\'y change rien.', juste: 'Il sépare son engagement personnel et sa classe.' },
    { cas: 'Une mère d\'élève demande le nom de l\'élève qui a bousculé son fils.', ph: ['Je lui assure que l\'établissement prend la situation en charge.', 'Je lui propose de rencontrer le conseiller principal d\'éducation.', 'Je lui donne le nom de l\'élève, car elle a le droit de savoir.', 'Je reste disponible pour parler de la scolarité de son fils.'], faux: 3, p: 'Ce que le professeur apprend dans ses fonctions relève de la discrétion professionnelle. Il ne donne pas d\'information sur un autre élève.', juste: 'On parle à un parent de son propre enfant, et on l\'oriente vers le conseiller principal d\'éducation.' },
    { cas: 'Un élève lance une insulte pendant le cours.', ph: ['Je fais cesser les propos immédiatement.', 'Je rappelle la règle et je protège l\'élève visé.', 'Je fais lire l\'insulte à voix haute par son auteur devant la classe, pour qu\'il ait honte.', 'J\'informe le conseiller principal d\'éducation.'], faux: 3, p: 'Le professeur fait cesser le trouble **sans humilier** personne. Répéter l\'insulte blesse aussi une seconde fois l\'élève visé.', juste: '« Cette remarque blesse quelqu\'un, elle s\'arrête là. » L\'auteur est reçu ensuite, hors du groupe.' }
  ]));

  /** Situation et actions conformes ou non aux règles des fiches */
  const orActions = (n) => {
    const [q, v, f] = pick([
      ['Un élève révèle, à la fin du cours, qu\'il est harcelé par des camarades.', [['L\'écouter et prendre sa parole au sérieux.', 'Recueillir la parole est le premier geste de protection.'], ['Lui dire que l\'on doit prévenir des personnes capables de l\'aider.', 'On ne promet pas le secret, et on explique pourquoi.'], ['Informer sans délai le conseiller principal d\'éducation et le chef d\'établissement.', 'Ce sont les relais prévus en cas de harcèlement.'], ['Noter les faits rapportés, sans les interpréter.', 'Une trace écrite factuelle aide ceux qui traitent la situation.']], [['Convoquer soi-même les élèves cités, pour établir la vérité.', 'Le professeur n\'enquête pas. Les entretiens sont menés par l\'équipe de l\'établissement formée au protocole pHARe.'], ['Lui conseiller d\'attendre quelques semaines avant d\'en reparler.', 'Le harcèlement est un délit : on alerte sans attendre.'], ['Raconter les faits à toute la classe, en citant son nom.', 'Cela l\'exposerait et l\'humilierait.'], ['Lui promettre que personne n\'en saura rien.', 'On ne promet pas le secret à un élève en danger.']]],
      ['Une élève entre en cours avec un signe religieux ostensible.', [['Rappeler la règle avec calme.', 'La loi du 15 mars 2004 s\'applique aux élèves des établissements publics.'], ['Informer le chef d\'établissement, qui organise le dialogue.', 'Un dialogue précède toute procédure disciplinaire.'], ['Éviter toute discussion sur la valeur de ses croyances.', 'On rappelle la règle sans ouvrir de débat sur les croyances.'], ['Veiller à ce que la classe ne se moque pas d\'elle.', 'Protéger les élèves et ne pas humilier font partie des premiers réflexes.']], [['Décider seul de l\'exclure définitivement du cours.', 'Un dialogue vient d\'abord. Si l\'élève persiste, c\'est le chef d\'établissement qui engage la procédure disciplinaire.'], ['Lui permettre de garder ce signe si elle travaille bien.', 'On ne négocie pas une règle.'], ['Demander à la classe de voter sur la question.', 'Une règle de droit ne dépend pas d\'un vote de la classe.'], ['Lui expliquer que sa religion a tort.', 'Le professeur est neutre et ne juge pas les croyances.']]],
      ['Un parent publie des messages injurieux contre un professeur, à cause d\'une note.', [['Conserver une copie des messages.', 'Les faits doivent pouvoir être établis.'], ['Prévenir le chef d\'établissement.', 'Le professeur ne reste pas seul.'], ['Demander par écrit la protection fonctionnelle.', 'Elle est due à l\'agent attaqué en raison de ses fonctions.'], ['Rester mesuré dans son expression publique.', 'Le devoir de réserve s\'applique aussi en dehors du service.']], [['Répondre en public en décrivant les difficultés de l\'enfant.', 'Le professeur est tenu à la discrétion professionnelle.'], ['Augmenter la note pour que les messages cessent.', 'La note se justifie par des critères, elle ne se négocie pas sous la menace.'], ['Reprocher ces messages à l\'enfant devant la classe.', 'L\'élève n\'en est pas responsable, et on n\'humilie personne.'], ['Ne rien dire, car un professeur n\'a droit à aucune protection.', 'La protection fonctionnelle est un droit.']]],
      ['Un élève refuse une activité au programme au nom de ses convictions.', [['Rappeler que le programme s\'impose à tous les élèves.', 'Une conviction ne permet pas de contester une question au programme.'], ['Distinguer un savoir, qui se prouve ou se vérifie, et une croyance.', 'C\'est la distinction que propose la fiche.'], ['Poursuivre le cours, et proposer d\'en reparler après.', 'On ne laisse pas l\'incident prendre toute la place.'], ['En informer le professeur principal ou le chef d\'établissement.', 'Le même principe doit s\'appliquer dans toutes les classes.']], [['Le dispenser de l\'activité pour éviter un conflit.', 'On ne négocie pas une règle : l\'élève suit l\'ensemble des enseignements.'], ['Supprimer ce chapitre pour toute la classe.', 'Le professeur traite les questions au programme.'], ['Ouvrir un débat pour savoir si sa religion dit vrai.', 'Le professeur ne juge pas les croyances.'], ['Se moquer de ses convictions pour clore la discussion.', 'On ne doit humilier personne.']]]
    ]);
    return juger({ titre: 'Actions conformes aux règles', competence: 'Choisir des gestes professionnels', sujet: `**Situation.** ${q}\n\nChaque proposition décrit une action. Elle est « juste » si elle respecte les règles données dans la fiche.`, indice: 'Pour chaque action : protège-t-elle l\'élève ? Respecte-t-elle la règle ? Est-ce le rôle du professeur ?', indice2: 'À éviter : promettre le secret, enquêter, négocier une règle, humilier, décider seul d\'une sanction qui relève du chef d\'établissement.' }, v, f, n);
  };

  // ===================================================================== capes-oral2-cas : études de cas en trois étapes
  /** Cas découpés selon les trois temps de la fiche : r = règle de droit, i = réaction immédiate, d = action durable */
  const CAS = [
    { q: 'Un élève refuse un exercice de probabilités au nom de ses convictions.', r: ['L\'assiduité s\'impose à tous les élèves, pour l\'ensemble des enseignements.', 'Une conviction religieuse ne permet pas de contester une question au programme.'], i: ['Expliquer à l\'élève que modéliser le hasard n\'est pas jouer.', 'Reprendre l\'exercice avec la classe, sans humilier l\'élève.'], d: ['Organiser un dialogue avec la famille si les refus se répètent.', 'Informer dans les jours suivants le professeur principal et le chef d\'établissement.'] },
    { q: 'Un élève confie qu\'il est harcelé depuis des semaines par des camarades.', r: ['Le harcèlement scolaire est un délit depuis la loi du 2 mars 2022.', 'L\'École doit protéger les élèves contre le harcèlement.'], i: ['Écouter l\'élève et lui dire que l\'on ne peut pas promettre le secret.', 'Alerter le jour même le chef d\'établissement et le conseiller principal d\'éducation.'], d: ['Suivre la situation avec l\'équipe, dans le cadre du protocole pHARe.', 'Mener avec la classe un travail de prévention.'] },
    { q: 'Une lycéenne entre en classe avec un signe religieux ostensible.', r: ['L\'article L. 141-5-1 interdit aux élèves des établissements publics les signes religieux ostensibles.', 'Un dialogue avec l\'élève précède la procédure disciplinaire.'], i: ['Rappeler la règle calmement, sans débat sur les croyances.', 'Faire cesser les commentaires des autres élèves.'], d: ['Participer au dialogue conduit par le chef d\'établissement.', 'S\'appuyer, si besoin, sur l\'équipe académique Valeurs de la République.'] },
    { q: 'Un parent menace et injurie le professeur au téléphone après une note.', r: ['L\'administration doit protéger l\'agent attaqué en raison de ses fonctions.', 'Le professeur reste tenu à la discrétion professionnelle.'], i: ['Mettre fin à l\'échange avec calme et noter les propos.', 'Prévenir aussitôt le chef d\'établissement.'], d: ['Demander par écrit la protection fonctionnelle.', 'Prévoir, avec la direction, un cadre pour les prochains échanges avec ce parent.'] },
    { q: 'Le sujet distribué à un élève dyslexique ne respecte pas son plan d\'accompagnement personnalisé.', r: ['Les aménagements d\'un plan d\'accompagnement personnalisé s\'imposent au professeur.', 'L\'école veille à la scolarisation inclusive de tous les enfants.'], i: ['Fournir tout de suite un énoncé adapté, sans attirer l\'attention sur l\'élève.', 'Tenir compte du temps perdu avant la fin du devoir.'], d: ['Préparer les prochains devoirs avec les aménagements prévus.', 'Faire le point avec le professeur principal sur l\'application du plan dans toutes les matières.'] },
    { q: 'Une élève dit que son beau-père la frappe et qu\'elle craint la réaction de sa mère.', r: ['L\'article 40 du Code de procédure pénale oblige un fonctionnaire à signaler au procureur les violences qu\'un élève lui révèle.', 'La protection du mineur passe avant sa demande de silence.'], i: ['Écouter l\'élève sans mener d\'enquête et sans promettre le secret.', 'Prévenir aussitôt le chef d\'établissement et l\'assistant de service social.'], d: ['Répondre, dans les jours suivants, aux demandes des services compétents.', 'Rester attentif à l\'élève dans les semaines qui suivent, avec les personnels sociaux et de santé.'] }
  ];
  const NOM = { r: 'la règle de droit', i: 'la réaction immédiate', d: 'l\'action durable' }, POURQUOI = { r: 'Cette phrase énonce une règle ou un principe : elle dit le droit, pas ce que l\'on fait.', i: 'C\'est un geste du professeur, sur le moment ou le jour même.', d: 'C\'est une action menée ensuite, avec l\'équipe, pour régler durablement la situation.' };

  const casTemps = (n) => {
    const c = pick(CAS), k = pick(['r', 'i', 'd']), T = ['r', 'i', 'd'], w = (x) => c[x].map((t) => [`« ${t} »`, POURQUOI[x]]);
    const vrai = w(k), faux = T.filter((x) => x !== k).flatMap(w), nv = rnd(1, 2);
    return G._multiQuestion({
      titre: 'Reconnaître les trois temps d\'une réponse', competence: 'Structurer une étude de cas', sujet: `**Situation.** ${c.q}\n\nChaque proposition cite une phrase d'une réponse complète. Une proposition est « juste » si sa phrase relève de **${NOM[k]}**.`,
      propositions: melange(vrai).slice(0, nv).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - nv).map(([t, p]) => ({ t, v: false, p }))),
      indice: 'Une règle s\'énonce, une réaction se fait sur le moment, une action durable se mène ensuite avec d\'autres.', indice2: 'Repérer les mots de temps : « tout de suite », « aussitôt », « dans les semaines qui suivent », « prochains ».'
    });
  };

  const casOrdre = () => {
    const [q, l] = pick([
      ['Pendant un devoir surveillé, une élève consulte des formules cachées sous sa trousse.', ['Je situe d\'abord la règle : la fraude est contraire au règlement intérieur, et une sanction disciplinaire ne relève pas du professeur.', 'En application de cette règle, je fais cesser la fraude discrètement, et l\'élève continue le devoir.', 'Dès la fin de ce devoir, je note ce que j\'ai constaté, sans interprétation.', 'Je transmets cette note au conseiller principal d\'éducation et au chef d\'établissement.', 'Quand la suite est décidée avec eux, je reprends avec l\'élève la préparation des évaluations.']],
      ['Un élève reçoit des messages humiliants de camarades sur un réseau social.', ['Je qualifie les faits : le harcèlement est un délit, même quand il a lieu en ligne.', 'Compte tenu de cette gravité, j\'écoute l\'élève et je lui explique que je ne garderai pas le secret.', 'Juste après cet entretien, j\'alerte le chef d\'établissement et le conseiller principal d\'éducation.', 'Une fois alertés, ils mettent en œuvre le protocole pHARe et reçoivent la famille.', 'Pendant et après cette prise en charge, je participe au suivi de l\'élève et à la prévention dans la classe.']],
      ['Un père refuse de parler à la professeure principale et exige un homme.', ['Je nomme le principe : l\'égalité entre les femmes et les hommes s\'impose aux usagers du service public.', 'M\'appuyant sur ce principe, je le rappelle au père avec calme, et je lui propose de poursuivre l\'entretien.', 'S\'il refuse cette proposition, je mets fin à l\'échange sans agressivité.', 'J\'informe alors le chef d\'établissement de ce refus et je lui en laisse une trace écrite.', 'À partir de cet écrit, la direction reçoit le père et rappelle la règle au nom de l\'établissement.']],
      ['L\'alarme de mise en sûreté retentit. La porte de la salle ne ferme pas à clé. Il s\'agissait d\'un exercice.', ['Je pense au cadre : chaque établissement a un plan particulier de mise en sûreté, travaillé en exercice.', 'J\'applique immédiatement les consignes de ce plan et je rassure les élèves.', 'Quand la fin de l\'alerte est annoncée, je fais le point avec la classe sur ce qui a été difficile.', 'Je signale ensuite par écrit au chef d\'établissement ces difficultés, dont la porte qui ne ferme pas.', 'Après ce signalement, l\'équipe corrige le problème et prépare l\'exercice suivant.']]
    ]);
    return etapesDe('Ordonner la réponse à une étude de cas', 'Construire une réponse en trois temps', `**Situation.** ${q}\n\nVoici les étapes d'une réponse possible : la règle, puis la réaction immédiate, puis l'action durable.`, l,
      'Règle de droit, réaction immédiate, action durable : les trois temps sont nécessaires. En cas d\'urgence, on agit d\'abord ; c\'est dans la réponse au jury que l\'on commence par nommer la règle. D\'autres gestes peuvent être défendus.', 'La réponse commence par la règle. Chaque étape reprend un mot de la précédente : « cette règle », « cette note », « ce refus ».');
  };

  const casUrgence = (n) => juger({
    titre: 'Urgence ou temps du dialogue ?', competence: 'Apprécier l\'urgence d\'une situation', sujet: 'Chaque proposition affirme qu\'une situation demande d\'**agir sans délai**, avant tout dialogue sur le fond.', indice: 'Une personne est-elle en danger maintenant ?', indice2: 'Dans la fiche, l\'urgence concerne le danger grave et immédiat, l\'alerte de mise en sûreté et le malaise.'
  }, [
    ['Un élève perd connaissance pendant le cours : il y a urgence.', 'C\'est un malaise : on alerte les secours et les personnels de santé sans délai.'],
    ['L\'alarme de mise en sûreté retentit : il y a urgence.', 'On applique aussitôt les consignes du plan de mise en sûreté.'],
    ['Une élève montre des traces de coups et a peur de rentrer chez elle ce soir : il y a urgence.', 'Le danger est grave et immédiat : on alerte aussitôt le chef d\'établissement, et le procureur de la République est saisi directement.'],
    ['Une élève allergique réagit après un pique-nique : il y a urgence.', 'On applique sans attendre le protocole prévu pour elle et on appelle les secours.'],
    ['Un élève dit qu\'un camarade a apporté un couteau : il y a urgence.', 'La sécurité de tous est en jeu : on alerte immédiatement le chef d\'établissement.']
  ], [
    ['Un élève conteste une question au programme : il y a urgence.', 'On rappelle la règle, puis le dialogue se fait avec l\'équipe et la famille.'],
    ['Une famille annonce des absences régulières le vendredi après-midi : il y a urgence.', 'On rappelle l\'obligation d\'assiduité, puis le chef d\'établissement dialogue avec la famille.'],
    ['Un élève porte une tenue dont le caractère religieux est discuté : il y a urgence.', 'On rappelle la règle, et le chef d\'établissement organise un dialogue.'],
    ['Un parent demande des explications sur une note : il y a urgence.', 'Un rendez-vous permet d\'expliquer les critères à partir de la copie.'],
    ['Des élèves proposent une décoration religieuse pour le hall : il y a urgence.', 'On explique le principe de neutralité, sans précipitation, et on cherche une autre idée avec eux.'],
    ['Un élève se dit « nul en mathématiques » : il y a urgence.', 'La situation demande de l\'attention et un suivi, pas une intervention dans la minute.']
  ], n);

  const casRelais = (n) => juger({
    titre: 'Choisir le bon relais', competence: 'Identifier les interlocuteurs', sujet: 'Chaque proposition associe une situation et un relais principal.', indice: 'Se rappeler le tableau des relais : à chaque situation, une personne ou un circuit.', indice2: 'Harcèlement : protocole pHARe. Mineur en risque de danger : cellule départementale. Violences révélées ou danger immédiat : procureur. Agent attaqué : protection fonctionnelle.'
  }, [
    ['Harcèlement entre élèves : chef d\'établissement et conseiller principal d\'éducation.', 'Ils mettent en œuvre le protocole pHARe.'],
    ['Mineur en risque de danger : information préoccupante à la cellule départementale.', 'C\'est le circuit de la protection de l\'enfance.'],
    ['Danger grave et immédiat pour un élève : procureur de la République.', 'Il est saisi directement, en lien avec le chef d\'établissement.'],
    ['Atteinte à la laïcité : chef d\'établissement et équipe académique Valeurs de la République.', 'Cette équipe conseille et accompagne les établissements.'],
    ['Professeur injurié en raison de ses fonctions : chef d\'établissement et demande de protection fonctionnelle.', 'La protection se demande par écrit à l\'administration.'],
    ['Problème de santé d\'un élève : infirmier et médecin scolaire.', 'Ils interviennent aussi dans les plans et projets d\'accompagnement.'],
    ['Refus de travail répété : professeur principal, conseiller principal d\'éducation et famille.', 'C\'est un problème de travail ou de comportement : le dialogue avec la famille est la règle.']
  ], [
    ['Violences subies à la maison : appel du professeur aux parents.', 'Contacter la famille peut exposer l\'élève. On alerte le chef d\'établissement et le service social, et les violences sont signalées au procureur de la République.'],
    ['Harcèlement entre élèves : confrontation organisée par le professeur devant la classe.', 'Le professeur n\'enquête pas et n\'humilie personne. Il alerte.'],
    ['Procédure disciplinaire : décision du professeur principal.', 'Elle est engagée par le chef d\'établissement. Un professeur peut donner une punition scolaire, pas une sanction disciplinaire.'],
    ['Injures d\'un parent contre un professeur : réponse publique du professeur sur le même réseau.', 'Il prévient le chef d\'établissement et demande la protection fonctionnelle.'],
    ['Atteinte à la laïcité : débat en classe sur la religion de l\'élève.', 'On rappelle la règle sans débattre des croyances, et on informe le chef d\'établissement.'],
    ['Élève en danger : attente du prochain conseil de classe.', 'L\'information se transmet sans délai.'],
    ['Aménagements d\'un plan d\'accompagnement personnalisé : choix libre de chaque professeur.', 'Ces aménagements s\'imposent aux professeurs.']
  ], n);

  const casFamille = (n) => juger({
    titre: 'Prévenir la famille ou passer par un autre circuit', competence: 'Protéger l\'élève en informant la bonne personne', sujet: 'Un professeur veut savoir s\'il doit s\'adresser à la famille.', indice: 'L\'information de la famille peut-elle mettre l\'élève en danger ?', indice2: 'La famille est associée pour le travail et le comportement. Elle ne l\'est pas par le professeur quand le danger vient de la maison.'
  }, [
    ['Pour un refus de travail qui se répète, un dialogue avec la famille est la règle.', 'Le professeur principal et le conseiller principal d\'éducation y participent.'],
    ['Si l\'élève dénonce des violences à la maison, le professeur ne contacte pas la famille.', 'Cela pourrait l\'exposer. Les services compétents décident.'],
    ['Après une information préoccupante, ce sont les services compétents qui apprécient la situation.', 'Le professeur transmet ce qu\'il a vu et entendu. Il n\'évalue pas seul.'],
    ['Pour des absences répétées, l\'établissement prend contact avec la famille.', 'L\'assiduité est une obligation, et la famille est un interlocuteur.'],
    ['Associer la famille suppose que l\'intérêt de l\'élève le permette.', 'C\'est la condition donnée dans la démarche en trois temps.'],
    ['Le professeur peut dire à l\'élève à qui il va parler, et rester présent à ses côtés.', 'Expliquer ce que l\'on fait préserve la confiance.']
  ], [
    ['Il faut toujours prévenir la famille en premier, quelle que soit la situation.', 'Non, si l\'élève dénonce des violences à la maison.'],
    ['La famille n\'est jamais informée des problèmes de travail, pour ne pas inquiéter l\'élève.', 'C\'est l\'inverse : pour le travail et le comportement, le dialogue avec la famille est la règle.'],
    ['Le professeur peut demander aux parents mis en cause de confirmer les faits par écrit.', 'Le professeur n\'enquête pas, et ce contact pourrait exposer l\'élève.'],
    ['Si l\'élève demande le silence, le professeur n\'informe personne.', 'La protection de l\'élève impose de transmettre l\'information.'],
    ['Transmettre une information préoccupante, c\'est accuser les parents.', 'C\'est signaler une inquiétude pour qu\'elle soit évaluée. Le professeur ne juge pas.'],
    ['Un frère ou une sœur scolarisé dans l\'établissement peut servir d\'intermédiaire avec les parents.', 'On ne fait pas porter cette charge à un autre élève : on passe par les circuits prévus.']
  ], n);

  const casErreur = () => phraseFausse('Repérer l\'erreur dans une étude de cas', pick([
    { cas: 'Un élève de quatrième utilise son téléphone pendant le cours.', ph: ['Je fais cesser l\'usage du téléphone, sans interrompre longtemps le cours.', 'Je fouille ensuite ses messages pour savoir à qui il écrivait.', 'J\'applique ce que prévoit le règlement intérieur.', 'J\'informe le conseiller principal d\'éducation si les faits se répètent.'], faux: 2, p: 'Le professeur fait cesser le trouble, mais il n\'enquête pas. Le contenu du téléphone relève de la vie privée de l\'élève.', juste: 'On rappelle la règle, on applique le règlement intérieur, et le cours reprend.' },
    { cas: 'Une élève dit que des camarades la harcèlent en ligne.', ph: ['Je l\'écoute et je lui dis que je vais chercher de l\'aide.', 'J\'interroge moi-même chaque camarade cité, pour savoir qui dit vrai.', 'J\'alerte le chef d\'établissement et le conseiller principal d\'éducation.', 'Je participe ensuite au suivi avec l\'équipe.'], faux: 2, p: 'Mener une enquête n\'est pas le rôle du professeur. Cela peut aussi aggraver la situation de l\'élève.', juste: 'On transmet ce que l\'on a vu et entendu, et l\'équipe met en œuvre le protocole pHARe.' },
    { cas: 'En troisième, un élève insulte le professeur devant la classe.', ph: ['Je reste calme et je fais cesser l\'incident.', 'Je confie l\'élève à la vie scolaire si le cours ne peut pas continuer.', 'Je lui annonce que je l\'exclus définitivement de l\'établissement.', 'Je rédige un rapport factuel pour le chef d\'établissement.'], faux: 3, p: 'Un professeur ne prononce pas de sanction disciplinaire. Seul le conseil de discipline peut décider une exclusion définitive de l\'établissement.', juste: 'Le professeur écrit les faits. Après une violence verbale envers un personnel, le chef d\'établissement est tenu d\'engager une procédure disciplinaire.' },
    { cas: 'Un élève refuse de travailler avec une camarade parce qu\'elle est une fille.', ph: ['L\'égalité entre les filles et les garçons s\'impose à tous.', 'Je rappelle cette règle sans humilier l\'élève.', 'J\'accepte de changer le groupe, à titre d\'exception, pour que le cours continue.', 'J\'en informe le conseiller principal d\'éducation.'], faux: 3, p: 'On ne négocie pas une règle. Céder une fois la rend impossible à appliquer ensuite, et blesse l\'élève refusée.', juste: 'On maintient le groupe, on protège l\'élève visée et l\'on informe l\'équipe.' },
    { cas: 'Une mère qui porte un foulard se propose pour accompagner une sortie au musée.', ph: ['Elle n\'est ni agent public ni élève.', 'L\'article L. 141-5-1 ne s\'applique donc pas à elle.', 'Je refuse sa présence, car tout adulte présent est tenu à la neutralité.', 'En cas de doute, j\'en parle au chef d\'établissement avant la sortie.'], faux: 3, p: 'Le parent accompagnateur est un usager : il n\'est pas soumis à la neutralité des agents publics. Un refus de principe est donc contraire à la règle.', juste: 'On l\'accueille comme les autres parents, et l\'on rappelle à tous les consignes de la sortie, dont l\'interdiction du prosélytisme. Une restriction se justifie au cas par cas, par l\'ordre public ou le bon fonctionnement du service.' },
    { cas: 'Des élèves contestent la règle sur les signes religieux.', ph: ['J\'explique la règle et ce qu\'elle protège.', 'Je propose un vote de la classe pour décider si elle s\'applique chez nous.', 'Je ne débats pas des croyances de chacun.', 'Je signale au chef d\'établissement que la règle est mal comprise.'], faux: 2, p: 'Une règle de droit ne se négocie pas et ne dépend pas d\'un vote de la classe.', juste: 'On peut en revanche faire réfléchir au sens de la règle, par exemple avec la Charte de la laïcité.' },
    { cas: 'Un élève arrive souvent avec des traces de coups.', ph: ['Je note ce que je constate, avec les dates.', 'J\'attends d\'être certain de l\'origine des coups avant d\'en parler.', 'Je ne pose pas de questions insistantes à l\'élève.', 'Je m\'appuie sur l\'infirmier et l\'assistant de service social.'], faux: 2, p: 'Un risque de danger suffit pour transmettre l\'information. Établir les faits est le rôle des services compétents.', juste: 'On alerte sans délai le chef d\'établissement et les personnels sociaux et de santé.' },
    { cas: 'Un collègue porte en classe un signe religieux visible.', ph: ['Un professeur est tenu à la neutralité dans l\'exercice de ses fonctions.', 'Je peux d\'abord lui en parler, avec tact.', 'Je règle la question seul, devant ses élèves, pour qu\'ils connaissent la règle.', 'Le chef d\'établissement est informé : il lui revient de rappeler ses obligations à un agent.'], faux: 3, p: 'Régler seul, devant les élèves, un manquement d\'un collègue est une erreur citée dans la fiche. Un collègue n\'a pas d\'autorité hiérarchique sur un autre.', juste: 'L\'échange se fait hors de la présence des élèves, et la direction traite la suite.' }
  ]));

  Object.assign(G, {
    'complement_capes-08'(tier) {
      return tire(tier, {
        1: [cvxCorde, cvxTangente, cvxFigure],
        2: [cvxIntervalle, cvxEleve, cvxCritique, cvxRefuter],
        3: [cvxParam, cvxCritique, cvxManque, cvxRefuter, () => cvxJuger(4), cvxOrdre],
        4: [cvxProduit, cvxMinimum, () => cvxJuger(5), cvxOrdre]
      });
    },
    'complement_capes-09'(tier) {
      return tire(tier, {
        1: [suPointFixe, suEscalier, suLimitePossible, suModele],
        2: [suTerme, suPeriode, suCritique, suNature, suRefuter],
        3: [suSeuil, suCritique, suManque, suRefuter, () => suJuger(4), suOrdre],
        4: [suHomographie, suRetrouver, () => suJuger(5), suOrdre]
      });
    },
    'complement_capes-10'(tier) {
      return tire(tier, {
        1: [ariDivision, ariPpcm, ariChiffre],
        2: [ariLegendre, ariEleve, ariCritique, ariRefuter],
        3: [ariPgcdParam, ariCritique, ariManque, ariRefuter, () => ariJuger(4), ariOrdre],
        4: [ariCouples, ariFermat, ariRectifier, () => ariJuger(5), ariOrdre]
      });
    },
    'complement_capes-11'(tier) {
      return tire(tier, {
        1: [geoInscrit, geoSinus, geoEuler],
        2: [geoCentres, geoOrthocentre, geoEleve, geoTangentes, geoCritique],
        3: [geoMediane, geoCritique, geoManque, geoRefuter, () => geoJuger(4), geoOrdre],
        4: [geoOrtho, geoMediane, geoRectifier, () => geoJuger(5), geoOrdre]
      });
    },
    'complement_capes-12'(tier) {
      return tire(tier, {
        1: [cxArgument, cxFigure, cxPuissancesI],
        2: [cxRacine, cxDisque, cxEleve, cxCritique, cxRefuter],
        3: [cxCentre, cxPolynome, cxCritique, cxManque, cxRefuter, () => cxJuger(4), cxOrdre],
        4: [cxCommunes, cxConjPuissance, cxRectifier, () => cxJuger(5), cxOrdre]
      });
    },
    'complement_capes-13'(tier) {
      return tire(tier, {
        1: [pbArbre, pbEffectifs, pbIndep],
        2: [pbManquant, pbTirages, pbEleve, pbCritique, pbRefuter],
        3: [pbTableau, pbDeuxTests, pbCritique, pbManque, pbRefuter, () => pbJuger(4), pbOrdre],
        4: [pbPrevalence, pbDeuxTests, pbRectifier, () => pbJuger(5), pbOrdre]
      });
    },
    'complement_capes-14'(tier) {
      return tire(tier, {
        1: [stBoite, stBatons, stResidu],
        2: [stKonig, stCorrection, stEleve, stCritique, stRefuter],
        3: [stReunionVar, stPointMoyen, stCritique, stManque, stRefuter, () => stJuger(4), stOrdre],
        4: [stMinimise, stDeuxValeurs, stRectifier, () => stJuger(5), stOrdre]
      });
    },
    'complement_capes-15'(tier) {
      return tire(tier, {
        1: [dnRectangles, dnPascal, dnModele],
        2: [dnVoisins, dnPoignees, dnEleve, dnCritique, dnRefuter],
        3: [dnCrible, dnSurjections, dnCritique, dnManque, dnRefuter, () => dnJuger(4), dnOrdre],
        4: [dnSolutions, dnSomme, dnSepares, dnRectifier, () => dnJuger(5), dnOrdre]
      });
    },
    'complement_capes-oral2'(tier) {
      return tire(tier, {
        1: [() => orLaicite(4), () => orPersonnes(4), () => orEntretien(4), orPresentation],
        2: [() => orAgent(4), () => orProtection(4), orQuestion, orErreur, () => orActions(4)],
        3: [() => orProtection(5), () => orAgent(5), orConduite, orErreur, () => orActions(4)],
        4: [() => orActions(5), () => orProtection(5), orConduite, orQuestion, orErreur]
      });
    },
    'complement_capes-oral2-cas'(tier) {
      return tire(tier, {
        1: [() => casTemps(4), () => casUrgence(4), () => casRelais(4)],
        2: [() => casTemps(5), () => casRelais(4), casErreur, casOrdre],
        3: [casOrdre, casErreur, () => casFamille(4), () => casTemps(5)],
        4: [() => casFamille(5), casOrdre, casErreur, () => casRelais(5)]
      });
    }
  });
})();

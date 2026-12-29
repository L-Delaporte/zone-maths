/**
 * Exercices générés supplémentaires du CAPES, compléments 01 à 07 : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Formes propres au concours : solution fausse à critiquer ou à rectifier, hypothèse manquante, contre-exemple, preuve à ordonner, erreur d'élève à prévoir.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_capes.js, lancé par test_complements_sup.js.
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

  // ===================================================================== capes-01 : équations différentielles
  const expo = (k) => (k ? `e^{${lin([[k, 't']])}}` : '1');
  const edoCoef = () => {
    const n = rnd(2, 4), k = rnd(-5, 5, [0]), m = -k * n, tn = n === 2 ? 't' : `t^{${n - 1}}`;
    return exo({
      title: 'Coefficient retrouvé à partir d\'une solution', skill: 'Vérifier qu\'une fonction est solution',
      statement: r`Soit $m$ un réel. La fonction $y : t \mapsto e^{${lin([[k, `t^${n}`]])}}$ est solution sur $\mathbb{R}$ de l'équation $y' + m\,${tn}\,y = 0$.

**Que vaut $m$ ?**`,
      answer: String(m), placeholder: 'Un entier',
      hint1: 'Dériver $y$, puis reporter dans l\'équation.', hint2: r`Si $y = e^{u}$, alors $y' = u'e^{u}$ : on peut ensuite factoriser par $y$, qui ne s'annule jamais.`,
      solution: r`$y'(t) = ${lin([[k * n, tn]])}\,e^{${lin([[k, `t^${n}`]])}} = ${lin([[k * n, tn]])}\,y(t)$.

L'équation devient $(${lin([[k * n, ''], [1, 'm']])})\,${tn}\,y(t) = 0$ pour tout réel $t$. Comme $y(t) \neq 0$, il faut $m = ${m}$.`
    });
  };

  const edoCafe = () => {
    const T0 = pick([18, 20, 22]), e = 8 * rnd(5, 9), tau = pick([4, 5, 6, 8, 10]), m = rnd(2, 3), f = T0 + e / 2 ** m;
    return exo({
      title: 'Refroidissement d\'un café', skill: 'Exploiter une solution exponentielle sans calculer la constante',
      statement: r`La température $\theta$ (en °C) d'un café vérifie $\theta' = -k(\theta - ${T0})$, où $k > 0$ et $t$ est en minutes. Au départ, elle est de $${T0 + e}$ °C ; après $${tau}$ minutes, de $${T0 + e / 2}$ °C.

**Quelle est la température après $${m * tau}$ minutes ?**`,
      answer: String(f), placeholder: 'En °C',
      hint1: r`Étudier l'écart $\theta - ${T0}$ avec la température de la pièce.`, hint2: r`Cet écart est de la forme $Ce^{-kt}$ : il est multiplié par le même nombre toutes les $${tau}$ minutes.`,
      solution: r`Les solutions sont $\theta(t) = ${T0} + Ce^{-kt}$. L'écart avec la pièce vaut $${e}$ au départ, puis $${e / 2}$ après $${tau}$ minutes : $e^{-${tau}k} = \frac{1}{2}$.

$${m * tau} = ${m} \times ${tau}$, donc l'écart après $${m * tau}$ minutes est $${e} \times \left(\frac{1}{2}\right)^${m} = ${e / 2 ** m}$.

La température est $${T0} + ${e / 2 ** m} = ${f}$ °C.`
    });
  };

  const edoInverse = () => {
    const a = rnd(-4, 4, [0]), b = Math.random() < 0.35 ? a : rnd(-4, 4, [0, a]), p = -(a + b), q = a * b;
    return exo({
      title: 'Équation retrouvée à partir de ses solutions', skill: 'Passer des racines à l\'équation caractéristique',
      statement: r`Les solutions de l'équation $y'' + py' + qy = 0$ sont les fonctions $t \mapsto ${a === b ? r`(A + Bt)${expo(a)}` : r`A${expo(a)} + B${expo(b)}`}$, avec $A, B \in \mathbb{R}$.

**Donner le couple $(p ; q)$.**`,
      answer: rep([p, q]), placeholder: '(p ; q)',
      hint1: 'Lire sur les solutions les racines de l\'équation caractéristique $r^2 + pr + q = 0$.', hint2: r`La somme des racines vaut $-p$ et leur produit $q$ ; une racine double compte deux fois.`,
      solution: r`${a === b ? r`La forme $(A + Bt)e^{rt}$ correspond à une racine double : $r = ${a}$.` : r`Les racines caractéristiques sont $${a}$ et $${b}$.`}

L'équation caractéristique est donc $${a === b ? `(${lin([[1, 'r'], [-a, '']])})^2` : `(${lin([[1, 'r'], [-a, '']])})(${lin([[1, 'r'], [-b, '']])})`} = 0$, soit $${lin([[1, 'r^2'], [p, 'r'], [q, '']])} = 0$.

$(p ; q) = ${cpl([p, q])}$.`
    });
  };

  const edoVariation = () => {
    const a = rnd(-4, 4, [0]), al = rnd(-5, 5, [0]), q = rnd(-6, 6), p = 2 * al;
    return exo({
      title: 'Variation de la constante', skill: 'Chercher une solution particulière',
      statement: r`L'équation $y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])} = ${q ? '(' : ''}${lin([[p, 't'], [q, '']])}${q ? ')' : ''}${expo(-a)}$ a une solution particulière de la forme $y_p(t) = (\alpha t^2 + \beta t)${expo(-a)}$.

**Donner le couple $(\alpha ; \beta)$.**`,
      answer: rep([al, q]), placeholder: '(α ; β)',
      hint1: r`Poser $y_p(t) = C(t)${expo(-a)}$ et reporter dans l'équation.`, hint2: r`Les termes en $C(t)$ se simplifient : il reste $C'(t)$ égal à un polynôme, dont on cherche une primitive.`,
      solution: r`$t \mapsto ${expo(-a)}$ est solution de l'équation homogène. Avec $y_p(t) = C(t)${expo(-a)}$, il reste $C'(t)${expo(-a)} = ${q ? '(' : ''}${lin([[p, 't'], [q, '']])}${q ? ')' : ''}${expo(-a)}$, donc $C'(t) = ${lin([[p, 't'], [q, '']])}$.

La primitive nulle en $0$ est $C(t) = ${lin([[al, 't^2'], [q, 't']])}$.

$(\alpha ; \beta) = ${cpl([al, q])}$.`
    });
  };

  const edoPolynome = () => {
    const a = rnd(-4, 5, [0]), u = rnd(-4, 5, [0]), v = rnd(-5, 5), p = a * u, q = u + a * v;
    return exo({
      title: 'Solution particulière affine', skill: 'Chercher une solution de la même forme que le second membre',
      statement: r`L'équation $y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])} = ${lin([[p, 't'], [q, '']])}$ a une seule solution de la forme $y_p(t) = ut + v$.

**Donner le couple $(u ; v)$.**`,
      answer: rep([u, v]), placeholder: '(u ; v)',
      hint1: r`Reporter $y_p(t) = ut + v$ et $y_p'(t) = u$ dans l'équation.`, hint2: 'Deux fonctions affines sont égales si et seulement si leurs coefficients sont égaux deux à deux.',
      solution: r`On reporte : $u ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}(ut + v) = ${lin([[p, 't'], [q, '']])}$ pour tout $t$.

• Coefficient de $t$ : $${lin([[a, 'u']])} = ${p}$, donc $u = ${u}$.

• Terme constant : $u ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'v']])} = ${q}$, donc $${lin([[a, 'v']])} = ${q - u}$ et $v = ${v}$.

$(u ; v) = ${cpl([u, v])}$.`
    });
  };

  const edoFigure = () => {
    let a, y0, l, m;
    do { a = pick([[1, 2], [1, 1], [2, 1]]); y0 = rnd(-2, 4); l = rnd(-1, 4, [0]); m = a[0] * (l - y0) / a[1]; } while (y0 === l || m % 1 || Math.abs(m) > 4 || y0 + m > 6 || y0 + m < -3);
    const y1 = y0 + m, k = a[0] / a[1], lo = Math.min(y0, y1, l, 0) - 1, hi = Math.max(y0, y1, l, 1) + 1, P = plan(-1, 6, lo, hi, 34), pts = [];
    for (let i = 0; i <= 120; i++) { const x = i / 20; pts.push([P.X(x), P.Y(l + (y0 - l) * Math.exp(-k * x))]); }
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe bleue d'une solution part du point A(0 ; ${y0}). Sa tangente en A, en rouge, passe par le point B(1 ; ${y1}). La droite horizontale d'équation y = ${l}, en vert, est l'asymptote de la courbe quand t tend vers plus l'infini.`,
      P.body + L(P.X(-1), P.Y(l), P.X(6), P.Y(l), { c: GREEN, d: '6 4', w: 1.8 }) + L(P.X(0), P.Y(y0), P.X(1), P.Y(y1), { c: RED }) + poly(pts, BLUE) + dot(P.X(0), P.Y(y0), RED) + dot(P.X(1), P.Y(y1), RED) + T(P.X(0) - 11, P.Y(y0) + (m > 0 ? 15 : -6), 'A', { c: RED }) + T(P.X(1) + 12, P.Y(y1) + (m > 0 ? -6 : 15), 'B', { c: RED }));
    return exo({
      title: 'Équation lue sur la courbe d\'une solution', skill: 'Relier une courbe à une équation du premier ordre',
      statement: r`Voici la courbe d'une solution de l'équation $y' + ay = b$, avec sa tangente $(AB)$ en $A$ et son asymptote en vert.${fig}**Donner le couple $(a ; b)$.**

*Entiers ou fractions irréductibles.*`,
      answer: rep([ft(a[0], a[1]), ft(a[0] * l, a[1])]), placeholder: '(a ; b)',
      hint1: r`Lire l'ordonnée de $A$, la pente de la tangente $(AB)$ et la limite de $y$.`, hint2: r`L'asymptote donne la solution constante $\ell = \frac{b}{a}$. En $0$, l'équation s'écrit $y'(0) = a(\ell - y(0))$.`,
      solution: r`On lit $y(0) = ${y0}$, $y'(0) = ${y1} - ${par(y0)} = ${m}$ et $\ell = ${l}$.

La solution constante vaut $\ell = \frac{b}{a}$, donc $b = a\ell$ et l'équation s'écrit $y' = a(\ell - y)$.

En $t = 0$ : $${m} = a \times (${l} - ${par(y0)}) = ${lin([[l - y0, 'a']])}$, donc $a = ${fr(a[0], a[1])}$. Puis $b = ${fr(a[0], a[1])} \times ${par(l)} = ${fr(a[0] * l, a[1])}$.`
    });
  };

  /** Dimension 0, 1 ou 2 tirée d'abord : puissances, exponentielles de 1/t et de 1/t², facteur e^{bt}, équation sans point singulier */
  const edoRaccord = () => {
    const d = rnd(0, 2), s = pick([0, 0, 0, 1, -1, 2, -2, 3]), u = s ? `(t ${pm(-s)})` : 't', v = s ? `|t ${pm(-s)}|` : '|t|';
    const quot = r`\frac{y(t)}{${s ? `t ${pm(-s)}` : 't'}}`, cotes = r`Sur $]${s} ; +\infty[$, `, gauche = r` ; sur $]-\infty ; ${s}[$, `;
    const puissance = (al, neg) => (d === 2 ? r`Comme $${al} > 1$, le quotient $${quot}$ tend vers $0$ des deux côtés : la fonction est dérivable en $${s}$ pour **tous** les réels $C$ et $D$. La dimension est $2$.`
      : d === 1 ? r`Le quotient $${quot}$ tend vers $C$ à droite et vers $-D$ à gauche : il faut $D = -C$. Une seule constante reste libre, et la dimension est $1$.`
        : neg ? r`Comme $${al} < 0$, $${v}^{${al}}$ tend vers $+\infty$ en $${s}$ : la continuité impose $C = D = 0$. Il ne reste que la fonction nulle, et la dimension est $0$.`
          : r`Comme $0 < ${al} < 1$, le quotient $${quot}$ n'a pas de limite finie dès que la constante n'est pas nulle : la fonction ne serait pas dérivable en $${s}$. Donc $C = D = 0$ et la dimension est $0$.`);
    const cas = {
      puissance: () => {
        const [k, n] = pick([[[1, -1], [1, -2], [1, -3], [2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [2, -1]], [[1, 1]], [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [3, 5], [2, 5], [3, 7]]][d]), al = fr(n, k), pu = (x) => (n === k ? x : `${x}^{${al}}`);
        return [`${lin([[k, u]])}y' = ${lin([[n, 'y']])}`, r`${cotes}$y = C\,${pu(u)}$${gauche}$y = D\,${pu(v)}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

${puissance(al, n < 0)}`];
      },
      facteur: () => {
        const n = [rnd(-3, -1), 1, rnd(2, 4)][d], b = rnd(-3, 3, [0]), pu = (x) => (n === 1 ? x : `${x}^{${n}}`);
        return [`ty' = (${lin([[b, 't'], [n, '']])})y`, r`On écrit $\frac{y'}{y} = ${b} ${n < 0 ? '-' : '+'} \frac{${Math.abs(n)}}{t}$. Sur $]0 ; +\infty[$, $y = C\,${pu('t')}${expo(b)}$ ; sur $]-\infty ; 0[$, $y = D\,${pu('|t|')}${expo(b)}$. En $t = 0$, l'équation donne $y(0) = 0$.

Le facteur $${expo(b)}$ tend vers $1$ en $0$ : seule la puissance compte. ${puissance(n, n < 0)}`];
      },
      carre: () => {
        const c = rnd(-5, 5, [0]), cote = c > 0;
        return [`${s ? u : 't'}^2y' = ${lin([[c, 'y']])}`, r`De chaque côté de $${s}$, $y$ est le produit d'une constante par $e^{${c > 0 ? '-' : ''}\frac{${Math.abs(c)}}{${s ? `t ${pm(-s)}` : 't'}}}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

À ${cote ? 'droite' : 'gauche'} de $${s}$, l'exposant tend vers $-\infty$ : $y(t)$ et le quotient $${quot}$ tendent vers $0$ pour toute valeur de la constante.

À ${cote ? 'gauche' : 'droite'} de $${s}$, l'exposant tend vers $+\infty$ : la continuité impose que la constante soit nulle.

Une seule des deux constantes est libre : la dimension est $1$.`];
      },
      cube: () => {
        const m = rnd(1, 5) * (d ? 1 : -1);
        return [`${s ? u : 't'}^3y' = ${lin([[2 * m, 'y']])}`, r`De chaque côté de $${s}$, $y$ est le produit d'une constante par $e^{${m > 0 ? '-' : ''}\frac{${Math.abs(m)}}{${s ? u : 't'}^2}}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

${d ? r`L'exposant tend vers $-\infty$ des **deux** côtés : $y(t)$ et le quotient $${quot}$ tendent vers $0$, quelles que soient les deux constantes. La fonction est dérivable en $${s}$, de dérivée nulle, et la dimension est $2$.` : r`L'exposant tend vers $+\infty$ des **deux** côtés : la continuité impose que les deux constantes soient nulles. Il ne reste que la fonction nulle, et la dimension est $0$.`}`];
      },
      reguliere: () => {
        const m = rnd(1, 9), n = rnd(-5, 5, [0]), p = Math.random() < 0.5;
        return [`(t^2 + ${m})y' = ${lin([[n, p ? 'ty' : 'y']])}`, r`Le coefficient $t^2 + ${m}$ ne s'annule jamais. L'équation équivaut à $y' = \frac{${lin([[n, p ? 't' : '']])}}{t^2 + ${m}}\,y$, linéaire, à coefficient continu sur $\mathbb{R}$ : il n'y a aucun raccordement à faire, et la dimension est $1$.`];
      }
    };
    const [eq, sol] = cas[pick([['puissance', 'puissance', 'facteur', 'cube'], ['puissance', 'facteur', 'carre', 'carre', 'reguliere'], ['puissance', 'puissance', 'facteur', 'cube']][d])]();
    return exo({
      title: 'Dimension de l\'espace des solutions après raccordement', skill: 'Étudier un raccordement en un point singulier',
      statement: r`On cherche les fonctions $y$ dérivables sur $\mathbb{R}$ **tout entier** et vérifiant $${eq}$ pour tout réel $t$.

**Quelle est la dimension de cet espace vectoriel de solutions ?**`,
      answer: String(d), placeholder: '0, 1, 2…',
      hint1: r`Le coefficient de $y'$ s'annule-t-il ? Si oui, résoudre d'abord de part et d'autre de ce point, avec deux constantes différentes $C$ et $D$.`, hint2: r`Pour quelles constantes la fonction obtenue est-elle continue, puis dérivable, au point singulier ? Étudier chaque côté séparément.`,
      solution: r`${sol}

Sans calcul, la dimension $1$ n'est garantie que pour une équation $y' + a(t)y = 0$ avec $a$ continue sur tout l'intervalle.`
    });
  };

  const edoCritique = (juste) => {
    const a = rnd(-4, 4, [0, 1]), l = rnd(-5, 5, [0]), b = a * l, y0 = rnd(-6, 6, [l, 0, b]), bad = rnd(1, 3), C = y0 - l;
    const l2 = bad === 2 ? b : l, C2 = bad === 3 ? y0 : y0 - l2, ex = expo(bad === 1 ? a : -a), eq = r`y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])}`;
    return critique({
      titre: 'équation du premier ordre', enonce: r`Résoudre $${eq} = ${b}$ avec $y(0) = ${y0}$.`,
      etapes: [r`Les solutions de l'équation homogène $${eq} = 0$ sont les fonctions $t \mapsto C${ex}$, avec $C \in \mathbb{R}$.`,
        r`La fonction constante égale à $${l2}$ est une solution particulière de l'équation complète.`,
        bad === 3 ? r`On détermine $C$ avec la solution de l'équation homogène : $y(0) = ${y0}$ donne $C = ${y0}$.` : r`Les solutions sont donc $t \mapsto ${l2} + C${ex}$, et $y(0) = ${y0}$ donne $C = ${C2}$.`,
        r`La solution cherchée est $t \mapsto ${l2} ${C2 < 0 ? '-' : '+'} ${Math.abs(C2) === 1 ? '' : Math.abs(C2)}${ex}$.`],
      fausse: bad,
      pourquoi: [r`La dérivée de $t \mapsto ${expo(a)}$ est $${lin([[a, expo(a)]])}$ : cette fonction vérifie $y' = ${lin([[a, 'y']])}$ et non $y' = ${lin([[-a, 'y']])}$.`,
        r`Pour une fonction constante, $y' = 0$ : il reste $${lin([[a, 'y']])} = ${b}$, donc $y = ${l}$ et non $${b}$.`,
        r`La condition initiale porte sur la solution de l'équation **complète**, pas sur celle de l'équation homogène. Il fallait d'abord ajouter la solution particulière.`][bad - 1],
      correction: r`Les solutions sont $t \mapsto ${l} + C${expo(-a)}$. La condition $y(0) = ${y0}$ donne $C = ${y0} - ${par(l)} = ${C}$. La solution est $t \mapsto ${l} ${C < 0 ? '-' : '+'} ${Math.abs(C) === 1 ? '' : Math.abs(C)}${expo(-a)}$.`,
      indice: 'Contrôler chaque étape en reportant la fonction proposée dans l\'équation.', indice2: 'L\'ordre compte : équation homogène, solution particulière, solution générale, et seulement alors la condition initiale.',
      juste: juste === true ? { demande: r`La bonne solution s'écrit $y(t) = \ell + Ce^{${lin([[-a, 't']])}}$. **Donner le couple $(\ell ; C)$.**`, answer: rep([l, C]), placeholder: '(ℓ ; C)' } : null
    });
  };
  const edoRectifier = () => edoCritique(true);

  const edoPerdue = () => {
    const A = rnd(-5, 5, [0]), [k, g, G1, rhs, en0] = pick([[1, '', 't', 'y^2', 0], [2, 't', 't^2', 'ty^2', 0], [3, 't^2', 't^3', 't^2y^2', 0], [1, r`\cos t`, r`\sin t`, r`y^2\cos t`, 0], [-1, r`\sin t`, r`\cos t`, r`y^2\sin t`, 1], [1, 'e^{t}', 'e^{t}', 'e^{t}y^2', 1]]);
    const a = k * A, P = lin([[A, G1]]), D = lin([[a, g]]), bad = rnd(1, 4), v = rnd(0, 1), fin = 'chacune sur un intervalle maximal où elle est définie';
    const juste3 = r`On isole $y$ : $y = \frac{-1}{${P} + K}$, là où ce dénominateur ne s'annule pas.`;
    const e2 = bad !== 2 ? r`-\frac{1}{y} = ${P} + K` : v ? r`\frac{1}{y} = ${P} + K` : r`\ln(y^2) = ${P} + K`;
    return critique({
      titre: 'équation à variables séparables', enonce: r`Déterminer toutes les solutions maximales de $y' = ${lin([[a, rhs]])}$.`,
      etapes: [bad === 1 ? r`Soit $y$ une solution. On divise par $y^2$ : $\frac{y'}{y^2} = ${D}$.` : r`La fonction nulle est solution. Par le théorème de Cauchy-Lipschitz, une autre solution ne s'annule jamais. On peut donc la diviser par $y^2$ : $\frac{y'}{y^2} = ${D}$.`,
        r`On intègre l'égalité précédente : il existe un réel $K$ tel que $${e2}$.`,
        bad === 2 ? (v ? r`On isole $y$ : $y = \frac{1}{${P} + K}$, là où ce dénominateur ne s'annule pas.` : r`On isole $y$ : $y = e^{(${P} + K)/2}$ ou $y = -e^{(${P} + K)/2}$.`)
          : bad === 3 ? (v ? r`On isole $y$ : $y = \frac{-1}{${P}} + K$, là où ce dénominateur ne s'annule pas.` : r`On isole $y$ : $y = \frac{1}{${P} + K}$, là où ce dénominateur ne s'annule pas.`) : juste3,
        bad === 1 ? `Les solutions maximales sont exactement les fonctions de cette forme, avec $K \\in \\mathbb{R}$, ${fin}.` : bad === 4 ? r`Les solutions maximales sont donc la fonction nulle et les fonctions de cette forme, avec $K \in \mathbb{R}$, toutes définies sur $\mathbb{R}$.` : `Les solutions maximales sont donc la fonction nulle et les fonctions de cette forme, avec $K \\in \\mathbb{R}$, ${fin}.`],
      fausse: bad,
      pourquoi: [r`On ne peut diviser par $y^2$ que si $y$ ne s'annule pas. Or la fonction nulle est solution : on vient de la perdre.`,
        v ? r`La dérivée de $\frac{1}{y}$ est $-\frac{y'}{y^2}$ : une primitive de $\frac{y'}{y^2}$ est donc $-\frac{1}{y}$.` : r`La dérivée de $\ln(y^2)$ est $\frac{2y'}{y}$, et non $\frac{y'}{y^2}$ : une primitive de $\frac{y'}{y^2}$ est $-\frac{1}{y}$.`,
        v ? r`L'inverse d'une somme n'est pas la somme des inverses : la constante $K$ reste au dénominateur.` : r`Le signe a été perdu : si $-\frac{1}{y} = ${P} + K$, alors $\frac{1}{y} = -(${P} + K)$.`,
        r`Certaines de ces fonctions ne sont pas définies partout : pour $K = ${en0 ? -A : 0}$, le dénominateur $${P} + K$ s'annule en $t = 0$. Une solution maximale n'est pas toujours définie sur $\mathbb{R}$.`][bad - 1],
      correction: r`La fonction nulle est solution. Comme $y \mapsto y^2$ est dérivable à dérivée continue, une autre solution ne prend jamais la valeur $0$ (Cauchy-Lipschitz). On peut alors diviser : $-\frac{1}{y} = ${P} + K$. Les solutions maximales sont la fonction nulle **et** les fonctions $t \mapsto \frac{-1}{${P} + K}$, chacune sur un intervalle maximal où son dénominateur ne s'annule pas.`,
      indice: 'À chaque étape : a-t-on le droit de faire cette opération, et le calcul est-il juste ?', indice2: 'Un diviseur ne doit pas s\'annuler. Une primitive se contrôle en dérivant. Un ensemble de définition se contrôle avec une valeur particulière de $K$.'
    });
  };

  const edoManque = () => manque([
    { s: r`$y$ est dérivable sur une partie $D$ de $\mathbb{R}$ et $y'(t) = 0$ pour tout $t \in D$.`, c: r`$y$ est constante sur $D$.`, h: [r`$D$ est un intervalle.`, r`$D$ est une partie ouverte.`, r`$D$ est une partie bornée.`, r`$y$ est bornée sur $D$.`],
      f: [
        r`Un ouvert peut être en plusieurs morceaux : sur $\mathbb{R}^*$, une fonction peut valoir $1$ d'un côté et $-1$ de l'autre, avec une dérivée nulle.`,
        r`Une partie bornée peut être en deux morceaux, comme $]-1 ; 0[ \cup ]0 ; 1[$ : la fonction peut y prendre deux valeurs différentes.`,
        r`La fonction égale à $1$ pour $t > 0$ et à $-1$ pour $t < 0$ est bornée, de dérivée nulle, et elle n'est pas constante sur $\mathbb{R}^*$.`
      ],
      p: r`Sur un intervalle, on applique les accroissements finis entre deux points. Sur $\mathbb{R}^*$, la fonction égale à $1$ pour $t > 0$ et à $-1$ pour $t < 0$ a une dérivée nulle, est bornée, et n'est pas constante.` },
    { s: r`$g$ est définie sur $\mathbb{R}$. Deux solutions de $y' = g(y)$ sur $\mathbb{R}$ sont égales en $t_0$.`, c: 'Ces deux solutions sont égales partout.', h: [r`$g$ est dérivable et sa dérivée est continue.`, r`$g$ est continue.`, r`$g$ est positive.`, r`$g$ est continue et bornée.`],
      f: [
        r`La continuité donne l'existence des solutions, pas l'unicité : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a plusieurs solutions.`,
        r`Le signe de $g$ ne suffit pas : $2\sqrt{|y|}$ est positif, et $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a plusieurs solutions.`,
        r`Borner $g$ n'assure pas l'unicité. Prenez pour $g(y)$ le plus petit des nombres $2\sqrt{|y|}$ et $1$ : deux solutions nulles en $0$ sont encore différentes ensuite.`
      ],
      p: r`C'est l'hypothèse du théorème de Cauchy-Lipschitz. La continuité ne suffit pas : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a pour solutions la fonction nulle, et la fonction égale à $t^2$ pour $t \ge 0$ et à $0$ pour $t \le 0$. Remplacer le second membre par le plus petit des nombres $2\sqrt{|y|}$ et $1$, positif, continu et borné, n'y change rien : la nouvelle équation a encore deux solutions, nulles avant $0$ et différentes après.` },
    { s: r`$m$ est une racine réelle de l'équation caractéristique $ar^2 + br + c = 0$.`, c: r`L'équation $ay'' + by' + cy = e^{mt}$ a une solution de la forme $\lambda te^{mt}$.`, h: [r`$m$ est une racine simple.`, r`$m$ est une racine double.`, r`$m$ n'est pas nul.`, r`$a$, $b$ et $c$ sont positifs.`],
      f: [
        r`Dans ce cas, $te^{mt}$ est déjà solution de l'équation homogène : le premier membre s'annule et ne peut pas donner $e^{mt}$.`,
        r`$m$ peut être non nul et racine double : pour $y'' + 2y' + y = e^{-t}$, la fonction $\lambda te^{-t}$ ne convient pas.`,
        r`Les signes ne décident pas de la multiplicité : pour $y'' + 2y' + y = e^{-t}$, tous les coefficients sont positifs, et $\lambda te^{-t}$ ne convient pas.`
      ],
      p: r`On cherche $\lambda t^ke^{mt}$, où $k$ est la multiplicité de $m$. Pour une racine double, $te^{mt}$ est déjà solution de l'équation homogène : il faut prendre $\lambda t^2e^{mt}$.` },
    { s: r`$\lambda$ et $\omega_0$ sont réels, avec $\omega_0 > 0$. La fonction $x$ est une solution quelconque de $x'' + 2\lambda x' + \omega_0^2x = 0$.`, c: r`$x(t) \to 0$ quand $t \to +\infty$.`, h: [r`$\lambda > 0$`, r`$\lambda \neq 0$`, r`$\lambda < \omega_0$`, r`$\lambda^2 = \omega_0^2$`],
      f: [
        r`Cette condition laisse passer les valeurs négatives : les solutions peuvent alors devenir de plus en plus grandes.`,
        r`Cette condition laisse passer $\lambda = 0$ : $\cos(\omega_0t)$ est alors solution et ne tend pas vers $0$.`,
        r`Cette égalité laisse passer $\lambda = -\omega_0$ : $e^{\omega_0t}$ est alors solution et tend vers $+\infty$.`
      ],
      p: r`Si $\lambda > 0$, les deux racines caractéristiques ont une partie réelle strictement négative : leur somme est $-2\lambda$ et leur produit $\omega_0^2$. Pour $\lambda = 0$, $\cos(\omega_0t)$ ne tend pas vers $0$. Pour $\lambda < 0$, il y a des solutions non bornées.` }
  ], 'Chercher un exemple où la conclusion est fausse, puis regarder quelle hypothèse il ne vérifie pas.', 'Une hypothèse trop faible laisse passer un contre-exemple : tester chaque proposition sur les exemples du cours.');

  const edoJuger = (n) => juger({
    titre: 'Équations différentielles : juger des affirmations', sujet: r`$a$ et $b$ désignent des fonctions continues sur un intervalle $I$, et $(E)$ l'équation $y' + a(t)y = b(t)$.`,
    indice: 'Pour chaque affirmation, chercher le théorème du cours, ou un exemple simple qui la contredit.', indice2: 'L\'ensemble des solutions d\'une équation homogène est un espace vectoriel ; avec un second membre, ce n\'est plus le cas.'
  }, [
    [r`La différence de deux solutions de $(E)$ est solution de l'équation homogène.`, r`On soustrait les deux égalités : les seconds membres $b(t)$ se simplifient.`],
    [r`Si $y_1$ et $y_2$ sont solutions de $(E)$, alors $\frac{y_1 + y_2}{2}$ aussi.`, r`Le second membre obtenu est $\frac{b + b}{2} = b$ : les solutions forment un espace affine.`],
    [r`Pour $t_0 \in I$ et $y_0 \in \mathbb{R}$, une seule solution de $(E)$ vérifie $y(t_0) = y_0$.`, r`C'est le théorème de structure : $a$ et $b$ sont continues sur l'intervalle $I$.`],
    [r`Toutes les solutions de $y'' + 4y = 0$ sont bornées sur $\mathbb{R}$.`, r`Ce sont les fonctions $A\cos(2t) + B\sin(2t)$, majorées en valeur absolue par $|A| + |B|$.`],
    [r`Une solution non nulle de $y' + a(t)y = 0$ ne s'annule jamais.`, r`Elle s'écrit $Ce^{-A(t)}$ avec $C \neq 0$, et une exponentielle n'est jamais nulle.`]
  ], [
    [r`Si $b$ n'est pas la fonction nulle, la somme de deux solutions de $(E)$ est encore solution de $(E)$.`, r`Le second membre obtenu est $2b(t)$, différent de $b(t)$ dès que $b(t) \neq 0$.`],
    [r`Toute solution maximale de $y' = y^2$ est définie sur $\mathbb{R}$.`, r`La solution égale à $1$ en $0$ est $t \mapsto \frac{1}{1 - t}$, définie seulement sur $]-\infty ; 1[$.`],
    [r`Les solutions sur $\mathbb{R}$ de $ty' = 2y$ forment une droite vectorielle.`, r`On peut choisir $Ct^2$ à droite de $0$ et $Dt^2$ à gauche : la dimension est $2$.`],
    [r`La fonction nulle est la seule solution de $y'' + y = 0$ telle que $y(0) = y(\pi) = 0$.`, r`Toutes les fonctions $\lambda\sin t$ conviennent : ces deux conditions ne sont pas des conditions initiales.`],
    [r`Toutes les solutions de $y'' + y = \cos t$ sont bornées sur $\mathbb{R}$.`, r`$t \mapsto \frac{t}{2}\sin t$ est une solution non bornée : c'est une résonance.`],
    [r`Pour toutes matrices carrées $A$ et $B$ de même taille, $e^{A + B} = e^Ae^B$.`, r`Il suffit que $A$ et $B$ commutent, mais l'égalité est fausse en général.`]
  ], n);

  const edoOrdre = () => pick([
    () => preuve('solutions de l\'équation homogène', r`Soit $I$ un intervalle, $a$ continue sur $I$, $A$ une primitive de $a$ et $y$ une solution de $y' + a(t)y = 0$ sur $I$. On veut démontrer que $y = Ce^{-A}$, avec $C$ constante.`, [
      r`On pose $z = ye^{A}$. Cette fonction est dérivable sur $I$, comme produit de fonctions dérivables.`,
      r`On calcule la dérivée de $z$ : $z' = y'e^{A} + ay\,e^{A} = (y' + ay)e^{A}$.`,
      r`Dans cette dérivée, la parenthèse est nulle car $y$ est solution. Donc $z' = 0$.`,
      r`Une fonction de dérivée nulle sur un **intervalle** est constante : il existe $C$ tel que $z = C$.`,
      r`On remplace $z$ par son expression : $ye^{A} = C$, donc $y = Ce^{-A}$.`
    ], r`On multiplie par $e^{A}$ pour faire apparaître la dérivée d'un produit. L'hypothèse « intervalle » sert à un seul endroit : dérivée nulle, donc fonction constante.`),
    () => preuve('structure de l\'ensemble des solutions', r`Soit $y_p$ une solution de $(E) : y' + a(t)y = b(t)$. On veut démontrer que les solutions de $(E)$ sont exactement les fonctions $y_p + h$, où $h$ est solution de l'équation homogène.`, [
      r`Soit $y$ une solution quelconque de $(E)$. On a donc deux égalités : $y' + ay = b$ et $y_p' + ay_p = b$.`,
      r`On soustrait ces deux égalités : $(y - y_p)' + a(y - y_p) = 0$.`,
      r`Donc $h = y - y_p$ est solution de l'équation homogène, et $y = y_p + h$. Un premier sens est démontré.`,
      r`Pour l'autre sens, on part d'une solution $h$ de l'équation homogène et on calcule $(y_p + h)' + a(y_p + h)$.`,
      r`Par linéarité, cette expression est égale à $(y_p' + ay_p) + (h' + ah) = b$ : $y_p + h$ est bien solution de $(E)$.`
    ], 'Les deux sens sont nécessaires. Le premier dit qu\'il n\'y a pas d\'autre solution, le second que toutes ces fonctions conviennent.'),
    () => preuve('solutions d\'un système linéaire', r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ et $Y$ une solution de $Y' = AY$ sur $\mathbb{R}$. On veut démontrer que $Y(t) = e^{tA}Y(0)$.`, [
      r`On pose $Z(t) = e^{-tA}Y(t)$.`,
      r`On dérive ce produit : $Z'(t) = -Ae^{-tA}Y(t) + e^{-tA}Y'(t)$.`,
      r`On remplace $Y'(t)$ par $AY(t)$. Comme $A$ et $e^{-tA}$ commutent, les deux termes s'annulent : $Z'(t) = 0$.`,
      r`Donc $Z$ est constante, égale à $Z(0) = Y(0)$ : $e^{-tA}Y(t) = Y(0)$.`,
      r`On multiplie cette dernière égalité à gauche par $e^{tA}$, inverse de $e^{-tA}$ : $Y(t) = e^{tA}Y(0)$.`
    ], r`C'est la même idée que pour $y' + ay = 0$ : on multiplie par l'inverse de la solution attendue, et on montre que le résultat est constant.`)
  ])();

  const edoCritiqueRegime = () => {
    const [m, k] = pick([[1, 4], [1, 9], [1, 16], [1, 25], [2, 8], [2, 18], [3, 12], [4, 9], [2, 32], [5, 20], [4, 25], [3, 27], [1, 36], [2, 50], [9, 16]]), c = 2 * Math.sqrt(m * k);
    return exo({
      title: 'Amortissement critique', skill: 'Discuter une équation du second ordre selon un paramètre',
      statement: r`Un ressort avec frottement vérifie $${lin([[m, "x''"]])} + cx' + ${k}x = 0$, avec $c > 0$. Quand $c$ est petit, il oscille ; quand $c$ est grand, il revient à l'équilibre sans osciller.

**Quelle est la plus petite valeur de $c$ pour laquelle il n'oscille plus ?**`,
      answer: String(c), placeholder: 'Un entier',
      hint1: 'Écrire l\'équation caractéristique et son discriminant en fonction de $c$.', hint2: 'Il y a des oscillations si et seulement si les racines ne sont pas réelles, donc si le discriminant est strictement négatif.',
      solution: r`L'équation caractéristique est $${lin([[m, 'r^2']])} + cr + ${k} = 0$, de discriminant $\Delta = c^2 - 4 \times ${m} \times ${k} = c^2 - ${4 * m * k}$.

Il y a des oscillations si et seulement si $\Delta < 0$. Comme $c > 0$, cela équivaut à $c < \sqrt{${4 * m * k}} = ${c}$.

Pour $c = ${c}$, la racine est double : c'est le régime critique, sans oscillation.`
    });
  };

  const edoSysteme = () => {
    let a, b, p, q, c1, c2, A, X0;
    do {
      a = rnd(-3, 4, [0]); b = rnd(-3, 4, [0, a]); p = rnd(-2, 2); q = rnd(-2, 2, [0]); c1 = rnd(-3, 3, [0]); c2 = rnd(-3, 3, [0]); const w = p * q + 1;
      A = [[a * w - b * p * q, q * (b - a)], [p * w * (a - b), b * w - a * p * q]]; X0 = [c1 + c2 * q, c1 * p + c2 * w];
    } while (A.flat().some((x) => !x || Math.abs(x) > 15));
    const eq = (l) => lin([[l[0], 'x'], [l[1], 'y']]);
    return exo({
      title: 'Système différentiel avec conditions initiales', skill: 'Diagonaliser pour résoudre un système',
      statement: r`Les fonctions $x$ et $y$ vérifient
$$\begin{cases} x' = ${eq(A[0])} \\ y' = ${eq(A[1])} \end{cases} \qquad \text{avec } x(0) = ${X0[0]} \text{ et } y(0) = ${X0[1]}.$$

On admet que $x(t) = \alpha ${expo(a)} + \beta ${expo(b)}$. **Donner le couple $(\alpha ; \beta)$.**`,
      answer: rep([c1, c2 * q]), placeholder: '(α ; β)',
      hint1: r`On peut diagonaliser la matrice du système, ou écrire deux conditions sur $\alpha$ et $\beta$ en $t = 0$.`, hint2: r`La première équation du système donne $x'(0)$. Or $x'(0) = ${lin([[a, r`\alpha`], [b, r`\beta`]])}$ et $x(0) = \alpha + \beta$.`,
      solution: r`La matrice du système a pour valeurs propres $${a}$ et $${b}$ (trace $${a + b}$, déterminant $${a * b}$), ce qui explique la forme donnée.

En $t = 0$ : $\alpha + \beta = ${X0[0]}$. La première équation donne $x'(0) = ${par(A[0][0])} \times ${par(X0[0])} + ${par(A[0][1])} \times ${par(X0[1])} = ${a * c1 + b * c2 * q}$, donc $${lin([[a, r`\alpha`], [b, r`\beta`]])} = ${a * c1 + b * c2 * q}$.

On résout ces deux équations : $\alpha = ${c1}$ et $\beta = ${c2 * q}$.`
    });
  };

  const edoSecondMembre = () => {
    const m = rnd(-3, 3, [0]), dbl = Math.random() < 0.4, s = dbl ? m : rnd(-4, 4, [m, 0]), la = rnd(-4, 4, [0]), b = -(m + s), c = m * s, k = dbl ? 2 * la : la * (m - s), e = dbl ? 2 : 1;
    return exo({
      title: 'Second membre exponentiel et racine caractéristique', skill: 'Adapter la forme de la solution particulière à la multiplicité',
      statement: r`L'équation $${lin([[1, "y''"], [b, "y'"], [c, 'y']])} = ${lin([[k, expo(m)]])}$ a une solution particulière de la forme $y_p(t) = \lambda t^n${expo(m)}$, avec $\lambda \in \mathbb{R}$ et $n \in \{0 ; 1 ; 2\}$.

**Donner le couple $(\lambda ; n)$.**`,
      answer: rep([la, e]), placeholder: '(λ ; n)',
      hint1: r`Chercher les racines de l'équation caractéristique et regarder si $${m}$ en est une.`, hint2: r`L'exposant $n$ est la multiplicité de $${m}$ comme racine caractéristique. Il reste ensuite à reporter $y_p$ dans l'équation.`,
      solution: r`L'équation caractéristique $${lin([[1, 'r^2'], [b, 'r'], [c, '']])} = 0$ ${dbl ? r`a une racine double : $${m}$. Donc $n = 2$.` : r`a pour racines $${m}$ et $${s}$. Le nombre $${m}$ est racine **simple**, donc $n = 1$.`}

${dbl ? r`Avec $y_p = \lambda t^2${expo(m)}$, les termes en $t^2$ et en $t$ disparaissent. Il reste $2\lambda ${expo(m)}$, donc $2\lambda = ${k}$.` : r`Avec $y_p = \lambda t${expo(m)}$, les termes en $t$ disparaissent. Il reste $\lambda(2 \times ${par(m)}${b ? ` ${pm(b)}` : ''})${expo(m)}$, donc $${lin([[m - s, r`\lambda`]])} = ${k}$.`}

$(\lambda ; n) = ${cpl([la, e])}$.`
    });
  };

  // ===================================================================== capes-02 : réduction
  const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
  const col = (v) => mat(v.map((x) => [x]));
  /** Matrice 2×2 de valeurs propres a et b, de vecteurs propres (1, p) et (q, pq + 1), à coefficients non nuls */
  const diago = (max = 14) => {
    for (;;) {
      const a = rnd(-3, 4, [0]), b = rnd(-3, 4, [0, a]), p = rnd(-2, 2), q = rnd(-2, 2), w = p * q + 1, A = [[a * w - b * p * q, q * (b - a)], [p * w * (a - b), b * w - a * p * q]];
      if (w && A.flat().every((x) => x && Math.abs(x) <= max)) return { a, b, u: [1, p], v: [q, w], A };
    }
  };

  const redSomme = () => {
    const s = rnd(-6, 9), A = [0, 1, 2].map(() => { const x = rnd(-5, 6), y = rnd(-5, 6); return [x, y, s - x - y]; });
    return exo({
      title: 'Valeur propre visible sur les lignes', skill: 'Reconnaître un vecteur propre sans calculer le polynôme caractéristique',
      statement: r`Soit $A = ${mat(A)}$. Le vecteur $X = ${col([1, 1, 1])}$ est un vecteur propre de $A$.

**Pour quelle valeur propre ?**`,
      answer: String(s), placeholder: 'Un entier',
      hint1: 'Calculer le produit $AX$.', hint2: 'Chaque coefficient de $AX$ est la somme des coefficients d\'une ligne de $A$.',
      solution: r`Chaque coefficient de $AX$ est la somme d'une ligne de $A$. Les trois sommes valent $${s}$, donc $AX = ${s ? `${lin([[s, 'X']])}` : '0'}$.

Comme $X \neq 0$, $${s}$ est une valeur propre de $A$.${s ? '' : ' La matrice $A$ n\'est donc pas inversible.'}`
    });
  };

  const redCombi = () => {
    const d = diago(9), c1 = rnd(-3, 3, [0]), c2 = rnd(-3, 3, [0]), w = [0, 1].map((i) => c1 * d.a * d.u[i] + c2 * d.b * d.v[i]);
    return exo({
      title: 'Image d\'une combinaison de vecteurs propres', skill: 'Utiliser la linéarité sur des vecteurs propres',
      statement: r`Une matrice $A$ vérifie $AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$, avec $U = ${col(d.u)}$ et $V = ${col(d.v)}$.

**Calculer $A(${lin([[c1, 'U'], [c2, 'V']])})$ sans chercher la matrice $A$.** Donner ses deux coefficients dans un couple.`,
      answer: rep(w), placeholder: '(x ; y)',
      hint1: r`Développer : $A(${lin([[c1, 'U'], [c2, 'V']])}) = ${lin([[c1, 'AU'], [c2, 'AV']])}$.`, hint2: 'Remplacer ensuite $AU$ et $AV$ par leurs valeurs, puis calculer avec les coordonnées.',
      solution: r`Par linéarité, $A(${lin([[c1, 'U'], [c2, 'V']])}) = ${lin([[c1, 'AU'], [c2, 'AV']])} = ${lin([[c1 * d.a, 'U'], [c2 * d.b, 'V']])}$.

On calcule : $${lin([[c1 * d.a, 'U'], [c2 * d.b, 'V']])} = ${col(w)}$.

Le couple cherché est $${cpl(w)}$.`
    });
  };

  const redTrace = () => {
    let A, l; do { l = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)]; const p = rnd(-2, 2, [0]), q = rnd(-2, 2, [0]), P = [[1, p, 0], [0, 1, q], [0, 0, 1]], Q = [[1, -p, p * q], [0, 1, -q], [0, 0, 1]], R = [[1, 0, 0], [1, 1, 0], [0, 1, 1]], S = [[1, 0, 0], [-1, 1, 0], [1, -1, 1]]; A = fois(fois(fois(R, P), [[l[0], 0, 0], [0, l[1], 0], [0, 0, l[2]]]), fois(Q, S)); } while (A.flat().some((x) => Math.abs(x) > 25) || !A[1][1] || !A[2][2]);
    const t = l[0] + l[1] + l[2];
    return exo({
      title: 'Troisième valeur propre', skill: 'Utiliser la trace',
      statement: r`La matrice $A = ${mat(A)}$ a pour polynôme caractéristique $(X - \lambda)(X - \mu)(X - \nu)$. Un calcul a déjà donné $\lambda = ${l[0]}$ et $\mu = ${l[1]}$.

**Que vaut $\nu$ ?**`,
      answer: String(l[2]), placeholder: 'Un entier',
      hint1: 'Aucun déterminant n\'est nécessaire.', hint2: 'La trace est la somme des valeurs propres, comptées avec leur multiplicité.',
      solution: r`Les coefficients diagonaux ont pour somme $${par(A[0][0])} + ${par(A[1][1])} + ${par(A[2][2])} = ${t}$ : c'est la trace.

La trace est aussi $\lambda + \mu + \nu$. Donc $\nu = ${t} - ${par(l[0])} - ${par(l[1])} = ${l[2]}$.`
    });
  };

  const redInverse = () => {
    const a = rnd(-6, 6, [0]), q = pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), sx = [1, q], sy = [-a, q];
    return exo({
      title: 'Inverse tiré d\'un polynôme annulateur', skill: 'Calculer un inverse sans système linéaire',
      statement: r`Une matrice carrée $A$, qui n'est pas de la forme $\lambda I$, vérifie $${lin([[1, 'A^2'], [-a, 'A'], [-q, 'I']])} = 0$.

Alors $A$ est inversible et $A^{-1} = xA + yI$. **Donner le couple $(x ; y)$.**

*Entiers ou fractions irréductibles.*`,
      answer: rep([ft(...sx), ft(...sy)]), placeholder: '(x ; y)',
      hint1: 'Isoler le terme en $I$, puis factoriser par $A$ dans l\'autre membre.', hint2: r`Si $A \times B = I$, alors $A$ est inversible et $B = A^{-1}$.`,
      solution: r`On isole $I$ : $${lin([[1, 'A^2'], [-a, 'A']])} = ${lin([[q, 'I']])}$, donc $A(${lin([[1, 'A'], [-a, 'I']])}) = ${lin([[q, 'I']])}$.

${q === 1 ? '' : r`On divise par $${q}$ : $A \times \left[${q === -1 ? '-' : fr(1, q)}(${lin([[1, 'A'], [-a, 'I']])})\right] = I$.

`}Donc $A^{-1} = ${q === 1 ? lin([[1, 'A'], [-a, 'I']]) : `${q === -1 ? '-' : fr(1, q)}(${lin([[1, 'A'], [-a, 'I']])})`}$ et $(x ; y) = \left(${fr(...sx)} ; ${fr(...sy)}\right)$.`
    });
  };

  const redSymetrie = () => {
    const n = rnd(4, 11), p = rnd(1, n - 1), m = n - p, sym = Math.random() < 0.5, k = rnd(2, 5);
    return sym ? exo({
      title: 'Dimensions des sous-espaces propres d\'une symétrie', skill: 'Relier trace et dimensions',
      statement: r`Une matrice $S \in \mathcal{M}_{${n}}(\mathbb{R})$ vérifie $S^2 = I$ et $\mathrm{tr}(S) = ${p - m}$.

**Donner le couple $(\dim \ker(S - I) ; \dim \ker(S + I))$.**`,
      answer: rep([p, m]), placeholder: '(… ; …)',
      hint1: 'Trouver un polynôme annulateur scindé à racines simples : $S$ est alors diagonalisable.', hint2: 'La somme des deux dimensions est la taille de la matrice ; la trace donne leur différence.',
      solution: r`$X^2 - 1 = (X - 1)(X + 1)$ annule $S$ et ses racines sont simples : $S$ est diagonalisable, et ses valeurs propres sont parmi $1$ et $-1$.

Avec $p = \dim \ker(S - I)$ et $q = \dim \ker(S + I)$ : $p + q = ${n}$ et $\mathrm{tr}(S) = p - q = ${p - m}$.

On trouve $p = ${p}$ et $q = ${m}$.`
    }) : exo({
      title: 'Dimensions des sous-espaces propres d\'une symétrie', skill: 'Relier trace et dimensions',
      statement: r`Une matrice $A \in \mathcal{M}_{${n}}(\mathbb{R})$ vérifie $A^2 = ${k * k}I$ et $\mathrm{tr}(A) = ${k * (p - m)}$.

**Donner le couple $(\dim \ker(A - ${k}I) ; \dim \ker(A + ${k}I))$.**`,
      answer: rep([p, m]), placeholder: '(… ; …)',
      hint1: 'Trouver un polynôme annulateur scindé à racines simples : $A$ est alors diagonalisable.', hint2: 'La somme des deux dimensions est la taille de la matrice ; la trace donne une deuxième équation.',
      solution: r`$X^2 - ${k * k} = (X - ${k})(X + ${k})$ annule $A$ et ses racines sont simples : $A$ est diagonalisable, et ses valeurs propres sont parmi $${k}$ et $-${k}$.

Avec $p = \dim \ker(A - ${k}I)$ et $q = \dim \ker(A + ${k}I)$ : $p + q = ${n}$ et $\mathrm{tr}(A) = ${k}p - ${k}q = ${k * (p - m)}$, donc $p - q = ${p - m}$.

On trouve $p = ${p}$ et $q = ${m}$.`
    });
  };

  const redCritique = () => {
    const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0, a]), bad = rnd(1, 4), p = bad === 4 && Math.random() < 0.5 ? 0 : rnd(-3, 4, [0]), q = rnd(-3, 4), s = rnd(-3, 4), A = [[a, p, q], [0, a, s], [0, 0, b]], sc = bad === 1 ? -1 : 1;
    const X = (x, e = '') => `(${lin([[1, 'X'], [-x * sc, '']])})${e}`, d = p ? 1 : 2, diag = !p, a2 = a * sc, b2 = b * sc;
    const M = mat([[0, p, q], [0, 0, s], [0, 0, b - a]]), rg = p ? 2 : 1;
    const last = [r`On conclut avec les dimensions : $1 + 1 < 3$, donc $A$ n'est pas diagonalisable.`, null,
      r`On conclut : $2 + 1 = 3$, donc $A$ est diagonalisable.`][bad === 3 ? 2 : 0];
    const e3 = bad === 1 ? r`On étudie la multiplicité : $${a2}$ est racine double et $${b2}$ racine simple.` : bad === 3 ? r`Comme $${a}$ est racine double de $\chi_A$, on a $\dim \ker(A ${pm(-a)}I) = 2$.` : r`$A ${pm(-a)}I = ${M}$ est de rang $${rg}$, donc $\dim \ker(A ${pm(-a)}I) = ${d}$.`;
    const e4 = bad === 1 ? r`Il reste à comparer les dimensions des sous-espaces propres à ces multiplicités.` : bad === 4 ? (p ? r`Le polynôme $\chi_A$ est scindé sur $\mathbb{R}$, donc $A$ est diagonalisable.` : r`Une valeur propre est double, donc $A$ n'est pas diagonalisable.`) : last;
    return critique({
      titre: 'diagonalisabilité', enonce: r`Dire si $A = ${mat(A)}$ est diagonalisable dans $\mathcal{M}_3(\mathbb{R})$.`,
      etapes: [r`$A$ est triangulaire, donc $\chi_A(X) = ${X(a, '^2')}${X(b)}$.`, bad === 2 ? r`Le spectre est $\{${a2} ; ${b2}\}$. Il a moins de $3$ éléments, donc on sait déjà que $A$ n'est pas diagonalisable.` : r`Les valeurs propres de $A$ sont donc $${a2}$ et $${b2}$.`, e3, e4],
      fausse: bad,
      pourquoi: [r`Les racines de $\chi_A$ sont les coefficients diagonaux $${a}$ et $${b}$ : les facteurs sont $(X ${pm(-a)})$ et $(X ${pm(-b)})$.`,
        r`Avoir $n$ valeurs propres distinctes est une condition **suffisante**, pas nécessaire. La matrice $2I$, par exemple, est diagonalisable avec une seule valeur propre.`,
        r`La dimension d'un sous-espace propre est seulement **inférieure ou égale** à la multiplicité de la racine. Il faut calculer le rang de $A ${pm(-a)}I$.`,
        p ? r`« Scindé » ne suffit pas : il faut aussi que chaque sous-espace propre ait pour dimension la multiplicité de la racine. Ici $\dim \ker(A ${pm(-a)}I) = 1 < 2$.` : r`Une racine double n'empêche pas la diagonalisabilité, si le sous-espace propre est de dimension $2$. C'est le cas ici.`][bad - 1],
      correction: r`$\chi_A(X) = (X ${pm(-a)})^2(X ${pm(-b)})$. La matrice $A ${pm(-a)}I = ${M}$ est de rang $${rg}$, donc $\dim \ker(A ${pm(-a)}I) = ${d}$ et la multiplicité est $2$. ${diag ? 'La somme des dimensions est $2 + 1 = 3$ : $A$ **est** diagonalisable.' : 'La somme des dimensions est $1 + 1 < 3$ : $A$ **n\'est pas** diagonalisable.'}`,
      indice: 'Lire chaque étape séparément : est-elle justifiée par un théorème exact ?', indice2: r`$A$ est diagonalisable si et seulement si $\chi_A$ est scindé **et** chaque sous-espace propre a pour dimension la multiplicité de la racine.`
    });
  };

  const redPuissance = () => {
    const d = diago(9), n = rnd(3, 5), c1 = rnd(-2, 2, [0]), c2 = rnd(-2, 2, [0]), X = [0, 1].map((i) => c1 * d.u[i] + c2 * d.v[i]), Y = [0, 1].map((i) => c1 * d.a ** n * d.u[i] + c2 * d.b ** n * d.v[i]);
    if (Y.some((y) => Math.abs(y) > 4000)) return redPuissance();
    return exo({
      title: 'Puissance d\'une matrice appliquée à un vecteur', skill: 'Choisir une base de vecteurs propres',
      statement: r`Soit $A = ${mat(d.A)}$ et $X = ${col(X)}$. Les vecteurs $U = ${col(d.u)}$ et $V = ${col(d.v)}$ sont des vecteurs propres de $A$.

**Calculer $A^${n}X$.** Donner ses deux coefficients dans un couple.`,
      answer: rep(Y), placeholder: '(x ; y)',
      hint1: 'Décomposer $X$ sur la base $(U, V)$ au lieu de calculer la puissance de la matrice.', hint2: r`Trouver les deux valeurs propres avec $AU$ et $AV$. Puis $A^${n}U = \lambda^${n}U$ et $A^${n}V = \mu^${n}V$.`,
      solution: r`$AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$ : les valeurs propres sont $${d.a}$ et $${d.b}$.

On cherche $X = \alpha U + \beta V$. On trouve $X = ${lin([[c1, 'U'], [c2, 'V']])}$.

Donc $A^${n}X = ${c1 === 1 ? '' : r`${par(c1)} \times `}${par(d.a)}^${n}U + ${c2 === 1 ? '' : r`${par(c2)} \times `}${par(d.b)}^${n}V = ${lin([[c1 * d.a ** n, 'U'], [c2 * d.b ** n, 'V']])} = ${col(Y)}$.`
    });
  };

  const redSuites = () => {
    const d = diago(12), c1 = rnd(-3, 3, [0]), c2 = d.v[0] ? rnd(-3, 3, [0]) : 1, [x, y] = [0, 1].map((i) => c1 * d.u[i] + c2 * d.v[i]), pw = (k) => `${par(k)}^n`;
    if (!d.v[0] || d.a === 1 || d.b === 1) return redSuites();
    return exo({
      title: 'Deux suites couplées', skill: 'Traduire un problème de suites par une matrice',
      statement: r`Les suites $(u_n)$ et $(v_n)$ vérifient $u_0 = ${x}$, $v_0 = ${y}$ et, pour tout $n \in \mathbb{N}$ :
$$\begin{cases} u_{n+1} = ${lin([[d.A[0][0], 'u_n'], [d.A[0][1], 'v_n']])} \\ v_{n+1} = ${lin([[d.A[1][0], 'u_n'], [d.A[1][1], 'v_n']])} \end{cases}$$

On admet que $u_n = \alpha \times ${pw(d.a)} + \beta \times ${pw(d.b)}$. **Donner le couple $(\alpha ; \beta)$.**`,
      answer: rep([c1, c2 * d.v[0]]), placeholder: '(α ; β)',
      hint1: 'Calculer $u_1$, puis écrire l\'égalité donnée pour $n = 0$ et pour $n = 1$.', hint2: r`On obtient $\alpha + \beta = u_0$ et $${lin([[d.a, r`\alpha`], [d.b, r`\beta`]])} = u_1$.`,
      solution: r`La matrice du système est $${mat(d.A)}$. Sa trace est $${d.a + d.b}$ et son déterminant $${d.a * d.b}$ : ses valeurs propres sont $${d.a}$ et $${d.b}$, ce qui explique la forme donnée.

$u_1 = ${par(d.A[0][0])} \times ${par(x)} + ${par(d.A[0][1])} \times ${par(y)} = ${d.A[0][0] * x + d.A[0][1] * y}$.

On résout $\alpha + \beta = ${x}$ et $${lin([[d.a, r`\alpha`], [d.b, r`\beta`]])} = ${d.A[0][0] * x + d.A[0][1] * y}$ : $\alpha = ${c1}$ et $\beta = ${c2 * d.v[0]}$.`
    });
  };

  const redRetrouver = () => {
    const d = diago(12);
    return exo({
      title: 'Matrice retrouvée à partir de ses éléments propres', skill: 'Reconstruire une matrice diagonalisable',
      statement: r`On cherche $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ telle que $U = ${col(d.u)}$ soit vecteur propre pour la valeur propre $${d.a}$, et $V = ${col(d.v)}$ pour la valeur propre $${d.b}$.

**Donner la matrice $A$, sous la forme $(a ; b ; c ; d)$.**`,
      answer: rep(d.A.flat()), placeholder: '(a ; b ; c ; d)',
      hint1: r`Traduire $AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$ ligne par ligne.`, hint2: r`On peut aussi écrire $A = PDP^{-1}$, où les colonnes de $P$ sont $U$ et $V$.`,
      solution: r`Avec $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$, de déterminant $1$, on a $P^{-1} = ${mat([[d.v[1], -d.v[0] + 0], [-d.u[1] + 0, d.u[0]]])}$.

$A = P${mat([[d.a, 0], [0, d.b]])}P^{-1} = ${mat([[d.u[0] * d.a, d.v[0] * d.b], [d.u[1] * d.a, d.v[1] * d.b]].map((l) => l.map((x) => x + 0)))}P^{-1} = ${mat(d.A)}$.

Contrôle : la trace vaut bien $${d.a} + ${par(d.b)} = ${d.a + d.b}$.`
    });
  };

  const redCommutant = () => {
    const k = rnd(2, 4), dims = Array.from({ length: k }, () => rnd(1, k === 4 ? 3 : 4)), n = dims.reduce((a, b) => a + b, 0), l = melange([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, k), s = dims.reduce((a, b) => a + b * b, 0);
    const f = l.map((x, i) => `${x ? `(${lin([[1, 'X'], [-x, '']])})` : 'X'}${dims[i] > 1 ? `^${dims[i]}` : ''}`).join('');
    return exo({
      title: 'Dimension du commutant', skill: 'Utiliser la stabilité des sous-espaces propres',
      statement: r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{R})$ une matrice **diagonalisable**, de polynôme caractéristique $${f}$.

**Quelle est la dimension de l'espace des matrices $M$ telles que $AM = MA$ ?**`,
      answer: String(s), placeholder: 'Un entier',
      hint1: r`Si $M$ commute avec $A$, chaque sous-espace propre de $A$ est stable par $M$.`, hint2: r`Dans une base de vecteurs propres, $M$ est diagonale par blocs. Chaque bloc de taille $d$ est quelconque : il apporte $d^2$ paramètres.`,
      solution: r`$A$ est diagonalisable, donc les sous-espaces propres ont pour dimensions les multiplicités : $${dims.join(' ; ')}$.

$M$ commute avec $A$ si et seulement si $M$ laisse stable chaque sous-espace propre : dans une base adaptée, $M$ est diagonale par blocs, avec des blocs quelconques de ces tailles.

La dimension est $${dims.map((x) => `${x}^2`).join(' + ')} = ${s}$.`
    });
  };

  const redManque = () => manque([
    { s: r`Le polynôme caractéristique de $A \in \mathcal{M}_n(\mathbb{R})$ est scindé sur $\mathbb{R}$.`, c: r`$A$ est diagonalisable.`, h: [r`Les racines de $\chi_A$ sont simples.`, r`Les racines de $\chi_A$ sont non nulles.`, r`$A$ est inversible.`, r`Les racines de $\chi_A$ sont positives.`],
      f: [
        r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a un polynôme scindé dont la racine n'est pas nulle, et elle n'est pas diagonalisable.`,
        r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, de polynôme scindé, et elle n'est pas diagonalisable : être inversible ne dit rien des sous-espaces propres.`,
        r`Le signe des valeurs propres ne donne pas la dimension des sous-espaces propres : testez $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`
      ],
      p: r`$n$ valeurs propres distinctes donnent $n$ droites propres en somme directe. Sinon, $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, avec un polynôme scindé à racines strictement positives, et n'est pas diagonalisable.` },
    { s: r`Toutes les valeurs propres complexes de $A \in \mathcal{M}_n(\mathbb{R})$ sont réelles.`, c: r`$A$ est diagonalisable dans une base orthonormée.`, h: [r`$A$ est symétrique.`, r`$A$ est inversible.`, r`$A$ est triangulaire.`, r`Les valeurs propres de $A$ sont distinctes.`],
      f: [
        r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, avec une valeur propre réelle, et elle n'est même pas diagonalisable.`,
        r`Une matrice triangulaire n'est pas toujours diagonalisable : testez $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`,
        r`$A$ est alors diagonalisable, mais pas forcément dans une base orthonormée : cherchez les vecteurs propres de $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.`
      ],
      p: r`C'est le théorème spectral. Des valeurs propres distinctes donnent une base de vecteurs propres, mais pas orthogonale en général : $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.` },
    { s: r`$u$ et $v$ sont deux endomorphismes de $E$, et $F$ est un sous-espace propre de $u$.`, c: r`$F$ est stable par $v$.`, h: [r`$u$ et $v$ commutent.`, r`$u$ et $v$ sont diagonalisables.`, r`$v$ est bijectif.`, r`$u$ et $v$ ont les mêmes valeurs propres.`],
      f: [
        r`Dans le plan, prenez deux symétries orthogonales d'axes différents, ni confondus ni perpendiculaires : chacune est diagonalisable, et déplace les axes de l'autre.`,
        r`Une rotation d'angle $\frac{\pi}{2}$ est bijective et ne laisse stable aucune droite du plan.`,
        r`Deux symétries orthogonales du plan ont les mêmes valeurs propres, $1$ et $-1$, mais leurs axes peuvent être différents.`
      ],
      p: r`Si $u(x) = \lambda x$, alors $u(v(x)) = v(u(x)) = \lambda v(x)$, donc $v(x) \in F$. Sans commutation, une rotation d'angle $\frac{\pi}{2}$ ne laisse stable aucune droite du plan.` },
    { s: r`Le polynôme $P$ annule l'endomorphisme $u$ d'un espace de dimension finie.`, c: r`$u$ est diagonalisable.`, h: [r`$P$ est scindé à racines simples.`, r`$P$ est scindé.`, r`$P$ est de degré $\dim E$.`, r`$P$ n'a pas $0$ pour racine.`],
      f: [
        r`Scindé ne suffit pas : $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
        r`Le degré ne compte pas : $(X - 1)^2$, de degré $2$, annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
        r`Cela rend seulement $u$ bijectif. $(X - 1)^2$ n'a pas $0$ pour racine et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`
      ],
      p: r`Le lemme des noyaux donne alors $E$ comme somme directe de sous-espaces propres. « Scindé » ne suffit pas : $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.` }
  ], 'Chercher une matrice $2 \\times 2$ pour laquelle la conclusion est fausse.', r`Penser à $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ : quelles propositions vérifie-t-elle ?`);

  const redRefuter = () => refuter([
    { a: 'Deux matrices carrées qui ont le même polynôme caractéristique sont semblables.', o: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$`],
      f: [
        r`Ces deux matrices sont semblables : on échange les deux vecteurs de base. Elles ne contredisent donc rien.`,
        r`Leurs polynômes caractéristiques sont $(X - 1)^2$ et $(X - 2)^2$ : l'hypothèse n'est pas vérifiée.`,
        r`Ces deux matrices ont deux valeurs propres distinctes, $1$ et $2$ : toutes deux sont semblables à la même matrice diagonale.`
      ],
      p: r`Ces deux matrices ont pour polynôme caractéristique $(X - 1)^2$, mais $P^{-1}IP = I$ : la matrice $I$ n'est semblable qu'à elle-même. Les autres paires sont formées de matrices semblables, ou de polynômes différents.` },
    { a: 'Toute matrice diagonalisable est inversible.', o: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`],
      f: [
        r`Cette matrice n'est pas inversible, mais elle n'est pas diagonalisable non plus : l'hypothèse n'est pas vérifiée.`,
        r`Cette matrice n'est pas diagonalisable : l'hypothèse n'est pas vérifiée. Elle est d'ailleurs inversible.`,
        r`Cette matrice est diagonale et inversible : elle illustre l'affirmation au lieu de la contredire.`
      ],
      p: r`Elle est diagonale, donc diagonalisable, et son déterminant est nul. $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible non plus, mais elle n'est pas diagonalisable : elle ne contredit rien.` },
    { a: 'Toute matrice inversible est diagonalisable.', o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$`],
      f: [
        r`Cette matrice n'est pas diagonalisable, mais elle n'est pas inversible non plus : l'hypothèse n'est pas vérifiée.`,
        r`Cette matrice a deux valeurs propres distinctes, $1$ et $2$ : elle est diagonalisable.`,
        r`Cette matrice n'est pas inversible, et elle est diagonale : elle ne vérifie pas l'hypothèse.`
      ],
      p: r`Son déterminant vaut $1$. Sa seule valeur propre est $1$, et le sous-espace propre est de dimension $1$ : elle n'est pas diagonalisable. Un contre-exemple doit vérifier l'hypothèse, donc être inversible.` },
    { a: 'Toute matrice réelle a au moins une valeur propre réelle.', o: [r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$`],
      f: [
        r`Cette matrice est symétrique réelle : ses valeurs propres, $1$ et $-1$, sont réelles.`,
        r`Cette matrice a $0$ pour valeur propre, qui est un réel. Elle n'est pas diagonalisable, mais ce n'est pas la question.`,
        r`Cette matrice est diagonale : ses valeurs propres se lisent sur la diagonale, et elles sont réelles.`
      ],
      p: r`Son polynôme caractéristique est $X^2 + 1$, sans racine réelle : c'est la rotation d'angle $\frac{\pi}{2}$. En dimension impaire, l'affirmation est vraie.` },
    { a: 'La somme de deux matrices diagonalisables est diagonalisable.', o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`],
      f: [
        r`Ces deux matrices sont diagonales, et leur somme aussi : elles vérifient l'affirmation.`,
        r`La première matrice n'est pas diagonalisable : l'hypothèse n'est pas vérifiée.`,
        r`Ces deux matrices sont symétriques réelles, et leur somme aussi : elle est donc diagonalisable.`
      ],
      p: r`Chacune a deux valeurs propres distinctes, $1$ et $2$, donc est diagonalisable. Leur somme $\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ ne l'est pas.` }
  ], 'Un contre-exemple doit vérifier toutes les hypothèses de l\'affirmation, et pas sa conclusion.', 'Éliminer d\'abord les exemples qui ne vérifient pas l\'hypothèse.');

  const redJuger = (n) => juger({
    titre: 'Réduction : juger des affirmations', sujet: r`$A$ et $B$ sont deux matrices quelconques de $\mathcal{M}_n(\mathbb{R})$, avec $n \ge 2$.`,
    indice: r`Tester chaque affirmation sur des matrices $2 \times 2$ simples, avant de chercher une preuve.`, indice2: r`La trace est linéaire, mais ce n'est pas un morphisme pour le produit. Une condition suffisante n'est pas toujours nécessaire.`
  }, [
    [r`$\mathrm{tr}(AB) = \mathrm{tr}(BA)$.`, r`Les deux nombres sont égaux à la somme de tous les $a_{ij}b_{ji}$.`],
    [r`$A$ et $A^{\top}$ ont le même polynôme caractéristique.`, r`$\det(XI - A^{\top}) = \det((XI - A)^{\top}) = \det(XI - A)$.`],
    [r`Si $A^2 = A$, alors $A$ est diagonalisable.`, r`$X^2 - X = X(X - 1)$ annule $A$ et il est scindé à racines simples.`],
    [r`Si $0$ n'est pas valeur propre de $A$, alors $A$ est inversible.`, r`$\ker A = \{0\}$ : en dimension finie, cela suffit.`],
    [r`Si $AB = BA$, chaque sous-espace propre de $A$ est stable par $B$.`, r`Si $AX = \lambda X$, alors $A(BX) = BAX = \lambda BX$.`],
    [r`Si $A$ est symétrique, elle est diagonalisable.`, r`C'est le théorème spectral, pour une matrice symétrique **réelle**.`]
  ], [
    [r`$\mathrm{tr}(AB) = \mathrm{tr}(A)\,\mathrm{tr}(B)$.`, r`Faux avec $A = B = I$ : $n \neq n^2$ dès que $n \ge 2$.`],
    [r`Si $A$ est diagonalisable, elle a $n$ valeurs propres distinctes.`, r`La matrice $I$ est diagonale et n'a qu'une valeur propre. La réciproque, elle, est vraie.`],
    [r`Si $\lambda$ est valeur propre de $A$ et $\mu$ de $B$, alors $\lambda + \mu$ est valeur propre de $A + B$.`, r`Faux avec les matrices diagonales de diagonales $(1 ; 0)$ et $(0 ; 1)$ : $1 + 1 = 2$, mais leur somme est $I$.`],
    [r`Si $A^2 = 0$, alors $A$ est diagonalisable.`, r`Faux si $A \neq 0$ : sa seule valeur propre est $0$, et la seule matrice diagonalisable de spectre $\{0\}$ est la matrice nulle.`],
    [r`Si $A$ est triangulaire, elle est diagonalisable.`, r`Faux avec $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. En revanche, ses valeurs propres se lisent sur la diagonale.`],
    [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, r`Faux avec les matrices diagonales de diagonales $(1 ; 0)$ et $(0 ; 1)$.`]
  ], n);

  const redOrdre = () => pick([
    () => preuve('deux sous-espaces propres', r`Soit $u$ un endomorphisme de $E$, et $\lambda \neq \mu$ deux valeurs propres de $u$. On veut démontrer que $\ker(u - \lambda\,\mathrm{id})$ et $\ker(u - \mu\,\mathrm{id})$ sont en somme directe.`, [
      r`Soit $x$ un vecteur commun aux deux noyaux.`, r`On écrit ce que cela signifie : $u(x) = \lambda x$ et $u(x) = \mu x$.`, r`On compare ces deux expressions de $u(x)$ : $(\lambda - \mu)x = 0$.`, r`Comme $\lambda - \mu \neq 0$, cette égalité donne $x = 0$.`, r`Le seul vecteur commun est donc $0$ : l'intersection est $\{0\}$ et la somme est directe.`
    ], r`Pour **deux** sous-espaces, une intersection réduite à $\{0\}$ suffit. Pour trois ou plus, il faut un raisonnement par récurrence.`),
    () => preuve('sous-espace propre stable', r`Soit $u$ et $v$ deux endomorphismes de $E$ qui commutent, et $\lambda$ une valeur propre de $u$. On veut démontrer que $F = \ker(u - \lambda\,\mathrm{id})$ est stable par $v$.`, [
      r`Soit $x \in F$. Par définition, $u(x) = \lambda x$.`, r`On calcule l'image de $v(x)$ par $u$ : comme $u$ et $v$ commutent, $u(v(x)) = v(u(x))$.`, r`On remplace $u(x)$ par $\lambda x$ dans cette égalité : $u(v(x)) = v(\lambda x)$.`, r`Par linéarité de $v$, on obtient $u(v(x)) = \lambda v(x)$.`, r`Cette dernière égalité dit que $v(x) \in F$ : $F$ est stable par $v$.`
    ], 'Pour montrer qu\'un sous-espace est stable, on part d\'un élément quelconque de ce sous-espace et on montre que son image y reste.'),
    () => preuve('vecteurs propres d\'une matrice symétrique', r`Soit $A$ une matrice symétrique réelle, $AX = \lambda X$ et $AY = \mu Y$ avec $\lambda \neq \mu$. On veut démontrer que $X$ et $Y$ sont orthogonaux.`, [
      r`On part du nombre $s = (AX)^{\top}Y$.`, r`D'une part, $AX = \lambda X$ donne $s = \lambda X^{\top}Y$.`, r`D'autre part, $s = X^{\top}A^{\top}Y$, et $A^{\top} = A$ : $s = X^{\top}AY = \mu X^{\top}Y$.`, r`On égale ces deux expressions de $s$ : $(\lambda - \mu)X^{\top}Y = 0$.`, r`Comme $\lambda \neq \mu$, on conclut que $X^{\top}Y = 0$ : les deux vecteurs sont orthogonaux.`
    ], 'On calcule le même nombre de deux façons. La symétrie de $A$ ne sert qu\'une fois, pour remplacer $A^{\\top}$ par $A$.'),
    () => preuve('multiplicité et dimension', r`Soit $u$ un endomorphisme de $E$, avec $\dim E = n$, et $\lambda$ une valeur propre, de multiplicité $m$ dans $\chi_u$. On pose $d = \dim \ker(u - \lambda\,\mathrm{id})$. On veut démontrer que $d \le m$.`, [
      r`On choisit une base $(e_1, \ldots, e_d)$ du sous-espace propre.`, r`On complète cette famille libre en une base $\mathcal{B}$ de $E$.`, r`Dans la base $\mathcal{B}$, la matrice de $u$ est $\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix}$.`, r`On calcule le polynôme caractéristique de cette matrice par blocs : $\chi_u(X) = (X - \lambda)^d\,\chi_C(X)$.`, r`Donc $(X - \lambda)^d$ divise $\chi_u$, ce qui signifie que $d \le m$.`
    ], 'La base incomplète, puis un déterminant triangulaire par blocs. L\'inégalité peut être stricte : c\'est ce qui empêche certaines matrices d\'être diagonalisables.')
  ])();

  // ===================================================================== capes-03 : séries de Fourier
  const NT = (n) => (n === 1 ? 't' : `${n}t`);
  /** a_0/2 + somme de termes [a, b, n] */
  const trigo = (c, T) => lin([[c, '']].concat(T.flatMap(([a, b, n]) => [[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])));

  const fouComplexe = () => {
    const n = rnd(1, 5), a = 2 * rnd(-4, 4), b = 2 * rnd(-4, 4, a ? [] : [0]), m = rnd(1, 6, [n]), k = rnd(-5, 5, [0]), c = rnd(-4, 4);
    return exo({
      title: 'Du coefficient réel au coefficient complexe', skill: 'Passer de $(a_n ; b_n)$ à $c_n$',
      statement: r`Soit $f(t) = ${trigo(c, [[a, b, n], [k, 0, m]].sort((x, y) => x[2] - y[2]))}$ et $c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)e^{-int}\,\mathrm{d}t$.

Le nombre $c_{${n}}$ s'écrit $x + iy$ avec $x$ et $y$ réels. **Donner le couple $(x ; y)$.**`,
      answer: rep([a / 2 + 0, -b / 2 + 0]), placeholder: '(x ; y)',
      hint1: r`Lire $a_{${n}}$ et $b_{${n}}$ sur l'expression, sans calculer d'intégrale.`, hint2: r`Pour $n \ge 1$ : $c_n = \frac{a_n - ib_n}{2}$.`,
      solution: r`$f$ est un polynôme trigonométrique : ses coefficients se lisent directement. $a_{${n}} = ${a}$ et $b_{${n}} = ${b}$.

La formule $c_n = \frac{a_n - ib_n}{2}$ donne la partie réelle $\frac{a_{${n}}}{2} = ${a / 2}$ et la partie imaginaire $-\frac{b_{${n}}}{2} = ${-b / 2 + 0}$.

$(x ; y) = ${cpl([a / 2, -b / 2 + 0])}$.`
    });
  };

  const fouLineariser = () => {
    const k = rnd(1, 4), A = 2 * rnd(-4, 4, [0]), B = rnd(-5, 5), s = Math.random() < 0.5, fn = s ? r`\sin^2` : r`\cos^2`, e = s ? -1 : 1;
    return exo({
      title: 'Coefficients obtenus par linéarisation', skill: 'Reconnaître un polynôme trigonométrique',
      statement: r`Soit $f(t) = ${lin([[A, r`${fn}(${NT(k)})`], [B, '']])}$, avec $f(t) = \frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos(nt) + b_n\sin(nt))$.

**Donner le couple $(a_0 ; a_{${2 * k}})$.**`,
      answer: rep([A + 2 * B, e * A / 2]), placeholder: '(… ; …)',
      hint1: 'Linéariser le carré au lieu de calculer des intégrales.', hint2: r`$\cos^2 x = \frac{1 + \cos(2x)}{2}$ et $\sin^2 x = \frac{1 - \cos(2x)}{2}$. Attention : le terme constant est $\frac{a_0}{2}$.`,
      solution: r`$${fn}(${NT(k)}) = \frac{1 ${s ? '-' : '+'} \cos(${2 * k}t)}{2}$, donc $f(t) = ${lin([[A / 2 + B, ''], [e * A / 2, r`\cos(${2 * k}t)`]])}$.

Le terme constant est $\frac{a_0}{2} = ${A / 2 + B}$, donc $a_0 = ${A + 2 * B}$. Le coefficient de $\cos(${2 * k}t)$ est $a_{${2 * k}} = ${e * A / 2}$.`
    });
  };

  const fouFigure = () => {
    let h; do h = [0, 1, 2, 3].map(() => rnd(-2, 4)); while (new Set(h).size < 3 || h.reduce((a, b) => a + b) % 2);
    const lo = Math.min(...h, 0) - 1, hi = Math.max(...h, 1) + 1, u = 34, w = 60, X = (i) => 26 + i * w, Y = (y) => 14 + (hi - y) * u, H = 28 + (hi - lo) * u + 16;
    let b = ''; for (let y = lo; y <= hi; y++) b += L(X(0), Y(y), X(4), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + T(X(0) - 12, Y(y) + 4, String(y), { s: 11, w: 500 });
    ['0', 'π/2', 'π', '3π/2', '2π'].forEach((t, i) => { b += L(X(i), Y(lo), X(i), Y(hi), { c: SOFT, w: 0.4 }) + T(X(i), Y(lo) + 16, t, { s: 12, w: 500 }); });
    h.forEach((y, i) => { b += L(X(i), Y(y), X(i + 1), Y(y), { c: BLUE, w: 3 }); });
    const s = h.reduce((x, y) => x + y);
    return exo({
      title: 'Coefficient lu sur un graphique', skill: 'Interpréter le terme constant comme une valeur moyenne',
      statement: r`Voici une fonction $f$, en escalier et $2\pi$-périodique, sur une période. Sa série de Fourier est $\frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos(nt) + b_n\sin(nt))$.${svg(X(4) + 24, H, `Fonction en escalier sur une période. De 0 à π/2 : valeur ${h[0]}. De π/2 à π : valeur ${h[1]}. De π à 3π/2 : valeur ${h[2]}. De 3π/2 à 2π : valeur ${h[3]}.`, b)}**Que vaut $a_0$ ?**`,
      answer: ft(s, 2), placeholder: 'Un nombre',
      hint1: r`Le terme constant $\frac{a_0}{2}$ est la valeur moyenne de $f$ sur une période.`, hint2: 'Les quatre paliers ont la même largeur : la valeur moyenne est la moyenne des quatre valeurs.',
      solution: r`Les quatre paliers ont la même largeur. La valeur moyenne est $\frac{${h.map(par).join(' + ').replace(/ \+ 0(?!\d)/g, '')}}{4} = ${fr(s, 4)}$.

C'est le terme constant $\frac{a_0}{2}$. Donc $a_0 = 2 \times ${parF(s, 4)} = ${fr(s, 2)}$.`
    });
  };

  const fouTranslate = () => {
    const n = rnd(1, 6), a = rnd(-6, 6), b = rnd(-6, 6, a ? [] : [0]), der = Math.random() < 0.5, e = n % 2 ? -1 : 1, [x, y] = der ? [n * b, -n * a] : [e * a, e * b];
    return exo({
      title: 'Coefficients d\'une fonction transformée', skill: 'Utiliser l\'effet d\'une dérivation ou d\'une translation',
      statement: r`Une fonction $f$ dérivable, de dérivée continue et $2\pi$-périodique, a pour coefficients $a_{${n}}(f) = ${a}$ et $b_{${n}}(f) = ${b}$. On pose $g(t) = ${der ? "f'(t)" : r`f(t + \pi)`}$.

**Donner le couple $(a_{${n}}(g) ; b_{${n}}(g))$.**`,
      answer: rep([x + 0, y + 0]), placeholder: '(… ; …)',
      hint1: r`Regarder ce que devient l'harmonique $${lin([[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])}$.`, hint2: der ? r`Une intégration par parties donne $c_n(f') = in\,c_n(f)$, donc $a_n(f') = n\,b_n(f)$ et $b_n(f') = -n\,a_n(f)$.` : r`$\cos(n(t + \pi)) = (-1)^n\cos(nt)$, et de même pour le sinus.`,
      solution: der ? r`Par intégration par parties, le terme entre crochets est nul par périodicité et $c_n(f') = in\,c_n(f)$. En coefficients réels : $a_n(f') = n\,b_n(f)$ et $b_n(f') = -n\,a_n(f)$.

$a_{${n}}(g) = ${n} \times ${par(b)} = ${x}$ et $b_{${n}}(g) = -${n} \times ${par(a)} = ${y + 0}$.

Contrôle : c'est bien ce que donne la dérivation de l'harmonique $${lin([[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])}$.` : r`Le changement de variable $s = t + \pi$ montre que chaque harmonique de rang $n$ est multipliée par $(-1)^n$, car $\cos(nt + n\pi) = (-1)^n\cos(nt)$ et $\sin(nt + n\pi) = (-1)^n\sin(nt)$.

Ici $n = ${n}$ et $(-1)^n = ${e}$, donc $a_{${n}}(g) = ${x + 0}$ et $b_{${n}}(g) = ${y + 0}$.`
    });
  };

  const fouParite = () => {
    const n = rnd(1, 6), a = rnd(-6, 6, [0]), b = rnd(-6, 6, [0]), p = Math.random() < 0.5;
    return exo({
      title: 'Partie paire, partie impaire', skill: 'Exploiter la parité',
      statement: r`Une fonction $f$ continue et $2\pi$-périodique a pour coefficients $a_{${n}}(f) = ${a}$ et $b_{${n}}(f) = ${b}$. On pose $g(t) = ${p ? r`3f(t) - f(-t)` : r`f(t) + 3f(-t)`}$.

**Donner le couple $(a_{${n}}(g) ; b_{${n}}(g))$.**`,
      answer: rep(p ? [2 * a, 4 * b] : [4 * a, -2 * b]), placeholder: '(… ; …)',
      hint1: r`Chercher d'abord les coefficients de $t \mapsto f(-t)$.`, hint2: r`$\cos$ est paire et $\sin$ est impaire : remplacer $t$ par $-t$ garde les $a_n$ et change les $b_n$ de signe.`,
      solution: r`Pour $h(t) = f(-t)$, on a $a_{${n}}(h) = a_{${n}}(f) = ${a}$ et $b_{${n}}(h) = -b_{${n}}(f) = ${-b}$.

Les coefficients dépendent linéairement de la fonction. ${p ? r`$a_{${n}}(g) = 3 \times ${par(a)} - ${par(a)} = ${2 * a}$ et $b_{${n}}(g) = 3 \times ${par(b)} - ${par(-b)} = ${4 * b}$.` : r`$a_{${n}}(g) = ${a} + 3 \times ${par(a)} = ${4 * a}$ et $b_{${n}}(g) = ${b} + 3 \times ${par(-b)} = ${-2 * b}$.`}`
    });
  };

  const fouCritique = () => {
    const al = rnd(-6, 7, [0]), bad = rnd(1, 3), at = lin([[al, 't']]), A2 = al * al;
    const int = al * al === 1 ? r`t^2` : r`${A2}t^2`, S = A2 % 3 ? r`\frac{${A2 === 1 ? '' : A2}\pi^2}{3}` : r`${A2 / 3 === 1 ? '' : A2 / 3}\pi^2`;
    return critique({
      titre: 'calcul d\'une somme par Parseval', enonce: r`On note $f$ la fonction $2\pi$-périodique égale à $${at}$ sur $]-\pi ; \pi[$ et à $0$ en $\pi$. Calculer $\sum_{n \ge 1} \frac{1}{n^2}$ à l'aide de $f$.`,
      etapes: [bad === 1 ? r`$f$ est impaire, donc $b_n = 0$ pour tout $n \ge 1$ : seuls les $a_n$ sont à calculer.` : r`$f$ est impaire, donc $a_n = 0$ pour tout $n$ : seuls les $b_n$ sont à calculer.`,
        bad === 1 ? r`Il reste à intégrer $${at}\cos(nt)$ par parties, puis à reporter les coefficients dans l'égalité de Parseval.` : bad === 2 ? r`Une intégration par parties donne $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$. Comme $\sum b_n^2$ converge, $f$ est la somme de sa série de Fourier en tout point et $f$ est continue sur $\mathbb{R}$.` : r`Une intégration par parties donne $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$.`,
        bad === 3 ? r`L'égalité de Parseval s'écrit $\frac{1}{2\pi}\int_{-\pi}^{\pi} ${int}\,\mathrm{d}t = \sum_{n \ge 1} b_n^2$.` : r`L'égalité de Parseval s'écrit $\frac{1}{2\pi}\int_{-\pi}^{\pi} ${int}\,\mathrm{d}t = \frac{1}{2}\sum_{n \ge 1} b_n^2$.`,
        bad === 3 ? r`Donc $${S} = ${4 * A2}\sum_{n \ge 1} \frac{1}{n^2}$, et la somme cherchée vaut $\frac{\pi^2}{12}$.` : bad === 1 ? r`On isole enfin la somme $\sum_{n \ge 1} \frac{1}{n^2}$ dans cette égalité.` : r`Donc $${S} = ${2 * A2}\sum_{n \ge 1} \frac{1}{n^2}$, et la somme cherchée vaut $\frac{\pi^2}{6}$.`],
      fausse: bad,
      pourquoi: [r`C'est l'inverse : pour une fonction impaire, $f(t)\cos(nt)$ est impaire et ce sont les $a_n$ qui sont nuls.`,
        r`La convergence de $\sum b_n^2$ n'entraîne pas la continuité de $f$. Ici $f$ est discontinue en $\pi$, donc sa série de Fourier ne converge pas normalement. L'égalité de Parseval, elle, ne demande que $f$ continue par morceaux.`,
        r`Il manque le facteur $\frac{1}{2}$ : la valeur moyenne de $\sin^2(nt)$ sur une période est $\frac{1}{2}$.`][bad - 1],
      correction: r`$f$ est impaire : $a_n = 0$ et $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$. Parseval donne $${S} = \frac{1}{2}\sum_{n \ge 1} \frac{${4 * A2}}{n^2}$, donc $\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
      indice: r`Vérifier d'abord la parité, puis chaque facteur de l'égalité de Parseval, et enfin les affirmations sur la convergence.`, indice2: r`Égalité de Parseval : $\frac{1}{2\pi}\int_{-\pi}^{\pi} |f|^2 = \frac{a_0^2}{4} + \frac{1}{2}\sum_{n \ge 1}(a_n^2 + b_n^2)$.`
    });
  };

  const fouApprox = () => {
    const c = rnd(-4, 4), N = rnd(1, 2), T0 = [1, 2, 3, 4].map((n) => [rnd(-4, 4), rnd(-4, 4), n]);
    T0[3][0] = 2 * rnd(-2, 2, [0]); T0[3][1] = 2 * rnd(-2, 2);
    const reste = T0.filter((t) => t[2] > N), s = reste.reduce((x, [a, b]) => x + a * a + b * b, 0);
    if (s % 2 || !reste.length) return fouApprox();
    return exo({
      title: 'Meilleure approximation en moyenne quadratique', skill: 'Voir une somme partielle comme une projection orthogonale',
      statement: r`Soit $f(t) = ${trigo(c, T0)}$. Pour un polynôme trigonométrique $P$, on pose $E(P) = \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(t) - P(t)|^2\,\mathrm{d}t$.

**Quelle est la plus petite valeur de $E(P)$ quand $P$ est de degré au plus $${N}$ ?**`,
      answer: String(s / 2), placeholder: 'Un entier',
      hint1: r`La meilleure approximation est la somme partielle $S_{${N}}(f)$ : c'est une projection orthogonale.`, hint2: r`Il reste à calculer la moyenne du carré de $f - S_{${N}}(f)$ avec l'égalité de Parseval : chaque harmonique compte pour $\frac{a_n^2 + b_n^2}{2}$.`,
      solution: r`Le minimum est atteint pour $P = S_{${N}}(f)$, projeté orthogonal de $f$. La différence $f - S_{${N}}(f)$ contient seulement les harmoniques de rang supérieur à $${N}$.

L'égalité de Parseval donne : $E = \frac{1}{2}(${reste.flatMap(([a, b]) => [a, b]).filter((x) => x).map((x) => `${par(x)}^2`).join(' + ')}) = \frac{${s}}{2} = ${s / 2}$.`
    });
  };

  const fouOscillateur = () => {
    const k = pick([2, 3, 5, 6, 7, 8, 10, 11, 12]), n = rnd(1, 4), A = rnd(-9, 9, [0]), sn = Math.random() < 0.5, d = k - n * n;
    return exo({
      title: 'Réponse périodique d\'un oscillateur', skill: 'Résoudre une équation différentielle harmonique par harmonique',
      statement: r`Soit $f$ une fonction continue et $2\pi$-périodique, avec $${sn ? 'b' : 'a'}_{${n}}(f) = ${A}$. L'équation $y'' + ${k}y = f$ a une seule solution $2\pi$-périodique $y$.

**Que vaut $${sn ? 'b' : 'a'}_{${n}}(y)$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(A, d), placeholder: 'Un nombre',
      hint1: r`Écrire l'égalité des coefficients de rang $${n}$ des deux membres.`, hint2: r`Dériver deux fois multiplie l'harmonique de rang $n$ par $-n^2$.`,
      solution: r`Dériver deux fois multiplie le coefficient de rang $${n}$ par $-${n}^2 = -${n * n}$.

L'égalité des coefficients donne $(-${n * n} + ${k})\,${sn ? 'b' : 'a'}_{${n}}(y) = ${A}$, soit $${lin([[d, `${sn ? 'b' : 'a'}_{${n}}(y)`]])} = ${A}$.

Donc $${sn ? 'b' : 'a'}_{${n}}(y) = ${fr(A, d)}$. Le nombre $${k}$ n'est pas un carré d'entier : on ne divise jamais par $0$, et il n'y a pas de résonance.`
    });
  };

  const fouEnergie = () => {
    let a, E, tot, seuil, N;
    do { a = [rnd(5, 9), rnd(2, 6), rnd(1, 5), rnd(1, 3), rnd(1, 2)]; E = a.map((x) => x * x); tot = E.reduce((x, y) => x + y); seuil = pick([80, 90, 95]); let s = 0; N = 0; while (100 * s < seuil * tot) s += E[N++]; } while (N < 2 || N > 4 || E.slice(0, N).reduce((x, y) => x + y) * 100 === seuil * tot);
    const cum = E.map((_, i) => E.slice(0, i + 1).reduce((x, y) => x + y));
    return exo({
      title: 'Nombre d\'harmoniques à garder', skill: 'Lire l\'égalité de Parseval comme un bilan d\'énergie',
      statement: r`Un signal est $f(t) = ${lin(a.map((x, i) => [x, r`\sin(${NT(i + 1)})`]))}$. Son énergie est $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)^2\,\mathrm{d}t$.

**Combien d'harmoniques faut-il garder, dans l'ordre des rangs, pour conserver au moins $${seuil}\,\%$ de l'énergie ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`L'harmonique $b_n\sin(nt)$ apporte l'énergie $\frac{b_n^2}{2}$.`, hint2: 'Comparer les sommes partielles des $b_n^2$ à la somme totale : le facteur $\\frac{1}{2}$ disparaît dans le rapport.',
      solution: r`L'égalité de Parseval donne une énergie totale $\frac{1}{2}(${E.join(' + ')}) = \frac{${tot}}{2}$. Il faut donc une somme de carrés au moins égale à $\frac{${seuil}}{100} \times ${tot} = ${nb(seuil * tot / 100)}$.

Sommes partielles des carrés : $${cum.join(' ; ')}$.

$${cum[N - 2]}$ ne suffit pas, $${cum[N - 1]}$ suffit : il faut garder $${N}$ harmoniques.`
    });
  };

  const fouManque = () => manque([
    { s: r`$f$ est $2\pi$-périodique et continue par morceaux.`, c: r`En tout réel $t$, la série de Fourier de $f$ converge vers $\frac{1}{2}(f(t^+) + f(t^-))$.`, h: [r`$f$ est dérivable par morceaux, à dérivée continue par morceaux.`, r`$f$ est bornée.`, r`$f$ est paire.`, r`$f$ a une valeur moyenne nulle.`],
      f: [
        r`Une fonction $2\pi$-périodique et continue par morceaux est déjà bornée : cette condition n'apporte rien de nouveau.`,
        r`La parité annule les $b_n$, mais elle ne dit rien de la régularité de $f$, dont dépend la convergence en un point.`,
        r`La valeur moyenne ne change que $a_0$ : lui imposer d'être nulle n'aide pas la série à converger.`
      ],
      p: r`C'est l'hypothèse du théorème de Dirichlet. Une fonction continue par morceaux est déjà bornée : cela n'apporte rien. Il existe même des fonctions continues dont la série de Fourier diverge en un point.` },
    { s: r`$f$ est $2\pi$-périodique, dérivable par morceaux à dérivée continue par morceaux.`, c: r`La série de Fourier de $f$ converge **normalement** vers $f$ sur $\mathbb{R}$.`, h: [r`$f$ est continue sur $\mathbb{R}$.`, r`$f$ est impaire.`, r`$f$ est bornée.`, r`$f$ est positive.`],
      f: [
        r`Le créneau est impair et présente un saut : une série normalement convergente aurait pourtant une somme continue.`,
        r`Cette condition est déjà vérifiée. Le créneau est borné, et sa série de Fourier ne converge pas normalement.`,
        r`Ajoutez $2$ au créneau : la fonction obtenue est positive, avec les mêmes sauts, donc sans convergence normale.`
      ],
      p: r`Une convergence normale donne une somme continue : si $f$ a un saut, c'est impossible. Le créneau est impair et borné, et sa série de Fourier ne converge pas normalement.` },
    { s: r`$f$ et $g$ sont $2\pi$-périodiques et ont les mêmes coefficients de Fourier.`, c: r`$f = g$.`, h: [r`$f$ et $g$ sont continues.`, r`$f$ et $g$ sont continues par morceaux.`, r`$f$ et $g$ sont bornées.`, r`$f$ et $g$ sont paires.`],
      f: [
        r`En changeant la valeur de $f$ en un seul point, on obtient une autre fonction continue par morceaux, avec les mêmes coefficients.`,
        r`Changer la valeur de $f$ en un point ne change aucun coefficient et laisse la fonction bornée : on n'a donc pas $f = g$.`,
        r`Changez la valeur de $f$ en $0$ seulement : la fonction reste paire et ses coefficients ne changent pas.`
      ],
      p: r`Parseval appliqué à $f - g$ donne $\int |f - g|^2 = 0$. Avec la continuité, $f - g = 0$. Sinon, on peut changer la valeur de $f$ en un point sans changer aucun coefficient.` },
    { s: r`$f$ est $2\pi$-périodique et dérivable, et $c_n(f)$ désigne son coefficient de rang $n$.`, c: r`$c_n(f') = in\,c_n(f)$ pour tout $n \in \mathbb{Z}$.`, h: [r`$f'$ est continue.`, r`$f$ est de valeur moyenne nulle.`, r`$f$ est impaire.`, r`$f$ est positive.`],
      f: [
        r`La moyenne de $f$ n'intervient pas dans l'intégration par parties : le terme entre crochets s'annule par périodicité.`,
        r`La parité n'intervient pas dans l'intégration par parties. Demandez-vous plutôt ce qu'il faut pour pouvoir intégrer $f'$.`,
        r`Le signe de $f$ n'intervient pas dans l'intégration par parties. Quelle condition porte sur $f'$ ?`
      ],
      p: r`On fait une intégration par parties : il faut pouvoir intégrer $f'$. Le terme entre crochets est nul parce que $f$ est périodique, sans condition sur sa moyenne ni sa parité.` }
  ], 'Se demander où la démonstration du résultat utilise l\'hypothèse ajoutée.', r`Tester chaque proposition sur le créneau, qui vaut $1$ sur $]0 ; \pi[$ et $-1$ sur $]-\pi ; 0[$.`);

  const fouJuger = (n) => juger({
    titre: 'Séries de Fourier : juger des affirmations', sujet: r`$f$ est une fonction $2\pi$-périodique et continue par morceaux, de coefficients $a_n$, $b_n$ et $c_n$.`,
    indice: r`Penser à deux exemples : le créneau, discontinu, et la fonction égale à $|t|$ sur $[-\pi ; \pi]$, continue.`, indice2: r`Convergence en un point, convergence normale et convergence en moyenne quadratique sont trois choses différentes.`
  }, [
    [r`$c_n \to 0$ quand $n \to +\infty$.`, r`L'inégalité de Bessel dit que $\sum |c_n|^2$ converge : son terme général tend vers $0$.`],
    [r`L'égalité de Parseval est vraie même si $f$ a des discontinuités.`, r`Elle est vraie pour toute fonction continue par morceaux.`],
    [r`Si $f$ est paire, alors $b_n = 0$ pour tout $n \ge 1$.`, r`$t \mapsto f(t)\sin(nt)$ est impaire : son intégrale sur $[-\pi ; \pi]$ est nulle.`],
    [r`Si $f$ est continue et si tous ses coefficients de Fourier sont nuls, alors $f = 0$.`, r`Parseval donne $\int |f|^2 = 0$, avec une fonction continue et positive sous l'intégrale.`],
    [r`Si $f$ est à valeurs réelles, alors $c_{-n} = \overline{c_n}$.`, r`On conjugue l'intégrale : $\overline{f(t)e^{-int}} = f(t)e^{int}$.`]
  ], [
    [r`La série de Fourier de $f$ converge vers $f(t)$ en tout réel $t$.`, r`Pour le créneau, elle converge vers la moyenne des deux limites aux points de saut, quelle que soit la valeur de $f$ en ce point.`],
    [r`Changer la valeur de $f$ en un point change au moins un coefficient de Fourier.`, r`Une intégrale ne dépend pas de la valeur de la fonction en un point.`],
    [r`Si $f$ est impaire, alors $b_n = 0$ pour tout $n \ge 1$.`, r`Ce sont les $a_n$ qui sont nuls : $\sin t$ est impaire, et $b_1 = 1$.`],
    [r`Si $\sum |c_n|^2$ converge, alors $f$ est continue.`, r`Cette série converge toujours (Bessel), même pour un créneau.`],
    [r`$c_n$ est la valeur moyenne de $|f|$ sur une période.`, r`On a seulement une majoration : $|c_n| \le \frac{1}{2\pi}\int_{-\pi}^{\pi} |f|$. C'est $c_0$ qui est la valeur moyenne de $f$.`],
    [r`La série de Fourier d'une fonction bornée converge normalement.`, r`Le créneau est borné, mais sa série de Fourier ne converge pas normalement : sa somme n'est pas continue.`]
  ], n);

  const fouOrdre = () => pick([
    () => preuve('orthonormalité des exponentielles', r`On note $e_n(t) = e^{int}$ et $\langle f, g \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi} \overline{f(t)}g(t)\,\mathrm{d}t$. On veut démontrer que la famille $(e_n)_{n \in \mathbb{Z}}$ est orthonormale.`, [
      r`Soit $n$ et $m$ deux entiers. On écrit $\langle e_n, e_m \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi} e^{i(m-n)t}\,\mathrm{d}t$.`, r`Premier cas : si $m = n$, la fonction intégrée est constante égale à $1$, donc $\langle e_n, e_n \rangle = 1$.`, r`Second cas : si $m \neq n$, on peut diviser par $m - n$, et une primitive est $t \mapsto \frac{e^{i(m-n)t}}{i(m-n)}$.`, r`Cette primitive prend la même valeur en $-\pi$ et en $\pi$, car $m - n$ est entier. Donc l'intégrale est nulle.`, r`Les deux cas montrent que $\langle e_n, e_m \rangle$ vaut $1$ si $n = m$ et $0$ sinon : la famille est orthonormale.`
    ], 'La distinction $n = m$ ou $n \\neq m$ est obligatoire : on ne peut pas diviser par $m - n$ avant de l\'avoir faite.'),
    () => preuve('inégalité de Bessel', r`On note $S_N = \sum_{n=-N}^{N} c_ne_n$, somme partielle de la série de Fourier de $f$, et $\|\cdot\|$ la norme associée au produit scalaire. On veut démontrer que $\sum_{n=-N}^{N} |c_n|^2 \le \|f\|^2$.`, [
      r`Pour $|n| \le N$, on calcule $\langle e_n, f - S_N \rangle = c_n - c_n = 0$.`, r`Donc $f - S_N$ est orthogonal à chaque $e_n$ avec $|n| \le N$, et par linéarité à $S_N$.`, r`Cette orthogonalité permet d'appliquer le théorème de Pythagore : $\|f\|^2 = \|S_N\|^2 + \|f - S_N\|^2$.`, r`Le dernier terme de cette égalité est positif, donc $\|S_N\|^2 \le \|f\|^2$.`, r`Enfin, la famille $(e_n)$ est orthonormale, donc le membre de gauche vaut $\|S_N\|^2 = \sum_{n=-N}^{N} |c_n|^2$ : l'inégalité est démontrée.`
    ], r`Bessel s'obtient par Pythagore. L'égalité de Parseval demande un argument de plus : la densité des polynômes trigonométriques.`),
    () => preuve('mêmes coefficients, même fonction', r`Soit $f$ et $g$ deux fonctions continues, $2\pi$-périodiques, qui ont les mêmes coefficients de Fourier. On veut démontrer que $f = g$.`, [
      r`On pose $h = f - g$. Cette fonction est continue et $2\pi$-périodique.`, r`Les coefficients de $h$ sont $c_n(h) = c_n(f) - c_n(g) = 0$, par linéarité.`, r`On applique l'égalité de Parseval à $h$ : comme tous ses coefficients sont nuls, $\int_{-\pi}^{\pi} |h(t)|^2\,\mathrm{d}t = 0$.`, r`La fonction $|h|^2$ est continue, positive et d'intégrale nulle : elle est donc nulle sur $[-\pi ; \pi]$.`, r`Par périodicité, $h = 0$ sur $\mathbb{R}$, c'est-à-dire $f = g$.`
    ], 'La continuité sert à passer de « intégrale nulle » à « fonction nulle ». Sans elle, la conclusion est fausse.')
  ])();

  // ===================================================================== capes-04 : variables aléatoires
  /** Loi conjointe : tableau des numérateurs n[i][j] sur D, X en lignes, Y en colonnes */
  const conjointe = () => {
    const D = pick([10, 20]), xs = [0, 1], ys = pick([[0, 1, 2], [-1, 0, 1], [0, 1, 3]]); let n;
    do n = xs.map(() => ys.map(() => rnd(1, D === 10 ? 3 : 6))); while (n.flat().reduce((a, b) => a + b) !== D);
    const S = (f) => xs.reduce((s, x, i) => s + ys.reduce((t, y, j) => t + f(x, y) * n[i][j], 0), 0);
    const tab = r`\begin{array}{c|c:c:c} X \backslash Y & ${ys.join(' & ')} \\ \hline ${xs.map((x, i) => `${x} & ${n[i].map((k) => nb(k / D)).join(' & ')}`).join(r` \\ `)} \end{array}`;
    return { D, xs, ys, n, tab, ex: S((x) => x), ey: S((x, y) => y), exy: S((x, y) => x * y), ey2: S((x, y) => y * y) };
  };

  const probVarSomme = () => {
    const vx = rnd(2, 9), vy = rnd(2, 9), m = Math.floor(Math.sqrt(vx * vy)), c = rnd(-m, m, [0]), a = rnd(1, 3), b = rnd(-3, 3, [0]), v = a * a * vx + b * b * vy + 2 * a * b * c;
    return exo({
      title: 'Variance d\'une combinaison de deux variables', skill: 'Ne pas oublier la covariance',
      statement: r`Deux variables aléatoires vérifient $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\mathrm{Cov}(X, Y) = ${c}$.

**Calculer $V(${lin([[a, 'X'], [b, 'Y']])})$.**`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Les deux variables ne sont pas indépendantes : leur covariance n\'est pas nulle.', hint2: r`$V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\,\mathrm{Cov}(X, Y)$.`,
      solution: r`La variance se développe comme un carré : $V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\,\mathrm{Cov}(X, Y)$, ici avec $a = ${a}$ et $b = ${b}$.

$V(${lin([[a, 'X'], [b, 'Y']])}) = ${a * a} \times ${vx} + ${b * b} \times ${vy} + 2 \times ${a} \times ${par(b)} \times ${par(c)} = ${a * a * vx} + ${b * b * vy} ${pm(2 * a * b * c)} = ${v}$.`
    });
  };

  const probTransfert = () => {
    const xs = pick([[-2, -1, 0, 1], [-1, 0, 1, 2], [-3, -1, 1, 2], [-2, 0, 1, 3]]); let n; do n = xs.map(() => rnd(1, 4)); while (n.reduce((a, b) => a + b) !== 10);
    const k = pick([['X^2', (x) => x * x], ['(X - 1)^2', (x) => (x - 1) ** 2], ['|X|', (x) => Math.abs(x)], ['X^3', (x) => x ** 3]]), e = xs.reduce((s, x, i) => s + k[1](x) * n[i], 0) / 10;
    return exo({
      title: 'Espérance d\'une fonction de X', skill: 'Appliquer le théorème de transfert',
      statement: r`La loi de $X$ est donnée par le tableau :
$$\begin{array}{c|c:c:c:c} x & ${xs.join(' & ')} \\ \hline P(X = x) & ${n.map((i) => nb(i / 10)).join(' & ')} \end{array}$$

**Calculer $E(${k[0]})$.**`,
      answer: vir(e), placeholder: 'Un nombre décimal',
      hint1: r`Il n'est pas nécessaire de chercher la loi de $${k[0]}$.`, hint2: r`Théorème de transfert : $E(g(X)) = \sum_x g(x)\,P(X = x)$.`,
      solution: r`Par le théorème de transfert : $E(${k[0]}) = ${xs.map((x, i) => (!k[1](x) ? '' : r`${nb(k[1](x)).replace(/^(-.*)$/, '($1)')} \times ${nb(n[i] / 10)}`)).filter(Boolean).join(' + ')} = ${nb(e)}$.

Attention : $E(${k[0]})$ n'est pas l'image de $E(X)$ par la même fonction. Ici $E(X) = ${nb(xs.reduce((s, x, i) => s + x * n[i], 0) / 10)}$.`
    });
  };

  const probCase = () => {
    const a = rnd(1, 9), b = rnd(1, 9), w = rnd(0, 3), P = [[a * b, a * (10 - b)], [(10 - a) * b, (10 - a) * (10 - b)]], [i, j] = [w >> 1, w & 1], n = P[i][j];
    return exo({
      title: 'Loi conjointe de deux variables indépendantes', skill: 'Utiliser l\'indépendance pour remplir une loi conjointe',
      statement: r`$X$ et $Y$ sont **indépendantes** et prennent les valeurs $0$ et $1$. On sait que $P(X = 0) = ${nb(a / 10)}$ et $P(Y = 0) = ${nb(b / 10)}$.

**Calculer $P(X = ${i} \text{ et } Y = ${j})$.**`,
      answer: vir(n / 100), placeholder: 'Un nombre décimal',
      hint1: r`Commencer par les probabilités $P(X = ${i})$ et $P(Y = ${j})$.`, hint2: r`Deux variables sont indépendantes si $P(X = x \text{ et } Y = y) = P(X = x)\,P(Y = y)$ pour **tous** les couples $(x, y)$.`,
      solution: r`$P(X = ${i}) = ${nb((i ? 10 - a : a) / 10)}$ et $P(Y = ${j}) = ${nb((j ? 10 - b : b) / 10)}$.

Les variables sont indépendantes, donc on multiplie : $${nb((i ? 10 - a : a) / 10)} \times ${nb((j ? 10 - b : b) / 10)} = ${nb(n / 100)}$.`
    });
  };

  const probCov = () => {
    const t = conjointe(), c = t.exy * t.D - t.ex * t.ey;
    return exo({
      title: 'Covariance calculée avec une loi conjointe', skill: 'Calculer une covariance',
      statement: r`La loi du couple $(X, Y)$ est donnée par le tableau des $P(X = x \text{ et } Y = y)$ :
$$${t.tab}$$

**Calculer $\mathrm{Cov}(X, Y)$.**

*Valeur exacte, décimale ou fraction.*`,
      answer: vir(c / t.D / t.D), placeholder: 'Un nombre',
      hint1: r`Calculer d'abord $E(X)$, $E(Y)$ et $E(XY)$.`, hint2: r`$\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Pour $E(XY)$, seules les cases où $x$ et $y$ sont non nuls comptent.`,
      solution: r`Les sommes des lignes et des colonnes donnent les lois de $X$ et de $Y$ : $E(X) = ${nb(t.ex / t.D)}$ et $E(Y) = ${nb(t.ey / t.D)}$.

Dans $E(XY)$, seule la ligne $X = 1$ compte : $E(XY) = ${t.ys.map((y, j) => [y, j]).filter(([y]) => y).map(([y, j]) => r`${par(y)} \times ${nb(t.n[1][j] / t.D)}`).join(' + ')} = ${nb(t.exy / t.D)}$.

$\mathrm{Cov}(X, Y) = ${nb(t.exy / t.D)} - ${nb(t.ex / t.D)} \times ${par(t.ey / t.D)} = ${nb(c / t.D / t.D)}$.${c ? ' Cette covariance n\'est pas nulle : $X$ et $Y$ ne sont pas indépendantes.' : ' Cela ne suffit pas pour dire que $X$ et $Y$ sont indépendantes.'}`
    });
  };

  const probEleve = () => {
    const va = [rnd(2, 5), rnd(6, 9)], a = rnd(2, 5), b = rnd(1, 9), a2 = rnd(2, 6, [a]), b2 = rnd(1, 9, [b]), v = rnd(2, 9);
    const e = (a0, b0, v0) => a0 * v0 + b0;
    // l'erreur ne doit pas donner la bonne variance, et les rôles de a et b doivent se distinguer dans les copies
    if (b === a || b === a * a || e(a2, b2, v) === a2 * a2 * v || va.some((x) => e(a, b, x) === a * a * x)) return probEleve();
    return prevoir({
      titre: 'variance de aX + b', contexte: 'Voici deux réponses d\'un étudiant.',
      copies: [r`$V(X) = ${va[0]}$, donc $V(${a}X + ${b}) = ${e(a, b, va[0])}$`, r`$V(X) = ${va[1]}$, donc $V(${a}X + ${b}) = ${e(a, b, va[1])}$`],
      demande: r`Que répondrait-il pour $V(${a2}X + ${b2})$, avec $V(X) = ${v}$ ?`, answer: String(e(a2, b2, v)), placeholder: 'Un entier',
      indice: r`Comparer $${e(a, b, va[0])}$ à $${a} \times ${va[0]}$.`,
      regle: r`Il calcule $aV(X) + b$ : $${a} \times ${va[0]} + ${b} = ${e(a, b, va[0])}$ et $${a} \times ${va[1]} + ${b} = ${e(a, b, va[1])}$. Il applique à la variance la formule de l'espérance.`,
      calcul: r`$${a2} \times ${v} + ${b2} = ${e(a2, b2, v)}$.`, juste: r`$V(aX + b) = a^2V(X)$ : ici $${a2}^2 \times ${v} = ${a2 * a2 * v}$.`,
      aide: r`Lui faire décrire l'effet d'une translation sur la dispersion : ajouter $b$ déplace toutes les valeurs, sans changer les écarts à la moyenne.`
    });
  };

  const probTirage = () => {
    const N = rnd(4, 12), K = rnd(2, N - 2), a = -K * (N - K), b = N * N * (N - 1);
    return exo({
      title: 'Covariance de deux tirages sans remise', skill: 'Étudier deux variables dépendantes',
      statement: r`Une urne contient $${N}$ boules, dont $${K}$ blanches. On tire deux boules successivement, **sans remise**. On note $X_i = 1$ si la $i$-ième boule est blanche, et $X_i = 0$ sinon.

**Calculer $\mathrm{Cov}(X_1, X_2)$.**

*Fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Une fraction',
      hint1: r`$X_1X_2$ vaut $1$ si les deux boules sont blanches, et $0$ sinon.`, hint2: r`$X_1$ et $X_2$ suivent la même loi de Bernoulli : par symétrie, la deuxième boule tirée a autant de chances que la première d'être blanche.`,
      solution: r`Par symétrie, $P(X_1 = 1) = P(X_2 = 1) = \frac{${K}}{${N}}$, donc $E(X_1)E(X_2) = \left(\frac{${K}}{${N}}\right)^2$.

$E(X_1X_2) = P(X_1 = 1 \text{ et } X_2 = 1) = \frac{${K}}{${N}} \times \frac{${K - 1}}{${N - 1}}$.

$\mathrm{Cov}(X_1, X_2) = \frac{${K * (K - 1)}}{${N * (N - 1)}} - \frac{${K * K}}{${N * N}} = ${fr(a, b)}$.

Elle est négative : tirer une boule blanche rend moins probable d'en tirer une autre.`
    });
  };

  const probCritique = (juste) => {
    const N = rnd(5, 12), K = rnd(2, N - 2), bad = juste === true ? 3 : rnd(1, 3), q = N - K, p = `${fr(K, N)}`, va = [2 * K * q, N * N], vv = [2 * K * q * (N - 2), N * N * (N - 1)];
    return critique({
      titre: 'nombre de succès sans remise', enonce: r`Une urne contient $${N}$ boules, dont $${K}$ blanches. On en tire deux successivement, sans remise. On note $S$ le nombre de boules blanches obtenues. Calculer $E(S)$ et $V(S)$.`,
      etapes: [bad === 1 ? r`On pose $X_i = 1$ si la $i$-ième boule est blanche, $0$ sinon. $X_1$ suit la loi $\mathcal{B}(${p})$. Le tirage est sans remise, donc $X_2$ ne suit pas la même loi que $X_1$.` : r`On pose $X_i = 1$ si la $i$-ième boule est blanche, $0$ sinon. Par symétrie, $X_1$ et $X_2$ suivent toutes les deux la loi $\mathcal{B}(${p})$.`,
        bad === 1 ? r`On a $S = X_1 + X_2$, donc il faut calculer séparément $E(X_1)$ et $E(X_2)$, puis les ajouter.` : bad === 2 ? r`On a $S = X_1 + X_2$. Comme $X_1$ et $X_2$ sont indépendantes, $E(S) = 2 \times ${parF(K, N)} = ${fr(2 * K, N)}$.` : r`On a $S = X_1 + X_2$. Par linéarité de l'espérance, $E(S) = 2 \times ${parF(K, N)} = ${fr(2 * K, N)}$.`,
        bad === 3 ? r`Pour la variance, on ajoute aussi : $V(S) = V(X_1) + V(X_2)$.` : r`Pour la variance, il faut tenir compte de la covariance : $V(S) = V(X_1) + V(X_2) + 2\,\mathrm{Cov}(X_1, X_2)$.`,
        bad === 3 ? r`Donc $V(S) = 2 \times ${parF(K, N)} \times ${parF(q, N)} = ${fr(...va)}$.` : r`On calcule cette covariance avec $E(X_1X_2) = P(X_1 = 1 \text{ et } X_2 = 1)$, et on termine.`],
      fausse: bad,
      pourquoi: [r`Sans information sur le premier tirage, la deuxième boule est une boule quelconque de l'urne : $P(X_2 = 1) = ${p}$. C'est la loi de $X_2$ **sachant** $X_1$ qui change.`,
        r`Sans remise, $X_1$ et $X_2$ ne sont pas indépendantes. Le résultat est juste, mais la raison donnée est fausse : la linéarité de l'espérance ne demande aucune indépendance.`,
        r`$V(X_1 + X_2) = V(X_1) + V(X_2)$ demande que la covariance soit nulle. Ici le tirage est sans remise et $\mathrm{Cov}(X_1, X_2) < 0$.`][bad - 1],
      correction: r`$E(S) = ${fr(2 * K, N)}$ par linéarité. $\mathrm{Cov}(X_1, X_2) = \frac{${K}}{${N}} \times \frac{${K - 1}}{${N - 1}} - \left(\frac{${K}}{${N}}\right)^2 = ${fr(-K * q, N * N * (N - 1))}$, donc $V(S) = ${fr(...va)} + 2 \times ${parF(-K * q, N * N * (N - 1))} = ${fr(...vv)}$.`,
      indice: 'Repérer les deux endroits où l\'on pourrait utiliser une indépendance : est-elle vraie, est-elle nécessaire ?', indice2: r`$E(X + Y) = E(X) + E(Y)$ toujours ; $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$.`,
      juste: juste === true ? { demande: r`**Donner la valeur exacte de $V(S)$.**

*Fraction irréductible.*`, answer: ft(...vv), placeholder: 'Une fraction' } : null
    });
  };
  const probRectifier = () => probCritique(true);

  const probParam = () => {
    const vy = rnd(2, 9), vx = rnd(2, 9), m = Math.floor(Math.sqrt(vx * vy) - 1e-9), c = rnd(-m, m, [0]);
    return exo({
      title: 'Rendre deux variables non corrélées', skill: 'Utiliser la bilinéarité de la covariance',
      statement: r`On sait que $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\mathrm{Cov}(X, Y) = ${c}$. On cherche le réel $a$ tel que $\mathrm{Cov}(X + aY, Y) = 0$.

**Donner le couple $(a ; V(X + aY))$ pour cette valeur de $a$.**

*Entiers ou fractions irréductibles.*`,
      answer: rep([ft(-c, vy), ft(vx * vy - c * c, vy)]), placeholder: '(a ; V(X + aY))',
      hint1: r`Développer $\mathrm{Cov}(X + aY, Y)$ : la covariance est bilinéaire.`, hint2: r`$\mathrm{Cov}(Y, Y) = V(Y)$. Ensuite, $V(X + aY) = V(X) + 2a\,\mathrm{Cov}(X, Y) + a^2V(Y)$.`,
      solution: r`$\mathrm{Cov}(X + aY, Y) = \mathrm{Cov}(X, Y) + aV(Y) = ${c} + ${vy}a$. Elle est nulle pour $a = ${fr(-c, vy)}$.

$V(X + aY) = ${vx} + 2 \times ${parF(-c, vy)} \times ${par(c)} + \left(${fr(-c, vy)}\right)^2 \times ${vy} = ${vx} - ${fr(c * c, vy)} = ${fr(vx * vy - c * c, vy)}$.

Cette variance est positive : on retrouve l'inégalité $\mathrm{Cov}(X, Y)^2 \le V(X)V(Y)$.`
    });
  };

  const probCases = () => {
    const k = rnd(3, 6), n = rnd(2, 4), a = (k - 1) ** n, b = k ** (n - 1), [o, l] = pick([['boules', 'urnes'], ['élèves', 'ateliers'], ['courriers', 'boîtes']]);
    return exo({
      title: 'Nombre moyen de cases vides', skill: 'Décomposer une variable en somme d\'indicatrices',
      statement: r`On répartit $${n}$ ${o} dans $${k}$ ${l}, au hasard et de façon indépendante. On note $N$ le nombre ${l === 'ateliers' ? 'd\'ateliers sans élève' : `d${/^[aeiou]/.test(l) ? '\'' : 'e '}${l} vides`}.

**Calculer $E(N)$.**

*Entier ou fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Un nombre',
      hint1: r`Écrire $N$ comme une somme de $${k}$ variables de Bernoulli, une par emplacement.`, hint2: r`Un emplacement donné est évité par un seul objet avec la probabilité $\frac{${k - 1}}{${k}}$. L'espérance est linéaire, même si les variables ne sont pas indépendantes.`,
      solution: r`On pose $X_i = 1$ si l'emplacement $i$ est vide, et $0$ sinon : $N = X_1 + \ldots + X_{${k}}$.

L'emplacement $i$ est vide si les $${n}$ objets vont ailleurs : $P(X_i = 1) = \left(\frac{${k - 1}}{${k}}\right)^${n}$.

Par linéarité, $E(N) = ${k} \times \left(\frac{${k - 1}}{${k}}\right)^${n} = ${fr(a, b)}$. Les $X_i$ ne sont pas indépendantes, mais la linéarité n'en a pas besoin.`
    });
  };

  const probManque = () => manque([
    { s: r`$X$ et $Y$ ont une variance.`, c: r`$V(X + Y) = V(X) + V(Y)$.`, h: [r`$\mathrm{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ ont la même loi.`, r`$E(X) = E(Y)$.`, r`$X$ et $Y$ sont positives.`],
      f: [
        r`Avec $Y = X$, les lois sont les mêmes, mais $V(X + Y) = V(2X) = 4V(X)$, et non $2V(X)$.`,
        r`Avec $Y = X$, les espérances sont égales, mais $V(X + Y) = 4V(X)$, et non $2V(X)$.`,
        r`Le signe ne suffit pas : avec $Y = X$ positive, $V(X + Y) = 4V(X)$, et non $2V(X)$.`
      ],
      p: r`$V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$. L'indépendance suffit, mais elle n'est pas nécessaire. Avec $Y = X$, les deux variables ont la même loi et $V(2X) = 4V(X)$.` },
    { s: r`$X$ et $Y$ ont une espérance.`, c: r`$E(XY) = E(X)E(Y)$.`, h: [r`$X$ et $Y$ sont indépendantes.`, r`$X$ et $Y$ ont la même loi.`, r`$X$ et $Y$ sont bornées.`, r`$X$ et $Y$ sont positives.`],
      f: [
        r`Avec $Y = X$ de loi $\mathcal{B}(0{,}5)$, les lois sont les mêmes, mais $E(XY) = 0{,}5$ et $E(X)E(Y) = 0{,}25$.`,
        r`Être bornées assure que $E(XY)$ existe, pas l'égalité : testez $Y = X$ de loi $\mathcal{B}(0{,}5)$.`,
        r`Le signe ne suffit pas : avec $Y = X$ de loi $\mathcal{B}(0{,}5)$, $E(XY) = 0{,}5$ et $E(X)E(Y) = 0{,}25$.`
      ],
      p: r`Avec $X = Y$ suivant la loi $\mathcal{B}(0{,}5)$ : même loi, bornées, positives, mais $E(XY) = 0{,}5$ et $E(X)E(Y) = 0{,}25$.` },
    { s: r`$X$ a une espérance et $a > 0$.`, c: r`$P(X \ge a) \le \frac{E(X)}{a}$.`, h: [r`$X$ est à valeurs positives.`, r`$X$ a une variance.`, r`$X$ est bornée.`, r`$a > E(X)$.`],
      f: [
        r`La variance sert dans l'inégalité de Bienaymé-Tchebychev. Ici, testez $X$ égale à $-1$ ou $1$ avec probabilité $0{,}5$, et $a = 1$.`,
        r`Prenez $X$ égale à $-1$ ou $1$ avec probabilité $0{,}5$ : elle est bornée, $E(X) = 0$, et pourtant $P(X \ge 1) = 0{,}5$.`,
        r`Prenez $X$ égale à $-1$ ou $1$ avec probabilité $0{,}5$, et $a = 1$ : on a bien $a > E(X) = 0$, mais $P(X \ge 1) = 0{,}5$.`
      ],
      p: r`C'est l'inégalité de Markov. Si $X$ vaut $-1$ ou $1$ avec probabilité $0{,}5$, elle est bornée et a une variance, mais $E(X) = 0$ et $P(X \ge 1) = 0{,}5$.` },
    { s: r`$X_1, \ldots, X_n$ suivent la même loi de Bernoulli de paramètre $p$, et $S = X_1 + \ldots + X_n$.`, c: r`$S$ suit la loi $\mathcal{B}(n, p)$.`, h: [r`Les $X_i$ sont mutuellement indépendantes.`, r`$n$ est assez grand.`, r`$E(S) = np$.`, r`$p$ est différent de $0$ et de $1$.`],
      f: [
        r`Si toutes les $X_i$ sont égales, $S$ ne prend que les valeurs $0$ et $n$, même pour $n$ très grand.`,
        r`Cette égalité est toujours vraie, par linéarité de l'espérance : elle n'apporte rien sur la loi de $S$.`,
        r`Si toutes les $X_i$ sont égales, avec $p = \frac{1}{2}$, $S$ ne prend que les valeurs $0$ et $n$.`
      ],
      p: r`Si toutes les $X_i$ sont égales, $S$ vaut $0$ ou $n$ : ce n'est pas une loi binomiale dès que $n \ge 2$. L'égalité $E(S) = np$ est toujours vraie, par linéarité : elle n'apporte rien.` }
  ], 'Construire un cas extrême, par exemple $Y = X$, et voir si la conclusion reste vraie.', 'Distinguer ce qui est toujours vrai (la linéarité de l\'espérance) de ce qui demande une hypothèse.');

  const probRefuter = () => refuter([
    { a: 'Si la covariance de X et Y est nulle, alors X et Y sont indépendantes.', o: [r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$`, r`$X$ uniforme sur $\{1 ; 2 ; 3\}$ et $Y = X^2$`, r`$X$ et $Y$, résultats de deux lancers successifs d'un dé`, r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = 2X$`],
      f: [
        r`Ici, $X$ et $Y$ ne sont pas indépendantes, mais $E(XY) = 12$ et $E(X)E(Y) = \frac{28}{3}$ : la covariance n'est pas nulle.`,
        r`Deux lancers successifs sont indépendants : cet exemple vérifie l'affirmation au lieu de la réfuter.`,
        r`$\mathrm{Cov}(X, 2X) = 2V(X)$ n'est pas nulle : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$E(XY) = E(X^3) = 0$ et $E(X) = 0$, donc la covariance est nulle. Mais $Y$ se déduit de $X$ : $P(X = 0 \text{ et } Y = 1) = 0$ alors que $P(X = 0)P(Y = 1) = \frac{2}{9}$.` },
    { a: 'Si deux variables ont la même loi, elles sont égales.', o: [r`$X$ : nombre de « pile » en un lancer d'une pièce équilibrée ; $Y = 1 - X$`, r`$X$ : nombre de « pile » en un lancer d'une pièce équilibrée ; $Y = 2X$`, r`$X$ : résultat d'un dé ; $Y$ : le même résultat, relu une seconde fois`, r`$X$ : résultat d'un dé ; $Y = X + 1$`],
      f: [
        r`$2X$ prend la valeur $2$, que $X$ ne prend jamais : les deux lois sont différentes.`,
        r`Relire le même résultat donne $Y = X$ : les deux variables sont égales, il n'y a pas de contre-exemple.`,
        r`$X + 1$ peut valoir $7$, pas $X$ : les deux lois sont différentes.`
      ],
      p: r`$X$ et $1 - X$ suivent toutes les deux la loi $\mathcal{B}(0{,}5)$, et pourtant elles ne sont jamais égales. Pour $Y = 2X$ et $Y = X + 1$, les lois sont différentes.` },
    { a: 'Pour toute variable X, l\'espérance de X² est le carré de l\'espérance de X.', o: [r`$X$ qui vaut $-1$ ou $1$ avec la même probabilité`, r`$X$ constante égale à $3$`, r`$X$ constante égale à $-1$`, r`$X$ constante égale à $0$`],
      f: [
        r`Pour une constante, $E(X^2) = 9 = E(X)^2$ : l'égalité est vraie pour cet exemple.`,
        r`Pour une constante, $E(X^2) = 1 = E(X)^2$ : l'égalité est vraie, même si la valeur est négative.`,
        r`Pour la constante $0$, les deux nombres sont nuls : l'égalité est vraie. À quelle condition la variance est-elle nulle ?`
      ],
      p: r`$E(X^2) = 1$ et $E(X)^2 = 0$. La différence $E(X^2) - E(X)^2$ est la variance : elle est nulle seulement pour une variable presque sûrement constante.` },
    { a: 'Une variable aléatoire qui a une espérance finie prend un nombre fini de valeurs.', o: [r`une variable de loi géométrique $\mathcal{G}(0{,}5)$`, r`une variable de loi binomiale $\mathcal{B}(100 ; 0{,}5)$`, r`une variable uniforme sur $\{1 ; 2 ; \ldots ; 1\,000\}$`, r`une variable constante`],
      f: [
        r`Cette variable ne prend que les $101$ valeurs de $0$ à $100$ : elle ne contredit pas l'affirmation.`,
        r`Cette variable prend $1\,000$ valeurs : c'est beaucoup, mais c'est un nombre fini.`,
        r`Une constante a une espérance et ne prend qu'une valeur : elle vérifie l'affirmation.`
      ],
      p: r`Elle peut prendre toutes les valeurs $1, 2, 3, \ldots$, et son espérance est $\frac{1}{0{,}5} = 2$.` }
  ], 'Un contre-exemple doit vérifier l\'hypothèse et contredire la conclusion.', 'Vérifier les deux points sur chaque proposition, par un calcul court.');

  const probJuger = (n) => juger({
    titre: 'Variables aléatoires : juger des affirmations', sujet: r`$X$ et $Y$ sont deux variables aléatoires réelles qui ont une variance.`,
    indice: r`Séparer ce qui est vrai sans condition et ce qui demande l'indépendance.`, indice2: r`Essayer $Y = X$, puis $Y = -X$ : ce sont deux cas extrêmes qui suffisent souvent à réfuter.`
  }, [
    [r`$E(X + Y) = E(X) + E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.`, r`La linéarité de l'espérance ne demande aucune hypothèse d'indépendance.`],
    [r`$V(X - Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.`, r`$V(X - Y) = V(X) + (-1)^2V(Y) - 2\,\mathrm{Cov}(X, Y)$ et la covariance est nulle.`],
    [r`$\mathrm{Cov}(X, X) = V(X)$.`, r`$E(X \times X) - E(X)^2$ est la formule de König-Huygens.`],
    [r`Si $X$ et $Y$ sont indépendantes, alors $\mathrm{Cov}(X, Y) = 0$.`, r`Dans ce cas, $E(XY) = E(X)E(Y)$. La réciproque est fausse.`],
    [r`$|\mathrm{Cov}(X, Y)| \le \sigma(X)\sigma(Y)$.`, r`C'est l'inégalité de Cauchy-Schwarz.`],
    [r`$V(X) = 0$ signifie que $X$ est égale à une constante avec probabilité $1$.`, r`$E((X - E(X))^2) = 0$ avec une variable positive : elle est nulle presque sûrement.`]
  ], [
    [r`$V(X + Y) = V(X) + V(Y)$ pour toutes variables $X$ et $Y$.`, r`Avec $Y = X$, on aurait $4V(X) = 2V(X)$.`],
    [r`$V(-X) = -V(X)$.`, r`$V(-X) = (-1)^2V(X) = V(X)$ : une variance n'est jamais négative.`],
    [r`Si $\mathrm{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, r`Faux pour $X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$.`],
    [r`$\sigma(X + Y) = \sigma(X) + \sigma(Y)$ si $X$ et $Y$ sont indépendantes.`, r`Ce sont les **variances** qui s'ajoutent, pas les écarts-types.`],
    [r`$E\left(\frac{1}{X}\right) = \frac{1}{E(X)}$ dès que $X$ est strictement positive.`, r`Si $X$ vaut $1$ ou $2$ avec probabilité $\frac{1}{2}$, le premier nombre est $\frac{3}{4}$ et le second $\frac{2}{3}$.`],
    [r`La loi du couple $(X, Y)$ se déduit toujours des lois de $X$ et de $Y$.`, r`Avec deux lois $\mathcal{B}(0{,}5)$, $Y = X$ et $Y = 1 - X$ donnent deux lois conjointes différentes.`]
  ], n);

  const probOrdre = () => pick([
    () => preuve('inégalité de Markov', r`Soit $X$ une variable discrète **positive** qui a une espérance, et $a > 0$. On veut démontrer que $P(X \ge a) \le \frac{E(X)}{a}$.`, [
      r`On écrit l'espérance par sa définition : $E(X) = \sum_x x\,P(X = x)$.`, r`Tous les termes de cette somme sont positifs, donc on la diminue en gardant seulement les $x \ge a$ : $E(X) \ge \sum_{x \ge a} x\,P(X = x)$.`, r`Dans la somme restante, on minore $x$ par $a$ : $E(X) \ge a\sum_{x \ge a} P(X = x)$.`, r`La dernière somme est égale à $P(X \ge a)$, donc $E(X) \ge a\,P(X \ge a)$.`, r`On divise par $a > 0$ : c'est l'inégalité annoncée.`
    ], 'La positivité de $X$ sert à un endroit précis : pour supprimer des termes de la somme en la diminuant.'),
    () => preuve('variance d\'une somme', r`Soit $X$ et $Y$ deux variables qui ont une variance. On veut démontrer que $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$.`, [
      r`On pose $X' = X - E(X)$ et $Y' = Y - E(Y)$. Alors $V(X) = E(X'^2)$ et $V(Y) = E(Y'^2)$.`, r`Par linéarité de l'espérance, $X + Y - E(X + Y) = X' + Y'$, donc $V(X + Y) = E((X' + Y')^2)$.`, r`On développe ce carré : $(X' + Y')^2 = X'^2 + 2X'Y' + Y'^2$.`, r`On prend l'espérance de ce développement, terme par terme : $V(X + Y) = E(X'^2) + 2E(X'Y') + E(Y'^2)$.`, r`On reconnaît les trois termes : ce sont $V(X)$, $2\,\mathrm{Cov}(X, Y)$ et $V(Y)$.`
    ], 'La covariance est le double produit. Il disparaît quand elle est nulle, en particulier si les variables sont indépendantes.'),
    () => preuve('inégalité de Bienaymé-Tchebychev', r`Soit $X$ une variable d'espérance $m$ et de variance $V(X)$, et $\varepsilon > 0$. On admet l'inégalité de Markov. On veut démontrer que $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`, [
      r`On pose $Z = (X - m)^2$. Cette variable est positive et son espérance est $V(X)$.`, r`On applique l'inégalité de Markov à $Z$ avec le réel $\varepsilon^2 > 0$ : $P(Z \ge \varepsilon^2) \le \frac{E(Z)}{\varepsilon^2}$.`, r`Dans cette inégalité, on remplace $E(Z)$ par $V(X)$ : $P(Z \ge \varepsilon^2) \le \frac{V(X)}{\varepsilon^2}$.`, r`Il reste à traduire l'événement : comme $\varepsilon > 0$, $(X - m)^2 \ge \varepsilon^2$ équivaut à $|X - m| \ge \varepsilon$.`, r`Les deux événements ont donc la même probabilité, et $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`
    ], 'On ne peut pas appliquer Markov directement à $X - m$, qui n\'est pas positive. Le carré règle ce problème et fait apparaître la variance.'),
    () => preuve('loi faible des grands nombres', r`Soit $X_1, \ldots, X_n$ des variables indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$, et $M_n$ leur moyenne. Soit $\varepsilon > 0$. On veut démontrer que $P(|M_n - m| \ge \varepsilon) \to 0$.`, [
      r`Par linéarité, l'espérance de $M_n$ est $\frac{1}{n} \times nm = m$.`, r`On calcule aussi la variance. Les variables sont indépendantes, donc $V(M_n) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}$.`, r`On connaît maintenant l'espérance et la variance de $M_n$ : on peut lui appliquer l'inégalité de Bienaymé-Tchebychev.`, r`Elle donne $0 \le P(|M_n - m| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.`, r`Le réel $\varepsilon$ est fixé, donc ce majorant tend vers $0$ quand $n \to +\infty$. On conclut par encadrement.`
    ], r`L'indépendance sert seulement au calcul de la variance. Le réel $\varepsilon$ est fixé avant de faire tendre $n$ vers $+\infty$.`)
  ])();

  // ===================================================================== capes-05 : espaces euclidiens
  const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const psTxt = (u, v) => u.map((x, i) => [x, v[i]]).filter(([a, b]) => a && b).map(([a, b]) => r`${par(a)} \times ${par(b)}`).join(' + ') || '0';
  const cplF = (l) => r`\left(${l.join(' ; ')}\right)`;

  const eucPolar = () => {
    const a = rnd(1, 7), b = rnd(1, 7), s = rnd(-a * b, a * b), p = a * a + b * b + 2 * s, m = a * a + b * b - 2 * s, k = Math.random() < 0.5;
    if (Math.abs(s) === a * b) return eucPolar();
    return k ? exo({
      title: 'Produit scalaire retrouvé avec des normes', skill: 'Utiliser une identité de polarisation',
      statement: r`Dans un espace euclidien, deux vecteurs vérifient $\|x + y\|^2 = ${p}$ et $\|x - y\|^2 = ${m}$.

**Que vaut $\langle x, y \rangle$ ?**`,
      answer: String(s), placeholder: 'Un entier', hint1: r`Développer les deux carrés de normes, puis les soustraire.`, hint2: r`$\|x + y\|^2 - \|x - y\|^2 = 4\langle x, y \rangle$.`,
      solution: r`$\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$ et $\|x - y\|^2 = \|x\|^2 - 2\langle x, y \rangle + \|y\|^2$.

Par différence, $4\langle x, y \rangle = ${p} - ${m} = ${p - m}$, donc $\langle x, y \rangle = ${s}$.

Ce calcul montre qu'une norme euclidienne détermine son produit scalaire.`
    }) : exo({
      title: 'Produit scalaire retrouvé avec des normes', skill: 'Utiliser l\'identité du parallélogramme',
      statement: r`Dans un espace euclidien, deux vecteurs vérifient $\|x\| = ${a}$, $\|y\| = ${b}$ et $\|x + y\|^2 = ${p}$.

**Que vaut $\|x - y\|^2$ ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Chercher d'abord un lien entre $\|x + y\|^2$ et $\|x - y\|^2$.`, hint2: r`Identité du parallélogramme : $\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.`,
      solution: r`En développant, les doubles produits se compensent : $\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.

Donc $\|x - y\|^2 = 2 \times (${a * a} + ${b * b}) - ${p} = ${m}$.`
    });
  };

  const eucCoord = () => {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [6, 8, 10]]), g = pgcd(pgcd(a, b), c), [p, q, n] = [a / g, b / g, c / g], u = rnd(-3, 4), v = rnd(-3, 4, u ? [] : [0]), x = [u * p - v * q, u * q + v * p];
    if (!x[0] && !x[1]) return eucCoord();
    return exo({
      title: 'Coordonnées dans une base orthonormée', skill: 'Obtenir des coordonnées par des produits scalaires',
      statement: r`Dans $\mathbb{R}^2$ usuel, on pose $e_1 = \frac{1}{${n}}(${p} ; ${q})$ et $e_2 = \frac{1}{${n}}(${-q} ; ${p})$ : c'est une base orthonormée. Soit $x = (${x[0]} ; ${x[1]})$.

**Donner les coordonnées de $x$ dans la base $(e_1, e_2)$.**`,
      answer: rep([u * n, v * n].map((t) => t / 1)), placeholder: '(… ; …)', hint1: 'Aucun système n\'est nécessaire, car la base est orthonormée.', hint2: r`$x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2$.`,
      solution: r`Dans une base orthonormée, les coordonnées sont des produits scalaires.

$\langle x, e_1 \rangle = \frac{1}{${n}}(${psTxt(x, [p, q])}) = ${u * n}$ et $\langle x, e_2 \rangle = \frac{1}{${n}}(${psTxt(x, [-q, p])}) = ${v * n}$.

Contrôle avec la norme : $${x.filter((t) => t).map((t) => `${par(t)}^2`).join(' + ')} = ${[u * n, v * n].filter((t) => t).map((t) => `${par(t)}^2`).join(' + ')} = ${x[0] ** 2 + x[1] ** 2}$.`
    });
  };

  const eucAutre = () => {
    let A, u, v, w, s; // <x,y> = x1y1 + b(x1y2 + x2y1) + c x2y2
    do { const b = rnd(-2, 2, [0]), c = b * b + rnd(1, 4); A = [1, b, c]; u = [rnd(-3, 3, [0]), rnd(-3, 3, [0])]; w = [u[0] + b * u[1], b * u[0] + c * u[1]]; v = rnd(-4, 4, [0]); s = -v * w[1] / w[0]; } while (!w[0] || !w[1] || s % 1 || Math.abs(s) > 15);
    return exo({
      title: 'Orthogonalité pour un autre produit scalaire', skill: 'Appliquer la définition de l\'orthogonalité',
      statement: r`On munit $\mathbb{R}^2$ du produit scalaire $\langle x, y \rangle = ${lin([[1, 'x_1y_1'], [A[1], '(x_1y_2 + x_2y_1)'], [A[2], 'x_2y_2']])}$.

**Pour quelle valeur de $t$ les vecteurs $u = (${u[0]} ; ${u[1]})$ et $v = (t ; ${v})$ sont-ils orthogonaux ?**`,
      answer: String(s + 0), placeholder: 'Un entier', hint1: 'Remplacer les coordonnées dans la formule donnée, et non dans le produit scalaire usuel.', hint2: r`Deux vecteurs sont orthogonaux si $\langle u, v \rangle = 0$ : on obtient une équation du premier degré en $t$.`,
      solution: r`$\langle u, v \rangle = ${lin([[u[0], 't']])} ${A[1] < 0 ? '-' : '+'} ${Math.abs(A[1]) === 1 ? '' : Math.abs(A[1])}(${par(u[0])} \times ${par(v)} + ${lin([[u[1], 't']]).replace(/^(-.*)$/, '($1)')}) + ${A[2]} \times ${par(u[1])} \times ${par(v)}$.

On regroupe : $\langle u, v \rangle = ${lin([[w[0], 't'], [w[1] * v, '']])}$. Ce nombre est nul pour $t = ${s + 0}$.

L'orthogonalité dépend du produit scalaire choisi : le produit scalaire usuel donnerait une autre valeur de $t$${u[1] * v + u[0] * s ? '' : ' en général'}.`
    });
  };

  const eucReflexion = () => {
    const n = pick([[1, 1, 1], [1, -1, 1], [1, 1, -1], [1, 2, 2], [2, 1, -2], [2, -1, 2], [1, 1, 0], [1, 0, -1], [0, 1, 1], [1, 2, 0], [2, 0, 1]]), N = ps(n, n), k = rnd(-2, 2, [0]); let x; do x = [rnd(-5, 6), rnd(-5, 6), rnd(-5, 6)]; while (ps(x, n) !== k * N);
    const refl = Math.random() < 0.5, y = x.map((t, i) => t - (refl ? 2 : 1) * k * n[i] + 0);
    return exo({
      title: refl ? 'Symétrique d\'un vecteur par rapport à un plan' : 'Projeté d\'un vecteur sur un plan', skill: 'Utiliser un vecteur normal',
      statement: r`Dans $\mathbb{R}^3$ usuel, soit $P$ le plan vectoriel d'équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$, et $u = (${x.join(' ; ')})$.

**Donner ${refl ? 'l\'image de $u$ par la réflexion de plan $P$' : 'le projeté orthogonal de $u$ sur $P$'}.**`,
      answer: rep(y), placeholder: '(… ; … ; …)', hint1: r`Un vecteur normal à $P$ est $n = (${n.join(' ; ')})$. Commencer par le projeté de $u$ sur la droite dirigée par $n$.`,
      hint2: refl ? r`On retire **deux fois** la composante normale : $s(u) = u - 2\frac{\langle u, n \rangle}{\|n\|^2}n$.` : r`On retire la composante normale : $p(u) = u - \frac{\langle u, n \rangle}{\|n\|^2}n$.`,
      solution: r`$n = (${n.join(' ; ')})$ est normal à $P$. $\langle u, n \rangle = ${k * N}$ et $\|n\|^2 = ${N}$ : la composante normale de $u$ est $${lin([[k, 'n']])}$.

${refl ? r`La réflexion change cette composante de signe : $s(u) = u ${lin([[1, 'x'], [-2 * k, 'n']]).slice(1)}` : r`Le projeté est ce qui reste quand on l'enlève : $p(u) = u ${lin([[1, 'x'], [-k, 'n']]).slice(1)}`} = ${cpl(y)}$.

Contrôle : ${refl ? r`$\|s(u)\|^2 = ${ps(y, y)} = \|u\|^2$, une réflexion conserve les normes.` : r`$\langle p(u), n \rangle = ${ps(y, n) + 0}$, donc $p(u)$ est bien dans $P$.`}`
    });
  };

  /** Rotation donnée par un quaternion entier : matrice M à diviser par N */
  const rotation = () => {
    for (;;) {
      const [a, b, c, d] = [rnd(0, 3), rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)], N = a * a + b * b + c * c + d * d, M = [[a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)], [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)], [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]], g = M.flat().reduce(pgcd, N);
      if (N / g < 3 || N / g > 15 || [b, c, d].filter((x) => x).length < 2) continue;
      return { N: N / g, M: M.map((l) => l.map((x) => x / g + 0)) };
    }
  };

  const eucColonne = () => {
    const { N, M } = rotation(), z = M.map((l) => l[2]), [a, b] = [0, 1].map((j) => M.map((l) => l[j]));
    return exo({
      title: 'Compléter une matrice de rotation', skill: 'Utiliser l\'orientation d\'une base orthonormée',
      statement: r`Soit $R = \frac{1}{${N}}${mat(M.map((l, i) => [l[0], l[1], 'xyz'[i]]))}$.

**Donner le triplet $(x ; y ; z)$ pour que $R$ soit la matrice d'une rotation de l'espace** (matrice orthogonale de déterminant $1$).`,
      answer: rep(z), placeholder: '(x ; y ; z)', hint1: 'Les colonnes d\'une matrice orthogonale forment une base orthonormée : la troisième est orthogonale aux deux premières.', hint2: 'Il reste deux possibilités, opposées. Le produit vectoriel des deux premières colonnes donne celle dont le déterminant vaut $1$.',
      solution: r`Les colonnes forment une base orthonormée, directe car le déterminant vaut $1$. La troisième est donc le produit vectoriel des deux premières.

$\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \frac{1}{${N}}${mat(a.map((t) => [t]))} \wedge ${mat(b.map((t) => [t]))} = \frac{1}{${N}}${mat(z.map((t) => [t * N]))} = ${mat(z.map((t) => [t]))}$.

La colonne opposée donnerait une matrice orthogonale de déterminant $-1$.`
    });
  };

  const eucAngle = () => {
    const { N, M } = rotation(), t = M[0][0] + M[1][1] + M[2][2], c = [t - N, 2 * N];
    return exo({
      title: 'Angle d\'une rotation de l\'espace', skill: 'Lire l\'angle sur la trace',
      statement: r`La matrice $R = \frac{1}{${N}}${mat(M)}$ est celle d'une rotation de l'espace, d'angle $\theta$.

**Que vaut $\cos\theta$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Un nombre', hint1: 'La trace ne dépend pas de la base : choisir une base orthonormée adaptée à l\'axe de la rotation.', hint2: r`Dans une telle base, la trace est $1 + 2\cos\theta$.`,
      solution: r`Dans une base orthonormée dont le premier vecteur dirige l'axe, la matrice de la rotation est $\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix}$, de trace $1 + 2\cos\theta$.

La trace de $R$ vaut $${fr(t, N)}$. Donc $\cos\theta = \frac{1}{2}\left(${fr(t, N)} - 1\right) = ${fr(...c)}$.`
    });
  };

  const eucPositif = () => {
    const a = rnd(1, 5), b = rnd(1, 7), m = Math.floor(b * b / a) + 1, s = Math.random() < 0.5 ? 1 : -1;
    return exo({
      title: 'Condition pour avoir un produit scalaire', skill: 'Étudier une forme bilinéaire symétrique',
      statement: r`Pour un réel $m$, on pose sur $\mathbb{R}^2$ : $\varphi(x, y) = ${lin([[a, 'x_1y_1'], [s * b, '(x_1y_2 + x_2y_1)'], [1, 'mx_2y_2']])}$.

**Quel est le plus petit entier $m$ pour lequel $\varphi$ est un produit scalaire ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`$\varphi$ est bilinéaire et symétrique : il reste à étudier le signe de $\varphi(x, x)$.`, hint2: r`Mettre $\varphi(x, x) = ${lin([[a, 'x_1^2'], [2 * s * b, 'x_{1}x_2'], [1, 'mx_2^2']])}$ sous forme canonique par rapport à $x_1$. Il faut $\varphi(x, x) > 0$ pour **tout** $x \neq 0$.`,
      solution: r`$\varphi(x, x) = ${lin([[a, 'x_1^2'], [2 * s * b, 'x_{1}x_2'], [1, 'mx_2^2']])} = ${a === 1 ? '' : a}\left(x_1 ${s < 0 ? '-' : '+'} ${fr(b, a) === '1' ? '' : fr(b, a)}x_2\right)^2 + \left(m - ${fr(b * b, a)}\right)x_2^2$.

Ce nombre est strictement positif pour tout $x \neq 0$ si et seulement si $m > ${fr(b * b, a)}$.

Le plus petit entier qui convient est $${m}$.${b * b % a ? '' : r` Pour $m = ${b * b / a}$, la forme est positive, mais elle s'annule pour un vecteur non nul : ce n'est pas un produit scalaire.`}`
    });
  };

  const eucComposee = () => {
    const L = [[1, 0, 0], [0, 1, 1], [1, 1, 0], [1, 0, -1], [1, 1, 1], [1, -1, 1], [1, 2, 2], [2, -1, 2], [2, 1, 0], [1, 0, 3], [1, 1, 2], [1, 2, -1]], [m, n] = melange(L), s = ps(m, n), A = ps(m, m), B = ps(n, n), c = [2 * s * s - A * B, A * B], eq = (t) => `${lin([[t[0], 'x'], [t[1], 'y'], [t[2], 'z']])} = 0`;
    return exo({
      title: 'Composée de deux réflexions', skill: 'Reconnaître une rotation de l\'espace',
      statement: r`Dans $\mathbb{R}^3$ usuel, $P$ est le plan d'équation $${eq(m)}$ et $Q$ le plan d'équation $${eq(n)}$. On compose les réflexions de plans $P$ et $Q$ : on obtient une rotation, d'angle $\theta$.

**Que vaut $\cos\theta$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Un nombre', hint1: r`L'axe est la droite $P \cap Q$. Raisonner dans le plan orthogonal à cet axe, qui contient les vecteurs normaux.`, hint2: r`Dans ce plan, on compose deux réflexions par rapport à des droites : l'angle de la rotation est le **double** de l'angle $\alpha$ des deux droites, et $\cos(2\alpha) = 2\cos^2\alpha - 1$.`,
      solution: r`Les vecteurs $m = ${cpl(m)}$ et $n = ${cpl(n)}$ sont normaux à $P$ et à $Q$. L'angle $\alpha$ des deux plans vérifie $\cos^2\alpha = \frac{\langle m, n \rangle^2}{\|m\|^2\|n\|^2} = \frac{${par(s)}^2}{${A} \times ${B}} = ${fr(s * s, A * B)}$.

La composée est une rotation d'axe $P \cap Q$ et d'angle $\theta = \pm 2\alpha$.

$\cos\theta = 2\cos^2\alpha - 1 = 2 \times ${fr(s * s, A * B)} - 1 = ${fr(...c)}$.${s ? '' : ' Les plans sont perpendiculaires : la composée est un demi-tour.'}`
    });
  };

  const eucCentre = () => {
    const [n, t] = pick([[90, [[0, -1], [1, 0]]], [-90, [[0, 1], [-1, 0]]], [180, [[-1, 0], [0, -1]]]]), w = [rnd(-5, 5), rnd(-5, 5)], b = [0, 1].map((i) => w[i] - ps(t[i], w)), f = (l, k) => `${lin([[l[0], 'x'], [l[1], 'y'], [k, '']])}`;
    if (!b[0] || !b[1]) return eucCentre();
    return exo({
      title: 'Centre d\'une rotation du plan', skill: 'Chercher un point invariant',
      statement: r`Dans le plan muni d'un repère orthonormé direct, l'application $f$ associe au point $M(x ; y)$ le point $M'(x' ; y')$ tel que $x' = ${f(t[0], b[0])}$ et $y' = ${f(t[1], b[1])}$. C'est une rotation.

**Donner les coordonnées de son centre.**`,
      answer: rep(w), placeholder: '(x ; y)', hint1: 'Le centre est le seul point confondu avec son image.', hint2: r`Résoudre $x' = x$ et $y' = y$.`,
      solution: r`Le centre $\Omega(x ; y)$ est invariant : $x = ${f(t[0], b[0])}$ et $y = ${f(t[1], b[1])}$.

La résolution de ce système donne $x = ${w[0]}$ et $y = ${w[1]}$.

La partie linéaire a pour matrice $${mat(t)}$ : c'est une rotation d'angle $${n === 180 ? r`\pi` : n > 0 ? r`\frac{\pi}{2}` : r`-\frac{\pi}{2}`}$, différente de l'identité. Le centre est donc unique.`
    });
  };

  const eucCritique = (juste) => {
    let u, w, k, v, a, b, nrm, x;
    do {
      [u, w, nrm] = pick([[[1, 1, 0], [1, -1, 0], [0, 0, 1]], [[1, 1, 1], [1, -1, 0], [1, 1, -2]], [[1, 0, 1], [1, 0, -1], [0, 1, 0]], [[1, 1, 1], [0, 1, -1], [-2, 1, 1]], [[0, 1, 1], [1, 0, 0], [0, 1, -1]], [[1, 2, 2], [2, 1, -2], [2, -2, 1]], [[1, -1, 1], [1, 1, 0], [1, -1, -2]]]);
      k = rnd(-2, 2, [0]); v = w.map((t, i) => t + k * u[i]); a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); const c = rnd(-2, 2, [0]); x = u.map((t, i) => a * t + b * w[i] + c * nrm[i]);
    } while (v.every((t) => !t) || Math.max(...x.map(Math.abs)) > 9);
    const U = ps(u, u), W = ps(w, w), bad = juste === true ? pick([1, 3]) : rnd(1, 3), y = u.map((t, i) => a * t + b * w[i] + 0), kb = bad === 1 ? k * U : k, wb = v.map((t, i) => t - kb * u[i] + 0), V = ps(v, v);
    if (bad === 1 && U === 1 || wb.every((t) => !t) || (bad === 3 && (b * W + a * k * U) * W === b * W * V)) return eucCritique(juste);
    return critique({
      titre: 'projection orthogonale', enonce: r`Dans $\mathbb{R}^3$ usuel, on donne $u = ${cpl(u)}$ et $v = ${cpl(v)}$. Calculer le projeté orthogonal de $x = ${cpl(x)}$ sur $F = \mathrm{Vect}(u, v)$.`,
      etapes: [bad === 1 ? r`On orthogonalise. Avec $\langle u, v \rangle = ${k * U}$, on pose $w = v ${lin([[1, 'x'], [-k * U, 'u']]).slice(1)}$ : ce vecteur est orthogonal à $u$.` : r`On orthogonalise. Avec $\langle u, v \rangle = ${k * U}$ et $\|u\|^2 = ${U}$, on pose $w = v ${lin([[1, 'x'], [-k, 'u']]).slice(1)}$ : ce vecteur est orthogonal à $u$.`,
        bad === 2 ? r`On trouve $w = ${cpl(wb)}$. La famille $(u, w)$ est donc une base **orthonormée** de $F$.` : r`On trouve $w = ${cpl(wb)}$. La famille $(u, w)$ est une base de $F$.`,
        bad === 2 ? r`Donc $p(x) = \langle x, u \rangle u + \langle x, w \rangle w$, avec $\langle x, u \rangle = ${a * U}$ et $\langle x, w \rangle = ${b * W}$.` : bad === 3 ? r`Donc $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, v \rangle}{\|v\|^2}v$, avec $\langle x, u \rangle = ${a * U}$ et $\langle x, v \rangle = ${b * W + a * k * U}$.` : r`Donc $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, w \rangle}{\|w\|^2}w$.`,
        'Il reste à remplacer les vecteurs par leurs coordonnées pour obtenir $p(x)$.'],
      fausse: bad,
      pourquoi: [r`Le coefficient est $\frac{\langle u, v \rangle}{\|u\|^2} = \frac{${k * U}}{${U}} = ${k}$. Avec $w = ${cpl(wb)}$, on aurait $\langle u, w \rangle = ${ps(u, wb)} \neq 0$.`,
        r`La famille est orthogonale, mais pas orthonormée : $\|u\|^2 = ${U}$ et $\|w\|^2 = ${W}$. Il faut diviser par ces deux nombres dans la formule du projeté.`,
        r`Cette formule demande une base **orthogonale** de $F$. Or $\langle u, v \rangle = ${k * U} \neq 0$ : il fallait utiliser $w$, qui venait d'être calculé.`][bad - 1],
      correction: r`$w = v ${lin([[1, 'x'], [-k, 'u']]).slice(1)} = ${cpl(w)}$. Alors $p(x) = \frac{${a * U}}{${U}}u + \frac{${b * W}}{${W}}w = ${lin([[a, 'u'], [b, 'w']])} = ${cpl(y)}$. Contrôle : $x - p(x) = ${cpl(x.map((t, i) => t - y[i] + 0))}$ est orthogonal à $u$ et à $v$.`,
      indice: 'Vérifier chaque orthogonalité annoncée par un produit scalaire.', indice2: r`Dans une base orthogonale $(u, w)$ de $F$ : $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, w \rangle}{\|w\|^2}w$.`,
      juste: juste === true ? { demande: r`**Donner les coordonnées exactes de $p(x)$.**`, answer: rep(y), placeholder: '(… ; … ; …)' } : null
    });
  };
  const eucRectifier = () => eucCritique(true);

  const eucManque = () => manque([
    { s: r`$(u_1, \ldots, u_p)$ est une famille orthogonale d'un espace préhilbertien.`, c: 'Cette famille est libre.', h: [r`Aucun des vecteurs $u_i$ n'est nul.`, r`Les vecteurs $u_i$ sont deux à deux distincts.`, r`$p$ est inférieur à la dimension de l'espace.`, r`La somme des $u_i$ n'est pas nulle.`],
      f: [
        r`La famille $(0, u)$, avec $u \neq 0$, est orthogonale et formée de vecteurs distincts : est-elle libre ?`,
        r`Dans un espace de dimension $3$, la famille $(0, u)$ a moins de $3$ vecteurs et elle est orthogonale : est-elle libre ?`,
        r`La famille $(0, u)$, avec $u \neq 0$, est orthogonale et de somme $u \neq 0$ : est-elle libre ?`
      ],
      p: r`La famille $(0, u)$ avec $u \neq 0$ est orthogonale, formée de vecteurs distincts, de somme non nulle, et elle est liée.` },
    { s: r`$F$ est un sous-espace vectoriel d'un espace préhilbertien $E$, de dimension quelconque.`, c: r`$E = F \oplus F^\perp$.`, h: [r`$F$ est de dimension finie.`, r`$F$ est différent de $\{0\}$ et de $E$.`, r`$E$ n'est pas de dimension finie.`, r`$F^\perp$ est différent de $\{0\}$.`],
      f: [
        r`Dans l'espace des fonctions continues sur $[0 ; 1]$, le sous-espace des fonctions nulles en $0$ n'est ni $\{0\}$ ni $E$, et son orthogonal est réduit à $0$.`,
        r`C'est au contraire quand $E$ n'est pas de dimension finie que le résultat peut tomber en défaut : la somme $F + F^\perp$ peut être plus petite que $E$.`,
        r`Même si $F^\perp$ n'est pas nul, il peut être trop petit pour compléter $F$. Que faut-il pour projeter tout vecteur sur $F$ ?`
      ],
      p: r`Avec une base orthonormée finie de $F$, on construit le projeté orthogonal, donc la décomposition. En dimension infinie, $F$ et $F^\perp$ sont toujours en somme directe, mais leur somme peut être différente de $E$.` },
    { s: r`$A \in \mathcal{M}_2(\mathbb{R})$ vérifie $A^{\top}A = I$.`, c: r`$A$ est la matrice d'une rotation dans toute base orthonormée directe.`, h: [r`$\det A = 1$.`, r`$\det A \neq 0$.`, r`$A$ est inversible et $A^{-1} = A^{\top}$.`, r`$A$ est symétrique.`],
      f: [
        r`C'est déjà vrai : $A^{\top}A = I$ donne $(\det A)^2 = 1$. Une réflexion vérifie aussi cette condition.`,
        r`C'est une autre écriture de $A^{\top}A = I$ : elle est vraie aussi pour une réflexion.`,
        r`La matrice $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ est orthogonale et symétrique : quelle transformation représente-t-elle ?`
      ],
      p: r`$A^{\top}A = I$ donne déjà $\det A = \pm 1$ et $A^{-1} = A^{\top}$ : ces conditions n'apportent rien. Une réflexion les vérifie, avec $\det A = -1$.` },
    { s: r`$\varphi$ est une forme bilinéaire symétrique sur $E$, avec $\varphi(x, x) \ge 0$ pour tout $x$.`, c: r`$\varphi$ est un produit scalaire.`, h: [r`$\varphi(x, x) = 0$ seulement si $x = 0$.`, r`$\varphi(0, 0) = 0$.`, r`$\varphi(x, y) = \varphi(y, x)$ pour tous $x$ et $y$.`, r`$\varphi$ n'est pas la forme nulle.`],
      f: [
        r`C'est vrai pour toute forme bilinéaire : cela n'apporte rien. Que se passe-t-il si $\varphi(x, x) = 0$ avec $x \neq 0$ ?`,
        r`C'est la symétrie, déjà donnée dans l'énoncé. Quelle propriété d'un produit scalaire manque encore ?`,
        r`Sur $\mathbb{R}^2$, $\varphi(x, y) = x_1y_1$ n'est pas nulle, mais $\varphi(e_2, e_2) = 0$ avec $e_2 = (0 ; 1)$.`
      ],
      p: r`Sur $\mathbb{R}^2$, $\varphi(x, y) = x_1y_1$ est bilinéaire, symétrique, positive et non nulle, mais $\varphi(e_2, e_2) = 0$ avec $e_2 = (0 ; 1)$.` }
  ], 'Certaines propositions se déduisent déjà de ce qu\'on sait : elles n\'apportent rien.', 'Pour les autres, chercher un cas où le vecteur nul ou une réflexion fait échouer la conclusion.');

  const eucJuger = (n) => juger({
    titre: 'Espaces euclidiens : juger des affirmations', sujet: r`$E$ est un espace euclidien de dimension $n \ge 2$, $x$ et $y$ sont des vecteurs de $E$, $F$ est un sous-espace vectoriel de $E$.`,
    indice: r`Faire une figure dans le plan, ou développer un carré de norme.`, indice2: r`Attention aux sens des implications, et au vecteur nul.`
  }, [
    [r`Si $\|x + y\|^2 = \|x\|^2 + \|y\|^2$, alors $x$ et $y$ sont orthogonaux.`, r`En développant, il reste $2\langle x, y \rangle = 0$ : dans un espace réel, le théorème de Pythagore est une équivalence.`],
    [r`$|\langle x, y \rangle| = \|x\|\,\|y\|$ si et seulement si $x$ et $y$ sont colinéaires.`, r`C'est le cas d'égalité de Cauchy-Schwarz.`],
    [r`$\dim F + \dim F^\perp = n$.`, r`En dimension finie, $E = F \oplus F^\perp$.`],
    [r`Si $\|x\| = \|y\|$, alors $x + y$ et $x - y$ sont orthogonaux.`, r`$\langle x + y, x - y \rangle = \|x\|^2 - \|y\|^2 = 0$ : ce sont les diagonales d'un losange.`],
    [r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour **tout** $z \in E$, alors $x = y$.`, r`On choisit $z = x - y$ : $\|x - y\|^2 = 0$.`],
    [r`Une application linéaire qui conserve les normes conserve aussi le produit scalaire.`, r`Le produit scalaire s'exprime avec des normes : $4\langle x, y \rangle = \|x + y\|^2 - \|x - y\|^2$.`]
  ], [
    [r`$|\langle x, y \rangle| = \|x\|\,\|y\|$ pour tous vecteurs $x$ et $y$.`, r`C'est une inégalité en général : pour deux vecteurs orthogonaux non nuls, le premier membre est nul.`],
    [r`$\|x + y\| = \|x\| + \|y\|$ pour tous vecteurs $x$ et $y$.`, r`C'est l'inégalité triangulaire, stricte en général : avec $y = -x \neq 0$, le premier membre est nul.`],
    [r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour **un** vecteur $z$ non nul, alors $x = y$.`, r`Cela dit seulement que $x - y$ est orthogonal à $z$.`],
    [r`Toute matrice de déterminant $1$ est orthogonale.`, r`Faux pour $\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ : elle ne conserve pas les normes.`],
    [r`Une projection orthogonale est une isométrie.`, r`Elle diminue les normes : $\|p(x)\| \le \|x\|$, et son noyau n'est pas réduit à $\{0\}$ en général.`],
    [r`Toute famille orthogonale est libre.`, r`Il faut préciser que ses vecteurs ne sont pas nuls.`]
  ], n);

  const eucOrdre = () => pick([
    () => preuve('inégalité de Cauchy-Schwarz', r`Soit $x$ et $y$ deux vecteurs d'un espace préhilbertien réel, avec $y \neq 0$. On veut démontrer que $\langle x, y \rangle^2 \le \|x\|^2\|y\|^2$.`, [
      r`Pour tout réel $t$, on pose $P(t) = \|x + ty\|^2$. C'est un nombre positif.`, r`On développe : $P(t) = \|y\|^2t^2 + 2t\langle x, y \rangle + \|x\|^2$.`, r`Comme $y \neq 0$, cette expression est un polynôme du second degré en $t$, et il ne change pas de signe.`, r`Son discriminant est donc négatif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$.`, r`On divise cette inégalité par $4$ et on obtient le résultat.`
    ], r`L'hypothèse $y \neq 0$ sert à parler d'un polynôme du second degré. Le cas $y = 0$ se traite à part : les deux membres sont nuls.`),
    () => preuve('une famille orthogonale est libre', r`Soit $(u_1, \ldots, u_p)$ une famille orthogonale de vecteurs **non nuls**. On veut démontrer qu'elle est libre.`, [
      r`Soit $\lambda_1, \ldots, \lambda_p$ des réels tels que $\lambda_1u_1 + \ldots + \lambda_pu_p = 0$.`, r`On fixe un indice $j$ et on prend le produit scalaire de cette égalité avec $u_j$ : $\sum_i \lambda_i\langle u_i, u_j \rangle = 0$.`, r`La famille est orthogonale, donc dans cette somme il ne reste que le terme $i = j$ : $\lambda_j\|u_j\|^2 = 0$.`, r`Comme $u_j \neq 0$, on a $\|u_j\|^2 \neq 0$, et donc $\lambda_j = 0$.`, r`L'indice $j$ était quelconque : tous les coefficients sont nuls et la famille est libre.`
    ], 'Le produit scalaire avec un vecteur de la famille isole un seul coefficient. C\'est aussi ce qui donne les coordonnées dans une base orthonormée.'),
    () => preuve('le projeté orthogonal est le point le plus proche', r`Soit $F$ un sous-espace de dimension finie, $x \in E$ et $p$ le projeté orthogonal de $x$ sur $F$. On veut démontrer que $\|x - p\| \le \|x - y\|$ pour tout $y \in F$.`, [
      r`Soit $y \in F$. On décompose : $x - y = (x - p) + (p - y)$.`, r`Dans cette somme, $x - p$ est dans $F^\perp$ par définition de $p$, et $p - y$ est dans $F$.`, r`Ces deux vecteurs sont donc orthogonaux, et le théorème de Pythagore donne $\|x - y\|^2 = \|x - p\|^2 + \|p - y\|^2$.`, r`Le dernier carré est positif, donc $\|x - y\|^2 \ge \|x - p\|^2$.`, r`On passe aux racines carrées, car les normes sont positives : $\|x - p\| \le \|x - y\|$.`
    ], r`L'égalité a lieu seulement si $\|p - y\| = 0$ : le projeté est le **seul** point de $F$ le plus proche de $x$.`)
  ])();

  // ===================================================================== capes-06 : intégration
  const intGraphe = () => {
    let y; do { y = [rnd(-2, 4)]; for (let i = 0; i < 5; i++) y.push(y[i] + rnd(-2, 2)); } while (y.some((v) => v < -3 || v > 4) || new Set(y).size < 3 || !y.some((v) => v < 0) || !y.some((v) => v > 0));
    const P = plan(0, 5, Math.min(...y, 0) - 1, Math.max(...y, 1) + 1, 36), s = y.reduce((a, v, i) => a + v * (i % 5 ? 2 : 1), 0), tr = [0, 1, 2, 3, 4].map((i) => fr(y[i] + y[i + 1], 2));
    return exo({
      title: 'Intégrale lue sur un graphique', skill: 'Interpréter une intégrale comme une aire algébrique',
      statement: r`La fonction $f$ est affine entre deux points marqués successifs.${svg(P.w, P.h, `Quadrillage d'unité 1. La ligne brisée joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + poly(y.map((v, i) => [P.X(i), P.Y(v)]), BLUE) + y.map((v, i) => dot(P.X(i), P.Y(v), BLUE)).join(''))}**Calculer $\int_0^5 f(t)\,\mathrm{d}t$.**

*Entier ou fraction irréductible.*`,
      answer: ft(s, 2), placeholder: 'Un nombre', hint1: r`Découper $[0 ; 5]$ en cinq intervalles de longueur $1$.`, hint2: r`Sur un intervalle où $f$ est affine, l'intégrale est la longueur multipliée par la moyenne des deux valeurs extrêmes. Elle peut être négative.`,
      solution: r`Sur chaque intervalle de longueur $1$, l'intégrale est la moyenne des deux valeurs aux bornes (aire algébrique d'un trapèze).

On trouve successivement $${tr.join(' ; ')}$.

La somme de ces cinq nombres est $${fr(s, 2)}$ (relation de Chasles). Les parties sous l'axe comptent négativement.`
    });
  };

  const intMoyenne = () => {
    const c = rnd(2, 4), a = 3 * rnd(-2, 3, [0]), b = 2 * rnd(-3, 3), d = rnd(-5, 5), m = a / 3 * c * c + b / 2 * c + d;
    return exo({
      title: 'Valeur moyenne d\'une fonction', skill: 'Appliquer la définition de la valeur moyenne',
      statement: r`Soit $f(t) = ${lin([[a, 't^2'], [b, 't'], [d, '']])}$.

**Calculer la valeur moyenne de $f$ sur $[0 ; ${c}]$.**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`La valeur moyenne est l'intégrale divisée par la longueur de l'intervalle.`, hint2: r`Une primitive de $f$ est $F(t) = ${lin([[a / 3, 't^3'], [b / 2, 't^2'], [d, 't']])}$.`,
      solution: r`Une primitive de $f$ est $F(t) = ${lin([[a / 3, 't^3'], [b / 2, 't^2'], [d, 't']])}$, et $F(0) = 0$.

La valeur moyenne est $\frac{1}{${c} - 0}\int_0^{\,${c}} f(t)\,\mathrm{d}t = \frac{F(${c})}{${c}} = \frac{${m * c}}{${c}} = ${m}$.

Comme $f$ est continue, elle prend cette valeur en au moins un point de l'intervalle.`
    });
  };

  const intSubst = () => {
    const n = rnd(2, 4), b = rnd(1, 3), a = rnd(1, 2), u1 = a * a + b, k = pick([1, 2, 4, 6]), p = k * (u1 ** (n + 1) - b ** (n + 1)), q = 2 * (n + 1);
    return exo({
      title: 'Intégrale avec changement de variable', skill: 'Choisir un changement de variable',
      statement: r`**Calculer** $\displaystyle \int_0^{\,${a}} ${k === 1 ? '' : k}t\,${b ? `(t^2 + ${b})^${n}` : r`\left(t^2\right)^${n}`}\,\mathrm{d}t$.

*Entier ou fraction irréductible.*`,
      answer: ft(p, q), placeholder: 'Un nombre', hint1: r`Poser $u = ${b ? `t^2 + ${b}` : 't^2'}$, sans oublier de changer les bornes.`, hint2: r`$\mathrm{d}u = 2t\,\mathrm{d}t$, donc $${k === 1 ? '' : k}t\,\mathrm{d}t = ${fr(k, 2) === '1' ? '' : fr(k, 2)}\,\mathrm{d}u$.`,
      solution: r`On pose $u = ${b ? `t^2 + ${b}` : 't^2'}$ : c'est une fonction dérivable, de dérivée continue. Quand $t$ va de $0$ à $${a}$, $u$ va de $${b}$ à $${u1}$, et $${k === 1 ? '' : k}t\,\mathrm{d}t = ${fr(k, 2) === '1' ? '' : fr(k, 2)}\,\mathrm{d}u$.

L'intégrale vaut $${fr(k, 2) === '1' ? '' : fr(k, 2)}\int_{${b}}^{\,${u1}} u^${n}\,\mathrm{d}u = ${fr(k, 2) === '1' ? '' : r`${fr(k, 2)} \times `}\frac{${b ? `${u1}^${n + 1} - ${b}^${n + 1}` : `${u1}^${n + 1}`}}{${n + 1}} = ${fr(p, q)}$.`
    });
  };

  const intParties = () => {
    const a = rnd(-5, 5, [0]), b = rnd(-6, 6), x = b, y = a - b;
    return exo({
      title: 'Intégration par parties avec une exponentielle', skill: 'Intégrer par parties',
      statement: r`L'intégrale $\displaystyle \int_0^{\,1} ${b ? `(${lin([[a, 't'], [b, '']])})` : lin([[a, 't']])}e^{t}\,\mathrm{d}t$ s'écrit $xe + y$, avec $x$ et $y$ entiers.

**Donner le couple $(x ; y)$.**`,
      answer: rep([x + 0, y + 0]), placeholder: '(x ; y)', hint1: 'Dériver le polynôme et intégrer l\'exponentielle.', hint2: r`$\int_0^{\,1} u(t)v'(t)\,\mathrm{d}t = \left[u(t)v(t)\right]_0^{\,1} - \int_0^{\,1} u'(t)v(t)\,\mathrm{d}t$, avec $u(t) = ${lin([[a, 't'], [b, '']])}$ et $v(t) = e^t$.`,
      solution: r`On pose $u(t) = ${lin([[a, 't'], [b, '']])}$ et $v'(t) = e^t$. Alors $u'(t) = ${a}$ et $v(t) = e^t$.

$\left[u(t)v(t)\right]_0^{\,1} = ${lin([[a + b, 'e'], [-b, '']])}$ et $\int_0^{\,1} u'(t)v(t)\,\mathrm{d}t = ${a === 1 ? '' : a === -1 ? '-' : a}(e - 1) = ${lin([[a, 'e'], [-a, '']])}$.

Par différence, l'intégrale vaut $${lin([[x, 'e'], [y, '']])}$, donc $(x ; y) = ${cpl([x, y + 0])}$.`
    });
  };

  const intBornes = () => {
    const n = rnd(1, 2), a = rnd(2, 6 - n), x = rnd(1, 5 - n), D = (t) => 1 + t ** n, A = x * x, B = a * x, p = 2 * x * D(B) - a * D(A), q = D(A) * D(B), f = n === 1 ? r`\frac{1}{1 + t}` : r`\frac{1}{1 + t^2}`;
    return exo({
      title: 'Dériver une intégrale par rapport à ses bornes', skill: 'Appliquer le théorème fondamental et la dérivée d\'une composée',
      statement: r`Pour $x > 0$, on pose $\displaystyle F(x) = \int_{${a}x}^{x^2} ${f}\,\mathrm{d}t$.

**Calculer $F'(${x})$.**

*Entier ou fraction irréductible.*`,
      answer: ft(p, q), placeholder: 'Un nombre', hint1: r`Si $\Phi$ est une primitive de la fonction $f$ à intégrer, alors $F(x) = \Phi(x^2) - \Phi(${a}x)$. Il n'est pas nécessaire de calculer $\Phi$.`, hint2: r`On dérive chaque terme comme une composée : $F'(x) = 2x\,f(x^2) - ${a}f(${a}x)$.`,
      solution: r`La fonction $f : t \mapsto ${f}$ est continue sur $[0 ; +\infty[$ : elle a une primitive $\Phi$, et $F(x) = \Phi(x^2) - \Phi(${a}x)$.

Donc $F'(x) = 2x\,f(x^2) - ${a}f(${a}x)$.

En $${x}$ : $F'(${x}) = ${2 * x} \times \frac{1}{${D(A)}} - ${a} \times \frac{1}{${D(B)}} = ${fr(p, q)}$.`
    });
  };

  const intEleve = () => {
    const f = () => [rnd(1, 4), rnd(1, 4)]; let A, B, C; do { A = f(); B = f(); C = f(); } while ([[A, B], [A, C], [B, C]].some(([u, v]) => u.slice().sort().join() === v.slice().sort().join()));
    const t = (n) => (n === 1 ? 't' : `t^${n}`), I = ([a, b]) => r`\int_0^{\,1} ${t(a)} \times ${t(b)}\,\mathrm{d}t`, w = ([a, b]) => (a + 1) * (b + 1);
    return prevoir({
      titre: 'intégrale d\'un produit', contexte: 'Voici deux réponses d\'un étudiant.', copies: [r`$${I(A)} = \frac{1}{${w(A)}}$`, r`$${I(B)} = \frac{1}{${w(B)}}$`],
      demande: r`Que répondrait-il pour $${I(C)}$ ?`, answer: `1/${w(C)}`, placeholder: 'Une fraction', indice: r`Calculer séparément $\int_0^{\,1} ${t(A[0])}\,\mathrm{d}t$ et $\int_0^{\,1} ${t(A[1])}\,\mathrm{d}t$.`,
      regle: r`Il multiplie les intégrales des deux facteurs : $\frac{1}{${A[0] + 1}} \times \frac{1}{${A[1] + 1}} = \frac{1}{${w(A)}}$. Il croit que l'intégrale d'un produit est le produit des intégrales.`,
      calcul: r`$\frac{1}{${C[0] + 1}} \times \frac{1}{${C[1] + 1}} = \frac{1}{${w(C)}}$.`, juste: r`$\int_0^{\,1} t^{${C[0] + C[1]}}\,\mathrm{d}t = \frac{1}{${C[0] + C[1] + 1}}$.`,
      aide: r`Lui faire tester sa règle avec $\int_0^2 1 \times 1\,\mathrm{d}t$ : elle donnerait $4$ au lieu de $2$. L'intégrale est linéaire, pas multiplicative.`
    });
  };

  const intSingulier = () => {
    const a = rnd(1, 5), b = rnd(1, 6), k = rnd(1, 4), c = rnd(-3, 3), pre = Math.random() < 0.5, d = c ? `(${lin([[1, 't'], [-c, '']])})` : 't', f = r`\frac{${k}}{${d}^2}`, e = [
      ...(pre ? [r`La fonction $f : t \mapsto ${f}$ est strictement positive partout où elle est définie.`] : []), r`Une primitive de $f(t) = ${f}$ est $F(t) = \frac{-${k}}{${c ? lin([[1, 't'], [-c, '']]) : 't'}}$.`, r`Donc $I = F(${c + b}) - F(${c - a})$.`, r`On remplace : $I = -${fr(k, b)} - ${fr(k, a)} = ${fr(-k * (a + b), a * b)}$.`];
    return critique({
      titre: 'intégrale qui traverse une singularité', enonce: r`Étudier l'intégrale $\displaystyle I = \int_{${c - a}}^{\,${c + b}} ${f}\,\mathrm{d}t$.`, etapes: e, fausse: pre ? 3 : 2,
      pourquoi: r`La formule $\int_a^b f = F(b) - F(a)$ demande que $f$ soit continue sur **tout** l'intervalle. Ici $f$ n'est pas définie en $${c}$, et n'est pas bornée autour de ce point. Le résultat négatif, pour une fonction positive, aurait dû alerter.`,
      correction: r`On étudie séparément les deux côtés de $${c}$. Pour $x > ${c}$, l'intégrale de $f$ entre $x$ et $${c + b}$ vaut $\frac{${k}}{${c ? lin([[1, 'x'], [-c, '']]) : 'x'}} - ${fr(k, b)}$ : elle tend vers $+\infty$ quand $x \to ${c}$. L'intégrale $I$ diverge.`,
      indice: 'Comparer le signe de la fonction et celui du résultat, puis chercher l\'étape responsable.', indice2: 'Quelles sont les hypothèses du théorème qui relie intégrale et primitive ?'
    });
  };

  const intDivergent = (juste) => {
    const p = rnd(1, 4), q = rnd(p + 1, 9), a = rnd(1, 5), bad = juste === true ? 2 : rnd(1, 3), A = a === 1 ? '' : a, d = a * (q - p), f = r`\frac{${a}}{t + ${p}} - \frac{${a}}{t + ${q}}`, prim = r`${A}\ln\left(\frac{t + ${p}}{t + ${q}}\right)`;
    return critique({
      titre: 'intégrale sur un intervalle non borné', enonce: r`Étudier et calculer $\displaystyle I = \int_0^{+\infty} \left(${f}\right)\mathrm{d}t$.`,
      etapes: [bad === 1 ? r`La fonction à intégrer tend vers $0$ en $+\infty$, donc l'intégrale $I$ converge.` : r`On a $${f} = \frac{${d}}{(t + ${p})(t + ${q})}$, positif et équivalent à $\frac{${d}}{t^2}$ en $+\infty$ : l'intégrale $I$ converge.`,
        bad === 2 ? r`Par linéarité, $I = \int_0^{+\infty} \frac{${a}}{t + ${p}}\,\mathrm{d}t - \int_0^{+\infty} \frac{${a}}{t + ${q}}\,\mathrm{d}t$.` : r`Une primitive sur $[0 ; +\infty[$ est $t \mapsto ${prim}$.`,
        bad === 2 ? r`Ces deux intégrales valent $+\infty$, donc $I = 0$.` : bad === 3 ? r`Quand $t \to +\infty$, cette primitive tend vers $+\infty$, car $\ln t \to +\infty$.` : r`Quand $t \to +\infty$, le quotient $\frac{t + ${p}}{t + ${q}}$ tend vers $1$, donc cette primitive tend vers $0$.`,
        bad === 2 ? r`On vérifie que la fonction à intégrer est continue sur $[0 ; +\infty[$, ce qui confirme que seule la borne $+\infty$ pose problème.` : bad === 3 ? r`Donc l'intégrale $I$ diverge.` : r`On soustrait la valeur en $0$ pour obtenir $I$.`],
      fausse: bad,
      pourquoi: [r`Une limite nulle ne suffit pas : $\frac{1}{t + 1}$ tend vers $0$ en $+\infty$ et son intégrale diverge. L'intégrale $I$ converge bien, mais pour une autre raison.`,
        r`La linéarité ne s'applique qu'à deux intégrales **convergentes**. Ici, les deux divergent, et l'écriture « $\infty - \infty$ » n'a pas de sens.`,
        r`Le quotient $\frac{t + ${p}}{t + ${q}}$ tend vers $1$, donc son logarithme tend vers $\ln 1 = 0$. Le résultat contredit d'ailleurs la première étape.`][bad - 1],
      correction: r`La fonction est équivalente à $\frac{${d}}{t^2}$ en $+\infty$ : $I$ converge. Une primitive est $${prim}$, de limite $0$ en $+\infty$. Donc $I = 0 - ${A}\ln${fr(p, q) === String(p) ? p : r`\left(${fr(p, q)}\right)`} = ${A}\ln${q % p ? r`\left(${fr(q, p)}\right)` : `(${q / p})`}$.`,
      indice: 'Séparer deux questions : l\'intégrale converge-t-elle, et combien vaut-elle ?', indice2: 'Une intégrale sur un intervalle non borné ne se coupe en deux que si les deux morceaux convergent.',
      juste: juste === true ? { demande: r`En réalité, $I = ${A}\ln r$. **Donner la valeur exacte de $r$.**

*Entier ou fraction irréductible.*`, answer: ft(q, p), placeholder: 'r' } : null
    });
  };
  const intRectifier = () => intDivergent(true);

  const intLimite = () => {
    const c = rnd(1, 5), d = rnd(1, 5), a = rnd(-5, 6), b = rnd(-5, 6, [-a]);
    if (a * d === b * c) return intLimite();
    return exo({
      title: 'Limite d\'une suite d\'intégrales', skill: 'Repérer où se concentre une intégrale',
      statement: r`Pour $n \in \mathbb{N}$, on pose $\displaystyle I_n = \int_0^{\,1} t^n\,\frac{${lin([[a, 't'], [b, '']])}}{${lin([[c, 't'], [d, '']])}}\,\mathrm{d}t$.

**Donner la limite de $nI_n$ quand $n \to +\infty$.**

*Entier ou fraction irréductible.*`,
      answer: ft(a + b, c + d), placeholder: 'Un nombre', hint1: r`Intégrer par parties, en intégrant $t^n$ et en dérivant le quotient, noté $f$.`, hint2: r`On obtient $I_n = \frac{f(1)}{n + 1} - \frac{1}{n + 1}\int_0^{\,1} t^{n + 1}f'(t)\,\mathrm{d}t$. Majorer la dernière intégrale.`,
      solution: r`Soit $f(t) = \frac{${lin([[a, 't'], [b, '']])}}{${lin([[c, 't'], [d, '']])}}$. Elle est dérivable à dérivée continue sur $[0 ; 1]$, car le dénominateur ne s'y annule pas.

Une intégration par parties donne $I_n = \frac{f(1)}{n + 1} - \frac{1}{n + 1}\int_0^{\,1} t^{n + 1}f'(t)\,\mathrm{d}t$.

$f'$ est continue sur $[0 ; 1]$, donc bornée par un réel $M$, et la dernière intégrale est majorée en valeur absolue par $\frac{M}{n + 2}$, qui tend vers $0$.

Donc $nI_n \to f(1) = ${fr(a + b, c + d)}$.`
    });
  };

  const intIntervalle = () => {
    const s = pick([1, 1, 2, 3]), b = rnd(1, 6), B = s * b, lo = s === 1 ? String(1 - b) : ft(1 - B, s), hi = ft(1, s), al = s === 1 ? r`\alpha` : r`${s}\alpha`;
    return exo({
      title: 'Convergence selon un paramètre', skill: 'Étudier les deux bornes d\'une intégrale',
      statement: r`Soit $\alpha$ un réel. On considère $\displaystyle I(\alpha) = \int_0^{+\infty} \frac{\mathrm{d}t}{t^{${al}}(1 + t^{${B === 1 ? '1' : B}})}$.`.replace('t^{1}', 't') + r`

**Donner l'ensemble des réels $\alpha$ pour lesquels cette intégrale converge.**

*Écrire un intervalle.*`,
      answer: `]${lo} ; ${hi}[`, answerType: 'intervalle', placeholder: ']a ; b[', hint1: r`Il y a deux problèmes à étudier séparément : en $0$ et en $+\infty$.`, hint2: r`En $0$, la fonction est équivalente à $\frac{1}{t^{${al}}}$. En $+\infty$, elle est équivalente à $\frac{1}{t^{${al} + ${B}}}$. Les conditions sont opposées.`,
      solution: r`La fonction est continue et strictement positive sur $]0 ; +\infty[$ : on peut utiliser des équivalents.

• En $0$, elle est équivalente à $\frac{1}{t^{${al}}}$ : l'intégrale converge si et seulement si $${al} < 1$${s === 1 ? '' : r`, soit $\alpha < ${fr(1, s)}$`}.

• En $+\infty$, elle est équivalente à $\frac{1}{t^{${al} + ${B}}}$ : l'intégrale converge si et seulement si $${al} + ${B} > 1$, soit $\alpha > ${fr(1 - B, s)}$.

L'intégrale converge si et seulement si $\alpha \in \left]${fr(1 - B, s)} ; ${fr(1, s)}\right[$.`
    });
  };

  const intReste = () => {
    const p = pick([2, 3, 4]), m = rnd(1, 4), c = { 2: [10, 20, 50, 100, 200, 25, 40], 3: [8, 18, 32, 50, 72, 98, 128, 200, 162, 242], 4: [24, 81, 192, 375, 648, 1029, 1536, 2187, 3000] }[p], T = pick(c), M = m;
    // sum_{n>N} M/n^p <= M/((p-1)N^(p-1)) <= 1/T
    let N = 1; while (M * T > (p - 1) * N ** (p - 1)) N++;
    return exo({
      title: 'Majorer le reste d\'une série par une intégrale', skill: 'Comparer une série et une intégrale',
      statement: r`On note $R_N = \sum_{n = N + 1}^{+\infty} \frac{${M}}{n^${p}}$. Une comparaison avec une intégrale donne $\displaystyle R_N \le \int_N^{+\infty} \frac{${M}}{t^${p}}\,\mathrm{d}t$.

**Quel est le plus petit entier $N$ pour lequel ce majorant est inférieur ou égal à $\frac{1}{${nb(T)}}$ ?**`,
      answer: String(N), placeholder: 'Un entier', hint1: 'Calculer d\'abord l\'intégrale en fonction de $N$.', hint2: r`$\int_N^{+\infty} \frac{\mathrm{d}t}{t^${p}} = \frac{1}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}}$.`,
      solution: r`$\int_N^{+\infty} \frac{${M}}{t^${p}}\,\mathrm{d}t = \frac{${M}}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}}$.

On veut $\frac{${M}}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}} \le \frac{1}{${nb(T)}}$, soit $${p === 2 ? 'N' : `N^{${p - 1}}`} \ge ${fr(M * T, p - 1)}$.

${p === 2 ? '' : r`$${N - 1}^{${p - 1}} = ${nb((N - 1) ** (p - 1))}$ et $${N}^{${p - 1}} = ${nb(N ** (p - 1))}$. `}Le plus petit entier qui convient est $N = ${N}$.

La fonction $t \mapsto \frac{${M}}{t^${p}}$ est décroissante : c'est ce qui permet la comparaison.`
    });
  };

  const intManque = () => manque([
    { s: r`$f$ est intégrable sur $[a ; b]$, avec $a < b$, positive, et $\int_a^b f(t)\,\mathrm{d}t = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ est décroissante.`, r`$f$ est continue par morceaux.`],
      f: [
        r`La fonction nulle partout sauf en $a$, où elle vaut $1$, est bornée, positive et d'intégrale nulle, sans être nulle.`,
        r`La fonction égale à $1$ en $a$ et nulle ailleurs est décroissante, positive et d'intégrale nulle, sans être nulle.`,
        r`Une fonction continue par morceaux peut être non nulle en quelques points isolés sans que son intégrale change.`
      ],
      p: r`Si une fonction continue et positive est strictement positive en un point, elle l'est sur un intervalle, et son intégrale est strictement positive. Sans continuité, la fonction nulle partout sauf en $a$, où elle vaut $1$, est positive, décroissante, continue par morceaux, et d'intégrale nulle.` },
    { s: r`$f$ et $g$ sont continues sur $[0 ; +\infty[$, avec $f \le g$, et $\int_0^{+\infty} g(t)\,\mathrm{d}t$ converge.`, c: r`$\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge.`, h: [r`$f$ est positive.`, r`$f$ est majorée.`, r`$f$ tend vers $0$ en $+\infty$.`, r`$g$ est strictement positive.`],
      f: [
        r`Prenez $f(t) = \frac{-1}{1 + t}$ : elle est majorée par $0$, et son intégrale tend vers $-\infty$.`,
        r`Tendre vers $0$ ne suffit pas : $f(t) = \frac{-1}{1 + t}$ tend vers $0$, et son intégrale tend vers $-\infty$.`,
        r`Le signe de $g$ ne contrôle pas $f$ vers le bas : avec $g(t) = \frac{1}{(1 + t)^2}$, $f(t) = \frac{-1}{1 + t}$ vérifie $f \le g$, et son intégrale diverge.`
      ],
      p: r`Pour une fonction positive, $x \mapsto \int_0^x f$ est croissante : majorée, elle converge. Avec $f(t) = \frac{-1}{1 + t}$ et $g(t) = \frac{1}{(1 + t)^2}$, on a $f \le g$, $f$ majorée, $f \to 0$ et $g > 0$, mais l'intégrale de $f$ diverge.` },
    { s: r`$f$ est définie sur $[a ; b]$ et intégrable. On pose $F(x) = \int_a^x f(t)\,\mathrm{d}t$.`, c: r`$F$ est dérivable sur $[a ; b]$ et $F' = f$.`, h: [r`$f$ est continue.`, r`$f$ est croissante.`, r`$f$ est positive.`, r`$f$ est bornée.`],
      f: [
        r`La fonction égale à $0$ avant $c$ et à $1$ après est croissante, mais $F$ a deux demi-tangentes différentes en $c$.`,
        r`Le signe de $f$ donne le sens de variation de $F$, pas sa dérivabilité : pensez à une fonction positive qui a un saut.`,
        r`Une fonction intégrable au sens de Riemann est déjà bornée. $F$ est alors continue, mais un saut de $f$ empêche $F$ d'être dérivable.`
      ],
      p: r`C'est le théorème fondamental de l'analyse. La fonction égale à $0$ avant $c$ et à $1$ après est croissante, positive et bornée, mais $F$ n'est pas dérivable en $c$.` },
    { s: r`$f$ est positive et intégrable sur tout segment de $[1 ; +\infty[$.`, c: r`$\sum_{n \ge 1} f(n)$ et $\int_1^{+\infty} f(t)\,\mathrm{d}t$ sont de même nature.`, h: [r`$f$ est décroissante.`, r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ tend vers $0$ en $+\infty$.`],
      f: [
        r`Une fonction continue peut avoir des pics étroits autour des entiers : $\sum f(n)$ diverge et l'intégrale converge.`,
        r`Une fonction bornée peut valoir $1$ en chaque entier et être presque toujours nulle ailleurs : la série diverge et l'intégrale converge.`,
        r`Des pics de hauteur $\frac{1}{n}$, très étroits, autour des entiers donnent une fonction qui tend vers $0$ : comparez $\sum f(n)$ et l'intégrale.`
      ],
      p: r`La décroissance donne $f(n + 1) \le \int_n^{n+1} f(t)\,\mathrm{d}t \le f(n)$. Une fonction continue peut avoir des pics étroits autour des entiers : la série diverge et l'intégrale converge.` }
  ], 'Chercher une fonction en escalier, ou à pics, pour laquelle la conclusion est fausse.', 'Se demander quelle étape de la démonstration deviendrait impossible sans l\'hypothèse.');

  const intRefuter = () => refuter([
    { a: 'Si f tend vers 0 en +∞, alors l\'intégrale de f sur [0 ; +∞[ converge.', o: [r`$f(t) = \frac{1}{1 + t}$`, r`$f(t) = e^{-t}$`, r`$f(t) = \frac{1}{1 + t^2}$`, r`$f(t) = \frac{t}{1 + t}$`],
      f: [
        r`Cette fonction tend vers $0$ et son intégrale converge, vers $1$ : elle vérifie l'affirmation.`,
        r`Cette fonction tend vers $0$ et son intégrale converge, vers $\frac{\pi}{2}$ : elle vérifie l'affirmation.`,
        r`L'intégrale diverge, mais la fonction tend vers $1$, pas vers $0$ : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`$f(t) \to 0$, mais $\int_0^x \frac{\mathrm{d}t}{1 + t} = \ln(1 + x) \to +\infty$. Pour $\frac{t}{1 + t}$, l'intégrale diverge aussi, mais la fonction tend vers $1$ : l'hypothèse n'est pas vérifiée.` },
    { a: 'Si l\'intégrale de f sur [a ; b] est nulle, alors f est nulle sur [a ; b].', o: [r`$f(t) = t$ sur $[-1 ; 1]$`, r`$f(t) = t^2$ sur $[-1 ; 1]$`, r`$f(t) = 0$ sur $[0 ; 1]$`, r`$f(t) = t$ sur $[0 ; 1]$`],
      f: [
        r`L'intégrale de $t^2$ sur $[-1 ; 1]$ vaut $\frac{2}{3}$, pas $0$ : l'hypothèse n'est pas vérifiée.`,
        r`Cette fonction est bien nulle : elle vérifie l'affirmation au lieu de la contredire.`,
        r`L'intégrale de $t$ sur $[0 ; 1]$ vaut $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée. Que faut-il pour que des aires se compensent ?`
      ],
      p: r`$\int_{-1}^{\,1} t\,\mathrm{d}t = 0$ et $f$ n'est pas la fonction nulle. L'affirmation devient vraie si $f$ est continue **et positive**.` },
    { a: 'L\'intégrale d\'un produit est le produit des intégrales.', o: [r`$f(t) = g(t) = t$ sur $[0 ; 1]$`, r`$f(t) = g(t) = 1$ sur $[0 ; 1]$`, r`$f(t) = 0$ et $g(t) = t$ sur $[0 ; 1]$`, r`$f(t) = 1$ et $g(t) = t$ sur $[0 ; 1]$`],
      f: [
        r`Les trois intégrales valent $1$ : l'égalité est vraie dans ce cas particulier.`,
        r`L'intégrale du produit et le produit des intégrales sont nuls tous les deux : l'égalité est vraie ici.`,
        r`Multiplier par la constante $1$ ne change rien, sur un intervalle de longueur $1$ : les deux membres valent $\frac{1}{2}$.`
      ],
      p: r`$\int_0^{\,1} t^2\,\mathrm{d}t = \frac{1}{3}$, alors que $\left(\int_0^{\,1} t\,\mathrm{d}t\right)^2 = \frac{1}{4}$. Dans les autres exemples, l'égalité est vraie par hasard.` },
    { a: 'Si |f| est intégrable sur [0 ; 1] au sens de Riemann, alors f l\'est aussi.', o: [r`$f(t) = 1$ si $t$ est rationnel, $f(t) = -1$ sinon`, r`$f(t) = 1$ si $t$ est rationnel, $f(t) = 0$ sinon`, r`$f(t) = 1$ si $t < \frac{1}{2}$, $f(t) = -1$ sinon`, r`$f(t) = 1 - 2t$`],
      f: [
        r`Cette fonction n'est pas intégrable, mais $|f| = f$ ne l'est pas non plus : l'hypothèse n'est pas vérifiée.`,
        r`Cette fonction en escalier est intégrable : elle vérifie l'affirmation.`,
        r`Cette fonction est continue, donc intégrable : elle vérifie l'affirmation.`
      ],
      p: r`$|f|$ est constante égale à $1$, donc intégrable. Mais sur tout intervalle non réduit à un point, $f$ prend les valeurs $1$ et $-1$ : les sommes inférieures et supérieures restent à distance $2$. L'implication réciproque, elle, est vraie.` }
  ], 'Vérifier d\'abord quels exemples satisfont l\'hypothèse de l\'affirmation.', 'Parmi ceux qui restent, calculer ce que prévoit la conclusion.');

  const intJuger = (n) => juger({
    titre: 'Intégration : juger des affirmations', sujet: r`$f$ et $g$ sont des fonctions continues sur l'intervalle considéré, et $a < b$.`,
    indice: r`Relire les hypothèses : signe, ordre des bornes, intervalle borné ou non.`, indice2: r`Pour réfuter, essayer $f(t) = t$ sur $[-1 ; 1]$, ou $f(t) = \frac{1}{1 + t}$ sur $[0 ; +\infty[$.`
  }, [
    [r`$\left|\int_a^b f(t)\,\mathrm{d}t\right| \le \int_a^b |f(t)|\,\mathrm{d}t$.`, r`On intègre l'encadrement $-|f| \le f \le |f|$.`],
    [r`$f$ a une primitive sur $[a ; b]$, même si on ne sait pas l'écrire avec les fonctions usuelles.`, r`$x \mapsto \int_a^x f(t)\,\mathrm{d}t$ est une primitive de $f$, car $f$ est continue.`],
    [r`$\int_0^{\,1} \frac{\mathrm{d}t}{\sqrt{t}}$ converge.`, r`C'est une intégrale de Riemann en $0$ avec l'exposant $\frac{1}{2} < 1$ : elle vaut $2$.`],
    [r`Si $\int_0^{+\infty} |f(t)|\,\mathrm{d}t$ converge, alors $\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge.`, r`La convergence absolue entraîne la convergence.`],
    [r`Il existe $c \in [a ; b]$ tel que $f(c) = \frac{1}{b - a}\int_a^b f(t)\,\mathrm{d}t$.`, r`La valeur moyenne est comprise entre le minimum et le maximum de $f$ : on conclut par le théorème des valeurs intermédiaires.`],
    [r`Si $f$ est impaire et continue sur $[-1 ; 1]$, alors $\int_{-1}^{\,1} f(t)\,\mathrm{d}t = 0$.`, r`Le changement de variable $u = -t$ montre que les deux moitiés sont opposées.`]
  ], [
    [r`Si $\int_a^b f(t)\,\mathrm{d}t \ge 0$, alors $f \ge 0$ sur $[a ; b]$.`, r`C'est la réciproque de la positivité, et elle est fausse : $f(t) = t$ sur $[-1 ; 2]$.`],
    [r`$\int_1^{+\infty} \frac{\mathrm{d}t}{t}$ converge, car $\frac{1}{t} \to 0$.`, r`$\int_1^x \frac{\mathrm{d}t}{t} = \ln x \to +\infty$. Une limite nulle ne suffit pas.`],
    [r`Si $\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge, alors $f(t) \to 0$ en $+\infty$.`, r`Contre-exemple classique : $f(t) = \sin(t^2)$. L'intégrale converge, mais $f$ n'a pas de limite.`],
    [r`$\int_0^{\,1} \frac{\mathrm{d}t}{t^2}$ converge et vaut $-1$.`, r`$\int_x^1 \frac{\mathrm{d}t}{t^2} = \frac{1}{x} - 1 \to +\infty$ quand $x \to 0$.`],
    [r`$\int_a^b f(t)g(t)\,\mathrm{d}t = \int_a^b f(t)\,\mathrm{d}t \times \int_a^b g(t)\,\mathrm{d}t$.`, r`Faux avec $f(t) = g(t) = t$ sur $[0 ; 1]$ : $\frac{1}{3} \neq \frac{1}{4}$.`],
    [r`Une fonction croissante sur $[a ; b]$ est intégrable seulement si elle est continue.`, r`Toute fonction monotone sur un segment est intégrable, continue ou non.`]
  ], n);

  const intOrdre = () => pick([
    () => preuve('théorème fondamental de l\'analyse', r`Soit $f$ continue sur $[a ; b]$ et $F(x) = \int_a^x f(t)\,\mathrm{d}t$. Soit $x_0 \in [a ; b]$. On veut démontrer que $F$ est dérivable en $x_0$ et que $F'(x_0) = f(x_0)$.`, [
      r`Soit $\varepsilon > 0$. Par continuité de $f$ en $x_0$, il existe $\eta > 0$ tel que $|t - x_0| \le \eta$ entraîne $|f(t) - f(x_0)| \le \varepsilon$.`, r`Soit $h \neq 0$ avec $|h| \le \eta$ et $x_0 + h \in [a ; b]$. Par la relation de Chasles, $\frac{F(x_0 + h) - F(x_0)}{h} = \frac{1}{h}\int_{x_0}^{x_0 + h} f(t)\,\mathrm{d}t$.`, r`On retranche $f(x_0) = \frac{1}{h}\int_{x_0}^{x_0 + h} f(x_0)\,\mathrm{d}t$ de ce quotient : la différence est $\frac{1}{h}\int_{x_0}^{x_0 + h} (f(t) - f(x_0))\,\mathrm{d}t$.`, r`Entre $x_0$ et $x_0 + h$, on a $|t - x_0| \le \eta$, donc cette différence est majorée en valeur absolue par $\frac{1}{|h|} \times |h|\varepsilon = \varepsilon$.`, r`Le taux d'accroissement est donc à distance au plus $\varepsilon$ de $f(x_0)$ dès que $|h| \le \eta$ : il tend vers $f(x_0)$.`
    ], r`La continuité de $f$ en $x_0$ est utilisée dès la première ligne. C'est elle qui rend la différence aussi petite que l'on veut.`),
    () => preuve('fonction continue, positive, d\'intégrale nulle', r`Soit $f$ continue et positive sur $[a ; b]$, avec $a < b$ et $\int_a^b f(t)\,\mathrm{d}t = 0$. On veut démontrer que $f = 0$.`, [
      r`On raisonne par l'absurde : supposons qu'il existe $c \in [a ; b]$ tel que $f(c) > 0$.`, r`Par continuité en ce point $c$, il existe un intervalle $[\alpha ; \beta]$ contenu dans $[a ; b]$, avec $\alpha < \beta$, sur lequel $f \ge \frac{f(c)}{2}$.`, r`On intègre cette minoration sur $[\alpha ; \beta]$ : $\int_\alpha^\beta f(t)\,\mathrm{d}t \ge (\beta - \alpha)\frac{f(c)}{2} > 0$.`, r`Comme $f$ est positive sur le reste de l'intervalle, on en déduit $\int_a^b f(t)\,\mathrm{d}t \ge \int_\alpha^\beta f(t)\,\mathrm{d}t > 0$.`, r`C'est contraire à l'hypothèse $\int_a^b f(t)\,\mathrm{d}t = 0$ : un tel $c$ n'existe pas, donc $f = 0$.`
    ], 'La continuité sert à passer d\'un point à un intervalle ; la positivité sert à ne rien perdre sur le reste.'),
    () => preuve('comparaison entre une série et une intégrale', r`Soit $f$ une fonction positive et **décroissante** sur $[1 ; +\infty[$. On suppose que $\int_1^{+\infty} f(t)\,\mathrm{d}t$ converge. On veut démontrer que $\sum f(n)$ converge.`, [
      r`Soit $n \ge 1$. Pour tout $t \in [n ; n + 1]$, la décroissance de $f$ donne $f(n + 1) \le f(t)$.`, r`On intègre cette inégalité sur $[n ; n + 1]$, intervalle de longueur $1$ : $f(n + 1) \le \int_n^{n + 1} f(t)\,\mathrm{d}t$.`, r`On ajoute ces inégalités pour $n$ allant de $1$ à $N$ : $\sum_{n = 1}^{N} f(n + 1) \le \int_1^{N + 1} f(t)\,\mathrm{d}t$.`, r`Comme $f$ est positive, ce dernier nombre est majoré par $\int_1^{+\infty} f(t)\,\mathrm{d}t$, qui ne dépend pas de $N$.`, r`Les sommes partielles sont donc majorées. Comme les termes sont positifs, la série converge.`
    ], 'Deux hypothèses, deux usages : la décroissance donne l\'encadrement, la positivité donne la convergence à partir de la majoration.')
  ])();

  // ===================================================================== capes-07 : groupes
  const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  const cyc = (l) => `(${l.join(r`\ `)})`;

  const grpPuissance = () => {
    const k = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 36]), m = rnd(2, 2 * k - 1, [k]), g = pgcd(k, m);
    if (g === 1 && Math.random() < 0.8) return grpPuissance();
    return exo({
      title: 'Ordre d\'une puissance', skill: 'Calculer l\'ordre d\'un élément',
      statement: r`Dans un groupe $G$, l'élément $x$ est d'ordre $${k}$.

**Quel est l'ordre de $x^{${m}}$ ?**`,
      answer: String(k / g), placeholder: 'Un entier', hint1: r`Chercher le plus petit entier $n \ge 1$ tel que $(x^{${m}})^n = e$.`, hint2: r`$(x^{${m}})^n = e$ si et seulement si $${k}$ divise $${m}n$. Simplifier par le pgcd de $${k}$ et $${m}$.`,
      solution: r`$(x^{${m}})^n = x^{${m}n}$ vaut $e$ si et seulement si $${k}$ divise $${m}n$.

$${k} \wedge ${m} = ${g}$. ${g === 1 ? r`Les deux nombres sont premiers entre eux : par le théorème de Gauss, $${k}$ divise $n$.` : r`En divisant par $${g}$ : $${k / g}$ divise $${m / g}n$, avec $${k / g}$ et $${m / g}$ premiers entre eux. Par le théorème de Gauss, $${k / g}$ divise $n$.`}

Le plus petit $n \ge 1$ qui convient est $${k / g}$.`
    });
  };

  const grpGrande = () => {
    const l = rnd(4, 7), c = melange(Array.from({ length: l }, (_, i) => i + 1)), N = rnd(50, 2500), i = rnd(0, l - 1), q = N % l;
    if (!q) return grpGrande();
    return exo({
      title: 'Grande puissance d\'un cycle', skill: 'Utiliser l\'ordre d\'un cycle',
      statement: r`Soit $\sigma = ${cyc(c)}$, cycle de longueur $${l}$.

**Que vaut $\sigma^{${N}}(${c[i]})$ ?**`,
      answer: String(c[(i + q) % l]), placeholder: 'Un entier', hint1: r`Remplacer l'exposant par un nombre plus petit.`, hint2: r`Un cycle de longueur $${l}$ est d'ordre $${l}$ : seul compte le reste de $${N}$ dans la division par $${l}$.`,
      solution: r`$\sigma$ est d'ordre $${l}$, et $${N} = ${l} \times ${(N - q) / l} + ${q}$. Donc $\sigma^{${N}} = ${q === 1 ? r`\sigma` : r`\sigma^{${q}}`}$.

On avance de $${q}$ ${q > 1 ? 'places' : 'place'} dans le cycle à partir de $${c[i]}$ : on arrive à $${c[(i + q) % l]}$.`
    });
  };

  const grpTranspos = () => {
    const n = rnd(7, 9), P = melange(Array.from({ length: n }, (_, i) => i + 1)), k = rnd(2, 3); let L; do L = Array.from({ length: k }, () => rnd(2, 5)); while (L.reduce((a, b) => a + b) > n);
    let p = 0; const C = L.map((x) => { const c = P.slice(p, p + x); p += x; return c; }), s = L.reduce((a, b) => a + b - 1, 0);
    return exo({
      title: 'Décomposer en transpositions', skill: 'Écrire un cycle comme produit de transpositions',
      statement: r`Dans $\mathcal{S}_{${n}}$, soit $\sigma = ${C.map(cyc).join('')}$, écrite en cycles disjoints. On décompose **chaque cycle** avec la formule $(a_1\ a_2\ \ldots\ a_p) = (a_1\ a_2)(a_2\ a_3)\cdots(a_{p-1}\ a_p)$.

**Combien de transpositions obtient-on au total ?**`,
      answer: String(s), placeholder: 'Un entier', hint1: 'Compter les transpositions obtenues pour chaque cycle, puis les ajouter.', hint2: r`Un cycle de longueur $p$ donne $p - 1$ transpositions.`,
      solution: r`Un cycle de longueur $p$ donne $p - 1$ transpositions. Les longueurs sont $${L.join(' ; ')}$.

On obtient $${L.map((x) => x - 1).join(' + ')} = ${s}$ transpositions.

Ce nombre donne la signature : $\varepsilon(\sigma) = (-1)^{${s}} = ${s % 2 ? '-1' : '1'}$. Une autre décomposition peut avoir plus de transpositions, mais toujours la même parité.`
    });
  };

  const grpTable = () => {
    const n = pick([5, 7, 8, 9]), U = n === 5 ? [1, 2, 3, 4] : n === 7 ? [1, 2, 3, 4, 5, 6] : n === 8 ? [1, 3, 5, 7] : [1, 2, 4, 5, 7, 8], a = pick(U.slice(1)), b = pick(U), x = U.find((t) => a * t % n === b);
    return exo({
      title: 'Résoudre une équation dans un groupe', skill: 'Utiliser l\'inverse dans un groupe',
      statement: r`Les éléments inversibles de $\mathbb{Z}/${n}\mathbb{Z}$ forment un groupe multiplicatif : $\{${U.map((t) => r`\overline{${t}}`).join(' ; ')}\}$.

**Quel élément $\overline{x}$ de ce groupe vérifie $\overline{${a}} \times \overline{x} = \overline{${b}}$ ?** Donner l'entier $x$ de la liste.`,
      answer: String(x), placeholder: 'Un entier', hint1: r`Chercher d'abord l'inverse de $\overline{${a}}$ dans ce groupe.`, hint2: r`On multiplie les deux membres par cet inverse : $\overline{x} = \overline{${a}}^{-1} \times \overline{${b}}$.`,
      solution: r`$${a} \times ${U.find((t) => a * t % n === 1)} = ${a * U.find((t) => a * t % n === 1)} \equiv 1 \pmod{${n}}$, donc l'inverse de $\overline{${a}}$ est $\overline{${U.find((t) => a * t % n === 1)}}$.

$\overline{x} = \overline{${U.find((t) => a * t % n === 1)}} \times \overline{${b}} = \overline{${U.find((t) => a * t % n === 1) * b}} = \overline{${x}}$.

Dans un groupe, une telle équation a toujours une solution et une seule : chaque élément apparaît une fois dans chaque ligne de la table.`
    });
  };

  const grpNbOrdre = () => {
    const n = pick([12, 15, 16, 18, 20, 21, 24, 28, 30, 36, 40, 42, 45, 60]), d = pick(divis(n).filter((t) => t > 2)), s = Array.from({ length: d }, (_, i) => i + 1).filter((i) => pgcd(i, d) === 1);
    return exo({
      title: 'Nombre d\'éléments d\'ordre donné', skill: 'Décrire un groupe cyclique',
      statement: r`**Combien le groupe $(\mathbb{Z}/${n}\mathbb{Z}, +)$ a-t-il d'éléments d'ordre $${d}$ ?**`,
      answer: String(s.length), placeholder: 'Un entier', hint1: r`$${d}$ divise $${n}$ : ces éléments sont tous dans le sous-groupe engendré par $\overline{${n / d}}$.`, hint2: r`Un groupe cyclique d'ordre $d$ a $\varphi(d)$ générateurs.`,
      solution: r`$\mathbb{Z}/${n}\mathbb{Z}$ est cyclique et $${d}$ divise $${n}$. Il a un seul sous-groupe d'ordre $${d}$, engendré par $\overline{${n / d}}$.

Les éléments d'ordre $${d}$ sont les générateurs de ce sous-groupe : les classes de $k \times ${n / d}$ avec $1 \le k \le ${d}$ et $k \wedge ${d} = 1$.

Leur nombre est $\varphi(${d}) = ${s.length}$.`
    });
  };

  const grpCritique = (juste) => {
    const P = melange([1, 2, 3, 4, 5, 6, 7, 8]), p = rnd(2, 4), q = rnd(2, 5), c1 = P.slice(0, p), c2 = [P[p - 1], ...P.slice(p, p + q - 1)], m = p + q - 1, L = p * q / pgcd(p, q);
    if (L === m) return grpCritique(juste);
    const bad = juste === true ? 2 : rnd(1, 2), prod = P.slice(0, m), ep = (t) => (t % 2 ? '1' : '-1');
    // (a1 … ap)(ap b2 … bq), produit = composée de droite à gauche : cycle (a1 … ap b2 … bq)
    return critique({
      titre: 'ordre et signature d\'un produit de cycles', enonce: r`Dans $\mathcal{S}_{8}$, soit $\sigma = ${cyc(c1)}${cyc(c2)}$. Calculer la signature et l'ordre de $\sigma$.`,
      etapes: [r`Les deux cycles ont pour longueurs $${p}$ et $${q}$ : ils sont d'ordre $${p}$ et $${q}$.`,
        bad === 1 ? r`La signature d'un cycle de longueur $p$ est $(-1)^p$. Donc $\varepsilon(\sigma) = (${p % 2 ? -1 : 1}) \times (${q % 2 ? -1 : 1}) = ${(p + q) % 2 ? -1 : 1}$.` : r`La signature est un morphisme. Donc $\varepsilon(\sigma) = (${ep(p)}) \times (${ep(q)}) = ${(p + q) % 2 ? -1 : 1}$.`,
        bad === 2 ? r`L'ordre d'un produit de cycles est le ppcm des longueurs.` : r`Les cycles ne sont pas disjoints. On calcule leur composée : $\sigma = ${cyc(prod)}$.`,
        bad === 2 ? r`Donc $\sigma$ est d'ordre $${p} \vee ${q} = ${L}$.` : r`Donc $\sigma$ est un cycle de longueur $${m}$, et son ordre est $${m}$.`],
      fausse: bad === 1 ? 2 : 3,
      pourquoi: bad === 1 ? r`Un cycle de longueur $p$ est un produit de $p - 1$ transpositions : sa signature est $(-1)^{p-1}$. Le résultat final est juste, car les deux erreurs de signe se compensent, mais la règle énoncée est fausse.` : r`Cette règle demande des cycles **disjoints**. Ici, les deux cycles contiennent $${P[p - 1]}$ : ils ne commutent pas.`,
      correction: r`$\varepsilon(\sigma) = (-1)^{p - 1}(-1)^{q - 1}$ avec $p = ${p}$ et $q = ${q}$, soit $${(p + q) % 2 ? -1 : 1}$. En suivant les images (on applique d'abord le cycle de droite), on trouve $\sigma = ${cyc(prod)}$ : c'est un cycle de longueur $${m}$, d'ordre $${m}$.`,
      indice: 'Regarder si les deux cycles ont un élément commun, et contrôler chaque règle sur une transposition.', indice2: r`Pour des cycles **disjoints**, l'ordre est le ppcm des longueurs. Sinon, il faut d'abord écrire $\sigma$ en cycles disjoints.`,
      juste: juste === true ? { demande: r`**Quel est l'ordre de $\sigma$ ?**`, answer: String(m), placeholder: 'Un entier' } : null
    });
  };
  const grpRectifier = () => grpCritique(true);

  const grpMorphismes = () => {
    const n = rnd(4, 30), m = rnd(4, 30, [n]), g = pgcd(n, m);
    if (g === 1 && Math.random() < 0.8) return grpMorphismes();
    return exo({
      title: 'Nombre de morphismes entre groupes cycliques', skill: 'Déterminer un morphisme par l\'image d\'un générateur',
      statement: r`**Combien y a-t-il de morphismes de groupes de $(\mathbb{Z}/${n}\mathbb{Z}, +)$ dans $(\mathbb{Z}/${m}\mathbb{Z}, +)$ ?**`,
      answer: String(g), placeholder: 'Un entier', hint1: r`Un morphisme est déterminé par l'image $\overline{a}$ du générateur $\overline{1}$. Quelle condition doit-elle vérifier ?`, hint2: r`Il faut $${n}\,\overline{a} = \overline{0}$ dans $\mathbb{Z}/${m}\mathbb{Z}$, c'est-à-dire que $${m}$ divise $${n}a$.`,
      solution: r`Un morphisme $f$ est déterminé par $f(\overline{1}) = \overline{a}$. Comme $${n}\,\overline{1} = \overline{0}$, il faut $${n}\,\overline{a} = \overline{0}$ dans $\mathbb{Z}/${m}\mathbb{Z}$. Cette condition est aussi suffisante : $f$ est alors bien défini.

$${m}$ divise $${n}a$ équivaut à : ${g === 1 ? r`$${m}$ divise $a$` : r`$${m / g}$ divise $a$`}, car $${n} \wedge ${m} = ${g}$.

Parmi les $${m}$ classes, il y en a $${g}$. On retrouve le pgcd de $${n}$ et $${m}$${g === 1 ? ' : seul le morphisme nul convient' : ''}.`
    });
  };

  const grpSousGroupes = () => {
    const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 72]), D = divis(n);
    return exo({
      title: 'Nombre de sous-groupes d\'un groupe cyclique', skill: 'Décrire les sous-groupes d\'un groupe cyclique',
      statement: r`Soit $G$ un groupe cyclique d'ordre $${n}$.

**Combien $G$ a-t-il de sous-groupes, $\{e\}$ et $G$ compris ?**`,
      answer: String(D.length), placeholder: 'Un entier', hint1: 'Le théorème de Lagrange limite les ordres possibles.', hint2: r`Dans un groupe **cyclique** d'ordre $n$, il y a exactement un sous-groupe pour chaque diviseur de $n$.`,
      solution: r`D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise $${n}$.

Comme $G$ est cyclique, il a exactement un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $${n}$ : celui qu'engendre $x^{${n}/d}$, où $x$ est un générateur.

Les diviseurs de $${n}$ sont $${D.join(' ; ')}$ : il y a $${D.length}$ sous-groupes.`
    });
  };

  const grpRetrouver = () => {
    for (;;) {
      const n = rnd(8, 60), a = rnd(2, 12), b = rnd(2, 15, [a]), u = n / pgcd(n, a), v = n / pgcd(n, b), S = Array.from({ length: 900 }, (_, i) => i + 1).filter((k) => k / pgcd(k, a) === u && k / pgcd(k, b) === v);
      if (S.length !== 1 || u === n || v === n) continue;
      const A = divis(a).filter((g) => u * g / pgcd(u * g, a) === u).map((g) => u * g), B = divis(b).filter((g) => v * g / pgcd(v * g, b) === v).map((g) => v * g);
      return exo({
        title: 'Ordre retrouvé à partir de deux puissances', skill: 'Raisonner sur les ordres',
        statement: r`Dans un groupe, $x$ est un élément d'ordre fini. On sait que $x^{${a}}$ est d'ordre $${u}$ et que $x^{${b}}$ est d'ordre $${v}$.

**Quel est l'ordre de $x$ ?**`,
        answer: String(n), placeholder: 'Un entier', hint1: r`Si $x$ est d'ordre $n$, alors $x^k$ est d'ordre $\frac{n}{n \wedge k}$.`, hint2: r`La première information laisse seulement quelques valeurs possibles : $n = ${u}d$, où $d$ divise $${a}$. Les tester avec la seconde.`,
        solution: r`Soit $n$ l'ordre de $x$. L'ordre de $x^k$ est $\frac{n}{n \wedge k}$.

• $x^{${a}}$ est d'ordre $${u}$ : $n = ${u}d$ avec $d = n \wedge ${a}$, diviseur de $${a}$. Valeurs possibles : $${A.join(' ; ')}$.

• $x^{${b}}$ est d'ordre $${v}$ : de même, valeurs possibles : $${B.join(' ; ')}$.

La seule valeur commune est $n = ${n}$.`
      });
    }
  };

  const grpColliers = () => {
    const p = pick([3, 5, 7, 4]), k = rnd(2, p === 7 ? 3 : p === 5 ? 4 : 6), tot = p === 4 ? (k ** 4 + k ** 2 + 2 * k) / 4 : (k ** p + (p - 1) * k) / p;
    return exo({
      title: 'Compter des colliers à rotation près', skill: 'Compter les orbites d\'une action de groupe',
      statement: r`Un collier est formé de $${p}$ perles régulièrement espacées sur un cercle, chacune d'une couleur choisie parmi $${k}$. Deux colliers sont identiques si une rotation transforme l'un en l'autre.

On admet que le nombre de colliers différents est $\frac{1}{${p}}\sum_{r} F(r)$ : on ajoute, pour chacune des $${p}$ rotations $r$, le nombre $F(r)$ de coloriages qu'elle laisse inchangés.

**Combien y a-t-il de colliers différents ?**`,
      answer: String(tot), placeholder: 'Un entier', hint1: r`L'identité laisse inchangés les $${k}^${p}$ coloriages. Étudier ensuite chaque autre rotation.`, hint2: r`Un coloriage est inchangé par $r$ si la couleur est constante sur chaque cycle de $r$ : $F(r) = ${k}^{c}$, où $c$ est le nombre de cycles de $r$ sur les perles.`,
      solution: p === 4 ? r`Il y a $4$ rotations.

• L'identité laisse inchangés $${k}^4 = ${k ** 4}$ coloriages.

• Le demi-tour forme $2$ cycles de deux perles opposées : $${k}^2 = ${k * k}$ coloriages.

• Les deux quarts de tour forment un seul cycle : $${k}$ coloriages chacun.

Le nombre de colliers est $\frac{${k ** 4} + ${k * k} + 2 \times ${k}}{4} = ${tot}$.` : r`Il y a $${p}$ rotations.

• L'identité laisse inchangés $${k}^${p} = ${nb(k ** p)}$ coloriages.

• Le nombre $${p}$ est premier : chacune des $${p - 1}$ autres rotations forme un seul cycle de $${p}$ perles. Elle laisse inchangés les $${k}$ coloriages d'une seule couleur.

Le nombre de colliers est $\frac{${nb(k ** p)} + ${p - 1} \times ${k}}{${p}} = ${tot}$.`
    });
  };

  const grpManque = () => manque([
    { s: r`$G$ est un groupe, $x$ et $y$ sont deux éléments de $G$.`, c: r`$(xy)^n = x^ny^n$ pour tout $n \in \mathbb{N}$.`, h: [r`$x$ et $y$ commutent.`, r`$x$ et $y$ ont le même ordre.`, r`$G$ est fini.`, r`$x$ est d'ordre $2$.`],
      f: [
        r`Dans $\mathcal{S}_3$, les transpositions $(1\ 2)$ et $(2\ 3)$ ont le même ordre, et pourtant $(xy)^2 \neq x^2y^2$.`,
        r`$\mathcal{S}_3$ est fini. Avec $x = (1\ 2)$ et $y = (2\ 3)$, $x^2y^2 = e$, alors que $xy$ est d'ordre $3$.`,
        r`Avec $x = (1\ 2)$, d'ordre $2$, et $y = (2\ 3)$, $x^2y^2 = e$, alors que $xy$ est d'ordre $3$.`
      ],
      p: r`Si $xy = yx$, on réordonne les facteurs. Dans $\mathcal{S}_3$, qui est fini, $x = (1\ 2)$ et $y = (2\ 3)$ ont le même ordre $2$, mais $(xy)^2 \neq x^2y^2 = e$, car $xy$ est un cycle de longueur $3$.` },
    { s: r`$H$ est une partie non vide d'un groupe $G$, stable par la loi de $G$.`, c: r`$H$ est un sous-groupe de $G$.`, h: [r`$H$ est finie.`, r`$G$ est commutatif.`, r`$H$ contient l'élément neutre.`, r`$G$ n'est pas fini.`],
      f: [
        r`$\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et le groupe est commutatif, mais $1$ n'a pas d'opposé dans $\mathbb{N}$.`,
        r`Il reste à garantir les inverses : $\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et contient $0$, sans être un sous-groupe.`,
        r`$\mathbb{Z}$ n'est pas fini, et $\mathbb{N}$ y est stable sans être un sous-groupe. Sur quoi doit porter la condition pour faire apparaître les inverses ?`
      ],
      p: r`Si $H$ est finie et $x \in H$, les puissances de $x$ se répètent, donc une puissance de $x$ est égale à $x^{-1}$. Sinon, $\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et contient $0$, mais n'est pas un sous-groupe.` },
    { s: r`$x$ et $y$ commutent, sont d'ordres $m$ et $n$.`, c: r`$xy$ est d'ordre $mn$.`, h: [r`$m$ et $n$ sont premiers entre eux.`, r`$m$ et $n$ sont différents.`, r`$x$ et $y$ sont différents.`, r`$m$ et $n$ sont premiers.`],
      f: [
        r`Dans $\mathbb{Z}/4\mathbb{Z}$, $\overline{1}$ est d'ordre $4$ et $\overline{2}$ d'ordre $2$, mais leur somme est d'ordre $4$, et non $8$.`,
        r`Avec $x$ d'ordre $5$ et $y = x^{-1}$, on a $x \neq y$, mais $xy = e$ est d'ordre $1$.`,
        r`Avec $x$ d'ordre $5$ et $y = x^{-1}$, les deux ordres sont le nombre premier $5$, mais $xy = e$.`
      ],
      p: r`Avec $y = x^{-1}$, on a $xy = e$, d'ordre $1$. Si $x$ est d'ordre $5$, les ordres $m = n = 5$ sont des nombres premiers, et $x \neq y$. Des ordres différents ne suffisent pas non plus : dans $\mathbb{Z}/4\mathbb{Z}$, $\overline{1}$ est d'ordre $4$, $\overline{2}$ d'ordre $2$, et leur somme est d'ordre $4$.` },
    { s: r`$G$ est un groupe fini d'ordre $n$.`, c: r`Pour tout diviseur $d$ de $n$, $G$ a un sous-groupe d'ordre $d$.`, h: [r`$G$ est cyclique.`, r`$n$ est pair.`, r`$d$ est différent de $1$ et de $n$.`, r`$G$ n'est pas commutatif.`],
      f: [
        r`$\mathcal{A}_4$ est d'ordre $12$, un nombre pair, et il n'a pas de sous-groupe d'ordre $6$.`,
        r`Les cas $d = 1$ et $d = n$ sont évidents, mais les autres posent problème : $\mathcal{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`,
        r`$\mathcal{A}_4$ n'est pas commutatif, et il n'a pas de sous-groupe d'ordre $6$ alors que $6$ divise $12$.`
      ],
      p: r`Le théorème de Lagrange dit seulement que l'ordre d'un sous-groupe **divise** $n$. Sa réciproque est fausse en général : $\mathcal{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.` }
  ], 'Tester la conclusion dans un petit groupe : $\\mathcal{S}_3$, $\\mathbb{Z}/4\\mathbb{Z}$, ou $\\mathbb{Z}$.', 'Deux transpositions de $\\mathcal{S}_3$, ou un élément et son inverse, sont de bons candidats.');

  const grpRefuter = () => refuter([
    { a: 'Tous les groupes à quatre éléments sont isomorphes.', o: [r`$\mathbb{Z}/4\mathbb{Z}$ et $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$`, r`$\mathbb{Z}/4\mathbb{Z}$ et les rotations du plan qui conservent un carré`, r`$\mathbb{Z}/4\mathbb{Z}$ et les racines quatrièmes de l'unité`, r`$\mathbb{Z}/4\mathbb{Z}$ et $\mathbb{Z}/3\mathbb{Z}$`],
      f: [
        r`Ces rotations sont les puissances de la rotation d'angle $\frac{\pi}{2}$ : ce groupe est cyclique, isomorphe au premier.`,
        r`Les racines quatrièmes de l'unité sont les puissances de $i$ : ce groupe est cyclique, isomorphe au premier.`,
        r`$\mathbb{Z}/3\mathbb{Z}$ n'a que trois éléments : l'hypothèse n'est pas vérifiée.`
      ],
      p: r`Le premier a un élément d'ordre $4$. Dans le second, tout élément $x$ vérifie $2x = 0$. Les rotations du carré et les racines quatrièmes de l'unité forment, eux, des groupes cycliques d'ordre $4$.` },
    { a: 'Un groupe dont tous les sous-groupes stricts sont commutatifs est commutatif.', o: [r`$\mathcal{S}_3$`, r`$\mathcal{S}_4$`, r`$\mathbb{Z}/6\mathbb{Z}$`, r`$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$`],
      f: [
        r`$\mathcal{S}_4$ n'est pas commutatif, mais il a des sous-groupes stricts qui ne le sont pas non plus : l'hypothèse n'est pas vérifiée.`,
        r`Ce groupe est commutatif : il vérifie l'affirmation au lieu de la contredire.`,
        r`Ce groupe est commutatif, même s'il n'est pas cyclique : il vérifie l'affirmation.`
      ],
      p: r`Par le théorème de Lagrange, un sous-groupe strict de $\mathcal{S}_3$ a $1$, $2$ ou $3$ éléments : il est cyclique, donc commutatif. Pourtant $\mathcal{S}_3$ ne l'est pas. $\mathcal{S}_4$ ne convient pas : il contient une copie de $\mathcal{S}_3$.` },
    { a: 'Le produit de deux éléments d\'ordre 2 est d\'ordre 2 ou 1.', o: [r`$(1\ 2)$ et $(2\ 3)$ dans $\mathcal{S}_3$`, r`$(1\ 2)$ et $(3\ 4)$ dans $\mathcal{S}_4$`, r`$(1\ 2)$ et $(1\ 2)$ dans $\mathcal{S}_3$`, r`$(1\ 2\ 3)$ et $(1\ 2)$ dans $\mathcal{S}_3$`],
      f: [
        r`Ces deux transpositions n'ont aucun élément commun, elles commutent : leur produit est d'ordre $2$.`,
        r`Le produit d'une transposition par elle-même est l'identité, d'ordre $1$ : l'affirmation est vérifiée.`,
        r`$(1\ 2\ 3)$ est d'ordre $3$ : l'hypothèse demande deux éléments d'ordre $2$.`
      ],
      p: r`$(1\ 2)(2\ 3) = (1\ 2\ 3)$ est d'ordre $3$. Pour $(1\ 2)$ et $(3\ 4)$, qui commutent, le produit est d'ordre $2$. Enfin, $(1\ 2\ 3)$ n'est pas d'ordre $2$ : l'hypothèse n'est pas vérifiée.` },
    { a: 'La réunion de deux sous-groupes est un sous-groupe.', o: [r`$2\mathbb{Z}$ et $3\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$2\mathbb{Z}$ et $4\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$\{0\}$ et $5\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$\mathbb{Z}$ et $3\mathbb{Z}$ dans $(\mathbb{Z}, +)$`],
      f: [
        r`$4\mathbb{Z}$ est contenu dans $2\mathbb{Z}$ : la réunion est $2\mathbb{Z}$, qui est un sous-groupe.`,
        r`La réunion est $5\mathbb{Z}$, qui est un sous-groupe. Il faut deux sous-groupes dont aucun ne contient l'autre.`,
        r`$3\mathbb{Z}$ est contenu dans $\mathbb{Z}$ : la réunion est $\mathbb{Z}$ tout entier, qui est un sous-groupe.`
      ],
      p: r`$2$ et $3$ sont dans la réunion, mais $2 + 3 = 5$ n'y est pas. Dans les autres exemples, l'un des sous-groupes contient l'autre : la réunion est le plus grand des deux.` }
  ], 'Vérifier l\'hypothèse de l\'affirmation sur chaque exemple.', 'Calculer ensuite l\'ordre des éléments, ou chercher deux éléments dont le produit sort de l\'ensemble.');

  const grpJuger = (n) => juger({
    titre: 'Groupes : juger des affirmations', sujet: r`$G$ est un groupe fini d'ordre $n$, d'élément neutre $e$.`,
    indice: r`Tester sur $\mathcal{S}_3$ et sur $\mathbb{Z}/n\mathbb{Z}$.`, indice2: r`Le théorème de Lagrange donne une condition nécessaire sur l'ordre d'un sous-groupe, pas une condition suffisante.`
  }, [
    [r`$x^n = e$ pour tout $x \in G$.`, r`L'ordre de $x$ divise $n$, d'après le théorème de Lagrange.`],
    [r`Si $n$ est premier, alors $G$ est cyclique.`, r`Tout élément différent de $e$ a un ordre qui divise $n$ et n'est pas $1$ : son ordre est $n$, et il engendre $G$.`],
    [r`$x$ et $x^{-1}$ ont le même ordre.`, r`$(x^{-1})^k = (x^k)^{-1}$ : l'un vaut $e$ si et seulement si l'autre vaut $e$.`],
    [r`$(xy)^{-1} = y^{-1}x^{-1}$ pour tous $x, y \in G$.`, r`$xyy^{-1}x^{-1} = e$. L'ordre des facteurs s'inverse.`],
    [r`L'intersection de deux sous-groupes de $G$ est un sous-groupe de $G$.`, r`Elle contient $e$ et elle est stable par produit et par inverse.`],
    [r`$xy$ et $yx$ ont le même ordre.`, r`$yx = x^{-1}(xy)x$ : ces deux éléments sont conjugués.`]
  ], [
    [r`Si $d$ divise $n$, alors $G$ a un élément d'ordre $d$.`, r`Faux avec $d = n$ si $G$ n'est pas cyclique : $\mathcal{S}_3$ n'a aucun élément d'ordre $6$.`],
    [r`Si tous les éléments de $G$ sont d'ordre au plus $3$, alors $G$ est commutatif.`, r`Faux : dans $\mathcal{S}_3$, les ordres sont $1$, $2$ et $3$.`],
    [r`$(xy)^2 = x^2y^2$ pour tous $x, y \in G$.`, r`Cette égalité équivaut à $xy = yx$ : elle est fausse si $G$ n'est pas commutatif.`],
    [r`L'ordre de $xy$ est toujours le ppcm des ordres de $x$ et de $y$.`, r`Dans $\mathcal{S}_3$, $(1\ 2)(2\ 3)$ est d'ordre $3$, alors que les deux facteurs sont d'ordre $2$.`],
    [r`Un cycle de longueur $4$ est une permutation paire.`, r`Il est produit de $3$ transpositions : sa signature est $-1$.`],
    [r`Si $H$ est un sous-groupe de $G$ et si $xy \in H$, alors $x \in H$ et $y \in H$.`, r`Avec $x \notin H$ et $y = x^{-1}$, on a $xy = e \in H$.`]
  ], n);

  const grpOrdre = () => pick([
    () => preuve('noyau et injectivité', r`Soit $f : G \to G'$ un morphisme de groupes, avec $\ker f = \{e\}$. On veut démontrer que $f$ est injectif.`, [
      r`Soit $x$ et $y$ deux éléments de $G$ tels que $f(x) = f(y)$.`, r`On multiplie cette égalité à droite par $f(y)^{-1}$ : $f(x)f(y)^{-1} = e'$.`, r`Comme $f$ est un morphisme, le membre de gauche est $f(xy^{-1})$, donc $f(xy^{-1}) = e'$.`, r`Cela signifie que $xy^{-1} \in \ker f = \{e\}$.`, r`Donc $xy^{-1} = e$, c'est-à-dire $x = y$ : $f$ est injectif.`
    ], 'On transforme une égalité entre deux images en une appartenance au noyau.'),
    () => preuve('théorème de Lagrange', r`Soit $H$ un sous-groupe d'un groupe fini $G$. On veut démontrer que l'ordre de $H$ divise l'ordre de $G$.`, [
      r`On définit sur $G$ la relation : $x \sim y$ si $x^{-1}y \in H$. Comme $H$ est un sous-groupe, c'est une relation d'équivalence.`, r`La classe de $x$ pour cette relation est l'ensemble $xH = \{xh \mid h \in H\}$.`, r`L'application $h \mapsto xh$ est une bijection de $H$ sur $xH$, donc cette classe a autant d'éléments que $H$.`, r`Les classes d'équivalence forment une partition de $G$ : si elles sont $k$, toutes de même cardinal, alors $|G| = k|H|$.`, r`Cette dernière égalité montre que $|H|$ divise $|G|$.`
    ], 'La preuve repose sur deux faits : les classes forment une partition, et elles ont toutes le même nombre d\'éléments.'),
    () => preuve('sous-groupes de Z', r`Soit $H$ un sous-groupe de $(\mathbb{Z}, +)$, différent de $\{0\}$. On veut démontrer qu'il existe $n \ge 1$ tel que $H = n\mathbb{Z}$.`, [
      r`$H$ contient un entier non nul et son opposé, donc au moins un entier strictement positif. On note $n$ le plus petit d'entre eux.`, r`Tous les multiples de cet entier $n$ sont dans $H$, car $H$ est stable par addition et par passage à l'opposé : $n\mathbb{Z} \subset H$.`, r`Pour l'inclusion inverse, soit $a \in H$. On écrit la division euclidienne $a = nq + r$ avec $0 \le r < n$.`, r`Alors $r = a - nq$ est dans $H$, comme différence de deux éléments de $H$.`, r`Or $r < n$, et $n$ est le plus petit élément strictement positif de $H$ : donc $r = 0$, et $a \in n\mathbb{Z}$.`
    ], 'Une division euclidienne, et la minimalité de $n$ appliquée au reste : c\'est un raisonnement à retenir en arithmétique.'),
    () => preuve('signature d\'une transposition', r`On admet que la signature $\varepsilon : \mathcal{S}_n \to \{-1 ; 1\}$ est un morphisme et que $\varepsilon((1\ 2)) = -1$. Soit $\tau = (a\ b)$ une transposition quelconque. On veut démontrer que $\varepsilon(\tau) = -1$.`, [
      r`On choisit une permutation $\sigma \in \mathcal{S}_n$ telle que $\sigma(1) = a$ et $\sigma(2) = b$.`, r`On vérifie que $\sigma\,(1\ 2)\,\sigma^{-1}$ échange $a$ et $b$ et fixe tous les autres éléments : c'est $\tau$.`, r`On applique $\varepsilon$ à cette égalité. Comme $\varepsilon$ est un morphisme, $\varepsilon(\tau) = \varepsilon(\sigma) \times \varepsilon((1\ 2)) \times \varepsilon(\sigma)^{-1}$.`, r`Dans $\{-1 ; 1\}$, la multiplication est commutative : les facteurs $\varepsilon(\sigma)$ et $\varepsilon(\sigma)^{-1}$ se simplifient.`, r`Il reste $\varepsilon(\tau) = \varepsilon((1\ 2)) = -1$.`
    ], r`Deux permutations conjuguées ont la même signature. Conjuguer un cycle revient à renommer ses éléments.`)
  ])();

  Object.assign(G, {
    'complement_capes-01'(tier) {
      return tire(tier, {
        1: [edoCoef, edoCafe, edoInverse],
        2: [edoVariation, edoPolynome, edoFigure, edoCritique],
        3: [edoRaccord, edoCritique, edoPerdue, edoManque, () => edoJuger(4), edoOrdre],
        4: [edoCritiqueRegime, edoSysteme, edoSecondMembre, edoRectifier, () => edoJuger(5), edoOrdre]
      });
    },
    'complement_capes-02'(tier) {
      return tire(tier, {
        1: [redSomme, redCombi, redTrace],
        2: [redInverse, redSymetrie, redCritique, redRefuter],
        3: [redPuissance, redCritique, redManque, redRefuter, () => redJuger(4), redOrdre],
        4: [redSuites, redRetrouver, redCommutant, () => redJuger(5), redOrdre]
      });
    },
    'complement_capes-03'(tier) {
      return tire(tier, {
        1: [fouComplexe, fouLineariser, fouFigure],
        2: [fouFigure, fouTranslate, fouParite, fouCritique],
        3: [fouApprox, fouCritique, fouManque, () => fouJuger(4), fouOrdre],
        4: [fouEnergie, fouOscillateur, () => fouJuger(5), fouOrdre]
      });
    },
    'complement_capes-04'(tier) {
      return tire(tier, {
        1: [probVarSomme, probTransfert, probCase],
        2: [probCov, probVarSomme, probEleve, probCritique],
        3: [probTirage, probCov, probCritique, probManque, probRefuter, () => probJuger(4), probOrdre],
        4: [probParam, probCases, probRectifier, () => probJuger(5), probOrdre]
      });
    },
    'complement_capes-05'(tier) {
      return tire(tier, {
        1: [eucPolar, eucCoord, eucAutre],
        2: [eucReflexion, eucColonne, eucCentre, eucCritique],
        3: [eucAngle, eucCritique, eucManque, () => eucJuger(4), eucOrdre],
        4: [eucPositif, eucComposee, eucRectifier, () => eucJuger(5), eucOrdre]
      });
    },
    'complement_capes-06'(tier) {
      return tire(tier, {
        1: [intGraphe, intMoyenne, intSubst],
        2: [intParties, intBornes, intEleve, intSingulier],
        3: [intLimite, intDivergent, intManque, intRefuter, () => intJuger(4), intOrdre],
        4: [intIntervalle, intReste, intRectifier, () => intJuger(5), intOrdre]
      });
    },
    'complement_capes-07'(tier) {
      return tire(tier, {
        1: [grpPuissance, grpGrande, grpTranspos],
        2: [grpTable, grpNbOrdre, grpCritique, grpRefuter],
        3: [grpMorphismes, grpSousGroupes, grpCritique, grpManque, grpRefuter, () => grpJuger(4), grpOrdre],
        4: [grpRetrouver, grpColliers, grpRectifier, () => grpJuger(5), grpOrdre]
      });
    }
  });
})();

/**
 * Exercices générés supplémentaires du PASS et de la L.AS (pass-01 à pass-11) : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Les doses inventées portent sur un « médicament A » : ce sont des exercices de calcul, pas des repères de prescription.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_pass.js, lancé par test_complements_sup.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  /** Arrondi usuel (moitié vers le haut), à d décimales */
  const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
  /** Nombre en LaTeX : milliers séparés, virgule décimale */
  const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
  /** Nombre en texte brut, pour la réponse attendue */
  const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
  /** « = 2,5 » si la valeur est exacte à d décimales, sinon « ≈ 2,33 » */
  const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
  const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
  const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
  /** Écriture scientifique : [mantisse, exposant] */
  const scie = (x) => { const [m, e] = x.toExponential(6).split('e'); return [+m, +e]; };
  const sci = (x) => { const [m, e] = scie(x); return r`${nb(m)} \times 10^{${e}}`; };
  const sciTxt = (x) => { const [m, e] = scie(x); return `${txt(m)}*10^${e}`; };
  const s = (n) => (n >= 2 ? 's' : '');

  /** Exercice à réponse saisie ; une réponse numérique est convertie en texte */
  const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);

  /** Proposition : texte, valeur de vérité, justification */
  const P = (t, v, p) => ({ t, v, p });
  /** Proposition contenant une valeur : la bonne une fois sur deux, sinon le résultat d'une erreur classique */
  const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
  const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
  /** QCM à plusieurs bonnes réponses : faire() renvoie la réserve de propositions, dont n sont gardées (au moins une juste, au moins une fausse) */
  const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };

  /**
   * Calcul en chaîne contenant une erreur. etapes : [{ juste, faux?, dire(v, faux), pourquoi? }], où v est la liste des résultats déjà obtenus ;
   * les lignes qui suivent l'erreur sont calculées à partir du résultat faux. corriger : demander le bon résultat final au lieu du rang de la ligne.
   */
  const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false; // l'erreur ne se voit pas sur le résultat final arrondi
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };

  // ------------------------------------------------------------------ Figures (aria-label complet : lecteurs d'écran et recalcul)
  const R1 = (v) => Math.round(v * 10) / 10;
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
  const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
  /** Repère quadrillé : x de 0 à xm (pas px), y de 0 à ym (pas py) */
  const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
  const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };

  /** x est-il loin d'une moitié (arrondi à d décimales sans ambiguïté) ? */
  const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
  const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
  const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
  const comb = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
  const bin = (n, p, k) => comb(n, k) * p ** k * (1 - p) ** (n - k);
  const cum = (n, p, a, b) => { let x = 0; for (let k = a; k <= b; k++) x += bin(n, p, k); return x; };
  /** Cinq valeurs rangées (min, Q1, médiane, Q3, max), multiples du pas */
  const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
  const boites = (series, pas, unit) => {
    const m0 = Math.min(...series.map((x) => x[1][0])) - pas, m1 = Math.max(...series.map((x) => x[1][4])) + pas, X = (v) => 40 + (v - m0) / (m1 - m0) * 380, h = 60 * series.length + 45; let b = '';
    for (let v = m0; v <= m1 + 1e-9; v += pas) b += L(X(v), 12, X(v), h - 38, { c: SOFT, w: 0.5 }) + (Math.round((v - m0) / pas) % 2 && m1 - m0 > 9 * pas ? '' : T(X(v), h - 20, dec(v), { s: 12, c: SOFT }));
    series.forEach(([n, q], i) => { const y = 45 + 60 * i; b += T(38, y + 5, n, { a: 'end', s: 14 }) + L(X(q[0]), y, X(q[1]), y) + L(X(q[3]), y, X(q[4]), y) + L(X(q[0]), y - 9, X(q[0]), y + 9) + L(X(q[4]), y - 9, X(q[4]), y + 9) + `<rect x="${R1(X(q[1]))}" y="${y - 17}" width="${R1(X(q[3]) - X(q[1]))}" height="34" fill="${i ? ROUGE : BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.5"/>` + L(X(q[2]), y - 17, X(q[2]), y + 17, { w: 3 }); });
    return svg(440, h, `Diagramme${series.length > 1 ? 's' : ''} en boîte (${unit}). ${series.map(([n, q]) => `${n ? `Série ${n} : ` : ''}minimum ${dec(q[0])}, premier quartile ${dec(q[1])}, médiane ${dec(q[2])}, troisième quartile ${dec(q[3])}, maximum ${dec(q[4])}`).join('. ')}.`, b + T(430, h - 3, unit, { a: 'end', s: 12 }));
  };

  // ===================================================================== pass-01 : statistiques descriptives
  const VARS = [['glycémie à jeun', 'mg/dL', 70, 5], ['pression systolique', 'mmHg', 100, 5], ['fréquence cardiaque', 'battements par minute', 50, 5], ['durée d\'intervention', 'min', 30, 5], ['durée de séjour', 'jours', 2, 1]];
  const decalage = () => {
    const [app, u, m, sg] = pick([['Un pèse-personne', 'kg', rnd(600, 850) / 10, rnd(60, 140) / 10], ['Un tensiomètre', 'mmHg', rnd(118, 145), rnd(10, 22)], ['Un thermomètre', '°C', rnd(368, 390) / 10, rnd(3, 9) / 10], ['Une toise', 'cm', rnd(1600, 1780) / 10, rnd(60, 110) / 10]]), d = u === '°C' ? pick([0.2, 0.3, 0.4]) : u === 'mmHg' ? rnd(2, 6) : pick([0.4, 0.5, 0.8, 1.5]), plus = Math.random() < 0.5, mu = arr(plus ? m - d : m + d, 2);
    return ex('Appareil décalé', 'Prévoir l\'effet d\'un décalage constant', `${app} mal réglé${/^Une/.test(app) ? 'e' : ''} affiche toujours $${nb(d)}$ ${u} de ${plus ? 'trop' : 'moins que la vraie valeur'}. Sur une série de patients, les valeurs affichées ont pour moyenne $${nb(m)}$ ${u} et pour écart type $${nb(sg)}$ ${u}.\n\n**Donne le couple (vraie moyenne ; vrai écart type).**`.replace(/(Une? \S+) mal réglée?/, (x, a) => `${a} mal réglé${/^Une /.test(a) ? 'e' : ''}`), `(${txt(mu)} ; ${txt(sg)})`,
      'Pour corriger, on ajoute la même quantité à toutes les valeurs. Que deviennent les écarts entre elles ?', 'Pour $y = x + b$ : $\\bar{y} = \\bar{x} + b$ et $s_y = s_x$.',
      `Vraie valeur $=$ valeur affichée $${plus ? '-' : '+'} ${nb(d)}$.\n\nMoyenne : $${nb(m)} ${plus ? '-' : '+'} ${nb(d)} = ${nb(mu)}$ ${u}.\n\nÉcart type : inchangé, $${nb(sg)}$ ${u}, car un décalage constant ne modifie pas les écarts à la moyenne.\n\nCe défaut est une erreur systématique : augmenter le nombre de mesures ne le corrige pas.`, { placeholder: '(moyenne ; écart type)' });
  };
  const eiqBoite = () => {
    const [v, u, dep, pas] = pick(VARS), q = cinq(dep, pas);
    return ex('Écart interquartile lu sur une boîte', 'Lire un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) d'un groupe de patients.${boites([['', q]], pas, u)}**Quel est l'écart interquartile, en ${u} ?**`, q[3] - q[1],
      'Repère les deux bords de la boîte, et non les extrémités des moustaches.', 'Écart interquartile : $Q_3 - Q_1$.',
      `$Q_1 = ${q[1]}$ et $Q_3 = ${q[3]}$ : écart interquartile $${q[3]} - ${q[1]} = ${q[3] - q[1]}$ ${u}.\n\nIl mesure l'étalement de la moitié centrale des patients. L'étendue, $${q[4]} - ${q[0]} = ${q[4] - q[0]}$, dépend des deux valeurs extrêmes.`);
  };
  const totalJours = () => {
    let n, m; do { n = pick([20, 25, 40, 50, 80, 120]); m = pick([3.2, 4.5, 5.4, 6.1, 7.5, 2.8]); } while (!Number.isInteger(arr(n * m, 4)));
    const [q, u] = pick([['patients d\'un service sont restés', 'jours en moyenne'], ['internes ont fait', 'gardes en moyenne'], ['patients ont eu', 'consultations en moyenne']]), t = u.split(' ')[0];
    return ex('Total à partir d\'une moyenne', 'Retrouver une somme', `$${n}$ ${q} $${nb(m)}$ ${u} dans ${t === 'gardes' ? 'le mois' : 'l\'année'}.\n\n**Combien cela fait-il de ${t} au total ?**`, n * m,
      'La moyenne est le total partagé entre tous.', 'Total $= n \\times \\bar{x}$.', `Total : $${n} \\times ${nb(m)} = ${nb(n * m)}$ ${t}.\n\nPasser par le total est la bonne méthode pour réunir deux groupes ou retirer une valeur : les totaux s'additionnent, pas les moyennes.`);
  };
  const jugerBoites2 = () => {
    const [v, u, dep, pas] = pick(VARS); let A, B; do { A = cinq(dep, pas); B = cinq(dep, pas); } while (A[2] === B[2] || A[3] - A[1] === B[3] - B[1] || A[4] - A[0] === B[4] - B[0]);
    const ea = A[3] - A[1], eb = B[3] - B[1], n = 4 * rnd(10, 40);
    return juger('Deux diagrammes en boîte : juger une comparaison', 'Comparer deux distributions', `Les diagrammes résument la ${v} (en ${u}) de deux groupes, A et B, de $${n}$ patients chacun.${boites([['A', A], ['B', B]], pas, u)}`,
      () => [
        P('Au niveau de la médiane, les valeurs du groupe A sont plus élevées que celles du groupe B.', A[2] > B[2], `Médianes : $${A[2]}$ pour A, $${B[2]}$ pour B.`),
        P('La moitié centrale des patients est plus dispersée dans le groupe A que dans le groupe B.', ea > eb, `Écarts interquartiles : $${ea}$ pour A, $${eb}$ pour B.`),
        C((y) => `L'étendue du groupe B est de $${y}$ ${u}.`, B[4] - B[0], [eb, A[4] - A[0]], `$${B[4]} - ${B[0]} = ${B[4] - B[0]}$.`),
        C((y) => `Environ $${y}$ patients du groupe A ont une valeur supérieure ou égale à $${A[3]}$ ${u}.`, n / 4, [n / 2, 3 * n / 4], `$${A[3]}$ est le troisième quartile : environ un quart des $${n}$ patients, soit $${n / 4}$.`),
        P(`Le diagramme permet d'affirmer que la moyenne du groupe B est égale à $${B[2]}$ ${u}.`, false, `$${B[2]}$ est la médiane. La moyenne ne se lit pas sur ce diagramme.`),
        P('Un segment plus long de la boîte contient plus de patients.', false, 'Chaque partie contient environ $25$ % des patients : un segment long traduit une dispersion plus grande.')
      ], 'Lis les cinq nombres de chaque série avant de juger.', 'Position : médiane. Dispersion : écart interquartile ou étendue. Effectif : un quart par partie.', 4);
  };
  const varianceSB = () => {
    let n, V, s2; do { n = pick([5, 6, 8, 9, 10, 11, 16, 21, 25, 26]); V = pick([1.2, 2.4, 3.6, 4, 4.5, 6, 7.2, 8, 9, 12, 15]); s2 = V * n / (n - 1); } while (arr(s2, 2) !== G.roundNum(s2, 8) || Math.abs(s2 - V) < 0.01);
    return ex('Estimer la variance d\'une population', 'Distinguer deux formules de variance', `On mesure un paramètre biologique chez $${n}$ patients tirés au sort. La moyenne des carrés des écarts à la moyenne, calculée en divisant par $${n}$, vaut $${nb(V)}$.\n\n**Quelle est l'estimation sans biais $s^{2}$ de la variance dans la population ?**`, s2,
      'L\'échantillon est, en moyenne, un peu moins dispersé que la population.', `Pour estimer, on divise la somme des carrés des écarts par $n - 1 = ${n - 1}$.`,
      `Somme des carrés des écarts : $${n} \\times ${nb(V)} = ${nb(n * V)}$.\n\n$s^{2} = \\dfrac{${nb(n * V)}}{${n - 1}} = ${nb(s2)}$.\n\nL'estimation est un peu plus grande que $${nb(V)}$ : c'est le rôle du dénominateur $n - 1$. La différence devient négligeable quand $n$ est grand.`);
  };
  const jugerResume = () => juger('Type de variable et résumé : juger des affirmations', 'Choisir un résumé adapté à une variable', 'On prépare la description des patients d\'une étude.',
    () => [
      P('Le groupe sanguin se décrit par des effectifs et des pourcentages.', true, 'C\'est une variable qualitative nominale : une moyenne n\'aurait aucun sens.'),
      P('Le stade d\'un cancer (I, II, III, IV) est une variable qualitative ordinale.', true, 'Les modalités sont ordonnées, mais l\'écart entre deux stades n\'est pas mesurable.'),
      P('Pour une durée de séjour très étalée vers les grandes valeurs, la médiane et les quartiles sont préférables à la moyenne.', true, 'Quelques très longs séjours tirent la moyenne vers le haut, pas la médiane.'),
      P('Le nombre d\'hospitalisations par an est une variable quantitative discrète.', true, 'C\'est un nombre, qui ne prend que des valeurs entières.'),
      P('La créatininémie est une variable quantitative continue.', true, 'Elle peut prendre toute valeur d\'un intervalle.'),
      P('Coder « homme » par $0$ et « femme » par $1$ rend la variable quantitative.', false, 'Le code est arbitraire : la variable reste qualitative.'),
      P('Un score de douleur noté de $0$ à $10$ garantit que passer de $2$ à $4$ représente la même aggravation que passer de $7$ à $9$.', false, 'L\'échelle est ordinale : l\'ordre a un sens, pas forcément les écarts.'),
      P('Dans une distribution étalée à droite, la moyenne est en général inférieure à la médiane.', false, 'C\'est l\'inverse : les grandes valeurs tirent la moyenne vers le haut.'),
      P('L\'écart type s\'exprime dans l\'unité de la variable au carré.', false, 'C\'est la variance. L\'écart type a la même unité que la variable.'),
      P('Pour décrire un code postal, on calcule sa moyenne.', false, 'Un code postal est une étiquette, écrite avec des chiffres : la variable est qualitative.')
    ], 'Pour chaque variable, demande-toi : est-ce une étiquette, un rang ou une mesure ?', 'Moyenne et écart type : mesures assez symétriques. Médiane et quartiles : distributions étalées ou variables ordinales.', 4);
  const jugerTransfo = () => {
    const [q, u, v, a, b, m, sg] = pick([['températures en °C', '°C', '°F', 1.8, 32, rnd(365, 385) / 10, pick([0.4, 0.5, 0.6])], ['glycémies en g/L', 'g/L', 'mg/dL', 100, 0, pick([0.9, 0.95, 1.1, 1.2]), pick([0.1, 0.15, 0.2])], ['durées en heures', 'h', 'min', 60, 0, pick([2.5, 3, 4.5]), pick([0.5, 0.75, 1.2])], ['notes sur $20$', 'points sur $20$', 'points sur $100$', 5, 0, pick([9, 11, 12.5]), pick([2, 3, 4])]]);
    const M = arr(a * m + b, 4), S = arr(a * sg, 4), f = b ? `${nb(a)}x + ${b}` : `${nb(a)}x`;
    return juger('Changement d\'unité : juger des affirmations', 'Prévoir l\'effet d\'un changement d\'unité', `Une série de ${q} a pour moyenne $${nb(m)}$ et pour écart type $${nb(sg)}$. On convertit chaque valeur en ${v} par $y = ${f}$.`,
      () => [
        C((y) => `La moyenne devient $${y}$.`, M, [arr(a * m, 4), arr(m + b + a, 4)], `$${nb(a)} \\times ${nb(m)}${b ? ` + ${b}` : ''} = ${nb(M)}$.`),
        C((y) => `L'écart type devient $${y}$.`, S, [arr(S + b, 4), arr(a * a * sg, 4), sg], `$${nb(a)} \\times ${nb(sg)} = ${nb(S)}$${b ? ` : le terme $${b}$ n'agit pas sur la dispersion` : ''}.`),
        C((y) => `La variance devient $${y}$.`, arr(S * S, 6), [arr(a * sg * sg, 6), S], `$\\left(${nb(S)}\\right)^{2} = ${nb(arr(S * S, 6))}$ : la variance est multipliée par $${nb(a)}^{2}$.`),
        P('Le coefficient de variation ne change pas.', !b, b ? `La moyenne et l'écart type ne sont pas multipliés par le même nombre, à cause du terme $${b}$.` : `La moyenne et l'écart type sont tous deux multipliés par $${nb(a)}$ : leur quotient ne change pas.`),
        P('La médiane suit la même formule que la moyenne.', true, 'La transformation est croissante : elle conserve l\'ordre des valeurs.'),
        P('L\'étendue ne change pas.', false, `Elle est multipliée par $${nb(a)}$.`),
        P('Une valeur supérieure à la moyenne reste, une fois transformée, supérieure à la nouvelle moyenne.', true, 'La transformation est croissante et la moyenne se transforme de la même façon.')
      ], 'Distingue les indicateurs de position et les indicateurs de dispersion.', '$\\bar{y} = a\\bar{x} + b$, $s_y = |a|\\,s_x$, $V_y = a^{2}V_x$.');
  };
  const chaineKonig = () => {
    let x, S, S2, m, V; do { x = [1, 2, 3, 4, 5].map(() => rnd(2, 12)); S = x.reduce((a, b) => a + b, 0); S2 = x.reduce((a, b) => a + b * b, 0); m = S / 5; V = arr(S2 / 5 - m * m, 4); } while (V < 2 || V === 4 || !clair(Math.sqrt(V), 2) || !clair(Math.sqrt(S2 / 5 - m), 2) || arr(S2 / 5 - m, 4) === V);
    return travail({
      sujet: 'formule de König-Huygens', corriger: Math.random() < 0.5 && '**Quel est le bon écart type, arrondi au centième ?**',
      intro: `On calcule l'écart type (diviseur $n$) de la série : $${x.join('$, $')}$.`,
      etapes: [
        { juste: () => m, dire: (v) => `moyenne : $\\bar{x} = \\dfrac{${S}}{5} = ${nb(v[0])}$` },
        { juste: () => S2 / 5, faux: () => S * S / 5, dire: (v, f) => (f ? `moyenne des carrés : $\\dfrac{${S}^{2}}{5} = ${nb(v[1])}$` : `moyenne des carrés : $\\dfrac{${S2}}{5} = ${nb(v[1])}$`), pourquoi: `Il faut additionner les carrés, $${x.map((y) => `${y}^{2}`).join(' + ')} = ${S2}$, et non prendre le carré de la somme.` },
        { juste: (v) => arr(v[1] - m * m, 4), faux: (v) => arr(v[1] - m, 4), dire: (v, f) => (f ? `variance : $${nb(v[1])} - ${nb(m)} = ${nb(v[2])}$` : `variance : $${nb(v[1])} - ${nb(m)}^{2} = ${nb(v[2])}$`), pourquoi: 'On retranche le **carré** de la moyenne.' },
        { juste: (v) => arr(Math.sqrt(v[2]), 2), faux: (v) => arr(v[2] / 2, 2), dire: (v, f) => (f ? `écart type : $${nb(v[2])} \\div 2 \\approx ${nb(v[3])}$` : `écart type : $\\sqrt{${nb(v[2])}} \\approx ${nb(v[3])}$`), pourquoi: 'L\'écart type est la **racine carrée** de la variance, pas sa moitié.' }
      ],
      indice: 'Distingue bien la moyenne des carrés et le carré de la moyenne.', indice2: '$V = \\overline{x^{2}} - \\bar{x}^{2}$, puis $\\sigma = \\sqrt{V}$.',
      controle: `L'écart type doit être plus petit que l'étendue, $${Math.max(...x) - Math.min(...x)}$ ; il est ici de $${nb(arr(Math.sqrt(V), 2))}$.`
    });
  };
  const comparerCV = () => {
    let a, b, sa, sb, ca, cb; do { a = pick([60, 70, 75, 80]); sa = pick([6, 9, 12, 14, 15]); b = pick([120, 125, 130, 140, 150]); sb = pick([10, 12, 14, 18, 20]); ca = sa / a * 100; cb = sb / b * 100; } while (!clair(ca, 1) || !clair(cb, 1) || Math.abs(ca - cb) < 1.5);
    const [A, uA, B, uB] = pick([['la masse', 'kg', 'la pression systolique', 'mmHg'], ['la fréquence cardiaque', 'battements par minute', 'la taille d\'enfants', 'cm']]), plus = ca > cb;
    return ex('Laquelle varie le plus, en proportion ?', 'Comparer des dispersions relatives', `Dans un groupe, ${A} a pour moyenne $${a}$ ${uA} et pour écart type $${sa}$ ${uA} ; ${B} a pour moyenne $${b}$ ${uB} et pour écart type $${sb}$ ${uB}.\n\n**Donne le coefficient de variation, en pourcentage, de la variable la plus dispersée en proportion de sa moyenne.**${calc(1)}`, arr(Math.max(ca, cb), 1),
      'Les unités sont différentes : comparer les écarts types n\'a pas de sens.', '$CV = \\dfrac{s}{\\bar{x}}$, à calculer pour les deux variables.',
      `Première variable : $\\dfrac{${sa}}{${a}} ${eg(ca / 100, 3)}$, soit $${nb(arr(ca, 1))}$ %.\n\nSeconde : $\\dfrac{${sb}}{${b}} ${eg(cb / 100, 3)}$, soit $${nb(arr(cb, 1))}$ %.\n\nLa plus dispersée, en proportion, est ${plus ? A : B} : $${nb(arr(Math.max(ca, cb), 1))}$ %. Le coefficient de variation n'a pas d'unité, ce qui permet la comparaison.`);
  };
  const ordreVar = () => {
    const y = pick(['x', 'y']);
    return G._orderQuestion({
      titre: 'Démontrer la formule de König-Huygens', competence: 'Ordonner une démonstration', sujet: `On note $\\bar{${y}}$ la moyenne de $n$ valeurs $${y}_i$ et $V = \\dfrac{1}{n}\\displaystyle\\sum (${y}_i - \\bar{${y}})^{2}$. On veut démontrer que $V = \\dfrac{1}{n}\\displaystyle\\sum ${y}_i^{2} - \\bar{${y}}^{2}$.`,
      etapes: [`On développe chaque carré : $(${y}_i - \\bar{${y}})^{2} = ${y}_i^{2} - 2\\bar{${y}}\\,${y}_i + \\bar{${y}}^{2}$.`, `On additionne sur $i$ et on divise par $n$ : $V = \\dfrac{1}{n}\\displaystyle\\sum ${y}_i^{2} - 2\\bar{${y}} \\times \\dfrac{1}{n}\\sum ${y}_i + \\bar{${y}}^{2}$.`, `On reconnaît la moyenne dans le terme du milieu, qui vaut donc $-2\\bar{${y}} \\times \\bar{${y}} = -2\\bar{${y}}^{2}$.`, `On réduit $-2\\bar{${y}}^{2} + \\bar{${y}}^{2} = -\\bar{${y}}^{2}$, ce qui donne la formule.`],
      retenir: '« Moyenne des carrés moins carré de la moyenne. »', indice: 'On développe avant d\'additionner.'
    });
  };
  const jugerReunion = () => {
    let n1, n2, m1, m2, v1, v2, m, V, W; do { n1 = pick([10, 20, 30, 40, 60]); n2 = pick([10, 20, 30, 40, 60]); m1 = 2 * rnd(20, 40); m2 = m1 + 2 * rnd(2, 6); v1 = rnd(4, 30); v2 = rnd(4, 30); m = (n1 * m1 + n2 * m2) / (n1 + n2); W = (n1 * v1 + n2 * v2) / (n1 + n2); V = W + (n1 * (m1 - m) ** 2 + n2 * (m2 - m) ** 2) / (n1 + n2); } while (n1 === n2 || v1 === v2 || arr(m, 1) !== G.roundNum(m, 8) || arr(V, 2) !== G.roundNum(V, 8) || arr(W, 2) !== G.roundNum(W, 8));
    const n = n1 + n2;
    return juger('Réunir deux groupes : juger des affirmations', 'Décomposer une variance', `Groupe A : $${n1}$ patients, moyenne $${m1}$, variance $${v1}$. Groupe B : $${n2}$ patients, moyenne $${m2}$, variance $${v2}$ (variances avec le diviseur $n$). On réunit les deux groupes. Calculatrice utile.`,
      () => [
        C((y) => `La moyenne de l'ensemble est $${y}$.`, m, [(m1 + m2) / 2, (n2 * m1 + n1 * m2) / n], `$\\dfrac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n}} = ${nb(m)}$.`),
        C((y) => `La moyenne pondérée des deux variances (variance intra-groupe) est $${y}$.`, W, [(v1 + v2) / 2, arr((n2 * v1 + n1 * v2) / n, 2)], `$\\dfrac{${n1} \\times ${v1} + ${n2} \\times ${v2}}{${n}} = ${nb(W)}$.`),
        C((y) => `La variance de l'ensemble est $${y}$.`, V, [W, v1 + v2, arr(V + 4, 2)], `Variance intra-groupe $${nb(W)}$, plus variance entre les moyennes $${nb(V - W)}$ : $${nb(V)}$.`),
        P(`La moyenne de l'ensemble est plus proche de $${n1 > n2 ? m1 : m2}$ que de $${n1 > n2 ? m2 : m1}$.`, true, 'Le groupe le plus nombreux attire la moyenne.'),
        P('Si les deux groupes avaient la même moyenne, la variance de l\'ensemble serait la moyenne pondérée des deux variances.', true, 'Le terme qui mesure l\'écart entre les moyennes serait nul.'),
        P('L\'écart type de l\'ensemble est la moyenne des deux écarts types.', false, 'Il faut passer par les variances, et tenir compte de l\'écart entre les deux moyennes.'),
        P('La variance de l\'ensemble est toujours comprise entre les deux variances.', false, 'Si les moyennes sont très différentes, elle peut dépasser les deux.')
      ], 'Calcule d\'abord la moyenne de l\'ensemble.', 'Variance totale $=$ moyenne pondérée des variances $+$ variance des moyennes, pondérée par les effectifs.');
  };
  const retirerValeur = () => {
    let n, m, x, V, m2, V2; do { n = pick([5, 6, 9, 11, 16, 21, 26]); m = rnd(8, 30); x = m + (n - 1) * pick([-2, -1, 1, 2, 3]); V = rnd(10, 90); m2 = (n * m - x) / (n - 1); V2 = (n * (V + m * m) - x * x) / (n - 1) - m2 * m2; } while (x <= 0 || V2 < 1 || arr(V2, 2) !== G.roundNum(V2, 8) || (x - m) ** 2 > n * V * 0.95);
    return ex('Retirer un patient de la série', 'Recalculer une variance', `Une série de $${n}$ mesures a pour moyenne $${m}$ et pour variance $${V}$ (diviseur $n$). On retire une mesure égale à $${x}$, due à une erreur de tube.\n\n**Quelle est la variance des $${n - 1}$ mesures restantes (diviseur $${n - 1}$) ?**`, arr(V2, 2),
      'Reviens aux sommes : somme des valeurs et somme des carrés.', '$\\sum x_i = n\\bar{x}$ et $\\sum x_i^{2} = n(V + \\bar{x}^{2})$.',
      `$\\sum x_i = ${n} \\times ${m} = ${n * m}$, puis $${n * m} - ${x} = ${n * m - x}$ : nouvelle moyenne $\\dfrac{${n * m - x}}{${n - 1}} = ${nb(m2)}$.\n\n$\\sum x_i^{2} = ${n}(${V} + ${m}^{2}) = ${nb(n * (V + m * m))}$, puis $${nb(n * (V + m * m))} - ${x}^{2} = ${nb(n * (V + m * m) - x * x)}$.\n\nNouvelle variance : $\\dfrac{${nb(n * (V + m * m) - x * x)}}{${n - 1}} - ${nb(m2)}^{2} = ${nb(arr(V2, 2))}$.\n\nUne seule valeur éloignée peut modifier fortement la variance.`);
  };
  const varGroupe = () => {
    let n1, n2, m1, m2, v1, v2, m, V; do { n1 = pick([10, 20, 30, 40]); n2 = pick([10, 20, 30, 40]); m1 = 2 * rnd(20, 35); m2 = m1 + 2 * rnd(1, 5); v1 = rnd(4, 25); v2 = rnd(4, 25); m = (n1 * m1 + n2 * m2) / (n1 + n2); V = (n1 * (v1 + (m1 - m) ** 2) + n2 * (v2 + (m2 - m) ** 2)) / (n1 + n2); } while (arr(m, 1) !== G.roundNum(m, 8) || arr(V, 2) !== G.roundNum(V, 8) || v1 === v2);
    return ex('Retrouver la variance d\'un groupe', 'Exploiter la décomposition de la variance', `Une étude réunit $${n1}$ hommes (moyenne $${m1}$, variance $${v1}$) et $${n2}$ femmes (moyenne $${m2}$, variance inconnue). L'ensemble a pour moyenne $${nb(m)}$ et pour variance $${nb(V)}$. Toutes les variances sont calculées avec le diviseur $n$.\n\n**Quelle est la variance du groupe des femmes ?**`, v2,
      'Écris la somme des carrés de l\'ensemble, puis celle de chaque groupe.', 'Pour chaque groupe : $\\sum x_i^{2} = n(V + \\bar{x}^{2})$. Ces sommes s\'additionnent.',
      `Ensemble : $${n1 + n2}(${nb(V)} + ${nb(m)}^{2}) = ${nb((n1 + n2) * (V + m * m))}$.\n\nHommes : $${n1}(${v1} + ${m1}^{2}) = ${nb(n1 * (v1 + m1 * m1))}$.\n\nFemmes, par différence : $${nb(n2 * (v2 + m2 * m2))}$, soit $\\dfrac{${nb(n2 * (v2 + m2 * m2))}}{${n2}} = ${nb(v2 + m2 * m2)}$ par femme.\n\nVariance : $${nb(v2 + m2 * m2)} - ${m2}^{2} = ${v2}$.`);
  };

  // ===================================================================== pass-02 : probabilités, dénombrement, génétique
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
  /** Fraction irréductible : texte de la réponse et LaTeX */
  const frac = (a, b) => { const d = pgcd(a, b); return { t: `${a / d}/${b / d}`, l: `\\dfrac{${a / d}}{${b / d}}` }; };
  const FI = '\n\n*Donner une fraction irréductible.*';
  const questionnaire = () => {
    const k = rnd(3, 7), m = pick([2, 3, 4, 5]); if (m ** k > 5000) return questionnaire();
    const [q, a] = pick([[`Une fiche de surveillance comporte $${k}$ rubriques. Pour chacune, on coche une seule des $${m}$ cases proposées.`, 'fiches remplies différentes'], [`Un code de service est une suite de $${k}$ signes, chacun choisi parmi $${m}$ symboles ; les répétitions sont permises.`, 'codes différents'], [`On note dans l'ordre l'évolution de $${k}$ patients distincts, chacun étant classé dans une des $${m}$ catégories prévues.`, 'relevés différents']]);
    return ex('Nombre de résultats possibles', 'Appliquer le principe multiplicatif', `${q}\n\n**Combien y a-t-il de ${a} ?**`, m ** k,
      `Combien de choix y a-t-il à chaque étape ?`, `Les choix se répètent $${k}$ fois : on multiplie, on n'additionne pas.`,
      `Il y a $${m}$ choix à chacune des $${k}$ étapes : $${Array(k).fill(m).join(' \\times ')} = ${m}^{${k}} = ${nb(m ** k)}$.\n\n$${k} \\times ${m} = ${k * m}$ compterait les cases, pas les résultats. $${k}^{${m}}$ inverserait le rôle des étapes et des choix.`, { placeholder: 'Un entier' });
  };
  const tabCond = () => {
    let a, b, c, d, q, num, den; do { [a, b, c, d] = [rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5]; q = rnd(0, 3); [num, den] = [[a, a + b], [a, a + c], [d, b + d], [c, c + d]][q]; } while (arr(num / den, 2) !== G.roundNum(num / den, 8) || num / den === 0.5);
    const [E, F, L1, L2, C1, C2] = pick([['F', 'B', 'Fumeurs', 'Non-fumeurs', 'BPCO', 'Pas de BPCO'], ['V', 'G', 'Vaccinés', 'Non vaccinés', 'Grippe', 'Pas de grippe'], ['D', 'R', 'Diabétiques', 'Non diabétiques', 'Rétinopathie', 'Pas de rétinopathie']]);
    const not = [`P(${F} \\mid ${E})`, `P(${E} \\mid ${F})`, `P(\\bar{${E}} \\mid \\bar{${F}})`, `P(${F} \\mid \\bar{${E}})`][q];
    return ex('Lire la barre du conditionnement', 'Calculer une probabilité conditionnelle sur un tableau', `On choisit au hasard l'une des $${a + b + c + d}$ personnes d'une enquête.\n\n| | ${C1} | ${C2} |\n| --- | --- | --- |\n| ${L1} | $${a}$ | $${b}$ |\n| ${L2} | $${c}$ | $${d}$ |\n\n$${E}$ : « elle est dans la ligne ${L1} » ; $${F}$ : « elle est dans la colonne ${C1} ».\n\n**Calcule $${not}$.**\n\n*Répondre par un nombre décimal.*`, num / den,
      'Ce qui est écrit après la barre est la condition : elle fixe le groupe dans lequel on se place.', 'Le dénominateur est l\'effectif de la condition, pas l\'effectif total.',
      `La condition désigne $${den}$ personnes. Parmi elles, $${num}$ conviennent.\n\n$${not} = \\dfrac{${num}}{${den}} = ${nb(num / den)}$.\n\nEn inversant la condition, on obtiendrait un autre nombre : $P(A \\mid B)$ et $P(B \\mid A)$ sont en général différentes.`, { placeholder: 'Un nombre décimal' });
  };
  const niLunNiLautre = () => {
    let a, b, i; do { a = 5 * rnd(3, 12); b = 5 * rnd(2, 10); i = rnd(2, Math.min(a, b) - 1); } while (a + b - i > 92 || a === b || arr(a * b / 100, 4) === i);
    const [A, B] = pick([['ont une hypertension', 'ont un diabète'], ['prennent un traitement au long cours', 'ont une allergie connue'], ['toussent', 'ont de la fièvre']]), inv = Math.random() < 0.4, n = 100 - (a + b - i);
    return inv ? ex('Les deux à la fois', 'Exploiter la formule de la réunion', `Dans un service, $${a}$ % des patients ${A}, $${b}$ % ${B} et $${n}$ % ne présentent ni l'un ni l'autre.\n\n**Quel pourcentage de patients présente les deux à la fois ?**`, i,
      'Quel pourcentage présente au moins un des deux ?', '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.', `Au moins un des deux : $100 - ${n} = ${100 - n}$ %.\n\nLes deux : $${a} + ${b} - ${100 - n} = ${i}$ %.\n\nMultiplier $${nb(a / 100)}$ par $${nb(b / 100)}$ supposerait les deux événements indépendants : rien ne le dit ici.`)
      : ex('Ni l\'un ni l\'autre', 'Utiliser la réunion et l\'événement contraire', `Dans un service, $${a}$ % des patients ${A}, $${b}$ % ${B} et $${i}$ % présentent les deux.\n\n**Quel pourcentage de patients ne présente ni l'un ni l'autre ?**`, n,
        'Le contraire de « ni l\'un ni l\'autre » est « au moins un des deux ».', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ ; prends ensuite le complément à $100$ %.', `Au moins un : $${a} + ${b} - ${i} = ${a + b - i}$ %.\n\nNi l'un ni l'autre : $100 - ${a + b - i} = ${n}$ %.\n\nSans retrancher $${i}$ %, on compterait deux fois les patients qui présentent les deux.`);
  };
  const jugerCroise = () => {
    let a, b, c, d, N; do { [a, b, c, d] = [10 * rnd(1, 9), 10 * rnd(2, 16), 10 * rnd(1, 9), 10 * rnd(2, 16)]; N = a + b + c + d; } while (!clair(a / (a + b), 2) || !clair(a / (a + c), 2) || !clair((a + b + c) / N, 2) || !clair(a / N, 2) || arr(a / (a + b), 2) === arr(a / (a + c), 2) || a * N === (a + b) * (a + c));
    const d2 = (x) => arr(x, 2);
    return juger('Tableau croisé : juger des probabilités', 'Lire un tableau croisé', `On choisit au hasard l'un des $${N}$ patients d'un registre. $F$ : « il fume » ; $M$ : « il a une maladie respiratoire ». Calculatrice utile.\n\n| | $M$ | $\\bar{M}$ |\n| --- | --- | --- |\n| $F$ | $${a}$ | $${b}$ |\n| $\\bar{F}$ | $${c}$ | $${d}$ |`,
      () => [
        C((y) => `$P(M \\mid F) \\approx ${y}$`, d2(a / (a + b)), [d2(a / (a + c)), d2(a / N)], `$\\dfrac{${a}}{${a + b}} ${eg(a / (a + b), 2)}$ : on divise par le nombre de fumeurs.`),
        C((y) => `$P(F \\mid M) \\approx ${y}$`, d2(a / (a + c)), [d2(a / (a + b)), d2(c / (a + c))], `$\\dfrac{${a}}{${a + c}} ${eg(a / (a + c), 2)}$ : on divise par le nombre de malades.`),
        C((y) => `$P(F \\cup M) \\approx ${y}$`, d2((a + b + c) / N), [d2((2 * a + b + c) / N), d2(a / N)], `$\\dfrac{${a} + ${b} + ${c}}{${N}} ${eg((a + b + c) / N, 2)}$ : on compte une seule fois les patients qui ont les deux.`),
        P('$F$ et $M$ sont indépendants.', false, `$P(M \\mid F) = \\dfrac{${a}}{${a + b}}$ et $P(M) = \\dfrac{${a + c}}{${N}}$ sont différentes.`),
        P('La maladie est plus fréquente chez les fumeurs que chez les non-fumeurs.', a / (a + b) > c / (c + d), `$\\dfrac{${a}}{${a + b}} ${eg(a / (a + b), 2)}$ contre $\\dfrac{${c}}{${c + d}} ${eg(c / (c + d), 2)}$.`),
        P('$F$ et $M$ sont incompatibles.', false, `$${a}$ patients présentent les deux à la fois.`)
      ], 'Pour chaque proposition, écris d\'abord le dénominateur.', '$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$ ; indépendance : $P(A \\mid B) = P(A)$.', 4);
  };
  const troisServices = () => {
    let p, t, v; do { p = pick([[50, 30, 20], [40, 35, 25], [60, 25, 15], [45, 35, 20], [50, 40, 10]]); t = [rnd(1, 9), rnd(2, 15), rnd(4, 20)]; v = (p[0] * t[0] + p[1] * t[1] + p[2] * t[2]) / 100; } while (new Set(t).size < 3 || arr(v, 2) !== G.roundNum(v, 8));
    const noms = pick([['médecine', 'chirurgie', 'réanimation'], ['cardiologie', 'pneumologie', 'gériatrie']]);
    return ex('Risque moyen sur trois services', 'Appliquer la formule des probabilités totales', `Un hôpital reçoit $${p[0]}$ % de ses patients en ${noms[0]}, $${p[1]}$ % en ${noms[1]} et $${p[2]}$ % en ${noms[2]}. Le taux d'infection y est respectivement de $${t[0]}$ %, $${t[1]}$ % et $${t[2]}$ %.\n\n**Quel pourcentage de l'ensemble des patients contracte une infection ?**\n\n*Donner la valeur exacte.*`, v,
      'Les trois services n\'accueillent pas le même nombre de patients.', 'Pondère chaque taux par la part des patients du service, puis additionne.',
      `$${p.map((x, i) => `${nb(x / 100)} \\times ${t[i]}`).join(' + ')} = ${p.map((x, i) => nb(x * t[i] / 100)).join(' + ')} = ${nb(v)}$ %.\n\nLa moyenne simple des trois taux, $${nb(arr((t[0] + t[1] + t[2]) / 3, 2))}$ % environ, ne tiendrait pas compte de la taille des services.`);
  };
  const comite = () => {
    const a = rnd(4, 9), b = rnd(3, 8), k = rnd(3, 5), i = rnd(1, k - 1);
    if (i > a || k - i > b) return comite();
    const [x, y, z] = pick([['médecins', 'infirmiers', 'une équipe d\'astreinte'], ['femmes', 'hommes', 'un comité d\'éthique'], ['patients traités', 'patients sous placebo', 'un échantillon à examiner']]);
    return ex('Composer un groupe avec une contrainte', 'Combiner deux choix', `On choisit ${z} de $${k}$ personnes parmi $${a}$ ${x} et $${b}$ ${y}. L'ordre ne compte pas.\n\n**Combien de groupes comportent exactement $${i}$ ${x} ?**`, comb(a, i) * comb(b, k - i),
      `Choisis d'abord les ${x}, puis complète.`, `$\\dbinom{${a}}{${i}}$ choix pour les ${x}, et $\\dbinom{${b}}{${k - i}}$ pour les ${y} : on multiplie.`,
      `$${i}$ parmi $${a}$ : $\\dbinom{${a}}{${i}} = ${comb(a, i)}$. $${k - i}$ parmi $${b}$ : $\\dbinom{${b}}{${k - i}} = ${comb(b, k - i)}$.\n\n$${comb(a, i)} \\times ${comb(b, k - i)} = ${nb(comb(a, i) * comb(b, k - i))}$ groupes.\n\nOn multiplie, car chaque choix de la première partie se combine avec chaque choix de la seconde.`, { placeholder: 'Un entier' });
  };
  const jugerBayes = () => {
    let p, a, b, t, v; do { p = pick([10, 20, 25, 30, 40]) / 100; a = pick([5, 10, 15, 20]) / 100; b = pick([25, 30, 40, 50, 60]) / 100; t = p * a + (1 - p) * b; v = p * a / t; } while (!clair(v, 2) || !clair((1 - p) * b / t, 2) || !clair(1 - v, 2));
    const T = arr(t, 6), pc = (x) => nb(arr(x * 100, 4));
    return juger('Vaccin et maladie : juger des probabilités', 'Exploiter un arbre pondéré', `Dans une population, $${pc(p)}$ % des personnes sont vaccinées ($V$). La maladie ($M$) touche $${pc(a)}$ % des vaccinés et $${pc(b)}$ % des non-vaccinés. Calculatrice utile.`,
      () => [
        C((y) => `$P(V \\cap M) = ${y}$`, arr(p * a, 6), [a, arr(p + a, 6)], `$${nb(p)} \\times ${nb(a)} = ${nb(arr(p * a, 6))}$.`),
        C((y) => `$P(M) = ${y}$`, T, [arr(a + b, 6), arr((a + b) / 2, 6)], `$${nb(p)} \\times ${nb(a)} + ${nb(1 - p)} \\times ${nb(b)} = ${nb(T)}$.`),
        C((y) => `$P(V \\mid M) \\approx ${y}$`, arr(v, 2), [a, arr((1 - p) * b / t, 2)], `$\\dfrac{${nb(arr(p * a, 6))}}{${nb(T)}} \\approx ${nb(arr(v, 2))}$.`),
        C((y) => `Le risque de maladie est divisé par $${y}$ chez les vaccinés.`, arr(b / a, 2), [arr((1 - p) * b / (p * a), 2), arr(1 / p, 2)], `$\\dfrac{${nb(b)}}{${nb(a)}} = ${nb(arr(b / a, 2))}$ : on compare les deux risques, pas les nombres de malades.`),
        P('$P(M \\mid V)$ et $P(V \\mid M)$ désignent la même probabilité.', false, 'La première est un risque chez les vaccinés ; la seconde, la part des vaccinés parmi les malades.'),
        P('Si toute la population était vaccinée, tous les malades seraient vaccinés : cela ne prouverait pas que le vaccin est inutile.', true, 'La part des vaccinés parmi les malades dépend de la couverture vaccinale, pas seulement de l\'efficacité.')
      ].filter((x) => !/divisé par/.test(x.t) || arr(b / a, 2) === G.roundNum(b / a, 8)), 'Dessine l\'arbre : vacciné ou non, puis malade ou non.', 'Probabilités totales pour $P(M)$, puis $P(V \\mid M) = \\dfrac{P(V \\cap M)}{P(M)}$.');
  };
  const ordreInversion = () => {
    const p = pick([0.1, 0.2, 0.3, 0.4]), a = pick([0.5, 0.6, 0.8]), b = pick([0.05, 0.1, 0.2]), x = arr(p * a, 6), t = arr(x + (1 - p) * b, 6);
    if (Math.random() < 0.5) return G._orderQuestion({
      titre: 'Démontrer la formule de Bayes', competence: 'Ordonner une démonstration', sujet: 'On suppose $P(A) > 0$, $P(\\bar{A}) > 0$ et $P(B) > 0$. On veut exprimer $P(A \\mid B)$ à l\'aide de $P(B \\mid A)$, $P(B \\mid \\bar{A})$ et $P(A)$.',
      etapes: ['Par définition, $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.', 'La même définition, appliquée à $P(B \\mid A)$, permet de transformer le numérateur : $P(A \\cap B) = P(B \\mid A)\\,P(A)$.', 'Le numérateur étant transformé, on passe au dénominateur : on découpe $B$ selon $A$ et $\\bar{A}$ : $P(B) = P(A \\cap B) + P(\\bar{A} \\cap B)$.', 'On écrit ces deux termes comme des produits : $P(B) = P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})$.', 'On remplace le numérateur et le dénominateur : $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})}$.'],
      retenir: 'Le numérateur est l\'un des deux termes du dénominateur.', indice: 'On part de la définition ; on traite le numérateur, puis le dénominateur en deux temps.'
    });
    return G._orderQuestion({
      titre: 'Rédiger une inversion de conditionnement', competence: 'Ordonner un raisonnement', sujet: `$${nb(p * 100)}$ % des patients d'un service sont porteurs d'une bactérie ($B$). La fièvre ($F$) touche $${nb(a * 100)}$ % des porteurs et $${nb(b * 100)}$ % des non-porteurs. Un patient a de la fièvre : on cherche la probabilité qu'il soit porteur.`,
      etapes: [`On traduit les données : $P(B) = ${nb(p)}$, $P(F \\mid B) = ${nb(a)}$ et $P(F \\mid \\bar{B}) = ${nb(b)}$.`, `On calcule la probabilité de chaque chemin qui mène à $F$ : $P(B \\cap F) = ${nb(x)}$ et $P(\\bar{B} \\cap F) = ${nb(arr(t - x, 6))}$.`, `On les additionne pour obtenir la probabilité de la fièvre : $P(F) = ${nb(t)}$.`, `On divise le chemin des porteurs par ce total : $P(B \\mid F) = \\dfrac{${nb(x)}}{${nb(t)}} \\approx ${nb(arr(x / t, 2))}$.`, `On compare à $P(B) = ${nb(p)}$ : la fièvre rend le portage plus probable.`],
      retenir: 'Le résultat remplace la probabilité de départ une fois l\'information connue.', indice: 'La comparaison avec la probabilité de départ se fait à la fin.'
    });
  };
  const chaineInversion = () => {
    let N, p, a, b, m, v; do { N = 1000; p = pick([10, 20, 30, 40]); a = pick([10, 20, 30, 50, 60]); b = pick([5, 10, 15, 20, 40]); m = 10 * p; v = m * a / 100 / (m * a / 100 + (N - m) * b / 100); } while (a === b || (N - m) * b % 100 || !clair(v, 2) || !clair(m * a / 100 / m, 2) || !clair(m * a / 100 / N, 2) || !clair(1000 * a / (1000 * a + (N - m) * b), 2));
    const x = m * a / 100, y = (N - m) * b / 100;
    return travail({
      sujet: 'inverser un conditionnement', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité, arrondie au centième ?**',
      intro: `Sur $1\\,000$ patients, $${p}$ % ont un diabète. Une infection urinaire touche $${a}$ % des diabétiques et $${b}$ % des autres. On cherche la probabilité qu'un patient **qui a une infection** soit diabétique.`,
      etapes: [
        { juste: () => x, faux: () => a * 10, dire: (w, f) => `diabétiques avec une infection : $${nb(a / 100)} \\times ${f ? '1\\,000' : m} = ${w[0]}$`, pourquoi: `$${a}$ % s'applique aux patients **diabétiques** : ils sont $${m}$, et non $1\\,000$.` },
        { juste: () => y, faux: () => b * 10, dire: (w, f) => (f ? `autres patients avec une infection : $${nb(b / 100)} \\times 1\\,000 = ${w[1]}$` : `autres patients avec une infection : $${nb(b / 100)} \\times ${N - m} = ${w[1]}$`), pourquoi: `$${b}$ % s'applique aux patients **non diabétiques** : ils sont $${N - m}$, et non $1\\,000$.` },
        { juste: (w) => w[0] + w[1], faux: () => m, dire: (w, f) => (f ? `on divise par le nombre de diabétiques : $${w[2]}$` : `total des infections : $${w[0]} + ${w[1]} = ${w[2]}$`), pourquoi: 'On sait que le patient a une infection : on se place parmi **toutes les infections**, pas parmi les diabétiques.' },
        { juste: (w) => arr(w[0] / w[2], 2), faux: (w) => arr(w[0] / N, 2), dire: (w, f) => (f ? `probabilité cherchée : $${w[0]} \\div 1\\,000 ${eg(w[0] / N, 2)}$` : `probabilité cherchée : $${w[0]} \\div ${w[2]} ${eg(w[0] / w[2], 2)}$`), pourquoi: 'Ce quotient est la probabilité d\'être diabétique **et** infecté. On sait déjà que le patient a une infection : on divise par le nombre total d\'infections, et non par le nombre de patients.' }
      ],
      indice: 'À chaque ligne : à quel groupe de patients s\'applique ce pourcentage ou ce quotient ?', indice2: '$P(D \\mid I) = \\dfrac{\\text{diabétiques infectés}}{\\text{total des infectés}}$.',
      controle: `$P(I \\mid D) = ${nb(a / 100)}$, une autre question, donne un autre nombre.`
    });
  };
  const conseilGen = () => {
    const n = pick([10, 15, 20, 25, 30, 40, 50]), f = frac(2, 3 * n * 4), cas = Math.random() < 0.6;
    if (cas) return ex('Conseil génétique : frère d\'un malade', 'Conditionner par une information clinique', `Une maladie est autosomique récessive. Les deux parents de Léo sont porteurs sains ; Léo a une sœur malade, mais lui est en bonne santé. Sa compagne vient d'une population où une personne sur $${n}$ est porteuse saine.\n\n**Quelle est la probabilité que leur premier enfant soit malade ?**${FI}`, f.t,
      'Léo n\'est pas malade : parmi les quatre génotypes possibles à sa naissance, lesquels restent ?', 'Un enfant sain de deux porteurs est porteur avec une probabilité de $\\dfrac{2}{3}$, et non $\\dfrac{1}{2}$.',
      `Génotypes équiprobables à la naissance de Léo : un malade, deux porteurs, un non porteur. Il est sain : il reste trois cas, dont deux porteurs, donc $P(\\text{Léo porteur}) = \\dfrac{2}{3}$.\n\nSa compagne est porteuse avec une probabilité de $\\dfrac{1}{${n}}$. Deux porteurs ont un enfant malade avec une probabilité de $\\dfrac{1}{4}$.\n\n$\\dfrac{2}{3} \\times \\dfrac{1}{${n}} \\times \\dfrac{1}{4} = ${f.l}$.`, { placeholder: 'a/b' });
    const k = rnd(2, 4), g = frac(3 ** k, 4 ** k);
    return ex('Conseil génétique : aucun enfant malade', 'Répéter une épreuve indépendante', `Deux parents sont porteurs sains d'une maladie autosomique récessive.\n\n**Quelle est la probabilité qu'aucun de leurs $${k}$ enfants ne soit malade ?**${FI}`, g.t,
      'Pour un enfant, quelle est la probabilité de ne pas être malade ?', 'Les naissances sont indépendantes : on multiplie.',
      `Un enfant de deux porteurs est malade avec une probabilité de $\\dfrac{1}{4}$, donc sain avec une probabilité de $\\dfrac{3}{4}$.\n\nPour $${k}$ enfants : $\\left(\\dfrac{3}{4}\\right)^{${k}} = ${g.l} ${eg(0.75 ** k, 2)}$.\n\nAvoir déjà un enfant malade ne protège pas les suivants : le risque reste de $\\dfrac{1}{4}$ à chaque naissance.`, { placeholder: 'a/b' });
  };
  const jugerGenet = () => {
    const k = rnd(2, 4), v = 1 - 0.75 ** k; if (!clair(v, 2)) return jugerGenet();
    return juger('Transmission récessive : juger des probabilités', 'Raisonner sur un arbre génétique', `Deux parents en bonne santé sont porteurs sains d'une maladie autosomique récessive. Ils veulent $${k}$ enfants. Les valeurs approchées sont données au centième.`,
      () => [
        C((y) => `La probabilité qu'au moins un des $${k}$ enfants soit malade est d'environ $${y}$.`, arr(v, 2), [arr(k / 4, 2), arr(0.25 ** k, 2), arr(1 - v, 2)], `$1 - \\left(\\dfrac{3}{4}\\right)^{${k}} \\approx ${nb(arr(v, 2))}$.`),
        P('Un enfant en bonne santé de ce couple est porteur sain avec une probabilité de $\\dfrac{2}{3}$.', true, 'Sur les trois génotypes sains équiprobables, deux sont porteurs.'),
        P('Un enfant en bonne santé de ce couple est porteur sain avec une probabilité de $\\dfrac{1}{2}$.', false, 'C\'est la probabilité à la naissance. Savoir que l\'enfant est sain élimine un cas sur quatre : il reste $\\dfrac{2}{3}$.'),
        P('Si le premier enfant est malade, le deuxième a moins de risque de l\'être.', false, 'Les naissances sont indépendantes : le risque reste de $\\dfrac{1}{4}$.'),
        P('Le risque pour un enfant à naître est de $\\dfrac{1}{4}$, que ce soit une fille ou un garçon.', true, 'Le gène est porté par un chromosome non sexuel.'),
        P('Si un seul des deux parents était porteur, aucun enfant ne pourrait être malade.', true, 'L\'autre parent transmet toujours un allèle normal.'),
        P('Si un des deux parents était malade et l\'autre porteur sain, le risque serait de $\\dfrac{1}{4}$.', false, 'Le parent malade transmet toujours l\'allèle ; l\'autre, une fois sur deux : le risque serait de $\\dfrac{1}{2}$.')
      ], 'Écris les quatre combinaisons équiprobables d\'allèles transmis.', 'Deux porteurs : $\\dfrac{1}{4}$ malade, $\\dfrac{1}{2}$ porteur sain, $\\dfrac{1}{4}$ non porteur, à chaque naissance.');
  };
  const porteurs = () => {
    const n = pick([20, 25, 30, 40, 50, 60, 100]), v = 2 * (1 / n) * (1 - 1 / n) * 100;
    if (!clair(v, 1)) return porteurs();
    return ex('Fréquence des porteurs sains', 'Utiliser un modèle de population', `Une maladie autosomique récessive touche une naissance sur $${nb(n * n)}$. Chaque personne reçoit deux allèles, tirés indépendamment ; on note $q$ la fréquence de l'allèle responsable.\n\n**Quel pourcentage de la population est porteur sain (un seul allèle responsable) ?**${calc(1)}`, arr(v, 1),
      'Être malade, c\'est recevoir deux fois l\'allèle responsable : que vaut $q^{2}$ ?', 'Porteur sain : l\'allèle vient du père ou de la mère, donc $2q(1 - q)$.',
      `$q^{2} = \\dfrac{1}{${nb(n * n)}}$, donc $q = \\dfrac{1}{${n}}$.\n\nPorteurs sains : $2q(1 - q) = 2 \\times \\dfrac{1}{${n}} \\times \\dfrac{${n - 1}}{${n}} ${eg(v / 100, 4)}$, soit environ $${nb(arr(v, 1))}$ %.\n\nLa maladie est rare, mais les porteurs sains ne le sont pas : environ une personne sur $${nb(arr(100 / v))}$.`);
  };
  const merePorteuse = () => {
    const k = rnd(1, 5), a = pick([[1, 2], [1, 4], [2, 3]]), [u, w] = [a[0], (a[1] - a[0]) * 2 ** k], f = frac(u, u + w);
    return ex('Une information qui rassure', 'Réviser une probabilité', `Une maladie est portée par le chromosome X. Compte tenu de sa famille, une femme a une probabilité de $\\dfrac{${a[0]}}{${a[1]}}$ d'être porteuse. Si elle l'est, chacun de ses fils est malade avec une probabilité de $\\dfrac{1}{2}$ ; sinon, aucun ne l'est. ${k === 1 ? 'Son fils est' : `Ses $${k}$ fils sont`} en bonne santé.\n\n**Quelle est maintenant la probabilité qu'elle soit porteuse ?**${FI}`, f.t,
      `Quelle est la probabilité d'observer ${k === 1 ? 'un fils sain' : `$${k}$ fils sains`} si elle est porteuse ? Et si elle ne l'est pas ?`, 'Compare les deux chemins de l\'arbre qui mènent à l\'observation, puis applique la formule de Bayes.',
      `Porteuse et ${k === 1 ? 'fils sain' : `$${k}$ fils sains`} : $\\dfrac{${a[0]}}{${a[1]}} \\times ${k === 1 ? '\\dfrac{1}{2}' : `\\left(\\dfrac{1}{2}\\right)^{${k}}`} = ${frac(a[0], a[1] * 2 ** k).l}$.\n\nNon porteuse et ${k === 1 ? 'fils sain' : 'fils sains'} : $${frac(a[1] - a[0], a[1]).l}$.\n\n$P(\\text{porteuse} \\mid \\text{observation}) = \\dfrac{${u}/${a[1] * 2 ** k}}{${u}/${a[1] * 2 ** k} + ${w}/${a[1] * 2 ** k}} = ${f.l}$.\n\nChaque fils sain diminue la probabilité, sans jamais l'annuler.`, { placeholder: 'a/b' });
  };

  // ===================================================================== pass-03 : tests diagnostiques, courbe ROC
  const MAL = ['une angine à streptocoque', 'une infection urinaire', 'une embolie pulmonaire', 'une maladie cœliaque', 'une carence en fer'];
  const completer = () => {
    const M = 10 * rnd(3, 12), NM = 10 * rnd(8, 40), vp = rnd(Math.ceil(M * 0.6), M - 2), fp = rnd(3, Math.floor(NM * 0.35)), N = M + NM;
    const [d, v, why] = pick([['vrais négatifs', NM - fp, `Non-malades : $${N} - ${M} = ${NM}$. Faux positifs : $${vp + fp} - ${vp} = ${fp}$. Vrais négatifs : $${NM} - ${fp} = ${NM - fp}$.`], ['faux négatifs', M - vp, `Un faux négatif est un malade dont le test est négatif : $${M} - ${vp} = ${M - vp}$.`], ['faux positifs', fp, `Un faux positif est un test positif chez un non-malade : $${vp + fp} - ${vp} = ${fp}$.`]]);
    return ex('Compléter le tableau d\'un test', 'Remplir un tableau de contingence', `On évalue un test sur $${N}$ patients. $${M}$ sont malades. Le test est positif chez $${vp + fp}$ patients, dont $${vp}$ malades.\n\n**Combien y a-t-il de ${d} ?**`, v,
      'Place les nombres connus dans un tableau : malades et non-malades en colonnes, test positif et négatif en lignes.', 'Chaque ligne et chaque colonne doit retrouver son total.',
      `${why}\n\n| | Malades | Non-malades | Total |\n| --- | --- | --- | --- |\n| Test $+$ | $${vp}$ | $${fp}$ | $${vp + fp}$ |\n| Test $-$ | $${M - vp}$ | $${NM - fp}$ | $${N - vp - fp}$ |\n| Total | $${M}$ | $${NM}$ | $${N}$ |`, { placeholder: 'Un entier' });
  };
  /** Courbe ROC : points [1 - Sp, Se] nommés, en dixièmes ou vingtièmes */
  const roc = (points, relie = true) => {
    const g = repere(1, 0.1, 1, 0.1, '1 − Sp', 'Se'), l = [[0, 0], ...points.map((p) => [p[1], p[2]]), [1, 1]];
    let b = g.b + L(g.X(0), g.Y(0), g.X(1), g.Y(1), { c: SOFT, d: '5 4' });
    if (relie) for (let i = 1; i < l.length; i++) b += L(g.X(l[i - 1][0]), g.Y(l[i - 1][1]), g.X(l[i][0]), g.Y(l[i][1]), { c: BLEU, w: 2 });
    points.forEach(([n, x, y]) => { b += dot(g.X(x), g.Y(y), ROUGE) + T(g.X(x) + 13, g.Y(y) + 17, n, { s: 14 }); });
    return svg(g.w, g.h, `Courbe ROC, en abscisse 1 moins la spécificité, en ordonnée la sensibilité. Points : ${points.map(([n, x, y]) => `${n} (${dec(x)} ; ${dec(y)})`).join(', ')}. La diagonale est tracée en pointillés.`, b);
  };
  const troisPoints = () => { let a; do { a = [[rnd(1, 2), rnd(4, 6)], [rnd(2, 4), rnd(6, 8)], [rnd(5, 7), rnd(8, 9)]]; } while (!(a[0][0] < a[1][0] && a[1][0] < a[2][0] && a[0][1] < a[1][1] && a[1][1] < a[2][1]) || (a[1][1] - a[0][1]) / (a[1][0] - a[0][0]) <= (a[2][1] - a[1][1]) / (a[2][0] - a[1][0]) || a[0][1] / a[0][0] <= (a[1][1] - a[0][1]) / (a[1][0] - a[0][0])); return a.map(([x, y], i) => ['ABC'[i], x / 10, y / 10]); };
  const pointRoc = () => {
    const p = troisPoints(), [n, x, y] = pick(p);
    return ex('Lire un point de la courbe ROC', 'Lire une courbe ROC', `Chaque point de la courbe correspond à un seuil du même dosage.${roc(p)}**Donne le couple (sensibilité ; spécificité) au point ${n}.**`, `(${txt(y)} ; ${txt(1 - x)})`,
      'Une des deux valeurs se lit directement ; l\'autre demande un petit calcul.', 'L\'abscisse est $1 - Sp$, la proportion de faux positifs parmi les non-malades.',
      `Le point ${n} a pour coordonnées $(${nb(x)} ; ${nb(y)})$.\n\nSensibilité : c'est l'ordonnée, $${nb(y)}$.\n\nSpécificité : $1 - ${nb(x)} = ${nb(arr(1 - x, 2))}$.\n\nPlus un point est proche du coin en haut à gauche, meilleur est le compromis.`, { placeholder: '(Se ; Sp)' });
  };
  const versCote = () => {
    if (Math.random() < 0.5) { const p = pick([0.2, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95, 0.36, 0.84, 0.98]), c = p / (1 - p); return ex('De la probabilité à la cote', 'Passer d\'une probabilité à une cote', `Après l'examen clinique, un médecin estime à $${nb(p)}$ la probabilité que son patient ait ${pick(MAL)}.\n\n**Quelle est la cote correspondante ?**`, c, 'La cote compare « malade » à « non malade ».', 'Cote $= \\dfrac{p}{1 - p}$.', `$\\dfrac{${nb(p)}}{1 - ${nb(p)}} = \\dfrac{${nb(p)}}{${nb(arr(1 - p, 4))}} = ${nb(arr(c, 6))}$.\n\nUne cote supérieure à $1$ signifie que « malade » est plus probable que « non malade ». Contrairement à une probabilité, une cote peut dépasser $1$.`); }
    const c = pick([0.25, 1.5, 3, 4, 9, 19, 24, 49, 0.6, 7]), p = c / (1 + c);
    return ex('De la cote à la probabilité', 'Passer d\'une cote à une probabilité', `La cote d'un diagnostic (${pick(MAL)}) vaut $${nb(c)}$.\n\n**Quelle est la probabilité de ce diagnostic ?**`, p, 'Une cote de $c$ signifie « $c$ chances pour, contre $1$ ».', '$p = \\dfrac{\\text{cote}}{1 + \\text{cote}}$.', `$p = \\dfrac{${nb(c)}}{1 + ${nb(c)}} = \\dfrac{${nb(c)}}{${nb(c + 1)}} = ${nb(arr(p, 6))}$.\n\nLe dénominateur compte toutes les chances, pour et contre. Contrôle : $\\dfrac{${nb(arr(p, 6))}}{${nb(arr(1 - p, 6))}} = ${nb(c)}$.`);
  };
  const jugerContin = () => {
    let vp, fn, fp, vn, M, W, N; do { M = 10 * rnd(4, 20); W = 10 * rnd(10, 60); vp = Math.round(M * rnd(60, 95) / 100); fn = M - vp; vn = Math.round(W * rnd(60, 95) / 100); fp = W - vn; N = M + W; } while (![vp / M, vn / W, vp / (vp + fp), vn / (vn + fn), M / N, (vp + vn) / N].every((x) => clair(100 * x, 0)) || new Set([vp / M, vn / W, vp / (vp + fp), vn / (vn + fn)].map((x) => arr(100 * x))).size < 4);
    const pc = (x) => arr(100 * x), q = (n, d) => `$\\dfrac{${n}}{${d}} ${eg(n / d, 2)}$`;
    return juger('Tableau d\'un test : juger des affirmations', 'Exploiter un tableau de contingence', `On évalue un test dans un service hospitalier. Calculatrice utile ; les pourcentages sont arrondis à l'unité.\n\n| | Malades | Non-malades |\n| --- | --- | --- |\n| Test $+$ | $${vp}$ | $${fp}$ |\n| Test $-$ | $${fn}$ | $${vn}$ |`,
      () => [
        C((y) => `La sensibilité est d'environ $${y}$ %.`, pc(vp / M), [pc(vp / (vp + fp)), pc(vn / W)], `$\\dfrac{VP}{VP + FN}$ : ${q(vp, M)}.`),
        C((y) => `La spécificité est d'environ $${y}$ %.`, pc(vn / W), [pc(vn / (vn + fn)), pc(vp / M)], `$\\dfrac{VN}{VN + FP}$ : ${q(vn, W)}.`),
        C((y) => `Un patient positif du service est malade avec une probabilité d'environ $${y}$ %.`, pc(vp / (vp + fp)), [pc(vp / M), pc(vp / N)], `C'est la valeur prédictive positive : ${q(vp, vp + fp)}.`),
        C((y) => `Un patient négatif du service est indemne avec une probabilité d'environ $${y}$ %.`, pc(vn / (vn + fn)), [pc(vn / W), pc(vn / N)], `C'est la valeur prédictive négative : ${q(vn, vn + fn)}.`),
        C((y) => `La prévalence dans cet échantillon est d'environ $${y}$ %.`, pc(M / N), [pc((vp + fp) / N), pc(M / W)], `${q(M, N)} : on compte tous les malades, quel que soit leur résultat.`),
        P('Dans une population générale où la maladie est plus rare, la valeur prédictive positive serait plus faible.', true, 'La valeur prédictive positive diminue avec la prévalence, à $Se$ et $Sp$ fixées.')
      ], 'Pour chaque proposition, demande-toi à quel groupe on se limite : malades, positifs, ou tout le monde.', '$Se$ et $Sp$ se lisent en colonnes ; $VPP$ et $VPN$ se lisent en lignes.');
  };
  const seuilSeries = () => {
    const m = 10, n = pick([5, 10]), c = rnd(20, 30), M = [], W = []; while (M.length < m) M.push(c + rnd(-4, 14)); while (W.length < n) W.push(c + rnd(-14, 4));
    const s = c + rnd(-2, 3), vp = M.filter((x) => x >= s).length, vn = W.filter((x) => x < s).length;
    if (vp < 5 || vp === m || vn / n < 0.5 || vn === n || vp / m === vn / n) return seuilSeries();
    const l = (t) => t.map((x) => `$${x}$`).join(', ');
    return ex('Appliquer un seuil à deux séries', 'Calculer Se et Sp pour un seuil', `Un dosage sanguin (en µg/L) donne les valeurs suivantes.\n\n• Malades : ${l(M)}.\n\n• Non-malades : ${l(W)}.\n\nLe test est dit positif si la valeur est **supérieure ou égale à $${s}$**.\n\n**Donne le couple (sensibilité ; spécificité), en écriture décimale.**`, `(${txt(vp / m)} ; ${txt(vn / n)})`,
      'Compte d\'abord les malades positifs, puis les non-malades négatifs.', '$Se$ : proportion de positifs parmi les malades. $Sp$ : proportion de négatifs parmi les non-malades.',
      `Malades avec une valeur d'au moins $${s}$ : $${vp}$ sur $${m}$, donc $Se = ${nb(vp / m)}$.\n\nNon-malades avec une valeur inférieure à $${s}$ : $${vn}$ sur $${n}$, donc $Sp = ${nb(vn / n)}$.\n\nAbaisser le seuil ferait gagner en sensibilité et perdre en spécificité.`, { placeholder: '(Se ; Sp)' });
  };
  const youdenTable = () => {
    let S, Se, Sp, J; do { const d = pick([10, 20, 40, 100]); S = [1, 2, 3, 4].map((i) => d * i); Se = [rnd(93, 99)]; Sp = [rnd(45, 62)]; for (let i = 1; i < 4; i++) { Se.push(Se[i - 1] - rnd(3, 22)); Sp.push(Sp[i - 1] + rnd(5, 18)); } J = Se.map((x, i) => x + Sp[i] - 100); } while (Sp[3] > 99 || Se[3] < 35 || J.filter((x) => x > Math.max(...J) - 2).length > 1);
    const k = J.indexOf(Math.max(...J));
    return ex('Seuil optimal selon Youden', 'Choisir un seuil', `On hésite entre quatre seuils (en ng/mL) pour un dosage.\n\n| Seuil | ${S.map((x) => `$${x}$`).join(' | ')} |\n| --- | --- | --- | --- | --- |\n| $Se$ (%) | ${Se.map((x) => `$${x}$`).join(' | ')} |\n| $Sp$ (%) | ${Sp.map((x) => `$${x}$`).join(' | ')} |\n\n**Quel seuil a le plus grand indice de Youden ?**\n\n*Écrire la valeur du seuil.*`, S[k],
      'Calcule un indice par colonne.', '$J = Se + Sp - 1$, avec des valeurs entre $0$ et $1$ ; en pourcentages, $Se + Sp - 100$.',
      `${S.map((x, i) => `• Seuil $${x}$ : $${nb(Se[i] / 100)} + ${nb(Sp[i] / 100)} - 1 = ${nb(arr(J[i] / 100, 2))}$.`).join('\n\n')}\n\nLe maximum est atteint pour le seuil $${S[k]}$ ng/mL.\n\nCet indice donne le même poids aux deux erreurs. Si manquer un malade est grave, on préfère un seuil plus bas, plus sensible.`);
  };
  const jugerPrev = () => {
    let p1, p2, Se, Sp, a, b; const v = (p) => Se * p / (Se * p + (1 - Sp) * (1 - p)), w = (p) => Sp * (1 - p) / (Sp * (1 - p) + (1 - Se) * p);
    do { Se = pick([0.8, 0.85, 0.9, 0.95]); Sp = pick([0.8, 0.85, 0.9, 0.95]); p1 = pick([0.01, 0.02, 0.05]); p2 = pick([0.3, 0.4, 0.5]); a = v(p1); b = v(p2); } while (Se === Sp || !clair(100 * a, 0) || !clair(100 * b, 0) || !clair(1000 * w(p1), 0));
    const pc = (x) => nb(arr(100 * x, 4)), fp = arr(10000 * (1 - p1) * (1 - Sp)), vp = arr(10000 * p1 * Se);
    return juger('Un même test, deux populations : juger des affirmations', 'Évaluer l\'effet de la prévalence', `Un test a une sensibilité de $${pc(Se)}$ % et une spécificité de $${pc(Sp)}$ %. On l'utilise pour un dépistage dans la population générale (prévalence $${pc(p1)}$ %), puis dans un service spécialisé (prévalence $${pc(p2)}$ %). Calculatrice utile.`,
      () => [
        C((y) => `En dépistage, la valeur prédictive positive est d'environ $${y}$ %.`, arr(100 * a), [arr(100 * Se), arr(100 * b)], `Sur $10\\,000$ personnes : $${nb(vp)}$ vrais positifs et $${nb(fp)}$ faux positifs, soit $\\dfrac{${nb(vp)}}{${nb(vp + fp)}} \\approx ${nb(arr(a, 2))}$.`),
        C((y) => `Dans le service, la valeur prédictive positive est d'environ $${y}$ %.`, arr(100 * b), [arr(100 * a), arr(100 * p2)], `$\\dfrac{${nb(Se)} \\times ${nb(p2)}}{${nb(Se)} \\times ${nb(p2)} + ${nb(arr(1 - Sp, 2))} \\times ${nb(1 - p2)}} \\approx ${nb(arr(b, 2))}$.`),
        C((y) => `Sur $10\\,000$ personnes dépistées dans la population générale, on attend $${y}$ faux positifs.`, fp, [arr(10000 * (1 - Sp)), arr(10000 * p1 * (1 - Se))], `$10\\,000 \\times ${nb(1 - p1)} \\times ${nb(arr(1 - Sp, 2))} = ${nb(fp)}$ : seuls les non-malades peuvent donner des faux positifs.`),
        P('Une prévalence plus faible suffit à faire baisser la sensibilité du test.', false, 'La sensibilité se calcule parmi les malades : elle ne dépend pas de la prévalence.'),
        P('La valeur prédictive négative est plus élevée en dépistage que dans le service.', true, 'Quand la maladie est rare, un résultat négatif est presque toujours juste.'),
        P('En dépistage, la plupart des tests positifs concernent des personnes non malades.', a < 0.5, `$VPP \\approx ${nb(arr(a, 2))}$ : la part des faux positifs parmi les positifs est d'environ $${nb(arr(1 - arr(a, 2), 2))}$.`),
        P('Avec une prévalence plus élevée, le rapport de vraisemblance positif du test serait plus grand.', false, '$RV^{+} = \\dfrac{Se}{1 - Sp}$ ne dépend pas de la prévalence.')
      ], 'Raisonne sur $10\\,000$ personnes : combien de malades, combien de positifs dans chaque groupe ?', '$Se$, $Sp$ et $RV$ ne dépendent pas de la prévalence ; $VPP$ et $VPN$, si.');
  };
  const chaineVPP = () => {
    let p, Se, Sp, m; do { p = pick([1, 2, 4, 5]); Se = pick([80, 90, 95]); Sp = pick([90, 95, 96, 98]); m = 100 * p; } while (!clair(m * Se / (m * Se + (1e4 - m) * (100 - Sp)), 2));
    return travail({
      sujet: 'valeur prédictive positive', corriger: Math.random() < 0.5 && '**Quelle est la bonne valeur prédictive positive, arrondie au centième ?**',
      intro: `Un test de dépistage ($Se = ${Se}$ %, $Sp = ${Sp}$ %) est appliqué à $10\\,000$ personnes. La prévalence est de $${p}$ %. On calcule la valeur prédictive positive.`,
      etapes: [
        { juste: () => m, dire: (v) => `malades : $${nb(p / 100)} \\times 10\\,000 = ${v[0]}$` },
        { juste: (v) => v[0] * Se / 100, dire: (v) => `vrais positifs : $${nb(Se / 100)} \\times ${v[0]} = ${nb(v[1])}$` },
        { juste: (v) => (1e4 - v[0]) * (100 - Sp) / 100, faux: () => 100 * (100 - Sp), dire: (v, f) => (f ? `faux positifs : $${nb((100 - Sp) / 100)} \\times 10\\,000 = ${nb(v[2])}$` : `faux positifs : $${nb((100 - Sp) / 100)} \\times ${nb(1e4 - v[0])} = ${nb(v[2])}$`), pourquoi: `$1 - Sp$ s'applique aux non-malades seulement : ils sont $10\\,000 - ${m} = ${nb(1e4 - m)}$.` },
        { juste: (v) => v[1] + v[2], faux: (v) => v[2] + v[0], dire: (v, f) => (f ? `dénominateur, faux positifs et malades : $${nb(v[2])} + ${v[0]} = ${nb(v[3])}$` : `dénominateur, tous les positifs : $${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$`), pourquoi: 'Le dénominateur est le nombre de tests **positifs** : vrais positifs et faux positifs.' },
        { juste: (v) => arr(v[1] / v[3], 2), dire: (v) => `$VPP = ${nb(v[1])} \\div ${nb(v[3])} ${eg(v[1] / v[3], 2)}$` }
      ],
      indice: 'Vérifie à quel groupe s\'applique chaque pourcentage.', indice2: '$VPP = \\dfrac{VP}{VP + FP}$, avec $FP = (1 - Sp) \\times \\text{non-malades}$.',
      controle: 'La maladie étant rare, la valeur prédictive positive est nettement plus petite que la sensibilité.'
    });
  };
  const aucPaires = () => {
    const m = rnd(3, 5), n = rnd(4, 5), tout = melange(Array.from({ length: 26 }, (_, i) => i + 10)), M = [], W = []; let i = 0;
    while (M.length < m) M.push(tout[i++] + 6); while (W.length < n && i < 26) { if (!M.includes(tout[i])) W.push(tout[i]); i++; }
    const c = M.reduce((s, x) => s + W.filter((y) => x > y).length, 0), v = c / (m * n);
    if (v < 0.6 || v > 0.96 || !clair(v, 2)) return aucPaires();
    const l = (t) => t.map((x) => `$${x}$`).join(', ');
    return ex('Aire sous la courbe ROC par les paires', 'Interpréter l\'aire sous la courbe ROC', `Un marqueur est plus élevé, en général, chez les malades.\n\n• Malades : ${l(M)}.\n\n• Non-malades : ${l(W)}.\n\nL'aire sous la courbe ROC est égale à la proportion de paires (un malade, un non-malade) où le malade a la valeur la plus élevée.\n\n**Calcule cette aire.**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      `Combien de paires peut-on former avec $${m}$ malades et $${n}$ non-malades ?`, 'Pour chaque malade, compte les non-malades qui ont une valeur plus petite.',
      `Il y a $${m} \\times ${n} = ${m * n}$ paires.\n\n${M.map((x) => `• Malade à $${x}$ : au-dessus de $${W.filter((y) => x > y).length}$ non-malade${W.filter((y) => x > y).length > 1 ? 's' : ''}.`).join('\n\n')}\n\nAu total, $${c}$ paires bien rangées : aire $= \\dfrac{${c}}{${m * n}} ${eg(v, 2)}$.\n\nUne aire de $0{,}5$ correspondrait au hasard, une aire de $1$ à une séparation parfaite.`);
  };
  const meilleurRV = () => {
    let l; do l = [0, 1, 2].map(() => [pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95]), pick([0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.96, 0.98])]); while (new Set(l.map((x) => x[0])).size < 3 || new Set(l.map((x) => x[1])).size < 3 || Math.max(...l.map((x) => x[0])) === l.reduce((a, b) => (a[0] / (1 - a[1]) > b[0] / (1 - b[1]) ? a : b))[0] || l.some((x) => !clair(x[0] / (1 - x[1]), 1)));
    const R = l.map(([a, b]) => arr(a / (1 - b), 1)), k = R.indexOf(Math.max(...R));
    if (R.filter((x) => x === R[k]).length > 1) return meilleurRV();
    return ex('Quel test confirme le mieux ?', 'Comparer des tests', `Pour **confirmer** un diagnostic, on veut un résultat positif aussi convaincant que possible.\n\n| Test | 1 | 2 | 3 |\n| --- | --- | --- | --- |\n| $Se$ | ${l.map((x) => `$${nb(x[0])}$`).join(' | ')} |\n| $Sp$ | ${l.map((x) => `$${nb(x[1])}$`).join(' | ')} |\n\n**Donne le rapport de vraisemblance positif du test à choisir.**${calc(1)}`, R[k],
      'Un résultat positif est convaincant s\'il est rare chez les non-malades.', '$RV^{+} = \\dfrac{Se}{1 - Sp}$ : compare les trois tests.',
      `${l.map(([a, b], i) => `• Test $${i + 1}$ : $\\dfrac{${nb(a)}}{${nb(arr(1 - b, 2))}} ${eg(a / (1 - b), 1)}$.`).join('\n\n')}\n\nLe test $${k + 1}$ est le plus convaincant : $RV^{+} ${eg(l[k][0] / (1 - l[k][1]), 1)}$.\n\nCe n'est pas le plus sensible : pour confirmer, c'est surtout la spécificité qui compte.`);
  };
  const ordreRV = () => {
    const neg = Math.random() < 0.5, t = neg ? 'T^{-}' : 'T^{+}', s = neg ? '-' : '+', a = neg ? '(1 - Se)' : 'Se', b = neg ? 'Sp' : '(1 - Sp)';
    return G._orderQuestion({
      titre: 'Démontrer la mise à jour de la cote', competence: 'Ordonner une démonstration', sujet: `On note $p$ la probabilité de la maladie avant le test. On veut démontrer que, après un résultat ${neg ? 'négatif' : 'positif'}, la cote de la maladie est multipliée par $RV^{${s}}$.`,
      etapes: [`Après le résultat, la cote de la maladie est $\\dfrac{P(M \\mid ${t})}{P(\\bar{M} \\mid ${t})}$.`, `Les deux probabilités ont le même dénominateur $P(${t})$, qui se simplifie : la cote vaut $\\dfrac{P(M \\cap ${t})}{P(\\bar{M} \\cap ${t})}$.`, `On calcule ces deux intersections sur l'arbre : la cote vaut $\\dfrac{${a} \\times p}{${b} \\times (1 - p)}$.`, `On sépare en deux facteurs : $\\dfrac{${a.replace(/[()]/g, '')}}{${b.replace(/[()]/g, '')}} \\times \\dfrac{p}{1 - p}$.`, `On reconnaît $RV^{${s}}$ et la cote avant le test, ce qui termine la démonstration.`],
      retenir: 'Le résultat du test et la situation de départ interviennent dans deux facteurs séparés.', indice: 'On écrit d\'abord la définition de la cote après le test.'
    });
  };
  const jugerRoc = () => {
    const p = troisPoints(), J = p.map((x) => arr(x[2] - x[1], 2)), i = rnd(0, 2), [n, x, y] = p[i], k = J.indexOf(Math.max(...J));
    if (J.filter((z) => z === J[k]).length > 1 || !clair(y / x, 1)) return jugerRoc();
    return juger('Courbe ROC : juger des affirmations', 'Interpréter une courbe ROC', `Un dosage est élevé chez les malades : le test est positif **au-dessus** du seuil. Chaque point de la courbe correspond à un seuil.${roc(p)}`,
      () => [
        P('Le seuil du point C est plus bas que celui du point A.', true, 'Abaisser le seuil augmente à la fois les vrais et les faux positifs : on se déplace vers la droite et vers le haut.'),
        P('En passant de A à C, on gagne en sensibilité et en spécificité.', false, 'On gagne en sensibilité (ordonnée), mais $1 - Sp$ augmente : on perd en spécificité.'),
        C((z) => `Au point ${n}, le rapport de vraisemblance positif est d'environ $${z}$.`, arr(y / x, 1), [arr(y / (1 - x), 1), arr((1 - y) / x, 1)], `$\\dfrac{Se}{1 - Sp} = \\dfrac{${nb(y)}}{${nb(x)}} ${eg(y / x, 1)}$ : c'est l'ordonnée divisée par l'abscisse.`),
        Ct((z) => `L'indice de Youden est maximal au point ${z}.`, p[k][0], p.map((z) => z[0]).filter((z) => z !== p[k][0]), `$J = Se - (1 - Sp)$ : ${p.map((z, j) => `${z[0]}, $${nb(J[j])}$`).join(' ; ')}. C'est la hauteur au-dessus de la diagonale.`),
        C((z) => `Au point ${n}, le test manque $${z}$ % des malades.`, arr(100 * (1 - y)), [arr(100 * x), arr(100 * y)], `Proportion de faux négatifs parmi les malades : $1 - ${nb(y)} = ${nb(arr(1 - y, 2))}$.`),
        P('Un test dont la courbe serait la diagonale ne vaudrait pas mieux que le hasard.', true, 'Sur la diagonale, un malade et un non-malade ont la même probabilité d\'être positifs.'),
        P('Une aire sous la courbe de $0{,}8$ signifie que $80$ % des patients sont bien classés.', false, 'C\'est la probabilité qu\'un malade tiré au sort ait une valeur plus élevée qu\'un non-malade tiré au sort.')
      ], 'Rappelle-toi ce que mesure chaque axe.', 'Abscisse : faux positifs parmi les non-malades. Ordonnée : vrais positifs parmi les malades.');
  };
  const prevPourVPP = () => {
    let Se, Sp, V, p; do { Se = pick([0.8, 0.85, 0.9, 0.95]); Sp = pick([0.8, 0.9, 0.95, 0.96, 0.98]); V = pick([0.5, 0.6, 0.75, 0.8, 0.9]); p = V * (1 - Sp) / (Se * (1 - V) + V * (1 - Sp)); } while (!clair(100 * p, 1));
    const cote = V / (1 - V), RV = Se / (1 - Sp);
    return ex('Prévalence nécessaire', 'Résoudre un problème inverse', `Un test a une sensibilité de $${nb(100 * Se)}$ % et une spécificité de $${nb(arr(100 * Sp, 2))}$ %.\n\n**À partir de quelle prévalence, en pourcentage, sa valeur prédictive positive atteint-elle $${nb(100 * V)}$ % ?**${calc(1)}`, arr(100 * p, 1),
      'Tu connais la situation après le test : remonte à la situation avant le test.', 'Cote après $= RV^{+} \\times$ cote avant.',
      `Cote voulue après le test : $\\dfrac{${nb(V)}}{${nb(arr(1 - V, 2))}} = ${nb(arr(cote, 4))}$.\n\n$RV^{+} = \\dfrac{${nb(Se)}}{${nb(arr(1 - Sp, 2))}} ${eg(RV, 2)}$.\n\nCote avant : $\\dfrac{${nb(arr(cote, 4))}}{RV^{+}} = \\dfrac{${nb(arr(cote, 4))} \\times ${nb(arr(1 - Sp, 2))}}{${nb(Se)}} ${eg(cote / RV, 4)}$.\n\nPrévalence : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(p, 3)}$, soit $${nb(arr(100 * p, 1))}$ %.\n\nEn dessous, il vaut mieux sélectionner les patients avant de faire le test, par exemple sur les symptômes.`);
  };
  const deuxRV = () => {
    let p, a, b, c, v; do { p = pick([0.1, 0.2, 0.25, 0.3, 0.4]); a = pick([2, 3, 4, 5, 6, 8]); b = pick([0.1, 0.2, 0.25, 0.5, 2, 3, 4, 5]); c = p / (1 - p) * a * b; v = c / (1 + c); } while (a === b || !clair(v, 2));
    return ex('Deux résultats à la suite', 'Enchaîner deux mises à jour', `Avant tout examen, la probabilité d'${pick(['une embolie pulmonaire', 'une appendicite', 'une angine à streptocoque'])} est estimée à $${nb(p)}$. Un premier examen est positif ($RV^{+} = ${a}$). Un second examen, indépendant du premier chez les malades comme chez les non-malades, est ${b < 1 ? `négatif ($RV^{-} = ${nb(b)}$)` : `positif ($RV^{+} = ${b}$)`}.\n\n**Quelle est la probabilité de la maladie après les deux examens ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Travaille avec la cote, puis reviens à la probabilité à la fin.', 'Chaque résultat multiplie la cote par son rapport de vraisemblance.',
      `Cote de départ : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(p / (1 - p), 4)}$.\n\nAprès les deux examens : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} \\times ${a} \\times ${nb(b)} ${eg(c, 4)}$.\n\nProbabilité : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(v, 2)}$.\n\n${b < 1 ? 'Le second résultat, négatif, fait baisser la probabilité.' : 'Deux résultats positifs renforcent la probabilité.'} Le calcul n'est valable que si les deux examens ne se trompent pas pour la même raison.`);
  };
  const coutSeuil = () => {
    let N, M, c, l, K; do { N = 1000; M = pick([50, 100, 200, 300]); c = pick([5, 10, 20, 50]); l = [[95, rnd(12, 14) * 5], [rnd(16, 18) * 5, rnd(15, 17) * 5], [rnd(12, 15) * 5, 95]]; K = l.map(([a, b]) => M * (100 - a) / 100 * c + (N - M) * (100 - b) / 100); } while (l[1][0] <= l[2][0] || l[1][1] <= l[0][1] || new Set(K).size < 3 || K.some((x) => x !== G.roundNum(x, 4)));
    const k = K.indexOf(Math.min(...K));
    return ex('Choisir un seuil selon la gravité des erreurs', 'Peser deux types d\'erreurs', `Sur $1\\,000$ patients, $${M}$ sont malades. On attribue $${c}$ points de gravité à chaque malade manqué et $1$ point à chaque fausse alerte. Trois seuils sont possibles.\n\n| Seuil | bas | moyen | haut |\n| --- | --- | --- | --- |\n| $Se$ (%) | ${l.map((x) => `$${x[0]}$`).join(' | ')} |\n| $Sp$ (%) | ${l.map((x) => `$${x[1]}$`).join(' | ')} |\n\n**Quel est le plus petit total de points que l'on puisse attendre ?**`, K[k],
      'Pour chaque seuil, calcule le nombre de faux négatifs et de faux positifs.', `Total $= ${c} \\times FN + FP$, avec $FN = ${M}(1 - Se)$ et $FP = ${N - M}(1 - Sp)$.`,
      `${l.map(([a, b], i) => { const fn = M * (100 - a) / 100, fp = (N - M) * (100 - b) / 100; return `• Seuil ${['bas', 'moyen', 'haut'][i]} : $${nb(fn)}$ malades manqués et $${nb(fp)}$ fausses alertes, soit $${c} \\times ${nb(fn)} + ${nb(fp)} = ${nb(K[i])}$ points.`; }).join('\n\n')}\n\nLe seuil ${['bas', 'moyen', 'haut'][k]} donne le plus petit total : $${nb(K[k])}$ points.\n\nLe bon seuil dépend donc de la prévalence et de la gravité attribuée à chaque erreur, pas seulement de la courbe ROC.`);
  };

  // ===================================================================== pass-04 : lois discrètes, binomiale et de Poisson
  const poi = (l, k) => { let x = Math.exp(-l); for (let i = 1; i <= k; i++) x *= l / i; return x; };
  const CP = ['appels reçus par le SAMU', 'admissions aux urgences', 'demandes d\'analyses urgentes', 'arrivées d\'ambulances'];
  const autreDuree = () => {
    let l, d, e, v; const [u, U] = pick([['minutes', 60], ['heures', 24]]); do { l = rnd(2, 30); d = pick(U === 60 ? [10, 15, 20, 30, 45, 90, 120] : [2, 4, 6, 8, 12, 36, 48]); v = l * d / U; } while (arr(v, 2) !== G.roundNum(v, 8));
    e = U === 60 ? 'par heure' : 'par jour';
    return ex('Paramètre pour une autre durée', 'Adapter le paramètre d\'une loi de Poisson', `Le nombre d'événements (${pick(CP)}) suit une loi de Poisson, avec en moyenne $${l}$ événements ${e}, à un rythme constant.\n\n**Quel est le paramètre de la loi suivie par le nombre d'événements en $${d}$ ${u} ?**`, v,
      'Convertis d\'abord la durée dans l\'unité du rythme.', 'Le paramètre est proportionnel à la durée d\'observation.',
      `$${d}$ ${u} représentent $\\dfrac{${d}}{${U}}$ de ${U === 60 ? 'l\'heure' : 'la journée'}.\n\n$\\lambda = ${l} \\times \\dfrac{${d}}{${U}} = ${nb(v)}$.\n\nC'est aussi le nombre moyen d'événements attendus pendant cette durée. Il n'a pas à être entier.`);
  };
  const ecartBin = () => {
    const [n, p] = pick([[100, 0.5], [100, 0.1], [100, 0.2], [400, 0.5], [400, 0.1], [400, 0.2], [900, 0.1], [225, 0.2], [225, 0.36], [25, 0.2], [25, 0.36], [75, 0.25], [48, 0.25], [300, 0.25], [150, 0.4], [600, 0.4], [96, 0.4], [54, 1 / 3], [84, 0.3], [100, 0.9], [100, 0.8], [64, 0.5], [36, 0.5]]), v = n * p * (1 - p), sg = Math.sqrt(v), P0 = p === 1 / 3 ? '\\dfrac{1}{3}' : nb(p), Q0 = p === 1 / 3 ? '\\dfrac{2}{3}' : nb(arr(1 - p, 4));
    if (arr(sg, 2) !== G.roundNum(sg, 7)) return ecartBin();
    return ex('Écart type d\'une loi binomiale', 'Calculer un écart type', `Chacun des $${n}$ patients d'un groupe présente un effet indésirable avec la probabilité $${P0}$, indépendamment des autres. $X$ est le nombre de patients concernés.\n\n**Quel est l'écart type de $X$ ?**`, sg,
      'Commence par la variance.', '$V(X) = np(1 - p)$, puis $\\sigma = \\sqrt{V(X)}$.',
      `$V(X) = ${n} \\times ${P0} \\times ${Q0} = ${nb(arr(v, 6))}$.\n\n$\\sigma(X) = \\sqrt{${nb(arr(v, 6))}} = ${nb(arr(sg, 6))}$ patients.\n\nL'écart type est dans la même unité que $X$ ; il indique la fluctuation habituelle autour de la moyenne $${nb(arr(n * p, 6))}$.`);
  };
  const varCombi = () => {
    const a = pick([1, 1, 2, 3]), b = pick([1, 2, 3]), m = Math.random() < 0.6, x = rnd(1, 9), y = rnd(1, 9), k = (c) => (c === 1 ? '' : c), v = a * a * x + b * b * y, z = `${k(a)}X ${m ? '-' : '+'} ${k(b)}Y`;
    const ca = (c, w) => (c === 1 ? `${w}` : `${c}^{2} \\times ${w}`);
    return ex('Variance d\'une combinaison', 'Appliquer les règles sur les variances', `Deux mesures $X$ et $Y$ sont **indépendantes**, avec $V(X) = ${x}$ et $V(Y) = ${y}$.\n\n**Calcule $V(${z})$.**`, v,
      'Un coefficient devant une variable agit sur la variance par son carré.', `$V(aX + bY) = a^{2}V(X) + b^{2}V(Y)$ quand $X$ et $Y$ sont indépendantes, quel que soit le signe de $b$.`,
      `$V(${z}) = ${ca(a, 'V(X)')} + ${ca(b, 'V(Y)')} = ${ca(a, x)} + ${ca(b, y)} = ${v}$.\n\n${m ? 'Soustraire deux mesures incertaines additionne leurs variances : une variance ne se retranche jamais ici.' : 'Les variances s\'additionnent parce que les variables sont indépendantes.'}`);
  };
  const espTableau = () => {
    const n = rnd(3, 4), x = Array.from({ length: n + 1 }, (_, i) => i), c = x.map(() => rnd(1, 9)), s = c.reduce((a, b) => a + b, 0), p = c.map((y) => Math.round(y / s * 20) / 20), d = arr(1 - p.reduce((a, b) => a + b, 0), 2); p[0] = arr(p[0] + d, 2);
    if (p.some((y) => y <= 0)) return espTableau();
    const j = rnd(1, n), E = arr(x.reduce((a, y, i) => a + y * p[i], 0), 4), E2 = x.reduce((a, y, i) => a + y * y * p[i], 0), V = arr(E2 - E * E, 6), va = Math.random() < 0.5, [o, w] = pick([['le nombre de crises de migraine par semaine', 'crises'], ['le nombre de réveils nocturnes', 'réveils'], ['le nombre de prises oubliées par semaine', 'oublis']]);
    const T0 = tableau(x, '$k$', p.map((y, i) => (i === j ? 'q' : nb(y))), '$P(X = k)$'), sm = (f) => x.filter((y) => y > 0).map((y) => f(y, p[y])).join(' + ');
    const deb = `$q = 1 - (${p.filter((y, i) => i !== j).map(nb).join(' + ')}) = ${nb(p[j])}$.\n\n$E(X) = ${sm((y, z) => `${y} \\times ${nb(z)}`)} = ${nb(E)}$ (le terme $k = 0$ ne compte pas).`;
    if (va) return ex('Loi donnée par un tableau : variance', 'Calculer une variance', `$X$ est ${o} d'un patient. Sa loi est donnée par le tableau, où $q$ est à déterminer.\n\n${T0}\n\n**Calcule la variance de $X$.**\n\n*Calculatrice utile. Donner la valeur exacte.*`, V, 'Trouve d\'abord $q$, puis l\'espérance.', 'La somme des probabilités vaut $1$. Ensuite, $V(X) = E(X^{2}) - E(X)^{2}$.',
      `${deb}\n\n$E(X^{2}) = ${sm((y, z) => `${y}^{2} \\times ${nb(z)}`.replace('1^{2} \\times ', '1 \\times '))} = ${nb(arr(E2, 4))}$.\n\n$V(X) = ${nb(arr(E2, 4))} - ${nb(E)}^{2} = ${nb(V)}$.\n\nAttention : $E(X^{2})$ n'est pas égale à $E(X)^{2}$.`);
    return ex('Loi donnée par un tableau : espérance', 'Calculer une espérance', `$X$ est ${o} d'un patient. Sa loi est donnée par le tableau, où $q$ est à déterminer.\n\n${T0}\n\n**Calcule l'espérance de $X$.**`, E, 'Trouve d\'abord $q$.', 'La somme des probabilités vaut $1$, et $E(X) = \\sum k\\,P(X = k)$.', `${deb}\n\nSur un grand nombre de patients, on attend en moyenne $${nb(E)}$ ${w} par patient.`);
  };
  const jugerBin = () => {
    let n, p, q0; do { n = pick([4, 5, 6, 8, 10]); p = pick([0.1, 0.2, 0.3, 0.4]); q0 = (1 - p) ** n; } while (!clair(q0, 2) || !clair(1 - q0, 2) || !clair(bin(n, p, 1), 2) || !clair(bin(n, p, 2), 2));
    const q = arr(1 - p, 2), k = 2;
    return juger('Loi binomiale : juger des affirmations', 'Exploiter une loi binomiale', `Un traitement provoque des nausées chez $${nb(100 * p)}$ % des patients. On l'administre à $${n}$ patients, indépendants les uns des autres. $X$ est le nombre de patients qui ont des nausées. Les valeurs approchées sont données au centième. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = 0) \\approx ${y}$`, arr(q0, 2), [arr(p ** n, 2), arr(1 - n * p, 2)].filter((y) => y > 0), `$${nb(q)}^{${n}} \\approx ${nb(arr(q0, 2))}$ : aucun des $${n}$ patients n'a de nausées.`),
        C((y) => `La probabilité qu'au moins un patient ait des nausées est d'environ $${y}$.`, arr(1 - q0, 2), [arr(Math.min(n * p, 1), 2), p], `$1 - ${nb(q)}^{${n}} \\approx ${nb(arr(1 - q0, 2))}$. Additionner $${n}$ fois $${nb(p)}$ compterait plusieurs fois les mêmes cas.`),
        C((y) => `$P(X = ${k}) \\approx ${y}$`, arr(bin(n, p, k), 2), [arr(p * p, 2), arr(p ** k * q ** (n - k), 2)].filter((y) => y > 0), `$\\dbinom{${n}}{${k}} \\times ${nb(p)}^{${k}} \\times ${nb(q)}^{${n - k}} \\approx ${nb(arr(bin(n, p, k), 2))}$.`),
        C((y) => `$E(X) = ${y}$`, arr(n * p, 4), [arr(n * p * q, 4), Math.round(n * p) + 1], `$np = ${n} \\times ${nb(p)} = ${nb(arr(n * p, 4))}$.`),
        C((y) => `$V(X) = ${y}$`, arr(n * p * q, 4), [arr(n * p, 4), arr(p * q, 4)], `$np(1 - p) = ${n} \\times ${nb(p)} \\times ${nb(q)} = ${nb(arr(n * p * q, 4))}$.`),
        P('Si les patients étaient tous de la même famille, le modèle binomial resterait valable à coup sûr.', false, 'Des patients apparentés peuvent réagir de façon semblable : l\'indépendance ne serait plus assurée.')
      ], 'Repère $n$, $p$ et ce qu\'est un succès ; un succès n\'est pas forcément une bonne nouvelle.', '$P(X = k) = \\dbinom{n}{k}p^{k}(1 - p)^{n - k}$, $E(X) = np$, $V(X) = np(1 - p)$.');
  };
  /** Diagramme en bâtons d'une loi (probabilités au centième) */
  const batonsLoi = (p) => {
    const ym = Math.ceil((Math.max(...p) + 0.02) * 20) / 20, py = ym > 0.3 ? 0.1 : 0.05, w = 440, h = 270, X = (k) => 70 + k * 350 / (p.length - 1 || 1), Y = (y) => 225 - y / ym * 185; let b = '';
    for (let y = 0; y <= ym + 1e-9; y += py) b += L(45, Y(y), 430, Y(y), { c: SOFT, w: 0.5 }) + T(40, Y(y) + 4.5, dec(y), { c: SOFT, a: 'end' });
    p.forEach((y, k) => { b += L(X(k), Y(0), X(k), Y(y), { c: BLEU, w: 9 }) + T(X(k), Y(y) - 6, dec(y), { s: 12 }) + T(X(k), 243, String(k)); });
    return svg(w, h, `Diagramme en bâtons de la loi de X. ${p.map((y, k) => `P(X = ${k}) = ${dec(y)}`).join(' ; ')}.`, b + L(45, 225, 430, 225) + T(430, 262, 'k', { a: 'end' }));
  };
  const lireLoi = () => {
    let p; do { const n = rnd(5, 6), c = Array.from({ length: n + 1 }, (_, i) => bin(n, rnd(25, 55) / 100, i)), s = c.reduce((a, b) => a + b, 0); p = c.map((x) => Math.max(0.01, arr(x / s, 2))); p[2] = arr(p[2] + 1 - p.reduce((a, b) => a + b, 0), 2); } while (p[2] < 0.1);
    const n = p.length - 1, som = (a, b) => p.slice(a, b + 1).map(nb).join(' + '), k = rnd(1, n - 2), l = rnd(k + 1, n - 1), [d, a, b] = pick([[`P(X \\geq ${k + 1})`, k + 1, n], [`P(X > ${k})`, k + 1, n], [`P(X < ${k + 1})`, 0, k], [`P(X \\leq ${k})`, 0, k], [`P(${k} \\leq X \\leq ${l})`, k, l], [`P(${k} < X \\leq ${l})`, k + 1, l]]);
    const v = arr(p.slice(a, b + 1).reduce((x, y) => x + y, 0), 2);
    return ex('Lire une loi sur un diagramme en bâtons', 'Calculer une probabilité cumulée', `$X$ est le nombre de lits libres un matin donné dans un service.${batonsLoi(p)}**Calcule $${d}$.**`, v,
      'Repère les valeurs de $k$ concernées : la borne est-elle comprise ?', '« $\\geq$ » et « $\\leq$ » comprennent la borne ; « $<$ » et « $>$ » l\'excluent.',
      `Valeurs concernées : ${a === b ? `$${a}$ seulement` : `de $${a}$ à $${b}$`}.\n\n$${d} = ${som(a, b)}${a === b ? '' : ` = ${nb(v)}`}$.\n\nPour une variable à valeurs entières, oublier ou ajouter une borne change le résultat.`);
  };
  const poissonAuMoins = () => {
    let l, d, m, v; do { l = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]); d = rnd(2, 5); m = arr(l * d, 4); v = 1 - Math.exp(-m); } while (!clair(v, 2) || v > 0.985);
    return ex('Au moins un événement, sur une autre durée', 'Combiner changement de durée et événement contraire', `Dans un hôpital, on enregistre en moyenne $${nb(l)}$ infections graves par semaine. Le nombre de cas suit une loi de Poisson.\n\n**Quelle est la probabilité d'observer au moins un cas en $${d}$ semaines ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      `Quel est le nombre moyen de cas en $${d}$ semaines ?`, 'Passe par le contraire : $P(X \\geq 1) = 1 - P(X = 0) = 1 - e^{-\\lambda}$.',
      `En $${d}$ semaines : $\\lambda = ${d} \\times ${nb(l)} = ${nb(m)}$.\n\n$P(X = 0) = e^{-${nb(m)}} \\approx ${nb(arr(Math.exp(-m), 3))}$.\n\n$P(X \\geq 1) \\approx 1 - ${nb(arr(Math.exp(-m), 3))}$, soit environ $${nb(arr(v, 2))}$.\n\nUne série sans aucun cas n'est donc pas une preuve que le risque a disparu.`);
  };
  const jugerPoisson = () => {
    let l, a, b; do { l = pick([1, 2, 3, 4]); a = Math.exp(-l); b = a * l; } while (!clair(a, 3) || !clair(b, 3));
    const l2 = 2 * l, d3 = (x) => arr(x, 3);
    return juger('Loi de Poisson : juger des affirmations', 'Exploiter une loi de Poisson', `Un service reçoit en moyenne $${l}$ urgence${l > 1 ? 's' : ''} par heure. Le nombre $X$ d'urgences en une heure suit une loi de Poisson ; les urgences arrivent indépendamment, à un rythme constant. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = 0) \\approx ${y}$`, d3(a), [d3(1 / (l + 1)), d3(1 - a)], `$e^{-${l}} \\approx ${nb(d3(a))}$.`),
        C((y) => `$P(X \\leq 1) \\approx ${y}$`, arr(a + b, 2), [arr(b, 2), arr(1 - a, 2)].filter((y) => y !== arr(a + b, 2)), `$e^{-${l}} + ${l}\\,e^{-${l}} = ${l + 1}\\,e^{-${l}} \\approx ${nb(arr(a + b, 2))}$.`.replace('+ 1\\,e', '+ e')),
        C((y) => `L'écart type de $X$ est d'environ $${y}$.`, arr(Math.sqrt(l), 2), [l * l, l / 2, l === 1 ? 2 : l], `La variance vaut $${l}$, donc l'écart type vaut $\\sqrt{${l}} ${eg(Math.sqrt(l), 2)}$.`),
        C((y) => `Le nombre d'urgences en deux heures suit une loi de Poisson de paramètre $${y}$.`, l2, [l, l * l === l2 ? l + 3 : l * l], `Le paramètre est proportionnel à la durée : $2 \\times ${l} = ${l2}$.`),
        P('La probabilité de n\'avoir aucune urgence en deux heures est le carré de celle de n\'en avoir aucune en une heure.', true, `$e^{-${l2}} = \\left(e^{-${l}}\\right)^{2}$ : les deux heures sont indépendantes.`),
        P('Après une heure sans urgence, l\'heure suivante sera probablement plus chargée que d\'habitude.', false, 'Les arrivées sont indépendantes : l\'heure passée ne change rien à la loi de l\'heure suivante.'),
        P('$X$ ne peut pas dépasser $24$.', false, 'Une variable de Poisson n\'a pas de valeur maximale ; les grandes valeurs sont seulement très peu probables.')
      ].filter((x) => clair(a + b, 2) || !/leq 1/.test(x.t)), 'Le paramètre se lit directement dans l\'énoncé.', '$P(X = k) = e^{-\\lambda}\\dfrac{\\lambda^{k}}{k!}$ ; $E(X) = V(X) = \\lambda$.');
  };
  const choisirLoi = () => juger('Choisir une loi : juger des modélisations', 'Vérifier les hypothèses d\'un modèle', 'Un étudiant propose une loi pour modéliser plusieurs situations.',
    () => [
      P('Nombre de garçons parmi $6$ naissances sans jumeaux : loi binomiale de paramètres $6$ et $0{,}51$ environ.', true, 'Six épreuves indépendantes, deux issues, la même probabilité à chaque fois.'),
      P('Nombre d\'appels reçus par un centre antipoison entre $14$ h et $15$ h, à rythme constant : loi de Poisson.', true, 'On compte des événements indépendants sur une durée, sans nombre maximal d\'essais.'),
      P('Nombre de désintégrations détectées en une seconde dans un échantillon de longue demi-vie : loi de Poisson.', true, 'Les noyaux sont très nombreux et chacun a une très faible probabilité de se désintégrer.'),
      P('Nombre de patients guéris parmi $40$ patients tirés au sort et indépendants, tous traités de la même façon : loi binomiale.', true, 'Le nombre d\'essais est fixé, et chaque patient a la même probabilité de guérir.'),
      P('Nombre de mutations dans un long brin d\'ADN, chaque base ayant une très faible probabilité de muter indépendamment : loi de Poisson en bonne approximation.', true, '$n$ est très grand, $p$ très petit et $np$ modéré.'),
      P('Nombre de malades parmi les $4$ membres d\'une famille, pour une grippe très contagieuse : loi binomiale.', false, 'Les membres d\'une famille se contaminent : les épreuves ne sont pas indépendantes.'),
      P('Nombre de femmes parmi $5$ dossiers tirés sans remise dans une pile de $12$ : loi binomiale.', false, 'Sans remise dans une petite pile, la probabilité change à chaque tirage.'),
      P('Nombre d\'examens à faire jusqu\'au premier résultat positif : loi binomiale.', false, 'Le nombre d\'épreuves n\'est pas fixé à l\'avance.'),
      P('Nombre de patients présentant un effet indésirable parmi $20$, avec une probabilité de $0{,}4$ : loi de Poisson de paramètre $8$ en bonne approximation.', false, 'L\'effet n\'est pas rare : la variance binomiale est $4{,}8$, loin de $8$.'),
      P('Nombre d\'admissions par heure aux urgences sur toute une journée, nuit comprise : même loi de Poisson à chaque heure.', false, 'Le rythme change entre le jour et la nuit : le paramètre n\'est pas constant.'),
      P('Concentration de fer dans le sang d\'un patient : loi binomiale.', false, 'C\'est une grandeur continue, pas un nombre de succès.')
    ], 'Pour chaque cas : le nombre d\'essais est-il fixé ? Les essais sont-ils indépendants ? La probabilité est-elle la même ?', 'Binomiale : $n$ essais identiques et indépendants. Poisson : événements rares et indépendants, à rythme constant.');
  const chaineSigma = () => {
    const [x, y] = pick([[3, 4], [5, 12], [8, 6], [6, 8], [9, 12], [12, 5], [8, 15], [4, 3], [1.5, 2], [2.4, 1.8]]), S = Math.sqrt(x * x + y * y), a = nb(x), b = nb(y);
    return travail({
      sujet: 'écart type d\'une somme', corriger: Math.random() < 0.5 && '**Quel est le bon écart type du total ?**',
      intro: `La durée d'une opération se décompose en deux phases indépendantes, d'écarts types $${a}$ min et $${b}$ min. On cherche l'écart type de la durée totale.`,
      etapes: [
        { juste: () => arr(x * x, 4), faux: () => arr(2 * x, 4), dire: (v, f) => (f ? `variance de la première phase : $2 \\times ${a} = ${nb(v[0])}$` : `variance de la première phase : $${a}^{2} = ${nb(v[0])}$`), pourquoi: 'La variance est le **carré** de l\'écart type, pas son double.' },
        { juste: () => arr(y * y, 4), dire: (v) => `variance de la seconde phase : $${b}^{2} = ${nb(v[1])}$` },
        { juste: (v) => arr(v[0] + v[1], 4), faux: (v) => arr((v[0] + v[1]) / 2, 4), dire: (v, f) => (f ? `variance du total : $(${nb(v[0])} + ${nb(v[1])}) \\div 2 = ${nb(v[2])}$` : `variance du total : $${nb(v[0])} + ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: 'Pour deux variables indépendantes, les variances **s\'additionnent** : on n\'en fait pas la moyenne.' },
        { juste: (v) => arr(Math.sqrt(v[2]), 2), faux: (v) => v[2], dire: (v, f) => (f ? `écart type du total : $${nb(v[3])}$` : `écart type du total : $\\sqrt{${nb(v[2])}} ${eg(Math.sqrt(v[2]), 2)}$`), pourquoi: 'Ce nombre est une variance, en minutes au carré. Il reste à prendre la racine carrée.' }
      ],
      indice: 'Vérifie à chaque ligne s\'il s\'agit d\'une variance ou d\'un écart type.', indice2: '$V(X + Y) = V(X) + V(Y)$ pour des variables indépendantes ; $\\sigma = \\sqrt{V}$.',
      controle: `L'écart type du total, $${nb(S)}$ min, est plus petit que la somme $${nb(arr(x + y, 4))}$ min : les écarts se compensent en partie.`
    });
  };
  const suivant = () => {
    let l, k, a, v; do { l = pick([1.5, 2, 2.5, 3, 4, 5, 6]); k = rnd(1, 5); a = arr(poi(l, k), 4); v = a * l / (k + 1); } while (!clair(v, 3) || arr(v, 3) !== arr(poi(l, k + 1), 3) || v < 0.02);
    return ex('D\'une probabilité de Poisson à la suivante', 'Exploiter la formule de la loi de Poisson', `$X$ suit une loi de Poisson de paramètre $${nb(l)}$. On a déjà calculé $P(X = ${k}) \\approx ${nb(a)}$.\n\n**Déduis-en $P(X = ${k + 1})$ avec une seule multiplication et une seule division.**${calc(3)}`, arr(v, 3),
      `Écris les deux formules et forme le quotient $\\dfrac{P(X = ${k + 1})}{P(X = ${k})}$.`, `$${k + 1}! = ${k + 1} \\times ${k}!$ et $\\lambda^{${k + 1}} = \\lambda \\times \\lambda^{${k}}$ : le quotient vaut $\\dfrac{\\lambda}{${k + 1}}$.`,
      `$\\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \\dfrac{\\lambda}{${k + 1}} = \\dfrac{${nb(l)}}{${k + 1}}$.\n\n$P(X = ${k + 1}) \\approx ${nb(a)} \\times ${nb(l)} \\div ${k + 1} \\approx ${nb(arr(v, 3))}$.\n\nLes probabilités augmentent tant que $k + 1 < \\lambda$, puis diminuent : la loi est concentrée autour de $\\lambda$.`);
  };
  const jugerApprox = () => {
    const [n, p] = pick([[200, 0.01], [500, 0.002], [1000, 0.003], [400, 0.005], [150, 0.02], [250, 0.01], [100, 0.03]]), l = arr(n * p, 4), a = Math.exp(-l), v2 = arr(n * p * (1 - p), 4), t = 1 - a - l * a;
    if (!clair(a, 3) || !clair(1 - a, 2) || !clair(t, 2)) return jugerApprox();
    return juger('Approcher une loi : juger des affirmations', 'Justifier une approximation', `Un effet indésirable touche un patient traité avec la probabilité $${nb(p)}$. On traite $${nb(n)}$ patients, indépendants les uns des autres. $X$ est le nombre de patients touchés. Calculatrice utile.`,
      () => [
        P('La loi exacte de $X$ est une loi binomiale.', true, `$${nb(n)}$ épreuves indépendantes, de même probabilité $${nb(p)}$.`),
        C((y) => `$X$ peut être approchée par une loi de Poisson de paramètre $${y}$.`, l, [p, v2 === l ? 1 : arr(l * 10, 4)], `$n$ est grand et $p$ petit : on garde la même moyenne, $np = ${nb(l)}$.`),
        C((y) => `Avec l'approximation, $P(X = 0) \\approx ${y}$.`, arr(a, 3), [arr(l * a, 3) === arr(a, 3) ? arr(1 - a, 3) : arr(l * a, 3), arr(1 - a, 3)], `$e^{-${nb(l)}} \\approx ${nb(arr(a, 3))}$.`),
        C((y) => `Avec l'approximation, la probabilité d'au moins deux patients touchés est d'environ $${y}$.`, arr(t, 2), [arr(1 - a, 2), arr(l * l / 2 * a, 2)], `$1 - e^{-${nb(l)}} - ${l === 1 ? '' : `${nb(l)}\\,`}e^{-${nb(l)}} \\approx ${nb(arr(t, 2))}$.`),
        P('L\'approximation serait meilleure si l\'effet touchait un patient sur deux.', false, 'Elle demande un événement rare. Avec $p = 0{,}5$, la variance $np(1 - p)$ serait très différente de $np$.'),
        P(`La variance exacte de $X$ est légèrement inférieure à $${nb(l)}$.`, true, `$np(1 - p) = ${nb(l)} \\times ${nb(arr(1 - p, 4))} = ${nb(v2)}$.`),
        P(`Si l'on n'observe aucun effet sur $${nb(n)}$ patients, on peut affirmer que le traitement n'en provoque jamais.`, false, `Même avec ce risque, on n'observerait rien avec une probabilité d'environ $${nb(arr(a, 2))}$.`)
      ], 'Compare $n$ et $p$ : beaucoup d\'essais, événement rare ?', 'Si $n$ est grand et $p$ petit, $\\mathcal{B}(n ; p)$ est proche de $\\mathcal{P}(np)$.');
  };
  const lambdaP0 = () => {
    let p, l, v; do { p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]); l = -Math.log(p / 100); v = p / 100 * l; } while (!clair(v, 2) || !clair(l, 2));
    const a = Math.random() < 0.5;
    return ex(a ? 'Du nombre de jours sans admission à la moyenne' : 'Un seul événement, sans connaître la moyenne', 'Retrouver un paramètre', `Le nombre quotidien d'admissions pour ${pick(['traumatisme crânien', 'intoxication', 'brûlure grave'])} suit une loi de Poisson. Il n'y a aucune admission $${p}$ % des jours.\n\n**${a ? 'Quel est le nombre moyen d\'admissions par jour ?' : 'Quelle est la probabilité d\'avoir exactement une admission un jour donné ?'}**\n\n*Calculatrice utile. Arrondir au centième.*`, a ? arr(l, 2) : arr(v, 2),
      'Le pourcentage donné est la probabilité d\'une valeur particulière de $X$.', 'Résous $e^{-\\lambda} = P(X = 0)$ avec le logarithme népérien.',
      `$P(X = 0) = e^{-\\lambda} = ${nb(p / 100)}$, donc $\\lambda = -\\ln(${nb(p / 100)}) ${eg(l, 3)}$.\n\n${a ? `Le nombre moyen d'admissions par jour est d'environ $${nb(arr(l, 2))}$.` : `$P(X = 1) = \\lambda e^{-\\lambda} \\approx ${nb(arr(l, 3))} \\times ${nb(p / 100)}$, soit environ $${nb(arr(v, 2))}$.`}\n\nUne seule fréquence suffit pour connaître toute la loi, parce qu'elle n'a qu'un paramètre.`);
  };
  const deuxSources = () => {
    const a = rnd(1, 6), b = rnd(1, 6), n = rnd(2, 4), f = frac(a ** n, (a + b) ** n), k = Math.random() < 0.5, g = frac(n * a * b ** (n - 1), (a + b) ** n);
    if (a === b || pgcd(a, b) > 1) return deuxSources();
    return ex(k ? 'Origine d\'un appel parmi plusieurs' : 'Origine commune de plusieurs appels', 'Conditionner par un total', `Un centre reçoit, par heure, en moyenne $${a}$ appel${a > 1 ? 's' : ''} du secteur Nord et $${b}$ du secteur Sud. Les deux nombres suivent des lois de Poisson indépendantes. Il a reçu exactement $${n}$ appels en une heure.\n\n**Quelle est la probabilité que ${k ? 'l\'un d\'eux exactement vienne' : 'tous viennent'} du secteur Nord ?**${FI}`, k ? g.t : f.t,
      'Sachant qu\'un appel a eu lieu, quelle est la probabilité qu\'il vienne du Nord ?', `Chaque appel vient du Nord avec la probabilité $\\dfrac{${a}}{${a + b}}$, indépendamment des autres : une loi binomiale apparaît.`,
      `Le total suit une loi de Poisson de paramètre $${a} + ${b} = ${a + b}$.\n\nChaque appel vient du Nord avec la probabilité $\\dfrac{${a}}{${a + b}}$. Sachant qu'il y a $${n}$ appels, le nombre d'appels du Nord suit donc une loi binomiale de paramètres $${n}$ et $\\dfrac{${a}}{${a + b}}$.\n\n${k ? `$\\dbinom{${n}}{1} \\times \\dfrac{${a}}{${a + b}} \\times ${n === 2 ? `\\dfrac{${b}}{${a + b}}` : `\\left(\\dfrac{${b}}{${a + b}}\\right)^{${n - 1}}`} = ${g.l}$.` : `$\\left(\\dfrac{${a}}{${a + b}}\\right)^{${n}} = ${f.l}$.`}\n\nLe même raisonnement sert à attribuer des événements à deux sources, par exemple des désintégrations à deux isotopes.`, { placeholder: 'a/b' });
  };
  const ordreEsp = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'espérance d\'une loi de Poisson', competence: 'Ordonner une démonstration', sujet: '$X$ suit une loi de Poisson de paramètre $\\lambda$. On veut démontrer que $E(X) = \\lambda$.',
    etapes: ['Par définition, $E(X) = \\displaystyle\\sum_{k \\geq 0} k\\,e^{-\\lambda}\\dfrac{\\lambda^{k}}{k!}$, et le terme $k = 0$ est nul.', 'Pour $k \\geq 1$, on simplifie $\\dfrac{k}{k!} = \\dfrac{1}{(k-1)!}$ : $E(X) = e^{-\\lambda}\\displaystyle\\sum_{k \\geq 1} \\dfrac{\\lambda^{k}}{(k-1)!}$.', 'On met un facteur $\\lambda$ devant la somme et on pose $j = k - 1$ : $E(X) = \\lambda e^{-\\lambda}\\displaystyle\\sum_{j \\geq 0} \\dfrac{\\lambda^{j}}{j!}$.', 'La somme restante vaut $e^{\\lambda}$, donc $E(X) = \\lambda e^{-\\lambda} e^{\\lambda} = \\lambda$.'],
    retenir: 'La même méthode, appliquée à $k(k-1)$, donne $V(X) = \\lambda$.', indice: 'La simplification de la factorielle vient avant le changement d\'indice.'
  }) : G._orderQuestion({
    titre: 'Démontrer la variance d\'une loi binomiale', competence: 'Ordonner une démonstration', sujet: '$X$ compte les succès dans $n$ épreuves indépendantes de probabilité $p$. On veut démontrer que $V(X) = np(1 - p)$.',
    etapes: ['On écrit $X = X_1 + \\dots + X_n$, où $X_i$ vaut $1$ si l\'épreuve $i$ est un succès et $0$ sinon.', 'Pour une seule épreuve, $E(X_i) = p$ ; comme $X_i^{2} = X_i$, on a aussi $E(X_i^{2}) = p$.', 'On en déduit la variance d\'une épreuve : $V(X_i) = p - p^{2} = p(1 - p)$.', 'Les épreuves sont indépendantes : les $n$ variances s\'additionnent, d\'où $V(X) = np(1 - p)$.'],
    retenir: 'L\'espérance s\'additionne toujours ; la variance, seulement grâce à l\'indépendance.', indice: 'On décompose d\'abord $X$ en une somme.'
  }));

  // ===================================================================== pass-05 : variables continues, loi normale
  /** Fonction de répartition de la loi normale centrée réduite (développement en série) */
  const PH = (z) => { let u = z, s = z; for (let i = 1; i < 120; i++) { u *= z * z / (2 * i + 1); s += u; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
  const PH3 = (z) => arr(PH(z), 3);
  const tabPhi = (l) => { const z = [...new Set(l)].sort((a, b) => a - b); return `| $z$ | ${z.map((x) => `$${nb(x)}$`).join(' | ')} |\n|${' --- |'.repeat(z.length + 1)}\n| $\\Phi(z)$ | ${z.map((x) => `$${nb(PH3(x))}$`).join(' | ')} |`; };
  const NORM = [['pression systolique', 'mmHg', [118, 120, 124, 126, 130], [8, 10, 12, 15]], ['glycémie à jeun', 'mg/dL', [85, 88, 90, 92, 95], [5, 6, 8, 10]], ['taille de jeunes femmes', 'cm', [163, 164, 165], [5, 6]], ['masse à la naissance', 'g', [3200, 3300, 3400], [400, 450, 500]], ['concentration en hémoglobine', 'g/L', [134, 138, 142, 150], [8, 10, 12]], ['fréquence cardiaque au repos', 'battements par minute', [68, 70, 72], [6, 8, 10]]];
  /** Cloche graduée d'écart type en écart type ; zone [za ; zb] coloriée (en écarts types) */
  const cloche = (mu, sg, za, zb, infl) => {
    const w = 440, h = 215, X = (z) => 220 + z * 58, Y = (z) => 175 - 140 * Math.exp(-z * z / 2), ligne = (a, b) => { const p = []; for (let i = 0; i <= 60; i++) { const z = a + (b - a) * i / 60; p.push(`${R1(X(z))},${R1(Y(z))}`); } return p; };
    let b = ''; if (za !== undefined) b += `<polygon points="${R1(X(za))},175 ${ligne(za, zb).join(' ')} ${R1(X(zb))},175" fill="${BLEU}" fill-opacity="0.25"/>`;
    b += `<polyline points="${ligne(-3.5, 3.5).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.5"/>` + L(12, 175, 428, 175);
    for (let z = -3; z <= 3; z++) b += L(X(z), 171, X(z), 179) + T(X(z), 196, dec(mu + z * sg));
    if (infl) b += L(X(0), 175, X(0), Y(0), { c: SOFT, d: '4 4' }) + [-1, 1].map((z) => dot(X(z), Y(z), ROUGE) + L(X(z), 175, X(z), Y(z), { c: SOFT, d: '4 4' })).join('');
    const v = (z) => dec(mu + z * sg), zone = za === undefined ? '' : ` La zone coloriée est comprise entre ${za <= -3.5 ? 'le bord gauche' : v(za)} et ${zb >= 3.5 ? 'le bord droit' : v(zb)}.`;
    return svg(w, h, `Courbe en cloche symétrique autour de ${v(0)}, axe gradué : ${[-3, -2, -1, 0, 1, 2, 3].map(v).join(', ')}.${infl ? ` Points d'inflexion aux abscisses ${v(-1)} et ${v(1)}.` : ''}${zone}`, b);
  };
  const lireCloche = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S);
    if (Math.random() < 0.5) return ex('Lire les paramètres d\'une loi normale', 'Interpréter une notation', `Chez les sujets sains, la ${v} (en ${u}) suit la loi $\\mathcal{N}(${nb(m)} ; ${nb(s * s)})$, dont le second paramètre est la variance.\n\n**Donne le couple (moyenne ; écart type).**`, `(${m} ; ${s})`, 'Le premier nombre est la moyenne. Le second n\'est pas l\'écart type.', 'Écart type $= \\sqrt{\\text{variance}}$.', `Moyenne : $${nb(m)}$ ${u}.\n\nÉcart type : $\\sqrt{${nb(s * s)}} = ${s}$ ${u}.\n\nUtiliser la variance à la place de l'écart type en centrant et réduisant est une erreur fréquente : vérifie toujours la notation.`, { placeholder: '(moyenne ; écart type)' });
    return ex('Lire la moyenne et l\'écart type sur la cloche', 'Lire une courbe de densité', `La courbe représente la densité de la ${v} (en ${u}), qui suit une loi normale. Les deux points marqués sont ses points d'inflexion.${cloche(m, s, undefined, undefined, true)}**Donne le couple (moyenne ; écart type).**`, `(${m} ; ${s})`, 'La moyenne se lit au sommet de la courbe.', 'Les points d\'inflexion d\'une loi normale sont situés à $\\mu - \\sigma$ et $\\mu + \\sigma$.', `Sommet en $${nb(m)}$ : $\\mu = ${nb(m)}$ ${u}.\n\nPoints d'inflexion en $${nb(m - s)}$ et $${nb(m + s)}$ : $\\sigma = ${nb(m + s)} - ${nb(m)} = ${s}$ ${u}.\n\nPlus $\\sigma$ est grand, plus la cloche est large et basse.`, { placeholder: '(moyenne ; écart type)' });
  };
  const uniforme = () => {
    let a, b, c, d, v; do { a = pick([0, 0, 10, 20, 30]); b = a + pick([20, 25, 40, 50, 60, 80]); c = a + 5 * rnd(0, 6); d = c + 5 * rnd(1, 8); v = (d - c) / (b - a); } while (d > b || arr(v, 3) !== G.roundNum(v, 8) || v === 1);
    const e = Math.random() < 0.3;
    return ex(e ? 'Moyenne d\'une loi uniforme' : 'Probabilité pour une loi uniforme', 'Utiliser une loi uniforme', `Le délai (en minutes) avant le passage de l'interne suit une loi uniforme sur $[${a} ; ${b}]$.\n\n**${e ? 'Quel est le délai moyen ?' : `Calcule $P(${c} \\leq X \\leq ${d})$.`}**`, e ? (a + b) / 2 : v,
      'La densité est constante sur l\'intervalle : fais un dessin, c\'est un rectangle.', e ? 'La moyenne est au milieu de l\'intervalle.' : 'La probabilité est le quotient de deux longueurs.',
      e ? `$E(X) = \\dfrac{${a} + ${b}}{2} = ${nb((a + b) / 2)}$ minutes.\n\nToutes les durées de même longueur sont aussi probables : le centre d'équilibre du rectangle est au milieu.` : `Longueur demandée : $${d} - ${c} = ${d - c}$. Longueur totale : $${b} - ${a} = ${b - a}$.\n\n$P(${c} \\leq X \\leq ${d}) = \\dfrac{${d - c}}{${b - a}} = ${nb(v)}$.\n\nInclure ou non les bornes ne change rien, car la probabilité d'une valeur isolée est nulle.`);
  };
  const symPhi = () => {
    const z = pick([0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.75, 1.8, 2, 2.2, 2.33, 2.5].filter((x) => arr(2 * PH(x) - 1, 3) === arr(2 * PH3(x) - 1, 3))), p = PH3(z), [t, v, s] = pick([[`P(Z > ${nb(z)})`, arr(1 - p, 3), `L'événement contraire est $Z \\leq ${nb(z)}$ : $1 - ${nb(p)} = ${nb(arr(1 - p, 3))}$.`], [`P(Z \\leq -${nb(z)})`, arr(1 - p, 3), `Par symétrie, $P(Z \\leq -${nb(z)}) = P(Z \\geq ${nb(z)}) = 1 - ${nb(p)} = ${nb(arr(1 - p, 3))}$.`], [`P(-${nb(z)} \\leq Z \\leq ${nb(z)})`, arr(2 * p - 1, 3), `$\\Phi(${nb(z)}) - \\Phi(-${nb(z)}) = ${nb(p)} - (1 - ${nb(p)}) = 2 \\times ${nb(p)} - 1 = ${nb(arr(2 * p - 1, 3))}$.`], [`P(Z > -${nb(z)})`, p, `Par symétrie, $P(Z > -${nb(z)}) = P(Z < ${nb(z)}) = ${nb(p)}$.`]]);
    return ex('Utiliser la symétrie de la loi normale', 'Exploiter la symétrie', `$Z$ suit la loi normale centrée réduite. On donne $\\Phi(${nb(z)}) = P(Z \\leq ${nb(z)}) \\approx ${nb(p)}$.\n\n**Déduis-en $${t}$.**\n\n*Donner trois décimales.*`, v,
      'Dessine la cloche et colorie la zone demandée.', '$P(Z > z) = 1 - \\Phi(z)$ et $\\Phi(-z) = 1 - \\Phi(z)$.', `${s}\n\nContrôle : la zone coloriée ${v < 0.5 ? 'occupe moins de la moitié de la cloche' : 'occupe plus de la moitié de la cloche'}, ce qui est cohérent avec $${nb(v)}$.`);
  };
  const expo = () => {
    let m, t, v; const [q, u, M, k] = pick([['Le délai avant la prochaine admission', 'minutes', [20, 30, 40, 60], 10], ['Le délai avant la désintégration d\'un noyau', 'heures', [4, 5, 8, 10], 1], ['La durée sans panne d\'un moniteur', 'mois', [20, 40, 50], 10]]);
    do { m = pick(M); t = k * rnd(k === 1 ? 2 : 1, 12); v = Math.exp(-t / m); } while (!clair(v, 2) || v < 0.04 || t === m);
    const plus = Math.random() < 0.5, w = plus ? v : 1 - v; if (!clair(w, 2)) return expo();
    return ex('Délai de loi exponentielle', 'Calculer avec une loi exponentielle', `${q} suit une loi exponentielle de moyenne $${m}$ ${u}.\n\n**Quelle est la probabilité que ce délai soit ${plus ? 'supérieur' : 'inférieur'} à $${t}$ ${u} ?**\n\n*Calculatrice utile. Arrondir au centième.*`.replace(/ce délai soit (sup|inf)érieur(?= à)/, (x, a) => (/^La durée/.test(q) ? `cette durée soit ${a}érieure` : x)), arr(w, 2),
      'Trouve d\'abord le paramètre à partir de la moyenne.', '$\\lambda = \\dfrac{1}{E(X)}$ et $P(X > t) = e^{-\\lambda t}$.',
      `$\\lambda = \\dfrac{1}{${m}}$ par ${u.replace(/s$/, '').replace('moi', 'mois')}.\n\n$P(X > ${t}) = e^{-${t}/${m}} \\approx ${nb(arr(v, 3))}$.\n\n${plus ? `Réponse : environ $${nb(arr(w, 2))}$.` : `$P(X < ${t}) = 1 - e^{-${t}/${m}}$, soit environ $${nb(arr(w, 2))}$.`}\n\nLa probabilité de dépasser la moyenne n'est pas $0{,}5$, mais $e^{-1} \\approx 0{,}37$ : cette loi est très dissymétrique.`);
  };
  const jugerNormale = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), N = pick([1000, 2000, 5000]);
    return juger('Loi normale : juger des affirmations', 'Exploiter les valeurs usuelles de la loi normale', `Dans une population, la ${v} (en ${u}) suit une loi normale de moyenne $${nb(m)}$ et d'écart type $${s}$. On rappelle que $P(-1 \\leq Z \\leq 1) \\approx 0{,}68$ et $P(-1{,}96 \\leq Z \\leq 1{,}96) \\approx 0{,}95$.`,
      () => [
        C((y) => `Sur $${nb(N)}$ personnes, on en attend environ $${y}$ avec une valeur comprise entre $${nb(m - s)}$ et $${nb(m + s)}$.`, 0.68 * N, [0.95 * N, 0.34 * N], `L'intervalle est $[\\mu - \\sigma ; \\mu + \\sigma]$ : environ $68$ % des personnes, soit $${nb(0.68 * N)}$.`),
        C((y) => `La probabilité de dépasser $${nb(m + s)}$ est d'environ $${y}$.`, 0.16, [0.32, 0.34, 0.68], `$\\dfrac{1 - 0{,}68}{2} = 0{,}16$ : il ne faut garder qu'un seul côté.`),
        C((y) => `Environ $97{,}5$ % des valeurs sont inférieures à $${y}$ ${u}.`, arr(m + 1.96 * s, 2), [arr(m + s, 2), arr(m + 3 * s, 2)], `$97{,}5$ % correspond à $z = 1{,}96$ : $${nb(m)} + 1{,}96 \\times ${s} = ${nb(arr(m + 1.96 * s, 2))}$.`),
        P(`La probabilité que la valeur mesurée soit exactement égale à $${nb(m)}$ est $0{,}5$.`, false, `Pour une variable continue, $P(X = ${nb(m)}) = 0$. C'est $P(X \\leq ${nb(m)})$ qui vaut $0{,}5$.`),
        P('La médiane est égale à la moyenne.', true, 'La loi est symétrique autour de sa moyenne.'),
        P(`$P(X < ${nb(m - s)}) = P(X > ${nb(m + s)})$.`, true, 'Les deux bornes sont à la même distance de la moyenne, et la loi est symétrique.'),
        P(`Avec un écart type de $${2 * s}$, la courbe serait plus haute et plus étroite.`, false, 'Un écart type plus grand donne une courbe plus large et plus basse : l\'aire totale reste égale à $1$.')
      ], 'Exprime chaque borne sous la forme $\\mu + k\\sigma$.', '$68$ % entre $\\mu - \\sigma$ et $\\mu + \\sigma$ ; $95$ % entre $\\mu - 1{,}96\\sigma$ et $\\mu + 1{,}96\\sigma$.');
  };
  const zone = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), [a, b, w, d] = pick([[-1, 1, 0.68, 'C\'est l\'intervalle $[\\mu - \\sigma ; \\mu + \\sigma]$.'], [0, 1, 0.34, 'C\'est la moitié droite de $[\\mu - \\sigma ; \\mu + \\sigma]$ : $0{,}68 \\div 2 = 0{,}34$.'], [-2, 0, 0.475, 'C\'est la moitié gauche de $[\\mu - 2\\sigma ; \\mu + 2\\sigma]$ : $0{,}95 \\div 2 = 0{,}475$.'], [1, 3.5, 0.16, 'À droite de la moyenne, il y a $0{,}5$ ; on retire $0{,}34$ : $0{,}16$.'], [-3.5, 1, 0.84, 'La moitié gauche vaut $0{,}5$ ; on ajoute $0{,}34$ : $0{,}84$.'], [-3.5, -2, 0.025, 'À gauche de la moyenne, il y a $0{,}5$ ; on retire $0{,}475$ : $0{,}025$.'], [-1, 2, 0.815, 'De $\\mu - \\sigma$ à $\\mu$ : $0{,}34$. De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. Total : $0{,}815$.'], [1, 2, 0.135, 'De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. On retire la partie de $\\mu$ à $\\mu + \\sigma$ : $0{,}475 - 0{,}34 = 0{,}135$.']]);
    return ex('Aire coloriée sous la cloche', 'Calculer une probabilité par découpage', `La ${v} (en ${u}) suit une loi normale de moyenne $${nb(m)}$ et d'écart type $${s}$. On admet que l'aire entre $\\mu - \\sigma$ et $\\mu + \\sigma$ est $0{,}68$, et celle entre $\\mu - 2\\sigma$ et $\\mu + 2\\sigma$ est $0{,}95$.${cloche(m, s, a, b)}**Quelle est la probabilité représentée par la zone coloriée ?**`, w,
      'Repère les bornes de la zone, en nombre d\'écarts types par rapport à la moyenne.', 'La cloche est symétrique : chaque moitié a une aire de $0{,}5$.',
      `${d}\n\nLa probabilité cherchée est $${nb(w)}$.\n\nContrôle visuel : la zone coloriée occupe bien ${w < 0.2 ? 'une petite partie' : w > 0.6 ? 'une grande partie' : 'un peu moins de la moitié'} de l'aire totale.`);
  };
  const refInter = () => {
    const [v, u, M, E] = pick(NORM), m = pick(M), s = pick(E), a = arr(m - 1.96 * s, 2), b = arr(m + 1.96 * s, 2);
    return ex('Des valeurs de référence aux paramètres', 'Retrouver une moyenne et un écart type', `Un laboratoire indique comme valeurs de référence de la ${v} l'intervalle $[${nb(a)} ; ${nb(b)}]$ (en ${u}). Il contient les $95$ % centraux des sujets sains, dont les valeurs suivent une loi normale.\n\n**Donne le couple (moyenne ; écart type).**\n\n*Calculatrice utile.*`, `(${m} ; ${s})`,
      'L\'intervalle est centré sur la moyenne.', 'Sa demi-largeur vaut $1{,}96\\sigma$.',
      `Moyenne : $\\dfrac{${nb(a)} + ${nb(b)}}{2} = ${nb(m)}$ ${u}.\n\nDemi-largeur : $${nb(b)} - ${nb(m)} = ${nb(arr(b - m, 2))}$, donc $\\sigma = \\dfrac{${nb(arr(b - m, 2))}}{1{,}96} = ${s}$ ${u}.\n\nUn sujet sain sur vingt a une valeur en dehors de cet intervalle : en sortir ne suffit pas à affirmer une maladie.`, { placeholder: '(moyenne ; écart type)' });
  };
  const jugerContinues = () => {
    let m, t; do { m = pick([2, 4, 5, 8, 10]); t = m * pick([0.5, 1.5, 2]); } while (!clair(Math.exp(-t / m), 2) || arr(t, 1) !== t);
    const e = Math.exp(-t / m), med = m * Math.log(2);
    if (!clair(med, 1)) return jugerContinues();
    return juger('Loi exponentielle : juger des affirmations', 'Exploiter une loi exponentielle', `Le temps $X$ (en jours) pendant lequel une substance reste détectable suit une loi exponentielle de moyenne $${m}$ jours. Calculatrice utile.`,
      () => [
        C((y) => `Le paramètre de la loi est $\\lambda = ${y}$ par jour.`, arr(1 / m, 4), [m, arr(1 / (m + 1), 2)], `$\\lambda = \\dfrac{1}{E(X)} = \\dfrac{1}{${m}} = ${nb(arr(1 / m, 4))}$.`),
        C((y) => `$P(X > ${nb(t)}) \\approx ${y}$`, arr(e, 2), [arr(1 - e, 2), arr(Math.exp(-1) + 0.13, 2)], `$e^{-${nb(t)}/${m}} \\approx ${nb(arr(e, 2))}$.`),
        C((y) => `La médiane de $X$ est d'environ $${y}$ jours.`, arr(med, 1), [m, arr(m * Math.log(3), 1)], `$e^{-t/${m}} = 0{,}5$ donne $t = ${m}\\ln 2 \\approx ${nb(arr(med, 1))}$ : la médiane est inférieure à la moyenne.`),
        P('La moitié des durées dépassent la moyenne.', false, `$P(X > ${m}) = e^{-1} \\approx 0{,}37$ : la loi est étalée vers les grandes valeurs.`),
        P('Si la substance est encore détectable après trois jours, la loi du temps restant est la même qu\'au départ.', true, 'C\'est la propriété d\'absence de vieillissement de la loi exponentielle.'),
        P(`$P(X = ${m}) = 0$.`, true, 'Pour une variable continue, chaque valeur isolée a une probabilité nulle.'),
        P('La densité de $X$ peut prendre des valeurs négatives.', false, 'Une densité est positive ; ici elle vaut $\\lambda e^{-\\lambda x}$ pour $x \\geq 0$.')
      ], 'Trouve $\\lambda$ à partir de la moyenne.', '$P(X > t) = e^{-\\lambda t}$ et $E(X) = \\dfrac{1}{\\lambda}$.');
  };
  const plusieursDosages = () => {
    let n, v; do { n = rnd(3, 25); v = 1 - 0.95 ** n; } while (!clair(v, 2));
    return ex('Faux signaux d\'un bilan complet', 'Répéter une épreuve', `On fait à une personne saine un bilan de $${n}$ dosages indépendants. Pour chacun, l'intervalle de référence contient $95$ % des sujets sains.\n\n**Quelle est la probabilité qu'au moins un résultat soit hors de son intervalle ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Calcule d\'abord la probabilité que tous les résultats soient dans leur intervalle.', 'Les dosages sont indépendants : on élève $0{,}95$ à une puissance, puis on prend le contraire.',
      `Tous dans l'intervalle : $0{,}95^{${n}} \\approx ${nb(arr(0.95 ** n, 3))}$.\n\nAu moins un en dehors : $1 - 0{,}95^{${n}}$, soit environ $${nb(arr(v, 2))}$.\n\nMultiplier les examens sans raison augmente le risque de fausses alertes.`);
  };
  const chaineZ = () => {
    let v, u, M, S, m, s, k, x; do { [v, u, M, S] = pick(NORM); m = pick(M); s = pick(S.filter((y) => y < 100)); k = pick([1, 1.5, 2, 2.5]); x = m + k * (s || 0); } while (!s || !Number.isInteger(x * 2));
    const p = PH3(k), faux = arr(k * s / (s * s), 3);
    return travail({
      sujet: 'centrer et réduire', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité (trois décimales) ?**',
      intro: `La ${v} (en ${u}) suit la loi $\\mathcal{N}(${m} ; ${s * s})$, dont le second paramètre est la variance. On cherche $P(X > ${nb(x)})$.\n\n${tabPhi([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 1, 1.5, 2, 2.5])}`,
      etapes: [
        { juste: () => s, faux: () => s * s, dire: (w, f) => (f ? `écart type : $${s * s}$` : `écart type : $\\sqrt{${s * s}} = ${w[0]}$`), pourquoi: `$${s * s}$ est la variance. L'écart type est sa racine carrée, $${s}$.` },
        { juste: (w) => arr((x - m) / w[0], 2), faux: () => -k, dire: (w, f) => (f ? `valeur centrée réduite : $(${m} - ${nb(x)}) \\div ${w[0]} = ${nb(w[1])}$` : `valeur centrée réduite : $(${nb(x)} - ${m}) \\div ${w[0]} ${eg((x - m) / w[0], 2)}$`), pourquoi: 'On calcule $\\dfrac{x - \\mu}{\\sigma}$, dans cet ordre : un seuil situé au-dessus de la moyenne donne une valeur positive.' },
        { juste: (w) => arr(1 - PH3(w[1] === k ? k : Math.max(-3, Math.min(3, w[1]))), 3), faux: () => p, dire: (w, f) => (f ? `probabilité cherchée, lue pour $z = ${nb(w[1])}$ : $${nb(w[2])}$` : w[1] < 0 ? `probabilité cherchée : $1 - \\Phi(${nb(w[1])}) = \\Phi(${nb(-w[1])}) = ${nb(w[2])}$` : `probabilité cherchée, complément à $1$ de la valeur lue : $${nb(w[2])}$`), pourquoi: 'La table donne $P(Z \\leq z)$. On cherche une probabilité **au-dessus** du seuil : il faut prendre le complément à $1$.' }
      ],
      indice: 'Contrôle dans l\'ordre : l\'écart type, la valeur centrée réduite, puis le sens de l\'inégalité.', indice2: '$z = \\dfrac{x - \\mu}{\\sigma}$, puis $P(X > x) = 1 - \\Phi(z)$.',
      controle: `Le seuil est à $${nb(k)}$ écart${k >= 2 ? 's' : ''} type${k >= 2 ? 's' : ''} au-dessus de la moyenne : la probabilité est nettement inférieure à $0{,}5$.`
    });
  };
  const constDensite = () => {
    const a = pick([2, 3, 4, 5, 6, 10]), b = rnd(1, a - 1), g = Math.random() < 0.5, n = g ? 1 : 2, f = frac(b ** (n + 1), a ** (n + 1)), c = frac(n + 1, a ** (n + 1));
    return ex('Une densité à compléter', 'Déterminer une constante et une probabilité', `Le délai $X$, en minutes, entre l'appel d'un patient et l'arrivée d'un soignant est modélisé par la densité $f(x) = c\\,x${n === 1 ? '' : `^{${n}}`}$ sur $[0 ; ${a}]$ et $0$ ailleurs, où $c$ est une constante.\n\n**Calcule $P(X \\leq ${b})$.**${FI}`, f.t,
      'Une densité doit avoir une aire totale bien précise : c\'est ce qui fixe $c$.', `$\\displaystyle\\int_0^{t} c\\,x${n === 1 ? '' : `^{${n}}`}\\,dx = \\dfrac{c\\,t^{${n + 1}}}{${n + 1}}$.`,
      `L'aire totale vaut $1$ : $\\dfrac{c \\times ${a}^{${n + 1}}}{${n + 1}} = 1$, donc $c = ${c.l}$.\n\n$P(X \\leq ${b}) = \\dfrac{c \\times ${b}^{${n + 1}}}{${n + 1}} = \\dfrac{${b}^{${n + 1}}}{${a}^{${n + 1}}} = ${f.l}$.\n\nLa densité augmente avec $x$ : la probabilité est plus petite que $\\dfrac{${b}}{${a}}$, celle d'une loi uniforme.`, { placeholder: 'a/b' });
  };
  const jugerDeuxPop = () => {
    let m0, s, d, k, m1, x; do { m0 = pick([50, 60, 80, 100]); s = pick([4, 5, 10]); d = pick([2, 2.5, 3]); k = pick([1, 1.5, 2]); m1 = m0 + d * s; x = m0 + k * s; } while (k >= d || d - k === k || !Number.isInteger(x) || !Number.isInteger(m1));
    const j = arr(d - k, 2), Sp = PH3(k), Se = PH3(j), pc = (y) => arr(100 * y, 1);
    return juger('Un dosage, deux populations : juger des affirmations', 'Relier loi normale et test diagnostique', `Un marqueur (en UI/L) suit une loi normale d'écart type $${s}$ : sa moyenne est $${m0}$ chez les sujets sains et $${m1}$ chez les malades. Le test est positif si la valeur dépasse $${x}$.\n\n${tabPhi([0.5, 1, 1.5, 2])}`,
      () => [
        C((y) => `La spécificité est d'environ $${y}$ %.`, pc(Sp), [pc(Se), pc(1 - Sp)], `$z = \\dfrac{${x} - ${m0}}{${s}} = ${nb(k)}$ chez les sujets sains : $\\Phi(${nb(k)}) \\approx ${nb(Sp)}$.`),
        C((y) => `La sensibilité est d'environ $${y}$ %.`, pc(Se), [pc(Sp), pc(1 - Se)], `$z = \\dfrac{${x} - ${m1}}{${s}} = -${nb(j)}$ chez les malades : $1 - \\Phi(-${nb(j)}) = \\Phi(${nb(j)}) \\approx ${nb(Se)}$.`),
        P(`Avec un seuil de $${x + s}$, la spécificité augmenterait.`, true, 'Un seuil plus haut classe moins de sujets sains comme positifs.'),
        P(`Avec un seuil de $${x + s}$, la sensibilité augmenterait.`, false, 'Un seuil plus haut laisse passer davantage de malades : la sensibilité diminue.'),
        C((y) => `Les faux négatifs représentent environ $${y}$ % des malades.`, pc(1 - Se), [pc(Se), pc(1 - Sp)], `$1 - Se \\approx ${nb(arr(1 - Se, 3))}$.`),
        P(`Si l'écart type du dosage était plus petit, on séparerait mieux les malades des sujets sains.`, true, 'Les deux cloches se recouvriraient moins.'),
        P(`Au seuil $${nb((m0 + m1) / 2)}$, à mi-chemin des deux moyennes, la sensibilité et la spécificité sont égales.`, true, 'Les deux cloches ont la même largeur : la situation est symétrique par rapport à ce seuil.')
      ], 'Centre et réduis le seuil dans chacune des deux populations.', '$Sp = P(\\text{valeur} \\leq \\text{seuil})$ chez les sujets sains ; $Se = P(\\text{valeur} > \\text{seuil})$ chez les malades.');
  };
  const deuxPercentiles = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), [[p, z], [q, y]] = pick([[[2.5, -1.96], [84, 1]], [[16, -1], [97.5, 1.96]], [[2.5, -1.96], [97.5, 1.96]], [[16, -1], [97.7, 2]], [[2.3, -2], [84, 1]], [[50, 0], [97.5, 1.96]], [[16, -1], [50, 0]]]), a = arr(m + z * s, 2), b = arr(m + y * s, 2), w = arr(y - z, 2);
    const zt = (k) => (k === 0 ? '\\mu' : `\\mu ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : nb(Math.abs(k))}\\sigma`);
    return ex('Deux percentiles, deux paramètres', 'Résoudre un système', `Dans une population, la ${v} (en ${u}) suit une loi normale. $${nb(p)}$ % des personnes ont une valeur inférieure à $${nb(a)}$, et $${nb(q)}$ % une valeur inférieure à $${nb(b)}$.\n\nOn donne $\\Phi(${nb(z)}) \\approx ${nb(arr(p / 100, 3))}$ et $\\Phi(${nb(y)}) \\approx ${nb(arr(q / 100, 3))}$.\n\n**Donne le couple (moyenne ; écart type).**\n\n*Calculatrice utile.*`, `(${m} ; ${s})`,
      'Traduis chaque pourcentage en une équation d\'inconnues $\\mu$ et $\\sigma$.', `$${zt(z)} = ${nb(a)}$ et $${zt(y)} = ${nb(b)}$ : soustrais les deux équations.`,
      `$${zt(z)} = ${nb(a)}$ et $${zt(y)} = ${nb(b)}$.\n\nPar différence : ${w === 1 ? '' : `$${nb(w)}\\sigma = ${nb(arr(b - a, 2))}$, donc `}$\\sigma = ${s}$ ${u}.\n\n${z === 0 ? `La première équation donne directement $\\mu = ${nb(m)}$ ${u}.` : `Puis $\\mu = ${nb(a)} + ${Math.abs(z) === 1 ? s : `${nb(-z)} \\times ${s}`} = ${nb(m)}$ ${u}.`}\n\nContrôle : la moyenne est bien ${z === 0 || y === 0 ? 'égale à la valeur du percentile $50$' : 'entre les deux valeurs données'}.`, { placeholder: '(moyenne ; écart type)' });
  };
  const seuilSpec = () => {
    const [m0, s] = pick([[40, 5], [50, 10], [60, 5], [100, 10], [100, 20], [30, 5]]), [c, z] = pick([[97.5, 1.96], [95, 1.645], [99, 2.33]]), d = pick([2, 2.5, 3, 3.5, 4]), y = arr(d - z, 3), w = PH(Math.abs(y)), v = y > 0 ? w : 1 - w, v3 = y > 0 ? PH3(arr(Math.abs(y), 2)) : arr(1 - PH3(arr(Math.abs(y), 2)), 3);
    if (!clair(v, 2) || arr(v, 2) !== arr(v3, 2) || Math.abs(y) < 0.05) return seuilSpec();
    const m1 = m0 + d * s, x = arr(m0 + z * s, 3), y2 = arr(Math.abs(y), 2);
    return ex('Sensibilité à spécificité imposée', 'Enchaîner deux calculs de loi normale', `Un marqueur (en µg/L) suit une loi normale d'écart type $${s}$ : sa moyenne est $${m0}$ chez les sujets sains et $${m1}$ chez les malades. On choisit le seuil pour que la spécificité soit de $${nb(c)}$ %. Le test est positif au-dessus du seuil.\n\nOn donne $\\Phi(${nb(z)}) \\approx ${nb(c / 100)}$ et la table suivante.\n\n${tabPhi([y2, arr(y2 + 0.5, 2), z])}\n\n**Quelle est alors la sensibilité ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Trouve d\'abord le seuil, en ne regardant que les sujets sains.', `Seuil : $${m0} + ${nb(z)} \\times ${s}$. Centre et réduis-le ensuite avec la moyenne des **malades**.`,
      `Seuil : $${m0} + ${nb(z)} \\times ${s} = ${nb(x)}$ µg/L.\n\nChez les malades : $z = \\dfrac{${nb(x)} - ${m1}}{${s}} = ${nb(arr(-y, 3))}$.\n\n$Se = P(Z > ${nb(arr(-y, 3))}) ${y > 0 ? `= \\Phi(${nb(y)})` : `= 1 - \\Phi(${nb(-y)})`} \\approx ${nb(arr(v, 2))}$.\n\nExiger une spécificité plus élevée déplacerait le seuil vers la droite et ferait baisser la sensibilité.`);
  };
  const diffNormales = () => {
    const [s1, s2, s] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]), k = pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]), d = arr(k * s, 4), m1 = pick([60, 70, 80, 90]), m2 = m1 + d, v = PH(k);
    if (!clair(v, 2) || arr(PH3(k), 2) !== arr(v, 2) || !Number.isInteger(d)) return diffNormales();
    return ex('Comparer deux patients pris au hasard', 'Étudier une différence de lois normales', `Une fréquence cardiaque suit une loi normale de moyenne $${m1}$ et d'écart type $${s1}$ dans le groupe A, de moyenne $${m2}$ et d'écart type $${s2}$ dans le groupe B. On tire au sort, indépendamment, un patient de chaque groupe.\n\n${tabPhi([k, 1.6, 0.2])}\n\n**Quelle est la probabilité que la valeur du patient B soit la plus élevée ?**\n\n*Arrondir au centième.*`, arr(v, 2),
      'Étudie la différence $D = B - A$ et cherche $P(D > 0)$.', `$D$ suit une loi normale de moyenne $${d}$ et de variance $${s1}^{2} + ${s2}^{2}$.`,
      `Moyenne de $D$ : $${m2} - ${m1} = ${d}$. Variance : $${s1}^{2} + ${s2}^{2} = ${s * s}$, donc écart type $${s}$.\n\n$P(D > 0) = P\\left(Z > \\dfrac{0 - ${d}}{${s}}\\right) = P(Z > -${nb(k)}) = \\Phi(${nb(k)}) \\approx ${nb(arr(v, 2))}$.\n\nUne différence de moyennes n'empêche pas de nombreux patients A d'avoir une valeur plus élevée que des patients B.`);
  };
  const ordreExpo = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'absence de vieillissement', competence: 'Ordonner une démonstration', sujet: '$X$ suit une loi exponentielle de paramètre $\\lambda$. On veut démontrer que $P(X > s + t \\mid X > s) = P(X > t)$ pour tous $s, t \\geq 0$.',
    etapes: ['On écrit la définition : $P(X > s + t \\mid X > s) = \\dfrac{P(X > s + t \\text{ et } X > s)}{P(X > s)}$.', 'Dépasser $s + t$ entraîne dépasser $s$ : le numérateur est simplement $P(X > s + t)$.', 'On remplace par les valeurs de la loi : le quotient vaut $\\dfrac{e^{-\\lambda(s + t)}}{e^{-\\lambda s}}$.', 'On simplifie les exponentielles : il reste $e^{-\\lambda t}$, c\'est-à-dire $P(X > t)$.'],
    retenir: 'Avoir déjà attendu ne change pas la loi du temps restant.', indice: 'On simplifie l\'événement du numérateur avant de remplacer par des exponentielles.'
  }) : G._orderQuestion({
    titre: 'Démontrer la formule du percentile', competence: 'Ordonner une démonstration', sujet: '$X$ suit la loi $\\mathcal{N}(\\mu ; \\sigma^{2})$ avec $\\sigma > 0$. On cherche le seuil $x$ dépassé par $2{,}5$ % de la population.',
    etapes: ['On traduit la question : $P(X > x) = 0{,}025$, donc $P(X \\leq x) = 0{,}975$.', 'On centre et on réduit : $P(X \\leq x) = \\Phi\\left(\\dfrac{x - \\mu}{\\sigma}\\right)$.', 'On compare avec $\\Phi(1{,}96) \\approx 0{,}975$ ; comme $\\Phi$ est strictement croissante, $\\dfrac{x - \\mu}{\\sigma} \\approx 1{,}96$.', 'On isole $x$ : $x \\approx \\mu + 1{,}96\\sigma$.'],
    retenir: 'La stricte croissance de $\\Phi$ permet de passer d\'une égalité de probabilités à une égalité de seuils.', indice: 'On passe d\'abord de « dépassé par » à une probabilité « inférieur ou égal ».'
  }));

  // ===================================================================== pass-06 : échantillonnage et intervalles de confiance
  const MES = [['cholestérolémie', 'g/L', [1.8, 2, 2.1, 2.2], 2], ['pression systolique', 'mmHg', [124, 128, 132, 136], 1], ['masse', 'kg', [68, 72, 75, 78], 1], ['durée de cicatrisation', 'jours', [14, 16, 18, 21], 1], ['glycémie à jeun', 'mg/dL', [92, 98, 104, 110], 1]];
  const centreMarge = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.08, 0.12]) : pick([0.8, 1.2, 1.5, 2.4, 3]), a = arr(m - e, 2), b = arr(m + e, 2);
    return ex('Estimation et marge d\'erreur', 'Lire un intervalle de confiance publié', `Un article donne, pour la ${v} moyenne d'une population, l'intervalle de confiance à $95$ % $[${nb(a)} ; ${nb(b)}]$ (en ${u}).\n\n**Donne le couple (moyenne observée ; demi-largeur de l'intervalle).**`, `(${txt(m)} ; ${txt(e)})`,
      'L\'intervalle est centré sur la moyenne observée dans l\'échantillon.', 'Centre : demi-somme des bornes. Demi-largeur : demi-différence.',
      `Centre : $\\dfrac{${nb(a)} + ${nb(b)}}{2} = ${nb(m)}$ ${u}.\n\nDemi-largeur : $\\dfrac{${nb(b)} - ${nb(a)}}{2} = ${nb(e)}$ ${u}.\n\nOn écrit souvent le résultat sous la forme $${nb(m)} \\pm ${nb(e)}$. La demi-largeur mesure la précision de l'estimation.`, { placeholder: '(moyenne ; demi-largeur)' });
  };
  const plusDeSujets = () => {
    const k = pick([2, 3, 4, 5]), n = pick([25, 40, 50, 60, 80, 100, 150]), w = k * pick([0.3, 0.4, 0.6, 0.8, 1.2, 1.5]), inv = Math.random() < 0.5, [v, u] = pick(MES.filter((x) => x[3] === 1));
    return inv ? ex('Effectif pour une précision donnée', 'Relier effectif et précision', `Avec $${n}$ patients, l'intervalle de confiance de la ${v} moyenne a une largeur de $${nb(arr(w, 2))}$ ${u}.\n\n**Combien faudrait-il de patients pour que la largeur soit de $${nb(arr(w / k, 2))}$ ${u}, à écart type égal ?**`, n * k * k, 'Par combien faut-il diviser la largeur ?', 'La largeur est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$.', `$${nb(arr(w, 2))} \\div ${nb(arr(w / k, 2))} = ${k}$ : il faut diviser la largeur par $${k}$.\n\nL'effectif doit donc être multiplié par $${k}^{2} = ${k * k}$ : $${n} \\times ${k * k} = ${nb(n * k * k)}$ patients.\n\nMultiplier seulement par $${k}$ ne diviserait la largeur que par $\\sqrt{${k}}$.`, { placeholder: 'Un entier' })
      : ex('Largeur d\'un intervalle avec plus de sujets', 'Relier effectif et précision', `Avec $${n}$ patients, l'intervalle de confiance de la ${v} moyenne a une largeur de $${nb(arr(w, 2))}$ ${u}.\n\n**Quelle serait sa largeur avec $${nb(n * k * k)}$ patients, à écart type égal ?**`, arr(w / k, 2), 'Par combien l\'effectif est-il multiplié ?', 'La largeur est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$, pas à $\\dfrac{1}{n}$.', `$${nb(n * k * k)} \\div ${n} = ${k * k}$ : l'effectif est multiplié par $${k * k}$.\n\nLa largeur est divisée par $\\sqrt{${k * k}} = ${k}$ : $${nb(arr(w, 2))} \\div ${k} = ${nb(arr(w / k, 2))}$ ${u}.\n\nGagner en précision coûte cher en nombre de patients.`);
  };
  const esDepuisIC = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.1]) : pick([0.5, 1, 1.5, 2]), a = arr(m - 1.96 * e, 3), b = arr(m + 1.96 * e, 3);
    return ex('Erreur standard cachée dans un intervalle', 'Exploiter la formule d\'un intervalle', `L'intervalle de confiance à $95$ % de la ${v} moyenne est $[${nb(a)} ; ${nb(b)}]$ (en ${u}), sur un grand échantillon.\n\n**Quelle est l'erreur standard de cette moyenne ?**\n\n*Calculatrice utile.*`, e,
      'Combien d\'erreurs standard y a-t-il entre les deux bornes ?', 'La largeur vaut $2 \\times 1{,}96 \\times ES$.',
      `Largeur : $${nb(b)} - ${nb(a)} = ${nb(arr(b - a, 3))}$.\n\n$ES = \\dfrac{${nb(arr(b - a, 3))}}{2 \\times 1{,}96} = ${nb(e)}$ ${u}.\n\nCe calcul permet de comparer des études qui ne publient que leurs intervalles.`);
  };
  const jugerInterp = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.08, 0.12]) : pick([1.2, 1.5, 2.4, 3]), a = nb(arr(m - e, 2)), b = nb(arr(m + e, 2)), I = `$[${a} ; ${b}]$`, hors = nb(arr(m + e * 1.5, 2)), dans = nb(arr(m - e / 2, 2));
    return juger('Interpréter un intervalle : juger des affirmations', 'Interpréter un intervalle de confiance', `Une étude sur un grand échantillon tiré au sort donne, pour la ${v} moyenne $\\mu$ (en ${u}), l'intervalle de confiance à $95$ % ${I}.`,
      () => [
        P('Si l\'on répétait l\'étude de nombreuses fois, environ $95$ % des intervalles obtenus contiendraient $\\mu$.', true, 'C\'est la définition du niveau de confiance : il qualifie la méthode.'),
        P(`$95$ % des personnes de la population ont une ${v} comprise dans ${I}.`, false, 'Ce serait un intervalle de référence, qui décrit les individus. L\'intervalle de confiance porte sur la moyenne.'),
        P(`La moyenne observée dans l'échantillon est $${nb(m)}$ ${u}.`, true, 'C\'est le centre de l\'intervalle.'),
        P(`On peut rejeter, au risque $5$ %, l'hypothèse « $\\mu = ${hors}$ » (test bilatéral).`, true, `$${hors}$ n'est pas dans l'intervalle à $95$ %.`),
        P(`On peut rejeter, au risque $5$ %, l'hypothèse « $\\mu = ${dans}$ » (test bilatéral).`, false, `$${dans}$ est dans l'intervalle à $95$ % : cette valeur est compatible avec les données.`),
        P('Un intervalle à $99$ % calculé sur les mêmes données serait plus étroit.', false, 'Il serait plus large : pour être plus sûr, on accepte d\'être moins précis.'),
        P('Avec davantage de patients, l\'intervalle serait en général plus étroit.', true, 'L\'erreur standard diminue quand l\'effectif augmente.'),
        P('Si l\'échantillon a été mal choisi, l\'intervalle peut être étroit et pourtant loin de la vérité.', true, 'L\'intervalle ne tient compte que du hasard de l\'échantillonnage, pas des biais.'),
        P('Une nouvelle étude a exactement $95$ % de chances de donner une moyenne comprise dans cet intervalle.', false, 'Le niveau de $95$ % concerne la vraie moyenne et la méthode, pas la prochaine moyenne observée.')
      ], 'Demande-toi si la phrase parle des individus, de la moyenne ou de la méthode.', '$\\mu$ est fixe ; c\'est l\'intervalle qui varie d\'un échantillon à l\'autre.');
  };
  const icProp = () => {
    let n, f, h, a, b; do { n = pick([100, 150, 200, 250, 400, 500, 800, 1000]); f = pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6]); h = 1.96 * Math.sqrt(f * (1 - f) / n); a = 100 * (f - h); b = 100 * (f + h); } while (!Number.isInteger(arr(n * f, 6)) || !clair(a, 1) || !clair(b, 1) || !clair(100 * h, 2) || arr(100 * f - arr(100 * h, 2), 1) !== arr(a, 1) || arr(100 * f + arr(100 * h, 2), 1) !== arr(b, 1));
    const q = pick(['ont reçu le vaccin contre la grippe', 'présentent une carence en vitamine D', 'déclarent des troubles du sommeil', 'fument']);
    return ex('Intervalle de confiance en pourcentages', 'Calculer un intervalle de confiance', `Parmi $${nb(n)}$ patients tirés au sort, $${arr(n * f)}$ ${q}.\n\n**Donne l'intervalle de confiance à $95$ % du pourcentage dans la population, sous la forme $[a ; b]$.**\n\n*Calculatrice utile. Arrondir chaque borne au dixième de pour cent.*`, `[${txt(arr(a, 1))} ; ${txt(arr(b, 1))}]`,
      'Calcule la proportion observée, puis son erreur standard.', '$f \\pm 1{,}96\\sqrt{\\dfrac{f(1 - f)}{n}}$.',
      `Proportion observée : $f = \\dfrac{${arr(n * f)}}{${nb(n)}} = ${nb(f)}$. Conditions : $nf = ${arr(n * f)} \\geq 5$ et $n(1 - f) = ${arr(n * (1 - f))} \\geq 5$.\n\n$1{,}96\\sqrt{\\dfrac{${nb(f)} \\times ${nb(arr(1 - f, 2))}}{${nb(n)}}} \\approx ${nb(arr(h, 4))}$, soit $${nb(arr(100 * h, 2))}$ points de pourcentage.\n\nIntervalle : $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$, en pour cent.\n\nUn effectif quatre fois plus grand diviserait la largeur par deux.`, { placeholder: '[a ; b]' });
  };
  /** Intervalles de confiance de plusieurs études, avec une ligne verticale de référence */
  const foret = (l, ref, min, max, pas, noms, titre, logx) => {
    const w = 440, h = 60 + 30 * l.length, f = logx ? Math.log : (x) => x, X = (x) => 60 + (f(x) - f(min)) / (f(max) - f(min)) * 360, gr = logx ? pas : Array.from({ length: Math.round((max - min) / pas) + 1 }, (_, i) => arr(min + i * pas, 4)); let b = '';
    gr.forEach((x) => { b += L(X(x), 12, X(x), h - 40, { c: SOFT, w: 0.5 }) + T(X(x), h - 22, dec(x)); });
    b += L(X(ref), 12, X(ref), h - 40, { c: ROUGE, w: 2, d: '5 4' });
    l.forEach(([a, m, c], i) => { const y = 28 + 30 * i; b += T(50, y + 5, noms[i], { a: 'end' }) + L(X(a), y, X(c), y, { w: 2 }) + L(X(a), y - 5, X(a), y + 5, { w: 2 }) + L(X(c), y - 5, X(c), y + 5, { w: 2 }) + dot(X(m), y); });
    return svg(w, h, `${titre} Ligne verticale en ${dec(ref)}. ${l.map(([a, m, c], i) => `Étude ${noms[i]} : de ${dec(a)} à ${dec(c)}, estimation ${dec(m)}`).join(' ; ')}.`, b);
  };
  const lireForet = () => {
    const ref = pick([120, 130, 140]), l = [0, 1, 2, 3, 4].map(() => { const e = pick([2, 4, 6, 8]), m = ref + 2 * rnd(-4, 4); return [m - e, m, m + e]; }), sig = l.filter(([a, , c]) => a > ref || c < ref).length, bord = l.some(([a, , c]) => a === ref || c === ref), W = l.map((x) => x[2] - x[0]), mi = Math.min(...W);
    if (bord || sig === 0 || sig === 5 || W.filter((x) => x === mi).length > 1) return lireForet();
    const t = Math.random() < 0.5, k = W.indexOf(mi);
    return ex(t ? 'Comparer cinq intervalles à une référence' : 'Repérer l\'étude la plus précise', 'Lire un graphique d\'intervalles', `Cinq études estiment la pression systolique moyenne (en mmHg) d'une même population. Le graphique montre leurs intervalles de confiance à $95$ %. La ligne verticale marque la valeur $${ref}$.${foret(l, ref, ref - 16, ref + 16, 4, ['1', '2', '3', '4', '5'], 'Intervalles de confiance de cinq études.')}**${t ? `Combien d'études permettent de rejeter, au risque $5$ %, l'hypothèse d'une moyenne égale à $${ref}$ ?` : 'Quel est le numéro de l\'étude la plus précise ?'}**`, t ? sig : k + 1,
      t ? 'Regarde si la ligne verticale traverse l\'intervalle.' : 'La précision se lit sur la largeur, pas sur la position.', t ? 'Une valeur hors de l\'intervalle à $95$ % est rejetée au risque $5$ % (test bilatéral).' : 'Plus l\'intervalle est étroit, plus l\'étude est précise.',
      t ? `${l.map(([a, , c], i) => `• Étude ${i + 1}, $[${a} ; ${c}]$ : ${a > ref || c < ref ? `ne contient pas $${ref}$, on rejette.` : `contient $${ref}$, on ne rejette pas.`}`).join('\n\n')}\n\nSoit $${sig}$ étude${sig > 1 ? 's' : ''}.\n\nNe pas rejeter ne prouve pas que la moyenne vaut $${ref}$.` : `Largeurs, de l'étude 1 à l'étude 5 : ${W.map((x) => `$${x}$`).join(', ')}.\n\nL'étude ${k + 1} a l'intervalle le plus étroit : c'est la plus précise, sans doute grâce à un effectif plus grand ou à une dispersion plus faible.\n\nPrécis ne veut pas dire sans biais : cela dépend de la façon dont les patients ont été choisis.`, { placeholder: 'Un entier' });
  };
  const jugerIC = () => {
    let m, s, n, es, a, b; do { m = pick([70, 80, 120, 125, 130]); s = pick([8, 10, 12, 15]); n = pick([64, 100, 144, 225, 400]); es = s / Math.sqrt(n); a = m - 1.96 * es; b = m + 1.96 * es; } while (!clair(a, 1) || !clair(b, 1) || arr(es, 3) !== G.roundNum(es, 8));
    const r = Math.sqrt(n);
    return juger('Moyenne d\'un échantillon : juger des affirmations', 'Distinguer écart type et erreur standard', `Chez $${n}$ patients tirés au sort, une variable a pour moyenne $${m}$ et pour écart type estimé $s = ${s}$. Calculatrice utile.`,
      () => [
        C((y) => `L'erreur standard de la moyenne est $${y}$.`, es, [s, arr(s / n, 3)], `$\\dfrac{s}{\\sqrt{n}} = \\dfrac{${s}}{${r}} = ${nb(es)}$.`),
        Ct((y) => `L'intervalle de confiance à $95$ % de la moyenne est environ $${y}$.`, `[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]`, [`[${nb(arr(m - 1.96 * s, 1))} ; ${nb(arr(m + 1.96 * s, 1))}]`, `[${nb(arr(m - s, 1))} ; ${nb(arr(m + s, 1))}]`], `$${m} \\pm 1{,}96 \\times ${nb(es)}$ donne $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$.`),
        P(`Si la variable suit une loi normale, environ $95$ % des patients sont entre $${nb(arr(m - 1.96 * s, 1))}$ et $${nb(arr(m + 1.96 * s, 1))}$.`, true, `Pour les individus, on utilise l'écart type : $${m} \\pm 1{,}96 \\times ${s}$.`),
        P(`Avec $${4 * n}$ patients, l'écart type $s$ serait à peu près divisé par deux.`, false, 'C\'est l\'erreur standard qui serait divisée par deux. L\'écart type décrit les individus : il reste du même ordre.'),
        C((y) => `Avec $${4 * n}$ patients et le même écart type, l'erreur standard serait $${y}$.`, arr(es / 2, 4), [arr(es / 4, 4), es], `L'effectif est multiplié par $4$, donc l'erreur standard est divisée par $\\sqrt{4} = 2$.`),
        P('L\'intervalle de confiance est valable seulement si la variable suit une loi normale.', false, `Avec $${n}$ patients, le théorème central limite suffit, même si la variable n'est pas normale.`)
      ], 'Sépare ce qui décrit les patients et ce qui décrit la moyenne.', '$ES = \\dfrac{s}{\\sqrt{n}}$ ; intervalle : $\\bar{x} \\pm 1{,}96\\,ES$.');
  };
  const chaineIC = () => {
    let m, s, n, es, b; do { m = pick([64, 72, 85, 96, 118]); s = pick([6, 9, 12, 15, 18]); n = pick([36, 64, 100, 144, 225]); es = s / Math.sqrt(n); b = m + 1.96 * es; } while (arr(es, 2) !== G.roundNum(es, 8));
    const r = Math.sqrt(n);
    return travail({
      sujet: 'borne d\'un intervalle de confiance', corriger: Math.random() < 0.5 && '**Quelle est la bonne borne supérieure, arrondie au dixième ?**',
      intro: `Dans un échantillon de $${n}$ patients, une mesure a pour moyenne $${m}$ et pour écart type $${s}$. On calcule la borne supérieure de l'intervalle de confiance à $95$ % de la moyenne.`,
      etapes: [
        { juste: () => r, faux: () => n, dire: (v, f) => (f ? `diviseur : $n = ${n}$` : `diviseur : $\\sqrt{${n}} = ${v[0]}$`), pourquoi: 'On divise par la **racine carrée** de l\'effectif, pas par l\'effectif.' },
        { juste: (v) => arr(s / v[0], 4), faux: () => s, dire: (v, f) => (f ? `erreur standard : $${s}$` : `erreur standard : $${s} \\div ${v[0]} ${eg(s / v[0], 4)}$`), pourquoi: `$${s}$ est l'écart type des patients. L'erreur standard de la moyenne est $${s} \\div ${r}$.` },
        { juste: (v) => arr(1.96 * v[1], 3), faux: (v) => arr(0.95 * v[1], 3), dire: (v, f) => `demi-largeur : $${f ? '0{,}95' : '1{,}96'} \\times ${nb(v[1])} ${eg((f ? 0.95 : 1.96) * v[1], 3)}$`, pourquoi: 'Le coefficient associé à $95$ % est $1{,}96$, et non $0{,}95$.' },
        { juste: (v) => arr(m + v[2], 1), dire: (v) => `borne supérieure : $${m} + ${nb(v[2])} ${eg(m + v[2], 1)}$` }
      ],
      indice: 'Écart type ou erreur standard ? Vérifie chaque division.', indice2: 'Demi-largeur : $1{,}96 \\times \\dfrac{s}{\\sqrt{n}}$.',
      controle: `La demi-largeur est bien plus petite que l'écart type $${s}$ : une moyenne de $${n}$ patients varie peu.`
    });
  };
  const retrouverN = () => {
    let s, n, es, e; do { s = pick([5, 8, 10, 12, 15, 20]); n = pick([25, 49, 64, 100, 144, 196, 225, 256, 400, 625, 900]); es = s / Math.sqrt(n); e = arr(1.96 * es, 4); } while (arr(e, 3) !== e);
    const m = pick([60, 75, 90, 110, 125]);
    return ex('Effectif caché d\'une publication', 'Remonter à l\'effectif', `Un résumé d'article annonce : moyenne $${m}$, écart type $${s}$, intervalle de confiance à $95$ % $[${nb(arr(m - e, 3))} ; ${nb(arr(m + e, 3))}]$. L'effectif a été oublié.\n\n**Combien de patients ont été inclus ?**\n\n*Calculatrice utile.*`, n,
      'Trouve d\'abord la demi-largeur, puis l\'erreur standard.', '$1{,}96 \\times \\dfrac{s}{\\sqrt{n}} =$ demi-largeur.',
      `Demi-largeur : $${nb(arr(m + e, 3))} - ${m} = ${nb(e)}$.\n\nErreur standard : $\\dfrac{${nb(e)}}{1{,}96} ${eg(es, 4)}$.\n\n$\\sqrt{n} = \\dfrac{${s} \\times 1{,}96}{${nb(e)}} = ${Math.sqrt(n)}$, donc $n = ${n}$ patients.\n\nUn article qui oublie son effectif peut ainsi être contrôlé.`, { placeholder: 'Un entier' });
  };
  const ordreES = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'écart type de la moyenne', competence: 'Ordonner une démonstration', sujet: '$X_1, \\dots, X_n$ sont indépendantes, de même variance $\\sigma^{2}$, et $\\bar{X}$ est leur moyenne. On veut démontrer que $\\sigma(\\bar{X}) = \\dfrac{\\sigma}{\\sqrt{n}}$.',
    etapes: ['On écrit $\\bar{X} = \\dfrac{1}{n}(X_1 + \\dots + X_n)$, donc $V(\\bar{X}) = \\dfrac{1}{n^{2}}V(X_1 + \\dots + X_n)$.', 'Les variables sont indépendantes : la variance de la somme est la somme des variances, soit $n\\sigma^{2}$.', 'On remplace et on simplifie : $V(\\bar{X}) = \\dfrac{n\\sigma^{2}}{n^{2}} = \\dfrac{\\sigma^{2}}{n}$.', 'On prend la racine carrée : $\\sigma(\\bar{X}) = \\dfrac{\\sigma}{\\sqrt{n}}$.'],
    retenir: 'Sans indépendance, la deuxième étape est fausse : mesurer dix fois le même patient n\'apporte pas dix patients.', indice: 'On sort d\'abord le facteur $\\dfrac{1}{n}$ de la variance.'
  }) : G._orderQuestion({
    titre: 'Construire l\'intervalle de confiance', competence: 'Ordonner une démonstration', sujet: 'On suppose $n$ grand et $\\sigma$ connu. On veut établir l\'intervalle de confiance à $95$ % de $\\mu$.',
    etapes: ['D\'après le théorème central limite, $Z = \\dfrac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}}$ suit à peu près la loi $\\mathcal{N}(0 ; 1)$.', 'On a donc $P(-1{,}96 \\leq Z \\leq 1{,}96) \\approx 0{,}95$.', 'On multiplie l\'encadrement par $\\dfrac{\\sigma}{\\sqrt{n}}$ : $-1{,}96\\dfrac{\\sigma}{\\sqrt{n}} \\leq \\bar{X} - \\mu \\leq 1{,}96\\dfrac{\\sigma}{\\sqrt{n}}$.', 'On isole $\\mu$ : $\\bar{X} - 1{,}96\\dfrac{\\sigma}{\\sqrt{n}} \\leq \\mu \\leq \\bar{X} + 1{,}96\\dfrac{\\sigma}{\\sqrt{n}}$, avec une probabilité d\'environ $0{,}95$.'],
    retenir: 'Ce sont les bornes, calculées à partir de $\\bar{X}$, qui sont aléatoires ; $\\mu$ ne l\'est pas.', indice: 'On part d\'une variable dont on connaît la loi.'
  }));
  const jugerPlan = () => {
    const f = pick([0.1, 0.2, 0.3, 0.4]), d = pick([0.02, 0.03, 0.04, 0.05]), x = 1.96 ** 2 * f * (1 - f) / d ** 2, n = Math.ceil(x - 1e-9), n5 = Math.ceil(1.96 ** 2 * 0.25 / d ** 2 - 1e-9), pf = pick([10, 20]), np = Math.ceil(n / (1 - pf / 100) - 1e-9);
    return juger('Préparer une enquête : juger des affirmations', 'Planifier un nombre de sujets', `On veut estimer une prévalence voisine de $${arr(100 * f)}$ % avec un intervalle de confiance à $95$ % de demi-largeur $${arr(100 * d)}$ points de pourcentage. Calculatrice utile.`,
      () => [
        C((y) => `Le nombre minimal de sujets est $${y}$.`, n, [Math.ceil(x / 1.96 ** 2 * 1.96), Math.ceil(x / 4)], `$\\dfrac{1{,}96^{2} \\times ${nb(f)} \\times ${nb(arr(1 - f, 2))}}{${nb(d)}^{2}} \\approx ${nb(arr(x, 1))}$, arrondi à l'entier supérieur : $${nb(n)}$.`),
        C((y) => `Sans aucune idée de la prévalence, il faudrait prévoir $${y}$ sujets.`, n5, [n, 2 * n], `On prend la proportion la plus défavorable, $0{,}5$ : $\\dfrac{1{,}96^{2} \\times 0{,}25}{${nb(d)}^{2}}$ donne $${nb(n5)}$.`),
        P('Pour une demi-largeur deux fois plus petite, il faudrait environ quatre fois plus de sujets.', true, '$n$ est proportionnel à $\\dfrac{1}{d^{2}}$.'),
        P('Pour une confiance de $99$ %, il faudrait moins de sujets.', false, 'Le coefficient passe de $1{,}96$ à $2{,}58$ : il en faut davantage.'),
        C((y) => `Si l'on prévoit $${pf}$ % de réponses inexploitables, le nombre minimal de personnes à contacter est $${y}$.`, np, [n, Math.ceil(n * (1 - pf / 100))], `Il faut que $${100 - pf}$ % des personnes contactées fassent au moins $${nb(n)}$ : $\\dfrac{${nb(n)}}{${nb(1 - pf / 100)}}$, arrondi à $${nb(np)}$. Ajouter seulement $${pf}$ % de $${nb(n)}$ ne suffirait pas.`),
        P('Interroger seulement des volontaires rencontrés à l\'hôpital conviendrait, pourvu que leur nombre soit suffisant.', false, 'Un grand effectif ne corrige pas un mauvais choix de l\'échantillon.')
      ], 'Écris la formule de la demi-largeur, puis isole $n$.', '$n \\geq \\dfrac{1{,}96^{2} f(1 - f)}{d^{2}}$, arrondi à l\'entier supérieur.');
  };
  const icDiff = () => {
    const [s1, n1, s2, n2, es] = pick([[6, 36, 8, 64, Math.SQRT2], [9, 81, 8, 64, Math.SQRT2], [12, 100, 16, 100, 2], [15, 100, 20, 100, 2.5], [3, 25, 4, 25, 1], [6, 100, 8, 100, 1], [9, 100, 12, 100, 1.5], [18, 144, 20, 100, 2.5]]), d = rnd(2, 9), m2 = pick([110, 120, 130, 140]), m1 = m2 - d, a = d - 1.96 * es, b = d + 1.96 * es;
    if (n1 < 30 || !clair(a, 1) || !clair(b, 1) || Math.abs(a) < 0.1) return icDiff();
    return ex('Intervalle de confiance d\'une différence', 'Comparer deux groupes par un intervalle', `Un essai compare deux groupes de patients indépendants, sur la pression systolique (en mmHg) en fin de traitement.\n\n| Groupe | Effectif | Moyenne | Écart type |\n| --- | --- | --- | --- |\n| Médicament A | $${n1}$ | $${m1}$ | $${s1}$ |\n| Placebo | $${n2}$ | $${m2}$ | $${s2}$ |\n\n**Donne l'intervalle de confiance à $95$ % de la différence de moyennes (placebo moins médicament A), sous la forme $[a ; b]$.**\n\n*Calculatrice utile. Arrondir chaque borne au dixième.*`, `[${txt(arr(a, 1))} ; ${txt(arr(b, 1))}]`,
      'Calcule la différence observée, puis son erreur standard.', 'Les variances des deux moyennes s\'additionnent : $ES = \\sqrt{\\dfrac{s_1^{2}}{n_1} + \\dfrac{s_2^{2}}{n_2}}$.',
      `Différence observée : $${m2} - ${m1} = ${d}$ mmHg.\n\n$ES = \\sqrt{\\dfrac{${s1}^{2}}{${n1}} + \\dfrac{${s2}^{2}}{${n2}}} ${eg(es, 3)}$.\n\n$${d} \\pm 1{,}96 \\times ${nb(arr(es, 3))}$ donne $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$.\n\n${a > 0 ? 'L\'intervalle ne contient pas $0$ : la différence est significative au risque $5$ %. Reste à juger si elle est utile aux patients.' : 'L\'intervalle contient $0$ : on ne peut pas conclure à une différence au risque $5$ %. Cela ne prouve pas que les traitements se valent.'}`, { placeholder: '[a ; b]' });
  };
  const studentIC = () => {
    const [n, t] = pick([[9, 2.31], [16, 2.13], [25, 2.06]]), s = pick([3, 4, 6, 8, 10, 12]), m = pick([48, 65, 72, 90, 115]), es = s / Math.sqrt(n), h = t * es, inf = Math.random() < 0.5, v = inf ? m - h : m + h;
    if (!clair(v, 1) || arr(m + (inf ? -1 : 1) * arr(h, 3), 1) !== arr(v, 1)) return studentIC();
    return ex('Petit échantillon : une borne avec Student', 'Choisir la bonne loi', `On mesure une variable de loi normale chez $${n}$ patients : moyenne $${m}$, écart type estimé $${s}$.\n\nOn donne, pour $95$ % de confiance en bilatéral, les valeurs de la loi de Student.\n\n| Degrés de liberté | $8$ | $9$ | $15$ | $16$ | $24$ | $25$ |\n| --- | --- | --- | --- | --- | --- | --- |\n| $t$ | $2{,}31$ | $2{,}26$ | $2{,}13$ | $2{,}12$ | $2{,}06$ | $2{,}06$ |\n\n**Calcule la borne ${inf ? 'inférieure' : 'supérieure'} de l'intervalle de confiance de la moyenne.**${calc(1)}`, arr(v, 1),
      'L\'effectif est petit et l\'écart type est estimé : le coefficient n\'est pas $1{,}96$.', `Lis $t$ pour $n - 1 = ${n - 1}$ degrés de liberté.`,
      `Degrés de liberté : $${n} - 1 = ${n - 1}$, donc $t = ${nb(t)}$.\n\n$ES = \\dfrac{${s}}{\\sqrt{${n}}} ${eg(es, 3)}$ et demi-largeur $${nb(t)} \\times \\dfrac{${s}}{${Math.sqrt(n)}} ${eg(h, 3)}$.\n\nBorne ${inf ? 'inférieure' : 'supérieure'} : $${m} ${inf ? '-' : '+'} ${nb(arr(h, 3))} \\approx ${nb(arr(v, 1))}$.\n\nAvec $1{,}96$, l'intervalle serait trop étroit : il ne tiendrait pas compte de l'incertitude sur l'écart type.`);
  };
  const plusieursIC = () => {
    let n, v; do { n = rnd(3, 20); v = 1 - 0.95 ** n; } while (!clair(v, 2));
    return Math.random() < 0.5 ? ex('Plusieurs intervalles à la fois', 'Répéter une procédure', `Une étude publie $${n}$ intervalles de confiance à $95$ %, calculés sur des échantillons indépendants.\n\n**Quelle est la probabilité que tous contiennent la valeur qu'ils estiment ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(1 - v, 2), 'Chaque intervalle est réussi avec une probabilité de $0{,}95$.', 'Les échantillons sont indépendants : on multiplie.', `$0{,}95^{${n}} \\approx ${nb(arr(1 - v, 2))}$.\n\nLe niveau de $95$ % vaut pour chaque intervalle pris séparément, pas pour l'ensemble. Pour garantir l'ensemble, il faut des intervalles individuels plus larges.`)
      : (() => { const N = pick([20, 40, 60, 100, 120, 200, 300, 400]), c = pick([95, 95, 90, 99]); if (!Number.isInteger(N * (100 - c) / 100)) return plusieursIC(); return ex('Intervalles qui manquent leur cible', 'Interpréter un niveau de confiance', `$${N}$ équipes estiment la même moyenne, chacune sur son échantillon, et donnent chacune un intervalle de confiance à $${c}$ %.\n\n**Combien d'intervalles, en moyenne, ne contiendront pas la vraie moyenne ?**`, N * (100 - c) / 100, 'Que garantit un niveau de confiance, sur un grand nombre d\'études ?', `Chaque intervalle manque la vraie valeur avec une probabilité de $${nb((100 - c) / 100)}$.`, `$${N} \\times ${nb((100 - c) / 100)} = ${N * (100 - c) / 100}$ intervalles en moyenne.\n\nAucune équipe ne peut savoir si le sien en fait partie : le niveau de confiance est une propriété de la méthode, pas d'un intervalle donné.`); })();
  };

  // ===================================================================== pass-07 : tests statistiques
  const manqueEffet = () => {
    const N = pick([20, 40, 50, 100, 200]), p = pick([70, 75, 80, 85, 90, 95]); if (!Number.isInteger(N * (100 - p) / 100)) return manqueEffet();
    return ex('Études qui manquent un effet réel', 'Interpréter la puissance', `Un médicament A est réellement efficace. $${N}$ équipes l'étudient séparément, chacune avec une puissance de $${p}$ %.\n\n**Combien d'équipes, en moyenne, ne trouveront pas de différence significative ?**`, N * (100 - p) / 100,
      'La puissance est la probabilité de détecter un effet qui existe.', 'La probabilité de manquer cet effet est $\\beta = 1 - \\text{puissance}$.',
      `$\\beta = 1 - ${nb(p / 100)} = ${nb(arr(1 - p / 100, 2))}$.\n\n$${N} \\times ${nb(arr(1 - p / 100, 2))} = ${N * (100 - p) / 100}$ équipes en moyenne.\n\nElles ne se sont pas trompées dans leurs calculs : c'est le risque de deuxième espèce. Un résultat non significatif ne prouve donc pas l'absence d'effet.`);
  };
  const fauxAttendus = () => {
    const N = pick([20, 40, 60, 80, 100, 200, 400, 500, 1000]), a = pick([1, 5, 10]); if (!Number.isInteger(N * a / 100)) return fauxAttendus();
    return ex('Différences trouvées par hasard', 'Interpréter le risque alpha', `On compare $${nb(N)}$ marqueurs sanguins entre deux groupes tirés au sort dans la même population : il n'y a **aucune** vraie différence. Chaque test est fait au risque $\\alpha = ${a}$ %.\n\n**Combien de différences « significatives » attend-on en moyenne ?**`, N * a / 100,
      'Que se passe-t-il quand $H_0$ est vraie ?', 'Chaque test rejette $H_0$ à tort avec la probabilité $\\alpha$.',
      `$${nb(N)} \\times ${nb(a / 100)} = ${nb(N * a / 100)}$ différence${N * a / 100 > 1 ? 's' : ''} en moyenne.\n\nToutes sont de fausses découvertes. C'est pourquoi une étude qui teste beaucoup de critères doit abaisser son seuil ou confirmer ses résultats sur de nouvelles données.`);
  };
  const ddlTable = () => {
    const [A, B, x] = pick([['groupes sanguins', 'services', 4], ['stades de la maladie', 'traitements', 5], ['classes d\'âge', 'niveaux de douleur', 5]]), l = rnd(2, x), c = rnd(2, 5);
    return ex('Degrés de liberté d\'un tableau', 'Déterminer des degrés de liberté', `On étudie le lien entre deux variables qualitatives à l'aide d'un test du khi-deux. Le tableau croise $${l}$ ${A} et $${c}$ ${B}.\n\n**Quel est le nombre de degrés de liberté ?**`, (l - 1) * (c - 1),
      'Les totaux des lignes et des colonnes sont fixés.', '$(l - 1)(c - 1)$, sans compter la ligne ni la colonne des totaux.',
      `$(${l} - 1) \\times (${c} - 1) = ${(l - 1) * (c - 1)}$.\n\nUne fois ce nombre de cases rempli, toutes les autres se déduisent des totaux. Ce nombre ne dépend pas de l'effectif de l'étude.`);
  };
  const caseAttendue = () => {
    let a, b, c, d, N, E; do { a = 5 * rnd(4, 16); b = 5 * rnd(4, 16); c = 5 * rnd(3, 20); N = a + b; d = N - c; E = a * c / N; } while (d < 15 || a === b || arr(E, 1) !== G.roundNum(E, 8));
    return ex('Case attendue sous l\'indépendance', 'Calculer un effectif théorique', `Un essai porte sur $${N}$ patients : $${a}$ ont reçu le médicament A et $${b}$ un placebo. Au total, $${c}$ patients sont guéris.\n\n**Sous l'hypothèse « traitement et guérison sont indépendants », combien de guérisons attend-on dans le groupe du médicament A ?**`, E,
      'Si le traitement n\'a pas d\'effet, la proportion de guérisons est la même dans les deux groupes.', '$E = \\dfrac{\\text{total ligne} \\times \\text{total colonne}}{\\text{total général}}$.',
      `$E = \\dfrac{${a} \\times ${c}}{${N}} = ${nb(E)}$.\n\nAutre lecture : la proportion globale est $\\dfrac{${c}}{${N}}$, appliquée à $${a}$ patients.\n\nUn effectif théorique est une moyenne attendue : il n'a pas à être entier.`);
  };
  const jugerP = () => {
    const p = pick([0.03, 0.02, 0.04, 0.01]), q = nb(p), pc = nb(arr(100 * p, 2));
    return juger('Que dit une valeur p ? Juger des affirmations', 'Interpréter un degré de signification', `Un essai compare un médicament A à un placebo. Le test bilatéral donne $p = ${q}$. Le risque choisi avant l'essai est $\\alpha = 5$ %.`,
      () => [
        P('On rejette l\'hypothèse nulle au risque $5$ %.', true, `$${q} \\leq 0{,}05$.`),
        P(`Si le médicament n'avait aucun effet, on observerait un écart au moins aussi grand avec une probabilité de $${q}$.`, true, 'C\'est la définition de la valeur $p$ : elle est calculée en supposant $H_0$ vraie.'),
        P(`Il y a $${pc}$ % de chances que l'hypothèse nulle soit vraie.`, false, 'La valeur $p$ n\'est pas la probabilité de $H_0$ : elle est calculée en supposant $H_0$ vraie.'),
        P(`Il y a $${nb(arr(100 - 100 * p, 2))}$ % de chances que le médicament soit efficace.`, false, 'Le complément de $p$ n\'est pas la probabilité que $H_1$ soit vraie.'),
        P('Ce résultat montre que l\'effet du médicament est important pour les patients.', false, 'La valeur $p$ ne mesure pas la taille de l\'effet : avec beaucoup de patients, un effet minime devient significatif.'),
        P(`Au risque $${p > 0.01 ? 1 : 0.5}$ %, on n'aurait pas rejeté l'hypothèse nulle.`.replace('0.5', '0{,}5'), true, `$${q} > ${p > 0.01 ? '0{,}01' : '0{,}005'}$.`),
        P('L\'intervalle de confiance à $95$ % de la différence, obtenu avec le même modèle, ne contient pas $0$.', true, 'Le test bilatéral à $5$ % et l\'intervalle à $95$ % donnent alors la même conclusion.'),
        P('Une nouvelle étude identique serait significative à coup sûr.', false, 'Le résultat dépend de l\'échantillon : la puissance est inférieure à $100$ %.'),
        P('Un résultat de $p = 0{,}30$ aurait prouvé que le médicament est sans effet.', false, 'Ne pas rejeter $H_0$ n\'est pas la démontrer : l\'essai pouvait manquer de puissance.')
      ], 'La valeur $p$ se calcule en supposant quelque chose : quoi ?', '$p = P(\\text{écart au moins aussi grand} \\mid H_0 \\text{ vraie})$, et non $P(H_0 \\text{ vraie} \\mid \\text{données})$.');
  };
  const contribution = () => {
    let O, E, v; do { E = pick([8, 10, 12, 15, 16, 20, 25, 30, 40]); O = E + pick([-1, 1]) * rnd(2, 9); v = (O - E) ** 2 / E; } while (O < 1 || !clair(v, 2));
    return ex('Contribution d\'une case au khi-deux', 'Calculer un terme du khi-deux', `Dans une case d'un tableau croisé, on observe $${O}$ patients alors que l'hypothèse d'indépendance en prévoit $${E}$.\n\n**Quelle est la contribution de cette case à la statistique du khi-deux ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'On compare l\'effectif observé et l\'effectif théorique.', '$\\dfrac{(O - E)^{2}}{E}$ : on divise par l\'effectif **théorique**.',
      `$\\dfrac{(${O} - ${E})^{2}}{${E}} = \\dfrac{${(O - E) ** 2}}{${E}} ${eg(v, 2)}$.\n\nL'écart est élevé au carré : un manque et un excès de patients comptent de la même façon. Une grande contribution montre où se trouve le lien entre les variables.`);
  };
  const deuxCloches = () => {
    const [b, z] = pick([[20, 0.84], [10, 1.28], [30, 0.52], [16, 1], [40, 0.25], [5, 1.645]]), c = 1.96, d = c + z, w = 440, h = 215, X = (x) => 110 + x * 48, Y = (x, m) => 170 - 135 * Math.exp(-((x - m) ** 2) / 2);
    const li = (m, u, v) => { const p = []; for (let i = 0; i <= 50; i++) { const x = u + (v - u) * i / 50; p.push(`${R1(X(x))},${R1(Y(x, m))}`); } return p.join(' '); };
    const zone = (m, u, v, col) => `<polygon points="${R1(X(u))},170 ${li(m, u, v)} ${R1(X(v))},170" fill="${col}" fill-opacity="0.3"/>`, al = 2.5;
    let t = zone(0, c, 3.4, ROUGE) + zone(d, d - 3.2, c, BLEU) + `<polyline points="${li(0, -2.2, 3.4)}" fill="none" stroke="${ROUGE}" stroke-width="2"/><polyline points="${li(d, d - 3.2, d + 2.8)}" fill="none" stroke="${BLEU}" stroke-width="2"/>` + L(4, 170, 436, 170) + L(X(c), 14, X(c), 176, { w: 2, d: '5 4' });
    t += T(X(0), 188, 'sans effet') + T(X(d), 188, 'avec effet') + T(X(c), 206, 'seuil') + T(X(c) - 32, 158, `${b} %`, { s: 13 }) + T(X(c) + 28, 142, `${dec(al)} %`, { s: 12 });
    const q = Math.random() < 0.6;
    return ex(q ? 'Lire la puissance sur deux cloches' : 'Lire le risque bêta sur deux cloches', 'Interpréter les risques d\'erreur', `La courbe de gauche donne la loi de la statistique de test si le traitement est sans effet ($H_0$), celle de droite s'il a l'effet attendu ($H_1$). On rejette $H_0$ à droite du seuil.${svg(w, h, `Deux courbes en cloche. Gauche : sans effet. Droite : avec effet. Seuil vertical entre les deux. Aire sous la courbe de gauche, à droite du seuil : ${dec(al)} %. Aire sous la courbe de droite, à gauche du seuil : ${b} %.`, t)}**${q ? 'Quelle est la puissance du test, en pourcentage ?' : 'Quel est le risque de deuxième espèce $\\beta$, en pourcentage ?'}**`, q ? 100 - b : b,
      `${q ? 'La puissance' : 'Le risque $\\beta$'} se lit sur la courbe de droite, celle où l'effet existe.`, 'À gauche du seuil, on ne rejette pas $H_0$ ; à droite, on la rejette.',
      `Si l'effet existe, la statistique suit la courbe de droite. Une aire de $${b}$ % se trouve à gauche du seuil : on y manque l'effet, c'est $\\beta = ${b}$ %.\n\n${q ? `La puissance est l'aire restante : $100 - ${b} = ${100 - b}$ %.` : `La puissance vaut $100 - ${b} = ${100 - b}$ %.`}\n\nL'autre aire, $${nb(al)}$ %, est le risque de rejeter $H_0$ à tort de ce côté. Déplacer le seuil vers la gauche diminuerait $\\beta$, mais augmenterait $\\alpha$.`);
  };
  const choisirTest = () => juger('Quel test choisir ? Juger des propositions', 'Choisir un test statistique', 'Une équipe prépare l\'analyse de plusieurs études et associe un test à chacune.',
    () => [
      P('Comparer le pourcentage de guérisons dans deux groupes de $200$ patients : test du khi-deux.', true, 'Deux variables qualitatives (groupe, guérison) et de grands effectifs.'),
      P('Comparer la pression moyenne de deux groupes indépendants de $80$ patients : test $Z$ de comparaison de deux moyennes.', true, 'Variable quantitative, deux groupes indépendants, grands échantillons.'),
      P('Comparer la fréquence cardiaque des mêmes $12$ sujets avant et après un effort : test de Student apparié.', true, 'Chaque sujet est son propre témoin : on teste la moyenne des différences, supposées normales.'),
      P('Comparer le poids moyen à la naissance de $100$ nouveau-nés à la moyenne nationale connue : test d\'une moyenne par rapport à une référence.', true, 'Un seul échantillon, comparé à une valeur fixée.'),
      P('Rechercher un lien entre groupe sanguin (A, B, AB, O) et une maladie : khi-deux à $3$ degrés de liberté.', true, 'Tableau à $4$ colonnes et $2$ lignes : $(4 - 1)(2 - 1) = 3$.'),
      P('Comparer la glycémie des mêmes $15$ patients avant et après un traitement : test de Student pour deux groupes indépendants.', false, 'Les deux séries viennent des mêmes patients : il faut un test apparié.'),
      P('Comparer deux groupes de $10$ patients sur un score très dissymétrique : test $Z$ de deux moyennes.', false, 'Petits effectifs et distribution non normale : on utilise plutôt un test sur les rangs.'),
      P('Comparer un pourcentage de rechutes entre deux groupes quand un effectif théorique vaut $2$ : test du khi-deux.', false, 'La condition n\'est pas remplie : tous les effectifs théoriques doivent être au moins égaux à $5$.'),
      P('Comparer les durées moyennes de séjour de deux services de $60$ patients : test du khi-deux.', false, 'La durée est quantitative : on compare des moyennes, pas des effectifs.'),
      P('Rechercher un lien entre deux variables en faisant un khi-deux sur un tableau de pourcentages.', false, 'Le khi-deux se calcule sur des effectifs : les pourcentages perdent la taille de l\'échantillon.')
    ], 'Pour chaque étude : variable qualitative ou quantitative ? Groupes indépendants ou appariés ? Quels effectifs ?', 'Effectifs dans un tableau : khi-deux. Moyennes : test $Z$ ou de Student. Mêmes sujets : test apparié.');
  const jugerTest = () => {
    let m0, s, n, m, es, z; do { m0 = pick([70, 80, 100, 120, 140]); s = pick([8, 10, 12, 15, 18, 20]); n = pick([36, 64, 100, 144, 225]); m = m0 + pick([-1, 1]) * rnd(1, 6); es = s / Math.sqrt(n); z = (m - m0) / es; } while (arr(es, 2) !== G.roundNum(es, 8) || !clair(z, 2) || Math.abs(Math.abs(z) - 1.96) < 0.1 || Math.abs(Math.abs(z) - 2.58) < 0.1 || Math.abs(z) > 5);
    const Z = Math.abs(z), r = Z > 1.96;
    return juger('Tester une moyenne : juger des affirmations', 'Mener un test bilatéral', `La moyenne de référence d'un paramètre est $\\mu_0 = ${m0}$. Chez $${n}$ patients tirés au sort, on trouve une moyenne de $${m}$ et un écart type $s = ${s}$. On fait un test bilatéral. Calculatrice utile.`,
      () => [
        C((y) => `L'erreur standard de la moyenne est $${y}$.`, es, [s, arr(s / n, 3)], `$\\dfrac{${s}}{\\sqrt{${n}}} = ${nb(es)}$.`),
        C((y) => `La statistique de test vaut environ $${y}$.`, arr(z, 2), [arr((m - m0) / s, 2), arr(z * 2, 2)], `$Z = \\dfrac{${m} - ${m0}}{${nb(es)}} ${eg(z, 2)}$.`),
        P('On rejette $H_0$ au risque $5$ %.', r, `$|Z| ${eg(Z, 2)}$, ${r ? 'supérieur' : 'inférieur'} à $1{,}96$.`),
        P('On rejette $H_0$ au risque $1$ %.', Z > 2.58, `$|Z| ${eg(Z, 2)}$, ${Z > 2.58 ? 'supérieur' : 'inférieur'} à $2{,}58$.`),
        P(`L'intervalle de confiance à $95$ % de la moyenne contient $${m0}$.`, !r, `${r ? 'On rejette' : 'On ne rejette pas'} « $\\mu = ${m0}$ » au risque $5$ % : la valeur est ${r ? 'hors de' : 'dans'} l'intervalle.`),
        P('Avec quatre fois plus de patients et les mêmes moyenne et écart type, $Z$ serait multipliée par $2$.', true, 'L\'erreur standard serait divisée par $\\sqrt{4} = 2$.'),
        P(`L'hypothèse nulle est « la moyenne de l'échantillon vaut $${m0}$ ».`, false, `Elle porte sur la population : $\\mu = ${m0}$. La moyenne de l'échantillon, elle, est connue : $${m}$.`)
      ], 'Calcule d\'abord l\'erreur standard, puis la statistique.', '$Z = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$, comparée à $1{,}96$ (risque $5$ %) ou à $2{,}58$ (risque $1$ %).');
  };
  const zDeuxProp = () => {
    let n1, n2, a, b, f, z; do { n1 = pick([100, 150, 200, 250, 300]); n2 = pick([100, 150, 200, 250, 300]); a = arr(n1 * rnd(15, 60) / 100); b = arr(n2 * rnd(15, 60) / 100); f = (a + b) / (n1 + n2); z = (a / n1 - b / n2) / Math.sqrt(f * (1 - f) * (1 / n1 + 1 / n2)); } while (z < 0.8 || z > 4.5 || !clair(z, 2) || arr(f, 3) !== G.roundNum(f, 8) || Math.abs(z - 1.96) < 0.08 || arr(a / n1, 3) !== a / n1 || arr(b / n2, 3) !== b / n2);
    return ex('Comparer deux proportions', 'Mener un test sur deux proportions', `Dans un essai, $${a}$ patients sur $${n1}$ sont soulagés avec le médicament A, et $${b}$ sur $${n2}$ avec le placebo.\n\n**Calcule la statistique $Z$ du test d'égalité des deux proportions (médicament A moins placebo).**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(z, 2),
      'Sous $H_0$, les deux groupes ont la même proportion : estime-la en réunissant tous les patients.', '$Z = \\dfrac{f_1 - f_2}{\\sqrt{f(1 - f)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$, où $f$ est la proportion commune.',
      `Proportions : $f_1 = \\dfrac{${a}}{${n1}} = ${nb(a / n1)}$ et $f_2 = \\dfrac{${b}}{${n2}} = ${nb(b / n2)}$.\n\nProportion commune : $f = \\dfrac{${a} + ${b}}{${n1} + ${n2}} = ${nb(f)}$.\n\nErreur standard : $\\sqrt{${nb(f)} \\times ${nb(arr(1 - f, 4))} \\times \\left(\\frac{1}{${n1}} + \\frac{1}{${n2}}\\right)} ${eg(Math.sqrt(f * (1 - f) * (1 / n1 + 1 / n2)), 4)}$.\n\n$Z = \\dfrac{${nb(a / n1)} - ${nb(b / n2)}}{\\text{erreur standard}} ${eg(z, 2)}$.\n\n${z > 1.96 ? '$Z > 1{,}96$ : la différence est significative au risque $5$ % (test bilatéral).' : '$Z < 1{,}96$ : la différence n\'est pas significative au risque $5$ % (test bilatéral).'}`);
  };
  const apparie = () => {
    let d, n, m, s, t; do { n = 5; d = Array.from({ length: n }, () => rnd(-3, 12)); m = d.reduce((a, b) => a + b, 0) / n; s = Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)); t = m / (s / Math.sqrt(n)); } while (!Number.isInteger(m) || m < 2 || s < 1.5 || !clair(t, 2) || t > 9 || Math.abs(t - 2.78) < 0.1 || d.includes(0));
    const av = d.map(() => 2 * rnd(66, 80)), ap = av.map((x, i) => x - d[i]), S = d.reduce((a, b) => a + (b - m) ** 2, 0);
    return ex('Avant et après, chez les mêmes patients', 'Mener un test apparié', `On mesure la pression systolique (en mmHg) de $5$ patients avant et après un mois de traitement par le médicament A. Les différences suivent une loi normale.\n\n| Patient | 1 | 2 | 3 | 4 | 5 |\n| --- | --- | --- | --- | --- | --- |\n| Avant | ${av.map((x) => `$${x}$`).join(' | ')} |\n| Après | ${ap.map((x) => `$${x}$`).join(' | ')} |\n\n**Calcule la statistique $t$ du test apparié (différences avant moins après).**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(t, 2),
      'Remplace les deux séries par une seule : celle des différences.', '$t = \\dfrac{\\bar{d}}{s_d/\\sqrt{n}}$, où $s_d$ est l\'écart type des différences (diviseur $n - 1$).',
      `Différences : ${d.map((x) => `$${x}$`).join(', ')}. Leur moyenne est $\\bar{d} = ${m}$.\n\nSomme des carrés des écarts à $${m}$ : $${S}$, donc $s_d = \\sqrt{\\dfrac{${S}}{4}} ${eg(s, 3)}$.\n\n$t = \\dfrac{${m}}{s_d/\\sqrt{5}} ${eg(t, 2)}$, à comparer à $2{,}78$ ($4$ degrés de liberté, risque $5$ %) : la baisse ${t > 2.78 ? 'est' : 'n\'est pas'} significative.\n\nTraiter les deux séries comme indépendantes ferait perdre l'avantage de l'appariement : chaque patient est son propre témoin. Sans groupe témoin, une baisse peut aussi venir d'une autre cause que le médicament.`);
  };
  const chaineTest = () => {
    const [s1, n1, s2, n2, es] = pick([[12, 100, 16, 100, 2], [15, 100, 20, 100, 2.5], [16, 100, 12, 100, 2], [9, 100, 12, 100, 1.5], [18, 100, 24, 100, 3]]), k = pick([1.5, 2, 2.4, 3, 1.2]), d = arr(es * k, 3), m2 = pick([120, 125, 130, 140]);
    if (!Number.isInteger(d)) return chaineTest();
    return travail({
      sujet: 'comparaison de deux moyennes', corriger: Math.random() < 0.5 && '**Quelle est la bonne valeur de $Z$ ?**',
      intro: `Deux groupes indépendants de $100$ patients : moyenne $${m2 + d}$ et écart type $${s1}$ dans le premier, moyenne $${m2}$ et écart type $${s2}$ dans le second. On calcule la statistique $Z$ de comparaison des moyennes.`,
      etapes: [
        { juste: () => arr(s1 * s1 / 100, 4), faux: () => arr(s1 / 100, 4), dire: (v, f) => (f ? `variance de la première moyenne : $${s1} \\div 100 = ${nb(v[0])}$` : `variance de la première moyenne : $${s1}^{2} \\div 100 = ${nb(v[0])}$`), pourquoi: 'On divise la **variance**, $s^{2}$, par l\'effectif, et non l\'écart type.' },
        { juste: () => arr(s2 * s2 / 100, 4), dire: (v) => `variance de la seconde moyenne : $${s2}^{2} \\div 100 = ${nb(v[1])}$` },
        { juste: (v) => arr(Math.sqrt(v[0] + v[1]), 3), faux: (v) => arr(v[0] + v[1], 3), dire: (v, f) => (f ? `erreur standard de la différence : $${nb(v[0])} + ${nb(v[1])} = ${nb(v[2])}$` : `erreur standard de la différence : $\\sqrt{${nb(v[0])} + ${nb(v[1])}} ${eg(Math.sqrt(v[0] + v[1]), 3)}$`), pourquoi: 'La somme des variances est une variance : il manque la **racine carrée**.' },
        { juste: (v) => arr(d / v[2], 2), faux: (v) => arr(d / (s1 + s2), 2), dire: (v, f) => (f ? `$Z = ${d} \\div (${s1} + ${s2}) ${eg(d / (s1 + s2), 2)}$` : `$Z = ${d} \\div ${nb(v[2])} ${eg(d / v[2], 2)}$`), pourquoi: 'On divise par l\'erreur standard de la différence, pas par la somme des écarts types.' }
      ],
      indice: 'Vérifie si chaque ligne manipule une variance ou un écart type.', indice2: '$Z = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^{2}}{n_1} + \\frac{s_2^{2}}{n_2}}}$.',
      controle: `$|Z| = ${nb(k)}$, ${k > 1.96 ? 'supérieur à $1{,}96$ : la différence est significative au risque $5$ %' : 'inférieur à $1{,}96$ : la différence n\'est pas significative au risque $5$ %'}.`
    });
  };
  const ordreTest = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Conduire un test dans le bon ordre', competence: 'Ordonner une démarche', sujet: 'On veut savoir si un médicament A modifie la glycémie moyenne, au risque $5$ %.',
    etapes: ['On formule $H_0$ (« pas de modification de la moyenne ») et $H_1$ (« modification »), et on fixe $\\alpha = 5$ %.', 'On recueille les données prévues, puis on vérifie les conditions du test.', 'En supposant $H_0$ vraie, on calcule la statistique de test.', 'On la compare au seuil correspondant à $\\alpha$ et on décide de rejeter ou non $H_0$.', 'On interprète cette décision : taille de l\'effet, intervalle de confiance, intérêt pour les patients.'],
    retenir: 'Choisir $H_1$ ou $\\alpha$ après avoir vu les données fausse le risque d\'erreur.', indice: 'Les hypothèses et le risque se fixent avant de voir les données.'
  }) : G._orderQuestion({
    titre: 'Rédiger un test du khi-deux', competence: 'Ordonner une démarche', sujet: 'Un tableau à $2$ lignes et $2$ colonnes croise un traitement et une guérison. On teste leur indépendance au risque $5$ %.',
    etapes: ['On pose $H_0$ : le traitement et la guérison sont indépendants.', 'Sous $H_0$, on calcule les effectifs théoriques à partir des totaux.', 'On vérifie que tous ces effectifs théoriques sont au moins égaux à $5$.', 'On additionne les quatre termes $\\dfrac{(O - E)^{2}}{E}$.', 'On compare la somme à $3{,}84$ ($1$ degré de liberté) et on conclut.'],
    retenir: 'La condition porte sur les effectifs théoriques, pas sur les effectifs observés.', indice: 'La condition ne peut être vérifiée qu\'après un premier calcul.'
  }));
  const jugerPuissance = () => {
    const a = pick([80, 90]);
    return juger('Risques et puissance : juger des affirmations', 'Relier alpha, bêta et puissance', `Un essai est prévu avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $${a}$ % pour détecter une baisse moyenne de $5$ mmHg.`,
      () => [
        P(`Si la vraie baisse est de $5$ mmHg, l'essai a $${100 - a}$ % de risque de ne pas la détecter.`, true, `$\\beta = 1 - ${nb(a / 100)} = ${nb(arr(1 - a / 100, 2))}$.`),
        P('Si le médicament n\'a aucun effet, l\'essai a $5$ % de risque de conclure à une différence.', true, 'C\'est la définition du risque $\\alpha$.'),
        P('Si la vraie baisse est de $8$ mmHg, la puissance est plus élevée.', true, 'Un effet plus grand est plus facile à détecter.'),
        P('Si la vraie baisse est de $2$ mmHg, la puissance est la même, puisqu\'elle est fixée par le protocole.', false, 'La puissance dépend de l\'effet réel : elle est plus faible pour un effet plus petit.'),
        P('Passer à $\\alpha = 1$ % avec le même effectif augmenterait la puissance.', false, 'Le seuil deviendrait plus exigeant : on détecterait moins souvent un vrai effet.'),
        P('Inclure davantage de patients augmenterait la puissance sans changer $\\alpha$.', true, 'L\'erreur standard diminue, donc un même effet donne une statistique plus grande.'),
        P('$\\alpha + \\beta = 1$.', false, '$\\alpha$ se calcule quand $H_0$ est vraie et $\\beta$ quand $H_1$ est vraie : leur somme n\'a pas à valoir $1$.'),
        P(`Si l'essai est significatif, le médicament a $${a}$ % de chances d'être efficace.`, false, 'La puissance est une probabilité calculée en supposant l\'effet réel, pas la probabilité que l\'effet soit réel.'),
        P('Une mesure plus précise de la pression, donc moins dispersée, augmenterait la puissance.', true, 'Diminuer $\\sigma$ diminue l\'erreur standard.')
      ], 'Pour chaque phrase, demande-toi si l\'on suppose que l\'effet existe ou non.', '$\\alpha = P(\\text{rejeter } H_0 \\mid H_0)$ et puissance $= P(\\text{rejeter } H_0 \\mid H_1)$.');
  };
  const puissCalc = () => {
    let s, n, es, d, z, v; do { s = pick([10, 12, 15, 16, 20]); n = pick([25, 36, 64, 100, 144]); es = s / Math.sqrt(n); d = rnd(2, 9); z = d / es - 1.645; v = PH(z); } while (arr(es, 2) !== G.roundNum(es, 8) || arr(d / es, 2) !== G.roundNum(d / es, 8) || !clair(v, 2) || v < 0.3 || v > 0.98 || z < 0.05);
    const zz = arr(z, 2), t = arr(d / es, 2);
    if (arr(PH3(zz), 2) !== arr(v, 2) || arr(1.645 * es, 3) !== arr(1.645 * es, 5)) return puissCalc();
    return ex('Calculer la puissance d\'un test', 'Calculer une puissance', `Une variable a pour écart type $\\sigma = ${s}$. Avec $${n}$ patients, on teste $H_0$ : $\\mu = 0$ contre $H_1$ : $\\mu > 0$ au risque $5$ % : on rejette $H_0$ si $Z = \\dfrac{\\bar{X}}{\\sigma/\\sqrt{n}} > 1{,}645$.\n\n${tabPhi([zz, arr(zz + 0.4, 2), 1.645])}\n\n**Quelle est la puissance du test si la vraie moyenne est $\\mu = ${d}$ ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Si $\\mu = ' + d + '$, quelle est la loi de $Z$ ?', `$Z$ suit alors une loi normale d'écart type $1$, centrée sur $\\dfrac{${d}}{\\sigma/\\sqrt{n}}$.`,
      `Erreur standard : $\\dfrac{${s}}{\\sqrt{${n}}} = ${nb(es)}$.\n\nSi $\\mu = ${d}$, $Z$ suit une loi normale de moyenne $\\dfrac{${d}}{${nb(es)}} = ${nb(t)}$ et d'écart type $1$.\n\nPuissance : $P(Z > 1{,}645) = 1 - \\Phi(1{,}645 - ${nb(t)}) = \\Phi(${nb(arr(t - 1.645, 3))}) \\approx ${nb(arr(v, 2))}$.\n\nLe risque de manquer cet effet est donc d'environ $${nb(arr(1 - arr(v, 2), 2))}$. On ${v >= 0.8 ? 'atteint' : 'n\'atteint pas'} la puissance de $80$ % souvent visée.`);
  };
  const nMini = () => {
    const [z, p] = pick([[0.84, 80], [1.28, 90]]), s = pick([8, 10, 12, 15, 20]), d = pick([2, 3, 4, 5]), x = ((1.96 + z) * s / d) ** 2;
    if (x < 12 || Math.abs(x - Math.round(x)) < 0.02) return nMini();
    const n = Math.ceil(x);
    return ex('Nombre de patients pour une puissance donnée', 'Planifier un essai', `On veut tester si un médicament A modifie une moyenne connue, avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $${p}$ %. L'écart type est $${s}$ et l'on veut détecter un écart de $${d}$ unités. L'effectif minimal vérifie $n \\geq \\left(\\dfrac{(1{,}96 + ${nb(z)})\\,\\sigma}{\\delta}\\right)^{2}$.\n\n**Combien de patients faut-il au minimum ?**\n\n*Calculatrice utile.*`, n,
      'Repère $\\sigma$ et $\\delta$ dans l\'énoncé.', 'Calcule le quotient, élève-le au carré, puis arrondis à l\'entier supérieur.',
      `$\\dfrac{(1{,}96 + ${nb(z)}) \\times ${s}}{${d}} = \\dfrac{${nb(arr(1.96 + z, 2))} \\times ${s}}{${d}} ${eg((1.96 + z) * s / d, 3)}$.\n\nAu carré : environ $${nb(arr(x, 2))}$, donc $n = ${n}$ patients.\n\nOn arrondit toujours vers le haut : avec un patient de moins, la puissance visée ne serait pas atteinte. Détecter un écart deux fois plus petit demanderait environ quatre fois plus de patients.`, { placeholder: 'Un entier' });
  };
  const bonferroni = () => {
    const k = pick([4, 5, 8, 10, 20, 25]), v = 5 / k, w = 1 - 0.95 ** k, a = Math.random() < 0.5; if (!clair(w, 2)) return bonferroni();
    return a ? ex('Corriger un seuil pour plusieurs tests', 'Corriger des tests multiples', `Un essai compare deux groupes sur $${k}$ critères. On veut que le risque de déclarer au moins une différence à tort, sur l'ensemble des tests, ne dépasse pas $5$ %. On utilise la correction de Bonferroni.\n\n**À quel risque, en pourcentage, faut-il faire chaque test ?**`, v, 'On répartit le risque total entre tous les tests.', 'Bonferroni : on divise $\\alpha$ par le nombre de tests.',
      `$\\dfrac{5}{${k}} = ${nb(v)}$ %.\n\nSans correction, si les tests étaient indépendants, le risque d'au moins une fausse découverte serait $1 - 0{,}95^{${k}} \\approx ${nb(arr(w, 2))}$.\n\nLa correction a un prix : chaque test, plus exigeant, a moins de puissance. Mieux vaut choisir un seul critère principal avant l'essai.`)
      : ex('Risque global de plusieurs tests', 'Mesurer l\'effet des tests multiples', `Un essai compare deux groupes sur $${k}$ critères indépendants, chacun au risque $5$ %. Le traitement n'a aucun effet.\n\n**Quelle est la probabilité de trouver au moins une différence « significative » ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(w, 2), 'Calcule d\'abord la probabilité de n\'en trouver aucune.', 'Les tests sont indépendants : $0{,}95$ élevé à la puissance du nombre de tests, puis le contraire.',
        `Aucune fausse découverte : $0{,}95^{${k}}$.\n\nAu moins une : $1 - 0{,}95^{${k}} \\approx ${nb(arr(w, 2))}$.\n\nMettre en avant le seul critère « significatif » parmi $${k}$ est donc trompeur. Avec la correction de Bonferroni, chaque test se ferait au risque de $${nb(v)}$ %.`);
  };
  const khi2 = () => {
    let a, b, c, d, N, k; do { [a, b, c, d] = [rnd(6, 45), rnd(6, 45), rnd(6, 45), rnd(6, 45)]; const x = pick([40, 50, 60, 80]), y = pick([40, 50, 60, 80]); b = x - a; d = y - c; N = x + y; k = b > 0 && d > 0 ? N * (a * d - b * c) ** 2 / ((a + b) * (c + d) * (a + c) * (b + d)) : 0; } while (b < 5 || d < 5 || k < 0.8 || k > 14 || !clair(k, 2) || Math.abs(k - 3.84) < 0.15 || Math.min((a + b) * (a + c), (a + b) * (b + d), (c + d) * (a + c), (c + d) * (b + d)) / N < 5 || arr((a + b) * (a + c) / N, 2) !== G.roundNum((a + b) * (a + c) / N, 8));
    const E = [(a + b) * (a + c) / N, (a + b) * (b + d) / N, (c + d) * (a + c) / N, (c + d) * (b + d) / N].map((x) => arr(x, 4)), e = Math.abs(a - E[0]);
    return ex('Khi-deux complet sur quatre cases', 'Mener un test du khi-deux', `Un essai compare deux traitements.\n\n| | Guéris | Non guéris |\n| --- | --- | --- |\n| Médicament A | $${a}$ | $${b}$ |\n| Médicament B | $${c}$ | $${d}$ |\n\n**Calcule la statistique du khi-deux, sans correction de continuité.**\n\n*Calculatrice utile. Garder les valeurs exactes jusqu'au bout, puis arrondir au centième.*`, arr(k, 2),
      'Calcule d\'abord les totaux, puis les quatre effectifs théoriques.', 'Sur un tableau $2 \\times 2$, l\'écart $|O - E|$ est le même dans les quatre cases.',
      `Totaux : lignes $${a + b}$ et $${c + d}$, colonnes $${a + c}$ et $${b + d}$, ensemble $${N}$.\n\nEffectifs théoriques : ${E.map((x) => `$${nb(x)}$`).join(', ')} (tous au moins égaux à $5$).\n\nÉcart commun : $|${a} - ${nb(E[0])}| = ${nb(arr(e, 4))}$.\n\n$\\chi^{2} = ${nb(arr(e, 4))}^{2} \\times \\left(${E.map((x) => `\\frac{1}{${nb(x)}}`).join(' + ')}\\right) ${eg(k, 2)}$.\n\n${k > 3.84 ? 'Cette valeur dépasse $3{,}84$ : au risque $5$ %, la guérison dépend du traitement.' : 'Cette valeur est inférieure à $3{,}84$ : au risque $5$ %, on ne met pas en évidence de différence.'}`);
  };

  // ===================================================================== pass-08 : épidémiologie, survie
  const persAnnees = () => {
    let l, S, k; do { l = [0, 1, 2].map(() => [10 * rnd(2, 30), pick([1, 2, 3, 4, 5, 8, 10])]); S = l.reduce((s, [n, t]) => s + n * t, 0); k = rnd(2, 20); } while (new Set(l.map((x) => x[1])).size < 3 || arr(1000 * k / S, 1) !== G.roundNum(1000 * k / S, 8));
    return ex('Taux d\'incidence en personnes-années', 'Calculer un taux d\'incidence', `Dans une cohorte, ${l.map(([n, t], i) => `$${n}$ personnes ont été suivies $${t}$ an${t > 1 ? 's' : ''}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}. On a observé $${k}$ nouveaux cas en tout.\n\n**Quel est le taux d'incidence, en cas pour $1\\,000$ personnes-années ?**`, 1000 * k / S,
      'Les personnes n\'ont pas toutes été suivies aussi longtemps : calcule le temps total de suivi.', 'Temps total $=$ somme des produits (nombre de personnes $\\times$ durée).',
      `Temps de suivi : $${l.map(([n, t]) => `${n} \\times ${t}`).join(' + ')} = ${nb(S)}$ personnes-années.\n\nTaux : $\\dfrac{${k}}{${nb(S)}} \\times 1\\,000 = ${nb(1000 * k / S)}$ cas pour $1\\,000$ personnes-années.\n\nDiviser par le nombre de personnes ignorerait la durée de suivi.`);
  };
  const evites = () => {
    let r0, r1, N; do { r0 = rnd(4, 30); r1 = r0 - rnd(1, Math.min(12, r0 - 1)); N = pick([100, 200, 500, 1000, 2000]); } while (!Number.isInteger(N * (r0 - r1) / 100));
    const n = N * (r0 - r1) / 100;
    return ex('Événements évités', 'Utiliser une différence de risques', `Le risque de récidive en un an est de $${r0}$ % avec le traitement habituel et de $${r1}$ % avec le médicament A.\n\n**Combien de récidives évite-t-on en moyenne en donnant le médicament A à $${nb(N)}$ patients, plutôt que le traitement habituel ?**`, n,
      'Combien de récidives attend-on dans chaque cas ?', 'La différence de risques s\'applique au nombre de patients traités.',
      `Différence de risques : $${r0} - ${r1} = ${r0 - r1}$ points de pourcentage.\n\n$${nb(N)} \\times ${nb((r0 - r1) / 100)} = ${nb(n)}$ récidive${n > 1 ? 's' : ''} évitée${n > 1 ? 's' : ''}.\n\nDire que le risque relatif est de $${nb(arr(r1 / r0, 2))}$ environ ne suffit pas : le bénéfice concret dépend du risque de départ.`);
  };
  /** Courbe de survie en escalier : marches [[temps, survie]…], survie en dixièmes ou vingtièmes */
  const kmCourbe = (m, xm, px, nom = 'Survie') => {
    const g = repere(xm, px, 1, 0.1, 'mois', nom), p = [[0, 1], ...m]; let b = g.b;
    p.forEach(([t, s], i) => { const f = i + 1 < p.length ? p[i + 1][0] : xm; b += L(g.X(t), g.Y(s), g.X(f), g.Y(s), { c: BLEU, w: 2.5 }); if (i) b += L(g.X(t), g.Y(p[i - 1][1]), g.X(t), g.Y(s), { c: BLEU, w: 2.5 }); });
    return svg(g.w, g.h, `Courbe de survie en escalier, temps en mois de 0 à ${xm}. Survie 1 au départ, puis ${m.map(([t, s]) => `${dec(s)} à partir de ${t} mois`).join(', ')}.`, b);
  };
  const marches = () => { const px = pick([2, 3, 4, 6]), t = melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((a, b) => a - b); let s = 10; const m = t.map((x) => { s -= rnd(1, 2); return [x * px, s / 10]; }); return m[4][1] < 0.45 && m[4][1] > 0.05 ? [m, 10 * px, px] : marches(); };
  const lireKM = () => {
    const [m, xm, px] = marches(), i = rnd(0, 3), t = m[i][0] + px / 2 < m[i + 1][0] ? m[i][0] + px / 2 : m[i][0], s = m[i][1], a = Math.random() < 0.5;
    const te = nb(t);
    return ex('Lire une probabilité de survie', 'Lire une courbe de Kaplan-Meier', `La courbe donne la proportion estimée de patients sans rechute en fonction du temps (en mois).${kmCourbe(m, xm, px, 'Sans rechute')}**Quelle est la probabilité estimée ${a ? `de ne pas avoir rechuté à $${te}$ mois` : `d'avoir rechuté au cours des $${te}$ premiers mois`} ?**`, a ? s : arr(1 - s, 1),
      `Repère $${te}$ mois sur l'axe horizontal, puis lis la hauteur de la courbe.`, a ? 'À l\'endroit d\'une marche, la valeur est celle du bas de la marche.' : 'La courbe donne la proportion **sans** rechute : prends le complément à $1$.',
      `À $${te}$ mois, la courbe est à la hauteur $${nb(s)}$${m.some((x) => x[0] === t) ? ' (en bas de la marche, car l\'événement a eu lieu)' : ''}.\n\n${a ? `La probabilité estimée de ne pas avoir rechuté est donc $${nb(s)}$.` : `La probabilité estimée d'avoir rechuté est $1 - ${nb(s)} = ${nb(arr(1 - s, 1))}$.`}\n\nEntre deux marches, la courbe est horizontale : aucune rechute n'a été observée dans cet intervalle.`);
  };
  const medianeKM = () => {
    const [m, xm, px] = marches(), k = m.find((x) => x[1] <= 0.5);
    return ex('Médiane de survie sur une courbe', 'Lire une médiane de survie', `La courbe donne la survie estimée d'un groupe de patients en fonction du temps (en mois). La **médiane de survie** est le premier temps où cette survie est inférieure ou égale à $0{,}5$.${kmCourbe(m, xm, px)}**Quelle est la médiane de survie, en mois ?**`, k[0],
      'Repère la hauteur $0{,}5$ sur l\'axe vertical.', 'Suis la courbe depuis la gauche : à quelle date descend-elle à cette hauteur, ou au-dessous ?',
      `Avant $${k[0]}$ mois, la courbe est au-dessus de $0{,}5$. À $${k[0]}$ mois, elle descend à $${nb(k[1])}$.\n\nMédiane : $${k[0]}$ mois.\n\nOn estime donc que la moitié des patients au moins ont eu l'événement à cette date. Contrairement à la moyenne, la médiane se lit même si certains patients n'ont pas encore eu l'événement à la fin de l'étude.`);
  };
  const jugerCohorte = () => {
    let n1, n0, a, c, r1, r0; do { n1 = pick([200, 400, 500, 1000]); n0 = pick([200, 400, 500, 1000]); r1 = rnd(6, 30) / 100; r0 = rnd(2, 15) / 100; a = arr(n1 * r1, 6); c = arr(n0 * r0, 6); } while (r1 <= r0 || !Number.isInteger(a) || !Number.isInteger(c) || !clair(r1 / r0, 2) || arr(r1 / r0, 2) < 1.2 || a === c);
    const rr = arr(r1 / r0, 2), or = a * (n0 - c) / ((n1 - a) * c), pc = (x) => arr(100 * x, 2); if (!clair(or, 2) || arr(or, 2) === rr) return jugerCohorte();
    return juger('Lire une cohorte : juger des affirmations', 'Calculer et interpréter des risques', `Une cohorte suit pendant dix ans $${nb(n1)}$ fumeurs et $${nb(n0)}$ non-fumeurs. Une maladie apparaît chez $${a}$ fumeurs et $${c}$ non-fumeurs. Calculatrice utile.`,
      () => [
        C((y) => `Le risque sur dix ans est de $${y}$ % chez les fumeurs.`, pc(r1), [arr(100 * a / (a + c), 1), pc(r0)], `$\\dfrac{${a}}{${nb(n1)}} = ${nb(r1)}$.`),
        C((y) => `Le risque relatif est d'environ $${y}$.`, rr, [arr(a / c, 2), arr(r1 - r0, 2)], `$\\dfrac{${nb(r1)}}{${nb(r0)}} ${eg(r1 / r0, 2)}$.`),
        C((y) => `La différence de risques est de $${y}$ points de pourcentage.`, arr(100 * (r1 - r0), 2), [arr(100 * (rr - 1), 2), pc(r1)], `$${nb(pc(r1))} - ${nb(pc(r0))} = ${nb(arr(100 * (r1 - r0), 2))}$.`),
        C((y) => `L'odds ratio est d'environ $${y}$.`, arr(or, 2), [arr(1 / or, 2), arr(a / c, 2)], `$\\dfrac{${a} \\times ${n0 - c}}{${n1 - a} \\times ${c}} ${eg(or, 2)}$.`),
        P('Cette étude permet de calculer un risque relatif.', true, 'On est parti de l\'exposition et on a suivi les personnes : les risques ont un sens.'),
        P('L\'étude prouve à elle seule que le tabac cause cette maladie.', false, 'Les fumeurs peuvent différer des non-fumeurs par d\'autres facteurs. Une association ne suffit pas à établir une cause.')
      ], 'Calcule d\'abord le risque dans chaque groupe.', '$RR = \\dfrac{R_1}{R_0}$, $DR = R_1 - R_0$, $OR = \\dfrac{ad}{bc}$.');
  };
  const etapeKM = () => {
    let S, n, d, v; do { S = pick([0.9, 0.8, 0.75, 0.7, 0.6, 0.5, 0.96]); n = pick([8, 10, 12, 15, 16, 20, 24, 25, 40]); d = rnd(1, 3); v = S * (1 - d / n); } while (arr(v, 3) !== G.roundNum(v, 8));
    const c = rnd(1, 4);
    return ex('Une étape de la méthode de Kaplan-Meier', 'Mettre à jour une survie', `Juste avant le $${rnd(6, 24)}$e mois, la survie estimée est $${nb(S)}$. À ce moment, $${n + c}$ patients n'ont pas encore eu l'événement, mais $${c}$ d'entre eux ${c > 1 ? 'ont' : 'a'} déjà quitté l'étude. Parmi les patients **encore suivis**, $${d}$ ${d > 1 ? 'ont' : 'a'} l'événement ce mois-là.\n\n**Quelle est la nouvelle survie estimée ?**`.replace(/\$(\d+)\$e mois/, '$1e mois'), v,
      'Combien de patients étaient réellement observables à cette date ?', 'Nouvelle survie $=$ ancienne survie $\\times \\left(1 - \\dfrac{\\text{événements}}{\\text{sujets encore suivis}}\\right)$.',
      `Patients encore suivis : $${n + c} - ${c} = ${n}$.\n\nProportion qui passe cette date sans événement : $1 - \\dfrac{${d}}{${n}} = \\dfrac{${n - d}}{${n}}$.\n\nNouvelle survie : $${nb(S)} \\times \\dfrac{${n - d}}{${n}} = ${nb(v)}$.\n\nCompter les patients censurés parmi les sujets à risque ferait croire que la survie est meilleure qu'elle ne l'est.`);
  };
  const jugerSchema = () => juger('Schémas d\'étude et biais : juger des affirmations', 'Critiquer un protocole', 'Un comité de lecture examine plusieurs protocoles.',
    () => [
      P('Partir de $100$ malades et de $200$ témoins, puis relever leur exposition passée, est une étude cas-témoins.', true, 'On part de la maladie et on remonte vers l\'exposition.'),
      P('Dans un essai, le tirage au sort équilibre en moyenne les facteurs de confusion, même inconnus.', true, 'C\'est son principal intérêt, à condition que l\'effectif soit suffisant.'),
      P('L\'analyse en intention de traiter garde chaque patient dans le groupe où le sort l\'a placé.', true, 'Exclure ceux qui ont arrêté le traitement détruirait l\'équilibre créé par le tirage au sort.'),
      P('Si les malades se souviennent mieux de leurs expositions que les témoins, l\'odds ratio peut être faussé.', true, 'C\'est le biais de mémoire, un biais de mesure.'),
      P('L\'âge peut être un facteur de confusion entre une activité professionnelle et une maladie cardiaque.', true, 'Il est lié à l\'exposition et, indépendamment, à la maladie.'),
      P('Une étude cas-témoins permet d\'estimer directement le risque de maladie chez les exposés.', false, 'L\'investigateur a choisi le nombre de malades : la proportion de malades n\'a pas de sens.'),
      P('Augmenter l\'effectif supprime un biais de sélection.', false, 'L\'effectif réduit les fluctuations du hasard, pas une erreur systématique.'),
      P('Une étude transversale permet de savoir si l\'exposition a précédé la maladie.', false, 'Les deux sont relevées au même moment : l\'ordre dans le temps reste inconnu.'),
      P('Un ajustement statistique corrige aussi les facteurs qui n\'ont pas été mesurés.', false, 'On ne peut ajuster que sur des variables connues et relevées.'),
      P('Pour étudier une maladie très rare, une cohorte est toujours le choix le moins coûteux.', false, 'Il faudrait suivre un très grand nombre de personnes : une étude cas-témoins est souvent plus réaliste.')
    ], 'Pour chaque protocole : de quoi part-on, de l\'exposition ou de la maladie ? Qui décide de l\'exposition ?', 'Cohorte : exposition, puis maladie. Cas-témoins : maladie, puis exposition. Essai : l\'exposition est tirée au sort.');
  const kmTable = () => {
    let n, l, S, ok; do { n = pick([20, 25, 30, 40, 50]); let k = n; S = 1; l = []; ok = true; [3, 6, 9].map((t) => t * pick([1, 1])).forEach((t) => { const d = rnd(1, 4), c = rnd(0, 5); l.push([t, k, d, c]); S *= 1 - d / k; k -= d + c; if (k < 5) ok = false; }); } while (!ok || !clair(S, 2) || S < 0.25 || l[0][3] + l[1][3] === 0);
    const e = l.map(([, k, d]) => `\\left(1 - \\dfrac{${d}}{${k}}\\right)`).join(' \\times ');
    return ex('Survie à partir d\'un tableau de suivi', 'Appliquer la méthode de Kaplan-Meier', `On suit $${n}$ patients. Une censure est comptée juste après l'événement du même mois.\n\n| Mois | $${l[0][0]}$ | $${l[1][0]}$ | $${l[2][0]}$ |\n| --- | --- | --- | --- |\n| Événements | $${l[0][2]}$ | $${l[1][2]}$ | $${l[2][2]}$ |\n| Censurés | $${l[0][3]}$ | $${l[1][3]}$ | $${l[2][3]}$ |\n\n**Quelle est la survie estimée à $${l[2][0]}$ mois ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(S, 2),
      'Pour chaque mois, trouve le nombre de patients encore suivis juste avant.', 'On retire à chaque fois les événements **et** les censurés, puis on multiplie les proportions de survie.',
      `Patients suivis juste avant chaque date : ${l.map(([t, k], i) => `$${k}$ à $${t}$ mois`).join(', ')}.\n\n$S(${l[2][0]}) = ${e} \\approx ${nb(arr(S, 2))}$.\n\nEn divisant simplement $${l.reduce((s, x) => s + x[2], 0)}$ événements par $${n}$ patients, on ferait comme si les censurés avaient tous été suivis jusqu'au bout.`);
  };
  const chaineRR = () => {
    let n1, n0, a, c; do { n1 = pick([100, 200, 400, 500]); n0 = pick([200, 400, 500, 800]); a = rnd(2, 12) * n1 / 100 * pick([1, 2]); c = rnd(2, 10) * n0 / 100; } while (n1 === n0 || a / n1 <= c / n0 || !clair(a / n1 / (c / n0), 2) || !Number.isInteger(a) || !Number.isInteger(c) || a === c);
    return travail({
      sujet: 'risque relatif d\'une cohorte', corriger: Math.random() < 0.5 && '**Quel est le bon risque relatif, arrondi au centième ?**',
      intro: `Une cohorte suit $${n1}$ personnes exposées à un solvant, dont $${a}$ tombent malades, et $${n0}$ personnes non exposées, dont $${c}$ tombent malades. On calcule le risque relatif.`,
      etapes: [
        { juste: () => arr(a / n1, 4), faux: () => arr(a / (a + c), 4), dire: (v, f) => (f ? `risque chez les exposés : $${a} \\div ${a + c} ${eg(a / (a + c), 4)}$` : `risque chez les exposés : $${a} \\div ${n1} = ${nb(v[0])}$`), pourquoi: `$${a} \\div ${a + c}$ est la part des exposés parmi les malades. Un risque se calcule parmi les $${n1}$ exposés.` },
        { juste: () => arr(c / n0, 4), faux: () => arr(c / (n0 - c), 4), dire: (v, f) => (f ? `risque chez les non-exposés : $${c} \\div ${n0 - c} ${eg(c / (n0 - c), 4)}$` : `risque chez les non-exposés : $${c} \\div ${n0} = ${nb(v[1])}$`), pourquoi: `$${c} \\div ${n0 - c}$ est une **cote** (malades sur non-malades). Un risque se divise par l'effectif total du groupe, $${n0}$.` },
        { juste: (v) => arr(v[0] / v[1], 2), faux: (v) => arr(v[1] / v[0], 2), dire: (v, f) => (f ? `$RR = ${nb(v[1])} \\div ${nb(v[0])} ${eg(v[1] / v[0], 2)}$` : `$RR = ${nb(v[0])} \\div ${nb(v[1])} ${eg(v[0] / v[1], 2)}$`), pourquoi: 'Le quotient est inversé : on divise le risque des **exposés** par celui des non-exposés.' }
      ],
      indice: 'À chaque ligne, demande-toi quel est le groupe au dénominateur.', indice2: '$RR = \\dfrac{a/(a + b)}{c/(c + d)}$ : chaque risque se calcule dans une ligne du tableau.',
      controle: 'Le risque est plus élevé chez les exposés : le risque relatif doit dépasser $1$.'
    });
  };
  const strates = () => {
    const j = pick([0.02, 0.04, 0.05]), k = pick([3, 4, 5]), v = arr(j * k, 4), [ej, ev] = pick([[100, 900], [200, 800], [300, 700]]), a = ej * j + ev * v, c = ev * j + ej * v, rr = a / c;
    if (!clair(rr, 1) || ![ej * j, ev * v, ev * j, ej * v].every((x) => Number.isInteger(arr(x, 6)))) return strates();
    const I = (x) => arr(x, 4);
    return ex('Un lien créé par l\'âge', 'Repérer une confusion par stratification', `Une cohorte étudie un lien entre une exposition et une maladie, séparément selon l'âge.\n\n| | Exposés | Malades | Non exposés | Malades |\n| --- | --- | --- | --- | --- |\n| Moins de 60 ans | $${ej}$ | $${I(ej * j)}$ | $${ev}$ | $${I(ev * j)}$ |\n| 60 ans et plus | $${ev}$ | $${I(ev * v)}$ | $${ej}$ | $${I(ej * v)}$ |\n\n**Donne le couple (risque relatif sans tenir compte de l'âge ; risque relatif chez les moins de 60 ans).**\n\n*Calculatrice utile. Arrondir au dixième.*`, `(${txt(arr(rr, 1))} ; 1)`,
      'Additionne d\'abord les deux lignes, puis refais le calcul dans une seule ligne.', 'Compare ensuite le résultat global à celui obtenu à âge égal.',
      `Tous âges réunis : $\\dfrac{${I(a)}/1\\,000}{${I(c)}/1\\,000} ${eg(rr, 1)}$.\n\nMoins de 60 ans : $\\dfrac{${I(ej * j)}/${ej}}{${I(ev * j)}/${ev}} = \\dfrac{${nb(j)}}{${nb(j)}} = 1$.\n\nChez les 60 ans et plus, le risque est de $${nb(v)}$ dans les deux groupes : le risque relatif vaut aussi $1$.\n\nLe lien global vient de l'âge : les personnes exposées sont plus âgées, et les plus âgées sont plus souvent malades. L'âge est un facteur de confusion.`, { placeholder: '(RR global ; RR chez les jeunes)' });
  };
  const jugerEssai = () => {
    let n, r0, r1, ec, a, b, D; do { n = pick([400, 500, 800, 1000]); r0 = rnd(10, 30); r1 = r0 - rnd(2, 9); D = (r0 - r1) / 100; ec = Math.sqrt((r0 * (100 - r0) + r1 * (100 - r1)) / 1e4 / n); a = 100 * (D - 1.96 * ec); b = 100 * (D + 1.96 * ec); } while (r1 < 3 || !clair(a, 1) || !clair(b, 1) || Math.abs(a) < 0.3 || Math.abs(1 / D - Math.round(1 / D)) > 0 && !clair(1 / D, 0) || !clair(r1 / r0, 2));
    const nnt = Math.ceil(1 / D - 1e-9), s = a > 0;
    return juger('Lire les résultats d\'un essai : juger des affirmations', 'Juger un résultat d\'essai clinique', `Un essai randomisé compare un médicament A à un placebo, avec $${nb(n)}$ patients par groupe. Un accident survient en un an chez $${r0}$ % des patients sous placebo et $${r1}$ % des patients traités. L'intervalle de confiance à $95$ % de la différence de risques est $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$, en points de pourcentage.`,
      () => [
        P('La différence est significative au risque $5$ %.', s, `L'intervalle ${s ? 'ne contient pas' : 'contient'} $0$, la valeur « aucun effet » pour une différence.`),
        C((y) => `D'après les proportions observées, il faut traiter $${y}$ patients pendant un an pour éviter un accident.`, nnt, [r0 - r1, nnt + 10], `$\\dfrac{1}{${nb(r0 / 100)} - ${nb(r1 / 100)}} = \\dfrac{1}{${nb(arr(D, 2))}}$, arrondi à l'entier supérieur : $${nnt}$.`),
        C((y) => `Le risque relatif est d'environ $${y}$.`, arr(r1 / r0, 2), [arr(1 - r1 / r0, 2), arr(r0 / r1, 2)], `$\\dfrac{${r1}}{${r0}} ${eg(r1 / r0, 2)}$.`),
        P('Pour un risque relatif, il faut regarder si l\'intervalle de confiance contient $1$, et non $0$.', true, 'Deux risques égaux donnent un quotient de $1$ et une différence de $0$.'),
        P('Avec quatre fois plus de patients, l\'intervalle serait environ deux fois plus étroit.', true, 'La largeur varie comme $\\dfrac{1}{\\sqrt{n}}$.'),
        P(`Le traitement évite un accident chez $${100 - r1}$ % des patients traités.`, false, `$${100 - r1}$ % des patients traités n'ont pas eu d'accident, mais $${100 - r0}$ % n'en auraient pas eu sans traitement.`),
        P('Un résultat significatif garantit que le médicament est utile en pratique.', false, 'Il faut aussi juger la taille de l\'effet, les effets indésirables et le coût.')
      ], 'Pour une différence, quelle valeur correspond à « aucun effet » ?', '$NNT = \\dfrac{1}{R_0 - R_1}$, arrondi à l\'entier supérieur ; $RR = \\dfrac{R_1}{R_0}$.');
  };
  const nsnEssai = () => {
    let p0, p1, x; do { p0 = pick([0.5, 0.4, 0.3, 0.2, 0.25, 0.1]); p1 = arr(p0 - pick([0.05, 0.1, 0.15, 0.2]), 2); x = 2.8 ** 2 * (p0 * (1 - p0) + p1 * (1 - p1)) / (p0 - p1) ** 2; } while (p1 <= 0.02 || Math.abs(x - Math.round(x)) < 0.02);
    const n = Math.ceil(x), v0 = arr(p0 * (1 - p0), 4), v1 = arr(p1 * (1 - p1), 4);
    return ex('Nombre de patients par groupe', 'Planifier un essai clinique', `On prévoit un essai contre placebo. On attend un risque de $${nb(100 * p0)}$ % sous placebo et de $${nb(arr(100 * p1, 2))}$ % sous médicament A. Avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $80$ %, il faut par groupe au moins $n = \\dfrac{(1{,}96 + 0{,}84)^{2}(v_0 + v_1)}{(p_0 - p_1)^{2}}$ patients, où $v = p(1 - p)$.\n\n**Combien de patients faut-il au minimum dans chaque groupe ?**\n\n*Calculatrice utile.*`, n,
      'Calcule $v_0$ et $v_1$ avec des proportions entre $0$ et $1$.', '$(1{,}96 + 0{,}84)^{2} = 7{,}84$ ; arrondis à l\'entier supérieur à la fin.',
      `$v_0 = ${nb(p0)} \\times ${nb(arr(1 - p0, 2))} = ${nb(v0)}$ et $v_1 = ${nb(p1)} \\times ${nb(arr(1 - p1, 2))} = ${nb(v1)}$.\n\n$n = \\dfrac{7{,}84 \\times (${nb(v0)} + ${nb(v1)})}{${nb(arr(p0 - p1, 2))}^{2}} \\approx ${nb(arr(x, 2))}$, donc $${nb(n)}$ patients par groupe, soit $${nb(2 * n)}$ en tout.\n\nPour détecter une différence deux fois plus petite, il en faudrait environ quatre fois plus.`, { placeholder: 'Un entier' });
  };
  const kmListe = () => {
    const n = pick([8, 10]), l = melange(Array.from({ length: 24 }, (_, i) => i + 2)).slice(0, n).sort((a, b) => a - b).map((t) => [t, Math.random() < 0.6]); l[0][1] = true; l[n - 1][1] = false;
    const c = l.filter((x) => !x[1]).length, T0 = l[n - 1][0]; let S = 1; const st = []; l.forEach(([t, e], i) => { if (e) { S *= 1 - 1 / (n - i); st.push([t, n - i]); } });
    if (c < 3 || st.length < 3 || st.length > 5 || !clair(S, 2)) return kmListe();
    const vm = st[st.length - 1][0], e = st.map((x) => `\\dfrac{${x[1] - 1}}{${x[1]}}`).join(' \\times ');
    return ex('Survie à partir de la liste des patients', 'Construire une estimation de Kaplan-Meier', `Voici les durées de suivi (en mois) de $${n}$ patients. Le signe $+$ indique un patient **censuré** : il n'avait pas eu l'événement à la fin de son suivi.\n\n${l.map(([t, x]) => `$${t}${x ? '' : '^{+}'}$`).join(' ; ')}\n\n**Quelle est la survie estimée à $${vm}$ mois ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(S, 2),
      'Seules les durées sans signe $+$ font descendre la courbe.', 'À chaque événement, compte les patients dont la durée est supérieure ou égale à cette date.',
      `Événements et nombre de patients encore suivis juste avant : ${st.map(([t, k]) => `$${t}$ mois, $${k}$ patients`).join(' ; ')}.\n\n$S(${vm}) = ${e} \\approx ${nb(arr(S, 2))}$.\n\nSupprimer les $${c}$ patients censurés, ou les compter comme des événements, donnerait une survie trop basse.`);
  };
  const orVersRR = () => {
    let p, o, v; do { p = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); o = pick([1.5, 2, 2.5, 3, 4, 5]); v = o * p / (1 - p) / (1 + o * p / (1 - p)) / p; } while (!clair(v, 2));
    const c = p / (1 - p), r1 = o * c / (1 + o * c);
    return ex('De l\'odds ratio au risque relatif', 'Convertir un odds ratio', `Un article donne un odds ratio de $${nb(o)}$ entre une exposition et une complication. Chez les non-exposés, le risque de complication est de $${arr(100 * p)}$ %.\n\n**Quel est le risque relatif correspondant ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Calcule la cote chez les non-exposés, puis chez les exposés.', 'Cote des exposés $= OR \\times$ cote des non-exposés ; ensuite, risque $= \\dfrac{\\text{cote}}{1 + \\text{cote}}$.',
      `Cote des non-exposés : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(c, 4)}$. Cote des exposés : ${o === arr(o) ? `$${o}` : `$${nb(o)}`} \\times \\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(o * c, 4)}$.\n\nRisque des exposés : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(r1, 4)}$.\n\n$RR = \\dfrac{\\text{risque des exposés}}{${nb(p)}} ${eg(v, 2)}$.\n\n${p <= 0.1 ? 'La complication est peu fréquente : l\'odds ratio et le risque relatif restent assez proches.' : 'La complication est fréquente : l\'odds ratio est nettement plus éloigné de $1$ que le risque relatif. Le lire comme un risque relatif exagérerait le lien.'}`);
  };

  // ===================================================================== pass-09 : incertitudes, dimensions, approximations
  const absDepuisRel = () => {
    let v, p, d; const [q, u, M] = pick([['La masse d\'un comprimé', 'mg', [250, 400, 500, 800]], ['Un volume prélevé', 'mL', [5, 10, 20, 25, 50]], ['Une créatininémie', 'µmol/L', [60, 80, 90, 120]], ['Un débit cardiaque', 'L/min', [4.8, 5, 5.2, 6]]]); do { v = pick(M); p = pick([0.5, 1, 2, 3, 4, 5]); d = v * p / 100; } while (arr(d, 3) !== G.roundNum(d, 8));
    const a = arr(v - d, 3), b = arr(v + d, 3), f = /^(La|Une)/.test(q) ? 'mesurée' : 'mesuré';
    return ex('De l\'incertitude relative à l\'encadrement', 'Exploiter une incertitude relative', `${q}, ${f} à $${nb(p)}$ % près, vaut $${nb(v)}$ ${u}.\n\n**Donne l'encadrement de la vraie valeur, sous la forme $[a ; b]$ (en ${u}).**`, `[${txt(a)} ; ${txt(b)}]`,
      'Transforme d\'abord le pourcentage en une quantité exprimée dans l\'unité de la mesure.', '$\\Delta x = \\text{incertitude relative} \\times x$, puis $[x - \\Delta x ; x + \\Delta x]$.',
      `Incertitude absolue : $${nb(p / 100)} \\times ${nb(v)} = ${nb(arr(d, 3))}$ ${u}.\n\nEncadrement : $[${nb(a)} ; ${nb(b)}]$ ${u}.\n\nL'incertitude relative n'a pas d'unité ; l'incertitude absolue a celle de la mesure.`, { placeholder: '[a ; b]' });
  };
  // Grandeurs : [nom, écriture, exposants M, L, T]
  const GR = { v: ['une vitesse', 'L\\,T^{-1}', 0, 1, -1], q: ['un débit', 'L^{3}\\,T^{-1}', 0, 3, -1], f: ['une force', 'M\\,L\\,T^{-2}', 1, 1, -2], p: ['une pression', 'M\\,L^{-1}\\,T^{-2}', 1, -1, -2], r: ['une masse volumique', 'M\\,L^{-3}', 1, -3, 0], s: ['une aire', 'L^{2}', 0, 2, 0], l: ['une longueur', 'L', 0, 1, 0], t: ['une durée', 'T', 0, 0, 1], w: ['un volume', 'L^{3}', 0, 3, 0], m: ['une masse', 'M', 1, 0, 0] };
  const tri = (x) => `(${x.map((y) => txt(y)).join(' ; ')})`;
  const produitDim = () => {
    const [a, op, b, nom] = pick([['p', 1, 'w', 'le produit « pression par volume », lié au travail du cœur'], ['p', 1, 's', 'le produit « pression par surface », une force'], ['f', 1, 'l', 'le produit « force par déplacement », une énergie'], ['p', 1, 'q', 'le produit « pression par débit », une puissance'], ['p', -1, 'q', 'le quotient « pression sur débit », la résistance d\'un vaisseau'], ['q', -1, 's', 'le quotient « débit sur section », la vitesse du sang'], ['f', -1, 's', 'le quotient « force sur surface », une pression'], ['m', -1, 't', 'le quotient « masse sur durée », le débit massique d\'une perfusion'], ['w', -1, 't', 'le quotient « volume sur durée », une clairance'], ['p', 1, 't', 'le produit « pression par durée », la dimension d\'une viscosité']]), A = GR[a], B = GR[b], res = [0, 1, 2].map((i) => A[i + 2] + op * B[i + 2]);
    return ex('Dimension d\'un produit ou d\'un quotient', 'Combiner des dimensions', `On considère ${nom}.\n\nDimensions : ${A[0]}, $${A[1]}$ ; ${B[0]}, $${B[1]}$.\n\n**Écris sa dimension sous la forme $M^{a}\\,L^{b}\\,T^{c}$ et donne le triplet $(a ; b ; c)$.**`, tri(res),
      'Traite les dimensions comme des puissances : lettre par lettre.', op > 0 ? 'Dans un produit, les exposants d\'une même lettre s\'additionnent.' : 'Dans un quotient, les exposants du dénominateur se retranchent.',
      `Exposants de $(M ; L ; T)$ : $(${[2, 3, 4].map((i) => A[i]).join(' ; ')})$ et $(${[2, 3, 4].map((i) => B[i]).join(' ; ')})$.\n\n${op > 0 ? 'On les additionne' : 'On retranche les seconds aux premiers'} : $(${res.join(' ; ')})$.\n\nUn exposant $0$ signifie que la grandeur de base n'intervient pas.`, { placeholder: '(a ; b ; c)' });
  };
  const affine = () => {
    const k = pick(['r', 'i', 'c', 'l']); let a, h, v, d, t;
    if (k === 'r') { const q = pick([3, 4, 5, 6, 10]); a = q * q; h = pick([-1, 1, 0.5, 2]) * 2 * q / 100 * pick([1, 5]); v = q + h / (2 * q); t = ['\\sqrt{x}', `f'(x) = \\dfrac{1}{2\\sqrt{x}}$, donc $f'(${a}) = \\dfrac{1}{${2 * q}}`, q, h / (2 * q)]; }
    if (k === 'i') { a = pick([1, 2, 5, 10]); h = a * pick([-0.02, 0.01, 0.02, 0.03, 0.05]); v = 1 / a - h / (a * a); t = ['\\dfrac{1}{x}', `f'(x) = -\\dfrac{1}{x^{2}}$, donc $f'(${a}) = -${nb(1 / a / a)}`, 1 / a, -h / (a * a)]; }
    if (k === 'c') { a = pick([2, 3, 4, 5, 10]); h = pick([-0.02, 0.01, 0.02, 0.03, -0.01]); v = a ** 3 + 3 * a * a * h; t = ['x^{3}', `f'(x) = 3x^{2}$, donc $f'(${a}) = ${3 * a * a}`, a ** 3, 3 * a * a * h]; }
    if (k === 'l') { a = 1; h = pick([-0.04, -0.03, 0.02, 0.03, 0.05, 0.01]); v = h; t = ['\\ln x', 'f\'(x) = \\dfrac{1}{x}$, donc $f\'(1) = 1', 0, h]; }
    v = arr(v, 6); if (arr(v, 6) !== arr(v, 5)) return affine();
    return ex('Approcher une valeur par la tangente', 'Utiliser l\'approximation affine', `On pose $f(x) = ${t[0]}$. **Sans calculatrice**, on remplace la courbe de $f$ par sa tangente au point d'abscisse $${a}$.\n\n**Quelle valeur approchée de $f(${nb(arr(a + h, 6))})$ obtient-on ?**`, v,
      `Écris $${nb(arr(a + h, 6))} = ${a} ${h < 0 ? '-' : '+'} ${nb(arr(Math.abs(h), 6))}$.`, '$f(a + h) \\approx f(a) + f\'(a)\\,h$.',
      `Ici $a = ${a}$ et $h = ${nb(arr(h, 6))}$. $${t[1]}$.\n\n${k === 'l' ? `$f(1) = 0$, donc $f(${nb(arr(a + h, 6))}) \\approx f'(1)\\,h = ${nb(v)}$.` : `$f(${nb(arr(a + h, 6))}) \\approx ${nb(arr(t[2], 6))} ${t[3] < 0 ? '-' : '+'} ${nb(arr(Math.abs(t[3]), 6))} = ${nb(v)}$.`}\n\nL'approximation est bonne parce que $h$ est petit : la courbe et sa tangente sont presque confondues près du point de contact.`);
  };
  const petiteVar = () => {
    const [q, n, R] = pick([['Le débit dans un vaisseau est proportionnel à la puissance $4$ de son rayon', 4, 'rayon'], ['Le volume d\'une cellule sphérique est proportionnel au cube de son rayon', 3, 'rayon'], ['La section d\'une artère est proportionnelle au carré de son rayon', 2, 'rayon'], ['La période d\'oscillation d\'un capteur est proportionnelle à la racine carrée de sa masse', 0.5, 'masse'], ['La résistance d\'un vaisseau est inversement proportionnelle à la puissance $4$ de son rayon', -4, 'rayon']]), d = pick(n === 0.5 ? [2, 4, 6] : [0.5, 1, 1.5, 2]), s = pick([-1, 1]), v = arr(n * d * s, 4), g = q.match(/^(?:Le|La) (\S+)/)[1], fem = /^La/.test(q);
    return ex('Effet d\'une petite variation', 'Approcher une variation relative', `${q}. ${R === 'masse' ? 'La masse' : 'Le rayon'} ${s > 0 ? 'augmente' : 'diminue'} de $${nb(d)}$ %.\n\n**D'environ combien de pour cent varie ${fem ? 'la' : 'le'} ${g} ?**\n\n*Utilise l'approximation à l'ordre $1$. Réponse positive pour une hausse, négative pour une baisse.*`, v,
      'Une petite variation relative est multipliée par l\'exposant.', '$(1 + x)^{\\alpha} \\approx 1 + \\alpha x$ quand $x$ est proche de $0$.',
      `Ici l'exposant est $${nb(n)}$ et la variation relative est $${nb(d * s)}$ %.\n\n$${nb(n)} \\times ${s < 0 ? `(${nb(-d)})` : nb(d)} = ${nb(v)}$ %.\n\nCette règle ne vaut que pour de petites variations : si ${R === 'masse' ? 'la masse' : 'le rayon'} était divisé${R === 'masse' ? 'e' : ''} par deux, il faudrait revenir à la formule exacte.`);
  };
  const jugerDim = () => juger('Homogénéité d\'une formule : juger des affirmations', 'Contrôler une formule par ses dimensions', 'On note $L$, $M$, $T$ les dimensions d\'une longueur, d\'une masse et d\'une durée. $R$ est un rayon, $v$ une vitesse, $t$ une durée, $V$ un volume, $Q$ un débit (volume par unité de temps).',
    () => [
      P('La formule $V = \\dfrac{4}{3}\\pi R^{3}$ est homogène.', true, 'Les deux membres sont en $L^{3}$ ; $\\dfrac{4}{3}\\pi$ est sans dimension.'),
      P('$\\dfrac{V}{Q}$ est une durée.', true, '$\\dfrac{L^{3}}{L^{3}\\,T^{-1}} = T$ : c\'est le temps nécessaire pour renouveler le volume.'),
      P('Dans $C = C_0e^{-kt}$, la constante $k$ a pour dimension $T^{-1}$.', true, 'L\'exposant $kt$ doit être sans dimension.'),
      P('$\\pi R^{2}v$ peut être un débit.', true, '$L^{2} \\times L\\,T^{-1} = L^{3}\\,T^{-1}$.'),
      P('Une clairance, en L/h, a la même dimension qu\'un débit.', true, 'C\'est un volume par unité de temps : $L^{3}\\,T^{-1}$.'),
      P('L\'aire de la surface d\'une sphère peut être donnée par $4\\pi R$.', false, '$4\\pi R$ est une longueur. Une aire est en $L^{2}$ : la formule est $4\\pi R^{2}$.'),
      P('On peut additionner $vt$ et $R^{2}$.', false, '$vt$ est une longueur et $R^{2}$ une aire : la somme n\'a pas de sens.'),
      P('Si une formule est homogène, elle est forcément juste.', false, 'L\'analyse dimensionnelle ne voit pas les coefficients sans dimension.'),
      P('$\\ln(V)$, où $V$ est un volume en litres, a une dimension bien définie : celle d\'un volume.', false, 'L\'argument d\'un logarithme doit être sans dimension : on écrit plutôt $\\ln\\left(\\dfrac{V}{V_0}\\right)$.'),
      P('Une accélération a pour dimension $L\\,T^{-1}$.', false, 'C\'est une vitesse divisée par une durée : $L\\,T^{-2}$.')
    ], 'Remplace chaque grandeur par sa dimension.', 'On n\'additionne que des termes de même dimension ; l\'argument de $\\exp$ et de $\\ln$ est sans dimension.');
  const partielle = () => {
    const D = pick([100, 200, 300, 400, 500]), V = pick([10, 20, 25, 40, 50]), q = pick([0, 1, 2]);
    if (q === 2) { const m = pick([54, 60, 64, 70, 80, 90, 100]), h = pick([1.5, 1.6, 1.7, 1.8, 1.9, 2]), w = -2 * m / h ** 3; if (!clair(w, 1) || m / h ** 2 < 18 || m / h ** 2 > 36) return partielle(); return ex('Dérivée partielle de l\'indice de masse corporelle', 'Calculer une dérivée partielle', `L'indice de masse corporelle est $I(m, h) = \\dfrac{m}{h^{2}}$, avec $m$ en kg et $h$ en m.\n\n**Calcule $\\dfrac{\\partial I}{\\partial h}$ pour $m = ${m}$ et $h = ${nb(h)}$.**${calc(1)}`, arr(w, 1), 'On dérive par rapport à $h$ : $m$ est traitée comme une constante.', '$\\dfrac{1}{h^{2}} = h^{-2}$ a pour dérivée $-2h^{-3}$.', `$\\dfrac{\\partial I}{\\partial h} = -\\dfrac{2m}{h^{3}} = -\\dfrac{2 \\times ${m}}{${nb(h)}^{3}} ${eg(w, 1)}$.\n\nLe signe négatif est logique : à masse égale, une personne plus grande a un indice plus faible.`); }
    const v = q ? 1 / V : -D / (V * V); if (arr(v, 4) !== G.roundNum(v, 8)) return partielle();
    return ex('Dérivée partielle d\'une concentration', 'Calculer une dérivée partielle', `La concentration après l'injection d'une dose $D$ (en mg) dans un volume $V$ (en L) est $C(D, V) = \\dfrac{D}{V}$.\n\n**Calcule $\\dfrac{\\partial C}{\\partial ${q ? 'D' : 'V'}}$ pour $D = ${D}$ et $V = ${V}$.**`, v,
      `On dérive par rapport à $${q ? 'D' : 'V'}$ : l'autre variable est traitée comme une constante.`, q ? '$\\dfrac{D}{V} = \\dfrac{1}{V} \\times D$ : c\'est une fonction linéaire de $D$.' : 'La dérivée de $\\dfrac{1}{V}$ est $-\\dfrac{1}{V^{2}}$.',
      q ? `$\\dfrac{\\partial C}{\\partial D} = \\dfrac{1}{V} = \\dfrac{1}{${V}} = ${nb(v)}$.\n\nUn milligramme de plus augmente la concentration de $${nb(v)}$ mg/L, quelle que soit la dose.` : `$\\dfrac{\\partial C}{\\partial V} = -\\dfrac{D}{V^{2}} = -\\dfrac{${D}}{${V}^{2}} = ${nb(v)}$.\n\nLe signe négatif est logique : pour une même dose, un volume plus grand donne une concentration plus faible.`);
  };
  const quadra = () => {
    const [a, b] = pick([[3, 4], [6, 8], [5, 12], [0.3, 0.4], [0.6, 0.8], [1.5, 2], [0.9, 1.2], [8, 15]]), S = arr(Math.hypot(a, b), 4), [q, u, m] = pick([['Un trou anionique simplifié est la différence de deux dosages', 'mmol/L', 'différence'], ['Une masse totale est la somme de deux pesées', 'mg', 'somme'], ['Une durée totale est la somme de deux durées chronométrées', 's', 'somme']]), t = Math.random() < 0.5; if (u === 'mmol/L' && b > 2) return quadra(); // un dosage n'est pas incertain de 10 mmol/L
    return ex(t ? 'Incertitude-type d\'une somme ou d\'une différence' : 'Incertitude maximale ou incertitude-type ?', 'Combiner des incertitudes-types', `${q}, réalisé${/pesées|durées/.test(q) ? 'e' : ''}s indépendamment, d'incertitudes-types (écarts types) $${nb(a)}$ et $${nb(b)}$ ${u}.\n\n**${t ? `Quelle est l'incertitude-type de la ${m} ?` : `Donne le couple (incertitude-type de la ${m} ; somme des deux incertitudes).`}**`, t ? S : `(${txt(S)} ; ${txt(arr(a + b, 4))})`,
      'Pour des erreurs indépendantes, ce ne sont pas les écarts types qui s\'additionnent.', `$\\sigma = \\sqrt{\\sigma_x^{2} + \\sigma_y^{2}}$, pour une somme comme pour une différence.`,
      `$\\sqrt{${nb(a)}^{2} + ${nb(b)}^{2}} = \\sqrt{${nb(arr(a * a + b * b, 4))}} = ${nb(S)}$ ${u}.\n\nLa somme des deux valeurs, $${nb(arr(a + b, 4))}$ ${u}, est plus grande : elle correspond au cas le plus défavorable, où les deux erreurs vont dans le même sens.`, t ? {} : { placeholder: '(incertitude-type ; somme)' });
  };
  const dimConst = () => {
    const [f, t, res, s] = pick([['F = 6\\pi\\eta Rv', 'force de frottement $F$ sur une petite sphère de rayon $R$ et de vitesse $v$, viscosité $\\eta$', [1, -1, -1], ['\\eta', '\\dfrac{F}{Rv}', '\\dfrac{M\\,L\\,T^{-2}}{L \\times L\\,T^{-1}}']], ['\\Delta P = \\mathcal{R}\\,Q', 'perte de pression $\\Delta P$ dans un vaisseau de débit $Q$, résistance $\\mathcal{R}$', [1, -4, -1], ['\\mathcal{R}', '\\dfrac{\\Delta P}{Q}', '\\dfrac{M\\,L^{-1}\\,T^{-2}}{L^{3}\\,T^{-1}}']], ['x^{2} = 2\\mathcal{D}t', 'distance $x$ parcourue par diffusion en une durée $t$, coefficient de diffusion $\\mathcal{D}$', [0, 2, -1], ['\\mathcal{D}', '\\dfrac{x^{2}}{2t}', '\\dfrac{L^{2}}{T}']], ['\\Delta P = \\dfrac{2\\gamma}{R}', 'surpression $\\Delta P$ dans une alvéole de rayon $R$, tension superficielle $\\gamma$', [1, 0, -2], ['\\gamma', '\\dfrac{R\\,\\Delta P}{2}', 'L \\times M\\,L^{-1}\\,T^{-2}']], ['F = kx', 'force $F$ d\'un ressort allongé de $x$, raideur $k$', [1, 0, -2], ['k', '\\dfrac{F}{x}', '\\dfrac{M\\,L\\,T^{-2}}{L}']], ['P = \\rho gh', 'pression $P$ sous une hauteur $h$ de liquide de masse volumique $\\rho$, pesanteur $g$', [0, 1, -2], ['g', '\\dfrac{P}{\\rho h}', '\\dfrac{M\\,L^{-1}\\,T^{-2}}{M\\,L^{-3} \\times L}']], ['Q = \\mathcal{K}S\\,\\Delta P', 'débit $Q$ filtré à travers une membrane d\'aire $S$ sous une pression $\\Delta P$, perméabilité $\\mathcal{K}$', [-1, 2, 1], ['\\mathcal{K}', '\\dfrac{Q}{S\\,\\Delta P}', '\\dfrac{L^{3}\\,T^{-1}}{L^{2} \\times M\\,L^{-1}\\,T^{-2}}']], ['F = \\mathcal{T}\\ell', 'force $F$ exercée sur le bord d\'une membrane de longueur $\\ell$, tension $\\mathcal{T}$', [1, 0, -2], ['\\mathcal{T}', '\\dfrac{F}{\\ell}', '\\dfrac{M\\,L\\,T^{-2}}{L}']], ['N = \\mathcal{P}S\\,t', 'nombre $N$ de molécules (sans dimension) traversant une aire $S$ pendant $t$, flux $\\mathcal{P}$', [0, -2, -1], ['\\mathcal{P}', '\\dfrac{N}{S\\,t}', '\\dfrac{1}{L^{2} \\times T}']], ['E = \\dfrac{1}{2}\\mathcal{C}P^{2}', 'énergie $E$ stockée dans une artère de compliance $\\mathcal{C}$ sous la pression $P$ ; une énergie est en $M\\,L^{2}\\,T^{-2}$', [-1, 4, 2], ['\\mathcal{C}', '\\dfrac{2E}{P^{2}}', '\\dfrac{M\\,L^{2}\\,T^{-2}}{M^{2}\\,L^{-2}\\,T^{-4}}']]]);
    return ex('Dimension d\'une constante physique', 'Déterminer une dimension', `Une formule est donnée : $${f}$ (${t}).\n\nRappel : une force est en $M\\,L\\,T^{-2}$, une pression en $M\\,L^{-1}\\,T^{-2}$, un débit en $L^{3}\\,T^{-1}$.\n\n**La dimension de $${s[0]}$ s'écrit $M^{a}\\,L^{b}\\,T^{c}$. Donne le triplet $(a ; b ; c)$.**`, tri(res),
      `Isole d'abord $${s[0]}$ dans la formule.`, 'Remplace ensuite chaque grandeur par sa dimension ; les nombres n\'en ont pas.',
      `$${s[0]} = ${s[1]}$, de dimension $${s[2]}$.\n\nEn regroupant les exposants : $(a ; b ; c) = (${res.join(' ; ')})$.\n\nDeux formules homogènes doivent donner la même dimension pour la même constante : c'est un bon moyen de contrôler un formulaire.`, { placeholder: '(a ; b ; c)' });
  };
  const jugerIncert = () => {
    const x = pick([20, 40, 50, 80]), px = pick([1, 2, 3, 4]), y = pick([2, 4, 5, 10]), py = pick([1, 2, 3, 5]), dx = x * px / 100, dy = y * py / 100;
    if (px === py) return jugerIncert();
    return juger('Propager une incertitude : juger des affirmations', 'Combiner des incertitudes maximales', `On mesure $x = ${x}$ à $${px}$ % près et $y = ${y}$ à $${py}$ % près (même unité). On cherche les incertitudes **maximales**, à l'ordre $1$.`,
      () => [
        C((z) => `L'incertitude absolue sur $x$ est $${z}$.`, dx, [px, arr(x * px, 3)], `$${nb(px / 100)} \\times ${x} = ${nb(arr(dx, 4))}$.`),
        C((z) => `L'incertitude absolue sur $x - y$ est $${z}$.`, arr(dx + dy, 4), [arr(Math.abs(dx - dy), 4), px + py], `Pour une différence, les incertitudes absolues s'ajoutent : $${nb(arr(dx, 4))} + ${nb(arr(dy, 4))} = ${nb(arr(dx + dy, 4))}$.`),
        C((z) => `L'incertitude relative sur $xy$ est de $${z}$ %.`, px + py, [px * py, Math.max(px, py)], `Pour un produit, les incertitudes relatives s'ajoutent : $${px} + ${py} = ${px + py}$.`),
        C((z) => `L'incertitude relative sur $\\dfrac{x}{y}$ est de $${z}$ %.`, px + py, [Math.abs(px - py), arr(px / py, 1)], `Pour un quotient aussi, elles s'ajoutent : $${px} + ${py} = ${px + py}$.`),
        C((z) => `L'incertitude relative sur $x^{3}$ est de $${z}$ %.`, 3 * px, [px, px ** 3 === 3 * px ? px + 1 : px ** 3], `L'exposant multiplie l'incertitude relative : $3 \\times ${px} = ${3 * px}$.`),
        C((z) => `L'incertitude relative sur $\\sqrt{y}$ est de $${z}$ %.`, py / 2, [py, 2 * py], `$\\sqrt{y} = y^{1/2}$ : l'incertitude relative est divisée par $2$.`)
      ], 'Somme ou différence : raisonne en absolu. Produit, quotient ou puissance : raisonne en relatif.', '$\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y}$ pour $f = k\\,x^{a}y^{b}$.');
  };
  const chaineIncert = () => {
    const D = pick([200, 400, 500, 600]), V = pick([20, 25, 40, 50]), pD = pick([1, 2, 3]), pV = pick([4, 5, 6]), C0 = D / V;
    return travail({
      sujet: 'incertitude sur une concentration', corriger: Math.random() < 0.5 && '**Quelle est la bonne incertitude absolue sur la concentration, en mg/L ?**',
      intro: `On dissout $${D}$ mg de médicament A (à $${nb(D * pD / 100)}$ mg près) dans $${V}$ L (à $${nb(V * pV / 100)}$ L près). On cherche l'incertitude maximale sur $C = \\dfrac{D}{V}$, à l'ordre $1$.`,
      etapes: [
        { juste: () => arr(C0, 4), dire: (v) => `concentration : $${D} \\div ${V} = ${nb(v[0])}$ mg/L` },
        { juste: () => pD, faux: () => arr(D * pD / 100, 4), dire: (v, f) => (f ? `incertitude relative sur $D$, en pour cent, lue dans l'énoncé : $${nb(v[1])}$` : `incertitude relative sur $D$, en pour cent : $${nb(D * pD / 100)} \\div ${D} \\times 100 = ${v[1]}$`), pourquoi: `$${nb(D * pD / 100)}$ mg est l'incertitude **absolue** sur $D$. On la divise par $${D}$, puis on multiplie par $100$.` },
        { juste: () => pV, faux: () => arr(V * pV / 100, 4), dire: (v, f) => (f ? `incertitude relative sur $V$, en pour cent, lue dans l'énoncé : $${nb(v[2])}$` : `incertitude relative sur $V$, en pour cent : $${nb(V * pV / 100)} \\div ${V} \\times 100 = ${v[2]}$`), pourquoi: `$${nb(V * pV / 100)}$ L est l'incertitude **absolue** sur $V$. On la divise par $${V}$, puis on multiplie par $100$.` },
        { juste: (v) => arr(v[1] + v[2], 4), faux: (v) => v[2] - v[1], dire: (v, f) => (f ? `incertitude relative sur le quotient, en pour cent : $${nb(v[2])} - ${nb(v[1])} = ${nb(v[3])}$` : `incertitude relative sur le quotient, en pour cent : $${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$`), pourquoi: 'Pour un quotient aussi, les incertitudes relatives **s\'ajoutent** : on ne connaît pas le signe des erreurs et l\'on envisage le pire des cas.' },
        { juste: (v) => arr(v[0] * v[3] / 100, 4), faux: (v) => arr(v[3] / 100, 4), dire: (v, f) => (f ? `incertitude absolue : $${nb(v[3])} \\div 100 = ${nb(v[4])}$` : `incertitude absolue : $${nb(v[0])} \\times ${nb(v[3])} \\div 100 = ${nb(v[4])}$`), pourquoi: 'Une incertitude relative doit être multipliée par la **valeur** pour donner une incertitude absolue, en mg/L.' }
      ],
      indice: 'Quotient : raisonne avec les incertitudes relatives.', indice2: '$\\dfrac{\\Delta C}{C} = \\dfrac{\\Delta D}{D} + \\dfrac{\\Delta V}{V}$, puis $\\Delta C = C \\times \\dfrac{\\Delta C}{C}$.',
      controle: `Le volume, mesuré à $${pV}$ % près, apporte la plus grande part de l'incertitude : c'est lui qu'il faudrait mesurer plus finement.`
    });
  };
  const exposants = () => {
    const [nom, X, Y, Z, a, b, eq] = pick([
      ['la vitesse $v$ de l\'onde de pouls dépend de la rigidité $E$ de l\'artère (en $M\\,L^{-1}\\,T^{-2}$) et de la masse volumique $\\rho$ du sang (en $M\\,L^{-3}$)', 'v', 'E', '\\rho', 0.5, -0.5, 'Pour $T$ : $-1 = -2a$, donc $a = 0{,}5$. Pour $M$ : $0 = a + b$, donc $b = -0{,}5$. Contrôle avec $L$ : $-a - 3b = -0{,}5 + 1{,}5 = 1$, l\'exposant attendu pour une vitesse.'],
      ['la période $\\theta$ (en $T$) d\'un capteur à ressort dépend de sa masse $m$ (en $M$) et de sa raideur $k$ (en $M\\,T^{-2}$)', '\\theta', 'm', 'k', 0.5, -0.5, 'Pour $T$ : $1 = -2b$, donc $b = -0{,}5$. Pour $M$ : $0 = a + b$, donc $a = 0{,}5$.'],
      ['la vitesse $v$ d\'un jet de liquide dépend de la pression $P$ (en $M\\,L^{-1}\\,T^{-2}$) et de la masse volumique $\\rho$ (en $M\\,L^{-3}$)', 'v', 'P', '\\rho', 0.5, -0.5, 'Pour $T$ : $-1 = -2a$, donc $a = 0{,}5$. Pour $M$ : $0 = a + b$, donc $b = -0{,}5$. Contrôle avec $L$ : $-a - 3b = 1$.'],
      ['la durée $t$ (en $T$) d\'une diffusion dépend de la distance $d$ (en $L$) et du coefficient de diffusion $\\mathcal{D}$ (en $L^{2}\\,T^{-1}$)', 't', 'd', '\\mathcal{D}', 2, -1, 'Pour $T$ : $1 = -b$, donc $b = -1$. Pour $L$ : $0 = a + 2b$, donc $a = 2$.'],
      ['la durée $t$ (en $T$) d\'une chute dépend de la hauteur $h$ (en $L$) et de la pesanteur $g$ (en $L\\,T^{-2}$)', 't', 'h', 'g', 0.5, -0.5, 'Pour $T$ : $1 = -2b$, donc $b = -0{,}5$. Pour $L$ : $0 = a + b$, donc $a = 0{,}5$.'],
      ['l\'énergie $E$ (en $M\\,L^{2}\\,T^{-2}$) d\'un objet en mouvement dépend de sa masse $m$ (en $M$) et de sa vitesse $v$ (en $L\\,T^{-1}$)', 'E', 'm', 'v', 1, 2, 'Pour $M$ : $a = 1$. Pour $L$ : $b = 2$. Contrôle avec $T$ : $-b = -2$.'],
      ['le débit $Q$ (en $L^{3}\\,T^{-1}$) dépend de la vitesse $v$ (en $L\\,T^{-1}$) et du rayon $R$ (en $L$)', 'Q', 'v', 'R', 1, 2, 'Pour $T$ : $-1 = -a$, donc $a = 1$. Pour $L$ : $3 = a + b$, donc $b = 2$.'],
      ['la pression $P$ (en $M\\,L^{-1}\\,T^{-2}$) due à un écoulement dépend de la masse volumique $\\rho$ (en $M\\,L^{-3}$) et de la vitesse $v$ (en $L\\,T^{-1}$)', 'P', '\\rho', 'v', 1, 2, 'Pour $M$ : $a = 1$. Pour $T$ : $-2 = -b$, donc $b = 2$. Contrôle avec $L$ : $-3a + b = -1$.'],
      ['la fréquence $f$ (en $T^{-1}$) d\'un capteur à ressort dépend de sa masse $m$ (en $M$) et de sa raideur $k$ (en $M\\,T^{-2}$)', 'f', 'm', 'k', -0.5, 0.5, 'Pour $T$ : $-1 = -2b$, donc $b = 0{,}5$. Pour $M$ : $0 = a + b$, donc $a = -0{,}5$.'],
      ['l\'accélération $\\gamma$ (en $L\\,T^{-2}$) dans une centrifugeuse dépend de la vitesse $v$ (en $L\\,T^{-1}$) et du rayon $R$ (en $L$)', '\\gamma', 'v', 'R', 2, -1, 'Pour $T$ : $-2 = -a$, donc $a = 2$. Pour $L$ : $1 = a + b$, donc $b = -1$.']]);
    return ex('Trouver une loi par ses dimensions', 'Exploiter l\'homogénéité', `On suppose que ${nom}, sous la forme $${X} = k_0\\,${Y}^{a}\\,${Z}^{b}$, où $k_0$ est un nombre sans dimension.\n\n**Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`,
      'Écris la dimension du membre de droite, avec les exposants inconnus.', 'Les exposants de $M$, de $L$ et de $T$ doivent être les mêmes des deux côtés : cela donne un petit système.',
      `${eq}\n\nDonc $(a ; b) = (${nb(a)} ; ${nb(b)})$.\n\nL'analyse dimensionnelle ne donne pas la valeur de $k_0$ : il faut une expérience ou une démonstration.`, { placeholder: '(a ; b)' });
  };
  const precision = () => {
    const [q, n, x] = pick([['le débit d\'un vaisseau, proportionnel à $R^{4}$', 4, 'le rayon $R$'], ['le volume d\'une cellule sphérique, proportionnel à $R^{3}$', 3, 'le rayon $R$'], ['la section d\'une artère, proportionnelle à $R^{2}$', 2, 'le rayon $R$'], ['une énergie cinétique, proportionnelle à $v^{2}$', 2, 'la vitesse $v$']]), p = pick([6, 8, 10, 12, 2, 4]), m = pick([2, 2.5, 3, 4, 5, 8]), U = /vitesse/.test(x) ? 'm/s' : /cellule/.test(q) ? 'µm' : 'mm', v = p / n, d = m * v / 100, a = Math.random() < 0.5;
    if (arr(v, 2) !== G.roundNum(v, 8) || arr(d, 4) !== G.roundNum(d, 8)) return precision();
    return ex('Précision nécessaire sur une mesure', 'Remonter à la précision d\'une donnée', `On veut connaître ${q}, à $${p}$ % près. On mesure ${x}, qui vaut environ $${nb(m)}$ ${U}.\n\n**${a ? 'Avec quelle précision relative, en pourcentage, faut-il faire cette mesure ?' : `Quelle incertitude absolue maximale, en ${U}, peut-on accepter sur cette mesure ?`}**\n\n*Raisonner à l'ordre $1$.*`, a ? v : d,
      'L\'incertitude relative du résultat est un multiple de celle de la mesure.', `$\\dfrac{\\Delta f}{f} = ${n}\\,\\dfrac{\\Delta x}{x}$ : divise l'incertitude voulue par $${n}$.`,
      `Incertitude relative acceptable sur la mesure : $\\dfrac{${p}}{${n}} = ${nb(v)}$ %.\n\n${a ? '' : `En valeur absolue : $${nb(v / 100)} \\times ${nb(m)} = ${nb(arr(d, 4))}$ ${U}.\n\n`}Plus l'exposant est grand, plus la mesure doit être fine.`);
  };
  const jugerFormule = () => {
    const [f, a, b, c, nom, X] = pick([['\\dfrac{x^{2}y}{z}', 2, 1, 1, 'x^{2}y/z', 'x'], ['\\dfrac{x\\,y^{2}}{\\sqrt{z}}', 1, 2, 0.5, '', 'y'], ['\\dfrac{x^{4}y}{z}', 4, 1, 1, '', 'x'], ['\\dfrac{x\\,y}{z^{2}}', 1, 1, 2, '', 'z']]), [p, q, s] = melange([1, 2, 3, 4]).slice(0, 3), t = a * p + b * q + c * s, l = [a * p, b * q, c * s], M = Math.max(...l);
    if (l.filter((x) => x === M).length > 1) return jugerFormule();
    const v = 'xyz'[l.indexOf(M)], val = pick([50, 100, 200]);
    return juger('Bilan d\'incertitude : juger des affirmations', 'Analyser les sources d\'incertitude', `Une grandeur biologique se calcule par $f = ${f}$, où $x$, $y$ et $z$ sont strictement positifs et mesurés à $${p}$ %, $${q}$ % et $${s}$ % près. On trouve $f = ${val}$. On cherche l'incertitude **maximale**, à l'ordre $1$.`,
      () => [
        C((y) => `L'incertitude relative sur $f$ est de $${y}$ %.`, t, [p + q + s, Math.abs(a * p + b * q - c * s)], `$${nb(a)} \\times ${p} + ${nb(b)} \\times ${q} + ${nb(c)} \\times ${s} = ${nb(t)}$.`),
        C((y) => `L'incertitude absolue sur $f$ est $${y}$.`, arr(val * t / 100, 4), [t, arr(val * (p + q + s) / 100, 4)], `$${nb(t / 100)} \\times ${val} = ${nb(arr(val * t / 100, 4))}$.`),
        Ct((y) => `C'est la mesure de $${y}$ qui apporte la plus grande part de l'incertitude.`, v, 'xyz'.split('').filter((y) => y !== v), `Contributions : $${nb(l[0])}$ % pour $x$, $${nb(l[1])}$ % pour $y$, $${nb(l[2])}$ % pour $z$.`),
        P('Comme $z$ est au dénominateur, son incertitude diminue celle de $f$.', false, 'On prend les valeurs absolues : une incertitude s\'ajoute toujours.'),
        P('Si toutes les mesures étaient deux fois plus précises, l\'incertitude relative sur $f$ serait divisée par $2$.', true, 'Chaque contribution serait divisée par $2$.'),
        P('Répéter la mesure de $x$ corrige aussi un défaut de réglage de l\'appareil.', false, 'Un défaut de réglage est une erreur systématique : la moyenne ne la réduit pas.')
      ], 'Calcule la contribution de chaque variable, avec son exposant.', '$\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y} + |c|\\dfrac{\\Delta z}{z}$.');
  };
  const diffRel = () => {
    let a, b, da, db, v; do { a = 10 * rnd(12, 30); b = a - rnd(4, 30); da = pick([1, 2, 3]); db = pick([1, 2, 3]); v = 100 * (da + db) / (a - b); } while (!clair(v, 1) || v > 90);
    const [q, u] = pick([['La masse d\'un prélèvement s\'obtient par différence : tube plein, puis tube vide', 'mg'], ['Un volume prélevé s\'obtient par différence entre deux lectures', 'µL']]);
    return ex('Une petite différence de grandes valeurs', 'Mesurer une perte de précision', `${q}. On lit $${a} \\pm ${da}$ ${u}, puis $${b} \\pm ${db}$ ${u} (incertitudes maximales).\n\n**Quelle est l'incertitude relative sur la différence, en pourcentage ?**${calc(1)}`, arr(v, 1),
      'Pour une différence, travaille d\'abord avec les incertitudes absolues.', 'Les incertitudes absolues s\'ajoutent ; divise ensuite par la valeur de la différence.',
      `Différence : $${a} - ${b} = ${a - b}$ ${u}. Incertitude absolue : $${da} + ${db} = ${da + db}$ ${u}.\n\nIncertitude relative : $\\dfrac{${da + db}}{${a - b}} ${eg((da + db) / (a - b), 3)}$, soit $${nb(arr(v, 1))}$ %.\n\nChaque lecture était pourtant précise, à $${nb(arr(100 * da / a, 1))}$ % près environ pour la première. Il vaut mieux mesurer directement une petite quantité quand c'est possible.`);
  };
  const repeter = () => {
    const s = pick([2, 3, 4, 5, 6, 8, 10, 12]), c = pick([0.5, 1, 1.5, 2, 2.5]), x = (s / c) ** 2;
    if (x < 3 || x > 150) return repeter();
    const n = Math.ceil(x - 1e-9);
    return ex('Combien de mesures répéter ?', 'Réduire une incertitude aléatoire', `Une mesure de pression a une incertitude-type de $${s}$ mmHg, due à des erreurs aléatoires indépendantes. On fait la moyenne de $n$ mesures.\n\n**Quel est le plus petit $n$ pour lequel l'incertitude-type de la moyenne est au plus $${nb(c)}$ mmHg ?**`, n,
      'L\'incertitude-type d\'une moyenne diminue quand on répète, mais lentement.', '$\\dfrac{\\sigma}{\\sqrt{n}} \\leq c$ équivaut à $n \\geq \\left(\\dfrac{\\sigma}{c}\\right)^{2}$.',
      `$n \\geq \\left(\\dfrac{${s}}{${nb(c)}}\\right)^{2} ${eg(x, 2)}$, donc $n = ${n}$ mesures.\n\nPour diviser l'incertitude par $2$, il faut $4$ fois plus de mesures. Une erreur systématique, elle, ne diminuerait pas du tout.`, { placeholder: 'Un entier' });
  };
  const facteurPH = () => {
    const a = arr(rnd(680, 760) / 100, 2), d = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1, 2]), b = arr(a - d, 2), v = 10 ** d; if (!clair(v, 1)) return facteurPH();
    return ex('Baisse de pH et concentration', 'Utiliser le logarithme décimal', `Dans un liquide biologique, le pH passe de $${nb(a)}$ à $${nb(b)}$.\n\n**Par combien la concentration en ions $\\text{H}_3\\text{O}^{+}$ est-elle multipliée ?**${calc(1)}`, arr(v, 1),
      'Exprime chaque concentration à l\'aide du pH.', '$[\\text{H}_3\\text{O}^{+}] = 10^{-\\text{pH}}$ : le quotient des concentrations est $10^{\\text{pH}_1 - \\text{pH}_2}$.',
      `$\\dfrac{10^{-${nb(b)}}}{10^{-${nb(a)}}} = 10^{${nb(a)} - ${nb(b)}} = 10^{${nb(d)}} ${eg(v, 1)}$.\n\n${d === 1 || d === 2 ? 'Chaque unité de pH en moins multiplie la concentration par $10$.' : 'L\'échelle est logarithmique : une petite baisse de pH cache une forte hausse de la concentration.'}`.replace(/10\^\{1\}/, '10'));
  };

  // ===================================================================== pass-10 : équations différentielles et pharmacocinétique
  const c0 = () => {
    const V = pick([10, 15, 20, 25, 30, 40, 50]), C = pick([2, 4, 5, 6, 8, 10, 12, 1.5]), D = V * C, q = rnd(0, 2);
    const e = [['Volume de distribution', `Juste après l'injection intraveineuse de $${nb(D)}$ mg de médicament A, la concentration sanguine est de $${nb(C)}$ mg/L.\n\n**Quel est le volume de distribution, en litres ?**`, V, `$V = \\dfrac{D}{C_0} = \\dfrac{${nb(D)}}{${nb(C)}} = ${V}$ L.\n\nCe volume est **apparent** : il peut dépasser le volume du corps si le médicament se fixe dans les tissus.`], ['Concentration juste après l\'injection', `On injecte en une fois $${nb(D)}$ mg de médicament A par voie intraveineuse. Son volume de distribution est de $${V}$ L.\n\n**Quelle est la concentration initiale, en mg/L ?**`, C, `$C_0 = \\dfrac{D}{V} = \\dfrac{${nb(D)}}{${V}} = ${nb(C)}$ mg/L.\n\nContrôle : $${nb(C)}$ mg dans chacun des $${V}$ L font bien $${nb(D)}$ mg.`], ['Dose pour une concentration visée', `Le volume de distribution du médicament A est de $${V}$ L. On vise une concentration de $${nb(C)}$ mg/L juste après une injection intraveineuse.\n\n**Quelle dose faut-il injecter, en milligrammes ?**`, D, `$D = C_0 \\times V = ${nb(C)} \\times ${V} = ${nb(D)}$ mg.\n\nLe résultat dépend du volume de distribution du patient : ce modèle à un compartiment reste une approximation.`]][q];
    return ex(e[0], 'Relier dose, volume et concentration', e[1], e[2], 'Au moment de l\'injection, toute la dose se répartit dans le volume de distribution.', '$C_0 = \\dfrac{D}{V}$.', e[3]);
  };
  const clair1 = () => {
    let k, V, Cl; do { k = pick([0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]); V = pick([10, 20, 30, 40, 50, 60]); Cl = arr(k * V, 4); } while (Cl > 14);
    const q = Math.random() < 0.5;
    return q ? ex('Clairance à partir de k et V', 'Calculer une clairance', `Un médicament A a une constante d'élimination $k = ${nb(k)}$ h$^{-1}$ et un volume de distribution de $${V}$ L.\n\n**Quelle est sa clairance, en L/h ?**`, Cl, 'La clairance est le volume de sang totalement débarrassé du médicament par heure.', '$Cl = kV$.', `$Cl = ${nb(k)} \\times ${V} = ${nb(Cl)}$ L/h.\n\nContrôle des unités : h$^{-1}$ multiplié par des litres donne bien des L/h.`)
      : ex('Constante d\'élimination à partir de la clairance', 'Exploiter une clairance', `Un médicament A a une clairance de $${nb(Cl)}$ L/h et un volume de distribution de $${V}$ L.\n\n**Quelle est sa constante d'élimination $k$, en h$^{-1}$ ?**`, k, 'Pars de la relation entre clairance, constante d\'élimination et volume.', '$Cl = kV$, donc $k = \\dfrac{Cl}{V}$.', `$k = \\dfrac{${nb(Cl)}}{${V}} = ${nb(k)}$ h$^{-1}$.\n\nÀ clairance égale, un plus grand volume de distribution ralentit l'élimination : la demi-vie s'allonge.`);
  };
  const biodispo = () => {
    const iv = pick([20, 40, 50, 80, 100, 120]), F = pick([0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), or = iv * F;
    return ex('Biodisponibilité à dose égale', 'Calculer une biodisponibilité', `Une même dose de médicament A donne une aire sous la courbe de $${iv}$ mg·h/L par voie intraveineuse et de $${nb(or)}$ mg·h/L par voie orale.\n\n**Quelle est la biodisponibilité de la forme orale, en pourcentage ?**`, 100 * F,
      'La voie intraveineuse sert de référence : toute la dose atteint le sang.', '$F = \\dfrac{\\text{AUC orale}}{\\text{AUC intraveineuse}}$, à dose égale.',
      `$F = \\dfrac{${nb(or)}}{${iv}} = ${nb(F)}$, soit $${arr(100 * F)}$ %.\n\nLe reste, $${arr(100 - 100 * F)}$ % de la dose, n'a pas été absorbé ou a été éliminé avant d'atteindre la circulation générale.`);
  };
  /** Situation à demi-vie simple : C0, T, k = ln2/T */
  const jugerPK = () => {
    let D, V, T, Ci, k, Cl, A; do { D = pick([100, 200, 300, 400, 500]); V = pick([10, 20, 25, 40, 50]); T = pick([2, 3, 4, 6, 8, 12]); Ci = D / V; k = Math.log(2) / T; Cl = k * V; A = Ci / k; } while (!clair(k, 3) || !clair(Cl, 1) || !clair(A, 0) || Ci < 2 || Cl < 0.8);
    return juger('Une injection intraveineuse : juger des affirmations', 'Exploiter le modèle à un compartiment', `On injecte $${D}$ mg de médicament A en une fois. Son volume de distribution est de $${V}$ L et sa demi-vie de $${T}$ h (modèle à un compartiment). Calculatrice utile.`,
      () => [
        CI(D, V, Ci),
        C((y) => `Après $${3 * T}$ h, la concentration est de $${y}$ mg/L.`, Ci / 8, [arr(Ci / 6, 3), arr(Ci / 3, 3)], `Trois demi-vies : $\\dfrac{${nb(Ci)}}{2^{3}} = ${nb(Ci / 8)}$ mg/L.`),
        C((y) => `La constante d'élimination est d'environ $${y}$ h$^{-1}$.`, arr(k, 3), [arr(1 / T, 3), arr(T * Math.log(2), 3)], `$k = \\dfrac{\\ln 2}{${T}} \\approx ${nb(arr(k, 3))}$.`),
        C((y) => `La clairance est d'environ $${y}$ L/h.`, arr(Cl, 1), [arr(k, 1) || 0.1, arr(V / T, 1)], `$Cl = kV = \\dfrac{\\ln 2}{${T}} \\times ${V} \\approx ${nb(arr(Cl, 1))}$.`),
        C((y) => `L'aire sous la courbe est d'environ $${y}$ mg·h/L.`, arr(A), [arr(Ci * T), arr(A / 2)], `$\\dfrac{C_0}{k} = \\dfrac{${nb(Ci)} \\times ${T}}{\\ln 2} \\approx ${nb(arr(A))}$.`),
        P('Si l\'on double la dose, la demi-vie double.', false, 'La demi-vie ne dépend que de $k$. En doublant la dose, on ne gagne qu\'une demi-vie avant de retrouver la même concentration.'),
        P('Si l\'on double la dose, l\'aire sous la courbe double.', true, '$\\text{AUC} = \\dfrac{D}{Cl}$ est proportionnelle à la dose dans ce modèle.')
      ], 'Calcule d\'abord $C_0$ et $k$.', '$C_0 = \\dfrac{D}{V}$, $k = \\dfrac{\\ln 2}{t_{1/2}}$, $Cl = kV$, $\\text{AUC} = \\dfrac{D}{Cl}$.');
  };
  const CI = (D, V, x) => C((y) => `La concentration initiale est de $${y}$ mg/L.`, x, [arr(V / D, 3), D], `$\\dfrac{${D}}{${V}} = ${nb(x)}$.`);
  const aucCl = () => {
    let D, Cl, A; do { Cl = pick([2, 2.5, 4, 5, 6, 8, 10, 12]); A = pick([12.5, 20, 25, 40, 50, 60, 75, 80]); D = Cl * A; } while (D < 50 || D > 800 || !Number.isInteger(D));
    const q = Math.random() < 0.5, f = pick([2, 3, 4].filter((z) => arr(D / z, 1) === G.roundNum(D / z, 8)));
    return q ? ex('Clairance à partir de l\'aire sous la courbe', 'Exploiter une aire sous la courbe', `Après l'injection intraveineuse de $${D}$ mg de médicament A, l'aire sous la courbe de concentration, de $0$ à l'infini, vaut $${nb(A)}$ mg·h/L.\n\n**Quelle est la clairance du médicament, en L/h ?**`, Cl, 'L\'aire sous la courbe mesure l\'exposition totale au médicament.', '$\\text{AUC} = \\dfrac{D}{Cl}$.', `$Cl = \\dfrac{D}{\\text{AUC}} = \\dfrac{${D}}{${nb(A)}} = ${nb(Cl)}$ L/h.\n\nUnités : des mg divisés par des mg·h/L donnent des L/h.\n\nCette méthode ne demande de connaître ni $k$, ni le volume de distribution.`)
      : ex('Exposition et insuffisance rénale', 'Prévoir l\'effet d\'une clairance réduite', `Chez un sujet sain, $${D}$ mg de médicament A injectés donnent une aire sous la courbe de $${nb(A)}$ mg·h/L. Chez un patient insuffisant rénal, la clairance est divisée par $${f}$.\n\n**Quelle dose donnerait à ce patient la même exposition, en milligrammes ?**`, D / f, 'Que devient l\'aire sous la courbe si la dose ne change pas ?', '$\\text{AUC} = \\dfrac{D}{Cl}$ : pour garder le même quotient, on modifie la dose comme la clairance.', `Avec la même dose, l'exposition serait multipliée par $${f}$ : $${nb(A)} \\times ${f} = ${nb(A * f)}$ mg·h/L.\n\nPour retrouver $${nb(A)}$ mg·h/L, on divise la dose par $${f}$ : $\\dfrac{${D}}{${f}} = ${nb(arr(D / f, 2))}$ mg.\n\nC'est un calcul de modèle ; en pratique, l'adaptation d'une dose est une décision médicale.`);
  };
  const lirePK = () => {
    const T = pick([2, 3, 4, 5]), c = pick([8, 16, 12, 20, 24, 40]), xm = 5 * T, ym = c * 1.25, py = c / 8, g = repere(xm, T / 2 === 1.5 || T / 2 === 2.5 ? T / 2 : T / 2, ym, py, 'temps (h)', 'C (mg/L)');
    const fig = svg(g.w, g.h, `Courbe d'élimination exponentielle, temps de 0 à ${xm} h, concentration en mg/L. Points marqués : (0 ; ${dec(c)}), (${T} ; ${dec(c / 2)}), (${2 * T} ; ${dec(c / 4)}).`, g.b + courbe(g, (x) => c * 2 ** (-x / T), 0, xm) + [0, 1, 2].map((i) => dot(g.X(i * T), g.Y(c / 2 ** i), ROUGE)).join(''));
    const q = Math.random() < 0.5, V = pick([5, 10, 20, 25]);
    return q ? ex('Demi-vie lue sur une courbe d\'élimination', 'Lire une courbe de concentration', `La courbe donne la concentration du médicament A après une injection intraveineuse.${fig}**Donne le couple (concentration initiale en mg/L ; demi-vie en h).**`, `(${txt(c)} ; ${T})`, 'La concentration initiale se lit au temps $0$.', 'Cherche le temps où la concentration est la moitié de la valeur initiale.', `Au temps $0$ : $C_0 = ${nb(c)}$ mg/L.\n\nLa moitié, $${nb(c / 2)}$ mg/L, est atteinte à $${T}$ h : $t_{1/2} = ${T}$ h.\n\nContrôle : à $${2 * T}$ h, la concentration est de $${nb(c / 4)}$ mg/L, encore divisée par $2$.`, { placeholder: '(C₀ ; demi-vie)' })
      : ex('Dose retrouvée sur une courbe', 'Lire une courbe de concentration', `La courbe donne la concentration du médicament A après une injection intraveineuse. Son volume de distribution est de $${V}$ L.${fig}**Quelle dose a été injectée, en milligrammes ?**`, c * V, 'Quelle concentration faut-il lire : au début ou à la fin ?', '$C_0 = \\dfrac{D}{V}$, avec $C_0$ lue au temps $0$.', `Au temps $0$, la courbe donne $C_0 = ${nb(c)}$ mg/L.\n\n$D = C_0 \\times V = ${nb(c)} \\times ${V} = ${nb(c * V)}$ mg.\n\nLe reste de la courbe renseigne sur l'élimination, pas sur la dose.`);
  };
  const jugerPerf = () => {
    let R, Cl, S, T; do { Cl = pick([2, 4, 5, 8, 10]); S = pick([2, 4, 5, 8, 10, 12, 16, 20]); R = Cl * S; T = pick([2, 3, 4, 5]); } while (R > 100 || R < 8);
    const xm = 6 * T, g = repere(xm, T, S * 1.25, S / 4, 'temps (h)', 'C (mg/L)'), fig = svg(g.w, g.h, `Courbe d'une perfusion à débit constant. La concentration part de 0, vaut ${dec(S / 2)} mg/L à ${T} h et ${dec(3 * S / 4)} mg/L à ${2 * T} h, et tend vers le plateau ${dec(S)} mg/L (en pointillés).`, g.b + L(g.X(0), g.Y(S), g.X(xm), g.Y(S), { c: ROUGE, w: 1.5, d: '6 4' }) + courbe(g, (x) => S * (1 - 2 ** (-x / T)), 0, xm) + dot(g.X(T), g.Y(S / 2)) + dot(g.X(2 * T), g.Y(3 * S / 4)));
    return juger('Une perfusion continue : juger des affirmations', 'Interpréter une courbe de perfusion', `On perfuse le médicament A à débit constant, $${R}$ mg/h. La courbe donne la concentration en fonction du temps.${fig}`,
      () => [
        C((y) => `La demi-vie du médicament est de $${y}$ h.`, T, [2 * T, 5 * T], `La moitié du plateau est atteinte au bout d'une demi-vie : ici à $${T}$ h.`),
        C((y) => `La clairance est de $${y}$ L/h.`, Cl, [R * S, arr(S / R, 3)], `$Cl = \\dfrac{R_0}{C_{ss}} = \\dfrac{${R}}{${nb(S)}} = ${nb(Cl)}$.`),
        C((y) => `Avec un débit de $${2 * R}$ mg/h, le plateau serait de $${y}$ mg/L.`, 2 * S, [S, 4 * S], 'Le plateau est proportionnel au débit.'),
        P('Avec un débit double, on atteindrait la moitié du nouveau plateau deux fois plus vite.', false, 'Le temps pour atteindre la moitié du plateau est toujours la demi-vie : il ne dépend pas du débit.'),
        P('Au plateau, la quantité éliminée chaque heure est égale à la quantité perfusée.', true, 'La concentration ne varie plus : les entrées compensent les sorties.'),
        C((y) => `À $${3 * T}$ h, la concentration est à $${y}$ % du plateau.`, 87.5, [75, 100], `Il manque $\\dfrac{1}{2^{3}} = 12{,}5$ % du plateau après trois demi-vies.`),
        P('Si l\'on arrête la perfusion au plateau, la concentration devient nulle après deux demi-vies.', false, 'Il reste alors $\\dfrac{1}{4}$ de la concentration du plateau.')
      ], 'Repère le plateau, puis le temps où la moitié du plateau est atteinte.', '$C_{ss} = \\dfrac{R_0}{Cl}$ et $C(t) = C_{ss}\\left(1 - e^{-kt}\\right)$.');
  };
  const cmaxRep = () => {
    const m = pick([1, 2, 3]), T = pick([4, 6, 8, 12]), V = pick([10, 20, 25, 40]), dC = pick([3, 6, 7, 9, 12, 14, 15, 21]), D = V * dC, q = 2 ** m, mx = dC * q / (q - 1), mn = mx / q;
    if (arr(mx, 2) !== G.roundNum(mx, 8) || arr(mn, 2) !== G.roundNum(mn, 8) || D > 600) return cmaxRep();
    return ex('Maximum et minimum à l\'équilibre', 'Étudier des injections répétées', `On injecte $${D}$ mg de médicament A toutes les $${m * T}$ h. Son volume de distribution est de $${V}$ L et sa demi-vie de $${T}$ h.\n\n**À l'équilibre, donne le couple (concentration juste après une injection ; concentration juste avant la suivante), en mg/L.**`, `(${txt(mx)} ; ${txt(mn)})`,
      `Combien de demi-vies y a-t-il entre deux injections ?`, `Chaque injection ajoute $\\dfrac{D}{V}$ ; entre deux injections, la concentration est divisée par $${q}$.`,
      `Chaque injection ajoute $\\dfrac{${D}}{${V}} = ${nb(dC)}$ mg/L.\n\nEntre deux injections, $${m}$ demi-vie${m > 1 ? 's' : ''} : la concentration est divisée par $${m > 1 ? `2^{${m}} = ` : ''}${q}$.\n\nÀ l'équilibre, $C_{\\max} = \\dfrac{C_{\\max}}{${q}} + ${nb(dC)}$, donc $C_{\\max} = ${nb(dC)} \\times \\dfrac{${q}}{${q - 1}} = ${nb(mx)}$ mg/L.\n\nJuste avant l'injection suivante : $\\dfrac{${nb(mx)}}{${q}} = ${nb(mn)}$ mg/L.\n\nContrôle : l'écart entre les deux vaut bien $${nb(dC)}$ mg/L.`, { placeholder: '(maximum ; minimum)' });
  };
  const cmoyRep = () => {
    let D, F, Cl, t, v; do { D = pick([100, 200, 250, 400, 500, 600]); F = pick([0.5, 0.6, 0.75, 0.8, 0.9]); Cl = pick([2, 2.5, 4, 5, 8, 10]); t = pick([6, 8, 12, 24]); v = F * D / (Cl * t); } while (arr(v, 2) !== G.roundNum(v, 8) || v < 0.5 || v > 20);
    const q = Math.random() < 0.5;
    return q ? ex('Concentration moyenne à l\'équilibre', 'Étudier des prises répétées', `Un patient prend $${D}$ mg de médicament A par voie orale toutes les $${t}$ h. La biodisponibilité est de $${arr(100 * F)}$ % et la clairance de $${nb(Cl)}$ L/h.\n\n**Quelle est la concentration moyenne à l'équilibre, en mg/L ?**`, v, 'Calcule d\'abord la quantité qui atteint réellement le sang.', '$C_{\\text{moy}} = \\dfrac{F \\times D}{Cl \\times \\tau}$.', `Quantité absorbée par prise : $${nb(F)} \\times ${D} = ${nb(F * D)}$ mg, soit $\\dfrac{${nb(F * D)}}{${t}}$ mg par heure.\n\n$C_{\\text{moy}} = \\dfrac{${nb(F * D)}}{${nb(Cl)} \\times ${t}} = ${nb(v)}$ mg/L.\n\nC'est la formule du plateau d'une perfusion, avec le débit moyen de médicament.`)
      : ex('Dose pour une concentration moyenne visée', 'Adapter une dose', `On vise une concentration moyenne de $${nb(v)}$ mg/L à l'équilibre, avec une prise orale toutes les $${t}$ h. Le médicament A a une biodisponibilité de $${arr(100 * F)}$ % et une clairance de $${nb(Cl)}$ L/h.\n\n**Quelle dose faut-il à chaque prise, en milligrammes ?**`, D, 'Quelle quantité est éliminée entre deux prises, à la concentration visée ?', '$F \\times D = C_{\\text{moy}} \\times Cl \\times \\tau$.', `Quantité éliminée en $${t}$ h : $${nb(v)} \\times ${nb(Cl)} \\times ${t} = ${nb(arr(v * Cl * t, 4))}$ mg.\n\nCette quantité doit être absorbée à chaque prise : $${nb(F)} \\times D = ${nb(arr(v * Cl * t, 4))}$, donc $D = ${D}$ mg.\n\nLa dose avalée est plus grande que la dose éliminée, car une partie n'atteint pas le sang.`);
  };
  const chainePK = () => {
    let c1, n, dt, V, k, Cl; do { n = pick([4, 8, 2]); c1 = n * pick([2, 3, 4, 5, 10]); dt = pick([4, 6, 8, 12]); V = pick([10, 20, 30, 40, 50]); k = Math.log(n) / dt; Cl = arr(k, 3) * V; } while (!clair(k, 3) || !clair(Cl, 1) || c1 - c1 / n === n);
    const c2 = c1 / n;
    return travail({
      sujet: 'clairance à partir de deux dosages', corriger: Math.random() < 0.5 && '**Quelle est la bonne clairance, en L/h, arrondie au dixième ?**',
      intro: `Après une injection intraveineuse de médicament A, on mesure $${c1}$ mg/L, puis $${c2}$ mg/L $${dt}$ h plus tard. Le volume de distribution est de $${V}$ L. On calcule la clairance.`,
      etapes: [
        { juste: () => n, faux: () => c1 - c2, dire: (v, f) => (f ? `comparaison des concentrations : $${c1} - ${c2} = ${v[0]}$` : `quotient des concentrations : $${c1} \\div ${c2} = ${v[0]}$`), pourquoi: 'L\'élimination est exponentielle : c\'est le **quotient** des concentrations qui compte, pas leur différence.' },
        { juste: (v) => arr(Math.log(v[0]), 3), dire: (v) => `logarithme népérien : $\\ln(${v[0]}) \\approx ${nb(v[1])}$` },
        { juste: (v) => arr(v[1] / dt, 3), faux: (v) => arr(v[1] * dt, 3), dire: (v, f) => (f ? `constante d'élimination : $${nb(v[1])} \\times ${dt} ${eg(v[1] * dt, 3)}$` : `constante d'élimination : $${nb(v[1])} \\div ${dt} ${eg(v[1] / dt, 3)}$`), pourquoi: '$k = \\dfrac{\\ln(C_1/C_2)}{\\Delta t}$ : on **divise** par la durée. Le résultat est en h$^{-1}$.' },
        { juste: (v) => arr(v[2] * V, 1), faux: (v) => arr(v[2] / V, 4), dire: (v, f) => (f ? `clairance : $${nb(v[2])} \\div ${V} ${eg(v[2] / V, 4)}$` : `clairance : $${nb(v[2])} \\times ${V} ${eg(v[2] * V, 1)}$`), pourquoi: '$Cl = kV$ : on **multiplie** par le volume. Le résultat doit être en L/h.' }
      ],
      indice: 'Contrôle l\'unité de chaque ligne.', indice2: '$k = \\dfrac{\\ln(C_1/C_2)}{\\Delta t}$ en h$^{-1}$, puis $Cl = kV$ en L/h.',
      controle: `De $${c1}$ à $${c2}$ mg/L, il y a $${Math.log2(n)}$ demi-vie${n > 2 ? 's' : ''} en $${dt}$ h : la demi-vie est de $${nb(arr(dt / Math.log2(n), 2))}$ h environ.`
    });
  };
  const ordrePK = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer la formule du plateau', competence: 'Ordonner une démonstration', sujet: 'La concentration pendant une perfusion vérifie $C\'(t) = \\dfrac{R_0}{V} - kC(t)$ et $C(0) = 0$, avec $k > 0$. On veut démontrer que $C(t) = \\dfrac{R_0}{kV}\\left(1 - e^{-kt}\\right)$.',
    etapes: ['On reconnaît une équation de la forme $y\' = ay + b$, avec $a = -k$ et $b = \\dfrac{R_0}{V}$.', 'Ses solutions sont les fonctions $C(t) = Ke^{-kt} + \\dfrac{R_0}{kV}$, où $K$ est un réel.', 'On écrit la condition initiale : $0 = K + \\dfrac{R_0}{kV}$, donc $K = -\\dfrac{R_0}{kV}$.', 'On remplace $K$ et on met $\\dfrac{R_0}{kV}$ en facteur, ce qui donne la formule.'],
    retenir: 'Quand $t$ devient grand, $e^{-kt}$ tend vers $0$ et $C$ tend vers le plateau $\\dfrac{R_0}{kV}$.', indice: 'La condition initiale sert après la résolution générale.'
  }) : G._orderQuestion({
    titre: 'Démontrer le maximum à l\'équilibre', competence: 'Ordonner une démonstration', sujet: 'On injecte la même dose $D$ toutes les $\\tau$ heures. On admet qu\'un régime d\'équilibre s\'installe, et on note $C_{\\max}$ la concentration juste après chaque injection.',
    etapes: ['Entre deux injections, la concentration est multipliée par $e^{-k\\tau}$ : juste avant la suivante, elle vaut $C_{\\max}e^{-k\\tau}$.', 'L\'injection suivante ajoute $\\dfrac{D}{V}$ : la concentration devient $C_{\\max}e^{-k\\tau} + \\dfrac{D}{V}$.', 'À l\'équilibre, ce nouveau maximum est égal au précédent : $C_{\\max} = C_{\\max}e^{-k\\tau} + \\dfrac{D}{V}$.', 'On regroupe : $C_{\\max}\\left(1 - e^{-k\\tau}\\right) = \\dfrac{D}{V}$.', 'On divise par $1 - e^{-k\\tau}$, qui n\'est pas nul : $C_{\\max} = \\dfrac{D/V}{1 - e^{-k\\tau}}$.'],
    retenir: 'À l\'équilibre, ce qui est éliminé entre deux injections est exactement remplacé.', indice: 'On suit la concentration pendant un intervalle complet, puis on écrit l\'équilibre.'
  }));
  /** Concentration en dents de scie à l'équilibre */
  const scieFig = (mx, mn, tau, n, ym, py) => { const g = repere(n * tau, tau / 2, ym, py, 'temps (h)', 'C (mg/L)'); let b = g.b; for (let i = 0; i < n; i++) { b += courbe(g, (x) => mx * (mn / mx) ** ((x - i * tau) / tau), i * tau, (i + 1) * tau); if (i) b += L(g.X(i * tau), g.Y(mn), g.X(i * tau), g.Y(mx), { c: BLEU, w: 2.5 }); } return svg(g.w, g.h, `Concentration en dents de scie à l'équilibre : toutes les ${tau} h, elle remonte à ${dec(mx)} mg/L puis redescend à ${dec(mn)} mg/L.`, b); };
  const jugerRep = () => {
    const m = pick([1, 2]), q = 2 ** m, mn = pick([2, 3, 4, 5]), mx = mn * q, tau = pick([6, 8, 12]), V = pick([10, 20, 25, 40]), T = tau / m, D = (mx - mn) * V, py = mx > 12 ? 4 : mx > 6 ? 2 : 1;
    return juger('Prises répétées : juger des affirmations', 'Interpréter une courbe à l\'équilibre', `On injecte la même dose de médicament A à intervalles réguliers. Le volume de distribution est de $${V}$ L. La courbe est tracée une fois l'équilibre atteint ; le temps est compté à partir d'une injection.${scieFig(mx, mn, tau, 3, py * Math.ceil(mx * 1.15 / py), py)}`,
      () => [
        C((y) => `On injecte une dose toutes les $${y}$ h.`, tau, [tau / 2, 2 * tau], `La concentration remonte brutalement toutes les $${tau}$ h.`),
        C((y) => `La demi-vie du médicament est de $${y}$ h.`, T, [2 * T, T / 2], `En $${tau}$ h, la concentration est divisée par $${q}$ : $${m}$ demi-vie${m > 1 ? 's' : ''}.`),
        C((y) => `Chaque dose est de $${y}$ mg.`, D, [mx * V, mn * V === D ? 2 * mx * V : mn * V], `Une injection ajoute $${mx} - ${mn} = ${mx - mn}$ mg/L, dans $${V}$ L : $${D}$ mg.`),
        P(`Si l'on saute une injection, la concentration descend à $${nb(mn / q)}$ mg/L avant l'injection suivante.`, true, `Pendant $${tau}$ h de plus, elle est encore divisée par $${q}$ : $\\dfrac{${mn}}{${q}} = ${nb(mn / q)}$.`),
        P('Avec une dose deux fois plus faible, injectée deux fois plus souvent, l\'écart entre maximum et minimum serait plus petit.', true, 'Chaque injection ajouterait deux fois moins de médicament, pour la même concentration moyenne.'),
        P('Si l\'on double la dose, l\'équilibre est atteint plus vite.', false, 'Les concentrations doublent, mais le délai ne dépend que de la demi-vie.'),
        P(`La concentration moyenne est exactement $\\dfrac{${mx} + ${mn}}{2} = ${nb((mx + mn) / 2)}$ mg/L.`, false, 'La décroissance est exponentielle, donc plus rapide au début : la moyenne sur un intervalle est plus petite que le milieu.')
      ], 'Lis le maximum, le minimum et l\'intervalle entre deux injections.', 'Une injection ajoute $\\dfrac{D}{V} = C_{\\max} - C_{\\min}$ ; entre deux injections, la concentration est multipliée par $e^{-k\\tau}$.');
  };
  const intervalle = () => {
    let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
    return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
      'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
      `$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
  };
  const demiVieEff = () => {
    const [a, b, e] = pick([[6, 3, 2], [6, 12, 4], [8, 24, 6], [12, 4, 3], [10, 15, 6], [20, 5, 4], [30, 6, 5], [24, 12, 8], [6, 6, 3], [36, 18, 12], [60, 12, 10], [40, 10, 8]]);
    return ex('Demi-vie effective d\'un traceur', 'Combiner deux éliminations', `Un traceur radioactif a une demi-vie physique de $${a}$ h. L'organisme l'élimine en plus avec une demi-vie biologique de $${b}$ h.\n\n**Quelle est la demi-vie effective du traceur dans l'organisme, en heures ?**`, e,
      'Les deux phénomènes agissent en même temps : ce sont leurs constantes qui s\'additionnent.', '$k_{\\text{total}} = \\dfrac{\\ln 2}{T_1} + \\dfrac{\\ln 2}{T_2}$, donc $\\dfrac{1}{T} = \\dfrac{1}{T_1} + \\dfrac{1}{T_2}$.',
      `$\\dfrac{1}{T} = \\dfrac{1}{${a}} + \\dfrac{1}{${b}} = \\dfrac{${a + b}}{${a * b}}$, donc $T = \\dfrac{${a * b}}{${a + b}} = ${e}$ h.\n\nContrôle : la demi-vie effective est plus courte que chacune des deux, $${a}$ h et $${b}$ h. Additionner les demi-vies donnerait une disparition plus lente, ce qui est absurde.`);
  };
  const clOrale = () => {
    let D, F, A, Cl; do { D = pick([200, 250, 400, 500, 600, 800]); F = pick([0.4, 0.5, 0.6, 0.75, 0.8]); A = pick([20, 25, 30, 40, 50, 60]); Cl = F * D / A; } while (arr(Cl, 1) !== G.roundNum(Cl, 8) || Cl < 1.5 || Cl > 15);
    const V = pick([20, 30, 40, 50]), T = Math.log(2) * V / Cl, q = Math.random() < 0.5; if (!clair(T, 1)) return clOrale();
    return q ? ex('Clairance après une prise orale', 'Tenir compte de la biodisponibilité', `Une prise orale de $${D}$ mg de médicament A, de biodisponibilité $${arr(100 * F)}$ %, donne une aire sous la courbe de $${A}$ mg·h/L.\n\n**Quelle est la clairance, en L/h ?**`, Cl, 'Toute la dose avalée n\'atteint pas la circulation générale.', '$Cl = \\dfrac{F \\times D}{\\text{AUC}}$.', `Dose qui atteint le sang : $${nb(F)} \\times ${D} = ${nb(F * D)}$ mg.\n\n$Cl = \\dfrac{${nb(F * D)}}{${A}} = ${nb(Cl)}$ L/h.\n\nOublier la biodisponibilité donnerait $${nb(arr(D / A, 2))}$ L/h environ : la clairance serait surestimée.`)
      : ex('De l\'exposition à la demi-vie', 'Enchaîner plusieurs relations', `Une prise orale de $${D}$ mg de médicament A, de biodisponibilité $${arr(100 * F)}$ %, donne une aire sous la courbe de $${A}$ mg·h/L. Le volume de distribution est de $${V}$ L.\n\n**Quelle est la demi-vie d'élimination, en heures ?**${calc(1)}`, arr(T, 1), 'Cherche d\'abord la clairance, puis la constante d\'élimination.', '$Cl = \\dfrac{F \\times D}{\\text{AUC}}$, $k = \\dfrac{Cl}{V}$, $t_{1/2} = \\dfrac{\\ln 2}{k}$.', `$Cl = \\dfrac{${nb(F)} \\times ${D}}{${A}} = ${nb(Cl)}$ L/h.\n\n$k = \\dfrac{${nb(Cl)}}{${V}} ${eg(Cl / V, 4)}$ h$^{-1}$.\n\n$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{${V} \\times \\ln 2}{${nb(Cl)}} ${eg(T, 1)}$ h.\n\nLa demi-vie dépend à la fois de la clairance et du volume : elle ne suffit pas à décrire la capacité d'élimination.`);
  };

  // ===================================================================== pass-11 : corrélation et régression linéaire
  const VX = [['dose de médicament A', 'mg', 'baisse de pression', 'mmHg'], ['âge', 'ans', 'pression systolique', 'mmHg'], ['durée d\'activité', 'h par semaine', 'fréquence cardiaque de repos', 'bpm'], ['taille', 'cm', 'capacité vitale', 'dL']];
  const manquant = () => {
    const n = pick([4, 5]), x = Array.from({ length: n }, () => rnd(12, 40)), S = x.reduce((a, b) => a + b, 0), t = x[n - 1], g = S / n; if (arr(g, 2) !== g) return manquant();
    const [nom, u] = pick([['baisse de pression', 'mmHg'], ['score de vigilance', 'points'], ['dose', 'mg'], ['concentration', 'mg/L']]), v = nom === 'dose' ? 'x' : 'y';
    return ex('Valeur perdue et point moyen', 'Exploiter le point moyen', `Dans un nuage de $${n}$ points, une valeur de $${v}$ (${nom}, en ${u}) a été effacée. Les autres sont $${x.slice(0, n - 1).join('$ ; $')}$. ${v === 'x' ? 'L\'abscisse' : 'L\'ordonnée'} du point moyen est $\\bar{${v}} = ${nb(g)}$.\n\n**Quelle est la valeur effacée ?**`, t,
      'La moyenne permet de retrouver la somme de toutes les valeurs.', `Somme totale $= ${n} \\times \\bar{${v}}$ ; retranche ensuite les valeurs connues.`,
      `Somme des $${n}$ valeurs : $${n} \\times ${nb(g)} = ${S}$.\n\nSomme des valeurs connues : $${x.slice(0, n - 1).join(' + ')} = ${S - t}$.\n\nValeur effacée : $${S} - ${S - t} = ${t}$ ${u}.\n\nContrôle : la moyenne des $${n}$ valeurs redonne bien $${nb(g)}$.`);
  };
  const rSigne = () => {
    const m = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), a = pick([-3, -2, -1.5, -0.8, -0.4, 0.4, 0.6, 1.2, 2, 3]), b = rnd(40, 160), v = a < 0 ? -m : m, p = arr(100 * m * m);
    return ex('Retrouver r à partir de la droite', 'Relier r, r² et la pente', `Une droite de régression a pour équation $y = ${nb(a)}x + ${b}$. Elle explique $${p}$ % de la variance de $y$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, v,
      'La part de variance expliquée donne $r^{2}$, qui a deux racines carrées possibles.', 'Le signe de $r$ est celui de la pente de la droite.',
      `$r^{2} = ${nb(p / 100)}$, donc $r = ${nb(m)}$ ou $r = ${nb(-m)}$.\n\nLa pente $${nb(a)}$ est ${a < 0 ? 'négative : $y$ diminue quand $x$ augmente' : 'positive : $y$ augmente avec $x$'}. Donc $r = ${nb(v)}$.\n\nLa valeur de la pente n'intervient pas, seulement son signe.`);
  };
  const residu = () => {
    const [x, ux, y, uy, a, b, X] = pick([['âge', 'ans', 'pression systolique', 'mmHg', 0.5, 100, [30, 40, 50, 60, 70]], ['dose', 'mg', 'baisse de pression', 'mmHg', 2.5, 4, [2, 4, 6, 8]], ['durée de sommeil', 'h', 'score de vigilance', 'points', 6, 20, [5, 6, 7, 8]], ['taille', 'cm', 'masse', 'kg', 0.8, -66, [160, 165, 170, 175, 180]]]), x0 = pick(X), h = a * x0 + b, e = pick([-9, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]), o = arr(h + e, 3);
    return ex('Résidu d\'une observation', 'Comparer une mesure à la droite', `La droite de régression de $y$ (${y}, en ${uy}) en $x$ (${x}, en ${ux}) a pour équation $y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Pour un patient, on a mesuré $x = ${x0}$ et $y = ${nb(o)}$.\n\n**Calcule le résidu : valeur observée moins valeur prédite.**`, e,
      'Commence par la valeur que la droite prédit pour ce patient.', 'Résidu $= y - \\hat{y}$ : il est positif si le point est au-dessus de la droite.',
      `Valeur prédite : $\\hat{y} = ${nb(a)} \\times ${x0} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${nb(h)}$ ${uy}.\n\nRésidu : $${nb(o)} - ${nb(h)} = ${nb(e)}$ ${uy}.\n\nLe point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite : la prédiction est une moyenne, pas une certitude.`);
  };
  /** Petit jeu entier : x régulier, y quelconque */
  const jeu = () => { let x, y, mx, my, c, vx, vy; const n = 5; do { const p = pick([1, 2, 5, 10]); x = [1, 2, 3, 4, 5].map((i) => i * p); const a = pick([-3, -2, 2, 3, 4]), d = rnd(12, 40); y = [1, 2, 3, 4, 5].map((i) => d + a * i + rnd(-3, 3)); mx = 3 * p; my = y.reduce((s, z) => s + z, 0) / n; c = x.reduce((s, z, i) => s + (z - mx) * (y[i] - my), 0) / n; vx = 2 * p * p; vy = y.reduce((s, z) => s + (z - my) ** 2, 0) / n; } while (!Number.isInteger(my) || Math.min(...y) < 2 || !c || new Set(y).size < 4); return { x, y, mx, my, c, vx, vy, n }; };
  const covEcarts = () => {
    const { x, y, mx, my, c, n } = jeu(), e = x.map((z) => z - mx), f = y.map((z) => z - my), p = (z) => (z < 0 ? `(${z})` : z);
    return ex('Covariance à partir des écarts', 'Calculer une covariance', `Pour $5$ patients, on a déjà calculé les écarts à la moyenne.\n\n${tableau(e, '$x_i - \\bar{x}$', f, '$y_i - \\bar{y}$')}\n\n**Quelle est la covariance de $x$ et $y$ ?** (diviseur $n$)`, arr(c, 4),
      'Multiplie les deux écarts de chaque patient.', 'La covariance est la moyenne de ces produits.',
      `Produits : $${e.map((z, i) => z * f[i] || 0).join('$ ; $')}$.\n\nLeur somme est $${nb(c * n)}$, donc $\\text{cov}(x, y) = \\dfrac{${nb(c * n)}}{5} = ${nb(arr(c, 4))}$.\n\nElle est ${c > 0 ? 'positive : dans l\'ensemble, les deux grandeurs varient dans le même sens' : 'négative : dans l\'ensemble, les deux grandeurs varient en sens contraire'}.`.replace(/\$-0\$/g, '$0$'));
  };
  /** Résumé cohérent : sx, sy, r décimaux simples */
  const resume = () => { let sx, sy, r, a, mx, my, b, c; do { sx = pick([2, 4, 5, 8, 10, 12]); sy = pick([5, 8, 10, 12, 15, 16, 20]); r = pick([-0.8, -0.6, -0.5, -0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]); c = r * sx * sy; a = c / (sx * sx); mx = rnd(6, 12) * 5; my = rnd(20, 32) * 5; b = my - a * mx; } while (arr(a, 2) !== G.roundNum(a, 8) || arr(b, 2) !== G.roundNum(b, 8) || arr(c, 2) !== G.roundNum(c, 8) || Math.abs(a) === 1 || sx === sy || !b); return { sx, sy, r: r, a: arr(a, 4), mx, my, b: arr(b, 4), c: arr(c, 4) }; };
  const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
  const jugerResumeR = () => {
    let R; do R = resume(); while (R.r < 0 || R.sx < 8 || R.a > 1.2 || R.my < 115 || R.my > 145); // ordres de grandeur d'une pression systolique d'adultes
    const { sx, sy, r, a, mx, my, b, c } = R, n = pick([40, 60, 80, 120]), x0 = mx + pick([-1, 1]) * sx, h = arr(a * x0 + b, 4);
    return juger('Résultats résumés : juger des affirmations', 'Calculer à partir d\'un résumé', `Chez $${n}$ adultes, on étudie l'âge $x$ (en années) et la pression systolique $y$ (en mmHg). Résumé : $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $s_x = ${sx}$, $s_y = ${sy}$, $\\text{cov}(x, y) = ${nb(c)}$.`,
      () => [
        C((y) => `Le coefficient de corrélation est $r = ${y}$.`, r, [arr(c / (sx * sx), 3), arr(r * r, 3)], `$\\dfrac{${nb(c)}}{${sx} \\times ${sy}} = ${nb(r)}$.`),
        C((y) => `La pente de la droite de régression de $y$ en $x$ est $${y}$ mmHg par an.`, a, [r, arr(c / (sy * sy), 3)], `$\\dfrac{\\text{cov}(x, y)}{s_x^{2}} = \\dfrac{${nb(c)}}{${sx * sx}} = ${nb(a)}$.`),
        C((y) => `La droite explique $${y}$ % de la variance de la pression.`, arr(100 * r * r, 2), [arr(100 * Math.abs(r), 2)], `$r^{2} = ${nb(arr(r * r, 4))}$.`),
        C((y) => `Pour un âge de $${x0}$ ans, la droite prédit $${y}$ mmHg.`, h, [arr(2 * my - h, 4), arr(a * x0, 4)], `$${my} ${a * (x0 - mx) < 0 ? '-' : '+'} ${nb(arr(Math.abs(a * (x0 - mx)), 4))} = ${nb(h)}$, car la droite passe par $(${mx} ; ${my})$.`),
        P('La droite passe forcément par au moins un des patients.', false, 'Elle passe par le point moyen, qui n\'est en général celui d\'aucun patient.'),
        P(`Un patient de $${mx}$ ans a forcément une pression de $${my}$ mmHg.`, false, 'C\'est une valeur moyenne attendue ; chaque patient peut s\'en écarter.'),
        P('Si l\'âge était donné en mois, $r$ ne changerait pas.', true, 'Le coefficient de corrélation n\'a pas d\'unité.')
      ], 'Calcule $r$, puis la pente ; ne confonds pas leurs diviseurs.', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$, $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$, et la droite passe par $G(\\bar{x} ; \\bar{y})$.');
  };
  const penteR = () => {
    const { sx, sy, r, a, mx, my, b } = resume(), q = rnd(0, 2);
    if (q === 0) return ex('Du coefficient de corrélation à la pente', 'Relier r et la pente', `Pour une étude, on donne $r = ${nb(r)}$, $s_x = ${sx}$ et $s_y = ${sy}$.\n\n**Quelle est la pente de la droite de régression de $y$ en $x$ ?**`, a, 'La pente dépend de $r$, mais aussi de la dispersion des deux séries.', '$a = r\\,\\dfrac{s_y}{s_x}$.', `$a = ${nb(r)} \\times \\dfrac{${sy}}{${sx}} = ${nb(a)}$.\n\nContrôle : la pente a le même signe que $r$.\n\nCette formule vient de $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$ et $\\text{cov}(x, y) = r\\,s_x\\,s_y$.`);
    if (q === 1) return ex('De la pente au coefficient de corrélation', 'Relier r et la pente', `La droite de régression de $y$ en $x$ a pour pente $${nb(a)}$. On donne $s_x = ${sx}$ et $s_y = ${sy}$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, r, 'La pente a une unité, $r$ n\'en a pas : il faut utiliser les écarts types.', '$a = r\\,\\dfrac{s_y}{s_x}$, donc $r = a\\,\\dfrac{s_x}{s_y}$.', `$r = ${nb(a)} \\times \\dfrac{${sx}}{${sy}} = ${nb(r)}$.\n\nContrôle : $r$ est bien compris entre $-1$ et $1$, et a le signe de la pente.`);
    return ex('Équation de la droite à partir de r', 'Déterminer une droite de régression', `On donne $r = ${nb(r)}$, $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $s_x = ${sx}$ et $s_y = ${sy}$. La droite de régression de $y$ en $x$ est $y = ax + b$.\n\n**Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`, 'Calcule d\'abord la pente à l\'aide de $r$ et des écarts types.', '$a = r\\,\\dfrac{s_y}{s_x}$ ; la droite passe par $(\\bar{x} ; \\bar{y})$, donc $b = \\bar{y} - a\\bar{x}$.', `$a = ${nb(r)} \\times \\dfrac{${sy}}{${sx}} = ${nb(a)}$.\n\n$b = ${my} - ${a < 0 ? `(${nb(a)})` : nb(a)} \\times ${mx} = ${nb(b)}$.\n\nLa droite est $${droite(a, b)}$. Contrôle : pour $x = ${mx}$, elle donne bien $${my}$.`, { placeholder: '(a ; b)' });
  };
  /** Nuage et droite des moindres carrés */
  const nuage = () => { let x, y, a, b, r; do { a = pick([-2, -1.5, -1, 1, 1.5, 2]); b = a > 0 ? pick([4, 6, 8]) : pick([20, 22, 24]); const e = melange([[1, -2, 1, 0, 0, 0], [0, 1, -2, 1, 0, 0], [2, -3, 0, 1, 0, 0], [1, -1, -1, 1, 0, 0], [0, 0, 1, -1, -1, 1], [1, 0, -2, 0, 1, 0]])[0], k = pick([1, 1.5]); x = [1, 2, 3, 4, 5, 6]; const sum = (f) => x.reduce((s, z, i) => s + f(z, i), 0); y = x.map((z, i) => a * z + b + k * e[i]); const c = sum((z, i) => (z - 3.5) * k * e[i]); if (Math.abs(c) > 1e-9 || Math.abs(sum((z, i) => e[i])) > 1e-9) { r = NaN; continue; } const my = a * 3.5 + b; r = sum((z, i) => (z - 3.5) * (y[i] - my)) / Math.sqrt(17.5 * sum((z, i) => (y[i] - my) ** 2)); } while (!(Math.abs(r) < 0.995) || Math.min(...y) < 1); return { x, y, a, b, r }; };
  const figNuage = ({ x, y, a, b }) => { const g = repere(7, 1, 28, 4, 'x', 'y'); return svg(g.w, g.h, `Nuage de six points : ${x.map((z, i) => `(${z} ; ${dec(y[i])})`).join(', ')}, et sa droite de régression, qui coupe l'axe vertical en ${dec(b)} et passe par le point (6 ; ${dec(6 * a + b)}).`, g.b + L(g.X(0), g.Y(b), g.X(7), g.Y(7 * a + b), { c: ROUGE, w: 2 }) + x.map((z, i) => dot(g.X(z), g.Y(y[i]))).join('')); };
  const lireDroite = () => {
    const o = nuage(), { a, b } = o; if (b % 4) return lireDroite(); // l'ordonnée à l'origine tombe sur une graduation
    return ex('Équation lue sur un nuage', 'Lire une droite de régression', `La droite rouge est la droite de régression de $y$ en $x$. Elle passe par le point $(4 ; ${nb(4 * a + b)})$.${figNuage(o)}**Son équation est $y = ax + b$. Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`,
      'Lis d\'abord l\'endroit où la droite coupe l\'axe vertical.', 'La pente est le quotient de la variation de $y$ par la variation de $x$ entre deux points de la droite, pas du nuage.',
      `La droite coupe l'axe vertical en $${nb(b)}$ : $b = ${nb(b)}$.\n\nPente : $\\dfrac{${nb(4 * a + b)} - ${nb(b)}}{4 - 0} = ${nb(a)}$.\n\nÉquation : $y = ${Math.abs(a) === 1 ? (a < 0 ? '-' : '') : nb(a)}x + ${nb(b)}$.\n\nLes points du nuage ne sont pas tous sur la droite : elle passe au plus près de l'ensemble.`, { placeholder: '(a ; b)' });
  };
  const jugerNuage = () => {
    const o = nuage(), { x, y, a, b, r } = o, i = rnd(0, 5), e = arr(y[i] - a * x[i] - b, 3); if (!e) return jugerNuage();
    return juger('Lire un nuage : juger des affirmations', 'Interpréter un nuage et sa droite', `La figure montre un nuage de six points et la droite de régression de $y$ en $x$, d'équation $y = ${Math.abs(a) === 1 ? (a < 0 ? '-' : '') : nb(a)}x + ${nb(b)}$.${figNuage(o)}`,
      () => [
        P(`Le coefficient de corrélation est ${a > 0 ? 'positif' : 'négatif'}.`, true, `La droite ${a > 0 ? 'monte' : 'descend'} : $r$ a le signe de la pente.`),
        P(`Le coefficient de corrélation vaut $${nb(a)}$, comme la pente.`, false, `La pente et $r$ sont deux nombres différents : seul leur signe est le même. Ici, $r ${eg(r, 2)}$.`),
        C((z) => `L'ordonnée du point moyen est $${z}$.`, arr(3.5 * a + b, 3), [arr(3 * a + b, 3), b], `$\\bar{x} = 3{,}5$ et la droite passe par le point moyen : $\\bar{y} = ${nb(arr(3.5 * a + b, 3))}$.`),
        P(`Le point d'abscisse $${x[i]}$ est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite : son résidu est ${e > 0 ? 'positif' : 'négatif'}.`, true, `Résidu : $${nb(y[i])} - ${nb(arr(a * x[i] + b, 3))} = ${nb(e)}$.`),
        P('$r$ est exactement égal à $1$ ou à $-1$.', false, 'Il faudrait que tous les points soient alignés.'),
        P(`La droite permet de prédire $y$ avec confiance pour $x = ${pick([20, 30, 40])}$.`, false, 'Cette valeur est très loin des abscisses observées, qui vont de $1$ à $6$.'),
        P('La somme des six résidus est nulle.', true, 'C\'est une propriété de la droite des moindres carrés, qui passe par le point moyen.')
      ], 'Regarde le sens de la droite et la position des points.', '$r$ a le signe de la pente ; un résidu est positif au-dessus de la droite.');
  };
  const jugerTransfoR = () => {
    const { r, a, sx, sy } = resume(), k = pick([10, 100, 1000]);
    return juger('Transformer les données : juger des affirmations', 'Distinguer r et la pente', `Dans une étude, $r = ${nb(r)}$ et la droite de régression de $y$ en $x$ a pour pente $a = ${nb(a)}$. On transforme les données, sans rien changer d'autre.`,
      () => [
        C((z) => `Si l'on multiplie toutes les valeurs de $x$ par $${k}$, la pente devient $${z}$.`, arr(a / k, 7), [arr(a * k, 4), a], `La pente est un quotient « $y$ sur $x$ » : elle est divisée par $${k}$.`),
        C((z) => `Si l'on multiplie toutes les valeurs de $x$ par $${k}$, $r$ devient $${z}$.`, r, [arr(r / k, 7)], '$r$ ne dépend pas des unités.'),
        C((z) => `Si l'on ajoute $5$ à toutes les valeurs de $y$, la pente devient $${z}$.`, a, [arr(a + 5, 4)], 'Tout le nuage monte de $5$ : seule l\'ordonnée à l\'origine change.'),
        C((z) => `Si l'on échange les rôles de $x$ et de $y$, $r$ devient $${z}$.`, r, [-r, arr(1 / r, 3)], 'La formule de $r$ est symétrique en $x$ et $y$.'),
        P(`Si l'on échange les rôles de $x$ et de $y$, la nouvelle pente est toujours l'inverse de $${nb(a)}$.`, false, `Le produit des deux pentes vaut $r^{2} = ${nb(arr(r * r, 4))}$, et non $1$ : les deux droites sont différentes.`),
        C((z) => `Si l'on remplace chaque $y$ par son opposé, $r$ devient $${z}$.`, -r, [r], 'Le sens de variation est inversé : $r$ change de signe.')
      ], 'Imagine ce que devient le nuage : agrandi, décalé ou retourné ?', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$ n\'a pas d\'unité ; $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$ en a une.');
  };
  const convPente = () => {
    const [t, u, a, v, s] = pick([
      ['On étudie la baisse de pression $y$ (en mmHg) selon la dose $x$ (en g)', 'mmHg par gramme', [20, 40, 50, 80], (a) => a / 1000, ['mmHg par milligramme', 'Un milligramme est $1\\,000$ fois plus petit qu\'un gramme : l\'effet par milligramme est $1\\,000$ fois plus petit.']],
      ['On étudie la pression $y$ (en mmHg) selon l\'âge $x$ (en années)', 'mmHg par an', [0.4, 0.5, 0.6, 0.8], (a) => a * 10, ['mmHg par décennie', 'Une décennie compte $10$ années : on multiplie par $10$.']],
      ['On étudie la masse $y$ (en kg) d\'un nourrisson selon son âge $x$ (en semaines)', 'kg par semaine', [0.12, 0.15, 0.18, 0.2], (a) => a * 1000 / 7, ['grammes par jour', 'On convertit les kilogrammes en grammes ($\\times 1\\,000$), puis on divise par les $7$ jours d\'une semaine.']],
      ['On étudie la taille $y$ (en m) d\'enfants selon leur âge $x$ (en années)', 'm par an', [0.06, 0.054, 0.066, 0.072], (a) => a * 100 / 12, ['centimètres par mois', 'On convertit les mètres en centimètres ($\\times 100$), puis on divise par les $12$ mois d\'une année.']],
      ['On étudie la clairance $y$ (en mL/min) selon l\'âge $x$ (en années)', 'mL/min par an', [-0.8, -0.9, -1.2, -1.5], (a) => a * 60 / 1000, ['L/h par an', 'Un débit de $1$ mL/min correspond à $60$ mL/h, donc à $0{,}06$ L/h.']]]), p = pick(a), w = v(p); if (!clair(w, 1) && arr(w, 4) !== G.roundNum(w, 8)) return convPente();
    const ex4 = arr(w, 4) === G.roundNum(w, 8), z = ex4 ? arr(w, 4) : arr(w, 1);
    return ex('Convertir la pente d\'une droite', 'Changer l\'unité d\'une pente', `${t}. La pente de la droite de régression vaut $${nb(p)}$ ${u}.\n\n**Exprime cette pente en ${s[0]}.**${ex4 ? '' : calc(1)}`, z, 'Une pente est un quotient : ses deux unités comptent.', 'Convertis l\'unité du numérateur, puis celle du dénominateur.', `${s[1]}\n\nLa pente vaut donc $${nb(z)}$ ${s[0]}${ex4 ? '' : ' environ'}.\n\nLe coefficient $r$, lui, resterait le même : le lien n'est ni plus fort, ni plus faible.`);
  };
  const chaineReg = () => {
    let mx, my, a, vx, c, xy, b, sx; do { sx = pick([2, 3, 4, 5]); vx = sx * sx; a = pick([-2, -1.5, -0.5, 0.5, 1.5, 2, 3]); mx = rnd(5, 20); my = rnd(30, 90); c = a * vx; xy = c + mx * my; b = my - a * mx; } while (b <= 0 || arr(c / sx, 3) === arr(c / vx, 3) || !Number.isInteger(c * 2));
    return travail({
      sujet: 'droite de régression', corriger: Math.random() < 0.5 && '**Quelle est la bonne ordonnée à l\'origine $b$ ?**',
      intro: `Pour une série de patients, on a $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $\\overline{xy} = ${nb(xy)}$ et $s_x = ${sx}$. On cherche la droite de régression $y = ax + b$ de $y$ en $x$.`,
      etapes: [
        { juste: () => mx * my, dire: (v) => `produit des moyennes : $${mx} \\times ${my} = ${nb(v[0])}$` },
        { juste: (v) => arr(xy - v[0], 4), faux: (v) => arr(v[0] - xy, 4), dire: (v, f) => (f ? `covariance : $${nb(v[0])} - ${nb(xy)} = ${nb(v[1])}$` : `covariance : $${nb(xy)} - ${nb(v[0])} = ${nb(v[1])}$`), pourquoi: 'La covariance est la « moyenne des produits, **moins** le produit des moyennes » : l\'ordre compte, car il donne le signe.' },
        { juste: (v) => arr(v[1] / vx, 4), faux: (v) => arr(v[1] / sx, 4), dire: (v, f) => (f ? `pente : $${nb(v[1])} \\div ${sx} ${eg(v[1] / sx, 4)}$` : `pente : $${nb(v[1])} \\div ${sx}^{2} = ${nb(v[2])}$`), pourquoi: 'La pente est la covariance divisée par la **variance** $s_x^{2}$, pas par l\'écart type.' },
        { juste: (v) => arr(my - v[2] * mx, 4), faux: (v) => arr(my + v[2] * mx, 4), dire: (v, f) => `ordonnée à l'origine : $${my} ${f ? '+' : '-'} ${v[2] < 0 ? `(${nb(v[2])})` : nb(v[2])} \\times ${mx} = ${nb(v[3])}$`, pourquoi: 'La droite passe par le point moyen : $\\bar{y} = a\\bar{x} + b$, donc $b = \\bar{y} - a\\bar{x}$.' }
      ],
      indice: 'Contrôle dans l\'ordre : covariance, pente, ordonnée à l\'origine.', indice2: '$\\text{cov} = \\overline{xy} - \\bar{x}\\,\\bar{y}$, $a = \\dfrac{\\text{cov}}{s_x^{2}}$, $b = \\bar{y} - a\\bar{x}$.',
      controle: `La droite $${droite(a, b)}$ passe bien par le point moyen $(${mx} ; ${my})$.`
    });
  };
  const ordreReg = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer que la somme des résidus est nulle', competence: 'Ordonner une démonstration', sujet: 'La droite de régression a pour équation $y = ax + b$, avec $b = \\bar{y} - a\\bar{x}$. On note $e_i = y_i - (ax_i + b)$ les $n$ résidus. On veut démontrer que leur somme est nulle.',
    etapes: ['On additionne les $n$ égalités $e_i = y_i - ax_i - b$ : $\\sum e_i = \\sum y_i - a\\sum x_i - nb$.', 'On remplace les sommes par les moyennes : $\\sum y_i = n\\bar{y}$ et $\\sum x_i = n\\bar{x}$, donc $\\sum e_i = n(\\bar{y} - a\\bar{x} - b)$.', 'Or $b = \\bar{y} - a\\bar{x}$ : la parenthèse est égale à $b - b = 0$.', 'Donc $\\sum e_i = n \\times 0 = 0$.'],
    retenir: 'Les points au-dessus et au-dessous de la droite se compensent exactement.', indice: 'On part de la somme des résidus, puis on fait apparaître les moyennes.'
  }) : G._orderQuestion({
    titre: 'Démontrer le lien entre la pente et r', competence: 'Ordonner une démonstration', sujet: 'On suppose $s_x \\neq 0$ et $s_y \\neq 0$. On veut démontrer que la pente de la droite de régression de $y$ en $x$ vérifie $a = r\\,\\dfrac{s_y}{s_x}$.',
    etapes: ['Par définition, $r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$.', 'On isole la covariance : $\\text{cov}(x, y) = r\\,s_x\\,s_y$.', 'On remplace dans la formule de la pente : $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}} = \\dfrac{r\\,s_x\\,s_y}{s_x^{2}}$.', 'On simplifie par $s_x$, qui n\'est pas nul : $a = r\\,\\dfrac{s_y}{s_x}$.'],
    retenir: 'Les écarts types étant positifs, la pente et $r$ ont le même signe.', indice: 'La covariance est la quantité commune aux deux formules.'
  }));
  const jugerConf = () => {
    const [x, y, z, r] = pick([['la consommation de café', 'la fréquence des cancers du poumon', 'le tabagisme', 0.4], ['le nombre de jours passés à l\'hôpital', 'la mortalité', 'la gravité de la maladie', 0.6], ['la vente de glaces', 'le nombre de noyades', 'la température extérieure', 0.8], ['la pratique sportive', 'l\'absence de maladie cardiaque', 'l\'âge', 0.3], ['le nombre de médicaments pris', 'le nombre de chutes', 'l\'âge', 0.5]]), n = pick([150, 200, 300, 400]), p = 0.001;
    return juger('Corrélation et conclusion : juger des affirmations', 'Interpréter une étude', `Une étude observationnelle porte sur $${n}$ observations. Entre ${x} et ${y}, elle trouve $r = ${nb(r)}$, avec une p-valeur inférieure à $${nb(p)}$ pour le test de « $H_0$ : la corrélation linéaire est nulle dans la population ».`,
      () => [
        P('Au seuil de $5$ %, on rejette $H_0$.', true, `La p-valeur est inférieure à $${nb(p)}$, donc à $0{,}05$ : la corrélation est significative.`),
        C((v) => `Une droite explique environ $${v}$ % de la variance.`, arr(100 * r * r, 1), [100 * r], `$r^{2} = ${nb(r)}^{2} = ${nb(arr(r * r, 4))}$.`),
        P('L\'étude démontre une relation de cause à effet.', false, 'Une étude observationnelle ne suffit pas : une autre variable peut expliquer le lien.'),
        P(`Un facteur comme ${z} peut expliquer au moins une partie de cette corrélation.`, true, 'Il est lié aux deux grandeurs à la fois : c\'est un facteur de confusion possible.'),
        P('Une p-valeur aussi petite prouve que le lien est très fort.', false, 'La p-valeur dépend beaucoup de $n$ ; c\'est $r$ qui mesure la force du lien linéaire.'),
        P(`La p-valeur signifie que $H_0$ a moins de $${nb(arr(100 * p, 2))}$ % de chances d'être vraie.`, false, 'C\'est la probabilité, **si $H_0$ est vraie**, d\'observer une corrélation au moins aussi forte.'),
        P('Augmenter la taille de l\'échantillon suffirait à éliminer un facteur de confusion.', false, 'Un échantillon plus grand réduit le hasard, pas ce biais. Il faut ajuster, stratifier ou randomiser.')
      ], 'Sépare trois questions : est-ce significatif ? est-ce fort ? est-ce causal ?', '$r^{2}$ est la part de variance expliquée ; la p-valeur est calculée en supposant $H_0$ vraie.');
  };
  const rPetit = () => {
    const { x, y, mx, my, c, vx, vy } = jeu(), r = c / Math.sqrt(vx * vy); if (!clair(r, 2) || Math.abs(r) > 0.994) return rPetit();
    return ex('Coefficient de corrélation d\'un petit tableau', 'Mener un calcul complet', `On mesure deux grandeurs chez $5$ patients.\n\n${tableau(x, '$x_i$', y, '$y_i$')}\n\n**Calcule le coefficient de corrélation $r$.**${calc(2)}`, arr(r, 2),
      'Commence par les deux moyennes, puis les écarts à la moyenne.', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$, avec le même diviseur $n = 5$ partout.',
      `$\\bar{x} = ${mx}$ et $\\bar{y} = ${my}$.\n\n$\\text{cov}(x, y) = ${nb(arr(c, 4))}$ ; $s_x^{2} = ${vx}$ ; $s_y^{2} = ${nb(arr(vy, 4))}$ (moyennes des produits et des carrés des écarts).\n\n$r = \\dfrac{${nb(arr(c, 4))}}{\\sqrt{${vx} \\times ${nb(arr(vy, 4))}}} ${eg(r, 2)}$.\n\nContrôle : $r$ est entre $-1$ et $1$, et les valeurs de $y$ ${c > 0 ? 'augmentent' : 'diminuent'} bien dans l'ensemble. Avec $5$ points seulement, on reste prudent.`);
  };
  const rMin = () => {
    const [n, t] = pick([[10, 2.31], [12, 2.23], [15, 2.16], [18, 2.12], [20, 2.1], [22, 2.09], [27, 2.06], [30, 2.05], [32, 2.04], [42, 2.02], [62, 2], [102, 1.98]]), v = t / Math.sqrt(t * t + n - 2); if (!clair(v, 2)) return rMin();
    return ex('Plus petite corrélation significative', 'Inverser une statistique de test', `Pour $n = ${n}$ patients, on rejette « $H_0$ : pas de corrélation linéaire » au seuil de $5$ % quand $|t| \\geq ${nb(t)}$, avec $t = \\dfrac{r\\sqrt{n - 2}}{\\sqrt{1 - r^{2}}}$.\n\n**À partir de quelle valeur positive de $r$ la corrélation est-elle significative ?**${calc(2)}`, arr(v, 2),
      'Écris l\'équation qui correspond à la valeur limite de $t$, puis élève au carré.', '$t^{2}(1 - r^{2}) = r^{2}(n - 2)$ donne $r^{2} = \\dfrac{t^{2}}{t^{2} + n - 2}$.',
      `À la limite, $${nb(t)}^{2}(1 - r^{2}) = ${n - 2}\\,r^{2}$, donc $r^{2} = \\dfrac{${nb(t)}^{2}}{${nb(t)}^{2} + ${n - 2}} ${eg(v * v, 4)}$.\n\n$r ${eg(v, 2)}$.\n\n${n < 25 ? 'Avec peu de patients, seule une corrélation assez forte peut être significative.' : 'Plus $n$ est grand, plus ce seuil baisse : une corrélation faible peut alors être significative sans être importante.'}`);
  };
  const aberrant = () => {
    const a = pick([1, 2, 3, -1, -2]), b = a > 0 ? rnd(2, 10) : rnd(16, 24), d = pick([10, 20, -10]) * 1, x = [1, 2, 3, 4, 5], y = x.map((z, i) => a * z + b + (i === 4 ? d : 0)); if (Math.min(...y) < 1) return aberrant();
    const w = arr(a + d / 5, 4); if (!w) return aberrant();
    return ex('Effet d\'une valeur aberrante', 'Mesurer la sensibilité d\'une droite', `Voici cinq mesures. La dernière est suspecte : une erreur de saisie est possible.\n\n${tableau(x, '$x_i$', y, '$y_i$')}\n\n**Donne le couple (pente de la droite de régression avec les cinq points ; pente sans le dernier point).**`, `(${txt(w)} ; ${txt(a)})`,
      'Sans le dernier point, regarde comment $y$ varie quand $x$ augmente de $1$.', 'Avec les cinq points : $a = \\dfrac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^{2}}$, avec $\\bar{x} = 3$.',
      `Sans le dernier point, les quatre points sont alignés : $y$ varie de $${a}$ quand $x$ augmente de $1$. La pente est $${a}$.\n\nAvec les cinq points, $\\bar{x} = 3$ et $\\bar{y} = ${nb(y.reduce((s, z) => s + z, 0) / 5)}$. La somme des $(x_i - \\bar{x})^{2}$ vaut $10$ et celle des produits vaut $${nb(10 * w)}$.\n\nPente : $\\dfrac{${nb(10 * w)}}{10} = ${nb(w)}$.\n\nUn seul point change beaucoup la droite. On ne supprime pas une valeur parce qu'elle gêne : on vérifie d'abord la mesure, et on le signale.`, { placeholder: '(avec ; sans)' });
  };
  const deuxDroites = () => {
    let r, a, c; do { r = pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]); a = pick([0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 1.5, 2, 2.5]); c = r * r / a; } while (arr(c, 3) !== G.roundNum(c, 8)); const s = pick([-1, 1]), v = s * r;
    return ex('Deux droites de régression', 'Relier les deux droites et r', `Pour un même nuage, la droite de régression de $y$ en $x$ a pour pente $${nb(s * a)}$. La droite de régression de $x$ en $y$, écrite $x = a'y + b'$, a pour coefficient $a' = ${nb(arr(s * c, 3))}$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, v,
      'Écris les deux coefficients avec la covariance et multiplie-les.', '$a = \\dfrac{\\text{cov}}{s_x^{2}}$ et $a\' = \\dfrac{\\text{cov}}{s_y^{2}}$, donc $a \\times a\' = r^{2}$.',
      `$r^{2} = a \\times a' = ${s < 0 ? `(${nb(-a)}) \\times (${nb(arr(-c, 3))})` : `${nb(a)} \\times ${nb(arr(c, 3))}`} = ${nb(arr(r * r, 4))}$, donc $r = ${nb(r)}$ ou $r = ${nb(-r)}$.\n\nLes deux coefficients sont ${s < 0 ? 'négatifs' : 'positifs'}, comme la covariance : $r = ${nb(v)}$.\n\nLes deux droites ne sont confondues que si $r^{2} = 1$, c'est-à-dire si les points sont alignés.`);
  };

  Object.assign(G, {
    'complement_pass-01'(tier) {
      return tire(tier, { 1: [decalage, eiqBoite, totalJours], 2: [jugerBoites2, varianceSB, jugerResume, decalage], 3: [jugerTransfo, chaineKonig, chaineKonig, comparerCV, ordreVar], 4: [jugerReunion, retirerValeur, varGroupe] });
    },
    'complement_pass-02'(tier) {
      return tire(tier, { 1: [questionnaire, tabCond, niLunNiLautre], 2: [jugerCroise, troisServices, comite], 3: [jugerBayes, ordreInversion, chaineInversion, chaineInversion, conseilGen], 4: [conseilGen, jugerGenet, porteurs, merePorteuse] });
    },
    'complement_pass-03'(tier) {
      return tire(tier, { 1: [completer, pointRoc, versCote], 2: [jugerContin, seuilSeries, youdenTable], 3: [jugerPrev, chaineVPP, chaineVPP, aucPaires, meilleurRV, ordreRV], 4: [jugerRoc, prevPourVPP, deuxRV, coutSeuil] });
    },
    'complement_pass-04'(tier) {
      return tire(tier, { 1: [autreDuree, ecartBin, varCombi], 2: [jugerBin, lireLoi, poissonAuMoins, espTableau], 3: [jugerPoisson, choisirLoi, chaineSigma, chaineSigma, suivant], 4: [jugerApprox, lambdaP0, deuxSources, ordreEsp] });
    },
    'complement_pass-05'(tier) {
      return tire(tier, { 1: [lireCloche, uniforme, symPhi, expo], 2: [jugerNormale, zone, refInter], 3: [jugerContinues, plusieursDosages, chaineZ, chaineZ, constDensite], 4: [jugerDeuxPop, deuxPercentiles, seuilSpec, diffNormales, ordreExpo] });
    },
    'complement_pass-06'(tier) {
      return tire(tier, { 1: [centreMarge, plusDeSujets, esDepuisIC], 2: [jugerInterp, icProp, lireForet], 3: [jugerIC, chaineIC, chaineIC, retrouverN, ordreES], 4: [jugerPlan, icDiff, studentIC, plusieursIC] });
    },
    'complement_pass-07'(tier) {
      return tire(tier, { 1: [manqueEffet, fauxAttendus, ddlTable, caseAttendue], 2: [jugerP, contribution, deuxCloches, choisirTest], 3: [jugerTest, zDeuxProp, apparie, chaineTest, chaineTest, ordreTest], 4: [jugerPuissance, puissCalc, nMini, bonferroni, khi2] });
    },
    'complement_pass-08'(tier) {
      return tire(tier, { 1: [persAnnees, evites, lireKM], 2: [jugerCohorte, etapeKM, medianeKM], 3: [jugerSchema, kmTable, chaineRR, chaineRR, strates], 4: [jugerEssai, nsnEssai, kmListe, orVersRR] });
    },
    'complement_pass-09'(tier) {
      return tire(tier, { 1: [absDepuisRel, produitDim, affine, petiteVar], 2: [jugerDim, partielle, quadra, dimConst], 3: [jugerIncert, chaineIncert, chaineIncert, exposants, precision], 4: [jugerFormule, diffRel, repeter, facteurPH] });
    },
    'complement_pass-10'(tier) {
      return tire(tier, { 1: [c0, clair1, biodispo], 2: [jugerPK, aucCl, lirePK], 3: [jugerPerf, cmaxRep, cmoyRep, chainePK, chainePK, ordrePK], 4: [jugerRep, intervalle, demiVieEff, clOrale] });
    },
    'complement_pass-11'(tier) {
      return tire(tier, { 1: [manquant, rSigne, residu, covEcarts], 2: [jugerResumeR, penteR, lireDroite], 3: [jugerNuage, jugerTransfoR, convPente, chaineReg, chaineReg, ordreReg], 4: [jugerConf, rPetit, rMin, aberrant, deuxDroites] });
    }
  });
})();

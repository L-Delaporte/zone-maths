/**
 * Exercices générés supplémentaires de L3-EDQ (équations différentielles : étude qualitative et stabilité) : README, « Cours et exercices du supérieur ».
 * ['complement_L3-EDQ'](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter (js/generatorsCore.js) l'appelle.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l3d.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const dec = (x) => G.formatDecimal(x);
  const dt = (x) => G.formatDecimal(x, { text: true });
  const net = (x) => Math.round(x * 1e8) / 1e8;
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  /** Somme de termes avec des lettres : lin([2, -1, 0], ['x', 'y', 'z']) donne « 2x - y » */
  const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : dec(a)) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  /** Terme à ajouter, de coefficient fractionnaire : plus(-1, 2, 't^2') donne « - \frac{1}{2}t^2 » */
  const plus = (n, d, v) => `${n * d < 0 ? '-' : '+'} ${Math.abs(n) === Math.abs(d) && v ? '' : ff(Math.abs(n), Math.abs(d))}${v}`;
  /** Puissance sans exposant 1 : « x », « x^3 » */
  const pw = (x, k) => (k === 1 ? x : `${x}^${k}`);
  /** Réponse attendue d'un n-uplet */
  const rep = (l) => `(${l.join(';')})`;
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  const propo = (t, v, p) => ({ t, v, p });
  /** Quatre affirmations tirées de deux banques, de une à trois justes */
  const juger = (o) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
    });
  };
  const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
  const REEL = '*Entier, décimal ou fraction irréductible.*';
  /** Système plan écrit sur une ligne */
  const sys = (f, g) => r`$x' = ${f}$, $y' = ${g}$`;
  const sysM = (M) => sys(lin(M[0], ['x', 'y']), lin(M[1], ['x', 'y']));
  const tr = (M) => M[0][0] + M[1][1], det = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
  /** Nature de l'origine pour X' = MX, ou null dans un cas limite */
  const nature = (M) => {
    const t = tr(M), d = det(M), D = t * t - 4 * d;
    if (!d || !D) return null;
    if (d < 0) return 'Un col';
    if (!t) return 'Un centre';
    return `${D > 0 ? 'Un nœud' : 'Un foyer'} ${t < 0 ? 'stable' : 'instable'}`;
  };
  const NATURES = ['Un nœud stable', 'Un nœud instable', 'Un foyer stable', 'Un foyer instable', 'Un col', 'Un centre'];

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"/>`;
  const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
  const ligne = (pts, c) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
  /** Pointe de flèche en (x, y), dans la direction (u, v) de l'écran */
  const pointe = (x, y, u, v, c, k = 9) => {
    const n = Math.hypot(u, v), a = u / n, b = v / n;
    return `<polygon points="${[[x + a * k * 0.6, y + b * k * 0.6], [x - a * k * 0.6 - b * k * 0.5, y - b * k * 0.6 + a * k * 0.5], [x - a * k * 0.6 + b * k * 0.5, y - b * k * 0.6 - a * k * 0.5]].map((p) => p.map(R2).join(',')).join(' ')}" fill="${c}"/>`;
  };

  // ===================================================================== palier 1
  const picard = () => {
    const a = rnd(-2, 3, [0]), T0 = pick([1, 1, 2]), p = rnd(1, 3), q = rnd(1, 3), al = rnd(-4, 6, [0]), be = rnd(-3, 4, [0]), prod = rnd(0, 1);
    const f = prod ? lin([al], [`${pw('t', p)}${pw('x', q)}`]) : lin([al, be], [pw('t', p), pw('x', q)]);
    const aq = a ** q, Tp = T0 ** (p + 1);
    const n = prod ? a * (p + 1) + al * aq * Tp : a * (p + 1) + al * Tp + be * aq * T0 * (p + 1);
    const int = prod ? lin([al * aq], [pw('s', p)]) : lin([al, be * aq], [pw('s', p), '']);
    const phi = prod ? `${a} ${plus(al * aq, p + 1, `t^${p + 1}`)}` : `${a} ${plus(al, p + 1, `t^${p + 1}`)} ${plus(be * aq, 1, 't')}`;
    return exo({
      title: 'Première itérée de Picard', skill: 'Écrire et utiliser l\'équation intégrale',
      statement: r`On considère le problème de Cauchy $x' = ${f}$, $x(0) = ${a}$. On part de la fonction constante $\varphi_0 = ${a}$ et on calcule la première itérée de Picard $\varphi_1$.

**Calculer $\varphi_1(${T0})$.**

${REEL}`,
      answer: qa(n, p + 1), placeholder: 'Ex. : 7/3',
      hint1: r`L'équation intégrale est $x(t) = x(0) + \displaystyle\int_0^t f(s, x(s))\,ds$. Par quoi remplace-t-on $x(s)$ dans l'intégrale ?`,
      hint2: r`On remplace $x(s)$ par la constante $${a}$ : il reste à intégrer $${int}$ entre $0$ et $${T0}$, puis à ajouter la valeur initiale.`,
      solution: r`Par définition, $\varphi_1(t) = ${a} + \displaystyle\int_0^t f(s, \varphi_0(s))\,ds$ avec $f(t, x) = ${f}$ et $\varphi_0(s) = ${a}$.

L'intégrande est $${int}$, donc $\varphi_1(t) = ${phi}$.

En $t = ${T0}$, on obtient $\varphi_1(${T0}) = ${ff(n, p + 1)}$.

C'est une première approximation de la solution. En recommençant à partir de $\varphi_1$, on s'en rapproche près de $t = 0$.`
    });
  };

  const deuxEquilibres = () => {
    const k = rnd(-3, 3, [0]), s1 = rnd(-5, 4), s2 = rnd(s1 + 1, 6), [st, ins] = k > 0 ? [s1, s2] : [s2, s1];
    const f = lin([k, -k * (s1 + s2), k * s1 * s2], ['x^2', 'x', '']);
    const facteur = (s) => (s ? `(${lin([1, -s], ['x', ''])})` : 'x');
    return exo({
      title: 'Équilibre stable et équilibre instable', skill: 'Étudier une équation autonome par le signe du second membre',
      statement: r`L'équation autonome $x' = ${f}$ a deux équilibres : l'un est stable, l'autre est instable.

**Donner le couple (équilibre stable ; équilibre instable).**`,
      answer: rep([st, ins]), placeholder: '(stable ; instable)',
      hint1: r`Les équilibres sont les racines du trinôme. Quel est le signe du second membre entre les racines ? Et à l'extérieur ?`,
      hint2: r`Un équilibre est stable si les solutions voisines s'en approchent : le second membre est positif à sa gauche et négatif à sa droite.`,
      solution: r`$${f} = ${lin([k], [s2 ? facteur(s1) + facteur(s2) : facteur(s2) + facteur(s1)])}$ : les équilibres sont $${s1}$ et $${s2}$.

Le coefficient de $x^2$ est ${k > 0 ? 'positif' : 'négatif'} : le trinôme est ${k > 0 ? 'négatif' : 'positif'} entre les racines et ${k > 0 ? 'positif' : 'négatif'} à l'extérieur. Entre $${s1}$ et $${s2}$, les solutions sont donc ${k > 0 ? 'décroissantes' : 'croissantes'}.

• Près de $${st}$, les solutions se rapprochent des deux côtés : $${st}$ est stable.

• Près de $${ins}$, elles s'éloignent des deux côtés : $${ins}$ est instable.

**Contrôle.** La dérivée du second membre vaut $${k * (st - ins)}$ en $${st}$ et $${k * (ins - st)}$ en $${ins}$.`
    });
  };

  const vitesseRetour = () => {
    const forme = rnd(1, 6), k = rnd(1, 6), p = rnd(1, 5); let f, e, lam, der;
    if (forme === 1) { const b = rnd(1, 3); f = lin([b * p, -b], ['x', 'x^2']); e = p; lam = -b * p; der = lin([b * p, -2 * b], ['', 'x']); }
    if (forme === 2) { const c = rnd(1, 3); f = lin([k * c ** 3, -k], ['', 'x^3']); e = c; lam = -3 * k * c * c; der = lin([-3 * k], ['x^2']); }
    if (forme === 3) { f = lin([-k], [r`x\ln(x)`]); e = 1; lam = -k; der = r`${lin([-k], [r`\ln(x)`])} - ${k}`; }
    if (forme === 4) { const s = pick([1, -1]); f = lin([s * k], [r`\sin(x)`]); e = r`\pi`; lam = -s * k; der = lin([s * k], [r`\cos(x)`]); }
    if (forme === 5) { const b = rnd(1, 4); f = lin([k, -k], ['', b === 1 ? 'e^x' : `e^{${b}x}`]); e = 0; lam = -k * b; der = lin([-k * b], [b === 1 ? 'e^x' : `e^{${b}x}`]); }
    if (forme === 6) { const q = p + rnd(1, 4); f = lin([-p * q, p + q, -1], ['x', 'x^2', 'x^3']); e = pick([0, p, q]); lam = -3 * e * e + 2 * (p + q) * e - p * q; der = lin([-p * q, 2 * (p + q), -3], ['', 'x', 'x^2']); }
    return exo({
      title: 'Évolution d\'un petit écart à l\'équilibre', skill: 'Linéariser une équation autonome',
      statement: r`Le nombre $x^* = ${e}$ est un équilibre de l'équation $x' = ${f}$. On note $u = x - x^*$ l'écart à cet équilibre. Au premier ordre, $u$ vérifie $u' = \lambda u$.

**Calculer $\lambda$.**`,
      answer: String(lam), placeholder: 'Un entier',
      hint1: r`Près de $x^*$, une fonction dérivable est proche de son approximation affine.`,
      hint2: r`$f(x^* + u) \approx f(x^*) + f'(x^*)\,u$, et $f(x^*) = 0$. Il reste à dériver $f$.`,
      solution: r`On note $f(x) = ${f}$. Comme $f(x^*) = 0$, on a $u' = x' = f(x^* + u) \approx f'(x^*)\,u$. Donc $\lambda = f'(x^*)$.

$f'(x) = ${der}$, d'où $\lambda = f'(${e}) = ${lam}$.

Un petit écart évolue à peu près comme $e^{${lin([lam], ['t'])}}$ : ${lam < 0 ? 'il diminue, l\'équilibre est stable' : 'il augmente, l\'équilibre est instable'}.`
    });
  };

  const triplet = () => {
    let M; do { M = [[rnd(-5, 5), rnd(-5, 5)], [rnd(-5, 5), rnd(-5, 5)]]; } while (!nature(M) || !M[0][1] || !M[1][0]);
    const t = tr(M), d = det(M), D = t * t - 4 * d, n = nature(M);
    return exo({
      title: 'Trace, déterminant et discriminant d\'un système', skill: 'Préparer la classification d\'un système linéaire plan',
      statement: r`On considère le système ${sysM(M)}. On note $\tau$ la trace et $\delta$ le déterminant de sa matrice.

**Donner le triplet $(\tau ; \delta ; \tau^2 - 4\delta)$.**`,
      answer: rep([t, d, D]), placeholder: '(trace ; déterminant ; discriminant)',
      hint1: r`Écris d'abord la matrice : les coefficients de $x'$ sont sur la première ligne, ceux de $y'$ sur la seconde.`,
      hint2: r`$\tau$ est la somme des coefficients diagonaux et $\delta = a_{11}a_{22} - a_{12}a_{21}$.`,
      solution: r`La matrice est $A = ${mat(M)}$.

• $\tau = ${t}$ : c'est la somme de $${M[0][0]}$ et de $${M[1][1]}$.

• $\delta = ${par(M[0][0])} \times ${par(M[1][1])} - ${par(M[0][1])} \times ${par(M[1][0])} = ${d}$.

• $\tau^2 - 4\delta = ${t * t} - 4 \times ${par(d)} = ${D}$.

${d < 0 ? r`Comme $\delta < 0$, l'origine est un col : il est inutile de regarder le discriminant.` : t === 0 ? r`$\delta > 0$ et $\tau = 0$ : l'origine est un centre.` : r`$\delta > 0$ et le discriminant est ${D > 0 ? 'positif' : 'négatif'} : l'origine est ${n.toLowerCase()}, car $\tau ${t < 0 ? '<' : '>'} 0$.`}`
    });
  };

  const lignePhase = () => {
    const e = [rnd(-5, -2)]; e.push(e[0] + rnd(2, 4)); e.push(e[1] + rnd(2, 4));
    const s = [0, 0, 0, 0].map(() => pick([-1, 1])), i = rnd(1, 2), x0 = pick([e[i - 1] + 1, e[i] - 1]);
    const mots = (k) => (k > 0 ? 'vers la droite' : 'vers la gauche');
    const u = 30, X = (x) => 20 + (x - (e[0] - 2)) * u, w = X(e[2] + 2) + 20, y = 30, bords = [e[0] - 2, ...e, e[2] + 2];
    let body = L(X(bords[0]), y, X(bords[4]), y, { c: SOFT, w: 2 });
    s.forEach((k, j) => { body += pointe(X((bords[j] + bords[j + 1]) / 2), y, k, 0, BLUE, 14); });
    e.forEach((v) => { body += dot(X(v), y, RED, 5.5) + T(X(v), y + 24, v < 0 ? `−${-v}` : v); });
    const label = `Ligne de phase. Équilibres : ${e.join(' ; ')}. Flèche avant ${e[0]} : ${mots(s[0])}. Flèche entre ${e[0]} et ${e[1]} : ${mots(s[1])}. Flèche entre ${e[1]} et ${e[2]} : ${mots(s[2])}. Flèche après ${e[2]} : ${mots(s[3])}.`;
    const g = e[i - 1], d = e[i], ans = s[i] > 0 ? [g, d] : [d, g];
    return exo({
      title: 'Lire une ligne de phase, passé et avenir', skill: 'Prévoir les limites d\'une solution sur une ligne de phase',
      statement: r`Voici la ligne de phase d'une équation $x' = f(x)$, où $f$ est de classe C¹ sur $\mathbb{R}$. Les points sont les équilibres et les flèches donnent le sens d'évolution.${svg(w, 66, label, body)}Soit $x$ la solution telle que $x(0) = ${x0}$.

**Donner le couple formé de la limite de $x$ en $-\infty$ et de sa limite en $+\infty$.**`,
      answer: rep(ans), placeholder: '(en −∞ ; en +∞)',
      hint1: r`Entre quels équilibres se trouve $${x0}$ ? La solution peut-elle sortir de cet intervalle ?`,
      hint2: r`En $+\infty$, on suit la flèche. En $-\infty$, on la remonte.`,
      solution: r`$${x0}$ est entre les équilibres $${g}$ et $${d}$. Par unicité, la solution ne peut pas les atteindre : elle reste dans $]${g} ; ${d}[$. Elle est donc définie sur $\mathbb{R}$.

Sur cet intervalle, la flèche va ${mots(s[i])} : $x$ est strictement ${s[i] > 0 ? 'croissante' : 'décroissante'}. Une solution monotone et bornée tend vers un équilibre, dans le passé comme dans l'avenir.

Donc $x(t) \to ${ans[0]}$ en $-\infty$ et $x(t) \to ${ans[1]}$ en $+\infty$.`
    });
  };

  const juger1 = () => juger({
    titre: 'Existence et unicité : juger des affirmations', competence: 'Connaître les hypothèses du théorème de Cauchy-Lipschitz',
    sujet: r`On étudie des équations $x' = f(t, x)$, où $f$ est définie sur $\mathbb{R} \times \mathbb{R}$.`,
    indice: r`Teste chaque affirmation sur des exemples simples : $x' = x^2$, $x' = 2\sqrt{|x|}$, $x' = |x|$, $x' = x(1 - x)$.`,
    vrai: [
      propo(r`Si $f$ est de classe C¹, deux solutions égales à un instant sont égales partout où elles sont toutes les deux définies.`, 1, r`C'est l'unicité : deux courbes intégrales distinctes ne se coupent pas.`),
      propo(r`La solution de $x' = x^2 - 1$ telle que $x(0) = 0$ reste strictement comprise entre $-1$ et $1$.`, 1, r`Les constantes $-1$ et $1$ sont des solutions : par unicité, $x$ ne peut pas les rencontrer.`),
      propo(r`Si $f$ est continue et si une fonction continue $x$ vérifie $x(t) = x_0 + \int_0^t f(s, x(s))\,ds$, alors $x$ est dérivable.`, 1, r`L'intégrale d'une fonction continue est une fonction dérivable de sa borne supérieure.`),
      propo(r`Le problème $x' = 2\sqrt{|x|}$, $x(0) = 0$ a une infinité de solutions.`, 1, r`On peut rester à $0$ jusqu'à un instant $s \ge 0$ quelconque, puis suivre $(t - s)^2$.`),
      propo(r`Si $f$ est de classe C¹, elle est localement lipschitzienne par rapport à $x$.`, 1, r`La dérivée partielle $\frac{\partial f}{\partial x}$ est continue, donc bornée sur tout compact. L'inégalité des accroissements finis permet de conclure.`),
      propo(r`Toute solution de $x' = x(1 - x)$ est monotone.`, 1, r`Si $x$ n'est pas constante, elle ne prend jamais les valeurs $0$ et $1$ : $x'$ garde un signe constant.`)
    ],
    faux: [
      propo(r`Si $f$ est de classe C¹, toutes les solutions maximales sont définies sur $\mathbb{R}$.`, 0, r`La solution de $x' = x^2$ telle que $x(0) = 1$ est $\frac{1}{1 - t}$ : elle explose en $1$.`),
      propo(r`Si $f$ est continue, le problème $x' = f(t, x)$, $x(0) = 0$ a une unique solution.`, 0, r`La continuité donne l'existence, pas l'unicité. Contre-exemple : $f(t, x) = 2\sqrt{|x|}$.`),
      propo(r`La fonction $x \mapsto x^2$ est lipschitzienne sur $\mathbb{R}$.`, 0, r`Sa dérivée $2x$ n'est pas bornée sur $\mathbb{R}$. Elle est seulement localement lipschitzienne.`),
      propo(r`La solution de $x' = x(1 - x)$ telle que $x(0) = \frac{1}{2}$ atteint la valeur $1$ en un temps fini.`, 0, r`Elle coïnciderait avec la solution constante $1$. Elle tend vers $1$ sans jamais l'atteindre.`),
      propo(r`Le problème $x' = |x|$, $x(0) = 0$ a plusieurs solutions, car $|x|$ n'est pas dérivable en $0$.`, 0, r`$|x|$ est $1$-lipschitzienne : cela suffit pour l'unicité. La seule solution est la fonction nulle.`),
      propo(r`Si $f$ dépend de $t$, deux courbes intégrales peuvent se couper, même si $f$ est de classe C¹.`, 0, r`L'unicité est vraie aussi pour les équations non autonomes : deux solutions égales à un même instant sont égales.`)
    ]
  });

  const ordre1 = () => pick([
    () => {
      const p = rnd(1, 3), k = rnd(2, 5), a = rnd(1, 4);
      return preuve('une solution garde son signe', r`Soit $x$ la solution maximale de $x' = x^2 - ${k}${pw('t', p)}x$ telle que $x(0) = ${a}$. On veut montrer que $x(t) > 0$ pour tout $t$ de son intervalle de définition.`, [
        r`Le second membre est de classe C¹, et la fonction nulle est solution de l'équation.`,
        r`Supposons que $x$ s'annule à un instant $t_{1}$. Alors $x$ et cette solution nulle ont la même valeur en $t_{1}$.`,
        r`Par unicité, elles sont égales partout : c'est impossible, car $x(0) = ${a}$.`,
        r`Donc $x$ ne s'annule jamais. Elle est continue et $x(0) > 0$ : d'après le théorème des valeurs intermédiaires, elle reste strictement positive.`
      ], r`On cherche d'abord les solutions évidentes. Par unicité, elles servent de frontières.`);
    },
    () => preuve('de l\'équation intégrale à l\'équation différentielle', r`La fonction $f$ est continue. Soit $x$ une fonction **continue** telle que $x(t) = x_0 + \displaystyle\int_{t_0}^t f(s, x(s))\,ds$ sur un intervalle $J$. On veut montrer que $x' = f(t, x)$ et $x(t_0) = x_0$.`, [
      r`Comme $x$ et $f$ sont continues, la fonction $g : s \mapsto f(s, x(s))$ est continue sur $J$.`,
      r`L'intégrale de cette fonction $g$ entre $t_0$ et $t$ est donc une fonction dérivable de $t$, de dérivée $g(t)$.`,
      r`En ajoutant la constante $x_0$ à cette intégrale, on retrouve $x$ : elle est dérivable et $x'(t) = g(t) = f(t, x(t))$.`,
      r`Il reste la condition initiale : pour $t = t_0$, l'intégrale est nulle, donc $x(t_0) = x_0$.`
    ], r`L'équation intégrale contient à la fois l'équation différentielle et la condition initiale, et ne demande que la continuité de $x$.`)
  ])();

  // ===================================================================== palier 2
  const explosion = () => {
    const k = rnd(1, 5), m = rnd(-4, 4), c = rnd(1, 6), t0 = pick([0, 0, 1, 2]), q = rnd(2, 3), den = (q - 1) * k * c ** (q - 1), b = m ? `(${lin([1, -m], ['x', ''])})` : 'x', kk = (q - 1) * k;
    return exo({
      title: 'Instant d\'explosion d\'une solution', skill: 'Séparer les variables et lire l\'intervalle de définition',
      statement: r`Soit $x$ la solution maximale de $x' = ${lin([k], [`${b}^${q}`])}$ telle que $x(${t0}) = ${m + c}$. Elle est définie à droite de $${t0}$ jusqu'à un instant fini $T_+$.

**Calculer $T_+$.**

${REEL}`,
      answer: qa(t0 * den + 1, den), placeholder: 'Ex. : 5/4',
      hint1: m ? r`Pose $u = ${lin([1, -m], ['x', ''])}$ : quelle équation $u$ vérifie-t-elle ?` : r`Pourquoi a-t-on le droit de diviser par $x^${q}$ ?`,
      hint2: r`Calcule la dérivée de $\dfrac{1}{${pw(m ? 'u' : 'x', q - 1)}}$ : c'est une constante.`,
      solution: r`${m ? r`On pose $u = ${lin([1, -m], ['x', ''])}$. Alors $u' = ${lin([k], [`u^${q}`])}$ et $u(${t0}) = ${c}$.` : r`On note $u = x$ : $u' = ${lin([k], [`u^${q}`])}$ et $u(${t0}) = ${c}$.`} La fonction nulle est solution de cette équation, donc $u$ ne s'annule jamais : elle reste strictement positive.

$\left(\dfrac{1}{${pw('u', q - 1)}}\right)' = -\dfrac{${q === 2 ? "u'" : "2u'"}}{u^${q}} = -${kk}$, donc $\dfrac{1}{${pw('u', q - 1)}} = ${ff(1, c ** (q - 1))} - ${kk === 1 ? '' : kk}${t0 ? `(t - ${t0})` : 't'}$.

Le membre de droite s'annule pour $${t0 ? `t - ${t0}` : 't'} = ${ff(1, den)}$ : à cet instant, $u \to +\infty$. Donc $T_+ = ${ff(t0 * den + 1, den)}$.`
    });
  };

  const natureOrigine = () => {
    const cible = pick(NATURES); let M;
    do { M = [[rnd(-6, 6), rnd(-5, 5)], [rnd(-5, 5), rnd(-6, 6)]]; } while (nature(M) !== cible || !M[0][1] || !M[1][0]);
    const t = tr(M), d = det(M), D = t * t - 4 * d, autres = melange(NATURES.filter((n) => n !== cible)).slice(0, 3);
    return qcm({
      title: 'Nature de l\'origine', skill: 'Classer un système linéaire plan',
      statement: r`Quelle est la nature de l'origine pour le système ${sysM(M)} ?`,
      options: [cible, ...autres],
      explanations: ['', ...autres.map((n) => {
        const foyer = /foyer/.test(n);
        if (n === 'Un col') return r`Un col demande un déterminant strictement négatif, pour avoir des valeurs propres de signes contraires. Il vaut ici $${d}$.`;
        if (n === 'Un centre') return t ? r`Un centre demande des valeurs propres imaginaires pures, donc une trace nulle. Elle vaut ici $${t}$.` : r`La trace est nulle, mais cela ne suffit pas pour un centre : le déterminant doit être positif, et il vaut $${d}$.`;
        if (d < 0 && !foyer) return r`Un nœud demande deux valeurs propres réelles de même signe, donc un déterminant positif. Il vaut ici $${d}$.`;
        if (foyer ? D > 0 : D < 0) return r`Un ${foyer ? 'foyer' : 'nœud'} demande des valeurs propres ${foyer ? 'non réelles' : 'réelles'}, donc $\tau^2 - 4\delta ${foyer ? '< 0' : '> 0'}$. Cette quantité vaut ici $${D}$.`;
        return t ? r`La stabilité dépend du signe de la trace, qui vaut ici $${t}$. Les solutions s'approchent-elles de l'origine, ou s'en éloignent-elles ?` : r`Pour un foyer, la partie réelle des valeurs propres n'est pas nulle : les orbites sont des spirales. Que vaut ici la trace ?`;
      })],
      hint1: r`Calcule la trace $\tau$ et le déterminant $\delta$ de la matrice du système.`,
      hint2: r`Commence par le signe de $\delta$. S'il est positif, compare $\tau^2$ à $4\delta$, puis regarde le signe de $\tau$.`,
      solution: r`La matrice est $A = ${mat(M)}$, avec $\tau = ${t}$ et $\delta = ${d}$.

${d < 0 ? r`$\delta < 0$ : les valeurs propres sont réelles, de signes contraires. L'origine est un col.` : t === 0 ? r`$\tau = 0$ et $\delta > 0$ : les valeurs propres sont imaginaires pures. L'origine est un centre.` : r`$\delta > 0$ et $\tau^2 - 4\delta = ${t * t} - ${4 * d} = ${D} ${D > 0 ? '> 0' : '< 0'}$ : les valeurs propres sont ${D > 0 ? 'réelles, distinctes et de même signe' : 'complexes conjuguées, non réelles'}. L'origine est un ${D > 0 ? 'nœud' : 'foyer'}, ${t < 0 ? 'stable' : 'instable'} car $\tau ${t < 0 ? '< 0' : '> 0'}$.`}`
    });
  };

  /** Orbite de X' = MX partant de P, jusqu'à la sortie du carré [-3 ; 3]², l'approche de l'origine ou un tour complet : un point tous les h */
  const orbite = (M, P, fin = 0.12, h = 0.01) => {
    const f = (X) => [M[0][0] * X[0] + M[0][1] * X[1], M[1][0] * X[0] + M[1][1] * X[1]], add = (a, b, s) => [a[0] + s * b[0], a[1] + s * b[1]];
    const pts = [P]; let X = P, angle = 0;
    for (let i = 0; i < 4000; i++) {
      const k1 = f(X), k2 = f(add(X, k1, h / 2)), k3 = f(add(X, k2, h / 2)), k4 = f(add(X, k3, h));
      const Y = [0, 1].map((j) => X[j] + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      if (Math.max(Math.abs(Y[0]), Math.abs(Y[1])) > 3) break;
      angle += Math.atan2(X[0] * Y[1] - X[1] * Y[0], X[0] * Y[0] + X[1] * Y[1]);
      pts.push(Y); X = Y;
      if (Math.hypot(...X) < fin || (tr(M) === 0 && det(M) > 0 && Math.abs(angle) >= 2 * Math.PI)) break;
    }
    return pts;
  };
  /** Points d'une ligne brisée tous les d (en longueur), extrémités comprises */
  const jalons = (pts, d) => {
    const out = [pts[0]]; let s = 0;
    for (let i = 1; i < pts.length; i++) { s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (s >= d) { out.push(pts[i]); s = 0; } }
    if (s > d / 3) out.push(pts[pts.length - 1]);
    return out;
  };
  const PORTRAITS = [[[0, 1], [-1, 0]], [[0, -1], [1, 0]], [[0, 2], [-1, 0]], [[0, -1], [2, 0]], [[-1, 2], [-2, -1]], [[-1, -2], [2, -1]], [[1, 2], [-2, 1]], [[1, -2], [2, 1]], [[0, 1], [-2, -1]], [[0, 1], [-2, 1]], [[-1, 0], [0, -3]], [[-3, 0], [0, -1]], [[1, 0], [0, 3]], [[3, 0], [0, 1]], [[-2, 1], [1, -2]], [[2, 1], [1, 2]], [[2, -1], [-1, 2]], [[-2, -1], [-1, -2]], [[1, 0], [0, -1]], [[-1, 0], [0, 1]], [[0, 1], [1, 0]], [[0, -1], [-1, 0]], [[1, 2], [2, 1]], [[-1, 2], [2, -1]]];
  const portrait = () => {
    const M = pick(PORTRAITS), n = nature(M), inst = /instable/.test(n), tour = (k, a) => Array.from({ length: k }, (_, i) => [Math.cos(a + i * 2 * Math.PI / k), Math.sin(a + i * 2 * Math.PI / k)]);
    const opp = M.map((l) => l.map((v) => (v ? -v : 0)));
    /** Col : départs au bord du cadre, de part et d'autre de la droite stable, dont l'angle est a ; plus près si l'éloignement est rapide */
    const col = () => {
      const l = (tr(M) - Math.sqrt(tr(M) ** 2 - 4 * det(M))) / 2, a = M[0][1] ? Math.atan2(l - M[0][0], M[0][1]) : l === M[0][0] ? 0 : Math.PI / 2, u = Math.min(1, (l / (tr(M) - l)) ** 2);
      return [-0.42, -0.14, 0.14, 0.42].flatMap((e) => [a + e * u, a + Math.PI + e * u]).map((t) => { const m = 2.9 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))); return [m * Math.cos(t), m * Math.sin(t)]; });
    };
    const dep = (n === 'Un centre' ? [[1, 0], [2, 0]] : n === 'Un col' ? col() : /foyer/.test(n) ? [[2.8, 0], [-2.8, 0]] : tour(8, 0.35).map((P) => P.map((v) => 2.8 * v))).map((P) => P.map(R2));
    // Équilibre instable : on remonte le temps depuis le bord, puis on renverse le parcours
    const orb = dep.map((P) => (inst ? orbite(opp, P, 0.25).reverse() : orbite(M, P))).filter((o) => o.length > 25);
    // Les autres systèmes doivent différer nettement du bon : angle des vitesses en un point tracé
    const im = (A, X) => [A[0][0] * X[0] + A[0][1] * X[1], A[1][0] * X[0] + A[1][1] * X[1]];
    const angle = (A, X) => { const u = im(M, X), v = im(A, X); return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1)))); };
    const loin = (A) => Math.max(...orb.map((o) => Math.max(...jalons(o, 0.7).map((X) => angle(A, X))))) > 1;
    const autres = melange(PORTRAITS.filter((A) => sysM(A) !== sysM(M) && sysM(A) !== sysM(opp) && loin(A)));
    const X = (x) => 150 + 44 * x, Y = (y) => 156 - 44 * y;
    let body = L(X(-3.1), Y(0), X(3.1), Y(0), { c: SOFT, w: 1.3 }) + L(X(0), Y(-3.1), X(0), Y(3.1), { c: SOFT, w: 1.3 });
    orb.forEach((o) => {
      const j = jalons(o, 0.08), m = Math.max(1, Math.floor(j.length / 2));
      body += ligne(j.map((p) => [X(p[0]), Y(p[1])]), BLUE) + pointe(X(j[m][0]), Y(j[m][1]), j[m][0] - j[m - 1][0], -(j[m][1] - j[m - 1][1]), BLUE, 12);
    });
    body += dot(X(0), Y(0), RED, 4) + T(X(3.1) + 5, Y(0) + 5, 'x', { a: 'start' }) + T(X(0), Y(3.1) - 5, 'y');
    const label = `Portrait de phase. ${orb.map((o, i) => `Orbite ${i + 1}, points dans le sens du parcours : ${jalons(o, 0.7).map((p) => `(${dt(R2(p[0]))} ; ${dt(R2(p[1]))})`).join(', ')}.`).join(' ')}`;
    return qcm({
      title: 'Reconnaître un système à son portrait de phase', skill: 'Relier un portrait de phase à une matrice',
      statement: r`Voici quelques orbites d'un système linéaire $X' = AX$, avec leur sens de parcours. Le point central est l'origine.${svg(306, 300, label, body)}**Quel est ce système ?**`,
      options: [M, opp, ...autres.slice(0, 2)].map(sysM),
      explanations: ['', r`Ce système a les mêmes orbites, mais regarde le sens des flèches : en $(1 ; 0)$, sa vitesse serait $(${opp[0][0]} ; ${opp[1][0]})$.`,
        ...autres.slice(0, 2).map((A) => r`Avec ce système, la vitesse serait $(${A[0][0]} ; ${A[1][0]})$ en $(1 ; 0)$ et $(${A[0][1]} ; ${A[1][1]})$ en $(0 ; 1)$. Compare avec la direction des courbes et le sens des flèches.`)],
      hint1: r`Quelle est la nature de l'origine : nœud, col, foyer ou centre ? Les flèches s'en approchent-elles ou s'en éloignent-elles ?`,
      hint2: r`Teste la vitesse en un point simple : en $(1 ; 0)$, le vecteur $(x' ; y')$ est formé des coefficients de $x$ dans les deux équations.`,
      solution: r`**Nature.** Sur la figure, l'origine est ${n.toLowerCase()}. Pour le système ${sysM(M)}, la trace est $${tr(M)}$ et le déterminant est $${det(M)}$ : c'est cohérent.

**Sens.** En $(1 ; 0)$, la vitesse est $(${M[0][0]} ; ${M[1][0]})$. En $(0 ; 1)$, elle est $(${M[0][1]} ; ${M[1][1]})$. Ces vecteurs suivent bien les flèches de la figure.

Le système ${sysM(opp)} a les mêmes orbites, mais parcourues en sens inverse. Pour les autres systèmes, la vitesse n'est pas tangente à toutes les orbites dessinées, ou va dans le mauvais sens.`
    });
  };

  const gronwall = () => {
    const al = rnd(0, 4) / 10, be = rnd(al ? 0 : 1, 5) / 10, m = rnd(1, 3), T0 = rnd(2, 4), e = pick([1, 2, 3, 5]) / 100, x0 = rnd(0, 3), fn = pick([r`\sin`, r`\cos`]);
    const kt = lin([al, be], ['t', '']), k = al && be ? `(${kt})` : kt, add = pick(['t^2', 'e^{-t}', '4', '3t']), mx = m === 1 ? 'x' : `${m}x`;
    const env = (v) => { const a = +v.toPrecision(3); return a < 10000 ? dec(a) : G.formatThousands(a); }; // trois chiffres significatifs
    const K = net(m * (al * T0 * T0 / 2 + be * T0)), L0 = lin([net(m * al), net(m * be)], ['t', '']), Lp = al && be ? `(${L0})` : L0;
    return exo({
      title: 'Dépendance au point de départ avec Gronwall', skill: 'Appliquer le lemme de Gronwall avec une constante qui dépend du temps',
      statement: r`Soit $x$ et $y$ les solutions de $x' = ${k}${fn}(${mx}) + ${add}$ telles que $x(0) = ${x0}$ et $y(0) = ${dec(net(x0 + e))}$.

On prend, à chaque instant $t \ge 0$, la plus petite constante de Lipschitz $k(t)$ du second membre par rapport à $x$. Le lemme de Gronwall donne alors $|x(${T0}) - y(${T0})| \le c\,e^K$, avec $K = \displaystyle\int_0^{${T0}} k(t)\,dt$.

**Donner le couple $(c ; K)$, où $c$ est l'écart initial.**`,
      answer: rep([dt(e), dt(K)]), placeholder: 'Ex. : (0,04 ; 3,5)',
      hint1: r`$c$ est l'écart au départ. Pour $k(t)$, dérive le second membre par rapport à $x$, à $t$ fixé.`,
      hint2: r`La plus petite constante de Lipschitz est le maximum de $\left|\dfrac{\partial f}{\partial x}\right|$. Ici, sinus et cosinus sont compris entre $-1$ et $1$.`,
      solution: r`**Écart initial.** $c = |x(0) - y(0)| = ${dec(e)}$.

**Constante de Lipschitz.** La valeur absolue de la dérivée du second membre par rapport à $x$ est $${Lp}\,|${fn === r`\sin` ? r`\cos` : r`\sin`}(${mx})|$. Son maximum est $k(t) = ${L0}$. Le terme $${add}$ ne compte pas : il disparaît dans la différence.

**Intégrale.** $K = \displaystyle\int_0^{${T0}} ${Lp}\,dt = ${dec(K)}$.

Donc $|x(${T0}) - y(${T0})| \le ${dec(e)}\,e^{${dec(K)}} \approx ${env(e * Math.exp(K))}$. L'écart réel peut être bien plus petit.`
    });
  };

  const coexistence = () => {
    let p, q, b, c, e, f; do { p = rnd(1, 5); q = rnd(1, 5); b = rnd(1, 4); c = rnd(1, 4); e = rnd(-4, 4, [0]); f = rnd(1, 4); } while (b * f + c * e === 0 || f * q - e * p === 0);
    const a = b * p + c * q, d = f * q - e * p, co = (k) => (k === 1 ? '' : r`${k} \times `);
    return exo({
      title: 'Équilibre de coexistence de deux espèces', skill: 'Déterminer les équilibres d\'un système plan',
      statement: r`Deux populations vérifient
$$\begin{cases} x' = x(${lin([a, -b, -c], ['', 'x', 'y'])}) \\ y' = y(${lin([d, e, -f], ['', 'x', 'y'])}) \end{cases}$$

**Donner l'équilibre $(x ; y)$ dont les deux coordonnées sont non nulles.**`,
      answer: rep([p, q]), placeholder: '(x ; y)',
      hint1: r`À l'équilibre, $x' = 0$ et $y' = 0$. Que deviennent ces égalités si $x \neq 0$ et $y \neq 0$ ?`,
      hint2: r`Les deux parenthèses doivent être nulles : c'est un système linéaire de deux équations.`,
      solution: r`Comme $x \neq 0$ et $y \neq 0$, les deux parenthèses sont nulles :
$$\begin{cases} ${lin([b, c], ['x', 'y'])} = ${a} \\ ${lin([-e, f], ['x', 'y'])} = ${d} \end{cases}$$

Le déterminant est $${b * f + c * e}$, non nul : la solution est unique. On trouve $x = ${p}$ et $y = ${q}$.

**Contrôle.** $${co(b)}${p} + ${co(c)}${q} = ${a}$. Les autres équilibres sont sur les axes : au moins une des deux espèces y est absente.`
    });
  };

  const euler = () => {
    const h = pick([0.1, 0.5, 0.2]), forme = rnd(1, 3), al = rnd(-3, 3, [0]), be = rnd(-2, 2, [0]), P = [rnd(-2, 3), rnd(-2, 3, [0])];
    const t2 = ['x^2', 'xy', 'y'][forme - 1], g = (x, y) => net(al * x + be * [x * x, x * y, y][forme - 1]);
    const pas = ([x, y]) => [net(x + h * y), net(y + h * g(x, y))], A = pas(P), B = pas(A), cp = (Q) => `(${dec(Q[0])} ; ${dec(Q[1])})`;
    return exo({
      title: 'Deux pas de la méthode d\'Euler sur un système', skill: 'Appliquer la méthode d\'Euler à un système',
      statement: r`On applique la méthode d'Euler, avec le pas $h = ${dec(h)}$, au système ${sys('y', lin([al, be], ['x', t2]))}, à partir du point $(x_0 ; y_0) = (${P[0]} ; ${P[1]})$.

**Calculer le point $(x_2 ; y_2)$ obtenu après deux pas.**

*Écrire les valeurs exactes, en décimal.*`,
      answer: rep(B.map(dt)), placeholder: 'Ex. : (1,25 ; -0,5)',
      hint1: r`À chaque pas, $x_{n+1} = x_n + h\,x'$ et $y_{n+1} = y_n + h\,y'$, où $x'$ et $y'$ sont calculés au point $(x_n ; y_n)$.`,
      hint2: r`Après un pas, on trouve $(x_{1} ; y_{1}) = ${cp(A)}$. Utilise l'ancienne valeur de $x$, pas la nouvelle, pour calculer $y_{n+1}$.`,
      solution: r`**Premier pas.** Au point $(${P[0]} ; ${P[1]})$, la vitesse est $(${P[1]} ; ${dec(g(...P))})$. On la multiplie par $${dec(h)}$ et on l'ajoute : $(x_{1} ; y_{1}) = ${cp(A)}$.

**Second pas.** En ce point, la vitesse est $(${dec(A[1])} ; ${dec(g(...A))})$, donc $(x_2 ; y_2) = ${cp(B)}$.

Les deux coordonnées avancent en même temps, avec la vitesse calculée au point de départ du pas.`
    });
  };

  const juger2 = () => juger({
    titre: 'Durée de vie et systèmes linéaires : juger des affirmations', competence: 'Relier hypothèses et comportement des solutions',
    sujet: r`Les seconds membres sont de classe C¹ sur $\mathbb{R} \times \mathbb{R}^n$. On note $]T_- ; T_+[$ l'intervalle d'une solution maximale, $\tau$ et $\delta$ la trace et le déterminant d'une matrice $A$ d'ordre $2$.`,
    indice: r`Cherche un contre-exemple parmi $x' = x$, $x' = x^2 + 1$ et les systèmes $X' = AX$, avec $A$ diagonale ou $A$ matrice d'une rotation.`,
    vrai: [
      propo(r`Si une solution maximale, définie en $0$, est bornée sur $[0 ; T_+[$, alors $T_+ = +\infty$.`, 1, r`Si $T_+$ était fini, la solution sortirait de tout compact.`),
      propo(r`Si $\|f(t, x)\| \le 1 + 2\|x\|$ partout, toutes les solutions maximales de $x' = f(t, x)$ sont définies sur $\mathbb{R}$.`, 1, r`La croissance est au plus affine : le lemme de Gronwall borne la solution sur tout intervalle borné.`),
      propo(r`Si $\delta < 0$, l'origine est un col pour $X' = AX$.`, 1, r`Le produit des valeurs propres est négatif : elles sont réelles, de signes contraires.`),
      propo(r`Si l'origine est un centre pour $X' = AX$, toutes les solutions non nulles ont la même période.`, 1, r`Les valeurs propres sont $\pm i\omega$ : toutes les solutions non nulles ont la période $\frac{2\pi}{\omega}$.`),
      propo(r`Si $\tau < 0$ et $\delta > 0$, toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$.`, 1, r`Les deux valeurs propres ont une partie réelle strictement négative.`),
      propo(r`Si $u$ est continue, positive et vérifie $u(t) \le 3\int_0^t u(s)\,ds$ pour $t \ge 0$, alors $u$ est nulle sur $[0 ; +\infty[$.`, 1, r`C'est le lemme de Gronwall avec $c = 0$ : $u(t) \le 0 \times e^{3t}$.`)
    ],
    faux: [
      propo(r`Les solutions maximales de $x' = x^2 + 1$ sont définies sur $\mathbb{R}$.`, 0, r`Ce sont les fonctions $t \mapsto \tan(t + C)$, définies sur des intervalles de longueur $\pi$.`),
      propo(r`Si $\tau < 0$, toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$.`, 0, r`Il faut aussi $\delta > 0$. Avec les valeurs propres $1$ et $-3$, la trace est $-2$, mais des solutions s'éloignent.`),
      propo(r`Si $T_+ = +\infty$, la solution est bornée sur $[0 ; +\infty[$.`, 0, r`La solution $e^t$ de $x' = x$ est définie sur $\mathbb{R}$ et n'est pas bornée. Seule la réciproque est vraie.`),
      propo(r`Le lemme de Gronwall donne la valeur exacte de l'écart entre deux solutions.`, 0, r`Il donne un majorant. Pour $x' = -x$, l'écart diminue comme $e^{-t}$, alors que la majoration contient $e^t$.`),
      propo(r`Si deux matrices ont la même trace et le même déterminant, leurs orbites tournent dans le même sens.`, 0, r`Les matrices $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ ont la même trace et le même déterminant, et tournent en sens contraires.`),
      propo(r`Si l'origine est un foyer stable, les solutions non nulles l'atteignent en un temps fini.`, 0, r`Par unicité, seule la solution nulle passe par l'origine. Les autres s'en approchent en tournant, sans l'atteindre.`)
    ]
  });

  const ordre2 = () => pick([
    () => preuve('monotonie des solutions autonomes', r`La fonction $f : \mathbb{R} \to \mathbb{R}$ est de classe C¹ et $x$ est une solution de $x' = f(x)$ sur un intervalle. On veut montrer que $x$ est constante ou strictement monotone.`, [
      r`Supposons d'abord que $f(x(t_{1})) = 0$ à un instant $t_{1}$. La fonction constante $c = x(t_{1})$ est alors solution.`,
      r`Cette solution constante et $x$ sont égales en $t_{1}$ : par unicité, $x$ est constante.`,
      r`Supposons maintenant $x$ non constante. D'après ce qui précède, $t \mapsto f(x(t))$ ne s'annule jamais.`,
      r`Cette fonction, qui ne s'annule pas, est continue sur un intervalle : elle garde un signe constant.`,
      r`Ce signe est celui de $x' = f(x)$ : $x$ est donc strictement monotone.`
    ], r`Une solution d'une équation autonome scalaire ne peut pas osciller. C'est pourquoi une ligne de phase suffit.`),
    () => preuve('une limite finie est un équilibre', r`La fonction $f : \mathbb{R} \to \mathbb{R}$ est de classe C¹. Une solution de $x' = f(x)$, définie sur $[0 ; +\infty[$, a une limite finie $\ell$ en $+\infty$. On veut montrer que $f(\ell) = 0$. On raisonne par l'absurde, dans le cas $f(\ell) > 0$.`, [
      r`Comme $f$ est continue et $x(t) \to \ell$, on a $x'(t) = f(x(t)) \to f(\ell)$.`,
      r`Cette limite de $x'$ est strictement positive : il existe $t_{1}$ tel que $x'(t) \ge \frac{1}{2}f(\ell)$ pour $t \ge t_{1}$.`,
      r`On intègre cette inégalité à partir de $t_{1}$ : $x(t) \ge x(t_{1}) + \frac{1}{2}f(\ell)(t - t_{1})$.`,
      r`Ce minorant tend vers $+\infty$, donc $x(t)$ aussi : c'est contraire à l'hypothèse d'une limite finie.`
    ], r`Une solution qui se stabilise le fait forcément sur un équilibre. Le cas $f(\ell) < 0$ se traite de la même façon.`)
  ])();

  // ===================================================================== palier 3
  /** Conclusion d'une linéarisation d'après la trace et le déterminant */
  const conclusion = (t, d) => (d < 0 ? r`$\delta < 0$ : les valeurs propres sont réelles, de signes contraires. L'équilibre est instable.`
    : d === 0 ? r`$\delta = 0$ : $0$ est valeur propre.${t > 0 ? r` L'autre valeur propre est $\tau > 0$, donc l'équilibre est instable.` : ' La linéarisation ne permet pas de conclure.'}`
      : t < 0 ? r`$\delta > 0$ et $\tau < 0$ : l'équilibre est asymptotiquement stable.`
        : t > 0 ? r`$\delta > 0$ et $\tau > 0$ : l'équilibre est instable.`
          : r`$\delta > 0$ et $\tau = 0$ : les valeurs propres sont imaginaires pures. La linéarisation ne permet pas de conclure.`);

  const parametre = () => {
    const forme = rnd(1, 3); let M, cond, ans, lat, fin; const inf = r`+\infty`;
    if (forme === 1) { // [[m, b], [c, d]], d < 0
      const d = rnd(-5, -1), b = rnd(-4, 4, [0]), c = rnd(-4, 4, [0]), t = -d, e = [b * c, d], min = t < e[0] / e[1] ? [t, 1] : e;
      M = [['m', b], [c, d]]; cond = [r`$\tau = m - ${-d} < 0$ équivaut à $m < ${t}$.`, r`$\delta = ${lin([d, -b * c], ['m', ''])} > 0$ équivaut à $m < ${ff(...e)}$ (on divise par un nombre négatif : l'inégalité change de sens).`];
      ans = `]-∞;${qa(...min)}[`; lat = r`\left]-\infty ; ${ff(...min)}\right[`; fin = 'On garde la plus petite des deux bornes.';
    } else if (forme === 2) { // d > 0 : intervalle borné
      let d, b, c; do { d = rnd(1, 4); b = rnd(-5, 5, [0]); c = rnd(-5, 5, [0]); } while (b * c >= -d * d);
      M = [['m', b], [c, d]]; cond = [r`$\tau = m + ${d} < 0$ équivaut à $m < ${-d}$.`, r`$\delta = ${lin([d, -b * c], ['m', ''])} > 0$ équivaut à $m > ${ff(b * c, d)}$.`];
      ans = `]${qa(b * c, d)};${-d}[`; lat = r`\left]${ff(b * c, d)} ; ${-d}\right[`; fin = 'Les deux conditions doivent être vraies en même temps.';
    } else { // [[a, m], [c, d]], a + d < 0
      let a, c, d; do { a = rnd(-5, 4); d = rnd(-5, 4); c = rnd(-4, 4, [0]); } while (a + d >= 0 || !a || !d);
      M = [[a, 'm'], [c, d]]; const e = [a * d, c], haut = c > 0;
      cond = [r`$\tau = ${a + d} < 0$ : cette condition est toujours vraie.`, r`$\delta = ${lin([a * d, -c], ['', 'm'])} > 0$ équivaut à $m ${haut ? '<' : '>'} ${ff(...e)}$.`];
      ans = haut ? `]-∞;${qa(...e)}[` : `]${qa(...e)};+∞[`; lat = haut ? r`\left]-\infty ; ${ff(...e)}\right[` : r`\left]${ff(...e)} ; ${inf}\right[`; fin = 'Seule la condition sur le déterminant compte ici.';
    }
    return exo({
      title: 'Paramètre qui rend l\'origine asymptotiquement stable', skill: 'Traduire la stabilité par la trace et le déterminant', answerType: 'intervalle',
      statement: r`Pour $m \in \mathbb{R}$, on considère le système $X' = AX$ avec $A = ${mat(M)}$.

**Pour quelles valeurs de $m$ l'origine est-elle asymptotiquement stable ?**

*Écrire un intervalle, par exemple ]-2 ; 3/2[ ou ]1 ; +∞[.*`,
      answer: ans, placeholder: ']a ; b[',
      hint1: r`Les deux valeurs propres doivent avoir une partie réelle strictement négative. Que faut-il pour leur somme et pour leur produit ?`,
      hint2: r`Il faut $\tau < 0$ **et** $\delta > 0$.`,
      solution: r`L'origine est asymptotiquement stable si et seulement si $\tau < 0$ et $\delta > 0$.

• ${cond[0]}

• ${cond[1]}

${fin} L'ensemble cherché est $${lat}$.`
    });
  };

  const linearise = () => {
    const forme = rnd(1, 5); let f, g, e, J, der;
    if (forme === 1) {
      let p, q, b, c, u, v; do { p = rnd(1, 4); q = rnd(1, 4); b = rnd(1, 3); c = rnd(1, 3); u = rnd(-3, 3, [0]); v = rnd(1, 3); } while (v * q - u * p === 0);
      f = `x(${lin([b * p + c * q, -b, -c], ['', 'x', 'y'])})`; g = `y(${lin([v * q - u * p, u, -v], ['', 'x', 'y'])})`; e = [p, q]; J = [[-b * p, -c * p], [u * q, -v * q]];
      der = [[lin([b * p + c * q, -2 * b, -c], ['', 'x', 'y']), lin([-c], ['x'])], [lin([u], ['y']), lin([v * q - u * p, u, -2 * v], ['', 'x', 'y'])]];
    }
    if (forme === 2) {
      const p = rnd(-3, 3, [0]), a = rnd(1, 3), b = rnd(-3, 3, [0]), c = rnd(-3, 3, [0]);
      f = lin([a, -a], ['y', 'x^2']); g = lin([b, c, -b * p - c * p * p], ['x', 'y', '']); e = [p, p * p]; J = [[-2 * a * p, a], [b, c]]; der = [[lin([-2 * a], ['x']), a], [b, c]];
    }
    if (forme === 3) {
      const k = rnd(1, 9), c = rnd(0, 4), haut = rnd(0, 1);
      f = 'y'; g = lin([-k, -c], [r`\sin(x)`, 'y']); e = [haut ? r`\pi` : 0, 0]; J = [[0, 1], [haut ? k : -k, c ? -c : 0]]; der = [[0, 1], [lin([-k], [r`\cos(x)`]), c ? -c : 0]];
    }
    if (forme === 4) {
      const p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]), a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]);
      f = lin([1, -p * q], ['xy', '']); g = lin([a, b, -a * p - b * q], ['x', 'y', '']); e = [p, q]; J = [[q, p], [a, b]]; der = [['y', 'x'], [a, b]];
    }
    if (forme === 5) {
      const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0, a]), c = rnd(-4, 4, [0]), d = rnd(-4, 4, [0]), ex = (k, l) => (k === 1 ? `e^${l}` : k === -1 ? `e^{-${l}}` : `e^{${k}${l}}`);
      f = `${ex(a, 'x')} - ${ex(b, 'y')}`; g = lin([c, d], ['x', 'y']); e = [0, 0]; J = [[a, -b], [c, d]]; der = [[lin([a], [ex(a, 'x')]), lin([-b], [ex(b, 'y')])], [c, d]];
    }
    const t = tr(J), d = det(J);
    return exo({
      title: 'Linéariser un système en un équilibre', skill: 'Calculer une matrice jacobienne et utiliser le théorème de linéarisation',
      statement: r`On considère le système
$$\begin{cases} x' = ${f} \\ y' = ${g} \end{cases}$$
Le point $(${e[0]} ; ${e[1]})$ est un équilibre. On note $\tau$ et $\delta$ la trace et le déterminant de la matrice jacobienne du second membre en ce point.

**Donner le couple $(\tau ; \delta)$.**`,
      answer: rep([t, d]), placeholder: '(trace ; déterminant)',
      hint1: r`Calcule les quatre dérivées partielles : celles de $x'$ sur la première ligne, celles de $y'$ sur la seconde.`,
      hint2: r`Remplace $x$ et $y$ par les coordonnées de l'équilibre seulement après avoir dérivé.`,
      solution: r`La matrice jacobienne au point $(x ; y)$ est $${mat(der)}$.

En $(${e[0]} ; ${e[1]})$, elle vaut $J = ${mat(J)}$. Donc $\tau = ${t}$ et $\delta = ${par(J[0][0])} \times ${par(J[1][1])} - ${par(J[0][1])} \times ${par(J[1][0])} = ${d}$.

**Conclusion.** ${conclusion(t, d)}`
    });
  };

  const liapounov = () => {
    const q = rnd(1, 3), al = rnd(1, 6), ga = rnd(1, 6), a = rnd(1, 3), b = rnd(1, 3), o1 = pick([1, 3]), o2 = pick([1, 3, 5]);
    const f = lin([al, -a], [pw('y', 2 * q - 1), pw('x', o1)]), g = lin([-ga, -b], ['x', pw('y', o2)]);
    return exo({
      title: 'Coefficient d\'une fonction de Liapounov', skill: 'Construire une fonction de Liapounov',
      statement: r`Pour le système ${sys(f, g)}, on cherche une fonction de Liapounov de la forme $V(x, y) = x^2 + m\,y^${2 * q}$, avec $m > 0$.

**Pour quelle valeur de $m$ le terme en $${pw('y', 2 * q - 1) === 'y' ? 'xy' : `xy^${2 * q - 1}`}$ disparaît-il de la dérivée $\dot{V}$ de $V$ le long des solutions ?**

${REEL}`,
      answer: qa(al, q * ga), placeholder: 'Ex. : 3/4',
      hint1: r`$\dot{V} = \dfrac{\partial V}{\partial x}\,x' + \dfrac{\partial V}{\partial y}\,y'$. Remplace $x'$ et $y'$ par leurs expressions.`,
      hint2: r`$\dfrac{\partial V}{\partial x} = 2x$ et $\dfrac{\partial V}{\partial y} = ${2 * q}m\,${pw('y', 2 * q - 1)}$. Rassemble ensuite les deux termes qui contiennent $x$ et $y$ à la fois.`,
      solution: r`$\dot{V} = 2x(${f}) + ${2 * q}m\,${pw('y', 2 * q - 1)}(${g})$.

Les termes mixtes donnent $(${2 * al} - ${2 * q * ga}m)\,x${pw('y', 2 * q - 1)}$. Ils disparaissent pour $m = \dfrac{${2 * al}}{${2 * q * ga}} = ${ff(al, q * ga)}$.

Il reste $\dot{V} = -${2 * a}x^${o1 + 1} - ${ff(2 * al * b, ga)}\,y^{${2 * q - 1 + o2}}$, strictement négative en dehors de l'origine. Comme $V$ est strictement positive en dehors de l'origine, où elle est nulle, l'origine est asymptotiquement stable.`
    });
  };

  const encadrer = () => {
    const c = rnd(1, 5), forme = rnd(1, 3), b = rnd(1, 4); let a = rnd(1, 4), k, m, M, pourquoi;
    if (forme === 1) { k = r`${a} + ${b === 1 ? '' : b}e^{-t}`; m = a; M = a + b; pourquoi = r`Pour $t \ge 0$, $0 < e^{-t} \le 1$`; }
    if (forme === 2) { k = r`${a} + \dfrac{${b}}{1 + t^2}`; m = a; M = a + b; pourquoi = r`Pour $t \ge 0$, $0 < \dfrac{1}{1 + t^2} \le 1$`; }
    if (forme === 3) { a = b + rnd(1, 4); k = r`${a} + ${b === 1 ? '' : b}\sin(t)`; m = a - b; M = a + b; pourquoi = r`Pour tout $t$, $-1 \le \sin(t) \le 1$`; }
    const lt = forme === 3 ? r`\le` : '<';
    return exo({
      title: 'Encadrer un instant d\'explosion par comparaison', skill: 'Comparer une solution à des solutions connues',
      statement: r`Soit $x$ la solution maximale de $x' = \left(${k}\right)x^2$ telle que $x(0) = ${c}$, et $T_+$ la borne supérieure de son intervalle de définition.

On encadre le facteur de $x^2$ par ses bornes inférieure et supérieure sur $[0 ; +\infty[$. **Quel encadrement $a \le T_+ \le b$ obtient-on ? Donner le couple $(a ; b)$.**`,
      answer: rep([qa(1, M * c), qa(1, m * c)]), placeholder: 'Ex. : (1/6 ; 1/2)',
      hint1: r`La solution de $v' = kv^2$, $v(0) = ${c}$ est explicite. À quel instant explose-t-elle ?`,
      hint2: r`Plus le facteur $k$ est grand, plus l'explosion est rapide : le plus grand facteur donne la borne inférieure de $T_+$.`,
      solution: r`${pourquoi}, donc le facteur vérifie $${m} ${lt} ${k} \le ${M}$, d'où $${m === 1 ? '' : m}x^2 \le x' \le ${M}x^2$.

La solution de $v' = kv^2$, $v(0) = ${c}$ est $v(t) = \dfrac{${c}}{1 - ${c === 1 ? '' : c}kt}$ : elle explose à l'instant $\dfrac{1}{${c === 1 ? '' : c}k}$.

• Avec $k = ${M}$, elle majore $x$ : $x$ ne peut pas exploser avant $${ff(1, M * c)}$.

• Avec $k = ${m}$, elle minore $x$ : $x$ explose au plus tard à l'instant $${ff(1, m * c)}$.

Donc $${ff(1, M * c)} \le T_+ \le ${ff(1, m * c)}$.`
    });
  };

  const nombreEquilibres = () => {
    if (rnd(0, 1)) {
      const k = rnd(1, 3), a = rnd(1, 3), s = pick([1, -1]), B = 2 * k * a ** 3, g = lin([s * 3 * k * a * a, -s * k], ['x', 'x^3']);
      return exo({
        title: 'Nombre d\'équilibres selon un paramètre', skill: 'Discuter les équilibres d\'une équation autonome', answerType: 'intervalle',
        statement: r`Pour $\mu \in \mathbb{R}$, on considère l'équation $x' = \mu ${g[0] === '-' ? '-' : '+'} ${g.replace(/^-/, '')}$.

**Pour quelles valeurs de $\mu$ cette équation a-t-elle exactement trois équilibres ?**

*Écrire un intervalle, par exemple ]-1 ; 4[.*`,
        answer: `]${-B};${B}[`, placeholder: ']a ; b[',
        hint1: r`Les équilibres sont les solutions de $g(x) = -\mu$, avec $g(x) = ${g}$. Quelle est l'allure de la courbe de $g$ ?`,
        hint2: r`Cherche les extremums locaux de $g$ : $g'(x) = ${lin([s * 3 * k * a * a, -s * 3 * k], ['', 'x^2'])}$.`,
        solution: r`On pose $g(x) = ${g}$. Un équilibre est une solution de $g(x) = -\mu$.

$g'(x) = ${lin([s * 3 * k * a * a, -s * 3 * k], ['', 'x^2'])}$ s'annule en $-${a}$ et en $${a}$. Les extremums locaux de $g$ sont $g(-${a}) = ${-s * B}$ et $g(${a}) = ${s * B}$.

La droite horizontale d'ordonnée $-\mu$ coupe la courbe de $g$ en trois points si et seulement si elle passe strictement entre ces deux valeurs : $-${B} < -\mu < ${B}$, c'est-à-dire $\mu \in {]-${B} ; ${B}[}$.

Aux bornes, deux équilibres se rejoignent. Au-delà, ils disparaissent : c'est une bifurcation.`
      });
    }
    const k = rnd(1, 4), s = pick([1, -1]), b = rnd(-6, 6, [0]), g = lin([b, s * k], ['x', 'x^2']), haut = s > 0;
    return exo({
      title: 'Nombre d\'équilibres selon un paramètre', skill: 'Discuter les équilibres d\'une équation autonome', answerType: 'intervalle',
      statement: r`Pour $\mu \in \mathbb{R}$, on considère l'équation $x' = \mu ${b < 0 ? '-' : '+'} ${g.replace(/^-/, '')}$.

**Pour quelles valeurs de $\mu$ cette équation a-t-elle exactement deux équilibres ?**

*Écrire un intervalle, par exemple ]-∞ ; 4[ ou ]1/2 ; +∞[.*`,
      answer: haut ? `]-∞;${qa(b * b, 4 * k)}[` : `]${qa(-b * b, 4 * k)};+∞[`, placeholder: ']a ; b[',
      hint1: r`Les équilibres sont les racines d'un trinôme du second degré, dont le terme constant est $\mu$.`,
      hint2: r`Il y a deux racines distinctes si et seulement si le discriminant est strictement positif.`,
      solution: r`Les équilibres sont les racines de $${lin([s * k, b], ['x^2', 'x'])} + \mu$. Le discriminant est $\Delta = ${b * b} ${haut ? '-' : '+'} ${4 * k}\mu$.

Il y a deux équilibres si et seulement si $\Delta > 0$, c'est-à-dire $\mu ${haut ? '<' : '>'} ${ff(s * b * b, 4 * k)}$.

L'ensemble cherché est $${haut ? r`\left]-\infty ; ${ff(b * b, 4 * k)}\right[` : r`\left]${ff(-b * b, 4 * k)} ; +\infty\right[`}$. Quand $\mu$ atteint la borne, les deux équilibres, l'un stable et l'autre instable, se rejoignent. Au-delà, il n'y en a plus.`
    });
  };

  const erreur3 = () => {
    const k = rnd(2, 6), p = rnd(2, 5), b = pick([
      { intro: r`Un étudiant étudie le problème $x' = x^2$, $x(0) = ${k}$.`, fausse: 3,
        lignes: [r`Le second membre est de classe C¹ : il existe une unique solution maximale.`, r`Sur l'intervalle $[-${k} ; ${k}]$, la fonction $x \mapsto x^2$ est $${2 * k}$-lipschitzienne.`, r`Cette fonction est donc lipschitzienne sur $\mathbb{R}$, et la solution est définie sur $\mathbb{R}$.`],
        pourquoi: r`La constante $${2 * k}$ n'est valable que sur $[-${k} ; ${k}]$. La dérivée $2x$ n'est pas bornée sur $\mathbb{R}$ : la fonction est seulement localement lipschitzienne.`, correction: r`La solution est $x(t) = \frac{${k}}{1 - ${k}t}$ : elle explose à l'instant $\frac{1}{${k}}$.` },
      { intro: r`Une étudiante étudie la solution de $x' = x(1 - x)$ telle que $x(0) = ${k}$.`, fausse: 3,
        lignes: [r`Les équilibres sont $0$ et $1$.`, r`Pour $x > 1$, on a $x(1 - x) < 0$ : la solution est décroissante tant qu'elle est supérieure à $1$.`, r`Elle atteint donc la valeur $1$ à un certain instant $t_{1}$, puis elle reste constante.`],
        pourquoi: r`Une solution non constante ne peut pas atteindre un équilibre : par unicité, elle serait égale à la solution constante $1$ depuis le début.`, correction: r`La solution reste strictement supérieure à $1$. Elle est décroissante et minorée, et elle tend vers l'équilibre $1$ sans jamais l'atteindre.` },
      { intro: r`Un étudiant étudie l'origine pour le système $x' = -y - ${k}x^3$, $y' = x - ${p}y^3$.`, fausse: 4,
        lignes: [r`La matrice jacobienne en $(0 ; 0)$ est $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`, r`Ses valeurs propres sont $i$ et $-i$.`, r`L'origine est donc un centre pour le système linéarisé.`, r`Les orbites du système de départ sont donc fermées au voisinage de l'origine.`],
        pourquoi: r`Quand les valeurs propres sont imaginaires pures, la linéarisation ne permet pas de conclure : les termes de degré $3$ décident.`, correction: r`Avec $V = x^2 + y^2$, $\dot{V} = -${2 * k}x^4 - ${2 * p}y^4 < 0$ en dehors de l'origine : elle est asymptotiquement stable, et aucune orbite voisine n'est fermée.` },
      { intro: r`Une étudiante cherche la solution de $x' = ${k}x^2$ telle que $x(0) = 0$.`, fausse: 2,
        lignes: [r`Le second membre est de classe C¹ : il existe une unique solution maximale.`, r`On divise l'équation par $x^2$ : $\left(-\dfrac{1}{x}\right)' = ${k}$.`, r`Donc $x(t) = \dfrac{1}{C - ${k}t}$, où $C$ est une constante.`],
        pourquoi: r`On ne peut diviser par $x^2$ que si $x$ ne s'annule pas. Or $x(0) = 0$.`, correction: r`La fonction nulle est solution et vérifie la condition initiale : par unicité, c'est la solution cherchée. Aucune valeur de $C$ ne l'aurait donnée.` },
      { intro: r`Un étudiant étudie l'origine pour $X' = AX$, avec $A = \begin{pmatrix} -${k} & ${k + 1} \\ ${p + 1} & -${p} \end{pmatrix}$.`, fausse: 3,
        lignes: [r`La trace est $\tau = ${-k - p}$, donc la somme des valeurs propres est négative.`, r`Le déterminant est $\delta = ${k * p - (k + 1) * (p + 1)}$.`, r`Les deux valeurs propres ont donc une partie réelle négative.`, r`L'origine est asymptotiquement stable.`],
        pourquoi: r`Une somme négative ne suffit pas. Le produit des valeurs propres est $\delta < 0$ : elles sont réelles et de signes contraires.`, correction: r`L'origine est un col. Elle est instable : une valeur propre est strictement positive.` },
      { intro: r`Une étudiante veut encadrer l'instant d'explosion $T_+$ de la solution de $x' = (${k} + t^2)x^2$, $x(0) = 1$.`, fausse: 4,
        lignes: [r`Pour $t \ge 0$, $x' \ge ${k}x^2$.`, r`La solution de $v' = ${k}v^2$, $v(0) = 1$ est $v(t) = \dfrac{1}{1 - ${k}t}$.`, r`Par comparaison, $x(t) \ge v(t)$ tant que les deux fonctions sont définies.`, r`La fonction $v$ explose à l'instant $\dfrac{1}{${k}}$, donc $T_+ \ge \dfrac{1}{${k}}$.`],
        pourquoi: r`$x$ est au-dessus d'une fonction qui explose : elle explose avant elle, ou en même temps.`, correction: r`La comparaison donne $T_+ \le \frac{1}{${k}}$. Pour obtenir une borne inférieure, il faudrait majorer $x$.` }
    ]);
    return G._errorQuestion(Object.assign({ sujet: 'étudier une solution sans la calculer', competence: 'Contrôler un raisonnement sur les équations différentielles', indice: 'Pour chaque ligne, demande-toi quel théorème est utilisé et si ses hypothèses sont vérifiées.', indice2: 'Pense à l\'unicité, au domaine où une constante est valable, au sens des inégalités et aux cas où la linéarisation ne conclut pas.' }, b), 'L3-EDQ', 3);
  };

  const juger3 = () => juger({
    titre: 'Stabilité et barrières : juger des affirmations', competence: 'Connaître les théorèmes de stabilité et leurs limites',
    sujet: r`Les seconds membres sont de classe C¹. On note $J$ la matrice jacobienne du second membre en un équilibre $X^*$, et $\dot{V}$ la dérivée d'une fonction $V$ le long des solutions.`,
    indice: r`Teste chaque affirmation sur $x' = -x^3$, $x' = x^3$, $x' = -x + x^3$ et sur le système $x' = y$, $y' = -x$.`,
    vrai: [
      propo(r`Si toutes les valeurs propres de $J$ ont une partie réelle strictement négative, $X^*$ est asymptotiquement stable.`, 1, r`C'est le théorème de linéarisation.`),
      propo(r`$0$ est un équilibre asymptotiquement stable de $x' = -x^3$, bien que la dérivée du second membre y soit nulle.`, 1, r`Le second membre est positif avant $0$ et négatif après : les solutions s'approchent de $0$ des deux côtés.`),
      propo(r`Si $V$ est nulle en $X^*$, strictement positive autour, et si $\dot{V} \le 0$, alors $X^*$ est stable.`, 1, r`C'est le théorème de Liapounov. Pour la stabilité asymptotique, il suffit que $\dot{V} < 0$ autour de $X^*$.`),
      propo(r`Si une valeur propre de $J$ a une partie réelle strictement positive, $X^*$ est instable.`, 1, r`C'est la seconde partie du théorème de linéarisation : une seule suffit.`),
      propo(r`Soit $v$ de classe C¹. Si $v'(t) \ge f(t, v(t))$ pour $t \ge 0$ et si $v(0) \ge x(0)$, la solution $x$ de $x' = f(t, x)$ reste au-dessous de $v$ (au sens large) pour $t \ge 0$, tant que les deux sont définies.`, 1, r`$v$ est une barrière supérieure : la solution ne peut pas la traverser vers le haut.`),
      propo(r`L'origine est asymptotiquement stable pour $x' = y - x^3$, $y' = -x - y^3$.`, 1, r`Avec $V = x^2 + y^2$, $\dot{V} = -2x^4 - 2y^4 < 0$ en dehors de l'origine. La linéarisation ne permettait pas de conclure.`)
    ],
    faux: [
      propo(r`Si le système linéarisé en $X^*$ est un centre, les orbites voisines de $X^*$ sont fermées.`, 0, r`Pour $x' = y - x^3$, $y' = -x - y^3$, le linéarisé est un centre, mais $\dot{V} < 0$ avec $V = x^2 + y^2$ : les solutions tendent vers $0$.`),
      propo(r`Si $X^*$ est stable, les solutions voisines tendent vers $X^*$.`, 0, r`Pour $x' = y$, $y' = -x$, l'origine est stable, mais les solutions tournent sur des cercles.`),
      propo(r`Si $V$ est nulle en $X^*$, strictement positive autour, et si $\dot{V} \le 0$, alors $X^*$ est asymptotiquement stable.`, 0, r`Pour $x' = y$, $y' = -x$ et $V = x^2 + y^2$, on a $\dot{V} = 0$, et les solutions ne tendent pas vers $0$.`),
      propo(r`$0$ est un équilibre stable de $x' = x^3$, car la dérivée du second membre y est nulle.`, 0, r`Pour $x > 0$, $x' > 0$ ; pour $x < 0$, $x' < 0$. Les solutions s'éloignent : $0$ est instable.`),
      propo(r`Un équilibre asymptotiquement stable attire toutes les solutions.`, 0, r`Il attire les solutions voisines. Pour $x' = -x + x^3$, $0$ est asymptotiquement stable, mais la solution issue de $2$ explose.`),
      propo(r`Si la linéarisation ne permet pas de conclure, l'équilibre est instable.`, 0, r`On ne sait rien : $0$ est stable pour $x' = -x^3$ et instable pour $x' = x^3$.`)
    ]
  });

  const ordre3 = () => pick([
    () => preuve('lemme de Gronwall', r`Soit $c \ge 0$, $k > 0$ et $u$ une fonction continue, positive, telle que $u(t) \le c + k\displaystyle\int_0^t u(s)\,ds$ pour $t \ge 0$. On veut montrer que $u(t) \le c\,e^{kt}$.`, [
      r`On pose $R(t) = c + k\displaystyle\int_0^t u(s)\,ds$. L'hypothèse s'écrit $u \le R$, et $R(0) = c$.`,
      r`Comme $u$ est continue, cette fonction $R$ est dérivable, et $R' = ku \le kR$.`,
      r`On multiplie cette inégalité par $e^{-kt}$ : la dérivée de $t \mapsto R(t)\,e^{-kt}$ est négative ou nulle.`,
      r`Ce produit est donc décroissant : il est majoré par sa valeur en $0$, qui est $c$.`,
      r`Ainsi $R(t) \le c\,e^{kt}$, et $u \le R$ donne le résultat.`
    ], r`On ne peut pas dériver une inégalité. On la fait donc porter sur une intégrale, qui est dérivable.`),
    () => preuve('théorème de Cauchy-Lipschitz par point fixe', r`La fonction $f$ est continue sur un ouvert de $\mathbb{R} \times \mathbb{R}^n$, et localement lipschitzienne en $x$. On veut montrer que $x' = f(t, x)$, $x(t_0) = x_0$ a une unique solution à valeurs dans une boule $B$ de centre $x_0$, sur un intervalle $[t_0 - \eta ; t_0 + \eta]$ assez petit.`, [
      r`On écrit le problème sous la forme $x = \Phi(x)$, avec $\Phi(x)(t) = x_0 + \displaystyle\int_{t_0}^t f(s, x(s))\,ds$.`,
      r`Pour contrôler cette application $\Phi$, on choisit une boule fermée $B$ de centre $x_0$ et de rayon $\rho$, et $\eta_0 > 0$, tels que $[t_0 - \eta_0 ; t_0 + \eta_0] \times B$ soit dans l'ouvert, avec $\|f\| \le M$ et $f$ $k$-lipschitzienne en $x$ sur ce compact.`,
      r`On prend $\eta \le \eta_0$ tel que $M\eta \le \rho$ et $k\eta < 1$. Alors $\Phi$ envoie l'espace $E$ des fonctions continues de $[t_0 - \eta ; t_0 + \eta]$ dans $B$ dans lui-même, et elle est contractante.`,
      r`Cet espace $E$ est complet pour la norme uniforme : le théorème du point fixe donne une unique fonction de $E$ égale à son image.`,
      r`Ce point fixe est exactement la solution cherchée, d'après l'équivalence avec l'équation intégrale.`
    ], r`$M\eta \le \rho$ garantit que l'on reste dans la boule, et $k\eta < 1$ que l'application est contractante.`),
    () => preuve('une croissance au plus affine empêche l\'explosion', r`On suppose que $\|f(t, x)\| \le a + b\|x\|$ pour tout $(t, x)$, avec $a, b > 0$. Soit $x$ une solution maximale de $x' = f(t, x)$, définie en $0$. On veut montrer que $T_+ = +\infty$.`, [
      r`On raisonne par l'absurde : on suppose que $T_+$ est fini.`,
      r`L'équation intégrale et l'hypothèse donnent, pour $t \in [0 ; T_+[$ : $\|x(t)\| \le \|x(0)\| + aT_+ + b\displaystyle\int_0^t \|x(s)\|\,ds$.`,
      r`On applique le lemme de Gronwall à cette inégalité : $\|x(t)\| \le \big(\|x(0)\| + aT_+\big)e^{bT_+}$.`,
      r`Ce majorant ne dépend pas de $t$ : la solution reste dans un compact sur $[0 ; T_+[$.`,
      r`C'est impossible, car une solution maximale sort de tout compact quand $T_+$ est fini. L'hypothèse de départ est donc fausse.`
    ], r`Le lemme de Gronwall donne une borne, et la sortie de tout compact la transforme en existence globale.`)
  ])();

  // ===================================================================== palier 4
  const energie = () => {
    let A, B, al, be; const U2 = (x) => al * x * x + be * x ** 4 / 2;
    do { A = rnd(1, 3); B = rnd(-2, 2); al = rnd(-6, 6, [0]); be = rnd(1, 4); } while (B >= A || al * A + be * A ** 3 <= 0 || Array.from({ length: 60 }, (_, i) => A - (A - B) * (i + 1) / 60).some((x) => U2(x) >= U2(A) - 1e-9));
    const n = 2 * al * (A * A - B * B) + be * (A ** 4 - B ** 4), acc = lin([-al, -be], ['x', 'x^3']), E = r`\dfrac{x'^2}{2} ${plus(al, 2, 'x^2')} ${plus(be, 4, 'x^4')}`, UB = 2 * al * B * B + be * B ** 4;
    return exo({
      title: 'Vitesse d\'un oscillateur non linéaire par l\'énergie', skill: 'Utiliser une intégrale première sans résoudre l\'équation',
      statement: r`Un point mobile sur un axe vérifie $x'' = ${acc}$. On le lâche sans vitesse en $x(0) = ${A}$.

**Que vaut le carré de sa vitesse, $x'^2$, à son premier passage par $x = ${B}$ ?**

${REEL}`,
      answer: qa(n, 2), placeholder: 'Ex. : 27/2',
      hint1: r`On ne sait pas écrire $x(t)$ simplement. Multiplie l'équation par $x'$ : quelle quantité reste constante ?`,
      hint2: r`$H = ${E}$ est constante. Écris que sa valeur en $x = ${B}$ est la même qu'au départ.`,
      solution: r`On multiplie l'équation par $x'$ et on intègre : $H = ${E}$ est constante.

• Au départ, $x = ${A}$ et $x' = 0$ : $H = ${ff(2 * al * A * A + be * A ** 4, 4)}$.

• En $x = ${B}$ : $H = \dfrac{x'^2}{2}${UB ? ` ${plus(UB, 4, '')}` : ''}$.

Donc $\dfrac{x'^2}{2} = ${ff(n, 4)}$ et $x'^2 = ${ff(n, 2)}$.

Entre ces deux positions, le calcul de $x'^2$ par la même formule donne une valeur strictement positive : le point avance sans s'arrêter et passe bien par $x = ${B}$.`
    });
  };

  const moyennes = () => {
    let a, b, c, d, e; do { e = rnd(1, 5); a = e + rnd(1, 12); b = rnd(1, 6); c = rnd(1, 12); d = rnd(1, 6); } while (a > 15);
    const x = (n) => dec(n / 10), [n1, n2, l1, l2] = pick([['pucerons', 'coccinelles', 'un insecticide', 'détruit'], ['sardines', 'requins', 'la pêche', 'prélève'], ['lapins', 'renards', 'une maladie', 'emporte']]);
    const k = (n) => (n === 10 ? '' : x(n));
    return exo({
      title: 'Moyennes d\'un système proies et prédateurs perturbé', skill: 'Utiliser les moyennes sur une période d\'un système de Lotka-Volterra',
      statement: r`Des ${n1} ($x$) et des ${n2} ($y$), en milliers, vérifient $x' = x(${x(a)} - ${k(b)}y)$ et $y' = y(-${x(c)} + ${k(d)}x)$.

À partir d'une certaine date, ${l1} ${l2} en plus, par unité de temps, une proportion $${x(e)}$ de chaque espèce : on ajoute $-${x(e)}x$ à $x'$ et $-${x(e)}y$ à $y'$.

**Donner le couple (moyenne de $x$ ; moyenne de $y$) sur une période du nouveau système.**

*Entiers, décimaux ou fractions irréductibles.*`,
      answer: rep([qa(c + e, d), qa(a - e, b)]), placeholder: 'Ex. : (5/2 ; 4)',
      hint1: r`Regroupe les termes : le nouveau système a la même forme que l'ancien. Quels sont ses coefficients ?`,
      hint2: r`Pour $x' = x(a - by)$, $y' = y(-c + dx)$, divise la seconde équation par $y$ et intègre sur une période : la moyenne de $x$ est $\dfrac{c}{d}$.`,
      solution: r`Le nouveau système est $x' = x(${x(a - e)} - ${k(b)}y)$, $y' = y(-${x(c + e)} + ${k(d)}x)$. Il est de la même forme, avec $a = ${x(a - e)}$, $b = ${x(b)}$, $c = ${x(c + e)}$ et $d = ${x(d)}$.

Sur une période, $\ln y$ reprend la même valeur, donc $\dfrac{y'}{y} = -c + dx$ a une moyenne nulle : la moyenne de $x$ est $\dfrac{c}{d} = ${ff(c + e, d)}$. De même, avec $\dfrac{x'}{x}$, la moyenne de $y$ est $\dfrac{a}{b} = ${ff(a - e, b)}$.

**Interprétation.** Avant la perturbation, ces moyennes étaient $${ff(c, d)}$ et $${ff(a, b)}$. Détruire les deux espèces dans la même proportion **augmente** le nombre moyen de proies et diminue celui des prédateurs.`
    });
  };

  const tourPendule = () => {
    const k = rnd(1, 12), [ang, n, cs] = pick([['0', 4, '1'], [r`\dfrac{\pi}{3}`, 3, r`\dfrac{1}{2}`], [r`\dfrac{\pi}{2}`, 2, '0'], [r`\dfrac{2\pi}{3}`, 1, r`-\dfrac{1}{2}`]]);
    return exo({
      title: 'Vitesse nécessaire pour un tour de pendule', skill: 'Lire une intégrale première comme un bilan d\'énergie',
      statement: r`Un pendule sans frottement vérifie $x'' = ${lin([-k], [r`\sin(x)`])}$, où $x$ est l'angle avec la verticale basse. On le lance depuis l'angle $x(0) = ${ang}$ avec la vitesse $x'(0) = v > 0$.

**Quel nombre $v^2$ doit-il dépasser pour que le pendule fasse des tours complets ?**`,
      answer: String(n * k), placeholder: 'Un entier',
      hint1: r`$H = \dfrac{x'^2}{2} - ${k === 1 ? '' : k}\cos(x)$ est constante. En quelle position la vitesse est-elle la plus faible ?`,
      hint2: r`Le pendule doit passer par la position haute $x = \pi$ avec une vitesse non nulle : $H$ doit dépasser la valeur qu'elle prend au repos en $\pi$.`,
      solution: r`On multiplie l'équation par $x'$ : $H = \dfrac{x'^2}{2} - ${k === 1 ? '' : k}\cos(x)$ est constante le long du mouvement.

• Au repos dans la position haute $x = \pi$ : $H = ${k}$.

• Au départ : $${n === 4 ? r`\cos(0)` : r`\cos\left(${ang}\right)`} = ${cs}$, donc $H = \dfrac{v^2}{2}${n === 2 ? '' : ` ${n > 2 ? '-' : '+'} ${ff(k, n === 4 ? 1 : 2)}`}$.

Le pendule fait des tours complets si et seulement si $H > ${k}$, c'est-à-dire $v^2 > 2 \times ${ff(n * k, 2)} = ${n * k}$. Alors $x'^2 = 2H + ${2 * k}\cos(x)$ ne s'annule jamais.

Si $v^2 = ${n * k}$ exactement, le pendule s'approche de la position haute sans jamais l'atteindre.`
    });
  };

  const retrouver = () => {
    let u, v, l1, l2, M, D;
    do {
      u = [1, rnd(-2, 3)]; v = [rnd(1, 2), rnd(-3, 3)]; l1 = rnd(-4, 3, [0]); l2 = rnd(-4, 3, [0, l1]); D = u[0] * v[1] - u[1] * v[0];
      M = D ? [[(l1 * u[0] * v[1] - l2 * v[0] * u[1]) / D, (l2 - l1) * u[0] * v[0] / D], [(l1 - l2) * u[1] * v[1] / D, (l2 * u[0] * v[1] - l1 * v[0] * u[1]) / D]] : null;
    } while (!M || M.flat().some((x) => !Number.isInteger(x) || Math.abs(x) > 12) || !M[0][1] || !M[1][0]);
    M = M.map((l) => l.map((x) => x + 0));
    const col = (w) => mat(w.map((x) => [x])), ex = (l) => `e^{${lin([l], ['t'])}}`, n = nature(M).toLowerCase();
    return exo({
      title: 'Retrouver une matrice à partir de deux solutions', skill: 'Passer des solutions rectilignes à la matrice',
      statement: r`Le système $X' = AX$, où $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, a pour solutions
$$\begin{aligned}X_{1}(t) &= ${ex(l1)}${col(u)}, \\ X_2(t) &= ${ex(l2)}${col(v)}.\end{aligned}$$

**Donner le quadruplet $(a ; b ; c ; d)$.**`,
      answer: rep(M.flat()), placeholder: '(a ; b ; c ; d)',
      hint1: r`Écris $X_{1}' = AX_{1}$ à l'instant $t = 0$, puis fais de même pour $X_2$.`,
      hint2: r`Tu obtiens $A${col(u)} = ${col(u.map((x) => l1 * x + 0))}$ et $A${col(v)} = ${col(v.map((x) => l2 * x + 0))}$ : quatre équations pour quatre inconnues.`,
      solution: r`En $t = 0$, $X_{1}'(0) = AX_{1}(0)$ et $X_2'(0) = AX_2(0)$ donnent
$$\begin{aligned}A${col(u)} &= ${col(u.map((x) => l1 * x + 0))}, \\ A${col(v)} &= ${col(v.map((x) => l2 * x + 0))}.\end{aligned}$$

• Première ligne : $${lin(u, ['a', 'b'])} = ${l1 * u[0]}$ et $${lin(v, ['a', 'b'])} = ${l2 * v[0]}$, donc $a = ${M[0][0]}$ et $b = ${M[0][1]}$.

• Seconde ligne : $${lin(u, ['c', 'd'])} = ${l1 * u[1] + 0}$ et $${lin(v, ['c', 'd'])} = ${l2 * v[1] + 0}$, donc $c = ${M[1][0]}$ et $d = ${M[1][1]}$.

**Contrôle.** $\tau = ${tr(M)}$ est la somme des valeurs propres $${l1}$ et $${l2}$, et $\delta = ${det(M)}$ est leur produit. L'origine est ${n}.`
    });
  };

  const compter = () => {
    let a, b, c, d, e, f, I; const cas = rnd(1, 3);
    for (;;) {
      a = rnd(1, 8); b = rnd(1, 4); c = rnd(1, 4); d = rnd(1, 8); e = rnd(1, 4); f = rnd(1, 4);
      const D = b * f - c * e, s1 = d * b - e * a, s2 = a * f - c * d; // s1 : signe de y'/y en (a/b ; 0), s2 : signe de x'/x en (0 ; d/f)
      if (!D || !s1 || !s2) continue;
      I = [s2 / D, s1 / D]; if ((I[0] > 0 && I[1] > 0 ? (D > 0 ? 1 : 2) : 3) === cas) break;
    }
    const D = b * f - c * e, s1 = d * b - e * a, s2 = a * f - c * d, int = cas < 3, nb = 3 + (int ? 1 : 0), st = (s1 < 0) + (s2 < 0) + (cas === 1);
    return exo({
      title: 'Bilan des équilibres d\'une compétition', skill: 'Étudier tous les équilibres d\'un système non linéaire',
      statement: r`Deux espèces en compétition vérifient
$$\begin{cases} x' = x(${lin([a, -b, -c], ['', 'x', 'y'])}) \\ y' = y(${lin([d, -e, -f], ['', 'x', 'y'])}) \end{cases}$$

On ne garde que les équilibres tels que $x \ge 0$ et $y \ge 0$. **Donner le couple (nombre d'équilibres ; nombre d'équilibres asymptotiquement stables).**`,
      answer: rep([nb, st]), placeholder: '(équilibres ; stables)',
      hint1: r`Un produit n'est nul que si l'un de ses facteurs est nul : il y a quatre cas à examiner. Vérifie le signe des coordonnées.`,
      hint2: r`Sur un axe, la matrice jacobienne est triangulaire : ses valeurs propres sont sur la diagonale. À l'intérieur, calcule la trace et le déterminant.`,
      solution: r`**Équilibres.** On trouve $(0 ; 0)$, $\left(${ff(a, b)} ; 0\right)$, $\left(0 ; ${ff(d, f)}\right)$ et la solution de $${lin([b, c], ['x', 'y'])} = ${a}$, $${lin([e, f], ['x', 'y'])} = ${d}$, qui est $\left(${ff(s2, D)} ; ${ff(s1, D)}\right)$. ${int ? 'Ses coordonnées sont positives : on le garde.' : 'Une de ses coordonnées est négative : on ne le garde pas.'} Il y a $${nb}$ équilibres.

**Stabilité.**

• En $(0 ; 0)$, les valeurs propres sont $${a}$ et $${d}$ : instable.

• En $\left(${ff(a, b)} ; 0\right)$, elles sont $${-a}$ et $${d} - ${e === 1 ? '' : r`${e} \times `}${ff(a, b)} = ${ff(s1, b)}$ : ${s1 < 0 ? 'asymptotiquement stable' : 'instable'}.

• En $\left(0 ; ${ff(d, f)}\right)$, elles sont $${-d}$ et $${a} - ${c === 1 ? '' : r`${c} \times `}${ff(d, f)} = ${ff(s2, f)}$ : ${s2 < 0 ? 'asymptotiquement stable' : 'instable'}.
${int ? r`
• À l'intérieur, la matrice jacobienne est $\begin{pmatrix} ${lin([-b], ['x'])} & ${lin([-c], ['x'])} \\ ${lin([-e], ['y'])} & ${lin([-f], ['y'])} \end{pmatrix}$. Sa trace est négative et son déterminant est $${D === 1 ? '' : D === -1 ? '-' : D}xy ${D > 0 ? '> 0' : '< 0'}$ : ${D > 0 ? 'asymptotiquement stable' : 'instable'}.
` : ''}
La réponse est $(${nb} ; ${st})$. ${cas === 1 ? 'Les deux espèces peuvent coexister durablement.' : cas === 2 ? 'L\'une des deux espèces finit en général par éliminer l\'autre, et le vainqueur dépend des effectifs de départ.' : 'La même espèce l\'emporte, quels que soient les effectifs de départ strictement positifs.'}`
    });
  };

  const periode = () => {
    const forme = rnd(1, 4); let eq, lieu, w, sol;
    if (forme === 1) {
      const [a, c] = pick([[1, 4], [4, 1], [2, 2], [1, 9], [9, 1], [2, 8], [8, 2], [3, 3], [4, 4], [1, 1], [3, 12], [2, 18], [5, 5], [4, 9]]), b = rnd(1, 5), d = rnd(1, 5); w = Math.round(Math.sqrt(a * c));
      eq = `le système ${sys(`x(${lin([a, -b], ['', 'y'])})`, `y(${lin([-c, d], ['', 'x'])})`)}`; lieu = r`l'équilibre $\left(${ff(c, d)} ; ${ff(a, b)}\right)$`;
      sol = r`En ce point, la matrice jacobienne est $\begin{pmatrix} 0 & ${ff(-b * c, d)} \\ ${ff(d * a, b)} & 0 \end{pmatrix}$. Sa trace est nulle et son déterminant est $${a * c}$ : les valeurs propres sont $\pm ${w === 1 ? '' : w}i$.`;
    } else {
      w = rnd(1, 6); const k = w * w;
      if (forme === 2) { eq = r`l'équation $x'' = ${lin([-k], [r`\sin(x)`])}$`; lieu = r`l'équilibre $x = 0$`; sol = r`Près de $0$, $\sin(x) \approx x$ : l'écart $u$ vérifie $u'' = ${lin([-k], ['u'])}$.`; }
      if (forme === 3) { const [al, be, e] = pick([[2, 2, 1], [8, 8, 1], [8, 2, 2], [18, 18, 1], [18, 2, 3], [32, 32, 1], [32, 8, 2], [32, 2, 4], [2, 8, 0.5], [50, 2, 5]]); w = Math.round(Math.sqrt(2 * al)); eq = r`l'équation $x'' = ${lin([al, -be], ['x', 'x^3'])}$`; lieu = r`l'équilibre $x = ${dec(e)}$`; sol = r`La dérivée du second membre est $${lin([al, -3 * be], ['', 'x^2'])}$. Elle vaut $${-2 * al}$ en $${dec(e)}$ : l'écart $u = x - ${dec(e)}$ vérifie, au premier ordre, $u'' = ${lin([-2 * al], ['u'])}$.`; }
      if (forme === 4) { const b = pick([1, 2, 3, 4, 6].filter((q) => k % q === 0)), a = k / b; eq = r`l'équation $x'' = ${lin([a, -a], ['', b === 1 ? 'e^x' : `e^{${b}x}`])}$`; lieu = r`l'équilibre $x = 0$`; sol = r`La dérivée du second membre est $${lin([-k], [b === 1 ? 'e^x' : `e^{${b}x}`])}$. Elle vaut $${-k}$ en $0$ : l'écart $u$ vérifie, au premier ordre, $u'' = ${lin([-k], ['u'])}$.`; }
    }
    const g = w % 2 ? [2, w] : [1, w / 2], ans = `${g[0] === 1 ? '' : g[0]}π${g[1] === 1 ? '' : `/${g[1]}`}`, tex = g[1] === 1 ? `${g[0] === 1 ? '' : g[0]}\\pi` : r`\dfrac{${g[0] === 1 ? '' : g[0]}\pi}{${g[1]}}`;
    return exo({
      title: 'Période des petites oscillations', skill: 'Obtenir une période par linéarisation',
      statement: r`On considère ${eq}. Autour de ${lieu}, les orbites voisines sont fermées. Quand leur amplitude tend vers $0$, leur période tend vers celle du système linéarisé.

**Quelle est cette période limite ?**

*Écrire la valeur exacte avec π, par exemple 3π/4.*`,
      answer: ans, placeholder: 'Ex. : 3π/4',
      hint1: r`Linéarise autour de l'équilibre : ${forme === 1 ? 'calcule la matrice jacobienne en ce point.' : r`remplace le second membre par sa dérivée à l'équilibre, multipliée par l'écart.`}`,
      hint2: forme === 1 ? r`Si les valeurs propres sont $\pm i\omega$, la période est $\dfrac{2\pi}{\omega}$. Le carré $\omega^2$ est le déterminant.` : r`L'écart $u$ vérifie une équation $u'' = -\omega^2u$, de période $\dfrac{2\pi}{\omega}$.`,
      solution: r`${sol}

Donc $\omega = ${w}$, et la période limite est ${w === 1 ? r`$2\pi$` : r`$\dfrac{2\pi}{${w}}${w % 2 ? '' : ` = ${tex}`}$`}.

Pour une amplitude plus grande, la période change : la linéarisation ne donne que la limite.`
    });
  };

  const juger4 = () => juger({
    titre: 'Intégrales premières et orbites : juger des affirmations', competence: 'Interpréter une intégrale première et un portrait de phase',
    sujet: r`Les seconds membres sont de classe C¹. On étudie des systèmes autonomes du plan et la méthode d'Euler.`,
    indice: r`Reviens au pendule sans frottement, au système de Lotka-Volterra, au système $x' = y$, $y' = -x$ et à son calcul par la méthode d'Euler.`,
    vrai: [
      propo(r`Si $x'' = -U'(x)$, la quantité $\frac{x'^2}{2} + U(x)$ est constante le long de chaque solution.`, 1, r`Sa dérivée est $x'x'' + U'(x)x' = 0$.`),
      propo(r`Pour $x' = x(a - by)$, $y' = y(-c + dx)$ avec $a, b, c, d > 0$, la moyenne de $x$ sur une période ne dépend pas du point de départ dans le quart de plan $x > 0$, $y > 0$.`, 1, r`Elle vaut toujours $\frac{c}{d}$ : on le voit en intégrant $\frac{y'}{y}$ sur une période.`),
      propo(r`Une solution non constante d'une équation scalaire $x' = f(x)$ n'est jamais périodique.`, 1, r`Elle est strictement monotone.`),
      propo(r`Pour $x' = y$, $y' = -x$, la méthode d'Euler de pas $h$ donne des points qui s'éloignent de l'origine.`, 1, r`À chaque pas, la distance à l'origine est multipliée par $\sqrt{1 + h^2} > 1$, alors que les orbites exactes sont des cercles.`),
      propo(r`La période des oscillations d'un pendule sans frottement augmente avec leur amplitude.`, 1, r`Pour $x'' = -\omega^2\sin x$ et l'amplitude $A$, l'énergie donne $T = \frac{4}{\omega}\int_0^{\pi/2} \frac{d\varphi}{\sqrt{1 - k^2\sin^2\varphi}}$ avec $k = \sin\frac{A}{2}$ : plus $A$ est grande, plus $T$ est grande. Elle tend vers $+\infty$ quand $A$ tend vers $\pi$.`),
      propo(r`Si une fonction continue $H : \mathbb{R}^2 \to \mathbb{R}$ garde une valeur constante le long de chaque solution, et si toutes les solutions tendent vers un même équilibre en $+\infty$, alors $H$ est constante.`, 1, r`Le long d'une solution, $H$ garde sa valeur. Par continuité, c'est la valeur de $H$ à l'équilibre : elle est donc la même partout. Un tel système n'a pas d'intégrale première.`)
    ],
    faux: [
      propo(r`Un équilibre entouré d'orbites fermées est asymptotiquement stable.`, 0, r`Il est stable, mais les solutions tournent autour de lui sans s'en approcher.`),
      propo(r`Quand on divise le pas par $2$, l'erreur de la méthode d'Euler est en général divisée par $4$.`, 0, r`La méthode d'Euler est d'ordre $1$ : l'erreur est à peu près divisée par $2$.`),
      propo(r`Un pendule sans frottement, lancé avec exactement l'énergie de la position haute, atteint cette position en un temps fini.`, 0, r`La position haute est un équilibre. Par unicité, on s'en approche sans jamais l'atteindre.`),
      propo(r`Deux orbites distinctes d'un système autonome peuvent se croiser si elles passent au même point à des instants différents.`, 0, r`Pour un système autonome, une solution décalée dans le temps est encore une solution. Par unicité, les deux orbites seraient confondues.`),
      propo(r`Une solution d'un système plan qui reste bornée pour $t \ge 0$ tend vers un équilibre.`, 0, r`Pour $x' = y$, $y' = -x$, les solutions non nulles tournent sur des cercles.`),
      propo(r`Dans le modèle $x' = x(a - by)$, $y' = y(-c + dx)$, prélever une même faible proportion des deux espèces diminue le nombre moyen de proies.`, 0, r`$c$ augmente et $a$ diminue : la moyenne des proies, $\frac{c}{d}$, augmente, et celle des prédateurs, $\frac{a}{b}$, diminue.`)
    ]
  });

  const ordre4 = () => pick([
    () => preuve('théorème de stabilité de Liapounov', r`L'origine est un équilibre. $V$ est continue sur un voisinage de l'origine, nulle en $0$ et strictement positive ailleurs. Elle décroît le long des solutions tant qu'elles restent dans ce voisinage. On veut montrer que l'origine est stable.`, [
      r`Soit $\varepsilon > 0$ assez petit. Sur la sphère de rayon $\varepsilon$, qui est compacte, $V$ a un minimum $\mu > 0$.`,
      r`Comme $V$ est continue et $V(0) = 0$, il existe $\alpha \in {]0 ; \varepsilon[}$ tel que $V < \mu$ sur la boule de rayon $\alpha$.`,
      r`Une solution partie de cette petite boule vérifie $V(X(t)) \le V(X(0)) < \mu$ tant qu'elle reste à distance au plus $\varepsilon$ de l'origine, car $V$ décroît le long des solutions.`,
      r`Elle ne peut donc jamais toucher la sphère de rayon $\varepsilon$, où $V \ge \mu$.`,
      r`Elle reste ainsi dans la boule de rayon $\varepsilon$. Elle est donc définie pour tout $t \ge 0$, et l'origine est stable.`
    ], r`La sphère joue le rôle d'un rebord : une solution partie avec trop peu d'énergie ne peut pas le franchir.`),
    () => preuve('moyenne des proies sur une période', r`Soit $(x, y)$ une solution de période $T$ du système $x' = x(a - by)$, $y' = y(-c + dx)$, avec $x > 0$ et $y > 0$. On veut montrer que la moyenne de $x$ sur une période est $\dfrac{c}{d}$.`, [
      r`Comme $y > 0$, on peut diviser la seconde équation par $y$ : $\dfrac{y'}{y} = -c + dx$.`,
      r`On intègre cette égalité entre $0$ et $T$ : $\ln y(T) - \ln y(0) = -cT + d\displaystyle\int_0^T x(t)\,dt$.`,
      r`Le membre de gauche est nul, car $y$ est $T$-périodique.`,
      r`Il reste $d\displaystyle\int_0^T x(t)\,dt = cT$, et on divise par $dT$.`
    ], r`On obtient une moyenne exacte sans connaître la solution, ni même sa période.`),
    () => preuve('unicité par le lemme de Gronwall', r`La fonction $f$ est continue et $k$-lipschitzienne par rapport à $x$. Soit $x$ et $y$ deux solutions de $x' = f(t, x)$ sur $[0 ; T]$, avec $x(0) = y(0)$. On veut montrer que $x = y$.`, [
      r`On soustrait les équations intégrales de $x$ et de $y$ : $x(t) - y(t) = \displaystyle\int_0^t \big(f(s, x(s)) - f(s, y(s))\big)\,ds$.`,
      r`On majore cette intégrale, car $f$ est $k$-lipschitzienne : $\|x(t) - y(t)\| \le k\displaystyle\int_0^t \|x(s) - y(s)\|\,ds$.`,
      r`La fonction $u = \|x - y\|$ vérifie donc les hypothèses du lemme de Gronwall avec $c = 0$.`,
      r`Ce lemme donne $u(t) \le 0 \times e^{kt} = 0$.`,
      r`Comme une norme est positive, $u = 0$ : les deux solutions sont égales.`
    ], r`Avec un écart initial $c$ non nul, le même calcul donne la dépendance au point de départ : $u(t) \le c\,e^{kt}$.`),
    () => preuve('un système dont l\'énergie décroît n\'a pas d\'orbite fermée', r`Le système $X' = F(X)$ a une fonction $V$ de classe C¹ telle que $\dot{V}(X) < 0$ en tout point $X$ qui n'est pas un équilibre. On veut montrer qu'il n'a pas de solution périodique non constante.`, [
      r`On suppose qu'il existe une solution $X$ non constante, de période $T > 0$.`,
      r`Par unicité, cette solution ne passe par aucun équilibre.`,
      r`Donc $\dot{V}(X(t)) < 0$ à tout instant, et $t \mapsto V(X(t))$ est strictement décroissante.`,
      r`On en déduit $V(X(T)) < V(X(0))$.`,
      r`Or $X(T) = X(0)$ : cette inégalité stricte est une contradiction.`
    ], r`Un cycle ramènerait au même niveau, ce qu'une quantité strictement décroissante interdit.`)
  ])();

  Object.assign(window.MathsGenerators, {
    'complement_L3-EDQ'(tier) {
      return tire(tier, {
        1: [picard, deuxEquilibres, vitesseRetour, triplet, lignePhase, juger1, ordre1],
        2: [explosion, natureOrigine, portrait, gronwall, coexistence, euler, juger2, ordre2],
        3: [parametre, linearise, liapounov, encadrer, nombreEquilibres, erreur3, juger3, ordre3],
        4: [energie, moyennes, tourPendule, retrouver, compter, periode, juger4, ordre4]
      });
    }
  });
})();

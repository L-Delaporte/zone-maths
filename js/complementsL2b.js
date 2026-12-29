/**
 * Exercices générés supplémentaires de L2, analyse et probabilités : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice ; generateForChapter (js/generatorsCore.js) en tire une
 * grande partie des questions (COMPLEMENT_RATE_SUP). L'algèbre et la géométrie de L2 sont dans js/complementsL2.js.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l2b.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  /** Terme ajouté devant une lettre : « + 3 », « - » pour -1 */
  const pmc = (n) => (n < 0 ? '- ' : '+ ') + (Math.abs(n) === 1 ? '' : Math.abs(n));
  /** Somme de termes avec des lettres : lin([2, -1, 0], ['x', 'y', 'z']) donne « 2x - y » */
  const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
  /** Coefficient devant une lettre ou une fonction : « », « - », « 3 » */
  const co = (k) => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
  // Fractions exactes [numérateur, dénominateur]
  const sim = (n, d = 1) => G.simplifyFraction(n, d);
  const plus = (a, b) => sim(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const fois = (a, b) => sim(a[0] * b[0], a[1] * b[1]);
  const moins = (a, b) => plus(a, [-b[0], b[1]]);
  const divi = (a, b) => sim(a[0] * b[1], a[1] * b[0]);
  const val = (a) => a[0] / a[1];
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  /** Fraction [n, d] en LaTeX, puis en réponse saisie */
  const fq = (a) => ff(a[0], a[1]);
  const rq = (a) => qa(a[0], a[1]);
  /** Terme fractionnaire ajouté dans une somme : « + 3/4 » */
  const pf = (a) => (a[0] < 0 ? `- ${ff(-a[0], a[1])}` : `+ ${fq(a)}`);
  /** Fraction entre parenthèses si elle est négative */
  const parf = (a) => (a[0] < 0 ? r`\left(${fq(a)}\right)` : fq(a));
  /** Coefficient fractionnaire devant une lettre */
  const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
  const vec = (l) => `(${l.join(', ')})`;
  /** Réponse attendue d'un n-uplet */
  const rep = (l) => `(${l.join(';')})`;
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const col = (v) => mat(v.map((x) => [x]));
  /** Puissance d'une lettre : « », « t », « t^3 » */
  const pui = (x, n) => (n === 0 ? '' : n === 1 ? x : n < 10 ? `${x}^${n}` : `${x}^{${n}}`);
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Borne 1 en haut d'une intégrale, d'une somme ou d'un crochet, et classe C^1 : une espace fine évite de la lire comme un exposant */
  const BORNE = /(\\(?:i?int|sum)_(?:\{(?:[^{}]|\{[^{}]*\})*\}|[^\\{}]|\\[a-z]+)|\\right\]_(?:\{[^{}]*\}|[^\\{}])|\\big\]_(?:\{[^{}]*\}|[^\\{}])|\\mathcal\{C\})\^(?:1(?!\d)|\{1\})/g;
  const aere = (x) => x.replace(BORNE, (m, a) => a + '^{\\,1}');
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => {
    if (!familles[tier]) return null;
    const q = pick(familles[tier])();
    ['statement', 'solution', 'hint1', 'hint2'].forEach((k) => { if (q[k]) q[k] = aere(q[k]); });
    if (q.options) { q.options = q.options.map(aere); if (q.type === 'mcq') q.answer = aere(q.answer); }
    return q;
  };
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
  /** Hypothèse manquante : { s: ce qu'on sait, c: ce qu'on veut conclure, h: [bonne hypothèse, trois autres], f: [ce qui ne va pas dans chacune des trois autres], p: raison et contre-exemple } */
  const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
      options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
  const aire = (pts, c = BLUE) => `<polygon points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
  const trace = (pts, c = BLUE, w = 2.4, d = '') => `<polyline points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  /** Quadrillage d'unité u (uy en hauteur) avec les axes gradués : renvoie { X, Y, w, h, body } */
  const plan = (xmin, xmax, ymin, ymax, u, uy = u) => {
    const gx = 26, gy = 16, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * uy;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.35 : 1.6 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.35 : 1.6 });
    for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 13, x, { s: 11, w: 500 });
    for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 6, Y(y) + 4, y, { s: 11, w: 500, a: 'end' });
    return { X, Y, w: gx + 14 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * uy, body };
  };

  // ===================================================================== L2-SER : séries numériques
  const serPartielles = () => {
    const a = rnd(1, 6), c = rnd(1, 4), b = rnd(-5, 9, [a * c]), k = rnd(2, 6), D = a * c - b, u = sim(D, (k + c) * (k + c - 1));
    const Sk = sim(a * k + b, k + c), S1 = sim(a * (k - 1) + b, k - 1 + c);
    return exo({
      title: 'Retrouver un terme et la somme avec les sommes partielles', skill: 'Passer des sommes partielles au terme général et à la somme',
      statement: r`Les sommes partielles d'une série $\sum_{n \ge 0} u_n$ sont, pour tout $n \in \mathbb{N}$ :
$$S_n = \frac{${lin([a, b], ['n', ''])}}{n + ${c}}.$$

**Donner le terme $u_{${k}}$ et la somme $S$ de la série.**

*Écrire le couple $(u_{${k}} ; S)$, avec des entiers ou des fractions irréductibles.*`,
      answer: rep([rq(u), a]), placeholder: 'Ex. : (1/20 ; 3)',
      hint1: r`$S_{${k}}$ contient un terme de plus que $S_{${k - 1}}$ : lequel ?`, hint2: r`Pour $n \ge 1$, $u_n = S_n - S_{n-1}$. La somme de la série est la limite de $(S_n)$.`,
      solution: r`**Le terme.** $u_{${k}} = S_{${k}} - S_{${k - 1}} = ${fq(Sk)} - ${parf(S1)} = ${fq(u)}$.

**La somme.** Par définition, $S = \lim S_n$. En divisant le numérateur et le dénominateur par $n$, on trouve $S = ${a}$.

Attention : c'est $(S_n)$ qui tend vers $${a}$. Le terme général $u_n$ tend vers $0$, comme pour toute série convergente.`
    });
  };

  const serResteGeo = () => {
    const q = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [1, 4], [-1, 4], [3, 4], [1, 5], [-2, 3]]), A = rnd(1, 6), N = rnd(1, 3);
    let u = [A, 1]; for (let i = 0; i <= N; i++) u = fois(u, q);
    const R = divi(u, moins([1, 1], q)), t = r`${A > 1 ? r`${A} \times ` : ''}\left(${fq(q)}\right)^n`;
    return exo({
      title: 'Reste d\'une série géométrique', skill: 'Calculer l\'erreur commise en s\'arrêtant à une somme partielle',
      statement: r`Soit $S = \sum_{n=0}^{+\infty} ${t}$. On remplace $S$ par la somme partielle $S_{${N}} = \sum_{n=0}^{${N}} ${t}$.

**Calculer le reste $R_{${N}} = S - S_{${N}}$.**

*Écrire un entier ou une fraction irréductible.*`,
      answer: rq(R), placeholder: 'Ex. : 3/8',
      hint1: r`Écris $R_{${N}}$ comme une somme : quel est son premier terme ?`, hint2: r`Une série géométrique de premier terme $a$ et de raison $q$, avec $|q| < 1$, a pour somme $\frac{a}{1 - q}$.`,
      solution: r`Le reste commence au premier terme négligé, celui d'indice $${N + 1}$ :
$$R_{${N}} = \sum_{n=${N + 1}}^{+\infty} ${t}.$$

C'est une série géométrique de raison $q = ${fq(q)}$ (elle converge car $|q| < 1$) et de premier terme $${fq(u)}$. Donc
$$R_{${N}} = \frac{\text{premier terme}}{1 - q} = ${fq(u)} \times ${fq(divi([1, 1], moins([1, 1], q)))} = ${fq(R)}.$$`
    });
  };

  const serLambda = () => {
    const a = rnd(-5, 7, [0]), c = rnd(2, 6), b = rnd(-6, 8, [0]), d = rnd(1, 7), l = sim(a, c);
    if (b * c === a * d) return serLambda();
    return exo({
      title: 'Condition nécessaire de convergence : trouver la constante', skill: 'Utiliser la condition nécessaire $u_n \\to 0$',
      statement: r`Pour $n \in \mathbb{N}$, on pose $u_n = \frac{${lin([a, b], ['n^2', ''])}}{${lin([c, d], ['n^2', ''])}} - \lambda$, où $\lambda$ est un réel.

**Pour quelle valeur de $\lambda$ la série $\sum u_n$ converge-t-elle ?**`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: 'Quelle est la limite du terme général ? Que doit-elle valoir si la série converge ?', hint2: r`Si $\sum u_n$ converge, alors $u_n \to 0$. Pour un quotient de polynômes, la limite se lit sur les termes de plus haut degré.`,
      solution: r`**Condition nécessaire.** Le quotient tend vers $${fq(l)}$, donc $u_n \to ${fq(l)} - \lambda$. Si la série converge, cette limite est nulle : $\lambda = ${fq(l)}$.

**Vérification.** Cette condition ne suffit pas en général : il faut encore étudier la série. Pour $\lambda = ${fq(l)}$, on réduit au même dénominateur :
$$u_n = \frac{${lin([a, b], ['n^2', ''])}}{${lin([c, d], ['n^2', ''])}} ${pf([-l[0], l[1]])} = \frac{K}{${lin([c, d], ['n^2', ''])}}, \quad K = ${fq(moins([b, 1], sim(a * d, c)))}.$$
Donc $u_n = O\left(\frac{1}{n^2}\right)$ et la série converge.`
    });
  };

  const serGraphique = () => {
    let S;
    do { S = [rnd(-1, 3)]; for (let i = 1; i < 6; i++) S.push(S[i - 1] + rnd(-3, 3, [0])); } while (Math.min(...S) < -2 || Math.max(...S) > 6);
    const k = rnd(2, 5), P = plan(0, 5, Math.min(0, ...S) - 1, Math.max(...S) + 1, 46, 26);
    const fig = svg(P.w, P.h, `Nuage de points. En abscisse, l'entier n ; en ordonnée, la somme partielle d'indice n. Points : ${S.map((s, n) => vec([n, s])).join(', ')}.`,
      P.body + trace(S.map((s, n) => [P.X(n), P.Y(s)]), SOFT, 1.2, '4 4') + S.map((s, n) => dot(P.X(n), P.Y(s), BLUE)).join('') + T(P.X(5) - 5, P.Y(0) - 7, 'n', { s: 13 }));
    return exo({
      title: 'Lire un terme sur le graphique des sommes partielles', skill: 'Distinguer le terme général et la somme partielle',
      statement: r`Le graphique donne les premières sommes partielles $S_n = u_0 + u_1 + \dots + u_n$ d'une série $\sum u_n$ : $n$ est en abscisse et $S_n$ en ordonnée.${fig}**Que valent $u_0$ et $u_{${k}}$ ?**

*Écrire le couple $(u_0 ; u_{${k}})$.*`,
      answer: rep([S[0], S[k] - S[k - 1]]), placeholder: 'Ex. : (2 ; -1)',
      hint1: 'L\'ordonnée d\'un point est une somme de termes, pas un terme. Quel point donne directement $u_0$ ?', hint2: r`$u_{${k}} = S_{${k}} - S_{${k - 1}}$ : c'est la différence de hauteur entre deux points voisins.`,
      solution: r`$S_0 = u_0$ : le premier point donne $u_0 = ${S[0]}$.

On lit $S_{${k - 1}} = ${S[k - 1]}$ et $S_{${k}} = ${S[k]}$. Donc $u_{${k}} = S_{${k}} - S_{${k - 1}} = ${S[k]} - ${par(S[k - 1])} = ${S[k] - S[k - 1]}$.

Quand le graphique ${S[k] > S[k - 1] ? 'monte, le terme ajouté est positif' : 'descend, le terme ajouté est négatif'}.`
    });
  };

  const serExp = () => {
    const x = pick([2, 3, -1, -2, 4, -3]), a = rnd(-4, 5, [0]), b = rnd(-6, 7, [0, -a * x]), k = a * x + b, X = par(x);
    return exo({
      title: 'Série exponentielle avec un facteur', skill: 'Ramener une somme à la série exponentielle',
      statement: r`La somme suivante est un multiple entier de $e^{${x}}$ :
$$\sum_{n=0}^{+\infty} \frac{(${lin([a, b], ['n', ''])}) \times ${X}^n}{n!} = k\,e^{${x}}.$$

**Que vaut l'entier $k$ ?**`,
      answer: String(k), placeholder: 'Un entier',
      hint1: 'Sépare la somme en deux : une partie avec le facteur $n$, une partie sans.', hint2: r`Pour $n \ge 1$, $\frac{n}{n!} = \frac{1}{(n-1)!}$. Décale ensuite l'indice.`,
      solution: r`Les deux séries convergent absolument (règle de d'Alembert), on peut donc séparer.

• $\sum_{n \ge 0} \frac{${X}^n}{n!} = e^{${x}}$.

• Dans $\sum_{n \ge 0} \frac{n \times ${X}^n}{n!}$, le terme $n = 0$ est nul. Pour $n \ge 1$, $\frac{n}{n!} = \frac{1}{(n - 1)!}$. Avec $m = n - 1$, la somme vaut $${x} \times \sum_{m \ge 0} \frac{${X}^m}{m!} = ${co(x)}e^{${x}}$.

Au total : $k = ${a} \times ${X} ${pm(b)} = ${k}$.`
    });
  };

  const serComplexe = () => {
    let u, v, m; do { u = rnd(-1, 2); v = pick([1, -1, 2, -2]); m = rnd(2, 5); } while (u * u + v * v >= m * m || G.gcd(G.gcd(u, v), m) > 1);
    const p = m - u, D = p * p + v * v, re = sim(m * p, D), im = sim(m * v, D), vi = `${co(Math.abs(v))}i`, s = v < 0 ? '-' : '+', o = v < 0 ? '+' : '-';
    return exo({
      title: 'Série géométrique complexe', skill: 'Calculer une somme géométrique de raison complexe',
      statement: r`Soit $z = \frac{${u ? `${u} ${s} ${vi}` : `${co(v)}i`}}{${m}}$. **Calculer $S = \sum_{n=0}^{+\infty} z^n$.**

*Écrire la partie réelle et la partie imaginaire de $S$ sous la forme $(\text{Re} ; \text{Im})$, avec des entiers ou des fractions irréductibles.*`,
      answer: rep([rq(re), rq(im)]), placeholder: 'Ex. : (4/5 ; 2/5)',
      hint1: 'Vérifie d\'abord que le module de la raison est strictement inférieur à $1$.', hint2: r`$S = \frac{1}{1 - z}$. Multiplie ensuite en haut et en bas par le conjugué du dénominateur.`,
      solution: r`**Convergence.** $|z| = \frac{\sqrt{${u * u + v * v}}}{${m}} < 1$ : la série géométrique converge, et $S = \frac{1}{1 - z}$.

**Calcul.** $1 - z = \frac{${p} ${o} ${vi}}{${m}}$, donc
$$S = \frac{${m}}{${p} ${o} ${vi}} = \frac{${m}(${p} ${s} ${vi})}{${p}^2 + ${Math.abs(v)}^2} = ${fq(re)} ${pf(im)}\,i.$$`
    });
  };

  const serExposant = () => {
    const s = pick([[1, 2, r`\sqrt{n}`], [3, 2, r`n\sqrt{n}`], [1, 1, 'n'], [2, 1, 'n^2'], [5, 2, r`n^2\sqrt{n}`], [3, 1, 'n^3']]), a = rnd(1, 5), b = rnd(1, 9), c = rnd(1, 4), d = rnd(1, 9);
    const k = Math.floor(s[0] / s[1] + 1) + 1, e = (j) => fq(sim(j * s[1] - s[0], s[1]));
    return exo({
      title: 'Plus petit exposant entier qui fait converger', skill: 'Comparer une série positive à une série de Riemann',
      statement: r`Pour quelles valeurs de l'entier $k \ge 1$ la série de terme général $u_n = \frac{${co(a)}${s[2]} + ${b}}{${co(c)}n^k + ${d}}$ converge-t-elle ?

**Donner la plus petite.**`,
      answer: String(k), placeholder: 'Un entier',
      hint1: 'Les termes sont positifs : cherche un équivalent simple de $u_n$.', hint2: r`Une série de Riemann $\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.`,
      solution: r`Quand $n \to +\infty$, $u_n \sim ${ff(a, c)} \times \frac{${s[2]}}{n^k} = ${ff(a, c)} \times \frac{1}{n^\alpha}$, avec $\alpha = k - ${ff(s[0], s[1])}$.

Les termes sont positifs : la série est de même nature que $\sum \frac{1}{n^\alpha}$. Elle converge si et seulement si $\alpha > 1$, c'est-à-dire $k > ${ff(s[0] + s[1], s[1])}$.

Le plus petit entier qui convient est $k = ${k}$ : alors $\alpha = ${e(k)} > 1$. Pour $k = ${k - 1}$, $\alpha = ${e(k - 1)}$ et la série diverge.`
    });
  };

  const serDalembert = () => {
    const a = rnd(2, 7), p = rnd(2, 5), k = rnd(1, 6), b = rnd(2, 5);
    const oui = melange([
      propo(r`$\sum \frac{${a}^n}{n!}$`, true, r`Le quotient vaut $\frac{${a}}{n + 1} \to 0 < 1$ : la série converge.`),
      propo(r`$\sum \frac{n^{${p}}}{${b}^n}$`, true, r`Le quotient vaut $\frac{1}{${b}}\left(\frac{n + 1}{n}\right)^{${p}} \to \frac{1}{${b}} < 1$ : la série converge.`),
      propo(r`$\sum \frac{n!}{${a}^n}$`, true, r`Le quotient vaut $\frac{n + 1}{${a}} \to +\infty$ : la série diverge.`),
      propo(r`$\sum \frac{${b}^n}{n^{${p}}}$`, true, r`Le quotient tend vers $${b} > 1$ : la série diverge.`),
      propo(r`$\sum \frac{n + ${k}}{${a}^n}$`, true, r`Le quotient tend vers $\frac{1}{${a}} < 1$ : la série converge.`)
    ]), non = melange([
      propo(r`$\sum \frac{1}{n^{${p}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. C'est une série de Riemann, d'exposant $${p} > 1$ : elle converge.`),
      propo(r`$\sum \frac{n + ${k}}{n^3 + ${a}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{n^2}$.`),
      propo(r`$\sum \frac{1}{\sqrt{n + ${k}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{\sqrt{n}}$.`),
      propo(r`$\sum \frac{\ln(n)}{n^{${p}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On compare à une série de Riemann.`),
      propo(r`$\sum \frac{1}{n(n + ${k})}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{n^2}$.`)
    ]), j = rnd(1, 3);
    return G._multiQuestion({
      titre: 'La règle de d\'Alembert suffit-elle ?', competence: 'Choisir un critère de convergence',
      sujet: 'Pour quelles séries la règle de d\'Alembert permet-elle de conclure, que la série converge ou qu\'elle diverge ?',
      propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
      indice: r`Cherche la limite du quotient $\frac{u_{n+1}}{u_n}$. Pour quelle valeur de cette limite la règle ne dit-elle rien ?`,
      indice2: 'La règle est adaptée aux puissances $a^n$ et aux factorielles. Avec des puissances de $n$ seules, le quotient tend vers $1$.'
    });
  };

  const serSemi = () => {
    const k = rnd(1, 6), a = rnd(2, 5), s1 = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), s2 = pick([[3, 2], [4, 3], [5, 3], [5, 4]]);
    const oui = melange([
      propo(r`$\sum \frac{(-1)^n}{n^{${ff(...s1)}}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{n^{${ff(...s1)}}}$ diverge, car $${ff(...s1)} \le 1$.`),
      propo(r`$\sum \frac{(-1)^n}{n + ${k}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{n + ${k}}$ diverge, car $\frac{1}{n + ${k}} \sim \frac{1}{n}$.`),
      propo(r`$\sum \frac{(-1)^n}{\ln(n)}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{\ln(n)}$ diverge, car $\frac{1}{\ln(n)} \ge \frac{1}{n}$.`),
      propo(r`$\sum \frac{(-1)^n}{\sqrt{n} + ${k}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{\sqrt{n} + ${k}}$ diverge, car son terme est équivalent à $\frac{1}{\sqrt{n}}$.`)
    ]), non = melange([
      propo(r`$\sum \frac{(-1)^n}{n^{${ff(...s2)}}}$`, false, r`Elle converge **absolument** : $\sum \frac{1}{n^{${ff(...s2)}}}$ converge, car $${ff(...s2)} > 1$.`),
      propo(r`$\sum \frac{(-1)^n\,n}{n + ${k}}$`, false, r`Elle **diverge** : le terme général ne tend pas vers $0$, sa valeur absolue tend vers $1$.`),
      propo(r`$\sum \frac{(-1)^n}{${a}^n}$`, false, r`Elle converge **absolument** : c'est une série géométrique de raison $-\frac{1}{${a}}$.`),
      propo(r`$\sum \frac{(-1)^n}{n^2 + ${k}}$`, false, r`Elle converge **absolument**, car $\frac{1}{n^2 + ${k}} \le \frac{1}{n^2}$.`)
    ]), j = rnd(1, 3);
    return G._multiQuestion({
      titre: 'Repérer les séries semi-convergentes', competence: 'Distinguer convergence absolue et semi-convergence',
      sujet: r`Voici quatre séries, étudiées à partir du rang $n = 2$. Lesquelles sont **semi-convergentes** ?`,
      propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
      indice: r`Commence par $\sum |u_n|$ : si cette série converge, la série n'est pas semi-convergente.`,
      indice2: 'Semi-convergente signifie : convergente, mais pas absolument convergente. Vérifie donc aussi que la série converge.'
    });
  };

  const serDL = () => {
    const c = rnd(1, 5), cn = r`\frac{${c}}{n}`, K = c * c;
    const [e, ord, eq] = pick([
      [r`1 - \cos\left(${cn}\right)`, [2, 1], r`\frac{${K}}{2n^2}`],
      [r`${cn} - \sin\left(${cn}\right)`, [3, 1], r`\frac{${c ** 3}}{6n^3}`],
      [r`${cn} - \ln\left(1 + ${cn}\right)`, [2, 1], r`\frac{${K}}{2n^2}`],
      [r`e^{${c}/n} - 1 - ${cn}`, [2, 1], r`\frac{${K}}{2n^2}`],
      [r`\sqrt{n + ${c}} - \sqrt{n}`, [1, 2], r`\frac{${c}}{2\sqrt{n}}`],
      [r`\sqrt{n^2 + ${c}} - n`, [1, 1], r`\frac{${c}}{2n}`],
      [r`e^{${c}/n} - 1`, [1, 1], cn],
      [r`1 - \cos\left(\frac{${c}}{\sqrt{n}}\right)`, [1, 1], r`\frac{${K}}{2n}`],
      [r`\ln\left(1 + \frac{${c}}{n^2}\right)`, [2, 1], r`\frac{${c}}{n^2}`]
    ]);
    const m = sim(ord[0] - ord[1], ord[1]);
    return exo({
      title: 'Exposant limite par un développement limité', skill: 'Trouver un équivalent, puis comparer à une série de Riemann',
      statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$, on pose $u_n = n^\alpha \left(${e}\right)$.

La série $\sum u_n$ converge si et seulement si $\alpha < m$. **Que vaut $m$ ?**`,
      answer: rq(m), placeholder: 'Entier ou fraction',
      hint1: r`Cherche un équivalent de la parenthèse quand $n \to +\infty$, avec un développement limité.`, hint2: r`La parenthèse est équivalente à $${eq}$. Rappel : $\sum \frac{1}{n^\beta}$ converge si et seulement si $\beta > 1$.`,
      solution: r`Par développement limité, la parenthèse est équivalente à $${eq}$. Elle est donc positive à partir d'un certain rang, et le critère d'équivalence s'applique.

$u_n$ est équivalent à une constante strictement positive fois $\frac{1}{n^{\beta}}$, avec $\beta = ${fq(ord)} - \alpha$.

La série converge si et seulement si $\beta > 1$, c'est-à-dire $\alpha < ${fq(ord)} - 1 = ${fq(m)}$.`
    });
  };

  const serEncadrer = () => {
    const p = rnd(2, 4), N = rnd(2, p === 2 ? 12 : p === 3 ? 9 : 5), A = [1, (p - 1) * (N + 1) ** (p - 1)], B = [1, (p - 1) * N ** (p - 1)];
    const den = (x) => (p === 2 ? `${x}` : `${p - 1} \\times ${x}^${p - 1}`), prim = p === 2 ? r`-\frac{1}{t}` : r`-\frac{1}{${p - 1}t^${p - 1}}`;
    return exo({
      title: 'Encadrer un reste par deux intégrales', skill: 'Encadrer le reste d\'une série de Riemann',
      statement: r`Soit $R = \sum_{k=${N + 1}}^{+\infty} \frac{1}{k^{${p}}}$. La fonction $t \mapsto \frac{1}{t^{${p}}}$ est décroissante, donc
$$\int_{${N + 1}}^{+\infty} \frac{dt}{t^{${p}}} \le R \le \int_{${N}}^{+\infty} \frac{dt}{t^{${p}}}.$$

**Calculer ces deux bornes, la plus petite d'abord.**

*Écrire un couple de fractions.*`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (1/8 ; 1/7)',
      hint1: r`Cherche une primitive de $t \mapsto t^{-${p}}$, puis sa limite en $+\infty$.`, hint2: r`Pour $a > 0$, $\int_{a}^{+\infty} \frac{dt}{t^{${p}}} = \frac{1}{${p === 2 ? 'a' : `${p - 1}\\,a^${p - 1}`}}$.`,
      solution: r`Une primitive de $\frac{1}{t^{${p}}}$ est $${prim}$, qui tend vers $0$ en $+\infty$. Donc
$$\int_{${N + 1}}^{+\infty} \frac{dt}{t^{${p}}} = ${p === 2 ? '' : r`\frac{1}{${den(N + 1)}} = `}${fq(A)}, \quad \int_{${N}}^{+\infty} \frac{dt}{t^{${p}}} = ${p === 2 ? '' : r`\frac{1}{${den(N)}} = `}${fq(B)}.$$

**D'où vient l'encadrement ?** Sur $[k ; k + 1]$, $\frac{1}{t^{${p}}} \le \frac{1}{k^{${p}}}$, et sur $[k - 1 ; k]$, $\frac{1}{k^{${p}}} \le \frac{1}{t^{${p}}}$. On intègre, puis on additionne pour $k \ge ${N + 1}$.

On obtient ainsi une valeur approchée du reste avec une erreur connue : l'écart entre les deux bornes est $${fq(moins(B, A))}$.`
    });
  };

  const serErreur = () => {
    const k = rnd(2, 9), H = Array(k).fill(0).reduce((s, _, i) => plus(s, [1, i + 1]), [0, 1]);
    const spec = pick([
      () => ({
        intro: r`Un étudiant étudie la série de terme général $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{${k}}{n}$, pour $n \ge 1$.`,
        lignes: [r`$\frac{${k}}{n}$ est négligeable devant $\frac{1}{\sqrt{n}}$, donc $u_n \sim \frac{(-1)^n}{\sqrt{n}}$.`, r`$\sum \frac{(-1)^n}{\sqrt{n}}$ converge, d'après le critère spécial des séries alternées.`, r`Les deux termes généraux sont équivalents, donc $\sum u_n$ converge aussi.`],
        fausse: 3, pourquoi: r`Le critère d'équivalence demande des termes de **signe constant**. Ici, $\frac{(-1)^n}{\sqrt{n}}$ change de signe.`,
        correction: r`$\sum \frac{(-1)^n}{\sqrt{n}}$ converge et $\sum \frac{${k}}{n}$ diverge. La somme d'une série convergente et d'une série divergente diverge : $\sum u_n$ **diverge**.`
      }),
      () => ({
        intro: r`Un étudiant étudie la série de terme général $u_n = \frac{1}{n + ${k}}$.`,
        lignes: [r`Pour tout $n$, $\frac{u_{n+1}}{u_n} = \frac{n + ${k}}{n + ${k + 1}}$.`, r`Ce quotient est strictement inférieur à $1$ pour tout $n$.`, r`D'après la règle de d'Alembert, la série converge.`],
        fausse: 3, pourquoi: r`La règle porte sur la **limite** du quotient, qui vaut ici $1$ : dans ce cas, elle ne dit rien.`,
        correction: r`$u_n \sim \frac{1}{n}$ avec des termes positifs, donc $\sum u_n$ **diverge** comme la série harmonique.`
      }),
      () => ({
        intro: r`Un étudiant calcule $S = \sum_{n=1}^{+\infty} \frac{${k}}{n(n + ${k})}$.`,
        lignes: [r`Pour $n \ge 1$, $\frac{${k}}{n(n + ${k})} = \frac{1}{n} - \frac{1}{n + ${k}}$.`, r`Donc $S = \sum_{n=1}^{+\infty} \frac{1}{n} - \sum_{n=1}^{+\infty} \frac{1}{n + ${k}}$.`, r`Après simplification, il reste $S = 1 + \dots + \frac{1}{${k}} = ${fq(H)}$.`],
        fausse: 2, pourquoi: r`On ne peut séparer que des séries **convergentes**. Ici, les deux séries divergent : la différence n'a pas de sens.`,
        correction: r`On travaille sur la somme partielle, qui est finie. Pour $N \ge ${k}$, $S_N = \left(1 + \dots + \frac{1}{${k}}\right) - \left(\frac{1}{N + 1} + \dots + \frac{1}{N + ${k}}\right)$. La seconde parenthèse tend vers $0$, donc $S = ${fq(H)}$. Le résultat était juste, mais pas le raisonnement.`
      }),
      () => ({
        intro: r`Un étudiant étudie la série de terme général $u_n = \frac{1}{${k}\sqrt{n}}$, pour $n \ge 1$.`,
        lignes: [r`Quand $n \to +\infty$, $u_n \to 0$.`, r`Le terme général tend vers $0$, donc la série $\sum u_n$ converge.`, r`Ses sommes partielles sont donc majorées.`],
        fausse: 2, pourquoi: r`La condition $u_n \to 0$ est **nécessaire**, mais elle ne suffit pas.`,
        correction: r`$\sum \frac{1}{\sqrt{n}}$ est une série de Riemann d'exposant $\frac{1}{2} \le 1$ : elle diverge. Multipliée par $\frac{1}{${k}}$, elle **diverge** encore.`
      }),
      () => ({
        intro: r`Un étudiant étudie la série $\sum (-1)^n a_n$, avec $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{${k}n}$, pour $n \ge 1$.`,
        lignes: [r`Pour $n \ge 1$, $a_n > 0$, et $a_n \to 0$.`, r`La suite $\left(\frac{1}{\sqrt{n}}\right)$ est décroissante, donc la suite $(a_n)$ est décroissante.`, r`Le critère spécial des séries alternées s'applique : la série converge.`],
        fausse: 2, pourquoi: r`Le terme $\frac{(-1)^n}{${k}n}$ change de signe : il rompt la décroissance pour $n$ grand. Il faut étudier $a_{n+1} - a_n$ avant d'appliquer le critère.`,
        correction: r`On sépare : $(-1)^n a_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{${k}n}$. La première série converge, la seconde diverge : la série étudiée **diverge**.`
      }),
      () => ({
        intro: r`Un étudiant étudie la série de terme général $u_n = \frac{(-1)^n}{n + ${k}}$.`,
        lignes: [r`$|u_n| = \frac{1}{n + ${k}} \to 0$, donc la série converge absolument.`, r`Une série absolument convergente est convergente.`, r`Donc $\sum u_n$ converge.`],
        fausse: 1, pourquoi: r`$\frac{1}{n + ${k}} \sim \frac{1}{n}$ : la série $\sum |u_n|$ diverge. Un terme général qui tend vers $0$ ne suffit pas.`,
        correction: r`La suite $\left(\frac{1}{n + ${k}}\right)$ décroît vers $0$ : d'après le critère spécial, $\sum u_n$ converge. Elle est **semi-convergente**. La conclusion de l'étudiant était juste, mais pas sa justification.`
      })
    ])();
    return G._errorQuestion(Object.assign({ sujet: 'nature d\'une série', competence: 'Vérifier les hypothèses d\'un critère', indice: 'Pour chaque théorème utilisé, récite ses hypothèses et vérifie-les une par une.', indice2: 'Une conclusion juste peut reposer sur un argument faux : c\'est l\'argument qu\'il faut contrôler.' }, spec), 'L2-SER', 3);
  };

  const serManque = () => manque([
    { s: r`$u_n \sim v_n$ et $\sum v_n$ converge.`, c: r`$\sum u_n$ converge.`, h: [r`$v_n$ garde un signe constant à partir d'un certain rang.`, r`$v_n \to 0$.`, r`La suite $(u_n)$ est bornée.`, r`$u_n \neq 0$ pour tout $n$.`],
      f: [
        r`C'est déjà vrai, puisque $\sum v_n$ converge : cela n'apporte rien.`,
        r`$v_n \to 0$ et $u_n \sim v_n$, donc $u_n \to 0$ : la suite est déjà bornée, cela n'apporte rien.`,
        r`Pour $n \ge 2$, $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ n'est jamais nul et $u_n \sim \frac{(-1)^n}{\sqrt{n}}$, mais $\sum u_n$ diverge.`
      ], p: r`Le critère d'équivalence compare des séries de signe constant.

Les autres hypothèses ne suffisent pas : pour $n \ge 2$, $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ les vérifient toutes. Pourtant, $\sum v_n$ converge et $\sum u_n$ diverge.` },
    { s: r`$a_n \ge 0$ pour tout $n$ et $a_n \to 0$.`, c: r`$\sum (-1)^n a_n$ converge.`, h: [r`La suite $(a_n)$ est décroissante.`, r`La suite $(a_n)$ est bornée.`, r`$a_n \sim \frac{1}{\sqrt{n}}$.`, r`$a_n \le \frac{2}{\sqrt{n}}$ pour tout $n \ge 1$.`],
      f: [
        r`Une suite qui tend vers $0$ est déjà bornée : cela n'apporte rien.`,
        r`Un équivalent ne donne pas les variations : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ a cet équivalent, et $\sum (-1)^na_n$ diverge.`,
        r`Une majoration ne donne pas les variations : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ la vérifie, et $\sum (-1)^na_n$ diverge.`
      ], p: r`C'est le critère spécial des séries alternées : décroissance et limite nulle.

Les autres hypothèses ne suffisent pas : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ les vérifie toutes, mais $\sum (-1)^n a_n = \sum \left(\frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}\right)$ diverge.` },
    { s: r`$u_n > 0$ et $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$.`, c: r`$\sum u_n$ converge.`, h: [r`Il existe $q < 1$ tel que $\frac{u_{n+1}}{u_n} \le q$ pour tout $n$.`, r`La suite $(u_n)$ est décroissante.`, r`$u_n \to 0$.`, r`$\frac{u_{n+1}}{u_n}$ a une limite finie.`],
      f: [
        r`C'est déjà vrai, puisque le quotient est inférieur à $1$ et $u_n > 0$ : cela n'apporte rien.`,
        r`C'est nécessaire, mais pas suffisant : $\frac{1}{n + 1}$ tend vers $0$ et sa série diverge.`,
        r`Cette limite peut être égale à $1$ : pour $u_n = \frac{1}{n + 1}$, le quotient tend vers $1$ et la série diverge.`
      ], p: r`Avec un tel $q$, on a $u_n \le u_0\,q^n$ : on compare à une série géométrique convergente.

Les autres hypothèses ne suffisent pas : $u_n = \frac{1}{n + 1}$ les vérifie toutes, et sa série diverge. Le quotient reste sous $1$, mais il s'en approche autant qu'on veut.` },
    { s: r`$f$ est continue et positive sur $[1 ; +\infty[$, et $\int_1^{+\infty} f(t)\, dt$ converge.`, c: r`$\sum f(n)$ converge.`, h: [r`$f$ est décroissante.`, r`$f$ est bornée.`, r`$f(n) \to 0$ quand l'entier $n$ tend vers $+\infty$.`, r`$f$ est de classe $\mathcal{C}^1$.`],
      f: [
        r`Une fonction bornée peut avoir des pics de plus en plus étroits autour des entiers : l'intégrale converge, et $\sum f(n)$ diverge.`,
        r`Avec $f(n) = \frac{1}{n}$ et des pics très étroits autour des entiers, $f(n) \to 0$, l'intégrale converge et $\sum f(n)$ diverge.`,
        r`Des pics étroits peuvent être lisses : la régularité de $f$ ne relie pas $f(n)$ à l'aire sous la courbe.`
      ], p: r`La comparaison série-intégrale demande une fonction **décroissante** : c'est ce qui permet d'encadrer $f(n)$ par deux intégrales.

Les autres hypothèses ne suffisent pas. On prend une fonction nulle, sauf un pic lisse autour de chaque entier $n$, de hauteur $\frac{1}{n}$ et de largeur $\frac{1}{2^n}$. Son intégrale converge, mais $\sum f(n) = \sum \frac{1}{n}$ diverge.` },
    { s: r`$\sum u_n$ et $\sum v_n$ sont deux séries réelles convergentes.`, c: r`$\sum u_n v_n$ converge.`, h: [r`$u_n \ge 0$ et $v_n \ge 0$ pour tout $n$.`, r`$u_n \to 0$ et $v_n \to 0$.`, r`$|u_n| \le 1$ et $|v_n| \le 1$ pour tout $n$.`, r`$u_n = v_n$ pour tout $n$.`],
      f: [
        r`C'est déjà vrai, puisque les deux séries convergent : cela n'apporte rien.`,
        r`Avec $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$, les termes sont bien entre $-1$ et $1$, mais $\sum u_nv_n = \sum \frac{1}{n}$.`,
        r`Avec $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$, $\sum u_n$ converge, mais $\sum u_n^2 = \sum \frac{1}{n}$ diverge.`
      ], p: r`Si les termes sont positifs, $v_n \le 1$ à partir d'un certain rang (car $v_n \to 0$), donc $0 \le u_n v_n \le u_n$ : on conclut par comparaison.

Les autres hypothèses ne suffisent pas : pour $n \ge 1$, $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$ les vérifient toutes, mais $\sum u_n v_n = \sum \frac{1}{n}$ diverge.` },
    { s: r`$\sum u_n$ est une série réelle convergente.`, c: r`On peut additionner ses termes dans n'importe quel ordre sans changer la somme.`, h: [r`$\sum |u_n|$ converge.`, r`La suite $(|u_n|)$ est décroissante.`, r`Les sommes partielles sont bornées.`, r`$u_n \to 0$.`],
      f: [
        r`$\sum \frac{(-1)^{n-1}}{n}$ a des termes décroissants en valeur absolue, et changer l'ordre peut pourtant changer sa somme.`,
        r`Les sommes partielles d'une série convergente sont toujours bornées : cela n'apporte rien.`,
        r`Le terme général d'une série convergente tend toujours vers $0$ : cela n'apporte rien.`
      ], p: r`La convergence absolue rend la famille $(u_n)$ sommable : l'ordre n'a plus d'importance.

Les autres hypothèses ne suffisent pas : la série $\sum \frac{(-1)^{n-1}}{n}$ les vérifie toutes, et on peut changer sa somme en changeant l'ordre de ses termes.` }
  ], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', r`Élimine les hypothèses déjà vraies. Pense ensuite aux contre-exemples habituels : $\frac{1}{n}$ et $\frac{(-1)^n}{\sqrt{n}}$.`);

  const SER_VRAI = [
    propo(r`Si $\sum u_n$ converge et si $\sum v_n$ diverge, alors $\sum (u_n + v_n)$ diverge.`, true, r`Sinon, $\sum v_n = \sum \big((u_n + v_n) - u_n\big)$ serait la différence de deux séries convergentes.`),
    propo(r`Si $\sum |u_n|$ converge, alors $\sum u_n^2$ converge.`, true, r`$u_n \to 0$, donc $|u_n| \le 1$ à partir d'un certain rang, et alors $u_n^2 \le |u_n|$.`),
    propo(r`Si $u_n \ge 0$ et si les sommes partielles sont majorées, alors $\sum u_n$ converge.`, true, r`La suite $(S_n)$ est croissante et majorée, donc elle converge.`),
    propo(r`Si $n^2 u_n \to 0$, alors $\sum u_n$ converge.`, true, r`Alors $|u_n| \le \frac{1}{n^2}$ à partir d'un certain rang : la série converge absolument.`),
    propo(r`Modifier les $1\,000$ premiers termes ne change pas la nature de $\sum u_n$.`, true, r`Les sommes partielles sont seulement décalées d'une constante. La somme change, pas la nature.`),
    propo(r`Si $u_n \ge 0$ et si $\sum u_n$ converge, alors $\sum \frac{u_n}{1 + u_n}$ converge.`, true, r`$0 \le \frac{u_n}{1 + u_n} \le u_n$ : on conclut par comparaison.`)
  ], SER_FAUX = [
    propo(r`Si $u_n \to 0$, alors $\sum u_n$ converge.`, false, r`Contre-exemple : $\sum \frac{1}{n}$.`),
    propo(r`Si $\sum u_n$ et $\sum v_n$ divergent, alors $\sum (u_n + v_n)$ diverge.`, false, r`Contre-exemple : $u_n = 1$ et $v_n = -1$.`),
    propo(r`Si $\sum u_n$ converge, alors $\sum u_n^2$ converge.`, false, r`Contre-exemple : $u_n = \frac{(-1)^n}{\sqrt{n}}$, dont le carré est $\frac{1}{n}$.`),
    propo(r`Si $n u_n \to 0$, alors $\sum u_n$ converge.`, false, r`Contre-exemple : $u_n = \frac{1}{n \ln(n)}$ pour $n \ge 2$ (comparer à $\int \frac{dt}{t \ln t}$).`),
    propo(r`Si $u_n > 0$ et si $\sum u_n$ converge, alors $\frac{u_{n+1}}{u_n}$ a une limite strictement inférieure à $1$.`, false, r`Contre-exemple : $u_n = \frac{1}{n^2}$, dont le quotient tend vers $1$.`),
    propo(r`Si $u_n \le v_n$ pour tout $n$ et si $\sum v_n$ converge, alors $\sum u_n$ converge.`, false, r`Il manque $u_n \ge 0$. Contre-exemple : $u_n = -1$ et $v_n = 0$.`)
  ];
  const serJuger = () => juger({
    titre: 'Séries : juger des affirmations', competence: 'Tester une affirmation sur des séries de référence', sujet: r`Soient $(u_n)$ et $(v_n)$ deux suites **réelles**. Attention : elles ne sont pas toujours positives.`,
    vrai: SER_VRAI, faux: SER_FAUX, indice: r`Teste chaque affirmation sur $\frac{1}{n}$, $\frac{1}{n^2}$, $\frac{(-1)^n}{\sqrt{n}}$ et sur des suites constantes.`, indice2: r`Un seul contre-exemple suffit pour rejeter une affirmation. Les théorèmes de comparaison demandent des termes positifs.`
  });

  const serOrdre = () => pick([
    () => preuve('divergence de la série harmonique', r`On note $S_n = 1 + \frac{1}{2} + \dots + \frac{1}{n}$. On veut démontrer que la série $\sum \frac{1}{n}$ diverge.`, [
      r`On suppose, par l'absurde, que la série converge : $S_n \to S$, avec $S$ réel.`,
      r`La suite extraite $(S_{2n})$ tend alors aussi vers $S$, donc $S_{2n} - S_n \to 0$.`,
      r`Or cette différence s'écrit $S_{2n} - S_n = \frac{1}{n + 1} + \frac{1}{n + 2} + \dots + \frac{1}{2n}$.`,
      r`Chacun des $n$ termes de cette dernière somme est au moins égal à $\frac{1}{2n}$, donc $S_{2n} - S_n \ge \frac{1}{2}$.`,
      r`Une quantité toujours supérieure à $\frac{1}{2}$ ne peut pas tendre vers $0$ : c'est la contradiction cherchée.`
    ], r`Pour montrer qu'une série diverge, on peut montrer qu'un paquet de termes consécutifs ne devient jamais petit.`),
    () => preuve('une série absolument convergente converge', r`Soit $\sum u_n$ une série réelle telle que $\sum |u_n|$ converge. On veut démontrer que $\sum u_n$ converge.`, [
      r`On sépare les signes : on pose $u_n^+ = \max(u_n, 0)$ et $u_n^- = \max(-u_n, 0)$.`,
      r`Ces deux nombres sont positifs et inférieurs ou égaux à $|u_n|$.`,
      r`Par comparaison avec $\sum |u_n|$, cet encadrement montre que $\sum u_n^+$ et $\sum u_n^-$ convergent.`,
      r`Enfin, $u_n = u_n^{+} - u_n^{-}$ : la série $\sum u_n$ est la différence de deux séries convergentes, donc elle converge.`
    ], r`On se ramène à des termes positifs, les seuls pour lesquels on dispose des théorèmes de comparaison.`),
    () => preuve('critère spécial des séries alternées', r`Soit $(a_n)$ une suite décroissante de limite nulle et $S_n = \sum_{k=0}^{n} (-1)^k a_k$. On veut démontrer que $(S_n)$ converge.`, [
      r`On regarde d'abord les indices pairs : $S_{2n+2} - S_{2n} = a_{2n+2} - a_{2n+1} \le 0$, donc $(S_{2n})$ est décroissante.`,
      r`De même, pour les indices impairs, $S_{2n+3} - S_{2n+1} = a_{2n+2} - a_{2n+3} \ge 0$, donc $(S_{2n+1})$ est croissante.`,
      r`L'écart entre ces deux suites extraites est $S_{2n} - S_{2n+1} = a_{2n+1}$, qui tend vers $0$.`,
      r`Une suite croissante, une suite décroissante, un écart qui tend vers $0$ : elles sont adjacentes et ont la même limite $S$.`,
      r`Les indices pairs et impairs couvrent tous les entiers, donc la suite $(S_n)$ tout entière tend vers $S$.`
    ], r`La décroissance donne la monotonie des deux suites extraites, la limite nulle donne leur écart : les deux hypothèses servent.`),
    () => preuve('règle de d\'Alembert, cas d\'une limite inférieure à 1', r`Soit $u_n > 0$ tel que $\frac{u_{n+1}}{u_n} \to \ell$, avec $\ell < 1$. On veut démontrer que $\sum u_n$ converge.`, [
      r`On choisit un réel $q$ tel que $\ell < q < 1$.`,
      r`Comme le quotient tend vers $\ell < q$, il existe un rang $N$ à partir duquel $\frac{u_{n+1}}{u_n} \le q$.`,
      r`On multiplie ces inégalités de l'indice $N$ à l'indice $n - 1$ : $u_n \le u_N\,q^{n-N}$ pour $n \ge N$.`,
      r`Ce majorant est le terme général d'une série géométrique de raison $q \in {]0 ; 1[}$, donc convergente.`,
      r`Par comparaison de séries à termes positifs, $\sum u_n$ converge.`
    ], r`L'idée est de placer un réel $q$ entre $\ell$ et $1$ : c'est impossible quand $\ell = 1$, et la règle ne dit alors rien.`)
  ])();

  const serCoefs = () => {
    const [p, q] = pick([[1, 2], [2, 3], [2, 4], [3, 4], [3, 6], [4, 6], [4, 5], [1, 2]]), c = rnd(1, 3), a = -c * q / (q - p), b = c * p / (q - p), ln = Math.random() < 0.5;
    const f = (s) => (ln ? r`\ln(${s})` : r`\sqrt{${s}}`), s0 = lin([1, 1], ['a', 'b']), s1 = lin([p, q], ['a', 'b']);
    return exo({
      title: 'Trouver les coefficients qui font converger', skill: 'Annuler les premiers termes d\'un développement asymptotique',
      statement: r`Soient $a$ et $b$ deux réels. Pour $n \ge 1$, on pose
$$u_n = ${co(c)}${f('n')} + a\,${f(`n + ${p}`)} + b\,${f(`n + ${q}`)}.$$

**Pour quel couple $(a ; b)$ la série $\sum u_n$ converge-t-elle ?**`,
      answer: rep([a, b]), placeholder: 'Ex. : (2 ; -3)',
      hint1: r`Développe $${f(`n + ${p}`)}$ et $${f(`n + ${q}`)}$ quand $n \to +\infty$, en faisant apparaître $${f('n')}$.`,
      hint2: ln ? r`$\ln(n + p) = \ln(n) + \frac{p}{n} + O\left(\frac{1}{n^2}\right)$. Quels termes empêchent la convergence ?` : r`$\sqrt{n + p} = \sqrt{n} + \frac{p}{2\sqrt{n}} + O\left(\frac{1}{n^{3/2}}\right)$. Quels termes empêchent la convergence ?`,
      solution: r`On développe :
$$u_n = (${c} + ${s0})\,${f('n')} + ${ln ? r`\frac{${s1}}{n} + O\left(\frac{1}{n^2}\right)` : r`\frac{${s1}}{2\sqrt{n}} + O\left(\frac{1}{n^{3/2}}\right)`}.$$

• Si $${c} + ${s0} \neq 0$, $u_n$ ne tend pas vers $0$ : la série diverge.

• Si $${c} + ${s0} = 0$ et $${s1} \neq 0$, $u_n$ est équivalent à une constante fois $${ln ? r`\frac{1}{n}` : r`\frac{1}{\sqrt{n}}`}$ : la série diverge.

• Si les deux expressions sont nulles, $u_n = ${ln ? r`O\left(\frac{1}{n^2}\right)` : r`O\left(\frac{1}{n^{3/2}}\right)`}$ : la série converge.

On résout $${s0} = -${c}$ et $${s1} = 0$ : $a = ${a}$ et $b = ${b}$.`
    });
  };

  const serEquivReste = () => {
    const a = rnd(1, 6), b = rnd(1, 9), c = rnd(1, 4), d = rnd(1, 9), K = sim(a, c), k = K[0] === K[1] ? '' : r`${fq(K)} \times `;
    if (Math.random() < 0.55) {
      const p = rnd(3, 5), C = sim(a, c * (p - 2)), be = p - 2, I = r`\frac{1}{${p === 3 ? 'n' : `${be}n^${be}`}}`;
      return exo({
        title: 'Équivalent d\'un reste ou d\'une somme partielle', skill: 'Additionner des équivalents positifs',
        statement: r`Soit $u_n = \frac{${lin([a, b], ['n', ''])}}{${lin([c, d], [`n^${p}`, ''])}}$ et $R_n = \sum_{k=n+1}^{+\infty} u_k$. On cherche un équivalent du reste, de la forme $R_n \sim \frac{C}{n^\beta}$.

**Donner le couple $(C ; \beta)$.**`,
        answer: rep([rq(C), be]), placeholder: 'Ex. : (3/2 ; 1)',
        hint1: 'Trouve d\'abord un équivalent simple de $u_n$. La série est positive et convergente.', hint2: r`Les restes de deux séries positives convergentes à termes équivalents sont équivalents. Compare ensuite $\sum_{k > n} \frac{1}{k^{${p - 1}}}$ à $\int_n^{+\infty} \frac{dt}{t^{${p - 1}}}$.`,
        solution: r`$u_n \sim ${k}\frac{1}{n^${p - 1}}$, terme positif d'une série convergente. Les restes sont donc équivalents : $R_n \sim ${k}\sum_{k=n+1}^{+\infty} \frac{1}{k^${p - 1}}$.

Par comparaison avec une intégrale, $\sum_{k=n+1}^{+\infty} \frac{1}{k^${p - 1}} \sim \int_n^{+\infty} \frac{dt}{t^${p - 1}} = ${I}$.

Donc $R_n \sim ${k}${I}$, soit $C = ${fq(C)}$ et $\beta = ${be}$.`
      });
    }
    const p = rnd(1, 4), C = sim(a, c * p);
    return exo({
      title: 'Équivalent d\'un reste ou d\'une somme partielle', skill: 'Additionner des équivalents positifs',
      statement: r`Soit $u_n = \frac{${lin([a, b], [pui('n', p), ''])}}{${lin([c, d], ['n', ''])}}$ et $S_n = \sum_{k=1}^{n} u_k$. La série diverge. On cherche un équivalent de la forme $S_n \sim C\,n^\beta$.

**Donner le couple $(C ; \beta)$.**`,
      answer: rep([rq(C), p]), placeholder: 'Ex. : (3/2 ; 1)',
      hint1: 'Trouve d\'abord un équivalent simple de $u_n$. La série est positive et divergente.', hint2: r`Les sommes partielles de deux séries positives divergentes à termes équivalents sont équivalentes. Compare ensuite à l'intégrale, sur $[0 ; n]$, d'une puissance de $t$.`,
      solution: r`$u_n \sim ${p === 1 ? fq(K) : `${k}${pui('n', p - 1)}`}$, terme positif d'une série divergente. Les sommes partielles sont donc équivalentes : $S_n \sim ${k}\sum_{k=1}^{n} ${p === 1 ? '1' : pui('k', p - 1)}$.

${p === 1 ? r`Cette dernière somme vaut exactement $n$.` : r`Par comparaison avec une intégrale, $\sum_{k=1}^{n} ${pui('k', p - 1)} \sim \int_0^n ${pui('t', p - 1)}\, dt = \frac{${pui('n', p)}}{${p}}$.`}

Donc $C = ${fq(C)}$ et $\beta = ${p}$.`
    });
  };

  const serCorriger = () => {
    const kind = rnd(0, 2), a = rnd(1, 5), b = rnd(-4, 4, [0]), c = rnd(1, 4), S = r`\frac{(-1)^n}{\sqrt{n}}`, sb = b < 0 ? '-' : '+', cb = co(Math.abs(b));
    const l = kind === 0 ? sim(a * b) : kind === 1 ? sim(c * c, 2) : sim(-c * c, 2), n0 = kind === 0 ? b * b + 1 : c * c + 1, pr = kind === 0 ? a : c;
    const u = [r`\frac{${co(a)}(-1)^n}{\sqrt{n} ${sb} ${cb}(-1)^n}`, r`\ln\left(1 + \frac{${co(c)}(-1)^n}{\sqrt{n}}\right)`, r`e^{${co(c)}(-1)^n/\sqrt{n}} - 1`][kind];
    const ux = [r`\frac{${co(a)}x}{1 ${sb} ${cb}x}`, r`\ln(1 + ${co(c)}x)`, r`e^{${co(c)}x} - 1`][kind], s = l[0] > 0 ? '-' : '+', m = [Math.abs(l[0]), l[1]], t2 = fq([-l[0], l[1]]);
    return exo({
      title: 'Rendre convergente une série alternée perturbée', skill: 'Développer le terme général jusqu\'à un terme de signe constant',
      statement: r`Pour $n \ge ${n0}$, on pose $u_n = ${u}$.

La série $\sum u_n$ diverge, mais il existe une valeur du réel $\lambda$ pour laquelle $\sum \left(u_n + \frac{\lambda}{n}\right)$ converge. **Que vaut $\lambda$ ?**`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: r`Pose $x = \frac{(-1)^n}{\sqrt{n}}$ et écris un développement limité de $u_n$ à l'ordre $2$ en $x$.`, hint2: [r`Divise en haut et en bas par $\sqrt{n}$, puis utilise $\frac{1}{1 + h} = 1 - h + O(h^2)$.`, r`$\ln(1 + h) = h - \frac{h^2}{2} + O(h^3)$.`, r`$e^h - 1 = h + \frac{h^2}{2} + O(h^3)$.`][kind] + r` Remarque que $x^2 = \frac{1}{n}$ a un signe constant.`,
      solution: r`Avec $x = ${S}$, on a $x^2 = \frac{1}{n}$ et $|x|^3 = \frac{1}{n^{3/2}}$. On développe à l'ordre $2$ :
$$u_n = ${ux} = ${co(pr)}x ${s} ${cf(m)}x^2 + O(x^3).$$

En remplaçant $x$ : $u_n = ${pr === 1 ? S : r`${pr}\,${S}`} ${s} ${m[0] === 1 && m[1] === 1 ? r`\frac{1}{n}` : r`\frac{${m[0]}}{${m[1] === 1 ? '' : m[1]}n}`} + O\left(\frac{1}{n^{3/2}}\right)$.

• $\sum ${S}$ converge (critère spécial) ;

• la série du reste converge absolument ($\frac{3}{2} > 1$) ;

• le terme en $\frac{1}{n}$, de coefficient $${t2}$, fait diverger $\sum u_n$.

Avec $\frac{\lambda}{n}$ en plus, ce coefficient devient $${t2} + \lambda$. La série converge si et seulement s'il est nul : $\lambda = ${fq(l)}$.`
    });
  };

  const serDouble = () => {
    let x, y; do { x = pick([[1, 2], [1, 3], [2, 1], [3, 1], [3, 2], [2, 3], [-1, 2], [1, 4]]); y = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [2, 3]]); } while (Math.abs(val(x) * val(y)) >= 1 || (x[0] === y[0] && x[1] === y[1]));
    const xy = fois(x, y), i = divi([1, 1], moins([1, 1], y)), S = divi(i, moins([1, 1], xy)), P = (a) => (a[1] === 1 ? `${a[0]}` : r`\left(${fq(a)}\right)`);
    return exo({
      title: 'Somme double sur un domaine triangulaire', skill: 'Calculer une somme double par sommations successives',
      statement: r`Calculer $S = \sum_{p=0}^{+\infty} \left(\sum_{q=p}^{+\infty} ${P(x)}^p ${x[1] === 1 ? r`\times ` : ''}${P(y)}^q\right)$.

*Attention : la somme intérieure commence à $q = p$. Écrire une fraction irréductible ou un entier.*`,
      answer: rq(S), placeholder: 'Entier ou fraction',
      hint1: r`Fixe $p$ et calcule d'abord la somme intérieure : c'est une série géométrique dont le premier terme dépend de $p$.`, hint2: r`$\sum_{q=p}^{+\infty} y^q = \frac{y^p}{1 - y}$ pour $|y| < 1$.`,
      solution: r`**Somme intérieure.** Pour $p$ fixé, $\sum_{q=p}^{+\infty} ${P(y)}^q = \frac{1}{1 - ${fq(y)}} \times ${P(y)}^p = ${fq(i)} \times ${P(y)}^p$.

**Somme extérieure.** On obtient une nouvelle série géométrique, de raison $${parf(x)} \times ${fq(y)} = ${fq(xy)}$, de valeur absolue strictement inférieure à $1$ :
$$S = ${fq(i)} \times \frac{1}{1 ${pf([-xy[0], xy[1]])}} = ${fq(S)}.$$

**Remarque.** La famille est sommable, car le même calcul avec des valeurs absolues donne un résultat fini. On aurait donc pu sommer d'abord sur $p$, de $0$ à $q$.`
    });
  };

  // ===================================================================== L2-RIE : intégrale sur un segment
  const rieNorme = () => {
    const s = rnd(1, 3), g = rnd(1, 3), d = rnd(1, 4, [g]), k = rnd(-9, 6), e = pick([1, -1]), p = s - g, q = s + d, f = (x) => e * ((x - s) ** 2 + k);
    const v = [f(p), f(s), f(q)], M = Math.max(...v.map(Math.abs));
    return exo({
      title: 'Norme uniforme d\'une fonction', skill: 'Calculer un maximum de valeur absolue',
      statement: r`Soit $g(x) = ${lin([e, -2 * s * e, e * (s * s + k)], ['x^2', 'x', ''])}$ sur le segment $[${p} ; ${q}]$.

**Calculer $\|g\|_\infty = \sup_{x \in [${p} ; ${q}]} |g(x)|$.**`,
      answer: String(M), placeholder: 'Un entier',
      hint1: r`Étudie les variations de $g$ : où sa dérivée s'annule-t-elle ?`, hint2: r`Compare les valeurs absolues de $g$ aux deux extrémités et au point où $g'$ s'annule.`,
      solution: r`$g'(x) = ${lin([2 * e, -2 * s * e], ['x', ''])}$ s'annule en $x = ${s}$, qui est dans le segment. $g$ est monotone de chaque côté de ce point : le plus grand écart à $0$ est atteint en $${p}$, en $${s}$ ou en $${q}$.

$g(${p}) = ${v[0]}$, $\;g(${s}) = ${v[1]}$, $\;g(${q}) = ${v[2]}$.

La plus grande **valeur absolue** est $${M}$, donc $\|g\|_\infty = ${M}$.`
    });
  };

  const rieEncadrer = () => {
    const a = rnd(0, 3), l = rnd(1, 4), b = a + l, dec = Math.random() < 0.5, m = rnd(1, 5), k = dec ? rnd(1, 12) : rnd(1, 4);
    const f = dec ? (x) => sim(k, x * x + m) : (x) => sim(x ** 3 + k * x + m), F = dec ? r`\frac{${k}}{x^2 + ${m}}` : lin([1, k, m], ['x^3', 'x', '']);
    const lo = f(dec ? b : a), hi = f(dec ? a : b), A = fois(lo, [l, 1]), B = fois(hi, [l, 1]);
    return exo({
      title: 'Encadrer une intégrale par le minimum et le maximum', skill: 'Encadrer une intégrale sans la calculer',
      statement: r`Soit $f(x) = ${F}$ sur $[${a} ; ${b}]$. On note $m$ son minimum et $M$ son maximum sur ce segment. En intégrant $m \le f(x) \le M$, on obtient un encadrement
$$A \le \int_{${a}}^{${b}} f(x)\, dx \le B.$$

**Donner le couple $(A ; B)$.**`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (1/2 ; 3)',
      hint1: r`$f$ est-elle croissante ou décroissante sur $[${a} ; ${b}]$ ? En quels points $m$ et $M$ sont-ils atteints ?`, hint2: r`Si $m \le f \le M$ sur $[a ; b]$, alors $m(b - a) \le \int_a^b f \le M(b - a)$.`,
      solution: r`Sur $[${a} ; ${b}]$, $f$ est ${dec ? 'décroissante (son dénominateur est croissant et positif)' : 'croissante (somme de fonctions croissantes)'}. Donc $m = f(${dec ? b : a}) = ${fq(lo)}$ et $M = f(${dec ? a : b}) = ${fq(hi)}$.

Le segment a pour longueur $${l}$ :
$$A = ${l} \times ${fq(lo)} = ${fq(A)}, \quad B = ${l} \times ${fq(hi)} = ${fq(B)}.$$

Cela revient à encadrer l'aire par celles de deux rectangles.`
    });
  };

  /** Courbe lisse passant par des points d'abscisses 0, 1, 2… (interpolation cubique monotone par morceaux, sans dépassement) */
  const lisse = (v) => {
    const n = v.length, d = v.slice(1).map((x, i) => x - v[i]), t = v.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
    const out = [];
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < 12; j++) { const s = j / 12, s2 = s * s, s3 = s2 * s; out.push([i + s, v[i] * (2 * s3 - 3 * s2 + 1) + t[i] * (s3 - 2 * s2 + s) + v[i + 1] * (3 * s2 - 2 * s3) + t[i + 1] * (s3 - s2)]); }
    out.push([n - 1, v[n - 1]]); return out;
  };
  const rieFigure = () => {
    const n = rnd(4, 6), v = [rnd(1, 5)]; for (let i = 1; i <= n; i++) v.push(Math.max(1, Math.min(6, v[i - 1] + rnd(-2, 2, [0]))));
    if (v[0] === v[n]) return rieFigure();
    const g = Math.random() < 0.5, w = g ? v.slice(0, n) : v.slice(1), S = w.reduce((a, b) => a + b, 0), P = plan(0, n, 0, 7, 42, 24);
    const fig = svg(P.w, P.h, `Courbe d'une fonction f sur le segment de 0 à ${n}, sur un quadrillage d'unité 1. Elle passe par les points ${v.map((y, x) => vec([x, y])).join(', ')}.`,
      P.body + trace(lisse(v).map(([x, y]) => [P.X(x), P.Y(y)])) + v.map((y, x) => dot(P.X(x), P.Y(y), BLUE)).join(''));
    return exo({
      title: 'Somme de Riemann lue sur une courbe', skill: 'Approcher une intégrale par des rectangles',
      statement: r`Voici la courbe d'une fonction $f$ sur $[0 ; ${n}]$.${fig}On découpe $[0 ; ${n}]$ en $${n}$ intervalles de longueur $1$. **Calculer la somme de Riemann de $f$ avec les valeurs ${g ? 'à gauche' : 'à droite'} de chaque intervalle.**`,
      answer: String(S), placeholder: 'Un entier',
      hint1: r`Chaque intervalle donne un rectangle de largeur $1$. Sa hauteur est la valeur de $f$ à l'extrémité ${g ? 'gauche' : 'droite'}.`, hint2: r`Il y a $${n}$ rectangles, donc $${n}$ valeurs à additionner, et non $${n + 1}$ : $f(${g ? n : 0})$ ne sert pas.`,
      solution: r`Les rectangles ont pour largeur $1$ et pour hauteurs ${w.map((y, i) => `$f(${g ? i : i + 1}) = ${y}$`).join(', ')}.

La somme de Riemann vaut $1 \times (${w.join(' + ')}) = ${S}$.

Avec les valeurs ${g ? 'à droite' : 'à gauche'}, on aurait trouvé $${g ? S - v[0] + v[n] : S - v[n] + v[0]}$. Quand le pas tend vers $0$, les deux sommes ont la même limite, l'intégrale de $f$.`
    });
  };

  const rieEscalier = () => {
    let bornes, v, x0;
    do { bornes = [0, rnd(1, 2), rnd(3, 4), 6]; v = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; x0 = pick([3.5, 4.5, 5.5, 5, 4, 6, 2.5]); } while (v[0] === v[1] || v[1] === v[2] || x0 <= bornes[1]);
    const used = v.map((c, i) => [c, Math.max(0, Math.min(x0, bornes[i + 1]) - bornes[i])]).filter(([, w]) => w > 0), F = sim(2 * used.reduce((s, [c, w]) => s + c * w, 0), 2), X0 = sim(2 * x0, 2), P = plan(0, 6, -4, 4, 40, 22);
    const fig = svg(P.w, P.h, `Fonction en escalier f sur le segment de 0 à 6. ${v.map((c, i) => `Entre ${bornes[i]} et ${bornes[i + 1]}, elle vaut ${c}`).join('. ')}.`,
      P.body + bornes.slice(1, 3).map((x) => L(P.X(x), P.Y(-4), P.X(x), P.Y(4), { c: SOFT, w: 1, d: '4 4' })).join('') + v.map((c, i) => L(P.X(bornes[i]), P.Y(c), P.X(bornes[i + 1]), P.Y(c), { c: BLUE, w: 3.4 })).join(''));
    return exo({
      title: 'Primitive d\'une fonction en escalier', skill: 'Calculer une intégrale fonction de sa borne à partir d\'un graphique',
      statement: r`Voici une fonction en escalier $f$ sur $[0 ; 6]$ (ses valeurs aux points de rupture ne jouent aucun rôle).${fig}On pose $F(x) = \int_0^x f(t)\, dt$. **Calculer $F\left(${fq(X0)}\right)$.**`,
      answer: rq(F), placeholder: 'Entier, fraction ou décimal',
      hint1: r`Découpe $\left[0 ; ${fq(X0)}\right]$ aux points de rupture de $f$.`, hint2: r`Sur chaque morceau, l'intégrale est le produit de la valeur de $f$ par la longueur. Le dernier morceau s'arrête à $${fq(X0)}$.`,
      solution: r`On additionne, morceau par morceau, la valeur de $f$ multipliée par la longueur :
$$F\left(${fq(X0)}\right) = ${used.map(([c, w], i) => r`${i ? pm(c) : c} \times ${fq(sim(2 * w, 2))}`).join(' ')} = ${fq(F)}.$$

$F$ est continue sur $[0 ; 6]$, même si $f$ a des sauts. Elle n'est pas dérivable aux points de rupture : la pente y change brusquement.`
    });
  };

  const riePoint = () => {
    const m = rnd(-4, 5, [0]), p = rnd(-5, 6), k = rnd(1, 4), b = rnd(1, 5), c = sim(b * (k + 1), k + 2), xk = pui('x', k), I = r`\int_0^{${b}}`;
    return exo({
      title: 'Point donné par la formule de la moyenne', skill: 'Appliquer la première formule de la moyenne',
      statement: r`Soient $f(x) = ${lin([m, p], ['x', ''])}$ et $g(x) = ${xk}$ sur $[0 ; ${b}]$. La fonction $g$ est positive : il existe donc $c \in [0 ; ${b}]$ tel que
$$${I} f(x)\,g(x)\, dx = f(c) ${I} g(x)\, dx.$$

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`$f$ est affine. Exprime les deux membres avec $J_0 = ${I} g(x)\, dx$ et $J_1 = ${I} x\,g(x)\, dx$.`, hint2: r`Après simplification, l'égalité devient $J_1 = c\,J_0$.`,
      solution: r`On calcule $J_0 = ${I} ${xk}\, dx = \frac{${b}^${k + 1}}{${k + 1}}$ et $J_1 = ${I} x^${k + 1}\, dx = \frac{${b}^${k + 2}}{${k + 2}}$.

L'égalité s'écrit $${lin([m, p], ['J_1', 'J_0'])} = (${lin([m, p], ['c', ''])})\,J_0$, c'est-à-dire $J_1 = c\,J_0$. Donc
$$c = \frac{J_1}{J_0} = ${b} \times \frac{${k + 1}}{${k + 2}} = ${fq(c)}.$$

Ce point est plus proche de $${b}$ que de $0$ : le poids $g(x) = ${xk}$ est plus grand à droite.`
    });
  };

  const rieDistance = () => {
    if (Math.random() < 0.5) {
      const n = rnd(1, 4), k = rnd(1, 6), M = sim(k * n ** n, (n + 1) ** (n + 1)), z = r`\frac{${n}}{${n + 1}}`;
      return exo({
        title: 'Distance uniforme à la limite', skill: 'Calculer la norme uniforme d\'un écart',
        statement: r`Pour $n \ge 1$, soit $f_n(x) = ${co(k)}x^n(1 - x)$ sur $[0 ; 1]$. Cette suite converge simplement vers la fonction nulle.

**Calculer $\|f_{${n}} - 0\|_\infty$**, c'est-à-dire la distance uniforme entre $f_{${n}}$ et cette limite.

*Écrire un entier ou une fraction irréductible.*`,
        answer: rq(M), placeholder: 'Ex. : 5/27',
        hint1: r`Étudie les variations de $f_{${n}}(x) = ${co(k)}${pui('x', n)}(1 - x)$ sur $[0 ; 1]$.`, hint2: r`La dérivée s'annule en $x = ${z}$.`,
        solution: r`$f_{${n}}$ est positive sur $[0 ; 1]$ et nulle en $0$ et en $1$. Sa dérivée est $f_{${n}}'(x) = ${co(k)}${pui('x', n - 1)}(${n} - ${n + 1}x)$. Elle s'annule en $x = ${z}$, où $f_{${n}}$ atteint son maximum :
$$\|f_{${n}}\|_\infty = ${k === 1 ? '' : r`${k} \times `}${n === 1 ? z : r`\left(${z}\right)^${n}`} \times \frac{1}{${n + 1}} = ${fq(M)}.$$

Pour $n$ quelconque, ce maximum est inférieur à $\frac{${k}}{n + 1}$ : il tend vers $0$ et la convergence est **uniforme**.`
      });
    }
    const a = rnd(1, 4), b = rnd(-6, 6, [0]), c = rnd(1, 4), l = rnd(1, 3), n = rnd(3, 9), e = [b, b - a * c * l].map(Math.abs), M = sim(Math.max(...e), n + c);
    return exo({
      title: 'Distance uniforme à la limite', skill: 'Calculer la norme uniforme d\'un écart',
      statement: r`Pour $n \ge 1$, soit $f_n(x) = \frac{${co(a)}nx ${pm(b)}}{n + ${c}}$ sur $[0 ; ${l}]$. Cette suite converge simplement vers $f(x) = ${co(a)}x$.

**Calculer $\|f_{${n}} - f\|_\infty$.**

*Écrire un entier ou une fraction irréductible.*`,
      answer: rq(M), placeholder: 'Ex. : 5/9',
      hint1: r`Calcule $f_n(x) - f(x)$ en réduisant au même dénominateur.`, hint2: r`Tu obtiens une fonction affine de $x$ : sa valeur absolue est maximale à une extrémité du segment.`,
      solution: r`$f_n(x) - f(x) = \frac{${co(a)}nx ${pm(b)} - ${co(a)}x(n + ${c})}{n + ${c}} = \frac{${lin([b, -a * c], ['', 'x'])}}{n + ${c}}$.

Le numérateur est affine : sa valeur absolue est maximale en $0$ ou en $${l}$. Elle vaut $${e[0]}$ en $0$ et $${e[1]}$ en $${l}$.

Pour $n = ${n}$, le dénominateur vaut $${n + c}$ : $\|f_{${n}} - f\|_\infty = ${fq(M)}$.

Cet écart tend vers $0$ quand $n \to +\infty$ : la convergence est **uniforme** sur $[0 ; ${l}]$.`
    });
  };

  const rieReglees = () => {
    const k = rnd(2, 7), a = rnd(2, 9), j = rnd(1, 3);
    const oui = melange([
      propo(r`$f(x) = \lfloor ${k}x \rfloor$ (partie entière)`, true, r`Elle est en escalier : elle ne prend que les valeurs entières de $0$ à $${k}$.`),
      propo(r`$f(x) = x \sin\left(\frac{${a}}{x}\right)$ si $x > 0$, et $f(0) = 0$`, true, r`$|f(x)| \le x$, donc $f$ est continue sur $[0 ; 1]$.`),
      propo(r`$f$ vaut $\frac{1}{n}$ en chaque point $\frac{1}{n}$ ($n \in \mathbb{N}^*$), et $0$ ailleurs`, true, r`Ses limites à gauche et à droite valent $0$ en tout point, y compris en $0$, car $\frac{1}{n} \to 0$.`),
      propo(r`$f(x) = \frac{${a}}{1 + x}$ si $x < \frac{1}{2}$, et $f(x) = ${k}$ sinon`, true, r`Elle est continue avant $\frac{1}{2}$, puis constante : elle a partout des limites finies à gauche et à droite.`),
      propo(r`$f$ est une fonction croissante quelconque sur $[0 ; 1]$`, true, r`Une fonction croissante a des limites finies à gauche et à droite en tout point.`)
    ]), non = melange([
      propo(r`$f(x) = \cos\left(\frac{${a}}{x}\right)$ si $x > 0$, et $f(0) = 0$`, false, r`Elle n'a pas de limite à droite en $0$ : elle oscille entre $-1$ et $1$.`),
      propo(r`$f(x) = \frac{${a}}{x}$ si $x > 0$, et $f(0) = 0$`, false, r`Sa limite à droite en $0$ est $+\infty$ : elle n'est pas finie.`),
      propo(r`$f$ vaut $1$ si $x$ est rationnel, et $0$ sinon`, false, r`Tout intervalle contient des rationnels et des irrationnels : il n'y a de limite en aucun point.`),
      propo(r`$f$ vaut $${k}$ en chaque point $\frac{1}{n}$ ($n \in \mathbb{N}^*$), et $0$ ailleurs`, false, r`Près de $0$, elle prend toujours les valeurs $0$ et $${k}$ : pas de limite à droite en $0$.`)
    ]);
    return G._multiQuestion({
      titre: 'Repérer les fonctions réglées', competence: 'Reconnaître une fonction réglée à ses limites latérales',
      sujet: r`Voici quatre fonctions définies sur $[0 ; 1]$. Lesquelles sont **réglées** ?`,
      propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
      indice: r`Pour chaque fonction, cherche les points délicats (souvent $0$) et étudie les limites à gauche et à droite.`, indice2: 'Une fonction est réglée si et seulement si elle a une limite **finie** à droite et à gauche en tout point.'
    });
  };

  const rieUniforme = () => {
    const a = rnd(1, 6), k = rnd(2, 5), j = rnd(1, 3);
    const oui = melange([
      propo(r`$f_n(x) = x^n$ sur $\left[0 ; \frac{1}{${k}}\right]$`, true, r`$\|f_n\|_\infty = \frac{1}{${k}^n} \to 0$.`),
      propo(r`$f_n(x) = \frac{\sin(nx)}{n}$ sur $[0 ; ${k}]$`, true, r`$\|f_n\|_\infty \le \frac{1}{n} \to 0$.`),
      propo(r`$f_n(x) = \frac{${co(a)}x}{n + x}$ sur $[0 ; ${k}]$`, true, r`$0 \le f_n(x) \le \frac{${a * k}}{n}$ pour tout $x$ : cette borne ne dépend pas de $x$ et tend vers $0$.`),
      propo(r`$f_n(x) = \frac{x}{1 + nx}$ sur $[0 ; 1]$`, true, r`Pour $x > 0$, $0 \le f_n(x) \le \frac{x}{nx} = \frac{1}{n}$. Donc $\|f_n\|_\infty \le \frac{1}{n}$.`)
    ]), non = melange([
      propo(r`$f_n(x) = x^n$ sur $[0 ; 1]$`, false, r`La limite simple vaut $0$ sur $[0 ; 1[$ et $1$ en $1$. Elle n'est pas continue, alors que les $f_n$ le sont.`),
      propo(r`$f_n(x) = \frac{nx}{1 + nx}$ sur $[0 ; ${k}]$`, false, r`La limite simple vaut $0$ en $0$ et $1$ ailleurs : elle n'est pas continue.`),
      propo(r`$f_n(x) = \frac{${co(a)}nx}{1 + n^2x^2}$ sur $[0 ; 1]$`, false, r`La limite simple est nulle, mais $f_n\left(\frac{1}{n}\right) = ${ff(a, 2)}$ pour tout $n$ : l'écart ne tend pas vers $0$.`),
      propo(r`$f_n(x) = nx(1 - x)^n$ sur $[0 ; 1]$`, false, r`La limite simple est nulle, mais $f_n\left(\frac{1}{n}\right) = \left(1 - \frac{1}{n}\right)^n \to \frac{1}{e}$ : l'écart ne tend pas vers $0$.`)
    ]);
    return G._multiQuestion({
      titre: 'Convergence uniforme : repérer les bonnes suites', competence: 'Décider si une convergence est uniforme',
      sujet: r`Chacune de ces suites de fonctions converge simplement. Lesquelles convergent **uniformément** sur le segment indiqué ?`,
      propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
      indice: r`Cherche d'abord la limite simple $f$, puis majore $|f_n(x) - f(x)|$ par une quantité qui ne dépend pas de $x$.`, indice2: r`Si les $f_n$ sont continues et si la limite ne l'est pas, la convergence n'est pas uniforme. Sinon, évalue $f_n - f$ en un point qui dépend de $n$, par exemple $\frac{1}{n}$.`
    });
  };

  const rieBosse = () => {
    const a = rnd(1, 8), b = rnd(-5, 5), type = rnd(0, 1), B = sim(b, 2), A = plus(type ? [a, 1] : [a, 2], B);
    const e = type ? r`${co(a)}n^2x(1 - x)^n` : r`${co(a)}nx(1 - x^2)^n`, bx = b ? ` ${lin([1, b], ['Z', 'x']).slice(2)}` : '';
    const I = type ? r`\int_0^1 n^2x(1 - x)^n\, dx = \frac{n^2}{(n + 1)(n + 2)} \to 1` : r`\int_0^1 nx(1 - x^2)^n\, dx = \frac{n}{2(n + 1)} \to \frac{1}{2}`;
    return exo({
      title: 'Limite des intégrales et intégrale de la limite', skill: 'Constater qu\'une convergence simple ne suffit pas',
      statement: r`Pour $n \ge 1$, soit $f_n(x) = ${e}${bx}$ sur $[0 ; 1]$. On note $f$ la limite simple de $(f_n)$.

**Calculer $A = \lim_{n \to +\infty} \int_0^1 f_n(x)\, dx$ et $B = \int_0^1 f(x)\, dx$.**

*Écrire le couple $(A ; B)$.*`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (7/2 ; 1)',
      hint1: r`Calcule les deux nombres séparément, sans supposer qu'ils sont égaux. Pour $f$, fixe $x$ avant de faire tendre $n$ vers $+\infty$.`, hint2: type ? r`Pour l'intégrale de $x(1 - x)^n$, pose $u = 1 - x$.` : r`Une primitive de $x(1 - x^2)^n$ est $-\frac{(1 - x^2)^{n+1}}{2(n + 1)}$.`,
      solution: r`**Limite simple.** Pour $x \in {]0 ; 1]}$ fixé, une puissance de base dans $[0 ; 1[$ l'emporte sur ${type ? '$n^2$' : '$n$'}. En $x = 0$, tout est nul. Donc $f(x) = ${b ? `${co(b)}x` : '0'}$ et $B = ${fq(B)}$.

**Limite des intégrales.** $${I}$. ${a > 1 ? `On multiplie par $${a}$${b ? '' : '.'}` : ''}${b ? r`${a > 1 ? ' et on' : 'On'} ajoute $\int_0^1 ${co(b)}x\, dx = ${fq(B)}$.` : ''} Donc $A = ${fq(A)}$.

**Conclusion.** $A \neq B$ : la convergence simple ne permet pas d'échanger limite et intégrale. La convergence n'est pas uniforme : la bosse de $f_n$ se resserre vers $0$ sans que son aire disparaisse.`
    });
  };

  const rieRectangles = () => {
    const E = pick([10, 100, 100, 1000]), k = rnd(1, 6), l = rnd(1, 4);
    const [F, a, b, K, why] = pick([
      [r`e^{-${co(k)}x}`, 0, l, [k, 1], r`$|f'(x)| = ${co(k)}e^{-${co(k)}x} \le ${k}$ sur $[0 ; ${l}]$, avec égalité en $0$`],
      [r`\sin(${co(k)}x)`, 0, l, [k, 1], r`$|f'(x)| = ${co(k)}|\cos(${co(k)}x)| \le ${k}$, avec égalité en $0$`],
      [r`${co(k)}\ln(x)`, 1, 1 + l, [k, 1], r`$f'(x) = \frac{${k}}{x}$ est décroissante et positive : elle est maximale en $1$ et vaut $${k}$`],
      [r`\frac{${k}}{1 + x}`, 0, l, [k, 1], r`$|f'(x)| = \frac{${k}}{(1 + x)^2} \le ${k}$, avec égalité en $0$`],
      [r`${co(k)}\sqrt{x}`, 1, 1 + l, [k, 2], r`$f'(x) = \frac{${k}}{2\sqrt{x}}$ est décroissante et positive : elle est maximale en $1$ et vaut $${ff(k, 2)}$`]
    ]);
    const N = sim(K[0] * l * l * E, 2 * K[1]), n = Math.ceil(N[0] / N[1]), eps = E === 10 ? '0{,}1' : E === 100 ? '0{,}01' : '0{,}001';
    return exo({
      title: 'Nombre de rectangles pour une précision donnée', skill: 'Majorer l\'erreur de la méthode des rectangles',
      statement: r`On approche $\int_{${a}}^{${b}} f(x)\, dx$, avec $f(x) = ${F}$, par une somme de Riemann à $n$ rectangles de même largeur. Si $|f'| \le K$ sur $[a ; b]$, l'erreur est au plus $\frac{K(b - a)^2}{2n}$. On prend pour $K$ le maximum de $|f'|$ sur $[${a} ; ${b}]$.

**Quel est le plus petit $n$ pour lequel cette formule garantit une erreur d'au plus $${eps}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Commence par calculer $f'$ et son maximum en valeur absolue sur $[${a} ; ${b}]$.`, hint2: r`Résous ensuite $\frac{K(b - a)^2}{2n} \le ${eps}$, d'inconnue $n$.`,
      solution: r`**Valeur de $K$.** ${why}. Donc $K = ${fq(K)}$.

**Inéquation.** $b - a = ${l}$. On veut $\frac{${fq(sim(K[0] * l * l, K[1]))}}{2n} \le ${eps}$, c'est-à-dire
$$n \ge \frac{${fq(sim(K[0] * l * l, K[1]))}}{2 \times ${eps}} = ${fq(N)}.$$

Le plus petit entier est $n = ${n}$.

Cette majoration est souvent pessimiste : en pratique, l'erreur est plus petite.`
    });
  };

  const rieErreur = () => {
    const a = rnd(2, 6), bad = rnd(1, 4), c = bad === 1 ? 1 : a, hi = bad === 2 ? a : 1, g = `1 + ${co(c)}x`;
    const nu = bad === 3 || c === 1, fin = bad === 4 ? a : 1 + c * hi;
    return G._errorQuestion({
      sujet: 'limite d\'une somme de Riemann', competence: 'Contrôler chaque étape du passage à l\'intégrale',
      intro: r`Un étudiant calcule la limite de $S_n = \sum_{k=1}^{n} \frac{1}{n + ${a}k}$ quand $n \to +\infty$.`,
      lignes: [
        r`On factorise $n$ au dénominateur : $S_n = \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + ${co(c)}k/n}$.`,
        r`C'est une somme de Riemann, donc $S_n \to \int_0^{${hi}} \frac{dx}{${g}}$.`,
        r`Une primitive de $\frac{1}{${g}}$ sur l'intervalle d'intégration est $${nu ? '' : r`\frac{1}{${a}}`}\ln(${g})$.`,
        r`Donc $\lim S_n = ${nu ? '' : r`\frac{1}{${a}}`}\ln(${fin})$.`
      ],
      fausse: bad,
      pourquoi: [r`$n + ${a}k = n\left(1 + ${a}\frac{k}{n}\right)$ : le facteur $${a}$ a disparu.`, r`Les points $\frac{k}{n}$, pour $k$ de $1$ à $n$, parcourent $[0 ; 1]$ : les bornes sont $0$ et $1$.`, r`La dérivée de $\ln(1 + ${a}x)$ est $\frac{${a}}{1 + ${a}x}$ : il manque le facteur $\frac{1}{${a}}$.`, r`En $x = 1$, $1 + ${a}x$ vaut $${a + 1}$, et non $${a}$.`][bad - 1],
      correction: r`$$S_n = \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + ${a}k/n} \longrightarrow \int_0^1 \frac{dx}{1 + ${a}x} = \left[\frac{\ln(1 + ${a}x)}{${a}}\right]_0^1 = \frac{\ln(${a + 1})}{${a}}.$$`,
      indice: 'Refais le calcul ligne par ligne. Dérive la primitive proposée pour la contrôler.', indice2: r`Une somme de Riemann sur $[0 ; 1]$ s'écrit $\frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ et tend vers $\int_0^1 f$.`
    }, 'L2-RIE', 3);
  };

  const rieManque = () => manque([
    { s: r`$f$ est continue sur $[a ; b]$ et $\int_a^b f = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est positive sur $[a ; b]$.`, r`$f(a) = f(b) = 0$.`, r`$f$ est bornée.`, r`$f$ est dérivable.`],
      f: [
        r`La fonction sinus sur $[0 ; 2\pi]$ est nulle aux deux bornes et son intégrale est nulle, sans être la fonction nulle.`,
        r`Une fonction continue sur un segment est toujours bornée : cela n'apporte rien.`,
        r`La fonction sinus sur $[0 ; 2\pi]$ est dérivable et son intégrale est nulle : les aires positives et négatives se compensent.`
      ], p: r`Une fonction continue, positive et d'intégrale nulle est nulle : une seule valeur strictement positive donnerait une aire strictement positive.

Les autres hypothèses ne suffisent pas : la fonction sinus sur $[0 ; 2\pi]$ les vérifie toutes, et son intégrale est nulle.` },
    { s: r`$f$ est réglée et positive sur $[a ; b]$, et $\int_a^b f = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ est en escalier.`, r`$f(a) = f(b) = 0$.`],
      f: [
        r`Une fonction réglée est toujours bornée : cela n'apporte rien.`,
        r`Une fonction en escalier peut valoir $1$ en un seul point et $0$ ailleurs : son intégrale est nulle.`,
        r`Contrôler les bornes ne suffit pas : $f$ peut valoir $1$ au milieu du segment et $0$ partout ailleurs.`
      ], p: r`C'est la continuité qui propage une valeur strictement positive à tout un petit intervalle.

Les autres hypothèses ne suffisent pas : la fonction nulle partout, sauf en $\frac{a + b}{2}$ où elle vaut $1$, les vérifie toutes.` },
    { s: r`$(f_n)$ est une suite de fonctions continues qui converge simplement vers $f$ continue sur $[a ; b]$.`, c: r`$\int_a^b f_n \to \int_a^b f$.`, h: [r`$\|f_n - f\|_\infty \to 0$.`, r`Les fonctions $f_n$ sont positives.`, r`Chaque fonction $f_n$ est bornée.`, r`$f_n(a) = f(a)$ et $f_n(b) = f(b)$ pour tout $n$.`],
      f: [
        r`Sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ est positive et converge simplement vers $0$, mais son intégrale tend vers $1$.`,
        r`Une fonction continue sur un segment est toujours bornée : cela n'apporte rien. Il faudrait un contrôle commun à toutes les $f_n$.`,
        r`Sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ est nulle aux deux bornes et converge simplement vers $0$, mais son intégrale tend vers $1$.`
      ], p: r`$\left|\int_a^b f_n - \int_a^b f\right| \le (b - a)\|f_n - f\|_\infty$ : la convergence uniforme suffit.

Les autres hypothèses ne suffisent pas : sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ converge simplement vers $0$ et les vérifie toutes, mais son intégrale tend vers $1$.` },
    { s: r`$f$ est réglée sur $[a ; b]$, $F(x) = \int_a^x f(t)\, dt$ et $x_0 \in {]a ; b[}$.`, c: r`$F$ est dérivable en $x_0$ et $F'(x_0) = f(x_0)$.`, h: [r`$f$ est continue en $x_0$.`, r`$F$ est continue en $x_0$.`, r`$f$ est croissante.`, r`$f$ est positive.`],
      f: [
        r`$F$ est toujours continue, même si $f$ a un saut en $x_0$ : cela n'apporte rien.`,
        r`Une fonction croissante peut avoir un saut en $x_0$ : $F$ a alors deux pentes différentes à gauche et à droite.`,
        r`Une fonction positive peut avoir un saut en $x_0$ : $F$ a alors deux pentes différentes à gauche et à droite.`
      ], p: r`La continuité de $f$ en $x_0$ donne la limite du taux d'accroissement de $F$. La continuité de $F$, elle, est toujours vraie.

Les autres hypothèses ne suffisent pas : si $f$ vaut $0$ avant $x_0$ et $1$ à partir de $x_0$, elles sont vraies, mais $F$ a une pente $0$ à gauche et une pente $1$ à droite de $x_0$.` },
    { s: r`$f$ et $g$ sont continues sur $[a ; b]$.`, c: r`Il existe $c \in [a ; b]$ tel que $\int_a^b fg = f(c)\int_a^b g$.`, h: [r`$g$ garde un signe constant sur $[a ; b]$.`, r`$f$ garde un signe constant sur $[a ; b]$.`, r`$\int_a^b g \neq 0$.`, r`$f$ est croissante sur $[a ; b]$.`],
      f: [
        r`Le signe utile est celui de la fonction par laquelle on multiplie l'inégalité $m \le f \le M$. Est-ce $f$ ?`,
        r`Pouvoir diviser par $\int_a^b g$ ne suffit pas : avec $f(t) = t$ et $g(t) = t - \frac{2}{5}$ sur $[0 ; 1]$, il faudrait $f(c) = \frac{4}{3}$.`,
        r`$f(t) = t$ est croissante sur $[0 ; 1]$, mais avec $g(t) = t - \frac{2}{5}$, il faudrait $f(c) = \frac{4}{3}$, ce qui est impossible.`
      ], p: r`C'est la première formule de la moyenne : le signe de $g$ permet d'intégrer $m\,g \le fg \le M\,g$.

Les autres hypothèses ne suffisent pas : sur $[0 ; 1]$, avec $f(t) = t$ et $g(t) = t - \frac{2}{5}$, on trouve $\int fg = \frac{2}{15}$ et $\int g = \frac{1}{10}$. Il faudrait $f(c) = \frac{4}{3}$, ce qui est impossible.` }
  ], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', 'Élimine les hypothèses déjà vraies ou inutiles, puis cherche un contre-exemple simple : sinus, une fonction en escalier, une bosse qui se resserre.');

  const RIE_VRAI = [
    propo(r`Toute fonction croissante sur $[a ; b]$ est réglée.`, true, r`Elle a des limites finies à gauche et à droite en tout point.`),
    propo(r`Si $f$ est réglée, $F(x) = \int_a^x f$ est continue, même si $f$ a des sauts.`, true, r`$|F(x) - F(y)| \le \|f\|_\infty\,|x - y|$.`),
    propo(r`La limite uniforme d'une suite de fonctions continues est continue.`, true, r`C'est une propriété de la convergence uniforme ; elle est fausse pour la convergence simple.`),
    propo(r`Si $f$ est réglée, alors $\left|\int_a^b f\right| \le \int_a^b |f|$.`, true, r`On intègre $-|f| \le f \le |f|$.`),
    propo(r`Si $f$ est réglée, changer sa valeur en un seul point ne change pas $\int_a^b f$.`, true, r`La différence est nulle sauf en un point : c'est une fonction en escalier d'intégrale nulle.`),
    propo(r`Si $f$ est continue, $F(x) = \int_a^x f$ est de classe $\mathcal{C}^1$.`, true, r`D'après le théorème fondamental de l'analyse, $F' = f$, qui est continue.`)
  ], RIE_FAUX = [
    propo(r`Pour $f$ et $g$ continues, $\int_a^b fg = \int_a^b f \times \int_a^b g$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f(t) = g(t) = t$ donne $\frac{1}{3}$ et $\frac{1}{4}$.`),
    propo(r`Si $(f_n)$ converge simplement vers $f$, alors $\int_a^b f_n \to \int_a^b f$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f_n(x) = n^2x(1 - x)^n$ tend vers $0$, mais son intégrale tend vers $1$.`),
    propo(r`Si $f$ et $g$ sont continues et si $\int_a^b f = \int_a^b g$, alors $f = g$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f(t) = t$ et $g(t) = 1 - t$.`),
    propo(r`Toute fonction bornée sur $[a ; b]$ est réglée.`, false, r`Contre-exemple : la fonction qui vaut $1$ sur les rationnels et $0$ ailleurs.`),
    propo(r`Si $|f|$ est réglée, alors $f$ est réglée.`, false, r`Contre-exemple : $f$ vaut $1$ sur les rationnels et $-1$ ailleurs ; $|f|$ est constante.`),
    propo(r`Si $f$ est réglée, $F(x) = \int_a^x f$ est dérivable sur $[a ; b]$.`, false, r`Contre-exemple : si $f$ a un saut en $x_0$, $F$ a deux pentes différentes en $x_0$.`)
  ];
  const rieJuger = () => juger({
    titre: 'Intégrale sur un segment : juger des affirmations', competence: 'Tester une affirmation sur des fonctions simples', sujet: r`Les fonctions sont définies sur un segment $[a ; b]$, avec $a < b$, et à valeurs réelles.`,
    vrai: RIE_VRAI, faux: RIE_FAUX, indice: r`Teste sur des fonctions simples de $[0 ; 1]$ : $t$, $1 - t$, une fonction en escalier, la fonction indicatrice des rationnels.`, indice2: 'Demande-toi chaque fois si l\'énoncé parle de convergence simple ou uniforme, de fonction continue ou seulement réglée.'
  });

  const rieOrdre = () => pick([
    () => preuve('intégrale nulle d\'une fonction continue positive', r`Soit $f$ continue et positive sur $[a ; b]$ avec $\int_a^b f = 0$. On veut démontrer que $f$ est nulle.`, [
      r`On suppose, par l'absurde, qu'il existe $x_0 \in [a ; b]$ tel que $f(x_0) > 0$.`,
      r`Par continuité en ce point $x_0$, il existe un segment $[c ; d] \subset [a ; b]$, avec $c < d$, sur lequel $f \ge \frac{f(x_0)}{2}$.`,
      r`Comme $f$ est positive en dehors de $[c ; d]$, on a $\int_a^b f \ge \int_c^d f$.`,
      r`Cette dernière intégrale est au moins égale à $(d - c)\,\frac{f(x_0)}{2}$, qui est strictement positif.`,
      r`Donc $\int_a^b f > 0$, ce qui contredit l'hypothèse $\int_a^b f = 0$.`
    ], r`La continuité donne tout un segment où $f$ est grande ; la positivité empêche les autres aires de compenser.`),
    () => preuve('échanger limite et intégrale sur un segment', r`Soit $(f_n)$ une suite de fonctions réglées qui converge uniformément vers $f$ sur $[a ; b]$. On veut démontrer que $\int_a^b f_n \to \int_a^b f$.`, [
      r`Soit $\varepsilon > 0$. Par convergence uniforme, il existe $N$ tel que $\|f_n - f\|_\infty \le \varepsilon$ pour $n \ge N$.`,
      r`Pour un tel $n$, on a donc $|f_n(t) - f(t)| \le \varepsilon$ pour **tout** $t \in [a ; b]$.`,
      r`On intègre cette inégalité entre $a$ et $b$ : $\int_a^b |f_n - f| \le \varepsilon(b - a)$.`,
      r`L'écart $\left|\int_a^b f_n - \int_a^b f\right|$ est inférieur à cette intégrale, donc à $\varepsilon(b - a)$.`,
      r`Comme $\varepsilon$ est aussi petit qu'on veut, cet écart tend vers $0$.`
    ], r`La longueur $b - a$ est finie : c'est ce qui fait fonctionner la preuve, et elle échoue sur $[0 ; +\infty[$.`),
    () => preuve('théorème fondamental de l\'analyse', r`Soit $f$ continue sur un intervalle $I$, $a \in I$ et $F(x) = \int_a^x f$. On veut démontrer que $F'(x_0) = f(x_0)$ pour $x_0 \in I$.`, [
      r`Soit $h \neq 0$ avec $x_0 + h \in I$. Par la relation de Chasles, $F(x_0 + h) - F(x_0) = \int_{x_0}^{x_0 + h} f(t)\, dt$.`,
      r`On retranche $h f(x_0) = \int_{x_0}^{x_0 + h} f(x_0)\, dt$ : l'écart devient $\int_{x_0}^{x_0 + h} \big(f(t) - f(x_0)\big)\, dt$.`,
      r`Soit $\varepsilon > 0$. Par continuité de $f$ en $x_0$, la fonction à intégrer est inférieure à $\varepsilon$ en valeur absolue dès que $h$ est assez petit.`,
      r`Avec cette majoration, l'écart est au plus $\varepsilon\,|h|$ en valeur absolue.`,
      r`On divise par $|h|$ : le taux d'accroissement de $F$ est à une distance au plus $\varepsilon$ de $f(x_0)$. Donc $F'(x_0) = f(x_0)$.`
    ], r`On compare toujours le taux d'accroissement à sa limite supposée, en l'écrivant lui aussi comme une intégrale.`),
    () => preuve('première formule de la moyenne', r`Soient $f$ continue et $g$ réglée positive sur $[a ; b]$, avec $\int_a^b g > 0$. On veut trouver $c \in [a ; b]$ tel que $\int_a^b fg = f(c)\int_a^b g$.`, [
      r`$f$ est continue sur un segment : elle a un minimum $m$ et un maximum $M$, qui sont atteints.`,
      r`On multiplie l'encadrement $m \le f(t) \le M$ par $g(t) \ge 0$, puis on intègre : $m\int_a^b g \le \int_a^b fg \le M\int_a^b g$.`,
      r`On divise par $\int_a^b g > 0$ : le quotient $q = \frac{\int_a^b fg}{\int_a^b g}$ est compris entre $m$ et $M$.`,
      r`D'après le théorème des valeurs intermédiaires, $f$ prend cette valeur $q$ en un point $c$.`,
      r`L'égalité $f(c) = q$ s'écrit $\int_a^b fg = f(c)\int_a^b g$.`
    ], r`Chaque hypothèse sert une fois : le signe de $g$ pour intégrer l'encadrement, la continuité de $f$ pour trouver $c$.`)
  ])();

  const rieTaylor = () => {
    const k = rnd(1, 6), n = rnd(1, 3), x = rnd(1, 3), sg = (n + 1) % 2 ? -1 : 1, R = sim(k * sg * x ** (n + 1), 1 + x), al = (i) => k * (i % 2 ? -1 : 1);
    let P = 0; for (let i = 0; i <= n; i++) P += al(i) * x ** i;
    const der = ['', "f'", "f''", 'f^{(3)}', 'f^{(4)}'][n + 1], poids = n === 1 ? `(${x} - t)` : r`\frac{(${x} - t)^${n}}{${n === 2 ? 2 : 6}}`;
    return exo({
      title: 'Calculer un reste intégral sans intégrer', skill: 'Utiliser la formule de Taylor avec reste intégral',
      statement: r`Soit $f(t) = \frac{${k}}{1 + t}$ sur $[0 ; ${x}]$. À l'aide de la formule de Taylor avec reste intégral, calculer
$$R = \int_0^{${x}} ${poids}\,${der}(t)\, dt.$$

*Écrire un entier ou une fraction irréductible.*`,
      answer: rq(R), placeholder: 'Entier ou fraction',
      hint1: r`Cette intégrale est l'écart entre $f(${x})$ et la valeur en $${x}$ d'un polynôme de Taylor de $f$ en $0$ : de quel degré ?`, hint2: r`La formule est $f(x) = \sum_{j=0}^{${n}} \frac{f^{(j)}(0)}{j!}x^j + \int_0^x ${n === 1 ? '(x - t)' : r`\frac{(x - t)^{${n}}}{${n}!}`}\,${der}(t)\, dt$, avec ici $\frac{f^{(j)}(0)}{j!} = ${k === 1 ? '' : r`${k} \times `}(-1)^j$.`,
      solution: r`La formule de Taylor avec reste intégral, à l'ordre $${n}$ en $0$, donne $R = f(${x}) - P(${x})$, où $P$ est le polynôme de Taylor de degré $${n}$.

Comme $\frac{1}{1 + t} = 1 - t + t^2 - \dots$ au voisinage de $0$, on a $P(t) = ${lin([0, 1, 2, 3].slice(0, n + 1).map(al), ['', 't', 't^2', 't^3'])}$, et $P(${x}) = ${P}$.

Donc $R = ${fq(sim(k, 1 + x))} - ${par(P)} = ${fq(R)}$.

**Contrôle du signe.** $${der}$ est ${sg < 0 ? 'négative' : 'positive'} sur $[0 ; ${x}]$ et le facteur devant est positif : $R$ est bien ${sg < 0 ? 'négatif' : 'positif'}.`
    });
  };

  const rieRecurrence = () => {
    const kind = rnd(0, 2), n = rnd(2, 4), c = rnd(1, 4);
    // I_n = A e + B (kind 0 et 1), I_n = A + B/e (kind 2)
    let A = 1, B = -1; const tab = [[A, B]];
    for (let j = 1; j <= n; j++) { if (kind === 2) { A = j * A; B = j * B - 1; } else { A = 1 - j * A; B = -j * B; } tab.push([A, B]); }
    const f = ['x^n e^x', r`(\ln x)^n`, 'x^n e^{-x}'][kind], bo = kind === 1 ? ['1', 'e'] : ['0', '1'], ecr = ([a, b]) => (kind === 2 ? r`${a} - \frac{${-b}}{e}` : lin([a, b], ['e', '']));
    const rel = kind === 2 ? r`I_n = n\,I_{n-1} - \frac{1}{e}` : r`I_n = e - n\,I_{n-1}`;
    return exo({
      title: 'Suite d\'intégrales : établir et utiliser une récurrence', skill: 'Trouver une relation de récurrence par parties',
      statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = \int_{${bo[0]}}^{${bo[1]}} ${f}\, dx$. Il existe des entiers $a$ et $b$ tels que
$$${co(c)}I_{${n}} = ${kind === 2 ? r`a + \frac{b}{e}` : 'a\\,e + b'}.$$

**Donner le couple $(a ; b)$.**`,
      answer: rep([c * tab[n][0], c * tab[n][1]]), placeholder: 'Ex. : (3 ; -5)',
      hint1: kind === 1 ? r`Intègre par parties en dérivant $(\ln x)^n$ et en intégrant $1$.` : r`Intègre par parties en dérivant $x^n$ et en intégrant l'exponentielle.`, hint2: r`Tu dois trouver $${rel}$ pour $n \ge 1$. Calcule $I_0$, puis avance pas à pas.`,
      solution: r`**Récurrence.** Pour $n \ge 1$, une intégration par parties donne
$$${kind === 0 ? r`I_n = \big[x^n e^x\big]_0^1 - n\int_0^1 x^{n-1}e^x\, dx = e - n\,I_{n-1}` : kind === 1 ? r`I_n = \big[x(\ln x)^n\big]_1^e - n\int_1^e (\ln x)^{n-1}\, dx = e - n\,I_{n-1}` : r`I_n = \big[-x^n e^{-x}\big]_0^1 + n\int_0^1 x^{n-1}e^{-x}\, dx = n\,I_{n-1} - \frac{1}{e}`}.$$

**Calcul.** ${tab.map((t, j) => `$I_${j} = ${ecr(t)}$`).join(', puis ')}.

${c === 1 ? 'Donc' : `On multiplie par $${c}$ :`} $a = ${c * tab[n][0]}$ et $b = ${c * tab[n][1]}$.

**Contrôle.** La fonction intégrée est positive sur l'intervalle : $I_{${n}}$ doit être positif. Vérifie-le avec $e \approx 2{,}718$.`
    });
  };

  const rieCachee = () => {
    const s = rnd(1, 4), a = rnd(-2, 3), b = 2 * rnd(-3, 3), c = rnd(-5, 6), v = 2 * a * s * s + 3 * b / 2 * s + c;
    if (!a && !b) return rieCachee();
    return exo({
      title: 'Retrouver une fonction à partir de son intégrale', skill: 'Dériver une intégrale à borne variable',
      statement: r`Soit $f$ une fonction continue sur $[0 ; +\infty[$ telle que, pour tout $x \ge 0$,
$$\int_0^{x^2} f(t)\, dt = ${lin([a, b, c], ['x^4', 'x^3', 'x^2'])}.$$

**Calculer $f(${s * s})$.**`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Dérive les deux membres par rapport à $x$, sans oublier la borne $x^2$.', hint2: r`La dérivée du membre de gauche est $2x\,f(x^2)$. Quelle valeur de $x$ donne $f(${s * s})$ ?`,
      solution: r`$f$ est continue, donc le membre de gauche est dérivable : sa dérivée est la dérivée de la borne, $2x$, multipliée par la valeur de $f$ à la borne, $f(x^2)$. On dérive l'égalité :
$$2x\,f(x^2) = ${lin([4 * a, 3 * b, 2 * c], ['x^3', 'x^2', 'x'])}.$$

Pour $x > 0$, on divise par $2x$ : $f(x^2) = ${lin([2 * a, 3 * b / 2, c], ['x^2', 'x', ''])}$.

Avec $x = ${s}$, on obtient $f(${s * s}) = ${v}$.`
    });
  };

  Object.assign(G, {
    'complement_L2-SER'(tier) {
      return tire(tier, {
        1: [serPartielles, serResteGeo, serLambda, serGraphique],
        2: [serExp, serComplexe, serExposant, serDalembert, serSemi],
        3: [serDL, serEncadrer, serErreur, serManque, serJuger, serOrdre],
        4: [serCoefs, serEquivReste, serCorriger, serDouble, serOrdre]
      });
    },
    'complement_L2-RIE'(tier) {
      return tire(tier, {
        1: [rieNorme, rieEncadrer, rieFigure],
        2: [rieEscalier, riePoint, rieDistance, rieReglees],
        3: [rieUniforme, rieBosse, rieRectangles, rieErreur, rieManque, rieJuger, rieOrdre],
        4: [rieTaylor, rieRecurrence, rieCachee, rieOrdre]
      });
    }
  });

  /** Même message pour toute autre ligne : il ne dit pas où est l'erreur, et les règles communes (« il reste à prendre la racine carrée ») se taisent */
  const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
  /** « Trouver l'erreur » : banque de { i: énoncé, l: lignes, k: rang de la ligne fausse, p: raison, c: travail corrigé } */
  const erreur = (sujet, competence, banque, indice, indice2) => {
    // Raisonnement repris en cours de route : j premières lignes, justes, données comme vérifiées ; le rang de la ligne fausse varie ainsi d'un tirage à l'autre
    const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
    return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
  };
  /** Banque d'affirmations à propositions vraies et fausses : j vraies, 4 - j fausses */
  const reperer = (o, oui, non) => {
    const j = rnd(1, 3);
    return G._multiQuestion({ titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2, propositions: melange(oui.map(([t, p]) => propo(t, true, p))).slice(0, j).concat(melange(non.map(([t, p]) => propo(t, false, p))).slice(0, 4 - j)) });
  };
  /** Multiple de pi : « \pi », « 3\pi », « \frac{3\pi}{4} » */
  const pis = (a, x = r`\pi`) => (a[1] === 1 ? `${co(a[0])}${x}` : `${a[0] < 0 ? '-' : ''}\\frac{${co(Math.abs(a[0]))}${x}}{${a[1]}}`);
  const INF = r`+\infty`;

  // ===================================================================== L2-ING : intégrales généralisées
  const ingReperer = () => {
    const p = pick([[2, 1], [3, 1], [3, 2], [4, 3], [5, 2]]), s = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), P = pick([[2, 1], [3, 2], [4, 3], [3, 1]]), S = pick([[1, 2], [2, 3], [3, 4]]), k = rnd(1, 7), a = rnd(2, 5);
    const f = (x) => (x[1] === 1 ? `t^${x[0]}` : `t^{${x[0]}/${x[1]}}`);
    return reperer({
      titre: 'Repérer les intégrales convergentes', competence: 'Utiliser les intégrales de référence',
      sujet: 'Quelles intégrales convergent ?',
      indice: 'Pour chaque intégrale, repère la borne qui pose problème : une borne infinie, ou un point où la fonction n\'est pas bornée.',
      indice2: r`$\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$. En $0$, c'est l'inverse : il faut $\alpha < 1$.`
    }, [
      [r`$\int_{1}^{+\infty} \frac{1}{${f(p)}}\, dt$`, r`Intégrale de Riemann en $+\infty$ avec $\alpha = ${fq(p)} > 1$.`],
      [r`$\int_{0}^{1} \frac{1}{${f(s)}}\, dt$`, r`Intégrale de Riemann en $0$ avec $\alpha = ${fq(s)} < 1$.`],
      [r`$\int_{0}^{+\infty} e^{-${a}t}\, dt$`, r`Elle vaut $\frac{1}{${a}}$.`],
      [r`$\int_{0}^{1} \ln(t)\, dt$`, r`Une primitive est $t\ln(t) - t$, qui a une limite finie en $0$. L'intégrale vaut $-1$.`],
      [r`$\int_{0}^{+\infty} \frac{1}{t^2 + ${k}}\, dt$`, r`Pas de problème en $0$, et la fonction est équivalente à $\frac{1}{t^2}$ en $+\infty$.`]
    ], [
      [r`$\int_{1}^{+\infty} \frac{1}{${f(S)}}\, dt$`, r`Intégrale de Riemann en $+\infty$ avec $\alpha = ${fq(S)} \le 1$ : elle diverge.`],
      [r`$\int_{0}^{1} \frac{1}{${f(P)}}\, dt$`, r`Intégrale de Riemann en $0$ avec $\alpha = ${fq(P)} \ge 1$ : elle diverge.`],
      [r`$\int_{1}^{+\infty} \frac{1}{t + ${k}}\, dt$`, r`$\int_1^X \frac{dt}{t + ${k}} = \ln(X + ${k}) - \ln(${k + 1}) \to +\infty$ : elle diverge.`],
      [r`$\int_{0}^{+\infty} \frac{1}{${f(P)}}\, dt$`, r`Elle converge en $+\infty$, mais diverge en $0$, car $${fq(P)} \ge 1$. Il faut les deux.`],
      [r`$\int_{0}^{+\infty} \frac{t}{t^2 + ${k}}\, dt$`, r`La fonction est équivalente à $\frac{1}{t}$ en $+\infty$ : l'intégrale diverge.`]
    ]);
  };

  const ingArctan = () => {
    const a = rnd(1, 6), k = rnd(1, 9), z = rnd(0, 3), p = rnd(1, 4);
    const [b0, b1, den, c, u0, u1] = [
      ['0', INF, `t^2 + ${a * a}`, sim(k, 2 * a), '0', r`\frac{\pi}{2}`], [r`-\infty`, INF, `t^2 + ${a * a}`, sim(k, a), r`-\frac{\pi}{2}`, r`\frac{\pi}{2}`],
      [`${a}`, INF, `t^2 + ${a * a}`, sim(k, 4 * a), r`\frac{\pi}{4}`, r`\frac{\pi}{2}`], [`${-p}`, INF, `t^2 + ${2 * p}t + ${p * p + a * a}`, sim(k, 2 * a), '0', r`\frac{\pi}{2}`]
    ][z], u = z === 3 ? `t + ${p}` : 't', at = a === 1 ? r`\arctan(${u})` : r`\arctan\left(\frac{${u}}{${a}}\right)`;
    return exo({
      title: 'Intégrale avec une arctangente', skill: 'Calculer une intégrale généralisée avec une primitive',
      statement: r`On écrit $I = \int_{${b0}}^{${b1}} \frac{${k}}{${den}}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: z === 3 ? r`Écris le dénominateur sous la forme $(${u})^2 + ${a * a}$.` : r`Quelle fonction a pour dérivée $\frac{1}{t^2 + ${a * a}}$ ?`, hint2: r`Une primitive de $\frac{1}{u^2 + a^2}$ est $\frac{1}{a}\arctan\left(\frac{u}{a}\right)$, et $\arctan$ tend vers $\frac{\pi}{2}$ en $+\infty$.`,
      solution: r`${z === 3 ? r`On a $${den} = (${u})^2 + ${a * a}$. ` : ''}Une primitive de $\frac{${k}}{${den}}$ est $${cf(sim(k, a))}${at}$.

L'arctangente vaut $${u0}$ ${z === 1 ? 'à la limite ' : ''}en bas et tend vers $${u1}$ en haut. L'intégrale converge et
$$I = ${fq(sim(k, a))} \times \left(${u1} ${u0 === '0' ? '- 0' : u0[0] === '-' ? r`+ \frac{\pi}{2}` : `- ${u0}`}\right) = ${pis(c)}.$$

Donc $c = ${fq(c)}$.`
    });
  };

  const ingAire = () => {
    const c = rnd(1, 4), a = rnd(1, 3), p = rnd(2, 4), k = c * a ** p, I = sim(c * a * p, p - 1), P = plan(0, 8, 0, 5, 40, 30), pts = [];
    for (let t = a; t <= 8.001; t += 0.1) pts.push([P.X(t), P.Y(k / t ** p)]);
    const fig = svg(P.w, P.h, `Courbe d'une fonction f positive. De t = 0 à t = ${a}, c'est un segment horizontal à la hauteur ${c}. Ensuite, la courbe descend et se rapproche de l'axe des abscisses. L'aire sous la courbe est colorée.`,
      P.body + aire([[P.X(0), P.Y(0)], [P.X(0), P.Y(c)], ...pts, [P.X(8), P.Y(0)]]) + trace([[P.X(0), P.Y(c)], ...pts]));
    return exo({
      title: 'Aire sous une courbe jusqu\'à l\'infini', skill: 'Découper une intégrale généralisée avec la relation de Chasles',
      statement: r`La fonction $f$ est constante sur $[0 ; ${a}]$ (lire sa valeur sur la figure), puis $f(t) = \frac{${k}}{t^${p}}$ pour $t \ge ${a}$.${fig}**Calculer $\int_{0}^{+\infty} f(t)\, dt$.**`,
      answer: rq(I), placeholder: 'Entier ou fraction',
      hint1: r`Coupe l'intégrale en $t = ${a}$. La première partie est l'aire d'un rectangle.`, hint2: r`Sur $[${a} ; +\infty[$, une primitive de $\frac{1}{t^${p}}$ est $${p === 2 ? r`-\frac{1}{t}` : r`-\frac{1}{${p - 1}\,t^${p - 1}}`}$.`,
      solution: r`**Rectangle.** $\int_0^{${a}} f = ${a} \times ${c} = ${a * c}$.

**Partie infinie.** $\int_{${a}}^{+\infty} \frac{${k}}{t^${p}}\, dt = \frac{${k}}{${p === 2 ? a : r`${p - 1} \times ${pui(a, p - 1)}`}} = ${ff(k, (p - 1) * a ** (p - 1))}$. Elle converge car $${p} > 1$.

**Total.** $${a * c} + ${ff(k, (p - 1) * a ** (p - 1))} = ${fq(I)}$.

Le domaine coloré est illimité vers la droite, et pourtant son aire est finie.`
    });
  };

  const ingBorne = () => {
    const p = rnd(2, 4), A = rnd(2, 6), j = rnd(1, 5), c = (p - 1) * j, v = sim(j, A ** (p - 1));
    return exo({
      title: 'Trouver la borne d\'une intégrale', skill: 'Calculer un reste d\'intégrale convergente',
      statement: r`Soit $A > 0$ tel que
$$\int_{A}^{+\infty} \frac{${c}}{t^${p}}\, dt = ${fq(v)}.$$

**Que vaut $A$ ?**`,
      answer: String(A), placeholder: 'Un entier',
      hint1: r`Calcule d'abord l'intégrale en fonction de $A$.`, hint2: r`Une primitive de $\frac{${c}}{t^${p}}$ est $-\frac{${j}}{${pui('t', p - 1)}}$, qui tend vers $0$ en $+\infty$.`,
      solution: r`$$\int_A^{X} \frac{${c}}{t^${p}}\, dt = \frac{${j}}{${pui('A', p - 1)}} - \frac{${j}}{${pui('X', p - 1)}} \longrightarrow \frac{${j}}{${pui('A', p - 1)}} \text{ quand } X \to +\infty.$$

On résout $\frac{${j}}{${pui('A', p - 1)}} = ${fq(v)}$, avec $A > 0$ : ${p === 2 ? '' : `$${pui('A', p - 1)} = ${A ** (p - 1)}$, donc `}$A = ${A}$.

Plus $A$ est grand, plus ce reste est petit : il tend vers $0$, car l'intégrale converge.`
    });
  };

  const ingIPP = () => {
    const z = rnd(0, 1), p = z ? rnd(1, 5) : rnd(2, 5), a = rnd(1, 6), b = rnd(-5, 6), n = z ? p + 1 : p - 1;
    const v = z ? plus([-a, n * n], [b, n]) : plus([a, n * n], [b, n]), f = `${co(a)}\\ln(t)${b ? ` ${pm(b)}` : ''}`, P = z ? pui('t', p) : `t^${p}`;
    const F = z ? (b ? `${P}(${f})` : `${co(a)}${P}\\ln(t)`) : r`\frac{${f}}{${P}}`, w = z ? r`\frac{t^${n}}{${n}}` : n === 1 ? r`-\frac{1}{t}` : r`-\frac{1}{${n}t^${n}}`;
    return exo({
      title: 'Intégration par parties avec un logarithme', skill: 'Intégrer par parties sur un intervalle ouvert',
      statement: r`Justifier la convergence, puis **calculer** $I = \int_{${z ? 0 : 1}}^{${z ? 1 : INF}} ${F}\, dt$.`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Dérive le logarithme et intègre la puissance de $t$ : prends $u = ${f}$ et $v = ${w}$.`, hint2: r`Le produit $uv$ tend vers $0$ en $${z ? '0' : INF}$ (croissances comparées). Il reste à intégrer $u'v$, une simple puissance.`,
      solution: r`**Convergence.** ${z ? r`Le seul problème est en $0$, où $t^${p === 1 ? '{1}' : p}\ln(t) \to 0$ : la fonction se prolonge par continuité.`.replace('t^{1}', 't') : r`En $+\infty$, $t^{\gamma} \times ${F} \to 0$ dès que $1 < \gamma < ${p}$ : l'intégrale converge.`}

**Calcul.** On intègre par parties avec $u = ${f}$ et $v = ${w}$, puis $u'v = ${z ? r`\frac{${co(a)}${pui('t', n - 1)}}{${n}}` : r`-\frac{${a}}{${n === 1 ? '' : n}t^${p}}`}$ :

• le crochet $\big[uv\big]$ vaut $${z ? r`${fq(sim(b, n))} - 0 = ${fq(sim(b, n))}` : r`0 - ${parf(sim(-b, n))} = ${fq(sim(b, n))}`}$ ;

• $-\int u'v = ${z ? r`-\frac{${a}}{${n}} \times \frac{1}{${n}}` : r`\frac{${a}}{${n}} \times \frac{1}{${n}}`} = ${fq(sim(z ? -a : a, n * n))}$.

Au total, $I = ${fq(v)}$.`
    });
  };

  const ingZero = () => {
    const c = rnd(1, 5), ct = `${co(c)}t`;
    const [e, o, eq] = pick([
      [r`\sin(${ct})`, [1, 1], ct], [r`1 - \cos(${ct})`, [2, 1], `${cf(sim(c * c, 2))}t^2`], [r`e^{${ct}} - 1`, [1, 1], ct], [r`\ln(1 + ${co(c)}t^2)`, [2, 1], `${co(c)}t^2`],
      [r`${ct} - \sin(${ct})`, [3, 1], `${cf(sim(c ** 3, 6))}t^3`], [r`\sin(${co(c)}\sqrt{t})`, [1, 2], r`${co(c)}\sqrt{t}`], [r`1 - \cos(${co(c)}\sqrt{t})`, [1, 1], `${cf(sim(c * c, 2))}t`],
      [r`e^{${ct}} - 1 - ${ct}`, [2, 1], `${cf(sim(c * c, 2))}t^2`], [r`\sqrt{1 + ${ct}} - 1`, [1, 1], r`\frac{${ct}}{2}`], [r`\ln(1 + ${co(c)}\sqrt{t})`, [1, 2], r`${co(c)}\sqrt{t}`]
    ]), m = plus(o, [1, 1]);
    return exo({
      title: 'Exposant limite en zéro', skill: 'Trouver un équivalent en $0$, puis comparer à une intégrale de Riemann',
      statement: r`Soit $\alpha \in \mathbb{R}$. L'intégrale $\int_{0}^{1} \frac{${e}}{t^\alpha}\, dt$ converge si et seulement si $\alpha < m$.

**Que vaut $m$ ?**`,
      answer: rq(m), placeholder: 'Entier ou fraction',
      hint1: r`La seule borne à étudier est $0$. Cherche un équivalent du numérateur quand $t \to 0$.`, hint2: r`Le numérateur est équivalent à $${eq}$. Rappel : $\int_0^1 \frac{dt}{t^\beta}$ converge si et seulement si $\beta < 1$.`,
      solution: r`Quand $t \to 0$, un développement limité donne $${e} \sim ${eq}$, positif sur un intervalle $]0 ; \varepsilon]$.

La fonction est donc équivalente à une constante strictement positive fois $\frac{1}{t^{\beta}}$, avec $\beta = \alpha - ${fq(o)}$.

L'intégrale converge si et seulement si $\beta < 1$, c'est-à-dire $\alpha < ${fq(o)} + 1 = ${fq(m)}$.

Remarque : la condition dépasse $\alpha < 1$, car le numérateur s'annule en $0$ et compense une partie du dénominateur.`
    });
  };

  const ingElements = () => {
    const c = rnd(0, 3), a = rnd(c ? 0 : 1, 4), b = a + rnd(1, 5), q = sim(c + b, c + a), A = a ? `(t + ${a})` : 't', Ai = a ? `t + ${a}` : 't';
    return exo({
      title: 'Éléments simples et logarithme', skill: 'Calculer une intégrale de fraction rationnelle',
      statement: r`L'intégrale $I = \int_{${c}}^{+\infty} \frac{1}{${A}(t + ${b})}\, dt$ s'écrit $I = \frac{\ln(q)}{${b - a}}$${b - a === 1 ? r`, c'est-à-dire $I = \ln(q)$` : ''}, où $q$ est un nombre rationnel.

**Que vaut $q$ ?**`.replace(r`$I = \frac{\ln(q)}{1}$, c'est-à-dire $I = \ln(q)$`, r`$I = \ln(q)$`),
      answer: rq(q), placeholder: 'Entier ou fraction',
      hint1: r`Décompose la fraction : $\frac{1}{${A}(t + ${b})} = ${b - a === 1 ? r`\frac{1}{${Ai}} - \frac{1}{t + ${b}}` : r`\frac{1}{${b - a}}\left(\frac{1}{${Ai}} - \frac{1}{t + ${b}}\right)`}$.`, hint2: r`Sur $[${c} ; X]$, regroupe les deux logarithmes en un seul **avant** de faire tendre $X$ vers $+\infty$.`,
      solution: r`**Primitive.** D'après la décomposition en éléments simples, une primitive est $${b - a === 1 ? '' : r`\frac{1}{${b - a}}`}\ln\left(\frac{${Ai}}{t + ${b}}\right)$.

**Limite.** Quand $X \to +\infty$, $\frac{${Ai.replace('t', 'X')}}{X + ${b}} \to 1$, et son logarithme tend vers $0$.

**Résultat.** $I = -${b - a === 1 ? '' : r`\frac{1}{${b - a}}`}\ln\left(\frac{${c + a}}{${c + b}}\right)$, donc $q = \frac{${c + b}}{${c + a}}${G.gcd(c + a, c + b) > 1 || c + a === 1 ? ` = ${fq(q)}` : ''}$.

Attention : séparer en deux intégrales est interdit, car $\int \frac{dt}{${Ai}}$ et $\int \frac{dt}{t + ${b}}$ divergent en $+\infty$.`
    });
  };

  const ingAmorti = () => {
    const a = rnd(1, 5), b = rnd(1, 5), s = rnd(0, 1), k = rnd(1, 6), D = a * a + b * b, v = sim(k * (s ? b : a), D), f = s ? r`\sin` : r`\cos`;
    return exo({
      title: 'Sinusoïde amortie', skill: 'Calculer une intégrale avec deux intégrations par parties ou en passant par $\\mathbb{C}$',
      statement: r`**Calculer $I = \int_{0}^{+\infty} ${co(k)}e^{-${co(a)}t}${f}(${co(b)}t)\, dt$.**`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Écris $${f}(${co(b)}t)$ comme la partie ${s ? 'imaginaire' : 'réelle'} de $e^{${co(b)}it}$.`, hint2: r`$\int_0^{+\infty} e^{-(${a} - ${co(b)}i)t}\, dt = \frac{1}{${a} - ${co(b)}i}$. Multiplie en haut et en bas par le conjugué.`,
      solution: r`**Convergence.** La fonction est majorée en valeur absolue par $${co(k)}e^{-${co(a)}t}$, d'intégrale finie : la convergence est absolue.

**Calcul.** On passe en complexe : $\int_0^{+\infty} e^{-(${a} - ${co(b)}i)t}\, dt = \frac{1}{${a} - ${co(b)}i} = \frac{${a} + ${co(b)}i}{${a}^2 + ${b}^2}$, car $\left|e^{-(${a} - ${co(b)}i)X}\right| = e^{-${co(a)}X} \to 0$.

On prend la partie ${s ? 'imaginaire' : 'réelle'}${k > 1 ? r` et on multiplie par $${k}$` : ''} : $I = ${fq(v)}$.`
    });
  };

  const ingChangement = () => {
    const z = rnd(0, 2), a = rnd(1, 6), k = rnd(1, 9), p = rnd(2, 6), T = `t^${p - 1}`.replace('t^1', 't');
    const [b0, F, c, u, J, w] = [
      ['0', r`\frac{${k}}{\sqrt{t}\,(t + ${a * a})}`, sim(k, a), r`\sqrt{t}`, r`\int_0^{+\infty} \frac{${2 * k}}{u^2 + ${a * a}}\, du`, r`$t = u^2$ et $dt = 2u\, du$`],
      ['0', r`\frac{${k === 1 ? '' : k}${T}}{1 + t^${2 * p < 10 ? 2 * p : `{${2 * p}}`}}`, sim(k, 2 * p), `t^${p}`, r`\int_0^{+\infty} \frac{${ff(k, p)}}{1 + u^2}\, du`, r`$du = ${p}${T}\, dt$`],
      [r`-\infty`, r`\frac{${k === 1 ? '' : k}e^t}{e^{2t} + ${a * a}}`, sim(k, 2 * a), 'e^t', r`\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du`, r`$du = e^t\, dt$ ; $u$ va de $0$ à $+\infty$`]
    ][z];
    return exo({
      title: 'Choisir un changement de variable', skill: 'Ramener une intégrale à une arctangente',
      statement: r`On écrit $I = \int_{${b0}}^{+\infty} ${F}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: 'Cherche une nouvelle variable $u$ dont la dérivée apparaît déjà dans la fonction, à une constante près.', hint2: r`Pose $u = ${u}$. Tu dois arriver à une fonction de la forme $\frac{C}{u^2 + a^2}$.`,
      solution: r`On pose $u = ${u}$, changement de variable de classe $\mathcal{C}^1$ et strictement croissant : ${w}. L'intégrale $I$ est de même nature que la nouvelle, et
$$I = ${J}.$$

Une primitive de $\frac{1}{u^2 + a^2}$ est $\frac{1}{a}\arctan\left(\frac{u}{a}\right)$, donc $\int_0^{+\infty} \frac{du}{u^2 + a^2} = \frac{\pi}{2a}$, avec ici $a = ${z === 1 ? 1 : a}$.

On obtient $I = ${pis(c)}$, donc $c = ${fq(c)}$.`
    });
  };

  const ingExposants = () => {
    const a = pick([[1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [4, 1]]), T = a[1] === 1 ? pui('t', a[0]) : a[0] === 1 ? r`\sqrt{t}` : r`t\sqrt{t}`, k = rnd(1, 5), c = rnd(1, 4), U = `${co(k)}${T}`;
    const [e, z, inf, sup] = pick([
      [r`\arctan(${U})`, [0, 1], r`\frac{\pi}{2}`, ''], [r`1 - e^{-${U}}`, [0, 1], '1', ''], [r`\ln(1 + ${U})`, [0, 1], null, ''], [r`\frac{${U}}{${T} + ${c}}`, [0, 1], `${k}`, 'f'], [r`\frac{${U}}{${a[1] === 1 ? `(t + ${c})^${a[0] + 1}` : `(t + ${c})^2`}}`, a[1] === 1 ? [-1, 1] : moins(a, [2, 1]), 'p', 'f']
    ]), lo = plus(z, [1, 1]), hi = plus(a, [1, 1]);
    return exo({
      title: 'Intervalle des exposants qui font converger', skill: 'Étudier séparément chaque borne',
      statement: r`Soit $\alpha \in \mathbb{R}$. **Pour quels réels $\alpha$ l'intégrale $\int_{0}^{+\infty} \frac{1}{t^\alpha} \times ${sup ? e : r`\big(${e}\big)`}\, dt$ converge-t-elle ?**

*Écrire un intervalle, par exemple $]1 ; 5/2[$.*`,
      answer: `]${rq(lo)};${rq(hi)}[`, answerType: 'intervalle', placeholder: 'Ex. : ]1 ; 5/2[',
      hint1: r`Coupe l'intégrale en $1$ : une condition vient de la borne $0$, une autre de la borne $+\infty$.`, hint2: r`En $0$, le facteur de $\frac{1}{t^\alpha}$ est équivalent à une constante fois $${T}$. En $+\infty$, ${inf === null ? 'il croît comme $\\ln(t)$, plus lentement que toute puissance' : inf === 'p' ? `il est équivalent à $${k === 1 ? '' : k + r` \times `}t^{${fq(z)}}$` : `il tend vers $${inf}$`}.`,
      solution: r`**En $0$.** Le facteur de $\frac{1}{t^\alpha}$ est équivalent à une constante strictement positive fois $${T}$, donc la fonction se comporte comme $\frac{1}{t^\beta}$ avec $\beta = \alpha - ${fq(a)}$. Il faut $\beta < 1$, c'est-à-dire $\alpha < ${fq(hi)}$.

**En $+\infty$.** ${inf === null ? r`Le facteur se comporte comme $\ln(t)$, à une constante près. Par comparaison (intégrales de Bertrand), il faut et il suffit que $\alpha > 1$ : pour $\alpha = 1$, $\frac{\ln(t)}{t}$ a une intégrale divergente.` : inf === 'p' ? r`La fonction est équivalente à $${k === 1 ? '' : k + r` \times `}t^{${fq(z)} - \alpha}$. Il faut $\alpha ${pf([-z[0], z[1]])} > 1$, c'est-à-dire $\alpha > ${fq(lo)}$.` : r`Le facteur tend vers $${inf}$ : la fonction se comporte comme $\frac{1}{t^\alpha}$. Il faut $\alpha > 1$.`}

La fonction est positive : ces deux conditions sont nécessaires et suffisantes. L'intégrale converge si et seulement si $\alpha \in {]${fq(lo)} ; ${fq(hi)}[}$.`
    });
  };

  const ingSemi = () => {
    const s = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), p = pick([[3, 2], [4, 3], [2, 1], [5, 4]]), k = rnd(2, 5), c = rnd(1, 6), f = (x) => (x[1] === 1 ? `t^${x[0]}` : `t^{${x[0]}/${x[1]}}`);
    return reperer({
      titre: 'Convergente, mais pas absolument', competence: 'Distinguer convergence absolue et semi-convergence',
      sujet: r`Quelles intégrales sont **semi-convergentes** (convergentes, mais pas absolument convergentes) ?`,
      indice: r`Commence par la valeur absolue : si $\int |f|$ converge, l'intégrale n'est pas semi-convergente.`,
      indice2: r`Pour $0 < \alpha \le 1$, une intégration par parties montre que $\int_1^{+\infty} \frac{\sin(t)}{t^\alpha}\, dt$ converge, mais $\int_1^{+\infty} \frac{|\sin(t)|}{t^\alpha}\, dt$ diverge.`
    }, [
      [r`$\int_{1}^{+\infty} \frac{\sin(t)}{${f(s)}}\, dt$`, r`Elle converge (intégration par parties), mais pas absolument, car $${fq(s)} \le 1$.`],
      [r`$\int_{1}^{+\infty} \frac{\cos(${k}t)}{t}\, dt$`, r`Elle converge (intégration par parties), mais $\int_1^{+\infty} \frac{|\cos(${k}t)|}{t}\, dt$ diverge.`],
      [r`$\int_{1}^{+\infty} \frac{\sin(${k}t)}{t + ${c}}\, dt$`, r`Elle converge (intégration par parties), mais $\int_1^{+\infty} \frac{|\sin(${k}t)|}{t + ${c}}\, dt$ diverge.`],
      [r`$\int_{1}^{+\infty} \cos(t^2)\, dt$`, r`Avec $u = t^2$, elle devient $\int_1^{+\infty} \frac{\cos(u)}{2\sqrt{u}}\, du$, qui est semi-convergente.`]
    ], [
      [r`$\int_{1}^{+\infty} \frac{\sin(t)}{${f(p)}}\, dt$`, r`Elle converge **absolument** : $\left|\frac{\sin(t)}{${f(p)}}\right| \le \frac{1}{${f(p)}}$ et $${fq(p)} > 1$.`],
      [r`$\int_{1}^{+\infty} \frac{\cos(${k}t)}{t^2 + ${c}}\, dt$`, r`Elle converge **absolument** : la valeur absolue est majorée par $\frac{1}{t^2}$.`],
      [r`$\int_{1}^{+\infty} \cos(${k}t)\, dt$`, r`Elle **diverge** : $\frac{\sin(${k}X)}{${k}}$ n'a pas de limite quand $X \to +\infty$.`],
      [r`$\int_{1}^{+\infty} \frac{\sin^2(t)}{t}\, dt$`, r`Elle **diverge** : $\sin^2(t) = \frac{1 - \cos(2t)}{2}$, et le terme $\frac{1}{2t}$ fait diverger l'intégrale.`],
      [r`$\int_{1}^{+\infty} e^{-t}\sin(${k}t)\, dt$`, r`Elle converge **absolument** : la valeur absolue est majorée par $e^{-t}$.`]
    ]);
  };

  const ingErreur = () => erreur('intégrale généralisée', 'Contrôler les hypothèses d\'un calcul d\'intégrale', [
    () => { const [p, q] = pick([[3, 2], [4, 3], [5, 2], [5, 3], [5, 4], [7, 4], [2, 1], [3, 1]]), A = ff(p, q); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{dt}{t^{\alpha}}$ avec $\alpha = ${A}$.`, k: 4, l: [
      r`La fonction est continue et positive sur $]0 ; +\infty[$ : il faut étudier séparément $0$ et $+\infty$.`, r`En $+\infty$, $\alpha > 1$ : l'intégrale $\int_{1}^{+\infty} \frac{dt}{t^{\alpha}}$ converge.`, r`En $0$, la fonction n'est pas bornée : il faut encore étudier $\int_{0}^{1} \frac{dt}{t^{\alpha}}$.`, r`Comme $\alpha > 1$, l'intégrale $\int_{0}^{1} \frac{dt}{t^{\alpha}}$ converge aussi.`, r`Les deux morceaux convergent, donc $I$ converge.`],
    p: r`En $0$, la condition est inversée : $\int_0^1 \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$.`, c: r`$\int_0^1 \frac{dt}{t^{\alpha}}$ diverge pour $\alpha = ${A}$, donc $I$ **diverge**. Aucune valeur de $\alpha$ ne fait converger les deux morceaux à la fois.` }; },
    () => { const k = rnd(1, 6); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{dt}{\sqrt{t}\,(t + ${k * k})}$ en posant $u = \sqrt{t}$.`, k: 4, l: [
      r`La fonction $t \mapsto \sqrt{t}$ est une bijection de classe $\mathcal{C}^1$ de $]0 ; +\infty[$ sur $]0 ; +\infty[$.`, r`On a $t = u^2$, donc $dt = 2u\, du$.`, r`Les bornes restent $0$ et $+\infty$.`, r`Donc $I$ est de même nature que $\int_{0}^{+\infty} \frac{2}{u(u^2 + ${k * k})}\, du$.`, r`Cette fonction est équivalente à $${k === 1 ? r`\frac{2}{u}` : r`\frac{${k % 2 ? 2 : 1}}{${k % 2 ? k * k : k * k / 2}u}`}$ en $0$ : $I$ diverge.`],
    p: r`On a oublié de simplifier par $u$ : $\frac{1}{\sqrt{t}}\, dt = \frac{1}{u} \times 2u\, du = 2\, du$.`, c: r`$I = \int_0^{+\infty} \frac{2}{u^2 + ${k * k}}\, du = \frac{2}{${k}} \times \frac{\pi}{2} = ${k === 1 ? r`\pi` : r`\frac{\pi}{${k}}`}$ : $I$ **converge**.` }; },
    () => { const a = rnd(1, 4); return { i: r`Un étudiant calcule $I = \int_{-${a}}^{${a}} \frac{1}{t^2}\, dt$.`, k: 2, l: [
      r`Une primitive de $\frac{1}{t^2}$ sur $]0 ; +\infty[$, comme sur $]-\infty ; 0[$, est $-\frac{1}{t}$.`, r`Donc $I = \left[-\frac{1}{t}\right]_{-${a}}^{${a}}$.`, r`On trouve $I = -${ff(1, a)} - ${ff(1, a)} = -${ff(2, a)}$.`],
    p: r`La fonction n'est pas bornée en $0$, qui est **dans** l'intervalle : il faut couper en $0$. Le résultat négatif, pour une fonction positive, aurait dû alerter.`, c: r`$\int_0^{${a}} \frac{dt}{t^2}$ est une intégrale de Riemann en $0$, d'exposant $2 \ge 1$ : elle diverge. Donc $I$ **diverge**.` }; },
    () => { const k = rnd(1, 6); return { i: r`Un étudiant étudie $I = \int_{1}^{+\infty} \left(\frac{1}{t} - \frac{1}{t + ${k}}\right) dt$.`, k: 2, l: [
      r`La fonction est continue et positive sur $[1 ; +\infty[$ : seule la borne $+\infty$ est à étudier.`, r`Par linéarité, $I = \int_{1}^{+\infty} \frac{dt}{t} - \int_{1}^{+\infty} \frac{dt}{t + ${k}}$.`, r`Or l'intégrale $\int_{1}^{+\infty} \frac{dt}{t}$ diverge.`, r`Donc $I$ diverge.`],
    p: r`La linéarité ne s'applique qu'à des intégrales **convergentes**. Ici, les deux morceaux divergent, et leurs divergences se compensent.`, c: r`La fonction vaut $\frac{${k}}{t(t + ${k})} \sim \frac{${k}}{t^2}$ : $I$ converge. On trouve $I = \ln(${k + 1})$.` }; },
    () => { const k = rnd(1, 9); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{1}{\sqrt{t + ${k}}}\, dt$.`, k: 3, l: [
      r`La fonction $f(t) = \frac{1}{\sqrt{t + ${k}}}$ est continue et positive sur $[0 ; +\infty[$.`, r`On a $f(t) \to 0$ quand $t \to +\infty$.`, r`Une fonction positive qui tend vers $0$ a une intégrale convergente, donc $I$ converge.`, r`En particulier, $\int_{X}^{+\infty} f(t)\, dt \to 0$ quand $X \to +\infty$.`],
    p: r`Tendre vers $0$ ne suffit pas : il faut tendre vers $0$ **assez vite**.`, c: r`$f(t) \sim \frac{1}{t^{1/2}}$ en $+\infty$, avec $\frac{1}{2} \le 1$ : par équivalence de fonctions positives, $I$ **diverge**.` }; },
    () => { const k = rnd(1, 9), a = rnd(2, 7); return { i: r`Un étudiant étudie $I = \int_{-\infty}^{+\infty} \frac{${a}t}{t^2 + ${k}}\, dt$.`, k: 3, l: [
      r`La fonction est continue et impaire sur $\mathbb{R}$.`, r`Donc $\int_{-R}^{R} \frac{${a}t}{t^2 + ${k}}\, dt = 0$ pour tout $R > 0$.`, r`En faisant tendre $R$ vers $+\infty$, on conclut que $I$ converge et vaut $0$.`, r`L'intégrale sur $]-\infty ; 0]$ est donc finie, et opposée à l'intégrale sur $[0 ; +\infty[$.`],
    p: r`Les deux bornes doivent être étudiées **séparément**. Une limite prise avec des bornes symétriques ne prouve pas la convergence.`, c: r`En $+\infty$, $\frac{${a}t}{t^2 + ${k}} \sim \frac{${a}}{t}$ : $\int_0^{+\infty}$ diverge, donc $I$ **diverge**.` }; },
    () => { const k = rnd(2, 9); return { i: r`Un étudiant étudie $J = \int_{1}^{+\infty} \frac{|\sin(${k}t)|}{t}\, dt$.`, k: 3, l: [
      r`Pour $t \ge 1$, on a $0 \le \frac{|\sin(${k}t)|}{t} \le \frac{1}{t}$.`, r`L'intégrale $\int_{1}^{+\infty} \frac{dt}{t}$ diverge.`, r`Par comparaison de fonctions positives, $J$ diverge.`, r`La fonction n'est donc pas intégrable sur $[1 ; +\infty[$.`],
    p: r`Être **inférieur** à une fonction d'intégrale divergente ne prouve rien. La conclusion est juste, mais pas l'argument.`, c: r`On minore : $|\sin(x)| \ge \sin^2(x) = \frac{1 - \cos(2x)}{2}$. Or $\int_1^{+\infty} \frac{1 - \cos(${2 * k}t)}{2t}\, dt$ diverge (le terme $\frac{1}{2t}$ diverge, l'autre converge). Donc $J$ **diverge**.` }; }
  ], 'Où la fonction pose-t-elle problème ? Quel théorème chaque ligne utilise-t-elle, et avec quelles hypothèses ?', 'Un théorème de comparaison a un sens : majorer par une fonction d\'intégrale convergente, ou minorer par une fonction d\'intégrale divergente.');

  const ingManque = () => manque([
    { s: r`$f$ et $g$ sont continues sur $[1 ; +\infty[$, $f(t) \sim g(t)$ en $+\infty$ et $\int_1^{+\infty} g$ converge.`, c: r`$\int_1^{+\infty} f$ converge.`, h: [r`$g$ est de signe constant au voisinage de $+\infty$.`, r`$f(t) \to 0$ en $+\infty$.`, r`$f$ et $g$ sont bornées.`, r`$f$ et $g$ sont dérivables.`],
      f: [
        r`Tendre vers $0$ ne dit rien de la convergence : $\frac{\sin(t)}{\sqrt{t}} + \frac{\sin^2(t)}{t}$ tend vers $0$ et son intégrale diverge.`,
        r`$g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t) + \frac{\sin^2(t)}{t}$ sont bornées et équivalentes, mais $\int f$ diverge alors que $\int g$ converge.`,
        r`$g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t) + \frac{\sin^2(t)}{t}$ sont dérivables et équivalentes, mais $\int f$ diverge alors que $\int g$ converge.`
      ],
      p: r`Le critère d'équivalence ne vaut que pour des fonctions de signe constant.

Contre-exemple pour les autres : $g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t)\left(1 + \frac{\sin(t)}{\sqrt{t}}\right) = \frac{\sin(t)}{\sqrt{t}} + \frac{\sin^2(t)}{t}$. Ici $\int g$ converge, mais $\int f$ diverge.` },
    { s: r`$f$ est continue sur $[0 ; +\infty[$ et $\int_0^{+\infty} f$ converge.`, c: r`$f(t) \to 0$ quand $t \to +\infty$.`, h: [r`$f$ a une limite, finie ou infinie, en $+\infty$.`, r`$f$ est positive.`, r`$f$ est bornée.`, r`$f$ est de classe $\mathcal{C}^1$.`],
      f: [
        r`Une fonction positive peut avoir des bosses de hauteur $1$ de plus en plus étroites : l'intégrale converge, mais $f$ ne tend pas vers $0$.`,
        r`Des bosses de hauteur $1$ de plus en plus étroites donnent une fonction bornée, d'intégrale convergente, qui ne tend pas vers $0$.`,
        r`Des bosses étroites peuvent être lisses : une fonction de classe $\mathcal{C}^1$ peut ne pas tendre vers $0$ avec une intégrale convergente.`
      ],
      p: r`Si $f$ avait une limite non nulle, l'intégrale divergerait. Donc, si la limite existe, elle est nulle.

Contre-exemple pour les autres : une fonction nulle, sauf près de chaque entier $n \ge 1$, où elle fait une bosse lisse de hauteur $1$ et de largeur $\frac{1}{2n^2}$. Elle est positive, bornée et de classe $\mathcal{C}^1$, son intégrale converge, et pourtant elle ne tend pas vers $0$.` },
    { s: r`$f$ est continue et décroissante sur $[2 ; +\infty[$, et $t\,f(t) \to 0$ en $+\infty$.`, c: r`$\int_2^{+\infty} f$ converge.`, h: [r`Il existe $\gamma > 1$ tel que $t^\gamma f(t)$ soit bornée.`, r`$f$ est positive.`, r`$f(t) \to 0$ en $+\infty$.`, r`$\sqrt{t}\,f(t) \to 0$ en $+\infty$.`],
      f: [
        r`$f(t) = \frac{1}{t\ln(t)}$ est positive et vérifie les conditions de l'énoncé, mais son intégrale diverge.`,
        r`C'est déjà vrai, puisque $t\,f(t) \to 0$ : cela n'apporte rien.`,
        r`C'est moins fort que $t\,f(t) \to 0$, déjà connu : cela n'apporte rien. Il faut au contraire une puissance de $t$ plus grande.`
      ],
      p: r`Avec un tel $\gamma$, $f(t) = O\left(\frac{1}{t^\gamma}\right)$ : on conclut par comparaison à une intégrale de Riemann.

Contre-exemple pour les autres : $f(t) = \frac{1}{t\ln(t)}$, dont une primitive est $\ln(\ln(t))$. Elle vérifie toutes les autres conditions, et son intégrale diverge.` },
    { s: r`$f$ est continue sur $[1 ; +\infty[$ et la fonction $X \mapsto \int_1^X f(t)\, dt$ est bornée.`, c: r`$\int_1^{+\infty} f$ converge.`, h: [r`$f$ est positive.`, r`$f(t) \to 0$ en $+\infty$.`, r`$f$ est bornée.`, r`$f$ est dérivable.`],
      f: [
        r`$f(t) = \frac{\cos(\ln(t))}{t}$ tend vers $0$, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`,
        r`$f(t) = \frac{\cos(\ln(t))}{t}$ est bornée, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`,
        r`$f(t) = \frac{\cos(\ln(t))}{t}$ est dérivable, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`
      ],
      p: r`Si $f \ge 0$, la fonction $X \mapsto \int_1^X f$ est croissante. Croissante et majorée, elle a une limite finie.

Contre-exemple pour les autres : $f(t) = \frac{\cos(\ln(t))}{t}$. Alors $\int_1^X f = \sin(\ln(X))$ est bornée, mais n'a pas de limite.` },
    { s: r`$f$ est continue sur $]0 ; 1]$ et $t\,f(t) \to 0$ quand $t \to 0$.`, c: r`$\int_0^1 f$ converge.`, h: [r`$\sqrt{t}\,f(t)$ a une limite finie en $0$.`, r`$f$ est positive.`, r`$f$ est décroissante.`, r`$t^2 f(t) \to 0$ quand $t \to 0$.`],
      f: [
        r`$f(t) = \frac{1}{t(1 - \ln(t))}$ est positive et $t\,f(t) \to 0$, mais son intégrale diverge en $0$.`,
        r`$f(t) = \frac{1}{t(1 - \ln(t))}$ est décroissante et $t\,f(t) \to 0$, mais son intégrale diverge en $0$.`,
        r`C'est déjà vrai, puisque $t\,f(t) \to 0$ : près de $0$, il faut une puissance de $t$ plus petite, pas plus grande.`
      ],
      p: r`Si $\sqrt{t}\,f(t)$ a une limite finie, alors $f(t) = O\left(\frac{1}{\sqrt{t}}\right)$ en $0$ : on conclut par comparaison, car $\frac{1}{2} < 1$.

Contre-exemple pour les autres : $f(t) = \frac{1}{t(1 - \ln(t))}$, positive et décroissante sur $]0 ; 1]$. Une primitive est $-\ln(1 - \ln(t))$, qui tend vers $-\infty$ en $0$ : l'intégrale diverge.` }
  ], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', r`Élimine les hypothèses qui ne disent rien de la vitesse ou du signe. Pense à $\frac{1}{t\ln(t)}$, à $\frac{\sin(t)}{\sqrt{t}}$ et à une suite de bosses de plus en plus étroites.`);

  const ingJuger = () => juger({
    titre: 'Intégrales généralisées : juger des affirmations', competence: 'Connaître les énoncés exacts et leurs contre-exemples',
    sujet: r`Les fonctions $f$ et $g$ sont continues sur $[0 ; +\infty[$, à valeurs réelles. « Converger » se rapporte à l'intégrale sur $[0 ; +\infty[$.`,
    vrai: [
      propo(r`Si $\int |f|$ converge, alors $\int f$ converge.`, true, r`La convergence absolue entraîne la convergence.`),
      propo(r`Si $0 \le f \le g$ et si $\int f$ diverge, alors $\int g$ diverge.`, true, r`C'est la contraposée de la comparaison : si $\int g$ convergeait, $\int f$ convergerait.`),
      propo(r`Si $\int f$ converge, alors $\int_x^{+\infty} f \to 0$ quand $x \to +\infty$.`, true, r`Ce reste vaut $\int_0^{+\infty} f - \int_0^x f$, qui tend vers $0$.`),
      propo(r`Si $f$ est positive et décroissante et si $\int f$ converge, alors $f(t) \to 0$.`, true, r`$f$ décroissante et minorée a une limite $\ell \ge 0$. Si $\ell > 0$, alors $f \ge \ell$ et l'intégrale diverge.`),
      propo(r`Si $\int f$ converge et si $\int g$ diverge, alors $\int (f + g)$ diverge.`, true, r`Sinon, $\int g = \int (f + g) - \int f$ convergerait.`),
      propo(r`Si $f(t) \to 1$ en $+\infty$, alors $\int f$ diverge.`, true, r`Pour $t$ assez grand, $f(t) \ge \frac{1}{2}$ : l'intégrale tend vers $+\infty$.`)
    ],
    faux: [
      propo(r`Si $f(t) \to 0$ en $+\infty$, alors $\int f$ converge.`, false, r`Contre-exemple : $f(t) = \frac{1}{1 + t}$.`),
      propo(r`Si $\int f$ converge, alors $f(t) \to 0$ en $+\infty$.`, false, r`Contre-exemple : $f(t) = \sin(t^2)$. C'est une différence importante avec les séries.`),
      propo(r`Si $\int f$ converge, alors $\int f^2$ converge.`, false, r`Contre-exemple : $f(t) = \frac{\sin(t)}{\sqrt{t + 1}}$. Le carré contient le terme $\frac{1}{2(t + 1)}$.`),
      propo(r`Si $f \le g$ et si $\int g$ converge, alors $\int f$ converge.`, false, r`Il manque $f \ge 0$. Contre-exemple : $f = -1$ et $g = 0$.`),
      propo(r`Si $\int (f + g)$ converge, alors $\int f$ et $\int g$ convergent.`, false, r`Contre-exemple : $f = 1$ et $g = -1$.`),
      propo(r`Si $0 \le f \le g$ et si $\int g$ diverge, alors $\int f$ diverge.`, false, r`Contre-exemple : $f = 0$ et $g = 1$.`)
    ],
    indice: r`Teste chaque affirmation sur des fonctions simples : constantes, $\frac{1}{1 + t}$, $e^{-t}$, $\sin(t^2)$.`, indice2: 'Vérifie le sens des inégalités et le signe des fonctions. Une propriété des séries n\'est pas toujours vraie pour les intégrales.'
  });

  const ingOrdre = () => pick([
    () => preuve('la convergence absolue entraîne la convergence', r`Soit $f$ continue sur $[a ; +\infty[$ telle que $\int_a^{+\infty} |f|$ converge. On veut démontrer que $\int_a^{+\infty} f$ converge.`, [
      r`On introduit une fonction positive : $g = f + |f|$.`, r`Pour tout réel $x$, $0 \le x + |x| \le 2|x|$. Donc $0 \le g \le 2|f|$.`,
      r`Par comparaison de fonctions positives, cet encadrement montre que $\int_a^{+\infty} g$ converge.`, r`On revient à $f = g - |f|$ : c'est la différence de deux fonctions d'intégrale convergente, donc $\int_a^{+\infty} f$ converge.`
    ], r`On ajoute $|f|$ pour se ramener à une fonction positive, seul cas où l'on sait comparer.`),
    () => preuve('convergence de l\'intégrale de Dirichlet', r`On veut démontrer que $\int_1^{+\infty} \frac{\sin(t)}{t}\, dt$ converge.`, [
      r`On fixe $X > 1$ et on intègre par parties sur $[1 ; X]$ : on dérive $\frac{1}{t}$ et on intègre $\sin(t)$.`, r`On obtient $\int_1^X \frac{\sin(t)}{t}\, dt = \cos(1) - \frac{\cos(X)}{X} - \int_1^X \frac{\cos(t)}{t^2}\, dt$.`,
      r`Dans cette égalité, on traite d'abord le terme $\frac{\cos(X)}{X}$ : il tend vers $0$ quand $X \to +\infty$.`, r`On traite ensuite l'intégrale de droite : elle converge absolument sur $[1 ; +\infty[$, car $\left|\frac{\cos(t)}{t^2}\right| \le \frac{1}{t^2}$.`,
      r`Tous les termes de droite ont donc une limite finie : l'intégrale de départ converge.`
    ], r`L'intégration par parties échange une convergence délicate, en $\frac{1}{t}$, contre une convergence absolue, en $\frac{1}{t^2}$.`),
    () => preuve('l\'intégrale de Dirichlet ne converge pas absolument', r`On veut démontrer que $\int_\pi^{+\infty} \frac{|\sin(t)|}{t}\, dt$ diverge.`, [
      r`On découpe $[\pi ; N\pi]$ en intervalles $[k\pi ; (k + 1)\pi]$, avec $1 \le k \le N - 1$.`, r`Sur un tel intervalle, $\frac{1}{t} \ge \frac{1}{(k + 1)\pi}$. On sort cette constante de l'intégrale.`,
      r`Il reste l'intégrale de $|\sin(t)|$ sur une demi-période, qui vaut $2$. Chaque morceau est donc au moins égal à $\frac{2}{(k + 1)\pi}$.`, r`On additionne ces minorations pour $k$ de $1$ à $N - 1$ : $\int_\pi^{N\pi} \frac{|\sin(t)|}{t}\, dt \ge \frac{2}{\pi}\sum_{k=1}^{N-1} \frac{1}{k + 1}$.`,
      r`Cette somme tend vers $+\infty$ avec $N$ (série harmonique) : l'intégrale diverge.`
    ], r`Pour prouver une divergence, on minore. Ici, la série harmonique sert de référence.`),
    () => preuve('deux fonctions positives équivalentes', r`Soient $f$ et $g$ continues et strictement positives sur $[a ; +\infty[$, avec $f \sim g$ en $+\infty$. On veut démontrer que leurs intégrales sont de même nature.`, [
      r`Le quotient $\frac{f}{g}$ tend vers $1$ : il existe $c \ge a$ tel que $\frac{1}{2} \le \frac{f(t)}{g(t)} \le 2$ pour $t \ge c$.`, r`On multiplie cet encadrement par $g(t) > 0$ : $\frac{1}{2}\,g(t) \le f(t) \le 2\,g(t)$ pour $t \ge c$.`,
      r`Si $\int_a^{+\infty} g$ converge, l'inégalité de droite montre, par comparaison, que $\int_a^{+\infty} f$ converge.`, r`Réciproquement, si $\int_a^{+\infty} f$ converge, l'inégalité de gauche montre que $\int_a^{+\infty} g$ converge.`,
      r`Les deux implications sont établies : les deux intégrales sont de même nature.`
    ], r`Le signe de $g$ sert à multiplier l'encadrement et à comparer. Sans lui, le résultat est faux.`)
  ])();

  const ingConstante = () => {
    const a = rnd(1, 6), p = rnd(1, 6), q = rnd(1, 9, [p]), R = sim(q, p);
    return exo({
      title: 'Constante qui rend une intégrale convergente', skill: 'Compenser deux divergences, puis calculer l\'intégrale',
      statement: r`Soit $\lambda \in \mathbb{R}$. L'intégrale $\int_{0}^{+\infty} \left(\frac{${co(a)}t}{t^2 + ${p * p}} - \frac{\lambda}{t + ${q}}\right) dt$ converge pour une seule valeur de $\lambda$. Elle vaut alors $${co(a)}\ln(r)$.

**Donner le couple $(\lambda ; r)$.**`,
      answer: rep([a, rq(R)]), placeholder: 'Ex. : (2 ; 5/3)',
      hint1: r`Cherche un équivalent de la parenthèse en $+\infty$, selon la valeur de $\lambda$.`, hint2: r`Calcule sur $[0 ; X]$ et regroupe les logarithmes : $\frac{1}{2}\ln(X^2 + ${p * p}) = \ln\sqrt{X^2 + ${p * p}}$.`,
      solution: r`**Valeur de $\lambda$.** En réduisant au même dénominateur, le numérateur est $(${a} - \lambda)t^2 ${a * q === 1 ? '+ t' : `+ ${a * q}t`} - ${p === 1 ? '' : p * p}\lambda$ et le dénominateur est équivalent à $t^3$. Si $\lambda \neq ${a}$, la fonction est équivalente à $\frac{${a} - \lambda}{t}$, de signe constant : divergence. Si $\lambda = ${a}$, elle est équivalente à $\frac{${a * q}}{t^2}$ : convergence.

**Calcul.** Pour $X > 0$,
$$\int_0^X = ${co(a)}\left[\ln\frac{\sqrt{t^2 + ${p * p}}}{t + ${q}}\right]_0^X = ${co(a)}\ln\frac{\sqrt{X^2 + ${p * p}}}{X + ${q}} - ${co(a)}\ln\frac{${p}}{${q}}.$$

Le premier logarithme tend vers $\ln(1) = 0$. L'intégrale vaut donc $${co(a)}\ln\left(\frac{${q}}{${p}}\right)$, et $r = ${fq(R)}$.`
    });
  };

  const ingReste = () => {
    const c = rnd(1, 6), d = rnd(1, 4), m = rnd(0, 2), n = m + rnd(2, 4), b = n - m - 1, e1 = rnd(1, 9), e2 = rnd(1, 9), C = sim(c, d * b);
    return exo({
      title: 'Équivalent d\'un reste d\'intégrale', skill: 'Intégrer un équivalent',
      statement: r`Soit $f(t) = \frac{${m ? `${co(c)}${pui('t', m)} + ${e1}` : c}}{${co(d)}t^${n} + ${e2}}$ et $R(x) = \int_{x}^{+\infty} f(t)\, dt$ pour $x > 0$. Quand $x \to +\infty$, $R(x) \sim \frac{C}{x^\beta}$.

**Donner le couple $(C ; \beta)$.**`,
      answer: rep([rq(C), b]), placeholder: 'Ex. : (3/4 ; 2)',
      hint1: r`Trouve un équivalent simple de $f(t)$ en $+\infty$.`, hint2: r`Pour des fonctions positives équivalentes d'intégrales convergentes, les restes sont équivalents. Intègre alors la puissance de $t$.`,
      solution: r`En $+\infty$, $f(t) \sim ${ff(c, d)} \times \frac{1}{t^${n - m}}$, avec $${n - m} > 1$ : l'intégrale converge.

Les fonctions sont positives, donc les restes sont équivalents :
$$R(x) \sim ${ff(c, d)}\int_x^{+\infty} \frac{dt}{t^${n - m}} = ${ff(c, d)} \times \frac{1}{${b === 1 ? 'x' : `${b}x^${b}`}} = \frac{${fq(C)}}{${pui('x', b)}}.$$

Donc $C = ${fq(C)}$ et $\beta = ${b}$.`
    });
  };

  const ingWallis = () => {
    const n = rnd(2, 4), a = n === 4 ? rnd(1, 2) : rnd(1, 3), k = rnd(1, 8); let J = [1, 2]; const pas = []; for (let j = 1; j < n; j++) { J = fois(J, [2 * j - 1, 2 * j]); pas.push([2 * j - 1, 2 * j]); }
    const c = fois(J, sim(k, a ** (2 * n - 1)));
    return exo({
      title: 'Récurrence sur une famille d\'intégrales', skill: 'Établir et utiliser une relation de récurrence',
      statement: r`Pour $n \ge 1$, on pose $J_n = \int_{0}^{+\infty} \frac{1}{(1 + u^2)^n}\, du$. On écrit $I = \int_{0}^{+\infty} \frac{${k}}{(t^2 + ${a * a})^${n}}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: a === 1 ? r`Intègre $J_n$ par parties, en écrivant la fonction comme $1 \times \frac{1}{(1 + u^2)^n}$.` : r`Ramène-toi d'abord à $J_${n}$ avec $t = ${a}u$, puis intègre $J_n$ par parties.`, hint2: r`On trouve $J_{n+1} = \frac{2n - 1}{2n}\,J_n$, avec $J_1 = \frac{\pi}{2}$.`,
      solution: r`**Récurrence.** Par parties, $J_n = \left[\frac{u}{(1 + u^2)^n}\right]_0^{+\infty} + 2n\int_0^{+\infty} \frac{u^2}{(1 + u^2)^{n+1}}\, du$. Le crochet est nul. Avec $u^2 = (1 + u^2) - 1$, on obtient $J_n = 2n(J_n - J_{n+1})$, donc $J_{n+1} = \frac{2n - 1}{2n}\,J_n$.

**Valeur de $J_${n}$.** $J_1 = \frac{\pi}{2}$, puis $J_${n} = ${pas.reverse().map((x) => ff(...x)).join(r` \times `)} \times \frac{\pi}{2} = ${pis(J)}$.

**Retour à $I$.** ${a === 1 ? '' : r`Avec $t = ${a}u$, $dt = ${a}\, du$ et $(t^2 + ${a * a})^${n} = ${a}^{${2 * n}}(1 + u^2)^${n}$. Donc $I = \frac{${k}}{${a}^${2 * n - 1}}\,J_${n}$. `}On trouve $c = ${a === 1 && k === 1 ? '' : r`${ff(k, a ** (2 * n - 1))} \times ${fq(J)} = `}${fq(c)}$.`
    });
  };

  const ingInverse = () => {
    const a = rnd(2, 9), k = rnd(1, 9), c = sim(k, 2 * a);
    return exo({
      title: 'Utiliser un changement de variable qui inverse', skill: 'Exploiter une symétrie cachée par $u \\mapsto \\frac{a^2}{u}$',
      statement: r`L'intégrale $I = \int_{0}^{+\infty} \frac{${co(k)}\ln(t)}{t^2 + ${a * a}}\, dt$ converge et s'écrit $I = c\,\pi\ln(${a})$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Pose $t = \frac{${a * a}}{u}$ : que devient l'intégrale ?`, hint2: r`Tu dois trouver $I = 2 \times \int_0^{+\infty} \frac{${co(k)}\ln(${a})}{u^2 + ${a * a}}\, du - I$.`,
      solution: r`**Changement de variable.** $t = \frac{${a * a}}{u}$ est une bijection de $]0 ; +\infty[$ sur lui-même, avec $dt = -\frac{${a * a}}{u^2}\, du$. On obtient
$$I = \int_0^{+\infty} \frac{${k === 1 ? r`2\ln(${a}) - \ln(u)` : r`${k}\big(2\ln(${a}) - \ln(u)\big)`}}{u^2 + ${a * a}}\, du = 2\ln(${a})\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du - I.$$

**Conclusion.** Donc $I = \ln(${a})\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du = \ln(${a}) \times ${pis(c)}$, et $c = ${fq(c)}$.

**Convergence.** En $0$, la fonction se comporte comme $\ln(t)$ ; en $+\infty$, elle est négligeable devant $\frac{1}{t^{3/2}}$.`
    });
  };

  Object.assign(G, {
    'complement_L2-ING'(tier) {
      return tire(tier, {
        1: [ingReperer, ingArctan, ingAire, ingBorne],
        2: [ingIPP, ingZero, ingElements, ingAmorti],
        3: [ingChangement, ingExposants, ingSemi, ingErreur, ingManque, ingJuger, ingOrdre],
        4: [ingConstante, ingReste, ingWallis, ingInverse, ingOrdre]
      });
    }
  });

  // ===================================================================== L2-EDO : équations et systèmes différentiels
  /** Premier membre « y'' + 3y' - 2y » */
  const eq2 = (a, b, l = 1) => lin([l, a, b], ["y''", "y'", 'y']);
  const expo = (m, v = 't') => (m === 0 ? '1' : `e^{${co(m)}${v}}`);

  const edoRetrouver = () => {
    const z = rnd(0, 2), m = rnd(-4, 4, [0]), n = rnd(-4, 4, [0, m]), w = rnd(1, 4);
    const [sol, a, b, rac] = [
      [`A${expo(m)} + B${expo(n)}`, -(m + n), m * n, r`les racines sont $${m}$ et $${n}$, donc le polynôme caractéristique est $(r ${pm(-m)})(r ${pm(-n)})$`],
      [`(A + Bt)${expo(m)}`, -2 * m, m * m, r`la racine $${m}$ est double, donc le polynôme caractéristique est $(r ${pm(-m)})^2$`],
      [r`${expo(m)}\big(A\cos(${co(w)}t) + B\sin(${co(w)}t)\big)`, -2 * m, m * m + w * w, r`les racines sont $${m} \pm ${co(w)}i$, donc le polynôme caractéristique est $(r ${pm(-m)})^2 + ${w * w}$`]
    ][z];
    if (!a) return edoRetrouver();
    return exo({
      title: 'Retrouver l\'équation à partir de ses solutions', skill: 'Passer des solutions à l\'équation caractéristique',
      statement: r`Les solutions réelles de l'équation $y'' + a\,y' + b\,y = 0$ sont les fonctions
$$y(t) = ${sol}, \quad A, B \in \mathbb{R}.$$

**Donner le couple $(a ; b)$.**`,
      answer: rep([a, b]), placeholder: 'Ex. : (-5 ; 6)',
      hint1: 'Quelles sont les racines, réelles ou complexes, de l\'équation caractéristique ?', hint2: r`L'équation caractéristique est $r^2 + ar + b = 0$ : la somme des racines vaut $-a$ et leur produit vaut $b$.`,
      solution: r`D'après la forme des solutions, ${rac}.

En développant, on obtient $${lin([1, a, b], ['r^2', 'r', ''])}$. L'équation est donc $${eq2(a, b)} = 0$, et $(a ; b) = (${a} ; ${b})$.

**Contrôle.** La somme des racines vaut $${-a}$ et leur produit vaut $${b}$.`
    });
  };

  const edoWronskien = () => {
    const z = rnd(0, 2), m = rnd(-4, 5, [0]), n = rnd(-4, 5, [0, m]), p = rnd(1, 4), w = rnd(2, 5);
    const [y1, y2, d1, d2, k, e] = [
      [`${co(p)}${expo(m)}`, expo(n), `${co(p * m)}${expo(m)}`, `${co(n)}${expo(n)}`, p * (n - m), m + n],
      [expo(m), `${co(p)}t${expo(m)}`, `${co(m)}${expo(m)}`, `${p === 1 ? `(1 ${pm(m)}t)`.replace(/([+-]) 1t/, '$1 t') : `(${p} ${pm(p * m)}t)`}${expo(m)}`, p, 2 * m],
      [r`${expo(m)}\cos(${w}t)`, r`${expo(m)}\sin(${w}t)`, r`${expo(m)}\big(${co(m)}\cos(${w}t) - ${w}\sin(${w}t)\big)`, r`${expo(m)}\big(${co(m)}\sin(${w}t) + ${w}\cos(${w}t)\big)`, w, 2 * m]
    ][z];
    if (!e) return edoWronskien();
    return exo({
      title: 'Calculer un wronskien', skill: 'Vérifier que deux solutions forment une base',
      statement: r`Soient $y_1(t) = ${y1}$ et $y_2(t) = ${y2}$. Leur wronskien $W = y_1y_2' - y_1'y_2$ s'écrit $W(t) = k\,e^{mt}$.

**Donner le couple $(k ; m)$.**`,
      answer: rep([k, e]), placeholder: 'Ex. : (3 ; -1)',
      hint1: r`Calcule $y_1'$ et $y_2'$, puis les deux produits.`, hint2: r`On trouve $y_1'(t) = ${d1}$ et $y_2'(t) = ${d2}$. Mets l'exponentielle en facteur.`,
      solution: r`On dérive : $y_1'(t) = ${d1}$ et $y_2'(t) = ${d2}$.

Dans $y_1y_2' - y_1'y_2$, ${z === 0 ? r`les deux produits contiennent $e^{${co(m)}t} \times e^{${co(n)}t} = ${expo(e)}$, et il reste $${p * n} - ${par(p * m)} = ${k}$` : z === 1 ? r`les deux produits contiennent $${expo(e)}$ et les termes en $t$ se compensent : il reste $${p}$` : r`les deux produits contiennent $${expo(e)}$ ; il reste $${w}\big(\cos^2(${w}t) + \sin^2(${w}t)\big) = ${w}$`}.

Donc $W(t) = ${co(k)}${expo(e)}$. Il ne s'annule jamais : $y_1$ et $y_2$ sont indépendantes.`
    });
  };

  const edoPassage = () => {
    const l = rnd(1, 4), a = rnd(-6, 7, [0]), b = rnd(-6, 7, [0]), u = sim(-b, l), v = sim(-a, l);
    return exo({
      title: 'Écrire une équation d\'ordre 2 comme un système', skill: 'Passer d\'une équation d\'ordre 2 à un système d\'ordre 1',
      statement: r`On pose $X(t) = \begin{pmatrix} y(t) \\ y'(t) \end{pmatrix}$. L'équation $${eq2(a, b, l)} = 0$ équivaut au système $X' = MX$, où $M = \begin{pmatrix} 0 & 1 \\ p & q \end{pmatrix}$.

**Donner la deuxième ligne $(p ; q)$.**`,
      answer: rep([rq(u), rq(v)]), placeholder: 'Ex. : (-3/2 ; 1)',
      hint1: r`La deuxième coordonnée de $X'$ est $y''$. Exprime-la avec $y$ et $y'$.`, hint2: r`$M$ multiplie d'abord $y$, puis $y'$ : attention à l'ordre des coefficients.`,
      solution: r`On isole $y''$ : ${l === 1 ? '' : r`$${l}y'' = ${lin([-b, -a], ['y', "y'"])}$, donc `}$y'' = ${cf(u)}y ${v[0] < 0 ? '-' : '+'} ${cf([Math.abs(v[0]), v[1]])}y'$.

Les coordonnées de $X'$ sont $y'$ et $y''$ :
$$X' = \begin{pmatrix} 0 & 1 \\ ${fq(u)} & ${fq(v)} \end{pmatrix} X.$$

Donc $(p ; q) = (${fq(u)} ; ${fq(v)})$. Le polynôme caractéristique de $M$ redonne l'équation caractéristique, à un facteur près.`
    });
  };

  const edoPente = () => {
    const t = rnd(-2, 3), y = rnd(-3, 4), a = rnd(1, 4), b = rnd(-4, 5, [0]), z = rnd(0, 3);
    const [g, v, det2] = [
      [`${lin([a, b], ['t', 'y'])}`, a * t + b * y, `${a} \\times ${par(t)} ${pm(b)} \\times ${par(y)}`], [`y^2 ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t`, y * y + b * t, `${par(y)}^2 ${pm(b)} \\times ${par(t)}`],
      [`${co(a)}ty ${pm(b)}`, a * t * y + b, `${a} \\times ${par(t)} \\times ${par(y)} ${pm(b)}`], [`t^2 ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}y^2`, t * t + b * y * y, `${par(t)}^2 ${pm(b)} \\times ${par(y)}^2`]
    ][z];
    return exo({
      title: 'Pente d\'une solution en un point', skill: 'Lire une équation différentielle comme une condition sur la tangente',
      statement: r`Soit $y$ une solution de l'équation $y' = ${g}$, dont la courbe passe par le point $(${t} ; ${y})$.

**Quelle est la pente de la tangente à cette courbe en ce point ?**`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Il n\'y a rien à résoudre : que représente $y\'(t)$ pour la courbe ?', hint2: r`La courbe passe par ce point, donc $y(${t}) = ${y}$. Remplace $t$ et $y$ dans l'équation.`,
      solution: r`La pente cherchée est $y'(${t})$. Comme $y(${t}) = ${y}$, l'équation donne
$$y'(${t}) = ${det2} = ${v}.$$

L'équation différentielle donne ainsi la direction de la courbe en chaque point, sans qu'on connaisse la solution.`
    });
  };

  const edoLire = () => {
    const s = pick([1, -1]), R = [rnd(-3, -1), rnd(0, 2)]; R.push(R[1] + rnd(2, 3));
    const g = (y) => s * 0.22 * (y - R[0]) * (y - R[1]) * (y - R[2]);
    // Intervalles : signe de g sur ]-inf ; R0[, ]R0 ; R1[, ]R1 ; R2[, ]R2 ; +inf[
    const sg = [-s, s, -s, s], zones = [[-4, R[0], 0], [R[0], R[1], 1], [R[1], R[2], 2], [R[2], 6, 3]].filter(([a, b, i]) => !(i === 0 && sg[0] < 0) && !(i === 3 && sg[3] > 0) && b - a > 0.6);
    const [a, b, i] = pick(zones), y0 = sim(2 * a + 2 * b > 0 ? Math.floor(a + b) : Math.ceil(a + b), 2), ok = val(y0) > a && val(y0) < b; if (!ok) return edoLire();
    const lim = sg[i] > 0 ? R[i] : R[i - 1], P = plan(-4, 6, -4, 4, 38, 24), pts = []; let seg = [];
    for (let y = -4; y <= 6.001; y += 0.05) { const v = g(y); if (Math.abs(v) <= 4) seg.push([P.X(y), P.Y(v)]); else if (seg.length) { pts.push(seg); seg = []; } } if (seg.length) pts.push(seg);
    const nom = ['négative', '', 'positive'], bornes = [`-inf à ${R[0]}`, `${R[0]} à ${R[1]}`, `${R[1]} à ${R[2]}`, `${R[2]} à +inf`];
    const fig = svg(P.w, P.h, `Courbe de la fonction g, avec y en abscisse. Elle coupe l'axe des abscisses en ${R.join(', ')}. ${bornes.map((t, j) => `De ${t}, elle est ${nom[sg[j] + 1]}`).join('. ')}.`,
      P.body + pts.map((p) => trace(p)).join('') + R.map((x) => dot(P.X(x), P.Y(0), RED)).join('') + T(P.X(6) - 4, P.Y(0) - 7, 'y', { s: 13 }));
    return exo({
      title: 'Prévoir la limite d\'une solution sur une figure', skill: 'Étudier une équation autonome sans la résoudre',
      statement: r`Voici la courbe d'une fonction $g$ de classe $\mathcal{C}^1$ ($y$ est en abscisse). Soit $y$ la solution de $y'(t) = g\big(y(t)\big)$ telle que $y(0) = ${fq(y0)}$.${fig}**Quelle est la limite de $y(t)$ quand $t \to +\infty$ ?**`,
      answer: String(lim), placeholder: 'Un entier',
      hint1: r`Quel est le signe de $g(y)$ quand $y = ${fq(y0)}$ ? La solution commence-t-elle par monter ou par descendre ?`, hint2: r`Les zéros de $g$ sont des solutions constantes, et deux courbes de solutions ne se croisent pas : la solution ne franchit aucun zéro de $g$.`,
      solution: r`**Équilibres.** $g$ s'annule en $${R[0]}$, $${R[1]}$ et $${R[2]}$ : ce sont les solutions constantes.

**Sens de variation.** En $y = ${fq(y0)}$, la courbe de $g$ est ${sg[i] > 0 ? 'au-dessus' : 'en dessous'} de l'axe : $y' ${sg[i] > 0 ? '>' : '<'} 0$, la solution est ${sg[i] > 0 ? 'croissante' : 'décroissante'}.

**Limite.** Par unicité, la solution ne peut pas traverser une solution constante. Elle est monotone et bornée par $${lim}$ : elle a une limite finie, qui est forcément un zéro de $g$. C'est $${lim}$.`
    });
  };

  const edoSinus = () => {
    const a = rnd(1, 5), w = rnd(1, 4), k = rnd(1, 10), s = rnd(0, 1), D = a * a + w * w, A = sim(s ? -k * w : k * a, D), B = sim(s ? k * a : k * w, D), W = `${co(w)}t`;
    return exo({
      title: 'Second membre sinusoïdal', skill: 'Chercher une solution particulière de la forme $A\\cos(\\omega t) + B\\sin(\\omega t)$',
      statement: r`L'équation $y' + ${co(a)}y = ${co(k)}${s ? r`\sin` : r`\cos`}(${W})$ a une solution de la forme $y(t) = A\cos(${W}) + B\sin(${W})$.

**Donner le couple $(A ; B)$.**`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (2/5 ; 1/5)',
      hint1: r`Dérive la forme proposée, remplace dans l'équation et regroupe les cosinus d'un côté, les sinus de l'autre.`, hint2: r`Le coefficient de $\cos(${W})$ donne $${co(w)}B + ${co(a)}A = ${s ? 0 : k}$ ; celui de $\sin(${W})$ donne $-${co(w)}A + ${co(a)}B = ${s ? k : 0}$.`,
      solution: r`$y'(t) = -${co(w)}A\sin(${W}) + ${co(w)}B\cos(${W})$. On remplace et on identifie les coefficients, ce qui est permis car $\cos(${W})$ et $\sin(${W})$ sont indépendantes :

• cosinus : $${co(a)}A + ${co(w)}B = ${s ? 0 : k}$ ;

• sinus : $-${co(w)}A + ${co(a)}B = ${s ? k : 0}$.

On trouve $A = ${fq(A)}$ et $B = ${fq(B)}$.

Les autres solutions s'obtiennent en ajoutant $Ce^{-${co(a)}t}$, qui tend vers $0$ : toutes les solutions finissent par ressembler à celle-ci.`
    });
  };

  const edoVariable = () => {
    const a = rnd(1, 3), m = rnd(0, 3), j = rnd(1, 4), k = j * (m + a), c = rnd(-4, 6, [j]), T = 2, C = c - j, v = sim(j * T ** (m + a) + C, T ** a), S = k === 1 ? (m ? pui('t', m) : '1') : `${k}${pui('t', m)}`;
    return exo({
      title: 'Équation à coefficient variable', skill: 'Résoudre une équation linéaire d\'ordre 1 après l\'avoir mise sous forme résolue',
      statement: r`Soit $y$ la solution sur $]0 ; +\infty[$ de $t\,y' + ${co(a)}y = ${S}$ telle que $y(1) = ${c}$.

**Calculer $y(2)$.**`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Divise par $t > 0$, puis résous l'équation homogène $y' + \frac{${a}}{t}\,y = 0$.`, hint2: r`Les solutions homogènes sont $\frac{C}{${pui('t', a)}}$. Cherche une solution particulière de la forme $${m ? `\\mu ${pui('t', m)}` : r`\mu`}$.`,
      solution: r`**Homogène.** Une primitive de $\frac{${a}}{t}$ est $${co(a)}\ln(t)$, donc les solutions homogènes sont $Ce^{-${co(a)}\ln(t)} = \frac{C}{${pui('t', a)}}$.

**Particulière.** Avec $y = ${m ? `\\mu ${pui('t', m)}` : r`\mu`}$, on obtient $${m ? `(${m} + ${a})` : `${co(a)}`}\mu = ${k}$, donc $\mu = ${j}$.

**Condition.** $y(t) = ${m ? `${co(j)}${pui('t', m)}` : j} + \frac{C}{${pui('t', a)}}$ et $y(1) = ${j} + C = ${c}$, donc $C = ${C}$.

$$y(2) = ${m ? `${j === 1 ? '' : `${j} \\times `}${pui(2, m)}` : j} ${pm(C)} \times \frac{1}{${pui(2, a)}} = ${fq(v)}.$$`
    });
  };

  const edoAbel = () => {
    const a = rnd(-3, 4, [0]), b = rnd(1, 6), w = rnd(1, 9), T = pick([2, 3]), W = a > 0 ? sim(w, T ** a) : sim(w * T ** -a);
    return exo({
      title: 'Faire évoluer un wronskien sans connaître les solutions', skill: 'Utiliser l\'équation vérifiée par le wronskien',
      statement: r`Soient $y_1$ et $y_2$ deux solutions sur $]0 ; +\infty[$ de l'équation
$$t\,y'' ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}y' + ${co(b)}t\,y = 0.$$
Leur wronskien $W = y_1y_2' - y_1'y_2$ vaut $${w}$ en $t = 1$.

**Calculer $W(${T})$.**`,
      answer: rq(W), placeholder: 'Entier ou fraction',
      hint1: r`Dérive $W$ : les termes $y_1'y_2'$ se simplifient. Remplace ensuite $y_1''$ et $y_2''$ grâce à l'équation.`, hint2: r`Si $y'' + p(t)\,y' + q(t)\,y = 0$, alors $W' = -p(t)\,W$. Ici, $p(t) = \frac{${a}}{t}$.`,
      solution: r`**Forme résolue.** On divise par $t$ : $y'' ${a < 0 ? '-' : '+'} \frac{${Math.abs(a)}}{t}\,y' + ${co(b)}y = 0$.

**Équation du wronskien.** $W' = y_1y_2'' - y_1''y_2 = ${a > 0 ? '-' : ''}\frac{${Math.abs(a)}}{t}\,W$ (les termes en $y$ se compensent).

**Résolution.** $W(t) = W(1)\,${a === -1 ? 't' : `t^{${-a}}`} = ${co(w)}${a === -1 ? 't' : `t^{${-a}}`}$, donc $W(${T}) = ${fq(W)}$.

On n'a jamais calculé $y_1$ ni $y_2$. Le coefficient $${b}$ ne joue aucun rôle.`
    });
  };

  const edoConstante = () => {
    let A, X; do { A = [[rnd(-4, 4), rnd(-3, 3, [0])], [rnd(-3, 3, [0]), rnd(-4, 4)]]; X = [rnd(-4, 5), rnd(-4, 5)]; } while (A[0][0] * A[1][1] - A[0][1] * A[1][0] === 0 || (!X[0] && !X[1]));
    const B = A.map((l) => -(l[0] * X[0] + l[1] * X[1])), D = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    return exo({
      title: 'Solution constante d\'un système avec second membre', skill: 'Trouver l\'équilibre d\'un système affine',
      statement: r`Le système $X' = ${mat(A)} X + ${col(B)}$ a une seule solution constante $X_0 = \begin{pmatrix} x \\ y \end{pmatrix}$.

**Donner $(x ; y)$.**`,
      answer: rep(X), placeholder: 'Ex. : (2 ; -1)',
      hint1: r`Que vaut $X'$ si $X$ est constante ?`, hint2: r`Résous le système linéaire $AX_0 = -B$, sans oublier le signe.`,
      solution: r`Si $X_0$ est constante, $X_0' = 0$, donc $AX_0 = -B$ :
$$\begin{cases} ${lin(A[0], ['x', 'y'])} = ${-B[0] + 0} \\ ${lin(A[1], ['x', 'y'])} = ${-B[1] + 0} \end{cases}$$

Le déterminant vaut $${D} \neq 0$ : il y a une seule solution, $(x ; y) = (${X[0]} ; ${X[1]})$.

**Pourquoi est-ce utile ?** Toutes les solutions s'écrivent $X(t) = X_0 + e^{tA}K$ : c'est une solution particulière plus la solution générale du système homogène.`
    });
  };

  const edoResonance = () => {
    const m = rnd(-3, 3, [0]), a = rnd(-4, 5, [0]), b = rnd(-6, 6, [0]), A = sim(b, 2), B = sim(a, 6);
    return exo({
      title: 'Résonance avec une racine double', skill: 'Choisir la bonne forme de solution particulière',
      statement: r`L'équation $${eq2(-2 * m, m * m)} = (${lin([a, b], ['t', ''])})\,${expo(m)}$ a une solution particulière de la forme $y(t) = (At^2 + Bt^3)\,${expo(m)}$.

**Donner le couple $(A ; B)$.**`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (3/2 ; -1/6)',
      hint1: r`Pose $y(t) = z(t)\,${expo(m)}$ et remplace dans l'équation : presque tout se simplifie.`, hint2: r`Il reste $z'' = ${lin([a, b], ['t', ''])}$. Intègre deux fois.`,
      solution: r`L'équation caractéristique est $(r ${pm(-m)})^2 = 0$ : $${m}$ est racine **double**, et c'est l'exposant du second membre. On cherche donc un polynôme avec deux degrés de plus.

Avec $y = z\,${expo(m)}$, on a $${eq2(-2 * m, m * m)} = z''\,${expo(m)}$. L'équation devient $z'' = ${lin([a, b], ['t', ''])}$.

En intégrant deux fois, $z = ${cf(A)}t^2 ${B[0] < 0 ? '-' : '+'} ${cf([Math.abs(B[0]), B[1]])}t^3$, à une fonction affine près, qui correspond aux solutions homogènes.

Donc $A = ${fq(A)}$ et $B = ${fq(B)}$.`
    });
  };

  const edoRaccord = () => {
    const c = rnd(1, 4), d = rnd(-5, 9, [0]), a = rnd(-3, 3), n = sim(d, c), v = val(n), dim = v < 1 ? 0 : v === 1 ? 1 : 2, u = a ? `(t ${pm(-a)})` : 't', U = a ? `|t ${pm(-a)}|` : '|t|', Un = v === 1 ? U : `${U}^{${fq(n)}}`;
    return exo({
      title: 'Dimension de l\'espace des solutions sur tout ℝ', skill: 'Raccorder des solutions en un point singulier',
      statement: r`On cherche les fonctions $y$ dérivables sur $\mathbb{R}$ telles que, pour tout $t \in \mathbb{R}$,
$$${co(c)}${u}\,y'(t) = ${co(d)}y(t).$$

**Quelle est la dimension de l'espace vectoriel de ces solutions ?**

*Écrire 0, 1 ou 2.*`,
      answer: String(dim), placeholder: '0, 1 ou 2',
      hint1: r`Résous séparément à gauche et à droite de $t = ${a}$, là où le coefficient de $y'$ s'annule.`, hint2: r`De chaque côté, $y(t) = C\,${Un}$, avec une constante différente à gauche et à droite. Quand ce raccord est-il dérivable en $${a}$ ?`,
      solution: r`**De chaque côté.** Sur $]${a} ; +\infty[$ et sur $]-\infty ; ${a}[$, l'équation s'écrit $y' = ${v < 0 ? '-' : ''}\frac{${Math.abs(d)}}{${co(c)}${u}}\,y$. Donc $y(t) = C_1\,${Un}$ à droite et $y(t) = C_2\,${Un}$ à gauche.

**Raccord en $${a}$.** L'équation impose $y(${a}) = 0$.

${v < 0 ? r`L'exposant est strictement négatif : ces fonctions ne sont bornées près de $${a}$ que si $C_1 = C_2 = 0$. Seule la fonction nulle convient.` : v < 1 ? r`L'exposant est strictement compris entre $0$ et $1$ : le taux d'accroissement en $${a}$ n'a de limite finie que si $C_1 = C_2 = 0$. Seule la fonction nulle convient.` : v === 1 ? r`L'exposant est $1$ : la dérivée à droite vaut $C_1$ et la dérivée à gauche vaut $-C_2$. Il faut $C_2 = -C_1$, et les solutions sont $y(t) = C${u}$.` : r`L'exposant est strictement supérieur à $1$ : quelles que soient les constantes, la dérivée en $${a}$ existe et vaut $0$. Les deux constantes sont libres.`}

La dimension est donc $${dim}$. Le théorème « dimension $1$ » ne s'applique pas : il suppose que le coefficient de $y'$ ne s'annule pas.`
    });
  };

  const edoStables = () => {
    const gen = (ok) => { let A, t, d; do { A = [[rnd(-4, 3), rnd(-3, 3)], [rnd(-3, 3), rnd(-4, 3)]]; t = A[0][0] + A[1][1]; d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; } while ((t < 0 && d > 0) !== ok || (!ok && !d && !t)); return [A, t, d]; };
    const pro = (ok) => { const [A, t, d] = gen(ok), D = t * t - 4 * d; return propo(r`$X' = ${mat(A)} X$`, ok, r`Trace $${t}$, déterminant $${d}$. ${ok ? `Les valeurs propres ${D < 0 ? r`sont complexes conjuguées, de partie réelle $${ff(t, 2)} < 0$` : 'sont réelles, de produit positif et de somme négative : elles sont strictement négatives'}.` : d < 0 ? 'Les valeurs propres sont réelles et de signes contraires : l\'une est strictement positive.' : d === 0 ? '$0$ est valeur propre : il existe des solutions constantes non nulles.' : t === 0 ? 'Les valeurs propres sont imaginaires pures : les solutions tournent sans s\'approcher de l\'origine.' : 'La somme des valeurs propres est strictement positive : l\'une au moins a une partie réelle strictement positive.'}`); };
    const j = rnd(1, 3), l = []; while (l.length < 4) { const p = pro(l.length < j); if (!l.some((x) => x.t === p.t)) l.push(p); }
    return G._multiQuestion({
      titre: 'Systèmes dont toutes les solutions tendent vers zéro', competence: 'Relier la stabilité aux valeurs propres',
      sujet: r`Pour quels systèmes **toutes** les solutions tendent-elles vers $0$ quand $t \to +\infty$ ?`, propositions: l,
      indice: 'Cherche le signe des parties réelles des valeurs propres : leur somme est la trace, leur produit est le déterminant.',
      indice2: r`Pour une matrice $2 \times 2$ réelle, les deux valeurs propres ont une partie réelle strictement négative si et seulement si la trace est strictement négative et le déterminant strictement positif.`
    });
  };

  const edoRefroid = () => {
    const [p, q] = pick([[1, 2], [2, 3], [1, 3], [3, 4], [1, 4]]), n = rnd(2, 3), D = q ** n * pick(q === 4 ? [1, 2] : q === 3 ? [2, 3, 4] : [5, 10, 6]), a = 5 * rnd(1, 5), tau = pick([4, 5, 10, 15]), T1 = a + D * p / q, Tn = a + D * (p / q) ** n, ph = ['', '', 'le double', 'le triple'][n];
    return exo({
      title: 'Loi de refroidissement', skill: 'Utiliser la forme des solutions sans calculer la constante de temps',
      statement: r`La température $\theta$ d'un liquide, en degrés Celsius, vérifie $\theta'(t) = -k\big(\theta(t) - ${a}\big)$, où $k > 0$ est inconnu et $t$ est en minutes. On mesure $\theta(0) = ${a + D}$ et $\theta(${tau}) = ${T1}$.

**Calculer $\theta(${n * tau})$.**`,
      answer: String(Tn), placeholder: 'En degrés, sans unité',
      hint1: r`Pose $u(t) = \theta(t) - ${a}$, l'écart à la température ambiante. Quelle équation vérifie $u$ ?`, hint2: r`$u(t) = u(0)\,e^{-kt}$. Compare $u(${tau})$ et $u(0)$ : il n'est pas nécessaire de calculer $k$.`,
      solution: r`**Écart à l'équilibre.** $u(t) = \theta(t) - ${a}$ vérifie $u' = -ku$, donc $u(t) = u(0)\,e^{-kt}$.

**Mesures.** $u(0) = ${D}$ et $u(${tau}) = ${T1 - a}$, donc $e^{-${tau}k} = \frac{${T1 - a}}{${D}} = ${ff(p, q)}$.

**Au bout du ${ph.replace('le ', '')} de ce temps.** $e^{-${n * tau}k} = \left(${ff(p, q)}\right)^${n} = ${ff(p ** n, q ** n)}$, donc $u(${n * tau}) = ${D} \times ${ff(p ** n, q ** n)} = ${Tn - a}$.

Ainsi $\theta(${n * tau}) = ${a} + ${Tn - a} = ${Tn}$. C'est l'**écart** qui est multiplié par $${ff(p, q)}$ toutes les $${tau}$ minutes, pas la température.`
    });
  };

  const edoErreur = () => erreur('équation différentielle', 'Contrôler une résolution étape par étape', [
    () => { const a = rnd(2, 6), k = rnd(2, 6), c = rnd(1, 5); return { i: r`Un étudiant résout $y' + ${a}y = ${k}e^{-${a}t}$ avec $y(0) = ${c}$.`, k: 3, l: [
      r`L'équation homogène a pour solutions $t \mapsto Ce^{-${a}t}$, avec $C$ constante.`, r`On fait varier la constante : on cherche $y(t) = C(t)e^{-${a}t}$, avec $C$ dérivable.`, r`En remplaçant dans l'équation, il reste $C(t)e^{-${a}t} = ${k}e^{-${a}t}$, donc $C(t) = ${k}$.`, r`On obtient $y(t) = ${k}e^{-${a}t}$.`],
    p: r`Quand on remplace, les termes en $C(t)$ se détruisent et il reste $C'(t)$ : c'est la **dérivée** $C'(t)$ qui vaut $${k}$.`, c: r`$C'(t)e^{-${a}t} = ${k}e^{-${a}t}$ donne $C(t) = ${k}t + K$, et $y(0) = K = ${c}$. Donc $y(t) = (${k}t + ${c})e^{-${a}t}$.` }; },
    () => { const w = rnd(2, 9); return { i: r`Un étudiant cherche les solutions de $y'' + ${w * w}y = 0$ telles que $y(0) = 0$ et $y\left(\frac{\pi}{${w}}\right) = 0$.`, k: 4, l: [
      r`Les solutions de l'équation sont $y(t) = A\cos(${w}t) + B\sin(${w}t)$.`, r`La condition $y(0) = 0$ donne $A = 0$.`, r`Donc $y\left(\frac{\pi}{${w}}\right) = B\sin(\pi)$.`, r`La condition $y\left(\frac{\pi}{${w}}\right) = 0$ donne donc $B = 0$.`, r`La seule solution du problème est la fonction nulle.`],
    p: r`$\sin(\pi) = 0$ : la seconde condition s'écrit $0 = 0$ et ne donne rien sur $B$.`, c: r`Toutes les fonctions $t \mapsto B\sin(${w}t)$ conviennent. L'unicité est assurée pour des conditions $y(t_0)$ et $y'(t_0)$ au **même** point, pas pour des conditions en deux points.` }; },
    () => { const a = rnd(2, 4), j = rnd(1, 4), c = rnd(5, 9); return { i: r`Un étudiant résout $y' + ${a}y = ${a * j}$ avec $y(0) = ${c}$.`, k: 2, l: [
      r`L'équation homogène a pour solutions $y(t) = Ce^{-${a}t}$.`, r`La condition $y(0) = ${c}$ donne $C = ${c}$.`, r`La fonction constante $${j}$ est une solution particulière.`, r`Donc $y(t) = ${c}e^{-${a}t} + ${j}$.`],
    p: r`La condition initiale porte sur la solution **complète**, pas sur la solution homogène. On l'utilise en dernier.`, c: r`$y(t) = Ce^{-${a}t} + ${j}$ et $y(0) = C + ${j} = ${c}$, donc $C = ${c - j}$ : $y(t) = ${co(c - j)}e^{-${a}t} + ${j}$.` }; },
    () => { const m = rnd(2, 5), k = rnd(2, 6), n = m + rnd(1, 3); return { i: r`Un étudiant cherche une solution particulière de $${eq2(-(m + n), m * n)} = ${k}e^{${m}t}$.`, k: 2, l: [
      r`L'équation caractéristique $${lin([1, -(m + n), m * n], ['r^2', 'r', ''])} = 0$ a pour racines $${m}$ et $${n}$.`, r`Le second membre est une exponentielle, donc il existe une solution de la forme $\mu e^{${m}t}$, avec $\mu$ constante.`, r`On remplace dans l'équation pour trouver $\mu$.`],
    p: r`$${m}$ est racine de l'équation caractéristique : $\mu e^{${m}t}$ est une solution de l'équation **homogène**, elle donne $0$ et jamais $${k}e^{${m}t}$.`, c: r`On cherche $\mu te^{${m}t}$. On trouve $(2 \times ${m} - ${m + n})\mu = ${k}$, donc $\mu = ${ff(-k, n - m)}$.` }; },
    () => { const w = rnd(2, 5); return { i: r`Un étudiant résout $y'' + ${w * w}y = 0$ sur $\mathbb{R}$.`, k: 2, l: [
      r`L'équation caractéristique est $r^2 + ${w * w} = 0$.`, r`Ses solutions sont $${w}$ et $-${w}$.`, r`Donc $y(t) = Ae^{${w}t} + Be^{-${w}t}$.`],
    p: r`$${w}^2 + ${w * w} = ${2 * w * w} \neq 0$ : l'équation $r^2 = -${w * w}$ n'a pas de solution réelle.`, c: r`Les racines sont $${w}i$ et $-${w}i$, donc $y(t) = A\cos(${w}t) + B\sin(${w}t)$.` }; },
    () => { const c = rnd(2, 6); return { i: r`Un étudiant résout $y' = y^2$ avec $y(0) = ${c}$ et cherche $y(1)$.`, k: 4, l: [
      r`Tant que $y$ ne s'annule pas, $\frac{y'}{y^2} = 1$, donc $-\frac{1}{y(t)} = t + K$.`, r`La condition initiale donne $K = -${ff(1, c)}$.`, r`Donc $y(t) = \frac{${c}}{1 - ${c}t}$ près de $0$.`, r`On remplace $t$ par $1$ : $y(1) = -${ff(c, c - 1)}$.`, r`La solution, positive en $0$, est donc négative en $1$.`],
    p: r`La formule n'est valable que sur l'intervalle contenant $0$ où elle a un sens : $]-\infty ; ${ff(1, c)}[$. Or $1$ n'y est pas.`, c: r`La solution tend vers $+\infty$ quand $t \to ${ff(1, c)}$ : la solution maximale est définie sur $]-\infty ; ${ff(1, c)}[$, et $y(1)$ n'existe pas.` }; },
    () => { const a = rnd(2, 5); return { i: r`Un étudiant résout $t\,y' - ${a}y = 0$ sur $\mathbb{R}$.`, k: 3, l: [
      r`Sur $]0 ; +\infty[$, l'équation s'écrit $y' = \frac{${a}}{t}\,y$.`, r`Sur cet intervalle, les solutions sont $y(t) = Ct^${a}$, avec $C$ constante.`, r`L'équation est linéaire d'ordre $1$, donc l'espace des solutions sur $\mathbb{R}$ est de dimension $1$.`, r`Les solutions sur $\mathbb{R}$ sont donc les fonctions $t \mapsto Ct^${a}$.`],
    p: r`Le théorème demande une équation $y' + a(t)y = b(t)$ avec $a$ **continue**. Ici, $a(t) = -\frac{${a}}{t}$ n'est pas définie en $0$.`, c: r`On peut prendre deux constantes différentes à gauche et à droite de $0$ : comme $${a} \ge 2$, le raccord est dérivable en $0$. L'espace des solutions sur $\mathbb{R}$ est de dimension $2$.` }; }
  ], 'Remplace chaque fonction proposée dans l\'équation : c\'est le contrôle le plus rapide.', 'Relis les hypothèses : équation sous forme résolue, coefficient continu sur un intervalle, racine déjà utilisée dans la solution homogène.');

  const edoManque = () => manque([
    { s: r`$a$ est continue sur un ensemble $D$, réunion d'intervalles ouverts. $y$ est solution de $y' + a(t)\,y = 0$ sur $D$ et $y(1) = 0$, avec $1 \in D$.`, c: r`$y$ est nulle sur $D$.`, h: [r`$D$ est un intervalle.`, r`$a$ est bornée sur $D$.`, r`$y$ est de classe $\mathcal{C}^1$.`, r`$a$ est constante.`],
      f: [
        r`Avec $a = 0$, bornée, sur $]-\infty ; 0[ \cup ]0 ; +\infty[$, une solution peut valoir $0$ d'un côté et $1$ de l'autre.`,
        r`C'est déjà vrai : $y' = -a(t)\,y$ est continue. Cela n'apporte rien.`,
        r`Avec $a = 0$, constante, sur $]-\infty ; 0[ \cup ]0 ; +\infty[$, une solution peut valoir $0$ d'un côté et $1$ de l'autre.`
      ],
      p: r`Sur un intervalle, $y\,e^A$ est de dérivée nulle, donc constante.

Contre-exemple pour les autres : $D = {]-\infty ; 0[} \cup {]0 ; +\infty[}$ et $a = 0$. La fonction qui vaut $0$ pour $t > 0$ et $1$ pour $t < 0$ est solution.` },
    { s: r`$y_1$ et $y_2$ sont deux solutions de $y'' + a(t)\,y' + b(t)\,y = 0$ sur un intervalle $I$, avec $a$ et $b$ continues.`, c: r`$(y_1, y_2)$ est une base de l'espace des solutions.`, h: [r`Il existe $t_0 \in I$ tel que $y_1(t_0)y_2'(t_0) - y_1'(t_0)y_2(t_0) \neq 0$.`, r`$y_1$ et $y_2$ ne sont pas égales.`, r`$y_1$ et $y_2$ ne s'annulent pas sur $I$.`, r`Il existe $t_0 \in I$ tel que $y_1(t_0) \neq y_2(t_0)$.`],
      f: [
        r`$e^t$ et $2e^t$ sont deux solutions différentes de $y'' - y = 0$, mais elles sont proportionnelles.`,
        r`$e^t$ et $2e^t$ sont solutions de $y'' - y = 0$ et ne s'annulent jamais, mais elles sont proportionnelles.`,
        r`Cela dit seulement que les deux fonctions sont différentes : $e^t$ et $2e^t$ le sont, mais elles sont proportionnelles.`
      ],
      p: r`Le wronskien non nul en **un** point suffit : si $\lambda y_1 + \mu y_2 = 0$, en dérivant on obtient un système en $t_0$ dont la seule solution est $\lambda = \mu = 0$. L'espace étant de dimension $2$, c'est une base.

Contre-exemple pour les autres : $y_1(t) = e^t$ et $y_2(t) = 2e^t$, solutions de $y'' - y = 0$.` },
    { s: r`$g$ est continue sur $\mathbb{R}$, $g(0) = 0$, et $y$ est solution de $y' = g(y)$ avec $y(0) = 0$.`, c: r`$y$ est la fonction nulle.`, h: [r`$g$ est de classe $\mathcal{C}^1$.`, r`$g$ est positive.`, r`$g$ est croissante.`, r`$g$ est bornée.`],
      f: [
        r`Une fonction $g$ positive peut faire décoller une solution : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a aussi pour solution $t^2$ sur $[0 ; +\infty[$.`,
        r`La fonction $g$ égale à $2\sqrt{y}$ pour $y \ge 0$ et à $0$ pour $y < 0$ est croissante, et $y' = g(y)$ avec $y(0) = 0$ a plusieurs solutions.`,
        r`Borner $g$ empêche une solution de croître trop vite, pas de quitter $0$ : le plus petit des nombres $2\sqrt{|y|}$ et $2$ est borné, et laisse plusieurs solutions.`
      ],
      p: r`Si $g$ est de classe $\mathcal{C}^1$, le théorème de Cauchy-Lipschitz donne l'unicité, et la fonction nulle est solution.

Contre-exemple pour les autres : $g(y) = 0$ si $y \le 0$, $g(y) = 2\sqrt{y}$ si $0 \le y \le 1$ et $g(y) = 2$ si $y \ge 1$. Elle est positive, croissante et bornée. La fonction nulle est solution, mais aussi celle qui vaut $0$ pour $t \le 0$ et $t^2$ pour $0 \le t \le 1$ (puis $2t - 1$).` },
    { s: r`$A$ est une matrice réelle $2 \times 2$ dont les valeurs propres sont réelles et distinctes.`, c: r`Toutes les solutions de $X' = AX$ tendent vers $0$ quand $t \to +\infty$.`, h: [r`Les valeurs propres de $A$ sont strictement négatives.`, r`La trace de $A$ est strictement négative.`, r`$A$ est inversible.`, r`$A$ est symétrique.`],
      f: [
        r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ a pour trace $-1$, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`,
        r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ est inversible, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`,
        r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ est symétrique, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`
      ],
      p: r`Les solutions sont des combinaisons de $e^{\lambda_1 t}V_1$ et $e^{\lambda_2 t}V_2$ : elles tendent toutes vers $0$ si et seulement si $\lambda_1 < 0$ et $\lambda_2 < 0$.

Contre-exemple pour les autres : $A = \begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$, avec la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$.` },
    { s: r`$y_1$ et $y_2$ sont deux solutions de $y' + a(t)\,y = b(t)$ sur $\mathbb{R}$, avec $a$ et $b$ continues.`, c: r`$y_1 = y_2$.`, h: [r`Il existe $t_0$ tel que $y_1(t_0) = y_2(t_0)$.`, r`$y_1$ et $y_2$ ont la même limite en $+\infty$.`, r`$b$ est la fonction nulle.`, r`$a$ est constante.`],
      f: [
        r`Pour $y' + y = 0$, $e^{-t}$ et $2e^{-t}$ ont la même limite en $+\infty$ et sont différentes.`,
        r`Même une équation homogène a une infinité de solutions : $e^{-t}$ et $2e^{-t}$ pour $y' + y = 0$.`,
        r`Des coefficients constants ne rendent pas la solution unique : $e^{-t}$ et $2e^{-t}$ sont solutions de $y' + y = 0$.`
      ],
      p: r`$y_1 - y_2$ est solution de l'équation homogène et s'annule en $t_0$ : elle est nulle.

Contre-exemple pour les autres : $a = 1$, $b = 0$, $y_1(t) = e^{-t}$ et $y_2(t) = 2e^{-t}$.` }
  ], 'Quel théorème d\'existence, d\'unicité ou de structure donne cette conclusion ? Récite ses hypothèses.', r`Teste les hypothèses proposées sur des équations très simples : $y' = 0$, $y' = -y$, $y'' = y$, $y' = 2\sqrt{y}$.`);

  const edoJuger = () => juger({
    titre: 'Équations différentielles : juger des affirmations', competence: 'Connaître la structure des ensembles de solutions',
    sujet: r`$a$, $b$ et $c$ sont continues sur un intervalle $I$ non réduit à un point. On note $(E) : y'' + a(t)\,y' + b(t)\,y = c(t)$ et $(H)$ l'équation homogène associée.`,
    vrai: [
      propo(r`La différence de deux solutions de $(E)$ est solution de $(H)$.`, true, r`Par linéarité, le second membre devient $c(t) - c(t) = 0$.`),
      propo(r`Le wronskien de deux solutions de $(H)$ est nul partout ou ne s'annule jamais.`, true, r`Il vérifie $W' = -a(t)W$, donc $W(t) = W(t_0)\,e^{-A(t)}$, avec $A$ la primitive de $a$ nulle en $t_0$.`),
      propo(r`Une solution de $(H)$ telle que $y(t_0) = y'(t_0) = 0$ est nulle.`, true, r`La fonction nulle vérifie les mêmes conditions initiales : on conclut par unicité.`),
      propo(r`L'ensemble des solutions de $(H)$ sur $I$ est un espace vectoriel de dimension $2$.`, true, r`C'est le théorème de structure : chaque couple $\big(y(t_0), y'(t_0)\big)$ donne une seule solution.`),
      propo(r`Toute solution maximale de $X' = AX$, avec $A$ matrice constante, est définie sur $\mathbb{R}$.`, true, r`Elle s'écrit $X(t) = e^{tA}X(0)$, qui a un sens pour tout $t$.`)
    ],
    faux: [
      propo(r`La somme de deux solutions de $(E)$ est solution de $(E)$.`, false, r`Le second membre devient $2c(t)$. C'est faux dès que $c$ n'est pas nulle.`),
      propo(r`Toutes les solutions maximales de $y' = y^2$ sont définies sur $\mathbb{R}$.`, false, r`Contre-exemple : $y(t) = \frac{1}{1 - t}$, avec $y(0) = 1$, tend vers $+\infty$ en $1$.`),
      propo(r`Une solution non nulle de $(H)$ ne s'annule jamais.`, false, r`C'est vrai à l'ordre $1$, faux à l'ordre $2$. Contre-exemple : $\sin(t)$ est solution de $y'' + y = 0$.`),
      propo(r`On résout $(H)$ avec les racines de $r^2 + a(t)\,r + b(t) = 0$.`, false, r`L'équation caractéristique ne sert que si $a$ et $b$ sont **constantes**.`),
      propo(r`Pour toutes matrices carrées $A$ et $B$ de même taille, $e^{A + B} = e^Ae^B$.`, false, r`C'est vrai si $A$ et $B$ commutent, faux en général. Contre-exemple : $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.`),
      propo(r`Toutes les solutions de $y'' + y = \cos(t)$ sont bornées sur $\mathbb{R}$.`, false, r`Il y a résonance : $\frac{t\sin(t)}{2}$ est une solution particulière non bornée.`)
    ],
    indice: r`Vérifie d'abord si l'équation est linéaire, homogène, à coefficients constants : chaque théorème a son cadre.`, indice2: r`Teste sur $y'' + y = 0$, dont les solutions sont $A\cos(t) + B\sin(t)$.`
  });

  const edoOrdre = () => pick([
    () => preuve('solutions de l\'équation homogène d\'ordre 1', r`Soit $a$ continue sur un intervalle $I$, de primitive $A$. On veut démontrer que toute solution de $y' + a(t)\,y = 0$ s'écrit $y(t) = Ce^{-A(t)}$.`, [
      r`Soit $y$ une solution. On introduit la fonction auxiliaire $z(t) = y(t)\,e^{A(t)}$.`, r`On la dérive comme un produit : $z' = y'e^A + y\,a\,e^A = (y' + ay)\,e^A$.`, r`Comme $y$ est solution, cette dérivée est nulle sur $I$.`,
      r`$I$ est un intervalle : une fonction de dérivée nulle y est constante, donc $z(t) = C$.`, r`On multiplie $y(t)\,e^{A(t)} = C$ par $e^{-A(t)}$ : $y(t) = Ce^{-A(t)}$.`
    ], r`On ne divise jamais par $y$, qui pourrait s'annuler : on multiplie par une exponentielle, qui ne s'annule pas.`),
    () => preuve('le wronskien est nul partout ou jamais', r`Soient $y_1$, $y_2$ deux solutions de $y'' + a(t)\,y' + b(t)\,y = 0$ sur un intervalle $I$ et $W = y_1y_2' - y_1'y_2$. On veut démontrer que $W$ est nul partout ou ne s'annule jamais.`, [
      r`On dérive $W$ : les termes $y_1'y_2'$ se simplifient et il reste $W' = y_1y_2'' - y_1''y_2$.`, r`On remplace $y_1''$ et $y_2''$ dans cette expression, grâce à l'équation. Les termes contenant $b(t)$ se compensent.`,
      r`On arrive à une équation d'ordre $1$ pour le wronskien : $W' = -a(t)\,W$.`, r`Ses solutions sont $W(t) = Ce^{-A(t)}$, où $A$ est une primitive de $a$.`, r`Une exponentielle ne s'annule pas : $W$ est nul partout si $C = 0$, et ne s'annule jamais si $C \neq 0$.`
    ], r`On obtient une information sur les solutions sans les calculer.`),
    () => preuve('l\'espace des solutions homogènes est de dimension 2', r`Soit $S$ l'ensemble des solutions sur $I$ de $y'' + a(t)\,y' + b(t)\,y = 0$, avec $a$ et $b$ continues, et $t_0 \in I$. On admet le théorème de Cauchy. On veut démontrer que $\dim S = 2$.`, [
      r`$S$ contient la fonction nulle et il est stable par combinaison linéaire : c'est un espace vectoriel.`, r`Sur cet espace, on définit l'application $\Phi : y \mapsto \big(y(t_0), y'(t_0)\big)$, à valeurs dans $\mathbb{R}^2$. Elle est linéaire.`,
      r`Le théorème de Cauchy affirme que chaque couple de $\mathbb{R}^2$ est l'image par $\Phi$ d'une solution et d'une seule.`, r`Donc $\Phi$ est un isomorphisme.`, r`Deux espaces isomorphes ont la même dimension : $\dim S = \dim \mathbb{R}^2 = 2$.`
    ], r`Une solution est entièrement déterminée par deux nombres, sa valeur et sa pente en $t_0$.`),
    () => preuve('une solution bornée et monotone tend vers un équilibre', r`Soit $g$ continue sur $\mathbb{R}$ et $y$ une solution de $y' = g(y)$ sur $[0 ; +\infty[$, croissante et majorée. On veut démontrer que sa limite $\ell$ vérifie $g(\ell) = 0$.`, [
      r`$y$ est croissante et majorée : elle a une limite finie $\ell$ en $+\infty$.`, r`Par continuité de $g$ en $\ell$, $y'(t) = g\big(y(t)\big)$ tend vers $g(\ell)$.`, r`On suppose, par l'absurde, que cette limite de $y'$ est strictement positive (elle ne peut pas être négative, car $y' \ge 0$).`,
      r`Alors $y'(t) \ge \frac{g(\ell)}{2} > 0$ à partir d'un certain $t_1$. En intégrant, $y(t) \ge y(t_1) + \frac{g(\ell)}{2}(t - t_1)$.`, r`Ce minorant tend vers $+\infty$, ce qui contredit le fait que $y$ est majorée. Donc $g(\ell) = 0$.`
    ], r`C'est ce qui permet de lire la limite d'une solution sur les zéros de $g$, sans résoudre.`)
  ])();

  const edoVarCos = () => {
    const w = rnd(1, 6), k = rnd(1, 12), a = sim(k, w * w), b = sim(k, w), W = `${co(w)}t`;
    return exo({
      title: 'Variation des constantes : second membre en un sur cosinus', skill: 'Mener la méthode de variation des constantes à l\'ordre 2',
      statement: r`Sur $\left]-\frac{\pi}{${2 * w}} ; \frac{\pi}{${2 * w}}\right[$, la variation des constantes donne, pour l'équation
$$y'' + ${co(w * w)}y = \frac{${k}}{\cos(${W})},$$
une solution particulière de la forme $y(t) = \alpha\cos(${W})\ln\big(\cos(${W})\big) + \beta\,t\sin(${W})$.

**Donner le couple $(\alpha ; \beta)$.**`,
      answer: rep([rq(a), rq(b)]), placeholder: 'Ex. : (3/4 ; 3/2)',
      hint1: r`Écris $y = c_1(t)\cos(${W}) + c_2(t)\sin(${W})$ et le système de deux équations vérifié par $c_1'$ et $c_2'$.`, hint2: r`Le wronskien de $\cos(${W})$ et $\sin(${W})$ vaut $${w}$. On trouve $c_2' = ${fq(b)}$ et $c_1' = -${cf(b)}\frac{\sin(${W})}{\cos(${W})}$.`,
      solution: r`**Système.** Avec $y_1 = \cos(${W})$ et $y_2 = \sin(${W})$ :
$$\begin{cases} c_1'\cos(${W}) + c_2'\sin(${W}) = 0 \\ -${co(w)}c_1'\sin(${W}) + ${co(w)}c_2'\cos(${W}) = \frac{${k}}{\cos(${W})} \end{cases}$$

**Résolution.** Le déterminant vaut $${w}$. On trouve $c_1' = -${cf(b)}\frac{\sin(${W})}{\cos(${W})}$ et $c_2' = ${fq(b)}$.

**Primitives.** $c_1 = ${cf(a)}\ln\big(\cos(${W})\big)$, car la dérivée de $\ln\big(\cos(${W})\big)$ est $-${co(w)}\frac{\sin(${W})}{\cos(${W})}$, et $c_2 = ${cf(b)}t$.

Donc $\alpha = ${fq(a)}$ et $\beta = ${fq(b)}$. Le logarithme a un sens, car $\cos(${W}) > 0$ sur cet intervalle.`
    });
  };

  const edoVarDouble = () => {
    const m = rnd(-3, 3, [0]), s = rnd(3, 5), k = rnd(1, 12), C = sim(k, (s - 1) * (s - 2));
    return exo({
      title: 'Variation des constantes avec une racine double', skill: 'Ramener une équation d\'ordre 2 à deux intégrations',
      statement: r`Sur $]0 ; +\infty[$, l'équation
$$${eq2(-2 * m, m * m)} = \frac{${co(k) === '' ? '' : k}${expo(m)}}{t^${s}}$$
a une solution particulière de la forme $y(t) = \frac{\mu\,${expo(m)}}{${pui('t', s - 2)}}$.

**Que vaut $\mu$ ?**`,
      answer: rq(C), placeholder: 'Entier ou fraction',
      hint1: r`Une base de solutions homogènes est $${expo(m)}$ et $t\,${expo(m)}$. Tu peux aussi poser $y = z\,${expo(m)}$.`, hint2: r`Avec $y = z\,${expo(m)}$, l'équation devient $z'' = \frac{${k}}{t^${s}}$.`,
      solution: r`**Méthode rapide.** L'équation caractéristique est $(r ${pm(-m)})^2 = 0$. Avec $y = z\,${expo(m)}$, il reste $z'' = \frac{${k}}{t^${s}}$. On intègre deux fois :
$$z' = -\frac{${k}}{${s - 1}t^${s - 1}}, \quad z = \frac{${k}}{${(s - 1) * (s - 2)}${pui('t', s - 2)}}.$$
Donc $\mu = ${fq(C)}$.

**Avec la variation des constantes.** On trouve $c_2' = \frac{${k}}{t^${s}}$ et $c_1' = -t\,c_2' = -\frac{${k}}{t^${s - 1}}$, puis $c_1 + t\,c_2 = \left(${ff(k, s - 2)} - ${ff(k, s - 1)}\right)\frac{1}{${pui('t', s - 2)}}$ : c'est le même résultat.`
    });
  };

  const edoPropreDouble = () => {
    let l, p, q, X, V; do { l = rnd(-3, 3, [0]); p = rnd(-2, 2, [0]); q = rnd(-2, 2); X = [rnd(-3, 4), rnd(-3, 4)]; V = [p * q * X[0] - p * p * X[1], q * q * X[0] - p * q * X[1]]; } while ((!V[0] && !V[1]));
    // N = u v^T avec u = (p, q), v = (q, -p) : N^2 = 0
    const A = [[l + p * q, -p * p], [q * q, l - p * q]], N = [[p * q, -p * p], [q * q, -p * q]];
    return exo({
      title: 'Système avec une valeur propre double', skill: 'Calculer $e^{tA}$ quand la matrice n\'est pas diagonalisable',
      statement: r`Soit $A = ${mat(A)}$. La solution de $X' = AX$ telle que $X(0) = ${col(X)}$ s'écrit $X(t) = ${expo(l)}\left(${col(X)} + t\begin{pmatrix} p \\ q \end{pmatrix}\right)$.

**Donner le couple $(p ; q)$.**`,
      answer: rep(V), placeholder: 'Ex. : (3 ; -1)',
      hint1: r`Calcule le polynôme caractéristique de $A$ : quelle est sa racine double ?`, hint2: r`Pose $N = A ${pmc(-l)}I_2$ et vérifie que $N^2 = 0$. Alors $e^{tA} = ${expo(l)}(I_2 + tN)$.`,
      solution: r`**Valeur propre.** La trace vaut $${2 * l}$ et le déterminant $${l * l}$ : le polynôme caractéristique est $(\lambda ${pm(-l)})^2$. $A$ n'est pas diagonalisable, car elle n'est pas égale à $${co(l)}I_2$.

**Partie nilpotente.** $N = A ${pmc(-l)}I_2 = ${mat(N)}$ et $N^2 = 0$. Comme $${co(l)}I_2$ et $N$ commutent, $e^{tA} = ${expo(l)}(I_2 + tN)$.

**Solution.** $X(t) = e^{tA}X(0) = ${expo(l)}\big(X(0) + tNX(0)\big)$, avec
$$NX(0) = ${mat(N)}${col(X)} = ${col(V)}.$$

Donc $(p ; q) = (${V[0]} ; ${V[1]})$.`
    });
  };

  const edoPropreComplexe = () => {
    const [u, v, w, b] = pick([[1, 2, -1, 1], [1, -2, 1, 1], [1, 5, -1, 2], [1, -5, 1, 2], [0, 1, -4, 2], [0, 2, -2, 2], [0, 3, -3, 3], [1, 1, -5, 2], [2, 5, -1, 1], [2, -5, 1, 1], [1, 1, -2, 1], [0, 1, -1, 1], [1, 2, -5, 3], [1, -5, 2, 3], [2, 4, -2, 2]]);
    const a = rnd(-3, 3, [0]), s = pick([1, -1]), x = rnd(-3, 4), y = rnd(-3, 4, [0]), M = [[a + s * u, v], [w, a - s * u]], c = sim(s * u * x + v * y, b);
    if (!c[0] || !x) return edoPropreComplexe();
    return exo({
      title: 'Système avec des valeurs propres complexes', skill: 'Résoudre $X\' = AX$ dans $\\mathbb{R}$ avec des valeurs propres complexes',
      statement: r`Soit $X = \begin{pmatrix} x \\ y \end{pmatrix}$ la solution de $X' = ${mat(M)} X$ telle que $X(0) = ${col([x, y])}$. Sa première coordonnée s'écrit
$$x(t) = e^{at}\big(${co(x)}\cos(bt) + c\sin(bt)\big), \quad b > 0.$$

**Donner le triplet $(a ; b ; c)$.**`,
      answer: rep([a, b, rq(c)]), placeholder: 'Ex. : (-1 ; 2 ; 3/2)',
      hint1: r`Calcule les valeurs propres de la matrice : elles s'écrivent $a \pm bi$.`, hint2: r`Pour trouver $c$, calcule $x'(0)$ de deux façons : avec la formule, et avec la première ligne du système.`,
      solution: r`**Valeurs propres.** La trace vaut $${2 * a}$ et le déterminant $${a * a + b * b}$. Le polynôme caractéristique est $(\lambda ${pm(-a)})^2 + ${b * b}$ : les valeurs propres sont $${a} \pm ${co(b)}i$. Donc $a = ${a}$ et $b = ${b}$.

**Coefficient $c$.** La formule donne $x'(0) = a \times ${par(x)} + b\,c = ${a * x} ${b === 1 ? '+ c' : `+ ${b}c`}$. La première ligne du système donne $x'(0) = ${M[0][0]} \times ${par(x)} ${pm(M[0][1])} \times ${par(y)} = ${M[0][0] * x + M[0][1] * y}$.

Donc $c = ${fq(c)}$.

**Interprétation.** ${a < 0 ? 'La partie réelle est négative : la trajectoire s\'enroule vers l\'origine.' : 'La partie réelle est positive : la trajectoire s\'éloigne de l\'origine en tournant.'}`
    });
  };

  Object.assign(G, {
    'complement_L2-EDO'(tier) {
      return tire(tier, {
        1: [edoRetrouver, edoWronskien, edoPassage, edoPente],
        2: [edoLire, edoSinus, edoVariable, edoAbel, edoConstante],
        3: [edoResonance, edoRaccord, edoStables, edoRefroid, edoErreur, edoManque, edoJuger, edoOrdre],
        4: [edoVarCos, edoVarDouble, edoPropreDouble, edoPropreComplexe, edoOrdre]
      });
    }
  });

  // ===================================================================== L2-PAR : intégrales à paramètre, convergence dominée
  const parDomaine = () => {
    const a = rnd(1, 4), b = rnd(-5, 6, [0]), z = rnd(0, 3), e = lin([a, b], ['x', '']), m = z === 2 ? sim(1 - b, a) : z === 1 ? sim(-b, a) : sim(-1 - b, a);
    const [I, cond, why] = [
      [r`\int_{0}^{1} t^{${e}}\, dt`, r`${e} > -1`, r`Le seul problème est en $0$, où $t^\beta$ est intégrable si et seulement si $\beta > -1$`],
      [r`\int_{0}^{+\infty} e^{-(${e})t}\, dt`, r`${e} > 0`, r`Le seul problème est en $+\infty$, où $e^{-ct}$ est intégrable si et seulement si $c > 0$`],
      [r`\int_{1}^{+\infty} \frac{1}{t^{${e}}}\, dt`, r`${e} > 1`, r`Le seul problème est en $+\infty$ : c'est une intégrale de Riemann, qui converge si et seulement si l'exposant est strictement supérieur à $1$`],
      [r`\int_{0}^{+\infty} t^{${e}}e^{-t}\, dt`, r`${e} > -1`, r`En $+\infty$, l'exponentielle l'emporte toujours. En $0$, la fonction est équivalente à $t^{${e}}$, intégrable si et seulement si l'exposant est strictement supérieur à $-1$`]
    ][z];
    return exo({
      title: 'Domaine de définition d\'une intégrale à paramètre', skill: 'Trouver pour quels paramètres l\'intégrale converge',
      statement: r`On pose $F(x) = ${I}$. Cette intégrale converge si et seulement si $x > m$.

**Que vaut $m$ ?**`,
      answer: rq(m), placeholder: 'Entier ou fraction',
      hint1: r`Fixe $x$ : la variable d'intégration est $t$. Quelle borne pose problème ?`, hint2: r`La condition à résoudre est $${cond}$.`,
      solution: r`${why}.

La condition est donc $${cond}$, c'est-à-dire $x > ${fq(m)}$.

C'est toujours la première étape : avant de parler de continuité ou de dérivée, on vérifie que $F(x)$ existe.`
    });
  };

  const parSimple = () => {
    const a = rnd(2, 7), b = rnd(1, 9), c = rnd(1, 5), z = rnd(0, 4), u = pick([[1, 2], [1, 3], [2, 1], [3, 1], [3, 2], [2, 3]]);
    const [f, l, why] = [
      [r`\frac{${a}n + ${b}t}{${co(c)}n + t^2}`, sim(a, c), r`$t$ est fixé : on divise en haut et en bas par $n$, et $\frac{t}{n} \to 0$, $\frac{t^2}{n} \to 0$`],
      [r`n\ln\left(1 + \frac{${a}t}{n}\right)`, fois([a, 1], u), r`$\ln(1 + h) \sim h$ quand $h \to 0$, avec $h = \frac{${a}t}{n}$. La limite est donc $${a}t$`],
      [r`n\sin\left(\frac{${a}t}{n}\right)`, fois([a, 1], u), r`$\sin(h) \sim h$ quand $h \to 0$, avec $h = \frac{${a}t}{n}$. La limite est donc $${a}t$`],
      [r`\frac{${a}t^n + ${b}}{t^n + ${c}}`, val(u) < 1 ? sim(b, c) : [a, 1], val(u) < 1 ? r`$0 < t < 1$, donc $t^n \to 0$ et le quotient tend vers $${ff(b, c)}$` : r`$t > 1$, donc $t^n \to +\infty$. On divise en haut et en bas par $t^n$ : le quotient tend vers $${a}$`],
      [r`\frac{${a}t + ${b}e^{-nt}}{1 + ${c}e^{-nt}}`, fois([a, 1], u), r`$t > 0$, donc $e^{-nt} \to 0$. La limite est donc $${a}t$`]
    ][z];
    return exo({
      title: 'Limite simple en un point fixé', skill: 'Fixer $t$ avant de faire tendre $n$ vers l\'infini',
      statement: r`Pour $n \ge 1$ et $t > 0$, on pose $f_n(t) = ${f}$. La suite $(f_n)$ converge simplement vers une fonction $f$.

**Calculer $f\left(${fq(u)}\right)$.**`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: r`Remplace $t$ par $${fq(u)}$ : il reste une suite de nombres qui dépend de $n$.`, hint2: z === 1 || z === 2 ? 'Utilise un équivalent en $0$.' : z === 0 ? 'Repère les termes qui dominent quand $n$ est grand.' : 'Que devient la puissance ou l\'exponentielle quand $n \\to +\\infty$ ?',
      solution: r`${why}.

En $t = ${fq(u)}$, on obtient $f\left(${fq(u)}\right) = ${fq(l)}$.

Dans le théorème de convergence dominée, la première hypothèse est cette limite, calculée à $t$ fixé.`
    });
  };

  const parGamma = () => {
    const h = rnd(0, 1), n = rnd(1, 9), x = h ? sim(2 * n - 1, 2) : [n, 1], k = fois(x, plus(x, [1, 1]));
    return exo({
      title: 'Retrouver x avec la fonction Gamma', skill: 'Utiliser l\'équation $\\Gamma(x + 1) = x\\,\\Gamma(x)$',
      statement: r`Soit $x > 0$ tel que $\Gamma(x + 2) = ${fq(k)} \times \Gamma(x)$.

**Que vaut $x$ ?**`,
      answer: rq(x), placeholder: 'Entier ou fraction',
      hint1: r`Applique deux fois $\Gamma(z + 1) = z\,\Gamma(z)$.`, hint2: r`$\Gamma(x + 2) = (x + 1)\,\Gamma(x + 1) = x(x + 1)\,\Gamma(x)$, et $\Gamma(x) > 0$.`,
      solution: r`On a $\Gamma(x + 2) = (x + 1)\,\Gamma(x + 1) = (x + 1)x\,\Gamma(x)$. Comme $\Gamma(x) > 0$, on peut simplifier :
$$x(x + 1) = ${fq(k)}.$$

Les solutions de $x^2 + x - ${fq(k)} = 0$ sont $${fq(x)}$ et $${fq(moins([-1, 1], x))}$. Comme $x > 0$, on garde $x = ${fq(x)}$.`
    });
  };

  const parDominantes = () => {
    const k = rnd(1, 5), c = rnd(2, 5), z = rnd(0, 2), N = [r`\cos(xt)`, r`\sin(xt)`, 'e^{-xt}'][z], ou = z === 2 ? r`x \in [0 ; +\infty[` : r`x \in \mathbb{R}`;
    return reperer({
      titre: 'Reconnaître une bonne fonction dominante', competence: 'Vérifier l\'hypothèse de domination',
      sujet: r`On étudie $F(x) = \int_0^{+\infty} \frac{${N}}{t^2 + ${k}}\, dt$ pour $${ou}$. Quelles fonctions $\varphi$ permettent d'appliquer le théorème de continuité, avec la **même** fonction $\varphi$ pour tous ces $x$ ?`,
      indice: r`Une fonction dominante doit majorer la valeur absolue pour tous les $x$, ne pas dépendre de $x$ et être intégrable sur $[0 ; +\infty[$.`,
      indice2: r`On a $\left|${N}\right| \le 1$. Pense à vérifier l'intégrabilité en $+\infty$, et aussi en $0$.`
    }, [
      [r`$\varphi(t) = \frac{1}{t^2 + ${k}}$`, r`C'est la majoration la plus directe, et cette fonction est intégrable.`],
      [r`$\varphi(t) = \frac{${c}}{t^2 + ${k}}$`, r`Elle est plus grande que nécessaire, mais elle majore et elle est intégrable : cela suffit.`],
      [r`$\varphi(t) = \frac{${k + c}}{${k}(t^2 + 1)}$`, r`On a $\frac{1}{t^2 + ${k}} \le \frac{1}{t^2 + 1}$, et le facteur $\frac{${k + c}}{${k}}$ est supérieur à $1$. Elle est intégrable.`]
    ], [
      [r`$\varphi(t) = \frac{1}{${k + c}(t^2 + ${k})}$`, r`Elle est trop petite : pour $x$ proche de $0$ ou bien choisi, la fonction étudiée la dépasse.`],
      [r`$\varphi(t) = \frac{1}{${k}}$`, r`Elle majore, mais une constante non nulle n'est pas intégrable sur $[0 ; +\infty[$.`],
      [r`$\varphi(t) = \frac{1}{t + ${k}}$`, r`Elle n'est pas intégrable en $+\infty$ : elle est équivalente à $\frac{1}{t}$.`],
      [r`$\varphi(t) = \frac{1}{t^2}$`, r`Elle majore, mais elle n'est pas intégrable en $0$.`],
      [r`$\varphi(t) = \frac{${z === 2 ? N : `|${N}|`}}{t^2 + ${k}}$`, r`Elle dépend de $x$ : ce n'est pas une fonction dominante.`]
    ]);
  };

  const parMeilleure = () => {
    const p = rnd(1, 3), a = rnd(1, 4), b = a + rnd(1, 3), c = rnd(1, 4), f = [r`\cos(t)`, r`\sin(xt)`, ''][rnd(0, 2)], g = `${co(c)}${pui('x', p)}`, C = c * b ** p;
    return exo({
      title: 'Dominer sur un segment de paramètres', skill: 'Construire une fonction dominante indépendante du paramètre',
      statement: r`Pour $x \in [${a} ; ${b}]$ et $t \ge 0$, soit $f(x, t) = ${g}e^{-xt}${f}$. On majore ${f === r`\cos(t)` ? r`$|\cos(t)|$ par $1$` : f ? r`$|\sin(xt)|$ par $1$` : 'chaque facteur séparément'}, et on cherche une domination
$$|f(x, t)| \le C\,e^{-kt} \text{ pour tous } x \in [${a} ; ${b}] \text{ et } t \ge 0,$$
avec la plus petite constante $C$ et le plus grand $k$ que donne cette méthode.

**Donner le couple $(C ; k)$.**`,
      answer: rep([C, a]), placeholder: 'Ex. : (9 ; 1)',
      hint1: r`Les deux facteurs qui contiennent $x$ ne sont pas maximaux pour la même valeur de $x$.`, hint2: r`$${g}$ augmente avec $x$, alors que $e^{-xt}$ diminue quand $x$ augmente.`,
      solution: r`• Sur $[${a} ; ${b}]$, $${g} \le ${c > 1 ? `${c} \\times ` : ''}${pui(b, p)}${c > 1 || p > 1 ? ` = ${C}` : ''}$, atteint en $x = ${b}$.

• Pour $t \ge 0$, $e^{-xt} \le e^{-${co(a)}t}$, avec égalité en $x = ${a}$.

Donc $|f(x, t)| \le ${C}e^{-${co(a)}t}$, et $(C ; k) = (${C} ; ${a})$. Cette fonction ne dépend plus de $x$ et elle est intégrable, car $${a} > 0$.

Sur $]0 ; +\infty[$ tout entier, on ne pourrait pas choisir un $k > 0$ : c'est pourquoi on domine **segment par segment**.`
    });
  };

  const parMorceaux = () => {
    const a = rnd(1, 9), b = rnd(-6, 9, [0, a]), p = rnd(2, 5), c = rnd(2, 5), z = rnd(0, 1), v = z ? [a + b * (c - 1), 1] : plus([a, 1], [b, p - 1]);
    return exo({
      title: 'Limite d\'intégrales avec des puissances', skill: 'Appliquer le théorème de convergence dominée en coupant l\'intervalle',
      statement: r`**Calculer** $\displaystyle \lim_{n \to +\infty} \int_{0}^{${z ? c : INF}} ${z ? r`\frac{${a} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t^n}{1 + t^n}` : r`\frac{${a} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t^n}{1 + t^{n + ${p}}}`}\, dt$.`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Fixe $t$ : la limite n'est pas la même selon que $t < 1$ ou $t > 1$.`, hint2: r`Pour $t < 1$, la limite est $${a}$. Pour $t > 1$, divise en haut et en bas par $t^n$.`,
      solution: r`**Limite simple.** Pour $0 \le t < 1$, $t^n \to 0$ et la fonction tend vers $${a}$. Pour $t > 1$, elle tend vers $${z ? b : r`\frac{${b}}{t^${p}}`.replace(r`\frac{-`, r`-\frac{`)}$. La valeur en $t = 1$ ne compte pas.

**Domination.** ${z ? r`Sur le segment $[0 ; ${c}]$, la valeur absolue est majorée par la constante $${Math.max(a, Math.abs(b))}$, qui est intégrable.` : r`Sur $[0 ; 1]$, la valeur absolue est majorée par $${a + Math.abs(b)}$ ; sur $[1 ; +\infty[$, elle est majorée par $\frac{${a + Math.abs(b)}}{t^${p}}$. Ces fonctions sont intégrables et ne dépendent pas de $n$.`}

**Conclusion.** La limite vaut ${z ? r`$${a} \times 1 ${b < 0 ? '-' : '+'} ${Math.abs(b)} \times ${c - 1} = ${fq(v)}$` : r`$\int_0^1 ${a}\, dt + \int_1^{+\infty} ${b < 0 ? '-' : ''}\frac{${Math.abs(b)}}{t^${p}}\, dt = ${a} ${pf(sim(b, p - 1))} = ${fq(v)}$`}.`
    });
  };

  const parSeconde = () => {
    const a = rnd(1, 3), b = rnd(-3, 4), c = rnd(1, 5), w = rnd(1, 3), g = lin([b, c], ['t', '']), v = fois([-w * w, 1], plus(sim(6 * b, a ** 4), sim(2 * c, a ** 3)));
    if (!v[0]) return parSeconde();
    return exo({
      title: 'Dériver deux fois sous l\'intégrale', skill: 'Dériver par rapport au paramètre, puis calculer en un point',
      statement: r`Soit $F(x) = \int_{0}^{+\infty} ${b ? `(${g})` : co(c)}\,e^{-${co(a)}t}\cos(${co(w)}xt)\, dt$ pour $x \in \mathbb{R}$. **Calculer $F''(0)$.**`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Dérive deux fois $\cos(${co(w)}xt)$ **par rapport à $x$**, à $t$ fixé.`, hint2: r`En $x = 0$, il reste $-${w > 1 ? `${w * w}` : ''}\int_0^{+\infty} t^2 ${b ? `(${g})` : r`\times ${c}`.replace(String.raw`\times 1`, '')}\,e^{-${co(a)}t}\, dt$. Rappel : $\int_0^{+\infty} t^ne^{-at}\, dt = \frac{n!}{a^{n+1}}$.`,
      solution: r`**Justification.** Les dérivées partielles par rapport à $x$ sont majorées, en valeur absolue, par $${b ? `${co(w)}t\\,|${g}|` : `${co(c * w)}t`}\,e^{-${co(a)}t}$ et $${b ? `${co(w * w)}t^2|${g}|` : `${co(c * w * w)}t^2`}\,e^{-${co(a)}t}$. Ces fonctions sont intégrables et ne dépendent pas de $x$ : $F$ est deux fois dérivable et on dérive sous l'intégrale.

**Calcul.** $F''(x) = -${w > 1 ? w * w : ''}\int_0^{+\infty} t^2${b ? `(${g})` : r` \times ${c}`.replace(String.raw` \times 1`, '')}\,e^{-${co(a)}t}\cos(${co(w)}xt)\, dt$. En $0$, le cosinus vaut $1$ :
$$F''(0) = -${w > 1 ? r`${w * w}\left(` : r`\left(`}${b ? r`${b < 0 ? '-' : ''}${Math.abs(b) > 1 ? r`${Math.abs(b)} \times ` : ''}${ff(6, a ** 4)} + ` : ''}${c > 1 ? r`${c} \times ` : ''}${ff(2, a ** 3)}\right) = ${fq(v)}.$$`
    });
  };

  const parBornes = () => {
    const a = rnd(-5, 9), b = rnd(-5, 9, [a]), m = rnd(0, 4), c = rnd(1, 4), z = rnd(0, 1), n = m + 1, A = sim(a, n), B = sim(b, n);
    const f = z ? r`\frac{${lin([a], [''])} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}xt}{1 + xt}` : `(${lin([b, a - b], ['', 'e^{-xt}']).replace(/^0/, '')})`;
    if (!a || !b || (z ? 0 : a === b)) return parBornes();
    return exo({
      title: 'Limites d\'une intégrale à paramètre', skill: 'Utiliser la convergence dominée avec un paramètre réel',
      statement: r`Pour $x > 0$, on pose $F(x) = \int_{0}^{1} ${co(c)}${m ? pui('t', m) : c > 1 ? r` \times ` : ''}${f}\, dt$.

**Donner le couple $\left(\lim_{x \to 0} F(x) ; \lim_{x \to +\infty} F(x)\right)$.**`,
      answer: rep([rq(sim(c * a, n)), rq(sim(c * b, n))]), placeholder: 'Ex. : (3/2 ; 1)',
      hint1: r`Fixe $t \in {]0 ; 1]}$ et cherche la limite de la fonction à intégrer quand $x \to 0$, puis quand $x \to +\infty$.`, hint2: z ? r`Le quotient tend vers $${a}$ quand $x \to 0$. Pour $x \to +\infty$, divise en haut et en bas par $xt$.` : r`$e^{-xt}$ tend vers $1$ quand $x \to 0$, et vers $0$ quand $x \to +\infty$ (pour $t > 0$).`,
      solution: r`**Domination.** Pour $x > 0$ et $t \in {]0 ; 1]}$, ${z ? r`le quotient est compris entre $${Math.min(a, b)}$ et $${Math.max(a, b)}$ : c'est une moyenne de $${a}$ et $${b}$ avec les poids $\frac{1}{1 + xt}$ et $\frac{xt}{1 + xt}$` : r`$0 \le e^{-xt} \le 1$, donc la parenthèse est comprise entre $${Math.min(a, b)}$ et $${Math.max(a, b)}$`}. La fonction est dominée par $${c * Math.max(Math.abs(a), Math.abs(b))}$, intégrable sur $[0 ; 1]$.

**Quand $x \to 0$.** La fonction tend vers $${m ? lin([c * a], [pui('t', m)]) : c * a}$, et $F(x) \to ${m ? r`${c * a} \times ${ff(1, n)} = ` : ''}${fq(sim(c * a, n))}$.

**Quand $x \to +\infty$.** Pour $t > 0$ fixé, la fonction tend vers $${m ? lin([c * b], [pui('t', m)]) : c * b}$, et $F(x) \to ${m ? r`${c * b} \times ${ff(1, n)} = ` : ''}${fq(sim(c * b, n))}$.

On passe d'un paramètre réel à une suite en prenant une suite $(x_n)$ quelconque qui tend vers la limite voulue.`
    });
  };

  const parDefaut = () => {
    const a = rnd(1, 7), b = rnd(1, 9), c = rnd(1, 5), z = rnd(0, 2), B = sim(b, c), A = plus([a, 1], B), av = a === 1 ? '' : r`On multiplie par $${a}$. `;
    const [f, why, pq] = [
      [r`\frac{${a === 1 ? '' : a}n}{(n + t)^2}`, r`\int_0^{+\infty} \frac{n}{(n + t)^2}\, dt = \left[-\frac{n}{n + t}\right]_0^{+\infty} = 1`, 'La courbe s\'étale vers l\'infini en gardant la même aire.'],
      [r`${co(a)}ne^{-nt}`, r`\int_0^{+\infty} ne^{-nt}\, dt = \left[-e^{-nt}\right]_0^{+\infty} = 1`, 'La courbe se concentre près de $0$ en gardant la même aire.'],
      [r`\frac{${a}}{n}e^{-t/n}`, r`\int_0^{+\infty} \frac{1}{n}e^{-t/n}\, dt = \left[-e^{-t/n}\right]_0^{+\infty} = 1`, 'La courbe s\'étale vers l\'infini en gardant la même aire.']
    ][z];
    return exo({
      title: 'Quand la domination est impossible', skill: 'Comparer la limite des intégrales et l\'intégrale de la limite',
      statement: r`Pour $n \ge 1$ et $t > 0$, soit $f_n(t) = ${f} + ${co(b)}e^{-${co(c)}t}$, et $f$ la limite simple de $(f_n)$.

**Donner le couple $(L ; I)$, avec $L = \lim_{n \to +\infty} \int_{0}^{+\infty} f_n(t)\, dt$ et $I = \int_{0}^{+\infty} f(t)\, dt$.**`,
      answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (7/2 ; 3/2)',
      hint1: r`Calcule séparément l'intégrale de chaque terme. Le second ne dépend pas de $n$.`, hint2: r`Le premier terme tend vers $0$ pour chaque $t > 0$, mais son intégrale ne dépend pas de $n$.`,
      solution: r`**Limite simple.** Pour $t > 0$ fixé, le premier terme tend vers $0$. Donc $f(t) = ${co(b)}e^{-${co(c)}t}$ et $I = ${fq(B)}$.

**Limite des intégrales.** $${why}$. ${av}Donc $\int_0^{+\infty} f_n = ${a} + ${fq(B)} = ${fq(A)}$ pour tout $n$, et $L = ${fq(A)}$.

**Conclusion.** $L \neq I$ : aucune fonction intégrable ne domine toutes les $f_n$, sinon le théorème donnerait l'égalité. ${pq}`
    });
  };

  const parLog = () => {
    const n = rnd(1, 3), a = rnd(0, 4), k = rnd(1, 6), F = [0, 1, 2, 6][n], v = sim((n % 2 ? -1 : 1) * F * k, (a + 1) ** (n + 1));
    return exo({
      title: 'Puissance de logarithme par dérivation', skill: 'Obtenir une intégrale en dérivant par rapport à un paramètre',
      statement: r`Pour $x > -1$, on rappelle que $\int_0^1 t^x\, dt = \frac{1}{x + 1}$.

**En déduire $I = \int_{0}^{1} ${co(k)}${pui('t', a)}${n === 1 ? r`\ln(t)` : `\\big(\\ln(t)\\big)^${n}`}\, dt$.**`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Quelle est la dérivée de $x \mapsto t^x = e^{x\ln(t)}$ ? Combien de fois faut-il dériver ?`, hint2: r`En dérivant $${n}$ fois, $\int_0^1 t^x\big(\ln(t)\big)^{${n}}\, dt = \frac{${n % 2 ? '-' : ''}${F}}{(x + 1)^${n + 1}}$. Quelle valeur de $x$ faut-il prendre ?`.replace('^{1}', ''),
      solution: r`**Dérivation.** On a $\frac{\partial}{\partial x}t^x = t^x\ln(t)$ : chaque dérivation fait apparaître un facteur $\ln(t)$. Sur $[c ; +\infty[$ avec $c > -1$, on domine par $t^c|\ln(t)|^j$, intégrable sur $]0 ; 1]$ : on peut dériver sous l'intégrale.

**Autre membre.** ${n === 1 ? r`La dérivée de $\frac{1}{x + 1}$ est $-\frac{1}{(x + 1)^2}$.` : r`La dérivée d'ordre $${n}$ de $\frac{1}{x + 1}$ est $\frac{${n % 2 ? '-' : ''}${F}}{(x + 1)^${n + 1}}$.`}

**En $x = ${a}$.** $I = ${k > 1 ? r`${k} \times ` : ''}\left(${n % 2 ? '-' : ''}\frac{${F}}{${a + 1}^${n + 1}}\right) = ${fq(v)}$.

**Contrôle du signe.** Sur $]0 ; 1[$, $\ln(t) < 0$ : l'intégrale est ${n % 2 ? 'négative' : 'positive'}.`
    });
  };

  const parErreur = () => erreur('intégrale à paramètre', 'Contrôler les hypothèses de domination et de dérivation', [
    () => { const k = rnd(1, 8); return { i: r`Un étudiant étudie $I_n = \int_0^1 \frac{t^n}{t + ${k}}\, dt$ quand $n \to +\infty$.`, k: 4, l: [
      r`Pour chaque $t \in [0 ; 1[$, $\frac{t^n}{t + ${k}} \to 0$ quand $n \to +\infty$.`, r`Pour tous $n$ et $t \in [0 ; 1]$, on a $0 \le \frac{t^n}{t + ${k}} \le ${ff(1, k)}$, et cette constante est intégrable sur $[0 ; 1]$.`, r`D'après le théorème de convergence dominée, $I_n \to 0$.`, r`Comme $I_n \to 0$, on a aussi $nI_n \to 0$.`, r`Donc $I_n$ est négligeable devant $\frac{1}{n}$.`],
    p: r`$nI_n$ est un produit de la forme « $\infty \times 0$ » : sa limite ne se déduit pas de celle de $I_n$.`, c: r`En intégrant par parties, $I_n = \frac{1}{n + 1}\left(${ff(1, k + 1)} + \int_0^1 \frac{t^{n+1}}{(t + ${k})^2}\, dt\right)$, et la dernière intégrale tend vers $0$. Donc $nI_n \to ${ff(1, k + 1)}$.` }; },
    () => { const a = rnd(1, 6); return { i: r`Un étudiant cherche la limite de $I_n = \int_0^{+\infty} f_n(t)\, dt$, avec $f_n(t) = \frac{${a}}{n}e^{-t/n}$.`, k: 3, l: [
      r`Pour chaque $t \ge 0$, $f_n(t) \to 0$ quand $n \to +\infty$.`, r`Pour $n \ge 1$ et $t \ge 0$, on a $0 \le f_n(t) \le ${a}$.`, r`La constante $${a}$ ne dépend pas de $n$ : le théorème de convergence dominée donne $I_n \to 0$.`, r`En particulier, $I_n \le \frac{1}{10}$ à partir d'un certain rang.`],
    p: r`La fonction dominante doit être **intégrable** sur $[0 ; +\infty[$. Une constante non nulle ne l'est pas.`, c: r`On calcule directement : $I_n = \left[-${co(a)}e^{-t/n}\right]_0^{+\infty} = ${a}$ pour tout $n$. La limite est $${a}$, pas $0$.` }; },
    () => { const k = rnd(1, 5); return { i: r`Un étudiant étudie la continuité de $F(x) = \int_0^{+\infty} \frac{e^{-xt}}{t + ${k}}\, dt$ sur $]0 ; +\infty[$.`, k: 3, l: [
      r`Pour chaque $t \ge 0$, la fonction $x \mapsto \frac{e^{-xt}}{t + ${k}}$ est continue.`, r`Pour $x > 0$ et $t \ge 0$, on a $\left|\frac{e^{-xt}}{t + ${k}}\right| \le ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-xt}$.`, r`La fonction $\varphi(t) = ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-xt}$ est intégrable : l'hypothèse de domination est vérifiée, donc $F$ est continue.`, r`En particulier, $F(x) \to F(1)$ quand $x \to 1$.`],
    p: r`Cette fonction $\varphi$ **dépend de $x$** : ce n'est pas une domination. La conclusion est juste, mais pas l'argument.`, c: r`Soit $a > 0$. Pour $x \ge a$, $\frac{e^{-xt}}{t + ${k}} \le ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-at}$, intégrable et indépendante de $x$. Donc $F$ est continue sur $[a ; +\infty[$ pour tout $a > 0$, donc sur $]0 ; +\infty[$.` }; },
    () => { const k = rnd(2, 6); return { i: r`Un étudiant dérive $F(x) = \int_0^1 e^{-${k}xt^2}\, dt$ sur $\mathbb{R}$.`, k: 2, l: [
      r`La fonction $(x, t) \mapsto e^{-${k}xt^2}$ est de classe $\mathcal{C}^1$ sur $\mathbb{R} \times [0 ; 1]$.`, r`La dérivée partielle par rapport à $x$ de la fonction à intégrer est $-${2 * k}xt\,e^{-${k}xt^2}$.`, r`Elle est continue sur $\mathbb{R} \times [0 ; 1]$, donc on peut dériver sous l'intégrale.`, r`Donc $F'(x) = -${2 * k}x\int_0^1 t\,e^{-${k}xt^2}\, dt$.`],
    p: r`Il a dérivé par rapport à $t$. Le paramètre est $x$ : la dérivée partielle est $-${k}t^2e^{-${k}xt^2}$.`, c: r`$F'(x) = -${k}\int_0^1 t^2e^{-${k}xt^2}\, dt$. L'argument de continuité sur un segment est correct.` }; },
    () => { const k = rnd(4, 7); return { i: r`Un étudiant calcule $\Gamma(${k})$.`, k: 3, l: [
      r`Pour tout $x > 0$, $\Gamma(x + 1) = x\,\Gamma(x)$.`, r`On a $\Gamma(1) = \int_0^{+\infty} e^{-t}\, dt = 1$.`, r`Par récurrence, $\Gamma(n) = n!$ pour tout entier $n \ge 1$.`, r`Donc $\Gamma(${k}) = ${G.factorial ? G.factorial(k) : [24, 120, 720, 5040][k - 4]}$.`],
    p: r`Il y a un décalage : $\Gamma(2) = 1 \times \Gamma(1) = 1 = 1!$, donc $\Gamma(n) = (n - 1)!$.`, c: r`$\Gamma(${k}) = ${k - 1}! = ${[6, 24, 120, 720][k - 4]}$.` }; },
    () => { const k = rnd(2, 7); return { i: r`Un étudiant dérive $F(x) = \int_0^{x} \cos(${k}xt)\, dt$ sur $\mathbb{R}$.`, k: 2, l: [
      r`La fonction $(x, t) \mapsto \cos(${k}xt)$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$.`, r`On dérive sous l'intégrale : $F'(x) = -\int_0^{x} ${k}t\sin(${k}xt)\, dt$.`, r`En particulier, $F'(0) = 0$.`],
    p: r`La borne dépend aussi de $x$ : il manque le terme $\cos(${k}x^2)$, qui vient de la variation de la borne.`, c: r`$F'(x) = \cos(${k}x^2) - \int_0^x ${k}t\sin(${k}xt)\, dt$, donc $F'(0) = 1$. On le retrouve en calculant $F(x) = \frac{\sin(${k}x^2)}{${k}x} \sim x$.` }; }
  ], 'Pour chaque majoration, pose trois questions : est-elle vraie pour tous les paramètres ? dépend-elle du paramètre ? est-elle intégrable ?', 'Contrôle aussi les calculs sur un cas simple : une petite valeur de $n$, ou $x = 0$.');

  const parManque = () => manque([
    { s: r`Les $f_n$ sont continues et intégrables sur $[0 ; +\infty[$ et $(f_n)$ converge simplement vers une fonction continue intégrable $f$.`, c: r`$\int_0^{+\infty} f_n \to \int_0^{+\infty} f$.`, h: [r`Il existe $\varphi$ intégrable telle que $|f_n(t)| \le \varphi(t)$ pour tous $n$ et $t$.`, r`$(f_n)$ converge uniformément vers $f$ sur $[0 ; +\infty[$.`, r`Les $f_n$ sont positives.`, r`Pour tous $n$ et $t$, $|f_n(t)| \le 1$.`],
      f: [
        r`Sur $[0 ; +\infty[$, une aire peut s'étaler : $\frac{1}{n}e^{-t/n}$ converge uniformément vers $0$, mais son intégrale vaut toujours $1$.`,
        r`$\frac{1}{n}e^{-t/n}$ est positive et converge vers $0$, mais son intégrale vaut toujours $1$.`,
        r`La constante $1$ n'est pas intégrable sur $[0 ; +\infty[$. Teste avec $\frac{1}{n}e^{-t/n}$, dont l'intégrale vaut toujours $1$.`
      ],
      p: r`C'est exactement l'hypothèse du théorème de convergence dominée.

Contre-exemple pour les autres : $f_n(t) = \frac{1}{n}e^{-t/n}$, pour $n \ge 1$. Elle est positive, majorée par $1$ et converge uniformément vers $0$, mais son intégrale vaut toujours $1$.` },
    { s: r`$f$ est continue sur $\mathbb{R} \times [0 ; +\infty[$ et, pour chaque $x$, $t \mapsto f(x, t)$ est intégrable. On pose $F(x) = \int_0^{+\infty} f(x, t)\, dt$.`, c: r`$F$ est continue sur $\mathbb{R}$.`, h: [r`Sur chaque segment $[a ; b]$ de valeurs de $x$, $|f(x, t)|$ est majoré par une fonction intégrable de $t$ seul.`, r`$f$ est bornée.`, r`$f$ est positive.`, r`$f$ est de classe $\mathcal{C}^1$.`],
      f: [
        r`Une constante n'est pas intégrable sur $[0 ; +\infty[$ : borner $f$ ne permet pas d'appliquer le théorème de convergence dominée.`,
        r`Le signe de $f$ ne contrôle pas la façon dont l'aire s'étale quand $x$ varie : teste avec $f(x, t) = x^2e^{-x^2(t + 1)}$ en $0$.`,
        r`La régularité de $f$ ne suffit pas : $f(x, t) = x^2e^{-x^2(t + 1)}$ est de classe $\mathcal{C}^1$, mais $F(0) = 0$ et $F(x) = e^{-x^2}$ sinon.`
      ],
      p: r`C'est la domination locale : elle donne la continuité sur chaque segment, donc sur $\mathbb{R}$.

Contre-exemple pour les autres : $f(x, t) = x^2e^{-x^2(t + 1)}$, positive, bornée et de classe $\mathcal{C}^1$. On trouve $F(0) = 0$ et $F(x) = e^{-x^2}$ si $x \neq 0$ : $F$ n'est pas continue en $0$.` },
    { s: r`$f$ et $\frac{\partial f}{\partial x}$ sont continues sur $\mathbb{R} \times [0 ; +\infty[$, et $F(x) = \int_0^{+\infty} f(x, t)\, dt$ existe pour tout $x$.`, c: r`$F'(x) = \int_0^{+\infty} \frac{\partial f}{\partial x}(x, t)\, dt$ pour tout $x$.`, h: [r`Sur chaque segment de valeurs de $x$, $\left|\frac{\partial f}{\partial x}(x, t)\right|$ est majoré par une fonction intégrable de $t$ seul.`, r`Sur chaque segment de valeurs de $x$, $|f(x, t)|$ est majoré par une fonction intégrable de $t$ seul.`, r`Pour chaque $x$, $t \mapsto \frac{\partial f}{\partial x}(x, t)$ est intégrable.`, r`$F$ est dérivable.`],
      f: [
        r`Cette domination donne la continuité de $F$. Pour dériver, quelle fonction passe sous l'intégrale ?`,
        r`Cela permet seulement d'écrire l'intégrale de droite. Avec $f(x, t) = x^3e^{-x^2t}$, elle vaut $0$ en $x = 0$, alors que $F'(0) = 1$.`,
        r`$F$ peut être dérivable sans que la formule soit vraie : pour $f(x, t) = x^3e^{-x^2t}$, $F(x) = x$, mais l'intégrale de droite vaut $0$ en $x = 0$.`
      ],
      p: r`Pour dériver, c'est la **dérivée partielle** qu'il faut dominer.

Contre-exemple pour les autres : $f(x, t) = x^3e^{-x^2t}$. On trouve $F(x) = x$, donc $F'(0) = 1$. Mais $\frac{\partial f}{\partial x}(0, t) = 0$ pour tout $t$, et l'intégrale de droite vaut $0$ en $x = 0$.` },
    { s: r`Les $u_n$ sont continues sur $[0 ; 1]$ et la série $\sum u_n(t)$ converge pour chaque $t$ vers $S(t)$.`, c: r`$\int_0^1 S = \sum_{n=0}^{+\infty} \int_0^1 u_n$.`, h: [r`La série $\sum \int_0^1 |u_n|$ converge et $S$ est continue.`, r`$S$ est continue.`, r`La série $\sum \int_0^1 u_n$ converge et $S$ est continue.`, r`Chaque $u_n$ est bornée et $S$ est continue.`],
      f: [
        r`La continuité de $S$ assure que son intégrale existe, pas qu'elle est égale à la somme des intégrales.`,
        r`Avec $u_n = f_{n+1} - f_n$ et $f_n(t) = n^2t(1 - t)^n$, on a $S = 0$ sur $[0 ; 1]$, mais la somme des intégrales vaut $1$.`,
        r`Une fonction continue sur $[0 ; 1]$ est toujours bornée : cela n'apporte rien. Il faut un contrôle sur toute la série.`
      ],
      p: r`C'est le théorème d'intégration terme à terme : il demande la convergence de la série des intégrales des **valeurs absolues**.

Contre-exemple pour les autres : $u_n = f_{n+1} - f_n$ avec $f_n(t) = n^2t(1 - t)^n$. La somme $S$ est nulle, mais $\sum \int_0^1 u_n = \lim \int_0^1 f_n = 1$.` }
  ], 'Quel théorème donne cette conclusion ? Que faut-il majorer, et par quoi ?', r`Teste sur des fonctions dont l'aire reste constante en s'étalant ou en se concentrant, comme $\frac{1}{n}e^{-t/n}$.`);

  const parJuger = () => juger({
    titre: 'Intégrales à paramètre : juger des affirmations', competence: 'Connaître les hypothèses exactes des théorèmes',
    sujet: r`On note $F(x) = \int_0^{+\infty} f(x, t)\, dt$, avec $f$ continue, et $\Gamma$ la fonction Gamma d'Euler.`,
    vrai: [
      propo(r`Pour montrer que $F$ est continue sur $]0 ; +\infty[$, il suffit de dominer $f$ sur chaque segment $[a ; b]$ contenu dans $]0 ; +\infty[$.`, true, r`La continuité est une propriété locale : tout $x > 0$ est à l'intérieur d'un tel segment.`),
      propo(r`Pour tout $x > 0$, $\Gamma(x + 1) = x\,\Gamma(x)$.`, true, r`C'est une intégration par parties.`),
      propo(r`Si $f(x, t)$ est croissante en $x$ pour chaque $t$, alors $F$ est croissante là où elle est définie.`, true, r`On intègre l'inégalité $f(x, t) \le f(x', t)$ : aucune domination n'est nécessaire.`),
      propo(r`$\Gamma$ est convexe sur $]0 ; +\infty[$.`, true, r`En dérivant deux fois sous l'intégrale, $\Gamma''(x) = \int_0^{+\infty} \big(\ln(t)\big)^2t^{x-1}e^{-t}\, dt > 0$.`),
      propo(r`Sur un segment, si des fonctions continues $f_n$ sont toutes majorées en valeur absolue par une même constante et convergent simplement vers $f$ continue, on peut échanger limite et intégrale.`, true, r`Une constante est intégrable sur un segment : le théorème de convergence dominée s'applique.`)
    ],
    faux: [
      propo(r`Si $(f_n)$ converge uniformément vers $f$ sur $[0 ; +\infty[$, alors $\int_0^{+\infty} f_n \to \int_0^{+\infty} f$.`, false, r`C'est vrai sur un segment, faux ici. Contre-exemple : $f_n(t) = \frac{1}{n}e^{-t/n}$.`),
      propo(r`Si on ne peut pas dominer $f$, alors $F$ n'est pas continue.`, false, r`La domination est une condition **suffisante**. Quand elle échoue, on ne peut rien conclure sans autre étude.`),
      propo(r`Pour tout entier $n \ge 1$, $\Gamma(n) = n!$.`, false, r`On a $\Gamma(n) = (n - 1)!$. Par exemple, $\Gamma(3) = 2$.`),
      propo(r`$\varphi(t) = e^{-xt}$ est une fonction dominante acceptable pour étudier $F$ sur $]0 ; +\infty[$.`, false, r`Elle dépend du paramètre $x$ : ce n'est pas une domination.`),
      propo(r`Pour dériver sous l'intégrale, il suffit de dominer $f$ elle-même.`, false, r`C'est la dérivée partielle $\frac{\partial f}{\partial x}$ qu'il faut dominer.`),
      propo(r`L'intégrale $\int_0^{+\infty} t^{x-1}e^{-t}\, dt$ converge pour $x = 0$.`, false, r`En $0$, la fonction est équivalente à $\frac{1}{t}$, qui n'est pas intégrable.`)
    ],
    indice: r`Récite les hypothèses de chaque théorème. Une condition suffisante n'est pas forcément nécessaire.`, indice2: r`Contre-exemple utile : $\frac{1}{n}e^{-t/n}$ sur $[0 ; +\infty[$. Pour $\Gamma$, calcule $\Gamma(1)$, $\Gamma(2)$ et $\Gamma(3)$.`
  });

  const parOrdre = () => pick([
    () => preuve('continuité sous le signe intégrale', r`Soit $f$ continue sur $I \times J$, avec $|f(x, t)| \le \varphi(t)$ et $\varphi$ intégrable sur $J$. On admet le théorème de convergence dominée. On veut démontrer que $F(x) = \int_J f(x, t)\, dt$ est continue en $x_0 \in I$.`, [
      r`Soit $(x_n)$ une suite quelconque de $I$ qui tend vers $x_0$. On pose $g_n(t) = f(x_n, t)$.`, r`Pour chaque $t$, la continuité de $f$ donne $g_n(t) \to f(x_0, t)$ : la suite de fonctions $(g_n)$ converge simplement.`,
      r`De plus, $|g_n(t)| \le \varphi(t)$ pour tout $n$, et cette majoration ne dépend pas de $n$.`, r`Ces deux points sont les hypothèses de la convergence dominée : $\int_J g_n \to \int_J f(x_0, t)\, dt$, c'est-à-dire $F(x_n) \to F(x_0)$.`,
      r`La suite $(x_n)$ était quelconque : par caractérisation séquentielle, $F$ est continue en $x_0$.`
    ], r`On passe d'un paramètre réel à une suite, car le théorème de convergence dominée parle de suites.`),
    () => preuve('équation fonctionnelle de Gamma', r`Soit $x > 0$. On veut démontrer que $\Gamma(x + 1) = x\,\Gamma(x)$, avec $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\, dt$.`, [
      r`On part de $\Gamma(x + 1) = \int_0^{+\infty} t^xe^{-t}\, dt$, qui converge.`, r`On l'intègre par parties : on dérive $t^x$ en $xt^{x-1}$ et on intègre $e^{-t}$ en $-e^{-t}$.`,
      r`Le crochet qui apparaît est $\left[-t^xe^{-t}\right]_0^{+\infty}$. Il est nul, car $x > 0$ en $0$ et par croissances comparées en $+\infty$.`, r`Il reste $\Gamma(x + 1) = \int_0^{+\infty} xt^{x-1}e^{-t}\, dt$.`, r`On sort la constante $x$ : on reconnaît $x\,\Gamma(x)$.`
    ], r`L'hypothèse $x > 0$ sert deux fois : pour la convergence de $\Gamma(x)$ et pour la valeur du crochet en $0$.`),
    () => preuve('limite nulle d\'une transformée de Laplace', r`Soit $f$ continue et bornée sur $[0 ; +\infty[$ et $F(x) = \int_0^{+\infty} f(t)\,e^{-xt}\, dt$ pour $x > 0$. On veut démontrer que $F(x) \to 0$ quand $x \to +\infty$.`, [
      r`$f$ est bornée : il existe $M$ tel que $|f(t)| \le M$ pour tout $t \ge 0$.`, r`On multiplie cette inégalité par $e^{-xt} > 0$ : $|f(t)\,e^{-xt}| \le Me^{-xt}$. Donc $F(x)$ existe.`,
      r`On intègre cette nouvelle majoration sur $[0 ; +\infty[$ : $|F(x)| \le M\int_0^{+\infty} e^{-xt}\, dt$.`, r`Cette dernière intégrale vaut $\frac{1}{x}$, donc $|F(x)| \le \frac{M}{x}$.`, r`On fait tendre $x$ vers $+\infty$ : par encadrement, $F(x) \to 0$.`
    ], r`Ici, une majoration directe suffit : il n'est pas toujours nécessaire d'utiliser un grand théorème.`),
    () => preuve('dériver l\'intégrale de Gauss avec un paramètre', r`Soit $F(x) = \int_0^{+\infty} e^{-t^2}\cos(xt)\, dt$. On veut démontrer que $F'(x) = -\frac{x}{2}F(x)$.`, [
      r`La dérivée partielle par rapport à $x$ de la fonction à intégrer est $-te^{-t^2}\sin(xt)$.`, r`Elle est majorée en valeur absolue par $te^{-t^2}$, intégrable et indépendante de $x$.`,
      r`Cette domination permet de dériver sous l'intégrale : $F'(x) = \int_0^{+\infty} -te^{-t^2}\sin(xt)\, dt$.`, r`On intègre par parties cette expression de $F'(x)$, en remarquant que $-te^{-t^2}$ est la dérivée de $\frac{1}{2}e^{-t^2}$.`,
      r`Le crochet est nul et il reste $-\int_0^{+\infty} \frac{1}{2}e^{-t^2} \times x\cos(xt)\, dt = -\frac{x}{2}F(x)$.`
    ], r`On trouve une équation différentielle. Avec $F(0) = \frac{\sqrt{\pi}}{2}$, elle donne $F(x) = \frac{\sqrt{\pi}}{2}e^{-x^2/4}$.`)
  ])();

  const parEquation = () => {
    const a = rnd(1, 6), b = rnd(1, 5), k = rnd(1, 5), m = sim(-b * b, 2 * a);
    return exo({
      title: 'Équation différentielle vérifiée par F', skill: 'Dériver sous l\'intégrale, puis intégrer par parties',
      statement: r`Soit $F(x) = \int_{0}^{+\infty} ${co(k)}e^{-${co(a)}t^2}\cos(${co(b)}xt)\, dt$ pour $x \in \mathbb{R}$. Il existe un réel $m$ tel que, pour tout $x$, $F'(x) = m\,x\,F(x)$.

**Que vaut $m$ ?**`,
      answer: rq(m), placeholder: 'Entier ou fraction',
      hint1: r`Dérive sous l'intégrale : tu obtiens un facteur $t\,e^{-${co(a)}t^2}$, qui se primitive facilement.`, hint2: r`Intègre par parties : $-t\,e^{-${co(a)}t^2}$ est la dérivée de $\frac{1}{${2 * a}}e^{-${co(a)}t^2}$, et le crochet est nul.`,
      solution: r`**Dérivation.** $\left|${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}\sin(${co(b)}xt)\right| \le ${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}$, intégrable et indépendante de $x$. Donc
$$F'(x) = -\int_0^{+\infty} ${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}\sin(${co(b)}xt)\, dt.$$

**Intégration par parties.** On intègre $-t\,e^{-${co(a)}t^2}$ en $\frac{1}{${2 * a}}e^{-${co(a)}t^2}$ et on dérive $\sin(${co(b)}xt)$ en $${co(b)}x\cos(${co(b)}xt)$. Le crochet est nul en $0$ et en $+\infty$ :
$$F'(x) = -\frac{${b}}{${2 * a}} \times ${co(b)}x\,F(x) = ${cf(m)}x\,F(x).$$

Donc $m = ${fq(m)}$. On en déduit $F(x) = F(0)\,e^{${cf(sim(m[0], 2 * m[1]))}x^2}$.`
    });
  };

  const parSerie = () => {
    const a = rnd(1, 4), k = rnd(1, 9), z = rnd(0, 2), c = [sim(k, 6 * a * a), sim(k, 12 * a * a), sim(k, 6 * a * a)][z];
    const [b0, b1, F, dev, terme, som] = [
      ['0', INF, r`\frac{${co(k)}t}{e^{${co(a)}t} - 1}`, r`\frac{1}{e^{${co(a)}t} - 1} = \sum_{n=1}^{+\infty} e^{-${co(a)}nt} \text{ pour } t > 0`, r`\int_0^{+\infty} t\,e^{-${co(a)}nt}\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`],
      ['0', INF, r`\frac{${co(k)}t}{e^{${co(a)}t} + 1}`, r`\frac{1}{e^{${co(a)}t} + 1} = \sum_{n=1}^{+\infty} (-1)^{n-1}e^{-${co(a)}nt} \text{ pour } t > 0`, r`\int_0^{+\infty} t\,e^{-${co(a)}nt}\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}`],
      ['0', '1', r`\frac{-${co(k)}t^{${a - 1}}\ln(t)}{1 - ${pui('t', a)}}`.replace('t^{0}', '').replace('t^{1}', 't'), r`\frac{${a > 1 ? pui('t', a - 1) : '1'}}{1 - ${pui('t', a)}} = \sum_{n=1}^{+\infty} t^{${co(a)}n - 1} \text{ pour } 0 < t < 1`, r`\int_0^1 -t^{${co(a)}n - 1}\ln(t)\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`]
    ][z];
    return exo({
      title: 'Intégrer une série terme à terme', skill: 'Développer en série, puis échanger somme et intégrale',
      statement: r`On rappelle que $${som}$. On écrit $I = \int_{${b0}}^{${b1}} ${F}\, dt$ sous la forme $I = c\,\pi^2$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: z === 2 ? r`Développe $\frac{1}{1 - ${pui('t', a)}}$ comme une série géométrique.` : r`Mets $e^{-${co(a)}t}$ en facteur en haut et en bas : une série géométrique apparaît.`, hint2: r`Pour chaque $n \ge 1$, $${terme}$.`,
      solution: r`**Série.** $${dev}$.

**Chaque terme.** Par parties, $${terme}$.

**Échange.** La série des intégrales des valeurs absolues est, à un facteur près, $\sum \frac{1}{n^2}$, qui converge : on peut intégrer terme à terme.

**Résultat.** $I = ${k > 1 || a > 1 ? `${ff(k, a * a)} \\times ` : ''}${z === 1 ? r`\frac{\pi^2}{12}` : r`\frac{\pi^2}{6}`}$, donc $c = ${fq(c)}$.`
    });
  };

  const parFrullani = () => {
    const a = rnd(0, 4), b = rnd(0, 7, [a]), q = sim(b + 1, a + 1), P = (n) => (n ? pui('t', n) : '1');
    return exo({
      title: 'Introduire un paramètre pour calculer une intégrale', skill: 'Dériver par rapport à un paramètre bien choisi',
      statement: r`L'intégrale $I = \int_{0}^{1} \frac{${P(b)} - ${P(a)}}{\ln(t)}\, dt$ converge et s'écrit $I = \ln(q)$.

**Que vaut $q$ ?**`,
      answer: rq(q), placeholder: 'Entier ou fraction',
      hint1: r`Pose $G(x) = \int_0^1 \frac{t^x - ${P(a)}}{\ln(t)}\, dt$ pour $x \ge 0$. Que vaut $G(${a})$ ? Quelle est la dérivée de $t^x$ par rapport à $x$ ?`, hint2: r`$G'(x) = \int_0^1 t^x\, dt = \frac{1}{x + 1}$ : le logarithme disparaît.`,
      solution: r`**Paramètre.** Pour $x \ge 0$, soit $G(x) = \int_0^1 \frac{t^x - ${P(a)}}{\ln(t)}\, dt$. On a $G(${a}) = 0$ et $I = G(${b})$.

**Dérivation.** $\frac{\partial}{\partial x}\left(\frac{t^x - ${P(a)}}{\ln(t)}\right) = t^x$, majorée par $1$ sur $]0 ; 1[$, qui est intégrable. Donc $G'(x) = \int_0^1 t^x\, dt = \frac{1}{x + 1}$.

**Conclusion.** $I = G(${b}) - G(${a}) = \int_{${a}}^{${b}} \frac{dx}{x + 1} = \ln(${b + 1})${a ? ` - \\ln(${a + 1})` : ''}$, donc $q = ${fq(q)}$.

**Contrôle du signe.** ${b > a ? 'Sur $]0 ; 1[$, le numérateur et $\\ln(t)$ sont négatifs : $I > 0$, et $q > 1$.' : 'Sur $]0 ; 1[$, le numérateur est positif et $\\ln(t)$ est négatif : $I < 0$, et $q < 1$.'}`
    });
  };

  const parSinus = () => {
    const m = rnd(1, 4), z = rnd(0, 2), k = rnd(1, 7), rac = r`${m === 1 ? '' : m}\sqrt{3}`, c = sim(k, [4, 6, 3][z]);
    const [x, b, t, an] = [[`${m}`, `${m}`, '1', r`\frac{\pi}{4}`], [rac, `${m}`, r`\frac{1}{\sqrt{3}}`, r`\frac{\pi}{6}`], [`${m}`, rac, r`\sqrt{3}`, r`\frac{\pi}{3}`]][z], C = (s) => (s === '1' ? '' : s);
    return exo({
      title: 'Sinus sur t avec un facteur exponentiel', skill: 'Calculer une intégrale en dérivant, puis en utilisant une limite',
      statement: r`On écrit $I = \int_{0}^{+\infty} \frac{${co(k)}e^{-${C(x)}t}\sin(${C(b)}t)}{t}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Remplace $${x}$ par un paramètre $x > 0$ : $F(x) = \int_0^{+\infty} \frac{e^{-xt}\sin(${C(b)}t)}{t}\, dt$, puis dérive.`, hint2: r`$F'(x) = -\int_0^{+\infty} e^{-xt}\sin(\omega t)\, dt = -\frac{\omega}{x^2 + \omega^2}$, avec $\omega = ${b}$, et $F(x) \to 0$ quand $x \to +\infty$.`,
      solution: r`**Dérivation.** On note $\omega = ${b}$. Pour $x \ge a > 0$, la dérivée partielle $-e^{-xt}\sin(\omega t)$ est dominée par $e^{-at}$, intégrable. Donc
$$F'(x) = -\int_0^{+\infty} e^{-xt}\sin(\omega t)\, dt = -\frac{\omega}{x^2 + \omega^2}.$$

**Primitive.** $F(x) = K - \arctan\left(\frac{x}{\omega}\right)$. Comme $|\sin(\omega t)| \le \omega t$, $|F(x)| \le \frac{\omega}{x} \to 0$ en $+\infty$, donc $K = \frac{\pi}{2}$. Pour $x > 0$, on obtient $F(x) = \arctan\left(\frac{\omega}{x}\right)$.

**Valeur.** Ici $\frac{\omega}{x} = ${t}$, donc $F(x) = ${an}$. ${k > 1 ? `On multiplie par $${k}$ : ` : 'Donc '}$c = ${fq(c)}$.`
    });
  };

  Object.assign(G, {
    'complement_L2-PAR'(tier) {
      return tire(tier, {
        1: [parDomaine, parSimple, parGamma],
        2: [parDominantes, parMeilleure, parMorceaux, parSeconde],
        3: [parBornes, parDefaut, parLog, parErreur, parManque, parJuger, parOrdre],
        4: [parEquation, parSerie, parFrullani, parSinus, parOrdre]
      });
    }
  });

  // ===================================================================== L2-MUL : intégrales multiples
  /** Polygone à sommets entiers, colorié sur un quadrillage, avec ses sommets marqués */
  const domaine = (S, label, extra = null) => {
    const xs = S.map((p) => p[0]), ys = S.map((p) => p[1]), P = plan(Math.min(0, ...xs) - 1, Math.max(0, ...xs) + 1, Math.min(0, ...ys) - 1, Math.max(0, ...ys) + 1, 34), M = S.map(([x, y]) => [P.X(x), P.Y(y)]);
    return svg(P.w, P.h, label, P.body + aire(M) + trace(M.concat([M[0]])) + M.map(([x, y]) => dot(x, y, BLUE)).join('') + (extra ? extra(P) : ''));
  };
  const mono = (c, x, i, y, j) => lin([c], [pui(x, i) + pui(y, j)]);

  const mulBornes = () => {
    const v = rnd(0, 1), a = rnd(3, 5); let l0, l1, u0, u1, x0;
    do { l0 = rnd(-2, 2); l1 = rnd(-2, 2); u0 = rnd(l0, 5); u1 = rnd(l1, 5); } while (u0 - l0 + u1 - l1 < 4 || (l0 === l1 && u0 === u1));
    x0 = rnd(1, a - 1);
    const at = (p, q) => sim(p * a + (q - p) * x0, a), lo = at(l0, l1), hi = at(u0, u1);
    let S = [[0, l0], [a, l1], [a, u1], [0, u0]].filter((p, i, t) => t.findIndex((s) => s[0] === p[0] && s[1] === p[1]) === i); if (v) S = S.map(([x, y]) => [y, x]);
    const [f, g] = v ? ['y', 'x'] : ['x', 'y'];
    const fig = domaine(S, `Domaine D colorié : polygone de sommets ${S.map(vec).join(', ')}.`, (P) => (v ? L(P.X(val(lo)), P.Y(x0), P.X(val(hi)), P.Y(x0), { c: RED, w: 3 }) : L(P.X(x0), P.Y(val(lo)), P.X(x0), P.Y(val(hi)), { c: RED, w: 3 })));
    return exo({
      title: 'Lire les bornes d\'une intégrale double', skill: 'Décrire un domaine par tranches à partir d\'une figure',
      statement: r`Voici un domaine $D$ du plan. On veut écrire $\iint_D f(x, y)\, dx\, dy$ en intégrant d'abord par rapport à $${g}$, à $${f}$ fixé.${fig}**Pour $${f} = ${x0}$ (segment rouge), entre quelles valeurs varie $${g}$ ?**

*Écrire le couple (plus petite valeur ; plus grande valeur).*`,
      answer: rep([rq(lo), rq(hi)]), placeholder: 'Ex. : (1/2 ; 3)',
      hint1: v ? 'À $y$ fixé, on parcourt une ligne horizontale : cherche où elle entre dans $D$ et où elle en sort.' : 'À $x$ fixé, on parcourt une ligne verticale : cherche où elle entre dans $D$ et où elle en sort.', hint2: r`Écris l'équation des deux côtés traversés, sous la forme $${g} = \alpha ${f} + \beta$, à partir de deux sommets.`,
      solution: r`Les deux côtés traversés ont pour équations $${g} = ${cote(l0, l1, a, f)}$ et $${g} = ${cote(u0, u1, a, f)}$ (on les trouve avec les sommets situés en $${f} = 0$ et $${f} = ${a}$).

Pour $${f} = ${x0}$, $${g}$ va donc de $${fq(lo)}$ à $${fq(hi)}$.

En général, pour $0 \le ${f} \le ${a}$ :
$$\iint_D f = \int_0^{${a}} \left(\int_{${cote(l0, l1, a, f)}}^{${cote(u0, u1, a, f)}} f(x, y)\, d${g}\right) d${f}.$$`
    });
  };
  /** Droite passant par (0 ; p) et (a ; q), en LaTeX */
  const cote = (p, q, a, x) => { const m = sim(q - p, a); return m[0] ? `${cf(m)}${x}${p ? ` ${pm(p)}` : ''}` : `${p}`; };

  const mulSecteur = () => {
    const r1 = rnd(0, 3), r2 = r1 + rnd(1, 3), [n, d, cond, th] = pick([[1, 4, r`0 \le y \le x`, r`0 \le \theta \le \frac{\pi}{4}`], [1, 2, r`x \ge 0 \text{ et } y \ge 0`, r`0 \le \theta \le \frac{\pi}{2}`], [1, 1, r`y \ge 0`, r`0 \le \theta \le \pi`], [1, 4, r`0 \le x \le y`, r`\frac{\pi}{4} \le \theta \le \frac{\pi}{2}`], [1, 2, r`y \ge |x|`, r`\frac{\pi}{4} \le \theta \le \frac{3\pi}{4}`], [3, 4, r`y \ge 0 \text{ et } y \ge -x`, r`0 \le \theta \le \frac{3\pi}{4}`]]);
    const c = sim((r2 * r2 - r1 * r1) * n, 2 * d);
    return exo({
      title: 'Aire d\'un secteur de couronne', skill: 'Traduire un domaine en coordonnées polaires',
      statement: r`Soit $D$ l'ensemble des points $(x, y)$ tels que $${r1 ? `${r1 * r1} \\le ` : ''}x^2 + y^2 \le ${r2 * r2}$ et $${cond}$. L'aire de $D$ s'écrit $c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Fais un dessin, puis écris les conditions sur $r$ et sur $\theta$.`, hint2: r`$dx\, dy = r\, dr\, d\theta$, avec $${r1} \le r \le ${r2}$. Quel est l'angle total balayé ?`,
      solution: r`En polaires, $D$ correspond à $${r1} \le r \le ${r2}$ et $${th}$ : l'angle total vaut $${pis([n, d])}$.

$$\text{Aire}(D) = \iint_D dx\, dy = ${pis([n, d])} \times \int_{${r1}}^{${r2}} r\, dr = ${pis([n, d])} \times ${ff(r2 * r2 - r1 * r1, 2)} = ${pis(c)}.$$

**Contrôle.** C'est la fraction $${ff(n, 2 * d)}$ de l'aire ${r1 ? 'de la couronne' : 'du disque'}, qui vaut $${r2 * r2 - r1 * r1 === 1 ? '' : r2 * r2 - r1 * r1}\pi$.`
    });
  };

  const mulPave = () => {
    const a = rnd(1, 3), b = rnd(1, 3), c = rnd(1, 3), k = rnd(1, 6), i = rnd(1, 2), j = rnd(1, 2), m = rnd(-4, 6, [0]), A = sim(k * a ** (i + 1) * b ** (j + 1) * c, (i + 1) * (j + 1)), B = sim(m * a * b * c * c, 2), I = plus(A, B);
    return exo({
      title: 'Intégrale triple sur un pavé', skill: 'Appliquer le théorème de Fubini en dimension 3',
      statement: r`Soit $P = [0 ; ${a}] \times [0 ; ${b}] \times [0 ; ${c}]$. **Calculer** $I = \iiint_P (${mono(k, 'x', i, 'y', j)} ${m < 0 ? '-' : '+'} ${co(Math.abs(m))}z)\, dx\, dy\, dz$.`,
      answer: rq(I), placeholder: 'Entier ou fraction',
      hint1: 'Sépare la somme en deux intégrales. Dans chacune, la fonction est un produit de fonctions d\'une seule variable.', hint2: r`N'oublie pas les variables absentes : $\int_0^{${c}} dz = ${c}$ pour le premier terme, et $${a} \times ${b}$ pour le second.`,
      solution: r`**Premier terme.** $${k > 1 ? `${k} \\times ` : ''}\int_0^{${a}} ${pui('x', i)}\, dx \times \int_0^{${b}} ${pui('y', j)}\, dy \times \int_0^{${c}} dz = ${k > 1 ? `${k} \\times ` : ''}${ff(a ** (i + 1), i + 1)} \times ${ff(b ** (j + 1), j + 1)} \times ${c} = ${fq(A)}$.

**Second terme.** $${m} \times ${a} \times ${b} \times \int_0^{${c}} z\, dz = ${m * a * b} \times ${ff(c * c, 2)} = ${fq(B)}$.

Donc $I = ${fq(A)} ${pf(B)} = ${fq(I)}$.`
    });
  };

  const mulInverser = () => {
    const a = rnd(1, 4), p = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3]]), z = rnd(0, 1), A = p[1] > 1 ? a * p[1] : a, B = A * p[0] / p[1]; if (A > 6 || B > 6) return mulInverser();
    const q = sim(p[1], p[0]), S = z ? [[0, 0], [A, B], [0, B]] : [[0, 0], [A, 0], [A, B]], fig = domaine(S, `Domaine D colorié : triangle de sommets ${S.map(vec).join(', ')}.`), lig = `${cf(p)}x`;
    return exo({
      title: 'Nouvelles bornes après inversion', skill: 'Échanger l\'ordre d\'intégration en s\'aidant d\'un dessin',
      statement: r`On considère
$$I = \int_{0}^{${A}} \left(\int_{${z ? lig : 0}}^{${z ? B : lig}} f(x, y)\, dy\right) dx,$$
intégrale de $f$ sur le domaine $D$ de la figure.${fig}En échangeant l'ordre, on peut écrire $\displaystyle I = \int_{0}^{B} \left(\int_{${z ? '0' : 'my'}}^{${z ? 'my' : 'M'}} f(x, y)\, dx\right) dy$.

**Donner ${z ? 'le couple $(B ; m)$' : 'le triplet $(B ; m ; M)$'}.**`,
      answer: rep(z ? [B, rq(q)] : [B, rq(q), A]), placeholder: z ? 'Ex. : (4 ; 1/2)' : 'Ex. : (4 ; 1/2 ; 2)',
      hint1: r`Fixe $y$ et parcours une ligne horizontale de gauche à droite : où entre-t-elle dans le triangle, où en sort-elle ?`, hint2: r`La droite oblique a pour équation $y = ${lig}$. Exprime $x$ en fonction de $y$.`,
      solution: r`Le domaine est $D = \{(x, y) : 0 \le x \le ${A},\ ${z ? `${lig} \\le y \\le ${B}` : `0 \\le y \\le ${lig}`}\}$.

**Bornes en $y$.** Sur la figure, $y$ varie de $0$ à $${B}$ : $B = ${B}$.

**Bornes en $x$.** Pour $y$ fixé, la droite oblique donne $x = ${cf(q)}y$. ${z ? r`On va de l'axe vertical ($x = 0$) à la droite : $0 \le x \le ${cf(q)}y$.` : r`On va de la droite au côté vertical $x = ${A}$ : $${cf(q)}y \le x \le ${A}$.`}

Donc ${z ? `$(B ; m) = (${B} ; ${fq(q)})$` : `$(B ; m ; M) = (${B} ; ${fq(q)} ; ${A})$`}. Les bornes extérieures sont toujours des constantes.`
    });
  };

  const mulTriangle = () => {
    let S, D; do { S = [[rnd(-2, 3), rnd(-1, 3)], [rnd(-2, 4), rnd(-1, 4)], [rnd(-2, 4), rnd(-1, 4)]]; if (rnd(0, 1)) S[1][0] = S[0][0]; else S[1][1] = S[0][1]; D = Math.abs((S[1][0] - S[0][0]) * (S[2][1] - S[0][1]) - (S[2][0] - S[0][0]) * (S[1][1] - S[0][1])); } while (D < 3 || D > 16);
    const a = rnd(-3, 4), b = rnd(-3, 4, [0]), c = rnd(-4, 6), sx = S[0][0] + S[1][0] + S[2][0], sy = S[0][1] + S[1][1] + S[2][1], m = sim(a * sx + b * sy + 3 * c, 3), I = fois([D, 2], m);
    if (!a && !c) return mulTriangle();
    return exo({
      title: 'Intégrale sur un triangle lu sur une figure', skill: 'Calculer une intégrale double sur un triangle',
      statement: r`Le triangle $T$ colorié a ses sommets sur le quadrillage.${domaine(S, `Triangle T colorié, de sommets ${S.map(vec).join(', ')}.`)}**Calculer $\iint_T (${lin([a, b, c], ['x', 'y', ''])})\, dx\, dy$.**`,
      answer: rq(I), placeholder: 'Entier ou fraction',
      hint1: r`La fonction est affine : son intégrale est l'aire de $T$ multipliée par sa valeur au centre de gravité.`, hint2: r`Les coordonnées du centre de gravité sont les moyennes de celles des sommets. L'aire est la moitié de base × hauteur.`,
      solution: r`**Lecture.** Les sommets sont $${S.map((s) => `(${s[0]} ; ${s[1]})`).join('$, $')}$. L'aire vaut $${ff(D, 2)}$.

**Centre de gravité.** $G = \left(${fq(sim(sx, 3))} ; ${fq(sim(sy, 3))}\right)$, et la fonction y vaut $${fq(m)}$.

**Résultat.** $\iint_T = ${ff(D, 2)} \times ${parf(m)} = ${fq(I)}$.

Pourquoi ? Par linéarité, $\iint_T x\, dx\, dy = \text{Aire}(T) \times x_G$, et de même pour $y$. On peut aussi intégrer par tranches, mais le calcul est plus long.`
    });
  };

  const mulTranches = () => {
    const h = rnd(1, 4), a = rnd(1, 4), b = rnd(0, 3), c = rnd(0, 3), d = rnd(1, 4), z = rnd(0, 1);
    // Côtés : a z + b et c z + d, ou base en bas : a(h - z) et a(h - z) + d
    const [s1, s2, q] = z ? [`${co(a)}(${h} - z)`, `${co(a)}(${h} - z) + ${d}`, [a * a * h * h + a * h * d, -2 * a * a * h - a * d, a * a]] : [lin([a, b], ['z', '']), lin([c, d], ['z', '']), [b * d, a * d + b * c, a * c]];
    const V = plus(plus([q[0] * h, 1], sim(q[1] * h * h, 2)), sim(q[2] * h ** 3, 3));
    return exo({
      title: 'Volume par tranches horizontales', skill: 'Calculer un volume comme intégrale de l\'aire des sections',
      statement: r`Un solide est compris entre les plans $z = 0$ et $z = ${h}$. À la hauteur $z$, sa section horizontale est un rectangle de côtés $${s1}$ et $${s2}$.

**Calculer son volume.**`,
      answer: rq(V), placeholder: 'Entier ou fraction',
      hint1: r`Quelle est l'aire $A(z)$ de la section à la hauteur $z$ ?`, hint2: r`Le volume est $\int_0^{${h}} A(z)\, dz$. Développe $A(z)$ avant d'intégrer.`,
      solution: r`L'aire de la section est $A(z) = ${z ? s1 : `(${s1})`}(${s2}) = ${lin(q, ['', 'z', 'z^2'])}$.

D'après Fubini, on intègre d'abord sur $(x, y)$, à $z$ fixé, ce qui donne cette aire, puis sur $z$ :
$$V = \int_0^{${h}} \left(${lin(q, ['', 'z', 'z^2'])}\right) dz = ${fq(V)}.$$

**Contrôle.** Le volume doit être compris entre $${h}$ fois la plus petite section, soit $${h * Math.min(q[0], q[0] + q[1] * h + q[2] * h * h)}$, et $${h}$ fois la plus grande, soit $${h * Math.max(q[0], q[0] + q[1] * h + q[2] * h * h)}$.`
    });
  };

  const mulSymetrie = () => {
    const R = rnd(1, 4), a = rnd(1, 4), b = rnd(1, 4), z = rnd(0, 1), D = z ? r`le rectangle $[-${a} ; ${a}] \times [-${b} ; ${b}]$` : r`le disque de centre $(0, 0)$ et de rayon $${R}$`, k = rnd(2, 5), i = pick([1, 3]), j = pick([0, 2]);
    return reperer({
      titre: 'Repérer les intégrales nulles par symétrie', competence: 'Utiliser les symétries d\'un domaine',
      sujet: r`$D$ est ${D}. Quelles fonctions ont une intégrale **nulle** sur $D$ ?`,
      indice: r`$D$ ne change pas quand on remplace $x$ par $-x$, ou $y$ par $-y$. Que devient la fonction ?`, indice2: r`Si $f(-x, y) = -f(x, y)$, ou si $f(x, -y) = -f(x, y)$, les contributions se compensent deux à deux.`
    }, [
      [r`$f(x, y) = ${mono(1, 'x', i, 'y', j)}$`, r`Elle est impaire en $x$ et $D$ est symétrique : l'intégrale est nulle.`],
      [r`$f(x, y) = ${k}xy$`, r`Elle est impaire en $x$ (et aussi en $y$) : l'intégrale est nulle.`],
      [r`$f(x, y) = \sin(y)\,e^{x}$`, r`Elle est impaire en $y$ : l'intégrale est nulle.`],
      [r`$f(x, y) = \frac{y}{x^2 + y^2 + ${k}}$`, r`Elle est impaire en $y$ : l'intégrale est nulle.`]
    ], [
      [r`$f(x, y) = ${k}x^2$`, r`Elle est positive et non nulle : son intégrale est strictement positive.`],
      [r`$f(x, y) = x + ${k}$`, r`Le terme $x$ a une intégrale nulle, mais la constante $${k}$ donne $${k}$ fois l'aire de $D$.`],
      [r`$f(x, y) = |x|$`, r`Elle est paire en $x$ et positive : son intégrale est strictement positive.`],
      [r`$f(x, y) = (x + y)^2$`, r`Elle est positive et non nulle. En développant, seul le terme $2xy$ a une intégrale nulle.`],
      [r`$f(x, y) = x\sin(x)$`, r`Le produit de deux fonctions impaires en $x$ est **pair** : rien ne se compense. Sur chaque tranche horizontale $[-c ; c]$, on trouve $2\big(\sin(c) - c\cos(c)\big)$, strictement positif ici car $0 < c \le 4$.`]
    ]);
  };

  const mulPolaires = () => {
    const r1 = rnd(0, 2), r2 = r1 + rnd(1, 2), k = rnd(1, 6), z = rnd(0, 3);
    const [f, g, n, tr, ti] = [['xy', r`r^2\cos(\theta)\sin(\theta)`, 3, [1, 2], r`\cos(\theta)\sin(\theta)`], ['x', r`r\cos(\theta)`, 2, [1, 1], r`\cos(\theta)`], [r`\frac{xy}{x^2 + y^2}`, r`\cos(\theta)\sin(\theta)`, 1, [1, 2], r`\cos(\theta)\sin(\theta)`], [r`\frac{y}{\sqrt{x^2 + y^2}}`, r`\sin(\theta)`, 1, [1, 1], r`\sin(\theta)`]][z];
    const rad = sim(r2 ** (n + 1) - r1 ** (n + 1), n + 1), I = fois([k, 1], fois(rad, tr));
    return exo({
      title: 'Quart de couronne en polaires', skill: 'Choisir les coordonnées polaires et séparer les variables',
      statement: r`Soit $D = \{(x, y) : x > 0,\ y > 0,\ ${r1 ? `${r1 * r1} \\le` : '0 <'} x^2 + y^2 \le ${r2 * r2}\}$. **Calculer** $I = \iint_D ${k > 1 ? (z > 1 ? f.replace(r`\frac{`, r`\frac{${k}`) : k + f) : f}\, dx\, dy$.`,
      answer: rq(I), placeholder: 'Entier ou fraction',
      hint1: r`Écris $D$ et la fonction avec $r$ et $\theta$. N'oublie pas le facteur $r$ de $dx\, dy$.`, hint2: r`L'intégrale se sépare : $\int_0^{\pi/2} ${ti}\, d\theta \times \int_{${r1}}^{${r2}} ${k > 1 ? k : ''}${pui('r', n)}\, dr$.`,
      solution: r`**Domaine.** $${r1} ${r1 ? r`\le` : '<'} r \le ${r2}$ et $0 < \theta < \frac{\pi}{2}$.

**Fonction.** Elle s'écrit $${k > 1 ? k + r`\,` : ''}${g}$, et $dx\, dy = r\, dr\, d\theta$.

**Calcul.** $\int_0^{\pi/2} ${ti}\, d\theta = ${fq(tr)}$ et $\int_{${r1}}^{${r2}} ${pui('r', n)}\, dr = ${fq(rad)}$. Donc
$$I = ${k > 1 ? r`${k} \times ` : ''}${fq(tr)} \times ${fq(rad)} = ${fq(I)}.$$`
    });
  };

  const mulCylindre = () => {
    const h = rnd(1, 4), R = rnd(1, 3), k = rnd(1, 6), z = rnd(0, 3);
    const [D, f, c, calc] = [
      [r`x^2 + y^2 \le z^2 \text{ et } 0 \le z \le ${h}`, 'z', sim(k * h ** 4, 4), r`\int_0^{${h}} z \times \left(2\pi\int_0^{z} r\, dr\right) dz = \int_0^{${h}} \pi z^3\, dz = ${pis(sim(h ** 4, 4))}`],
      [r`x^2 + y^2 \le z^2 \text{ et } 0 \le z \le ${h}`, 'x^2 + y^2', sim(k * h ** 5, 10), r`\int_0^{${h}} \left(2\pi\int_0^{z} r^3\, dr\right) dz = \int_0^{${h}} \frac{\pi z^4}{2}\, dz = ${pis(sim(h ** 5, 10))}`],
      [r`x^2 + y^2 \le ${R * R} \text{ et } 0 \le z \le ${h}`, 'x^2 + y^2', sim(k * h * R ** 4, 2), r`${h > 1 ? r`${h} \times ` : ''}2\pi\int_0^{${R}} r^3\, dr = ${pis(sim(h * R ** 4, 2))}`],
      [r`x^2 + y^2 \le z \le ${h}`, '1', sim(k * h * h, 2), r`\int_0^{${h}} \pi(\sqrt{z})^2\, dz = \pi\int_0^{${h}} z\, dz = ${pis(sim(h * h, 2))}`]
    ][z], F = k === 1 ? (f.length > 3 ? `(${f})` : f) : f === '1' ? `${k}` : f === 'z' ? `${k}z` : `${k}(${f})`;
    return exo({
      title: 'Intégrale triple en coordonnées cylindriques', skill: 'Décrire un solide de révolution en cylindriques',
      statement: r`Soit $V$ l'ensemble des points $(x, y, z)$ tels que $${D}$. On écrit $\iiint_V ${F}\, dx\, dy\, dz = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Pour $z$ fixé, quelle est la section de $V$ ? Avec quel rayon ?`, hint2: r`$dx\, dy\, dz = r\, dr\, d\theta\, dz$ et $x^2 + y^2 = r^2$. Intègre d'abord sur la section, puis sur $z$.`,
      solution: r`Pour $z$ fixé, la section est un disque de rayon $${z === 2 ? R : z === 3 ? r`\sqrt{z}` : 'z'}$. En cylindriques, $dx\, dy\, dz = r\, dr\, d\theta\, dz$. Sans le facteur constant, l'intégrale vaut
$$${calc}.$$

${k > 1 ? `On multiplie par $${k}$ : ` : 'Donc '}$c = ${fq(c)}$.`
    });
  };

  const mulDecentre = () => {
    const a = rnd(-3, 4), b = rnd(-3, 4), R = rnd(1, 4), z = rnd(0, 1); if (!a && !b) return mulDecentre();
    const c0 = a * a + b * b - R * R, eq = `${lin([1, 1, -2 * a, -2 * b, c0], ['x^2', 'y^2', 'x', 'y', ''])} \\le 0`, u = rnd(-3, 4), v = rnd(-3, 4), w = rnd(-5, 6), m = u * a + v * b + w; if (!z && (!m || (!u && !v))) return mulDecentre();
    const c = z ? sim(R ** 4 + 2 * R * R * (a * a + b * b), 2) : [R * R * m, 1], X = a ? (r`${a} + r\cos(\theta)`) : r`r\cos(\theta)`, Y = b ? r`${b} + r\sin(\theta)` : r`r\sin(\theta)`;
    return exo({
      title: 'Disque décentré', skill: 'Centrer les coordonnées polaires au bon endroit',
      statement: r`Soit $D = \{(x, y) : ${eq}\}$. On écrit $\iint_D (${z ? 'x^2 + y^2' : lin([u, v, w], ['x', 'y', ''])})\, dx\, dy = c\,\pi$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Mets l'inégalité sous la forme $(x - a)^2 + (y - b)^2 \le R^2$.`, hint2: r`$D$ est le disque de centre $(${a} ; ${b})$ et de rayon $${R}$. Pose $x = ${X}$ et $y = ${Y}$.`,
      solution: r`**Domaine.** En complétant les carrés, on trouve le disque de centre $(${a} ; ${b})$ et de rayon $${R}$.

**Changement de variables.** $x = ${X}$, $y = ${Y}$, avec $0 \le r \le ${R}$ : le jacobien vaut toujours $r$.

**Calcul.** Les termes en $\cos(\theta)$ et en $\sin(\theta)$ ont une intégrale nulle sur un tour complet. ${z ? r`Il reste $r^2 + ${a * a + b * b}$ :
$$\iint_D = 2\pi\int_0^{${R}} (r^2 + ${a * a + b * b})\,r\, dr = 2\pi\left(${ff(R ** 4, 4)} + ${ff((a * a + b * b) * R * R, 2)}\right) = ${pis(c)}.$$` : r`Il reste la valeur au centre, $${m}$, multipliée par l'aire $${R > 1 ? R * R : ''}\pi$ : on trouve $${pis(c)}$.`}

Donc $c = ${fq(c)}$.`
    });
  };

  const mulErreur = () => erreur('intégrale double', 'Contrôler le domaine, l\'élément d\'aire et l\'ordre d\'intégration', [
    () => { const R = rnd(2, 6); return { i: r`Un étudiant calcule le volume $V$ compris entre le plan $z = 0$ et la surface $z = ${R * R} - x^2 - y^2$.`, k: 4, l: [
      r`La surface est au-dessus du plan sur le disque $D$ de centre $(0, 0)$ et de rayon $${R}$.`, r`Donc $V = \iint_D (${R * R} - x^2 - y^2)\, dx\, dy$.`, r`En polaires, $V = 2\pi\int_0^{${R}} (${R * R} - r^2)\,r\, dr$.`, r`Or $\int_0^{${R}} (${R * R} - r^2)\,r\, dr = ${R * R} \times ${ff(R * R, 2)} - ${ff(R ** 3, 3)}$.`, r`On obtient $V = ${pis(sim(3 * R ** 4 - 2 * R ** 3, 3))}$.`],
    p: r`Le second terme à intégrer est $r^2 \times r = r^3$, dont une primitive est $\frac{r^4}{4}$ et non $\frac{r^3}{3}$.`, c: r`$\int_0^{${R}} (${R * R}r - r^3)\, dr = ${ff(R ** 4, 2)} - ${ff(R ** 4, 4)} = ${ff(R ** 4, 4)}$, donc $V = ${pis(sim(R ** 4, 2))}$.` }; },
    () => { const R = rnd(1, 6); return { i: r`Un étudiant calcule $I = \iint_D x\, dx\, dy$, où $D$ est le demi-disque $x^2 + y^2 \le ${R * R}$, $x \ge 0$.`, k: 3, l: [
      r`On passe en polaires : $x = r\cos(\theta)$, $y = r\sin(\theta)$ et $dx\, dy = r\, dr\, d\theta$, avec $0 \le r \le ${R}$.`, r`Pour $r > 0$, la condition $x \ge 0$ s'écrit $\cos(\theta) \ge 0$.`, r`Le demi-disque est donc décrit par $0 \le \theta \le \pi$.`, r`On trouve $I = \int_0^{${R}} r^2\, dr \times \int_0^{\pi} \cos(\theta)\, d\theta = 0$.`],
    p: r`$\cos(\theta) \ge 0$ correspond à $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$. L'intervalle $[0 ; \pi]$ décrit le demi-disque $y \ge 0$.`, c: r`$I = \int_0^{${R}} r^2\, dr \times \int_{-\pi/2}^{\pi/2} \cos(\theta)\, d\theta = ${ff(R ** 3, 3)} \times 2 = ${ff(2 * R ** 3, 3)}$, qui est bien strictement positif.` }; },
    () => { const a = rnd(2, 6); return { i: r`Un étudiant calcule $I = \iint_T y\, dx\, dy$, où $T$ est le triangle $x \ge 0$, $y \ge 0$, $x + y \le ${a}$.`, k: 4, l: [
      r`Sur $T$, $x$ varie de $0$ à $${a}$.`, r`Pour $x$ fixé, $y$ varie de $0$ à $${a} - x$.`, r`Donc $I = \int_0^{${a}} \left(\int_0^{${a} - x} y\, dy\right) dx = \int_0^{${a}} \frac{(${a} - x)^2}{2}\, dx$.`, r`Une primitive de $\frac{(${a} - x)^2}{2}$ est $\frac{(${a} - x)^3}{6}$.`, r`On obtient $I = 0 - ${ff(a ** 3, 6)} = -${ff(a ** 3, 6)}$.`],
    p: r`En dérivant $\frac{(${a} - x)^3}{6}$, on trouve $-\frac{(${a} - x)^2}{2}$ : il manque le signe moins de la fonction intérieure.`, c: r`Une primitive est $-\frac{(${a} - x)^3}{6}$, donc $I = ${ff(a ** 3, 6)}$. Le signe négatif était impossible, car $y \ge 0$ sur $T$.` }; },
    () => { const R = rnd(2, 5); return { i: r`Un étudiant calcule $I = \iint_D (x^2 + y^2)\, dx\, dy$, où $D$ est le disque de centre $(0, 0)$ et de rayon $${R}$.`, k: 2, l: [
      r`En polaires, $D$ correspond à $0 \le r \le ${R}$ et $0 \le \theta \le 2\pi$.`, r`On remplace $x^2 + y^2$ par $r^2$ et $dx\, dy$ par $dr\, d\theta$.`, r`Donc $I = 2\pi\int_0^{${R}} r^2\, dr = ${pis(sim(2 * R ** 3, 3))}$.`],
    p: r`L'élément d'aire est $dx\, dy = r\, dr\, d\theta$ : il manque le jacobien $r$.`, c: r`$I = 2\pi\int_0^{${R}} r^3\, dr = ${pis(sim(R ** 4, 2))}$.` }; },
    () => { const a = rnd(2, 6); return { i: r`Un étudiant échange l'ordre d'intégration dans $I = \int_0^{${a}} \left(\int_0^x f(x, y)\, dy\right) dx$.`, k: 2, l: [
      r`Le domaine est $0 \le y \le x \le ${a}$.`, r`On échange les deux intégrales : $I = \int_0^x \left(\int_0^{${a}} f(x, y)\, dx\right) dy$.`, r`On calcule d'abord l'intégrale en $x$, puis celle en $y$.`],
    p: r`Les bornes de l'intégrale extérieure doivent être des **constantes** : $x$ n'a plus de sens à l'extérieur. Il faut redécrire le domaine.`, c: r`Pour $y$ fixé entre $0$ et $${a}$, $x$ varie de $y$ à $${a}$ : $I = \int_0^{${a}} \left(\int_y^{${a}} f(x, y)\, dx\right) dy$.` }; },
    () => { const R = rnd(1, 4); return { i: r`Un étudiant calcule $I = \iint_D y\, dx\, dy$, où $D$ est le demi-disque $x^2 + y^2 \le ${R * R}$, $y \ge 0$.`, k: 3, l: [
      r`La fonction $f(x, y) = y$ vérifie $f(x, -y) = -f(x, y)$.`, r`Le disque de rayon $${R}$ est symétrique par rapport à l'axe des abscisses.`, r`Donc, par symétrie, $I = 0$.`, r`La valeur moyenne de $y$ sur $D$ est donc $0$.`],
    p: r`Il faut que le domaine d'intégration $D$ soit lui-même symétrique. Or le **demi**-disque ne l'est pas par rapport à l'axe des abscisses. D'ailleurs, $y \ge 0$ sur $D$ : $I$ est strictement positive.`, c: r`$I = \int_0^{\pi} \sin(\theta)\, d\theta \times \int_0^{${R}} r^2\, dr = 2 \times ${ff(R ** 3, 3)} = ${ff(2 * R ** 3, 3)}$.` }; },
    () => { const a = 2 * rnd(1, 3); return { i: r`Un étudiant calcule $I = \iint_T xy\, dx\, dy$, où $T$ est le triangle $0 \le y \le x \le ${a}$.`, k: 2, l: [
      r`La fonction est le produit d'une fonction de $x$ et d'une fonction de $y$.`, r`Donc $I = \left(\int_0^{${a}} x\, dx\right) \times \left(\int_0^{${a}} y\, dy\right)$.`, r`On trouve $I = ${a * a / 2} \times ${a * a / 2} = ${a ** 4 / 4}$.`],
    p: r`On ne peut séparer que si le **domaine** est un rectangle. Ce produit est l'intégrale sur le carré $[0 ; ${a}]^2$.`, c: r`$I = \int_0^{${a}} x\left(\int_0^x y\, dy\right) dx = \int_0^{${a}} \frac{x^3}{2}\, dx = ${a ** 4 / 8}$.` }; },
    () => { const a = rnd(1, 5), b = rnd(1, 5); return { i: r`Un étudiant calcule l'aire de $D = \{(x, y) : |x + y| \le ${a},\ |x - y| \le ${b}\}$.`, k: 3, l: [
      r`On pose $u = x + y$ et $v = x - y$ : le domaine devient $|u| \le ${a}$, $|v| \le ${b}$.`, r`Le jacobien de $(x, y) \mapsto (u, v)$ vaut $-2$.`, r`On en déduit $dx\, dy = 2\, du\, dv$.`, r`L'aire vaut donc $2 \times ${2 * a} \times ${2 * b} = ${8 * a * b}$.`],
    p: r`C'est l'inverse : $du\, dv = |-2|\, dx\, dy$, donc $dx\, dy = \frac{1}{2}\, du\, dv$.`, c: r`L'aire vaut $\frac{1}{2} \times ${2 * a} \times ${2 * b} = ${2 * a * b}$. On peut le contrôler : $D$ est un rectangle de côtés $${a === 1 ? '' : a}\sqrt{2}$ et $${b === 1 ? '' : b}\sqrt{2}$.` }; }
  ], 'Fais un dessin du domaine. Vérifie ensuite l\'élément d\'aire, les bornes et les symétries.', 'Estime le signe et l\'ordre de grandeur du résultat : une fonction positive ne peut pas avoir une intégrale nulle.');

  const mulManque = () => manque([
    { s: r`$f$ est continue sur $[1 ; +\infty[^2$ et les deux intégrales itérées de $f$, « d'abord en $x$ » et « d'abord en $y$ », existent.`, c: r`Ces deux intégrales itérées sont égales.`, h: [r`$f$ est positive.`, r`$f$ est bornée.`, r`$f$ est de classe $\mathcal{C}^1$.`, r`$f(x, y)$ tend vers $0$ quand $x^2 + y^2 \to +\infty$.`],
      f: [
        r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ est bornée sur $[1 ; +\infty[^2$, mais ses deux intégrales itérées sont opposées.`,
        r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[^2$, mais ses deux intégrales itérées sont opposées.`,
        r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ tend vers $0$ à l'infini, mais ses deux intégrales itérées sont opposées : les parties positives et négatives se compensent mal.`
      ],
      p: r`C'est le théorème de Fubini-Tonelli : pour une fonction positive, l'ordre ne compte pas.

Contre-exemple pour les autres : $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$. Une primitive en $y$ est $\frac{y}{x^2 + y^2}$. En intégrant d'abord en $y$, on trouve $-\frac{\pi}{4}$ ; dans l'autre ordre, $\frac{\pi}{4}$.` },
    { s: r`$\varphi$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ du plan et son jacobien ne s'annule pas.`, c: r`L'aire de $\varphi(U)$ vaut $\iint_U |\det J_\varphi|$.`, h: [r`$\varphi$ est injective.`, r`$U$ est borné.`, r`$U$ est connexe.`, r`$\det J_\varphi$ est positif.`],
      f: [
        r`Un ouvert borné peut recouvrir deux fois la même région : en coordonnées polaires, prends $\theta$ dans $]0 ; 4\pi[$.`,
        r`Un ouvert d'un seul tenant peut recouvrir deux fois la même région : en coordonnées polaires, prends $\theta$ dans $]0 ; 4\pi[$.`,
        r`Le signe du jacobien n'empêche pas de compter une région deux fois : en coordonnées polaires, il vaut $r > 0$, même si $\theta$ parcourt $]0 ; 4\pi[$.`
      ],
      p: r`Il faut que chaque point de $\varphi(U)$ soit atteint une seule fois.

Contre-exemple pour les autres : $\varphi(r, \theta) = (r\cos(\theta), r\sin(\theta))$ sur $U = {]1 ; 2[} \times {]0 ; 4\pi[}$. La couronne est parcourue deux fois : l'intégrale donne $6\pi$ au lieu de $3\pi$.` },
    { s: r`$f$ est continue sur un disque $D$ et $\iint_D f = 0$.`, c: r`$f$ est nulle sur $D$.`, h: [r`$f$ est positive sur $D$.`, r`$f$ s'annule au centre de $D$.`, r`$f$ est de classe $\mathcal{C}^1$.`, r`$f$ est bornée.`],
      f: [
        r`$f(x, y) = x$ s'annule au centre du disque unité et son intégrale est nulle, sans être la fonction nulle.`,
        r`$f(x, y) = x$ est de classe $\mathcal{C}^1$, et son intégrale sur le disque unité est nulle : les deux moitiés se compensent.`,
        r`Une fonction continue sur un disque fermé est déjà bornée. $f(x, y) = x$ sur le disque unité montre que cela ne suffit pas.`
      ],
      p: r`Si $f$ est positive et strictement positive en un point, elle l'est, par continuité, sur tout un petit disque : l'intégrale serait strictement positive.

Contre-exemple pour les autres : $f(x, y) = x$ sur le disque unité.` },
    { s: r`$f(x, y) = g(x)\,h(y)$, avec $g$ et $h$ continues, et $D$ est un domaine contenu dans $[a ; b] \times [c ; d]$.`, c: r`$\iint_D f = \int_a^b g(x)\, dx \times \int_c^d h(y)\, dy$.`, h: [r`$D = [a ; b] \times [c ; d]$.`, r`$D$ est convexe.`, r`$g$ et $h$ sont positives.`, r`$D$ touche les quatre côtés du rectangle.`],
      f: [
        r`Le triangle $0 \le y \le x \le 1$ est convexe, mais avec $g = h = 1$, l'aire vaut $\frac{1}{2}$ et le produit vaut $1$.`,
        r`Le signe des fonctions ne change pas la forme du domaine : avec $g = h = 1$ sur le triangle $0 \le y \le x \le 1$, on trouve $\frac{1}{2}$ et $1$.`,
        r`Le triangle $0 \le y \le x \le 1$ touche les quatre côtés du carré, mais son aire n'en est que la moitié.`
      ],
      p: r`On ne sépare les variables que si les bornes de l'une ne dépendent pas de l'autre.

Contre-exemple pour les autres : $D$ est le triangle $0 \le y \le x \le 1$, contenu dans $[0 ; 1]^2$, avec $g = h = 1$. L'aire vaut $\frac{1}{2}$, et le produit vaut $1$.` }
  ], 'Quel théorème donne cette conclusion ? Fais un dessin du domaine pour tester les hypothèses.', 'Cherche une hypothèse sur le signe, sur la forme du domaine ou sur l\'injectivité. La régularité de la fonction suffit rarement.');

  const mulJuger = () => juger({
    titre: 'Intégrales multiples : juger des affirmations', competence: 'Connaître les règles de calcul et leurs limites',
    sujet: r`$f$ est continue et $D$ est un domaine borné du plan, limité par des courbes simples.`,
    vrai: [
      propo(r`L'image de $D$ par $(x, y) \mapsto (2x, 3y)$ a une aire $6$ fois plus grande.`, true, r`Le jacobien est constant et vaut $2 \times 3 = 6$.`),
      propo(r`Si $D$ est le disque unité, $\iint_D x^3y^2\, dx\, dy = 0$.`, true, r`La fonction est impaire en $x$ et le disque est symétrique.`),
      propo(r`Une rotation ne change pas l'aire d'un domaine.`, true, r`Son jacobien vaut $\cos^2(\theta) + \sin^2(\theta) = 1$.`),
      propo(r`Pour une fonction continue positive sur $[0 ; +\infty[^2$, on peut intégrer dans l'ordre que l'on veut, même si le résultat est infini.`, true, r`C'est le théorème de Fubini-Tonelli.`),
      propo(r`Si $m \le f \le M$ sur $D$, alors $m\,\text{Aire}(D) \le \iint_D f \le M\,\text{Aire}(D)$.`, true, r`On intègre l'encadrement, et l'intégrale de la constante $1$ est l'aire de $D$.`)
    ],
    faux: [
      propo(r`En coordonnées polaires, $dx\, dy = dr\, d\theta$.`, false, r`Il manque le jacobien : $dx\, dy = r\, dr\, d\theta$.`),
      propo(r`Si $u = x + y$ et $v = x - y$, alors $dx\, dy = du\, dv$.`, false, r`Le jacobien de $(x, y) \mapsto (u, v)$ vaut $-2$, donc $dx\, dy = \frac{1}{2}\, du\, dv$.`),
      propo(r`Si $\iint_D f = 0$, alors $f$ est nulle sur $D$.`, false, r`Contre-exemple : $f(x, y) = x$ sur le disque unité.`),
      propo(r`Quand on double le rayon d'une boule, son volume double.`, false, r`Le jacobien de $(x, y, z) \mapsto (2x, 2y, 2z)$ vaut $8$ : le volume est multiplié par $8$.`),
      propo(r`Pour toutes fonctions continues, $\iint_D fg = \iint_D f \times \iint_D g$.`, false, r`Contre-exemple : $f = g = 1$ sur le disque unité. On trouve $\pi$ à gauche et $\pi^2$ à droite.`),
      propo(r`Pour toute fonction $f$ continue, $\int_0^1 \left(\int_0^x f(x, y)\, dy\right) dx = \int_0^1 \left(\int_0^y f(x, y)\, dx\right) dy$.`, false, r`Les deux domaines sont des triangles différents : pour $f(x, y) = x$, on trouve $\frac{1}{3}$ et $\frac{1}{6}$. Le bon échange donne $\int_0^1 \left(\int_y^1 f(x, y)\, dx\right) dy$.`)
    ],
    indice: r`Teste chaque affirmation avec $f = 1$ : l'intégrale devient une aire, que tu peux calculer autrement.`, indice2: r`Pour un changement de variables, calcule le jacobien et regarde dans quel sens il s'applique.`
  });

  const mulOrdre = () => pick([
    () => preuve('valeur de l\'intégrale de Gauss', r`Soit $I = \int_0^{+\infty} e^{-x^2}\, dx$. On veut démontrer que $I = \frac{\sqrt{\pi}}{2}$.`, [
      r`On écrit $I^2$ comme un produit de deux intégrales, avec deux noms de variables : $I^2 = \int_0^{+\infty} e^{-x^2}\, dx \times \int_0^{+\infty} e^{-y^2}\, dy$.`, r`La fonction étant positive, Fubini-Tonelli transforme ce produit en une intégrale double sur le quart de plan : $I^2 = \iint e^{-(x^2 + y^2)}\, dx\, dy$.`,
      r`On passe en polaires dans cette intégrale double : $I^2 = \int_0^{\pi/2} \left(\int_0^{+\infty} e^{-r^2}\,r\, dr\right) d\theta$.`, r`Grâce au facteur $r$, l'intégrale intérieure se calcule : elle vaut $\left[-\frac{1}{2}e^{-r^2}\right]_0^{+\infty} = \frac{1}{2}$.`,
      r`Donc $I^2 = \frac{\pi}{4}$. Comme $I > 0$, on conclut que $I = \frac{\sqrt{\pi}}{2}$.`
    ], r`$e^{-x^2}$ n'a pas de primitive usuelle. C'est le jacobien $r$ qui rend le calcul possible en dimension $2$.`),
    () => preuve('volume de la boule par tranches', r`On veut démontrer que la boule de centre $O$ et de rayon $R$ a pour volume $\frac{4}{3}\pi R^3$.`, [
      r`On coupe la boule $x^2 + y^2 + z^2 \le R^2$ par le plan horizontal de hauteur $z$, avec $-R \le z \le R$.`, r`Cette section est le disque $x^2 + y^2 \le R^2 - z^2$ : son rayon est $\sqrt{R^2 - z^2}$.`,
      r`Son aire est donc $A(z) = \pi(R^2 - z^2)$.`, r`D'après Fubini, le volume est l'intégrale de ces aires : $V = \int_{-R}^{R} \pi(R^2 - z^2)\, dz$.`, r`On trouve $V = \pi\left(2R^3 - \frac{2R^3}{3}\right) = \frac{4}{3}\pi R^3$.`
    ], r`Intégrer l'aire des sections, c'est appliquer Fubini en commençant par deux variables.`),
    () => preuve('une intégrale nulle par symétrie', r`Soit $D$ un domaine symétrique par rapport à l'axe des ordonnées et $f$ continue avec $f(-x, y) = -f(x, y)$. On veut démontrer que $I = \iint_D f = 0$.`, [
      r`On fait le changement de variables $x = -u$, $y = v$.`, r`Son jacobien vaut $-1$, de valeur absolue $1$, et il transforme $D$ en lui-même, car $D$ est symétrique.`, r`La formule du changement de variables donne donc $I = \iint_D f(-u, v)\, du\, dv$.`,
      r`Dans cette dernière intégrale, on remplace $f(-u, v)$ par $-f(u, v)$.`, r`On obtient $I = -I$, donc $2I = 0$ et $I = 0$.`
    ], r`Les deux hypothèses servent : la symétrie du domaine et l'imparité de la fonction.`),
    () => preuve('intégrale d\'une fonction du rayon', r`Soit $g$ continue sur $[0 ; R]$ et $D$ le disque de centre $O$ et de rayon $R$. On veut démontrer que $\iint_D g\left(\sqrt{x^2 + y^2}\right) dx\, dy = 2\pi\int_0^R g(r)\,r\, dr$.`, [
      r`On utilise l'application $\varphi(r, \theta) = (r\cos(\theta), r\sin(\theta))$ sur $]0 ; R[ \times {]0 ; 2\pi[}$.`, r`On vérifie d'abord qu'elle est injective et de classe $\mathcal{C}^1$. Son image est l'intérieur du disque, privé d'un rayon : la partie oubliée a une aire nulle.`,
      r`On calcule ensuite le déterminant de sa matrice jacobienne : il vaut $r\cos^2(\theta) + r\sin^2(\theta) = r$.`, r`La formule du changement de variables donne alors $\int_0^{2\pi} \left(\int_0^R g(r)\,r\, dr\right) d\theta$.`,
      r`L'intégrale intérieure ne dépend pas de $\theta$ : il reste à la multiplier par $2\pi$.`
    ], r`Avec $g = 1$, on retrouve l'aire $\pi R^2$ du disque.`)
  ])();

  const mulTetraedre = () => {
    const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 4), k = rnd(1, 12), z = rnd(0, 2), [u, n] = pick([['x', a], ['y', b], ['z', c]]), I = z === 2 ? sim(k * a * b * c * n * n, 60) : z === 1 ? sim(k * a * b * c * n, 24) : sim(k * a * b * c, 6);
    const T = (v, m) => (m === 1 ? v : r`\frac{${v}}{${m}}`), F = z === 0 ? `${k}` : `${co(k)}${pui(u, z)}`, S = a * b * c / n;
    return exo({
      title: 'Intégrale triple sur un tétraèdre', skill: 'Calculer une intégrale triple par tranches parallèles à une face',
      statement: r`Soit $T$ l'ensemble des points $(x, y, z)$ tels que $x \ge 0$, $y \ge 0$, $z \ge 0$ et $${T('x', a)} + ${T('y', b)} + ${T('z', c)} \le 1$. **Calculer** $I = \iiint_T ${F}\, dx\, dy\, dz$.`,
      answer: rq(I), placeholder: 'Entier ou fraction',
      hint1: z ? r`Fixe $${u}$ : la fonction est alors constante. Quelle est la section de $T$ ?` : r`Reconnais un solide simple dont le volume est connu, ou coupe-le par des plans parallèles à une face.`, hint2: r`Pour $${u}$ fixé, la section est un triangle rectangle d'aire $${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2$.`,
      solution: r`**Section.** Pour $${u}$ fixé dans $[0 ; ${n}]$, les deux autres variables décrivent un triangle rectangle, réduction de la face $${u} = 0$ dans le rapport $1 - ${T(u, n)}$. Son aire est $${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2$.

**Fubini.** $\displaystyle I = \int_0^{${n}} ${z ? F : k} \times ${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2 d${u}$. On pose ${n === 1 ? r`$s = ${u}$` : r`$${u} = ${n}s$`} :
$$I = ${fq(sim(k * S * n ** (z + 1), 2))}\int_0^1 ${z ? pui('s', z) : ''}(1 - s)^2\, ds = ${fq(sim(k * S * n ** (z + 1), 2))} \times ${ff(1, [3, 12, 30][z])} = ${fq(I)}.$$`
    });
  };

  const mulHyperboles = () => {
    const p = rnd(1, 3), q = p + rnd(1, 3), m = rnd(1, 3), n = m + rnd(1, 4), s = rnd(0, 2), k = rnd(1, 5), c = sim(k * (q ** (s + 1) - p ** (s + 1)), 2 * (s + 1)), f = s === 0 ? `${k}` : s === 1 ? `${co(k)}xy` : `${co(k)}(xy)^2`;
    return exo({
      title: 'Changement de variables non linéaire', skill: 'Choisir de nouvelles variables qui transforment le domaine en rectangle',
      statement: r`Soit $D = \{(x, y) : x > 0,\ ${p} \le xy \le ${q},\ ${co(m)}x \le y \le ${n}x\}$. On écrit $I = \iint_D ${f}\, dx\, dy = c\,\ln\left(${ff(n, m)}\right)$.

**Que vaut $c$ ?**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Quelles quantités sont encadrées par des constantes dans la définition de $D$ ? Prends-les comme nouvelles variables.`, hint2: r`Avec $u = xy$ et $v = \frac{y}{x}$, le jacobien de $(x, y) \mapsto (u, v)$ vaut $2v$, donc $dx\, dy = \frac{1}{2v}\, du\, dv$.`,
      solution: r`**Nouvelles variables.** On pose $u = xy$ et $v = \frac{y}{x}$. $D$ devient le rectangle $${p} \le u \le ${q}$, $${m} \le v \le ${n}$. L'application est injective, car $x = \sqrt{\frac{u}{v}}$ et $y = \sqrt{uv}$.

**Jacobien.** $\det\begin{pmatrix} y & x \\ -\frac{y}{x^2} & \frac{1}{x} \end{pmatrix} = \frac{2y}{x} = 2v$, donc $dx\, dy = \frac{1}{2v}\, du\, dv$.

**Calcul.** Les variables se séparent :
$$I = \int_{${p}}^{${q}} ${s ? `${co(k)}${pui('u', s)}` : k}\, du \times \int_{${m}}^{${n}} \frac{1}{2v}\, dv = ${fq(sim(k * (q ** (s + 1) - p ** (s + 1)), s + 1))} \times \frac{1}{2}\ln\left(${ff(n, m)}\right).$$

Donc $c = ${fq(c)}$.`
    });
  };

  const mulImpossible = () => {
    const a = rnd(1, 3), p = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3]]), k = rnd(1, 6), A = a, c = sim(k * p[0], 2 * p[1]), B = fois(p, [A, 1]), q = [p[1], p[0]], w = rnd(0, 1);
    const F = w ? r`\cos(x^2)` : 'e^{x^2}';
    return exo({
      title: 'Inverser l\'ordre pour rendre le calcul possible', skill: 'Échanger l\'ordre d\'intégration quand la primitive n\'est pas usuelle',
      statement: r`On considère $\displaystyle I = \int_{0}^{${fq(B)}} \left(\int_{${cf(sim(...q))}y}^{${A === 1 ? '\\,1' : A}} ${co(k)}${F}\, dx\right) dy$. Elle s'écrit $I = ${w ? r`c\sin(m)` : r`c\left(e^{m} - 1\right)`}$, où $c$ est un rationnel et $m$ un entier.

**Donner le couple $(c ; m)$.**`,
      answer: rep([rq(c), A * A]), placeholder: 'Ex. : (3/2 ; 4)',
      hint1: r`$${F}$ n'a pas de primitive usuelle en $x$. Dessine le domaine et intègre d'abord par rapport à $y$.`, hint2: r`Le domaine est le triangle $0 \le x \le ${A}$, $0 \le y \le ${cf(p)}x$. L'intégrale en $y$ fait apparaître un facteur $x$.`,
      solution: r`**Domaine.** Les conditions $0 \le y \le ${fq(B)}$ et $${cf(sim(...q))}y \le x \le ${A}$ décrivent le triangle $0 \le x \le ${A}$, $0 \le y \le ${cf(p)}x$.

**Inversion.** La fonction est continue sur ce triangle, donc
$$I = \int_0^{${A}} \left(\int_0^{${cf(p)}x} ${co(k)}${F}\, dy\right) dx = \int_0^{${A}} ${cf(sim(k * p[0], p[1]))}x\,${F}\, dx.$$

**Primitive.** Une primitive de $x\,${F}$ est $\frac{1}{2}${w ? r`\sin(x^2)` : 'e^{x^2}'}$. Donc $I = ${cf(c)}${w ? `\\sin(${A * A})` : `\\left(e^{${A * A}} - 1\\right)`}$ et $(c ; m) = \left(${fq(c)} ; ${A * A}\right)$.`
    });
  };

  const mulConstante = () => {
    const i = rnd(0, 2), j = rnd(0, 2), a = rnd(1, 3), z = rnd(0, 1), N = z ? sim(a ** (i + j + 2), (j + 1) * (i + j + 2)) : sim(a ** (i + j + 2), (i + 1) * (i + j + 2)), K = divi([1, 1], N), f = i + j ? pui('x', i) + pui('y', j) : '';
    return exo({
      title: 'Constante qui donne une intégrale égale à 1', skill: 'Normaliser une densité sur un triangle',
      statement: r`Soit $T$ le triangle $${z ? `0 \\le y \\le x \\le ${a}` : `0 \\le x \\le y \\le ${a}`}$ et $K$ un réel tel que $\iint_T K${f ? r`\,` + f : ''}\, dx\, dy = 1$.

**Que vaut $K$ ?**`,
      answer: rq(K), placeholder: 'Entier ou fraction',
      hint1: r`Calcule d'abord l'intégrale sans $K$. Quelle variable intègres-tu en premier ?`, hint2: z ? r`Pour $x$ fixé dans $[0 ; ${a}]$, $y$ varie de $0$ à $x$.` : r`Pour $y$ fixé dans $[0 ; ${a}]$, $x$ varie de $0$ à $y$.`,
      solution: r`On intègre d'abord en $${z ? 'y' : 'x'}$, de $0$ à $${z ? 'x' : 'y'}$ :
$$\iint_T ${f || '1'}\, dx\, dy = \int_0^{${a}} ${pui(z ? 'x' : 'y', z ? i : j) || ''}${(z ? i : j) ? r` \times ` : ''}${(z ? j : i) ? r`\frac{${pui(z ? 'x' : 'y', (z ? j : i) + 1)}}{${(z ? j : i) + 1}}` : z ? 'x' : 'y'}\, d${z ? 'x' : 'y'} = ${fq(N)}.$$

Donc $K = ${K[1] === 1 && N[0] === 1 ? K[0] : r`1 \div ${fq(N)} = ${fq(K)}`}$.

C'est le calcul à faire pour qu'une fonction positive soit la densité d'un couple de variables aléatoires.`
    });
  };

  Object.assign(G, {
    'complement_L2-MUL'(tier) {
      return tire(tier, {
        1: [mulBornes, mulSecteur, mulPave],
        2: [mulInverser, mulTriangle, mulTranches, mulSymetrie],
        3: [mulPolaires, mulCylindre, mulDecentre, mulErreur, mulManque, mulJuger, mulOrdre],
        4: [mulTetraedre, mulHyperboles, mulImpossible, mulConstante, mulOrdre]
      });
    }
  });

  // ===================================================================== L2-PRB : probabilités discrètes, couples, convergence
  const tableau = (tete, lignes) => `\n\n| ${tete.join(' | ')} |\n|${tete.map(() => ':---:').join('|')}|\n${lignes.map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
  const surN = (n, N) => (n ? r`\frac{${n}}{${N}}` : '0');
  /** Loi conjointe : effectifs t[i][j] sur N, colonnes X = xs[j], lignes Y = ys[i] */
  const conjointe = (xs, ys, t, N, cache = null) => tableau(['', ...xs.map((x) => `$X = ${x}$`)], ys.map((y, i) => [`$Y = ${y}$`, ...xs.map((_, j) => (cache && cache[0] === i && cache[1] === j ? '$a$' : `$${surN(t[i][j], N)}$`))]));
  const tirageConjoint = (l, c, N) => { const t = Array.from({ length: l }, () => Array(c).fill(1)); for (let k = l * c; k < N; k++) t[rnd(0, l - 1)][rnd(0, c - 1)]++; return t; };
  const somme = (l) => l.reduce((a, b) => a + b, 0);
  const pct = (n) => String(n).replace('.', '{,}');
  /** Entier avec une espace fine entre les milliers */
  const mille = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\\,');

  const prbMarginale = () => {
    const N = pick([12, 15, 20, 24]), x0 = rnd(-1, 1), xs = [x0, x0 + 1, x0 + 2], ys = [0, 1], t = tirageConjoint(2, 3, N), i = rnd(0, 1), j = rnd(0, 2), k = rnd(0, 2), a = t[i][j], m = t[0][k] + t[1][k];
    return exo({
      title: 'Loi conjointe : case effacée et loi marginale', skill: 'Lire une loi marginale dans un tableau',
      statement: r`Le tableau donne la loi du couple $(X, Y)$. Une case, notée $a$, a été effacée.${conjointe(xs, ys, t, N, [i, j])}**Donner le couple $\big(a ; P(X = ${xs[k]})\big)$.**`,
      answer: rep([rq(sim(a, N)), rq(sim(m, N))]), placeholder: 'Ex. : (1/12 ; 5/12)',
      hint1: 'Quelle est la somme de toutes les cases d\'une loi conjointe ?', hint2: r`$P(X = ${xs[k]})$ est la somme de la colonne $X = ${xs[k]}$ : on additionne sur toutes les valeurs de $Y$.`,
      solution: r`**Case effacée.** La somme des six cases vaut $1$. Les cinq autres ont pour somme $${surN(N - a, N)}$, donc $a = ${surN(a, N)}${sim(a, N)[1] === N ? '' : ` = ${ff(a, N)}`}$.

**Loi marginale.** $P(X = ${xs[k]}) = P(X = ${xs[k]}, Y = 0) + P(X = ${xs[k]}, Y = 1) = ${surN(t[0][k], N)} + ${surN(t[1][k], N)} = ${ff(m, N)}$.`
    });
  };

  const prbIndep = () => {
    const d = rnd(3, 8), n = rnd(1, d - 1), e = rnd(3, 8), m = rnd(1, e - 1), A = sim(n, d), B = sim(m, e), U = plus(plus(A, B), fois([-1, 1], fois(A, B)));
    return exo({
      title: 'Événements indépendants : retrouver une probabilité', skill: 'Traduire l\'indépendance de deux événements',
      statement: r`$A$ et $B$ sont deux événements **indépendants**, avec $P(A) = ${fq(A)}$ et $P(A \cup B) = ${fq(U)}$.

**Calculer $P(B)$.**`,
      answer: rq(B), placeholder: 'Une fraction',
      hint1: r`Écris $P(A \cup B)$ avec $P(A)$, $P(B)$ et $P(A \cap B)$.`, hint2: r`Par indépendance, $P(A \cap B) = P(A)\,P(B)$. Il reste une équation du premier degré.`,
      solution: r`Avec $x = P(B)$ : $P(A \cup B) = P(A) + x - P(A)\,x$, donc
$$${fq(U)} = ${fq(A)} + ${fq(moins([1, 1], A))}x.$$

Donc $x = \left(${fq(U)} - ${fq(A)}\right) \div ${fq(moins([1, 1], A))} = ${fq(B)}$.

**Autre méthode.** Les contraires sont aussi indépendants : $1 - ${fq(U)} = P(\overline{A})\,P(\overline{B})$, d'où $P(\overline{B}) = ${fq(moins([1, 1], B))}$.`
    });
  };

  const prbUniforme = () => {
    const a = rnd(-6, 9), n = rnd(2, 12), b = a + n - 1, E = sim(a + b, 2), V = sim(n * n - 1, 12);
    return exo({
      title: 'Loi uniforme sur des entiers consécutifs', skill: 'Calculer l\'espérance et la variance d\'une loi uniforme',
      statement: r`$X$ suit la loi uniforme sur l'ensemble des entiers de $${a}$ à $${b}$, bornes comprises.

**Donner le couple $\big(E(X) ; V(X)\big)$.**`,
      answer: rep([rq(E), rq(V)]), placeholder: 'Ex. : (7/2 ; 35/12)',
      hint1: 'Combien y a-t-il de valeurs ? Où est leur milieu ?', hint2: r`Écris $X = ${a - 1} + U$, avec $U$ uniforme sur $\{1, \dots, n\}$. On sait que $V(U) = \frac{n^2 - 1}{12}$.`,
      solution: r`Il y a $${b} - ${par(a)} + 1 = ${n}$ valeurs, toutes de probabilité $${ff(1, n)}$.

**Espérance.** Par symétrie, c'est le milieu : $E(X) = \frac{${a}${b ? ` ${pm(b)}` : ''}}{2} = ${fq(E)}$.

**Variance.** Un décalage ne change pas la variance : c'est celle de la loi uniforme sur $\{1, \dots, ${n}\}$, soit $\frac{${n}^2 - 1}{12} = ${fq(V)}$.`
    });
  };

  const prbMarkov = () => {
    const m = rnd(2, 15), k = pick([2, 4, 5, 10, 20, 25]), a = m * k, z = rnd(0, 1), qui = pick(['le nombre de messages reçus en une heure', 'le nombre de pannes d\'un réseau en un an', 'le nombre de clients d\'une boutique en une matinée', 'le nombre de fautes d\'un texte']);
    return exo({
      title: 'Seuil donné par l\'inégalité de Markov', skill: 'Majorer une probabilité à partir de l\'espérance seule',
      statement: r`$X$ est ${qui}. On sait seulement que $X \ge 0$ et $E(X) = ${m}$.

**Quel est le plus petit réel $a > 0$ pour lequel l'inégalité de Markov garantit $P(X \ge a) \le ${z ? ff(1, k) : pct(1 / k)}$ ?**`,
      answer: String(a), placeholder: 'Un nombre',
      hint1: r`Écris l'inégalité de Markov pour une variable positive : elle fait intervenir $E(X)$ et $a$.`, hint2: r`On veut $\frac{E(X)}{a} \le ${z ? ff(1, k) : pct(1 / k)}$.`,
      solution: r`L'inégalité de Markov donne $P(X \ge a) \le \frac{E(X)}{a} = \frac{${m}}{a}$, pour tout $a > 0$.

Elle garantit la majoration voulue dès que $\frac{${m}}{a} \le ${ff(1, k)}$, c'est-à-dire $a \ge ${m} \times ${k} = ${a}$.

C'est une garantie valable pour **toutes** les lois positives d'espérance $${m}$. Pour une loi connue, le vrai seuil est souvent bien plus petit.`
    });
  };

  const prbCondition = () => {
    const N = pick([12, 15, 20, 24]), x0 = rnd(-1, 1), xs = [x0, x0 + 1, x0 + 2], ys = [0, 1], t = tirageConjoint(2, 3, N), i = rnd(0, 1), k = rnd(0, 2), S = somme(t[i]), E = sim(somme(xs.map((x, j) => x * t[i][j])), S);
    return exo({
      title: 'Loi conditionnelle lue dans un tableau', skill: 'Passer d\'une loi conjointe à une loi conditionnelle',
      statement: r`Voici la loi du couple $(X, Y)$.${conjointe(xs, ys, t, N)}**Donner le couple $\big(P(X = ${xs[k]} \mid Y = ${i}) ; E(X \mid Y = ${i})\big)$.**`,
      answer: rep([rq(sim(t[i][k], S)), rq(E)]), placeholder: 'Ex. : (2/5 ; 7/5)',
      hint1: r`Savoir que $Y = ${i}$, c'est ne garder que la ligne $Y = ${i}$. Quelle est sa somme ?`, hint2: r`Divise chaque case de cette ligne par $P(Y = ${i}) = ${surN(S, N)}$ : tu obtiens la loi conditionnelle, dont la somme vaut $1$.`,
      solution: r`**Marginale.** $P(Y = ${i}) = ${surN(S, N)}$.

**Loi conditionnelle.** On divise la ligne $Y = ${i}$ par cette valeur :
$$${xs.map((x, j) => r`P(X = ${x} \mid Y = ${i}) = ${ff(t[i][j], S)}`).join(r`, \quad `)}.$$

**Espérance conditionnelle.** $E(X \mid Y = ${i}) = ${xs.map((x, j) => (x ? r`${par(x)} \times ${ff(t[i][j], S)}` : '')).filter(Boolean).join(' + ')} = ${fq(E)}$${xs.includes(0) ? ' (la valeur $0$ ne compte pas)' : ''}.`
    });
  };

  const prbBayes = () => {
    const [a, b, c] = pick([[5, 3, 2], [4, 4, 2], [6, 3, 1], [5, 4, 1], [2, 3, 5], [7, 2, 1]]), d = melange([1, 2, 3, 4, 5, 6]).slice(0, 3), z = rnd(0, 2), w = [a * d[0], b * d[1], c * d[2]], S = somme(w), nom = ['A', 'B', 'C'][z];
    const [obj, mach, def] = pick([['pièces', 'machines', 'défectueuse'], ['colis', 'dépôts', 'abîmé'], ['ampoules', 'usines', 'défectueuse']]), fem = obj !== 'colis';
    return exo({
      title: 'Formule de Bayes avec trois causes', skill: 'Remonter de l\'effet à la cause',
      statement: r`Des ${obj} viennent de trois ${mach} $A$, $B$ et $C$, dans les proportions $${a * 10}\,\%$, $${b * 10}\,\%$ et $${c * 10}\,\%$. Parmi ${fem ? 'celles' : 'ceux'} de $A$, $${d[0]}\,\%$ sont ${def}s. Pour $B$, c'est $${d[1]}\,\%$, et pour $C$, $${d[2]}\,\%$.

On en choisit ${fem ? 'une' : 'un'} au hasard : ${fem ? 'elle' : 'il'} est ${def}. **Quelle est la probabilité qu'${fem ? 'elle' : 'il'} vienne de $${nom}$ ?**`,
      answer: rq(sim(w[z], S)), placeholder: 'Une fraction',
      hint1: r`Calcule d'abord la probabilité de l'événement observé avec la formule des probabilités totales.`, hint2: r`$P(${nom} \mid D) = \frac{P(${nom})\,P(D \mid ${nom})}{P(D)}$. Les facteurs $\frac{1}{1\,000}$ se simplifient.`,
      solution: r`On note $D$ l'événement « ${fem ? 'elle' : 'il'} est ${def} ».

**Probabilités totales.** $P(D) = \frac{${a} \times ${d[0]} + ${b} \times ${d[1]} + ${c} \times ${d[2]}}{1\,000} = \frac{${S}}{1\,000}$.

**Bayes.** $P(${nom} \mid D) = \frac{${w[z]}}{1\,000} \div \frac{${S}}{1\,000} = ${ff(w[z], S)}$.

**Contrôle.** Les trois probabilités a posteriori, $${w.map((x) => surN(x, S)).join('$, $')}$, ont bien pour somme $1$.`
    });
  };

  const bin = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return k < 0 || k > n ? 0 : Math.round(c); };
  const prbHyper = () => {
    const R = rnd(2, 6), B = rnd(2, 6), n = rnd(2, 4), k = rnd(0, n); if (k > R || n - k > B || (R + B) < n + 1) return prbHyper();
    const N = R + B, z = rnd(0, 1), v = sim(bin(R, k) * bin(B, n - k), bin(N, n)), E = sim(n * R, N);
    return exo({
      title: 'Tirage sans remise', skill: 'Reconnaître une loi hypergéométrique et dénombrer',
      statement: r`Une urne contient $${R}$ boules rouges et $${B}$ boules bleues. On tire $${n}$ boules **sans remise**. Soit $X$ le nombre de boules rouges tirées.

**${z ? r`Donner le couple $\big(P(X = ${k}) ; E(X)\big)$` : r`Calculer $P(X = ${k})$`}.**`,
      answer: z ? rep([rq(v), rq(E)]) : rq(v), placeholder: z ? 'Ex. : (3/7 ; 6/7)' : 'Une fraction',
      hint1: 'Les tirages ne sont pas indépendants : ce n\'est pas une loi binomiale. Combien y a-t-il de tirages possibles, sans tenir compte de l\'ordre ?', hint2: r`On choisit $${k}$ rouge${k > 1 ? 's' : ''} parmi $${R}$ et $${n - k}$ bleue${n - k > 1 ? 's' : ''} parmi $${B}$, sur $\binom{${N}}{${n}}$ tirages.`,
      solution: r`**Dénombrement.** Les $\binom{${N}}{${n}} = ${bin(N, n)}$ ensembles de $${n}$ boules sont équiprobables. Donc
$$P(X = ${k}) = \frac{\binom{${R}}{${k}} \times \binom{${B}}{${n - k}}}{\binom{${N}}{${n}}} = \frac{${bin(R, k)} \times ${bin(B, n - k)}}{${bin(N, n)}} = ${fq(v)}.$$

**Espérance.** $X$ est la somme de $${n}$ indicatrices, une par tirage. Chacune a pour espérance $\frac{${R}}{${N}}$, même sans remise : $E(X) = ${n} \times \frac{${R}}{${N}} = ${fq(E)}$. La loi binomiale donne la même espérance, mais pas les mêmes probabilités.`
    });
  };

  const prbCase = () => {
    let p, q;
    do { p = sim(rnd(1, 4), 5 + rnd(0, 1)); q = sim(rnd(1, 4), 5 + rnd(0, 2)); } while (p[0] >= p[1] || q[0] >= q[1]);
    const p1 = moins([1, 1], p), q1 = moins([1, 1], q), A = fois(p, q), B = fois(p, q1), C = fois(p1, q), D = fois(p1, q1);
    return exo({
      title: 'Compléter un tableau de variables indépendantes', skill: 'Exploiter l\'indépendance dans une loi conjointe',
      statement: r`$X$ et $Y$ sont **indépendantes** et ne prennent que les valeurs $0$ et $1$. On connaît deux cases de la loi du couple.${tableau(['', '$X = 0$', '$X = 1$'], [['$Y = 0$', `$${fq(A)}$`, '$c$'], ['$Y = 1$', `$${fq(B)}$`, '$d$']])}**Donner le couple $(c ; d)$.**`,
      answer: rep([rq(C), rq(D)]), placeholder: 'Ex. : (1/5 ; 2/5)',
      hint1: r`La première colonne donne $P(X = 0)$. Que vaut alors $P(X = 1)$ ?`, hint2: r`Par indépendance, la loi de $Y$ est la même dans chaque colonne : les deux colonnes sont proportionnelles.`,
      solution: r`**Loi de $X$.** $P(X = 0) = ${fq(A)} + ${fq(B)} = ${fq(p)}$, donc $P(X = 1) = ${fq(p1)}$.

**Loi de $Y$.** Par indépendance, $P(Y = 0) = P(Y = 0 \mid X = 0) = ${fq(A)} \div ${fq(p)} = ${fq(q)}$, et $P(Y = 1) = ${fq(q1)}$.

**Cases.** $c = ${fq(p1)} \times ${fq(q)} = ${fq(C)}$ et $d = ${fq(p1)} \times ${fq(q1)} = ${fq(D)}$.

**Contrôle.** La somme des quatre cases vaut bien $1$. Sans l'indépendance, on connaîtrait seulement $c + d$.`
    });
  };

  const prbMaximum = () => {
    const m = rnd(4, 8), n = rnd(2, 3), k = rnd(2, m), z = rnd(0, 1), v = z ? sim(k ** n - (k - 1) ** n, m ** n) : sim((m - k + 1) ** n - (m - k) ** n, m ** n);
    return exo({
      title: 'Loi du plus grand ou du plus petit résultat', skill: 'Passer par la fonction de répartition',
      statement: r`On lance $${n}$ fois un dé équilibré à $${m}$ faces, numérotées de $1$ à $${m}$. Soit $M$ le plus ${z ? 'grand' : 'petit'} des $${n}$ résultats.

**Calculer $P(M = ${k})$.**`,
      answer: rq(v), placeholder: 'Une fraction',
      hint1: z ? r`$P(M = ${k})$ n'est pas facile à trouver directement. Commence par $P(M \le ${k})$.` : r`$P(M = ${k})$ n'est pas facile à trouver directement. Commence par $P(M \ge ${k})$.`, hint2: z ? r`$M \le ${k}$ signifie que **tous** les résultats sont inférieurs ou égaux à $${k}$. Puis $P(M = ${k}) = P(M \le ${k}) - P(M \le ${k - 1})$.` : r`$M \ge ${k}$ signifie que **tous** les résultats sont supérieurs ou égaux à $${k}$. Puis $P(M = ${k}) = P(M \ge ${k}) - P(M \ge ${k + 1})$.`,
      solution: z ? r`Les lancers sont indépendants : $P(M \le j) = \left(\frac{j}{${m}}\right)^${n}$ pour $1 \le j \le ${m}$. Donc
$$P(M = ${k}) = P(M \le ${k}) - P(M \le ${k - 1}) = \frac{${k ** n}}{${m ** n}} - \frac{${(k - 1) ** n}}{${m ** n}} = ${fq(v)}.$$` : r`Les lancers sont indépendants : $P(M \ge j) = \left(\frac{${m + 1} - j}{${m}}\right)^${n}$ pour $1 \le j \le ${m}$. Donc
$$P(M = ${k}) = P(M \ge ${k}) - P(M \ge ${k + 1}) = \frac{${(m - k + 1) ** n}}{${m ** n}} - \frac{${(m - k) ** n}}{${m ** n}} = ${fq(v)}.$$`
    });
  };

  const prbCovariance = () => {
    const N = pick([10, 12, 15, 20]), xs = [-1, 0, 1], t = tirageConjoint(2, 3, N), ys = pick([[0, 1], [-1, 1], [0, 2]]);
    let ex = 0, ey = 0, exy = 0; t.forEach((l, i) => l.forEach((n, j) => { ex += xs[j] * n; ey += ys[i] * n; exy += xs[j] * ys[i] * n; }));
    const c = sim(exy * N - ex * ey, N * N);
    return exo({
      title: 'Covariance calculée sur un tableau', skill: 'Calculer une covariance à partir de la loi conjointe',
      statement: r`Voici la loi du couple $(X, Y)$.${conjointe(xs, ys, t, N)}**Calculer $\text{Cov}(X, Y)$.**`,
      answer: rq(c), placeholder: 'Entier ou fraction',
      hint1: r`Il faut trois espérances : $E(X)$, $E(Y)$ et $E(XY)$. Pour la dernière, on parcourt toutes les cases.`, hint2: r`$\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y)$. Les cases où $X = 0$${ys.includes(0) ? ' ou $Y = 0$' : ''} ne comptent pas dans $E(XY)$.`,
      solution: r`**Marginales.** $E(X) = P(X = 1) - P(X = -1) = ${surN(t[0][2] + t[1][2], N)} - ${surN(t[0][0] + t[1][0], N)} = ${ff(ex, N)}$ et $E(Y) = ${ff(ey, N)}$.

**Produit.** $E(XY) = \sum_{x, y} xy\,P(X = x, Y = y) = ${ff(exy, N)}$.

**Covariance.** $\text{Cov}(X, Y) = ${ff(exy, N)} - ${parf(sim(ex, N))} \times ${parf(sim(ey, N))} = ${fq(c)}$.

${c[0] ? 'Elle n\'est pas nulle : $X$ et $Y$ ne sont pas indépendantes.' : 'Elle est nulle, mais cela ne prouve pas que $X$ et $Y$ sont indépendantes.'}`
    });
  };

  const prbTaille = () => {
    const V = rnd(1, 9), k = pick([1, 2, 4, 5, 10]), al = pick([1, 2, 4, 5, 10]), n = V * k * k * 100 / al; if (n !== Math.round(n) || n < 20) return prbTaille();
    return exo({
      title: 'Taille d\'échantillon garantie', skill: 'Utiliser l\'inégalité de Bienaymé-Tchebychev',
      statement: r`Des variables indépendantes $X_1, X_2, \dots$ ont la même loi, d'espérance $m$ inconnue et de variance $${V}$. On note $\overline{X}_n$ la moyenne des $n$ premières.

**Quel est le plus petit $n$ pour lequel l'inégalité de Bienaymé-Tchebychev garantit $P\left(\left|\overline{X}_n - m\right| \ge ${pct(1 / k)}\right) \le ${pct(al / 100)}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Quelle est la variance de $\overline{X}_n$ ?`, hint2: r`$V\left(\overline{X}_n\right) = \frac{${V}}{n}$. L'inégalité donne $P\left(\left|\overline{X}_n - m\right| \ge \varepsilon\right) \le \frac{${V}}{n\varepsilon^2}$.`,
      solution: r`Par indépendance, $V\left(\overline{X}_n\right) = \frac{1}{n^2} \times n \times ${V} = \frac{${V}}{n}$. Avec $\varepsilon = ${pct(1 / k)}$ :
$$P\left(\left|\overline{X}_n - m\right| \ge \varepsilon\right) \le \frac{${V}}{n\varepsilon^2} = \frac{${V * k * k}}{n}.$$

On veut $\frac{${V * k * k}}{n} \le ${pct(al / 100)}$, c'est-à-dire $n \ge \frac{${V * k * k}}{${pct(al / 100)}} = ${mille(n)}$.

Diviser $\varepsilon$ par $2$ multiplie la taille par $4$. Cette garantie est valable pour toutes les lois : elle est souvent très prudente.`
    });
  };

  const prbGeneratrice = () => {
    const z = rnd(0, 1), l = rnd(1, 6), n = rnd(2, 8), p = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]), k = rnd(2, 6), s = rnd(1, 4), q = moins([1, 1], p);
    const E = z ? [s * k, 1] : plus([l, 1], fois([n, 1], p)), V = z ? [s * k * (k - 1), 1] : plus([l, 1], fois([n, 1], fois(p, q)));
    const e = r`\frac{t}{${k} - ${co(k - 1)}t}`;
    return exo({
      title: 'Reconnaître une loi par sa fonction génératrice', skill: 'Factoriser une fonction génératrice et identifier des lois usuelles',
      statement: r`$X$ a pour fonction génératrice $G_X(t) = ${z ? (s > 1 ? r`\left(${e}\right)^${s}` : e) : r`e^{${l}(t - 1)}\left(${fq(q)} + ${cf(p)}t\right)^${n}`.replace('e^{1(t - 1)}', 'e^{t - 1}')}$.

**Donner le couple $\big(E(X) ; V(X)\big)$.**`,
      answer: rep([rq(E), rq(V)]), placeholder: 'Ex. : (7/2 ; 11/4)',
      hint1: z && s === 1 ? r`Mets $${k}$ en facteur au dénominateur : tu reconnais une loi usuelle.` : 'Un produit de fonctions génératrices correspond à une somme de variables indépendantes. Quelles lois reconnais-tu ?', hint2: z ? r`$${e} = \frac{pt}{1 - (1 - p)t}$ avec $p = ${ff(1, k)}$ : c'est une loi géométrique, d'espérance $\frac{1}{p}$ et de variance $\frac{1 - p}{p^2}$.` : r`Le premier facteur est celui de la loi de Poisson de paramètre $${l}$, le second celui de la loi $\mathcal{B}\left(${n} ; ${fq(p)}\right)$.`,
      solution: z ? r`On a $${e} = \frac{\frac{1}{${k}}t}{1 - ${ff(k - 1, k)}t}$ : c'est la fonction génératrice de la loi géométrique de paramètre $p = ${ff(1, k)}$, d'espérance $${k}$ et de variance $\frac{1 - p}{p^2} = ${k * (k - 1)}$.

${s > 1 ? r`La puissance $${s}$ signifie que $X$ a la loi d'une somme de $${s}$ variables indépendantes de cette loi. Les espérances s'ajoutent, et les variances aussi : $E(X) = ${s} \times ${k} = ${s * k}$ et $V(X) = ${s} \times ${k * (k - 1)} = ${s * k * (k - 1)}$.` : r`Donc $E(X) = ${k}$ et $V(X) = ${k * (k - 1)}$.`}

La fonction génératrice caractérise la loi : c'est ce qui permet de conclure.` : r`Le facteur $e^{${l === 1 ? '' : l}${l === 1 ? 't - 1' : '(t - 1)'}}$ correspond à la loi de Poisson de paramètre $${l}$ (espérance et variance $${l}$). L'autre correspond à la loi binomiale $\mathcal{B}\left(${n} ; ${fq(p)}\right)$, d'espérance $${fq(fois([n, 1], p))}$ et de variance $${fq(fois([n, 1], fois(p, q)))}$.

$X$ a donc la loi d'une somme de deux variables **indépendantes** de ces lois :
$$E(X) = ${l} + ${fq(fois([n, 1], p))} = ${fq(E)}, \qquad V(X) = ${l} + ${fq(fois([n, 1], fois(p, q)))} = ${fq(V)}.$$`
    });
  };

  const prbIndicatrices = () => {
    const z = rnd(0, 2);
    if (z === 0) {
      const m = rnd(3, 8), n = rnd(2, 3), E = fois([m, 1], moins([1, 1], sim((m - 1) ** n, m ** n)));
      return indicatrices(r`On lance $${n}$ fois un dé équilibré à $${m}$ faces. Soit $X$ le nombre de faces **différentes** obtenues au moins une fois.`, E, r`Pour chaque face $i$, soit $A_i$ l'indicatrice de « la face $i$ sort au moins une fois ».`, r`$E(A_i) = 1 - \left(\frac{${m - 1}}{${m}}\right)^${n}$, et il y a $${m}$ faces.`, r`$P(\text{la face } i \text{ ne sort pas}) = \left(\frac{${m - 1}}{${m}}\right)^${n}$, donc $E(A_i) = ${fq(sim(m ** n - (m - 1) ** n, m ** n))}$. Il y a $${m}$ faces : $E(X) = ${m} \times ${fq(sim(m ** n - (m - 1) ** n, m ** n))} = ${fq(E)}$.`);
    }
    if (z === 1) {
      const n = rnd(3, 12), p = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), u = fois([2, 1], fois(p, moins([1, 1], p))), E = fois([n - 1, 1], u);
      return indicatrices(r`On lance $${n}$ fois une pièce qui donne « pile » avec la probabilité $${fq(p)}$, les lancers étant indépendants. Soit $X$ le nombre de **changements** : les rangs $i \ge 2$ où le résultat diffère du précédent.`, E, r`Pour chaque $i$ de $2$ à $${n}$, soit $A_i$ l'indicatrice de « le lancer $i$ diffère du précédent ».`, r`Deux lancers successifs diffèrent avec la probabilité $2p(1 - p)$. Combien y a-t-il d'indicatrices ?`, r`$E(A_i) = 2 \times ${fq(p)} \times ${fq(moins([1, 1], p))} = ${fq(u)}$. Il y a $${n - 1}$ indicatrices : $E(X) = ${n - 1} \times ${fq(u)} = ${fq(E)}$.`);
    }
    const n = rnd(3, 6); let E = [0, 1]; for (let i = 1; i <= n; i++) E = plus(E, [1, i]);
    return indicatrices(r`On range au hasard $${n}$ livres d'épaisseurs différentes, tous les ordres étant équiprobables. Soit $X$ le nombre de livres plus épais que **tous** ceux placés avant eux (le premier compte toujours).`, E, r`Pour chaque position $i$, soit $A_i$ l'indicatrice de « le livre $i$ est plus épais que tous les précédents ».`, r`Parmi les $i$ premiers livres, le plus épais a autant de chances d'être à chaque place : $E(A_i) = \frac{1}{i}$.`, r`Parmi les $i$ premiers livres, le plus épais est à la place $i$ avec la probabilité $\frac{1}{i}$. Donc $E(X) = ${[...Array(n)].map((_, i) => ff(1, i + 1)).join(' + ')} = ${fq(E)}$.`);
  };
  const indicatrices = (sujet, E, pose, indice, calcul) => exo({
    title: 'Espérance par une somme d\'indicatrices', skill: 'Décomposer une variable en indicatrices',
    statement: sujet + '\n\n**Calculer $E(X)$.**', answer: rq(E), placeholder: 'Entier ou fraction',
    hint1: 'Ne cherche pas la loi de $X$ : écris $X$ comme une somme de variables qui valent $0$ ou $1$. ' + pose, hint2: indice,
    solution: r`**Décomposition.** ${pose} Alors $X$ est la somme de ces indicatrices.

**Linéarité.** L'espérance d'une indicatrice est la probabilité de l'événement. ${calcul}

La linéarité de l'espérance est vraie même si les indicatrices ne sont pas indépendantes : c'est tout l'intérêt de la méthode.`
  });

  const prbErreur = () => erreur('couples et variances', 'Contrôler l\'usage de l\'indépendance et de la variance', [
    () => { const [V, a] = pick([[1, 2], [4, 4], [9, 6], [1, 3], [4, 6], [9, 9], [2, 4], [3, 6], [5, 5], [4, 8]]), m = rnd(10, 60); return { i: r`$X$ a pour espérance $${m}$ et pour variance $${V}$. On ne sait rien d'autre de sa loi. Un étudiant majore $P(X \ge ${m + a})$.`, k: 4, l: [
      r`L'inégalité de Bienaymé-Tchebychev donne $P(|X - ${m}| \ge ${a}) \le \frac{${V}}{${a}^2} = ${ff(V, a * a)}$.`, r`Si $X \ge ${m + a}$, alors $|X - ${m}| \ge ${a}$.`, r`Donc $P(X \ge ${m + a}) \le ${ff(V, a * a)}$.`, r`Les écarts vers le haut et vers le bas ont la même probabilité, donc $P(X \ge ${m + a}) \le ${ff(V, 2 * a * a)}$.`, r`On a ainsi divisé la majoration par $2$.`],
    p: r`Rien ne dit que la loi de $X$ est symétrique autour de $${m}$.`, c: r`On garde $P(X \ge ${m + a}) \le ${ff(V, a * a)}$. La moitié peut être dépassée : si $X$ prend la valeur $${m + a}$ avec la probabilité $p = ${ff(V, V + a * a)}$ et la valeur $${m} - ${ff(V, a)}$ sinon, on retrouve la même espérance et la même variance, et $p > ${ff(V, 2 * a * a)}$.` }; },
    () => { const n = pick([4, 6, 8, 10, 12, 20]); return { i: r`On lance deux dés équilibrés à $${n}$ faces, numérotées de $1$ à $${n}$. $M$ est le plus grand des deux résultats $X$ et $Y$. Un étudiant cherche $P(M = ${n - 1})$.`, k: 4, l: [
      r`$X$ et $Y$ sont indépendantes et suivent la loi uniforme sur les entiers de $1$ à $${n}$.`,
      r`L'événement $\{M \le k\}$ est l'intersection de $\{X \le k\}$ et de $\{Y \le k\}$.`, r`Par indépendance, $P(M \le k) = \left(\frac{k}{${n}}\right)^2$ pour $1 \le k \le ${n}$.`, r`L'événement $\{M = k\}$ est, lui aussi, l'intersection de $\{X = k\}$ et de $\{Y = k\}$.`, r`Donc $P(M = ${n - 1}) = ${ff(1, n * n)}$.`],
    p: r`$M = k$ demande que **l'un** des résultats soit $k$ et que l'autre soit au plus $k$. L'intersection oublie par exemple $X = ${n - 1}$ et $Y = 1$.`, c: r`$P(M = ${n - 1}) = P(M \le ${n - 1}) - P(M \le ${n - 2}) = \frac{${(n - 1) ** 2} - ${(n - 2) ** 2}}{${n * n}} = ${ff(2 * n - 3, n * n)}$.` }; },
    () => { const a = rnd(2, 5); return { i: r`$X$ est uniforme sur $\{-${a}, 0, ${a}\}$ et $Y = X^2$. Un étudiant étudie leur indépendance.`, k: 3, l: [
      r`$E(X) = 0$ et $E(XY) = E(X^3) = 0$.`, r`Donc $\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y) = 0$.`, r`La covariance est nulle, donc $X$ et $Y$ sont indépendantes.`, r`En particulier, $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.`],
    p: r`La réciproque est fausse : une covariance nulle ne donne pas l'indépendance.`, c: r`$P(X = 0, Y = 0) = \frac{1}{3}$, alors que $P(X = 0)\,P(Y = 0) = \frac{1}{9}$ : $X$ et $Y$ ne sont pas indépendantes. D'ailleurs, $X$ détermine $Y$.` }; },
    () => { const a = rnd(2, 9), b = rnd(1, a - 1); return { i: r`$X$ et $Y$ sont indépendantes, avec $V(X) = ${a}$ et $V(Y) = ${b}$. Un étudiant calcule $V(X - Y)$.`, k: 2, l: [
      r`Les variables sont indépendantes, donc $\text{Cov}(X, Y) = 0$.`, r`On en déduit $V(X - Y) = V(X) - V(Y)$.`, r`Donc $V(X - Y) = ${a - b}$.`],
    p: r`$V(-Y) = (-1)^2\,V(Y) = V(Y)$ : les variances s'**ajoutent**, même pour une différence.`, c: r`$V(X - Y) = V(X) + V(Y) - 2\,\text{Cov}(X, Y) = ${a} + ${b} = ${a + b}$.` }; },
    () => { const n = rnd(3, 9), V = rnd(2, 6); return { i: r`$X$ a pour variance $${V}$. Un étudiant compare $${n}X$ et la somme $S$ de $${n}$ variables indépendantes de même loi que $X$.`, k: 3, l: [
      r`Par linéarité, $E(${n}X) = E(S) = ${n}\,E(X)$.`, r`Par indépendance, $V(S) = ${n} \times ${V} = ${n * V}$.`, r`De même, $V(${n}X) = ${n} \times ${V} = ${n * V}$.`, r`Les variables $${n}X$ et $S$ ont donc la même espérance et la même variance.`],
    p: r`Dans $${n}X$, c'est la **même** variable qui est répétée. Le coefficient sort au carré.`, c: r`$V(${n}X) = ${n}^2 \times ${V} = ${n * n * V}$. Répéter la même mesure amplifie les écarts, alors que des mesures indépendantes se compensent en partie.` }; },
    () => { const k = pick([2, 4, 5, 10]); return { i: r`Un étudiant calcule $E\left(\frac{1}{X}\right)$ pour $X$ uniforme sur $\{1, ${k}\}$.`, k: 2, l: [
      r`On a $E(X) = \frac{1 + ${k}}{2} = ${ff(k + 1, 2)}$.`, r`Donc $E\left(\frac{1}{X}\right) = \frac{1}{E(X)}$.`, r`On trouve $E\left(\frac{1}{X}\right) = ${ff(2, k + 1)}$.`],
    p: r`L'espérance est linéaire, mais elle ne se comporte pas ainsi avec une fonction quelconque.`, c: r`Par la formule de transfert, $E\left(\frac{1}{X}\right) = \frac{1}{2}\left(1 + \frac{1}{${k}}\right) = ${ff(k + 1, 2 * k)}$.` }; },
    () => { const l = rnd(2, 5), m = rnd(1, 4); return { i: r`$X$ et $Y$ sont indépendantes, de lois de Poisson de paramètres $${l}$ et $${m}$. Un étudiant étudie $Z = X + 2Y$.`, k: 2, l: [
      r`Par linéarité, $E(Z) = ${l} + 2 \times ${m} = ${l + 2 * m}$.`, r`Une combinaison de variables de Poisson indépendantes suit une loi de Poisson : $Z$ suit $\mathcal{P}(${l + 2 * m})$.`, r`Donc $V(Z) = ${l + 2 * m}$.`],
    p: r`C'est vrai pour la **somme** $X + Y$, mais pas pour $X + 2Y$.`, c: r`$V(Z) = V(X) + 4\,V(Y) = ${l} + 4 \times ${m} = ${l + 4 * m}$, différent de $E(Z)$ : ce n'est donc pas une loi de Poisson.` }; }
  ], 'À chaque ligne, demande-toi si la règle utilisée exige l\'indépendance, et si elle est vraie pour une différence, un multiple ou une fonction.', 'Teste la règle douteuse sur un cas très simple : une variable qui prend deux valeurs, ou $Y = X$.');

  const prbManque = () => manque([
    { s: r`$X$ et $Y$ ont une variance.`, c: r`$V(X + Y) = V(X) + V(Y)$.`, h: [r`$\text{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ ont la même loi.`, r`$E(X) = E(Y) = 0$.`, r`$X$ et $Y$ prennent un nombre fini de valeurs.`],
      f: [
        r`Avec $Y = X$, les lois sont les mêmes, mais $V(X + Y) = V(2X) = 4V(X)$, et non $2V(X)$.`,
        r`Avec $Y = X$, de moyenne nulle, $V(X + Y) = 4V(X)$, et non $2V(X)$ : les espérances n'interviennent pas.`,
        r`Le nombre de valeurs ne compte pas : avec $Y = X$ uniforme sur $\{-1, 1\}$, $V(X + Y) = 4$, et non $2$.`
      ],
      p: r`$V(X + Y) = V(X) + V(Y) + 2\,\text{Cov}(X, Y)$ : il faut exactement une covariance nulle. L'indépendance suffit, mais elle n'est pas nécessaire.

Contre-exemple pour les autres : $Y = X$, avec $X$ uniforme sur $\{-1, 1\}$. On trouve $V(2X) = 4$, et non $2$.` },
    { s: r`$X$ et $Y$ sont à valeurs dans $\mathbb{N}$.`, c: r`$G_{X+Y}(t) = G_X(t)\,G_Y(t)$ pour tout $t \in [-1 ; 1]$.`, h: [r`$X$ et $Y$ sont indépendantes.`, r`$X$ et $Y$ ont la même loi.`, r`$\text{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ sont bornées.`],
      f: [
        r`Avec $Y = X$, les lois sont les mêmes, mais $X + Y = 2X$ ne prend que des valeurs paires : teste avec une loi de Bernoulli.`,
        r`Une covariance nulle ne suffit pas : pense à $X$ uniforme sur $\{0, 1, 2\}$ et $Y = (X - 1)^2$. Quelle propriété donne $E(t^Xt^Y) = E(t^X)E(t^Y)$ ?`,
        r`Être bornées ne dit rien du lien entre $X$ et $Y$ : teste avec $Y = X$ de loi de Bernoulli.`
      ],
      p: r`Par indépendance, $E(t^Xt^Y) = E(t^X)\,E(t^Y)$.

Une covariance nulle ne suffit pas : si $X$ est uniforme sur $\{0, 1, 2\}$ et $Y = (X - 1)^2$, alors $\text{Cov}(X, Y) = 0$, mais $X + Y$ ne vaut jamais $0$ alors que $G_X(0)\,G_Y(0) = \frac{1}{9}$. Pour les deux autres, prends $Y = X$ avec $X$ de Bernoulli.` },
    { s: r`$X_1, X_2, \dots$ ont la même loi, d'espérance $m$ et de variance finie.`, c: r`La moyenne $\overline{X}_n$ tend vers $m$ en probabilité.`, h: [r`Les $X_i$ sont deux à deux indépendantes.`, r`Les $X_i$ sont bornées.`, r`Les $X_i$ sont positives.`, r`Les $X_i$ ont une fonction génératrice.`],
      f: [
        r`Si toutes les $X_i$ sont égales à une même variable de Bernoulli, elles sont bornées, mais $\overline{X}_n = X_1$ ne se rapproche pas de $m$.`,
        r`Si toutes les $X_i$ sont égales à une même variable de Bernoulli, elles sont positives, mais $\overline{X}_n = X_1$ ne se rapproche pas de $m$.`,
        r`Une fonction génératrice décrit la loi de chaque $X_i$, pas le lien entre elles : que se passe-t-il si elles sont toutes égales ?`
      ],
      p: r`On a alors $V\left(\overline{X}_n\right) = \frac{V(X_1)}{n} \to 0$, et l'inégalité de Bienaymé-Tchebychev conclut.

Contre-exemple pour les autres : toutes les $X_i$ sont égales à une même variable de Bernoulli de paramètre $\frac{1}{2}$. Alors $\overline{X}_n = X_1$ ne se rapproche pas de $\frac{1}{2}$.` },
    { s: r`$X$ admet une espérance et $a > 0$.`, c: r`$P(X \ge a) \le \frac{E(X)}{a}$.`, h: [r`$X$ est à valeurs positives.`, r`$X$ est bornée.`, r`$X$ a une variance.`, r`$E(X)$ est positive ou nulle.`],
      f: [
        r`$X$ uniforme sur $\{-1, 1\}$ est bornée et $E(X) = 0$, mais $P(X \ge 1) = \frac{1}{2}$.`,
        r`La variance sert dans l'inégalité de Bienaymé-Tchebychev. Ici, teste $X$ uniforme sur $\{-1, 1\}$ avec $a = 1$.`,
        r`$X$ uniforme sur $\{-1, 1\}$ a une espérance nulle, donc positive ou nulle, mais $P(X \ge 1) = \frac{1}{2}$.`
      ],
      p: r`C'est l'inégalité de Markov. Sa preuve utilise $X \ge a$ sur l'événement et $X \ge 0$ ailleurs.

Contre-exemple pour les autres : $X$ uniforme sur $\{-1, 1\}$, d'espérance $0$. On a $P(X \ge 1) = \frac{1}{2}$, plus grand que $0$.` },
    { s: r`$(A_1, A_2, A_3)$ sont trois événements deux à deux incompatibles, de probabilités non nulles.`, c: r`Pour tout événement $B$, $P(B) = \sum_{i=1}^{3} P(A_i)\,P(B \mid A_i)$.`, h: [r`$P(A_1) + P(A_2) + P(A_3) = 1$.`, r`$A_1$, $A_2$ et $A_3$ sont équiprobables.`, r`$B$ est indépendant de chaque $A_i$.`, r`$B$ rencontre chacun des $A_i$.`],
      f: [
        r`Sur un dé, « obtenir $1$ », « obtenir $2$ » et « obtenir $3$ » sont équiprobables, mais ils n'épuisent pas l'univers.`,
        r`Si $B$ est l'événement certain, il est indépendant de tout, et la somme de droite vaut $P(A_1) + P(A_2) + P(A_3)$ : est-ce $P(B)$ ?`,
        r`$B$ peut rencontrer chaque $A_i$ et contenir aussi des issues hors des trois : elles seraient oubliées dans la somme.`
      ],
      p: r`Les $A_i$ doivent former un système complet d'événements, à un événement de probabilité nulle près.

Contre-exemple pour les autres : on lance un dé équilibré à six faces, avec $A_i$ = « obtenir $i$ » et $B$ l'événement certain. $B$ est indépendant de chaque $A_i$ et la somme vaut $\frac{1}{2}$, alors que $P(B) = 1$.` }
  ], 'Quelle formule ou quel théorème donne cette conclusion ? Où utilise-t-on une hypothèse sur la dépendance, sur le signe ou sur l\'univers ?', 'Teste les propositions avec un cas extrême : $Y = X$, une variable qui vaut $-1$ ou $1$, ou l\'événement certain.');

  const prbJuger = () => juger({
    titre: 'Probabilités : juger des affirmations', competence: 'Connaître les propriétés de l\'espérance, de la variance et de l\'indépendance',
    sujet: r`$X$ et $Y$ sont des variables aléatoires discrètes qui ont une variance.`,
    vrai: [
      propo(r`$E(X + Y) = E(X) + E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.`, true, r`La linéarité de l'espérance est toujours vraie.`),
      propo(r`$V(X - Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.`, true, r`$V(-Y) = V(Y)$ et la covariance est nulle.`),
      propo(r`$\text{Cov}(X, X) = V(X)$.`, true, r`C'est la définition : $E(X^2) - \big(E(X)\big)^2$.`),
      propo(r`Si $X$ et $Y$ sont indépendantes, alors $X^2$ et $Y^2$ le sont aussi.`, true, r`Des fonctions de deux variables indépendantes sont indépendantes.`),
      propo(r`Si $V(X) = 0$, alors $X$ est constante, sauf sur un événement de probabilité nulle.`, true, r`Une somme de termes positifs nulle : chaque valeur de probabilité non nulle est égale à $E(X)$.`),
      propo(r`Une loi géométrique est sans mémoire : $P(X > m + n \mid X > m) = P(X > n)$.`, true, r`$P(X > k) = (1 - p)^k$, et le quotient se simplifie.`)
    ],
    faux: [
      propo(r`Si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, false, r`Contre-exemple : $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.`),
      propo(r`$E(XY) = E(X)\,E(Y)$ pour toutes variables $X$ et $Y$.`, false, r`Contre-exemple : $Y = X$, avec $V(X) \neq 0$.`),
      propo(r`Les lois marginales de $X$ et de $Y$ déterminent la loi du couple $(X, Y)$.`, false, r`Avec deux pièces équilibrées, on peut avoir $Y = X$ ou $X$ et $Y$ indépendantes : mêmes marginales, couples différents.`),
      propo(r`Si $X$ et $Y$ suivent la même loi, alors $X = Y$.`, false, r`Contre-exemple : $X$ de Bernoulli de paramètre $\frac{1}{2}$ et $Y = 1 - X$.`),
      propo(r`$V(3X) = 3\,V(X)$ pour toute variable $X$.`, false, r`Le coefficient sort au carré : $V(3X) = 9\,V(X)$, différent de $3\,V(X)$ dès que $V(X) \neq 0$.`),
      propo(r`Deux événements incompatibles de probabilités non nulles sont indépendants.`, false, r`$P(A \cap B) = 0$, alors que $P(A)\,P(B) > 0$.`),
      propo(r`$P(A \mid B) = P(B \mid A)$ pour tous événements $A$ et $B$ de probabilités non nulles.`, false, r`D'après la formule de Bayes, il faut en général multiplier par $\frac{P(A)}{P(B)}$.`)
    ],
    indice: r`Teste chaque affirmation sur des cas simples : $Y = X$, $Y = -X$, ou une variable qui prend deux valeurs.`, indice2: r`Distingue ce qui est toujours vrai (linéarité de l'espérance) et ce qui demande l'indépendance.`
  });

  const prbOrdre = () => pick([
    () => preuve('inégalité de Bienaymé-Tchebychev', r`Soit $X$ une variable de moyenne $m$, qui a une variance, et $\varepsilon > 0$. On admet l'inégalité de Markov. On veut démontrer que $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`, [
      r`On pose $Z = (X - m)^2$ : cette variable est positive.`, r`On applique l'inégalité de Markov à $Z$ avec le seuil $\varepsilon^2$ : $P(Z \ge \varepsilon^2) \le \frac{E(Z)}{\varepsilon^2}$.`,
      r`Dans cette inégalité, on reconnaît $E(Z) = V(X)$, d'où $P(Z \ge \varepsilon^2) \le \frac{V(X)}{\varepsilon^2}$.`, r`Enfin, $Z \ge \varepsilon^2$ équivaut à $|X - m| \ge \varepsilon$ : on remplace l'événement dans la dernière majoration obtenue.`
    ], r`C'est l'inégalité de Markov appliquée au carré de l'écart.`, r`Pars de la nouvelle variable. L'inégalité de Markov s'applique à elle.`),
    () => preuve('inégalité de Markov', r`Soit $X \ge 0$ une variable discrète qui a une espérance, et $a > 0$. On veut démontrer que $P(X \ge a) \le \frac{E(X)}{a}$.`, [
      r`Par définition, $E(X) = \sum_{x} x\,P(X = x)$, où tous les termes sont positifs.`, r`On ne garde dans cette somme que les termes où $x \ge a$ : $E(X) \ge \sum_{x \ge a} x\,P(X = x)$.`,
      r`Dans la somme restante, on minore $x$ par $a$ : $E(X) \ge a\sum_{x \ge a} P(X = x)$.`, r`Cette dernière somme de probabilités est $P(X \ge a)$, donc $E(X) \ge a\,P(X \ge a)$.`, r`On divise par $a > 0$ pour conclure.`
    ], r`L'hypothèse $X \ge 0$ sert au moment où l'on supprime des termes.`),
    () => preuve('somme de deux lois de Poisson', r`$X$ et $Y$ sont indépendantes, de lois $\mathcal{P}(\lambda)$ et $\mathcal{P}(\mu)$. On veut démontrer, sans fonction génératrice, que $X + Y$ suit $\mathcal{P}(\lambda + \mu)$.`, [
      r`Pour $n \in \mathbb{N}$, on décompose selon la valeur de $X$ : $P(X + Y = n) = \sum_{k=0}^{n} P(X = k, Y = n - k)$.`, r`L'indépendance transforme chaque terme en un produit $P(X = k)\,P(Y = n - k)$.`,
      r`On remplace ces deux facteurs par leurs expressions : le terme devient $e^{-(\lambda + \mu)}\frac{\lambda^k\mu^{n-k}}{k!\,(n - k)!}$.`, r`On met $\frac{e^{-(\lambda + \mu)}}{n!}$ en facteur : il reste $\sum_{k=0}^{n} \binom{n}{k}\lambda^k\mu^{n-k}$.`,
      r`D'après la formule du binôme, cette somme vaut $(\lambda + \mu)^n$. Donc $P(X + Y = n) = e^{-(\lambda + \mu)}\frac{(\lambda + \mu)^n}{n!}$.`
    ], r`La décomposition suivant la valeur de $X$ s'appelle une convolution. Avec les fonctions génératrices, la preuve tient en une ligne.`),
    () => preuve('indépendance et covariance', r`$X$ et $Y$ sont indépendantes et prennent un nombre fini de valeurs. On veut démontrer que $\text{Cov}(X, Y) = 0$.`, [
      r`Par la formule de transfert, $E(XY) = \sum_{x, y} xy\,P(X = x, Y = y)$.`, r`Par indépendance, on remplace $P(X = x, Y = y)$ par $P(X = x)\,P(Y = y)$ dans cette somme.`,
      r`La somme double se sépare alors en un produit de deux sommes : $\left(\sum_x x\,P(X = x)\right)\left(\sum_y y\,P(Y = y)\right)$.`, r`On reconnaît $E(X)\,E(Y)$, donc $E(XY) = E(X)\,E(Y)$.`, r`Donc $\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y) = 0$.`
    ], r`La réciproque est fausse : $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.`),
    () => preuve('une loi de Poisson triée', r`Le nombre $N$ de clients suit $\mathcal{P}(\lambda)$. Chacun achète avec la probabilité $p$, indépendamment du reste. On veut démontrer que le nombre $X$ d'acheteurs suit $\mathcal{P}(\lambda p)$.`, [
      r`Sachant $N = n$, $X$ suit la loi binomiale $\mathcal{B}(n, p)$.`, r`On utilise cette loi conditionnelle dans la formule des probabilités totales : $P(X = k) = \sum_{n \ge k} e^{-\lambda}\frac{\lambda^n}{n!}\binom{n}{k}p^k(1 - p)^{n-k}$.`,
      r`On simplifie les factorielles et on sort ce qui ne dépend pas de $n$ : $P(X = k) = e^{-\lambda}\frac{(\lambda p)^k}{k!}\sum_{n \ge k} \frac{\big(\lambda(1 - p)\big)^{n-k}}{(n - k)!}$.`, r`On reconnaît la série de l'exponentielle : la somme vaut $e^{\lambda(1 - p)}$.`, r`Il reste $P(X = k) = e^{-\lambda p}\frac{(\lambda p)^k}{k!}$.`
    ], r`Le nombre de clients qui n'achètent pas suit de même $\mathcal{P}\big(\lambda(1 - p)\big)$.`)
  ])();

  const prbConstante = () => {
    const a = rnd(0, 3), b = rnd(0, 3), e = rnd(0, 3), m = rnd(1, 2), n = rnd(1, 3); if (!a || !b || a === b && !e) return prbConstante();
    let S = 0, ex = 0; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const w = a * i + b * j + e; S += w; ex += i * w; }
    const ens = (k) => r`\{${[...Array(k + 1).keys()].join(', ')}\}`;
    return exo({
      title: 'Loi conjointe avec une constante', skill: 'Normaliser une loi conjointe, puis en tirer une marginale',
      statement: r`Le couple $(X, Y)$ prend ses valeurs dans $${ens(m)} \times ${ens(n)}$, et $P(X = i, Y = j) = c\,(${lin([a, b, e], ['i', 'j', ''])})$.

**Donner le couple $\big(c ; E(X)\big)$.**`,
      answer: rep([rq(sim(1, S)), rq(sim(ex, S))]), placeholder: 'Ex. : (1/18 ; 5/6)',
      hint1: r`Dresse le tableau des valeurs de $${lin([a, b, e], ['i', 'j', ''])}$. Quelle est la somme de toutes les probabilités ?`, hint2: r`Une fois $c$ connu, additionne sur $j$ pour obtenir la loi de $X$.`,
      solution: r`**Constante.** La somme des $${(m + 1) * (n + 1)}$ valeurs de $${lin([a, b, e], ['i', 'j', ''])}$ est $${S}$, donc $c = \frac{1}{${S}}$.

**Loi de $X$.** On additionne sur $j$ :
$$${[...Array(m + 1).keys()].map((i) => { let w = 0; for (let j = 0; j <= n; j++) w += a * i + b * j + e; return r`P(X = ${i}) = ${surN(w, S)}`; }).join(r`, \quad `)}.$$

**Espérance.** $E(X) = ${ff(ex, S)}$.

Ici, $${lin([a, b, e], ['i', 'j', ''])}$ n'est pas un produit d'une fonction de $i$ par une fonction de $j$ : $X$ et $Y$ ne sont pas indépendantes.`
    });
  };

  const prbDecorreler = () => {
    const vx = rnd(1, 6), vy = rnd(1, 6), c = rnd(-2, 2, [0]), p = rnd(-2, 3, [0]), q = rnd(-2, 3, [0]), D = p * c + q * vy, Nn = -(p * vx + q * c); if (c * c >= vx * vy || !D || !Nn) return prbDecorreler();
    const l = sim(Nn, D);
    return exo({
      title: 'Rendre deux variables non corrélées', skill: 'Utiliser la bilinéarité de la covariance',
      statement: r`On sait que $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\text{Cov}(X, Y) = ${c}$. On cherche $\lambda$ tel que
$$\text{Cov}(X + \lambda Y, ${lin([p, q], ['X', 'Y'])}) = 0.$$

**Que vaut $\lambda$ ?**`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: 'La covariance se développe comme un produit. Rappelle-toi que $\\text{Cov}(X, X) = V(X)$.', hint2: r`Calcule $\text{Cov}(X, ${lin([p, q], ['X', 'Y'])})$ et $\text{Cov}(Y, ${lin([p, q], ['X', 'Y'])})$, puis résous une équation du premier degré.`,
      solution: r`**Bilinéarité.**
• $\text{Cov}(X, ${lin([p, q], ['X', 'Y'])}) = ${p} \times ${vx} ${q < 0 ? '-' : '+'} ${Math.abs(q)} \times ${par(c)} = ${-Nn}$ ;
• $\text{Cov}(Y, ${lin([p, q], ['X', 'Y'])}) = ${p} \times ${par(c)} ${q < 0 ? '-' : '+'} ${Math.abs(q)} \times ${vy} = ${D}$.

**Équation.** $${-Nn} ${D < 0 ? '-' : '+'} ${co(Math.abs(D))}\lambda = 0$, donc $\lambda = ${fq(l)}$.

Non corrélées ne veut pas dire indépendantes. C'est l'idée de la projection orthogonale, avec la covariance comme produit scalaire.`
    });
  };

  const prbEtapes = () => {
    const n = rnd(3, 6), k = rnd(1, n - 1), z = rnd(0, 1); let P = [0, 1];
    if (z) { for (let i = k; i <= n; i++) P = plus(P, sim(1, n * i)); } else for (let i = Math.max(1, k); i <= n; i++) P = plus(P, sim(bin(i, k), n * 2 ** i));
    const E = z ? sim(n + 3, 4) : sim(n + 1, 4);
    return exo({
      title: 'Expérience en deux étapes', skill: 'Conditionner par le résultat de la première étape',
      statement: r`On tire un entier $N$ au hasard entre $1$ et $${n}$ (loi uniforme). ${z ? r`On tire ensuite un entier $X$ au hasard entre $1$ et $N$ (loi uniforme).` : r`On lance ensuite $N$ fois une pièce équilibrée, et on note $X$ le nombre de « pile ».`}

**Donner le couple $\big(P(X = ${k}) ; E(X)\big)$.**`,
      answer: rep([rq(P), rq(E)]), placeholder: 'Ex. : (13/36 ; 3/2)',
      hint1: r`Quelle est la loi de $X$ sachant $N = i$ ? Utilise ensuite la formule des probabilités totales.`, hint2: z ? r`$P(X = ${k} \mid N = i) = \frac{1}{i}$ si $i \ge ${k}$, et $0$ sinon. Et $E(X \mid N = i) = \frac{i + 1}{2}$.` : r`Sachant $N = i$, $X$ suit $\mathcal{B}\left(i ; \frac{1}{2}\right)$. Et $E(X \mid N = i) = \frac{i}{2}$.`,
      solution: r`**Probabilité.** Sachant $N = i$, $X$ suit ${z ? r`la loi uniforme sur $\{1, \dots, i\}$` : r`la loi $\mathcal{B}\left(i ; \frac{1}{2}\right)$`}. ${k > 1 ? `Les valeurs $i < ${k}$ ne contribuent pas` : 'On moyenne sur $i$'} :
$$P(X = ${k}) = \frac{1}{${n}}\left(${[...Array(n - k + 1)].map((_, j) => (z ? ff(1, k + j) : ff(bin(k + j, k), 2 ** (k + j)))).join(' + ')}\right) = ${fq(P)}.$$

**Espérance.** On moyenne les espérances conditionnelles :
$$E(X) = \sum_{i=1}^{${n}} \frac{1}{${n}} \times ${z ? r`\frac{i + 1}{2}` : r`\frac{i}{2}`} = ${z ? r`\frac{E(N) + 1}{2}` : r`\frac{E(N)}{2}`} = ${fq(E)},$$
car $E(N) = ${ff(n + 1, 2)}$.`
    });
  };

  const prbBernoulli = () => {
    const d = pick([2, 3, 4, 5]), e = pick([2, 3, 4, 5]), p = sim(rnd(1, d - 1), d), q = sim(rnd(1, e - 1), e), pq = fois(p, q), D = d * e * pick([1, 2]), c = sim(rnd(-3, 3, [0]), D), a = plus(pq, c), b = moins(p, a), f = moins(q, a), g = moins(moins([1, 1], p), f);
    if ([a, b, f, g].some((x) => x[0] < 0)) return prbBernoulli();
    const z = rnd(0, 2), v = [a, g, plus(b, f)][z], but = [r`P(X = 1, Y = 1)`, r`P(X = 0, Y = 0)`, r`P(X \neq Y)`][z];
    return exo({
      title: 'Deux variables de Bernoulli de covariance donnée', skill: 'Retrouver une loi conjointe à partir des marginales et de la covariance',
      statement: r`$X$ et $Y$ suivent des lois de Bernoulli de paramètres $${fq(p)}$ et $${fq(q)}$, et $\text{Cov}(X, Y) = ${fq(c)}$.

**Calculer $${but}$.**`,
      answer: rq(v), placeholder: 'Entier ou fraction',
      hint1: r`Que vaut le produit $XY$ quand $X$ et $Y$ valent $0$ ou $1$ ? Interprète $E(XY)$.`, hint2: r`$E(XY) = P(X = 1, Y = 1) = \text{Cov}(X, Y) + E(X)\,E(Y)$. Complète ensuite le tableau avec les marginales.`,
      solution: r`**Première case.** $XY$ vaut $1$ si $X = Y = 1$, et $0$ sinon. Donc
$$P(X = 1, Y = 1) = E(XY) = ${fq(c)} + ${fq(p)} \times ${fq(q)} = ${fq(a)}.$$

**Autres cases, par les marginales.**
• $P(X = 1, Y = 0) = ${fq(p)} - ${fq(a)} = ${fq(b)}$ ;
• $P(X = 0, Y = 1) = ${fq(q)} - ${fq(a)} = ${fq(f)}$ ;
• $P(X = 0, Y = 0) = 1 - ${fq(p)} - ${fq(f)} = ${fq(g)}$.

Donc $${but} = ${fq(v)}$. Pour deux variables de Bernoulli, la covariance détermine la loi du couple. En particulier, covariance nulle et indépendance sont alors équivalentes.`
    });
  };

  Object.assign(G, {
    'complement_L2-PRB'(tier) {
      return tire(tier, {
        1: [prbMarginale, prbIndep, prbUniforme, prbMarkov],
        2: [prbCondition, prbBayes, prbHyper, prbCase, prbMaximum],
        3: [prbCovariance, prbTaille, prbGeneratrice, prbIndicatrices, prbErreur, prbManque, prbJuger, prbOrdre],
        4: [prbConstante, prbDecorreler, prbEtapes, prbBernoulli, prbOrdre]
      });
    }
  });

  // ===================================================================== L2-CAL : calcul différentiel
  /** Polynôme en x et y : liste de [coefficient, degré en x, degré en y] */
  const poly = (l) => lin(l.map((t) => t[0]), l.map((t) => pui('x', t[1]) + pui('y', t[2])));
  const evalP = (l, x, y) => l.reduce((s, [c, i, j]) => s + c * x ** i * y ** j, 0);
  const dx = (l) => l.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]);
  const dy = (l) => l.filter((t) => t[2]).map(([c, i, j]) => [c * j, i, j - 1]);
  const pt = (a, b) => `(${a} ; ${b})`;
  const deci = (n) => String(Math.round(n * 1e6) / 1e6).replace('.', '{,}');

  const calApprox = () => {
    const l = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, 1], [rnd(1, 3), 0, 2]], a = rnd(-2, 3), b = rnd(-2, 3), h = rnd(-3, 3, [0]), k = rnd(-3, 3, [0]), f0 = evalP(l, a, b), p = evalP(dx(l), a, b), q = evalP(dy(l), a, b), v = f0 + (p * h + q * k) / 10;
    if (!p || !q) return calApprox();
    const dec = (n) => deci(n / 10), A = a ? `${a} + h` : 'h', B = b ? `${b} + k` : 'k';
    return exo({
      title: 'Valeur approchée par la différentielle', skill: 'Remplacer une fonction par son approximation affine',
      statement: r`Soit $f(x, y) = ${poly(l)}$. On approche $f$ près de $${pt(a, b)}$ par son plan tangent, sans les termes d'ordre $2$.

**Quelle valeur approchée obtient-on pour $f(${dec(10 * a + h)} ; ${dec(10 * b + k)})$ ?**`,
      answer: String(Math.round(v * 10) / 10), placeholder: 'Un nombre décimal',
      hint1: r`Écris le point sous la forme $(${A} ; ${B})$. Que valent $h$ et $k$ ?`, hint2: r`$f(${A} ; ${B}) \approx f${pt(a, b)} + h\,\frac{\partial f}{\partial x}${pt(a, b)} + k\,\frac{\partial f}{\partial y}${pt(a, b)}$.`,
      solution: r`**Au point $${pt(a, b)}$.** $f${pt(a, b)} = ${f0}$. De plus $\frac{\partial f}{\partial x} = ${poly(dx(l))}$ et $\frac{\partial f}{\partial y} = ${poly(dy(l))}$, qui valent $${p}$ et $${q}$.

**Écarts.** $h = ${dec(h)}$ et $k = ${dec(k)}$. Donc
$$f(${dec(10 * a + h)} ; ${dec(10 * b + k)}) \approx ${f0} + ${par(p)} \times ${h < 0 ? `(${dec(h)})` : dec(h)} + ${par(q)} \times ${k < 0 ? `(${dec(k)})` : dec(k)} = ${deci(v)}.$$

La valeur exacte est $${deci(evalP(l, a + h / 10, b + k / 10))}$ : l'erreur est de l'ordre de $h^2 + k^2$.`
    });
  };

  const calDiff = () => {
    const P = [[rnd(1, 3), rnd(1, 2), 1], [rnd(-3, 3, [0]), 0, rnd(1, 2)]], Q = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, rnd(1, 2)]], a = rnd(-2, 3), b = rnd(-2, 3), h = rnd(-2, 3), k = rnd(-2, 3, [0]);
    const J = [P, Q].map((l) => [evalP(dx(l), a, b), evalP(dy(l), a, b)]), v = J.map((l) => l[0] * h + l[1] * k); if (!h || (!v[0] && !v[1])) return calDiff();
    return exo({
      title: 'Image d\'un vecteur par la différentielle', skill: 'Utiliser la matrice jacobienne comme une application linéaire',
      statement: r`Soit $F(x, y) = \left(${poly(P)},\ ${poly(Q)}\right)$, $a = ${pt(a, b)}$ et $h = ${pt(h, k)}$.

**Calculer le vecteur $dF_a(h)$.** *Écrire ses deux coordonnées.*`,
      answer: rep(v), placeholder: 'Ex. : (7 ; -2)',
      hint1: r`$dF_a$ est l'application linéaire dont la matrice est la jacobienne de $F$ en $a$.`, hint2: r`Une ligne par coordonnée de $F$, une colonne par variable. Remplace $x$ et $y$ par les coordonnées de $a$, puis multiplie par la colonne $h$.`,
      solution: r`**Jacobienne.** $J_F(x, y) = ${mat([[poly(dx(P)), poly(dy(P))], [poly(dx(Q)), poly(dy(Q))]])}$, donc $J_F(a) = ${mat(J)}$.

**Image.** $dF_a(h) = ${mat(J)}${col([h, k])} = ${col(v)}$, c'est-à-dire $${pt(...v)}$.

Pour un petit déplacement $th$, on a $F(a + th) \approx F(a) + t\,dF_a(h)$.`
    });
  };

  const calDroite = () => {
    const A = rnd(-3, 4), B = rnd(-4, 5, [0]), C = rnd(-3, 4), D = rnd(1, 3), m = rnd(-3, 3, [0]), l = sim(A + B * m + C * m * m, 1 + D * m * m);
    return exo({
      title: 'Limite le long d\'une droite', skill: 'Étudier une fonction près d\'un point suivant une direction',
      statement: r`Soit $f(x, y) = \frac{${lin([A, B, C], ['x^2', 'xy', 'y^2'])}}{x^2 + ${co(D)}y^2}$ pour $(x, y) \neq (0, 0)$.

**Quelle est la limite de $f(x, y)$ quand $(x, y)$ tend vers $(0, 0)$ sur la droite $y = ${co(m)}x$ ?**`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: r`Remplace $y$ par $${co(m)}x$ dans l'expression de $f$.`, hint2: r`Tous les termes contiennent $x^2$ : simplifie avant de passer à la limite.`,
      solution: r`Pour $x \neq 0$, $f(x, ${co(m)}x) = \frac{(${A + B * m + C * m * m})\,x^2}{${1 + D * m * m}x^2} = ${fq(l)}$ : la fonction est constante sur la droite.

La limite vaut donc $${fq(l)}$ **sur cette droite**. ${A + B * m + C * m * m === (1 + D * m * m) * A ? 'Sur' : 'Mais sur'} l'axe des abscisses, on trouve $${A}$${sim(A, 1)[0] === l[0] && l[1] === 1 ? r`, et sur la droite $y = ${co(-m)}x$, $${ff(A - B * m + C * m * m, 1 + D * m * m)}$` : ''} : ces valeurs diffèrent, donc $f$ n'a pas de limite en $(0, 0)$.`
    });
  };

  const calOuverts = () => {
    const a = rnd(1, 5), b = rnd(1, 5);
    return reperer({
      titre: 'Reconnaître un ouvert', competence: 'Dire si un ensemble du plan est ouvert',
      sujet: r`Parmi ces parties de $\mathbb{R}^2$, lesquelles sont **ouvertes** ?`,
      indice: r`Dans un ouvert, chaque point est le centre d'un petit disque entièrement contenu dans l'ensemble. Cherche un point du bord qui appartient à l'ensemble.`, indice2: r`Une condition $g(x, y) < c$ ou $g(x, y) \neq c$, avec $g$ continue, donne un ouvert. Avec $\le$ ou $=$, regarde les points où il y a égalité.`
    }, [
      [r`$\{(x, y) : x^2 + y^2 < ${a * a}\}$`, r`C'est une boule ouverte.`],
      [r`$\{(x, y) : ${co(a)}x + y > ${b}\}$`, r`C'est un demi-plan sans sa droite frontière : image réciproque de $]${b} ; +\infty[$ par une fonction continue.`],
      [r`$\{(x, y) : xy \neq ${a}\}$`, r`C'est le complémentaire de l'hyperbole $xy = ${a}$, qui est fermée.`],
      [r`$\{(x, y) : 0 < x < ${a} \text{ et } y > ${b}\}$`, r`C'est une intersection finie d'ouverts.`],
      [r`$\mathbb{R}^2$ privé du point $(${a}, ${b})$`, r`Autour de tout autre point, un petit disque évite $(${a}, ${b})$.`]
    ], [
      [r`$\{(x, y) : x^2 + y^2 \le ${a * a}\}$`, r`Le point $(${a}, 0)$ est dans l'ensemble, mais tout disque centré en ce point en sort.`],
      [r`$\{(x, y) : 0 < x < ${a} \text{ et } y \ge ${b}\}$`, r`Les points où $y = ${b}$ sont dans l'ensemble et sur son bord. Il n'est ni ouvert ni fermé.`],
      [r`$\{(x, y) : y = ${co(a)}x\}$`, r`Une droite ne contient aucun disque.`],
      [r`$\{(x, y) : xy \ge ${a}\}$`, r`Les points de l'hyperbole $xy = ${a}$ sont dans l'ensemble et sur son bord.`],
      [r`$\{(x, 0) : 0 < x < ${a}\}$`, r`C'est un segment sans ses extrémités : ouvert dans $\mathbb{R}$, mais pas dans $\mathbb{R}^2$, car il ne contient aucun disque.`]
    ]);
  };

  const calProlonge = () => {
    const k = rnd(1, 5), c = co(k), Q = 'x^2 + y^2';
    return reperer({
      titre: 'Prolonger par continuité en (0, 0)', competence: 'Prouver ou réfuter une limite en deux variables',
      sujet: r`Ces fonctions sont définies pour $(x, y) \neq (0, 0)$. Lesquelles tendent vers $0$ quand $(x, y) \to (0, 0)$ ?`,
      indice: r`En polaires, $x = r\cos(\theta)$ et $y = r\sin(\theta)$. Reste-t-il un facteur $r$ qui tend vers $0$, quel que soit $\theta$ ?`, indice2: r`Compare les degrés du numérateur et du dénominateur. Pour montrer qu'il n'y a pas de limite nulle, un seul chemin suffit : essaie $y = 0$, $y = x$ ou $y = x^2$.`
    }, [
      [r`$\frac{${c}x^2y}{${Q}}$`, r`Sa valeur absolue vaut $${c}r\cos^2(\theta)|\sin(\theta)| \le ${c}r$, qui tend vers $0$.`],
      [r`$\frac{${c}x^3 + y^3}{${Q}}$`, r`En valeur absolue, elle est majorée par $${k + 1}r$.`],
      [r`$\frac{${c}xy}{\sqrt{${Q}}}$`, r`Sa valeur absolue vaut $${c}r|\cos(\theta)\sin(\theta)| \le ${c}r$.`],
      [r`$\frac{${c}x^2y^2}{${Q}}$`, r`Elle est majorée par $${c}r^2$.`],
      [r`$${c}y\sin\left(\frac{1}{${Q}}\right)$`, r`Sa valeur absolue est majorée par $${c}|y|$.`]
    ], [
      [r`$\frac{${c}xy}{${Q}}$`, r`Sur la droite $y = x$, elle vaut $${ff(k, 2)}$.`],
      [r`$\frac{x^2 - y^2}{${Q}}$`, r`Sur l'axe des abscisses, elle vaut $1$.`],
      [r`$\frac{${c}x^2y}{x^4 + y^2}$`, r`Elle tend vers $0$ sur chaque droite, mais elle vaut $${ff(k, 2)}$ sur la parabole $y = x^2$.`],
      [r`$\frac{${c}x}{${Q}}$`, r`Sur l'axe des abscisses, elle vaut $\frac{${k}}{x}$, qui n'est pas bornée.`],
      [r`$\frac{${c}xy^2}{x^2 + y^4}$`, r`Elle vaut $${ff(k, 2)}$ sur la parabole $x = y^2$.`]
    ]);
  };

  const calNiveaux = () => {
    // f(x ; y) = f0 + p x + q y ; les lignes de niveau passent par des points du quadrillage
    const [u, v] = pick([[1, 2], [2, 1], [1, 1], [1, 3], [3, 1], [1, -1], [1, -2], [2, -1]]), s = rnd(1, 2) * pick([1, -1]), c0 = rnd(-3, 5), P = plan(-3, 3, -3, 3, 40), lignes = [], coupe = (n) => {
      const R = []; for (let x = -3; x <= 3; x++) { const y = (n - u * x) / v; if (Number.isInteger(y) && Math.abs(y) <= 3) R.push([x, y]); } return R;
    };
    const pas = Math.max(Math.abs(u), Math.abs(v)), plat = Math.abs(v) >= Math.abs(u), L0 = [-3, -2, -1, 0, 1, 2, 3].map((k) => k * pas).filter((n) => coupe(n).length > 1).slice(rnd(0, 1)).slice(0, 4); if (L0.length < 3) return calNiveaux();
    const txt = []; let body = P.body;
    L0.forEach((n) => {
      const K = coupe(n), A = K[0], B = K[K.length - 1]; txt.push(`niveau ${c0 + s * n} passant par ${vec(A)}, ${vec(B)}`); lignes.push([n, A, B]);
      // Droite entière coupée au cadre
      const bord = []; for (const x of [-3, 3]) { const y = (n - u * x) / v; if (Math.abs(y) <= 3) bord.push([x, y]); } for (const y of [-3, 3]) { const x = (n - v * y) / u; if (Math.abs(x) < 3) bord.push([x, y]); }
      body += L(P.X(bord[0][0]), P.Y(bord[0][1]), P.X(bord[1][0]), P.Y(bord[1][1]), { c: BLUE, w: 2.4 }) + dot(P.X(A[0]), P.Y(A[1]), BLUE) + dot(P.X(B[0]), P.Y(B[1]), BLUE);
      // Valeur écrite hors du cadre, au bout de la ligne : à gauche ou à droite si elle est peu inclinée, sinon en haut ou en bas
      const E = bord.find((e) => (plat ? e[0] === -3 : e[1] === 3)) || bord.find((e) => (plat ? e[0] === 3 : e[1] === -3)) || bord[0];
      body += T(P.X(E[0]) + (plat ? (E[0] < 0 ? -7 : 7) : 0), P.Y(E[1]) + (plat ? 5 : E[1] > 0 ? -7 : 17), c0 + s * n, { a: plat ? (E[0] < 0 ? 'end' : 'start') : 'middle', c: RED });
    });
    return exo({
      title: 'Gradient lu sur des lignes de niveau', skill: 'Relier le gradient et les lignes de niveau',
      statement: r`La figure montre des lignes de niveau d'une fonction **affine** $f(x, y) = ax + by + c$. La valeur de $f$ est écrite sur chacune.${svg(P.w + 34, P.h + 14, `Lignes de niveau de f : ${txt.join(' ; ')}.`, `<g transform="translate(14 9)">${body}</g>`)}**Donner les coordonnées $(a ; b)$ du gradient de $f$.**`,
      answer: rep([s * u, s * v]), placeholder: 'Ex. : (2 ; -1)',
      hint1: r`Choisis deux lignes, puis des points du quadrillage. De combien $f$ varie-t-elle quand $x$ augmente de $1$, à $y$ fixé ?`, hint2: r`Le gradient est orthogonal aux lignes de niveau et dirigé vers les grandes valeurs de $f$. Ses coordonnées vérifient aussi $a(x_B - x_A) + b(y_B - y_A) = f(B) - f(A)$.`,
      solution: (() => { const [n1, A, B] = lignes[0], [n2, C] = lignes[1]; return r`**Direction.** Sur la ligne de niveau $${c0 + s * n1}$, on lit $A${pt(...A)}$ et $B${pt(...B)}$. Un vecteur directeur est $(${B[0] - A[0]} ; ${B[1] - A[1]})$ : le gradient lui est orthogonal, donc de la forme $\lambda(${u} ; ${v})$.

**Longueur et sens.** Le point $C${pt(...C)}$ est sur la ligne de niveau $${c0 + s * n2}$. De $A$ à $C$, $f$ varie de $${s * (n2 - n1)}$, et ce doit être $\lambda\big(${par(u)} \times ${par(C[0] - A[0])} + ${par(v)} \times ${par(C[1] - A[1])}\big) = ${co(n2 - n1)}\lambda$. Donc $\lambda = ${s}$.

Le gradient est $(${s * u} ; ${s * v})$.`; })()
    });
  };

  const calChaine = () => {
    const p = rnd(-4, 5, [0]), q = rnd(-4, 5, [0]), a = rnd(1, 3), b = rnd(-3, 3, [0]), u = rnd(-2, 3), v = rnd(-2, 3, [0]), z = rnd(0, 1); if (!u) return calChaine();
    const X = a * u + b * v, Y = z ? u * v : u * u + v, Yu = z ? v : 2 * u, Yv = z ? u : 1, R = [p * a + q * Yu, p * b + q * Yv];
    return exo({
      title: 'Dérivées partielles d\'une fonction composée', skill: 'Appliquer la règle de la chaîne avec deux variables',
      statement: r`Soit $f$ une fonction de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et $g(u, v) = f\left(${lin([a, b], ['u', 'v'])},\ ${z ? 'uv' : 'u^2 + v'}\right)$. Au point $${pt(X, Y)}$, on sait que $\frac{\partial f}{\partial x} = ${p}$ et $\frac{\partial f}{\partial y} = ${q}$.

**Donner le couple $\left(\frac{\partial g}{\partial u}${pt(u, v)} ; \frac{\partial g}{\partial v}${pt(u, v)}\right)$.**`,
      answer: rep(R), placeholder: 'Ex. : (5 ; -3)',
      hint1: r`Pose $x(u, v) = ${lin([a, b], ['u', 'v'])}$ et $y(u, v) = ${z ? 'uv' : 'u^2 + v'}$. Vérifie que $(u ; v) = ${pt(u, v)}$ donne bien $(x ; y) = ${pt(X, Y)}$.`, hint2: r`$\frac{\partial g}{\partial u} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial u} + \frac{\partial f}{\partial y}\,\frac{\partial y}{\partial u}$, et de même pour $v$.`,
      solution: r`Au point $${pt(u, v)}$, on a $x = ${X}$ et $y = ${Y}$ : c'est bien le point où l'on connaît les dérivées de $f$.

• $\frac{\partial x}{\partial u} = ${a}$ et $\frac{\partial y}{\partial u} = ${z ? 'v' : '2u'} = ${Yu}$, donc $\frac{\partial g}{\partial u} = ${par(p)} \times ${a} + ${par(q)} \times ${par(Yu)} = ${R[0]}$ ;
• $\frac{\partial x}{\partial v} = ${b}$ et $\frac{\partial y}{\partial v} = ${z ? `u = ${Yv}` : '1'}$, donc $\frac{\partial g}{\partial v} = ${par(p)} \times ${par(b)} + ${par(q)} \times ${par(Yv)} = ${R[1]}$.

C'est le produit de matrices $\nabla f \cdot J$, avec $J$ la jacobienne de $(u, v) \mapsto (x, y)$.`
    });
  };

  const calParallele = () => {
    const A = rnd(1, 4), B = rnd(-3, 3), C = rnd(1, 4) * pick([1, -1]), d = rnd(-5, 6), e = rnd(-5, 6), x0 = rnd(-4, 4), y0 = rnd(-4, 4); if (4 * A * C === B * B) return calParallele();
    const l = [[A, 2, 0], [B, 1, 1], [C, 0, 2], [d, 1, 0], [e, 0, 1]], p = evalP(dx(l), x0, y0), q = evalP(dy(l), x0, y0); if (!p && !q) return calParallele();
    return exo({
      title: 'Plan tangent parallèle à un plan donné', skill: 'Traduire une condition sur le plan tangent',
      statement: r`Soit $f(x, y) = ${poly(l)}$. En un seul point $(x_0 ; y_0)$, le plan tangent à la surface $z = f(x, y)$ est parallèle au plan d'équation $z = ${lin([p, q, rnd(1, 9)], ['x', 'y', ''])}$.

**Donner $(x_0 ; y_0)$.**`,
      answer: rep([x0, y0]), placeholder: 'Ex. : (2 ; -1)',
      hint1: r`Quels nombres donnent la direction du plan tangent en $(x_0 ; y_0)$ ?`, hint2: r`Le plan tangent a pour équation $z = f(x_0, y_0) + \frac{\partial f}{\partial x}(x_0, y_0)\,(x - x_0) + \frac{\partial f}{\partial y}(x_0, y_0)\,(y - y_0)$ : compare les coefficients de $x$ et de $y$.`,
      solution: r`Les plans sont parallèles si les coefficients de $x$ et de $y$ sont égaux, c'est-à-dire si $\nabla f(x_0, y_0) = ${pt(p, q)}$ :
$$\begin{cases} ${poly(dx(l))} = ${p} \\ ${poly(dy(l))} = ${q} \end{cases}$$

Le déterminant de ce système, $${4 * A * C - B * B}$, n'est pas nul : il y a une seule solution, $(x_0 ; y_0) = ${pt(x0, y0)}$.

Un point critique est le cas particulier où le plan tangent est horizontal.`
    });
  };

  const calCubique = () => {
    const z = rnd(0, 1), a = rnd(1, 3), s = pick([1, -1]), c = rnd(-4, 5);
    if (z) {
      // f = s(x^3 + y^3 - 3axy) + c : col en 0, extremum en (a ; a) si a > 0, en (-a ; -a) pour +3axy
      const e = pick([1, -1]), m = e * a, l = [[s, 3, 0], [s, 0, 3], [-3 * s * m, 1, 1], [c, 0, 0]], min = s * m > 0;
      return cubique(l, [[0, 0, 0], [m, m, 1]], [m, m], min, r`L'équation $\frac{\partial f}{\partial x} = 0$ donne $${m === 1 ? 'y = x^2' : m === -1 ? 'y = -x^2' : `${co(m)}y = x^2`}$, et l'autre donne $${m === 1 ? 'x = y^2' : m === -1 ? 'x = -y^2' : `${co(m)}x = y^2`}$. On en déduit $x^4 = ${m ** 3 === 1 ? '' : m ** 3 === -1 ? '-' : m ** 3}x$, donc $x = 0$ ou $x = ${m}$.`);
    }
    const t = pick([1, -1]), y0 = rnd(-3, 3), l = [[s, 3, 0], [-3 * s * a * a, 1, 0], [t, 0, 2], [-2 * t * y0, 0, 1], [c, 0, 0]], ex = s * t > 0 ? a : -a;
    return cubique(l, [[a, y0], [-a, y0]], [ex, y0], t > 0, r`$\frac{\partial f}{\partial x} = 0$ donne $x^2 = ${a * a}$, c'est-à-dire $x = ${a}$ ou $x = -${a}$. $\frac{\partial f}{\partial y} = 0$ donne $y = ${y0}$.`);
  };
  const cubique = (l, pts, ext, min, resol) => {
    const A = (x, y) => evalP(dx(dx(l)), x, y), B = (x, y) => evalP(dy(dx(l)), x, y), C = (x, y) => evalP(dy(dy(l)), x, y);
    return exo({
      title: 'Deux points critiques, un seul extremum', skill: 'Classer plusieurs points critiques avec la hessienne',
      statement: r`Soit $f(x, y) = ${poly(l)}$. Cette fonction a deux points critiques, mais un seul est un extremum local.

**Donner le triplet $(x_0 ; y_0 ; v)$ : les coordonnées de cet extremum, puis la valeur de $f$ en ce point.**`,
      answer: rep([...ext, evalP(l, ...ext)]), placeholder: 'Ex. : (1 ; 0 ; -2)',
      hint1: r`Annule les deux dérivées partielles, puis résous le système : il a deux solutions.`, hint2: r`En chaque point critique, calcule $rt - s^2$ avec $r = \frac{\partial^2 f}{\partial x^2}$, $s = \frac{\partial^2 f}{\partial x\,\partial y}$ et $t = \frac{\partial^2 f}{\partial y^2}$. Un signe négatif donne un col.`,
      solution: r`**Points critiques.** $\frac{\partial f}{\partial x} = ${poly(dx(l))}$ et $\frac{\partial f}{\partial y} = ${poly(dy(l))}$. ${resol}

Les points critiques sont $${pt(pts[0][0], pts[0][1])}$ et $${pt(pts[1][0], pts[1][1])}$.

**Nature.** $r = ${poly(dx(dx(l)))}$, $s = ${poly(dy(dx(l))) || '0'}$ et $t = ${poly(dy(dy(l)))}$.
${pts.map(([x, y]) => { const D = A(x, y) * C(x, y) - B(x, y) ** 2; return r`• En $${pt(x, y)}$ : $rt - s^2 = ${D}$${D < 0 ? ' : c\'est un col' : r` et $r = ${A(x, y)}$ : c'est un ${min ? 'minimum' : 'maximum'} local`}.`; }).join('\n')}

L'extremum est en $${pt(...ext)}$ et $f${pt(...ext)} = ${evalP(l, ...ext)}$. Il est seulement **local** : $f(x, 0)$ prend des valeurs aussi grandes et aussi petites que l'on veut.`
    });
  };

  const calSingulier = () => {
    const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0]), d = rnd(1, 3), u = rnd(-2, 3, [0]), v = rnd(-2, 3, [0]), R = sim(a * u ** 3 + b * v ** 3, u * u + d * v * v), L0 = [a * u, 1], L1 = sim(b * v, d), lin1 = plus(L0, L1);
    if (R[0] * lin1[1] === lin1[0] * R[1]) return calSingulier();
    return exo({
      title: 'Dérivée selon un vecteur là où la formule échoue', skill: 'Revenir à la définition de la dérivée selon un vecteur',
      statement: r`Soit $f(x, y) = \frac{${lin([a, b], ['x^3', 'y^3'])}}{x^2 + ${co(d)}y^2}$ pour $(x, y) \neq (0, 0)$, et $f(0, 0) = 0$.

**Calculer la dérivée de $f$ en $(0, 0)$ selon le vecteur $h = ${pt(u, v)}$ (sans le diviser par sa norme).**`,
      answer: rq(R), placeholder: 'Entier ou fraction',
      hint1: r`Rien ne dit que $f$ est différentiable en $(0, 0)$ : n'utilise pas le gradient. Reviens à la limite de $\frac{f(th) - f(0)}{t}$ quand $t \to 0$.`, hint2: r`Remplace $x$ par $${co(u)}t$ et $y$ par $${co(v)}t$ : le numérateur contient $t^3$, le dénominateur $t^2$.`,
      solution: r`**Définition.** Pour $t \neq 0$, $f(th) = \frac{(${a * u ** 3 + b * v ** 3})\,t^3}{${u * u + d * v * v}t^2} = ${R[0] ? `${cf(R)}t` : '0'}$. Donc
$$\lim_{t \to 0} \frac{f(th) - f(0)}{t} = ${fq(R)}.$$

**Ce que donnerait le gradient.** Avec $h = (1 ; 0)$ puis $(0 ; 1)$, on trouve $\nabla f(0, 0) = \left(${a} ; ${ff(b, d)}\right)$. Le produit scalaire avec $h$ vaut $${fq(lin1)}$, et non $${fq(R)}$.

Les dérivées selon tous les vecteurs existent, mais elles ne dépendent pas linéairement de $h$ : $f$ n'est **pas différentiable** en $(0, 0)$.`
    });
  };

  const calPolaire = () => {
    const a = rnd(1, 7), b = rnd(1, 7), z = rnd(0, 3), Q = 'x^2 + y^2', [f, l, why] = [
      [r`\frac{e^{${co(a)}(${Q})} - 1}{${co(b)}(${Q})}`, sim(a, b), r`e^{s} - 1 \sim s`],
      [r`\frac{\ln\left(1 + ${co(a)}(${Q})\right)}{${co(b)}(${Q})}`, sim(a, b), r`\ln(1 + s) \sim s`],
      [r`\frac{1 - \cos\left(${co(a)}\sqrt{${Q}}\right)}{${co(b)}(${Q})}`, sim(a * a, 2 * b), r`1 - \cos(s) \sim \frac{s^2}{2}`],
      [r`\frac{\sin\left(${co(a)}(${Q})\right)}{${co(b)}(${Q}) + x^4}`, sim(a, b), r`\sin(s) \sim s`]
    ][z];
    return exo({
      title: 'Limite en (0, 0) par les coordonnées polaires', skill: 'Ramener une limite de deux variables à une seule',
      statement: r`**Calculer** $\displaystyle \lim_{(x, y) \to (0, 0)} ${f}$.`,
      answer: rq(l), placeholder: 'Entier ou fraction',
      hint1: r`Pose $r = \sqrt{x^2 + y^2}$. L'expression dépend-elle encore de $\theta$ ?`, hint2: r`Utilise un équivalent quand $s \to 0$ : $${why}$.`,
      solution: z === 3 ? r`En polaires, $x^4 = r^4\cos^4(\theta)$, donc l'expression vaut
$$\frac{\sin(${co(a)}r^2)}{r^2\left(${b} + r^2\cos^4(\theta)\right)}.$$

Le numérateur est équivalent à $${co(a)}r^2$. Dans le dénominateur, $0 \le r^2\cos^4(\theta) \le r^2$ tend vers $0$ **uniformément** en $\theta$. La limite est donc $${fq(l)}$.` : r`Avec $r = \sqrt{x^2 + y^2}$, l'expression ne dépend que de $r$ : on étudie $${f.split(r`\sqrt{${Q}}`).join('r').split(`(${Q})`).join('r^2')}$ quand $r \to 0$.

On utilise $${why}$ avec $s = ${z === 2 ? `${co(a)}r` : `${co(a)}r^2`}$ : l'expression est équivalente à ${z === 2 ? r`$\frac{${a * a === 1 ? '' : a * a}r^2}{2 \times ${co(b)}r^2}$`.replace(r`2 \times r^2`, '2r^2') : r`$\frac{${co(a)}r^2}{${co(b)}r^2}$`}, donc la limite est $${fq(l)}$.

Le résultat est valable quelle que soit la façon de s'approcher de $(0, 0)$, puisque $\theta$ n'intervient pas.`
    });
  };

  const calErreur = () => erreur('fonctions de deux variables', 'Contrôler une étude de limite, de différentiabilité ou d\'extremum', [
    () => { const a = rnd(1, 6), b = rnd(1, 6), A = r`${co(a)}x^2 + ${co(b)}y^3`; return { i: r`Un étudiant étudie les extremums de $f(x, y) = ${A}$.`, k: 4, l: [
      r`On a $\frac{\partial f}{\partial x} = ${2 * a}x$ et $\frac{\partial f}{\partial y} = ${3 * b}y^2$.`, r`Le seul point critique est $(0, 0)$.`, r`En ce point, $r = ${2 * a}$, $s = 0$ et $t = 0$, donc $rt - s^2 = 0$.`, r`Comme $r > 0$ et que $rt - s^2$ n'est pas négatif, $(0, 0)$ est un minimum local.`, r`Donc $f(x, y) \ge 0$ près de $(0, 0)$.`],
    p: r`Quand $rt - s^2 = 0$, les dérivées secondes **ne permettent pas de conclure** : il faut étudier directement le signe de $f(x, y) - f(0, 0)$.`, c: r`$f(0, y) = ${co(b)}y^3$ change de signe en $0$, et $f(0, 0) = 0$ : $(0, 0)$ n'est ni un minimum ni un maximum. $f$ n'a aucun extremum local.` }; },
    () => { const k = rnd(1, 5); return { i: r`Un étudiant étudie la limite en $(0, 0)$ de $f(x, y) = \frac{${co(k)}x^2y}{x^4 + y^2}$.`, k: 3, l: [
      r`Sur la droite $y = mx$ avec $m \neq 0$, $f(x, mx) = \frac{${co(k)}mx}{x^2 + m^2}$, qui tend vers $0$.`, r`Sur les deux axes, $f$ est nulle : sa limite est encore $0$.`, r`La limite est $0$ sur toutes les droites, donc $f(x, y) \to 0$ quand $(x, y) \to (0, 0)$.`, r`On peut donc prolonger $f$ par continuité en posant $f(0, 0) = 0$.`],
    p: r`Il faudrait la même limite sur **tous** les chemins, pas seulement sur les droites.`, c: r`Sur la parabole $y = x^2$, $f(x, x^2) = ${ff(k, 2)}$ : $f$ n'a pas de limite en $(0, 0)$.` }; },
    () => { const a = rnd(1, 4), b = 2 * a + rnd(1, 3); return { i: r`Un étudiant étudie le point critique $(0, 0)$ de $f(x, y) = ${co(a)}x^2 + ${b}xy + ${co(a)}y^2$.`, k: 3, l: [
      r`Les dérivées secondes sont $r = ${2 * a}$, $s = ${b}$ et $t = ${2 * a}$.`, r`On a $rt - s^2 = ${4 * a * a - b * b}$.`, r`Comme $r > 0$ et $t > 0$, $(0, 0)$ est un minimum local.`, r`Donc $f(x, y) \ge 0$ près de $(0, 0)$.`],
    p: r`C'est le signe de $rt - s^2$ qui décide d'abord. Il est négatif : c'est un col.`, c: r`$(0, 0)$ est un col. En effet, $f(x, x) = ${2 * a + b}x^2 > 0$, mais $f(x, -x) = ${co(2 * a - b)}x^2 < 0$ pour $x \neq 0$.` }; },
    () => { const k = rnd(1, 5); return { i: r`Soit $f(x, y) = \frac{${co(k)}xy}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Un étudiant étudie $f$ en $(0, 0)$.`, k: 2, l: [
      r`$f$ est nulle sur les deux axes, donc $\frac{\partial f}{\partial x}(0, 0) = \frac{\partial f}{\partial y}(0, 0) = 0$.`, r`Les dérivées partielles existent en $(0, 0)$, donc $f$ est différentiable en ce point.`, r`En particulier, $f$ est continue en $(0, 0)$.`],
    p: r`L'existence des dérivées partielles ne suffit pas : il faudrait par exemple qu'elles soient continues près du point.`, c: r`$f(x, x) = ${ff(k, 2)}$ ne tend pas vers $f(0, 0) = 0$ : $f$ n'est pas continue en $(0, 0)$, donc pas différentiable.` }; },
    () => { const R = rnd(1, 5); return { i: r`Un étudiant cherche le maximum de $f(x, y) = x^2 + 2y^2$ sur le disque fermé $K : x^2 + y^2 \le ${R * R}$.`, k: 3, l: [
      r`$f$ est continue et $K$ est fermé et borné : le maximum existe.`, r`Le seul point critique de $f$ à l'intérieur est $(0, 0)$.`, r`Le maximum est donc atteint en $(0, 0)$ et vaut $0$.`, r`On a donc $f(x, y) \le 0$ sur tout le disque.`],
    p: r`Un maximum sur un compact peut être atteint sur le **bord**, où le gradient n'est pas forcément nul. Ici, $(0, 0)$ est le minimum.`, c: r`Sur le bord, $x^2 = ${R * R} - y^2$, donc $f = ${R * R} + y^2$, maximal pour $y^2 = ${R * R}$. Le maximum vaut $${2 * R * R}$, atteint en $(0, ${R})$ et $(0, -${R})$.` }; },
    () => { const a = rnd(2, 5), b = rnd(2, 5); return { i: r`Soit $f(x, y) = x^{${a}}y$ et $g(t) = f(t, t^{${b}})$. Un étudiant calcule $g'(1)$.`, k: 2, l: [
      r`On a $\frac{\partial f}{\partial x} = ${a}${pui('x', a - 1)}y$ et $\frac{\partial f}{\partial y} = x^{${a}}$.`, r`D'après la règle de la chaîne, $g'(t) = \frac{\partial f}{\partial x}(t, t^{${b}}) + \frac{\partial f}{\partial y}(t, t^{${b}})$.`, r`Donc $g'(1) = ${a} + 1 = ${a + 1}$.`],
    p: r`Il manque les dérivées des fonctions intérieures : le second terme doit être multiplié par $\frac{d}{dt}(t^{${b}}) = ${b}${pui('t', b - 1)}$.`, c: r`$g'(1) = ${a} \times 1 + 1 \times ${b} = ${a + b}$. Contrôle : $g(t) = t^{${a + b}}$.` }; }
  ], 'Pour chaque « donc », quel théorème est utilisé ? Ses hypothèses sont-elles toutes là ?', 'Pour une limite, teste un chemin qui n\'est pas une droite. Pour un extremum, pense au signe de $rt - s^2$ et au bord du domaine.');

  const calManque = () => manque([
    { s: r`$f : \mathbb{R}^2 \to \mathbb{R}$ admet des dérivées partielles en tout point.`, c: r`$f$ est différentiable en tout point.`, h: [r`Les dérivées partielles sont continues sur $\mathbb{R}^2$.`, r`$f$ est continue sur $\mathbb{R}^2$.`, r`$f$ admet en tout point une dérivée selon tout vecteur.`, r`$f$ est bornée.`],
      f: [
        r`$f(x, y) = \frac{x^3}{x^2 + y^2}$, prolongée par $0$, est continue et a des dérivées partielles, mais n'est pas différentiable en $(0, 0)$.`,
        r`Ces dérivées doivent aussi dépendre linéairement du vecteur : pour $\frac{x^3}{x^2 + y^2}$ en $(0, 0)$, la dérivée selon $(u ; v)$ est $\frac{u^3}{u^2 + v^2}$.`,
        r`$f(x, y) = \frac{xy}{x^2 + y^2}$, prolongée par $0$, est bornée et a des dérivées partielles, mais elle n'est même pas continue en $(0, 0)$.`
      ],
      p: r`C'est le théorème « $\mathcal{C}^1$ implique différentiable ».

Contre-exemple pour les autres : $f(x, y) = \frac{x^3}{(x^2 + y^2)(1 + x^2)}$, avec $f(0, 0) = 0$. Elle est continue, bornée, et sa dérivée en $(0, 0)$ selon $(u ; v)$ vaut $\frac{u^3}{u^2 + v^2}$. Cette expression n'est pas linéaire en $(u ; v)$ : $f$ n'est pas différentiable en $(0, 0)$.` },
    { s: r`$f$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}^2$ et $(0, 0)$ est un point critique. On note $r$, $s$ et $t$ ses dérivées secondes en ce point.`, c: r`$f$ a un minimum local strict en $(0, 0)$.`, h: [r`$rt - s^2 > 0$ et $r > 0$.`, r`$r > 0$ et $t > 0$.`, r`$rt - s^2 \ge 0$ et $r > 0$.`, r`$rt - s^2 > 0$.`],
      f: [
        r`$x^2 + 3xy + y^2$ a $r > 0$ et $t > 0$, mais elle est négative en $(1, -1)$ : le terme croisé compte.`,
        r`Le cas $rt - s^2 = 0$ ne permet pas de conclure : pour $x^2 - y^4$, $r > 0$ et $(0, 0)$ est un col.`,
        r`Cela assure un extremum, mais pas lequel : pour $-x^2 - y^2$, $rt - s^2 > 0$ et c'est un maximum.`
      ],
      p: r`Ces deux conditions disent ensemble que la hessienne est définie positive.

Contre-exemples : $x^2 + 3xy + y^2$ a $r > 0$ et $t > 0$, mais c'est un col ; $x^2 - y^4$ vérifie $rt - s^2 = 0$ et $r > 0$, et c'est un col ; $-x^2 - y^2$ a $rt - s^2 > 0$, et c'est un maximum.` },
    { s: r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et sa restriction à un ensemble $K$ a un maximum en $a$.`, c: r`$\nabla f(a) = 0$.`, h: [r`$a$ est un point intérieur à $K$.`, r`$K$ est fermé et borné.`, r`$K$ est convexe.`, r`Ce maximum est strict.`],
      f: [
        r`Le disque unité est fermé et borné, et $f(x, y) = x$ y a son maximum en $(1, 0)$, mais $\nabla f = (1 ; 0)$.`,
        r`Le disque unité est convexe, et $f(x, y) = x$ y a son maximum en $(1, 0)$, sur le bord, mais $\nabla f = (1 ; 0)$.`,
        r`Sur le disque unité, le maximum de $f(x, y) = x$ est strict, en $(1, 0)$, mais $\nabla f = (1 ; 0)$. Où se trouve ce point ?`
      ],
      p: r`À l'intérieur, on peut bouger dans toutes les directions : les dérivées partielles doivent s'annuler.

Contre-exemple pour les autres : $f(x, y) = x$ sur le disque unité fermé. Le maximum est strict, en $(1, 0)$, mais $\nabla f = (1 ; 0)$.` },
    { s: r`$f$ est continue sur une partie $K$ non vide de $\mathbb{R}^2$.`, c: r`$f$ atteint un maximum sur $K$.`, h: [r`$K$ est fermée et bornée.`, r`$K$ est fermée.`, r`$K$ est bornée.`, r`$f$ est bornée sur $K$.`],
      f: [
        r`$\mathbb{R}^2$ est fermé, et $f(x, y) = x$ n'y a pas de maximum. Que manque-t-il à $K$ ?`,
        r`La boule unité ouverte est bornée, et $f(x, y) = x$ s'y approche de $1$ sans l'atteindre. Que manque-t-il à $K$ ?`,
        r`Une fonction bornée a une borne supérieure, mais elle peut ne pas l'atteindre : prends $f(x, y) = x$ sur la boule unité ouverte.`
      ],
      p: r`C'est le théorème des bornes atteintes sur un compact.

Contre-exemples : $f(x, y) = x$ sur $\mathbb{R}^2$ (fermé) ; $f(x, y) = x$ sur la boule unité ouverte (bornée), où $f$ est bornée elle aussi, mais ne prend pas la valeur $1$.` },
    { s: r`$f$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ non vide et $\nabla f = 0$ en tout point de $U$.`, c: r`$f$ est constante sur $U$.`, h: [r`Deux points quelconques de $U$ sont joints par une ligne brisée contenue dans $U$.`, r`$U$ est borné.`, r`$f$ est de classe $\mathcal{C}^2$.`, r`$f$ est bornée.`],
      f: [
        r`La réunion de deux disques ouverts disjoints est bornée, et $f$ peut valoir $0$ sur l'un et $1$ sur l'autre.`,
        r`Une fonction qui vaut $0$ sur un disque ouvert et $1$ sur un autre, disjoint, est de classe $\mathcal{C}^2$ sur leur réunion.`,
        r`Une fonction qui vaut $0$ sur un disque ouvert et $1$ sur un autre, disjoint, est bornée, de gradient nul, et n'est pas constante.`
      ],
      p: r`Le long d'un segment contenu dans $U$, la dérivée de $f$ est nulle : $f$ y est constante. De segment en segment, elle est constante sur $U$ : c'est ce que permet un ouvert connexe.

Contre-exemple pour les autres : $U$ est la réunion de deux disques ouverts disjoints, $f$ vaut $0$ sur l'un et $1$ sur l'autre.` }
  ], 'Quel théorème donne cette conclusion ? Une des propositions est exactement son hypothèse.', r`Cherche des contre-exemples simples : $f(x, y) = x$ sur un disque, $x^2 - y^4$ en $(0, 0)$, ou une fonction définie sur deux morceaux séparés.`);

  const calJuger = () => juger({
    titre: 'Calcul différentiel : juger des affirmations', competence: 'Distinguer continuité, dérivées partielles et différentiabilité',
    sujet: r`$f$ est une fonction de $\mathbb{R}^2$ dans $\mathbb{R}$.`,
    vrai: [
      propo(r`Si $f$ est différentiable en $a$, alors $f$ est continue en $a$.`, true, r`$f(a + h) = f(a) + df_a(h) + o(\|h\|)$, qui tend vers $f(a)$.`),
      propo(r`Si $f$ est de classe $\mathcal{C}^1$, alors $f$ est différentiable en tout point.`, true, r`C'est le théorème de base du chapitre.`),
      propo(r`Si $f$ est de classe $\mathcal{C}^1$, en un point où $\nabla f \neq 0$, le gradient est orthogonal à la ligne de niveau.`, true, r`On dérive $f(\gamma(t)) = c$ le long de la ligne : $\langle \nabla f, \gamma' \rangle = 0$.`),
      propo(r`Si $f$ est différentiable et a un minimum local en $a$, alors $\nabla f(a) = 0$.`, true, r`$\mathbb{R}^2$ est ouvert : les deux fonctions partielles ont un minimum local en $a$.`),
      propo(r`Si $f$ est de classe $\mathcal{C}^2$, sa matrice hessienne est symétrique.`, true, r`C'est le théorème de Schwarz.`),
      propo(r`Si $f$ est linéaire, alors $df_a = f$ en tout point $a$.`, true, r`$f(a + h) = f(a) + f(h)$, sans aucun reste.`)
    ],
    faux: [
      propo(r`Si les deux dérivées partielles existent en $a$, alors $f$ est continue en $a$.`, false, r`Contre-exemple : $\frac{xy}{x^2 + y^2}$, avec la valeur $0$ en $(0, 0)$.`),
      propo(r`Si $f$ est continue et a des dérivées partielles en $a$, alors $f$ est différentiable en $a$.`, false, r`Contre-exemple : $\frac{x^3}{x^2 + y^2}$, avec la valeur $0$ en $(0, 0)$.`),
      propo(r`Si $\nabla f(a) = 0$, alors $f$ a un extremum local en $a$.`, false, r`Contre-exemple : $x^2 - y^2$ en $(0, 0)$.`),
      propo(r`Si $f$ tend vers $0$ le long de toute droite passant par $(0, 0)$, alors $f$ tend vers $0$ en $(0, 0)$.`, false, r`Contre-exemple : $\frac{x^2y}{x^4 + y^2}$, qui vaut $\frac{1}{2}$ sur la parabole $y = x^2$.`),
      propo(r`Si $rt - s^2 = 0$ en un point critique, alors ce point est un col.`, false, r`On ne peut pas conclure : $x^4 + y^4$ a un minimum en $(0, 0)$, et $x^2 - y^4$ y a un col.`),
      propo(r`Le gradient indique la direction dans laquelle $f$ diminue le plus vite.`, false, r`C'est la direction de plus forte **augmentation**. La plus forte diminution est dans la direction $-\nabla f$.`)
    ],
    indice: r`Range les notions par force : $\mathcal{C}^1$, puis différentiable, puis continue. Avoir des dérivées partielles est bien plus faible.`, indice2: r`Contre-exemples utiles en $(0, 0)$ : $\frac{xy}{x^2 + y^2}$, $\frac{x^3}{x^2 + y^2}$, $x^2 - y^2$ et $x^4 + y^4$.`
  });

  const calOrdre = () => pick([
    () => preuve('le gradient est orthogonal aux lignes de niveau', r`$f$ est de classe $\mathcal{C}^1$ et $\gamma$ est un arc dérivable tracé sur la ligne de niveau $f = c$, avec $\gamma(0) = a$. On veut démontrer que $\nabla f(a) \perp \gamma'(0)$.`, [
      r`L'arc est tracé sur la ligne de niveau : $f(\gamma(t)) = c$ pour tout $t$.`, r`On dérive cette égalité : la dérivée du membre de droite est nulle.`, r`Pour le membre de gauche, la règle de la chaîne donne $\langle \nabla f(\gamma(t)), \gamma'(t) \rangle$, qui est donc nul pour tout $t$.`, r`On prend $t = 0$ dans cette dernière égalité : $\langle \nabla f(a), \gamma'(0) \rangle = 0$.`
    ], r`C'est pourquoi la tangente à une ligne de niveau a pour vecteur normal le gradient.`),
    () => preuve('un extremum est un point critique', r`$f$ est différentiable sur un ouvert $U$ et a un minimum local en $a \in U$. On veut démontrer que $\nabla f(a) = 0$.`, [
      r`Soit $h \in \mathbb{R}^2$. Comme $U$ est ouvert, $a + th \in U$ pour $t$ assez proche de $0$, **positif ou négatif**.`, r`On peut donc poser $\varphi(t) = f(a + th)$ sur un intervalle ouvert autour de $0$.`,
      r`Cette fonction $\varphi$ d'une seule variable a un minimum local en $0$, point intérieur : $\varphi'(0) = 0$.`, r`Or la règle de la chaîne donne $\varphi'(0) = \langle \nabla f(a), h \rangle$ : ce produit scalaire est donc nul.`, r`C'est vrai pour tout $h$, en particulier pour $h = \nabla f(a)$ : $\|\nabla f(a)\|^2 = 0$, donc $\nabla f(a) = 0$.`
    ], r`On ramène le problème à une fonction d'une variable. L'hypothèse « $U$ ouvert » est essentielle.`),
    () => preuve('une fonction différentiable est continue', r`Soit $f$ différentiable en $a \in \mathbb{R}^2$. On veut démontrer que $f$ est continue en $a$.`, [
      r`Par définition, $f(a + h) = f(a) + df_a(h) + \|h\|\,\varepsilon(h)$, avec $\varepsilon(h) \to 0$ quand $h \to 0$.`, r`Dans cette égalité, le terme $df_a(h) = \langle \nabla f(a), h \rangle$ est majoré par $\|\nabla f(a)\|\,\|h\|$, d'après l'inégalité de Cauchy-Schwarz.`,
      r`Avec cette majoration, $|f(a + h) - f(a)| \le \|h\|\big(\|\nabla f(a)\| + |\varepsilon(h)|\big)$.`, r`Le membre de droite tend vers $0$ quand $h \to 0$, car la parenthèse reste bornée.`, r`Donc $f(a + h) \to f(a)$ : $f$ est continue en $a$.`
    ], r`La réciproque est fausse : $(x, y) \mapsto \sqrt{x^2 + y^2}$ est continue, mais pas différentiable en $(0, 0)$.`),
    () => preuve('relation d\'Euler', r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et vérifie $f(tx, ty) = t^k f(x, y)$ pour tout $t > 0$. On veut démontrer que $x\,\frac{\partial f}{\partial x} + y\,\frac{\partial f}{\partial y} = k\,f$.`, [
      r`On fixe $(x, y)$ et on considère la fonction $\varphi(t) = f(tx, ty)$, définie pour $t > 0$.`, r`D'une part, la règle de la chaîne donne $\varphi'(t) = x\,\frac{\partial f}{\partial x}(tx, ty) + y\,\frac{\partial f}{\partial y}(tx, ty)$.`,
      r`D'autre part, l'hypothèse donne $\varphi(t) = t^kf(x, y)$, donc $\varphi'(t) = kt^{k-1}f(x, y)$.`, r`On égale ces deux expressions de $\varphi'(t)$.`, r`On remplace $t$ par $1$ dans l'égalité obtenue : c'est la relation annoncée.`
    ], r`On dérive la même fonction de deux façons. Exemple : $f(x, y) = x^2 + xy$, avec $k = 2$.`)
  ])();

  const calDisque = () => {
    const [a0, b0, n] = pick([[3, 4, 5], [4, 3, 5], [2, 0, 2], [0, 3, 3], [1, 0, 1], [0, 4, 4], [6, 8, 10]]), a = a0 * pick([1, -1]), b = b0 * pick([1, -1]), R = rnd(1, 6), c = rnd(-5, 6), D = c - n * n, m = n <= R ? D : D + (n - R) ** 2, M = D + (n + R) ** 2; if (n === R) return calDisque();
    const g = `${lin([1, 1, -2 * a, -2 * b, c], ['x^2', 'y^2', 'x', 'y', ''])}`;
    return exo({
      title: 'Minimum et maximum sur un disque', skill: 'Chercher les extremums sur un compact, à l\'intérieur et sur le bord',
      statement: r`Soit $f(x, y) = ${g}$ et $K$ le disque fermé $x^2 + y^2 \le ${R * R}$.

**Donner le couple $(m ; M)$ : le minimum et le maximum de $f$ sur $K$.**`,
      answer: rep([m, M]), placeholder: 'Ex. : (-3 ; 12)',
      hint1: r`Où est le point critique de $f$ ? Est-il dans $K$ ? Il faut aussi étudier le bord $x^2 + y^2 = ${R * R}$.`, hint2: r`Mets $f$ sous la forme $(x - \alpha)^2 + (y - \beta)^2 + k$ : c'est, à une constante près, le carré de la distance au point $(\alpha ; \beta)$.`,
      solution: r`**Existence.** $f$ est continue et $K$ est fermé et borné : $m$ et $M$ existent.

**Interprétation.** $f(x, y) = ${a ? `(x ${pm(-a)})^2` : 'x^2'} + ${b ? `(y ${pm(-b)})^2` : 'y^2'}${D ? ` ${pm(D)}` : ''}$. Avec $A${pt(a, b)}$, c'est le carré de la distance de $(x ; y)$ à $A$${D ? `, ${D < 0 ? 'moins' : 'plus'} $${Math.abs(D)}$` : ''}. Le point critique est $A$, à la distance $${n}$ de l'origine.

**Minimum.** ${n < R ? r`$${n} < ${R}$ : $A$ est dans $K$, et $m = f(A) = ${D}$.` : r`$${n} > ${R}$ : $A$ n'est pas dans $K$. Le point de $K$ le plus proche est sur le bord, à la distance $${n} - ${R} = ${n - R}$ : $m = ${(n - R) ** 2}${D ? ` ${pm(D)}` : ''} = ${m}$.`}

**Maximum.** Le point de $K$ le plus éloigné de $A$ est sur le bord, à l'opposé, à la distance $${n} + ${R} = ${n + R}$ : $M = ${(n + R) ** 2}${D ? ` ${pm(D)}` : ''} = ${M}$.`
    });
  };

  const calParametre = () => {
    const q = pick([[1, 1], [2, 2], [1, 4], [4, 1], [4, 4], [9, 1], [1, 9], [2, 8], [3, 3], [4, 9]]), w = Math.sqrt(q[0] * q[1]), z = rnd(0, 1), h = rnd(-3, 3);
    const lo = h - w, hi = h + w, k = h ? `(k ${pm(-h)})` : 'k';
    return exo({
      title: 'Paramètre pour un minimum strict', skill: 'Utiliser la hessienne avec un paramètre',
      statement: r`Soit $f_k(x, y) = ${lin([q[0]], ['x^2'])} + 2${k}xy + ${lin([q[1]], ['y^2'])}${z ? ' + x^4 + y^4' : ''}$, où $k$ est un réel.

**Pour quelles valeurs de $k$ la hessienne permet-elle d'affirmer que $(0, 0)$ est un minimum local strict ?** *Donner l'intervalle.*`,
      answer: `]${lo};${hi}[`, answerType: 'intervalle', placeholder: 'Ex. : ]-2 ; 5[',
      hint1: r`Calcule $r$, $s$ et $t$ en $(0, 0)$, en fonction de $k$.`, hint2: r`On veut $rt - s^2 > 0$ et $r > 0$, avec $r = ${2 * q[0]}$, $t = ${2 * q[1]}$ et $s = 2${k}$.`,
      solution: r`$(0, 0)$ est bien un point critique. En ce point, $r = ${2 * q[0]}$, $s = 2${k}$ et $t = ${2 * q[1]}$${z ? ' (les termes de degré $4$ ont des dérivées secondes nulles en $(0, 0)$)' : ''}.

$rt - s^2 = ${4 * q[0] * q[1]} - 4${h ? `${k}^2` : 'k^2'}$ est strictement positif si et seulement si $${h ? `${k}^2` : 'k^2'} < ${w * w}$, c'est-à-dire $${lo} < k < ${hi}$. Comme $r > 0$, la hessienne est alors définie positive.

La réponse est $]${lo} ; ${hi}[$. À l'extérieur de $[${lo} ; ${hi}]$, c'est un col. ${z ? 'Aux deux bornes, la hessienne ne permet pas de conclure.' : 'Aux deux bornes, $f_k$ est, à un facteur près, le carré d\'une forme linéaire : le minimum n\'est pas strict.'}`
    });
  };

  const calTransport = () => {
    const a = rnd(1, 3), b = rnd(1, 3) * pick([1, -1]), A = rnd(1, 3), B = rnd(-4, 5), C = rnd(-4, 5), t = rnd(1, 2) * pick([1, -1]), y0 = b * t, s = rnd(-3, 4), x0 = s + a * t, v = A * s * s + B * s + C;
    return exo({
      title: 'Équation aux dérivées partielles du premier ordre', skill: 'Trouver les courbes le long desquelles une solution est constante',
      statement: r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et vérifie $${lin([a, b], [r`\frac{\partial f}{\partial x}`, r`\frac{\partial f}{\partial y}`])} = 0$. De plus, $f(x, 0) = ${lin([A, B, C], ['x^2', 'x', ''])}$ pour tout $x$.

**Calculer $f${pt(x0, y0)}$.**`,
      answer: String(v), placeholder: 'Un nombre entier',
      hint1: r`L'équation dit que la dérivée de $f$ selon le vecteur $${pt(a, b)}$ est nulle partout. Que peut-on dire de $f$ sur une droite dirigée par ce vecteur ?`, hint2: r`$f$ est constante sur chaque droite dirigée par $${pt(a, b)}$. Pars de $${pt(x0, y0)}$ et cherche où cette droite coupe l'axe des abscisses.`,
      solution: r`**Droites caractéristiques.** Soit $\varphi(t) = f(${x0} ${a > 0 ? '+' : '-'} ${co(a)}t, ${y0} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t)$. D'après la règle de la chaîne, $\varphi'(t) = ${lin([a, b], [r`\frac{\partial f}{\partial x}`, r`\frac{\partial f}{\partial y}`])} = 0$ : $\varphi$ est constante.

**Retour à l'axe.** L'ordonnée s'annule pour $t = ${-t}$ : on arrive au point $${pt(s, 0)}$. Donc
$$f${pt(x0, y0)} = f${pt(s, 0)} = ${lin([A], [''])} \times ${par(s)}^2${B ? r` ${B < 0 ? '-' : '+'} ${Math.abs(B)} \times ${par(s)}` : ''}${C ? ` ${pm(C)}` : ''} = ${v}.$$

En général, $f(x, y) = g(${lin([b, -a], ['x', 'y'])})$ : le changement de variable $u = ${lin([b, -a], ['x', 'y'])}$ donne toutes les solutions.`
    });
  };

  const calRetrouver = () => {
    const A = rnd(1, 4), C = rnd(1, 4), B = rnd(-3, 3), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]); if (4 * A * C <= B * B) return calRetrouver();
    const c = -(2 * A * p + B * q), d = -(B * p + 2 * C * q), e = rnd(-6, 9), m = e + A * p * p + B * p * q + C * q * q + c * p + d * q;
    return exo({
      title: 'Retrouver une fonction par son minimum', skill: 'Traduire un minimum en équations sur les coefficients',
      statement: r`La fonction $f(x, y) = ${lin([A, B, C], ['x^2', 'xy', 'y^2'])} + ax + by + c$ a un minimum au point $${pt(p, q)}$, et ce minimum vaut $${m}$.

**Donner le triplet $(a ; b ; c)$.**`,
      answer: rep([c, d, e]), placeholder: 'Ex. : (2 ; -4 ; 5)',
      hint1: r`Que valent les deux dérivées partielles de $f$ au point $${pt(p, q)}$ ?`, hint2: r`Elles sont nulles : tu obtiens $a$ et $b$. La valeur du minimum donne ensuite $c$.`,
      solution: r`**Dérivées partielles.** $\frac{\partial f}{\partial x} = ${lin([2 * A, B], ['x', 'y'])} + a$ et $\frac{\partial f}{\partial y} = ${lin([B, 2 * C], ['x', 'y'])} + b$. Elles s'annulent en $${pt(p, q)}$ :
• $${-c} + a = 0$, donc $a = ${c}$ ;
• $${-d} + b = 0$, donc $b = ${d}$.

**Valeur.** $f${pt(p, q)} = ${m - e} + c = ${m}$, donc $c = ${e}$.

**Contrôle.** $rt - s^2 = ${4 * A * C - B * B} > 0$ et $r = ${2 * A} > 0$ : c'est bien un minimum.`
    });
  };

  const calContrainte = () => {
    const p = rnd(1, 3), q = rnd(1, 3), a = rnd(1, 4), b = rnd(1, 4), k = rnd(1, 4), c = k * (p + q), x = sim(k * p, a), y = sim(k * q, b);
    if (p + q === 2 && a === b) return calContrainte();
    return exo({
      title: 'Produit maximal sous contrainte', skill: 'Appliquer la méthode des multiplicateurs de Lagrange',
      statement: r`Parmi les points tels que $x > 0$, $y > 0$ et $${lin([a, b], ['x', 'y'])} = ${c}$, un seul rend maximal le produit $P(x, y) = ${pui('x', p)}${pui('y', q)}$.

**Donner ses coordonnées $(x ; y)$.**`,
      answer: rep([rq(x), rq(y)]), placeholder: 'Ex. : (3/2 ; 2)',
      hint1: r`En ce point, le gradient de $P$ est colinéaire au gradient de la contrainte. (On peut aussi exprimer $y$ en fonction de $x$.)`, hint2: r`Plus simple : maximise $\ln(P) = ${lin([p, q], [r`\ln(x)`, r`\ln(y)`])}$, qui a le même point de maximum. Son gradient est $\left(\frac{${p}}{x} ; \frac{${q}}{y}\right)$.`,
      solution: r`**Existence.** Sur le segment fermé $${lin([a, b], ['x', 'y'])} = ${c}$, $x \ge 0$, $y \ge 0$, $P$ est continue : elle atteint un maximum. Il n'est pas aux extrémités, où $P = 0$.

**Lagrange.** On travaille avec $\ln(P)$, car le logarithme est croissant. Il existe $\lambda$ tel que
$$\frac{${p}}{x} = ${co(a)}\lambda \quad \text{et} \quad \frac{${q}}{y} = ${co(b)}\lambda.$$

Donc $${co(a)}x = \frac{${p}}{\lambda}$ et $${co(b)}y = \frac{${q}}{\lambda}$. La contrainte donne $\frac{${p + q}}{\lambda} = ${c}$, donc $\frac{1}{\lambda} = ${k}$.

**Point.** $${co(a)}x = ${k * p}$ et $${co(b)}y = ${k * q}$, c'est-à-dire $(x ; y) = \left(${fq(x)} ; ${fq(y)}\right)$. La somme $${c}$ est partagée dans les proportions des exposants, $${p}$ et $${q}$.`
    });
  };

  Object.assign(G, {
    'complement_L2-CAL'(tier) {
      return tire(tier, {
        1: [calApprox, calDiff, calDroite, calOuverts],
        2: [calProlonge, calNiveaux, calChaine, calParallele],
        3: [calCubique, calSingulier, calPolaire, calErreur, calManque, calJuger, calOrdre],
        4: [calDisque, calParametre, calTransport, calRetrouver, calContrainte, calOrdre]
      });
    }
  });
})();

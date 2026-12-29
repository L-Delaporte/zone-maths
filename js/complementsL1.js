/**
 * Exercices générés supplémentaires de L1 (L1-REL, L1-SUI, L1-CNT, L1-TAY, L1-INT, L1-PRF) : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l1.js, lancé par test_complements_sup.js.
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
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : bonne réponse, puis distracteurs */
  const qcm = (o, juste, faux, mess) => { const list = G.shuffle([juste, ...faux]); return Object.assign({ type: 'mcq', options: list, correctIndex: list.indexOf(juste), answer: juste }, mess && { explanations: list.map((x) => (x === juste ? '' : mess[faux.indexOf(x)])) }, o); };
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
  const vir = (x) => String(+x.toFixed(6)).replace('.', ',');

  // ===================================================================== L1-REL : nombres réels
  const plancher = (a, b) => Math.floor(a / b);

  const absREL = () => {
    const a = rnd(1, 5), b = rnd(-7, 7, [0]), c = rnd(1, 9), e = lin([[a, 'x'], [b, '']]);
    return exo({
      title: 'Intervalle décrit par une valeur absolue', skill: 'Traduire une distance par un encadrement', answerType: 'intervalle',
      statement: r`**Écrire sous la forme d'un intervalle l'ensemble des réels $x$ tels que $|${e}| \le ${c}$.**

*Donner un intervalle, avec des entiers ou des fractions.*`,
      answer: `[${ft(-c - b, a)} ; ${ft(c - b, a)}]`, placeholder: 'Ex. : [-1/2 ; 3]',
      hint1: r`$|y| \le ${c}$ signifie que la distance de $y$ à $0$ est au plus $${c}$. Écris un encadrement.`, hint2: r`Il faut $-${c} \le ${e} \le ${c}$, puis isoler $x$.`,
      solution: r`$|${e}| \le ${c} \iff -${c} \le ${e} \le ${c} \iff ${-c - b} \le ${lin([[a, 'x']])} \le ${c - b}$.

${a === 1 ? 'L\'ensemble cherché' : r`On divise par $${a} > 0$. L'ensemble cherché`} est $\left[${fr(-c - b, a)} ; ${fr(c - b, a)}\right]$. Son centre est $${fr(-b, a)}$ et ses bornes sont à la distance $${fr(c, a)}$ de ce centre.`
    });
  };

  const majorREL = () => {
    const A = rnd(1, 4), B = rnd(1, 5), p = rnd(2, 5), c = rnd(1, 9), s = pick([1, -1]), t = pick([1, -1]), [e, v, d] = pick([
      [lin([[1, 'x^2'], [s * p, 'xy'], [t * c, '']]), A * A + p * A * B + c, r`|x|^2 + ${p}|x| \times |y| + ${c} \le ${A * A} + ${p} \times ${A} \times ${B} + ${c}`],
      [lin([[p, 'x'], [s * c, 'y'], [-1, 'xy']]), p * A + c * B + A * B, r`${p}|x| + ${c === 1 ? '' : c}|y| + |x| \times |y| \le ${p} \times ${A} + ${c} \times ${B} + ${A} \times ${B}`],
      [lin([[1, 'x^3'], [s * p, 'y'], [t * c, '']]), A ** 3 + p * B + c, r`|x|^3 + ${p}|y| + ${c} \le ${A ** 3} + ${p} \times ${B} + ${c}`]
    ]);
    return exo({
      title: 'Majorer avec l\'inégalité triangulaire', skill: 'Majorer une expression en valeur absolue',
      statement: r`On sait que $|x| \le ${A}$ et $|y| \le ${B}$.

**Quel majorant de $|${e}|$ obtient-on en appliquant l'inégalité triangulaire à cette somme de trois termes, puis en majorant chaque terme ?**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`La valeur absolue d'une somme de trois termes est inférieure ou égale à la somme des trois valeurs absolues.`, hint2: r`$|ab| = |a| \times |b|$, et un signe moins disparaît dans une valeur absolue.`,
      solution: r`L'inégalité triangulaire donne $|${e}| \le ${d.replace(/\\times (\d)/g, '\\times $1')} = ${v}$.

On **ajoute** les trois majorants, même quand l'expression contient des soustractions : $|a - b| \le |a| + |b|$.`
    });
  };

  const planchersREL = () => {
    const q = [2, 3, 4, 5, 6, 7], T = [0, 1, 2].map((i) => { const d = pick(q); let n; do n = rnd(1, 40); while (n % d === 0); return [i === 1 ? -n : i ? pick([1, -1]) * n : n, d]; }), s = [1, 1, pick([1, -1])], V = T.map(([a, b]) => plancher(a, b)), v = V.reduce((x, y, i) => x + s[i] * y, 0);
    const F = ([a, b]) => r`\left\lfloor ${a < 0 ? '-' : ''}\dfrac{${Math.abs(a)}}{${b}} \right\rfloor`;
    return exo({
      title: 'Calculer avec des parties entières', skill: 'Calculer la partie entière d\'un nombre négatif',
      statement: r`**Calculer $S = ${F(T[0])} + ${F(T[1])} ${s[2] < 0 ? '-' : '+'} ${F(T[2])}$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Encadre chaque fraction par deux entiers consécutifs.', hint2: r`$\lfloor x \rfloor$ est toujours à gauche de $x$ : par exemple, $\lfloor -2{,}5 \rfloor = -3$.`,
      solution: r`${T.map((t, i) => r`• $${V[i]} \le ${t[0] < 0 ? '-' : ''}\dfrac{${Math.abs(t[0])}}{${t[1]}} < ${V[i] + 1}$, donc $${F(t)} = ${V[i]}$.`).join('\n')}

Ainsi $S = ${lin(V.map((x, i) => [s[i] * x, '']))}${V.filter(Boolean).length > 1 ? ` = ${v}` : ''}$.`
    });
  };

  const REL_BANQUE = [
    [r`Toute partie non vide et majorée de $\mathbb{R}$ a une borne supérieure.`, true, r`C'est la propriété de la borne supérieure.`],
    [r`Si $A$ a un maximum, alors $\sup A = \max A$.`, true, r`Le maximum majore $A$, et aucun nombre plus petit ne majore $A$, puisque $\max A \in A$.`],
    [r`Entre deux réels distincts, il y a toujours un irrationnel.`, true, r`Les irrationnels sont denses dans $\mathbb{R}$.`],
    [r`La somme d'un rationnel et d'un irrationnel est irrationnelle.`, true, r`Si $a$ et $a + x$ étaient rationnels, $x = (a + x) - a$ le serait aussi.`],
    [r`Pour tout réel $x$ et tout entier $k$, $\lfloor x + k \rfloor = \lfloor x \rfloor + k$.`, true, r`On ajoute $k$ dans l'encadrement $n \le x < n + 1$.`],
    [r`Pour tous réels $x$ et $y$, $\big||x| - |y|\big| \le |x - y|$.`, true, r`C'est la seconde inégalité triangulaire.`],
    [r`Si $0 \le x \le \varepsilon$ pour tout $\varepsilon > 0$, alors $x = 0$.`, true, r`Si $x > 0$, le choix $\varepsilon = \frac{x}{2}$ donnerait $x \le \frac{x}{2}$ : impossible.`],
    [r`Si $x < 3$ pour tout $x \in A$ (avec $A$ non vide), alors $\sup A < 3$.`, false, r`Pour $A = [0 ; 3[$, $\sup A = 3$. On a seulement $\sup A \le 3$.`],
    [r`La somme de deux irrationnels est irrationnelle.`, false, r`$\sqrt{2} + (-\sqrt{2}) = 0$.`],
    [r`Le produit de deux irrationnels est irrationnel.`, false, r`$\sqrt{2} \times \sqrt{2} = 2$.`],
    [r`Pour tout réel $x$, $\lfloor -x \rfloor = -\lfloor x \rfloor$.`, false, r`Pour $x = 0{,}5$ : $\lfloor -0{,}5 \rfloor = -1$, mais $-\lfloor 0{,}5 \rfloor = 0$.`],
    [r`Une partie de $\mathbb{R}$ qui n'est pas ouverte est fermée.`, false, r`$[0 ; 1[$ n'est ni ouverte ni fermée.`],
    [r`Toute partie majorée de $\mathbb{Q}$ non vide a une borne supérieure dans $\mathbb{Q}$.`, false, r`L'ensemble des rationnels positifs de carré inférieur à $2$ n'en a pas : $\sqrt{2} \notin \mathbb{Q}$.`],
    [r`Une partie dense dans $\mathbb{R}$ est égale à $\mathbb{R}$.`, false, r`$\mathbb{Q}$ est dense dans $\mathbb{R}$, mais ne contient pas $\sqrt{2}$.`],
    [r`Pour tous réels $x$ et $y$, $|x - y| \le |x| - |y|$.`, false, r`Pour $x = 0$ et $y = 1$, on obtiendrait $1 \le -1$.`]
  ];
  const jugerREL = () => juger({
    titre: 'Propriétés des réels : juger des affirmations', competence: 'Connaître les propriétés de R et leurs pièges', sujet: r`Pour chaque affirmation, on demande si elle est toujours vraie.`,
    indice: 'Cherche un contre-exemple simple avant de croire une affirmation.', indice2: r`Teste $[0 ; 1[$ pour les ensembles, $\sqrt{2}$ et $-\sqrt{2}$ pour les irrationnels, $0{,}5$ pour la partie entière.`
  }, REL_BANQUE);

  const ratREL = () => {
    const a = pick([2, 3, 5, 6, 7]), k = rnd(2, 5), m = rnd(1, 6), rac = (n) => r`\sqrt{${n}}`, c = pick([1, 4, 9]), P = [
      [r`$(${rac(a)} + ${m})(${rac(a)} - ${m})$`, true, r`Ce produit vaut $${a} - ${m * m} = ${a - m * m}$.`],
      [r`$\dfrac{${rac(a * k * k)}}{${rac(a)}}$`, true, r`Le quotient vaut $${rac(k * k)} = ${k}$.`],
      [r`$${rac(a)} \times ${rac(a * k * k)}$`, true, r`Le produit vaut $${rac(a * a * k * k)} = ${a * k}$.`],
      [r`$(${rac(a)} + ${k}) - (${rac(a)} - ${m})$`, true, r`La différence vaut $${k + m}$.`],
      [r`$${rac(c * k * k)}$`, true, r`C'est l'entier $${Math.sqrt(c) * k}$.`],
      [r`$${m} + ${rac(a)}$`, false, r`C'est la somme d'un rationnel et de l'irrationnel $${rac(a)}$.`],
      [r`$\dfrac{${k}}{${m}}\,${rac(a)}$`, false, r`C'est le produit d'un rationnel non nul et de l'irrationnel $${rac(a)}$.`],
      [r`$\dfrac{1}{${rac(a)}}$`, false, r`C'est $\dfrac{1}{${a}}\,${rac(a)}$ : un rationnel non nul multiplié par un irrationnel.`],
      [r`$(${rac(a)} + ${m})^2$`, false, r`On développe : $${a + m * m} + ${2 * m}${rac(a)}$, somme d'un rationnel et d'un irrationnel.`],
      [r`$${rac(a)} + ${rac(a * k * k)}$`, false, r`La somme vaut $${k + 1}${rac(a)}$.`]
    ];
    return juger({
      titre: 'Nombres rationnels ou irrationnels', competence: 'Reconnaître un rationnel', sujet: r`On rappelle que $\sqrt{${a}}$ est irrationnel. Une proposition est juste si le nombre écrit est **rationnel**.`,
      indice: 'Simplifie chaque nombre autant que possible.', indice2: r`Un rationnel non nul multiplié par un irrationnel donne un irrationnel. La somme d'un rationnel et d'un irrationnel est irrationnelle.`
    }, P);
  };

  const denseREL = () => {
    const m = pick([10, 100, 20, 50]), A = rnd(1, 9 * m), d = rnd(1, 3), g = [A / m, (A + d) / m], q = Math.floor(m / d) + 1, p = Math.floor(q * A / m + 1e-9) + 1;
    return exo({
      title: 'Construire un rationnel entre deux réels', skill: 'Appliquer la preuve de la densité de Q',
      statement: r`On cherche un rationnel strictement compris entre $a = ${nb(g[0])}$ et $b = ${nb(g[1])}$, en suivant la preuve du cours :
• $q$ est le plus petit entier naturel tel que $q(b - a) > 1$ ;
• $p = \lfloor qa \rfloor + 1$.

**Donner le couple $(p, q)$.**

*Écrire $(p ; q)$.*`,
      answer: `(${p} ; ${q})`, placeholder: '(p ; q)',
      hint1: r`Calcule $b - a$, puis $\dfrac{1}{b - a}$.`, hint2: r`L'inégalité $q(b - a) > 1$ est stricte. Calcule ensuite $qa$ et prends l'entier qui suit sa partie entière.`,
      solution: r`$b - a = ${nb(d / m)}$ et $\dfrac{1}{b - a} = ${fr(m, d)}$. Le plus petit entier strictement supérieur est $q = ${q}$.

$qa = ${q} \times ${nb(g[0])} = ${nb(q * A / m)}$, donc $\lfloor qa \rfloor = ${p - 1}$ et $p = ${p}$.

**Contrôle.** $\dfrac{${p}}{${q}} \approx ${nb(+(p / q).toFixed(5))}$ est bien entre $${nb(g[0])}$ et $${nb(g[1])}$.`
    });
  };

  const topoREL = () => {
    const x = [-5 + rnd(0, 1)]; for (let i = 0; i < 5; i++) x.push(x[i] + rnd(1, 2)); // bornes croissantes
    const [a, b, c, d, e] = x, fa = rnd(0, 1), fb = rnd(0, 1), colle = rnd(0, 1), I2 = colle ? [b, c] : [c, d], fc = colle ? 0 : rnd(0, 1), fd = rnd(0, 1), iso = colle ? d : e, trou = colle && !fb; // si les deux intervalles se touchent en b
    const inter = [[a, b, fa, fb], [I2[0], I2[1], fc, fd]], front = new Set([a, I2[1], iso]); if (!colle) { front.add(b); front.add(c); } else if (!fb) front.add(b);
    const X = (v) => 20 + (v + 5) * 36, txt = inter.map(([u, w, f, g]) => `intervalle de ${u} (${f ? 'inclus' : 'exclu'}) à ${w} (${g ? 'inclus' : 'exclu'})`).join(' ; ');
    let s = `<line x1="8" y1="40" x2="430" y2="40" stroke="${GRIS}" stroke-width="1.4"/>`;
    for (let v = -5; v <= 6; v++) s += `<line x1="${X(v)}" y1="35" x2="${X(v)}" y2="45" stroke="${GRIS}" stroke-width="1"/><text x="${X(v)}" y="64" font-size="12" text-anchor="middle" fill="${NOIR}">${String(v).replace('-', '−')}</text>`;
    s += inter.map(([u, w]) => `<line x1="${X(u)}" y1="40" x2="${X(w)}" y2="40" stroke="${BLEU}" stroke-width="5"/>`).join('');
    const pt = (v, plein) => `<circle cx="${X(v)}" cy="40" r="5" fill="${plein ? BLEU : 'var(--bg-card, #ffffff)'}" stroke="${BLEU}" stroke-width="2"/>`;
    s += pt(a, fa) + pt(I2[1], fd) + pt(iso, 1) + (colle ? (trou ? pt(b, 0) : '') : pt(b, fb) + pt(c, fc));
    const fig = `<svg class="geo-svg-figure" viewBox="0 0 440 76" width="440" height="76" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Partie A sur une droite graduée : ${txt} ; point isolé ${iso} inclus." xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
    const [quoi, rep, sol] = pick([
      ['frontière', front.size, r`Un point est dans la frontière si tout intervalle centré en ce point rencontre $A$ et son complémentaire. Ce sont ici les points ${[...front].sort((u, w) => u - w).map((v) => `$${v}$`).join(', ')}.${colle && !trou ? ` Le point $${b}$ n'y est pas : il est intérieur à $A$, car les deux morceaux se rejoignent.` : ''}`],
      ['adhérence', null, ''], ['intérieur', null, '']
    ]);
    const bords = [[a, fa, 1], [I2[1], fd, 1], [iso, 1, 1]].concat(colle ? [[b, fb, 1]] : [[b, fb, 1], [c, fc, 1]]);
    const nAdh = bords.filter(([, f]) => !f).length, nInt = bords.filter(([v, f]) => f && front.has(v)).length;
    const n = quoi === 'frontière' ? rep : quoi === 'adhérence' ? nAdh : nInt;
    const Q = { frontière: r`Combien de points la frontière de $A$ contient-elle ?`, adhérence: r`Combien de points faut-il ajouter à $A$ pour obtenir son adhérence $\overline{A}$ ?`, intérieur: r`Combien de points faut-il retirer à $A$ pour obtenir son intérieur $\mathring{A}$ ?` }[quoi];
    const S = quoi === 'frontière' ? sol : quoi === 'adhérence' ? r`On ajoute les points qui sont limites d'une suite de $A$ sans être dans $A$ : ce sont les ronds vides${nAdh ? `, ici ${bords.filter(([, f]) => !f).map(([v]) => v).sort((u, w) => u - w).map((v) => `$${v}$`).join(', ')}` : ', et il n\'y en a aucun : $A$ est déjà fermée'}. Le point isolé $${iso}$ est déjà dans $A$.` : r`On retire les points de $A$ qui n'ont pas de place autour d'eux dans $A$ : les bornes incluses et le point isolé, ici ${bords.filter(([v, f]) => f && front.has(v)).map(([v]) => v).sort((u, w) => u - w).map((v) => `$${v}$`).join(', ')}.${colle && !trou ? ` Le point $${b}$ reste : les deux morceaux se rejoignent autour de lui.` : ''}`;
    return exo({
      title: 'Adhérence, intérieur et frontière sur une droite', skill: 'Lire la topologie d\'une partie de R sur un dessin',
      statement: `La partie $A$ de $\\mathbb{R}$ est dessinée en bleu. Un point plein est dans $A$, un rond vide n'y est pas.\n\n${fig}\n\n**${Q}**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: { frontière: r`La frontière est $\overline{A}$ privée de $\mathring{A}$.`, adhérence: r`Quels points hors de $A$ peut-on approcher autant qu'on veut par des points de $A$ ?`, intérieur: r`Autour de quels points de $A$ n'y a-t-il aucun petit intervalle contenu dans $A$ ?` }[quoi], hint2: r`Regarde un par un les points marqués, y compris le point isolé.`,
      solution: r`${S}

Il y en a $${n}$.`
    });
  };

  const eqplancherREL = () => {
    const a = pick([2, 3, 4, 5, -2, -3]), b = rnd(-6, 6), k = rnd(-5, 6), lo = [k - b, a], hi = [k + 1 - b, a], e = lin([[a, 'x'], [b, '']]), G1 = a > 0;
    return exo({
      title: 'Équation avec une partie entière', skill: 'Résoudre une équation avec une partie entière', answerType: 'intervalle',
      statement: r`**Quel est l'ensemble des réels $x$ tels que $\lfloor ${e} \rfloor = ${k}$ ?**

*Donner un intervalle, avec des entiers ou des fractions. Attention au sens des crochets.*`,
      answer: G1 ? `[${ft(...lo)} ; ${ft(...hi)}[` : `]${ft(...hi)} ; ${ft(...lo)}]`, placeholder: 'Ex. : [-1/2 ; 0[',
      hint1: r`Traduis $\lfloor y \rfloor = ${k}$ par un encadrement de $y$.`, hint2: r`$${k} \le ${e} < ${k + 1}$.${G1 ? '' : ' En divisant par un nombre négatif, on change le sens des inégalités : quelle borne reste incluse ?'}`,
      solution: r`$\lfloor ${e} \rfloor = ${k} \iff ${k} \le ${e} < ${k + 1} \iff ${k - b} \le ${lin([[a, 'x']])} < ${k + 1 - b}$.

On divise par $${a}$${G1 ? '' : ', ce qui change le sens des inégalités'}. L'ensemble des solutions est $${G1 ? r`\left[${fr(...lo)} ; ${fr(...hi)}\right[` : r`\left]${fr(...hi)} ; ${fr(...lo)}\right]`}$.`
    });
  };

  const erreurREL = () => {
    const a = rnd(2, 9), b = rnd(2, 5);
    return fautive(Object.assign({ titre: 'Trouver l\'erreur : nombres réels', competence: 'Repérer un raisonnement faux sur les réels', amorce: true }, pick([
      () => (([n, k]) => ({
        intro: r`Soit $B = \{x \in \mathbb{Q} \mid x^2 \le ${n}\}$.`, lignes: [r`$0 \in B$, donc $B$ n'est pas vide.`, r`Si $x > ${k}$, alors $x^2 > ${k * k} > ${n}$ : donc $${k}$ majore $B$.`, r`$B$ est une partie non vide et majorée de $\mathbb{R}$ : elle a une borne supérieure $s$ dans $\mathbb{R}$.`, r`Tous les éléments de $B$ sont rationnels, donc $s$ est un rationnel.`, r`On vérifie que $s^2 = ${n}$. Donc $\sqrt{${n}}$ est rationnel.`], fausse: 4,
        indice: r`Quelle est la valeur de $s$ ?`, indice2: r`Une borne supérieure appartient-elle toujours à l'ensemble ?`, pourquoi: r`La borne supérieure de $B$ n'est pas forcément dans $B$, ni même dans $\mathbb{Q}$ : ici, $s = \sqrt{${n}}$ est irrationnel.`, correction: r`La propriété de la borne supérieure est vraie dans $\mathbb{R}$, pas dans $\mathbb{Q}$. $B$ est majorée, mais n'a pas de borne supérieure rationnelle.`
      }))(pick([[2, 2], [3, 2], [5, 3], [6, 3], [7, 3], [8, 3], [10, 4], [11, 4], [13, 4], [15, 4]])),
      () => ({
        intro: r`On veut résoudre dans $\mathbb{R}$ l'inéquation $x^2 < ${a * a}$.`, lignes: [r`La racine carrée est strictement croissante sur $[0 ; +\infty[$, donc $x^2 < ${a * a}$ équivaut à $\sqrt{x^2} < ${a}$.`, r`Or $\sqrt{x^2} = x$, donc l'inéquation équivaut à $x < ${a}$.`, r`L'ensemble des solutions est $]-\infty ; ${a}[$.`], fausse: 2,
        indice: r`Teste l'ensemble trouvé avec $x = -${10 * a}$.`, indice2: r`Que vaut $\sqrt{(-3)^2}$ ?`, pourquoi: r`$\sqrt{x^2} = |x|$. L'égalité $\sqrt{x^2} = x$ est fausse dès que $x < 0$.`, correction: r`$x^2 < ${a * a} \iff |x| < ${a} \iff -${a} < x < ${a}$. L'ensemble des solutions est $]-${a} ; ${a}[$.`
      }),
      () => ({
        intro: r`On veut démontrer que $\sqrt{${b * b}}$ est irrationnel en imitant la preuve pour $\sqrt{2}$. On note $n = ${b * b}$ et on suppose $\sqrt{n} = \dfrac{p}{q}$, avec une fraction irréductible.`, lignes: [r`$p^2 = nq^2$, donc $n$ divise $p^2$.`, r`Puisque $n$ divise $p^2$, $n$ divise $p$.`, r`On écrit $p = nm$. Alors $nm^2 = q^2$, donc $n$ divise $q^2$, puis $q$ : la fraction n'est pas irréductible.`], fausse: 2,
        indice: r`$\sqrt{${b * b}} = ${b}$ : la conclusion est fausse. Teste chaque ligne avec $p = ${b}$ et $q = 1$.`, indice2: r`« Si $n$ divise $p^2$, alors $n$ divise $p$ » est vrai pour $n$ premier. Et ici ?`, pourquoi: r`$${b * b}$ divise $${b}^2$, mais ne divise pas $${b}$. Ce lemme demande que $n$ soit premier (ou sans facteur carré).`, correction: r`$\sqrt{${b * b}} = ${b}$ est un entier. La preuve ne marche que si aucun carré plus grand que $1$ ne divise $n$.`
      }),
      () => ({
        intro: r`Soit $A = \left\{${a} - \dfrac{1}{n} \mid n \in \mathbb{N}^*\right\}$.`, lignes: [r`Pour tout $n \in \mathbb{N}^*$, $${a} - \dfrac{1}{n} < ${a}$.`, r`Donc $${a}$ majore $A$.`, r`Comme l'inégalité est stricte, $\sup A < ${a}$.`, r`On peut donc trouver un majorant de $A$ strictement plus petit que $${a}$.`], fausse: 3,
        indice: r`Calcule quelques éléments de $A$, par exemple pour $n = 1000$.`, indice2: r`Un nombre plus petit que $${a}$ peut-il majorer $A$ ?`, pourquoi: r`Une inégalité stricte devient large quand on passe à la borne supérieure.`, correction: r`La suite $${a} - \dfrac{1}{n}$ est dans $A$ et tend vers $${a}$, qui majore $A$. Donc $\sup A = ${a}$, et $A$ n'a pas de maximum.`
      }),
      () => ({
        intro: r`Soit $x$ un réel. On veut calculer $\lfloor ${b}x \rfloor$ en fonction de $m = \lfloor x \rfloor$.`, lignes: [r`Par définition, $m \le x < m + 1$.`, r`En multipliant par $${b} > 0$ : $${b}m \le ${b}x < ${b}m + ${b}$.`, r`$${b}m$ est un entier inférieur ou égal à $${b}x$, donc $\lfloor ${b}x \rfloor = ${b}m$.`, r`En particulier, $\lfloor ${b}x \rfloor$ est toujours un multiple de $${b}$.`], fausse: 3,
        indice: r`Teste avec $x = 0{,}9$.`, indice2: r`Pour conclure, il faudrait aussi $${b}x < ${b}m + 1$.`, pourquoi: r`On a seulement $${b}x < ${b}m + ${b}$ : la partie entière peut valoir $${b}m$, …, jusqu'à $${b}m + ${b - 1}$.`, correction: r`On obtient seulement $${b}m \le \lfloor ${b}x \rfloor \le ${b}m + ${b - 1}$. Pour $x = 0{,}9$, $m = 0$ mais $\lfloor ${nb(0.9 * b)} \rfloor = ${Math.floor(0.9 * b)}$.`
      }),
      () => (({ a, b }) => ({
        intro: r`On sait que $|x| \le ${a}$ et $|y| \ge ${b}$. On veut majorer $|x - y|$.`, lignes: [r`$|x - y| \le |x| + |y|$.`, r`$|x| \le ${a}$, donc $|x - y| \le ${a} + |y|$.`, r`$|y| \ge ${b}$, donc $|x - y| \le ${a + b}$.`, r`La distance entre $x$ et $y$ ne dépasse donc jamais $${a + b}$.`], fausse: 3,
        indice: r`Essaie avec $x = 0$ et une très grande valeur de $y$.`, indice2: r`Une minoration de $|y|$ permet-elle de majorer ${a} + |y| ?`.replace(`${a} + |y|`, `$${a} + |y|$`), pourquoi: r`$|y| \ge ${b}$ est une **minoration** : elle ne donne aucun majorant de $${a} + |y|$. Pour $x = 0$ et $y = ${100}$, $|x - y| = 100$.`, correction: r`Avec ces hypothèses, on ne peut pas majorer $|x - y|$. On peut seulement le minorer : $|x - y| \ge |y| - |x| \ge ${b} - ${a} = ${b - a}$.`
      }))({ a, b: a + b }),
      () => ({
        intro: r`Soit $x$ un réel tel que $0 \le x$. On suppose que, pour tout $n \in \mathbb{N}^*$, $x \le \dfrac{${a}}{n}$.`, lignes: [r`Supposons $x > 0$.`, r`D'après la propriété d'Archimède, il existe $n \in \mathbb{N}^*$ tel que $nx > ${a}$.`, r`On divise par $n > 0$ : $x < \dfrac{${a}}{n}$.`, r`C'est une contradiction, donc $x = 0$.`], fausse: 3,
        indice: r`Relis le sens de l'inégalité obtenue à la division.`, indice2: r`Diviser par un nombre strictement positif ne change pas le sens d'une inégalité.`, pourquoi: r`$nx > ${a}$ et $n > 0$ donnent $x > \dfrac{${a}}{n}$, et non $x < \dfrac{${a}}{n}$. D'ailleurs, la ligne écrite ne contredirait rien.`, correction: r`On obtient $x > \dfrac{${a}}{n}$, ce qui contredit l'hypothèse $x \le \dfrac{${a}}{n}$. Donc $x = 0$.`
      })
    ])()));
  };

  const ordreREL = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : propriété d\'Archimède', sujet: r`On veut démontrer que, pour tout réel $x$, il existe un entier naturel $n$ tel que $n > x$.`,
      etapes: [r`Par l'absurde, on suppose qu'aucun entier naturel ne dépasse $x$ : $x$ est donc un majorant de $\mathbb{N}$.`, r`L'ensemble $\mathbb{N}$ est alors non vide et majoré : il a une borne supérieure $s$.`, r`Comme $s$ est le plus petit des majorants, $s - 1$ n'est pas un majorant : il existe $n \in \mathbb{N}$ tel que $n > s - 1$.`, r`On en déduit $n + 1 > s$, avec $n + 1 \in \mathbb{N}$.`, r`Un élément de $\mathbb{N}$ dépasse sa borne supérieure : c'est une contradiction.`],
      retenir: r`Tout repose sur la propriété de la borne supérieure, appliquée à $\mathbb{N}$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : densité des rationnels', sujet: r`Soient $a < b$ deux réels. On veut démontrer qu'il existe un rationnel strictement compris entre $a$ et $b$.`,
      etapes: [r`Comme $b - a > 0$, la propriété d'Archimède donne $q \in \mathbb{N}^*$ tel que $q(b - a) > 1$.`, r`Avec cet entier $q$, on pose $p = \lfloor qa \rfloor + 1$.`, r`Par définition de la partie entière, on a alors $qa < p \le qa + 1$.`, r`Le choix de $q$ donne $qa + 1 < qb$. On obtient donc $qa < p < qb$.`, r`On divise ce dernier encadrement par $q > 0$ : $a < \dfrac{p}{q} < b$.`],
      retenir: r`On choisit d'abord un pas $\frac{1}{q}$ plus petit que $b - a$, puis le premier multiple de ce pas après $a$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : seconde inégalité triangulaire', sujet: r`Soient $x$ et $y$ deux réels. On veut démontrer que $\big||x| - |y|\big| \le |x - y|$, à partir de $|a + b| \le |a| + |b|$.`,
      etapes: [r`On écrit $x = (x - y) + y$.`, r`On applique la première inégalité à cette somme : $|x| \le |x - y| + |y|$.`, r`On soustrait $|y|$ : $|x| - |y| \le |x - y|$.`, r`En échangeant $x$ et $y$ dans ce résultat, on obtient aussi $|y| - |x| \le |y - x| = |x - y|$.`, r`Le nombre $\big||x| - |y|\big|$ est l'un des deux nombres $|x| - |y|$ et $|y| - |x|$ : dans les deux cas, il est au plus $|x - y|$.`],
      retenir: r`L'idée est d'écrire $x = (x - y) + y$ : on ajoute et on retranche le même nombre.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : unicité de la partie entière', sujet: r`Soit $x$ un réel. On veut démontrer qu'il existe **au plus** un entier $n$ tel que $n \le x < n + 1$.`,
      etapes: [r`Soient $n$ et $m$ deux entiers tels que $n \le x < n + 1$ et $m \le x < m + 1$.`, r`On extrait de ces encadrements $n \le x$ et $x < m + 1$, donc $n < m + 1$, c'est-à-dire $n - m < 1$.`, r`En échangeant les rôles de $n$ et de $m$, on obtient de même $m - n < 1$.`, r`Ces deux inégalités donnent $-1 < n - m < 1$.`, r`Or $n - m$ est un entier : le seul entier de cet intervalle est $0$, donc $n = m$.`],
      retenir: r`Pour prouver une unicité, on prend deux solutions et on montre qu'elles sont égales.`
    })
  ])();

  const groupeREL = () => {
    const d1 = rnd(2, 9), d2 = rnd(2, 9), a = red(rnd(1, 12), d1), b = red(rnd(1, 12), d2), m = a[1] * b[1] / pgcd(a[1], b[1]), A = a[0] * m / a[1], B = b[0] * m / b[1], g = pgcd(A, B);
    if (a[1] === 1 && b[1] === 1 || A === B) return groupeREL();
    return exo({
      title: 'Générateur d\'un sous-groupe de R', skill: 'Trouver le générateur d\'un sous-groupe de la forme aZ',
      statement: r`Soit $G = \left\{${fr(...a)}u + ${fr(...b)}v \mid u, v \in \mathbb{Z}\right\}$ (forme $a\mathbb{Z} + b\mathbb{Z}$). C'est un sous-groupe de $(\mathbb{R}, +)$, égal à $c\mathbb{Z}$ avec $c > 0$.

**Combien vaut $c$ ?**

*Donner un entier ou une fraction irréductible.*`.replace(/\\\{1([uv])|\+ 1([uv])/g, (s) => s.replace('1', '')),
      answer: ft(g, m), placeholder: 'Ex. : 1/6',
      hint1: r`Écris les deux nombres avec le même dénominateur.`, hint2: r`$G$ devient $\dfrac{1}{${m}}(${A}\mathbb{Z} + ${B}\mathbb{Z})$. D'après le théorème de Bézout, $${A}\mathbb{Z} + ${B}\mathbb{Z}$ est l'ensemble des multiples du PGCD.`,
      solution: r`$${fr(...a)} = \dfrac{${A}}{${m}}$ et $${fr(...b)} = \dfrac{${B}}{${m}}$. Donc $G = \dfrac{1}{${m}}(${A}\mathbb{Z} + ${B}\mathbb{Z})$.

Le PGCD de $${A}$ et $${B}$ est $${g}$. D'après le théorème de Bézout, $${g}$ s'écrit $${A}u + ${B}v$ avec $u, v \in \mathbb{Z}$, et tout élément de $${A}\mathbb{Z} + ${B}\mathbb{Z}$ est un multiple de $${g}$. Donc $${A}\mathbb{Z} + ${B}\mathbb{Z} = ${g === 1 ? '' : g}\mathbb{Z}$.

Ainsi $G = c\mathbb{Z}$ avec $c = ${fr(g, m)}$ : c'est le plus petit élément strictement positif de $G$.`
    });
  };

  const sommeREL = () => {
    const m = rnd(3, 7), s = rnd(0, 2 * m), n = m * m + s; let v = 0; for (let k = 1; k <= n; k++) v += Math.floor(Math.sqrt(k));
    const blocs = Array.from({ length: m - 1 }, (_, i) => `${i + 1} \\times ${2 * (i + 1) + 1}`).join(' + ');
    return exo({
      title: 'Somme de parties entières de racines', skill: 'Regrouper les termes d\'une somme de parties entières',
      statement: r`**Calculer $S = \displaystyle\sum_{k=1}^{${n}} \left\lfloor \sqrt{k} \right\rfloor$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Pour quels entiers $k$ a-t-on $\lfloor \sqrt{k} \rfloor = 1$ ? et $\lfloor \sqrt{k} \rfloor = 2$ ?`, hint2: r`$\lfloor \sqrt{k} \rfloor = j \iff j^2 \le k < (j + 1)^2$ : il y a $2j + 1$ entiers de ce type. Le dernier groupe peut être incomplet.`,
      solution: r`$\lfloor \sqrt{k} \rfloor = j \iff j \le \sqrt{k} < j + 1 \iff j^2 \le k \le (j + 1)^2 - 1$. Il y a donc $2j + 1$ termes égaux à $j$.

$${m}^2 = ${m * m} \le ${n} < ${(m + 1) ** 2}$ : les groupes $j = 1$ à $j = ${m - 1}$ sont complets, et le groupe $j = ${m}$ contient les entiers de $${m * m}$ à $${n}$, soit $${s + 1}$ terme${s ? 's' : ''}.

$S = ${blocs} + ${m} \times ${s + 1} = ${v}$.`
    });
  };

  const xplancherREL = () => {
    const n = rnd(2, 9), k = n * n + rnd(1, n - 1), neg = rnd(0, 1); // x⌊x⌋ = k, x > 0 : ⌊x⌋ = n
    return exo({
      title: 'Produit d\'un réel et de sa partie entière', skill: 'Résoudre une équation en raisonnant sur la partie entière',
      statement: r`On cherche le réel $x > 0$ tel que $x \times \lfloor x \rfloor = ${k}$.

**Combien vaut $x$ ?**

*Donner une fraction irréductible.*`,
      answer: ft(k, n), placeholder: 'Ex. : 7/2',
      hint1: r`Pose $n = \lfloor x \rfloor$ et encadre $x \times n$ entre deux expressions de $n$.`, hint2: r`$n \le x < n + 1$ donne $n^2 \le ${k} < n(n + 1)$. Quels entiers $n$ conviennent ?`,
      solution: r`On pose $n = \lfloor x \rfloor$. Comme $x > 0$ et $x \times n = ${k} > 0$, on a $n \ge 1$.

$n \le x < n + 1$ donne, en multipliant par $n$ : $n^2 \le ${k} < n^2 + n$. Pour $n \le ${n - 1}$, $n^2 + n \le ${n * n - n} < ${k}$ ; pour $n \ge ${n + 1}$, $n^2 \ge ${(n + 1) ** 2} > ${k}$. Donc $n = ${n}$, et $${n * n} \le ${k} < ${n * n + n}$ est bien vrai.

Alors $x = \dfrac{${k}}{${n}}$${pgcd(k, n) > 1 ? ` $= ${fr(k, n)}$` : ''}. **Contrôle.** $\left\lfloor ${fr(k, n)} \right\rfloor = ${n}$.`
    });
  };

  const parallelREL = () => {
    const p = pick([2, 3, 5, 7]), a = rnd(1, 9), b = rnd(1, 6), u = rnd(-4, 5), v = rnd(-3, 3, [0]); // (a + b√p)x + y = c + d√p, x, y rationnels
    const c = a * u + v, d = b * u;
    if (!u || !c) return parallelREL();
    const R = r`\sqrt{${p}}`, coef = (x) => (Math.abs(x) === 1 ? '' : Math.abs(x));
    return exo({
      title: 'Égalité entre rationnels et irrationnels', skill: 'Identifier les coefficients d\'un irrationnel',
      statement: r`$x$ et $y$ sont deux **rationnels** tels que $(${a} + ${coef(b)}${R})x + y = ${c} ${d < 0 ? '-' : '+'} ${coef(d)}${R}$. On rappelle que $${R}$ est irrationnel.

**Donner le couple $(x, y)$.**

*Écrire $(x ; y)$.*`,
      answer: `(${u} ; ${v})`, placeholder: '(x ; y)',
      hint1: r`Regroupe d'un côté les termes qui contiennent $${R}$.`, hint2: r`Si $\alpha + \beta${R} = 0$ avec $\alpha$ et $\beta$ rationnels, alors $\beta = 0$ : sinon $${R} = -\dfrac{\alpha}{\beta}$ serait rationnel.`,
      solution: r`On regroupe : $(${lin([[a, 'x'], [1, 'y'], [-c, '']])}) + (${lin([[b, 'x'], [-d, '']])})${R} = 0$. Les deux parenthèses sont rationnelles.

Si $${lin([[b, 'x'], [-d, '']])} \neq 0$, on pourrait isoler $${R}$, qui serait rationnel : c'est absurde. Donc $${lin([[b, 'x'], [-d, '']])} = 0$ et $x = ${u}$.

Il reste $${lin([[a, 'x'], [1, 'y'], [-c, '']])} = 0$, donc $y = ${c} - ${par(a * u)} = ${v}$.`
    });
  };

  Object.assign(G, {
    'complement_L1-REL'(tier) {
      return tire(tier, {
        1: [absREL, planchersREL, topoREL, jugerREL],
        2: [majorREL, denseREL, topoREL, ratREL, eqplancherREL, ordreREL, jugerREL],
        3: [erreurREL, eqplancherREL, ratREL, parallelREL, ordreREL, jugerREL],
        4: [groupeREL, sommeREL, xplancherREL, parallelREL, ordreREL]
      });
    }
  });

  // ===================================================================== L1-SUI : suites réelles
  const dominantSUI = () => {
    const a = rnd(2, 9), c = rnd(2, 9, [a]), q = rnd(2, 5), k = rnd(2, 4), b = rnd(1, 9), d = rnd(1, 9);
    const n1 = `n^${k}`, p = `${q}^n`, bn = lin([[b, n1]]);
    if (rnd(0, 1)) return exo({
      title: 'Limite par le terme dominant', skill: 'Utiliser les croissances comparées',
      statement: r`Soit $u_n = \dfrac{${a} \times ${p} + ${bn}}{${c} \times ${p} - ${lin([[d, 'n']])}}$.

**Quelle est la limite de $(u_n)$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, c), placeholder: 'Ex. : 3/4',
      hint1: 'Cherche le terme le plus fort au numérateur, puis au dénominateur.', hint2: r`Une suite géométrique de raison $${q} > 1$ l'emporte sur toute puissance de $n$ : mets $${p}$ en facteur en haut et en bas.`,
      solution: r`On met $${p}$ en facteur : $u_n = \dfrac{${a} + ${b === 1 ? '' : b}\frac{${n1}}{${p}}}{${c} - ${d === 1 ? '' : d}\frac{n}{${p}}}$.

Par croissances comparées, $\frac{${n1}}{${p}} \to 0$ et $\frac{n}{${p}} \to 0$. Donc $u_n \to ${fr(a, c)}$.`
    });
    const [bas, regle] = pick([['n!', r`la factorielle l'emporte sur les suites géométriques`], [`${q + 1}^n`, r`la suite géométrique de plus grande raison l'emporte`]]);
    return exo({
      title: 'Limite par le terme dominant', skill: 'Utiliser les croissances comparées',
      statement: r`Soit $u_n = ${c} + \dfrac{${a} \times ${p} + ${bn}}{${bas}}$.

**Quelle est la limite de $(u_n)$ ?**

*Donner un entier.*`,
      answer: String(c), placeholder: 'Un entier',
      hint1: 'Étudie séparément la limite de la fraction.', hint2: r`Compare $${p}$ et $${bas}$ : ${regle}.`,
      solution: r`On coupe la fraction en deux : $\dfrac{${a} \times ${p}}{${bas}}$ et $\dfrac{${bn}}{${bas}}$.

Par croissances comparées, $${p} = o(${bas})$ et $${n1} = o(${bas})$ : les deux morceaux tendent vers $0$. Donc $u_n \to ${c}$.`
    });
  };

  /** Points (n ; u_n) d'une suite et bande [l - e ; l + e] ; on lit le plus petit rang N */
  const rangSUI = (bande) => {
    const l = rnd(2, 3), e = pick([0.5, 1]), N = rnd(5, 11), s = pick([1, -1]), U = [];
    for (let n = 0; n <= 15; n++) {
      if (n === N - 1) U.push(l + s * e * 1.5);
      else if (n < N) U.push(pick([l + e / 2, l - e / 2, l + 1.5 * e, l - 1.5 * e, l + 1.75, l - 1.75]));
      else U.push(l + (n - N < 3 ? pick([1, 0.5]) : 0.5) * e * (n % 2 ? 1 : -1));
    }
    U[N - 2] = l + pick([0.5, -0.5]) * e;
    const fig = repere({
      x: [0, 15], y: [0, 5], ux: 24, uy: 38, titre: `Points (n ; u_n) d'une suite : ${U.map((u, n) => `(${n} ; ${vir(u)})`).join(', ')}.${bande ? ` Bande horizontale entre ${vir(l - e)} et ${vir(l + e)}.` : ''}`,
      corps: (X, Y) => (bande ? `<rect x="${X(0)}" y="${Y(l + e)}" width="${X(15) - X(0)}" height="${Y(l - e) - Y(l + e)}" fill="${VERT}" fill-opacity="0.15"/>` : '') + `<line x1="${X(0)}" y1="${Y(l)}" x2="${X(15)}" y2="${Y(l)}" stroke="${VERT}" stroke-width="1.4" stroke-dasharray="5 4"/>` + U.map((u, n) => point(X, Y, n, u, BLEU)).join('')
    });
    return exo({
      title: 'Lire un rang N sur un graphique', skill: 'Comprendre la définition de la limite avec ε',
      statement: r`Les points de coordonnées $(n, u_n)$ sont placés pour $0 \le n \le 15$. On sait que $(u_n)$ converge vers $\ell = ${l}$ (trait pointillé) et que $|u_n - ${l}| \le ${nb(e)}$ pour tout $n \ge 15$.

${fig}

On prend $\varepsilon = ${nb(e)}$${bande ? ' (la bande colorée)' : ''}. **Quel est le plus petit entier $N$ tel que $|u_n - ${l}| \le ${nb(e)}$ pour tout $n \ge N$ ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: bande ? 'Cherche le dernier point situé hors de la bande.' : r`Repère la bande des points dont l'ordonnée est comprise entre $${nb(l - e)}$ et $${nb(l + e)}$.`, hint2: r`Il faut que **tous** les points soient dans la bande à partir du rang $N$. Un point dans la bande suivi d'un point dehors ne suffit pas.`,
      solution: r`La condition s'écrit $${nb(l - e)} \le u_n \le ${nb(l + e)}$.

Le dernier point hors de cette bande a pour abscisse $${N - 1}$ (son ordonnée est $${nb(U[N - 1])}$). Ensuite, tous les points sont dans la bande.

Donc $N = ${N}$. Les points précédents qui sont dans la bande ne changent rien : la condition doit être vraie pour **tout** $n \ge N$.`
    });
  };
  const rangBandeSUI = () => rangSUI(true), rangSansBandeSUI = () => rangSUI(false);

  const SUI_BANQUE = [
    [r`Toute suite convergente est bornée.`, true, r`Avec $\varepsilon = 1$, les termes sont bornés à partir d'un certain rang $N$, et il n'y a qu'un nombre fini de termes avant.`],
    [r`Toute suite croissante et majorée converge.`, true, r`C'est le théorème de la limite monotone.`],
    [r`Si $u_{2n} \to 4$ et $u_{2n+1} \to 4$, alors $u_n \to 4$.`, true, r`Tout entier est pair ou impair : ces deux suites extraites contiennent tous les termes.`],
    [r`Si $u_n \to 3$, alors $u_n > 2$ à partir d'un certain rang.`, true, r`On prend $\varepsilon = \frac{1}{2}$ : à partir d'un certain rang, $u_n \ge 2{,}5$.`],
    [r`Si $|u_n| \to 0$, alors $u_n \to 0$.`, true, r`$-|u_n| \le u_n \le |u_n|$ : on conclut par encadrement.`],
    [r`Une suite croissante et non majorée tend vers $+\infty$.`, true, r`Pour tout $A$, un terme dépasse $A$, et tous les suivants aussi.`],
    [r`Toute suite bornée converge.`, false, r`$u_n = (-1)^n$ est bornée et diverge.`],
    [r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, false, r`$u_n = \sqrt{n}$ tend vers $+\infty$, et pourtant $\sqrt{n + 1} - \sqrt{n} \to 0$.`],
    [r`Si $u_n > 0$ pour tout $n$ et si $u_n \to \ell$, alors $\ell > 0$.`, false, r`$\frac{1}{n + 1} > 0$ tend vers $0$ : une inégalité stricte devient large à la limite.`],
    [r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, false, r`Pour $u_n = (-1)^n$, $|u_n| = 1$ converge, mais $(u_n)$ diverge.`],
    [r`Une suite croissante et majorée par $5$ a pour limite $5$.`, false, r`$1 - \frac{1}{n + 1}$ est croissante et majorée par $5$, mais tend vers $1$.`],
    [r`Si $u_nv_n \to 0$, alors $u_n \to 0$ ou $v_n \to 0$.`, false, r`On prend $u_n = 1 + (-1)^n$ et $v_n = 1 - (-1)^n$ : le produit est nul, mais aucune des deux suites ne converge.`],
    [r`Une suite qui tend vers $+\infty$ est croissante à partir d'un certain rang.`, false, r`$n + 2(-1)^n$ tend vers $+\infty$, mais passe de $2k + 2$ (rang $2k$) à $2k - 1$ (rang suivant).`]
  ];
  const jugerSUI = () => juger({
    titre: 'Limites de suites : juger des affirmations', competence: 'Connaître les théorèmes de convergence et leurs limites', sujet: r`$(u_n)$ et $(v_n)$ sont des suites réelles, $\ell$ est un réel.`,
    indice: 'Teste chaque affirmation sur des suites très simples avant de la croire vraie.', indice2: r`Pense à $(-1)^n$, à $\sqrt{n}$ et à $\frac{1}{n + 1}$.`
  }, SUI_BANQUE);

  // Suites candidates : [formule, bornée, convergente, |u| convergente, u(n+1) - u(n) tend vers 0, tend vers +∞, strictement positive, limite nulle, description]
  const SUI_TEMOINS = [
    [r`u_n = (-1)^n`, 1, 0, 1, 0, 0, 0, 0, r`Elle est bornée, prend les valeurs $1$ et $-1$, et diverge.`],
    [r`u_n = \dfrac{1}{n + 1}`, 1, 1, 1, 1, 0, 1, 1, r`Elle est strictement positive et tend vers $0$.`],
    [r`u_n = \dfrac{1}{2^n}`, 1, 1, 1, 1, 0, 1, 1, r`Elle est strictement positive et tend vers $0$.`],
    [r`u_n = \sqrt{n + 1}`, 0, 0, 0, 1, 1, 1, 0, r`Elle tend vers $+\infty$, mais l'écart entre deux termes voisins tend vers $0$.`],
    [r`u_n = \ln(n + 2)`, 0, 0, 0, 1, 1, 1, 0, r`Elle tend vers $+\infty$, mais l'écart entre deux termes voisins tend vers $0$.`],
    [r`u_n = n + 1`, 0, 0, 0, 0, 1, 1, 0, r`Elle tend vers $+\infty$ et ses termes voisins sont à distance $1$.`],
    [r`u_n = (-1)^n n`, 0, 0, 0, 0, 0, 0, 0, r`Elle n'est ni majorée ni minorée et n'a pas de limite.`],
    [r`u_n = \cos\left(\dfrac{n\pi}{2}\right)`, 1, 0, 0, 0, 0, 0, 0, r`Elle prend les valeurs $1$, $0$, $-1$, $0$ en boucle ; $|u_n|$ vaut $1$ ou $0$.`],
    [r`u_n = 2 + \dfrac{1}{n + 1}`, 1, 1, 1, 1, 0, 1, 0, r`Elle converge vers $2$.`],
    [r`u_n = 1 + n + (-1)^n n`, 0, 0, 0, 0, 0, 1, 0, r`Elle vaut $2n + 1$ si $n$ est pair et $1$ si $n$ est impair : elle est non majorée et sans limite.`],
    [r`u_n = (-1)^n\left(1 + \dfrac{1}{n + 1}\right)`, 1, 0, 1, 0, 0, 0, 0, r`$|u_n| \to 1$, mais $u_{2n} \to 1$ et $u_{2n+1} \to -1$.`]
  ];
  const SUI_ENONCES = [
    ['Toute suite bornée converge.', (s) => s[1] && !s[2], 'une suite bornée qui diverge'],
    [r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, (s) => s[4] && !s[2], r`une suite divergente telle que $u_{n+1} - u_n \to 0$`],
    [r`Toute suite positive et non majorée tend vers $+\infty$.`, (s) => s[6] && !s[1] && !s[5], r`une suite positive, non majorée, qui ne tend pas vers $+\infty$`],
    [r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, (s) => s[3] && !s[2], r`une suite divergente telle que $(|u_n|)$ converge`],
    ['Toute suite convergente à termes strictement positifs a une limite strictement positive.', (s) => s[6] && s[7], r`une suite à termes strictement positifs de limite $0$`]
  ];
  const contreExempleSUI = () => {
    const [enonce, test, but] = pick(SUI_ENONCES), bons = G.shuffle(SUI_TEMOINS.filter(test)), autres = G.shuffle(SUI_TEMOINS.filter((s) => !test(s))), k = Math.min(bons.length, rnd(1, 2));
    return G._multiQuestion({
      titre: 'Reconnaître un contre-exemple : suites', competence: 'Réfuter une affirmation générale', sujet: r`On considère l'affirmation **fausse** : « ${enonce} »

Parmi les suites suivantes, définies pour $n \in \mathbb{N}$, on cherche celles qui en sont des **contre-exemples**. Une proposition est juste si la suite est un contre-exemple.`,
      propositions: bons.slice(0, k).concat(autres.slice(0, 4 - k)).map((s) => ({ t: `$${s[0]}$`, v: !!test(s), p: s[8] })),
      indice: 'Un contre-exemple vérifie toutes les hypothèses, mais pas la conclusion.', indice2: `On cherche donc ${but}.`
    });
  };

  const equivalentSUI = () => {
    const a = rnd(2, 9), b = rnd(2, 7), k = rnd(2, 4);
    const [u, C, al, etapes] = pick([
      () => [r`\sqrt{n + ${a}} - \sqrt{n}`, [a, 2], [-1, 2], r`On multiplie par la quantité conjuguée : $u_n = \dfrac{${a}}{\sqrt{n + ${a}} + \sqrt{n}}$. Le dénominateur est équivalent à $2\sqrt{n}$, donc $u_n \sim \dfrac{${a}}{2\sqrt{n}}$.`],
      () => [r`n^${k} \sin\left(\dfrac{${a}}{n}\right)`, [a, 1], [k - 1, 1], r`$\dfrac{${a}}{n} \to 0$, donc $\sin\left(\dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$. On multiplie par $n^${k}$ : $u_n \sim ${k === 2 ? `${a}n` : `${a}n^${k - 1}`}$.`],
      () => [r`\dfrac{1}{n} - \dfrac{1}{n + ${a}}`, [a, 1], [-2, 1], r`On réduit au même dénominateur : $u_n = \dfrac{${a}}{n(n + ${a})}$. Comme $n + ${a} \sim n$, $u_n \sim \dfrac{${a}}{n^2}$.`],
      () => [r`1 - \cos\left(\dfrac{${a}}{n}\right)`, [a * a, 2], [-2, 1], r`$\dfrac{${a}}{n} \to 0$ et $1 - \cos x \sim \dfrac{x^2}{2}$ quand $x \to 0$. Donc $u_n \sim \dfrac{1}{2} \times \dfrac{${a * a}}{n^2}$.`],
      () => [r`(${b}n^2 + n)\ln\left(1 + \dfrac{${a}}{n}\right)`, [a * b, 1], [1, 1], r`$${b}n^2 + n \sim ${b}n^2$ et $\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$. On multiplie les deux équivalents : $u_n \sim ${a * b}n$.`],
      () => [r`\sqrt{${b * b}n^2 + ${a}n}\left(e^{\frac{${a}}{n}} - 1\right)`, [a * b, 1], [0, 1], r`$\sqrt{${b * b}n^2 + ${a}n} \sim ${b}n$ et $e^{\frac{${a}}{n}} - 1 \sim \dfrac{${a}}{n}$. Le produit est équivalent à $${b}n \times \dfrac{${a}}{n} = ${a * b}$ : la suite tend vers $${a * b}$.`]
    ])();
    return exo({
      title: 'Équivalent de la forme C × n^α', skill: 'Trouver un équivalent simple',
      statement: r`Soit $u_n = ${u}$ pour $n \ge 1$. On peut écrire $u_n \sim C\,n^{\alpha}$, avec $C$ et $\alpha$ réels et $C \neq 0$.

**Donner le couple $(C, \alpha)$.**

*Écrire $(C ; \alpha)$, avec des entiers ou des fractions, par exemple (5/3 ; -3).*`,
      answer: `(${ft(...C)} ; ${ft(...al)})`, placeholder: '(C ; α)',
      hint1: 'Transforme l\'expression pour n\'avoir que des produits ou des quotients, sans différence.', hint2: r`Équivalents utiles quand $x \to 0$ : $\sin x \sim x$, $\ln(1 + x) \sim x$, $e^x - 1 \sim x$, $1 - \cos x \sim \frac{x^2}{2}$. Pour une différence de racines, utilise la quantité conjuguée.`,
      solution: r`${etapes}

Donc $C = ${fr(...C)}$ et $\alpha = ${fr(...al)}$.`
    });
  };

  const telescopeSUI = () => {
    const p = rnd(1, 3), c = p * rnd(1, 4) + pick([0, 0, 1]), m = p === 1 ? rnd(1, 5) : 1;
    const H = Array.from({ length: p }, (_, i) => m + i).reduce(([x, y], v) => [x * v + y, y * v], [0, 1]), K = red(c, p);
    const facteur = K[0] === 1 && K[1] === 1 ? '' : fr(c, p), reste = Array.from({ length: p }, (_, i) => (m + i === 1 ? '1' : r`\dfrac{1}{${m + i}}`)).join(' + ');
    return exo({
      title: 'Limite d\'une somme télescopique', skill: 'Calculer une somme par télescopage',
      statement: r`Pour $n \ge ${m}$, on pose $S_n = \displaystyle\sum_{k=${m}}^{n} \dfrac{${c}}{k(k + ${p})}$.

**Quelle est la limite de $(S_n)$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(c * H[0], p * H[1]), placeholder: 'Ex. : 3/4',
      hint1: r`Écris $\dfrac{1}{k(k + ${p})}$ avec $\dfrac{1}{k}$ et $\dfrac{1}{k + ${p}}$.`, hint2: r`$\dfrac{1}{k} - \dfrac{1}{k + ${p}} = \dfrac{${p}}{k(k + ${p})}$. Écris les premiers termes de la somme pour voir ce qui se détruit.`,
      solution: r`$\dfrac{1}{k} - \dfrac{1}{k + ${p}} = \dfrac{${p}}{k(k + ${p})}$, donc $\dfrac{${c}}{k(k + ${p})} = ${facteur}\left(\dfrac{1}{k} - \dfrac{1}{k + ${p}}\right)$.

Dans la somme, tout se détruit sauf ${p === 1 ? 'le premier terme positif et le dernier terme négatif' : `les ${p} premiers termes positifs et les ${p} derniers termes négatifs`}. ${p === 1 ? 'Ce dernier tend' : 'Ces derniers tendent'} vers $0$.

La limite est donc $${facteur}\left(${reste}\right) = ${fr(c * H[0], p * H[1])}$.`.replace(/= \\left\(1\\right\) = /, '= ')
    });
  };

  const majorationSUI = () => {
    const l = rnd(-3, 5), f = pick([r`\cos n`, r`\sin n`, '(-1)^n']), cas = pick(['n', 'n^2', r`\sqrt{n}`, '2^n']), e = cas === 'n^2' ? 0.01 : pick([0.1, 0.01]);
    const C = cas === 'n^2' ? pick([4, 9, 25, 36]) : cas === r`\sqrt{n}` ? rnd(2, 5) : rnd(2, 9), Q = Math.round(C / e);
    const N = { n: Q, 'n^2': Math.round(Math.sqrt(Q)), [r`\sqrt{n}`]: Q * Q, '2^n': Math.ceil(Math.log2(Q) - 1e-9) }[cas];
    const res = { n: `n \\ge ${nb(Q)}`, 'n^2': r`n^2 \ge ${nb(Q)} \iff n \ge ${N}`, [r`\sqrt{n}`]: r`\sqrt{n} \ge ${nb(Q)} \iff n \ge ${nb(N)}`, '2^n': `2^n \\ge ${nb(Q)}` }[cas], abs = f === '(-1)^n' ? '=' : r`\le`;
    return exo({
      title: 'Trouver un rang N à partir de ε', skill: 'Majorer |uₙ − ℓ|, puis résoudre une inéquation',
      statement: r`Soit $u_n = ${l ? `${l} + ` : ''}\dfrac{${f === '(-1)^n' ? `${C}(-1)^n` : C + f}}{${cas}}$ pour $n \ge 1$. On note $\ell = ${l}$ sa limite.

Majore $|u_n - \ell|$ par une expression simple $g(n)$, qui ne contient plus $${f}$. **Quel est le plus petit entier $N \ge 1$ tel que $g(N) \le ${nb(e)}$ ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Calcule $|u_n - \ell|$, puis utilise $|${f}| ${abs} 1$.`, hint2: r`On obtient $g(n) = \dfrac{${C}}{${cas}}$. Il reste à résoudre $\dfrac{${C}}{${cas}} \le ${nb(e)}$.`,
      solution: r`$|u_n - \ell| = \dfrac{${C}|${f}|}{${cas}} \le \dfrac{${C}}{${cas}}$, car $|${f}| ${abs} 1$. On pose donc $g(n) = \dfrac{${C}}{${cas}}$.

$\dfrac{${C}}{${cas}} \le ${nb(e)} \iff ${res}$.${cas === '2^n' ? r` Or $2^{${N - 1}} = ${nb(2 ** (N - 1))}$ et $2^{${N}} = ${nb(2 ** N)}$.` : ''}

Donc $N = ${nb(N)}$. Comme $g$ est décroissante, $|u_n - \ell| \le ${nb(e)}$ pour **tout** $n \ge ${nb(N)}$ : c'est ce que demande la définition.`
    });
  };

  const doubleSUI = () => {
    const p = pick([2, 3, -2, 5, -1, 4]), la = rnd(-4, 5, [0]), mu = rnd(-3, 4, [0]), u1 = (la + mu) * p, u2 = (la + 2 * mu) * p * p;
    return exo({
      title: 'Récurrence d\'ordre 2 à racine double', skill: 'Résoudre une récurrence linéaire d\'ordre 2',
      statement: r`Soit $(u_n)$ la suite telle que $u_0 = ${la}$, $u_1 = ${u1}$ et, pour tout $n \in \mathbb{N}$, $u_{n+2} = ${lin([[2 * p, 'u_{n+1}'], [-p * p, 'u_n']])}$.

On peut écrire $u_n = (\lambda + \mu n)\,\rho^n$. **Donner le couple $(\lambda, \mu)$.**

*Écrire $(\lambda ; \mu)$.*`,
      answer: `(${la} ; ${mu})`, placeholder: '(λ ; μ)',
      hint1: r`Écris l'équation caractéristique et calcule son discriminant.`, hint2: r`La racine double est $\rho = ${p}$. Utilise ensuite $u_0 = \lambda$ et $u_1 = (\lambda + \mu)\rho$.`,
      solution: r`L'équation caractéristique est $${lin([[1, r`\rho^2`], [-2 * p, r`\rho`], [p * p, '']])} = 0$, c'est-à-dire $(\rho ${pm(-p)})^2 = 0$. Elle a une racine double : $\rho = ${p}$.

$u_0 = \lambda$, donc $\lambda = ${la}$. $u_1 = (\lambda + \mu) \times ${par(p)} = ${u1}$ donne $\lambda + \mu = ${la + mu}$, donc $\mu = ${mu}$.

**Contrôle.** La relation de récurrence donne $u_2 = ${2 * p * u1 - p * p * la}$, et la formule donne $(\lambda + 2\mu)\rho^2 = ${par(la + 2 * mu)} \times ${p * p} = ${u2}$.`
    });
  };

  const contracteSUI = () => {
    const [k1, k2] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4]]), kt = fr(k1, k2), L = rnd(1, 3), p = rnd(2, 4), a = rnd(0, 4), eps = 10 ** -p, fL = L === 1 ? '' : r`${L} \times `;
    let n = 0; while (L * (k1 / k2) ** n > eps * (1 + 1e-12)) n++;
    return exo({
      title: 'Nombre d\'itérations pour une précision', skill: 'Utiliser l\'inégalité d\'une fonction contractante',
      statement: r`$f$ est dérivable sur $I = [${a} ; ${a + L}]$, $f(I) \subset I$ et $|f'(x)| \le ${kt}$ pour tout $x \in I$. $f$ a un point fixe $\ell \in I$. On choisit $u_0 \in I$ et on pose $u_{n+1} = f(u_n)$.

L'inégalité des accroissements finis donne une majoration de $|u_n - \ell|$ en fonction de $n$ et de $|u_0 - \ell|$. De plus, $|u_0 - \ell| \le ${L}$. **Quel est le plus petit entier $n$ pour lequel ces deux majorations garantissent $|u_n - \ell| \le 10^{-${p}}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Montre par récurrence que $|u_n - \ell| \le k^n|u_0 - \ell|$. Que vaut $k$ ?`, hint2: r`Il faut résoudre $${fL}\left(${kt}\right)^n \le 10^{-${p}}$. Essaie des valeurs de $n$, ou utilise $\ln$.`,
      solution: r`D'après l'inégalité des accroissements finis, $|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \le ${kt}|u_n - \ell|$. Par récurrence, $|u_n - \ell| \le \left(${kt}\right)^n|u_0 - \ell| \le ${fL}\left(${kt}\right)^n$.

On veut $${fL}\left(${kt}\right)^n \le 10^{-${p}}$, c'est-à-dire $\left(${fr(k2, k1)}\right)^n \ge ${nb(L * 10 ** p)}$, soit $n \ge \dfrac{\ln(${nb(L * 10 ** p)})}{\ln\left(${fr(k2, k1)}\right)} \approx ${nb(Math.round(Math.log(L * 10 ** p) / Math.log(k2 / k1) * 100) / 100)}$.

Le plus petit entier est $n = ${n}$.`
    });
  };

  const SUI_OUTILS = {
    enc: 'Un encadrement', mono: 'Le théorème de la limite monotone', ext: 'Deux suites extraites de limites différentes', equi: 'Un équivalent usuel', adj: 'Le théorème des suites adjacentes'
  };
  /** Pourquoi un outil ne convient pas : ce qu'il donne, et la question à se poser */
  const SUI_MESS = {
    enc: r`Un encadrement demande deux suites de même limite, l'une plus petite que $u_n$, l'autre plus grande. Les connais-tu ici ?`,
    mono: r`Ce théorème demande une suite croissante ou décroissante, et il ne donne pas la valeur de la limite. Suffit-il ici ?`,
    ext: r`Deux limites différentes prouvent qu'une suite n'a pas de limite. Est-ce ce que l'on demande ici ?`,
    equi: r`Un équivalent usuel sert à lever une forme indéterminée, avec un logarithme, un sinus ou une exponentielle, par exemple. Y en a-t-il une ici ?`,
    adj: r`Ce théorème demande deux suites, l'une croissante, l'autre décroissante, dont la différence tend vers $0$. Quelle serait la seconde suite ici ?`
  };
  const outilSUI = () => {
    const a = rnd(2, 9), b = rnd(2, 5);
    const [q, bon, faux, why] = pick([
      [r`trouver la limite de $u_n = \dfrac{\cos(${a}n)}{n^2 + ${b}}$`, 'enc', ['mono', 'ext', 'equi'], r`$\cos(${a}n)$ n'a pas de limite, mais $-1 \le \cos(${a}n) \le 1$. Donc $|u_n| \le \dfrac{1}{n^2 + ${b}} \to 0$ et $u_n \to 0$.`],
      [r`trouver la limite de $u_n = \dfrac{\lfloor ${a}\sqrt{2}\,n \rfloor}{n}$`, 'enc', ['mono', 'ext', 'adj'], r`L'encadrement $x - 1 < \lfloor x \rfloor \le x$ donne, après division par $n$, $${a}\sqrt{2} - \dfrac{1}{n} < u_n \le ${a}\sqrt{2}$. Donc $u_n \to ${a}\sqrt{2}$.`],
      [r`montrer que $u_n = \displaystyle\sum_{k=1}^{n} \dfrac{1}{k^2 + ${a}}$ converge, sans calculer sa limite`, 'mono', ['ext', 'adj', 'enc'], r`On ajoute des termes positifs : $(u_n)$ est croissante. De plus, $u_n \le \displaystyle\sum_{k=1}^{n} \dfrac{1}{k^2} \le 2$ : elle est majorée, donc elle converge.`],
      [r`montrer que $u_n = \displaystyle\sum_{k=0}^{n} \dfrac{1}{${b}^k + 1}$ converge, sans calculer sa limite`, 'mono', ['ext', 'adj', 'enc'], r`On ajoute des termes positifs : $(u_n)$ est croissante. Elle est majorée par la somme géométrique $\displaystyle\sum_{k=0}^{n} \dfrac{1}{${b}^k} \le ${fr(b, b - 1)}$.`],
      [r`montrer que $u_n = (-1)^n\dfrac{n}{n + ${a}}$ diverge`, 'ext', ['mono', 'enc', 'equi'], r`$u_{2n} \to 1$ et $u_{2n+1} \to -1$. Si $(u_n)$ convergeait, ces deux limites seraient égales.`],
      [r`montrer que $u_n = \cos\left(\dfrac{2n\pi}{${b}}\right)$ diverge`, 'ext', ['mono', 'enc', 'adj'], r`$u_{${b}n} = \cos(2n\pi) = 1$ et $u_{${b}n + 1} = \cos\left(\dfrac{2\pi}{${b}}\right) \neq 1$ : deux suites extraites ont des limites différentes.`],
      [r`trouver la limite de $u_n = n\ln\left(1 + \dfrac{${a}}{n}\right)$`, 'equi', ['mono', 'ext', 'adj'], r`$\dfrac{${a}}{n} \to 0$, donc $\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$ et $u_n \sim ${a}$ : c'est un équivalent usuel. La limite est $${a}$.`],
      [r`trouver la limite de $u_n = n^2\left(1 - \cos\dfrac{${a}}{n}\right)$`, 'equi', ['mono', 'ext', 'adj'], r`On utilise l'équivalent $1 - \cos x \sim \dfrac{x^2}{2}$ quand $x \to 0$. Donc $u_n \sim n^2 \times \dfrac{${a * a}}{2n^2}$ : la limite est $${fr(a * a, 2)}$.`]
    ]);
    return qcm({
      title: 'Choisir le bon outil pour une suite', skill: 'Choisir un théorème adapté',
      statement: r`On veut ${q}.

**Quel est l'outil le plus direct ?**`,
      hint1: 'Regarde la forme de la suite : terme qui oscille, somme de termes positifs, forme indéterminée…', hint2: r`Demande-toi ce que l'on doit prouver : une limite connue, une convergence sans connaître la limite, ou une divergence.`, solution: why
    }, SUI_OUTILS[bon], faux.map((f) => SUI_OUTILS[f]), faux.map((f) => SUI_MESS[f]));
  };

  const erreurSUI = () => {
    const a = rnd(2, 9);
    return fautive(Object.assign({ titre: 'Trouver l\'erreur : limites et équivalents', competence: 'Repérer un calcul interdit avec les limites' }, pick([
      () => ({
        intro: r`On cherche la limite de $u_n = \sqrt{n^2 + ${2 * a}n} - n$.`, lignes: [r`$n^2 + ${2 * a}n \sim n^2$, donc $\sqrt{n^2 + ${2 * a}n} \sim n$.`, r`On en déduit que $\sqrt{n^2 + ${2 * a}n} - n$ tend vers $0$.`, r`La limite de $(u_n)$ est donc $0$.`], fausse: 2,
        indice: 'Vérifie chaque ligne avec une grande valeur de $n$.', indice2: 'A-t-on le droit d\'additionner ou de soustraire des équivalents ?', pourquoi: r`On ne soustrait pas des équivalents : deux suites équivalentes peuvent avoir une différence qui ne tend pas vers $0$.`, correction: r`$u_n = \dfrac{${2 * a}n}{\sqrt{n^2 + ${2 * a}n} + n}$. Le dénominateur est équivalent à $2n$, donc $u_n \to ${a}$.`
      }),
      () => ({
        intro: r`On cherche la limite de $u_n = \left(1 + \dfrac{${a}}{n}\right)^n$.`, lignes: [r`$u_n > 0$ et $\ln(u_n) = n\ln\left(1 + \dfrac{${a}}{n}\right)$.`, r`$\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$.`, r`Donc $\ln(u_n) \to ${a}$.`, r`Donc $u_n \to ${a}$.`], fausse: 4,
        indice: 'Relis à quoi se rapporte chaque limite.', indice2: r`Une fois la limite de $\ln(u_n)$ trouvée, comment revient-on à $u_n$ ?`, pourquoi: r`C'est $\ln(u_n)$ qui tend vers $${a}$, pas $u_n$.`, correction: r`L'exponentielle est continue, donc $u_n = e^{\ln(u_n)} \to e^{${a}}$.`
      }),
      () => ({
        intro: r`On compare $e^{n + ${a}}$ et $e^n$.`, lignes: [r`$\dfrac{n + ${a}}{n} \to 1$.`, r`Donc $n + ${a} \sim n$.`, r`En appliquant l'exponentielle, $e^{n + ${a}} \sim e^n$.`], fausse: 3,
        indice: r`Calcule directement le quotient $\dfrac{e^{n + ${a}}}{e^n}$.`, indice2: 'On ne compose pas des équivalents avec une fonction.', pourquoi: r`$\dfrac{e^{n + ${a}}}{e^n} = e^{${a}} \neq 1$ : les suites ne sont pas équivalentes.`, correction: r`On a seulement $e^{n + ${a}} = e^{${a}} \times e^n$. Pour que $e^{u_n} \sim e^{v_n}$, il faut $u_n - v_n \to 0$.`
      }),
      () => ({
        intro: r`Soit $u_n = ${a} - \dfrac{1}{n + 1}$. On note $\ell$ sa limite.`, lignes: [r`Pour tout $n \in \mathbb{N}$, $u_n < ${a}$.`, r`$(u_n)$ est croissante et majorée par $${a}$, donc elle converge.`, r`En passant à la limite dans $u_n < ${a}$, on obtient $\ell < ${a}$.`], fausse: 3,
        indice: r`Calcule $\ell$ directement.`, indice2: 'Que devient une inégalité stricte quand on passe à la limite ?', pourquoi: r`Une inégalité stricte devient **large** à la limite : on obtient seulement $\ell \le ${a}$.`, correction: r`$\dfrac{1}{n + 1} \to 0$, donc $\ell = ${a}$ : l'égalité est bien possible.`
      }),
      () => ({
        intro: r`Soit $u_0 = ${a}$ et $u_{n+1} = u_n^2$ pour tout $n \in \mathbb{N}$.`, lignes: [r`$f(x) = x^2$ est continue sur $\mathbb{R}$.`, r`Si $(u_n)$ converge vers $\ell$, alors $\ell = \ell^2$.`, r`Les seules limites réelles possibles sont donc $0$ et $1$.`, r`Donc $(u_n)$ converge vers $0$ ou vers $1$.`], fausse: 4,
        indice: 'Calcule les premiers termes de la suite.', indice2: r`Résoudre $f(\ell) = \ell$ donne les limites **possibles**. Que faut-il prouver avant ?`, pourquoi: r`On n'a jamais prouvé que la suite converge.`, correction: r`$u_n \ge ${a}$ pour tout $n$, et la suite est croissante. Si elle convergeait, sa limite serait au moins $${a}$ : impossible. Donc $u_n \to +\infty$.`
      }),
      () => ({
        intro: r`On veut un équivalent de $u_n = \sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} + \dfrac{${a}}{n^2}$.`, lignes: [r`$\sin\left(\dfrac{1}{n}\right) \sim \dfrac{1}{n}$, car $\dfrac{1}{n} \to 0$.`, r`Donc $\sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} \sim 0$.`, r`Donc $u_n \sim \dfrac{${a}}{n^2}$.`], fausse: 2,
        indice: 'Relis la définition de « équivalent ».', indice2: r`Que voudrait dire « $v_n \sim 0$ » ?`, pourquoi: r`On n'écrit jamais $v_n \sim 0$ : cela voudrait dire que $v_n$ est nul à partir d'un certain rang, ce qui est faux ici.`, correction: r`$\sin x = x - \dfrac{x^3}{6} + o(x^3)$, donc $\sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} = O\left(\dfrac{1}{n^3}\right)$. C'est négligeable devant $\dfrac{${a}}{n^2}$ : le résultat final est juste, mais pas sa justification.`
      })
    ])()));
  };

  const ordreSUI = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : une suite convergente est bornée', sujet: r`On veut démontrer que toute suite convergente est bornée.`,
      etapes: [r`Soit $(u_n)$ une suite convergente et $\ell$ sa limite. On choisit $\varepsilon = 1$ dans la définition.`, r`Il existe donc un rang $N$ tel que $|u_n - \ell| \le 1$ pour tout $n \ge N$.`, r`Avec l'inégalité triangulaire, cela donne $|u_n| \le |\ell| + 1$ pour ces entiers $n \ge N$.`, r`Il reste à traiter les termes d'indice $n < N$. Ils sont en nombre fini : on note $M$ le plus grand des nombres $|u_0|, \dots, |u_{N-1}|, |\ell| + 1$.`, r`Alors $|u_n| \le M$ pour tout $n \in \mathbb{N}$ : la suite est bornée.`],
      retenir: r`La définition ne donne des informations qu'à partir d'un rang $N$. Les premiers termes se traitent à part, car ils sont en nombre fini.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : limite monotone', sujet: r`On veut démontrer qu'une suite $(u_n)$ croissante et majorée converge.`,
      etapes: [r`L'ensemble $\{u_n \mid n \in \mathbb{N}\}$ est non vide et majoré.`, r`Il a donc une borne supérieure. On la note $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le plus petit des majorants, $\ell - \varepsilon$ n'est pas un majorant.`, r`Il existe donc un entier $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, la croissance donne $\ell - \varepsilon < u_N \le u_n \le \ell$.`, r`Ainsi $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$ : la suite converge vers $\ell$.`],
      retenir: r`La borne supérieure fournit **un** terme proche de $\ell$ ; la croissance y maintient tous les suivants.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : suites adjacentes', sujet: r`$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n - u_n \to 0$. On veut démontrer que les deux suites ont la même limite.`,
      etapes: [r`La suite $w_n = v_n - u_n$ est décroissante et tend vers $0$, donc $w_n \ge 0$ pour tout $n$.`, r`On en déduit $u_0 \le u_n \le v_n \le v_0$ pour tout $n$.`, r`D'après cet encadrement, $(u_n)$ est majorée par $v_0$ et $(v_n)$ est minorée par $u_0$.`, r`Par le théorème de la limite monotone, elles convergent. On note $\ell$ et $\ell'$ leurs limites.`, r`Alors $\ell' - \ell = \lim (v_n - u_n) = 0$, donc $\ell = \ell'$.`],
      retenir: r`On prouve d'abord que les deux suites convergent. C'est seulement ensuite qu'on a le droit d'écrire $\ell' - \ell = \lim(v_n - u_n)$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : moyennes de Cesàro', sujet: r`On suppose que $u_n \to 0$ et on pose $v_n = \dfrac{u_1 + \dots + u_n}{n}$. On veut démontrer que $v_n \to 0$.`,
      etapes: [r`Soit $\varepsilon > 0$. Il existe $N$ tel que $|u_k| \le \dfrac{\varepsilon}{2}$ pour tout $k > N$.`, r`Pour $n > N$, on coupe la somme à ce rang : $|v_n| \le \dfrac{|u_1| + \dots + |u_N|}{n} + \dfrac{|u_{N+1}| + \dots + |u_n|}{n}$.`, r`Dans le second morceau, chaque $|u_k|$ est au plus $\dfrac{\varepsilon}{2}$ : ce morceau est au plus $\dfrac{n - N}{n} \times \dfrac{\varepsilon}{2} \le \dfrac{\varepsilon}{2}$.`, r`L'autre morceau s'écrit $\dfrac{C}{n}$ avec $C$ fixe : il est aussi au plus $\dfrac{\varepsilon}{2}$ dès que $n$ dépasse un certain rang $N'$.`, r`Pour $n > \max(N, N')$, on additionne les deux majorations : $|v_n| \le \varepsilon$. Donc $v_n \to 0$.`],
      retenir: r`On coupe la somme en deux : un nombre fixe de termes, écrasés par la division par $n$, et des termes tous petits.`
    })
  ])();

  const complexesSUI = () => {
    const [a, b, m, c, rac] = pick([[1, -1, 3, -1, r`e^{\pm i\frac{\pi}{3}}`], [-1, -1, 3, 1, r`e^{\pm i\frac{2\pi}{3}}`], [2, -2, 4, -4, r`\sqrt{2}\,e^{\pm i\frac{\pi}{4}}`], [2, -4, 3, -8, r`2e^{\pm i\frac{\pi}{3}}`], [-2, -2, 4, -4, r`\sqrt{2}\,e^{\pm i\frac{3\pi}{4}}`], [-2, -4, 3, 8, r`2e^{\pm i\frac{2\pi}{3}}`]]);
    const u0 = rnd(1, 5), u1 = rnd(-4, 5, [0]), j = rnd(0, 1), t = Math.abs(c) === 1 ? rnd(20, 700) : rnd(2, 4), N = m * t + j, uj = j ? u1 : u0, res = c ** t * uj;
    return exo({
      title: 'Récurrence d\'ordre 2 à racines complexes', skill: 'Exploiter la forme exponentielle des racines caractéristiques',
      statement: r`Soit $(u_n)$ la suite réelle telle que $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $n \in \mathbb{N}$, $u_{n+2} = ${lin([[a, 'u_{n+1}'], [b, 'u_n']])}$.

**Que vaut $u_{${N}}$ ?**

*Donner un entier.*`,
      answer: String(res), placeholder: 'Un entier',
      hint1: r`Résous l'équation caractéristique dans $\mathbb{C}$ et écris ses racines sous forme exponentielle.`, hint2: r`Les racines sont $${rac}$. Calcule leur puissance $${m}$-ième : la suite vérifie une relation simple entre $u_{n+${m}}$ et $u_n$.`,
      solution: r`L'équation $${lin([[1, r`\rho^2`], [-a, r`\rho`], [-b, '']])} = 0$ a pour racines $${rac}$.

Leur puissance $${m}$-ième est la même : $\rho^{${m}} = ${c}$. Or $u_n$ est une combinaison des deux suites $(\rho^n)$, donc $u_{n+${m}} = ${lin([[c, 'u_n']])}$ pour tout $n$.

$${N} = ${m} \times ${t}${j ? ' + 1' : ''}$, donc $u_{${N}} = ${par(c)}^{${t}}\,u_${j} = ${nb(c ** t)} \times ${par(uj)} = ${nb(res)}$.`
    });
  };

  const cesaroSUI = () => {
    const a = rnd(1, 9), c = rnd(2, 7, [a]), b = rnd(1, 9), d = rnd(1, 9), s = pick([1, -1]);
    if (rnd(0, 1)) return exo({
      title: 'Limite par les moyennes de Cesàro', skill: 'Appliquer le théorème de Cesàro à une suite d\'accroissements',
      statement: r`Une suite $(u_n)$ vérifie $u_0 = ${d}$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} - u_n = \dfrac{${lin([[s * a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$.

**Quelle est la limite de $\left(\dfrac{u_n}{n}\right)$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(s * a, c), placeholder: 'Ex. : 3/4',
      hint1: r`Écris $u_n - u_0$ comme une somme d'accroissements.`, hint2: r`$\dfrac{u_n - u_0}{n}$ est la moyenne des $n$ premiers accroissements : utilise le théorème de Cesàro.`,
      solution: r`Les accroissements tendent vers $${fr(s * a, c)}$.

Par télescopage, $\dfrac{u_n - u_0}{n} = \dfrac{1}{n}\displaystyle\sum_{k=0}^{n-1} (u_{k+1} - u_k)$. C'est la moyenne de $n$ termes d'une suite qui tend vers $${fr(s * a, c)}$. D'après le théorème de Cesàro, elle tend vers la même limite.

Comme $\dfrac{u_0}{n} \to 0$, on obtient $\dfrac{u_n}{n} \to ${fr(s * a, c)}$.`
    });
    return exo({
      title: 'Limite d\'une racine n-ième', skill: 'Appliquer le théorème de Cesàro à un logarithme',
      statement: r`Une suite $(u_n)$ de réels strictement positifs vérifie, pour tout $n \in \mathbb{N}$, $\dfrac{u_{n+1}}{u_n} = \dfrac{${lin([[a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$.

**Quelle est la limite de $\left(\sqrt[n]{u_n}\right)$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, c), placeholder: 'Ex. : 3/4',
      hint1: r`Pose $v_n = \ln(u_n)$ et étudie $v_{n+1} - v_n$.`, hint2: r`$\ln\left(\sqrt[n]{u_n}\right) = \dfrac{v_n}{n}$ : le théorème de Cesàro donne sa limite.`,
      solution: r`On pose $v_n = \ln(u_n)$. Alors $v_{n+1} - v_n = \ln\left(\dfrac{u_{n+1}}{u_n}\right) \to \ln\left(${fr(a, c)}\right)$.

D'après le théorème de Cesàro appliqué à ces accroissements, $\dfrac{v_n}{n} \to \ln\left(${fr(a, c)}\right)$.

Or $\sqrt[n]{u_n} = e^{v_n/n}$, et l'exponentielle est continue. Donc $\sqrt[n]{u_n} \to ${fr(a, c)}$.`
    });
  };

  const parametreSUI = () => {
    const c = rnd(1, 4), b = rnd(-3, 5, [0]), a = rnd(-6, 9, [0, b]), k = c * (a - b), cn = lin([[c, 'n']]), fc = c === 1 ? '' : `${c}`, dif = r`a ${pm(-b)}`;
    return exo({
      title: 'Retrouver un paramètre à partir d\'une limite', skill: 'Lever une forme indéterminée 1^∞',
      statement: r`Soit $a$ un réel. Pour $n$ assez grand, on pose $u_n = \left(\dfrac{n + a}{n ${pm(b)}}\right)^{${cn}}$. On sait que $(u_n)$ converge vers $e^{${k}}$.

**Quelle est la valeur de $a$ ?**`,
      answer: String(a), placeholder: 'Un entier',
      hint1: r`Écris la fraction sous la forme $1 + \dfrac{\cdots}{n ${pm(b)}}$, puis passe au logarithme.`, hint2: r`$\ln(1 + x) \sim x$ quand $x \to 0$. Exprime la limite de $\ln(u_n)$ en fonction de $a$.`,
      solution: r`$\dfrac{n + a}{n ${pm(b)}} = 1 + \dfrac{${dif}}{n ${pm(b)}}$. Si $a = ${b}$, la suite est constante, égale à $1$ : cela ne convient pas.

Si $a \neq ${b}$, $\ln(u_n) \sim ${cn} \times \dfrac{${dif}}{n ${pm(b)}}$, donc $\ln(u_n) \to ${fc ? `${fc}(${dif})` : dif}$ et $u_n \to e^{${fc ? `${fc}(${dif})` : dif}}$.

On veut $${fc ? `${fc}(${dif})` : dif} = ${k}$. Donc $${dif} = ${a - b}$, et $a = ${a}$.`
    });
  };

  const comparerSUI = () => {
    const a = rnd(2, 9), b = rnd(2, 5), q = rnd(2, 5);
    return juger({
      titre: 'Équivalents et négligeabilité : juger des affirmations', competence: 'Comparer des suites', sujet: r`Les relations suivantes sont écrites quand $n \to +\infty$.`,
      indice: r`Pour $\sim$, calcule la limite du quotient : elle doit valoir $1$. Pour $o$, elle doit valoir $0$.`, indice2: r`Attention aux constantes : $${a}n$ et $n$ ne sont pas équivalentes.`
    }, [
      [r`$n^2 + ${a}n \sim n^2$`, true, r`Le quotient vaut $1 + \frac{${a}}{n} \to 1$.`],
      [r`$\ln(n + ${a}) \sim \ln(n)$`, true, r`$\ln(n + ${a}) = \ln(n) + \ln\left(1 + \frac{${a}}{n}\right)$, et le second terme tend vers $0$ : il est négligeable devant $\ln(n)$.`],
      [r`$n^{${10 * a}} = o(${q}^n)$`, true, r`Une suite géométrique de raison $${q} > 1$ l'emporte sur toute puissance de $n$.`],
      [r`$${q * 2}^n = o(n!)$`, true, r`La factorielle l'emporte sur toutes les suites géométriques.`],
      [r`$\sqrt{n^2 + ${a}} - n \sim \frac{${a}}{2n}$`, true, r`$\sqrt{n^2 + ${a}} - n = \frac{${a}}{\sqrt{n^2 + ${a}} + n}$ et le dénominateur est équivalent à $2n$.`],
      [r`$e^{n + ${a}} \sim e^n$`, false, r`Le quotient vaut $e^{${a}} \neq 1$.`],
      [r`$\ln(n^${b}) \sim \ln(n)$`, false, r`$\ln(n^${b}) = ${b}\ln(n)$ : le quotient vaut $${b}$.`],
      [r`$n! = o(${q * 5}^n)$`, false, r`C'est le contraire : la factorielle l'emporte.`],
      [r`$\left(1 + \frac{${a}}{n}\right)^n \sim 1$`, false, r`Cette suite tend vers $e^{${a}}$, pas vers $1$.`],
      [r`$(n + ${a})^2 - n^2 \sim ${a * a}$`, false, r`$(n + ${a})^2 - n^2 = ${2 * a}n + ${a * a} \sim ${2 * a}n$.`],
      [r`$\ln(n) = o(1)$`, false, r`Être négligeable devant $1$, c'est tendre vers $0$. Or $\ln(n) \to +\infty$.`]
    ]);
  };

  Object.assign(G, {
    'complement_L1-SUI'(tier) {
      return tire(tier, {
        1: [dominantSUI, rangBandeSUI, jugerSUI, contreExempleSUI],
        2: [rangSansBandeSUI, equivalentSUI, telescopeSUI, majorationSUI, ordreSUI],
        3: [majorationSUI, doubleSUI, contracteSUI, outilSUI, erreurSUI, comparerSUI, ordreSUI, contreExempleSUI],
        4: [complexesSUI, cesaroSUI, parametreSUI, ordreSUI, comparerSUI]
      });
    }
  });

  // ===================================================================== L1-CNT : limites, continuité, dérivation, convexité
  const continueCNT = () => {
    const c = rnd(-3, 4, [0]), a = rnd(-5, 5, [0]), p = rnd(-4, 5), d = c * c + p * c, b = rnd(-6, 6), v = a * c + b, q = v - d; // x² + px + q vaut v en c
    const inv = rnd(0, 1); // le paramètre est dans la partie affine ou dans le trinôme
    const aff = inv ? `m x ${b ? pm(b) : ''}`.trim() : lin([[a, 'x'], [b, '']]), tri = inv ? lin([[1, 'x^2'], [p, 'x'], [q, '']]) : lin([[1, 'x^2'], [p, 'x']]) + ' + m';
    return exo({
      title: 'Paramètre rendant une fonction continue', skill: 'Écrire la continuité en un point de raccord',
      statement: r`Soit $m$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par

$$f(x) = \begin{cases} ${aff.replace('m x', 'mx')} & \text{si } x < ${c} \\ ${tri} & \text{si } x \ge ${c} \end{cases}$$

**Pour quelle valeur de $m$ la fonction $f$ est-elle continue sur $\mathbb{R}$ ?**`,
      answer: inv ? String(a) : String(q), placeholder: 'Un entier',
      hint1: r`$f$ est continue partout, sauf peut-être en $${c}$. Calcule sa limite à gauche de $${c}$ et sa valeur en $${c}$.`, hint2: r`Il faut que $\displaystyle\lim_{x \to ${c}^-} f(x) = f(${c})$.`,
      solution: r`Sur $]-\infty ; ${c}[$ et sur $]${c} ; +\infty[$, $f$ est un polynôme : elle est continue.

En $${c}$ : la limite à gauche est $${inv ? lin([[c, 'm'], [b, '']]) : v}$, et $f(${c}) = ${inv ? v : lin([[d, ''], [1, 'm']])}$.

$f$ est continue en $${c}$ si et seulement si ces deux nombres sont égaux : $${inv ? `${lin([[c, 'm'], [b, '']])} = ${v}` : `${lin([[d, ''], [1, 'm']])} = ${v}`}$, donc $m = ${inv ? a : q}$.`
    });
  };

  const cotesCNT = () => {
    const x0 = rnd(-1, 2), g = rnd(-1, 4), d = rnd(-1, 4, [g]), g0 = rnd(-1, 4), d0 = rnd(-1, 4), val = pick([g, d, rnd(-1, 4, [g, d])]), xa = x0 - 3, xb = x0 + 3;
    const fig = repere({
      x: [xa, xb], y: [-2, 5], ux: 46, uy: 28, titre: `Courbe d'une fonction f. À gauche de x = ${x0} : segment de (${xa} ; ${g0}) à (${x0} ; ${g}), extrémité droite exclue. À droite : segment de (${x0} ; ${d}) à (${xb} ; ${d0}), extrémité gauche exclue. Point isolé ou inclus : (${x0} ; ${val}).`,
      corps: (X, Y) => `<line x1="${X(xa)}" y1="${Y(g0)}" x2="${X(x0)}" y2="${Y(g)}" stroke="${BLEU}" stroke-width="2.4"/><line x1="${X(x0)}" y1="${Y(d)}" x2="${X(xb)}" y2="${Y(d0)}" stroke="${BLEU}" stroke-width="2.4"/>` + [g, d].filter((y) => y !== val).map((y) => `<circle cx="${X(x0)}" cy="${Y(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${BLEU}" stroke-width="2"/>`).join('') + point(X, Y, x0, val, BLEU)
    });
    return exo({
      title: 'Limites à gauche et à droite sur un graphique', skill: 'Distinguer limite à gauche, limite à droite et valeur',
      statement: r`La courbe d'une fonction $f$ est tracée ci-dessous. Un point plein appartient à la courbe, un rond vide n'y appartient pas.

${fig}

On note $g$ la limite de $f$ à gauche en $${x0}$ et $d$ sa limite à droite. **Donner le couple $(g, d)$.**

*Écrire $(g ; d)$.*`,
      answer: `(${g} ; ${d})`, placeholder: '(g ; d)',
      hint1: r`Suis la courbe en t'approchant de $x = ${x0}$, d'abord par la gauche, puis par la droite.`, hint2: r`La valeur $f(${x0})$, donnée par le point plein, n'intervient pas dans ces deux limites.`,
      solution: r`Quand $x$ tend vers $${x0}$ par la gauche, le point de la courbe se rapproche du point $(${x0}, ${g})$ : $g = ${g}$.

Par la droite, il se rapproche de $(${x0}, ${d})$ : $d = ${d}$.

Ici $f(${x0}) = ${val}$. Comme $g \neq d$, $f$ n'a pas de limite en $${x0}$ et n'y est pas continue.`
    });
  };

  const domaineCNT = () => {
    const a = pick([2, 3, 4, 5, -2, -3, 1]), b = rnd(-5, 5), nom = pick([r`\arcsin`, r`\arccos`]), u = [-1 - b, 1 - b], bo = a > 0 ? u : [u[1], u[0]], e = lin([[a, 'x'], [b, '']]);
    if (a === 1 && b === 0) return domaineCNT();
    return exo({
      title: 'Domaine d\'une composée avec arcsin ou arccos', skill: 'Utiliser l\'ensemble de départ d\'une fonction réciproque', answerType: 'intervalle',
      statement: r`Soit $f(x) = ${nom}(${e})$.

**Quel est l'ensemble de définition de $f$ ?**

*Donner un intervalle, avec des entiers ou des fractions.*`,
      answer: `[${ft(bo[0], a)} ; ${ft(bo[1], a)}]`, placeholder: 'Ex. : [-1/2 ; 3]',
      hint1: r`Sur quel ensemble la fonction $${nom}$ est-elle définie ?`, hint2: r`Il faut $-1 \le ${e} \le 1$.${a < 0 ? ' Attention au sens des inégalités quand tu divises par un nombre négatif.' : ''}`,
      solution: r`$${nom}$ est définie sur $[-1 ; 1]$. Il faut donc $-1 \le ${e} \le 1$${b ? r`, soit $${u[0]} \le ${lin([[a, 'x']])} \le ${u[1]}$` : ''}.

${a === 1 ? 'On lit directement l\'intervalle.' : `On divise par $${a}$${a < 0 ? ', ce qui change le sens des inégalités' : ''}.`} L'ensemble de définition est $\left[${fr(bo[0], a)} ; ${fr(bo[1], a)}\right]$.`
    });
  };

  const CNT_BANQUE = [
    [r`Si $f$ est dérivable en $x_0$, alors $f$ est continue en $x_0$.`, true, r`Le taux d'accroissement a une limite finie, donc $f(x) - f(x_0) \to 0$.`],
    [r`L'image d'un segment par une fonction continue est un segment.`, true, r`D'après le théorème des bornes atteintes et le TVI, $f([a ; b]) = [m ; M]$.`],
    [r`Si $f$ est continue sur $\mathbb{R}$ et ne s'annule pas, alors $f$ garde un signe constant.`, true, r`Si $f$ changeait de signe, elle s'annulerait d'après le TVI.`],
    [r`Si $f$ est dérivable sur $\mathbb{R}$ et si $f'$ est bornée, alors $f$ est uniformément continue sur $\mathbb{R}$.`, true, r`Si $|f'| \le K$ avec $K > 0$, l'inégalité des accroissements finis donne $|f(x) - f(y)| \le K|x - y|$, et $\delta = \frac{\varepsilon}{K}$ convient.`],
    [r`Si $f$ est dérivable sur $\mathbb{R}$ et s'annule en trois points distincts, alors $f'$ s'annule au moins deux fois.`, true, r`On applique le théorème de Rolle entre deux zéros consécutifs.`],
    [r`Si $f$ est convexe et dérivable sur $\mathbb{R}$, sa courbe est au-dessus de toutes ses tangentes.`, true, r`C'est l'inégalité $f(x) \ge f(a) + f'(a)(x - a)$.`],
    [r`Si $f$ est continue en $x_0$, alors $f$ est dérivable en $x_0$.`, false, r`$x \mapsto |x|$ est continue en $0$, mais n'y est pas dérivable.`],
    [r`Si $f'(x_0) = 0$, alors $f$ a un extremum local en $x_0$.`, false, r`$f(x) = x^3$ vérifie $f'(0) = 0$, mais est strictement croissante.`],
    [r`Si $f$ est continue sur $]0 ; 1]$, alors $f$ est bornée sur $]0 ; 1]$.`, false, r`$f(x) = \frac{1}{x}$ est continue sur $]0 ; 1]$ et tend vers $+\infty$ en $0$. Il faudrait un **segment**.`],
    [r`Si $f$ est dérivable sur $\mathbb{R}^*$ et si $f' = 0$, alors $f$ est constante sur $\mathbb{R}^*$.`, false, r`$\mathbb{R}^*$ n'est pas un intervalle : $f$ peut valoir $1$ à gauche de $0$ et $2$ à droite.`],
    [r`Toute fonction continue sur $\mathbb{R}$ est uniformément continue sur $\mathbb{R}$.`, false, r`$x \mapsto x^2$ ne l'est pas : $\left(n + \frac{1}{n}\right)^2 - n^2 \ge 2$, alors que $\frac{1}{n} \to 0$.`],
    [r`Pour tout réel $x$, $\arcsin(\sin x) = x$.`, false, r`C'est vrai seulement sur $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$ : $\arcsin(\sin \pi) = 0$.`],
    [r`Si $f$ est dérivable et strictement croissante sur $\mathbb{R}$, alors $f'(x) > 0$ pour tout $x$.`, false, r`$f(x) = x^3$ est strictement croissante et $f'(0) = 0$.`]
  ];
  const jugerCNT = () => juger({
    titre: 'Continuité et dérivabilité : juger des affirmations', competence: 'Connaître les théorèmes de l\'analyse et leurs hypothèses', sujet: r`$f$ est une fonction à valeurs réelles, $x_0$ est un réel où elle est définie.`,
    indice: 'Pour chaque affirmation, demande-toi quel théorème la justifie, et si toutes ses hypothèses sont là.', indice2: r`Fonctions utiles pour trouver des contre-exemples : $|x|$, $x^3$, $x^2$ et $\frac{1}{x}$.`
  }, CNT_BANQUE);

  const dichotomieCNT = () => {
    const a = rnd(0, 3), L = pick([1, 2, 4]), p = rnd(2, 5), Q = L * 10 ** p, n = Math.ceil(Math.log2(Q) - 1e-9);
    return exo({
      title: 'Nombre d\'étapes d\'une dichotomie', skill: 'Prévoir la précision d\'une dichotomie',
      statement: r`$f$ est continue sur $[${a} ; ${a + L}]$ et $f(${a})f(${a + L}) < 0$. On cherche un zéro de $f$ par dichotomie : à chaque étape, on coupe l'intervalle en deux et on garde une moitié où $f$ change de signe.

**Après combien d'étapes, au minimum, l'intervalle a-t-il une longueur inférieure ou égale à $10^{-${p}}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: 'Quelle est la longueur de l\'intervalle après une étape ? après deux ? après $n$ ?', hint2: r`Il faut résoudre $\dfrac{${L}}{2^n} \le 10^{-${p}}$. On a $2^{10} = 1024$.`,
      solution: r`La longueur de départ est $${L}$ et elle est divisée par $2$ à chaque étape. Après $n$ étapes, elle vaut $\dfrac{${L}}{2^n}$.

$\dfrac{${L}}{2^n} \le 10^{-${p}} \iff 2^n \ge ${nb(Q)}$. Or $2^{${n - 1}} = ${nb(2 ** (n - 1))}$ et $2^{${n}} = ${nb(2 ** n)}$.

Il faut donc $${n}$ étapes.`
    });
  };

  const deltaCNT = () => {
    const eps = pick([[1, 10], [1, 100], [3, 100], [1, 20]]);
    if (rnd(0, 1)) {
      const a = pick([2, 3, 4, 5, -2, -3, -4, 6]), b = rnd(-6, 6), x0 = rnd(-3, 4), l = a * x0 + b;
      return exo({
        title: 'Trouver δ à partir de ε', skill: 'Appliquer la définition de la limite en un point',
        statement: r`Soit $f(x) = ${lin([[a, 'x'], [b, '']])}$. Quand $x \to ${x0}$, $f(x) \to ${l}$.

On prend $\varepsilon = ${nb(eps[0] / eps[1])}$. **Quel est le plus grand réel $\delta > 0$ tel que $|x ${pm(-x0)}| \le \delta$ entraîne $|f(x) ${pm(-l)}| \le \varepsilon$ ?**

*Donner une fraction irréductible ou un nombre décimal exact.*`.replace(/\|x [-+] 0\|/, '|x|').replace(/\|f\(x\) [-+] 0\|/, '|f(x)|'),
        answer: ft(eps[0], eps[1] * Math.abs(a)), placeholder: 'Ex. : 1/30',
        hint1: r`Exprime $|f(x) ${pm(-l)}|$ en fonction de $|x ${pm(-x0)}|$.`.replace(/\|x [-+] 0\|/, '|x|').replace(/\|f\(x\) [-+] 0\|/, '|f(x)|'), hint2: r`Une fonction affine multiplie les écarts par la valeur absolue de son coefficient directeur, ici $${Math.abs(a)}$.`,
        solution: r`$|f(x) ${pm(-l)}| = |${lin([[a, 'x'], [-a * x0, '']])}| = ${Math.abs(a)}\,|x ${pm(-x0)}|$.

La condition $${Math.abs(a)}\,|x ${pm(-x0)}| \le ${nb(eps[0] / eps[1])}$ équivaut à $|x ${pm(-x0)}| \le ${fr(eps[0], eps[1] * Math.abs(a))}$. Le plus grand $\delta$ est donc $${fr(eps[0], eps[1] * Math.abs(a))}$.`.replace(/\|x [-+] 0\|/g, '|x|').replace(/\|f\(x\) [-+] 0\|/g, '|f(x)|')
      });
    }
    const x0 = rnd(1, 6), K = 2 * x0 + 1;
    return exo({
      title: 'Trouver δ pour la fonction carré', skill: 'Majorer |f(x) − ℓ| par un multiple de |x − x₀|',
      statement: r`On veut démontrer avec la définition que $x^2 \to ${x0 * x0}$ quand $x \to ${x0}$. On impose d'abord $|x - ${x0}| \le 1$, ce qui permet de majorer $|x + ${x0}|$ par un entier $K$ (le plus petit possible).

On prend $\varepsilon = ${nb(eps[0] / eps[1])}$. **Quelle valeur de $\delta \le 1$ obtient-on en résolvant $K\delta = \varepsilon$ ?**

*Donner une fraction irréductible.*`,
      answer: ft(eps[0], eps[1] * K), placeholder: 'Ex. : 1/30',
      hint1: r`Si $|x - ${x0}| \le 1$, entre quels nombres se trouve $x$ ? Et $x + ${x0}$ ?`, hint2: r`$|x^2 - ${x0 * x0}| = |x - ${x0}| \times |x + ${x0}| \le K|x - ${x0}|$.`,
      solution: r`Si $|x - ${x0}| \le 1$, alors $${x0 - 1} \le x \le ${x0 + 1}$, donc $${2 * x0 - 1} \le x + ${x0} \le ${K}$ : $K = ${K}$.

Alors $|x^2 - ${x0 * x0}| = |x - ${x0}| \times |x + ${x0}| \le ${K}|x - ${x0}|$.

On veut que ce soit au plus $${nb(eps[0] / eps[1])}$. On prend $\delta = ${fr(eps[0], eps[1] * K)}$, qui est bien inférieur à $1$.`
    });
  };

  const encadreCNT = () => {
    const n = rnd(-4, 4), a = rnd(1, 9), k = rnd(1, 3), f = (x) => x ** 3 + a * x, lo = f(n), b = lo + rnd(1, f(n + 1) - lo - 1);
    return exo({
      title: 'Encadrer l\'unique solution d\'une équation', skill: 'Appliquer le TVI et la stricte monotonie',
      statement: r`L'équation $${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])} = 0$ a une unique solution réelle $c$.

**Quel est l'entier $n$ tel que $n < c < n + 1$ ?**`,
      answer: String(n), placeholder: 'Un entier relatif',
      hint1: 'Étudie le sens de variation du membre de gauche, puis calcule sa valeur en quelques entiers.', hint2: r`Cherche deux entiers consécutifs où $f(x) = ${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])}$ a des signes contraires.`,
      solution: r`On pose $f(x) = ${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])}$. $f'(x) = ${lin([[3 * k, 'x^2'], [k * a, '']])} > 0$, donc $f$ est continue et strictement croissante sur $\mathbb{R}$.

$f(${n}) = ${k * (lo - b)} < 0$ et $f(${n + 1}) = ${k * (f(n + 1) - b)} > 0$. D'après le théorème des valeurs intermédiaires, $f$ s'annule dans $]${n} ; ${n + 1}[$, et une seule fois car elle est strictement monotone.

Donc $n = ${n}$.`
    });
  };

  const raccordCNT = () => {
    const c = rnd(-2, 3, [0]), p = rnd(-4, 5), q = rnd(-5, 6), a = 2 * c + p, v = c * c + p * c + q, b = v - a * c;
    return exo({
      title: 'Raccord dérivable de deux expressions', skill: 'Traduire la dérivabilité en un point de raccord',
      statement: r`Soient $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R}$ par

$$f(x) = \begin{cases} ${lin([[1, 'x^2'], [p, 'x'], [q, '']])} & \text{si } x \le ${c} \\ ax + b & \text{si } x > ${c} \end{cases}$$

**Pour quel couple $(a, b)$ la fonction $f$ est-elle dérivable en $${c}$ ?**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Une fonction dérivable est continue : écris d'abord la continuité en $${c}$.`, hint2: r`Il faut ensuite que les dérivées à gauche et à droite en $${c}$ soient égales. À droite, la dérivée est $a$.`,
      solution: r`**Dérivées.** À gauche de $${c}$, $f'(x) = ${lin([[2, 'x'], [p, '']])}$ : la dérivée à gauche en $${c}$ vaut $${a}$. À droite, elle vaut $a$ (si $f$ est continue en $${c}$). Donc $a = ${a}$.

**Continuité.** $f(${c}) = ${v}$ et la limite à droite est $${lin([[c, 'a'], [1, 'b']])}$. Donc $b = ${v} - ${par(a * c)} = ${b}$.

La courbe est prolongée par sa tangente en $${c}$ : $y = ${lin([[a, 'x'], [b, '']])}$.`
    });
  };

  const leibnizCNT = () => {
    const a = pick([1, 1, 2, -1, -2]), p = rnd(-5, 6), q = rnd(-4, 5), n = rnd(4, 6) - (Math.abs(a) === 2 ? 1 : 0), res = q * a ** n + n * p * a ** (n - 1) + n * (n - 1) * a ** (n - 2);
    const P = lin([[1, 'x^2'], [p, 'x'], [q, '']]), ea = `e^{${lin([[a, 'x']])}}`;
    return exo({
      title: 'Dérivée n-ième avec la formule de Leibniz', skill: 'Appliquer la formule de Leibniz',
      statement: r`Soit $h(x) = (${P})\,${ea}$.

**Calculer $h^{(${n})}(0)$.**

*Donner un entier.*`,
      answer: String(res), placeholder: 'Un entier',
      hint1: r`Combien de dérivées du polynôme ne sont pas nulles ?`, hint2: r`$h^{(${n})} = P\,g^{(${n})} + ${n}\,P'\,g^{(${n - 1})} + ${n * (n - 1) / 2}\,P''\,g^{(${n - 2})}$, avec $g(x) = ${ea}$.`,
      solution: r`On pose $P(x) = ${P}$ et $g(x) = ${ea}$. En $0$ : $P(0) = ${q}$, $P'(0) = ${p}$, $P''(0) = 2$, et les dérivées suivantes sont nulles. De plus, $g^{(k)}(0) = ${a === 1 ? '1' : `${par(a)}^k`}$.

La formule de Leibniz n'a que trois termes non nuls :

$h^{(${n})}(0) = P(0)\,g^{(${n})}(0) + ${n}\,P'(0)\,g^{(${n - 1})}(0) + ${n * (n - 1) / 2}\,P''(0)\,g^{(${n - 2})}(0)$

$= ${par(q)} \times ${par(a ** n)} + ${n} \times ${par(p)} \times ${par(a ** (n - 1))} + ${n * (n - 1) / 2} \times 2 \times ${par(a ** (n - 2))} = ${res}$.`
    });
  };

  const CNT_TH = { tvi: 'Le théorème des valeurs intermédiaires', bij: 'Le théorème de la bijection', rolle: 'Le théorème de Rolle', iaf: 'L\'inégalité des accroissements finis', bornes: 'Le théorème des bornes atteintes', conv: 'La position d\'une courbe convexe par rapport à sa tangente' };
  /** Pourquoi un théorème ne convient pas : ce qu'il donne, et la question à se poser */
  const CNT_MESS = {
    tvi: r`Ce théorème donne un point où une fonction continue prend une valeur donnée. Il ne donne ni unicité, ni inégalité, ni zéro d'une dérivée.`,
    bij: r`Ce théorème donne une solution unique pour une fonction continue et strictement monotone. Est-ce ce que l'on demande ?`,
    rolle: r`Ce théorème donne un zéro de la dérivée, entre deux points où la fonction prend la même valeur. Est-ce ce que l'on cherche ici ?`,
    iaf: r`Cette inégalité majore un écart $|f(x) - f(y)|$ à partir d'une borne sur la dérivée. Est-ce un tel écart que l'on étudie ici ?`,
    bornes: r`Ce théorème dit qu'une fonction continue sur un segment atteint un minimum et un maximum. Cela donne-t-il ce que l'on demande ici ?`,
    conv: r`Cette idée compare une courbe convexe à l'une de ses tangentes. Est-ce une telle comparaison que l'on demande ici ?`
  };
  const theoremeCNT = () => {
    const a = rnd(2, 9), b = rnd(1, a), m = rnd(2, 4);
    const [q, bon, faux, why] = pick([
      [r`montrer que l'équation $\cos x = ${a}x$ a **au moins** une solution dans $[0 ; 1]$`, 'tvi', ['rolle', 'iaf', 'bornes'], r`$f(x) = \cos x - ${a}x$ est continue, $f(0) = 1 > 0$ et $f(1) = \cos 1 - ${a} < 0$. D'après le TVI, $f$ s'annule entre $0$ et $1$.`],
      [r`montrer que l'équation $x^5 + ${a}x = ${b}$ a **exactement une** solution dans $\mathbb{R}$`, 'bij', ['tvi', 'rolle', 'bornes'], r`$f(x) = x^5 + ${a}x$ est continue et strictement croissante, de limites $-\infty$ et $+\infty$. C'est donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Le TVI seul ne donnerait pas l'unicité.`],
      [r`montrer que $|\sin(${a}x) - \sin(${a}y)| \le ${a}|x - y|$ pour tous réels $x$ et $y$`, 'iaf', ['tvi', 'rolle', 'bornes'], r`La dérivée de $t \mapsto \sin(${a}t)$ est $${a}\cos(${a}t)$, majorée par $${a}$ en valeur absolue. L'inégalité des accroissements finis donne le résultat.`],
      [r`montrer que $|\arctan x - \arctan y| \le |x - y|$ pour tous réels $x$ et $y$`, 'iaf', ['tvi', 'conv', 'bornes'], r`$\arctan'(t) = \frac{1}{1 + t^2}$ est comprise entre $0$ et $1$. L'inégalité des accroissements finis donne le résultat.`],
      [r`montrer que si $f$ est continue sur $[0 ; ${a}]$ et strictement positive, il existe $m > 0$ tel que $f(x) \ge m$ pour tout $x$`, 'bornes', ['tvi', 'rolle', 'iaf'], r`$f$ est continue sur un segment : elle atteint son minimum $m = f(c)$. Comme $f(c) > 0$, on a $m > 0$. Sur un intervalle qui n'est pas un segment, ce serait faux.`],
      [r`montrer que si $f$ est dérivable sur $\mathbb{R}$ et s'annule en $${m + 1}$ points distincts, alors $f'$ s'annule au moins ${m} fois`, 'rolle', ['tvi', 'iaf', 'bornes'], r`Entre deux zéros consécutifs de $f$, on a $f(a) = f(b) = 0$ : le théorème de Rolle donne un zéro de $f'$. Il y a $${m}$ intervalles de ce type.`],
      [r`montrer que $e^x \ge ex$ pour tout réel $x$`, 'conv', ['tvi', 'rolle', 'bornes'], r`La fonction $\exp$ est convexe et sa tangente en $1$ a pour équation $y = ex$. La courbe est au-dessus de cette tangente.`],
      [r`montrer que $\ln x \le \dfrac{x}{${a}} - 1 + \ln ${a}$ pour tout $x > 0$`, 'conv', ['tvi', 'rolle', 'bornes'], r`La fonction $-\ln$ est convexe, et le membre de droite est l'équation de la tangente à la courbe de $\ln$ en $${a}$. La courbe de $\ln$, concave, est en dessous.`]
    ]);
    return qcm({
      title: 'Choisir le théorème d\'analyse adapté', skill: 'Choisir un théorème adapté',
      statement: r`On veut ${q}.

**Quel résultat permet de conclure le plus directement ?**`,
      hint1: 'Regarde ce que l\'on demande : une existence, une unicité, une majoration, un zéro de la dérivée ?', hint2: 'Le TVI donne une existence, la stricte monotonie donne l\'unicité, une borne sur $f\'$ donne une majoration des écarts.', solution: why
    }, CNT_TH[bon], faux.map((f) => CNT_TH[f]), faux.map((f) => CNT_MESS[f]));
  };

  const hypotheseCNT = () => {
    const a = rnd(1, 9), b = rnd(1, 5), TOUT = 'Toutes les hypothèses sont vérifiées';
    const I = `[${a - b} ; ${a + b}]`, J = `]${a - b} ; ${a + b}[`;
    const [th, f, bon, faux, why, mess] = pick([
      [r`le théorème des valeurs intermédiaires entre $${a - b}$ et $${a + b}$ (il existerait $c$ tel que $f(c) = 0$)`, r`la fonction $f(x) = \dfrac{1}{x - ${a}}$, qui vérifie $f(${a - b}) < 0 < f(${a + b})$`, r`$f$ est définie et continue sur $${I}$`, [r`$0$ est compris entre $f(${a - b})$ et $f(${a + b})$`, r`$${I}$ est un intervalle`, TOUT], r`$f$ n'est pas définie en $${a}$, qui appartient à $${I}$. Elle change de signe sans jamais s'annuler.`,
        [r`L'énoncé donne $f(${a - b}) < 0 < f(${a + b})$ : cette hypothèse est vérifiée.`, r`$${I}$ contient tous les réels compris entre ses bornes : c'est bien un intervalle. Cette hypothèse est vérifiée.`]],
      [r`le théorème de Rolle sur $${I}$ (il existerait $c$ tel que $f'(c) = 0$)`, r`la fonction $f(x) = |x - ${a}|$`, r`$f$ est dérivable sur $${J}$`, [r`$f$ est continue sur $${I}$`, r`$f(${a - b}) = f(${a + b})$`, TOUT], r`$f(${a - b}) = f(${a + b}) = ${b}$ et $f$ est continue, mais elle n'est pas dérivable en $${a}$. Ailleurs, sa dérivée vaut $-1$ ou $1$ : elle ne s'annule pas.`,
        [r`La valeur absolue est continue sur $\mathbb{R}$, donc $f$ l'est sur $${I}$ : cette hypothèse est vérifiée.`, r`Calcule ces deux valeurs : elles sont égales à $${b}$ toutes les deux. Cette hypothèse est vérifiée.`]],
      [r`le théorème de Rolle sur $[0 ; ${a}]$ (il existerait $c \in\ ]0 ; ${a}[$ tel que $f'(c) = 0$)`, r`la fonction définie par $f(x) = x$ si $0 \le x < ${a}$ et $f(${a}) = 0$`, r`$f$ est continue sur $[0 ; ${a}]$`, [r`$f$ est dérivable sur $]0 ; ${a}[$`, r`$f(0) = f(${a})$`, TOUT], r`$f(x) \to ${a}$ quand $x$ tend vers $${a}$ par la gauche, alors que $f(${a}) = 0$ : $f$ n'est pas continue en $${a}$. Et $f'(x) = 1$ sur $]0 ; ${a}[$.`,
        [r`Sur $]0 ; ${a}[$, $f(x) = x$ : la fonction y est bien dérivable, de dérivée $1$.`, r`$f(0) = 0$ et l'énoncé donne $f(${a}) = 0$ : cette hypothèse est vérifiée.`]],
      [r`le théorème de Rolle sur $[0 ; ${a}]$ (il existerait $c \in\ ]0 ; ${a}[$ tel que $f'(c) = 0$)`, r`la fonction $f(x) = x^3 + ${b}x$`, r`$f(0) = f(${a})$`, [r`$f$ est continue sur $[0 ; ${a}]$`, r`$f$ est dérivable sur $]0 ; ${a}[$`, TOUT], r`$f$ est un polynôme : elle est continue et dérivable partout. Mais $f(0) = 0$ et $f(${a}) = ${a ** 3 + a * b}$. Et $f'(x) = 3x^2 + ${b}$ ne s'annule pas.`,
        [r`$f$ est un polynôme : elle est continue partout. Cette hypothèse est vérifiée.`, r`$f$ est un polynôme : elle est dérivable partout. Cette hypothèse est vérifiée.`]],
      [r`le théorème des bornes atteintes sur $]0 ; ${a}]$ (la fonction serait bornée)`, r`la fonction $f(x) = \dfrac{${b}}{x}$`, r`L'ensemble $]0 ; ${a}]$ est un segment`, [r`$f$ est continue sur $]0 ; ${a}]$`, r`$]0 ; ${a}]$ est un intervalle`, TOUT], r`$]0 ; ${a}]$ n'est pas un segment, car $0$ n'y est pas. La fonction est continue, mais tend vers $+\infty$ en $0$ : elle n'est pas bornée.`,
        [r`$f$ est un quotient dont le dénominateur ne s'annule pas sur $]0 ; ${a}]$ : elle y est continue.`, r`$]0 ; ${a}]$ contient tous les réels compris entre deux de ses points : c'est un intervalle. Cette hypothèse est vérifiée.`]],
      [r`le résultat « si $f' = 0$ sur un intervalle, alors $f$ est constante »`, r`la fonction définie sur $\mathbb{R}^*$ par $f(x) = ${a}$ si $x > 0$ et $f(x) = -${a}$ si $x < 0$`, r`$f$ est définie sur un intervalle`, [r`$f$ est dérivable en tout point où elle est définie`, r`$f'(x) = 0$ en tout point où $f$ est définie`, TOUT], r`$\mathbb{R}^*$ n'est pas un intervalle : il contient $-1$ et $1$, mais pas $0$. $f$ est constante sur chacun des deux morceaux seulement.`,
        [r`Autour de chaque réel non nul, $f$ est constante : elle y est donc dérivable. Cette hypothèse est vérifiée.`, r`Autour de chaque réel non nul, $f$ est constante : sa dérivée y est nulle. Cette hypothèse est vérifiée.`]]
    ]);
    return qcm({
      title: 'Quelle hypothèse n\'est pas vérifiée ?', skill: 'Vérifier les hypothèses d\'un théorème',
      statement: r`On voudrait appliquer ${th} à ${f}. La conclusion est pourtant fausse.

**Quelle hypothèse n'est pas vérifiée ?**`,
      hint1: 'Écris l\'énoncé complet du théorème, puis teste chaque hypothèse sur la fonction.', hint2: 'Trace rapidement l\'allure de la courbe : où pose-t-elle problème ?', solution: why
    }, bon, faux, [...mess, r`Si toutes les hypothèses étaient vérifiées, la conclusion du théorème serait vraie. Or l'énoncé dit qu'elle est fausse.`]);
  };

  const erreurCNT = () => {
    const a = rnd(2, 6), b = rnd(1, 9, [a]);
    return fautive(Object.assign({ titre: 'Trouver l\'erreur : théorèmes d\'analyse', competence: 'Repérer un théorème mal appliqué', amorce: true }, pick([
      () => ({
        intro: r`On étudie les variations de $f(x) = \dfrac{1}{x}$ sur $E = [-${a} ; ${b}]$ privé de $0$.`, lignes: [r`$f(-${a}) = -${fr(1, a)}$ et $f(${b}) = ${fr(1, b)}$.`, r`$f$ est dérivable sur $E$ et $f'(x) = -\dfrac{1}{x^2}$.`, r`Donc $f'(x) < 0$ pour tout $x \in E$.`, r`La dérivée est strictement négative, donc $f$ est strictement décroissante sur $E$.`, r`Comme $-${a} < ${b}$, on en déduit $f(-${a}) > f(${b})$.`], fausse: 4,
        indice: r`Compare les deux valeurs calculées au début avec la conclusion.`, indice2: r`Le lien entre le signe de $f'$ et le sens de variation vient du théorème des accroissements finis. Sur quel type d'ensemble s'applique-t-il ?`, pourquoi: r`$E$ n'est pas un intervalle : il est coupé en $0$. Le signe de la dérivée ne donne les variations que sur un **intervalle**.`, correction: r`$f$ est strictement décroissante sur $[-${a} ; 0[$ et sur $]0 ; ${b}]$, mais pas sur leur réunion : $f(-${a}) < 0 < f(${b})$.`
      }),
      () => ({
        intro: r`Soit $f(x) = x^3 + ${b}x$ sur $\mathbb{R}$. On a $f(1) = ${1 + b}$, et on cherche $(f^{-1})'(${1 + b})$.`, lignes: [r`$f'(x) = 3x^2 + ${b} > 0$ et $f$ est continue, de limites $\pm\infty$ en $\pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`, r`$f'$ ne s'annule pas, donc $f^{-1}$ est dérivable et $(f^{-1})'(${1 + b}) = \dfrac{1}{f'(${1 + b})}$.`, r`Donc $(f^{-1})'(${1 + b}) = \dfrac{1}{${3 * (1 + b) ** 2 + b}}$.`], fausse: 2,
        indice: r`Dérive l'égalité $f^{-1}(f(x)) = x$.`, indice2: r`En quel point faut-il calculer $f'$ : en $${1 + b}$, ou en son antécédent ?`, pourquoi: r`La formule est $(f^{-1})'(y) = \dfrac{1}{f'\left(f^{-1}(y)\right)}$ : on calcule $f'$ en l'**antécédent** de $${1 + b}$, qui est $1$.`, correction: r`$f^{-1}(${1 + b}) = 1$ et $f'(1) = ${3 + b}$. Donc $(f^{-1})'(${1 + b}) = \dfrac{1}{${3 + b}}$.`
      }),
      () => ({
        intro: r`On veut calculer $\arcsin\left(\sin\dfrac{${b + 10}\pi}{${b + 10 + a}}\right)$. On note $x = \dfrac{${b + 10}\pi}{${b + 10 + a}}$.`, lignes: [r`$\dfrac{\pi}{2} < x < \pi$.`, r`$\sin x \in [-1 ; 1]$, donc $\arcsin(\sin x)$ existe.`, r`$\arcsin$ est la réciproque de $\sin$, donc $\arcsin(\sin x) = x$.`, r`Le résultat est donc $\dfrac{${b + 10}\pi}{${b + 10 + a}}$.`], fausse: 3,
        indice: r`Dans quel intervalle se trouvent toujours les valeurs de $\arcsin$ ?`, indice2: r`$\arcsin$ est la réciproque de $\sin$ **restreinte** à $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$.`, pourquoi: r`$\arcsin(\sin x) = x$ seulement si $x \in \left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$, ce qui n'est pas le cas ici.`, correction: r`$\sin x = \sin(\pi - x)$ et $\pi - x = \dfrac{${a}\pi}{${b + 10 + a}}$ est dans le bon intervalle. Le résultat est $\dfrac{${a}\pi}{${b + 10 + a}}$.`
      }),
      () => ({
        intro: r`On étudie les zéros de $f(x) = x^3 - ${a * a}x$ sur $[-${a + 1} ; ${a + 1}]$.`, lignes: [r`$f$ est continue sur $[-${a + 1} ; ${a + 1}]$.`, r`$f(-${a + 1}) = -${(a + 1) ** 3 - a * a * (a + 1)} < 0$ et $f(${a + 1}) = ${(a + 1) ** 3 - a * a * (a + 1)} > 0$.`, r`D'après le théorème des valeurs intermédiaires, $f$ s'annule donc exactement une fois.`, r`La courbe de $f$ coupe donc l'axe des abscisses en un seul point.`], fausse: 3,
        indice: r`Factorise $f(x)$.`, indice2: 'Que dit exactement la conclusion du TVI ?', pourquoi: r`Le TVI donne **au moins** un zéro, pas l'unicité. Il faudrait que $f$ soit strictement monotone.`, correction: r`$f(x) = x(x - ${a})(x + ${a})$ s'annule trois fois : en $-${a}$, $0$ et $${a}$.`
      }),
      () => ({
        intro: r`On cherche les extremums de $f(x) = (x - ${a})^3 + ${b}$ sur $\mathbb{R}$.`, lignes: [r`$f$ est dérivable et $f'(x) = 3(x - ${a})^2$.`, r`$f'(x) = 0$ si et seulement si $x = ${a}$.`, r`Donc $f$ a un extremum local en $${a}$.`, r`La valeur de cet extremum est $f(${a}) = ${b}$.`], fausse: 3,
        indice: r`Quel est le signe de $f'$ de chaque côté de $${a}$ ?`, indice2: r`« $f'(c) = 0$ » est une condition nécessaire pour un extremum. Est-elle suffisante ?`, pourquoi: r`$f'$ s'annule en $${a}$ **sans changer de signe** : il n'y a pas d'extremum.`, correction: r`$f' \ge 0$ et ne s'annule qu'en un point : $f$ est strictement croissante sur $\mathbb{R}$ et n'a aucun extremum.`
      }),
      () => ({
        intro: r`On cherche la limite de $\dfrac{x^2 + ${a}}{x + ${b}}$ quand $x \to 0$.`, lignes: [r`Le quotient des dérivées est $\dfrac{2x}{1}$.`, r`$\dfrac{2x}{1} \to 0$ quand $x \to 0$.`, r`D'après la règle de L'Hôpital, la limite cherchée est $0$.`, r`Près de $0$, ce quotient est donc aussi petit qu'on veut.`], fausse: 3,
        indice: r`Calcule directement la valeur du quotient en $0$.`, indice2: r`La règle de L'Hôpital demande une forme $\dfrac{0}{0}$.`, pourquoi: r`En $0$, le numérateur vaut $${a}$ et le dénominateur $${b}$ : ce n'est pas une forme $\dfrac{0}{0}$, la règle ne s'applique pas.`, correction: r`Le quotient est continu en $0$ : sa limite est $${fr(a, b)}$.`
      }),
      () => ({
        intro: r`On pose $h(x) = \arctan x + \arctan\dfrac{1}{x}$ pour $x \neq 0$.`, lignes: [r`$h'(x) = \dfrac{1}{1 + x^2} - \dfrac{1}{x^2} \times \dfrac{1}{1 + \frac{1}{x^2}} = 0$.`, r`$h(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$.`, r`$h$ est donc constante sur $\mathbb{R}^*$.`, r`En particulier, $h(-${a}) = \dfrac{\pi}{2}$.`], fausse: 3,
        indice: r`Quel est le signe de $h(-${a})$ ?`, indice2: r`Une dérivée nulle donne une fonction constante sur un **intervalle**.`, pourquoi: r`$\mathbb{R}^*$ n'est pas un intervalle : $h$ est constante sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$, mais pas avec la même valeur.`, correction: r`$h$ est impaire, donc $h(x) = -\dfrac{\pi}{2}$ pour $x < 0$ : $h(-${a}) = -\dfrac{\pi}{2}$.`
      }),
      () => ({
        intro: r`On étudie $f(x) = ${a}x^2$ sur $\mathbb{R}$.`, lignes: [r`$f$ est continue sur $\mathbb{R}$.`, r`D'après le théorème de Heine, $f$ est uniformément continue sur chaque segment $[-n ; n]$.`, r`Tout réel appartient à l'un de ces segments, donc $f$ est uniformément continue sur $\mathbb{R}$.`, r`Il existe donc un même $\delta > 0$ qui convient pour $\varepsilon = 1$ en tout point de $\mathbb{R}$.`], fausse: 3,
        indice: r`Compare $f\left(n + \dfrac{1}{n}\right)$ et $f(n)$.`, indice2: r`Le nombre $\delta$ fourni par le théorème de Heine dépend du segment.`, pourquoi: r`Sur $[-n ; n]$, le $\delta$ associé à $\varepsilon$ devient de plus en plus petit quand $n$ augmente : aucun $\delta$ ne convient partout.`, correction: r`$f\left(n + \dfrac{1}{n}\right) - f(n) = ${2 * a} + \dfrac{${a}}{n^2} \ge ${2 * a}$, alors que $\dfrac{1}{n} \to 0$ : $f$ n'est pas uniformément continue sur $\mathbb{R}$.`
      })
    ])()));
  };

  const ordreCNT = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : existence d\'un point fixe', sujet: r`Soit $f : [0 ; 1] \to [0 ; 1]$ une fonction continue. On veut démontrer qu'il existe $c$ tel que $f(c) = c$.`,
      etapes: [r`On pose $g(x) = f(x) - x$. Cette fonction est continue sur $[0 ; 1]$.`, r`On calcule ses valeurs aux bornes : $g(0) = f(0)$ et $g(1) = f(1) - 1$.`, r`Comme $f$ est à valeurs dans $[0 ; 1]$, on a donc $g(0) \ge 0$ et $g(1) \le 0$.`, r`D'après ces signes et le théorème des valeurs intermédiaires, il existe $c \in [0 ; 1]$ tel que $g(c) = 0$.`, r`Cela signifie $f(c) = c$.`],
      retenir: r`Pour résoudre $f(x) = x$, on étudie $f(x) - x$ : on se ramène à un zéro.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : encadrement de ln(1 + x)', sujet: r`Soit $x > 0$. On veut démontrer que $\dfrac{x}{1 + x} < \ln(1 + x) < x$.`,
      etapes: [r`On pose $f(t) = \ln(1 + t)$ sur $[0 ; x]$. Elle est continue et dérivable, avec $f'(t) = \dfrac{1}{1 + t}$.`, r`Le théorème des accroissements finis donne $c \in\ ]0 ; x[$ tel que $f(x) - f(0) = f'(c)\,x$.`, r`Comme $f(0) = 0$, cette égalité s'écrit $\ln(1 + x) = \dfrac{x}{1 + c}$.`, r`Or $0 < c < x$. On encadre le dénominateur de ce dernier quotient : $1 < 1 + c < 1 + x$, donc $\dfrac{1}{1 + x} < \dfrac{1}{1 + c} < 1$.`, r`On multiplie ce dernier encadrement par $x > 0$ et on reconnaît $\ln(1 + x)$ au milieu.`],
      retenir: r`Le TAF transforme une différence en $f'(c)\,x$. Un encadrement de $c$ donne ensuite un encadrement du résultat.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : du théorème de Rolle au TAF', sujet: r`$f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`,
      etapes: [r`On note $\tau = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde.`, r`On pose $g(x) = f(x) - \tau(x - a)$, qui est continue sur $[a ; b]$ et dérivable sur $]a ; b[$.`, r`On calcule $g(a) = f(a)$ et $g(b) = f(b) - \big(f(b) - f(a)\big) = f(a)$.`, r`Puisque $g(a) = g(b)$, le théorème de Rolle donne $c \in\ ]a ; b[$ tel que $g'(c) = 0$.`, r`Or $g'(c) = f'(c) - \tau$. Donc $f'(c) = \tau$, ce qui est le résultat voulu.`],
      retenir: r`On soustrait à $f$ une fonction affine pour égaliser les valeurs aux deux bornes, puis on applique Rolle.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : théorème de Rolle', sujet: r`$f$ est continue sur $[a ; b]$, dérivable sur $]a ; b[$, non constante, et $f(a) = f(b)$. On veut démontrer que $f'$ s'annule sur $]a ; b[$.`,
      etapes: [r`$f$ est continue sur un segment : elle y atteint son minimum $m$ et son maximum $M$.`, r`Comme $f$ n'est pas constante, $m$ ou $M$ est différent de la valeur commune $f(a) = f(b)$.`, r`Cet extremum n'est donc pas atteint en $a$ ni en $b$ : il est atteint en un point $c$ de $]a ; b[$.`, r`En ce point intérieur, les taux d'accroissement à gauche et à droite sont de signes contraires.`, r`En passant à la limite, on obtient $f'(c) \le 0$ et $f'(c) \ge 0$, donc $f'(c) = 0$.`],
      retenir: r`La continuité sur le segment donne l'extremum ; $f(a) = f(b)$ le place à l'intérieur ; la dérivabilité permet de conclure.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : dérivée positive et croissance', sujet: r`$f$ est dérivable sur un intervalle $I$ et $f' \ge 0$. On veut démontrer que $f$ est croissante.`,
      etapes: [r`Soient $x$ et $y$ dans $I$ avec $x < y$.`, r`Comme $I$ est un intervalle, il contient tout le segment $[x ; y]$ : $f$ y est continue, et dérivable sur $]x ; y[$.`, r`On peut donc appliquer le théorème des accroissements finis : il existe $c \in\ ]x ; y[$ tel que $f(y) - f(x) = f'(c)(y - x)$.`, r`Dans ce produit, $f'(c) \ge 0$ et $y - x > 0$, donc $f(y) - f(x) \ge 0$.`, r`On a montré que $x < y$ entraîne $f(x) \le f(y)$ : $f$ est croissante.`],
      retenir: r`L'hypothèse « intervalle » sert à la deuxième étape. Sans elle, le résultat est faux : $-\frac{1}{x}$ a une dérivée positive sur $\mathbb{R}^*$, mais n'y est pas croissante.`
    })
  ])();

  const convexeCNT = () => {
    const u = rnd(-4, 2), v = u + 2 * rnd(1, 3), k = rnd(-9, 9), b = -2 * (u + v), c = 6 * u * v; // f'' = 12(x - u)(x - v)
    const f = lin([[1, 'x^4'], [b, 'x^3'], [c, 'x^2'], [k, 'x']]), sens = rnd(0, 1);
    return exo({
      title: 'Intervalle où une fonction est concave', skill: 'Étudier la convexité avec la dérivée seconde', answerType: 'intervalle',
      statement: r`Soit $f(x) = ${sens ? f : lin([[-1, 'x^4'], [-b, 'x^3'], [-c, 'x^2'], [k, 'x']])}$ sur $\mathbb{R}$.

**Quel est le plus grand intervalle fermé et borné sur lequel $f$ est ${sens ? 'concave' : 'convexe'} ?**

*Donner un intervalle.*`,
      answer: `[${u} ; ${v}]`, placeholder: 'Ex. : [-3 ; 5]',
      hint1: r`Calcule $f''(x)$ et étudie son signe.`, hint2: r`$f$ est ${sens ? r`concave quand $f'' \le 0$` : r`convexe quand $f'' \ge 0$`}. Mets $${sens ? '' : '-'}12$ en facteur dans $f''(x)$.`,
      solution: r`$f'(x) = ${lin([[sens ? 4 : -4, 'x^3'], [(sens ? 3 : -3) * b, 'x^2'], [(sens ? 2 : -2) * c, 'x'], [k, '']])}$ et $f''(x) = ${lin([[sens ? 12 : -12, 'x^2'], [(sens ? 6 : -6) * b, 'x'], [(sens ? 2 : -2) * c, '']])} = ${sens ? '' : '-'}12(${lin([[1, 'x^2'], [-(u + v), 'x'], [u * v, '']])})$.

Le trinôme $${lin([[1, 'x^2'], [-(u + v), 'x'], [u * v, '']])}$ a pour racines $${u}$ et $${v}$ : il est négatif entre ses racines.

Donc $f'' ${sens ? r`\le` : r`\ge`} 0$ exactement sur $[${u} ; ${v}]$ : c'est l'intervalle cherché. Aux points d'abscisses $${u}$ et $${v}$, la courbe a un point d'inflexion.`
    });
  };

  const lipschitzCNT = () => {
    const a = rnd(1, 4), b = a + rnd(1, 4), eps = pick([[1, 10], [1, 100], [1, 5]]);
    const [f, I, K, why] = pick([
      [`x^2`, `[-${a} ; ${b}]`, [2 * b, 1], r`$|f'(x)| = 2|x|$, dont le maximum sur $[-${a} ; ${b}]$ est $${2 * b}$, atteint en $${b}$`],
      [r`\sqrt{x}`, `[${a * a} ; ${b * b}]`, [1, 2 * a], r`$|f'(x)| = \dfrac{1}{2\sqrt{x}}$ est décroissante : son maximum est atteint en $${a * a}$ et vaut $${fr(1, 2 * a)}$`],
      [r`\dfrac{1}{x}`, `[${a} ; ${b}]`, [1, a * a], r`$|f'(x)| = \dfrac{1}{x^2}$ est décroissante : son maximum est atteint en $${a}$ et vaut $${fr(1, a * a)}$`],
      [`x^3`, `[-${b} ; ${a}]`, [3 * b * b, 1], r`$|f'(x)| = 3x^2$, dont le maximum sur $[-${b} ; ${a}]$ est $${3 * b * b}$, atteint en $-${b}$`]
    ]);
    return exo({
      title: 'Continuité uniforme : un δ valable partout', skill: 'Prouver la continuité uniforme avec les accroissements finis',
      statement: r`Soit $f(x) = ${f}$ sur $I = ${I}$. On note $K$ le maximum de $|f'|$ sur $I$ et on prend $\varepsilon = ${nb(eps[0] / eps[1])}$.

L'inégalité des accroissements finis fournit $\delta = \dfrac{\varepsilon}{K}$ tel que, pour **tous** $x, y \in I$, $|x - y| \le \delta$ entraîne $|f(x) - f(y)| \le \varepsilon$. **Combien vaut ce $\delta$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(eps[0] * K[1], eps[1] * K[0]), placeholder: 'Ex. : 1/40',
      hint1: r`Calcule $f'(x)$ et cherche où $|f'|$ est la plus grande sur $I$.`, hint2: r`$|f(x) - f(y)| \le K|x - y|$.`,
      solution: r`${why}. Donc $K = ${fr(...K)}$.

D'après l'inégalité des accroissements finis, $|f(x) - f(y)| \le ${fr(...K)}\,|x - y|$ pour tous $x, y \in I$.${K[0] === 1 && K[1] === 1 ? '' : ''}

Il suffit que $|x - y| \le \dfrac{\varepsilon}{K} = ${fr(eps[0] * K[1], eps[1] * K[0])}$. Ce $\delta$ ne dépend pas de $x$ ni de $y$ : $f$ est uniformément continue sur $I$.`
    });
  };

  const arctanCNT = () => {
    const [a, b, k] = pick([[[1, 2], [1, 3], 1], [[2, 1], [3, 1], 3], [[1, 4], [3, 5], 1], [[1, 5], [2, 3], 1], [[1, 7], [3, 4], 1], [[5, 1], [3, 2], 3], [[4, 1], [5, 3], 3], [[1, 6], [5, 7], 1], [[7, 1], [4, 3], 3]]), s = pick([1, 1, -1]);
    const A = fr(s * a[0], a[1]), B = fr(s * b[0], b[1]), som = [a[0] * b[1] + b[0] * a[1], a[1] * b[1]], pro = [a[0] * b[0], a[1] * b[1]], un = [pro[1] - pro[0], pro[1]];
    const rep = `${s < 0 ? '-' : ''}${k === 1 ? '' : '3'}`;
    return exo({
      title: 'Somme de deux arctangentes', skill: 'Calculer avec arctan sans sortir du bon intervalle',
      statement: r`On pose $S = \arctan\left(${A}\right) + \arctan\left(${B}\right)$.

**Quelle est la valeur exacte de $S$ ?**

*Donner un multiple de $\pi$, par exemple 2π/3.*`,
      answer: `${rep}π/4`, placeholder: 'Ex. : 2π/3',
      hint1: r`Calcule $\tan S$ avec la formule $\tan(u + v) = \dfrac{\tan u + \tan v}{1 - \tan u\tan v}$.`, hint2: r`$\tan S$ ne suffit pas pour trouver $S$ : encadre aussi $S$, en comparant les deux nombres à $1$ en valeur absolue.`,
      solution: r`$\tan S = \dfrac{${fr(s * som[0], som[1])}}{1 - ${fr(...pro)}} = \dfrac{${fr(s * som[0], som[1])}}{${fr(...un)}} = ${som[0] * s === un[0] ? 1 : -1}$.

${k === 1 ? r`Les deux nombres sont strictement compris entre $${s > 0 ? 0 : -1}$ et $${s > 0 ? 1 : 0}$, donc chaque arctangente est entre $${s > 0 ? 0 : r`-\frac{\pi}{4}`}$ et $${s > 0 ? r`\frac{\pi}{4}` : 0}$, et $S \in \left]${s > 0 ? 0 : r`-\frac{\pi}{2}`} ; ${s > 0 ? r`\frac{\pi}{2}` : 0}\right[$.` : r`Les deux nombres sont ${s > 0 ? 'supérieurs à $1$' : 'inférieurs à $-1$'}, donc chaque arctangente est entre $${s > 0 ? r`\frac{\pi}{4}` : r`-\frac{\pi}{2}`}$ et $${s > 0 ? r`\frac{\pi}{2}` : r`-\frac{\pi}{4}`}$, et $S \in \left]${s > 0 ? r`\frac{\pi}{2}` : r`-\pi`} ; ${s > 0 ? r`\pi` : r`-\frac{\pi}{2}`}\right[$.`}

Dans cet intervalle, le seul réel dont la tangente vaut $${som[0] * s === un[0] ? 1 : -1}$ est $S = ${s < 0 ? '-' : ''}\dfrac{${k === 1 ? '' : 3}\pi}{4}$.`
    });
  };

  const jensenCNT = () => {
    const n = rnd(3, 5), m = rnd(2, 6), S = n * m, noms = ['a', 'b', 'c', 'd', 'e'].slice(0, n), som = (f) => noms.map(f).join(' + ');
    const [e, mot, res, g, why] = pick([
      [som((x) => `${x}^2`), 'minimale', [S * m, 1], 'x^2', r`$f(x) = x^2$ est convexe`],
      [som((x) => r`\dfrac{1}{${x}}`), 'minimale', [n, m], r`\frac{1}{x}`, r`$f(x) = \frac{1}{x}$ est convexe sur $]0 ; +\infty[$`],
      [som((x) => `${x}^3`), 'minimale', [n * m ** 3, 1], 'x^3', r`$f(x) = x^3$ est convexe sur $]0 ; +\infty[$`],
      [noms.join(''), 'maximale', [m ** n, 1], null, '']
    ]);
    return exo({
      title: 'Valeur extrême par convexité', skill: 'Utiliser l\'inégalité de Jensen',
      statement: r`Les réels ${noms.slice(0, -1).map((x) => `$${x}$`).join(', ')} et $${noms[n - 1]}$ sont strictement positifs et leur somme vaut $${S}$.

**Quelle est la valeur ${mot} de $${e}$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...res), placeholder: 'Ex. : 27 ou 9/4',
      hint1: g ? r`Reconnais une somme de la forme $${som((x) => `f(${x})`)}$ avec une fonction $f$ convexe.` : 'Passe au logarithme pour transformer le produit en somme.', hint2: g ? r`Inégalité de Jensen, avec des coefficients tous égaux à $\frac{1}{${n}}$ : $f\left(\frac{${noms.join(' + ')}}{${n}}\right) \le \frac{${som((x) => `f(${x})`)}}{${n}}$.` : r`La fonction $\ln$ est concave : compare $\frac{${som((x) => `\\ln ${x}`)}}{${n}}$ et $\ln\left(\frac{${noms.join(' + ')}}{${n}}\right)$.`,
      solution: g ? r`${why}. L'inégalité de Jensen avec $${n}$ coefficients égaux à $\frac{1}{${n}}$ donne $f\left(\dfrac{${S}}{${n}}\right) \le \dfrac{1}{${n}}\left(${e}\right)$.

Donc $${e} \ge ${n}f(${m}) = ${fr(...res)}$. Il y a égalité quand tous les nombres valent $${m}$ : ce minimum est atteint.` : r`La fonction $\ln$ est concave, donc $\dfrac{${som((x) => `\\ln ${x}`)}}{${n}} \le \ln\left(\dfrac{${S}}{${n}}\right) = \ln ${m}$.

Ainsi $\ln(${e}) \le ${n}\ln ${m}$, soit $${e} \le ${m}^${n} = ${res[0]}$. Il y a égalité quand tous les nombres valent $${m}$ : ce maximum est atteint.`
    });
  };

  const troisCNT = () => {
    const a = rnd(1, 4), b = rnd(-9, 9), k = 2 * a ** 3;
    return exo({
      title: 'Paramètre donnant trois solutions', skill: 'Combiner variations et valeurs intermédiaires', answerType: 'intervalle',
      statement: r`Soit $k$ un réel. On considère l'équation $${lin([[1, 'x^3'], [-3 * a * a, 'x'], [b, '']])} = k$, d'inconnue $x \in \mathbb{R}$.

**Pour quelles valeurs de $k$ a-t-elle exactement trois solutions distinctes ?**

*Donner un intervalle.*`,
      answer: `]${b - k} ; ${b + k}[`, placeholder: 'Ex. : ]-3 ; 5[',
      hint1: r`Dresse le tableau de variations du membre de gauche.`, hint2: r`La dérivée s'annule en $-${a}$ et en $${a}$. Calcule le maximum local et le minimum local.`,
      solution: r`On pose $f(x) = ${lin([[1, 'x^3'], [-3 * a * a, 'x'], [b, '']])}$. $f'(x) = 3(x - ${a})(x + ${a})$ : $f$ croît sur $]-\infty ; -${a}]$, décroît sur $[-${a} ; ${a}]$, puis croît sur $[${a} ; +\infty[$.

$f(-${a}) = ${b + k}$ est un maximum local et $f(${a}) = ${b - k}$ un minimum local. De plus, $f$ tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$.

Sur chacun des trois intervalles, $f$ est continue et strictement monotone : elle y prend chaque valeur une fois au plus. La valeur $k$ est prise trois fois, en des points distincts, si et seulement si $${b - k} < k < ${b + k}$.

Pour $k = ${b - k}$ ou $k = ${b + k}$, il n'y a que deux solutions.`
    });
  };

  Object.assign(G, {
    'complement_L1-CNT'(tier) {
      return tire(tier, {
        1: [continueCNT, cotesCNT, domaineCNT, jugerCNT, dichotomieCNT],
        2: [deltaCNT, encadreCNT, raccordCNT, dichotomieCNT, ordreCNT, jugerCNT],
        3: [leibnizCNT, theoremeCNT, hypotheseCNT, erreurCNT, ordreCNT, convexeCNT, jugerCNT],
        4: [lipschitzCNT, arctanCNT, jensenCNT, troisCNT, ordreCNT]
      });
    }
  });

  // ===================================================================== L1-TAY : formules de Taylor, développements limités
  const facto = (n) => (n < 2 ? 1 : n * facto(n - 1));
  const qa = (x, y) => red(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), qm = (x, y) => red(x[0] * y[0], x[1] * y[1]);
  /** Polynôme à coefficients [p, q], par puissances croissantes : en LaTeX, puis à saisir */
  const polyL = (cs, v = 'x') => {
    let s = '';
    cs.forEach(([p, q], k) => { if (!p) return; const m = k ? (k === 1 ? v : `${v}^${k}`) : '', c = Math.abs(p) === q && m ? '' : fr(Math.abs(p), q); s += s ? (p < 0 ? ' - ' : ' + ') + c + m : (p < 0 ? '-' : '') + c + m; });
    return s || '0';
  };
  const polyS = (cs) => {
    let s = '';
    cs.forEach(([p, q], k) => { if (!p) return; const m = k ? (k === 1 ? 'x' : `x^${k}`) : '', a = Math.abs(p), c = m ? (a === 1 ? m : a + m) + (q > 1 ? '/' + q : '') : ft(a, q); s += s ? (p < 0 ? ' - ' : ' + ') + c : (p < 0 ? '-' : '') + c; });
    return s || '0';
  };
  const axT = (a, v = 'x') => (a === 1 ? v : a === -1 ? `-${v}` : a + v);
  /** Fonctions usuelles composées avec u = ax : écriture et coefficients jusqu'à l'ordre 5 */
  const USUELS = {
    exp: { t: (a) => `e^{${axT(a)}}`, c: (k) => [1, facto(k)], u: 'e^u', g: r`\dfrac{u^k}{k!}` },
    cos: { t: (a) => r`\cos(${axT(a)})`, c: (k) => (k % 2 ? [0, 1] : [k % 4 ? -1 : 1, facto(k)]), u: r`\cos u`, g: r`(-1)^p\dfrac{u^{2p}}{(2p)!}` },
    sin: { t: (a) => r`\sin(${axT(a)})`, c: (k) => (k % 2 ? [k % 4 === 1 ? 1 : -1, facto(k)] : [0, 1]), u: r`\sin u`, g: r`(-1)^p\dfrac{u^{2p+1}}{(2p+1)!}` },
    ln: { t: (a) => r`\ln(1 ${a < 0 ? '-' : '+'} ${axT(Math.abs(a))})`, c: (k) => (k ? [k % 2 ? 1 : -1, k] : [0, 1]), u: r`\ln(1 + u)`, g: r`(-1)^{k-1}\dfrac{u^k}{k}` },
    inv: { t: (a) => r`\dfrac{1}{1 ${a < 0 ? '+' : '-'} ${axT(Math.abs(a))}}`, c: () => [1, 1], u: r`\dfrac{1}{1 - u}`, g: 'u^k' },
    arctan: { t: (a) => r`\arctan(${axT(a)})`, c: (k) => (k % 2 ? [k % 4 === 1 ? 1 : -1, k] : [0, 1]), u: r`\arctan u`, g: r`(-1)^p\dfrac{u^{2p+1}}{2p+1}` }
  };

  const coefTAY = () => {
    const f = USUELS[pick(['exp', 'cos', 'sin', 'ln', 'inv', 'arctan'])], a = rnd(-3, 3, [0, 1]); let k; do k = rnd(2, 5); while (!f.c(k)[0]);
    const c = qm(f.c(k), [a ** k, 1]);
    return exo({
      title: 'Un coefficient dans un développement limité', skill: 'Composer un DL usuel avec ax',
      statement: r`Soit $f(x) = ${f.t(a)}$.

**Quel est le coefficient de $x^${k}$ dans le développement limité de $f$ en $0$ à l'ordre $${k}$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Ex. : -4/3',
      hint1: r`Pose $u = ${axT(a)}$, qui tend vers $0$. De quel DL usuel s'agit-il ?`, hint2: r`Le terme général du DL de $${f.u}$ est $${f.g}$. Remplace $u$ par $${axT(a)}$, sans oublier la puissance de $${a}$.`,
      solution: r`On pose $u = ${axT(a)}$, qui tend vers $0$ avec $x$. Dans le DL de $${f.u}$, le terme en $u^${k}$ est $${polyL([...Array(k).fill([0, 1]), f.c(k)], 'u')}$.

Or $u^${k} = ${par(a)}^${k}\,x^${k} = ${lin([[a ** k, `x^${k}`]])}$. Le coefficient cherché est donc $${fr(...f.c(k))} \times ${par(a ** k)} = ${fr(...c)}$.`
    });
  };

  const deriveeTAY = () => {
    const k = rnd(2, 4), cs = Array.from({ length: k + 1 }, () => pick([[rnd(-5, 5), 1], [rnd(-5, 5, [0]), pick([2, 3, 4, 6])]])).map((x) => red(...x)); cs[k] = red(rnd(-7, 7, [0]), pick([2, 3, 4, 5, 6]));
    const v = qm(cs[k], [facto(k), 1]), D = `f${k === 2 ? "''" : k === 3 ? "'''" : '^{(4)}'}(0)`;
    return exo({
      title: 'Lire une dérivée dans un développement limité', skill: 'Relier DL et dérivées successives',
      statement: r`$f$ est de classe $C^{\infty}$ sur $\mathbb{R}$ et, quand $x \to 0$ :

$$f(x) = ${polyL(cs)} + o(x^${k}).$$

**Combien vaut $${D}$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...v), placeholder: 'Ex. : 15/2',
      hint1: r`Écris la formule de Taylor-Young pour $f$ en $0$, puis compare avec ce DL.`, hint2: r`La partie régulière est unique : le coefficient de $x^${k}$ est $\dfrac{${D}}{${k}!}$.`,
      solution: r`$f$ est de classe $C^{\infty}$, donc la formule de Taylor-Young s'applique : le coefficient de $x^${k}$ est $\dfrac{${D}}{${k}!}$.

Par unicité de la partie régulière, $\dfrac{${D}}{${facto(k)}} = ${fr(...cs[k])}$. Donc $${D} = ${facto(k)} \times ${cs[k][0] < 0 ? `\\left(${fr(...cs[k])}\\right)` : fr(...cs[k])} = ${fr(...v)}$.`
    });
  };

  const courbeTAY = () => {
    const a1 = pick([1, -1, 2, -2, 0.5, -0.5]), a0 = rnd(-1, 2, [0, a1]), a2 = pick([0.5, -0.5, 0.25, -0.25]), F = (x) => red(4 * x, 4), T = (c, d, e) => `$f(x) = ${polyL([F(c), F(d), F(e)])} + o(x^2)$`;
    const fig = repere({
      x: [-2, 2], y: [-5, 6], ux: 70, uy: 24, titre: `Courbe d'une fonction f en trait plein et sa tangente au point d'abscisse 0 en tirets. Elles se touchent au point (0 ; ${vir(a0)}). La tangente passe aussi par le point (2 ; ${vir(a0 + 2 * a1)}). La courbe est ${a2 > 0 ? 'au-dessus' : 'en dessous'} de la tangente.`,
      corps: (X, Y) => courbe(X, Y, (x) => a0 + a1 * x + a2 * x * x, -2, 2) + `<line x1="${X(-2)}" y1="${Y(a0 - 2 * a1)}" x2="${X(2)}" y2="${Y(a0 + 2 * a1)}" stroke="${ROUGE}" stroke-width="1.8" stroke-dasharray="6 4"/>` + point(X, Y, 0, a0)
    });
    return qcm({
      title: 'Reconnaître un développement limité sur une courbe', skill: 'Lire la tangente et la position sur un graphique',
      statement: `La courbe d'une fonction $f$ (trait plein) et sa tangente au point d'abscisse $0$ (tirets) sont tracées ci-dessous.\n\n${fig}\n\n**Quel peut être le développement limité de $f$ en $0$ à l'ordre $2$ ?**`,
      hint1: r`Lis d'abord $f(0)$, puis la pente de la tangente.`, hint2: r`Le terme en $x^2$ a le signe de $f(x)$ moins l'ordonnée de la tangente : regarde quelle courbe est au-dessus.`,
      solution: r`La courbe et la tangente passent par $(0, ${fr(...F(a0))})$ : le terme constant est $${fr(...F(a0))}$.

La tangente passe aussi par $(2, ${fr(...F(a0 + 2 * a1))})$ : sa pente est $${fr(...F(a1))}$. C'est le coefficient de $x$.

La courbe est ${a2 > 0 ? 'au-dessus' : 'en dessous'} de sa tangente : le terme en $x^2$ est ${a2 > 0 ? 'positif' : 'négatif'}. Le seul DL possible est ${T(a0, a1, a2)}.`
    }, T(a0, a1, a2), [T(a0, a1, -a2), T(a0, -a1, a2), T(a1, a0, a2)], [
      r`Le signe du terme en $x^2$ donne la position par rapport à la tangente : avec ce développement, la courbe serait ${a2 > 0 ? 'en dessous' : 'au-dessus'} de sa tangente.`,
      r`Avec ce développement, la pente de la tangente serait $${fr(...F(-a1))}$. Sur la figure, la tangente ${a1 > 0 ? 'monte' : 'descend'} de gauche à droite.`,
      r`Avec ce développement, $f(0)$ serait égal à $${fr(...F(a1))}$. Lis sur la figure l'ordonnée du point d'abscisse $0$.`
    ]);
  };

  const TAY_BANQUE = [
    [r`$o(x^2) + o(x^3) = o(x^2)$`, true, r`La somme est négligeable devant $x^2$ : le $o(x^3)$ l'est aussi, à plus forte raison.`],
    [r`$x \times o(x^2) = o(x^3)$`, true, r`Si $\frac{g(x)}{x^2} \to 0$, alors $\frac{x\,g(x)}{x^3} \to 0$.`],
    [r`$x^4 = o(x^3)$`, true, r`$\frac{x^4}{x^3} = x \to 0$.`],
    [r`$o(x^2) \times o(x^3) = o(x^5)$`, true, r`Le quotient par $x^5$ est le produit de deux fonctions qui tendent vers $0$.`],
    [r`Si $f(x) = o(x^3)$, alors $f(x) = o(x^2)$.`, true, r`$\frac{f(x)}{x^2} = x \times \frac{f(x)}{x^3} \to 0$.`],
    [r`Si $f$ est paire et a un DL en $0$, les coefficients des puissances impaires sont nuls.`, true, r`On compare les DL de $f(x)$ et de $f(-x)$, et on utilise l'unicité.`],
    [r`Si $f(x) = 2 + 3x + o(x)$ et $f(0) = 2$, alors $f'(0) = 3$.`, true, r`$\frac{f(x) - 2}{x} = 3 + o(1) \to 3$.`],
    [r`$o(x^3) - o(x^3) = 0$`, false, r`Les deux $o(x^3)$ ne désignent pas la même fonction. Leur différence est un $o(x^3)$.`],
    [r`$o(x^2) = o(x^3)$`, false, r`$x^{5/2}$ (pour $x > 0$) est un $o(x^2)$, mais pas un $o(x^3)$.`],
    [r`Si $f(x) = o(x^2)$ et si $f$ est dérivable, alors $f'(x) = o(x)$.`, false, r`$f(x) = x^3\sin\frac{1}{x^2}$, avec $f(0) = 0$, est un $o(x^2)$. Mais $f'(x)$ contient $-2\cos\frac{1}{x^2}$, qui ne tend pas vers $0$.`],
    [r`$\frac{o(x^3)}{x} = o(x^3)$`, false, r`On obtient seulement $o(x^2)$ : une division par $x$ fait perdre un ordre.`],
    [r`Si $f$ a un DL à l'ordre $2$ en $0$, alors $f$ est deux fois dérivable en $0$.`, false, r`$f(x) = x^3\sin\frac{1}{x}$, avec $f(0) = 0$, est un $o(x^2)$, mais $f''(0)$ n'existe pas.`],
    [r`Pour obtenir le DL de $e^{\cos x}$ en $0$, on remplace $u$ par $\cos x$ dans le DL en $0$ de $e^u$.`, false, r`$\cos x \to 1$, et non $0$. On écrit $e^{\cos x} = e \times e^{\cos x - 1}$.`],
    [r`Si $f(x) \sim g(x)$, alors $f(x) - g(x) = 0$ près de $0$.`, false, r`$\sin x \sim x$, mais $\sin x - x \sim -\frac{x^3}{6}$.`]
  ];
  const jugerTAY = () => juger({
    titre: 'Règles de calcul avec les o : juger des affirmations', competence: 'Manipuler correctement les restes', sujet: r`Toutes les relations sont écrites quand $x \to 0$.`,
    indice: r`Traduis chaque $o(x^n)$ : c'est une fonction dont le quotient par $x^n$ tend vers $0$.`, indice2: r`Un $o(x^n)$ n'est pas une fonction précise : deux $o(x^n)$ écrits dans la même ligne peuvent être différents.`
  }, TAY_BANQUE);

  const pointTAY = () => {
    const cas = rnd(0, 2), s = rnd(2, 5), a = cas === 1 ? s * s : rnd(2, 6);
    const [f, c, dev] = [
      [r`\dfrac{1}{x}`, [1, a ** 3], r`$\dfrac{1}{${a} + h} = \dfrac{1}{${a}} \times \dfrac{1}{1 + \frac{h}{${a}}}$. Or $\dfrac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $\dfrac{1}{${a}} \times \dfrac{h^2}{${a * a}}$`],
      [r`\sqrt{x}`, [-1, 8 * s ** 3], r`$\sqrt{${a} + h} = ${s}\sqrt{1 + \frac{h}{${a}}}$. Or $\sqrt{1 + u} = 1 + \dfrac{u}{2} - \dfrac{u^2}{8} + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $-\dfrac{${s}}{8} \times \dfrac{h^2}{${a * a}}$`],
      [r`\ln x`, [-1, 2 * a * a], r`$\ln(${a} + h) = \ln ${a} + \ln\left(1 + \frac{h}{${a}}\right)$. Or $\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $-\dfrac{1}{2} \times \dfrac{h^2}{${a * a}}$`]
    ][cas];
    return exo({
      title: 'Développement limité ailleurs qu\'en 0', skill: 'Se ramener en 0 par translation',
      statement: r`Soit $f(x) = ${f}$. On pose $x = ${a} + h$ avec $h \to 0$ et on écrit $f(${a} + h) = a_0 + a_1h + a_2h^2 + o(h^2)$.

**Combien vaut $a_2$ ?**

*Donner une fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Ex. : -1/50',
      hint1: r`Fais apparaître un DL usuel en $0$ : mets $${a}$ en facteur dans $${a} + h$.`, hint2: r`Pose $u = \dfrac{h}{${a}}$, qui tend vers $0$.`,
      solution: r`${dev}.

Le coefficient cherché est $a_2 = ${fr(...c)}$.`
    });
  };

  const integreTAY = () => {
    const a = rnd(-3, 3, [0]), c = rnd(-3, 4), [g, k2] = pick([[`e^{${axT(a, 'x^2')}}`, [a * a, 2]], [r`\dfrac{1}{1 ${a < 0 ? '+' : '-'} ${axT(Math.abs(a), 'x^2')}}`, [a * a, 1]], [r`\ln(1 ${a < 0 ? '-' : '+'} ${axT(Math.abs(a), 'x^2')})`, [-a * a, 2], 0]]), k0 = g.startsWith('\\ln') ? [0, 1] : [1, 1];
    const cs = [k0, [0, 1], [a, 1], [0, 1], red(...k2)], F = [[c, 1]].concat(cs.map((x, k) => qm(x, [1, k + 1])));
    return exo({
      title: 'Intégrer un développement limité', skill: 'Obtenir un DL par intégration', answerType: 'developpement',
      statement: r`$F$ est la primitive sur un intervalle contenant $0$ de $f(x) = ${g}$, avec $F(0) = ${c}$.

**Quelle est la partie régulière du développement limité de $F$ en $0$ à l'ordre $5$ ?**

*Écrire seulement le polynôme, par exemple 2 + x - 4x^3/3.*`,
      answer: polyS(F), placeholder: 'Ex. : 2 + x - 4x^3/3',
      hint1: r`Écris d'abord le DL de $f$ à l'ordre $4$ en $0$.`, hint2: r`On intègre terme à terme, puis on ajoute la constante $F(0) = ${c}$.`,
      solution: r`On pose $u = ${axT(a, 'x^2')}$, qui tend vers $0$ : $f(x) = ${polyL(cs)} + o(x^4)$.

$f$ est continue près de $0$ : on peut intégrer ce DL terme à terme, en ajoutant $F(0) = ${c}$ :

$F(x) = ${polyL(F)} + o(x^5)$.`
    });
  };

  const majoreTAY = () => {
    const m = pick([2, 5, 10, 4]), [f, n, P, M, e, why] = pick([
      [r`\cos x`, 3, r`1 - \dfrac{x^2}{2}`, [1, 1], '', r`$f^{(4)} = \cos$ : son maximum est $1$, atteint en $0$. Le terme en $x^3$ du polynôme de Taylor est nul, on peut donc prendre $n = 3$`],
      [r`\sin x`, 4, r`x - \dfrac{x^3}{6}`, [1, 1], '', r`$f^{(5)} = \cos$ : son maximum est $1$, atteint en $0$. Le terme en $x^4$ du polynôme de Taylor est nul, on peut donc prendre $n = 4$`],
      ['e^{-x}', 2, r`1 - x + \dfrac{x^2}{2}`, [1, 1], '', r`$f'''(x) = -e^{-x}$ : le maximum de $|f'''|$ est $1$, atteint en $0$`],
      [r`\ln(1 + x)`, 2, r`x - \dfrac{x^2}{2}`, [2, 1], '', r`$f'''(x) = \dfrac{2}{(1 + x)^3}$ : son maximum est $2$, atteint en $0$`],
      [r`\sqrt{1 + x}`, 1, r`1 + \dfrac{x}{2}`, [1, 4], '', r`$|f''(x)| = \dfrac{1}{4(1 + x)^{3/2}}$ : son maximum est $\dfrac{1}{4}$, atteint en $0$`]
    ]), v = red(M[0], M[1] * facto(n + 1) * m ** (n + 1));
    return exo({
      title: 'Majorer une erreur avec Taylor-Lagrange', skill: 'Appliquer l\'inégalité de Taylor-Lagrange',
      statement: r`On remplace $f(x) = ${f}$ par $P(x) = ${P}$ pour $x = \dfrac{1}{${m}}$. $P$ est le polynôme de Taylor de $f$ en $0$ à l'ordre $n = ${n}$.

On note $M$ le maximum de $|f^{(${n + 1})}|$ sur $\left[0 ; \dfrac{1}{${m}}\right]$. **Quel majorant de l'erreur $\left|f\left(\frac{1}{${m}}\right) - P\left(\frac{1}{${m}}\right)\right|$ l'inégalité de Taylor-Lagrange donne-t-elle ?**

*Donner une fraction irréductible.*`,
      answer: ft(...v), placeholder: 'Ex. : 1/640',
      hint1: r`Calcule la dérivée d'ordre $${n + 1}$ de $f$, puis son maximum $M$ en valeur absolue.`, hint2: r`L'erreur est au plus $\dfrac{M\,x^{${n + 1}}}{${n + 1}!}$.`,
      solution: r`${why}. Donc $M = ${fr(...M)}$.

L'erreur est au plus $\dfrac{M\,x^{${n + 1}}}{${n + 1}!} = \dfrac{${fr(...M)}}{${facto(n + 1)}} \times \dfrac{1}{${m}^${n + 1}} = ${fr(...v)}$.`
    });
  };

  const ordreTAY = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : unicité de la partie régulière', sujet: r`On suppose que $f(x) = P(x) + o(x^n) = Q(x) + o(x^n)$ quand $x \to 0$, avec $P$ et $Q$ de degré au plus $n$. On veut démontrer que $P = Q$.`,
      etapes: [r`Par l'absurde, on suppose que $R = P - Q$ n'est pas le polynôme nul.`, r`On note $a_px^p$ son terme de plus bas degré, avec $a_p \neq 0$ et $p \le n$.`, r`Par différence des deux DL, $R(x) = o(x^n)$. Comme $p \le n$, on a aussi $R(x) = o(x^p)$, donc $\dfrac{R(x)}{x^p} \to 0$.`, r`Mais la définition de $a_px^p$ donne directement une autre limite : $\dfrac{R(x)}{x^p} \to a_p$.`, r`Par unicité de la limite, $a_p = 0$ : c'est une contradiction, donc $P = Q$.`],
      retenir: r`Dans un polynôme non nul, c'est le terme de plus bas degré qui commande près de $0$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : limite de la dérivée', sujet: r`$f$ est continue sur un intervalle $I$ et dérivable sur $I \setminus \{a\}$. On suppose que $f'(x) \to \ell$ quand $x \to a$. On veut démontrer que $f'(a) = \ell$.`,
      etapes: [r`Soit $x \in I$ avec $x \neq a$. $f$ est continue entre $a$ et $x$, et dérivable strictement entre $a$ et $x$.`, r`Le théorème des accroissements finis donne donc $c_x$ strictement entre $a$ et $x$ tel que $\dfrac{f(x) - f(a)}{x - a} = f'(c_x)$.`, r`Quand $x \to a$, ce point $c_x$ tend vers $a$ par encadrement, tout en restant différent de $a$.`, r`On peut alors composer avec l'hypothèse sur $f'$ : $f'(c_x) \to \ell$.`, r`Le taux d'accroissement de $f$ en $a$ tend donc vers $\ell$ : $f$ est dérivable en $a$ et $f'(a) = \ell$.`],
      retenir: r`La continuité **en $a$** est indispensable : elle permet d'appliquer le TAF sur un segment dont $a$ est une extrémité.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : hérédité de Taylor-Young', sujet: r`On suppose la formule de Taylor-Young vraie à l'ordre $n - 1$, avec $n \ge 2$. $f$ est $n$ fois dérivable en $0$ et $P$ est son polynôme de Taylor d'ordre $n$ en $0$. On veut démontrer que $f(x) - P(x) = o(x^n)$.`,
      etapes: [r`On pose $h = f - P$. On a $h(0) = 0$ et $h' = f' - P'$.`, r`Or $P'$ est le polynôme de Taylor de $f'$ à l'ordre $n - 1$. L'hypothèse de récurrence, appliquée à $f'$, donne $h'(x) = o(x^{n-1})$.`, r`Soit $\varepsilon > 0$. D'après cette relation, il existe $\delta > 0$ tel que $|h'(t)| \le \varepsilon|t|^{n-1}$ dès que $|t| \le \delta$.`, r`Pour $|x| \le \delta$, on a donc $|h'(t)| \le \varepsilon|x|^{n-1}$ pour tout $t$ entre $0$ et $x$.`, r`L'inégalité des accroissements finis entre $0$ et $x$ donne alors $|h(x) - h(0)| \le \varepsilon|x|^{n-1} \times |x|$.`, r`Comme $h(0) = 0$, on a obtenu $|h(x)| \le \varepsilon|x|^n$ pour $|x| \le \delta$ : c'est exactement $h(x) = o(x^n)$.`],
      retenir: r`On passe de $h'$ à $h$ avec les accroissements finis : on gagne ainsi un facteur $|x|$, donc un ordre.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : série de l\'exponentielle', sujet: r`Soit $x > 0$ fixé. On veut démontrer que $S_n = \displaystyle\sum_{k=0}^{n} \dfrac{x^k}{k!}$ tend vers $e^x$ quand $n \to +\infty$.`,
      etapes: [r`On remarque que $S_n$ est la valeur en $x$ du polynôme de Taylor de $\exp$ en $0$ à l'ordre $n$.`, r`On veut donc majorer un reste de Taylor. Toutes les dérivées de $\exp$ sont égales à $\exp$, et sont majorées par $e^x$ sur $[0 ; x]$.`, r`Avec cette majoration, l'inégalité de Taylor-Lagrange donne $|e^x - S_n| \le \dfrac{e^x\,x^{n+1}}{(n + 1)!}$.`, r`Dans ce majorant, $x$ est fixé et $\dfrac{x^{n+1}}{(n + 1)!} \to 0$ par croissances comparées.`, r`Par encadrement, $|e^x - S_n| \to 0$, donc $S_n \to e^x$.`],
      retenir: r`Ici c'est $n$ qui tend vers l'infini, avec $x$ fixé : Taylor-Young ne suffirait pas, car elle ne parle que de $x \to 0$.`
    })
  ])();

  const produitTAY = () => {
    const F = [[r`\sin x`, 1], [r`1 - \cos x`, 2], [r`\ln(1 + x)`, 1], ['e^x - 1', 1], [r`x - \sin x`, 3], ['e^x - 1 - x', 2], [r`\arctan x`, 1], [r`x - \ln(1 + x)`, 2]];
    const [f, g] = G.shuffle(F), n = rnd(4, 6), p = f[1], q = g[1], pw = (k) => (k === 1 ? 'x' : `x^${k}`);
    if (p === 1 && q === 1 && rnd(0, 2)) return produitTAY();
    return exo({
      title: 'À quel ordre développer chaque facteur ?', skill: 'Prévoir l\'ordre utile dans un produit',
      statement: r`On veut le développement limité à l'ordre $${n}$ en $0$ de $f(x)g(x)$, avec $f(x) = ${f[0]}$ et $g(x) = ${g[0]}$.

On développe $f$ à l'ordre $m$ et $g$ à l'ordre $p$, avec un reste $o(x^m)$ et un reste $o(x^p)$. **Quels sont les plus petits ordres $m$ et $p$ qui garantissent un reste $o(x^${n})$ dans le produit ?** On ne tient pas compte de la parité.

*Écrire $(m ; p)$.*`,
      answer: `(${n - q} ; ${n - p})`, placeholder: '(m ; p)',
      hint1: r`Cherche le premier terme non nul du DL de $f$ et celui du DL de $g$.`, hint2: r`Le reste de $f$ est multiplié par $g(x)$, qui se comporte comme une puissance de $x$ : le produit gagne des ordres.`,
      solution: r`$f(x) \sim ${{ 1: 'x', 2: r`\frac{x^2}{2}`, 3: r`\frac{x^3}{6}` }[p]}$ et $g(x) \sim ${{ 1: 'x', 2: r`\frac{x^2}{2}`, 3: r`\frac{x^3}{6}` }[q]}$.

Le reste $o(x^m)$ de $f$ est multiplié par $g(x)$, de l'ordre de $${pw(q)}$ : cela donne $o(x^{m + ${q}})$. Il faut $m + ${q} \ge ${n}$, donc $m = ${n - q}$.

De même, le reste $o(x^p)$ de $g$ est multiplié par $f(x)$, de l'ordre de $${pw(p)}$. Il faut $p + ${p} \ge ${n}$, donc $p = ${n - p}$.`
    });
  };

  const suiteTAY = () => {
    const a = rnd(1, 4), m = rnd(0, 2), s = pick([1, -1]), q = a === 1 ? r`\dfrac{1}{n}` : r`\dfrac{${a}}{n}`;
    const [A, B, c, k, dl] = pick([
      [q, r`\ln\left(1 + ${q}\right)`, [a * a, 2], 2, r`\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)`],
      [q, r`\sin\left(${q}\right)`, [a ** 3, 6], 3, r`\sin u = u - \dfrac{u^3}{6} + o(u^3)`],
      [q, r`\arctan\left(${q}\right)`, [a ** 3, 3], 3, r`\arctan u = u - \dfrac{u^3}{3} + o(u^3)`],
      [`e^{${a}/n}`, r`1 - ${q}`, [a * a, 2], 2, r`e^u = 1 + u + \dfrac{u^2}{2} + o(u^2)`],
      [r`\ln\left(1 + ${q}\right)`, r`\sin\left(${q}\right)`, [-a * a, 2], 2, r`\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2) \text{ et } \sin u = u + o(u^2)`]
    ]), C = red(s * c[0], c[1]), F = m ? (m === 1 ? 'n' : 'n^2') : '', d = s > 0 ? `${A} - ${B}` : `${B.replace(/^1 - /, '1 + ')} - ${A}`;
    const dd = s > 0 && B.startsWith('1') ? `${A} - 1 - ${q}` : d;
    return exo({
      title: 'Équivalent d\'une suite par développement limité', skill: 'Trouver un équivalent quand les premiers termes se détruisent',
      statement: r`Soit $u_n = ${F ? `${F}\\left(${dd}\\right)` : dd}$ pour $n \ge 1$. On peut écrire $u_n \sim C\,n^{\alpha}$, avec $C \neq 0$.

**Donner le couple $(C, \alpha)$.**

*Écrire $(C ; \alpha)$, avec des entiers ou des fractions, par exemple (5/3 ; -2).*`,
      answer: `(${ft(...C)} ; ${m - k})`, placeholder: 'Ex. : (5/3 ; -2)',
      hint1: r`Pose $u = ${q}$, qui tend vers $0$. Le terme en $u$ se détruit : va jusqu'au premier terme non nul.`, hint2: r`On a $${dl}$. On ne soustrait pas des équivalents.`,
      solution: r`On pose $u = ${q}$, qui tend vers $0$. On utilise $${dl}$.

Les premiers termes se détruisent. Il reste, dans la ${F ? 'parenthèse' : 'différence'}, $${fr(s * Math.sign(c[0]) * (Math.abs(c[0]) / a ** k), c[1])}u^${k} + o(u^${k})$, équivalent à $\dfrac{${fr(...C)}}{n^${k}}$.

${F ? r`On multiplie par $${F}$ : ` : ''}$C = ${fr(...C)}$ et $\alpha = ${m - k}$.`
    });
  };

  const erreurTAY = () => {
    const a = rnd(2, 5);
    return fautive(Object.assign({ titre: 'Trouver l\'erreur : développements limités', competence: 'Repérer un DL mal calculé', amorce: true }, pick([
      () => ({
        intro: r`On étudie la position de la courbe de $f(x) = \dfrac{1}{1 - ${a}x}$ par rapport à sa tangente $T$ au point d'abscisse $0$.`, lignes: [r`$f(x) = 1 + ${a}x + ${a * a}x^2 + o(x^2)$ quand $x \to 0$.`, r`La tangente $T$ a pour équation $y = 1 + ${a}x$.`, r`L'écart entre la courbe et $T$ est $f(x) - (1 + ${a}x) = ${a * a}x^2 + o(x^2)$.`, r`Comme $${a * a}x^2 \ge 0$, cet écart est positif ou nul pour tout $x \neq ${fr(1, a)}$.`, r`La courbe est donc au-dessus de $T$ partout où $f$ est définie.`], fausse: 4,
        indice: r`Calcule $f(1)$ et l'ordonnée du point de $T$ d'abscisse $1$.`, indice2: r`Que dit un développement limité loin de $0$ ?`, pourquoi: r`Un développement limité en $0$ ne renseigne que **près de $0$**. Pour $x = 1$, $f(1) = -${fr(1, a - 1)}$ alors que $T$ passe à l'ordonnée $${1 + a}$.`, correction: r`On sait seulement qu'il existe un intervalle ouvert contenant $0$ sur lequel la courbe est au-dessus de $T$.`
      }),
      () => ({
        intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = \dfrac{e^{${a}x}}{1 - x}$.`, lignes: [r`$e^{${a}x} = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$ et $\dfrac{1}{1 - x} = 1 + x + x^2 + o(x^2)$.`, r`On fait le produit en multipliant entre eux les termes de même degré : $g(x) = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`En particulier, $g'(0) = ${a}$.`], fausse: 2,
        indice: r`Pour multiplier deux polynômes, quels produits donnent un terme en $x$ ?`, indice2: r`$1 \times x$ et $${a}x \times 1$ donnent tous les deux un terme en $x$.`, pourquoi: r`Dans un produit, il faut **développer** : chaque terme du premier facteur multiplie chaque terme du second.`, correction: r`En gardant les termes de degré au plus $2$ : $g(x) = 1 + (1 + ${a})x + \left(1 + ${a} + ${fr(a * a, 2)}\right)x^2 + o(x^2) = 1 + ${a + 1}x + ${fr(a * a + 2 * a + 2, 2)}x^2 + o(x^2)$.`
      }),
      () => ({
        intro: r`On cherche un DL en $0$ de $g(x) = \dfrac{e^{${a}x} - 1}{x}$.`, lignes: [r`$e^{${a}x} = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`$e^{${a}x} - 1 = ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`On divise par $x$ : $g(x) = ${a} + ${fr(a * a, 2)}x + o(x^2)$.`, r`Le DL de $g$ à l'ordre $2$ n'a donc pas de terme en $x^2$.`], fausse: 3,
        indice: r`Que devient le reste quand on divise par $x$ ?`, indice2: r`$\dfrac{o(x^2)}{x} = o(x)$.`, pourquoi: r`En divisant par $x$, on perd un ordre : le reste est $o(x)$, et non $o(x^2)$.`, correction: r`$g(x) = ${a} + ${fr(a * a, 2)}x + o(x)$. Le terme en $x^2$ existe : il vaut $${fr(a ** 3, 6)}x^2$, et on ne l'obtient qu'en partant de l'ordre $3$.`
      }),
      () => ({
        intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = e^{\cos(${a}x)}$.`, lignes: [r`$\cos(${a}x) = 1 - ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`$e^u = 1 + u + o(u)$ quand $u \to 0$.`, r`Avec $u = \cos(${a}x)$, on obtient $g(x) = 2 - ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`En particulier, $g(x) \to 2$ quand $x \to 0$.`], fausse: 3,
        indice: r`Calcule $g(0)$.`, indice2: r`Vers quoi tend $\cos(${a}x)$ quand $x \to 0$ ?`, pourquoi: r`$\cos(${a}x)$ tend vers $1$, pas vers $0$ : on ne peut pas utiliser le DL de $e^u$ en $0$. D'ailleurs $g(0) = e \neq 2$.`, correction: r`$g(x) = e \times e^{\cos(${a}x) - 1}$ avec $\cos(${a}x) - 1 \to 0$. Donc $g(x) = e - ${fr(a * a, 2)}e\,x^2 + o(x^2)$.`
      }),
      () => ({
        intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = \ln(1 + ${a}x + x^2)$.`, lignes: [r`On pose $u = ${a}x + x^2$, qui tend vers $0$.`, r`$\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)$.`, r`Or $u^2 = o(x^2)$.`, r`Donc $g(x) = ${a}x + x^2 + o(x^2)$.`], fausse: 3,
        indice: r`Développe $u^2 = (${a}x + x^2)^2$.`, indice2: r`Quel est le terme de plus bas degré de $u^2$ ?`, pourquoi: r`$u^2 = ${a * a}x^2 + ${2 * a}x^3 + x^4 = ${a * a}x^2 + o(x^2)$ : ce terme n'est pas négligeable à l'ordre $2$.`, correction: r`$g(x) = ${a}x + x^2 - ${fr(a * a, 2)}x^2 + o(x^2) = ${polyL([[0, 1], [a, 1], [2 - a * a, 2]].map((x) => red(...x)))} + o(x^2)$.`
      }),
      () => ({
        intro: r`On cherche la limite en $0$ de $g(x) = \dfrac{\sin(${a}x) - \ln(1 + ${a}x)}{x^2}$.`, lignes: [r`$\sin(${a}x) = ${a}x + o(x)$.`, r`$\ln(1 + ${a}x) = ${a}x + o(x)$.`, r`Par différence, $\sin(${a}x) - \ln(1 + ${a}x) = 0$ près de $0$.`, r`Donc $g(x) \to 0$.`], fausse: 3,
        indice: r`Que vaut $o(x) - o(x)$ ?`, indice2: r`Les deux $o(x)$ désignent des fonctions différentes.`, pourquoi: r`La différence est un $o(x)$, pas $0$. On ne peut rien conclure après division par $x^2$ : il faut développer plus loin.`, correction: r`À l'ordre $2$, $\sin(${a}x) - \ln(1 + ${a}x) = ${fr(a * a, 2)}x^2 + o(x^2)$. Donc $g(x) \to ${fr(a * a, 2)}$.`
      }),
      () => ({
        intro: r`On majore l'erreur commise en remplaçant $f(x) = \sin(${a}x)$ par $${a}x$, pour $x = 0{,}1$.`, lignes: [r`$${a}x$ est le polynôme de Taylor de $f$ en $0$ à l'ordre $2$, car $f''(0) = 0$.`, r`Pour tout réel $t$, $|f'''(t)| \le 1$.`, r`D'après l'inégalité de Taylor-Lagrange, l'erreur est donc au plus $\dfrac{0{,}1^3}{3!}$.`], fausse: 2,
        indice: r`Calcule $f'(t)$, $f''(t)$, puis $f'''(t)$.`, indice2: r`À chaque dérivation, un facteur $${a}$ apparaît.`, pourquoi: r`$f'''(t) = -${a ** 3}\cos(${a}t)$ : on a seulement $|f'''(t)| \le ${a ** 3}$.`, correction: r`L'erreur est au plus $${a ** 3} \times \dfrac{0{,}1^3}{6} = \dfrac{${nb(a ** 3 / 1000)}}{6}$.`
      })
    ])()));
  };

  const inflexionTAY = () => {
    const k = rnd(-4, 4, [0]), [f, c1, c2, c3] = pick([[`e^{${axT(k)}}`, [k, 1], [k * k, 2], [k ** 3, 6]], [USUELS.ln.t(k), [k, 1], [-k * k, 2], [k ** 3, 3]], [r`\sqrt{1 ${k < 0 ? '-' : '+'} ${axT(Math.abs(k))}}`, [k, 2], [-k * k, 8], [k ** 3, 16]], [USUELS.inv.t(k), [k, 1], [k * k, 1], [k ** 3, 1]]]), b = red(-c2[0], c2[1]), c0 = f.startsWith('\\ln') ? 0 : 1;
    return exo({
      title: 'Paramètre donnant un point d\'inflexion', skill: 'Utiliser un DL pour placer une courbe',
      statement: r`Soit $b$ un réel et $f(x) = ${f} + bx^2$, définie près de $0$.

**Pour quelle valeur de $b$ la courbe de $f$ traverse-t-elle sa tangente au point d'abscisse $0$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...b), placeholder: 'Ex. : -9/2',
      hint1: r`Écris le DL de $f$ en $0$ à l'ordre $3$. Quelle est la tangente ?`, hint2: r`L'écart entre la courbe et sa tangente doit changer de signe en $0$ : un terme en $x^2$ non nul l'en empêche.`,
      solution: r`$${f} = ${polyL([[c0, 1], red(...c1), red(...c2), red(...c3)])} + o(x^3)$.

La tangente en $0$ est $y = ${polyL([[c0, 1], red(...c1)])}$. L'écart entre la courbe et la tangente est $\left(b ${c2[0] < 0 ? '-' : '+'} ${fr(Math.abs(c2[0]), c2[1])}\right)x^2 ${c3[0] < 0 ? '-' : '+'} ${fr(Math.abs(c3[0]), c3[1]) === '1' ? '' : fr(Math.abs(c3[0]), c3[1])}x^3 + o(x^3)$.

Si le coefficient de $x^2$ n'est pas nul, l'écart garde un signe constant près de $0$. S'il est nul, c'est-à-dire si $b = ${fr(...b)}$, l'écart a le signe du terme en $x^3$ : il change de signe en $0$.

Donc $b = ${fr(...b)}$ : le point d'abscisse $0$ est alors un point d'inflexion.`
    });
  };

  const padeTAY = () => {
    const k = rnd(-6, 6, [0]), V = axT(Math.abs(k)), S = k < 0 ? '-' : '+';
    const [f, c1, c2] = pick([[`e^{${axT(k)}}`, [k, 1], [k * k, 2]], [r`\sqrt{1 ${S} ${V}}`, [k, 2], [-k * k, 8]], [r`1 + \ln(1 ${S} ${V})`, [k, 1], [-k * k, 2]], [r`\dfrac{1}{\sqrt{1 ${S} ${V}}}`, [-k, 2], [3 * k * k, 8]]]);
    const b = red(-c2[0] * c1[1], c2[1] * c1[0]), a = qa(red(...c1), b);
    return exo({
      title: 'Approcher une fonction par un quotient', skill: 'Identifier les coefficients de deux DL',
      statement: r`Soit $f(x) = ${f}$. On cherche deux réels $a$ et $b$ tels que, quand $x \to 0$ :

$$f(x) = \dfrac{1 + ax}{1 + bx} + o(x^2).$$

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(...a)} ; ${ft(...b)})`, placeholder: 'Ex. : (1/2 ; -1/2)',
      hint1: r`Écris le DL à l'ordre $2$ de chaque membre.`, hint2: r`$\dfrac{1 + ax}{1 + bx} = 1 + (a - b)x - b(a - b)x^2 + o(x^2)$. La partie régulière est unique.`,
      solution: r`$f(x) = ${polyL([[1, 1], red(...c1), red(...c2)])} + o(x^2)$.

$\dfrac{1 + ax}{1 + bx} = (1 + ax)(1 - bx + b^2x^2 + o(x^2)) = 1 + (a - b)x - b(a - b)x^2 + o(x^2)$.

Par unicité de la partie régulière, $a - b = ${fr(...c1)}$ et $-b(a - b) = ${fr(...c2)}$. En divisant la seconde égalité par la première, $-b = ${fr(-b[0], b[1])}$, donc $b = ${fr(...b)}$.

Puis $a = ${fr(...c1)} ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), b[1])} = ${fr(...a)}$.`
    });
  };

  const reciproqueTAY = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-4, 5), c = 2 * a * a - b;
    return exo({
      title: 'Développement limité d\'une réciproque', skill: 'Obtenir le DL d\'une réciproque par identification', answerType: 'developpement',
      statement: r`$f$ est une bijection de classe $C^{\infty}$ d'un intervalle ouvert contenant $0$ sur un intervalle ouvert, avec $f(x) = ${lin([[1, 'x'], [a, 'x^2'], [b, 'x^3']])} + o(x^3)$. On admet que $f^{-1}$ est aussi de classe $C^{\infty}$.

**Quelle est la partie régulière du développement limité de $f^{-1}$ en $0$ à l'ordre $3$ ?**

*Écrire seulement le polynôme en x, par exemple x + 2x^2 - x^3.*`,
      answer: polyS([[0, 1], [1, 1], [-a, 1], [c, 1]]), placeholder: 'Ex. : x + 2x^2 - x^3',
      hint1: r`Pose $f^{-1}(x) = \alpha x + \beta x^2 + \gamma x^3 + o(x^3)$ et utilise $f^{-1}\big(f(x)\big) = x$.`, hint2: r`Avec $y = f(x)$ : $y^2 = x^2 ${pm(2 * a).replace(/ 1$/, ' ')}x^3 + o(x^3)$ et $y^3 = x^3 + o(x^3)$.`,
      solution: r`$f(0) = 0$, donc $f^{-1}(0) = 0$. On écrit $f^{-1}(y) = \alpha y + \beta y^2 + \gamma y^3 + o(y^3)$ et on remplace $y$ par $f(x)$, avec $y^2 = x^2 ${pm(2 * a)}x^3 + o(x^3)$ et $y^3 = x^3 + o(x^3)$ :

$x = \alpha x + (${axT(a, r`\alpha`)} + \beta)x^2 + (${lin([[b, r`\alpha`], [2 * a, r`\beta`], [1, r`\gamma`]])})x^3 + o(x^3)$.

Par unicité : $\alpha = 1$, puis $\beta = ${-a}$, puis $\gamma = ${b ? `${-b} ` : ''}${b ? pm(2 * a * a) : 2 * a * a} = ${c}$.

Donc $f^{-1}(x) = ${lin([[1, 'x'], [-a, 'x^2'], [c, 'x^3']])} + o(x^3)$.`
    });
  };

  const precisionTAY = () => {
    const [x, M, X, B] = pick([[1, 3, '1', 'e'], [1 / 2, 2, r`\frac{1}{2}`, r`\sqrt{e}`], [2, 8, '2', 'e^2'], [1 / 3, 2, r`\frac{1}{3}`, 'e^{1/3}']]), p = rnd(2, 7);
    const T = (n) => M * x ** (n + 1) / facto(n + 1); let n = 0; while (T(n) > 10 ** -p) n++;
    const ex = x === 1 ? '3' : x === 2 ? r`8 \times 2^{n+1}` : '2', de = x === 1 || x === 2 ? '(n + 1)!' : r`${Math.round(1 / x)}^{n+1}\,(n + 1)!`, Q = (k) => nb(+(T(k) * 10 ** p).toFixed(3));
    return exo({
      title: 'Ordre nécessaire pour une précision donnée', skill: 'Choisir l\'ordre avec l\'inégalité de Taylor-Lagrange',
      statement: r`On calcule une valeur approchée de $${B}$ avec $\displaystyle\sum_{k=0}^{n} \dfrac{x^k}{k!}$ pour $x = ${X}$. Sur $[0 ; ${X}]$, on majore la dérivée de $\exp$ par $M = ${M}$.

**Quel est le plus petit entier $n$ pour lequel l'inégalité de Taylor-Lagrange garantit une erreur d'au plus $10^{-${p}}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris le majorant de l'erreur en fonction de $n$.`, hint2: r`Il faut $\dfrac{${ex}}{${de}} \le 10^{-${p}}$. Essaie les entiers $n$ l'un après l'autre.`,
      solution: r`L'erreur est au plus $\dfrac{M\,x^{n+1}}{(n + 1)!} = \dfrac{${ex}}{${de}}$.

Ce majorant ${x === 2 ? r`décroît à partir de $n = 1$` : 'décroît quand $n$ augmente'}. Multiplié par $10^${p}$, il vaut environ $${Q(n - 1)}$ pour $n = ${n - 1}$ et $${Q(n)}$ pour $n = ${n}$. Il devient donc inférieur ou égal à $10^{-${p}}$ à partir de $n = ${n}$.`
    });
  };

  const limiteTAY = () => {
    const k = rnd(-4, 5, [0]), V = axT(Math.abs(k)), S = k < 0 ? '-' : '+', K = axT(k);
    const [N, a, l, d1, d2] = pick([
      [r`e^{${K}} - \sqrt{1 + ax}`, [2 * k, 1], [k * k, 1], r`${k} - \dfrac{a}{2}`, r`${fr(k * k, 2)} + \dfrac{a^2}{8}`],
      [r`\ln(1 ${S} ${V}) - a\sin x`, [k, 1], [-k * k, 2], `${k} - a`, fr(-k * k, 2)],
      [r`e^{${K}} - 1 - a\ln(1 + x)`, [k, 1], [k * k + k, 2], `${k} - a`, r`${fr(k * k, 2)} + \dfrac{a}{2}`],
      [r`\sqrt{1 ${S} ${V}} - \dfrac{1}{1 - ax}`, [k, 2], [-3 * k * k, 8], `${fr(k, 2)} - a`, `${fr(-k * k, 8)} - a^2`]
    ]);
    return exo({
      title: 'Paramètre rendant une limite finie', skill: 'Annuler les termes gênants d\'un DL',
      statement: r`Soit $a$ un réel et $g(x) = \dfrac{${N}}{x^2}$ pour $x \neq 0$ proche de $0$. Une seule valeur de $a$ donne à $g$ une limite finie $\ell$ en $0$.

**Donner le couple $(a, \ell)$.**

*Écrire $(a ; \ell)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(...a)} ; ${ft(...l)})`, placeholder: 'Ex. : (3 ; -9/2)',
      hint1: r`Écris le DL du numérateur à l'ordre $2$ en $0$, en gardant $a$.`, hint2: r`Le terme en $x$, divisé par $x^2$, donne une limite infinie, sauf si son coefficient est nul.`,
      solution: r`Le numérateur s'écrit $\left(${d1}\right)x + \left(${d2}\right)x^2 + o(x^2)$.

Si le coefficient de $x$ n'est pas nul, $g(x)$ est équivalent à une constante non nulle divisée par $x$ : $|g(x)| \to +\infty$. Il faut donc $${d1} = 0$, soit $a = ${fr(...a)}$.

La limite est alors le coefficient de $x^2$ : $\ell = ${fr(...l)}$.`
    });
  };

  Object.assign(G, {
    'complement_L1-TAY'(tier) {
      return tire(tier, {
        1: [coefTAY, deriveeTAY, courbeTAY, jugerTAY],
        2: [pointTAY, integreTAY, majoreTAY, courbeTAY, ordreTAY, jugerTAY],
        3: [produitTAY, suiteTAY, erreurTAY, inflexionTAY, ordreTAY, jugerTAY, limiteTAY],
        4: [padeTAY, reciproqueTAY, precisionTAY, limiteTAY, ordreTAY]
      });
    }
  });

  // ===================================================================== L1-INT : intégrale sur un segment
  const D = r`\displaystyle\int`;
  const borne = (b) => (b === 1 ? r`{\,1}` : `{${b}}`);

  const moyenneINT = () => {
    const a = rnd(-3, 2), L = rnd(1, 4), b = a + L, p = rnd(-3, 3, [0]), q = rnd(-4, 4), c = rnd(-5, 6), F = (x) => 2 * p * x ** 3 + 3 * q * x * x + 6 * c * x, f = lin([[p, 'x^2'], [q, 'x'], [c, '']]);
    return exo({
      title: 'Valeur moyenne d\'une fonction', skill: 'Calculer une valeur moyenne',
      statement: r`Soit $f(x) = ${f}$.

**Quelle est la valeur moyenne de $f$ sur $[${a} ; ${b}]$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(F(b) - F(a), 6 * L), placeholder: 'Ex. : 17/3',
      hint1: r`Quelle est la hauteur du rectangle de base $[${a} ; ${b}]$ qui a la même aire (algébrique) que la courbe ?`, hint2: r`C'est $\dfrac{1}{b - a}${D}_a^b f$, avec $b - a = ${L}$.`,
      solution: r`Une primitive de $f$ est $F(x) = ${polyL([[0, 1], [c, 1], red(q, 2), red(p, 3)])}$.

$${D}_{${a}}^${borne(b)} f = F(${b}) - F(${a}) = ${fr(F(b), 6)} - ${F(a) < 0 ? `\\left(${fr(F(a), 6)}\\right)` : fr(F(a), 6)} = ${fr(F(b) - F(a), 6)}$.

On divise par la longueur $${L}$ de l'intervalle : la valeur moyenne est $${fr(F(b) - F(a), 6 * L)}$.`
    });
  };

  const pariteINT = () => {
    const a = rnd(1, 4), p = rnd(-3, 3, [0]), c = rnd(-4, 5, [0]), k = rnd(2, 5), odd = pick([r`x^3\cos x`, r`x\,e^{x^2}`, r`\sin(${k}x)`, r`\dfrac{x}{1 + x^4}`, r`x^2\sin x`, r`\arctan(${k}x)`]), v = 2 * p * a ** 3 + 2 * c * a;
    return exo({
      title: 'Intégrale et parité', skill: 'Utiliser la parité pour simplifier une intégrale',
      statement: r`**Calculer $I = ${D}_{-${a}}^${borne(a)} \left(${odd} ${p < 0 ? '-' : '+'} ${lin([[3 * Math.abs(p), 'x^2']])} ${pm(c)}\right)dx$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`L'intervalle est symétrique par rapport à $0$. Étudie la parité de chaque terme.`, hint2: r`L'intégrale d'une fonction impaire sur $[-a ; a]$ est nulle. Pour une fonction paire, c'est le double de l'intégrale sur $[0 ; a]$.`,
      solution: r`La fonction $x \mapsto ${odd}$ est continue et impaire : son intégrale sur $[-${a} ; ${a}]$ est nulle. Inutile de chercher une primitive.

Le reste, $${lin([[3 * p, 'x^2'], [c, '']])}$, est pair. Donc $I = 2${D}_0^${borne(a)} (${lin([[3 * p, 'x^2'], [c, '']])})\,dx = 2\left[${lin([[p, 'x^3'], [c, 'x']])}\right]_0^{\,${a}} = ${v}$.`
    });
  };

  const chaslesINT = () => {
    const a = rnd(-3, 1), b = a + rnd(1, 3), c = b + rnd(1, 4), I = rnd(-6, 8), J = rnd(-6, 8, [I]), K = rnd(-5, 6, [0]), l = rnd(2, 5), m = rnd(-4, 4, [0]), v = l * (J - I) + m * K;
    return exo({
      title: 'Linéarité et relation de Chasles', skill: 'Combiner les propriétés de l\'intégrale',
      statement: r`$f$ et $g$ sont continues sur $\mathbb{R}$. On sait que

$${D}_{${a}}^${borne(b)} f = ${I}$, $\quad ${D}_{${a}}^${borne(c)} f = ${J}$ $\quad$ et $\quad ${D}_{${c}}^${borne(b)} g = ${-K}$.

**Combien vaut $${D}_{${b}}^${borne(c)} (${l}f ${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}g)$ ?**`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Calcule d'abord l'intégrale de $f$, puis celle de $g$, entre $${b}$ et $${c}$.`, hint2: r`Relation de Chasles pour $f$ ; pour $g$, échanger les bornes change le signe.`,
      solution: r`**Chasles.** $${D}_{${b}}^${borne(c)} f = ${D}_{${a}}^${borne(c)} f - ${D}_{${a}}^${borne(b)} f = ${J} - ${par(I)} = ${J - I}$.

**Bornes échangées.** $${D}_{${b}}^${borne(c)} g = -${D}_{${c}}^${borne(b)} g = ${K}$.

**Linéarité.** Le résultat est $${l} \times ${par(J - I)} ${m < 0 ? '-' : '+'} ${Math.abs(m)} \times ${par(K)} = ${v}$.`
    });
  };

  const aireINT = () => {
    let y; do y = [0, 0, 0, 0].map(() => rnd(-3, 4)); while (new Set(y).size < 3 || y.every((t) => t >= 0) || y.every((t) => t <= 0));
    const xs = [0, 2, 4, 6], T = [0, 1, 2].map((i) => y[i] + y[i + 1]), S = T[0] + T[1] + T[2], P = xs.map((x, i) => `(${x} ; ${y[i]})`);
    const fig = repere({
      x: [-1, 7], y: [-4, 5], ux: 42, uy: 24, titre: `Fonction affine par morceaux sur [0 ; 6]. Sa courbe est la ligne brisée qui relie les points ${P.join(', ')}.`,
      corps: (X, Y) => `<path d="M${X(0)},${Y(0)} ${xs.map((x, i) => `L${X(x)},${Y(y[i])}`).join(' ')} L${X(6)},${Y(0)} Z" fill="${BLEU}" fill-opacity="0.15"/><polyline points="${xs.map((x, i) => `${X(x)},${Y(y[i])}`).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.4"/>` + xs.map((x, i) => point(X, Y, x, y[i], BLEU)).join('')
    });
    return exo({
      title: 'Lire une intégrale sur un graphique', skill: 'Interpréter une intégrale comme une aire algébrique',
      statement: `La courbe de $f$ sur $[0 ; 6]$ est la ligne brisée ci-dessous.\n\n${fig}\n\n**Combien vaut $${D}_0^{6} f$ ?**`,
      answer: String(S), placeholder: 'Un entier',
      hint1: 'Découpe l\'intervalle en trois morceaux et utilise la relation de Chasles.', hint2: r`Sur un morceau de longueur $2$, l'intégrale est $2$ fois la moyenne des ordonnées des deux extrémités. Une partie sous l'axe compte négativement.`,
      solution: r`Sur chaque morceau, $f$ est affine. Son intégrale est la longueur du morceau multipliée par la moyenne des ordonnées aux extrémités (aire algébrique d'un trapèze) :

${T.map((t, i) => r`• sur $[${xs[i]} ; ${xs[i + 1]}]$ : $2 \times \dfrac{${lin([[y[i], ''], [y[i + 1], '']])}}{2} = ${t}$ ;`).join('\n')}

Avec la relation de Chasles, on additionne ces trois résultats : $${D}_0^{6} f = ${T.filter((t) => t).length > 1 ? lin(T.map((t) => [t, ''])) + ' = ' : ''}${S}$.`
    });
  };

  const INT_BANQUE = [
    [r`Si $f \le g$ sur $[a ; b]$, alors $\int_a^b f \le \int_a^b g$.`, true, r`C'est la croissance de l'intégrale, avec $a \le b$.`],
    [r`$\left|\int_a^b f\right| \le \int_a^b |f|$`, true, r`On intègre $-|f| \le f \le |f|$.`],
    [r`Si $f$ est positive et si $\int_a^b f = 0$, alors $f$ est nulle sur $[a ; b]$.`, true, r`$f$ est continue et de signe constant : c'est la stricte positivité.`],
    [r`La fonction $x \mapsto \int_a^x f(t)\,dt$ est dérivable et sa dérivée est $f$.`, true, r`C'est le théorème fondamental de l'analyse, car $f$ est continue.`],
    [r`Il existe $c \in [a ; b]$ tel que $\int_a^b f = (b - a)f(c)$.`, true, r`C'est la formule de la moyenne, valable pour $f$ continue.`],
    [r`Si $\int_a^b f > 0$, alors $f$ prend au moins une valeur strictement positive.`, true, r`Sinon $f \le 0$ partout, et l'intégrale serait négative ou nulle.`],
    [r`$\int_a^b fg = \int_a^b f \times \int_a^b g$`, false, r`Sur $[0 ; 1]$ avec $f(x) = g(x) = x$ : $\frac{1}{3} \neq \frac{1}{4}$.`],
    [r`Si $\int_a^b f = 0$, alors $f$ est nulle sur $[a ; b]$.`, false, r`$f(x) = x$ sur $[-1 ; 1]$ a une intégrale nulle. Il manque l'hypothèse de signe constant.`],
    [r`Si $\int_a^b f \ge 0$, alors $f \ge 0$ sur $[a ; b]$.`, false, r`$f(x) = x$ sur $[-1 ; 2]$ a une intégrale égale à $\frac{3}{2}$, mais $f(-1) < 0$.`],
    [r`Si $\int_a^b f = \int_a^b g$, alors $f = g$ sur $[a ; b]$.`, false, r`Sur $[-1 ; 1]$, $f(x) = x$ et $g(x) = 0$ ont la même intégrale.`],
    [r`$\int_a^b |f| = \left|\int_a^b f\right|$`, false, r`Pour $f(x) = x$ sur $[-1 ; 1]$, on obtient $1$ à gauche et $0$ à droite.`],
    [r`Si $F$ est une primitive de $f$, alors $\int_a^b f = F(a) - F(b)$.`, false, r`C'est $F(b) - F(a)$ : la borne du haut vient en premier.`]
  ];
  const jugerINT = () => juger({
    titre: 'Propriétés de l\'intégrale : juger des affirmations', competence: 'Connaître les propriétés de l\'intégrale', sujet: r`$f$ et $g$ sont continues sur $[a ; b]$, avec $a < b$. Une proposition est juste si elle est vraie pour toutes les fonctions et tous les réels de ce type.`,
    indice: r`Pour chaque affirmation, essaie $f(x) = x$ sur un intervalle bien choisi.`, indice2: r`Les propriétés d'ordre passent des fonctions aux intégrales, mais pas dans l'autre sens.`
  }, INT_BANQUE);

  const encadreINT = () => {
    const a = rnd(0, 2), L = rnd(1, 4), b = a + L, k = rnd(1, 6), m = rnd(1, 5), n = pick([3, 4, 5]), da = a ** n + m, db = b ** n + m, lo = red(k * L, db), hi = red(k * L, da);
    if (db > 700) return encadreINT();
    return exo({
      title: 'Encadrer une intégrale', skill: 'Utiliser la croissance de l\'intégrale',
      statement: r`Soit $I = ${D}_{${a}}^${borne(b)} \dfrac{${k}}{x^${n} + ${m}}\,dx$. On note $u$ le minimum et $v$ le maximum de la fonction intégrée sur $[${a} ; ${b}]$.

En intégrant l'inégalité $u \le \dfrac{${k}}{x^${n} + ${m}} \le v$, on obtient un encadrement $\alpha \le I \le \beta$. **Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(...lo)} ; ${ft(...hi)})`, placeholder: 'Ex. : (1/5 ; 3/2)',
      hint1: r`Quel est le sens de variation de la fonction intégrée sur $[${a} ; ${b}]$ ?`, hint2: r`L'intégrale d'une constante $c$ sur un intervalle de longueur $${L}$ est $${L === 1 ? '' : L}c$.`,
      solution: r`Sur $[${a} ; ${b}]$, $x^${n} + ${m}$ est croissante et strictement positive, donc la fonction est décroissante. Son maximum est $v = ${fr(k, da)}$, en $${a}$, et son minimum est $u = ${fr(k, db)}$, en $${b}$.

On intègre l'encadrement sur un intervalle de longueur $${L}$, avec $${a} < ${b}$ :

$${fr(...lo)} \le I \le ${fr(...hi)}$.`
    });
  };

  const variableINT = () => {
    const c = pick([1, 2, 3]), k = pick([2, 3, 4]), [v, dv, vc, hv] = pick([['x^2', 2 * c, c * c, '2x'], [`${k}x`, k, k * c, `${k}`], ['x^3', 3 * c * c, c ** 3, '3x^2']]), [u, du, uc, hu] = pick([['x', 1, c, '1'], ['-x', -1, -c, '-1'], ['0', 0, 0, '0']]);
    const [f, F] = pick([[r`\dfrac{1}{1 + t^2}`, (t) => [1, 1 + t * t]], [r`\dfrac{1}{1 + t^4}`, (t) => [1, 1 + t ** 4]], [r`\dfrac{t}{1 + t^2}`, (t) => [t, 1 + t * t]], [r`\dfrac{t^2}{1 + t^4}`, (t) => [t * t, 1 + t ** 4]]]);
    if (vc > 9) return variableINT();
    const A = qm([dv, 1], red(...F(vc))), B = qm([-du, 1], red(...F(uc))), res = qa(A, B);
    if (res[1] > 300) return variableINT();
    return exo({
      title: 'Dérivée d\'une intégrale à bornes variables', skill: 'Dériver une fonction définie par une intégrale',
      statement: r`Pour $x \in \mathbb{R}$, on pose $H(x) = ${D}_{${u}}^{${v}} ${f}\,dt$.

**Combien vaut $H'(${c})$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...res), placeholder: 'Ex. : 3/10',
      hint1: r`Note $F$ une primitive de la fonction intégrée, et écris $H(x)$ avec $F$. Il est inutile de calculer $F$.`, hint2: r`$H'(x) = v'(x)f\big(v(x)\big) - u'(x)f\big(u(x)\big)$, avec $u(x) = ${u}$ et $v(x) = ${v}$.`,
      solution: r`On note $f(t) = ${f}$, continue sur $\mathbb{R}$, et $F$ une primitive de $f$. Alors $H(x) = F(${v}) - F(${u})$.

On dérive ces composées : $v'(x) = ${hv}$ et $u'(x) = ${hu}$. En $x = ${c}$ : $v(${c}) = ${vc}$, $v'(${c}) = ${dv}$, $u(${c}) = ${uc}$ et $u'(${c}) = ${du}$.

$H'(${c}) = ${dv} \times f(${vc}) - ${par(du)} \times f(${uc}) = ${dv} \times ${fr(...F(vc))} - ${par(du)} \times ${fr(...F(uc))} = ${fr(...res)}$.`
    });
  };

  const bornesINT = () => {
    const a = rnd(0, 3), b = a + rnd(1, 3), k = rnd(2, 6), s = rnd(b + 1, 9);
    const [f, t, A, B, d] = pick([
      [r`\dfrac{x}{\sqrt{x^2 + ${k}}}`, `x^2 + ${k}`, a * a + k, b * b + k, r`2x\,dx`],
      [r`x\sqrt{${s} - x}`, `${s} - x`, s - a, s - b, r`-dx`],
      [r`\dfrac{x^2}{(1 + x^3)^${k}}`, '1 + x^3', 1 + a ** 3, 1 + b ** 3, r`3x^2\,dx`],
      [r`\dfrac{1}{1 + \sqrt{x}}`, r`\sqrt{x}`, a, b, r`\dfrac{dx}{2\sqrt{x}}`, 1],
      [r`\dfrac{x}{(${k}x + 1)^3}`, `${k}x + 1`, k * a + 1, k * b + 1, `${k}\\,dx`]
    ]), rac = t.startsWith('\\sqrt'), x0 = rac ? a * a : a, x1 = rac ? b * b : b;
    if (rac && a === 0) return bornesINT();
    return exo({
      title: 'Nouvelles bornes d\'un changement de variable', skill: 'Changer les bornes d\'une intégrale',
      statement: r`Dans $I = ${D}_{${x0}}^${borne(x1)} ${f}\,dx$, on pose $t = ${t}$. L'intégrale devient $${D}_{\alpha}^{\beta} g(t)\,dt$, où $x = ${x0}$ correspond à $t = \alpha$ et $x = ${x1}$ à $t = \beta$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, dans cet ordre.*`,
      answer: `(${A} ; ${B})`, placeholder: '(α ; β)',
      hint1: r`Quand $x$ vaut $${x0}$, que vaut $t$ ?`, hint2: r`On garde l'ordre des bornes : l'ancienne borne du bas donne la nouvelle borne du bas, même si elle est plus grande que l'autre.`,
      solution: r`Pour $x = ${x0}$, $t = ${A}$ : c'est la borne du bas. Pour $x = ${x1}$, $t = ${B}$ : c'est la borne du haut.

Donc $(\alpha, \beta) = (${A}, ${B})$. ${A > B ? 'La borne du bas est ici la plus grande : c\'est normal, on peut ensuite échanger les bornes en changeant le signe. ' : ''}Il faut aussi remplacer $dx$, avec $dt = ${d}$.`
    });
  };

  const ordreINT = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : intégrale nulle d\'une fonction positive', sujet: r`$f$ est continue et positive sur $[a ; b]$, avec $a < b$. On veut démontrer que si $f$ n'est pas la fonction nulle, alors $\displaystyle\int_a^b f > 0$.`,
      etapes: [r`$f$ est positive et non nulle : il existe $c \in [a ; b]$ tel que $f(c) > 0$.`, r`Par continuité en ce point $c$, il existe un segment $J \subset [a ; b]$ contenant $c$, de longueur $\eta > 0$, sur lequel $f \ge \dfrac{f(c)}{2}$.`, r`Sur ce segment, la croissance de l'intégrale donne $\displaystyle\int_J f \ge \eta \times \dfrac{f(c)}{2}$.`, r`Il reste à comparer cette intégrale sur $J$ à l'intégrale totale. Comme $f \ge 0$ en dehors de $J$, la relation de Chasles donne $\displaystyle\int_a^b f \ge \int_J f$.`, r`On enchaîne ces deux inégalités : $\displaystyle\int_a^b f \ge \eta \times \dfrac{f(c)}{2} > 0$.`],
      retenir: r`Une fonction continue strictement positive en un point le reste sur tout un segment : c'est lui qui apporte une aire non nulle.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : dérivée de l\'intégrale', sujet: r`$f$ est continue sur un intervalle $I$, $a \in I$ et $F(x) = \displaystyle\int_a^x f(t)\,dt$. On fixe $x \in I$ et on veut démontrer que $F'(x) = f(x)$.`,
      etapes: [r`Pour $h \neq 0$ tel que $x + h \in I$, la relation de Chasles donne $\dfrac{F(x + h) - F(x)}{h} = \dfrac{1}{h}\displaystyle\int_x^{x+h} f(t)\,dt$.`, r`On retranche $f(x)$, qui est une constante : la différence s'écrit $\dfrac{1}{h}\displaystyle\int_x^{x+h} \big(f(t) - f(x)\big)\,dt$.`, r`Il s'agit de rendre cette différence petite. Soit $\varepsilon > 0$. Par continuité de $f$ en $x$, il existe $\delta > 0$ tel que $|f(t) - f(x)| \le \varepsilon$ dès que $|t - x| \le \delta$.`, r`Pour $0 < |h| \le \delta$, on majore donc sa valeur absolue par $\dfrac{1}{|h|} \times |h|\varepsilon = \varepsilon$.`, r`Ainsi le taux d'accroissement de $F$ en $x$ tend vers $f(x)$ quand $h \to 0$.`],
      retenir: r`La continuité de $f$ **en $x$** sert à la troisième étape : c'est elle qui rend $f(t) - f(x)$ petit.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : relation des intégrales de Wallis', sujet: r`On pose $W_n = \displaystyle\int_0^{\pi/2} \sin^nt\,dt$. On veut démontrer que $(n + 2)W_{n+2} = (n + 1)W_n$.`,
      etapes: [r`On écrit $\sin^{n+2}t = \sin t \times \sin^{n+1}t$ dans l'intégrale $W_{n+2}$.`, r`Dans ce produit, on primitive $\sin t$ et on dérive $\sin^{n+1}t$. Le crochet $\big[-\cos t\sin^{n+1}t\big]_0^{\pi/2}$ est nul.`, r`Après cette intégration par parties, il reste $W_{n+2} = (n + 1)\displaystyle\int_0^{\pi/2} \cos^2t\sin^nt\,dt$.`, r`On remplace $\cos^2t$ par $1 - \sin^2t$ : la relation devient $W_{n+2} = (n + 1)(W_n - W_{n+2})$.`, r`On regroupe les termes en $W_{n+2}$ à gauche : on obtient la relation voulue.`],
      retenir: r`On ne calcule pas l'intégrale : on la retrouve dans le second membre et on résout une équation.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : une suite d\'intégrales qui tend vers 0', sujet: r`$f$ est continue sur $[0 ; 1]$ et $I_n = \displaystyle\int_0^{\,1} x^nf(x)\,dx$. On veut démontrer que $I_n \to 0$.`,
      etapes: [r`$f$ est continue sur un segment : elle est bornée. On note $M$ un majorant de $|f|$ sur $[0 ; 1]$.`, r`Pour $x \in [0 ; 1]$, on a donc $|x^nf(x)| \le Mx^n$.`, r`On majore la valeur absolue de l'intégrale par l'intégrale de la valeur absolue, puis on utilise cette inégalité : $|I_n| \le \displaystyle\int_0^{\,1} Mx^n\,dx$.`, r`Cette dernière intégrale se calcule : elle vaut $\dfrac{M}{n + 1}$.`, r`Comme $\dfrac{M}{n + 1} \to 0$, le théorème d'encadrement donne $I_n \to 0$.`],
      retenir: r`Pour chaque $x < 1$, $x^nf(x) \to 0$, mais cela ne suffit pas à conclure : on passe par une majoration.`
    })
  ])();

  const techniqueINT = () => {
    const a = rnd(2, 9), n = rnd(2, 5), T = { ipp: 'Une intégration par parties', es: 'Une décomposition en éléments simples', comp: 'Reconnaître une forme u′ × g(u)', lin: 'Une linéarisation', sinu: 'Le changement de variable x = sin t', par: 'La parité de la fonction' };
    const [f, bon, faux, why] = pick([
      [r`${D}_0^${borne(a)} x\,e^{-x}\,dx`, 'ipp', ['es', 'comp', 'par'], r`C'est un polynôme multiplié par une exponentielle : on dérive $x$ et on primitive $e^{-x}$. Le facteur $x$ n'est pas la dérivée de $-x$ (à une constante près) : ce n'est pas une forme composée.`],
      [r`${D}_0^${borne(a)} x\,e^{-x^2}\,dx`, 'comp', ['ipp', 'es', 'par'], r`La dérivée de $-x^2$ est $-2x$ : la fonction est $-\dfrac{1}{2}u'e^u$ avec $u = -x^2$. Une intégration par parties échouerait, car on ne sait pas primitiver $e^{-x^2}$.`],
      [r`${D}_1^{${a}} x^${n}\ln x\,dx`, 'ipp', ['es', 'comp', 'lin'], r`On dérive $\ln x$, qui devient $\dfrac{1}{x}$, et on primitive $x^${n}$.`],
      [r`${D}_1^{${a}} \dfrac{(\ln x)^${n}}{x}\,dx`, 'comp', ['ipp', 'es', 'par'], r`$\dfrac{1}{x}$ est la dérivée de $\ln x$ : la fonction est $u'u^${n}$ avec $u = \ln x$.`],
      [r`${D}_0^{\,1} \dfrac{dx}{(x + 1)(x + ${a})}`, 'es', ['ipp', 'comp', 'sinu'], r`C'est un quotient de polynômes dont le dénominateur a deux racines réelles : on l'écrit $\dfrac{\alpha}{x + 1} + \dfrac{\beta}{x + ${a}}$.`],
      [r`${D}_0^{\pi/2} \sin^2(${a}x)\,dx`, 'lin', ['ipp', 'comp', 'es'], r`Le sinus est à une puissance paire et sa dérivée n'apparaît pas. On écrit $\sin^2(${a}x) = \dfrac{1 - \cos(${2 * a}x)}{2}$.`],
      [r`${D}_0^{\pi/2} \sin^${n}x\cos x\,dx`, 'comp', ['ipp', 'lin', 'sinu'], r`$\cos x$ est la dérivée de $\sin x$ : la fonction est $u'u^${n}$ avec $u = \sin x$.`],
      [r`${D}_0^{\,1} \sqrt{1 - x^2}\,dx`, 'sinu', ['es', 'comp', 'lin'], r`Avec $x = \sin t$, $\sqrt{1 - \sin^2t} = \cos t$ sur $\left[0 ; \frac{\pi}{2}\right]$ : la racine disparaît.`],
      [r`${D}_{-${a}}^{${a}} \dfrac{x^3}{1 + x^${2 * n}}\,dx`, 'par', ['es', 'ipp', 'sinu'], r`La fonction est continue et impaire, et l'intervalle est symétrique : l'intégrale est nulle, sans aucun calcul de primitive.`]
    ]);
    return qcm({
      title: 'Choisir une technique d\'intégration', skill: 'Choisir une méthode de calcul adaptée',
      statement: r`On veut calculer $${f}$.

**Quelle est la première idée qui mène le plus directement au résultat ?**`,
      hint1: 'Observe la fonction : produit, quotient, fonction composée ? Et les bornes ?', hint2: r`Cherche d'abord une fonction $u$ dont la dérivée apparaît en facteur. Si ce n'est pas le cas, regarde la nature des facteurs.`, solution: why
    }, T[bon], faux.map((x) => T[x]), faux.map((x) => ({
      ipp: r`Une intégration par parties est utile quand un facteur se simplifie en le dérivant. Quel facteur dériverais-tu, et l'intégrale obtenue serait-elle plus simple ?`,
      es: r`Cette décomposition concerne les quotients de polynômes, quand on sait factoriser le dénominateur. Est-ce le chemin le plus court ici ?`,
      comp: r`Il faut trouver une fonction $u$ dont la dérivée est en facteur, à une constante près. Quelle fonction $u$ prendrais-tu ici ?`,
      lin: r`Linéariser, c'est transformer une puissance de sinus ou de cosinus en somme. Est-ce nécessaire ici ?`,
      sinu: r`Ce changement de variable sert à faire disparaître la racine carrée de $1 - x^2$. Y en a-t-il une ici ?`,
      par: r`La parité sert quand l'intervalle est symétrique par rapport à $0$. Regarde les bornes de l'intégrale.`
    })[x]));
  };

  const doubleINT = () => {
    const p = rnd(-4, 5), q = rnd(-3, 4, [0]), s = pick([1, -1]); // (x² + px + q) e^{sx} sur [0 ; 1] : primitive Q(x)e^{sx}
    const c1 = s * p - 2, c0 = s * q - p + 2 * s, A = -c0, B = s + c1 + c0, P = lin([[1, 'x^2'], [p, 'x'], [q, '']]), e = s > 0 ? 'e^x' : 'e^{-x}', E = s > 0 ? 'e' : r`\dfrac{1}{e}`;
    if (!B) return doubleINT();
    return exo({
      title: 'Deux intégrations par parties', skill: 'Enchaîner deux intégrations par parties',
      statement: r`On peut écrire $${D}_0^{\,1} (${P})\,${e}\,dx = a + b${s > 0 ? 'e' : r` \times \dfrac{1}{e}`}$, avec $a$ et $b$ entiers.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${A} ; ${B})`, placeholder: '(a ; b)',
      hint1: r`Dérive le polynôme et primitive $${e}$. Il faut recommencer une fois.`, hint2: r`Une primitive a la forme $(\alpha x^2 + \beta x + \gamma)\,${e}$ : tu peux aussi identifier les coefficients.`,
      solution: r`On note $P(x) = ${P}$. ${s > 0 ? r`En primitivant $e^x$ deux fois : $\displaystyle\int P\,e^x = P\,e^x - \int P'\,e^x = (P - P' + P'')\,e^x$` : r`En primitivant $e^{-x}$ deux fois : $\displaystyle\int P\,e^{-x} = -P\,e^{-x} + \int P'\,e^{-x} = -(P + P' + P'')\,e^{-x}$`}, avec $P'(x) = ${lin([[2, 'x'], [p, '']])}$ et $P'' = 2$.

Une primitive est donc $(${lin([[s, 'x^2'], [c1, 'x'], [c0, '']])})\,${e}$.

Entre $0$ et $1$ : $${lin([[B, '']])} \times ${E} - ${par(c0)}$. Donc $a = ${A}$ et $b = ${B}$.`
    });
  };

  const trigoINT = () => {
    const [p, q] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [5, 0], [5, 2], [2, 3], [4, 3], [0, 5], [2, 5]]), sens = p % 2; // une puissance impaire
    const co = sens ? p : q, au = sens ? q : p, m = (co - 1) / 2; let res = [0, 1]; const T = [];
    for (let j = 0; j <= m; j++) { const c = (j % 2 ? -1 : 1) * [1, m, m * (m - 1) / 2][j]; T.push([c, `t^${au + 2 * j}`.replace(/t\^0/, '').replace(/t\^1$/, 't')]); res = qa(res, [c, au + 2 * j + 1]); }
    const f = [p ? (p === 1 ? r`\cos x` : r`\cos^${p}x`) : '', q ? (q === 1 ? r`\sin x` : r`\sin^${q}x`) : ''].join(''), t = sens ? r`\sin x` : r`\cos x`;
    return exo({
      title: 'Produit de puissances de cosinus et de sinus', skill: 'Choisir le bon changement de variable trigonométrique',
      statement: r`**Calculer $I = ${D}_0^{\pi/2} ${f}\,dx$.**

*Donner une fraction irréductible.*`,
      answer: ft(...res), placeholder: 'Ex. : 8/15',
      hint1: r`Laquelle des deux fonctions est à une puissance impaire ? Garde un seul de ses facteurs avec $dx$.`, hint2: r`Pose $t = ${t}$, puis remplace ${sens ? r`$\cos^2x$ par $1 - t^2$` : r`$\sin^2x$ par $1 - t^2$`}.`,
      solution: r`${sens ? 'Le cosinus' : 'Le sinus'} est à une puissance impaire. On pose $t = ${t}$, donc $dt = ${sens ? r`\cos x\,dx` : r`-\sin x\,dx`}$. Quand $x$ va de $0$ à $\frac{\pi}{2}$, $t$ va de $${sens ? 0 : 1}$ à $${sens ? 1 : 0}$${sens ? '' : ' ; le signe moins remet les bornes dans l\'ordre'}.

$I = ${D}_0^{\,1} ${m ? `${au ? (au === 1 ? 't' : `t^${au}`) : ''}(1 - t^2)${m > 1 ? `^${m}` : ''}` : (au === 1 ? 't' : `t^${au}`)}\,dt${m ? ` = ${D}_0^{\\,1} (${lin(T)})\\,dt` : ''}$.

On intègre terme à terme : $I = ${T.map(([c, ], j) => (j ? (c < 0 ? ' - ' : ' + ') : '') + fr(Math.abs(c), au + 2 * j + 1)).join('')}${m ? ` = ${fr(...res)}` : ''}$.`
    });
  };

  const erreurINT = () => {
    const a = rnd(2, 6), b = rnd(1, 4);
    return fautive(Object.assign({ titre: 'Trouver l\'erreur : calcul d\'une intégrale', competence: 'Repérer une étape fausse dans un calcul d\'intégrale', amorce: true }, pick([
      () => ({
        intro: r`On dérive $F(x) = ${D}_0^{\,x^2} \cos(${a}t)\,dt$ sur $\mathbb{R}$.`, lignes: [r`$t \mapsto \cos(${a}t)$ est continue sur $\mathbb{R}$ : elle a une primitive $G$.`, r`Donc $F(x) = G(x^2) - G(0)$.`, r`Par définition de $G$, $G'(x) = \cos(${a}x)$.`, r`On en déduit $F'(x) = \cos(${a}x^2)$.`, r`En particulier, $F'(0) = 1$.`], fausse: 4,
        indice: r`$F$ est une fonction composée : laquelle est à l'intérieur ?`, indice2: r`Quel est le signe de $F(x)$ près de $0$ ? $F$ est-elle paire ?`, pourquoi: r`$x \mapsto G(x^2)$ est une fonction composée : sa dérivée est $2x\,G'(x^2)$. Il manque le facteur $2x$.`, correction: r`$F'(x) = 2x\cos(${a}x^2)$. En particulier, $F'(0) = 0$, ce qui est normal pour une fonction paire.`
      }),
      () => ({
        intro: r`On cherche l'aire $\mathcal{A}$ du domaine compris entre l'axe des abscisses et la courbe de $f(x) = x^2 - ${lin([[a, 'x']])}$, pour $0 \le x \le ${2 * a}$.`, lignes: [r`$G(x) = \dfrac{x^3}{3} - ${fr(a, 2) === '1' ? '' : fr(a, 2)}x^2$ est une primitive de $f$.`, r`Donc $${D}_0^{${2 * a}} f(x)\,dx = G(${2 * a}) - G(0) = ${fr(2 * a ** 3, 3)}$.`, r`$f$ est continue sur $[0 ; ${2 * a}]$, donc $\mathcal{A} = ${fr(2 * a ** 3, 3)}$.`, r`Cette aire est aussi celle d'un rectangle de base $${2 * a}$ et de hauteur $${fr(a * a, 3)}$.`], fausse: 3,
        indice: r`Étudie le signe de $f$ sur $[0 ; ${2 * a}]$.`, indice2: r`Une intégrale compte négativement ce qui est sous l'axe. Une aire est-elle parfois négative ?`, pourquoi: r`$f(x) = x(x - ${a})$ est négative sur $[0 ; ${a}]$ : l'intégrale retranche cette partie au lieu de l'ajouter.`, correction: r`$\mathcal{A} = ${D}_0^{${2 * a}} |f(x)|\,dx = -${D}_0^${borne(a)} f + ${D}_{${a}}^{${2 * a}} f = ${fr(a ** 3, 6)} + ${fr(5 * a ** 3, 6)} = ${a ** 3}$.`
      }),
      () => ({
        intro: r`On calcule $I = ${D}_0^{\pi} ${a}\sin^2x\,dx$ en posant $u = \sin x$.`, lignes: [r`Quand $x = 0$, $u = 0$ ; quand $x = \pi$, $u = 0$.`, r`$du = \cos x\,dx$.`, r`De plus, $\cos^2x = 1 - u^2$.`, r`Donc $\cos x = \sqrt{1 - u^2}$ sur $[0 ; \pi]$, et $dx = \dfrac{du}{\sqrt{1 - u^2}}$.`, r`On obtient $I = ${D}_0^{\,0} \dfrac{${a}u^2}{\sqrt{1 - u^2}}\,du = 0$.`], fausse: 4,
        indice: r`$${a}\sin^2x$ est positive : $I$ peut-elle être nulle ?`, indice2: r`Quel est le signe de $\cos x$ quand $x \in \left]\frac{\pi}{2} ; \pi\right]$ ?`, pourquoi: r`$\sqrt{1 - u^2} = |\cos x|$, et $\cos x$ est négatif sur $\left]\frac{\pi}{2} ; \pi\right]$ : l'égalité n'est vraie que sur $\left[0 ; \frac{\pi}{2}\right]$.`, correction: r`On linéarise : $\sin^2x = \dfrac{1 - \cos(2x)}{2}$. Donc $I = ${fr(a, 2) === '1' ? '' : fr(a, 2)}\left[x - \dfrac{\sin(2x)}{2}\right]_0^{\pi} = ${a % 2 ? r`\dfrac{${a}\pi}{2}` : `${a === 2 ? '' : a / 2}\\pi`}$.`
      }),
      () => ({
        intro: r`On calcule $I = ${D}_{-${b}}^${borne(a)} \dfrac{dx}{x^2}$.`, lignes: [r`Pour $x \neq 0$, la dérivée de $-\dfrac{1}{x}$ est $\dfrac{1}{x^2}$.`, r`Donc $I = \left[-\dfrac{1}{x}\right]_{-${b}}^{\,${a}}$.`, r`Donc $I = -${fr(1, a)} - ${fr(1, b)} = ${fr(-a - b, a * b)}$.`], fausse: 2,
        indice: r`Quel est le signe de la fonction intégrée ? Et celui du résultat ?`, indice2: r`Que se passe-t-il en $0$ ?`, pourquoi: r`$0 \in [-${b} ; ${a}]$ et la fonction n'y est ni définie, ni bornée au voisinage. La formule $G(b) - G(a)$ demande une fonction continue sur tout le segment.`, correction: r`Cette intégrale n'existe pas au sens du chapitre. Le résultat négatif trouvé pour une fonction positive était un signal d'alerte.`
      }),
      () => ({
        intro: r`On calcule $I = ${D}_0^${borne(a)} \dfrac{x}{x^2 + ${b}}\,dx$ en posant $t = x^2 + ${b}$.`, lignes: [r`$dt = 2x\,dx$, donc $x\,dx = \dfrac{dt}{2}$.`, r`La fonction $\dfrac{x}{x^2 + ${b}}\,dx$ devient $\dfrac{dt}{2t}$.`, r`Donc $I = ${D}_0^${borne(a)} \dfrac{dt}{2t}$.`], fausse: 3,
        indice: r`Quand $x = 0$, que vaut $t$ ?`, indice2: r`Dans un changement de variable, on change trois choses.`, pourquoi: r`Les bornes n'ont pas été changées : $x = 0$ donne $t = ${b}$ et $x = ${a}$ donne $t = ${a * a + b}$.`, correction: r`$I = ${D}_{${b}}^{${a * a + b}} \dfrac{dt}{2t} = \dfrac{1}{2}\ln\left(${fr(a * a + b, b)}\right)$.`
      }),
      () => ({
        intro: r`On calcule $I = ${D}_0^{\pi} \sqrt{1 - \sin^2t}\,dt$.`, lignes: [r`La fonction $t \mapsto \sqrt{1 - \sin^2t}$ est continue sur $[0 ; \pi]$, donc $I$ existe.`, r`$1 - \sin^2t = \cos^2t$.`, r`Pour tout $t \in [0 ; \pi]$, $\sqrt{\cos^2t} = \cos t$.`, r`Donc $I = \big[\sin t\big]_0^{\pi} = 0$.`], fausse: 3,
        indice: r`Quel est le signe de $\cos t$ sur $[0 ; \pi]$ ?`, indice2: r`$\sqrt{y^2} = |y|$.`, pourquoi: r`$\sqrt{\cos^2t} = |\cos t|$, et $\cos t < 0$ sur $\left]\frac{\pi}{2} ; \pi\right]$.`, correction: r`$I = ${D}_0^{\pi/2} \cos t\,dt - ${D}_{\pi/2}^{\pi} \cos t\,dt = 1 + 1 = 2$.`
      }),
      () => ({
        intro: r`On calcule $I = ${D}_0^{\,1} x\,e^{${a}x}\,dx$ par parties.`, lignes: [r`On choisit $v(x) = x$ et $u'(x) = e^{${a}x}$.`, r`En dérivant $v$, on obtient $v'(x) = 1$.`, r`En primitivant $u'$, on obtient $u(x) = ${a}e^{${a}x}$.`, r`$I = \big[u(x)v(x)\big]_0^{\,1} - ${D}_0^{\,1} u(x)v'(x)\,dx$.`], fausse: 3,
        indice: r`Dérive la fonction $u$ proposée.`, indice2: r`Une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$.`, pourquoi: r`On a dérivé $e^{${a}x}$ au lieu de le primitiver : la dérivée de $${a}e^{${a}x}$ est $${a * a}e^{${a}x}$.`, correction: r`$u(x) = \dfrac{1}{${a}}e^{${a}x}$. On trouve $I = \dfrac{e^{${a}}}{${a}} - \dfrac{e^{${a}} - 1}{${a * a}}$.`
      }),
      () => ({
        intro: r`On étudie la limite de $I_n = ${D}_0^{\,1} ${a}nx^{n-1}\,dx$ quand $n \to +\infty$.`, lignes: [r`Pour tout $x \in [0 ; 1[$, $${a}nx^{n-1} \to 0$ quand $n \to +\infty$.`, r`Comme la fonction intégrée tend vers $0$ pour tout $x \in [0 ; 1[$, $I_n \to 0$.`, r`En particulier, $I_n \le \dfrac{1}{10}$ à partir d'un certain rang.`], fausse: 2,
        indice: r`Calcule $I_n$ pour $n \ge 1$.`, indice2: r`La limite d'une intégrale est-elle toujours l'intégrale de la limite ?`, pourquoi: r`On ne peut pas échanger limite et intégrale sans justification. Ici les fonctions deviennent très grandes près de $1$.`, correction: r`$I_n = \big[${a}x^n\big]_0^{\,1} = ${a}$ pour tout $n \ge 1$ : la limite est $${a}$.`
      }),
      () => ({
        intro: r`On cherche une primitive de $f(x) = \dfrac{1}{x^2 + ${a * a}}$ sur $\mathbb{R}$.`, lignes: [r`$x^2 + ${a * a} = ${a * a}\left(1 + \left(\dfrac{x}{${a}}\right)^2\right)$.`, r`La fonction $\arctan\left(\dfrac{x}{${a}}\right)$ a pour dérivée $\dfrac{1}{1 + \left(\frac{x}{${a}}\right)^2}$.`, r`Donc $\dfrac{1}{${a * a}}\arctan\left(\dfrac{x}{${a}}\right)$ est une primitive de $f$.`], fausse: 2,
        indice: r`Dérive soigneusement chaque fonction composée.`, indice2: r`$(\arctan u)' = \dfrac{u'}{1 + u^2}$.`, pourquoi: r`Il manque le facteur $u' = \dfrac{1}{${a}}$.`, correction: r`La dérivée de $\arctan\left(\dfrac{x}{${a}}\right)$ est $\dfrac{1}{${a}} \times \dfrac{1}{1 + \left(\frac{x}{${a}}\right)^2} = ${a}f(x)$. Une primitive de $f$ est donc $\dfrac{1}{${a}}\arctan\left(\dfrac{x}{${a}}\right)$.`
      })
    ])()));
  };

  const rectanglesINT = () => {
    const L = rnd(1, 3), p = rnd(2, 4), [f, a, K, why] = pick([
      ['x^2', 0, 2 * L, r`$|f'(x)| = 2x \le ${2 * L}$ sur $[0 ; ${L}]$`],
      ['x^3', 0, 3 * L * L, r`$|f'(x)| = 3x^2 \le ${3 * L * L}$ sur $[0 ; ${L}]$`],
      [r`\sin x`, 0, 1, r`$|f'(x)| = |\cos x| \le 1$, avec égalité en $0$`],
      ['e^{-x}', 0, 1, r`$|f'(x)| = e^{-x} \le 1$, avec égalité en $0$`],
      [r`\ln x`, 1, 1, r`$|f'(x)| = \dfrac{1}{x} \le 1$, avec égalité en $1$`]
    ]), n = Math.ceil(K * L * L * 10 ** p / 2 - 1e-9);
    return exo({
      title: 'Nombre de rectangles pour une précision donnée', skill: 'Contrôler l\'erreur de la méthode des rectangles',
      statement: r`On approche $${D}_{${a}}^${borne(a + L)} f(x)\,dx$, avec $f(x) = ${f}$, par la méthode des rectangles à gauche avec $n$ rectangles. On note $K$ le maximum de $|f'|$ sur $[${a} ; ${a + L}]$. L'erreur est au plus $\dfrac{K(b - a)^2}{2n}$.

**Quel est le plus petit entier $n$ pour lequel cette majoration garantit une erreur d'au plus $10^{-${p}}$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Calcule $f'$, puis son maximum en valeur absolue sur l'intervalle.`, hint2: r`Il faut $\dfrac{K(b - a)^2}{2n} \le 10^{-${p}}$, avec $b - a = ${L}$. Isole $n$.`,
      solution: r`${why}. Donc $K = ${K}$.

La longueur de l'intervalle est $${L}$. On veut $\dfrac{${K} \times ${L * L}}{2n} \le 10^{-${p}}$, c'est-à-dire $n \ge \dfrac{${K * L * L} \times 10^${p}}{2} = ${nb(K * L * L * 10 ** p / 2)}$.

Il faut $${nb(n)}$ rectangles.`
    });
  };

  const arctanINT = () => {
    const p = rnd(-3, 3), q = rnd(1, 5), k = rnd(1, 4), [u, w, m] = pick([[p, p + q, [1, 4]], [p - q, p + q, [1, 2]], [p - q, p, [1, 4]]]), v = red(k * m[0], m[1] * q), Q = lin([[1, 'x^2'], [-2 * p, 'x'], [p * p + q * q, '']]);
    const pi = (a, b) => `${a === 1 ? '' : a}π${b === 1 ? '' : '/' + b}`, X = p ? `x ${pm(-p)}` : 'x';
    return exo({
      title: 'Fraction dont le dénominateur n\'a pas de racine', skill: 'Primitiver avec une forme canonique et arctan',
      statement: r`**Calculer $I = ${D}_{${u}}^${borne(w)} \dfrac{${k}}{${Q}}\,dx$.**

*Donner un multiple de $\pi$, par exemple 3π/8.*`,
      answer: pi(...v), placeholder: 'Ex. : 3π/8',
      hint1: r`Calcule le discriminant du dénominateur, puis mets-le sous forme canonique.`, hint2: r`Une primitive de $\dfrac{1}{(x - p)^2 + q^2}$ est $\dfrac{1}{q}\arctan\left(\dfrac{x - p}{q}\right)$.`,
      solution: r`Le dénominateur n'a pas de racine réelle : $${Q} = ${p ? `(${X})^2` : 'x^2'} + ${q === 1 ? 1 : `${q}^2`}$.

Une primitive est $${fr(k, q) === '1' ? '' : fr(k, q)}\arctan\left(${q === 1 ? X : `\\dfrac{${X}}{${q}}`}\right)$.

En $${w}$, l'arctangente vaut $${w === p ? '0' : r`\dfrac{\pi}{4}`}$ ; en $${u}$, elle vaut $${u === p ? '0' : r`-\dfrac{\pi}{4}`}$. La différence est $\dfrac{\pi}{${m[1]}}$.

Donc $I = ${fr(k, q) === '1' ? '' : fr(k, q) + r` \times `}\dfrac{\pi}{${m[1]}}${v[1] === m[1] && v[0] === 1 && fr(k, q) === '1' ? '' : ` = ${v[1] === 1 ? `${v[0] === 1 ? '' : v[0]}\\pi` : `\\dfrac{${v[0] === 1 ? '' : v[0]}\\pi}{${v[1]}}`}`}$.`
    });
  };

  const simplesINT = () => {
    const p = rnd(1, 4), d = rnd(1, 3), q = p + d, a = rnd(0, 3), b = a + rnd(1, 4), R = red((b + p) * (a + q), (b + q) * (a + p)), k = d;
    return exo({
      title: 'Éléments simples et logarithme', skill: 'Intégrer une fraction par décomposition',
      statement: r`L'intégrale $I = ${D}_{${a}}^${borne(b)} \dfrac{${k}}{(x + ${p})(x + ${q})}\,dx$ s'écrit $\ln(c)$, avec $c$ rationnel.

**Combien vaut $c$ ?**

*Donner une fraction irréductible.*`,
      answer: ft(...R), placeholder: 'Ex. : 9/8',
      hint1: r`Écris la fraction sous la forme $\dfrac{\alpha}{x + ${p}} + \dfrac{\beta}{x + ${q}}$.`, hint2: r`Ici $\alpha = 1$ et $\beta = -1$. Regroupe ensuite les logarithmes en un seul.`,
      solution: r`$\dfrac{1}{x + ${p}} - \dfrac{1}{x + ${q}} = \dfrac{${k}}{(x + ${p})(x + ${q})}$ : la décomposition est immédiate.

Sur $[${a} ; ${b}]$, $x + ${p}$ et $x + ${q}$ sont strictement positifs. Donc $I = \left[\ln\dfrac{x + ${p}}{x + ${q}}\right]_{${a}}^{\,${b}} = \ln\left(${fr(b + p, b + q)}\right) - \ln\left(${fr(a + p, a + q)}\right)$.

La différence de deux logarithmes est le logarithme du quotient : $c = ${fr(b + p, b + q)} \times ${fr(a + q, a + p)} = ${fr(...R)}$.`
    });
  };

  const wallisINT = () => {
    const n = rnd(4, 9), k = rnd(1, 3), f = pick([r`\sin^${n}t`, r`\cos^${n}t`]); let v = [1, 1]; const pas = [];
    for (let m = n; m > 1; m -= 2) { v = qm(v, [m - 1, m]); pas.push(r`\dfrac{${m - 1}}{${m}}`); }
    const pair = n % 2 === 0; v = qm(v, [k, pair ? 2 : 1]);
    return exo({
      title: 'Calculer une intégrale de Wallis', skill: 'Utiliser une relation de récurrence entre intégrales',
      statement: r`On rappelle que $W_n = ${D}_0^{\pi/2} \sin^nt\,dt = ${D}_0^{\pi/2} \cos^nt\,dt$ vérifie $W_{n+2} = \dfrac{n + 1}{n + 2}W_n$.

**Calculer $${k === 1 ? '' : k}${D}_0^{\pi/2} ${f}\,dt$.**

*Donner ${pair ? r`un multiple de $\pi$, par exemple 3π/16` : 'une fraction irréductible'}.*`,
      answer: pair ? `${v[0] === 1 ? '' : v[0]}π/${v[1]}` : ft(...v), placeholder: pair ? 'Ex. : 3π/16' : 'Ex. : 8/15',
      hint1: r`Applique la relation plusieurs fois, en descendant de $2$ en $2$ depuis $${n}$. Où s'arrête-t-on ?`, hint2: r`$W_0 = \dfrac{\pi}{2}$ et $W_1 = 1$. La première étape est $W_{${n}} = ${pas[0]}\,W_{${n - 2}}$.`,
      solution: r`On descend de $2$ en $2$ jusqu'à $W_{${pair ? 0 : 1}} = ${pair ? r`\dfrac{\pi}{2}` : 1}$ :

$W_{${n}} = ${pas.join(r` \times `)} \times W_{${pair ? 0 : 1}}$.

${k === 1 ? 'On obtient' : r`On multiplie par $${k}$ et on obtient`} $${pair ? `\\dfrac{${v[0] === 1 ? '' : v[0]}\\pi}{${v[1]}}` : fr(...v)}$.`
    });
  };

  const suiteINT = () => {
    const n = rnd(3, 5), cas = rnd(0, 2), pas = []; let a = cas === 2 ? 1 : -1, b = -a; // I_0 = e - 1 ou 1 - 1/e
    for (let k = 1; k <= n; k++) { [a, b] = cas === 2 ? [k * a, k * b - 1] : [-k * a, 1 - k * b]; pas.push([k, a, b]); }
    const [I, rel, I0, u] = [[r`${D}_0^{\,1} x^n\,e^x\,dx`, 'I_n = e - nI_{n-1}', 'e - 1', r`on dérive $x^n$ et on primitive $e^x$`], [r`${D}_1^{e} (\ln x)^n\,dx`, 'I_n = e - nI_{n-1}', 'e - 1', r`on écrit $1 \times (\ln x)^n$, on primitive $1$ et on dérive $(\ln x)^n$`], [r`${D}_0^{\,1} x^n\,e^{-x}\,dx`, r`I_n = nI_{n-1} - \dfrac{1}{e}`, r`1 - \dfrac{1}{e}`, r`on dérive $x^n$ et on primitive $e^{-x}$`]][cas];
    const aff = (p, q) => (cas === 2 ? r`${p} ${q < 0 ? '-' : '+'} \dfrac{${Math.abs(q)}}{e}` : lin([[p, ''], [q, 'e']]));
    return exo({
      title: 'Suite d\'intégrales définie par récurrence', skill: 'Établir et utiliser une relation de récurrence',
      statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = ${I}$. On peut écrire $I_{${n}} = a + b${cas === 2 ? r` \times \dfrac{1}{e}` : 'e'}$, avec $a$ et $b$ entiers.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Cherche une relation entre $I_n$ et $I_{n-1}$ à l'aide d'une intégration par parties.`, hint2: r`Pour $n \ge 1$, ${u}. On obtient $${rel}$.`,
      solution: r`Par parties, ${u} : $${rel}$ pour $n \ge 1$. De plus, $I_0 = ${I0}$.

${pas.map(([k, p, q]) => r`• $I_{${k}} = ${aff(p, q)}$`).join('\n')}

Donc $a = ${a}$ et $b = ${b}$.`
    });
  };

  const limiteINT = () => {
    const a = rnd(1, 6), b = rnd(1, 6), c = rnd(0, 4), k = rnd(1, 3), N = lin([[a, 'x'], [c, '']]), v = red(k * (a + c), 1 + b);
    return exo({
      title: 'Équivalent d\'une suite d\'intégrales', skill: 'Trouver une limite avec une intégration par parties',
      statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = ${D}_0^{\,1} x^n \times \dfrac{${N}}{x + ${b}}\,dx$.

**Quelle est la limite de $${k === 1 ? '' : k}nI_n$ quand $n \to +\infty$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...v), placeholder: 'Ex. : 5/3',
      hint1: r`Intègre par parties en primitivant $x^n$. Quel terme reste quand on multiplie par $n$ ?`, hint2: r`Avec $f(x) = \dfrac{${N}}{x + ${b}}$ : $I_n = \dfrac{f(1)}{n + 1} - \dfrac{1}{n + 1}${D}_0^{\,1} x^{n+1}f'(x)\,dx$.`,
      solution: r`On pose $f(x) = \dfrac{${N}}{x + ${b}}$, dérivable et de dérivée continue sur $[0 ; 1]$. On primitive $x^n$ et on dérive $f$ :

$I_n = \left[\dfrac{x^{n+1}}{n + 1}f(x)\right]_0^{\,1} - \dfrac{1}{n + 1}${D}_0^{\,1} x^{n+1}f'(x)\,dx = \dfrac{f(1)}{n + 1} - \dfrac{J_n}{n + 1}$.

$f'$ est continue sur un segment, donc bornée par un réel $M$ : $|J_n| \le M${D}_0^{\,1} x^{n+1}\,dx = \dfrac{M}{n + 2} \to 0$.

Donc $nI_n \to f(1) = ${fr(a + c, 1 + b)}$${k === 1 ? '' : r`, et $${k}nI_n \to ${fr(...v)}$`}.`
    });
  };

  const minimumINT = () => {
    const p = rnd(1, 5), q = rnd(1, 4, [p]), k = rnd(1, 4), v = red(k * (2 * q + 1), p + q + 1), P = (n) => (n === 1 ? 'x' : `x^${n}`);
    return exo({
      title: 'Rendre une intégrale minimale', skill: 'Étudier une fonction définie par une intégrale',
      statement: r`Pour $m \in \mathbb{R}$, on pose $\Phi(m) = ${D}_0^{\,1} (${lin([[k, P(p)]])} - m${P(q)})^2\,dx$.

**Pour quelle valeur de $m$ ce nombre est-il minimal ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...v), placeholder: 'Ex. : 5/4',
      hint1: r`Développe le carré et utilise la linéarité : $\Phi(m)$ est un trinôme du second degré en $m$.`, hint2: r`Le minimum de $Am^2 - 2Bm + C$, avec $A > 0$, est atteint en $m = \dfrac{B}{A}$.`,
      solution: r`Par linéarité, $\Phi(m) = Am^2 - 2Bm + C$ avec $A = ${D}_0^{\,1} x^${2 * q}\,dx = \dfrac{1}{${2 * q + 1}}$, $B = ${D}_0^{\,1} ${lin([[k, P(p + q)]])}\,dx = ${fr(k, p + q + 1)}$ et $C$ indépendant de $m$.

$A > 0$ : ce trinôme est minimal en $m = \dfrac{B}{A} = ${fr(k, p + q + 1)} \times ${2 * q + 1} = ${fr(...v)}$.`
    });
  };

  const equationINT = () => {
    let a, b, k, m, num, den; do { a = rnd(-3, 4, [0]); b = rnd(-3, 4); k = pick([1, 2, 3, -1, -2]); m = rnd(0, 2); num = [k * (a * (m + 1) + b * (m + 2)), (m + 1) * (m + 2)]; den = [m + 1 - k, m + 1]; } while (!den[0] || !num[0]); // c = k∫t^m(at + b + c)dt
    const c = red(num[0] * den[1], num[1] * den[0]), T = m ? (m === 1 ? 't' : 't^2') : '', v = qa([b, 1], c), I = r`${D}_0^{\,1} ${T ? T + r`\,` : ''}f(t)\,dt`, K = `${k === 1 ? '' : k === -1 ? '-' : k}`;
    return exo({
      title: 'Équation contenant une intégrale', skill: 'Remplacer une intégrale par une constante inconnue',
      statement: r`$f$ est une fonction continue sur $\mathbb{R}$ telle que, pour tout $x \in \mathbb{R}$ :

$$f(x) = ${lin([[a, 'x'], [b, '']])} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${I}.$$

**Combien vaut $f(0)$ ?**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(...v), placeholder: 'Ex. : 5/3',
      hint1: r`L'intégrale ne dépend pas de $x$ : c'est une constante. Note $c = ${K}${I}$.`, hint2: r`Remplace $f(t)$ par $${lin([[a, 't'], [b, '']])} + c$ dans la définition de $c$ : tu obtiens une équation d'inconnue $c$.`,
      solution: r`On pose $c = ${K}${I}$. C'est un nombre, et $f(x) = ${lin([[a, 'x'], [b, '']])} + c$.

On remplace dans la définition de $c$ : $c = ${K}${D}_0^{\,1} ${T}(${lin([[a, 't'], [b, '']])} + c)\,dt = ${fr(...num)} ${k < 0 ? '-' : '+'} ${fr(Math.abs(k), m + 1) === '1' ? '' : fr(Math.abs(k), m + 1)}c$.

Donc $${fr(...den) === '1' ? '' : fr(...den) === '-1' ? '-' : fr(...den)}c = ${fr(...num)}$, soit $c = ${fr(...c)}$. ${b ? r`Ainsi $f(0) = ${b} + c = ${fr(...v)}$.` : r`Ainsi $f(0) = c = ${fr(...v)}$.`}`
    });
  };

  Object.assign(G, {
    'complement_L1-INT'(tier) {
      return tire(tier, {
        1: [moyenneINT, pariteINT, chaslesINT, aireINT, jugerINT],
        2: [encadreINT, variableINT, bornesINT, aireINT, simplesINT, ordreINT, jugerINT],
        3: [techniqueINT, doubleINT, trigoINT, erreurINT, rectanglesINT, arctanINT, ordreINT, jugerINT],
        4: [wallisINT, suiteINT, limiteINT, minimumINT, equationINT, ordreINT]
      });
    }
  });

  // ===================================================================== L1-PRF : démonstrations fondamentales
  // Une preuve : n (nom), s (sujet), e (étapes, dans l'ordre), m (à retenir), u (usages : [ce qui est utilisé, rang de l'étape, indice, explication])
  const PREUVES_PRF = {
    racine: () => {
      const n = pick([2, 3, 5, 7, 11, 13]);
      return {
        n: 'irrationalité d\'une racine carrée', s: r`On veut démontrer que $\sqrt{${n}}$ est irrationnel.`,
        e: [r`Par l'absurde, on suppose $\sqrt{${n}} = \dfrac{p}{q}$, avec $p, q \in \mathbb{N}^*$ et la fraction irréductible.`, r`On élève cette égalité au carré, puis on multiplie par $q^2$ : $p^2 = ${n}q^2$.`, r`Donc $${n}$ divise $p^2$. Comme $${n}$ est premier, il divise $p$ : on écrit $p = ${n}m$, avec $m \in \mathbb{N}^*$.`, r`On remplace $p$ par $${n}m$ : $${n * n}m^2 = ${n}q^2$, soit $q^2 = ${n}m^2$.`, r`Le nombre $${n}$ divise donc aussi $q^2$, puis $q$, par le même argument que pour $p$.`, r`Ainsi $${n}$ divise $p$ et $q$. C'est une contradiction.`],
        m: r`On suppose la fraction simplifiée au maximum, et on montre qu'on peut encore la simplifier.`,
        u: [
          [r`que la fraction est irréductible`, 6, r`Cette hypothèse est posée au départ, mais où sert-elle vraiment ?`, r`Un diviseur commun de $p$ et $q$ n'est une contradiction que si la fraction est irréductible. Sans cette hypothèse, trouver ce diviseur commun n'aurait rien d'absurde.`],
          [r`pour la première fois que $${n}$ est premier`, 3, r`Compare avec $4$ : $4$ divise $2^2$, mais pas $2$.`, r`« Si $${n}$ divise $p^2$, alors $${n}$ divise $p$ » est vrai parce que $${n}$ est premier. Pour $4$, ce serait faux : $4$ divise $2^2$, mais pas $2$.`]
        ]
      };
    },
    premiers: () => ({
      n: 'infinité des nombres premiers', s: r`On veut démontrer qu'il existe une infinité de nombres premiers.`,
      e: [r`Par l'absurde, on suppose qu'il n'y a que $n$ nombres premiers : $p_1, p_2, \dots, p_n$.`, r`Avec cette liste, on pose $N = p_1p_2 \cdots p_n + 1$.`, r`Cet entier $N$ est supérieur ou égal à $2$ : il a au moins un diviseur premier $p$.`, r`Ce nombre $p$ est l'un des $p_i$, donc $p$ divise le produit $p_1p_2 \cdots p_n$.`, r`$p$ divise alors la différence entre $N$ et ce produit, qui vaut $1$.`, r`Aucun nombre premier ne divise $1$ : c'est une contradiction.`],
      m: r`$N$ n'est pas forcément premier. On utilise seulement l'un de ses diviseurs premiers.`,
      u: [
        [r`que la liste $p_1, \dots, p_n$ contient tous les nombres premiers`, 4, r`Cette hypothèse est posée à l'étape 1. À quelle étape permet-elle de conclure quelque chose sur $p$ ?`, r`$p$ est un nombre premier. Il est dans la liste parce qu'on a supposé la liste complète.`],
        [r`que tout entier supérieur ou égal à $2$ a un diviseur premier`, 3, r`Où apparaît un diviseur premier pour la première fois ?`, r`C'est ce résultat, appliqué à $N \ge 2$, qui donne l'existence de $p$.`]
      ]
    }),
    geometrique: () => ({
      n: 'somme géométrique', s: r`Soit $q \neq 1$ un réel et $n \in \mathbb{N}$. On veut démontrer que $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.`,
      e: [r`On pose $S = 1 + q + q^2 + \dots + q^n$.`, r`On multiplie $S$ par $q$ : $qS = q + q^2 + \dots + q^{n+1}$.`, r`On soustrait les deux égalités. Les termes de $q$ à $q^n$ se détruisent : $S - qS = 1 - q^{n+1}$.`, r`On met $S$ en facteur dans cette différence : $(1 - q)S = 1 - q^{n+1}$.`, r`On divise les deux membres par $1 - q$, ce qui donne la formule.`],
      m: r`Multiplier par $q$ décale tous les termes d'un cran : la soustraction les fait disparaître.`,
      u: [[r`que $q \neq 1$`, 5, r`Que se passerait-il pour $q = 1$, étape par étape ?`, r`On ne peut diviser par $1 - q$ que s'il n'est pas nul. Pour $q = 1$, les étapes précédentes restent vraies, mais elles donnent seulement $0 = 0$.`]]
    }),
    injective: () => ({
      n: 'composée injective', s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`,
      e: [r`Soient $x$ et $x'$ dans $E$ tels que $f(x) = f(x')$.`, r`On applique $g$ aux deux membres de cette égalité : $g(f(x)) = g(f(x'))$.`, r`On reconnaît la composée : $(g \circ f)(x) = (g \circ f)(x')$.`, r`Comme $g \circ f$ est injective, on en déduit $x = x'$.`, r`On a montré que $f(x) = f(x')$ entraîne $x = x'$ : $f$ est injective.`],
      m: r`Pour montrer que $f$ est injective, on part toujours de $f(x) = f(x')$.`,
      u: [[r`l'hypothèse de l'énoncé, « $g \circ f$ est injective »`, 4, r`À quelle étape passe-t-on d'une égalité d'images à une égalité d'antécédents ?`, r`C'est l'injectivité de $g \circ f$ qui permet de passer de l'égalité des images à $x = x'$. Les étapes 2 et 3 sont vraies pour toutes les applications.`]]
    }),
    surjective: () => ({
      n: 'composée surjective', s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est surjective. On veut démontrer que $g$ est surjective.`,
      e: [r`Soit $z$ un élément quelconque de $G$. On cherche un antécédent de $z$ par $g$.`, r`Comme $g \circ f$ est surjective, il existe $x \in E$ tel que $(g \circ f)(x) = z$.`, r`Avec cet élément $x$, on pose $y = f(x)$. C'est un élément de $F$.`, r`On calcule $g(y) = g(f(x)) = z$ : $y$ est un antécédent de $z$ par $g$.`, r`Tout élément de $G$ a donc un antécédent par $g$ : $g$ est surjective.`],
      m: r`Pour montrer que $g$ est surjective, on part d'un élément quelconque de l'ensemble d'arrivée.`,
      u: [[r`l'hypothèse de l'énoncé, « $g \circ f$ est surjective »`, 2, r`À quelle étape affirme-t-on qu'un antécédent existe ?`, r`C'est la surjectivité de $g \circ f$ qui donne l'existence de $x$. La suite n'est qu'un calcul.`]]
    }),
    triangulaire: () => ({
      n: 'inégalité triangulaire', s: r`Soient $x$ et $y$ deux réels. On veut démontrer que $|x + y| \le |x| + |y|$.`,
      e: [r`On développe les carrés des deux membres : $(|x| + |y|)^2 = x^2 + 2|xy| + y^2$ et $|x + y|^2 = x^2 + 2xy + y^2$.`, r`On soustrait ces deux expressions : la différence vaut $2(|xy| - xy)$.`, r`Cette différence est positive ou nulle, car $xy \le |xy|$.`, r`On a donc $|x + y|^2 \le (|x| + |y|)^2$.`, r`Comme $|x + y|$ et $|x| + |y|$ sont positifs, ils sont rangés dans le même ordre que leurs carrés : $|x + y| \le |x| + |y|$.`],
      m: r`Pour comparer deux nombres positifs, on peut comparer leurs carrés.`,
      u: [
        [r`que la fonction carré est croissante sur $[0 ; +\infty[$`, 5, r`Où passe-t-on d'une inégalité entre carrés à une inégalité entre nombres ?`, r`On passe des carrés aux nombres. Sans la positivité, ce passage serait faux : $1^2 \le (-2)^2$, mais $1 > -2$.`],
        [r`qu'un nombre est toujours inférieur ou égal à sa valeur absolue`, 3, r`De quel signe est $|xy| - xy$, et pourquoi ?`, r`On applique cette propriété au nombre $xy$ : $xy \le |xy|$, donc $|xy| - xy \ge 0$.`]
      ]
    }),
    recurrence: () => ({
      n: 'principe de récurrence', s: r`On suppose que $P(n_0)$ est vraie et que, pour tout $n \ge n_0$, $P(n)$ entraîne $P(n + 1)$. On veut démontrer que $P(n)$ est vraie pour tout $n \ge n_0$.`,
      e: [r`Par l'absurde, on suppose que l'ensemble $A$ des entiers $n \ge n_0$ tels que $P(n)$ soit fausse n'est pas vide.`, r`Une partie non vide de $\mathbb{N}$ a un plus petit élément : on note $m$ celui de $A$.`, r`Comme $P(n_0)$ est vraie, cet entier $m$ n'est pas égal à $n_0$ : $m > n_0$.`, r`On a donc $m - 1 \ge n_0$. De plus, $m - 1 \notin A$, car $m$ est le plus petit élément de $A$ : $P(m - 1)$ est vraie.`, r`$P(m - 1)$ entraîne $P(m)$, donc $P(m)$ est vraie.`, r`Or $m \in A$, donc $P(m)$ est fausse : c'est une contradiction.`],
      m: r`On regarde le premier rang où la propriété serait fausse.`,
      u: [
        [r`l'initialisation`, 3, r`L'initialisation est la propriété $P(n_0)$. Où intervient-elle ?`, r`$P(n_0)$ vraie donne $n_0 \notin A$, donc $m > n_0$. Sans elle, $m = n_0$ serait possible et l'entier $m - 1$ ne serait pas concerné par l'hérédité.`],
        [r`l'hérédité`, 5, r`L'hérédité fait passer d'un rang au rang suivant.`, r`On passe de $P(m - 1)$ à $P(m)$ : c'est l'hérédité au rang $m - 1$.`],
        [r`que toute partie non vide de $\mathbb{N}$ a un plus petit élément`, 2, r`Où introduit-on un plus petit élément ?`, r`Cette propriété donne $m$. Elle est propre aux entiers naturels : $]0 ; 1]$ n'a pas de plus petit élément.`]
      ]
    }),
    unicite: () => ({
      n: 'unicité de la limite', s: r`On suppose que $u_n \to \ell$ et $u_n \to \ell'$. On veut démontrer que $\ell = \ell'$.`,
      e: [r`Par l'absurde, on suppose $\ell \neq \ell'$, et on pose $\varepsilon = \dfrac{|\ell - \ell'|}{3}$, qui est strictement positif.`, r`On applique les deux définitions avec ce $\varepsilon$ : il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \le \varepsilon$ pour $n \ge N_1$ et $|u_n - \ell'| \le \varepsilon$ pour $n \ge N_2$.`, r`On choisit un entier $n$ qui convient pour les deux : $n = \max(N_1, N_2)$.`, r`Pour ce $n$, l'inégalité triangulaire donne $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon$.`, r`On remplace $\varepsilon$ par sa valeur dans cette majoration : $|\ell - \ell'| \le \dfrac{2}{3}|\ell - \ell'|$.`, r`On divise par $|\ell - \ell'| > 0$ : on obtient $1 \le \dfrac{2}{3}$. C'est une contradiction.`],
      m: r`Un terme de la suite ne peut pas être très près de deux nombres éloignés.`,
      u: [
        [r`que la suite converge vers $\ell$ et vers $\ell'$`, 2, r`Où apparaissent les rangs $N_1$ et $N_2$ ?`, r`C'est la définition de la limite, appliquée deux fois avec le même $\varepsilon$, qui donne $N_1$ et $N_2$.`],
        [r`que $|u_n - \ell| \le \varepsilon$ et $|u_n - \ell'| \le \varepsilon$ pour un même entier $n$`, 4, r`Où ces deux majorations sont-elles ajoutées ?`, r`L'étape 3 choisit $n$ pour que les deux majorations soient vraies. L'étape 4 les ajoute : $\varepsilon + \varepsilon = 2\varepsilon$.`]
      ]
    }),
    monotone: () => ({
      n: 'limite monotone', s: r`Soit $(u_n)$ une suite réelle croissante et majorée. On veut démontrer qu'elle converge.`,
      e: [r`L'ensemble des termes $u_n$ est non vide et majoré : il a une borne supérieure $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le plus petit des majorants, $\ell - \varepsilon$ n'est pas un majorant.`, r`Il existe donc un rang $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, on a alors $u_n \ge u_N > \ell - \varepsilon$.`, r`Comme de plus $u_n \le \ell$, on obtient $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$ : $u_n \to \ell$.`],
      m: r`La limite est la borne supérieure de l'ensemble des termes.`,
      u: [
        [r`que la suite est majorée`, 1, r`Que faut-il pour avoir une borne supérieure ?`, r`Une partie non vide de $\mathbb{R}$ a une borne supérieure si elle est majorée. Sans cette hypothèse, $u_n = n$ tend vers $+\infty$.`],
        [r`que la suite est croissante`, 4, r`Où compare-t-on $u_n$ et $u_N$ ?`, r`$n \ge N$ donne $u_n \ge u_N$ parce que la suite est croissante. Sans cette hypothèse, $u_n = (-1)^n$ est majorée mais diverge.`]
      ]
    }),
    bornee: () => ({
      n: 'suite convergente donc bornée', s: r`Soit $(u_n)$ une suite réelle qui converge vers $\ell$. On veut démontrer qu'elle est bornée.`,
      e: [r`On applique la définition de la limite avec $\varepsilon = 1$ : il existe $N \in \mathbb{N}^*$ tel que $|u_n - \ell| \le 1$ pour tout $n \ge N$.`, r`Pour ces indices $n$, l'inégalité triangulaire donne $|u_n| \le |\ell| + 1$.`, r`Il reste les termes $u_0, \dots, u_{N-1}$. On note $K$ la plus grande de leurs valeurs absolues.`, r`On réunit les deux majorations en posant $M = \max(K, |\ell| + 1)$.`, r`Ainsi $|u_n| \le M$ pour tout $n \in \mathbb{N}$ : la suite est bornée.`],
      m: r`On contrôle tous les termes à partir d'un rang, et les premiers sont en nombre fini.`,
      u: [
        [r`qu'il n'y a qu'un nombre fini de termes avant le rang $N$`, 3, r`Où s'occupe-t-on des premiers termes ?`, r`Les termes $u_0, \dots, u_{N-1}$ sont en nombre fini : $K$ existe. Pour une infinité de nombres, le maximum pourrait ne pas exister.`],
        [r`que la suite converge`, 1, r`D'où vient le rang $N$ ?`, r`C'est la convergence qui donne le rang $N$, avec le choix $\varepsilon = 1$.`]
      ]
    }),
    somme: () => {
      const [a, b] = pick([[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7]]), P = a * b;
      return {
        n: 'irrationalité d\'une somme de racines', s: r`On sait que $\sqrt{${P}}$ est irrationnel. On veut démontrer que $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`,
        e: [r`Par l'absurde, on suppose que $s = \sqrt{${a}} + \sqrt{${b}}$ est rationnel.`, r`On élève $s$ au carré : $s^2 = ${a + b} + 2\sqrt{${P}}$.`, r`On isole la racine dans cette égalité : $\sqrt{${P}} = \dfrac{s^2 - ${a + b}}{2}$.`, r`Le membre de droite est rationnel, comme $s$ : on obtient que $\sqrt{${P}}$ est rationnel.`, r`C'est contraire à ce que l'on sait. Donc $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`],
        m: r`Une somme de deux irrationnels peut être rationnelle : il faut un vrai argument, ici le carré.`,
        u: [
          [r`que les sommes, produits et quotients de rationnels sont rationnels`, 4, r`Où affirme-t-on qu'une expression est rationnelle, sans que ce soit une hypothèse ?`, r`$s$ est rationnel, donc $s^2$, $s^2 - ${a + b}$ et sa moitié le sont aussi.`],
          [r`que $\sqrt{${P}}$ est irrationnel`, 5, r`Où se trouve la contradiction ?`, r`La preuve aboutit à « $\sqrt{${P}}$ est rationnel ». La contradiction vient de l'irrationalité de $\sqrt{${P}}$.`]
        ]
      };
    },
    tvi: () => ({
      n: 'théorème des valeurs intermédiaires', s: r`Soit $f$ une fonction continue sur $[a ; b]$, avec $f(a) < 0 < f(b)$. On veut démontrer que $f$ s'annule sur $[a ; b]$.`,
      e: [r`On pose $a_0 = a$ et $b_0 = b$. On a bien $f(a_0) \le 0 \le f(b_0)$.`, r`À partir de $[a_n ; b_n]$, on coupe en deux et on garde la moitié $[a_{n+1} ; b_{n+1}]$ pour laquelle $f(a_{n+1}) \le 0 \le f(b_{n+1})$.`, r`La longueur est divisée par $2$ à chaque découpage : $b_n - a_n = \dfrac{b - a}{2^n}$, qui tend vers $0$.`, r`Comme $(a_n)$ est croissante, $(b_n)$ décroissante et que leur différence tend vers $0$, elles ont une même limite $c \in [a ; b]$.`, r`En ce point $c$, on a $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$.`, r`On passe à la limite dans $f(a_n) \le 0 \le f(b_n)$ : $f(c) \le 0 \le f(c)$, donc $f(c) = 0$.`],
      m: r`On conserve le changement de signe à chaque étape, et la continuité permet de conclure à la limite.`,
      u: [
        [r`que $f$ est continue`, 5, r`Compare avec $f(x) = -1$ sur $[0 ; 1[$ et $f(1) = 1$ : quelle étape échoue ?`, r`$a_n \to c$ entraîne $f(a_n) \to f(c)$ parce que $f$ est continue en $c$. Les étapes précédentes restent vraies pour une fonction discontinue.`],
        [r`le théorème des suites adjacentes`, 4, r`Quelles sont les hypothèses de ce théorème ?`, r`L'étape 4 vérifie les trois hypothèses : une suite croissante, une suite décroissante, une différence qui tend vers $0$. Le théorème donne la limite commune.`],
        [r`que les inégalités larges passent à la limite`, 6, r`Où utilise-t-on des inégalités vraies pour tout $n$ ?`, r`$f(a_n) \le 0$ pour tout $n$ donne $f(c) \le 0$. Une inégalité stricte serait devenue large.`]
      ]
    }),
    bolzano: () => ({
      n: 'théorème de Bolzano-Weierstrass', s: r`Soit $(u_n)$ une suite réelle bornée. On veut démontrer qu'elle a une suite extraite convergente.`,
      e: [r`Il existe un segment $[a_0 ; b_0]$ qui contient tous les termes de la suite.`, r`On coupe ce segment en deux. L'une des moitiés contient $u_n$ pour une infinité d'indices $n$. On recommence avec elle : on obtient des segments emboîtés $[a_k ; b_k]$.`, r`Dans chacun de ces segments $[a_k ; b_k]$, on choisit un terme $u_{\varphi(k)}$, avec $\varphi(k + 1) > \varphi(k)$.`, r`La suite extraite ainsi construite vérifie $a_k \le u_{\varphi(k)} \le b_k$.`, r`Les deux suites qui l'encadrent sont adjacentes, car $b_k - a_k = \dfrac{b_0 - a_0}{2^k} \to 0$ : elles ont une même limite $\ell$.`, r`D'après le théorème des gendarmes, $u_{\varphi(k)} \to \ell$.`],
      m: r`On coupe en deux et on garde une moitié qui contient une infinité de termes.`,
      u: [
        [r`que la suite est bornée`, 1, r`Que se passerait-il pour $u_n = n$ ?`, r`Un segment contient tous les termes parce que la suite est bornée. Pour $u_n = n$, on ne pourrait même pas commencer.`],
        [r`que chaque segment contient une infinité de termes`, 3, r`Pourquoi peut-on toujours trouver un indice plus grand que le précédent ?`, r`Parmi une infinité d'indices, il y en a toujours un plus grand que $\varphi(k)$ : on peut imposer $\varphi(k + 1) > \varphi(k)$.`]
      ]
    }),
    rolle: () => ({
      n: 'théorème de Rolle', s: r`Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, avec $f(a) = f(b)$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f'(c) = 0$.`,
      e: [r`$f$ atteint son minimum $m$ et son maximum $M$ sur $[a ; b]$.`, r`Si $m = M$, $f$ est constante et tout $c \in\ ]a ; b[$ convient. On suppose désormais $m < M$.`, r`L'un au moins de ces deux nombres est différent de la valeur commune $f(a) = f(b)$ : il est atteint en un point $c$ **intérieur**. On suppose que c'est $M$ ; l'autre cas est identique.`, r`Comme $f(c)$ est le maximum, $\dfrac{f(x) - f(c)}{x - c}$ est négatif ou nul à droite de $c$, positif ou nul à gauche de $c$.`, r`Ce quotient tend vers $f'(c)$ des deux côtés : $f'(c) \le 0$ et $f'(c) \ge 0$.`, r`Ces deux inégalités donnent $f'(c) = 0$.`],
      m: r`À un extremum intérieur, le taux d'accroissement change de signe.`,
      u: [
        [r`que $f$ est continue sur le segment $[a ; b]$`, 1, r`Quel théorème garantit que $f$ a un maximum ?`, r`C'est le théorème des bornes atteintes. Il demande la continuité sur tout le segment, bornes comprises.`],
        [r`que $f(a) = f(b)$`, 3, r`Pour $f(x) = x$ sur $[0 ; 1]$, où se trouvent le minimum et le maximum ?`, r`Comme $f(a) = f(b)$, un extremum différent de cette valeur ne peut pas être atteint au bord. Pour $f(x) = x$ sur $[0 ; 1]$, les deux extremums sont au bord.`],
        [r`que $f$ est dérivable en $c$`, 5, r`Pour $f(x) = -|x|$ sur $[-1 ; 1]$, quelle étape échoue ?`, r`La dérivabilité donne une **même** limite à droite et à gauche. Pour $-|x|$ en $0$, on aurait $-1$ d'un côté et $1$ de l'autre.`]
      ]
    }),
    taf: () => ({
      n: 'théorème des accroissements finis', s: r`Soit $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`,
      e: [r`On note $\tau = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde.`, r`Avec ce nombre $\tau$, on définit $g(x) = f(x) - \tau(x - a)$ sur $[a ; b]$.`, r`Comme $f$, cette fonction $g$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. De plus, $g(a) = f(a)$ et $g(b) = f(b) - \tau(b - a) = f(a)$.`, r`Toutes les hypothèses sont vérifiées : il existe $c \in\ ]a ; b[$ tel que $g'(c) = 0$.`, r`On calcule $g'(c) = f'(c) - \tau$. Ainsi $f'(c) = \tau$, c'est-à-dire $f(b) - f(a) = f'(c)(b - a)$.`],
      m: r`On retranche une fonction affine pour se ramener à deux valeurs égales au bord.`,
      u: [
        [r`le théorème de Rolle`, 4, r`Quelle est la conclusion du théorème de Rolle ?`, r`On applique Rolle à $g$, et non à $f$. L'étape précédente sert à vérifier ses hypothèses.`],
        [r`la valeur de $\tau$ pour obtenir deux valeurs égales au bord`, 3, r`Pour quelle égalité ce choix de $\tau$ est-il fait ?`, r`$\tau(b - a) = f(b) - f(a)$ donne $g(b) = g(a)$. C'est la seule valeur de $\tau$ pour laquelle cette égalité est vraie.`]
      ]
    }),
    cauchy: () => ({
      n: 'inégalité de Cauchy-Schwarz', s: r`Soient $u$ et $v$ deux vecteurs du plan. On veut démontrer que $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`,
      e: [r`Si $v = \vec{0}$, les deux membres sont nuls. On suppose désormais $v \neq \vec{0}$.`, r`Pour $t \in \mathbb{R}$, on pose $P(t) = \|u + tv\|^2$ et on développe : $P(t) = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$.`, r`Le coefficient de $t^2$ n'est pas nul : $P$ est un trinôme du second degré.`, r`Ce trinôme ne prend que des valeurs positives ou nulles, donc son discriminant vérifie $\Delta \le 0$.`, r`On calcule ce discriminant : $4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2 \le 0$, soit $\langle u, v \rangle^2 \le \|u\|^2\|v\|^2$.`, r`On prend la racine carrée des deux membres : $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`],
      m: r`Un trinôme toujours positif ou nul ne peut pas avoir deux racines distinctes.`,
      u: [
        [r`que $v \neq \vec{0}$`, 3, r`Que devient $P(t)$ quand $v = \vec{0}$ ?`, r`$\|v\|^2 \neq 0$ parce que $v \neq \vec{0}$. Sinon, $P$ serait constant et n'aurait pas de discriminant.`],
        [r`que le carré d'une norme est positif ou nul`, 4, r`Pourquoi $P(t)$ n'est-il jamais strictement négatif ?`, r`$P(t) = \|u + tv\|^2 \ge 0$ pour tout $t$. Un trinôme à discriminant strictement positif prendrait des valeurs strictement négatives.`]
      ]
    }),
    rang: () => ({
      n: 'théorème du rang', s: r`Soit $E$ un espace vectoriel de dimension finie $n$ et $u : E \to F$ une application linéaire. On veut démontrer que $n = \dim \text{Ker}(u) + \text{rg}(u)$.`,
      e: [r`On choisit une base $(e_1, \dots, e_k)$ de $\text{Ker}(u)$.`, r`On la complète en une base $(e_1, \dots, e_n)$ de $E$.`, r`Les images des vecteurs de cette base de $E$ engendrent $\text{Im}(u)$. Les $k$ premières sont nulles : il reste $u(e_{k+1}), \dots, u(e_n)$.`, r`Pour montrer que ces $n - k$ images sont libres, on suppose $\displaystyle\sum_{i=k+1}^{n} \mu_iu(e_i) = 0$. Alors $v = \displaystyle\sum_{i=k+1}^{n} \mu_ie_i$ est dans $\text{Ker}(u)$.`, r`Ce vecteur $v$ est donc aussi une combinaison de $e_1, \dots, e_k$. Par unicité des coordonnées dans la base de $E$, tous les $\mu_i$ sont nuls.`, r`Ces $n - k$ images forment une base de $\text{Im}(u)$, donc $\text{rg}(u) = n - k$.`],
      m: r`On part d'une base du noyau et on la complète. Les images des vecteurs ajoutés forment une base de l'image.`,
      u: [
        [r`le théorème de la base incomplète`, 2, r`Ce théorème agrandit une famille libre.`, r`Une famille libre d'un espace de dimension finie se complète en une base : c'est ici que sert la dimension finie de $E$.`],
        [r`que $u(e_1) = \dots = u(e_k) = 0$`, 3, r`Où certaines images disparaissent-elles ?`, r`Les vecteurs $e_1, \dots, e_k$ sont dans le noyau : leurs images sont nulles et n'aident pas à engendrer $\text{Im}(u)$.`],
        [r`que la famille $(e_1, \dots, e_n)$ est libre`, 5, r`Où conclut-on que des coefficients sont nuls ?`, r`Les deux écritures de $v$ utilisent des vecteurs différents d'une même famille libre : tous les coefficients sont nuls.`]
      ]
    }),
    bornes: () => ({
      n: 'fonction continue sur un segment majorée', s: r`Soit $f$ une fonction continue sur le segment $[a ; b]$. On veut démontrer que $f$ est majorée.`,
      e: [r`Par l'absurde, on suppose que $f$ n'est pas majorée : pour tout $n \in \mathbb{N}$, il existe $x_n \in [a ; b]$ tel que $f(x_n) \ge n$.`, r`La suite $(x_n)$ ainsi définie est bornée : on peut en extraire une suite $(x_{\varphi(k)})$ qui converge vers un réel $c$.`, r`On a $a \le x_{\varphi(k)} \le b$ pour tout $k$, donc cette limite $c$ est dans $[a ; b]$.`, r`En ce point $c$ de $[a ; b]$, on a alors $f(x_{\varphi(k)}) \to f(c)$ : la suite $\big(f(x_{\varphi(k)})\big)$ est convergente.`, r`Or $f(x_{\varphi(k)}) \ge \varphi(k) \ge k$ : cette même suite tend vers $+\infty$. C'est une contradiction.`],
      m: r`Bolzano-Weierstrass donne un point $c$, le segment garantit que $f$ y est définie, la continuité donne la contradiction.`,
      u: [
        [r`le théorème de Bolzano-Weierstrass`, 2, r`Ce théorème s'applique à une suite bornée.`, r`$(x_n)$ est bornée, puisque ses termes sont dans $[a ; b]$. Le théorème donne une suite extraite convergente.`],
        [r`que l'intervalle contient ses bornes $a$ et $b$`, 3, r`Pour $f(x) = \dfrac{1}{x}$ sur $]0 ; 1]$, vers quoi tendrait $(x_n)$ ?`, r`Une limite conserve les inégalités larges : $c \in [a ; b]$. Sur $]0 ; 1]$, la limite pourrait être $0$, où $f(x) = \frac{1}{x}$ n'est pas définie.`],
        [r`que $f$ est continue`, 4, r`Où passe-t-on de $x_{\varphi(k)} \to c$ à une limite d'images ?`, r`La continuité de $f$ en $c$ donne $f(x_{\varphi(k)}) \to f(c)$.`]
      ]
    }),
    produit: () => ({
      n: 'suite bornée fois suite de limite nulle', s: r`On suppose que $u_n \to 0$ et que $(v_n)$ est bornée. On veut démontrer que $u_nv_n \to 0$.`,
      e: [r`Comme $(v_n)$ est bornée, il existe $M > 0$ tel que $|v_n| \le M$ pour tout $n$.`, r`Soit $\varepsilon > 0$. À l'aide de ce $M$, on pose $\varepsilon' = \dfrac{\varepsilon}{M}$, qui est strictement positif.`, r`On applique la définition de $u_n \to 0$ avec $\varepsilon'$ : il existe $N$ tel que $|u_n| \le \varepsilon'$ pour tout $n \ge N$.`, r`À partir de ce rang $N$, on a $|u_nv_n| \le \varepsilon' \times M = \varepsilon$.`, r`Un tel rang existe pour tout $\varepsilon > 0$ : $u_nv_n \to 0$.`],
      m: r`On choisit $\varepsilon'$ à la fin de la recherche, mais on l'écrit au début de la rédaction.`,
      u: [
        [r`que $u_n \to 0$`, 3, r`D'où vient le rang $N$ ?`, r`C'est la définition de la limite, avec $\varepsilon'$ à la place de $\varepsilon$, qui donne le rang $N$.`],
        [r`que $(v_n)$ est bornée`, 1, r`Avec $u_n = \dfrac{1}{n}$ et $v_n = n^2$, qu'est-ce qui n'existe pas ?`, r`L'existence de $M$ est exactement cette hypothèse. Il faut que $M$ ne dépende pas de $n$ : sinon, $\varepsilon'$ et $N$ en dépendraient aussi.`]
      ]
    })
  };
  const LISTE_PRF = {
    1: ['racine', 'premiers', 'geometrique', 'injective', 'surjective', 'triangulaire'], 2: ['triangulaire', 'recurrence', 'unicite', 'monotone', 'bornee', 'somme', 'produit', 'racine'],
    3: ['tvi', 'bolzano', 'rolle', 'taf', 'cauchy', 'unicite', 'monotone'], 4: ['rang', 'bornes', 'bolzano', 'rolle', 'cauchy', 'tvi']
  };
  const ordrePRF = (tier) => () => { const p = PREUVES_PRF[pick(LISTE_PRF[tier])](); return G._orderQuestion({ titre: `Ordonner une preuve : ${p.n}`, competence: 'Reconstituer une démonstration classique', sujet: p.s, etapes: p.e, retenir: p.m }); };
  const usagePRF = (tier) => () => {
    const p = PREUVES_PRF[pick(LISTE_PRF[tier])](), [quoi, k, ind, expl] = pick(p.u);
    return exo({
      title: 'Où sert cette hypothèse ?', skill: 'Repérer l\'étape où une hypothèse est utilisée',
      statement: `${p.s} Voici la preuve.\n\n${p.e.map((x, i) => `**Étape ${i + 1}.** ${x}`).join('\n\n')}\n\n**À quelle étape utilise-t-on ${quoi.replace(/,$/, '')} ?**\n\n*Écrire seulement le numéro de l'étape.*`,
      answer: String(k), acceptedAnswers: [`étape ${k}`], placeholder: 'Numéro de l\'étape',
      hint1: 'Une hypothèse peut être rappelée à une étape et n\'être utilisée que plus loin. Demande-toi quelle étape deviendrait fausse sans elle.', hint2: ind,
      solution: `C'est l'**étape ${k}**. ${expl}\n\n**Méthode.** On relit chaque étape en se demandant : « pourquoi a-t-on le droit d'écrire cela ? »`
    });
  };

  // Preuves à trous : t (texte avec (1), (2), (3)), j (phrases justes, dans l'ordre), f (phrases en trop, avec la raison)
  const TROUS_PRF = {
    racine: () => {
      const n = pick([2, 3, 5, 7]);
      return {
        s: r`On veut démontrer que $\sqrt{${n}}$ est irrationnel.`, t: r`On suppose $\sqrt{${n}} = \dfrac{p}{q}$, avec $p, q \in \mathbb{N}^*$, où l'on peut choisir **(1)**. Alors $p^2 = ${n}q^2$, donc $${n}$ divise $p^2$. On en déduit que $${n}$ divise $p$, car **(2)**. On écrit $p = ${n}m$, d'où $q^2 = ${n}m^2$ : de même, $${n}$ divise $q$. On conclut que **(3)**.`,
        j: [r`une fraction irréductible`, r`$${n}$ est un nombre premier`, r`$p$ et $q$ ont un diviseur commun : c'est une contradiction`],
        f: [[r`$p$ et $q$ premiers`, r`Une fraction irréductible n'est pas formée de deux nombres premiers : $\frac{4}{9}$ est irréductible.`], [r`$${n}$ n'est pas le carré d'un entier`, r`Cet argument ne suffit pas pour la divisibilité : $12$ n'est pas un carré, $12$ divise $6^2$, mais $12$ ne divise pas $6$.`]]
      };
    },
    premiers: () => ({
      s: r`On veut démontrer qu'il existe une infinité de nombres premiers.`, t: r`On suppose que $p_1, \dots, p_n$ sont tous les nombres premiers. On pose $N = p_1 \cdots p_n + 1$. Comme $N \ge 2$, on sait que **(1)**. Ce nombre divise le produit $p_1 \cdots p_n$, car **(2)**. Il divise donc la différence $N - p_1 \cdots p_n$. C'est impossible, car **(3)**.`,
      j: [r`$N$ a un diviseur premier`, r`c'est l'un des $p_i$`, r`cette différence vaut $1$`],
      f: [[r`$N$ est un nombre premier`, r`C'est faux en général : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$.`], [r`cette différence vaut $0$`, r`$N - p_1 \cdots p_n = 1$. D'ailleurs, tout entier divise $0$ : il n'y aurait pas de contradiction.`]]
    }),
    injective: () => ({
      s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`, t: r`Soient $x$ et $x'$ dans $E$ tels que **(1)**. On applique $g$ : on obtient **(2)**. Comme $g \circ f$ est injective, **(3)**. Donc $f$ est injective.`,
      j: [r`$f(x) = f(x')$`, r`$g(f(x)) = g(f(x'))$`, r`on a $x = x'$`],
      f: [[r`$x \neq x'$`, r`On ne pourrait rien en tirer en appliquant $g$ : deux éléments différents peuvent avoir la même image.`], [r`$g$ est injective`, r`On ne le sait pas, et c'est faux en général.`]]
    }),
    monotone: () => ({
      s: r`Soit $(u_n)$ une suite croissante et majorée. On veut démontrer qu'elle converge.`, t: r`L'ensemble des termes est non vide et majoré : on note $\ell$ **(1)**. Soit $\varepsilon > 0$. Il existe $N$ tel que $u_N > \ell - \varepsilon$, car **(2)**. Pour $n \ge N$, on a $u_n \ge u_N$, car **(3)**. Ainsi $\ell - \varepsilon < u_n \le \ell$, donc $|u_n - \ell| \le \varepsilon$.`,
      j: [r`sa borne supérieure`, r`$\ell - \varepsilon$ n'est pas un majorant`, r`la suite est croissante`],
      f: [[r`son plus grand élément`, r`Il n'existe pas toujours : $u_n = 1 - \frac{1}{n + 1}$ n'a pas de plus grand terme.`], [r`$u_n$ tend vers $\ell$`, r`C'est ce que l'on veut démontrer : on ne peut pas l'utiliser.`]]
    }),
    unicite: () => ({
      s: r`On suppose que $u_n \to \ell$, que $u_n \to \ell'$, et que $\ell \neq \ell'$. On cherche une contradiction.`, t: r`On choisit **(1)**. Il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \le \varepsilon$ pour $n \ge N_1$ et $|u_n - \ell'| \le \varepsilon$ pour $n \ge N_2$. Pour avoir les deux inégalités, on prend **(2)**. L'inégalité triangulaire donne **(3)**, ce qui est impossible.`,
      j: [r`$\varepsilon = \dfrac{|\ell - \ell'|}{3}$`, r`$n = \max(N_1, N_2)$`, r`$|\ell - \ell'| \le 2\varepsilon = \dfrac{2}{3}|\ell - \ell'|$`],
      f: [[r`$\varepsilon = |\ell - \ell'|$`, r`Avec ce choix, on obtiendrait $|\ell - \ell'| \le 2|\ell - \ell'|$, qui est toujours vrai.`], [r`$n = \min(N_1, N_2)$`, r`Avec le minimum, l'une des deux inégalités pourrait être fausse.`]]
    }),
    tvi: () => ({
      s: r`Soit $f$ continue sur $[a ; b]$, avec $f(a) < 0 < f(b)$. Une dichotomie donne $(a_n)$ croissante et $(b_n)$ décroissante, avec $f(a_n) \le 0 \le f(b_n)$ et $b_n - a_n = \dfrac{b - a}{2^n}$.`, t: r`Les deux suites ont une même limite $c$, car **(1)**. De plus, $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$, car **(2)**. En passant à la limite dans $f(a_n) \le 0 \le f(b_n)$, on obtient **(3)**. Donc $f(c) = 0$.`,
      j: [r`elles sont adjacentes`, r`$f$ est continue en $c$`, r`$f(c) \le 0$ et $f(c) \ge 0$`],
      f: [[r`elles sont bornées`, r`Une suite bornée peut diverger : ce n'est pas assez pour avoir une limite.`], [r`$f$ est croissante`, r`Rien ne le dit dans l'énoncé, et cela ne donnerait pas la limite de $f(a_n)$.`]]
    }),
    bolzano: () => ({
      s: r`Soit $(u_n)$ une suite bornée. On veut démontrer qu'elle a une suite extraite convergente.`, t: r`On part d'un segment qui contient tous les termes. À chaque étape, on le coupe en deux et on garde une moitié qui contient **(1)**. Dans le $k$-ième segment $[a_k ; b_k]$, on choisit un terme $u_{\varphi(k)}$, en imposant **(2)**. Alors $a_k \le u_{\varphi(k)} \le b_k$. Comme **(3)**, le théorème des gendarmes permet de conclure.`,
      j: [r`$u_n$ pour une infinité d'indices $n$`, r`$\varphi(k + 1) > \varphi(k)$`, r`$(a_k)$ et $(b_k)$ sont adjacentes`],
      f: [[r`au moins un terme de la suite`, r`Avec un seul terme, on ne pourrait pas continuer à choisir des indices de plus en plus grands.`], [r`$u_{\varphi(k+1)} \ge u_{\varphi(k)}$`, r`La suite extraite n'a pas besoin d'être croissante : ce sont les **indices** qui doivent augmenter.`]]
    }),
    rolle: () => ({
      s: r`Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, non constante, avec $f(a) = f(b)$. On veut démontrer que $f'$ s'annule sur $]a ; b[$.`, t: r`$f$ atteint son minimum et son maximum, car **(1)**. L'un des deux est atteint en un point $c \in\ ]a ; b[$, car **(2)**. Si c'est le maximum, $\dfrac{f(x) - f(c)}{x - c}$ est positif ou nul à gauche de $c$ et négatif ou nul à droite. Ce quotient tend vers $f'(c)$ des deux côtés. On conclut $f'(c) = 0$, car **(3)**.`,
      j: [r`$f$ est continue sur un segment`, r`$f(a) = f(b)$ et $f$ n'est pas constante`, r`$f'(c)$ est à la fois positif ou nul et négatif ou nul`],
      f: [[r`$f$ est dérivable sur $]a ; b[$`, r`Cela ne suffit pas pour avoir un maximum : $\frac{1}{x}$ est dérivable sur $]0 ; 1[$ et n'est pas majorée.`], [r`$f'$ est continue`, r`Ce n'est pas supposé, et la preuve n'en a pas besoin.`]]
    }),
    cauchy: () => ({
      s: r`Soient $u$ et $v \neq \vec{0}$ deux vecteurs. On veut démontrer que $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`, t: r`On pose $P(t) = \|u + tv\|^2 = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$. C'est un trinôme du second degré, car **(1)**. Pour tout $t$, **(2)**. On en déduit que **(3)**. En calculant $\Delta = 4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2$, on obtient l'inégalité.`,
      j: [r`$\|v\|^2 \neq 0$`, r`$P(t) \ge 0$`, r`$\Delta \le 0$`],
      f: [[r`$P(t) > 0$`, r`$P$ peut s'annuler : c'est le cas quand $u$ et $v$ sont colinéaires.`], [r`$\Delta \ge 0$`, r`Un trinôme à discriminant strictement positif change de signe, ce qui est exclu ici.`]]
    }),
    rang: () => ({
      s: r`Soit $E$ de dimension $n$ et $u : E \to F$ linéaire. On complète une base $(e_1, \dots, e_k)$ de $\text{Ker}(u)$ en une base $(e_1, \dots, e_n)$ de $E$.`, t: r`Les vecteurs $u(e_{k+1}), \dots, u(e_n)$ engendrent $\text{Im}(u)$, car **(1)**. Pour montrer qu'ils sont libres, on suppose $\displaystyle\sum_{i=k+1}^{n} \mu_iu(e_i) = 0$. Alors $v = \displaystyle\sum_{i=k+1}^{n} \mu_ie_i$ vérifie **(2)**, donc $v$ est combinaison de $e_1, \dots, e_k$. Tous les $\mu_i$ sont nuls, car **(3)**. Donc $\text{rg}(u) = n - k$.`,
      j: [r`les images de $e_1, \dots, e_k$ sont nulles`, r`$u(v) = 0$`, r`la famille $(e_1, \dots, e_n)$ est libre`],
      f: [[r`$v = 0$`, r`On ne le sait pas encore : on sait seulement que son image est nulle.`], [r`$u$ est injective`, r`Rien ne le dit. Si c'était le cas, le noyau serait réduit à $\{0\}$ et $k = 0$.`]]
    }),
    bornes: () => ({
      s: r`Soit $f$ continue sur $[a ; b]$. On suppose qu'elle n'est pas majorée et on cherche une contradiction.`, t: r`Pour tout $n \in \mathbb{N}$, on peut choisir $x_n \in [a ; b]$ tel que **(1)**. La suite $(x_n)$ est bornée : d'après **(2)**, une suite extraite $(x_{\varphi(k)})$ converge vers un réel $c \in [a ; b]$. Par continuité, $f(x_{\varphi(k)}) \to f(c)$. C'est une contradiction, car **(3)**.`,
      j: [r`$f(x_n) \ge n$`, r`le théorème de Bolzano-Weierstrass`, r`cette suite d'images tend vers $+\infty$`],
      f: [[r`$x_n \ge n$`, r`C'est impossible : $x_n$ reste dans $[a ; b]$. Ce sont les images qui sont grandes.`], [r`le théorème de la limite monotone`, r`La suite $(x_n)$ n'a aucune raison d'être monotone.`]]
    })
  };
  const TROUS_LISTE = { 1: ['racine', 'premiers', 'injective'], 2: ['racine', 'monotone', 'unicite', 'premiers'], 3: ['tvi', 'bolzano', 'rolle', 'cauchy', 'monotone'], 4: ['rang', 'bornes', 'rolle', 'bolzano'] };
  const trousPRF = (tier) => () => {
    const p = TROUS_PRF[pick(TROUS_LISTE[tier])](), L = 'ABCDE', list = G.shuffle([...p.j, ...p.f.map((x) => x[0])]), rep = p.j.map((x) => L[list.indexOf(x)]), F = p.f.map(([t, w]) => [L[list.indexOf(t)], w]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    return exo({
      title: 'Compléter une démonstration', skill: 'Justifier chaque étape d\'une preuve',
      statement: `${p.s} La preuve a trois trous.\n\n${p.t}\n\n${list.map((x, i) => `**${L[i]}.** ${x}`).join('\n\n')}\n\n**Quelles phrases faut-il mettre à la place de (1), (2) et (3) ?**\n\n*Écrire trois lettres dans l'ordre des trous, par exemple EDC. Deux phrases ne servent pas.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: '3 lettres',
      hint1: 'Lis d\'abord la preuve en entier. Chaque trou doit justifier ce qui le précède ou permettre ce qui le suit.', hint2: `Le trou (2) se remplit avec la phrase **${rep[1]}**.`,
      solution: `La réponse est **${rep.join('')}**.\n\n${p.j.map((x, i) => `**(${i + 1}) ${rep[i]}.** ${x}.`).join('\n\n')}\n\n**Les phrases en trop.**\n\n${F.map(([l, w]) => `**${l}.** ${w}`).join('\n\n')}`
    });
  };

  const FAUX_PRF = {
    heredite: () => {
      const p = rnd(3, 9);
      return {
        intro: r`On veut démontrer que $${p}$ divise $${p + 1}^n + 1$ pour tout $n \in \mathbb{N}$.`, lignes: [r`Soit $n$ un entier naturel. On suppose que $${p}$ divise $${p + 1}^n + 1$ : il existe $k \in \mathbb{Z}$ tel que $${p + 1}^n + 1 = ${p}k$.`, r`On a $${p + 1}^{n+1} + 1 = ${p + 1}\left(${p + 1}^n + 1\right) - ${p}$.`, r`Donc $${p + 1}^{n+1} + 1 = ${p}(${p + 1}k - 1)$, qui est un multiple de $${p}$.`, r`La propriété passe du rang $n$ au rang $n + 1$ : elle est donc vraie pour tout $n \in \mathbb{N}$.`, r`En particulier, $${p}$ divise $${p + 1}^{10} + 1$.`], fausse: 4,
        indice: r`Teste l'énoncé pour les premières valeurs de $n$.`, indice2: r`Une preuve par récurrence a deux parties. Laquelle manque ?`, pourquoi: r`Il n'y a pas d'**initialisation**. Pour $n = 0$, $${p + 1}^0 + 1 = 2$, qui n'est pas un multiple de $${p}$.`, correction: r`L'hérédité est juste, mais elle ne démarre jamais. L'énoncé est même faux pour tout $n$ : $${p + 1}^n + 1$ a pour reste $2$ dans la division par $${p}$.`
      };
    },
    exemples: () => {
      const p = pick([5, 11, 17, 41]), v = (n) => n * n + n + p;
      return {
        intro: r`On veut démontrer que $P(n) = n^2 + n + ${p}$ est un nombre premier pour tout $n \in \mathbb{N}$.`, lignes: [r`$P(0) = ${v(0)}$ est un nombre premier.`, r`$P(1) = ${v(1)}$, $P(2) = ${v(2)}$ et $P(3) = ${v(3)}$ sont premiers aussi.`, r`La propriété est vérifiée sur les premiers entiers, donc elle est vraie pour tout $n \in \mathbb{N}$.`, r`En particulier, $P(${p - 1})$ est un nombre premier.`], fausse: 3,
        indice: r`Combien de valeurs de $n$ ont été testées ?`, indice2: r`Calcule $P(${p - 1})$ en factorisant $n^2 + n = n(n + 1)$.`, pourquoi: r`Des exemples ne prouvent pas un énoncé qui commence par « pour tout ».`, correction: r`L'énoncé est faux : $P(${p - 1}) = ${p - 1} \times ${p} + ${p} = ${p}^2$, qui n'est pas premier. Un seul contre-exemple suffit.`
      };
    },
    minoree: () => {
      const a = rnd(1, 9), b = rnd(1, 5);
      return {
        intro: r`Soit $u_n = ${a} + \dfrac{${b}}{n + 1}$. On étudie sa limite.`, lignes: [r`$(u_n)$ est décroissante, car $n + 1$ augmente avec $n$.`, r`Tous ses termes sont strictement positifs : elle est minorée par $0$, donc elle converge vers un réel $\ell \ge 0$.`, r`Comme $(u_n)$ est décroissante et minorée par $0$, sa limite est $\ell = 0$.`, r`On a donc $u_n \le \dfrac{1}{10}$ à partir d'un certain rang.`], fausse: 3,
        indice: r`Calcule $u_n$ pour $n = 1000$.`, indice2: r`Le théorème de la limite monotone donne-t-il la valeur de la limite ?`, pourquoi: r`Le théorème donne l'**existence** de la limite, et $\ell \ge 0$. Un minorant n'est pas forcément la limite.`, correction: r`$\dfrac{${b}}{n + 1} \to 0$, donc $\ell = ${a}$ : c'est la borne inférieure des termes, le plus grand des minorants.`
      };
    },
    ecarts: () => {
      const a = rnd(1, 9), A = a === 1 ? '' : a;
      return {
        intro: r`Soit $u_n = ${A}\sqrt{n}$. On veut démontrer que cette suite converge.`, lignes: [r`Pour tout $n$, $u_{n+1} - u_n = \dfrac{${a}}{\sqrt{n + 1} + \sqrt{n}}$.`, r`Donc $u_{n+1} - u_n \to 0$.`, r`Soit $\varepsilon > 0$. Il existe un rang $N$ tel que $|u_{n+1} - u_n| \le \varepsilon$ pour tout $n \ge N$.`, r`Donc $(u_n)$ est une suite de Cauchy.`, r`Dans $\mathbb{R}$, toute suite de Cauchy converge : $(u_n)$ converge.`], fausse: 4,
        indice: r`Quelle est la limite de $${A}\sqrt{n}$ ?`, indice2: r`Dans la définition d'une suite de Cauchy, quels indices compare-t-on ?`, pourquoi: r`Pour une suite de Cauchy, $|u_p - u_q| \le \varepsilon$ pour **tous** $p, q \ge N$, et pas seulement pour deux indices voisins.`, correction: r`$(u_n)$ tend vers $+\infty$. De petits écarts peuvent s'accumuler : $u_{4n} - u_n = ${A}\sqrt{n}$ ne tend pas vers $0$.`
      };
    },
    composee: () => ({
      intro: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est surjective. On veut démontrer que $f$ est surjective.`,
      lignes: [r`Soit $y \in F$. On pose $z = g(y)$, qui est un élément de $G$.`, r`Comme $g \circ f$ est surjective, il existe $x \in E$ tel que $g(f(x)) = z$.`, r`On a donc $g(f(x)) = g(y)$, d'où $f(x) = y$.`, r`$y$ a un antécédent par $f$ : $f$ est surjective.`], fausse: 3,
      indice: r`Quelle propriété de $g$ permettrait de « simplifier par $g$ » ?`, indice2: r`$g(a) = g(b)$ entraîne $a = b$ seulement si $g$ est injective. Est-ce dans l'énoncé ?`, pourquoi: r`Rien ne dit que $g$ est injective : $g(f(x)) = g(y)$ n'entraîne pas $f(x) = y$.`, correction: r`L'énoncé est faux. Avec $E = \{0\}$, $F = \{0, 1\}$, $G = \{0\}$, $f(0) = 0$ et $g$ constante, $g \circ f$ est surjective, mais $1$ n'a pas d'antécédent par $f$. C'est $g$ qui est surjective.`
    }),
    somme: () => {
      const [a, b] = pick([[2, 3], [2, 5], [3, 5], [5, 7], [3, 7], [2, 7]]);
      return {
        intro: r`On veut démontrer que $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`, lignes: [r`$${a}$ et $${b}$ sont premiers, donc $\sqrt{${a}}$ et $\sqrt{${b}}$ sont irrationnels.`, r`Or la somme de deux nombres irrationnels est irrationnelle.`, r`Donc $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`], fausse: 2,
        indice: r`La conclusion est vraie, mais cela ne prouve pas que le raisonnement est juste.`, indice2: r`Que vaut $\sqrt{2} + (-\sqrt{2})$ ?`, pourquoi: r`$\sqrt{2}$ et $-\sqrt{2}$ sont irrationnels, et leur somme vaut $0$.`, correction: r`Si $s = \sqrt{${a}} + \sqrt{${b}}$ était rationnel, $s^2 = ${a + b} + 2\sqrt{${a * b}}$ le serait aussi, donc $\sqrt{${a * b}}$ aussi : c'est faux.`
      };
    },
    unicite: () => ({
      intro: r`On suppose que $u_n \to \ell$ et $u_n \to \ell'$, avec $\ell \neq \ell'$. On cherche une contradiction.`, lignes: [r`On pose $\varepsilon = \dfrac{|\ell - \ell'|}{2}$, qui est strictement positif.`, r`À partir d'un certain rang, $|u_n - \ell| \le \varepsilon$ et $|u_n - \ell'| \le \varepsilon$.`, r`Pour un tel $n$, $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon$.`, r`On obtient $|\ell - \ell'| \le |\ell - \ell'|$ : c'est une contradiction.`, r`La limite d'une suite est donc unique.`], fausse: 4,
      indice: r`Relis l'inégalité finale : est-elle vraiment impossible ?`, indice2: r`$x \le x$ est toujours vrai. Il faut un $\varepsilon$ un peu plus petit.`, pourquoi: r`L'inégalité $|\ell - \ell'| \le |\ell - \ell'|$ est vraie : elle ne contredit rien.`, correction: r`Avec $\varepsilon = \dfrac{|\ell - \ell'|}{3}$, on obtient $|\ell - \ell'| \le \dfrac{2}{3}|\ell - \ell'|$, qui est faux car $|\ell - \ell'| > 0$.`
    }),
    produit: () => ({
      intro: r`Soit $(u_n)$ une suite qui tend vers $0$ et $(v_n)$ une suite quelconque de réels non nuls. On veut démontrer que $u_nv_n \to 0$.`, lignes: [r`Soit $\varepsilon > 0$. On cherche un rang $N$ tel que $|u_nv_n| \le \varepsilon$ pour tout $n \ge N$.`, r`Il suffit d'avoir $|u_n| \le \dfrac{\varepsilon}{|v_n|}$ pour tout $n \ge N$.`, r`Comme $u_n \to 0$, la définition de la limite appliquée à $\varepsilon' = \dfrac{\varepsilon}{|v_n|} > 0$ donne un tel rang $N$.`, r`Donc $u_nv_n \to 0$.`], fausse: 3,
      indice: r`Teste l'énoncé avec $u_n = \dfrac{1}{n}$ et $v_n = n^2$ (pour $n \ge 1$).`, indice2: r`Dans la définition de la limite, $\varepsilon'$ est fixé avant $N$, donc avant $n$.`, pourquoi: r`$\varepsilon'$ dépend de $n$. Or, dans la définition, $\varepsilon'$ est un nombre fixé, choisi avant $n$.`, correction: r`Il faut une borne $M > 0$ avec $|v_n| \le M$ pour tout $n$. On prend alors $\varepsilon' = \dfrac{\varepsilon}{M}$, qui ne dépend pas de $n$. Sans cette hypothèse, l'énoncé est faux : $\dfrac{1}{n} \times n^2 = n$.`
    }),
    majoree: () => {
      const a = rnd(2, 9);
      return {
        intro: r`Soit $u_n = ${a}(-1)^n$. On veut démontrer que cette suite converge.`, lignes: [r`Pour tout $n$, $u_n \le ${a}$ : l'ensemble des termes a une borne supérieure $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell - \varepsilon$ n'est pas un majorant, il existe $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, on a $u_n \ge u_N > \ell - \varepsilon$.`, r`Donc $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$, et la suite converge vers $\ell$.`], fausse: 3,
        indice: r`Quelle hypothèse du théorème de la limite monotone n'est pas vérifiée ?`, indice2: r`Compare $u_N$ et $u_{N+1}$.`, pourquoi: r`$u_n \ge u_N$ pour $n \ge N$ demande une suite croissante. Ici, si $u_N = ${a}$, alors $u_{N+1} = -${a}$.`, correction: r`La suite diverge : ses termes de rang pair valent $${a}$ et ses termes de rang impair $-${a}$. Être majorée ne suffit pas, il faut aussi être croissante.`
      };
    },
    bord: () => {
      const a = rnd(2, 9), b = rnd(1, 5);
      return {
        intro: r`Soit $f(x) = ${a}x$ sur $[0 ; ${b}]$. On étudie son maximum.`, lignes: [r`$f$ est continue sur le segment $[0 ; ${b}]$ : elle atteint son maximum.`, r`$f$ est croissante, donc ce maximum est atteint en $c = ${b}$.`, r`$f$ est dérivable et $f(c)$ est un maximum, donc $f'(c) = 0$.`, r`La courbe de $f$ a donc une tangente horizontale au point d'abscisse $${b}$.`], fausse: 3,
        indice: r`Calcule $f'(x)$ directement.`, indice2: r`La preuve de Rolle utilise des points des deux côtés de $c$.`, pourquoi: r`« Un extremum annule la dérivée » n'est vrai qu'en un point **intérieur**. Ici, $c$ est au bord, et $f'(c) = ${a}$.`, correction: r`Au bord droit, le quotient $\dfrac{f(x) - f(c)}{x - c}$ n'est défini que pour $x < c$ : on obtient seulement $f'(c) \ge 0$.`
      };
    },
    deuxc: () => ({
      intro: r`Soient $f$ et $g$ continues sur $[a ; b]$ et dérivables sur $]a ; b[$, avec $g' \neq 0$ sur $]a ; b[$. On veut démontrer qu'il existe $c$ tel que $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$.`, lignes: [r`D'après le théorème des accroissements finis appliqué à $f$, il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`, r`En appliquant le même théorème à $g$, on a pour ce même $c$ : $g(b) - g(a) = g'(c)(b - a)$.`, r`On divise les deux égalités membre à membre, ce qui donne le résultat.`], fausse: 2,
      indice: r`Le nombre $c$ dépend-il de la fonction ?`, indice2: r`Teste avec $f(x) = x^2$ et $g(x) = x^3$ sur $[0 ; 1]$.`, pourquoi: r`Le théorème donne un $c$ pour $f$ et un $d$ pour $g$, sans raison d'être égaux. Pour $x^2$ et $x^3$ sur $[0 ; 1]$ : $c = \frac{1}{2}$ et $d = \frac{1}{\sqrt{3}}$.`, correction: r`On applique Rolle à $h(x) = \big(f(b) - f(a)\big)g(x) - \big(g(b) - g(a)\big)f(x)$, qui vérifie $h(a) = h(b)$. L'énoncé est vrai, mais il demande cette nouvelle fonction.`
    }),
    noyau: () => {
      const k = rnd(2, 9);
      return {
        intro: r`Soit $u : \mathbb{R}^2 \to \mathbb{R}^2$ l'application linéaire $u(x, y) = (${k}y, 0)$. On étudie son noyau et son image.`, lignes: [r`$u(x, y) = (0, 0) \iff y = 0$, donc $\dim \text{Ker}(u) = 1$.`, r`D'après le théorème du rang, $\text{rg}(u) = 2 - 1 = 1$.`, r`Comme $\dim \text{Ker}(u) + \dim \text{Im}(u) = 2$, on a $\text{Ker}(u) \cap \text{Im}(u) = \{0\}$.`, r`Donc $\mathbb{R}^2 = \text{Ker}(u) \oplus \text{Im}(u)$.`], fausse: 3,
        indice: r`Écris une base du noyau et une base de l'image.`, indice2: r`Le théorème du rang donne une égalité de dimensions, et rien sur l'intersection.`, pourquoi: r`$\text{Ker}(u) = \text{Vect}\big((1, 0)\big)$ et $\text{Im}(u) = \text{Vect}\big((1, 0)\big)$ : l'intersection est une droite.`, correction: r`Le noyau et l'image sont ici égaux : ils ne sont pas supplémentaires. L'égalité des dimensions ne suffit pas, il faut vérifier l'intersection.`
      };
    },
    extraite: () => ({
      intro: r`Soit $(u_n)$ une suite bornée. On veut en extraire une suite convergente.`, lignes: [r`Par dichotomie, on construit des segments emboîtés $[a_k ; b_k]$, dont la longueur tend vers $0$, et qui contiennent $u_n$ pour une infinité d'indices $n$.`, r`Pour chaque $k$, on choisit un indice $\varphi(k)$ tel que $u_{\varphi(k)} \in [a_k ; b_k]$.`, r`Les $\varphi(k)$ sont des entiers naturels, donc $(u_{\varphi(k)})$ est une suite extraite de $(u_n)$.`, r`Par encadrement, $(u_{\varphi(k)})$ converge.`], fausse: 3,
      indice: r`Quelle est la définition exacte d'une suite extraite ?`, indice2: r`Avec ce choix des indices, a-t-on le droit de prendre $\varphi(k) = 5$ pour plusieurs valeurs de $k$ ?`, pourquoi: r`Il faut que $\varphi$ soit **strictement croissante**. Avec ce choix, on pourrait reprendre plusieurs fois le même indice, ou revenir en arrière.`, correction: r`On impose $\varphi(k + 1) > \varphi(k)$. C'est possible, car il y a une infinité d'indices dans chaque segment.`
    }),
    dicho: () => {
      const a = rnd(1, 9);
      return {
        intro: r`Soit $f(x) = -${a}$ sur $[0 ; 1[$ et $f(1) = ${a}$. On applique la preuve du théorème des valeurs intermédiaires.`, lignes: [r`$f(0) < 0 < f(1)$. La dichotomie donne $a_n = 1 - \dfrac{1}{2^n}$ et $b_n = 1$, avec $f(a_n) \le 0 \le f(b_n)$.`, r`Ces deux suites sont adjacentes et leur limite commune est $c = 1$.`, r`Comme $a_n \to c$, on a $f(a_n) \to f(c)$.`, r`En passant à la limite, $f(c) \le 0 \le f(c)$, donc $f(c) = 0$.`], fausse: 3,
        indice: r`Calcule $f(a_n)$ pour tout $n$, puis $f(c)$.`, indice2: r`Quelle propriété de $f$ faut-il pour écrire $f(a_n) \to f(c)$ ?`, pourquoi: r`$f(a_n) = -${a}$ pour tout $n$, mais $f(c) = f(1) = ${a}$. Ce passage demande que $f$ soit continue en $c$, ce qui est faux ici.`, correction: r`$f$ ne s'annule jamais. Sans la continuité, la dichotomie trouve seulement le point où $f$ change de signe.`
      };
    },
    segment: () => ({
      intro: r`Soit $f$ une fonction continue sur $]0 ; 1]$. On veut démontrer qu'elle est majorée.`, lignes: [r`Sinon, pour tout $n \in \mathbb{N}$, il existe $x_n \in\ ]0 ; 1]$ tel que $f(x_n) \ge n$.`, r`La suite $(x_n)$ est bornée : une suite extraite $(x_{\varphi(k)})$ converge vers un réel $c$.`, r`Comme $0 < x_{\varphi(k)} \le 1$, on a $0 < c \le 1$.`, r`$f$ est continue en $c$, donc $f(x_{\varphi(k)}) \to f(c)$. Or $f(x_{\varphi(k)}) \ge k$ : c'est une contradiction.`], fausse: 3,
      indice: r`Teste avec $f(x) = \dfrac{1}{x}$ : quelle suite $(x_n)$ peut-on prendre ?`, indice2: r`Que devient une inégalité stricte à la limite ?`, pourquoi: r`Une inégalité stricte devient large à la limite : on a seulement $0 \le c \le 1$. Si $c = 0$, $f$ n'est pas définie en $c$.`, correction: r`L'énoncé est faux : $f(x) = \dfrac{1}{x}$ est continue sur $]0 ; 1]$ et n'est pas majorée. Il faut un segment $[a ; b]$.`
    })
  };
  const FAUX_LISTE = { 1: ['composee', 'somme', 'bord', 'heredite', 'exemples'], 2: ['composee', 'somme', 'unicite', 'majoree', 'bord', 'heredite', 'exemples'], 3: ['unicite', 'produit', 'majoree', 'dicho', 'extraite', 'deuxc', 'minoree'], 4: ['deuxc', 'noyau', 'extraite', 'segment', 'produit', 'ecarts'] };
  const fauxPRF = (tier) => () => fautive(Object.assign({ titre: 'Trouver l\'erreur dans une démonstration', competence: 'Contrôler chaque étape d\'une démonstration', amorce: true }, FAUX_PRF[pick(FAUX_LISTE[tier])]()));

  Object.assign(G, {
    'complement_L1-PRF'(tier) {
      const t = tier, F = [ordrePRF(t), usagePRF(t), trousPRF(t), fauxPRF(t)];
      return tire(tier, { 1: F, 2: F, 3: F, 4: F });
    }
  });
})();

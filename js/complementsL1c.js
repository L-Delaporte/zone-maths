/**
 * Exercices générés de L1-CAL (sommes, binôme, trigonométrie, inégalités) : README, « Aides à l'apprentissage dans l'entraînement ».
 * ['complement_L1-CAL'](palier) renvoie un exercice ; ce chapitre n'a pas d'autre générateur (js/generatorsCore.js, part de 0,85, le reste vient
 * des exercices rédigés de js/data/data_L1-CAL.js).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l1c.js, lancé par test_complements_sup.js.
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
  /** Fraction réduite, en LaTeX (« -\dfrac{3}{4} ») et à saisir (« -3/4 ») */
  const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
  const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\dfrac{${nb(Math.abs(p))}}{${nb(q)}}`; };
  const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
  /** Somme écrite proprement : lin([[2, 'x'], [-1, 'y'], [3, '']]) = « 2x - y + 3 » */
  const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  const som = (i, a, b, t) => r`\displaystyle\sum_{${i}=${a}}^{${b}} ${t}`;
  const binom = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); };
  const facto = (n) => (n < 2 ? 1 : n * facto(n - 1));
  const suite = (a, b, f) => { const l = []; for (let k = a; k <= b; k++) l.push(f(k)); return l; };
  /** Exposant : rien si c'est 1 */
  const ex = (e) => (e === 1 ? '' : `^{${e}}`);
  /** Angle n × π/d (d = 12 en général), en LaTeX et à saisir */
  const angT = (n, d = 12) => { const [p, q] = red(n, d); return p === 0 ? '0' : q === 1 ? `${p < 0 ? '-' : ''}${Math.abs(p) === 1 ? '' : Math.abs(p)}\\pi` : r`${p < 0 ? '-' : ''}\dfrac{${Math.abs(p) === 1 ? '' : Math.abs(p)}\pi}{${q}}`; };
  const angS = (n, d = 12) => { const [p, q] = red(n, d); return p === 0 ? '0' : `${p < 0 ? '-' : ''}${Math.abs(p) === 1 ? '' : Math.abs(p)}π${q === 1 ? '' : `/${q}`}`; };
  /** Période 2kπ divisée par n, simplifiée : « k\pi » pour n = 2 */
  const tour = (n) => { const [p, q] = red(2, n), h = r`${p === 1 ? '' : p}k\pi`; return q === 1 ? h : r`\dfrac{${h}}{${q}}`; };
  /** Valeurs remarquables : écriture, et angle de référence en π/12 pour le cosinus et pour le sinus */
  const REMARQ = [[r`\dfrac{1}{2}`, 4, 2, '1'], [r`\dfrac{\sqrt{2}}{2}`, 3, 3, r`\sqrt{2}`], [r`\dfrac{\sqrt{3}}{2}`, 2, 4, r`\sqrt{3}`]];
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  /** Quatre propositions tirées d'une banque [texte, vrai ou faux, justification], dont une à trois justes */
  const juger = (o, banque) => {
    const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
    return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
  };
  /** Travail en lignes numérotées, dont une est la première fausse */
  const fautive = (o) => exo({
    title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un calcul',
    statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe travail contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`, `la ligne ${o.fausse}`], placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
    solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Travail corrigé.** ${o.correction}`
  });
  const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';

  // ===================================================================== Palier 1
  const lireCAL = () => {
    const m = rnd(1, 3), n = m + rnd(3, 4), c = rnd(1, 5), s = pick([1, -1]);
    const [t, f] = pick([
      [r`(k^2 ${pm(s * c)})`, (k) => k * k + s * c], [r`k(k + ${c})`, (k) => k * (k + c)], [r`(-1)^k\,k`, (k) => (k % 2 ? -k : k)],
      [r`2^k`, (k) => 2 ** k], [r`(-1)^k\,k^2`, (k) => (k % 2 ? -k * k : k * k)], [r`(k - ${c})^2`, (k) => (k - c) ** 2]
    ]), L = suite(m, n, f), v = L.reduce((x, y) => x + y, 0);
    return exo({
      title: 'Lire une petite somme', skill: 'Lire le symbole Σ et écrire tous les termes',
      statement: r`**Calculer $S = ${som('k', m, n, t)}$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Remplace $k$ par $${m}$, puis par $${m + 1}$, et ainsi de suite jusqu'à $${n}$. Écris tous les termes.`, hint2: r`Il y a $${n} - ${m} + 1 = ${n - m + 1}$ termes à additionner. Le premier vaut $${L[0]}$.`,
      solution: r`On écrit les $${n - m + 1}$ termes, de $k = ${m}$ à $k = ${n}$ :

$$S = ${lin(L.map((x) => [x, '']))} = ${v}.$$${L.includes(0) ? '\n\nUn des termes est nul : il ne change pas le total.' : ''}`
    });
  };

  const affineCAL = () => {
    const n = pick([10, 20, 30, 40, 50, 99, 100]), a = rnd(2, 6), b = rnd(-9, 9, [0]), v = a * n * (n + 1) / 2 + b * n;
    return exo({
      title: 'Somme d\'une expression affine', skill: 'Utiliser la linéarité et la somme des premiers entiers',
      statement: r`**Calculer $S = ${som('k', 1, n, `(${lin([[a, 'k'], [b, '']])})`)}$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Sépare la somme en deux : une somme de multiples de $k$ et une somme de termes constants.`, hint2: r`$${som('k', 1, 'n', 'k')} = \dfrac{n(n + 1)}{2}$, et une constante est additionnée autant de fois qu'il y a de termes.`,
      solution: r`Par linéarité, $S = ${a}\displaystyle\sum_{k=1}^{${n}} k ${b < 0 ? '-' : '+'} \sum_{k=1}^{${n}} ${Math.abs(b)}$.

• $\displaystyle\sum_{k=1}^{${n}} k = \dfrac{${n} \times ${n + 1}}{2} = ${nb(n * (n + 1) / 2)}$.
• Le terme constant est additionné $${n}$ fois : $${n} \times ${Math.abs(b)} = ${n * Math.abs(b)}$.

Donc $S = ${a} \times ${nb(n * (n + 1) / 2)} ${pm(b * n)} = ${nb(v)}$.

**Contrôle.** Les termes extrêmes sont $${a + b}$ et $${a * n + b}$ : leur moyenne, multipliée par $${n}$, donne bien $${nb(v)}$.`
    });
  };

  const geoCAL = () => {
    const q = pick([2, 3, -2, 5, [1, 2], [1, 3]]), inv = Array.isArray(q), m = rnd(0, 3), N = q === 5 ? rnd(3, 4) : q === 3 || inv ? rnd(3, 5) : rnd(4, 7), n = m + N - 1;
    const d = inv ? q[1] : 1, num = inv ? suite(m, n, (k) => d ** (n - k)).reduce((x, y) => x + y, 0) : suite(m, n, (k) => q ** k).reduce((x, y) => x + y, 0), den = inv ? d ** n : 1;
    const Q = inv ? r`\left(\dfrac{1}{${d}}\right)` : par(q), q1 = inv ? r`\dfrac{1}{${d}}` : nb(q), P = inv ? fr(1, d ** m) : nb(q ** m);
    return exo({
      title: 'Somme géométrique', skill: 'Calculer une somme de puissances successives',
      statement: r`**Calculer $S = ${som('k', m, n, `${Q}^k`)}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(num, den), placeholder: inv ? 'Une fraction' : 'Un entier',
      hint1: r`C'est une somme géométrique de raison $${q1}$. Combien a-t-elle de termes ? Quel est le premier ?`, hint2: r`Premier terme $\times\ \dfrac{1 - q^N}{1 - q}$, où $N = ${n} - ${m} + 1$ est le nombre de termes.`,
      solution: r`La raison est $q = ${q1}$, le premier terme est $${m === 1 ? P : `${Q}^{${m}} = ${P}`}$ et il y a $N = ${n} - ${m} + 1 = ${N}$ termes.

$$S = ${P} \times \frac{1 - ${Q}^{${N}}}{1 ${inv ? r`- \frac{1}{${d}}` : pm(-q)}} = ${fr(num, den)}.$$

**Contrôle.** En additionnant directement : $${suite(m, n, (k) => (inv ? (k ? r`\frac{1}{${d ** k}}` : '1') : k === m ? nb(q ** k) : pm(q ** k))).join(inv ? ' + ' : ' ')} = ${fr(num, den)}$.`
    });
  };

  const factoCAL = () => {
    const [t, v, h, s] = pick([
      () => { const a = rnd(7, 15), d = a > 12 ? 2 : rnd(2, 3), F = suite(a - d + 1, a, (k) => k).reverse(); return [r`\dfrac{${a}!}{${a - d}!}`, F.reduce((x, y) => x * y, 1), r`$${a}! = ${F.join(r` \times `)} \times ${a - d}!$.`, r`$${a}!$ contient tous les facteurs de $${a - d}!$ : on simplifie par $${a - d}!$. Il reste $${F.join(r` \times `)} = ${nb(F.reduce((x, y) => x * y, 1))}$.`]; },
      () => { const a = rnd(6, 13); return [r`\dfrac{${a}! - ${a - 1}!}{${a - 2}!}`, (a - 1) ** 2, r`Factorise le numérateur par $${a - 1}!$.`, r`On écrit les deux factorielles à partir de $${a - 1}!$ : $${a}! - ${a - 1}! = (${a} - 1) \times ${a - 1}! = ${a - 1} \times ${a - 1}!$, et $${a - 1}! = ${a - 1} \times ${a - 2}!$. Il reste $${a - 1} \times ${a - 1} = ${(a - 1) ** 2}$.`]; },
      () => { const n = rnd(6, 12), k = rnd(2, 4), F = suite(n - k + 1, n, (j) => j).reverse(); return [r`\displaystyle\binom{${n}}{${k}}`, binom(n, k), r`$\displaystyle\binom{n}{k}$ se calcule avec $k$ facteurs au numérateur et $k!$ au dénominateur.`, r`Il y a $${k}$ facteurs au numérateur, à partir de $${n}$ et en descendant : $\displaystyle\binom{${n}}{${k}} = \frac{${F.join(r` \times `)}}{${facto(k)}} = ${binom(n, k)}$, car $${k}! = ${facto(k)}$.`]; },
      () => { const n = rnd(6, 13), k = n - rnd(1, 3), d = n - k, F = suite(n - d + 1, n, (j) => j).reverse(); return [r`\displaystyle\binom{${n}}{${k}}`, binom(n, k), r`Utilise la symétrie : $\displaystyle\binom{n}{k} = \binom{n}{n - k}$.`, r`Par symétrie, il revient au même de choisir ${d > 1 ? r`les $${d}$ objets` : "l'objet"} qu'on laisse : $\displaystyle\binom{${n}}{${k}} = \binom{${n}}{${d}}${d > 1 ? r` = \frac{${F.join(r` \times `)}}{${facto(d)}}` : ''} = ${binom(n, k)}$.`]; },
      () => { const a = pick([7, 9, 10, 12, 13, 15]); return [r`\dfrac{${a}!}{3! \times ${a - 2}!}`, a * (a - 1) / 6, r`Simplifie d'abord par $${a - 2}!$.`, r`On simplifie d'abord par $${a - 2}!$ : $\dfrac{${a}!}{${a - 2}!} = ${a} \times ${a - 1} = ${a * (a - 1)}$ et $3! = 6$. Le quotient vaut $\dfrac{${a * (a - 1)}}{6} = ${a * (a - 1) / 6}$.`]; }
    ])();
    return exo({
      title: 'Factorielles et coefficients binomiaux', skill: 'Simplifier un quotient de factorielles',
      statement: r`**Calculer $A = ${t}$ sans calculatrice.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Ne calcule pas les grandes factorielles : cherche ce qui se simplifie.', hint2: h, solution: s
    });
  };

  const cos2CAL = () => {
    const [p, q, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]]), obtus = rnd(0, 1), c = obtus ? -p : p, donneCos = rnd(0, 1), veutSin = rnd(0, 1);
    const I = obtus ? r`\left[\dfrac{\pi}{2} ; \pi\right]` : r`\left[0 ; \dfrac{\pi}{2}\right]`, don = donneCos ? r`\cos x = ${fr(c, h)}` : r`\sin x = ${fr(q, h)}`;
    const num = veutSin ? 2 * c * q : c * c - q * q;
    return exo({
      title: 'Cosinus et sinus du double', skill: 'Utiliser les formules de duplication',
      statement: r`Soit $x \in ${I}$ tel que $${don}$.

**Calculer $${veutSin ? r`\sin(2x)` : r`\cos(2x)`}$.**

*Donner une fraction irréductible.*`,
      answer: ft(num, h * h), placeholder: 'Une fraction',
      hint1: veutSin ? r`La formule $\sin(2x) = 2\sin x\cos x$ demande les deux valeurs. Trouve d'abord celle qui manque.` : r`Une seule des trois écritures de $\cos(2x)$ utilise directement la donnée.`,
      hint2: veutSin ? r`$\cos^2 x + \sin^2 x = 1$, et l'intervalle donne le signe : ici, le cosinus est ${obtus ? 'négatif' : 'positif'} et le sinus est positif.` : r`$\cos(2x) = 2\cos^2 x - 1 = 1 - 2\sin^2 x$.`,
      solution: veutSin
        ? r`**Valeur manquante.** $${donneCos ? r`\sin^2 x = 1 - \cos^2 x` : r`\cos^2 x = 1 - \sin^2 x`} = 1 - \dfrac{${donneCos ? p * p : q * q}}{${h * h}} = \dfrac{${donneCos ? q * q : p * p}}{${h * h}}$. Sur cet intervalle, ${donneCos ? 'le sinus est positif' : `le cosinus est ${obtus ? 'négatif' : 'positif'}`}, donc $${donneCos ? r`\sin x = ${fr(q, h)}` : r`\cos x = ${fr(c, h)}`}$.

**Duplication.** $\sin(2x) = 2\sin x\cos x = 2 \times ${fr(q, h)} \times ${c < 0 ? r`\left(${fr(c, h)}\right)` : fr(c, h)} = ${fr(num, h * h)}$.`
        : r`On choisit l'écriture qui utilise la donnée : $\cos(2x) = ${donneCos ? r`2\cos^2 x - 1 = 2 \times \dfrac{${p * p}}{${h * h}} - 1` : r`1 - 2\sin^2 x = 1 - 2 \times \dfrac{${q * q}}{${h * h}}`} = ${fr(num, h * h)}$.

Le signe de ${donneCos ? r`$\cos x$` : r`$\sin x$`} n'intervient pas, car on l'élève au carré.`
    });
  };

  const loinCAL = () => {
    const a = rnd(-7, 7, [0]), p = rnd(1, 9), strict = rnd(0, 1), op = strict ? '>' : r`\ge`, [g, d] = strict ? ['[', ']'] : [']', '['];
    return exo({
      title: 'Être loin d\'un nombre', skill: 'Traduire une inégalité avec valeur absolue par une réunion d\'intervalles', answerType: 'intervalle',
      statement: r`**Résoudre dans $\mathbb{R}$ l'inéquation $|x ${pm(-a)}| ${op} ${p}$.**

*Donner une réunion de deux intervalles, avec le symbole ∪ (ou la lettre U).*`,
      answer: `]-∞ ; ${a - p}${g} ∪ ${d}${a + p} ; +∞[`, placeholder: 'Ex. : ]-∞ ; -20] ∪ [30 ; +∞[',
      hint1: r`$|x ${pm(-a)}|$ est la distance de $x$ à $${a}$. Place $${a}$ sur une droite graduée.`, hint2: r`Il faut s'éloigner de $${a}$ ${strict ? 'de plus de' : 'd\'au moins'} $${p}$, vers la gauche **ou** vers la droite.`,
      solution: r`$|x ${pm(-a)}|$ est la distance de $x$ à $${a}$. Elle doit être ${strict ? 'strictement supérieure' : 'supérieure ou égale'} à $${p}$.

Donc $x ${strict ? '<' : r`\le`} ${a} - ${p} = ${a - p}$ **ou** $x ${op} ${a} + ${p} = ${a + p}$. Les solutions forment $]-\infty ; ${a - p}${g} \cup ${d}${a + p} ; +\infty[$.

**Contrôle.** $x = ${a}$ est à distance $0$ : ce n'est pas une solution, et il n'est pas dans l'ensemble trouvé.`
    });
  };

  const REGLES = [
    [r`$\sqrt{a^2 b} = a\sqrt{b}$`, true, r`$\sqrt{a^2 b} = \sqrt{a^2}\,\sqrt{b}$ et $\sqrt{a^2} = a$, car $a > 0$.`],
    [r`$(a^n)^2 = a^{2n}$`, true, r`On multiplie les exposants.`],
    [r`$\sqrt{x^2} = |x|$`, true, r`Une racine carrée est positive : pour $x < 0$, on obtient $-x$.`],
    [r`$\dfrac{1}{a} + \dfrac{1}{b} = \dfrac{a + b}{ab}$`, true, r`On réduit au même dénominateur $ab$.`],
    [r`$2^n + 2^n = 2^{n+1}$`, true, r`$2^n + 2^n = 2 \times 2^n$.`],
    [r`$(a - b)^2 = (b - a)^2$`, true, r`Deux nombres opposés ont le même carré.`],
    [r`$\dfrac{a}{\sqrt{a}} = \sqrt{a}$`, true, r`$a = \sqrt{a} \times \sqrt{a}$, et on simplifie par $\sqrt{a}$.`],
    [r`$(2a)^n = 2^n\,a^n$`, true, r`La puissance porte sur chaque facteur.`],
    [r`$\sqrt{a + b} = \sqrt{a} + \sqrt{b}$`, false, r`Avec $a = 9$ et $b = 16$ : $5 \neq 7$.`],
    [r`$(a + b)^2 = a^2 + b^2$`, false, r`Il manque le double produit $2ab$.`],
    [r`$a^n + a^n = a^{2n}$`, false, r`$a^n + a^n = 2a^n$. Avec $a = 1$ : $2 \neq 1$.`],
    [r`$2 \times 3^n = 6^n$`, false, r`Avec $n = 2$ : $18 \neq 36$. La puissance ne porte que sur le $3$.`],
    [r`$\dfrac{1}{a + b} = \dfrac{1}{a} + \dfrac{1}{b}$`, false, r`Avec $a = b = 1$ : $\frac{1}{2} \neq 2$.`],
    [r`$\sqrt{x^2} = x$`, false, r`Avec $x = -3$ : $3 \neq -3$.`],
    [r`$(-x)^2 = -x^2$`, false, r`Avec $x = 1$ : $1 \neq -1$. On a $(-x)^2 = x^2$.`],
    [r`$\dfrac{a + b}{a} = 1 + b$`, false, r`$\dfrac{a + b}{a} = 1 + \dfrac{b}{a}$ : on divise chaque terme par $a$.`],
    [r`$(2a)^n = 2a^n$`, false, r`Le $2$ est aussi élevé à la puissance $n$ : $(2a)^n = 2^n a^n$.`]
  ];
  const reglesCAL = () => juger({
    titre: 'Règles de calcul : vrai ou faux', competence: 'Reconnaître une règle de calcul fausse',
    sujet: r`Dans les égalités suivantes, $a$ et $b$ sont des réels **strictement positifs**, $x$ est un réel **quelconque** et $n$ est un entier, $n \ge 2$. Une proposition est juste si l'égalité est vraie dans tous ces cas.`,
    indice: 'Teste chaque égalité avec de petits nombres. Un seul échec suffit à la rejeter.', indice2: r`Essaie $a = 9$ et $b = 16$, puis $n = 2$, puis une valeur négative de $x$.`
  }, REGLES);

  // ===================================================================== Palier 2
  const indiceCAL = () => {
    const p = rnd(1, 5), m = p + rnd(1, 4), n = m + rnd(8, 20), q = rnd(1, 6);
    return exo({
      title: 'Changer d\'indice', skill: 'Effectuer un changement d\'indice complet',
      statement: r`Dans la somme $S = ${som('k', m, n, r`(k - ${p})(k + ${q})`)}$, on pose $j = k - ${p}$. On obtient
$$S = \sum_{j=a}^{b} j(j + c).$$

**Donner le triplet $(a, b, c)$.**

*Écrire $(a ; b ; c)$.*`,
      answer: `(${m - p} ; ${n - p} ; ${p + q})`, placeholder: '(a ; b ; c)',
      hint1: r`Trois choses changent : la borne du bas, la borne du haut et l'expression du terme.`, hint2: r`$k = j + ${p}$. Remplace $k$ dans $k + ${q}$, puis calcule $j$ pour $k = ${m}$ et pour $k = ${n}$.`,
      solution: r`On a $j = k - ${p}$, donc $k = j + ${p}$.

• Borne du bas : $k = ${m}$ donne $j = ${m - p}$.
• Borne du haut : $k = ${n}$ donne $j = ${n - p}$.
• Terme : $k - ${p} = j$ et $k + ${q} = j + ${p + q}$.

Donc $S = \displaystyle\sum_{j=${m - p}}^{${n - p}} j(j + ${p + q})$.

**Contrôle.** Il y a autant de termes dans les deux sommes : $${n - m + 1}$.`
    });
  };

  const telesCAL = () => {
    const [t, a, b, h, s] = pick([
      () => { const m = rnd(1, 5), n = m + rnd(4, 15), c = rnd(1, 4); return [som('k', m, n, r`\frac{${c}}{k(k + 1)}`), c * (n + 1 - m), m * (n + 1), r`$\dfrac{1}{k(k + 1)} = \dfrac{1}{k} - \dfrac{1}{k + 1}$.`, r`$\dfrac{1}{k(k + 1)} = \dfrac{1}{k} - \dfrac{1}{k + 1}$. La somme télescope : il reste le premier terme de gauche et le dernier de droite.

$$S = ${c === 1 ? '' : r`${c}\left(`}${m === 1 ? '1' : r`\frac{1}{${m}}`} - \frac{1}{${n + 1}}${c === 1 ? '' : r`\right)`} = ${fr(c * (n + 1 - m), m * (n + 1))}.$$`]; },
      () => { const n = rnd(5, 24), c = pick([1, 2, 4]); return [som('k', 1, n, r`\frac{${c}}{(2k - 1)(2k + 1)}`), c * n, 2 * n + 1, r`Calcule $\dfrac{1}{2k - 1} - \dfrac{1}{2k + 1}$ : quel est le numérateur ?`, r`$\dfrac{1}{2k - 1} - \dfrac{1}{2k + 1} = \dfrac{2}{(2k - 1)(2k + 1)}$. Le terme général est donc $${c === 2 ? r`\dfrac{1}{2k - 1} - \dfrac{1}{2k + 1}` : r`${fr(c, 2)}\left(\dfrac{1}{2k - 1} - \dfrac{1}{2k + 1}\right)`}$.

En posant $a_k = \dfrac{1}{2k - 1}$, on a $\dfrac{1}{2k + 1} = a_{k+1}$ : la somme télescope.

$$S = ${c === 2 ? r`1 - \frac{1}{${2 * n + 1}}` : r`${fr(c, 2)} \left(1 - \frac{1}{${2 * n + 1}}\right)`} = ${fr(c * n, 2 * n + 1)}.$$`]; },
      () => { const p = rnd(1, 5), q = p + rnd(2, 6); return [som('k', p * p, q * q - 1, r`\frac{1}{\sqrt{k + 1} + \sqrt{k}}`), q - p, 1, r`Multiplie le numérateur et le dénominateur par la quantité conjuguée $\sqrt{k + 1} - \sqrt{k}$.`, r`Avec la quantité conjuguée, $\dfrac{1}{\sqrt{k + 1} + \sqrt{k}} = \dfrac{\sqrt{k + 1} - \sqrt{k}}{(k + 1) - k} = \sqrt{k + 1} - \sqrt{k}$.

La somme télescope : $S = \sqrt{${q * q}} - \sqrt{${p * p}} = ${q} - ${p} = ${q - p}$.`]; }
    ])();
    return exo({
      title: 'Somme télescopique', skill: 'Écrire un terme comme une différence, puis télescoper',
      statement: r`**Calculer $S = ${t}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Une fraction ou un entier',
      hint1: r`Écris le terme général sous la forme d'une différence de deux termes voisins.`, hint2: h, solution: s
    });
  };

  const coefCAL = () => {
    let a, b, n, k, v;
    do { a = rnd(1, 3); b = rnd(-3, 3, [0]); n = rnd(4, 7); k = rnd(1, n - 1); v = binom(n, k) * a ** k * b ** (n - k); } while (Math.abs(v) > 3000 || (a === 1 && Math.abs(b) === 1));
    const ax = lin([[a, 'x']]);
    return exo({
      title: 'Coefficient dans un développement', skill: 'Lire un coefficient avec la formule du binôme',
      statement: r`**Quel est le coefficient de $${k === 1 ? 'x' : `x^${k}`}$ dans le développement de $(${lin([[a, 'x'], [b, '']])})^${n}$ ?**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Écris seulement le terme de la formule du binôme qui contient $${k === 1 ? 'x' : `x^${k}`}$.`, hint2: r`Ce terme est $\displaystyle\binom{${n}}{${k}} \times ${a > 1 ? `(${ax})` : 'x'}${ex(k)} \times ${par(b)}${ex(n - k)}$${a > 1 ? r` : la puissance porte aussi sur le $${a}$` : ''}.`,
      solution: r`Le terme général est $\displaystyle\binom{${n}}{k} \times ${a > 1 ? `(${ax})` : 'x'}^k \times ${par(b)}^{${n}-k}$. On prend $k = ${k}$ :

• $\displaystyle\binom{${n}}{${k}} = ${binom(n, k)}$${a > 1 ? r` ; $(${ax})${ex(k)}$ a pour coefficient $${a ** k}$` : ''}${n - k > 1 ? r` ; $${par(b)}${ex(n - k)} = ${b ** (n - k)}$` : ''}.

Le coefficient est $${binom(n, k)}${a > 1 ? r` \times ${a ** k}` : ''} \times ${par(b ** (n - k))} = ${nb(v)}$.${b < 0 ? ` Le signe vient de la puissance ${(n - k) % 2 ? 'impaire' : 'paire'} d'un nombre négatif.` : ''}`
    });
  };

  const doubleCAL = () => {
    const n = rnd(3, 10), p = rnd(3, 6, [n]), S = (m) => m * (m + 1) / 2, S2 = (m) => m * (m + 1) * (2 * m + 1) / 6, a = rnd(1, 4), b = rnd(1, 4);
    const [t, v, s] = pick([
      [r`(${lin([[a, 'i'], [b, 'j']])})`, a * S(n) * p + b * n * S(p), r`On ne peut pas séparer en un produit, mais la somme est linéaire :

• $${lin([[a, 'i']])}$ ne dépend pas de $j$ : chaque valeur est comptée $${p}$ fois. Total : $${a === 1 ? '' : r`${a} \times `}${p} \times ${S(n)} = ${a * p * S(n)}$.
• $${lin([[b, 'j']])}$ ne dépend pas de $i$ : chaque valeur est comptée $${n}$ fois. Total : $${b === 1 ? '' : r`${b} \times `}${n} \times ${S(p)} = ${b * n * S(p)}$.

Donc $S = ${a * p * S(n)} + ${b * n * S(p)} = ${a * S(n) * p + b * n * S(p)}$.`],
      [r`i\,j`, S(n) * S(p), r`Le terme est le produit d'un facteur en $i$ et d'un facteur en $j$, et le tableau est rectangulaire : la somme se sépare.

$S = \displaystyle\left(\sum_{i=1}^{${n}} i\right)\left(\sum_{j=1}^{${p}} j\right) = ${S(n)} \times ${S(p)} = ${S(n) * S(p)}$.`],
      [r`i\,j^2`, S(n) * S2(p), r`Le terme est le produit d'un facteur en $i$ et d'un facteur en $j$ : la somme se sépare.

$S = \displaystyle\left(\sum_{i=1}^{${n}} i\right)\left(\sum_{j=1}^{${p}} j^2\right) = ${S(n)} \times ${S2(p)} = ${S(n) * S2(p)}$.`],
      [r`i\,2^j`, S(n) * (2 ** (p + 1) - 2), r`Le terme est le produit d'un facteur en $i$ et d'un facteur en $j$ : la somme se sépare. La seconde est géométrique et commence à $2$.

$S = \displaystyle\left(\sum_{i=1}^{${n}} i\right)\left(\sum_{j=1}^{${p}} 2^j\right) = ${S(n)} \times (2^{${p + 1}} - 2) = ${S(n)} \times ${2 ** (p + 1) - 2} = ${nb(S(n) * (2 ** (p + 1) - 2))}$.`]
    ]);
    return exo({
      title: 'Somme double sur un rectangle', skill: 'Calculer une somme sur un tableau rectangulaire',
      statement: r`**Calculer $S = \displaystyle\sum_{i=1}^{${n}} \sum_{j=1}^{${p}} ${t}$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Imagine un tableau de $${n}$ lignes et $${p}$ colonnes. Dans la somme intérieure, $i$ est fixe.`, hint2: r`Si le terme est un **produit** d'un facteur en $i$ et d'un facteur en $j$, la somme se sépare. Si c'est une **somme**, utilise la linéarité.`,
      solution: s
    });
  };

  const additionCAL = () => {
    const [n, x, y, signe] = pick([[1, 4, 3, -1], [5, 3, 2, 1], [7, 4, 3, 1], [11, 8, 3, 1], [13, 10, 3, 1], [-1, 3, 4, -1]]), c = rnd(0, 1);
    const COS = { 2: r`\dfrac{\sqrt{3}}{2}`, 3: r`\dfrac{\sqrt{2}}{2}`, 4: r`\dfrac{1}{2}`, 8: r`\left(-\dfrac{1}{2}\right)`, 10: r`\left(-\dfrac{\sqrt{3}}{2}\right)` }, SIN = { 2: r`\dfrac{1}{2}`, 3: r`\dfrac{\sqrt{2}}{2}`, 4: r`\dfrac{\sqrt{3}}{2}`, 8: r`\dfrac{\sqrt{3}}{2}`, 10: r`\dfrac{1}{2}` };
    const val = c ? Math.cos(n * Math.PI / 12) : Math.sin(n * Math.PI / 12), grand = Math.abs(val) > 0.5, neg = val < 0;
    const S = grand ? (neg ? '-(√6+√2)/4' : '(√6+√2)/4') : neg ? '(√2-√6)/4' : '(√6-√2)/4', T = grand ? r`${neg ? '-' : ''}\dfrac{\sqrt{6} + \sqrt{2}}{4}` : neg ? r`\dfrac{\sqrt{2} - \sqrt{6}}{4}` : r`\dfrac{\sqrt{6} - \sqrt{2}}{4}`;
    const A = angT(x), B = angT(y), op = signe < 0 ? '-' : '+', inv = signe < 0 ? '+' : '-', f = c ? r`\cos` : r`\sin`;
    return exo({
      title: 'Valeur exacte par une formule d\'addition', skill: 'Décomposer un angle et appliquer une formule d\'addition',
      statement: r`On remarque que $${angT(n)} = ${A} ${op} ${B}$.

**Calculer la valeur exacte de $${f}\left(${angT(n)}\right)$.**

*Écrire avec des racines carrées, par exemple (√3+√5)/4.*`,
      answer: S, placeholder: 'Ex. : (√3+√5)/4',
      hint1: r`Applique la formule d'addition de $${c ? r`\cos` : r`\sin`}(a ${op} b)$ avec $a = ${A}$ et $b = ${B}$.`,
      hint2: c ? r`$\cos(a ${op} b) = \cos a\cos b ${inv} \sin a\sin b$.` : r`$\sin(a ${op} b) = \sin a\cos b ${op} \cos a\sin b$.`,
      solution: c
        ? r`$\cos(a ${op} b) = \cos a\cos b ${inv} \sin a\sin b$, donc
$$\cos\left(${angT(n)}\right) = ${COS[x]} \times ${COS[y]} ${inv} ${SIN[x]} \times ${SIN[y]} = ${T}.$$

**Contrôle.** Une valeur approchée est $${nb(+val.toFixed(3))}$ : ${neg ? 'elle est négative' : 'elle est positive'}, comme le montre la position de l'angle sur le cercle.`
        : r`$\sin(a ${op} b) = \sin a\cos b ${op} \cos a\sin b$, donc
$$\sin\left(${angT(n)}\right) = ${SIN[x]} \times ${COS[y]} ${op} ${COS[x]} \times ${SIN[y]} = ${T}.$$

**Contrôle.** Une valeur approchée est $${nb(+val.toFixed(3))}$ : ${neg ? 'elle est négative' : 'elle est positive'}, comme le montre la position de l'angle sur le cercle.`
    });
  };

  const prodSomCAL = () => {
    const a = rnd(3, 8), b = rnd(1, a - 1), k = rnd(0, 2), A = `${a}x`, B = b === 1 ? 'x' : `${b}x`;
    const P = [r`\cos(${A})\cos(${B})`, r`\sin(${A})\sin(${B})`, r`\sin(${A})\cos(${B})`][k], F = [r`\dfrac{\cos(px) + \cos(qx)}{2}`, r`\dfrac{\cos(qx) - \cos(px)}{2}`, r`\dfrac{\sin(px) + \sin(qx)}{2}`][k], R = [r`\cos(a + b) + \cos(a - b)`, r`\cos(a - b) - \cos(a + b)`, r`\sin(a + b) + \sin(a - b)`][k];
    return exo({
      title: 'Transformer un produit en somme', skill: 'Utiliser les formules de transformation d\'un produit en somme',
      statement: r`On veut écrire, pour tout réel $x$,
$$${P} = ${F},$$
avec $p$ et $q$ entiers tels que $p > q > 0$.

**Donner le couple $(p, q)$.**

*Écrire $(p ; q)$.*`,
      answer: `(${a + b} ; ${a - b})`, placeholder: '(p ; q)',
      hint1: r`Développe avec les formules d'addition $${['\\cos', '\\cos', '\\sin'][k]}(a + b)$ et $${['\\cos', '\\cos', '\\sin'][k]}(a - b)$, puis combine-les.`, hint2: r`$${R} = 2 \times ${[r`\cos a\cos b`, r`\sin a\sin b`, r`\sin a\cos b`][k]}$.`,
      solution: r`Les formules d'addition donnent $${R} = 2${[r`\cos a\cos b`, r`\sin a\sin b`, r`\sin a\cos b`][k]}$.

Avec $a = ${A}$ et $b = ${B}$ : $a + b = ${a + b}x$ et $a - b = ${lin([[a - b, 'x']])}$. Donc $p = ${a + b}$ et $q = ${a - b}$.

**Contrôle.** ${k === 0 ? r`En $x = 0$, les deux membres valent $1$.` : r`En $x = 0$, les deux membres valent $0$.`} C'est cette forme qu'on sait intégrer terme à terme.`
    });
  };

  const eqCAL = () => {
    const [v, ac, as, w] = pick(REMARQ), c = rnd(0, 1), neg = rnd(0, 1), f = c ? r`\cos` : r`\sin`;
    const S = c ? (neg ? [12 - ac, 12 + ac] : [ac, 24 - ac]) : neg ? [12 + as, 24 - as] : [as, 12 - as], ref = c ? S[0] : neg ? -as : as;
    const E = neg ? r`2${f} x + ${w} = 0` : r`2${f} x - ${w} = 0`;
    return exo({
      title: 'Équation trigonométrique sur un tour de cercle', skill: 'Résoudre cos x = v ou sin x = v',
      statement: r`**Résoudre $${E}$ sur $[0 ; 2\pi[$.**

*Donner les deux solutions dans l'ordre croissant, par exemple (π/6 ; 3π/2).*`,
      answer: `(${angS(S[0])} ; ${angS(S[1])})`, placeholder: 'Ex. : (π/6 ; 3π/2)',
      hint1: r`Isole $${f} x$, puis place cette valeur sur l'axe des ${c ? 'abscisses' : 'ordonnées'} du cercle trigonométrique.`,
      hint2: c ? r`$\cos x = \cos a$ donne $x = a + 2k\pi$ ou $x = -a + 2k\pi$. Ramène ensuite chaque solution dans $[0 ; 2\pi[$.` : r`$\sin x = \sin a$ donne $x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$. Ramène ensuite chaque solution dans $[0 ; 2\pi[$.`,
      solution: r`L'équation s'écrit $${f} x = ${neg ? '-' : ''}${v} = ${f}\left(${angT(ref)}\right)$.

${c ? r`Donc $x = ${angT(ref)} + 2k\pi$ ou $x = ${angT(-ref)} + 2k\pi$` : r`Donc $x = ${angT(ref)} + 2k\pi$ ou $x = \pi ${neg ? '+' : '-'} ${angT(as)} + 2k\pi$`}, avec $k \in \mathbb{Z}$.

Dans $[0 ; 2\pi[$, il reste $${angT(S[0])}$ et $${angT(S[1])}$.`
    });
  };

  const cercleCAL = () => {
    const [v, ac, as] = pick(REMARQ), cas = rnd(0, 3), strict = rnd(0, 1); // cas : 0 cos ≥ v, 1 cos ≤ ± v, 2 sin ≥ v, 3 sin ≤ -v
    const neg = cas === 3 || (cas < 2 && rnd(0, 1)), a = neg && cas < 2 ? 12 - ac : ac;
    const [lo, hi, I] = cas === 0 ? [-a, a, r`]-\pi ; \pi]`] : cas === 1 ? [a, 24 - a, r`[0 ; 2\pi[`] : cas === 2 ? [as, 12 - as, r`[0 ; 2\pi[`] : [12 + as, 24 - as, r`[0 ; 2\pi[`];
    const ge = cas === 0 || cas === 2, op = ge ? (strict ? '>' : r`\ge`) : strict ? '<' : r`\le`, f = cas < 2 ? r`\cos` : r`\sin`, [g, d] = strict ? [']', '['] : ['[', ']'], rad = (n) => n * Math.PI / 12, F2 = (x) => Math.round(x * 100) / 100;
    const cx = 130, cy = 110, R = 82, P = (n) => [F2(cx + R * Math.cos(rad(n))), F2(cy - R * Math.sin(rad(n)))], [x1, y1] = P(lo), [x2, y2] = P(hi), txtV = `${neg ? '−' : ''}${v === REMARQ[0][0] ? '1/2' : v === REMARQ[1][0] ? '√2/2' : '√3/2'}`;
    const vert = cas < 2, fig = `<svg class="geo-svg-figure" viewBox="0 0 270 220" width="270" height="220" style="width:100%; max-width:270px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle trigonométrique. Une droite ${vert ? 'verticale' : 'horizontale'} d'${vert ? 'abscisse' : 'ordonnée'} ${txtV} le coupe en deux points. L'arc vert est la partie du cercle située ${vert ? (ge ? 'à droite' : 'à gauche') : ge ? 'au-dessus' : 'au-dessous'} de cette droite." xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="${cy}" x2="236" y2="${cy}" stroke="${GRIS}" stroke-width="1.3"/><line x1="${cx}" y1="8" x2="${cx}" y2="212" stroke="${GRIS}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${NOIR}" stroke-width="1.5"/><path d="M${x1},${y1} A${R},${R} 0 ${hi - lo > 12 ? 1 : 0} 0 ${x2},${y2}" fill="none" stroke="${VERT}" stroke-width="5"/>${vert ? `<line x1="${x1}" y1="14" x2="${x1}" y2="206" stroke="${ROUGE}" stroke-width="1.6" stroke-dasharray="5 4"/>` : `<line x1="30" y1="${y1}" x2="230" y2="${y1}" stroke="${ROUGE}" stroke-width="1.6" stroke-dasharray="5 4"/>`}${[[x1, y1], [x2, y2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${strict ? 'var(--bg-card, #ffffff)' : BLEU}" stroke="${BLEU}" stroke-width="2"/>`).join('')}<text x="${vert ? x1 + (x1 > cx ? 5 : -5) : 226}" y="${vert ? 24 : y1 + (neg ? 16 : -6)}" font-size="13" font-family="system-ui, sans-serif" font-weight="700" text-anchor="${vert ? (x1 > cx ? 'start' : 'end') : 'start'}" fill="${ROUGE}">${txtV}</text></svg>`;
    return exo({
      title: 'Inéquation trigonométrique sur le cercle', skill: 'Lire les solutions d\'une inéquation sur le cercle trigonométrique', answerType: 'intervalle',
      statement: r`L'arc vert représente les solutions de l'inéquation $${f} x ${op} ${neg ? '-' : ''}${v}$.

${fig}

**Donner l'ensemble des solutions dans $${I}$.**

*Donner un intervalle, avec π.*`,
      answer: `${g}${angS(lo)} ; ${angS(hi)}${d}`, placeholder: 'Ex. : [π/6 ; 3π/2]',
      hint1: r`Cherche d'abord les deux angles pour lesquels $${f} x = ${neg ? '-' : ''}${v}$.`, hint2: r`Parcours l'arc vert dans le sens direct (inverse des aiguilles d'une montre) : note l'angle de départ, puis l'angle d'arrivée, dans $${I}$.`,
      solution: r`Dans $${I}$, les deux angles tels que $${f} x = ${neg ? '-' : ''}${v}$ sont $${angT(lo)}$ et $${angT(hi)}$.

En parcourant l'arc vert dans le sens direct, on part de $${angT(lo)}$ et on arrive à $${angT(hi)}$. Les solutions forment $\left${g}${angT(lo)} ; ${angT(hi)}\right${d}$${strict ? ' : les bornes sont exclues, car l\'inégalité est stricte' : ''}.

**Contrôle.** Au milieu de cet intervalle, l'angle vaut $${angT((lo + hi) / 2)}$ et $${f}\left(${angT((lo + hi) / 2)}\right) = ${cas === 0 || cas === 2 ? 1 : -1}$ : l'inéquation est bien vérifiée.`
    });
  };

  const SOMMES = [
    [r`$\displaystyle\sum_{k=1}^{n} (a_k + b_k) = \sum_{k=1}^{n} a_k + \sum_{k=1}^{n} b_k$`, true, r`C'est la linéarité.`],
    [r`$\displaystyle\sum_{k=1}^{n} a_{k+1} = \sum_{k=2}^{n+1} a_k$`, true, r`On a décalé l'indice de $1$ : les deux sommes contiennent $a_2, \dots, a_{n+1}$.`],
    [r`$\displaystyle\sum_{k=0}^{n} a_{n-k} = \sum_{k=0}^{n} a_k$`, true, r`On additionne les mêmes termes, en partant de la fin.`],
    [r`$\displaystyle\sum_{k=0}^{n} 1 = n + 1$`, true, r`De $0$ à $n$, il y a $n + 1$ termes.`],
    [r`$\displaystyle\prod_{k=1}^{n} (2a_k) = 2^n \prod_{k=1}^{n} a_k$`, true, r`Le facteur $2$ apparaît $n$ fois.`],
    [r`$\displaystyle\sum_{k=1}^{2n} a_k = \sum_{k=1}^{n} a_{2k} + \sum_{k=1}^{n} a_{2k-1}$`, true, r`On a séparé les indices pairs et les indices impairs, de $1$ à $2n$.`],
    [r`$\displaystyle\sum_{k=1}^{n} (a_{k+1} - a_k) = a_{n+1} - a_1$`, true, r`C'est une somme télescopique.`],
    [r`$\displaystyle\sum_{k=1}^{n} a_k b_k = \left(\sum_{k=1}^{n} a_k\right)\left(\sum_{k=1}^{n} b_k\right)$`, false, r`À droite, il y a aussi les produits $a_i b_j$ avec $i \neq j$.`],
    [r`$\displaystyle\sum_{k=1}^{n} a_k^2 = \left(\sum_{k=1}^{n} a_k\right)^2$`, false, r`Il manque les doubles produits : $1^2 + 2^2 = 5$, mais $(1 + 2)^2 = 9$.`],
    [r`$\displaystyle\sum_{k=1}^{n} (a_k + 1) = 1 + \sum_{k=1}^{n} a_k$`, false, r`Le nombre $1$ est ajouté $n$ fois : on obtient $n + \sum a_k$.`],
    [r`$\displaystyle\sum_{k=1}^{2n} a_k = 2\sum_{k=1}^{n} a_k$`, false, r`Les termes $a_{n+1}, \dots, a_{2n}$ ne sont pas les mêmes que les premiers.`],
    [r`$\displaystyle\sum_{k=1}^{n} a_{2k} = \sum_{k=2}^{2n} a_k$`, false, r`À gauche, il n'y a que les indices pairs.`],
    [r`$\displaystyle\prod_{k=1}^{n} (2a_k) = 2\prod_{k=1}^{n} a_k$`, false, r`Chaque facteur apporte un $2$ : il faut $2^n$.`],
    [r`$\displaystyle\sum_{k=2}^{n} 1 = n$`, false, r`De $2$ à $n$, il y a $n - 1$ termes.`],
    [r`$\displaystyle\prod_{k=1}^{n} (a_k + b_k) = \prod_{k=1}^{n} a_k + \prod_{k=1}^{n} b_k$`, false, r`Un produit de sommes ne se sépare pas ainsi : déjà, $(a_1 + b_1)(a_2 + b_2)$ a quatre termes une fois développé.`]
  ];
  const sommesCAL = () => juger({
    titre: 'Transformer une somme : vrai ou faux', competence: 'Distinguer les transformations permises d\'une somme',
    sujet: r`Les nombres $a_k$ et $b_k$ sont des réels quelconques et $n \ge 2$ est un entier. Une proposition est juste si l'égalité est toujours vraie.`,
    indice: r`Écris chaque membre en entier pour $n = 2$.`, indice2: r`Compte les termes des deux côtés, puis compare les indices du premier et du dernier.`
  }, SOMMES);

  // ===================================================================== Palier 3
  const triCAL = () => {
    const n = rnd(4, 20), T = n * (n + 1) / 2;
    const [t, a, b, h, s] = pick([
      [r`\displaystyle\sum_{1 \le i \le j \le ${n}} \frac{i}{j}`, n * (n + 3), 4, r`Fixe $j$ : le facteur $\dfrac{1}{j}$ sort de la somme sur $i$.`, r`On fixe $j$ ; $i$ va de $1$ à $j$ et $\dfrac{1}{j}$ sort de la somme intérieure :
$$\sum_{j=1}^{${n}} \frac{1}{j}\sum_{i=1}^{j} i = \sum_{j=1}^{${n}} \frac{1}{j} \times \frac{j(j + 1)}{2} = \sum_{j=1}^{${n}} \frac{j + 1}{2}.$$
Cette somme vaut $\dfrac{1}{2}\left(${T} + ${n}\right) = ${fr(n * (n + 3), 4)}$.`],
      [r`\displaystyle\sum_{i=1}^{${n}} \sum_{j=i}^{${n}} j`, n * (n + 1) * (2 * n + 1) / 6, 1, r`Échange les deux sommes : pour $j$ fixé, combien de valeurs $i$ prend-il ?`, r`Les couples vérifient $1 \le i \le j \le ${n}$. On fixe $j$ : $i$ prend $j$ valeurs, et le terme $j$ n'en dépend pas.
$$S = \sum_{j=1}^{${n}} \sum_{i=1}^{j} j = \sum_{j=1}^{${n}} j^2 = \frac{${n} \times ${n + 1} \times ${2 * n + 1}}{6} = ${nb(n * (n + 1) * (2 * n + 1) / 6)}.$$`],
      [r`\displaystyle\sum_{1 \le i < j \le ${n}} (j - i)`, (n - 1) * n * (n + 1) / 6, 1, r`Fixe $j$ : quand $i$ va de $1$ à $j - 1$, la différence $j - i$ prend les valeurs $j - 1, \dots, 2, 1$.`, r`On fixe $j$. Quand $i$ va de $1$ à $j - 1$, $j - i$ parcourt $j - 1, \dots, 1$, de somme $\dfrac{(j - 1)j}{2}$.
$$S = \sum_{j=1}^{${n}} \frac{j^2 - j}{2} = \frac{${nb(n * (n + 1) * (2 * n + 1) / 6)} - ${T}}{2} = ${nb((n - 1) * n * (n + 1) / 6)}.$$`],
      [r`\displaystyle\sum_{j=1}^{${n}} \sum_{i=1}^{j} i`, n * (n + 1) * (n + 2) / 6, 1, r`La somme intérieure est connue : $\dfrac{j(j + 1)}{2}$.`, r`La somme intérieure vaut $\dfrac{j(j + 1)}{2}$.
$$S = \frac{1}{2}\left(\sum_{j=1}^{${n}} j^2 + \sum_{j=1}^{${n}} j\right) = \frac{${nb(n * (n + 1) * (2 * n + 1) / 6)} + ${T}}{2} = ${nb(n * (n + 1) * (n + 2) / 6)}.$$`],
      [r`\displaystyle\sum_{1 \le i < j \le ${n}} (i + j)`, (n - 1) * T, 1, r`Dans combien de couples chaque entier de $1$ à $${n}$ apparaît-il ?`, r`Chaque entier $m$ de $1$ à $${n}$ forme un couple avec chacun des $${n - 1}$ autres : il est compté $${n - 1}$ fois.

Donc $S = ${n - 1}\displaystyle\sum_{m=1}^{${n}} m = ${n - 1} \times ${T} = ${nb((n - 1) * T)}$.`]
    ]);
    return exo({
      title: 'Somme double sur un triangle', skill: 'Choisir l\'ordre de sommation et écrire les bornes',
      statement: r`**Calculer $S = ${t}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Un nombre',
      hint1: r`Fixe un des deux indices et demande-toi quelles valeurs l'autre peut prendre.`, hint2: h, solution: s
    });
  };

  const linCAL = () => {
    const c = pick([1, 2, 4, 8]), u = rnd(1, 3), X = (m) => (m * u === 1 ? 'x' : `${m * u}x`), C = c === 1 ? '' : String(c), f = (g, m) => r`${g}${m * u === 1 ? ' x' : `(${X(m)})`}`, pw = (g, e) => r`${g}^${e}${u === 1 ? ' x' : `(${X(1)})`}`;
    const cas = pick(['c3', 's3', 'c4', 's4', 'cs']), co = r`\cos`, si = r`\sin`;
    const D = {
      c3: [pw(co, 3), [[3, 4], [1, 4]], r`a${f(co, 1)} + b${f(co, 3)}`, r`$\cos^2 u = \dfrac{1 + \cos(2u)}{2}$, puis on transforme $\cos u\cos(2u)$ en somme.`, r`Avec $u = ${X(1)}$ : $\cos^3 u = \cos u \times \dfrac{1 + \cos(2u)}{2} = \dfrac{\cos u}{2} + \dfrac{\cos u\cos(2u)}{2}$.

Or $\cos u\cos(2u) = \dfrac{\cos u + \cos(3u)}{2}$, donc $\cos^3 u = \dfrac{3}{4}\cos u + \dfrac{1}{4}\cos(3u)$.`],
      s3: [pw(si, 3), [[3, 4], [-1, 4]], r`a${f(si, 1)} + b${f(si, 3)}`, r`$\sin^2 u = \dfrac{1 - \cos(2u)}{2}$, puis on transforme $\sin u\cos(2u)$ en somme.`, r`Avec $u = ${X(1)}$ : $\sin^3 u = \sin u \times \dfrac{1 - \cos(2u)}{2} = \dfrac{\sin u}{2} - \dfrac{\sin u\cos(2u)}{2}$.

Or $\sin u\cos(2u) = \dfrac{\sin(3u) - \sin u}{2}$, donc $\sin^3 u = \dfrac{3}{4}\sin u - \dfrac{1}{4}\sin(3u)$.`],
      c4: [pw(co, 4), [[3, 8], [1, 2], [1, 8]], r`a + b${f(co, 2)} + c${f(co, 4)}`, r`$\cos^4 u = \left(\dfrac{1 + \cos(2u)}{2}\right)^2$ : développe, puis linéarise encore $\cos^2(2u)$.`, r`Avec $u = ${X(1)}$ : $\cos^4 u = \dfrac{1 + 2\cos(2u) + \cos^2(2u)}{4}$, et $\cos^2(2u) = \dfrac{1 + \cos(4u)}{2}$.

Donc $\cos^4 u = \dfrac{3}{8} + \dfrac{1}{2}\cos(2u) + \dfrac{1}{8}\cos(4u)$.`],
      s4: [pw(si, 4), [[3, 8], [-1, 2], [1, 8]], r`a + b${f(co, 2)} + c${f(co, 4)}`, r`$\sin^4 u = \left(\dfrac{1 - \cos(2u)}{2}\right)^2$ : développe, puis linéarise encore $\cos^2(2u)$.`, r`Avec $u = ${X(1)}$ : $\sin^4 u = \dfrac{1 - 2\cos(2u) + \cos^2(2u)}{4}$, et $\cos^2(2u) = \dfrac{1 + \cos(4u)}{2}$.

Donc $\sin^4 u = \dfrac{3}{8} - \dfrac{1}{2}\cos(2u) + \dfrac{1}{8}\cos(4u)$.`],
      cs: [r`${pw(co, 2)}\,${pw(si, 2)}`, [[1, 8], [-1, 8]], r`a + b${f(co, 4)}`, r`$\sin u\cos u = \dfrac{\sin(2u)}{2}$ : élève au carré.`, r`Avec $u = ${X(1)}$ : $\cos^2 u\sin^2 u = \left(\dfrac{\sin(2u)}{2}\right)^2 = \dfrac{\sin^2(2u)}{4} = \dfrac{1 - \cos(4u)}{8}$.`]
    }[cas], V = D[1].map(([p, q]) => [p * c, q]), nom = V.length === 3 ? '(a ; b ; c)' : '(a ; b)', membre = D[0];
    return exo({
      title: 'Linéariser une puissance', skill: 'Linéariser une puissance ou un produit de cosinus et de sinus',
      statement: r`Pour tout réel $x$, on écrit
$$${C}${membre} = ${D[2]}.$$

**Donner ${V.length === 3 ? 'les trois coefficients' : 'les deux coefficients'}.**

*Écrire $${nom}$, avec des entiers ou des fractions irréductibles.*`,
      answer: `(${V.map(([p, q]) => ft(p, q)).join(' ; ')})`, placeholder: nom,
      hint1: r`Isole un carré et remplace-le avec la formule qui donne $\cos^2$ ou $\sin^2$ en fonction de l'angle double.`, hint2: D[3],
      solution: r`${D[4]}

${c === 1 ? 'On lit les coefficients' : `On multiplie par $${c}$`} : $${V.map(([p, q], i) => `${'abc'[i]} = ${fr(p, q)}`).join(', ')}$.

**Contrôle.** En $x = 0$, le membre de gauche vaut $${cas === 'c3' || cas === 'c4' ? c : 0}$${cas === 's3' ? ', et tous les sinus sont nuls' : r`, comme la somme des coefficients`}.`
    });
  };

  /** a cos x + b sin x = R cos(x - φ) : φ en π/12 ; renvoie l'expression, R (LaTeX, saisie) et les valeurs de cos φ et sin φ */
  const melange = () => {
    const quart = rnd(0, 2) === 0, m = rnd(1, 5), phi = quart ? pick([3, -3, 9, -9]) : pick([2, -2, 4, -4, 8, -8, 10, -10]);
    const c = Math.cos(phi * Math.PI / 12), s = Math.sin(phi * Math.PI / 12), M = m === 1 ? '' : String(m), mag = (v) => (quart ? M : Math.abs(v) > 0.6 ? r`${M}\sqrt{3}` : M);
    const expr = r`${c < 0 ? '-' : ''}${mag(c)}\cos x ${s < 0 ? '-' : '+'} ${mag(s)}\sin x`, R = quart ? r`${M}\sqrt{2}` : String(2 * m), RS = quart ? `${M}√2` : String(2 * m);
    const val = (v) => r`${v < 0 ? '-' : ''}${quart ? r`\dfrac{\sqrt{2}}{2}` : Math.abs(v) > 0.6 ? r`\dfrac{\sqrt{3}}{2}` : r`\dfrac{1}{2}`}`, carre = (v) => (quart ? m * m : Math.abs(v) > 0.6 ? 3 * m * m : m * m);
    return { quart, m, phi, expr, R, RS, cos: val(c), sin: val(s), detail: r`R = \sqrt{${carre(c)} + ${carre(s)}} = ${R}` };
  };
  const phaseCAL = () => {
    const o = melange();
    return exo({
      title: 'Réunir cosinus et sinus', skill: 'Écrire a cos x + b sin x sous la forme R cos(x − φ)',
      statement: r`Pour tout réel $x$, on écrit
$$${o.expr} = R\cos(x - \varphi), \quad R > 0, \quad \varphi \in\ ]-\pi ; \pi].$$

**Donner le couple $(R, \varphi)$.**

*Écrire $(R ; \varphi)$, par exemple (3 ; -π/2).*`,
      answer: `(${o.RS} ; ${angS(o.phi)})`, placeholder: 'Ex. : (3 ; -π/2)',
      hint1: r`$R = \sqrt{a^2 + b^2}$, où $a$ est le coefficient de $\cos x$ et $b$ celui de $\sin x$.`, hint2: r`Il faut $\cos\varphi = \dfrac{a}{R}$ **et** $\sin\varphi = \dfrac{b}{R}$ : les deux signes placent $\varphi$ dans le bon quart du cercle.`,
      solution: r`**Calcul de $R$.** $${o.detail}$.

**Calcul de $\varphi$.** On factorise par $R$ : $\cos\varphi = ${o.cos}$ et $\sin\varphi = ${o.sin}$. Ces deux conditions donnent $\varphi = ${angT(o.phi)}$.

**Contrôle.** En $x = 0$ : $R\cos(-\varphi) = R\cos\varphi$, qui est bien le coefficient de $\cos x$.`
    });
  };

  const binSumCAL = () => {
    const n = rnd(4, 9), a = rnd(2, 4), b = rnd(2, 3), [t, v, h, s, h1] = pick([
      () => { const N = a > 2 ? rnd(3, 5) : n > 7 ? 7 : n; return [som('k', 0, N, r`\binom{${N}}{k}\,${a}^k`), (1 + a) ** N, r`Compare avec $(a + b)^{${N}}$ pour $a = ${a}$ et $b = 1$.`, r`$1^{${N} - k} = 1$, donc on reconnaît la formule du binôme avec $a = ${a}$ et $b = 1$ : $S = (${a} + 1)^{${N}} = ${nb((1 + a) ** N)}$.`]; },
      () => { const N = rnd(4, 8), A = rnd(2, 4); return [som('k', 0, N, r`\binom{${N}}{k}\,(-1)^k\,${A}^k`), (1 - A) ** N, r`$(-1)^k \times ${A}^k = (-${A})^k$.`, r`$(-1)^k \times ${A}^k = (-${A})^k$. On reconnaît la formule du binôme avec $a = -${A}$ et $b = 1$ : $S = (1 - ${A})^{${N}} = ${nb((1 - A) ** N)}$.`]; },
      () => [som('k', 1, n, r`k\binom{${n}}{k}`), n * 2 ** (n - 1), r`$\displaystyle k\binom{n}{k} = n\binom{n - 1}{k - 1}$.`, r`$\displaystyle k\binom{${n}}{k} = ${n}\binom{${n - 1}}{k - 1}$, donc $S = ${n}\displaystyle\sum_{j=0}^{${n - 1}} \binom{${n - 1}}{j}$ avec $j = k - 1$. La somme restante vaut $2^{${n - 1}}$.

$S = ${n} \times 2^{${n - 1}} = ${nb(n * 2 ** (n - 1))}$.`, r`Le facteur $k$ empêche d'appliquer tout de suite la formule du binôme. Quelle relation du cours permet de le remplacer par un nombre fixe ?`],
      () => { const N = a > 2 ? rnd(3, 4) : rnd(4, 6); return [som('k', 1, N, r`\binom{${N}}{k}\,${a}^k`), (1 + a) ** N - 1, r`La formule du binôme commence à $k = 0$ : quel terme manque ici ?`, r`La somme complète, de $0$ à $${N}$, vaut $(${a} + 1)^{${N}} = ${nb((1 + a) ** N)}$. Ici, le terme $k = 0$, qui vaut $1$, manque.

$S = ${nb((1 + a) ** N)} - 1 = ${nb((1 + a) ** N - 1)}$.`]; },
      () => { const N = rnd(3, 5); return [som('k', 0, N, r`\binom{${N}}{k}\,${a}^k\,${b}^{${N}-k}`), (a + b) ** N, r`Tous les ingrédients de $(a + b)^{${N}}$ sont là.`, r`C'est exactement la formule du binôme avec $a = ${a}$ et $b = ${b}$ : $S = (${a} + ${b})^{${N}} = ${nb((a + b) ** N)}$.`]; }
    ])();
    return exo({
      title: 'Reconnaître la formule du binôme', skill: 'Calculer une somme de coefficients binomiaux',
      statement: r`**Calculer $S = ${t}$ sans calculer chaque terme.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: h1 || r`Cherche deux nombres $a$ et $b$ pour lesquels cette somme ressemble au développement de $(a + b)^n$.`, hint2: h, solution: s
    });
  };

  const teles2CAL = () => {
    const [t, a, b, h, s] = pick([
      () => { const n = rnd(3, 12), N = 3 * (n + 1) * (n + 2) - 2 * (n + 2) - 2 * (n + 1), D = 4 * (n + 1) * (n + 2); return [som('k', 1, n, r`\frac{1}{k(k + 2)}`), N, D, r`$\dfrac{1}{k} - \dfrac{1}{k + 2} = \dfrac{2}{k(k + 2)}$. Le décalage est de $2$ : il reste deux termes de chaque côté.`, r`$\dfrac{1}{k(k + 2)} = \dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k + 2}\right)$. Le décalage est de $2$, donc il reste les deux premiers et les deux derniers termes :

$$S = \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{${n + 1}} - \frac{1}{${n + 2}}\right) = ${fr(N, D)}.$$`]; },
      () => { const n = rnd(3, 7); return [som('k', 1, n, r`k \times k!`), facto(n + 1) - 1, 1, r`$k = (k + 1) - 1$, donc $k \times k! = (k + 1)! - k!$.`, r`$k \times k! = (k + 1) \times k! - k! = (k + 1)! - k!$. La somme télescope :

$S = ${n + 1}! - 1! = ${nb(facto(n + 1))} - 1 = ${nb(facto(n + 1) - 1)}$.`]; },
      () => { const n = rnd(5, 30); return [r`\displaystyle\prod_{k=2}^{${n}} \left(1 - \frac{1}{k^2}\right)`, n + 1, 2 * n, r`$1 - \dfrac{1}{k^2} = \dfrac{(k - 1)(k + 1)}{k^2} = \dfrac{k - 1}{k} \times \dfrac{k + 1}{k}$ : fais deux produits.`, r`$1 - \dfrac{1}{k^2} = \dfrac{k - 1}{k} \times \dfrac{k + 1}{k}$. On sépare en deux produits télescopiques :

• $\displaystyle\prod_{k=2}^{${n}} \frac{k - 1}{k} = \frac{1}{${n}}$ ;
• $\displaystyle\prod_{k=2}^{${n}} \frac{k + 1}{k} = \frac{${n + 1}}{2}$.

Donc $S = \dfrac{${n + 1}}{2 \times ${n}} = ${fr(n + 1, 2 * n)}$.`]; },
      () => { const n = rnd(2, 9); return [som('k', 1, n, r`\frac{2k + 1}{k^2(k + 1)^2}`), (n + 1) ** 2 - 1, (n + 1) ** 2, r`$2k + 1 = (k + 1)^2 - k^2$.`, r`$2k + 1 = (k + 1)^2 - k^2$, donc le terme général vaut $\dfrac{1}{k^2} - \dfrac{1}{(k + 1)^2}$. La somme télescope :

$S = 1 - \dfrac{1}{${n + 1}^2} = ${fr((n + 1) ** 2 - 1, (n + 1) ** 2)}$.`]; }
    ])();
    return exo({
      title: 'Décomposer, puis télescoper', skill: 'Trouver la différence qui permet de télescoper',
      statement: r`**Calculer $S = ${t}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Un nombre',
      hint1: r`Transforme le terme général pour faire apparaître une différence (ou un quotient) de deux termes voisins.`, hint2: h, solution: s
    });
  };

  const quotCAL = () => {
    let e, x0, c, d, a, b;
    do { e = pick([1, 2, 3, -1, -2]); x0 = rnd(-6, 6); c = rnd(-5, 5, [x0]); d = rnd(-3, 3, [0]); a = e + d; b = -e * x0 - d * c; } while (a === 0 || b === 0 || Math.abs(b) > 20 || a * c + b === 0);
    const ge = rnd(0, 1), strict = rnd(0, 1), op = ge ? (strict ? '>' : r`\ge`) : strict ? '<' : r`\le`, dehors = ge ? e > 0 : e < 0, lo = Math.min(x0, c), hi = Math.max(x0, c), inc = (v) => v === x0 && !strict;
    const ans = dehors ? `]-∞ ; ${lo}${inc(lo) ? ']' : '['} ∪ ${inc(hi) ? '[' : ']'}${hi} ; +∞[` : `${inc(lo) ? '[' : ']'}${lo} ; ${hi}${inc(hi) ? ']' : '['}`;
    const den = c === 0 ? 'x' : `x ${pm(-c)}`, T = ans.replace(/∞/g, r`\infty`).replace(/∪/g, r`\cup`);
    return exo({
      title: 'Inéquation avec un quotient', skill: 'Résoudre une inéquation sans multiplier par une expression de signe inconnu', answerType: 'intervalle',
      statement: r`**Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{${lin([[a, 'x'], [b, '']])}}{${den}} ${op} ${d}$.**

*Donner un intervalle, ou une réunion d'intervalles avec le symbole ∪ (ou la lettre U).*`,
      answer: ans, placeholder: 'Ex. : ]-∞ ; -20] ∪ ]30 ; +∞[',
      hint1: r`Ne multiplie pas par $${den}$ : son signe n'est pas connu. Passe $${d}$ dans l'autre membre.`, hint2: r`Réduis au même dénominateur : le numérateur devient $${lin([[e, 'x'], [-e * x0, '']])}$. Fais ensuite un tableau de signes.`,
      solution: r`Il faut $x \neq ${c}$. On passe tout du même côté et on réduit au même dénominateur :

$$\frac{${lin([[a, 'x'], [b, '']])}}{${den}} ${pm(-d)} = \frac{${lin([[e, 'x'], [-e * x0, '']])}}{${den}} ${op} 0.$$

Le numérateur s'annule en $${x0}$ et le dénominateur en $${c}$. Le coefficient de $x$ au numérateur est ${e > 0 ? 'positif' : 'négatif'} : le quotient est donc ${e > 0 ? 'positif' : 'négatif'} à l'extérieur de l'intervalle $[${lo} ; ${hi}]$, et ${e > 0 ? 'négatif' : 'positif'} entre $${lo}$ et $${hi}$.

Les solutions forment $${T}$. La valeur $${c}$ est toujours exclue${strict ? ', et l\'inégalité est stricte' : r` ; $${x0}$ convient, car l'inégalité est large`}.`
    });
  };

  const nxCAL = () => {
    const n = rnd(2, 6), [v, ac, as] = pick(REMARQ), c = rnd(0, 1), neg = rnd(0, 1), f = c ? r`\cos` : r`\sin`, min = c ? (neg ? 12 - ac : ac) : neg ? 12 + as : as;
    const autre = c ? 24 - min : neg ? 24 - as : 12 - as;
    return exo({
      title: 'Équation en nx : ne pas perdre de solutions', skill: 'Résoudre une équation trigonométrique dont l\'angle est un multiple de x',
      statement: r`On considère l'équation $${f}(${n}x) = ${neg ? '-' : ''}${v}$ sur $[0 ; 2\pi[$.

**Combien a-t-elle de solutions, et quelle est la plus petite ?**

*Écrire (nombre ; plus petite solution), par exemple (3 ; π/7).*`,
      answer: `(${2 * n} ; ${angS(min, 12 * n)})`, placeholder: 'Ex. : (3 ; π/7)',
      hint1: r`Pose $X = ${n}x$ : quand $x$ parcourt $[0 ; 2\pi[$, dans quel intervalle $X$ varie-t-il ?`, hint2: r`$X$ parcourt $[0 ; ${2 * n}\pi[$, soit $${n}$ tours de cercle. Résous d'abord $${f} X = ${neg ? '-' : ''}${v}$ sur un tour.`,
      solution: r`On pose $X = ${n}x$. Quand $x$ parcourt $[0 ; 2\pi[$, $X$ parcourt $[0 ; ${2 * n}\pi[$ : c'est $${n}$ tours.

Sur le premier tour, $${f} X = ${neg ? '-' : ''}${v}$ a deux solutions : $${angT(min)}$ et $${angT(autre)}$. Il y en a donc $2 \times ${n} = ${2 * n}$ en tout.

La plus petite vérifie $${n}x = ${angT(min)}$, donc $x = ${angT(min, 12 * n)}$.

Les solutions sont $x = ${angT(min, 12 * n)} + ${tour(n)}$ et $x = ${angT(autre, 12 * n)} + ${tour(n)}$, pour $k$ entier de $0$ à $${n - 1}$ : on divise aussi $2k\pi$ par $${n}$.`
    });
  };

  const BINTRIG = [
    [r`$\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$`, true, r`C'est la formule du binôme pour $(1 + 1)^n$.`],
    [r`$\displaystyle\sum_{k=0}^{n} \binom{n}{k}\,2^k = 3^n$`, true, r`C'est la formule du binôme pour $(2 + 1)^n$.`],
    [r`$\displaystyle\binom{n}{1} + \binom{n}{2} = \binom{n + 1}{2}$`, true, r`C'est la formule de Pascal.`],
    [r`$\cos(2x) = 1 - 2\sin^2 x$`, true, r`On remplace $\cos^2 x$ par $1 - \sin^2 x$ dans $\cos^2 x - \sin^2 x$.`],
    [r`$\sin(x + \pi) = -\sin x$`, true, r`Ajouter $\pi$ fait passer au point diamétralement opposé.`],
    [r`$\cos x + \sin x = \sqrt{2}\cos\left(x - \dfrac{\pi}{4}\right)$`, true, r`$R = \sqrt{1 + 1} = \sqrt{2}$ et $\cos\varphi = \sin\varphi = \dfrac{\sqrt{2}}{2}$.`],
    [r`$\cos(x + y) + \cos(x - y) = 2\cos x\cos y$`, true, r`On additionne les deux formules d'addition : les produits de sinus s'annulent.`],
    [r`$(\cos x + \sin x)^2 = 1 + \sin(2x)$`, true, r`On développe : $\cos^2 x + \sin^2 x = 1$ et $2\sin x\cos x = \sin(2x)$.`],
    [r`$\sin(2x) = 2\sin x$`, false, r`Pour $x = \dfrac{\pi}{2}$ : $0 \neq 2$. Il manque le facteur $\cos x$.`],
    [r`$\cos(x + y) = \cos x + \cos y$`, false, r`Pour $x = y = 0$ : $1 \neq 2$.`],
    [r`$\displaystyle\binom{n}{2} = \dfrac{n^2}{2}$`, false, r`$\displaystyle\binom{n}{2} = \dfrac{n(n - 1)}{2}$.`],
    [r`$\displaystyle\sum_{k=1}^{n} \binom{n}{k} = 2^n$`, false, r`Il manque le terme $k = 0$ : cette somme vaut $2^n - 1$.`],
    [r`$\sin(\pi - x) = -\sin x$`, false, r`Deux points symétriques par rapport à l'axe des ordonnées ont le même sinus : $\sin(\pi - x) = \sin x$.`],
    [r`$\cos^2 x = \dfrac{1 - \cos(2x)}{2}$`, false, r`C'est la formule de $\sin^2 x$. En $x = 0$ : $1 \neq 0$.`],
    [r`$\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{4}\right)$`, false, r`Le facteur est $\sqrt{1^2 + 1^2} = \sqrt{2}$.`],
    [r`$\displaystyle\binom{2n}{n} = 2\binom{n}{1}$`, false, r`Pour $n = 2$ : $\displaystyle\binom{4}{2} = 6$, mais $2 \times 2 = 4$.`]
  ];
  const binTrigCAL = () => juger({
    titre: 'Binôme et trigonométrie : vrai ou faux', competence: 'Reconnaître une formule exacte',
    sujet: r`Les nombres $x$ et $y$ sont des réels quelconques et $n \ge 2$ est un entier. Une proposition est juste si l'égalité est toujours vraie.`,
    indice: r`Teste avec des valeurs simples : $x = 0$, $x = \dfrac{\pi}{2}$, $n = 2$.`, indice2: r`Pour les formules qui résistent au test, retrouve-les : formules d'addition, ou formule du binôme avec des valeurs bien choisies.`
  }, BINTRIG);

  const FAUTES = {
    quotient: () => {
      const a = rnd(1, 9), b = rnd(1, 4), d = rnd(2, 3), e = a + d * b;
      return { intro: r`On résout, pour $x \neq ${b}$, l'inéquation $\dfrac{x + ${a}}{x - ${b}} \ge ${d}$.`, lignes: [r`On multiplie par $x - ${b}$ : l'inéquation équivaut à $x + ${a} \ge ${d}(x - ${b})$.`, r`En développant : $x + ${a} \ge ${d}x - ${d * b}$.`, r`En regroupant : $${e} \ge ${lin([[d - 1, 'x']])}$.`, r`Donc $x \le ${fr(e, d - 1)}$, avec $x \neq ${b}$.`], fausse: 1,
        indice: r`Teste $x = ${b - 1}$ dans l'inéquation de départ et dans la conclusion.`, indice2: r`Que devient une inégalité quand on multiplie par un nombre négatif ?`, pourquoi: r`On a multiplié par $x - ${b}$ sans connaître son signe. Si $x < ${b}$, il est négatif et l'inégalité change de sens.`, correction: r`On étudie le signe de $\dfrac{x + ${a}}{x - ${b}} - ${d} = \dfrac{${lin([[1 - d, 'x'], [e, '']])}}{x - ${b}}$. Les solutions forment $\left]${b} ; ${fr(e, d - 1)}\right]$.` };
    },
    constante: () => {
      const a = rnd(2, 3) * 2, b = rnd(2, 9);
      return { intro: r`On calcule $S_n = \displaystyle\sum_{k=1}^{n} (${a}k + ${b})$, pour $n \ge 1$.`, lignes: [r`Par linéarité, $S_n = ${a}\displaystyle\sum_{k=1}^{n} k + \sum_{k=1}^{n} ${b}$.`, r`Donc $S_n = ${a} \times \dfrac{n(n + 1)}{2} + ${b}$.`, r`En développant, $S_n = ${a / 2}n^2 + ${a / 2}n + ${b}$.`], fausse: 2,
        indice: r`Calcule $S_2$ directement, puis avec chaque ligne.`, indice2: r`Combien de termes y a-t-il dans $\displaystyle\sum_{k=1}^{n} ${b}$ ?`, pourquoi: r`$\displaystyle\sum_{k=1}^{n} ${b}$ contient $n$ termes égaux à $${b}$ : elle vaut $${b}n$. L'erreur ne se voit pas pour $n = 1$ : il faut tester $n = 2$.`, correction: r`$S_n = ${a / 2}n(n + 1) + ${b}n = ${a / 2}n^2 + ${a / 2 + b}n$.` };
    },
    borne: () => {
      const p = rnd(2, 5);
      return { intro: r`Soit $n > ${p}$. On calcule $S = \displaystyle\sum_{k=${p + 1}}^{n} (k - ${p})^2$.`, lignes: [r`On pose $j = k - ${p}$, donc $k = j + ${p}$.`, r`Quand $k = ${p + 1}$, on a $j = 1$.`, r`On obtient $S = \displaystyle\sum_{j=1}^{n} j^2$.`, r`Donc $S = \dfrac{n(n + 1)(2n + 1)}{6}$.`], fausse: 3,
        indice: r`Compte les termes de la somme de départ, puis ceux de la ligne 3.`, indice2: r`Que vaut $j$ quand $k = n$ ?`, pourquoi: r`Quand $k = n$, $j = n - ${p}$. La borne du haut n'a pas été changée.`, correction: r`$S = \displaystyle\sum_{j=1}^{n - ${p}} j^2 = \dfrac{(n - ${p})(n - ${p - 1})(2n - ${2 * p - 1})}{6}$.` };
    },
    periode: () => {
      const n = rnd(2, 5), [v, , as] = pick(REMARQ);
      return { intro: r`On résout $\sin(${n}x) = ${v}$ sur $[0 ; 2\pi[$.`, lignes: [r`L'équation s'écrit $\sin(${n}x) = \sin\left(${angT(as)}\right)$.`, r`Donc $${n}x = ${angT(as)} + 2k\pi$ ou $${n}x = ${angT(12 - as)} + 2k\pi$, avec $k \in \mathbb{Z}$.`, r`On divise par $${n}$ : $x = ${angT(as, 12 * n)} + 2k\pi$ ou $x = ${angT(12 - as, 12 * n)} + 2k\pi$.`, r`Il y a donc exactement deux solutions dans $[0 ; 2\pi[$.`], fausse: 3,
        indice: r`Teste une valeur de la ligne 2 avec $k = 1$ : la retrouve-t-on à la ligne 3 ?`, indice2: r`Diviser une égalité par $${n}$, c'est diviser **tous** ses termes.`, pourquoi: r`Il faut aussi diviser $2k\pi$ par $${n}$. La ligne 3 oublie des solutions.`, correction: r`$x = ${angT(as, 12 * n)} + ${tour(n)}$ ou $x = ${angT(12 - as, 12 * n)} + ${tour(n)}$. Il y a $${2 * n}$ solutions dans $[0 ; 2\pi[$.` };
    },
    difference: () => {
      const a = rnd(1, 4), b = a + rnd(3, 6), c = rnd(1, 4), d = c + rnd(1, 2);
      return { intro: r`On sait que $${a} \le x \le ${b}$ et $${c} \le y \le ${d}$. On encadre $x - y$.`, lignes: [r`Les deux encadrements ont le même sens.`, r`On les soustrait membre à membre : $${a - c} \le x - y \le ${b - d}$.`, r`En ajoutant $1$ : $${a - c + 1} \le x - y + 1 \le ${b - d + 1}$.`], fausse: 2,
        indice: r`Teste $x = ${b}$ et $y = ${c}$ : que vaut $x - y$ ?`, indice2: r`On peut additionner des inégalités de même sens, pas les soustraire.`, pourquoi: r`On ne soustrait pas deux encadrements. Avec $x = ${b}$ et $y = ${c}$, $x - y = ${b - c}$, qui dépasse $${b - d}$.`, correction: r`$-${d} \le -y \le -${c}$, puis on additionne : $${a - d} \le x - y \le ${b - c}$.` };
    },
    puissance: () => {
      const a = rnd(2, 4), n = rnd(4, 5), k = rnd(2, 3), b = rnd(1, 3), C = binom(n, k), B = b === 1 ? '' : r` \times ${b ** (n - k)}`;
      return { intro: r`On cherche le coefficient de $x^${k}$ dans le développement de $(${a}x + ${b})^${n}$.`, lignes: [r`Le terme général est $\displaystyle\binom{${n}}{k}(${a}x)^k \times ${b}^{${n}-k}$.`, r`On prend $k = ${k}$, et $\displaystyle\binom{${n}}{${k}} = ${C}$.`, r`Le terme cherché est $${C} \times ${a}x^${k}${B}$.`, r`Le coefficient est donc $${C * a * b ** (n - k)}$.`], fausse: 3,
        indice: r`Développe à part $(${a}x)^${k}$.`, indice2: r`Dans $(${a}x)^${k}$, sur quoi porte la puissance ?`, pourquoi: r`$(${a}x)^${k} = ${a}^${k}x^${k} = ${a ** k}x^${k}$ : la puissance porte aussi sur le $${a}$.`, correction: r`Le terme est $${C} \times ${a ** k}x^${k}${B}$, donc le coefficient est $${nb(C * a ** k * b ** (n - k))}$.` };
    },
    bernoulli: () => ({
      intro: r`On veut montrer par récurrence que, pour **tout réel** $x$ et tout $n \in \mathbb{N}$, $(1 + x)^n \ge 1 + nx$.`, lignes: [r`Pour $n = 0$, les deux membres valent $1$ : l'inégalité est vraie.`, r`Soit $n$ tel que $(1 + x)^n \ge 1 + nx$ pour tout réel $x$.`, r`On multiplie par $1 + x$ : $(1 + x)^{n+1} \ge (1 + nx)(1 + x)$ pour tout réel $x$.`, r`Le membre de droite est $1 + (n + 1)x + nx^2$, et $nx^2 \ge 0$. L'inégalité est donc vraie au rang $n + 1$.`], fausse: 3,
      indice: r`Teste l'énoncé avec $x = -4$ et $n = 3$.`, indice2: r`Quel est le signe de $1 + x$ ?`, pourquoi: r`Si $x < -1$, le nombre $1 + x$ est négatif : multiplier par lui renverse l'inégalité.`, correction: r`Il faut l'hypothèse $x \ge -1$ : c'est l'inégalité de Bernoulli. Sans elle, l'énoncé est faux : pour $x = -4$ et $n = 3$, $(-3)^3 = -27$ et $1 + 3 \times (-4) = -11$.`
    }),
    triangle: () => {
      const u = rnd(1, 3), num = u === 1 ? '1' : String(u);
      return { intro: r`On calcule $S = \displaystyle\sum_{i=1}^{n} \sum_{j=i}^{n} \frac{${num}}{j}$, pour $n \ge 2$.`, lignes: [r`On additionne sur les couples d'entiers tels que $1 \le i \le j \le n$.`, r`On échange les deux sommes : $S = \displaystyle\sum_{j=1}^{n} \sum_{i=j}^{n} \frac{${num}}{j}$.`, r`À $j$ fixé, il y a $n - j + 1$ termes égaux, donc $S = \displaystyle\sum_{j=1}^{n} \frac{${u === 1 ? '' : u}${u === 1 ? 'n - j + 1' : '(n - j + 1)'}}{j}$.`], fausse: 2,
        indice: r`Écris les couples $(i, j)$ pour $n = 2$ et compare.`, indice2: r`Pour $j$ fixé, la condition $i \le j$ donne quelles valeurs de $i$ ?`, pourquoi: r`Pour $j$ fixé, $i$ va de $1$ à $j$, et non de $j$ à $n$.`, correction: r`$S = \displaystyle\sum_{j=1}^{n} \sum_{i=1}^{j} \frac{${num}}{j} = \sum_{j=1}^{n} j \times \frac{${num}}{j} = ${u === 1 ? '' : u}n$.` };
    },
    racine: () => {
      const s = rnd(1, 4), x = s + rnd(1, 5);
      return { intro: r`On résout dans $\mathbb{R}$ l'équation $\sqrt{${lin([[x - s, 'x'], [x * s, '']])}} = x$.`, lignes: [r`Si $x$ est une solution, alors, en élevant au carré, $${lin([[x - s, 'x'], [x * s, '']])} = x^2$.`, r`Donc $x^2 ${pm(-(x - s)).replace(/ 1$/, ' ')}x - ${x * s} = 0$.`, r`On factorise : $(x - ${x})(x + ${s}) = 0$.`, r`Les solutions de l'équation de départ sont donc $${x}$ et $-${s}$.`], fausse: 4,
        indice: r`Remplace $x$ par chacune des deux valeurs dans l'équation de départ.`, indice2: r`Une racine carrée peut-elle être égale à un nombre négatif ?`, pourquoi: r`Élever au carré donne une implication, pas une équivalence. $-${s}$ ne convient pas : une racine carrée n'est jamais négative.`, correction: r`On vérifie les deux candidats : $\sqrt{${(x - s) * x + x * s}} = ${x}$, donc $${x}$ convient ; $-${s}$ ne convient pas. La seule solution est $${x}$.` };
    }
  };
  const FAUTES_LISTE = { 3: ['quotient', 'constante', 'borne', 'periode', 'difference', 'puissance'], 4: ['bernoulli', 'triangle', 'racine', 'quotient', 'borne'] };
  const fauteCAL = (tier) => () => fautive(Object.assign({ titre: 'Trouver l\'erreur dans un calcul' }, FAUTES[pick(FAUTES_LISTE[tier])]()));

  // ===================================================================== Palier 4
  const inverseCAL = () => {
    const [t, n, h, s] = pick([
      () => { const n = rnd(10, 45), N = n * (n + 1) / 2; return [r`${som('k', 1, 'n', 'k')} = ${nb(N)}`, n, r`La somme vaut $\dfrac{n(n + 1)}{2}$ : résous $n(n + 1) = ${nb(2 * N)}$.`, r`$\dfrac{n(n + 1)}{2} = ${nb(N)}$ équivaut à $n(n + 1) = ${nb(2 * N)}$. Or $n(n + 1)$ est un peu plus grand que $n^2$, et $\sqrt{${nb(2 * N)}} \approx ${nb(+Math.sqrt(2 * N).toFixed(1))}$.

On essaie $n = ${n}$ : $${n} \times ${n + 1} = ${nb(2 * N)}$. C'est la seule solution, car $n(n + 1)$ augmente avec $n$.`]; },
      () => { const q = pick([2, 3]), n = q === 2 ? rnd(6, 13) : rnd(4, 8), N = (q ** (n + 1) - 1) / (q - 1); return [r`${som('k', 0, 'n', `${q}^k`)} = ${nb(N)}`, n, r`La somme vaut $${q === 2 ? r`2^{n+1} - 1` : r`\dfrac{3^{n+1} - 1}{2}`}$. Attention au décalage de l'exposant.`, r`La somme vaut $${q === 2 ? r`2^{n+1} - 1` : r`\dfrac{3^{n+1} - 1}{2}`}$. On obtient $${q}^{n+1} = ${nb(q ** (n + 1))} = ${q}^{${n + 1}}$, donc $n + 1 = ${n + 1}$ et $n = ${n}$.`]; },
      () => { const m = rnd(2, 4), n = rnd(3, 12) * m - 1, N = [n + 1 - m, m * (n + 1)]; return [r`${som('k', m, 'n', r`\frac{1}{k(k + 1)}`)} = ${fr(...N)}`, n, r`La somme télescope : elle vaut $\dfrac{1}{${m}} - \dfrac{1}{n + 1}$.`, r`La somme télescope : elle vaut $\dfrac{1}{${m}} - \dfrac{1}{n + 1}$. Donc $\dfrac{1}{n + 1} = \dfrac{1}{${m}} - ${fr(...N)} = \dfrac{1}{${n + 1}}$, et $n = ${n}$.`]; },
      () => { const n = rnd(4, 14), T = n * (n + 1) / 2; return [r`${som('k', 1, 'n', 'k^3')} = ${nb(T * T)}`, n, r`La somme des cubes est le carré de $\dfrac{n(n + 1)}{2}$.`, r`La somme vaut $\left(\dfrac{n(n + 1)}{2}\right)^2$ et $${nb(T * T)} = ${T}^2$. Donc $n(n + 1) = ${2 * T} = ${n} \times ${n + 1}$, et $n = ${n}$.`]; }
    ])();
    return exo({
      title: 'Retrouver la borne d\'une somme', skill: 'Résoudre une équation dont l\'inconnue est le nombre de termes',
      statement: r`**Trouver l'entier $n$ tel que $${t}$.**

*Donner un entier.*`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Exprime d'abord la somme en fonction de $n$, puis résous l'équation obtenue.`, hint2: h, solution: s
    });
  };

  const termeCAL = () => {
    const al = rnd(1, 5), be = rnd(-6, 9, [0]), a = 2 * al, b = be - al, un = lin([[a, 'n'], [b, '']]);
    return exo({
      title: 'Retrouver le terme à partir de la somme', skill: 'Obtenir le terme général par différence de deux sommes',
      statement: r`Pour tout entier $n \ge 1$, on a $\displaystyle\sum_{k=1}^{n} u_k = ${lin([[al, 'n^2'], [be, 'n']])}$. On admet que $u_n = an + b$, où $a$ et $b$ sont des entiers.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Note $S_n$ cette somme. Que reste-t-il si on calcule $S_n - S_{n-1}$ ?`, hint2: r`$S_n - S_{n-1} = u_n$ pour $n \ge 2$, et $S_1 = u_1$. Tu peux aussi utiliser $S_1$ et $S_2$.`,
      solution: r`On note $S_n$ la somme. Pour $n \ge 2$, tous les termes sauf le dernier s'annulent : $u_n = S_n - S_{n-1}$.

$u_n = ${al === 1 ? '' : al}\big(n^2 - (n - 1)^2\big) ${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be)}\big(n - (n - 1)\big) = ${al === 1 ? '' : al}(2n - 1) ${pm(be)} = ${un}$.

**Contrôle pour $n = 1$.** $S_1 = ${lin([[al, ''], [be, '']])}${`${al + be}` === lin([[al, ''], [be, '']]) ? '' : ` = ${al + be}`}$ et $u_1 = ${lin([[a, ''], [b, '']])}${b ? ` = ${a + b}` : ''}$. Donc $(a, b) = (${a} ; ${b})$.`
    });
  };

  const extremCAL = () => {
    const [q, a, b, h, s] = pick([
      () => { let u, v; do { u = rnd(1, 9); v = rnd(1, 36); } while (!Number.isInteger(Math.sqrt(u * v)) || u === v); const R = Math.sqrt(u * v); return [r`le minimum de $f(x) = ${lin([[u, 'x']])} + \dfrac{${v}}{x}$ sur $]0 ; +\infty[$`, 2 * R, 1, r`$A + B \ge 2\sqrt{AB}$ pour $A, B \ge 0$. Ici, le produit $AB$ ne dépend pas de $x$.`, r`On applique $A + B \ge 2\sqrt{AB}$ avec $A = ${lin([[u, 'x']])}$ et $B = \dfrac{${v}}{x}$, tous deux positifs. Le produit $AB = ${u * v}$ est constant :

$f(x) \ge 2\sqrt{${u * v}} = ${2 * R}$.

Ce minorant est atteint quand $A = B$, soit $${lin([[u, 'x^2']])} = ${v}$, donc $x = ${fr(R, u)}$. Le minimum est bien $${2 * R}$.`]; },
      () => { const u = rnd(1, 4), v = rnd(1, 4), c = rnd(2, 8) * 2; return [r`le maximum du produit $xy$ pour $x, y \ge 0$ tels que $${lin([[u, 'x'], [v, 'y']])} = ${c}$`, c * c, 4 * u * v, r`Applique $\sqrt{AB} \le \dfrac{A + B}{2}$ avec $A = ${lin([[u, 'x']])}$ et $B = ${lin([[v, 'y']])}$.`, r`On pose $A = ${lin([[u, 'x']])}$ et $B = ${lin([[v, 'y']])}$ : leur somme est $${c}$. L'inégalité $AB \le \left(\dfrac{A + B}{2}\right)^2$ donne $${u * v === 1 ? '' : u * v}xy \le ${c / 2}^2 = ${c * c / 4}$.

Donc $xy \le ${fr(c * c, 4 * u * v)}$. Il y a égalité quand $A = B = ${c / 2}$, soit $x = ${fr(c, 2 * u)}$ et $y = ${fr(c, 2 * v)}$ : le maximum est atteint.`]; },
      () => { const [p, q2, h2] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10], [8, 15, 17]]), R = rnd(1, 6); return [r`le maximum de $${lin([[p, 'x'], [q2, 'y']])}$ pour $x, y$ réels tels que $x^2 + y^2 = ${R * R}$`, h2 * R, 1, r`Cauchy-Schwarz : $(${lin([[p, 'x'], [q2, 'y']])})^2 \le (${p}^2 + ${q2}^2)(x^2 + y^2)$.`, r`Par l'inégalité de Cauchy-Schwarz :

$(${lin([[p, 'x'], [q2, 'y']])})^2 \le (${p}^2 + ${q2}^2)(x^2 + y^2) = ${h2 * h2} \times ${R * R}$, donc $${lin([[p, 'x'], [q2, 'y']])} \le ${h2} \times ${R}${R === 1 ? '' : ` = ${h2 * R}`}$.

Il y a égalité quand $(x, y)$ est proportionnel à $(${p}, ${q2})$, dans le même sens : $x = ${fr(p * R, h2)}$ et $y = ${fr(q2 * R, h2)}$. Le maximum est donc atteint et vaut $${h2 * R}$.`]; },
      () => { const p = rnd(1, 4), q2 = rnd(1, 4), c = rnd(2, 10); return [r`le minimum de $x^2 + y^2$ pour $x, y$ réels tels que $${lin([[p, 'x'], [q2, 'y']])} = ${c}$`, c * c, p * p + q2 * q2, r`Cauchy-Schwarz : $(${lin([[p, 'x'], [q2, 'y']])})^2 \le (${p ** 2} + ${q2 ** 2})(x^2 + y^2)$.`, r`Par l'inégalité de Cauchy-Schwarz : $${c}^2 = (${lin([[p, 'x'], [q2, 'y']])})^2 \le (${p ** 2} + ${q2 ** 2})(x^2 + y^2)$.

Donc $x^2 + y^2 \ge \dfrac{${c * c}}{${p * p + q2 * q2}}$. Il y a égalité quand $(x, y)$ est proportionnel à $(${p}, ${q2})$, ce qui donne $x = ${fr(p * c, p * p + q2 * q2)}$ et $y = ${fr(q2 * c, p * p + q2 * q2)}$. Le minimum est $${fr(c * c, p * p + q2 * q2)}$.`]; }
    ])();
    return exo({
      title: 'Extremum trouvé par une inégalité', skill: 'Trouver un maximum ou un minimum avec une inégalité du cours',
      statement: r`**Calculer ${q}.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Un nombre',
      hint1: r`Pas de dérivée : cherche une inégalité du cours dont un membre est constant. Vérifie ensuite qu'il y a égalité quelque part.`, hint2: h, solution: s
    });
  };

  const constCAL = () => {
    let p, q, n, k, a, b, v;
    do { p = rnd(1, 3); q = rnd(1, 3); n = rnd(3, 9); k = q * n / (p + q); a = rnd(1, 3); b = rnd(-3, 3, [0]); v = Number.isInteger(k) ? binom(n, k) * a ** k * b ** (n - k) : 1e9; } while (Math.abs(v) > 6000);
    const X = (e) => (e === 1 ? 'x' : `x^${e}`), A = lin([[a, X(p)]]), B = r`\dfrac{${Math.abs(b)}}{${X(q)}}`;
    return exo({
      title: 'Terme constant d\'un développement', skill: 'Trouver l\'indice d\'un terme dans la formule du binôme',
      statement: r`**Quel est le terme constant du développement de $\left(${A} ${b < 0 ? '-' : '+'} ${B}\right)^${n}$ ?**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Écris le terme général de la formule du binôme et regroupe toutes les puissances de $x$.`, hint2: r`L'exposant de $x$ est $${p === 1 ? 'k' : `${p}k`} - ${q === 1 ? '' : q}(${n} - k) = ${p + q}k - ${q * n}$ : pour quelle valeur de $k$ est-il nul ?`,
      solution: r`Le terme général est $\displaystyle\binom{${n}}{k} \times ${A === 'x' ? 'x' : `(${A})`}^k \times \left(${b < 0 ? '-' : ''}${B}\right)^{${n}-k}$. L'exposant de $x$ y est $${p === 1 ? 'k' : `${p}k`} - ${q === 1 ? '' : q}(${n} - k) = ${p + q}k - ${q * n}$.

Il est nul pour $k = ${k}$. Le terme constant vaut donc $\displaystyle\binom{${n}}{${k}}${a === 1 ? '' : r` \times ${a}${ex(k)}`} ${b === 1 ? '' : r`\times ${par(b)}${ex(n - k)} `}${a === 1 && b === 1 ? '' : r`= ${binom(n, k)}${a === 1 ? '' : r` \times ${a ** k}`}${b === 1 ? '' : r` \times ${par(b ** (n - k))}`} `}= ${nb(v)}$.`
    });
  };

  const paquetsCAL = () => {
    const [t, v, h, s] = pick([
      () => { const m = rnd(3, 7), e = rnd(0, 2 * m), N = m * m + e, A = suite(1, m - 1, (i) => i * (2 * i + 1)), T = A.reduce((x, y) => x + y, 0); return [som('k', 1, N, r`\lfloor \sqrt{k} \rfloor`), T + m * (e + 1), r`$\lfloor \sqrt{k} \rfloor = i$ équivaut à $i^2 \le k < (i + 1)^2$ : il y a $2i + 1$ tels entiers.`, r`$\lfloor \sqrt{k} \rfloor = i$ équivaut à $i \le \sqrt{k} < i + 1$, soit $i^2 \le k \le (i + 1)^2 - 1$ : cela fait $2i + 1$ valeurs de $k$.

• Pour $i$ de $1$ à $${m - 1}$, les paquets sont complets : $${A.map((x, i) => r`${i + 1} \times ${2 * i + 3}`).join(' + ')} = ${T}$.
• Pour $i = ${m}$, ${e ? r`$k$ va de $${m * m}$ à $${N}$ : $${e + 1}$ valeurs` : r`il reste seulement $k = ${N}$`}, soit $${m} \times ${e + 1} = ${m * (e + 1)}$.

Donc $S = ${T} + ${m * (e + 1)} = ${T + m * (e + 1)}$.`]; },
      () => { const d = rnd(3, 7), q = rnd(3, 8), e = rnd(0, d - 1), N = d * q + e, T = d * q * (q - 1) / 2; return [som('k', 1, N, r`\left\lfloor \frac{k}{${d}} \right\rfloor`), T + q * (e + 1), r`$\left\lfloor \dfrac{k}{${d}} \right\rfloor = i$ équivaut à $${d}i \le k < ${d}(i + 1)$ : il y a $${d}$ tels entiers.`, r`$\left\lfloor \dfrac{k}{${d}} \right\rfloor = i$ équivaut à $${d}i \le k \le ${d}i + ${d - 1}$ : cela fait $${d}$ valeurs de $k$.

• Pour $i = 0$, les termes sont nuls.
• Pour $i$ de $1$ à $${q - 1}$, les paquets sont complets : $${d}\displaystyle\sum_{i=1}^{${q - 1}} i = ${d} \times ${q * (q - 1) / 2} = ${T}$.
• Pour $i = ${q}$, ${e ? r`$k$ va de $${d * q}$ à $${N}$ : $${e + 1}$ valeurs` : r`il reste seulement $k = ${N}$`}, soit $${q} \times ${e + 1} = ${q * (e + 1)}$.

Donc $S = ${T} + ${q * (e + 1)} = ${T + q * (e + 1)}$.`]; }
    ])();
    return exo({
      title: 'Sommer des parties entières par paquets', skill: 'Regrouper les termes égaux d\'une somme',
      statement: r`**Calculer $S = ${t}$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Écris les premiers termes : beaucoup sont égaux. Regroupe-les.`, hint2: h, solution: s
    });
  };

  const eqMelCAL = () => {
    const o = melange(), neg = rnd(0, 1), a = o.quart ? (neg ? 9 : 3) : neg ? 8 : 4, S = [o.phi + a, o.phi - a].map((n) => ((n % 24) + 24) % 24).sort((x, y) => x - y), c = neg ? -o.m : o.m;
    const V = r`${neg ? '-' : ''}${o.quart ? r`\dfrac{\sqrt{2}}{2}` : r`\dfrac{1}{2}`}`, dec = r`x ${o.phi < 0 ? '+' : '-'} ${angT(Math.abs(o.phi))}`;
    return exo({
      title: 'Équation avec un cosinus et un sinus', skill: 'Résoudre a cos x + b sin x = c',
      statement: r`**Résoudre $${o.expr} = ${c}$ sur $[0 ; 2\pi[$.**

*Donner les deux solutions dans l'ordre croissant, par exemple (π/5 ; 8π/7).*`,
      answer: `(${angS(S[0])} ; ${angS(S[1])})`, placeholder: 'Ex. : (π/5 ; 8π/7)',
      hint1: r`Écris le membre de gauche sous la forme $R\cos(x - \varphi)$.`, hint2: r`$R = ${o.R}$, avec $\cos\varphi = ${o.cos}$ et $\sin\varphi = ${o.sin}$.`,
      solution: r`**Un seul cosinus.** $${o.detail}$, $\cos\varphi = ${o.cos}$ et $\sin\varphi = ${o.sin}$, donc $\varphi = ${angT(o.phi)}$.

**Équation simple.** On divise les deux membres par $${o.R}$ : $\cos\left(${dec}\right) = ${V} = \cos\left(${angT(a)}\right)$.

**Solutions.** $${dec} = ${angT(a)} + 2k\pi$ ou $${dec} = ${angT(-a)} + 2k\pi$, donc $x = ${o.phi + a ? `${angT(o.phi + a)} + ` : ''}2k\pi$ ou $x = ${o.phi - a ? `${angT(o.phi - a)} + ` : ''}2k\pi$.

Dans $[0 ; 2\pi[$, il reste $${angT(S[0])}$ et $${angT(S[1])}$.`
    });
  };

  const INEG = [
    [r`$|x + y| \le |x| + |y|$`, true, r`C'est l'inégalité triangulaire.`],
    [r`$|x| - |y| \le |x + y|$`, true, r`On écrit $x = (x + y) + (-y)$, donc $|x| \le |x + y| + |y|$.`],
    [r`$xy \le \dfrac{x^2 + y^2}{2}$`, true, r`La différence est $\dfrac{(x - y)^2}{2} \ge 0$.`],
    [r`$(x + y)^2 \le 2(x^2 + y^2)$`, true, r`C'est l'inégalité de Cauchy-Schwarz avec $(1, 1)$ et $(x, y)$.`],
    [r`$e^x \ge 1 + x$`, true, r`La courbe de l'exponentielle est au-dessus de sa tangente en $0$.`],
    [r`$a + \dfrac{1}{a} \ge 2$`, true, r`$a + \dfrac{1}{a} - 2 = \dfrac{(a - 1)^2}{a} \ge 0$.`],
    [r`$\sqrt{a + b} \le \sqrt{a} + \sqrt{b}$`, true, r`En élevant au carré : $a + b \le a + b + 2\sqrt{ab}$.`],
    [r`$(1 + a)^n \ge 1 + na$`, true, r`C'est l'inégalité de Bernoulli, avec $a > 0 \ge -1$.`],
    [r`$\lfloor x + n \rfloor = \lfloor x \rfloor + n$`, true, r`$n$ est un entier : on l'ajoute dans l'encadrement qui définit $\lfloor x \rfloor$.`],
    [r`$|x - y| \le |x| - |y|$`, false, r`Avec $x = 0$ et $y = 1$ : $1 \le -1$ est faux.`],
    [r`$|x + y| = |x| + |y|$`, false, r`Avec $x = 1$ et $y = -1$ : $0 \neq 2$. L'égalité demande $xy \ge 0$.`],
    [r`$\sqrt{ab} \ge \dfrac{a + b}{2}$`, false, r`C'est l'inégalité inverse qui est vraie. Avec $a = 1$ et $b = 9$ : $3 < 5$.`],
    [r`$(x + y)^2 \le x^2 + y^2$`, false, r`Avec $x = y = 1$ : $4 > 2$.`],
    [r`$a^2 \ge a$`, false, r`Avec $a = \dfrac{1}{2}$ : $\dfrac{1}{4} < \dfrac{1}{2}$.`],
    [r`$\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$`, false, r`Avec $x = y = 0{,}5$ : $1 \neq 0$.`],
    [r`$\lfloor -x \rfloor = -\lfloor x \rfloor$`, false, r`Avec $x = 0{,}5$ : $-1 \neq 0$.`],
    [r`$\lfloor 2x \rfloor = 2\lfloor x \rfloor$`, false, r`Avec $x = 0{,}5$ : $1 \neq 0$.`],
    [r`$\dfrac{1}{a + b} \ge \dfrac{1}{a}$`, false, r`$a + b > a > 0$, donc $\dfrac{1}{a + b} < \dfrac{1}{a}$.`]
  ];
  const inegCAL = () => juger({
    titre: 'Inégalités et parties entières : vrai ou faux', competence: 'Démontrer ou réfuter une inégalité',
    sujet: r`Les nombres $x$ et $y$ sont des réels **quelconques**, $a$ et $b$ des réels **strictement positifs**, $n \ge 2$ un entier. Une proposition est juste si elle est vraie dans tous ces cas.`,
    indice: r`Pour réfuter, teste des valeurs simples : un nombre négatif, $\dfrac{1}{2}$, deux nombres opposés.`, indice2: r`Pour démontrer, étudie le signe de la différence des deux membres : c'est souvent un carré.`
  }, INEG);

  // ===================================================================== Étapes à remettre dans l'ordre
  const PREUVES = {
    entiers: { sujet: r`On démontre que $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$ pour tout $n \ge 1$.`, etapes: [r`On pose $S = \displaystyle\sum_{k=1}^{n} k$.`, r`En additionnant les mêmes termes à partir du dernier, on a aussi $S = \displaystyle\sum_{k=1}^{n} (n + 1 - k)$.`, r`On ajoute ces deux écritures de $S$ : $2S = \displaystyle\sum_{k=1}^{n} \big(k + (n + 1 - k)\big)$.`, r`Dans cette dernière somme, chacun des $n$ termes vaut $n + 1$, donc $2S = n(n + 1)$.`, r`On divise par $2$ pour conclure.`], retenir: r`Additionner une somme et la même somme renversée rend tous les termes égaux.` },
    geometrique: { sujet: r`Soit $q \neq 1$. On démontre que $\displaystyle\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}$.`, etapes: [r`On pose $S = \displaystyle\sum_{k=0}^{n} q^k$, qu'on multiplie par $1 - q$.`, r`Par linéarité, ce produit $(1 - q)S$ est égal à $\displaystyle\sum_{k=0}^{n} (q^k - q^{k+1})$.`, r`Cette somme de différences est télescopique : elle vaut $q^0 - q^{n+1}$.`, r`Comme $q^0 = 1$, on a donc $(1 - q)S = 1 - q^{n+1}$.`, r`Puisque $1 - q \neq 0$, on divise les deux membres de cette égalité par $1 - q$.`], retenir: r`Multiplier par $1 - q$ fait apparaître un télescopage. L'hypothèse $q \neq 1$ sert à la fin, pour diviser.` },
    distance: { sujet: r`On résout l'inéquation $|3x - 6| \le 9$.`, redaction: true, etapes: [r`L'inéquation équivaut à l'encadrement $-9 \le 3x - 6 \le 9$.`, r`On ajoute $6$ aux trois membres de cet encadrement : $-3 \le 3x \le 15$.`, r`On divise ensuite les trois membres par $3$, qui est positif : $-1 \le x \le 5$.`, r`L'ensemble des solutions est donc $[-1 ; 5]$.`], retenir: r`Une inégalité $|A| \le \rho$ se traduit par un encadrement, qu'on transforme en opérant sur les trois membres.` },
    carres: { sujet: r`On note $C = \displaystyle\sum_{k=1}^{n} k^2$. On démontre que $C = \dfrac{n(n + 1)(2n + 1)}{6}$.`, etapes: [r`En développant le cube, on a $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$ pour tout $k$.`, r`On additionne cette égalité pour $k$ allant de $1$ à $n$. Le membre de gauche télescope : il vaut $(n + 1)^3 - 1$.`, r`Le membre de droite de la somme obtenue vaut $3C + \dfrac{3n(n + 1)}{2} + n$.`, r`En égalant les deux membres et en isolant $C$ : $3C = (n + 1)^3 - (n + 1) - \dfrac{3n(n + 1)}{2}$.`, r`On factorise par $n + 1$ : $3C = \dfrac{n(n + 1)(2n + 1)}{2}$, et il reste à diviser par $3$.`], retenir: r`Pour la somme des $k^2$, on télescope les cubes $k^3$ : on utilise toujours la puissance suivante.` },
    facteur: { sujet: r`On démontre que $a^n - b^n = (a - b)\displaystyle\sum_{k=0}^{n-1} a^{n-1-k}\,b^k$ pour $n \ge 1$.`, etapes: [r`On développe le membre de droite : c'est la somme, pour $k$ de $0$ à $n - 1$, des $(a - b)\,a^{n-1-k}\,b^k$.`, r`Chaque terme de cette somme s'écrit $a^{n-k}\,b^k - a^{n-(k+1)}\,b^{k+1}$.`, r`En posant $u_k = a^{n-k}\,b^k$, le terme devient $u_k - u_{k+1}$.`, r`La somme des $u_k - u_{k+1}$ télescope : elle vaut $u_0 - u_n$.`, r`Or $u_0 = a^n$ et $u_n = b^n$ : c'est le résultat annoncé.`], retenir: r`Nommer $u_k$ le bon terme rend le télescopage visible.` },
    sortirk: { sujet: r`Soit $n \ge 1$. On démontre que $\displaystyle\sum_{k=0}^{n} k\binom{n}{k} = n\,2^{n-1}$.`, etapes: [r`Le terme d'indice $0$ est nul : on peut faire commencer la somme à $k = 1$.`, r`Pour ces indices $k \ge 1$, on écrit $\displaystyle k\binom{n}{k} = n\binom{n - 1}{k - 1}$.`, r`On sort le facteur $n$, qui ne dépend pas de $k$ : la somme vaut $\displaystyle n\sum_{k=1}^{n} \binom{n - 1}{k - 1}$.`, r`On pose $j = k - 1$ dans cette dernière somme : elle devient $\displaystyle\sum_{j=0}^{n-1} \binom{n - 1}{j}$.`, r`D'après la formule du binôme, cette somme sur $j$ vaut $(1 + 1)^{n-1} = 2^{n-1}$, d'où le résultat.`], retenir: r`On ne peut sortir $k$ de la somme qu'après l'avoir remplacé par $n$, grâce à la relation sur les coefficients.` },
    pascal: { sujet: r`Soit $1 \le k \le n$. On démontre que $\displaystyle\binom{n}{k - 1} + \binom{n}{k} = \binom{n + 1}{k}$.`, etapes: [r`On remplace chaque coefficient par sa définition : $\dfrac{n!}{(k - 1)!\,(n + 1 - k)!} + \dfrac{n!}{k!\,(n - k)!}$.`, r`On met ces deux fractions au dénominateur commun $k!\,(n + 1 - k)!$ : on multiplie en haut et en bas la première par $k$, la seconde par $n + 1 - k$.`, r`Le numérateur total est alors $n!\,\big(k + (n + 1 - k)\big)$.`, r`La parenthèse se simplifie en $n + 1$, donc ce numérateur est $(n + 1)!$.`, r`La somme vaut $\dfrac{(n + 1)!}{k!\,(n + 1 - k)!}$ : c'est la définition de $\displaystyle\binom{n + 1}{k}$.`], retenir: r`$k! = k \times (k - 1)!$ et $(n + 1 - k)! = (n + 1 - k) \times (n - k)!$ donnent le dénominateur commun.` },
    phase: { sujet: r`Soit $(a, b) \neq (0, 0)$ et $R = \sqrt{a^2 + b^2}$. On démontre que $a\cos x + b\sin x$ s'écrit $R\cos(x - \varphi)$.`, etapes: [r`On a $R > 0$, donc on peut considérer les nombres $\dfrac{a}{R}$ et $\dfrac{b}{R}$.`, r`La somme des carrés de ces deux nombres vaut $\dfrac{a^2 + b^2}{R^2} = 1$.`, r`Le point qui a ces deux nombres pour coordonnées est donc sur le cercle trigonométrique : il existe $\varphi$ tel que $\cos\varphi = \dfrac{a}{R}$ et $\sin\varphi = \dfrac{b}{R}$.`, r`Avec cet angle $\varphi$, on obtient $a\cos x + b\sin x = R(\cos\varphi\cos x + \sin\varphi\sin x)$.`, r`La parenthèse est égale à $\cos(x - \varphi)$ d'après la formule d'addition, ce qui termine la preuve.`], retenir: r`Diviser par $R$ place le point $(a, b)$ sur le cercle trigonométrique : c'est ce qui donne l'angle $\varphi$.` },
    cube: { sujet: r`On linéarise $\cos^3 x$.`, redaction: true, etapes: [r`On écrit $\cos^3 x = \cos x \times \cos^2 x$.`, r`On remplace le carré : $\cos^2 x = \dfrac{1 + \cos(2x)}{2}$.`, r`En développant, on obtient $\dfrac{\cos x}{2} + \dfrac{\cos x\cos(2x)}{2}$.`, r`Il reste un produit, qu'on transforme en somme : $\cos x\cos(2x) = \dfrac{\cos x + \cos(3x)}{2}$.`, r`On regroupe les termes en $\cos x$ : $\cos^3 x = \dfrac{3}{4}\cos x + \dfrac{1}{4}\cos(3x)$.`], retenir: r`On fait disparaître les carrés, puis les produits, jusqu'à n'avoir plus que des termes $\cos(kx)$.` },
    cauchy: { sujet: r`Soient $x_1, \dots, x_n, y_1, \dots, y_n$ des réels, les $x_k$ n'étant pas tous nuls. On démontre que $\left(\sum x_k y_k\right)^2 \le \sum x_k^2 \times \sum y_k^2$.`, etapes: [r`Pour tout réel $t$, on pose $P(t) = \displaystyle\sum_{k=1}^{n} (t x_k + y_k)^2$.`, r`On développe : $P(t) = At^2 + 2Bt + C$, avec $A = \sum x_k^2$, $B = \sum x_k y_k$ et $C = \sum y_k^2$.`, r`Comme $A > 0$, c'est un trinôme du second degré, et il est positif pour tout $t$ : c'est une somme de carrés.`, r`Un trinôme qui ne change pas de signe a un discriminant négatif ou nul : $4B^2 - 4AC \le 0$.`, r`On obtient $B^2 \le AC$, qui est l'inégalité cherchée.`], retenir: r`Une expression positive pour tout $t$ donne une information sur ses coefficients : c'est l'idée du discriminant.` },
    recBernoulli: { sujet: r`Soit $x \ge -1$. On démontre par récurrence que $(1 + x)^n \ge 1 + nx$ pour tout $n \in \mathbb{N}$.`, etapes: [r`Pour $n = 0$, les deux membres valent $1$ : la propriété est vraie au premier rang.`, r`On fixe maintenant $n$ et on suppose que $(1 + x)^n \ge 1 + nx$.`, r`On multiplie cette hypothèse par $1 + x$, qui est positif : $(1 + x)^{n+1} \ge (1 + nx)(1 + x)$.`, r`On développe le membre de droite obtenu : il vaut $1 + (n + 1)x + nx^2$.`, r`Comme $nx^2 \ge 0$, on peut l'enlever de ce développement : $(1 + x)^{n+1} \ge 1 + (n + 1)x$.`, r`La propriété est donc héréditaire : elle est vraie pour tout $n$.`], retenir: r`L'hypothèse $x \ge -1$ sert au moment où l'on multiplie par $1 + x$.` },
    triangulaire: { sujet: r`On démontre que $\big||x| - |y|\big| \le |x - y|$ pour tous réels $x$ et $y$, en admettant que $|u + v| \le |u| + |v|$.`, etapes: [r`On écrit $x = (x - y) + y$.`, r`L'inégalité admise, appliquée à cette somme, donne $|x| \le |x - y| + |y|$.`, r`On retranche $|y|$ : $|x| - |y| \le |x - y|$. On appelle (1) cette inégalité.`, r`En échangeant les rôles de $x$ et de $y$ dans (1), on obtient $|y| - |x| \le |y - x| = |x - y|$.`, r`Le nombre $|x| - |y|$ et son opposé sont donc tous deux inférieurs ou égaux à $|x - y|$ : sa valeur absolue l'est aussi.`], retenir: r`Pour majorer $|A|$, il suffit de majorer $A$ et $-A$.` },
    exponentielle: { sujet: r`On démontre que $\ln x \le x - 1$ pour tout $x > 0$.`, etapes: [r`On pose $g(x) = x - 1 - \ln x$ pour $x > 0$ : il faut montrer que $g$ est positive.`, r`On dérive cette fonction : $g'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$.`, r`Cette dérivée est négative sur $]0 ; 1]$ et positive sur $[1 ; +\infty[$.`, r`D'après ce signe, $g$ est décroissante, puis croissante : son minimum est $g(1)$.`, r`Or $g(1) = 1 - 1 - \ln 1 = 0$, donc $g(x) \ge 0$ pour tout $x > 0$.`], retenir: r`Pour prouver $A(x) \le B(x)$, on étudie la fonction $B - A$ et on cherche son minimum.` }
  };
  const PREUVES_LISTE = { 1: ['entiers', 'geometrique', 'distance'], 2: ['carres', 'facteur', 'cube'], 3: ['pascal', 'phase', 'sortirk'], 4: ['cauchy', 'recBernoulli', 'triangulaire', 'exponentielle'] };
  const ordreCAL = (tier) => () => G._orderQuestion(Object.assign({ titre: 'Remettre un raisonnement dans l\'ordre', competence: 'Organiser un raisonnement', indice: 'Cherche l\'étape qui ne s\'appuie sur aucune autre. Ensuite, « cette somme », « ce terme », « on obtient » renvoient à l\'étape précédente.' }, PREUVES[pick(PREUVES_LISTE[tier])]));

  Object.assign(G, {
    'complement_L1-CAL'(tier) {
      const t = tier;
      return tire(t, {
        1: [lireCAL, affineCAL, geoCAL, factoCAL, cos2CAL, loinCAL, reglesCAL, ordreCAL(1)],
        2: [indiceCAL, telesCAL, coefCAL, doubleCAL, additionCAL, prodSomCAL, eqCAL, cercleCAL, sommesCAL, ordreCAL(2)],
        3: [triCAL, linCAL, phaseCAL, binSumCAL, teles2CAL, quotCAL, nxCAL, binTrigCAL, fauteCAL(3), ordreCAL(3)],
        4: [inverseCAL, termeCAL, extremCAL, constCAL, paquetsCAL, eqMelCAL, inegCAL, fauteCAL(4), ordreCAL(4)]
      });
    }
  });
})();

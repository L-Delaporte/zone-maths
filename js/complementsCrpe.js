/**
 * Exercices générés supplémentaires du CRPE, crpe-01 à crpe-06 (suite : js/complementsCrpeB.js).
 * README, « Aides à l'apprentissage dans l'entraînement ». Chaque méthode ['complement_' + id](palier) renvoie un exercice ;
 * generateForChapter (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_crpe.js, lancé par test_complements_sup.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const net = (x) => +Number(x).toFixed(8);
  /** Nombre dans une formule : milliers espacés, virgule décimale */
  const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
  /** Nombre dans une réponse */
  const rep = (x) => String(net(x)).replace('.', ',');
  const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
  const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
  const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
  const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
  const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
  /** a x + b, coefficient 1 et terme nul écrits comme il faut */
  const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ' ' + pm(b) : ''}`;
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);

  // ----------------------------------------------------------------- figures
  const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
  const f1 = (x) => +x.toFixed(1);
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
  const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
  const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;

  // ----------------------------------------------------------------- formes communes aux chapitres
  /**
   * Règle fausse d'un élève. s : { classe?, consigne, tirer: () => données, valide?, montre: (données) => calcul en LaTeX, juste: { f, t }, regles: [{ t: règle, f, o: origine et aide }],
   * affiche?: valeur => LaTeX, saisie?: valeur => réponse, piste }. Les réponses des règles et la réponse juste sont toutes différentes sur chaque calcul.
   */
  const casEleve = (sujets) => {
    const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
    for (let k = 0; k < 20000 && p.length < 3; k++) {
      const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
      if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
      if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
      p.push(d);
    }
    if (p.length < 3) throw new Error('règle fausse : données introuvables');
    const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
    return { s, regle, voir, p, lignes, calcul };
  };
  const analyser = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), autres = s.regles.filter((x) => x !== regle);
    return qcm({
      title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
      statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
      options: [regle.t, ...autres.map((x) => x.t)],
      explanations: ['', ...autres.map((x) => `Avec cette règle, l'élève aurait répondu $${voir(x.f(p[0]))}$, puis $${voir(x.f(p[1]))}$. Comparez avec ses réponses : $${voir(regle.f(p[0]))}$ et $${voir(regle.f(p[1]))}$.`)],
      hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
  const prevoir = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
    return exo({
      title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
      statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
      answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
      hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
  /** Affirmations générales : b = { titre, sujet, vrais: [[texte, justification]], faux: […], indice, indice2 } */
  const juger = (b, tier) => {
    const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
      propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
      indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
    });
  };
  /** Procédures d'élèves : quelles expressions donnent le bon résultat ? */
  const procedures = (o) => {
    const k = rnd(1, Math.min(3, o.justes.length));
    return G._multiQuestion({
      titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
      propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
      indice: o.indice, indice2: o.indice2
    });
  };
  const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));

  // ===================================================================== crpe-01 : entiers, numération, arithmétique
  const ELEVE_01 = [
    {
      consigne: 'On demande **combien de dizaines, en tout**, contient un nombre.', tirer: () => rnd(1201, 9899), valide: (n) => !/0/.test(String(n)),
      montre: (n) => nb(n), juste: { f: (n) => Math.floor(n / 10), t: 'On lit tous les chiffres situés à gauche des unités : une centaine contient déjà $10$ dizaines.' },
      regles: [
        { t: 'Il donne le chiffre des dizaines.', f: (n) => Math.floor(n / 10) % 10, o: 'Il confond le chiffre et le nombre de dizaines. On peut lui faire échanger les centaines contre des dizaines avec du matériel.' },
        { t: 'Il donne le nombre de centaines.', f: (n) => Math.floor(n / 100), o: 'Il se trompe d\'une colonne. Un tableau de numération et la question « Combien de paquets de dix ? » l\'aident à se repérer.' },
        { t: 'Il donne le nombre formé par les deux derniers chiffres.', f: (n) => n % 100, o: 'Il lit les dizaines et les unités ensemble, sans tenir compte des centaines et des milliers. On peut lui faire décomposer le nombre.' },
        { t: 'Il donne le chiffre des centaines.', f: (n) => Math.floor(n / 100) % 10, o: 'Il se trompe de colonne et ne voit qu\'un chiffre. On reprend le nom de chaque rang, puis les échanges entre rangs.' }
      ], piste: 'Écrivez le nombre dans un tableau : milliers, centaines, dizaines, unités.'
    },
    {
      consigne: 'On demande **combien de minibus** il faut pour transporter tous les élèves.', tirer: () => [rnd(31, 98), pick([6, 7, 8, 9])], valide: ([a, b]) => a % b > 1 && a / b > 4,
      texte: true, montre: ([a, b]) => r`$${a}$ élèves, $${b}$ places par minibus`, juste: { f: ([a, b]) => Math.ceil(a / b), t: 'Le reste compte : il faut un minibus de plus pour les derniers élèves.' },
      regles: [
        { t: 'Il donne le quotient de la division et oublie le reste.', f: ([a, b]) => Math.floor(a / b), o: 'La division est bien faite, mais son résultat n\'est pas replacé dans la situation. On lui demande : « Où sont assis les élèves du reste ? »' },
        { t: 'Il donne le reste de la division.', f: ([a, b]) => a % b, o: 'Il ne sait plus ce que désigne chaque nombre de la division. On lui fait nommer « nombre de minibus pleins » et « élèves restants ».' },
        { t: 'Il additionne le quotient et le reste.', f: ([a, b]) => Math.floor(a / b) + a % b, o: 'Il compte un minibus par élève restant. Un dessin montre que ces élèves tiennent dans un seul minibus.' },
        { t: 'Il soustrait le nombre de places du nombre d\'élèves.', f: ([a, b]) => a - b, o: 'Il choisit une opération sans se représenter la situation. On peut lui faire remplir les minibus un par un.' }
      ], piste: 'Posez la division euclidienne, puis regardez ce que l\'élève fait du quotient et du reste.'
    }
  ];
  const AFFIRM_01 = {
    titre: 'Nombres entiers : juger des affirmations', sujet: 'On considère des nombres entiers strictement positifs.',
    indice2: 'Testez de petits nombres : 2, 3, 6, 12. Pour les sommes, notez $n$ le premier entier.',
    vrais: [
      [r`La somme de trois entiers consécutifs est toujours un multiple de $3$.`, r`$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$.`],
      [r`Le produit de deux entiers consécutifs est toujours pair.`, r`De deux entiers consécutifs, l'un est pair, donc le produit est pair.`],
      [r`Un nombre divisible par $9$ est toujours divisible par $3$.`, r`$9k = 3 \times 3k$.`],
      [r`La somme de deux nombres impairs est toujours paire.`, r`$(2a + 1) + (2b + 1) = 2(a + b + 1)$.`],
      [r`Si un entier en divise deux autres, alors il divise aussi leur somme.`, r`$da + db = d(a + b)$.`],
      [r`Un nombre divisible par $2$ et par $3$ est toujours divisible par $6$.`, r`Sa décomposition en facteurs premiers contient un facteur $2$ et un facteur $3$, donc le produit $6$.`]
    ],
    faux: [
      [r`La somme de quatre entiers consécutifs est toujours un multiple de $4$.`, r`Contre-exemple : $1 + 2 + 3 + 4 = 10$.`],
      [r`Un nombre divisible par $3$ est toujours divisible par $9$.`, r`Contre-exemple : $6$.`],
      [r`Tous les nombres premiers sont impairs.`, r`Contre-exemple : $2$ est premier et pair.`],
      [r`Un nombre dont le chiffre des unités est $3$ est toujours divisible par $3$.`, r`Contre-exemple : $13$. Pour $3$, on regarde la somme des chiffres.`],
      [r`La somme de deux nombres premiers n'est jamais un nombre premier.`, r`Contre-exemple : $2 + 3 = 5$.`],
      [r`De deux entiers, le plus grand a toujours le plus de diviseurs.`, r`Contre-exemple : $12$ a six diviseurs, $13$ n'en a que deux.`]
    ]
  };
  const PREUVES_01 = [
    {
      titre: 'Ordonner une preuve : critère de divisibilité par 9', sujet: r`On veut démontrer que si la somme des chiffres d'un nombre de trois chiffres est un multiple de $9$, alors ce nombre est un multiple de $9$.`,
      etapes: [
        r`On note $a$, $b$ et $c$ les chiffres des centaines, des dizaines et des unités du nombre $N$.`,
        r`D'après la numération de position, $N = 100a + 10b + c$.`,
        r`On fait apparaître la somme des chiffres dans cette écriture : $N = 99a + 9b + (a + b + c)$.`,
        r`Or, par hypothèse, cette parenthèse est un multiple de $9$ : elle s'écrit $9k$, avec $k$ entier.`,
        r`En remplaçant, $N = 99a + 9b + 9k = 9(11a + b + k)$ : c'est un multiple de $9$.`
      ],
      retenir: r`$100 = 99 + 1$ et $10 = 9 + 1$ : c'est ce qui fait apparaître la somme des chiffres. La même preuve sert pour $3$.`
    },
    {
      titre: 'Ordonner une preuve : le carré d\'un nombre impair', sujet: r`On veut démontrer que le carré d'un nombre impair est impair.`,
      etapes: [
        r`Soit $n$ un nombre impair : il existe un entier $k$ tel que $n = 2k + 1$.`,
        r`On élève cette expression au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.`,
        r`On met $2$ en facteur dans les deux premiers termes du résultat : $n^2 = 2(2k^2 + 2k) + 1$.`,
        r`Le nombre $m = 2k^2 + 2k$, lu dans cette parenthèse, est un entier.`,
        r`Donc $n^2 = 2m + 1$ : le carré est impair.`
      ],
      retenir: r`Pour prouver qu'un nombre est impair, on l'écrit sous la forme $2m + 1$, avec $m$ entier.`
    },
    {
      titre: 'Ordonner une preuve : somme de cinq entiers consécutifs', sujet: r`On veut démontrer que la somme de cinq entiers consécutifs est un multiple de $5$.`,
      etapes: [
        r`On note $n$ l'entier du milieu.`,
        r`Les cinq entiers sont donc $n - 2$, $n - 1$, $n$, $n + 1$ et $n + 2$.`,
        r`On les additionne : $S = (n - 2) + (n - 1) + n + (n + 1) + (n + 2)$.`,
        r`Dans cette somme, les nombres $-2$, $-1$, $1$ et $2$ se compensent : il reste $S = 5n$.`,
        r`Comme $n$ est entier, $S$ est un multiple de $5$ : c'est cinq fois le nombre du milieu.`
      ],
      retenir: r`Choisir l'entier du milieu simplifie le calcul. Avec le plus petit entier $n$, on trouverait $5n + 10 = 5(n + 2)$.`
    }
  ];

  const resteEleve = () => {
    const b = rnd(4, 12), q = rnd(6, 16), re = rnd(1, b - 1), k = rnd(1, 2), a = b * q + re;
    return exo({
      title: 'Corriger une division euclidienne', skill: 'Contrôler le reste d\'une division euclidienne',
      statement: r`Un élève divise $${a}$ par $${b}$. Il écrit : $${a} = ${b} \times ${q - k} + ${re + k * b}$.

L'égalité est juste, mais ce n'est pas la division euclidienne.

**Quel est le reste de la division euclidienne de $${a}$ par $${b}$ ?**`,
      answer: String(re), placeholder: 'Un entier', hint1: r`Comparez $${re + k * b}$ et $${b}$ : peut-on encore former un paquet ?`, hint2: 'Le reste doit être strictement inférieur au diviseur.',
      solution: r`Le nombre $${re + k * b}$ est supérieur ou égal à $${b}$ : on peut encore retirer $${k === 1 ? `${b}$, une fois` : `${b}$, deux fois`}.

$${re + k * b} = ${b} \times ${k} + ${re}$, donc $${a} = ${b} \times ${q} + ${re}$, avec $${re} < ${b}$. Le reste est $${re}$ et le quotient $${q}$.`
    });
  };
  const paquets = () => {
    const [u, quoi, lot] = pick([[10, 'de $N$ crayons, vendus', 'boîtes'], [100, 'de $N$ enveloppes, vendues', 'paquets'], [100, 'de $N$ gommettes, vendues', 'planches'], [1000, 'de $N$ feuilles, vendues', 'cartons']]), n = u === 1000 ? rnd(12, 98) * 1000 + rnd(1, 9) * 100 : rnd(11, 99) * u + rnd(1, u - 1);
    return exo({
      title: 'Commander par paquets de 10, 100 ou 1 000', skill: 'Utiliser le nombre de dizaines, de centaines ou de milliers',
      statement: r`Une école a besoin ${quoi.replace('N', nb(n))} par ${lot} de $${nb(u)}$.

**Quel est le nombre minimal de ${lot} à commander ?**`,
      answer: String(Math.ceil(n / u)), placeholder: 'Un entier', hint1: r`Combien de fois $${nb(u)}$ y a-t-il, en tout, dans $${nb(n)}$ ?`, hint2: 'Lisez les chiffres situés à gauche du rang concerné, puis pensez à ce qui reste.',
      solution: r`Il y a $${Math.floor(n / u)}$ fois $${nb(u)}$ dans $${nb(n)}$, et il reste $${n % u}$. En effet, $${nb(n)} = ${Math.floor(n / u)} \times ${nb(u)} + ${n % u}$.

$${Math.floor(n / u)}$ ${lot} ne suffisent pas, à cause du reste : il faut commander $${Math.ceil(n / u)}$ ${lot}.`
    });
  };
  const arbre = (tier) => {
    const P = [2, 3, 5, 7], p = [pick(P), pick(P), pick(P), pick([2, 3, 5, 7, 11])], A = p[0] * p[1], B = p[2] * p[3], N = A * B;
    const cache = tier === 1 ? pick(['N', 'A', 'B']) : pick([2, 3]);
    const v = (k, x) => (cache === k ? '?' : tier > 1 && k === 'B' ? '…' : String(x)), f = p.map((x, i) => v(i, x)), n = v('N', N), a = v('A', A), b = v('B', B);
    const rond = (x, s) => `<circle cx="${x}" cy="134" r="15" fill="${C.v}" fill-opacity="0.15" stroke="${C.v}" stroke-width="1.8"/>` + tx(x, 139.5, s, s === '?' ? C.r : C.v, 'middle', 16);
    const fig = svg(300, 160, `Arbre de décomposition. En haut : ${n}. En dessous : ${a} et ${b}. Sous ${a} : ${f[0]} et ${f[1]}. Sous ${b} : ${f[2]} et ${f[3]}.`,
      ln(136, 30, 100, 60, C.m) + ln(164, 30, 200, 60, C.m) + ln(80, 84, 58, 120, C.m) + ln(98, 84, 116, 120, C.m) + ln(202, 84, 184, 120, C.m) + ln(220, 84, 242, 120, C.m)
      + tx(150, 26, n, n === '?' ? C.r : C.t, 'middle', 17) + tx(88, 78, a, a === '?' ? C.r : C.t, 'middle', 17) + tx(212, 78, b, b === '?' ? C.r : C.t, 'middle', 17) + rond(52, f[0]) + rond(122, f[1]) + rond(178, f[2]) + rond(248, f[3]));
    const val = cache === 'N' ? N : cache === 'A' ? A : cache === 'B' ? B : p[cache];
    return exo({
      title: 'Compléter un arbre de décomposition', skill: 'Lire une décomposition en facteurs premiers',
      statement: `Chaque nombre de l'arbre est le produit des deux nombres placés juste en dessous.${tier > 1 ? ' Un nombre a été effacé (…).' : ''}${fig}**Quel nombre se cache derrière le point d'interrogation ?**`,
      answer: String(val), placeholder: 'Un entier', hint1: tier === 1 ? 'Repérez les nombres reliés au point d\'interrogation.' : 'Retrouvez d\'abord le nombre effacé, à partir du nombre du haut.', hint2: tier === 1 ? 'Un nombre est le produit des deux nombres placés dessous.' : `Le nombre du haut, $${nb(N)}$, est le produit de $${A}$ par le nombre effacé.`,
      solution: cache === 'N' ? r`Le nombre du haut est le produit des deux nombres placés dessous : $${A} \times ${B} = ${nb(N)}$.` : typeof cache === 'string' ? r`Ce nombre est le produit des deux nombres premiers placés dessous : $${cache === 'A' ? `${p[0]} \\times ${p[1]} = ${A}` : `${p[2]} \\times ${p[3]} = ${B}`}$.

**Contrôle.** $${A} \times ${B} = ${nb(N)}$.` : r`Le nombre effacé vaut $${nb(N)} \div ${A} = ${B}$. Il est le produit des deux nombres placés dessous, dont l'un vaut $${p[5 - cache]}$ : l'autre est $${B} \div ${p[5 - cache]} = ${val}$.

**Contrôle.** $${p.join(' \\times ')} = ${nb(N)}$.`
    });
  };
  const multipleProche = () => {
    let d, n; do { d = pick([6, 7, 8, 9, 11, 12, 13, 15]); n = rnd(150, 990); } while (n % d === 0 || 2 * (n % d) === d);
    const bas = n - (n % d), haut = bas + d, res = n - bas < haut - n ? bas : haut;
    return exo({
      title: 'Le multiple le plus proche', skill: 'Encadrer un nombre par deux multiples consécutifs',
      statement: r`**Quel est le multiple de $${d}$ le plus proche de $${n}$ ?**`,
      answer: String(res), placeholder: 'Un entier', hint1: r`Encadrez $${n}$ par deux multiples de $${d}$ qui se suivent.`, hint2: r`Le reste de la division de $${n}$ par $${d}$ dit de combien on dépasse le multiple du dessous.`,
      solution: r`$${n} = ${d} \times ${bas / d} + ${n % d}$. Donc $${bas} < ${n} < ${haut}$, où $${bas}$ et $${haut}$ sont deux multiples de $${d}$ qui se suivent.

$${n}$ est à $${n - bas}$ de $${bas}$ et à $${haut - n}$ de $${haut}$ : le plus proche est $${res}$.`
    });
  };
  const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  const jusquOu = () => {
    let n; do { n = rnd(101, 899); } while (PREMIERS.some((p) => n % p === 0));
    const p = PREMIERS.filter((x) => x * x <= n).pop(), s = PREMIERS[PREMIERS.indexOf(p) + 1];
    return exo({
      title: 'Nombre premier : jusqu\'où essayer ?', skill: 'Organiser un test de primalité',
      statement: r`Pour savoir si $${n}$ est premier, on le divise par les nombres premiers, dans l'ordre : $2$, $3$, $5$, etc. Aucune division ne tombe juste.

**Quel est le dernier nombre premier qu'il faut essayer avant de pouvoir conclure que $${n}$ est premier ?**`,
      answer: String(p), placeholder: 'Un nombre premier', hint1: r`Si $${n}$ était un produit de deux facteurs, que pourrait-on dire du plus petit des deux ?`, hint2: r`On s'arrête dès que le carré du nombre premier essayé dépasse $${n}$.`,
      solution: r`Si $${n} = a \times b$ avec $a \leq b$, alors $a^2 \leq ${n}$. Il suffit donc d'essayer les nombres premiers dont le carré ne dépasse pas $${n}$.

$${p}^2 = ${p * p} \leq ${n}$, mais $${s}^2 = ${s * s} > ${n}$. Le dernier essai utile est $${p}$.`
    });
  };
  const contreExemple = () => {
    const [a, b] = pick([[4, 6], [6, 9], [6, 8], [4, 10], [6, 10], [8, 12], [9, 12], [10, 15], [6, 15], [9, 15], [10, 12], [12, 18], [8, 20], [14, 21], [12, 15], [8, 10]]), m = a * b / pgcd(a, b);
    return exo({
      title: 'Le plus petit contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
      statement: r`Un élève affirme : « Si un nombre est divisible par $${a}$ et par $${b}$, alors il est divisible par $${a} \times ${b} = ${a * b}$. » C'est faux.

**Quel est le plus petit entier strictement positif qui le prouve ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Un contre-exemple est divisible par $${a}$ et par $${b}$, mais pas par $${a * b}$.`, hint2: r`Cherchez le plus petit multiple commun non nul de $${a}$ et $${b}$.`,
      solution: r`Un contre-exemple doit être un multiple commun de $${a}$ et $${b}$. Le plus petit est $${m} = ${a} \times ${m / a} = ${b} \times ${m / b}$.

Il n'est pas divisible par $${a * b}$, puisqu'il est plus petit que $${a * b}$ et non nul : l'affirmation est fausse.

**À retenir.** On ne multiplie deux critères que pour des nombres premiers entre eux. Ici, $${a}$ et $${b}$ ont $${pgcd(a, b)}$ comme diviseur commun.`
    });
  };
  const bus = () => {
    let p, q, m; do { p = pick([6, 8, 9, 10, 12, 15, 16, 18, 20]); q = pick([10, 12, 14, 15, 18, 20, 24, 25]); m = p * q / pgcd(p, q); } while (p === q || m > 150 || m === Math.max(p, q));
    const h = rnd(6, 8), d = rnd(4, 6), n = Math.floor(60 * d / m) + 1;
    return exo({
      title: 'Compter les départs communs de deux bus', skill: 'Modéliser par des multiples communs',
      statement: r`Deux bus partent ensemble de la gare à $${h}$ h. Ensuite, le premier part toutes les $${p}$ minutes et le second toutes les $${q}$ minutes.

**Combien de fois partent-ils ensemble entre $${h}$ h et $${h + d}$ h, ces deux heures comprises ?**`,
      answer: String(n), placeholder: 'Un entier', hint1: 'Cherchez au bout de combien de minutes les deux bus partent de nouveau ensemble.', hint2: r`Décomposez $${p}$ et $${q}$ en facteurs premiers. N'oubliez pas le premier départ, celui de $${h}$ h.`,
      solution: r`Les bus repartent ensemble au bout d'un nombre de minutes multiple de $${p}$ et de $${q}$. Le plus petit multiple commun non nul est $${m}$.

De $${h}$ h à $${h + d}$ h, il s'écoule $${60 * d}$ minutes, et $${60 * d} = ${m} \times ${n - 1}${60 * d % m ? ` + ${60 * d % m}` : ''}$. Il y a donc $${n - 1}$ départ${n > 2 ? 's' : ''} commun${n > 2 ? 's' : ''} après celui de $${h}$ h, soit $${n}$ en tout.`
    });
  };
  const memeReste = () => {
    const d = rnd(12, 36), re = rnd(2, 9); let u, v; do { u = rnd(3, 11); v = rnd(3, 11); } while (u >= v || pgcd(u, v) > 1);
    return exo({
      title: 'Retrouver un diviseur à partir des restes', skill: 'Se ramener à un plus grand diviseur commun',
      statement: r`Une directrice partage $${d * u + re}$ cahiers et $${d * v + re}$ stylos entre plusieurs classes. Toutes les classes reçoivent le même nombre de cahiers et le même nombre de stylos. Il reste $${re}$ cahiers et $${re}$ stylos.

**Quel est le plus grand nombre de classes possible ?**`,
      answer: String(d), placeholder: 'Un entier', hint1: 'Combien de cahiers et combien de stylos ont été réellement distribués ?', hint2: 'Le nombre de classes divise les deux quantités distribuées : cherchez leur plus grand diviseur commun.',
      solution: r`On a distribué $${d * u + re} - ${re} = ${d * u}$ cahiers et $${d * v + re} - ${re} = ${d * v}$ stylos. Le nombre de classes divise ces deux nombres.

$${d * u} = ${d} \times ${u}$ et $${d * v} = ${d} \times ${v}$, et $${u}$ et $${v}$ n'ont pas d'autre diviseur commun que $1$. Le plus grand diviseur commun est $${d}$ : au plus $${d}$ classes.

**Contrôle.** Le reste $${re}$ est bien inférieur à $${d}$.`
    });
  };
  const retourne = () => {
    const a = rnd(4, 9), c = rnd(1, a - 1), D = 99 * (a - c);
    return exo({
      title: 'Retourner un nombre de trois chiffres', skill: 'Utiliser une écriture littérale en base dix',
      statement: r`On choisit un nombre de trois chiffres, dont le chiffre des centaines est $${a}$. On écrit ses chiffres dans l'ordre inverse, puis on soustrait ce nouveau nombre du premier. On trouve $${D}$.

**Quel était le chiffre des unités du nombre choisi ?**`,
      answer: String(c), placeholder: 'Un chiffre', hint1: r`Notez $a$, $b$ et $c$ les trois chiffres : le nombre choisi s'écrit $100a + 10b + c$.`, hint2: r`Écrivez aussi le nombre retourné, puis calculez la différence : le chiffre des dizaines disparaît.`,
      solution: r`Le nombre choisi est $100a + 10b + c$, le nombre retourné $100c + 10b + a$. Leur différence est $99a - 99c = 99(a - c)$ : c'est toujours un multiple de $99$.

$99(a - c) = ${D}$ donne $a - c = ${a - c}$. Comme $a = ${a}$, on a $c = ${a} - ${a - c} = ${c}$.

**Contrôle.** Avec $0$ pour chiffre des dizaines : $${a}0${c} - ${c}0${a} = ${D}$.`
    });
  };

  // ===================================================================== crpe-02 : décimaux, fractions
  const ELEVE_02 = [
    {
      consigne: 'On demande une somme de deux fractions, sans la simplifier.', tirer: () => [rnd(1, 4), rnd(2, 7), rnd(1, 4), rnd(2, 7)], valide: ([a, b, c, d]) => a < b && c < d && b !== d && pgcd(b, d) === 1 && pgcd(a, b) === 1 && pgcd(c, d) === 1,
      montre: ([a, b, c, d]) => r`${frac(a, b)} + ${frac(c, d)}`, affiche: ([n, d]) => frac(n, d), saisie: ([n, d]) => `${n}/${d}`, plus: { placeholder: 'Une fraction' }, note: 'Écrire la fraction comme l\'élève, par exemple 3/8.',
      juste: { f: ([a, b, c, d]) => [a * d + b * c, b * d], t: 'On réduit au même dénominateur : on ne peut additionner que des parts de même taille.' },
      regles: [
        { t: 'Il additionne les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a + c, b + d], o: r`Il traite la fraction comme deux entiers séparés. Un contre-exemple : $\frac{1}{2} + \frac{1}{2}$ donnerait $\frac{2}{4}$, soit une moitié.` },
        { t: 'Il multiplie les dénominateurs, mais additionne les numérateurs sans les transformer.', f: ([a, b, c, d]) => [a + c, b * d], o: 'Il a retenu qu\'il faut un dénominateur commun, mais pas que chaque fraction doit rester égale à elle-même. Des bandes de papier découpées montrent le nombre de parts.' },
        { t: 'Il multiplie les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a * c, b * d], o: 'Il applique à la somme la règle du produit. Le résultat est plus petit que chaque fraction : l\'ordre de grandeur doit l\'alerter.' },
        { t: 'Il additionne les numérateurs et garde le plus grand dénominateur.', f: ([a, b, c, d]) => [a + c, Math.max(b, d)], o: 'Il applique la règle des fractions de même dénominateur alors que les parts n\'ont pas la même taille.' }
      ], piste: 'Regardez séparément comment sont obtenus le numérateur et le dénominateur.'
    },
    {
      consigne: 'On demande le produit de deux nombres décimaux.', decimal: true, tirer: () => [rnd(2, 9) / 10, rnd(2, 9) / 10], valide: ([a, b]) => (a * b * 100) % 10 > 0.5 && a !== b,
      montre: ([a, b]) => r`${nb(a)} \times ${nb(b)}`, juste: { f: ([a, b]) => net(a * b), t: r`Des dixièmes multipliés par des dixièmes donnent des centièmes.` },
      regles: [
        { t: 'Il multiplie les chiffres et garde un seul chiffre après la virgule.', f: ([a, b]) => net(a * b * 10), o: r`Il transpose la règle de l'addition, où la virgule reste alignée. On peut revenir aux fractions : $\frac{1}{10} \times \frac{1}{10} = \frac{1}{100}$.` },
        { t: 'Il additionne les deux nombres.', f: ([a, b]) => net(a + b), o: 'Il confond les deux opérations, ou refuse un produit plus petit que ses facteurs. Un rectangle quadrillé donne du sens au produit.' },
        { t: 'Il multiplie les chiffres et ne remet pas la virgule.', f: ([a, b]) => net(a * b * 100), o: 'Il calcule sur les entiers sans revenir aux décimaux. Un ordre de grandeur montre que le résultat doit être inférieur à $1$.' },
        { t: 'Il multiplie les chiffres et place trois chiffres après la virgule.', f: ([a, b]) => net(a * b / 10), o: 'Il sait que le résultat est petit, mais compte mal les décimales. On contrôle avec les fractions décimales.' }
      ], piste: 'Comparez le nombre de chiffres après la virgule dans les facteurs et dans la réponse.'
    }
  ];
  const AFFIRM_02 = {
    titre: 'Décimaux et fractions : juger des affirmations', sujet: 'On rappelle qu\'un nombre décimal est un nombre qui peut s\'écrire avec un nombre fini de chiffres après la virgule.', indice2: r`Essayez avec $0{,}5$, $\frac{1}{2}$, $\frac{1}{3}$ et avec des nombres plus petits que $1$.`,
    vrais: [
      [r`Le produit de deux nombres décimaux est toujours un nombre décimal.`, r`$\frac{a}{10^n} \times \frac{b}{10^m} = \frac{ab}{10^{n+m}}$ : c'est encore une fraction décimale.`],
      [r`Entre deux nombres décimaux différents, il y a toujours un autre nombre décimal.`, r`Leur moyenne convient : la moitié d'un décimal est un décimal.`],
      [r`Une fraction de dénominateur $25$ (numérateur entier) est toujours un nombre décimal.`, r`$\frac{a}{25} = \frac{4a}{100}$.`],
      [r`Diviser un nombre par $\frac{1}{2}$ revient à le multiplier par $2$.`, r`Diviser par une fraction, c'est multiplier par son inverse.`],
      [r`Tout nombre entier est un nombre décimal.`, r`Il s'écrit avec zéro chiffre après la virgule : $7 = \frac{70}{10}$.`],
      [r`Multiplier le numérateur et le dénominateur par un même nombre non nul ne change pas une fraction.`, r`$\frac{ka}{kb} = \frac{a}{b}$ : il y a $k$ fois plus de parts, $k$ fois plus petites.`]
    ],
    faux: [
      [r`Multiplier un nombre positif par un autre donne toujours un résultat plus grand.`, r`Contre-exemple : $8 \times 0{,}5 = 4$.`],
      [r`Le quotient de deux nombres décimaux non nuls est toujours un nombre décimal.`, r`Contre-exemple : $1 \div 3$ n'est pas décimal.`],
      [r`De deux nombres décimaux, le plus grand est celui qui a le plus de chiffres après la virgule.`, r`Contre-exemple : $2{,}15 < 2{,}3$.`],
      [r`Le nombre décimal qui suit $3{,}4$ est $3{,}5$.`, r`$3{,}41$ est entre les deux : un décimal n'a pas de suivant.`],
      [r`Ajouter un même nombre au numérateur et au dénominateur ne change pas une fraction.`, r`Contre-exemple : $\frac{1}{2}$ devient $\frac{2}{3}$ quand on ajoute $1$.`],
      [r`$\frac{1}{3}$ est égal à $0{,}33$.`, r`$3 \times 0{,}33 = 0{,}99$, et non $1$ : c'est une valeur approchée.`]
    ]
  };
  const PREUVES_02 = [
    {
      titre: 'Ordonner une preuve : diviser par une fraction', sujet: r`On veut expliquer pourquoi diviser par $\frac{2}{3}$ revient à multiplier par $\frac{3}{2}$.`,
      etapes: [
        r`Soit $a$ un nombre. On note $q$ le quotient de $a$ par $\frac{2}{3}$.`,
        r`Par définition de ce quotient, $q \times \frac{2}{3} = a$.`,
        r`On multiplie par $\frac{3}{2}$ les deux membres de cette égalité : $q \times \frac{2}{3} \times \frac{3}{2} = a \times \frac{3}{2}$.`,
        r`Dans le membre de gauche obtenu, $\frac{2}{3} \times \frac{3}{2} = \frac{6}{6} = 1$ : il reste $q$.`,
        r`On conclut : $q = a \times \frac{3}{2}$.`
      ],
      retenir: r`Un quotient est défini par une multiplication : $q = a \div b$ veut dire $q \times b = a$.`
    },
    {
      titre: 'Ordonner une preuve : un tiers n\'est pas décimal (Voie bac+5)', sujet: r`On veut démontrer que $\frac{1}{3}$ n'est pas un nombre décimal.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $\frac{1}{3}$ est un nombre décimal.`,
        r`Il existe alors deux entiers naturels $a$ et $n$ tels que $\frac{1}{3} = \frac{a}{10^n}$.`,
        r`On fait le produit en croix : $10^n = 3a$.`,
        r`Cette égalité dit que $10^n$ est un multiple de $3$. Or la somme de ses chiffres est $1$ : il n'est pas divisible par $3$.`,
        r`On obtient une contradiction : l'hypothèse de départ est fausse, donc $\frac{1}{3}$ n'est pas décimal.`
      ],
      retenir: r`Aucune puissance de $10$ n'est divisible par $3$ : ses seuls facteurs premiers sont $2$ et $5$.`
    },
    {
      titre: 'Ordonner une preuve : un nombre entre deux autres', sujet: r`Soit $a$ et $b$ deux nombres tels que $a < b$. On veut démontrer que leur moyenne est strictement comprise entre $a$ et $b$.`,
      etapes: [
        r`On part de l'hypothèse $a < b$ et on ajoute $a$ aux deux membres : $2a < a + b$.`,
        r`On reprend la même hypothèse, en ajoutant cette fois $b$ : $a + b < 2b$.`,
        r`On réunit ces deux inégalités : $2a < a + b < 2b$.`,
        r`On divise les trois membres par $2$, qui est positif : $a < \frac{a + b}{2} < b$.`
      ],
      retenir: r`Entre deux nombres différents, il y en a toujours un autre. En recommençant, on en trouve autant qu'on veut.`
    }
  ];

  const combienDe = () => {
    const [u, d] = pick([['dixièmes', 1], ['centièmes', 2], ['millièmes', 3]]), k = rnd(1, d), n = rnd(11, 999), x = net(n / 10 ** k);
    return exo({
      title: 'Combien de dixièmes, de centièmes, de millièmes ?', skill: 'Changer d\'unité de numération',
      statement: r`**Combien y a-t-il de ${u}, en tout, dans $${nb(x)}$ ?**`, answer: String(Math.round(x * 10 ** d)), placeholder: 'Un entier',
      hint1: r`Combien y a-t-il de ${u} dans une unité ?`, hint2: r`Écrivez $${nb(x)}$ sous la forme d'une fraction de dénominateur $${nb(10 ** d)}$.`,
      solution: r`Dans une unité, il y a $${nb(10 ** d)}$ ${u}. Dans $${nb(x)}$, il y en a donc $${nb(x)} \times ${nb(10 ** d)} = ${nb(x * 10 ** d)}$.

Autrement dit, $${nb(x)} = ${frac(nb(x * 10 ** d), nb(10 ** d))}$. Attention : le **chiffre** des ${u} ne répond pas à la question « combien en tout ».`
    });
  };
  const assembler = () => {
    const t = [[rnd(1, 30), 1], [rnd(1, 9), 10], [rnd(1, 9), 100], [rnd(1, 9), 1000]], oubli = rnd(1, 3), l = G.shuffle(t.filter((x, i) => i !== oubli)), s = net(l.reduce((a, [n, d]) => a + n / d, 0));
    return exo({
      title: 'Assembler un nombre décimal', skill: 'Passer des fractions décimales à l\'écriture à virgule',
      statement: r`**Écrire sous forme décimale :** $${l.map(([n, d]) => (d === 1 ? n : frac(n, nb(d)))).join(' + ')}$.`, answer: rep(s), placeholder: 'Un nombre décimal',
      hint1: 'Placez chaque nombre dans un tableau : unités, dixièmes, centièmes, millièmes.', hint2: 'Un rang absent se note avec un zéro.',
      solution: r`${l.filter(([, d]) => d > 1).map(([n, d]) => r`$${frac(n, nb(d))} = ${nb(n / d)}$`).join(' ; ')}.

La somme est $${nb(s)}$. Le rang des ${['', 'dixièmes', 'centièmes', 'millièmes'][oubli]} n'apparaît pas dans la somme${oubli < 3 ? ' : on y écrit un zéro' : ', et il n\'est pas utile d\'écrire un zéro à la fin'}.`
    });
  };
  const partsInegales = (tier) => {
    // Carré coupé en deux, puis la partie de droite en deux, etc. : rectangles [x, y, largeur, hauteur] dans un carré de côté 1
    const P = [[0, 0, 0.5, 1], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.25, 0.5]].concat(tier > 1 ? [[0.75, 0.5, 0.25, 0.25], [0.75, 0.75, 0.25, 0.25]] : [[0.75, 0.5, 0.25, 0.5]]);
    let ch; do { ch = P.map((_, i) => i).filter(() => rnd(0, 1)); } while ((ch.length !== tier && ch.length !== 2) || ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) === ch.length / P.length);
    const s = ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) * 16, rot = rnd(0, 3), T = 170, m = 10;
    const tourne = ([x, y, w, h]) => { let q = [x, y, w, h]; for (let i = 0; i < rot; i++) q = [1 - q[1] - q[3], q[0], q[3], q[2]]; return q; };
    const fig = svg(T + 2 * m, T + 2 * m, `Carré partagé en ${P.length} parts qui n’ont pas toutes la même taille ; ${ch.length} ${ch.length > 1 ? 'parts sont coloriées' : 'part est coloriée'}. Chaque ligne de partage coupe un morceau en deux parties égales.`,
      P.map((p, i) => { const [x, y, w, h] = tourne(p), c = ch.includes(i); return `<rect x="${f1(m + x * T)}" y="${f1(m + y * T)}" width="${f1(w * T)}" height="${f1(h * T)}" fill="${c ? C.b : 'none'}" fill-opacity="${c ? 0.35 : 0}" stroke="${C.t}" stroke-width="1.8"/>`; }).join(''));
    const fr = (i) => fracTex(P[i][2] * P[i][3] * 16, 16);
    return exo({
      title: 'Fraction d\'une figure aux parts inégales', skill: 'Donner du sens à une fraction comme partage d\'une aire',
      statement: `Le carré a été coupé en deux, puis l'un des morceaux en deux, et ainsi de suite. Les parts n'ont donc pas toutes la même taille.${fig}**Quelle fraction du carré est coloriée ?** *(fraction irréductible)*`,
      answer: fracRep(s, 16), placeholder: 'Ex. : 5/8', hint1: 'Compter les parts coloriées ne suffit pas : elles n\'ont pas toutes la même aire.', hint2: 'Combien de fois la plus petite part tient-elle dans le carré entier ?',
      solution: r`${ch.length > 1 ? 'Les parts coloriées représentent' : 'La part coloriée représente'} ${ch.map((i) => `$${fr(i)}$`).join(' et ')} du carré.${ch.length > 1 ? `\n\nEn réduisant au même dénominateur : $${ch.map(fr).join(' + ')} = ${fracTex(s, 16)}$.` : ''}

**Attention.** Répondre $${frac(ch.length, P.length)}$ serait une erreur : on ne peut compter les parts que si elles sont égales.`
    });
  };
  const proceduresCalcul = () => {
    const n = 4 * rnd(3, 24), J = {
      '2{,}5': [2.5, [[r`${n} \times 2 + ${n} \div 2`, 'Deux fois le nombre, plus sa moitié.'], [r`${n} \times 10 \div 4`, r`$2{,}5$ est le quart de $10$.`], [r`${n} \times 5 \div 2`, r`$2{,}5$ est la moitié de $5$.`]], [[r`${n} \times 2 + 5`, r`$0{,}5$ fois le nombre n'est pas $5$.`], [r`${n} \times 25 \div 100`, r`$25 \div 100 = 0{,}25$ : on a multiplié par un nombre dix fois trop petit.`], [r`${n} \times 2 + ${n} \times 5`, r`On a multiplié par $7$ : le chiffre $5$ désigne $5$ dixièmes.`]]],
      '0{,}75': [0.75, [[r`${n} - ${n} \div 4`, 'Le tout moins un quart : il reste trois quarts.'], [r`${n} \div 4 \times 3`, r`$0{,}75 = \frac{3}{4}$.`], [r`${n} \div 2 + ${n} \div 4`, 'Une moitié plus un quart font trois quarts.']], [[r`${n} \div 4`, r`C'est seulement un quart : on a multiplié par $0{,}25$.`], [r`${n} - 0{,}25`, r`On doit retirer un quart du nombre, et non $0{,}25$.`], [r`${n} \div 3 \times 4`, r`On a multiplié par $\frac{4}{3}$, le résultat dépasse $${n}$.`]]],
      '0{,}25': [0.25, [[r`${n} \div 4`, r`$0{,}25 = \frac{1}{4}$.`], [r`${n} \div 2 \div 2`, 'La moitié de la moitié est un quart.'], [r`${n} \times 25 \div 100`, r`$0{,}25 = \frac{25}{100}$.`]], [[r`${n} \div 25`, r`Diviser par $25$, c'est multiplier par $0{,}04$.`], [r`${n} \times 4`, r`Multiplier par $0{,}25$ revient à diviser par $4$, pas à multiplier.`], [r`${n} \div 2 - 2`, 'On doit prendre la moitié de la moitié, et non retirer 2.']]],
      '1{,}5': [1.5, [[r`${n} + ${n} \div 2`, 'Le nombre, plus sa moitié.'], [r`${n} \times 3 \div 2`, r`$1{,}5 = \frac{3}{2}$.`], [r`${n} \times 2 - ${n} \div 2`, 'Deux fois le nombre, moins sa moitié.']], [[r`${n} + 0{,}5`, r`On doit ajouter la moitié du nombre, et non $0{,}5$.`], [r`${n} \times 15`, r`$15$ est dix fois trop grand.`], [r`${n} + 5`, r`Le chiffre $5$ désigne $5$ dixièmes du nombre, et non $5$ unités.`]]]
    }, k = pick(Object.keys(J)), [f, ju, fa] = J[k], v = net(n * f), ev = (t) => `$${t}$`, p = ([t, x]) => [ev(t), x];
    return procedures({
      titre: 'Multiplier par un décimal : comparer des procédures', sujet: r`Des élèves doivent calculer mentalement $${n} \times ${k}$. Chacun propose un calcul.`,
      justes: ju.map(p), fausses: fa.map(p), indice: r`Écrivez $${k}$ comme une fraction simple, ou comme une somme.`, indice2: r`Le résultat attendu est $${nb(v)}$ : calculez chaque proposition.`
    });
  };
  const rendreDecimal = () => {
    const m = pick([3, 7, 9, 11, 13, 21]), D = m * pick([2, 4, 5, 8, 10, 20, 25, 40]);
    return exo({
      title: 'Rendre un quotient décimal', skill: 'Utiliser le critère des facteurs 2 et 5',
      statement: r`**Quel est le plus petit entier $n$ strictement positif tel que $${r`\dfrac{n}{${D}}`}$ soit un nombre décimal ?**`, answer: String(m), placeholder: 'Un entier',
      hint1: r`Décomposez $${D}$ en facteurs premiers.`, hint2: r`Une fraction irréductible est un nombre décimal si son dénominateur n'a pas d'autre facteur premier que $2$ et $5$.`,
      solution: r`$${D} = ${m} \times ${D / m}$, et $${D / m}$ n'a pour facteurs premiers que $2$ ou $5$. En revanche, $${m}$ ne contient ni facteur $2$ ni facteur $5$.

Pour que la fraction simplifiée ait un dénominateur formé seulement de facteurs $2$ et $5$, il faut simplifier par $${m}$ : $n$ doit être un multiple de $${m}$. Le plus petit est $${m}$.

**Contrôle.** $${frac(m, D)} = ${frac(1, D / m)} = ${nb(m / D)}$.`
    });
  };
  const partGlobale = () => {
    const lire = () => { const d = pick([3, 4, 5, 6, 8]), k = rnd(1, d - 1); return [k / pgcd(k, d), d / pgcd(k, d)]; };
    let a, b, n1, n2; do { a = lire(); b = lire(); n1 = a[1] * rnd(3, 10); n2 = b[1] * rnd(3, 10); } while (n1 === n2 || n1 < 16 || n2 < 16 || n1 > 32 || n2 > 32 || (a[0] === b[0] && a[1] === b[1]));
    const s1 = n1 / a[1] * a[0], s2 = n2 / b[1] * b[0];
    return exo({
      title: 'Part globale de deux groupes', skill: 'Combiner des fractions de quantités différentes',
      statement: r`Dans une école, $${frac(...a)}$ des $${n1}$ élèves de CM1 et $${frac(...b)}$ des $${n2}$ élèves de CM2 mangent à la cantine.

**Quelle fraction de l'ensemble de ces élèves mange à la cantine ?** *(fraction irréductible)*`,
      answer: fracRep(s1 + s2, n1 + n2), placeholder: 'Ex. : 5/8', hint1: 'Les deux classes n\'ont pas le même effectif : revenez au nombre d\'élèves.', hint2: 'Calculez le nombre d\'élèves qui mangent à la cantine dans chaque classe, puis divisez le total par l\'effectif total.',
      solution: r`CM1 : $${frac(...a)} \times ${n1} = ${s1}$ élèves. CM2 : $${frac(...b)} \times ${n2} = ${s2}$ élèves.

En tout, $${s1 + s2}$ élèves sur $${n1 + n2}$, soit $${frac(s1 + s2, n1 + n2)}${pgcd(s1 + s2, n1 + n2) > 1 ? ` = ${fracTex(s1 + s2, n1 + n2)}` : ''}$.

**Attention.** On n'additionne pas les deux fractions, et on ne prend pas leur moyenne : elles ne portent pas sur le même nombre d'élèves.`
    });
  };
  const aDeux = () => {
    let a, b; do { a = rnd(3, 40); b = rnd(4, 60); } while (a >= b || a * b % (a + b));
    const [u, v, w] = pick([['Un premier robinet remplit un bassin en', 'minutes, un second robinet le remplit en', 'On ouvre les deux robinets ensemble. **En combien de minutes le bassin est-il rempli ?**'], ['Une photocopieuse imprime les livrets d\'une école en', 'minutes, une autre les imprime en', 'On utilise les deux machines ensemble. **En combien de minutes les livrets sont-ils imprimés ?**']]), t = a * b / (a + b);
    return exo({
      title: 'Travailler à deux : fraction par minute', skill: 'Raisonner sur la fraction faite en une minute',
      statement: r`${u} $${a}$ ${v} $${b}$ minutes. Leur rythme est régulier.

${w}`, answer: rep(t), placeholder: 'Un entier (minutes)',
      hint1: 'Quelle fraction du travail est faite en une minute par chacun des deux ?', hint2: 'Additionnez les deux fractions, puis cherchez combien de minutes donnent le travail entier.',
      solution: r`En une minute, l'un fait $${frac(1, a)}$ du travail, l'autre $${frac(1, b)}$. Ensemble, cela fait $${frac(1, a)} + ${frac(1, b)} = ${frac(a + b, nb(a * b))} = ${fracTex(a + b, a * b)}$.

Il faut donc $${t}$ minutes.

**Contrôle.** C'est moins que $${a}$ minutes, le temps du plus rapide seul : c'est cohérent.`
    });
  };
  const ajouterPareil = () => {
    let p, q, k, n; do { p = rnd(1, 8); q = rnd(2, 9); k = rnd(2, 8); n = rnd(2, 12); } while (p >= q || pgcd(p, q) > 1 || p * k - n < 1);
    const a = p * k - n, b = q * k - n;
    return exo({
      title: 'Ajouter un même nombre en haut et en bas', skill: 'Mettre en équation un problème de fractions',
      statement: r`On ajoute un même entier $n$ au numérateur et au dénominateur de $${frac(a, b)}$. On obtient une fraction égale à $${frac(p, q)}$.

**Quelle est la valeur de $n$ ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écrivez la nouvelle fraction avec $n$, puis l'égalité des produits en croix.`, hint2: r`Autre idée : l'écart entre le dénominateur et le numérateur ne change pas. Il vaut $${b - a}$.`,
      solution: r`L'écart entre le dénominateur et le numérateur reste égal à $${b - a}$. Dans $${frac(p, q)}$, il vaut $${q - p}$ : la nouvelle fraction est donc $${frac(p * k, q * k)}$, obtenue en multipliant par $${k}$.

$${a} + n = ${p * k}$, donc $n = ${n}$. **Contrôle.** $${b} + ${n} = ${q * k}$.

Par une équation : $${q}(${a} + n) = ${p}(${b} + n)$ donne aussi $n = ${n}$.`
    });
  };

  // ===================================================================== crpe-03 : relatifs, puissances, racines
  const ELEVE_03 = [
    {
      consigne: 'On demande de calculer une puissance.', tirer: () => [rnd(2, 6), rnd(2, 5)], valide: ([a, n]) => a !== n && a ** (n + 1) < 20000, montre: ([a, n]) => `${a}^{${n}}`,
      juste: { f: ([a, n]) => a ** n, t: 'L\'exposant donne le nombre de facteurs égaux.' },
      regles: [
        { t: 'Il multiplie la base par l\'exposant.', f: ([a, n]) => a * n, o: 'Il prend l\'exposant pour un facteur. On lui fait écrire tous les facteurs avant de calculer.' },
        { t: 'Il échange la base et l\'exposant.', f: ([a, n]) => n ** a, o: 'Il sait que c\'est un produit répété, mais ne sait plus quel nombre se répète. On lui fait dire : « exposant 4 : quatre facteurs ».' },
        { t: 'Il additionne la base et l\'exposant.', f: ([a, n]) => a + n, o: 'L\'écriture n\'a pas encore de sens pour lui. On peut partir de pliages : la feuille double d\'épaisseur à chaque pli.' },
        { t: 'Il écrit un facteur de trop.', f: ([a, n]) => a ** (n + 1), o: 'Il compte les signes de multiplication au lieu des facteurs. On lui fait compter les facteurs écrits.' }
      ], piste: r`Pour chaque réponse, essayez $a \times n$, $a + n$ et des produits de facteurs égaux.`
    },
    {
      consigne: 'On demande de calculer une expression, à la main.', tirer: () => [rnd(2, 9), rnd(2, 9), rnd(2, 9)], montre: ([a, b, c]) => r`${a} + ${b} \times ${c}`,
      juste: { f: ([a, b, c]) => a + b * c, t: 'La multiplication est prioritaire sur l\'addition.' },
      regles: [
        { t: 'Il calcule de gauche à droite, sans tenir compte des priorités.', f: ([a, b, c]) => (a + b) * c, o: 'Il lit le calcul comme une phrase. Un problème concret aide : « 3 € de sac et 4 livres à 5 € ».' },
        { t: 'Il remplace la multiplication par une addition.', f: ([a, b, c]) => a + b + c, o: 'Il ne lit qu\'un signe, ou les confond. On lui fait nommer chaque opération avant de calculer.' },
        { t: 'Il remplace l\'addition par une multiplication.', f: ([a, b, c]) => a * b * c, o: 'Il applique partout la dernière opération lue. On lui fait entourer chaque signe.' },
        { t: 'Il multiplie les deux premiers nombres, puis ajoute le troisième.', f: ([a, b, c]) => a * b + c, o: 'Il a retenu qu\'il faut multiplier d\'abord, mais déplace le signe. On lui fait placer des parenthèses autour du produit.' }
      ], piste: 'Essayez de placer des parenthèses à différents endroits.'
    },
    {
      consigne: 'On demande d\'enchaîner deux opérations sur des nombres relatifs.', tirer: () => [rnd(2, 12), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b]) => `-${a} - ${b}`,
      juste: { f: ([a, b]) => -a - b, t: r`On part d'un nombre négatif et on recule encore : le résultat est plus loin de zéro.` },
      regles: [
        { t: 'Il pense que « moins et moins font plus » : il additionne et répond un nombre positif.', f: ([a, b]) => a + b, o: 'Il applique à une somme la règle des signes du produit. La droite graduée ou un thermomètre le détrompent.' },
        { t: 'Il ignore le premier signe moins.', f: ([a, b]) => a - b, o: 'Il lit le premier « moins » comme un tiret. On lui fait dire : « il fait moins 3 degrés, puis on perd 4 degrés ».' },
        { t: 'Il remplace la soustraction par une addition.', f: ([a, b]) => -a + b, o: 'Il se trompe de sens sur la droite. On lui fait dire dans quel sens on se déplace.' },
        { t: 'Il multiplie les deux nombres et répond un nombre négatif.', f: ([a, b]) => -a * b, o: 'Il lit le signe entre les deux nombres comme une multiplication de relatifs. On lui fait raconter la situation.' }
      ], piste: 'Regardez séparément le signe de la réponse et le nombre obtenu.'
    }
  ];
  const AFFIRM_03 = {
    titre: 'Relatifs, puissances et racines : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques, sauf indication contraire.', indice2: r`Essayez avec $0{,}5$, avec un nombre négatif, puis avec $9$ et $16$ pour les racines.`,
    vrais: [
      [r`Un nombre et son opposé ont toujours le même carré.`, r`$(-a)^2 = (-a) \times (-a) = a^2$.`],
      [r`$10^{-3}$ est un nombre positif.`, r`$10^{-3} = \frac{1}{1\,000} = 0{,}001$.`],
      [r`$2^5 \times 2^3 = 2^8$.`, r`Cinq facteurs $2$, puis trois autres : huit facteurs en tout.`],
      [r`Si $a$ et $b$ sont positifs, alors $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.`, r`Le carré du membre de droite est $a \times b$, et ce membre est positif ou nul.`],
      [r`Soustraire un nombre revient à ajouter son opposé.`, r`$a - b = a + (-b)$ : c'est la règle de la soustraction des relatifs.`],
      [r`Le quotient de deux nombres négatifs est positif.`, r`La règle des signes du quotient est la même que celle du produit.`]
    ],
    faux: [
      [r`Si $a$ et $b$ sont positifs, alors $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$.`, r`Contre-exemple : $\sqrt{9 + 16} = 5$, mais $\sqrt{9} + \sqrt{16} = 7$.`],
      [r`Le carré d'un nombre est toujours plus grand que ce nombre.`, r`Contre-exemple : $0{,}5^2 = 0{,}25$.`],
      [r`La somme de deux nombres négatifs est positive.`, r`Contre-exemple : $-3 + (-4) = -7$. La règle des signes concerne le produit.`],
      [r`$-5^2 = 25$.`, r`La puissance est prioritaire : $-5^2 = -(5 \times 5) = -25$.`],
      [r`$2^3 + 2^4 = 2^7$.`, r`$8 + 16 = 24$, alors que $2^7 = 128$. La règle des exposants concerne le produit.`],
      [r`Si $a^2 = b^2$, alors $a = b$.`, r`Contre-exemple : $3^2 = (-3)^2$.`]
    ]
  };
  const PREUVES_03 = [
    {
      titre: 'Ordonner une preuve : la racine carrée de 2 (Voie bac+5)', sujet: r`On veut démontrer que $\sqrt{2}$ n'est pas un nombre rationnel. On admet que si le carré d'un entier est pair, alors cet entier est pair.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $\sqrt{2}$ s'écrit comme une fraction irréductible $\frac{p}{q}$.`,
        r`On élève cette égalité au carré, puis on multiplie par $q^2$ : $p^2 = 2q^2$.`,
        r`On lit que $p^2$ est pair, donc $p$ est pair : $p = 2k$, avec $k$ entier.`,
        r`On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.`,
        r`À son tour, $q^2$ est pair, donc $q$ est pair.`,
        r`Les deux termes de la fraction sont pairs : elle n'était pas irréductible. C'est absurde.`
      ],
      retenir: r`La contradiction porte sur le mot « irréductible » : il ne faut pas l'oublier dans l'hypothèse de départ.`
    },
    {
      titre: 'Ordonner une preuve : « moins par moins »', sujet: r`On veut expliquer pourquoi $(-1) \times (-1) = 1$, à partir de la distributivité.`,
      etapes: [
        r`On part d'une somme nulle : $1 + (-1) = 0$.`,
        r`On multiplie par $-1$ les deux membres de cette égalité : $(-1) \times (1 + (-1)) = 0$.`,
        r`On développe le membre de gauche : $(-1) \times 1 + (-1) \times (-1) = 0$.`,
        r`Le premier de ces deux produits vaut $-1$, donc $-1 + (-1) \times (-1) = 0$.`,
        r`Le nombre à ajouter à $-1$ pour obtenir $0$ est $1$ : donc $(-1) \times (-1) = 1$.`
      ],
      retenir: r`La règle des signes n'est pas un caprice : c'est la seule qui respecte la distributivité.`
    },
    {
      titre: 'Ordonner une preuve : racine carrée d\'un produit', sujet: r`Soit $a$ et $b$ deux nombres positifs. On veut démontrer que $\sqrt{ab} = \sqrt{a} \times \sqrt{b}$.`,
      etapes: [
        r`On pose $p = \sqrt{a} \times \sqrt{b}$.`,
        r`On calcule le carré de ce nombre : $p^2 = (\sqrt{a})^2 \times (\sqrt{b})^2 = ab$.`,
        r`De plus, $p$ est positif ou nul, comme produit de deux nombres positifs ou nuls.`,
        r`Ainsi, $p$ est positif ou nul et son carré est $ab$ : c'est la définition de $\sqrt{ab}$.`
      ],
      indice: r`La première étape donne un nom au nombre étudié. Le carré se calcule avant de parler du signe : le mot « De plus » s'enchaîne sur ce calcul.`,
      retenir: r`Pour prouver qu'un nombre est $\sqrt{ab}$, il faut vérifier deux choses : son carré et son signe.`
    }
  ];

  const valAbs = () => {
    const a = rnd(2, 15), b = rnd(2, 15, [a]), [e, v, t] = pick([
      [r`\lvert -${a} \rvert + \lvert ${b} \rvert`, a + b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert ${b} \rvert = ${b}$ : la somme est $${a} + ${b}$.`],
      [r`\lvert -${a} \rvert - \lvert -${b} \rvert`, a - b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert -${b} \rvert = ${b}$ : la différence est $${a} - ${b}$.`],
      [r`\lvert ${a} - ${a + b} \rvert`, b, r`On calcule d'abord à l'intérieur : $${a} - ${a + b} = -${b}$, et la distance de $-${b}$ à zéro est $${b}$.`],
      [r`\lvert -${a} + ${b} \rvert`, Math.abs(b - a), r`On calcule d'abord à l'intérieur : $-${a} + ${b} = ${b - a}$, dont la distance à zéro est $${Math.abs(b - a)}$.`]
    ]);
    return exo({
      title: 'Calculer avec des valeurs absolues', skill: 'Interpréter la valeur absolue comme une distance à zéro',
      statement: r`**Calculer** $A = ${e}$.`, answer: String(v), placeholder: 'Un entier',
      hint1: 'La valeur absolue d\'un nombre est sa distance à zéro.', hint2: r`Par exemple, $\lvert -5 \rvert = 5$ et $\lvert 5 \rvert = 5$. Ce qui est entre les barres se calcule en premier.`,
      solution: r`${t}

Donc $A = ${v}$.`
    });
  };
  const ordreGrandeur = (tier) => {
    const un = (dec) => { let n; do { n = rnd(11, 899); } while (n % (n < 100 ? 10 : 100) === 0 || /^.[45]/.test(String(n)) || (/^9/.test(String(n)))); return dec ? net(n / pick([10, 100, 1000])) : n; };
    const arr = (x) => { const e = Math.floor(Math.log10(x) + 1e-9), p = 10 ** e; return net(Math.round(x / p) * p); };
    let a, b; do { a = un(false); b = un(tier > 1); } while (a === b || a < 20 && b < 20 || (tier > 1 && Number.isInteger(b)));
    const A = arr(a), B = arr(b);
    return exo({
      title: 'Ordre de grandeur d\'un produit', skill: 'Contrôler un calcul par un ordre de grandeur',
      statement: r`Pour contrôler $${nb(a)} \times ${nb(b)}$, on arrondit chaque facteur en ne gardant qu'un seul chiffre non nul. Par exemple, $387$ est remplacé par $400$${tier > 1 ? r` et $0{,}062$ par $0{,}06$` : ''}.

**Quel ordre de grandeur obtient-on pour le produit ?**`, answer: rep(A * B), placeholder: 'Un nombre',
      hint1: r`Par quel nombre remplace-t-on $${nb(a)}$ ? Et $${nb(b)}$ ?`, hint2: r`$${nb(a)}$ est proche de $${nb(A)}$.`,
      solution: r`$${nb(a)} \approx ${nb(A)}$ et $${nb(b)} \approx ${nb(B)}$. Donc le produit est proche de $${nb(A)} \times ${nb(B)} = ${nb(A * B)}$.

**Contrôle.** Le produit exact est $${nb(a * b)}$ : le même ordre de grandeur.`
    });
  };
  const pyramide = (tier) => {
    let x, y, z; do { [x, y, z] = [rnd(-9, 9, [0]), rnd(-9, 9, [0]), rnd(-9, 9, [0])]; } while (x + y === 0 || y + z === 0);
    const g = x + y, d = y + z, h = g + d;
    const vu = tier === 1 ? ['?', '', '', x, y, z] : tier === 2 ? [h, g, '', '', '?', z] : [h, '', '', x, '?', z], res = tier === 1 ? h : y, W = 74, H = 34;
    const s = (v) => (v === '' ? 'vide' : String(v)), bloc = (cx, y0, v) => `<rect x="${cx - W / 2}" y="${y0}" width="${W}" height="${H}" fill="${v === '?' ? C.r : C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="1.6"/>` + (v === '' ? '' : tx(cx, y0 + 22.5, String(v).replace('-', '−'), v === '?' ? C.r : C.t, 'middle', 16));
    const fig = svg(240, 116, `Pyramide de trois étages. En haut : ${s(vu[0])}. Au milieu : ${s(vu[1])} et ${s(vu[2])}. En bas : ${s(vu[3])}, ${s(vu[4])} et ${s(vu[5])}.`, bloc(120, 6, vu[0]) + bloc(83, 40, vu[1]) + bloc(157, 40, vu[2]) + bloc(46, 74, vu[3]) + bloc(120, 74, vu[4]) + bloc(194, 74, vu[5]));
    return exo({
      title: 'Pyramide de nombres relatifs', skill: tier === 3 ? 'Mettre en équation une situation' : 'Additionner et soustraire des relatifs',
      statement: `Chaque case contient la **somme** des deux cases sur lesquelles elle repose.${fig}**Quel nombre se cache derrière le point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier relatif',
      hint1: tier === 1 ? 'Complétez d\'abord les deux cases du milieu.' : tier === 2 ? 'Quelle case du milieu peut-on trouver par une soustraction ?' : r`Notez $y$ le nombre cherché et écrivez les cases du milieu avec $y$.`,
      hint2: tier === 1 ? 'Case de gauche : somme des deux premières cases du bas.' : tier === 2 ? 'La case du haut moins la case de gauche donne la case de droite.' : r`Le nombre cherché est utilisé deux fois : le nombre du haut est $${par(x)} + 2y ${pm(z)}$.`,
      solution: tier === 1 ? r`Cases du milieu : $${x} + ${par(y)} = ${g}$ et $${y} + ${par(z)} = ${d}$. En haut : $${g} + ${par(d)} = ${h}$.`
        : tier === 2 ? r`Case du milieu, à droite : $${h} - ${par(g)} = ${d}$. Elle est la somme du nombre cherché et de $${z}$ : il vaut $${d} - ${par(z)} = ${y}$.`
          : r`Avec $y$ pour le nombre cherché, les cases du milieu contiennent $${x} + y$ et $y ${pm(z)}$. En haut, on lit $${h} = ${x} + 2y ${pm(z)}$.

Donc $2y = ${h} - ${par(x)} - ${par(z)} = ${2 * y}$ et $y = ${y}$.

**Contrôle.** Au milieu : $${g}$ et $${d}$, dont la somme est $${h}$.`
    });
  };
  const virgule = () => {
    let a, b; do { a = rnd(12, 98); b = rnd(12, 98); } while (a % 10 === 0 || b % 10 === 0 || a * b % 10 === 0); const i = rnd(0, 2), j = rnd(1, 3), x = net(a / 10 ** i), y = net(b / 10 ** j), p = net(a * b / 10 ** (i + j));
    return exo({
      title: 'Placer la virgule sans poser l\'opération', skill: 'Relier un produit de décimaux à un produit d\'entiers',
      statement: r`On sait que $${a} \times ${b} = ${nb(a * b)}$.

**Sans poser d'opération, combien vaut $${nb(x)} \times ${nb(y)}$ ?**`, answer: rep(p), placeholder: 'Un nombre décimal',
      hint1: r`Par quelle puissance de $10$ a-t-on divisé chaque facteur ?`, hint2: 'Contrôlez avec un ordre de grandeur : le résultat est-il plus grand ou plus petit que 1 ?',
      solution: r`${i ? r`$${nb(x)} = ${a} \div ${nb(10 ** i)}$ et ` : ''}$${nb(y)} = ${b} \div ${nb(10 ** j)}$. Le produit est donc divisé par $${nb(10 ** (i + j))}$ : $${nb(a * b)} \div ${nb(10 ** (i + j))} = ${nb(p)}$.

**Contrôle.** $${nb(x)} \times ${nb(y)}$ est proche de $${nb(+x.toPrecision(1))} \times ${nb(+y.toPrecision(1))} = ${nb(+x.toPrecision(1) * +y.toPrecision(1))}$.`
    });
  };
  const doublements = () => {
    const c = pick(['papier', 'bacterie', 'rumeur']), n = rnd(6, 11);
    const [st, v, so, ph] = c === 'papier' ? [r`Une feuille de papier a une épaisseur de $0{,}1$ mm. On la plie en deux, puis encore en deux, et ainsi de suite, $${n}$ fois en imaginant que c'est possible.

**Quelle est l'épaisseur obtenue, en millimètres ?**`, 0.1 * 2 ** n, r`À chaque pli, l'épaisseur est multipliée par $2$. Après $${n}$ plis, elle est de $0{,}1 \times 2^{${n}} = 0{,}1 \times ${nb(2 ** n)} = ${nb(0.1 * 2 ** n)}$ mm.`, 'Un nombre décimal']
      : c === 'bacterie' ? [r`Dans un yaourt, le nombre de bactéries d'une certaine espèce double toutes les $20$ minutes. Il y en a $50$ au départ.

**Combien y en a-t-il au bout de $${Math.floor(n / 3)}$ h ${n % 3 ? `$${20 * (n % 3)}$ min ` : ''}?**`, 50 * 2 ** n, r`Il y a $3$ doublements par heure, donc $${n}$ doublements en tout. Le nombre de bactéries est $50 \times 2^{${n}} = 50 \times ${nb(2 ** n)} = ${nb(50 * 2 ** n)}$.`, 'Un entier']
        : [r`Une chaîne de messages : le premier jour, une personne envoie un message à $3$ autres. Chaque jour suivant, chaque personne qui vient de recevoir le message l'envoie à $3$ nouvelles personnes.

**Combien de personnes reçoivent le message le $${n - 2}$e jour ?**`, 3 ** (n - 2), r`Le premier jour, $3$ personnes ; le deuxième, $3 \times 3$ ; le troisième, $3 \times 3 \times 3$. Le $${n - 2}$e jour, elles sont $3^{${n - 2}} = ${nb(3 ** (n - 2))}$.`, 'Un entier'];
    return exo({
      title: 'Multiplier encore et encore : modéliser par une puissance', skill: 'Reconnaître une situation multiplicative répétée', statement: st, answer: rep(v), placeholder: ph,
      hint1: 'Par combien multiplie-t-on à chaque étape ? Combien y a-t-il d\'étapes ?', hint2: 'Une multiplication répétée par le même nombre s\'écrit avec une puissance.',
      solution: so + '\n\n**Attention.** Il ne faut pas multiplier par le nombre d\'étapes : la quantité est multipliée à chaque fois, elle n\'augmente pas d\'une quantité fixe.'
    });
  };
  const entreRacines = () => {
    let a, b; do { a = rnd(5, 60); b = rnd(61, 400); } while (Number.isInteger(Math.sqrt(a)) || Number.isInteger(Math.sqrt(b)));
    const i = Math.ceil(Math.sqrt(a)), j = Math.floor(Math.sqrt(b));
    return exo({
      title: 'Compter les entiers entre deux racines carrées', skill: 'Encadrer des racines carrées',
      statement: r`**Combien y a-t-il de nombres entiers compris entre $\sqrt{${a}}$ et $\sqrt{${b}}$ ?**`, answer: String(j - i + 1), placeholder: 'Un entier',
      hint1: r`Entre quels carrés parfaits se trouve $${a}$ ? Et $${b}$ ?`, hint2: r`Un entier positif $n$ convient quand $${a} < n^2 < ${b}$.`,
      solution: r`On cherche les entiers $n$ positifs tels que $${a} < n^2 < ${b}$.

$${(i - 1) ** 2} < ${a} < ${i * i}$ : le premier entier est $${i}$. $${j * j} < ${b} < ${(j + 1) ** 2}$ : le dernier est $${j}$.

De $${i}$ à $${j}$ compris, il y a $${j} - ${i} + 1 = ${j - i + 1}$ entiers.`
    });
  };
  const nbChiffres = () => {
    const m = rnd(5, 14), k = rnd(1, 6), deux = pick([true, false]), a = deux ? m + k : m, b = deux ? m : m + k, f = (deux ? 2 : 5) ** k, n = m + String(f).length;
    return exo({
      title: 'Combien de chiffres a ce produit ?', skill: 'Regrouper des puissances de 2 et de 5',
      statement: r`On calcule $N = 2^{${a}} \times 5^{${b}}$. La calculatrice n'affiche pas tous les chiffres.

**Avec combien de chiffres le nombre entier $N$ s'écrit-il ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Regroupez autant de facteurs $2$ que de facteurs $5$.`, hint2: r`$2^{${m}} \times 5^{${m}} = 10^{${m}}$. Que reste-t-il ?`,
      solution: r`On regroupe $${m}$ facteurs $2$ et $${m}$ facteurs $5$ : $N = 10^{${m}} \times ${deux ? 2 : 5}${k > 1 ? `^{${k}}` : ''} = ${nb(f)} \times 10^{${m}}$.

$N$ s'écrit donc $${nb(f)}$ suivi de $${m}$ zéros : $${String(f).length} + ${m} = ${n}$ chiffres.`
    });
  };
  const chiffreUnites = () => {
    const [a, cyc] = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]], [4, [4, 6]], [9, [9, 1]], [12, [2, 4, 8, 6]], [13, [3, 9, 7, 1]]]), n = pick([rnd(20, 99), rnd(100, 400), rnd(2020, 2040)]), l = cyc.length, re = n % l, u = cyc[(n - 1) % l];
    return exo({
      title: 'Chiffre des unités d\'une grande puissance', skill: 'Utiliser une régularité et une division euclidienne',
      statement: r`**Quel est le chiffre des unités de $${a}^{${n}}$ ?**`, answer: String(u), placeholder: 'Un chiffre',
      hint1: r`Calculez le chiffre des unités des premières puissances de $${a}$ : il se répète.`, hint2: r`La suite des chiffres des unités est $${cyc.join('$, $')}$, puis elle recommence. Divisez $${n}$ par $${l}$.`,
      solution: r`Le chiffre des unités d'un produit ne dépend que des chiffres des unités des facteurs. Pour les puissances de $${a}$, on trouve successivement $${cyc.join('$, $')}$, puis cela recommence : la période est $${l}$.

$${n} = ${l} \times ${Math.floor(n / l)}${re ? ` + ${re}` : ''}$. ${re ? `Le reste est $${re}$ : on prend le ${re === 1 ? 'premier' : re === 2 ? 'deuxième' : 'troisième'} chiffre de la liste` : 'La division tombe juste : on prend le dernier chiffre de la liste'}, soit $${u}$.`
    });
  };
  const seuil = () => {
    const b = pick([2, 3, 5]), s = pick([1000, 5000, 10000, 50000, 100000, 1000000]); let n = 1; while (b ** n <= s) n++;
    return exo({
      title: 'Dépasser un seuil avec des puissances', skill: 'Chercher un exposant par essais organisés',
      statement: r`**Quel est le plus petit entier $n$ tel que $${b}^n > ${nb(s)}$ ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Calculez les puissances de $${b}$ l'une après l'autre, ou partez d'une puissance connue.`, hint2: r`$${b}^{${n - 3}} = ${nb(b ** (n - 3))}$. Multipliez encore par $${b}$.`,
      solution: r`$${b}^{${n - 1}} = ${nb(b ** (n - 1))} \leq ${nb(s)}$ et $${b}^{${n}} = ${nb(b ** n)} > ${nb(s)}$. Comme les puissances de $${b}$ augmentent, le plus petit entier est $${n}$.`
    });
  };

  // ===================================================================== crpe-04 : calcul littéral, équations
  /** Motifs de carreaux : cases de l'étape n, puis nombre de carreaux an² + bn + c et explication */
  const MOTIFS = [
    { f: [0, 4, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1], [0, -i - 1]])), d: r`un carreau central et quatre branches de $n$ carreaux` },
    { f: [0, 2, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [0, -i - 1]])), d: r`un carreau dans l'angle et deux branches de $n$ carreaux` },
    { f: [0, 3, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1]])), d: r`un carreau central et trois branches de $n$ carreaux` },
    { f: [0, 2, 3], c: (n) => [[0, 0], [1, 0], [2, 0]].concat(...Array.from({ length: n }, (_, i) => [[0, -i - 1], [2, -i - 1]])), d: r`une base de trois carreaux et deux colonnes de $n$ carreaux` },
    { f: [0, 3, 2], c: (n) => [[-1, 0], [n, 0]].concat(...Array.from({ length: n }, (_, i) => [[i, 0], [i, 1], [i, -1]])), d: r`$n$ colonnes de trois carreaux et un carreau à chaque bout` }
  ];
  const MOTIFS2 = [
    { f: [1, 1, 0], c: (n) => [].concat(...Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))), d: r`$n$ lignes de $n + 1$ carreaux, soit $n(n + 1)$`, e: 'n(n + 1)' },
    { f: [1, 2, 0], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j])), ...Array.from({ length: n }, (_, i) => [[i, n + 0.4], [n + 0.4, i]])), d: r`un carré de $n$ sur $n$, une rangée de $n$ carreaux en dessous et une colonne de $n$ carreaux à droite`, e: 'n^2 + 2n' },
    { f: [1, 0, 4], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))).concat([[-1, -1], [n, -1], [-1, n], [n, n]]), d: r`un carré de $n$ sur $n$ et quatre carreaux de coin`, e: 'n^2 + 4' }
  ];
  const motifSvg = (m) => {
    const T = 13, blocs = [1, 2, 3].map((n) => m.c(n)); let x = 8, H = 0, body = ''; const haut = blocs.map((c) => [Math.min(...c.map((p) => p[1])), Math.max(...c.map((p) => p[1]))]), hmax = Math.max(...haut.map(([a, b]) => b - a + 1)) * T;
    blocs.forEach((c, k) => {
      const x0 = Math.min(...c.map((p) => p[0])), L = (Math.max(...c.map((p) => p[0])) - x0 + 1) * T, dx = Math.max(0, (52 - L) / 2), b = haut[k][1];
      body += `<g>${c.map(([i, j]) => `<rect x="${f1(x + dx + (i - x0) * T)}" y="${f1(8 + hmax + (j - b - 1) * T)}" width="${T}" height="${T}" fill="${C.b}" fill-opacity="0.3" stroke="${C.b}" stroke-width="1.4"/>`).join('')}</g>` + tx(x + dx + L / 2, hmax + 28, `étape ${k + 1}`, C.t, 'middle', 13);
      x += Math.max(52, L) + 26; H = hmax + 38;
    });
    return svg(x - 16, H, `Trois premières étapes d’un motif de carreaux : ${m.d.replace(/\$/g, '').replace('n(n + 1)', 'n fois n + 1')}, à l’étape n.`, body);
  };
  const lin = ([, b, c]) => `${b}n + ${c}`;
  const motifCompte = () => {
    const m = pick(MOTIFS), n = rnd(5, 12), v = m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : compter à une étape', skill: 'Prolonger une suite de motifs',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'Combien de carreaux ajoute-t-on d\'une étape à la suivante ?', hint2: r`Le motif se compose ainsi, à l'étape $n$ : ${m.d}.`,
      solution: r`On compte $${[1, 2, 3].map((k) => m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes : on en ajoute $${m.f[1]}$ à chaque fois.

À l'étape $n$, on voit ${m.d}. À l'étape $${n}$, il y a donc $${m.f[1]} \times ${n} + ${m.f[2]} = ${v}$ carreaux.`
    });
  };
  const motifExpr = () => {
    const m = pick(MOTIFS);
    return exo({
      title: 'Motif évolutif : écrire l\'expression en n', skill: 'Produire une expression littérale',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Exprimer, en fonction de $n$, le nombre de carreaux à l'étape $n$.** *(expression réduite)*`, answer: lin(m.f), answerType: 'developpement', placeholder: 'Ex. : 5n + 2',
      hint1: 'Repérez ce qui ne change pas d\'une étape à l\'autre, et ce qui grandit.', hint2: r`On ajoute $${m.f[1]}$ carreaux à chaque étape : l'expression commence par $${m.f[1]}n$.`,
      solution: r`À l'étape $n$, on voit ${m.d}. Il y a donc $${lin(m.f)}$ carreaux.

**Contrôle.** Pour $n = 3$ : $${m.f[1]} \times 3 + ${m.f[2]} = ${3 * m.f[1] + m.f[2]}$, comme sur le dessin.`
    });
  };
  const motifEtape = () => {
    const m = pick(MOTIFS), n = rnd(18, 90), T = m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : retrouver l\'étape', skill: 'Résoudre une équation issue d\'un motif',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}Une étape utilise exactement $${T}$ carreaux. **Laquelle ?**`, answer: String(n), placeholder: 'Un numéro d\'étape',
      hint1: r`Écrivez d'abord le nombre de carreaux à l'étape $n$.`, hint2: r`Résolvez $${lin(m.f)} = ${T}$.`,
      solution: r`À l'étape $n$, on voit ${m.d} : il y a $${lin(m.f)}$ carreaux.

$${lin(m.f)} = ${T}$ donne $${m.f[1]}n = ${T - m.f[2]}$, donc $n = ${n}$. C'est l'étape $${n}$.`
    });
  };
  const motifExprs = () => {
    const m = pick(MOTIFS), [, a, b] = m.f, w = r`Développée, elle donne $${lin(m.f)}$ : elle convient à toutes les étapes.`, no = (t, v1, v2) => r`${t} À l'étape $1$, elle donne $${v1}$ et à l'étape $2$, $${v2}$, au lieu de $${a + b}$ et $${2 * a + b}$.`;
    const J = [[`$${a}n + ${b}$`, r`C'est la lecture directe du motif : ${m.d}.`], [`$${a + b} + ${a}(n - 1)$`, r`$${a + b}$ carreaux à l'étape $1$, puis $${a}$ de plus à chacune des $n - 1$ étapes suivantes. ${w}`], [`$${a}(n + 1) ${pm(b - a)}$`.replace(' + 0$', '$'), w], [`$n + ${a - 1 > 1 ? a - 1 : ''}n + ${b}$`, w]];
    const F = [[`$n + ${a}$`, no('« On ajoute ' + a + ' à chaque étape » donne le passage d\'une étape à la suivante, pas le nombre à l\'étape $n$.', 1 + a, 2 + a)], [`$${a + b}n$`, no('Le nombre de carreaux n\'est pas proportionnel au numéro de l\'étape.', a + b, 2 * (a + b))], [`$${a}n + ${a + b}$`, no('Le motif de l\'étape 1 a été compté en plus.', 2 * a + b, 3 * a + b)], [`$${a}(n + ${b})$`, no('Le terme constant ne doit pas être multiplié.', a * (1 + b), a * (2 + b))]];
    return procedures({
      titre: 'Motif évolutif : comparer les expressions d\'élèves', sujet: `On construit une suite de motifs avec des carreaux, toujours de la même façon. Des élèves proposent une expression du nombre de carreaux à l'étape $n$.${motifSvg(m)}`,
      justes: J, fausses: F, indice: 'Testez chaque expression avec les étapes 1, 2 et 3 du dessin, puis développez-la.', indice2: r`Le nombre de carreaux augmente de $${a}$ à chaque étape ; il vaut $${a + b}$ à l'étape $1$.`
    });
  };
  const motifCarre = () => {
    const m = pick(MOTIFS2), n = rnd(8, 20), v = m.f[0] * n * n + m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : un motif qui grandit de plus en plus vite', skill: 'Modéliser un motif par une expression du second degré',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'L\'ajout change d\'une étape à l\'autre : cherchez plutôt comment le motif est composé.', hint2: r`À l'étape $n$, on voit ${m.d}.`,
      solution: r`On compte $${[1, 2, 3].map((k) => m.f[0] * k * k + m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes. On n'ajoute pas toujours le même nombre : l'expression n'est pas de la forme $an + b$.

À l'étape $n$, on voit ${m.d}. Le nombre de carreaux est donc $${m.e}$.

Pour $n = ${n}$, on trouve $${v}$.`
    });
  };
  const ELEVE_04 = [
    {
      consigne: 'On demande de développer une expression.', tirer: () => [rnd(3, 7), rnd(2, 9)], valide: ([k, a]) => k !== a, montre: ([k, a]) => `${k}(x + ${a})`, affiche: ([p, q]) => aff(p, q), saisie: ([p, q]) => aff(p, q), plus: { answerType: 'developpement', placeholder: 'Ex. : 3x + 5' },
      juste: { f: ([k, a]) => [k, k * a], t: 'Le facteur multiplie chacun des deux termes de la parenthèse.' },
      regles: [
        { t: 'Il multiplie seulement le premier terme de la parenthèse.', f: ([k, a]) => [k, a], o: 'Il s\'arrête au premier produit. Un rectangle coupé en deux morceaux montre les deux aires à calculer.' },
        { t: 'Il multiplie seulement le second terme de la parenthèse.', f: ([k, a]) => [1, k * a], o: 'Il ne voit pas de nombre à multiplier devant la lettre. On peut lui faire écrire $1 \\times x$, ou tester avec $x = 10$.' },
        { t: 'Il multiplie le premier terme, mais ajoute le facteur au second.', f: ([k, a]) => [k, k + a], o: 'Il mélange les deux opérations. On lui fait écrire tous les signes de multiplication.' },
        { t: 'Il multiplie tous les nombres entre eux et garde la lettre.', f: ([k, a]) => [k * a, 0], o: 'Il réunit des termes de nature différente. Tester avec $x = 10$ montre que les deux expressions ne sont pas égales.' }
      ], piste: r`Remplacez $x$ par $0$ : quel nombre reste-t-il ? Puis regardez le coefficient de $x$.`
    },
    {
      consigne: 'On demande de résoudre une équation.', tirer: () => [rnd(2, 6), rnd(2, 8)], montre: ([a, c]) => `${a}x = ${a * a * c}`,
      juste: { f: ([a, c]) => a * c, t: 'On divise les deux membres par le coefficient de $x$.' },
      regles: [
        { t: 'Il soustrait le coefficient de $x$.', f: ([a, c]) => a * a * c - a, o: r`Il lit $3x$ comme $3 + x$. On lui demande : « Trois fois quel nombre donne $12$ ? »` },
        { t: 'Il multiplie par le coefficient de $x$.', f: ([a, c]) => a * a * a * c, o: 'Il sait que la multiplication intervient, mais n\'utilise pas l\'opération contraire. On lui fait vérifier en remplaçant $x$.' },
        { t: 'Il ajoute le coefficient de $x$.', f: ([a, c]) => a * a * c + a, o: 'Il a retenu que « ça change de signe en passant de l\'autre côté ». On remplace cette formule par « la même opération des deux côtés ».' },
        { t: 'Il divise deux fois par le coefficient de $x$.', f: ([, c]) => c, o: 'Il refait l\'opération à la seconde ligne sans relire la première. La vérification dans l\'équation de départ montre l\'erreur.' }
      ], piste: 'Essayez les quatre opérations entre le coefficient et le second membre.'
    }
  ];
  const AFFIRM_04 = {
    titre: 'Calcul littéral : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques.', indice2: r`Remplacez la lettre par $0$, par $10$, puis par $-1$. Pour une équation, vérifiez aussi qu'aucune solution n'a disparu.`,
    vrais: [
      [r`Pour tout nombre $x$, $(x + 3)^2 = x^2 + 6x + 9$.`, r`C'est l'identité $(a + b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 3$.`],
      [r`Si $a \times b = 0$, alors $a = 0$ ou $b = 0$.`, r`C'est la propriété du produit nul.`],
      [r`Pour tout nombre $x$, $-(x - 4) = 4 - x$.`, r`Le signe moins change le signe des deux termes : $-x + 4$.`],
      [r`Pour tout entier $n$, $(n + 1)^2 - n^2$ est un nombre impair.`, r`$(n + 1)^2 - n^2 = 2n + 1$.`],
      [r`Ajouter un même nombre aux deux membres d'une équation ne change pas ses solutions.`, r`On revient à l'équation de départ en soustrayant ce nombre.`],
      [r`Pour tout nombre $x$, $(x - 5)(x + 5) = x^2 - 25$.`, r`C'est l'identité $(a - b)(a + b) = a^2 - b^2$.`]
    ],
    faux: [
      [r`Pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + b^2$.`, r`Contre-exemple : $(1 + 1)^2 = 4$, mais $1^2 + 1^2 = 2$. Il manque $2ab$.`],
      [r`Pour tout nombre $x$, $2x + 3 = 5x$.`, r`Contre-exemple : pour $x = 10$, on trouve $23$ et $50$.`],
      [r`L'équation $x^2 = 9$ a une seule solution, $3$.`, r`$(-3)^2 = 9$ aussi : il y a deux solutions.`],
      [r`Si $-2x > 6$, alors $x > -3$.`, r`Diviser par un nombre négatif change le sens : $x < -3$. Pour $x = 0$, on a $0 > 6$, ce qui est faux.`],
      [r`Pour résoudre $x^2 = 5x$, on peut diviser par $x$ : la seule solution est $5$.`, r`On perd la solution $0$. En factorisant, $x(x - 5) = 0$ donne $0$ et $5$.`],
      [r`Pour tout nombre $x$, $-x$ est un nombre négatif.`, r`Contre-exemple : si $x = -4$, alors $-x = 4$.`]
    ]
  };
  const PREUVES_04 = [
    () => { const a = rnd(3, 9); return {
      titre: 'Ordonner une preuve : un programme de calcul', sujet: r`Programme : choisir un nombre ; lui ajouter $${a}$ ; multiplier le résultat par le nombre choisi ; soustraire $${a}$ fois le nombre choisi. On veut démontrer que l'on obtient toujours le carré du nombre choisi.`,
      etapes: [r`On note $x$ le nombre choisi.`, r`On lui ajoute $${a}$ : on obtient $x + ${a}$.`, r`On multiplie cette somme par le nombre choisi : $x(x + ${a})$.`, r`On soustrait $${a}x$ de ce produit : $x(x + ${a}) - ${a}x$.`, r`On développe et on réduit : $x^2 + ${a}x - ${a}x = x^2$, le carré du nombre choisi.`],
      retenir: r`Des essais donnent l'idée. Seul le calcul avec une lettre prouve le résultat pour tous les nombres.` }; },
    () => ({
      titre: 'Ordonner une preuve : le carré d\'une somme', sujet: r`On veut démontrer que, pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + 2ab + b^2$.`,
      etapes: [r`Par définition du carré, $(a + b)^2 = (a + b)(a + b)$.`, r`On distribue la première parenthèse de ce produit : $a(a + b) + b(a + b)$.`, r`On développe les deux produits obtenus : $a^2 + ab + ba + b^2$.`, r`Dans cette somme, $ab$ et $ba$ sont égaux : on les réunit en $2ab$.`, r`On obtient $(a + b)^2 = a^2 + 2ab + b^2$.`],
      retenir: r`Le terme $2ab$ correspond aux deux rectangles du carré de côté $a + b$ : c'est celui que les élèves oublient.`
    }),
    () => { const a = rnd(3, 9); return {
      titre: 'Ordonner une résolution : ne pas perdre de solution', sujet: r`On veut résoudre l'équation $x^2 = ${a}x$ sans perdre de solution.`,
      etapes: [r`On retranche $${a}x$ aux deux membres : $x^2 - ${a}x = 0$.`, r`On met $x$ en facteur dans le membre de gauche : $x(x - ${a}) = 0$.`, r`Ce produit est nul si et seulement si l'un de ses facteurs est nul.`, r`Le premier facteur donne $x = 0$, le second $x - ${a} = 0$, soit $x = ${a}$.`, r`L'équation a donc deux solutions : $0$ et $${a}$.`],
      retenir: r`Diviser les deux membres par $x$ ferait disparaître la solution $0$. On factorise.` }; }
  ];
  const testerEgalite = () => {
    const a = rnd(2, 6), b = rnd(2, 9), x = pick([10, 5, 4]), [g, d, vg, vd] = pick([[`${a}x + ${b}`, `${a + b}x`, a * x + b, (a + b) * x], [`${a}(x + ${b})`, `${a}x + ${b}`, a * (x + b), a * x + b], [`(x + ${b})^2`, `x^2 + ${b * b}`, (x + b) ** 2, x * x + b * b]]);
    return exo({
      title: 'Tester l\'égalité écrite par un élève', skill: 'Réfuter une égalité en remplaçant la lettre par un nombre',
      statement: r`Un élève écrit : « Pour tout nombre $x$, $${g} = ${d}$. » Pour lui montrer que c'est faux, on remplace $x$ par $${x}$ dans les deux membres.

**Quel est l'écart entre les deux nombres obtenus ?** *(nombre positif)*`, answer: String(Math.abs(vg - vd)), placeholder: 'Un entier',
      hint1: r`Calculez séparément le membre de gauche et le membre de droite pour $x = ${x}$.`, hint2: 'Respectez les priorités : puissances et parenthèses d\'abord, puis multiplications.',
      solution: r`Pour $x = ${x}$, le membre de gauche vaut $${nb(vg)}$ et le membre de droite $${nb(vd)}$. L'écart est $${Math.abs(vg - vd)}$ : les deux nombres sont différents.

Un seul contre-exemple suffit : l'égalité n'est pas vraie pour tout nombre $x$.`
    });
  };
  const balance = (tier) => {
    const x = 5 * rnd(6, 30), m = rnd(2, 5), k = tier === 1 ? 0 : rnd(1, m - 1), u = 10 * rnd(2, 12), g = tier === 1 && rnd(0, 1) ? 0 : u, T = (m - k) * x + g;
    const boites = (cx, y, n, p) => { let s = ''; const L = n * 27 + (p ? 46 : 0); let X = cx - L / 2; for (let i = 0; i < n; i++, X += 27) s += `<rect x="${f1(X)}" y="${y - 24}" width="24" height="24" fill="${C.b}" fill-opacity="0.25" stroke="${C.b}" stroke-width="1.6"/>` + tx(X + 12, y - 7, '<tspan font-style="italic">x</tspan>', C.b); if (p) s += `<rect x="${f1(X)}" y="${y - 20}" width="44" height="20" rx="3" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="1.6"/>` + tx(X + 22, y - 5.5, `${p} g`, C.o, 'middle', 12); return s; };
    const mot = (n, p) => [n ? `${n} boîte${n > 1 ? 's' : ''}` : '', p ? `une masse de ${p} g` : ''].filter(Boolean).join(' et ');
    const fig = svg(370, 116, `Balance en équilibre. Plateau de gauche : ${mot(m, g)}. Plateau de droite : ${mot(k, T)}.`,
      ln(16, 60, 174, 60, C.t, 3) + ln(196, 60, 354, 60, C.t, 3) + ln(95, 60, 95, 74) + ln(275, 60, 275, 74) + ln(95, 74, 275, 74, C.t, 2.6) + po([[185, 74], [170, 106], [200, 106]], C.t, C.m, 0.2) + boites(95, 58, m, g) + boites(275, 58, k, T));
    return exo({
      title: 'Équation sur une balance', skill: 'Résoudre une équation en gardant l\'équilibre',
      statement: `La balance est en équilibre. Toutes les boîtes ont la même masse, $x$ grammes.${fig}**Quelle est la masse d'une boîte, en grammes ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: tier === 1 ? 'Que peut-on retirer des deux plateaux sans rompre l\'équilibre ?' : 'Retirez d\'abord le même nombre de boîtes de chaque côté.', hint2: r`La balance traduit l'équation $${aff(m, g)} = ${k ? aff(k, T) : T}$.`,
      solution: r`L'équation est $${aff(m, g)} = ${k ? aff(k, T) : T}$.

${k ? r`On retire $${k}$ boîte${k > 1 ? 's' : ''} de chaque côté : $${aff(m - k, g)} = ${T}$. ` : ''}${g ? r`On retire $${g}$ g de chaque côté : $${aff(m - k, 0)} = ${T - g}$. ` : ''}${m - k > 1 ? r`On partage en $${m - k}$ : $x = ${x}$.` : r`On lit $x = ${x}$.`}

**Contrôle.** À gauche : $${m} \times ${x}${g ? ` + ${g}` : ''} = ${m * x + g}$ g ; à droite : $${k ? `${k > 1 ? `${k} \\times ` : ''}${x} + ${T} = ${k * x + T}` : T}$ g.`
    });
  };
  const perimetreL = () => {
    const a = rnd(3, 9), b = rnd(1, 8, [a]), p = pick([1, 2]), g = aff(p, a), h = aff(1, b);
    const fig = svg(280, 180, `Figure en forme de L dont tous les angles sont droits. Le côté du bas, le plus long, mesure ${g.replace('x', ' x').trim()}. Le côté de gauche, le plus haut, mesure ${h}. Les autres longueurs ne sont pas données.`,
      po([[60, 14], [140, 14], [140, 80], [236, 80], [236, 146], [60, 146]], C.t, C.b, 0.14, 2) + tx(148, 168, g.replace(/x/, '<tspan font-style="italic">x</tspan>')) + tx(52, 84, h.replace(/x/, '<tspan font-style="italic">x</tspan>'), C.t, 'end'));
    return exo({
      title: 'Périmètre littéral d\'une figure en L', skill: 'Produire et réduire une expression littérale',
      statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${fig}**Exprimer le périmètre de la figure en fonction de $x$.** *(expression développée et réduite)*`, answer: aff(2 * p + 2, 2 * a + 2 * b), answerType: 'developpement', placeholder: 'Ex. : 6x + 10',
      hint1: 'Les longueurs manquantes ne sont pas nécessaires : déplacez les côtés de l\'angle rentrant vers l\'extérieur.', hint2: 'Les deux petits côtés horizontaux du haut mesurent, à eux deux, autant que le côté du bas.',
      solution: r`Les côtés horizontaux du haut ont pour somme la longueur du bas, $${g}$. De même, les côtés verticaux de droite ont pour somme $${h}$. Le périmètre est donc celui d'un rectangle de côtés $${g}$ et $${h}$.

$2(${g}) + 2(${h}) = ${aff(2 * p, 2 * a)} + ${aff(2, 2 * b)} = ${aff(2 * p + 2, 2 * a + 2 * b)}$.`
    });
  };
  const parametre = () => {
    const x = rnd(-5, 8, [0]), a = rnd(3, 8), b = rnd(1, 7, [a]), c = rnd(-9, 9, [0]), m = b * x + c - a * x;
    return exo({
      title: 'Choisir un coefficient pour imposer la solution', skill: 'Utiliser la définition d\'une solution',
      statement: r`Pour préparer un exercice, un professeur veut que l'équation $${a}x + m = ${aff(b, c)}$ ait pour solution $x = ${x}$.

**Quelle valeur doit-il donner au nombre $m$ ?**`, answer: String(m), placeholder: 'Un entier relatif',
      hint1: r`Dire que $${x}$ est solution, c'est dire que l'égalité est vraie quand on remplace $x$ par $${x}$.`, hint2: r`Remplacez $x$ par $${x}$ : il reste une équation dont l'inconnue est $m$.`,
      solution: r`On remplace $x$ par $${x}$ : $${a} \times ${par(x)} + m = ${b === 1 ? '' : `${b} \\times `}${par(x)} ${pm(c)}$, soit $${a * x} + m = ${b * x + c}$.

Donc $m = ${b * x + c} - ${par(a * x)} = ${m}$.

**Contrôle.** L'équation $${aff(a, m)} = ${aff(b, c)}$ équivaut à $${aff(a - b, 0)} = ${c - m}$, donc à $x = ${x}$.`
    });
  };
  const signeProduit = () => {
    const a = rnd(-7, 4), b = rnd(a + 2, 9, [0]), op = pick(['<', '>', '\\leq', '\\geq']), large = op.length > 1, neg = op === '<' || op === '\\leq', t = (c) => (c === 0 ? 'x' : `(x ${pm(-c)})`);
    const ans = neg ? `${large ? '[' : ']'}${a} ; ${b}${large ? ']' : '['}` : `]-∞ ; ${a}${large ? ']' : '['} ∪ ${large ? '[' : ']'}${b} ; +∞[`, tex = ans.replace(/-∞/, '-\\infty').replace(/\+∞/, '+\\infty').replace('∪', '\\cup');
    return exo({
      title: 'Signe d\'un produit (Voie bac+5)', skill: 'Résoudre une inéquation à l\'aide d\'un tableau de signes',
      statement: r`**Résoudre** l'inéquation $${t(a)}${t(b)} ${op} 0$.

*Écrire l'ensemble des solutions avec des intervalles, par exemple [2 ; 5] ou ]-∞ ; 1[ ∪ ]4 ; +∞[.*`, answer: ans, answerType: 'intervalle', placeholder: 'Un intervalle ou une réunion',
      hint1: r`Pour quelles valeurs de $x$ chaque facteur s'annule-t-il ?`, hint2: r`Dressez un tableau de signes avec les valeurs $${a}$ et $${b}$. Le produit est négatif quand les deux facteurs sont de signes contraires.`,
      solution: r`Les facteurs s'annulent pour $x = ${a}$ et $x = ${b}$.

| Valeurs de $x$ | $x < ${a}$ | $${a} < x < ${b}$ | $x > ${b}$ |
|:---|:---:|:---:|:---:|
| Signe du premier facteur | $-$ | $+$ | $+$ |
| Signe du second facteur | $-$ | $-$ | $+$ |
| Signe du produit | $+$ | $-$ | $+$ |

On cherche les valeurs pour lesquelles le produit est ${neg ? 'négatif' : 'positif'}${large ? ' ou nul' : ', sans être nul'}. L'ensemble des solutions est $${tex}$. ${large ? 'Les bornes finies sont comprises, car le produit s\'y annule.' : 'Les bornes finies sont exclues, car le produit s\'y annule.'}`
    });
  };

  // ===================================================================== crpe-05 : proportionnalité, pourcentages, vitesses
  const ELEVE_05 = [
    {
      consigne: 'Une recette d\'omelette est donnée pour un certain nombre de personnes. On demande combien d\'œufs il faut pour un autre nombre de personnes.', tirer: () => { const b = pick([2, 4, 5, 6]), k = rnd(2, 4); return [rnd(2, 5) * pick([1, 2]), b, b * k]; }, texte: true, montre: ([a, b, c]) => r`$${a}$ œufs pour $${b}$ personnes ; pour $${c}$ personnes`,
      juste: { f: ([a, b, c]) => a * c / b, t: 'Le nombre d\'œufs est multiplié par le même nombre que le nombre de personnes.' },
      regles: [
        { t: 'Il ajoute aux œufs l\'écart entre les deux nombres de personnes.', f: ([a, b, c]) => a + c - b, o: 'C\'est le modèle additif : il conserve l\'écart au lieu du rapport. On lui demande : « Et pour deux groupes comme le premier ? »' },
        { t: 'Il multiplie le nombre d\'œufs par le nouveau nombre de personnes.', f: ([a, , c]) => a * c, o: 'Il lit « tant d\'œufs par personne ». On lui fait chercher la quantité pour une seule personne.' },
        { t: 'Il ajoute le nombre d\'œufs et le nouveau nombre de personnes.', f: ([a, , c]) => a + c, o: 'Il combine les nombres de l\'énoncé sans se représenter la situation. Un tableau à deux lignes l\'aide à les ranger.' },
        { t: 'Il répond l\'écart entre les deux nombres de personnes.', f: ([, b, c]) => c - b, o: 'Il calcule le nombre de personnes en plus et oublie les œufs. On lui fait relire la question.' }
      ], piste: 'Par combien le nombre de personnes est-il multiplié ? De combien augmente-t-il ?'
    },
    {
      consigne: 'On demande le prix d\'un article après une hausse.', tirer: () => [20 * rnd(2, 20), pick([5, 10, 15, 20, 30, 40])], texte: true, montre: ([p, t]) => r`un article à $${p}$ €, hausse de $${t}\,\%$`,
      juste: { f: ([p, t]) => p * (1 + t / 100), t: 'La hausse est un pourcentage du prix, que l\'on ajoute au prix.' },
      regles: [
        { t: 'Il ajoute au prix le nombre écrit devant le signe %.', f: ([p, t]) => p + t, o: 'Il lit le pourcentage comme une somme en euros. On lui fait comparer 10 % de 50 € et 10 % de 500 €.' },
        { t: 'Il donne seulement le montant de la hausse.', f: ([p, t]) => p * t / 100, o: 'Le calcul du pourcentage est juste, mais il oublie d\'ajouter la hausse. Le nouveau prix devrait être plus grand que l\'ancien.' },
        { t: 'Il retire la hausse au lieu de l\'ajouter.', f: ([p, t]) => p * (1 - t / 100), o: 'Il confond hausse et baisse. Un contrôle suffit : après une hausse, le prix est plus grand.' },
        { t: 'Il calcule des dixièmes du prix au lieu de centièmes, puis les ajoute.', f: ([p, t]) => p * (1 + t / 10), o: 'Il se trompe sur le sens de « pour cent ». On lui fait écrire le pourcentage avec le dénominateur 100.' }
      ], piste: 'Calculez d\'abord le montant exact de la hausse.'
    }
  ];
  const AFFIRM_05 = {
    titre: 'Proportionnalité et pourcentages : juger des affirmations', sujet: 'Les prix et les distances sont non nuls.', indice2: r`Prenez un prix de $100$ €, un trajet de $60$ km, un carré de $1$ cm puis de $2$ cm.`,
    vrais: [
      [r`Augmenter un prix de $100\,\%$, c'est le doubler.`, r`Le coefficient est $1 + \frac{100}{100} = 2$.`],
      [r`Deux baisses successives de $10\,\%$ reviennent à une baisse de $19\,\%$.`, r`$0{,}9 \times 0{,}9 = 0{,}81$, soit une baisse de $19\,\%$.`],
      [r`Une hausse de $25\,\%$ suivie d'une baisse de $20\,\%$ ramène au prix de départ.`, r`$1{,}25 \times 0{,}8 = 1$.`],
      [r`$20\,\%$ de $50$ est égal à $50\,\%$ de $20$.`, r`Les deux valent $\frac{20 \times 50}{100} = 10$.`],
      [r`Le périmètre d'un carré est proportionnel à la longueur de son côté.`, r`Le périmètre est toujours $4$ fois le côté.`],
      [r`Si l'on roule une heure à $40$ km/h, puis une heure à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On parcourt $100$ km en $2$ h. Les deux durées sont égales.`]
    ],
    faux: [
      [r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ ramène au prix de départ.`, r`$1{,}1 \times 0{,}9 = 0{,}99$ : il reste une baisse de $1\,\%$.`],
      [r`L'aire d'un carré est proportionnelle à la longueur de son côté.`, r`Si le côté double, l'aire est multipliée par $4$.`],
      [r`Si l'on fait un aller à $40$ km/h et le retour à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On roule plus longtemps à $40$ km/h. Pour $120$ km : $3$ h et $2$ h, soit $240 \div 5 = 48$ km/h.`],
      [r`Deux baisses successives de $50\,\%$ rendent l'article gratuit.`, r`$0{,}5 \times 0{,}5 = 0{,}25$ : il reste un quart du prix.`],
      [r`Si les filles et les garçons sont dans le ratio $2 : 3$, les filles forment les $\frac{2}{3}$ de la classe.`, r`Il y a $2 + 3 = 5$ parts : les filles forment les $\frac{2}{5}$ de la classe.`],
      [r`Une durée de $1{,}3$ h vaut $1$ h $30$ min.`, r`$0{,}3$ h $= 0{,}3 \times 60 = 18$ min.`]
    ]
  };
  const PREUVES_05 = [
    {
      titre: 'Ordonner une preuve : vitesse moyenne d\'un aller-retour', sujet: r`Un cycliste fait l'aller à $20$ km/h et le retour, par le même chemin, à $30$ km/h. On veut démontrer que sa vitesse moyenne est $24$ km/h, quelle que soit la distance.`,
      etapes: [
        r`On note $d$ la longueur de l'aller, en kilomètres.`,
        r`Le trajet aller dure $\frac{d}{20}$ heures et le retour $\frac{d}{30}$ heures.`,
        r`On additionne ces deux durées : $\frac{3d}{60} + \frac{2d}{60} = \frac{d}{12}$ heures.`,
        r`On divise la distance totale, $2d$, par cette durée totale : $2d \times \frac{12}{d} = 24$.`,
        r`La lettre $d$ a disparu du résultat : la vitesse moyenne est toujours $24$ km/h.`
      ],
      retenir: r`Une vitesse moyenne est une distance totale divisée par une durée totale. Ce n'est pas la moyenne des vitesses.`
    },
    {
      titre: 'Ordonner une preuve : hausse puis baisse du même pourcentage', sujet: r`On veut démontrer qu'une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ revient à une baisse de $4\,\%$.`,
      etapes: [
        r`On note $P$ le prix de départ.`,
        r`Après la hausse de $20\,\%$, le prix est $1{,}2 \times P$.`,
        r`La baisse de $20\,\%$ s'applique à ce nouveau prix : il devient $0{,}8 \times 1{,}2 \times P$.`,
        r`On calcule le produit des deux coefficients : $0{,}8 \times 1{,}2 = 0{,}96$.`,
        r`Le prix final est donc $0{,}96 \times P$, soit une baisse de $4\,\%$.`
      ],
      retenir: r`Le second pourcentage ne porte pas sur le même prix que le premier : c'est pour cela que les deux ne se compensent pas.`
    },
    {
      titre: 'Ordonner une preuve : échanger pourcentage et nombre', sujet: r`On veut démontrer que $a\,\%$ de $b$ est toujours égal à $b\,\%$ de $a$, pour calculer facilement $18\,\%$ de $50$.`,
      etapes: [
        r`Par définition d'un pourcentage, $a\,\%$ de $b$ est égal à $\frac{a}{100} \times b$.`,
        r`On regroupe en une seule fraction : $\frac{a \times b}{100}$.`,
        r`L'ordre des facteurs du numérateur ne compte pas : cette fraction est aussi $\frac{b \times a}{100}$.`,
        r`On reconnaît $\frac{b}{100} \times a$, c'est-à-dire $b\,\%$ de $a$.`,
        r`On applique ce résultat : $18\,\%$ de $50$ est égal à $50\,\%$ de $18$, soit $9$.`
      ],
      retenir: r`Cette égalité est une astuce de calcul mental : $4\,\%$ de $75$, c'est $75\,\%$ de $4$, soit $3$.`
    }
  ];
  const doubleDroite = () => {
    const pas = pick([2, 3, 4, 5]), u = pick([1.5, 2.5, 1.2, 0.8, 3, 1.6, 0.5, 4]), n = 6, k = rnd(1, 3), c = rnd(k + 1, n), [g, ug, h, uh] = pick([['Masse', 'kg', 'Prix', '€'], ['Volume d’essence', 'L', 'Prix', '€'], ['Durée', 'min', 'Volume d’eau', 'L']]);
    const X = (i) => 40 + i * 47, haut = (i) => nb(i * pas).replace('{,}', ','), val = (i) => nb(net(i * pas * u)).replace('{,}', ',');
    const fig = svg(350, 118, `Deux droites graduées régulières, l’une sous l’autre. En haut, ${g.toLowerCase()} (${ug}) : 0, ${Array.from({ length: n }, (_, i) => haut(i + 1)).join(', ')}. En bas, ${h.toLowerCase()} (${uh}) : 0 sous 0, ${val(k)} sous ${haut(k)}, et un point d’interrogation sous ${haut(c)}.`,
      tx(14, 16, `${g} (${ug})`, C.b, 'start', 13) + ln(40, 42, 336, 42, C.b, 2.2) + Array.from({ length: n + 1 }, (_, i) => ln(X(i), 36, X(i), 48, C.b) + tx(X(i), 31, haut(i), C.t, 'middle', 13) + ln(X(i), 50, X(i), 70, C.m, 0.9, '3 3') + ln(X(i), 72, X(i), 84, C.o)).join('') + ln(40, 78, 336, 78, C.o, 2.2)
      + tx(X(0), 99, '0', C.t, 'middle', 13) + tx(X(k), 99, val(k), C.t, 'middle', 13) + tx(X(c), 99, '?', C.r, 'middle', 16) + tx(14, 114, `${h} (${uh})`, C.o, 'start', 13));
    return exo({
      title: 'Lire une double droite graduée', skill: 'Trouver une quatrième proportionnelle sur un schéma',
      statement: `Les deux grandeurs sont proportionnelles. Les deux droites sont graduées régulièrement.${fig}**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: rep(c * pas * u), placeholder: 'Un nombre',
      hint1: 'Combien vaut un intervalle sur la droite du bas ?', hint2: `Le nombre ${val(k)} est au bout de ${k} intervalle${k > 1 ? 's' : ''}, le point d'interrogation au bout de ${c}.`,
      solution: r`Sur la droite du bas, $${k}$ intervalle${k > 1 ? 's représentent' : ' représente'} $${nb(k * pas * u)}$ : un intervalle vaut $${nb(pas * u)}$.

Le point d'interrogation est au bout de $${c}$ intervalles : $${c} \times ${nb(pas * u)} = ${nb(c * pas * u)}$.

**Autre procédure.** Le coefficient de proportionnalité est $${nb(k * pas * u)} \div ${k * pas} = ${nb(u)}$, et $${c * pas} \times ${nb(u)} = ${nb(c * pas * u)}$.`
    });
  };
  const quotient = () => {
    const [f, u, v] = pick([
      () => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
      () => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
      () => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
    ])();
    return exo({
      title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
      hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
      solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
    });
  };
  const ratioFraction = () => {
    let a, b; do { a = rnd(1, 9); b = rnd(1, 9); } while (a === b || pgcd(a, b) > 1);
    const [q, x, y] = pick([['Dans une chorale, le nombre d\'adultes et le nombre d\'enfants sont dans le ratio', 'adultes', 'enfants'], ['Une peinture est un mélange de bleu et de jaune dans le ratio', 'bleu', 'jaune'], ['Un sirop dilué contient du sirop et de l\'eau dans le ratio', 'sirop', 'eau']]), i = rnd(0, 1);
    return exo({
      title: 'Du ratio à la fraction du total', skill: 'Relier ratio et fraction', statement: r`${q} $${a} : ${b}$.

**Quelle fraction du total représente la part « ${i ? y : x} » ?**`, answer: fracRep(i ? b : a, a + b), placeholder: 'Ex. : 2/7',
      hint1: 'En combien de parts égales le total est-il partagé ?', hint2: r`Le ratio $${a} : ${b}$ veut dire : $${a}$ part${a > 1 ? 's' : ''} pour l'un, $${b}$ pour l'autre.`,
      solution: r`Le total contient $${a} + ${b} = ${a + b}$ parts égales. La part « ${i ? y : x} » en prend $${i ? b : a}$ : c'est $${frac(i ? b : a, a + b)}$ du total.

**Attention.** $${frac(i ? b : a, i ? a : b)}$ compare les deux parts entre elles, et non une part au total.`
    });
  };
  const trajet = (tier) => {
    const v1 = pick([40, 60, 80, 100]), v2 = pick([40, 60, 80, 120].filter((x) => x !== v1)), t = [1, 1.5, 2], a = pick([1, 2]), p = pick([0.5, 1]), b = pick([1, 1.5]);
    const P = [[0, 0], [a, v1 * a], [a + p, v1 * a], [a + p + b, v1 * a + v2 * b]], T = P[3][0], D = P[3][1], X = (x) => 46 + x * 280 / T, Y = (y) => 170 - y * 140 / D, h = (x) => `${Math.floor(x)} h${x % 1 ? ' 30' : ''}`, k = pick([0, 2]);
    if (tier > 2 && Math.abs(D / T - Math.round(D / T * 10) / 10) > 1e-9) return trajet(tier);
    const gr = Array.from({ length: Math.round(T * 2) }, (_, i) => (i + 1) / 2).map((x) => ln(X(x), 170, X(x), 26, C.m, 0.5) + (x % 1 ? '' : tx(X(x), 186, x, C.t, 'middle', 12))).join('') + [...new Set([P[1][1], D])].map((y) => ln(46, Y(y), 330, Y(y), C.m, 0.7, '4 4') + tx(41, Y(y) + 4.5, y, C.t, 'end', 12)).join('');
    const fig = svg(345, 206, `Distance parcourue en fonction du temps, ligne brisée. Points : ${P.map(([x, y]) => `(${h(x)} ; ${y} km)`).join(', ')}.`,
      gr + ln(46, 170, 338, 170) + ln(46, 170, 46, 14) + `<polyline points="${P.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(' ')}" fill="none" stroke="${C.b}" stroke-width="2.6"/>` + tx(338, 202, 'durée (h)', C.t, 'end', 12) + tx(50, 14, 'distance (km)', C.t, 'start', 12));
    const res = tier > 2 ? D / T : k ? v2 : v1, dd = tier > 2 ? D : k ? D - P[2][1] : P[1][1], dt = tier > 2 ? T : P[k + 1][0] - P[k][0];
    return exo({
      title: tier > 2 ? 'Vitesse moyenne sur un graphique avec arrêt' : 'Lire une vitesse sur un graphique', skill: 'Calculer une vitesse à partir d\'un graphique distance-temps',
      statement: `Le graphique représente la distance parcourue par une voiture en fonction du temps.${fig}${tier > 2 ? '**Quelle est la vitesse moyenne sur l\'ensemble du trajet, arrêt compris ?**' : `**Quelle est la vitesse de la voiture ${k ? 'après l\'arrêt' : 'avant l\'arrêt'} ?**`} *(en km/h)*`, answer: rep(res), placeholder: 'En km/h',
      hint1: 'Repérez les points de départ et d\'arrivée de la partie étudiée.', hint2: 'Vitesse : distance parcourue divisée par durée. Une heure et demie vaut $1{,}5$ h.',
      solution: r`${tier > 2 ? 'Sur tout le trajet' : k ? 'Après l\'arrêt' : 'Avant l\'arrêt'}, la voiture parcourt $${nb(dd)}$ km en $${nb(dt)}$ h : $${nb(dd)} \div ${nb(dt)} = ${nb(res)}$ km/h.

${tier > 2 ? r`**Attention.** Ce n'est pas la moyenne de $${v1}$ et $${v2}$ km/h : les durées sont différentes, et l'arrêt compte dans la durée totale.` : 'Pendant l\'arrêt, la distance ne change pas : la ligne est horizontale.'}`
    });
  };
  const proceduresPrix = () => {
    const a = pick([4, 5, 6, 8]), c = a + rnd(2, 7), u = pick([1.5, 2.5, 1.2, 0.5, 2, 3]), p = net(a * u), [o] = pick([['cahiers'], ['stylos'], ['kilogrammes de pommes'], ['tubes de colle']]), v = net(c * u);
    return procedures({
      titre: 'Quatrième proportionnelle : comparer des procédures', sujet: r`$${a}$ ${o} coûtent $${nb(p)}$ €. Des élèves cherchent le prix de $${c}$ ${o}, au même tarif.`,
      justes: [[r`$${nb(p)} \div ${a} \times ${c}$`, 'Passage par l\'unité : prix d\'un seul, puis multiplication.'], [r`$${nb(p)} \times ${c} \div ${a}$`, 'Produit en croix.'], [r`$${nb(p)} + ${nb(p)} \div ${a} \times ${c - a}$`, r`Le prix de $${a}$, plus le prix des $${c - a}$ qui manquent : linéarité additive.`]],
      fausses: [[r`$${nb(p)} + ${c - a}$`, r`Modèle additif : il ajoute $${c - a}$ € parce qu'il y a $${c - a}$ ${o} de plus. Un seul ne coûte pas $1$ €.`], [r`$${nb(p)} \times ${c}$`, r`$${nb(p)}$ € est le prix de $${a}$, et non d'un seul.`], [r`$${nb(p)} \times ${a} \div ${c}$`, 'Les deux quantités sont échangées : le prix diminuerait.'], [r`$${a} \times ${c} \div ${nb(p)}$`, 'Ce calcul mélange les grandeurs : le résultat n\'est pas un prix.']].filter(([t]) => { const x = t.includes('\\div ' + nb(p) + '$') ? a * c / p : t.includes(`+ ${c - a}$`) ? p + c - a : null; return x === null || Math.abs(x - v) > 1e-9; }),
      indice: 'Que représente chaque nombre intermédiaire ? Un prix, une quantité, un prix pour un seul ?', indice2: r`Un seul coûte $${nb(u)}$ €. Calculez chaque proposition et comparez à $${nb(v)}$.`
    });
  };
  const travailPartage = () => {
    let n, j, m; do { n = rnd(2, 9); j = rnd(3, 12); m = rnd(2, 12); } while (n === m || n * j % m || n * j / m > 40 || n * j / m < 2);
    const [s, u, q] = pick([['peintres repeignent une école', 'jours', 'peintres'], ['agents préparent une salle des fêtes', 'heures', 'agents'], ['imprimantes identiques impriment tous les livrets', 'minutes', 'imprimantes']]);
    return exo({
      title: 'Travail partagé : une grandeur produit', skill: 'Distinguer proportionnalité et produit constant',
      statement: r`$${n}$ ${s} en $${j}$ ${u}. Le rythme de travail est toujours le même.

**Quelle serait la durée, en ${u}, avec $${m}$ ${q} ?**`, answer: String(n * j / m), placeholder: `Nombre de ${u}`,
      hint1: `Quelle serait la durée, en ${u}, pour un seul travailleur ou une seule machine ?`, hint2: r`Le produit « nombre $\times$ durée » ne change pas : c'est la quantité de travail.`,
      solution: r`La quantité de travail est une grandeur produit : $${n} \times ${j} = ${n * j}$. Il faudrait donc $${n * j}$ ${u} à un seul travailleur, ou à une seule machine.

Avec $${m}$ ${q}, la durée est $${n * j} \div ${m} = ${n * j / m}$ ${u}.

**Attention.** Ce n'est pas une situation de proportionnalité : plus le nombre augmente, plus la durée diminue.`
    });
  };
  const croisement = () => {
    let v, w, t; do { v = pick([12, 15, 16, 18, 20, 24]); w = pick([12, 14, 15, 18, 20, 21, 25, 30]); t = 5 * rnd(4, 24); } while (v === w || t === 60 || !Number.isInteger((v + w) * t / 60));
    const d = (v + w) * t / 60, km = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? '' : 'environ ') + `$${nb(+x.toFixed(2))}$ km`;
    return exo({
      title: 'Deux cyclistes à la rencontre l\'un de l\'autre', skill: 'Additionner des vitesses pour résoudre un problème',
      statement: r`Deux villages sont distants de $${d}$ km. Au même moment, une cycliste part du premier à $${v}$ km/h et un cycliste part du second à $${w}$ km/h, sur la même route, l'un vers l'autre.

**Au bout de combien de minutes se rencontrent-ils ?**`, answer: String(t), placeholder: 'En minutes',
      hint1: 'De combien de kilomètres se rapprochent-ils en une heure ?', hint2: r`Ils se rapprochent de $${v} + ${w} = ${v + w}$ km par heure.`,
      solution: r`En une heure, ils parcourent à eux deux $${v} + ${w} = ${v + w}$ km. Ils se rencontrent quand ils ont parcouru à eux deux $${d}$ km.

La durée est $${frac(d, v + w)}$ h, soit $${frac(d, v + w)} \times 60 = ${t}$ minutes.

**Contrôle.** En $${t}$ min, ils parcourent ${km(v * t / 60)} et ${km(w * t / 60)}, soit $${d}$ km en tout.`
    });
  };
  const melange = () => {
    let a, b, c, d, k, x; do { a = rnd(1, 5); b = rnd(1, 5); c = rnd(1, 5); d = rnd(1, 7); k = rnd(1, 6); x = a * k * d / c - b * k; } while (pgcd(a, b) > 1 || pgcd(c, d) > 1 || a === b || a * k % c || !(x > 0) || x > 30);
    return exo({
      title: 'Corriger un mélange', skill: 'Modifier un ratio en gardant une quantité fixe',
      statement: r`Un pot contient $${(a + b) * k}$ L de peinture verte : du bleu et du jaune dans le ratio $${a} : ${b}$. On veut une autre nuance, avec du bleu et du jaune dans le ratio $${c} : ${d}$.

**Combien de litres de jaune faut-il ajouter ?**`, answer: rep(x), placeholder: 'En litres',
      hint1: 'Combien y a-t-il de litres de bleu et de litres de jaune au départ ?', hint2: 'La quantité de bleu ne change pas : partez d\'elle pour calculer la nouvelle quantité de jaune.',
      solution: r`Au départ, une part vaut $${(a + b) * k} \div ${a + b} = ${k}$ L : il y a $${a * k}$ L de bleu et $${b * k}$ L de jaune.

Dans la nouvelle nuance, les $${a * k}$ L de bleu représentent $${c}$ part${c > 1 ? 's' : ''} : une part vaut $${a * k / c}$ L. Il faut donc $${d} \times ${a * k / c} = ${a * k * d / c}$ L de jaune.

On ajoute $${a * k * d / c} - ${b * k} = ${x}$ L de jaune.`
    });
  };
  const vitesseVisee = () => {
    let v, m, w; do { v = 5 * rnd(6, 20); m = 5 * rnd(6, 24); w = 1 / (2 / m - 1 / v); } while (v === m || !(w > 0) || w > 100 || Math.abs(w - Math.round(w)) > 1e-9);
    w = Math.round(w); const d = [60, 120, 180, 240, 360].find((x) => x % v === 0 && x % w === 0 && 2 * x % m === 0) || v * w / pgcd(v, w);
    if (d > 720) return vitesseVisee();
    return exo({
      title: 'Atteindre une vitesse moyenne', skill: 'Raisonner sur la durée totale d\'un trajet',
      statement: r`Un car fait l'aller entre deux villes distantes de $${d}$ km à la vitesse moyenne de $${v}$ km/h.

**À quelle vitesse moyenne doit-il faire le retour, par la même route, pour que la vitesse moyenne de l'aller-retour soit de $${m}$ km/h ?**`, answer: String(w), placeholder: 'En km/h',
      hint1: r`Combien de temps doit durer l'aller-retour, à $${m}$ km/h de moyenne ?`, hint2: 'Retirez la durée de l\'aller : il reste la durée du retour.',
      solution: r`L'aller-retour mesure $${2 * d}$ km. À $${m}$ km/h de moyenne, il dure $${frac(2 * d, m)}$ h. L'aller a duré $${frac(d, v)}$ h.

Le retour doit donc durer $${frac(2 * d, m)} - ${frac(d, v)} = ${fracTex(Math.round(d / w * 3600), 3600)}$ h, pour $${d}$ km : la vitesse est $${w}$ km/h.

**Attention.** La moyenne de $${v}$ et $${w}$ n'est pas $${m}$ : une vitesse moyenne n'est pas la moyenne des vitesses quand les distances sont égales.`
    });
  };

  // ===================================================================== crpe-06 : fonctions
  const ELEVE_06 = [
    {
      consigne: r`On demande l'image d'un nombre négatif par une fonction.`, tirer: () => [rnd(2, 6), rnd(1, 9)], texte: true, montre: ([x, b]) => `$f(x) = x^2 + ${b}$, image de $-${x}$`,
      juste: { f: ([x, b]) => x * x + b, t: 'Le carré d\'un nombre négatif est positif.' },
      regles: [
        { t: 'Il calcule le double au lieu du carré.', f: ([x, b]) => -2 * x + b, o: r`Il lit l'exposant comme un facteur. On lui fait écrire $x^2 = x \times x$.` },
        { t: 'Il garde le signe moins devant le carré.', f: ([x, b]) => -x * x + b, o: r`Il oublie les parenthèses : il calcule $-x^2$ au lieu de $(-x)^2$. On lui fait écrire les deux facteurs négatifs.` },
        { t: 'Il ajoute d\'abord, puis élève au carré.', f: ([x, b]) => (b - x) ** 2, o: 'Il n\'applique pas les priorités : la puissance se calcule avant l\'addition.' },
        { t: 'Il calcule le carré et oublie d\'ajouter le nombre.', f: ([x]) => x * x, o: 'Il s\'arrête avant la fin du calcul. On lui fait écrire l\'expression complète avant de calculer.' }
      ], piste: r`Écrivez l'expression avec des parenthèses autour du nombre négatif.`
    },
    {
      consigne: r`On demande l'antécédent d'un nombre par une fonction affine.`, tirer: () => { const a = rnd(2, 5), b = a * rnd(1, 4), x = rnd(3, 12); return [a, b, a * x + b]; }, texte: true, montre: ([a, b, y]) => r`$f(x) = ${a}x + ${b}$, antécédent de $${y}$`,
      juste: { f: ([a, b, y]) => (y - b) / a, t: r`On résout $f(x) = y$ : on soustrait, puis on divise.` },
      regles: [
        { t: 'Il calcule l\'image au lieu de l\'antécédent.', f: ([a, b, y]) => a * y + b, o: r`Il confond ce qui entre dans la machine et ce qui en sort. On lui demande : « Ce nombre, est-ce $x$ ou $f(x)$ ? »` },
        { t: 'Il ajoute la constante au lieu de la soustraire, puis divise.', f: ([a, b, y]) => (y + b) / a, o: 'Il remonte le calcul sans prendre l\'opération contraire. Une vérification en remplaçant $x$ montre l\'erreur.' },
        { t: 'Il divise d\'abord, puis soustrait la constante.', f: ([a, b, y]) => y / a - b, o: 'Il prend les bonnes opérations dans le mauvais ordre. On remonte la machine en partant de la dernière opération.' },
        { t: 'Il soustrait la constante, puis soustrait le coefficient.', f: ([a, b, y]) => y - b - a, o: r`Il lit $3x$ comme $3 + x$. On lui rappelle que la multiplication est sous-entendue.` }
      ], piste: r`Résolvez d'abord l'équation $f(x) = y$ correctement, puis cherchez l'étape modifiée.`
    }
  ];
  const AFFIRM_06 = {
    titre: 'Fonctions : juger des affirmations', sujet: 'Les fonctions sont définies pour tous les nombres, sauf indication contraire.', indice2: r`Essayez avec $f(x) = 2x$, $f(x) = x + 1$ et $f(x) = x^2$.`,
    vrais: [
      [r`Toute fonction linéaire est une fonction affine.`, r`Une fonction linéaire s'écrit $f(x) = ax$ : c'est une fonction affine $ax + b$ avec $b = 0$.`],
      [r`Un nombre peut avoir plusieurs antécédents par une même fonction.`, r`Par la fonction carré, $9$ a deux antécédents : $-3$ et $3$.`],
      [r`Si $f$ est linéaire, alors $f(2x) = 2f(x)$ pour tout nombre $x$.`, r`$a \times 2x = 2 \times ax$ : c'est la proportionnalité.`],
      [r`La courbe d'une fonction affine est une droite.`, r`C'est la droite d'équation $y = ax + b$.`],
      [r`Le point $(3 ; 7)$ est sur la courbe de $f$ si et seulement si $f(3) = 7$.`, r`Un point de la courbe a pour coordonnées $(x ; f(x))$.`],
      [r`Une fonction constante, comme $f(x) = 5$, est une fonction affine.`, r`$f(x) = 0 \times x + 5$ : c'est le cas $a = 0$.`]
    ],
    faux: [
      [r`Toute situation représentée par une droite est une situation de proportionnalité.`, r`Il faut aussi que la droite passe par l'origine. Contre-exemple : un taxi avec une prise en charge.`],
      [r`Tout nombre a au moins un antécédent par la fonction carré.`, r`Contre-exemple : $-1$ n'en a aucun, car un carré est positif ou nul.`],
      [r`Pour toute fonction affine $f$, $f(a + b) = f(a) + f(b)$.`, r`Contre-exemple : $f(x) = x + 1$ donne $f(1 + 1) = 3$, mais $f(1) + f(1) = 4$.`],
      [r`Un nombre peut avoir deux images différentes par une même fonction.`, r`Une fonction associe à chaque nombre une seule image.`],
      [r`$f(3)$ signifie « $f$ multiplié par $3$ ».`, r`$f(3)$ est l'image de $3$ par la fonction $f$.`],
      [r`Pour tracer la courbe de la fonction carré, il suffit de placer deux points.`, r`Deux points suffisent pour une droite. La courbe de la fonction carré est une parabole.`]
    ]
  };
  const PREUVES_06 = [
    () => ({
      titre: 'Ordonner une preuve : les accroissements d\'une fonction affine', sujet: r`Soit $f(x) = ax + b$. On veut démontrer que, quand $x$ augmente de $1$, $f(x)$ varie toujours de $a$.`,
      etapes: [r`On prend un nombre $x$ quelconque : son image est $f(x) = ax + b$.`, r`On calcule aussi l'image du nombre suivant : $f(x + 1) = a(x + 1) + b = ax + a + b$.`, r`On soustrait la première image de la seconde : $f(x + 1) - f(x) = (ax + a + b) - (ax + b)$.`, r`On réduit cette différence : il reste $a$.`, r`Le résultat ne dépend pas de $x$ : la variation est toujours la même, égale à $a$.`],
      retenir: r`C'est pour cela que la courbe est une droite : elle monte, ou descend, toujours du même pas, son coefficient directeur.`
    }),
    () => { const a = rnd(2, 5), b = rnd(1, 9), p = rnd(1, 4), q = p + rnd(2, 5); return {
      titre: 'Ordonner une rédaction : trouver une fonction affine', redaction: true, sujet: r`$f$ est une fonction affine telle que $f(${p}) = ${a * p + b}$ et $f(${q}) = ${a * q + b}$. On cherche $f(x)$.`,
      etapes: [r`Comme $f$ est affine, il existe deux nombres $a$ et $b$ tels que $f(x) = ax + b$.`, r`Le coefficient $a$ est le quotient des accroissements : $a = \frac{${a * q + b} - ${a * p + b}}{${q} - ${p}} = ${a}$.`, r`On remplace $a$ par cette valeur dans $f(${p}) = ${a * p + b}$ : $${a} \times ${p} + b = ${a * p + b}$.`, r`On en déduit $b = ${a * p + b} - ${a * p} = ${b}$.`, r`Donc $f(x) = ${a}x + ${b}$. On contrôle : $f(${q}) = ${a * q} + ${b} = ${a * q + b}$.`],
      retenir: r`On calcule $a$ d'abord, $b$ ensuite, et on contrôle avec la valeur qui n'a pas servi à trouver $b$.` }; },
    () => { const p = rnd(6, 9), q = p - rnd(2, 4), k = rnd(6, 20), ab = (p - q) * k; return {
      titre: 'Ordonner une rédaction : comparer deux tarifs', redaction: true, sujet: r`Tarif A : $${p}$ € la séance. Tarif B : $${ab}$ € d'abonnement, puis $${q}$ € la séance. On cherche à partir de combien de séances le tarif B est le moins cher.`,
      etapes: [r`On note $x$ le nombre de séances.`, r`Pour ce nombre de séances, on paie $${p}x$ avec A et $${q}x + ${ab}$ avec B.`, r`On compare ces deux prix : B est moins cher quand $${q}x + ${ab} < ${p}x$.`, r`On soustrait $${q}x$ aux deux membres de l'inéquation : $${ab} < ${p - q}x$.`, r`On divise par $${p - q}$ : $x > ${k}$.`, r`Le nombre de séances est entier : le tarif B est le moins cher à partir de $${k + 1}$ séances.`],
      retenir: r`Une inéquation donne « $x > ${k}$ » ; la question porte sur un nombre entier. Il faut conclure par une phrase.` }; }
  ];
  const cellule = (s) => String.fromCharCode(96) + s + String.fromCharCode(96);
  const tableurValeur = (tier) => {
    const x0 = rnd(-3, 6), pas = rnd(1, 3), a = rnd(2, 6), b = rnd(1, 9), L = tier === 1 ? 2 : rnd(4, 6), [fo, f, te] = pick([
      [(l) => `=${a}*A${l}+${b}`, (x) => a * x + b, (x) => r`${a} \times ${par(x)} + ${b}`], [(l) => `=${a}*(A${l}-${b})`, (x) => a * (x - b), (x) => r`${a} \times (${x} - ${b})`],
      [(l) => `=A${l}*A${l}+${b}`, (x) => x * x + b, (x) => r`${par(x)} \times ${par(x)} + ${b}`], [(l) => `=A${l}*(A${l}+${a})`, (x) => x * (x + a), (x) => r`${par(x)} \times (${x} + ${a})`]
    ]);
    const X = (l) => x0 + (l - 2) * pas, x = X(L), v = f(x), lignes = tier === 1 ? [2] : [2, 3, 4, 5, 6];
    return exo({
      title: tier === 1 ? 'Tableur : prévoir la valeur affichée' : 'Tableur : étirer une formule vers le bas', skill: 'Lire une formule de tableur',
      statement: `Voici une feuille de calcul. La cellule B2 contient la formule ${cellule(fo(2))}.${tier === 1 ? '' : ' On l\'étire vers le bas jusqu\'à la cellule B6.'}\n\n| | A | B |\n|:---:|:---:|:---:|\n| **1** | $x$ | $f(x)$ |\n${lignes.map((l) => `| **${l}** | $${X(l)}$ | |`).join('\n')}\n\n**Quel nombre s'affiche dans la cellule B${L} ?**`, answer: String(v), placeholder: 'Un nombre',
      hint1: tier === 1 ? 'A2 désigne le contenu de la cellule située colonne A, ligne 2.' : `Quelle formule la cellule B${L} contient-elle après l'étirement ?`, hint2: tier === 1 ? 'L\'étoile est le signe de la multiplication. Les priorités sont les mêmes qu\'en calcul à la main.' : `Quand on étire vers le bas, le numéro de ligne augmente : A2 devient A${L}.`,
      solution: `${tier === 1 ? `La cellule A2 contient $${x}$.` : `Dans B${L}, la formule devient ${cellule(fo(L))}, et la cellule A${L} contient $${x}$.`}\n\nLe tableur calcule $${te(x)} = ${v}$.`
    });
  };
  const accroissement = (tier) => {
    const a = rnd(-6, 7, [0, 1, -1]), b = rnd(-9, 9, [0]), h = rnd(3, 12), x = rnd(-3, 6), y = a * x + b;
    return tier === 1 ? exo({
      title: 'Accroissement d\'une fonction affine', skill: 'Interpréter le coefficient directeur', statement: r`Soit $f(x) = ${aff(a, b)}$. Le nombre $x$ augmente de $${h}$.

**De combien ${a > 0 ? 'augmente' : 'diminue'} $f(x)$ ?** *(nombre positif)*`, answer: String(Math.abs(a) * h), placeholder: 'Un entier',
      hint1: r`Que se passe-t-il pour $f(x)$ quand $x$ augmente de $1$ ?`, hint2: r`Quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$.`,
      solution: r`Le coefficient de $x$ est $${a}$ : quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$. Quand $x$ augmente de $${h}$, la variation est $${h}$ fois plus grande : $${h} \times ${Math.abs(a)} = ${Math.abs(a) * h}$.

Le nombre $${b}$ ne joue aucun rôle : il déplace la droite sans changer sa pente.`
    }) : exo({
      title: 'Calculer une image sans connaître la formule', skill: 'Utiliser la proportionnalité des accroissements', statement: r`$f$ est une fonction affine de coefficient directeur $${a}$, et $f(${x}) = ${y}$.

**Combien vaut $f(${x + h})$ ?**`, answer: String(y + a * h), placeholder: 'Un entier relatif',
      hint1: r`De combien $x$ augmente-t-il quand on passe de $${x}$ à $${x + h}$ ?`, hint2: r`Chaque fois que $x$ augmente de $1$, $f(x)$ varie de $${a}$.`,
      solution: r`De $${x}$ à $${x + h}$, $x$ augmente de $${h}$. $f(x)$ varie donc de $${h} \times ${par(a)} = ${a * h}$.

$f(${x + h}) = ${y} ${pm(a * h)} = ${y + a * h}$.

**Contrôle.** La formule est $f(x) = ${aff(a, b)}$ : on retrouve $f(${x + h}) = ${y + a * h}$.`
    });
  };
  const escalier = (tier) => {
    const p = [0]; let s = pick([1.5, 2, 2.5]); for (let i = 1; i <= 5; i++) { p.push(s); s = net(s + pick([1, 1.5, 2])); }
    const Y = (y) => 168 - y * 140 / p[5], X = (x) => 44 + x * 54, inv = tier > 1, k = rnd(1, 5), mn = pick([10, 20, 30, 40, 50]), entier = !inv && rnd(0, 2) === 0, bud = inv ? net(p[k] + (k < 5 ? pick([0, 0.5]) : 0)) : 0;
    const f = (x) => nb(x).replace('{,}', ',');
    const fig = svg(345, 208, `Prix d’un parking en fonction de la durée, en marches d’escalier. ${[1, 2, 3, 4, 5].map((i) => `De plus de ${i - 1} h à ${i} h compris : ${f(p[i])} euros`).join('. ')}.`,
      [1, 2, 3, 4, 5].map((i) => ln(44, Y(p[i]), X(i), Y(p[i]), C.m, 0.6, '3 4') + tx(39, Y(p[i]) + 4, f(p[i]), C.t, 'end', 12) + ln(X(i), 168, X(i), 173) + tx(X(i), 187, i, C.t, 'middle', 12) + ln(X(i - 1), Y(p[i]), X(i), Y(p[i]), C.b, 3) + `<circle cx="${X(i)}" cy="${f1(Y(p[i]))}" r="4" fill="${C.b}"/><circle cx="${X(i - 1)}" cy="${f1(Y(p[i]))}" r="3.6" fill="var(--bg-card, #ffffff)" stroke="${C.b}" stroke-width="1.6"/>`).join('') + ln(44, 168, 334, 168) + ln(44, 168, 44, 14) + tx(334, 203, 'durée (h)', C.t, 'end', 12) + tx(49, 14, 'prix (€)', C.t, 'start', 12));
    return exo({
      title: inv ? 'Graphique en escalier : durée maximale' : 'Graphique en escalier : lire un prix', skill: 'Lire une fonction représentée par des segments horizontaux',
      statement: `Le graphique donne le prix d'un parking en fonction de la durée. Un point plein appartient à la courbe, un point vide n'y appartient pas.${fig}${inv ? r`**Avec $${nb(bud)}$ €, pendant combien d'heures peut-on se garer, au maximum ?**` : r`**Combien paie-t-on pour ${entier ? `$${k}$ h` : `$${k - 1 ? `${k - 1}$ h $${mn}` : mn}$ min`} ?** *(en euros)*`}`,
      answer: inv ? String(k) : rep(p[k]), placeholder: inv ? 'Nombre d\'heures' : 'En euros', hint1: inv ? 'Repérez le budget sur l\'axe vertical.' : 'Repérez la durée sur l\'axe horizontal, puis montez jusqu\'au segment.', hint2: inv ? 'Cherchez la marche la plus haute dont le prix ne dépasse pas le budget, puis regardez où elle s\'arrête.' : 'Pour une durée entière, regardez le point plein : il donne le prix.',
      solution: inv ? r`La marche la plus haute qui ne dépasse pas $${nb(bud)}$ € est celle à $${nb(p[k])}$ €. Elle s'arrête à $${k}$ h, et son point de droite est plein : $${k}$ h est compris.

On peut se garer $${k}$ h au maximum.${k < 5 ? r` Au-delà, le prix passe à $${nb(p[k + 1])}$ €.` : ''}` : r`Cette durée est comprise entre $${k - 1}$ h (exclu) et $${k}$ h (inclus). Le segment correspondant est à la hauteur $${nb(p[k])}$ : on paie $${nb(p[k])}$ €.

**Attention.** Le prix n'est pas proportionnel à la durée : il ne change qu'aux heures pleines.`
    });
  };
  const courbes = () => {
    let a, b, c, d, x; do { a = pick([1, 2, 3, -1]); c = pick([-2, -1, 1, 0]); x = rnd(1, 4); b = rnd(-4, 5); d = a * x + b - c * x; } while (a === c || [0, 6].some((t) => [a * t + b, c * t + d].some((y) => y < -5 || y > 11)));
    const y = a * x + b, X = (u) => 36 + u * 44, Y = (v) => 196 - (v + 5) * 11.5, f = (u) => a * u + b, g = (u) => c * u + d, m = (n) => String(n).replace('-', '−');
    const fig = svg(330, 216, `Repère avec deux droites. La courbe de f passe par les points (0 ; ${b}) et (6 ; ${f(6)}). La courbe de g passe par les points (0 ; ${d}) et (6 ; ${g(6)}).`,
      Array.from({ length: 7 }, (_, i) => ln(X(i), Y(-5), X(i), Y(11), C.m, 0.45) + (i ? tx(X(i), Y(0) + 15, i, C.t, 'middle', 11) : '')).join('') + Array.from({ length: 17 }, (_, i) => i - 5).map((v) => ln(X(0), Y(v), X(6), Y(v), C.m, 0.45) + (v % 2 ? '' : tx(X(0) - 7, Y(v) + 4, m(v), C.t, 'end', 11))).join('') + ln(X(0), Y(0), X(6) + 8, Y(0)) + ln(X(0), Y(-5), X(0), Y(11) - 6)
      + ln(X(0), Y(b), X(6), Y(f(6)), C.b, 2.6) + ln(X(0), Y(d), X(6), Y(g(6)), C.r, 2.6) + tx(X(6) + 9, Y(f(6)) + 4, '<tspan font-style="italic">f</tspan>', C.b, 'start', 16) + tx(X(6) + 9, Y(g(6)) + 4, '<tspan font-style="italic">g</tspan>', C.r, 'start', 16));
    const u = rnd(0, 6), w = rnd(0, 6, [x]), P = [
      [`$f(${u}) = ${f(u)}$`, r`On lit l'ordonnée du point d'abscisse $${u}$ sur la droite de $f$.`, true], [`$f(${u}) = ${g(u)}$`, r`$f(${u}) = ${f(u)}$. Le nombre $${g(u)}$ se lit sur l'autre droite.`, f(u) === g(u)],
      [r`L'équation $f(x) = g(x)$ a pour solution $${x}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse, $${x}$.`, true], [r`L'équation $f(x) = g(x)$ a pour solution $${y}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse $${x}$, et non l'ordonnée.`, x === y],
      [r`$f(${w}) < g(${w})$`, r`Pour $x = ${w}$, on lit $f(${w}) = ${f(w)}$ et $g(${w}) = ${g(w)}$.`, f(w) < g(w)], [r`Le coefficient directeur de la droite de $g$ est $${c}$.`, r`Quand $x$ augmente de $1$, $g(x)$ varie de $${c}$.`, true],
      [r`Le coefficient directeur de la droite de $f$ est $${b}$.`, r`$${b}$ est l'ordonnée à l'origine. Le coefficient directeur est $${a}$.`, a === b], [r`La fonction $f$ est linéaire.`, b ? r`Sa droite ne passe pas par l'origine : $f(0) = ${b}$.` : r`Sa droite passe par l'origine.`, b === 0]
    ].map(([t, p, v]) => ({ t, p, v }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((q) => q.v) || new Set(ch.map((q) => q.t)).size < 4);
    return G._multiQuestion({
      titre: 'Deux droites : juger des lectures graphiques', competence: 'Lire images, solutions et coefficients sur un graphique', sujet: `Voici les courbes de deux fonctions affines $f$ et $g$.${fig}`, propositions: ch,
      indice: 'Une image se lit sur l\'axe vertical, une solution d\'équation sur l\'axe horizontal.', indice2: r`Les deux droites se coupent au point $(${x} ; ${y})$.`
    });
  };
  const tarifs = () => { let p, q, ab, F, s1, s2; do { p = rnd(6, 12); q = p - rnd(2, 5); s1 = rnd(4, 12); ab = (p - q) * s1; s2 = rnd(s1 + 4, 40); F = ab + q * s2; } while (F > 260 || q < 2); return { p, q, ab, F, s1, s2 }; };
  const texteTarifs = ({ p, q, ab, F }) => r`Une piscine propose trois tarifs :

- tarif A : $${p}$ € par entrée ;
- tarif B : un abonnement de $${ab}$ €, puis $${q}$ € par entrée ;
- tarif C : un forfait de $${F}$ €, entrées illimitées.`;
  const troisTarifs = () => {
    const t = tarifs(), n = pick([rnd(2, t.s1 - 1), rnd(t.s1 + 1, t.s2 - 1), rnd(t.s2 + 1, t.s2 + 15)]), v = [t.p * n, t.ab + t.q * n, t.F], m = Math.min(...v);
    return exo({
      title: 'Trois tarifs : payer le moins possible', skill: 'Modéliser et comparer trois fonctions', statement: `${texteTarifs(t)}\n\n**Combien paie-t-on, au minimum, pour $${n}$ entrées ?** *(en euros)*`, answer: String(m), placeholder: 'En euros',
      hint1: r`Calculez le prix de $${n}$ entrées avec chacun des trois tarifs.`, hint2: r`Avec le tarif B, on paie $${t.q} \times ${n} + ${t.ab}$.`,
      solution: r`Tarif A : $${t.p} \times ${n} = ${v[0]}$ €. Tarif B : $${t.ab} + ${t.q} \times ${n} = ${v[1]}$ €. Tarif C : $${t.F}$ €.

Le moins cher est le tarif ${'ABC'[v.indexOf(m)]} : on paie $${m}$ €.`
    });
  };
  const tarifsPlage = () => {
    const t = tarifs(), n = t.s2 - t.s1 - 1;
    return exo({
      title: 'Trois tarifs : quand choisir l\'abonnement ?', skill: 'Résoudre deux inéquations et interpréter', statement: `${texteTarifs(t)}\n\n**Pour combien de nombres d'entrées différents le tarif B est-il strictement le moins cher des trois ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Notez $x$ le nombre d'entrées et écrivez les trois prix.`, hint2: r`B doit être moins cher que A : $${t.q}x + ${t.ab} < ${t.p}x$. Il doit aussi être moins cher que C.`,
      solution: r`Pour $x$ entrées, A coûte $${t.p}x$, B coûte $${t.q}x + ${t.ab}$ et C coûte $${t.F}$.

B est moins cher que A quand $${t.ab} < ${t.p - t.q}x$, donc $x > ${t.s1}$. B est moins cher que C quand $${t.q}x < ${t.F - t.ab}$, donc $x < ${t.s2}$.

$x$ est un entier strictement compris entre $${t.s1}$ et $${t.s2}$ : de $${t.s1 + 1}$ à $${t.s2 - 1}$, il y a $${n}$ valeurs.`
    });
  };
  const intrus = () => {
    const a = rnd(-4, 6, [0, 1, -1]), b = rnd(-6, 9), xs = [rnd(-4, -1)]; while (xs.length < 5) xs.push(xs[xs.length - 1] + rnd(1, 3));
    const k = rnd(0, 4), ys = xs.map((x) => a * x + b), faux = ys[k] + pick([-1, 1, 2, -2]) * (Math.abs(a) > 1 ? 1 : 2), aff2 = ys.map((y, i) => (i === k ? faux : y)); if (aff2.filter((y) => y === faux).length > 1) return intrus();
    return exo({
      title: 'Trouver la valeur fausse d\'un tableau', skill: 'Reconnaître une fonction affine dans un tableau', statement: r`$f$ est une fonction affine. Un élève a complété son tableau de valeurs, avec **une seule erreur** dans la ligne du bas.

| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |
|:---:|${':---:|'.repeat(5)}
| $f(x)$ | ${aff2.map((y) => `$${y}$`).join(' | ')} |

**Quelle est la valeur fausse ?**`, answer: String(faux), placeholder: 'Un nombre de la ligne du bas',
      hint1: r`Pour une fonction affine, l'accroissement de $f(x)$ est proportionnel à celui de $x$. Attention, les valeurs de $x$ ne sont pas régulières.`, hint2: r`Calculez, d'une colonne à la suivante, le quotient de l'accroissement de $f(x)$ par celui de $x$. Le même quotient doit revenir.`,
      solution: r`Le coefficient directeur vaut $${a}$ : c'est le quotient obtenu avec toutes les colonnes qui ne contiennent pas l'erreur. On trouve ensuite $f(x) = ${aff(a, b)}$.

Pour $x = ${xs[k]}$, on devrait lire $${a} \times ${par(xs[k])} ${b ? pm(b) : ''} = ${ys[k]}$, et non $${faux}$. La valeur fausse est $${faux}$.`
    });
  };
  const vidange = () => {
    const a = pick([4, 5, 6, 8, 12, 15]), t1 = rnd(3, 10), t2 = t1 + rnd(3, 12), T = t2 + rnd(5, 30), V = (t) => a * (T - t);
    return exo({
      title: 'Prévoir quand une cuve sera vide', skill: 'Déterminer une fonction affine et l\'utiliser', statement: r`Une cuve se vide régulièrement. Au bout de $${t1}$ minutes, il reste $${V(t1)}$ L. Au bout de $${t2}$ minutes, il reste $${V(t2)}$ L.

**Au bout de combien de minutes, depuis le début, la cuve sera-t-elle vide ?**`, answer: String(T), placeholder: 'En minutes',
      hint1: 'Combien de litres s\'écoulent en une minute ?', hint2: r`Entre les deux mesures, $${t2 - t1}$ minutes passent et $${V(t1) - V(t2)}$ L s'écoulent.`,
      solution: r`En $${t2} - ${t1} = ${t2 - t1}$ min, il s'écoule $${V(t1)} - ${V(t2)} = ${V(t1) - V(t2)}$ L, soit $${a}$ L par minute.

Au bout de $${t2}$ min, il reste $${V(t2)}$ L : il faut encore $${V(t2)} \div ${a} = ${V(t2) / a}$ min. La cuve est vide au bout de $${t2} + ${V(t2) / a} = ${T}$ minutes.

**Avec une fonction.** Le volume restant est $V(t) = ${V(0)} - ${a}t$, et $V(${T}) = 0$.`
    });
  };
  const rectangleAire = () => {
    let a, b; do { a = rnd(3, 14); b = rnd(5, 20); } while (a >= b); const S = a + b;
    return exo({
      title: 'Retrouver un rectangle par sa fonction aire', skill: 'Modéliser une aire et chercher un antécédent', statement: r`Avec une corde de $${2 * S}$ m, on délimite un rectangle. On note $x$ sa largeur, en mètres, et $\mathcal{A}(x)$ son aire. On veut une aire de $${a * b}$ m².

**Quelle est la longueur (le plus grand côté) de ce rectangle, en mètres ?**`, answer: String(b), placeholder: 'En mètres',
      hint1: r`La largeur et la longueur ont pour somme $${S}$. Exprimez la longueur avec $x$.`, hint2: r`On cherche $x$ tel que $x(${S} - x) = ${a * b}$ : dressez un tableau de valeurs.`,
      solution: r`Le demi-périmètre est $${S}$ m : la longueur est $${S} - x$ et $\mathcal{A}(x) = x(${S} - x)$.

On cherche les antécédents de $${a * b}$ : deux nombres de somme $${S}$ et de produit $${a * b}$. Un tableau de valeurs donne $${a}$ et $${b}$, car $${a} \times ${b} = ${a * b}$ et $${a} + ${b} = ${S}$.

La largeur est $${a}$ m et la longueur $${b}$ m.`
    });
  };

  Object.assign(G, {
    // Formes communes, utilisées aussi par js/complementsCrpeB.js
    _crpeAnalyser(sujets) { return analyser(sujets); },
    _crpePrevoir(sujets) { return prevoir(sujets); },
    _crpeJuger(banque, tier) { return juger(banque, tier); },
    _crpeProcedures(o) { return procedures(o); },
    _crpeOrdonner(o) { return ordonner(o); },
    'complement_crpe-01'(tier) {
      return tire(tier, {
        1: [resteEleve, paquets, arbre], 2: [arbre, multipleProche, jusquOu, () => prevoir(ELEVE_01)],
        3: [() => analyser(ELEVE_01), () => juger(AFFIRM_01, 3), () => ordonner(pick(PREUVES_01)), contreExemple], 4: [bus, memeReste, retourne, () => juger(AFFIRM_01, 4), () => ordonner(pick(PREUVES_01))]
      });
    },
    'complement_crpe-02'(tier) {
      return tire(tier, {
        1: [combienDe, assembler, partsInegales], 2: [partsInegales, proceduresCalcul, () => prevoir(ELEVE_02)],
        3: [() => analyser(ELEVE_02), () => juger(AFFIRM_02, 3), () => ordonner(pick(PREUVES_02)), proceduresCalcul, rendreDecimal], 4: [partGlobale, aDeux, ajouterPareil, () => juger(AFFIRM_02, 4), () => ordonner(pick(PREUVES_02))]
      });
    },
    'complement_crpe-03'(tier) {
      return tire(tier, {
        1: [valAbs, ordreGrandeur, pyramide], 2: [pyramide, ordreGrandeur, virgule, () => prevoir(ELEVE_03)],
        3: [() => analyser(ELEVE_03), () => juger(AFFIRM_03, 3), () => ordonner(pick(PREUVES_03)), pyramide, doublements, entreRacines], 4: [nbChiffres, chiffreUnites, seuil, () => juger(AFFIRM_03, 4), () => ordonner(pick(PREUVES_03))]
      });
    },
    'complement_crpe-04'(tier) {
      return tire(tier, {
        1: [motifCompte, testerEgalite, balance], 2: [motifExpr, balance, perimetreL, () => prevoir(ELEVE_04)],
        3: [motifEtape, motifExprs, () => analyser(ELEVE_04), () => juger(AFFIRM_04, 3), () => ordonner(pick(PREUVES_04)())], 4: [motifCarre, parametre, signeProduit, () => juger(AFFIRM_04, 4), () => ordonner(pick(PREUVES_04)())]
      });
    },
    'complement_crpe-05'(tier) {
      return tire(tier, {
        1: [doubleDroite, quotient, ratioFraction], 2: [trajet, proceduresPrix, () => prevoir(ELEVE_05)],
        3: [() => analyser(ELEVE_05), () => juger(AFFIRM_05, 3), () => ordonner(pick(PREUVES_05)), travailPartage, trajet, proceduresPrix], 4: [croisement, melange, vitesseVisee, () => juger(AFFIRM_05, 4), () => ordonner(pick(PREUVES_05))]
      });
    },
    'complement_crpe-06'(tier) {
      return tire(tier, {
        1: [tableurValeur, accroissement, escalier], 2: [tableurValeur, accroissement, escalier, () => prevoir(ELEVE_06)],
        3: [courbes, troisTarifs, intrus, () => analyser(ELEVE_06), () => juger(AFFIRM_06, 3), () => ordonner(pick(PREUVES_06)())], 4: [tarifsPlage, vidange, rectangleAire, () => juger(AFFIRM_06, 4), () => ordonner(pick(PREUVES_06)())]
      });
    }
  });
})();

/**
 * Exercices générés supplémentaires du CRPE, crpe-07 à crpe-11 (début : js/complementsCrpe.js, à charger avant : ses formes communes servent ici).
 * README, « Aides à l'apprentissage dans l'entraînement ». Chaque méthode ['complement_' + id](palier) renvoie un exercice.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_crpeb.js, lancé par test_complements_sup.js.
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
  /** Nombre dans une figure ou un texte alternatif */
  const fig = (x) => rep(x).replace('-', '−');
  const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
  const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
  const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
  const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
  const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
  /** « = fraction simplifiée », ou rien si la fraction est irréductible */
  const simp = (a, b) => (pgcd(a, b) > 1 ? ` = ${fracTex(a, b)}` : '');
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
  const accent = String.fromCharCode(96);
  const cellule = (s) => accent + s + accent;
  const scratch = (s) => '\n\n' + accent.repeat(3) + 'scratch\n' + s + '\n' + accent.repeat(3) + '\n\n';

  // ----------------------------------------------------------------- figures
  const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
  const f1 = (x) => +x.toFixed(1);
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
  const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
  const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  /** Arc de l'angle de sommet S, entre les directions de A et de B, avec son étiquette */
  const arc = (S, A, B, R, c, lab, k = 1.75) => {
    const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
    return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
  };
  /** Angle droit de sommet S, vers A et B */
  const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };

  // ----------------------------------------------------------------- formes communes, dans js/complementsCrpe.js
  const analyser = (sujets) => G._crpeAnalyser(sujets);
  const prevoir = (sujets) => G._crpePrevoir(sujets);
  const juger = (banque, tier) => G._crpeJuger(banque, tier);
  const procedures = (o) => G._crpeProcedures(o);
  const ordonner = (o) => G._crpeOrdonner(o);

  // ===================================================================== crpe-07 : statistiques et probabilités
  const ELEVE_07 = [
    {
      consigne: 'On demande la médiane d\'une série de cinq valeurs.', texte: true, tirer: () => { const l = []; while (l.length < 5) l.push(rnd(2, 30, l)); return l; }, montre: (l) => `$${l.join('$ ; $')}$`,
      juste: { f: (l) => l.slice().sort((a, b) => a - b)[2], t: 'On range les valeurs, puis on prend celle du milieu, ici la troisième.' },
      regles: [
        { t: 'Il prend la valeur du milieu sans ranger la série.', f: (l) => l[2], o: 'Il connaît l\'idée de milieu, mais pas la première étape. On lui donne la même série dans un autre ordre : la médiane ne devrait pas changer.' },
        { t: 'Il calcule la moyenne des cinq valeurs.', f: (l) => l.reduce((a, b) => a + b) / 5, o: 'Il confond deux indicateurs. Une série avec une valeur très grande montre qu\'ils n\'ont pas le même sens.' },
        { t: 'Il calcule la moyenne de la plus petite et de la plus grande valeur.', f: (l) => (Math.min(...l) + Math.max(...l)) / 2, o: 'Il cherche le milieu de l\'intervalle, et non le milieu de la liste. On lui fait compter les valeurs de chaque côté.' },
        { t: 'Il calcule l\'écart entre la plus grande et la plus petite valeur.', f: (l) => Math.max(...l) - Math.min(...l), o: 'Il donne l\'étendue, qui mesure la dispersion et non le centre de la série.' }
      ], piste: 'Rangez la série, puis comparez la réponse à la moyenne, au milieu et à l\'étendue.'
    },
    {
      consigne: 'On demande la moyenne de deux notes qui n\'ont pas le même coefficient.', texte: true, tirer: () => [rnd(4, 20), rnd(1, 5), rnd(4, 20), rnd(1, 5)], valide: ([a, p, b, q]) => a !== b && p !== q, montre: ([a, p, b, q]) => r`$${a}$ (coefficient $${p}$) et $${b}$ (coefficient $${q}$)`,
      juste: { f: ([a, p, b, q]) => (a * p + b * q) / (p + q), t: 'On multiplie chaque note par son coefficient, puis on divise par la somme des coefficients.' },
      regles: [
        { t: 'Il fait la moyenne des deux notes, sans regarder les coefficients.', f: ([a, , b]) => (a + b) / 2, o: 'Il oublie qu\'une note de coefficient $3$ compte trois fois. On peut lui faire écrire la liste complète des notes.' },
        { t: 'Il multiplie par les coefficients, puis divise par le nombre de notes.', f: ([a, p, b, q]) => (a * p + b * q) / 2, o: 'Le numérateur est juste, mais il divise par $2$ au lieu de la somme des coefficients. Le résultat peut dépasser $20$ : c\'est un signal d\'alerte.' },
        { t: 'Il multiplie par les coefficients et oublie de diviser.', f: ([a, p, b, q]) => a * p + b * q, o: 'Il donne le total des points. Une moyenne est toujours comprise entre la plus petite et la plus grande note.' },
        { t: 'Il additionne les notes, puis divise par la somme des coefficients.', f: ([a, p, b, q]) => (a + b) / (p + q), o: 'Il n\'utilise les coefficients qu\'au dénominateur. La réponse est plus petite que les deux notes : c\'est impossible.' }
      ], piste: 'Une moyenne est comprise entre les deux notes : est-ce le cas de ses réponses ?'
    }
  ];
  const AFFIRM_07 = {
    titre: 'Statistiques et probabilités : juger des affirmations', sujet: 'Les séries sont formées de nombres.', indice2: 'Essayez avec les séries 1 ; 2 ; 9 et 5 ; 5 ; 5, un dé équilibré et une pièce équilibrée.',
    vrais: [
      [r`Si l'on ajoute $2$ à toutes les valeurs d'une série, la moyenne augmente de $2$.`, r`Avec $n$ valeurs, la somme augmente de $2n$, donc la moyenne de $2n \div n = 2$.`],
      [r`Une moyenne est toujours comprise entre la plus petite et la plus grande valeur.`, r`Si toutes les valeurs étaient remplacées par la plus grande, la moyenne serait cette plus grande valeur. De même avec la plus petite.`],
      [r`La somme des probabilités de toutes les issues d'une expérience est égale à $1$.`, r`L'événement certain a pour probabilité $1$.`],
      [r`Remplacer la plus grande valeur d'une série de cinq valeurs distinctes par une valeur encore plus grande ne change pas la médiane.`, r`La troisième valeur de la série rangée reste la même.`],
      [r`Après cinq « pile » de suite, la probabilité d'obtenir « face » avec une pièce équilibrée est toujours $\frac{1}{2}$.`, r`La pièce n'a pas de mémoire : les lancers sont indépendants.`],
      [r`La moyenne d'une série de nombres entiers peut ne pas être un nombre entier.`, r`Par exemple, la moyenne de $1$ et $2$ est $1{,}5$.`]
    ],
    faux: [
      [r`Dans toute série, la moitié des valeurs est supérieure à la moyenne.`, r`Contre-exemple : $1$, $2$ et $9$ ont pour moyenne $4$, et une seule valeur la dépasse. C'est la médiane qui partage en deux.`],
      [r`Si une classe a $12$ de moyenne et une autre $14$, la moyenne de l'ensemble des élèves est toujours $13$.`, r`Cela dépend des effectifs : avec $10$ et $30$ élèves, on trouve $540 \div 40 = 13{,}5$.`],
      [r`Avec un dé équilibré, en six lancers, on obtient toujours exactement une fois le $6$.`, r`La probabilité $\frac{1}{6}$ décrit la fréquence sur un très grand nombre de lancers.`],
      [r`Deux séries de même moyenne ont toujours la même étendue.`, r`Contre-exemple : $5 ; 5$ et $0 ; 10$ ont la même moyenne, mais des étendues $0$ et $10$.`],
      [r`En lançant deux dés équilibrés, toutes les sommes de $2$ à $12$ ont la même probabilité.`, r`$2$ s'obtient d'une seule façon, $7$ de six façons sur $36$.`],
      [r`La médiane d'une série est toujours une valeur de la série.`, r`Contre-exemple : la médiane de $1$ et $3$ est $2$.`]
    ]
  };
  const PREUVES_07 = [
    {
      titre: 'Ordonner une preuve : ajouter un même nombre à toutes les notes', sujet: r`Un professeur ajoute $k$ points à chacune des $n$ notes d'un devoir. On veut démontrer que la moyenne augmente de $k$.`,
      etapes: [
        r`On note $S$ la somme des $n$ notes avant la modification : la moyenne est $\frac{S}{n}$.`,
        r`Chacune des $n$ notes augmente de $k$, donc la somme $S$ devient $S + nk$.`,
        r`On divise cette nouvelle somme par $n$ : la nouvelle moyenne est $\frac{S + nk}{n}$.`,
        r`On sépare cette fraction en deux : $\frac{S}{n} + \frac{nk}{n} = \frac{S}{n} + k$.`,
        r`On reconnaît l'ancienne moyenne, augmentée de $k$.`
      ],
      retenir: r`En revanche, l'étendue ne change pas : le minimum et le maximum augmentent tous les deux de $k$.`
    },
    {
      titre: 'Ordonner une preuve : la moyenne de deux classes', sujet: r`Une classe de $20$ élèves a $11$ de moyenne, une autre de $30$ élèves a $14$. On veut calculer la moyenne de l'ensemble et montrer que ce n'est pas $12{,}5$.`,
      etapes: [
        r`On cherche d'abord le total des points de chaque classe : $20 \times 11 = 220$ et $30 \times 14 = 420$.`,
        r`On additionne ces deux totaux : $640$ points.`,
        r`Ces $640$ points sont répartis entre $20 + 30 = 50$ élèves.`,
        r`On divise ces deux nombres : $640 \div 50 = 12{,}8$.`,
        r`Cette moyenne n'est pas $12{,}5$ : la classe la plus nombreuse compte davantage.`
      ],
      retenir: r`On ne fait la moyenne de deux moyennes que si les effectifs sont égaux. Sinon, on revient aux totaux.`
    },
    {
      titre: 'Ordonner une preuve : au moins un « pile »', sujet: r`On lance deux fois une pièce équilibrée. On veut calculer la probabilité d'obtenir au moins une fois « pile », en passant par l'événement contraire.`,
      etapes: [
        r`On nomme $E$ l'événement « obtenir au moins une fois pile ».`,
        r`Le contraire de $E$ est « n'obtenir que des faces », c'est-à-dire face, puis face.`,
        r`Cette issue est l'une des quatre issues équiprobables de l'expérience : sa probabilité est $\frac{1}{4}$.`,
        r`Les probabilités de deux événements contraires ont pour somme $1$, donc on calcule $1 - \frac{1}{4}$.`,
        r`On conclut : la probabilité de $E$ est $\frac{3}{4}$.`
      ],
      retenir: r`« Au moins un » se traite souvent par l'événement contraire, « aucun ».`
    }
  ];
  const NOMS = ['Lina', 'Omar', 'Zoé', 'Hugo', 'Inès', 'Malo', 'Jade', 'Noé', 'Sami', 'Rose'];
  const tableurStat = () => {
    const [titre, lo, hi] = pick([['Livres lus', 1, 15], ['Points', 5, 40], ['Taille du plant (cm)', 8, 60], ['Tours de piste', 2, 18]]), v = Array.from({ length: 5 }, () => rnd(lo, hi)), noms = G.shuffle(NOMS.slice()).slice(0, 5), s = (l) => l.reduce((a, b) => a + b, 0);
    const [f, val, ex] = pick([
      ['=SOMME(B2:B6)', s(v), r`On additionne les cinq valeurs : $${v.join(' + ')} = ${s(v)}$.`], ['=MOYENNE(B2:B6)', s(v) / 5, r`On additionne les cinq valeurs, puis on divise par $5$ : $${s(v)} \div 5 = ${nb(s(v) / 5)}$.`],
      ['=SOMME(B3:B5)', s(v.slice(1, 4)), r`Seules les cellules B3, B4 et B5 comptent : $${v.slice(1, 4).join(' + ')} = ${s(v.slice(1, 4))}$.`], ['=MAX(B2:B6)-MIN(B2:B6)', Math.max(...v) - Math.min(...v), r`On soustrait la plus petite valeur de la plus grande : $${Math.max(...v)} - ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)}$. C'est l'étendue de la série.`],
      ['=MOYENNE(B2;B6)', (v[0] + v[4]) / 2, r`Avec un point-virgule, on ne prend que les deux cellules B2 et B6 : $(${v[0]} + ${v[4]}) \div 2 = ${nb((v[0] + v[4]) / 2)}$. Les deux points auraient désigné toute la plage.`]
    ]);
    return exo({
      title: 'Tableur : SOMME, MOYENNE, MAX et MIN', skill: 'Lire une fonction statistique du tableur',
      statement: `Voici une feuille de calcul.\n\n| | A | B |\n|:---:|:---|:---:|\n| **1** | Élève | ${titre} |\n${v.map((x, i) => `| **${i + 2}** | ${noms[i]} | $${x}$ |`).join('\n')}\n\nDans la cellule B7, on écrit ${cellule(f)}.\n\n**Quel nombre s'affiche ?**`, answer: rep(val), placeholder: 'Un nombre',
      hint1: 'Entourez d\'abord les cellules concernées par la formule.', hint2: '« B2:B6 » désigne toutes les cellules de B2 à B6. « B2;B6 » désigne seulement ces deux cellules.', solution: ex
    });
  };
  const etirer = () => {
    const cols = ['Lundi', 'Mardi', 'Jeudi'], T = Array.from({ length: 4 }, () => cols.map(() => rnd(8, 60))), noms = G.shuffle(['CP', 'CE1', 'CE2', 'CM1', 'CM2']).slice(0, 4), j = rnd(1, 2), L = 'BCD', col = (k) => T.map((l) => l[k]), s = col(j).reduce((a, b) => a + b, 0), m = rnd(0, 2);
    const f = [`=SOMME(B2:B5)`, `=B2+B3-B5`, `=MOYENNE(B2:B5)`][m], v = [s, T[0][j] + T[1][j] - T[3][j], s / 4][m];
    if (v < 0) return etirer();
    return exo({
      title: 'Tableur : étirer une formule vers la droite', skill: 'Prévoir l\'effet de la recopie d\'une formule',
      statement: `Voici le nombre de repas servis à la cantine.\n\n| | A | B | C | D |\n|:---:|:---:|:---:|:---:|:---:|\n| **1** | Classe | ${cols.join(' | ')} |\n${T.map((l, i) => `| **${i + 2}** | ${noms[i]} | ${l.map((x) => `$${x}$`).join(' | ')} |`).join('\n')}\n\nDans la cellule B6, on écrit ${cellule(f)}. On étire cette formule vers la droite, jusqu'à D6.\n\n**Quel nombre s'affiche dans la cellule ${L[j]}6 ?**`, answer: rep(v), placeholder: 'Un nombre',
      hint1: `Écrivez la formule que contient la cellule ${L[j]}6.`, hint2: 'Quand on étire vers la droite, les lettres des colonnes avancent et les numéros de ligne ne changent pas.',
      solution: `Dans ${L[j]}6, la formule devient ${cellule(f.replace(/B/g, L[j]))}. ` + [r`On calcule $${col(j).join(' + ')} = ${s}$.`, r`On calcule $${T[0][j]} + ${T[1][j]} - ${T[3][j]} = ${v}$.`, r`On calcule $(${col(j).join(' + ')}) \div 4 = ${nb(v)}$.`][m]
    });
  };
  const croise = () => { const [l, c] = pick([[['Filles', 'Garçons'], ['Football', 'Danse', 'Judo']], [['CM1', 'CM2'], ['À pied', 'En car', 'En voiture']], [['Matin', 'Soir'], ['Adultes', 'Enfants', 'Groupes']]]); return { l, c, t: l.map(() => c.map(() => rnd(4, 38))) }; };
  const tabCroise = ({ l, c, t }, voir) => {
    const s = (a) => a.reduce((x, y) => x + y, 0), M = t.map((x) => x.concat(s(x))); M.push(M[0].map((x, j) => x + M[1][j]));
    return { M, md: `| | ${c.join(' | ')} | Total |\n|:---|:---:|:---:|:---:|:---:|\n${M.map((x, i) => `| ${i < 2 ? l[i] : 'Total'} | ${x.map((v, j) => (voir(i, j) ? `$${v}$` : voir(i, j) === null ? '**?**' : '')).join(' | ')} |`).join('\n')}` };
  };
  const croiseTrou = () => {
    const d = croise(), i = rnd(0, 1), j = rnd(0, 2), k = pick([0, 1, 2].filter((x) => x !== j)), mode = rnd(0, 1);
    // Mode 1 : une seconde case de la ligne est effacée ; il faut d'abord la retrouver par sa colonne
    const { M, md } = tabCroise(d, (a, b) => (a === i && b === j ? null : !(mode && ((a === i && b === k) || (a === 1 - i && b === j)))));
    const v = M[i][j], autre = M[1 - i][k], tot = M[2][k];
    return exo({
      title: 'Compléter un tableau croisé', skill: 'Utiliser les totaux d\'un tableau à double entrée', statement: `Le tableau croise deux renseignements. Certaines cases sont effacées.\n\n${md}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'Cherchez une ligne ou une colonne où il ne manque qu\'un nombre.', hint2: 'Le total d\'une ligne ou d\'une colonne est la somme de ses cases.',
      solution: mode ? r`Colonne « ${d.c[k]} » : $${tot} - ${autre} = ${M[i][k]}$. Puis, sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.` : r`Sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.

**Contrôle.** Colonne « ${d.c[j]} » : $${M[0][j]} + ${M[1][j]} = ${M[2][j]}$.`
    });
  };
  const croiseProba = () => {
    const d = croise(), { M, md } = tabCroise(d, () => true), i = rnd(0, 1), j = rnd(0, 2), N = M[2][3], A = `« ${d.l[i]} »`, B = `« ${d.c[j]} »`;
    const [q, n, t, ex] = pick([
      [`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte à la fois ${A} et ${B} ?**`, M[i][j], N, `La case qui croise ${A} et ${B} contient $${M[i][j]}$, sur un total général de $${N}$.`],
      [`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte ${A} ou ${B} (ou les deux) ?**`, M[i][3] + M[2][j] - M[i][j], N, `On ajoute les deux totaux et on retire la case commune, comptée deux fois : $${M[i][3]} + ${M[2][j]} - ${M[i][j]} = ${M[i][3] + M[2][j] - M[i][j]}$, sur un total général de $${N}$.`],
      [`On choisit au hasard une fiche **parmi celles qui portent ${A}**. **Quelle est la probabilité qu'elle porte ${B} ?**`, M[i][j], M[i][3], `On ne regarde que la ligne ${A} : son total est $${M[i][3]}$, et la case ${B} contient $${M[i][j]}$.`],
      [`On choisit au hasard une fiche **parmi celles qui portent ${B}**. **Quelle est la probabilité qu'elle porte ${A} ?**`, M[i][j], M[2][j], `On ne regarde que la colonne ${B} : son total est $${M[2][j]}$, et la case ${A} contient $${M[i][j]}$.`]
    ]);
    return exo({
      title: 'Probabilité dans un tableau croisé', skill: 'Choisir le bon total pour une probabilité', statement: `Pour une enquête, chaque personne a rempli une fiche. Le tableau donne le nombre de fiches.\n\n${md}\n\n${q} *(fraction)*`, answer: fracRep(n, t), placeholder: 'Ex. : 3/20',
      hint1: 'Parmi quelles fiches fait-on le tirage ? Leur nombre est le dénominateur.', hint2: 'Relisez la question : « et », « ou » et « parmi » ne désignent pas les mêmes cases.', solution: r`${ex}

La probabilité est $${frac(n, t)}${simp(n, t)}$.`
    });
  };
  /** Boîtes à moustaches l'une sous l'autre : séries [min, Q1, médiane, Q3, max] entre 0 et 20 */
  const boites = (L, noms) => {
    const X = (v) => 66 + v * 13, h = 30 + L.length * 46;
    return svg(345, h + 26, L.map((b, i) => `Boîte à moustaches ${noms[i]} : minimum ${b[0]}, premier quartile ${b[1]}, médiane ${b[2]}, troisième quartile ${b[3]}, maximum ${b[4]}`).join('. ') + '. Axe gradué de 0 à 20.',
      Array.from({ length: 21 }, (_, v) => ln(X(v), 14, X(v), h, C.m, v % 5 ? 0.3 : 0.8) + (v % 2 ? '' : tx(X(v), h + 17, v, C.t, 'middle', 12))).join('') + ln(X(0), h, X(20), h)
      + L.map((b, i) => { const y = 38 + i * 46, c = [C.b, C.o][i]; return tx(6, y + 5, noms[i], c, 'start', 13) + ln(X(b[0]), y, X(b[1]), y, c, 2) + ln(X(b[3]), y, X(b[4]), y, c, 2) + ln(X(b[0]), y - 8, X(b[0]), y + 8, c, 2) + ln(X(b[4]), y - 8, X(b[4]), y + 8, c, 2) + po([[X(b[1]), y - 13], [X(b[3]), y - 13], [X(b[3]), y + 13], [X(b[1]), y + 13]], c, c, 0.16, 2) + ln(X(b[2]), y - 13, X(b[2]), y + 13, c, 3); }).join(''));
  };
  const serie = () => { let b; do { b = Array.from({ length: 5 }, () => rnd(1, 20)).sort((x, y) => x - y); } while (b.some((v, i) => i && v - b[i - 1] < 1)); return b; };
  const boiteLire = (tier) => {
    const b = serie(), n = 20 * rnd(2, 12), [q, v, s, h] = tier === 1 ? pick([
      ['**Quelle est la médiane de la série ?**', b[2], r`La médiane est repérée par le trait épais à l'intérieur de la boîte : $${b[2]}$.`, 'La médiane est le trait placé à l\'intérieur de la boîte.'],
      ['**Quelle est l\'étendue de la série ?**', b[4] - b[0], r`L'étendue est la différence entre le maximum et le minimum, les bouts des moustaches : $${b[4]} - ${b[0]} = ${b[4] - b[0]}$.`, 'L\'étendue va d\'un bout à l\'autre des moustaches.'],
      ['**Quel est l\'écart interquartile de la série ?**', b[3] - b[1], r`C'est la longueur de la boîte : $Q_3 - Q_1 = ${b[3]} - ${b[1]} = ${b[3] - b[1]}$.`, r`L'écart interquartile est $Q_3 - Q_1$ : la longueur de la boîte.`]
    ]) : pick([
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[1]}$ ?**`, n / 4, r`$${b[1]}$ est le premier quartile : au moins un quart des notes lui sont inférieures ou égales. $${n} \div 4 = ${n / 4}$.`, r`$${b[1]}$ est le premier quartile.`],
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[2]}$ ?**`, n / 2, r`$${b[2]}$ est la médiane : au moins la moitié des notes lui sont inférieures ou égales. $${n} \div 2 = ${n / 2}$.`, r`$${b[2]}$ est la médiane.`],
      [r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[3]}$ ?**`, n * 3 / 4, r`$${b[3]}$ est le troisième quartile : au moins les trois quarts des notes lui sont inférieures ou égales. $${frac(3, 4)} \times ${n} = ${n * 3 / 4}$.`, r`$${b[3]}$ est le troisième quartile.`]
    ]);
    return exo({ title: tier === 1 ? 'Lire une boîte à moustaches' : 'Boîte à moustaches : combien de valeurs ?', skill: 'Interpréter une boîte à moustaches', statement: `Le diagramme résume une série de notes sur $20$.${boites([b], ['Notes'])}${q}`, answer: String(v), placeholder: 'Un entier', hint1: 'Repérez, de gauche à droite : le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.', hint2: h, solution: s });
  };
  const deuxBoites = () => {
    let a, b; do { a = serie(); b = serie(); } while (a[2] === b[2] || a[3] - a[1] === b[3] - b[1] || a[4] - a[0] === b[4] - b[0] || a[1] === b[1] || a[3] === b[2]);
    const e = (x) => x[4] - x[0], q = (x) => x[3] - x[1], P = [
      ['La classe A a la médiane la plus grande.', a[2] > b[2], r`Médianes : $${a[2]}$ pour A et $${b[2]}$ pour B.`], ['L\'étendue est plus grande dans la classe A.', e(a) > e(b), r`Étendues : $${e(a)}$ pour A et $${e(b)}$ pour B.`],
      ['L\'écart interquartile est plus grand dans la classe B.', q(b) > q(a), r`Écarts interquartiles : $${q(a)}$ pour A et $${q(b)}$ pour B.`], [r`Dans la classe A, au moins la moitié des notes sont supérieures ou égales à $${b[2]}$.`, a[2] >= b[2], a[2] >= b[2] ? r`La médiane de A est $${a[2]}$, donc au moins la moitié des notes atteignent $${a[2]}$, et $${a[2]} \geq ${b[2]}$.` : null],
      [r`Dans la classe B, au moins trois quarts des notes sont supérieures ou égales à $${b[1]}$.`, true, r`$${b[1]}$ est le premier quartile de B.`], ['La meilleure note de B est supérieure à la meilleure note de A.', b[4] > a[4], r`Maximums : $${a[4]}$ pour A et $${b[4]}$ pour B.`],
      [r`Dans la classe A, trois quarts des notes sont strictement supérieures à $${a[3]}$.`, false, r`$${a[3]}$ est le troisième quartile : au moins trois quarts des notes lui sont inférieures ou égales.`]
    ].filter((p) => p[2]).map(([t, v, p]) => ({ t, v, p }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((p) => p.v) || ch.every((p) => p.v));
    return G._multiQuestion({
      titre: 'Comparer deux classes avec des boîtes à moustaches', competence: 'Comparer deux séries par leur position et leur dispersion', sujet: `Deux classes ont passé la même évaluation, notée sur $20$.${boites([a, b], ['A', 'B'])}`, propositions: ch,
      indice: 'Écrivez les cinq nombres lus sur chaque diagramme avant de juger.', indice2: 'La boîte contient au moins la moitié des valeurs. Le trait à l\'intérieur est la médiane, et non la moyenne.'
    });
  };
  const formuleFixe = () => {
    const h = rnd(0, 1), v = Array.from({ length: 4 }, () => 5 * rnd(1, 12)), s = v.reduce((a, b) => a + b, 0), cats = pick([['Pomme', 'Poire', 'Kiwi', 'Banane'], ['Vélo', 'Marche', 'Bus', 'Voiture'], ['Roman', 'BD', 'Conte', 'Album']]);
    const tab = h ? `| | A | B | C | D | E | F |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| **1** | Choix | ${cats.join(' | ')} | Total |\n| **2** | Effectif | ${v.map((x) => `$${x}$`).join(' | ')} | $${s}$ |\n| **3** | Fréquence | | | | | |` : `| | A | B | C |\n|:---:|:---:|:---:|:---:|\n| **1** | Choix | Effectif | Fréquence |\n${v.map((x, i) => `| **${i + 2}** | ${cats[i]} | $${x}$ | |`).join('\n')}\n| **6** | Total | $${s}$ | |`;
    const o = h ? ['=B2/$F2', '=B2/F2', '=B2/F$2', '=$B2/$F2'] : ['=B2/B$6', '=B2/B6', '=B2/$B6', '=B$2/B$6'];
    return qcm({
      title: 'Tableur : fixer une cellule avec le symbole dollar', skill: 'Distinguer référence relative et référence absolue',
      statement: `Voici une feuille de calcul.\n\n${tab}\n\nOn veut calculer toutes les fréquences avec une seule formule, écrite dans la cellule ${h ? 'B3, puis étirée vers la droite jusqu\'à E3' : 'C2, puis étirée vers le bas jusqu\'à C5'}.\n\n**Quelle formule convient ?**`, options: o.map(cellule),
      explanations: ['', `Dans la cellule suivante, cette formule devient ${cellule(h ? '=C2/G2' : '=B3/B7')}. Que contient la cellule ${h ? 'G2' : 'B7'} ?`,
        `Dans la cellule suivante, cette formule devient ${cellule(h ? '=C2/G$2' : '=B3/$B7')}. Le symbole ${cellule('$')} fixe-t-il ce qui change quand on étire vers ${h ? 'la droite' : 'le bas'} ?`,
        `Ici, le symbole ${cellule("$")} fixe aussi l'effectif : la formule ne change pas quand on l'étire, et toutes les fréquences seraient égales. Quel nombre doit changer à chaque recopie ?`],
      hint1: 'Écrivez la formule obtenue dans la cellule suivante, pour chaque proposition.', hint2: `Le symbole ${cellule('$')} fixe ce qui est écrit juste après lui : une colonne ou une ligne. Quand on étire vers ${h ? 'la droite, ce sont les lettres' : 'le bas, ce sont les numéros de ligne'} qui changent.`,
      solution: `La formule ${cellule(o[0])} convient. L'effectif change à chaque recopie, mais le total doit rester le même : il faut fixer ${h ? 'la colonne F' : 'la ligne 6'}.\n\nAvec ${cellule(o[1])}, ${h ? 'la cellule C3 contiendrait ' + cellule('=C2/G2') : 'la cellule C3 contiendrait ' + cellule('=B3/B7')} : la cellule du total est vide à cet endroit, et le tableur signale une division par zéro. ${cellule(o[2])} a le même défaut, car le symbole ne fixe pas ce qui change. ${cellule(o[3])} donne partout la même fréquence, puisque l'effectif est fixé lui aussi.`
    });
  };
  const noteCorrigee = () => {
    const n = pick([20, 24, 25, 30, 32, 40]), m = rnd(16, 28) / 2, a = rnd(2, 9), b = a + pick([4, 5, 6, 8, 10].filter((d) => Number.isInteger(d / n * 1000))), v = net(m + (b - a) / n);
    return exo({
      title: 'Corriger une note mal saisie', skill: 'Raisonner sur le total des valeurs', statement: r`La moyenne d'un groupe de $${n}$ élèves est $${nb(m)}$. Le professeur s'aperçoit qu'il a saisi $${a}$ au lieu de $${b}$ pour un élève.

**Quelle est la moyenne corrigée ?** *(valeur exacte)*`, answer: rep(v), placeholder: 'Un nombre décimal',
      hint1: 'De combien le total des points augmente-t-il ?', hint2: r`L'erreur de $${b - a}$ points se partage entre les $${n}$ élèves.`,
      solution: r`Le total des points augmente de $${b} - ${a} = ${b - a}$. La moyenne augmente donc de $${b - a} \div ${n} = ${nb((b - a) / n)}$.

La moyenne corrigée est $${nb(m)} + ${nb((b - a) / n)} = ${nb(v)}$.

**Contrôle.** $${n} \times ${nb(m)} + ${b - a} = ${nb(n * m + b - a)}$, et $${nb(n * m + b - a)} \div ${n} = ${nb(v)}$.`
    });
  };
  const croisePourcent = () => {
    let N, p, q, t, a, b; do { N = 100 * rnd(2, 8); p = 5 * rnd(6, 16); q = 5 * rnd(2, 16); t = 5 * rnd(2, 16); a = N * p * q / 1e4; b = N * (100 - p) * t / 1e4; } while (!Number.isInteger(a) || !Number.isInteger(b) || q === t);
    return exo({
      title: 'Des pourcentages au tableau croisé', skill: 'Organiser des données pour calculer une probabilité', statement: r`Dans une école de $${N}$ élèves, $${p}\,\%$ mangent à la cantine. Parmi ceux qui mangent à la cantine, $${q}\,\%$ viennent en car. Parmi les autres, $${t}\,\%$ viennent en car.

On choisit au hasard un élève **qui vient en car**. **Quelle est la probabilité qu'il mange à la cantine ?** *(fraction)*`, answer: fracRep(a, a + b), placeholder: 'Ex. : 3/20',
      hint1: 'Construisez un tableau croisé d\'effectifs : cantine ou non, car ou non.', hint2: 'Le tirage se fait seulement parmi les élèves qui viennent en car : leur nombre est le dénominateur.',
      solution: r`Cantine : $${N * p / 100}$ élèves, dont $${N * p / 100} \times ${nb(q / 100)} = ${a}$ viennent en car. Autres : $${N - N * p / 100}$ élèves, dont $${N - N * p / 100} \times ${nb(t / 100)} = ${b}$ viennent en car.

| | Cantine | Pas de cantine | Total |
|:---|:---:|:---:|:---:|
| En car | $${a}$ | $${b}$ | $${a + b}$ |
| Autrement | $${N * p / 100 - a}$ | $${N - N * p / 100 - b}$ | $${N - a - b}$ |
| Total | $${N * p / 100}$ | $${N - N * p / 100}$ | $${N}$ |

Parmi les $${a + b}$ élèves qui viennent en car, $${a}$ mangent à la cantine : la probabilité est $${frac(a, a + b)}${simp(a, a + b)}$.`
    });
  };
  const effectifInconnu = () => {
    let n, m1, m2, m, x; do { n = rnd(12, 30); m1 = rnd(18, 30) / 2; m2 = rnd(18, 32) / 2; m = rnd(Math.min(m1, m2) * 5 + 1, Math.max(m1, m2) * 5 - 1) / 5; x = n * (m - m1) / (m2 - m); } while (m1 === m2 || Math.abs(x - Math.round(x)) > 1e-9 || x < 8 || x > 35); x = Math.round(x);
    return exo({
      title: 'Retrouver un effectif à partir des moyennes', skill: 'Mettre en équation un problème de moyennes', statement: r`Une classe de $${n}$ élèves a pour moyenne $${nb(m1)}$. Une autre classe a pour moyenne $${nb(m2)}$. La moyenne de l'ensemble des élèves des deux classes est $${nb(m)}$.

**Combien y a-t-il d'élèves dans la seconde classe ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: r`Notez $x$ l'effectif cherché et écrivez le total des points de chaque classe.`, hint2: r`$${n} \times ${nb(m1)} + ${nb(m2)} \times x = ${nb(m)} \times (${n} + x)$.`,
      solution: r`Avec $x$ élèves dans la seconde classe, le total des points est $${nb(n * m1)} + ${nb(m2)} \times x$. C'est aussi $${nb(m)} \times (${n} + x) = ${nb(n * m)} + ${nb(m)} \times x$.

On obtient $${nb(Math.abs(m2 - m))} \times x = ${nb(Math.abs(n * (m - m1)))}$, donc $x = ${x}$.

**Autre idée.** L'écart à la moyenne se compense : $${n} \times ${nb(Math.abs(m - m1))} = ${nb(n * Math.abs(m - m1))}$ d'un côté, $${x} \times ${nb(Math.abs(m2 - m))} = ${nb(x * Math.abs(m2 - m))}$ de l'autre.`
    });
  };
  const deuxBoules = () => {
    const a = rnd(2, 7), b = rnd(2, 7, [a]), n = a + b, f = a * (a - 1) + b * (b - 1), [x, y] = pick([['rouges', 'vertes'], ['noires', 'blanches'], ['bleues', 'jaunes']]);
    return exo({
      title: 'Deux tirages sans remise : même couleur', skill: 'Traiter une expérience à deux épreuves', statement: r`Un sac contient $${a}$ boules ${x} et $${b}$ boules ${y}, indiscernables au toucher. On tire une boule, on la garde, puis on en tire une seconde.

**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** *(fraction)*`, answer: fracRep(f, n * (n - 1)), placeholder: 'Ex. : 7/15',
      hint1: 'Combien reste-t-il de boules dans le sac au second tirage ?', hint2: 'Construisez un arbre, puis ajoutez les probabilités des deux chemins qui conviennent.',
      solution: r`Au premier tirage, il y a $${n}$ boules ; au second, il en reste $${n - 1}$.

Deux ${x} : $${frac(a, n)} \times ${frac(a - 1, n - 1)} = ${frac(a * (a - 1), n * (n - 1))}$. Deux ${y} : $${frac(b, n)} \times ${frac(b - 1, n - 1)} = ${frac(b * (b - 1), n * (n - 1))}$.

La probabilité cherchée est la somme : $${frac(f, n * (n - 1))}${simp(f, n * (n - 1))}$.`
    });
  };

  // ===================================================================== crpe-08 : grandeurs et mesures
  const ELEVE_08 = [
    {
      consigne: 'On demande de convertir une aire en décimètres carrés.', texte: true, decimal: true, tirer: () => rnd(11, 99, [20, 30, 40, 50, 60, 70, 80, 90]) / pick([1, 10]), montre: (n) => r`$${nb(n)}$ m²`,
      juste: { f: (n) => net(n * 100), t: 'Un carré de $1$ m de côté contient $10 \\times 10 = 100$ carrés de $1$ dm de côté.' },
      regles: [
        { t: 'Il multiplie par 10, comme pour des longueurs.', f: (n) => net(n * 10), o: 'Il applique aux aires le tableau des longueurs. On peut construire au sol un mètre carré et le recouvrir de carrés de 1 dm de côté.' },
        { t: 'Il multiplie par 1 000, comme pour des volumes.', f: (n) => net(n * 1000), o: 'Il confond l\'aire et le volume. On lui fait dessiner l\'unité : un carré, et non un cube.' },
        { t: 'Il divise par 100 au lieu de multiplier.', f: (n) => net(n / 100), o: 'Le nombre 100 est juste, mais pas le sens. Avec une unité plus petite, il en faut davantage.' },
        { t: 'Il multiplie par 10 000 et obtient en fait des centimètres carrés.', f: (n) => net(n * 10000), o: 'Il se trompe d\'unité d\'arrivée. On lui fait placer les unités dans l\'ordre : m², dm², cm².' }
      ], piste: 'Par quel nombre l\'élève a-t-il multiplié, ou divisé ?'
    },
    {
      consigne: 'On demande l\'aire d\'un triangle, en centimètres carrés.', texte: true, tirer: () => [rnd(3, 16), rnd(3, 16)], valide: ([b, h]) => b !== h, montre: ([b, h]) => r`base de $${b}$ cm, hauteur relative à cette base de $${h}$ cm`,
      juste: { f: ([b, h]) => b * h / 2, t: 'Le triangle est la moitié d\'un parallélogramme de même base et de même hauteur.' },
      regles: [
        { t: 'Il multiplie la base par la hauteur et oublie de diviser par 2.', f: ([b, h]) => b * h, o: 'Il calcule l\'aire du parallélogramme. On lui fait découper un rectangle le long d\'une diagonale.' },
        { t: 'Il additionne la base et la hauteur.', f: ([b, h]) => b + h, o: 'Il combine les longueurs comme pour un périmètre. On lui fait compter des carreaux.' },
        { t: 'Il additionne la base et la hauteur, puis divise par 2.', f: ([b, h]) => (b + h) / 2, o: 'Il a retenu la division par 2, mais pas le produit. Un triangle rectangle dessiné sur un quadrillage redonne du sens à la formule.' },
        { t: 'Il multiplie la base par la hauteur, puis multiplie par 2.', f: ([b, h]) => 2 * b * h, o: 'Il sait que le nombre 2 intervient, mais inverse son rôle. On compare le triangle au rectangle qui le contient : son aire est plus petite.' }
      ], piste: r`Comparez sa réponse au produit $b \times h$ et à la somme $b + h$.`
    }
  ];
  const AFFIRM_08 = {
    titre: 'Grandeurs et mesures : juger des affirmations', sujet: 'Les longueurs sont données dans la même unité.', indice2: 'Comparez un carré de côté 4 et un rectangle de 1 sur 7. Pour les conversions, dessinez l\'unité.',
    vrais: [
      [r`Si l'on double toutes les longueurs d'un rectangle, son aire est multipliée par $4$.`, r`$2L \times 2l = 4 \times L \times l$.`],
      [r`Si l'on triple toutes les arêtes d'un cube, son volume est multiplié par $27$.`, r`$(3a)^3 = 27a^3$.`],
      [r`Un litre est le volume d'un cube de $10$ cm d'arête.`, r`$1$ L $= 1$ dm³, et $1$ dm $= 10$ cm.`],
      [r`Deux triangles de même base et de même hauteur ont la même aire.`, r`L'aire ne dépend que de la base et de la hauteur : $\frac{b \times h}{2}$.`],
      [r`Quand on enlève un petit carré dans un coin d'un rectangle, le périmètre ne change pas.`, r`Les deux côtés du carré enlevés sont remplacés par deux côtés de même longueur.`],
      [r`$1$ m³ contient $1\,000$ L.`, r`$1$ m³ $= 10 \times 10 \times 10$ dm³ $= 1\,000$ dm³.`]
    ],
    faux: [
      [r`Deux figures de même périmètre ont toujours la même aire.`, r`Contre-exemple : un carré de côté $4$ et un rectangle de $1$ sur $7$ ont pour périmètre $16$, mais pour aires $16$ et $7$.`],
      [r`Si l'on augmente le périmètre d'un rectangle, son aire augmente toujours.`, r`Contre-exemple : on passe d'un carré de côté $4$ (périmètre $16$, aire $16$) à un rectangle de $1$ sur $9$ (périmètre $20$, aire $9$).`],
      [r`$1$ m² est égal à $100$ cm².`, r`$1$ m² $= 100 \times 100$ cm² $= 10\,000$ cm².`],
      [r`Si l'on double le rayon d'un cylindre sans changer sa hauteur, son volume double.`, r`Le rayon est au carré dans la formule : le volume est multiplié par $4$.`],
      [r`Pour calculer l'aire d'un parallélogramme, on multiplie les longueurs de deux côtés consécutifs.`, r`On multiplie un côté par la hauteur relative à ce côté. Cela ne marche avec deux côtés que pour un rectangle.`],
      [r`$1{,}5$ h est égal à $1$ h $50$ min.`, r`$0{,}5$ h est une demi-heure : $1{,}5$ h $= 1$ h $30$ min.`]
    ]
  };
  const PREUVES_08 = [
    {
      titre: 'Ordonner une preuve : l\'aire d\'un triangle', sujet: r`$ABC$ est un triangle dont les angles en $B$ et en $C$ sont aigus. On veut démontrer que son aire est $\frac{BC \times AH}{2}$, où $H$ est le pied de la hauteur issue de $A$.`,
      etapes: [
        r`La hauteur $[AH]$ coupe le triangle $ABC$ en deux triangles rectangles, $ABH$ et $ACH$.`,
        r`Chacun de ces triangles rectangles est la moitié d'un rectangle dont $[AH]$ est un côté : leurs aires sont $\frac{BH \times AH}{2}$ et $\frac{HC \times AH}{2}$.`,
        r`On additionne ces deux aires : $\frac{BH \times AH}{2} + \frac{HC \times AH}{2}$.`,
        r`On met $AH$ en facteur dans cette somme : $\frac{(BH + HC) \times AH}{2}$.`,
        r`Comme $H$ est entre $B$ et $C$, la parenthèse vaut $BC$ : l'aire est $\frac{BC \times AH}{2}$.`
      ],
      retenir: r`Si un des angles de la base est obtus, le pied de la hauteur est à l'extérieur : on soustrait les aires au lieu de les additionner.`
    },
    {
      titre: 'Ordonner une preuve : l\'aire d\'un trapèze', sujet: r`Un trapèze a pour bases $a$ et $b$, et pour hauteur $h$. On veut démontrer que son aire est $\frac{(a + b) \times h}{2}$.`,
      etapes: [
        r`On trace un second trapèze, superposable au premier, et on le retourne d'un demi-tour.`,
        r`On accole ces deux trapèzes le long d'un côté non parallèle : on obtient un parallélogramme.`,
        r`La base de ce parallélogramme mesure $a + b$, et sa hauteur est celle du trapèze, $h$.`,
        r`Son aire est donc $(a + b) \times h$.`,
        r`Le trapèze occupe la moitié de cette aire : $\frac{(a + b) \times h}{2}$.`
      ],
      retenir: r`Doubler une figure pour en obtenir une plus simple : la même idée explique l'aire du triangle.`
    },
    {
      titre: 'Ordonner une preuve : agrandir un cylindre', sujet: r`On multiplie par $k$ le rayon $r$ et la hauteur $h$ d'un cylindre. On veut démontrer que son volume est multiplié par $k^3$.`,
      etapes: [
        r`Le volume du cylindre de départ est $V = \pi \times r^2 \times h$.`,
        r`Après l'agrandissement, le rayon mesure $kr$ et la hauteur $kh$.`,
        r`On remplace par ces deux longueurs dans la formule : $V' = \pi \times (kr)^2 \times kh$.`,
        r`On développe le carré : $V' = \pi \times k^2 \times r^2 \times k \times h$.`,
        r`On regroupe les facteurs $k$ : $V' = k^3 \times \pi \times r^2 \times h = k^3 \times V$.`
      ],
      retenir: r`Un volume est un produit de trois longueurs, chacune multipliée par $k$ : d'où $k^3$. Une aire est multipliée par $k^2$.`
    }
  ];
  const paralleloInutile = () => {
    let b, h, k, d; do { b = rnd(6, 14); h = rnd(3, 8); k = h + rnd(1, 3); d = Math.sqrt(k * k - h * h); } while (d > b - 1.5 || k === b);
    const z = Math.min(210 / (b + d), 15), y0 = 24, y1 = y0 + h * z, x0 = 60;
    const A = [x0, y1], B = [x0 + b * z, y1], D = [x0 + d * z, y0], E = [x0 + (b + d) * z, y0];
    return exo({
      title: 'Aire d\'un parallélogramme : trier les données', skill: 'Choisir les longueurs utiles', statement: `Les longueurs sont en centimètres.${svg(330, f1(y1 + 30), `Parallélogramme. Le côté horizontal mesure ${b}, le côté oblique mesure ${k}, et la hauteur relative au côté horizontal mesure ${h}.`, po([A, B, E, D], C.t, C.b, 0.13, 2) + ln(D[0], D[1], D[0], y1, C.r, 1.8, '5 4') + droit([D[0], y1], D, B) + tx((A[0] + B[0]) / 2, y1 + 19, b) + tx((B[0] + E[0]) / 2 + 9, (y0 + y1) / 2 + 5, k, C.t, 'start') + tx(D[0] + 7, (y0 + y1) / 2 + 5, h, C.r, 'start'))}**Quelle est l'aire du parallélogramme, en cm² ?**`,
      answer: String(b * h), placeholder: 'En cm²', hint1: 'Une des trois longueurs ne sert pas.', hint2: 'On multiplie un côté par la hauteur relative à ce côté : les deux segments sont perpendiculaires.',
      solution: r`La hauteur de $${h}$ cm est perpendiculaire au côté de $${b}$ cm : l'aire est $${b} \times ${h} = ${b * h}$ cm².

Le côté oblique, $${k}$ cm, sert pour le périmètre, pas pour l'aire. En déplaçant le triangle de gauche vers la droite, on obtient un rectangle de $${b}$ cm sur $${h}$ cm.`
    });
  };
  const triangleInutile = () => {
    const [h, p, c] = pick([[8, 6, 10], [12, 5, 13], [12, 9, 15], [15, 8, 17], [6, 8, 10], [24, 7, 25], [4, 3, 5]]); let q; do { q = rnd(2, 20); } while (q === p || (p + q) * h % 2); const e = Math.sqrt(h * h + q * q), b = p + q, z = Math.min(230 / b, 150 / h), x0 = 40, y0 = 22, y1 = y0 + h * z, H = [x0 + p * z, y1], A = [x0 + p * z, y0], B = [x0, y1], D = [x0 + b * z, y1], ee = Math.round(e * 10) / 10;
    return exo({
      title: 'Aire d\'un triangle : trier les données', skill: 'Repérer une base et sa hauteur', statement: `Les longueurs sont en centimètres. Le segment en pointillés est une hauteur du triangle.${svg(330, f1(y1 + 30), `Triangle. Le côté horizontal mesure ${b}. Les deux autres côtés mesurent ${c} et ${Number.isInteger(e) ? '' : 'environ '}${fig(ee)}. La hauteur relative au côté horizontal mesure ${h}.`, po([B, D, A], C.t, C.b, 0.13, 2) + ln(A[0], A[1], H[0], H[1], C.r, 1.8, '5 4') + droit(H, A, D, 9) + tx((B[0] + D[0]) / 2, y1 + 19, b) + tx((A[0] + B[0]) / 2 - 8, (y0 + y1) / 2 - 2, c, C.t, 'end') + tx((A[0] + D[0]) / 2 + 8, (y0 + y1) / 2 - 2, (Number.isInteger(e) ? '' : '≈ ') + fig(ee), C.t, 'start') + tx(H[0] + 6, y1 - h * z * 0.3, h, C.r, 'start'))}**Quelle est l'aire du triangle, en cm² ?**`,
      answer: String(b * h / 2), placeholder: 'En cm²', hint1: 'Quel côté est perpendiculaire à la hauteur tracée ?', hint2: r`L'aire d'un triangle est $\dfrac{\text{base} \times \text{hauteur}}{2}$.`,
      solution: r`La hauteur de $${h}$ cm est relative au côté de $${b}$ cm. L'aire est $${frac(r`${b} \times ${h}`, 2)} = ${b * h / 2}$ cm².

Les longueurs $${c}$ cm et $${nb(ee)}$ cm ne servent pas ici : elles seraient utiles pour le périmètre.`
    });
  };
  const petitesFigures = () => {
    const k = rnd(2, 6), a = rnd(2, 6), v = rnd(0, 1);
    return exo({
      title: 'Combien de petites figures dans la grande ?', skill: 'Relier rapport des longueurs, des aires et des volumes', statement: v ? r`On remplit une boîte cubique de $${a * k}$ cm d'arête avec des petits cubes de $${a}$ cm d'arête.

**Combien en faut-il, au maximum ?**` : r`On recouvre un carré de $${a * k}$ cm de côté avec des carreaux carrés de $${a}$ cm de côté.

**Combien en faut-il ?**`, answer: String(v ? k ** 3 : k ** 2), placeholder: 'Un entier', hint1: 'Combien en met-on le long d\'un côté ?', hint2: v ? 'Comptez les cubes d\'une rangée, puis d\'une couche, puis de toute la boîte.' : 'Comptez les carreaux d\'une rangée, puis le nombre de rangées.',
      solution: v ? r`Le long d'une arête, on place $${a * k} \div ${a} = ${k}$ cubes. Une couche en contient $${k} \times ${k} = ${k * k}$, et il y a $${k}$ couches : $${k}^3 = ${k ** 3}$ cubes.

**À retenir.** L'arête est $${k}$ fois plus grande, mais le volume est $${k}^3$ fois plus grand.` : r`Le long d'un côté, on place $${a * k} \div ${a} = ${k}$ carreaux. Il y a $${k}$ rangées : $${k}^2 = ${k * k}$ carreaux.

**À retenir.** Le côté est $${k}$ fois plus grand, mais l'aire est $${k}^2$ fois plus grande.`
    });
  };
  const escalierPerimetre = () => {
    const n = rnd(3, 5); let L, H, xs, ys; do { xs = Array.from({ length: n }, () => rnd(1, 4)); ys = Array.from({ length: n }, () => rnd(1, 3)); L = xs.reduce((a, b) => a + b); H = ys.reduce((a, b) => a + b); } while (L === H || H > 10 || H < 4); const z = Math.min(200 / L, 120 / H), x0 = 50, y1 = 18 + H * z, P = [[x0, y1], [x0, y1 - H * z]]; let x = 0, y = H; xs.forEach((d, i) => { x += d; P.push([x0 + x * z, y1 - y * z]); y -= ys[i]; if (i < n - 1) P.push([x0 + x * z, y1 - y * z]); }); P.push([x0 + L * z, y1]);
    return exo({
      title: 'Périmètre d\'une figure en escalier', skill: 'Raisonner sur un périmètre sans toutes les mesures', statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${svg(300, f1(y1 + 30), `Figure en forme d’escalier qui descend vers la droite, avec ${n} marches. Le côté du bas mesure ${L}, le côté de gauche mesure ${H}. Les autres longueurs ne sont pas données.`, po(P, C.t, C.v, 0.14, 2) + tx(x0 + L * z / 2, y1 + 20, L) + tx(x0 - 9, y1 - H * z / 2 + 5, H, C.t, 'end'))}**Quel est le périmètre de la figure, en centimètres ?**`,
      answer: String(2 * (L + H)), placeholder: 'En cm', hint1: 'Quelle est la longueur totale des morceaux horizontaux du haut ?', hint2: 'Déplacez les marches vers le haut et vers la droite : quelle figure simple obtient-on ?',
      solution: r`Les morceaux horizontaux du haut ont pour somme la longueur du bas, $${L}$ cm. Les morceaux verticaux de droite ont pour somme la hauteur de gauche, $${H}$ cm.

Le périmètre est donc celui d'un rectangle : $2 \times (${L} + ${H}) = ${2 * (L + H)}$ cm. En revanche, l'aire est plus petite que celle du rectangle.`
    });
  };
  const proceduresL = () => {
    let a, b, c, d; do { a = rnd(7, 14); b = rnd(6, 11); c = rnd(2, a - 2); d = rnd(2, b - 2); } while (a === b || c === d || a - c === c || b - d === d || a - c === d || c === b || b - d === c);
    const z = Math.min(200 / a, 130 / b), x0 = 50, y0 = 26, P = [[0, 0], [a - c, 0], [a - c, d], [a, d], [a, b], [0, b]].map(([x, y]) => [x0 + x * z, y0 + y * z]);
    return procedures({
      titre: 'Aire d\'une figure en L : comparer des procédures', sujet: `Tous les angles sont droits, les longueurs sont en centimètres. Des élèves cherchent l'aire de la figure.${svg(310, f1(y0 + b * z + 30), `Figure en forme de L : un rectangle de largeur ${a} et de hauteur ${b}, auquel il manque, en haut à droite, un rectangle de largeur ${c} et de hauteur ${d}.`, po(P, C.t, C.b, 0.14, 2) + po([P[1], [P[3][0], y0], P[3], P[2]], C.m, 'none', 0, 1) + tx(x0 + a * z / 2, y0 + b * z + 19, a) + tx(x0 - 9, y0 + b * z / 2 + 5, b, C.t, 'end') + tx(x0 + (a - c / 2) * z, y0 - 8, c, C.m) + tx(x0 + a * z + 9, y0 + d * z / 2 + 5, d, C.m, 'start'))}`,
      justes: [[r`$${a} \times ${b} - ${c} \times ${d}$`, 'Le grand rectangle moins le rectangle manquant.'], [r`$${a - c} \times ${b} + ${c} \times ${b - d}$`, r`Un découpage vertical : une colonne de $${a - c}$ sur $${b}$, puis un rectangle de $${c}$ sur $${b - d}$.`], [r`$${a - c} \times ${d} + ${a} \times ${b - d}$`, r`Un découpage horizontal : un rectangle de $${a - c}$ sur $${d}$, posé sur un rectangle de $${a}$ sur $${b - d}$.`]],
      fausses: [[r`$${a} \times ${b} + ${c} \times ${d}$`, 'Le rectangle manquant est ajouté au lieu d\'être retiré.'], [r`$2 \times (${a} + ${b})$`, 'Ce calcul donne le périmètre de la figure, et non son aire.'], [r`$${a - c} \times ${b} + ${a} \times ${b - d}$`, r`Les deux rectangles se chevauchent : la partie de $${a - c}$ sur $${b - d}$ est comptée deux fois.`], [r`$${a - c} \times ${d} + ${c} \times ${b - d}$`, r`Il manque le rectangle de $${a - c}$ sur $${b - d}$, en bas à gauche.`]].filter(([t]) => !t.startsWith('$2 \\times (') || 2 * (a + b) !== a * b - c * d),
      indice: 'Dessinez le découpage qui correspond à chaque calcul.', indice2: r`Le rectangle complet mesure $${a}$ cm sur $${b}$ cm. Les morceaux ne doivent ni se chevaucher ni laisser de vide.`
    });
  };
  const aireVersPerimetre = () => {
    const n = rnd(2, 6), c = rnd(3, 12), A = n * c * c, P = 2 * (n + 1) * c, inv = rnd(0, 1);
    return exo({
      title: inv ? 'Du périmètre à l\'aire d\'un assemblage de carrés' : 'De l\'aire au périmètre d\'un assemblage de carrés', skill: 'Passer par la longueur d\'un côté', statement: r`On aligne $${n}$ carrés identiques, côte à côte. Ils forment un rectangle ${inv ? r`de $${P}$ cm de périmètre` : r`d'aire $${A}$ cm²`}.

**${inv ? 'Quelle est l\'aire du rectangle, en cm² ?' : 'Quel est le périmètre du rectangle, en cm ?'}**`, answer: String(inv ? A : P), placeholder: inv ? 'En cm²' : 'En cm',
      hint1: 'Cherchez d\'abord le côté d\'un carré. Un croquis aide.', hint2: inv ? r`Sur le tour du rectangle, combien de côtés de carrés compte-t-on ?` : r`Quelle est l'aire d'un seul carré ? Et son côté ?`,
      solution: inv ? r`Le tour du rectangle est formé de $${n} + ${n} + 2 = ${2 * n + 2}$ côtés de carrés. Un côté mesure $${P} \div ${2 * n + 2} = ${c}$ cm.

L'aire est $${n} \times ${c}^2 = ${A}$ cm².` : r`Un carré a pour aire $${A} \div ${n} = ${c * c}$ cm², donc son côté mesure $${c}$ cm.

Le tour du rectangle est formé de $${2 * n + 2}$ côtés de carrés : $${2 * n + 2} \times ${c} = ${P}$ cm.

**Attention.** On ne multiplie pas par $${n}$ le périmètre d'un carré : les côtés intérieurs ne font pas partie du contour.`
    });
  };
  const aireDifference = () => {
    const [m, c] = pick([[0, 2 * rnd(3, 12)], [1, 2 * rnd(3, 12)], [2, rnd(4, 15)]]), x = 50, y = 12, q = x + 140, s = y + 140;
    const F = [
      ['un disque qui touche les quatre côtés', `<circle cx="120" cy="82" r="70" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le disque a pour rayon $${c / 2}$ cm : son aire est $\pi \times ${c / 2}^2 = ${c * c / 4}\pi$ cm².`, c * c / 4],
      ['deux demi-disques dont les diamètres sont le côté de gauche et le côté de droite', `<path d="M ${x} ${y} A 70 70 0 0 1 ${x} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/><path d="M ${q} ${y} A 70 70 0 0 0 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Les deux demi-disques forment un disque de rayon $${c / 2}$ cm : leur aire totale est $${c * c / 4}\pi$ cm².`, c * c / 4],
      ['un quart de disque dont le centre est un sommet et dont le rayon est le côté du carré', `<path d="M ${x} ${s} L ${x} ${y} A 140 140 0 0 1 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le quart de disque a pour rayon $${c}$ cm : son aire est $\pi \times ${c}^2 \div 4 = ${nb(c * c / 4)}\pi$ cm².`, c * c / 4]
    ][m];
    const w = c * c - F[3] * Math.PI;
    if (Math.abs(w * 10 % 1 - 0.5) < 0.03) return aireDifference();
    return exo({
      title: 'Aire par différence avec un disque', skill: 'Décomposer une figure pour calculer une aire', statement: `La figure est un carré de $${c}$ cm de côté, dont on a retiré ${F[0]}. La partie restante est coloriée.${svg(240, 176, `Carré de côté ${c} cm, colorié, dont on a retiré ${F[0]}.`, po([[x, y], [q, y], [q, s], [x, s]], C.t, C.b, 0.3, 2) + F[1] + tx(120, 170, `${c} cm`))}**Quelle est l'aire de la partie coloriée, en cm² ?** *(arrondir au dixième)*`,
      answer: rep(Math.round(w * 10) / 10), placeholder: 'Arrondie au dixième', hint1: 'Calculez l\'aire du carré, puis l\'aire de la partie retirée.', hint2: r`L'aire d'un disque de rayon $r$ est $\pi r^2$. Gardez $\pi$ dans les calculs et n'arrondissez qu'à la fin.`,
      solution: r`Le carré a pour aire $${c}^2 = ${c * c}$ cm². ${F[2]}

Partie coloriée : $${c * c} - ${nb(F[3])}\pi \approx ${nb(Math.round(w * 10) / 10)}$ cm².

**Contrôle.** La partie retirée occupe environ $79\,\%$ du carré : il doit en rester un peu plus d'un cinquième.`
    });
  };
  const maquette = () => {
    const e = pick([20, 25, 50, 100, 200]), v = rnd(0, 1); let a, res;
    if (v) { do { a = rnd(1, 60) * 10 * pick([1, 5, 10]); res = a * 1e6 / e ** 3; } while (res < 1 || res > 9999 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); } else { do { a = rnd(12, 480); res = a * 1e4 / e ** 2; } while (res < 1 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); }
    return exo({
      title: 'Aires et volumes sur une maquette', skill: 'Utiliser une échelle pour une aire ou un volume', statement: r`La maquette d'une école est à l'échelle $${frac(1, e)}$. ${v ? r`Le gymnase réel a un volume de $${nb(a)}$ m³.

**Quel est le volume du gymnase sur la maquette, en cm³ ?**` : r`La cour réelle a une aire de $${nb(a)}$ m².

**Quelle est l'aire de la cour sur la maquette, en cm² ?**`}`, answer: rep(res), placeholder: v ? 'En cm³' : 'En cm²',
      hint1: r`Les longueurs sont divisées par $${e}$. Par combien ${v ? 'les volumes' : 'les aires'} sont-${v ? 'ils' : 'elles'} divisé${v ? 's' : 'es'} ?`, hint2: v ? r`Divisez par $${e}^3$ et utilisez $1$ m³ $= 1\,000\,000$ cm³.` : r`Divisez par $${e}^2$ et utilisez $1$ m² $= 10\,000$ cm².`,
      solution: v ? r`Le volume réel est $${nb(a)} \times 1\,000\,000 = ${nb(a * 1e6)}$ cm³. Les volumes sont divisés par $${e}^3 = ${nb(e ** 3)}$.

Sur la maquette : $${nb(a * 1e6)} \div ${nb(e ** 3)} = ${nb(res)}$ cm³.` : r`L'aire réelle est $${nb(a)} \times 10\,000 = ${nb(a * 1e4)}$ cm². Les aires sont divisées par $${e}^2 = ${nb(e ** 2)}$.

Sur la maquette : $${nb(a * 1e4)} \div ${nb(e ** 2)} = ${nb(res)}$ cm².

**Attention.** Diviser l'aire par $${e}$ serait une erreur : c'est la longueur **et** la largeur qui sont divisées par $${e}$.`
    });
  };
  const boiteDecoupee = () => {
    let a, b, c, V; do { a = 5 * rnd(5, 12); b = 5 * rnd(4, 10); c = pick([4, 5, 6, 8, 10]); V = (a - 2 * c) * (b - 2 * c) * c; } while (a <= b || b - 2 * c < 5);
    return exo({
      title: 'Boîte fabriquée avec une plaque', skill: 'Modéliser un patron et convertir un volume', statement: r`Dans une plaque rectangulaire de $${a}$ cm sur $${b}$ cm, on découpe un carré de $${c}$ cm de côté à chaque coin. On relève ensuite les bords pour former une boîte sans couvercle.

**Quelle est la contenance de cette boîte, en litres ?** *(valeur exacte)*`, answer: rep(V / 1000), placeholder: 'En litres',
      hint1: 'Faites un croquis de la plaque. Quelles sont les dimensions du fond de la boîte ?', hint2: r`On enlève $${c}$ cm **de chaque côté**. La hauteur de la boîte est $${c}$ cm, et $1$ L $= 1\,000$ cm³.`,
      solution: r`Le fond mesure $${a} - 2 \times ${c} = ${a - 2 * c}$ cm sur $${b} - 2 \times ${c} = ${b - 2 * c}$ cm. La hauteur est $${c}$ cm.

Volume : $${a - 2 * c} \times ${b - 2 * c} \times ${c} = ${nb(V)}$ cm³, soit $${nb(V / 1000)}$ L.`
    });
  };
  const transvaser = () => {
    let r1, r2, h, H; do { r1 = rnd(2, 12); r2 = rnd(3, 15); h = rnd(4, 30); H = h * r1 * r1 / r2 / r2; } while (r1 === r2 || Math.abs(H * 10 - Math.round(H * 10)) > 1e-9 || H < 1 || H > 60);
    return exo({
      title: 'Transvaser l\'eau d\'un cylindre dans un autre', skill: 'Écrire l\'égalité de deux volumes', statement: r`Un vase cylindrique de $${r1}$ cm de rayon contient de l'eau sur une hauteur de $${h}$ cm. On verse toute cette eau dans un autre vase cylindrique, vide, de $${r2}$ cm de rayon. Elle ne déborde pas.

**Quelle hauteur l'eau atteint-elle, en centimètres ?**`, answer: rep(H), placeholder: 'En cm',
      hint1: 'Qu\'est-ce qui ne change pas quand on transvase l\'eau ?', hint2: r`Écrivez $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$ : le nombre $\pi$ se simplifie.`,
      solution: r`Le volume d'eau est le même : $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$.

On simplifie par $\pi$ : $${nb(r1 * r1 * h)} = ${r2 * r2}h$, donc $h = ${nb(H)}$ cm.

**Contrôle.** Le second vase est plus ${r2 > r1 ? 'large' : 'étroit'} : le niveau est ${r2 > r1 ? 'plus bas' : 'plus haut'}. La hauteur est multipliée par le **carré** du rapport des rayons.`
    });
  };

  // ===================================================================== crpe-09 : triangles, Pythagore, Thalès
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34]];
  const ELEVE_09 = [
    {
      consigne: 'On donne les deux côtés de l\'angle droit d\'un triangle rectangle, en centimètres. On demande la longueur de l\'hypoténuse.', texte: true, tirer: () => pick(TRI), montre: ([a, b]) => r`côtés de $${a}$ cm et $${b}$ cm`,
      juste: { f: ([, , c]) => c, t: 'On additionne les carrés des deux côtés, puis on prend la racine carrée du résultat.' },
      regles: [
        { t: 'Il additionne les deux côtés.', f: ([a, b]) => a + b, o: r`Il pense que $\sqrt{a^2 + b^2} = a + b$. L'inégalité triangulaire montre que c'est impossible : l'hypoténuse est plus courte que ce trajet.` },
        { t: 'Il additionne les carrés et oublie la racine carrée.', f: ([a, b]) => a * a + b * b, o: 'Il donne l\'aire du carré construit sur l\'hypoténuse. Un dessin à l\'échelle montre que la longueur est bien trop grande.' },
        { t: 'Il double chaque côté au lieu de l\'élever au carré, puis additionne.', f: ([a, b]) => 2 * a + 2 * b, o: 'Il lit l\'exposant 2 comme une multiplication par 2. On revient à l\'aire d\'un carré.' },
        { t: 'Il multiplie les deux côtés.', f: ([a, b]) => a * b, o: 'Il calcule l\'aire d\'un rectangle. On lui demande ce que représente chaque nombre : une longueur ou une aire ?' }
      ], piste: r`Calculez $a + b$, $a \times b$ et $a^2 + b^2$ pour chaque triangle.`
    },
    {
      consigne: r`Dans un triangle $ABC$, $M$ est un point de $[AB]$, $N$ un point de $[AC]$, et les droites $(MN)$ et $(BC)$ sont parallèles. On demande la longueur $BC$, en centimètres.`, texte: true, tirer: () => [rnd(2, 9), rnd(2, 14), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b, m]) => r`$AM = ${a}$, $MB = ${b}$, $MN = ${m}$`,
      juste: { f: ([a, b, m]) => m * (a + b) / a, t: r`$AB = AM + MB$, puis $\frac{AM}{AB} = \frac{MN}{BC}$.` },
      regles: [
        { t: r`Il utilise $MB$ à la place de $AB$ dans les quotients.`, f: ([a, b, m]) => m * b / a, o: r`Il prend les longueurs lues sur la figure. On lui fait repasser en deux couleurs les triangles $AMN$ et $ABC$ : leurs côtés partent tous deux de $A$.` },
        { t: r`Il ajoute $MB$ à $MN$.`, f: ([, b, m]) => m + b, o: 'C\'est le modèle additif : « j\'ajoute la même longueur partout ». Un agrandissement multiplie les longueurs, il n\'ajoute pas.' },
        { t: r`Il multiplie $MN$ par $AB$ et oublie de diviser par $AM$.`, f: ([a, b, m]) => m * (a + b), o: 'Il n\'écrit pas l\'égalité des quotients. On lui fait calculer le coefficient d\'agrandissement avant toute chose.' },
        { t: r`Il pense que $MN$ est la moitié de $BC$.`, f: ([, , m]) => 2 * m, o: 'Il applique le théorème des milieux sans vérifier son hypothèse : ici, M n\'est pas le milieu.' }
      ], piste: r`Faites un croquis et écrivez la longueur $AB$.`
    }
  ];
  const AFFIRM_09 = {
    titre: 'Triangles : juger des affirmations', sujet: 'On ne considère que des triangles non aplatis.', indice2: 'Dessinez un triangle très pointu, un triangle rectangle et un triangle équilatéral.',
    vrais: [
      [r`Un triangle ne peut pas avoir deux angles obtus.`, r`Leur somme dépasserait déjà $180°$.`],
      [r`Un triangle isocèle qui a un angle de $60°$ est toujours équilatéral.`, r`Si c'est l'angle au sommet, les deux autres valent $(180 - 60) \div 2 = 60$. Si c'est un angle à la base, l'autre aussi, et le troisième vaut $60°$.`],
      [r`Dans un triangle rectangle, les deux angles aigus ont pour somme $90°$.`, r`$180 - 90 = 90$.`],
      [r`Dans un triangle rectangle, l'hypoténuse est le côté le plus long.`, r`Son carré est la somme des carrés des deux autres côtés : il est plus grand que chacun d'eux.`],
      [r`Dans un triangle rectangle, le milieu de l'hypoténuse est à égale distance des trois sommets.`, r`C'est le centre du cercle circonscrit.`],
      [r`La droite qui passe par les milieux de deux côtés d'un triangle est parallèle au troisième côté.`, r`C'est le théorème des milieux, un cas particulier de la réciproque de Thalès.`]
    ],
    faux: [
      [r`Il existe un triangle dont les côtés mesurent $3$ cm, $4$ cm et $8$ cm.`, r`$3 + 4 = 7 < 8$ : l'inégalité triangulaire n'est pas vérifiée.`],
      [r`Deux triangles qui ont les mêmes angles sont toujours superposables.`, r`Contre-exemple : deux triangles équilatéraux de côtés $2$ cm et $5$ cm. Ils sont seulement semblables.`],
      [r`Un triangle ne peut pas être à la fois rectangle et isocèle.`, r`Contre-exemple : la moitié d'un carré coupé selon une diagonale.`],
      [r`Pour prouver qu'un triangle est rectangle, il suffit de le vérifier avec une équerre.`, r`Une mesure n'est jamais exacte. On utilise la réciproque du théorème de Pythagore, ou les angles.`],
      [r`Le triangle de côtés $6$, $7$ et $9$ est rectangle.`, r`$9^2 = 81$, mais $6^2 + 7^2 = 85$. D'après la contraposée du théorème de Pythagore, il n'est pas rectangle.`],
      [r`Si l'on double tous les côtés d'un triangle, ses angles doublent.`, r`Les angles ne changent pas dans un agrandissement.`]
    ]
  };
  const PREUVES_09 = [
    () => ({
      titre: 'Ordonner une preuve : somme des angles d\'un triangle', sujet: r`$ABC$ est un triangle. On veut démontrer que la somme de ses trois angles vaut $180°$.`,
      etapes: [
        r`On trace la droite $(d)$ parallèle à $(BC)$ qui passe par $A$.`,
        r`Cette parallèle forme avec les droites $(AB)$ et $(AC)$ deux couples d'angles alternes-internes.`,
        r`Les droites étant parallèles, les angles de chaque couple sont égaux : on retrouve en $A$ les angles $\widehat{ABC}$ et $\widehat{ACB}$.`,
        r`Ces deux angles et l'angle $\widehat{BAC}$ sont côte à côte le long de $(d)$ : ils forment un angle plat.`,
        r`Un angle plat mesure $180°$, donc $\widehat{ABC} + \widehat{BAC} + \widehat{ACB} = 180°$.`
      ],
      retenir: r`Découper les trois coins et les accoler montre le résultat aux élèves. Seule cette démonstration le prouve pour tous les triangles.`
    }),
    () => {
      const [am, ab, an, ac] = pick([[4, 10, 5, 12], [3, 8, 4, 11], [6, 9, 8, 13], [2, 5, 3, 8], [5, 7, 6, 9]]); return {
        titre: 'Ordonner une rédaction : droites non parallèles', redaction: true, sujet: r`Dans le triangle $ABC$, $M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${am}$, $AB = ${ab}$, $AN = ${an}$ et $AC = ${ac}$. On veut montrer que $(MN)$ et $(BC)$ ne sont pas parallèles.`,
        etapes: [
          r`On calcule séparément les deux quotients : $\frac{AM}{AB} = \frac{${am}}{${ab}}$ et $\frac{AN}{AC} = \frac{${an}}{${ac}}$.`,
          r`Pour les comparer, on calcule les produits en croix : $${am} \times ${ac} = ${am * ac}$ et $${ab} \times ${an} = ${ab * an}$.`,
          r`Ces deux produits sont différents, donc $\frac{AM}{AB} \neq \frac{AN}{AC}$.`,
          r`Or, si les droites étaient parallèles, ces quotients seraient égaux, d'après le théorème de Thalès.`,
          r`On conclut, par contraposée : $(MN)$ et $(BC)$ ne sont pas parallèles.`
        ],
        retenir: r`Quotients différents : contraposée du théorème de Thalès. Quotients égaux : réciproque.` };
    },
    () => ({
      titre: 'Ordonner une preuve : le théorème de Pythagore par les aires', sujet: r`On place, dans un carré de côté $a + b$, quatre triangles rectangles identiques de côtés $a$, $b$ et d'hypoténuse $c$, un dans chaque coin. On admet que la partie centrale est un carré de côté $c$. On veut démontrer que $a^2 + b^2 = c^2$.`,
      etapes: [
        r`Le grand carré a pour aire $(a + b)^2$.`,
        r`On développe cette première expression : l'aire est $a^2 + 2ab + b^2$.`,
        r`On calcule maintenant la même aire par découpage : quatre triangles et le carré central, soit $4 \times \frac{ab}{2} + c^2 = 2ab + c^2$.`,
        r`Les deux calculs donnent la même aire : $a^2 + 2ab + b^2 = 2ab + c^2$.`,
        r`On soustrait $2ab$ aux deux membres de cette égalité : $a^2 + b^2 = c^2$.`
      ],
      retenir: r`Calculer la même aire de deux façons est une idée très féconde : elle sert aussi pour les identités remarquables.`
    })
  ];
  /** Triangle ABC de base [BC] horizontale, avec les angles b en B et c en C (degrés) */
  const tri = (b, c, w = 150, x0 = 70, y1 = 150) => { const T = (d) => Math.tan(d * Math.PI / 180), k = 1 / T(b) + 1 / T(c), h = w / k, z = h > 125 ? 125 / h : 1; return { B: [x0, y1], C: [x0 + w * z, y1], A: [x0 + h * z / T(b), y1 - h * z] }; };
  const exterieur = (tier) => {
    let a, b; if (tier === 1) { do { a = rnd(35, 95); b = rnd(35, 85); } while (a + b > 145 || a + b < 75); } else { b = rnd(36, 72); a = 180 - 2 * b; }
    const c = 180 - a - b, { A, B, C: K } = tri(b, c), D = [K[0] + 75, K[1]], ext = a + b, som = tier === 1 ? 0 : rnd(0, 1);
    // Palier 2 : triangle isocèle en A ; on donne l'angle extérieur en C et on cherche l'angle au sommet, ou l'inverse
    const lab = tier === 1 ? [`${a}°`, `${b}°`, '?'] : som ? ['?', '', `${ext}°`] : [`${a}°`, '', '?'], res = tier === 1 ? ext : som ? a : ext;
    const desc = tier === 1 ? `L’angle en A mesure ${a} degrés et l’angle en B ${b} degrés. On cherche l’angle ACD` : som ? `Les côtés AB et AC sont codés égaux. L’angle ACD mesure ${ext} degrés. On cherche l’angle en A` : `Les côtés AB et AC sont codés égaux. L’angle en A mesure ${a} degrés. On cherche l’angle ACD`;
    const code = (P, Q) => { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = Math.hypot(P[0] - Q[0], P[1] - Q[1]), u = [-(Q[1] - P[1]) / n * 6, (Q[0] - P[0]) / n * 6]; return ln(m[0] - u[0], m[1] - u[1], m[0] + u[0], m[1] + u[1], C.r, 2); };
    const g = svg(330, 180, `Triangle ABC. Le point D est sur la demi-droite issue de B passant par C, au-delà de C. ${desc}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(K[0], K[1], D[0], D[1], C.t, 2) + tx(A[0], A[1] - 8, 'A') + tx(B[0] - 9, B[1] + 15, 'B') + tx(K[0], K[1] + 19, 'C') + tx(D[0], D[1] + 19, 'D') + (lab[0] ? arc(A, B, K, 16, lab[0] === '?' ? C.r : C.b, lab[0], 2) : '') + (lab[1] ? arc(B, K, A, 20, C.b, lab[1], 1.85) : '') + arc(K, D, A, 17, lab[2] === '?' ? C.r : C.b, lab[2], 1.9) + (tier === 1 ? '' : code(A, B) + code(A, K)));
    return exo({
      title: tier === 1 ? 'Angle extérieur d\'un triangle' : 'Angle extérieur d\'un triangle isocèle', skill: 'Calculer un angle en plusieurs étapes', statement: `Les points $B$, $C$ et $D$ sont alignés.${tier === 1 ? '' : ' Le triangle $ABC$ est isocèle en $A$.'}${g}**Quelle est la mesure de l'angle ${som ? r`$\widehat{BAC}$` : r`$\widehat{ACD}$`}, en degrés ?**`, answer: String(res), placeholder: 'En degrés',
      hint1: som ? r`Commencez par l'angle $\widehat{ACB}$ : il forme un angle plat avec $\widehat{ACD}$.` : r`Commencez par l'angle $\widehat{ACB}$ du triangle.`, hint2: tier === 1 ? r`La somme des angles d'un triangle vaut $180°$, et un angle plat mesure $180°$.` : 'Dans un triangle isocèle, les deux angles à la base sont égaux.',
      solution: tier === 1 ? r`Dans le triangle : $\widehat{ACB} = 180 - ${a} - ${b} = ${c}°$. Les points $B$, $C$, $D$ sont alignés : $\widehat{ACD} = 180 - ${c} = ${ext}°$.

**À retenir.** L'angle extérieur est égal à la somme des deux angles opposés : $${a} + ${b} = ${ext}$.` : som ? r`Angle plat en $C$ : $\widehat{ACB} = 180 - ${ext} = ${c}°$. Le triangle est isocèle en $A$, donc $\widehat{ABC} = ${c}°$.

Somme des angles : $\widehat{BAC} = 180 - 2 \times ${c} = ${a}°$.` : r`Le triangle est isocèle en $A$ : $\widehat{ACB} = (180 - ${a}) \div 2 = ${c}°$.

Angle plat en $C$ : $\widehat{ACD} = 180 - ${c} = ${ext}°$.`
    });
  };
  const carresCotes = () => {
    let p, q; do { p = rnd(5, 60); q = rnd(5, 60); } while (p === q); const g = rnd(0, 1), S = p + q, v = g ? S : q, a = 34 + p * 0.25, b = 34 + q * 0.25, n = Math.hypot(a, b), k = 66 / n, x = 95, y = 112, A = [x, y - a * k * 1], B = [x + b * k, y], K = [x, y];
    // Triangle rectangle en K, carrés construits à l'extérieur
    const dx = B[0] - A[0], dy = B[1] - A[1], c1 = [A, K, [K[0] - (K[1] - A[1]), K[1]], [A[0] - (K[1] - A[1]), A[1]]], c2 = [K, B, [B[0], B[1] + (B[0] - K[0])], [K[0], K[1] + (B[0] - K[0])]], c3 = [A, B, [B[0] + dy, B[1] - dx], [A[0] + dy, A[1] - dx]], mil = (P) => [P.reduce((s, t) => s + t[0], 0) / 4, P.reduce((s, t) => s + t[1], 0) / 4];
    const lab = [`${p}`, g ? `${q}` : '?', g ? '?' : `${S}`], M = [c1, c2, c3].map(mil), pts = c1.concat(c2, c3), y0 = Math.min(...pts.map((t) => t[1])) - 6, D = (P) => P.map((t) => [t[0], t[1] - y0]);
    return exo({
      title: 'Les carrés construits sur les côtés', skill: 'Interpréter le théorème de Pythagore avec des aires', statement: `Sur les trois côtés d'un triangle rectangle, on a construit des carrés. Les nombres donnent leurs aires, en cm². La figure n'est pas à l'échelle.${svg(230, f1(Math.max(...pts.map((t) => t[1])) - y0 + 8), `Triangle rectangle et trois carrés construits sur ses côtés. Carrés des côtés de l’angle droit : aires ${lab[0]} et ${lab[1]}. Carré de l’hypoténuse : aire ${lab[2]}.`, po(D([A, B, K]), C.t, C.m, 0.2, 2) + po(D(c1), C.b, C.b, 0.14) + po(D(c2), C.v, C.v, 0.14) + po(D(c3), C.o, C.o, 0.14) + droit(...D([K, A, B]), 8) + M.map((m, i) => tx(m[0], m[1] - y0 + 5, lab[i], lab[i] === '?' ? C.r : [C.b, C.v, C.o][i], 'middle', 15)).join(''))}**Quelle est l'aire du carré marqué d'un point d'interrogation, en cm² ?**`,
      answer: String(v), placeholder: 'En cm²', hint1: 'Repérez le carré construit sur l\'hypoténuse, en face de l\'angle droit.', hint2: 'L\'aire de ce carré est la somme des aires des deux autres.',
      solution: g ? r`Le carré cherché est construit sur l'hypoténuse. D'après le théorème de Pythagore, son aire est la somme des deux autres : $${p} + ${q} = ${S}$ cm².

Il est inutile de calculer les côtés.` : r`Le carré de l'hypoténuse a pour aire $${S}$ cm². D'après le théorème de Pythagore, l'aire cherchée est $${S} - ${p} = ${q}$ cm².

Il est inutile de calculer les côtés.`
    });
  };
  const aiguilles = (tier) => {
    const h = tier === 1 ? rnd(1, 11, [6]) : rnd(1, 11), m = tier === 1 ? 0 : 10 * rnd(1, 5), d = Math.abs(30 * h - 5.5 * m), v = Math.min(d, 360 - d); if (v === 0) return aiguilles(tier);
    return exo({
      title: tier === 1 ? 'Angle des aiguilles à l\'heure pile' : 'Angle des aiguilles à une heure quelconque', skill: 'Raisonner sur une rotation régulière', statement: r`**Quel angle, en degrés, forment les deux aiguilles d'une horloge à $${h}$ h${m ? r` $${m}$` : ''} ?** *(le plus petit des deux angles)*`, answer: rep(v), placeholder: 'En degrés',
      hint1: tier === 1 ? 'En combien de parties égales les heures partagent-elles le tour du cadran ?' : 'De combien de degrés chaque aiguille tourne-t-elle en une minute ?', hint2: tier === 1 ? r`Entre deux heures voisines, il y a $360 \div 12 = 30$ degrés.` : r`La grande aiguille tourne de $6°$ par minute, la petite de $0{,}5°$ par minute : elle n'est plus en face de l'heure.`,
      solution: tier === 1 ? r`Les $12$ heures partagent le tour en angles de $360 \div 12 = 30$ degrés. À $${h}$ h, la grande aiguille est sur le $12$ et la petite sur le $${h}$.

${h <= 6 ? r`L'angle est $${h} \times 30 = ${v}$ degrés.` : r`Par le plus court chemin, il y a $12 - ${h} = ${12 - h}$ intervalle${h < 11 ? 's' : ''} : $${12 - h} \times 30 = ${v}$ degrés.`}` : r`On mesure les angles à partir du $12$, dans le sens des aiguilles.

Grande aiguille : $${m} \times 6 = ${6 * m}$ degrés. Petite aiguille : $${h} \times 30 + ${m} \times 0{,}5 = ${30 * h + m / 2}$ degrés.

L'écart est $${d}$ degrés${d > 180 ? r`. Le plus petit angle est $360 - ${d} = ${v}$ degrés` : ''}.

**Attention.** À $${h}$ h $${m}$, la petite aiguille a déjà dépassé le $${h}$ de $${m / 2}$ degrés.`
    });
  };
  const troisiemeCote = () => {
    let a, b; do { a = rnd(3, 14); b = rnd(3, 20); } while (a === b);
    return exo({
      title: 'Combien de triangles possibles ?', skill: 'Utiliser l\'inégalité triangulaire', statement: r`Deux côtés d'un triangle mesurent $${a}$ cm et $${b}$ cm. Le troisième côté est un nombre entier de centimètres. Le triangle n'est pas aplati.

**Combien y a-t-il de valeurs possibles pour ce troisième côté ?**`, answer: String(2 * Math.min(a, b) - 1), placeholder: 'Un entier',
      hint1: 'Quelle est la plus grande valeur possible ? Et la plus petite ?', hint2: r`Le troisième côté est strictement compris entre $${Math.max(a, b)} - ${Math.min(a, b)}$ et $${a} + ${b}$.`,
      solution: r`Notons $x$ le troisième côté. Il faut $x < ${a} + ${b} = ${a + b}$. Il faut aussi que le plus grand des deux autres soit plus petit que la somme du troisième et de l'autre : $${Math.max(a, b)} < x + ${Math.min(a, b)}$, donc $x > ${Math.abs(a - b)}$.

$x$ va de $${Math.abs(a - b) + 1}$ à $${a + b - 1}$ : il y a $${a + b - 1} - ${Math.abs(a - b) + 1} + 1 = ${2 * Math.min(a, b) - 1}$ valeurs.`
    });
  };
  const parallelesOuNon = () => {
    const eg = rnd(0, 1); let am, ab, an, ac;
    if (eg) { const [p, q] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 7], [1, 3]]), u = pick([1.5, 2, 3, 4]), v = pick([1, 2.5, 5, 3.5].filter((x) => x !== u)); [am, ab, an, ac] = [p * u, q * u, p * v, q * v]; } else do { am = rnd(2, 8); const d = rnd(2, 6); ab = am + d; an = rnd(2, 9, [am]); ac = an + pick([d, d + 1, d - 1]); } while (am * ac === an * ab || ac <= an);
    const z = Math.min(130 / ab, 135 / ac), A = [165, 20], u = [-0.62, 0.785], w = [0.62, 0.785], pt = (d, v) => [A[0] + d * z * v[0], A[1] + d * z * v[1]], M = pt(am, u), B = pt(ab, u), N = pt(an, w), K = pt(ac, w);
    const g = svg(330, f1(Math.max(B[1], K[1]) + 26), `Triangle ABC, avec M sur le segment AB et N sur le segment AC. AM = ${fig(am)}, AB = ${fig(ab)}, AN = ${fig(an)}, AC = ${fig(ac)}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(M[0], M[1], N[0], N[1], C.r, 2.2) + tx(A[0], 14, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(K[0] + 9, K[1] + 14, 'C') + tx(M[0] - 12, M[1] + 5, 'M') + tx(N[0] + 12, N[1] + 5, 'N'));
    const Q = r`$\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$`, op = [
      `Les quotients ${Q} sont ${eg ? 'égaux' : 'différents'}, donc $(MN)$ et $(BC)$ ${eg ? 'sont parallèles, d\'après la réciproque' : 'ne sont pas parallèles, d\'après la contraposée'} du théorème de Thalès.`,
      `Les quotients ${Q} sont ${eg ? 'différents' : 'égaux'}, donc $(MN)$ et $(BC)$ ${eg ? 'ne sont pas parallèles, d\'après la contraposée' : 'sont parallèles, d\'après la réciproque'} du théorème de Thalès.`,
      eg ? `Les quotients ${Q} sont égaux, donc $(MN)$ et $(BC)$ sont parallèles, d'après la contraposée du théorème de Thalès.` : `Les quotients ${Q} sont différents, donc $(MN)$ et $(BC)$ ne sont pas parallèles, d'après la réciproque du théorème de Thalès.`,
      r`On ne peut pas conclure, car les longueurs $MN$ et $BC$ ne sont pas données.`
    ];
    return qcm({
      title: 'Parallèles ou non : choisir la justification', skill: 'Distinguer réciproque et contraposée de Thalès', statement: r`$M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${nb(am)}$, $AB = ${nb(ab)}$, $AN = ${nb(an)}$ et $AC = ${nb(ac)}$, en centimètres. La figure n'est pas à l'échelle.${g}**Quelle justification est juste ?**`, options: op,
      explanations: ['', r`Vérifiez la comparaison des quotients avec les produits en croix : $${nb(am)} \times ${nb(ac)}$ et $${nb(ab)} \times ${nb(an)}$.`,
        eg ? r`La contraposée part de quotients différents et sert à prouver que des droites ne sont pas parallèles. Est-ce le cas ici ?` : r`La réciproque part de quotients égaux et sert à prouver que des droites sont parallèles. Est-ce le cas ici ?`,
        r`Quelles longueurs interviennent dans $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$ ? Elles sont toutes données dans l'énoncé.`],
      hint1: 'Calculez séparément les deux quotients, sans supposer que les droites sont parallèles.', hint2: r`Comparez les produits en croix : $${nb(am)} \times ${nb(ac)}$ et $${nb(ab)} \times ${nb(an)}$.`,
      solution: r`Produits en croix : $${nb(am)} \times ${nb(ac)} = ${nb(am * ac)}$ et $${nb(ab)} \times ${nb(an)} = ${nb(ab * an)}$. ${eg ? r`Ils sont égaux, donc $\dfrac{AM}{AB} = \dfrac{AN}{AC}$. Les points $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre : les droites sont parallèles, d'après la réciproque du théorème de Thalès.` : r`Ils sont différents, donc $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$. Si les droites étaient parallèles, ces quotients seraient égaux : elles ne le sont donc pas. C'est la contraposée du théorème de Thalès.`}

Les longueurs $MN$ et $BC$ ne sont pas nécessaires pour conclure.`
    });
  };
  const riviere = () => {
    let a, b, c, L; do { a = 5 * rnd(3, 16); b = rnd(3, 20); c = rnd(2, 24); L = a * c / b; } while (!Number.isInteger(L) || L < 12 || L > 160 || a <= b || c === b);
    const P = { T: [70, 20], A: [70, 96], K: [200, 96], D: [282, 96], E: [282, 144] };
    const g = svg(330, 166, `La rive est une droite horizontale. L’arbre T est sur l’autre rive, juste en face du point A : l’angle en A est droit. Sur la rive, on trouve dans l’ordre A, C et D. AC mesure ${a} m et CD ${b} m. Le point E est de l’autre côté de la rive, l’angle en D est droit, et DE mesure ${c} m. Les points T, C et E sont alignés.`,
      `<rect x="10" y="26" width="310" height="64" fill="${C.b}" fill-opacity="0.12"/>` + ln(10, 96, 320, 96, C.t, 2) + ln(...P.T, ...P.A, C.r, 2, '5 4') + ln(...P.T, ...P.E, C.o, 1.6) + ln(...P.D, ...P.E, C.t, 2) + droit(P.A, P.T, P.K, 9) + droit(P.D, P.E, [330, 96], 7) + tx(58, 24, 'T') + tx(66, 114, 'A') + tx(202, 90, 'C', C.t, 'start') + tx(284, 90, 'D') + tx(294, 156, 'E') + tx(135, 114, `${a} m`, C.t, 'middle', 13) + tx(246, 90, `${b} m`, C.t, 'middle', 12) + tx(288, 126, `${c} m`, C.t, 'start', 12) + tx(60, 62, '?', C.r, 'end', 16));
    return exo({
      title: 'Mesurer la largeur d\'une rivière', skill: 'Modéliser par une configuration de Thalès', statement: `Pour mesurer la largeur d'une rivière sans la traverser, une classe vise un arbre $T$ situé en face, au bord de l'eau. Les élèves plantent des piquets comme sur la figure, qui n'est pas à l'échelle.${g}**Quelle est la largeur $AT$ de la rivière, en mètres ?**`, answer: String(L), placeholder: 'En mètres',
      hint1: r`Que peut-on dire des droites $(AT)$ et $(DE)$ ? Pourquoi ?`, hint2: r`Dans la configuration en papillon de sommet $C$ : $\dfrac{CA}{CD} = \dfrac{CT}{CE} = \dfrac{AT}{DE}$.`,
      solution: r`Les droites $(AT)$ et $(DE)$ sont perpendiculaires à la même droite $(AD)$ : elles sont parallèles. Les droites $(AD)$ et $(TE)$ se coupent en $C$.

D'après le théorème de Thalès, $\dfrac{AT}{DE} = \dfrac{CA}{CD}$, donc $AT = ${c} \times ${frac(a, b)} = ${L}$ m.`
    });
  };
  const quadriPythagore = () => {
    const [a, b, d, c, e] = pick([[3, 4, 5, 12, 13], [6, 8, 10, 24, 26], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [9, 12, 15, 36, 39], [12, 16, 20, 21, 29], [12, 16, 20, 15, 25], [7, 24, 25, 60, 65], [15, 20, 25, 60, 65], [5, 12, 13, 84, 85], [16, 12, 20, 48, 52], [8, 6, 10, 24, 26]]);
    // Angle droit en B pour ABC, en C pour ACD
    const K = { B: [0, 0], A: [0, -a], C: [b, 0] }, u = [a / d, b / d], D0 = [K.C[0] + u[0] * c, K.C[1] - u[1] * c], pts = [K.A, K.B, K.C, D0], x0 = Math.min(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), W = Math.max(...pts.map((p) => p[0])) - x0, H = Math.max(...pts.map((p) => p[1])) - y0, k = Math.min(230 / W, 170 / H), T = ([x, y]) => [48 + (x - x0) * k, 24 + (y - y0) * k], [A, B, E, D] = pts.map(T);
    const m = (P, Q, t, dx, dy) => tx((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy, t, C.t, 'middle', 13), g = svg(320, f1(Math.max(B[1], E[1]) + 34), `Quadrilatère ABCD partagé par la diagonale AC. Le triangle ABC est rectangle en B, le triangle ACD est rectangle en C. AB = ${a}, BC = ${b}, CD = ${c}.`, po([A, B, E, D], C.t, C.v, 0.1, 2) + ln(...A, ...E, C.m, 1.6, '5 4') + droit(B, A, E, 9) + droit(E, A, D, 9) + tx(A[0] - 11, A[1] + 2, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(E[0] + 6, E[1] + 16, 'C') + tx(D[0] + 10, D[1] - 6, 'D') + m(A, B, a, -13, 5) + m(B, E, b, 0, 17) + m(E, D, c, 14, 10));
    const aire = rnd(0, 1), v = aire ? a * b / 2 + d * c / 2 : a + b + c + e;
    return exo({
      title: aire ? 'Aire d\'un quadrilatère partagé en deux triangles' : 'Périmètre d\'un quadrilatère partagé en deux triangles', skill: 'Enchaîner deux raisonnements avec Pythagore', statement: r`Les longueurs sont en mètres. La figure n'est pas forcément à l'échelle.${g}**${aire ? 'Quelle est l\'aire du quadrilatère $ABCD$, en m² ?' : 'Quel est le périmètre du quadrilatère $ABCD$, en mètres ?'}**`, answer: rep(v), placeholder: aire ? 'En m²' : 'En mètres',
      hint1: r`Calculez d'abord la diagonale $AC$.`, hint2: aire ? r`Dans le triangle $ACD$, rectangle en $C$, les côtés de l'angle droit sont $[AC]$ et $[CD]$.` : r`Il manque la longueur $AD$ : c'est l'hypoténuse du triangle $ACD$.`,
      solution: r`Triangle $ABC$ rectangle en $B$ : $AC^2 = ${a}^2 + ${b}^2 = ${d * d}$, donc $AC = ${d}$ m.

${aire ? r`Aire de $ABC$ : $${frac(r`${a} \times ${b}`, 2)} = ${nb(a * b / 2)}$ m². Aire de $ACD$ : $${frac(r`${d} \times ${c}`, 2)} = ${nb(d * c / 2)}$ m².

Aire totale : $${nb(a * b / 2)} + ${nb(d * c / 2)} = ${nb(v)}$ m².` : r`Triangle $ACD$ rectangle en $C$ : $AD^2 = ${d}^2 + ${c}^2 = ${nb(e * e)}$, donc $AD = ${e}$ m.

Périmètre : $${a} + ${b} + ${c} + ${e} = ${v}$ m. La diagonale n'en fait pas partie.`}`
    });
  };
  const tour = () => {
    let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
    const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
    return exo({
      title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
      answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
      solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
    });
  };

  // ===================================================================== crpe-10 : quadrilatères, transformations, solides
  const ELEVE_10 = [
    {
      consigne: 'On agrandit une figure et on demande sa nouvelle aire, en cm².', texte: true, tirer: () => [rnd(3, 20), rnd(3, 6)], montre: ([a, k]) => r`aire de $${a}$ cm², longueurs multipliées par $${k}$`,
      juste: { f: ([a, k]) => a * k * k, t: r`Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$.` },
      regles: [
        { t: 'Il multiplie l\'aire par le rapport.', f: ([a, k]) => a * k, o: 'Il applique aux aires ce qui est vrai pour les longueurs. On peut dessiner un carreau et son agrandissement, puis compter.' },
        { t: 'Il multiplie l\'aire par le double du rapport.', f: ([a, k]) => 2 * a * k, o: 'Il sait que les deux dimensions changent, mais il ajoute les effets au lieu de les multiplier.' },
        { t: 'Il multiplie l\'aire par le cube du rapport.', f: ([a, k]) => a * k ** 3, o: 'Il confond aire et volume. On lui fait compter le nombre de longueurs multipliées dans la formule.' },
        { t: 'Il ajoute le rapport à l\'aire.', f: ([a, k]) => a + k, o: 'C\'est le modèle additif. On lui rappelle qu\'un agrandissement multiplie les longueurs.' }
      ], piste: 'Divisez chaque réponse par l\'aire de départ, puis comparez au rapport.'
    },
    {
      consigne: 'On demande le nombre d\'arêtes d\'un prisme droit.', texte: true, tirer: () => rnd(4, 12), montre: (n) => r`base à $${n}$ côtés`,
      juste: { f: (n) => 3 * n, t: 'Il y a les côtés des deux bases, et une arête latérale pour chaque sommet de la base.' },
      regles: [
        { t: 'Il compte seulement les arêtes des deux bases.', f: (n) => 2 * n, o: 'Il oublie les arêtes qui relient les deux bases, souvent cachées sur le dessin. Un squelette en pailles les fait apparaître.' },
        { t: 'Il compte les faces.', f: (n) => n + 2, o: 'Il confond les mots « face » et « arête ». On les fait toucher du doigt sur un solide.' },
        { t: 'Il additionne les côtés de toutes les faces, sans voir que chaque arête est comptée deux fois.', f: (n) => 6 * n, o: 'Il raisonne sur le patron à plat. On lui fait colorier une arête sur le solide : elle borde deux faces.' },
        { t: 'Il compte seulement les arêtes d\'une base.', f: (n) => n, o: 'Il ne considère que la face visible. On lui fait retourner le solide.' }
      ], piste: 'Pour un pavé droit, la base a 4 côtés : il y a 6 faces, 8 sommets et 12 arêtes.'
    }
  ];
  const AFFIRM_10 = {
    titre: 'Figures et solides : juger des affirmations', sujet: 'Les quadrilatères considérés ne sont pas croisés.', indice2: 'Dessinez un cerf-volant, un losange aplati, un rectangle allongé et un trapèze.',
    vrais: [
      [r`Tout carré est un losange.`, r`Un carré a quatre côtés égaux : c'est la définition du losange.`],
      [r`Un parallélogramme qui a un angle droit est toujours un rectangle.`, r`Ses angles opposés sont égaux et ses angles consécutifs ont pour somme $180°$ : tous valent $90°$.`],
      [r`Un quadrilatère dont les diagonales se coupent en leur milieu est toujours un parallélogramme.`, r`Ce milieu est un centre de symétrie : les côtés opposés sont parallèles.`],
      [r`Une symétrie axiale conserve les longueurs et les angles.`, r`On obtient une figure superposable, après retournement.`],
      [r`La section d'une pyramide par un plan parallèle à sa base est une réduction de cette base.`, r`Ses côtés sont parallèles à ceux de la base, et les longueurs sont proportionnelles.`],
      [r`Un cube a $12$ arêtes.`, r`$4$ sur chaque base et $4$ arêtes verticales.`]
    ],
    faux: [
      [r`Un quadrilatère dont les diagonales sont perpendiculaires est toujours un losange.`, r`Contre-exemple : un cerf-volant. Il faut aussi que les diagonales aient le même milieu.`],
      [r`Un quadrilatère dont les diagonales ont la même longueur est toujours un rectangle.`, r`Contre-exemple : un trapèze isocèle.`],
      [r`Tout rectangle est un carré.`, r`Contre-exemple : un rectangle de $3$ cm sur $5$ cm. C'est l'inverse qui est vrai.`],
      [r`Une homothétie de rapport $2$ conserve les longueurs.`, r`Elle les double. Ce sont les angles qui sont conservés.`],
      [r`Un quadrilatère qui a deux côtés parallèles est toujours un parallélogramme.`, r`Contre-exemple : un trapèze. Il faut deux paires de côtés parallèles.`],
      [r`Un parallélogramme a toujours un axe de symétrie.`, r`En général, il n'en a pas : une diagonale ne convient que pour un losange. Il a toujours un centre de symétrie.`]
    ]
  };
  const PREUVES_10 = [
    {
      titre: 'Ordonner une preuve : diagonales et parallélogramme', sujet: r`Les diagonales $[AC]$ et $[BD]$ d'un quadrilatère $ABCD$ ont le même milieu $O$. On veut démontrer que $ABCD$ est un parallélogramme.`,
      etapes: [
        r`Comme $O$ est le milieu de $[AC]$ et de $[BD]$, la symétrie de centre $O$ transforme $A$ en $C$ et $B$ en $D$.`,
        r`Cette symétrie transforme donc la droite $(AB)$ en la droite $(CD)$.`,
        r`Or une symétrie centrale transforme une droite en une droite parallèle : $(AB)$ et $(CD)$ sont parallèles.`,
        r`On fait le même raisonnement avec l'autre paire de côtés : $(BC)$ et $(DA)$ sont parallèles aussi.`,
        r`Les côtés opposés sont parallèles deux à deux : $ABCD$ est un parallélogramme.`
      ],
      retenir: r`Cette propriété permet de construire un parallélogramme avec une règle graduée, sans équerre.`
    },
    {
      titre: 'Ordonner une preuve : diagonales d\'un rectangle', sujet: r`$ABCD$ est un rectangle. On veut démontrer que ses diagonales ont la même longueur.`,
      etapes: [
        r`Le triangle $ABC$ est rectangle en $B$, donc $AC^2 = AB^2 + BC^2$.`,
        r`De la même façon, le triangle $BCD$ est rectangle en $C$, donc $BD^2 = BC^2 + CD^2$.`,
        r`Dans cette dernière égalité, on remplace $CD$ par $AB$, car les côtés opposés d'un rectangle sont égaux : $BD^2 = BC^2 + AB^2$.`,
        r`On compare avec l'égalité obtenue pour l'autre diagonale : $AC^2 = BD^2$.`,
        r`Des longueurs sont positives, donc l'égalité de leurs carrés donne $AC = BD$.`
      ],
      retenir: r`Attention à la réciproque : des diagonales égales ne suffisent pas. Il faut un parallélogramme au départ.`
    },
    {
      titre: 'Ordonner une preuve : somme des angles d\'un pentagone', sujet: r`$ABCDE$ est un pentagone convexe. On veut démontrer que la somme de ses angles vaut $540°$.`,
      etapes: [
        r`On trace les diagonales issues de $A$ : ce sont $[AC]$ et $[AD]$.`,
        r`Elles partagent le pentagone en trois triangles : $ABC$, $ACD$ et $ADE$.`,
        r`Les angles de ces trois triangles, mis ensemble, forment exactement les angles du pentagone.`,
        r`Or la somme des angles d'un triangle vaut $180°$ : on a donc $3 \times 180°$.`,
        r`On conclut : la somme des angles du pentagone est $540°$.`
      ],
      retenir: r`Avec $n$ côtés, on obtient $n - 2$ triangles : la somme des angles vaut $(n - 2) \times 180°$.`
    }
  ];
  const chasles = (tier) => {
    const L = G.shuffle(['A', 'B', 'C', 'D', 'E', 'M', 'N', 'K']), v = (a, b) => r`\overrightarrow{${a}${b}}`, [a, b, c, d] = L;
    const [e, s, ex] = tier === 1 ? pick([
      [`${v(a, b)} + ${v(b, c)}`, a + c, r`Le premier vecteur se termine en $${b}$, là où le second commence : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(b, c)} + ${v(a, b)}`, a + c, r`L'ordre de la somme ne compte pas : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(a, b)} + ${v(b, c)} + ${v(c, d)}`, a + d, r`On enchaîne deux fois la relation de Chasles : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$, puis $${v(a, c)} + ${v(c, d)} = ${v(a, d)}$.`]
    ]) : pick([
      [`${v(a, b)} - ${v(c, b)}`, a + c, r`$-${v(c, b)} = ${v(b, c)}$, donc la somme est $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
      [`${v(a, b)} - ${v(a, c)}`, c + b, r`$-${v(a, c)} = ${v(c, a)}$, donc la somme est $${v(c, a)} + ${v(a, b)} = ${v(c, b)}$.`],
      [`${v(c, d)} + ${v(a, b)} - ${v(c, b)}`, a + d, r`$-${v(c, b)} = ${v(b, c)}$. On range : $${v(a, b)} + ${v(b, c)} + ${v(c, d)} = ${v(a, d)}$.`]
    ]);
    return exo({
      title: tier === 1 ? 'Relation de Chasles : écrire un seul vecteur' : 'Relation de Chasles avec une soustraction', skill: 'Simplifier une somme de vecteurs', statement: r`**Écrire avec un seul vecteur :** $${e}$.

*Donner seulement les deux lettres, dans l'ordre. Par exemple, écrire ST pour $\overrightarrow{ST}$.*`, answer: s, placeholder: 'Deux lettres, ex. : ST',
      hint1: tier === 1 ? 'Cherchez la lettre où un vecteur se termine et où l\'autre commence.' : 'Remplacez la soustraction par l\'addition du vecteur opposé.', hint2: tier === 1 ? r`Relation de Chasles : $\overrightarrow{RS} + \overrightarrow{ST} = \overrightarrow{RT}$.` : r`$-\overrightarrow{RS} = \overrightarrow{SR}$ : on échange les deux lettres.`, solution: ex + r` La réponse est $${v(s[0], s[1])}$.`
    });
  };
  /** Les deux flèches et le point affiché ne se touchent pas : la figure reste lisible */
  const separes = (a, b, c, d, p) => {
    const L = (P, Q) => Array.from({ length: 13 }, (_, i) => [P[0] + (Q[0] - P[0]) * i / 12, P[1] + (Q[1] - P[1]) * i / 12]), A = L(a, b), B = L(c, d), loin = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 0.85;
    return A.every((P) => loin(P, p) && B.every((Q) => loin(P, Q))) && B.every((P) => loin(P, p));
  };
  const translations = (tier) => {
    let a, b, c, d, m, u, w, e; do { u = [rnd(-3, 4), rnd(-3, 3)]; w = [rnd(-3, 4), rnd(-3, 3)]; a = [rnd(0, 9), rnd(0, 6)]; b = [a[0] + u[0], a[1] + u[1]]; c = [rnd(0, 9), rnd(0, 6)]; d = [c[0] + w[0], c[1] + w[1]]; m = [rnd(0, 9), rnd(0, 6)]; e = [m[0] + u[0] + w[0], m[1] + u[1] + w[1]]; } while ([b, d, m, e].some(([x, y]) => x < 0 || x > 9 || y < 0 || y > 6) || !(u[0] || u[1]) || !(w[0] || w[1]) || new Set([a, b, c, d, m].map(String)).size < 5 || (u[0] + w[0] === 0 && u[1] + w[1] === 0) || !separes(a, b, c, d, tier > 1 ? e : m));
    const X = (x) => 28 + x * 31, Y = (y) => 196 - y * 28, fl = (P, Q, k) => { const p = [X(P[0]), Y(P[1])], q = [X(Q[0]), Y(Q[1])], t = Math.atan2(q[1] - p[1], q[0] - p[0]), g = (s) => [q[0] - 10 * Math.cos(t + s), q[1] - 10 * Math.sin(t + s)]; return ln(p[0], p[1], q[0], q[1], k, 2.4) + po([q, g(0.42), g(-0.42)], k, k, 1, 1); }, pt = (P, n, k = C.t) => `<circle cx="${X(P[0])}" cy="${Y(P[1])}" r="3.2" fill="${k}"/>` + tx(X(P[0]) + 9, Y(P[1]) - 6, n, k, 'middle', 13);
    const inv = tier > 1, vu = inv ? e : m, s = (P) => `(${P[0]} ; ${P[1]})`, g = svg(330, 222, `Quadrillage repéré, abscisses de 0 à 9, ordonnées de 0 à 6. Points : A${s(a)}, B${s(b)}, C${s(c)}, D${s(d)} et ${inv ? 'N' : 'M'}${s(vu)}. Une flèche va de A à B, une autre de C à D.`,
      Array.from({ length: 10 }, (_, i) => ln(X(i), Y(0), X(i), Y(6), C.m, i ? 0.4 : 1.4) + tx(X(i), 213, i, C.m, 'middle', 11)).join('') + Array.from({ length: 7 }, (_, i) => ln(X(0), Y(i), X(9), Y(i), C.m, i ? 0.4 : 1.4) + tx(17, Y(i) + 4, i, C.m, 'middle', 11)).join('') + fl(a, b, C.b) + fl(c, d, C.o) + pt(a, 'A', C.b) + pt(b, 'B', C.b) + pt(c, 'C', C.o) + pt(d, 'D', C.o) + pt(vu, inv ? 'N' : 'M', C.r)), sg = (n) => (!n ? 'aucun déplacement horizontal' : n < 0 ? `${-n} vers la gauche` : `${n} vers la droite`), sv = (n) => (!n ? 'aucun déplacement vertical' : n < 0 ? `${-n} vers le bas` : `${n} vers le haut`), S = [u[0] + w[0], u[1] + w[1]];
    return exo({
      title: inv ? 'Deux translations à la suite : retrouver le point de départ' : 'Deux translations à la suite', skill: 'Composer deux translations', statement: `On applique la translation qui transforme $A$ en $B$, puis la translation qui transforme $C$ en $D$.${g}${inv ? r`Le point $M$ a pour image finale le point $N$. **Quelles sont les coordonnées de $M$ ?**` : r`**Quelles sont les coordonnées de l'image finale du point $M$ ?**`}`, answer: `(${(inv ? m : e).join(' ; ')})`, placeholder: 'Ex. : (3 ; 5)',
      hint1: 'Traduisez chaque flèche par un déplacement horizontal et un déplacement vertical.', hint2: inv ? 'Ajoutez les deux déplacements, puis faites-les en sens inverse à partir de N.' : 'Ajoutez les deux déplacements, puis appliquez le total au point M.',
      solution: r`De $A$ à $B$ : ${sg(u[0])}, ${sv(u[1])}. De $C$ à $D$ : ${sg(w[0])}, ${sv(w[1])}. Au total : ${sg(S[0])}, ${sv(S[1])}.

${inv ? r`On part de $N(${e[0]} ; ${e[1]})$ et on fait le trajet inverse : $M(${m[0]} ; ${m[1]})$.` : r`On part de $M(${m[0]} ; ${m[1]})$ : l'image finale a pour coordonnées $(${e[0]} ; ${e[1]})$.`}

**À retenir.** Deux translations à la suite donnent une translation : leurs vecteurs s'ajoutent.`
    });
  };
  const quatriemeAngle = () => {
    let a, b, c, d; do { a = rnd(55, 130); b = rnd(55, 130); c = rnd(55, 130); d = 360 - a - b - c; } while (d < 45 || d > 140 || new Set([a, b, c, d]).size < 4);
    return exo({
      title: 'Quatrième angle d\'un quadrilatère', skill: 'Utiliser la somme des angles d\'un quadrilatère', statement: r`$ABCD$ est un quadrilatère convexe. On donne $\widehat{A} = ${a}°$, $\widehat{B} = ${b}°$ et $\widehat{C} = ${c}°$.

**Quelle est la mesure de l'angle $\widehat{D}$, en degrés ?**`, answer: String(d), placeholder: 'En degrés', hint1: 'Une diagonale partage le quadrilatère en deux triangles.', hint2: r`La somme des angles d'un quadrilatère convexe est $2 \times 180° = 360°$.`,
      solution: r`Une diagonale partage $ABCD$ en deux triangles : la somme des quatre angles est $2 \times 180 = 360$ degrés.

$\widehat{D} = 360 - ${a} - ${b} - ${c} = ${d}°$.`
    });
  };
  const polygoneRegulier = () => {
    const [n, nom] = pick([[5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [9, 'polygone à 9 côtés'], [10, 'décagone'], [12, 'dodécagone'], [15, 'polygone à 15 côtés'], [18, 'polygone à 18 côtés'], [20, 'polygone à 20 côtés']]), S = (n - 2) * 180, m = rnd(0, 2), a = S / n;
    const [q, v, ex] = [[`**Quelle est la somme des angles d'un ${nom} convexe, en degrés ?**`, S, r`Les diagonales issues d'un sommet partagent ce polygone en $${n} - 2 = ${n - 2}$ triangles. La somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés.`], [`**Combien mesure un angle entre deux côtés consécutifs d'un ${nom} régulier, en degrés ?**`, a, r`Le polygone se partage en $${n - 2}$ triangles : la somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés. Les $${n}$ angles sont égaux : $${nb(S)} \div ${n} = ${a}$ degrés.`], [r`Chaque angle entre deux côtés consécutifs d'un polygone régulier mesure $${a}°$. **Combien ce polygone a-t-il de côtés ?**`, n, r`À chaque sommet, l'angle extérieur est $180 - ${a} = ${180 - a}$ degrés. En faisant le tour, on tourne de $360$ degrés : il y a $360 \div ${180 - a} = ${n}$ côtés.

**Contrôle.** $(${n} - 2) \times 180 \div ${n} = ${a}$.`]][m];
    return exo({ title: 'Angles d\'un polygone', skill: 'Décomposer un polygone en triangles', statement: q, answer: String(v), placeholder: m < 2 ? 'En degrés' : 'Nombre de côtés', hint1: m < 2 ? 'Tracez toutes les diagonales issues d\'un même sommet. Combien de triangles obtient-on ?' : 'De combien tourne-t-on à chaque sommet quand on fait le tour du polygone ?', hint2: m < 2 ? r`Avec $n$ côtés, on obtient $n - 2$ triangles, dont la somme des angles est $180°$ chacun.` : r`L'angle extérieur vaut $180 - ${a}$ degrés. Sur un tour complet, ces angles ont pour somme $360°$.`, solution: ex });
  };
  const cylindreCoupe = () => {
    const [d, l, R] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]), h = rnd(6, 24), aire = rnd(0, 1), k = 62 / R, O = [90, 82], M = [90 - l * k, 82 + d * k], N = [90 + l * k, 82 + d * k];
    return exo({
      title: 'Section d\'un cylindre parallèle à son axe', skill: 'Se ramener à une figure plane', statement: `On coupe un cylindre de rayon $${R}$ cm et de hauteur $${h}$ cm par un plan parallèle à son axe, à $${d}$ cm de l'axe. La section est un rectangle. La figure montre le cylindre **vu de dessus** : $[MN]$ est un côté de la section.${svg(180, 164, `Cercle de centre O et de rayon ${R} cm. La corde MN est à ${d} cm du centre O. H est le milieu de MN, et OH est perpendiculaire à MN.`, `<circle cx="90" cy="82" r="62" fill="${C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="2"/>` + ln(...M, ...N, C.r, 2.6) + ln(...O, 90, 82 + d * k, C.t, 1.6, '4 3') + ln(...O, ...N, C.b, 1.6) + droit([90, 82 + d * k], O, N, 7) + `<circle cx="90" cy="82" r="3" fill="${C.t}"/>` + tx(82, 78, 'O') + tx(M[0] - 9, M[1] + 9, 'M') + tx(N[0] + 9, N[1] + 9, 'N') + tx(90, 82 + d * k + 16, 'H'))}**${aire ? 'Quelle est l\'aire de la section, en cm² ?' : 'Quelle est la longueur $MN$, en centimètres ?'}**`,
      answer: String(aire ? 2 * l * h : 2 * l), placeholder: aire ? 'En cm²' : 'En cm', hint1: r`Dans le triangle $OHN$, que représentent $OH$ et $ON$ ?`, hint2: r`Le triangle $OHN$ est rectangle en $H$ : calculez $HN$, puis doublez.`,
      solution: r`$OH = ${d}$ cm est la distance de l'axe au plan, et $ON = ${R}$ cm est un rayon. Le triangle $OHN$ est rectangle en $H$ : $HN^2 = ${R}^2 - ${d}^2 = ${l * l}$, donc $HN = ${l}$ cm.

$H$ est le milieu de $[MN]$ : $MN = 2 \times ${l} = ${2 * l}$ cm.${aire ? r`

L'autre dimension du rectangle est la hauteur du cylindre : l'aire est $${2 * l} \times ${h} = ${2 * l * h}$ cm².` : ''}`
    });
  };
  const diagonales = () => {
    const n = rnd(6, 16), D = n * (n - 3) / 2, inv = rnd(0, 1);
    return exo({
      title: 'Compter les diagonales d\'un polygone', skill: 'Dénombrer sans compter deux fois', statement: inv ? r`Un polygone convexe a exactement $${D}$ diagonales.

**Combien a-t-il de côtés ?**` : r`**Combien de diagonales possède un polygone convexe à $${n}$ côtés ?**`, answer: String(inv ? n : D), placeholder: 'Un entier', hint1: r`Combien de diagonales partent d'un même sommet, dans un polygone à ${inv ? '$n$' : `$${n}$`} côtés ?`, hint2: 'D\'un sommet, on ne trace de diagonale ni vers lui-même ni vers ses deux voisins. Chaque diagonale a deux extrémités : elle est comptée deux fois.',
      solution: inv ? r`Avec $n$ côtés, il part $n - 3$ diagonales de chaque sommet, et chacune est comptée deux fois : il y en a $\dfrac{n(n - 3)}{2}$.

On cherche $n(n - 3) = ${2 * D}$. Deux nombres entiers dont l'écart est $3$ et le produit $${2 * D}$ : $${n} \times ${n - 3} = ${2 * D}$. Le polygone a $${n}$ côtés.` : r`De chaque sommet partent $${n} - 3 = ${n - 3}$ diagonales. Pour les $${n}$ sommets, cela fait $${n} \times ${n - 3} = ${n * (n - 3)}$ extrémités.

Chaque diagonale a deux extrémités : il y en a $${n * (n - 3)} \div 2 = ${D}$.`
    });
  };
  const solideTronque = () => {
    const [nom, S, A, F, d] = pick([['un cube', 8, 12, 6, 3], ['un tétraèdre', 4, 6, 4, 3], ['un prisme droit à base triangulaire', 6, 9, 5, 3], ['un prisme droit à base hexagonale', 12, 18, 8, 3], ['un prisme droit à base pentagonale', 10, 15, 7, 3]]), k = rnd(1, S), m = rnd(0, 2), v = [S + 2 * k, A + 3 * k, F + k][m];
    return exo({
      title: 'Couper les coins d\'un solide', skill: 'Dénombrer les éléments d\'un solide', statement: r`On part d'${nom}. On coupe $${k}$ de ses sommets : chaque coupe est petite et enlève un seul coin. Les coupes ne se touchent pas.

**Combien ${['de sommets', 'd\'arêtes', 'de faces'][m]} le nouveau solide possède-t-il ?**`, answer: String(v), placeholder: 'Un entier', hint1: `Que se passe-t-il quand on coupe un seul coin, où se rejoignent ${d} arêtes ?`, hint2: 'Une coupe crée une petite face triangulaire : trois sommets et trois arêtes apparaissent, un sommet disparaît.',
      solution: r`Au départ : $${S}$ sommets, $${A}$ arêtes et $${F}$ faces.

${[r`Chaque coupe enlève $1$ sommet et en crée $3$ : $${S} + ${k} \times 2 = ${v}$ sommets.`, r`Chaque coupe crée $3$ arêtes, et les anciennes arêtes sont seulement raccourcies : $${A} + ${k} \times 3 = ${v}$ arêtes.`, r`Chaque coupe crée une face triangulaire : $${F} + ${k} = ${v}$ faces.`][m]}

**Contrôle.** Pour le nouveau solide, sommets $-$ arêtes $+$ faces $= ${S + 2 * k} - ${A + 3 * k} + ${F + k} = 2$ : la relation d'Euler est vérifiée.`
    });
  };
  const sectionPyramide = () => {
    let p, q, u, c; do { p = rnd(1, 4); q = rnd(2, 6); u = rnd(2, 6); c = q * rnd(1, 5); } while (p >= q || pgcd(p, q) > 1); const H = q * u, x = p * u, s = c * p / q, v = rnd(0, 1);
    return exo({
      title: v ? 'À quelle hauteur a-t-on coupé la pyramide ?' : 'Volume enlevé à une pyramide', skill: 'Utiliser une réduction dans une section', statement: r`Une pyramide régulière a pour base un carré de $${c}$ cm de côté. Sa hauteur est $${H}$ cm. On la coupe par un plan parallèle à la base : la section est un carré ${v ? r`d'aire $${nb(s * s)}$ cm²` : r`de $${nb(s)}$ cm de côté`}.

**${v ? 'À quelle distance du sommet le plan passe-t-il, en centimètres ?' : 'Quel est le volume de la petite pyramide enlevée, en cm³ ?'}**${v ? '' : ' *(fraction ou valeur exacte)*'}`, answer: v ? String(x) : fracRep(s * s * x, 3), placeholder: v ? 'En cm' : 'En cm³',
      hint1: 'La petite pyramide est une réduction de la grande. Quel est le rapport de réduction ?', hint2: v ? r`Le côté de la section est $\sqrt{${nb(s * s)}}$ cm. Comparez-le à $${c}$ cm.` : r`Le rapport des côtés est aussi celui des hauteurs. Puis $V = \dfrac{\text{aire de la base} \times \text{hauteur}}{3}$.`,
      solution: r`${v ? r`La section a pour côté $\sqrt{${nb(s * s)}} = ${nb(s)}$ cm. ` : ''}Le rapport de réduction est $${s === p ? fracTex(p, q) : frac(nb(s), c) + ' = ' + fracTex(p, q)}$. La petite pyramide a donc pour hauteur $${fracTex(p, q)} \times ${H} = ${x}$ cm.

${v ? r`Le plan passe à $${x}$ cm du sommet.

**Attention.** Le rapport des aires est $${fracTex(p * p, q * q)}$ : c'est le carré du rapport des longueurs.` : r`Son volume est $${frac(r`${nb(s * s)} \times ${x}`, 3)} = ${s * s * x % 3 ? frac(s * s * x, 3) : nb(s * s * x / 3)}$ cm³.`}`
    });
  };

  // ===================================================================== crpe-11 : algorithmique
  const ELEVE_11 = [
    {
      consigne: 'On demande le nombre affiché à la fin d\'un script.', texte: true, tirer: () => [rnd(2, 9), rnd(3, 6), rnd(2, 9)], montre: ([a, k, b]) => r`mettre $s$ à $${a}$ ; répéter $${k}$ fois « ajouter $${b}$ à $s$ » ; dire $s$`,
      juste: { f: ([a, k, b]) => a + k * b, t: 'La valeur de départ est conservée, puis on ajoute autant de fois que le nombre de passages.' },
      regles: [
        { t: 'Il exécute une seule fois le contenu de la boucle.', f: ([a, , b]) => a + b, o: 'Il lit le script comme une suite d\'instructions simples. On lui fait mimer le script avec des jetons.' },
        { t: 'Il oublie la valeur de départ.', f: ([, k, b]) => k * b, o: 'Il ne regarde que la boucle. Un tableau de suivi commence toujours par la ligne « avant la boucle ».' },
        { t: 'Il ajoute les deux nombres, puis multiplie par le nombre de passages.', f: ([a, k, b]) => (a + b) * k, o: 'Il répète aussi la première instruction. On observe le décalage : elle est placée avant la boucle, pas dedans.' },
        { t: 'Il fait un passage de moins que prévu.', f: ([a, k, b]) => a + (k - 1) * b, o: 'Il compte la valeur de départ comme un premier passage. On numérote les passages dans le tableau de suivi.' }
      ], piste: 'Dressez le tableau de suivi, puis cherchez quelle ligne l\'élève a lue ou sautée.'
    },
    {
      consigne: 'Un script fait tracer au lutin un polygone régulier. On demande de combien de degrés le lutin doit tourner à chaque sommet.', texte: true, tirer: () => pick([3, 5, 6, 9, 10, 12, 15, 18, 20]), montre: (n) => r`polygone régulier à $${n}$ côtés`,
      juste: { f: (n) => 360 / n, t: 'En faisant le tour de la figure, le lutin tourne en tout de 360 degrés.' },
      regles: [
        { t: 'Il donne l\'angle entre deux côtés de la figure.', f: (n) => 180 - 360 / n, o: 'Il pense à l\'angle qu\'il voit dans la figure, et non au virage du lutin. On lui fait parcourir la figure à pied.' },
        { t: 'Il divise 180 degrés par le nombre de côtés.', f: (n) => 180 / n, o: 'Il se souvient de la somme des angles du triangle. On lui demande dans quelle direction le lutin regarde à la fin.' },
        { t: 'Il donne la somme des angles du polygone.', f: (n) => 180 * (n - 2), o: 'Il connaît une formule, mais elle répond à une autre question. On revient au mouvement du lutin.' },
        { t: 'Il répond toujours un tour complet.', f: () => 360, o: 'Il sait que le lutin fait un tour en tout, mais oublie de le partager entre les sommets.' }
      ], piste: r`Calculez $360 \div n$, l'angle intérieur, puis cherchez le lien avec ses réponses.`
    }
  ];
  const PREUVES_11 = [
    () => { const n = rnd(4, 12), q = pick(['une fête de l\'école', 'une sortie', 'la bibliothèque']); return {
      titre: 'Ordonner un programme : partager une dépense', code: true, sujet: r`Pour ${q}, deux classes partagent à égalité le prix de $${n}$ articles. Un script demande les prix l'un après l'autre, puis affiche une seule fois la part d'une classe. La variable $t$ contient le total, puis la part.`,
      etapes: ['mettre t à (0)', `répéter ${n} fois`, '    demander [Prix ?] et attendre', '    ajouter (réponse) à t', 'mettre t à (t / 2)', 'dire (t)'],
      retenir: 'Ce qui est fait une seule fois est placé avant ou après la boucle : la mise à zéro avant, le partage et l\'affichage après.' }; },
    () => { const a = rnd(2, 9), k = rnd(4, 9); return {
      titre: 'Ordonner un programme : une somme de doubles', code: true, sujet: r`Un script calcule la somme de $${k + 1}$ nombres. Le premier est $${a}$, et chacun des suivants est le double du précédent : $${a} + ${2 * a} + ${4 * a} + \ldots$ La variable $n$ contient le dernier nombre calculé et $s$ la somme.`,
      etapes: [`mettre n à (${a})`, 'mettre s à (n)', `répéter ${k} fois`, '    mettre n à (2 * n)', '    ajouter (n) à s', 'dire (s)'],
      retenir: 'La somme contient déjà le premier nombre avant la boucle. Il faut donc doubler avant d\'ajouter, sinon ce premier nombre serait compté deux fois.' }; },
    () => { const m = pick(['bonjour', 'merci', 'bravo', 'au revoir']), k = pick([2, 3, 5, 10]); return {
      titre: 'Ordonner un programme : multiple ou non', code: true, sujet: r`Un script demande un nombre et dit s'il est multiple de $${k}$. Il termine toujours par « ${m} ».`,
      etapes: ['demander [Un nombre ?] et attendre', `si ((reste de (réponse) divisé par (${k})) = 0) alors`, '    dire [multiple]', 'sinon', '    dire [non multiple]', `dire [${m}]`],
      retenir: 'Le mot « sinon » est aligné avec « si ». La dernière instruction n\'est pas décalée : elle est exécutée dans tous les cas.' }; }
  ];
  const cmp = (op, a, b) => ({ '<': a < b, '>': a > b, '=': a === b })[op];
  const conditionComposee = () => {
    const [v, a, b, p, q] = [rnd(1, 30), rnd(5, 14), rnd(16, 26), rnd(2, 9), rnd(10, 40)], [lie, o1, o2] = pick([['et', '>', '<'], ['ou', '<', '>']]), A = cmp(o1, v, a), B = cmp(o2, v, b), T = lie === 'et' ? A && B : A || B, n = T ? v * p : v + q, vf = (x) => (x ? 'vraie' : 'fausse');
    return exo({
      title: 'Condition composée avec « et » ou « ou »', skill: 'Évaluer une condition composée', statement: `Voici un script.${scratch(`mettre n à (${v})\nsi ((n ${o1} ${a}) ${lie} (n ${o2} ${b})) alors\n    mettre n à (${p} * n)\nsinon\n    ajouter (${q}) à n\ndire (n)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Pour $n = ${v}$, dites si chacune des deux petites conditions est vraie ou fausse.`, hint2: lie === 'et' ? 'Avec « et », il faut que les deux soient vraies.' : 'Avec « ou », il suffit qu\'une des deux soit vraie.',
      solution: r`Pour $n = ${v}$, « $n ${o1} ${a}$ » est ${vf(A)} et « $n ${o2} ${b}$ » est ${vf(B)}. Avec « ${lie} », la condition est donc ${vf(T)}.

Le lutin exécute ${T ? r`le premier bloc : $${p} \times ${v} = ${n}$` : r`le bloc « sinon » : $${v} + ${q} = ${n}$`}. Il affiche $${n}$.`
    });
  };
  const echange = () => {
    const a = rnd(2, 20), b = rnd(2, 20, [a]), m = rnd(0, 2), k = rnd(2, 5), code = [`mettre c à (a)\nmettre a à (b)\nmettre b à (c)`, `mettre a à (b)\nmettre b à (a)`, `mettre a à (a + b)\nmettre b à (a - b)`][m], fin = [[b, a], [b, b], [a + b, a]][m], i = rnd(0, 1), res = i ? fin[1] : fin[0];
    return exo({
      title: 'Suivre l\'échange de deux variables', skill: 'Distinguer ancienne et nouvelle valeur', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\n${code}\ndire (${k} * ${i ? 'b' : 'a'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(k * res), placeholder: 'Un entier',
      hint1: 'Dressez un tableau avec une ligne par instruction et une colonne par variable.', hint2: 'Quand on écrit « mettre a à … », l\'ancienne valeur de $a$ est perdue.',
      solution: [r`$c$ garde la valeur $${a}$, puis $a$ prend la valeur $${b}$ et $b$ prend la valeur $${a}$ : les deux valeurs sont échangées.`, r`$a$ prend la valeur $${b}$. L'ancienne valeur $${a}$ est perdue : à la ligne suivante, $b$ reçoit la nouvelle valeur de $a$, donc $${b}$. L'échange n'a pas eu lieu, il fallait une troisième variable.`, r`$a$ prend la valeur $${a} + ${b} = ${a + b}$. Puis $b$ prend la valeur $${a + b} - ${b} = ${a}$.`][m] + r`

À la fin, $${i ? 'b' : 'a'} = ${res}$. Le lutin affiche $${k} \times ${res} = ${k * res}$.`
    });
  };
  const passages = (tier) => {
    let a, p, L, x, k, c; do { a = rnd(1, 12); p = rnd(3, 9); L = tier === 1 ? rnd(20, 60) : rnd(80, 900); x = a; k = 0; c = tier === 1 ? null : [pick([2, 3]), rnd(1, 9)]; while (x <= L && k < 60) { x = tier === 1 ? x + p : x * c[0] + c[1]; k++; } } while (k < 3 || k > 12);
    const l = []; for (let y = a, i = 0; i <= k; i++) { l.push(y); y = tier === 1 ? y + p : y * c[0] + c[1]; }
    const inv = tier > 1 && rnd(0, 1);
    return exo({
      title: tier === 1 ? 'Combien de passages dans la boucle ?' : 'Boucle « jusqu\'à ce que » : passages et valeur finale', skill: 'Suivre une boucle conditionnelle', statement: `Voici un script.${scratch(`mettre n à (${a})\nrépéter jusqu'à ce que (n > ${L})\n    ${tier === 1 ? `ajouter (${p}) à n` : `mettre n à ((${c[0]} * n) + ${c[1]})`}\ndire (n)`)}**${inv ? 'Quel nombre le lutin affiche-t-il ?' : 'Combien de passages la boucle fait-elle ?'}**`, answer: String(inv ? x : k), placeholder: 'Un entier',
      hint1: r`Écrivez les valeurs successives de $n$ et comptez les passages, pas les valeurs.`, hint2: r`On s'arrête dès que $n$ dépasse strictement $${L}$. Après le premier passage, $n = ${l[1]}$.`,
      solution: r`Valeurs successives de $n$ : $${l[0]}$ au départ, puis $${l.slice(1).map(nb).join('$, $')}$.

La boucle s'arrête quand $n = ${nb(x)}$, car $${nb(x)} > ${L}$. ${inv ? r`Le lutin affiche $${nb(x)}$, après $${k}$ passages.` : r`Il y a eu $${k}$ passages : la valeur de départ n'en est pas un.`}`
    });
  };
  const tableauSuivi = () => {
    const a = rnd(1, 6), d = rnd(1, 4), k = rnd(4, 5), m = rnd(0, 1), lig = [[a, 0]]; for (let i = 0; i < k; i++) { const [n, s] = lig[i]; lig.push(m ? [n + d, s + n + d] : [n + d, s + n]); }
    const L = rnd(2, k), j = rnd(0, 1) ? 1 : (L > 2 ? 0 : 1), res = lig[L][j];
    return exo({
      title: 'Compléter un tableau de suivi', skill: 'Suivre deux variables dans une boucle', statement: `Voici un script, puis son tableau de suivi.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter ${k} fois\n    ${m ? `ajouter (${d}) à n\n    ajouter (n) à s` : `ajouter (n) à s\n    ajouter (${d}) à n`}`)}\n\n| Moment | $n$ | $s$ |\n|:---|:---:|:---:|\n${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | ${i === L ? (j ? '…' : '**?**') : `$${n}$`} | ${i === L ? (j ? '**?**' : '…') : i > 1 ? '…' : `$${s}$`} |`).join('\n')}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier',
      hint1: 'Complétez le tableau ligne par ligne, sans sauter d\'étape.', hint2: m ? r`Dans la boucle, $n$ change **avant** d'être ajouté à $s$.` : r`Dans la boucle, on ajoute à $s$ la valeur de $n$ **avant** qu'elle change.`,
      solution: r`${m ? r`À chaque passage, $n$ augmente de $${d}$, puis cette nouvelle valeur est ajoutée à $s$.` : r`À chaque passage, la valeur actuelle de $n$ est ajoutée à $s$, puis $n$ augmente de $${d}$.`}

| Moment | $n$ | $s$ |
|:---|:---:|:---:|
${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | $${n}$ | $${s}$ |`).join('\n')}

Le nombre cherché est $${res}$.`
    });
  };
  const compterCondition = () => {
    let a, b, t, l; const N = pick([20, 30, 40]); do { a = rnd(4, N / 2); b = rnd(N / 2 + 1, N - 3); t = rnd(0, 2); l = Array.from({ length: N }, (_, i) => i + 1).filter((n) => [n > a && n < b, n < a || n > b, n > a && n % 2 === 0][t]); } while (l.length < 4 || l.length > N - 3);
    const c = [`(n > ${a}) et (n < ${b})`, `(n < ${a}) ou (n > ${b})`, `(n > ${a}) et ((reste de (n) divisé par (2)) = 0)`][t];
    return exo({
      title: 'Compter les nombres qui vérifient une condition', skill: 'Interpréter une condition composée', statement: r`On teste la condition suivante pour tous les entiers $n$ de $1$ à $${N}$ :

${cellule(c)}

**Pour combien de ces entiers la condition est-elle vraie ?**`, answer: String(l.length), placeholder: 'Un entier', hint1: 'Placez les entiers sur une droite et coloriez ceux qui conviennent.', hint2: ['Avec « et », on garde les nombres qui conviennent aux deux conditions. Les bornes sont exclues.', 'Avec « ou », on garde les nombres qui conviennent à au moins une condition. Les bornes sont exclues.', 'Un reste nul dans la division par 2 veut dire que le nombre est pair.'][t],
      solution: [r`Il faut $n > ${a}$ et $n < ${b}$ : les entiers de $${a + 1}$ à $${b - 1}$. Il y en a $${b - 1} - ${a + 1} + 1 = ${l.length}$.`, r`Les entiers plus petits que $${a}$ vont de $1$ à $${a - 1}$ : il y en a $${a - 1}$. Ceux qui dépassent $${b}$ vont de $${b + 1}$ à $${N}$ : il y en a $${N - b}$. En tout : $${l.length}$.`, r`Il faut un nombre pair, strictement supérieur à $${a}$ : de $${l[0]}$ à $${l[l.length - 1]}$, de $2$ en $2$. Il y en a $${l.length}$.`][t]
    });
  };
  const negation = () => {
    const a = rnd(3, 12), b = a + rnd(5, 20), m = rnd(0, 1), F = (o1, l, o2) => `(n ${o1} ${a}) ${l} (n ${o2} ${b})`, dep = m ? F('<', 'ou', '>') : F('>', 'et', '<');
    const o = m ? [F('≥', 'et', '≤'), F('>', 'et', '<'), F('≥', 'ou', '≤'), F('>', 'ou', '<')] : [F('≤', 'ou', '≥'), F('<', 'ou', '>'), F('≤', 'et', '≥'), F('<', 'et', '>')];
    return qcm({
      title: 'Écrire le contraire d\'une condition', skill: 'Nier une condition composée', statement: r`Un élève a écrit « si ${cellule(dep)} alors ». Pour traiter les autres cas, il cherche la condition contraire, vraie exactement quand la première est fausse.

**Quelle condition convient ?**`, options: o.map(cellule),
      explanations: ['', r`Testez $n = ${a}$ : la première condition est fausse, et celle-ci est fausse aussi. Que devient la borne quand on prend le contraire ?`,
        ...['Que devient ce mot', 'Que deviennent ce mot et les bornes'].map((q) => m ? r`Testez $n = ${b + 1}$ : la première condition est vraie, et celle-ci aussi, à cause du mot « ou ». ${q} dans le contraire ?` : r`Testez $n = ${a - 1}$ : la première condition est fausse, et celle-ci aussi, à cause du mot « et ». ${q} dans le contraire ?`)], hint1: r`Testez les nombres $${a}$ et $${b}$, puis un nombre entre les deux et un nombre au-delà.`, hint2: 'Le contraire de « A et B » est « non A ou non B ». Le contraire de « A ou B » est « non A et non B ».',
      solution: `La condition ${cellule(o[0])} convient. Le contraire d'une condition avec « ${m ? 'ou' : 'et'} » s'écrit avec « ${m ? 'et' : 'ou'} », et le contraire de « $>$ » est « $\\leq$ », celui de « $<$ » est « $\\geq$ ».\n\n**Contrôle.** Pour $n = ${a}$, la première condition est fausse : son contraire doit être vrai. C'est ce qui élimine ${cellule(o[1])}. Quant à ${cellule(o[2])} et ${cellule(o[3])}, elles sont ${m ? 'vraies pour tous les nombres' : 'fausses pour tous les nombres'}.`
    });
  };
  const jugerScript = () => {
    const a = rnd(1, 5), p = rnd(2, 4), L = rnd(12, 30), S = [], N = []; let n = a, s = 0, k = 0; while (n <= L) { S.push(s); N.push(n); s += n; n += p; k++; } const m = N[N.length - 1];
    const P = [
      [r`La boucle fait $${k}$ passages.`, true, r`$n$ prend successivement les valeurs $${N.join('$, $')}$ : il y a $${k}$ passages.`], [r`La boucle fait $${k + 1}$ passages.`, false, r`Il y a $${k}$ passages : la valeur $n = ${n}$ arrête la boucle.`],
      [r`À la fin, $n$ vaut $${n}$.`, true, r`$n$ vaut $${m}$ au début du dernier passage, puis on lui ajoute $${p}$.`], [r`À la fin, $n$ vaut $${L}$.`, n === L, r`$n$ vaut $${n}$ à la fin : la première valeur qui dépasse $${L}$.`],
      [r`Le lutin affiche $${s}$.`, true, r`$${N.join(' + ')} = ${s}$.`], [r`Le lutin affiche $${s + n}$.`, false, r`La valeur $${n}$ n'est pas ajoutée, car la boucle s'est arrêtée : il affiche $${s}$.`],
      [r`Si l'on remplace $${L}$ par $${n - 1}$, le lutin affiche le même nombre.`, true, r`La boucle s'arrête toujours à $n = ${n}$, puisque $${m} \leq ${n - 1}$ et $${n} > ${n - 1}$.`], [r`Si l'on échange les deux instructions de la boucle, le lutin affiche le même nombre.`, false, r`On ajouterait à $s$ les valeurs $${N.slice(1).concat(n).join('$, $')}$ : la somme serait plus grande.`]
    ].filter(([t]) => !(t.includes('Si l\'on remplace') && n - 1 === L)).map(([t, v, q]) => ({ t, v, p: q }));
    let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((x) => x.v) || ch.every((x) => x.v));
    return G._multiQuestion({
      titre: 'Juger des affirmations sur un script', competence: 'Analyser le déroulement d\'un script', sujet: `Voici un script.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter jusqu'à ce que (n > ${L})\n    ajouter (n) à s\n    ajouter (${p}) à n\ndire (s)`)}`, propositions: ch,
      indice: r`Dressez le tableau de suivi de $n$ et de $s$, jusqu'à l'arrêt de la boucle.`, indice2: r`Au premier passage, $s$ devient $${a}$ et $n$ devient $${a + p}$.`
    });
  };
  const entree = () => {
    let k, a, b, x, v; do { k = rnd(2, 4); a = rnd(2, 3); b = rnd(1, 9); x = rnd(1, 9); v = x; for (let i = 0; i < k; i++) v = a * v + b; } while (v > 2000);
    const rem = [v]; for (let i = 0; i < k; i++) rem.push((rem[i] - b) / a);
    return exo({
      title: 'Retrouver le nombre de départ d\'un script', skill: 'Remonter un algorithme', statement: `Voici un script.${scratch(`demander [Choisir un nombre] et attendre\nmettre n à (réponse)\nrépéter ${k} fois\n    mettre n à ((${a} * n) + ${b})\ndire (n)`)}Le lutin a affiché $${nb(v)}$. **Quel nombre avait été choisi ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: 'Remontez le script à partir de la fin, passage par passage.', hint2: r`Pour annuler un passage, on soustrait $${b}$, puis on divise par $${a}$.`,
      solution: r`Un passage multiplie par $${a}$ puis ajoute $${b}$. On l'annule avec les opérations contraires, dans l'ordre inverse : soustraire $${b}$, puis diviser par $${a}$.

En remontant les $${k}$ passages : $${rem.map(nb).join('$, puis $')}$. Le nombre choisi est $${x}$.`
    });
  };
  const euclide = () => {
    let a, b, l, d; do { d = rnd(2, 9); a = d * rnd(3, 14); b = d * rnd(3, 14); l = [[a, b]]; let [u, v] = [a, b]; while (u !== v && l.length < 30) { if (u > v) u -= v; else v -= u; l.push([u, v]); } } while (a === b || l.length < 4 || l.length > 9); const g = l[l.length - 1][0], k = l.length - 1, q = rnd(0, 1);
    return exo({
      title: 'Soustractions successives', skill: 'Exécuter un algorithme avec boucle et condition', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\nmettre c à (0)\nrépéter jusqu'à ce que (a = b)\n    si (a > b) alors\n        mettre a à (a - b)\n    sinon\n        mettre b à (b - a)\n    ajouter (1) à c\ndire (${q ? 'a' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? g : k), placeholder: 'Un entier',
      hint1: r`Écrivez les couples $(a ; b)$ successifs. À chaque passage, un seul des deux nombres change.`, hint2: r`Après le premier passage, on a $(a ; b) = (${l[1].join(' ; ')})$.`,
      solution: r`Couples successifs : $${l.map((c) => `(${c.join(' ; ')})`).join('$, $')}$. La boucle s'arrête quand les deux nombres sont égaux, après $${k}$ passages.

Le lutin affiche $${q ? g : k}$.

**À retenir.** Un diviseur commun de $a$ et $b$ divise aussi leur différence : cet algorithme trouve le plus grand diviseur commun, ici $${g}$.`
    });
  };
  const syracuse = () => {
    let n, l; do { n = rnd(5, 60); l = [n]; while (l[l.length - 1] !== 1) { const x = l[l.length - 1]; l.push(x % 2 ? 3 * x + 1 : x / 2); } } while (l.length < 6 || l.length > 14); const q = rnd(0, 1), M = Math.max(...l);
    return exo({
      title: 'Pair ou impair : suivre un script jusqu\'à 1', skill: 'Suivre une boucle avec une condition', statement: `Voici un script.${scratch(`mettre n à (${n})\nmettre c à (0)\n${q ? `mettre m à (${n})\n` : ''}répéter jusqu'à ce que (n = 1)\n    si ((reste de (n) divisé par (2)) = 0) alors\n        mettre n à (n / 2)\n    sinon\n        mettre n à ((3 * n) + 1)\n${q ? '    si (n > m) alors\n        mettre m à (n)\n' : ''}    ajouter (1) à c\ndire (${q ? 'm' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? M : l.length - 1), placeholder: 'Un entier',
      hint1: r`Écrivez toutes les valeurs de $n$, jusqu'à $1$.`, hint2: q ? r`La variable $m$ garde la plus grande valeur prise par $n$.` : r`La variable $c$ compte les passages dans la boucle : la valeur de départ n'est pas comptée.`,
      solution: r`Valeurs de $n$ : $${l.join('$, $')}$.

${q ? r`$m$ est remplacé chaque fois que $n$ le dépasse : à la fin, il contient la plus grande valeur, $${M}$.` : r`Il y a $${l.length - 1}$ passages dans la boucle : $c$ vaut $${l.length - 1}$.`} C'est ce qu'affiche le lutin.`
    });
  };
  const compteurBoucle = () => {
    let N, a, b, l; do { N = rnd(30, 80); a = pick([2, 3, 4, 5]); b = pick([3, 5, 7, 10].filter((x) => x % a)); l = rnd(0, 1); } while (b < a); const n1 = Math.floor(N / a), n2 = Math.floor(N / b), m = a * b / pgcd(a, b), n12 = Math.floor(N / m), v = l ? n1 + n2 - n12 : n12, re = (k) => `((reste de (n) divisé par (${k})) = 0)`;
    if (v < 1) return compteurBoucle();
    return exo({
      title: 'Compter avec une boucle et une condition composée', skill: 'Traduire un script en problème d\'arithmétique', statement: `Voici un script.${scratch(`mettre n à (1)\nmettre c à (0)\nrépéter ${N} fois\n    si (${re(a)} ${l ? 'ou' : 'et'} ${re(b)}) alors\n        ajouter (1) à c\n    ajouter (1) à n\ndire (c)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Quelles sont les valeurs prises par $n$ dans la boucle ? Que veut dire « le reste est $0$ » ?`, hint2: l ? r`Comptez les multiples de $${a}$, puis ceux de $${b}$. Certains sont comptés deux fois.` : r`Un nombre multiple de $${a}$ et de $${b}$ est un multiple de $${m}$.`,
      solution: r`Dans la boucle, $n$ prend les valeurs de $1$ à $${N}$. Le compteur $c$ augmente quand $n$ est un multiple de $${a}$ ${l ? 'ou' : 'et'} de $${b}$.

${l ? r`De $1$ à $${N}$, il y a $${n1}$ multiples de $${a}$ et $${n2}$ multiples de $${b}$. Les multiples de $${m}$, au nombre de $${n12}$, sont dans les deux listes : on ne les compte qu'une fois. On obtient $${n1} + ${n2} - ${n12} = ${v}$.` : r`Ce sont les multiples de $${m}$. Or $${N} = ${m} \times ${n12}${N % m ? ` + ${N % m}` : ''}$ : il y en a $${v}$.`} Le lutin affiche $${v}$.`
    });
  };

  Object.assign(G, {
    'complement_crpe-07'(tier) {
      return tire(tier, {
        1: [tableurStat, croiseTrou, boiteLire], 2: [etirer, croiseProba, boiteLire, () => prevoir(ELEVE_07)],
        3: [formuleFixe, deuxBoites, noteCorrigee, () => analyser(ELEVE_07), () => juger(AFFIRM_07, 3), () => ordonner(pick(PREUVES_07))], 4: [croisePourcent, effectifInconnu, deuxBoules, () => juger(AFFIRM_07, 4), () => ordonner(pick(PREUVES_07))]
      });
    },
    'complement_crpe-08'(tier) {
      return tire(tier, {
        1: [paralleloInutile, petitesFigures, escalierPerimetre], 2: [triangleInutile, proceduresL, () => prevoir(ELEVE_08)],
        3: [aireVersPerimetre, aireDifference, () => analyser(ELEVE_08), () => juger(AFFIRM_08, 3), () => ordonner(pick(PREUVES_08))], 4: [maquette, boiteDecoupee, transvaser, () => juger(AFFIRM_08, 4), () => ordonner(pick(PREUVES_08))]
      });
    },
    'complement_crpe-09'(tier) {
      return tire(tier, {
        1: [exterieur, carresCotes, aiguilles], 2: [exterieur, troisiemeCote, () => prevoir(ELEVE_09)],
        3: [parallelesOuNon, aiguilles, () => analyser(ELEVE_09), () => juger(AFFIRM_09, 3), () => ordonner(pick(PREUVES_09)())], 4: [riviere, quadriPythagore, tour, () => juger(AFFIRM_09, 4), () => ordonner(pick(PREUVES_09)())]
      });
    },
    'complement_crpe-10'(tier) {
      return tire(tier, {
        1: [chasles, translations, quatriemeAngle], 2: [chasles, translations, polygoneRegulier, () => prevoir(ELEVE_10)],
        3: [cylindreCoupe, () => analyser(ELEVE_10), () => juger(AFFIRM_10, 3), () => ordonner(pick(PREUVES_10))], 4: [diagonales, solideTronque, sectionPyramide, () => juger(AFFIRM_10, 4), () => ordonner(pick(PREUVES_10))]
      });
    },
    'complement_crpe-11'(tier) {
      return tire(tier, {
        1: [conditionComposee, echange, passages], 2: [passages, tableauSuivi, compterCondition, () => prevoir(ELEVE_11)],
        3: [negation, jugerScript, () => analyser(ELEVE_11), () => ordonner(pick(PREUVES_11)())], 4: [entree, euclide, syracuse, compteurBoucle]
      });
    }
  });
})();

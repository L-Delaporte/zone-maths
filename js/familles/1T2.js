/**
 * 1T2 (1re technologique, Python : listes, compteurs et accumulateurs) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant, par exécution des programmes affichés : scripts/tests/familles/1T2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenoms, nb, liste, rep, exo, qcm, multi, ordre, tableau, programme } = G.atelier;
  const { barres } = G.atelierFigures;
  const somme = (l) => l.reduce((s, x) => s + x, 0);
  /** n valeurs différentes, de a à b, multipliées par pas */
  const suite = (a, b, n, pas = 1) => tire([...Array(b - a + 1).keys()], n).map((k) => pas * (a + k));
  const py = (...l) => programme(l, 'python');
  const crochets = (l) => `[${l.join(', ')}]`, co = (s) => `\`${s}\``, de = (s) => (/^[aeéh]/.test(s) ? 'd\'' : 'de ') + s, et = (l) => liste(l.map((x) => `$${x}$`));
  const test = (x, op, s) => ({ '>': x > s, '>=': x >= s, '<': x < s, '<=': x <= s, '%': x % 2 === 0 }[op]);
  const BORD = { '>': '>=', '>=': '>', '<': '<=', '<=': '<' };
  const auBord = (op, s, fin = 'Vérifie chaque valeur.') => `Avec \`${op}\`, une valeur égale à $${s}$ ${/=/.test(op) ? 'compte aussi' : 'ne compte pas'}. ${fin}`;
  const VRAIS = 'Écris « vrai » ou « faux » sous chaque valeur de la liste, puis compte les « vrai ».';

  /** Valeurs successives d'une variable : a au départ, puis f(valeur, x) pour chaque x de la liste */
  const suivi = (l, a, f) => l.reduce((S, x) => [...S, f(S[S.length - 1], x)], [a]);
  /** Tableau d'exécution, une ligne par tour de boucle : x lu dans l, puis valeurs S de la variable s */
  const tours = (x, s, l, S) => tableau([['Tour', co(x), co(s)], ...S.map((v, i) => [i || 'départ', i ? l[i - 1] : '', v > 999 ? `$${nb(v)}$` : v])]);

  /** Erreurs prévues : [[réponse fausse, message], …], sans la bonne réponse ni valeur absente. Si deux erreurs donnent le même nombre, le message est `doute`, vrai dans les deux cas */
  const prevues = (bon, l, doute) => {
    const vu = { [String(bon).replace(/[$\s]/g, '').replace('{,}', ',')]: {} };
    return l.filter((x) => x && x[0] !== undefined && !Number.isNaN(x[0])).map(([a, m]) => ({ a: typeof a === 'number' ? rep(Math.round(a * 1e4) / 1e4) : a, m })).filter((x) => {
      const y = typeof x.a === 'string' && vu[x.a];
      if (y && doute && y.m !== x.m) y.m = doute;
      return !y && (vu[x.a] = x);
    });
  };

  // ------------------------------------------------------------------ lecture du programme d'un exercice existant
  const entiers = (s) => (s.match(/\d+/g) || []).map(Number);
  const code = (s) => ((s.match(/```python\n([\s\S]*?)```/) || [])[1] || '').trim().split('\n');
  /** Valeur d'une expression simple : noms, entiers, +, -, *, **, avec un espace autour de chaque signe */
  const valeur = (e, v) => e.replace(/^-/, '0 - ').split(/ (?=[+-] )/).reduce((s, x) => {
    const [, moins, t] = x.match(/^([+-] )?(.*)$/), p = t.split(' * ').reduce((y, f) => { const [b, k = 1] = f.split(' ** '); return y * Math.pow(b in v ? v[b] : Number(b), k); }, 1);
    return moins === '- ' ? s - p : s + p;
  }, 0);
  /** Listes successives d'un programme : la liste de départ, puis la liste après chaque pop, insert ou filtre */
  const etats = (P) => P.reduce((r, l) => {
    const x = (r[r.length - 1] || []).slice(), m = entiers(l);
    if (/^L = \[\d/.test(l)) return [m];
    if (/\.pop/.test(l)) x.splice(m[0], 1); else if (/\.insert/.test(l)) x.splice(m[0], 0, m[1]); else if (/ if x >= /.test(l)) return [...r, x.filter((y) => y >= m[0])]; else return r;
    return [...r, x];
  }, []);

  // ------------------------------------------------------------------ situations des nouveaux exercices
  /** [liste, contenu, ce qu'on compte, ce qu'on mesure, e au féminin, unité, valeurs de … à …, pas, seuils] */
  const LOTS = [
    ['F', 'le montant de chaque facture du mois, en euros', 'factures', 'montant', '', '€', 4, 30, 10, [100, 150, 200]], ['C', 'la masse de chaque colis d\'une livraison, en kg', 'colis', 'masse', 'e', 'kg', 2, 40, 1, [15, 20, 25]],
    ['A', 'la durée de chaque appel reçu par un standard, en minutes', 'appels', 'durée', 'e', 'minutes', 1, 20, 1, [5, 8, 10]], ['T', 'la distance de chaque trajet d\'une ambulance, en km', 'trajets', 'distance', 'e', 'km', 2, 60, 1, [20, 30]],
    ['M', 'la masse de chaque comprimé d\'un échantillon, en mg', 'comprimés', 'masse', 'e', 'mg', 490, 510, 1, [495, 500, 505]]
  ];
  /** Une liste de n valeurs et ce qu'on peut en tirer : buts = [[ce qu'on cherche, résultat, rôle de r, lignes du programme…], …], rangés par paires proches ; fin(i) : exécution du programme de buts[i] */
  const lot = (n) => {
    const [F, quoi, noms, nom, e, u, v0, v1, pas, S] = pick(LOTS), s = pick(S), le = e ? 'la' : 'le', plus = `de plus de $${s}$ ${u}`, garde = (y) => y.filter((x) => x > s);
    const l = cherche(() => suite(v0, v1, n, pas), (y) => garde(y).length > 1 && garde(y).length < n - 1), b = garde(l), tour = `for x in ${F}:`, si = `    if x > ${s}:`, un = '        r = r + 1';
    const fin = (i) => { const S = suivi(l, i > 3 ? l[0] : 0, (r, x) => [r + (x > s), r + (x > s), x > s ? r + x : r, r + x, Math.max(r, x), Math.min(r, x)][i]); return `${tours('x', 'r', l, S)}Le programme affiche $${nb(S[n])}${i % 2 && i < 4 ? ` \\div ${n} = ${nb(S[n] / n)}` : ''}$.`; };
    return { noms, u, s, l, b, fin, donnee: `${F} = ${crochets(l)}`, dit: `La liste \`${F}\` contient ${quoi}`, buts: [
      [`le **nombre** ${de(noms)} ${plus}`, b.length, '`r` augmente de $1$ à chaque valeur retenue', 'r = 0', tour, si, un, 'print(r)'],
      [`la **proportion** ${de(noms)} ${plus}`, b.length / n, '`r` compte les valeurs retenues, puis le programme divise `r` par le nombre total de valeurs', 'r = 0', tour, si, un, `print(r / len(${F}))`],
      [`${le} **${nom} total${e}** des ${noms} ${plus}`, somme(b), '`r` augmente de `x` à chaque valeur retenue', 'r = 0', tour, si, '        r = r + x', 'print(r)'],
      [`${le} **${nom} moyen${e && 'ne'}** des ${noms}`, somme(l) / n, '`r` additionne toutes les valeurs, puis le programme divise `r` par leur nombre', 'r = 0', tour, '    r = r + x', `print(r / len(${F}))`],
      [`${le} **plus grand${e} ${nom}**`, Math.max(...l), '`r` part de la première valeur, puis change chaque fois que `x` est plus grand', `r = ${F}[0]`, tour, '    if x > r:', '        r = x', 'print(r)'],
      [`${le} **plus petit${e} ${nom}**`, Math.min(...l), '`r` part de la première valeur, puis change chaque fois que `x` est plus petit', `r = ${F}[0]`, tour, '    if x < r:', '        r = x', 'print(r)']
    ] };
  };
  /** [règle, variable et valeur limite, bonne condition, conditions fausses, pourquoi] */
  const CONDITIONS = [
    () => { const c = 10 * rnd(2, 6), e = rnd(1, 3), a = c - e, b = c + e; return [`Une pièce est acceptée si son diamètre \`d\`, en mm, est compris entre $${a}$ et $${b}$, **bornes comprises**.`, `d = ${a}`, `d >= ${a} and d <= ${b}`,
      [[`d >= ${a} or d <= ${b}`, `Toutes les pièces seraient acceptées : une pièce de $${b + 40}$ mm vérifie déjà la première condition.`], [`d > ${a} and d < ${b}`, `Une pièce de $${a}$ mm serait refusée. Relis la règle : que dit-elle des bornes ?`], [`d <= ${a} and d >= ${b}`, `Un même diamètre ne peut pas être plus petit que $${a}$ et plus grand que $${b}$. Vérifie le sens des signes.`]],
      'Les deux conditions doivent être vraies en même temps : on écrit `and`. Les bornes sont comprises : on écrit `>=` et `<=`.']; },
    () => { const a = pick([12, 16, 18, 26]), b = pick([60, 62, 65]); return [`Un musée accorde un tarif réduit aux moins de $${a}$ ans et aux plus de $${b}$ ans. La variable \`a\` contient l'âge d'un visiteur.`, `a = ${a}`, `a < ${a} or a > ${b}`,
      [[`a < ${a} and a > ${b}`, `Personne n'a à la fois moins de $${a}$ ans et plus de $${b}$ ans. Le « et » de la phrase réunit ici deux groupes.`], [`a > ${a} and a < ${b}`, 'Ce sont les visiteurs qui paient le plein tarif : la condition est inversée.'], [`a <= ${a} or a >= ${b}`, `À $${a}$ ans, on n'a plus « moins de $${a}$ ans » : ce visiteur paie le plein tarif.`]],
      'Un visiteur a droit au tarif réduit dans un cas **ou** dans l\'autre : on écrit `or`. « Moins de » et « plus de » sont des inégalités strictes.']; },
    () => { const m = 10 * rnd(4, 15); return [`Un magasin accorde une remise aux clients qui ont la carte de fidélité et dont les achats **dépassent** $${m}$ €. La variable \`carte\` vaut \`'oui'\` ou \`'non'\`, et \`m\` est le montant des achats.`, `m = ${m}`, `carte == 'oui' and m > ${m}`,
      [[`carte == 'oui' or m > ${m}`, 'Un client sans carte aurait la remise pour un gros achat. Il faut remplir les deux conditions.'], [`carte == 'oui' and m >= ${m}`, `Des achats de $${m}$ € exactement donneraient droit à la remise. Ils ne dépassent pas encore ce montant.`], [`carte = 'oui' and m > ${m}`, 'Un seul signe `=` range une valeur dans la variable. Pour comparer, on en écrit deux.']],
      'Les deux conditions doivent être vraies en même temps : on écrit `and`. Pour tester une égalité, on écrit deux signes : `==`.']; }
  ];

  Object.assign(G, {
    fautes_1T2(q) {
      if (q.fautes && /^Somme des premiers entiers|^Doublements|^Fonction et boucle/.test(q.title)) return []; // messages écrits par le générateur
      const P = code(q.statement), t = P.join('\n'), N = entiers(t), L = entiers((t.match(/\[([\d,\s]*)\]/) || [])[1] || ''), n = L.length, r = Number(String(q.answer).replace(/[$\s]/g, '').replace(/\{,\}|,/, '.')), k = Number((t.match(/print\(L\[(\d+)\]\)/) || [])[1]);
      const E = (...l) => prevues(q.answer, l), D = (doute, ...l) => prevues(q.answer, [...l, q.options && [/./, doute]], doute); // D : `doute` sert aussi aux choix imprévus
      switch (q.title) {
        case 'Longueur d\'une liste':
          return D('Compte les valeurs une par une, de gauche à droite.', [n - 1, 'C\'est le nombre de virgules, et aussi le dernier indice. `len(L)` donne le nombre de valeurs.'], [n + 1, 'Il y en a une de trop : compte les valeurs une par une, de gauche à droite.'],
            [L[n - 1], 'C\'est la dernière valeur de la liste. `len(L)` ne lit pas les valeurs : il les compte.']);
        case 'Élément d\'une liste': case 'Indice dans une liste':
          return D('Écris les indices sous la liste, en partant de $0$.', [L[k - 1], 'Tu as compté les indices à partir de $1$. La première valeur a l\'indice $0$.'], [L[k + 1], 'C\'est la valeur suivante. Écris les indices sous la liste, en partant de $0$.'],
            [k, `$${k}$ est l'indice écrit entre crochets. On demande la valeur rangée à cette place.`], [L[n - 1], 'C\'est la dernière valeur de la liste. Repère l\'indice demandé en partant de $0$.']);
        case 'Dernier élément d\'une liste':
          return D('À partir de la fin, les indices sont $-1$, $-2$, $-3$…', [L[0], 'C\'est la première valeur, `L[0]`. Un indice négatif compte à partir de la fin.'], [L[n - 2], 'C\'est l\'avant-dernière valeur, `L[-2]`. À partir de la fin, les indices sont $-1$, $-2$, $-3$…'],
            [n, 'C\'est le nombre de valeurs. On demande la valeur placée à la fin de la liste.']);
        case 'Affectations successives': {
          const x = q.statement.match(/variable `(\w)`/)[1], y = x === 'a' ? 'b' : 'a', v = {}, d = {};
          P.forEach((l) => { const [w, e] = l.split(' = '); v[w] = valeur(e, v); if (!(w in d)) d[w] = v[w]; });
          return D('Fais un tableau : une colonne pour `a`, une pour `b`, une ligne par instruction. Une seule valeur change à chaque ligne.', [v[y], `C'est la valeur finale de \`${y}\`. On demande celle de \`${x}\`.`], [d[x], `C'est la valeur de départ de \`${x}\`. Elle change ensuite : suis les lignes une par une.`],
            ...(P.length === 3 ? [[15, 'Tu as multiplié `a`. La dernière ligne multiplie `b`, calculé juste avant.'], [17, 'Tu as multiplié avant d\'ajouter. Python exécute les lignes dans l\'ordre : `b` d\'abord.']] : []));
        }
        case 'Boucle bornée': {
          const [s, m, p] = N, tours = `\`range(${m})\` donne $${m}$ valeurs, de $0$ à $${m - 1}$.`;
          return D(`\`s\` part de $${s}$, puis augmente de $${p}$ à chaque tour. ${tours}`, [s + (m - 1) * p, `Il manque un tour. ${tours}`], [s + (m + 1) * p, `Il y a un tour de trop. ${tours}`], [m * p, 'Tu as oublié la valeur de départ de `s`, écrite avant la boucle.'],
            [s + p, 'C\'est la valeur de `s` après un seul tour. La ligne décalée est répétée à chaque tour.']);
        }
        case 'Somme des premiers entiers': {
          const m = N[2];
          return E([r - m + 1, `Il manque le dernier nombre : \`range(1, ${m})\` va jusqu'à $${m - 1}$.`], [r + m, `Tu as ajouté aussi $${m}$. La borne de droite de \`range\` est exclue.`],
            [m, 'C\'est la borne écrite dans `range`. `s` contient une somme.'], [m - 1, 'C\'est le nombre de tours, et le dernier nombre ajouté. `s` contient la somme de tous ces nombres.']);
        }
        case 'Doublements successifs': {
          const m = N[1], double = '`p` double à chaque tour : il vaut $1$, puis $2$, puis $4$, puis $8$…';
          return D(double, [2 * m, `C'est $2 \\times ${m}$. Ici, ${double}`], [1 + 2 * m, `Tu as ajouté $2$ à chaque tour. Ici, ${double}`], [r / 2, `Il manque un doublement : \`range(${m})\` fait $${m}$ tours.`],
            [2 * r, 'Il y a un doublement de trop : `p` vaut $1$ au départ, et non $2$.']);
        }
        case 'Supprimer ou insérer un élément dans une liste': {
          const S = etats(P), F = S[S.length - 1];
          return D('Écris la nouvelle liste après chaque ligne, puis compte les indices, en partant de $0$.', [S[0][k], 'Tu as lu la liste de départ. Écris la nouvelle liste après chaque ligne, puis compte les indices.'], S.length > 2 && [S[1][k], 'Tu as oublié la dernière modification de la liste, juste avant `print`.'],
            [F[k - 1], 'Tu as compté les indices à partir de $1$. La première valeur a l\'indice $0$.'], [F[k + 1], 'C\'est la valeur suivante. Écris les indices sous la liste, en partant de $0$.']);
        }
        case 'Moyenne des éléments d\'une liste':
          return D('Refais la somme des notes, puis divise-la par le nombre de notes.', [somme(L), 'C\'est la somme des notes. La dernière ligne la divise par `len(notes)`.'], [somme(L) / 3, 'Tu as divisé par $3$, le dernier indice. `len(notes)` donne le nombre de notes.']);
        case 'Accumulateur produit':
          return D('`p` part de $1$, puis chaque valeur sert une seule fois.', [somme(L), 'Tu as additionné. Dans la boucle, `p = p * x` multiplie par chaque valeur.'], [r / L[0], 'Il manque un facteur : `x` prend aussi la première valeur de la liste.'],
            [r * L[0], 'Un facteur est compté deux fois. `p` part de $1$, puis chaque valeur sert une seule fois.']);
        case 'Accumulateur somme':
          return D('`s` part de $0$, puis on ajoute chaque valeur `x`, une seule fois.', [r - L[n - 1], 'Il manque la dernière valeur : `for x in L` parcourt la liste jusqu\'au bout.'], [n, 'C\'est le nombre de valeurs. Ici, on ajoute chaque valeur `x`, et non $1$.'],
            [r + L[0], 'La première valeur est comptée deux fois : `s` part de $0$.'], [L[n - 1], 'C\'est la dernière valeur lue. `s` garde aussi tout ce qui a été ajouté avant.']);
        case 'Compteur dans une boucle': case 'Compteur conditionnel': {
          const [, op, s] = t.match(/if x (\S+) (\d+)/), oui = L.filter((x) => test(x, op, s));
          return D(VRAIS, [n - oui.length, 'Tu as compté les valeurs qui ne vérifient pas la condition. Relis le test écrit après `if`.'], [n, 'C\'est le nombre total de valeurs. Le compteur n\'augmente que si la condition est vraie.'],
            BORD[op] && [L.filter((x) => test(x, BORD[op], s)).length, auBord(op, s)], [somme(oui), 'Tu as additionné les valeurs. Un compteur ajoute seulement $1$ à chaque fois.']);
        }
        case 'Liste construite par ajouts': case 'Liste en compréhension': {
          if (!t) return E(['`[3, 5, 7, 9]`', 'Tu es parti de $k = 1$. `range(4)` commence à $0$.'], ['`[1, 3, 5, 7, 9]`', 'Il y a une valeur de trop : `range(4)` s\'arrête à $3$.'], ['`[0, 2, 4, 6]`', 'Tu as calculé $2k$. Il reste à ajouter $1$ à chaque valeur.']);
          const e = t.match(/(?:append\(|= \[)(.+?)(?:\)| for)/)[1], f = (i) => valeur(e, { i }), carre = /\*\*/.test(e), m = entiers(t.match(/range\(\d+/)[0])[0];
          return D(`Remplace \`i\` par $${k}$ dans \`${e}\` : tu obtiens la valeur d'indice $${k}$.`, [f(k - 1), 'Tu as compté les indices à partir de $1$. La première valeur de la liste est obtenue pour $i = 0$.'], [f(k + 1), `Ce nombre est obtenu pour $i = ${k + 1}$. On demande \`L[${k}]\`, obtenu pour $i = ${k}$.`],
            [f(m - 1), `C'est la dernière valeur de la liste. On demande celle d'indice $${k}$.`], [f(k) - (carre ? k * k - 2 * k : f(0)), carre ? '`i ** 2` est le carré de `i`, et non son double.' : `Tu as oublié d'ajouter $${f(0)}$ après la multiplication.`]);
        }
        case 'Accumulateur de somme':
          return E([14, 'Tu t\'es arrêté à $k = 3$. `range(1, 5)` donne $1$, $2$, $3$ et $4$.'], [55, 'Tu es allé jusqu\'à $k = 5$. La borne de droite de `range` est exclue.'], [10, 'Tu as additionné les valeurs de `k`. Ici, on ajoute leurs carrés, `k * k`.']);
        case 'Trouver l\'erreur : accumulateur':
          return E(...[1, 2, 3].map((i) => [i, i < r ? 'La ligne 1 est juste : au premier tour, `s` part de sa valeur de départ.' : `La ligne ${i} est fausse aussi, mais ce n'est pas la première. Que vaut \`s\` avant chaque tour ?`]));
        case 'Corriger l\'erreur : accumulateur':
          return D('Refais un tableau, avec une ligne par tour. Que vaut `s` avant chaque tour ?', [entiers(q.statement.split('Ligne 3')[1])[2], 'C\'est le nombre écrit à la fin du travail, où l\'erreur est restée. Refais un tableau, avec une ligne par tour.'], [somme(L), 'Tu as oublié la valeur de départ de `s`, écrite avant la boucle.'],
            [r - L[2], 'C\'est la valeur de `s` après le deuxième tour. Il reste un tour à faire.']);
        case 'Compter dans un tableau croisé en Python': {
          if (/\[\[/.test(t)) {
            const M = P[0].split('], [').map(entiers), enLigne = /\[j\]/.test(P[3]), sens = enLigne ? 'ligne' : 'colonne', i = entiers(P[3])[0], ligne = (a) => (M[a] ? somme(M[a]) : undefined), col = (a) => somme(M.map((l) => l[a]));
            return E([enLigne ? col(i) : ligne(i), `Tu as additionné une ${enLigne ? 'colonne' : 'ligne'}. Ici, l'indice de ${sens} est fixe : on additionne les cases d'une même ${sens}.`],
              [ligne(0) + ligne(1), 'Tu as additionné toutes les cases. Un seul indice change dans la boucle, l\'autre reste fixe.'], i && [enLigne ? ligne(i - 1) : col(i - 1), 'Les lignes et les colonnes se numérotent à partir de $0$.']);
          }
          const [A, B] = P.map((l) => l.match(/"[^"]*"|\d/g)), [u, v] = t.match(/== ("[^"]*"|\d)/g).map((x) => x.slice(3)), a = A.filter((x) => x === u).length, b = B.filter((x) => x === v).length, m = A.length, deux = A.filter((x, i) => x === u && B[i] === v).length;
          const et2 = 'Avec `and`, les deux conditions doivent être vraies pour le même indice.', une = `Tu as regardé une seule condition. ${et2}`;
          return /c \/ d/.test(t)
            ? E([deux, 'C\'est la valeur de `c`. Le programme affiche le quotient `c / d`.'], [deux / m, 'Tu as divisé par le nombre total. Ici, on divise par `d` : seuls ceux qui vérifient la première condition comptent.'], [a / m, 'C\'est `d` divisé par le nombre total. Le programme affiche le quotient `c / d`.'])
            : D(et2, [a, une], [b, une], [a + b - deux, 'Tu as compté dès qu\'une condition est vraie : c\'est le sens de `or`, et non de `and`.']);
        }
        case 'Seuil d\'une suite arithmétique': case 'Seuil d\'une suite géométrique': case 'Boucle de seuil': {
          const S = N[2]; let u = N[0]; for (let i = 0; i < r; i++) u = /\+ \d+\n/.test(t.replace('n + 1', '')) ? u + N[3] : /1\.1/.test(t) ? u * 1.1 : u * N[3];
          return E([r - 1, `Après ce nombre de tours, \`u\` est encore plus petit que $${nb(S)}$ : la boucle continue.`], [r + 1, 'Il y a un tour de trop : la condition était déjà fausse, la boucle s\'est arrêtée avant.'],
            [u, 'C\'est la valeur finale de `u`. Le programme affiche `n`, le nombre de tours.'], [10, 'Tu as ajouté $10$ € chaque année. Ici, on multiplie chaque fois la nouvelle somme par $1{,}1$.'].slice(0, /1\.1/.test(t) ? 2 : 0));
        }
        case 'Appeler une fonction': {
          const x = Number(q.statement.match(/f\((-?\d+)\)/)[1]), e = P[1].replace('return', '').trim();
          return D('Calcule chaque terme séparément, avec son signe, puis additionne les trois résultats.', [valeur(e.replace('x ** 2', '2 * x'), { x }), '`x ** 2` est le carré de `x`, et non son double.'],
            [r - 2 * valeur(e.match(/^.*?x \*\* 2/)[0], { x }), 'Vérifie le signe du premier terme : un carré est positif, puis on le multiplie par le coefficient, avec son signe.']);
        }
        case 'Fonction avec un test': {
          const [s, p1, , p2] = N, m = Number(q.statement.match(/prix\((\d+)\)/)[1]);
          return E([m * p1, `Tu as payé toutes les affiches au premier tarif. Il ne vaut que pour les $${s}$ premières.`], [m * p2, `Tu as payé toutes les affiches au second tarif. Il ne vaut qu'au-delà de $${s}$ affiches.`],
            [s * p1 + m * p2, `Les $${s}$ premières affiches sont payées deux fois : le second tarif ne vaut que pour les suivantes.`]);
        }
        case 'Fonction et boucle': {
          const m = Number(q.statement.match(/g\((\d+)\)/)[1]);
          return E([r - m * m, 'Il manque le dernier carré : `range(1, n + 1)` va jusqu\'à `n`.'], [m * (m + 1) / 2, 'Tu as additionné les entiers. La fonction additionne leurs carrés, `i ** 2`.'],
            [r + (m + 1) ** 2, 'Il y a un carré de trop : la borne de droite de `range` est exclue.'], [m * m, 'C\'est le dernier carré ajouté. `s` garde aussi les précédents.']);
        }
        case 'Compléter un accumulateur': {
          const [a, , d] = P[1].split(' '), x = P[2].split(' ')[1];
          return E([/\+ 1/, 'Cette ligne ajoute $1$ à chaque tour : elle compte les valeurs au lieu de les additionner.'], [/\+ 2/, `\`2 * ${x}\` est le double de \`${x}\`, et non son carré.`], d === '1' && [co(`${a} = ${a} + ${x}`), 'Cette ligne additionne les valeurs. On veut leur produit.'],
            [new RegExp(`^.${x} =`), `Cette ligne modifie \`${x}\`, et non \`${a}\` : le programme afficherait $${d}$.`], [/./, `Cette ligne efface l'ancienne valeur de \`${a}\` : à la fin, il ne reste que le dernier tour.`]);
        }
        case 'Compléter un compteur': {
          const s = entiers(q.statement.match(/à \$\d+/)[0])[0];
          return E([/if c/, 'Cette condition porte sur le compteur. On teste la valeur `x` lue dans la liste.'], [/while/, 'Avec `while`, la boucle ne s\'arrêterait jamais, car `x` ne change pas. On teste chaque valeur une seule fois.'],
            ...Object.keys(BORD).map((op) => [co(`if x ${op} ${s}:`), auBord(op, s, 'Relis la consigne : faut-il la compter ?')]));
        }
        case 'Compléter une construction de liste': {
          const i = P[1].split(' ')[1];
          return E([/^`L =/, '`L` serait remplacée par un nombre à chaque tour. On veut ajouter une valeur à la liste.'], [/L\[/, '`L` est vide au départ : `L[0]` n\'existe pas encore, et Python s\'arrête avec une erreur.'],
            ...q.options.filter((o, j) => j !== q.correctIndex && !/L\[|=/.test(o)).map((o) => { const e = o.match(/\((.*)\)/)[1]; return [o, `Avec \`${e}\`, la liste commencerait par ${et([0, 1, 2].map((v) => valeur(e, { [i]: v })))}. Compare avec la liste voulue.`]; }));
        }
        case 'Fonction et accumulateur de produit':
          return E([10, 'C\'est $2 \\times 5$. Ici, `p` est multiplié par $2$ à chaque tour.'], [16, 'Il manque un tour : `range(5)` fait cinq tours, pour `k` de $0$ à $4$.'], [64, 'Il y a un tour de trop : `range(5)` s\'arrête à $4$.']);
        case 'Fréquence d\'un succès simulé': {
          const c = somme(L);
          return E([c, 'C\'est le nombre de succès. Le programme le divise par `len(R)`.'], [(n - c) / n, 'C\'est la fréquence des échecs. Le compteur augmente quand `x` vaut $1$.'], [c / (n - c), 'Tu as divisé par le nombre d\'échecs. Une fréquence se calcule sur toutes les répétitions.']);
        }
        case 'Comparer deux croissances':
          return E([r - 1, 'Après ce nombre de tours, `v` est encore plus petit que `u` : la boucle continue.'], [r + 1, 'Il y a un tour de trop : la condition était déjà fausse, la boucle s\'est arrêtée avant.'], [N[1] * N[4] ** r, 'C\'est la valeur finale de `v`. Le programme affiche `n`, le nombre de tours.']);
        case 'Corriger une boucle bornée':
          return E([/s = 1/, 'La somme augmenterait de $1$. Compare avec l\'écart entre les deux résultats.'], [/s \+ 1/, 'On compterait les tours, au lieu d\'additionner les entiers.'],
            ...q.options.filter((o) => /par `r/.test(o)).map((o) => { const [a, b] = entiers(o.split('par')[1]); return [o, `\`range(${a}, ${b})\` additionne les entiers de $${a}$ à $${b - 1}$. Relis la consigne.`]; }));
        case 'Corriger une initialisation': {
          const a = co(P[P.length - 1].slice(6, -1));
          return E([/^Placer `print/, `Le programme afficherait un nombre à chaque tour, mais ${a} repartirait toujours de la même valeur.`], [/^Placer/, `${a} reprendrait cette valeur à chaque tour : ce qui a été calculé avant serait perdu.`], [/= x`$/, 'Il ne resterait que la dernière valeur lue : rien ne serait gardé des tours précédents.'],
            [/\+ x`$/, 'Cette ligne additionnerait les valeurs. On veut leur produit.'], [/\+ 1`$/, 'Cette ligne compterait les valeurs au lieu de les additionner.'], [/x </, 'Le programme garderait la plus petite valeur. Relis la consigne.'],
            [/100/, `Aucune valeur de la liste n'est plus grande que $100$ : ${a} ne changerait jamais.`], [/./, `${a} serait encore remis à la même valeur à chaque tour : ce qui a été calculé avant serait perdu.`]);
        }
        case 'Corriger une condition d\'arrêt':
          return E([/while u >/, 'La condition serait fausse dès le départ : la boucle ne ferait aucun tour.'], [/u = \d/, 'La suite ne commencerait plus par le bon terme. Que se passe-t-il quand `u` est égal au seuil ?'], [/u = u/, 'Le pas de la suite ne serait plus le bon. Que se passe-t-il quand `u` est égal au seuil ?']);
        case 'Simulation de Bernoulli':
          return E([0.7, 'C\'est à peu près la fréquence des échecs. Le compteur augmente quand le test est vrai.'], [300, 'C\'est à peu près la valeur de `c`, le nombre de succès. Le programme affiche `c / 1000`.'], [3, 'Une fréquence est toujours comprise entre $0$ et $1$.']);
        default: return [];
      }
    },
    familles_1T2() {
      return {
        1: [
          () => { // une ligne par tour de boucle : une case à compléter
            const [intro, s, x, d0, d1, v0, v1, signe] = pick([
              ['Un magasin a DEP sacs de terreau. Quatre clients en achètent.', 'stock', 'v', 60, 95, 3, 15, -1], ['Le matin, une caisse contient DEP €. Quatre clients paient en espèces.', 'caisse', 'm', 40, 90, 5, 40, 1],
              ['Le compteur d\'une camionnette indique DEP km. Elle fait quatre trajets.', 'km', 'd', 210, 480, 6, 45, 1], ['Un bécher contient DEP mL d\'eau. On y verse quatre fois une solution.', 'volume', 'v', 20, 60, 2, 12, 1],
              ['Un laboratoire a DEP paires de gants. Quatre équipes se servent.', 'gants', 'g', 80, 120, 4, 18, -1]]);
            const dep = rnd(d0, d1), l = suite(v0, v1, 4), S = suivi(l, dep, (r, y) => r + signe * y), k = rnd(2, 4), op = signe > 0 ? '+' : '-';
            return exo({
              title: 'Compléter un tableau d\'exécution', skill: 'Suivre une boucle tour par tour',
              statement: `${intro.replace('DEP', `$${dep}$`)}${py(`${s} = ${dep}`, `for ${x} in ${crochets(l)}:`, `    ${s} = ${s} ${op} ${x}`)}${tours(x, s, l, S.map((v, i) => (i === k ? '$\\mathbf{?}$' : v)))}Quel nombre remplace le point d'interrogation ?`, answer: String(S[k]),
              hint1: `À chaque tour, Python part de la valeur de \`${s}\` écrite sur la ligne du dessus.`, hint2: `Au tour ${k}, \`${s}\` vaut d'abord $${S[k - 1]}$, et \`${x}\` vaut $${l[k - 1]}$.`,
              solution: `Au tour ${k}, on part de la ligne du dessus : \`${s}\` vaut $${S[k - 1]}$. La boucle ${signe > 0 ? 'ajoute' : 'retire'} la valeur de \`${x}\`, ici $${l[k - 1]}$.\n\n$$${S[k - 1]} ${op} ${l[k - 1]} = ${S[k]}$$${k < 4 ? `\n\nOn contrôle avec la ligne suivante : $${S[k]} ${op} ${l[k]} = ${S[k + 1]}$.` : ''}`,
              fautes: prevues(S[k], [[dep + signe * l[k - 1], 'Tu es reparti de la valeur de départ. À chaque tour, on part de la ligne du dessus.'], [S[k - 1] - signe * l[k - 1], `Tu as ${signe > 0 ? 'soustrait' : 'ajouté'}. Relis le signe écrit dans la boucle.`],
                [l[k - 1], `C'est la valeur de \`${x}\` à ce tour. La dernière colonne donne \`${s}\`.`], [S[k - 1], `C'est la valeur d'avant ce tour. Il reste à calculer \`${s} ${op} ${x}\`.`]], 'Pars de la ligne du dessus, puis applique le signe écrit dans la boucle.')
            });
          },
          () => { // nombre de tours, ou dernière valeur
            const [intro, mot, a0, a1, e0, e1] = pick([['Un laboratoire imprime une étiquette par flacon.', 'Flacon', 101, 140, 12, 40], ['Un restaurant imprime un carton par table.', 'Table', 1, 1, 14, 35], ['Un hôtel imprime une carte par chambre.', 'Chambre', 201, 210, 11, 28], ['Une entreprise imprime un badge par visiteur.', 'Badge', 20, 60, 15, 45]]);
            const a = rnd(a0, a1), m = rnd(e0, e1), b = a + m, nombre = rnd(0, 2) > 0, bon = nombre ? m : b - 1;
            return exo({
              title: 'Prévoir les affichages d\'une boucle', skill: 'Connaître les valeurs données par range', answer: String(bon),
              statement: `${intro} Un programme affiche les textes à imprimer, un par ligne.${py(`for n in range(${a}, ${b}):`, `    print('${mot}', n)`)}${nombre ? '**Combien** de lignes ce programme affiche-t-il ?' : 'Quel numéro est écrit sur la **dernière** ligne affichée ?'}`,
              hint1: 'La boucle commence à la borne de gauche. Va-t-elle jusqu\'à la borne de droite ?', hint2: 'Sur un exemple plus petit, `range(2, 5)` donne trois valeurs : $2$, $3$ et $4$.',
              solution: `\`n\` prend les valeurs $${a}$, $${a + 1}$… jusqu'à $${b - 1}$, car la borne de droite, $${b}$, est exclue.\n\n${nombre ? `Le nombre de tours est la différence des deux bornes : $${b} - ${a} = ${m}$. Le programme affiche $${m}$ lignes.` : `La dernière ligne affichée est donc « ${mot} ${b - 1} ».`}`,
              fautes: prevues(bon, nombre ? [[m + 1, `Il y en a une de trop : la boucle commence à $${a}$ et s'arrête juste avant $${b}$.`], [m - 1, `Il en manque : la boucle affiche aussi la première valeur, $${a}$.`], [b - 1, 'C\'est le dernier numéro affiché. On demande combien il y a de lignes.'], [b, `La boucle ne commence pas à $0$, mais à $${a}$.`]]
                : [[b, 'La borne de droite de `range` est exclue : la boucle s\'arrête juste avant.'], [m, 'C\'est le nombre de lignes. On demande le dernier numéro.'], [b - 2, 'La boucle fait encore un tour : seule la borne de droite est exclue.']])
            });
          },
          () => { // remplacer, ajouter, retirer, insérer
            const [S, quoi, nom, v0, v1] = pick([['T', 'les températures relevées dans une étuve, en °C', 'température', 32, 41], ['N', 'les notes obtenues par un élève', 'note', 6, 19], ['M', 'les masses des échantillons d\'un laboratoire, en g', 'masse', 12, 60], ['D', 'les durées des livraisons du jour, en minutes', 'durée', 8, 45]]);
            const n = rnd(4, 5), l = suite(v0, v1, n + 1), v = l.pop(), i = rnd(1, n - 2), r = ['deuxième', 'troisième', 'quatrième'][i - 1], f = l.slice();
            const [dit, bon, faux, pourquoi] = pick([
              () => { f[i] = v; return [`La **${r}** ${nom} est fausse : il fallait écrire $${v}$.`, `${S}[${i}] = ${v}`, [[`${S}[${i + 1}] = ${v}`, 'Les indices commencent à $0$ : cette instruction change la valeur suivante.'], [`${S}.insert(${i}, ${v})`, '`insert` ajoute une valeur et décale les autres. L\'ancienne valeur resterait dans la liste.'], [`${S}.append(${v})`, '`append` ajoute une valeur à la fin. Ici, on remplace une valeur déjà présente.']], 'une affectation change seulement cette valeur']; },
              () => { f.push(v); return [`On veut ajouter une nouvelle ${nom} **à la fin** : $${v}$.`, `${S}.append(${v})`, [[`${S}[${n}] = ${v}`, `Python affiche une erreur : l'indice $${n}$ n'existe pas encore dans la liste.`], [`${S} = ${v}`, `La liste serait perdue : \`${S}\` ne contiendrait plus qu'un nombre.`], [`${S}.insert(0, ${v})`, 'La valeur serait placée au début : l\'indice $0$ est celui de la première case.']]]; },
              () => { f.splice(i, 1); return [`La **${r}** ${nom} est fausse : on veut l'enlever.`, `${S}.pop(${i})`, [[`${S}.pop(${i + 1})`, 'Les indices commencent à $0$ : cette instruction retire la valeur suivante.'], [`${S}[${i}] = 0`, 'La case resterait dans la liste, avec la valeur $0$. On veut l\'enlever.'], [`${S}.pop(${l[i]})`, 'Entre les parenthèses de `pop`, on écrit un indice, et non la valeur à retirer.']], '`pop` retire cette valeur et resserre la liste']; },
              () => { f.splice(i, 0, v); return [`On a oublié une ${nom}, $${v}$ : elle doit être en **${r}** position.`, `${S}.insert(${i}, ${v})`, [[`${S}.insert(${i + 1}, ${v})`, 'Les indices commencent à $0$ : la valeur serait placée un rang trop loin.'], [`${S}[${i}] = ${v}`, 'La valeur déjà présente à cette place serait remplacée, donc perdue.'], [`${S}.append(${v})`, '`append` place toujours la valeur à la fin de la liste.']], '`insert` y place la valeur et décale les suivantes']; }
            ])();
            return qcm({
              title: 'Choisir l\'instruction qui modifie une liste', skill: 'Modifier une liste', statement: `La liste \`${S}\` contient ${quoi}.${py(`${S} = ${crochets(l)}`)}${dit}\n\nQuelle instruction faut-il écrire ?`, bon: co(bon), faux: faux.map(([x, m]) => [co(x), m]),
              hint1: 'Veux-tu remplacer une valeur, en ajouter une ou en enlever une ? À quelle place ?', hint2: pourquoi ? `La première valeur a l'indice $0$ et la ${r} a l'indice $${i}$.` : 'La nouvelle valeur va à la fin : aucun indice n\'est utile.',
              solution: `${pourquoi ? `La ${r} place a l'indice $${i}$ : ${pourquoi}.` : '`append` ajoute une valeur à la fin, sans toucher aux autres.'}\n\nAprès ${co(bon)}, la liste devient ${co(crochets(f))}.`
            });
          },
          () => { // l'ordre des entrées
            const [def, calcul, phrase, x, y, quoi] = pick([
              () => { const j = rnd(2, 6), d = 50 * rnd(3, 12); return ['prix(jours, km)', `${pick([35, 40, 45])} * jours + 0.2 * km`, `On loue une camionnette. On roule $${d}$ km en $${j}$ jours.`, j, d, 'le prix de la location']; },
              () => { const m = rnd(3, 18), V = pick([0.5, 0.2, 0.4, 0.8, 1.5]); return ['concentration(masse, volume)', 'masse / volume', `On prépare $${nb(V)}$ L de solution avec $${m}$ g de sel.`, m, V, 'la concentration, en g/L,']; },
              () => { const m = rnd(52, 88), h = rnd(155, 188, [160, 170, 180]) / 100; return ['imc(masse, taille)', 'masse / taille ** 2', `Une personne mesure $${nb(h)}$ m et pèse $${m}$ kg.`, m, h, 'son indice de masse corporelle']; },
              () => { const p = 5 * rnd(9, 30), t = pick([15, 20, 25, 30, 40]); return ['solde(prix, remise)', 'prix * (1 - remise / 100)', `On accorde une remise de $${t}\\,\\%$ sur un article à $${p}$ €.`, p, t, 'le prix à payer']; }
            ])(), [f, e1, e2] = def.split(/[(), ]+/);
            return qcm({
              title: 'Choisir le bon appel d\'une fonction', skill: 'Reconnaître les entrées d\'une fonction',
              statement: `${phrase} Voici une fonction qui calcule ${quoi}${/,$/.test(quoi) ? ' de la solution' : ''}.${py(`def ${def}:`, `    return ${calcul}`)}Quel appel faut-il écrire ?`,
              bon: co(`${f}(${x}, ${y})`), faux: [[co(`${f}(${y}, ${x})`), `Les deux valeurs sont échangées. La première entrée de la fonction est \`${e1}\`.`], [co(`${f}(${e1}, ${e2})`), `\`${e1}\` et \`${e2}\` sont les noms des entrées. Dans l'appel, on met des valeurs à leur place.`],
                [co(`${f}(${x})`), `La fonction attend deux entrées. Il manque la valeur de \`${e2}\`.`]],
              hint1: 'Lis la première ligne de la fonction : quelle entrée vient en premier ?', hint2: `La première entrée est \`${e1}\`, la deuxième est \`${e2}\`.`,
              solution: `Les valeurs s'écrivent dans le même ordre que les entrées : d'abord \`${e1}\`, qui vaut $${nb(x)}$, puis \`${e2}\`, qui vaut $${nb(y)}$.\n\nL'appel est donc ${co(`${f}(${x}, ${y})`)}.`
            });
          }
        ],
        2: [
          () => { // compter ou additionner
            const { noms, u, b, donnee, dit, buts } = lot(6), compte = rnd(0, 1) > 0, but = buts[compte ? 0 : 2], T = somme(b);
            return qcm({
              title: 'Compteur ou accumulateur ?', skill: 'Choisir entre compter et additionner',
              statement: `${dit}. On veut afficher ${but[0]}.${py(donnee, ...but.slice(3, 6), '        ___', 'print(r)')}Quelle instruction faut-il écrire à la place de \`___\` ?`,
              bon: compte ? '`r = r + 1`' : '`r = r + x`',
              faux: [compte ? ['`r = r + x`', `Cette ligne additionne les valeurs : c'est un accumulateur. On cherche combien il y a ${de(noms)}.`] : ['`r = r + 1`', `Cette ligne ajoute $1$ à chaque fois : c'est un compteur. On cherche un total, en ${u}.`],
                ['`r = x`', '`r` serait remplacé à chaque fois : il ne resterait que la dernière valeur retenue.'], compte ? ['`r = 1`', '`r` vaudrait $1$ dès la première valeur retenue, puis ne changerait plus.'] : ['`x = x + r`', 'Cette ligne change `x`, et non `r` : le programme afficherait $0$.']],
              hint1: 'Cherche-t-on combien il y a de valeurs, ou combien elles font en tout ?', hint2: `Un compteur vaut $1$, puis $2$, puis $3$… Un accumulateur vaut $${b[0]}$, puis $${b[0]} + ${b[1]} = ${nb(b[0] + b[1])}$…`,
              solution: compte ? `On cherche un nombre ${de(noms)} : il faut un **compteur**, qui augmente de $1$ à chaque valeur retenue.\n\nLes valeurs retenues sont ${et(b)}. Le programme affiche $${b.length}$.` : `On cherche un total : il faut un **accumulateur**, qui augmente chaque fois de la valeur retenue, \`x\`.\n\n$$${b.join(' + ')} = ${nb(T)}$$\n\nLe programme affiche $${nb(T)}$.`
            });
          },
          () => { // and, or, inégalités larges ou strictes
            const [regle, limite, bon, faux, pourquoi] = pick(CONDITIONS)();
            return qcm({
              title: 'Traduire une condition en Python', skill: 'Écrire une condition avec and ou or', statement: `${regle}\n\nQuelle condition faut-il écrire après \`if\` ?`, bon: co(bon), faux: faux.map(([c, m]) => [co(c), m]),
              hint1: 'Faut-il que les deux conditions soient vraies en même temps, ou une seule suffit-elle ?', hint2: `Essaie ensuite une valeur limite : que dit la règle pour \`${limite}\` ?`, solution: `${pourquoi}\n\nLa condition à écrire est :${py(bon)}`
            });
          },
          () => { // les valeurs de la liste sont sur un diagramme
            const [R, quoi, noms, pas] = pick([['R', 'les recettes d\'une boulangerie, du lundi au vendredi, en euros', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], 50], ['P', 'le nombre de pièces fabriquées chaque mois par un atelier', ['janv.', 'févr.', 'mars', 'avr.', 'mai'], 20], ['A', 'le nombre d\'analyses faites chaque jour par un laboratoire', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], 5]]);
            const v = suite(2, 9, 5, pas), compte = rnd(0, 1) > 0, op = pick(['>', '>=', '<']), s = v.slice().sort((x, y) => x - y)[rnd(1, 3)], combien = (o) => v.filter((x) => test(x, o, s)).length, a = rnd(1, 2), b = rnd(a + 2, 4), S = (i, j) => somme(v.slice(i, j)), bon = compte ? combien(op) : S(a, b);
            return exo({
              title: 'Un diagramme et un programme', skill: 'Suivre un programme sur des valeurs lues', answer: String(bon),
              statement: `La liste \`${R}\` contient, dans l'ordre, les cinq valeurs de ce diagramme : ${quoi}.\n\n${barres({ noms, valeurs: v, pas })}${compte ? py('c = 0', `for x in ${R}:`, `    if x ${op} ${s}:`, '        c = c + 1', 'print(c)') : py('s = 0', `for i in range(${a}, ${b}):`, `    s = s + ${R}[i]`, 'print(s)')}Quel nombre ce programme affiche-t-il ?`,
              hint1: 'Écris d\'abord la liste, en lisant la hauteur de chaque barre.', hint2: compte ? `Compare chaque valeur à $${s}$. Une valeur égale à $${s}$ compte-t-elle ?` : `\`${R}[0]\` est la première barre. Quelles valeurs prend \`i\` ?`,
              solution: `On lit \`${R} = ${crochets(v)}\`.\n\n${compte ? `${bon > 1 ? `Les valeurs ${et(v.filter((x) => test(x, op, s)))} vérifient` : `Seule la valeur $${v.find((x) => test(x, op, s))}$ vérifie`} la condition \`x ${op} ${s}\`. Le compteur augmente de $1$ à chaque fois : le programme affiche $${bon}$.` : `\`i\` prend les valeurs ${et([...Array(b - a).keys()].map((i) => i + a))}. La première barre a l'indice $0$ : on additionne donc les barres ${liste(noms.slice(a, b).map((x) => `« ${x} »`))}.\n\n$$${v.slice(a, b).join(' + ')} = ${nb(bon)}$$`}`,
              fautes: prevues(bon, compte ? [[combien(BORD[op]), auBord(op, s)], [5 - bon, 'Tu as compté les autres valeurs. Relis le sens de l\'inégalité.'], [somme(v.filter((x) => test(x, op, s))), 'Tu as additionné les valeurs. `c` augmente seulement de $1$ à chaque fois.']]
                : [[S(a - 1, b - 1), `Tu as compté les barres à partir de $1$. \`${R}[0]\` est la première barre, et \`${R}[1]\` la deuxième.`], [S(a, b + 1), `Il y a une barre de trop : \`range(${a}, ${b})\` s'arrête juste avant $${b}$.`], [S(0, 5), 'Tu as additionné toutes les barres. Quelles valeurs prend `i` ?']], compte ? VRAIS : 'Écris la liste, puis les valeurs prises par `i` : quelles barres faut-il additionner ?')
            });
          },
          () => { // produits case par case
            const [intro, A, B, a, b] = pick([['Un bureau commande des fournitures. `Q` contient les quantités et `P` les prix, en euros.', 'Q', 'P', [2, 6], [3, 12, 1]], ['Un traiteur prépare un buffet. `N` contient le nombre de plateaux de chaque sorte et `P` leur prix, en euros.', 'N', 'P', [2, 6], [3, 7, 5]],
              ['Une entreprise paie trois intérimaires. `H` contient leurs heures de travail et `T` leur salaire horaire, en euros.', 'H', 'T', [3, 8], [13, 18, 1]], ['Un laboratoire remplit des flacons. `N` contient le nombre de flacons de chaque taille et `V` leur volume, en mL.', 'N', 'V', [2, 6], [2, 12, 10]]]);
            const x = suite(...a, 3), y = suite(b[0], b[1], 3, b[2]), p = x.map((k, i) => k * y[i]), T = somme(p);
            return exo({
              title: 'Calculer un total avec deux listes', skill: 'Accumuler des produits', answer: String(T),
              statement: `${intro}${py(`${A} = ${crochets(x)}`, `${B} = ${crochets(y)}`, 'total = 0', 'for i in range(3):', `    total = total + ${A}[i] * ${B}[i]`, 'print(total)')}Quel nombre ce programme affiche-t-il ?`,
              hint1: 'À chaque tour, `i` désigne la même case dans les deux listes.', hint2: `Au premier tour, \`i\` vaut $0$ : \`total\` augmente de $${x[0]} \\times ${y[0]} = ${p[0]}$.`,
              solution: `À chaque tour, on multiplie les deux valeurs de même indice, puis on ajoute le produit à \`total\`.${tableau([['`i`', 'produit', '`total`'], ...p.map((k, i) => [i, `$${x[i]} \\times ${y[i]} = ${k}$`, `$${nb(somme(p.slice(0, i + 1)))}$`])])}Le programme affiche $${nb(T)}$.`,
              fautes: prevues(T, [[somme(x) * somme(y), 'Tu as multiplié les deux sommes. La boucle multiplie case par case, puis additionne les produits.'], [p[2], 'C\'est le dernier produit. `total` garde aussi les produits des tours précédents.'], [p[0] + p[1], 'Il manque un produit : `range(3)` donne $0$, $1$ et $2$.'], [somme(y), `Tu as additionné les valeurs de \`${B}\`. Chacune doit d'abord être multipliée par celle de \`${A}\`.`]], 'Fais une ligne par tour : calcule un produit, puis ajoute-le à `total`.')
            });
          }
        ],
        3: [
          () => { // de la question au programme
            const { l, fin, donnee, dit, buts } = lot(5), i = rnd(0, 5), bon = buts[i], trois = melange([bon, buts[i ^ 1], pick(buts.filter((b, j) => j >> 1 !== i >> 1 && b[1] !== bon[1]))]), P = prenoms(3), de3 = (b) => P[trois.indexOf(b)];
            return qcm({
              title: 'Quel programme répond à la question ?', skill: 'Choisir le programme adapté à une situation',
              statement: `${dit}.${py(donnee)}On veut afficher ${bon[0]}. Trois élèves proposent un programme.\n\n${trois.map((b, k) => `**${P[k].nom}**${py(...b.slice(3))}`).join('')}Quel programme convient ?`,
              bon: de3(bon).nom, faux: trois.filter((b) => b !== bon).map((b) => [de3(b).nom, `Avec cette liste, le programme ${de3(b).de} donne $${nb(b[1])}$ : c'est ${b[0]}.`]),
              hint1: 'Cherche dans chaque programme la ligne qui modifie `r`. Regarde ensuite ce qui est affiché.', hint2: `Avec cette liste, il faut obtenir $${nb(bon[1])}$. Suis chaque programme sur les premières valeurs, $${l[0]}$ et $${l[1]}$.`,
              solution: `Le programme ${de3(bon).de} convient. En effet, ${bon[2]}.${fin(i)}`
            });
          },
          () => { // du programme à la question
            const { l, fin, donnee, dit, buts } = lot(5), i = rnd(0, 5), bon = buts[i], choix =(b) => b[0].replace(/\*\*/g, '').replace(/^l/, 'L');
            return qcm({
              title: 'À quoi sert ce programme ?', skill: 'Reconnaître ce que calcule un programme',
              statement: `${dit}.${py(donnee, ...bon.slice(3))}Que représente le nombre affiché ?`, bon: choix(bon),
              faux: [buts[i ^ 1], ...melange(buts.filter((b, j) => j >> 1 !== i >> 1))].filter((b) => b[1] !== bon[1]).map((b) => [choix(b), `Avec cette liste, on trouverait $${nb(b[1])}$. Suis le programme ligne par ligne : obtiens-tu ce nombre ?`]),
              hint1: 'Regarde la ligne qui modifie `r`, puis ce qui est affiché à la fin.', hint2: `Fais un tableau, avec une ligne par tour : \`x\` vaut $${l[0]}$, puis $${l[1]}$, puis $${l[2]}$…`,
              solution: `Dans ce programme, ${bon[2]}.${fin(i)} C'est ${bon[0]}.`
            });
          },
          () => { // une ligne fausse parmi cinq
            const c = rnd(0, 1) > 0, k = rnd(0, 4), but = (L) => L.buts[c ? 0 : 2], [{ l, s, donnee, dit, ...L }, lus, S, vu] = cherche(() => {
              const L = lot(5), lus = k === 1 ? [0, 1, 2, 3, 4] : L.l, S = suivi(lus, k ? 0 : 1, (r, x) => ((k === 2 ? x < L.s : x > L.s) ? r + (c === (k === 3) ? x : 1) : r));
              return [L, lus, S, k < 4 ? S[5] : L.l[4]];
            }, ([L, , , v]) => v !== but(L)[1]), [phrase, bon, , ...P] = but(L);
            const [faux, pourquoi] = [['r = 1', 'Avant la boucle, rien n\'a encore été ajouté : `r` doit valoir $0$.'], [`for x in range(len(${donnee[0]})):`, `\`x\` prend ici les indices $0$, $1$, $2$… et non les valeurs. Aucun indice ne dépasse $${s}$, donc \`r\` ne change jamais.`],
              [`    if x < ${s}:`, 'Le signe est dans le mauvais sens : le programme garde les plus petites valeurs.'], [`        r = r + ${c ? 'x' : 1}`, c ? 'Cette ligne additionne les valeurs. Pour les compter, on ajoute $1$.' : 'Cette ligne compte les valeurs. Pour les additionner, on ajoute `x`.'],
              ['print(x)', '`x` contient la dernière valeur lue. Le résultat est dans `r`.']][k];
            return exo({
              title: 'Trouver la ligne à corriger', skill: 'Corriger un programme', answer: String(k + 1),
              statement: `${dit}.${py(donnee)}Ce programme doit afficher ${phrase}, c'est-à-dire $${nb(bon)}$. Il affiche pourtant $${nb(vu)}$.${py(...P.map((x, i) => `${i + 1}  ${i === k ? faux : x}`))}Une seule ligne est fausse. Quel est son numéro ?`,
              hint1: 'Fais un tableau, avec une ligne par tour. Quelle valeur de `x` ou de `r` n\'est pas celle qu\'on attend ?', hint2: `Au premier tour, \`x\` doit valoir $${l[0]}$, et cette valeur doit être ${l[0] > s ? 'retenue' : 'ignorée'}. Est-ce le cas ? Continue ainsi, tour par tour.`,
              solution: `Voici ce que fait le programme tel qu'il est écrit.${tours('x', 'r', lus, S)}La ligne ${k + 1} est fausse. ${pourquoi}\n\nOn la remplace par :${py(P[k].trim())}Le programme affiche alors $${nb(bon)}$.`,
              fautes: ['avant la boucle, `r` vaut bien $0$', '`x` prend bien chaque valeur de la liste', 'c\'est bien la condition demandée', 'elle ajoute bien ce qu\'il faut à chaque valeur retenue', 'elle affiche bien le résultat, une fois la boucle finie'].map((m, i) => ({ a: String(i + 1), m: `La ligne ${i + 1} est juste : ${m}. Vérifie les autres.` })).filter((x, i) => i !== k)
            });
          },
          () => { // reconstituer un programme ou une fonction
            const { donnee, dit, buts } = lot(5), b = pick(buts), f = rnd(0, 1) > 0, P = b.slice(3);
            return ordre({
              titre: 'Remettre un programme dans l\'ordre', competence: 'Écrire un programme', code: true, sujet: `${dit}. ${f ? 'La fonction `calcule` renvoie' : 'Un programme affiche'} ${b[0]}, mais ses lignes ont été mélangées.`,
              etapes: f ? [`def calcule(${donnee[0]}):`, ...P.map((x) => `    ${x.replace(/^print\((.*)\)$/, 'return $1')}`)] : P,
              indice: 'Une ligne qui se termine par deux-points est toujours suivie d\'une ligne plus décalée.', retenir: `Dans ce programme, ${b[2]}.`
            });
          }
        ],
        4: [
          () => { // chaque valeur est comparée à la suivante
            const [V, quoi, a, z, pas] = pick([['P', 'le prix d\'un baril de pétrole, relevé chaque mois, en dollars', 68, 84, 1], ['T', 'la température d\'une étuve, relevée chaque heure, en °C', 34, 43, 1], ['V', 'le nombre de ventes d\'un magasin, jour après jour', 12, 60, 1]]), n = rnd(7, 8), op = pick(['>', '<']);
            const combien = (l, o) => l.slice(1).filter((x, i) => test(x, o, l[i])).length, l = cherche(() => suite(a, z, n, pas), (y) => combien(y, op) > 1 && combien(y, op) < n - 2), bon = combien(l, op), [mot, autre] = op === '>' ? ['hausses', 'baisses'] : ['baisses', 'hausses'];
            return exo({
              title: 'Comparer chaque valeur à la suivante', skill: 'Parcourir une liste par ses indices', answer: String(bon),
              statement: `La liste \`${V}\` contient ${quoi}.${py(`${V} = ${crochets(l)}`, 'c = 0', `for i in range(len(${V}) - 1):`, `    if ${V}[i + 1] ${op} ${V}[i]:`, '        c = c + 1', 'print(c)')}Quel nombre ce programme affiche-t-il ?`,
              hint1: 'Que compare la condition : une valeur et un nombre fixe, ou deux valeurs voisines ?', hint2: `Au premier tour, \`i\` vaut $0$ : on compare \`${V}[1]\`, qui vaut $${l[1]}$, à \`${V}[0]\`, qui vaut $${l[0]}$.`,
              solution: `La condition compare deux valeurs voisines. Le programme compte donc les **${mot}**.${tableau([['`i`', 'condition', '`c`'], ...l.slice(1).map((x, i) => [i, `$${x} ${op} ${l[i]}$ : ${test(x, op, l[i]) ? '**vrai**' : 'faux'}`, combien(l.slice(0, i + 2), op)])])}Il affiche $${bon}$.\n\nLa boucle fait \`len(${V}) - 1\` tours, car la dernière valeur n'a pas de suivante.`,
              fautes: prevues(bon, [[n - 1 - bon, `Tu as compté les ${autre}. Relis le sens du signe dans la condition.`], [n - 1, 'C\'est le nombre de tours. Le compteur n\'augmente que si la condition est vraie.'], [l.filter((x) => test(x, op, l[0])).length, 'Tu as comparé chaque valeur à la première. La condition compare deux valeurs voisines.'], [n, 'C\'est le nombre de valeurs de la liste. Le compteur n\'augmente que si la condition est vraie.']], 'Écris « vrai » ou « faux » à chaque tour : la condition compare deux valeurs voisines.')
            });
          },
          () => { // prévoir l'effet d'une modification
            const { l, b, s, donnee, dit, buts } = lot(5), v = s + pick([-4, 4]), egal = l.includes(s);
            const P = cherche(() => {
              const [x, y, z, w] = [0, 0, 0, 0].map(() => rnd(0, 1) > 0);
              return [
                { t: 'Si on remplace `>` par `>=`, l\'affichage ne change pas.', v: !egal, p: egal ? `La valeur $${s}$ est dans la liste : elle serait comptée en plus.` : `Aucune valeur de la liste n'est égale à $${s}$ : les deux conditions gardent les mêmes valeurs.` },
                { t: `Si on ajoute la valeur $${v}$ à la liste, l'affichage augmente de $1$.`, v: v > s, p: `$${v}$ ${v > s ? 'est' : 'n\'est pas'} plus grand que $${s}$ : cette valeur ${v > s ? 'est comptée' : 'n\'est pas comptée'}.` },
                ...tire([
                  { t: `Si on range la liste dans l'ordre croissant, l'affichage ${x ? 'ne change pas' : 'change'}.`, v: x, p: 'Chaque valeur est encore lue une fois : le compteur ne dépend pas de l\'ordre des valeurs.' },
                  { t: `Si on déplace \`r = 0\` au début de la boucle, ${y ? 'le programme affiche $0$ ou $1$' : 'l\'affichage ne change pas'}.`, v: y, p: '`r` reviendrait à $0$ à chaque tour. À la fin, il ne tiendrait compte que de la dernière valeur.' },
                  { t: `Si on décale \`print(r)\` pour le placer dans la boucle, ${z ? '$5$ nombres s\'affichent' : 'un seul nombre s\'affiche'}.`, v: z, p: 'La boucle fait $5$ tours : il y aurait un affichage à chaque tour.' },
                  { t: `Si on remplace \`r + 1\` par \`r + x\`, on obtient la ${w ? 'somme' : 'moyenne'} des valeurs de plus de $${s}$.`, v: w, p: 'Chaque valeur retenue serait ajoutée à `r` : on obtiendrait leur somme. Pour une moyenne, il faudrait encore diviser.' }
                ], 3)
              ];
            }, (p) => p.some((k) => k.v) && p.some((k) => !k.v));
            return multi({
              titre: 'Prévoir l\'effet d\'une modification', competence: 'Raisonner sur un programme', propositions: P, sujet: `${dit}.${py(donnee, ...buts[0].slice(3))}Ce programme affiche $${b.length}$. On imagine **une seule** modification à la fois.`,
              indice: 'Pour chaque modification, demande-toi ce que vaut `r` à la fin de chaque tour.', indice2: `Une valeur de la liste est-elle égale à $${s}$ ? Combien de tours la boucle fait-elle ?`
            });
          },
          () => { // ce qu'on peut affirmer d'une simulation
            const [intro, quoi, noms, p] = pick([['Une machine remplit des flacons. Chacun est mal rempli', 'flacons mal remplis', 'flacons', 0.04], ['Chaque client d\'une boutique paie en espèces', 'clients qui paient en espèces', 'clients', 0.3], ['Chaque appel reçu par un standard reste sans réponse', 'appels sans réponse', 'appels', 0.12], ['Chaque donneur de sang est du groupe O', 'donneurs du groupe O', 'donneurs', 0.43]]);
            const N = pick([500, 1000, 2000]), q = Math.round(100 * (1 - p)) / 100, P = [
              [`\`r\` compte les ${quoi}.`, `\`r\` compte tous les ${noms}.`, '`r` augmente seulement quand la condition est vraie.'], ['Deux exécutions peuvent afficher deux nombres différents.', `Le programme affiche toujours $${nb(p)}$.`, 'Les nombres tirés au hasard changent à chaque exécution, donc la fréquence aussi.'],
              ['Le nombre affiché est compris entre $0$ et $1$.', `Le nombre affiché est en général proche de $${nb(Math.round(N * p))}$.`, 'On affiche une fréquence : `r` divisé par le nombre d\'essais, que `r` ne dépasse jamais.', `On affiche une fréquence, en général proche de $${nb(p)}$. C'est \`r\` qui est proche de $${nb(Math.round(N * p))}$.`],
              [`Avec la condition \`random() > ${q}\`, on simule la même situation.`, `Avec la condition \`random() > ${p}\`, on simule la même situation.`, `La condition \`random() > ${q}\` est vraie avec la probabilité $1 - ${nb(q)} = ${nb(p)}$.`, `La condition \`random() > ${p}\` est vraie avec la probabilité $1 - ${nb(p)} = ${nb(q)}$.`],
              [`Pour simuler $${nb(5000)}$ ${noms}, il faut changer deux lignes.`, `Pour simuler $${nb(5000)}$ ${noms}, il faut changer seulement la ligne \`for\`.`, `Le nombre ${de(noms)} est écrit dans \`range\`, puis dans le calcul de la fréquence.`]
            ];
            const vrais = cherche(() => P.map(() => rnd(0, 1) > 0), (y) => y.includes(true) && y.includes(false));
            return multi({
              titre: 'Juger un programme de simulation', competence: 'Interpréter une simulation', sujet: `${intro} avec la probabilité $${nb(p)}$.${py('from random import random', 'r = 0', `for k in range(${N}):`, `    if random() < ${p}:`, '        r = r + 1', `print(r / ${N})`)}`,
              propositions: P.map(([a, f, m, g], i) => ({ t: vrais[i] ? a : f, v: vrais[i], p: vrais[i] ? m : g || m })), indice: 'Que contient `r` à la fin de la boucle ? Et que fait-on de `r` à la dernière ligne ?', indice2: '`random()` donne un nombre au hasard entre $0$ et $1$. Quelle part de ces nombres vérifie la condition ?'
            });
          }
        ]
      };
    }
  });
})();

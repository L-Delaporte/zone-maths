/**
 * Cours 3T1 : tableur. Format : README, « Cours ». Contenu original.
 * Fil du chapitre : le classement d'un tournoi de football (points = 3 par victoire, 1 par match nul), que l'on change de barème.
 * Sur les figures : en bleu ce que l'on choisit et les numéros de ligne, en rouge les lettres de colonne et les cellules mal lues, en vert la cellule fixée.
 * String.raw : une seule barre oblique inverse dans les formules. Les formules de tableur s'écrivent entre ‹ et ›, que r remplace par des accents graves.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/[‹›]/g, '`');
  const { C, T, L, rect, fleche, fig } = window.MathsGenerators.atelierFigures;
  const GRILLE = { c: C.gris, w: 1 }, MARGE = { fond: C.gris, f: 0.22, c: C.gris, w: 1 };

  /** Cadre d'une feuille : lettres et numéros. w : largeurs des colonnes ; n : nombre de lignes ; choix : colonne et ligne de la cellule choisie */
  const H = 26, X = (w, j) => 24 + w.slice(0, j).reduce((s, x) => s + x, 0), Y = (i) => 21 + H * i;
  const cadre = (w, n, choix = [], lettres = 'ABCDEF') => {
    let s = rect(0, 0, 24, 21, MARGE);
    w.forEach((l, j) => { s += rect(X(w, j), 0, l, 21, j === choix[0] ? { ...MARGE, fond: C.bleu, f: 0.3 } : MARGE) + T(X(w, j) + l / 2, 15, lettres[j], { t: 13 }); });
    for (let i = 0; i < n; i++) {
      s += rect(0, Y(i), 24, H, i === choix[1] ? { ...MARGE, fond: C.bleu, f: 0.3 } : MARGE) + T(12, Y(i) + 18, i + 1, { t: 13 });
      w.forEach((l, j) => { s += rect(X(w, j), Y(i), l, H, GRILLE); });
    }
    return s;
  };
  /** Contenu d'une case : texte à gauche, nombre à droite, comme dans un vrai tableur */
  const mot = (w, j, i, t, o = {}) => T(X(w, j) + 6, Y(i) + 18, t, { a: 'start', t: 13, ...o });
  const nombre = (w, j, i, t, o = {}) => T(X(w, j) + w[j] - 7, Y(i) + 18, t, { a: 'end', t: 14, ...o });
  /** Dans une figure, « $E$ » serait lu comme une formule : chaque dollar est isolé dans un tspan */
  const dollars = (s, c) => `<tspan fill="${c}">${s.replace(/\$/g, () => '<tspan>$</tspan>')}</tspan>`;
  const choisie = (w, j, i) => rect(X(w, j), Y(i), w[j], H, { c: C.bleu, w: 2.6 }) + rect(X(w, j) + w[j] - 4, Y(i) + H - 4, 7, 7, { fond: C.bleu, f: 1, c: C.fond, w: 1 });

  // Le classement du tournoi, avec la barre de formule
  const FEUILLE = (() => {
    const w = [84, 72, 62, 80], lignes = [['Équipe', 'Gagnés', 'Nuls', 'Points'], ['Rouges', 5, 1, 16], ['Bleus', 2, 3, 9], ['Verts', 3, 2, 11]];
    let s = cadre(w, 4, [3, 1]);
    lignes.forEach((l, i) => l.forEach((v, j) => { s += typeof v === 'number' ? nombre(w, j, i, v) : mot(w, j, i, v, { g: i ? 600 : 700 }); }));
    s += rect(0, -36, 46, 26, GRILLE) + T(23, -18, 'D2', { t: 14, c: C.bleu }) + rect(54, -36, X(w, 4) - 54, 26, GRILLE) + T(62, -18, '=3*B2+C2', { a: 'start', t: 14, c: C.bleu });
    s += T(0, -44, 'case choisie', { a: 'start', t: 12, c: C.gris }) + T(X(w, 4), -44, 'barre de formule', { a: 'end', t: 12, c: C.gris });
    return fig('Feuille de calcul : colonnes A à D, lignes 1 à 4. Ligne 1 : Équipe, Gagnés, Nuls, Points. Ligne 2 : Rouges, 5, 1, 16. Ligne 3 : Bleus, 2, 3, 9. Ligne 4 : Verts, 3, 2, 11. La cellule D2 est choisie : elle est encadrée et affiche 16. La barre de formule indique D2 et la formule =3*B2+C2.', s + choisie(w, 3, 1));
  })();

  // La même formule recopiée vers le bas et vers la droite
  const RECOPIE = (() => {
    const w = [40, 84, 84, 84], f = (l, n, cl, cn) => `=2*<tspan fill="${cl}">${l}</tspan><tspan fill="${cn}">${n}</tspan>`;
    let s = cadre(w, 4, [1, 1]);
    s += mot(w, 1, 1, f('A', 1, C.rouge, C.bleu), { t: 15 }) + mot(w, 1, 2, f('A', 2, C.encre, C.bleu), { t: 15 }) + mot(w, 1, 3, f('A', 3, C.encre, C.bleu), { t: 15 });
    s += mot(w, 2, 1, f('B', 1, C.rouge, C.encre), { t: 15 }) + mot(w, 3, 1, f('C', 1, C.rouge, C.encre), { t: 15 });
    const x = X(w, 1), y = Y(1);
    s += choisie(w, 1, 1) + fleche([x + 72, y + H + 6], [x + 72, Y(4) - 5], { c: C.bleu }) + fleche([X(w, 2) + 62, y + H + 11], [X(w, 4) - 6, y + H + 11], { c: C.rouge });
    return fig('Feuille de calcul. La formule =2*A1 est saisie en B2. Recopiée vers le bas, elle devient =2*A2 en B3, puis =2*A3 en B4 : le numéro change, en bleu. Recopiée vers la droite, elle devient =2*B1 en C2, puis =2*C1 en D2 : la lettre change, en rouge.', s);
  })();

  // Sans dollars, puis avec : la cellule que lit chaque formule
  const FIXER = (() => {
    const w = [128, 74], colonnes = ['D', 'E'];
    const panneau = (dy, titre, formules, lues, affiche, c) => {
      let s = cadre(w, 4, [], colonnes) + mot(w, 0, 0, 'Points', { g: 700 }) + mot(w, 1, 0, 'Victoire', { g: 700 }) + nombre(w, 1, 1, 3);
      formules.forEach((f, i) => { s += mot(w, 0, i + 1, `=B${i + 2}*${dollars(f, c[i])}+C${i + 2}`, { t: 14 }) + T(X(w, 2) + 12, Y(i + 1) + 18, `affiche ${affiche[i]}`, { a: 'start', t: 14, c: c[i] }); });
      lues.forEach((k, i) => { s += fleche([X(w, 1) - 14, Y(i + 1) + H / 2], [X(w, 1) + 18, Y(k) + H / 2], { c: c[i] }); });
      return `<g transform="translate(0 ${dy})">${T(0, -9, titre, { a: 'start', t: 14, g: 700 })}${s}</g>`;
    };
    const s = panneau(0, 'Sans dollars', ['E2', 'E3', 'E4'], [1, 2, 3], [16, 3, 2], [C.vert, C.rouge, C.rouge])
      + panneau(166, 'Avec des dollars', ['$E$2', '$E$2', '$E$2'], [1, 1, 1], [16, 9, 11], [C.vert, C.vert, C.vert]);
    const svg = fig('Deux extraits de feuille de calcul, colonnes D et E. La cellule E2 contient 3 ; E3 et E4 sont vides. En haut, sans dollars : D2 contient =B2*E2+C2 et affiche 16 ; D3 contient =B3*E3+C3, lit la cellule vide E3 et affiche 3 ; D4 contient =B4*E4+C4, lit la cellule vide E4 et affiche 2. En bas, avec des dollars : D2, D3 et D4 lisent toutes les trois la cellule E2 et affichent 16, 9 et 11.', rect(-1, -24, 312, 318, { c: 'none', w: 0 }) + s);
    return svg;
  })();

  // Un tableau et son diagramme en barres
  const GRAPHIQUE = (() => {
    const w = [58, 66], v = [3, 5, 6, 4, 2]; let s = cadre(w, 6) + rect(24, Y(0), 124, 6 * H, { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.6 }) + mot(w, 0, 0, 'Buts', { g: 700 }) + mot(w, 1, 0, 'Matchs', { g: 700 });
    v.forEach((n, i) => { s += nombre(w, 0, i + 1, i) + nombre(w, 1, i + 1, n); });
    const x0 = 192, y0 = 156, u = 20;
    for (let k = 0; k <= 6; k += 2) s += L(x0, y0 - u * k, x0 + 136, y0 - u * k, { c: C.gris, w: 0.6 }) + T(x0 - 6, y0 - u * k + 4, k, { a: 'end', t: 12 });
    v.forEach((n, i) => { s += rect(x0 + 6 + 26 * i, y0 - u * n, 19, u * n, { fond: C.bleu, f: 0.5, c: C.bleu, w: 1.4 }) + T(x0 + 15.5 + 26 * i, y0 + 16, i, { t: 12 }); });
    s += L(x0, y0, x0 + 136, y0) + T(x0 + 68, y0 + 32, 'buts par match', { t: 12, c: C.gris }) + T(x0 - 14, 12, 'nombre de matchs', { a: 'start', t: 12, c: C.gris });
    return fig('À gauche, une feuille de calcul, plage A1:B6 coloriée. Buts : 0, 1, 2, 3, 4. Matchs : 3, 5, 6, 4, 2. À droite, le diagramme en barres obtenu : une barre par nombre de buts, de hauteurs 3, 5, 6, 4 et 2.', s);
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['3T1'] || {};
  window.MATHS_COURSES['3T1'] = {
    title: '3T1 : Tableur : formules, recopie et problèmes type brevet',
    domain: 'Algorithmique et Outils',
    intro: r`Un collège organise un tournoi de football. Une victoire rapporte $3$ points, un match nul $1$ point. Le classement est prêt, mais les organisateurs changent d'avis : une victoire ne rapportera que $2$ points. Faut-il refaire tous les calculs ?

Avec un tableur, non : on change **une seule case**, et tout le classement se met à jour.

**La question du chapitre :** comment écrire une formule qui se recalcule seule, et que l'on peut recopier sans erreur ?`,
    prerequis: [
      { id: '5N1', pour: 'respecter les priorités de calcul' },
      { id: 'N5', pour: 'diviseurs d\'un nombre' },
      { id: 'Org1', pour: 'image et tableau de valeurs d\'une fonction' },
      { id: 'Org2', pour: 'moyenne pondérée, fréquences, diagrammes' }
    ],
    objectives: [
      'Se repérer dans une feuille de calcul : cellule, référence, plage.',
      'Écrire une formule, et calculer ce qu\'elle affiche.',
      'Prévoir l\'effet d\'une recopie vers le bas ou vers la droite.',
      'Fixer une cellule avec le symbole dollar.',
      'Utiliser les fonctions SOMME, MOYENNE, MAX, MIN et SI.',
      'Chercher un nombre avec un tableau de valeurs.',
      'Calculer une moyenne et des fréquences, choisir un diagramme.',
      'Comparer deux offres et conclure.'
    ],
    keyPoints: [
      {
        title: '1. Se repérer dans une feuille de calcul',
        content: r`:::idee
Une feuille de calcul est un tableau où chaque case a une adresse, comme à la bataille navale.
:::

` + FEUILLE + r`

La case choisie est encadrée. Au-dessus du tableau, on lit son adresse, D2, et ce qu'elle contient : c'est la **barre de formule**.

:::definition Cellule, référence, plage
• Les **colonnes** portent des lettres, les **lignes** des numéros.
• Une **cellule** est une case. Sa **référence** est la lettre de sa colonne, puis le numéro de sa ligne.
• Une **plage** est un rectangle de cellules. On écrit le coin en haut à gauche, deux-points, puis le coin en bas à droite : ‹B2:C4›. On lit « de B2 jusqu'à C4 ».
:::

:::exemple
• La cellule C3 contient $3$ : les Bleus ont fait $3$ matchs nuls.
• La plage ‹B2:C4› a $2$ colonnes (B et C) et $3$ lignes ($2$, $3$ et $4$) : elle contient $2 \times 3 = 6$ cellules.
:::

:::question Combien de cellules y a-t-il de A5 à A12 ?
Huit, et non sept : on compte la ligne $5$ **et** la ligne $12$. Le calcul est $12 - 5 + 1 = 8$.
:::`
      },
      {
        title: '2. Texte, nombre ou formule ?',
        content: r`:::idee
Un tableur ne devine pas qu'on veut un calcul. On le lui dit avec le signe ‹=›.
:::

:::propriete Le signe égal en tête
Une formule commence toujours par ‹=›. La cellule affiche alors le **résultat** du calcul. La formule, elle, se lit dans la barre de formule.
:::

Avec $5$ dans B2 et $1$ dans C2, voici trois saisies possibles dans D2.

| On tape | D2 affiche | C'est… |
|---|---|---|
| ‹=3*B2+C2› | $16$ | une formule |
| ‹3*B2+C2› | ‹3*B2+C2› | un texte |
| ‹16› | $16$ | un nombre |

:::exemple Une donnée change
Les Rouges gagnent un match de plus : on tape $6$ dans B2.
• Avec la formule, D2 affiche aussitôt $3 \times 6 + 1 = 19$.
• Avec le nombre $16$ tapé à la main, D2 affiche toujours $16$ : c'est faux, et rien ne le signale.
:::

:::question La formule ‹=3*5+1› convient-elle ?
Elle affiche bien $16$, mais elle ne regarde aucune cellule : elle ne suivra pas les changements. Dans une formule, on écrit des **références**, pas des valeurs.
:::`
      },
      {
        title: '3. Écrire une formule : symboles et priorités',
        content: r`| Opération | Symbole | Exemple |
|---|---|---|
| addition, soustraction | ‹+› et ‹-› | ‹=A2-B2› |
| multiplication | ‹*› | ‹=3*A2› |
| division | ‹/› | ‹=A2/B2› |
| puissance | ‹^› | ‹=A2^2›, le carré de A2 |

:::propriete Les priorités ne changent pas
D'abord les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions.
:::

:::exemple Avec $10$ dans A2 et $4$ dans B2
• ‹=A2+B2/2› affiche $10 + \dfrac{4}{2} = 12$ : seul B2 est divisé par $2$.
• ‹=(A2+B2)/2› affiche $\dfrac{10 + 4}{2} = 7$ : c'est la moyenne des deux nombres.
:::

:::attention Trois écritures à surveiller
• Le signe ‹*› est obligatoire : ‹=3*A2›, et non ‹=3A2›.
• Un nombre décimal s'écrit avec une virgule. Un taux peut garder son signe % : ‹=A2*0,2› et ‹=A2*20%› calculent toutes les deux $20\,\%$ de A2.
• Avec $5$ dans A2, ‹=-A2^2› affiche $25$ : le tableur change le signe **avant** de mettre au carré. Pour obtenir $-25$, on écrit ‹=-(A2^2)›.
:::`
      },
      {
        title: '4. Recopier une formule : les références s\'adaptent',
        content: r`:::idee
On écrit la formule **une fois**. Puis on tire le petit carré en bas à droite de la cellule, la **poignée de recopie** : toute la colonne se remplit.
:::

` + RECOPIE + r`

Vers le bas, le **numéro** augmente (en bleu). Vers la droite, la **lettre** avance (en rouge).

:::propriete Références relatives
Le tableur retient la **position** de chaque cellule par rapport à la formule. On dit que la référence est **relative**.
:::

Dans le classement, ‹=3*B2+C2› est en D2. Elle signifie : « trois fois la cellule située deux cases à gauche, plus la cellule juste à gauche ». En D3, la même phrase s'écrit ‹=3*B3+C3›.

:::exemple Prévoir une recopie
On recopie ‹=3*B2+C2› de D2 jusqu'en D4. On descend de $2$ lignes, donc chaque numéro augmente de $2$ : D4 contient ‹=3*B4+C4› et affiche $3 \times 3 + 2 = 11$.
:::

:::exemple Des calculs répétés
On tape $500$ dans A2, puis ‹=A2*1,1› dans A3, que l'on recopie vers le bas. On lit $550$, $605$, $665{,}5$ : chaque ligne augmente la précédente de $10\,\%$.
:::

:::question Recopier une formule, est-ce recopier son résultat ?
Non. Le résultat $16$ de D2 n'apparaît pas dans D3 : c'est la formule qui est recopiée, avec d'autres références.
:::`
      },
      {
        title: '5. Fixer une cellule avec le symbole dollar',
        content: r`Dans le tournoi, les points d'une victoire sont tapés **une seule fois**, dans E2. On saisit ‹=B2*E2+C2› dans D2, puis on recopie.

` + FIXER + r`

En haut, sans dollars, E2 est devenu E3, puis E4. Ces cellules sont vides, et une cellule vide compte pour $0$ : deux résultats sont faux. En bas, avec des dollars, les trois formules lisent E2.

:::definition Référence absolue
Un dollar devant la lettre et un dollar devant le numéro **fixent** la cellule : ‹$E$2› ne change pas quand on recopie. C'est une référence **absolue**.
:::

:::exemple La réponse à la question du début
On remplace $3$ par $2$ dans E2. Le classement affiche aussitôt $11$, $7$ et $8$ points, sans toucher aux formules.
:::

:::methode Faut-il des dollars ?
Pour chaque référence, on se demande : « Une ligne plus bas, veut-on la cellule d'en dessous, ou toujours la même ? »
• La cellule d'en dessous (une quantité, une note) : pas de dollars.
• Toujours la même (un taux, un tarif, un total) : des dollars.
:::

:::question Et si l'on met des dollars partout ?
‹=$B$2*$E$2+$C$2› afficherait $16$ sur toutes les lignes : chaque équipe aurait les points des Rouges.
:::`
      },
      {
        title: '6. Les fonctions SOMME, MOYENNE, MAX et MIN',
        content: r`Une **fonction** du tableur calcule avec toute une plage. Les points $16$, $9$ et $11$ sont dans D2, D3 et D4.

| Formule | Résultat |
|---|---|
| ‹=SOMME(D2:D4)› | $16 + 9 + 11 = 36$ |
| ‹=MOYENNE(D2:D4)› | $36 \div 3 = 12$ |
| ‹=MEDIANE(D2:D4)› | $11$, la valeur du milieu |
| ‹=MAX(D2:D4)› | $16$, le plus grand nombre |
| ‹=MIN(D2:D4)› | $9$, le plus petit |
| ‹=NB(D2:D4)› | $3$ : il y a trois nombres |

‹=MAX(D2:D4)-MIN(D2:D4)› donne l'étendue : $16 - 9 = 7$.

:::attention Deux-points ou point-virgule ?
‹D2:D4› désigne toutes les cellules **de** D2 **à** D4. ‹D2;D4› désigne seulement D2 **et** D4 : ‹=SOMME(D2;D4)› affiche $16 + 11 = 27$.
:::

:::question Pour une moyenne, une case vide et un zéro, est-ce pareil ?
Non. ‹MOYENNE› saute une case vide, mais compte un $0$. Une équipe qui n'a pas joué garde sa case vide.
:::`
      },
      {
        title: '7. La fonction SI : choisir entre deux résultats',
        content: r`:::definition
‹=SI(condition;si vrai;si faux)›
Si la condition est vraie, la cellule affiche la valeur du milieu. Sinon, elle affiche la dernière. Un texte s'écrit entre guillemets.
:::

:::exemple Il faut au moins 10 points pour être qualifié
Formule : ‹=SI(D2>=10;"qualifié";"éliminé")›, recopiée vers le bas.
• Rouges : $16 \geqslant 10$ est vrai, on lit « qualifié ».
• Bleus : $9 \geqslant 10$ est faux, on lit « éliminé ».
:::

:::exemple Un calcul à la place d'un texte
‹=SI(B2>=90;B2*0,8;B2)› retire $20\,\%$ à partir de $90$ € d'achat. Elle affiche $96$ pour un achat de $120$ €, et $60$ pour un achat de $60$ €.
:::

:::attention Plus de 10, ou au moins 10 ?
« Plus de $10$ » s'écrit ‹>10›. « Au moins $10$ » et « à partir de $10$ » s'écrivent ‹>=10›. Seul le nombre $10$ fait la différence.
:::`
      },
      {
        title: '8. Chercher un nombre avec un tableau de valeurs',
        content: r`:::idee
Une formule recopiée calcule cent images d'un coup. On peut s'en servir pour **chercher** un nombre.
:::

Sur route sèche, une voiture qui roule à $x$ km/h s'arrête en $f(x)$ mètres environ, avec $f(x) = \left(\dfrac{x}{10}\right)^2$. On tape les vitesses dans la colonne A, puis ‹=(A2/10)^2› dans B2 : A2 joue le rôle de $x$. On recopie, et la colonne B donne les **images**.

:::exemple À partir de quelle vitesse faut-il plus de 40 m ?
On avance de $10$ en $10$ : c'est le **pas**.

| $x$ | $50$ | $60$ | $70$ |
|---|---|---|---|
| $f(x)$ | $25$ | $36$ | $49$ |

Le nombre cherché est entre $60$ et $70$. On recommence entre les deux, avec un pas de $1$.

| $x$ | $62$ | $63$ | $64$ |
|---|---|---|---|
| $f(x)$ | $38{,}44$ | $39{,}69$ | $40{,}96$ |

Il est entre $63$ et $64$.
:::

:::methode Résoudre $f(x) = g(x)$
On calcule $f(x)$ et $g(x)$ dans deux colonnes voisines. Une ligne où les deux nombres sont égaux donne une solution. Sinon, on repère entre quelles lignes le plus grand change de colonne, et on y resserre le pas.
:::

:::exemple Les diviseurs de $60$
On tape $1$, $2$, $3$… dans la colonne A et ‹=60/A2› dans B2. Un quotient entier donne **deux** diviseurs : $60 \div 4 = 15$, donc $4$ et $15$ divisent $60$. (Un seul s'ils sont égaux : $36 = 6 \times 6$.) On s'arrête dès que le quotient est plus petit que le nombre de la colonne A.
:::`
      },
      {
        title: '9. Statistiques et diagrammes',
        content: r`Voici les buts de $20$ matchs. On choisit la plage ‹A1:B6›, puis un diagramme en barres. On indique que la colonne A sert d'étiquettes. Si une donnée change, le dessin change aussi.

` + GRAPHIQUE + r`

| On veut montrer… | Diagramme |
|---|---|
| des effectifs à comparer | en barres |
| les parts d'un total | circulaire |
| une évolution, une fonction | courbe |

:::exemple Une moyenne avec des coefficients
La note d'un contrôle (coefficient $4$) est en B2, celle d'un exposé (coefficient $1$) en C2. La moyenne est ‹=(4*B2+C2)/5›, car $4 + 1 = 5$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire une formule à partir d\'un problème',
        example: r`Le prix hors taxes d'un vélo, $250$ €, est dans A2, et le taux de TVA, $20\,\%$, dans B2. Quelle formule saisir en C2 pour obtenir le prix toutes taxes comprises (TTC) ? Et si le taux n'est tapé qu'une fois, dans E1 ?`,
        steps: [
          r`**Dire le calcul avec des mots.** On ajoute la TVA au prix hors taxes. La TVA est ce prix multiplié par le taux.`,
          r`**Remplacer chaque donnée par sa cellule.** On commence par ‹=›. On obtient ‹=A2+A2*B2›, ou plus court ‹=A2*(1+B2)›. Recopiée en C3, elle devient ‹=A3*(1+B3)› : chaque ligne a son propre taux.`,
          r`**Fixer ce qui ne doit pas bouger.** Pour un taux tapé seulement dans E1, on saisit ‹=A2*(1+$E$1)›.
En C3, on lira ‹=A3*(1+$E$1)›.`,
          r`**Contrôler sur une ligne.** $250 \times 1{,}2 = 300$ : C2 doit afficher $300$. Sinon, on corrige avant de recopier.`
        ]
      },
      {
        title: 'Méthode : Prévoir une recopie et corriger une formule',
        example: r`Un ticket de manège coûte $2{,}50$ € : ce prix est dans B1. Des nombres de tickets, $4$, $6$ et $10$, sont dans A3, A4 et A5. Un élève saisit ‹=A3*B1› dans B3 et recopie jusqu'en B5. Que lit-on ? Corriger la formule.`,
        steps: [
          r`**Compter le décalage.** De B3 à B4, on descend d'une ligne ; de B3 à B5, de deux lignes. **Tous** les numéros augmentent d'autant.`,
          r`**Écrire les formules recopiées.** B4 contient ‹=A4*B2› et B5 contient ‹=A5*B3›.`,
          r`**Calculer.** B3 affiche $4 \times 2{,}50 = 10$. B2 est vide : elle compte pour $0$, donc B4 affiche $0$. Enfin, B3 contient $10$, donc B5 affiche $10 \times 10 = 100$. Dix tickets à $100$ € : c'est absurde.`,
          r`**Corriger.** Le prix est dans B1 pour toutes les lignes : on saisit ‹=A3*$B$1›.`,
          r`**Contrôler.** On lit maintenant $10$, $15$ et $25$ : c'est bien $2{,}50$ € par ticket.`
        ]
      },
      {
        title: 'Méthode : Comparer deux offres (modèle de rédaction)',
        example: r`Une salle d'escalade propose deux tarifs. Tarif A : $11$ € la séance. Tarif B : une carte à $48$ €, puis $5$ € la séance. Les nombres de séances, de $1$ à $12$, sont dans A2:A13. À partir de combien de séances le tarif B est-il plus avantageux ?`,
        steps: [
          r`**Écrire une formule par tarif.** En B2, ‹=11*A2› ; en C2, ‹=48+5*A2›. On les recopie jusqu'à la ligne $13$.`,
          r`**Lire le tableau.** On cherche où le tarif B devient le moins cher.

| Séances | $7$ | $8$ | $9$ |
|---|---|---|---|
| Tarif A (€) | $77$ | $88$ | $99$ |
| Tarif B (€) | $83$ | $88$ | $93$ |`,
          r`**Justifier par un calcul.** Pour $n$ séances, le tarif B est moins cher quand $48 + 5n < 11n$, donc $48 < 6n$, donc $n > 8$.`,
          r`**Conclure par une phrase.** Pour $8$ séances, les prix sont égaux. Le tarif B est plus avantageux **à partir de $9$ séances**. En D2, ‹=SI(C2<B2;"B";"A")› affiche le bon choix.`
        ]
      },
      {
        title: 'Méthode : Calculer une moyenne et des fréquences avec un tableur',
        example: r`On a compté les buts de $20$ matchs. Quelles formules donnent la moyenne de buts par match, et la fréquence de chaque ligne ?

| | A | B | C | D |
|---|---|---|---|---|
| **1** | Buts | Matchs | Produit | Fréquence |
| **2** | $0$ | $3$ | | |
| **3** | $1$ | $5$ | | |
| **4** | $2$ | $6$ | | |
| **5** | $3$ | $4$ | | |
| **6** | $4$ | $2$ | | |
| **7** | Total | | | |`,
        steps: [
          r`**Calculer l'effectif total.** En B7, ‹=SOMME(B2:B6)› affiche $20$.`,
          r`**Calculer les produits.** En C2, ‹=A2*B2›, recopiée jusqu'en C6 : on lit $0$, $5$, $12$, $12$ et $8$. En C7, ‹=SOMME(C2:C6)› affiche $37$, le nombre total de buts.`,
          r`**Calculer la moyenne.** ‹=C7/B7› affiche $\dfrac{37}{20} = 1{,}85$ but par match.`,
          r`**Calculer les fréquences.** En D2, ‹=B2/$B$7› : le total est le même pour toutes les lignes, d'où les dollars. Après recopie, on lit $0{,}15$ ; $0{,}25$ ; $0{,}3$ ; $0{,}2$ et $0{,}1$.`,
          r`**Contrôler.** La moyenne est entre $0$ et $4$, et la somme des fréquences vaut $1$.`
        ]
      }
    ],
    traps: [
      r`Oublier le signe ‹=› : ‹SOMME(A1:A5)› reste un texte. On tape ‹=SOMME(A1:A5)›.`,
      r`Oublier l'étoile, ou taper la lettre x : on écrit ‹=3*A2›, et non ‹=3A2› ni ‹=3xA2›.`,
      r`Taper le résultat à la place de la formule : il ne changera plus, même si une donnée change.`,
      r`Oublier les parenthèses : la moyenne de A2 et B2 est ‹=(A2+B2)/2›, et non ‹=A2+B2/2›.`,
      r`Recopier sans fixer la cellule commune : ‹=A3*B1› devient ‹=A4*B2›. On écrit ‹=A3*$B$1›.`,
      r`Confondre ‹:› et ‹;› : ‹=SOMME(C2:C8)› ajoute sept cellules, ‹=SOMME(C2;C8)› en ajoute deux.`,
      r`Répondre avec le numéro de la ligne : si la ligne $9$ contient « $8$ séances », la réponse est $8$, et non $9$.`
    ],
    recap: [
      r`Une formule commence par ‹=›. On multiplie avec ‹*›, on divise avec ‹/›, on met au carré avec ‹^2›.`,
      r`On écrit des **références**, pas des valeurs : le résultat suit les changements.`,
      r`Recopier **vers le bas** augmente les numéros de ligne ; **vers la droite**, cela fait avancer les lettres.`,
      r`Une cellule qui doit rester **fixe** porte deux dollars : ‹$B$1›.`,
      r`‹C2:C8› : toutes les cellules de C2 à C8. ‹C2;C8› : ces deux cellules seulement.`,
      r`‹=SI(condition;si vrai;si faux)› choisit entre deux résultats.`,
      r`Pour chercher un nombre, on l'encadre dans un tableau de valeurs, puis on resserre le **pas**.`,
      r`Au brevet, on demande souvent une formule avant recopie, le nombre affiché par une cellule, ou une conclusion.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();

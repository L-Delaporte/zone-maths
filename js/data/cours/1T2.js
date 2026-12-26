/**
 * Cours 1T2 : Python, listes, compteurs et accumulateurs. Format : README, « Cours ». Contenu original.
 * Un exemple suivi : les ventes d'une boulangerie, V = [120, 95, 140, 110, 135] (total 600, moyenne 120).
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, L, fleche, point, T } = window.MathsGenerators.atelierFigures;
  /** Texte de programme dans une figure : police à largeur fixe, tiret du clavier conservé */
  const code = (x, y, s, c = C.encre, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700" fill="${c}">${s}</text>`;

  // Liste V et ses indices
  const V = [120, 95, 140, 110, 135];
  const LISTE = fig('La liste V est dessinée comme une rangée de cinq cases. Elles contiennent 120, 95, 140, 110 et 135. Sous les cases, les indices : 0, 1, 2, 3 et 4. La première case est V[0], la dernière V[-1].',
    V.map((v, i) => rect(54 * i, 0, 54, 36, { fond: C.bleu, f: 0.12 }) + T(54 * i + 27, 23, v, { t: 15 }) + T(54 * i + 27, 56, i, { c: C.bleu, g: 700 })).join('')
    + T(-8, 23, 'V', { a: 'end', g: 700 }) + T(-8, 56, 'indices', { a: 'end', c: C.bleu, t: 13 })
    + code(27, -10, 'V[0]', C.violet) + code(243, -10, 'V[-1]', C.violet));

  // Insérer puis retirer : les indices suivants se décalent
  const rangee = (y, l, marque = -1, couleur = C.bleu) => l.map((v, i) => rect(46 * i, y, 46, 32, { fond: i === marque ? couleur : C.bleu, f: i === marque ? 0.35 : 0.1 }) + T(46 * i + 23, y + 21, v, { t: 15 }) + T(46 * i + 23, y + 49, i, { c: C.bleu, t: 13 })).join('');
  const DECALAGE = fig('Trois listes l\'une sous l\'autre. En haut, 5, 8, 2 aux indices 0, 1, 2. Après L.insert(1, 9), la liste est 5, 9, 8, 2 : le 9 est à l\'indice 1. Après L.pop(0), la liste est 9, 8, 2 : le 5 a disparu.',
    rangee(0, [5, 8, 2]) + fleche([23, 58], [23, 82]) + code(40, 75, 'L.insert(1, 9)', C.vert, 'start')
    + rangee(90, [5, 9, 8, 2], 1, C.vert) + fleche([23, 148], [23, 172]) + code(40, 165, 'L.pop(0)', C.rouge, 'start')
    + rangee(180, [9, 8, 2]));

  // Valeurs successives de l'accumulateur
  const S = V.reduce((l, v) => l.concat(l[l.length - 1] + v), [0]);
  const CUMUL = fig('Valeurs successives de s. Au départ, 0. On ajoute 120 : 120. On ajoute 95 : 215. On ajoute 140 : 355. On ajoute 110 : 465. On ajoute 135 : 600.',
    S.map((v, i) => rect(55 * i, 0, 38, 32, { fond: i === 5 ? C.vert : C.bleu, f: i === 5 ? 0.35 : 0.12 }) + T(55 * i + 19, 21, v) + T(55 * i + 19, 50, i ? `tour ${i}` : 'départ', { t: 11, c: C.gris })
      + (i ? fleche([55 * i - 16, 16], [55 * i - 1, 16], { c: C.violet }) + T(55 * i - 8, -9, `+ ${V[i - 1]}`, { t: 13, c: C.violet }) : '')).join('')
    + T(-7, 21, 's', { a: 'end', g: 700 }));

  // random() < 0.3 : une partie de longueur 0,3 du segment [0 ; 1]
  const HASARD = fig('Segment gradué de 0 à 1. La partie de 0 à 0,3 est verte : succès. La partie de 0,3 à 1 est grise : échec. Quatre nombres tirés au hasard : 0,12 et 0,27 dans la partie verte ; 0,58 et 0,91 dans la partie grise.',
    rect(0, -9, 90, 18, { fond: C.vert, f: 0.4, c: C.vert, w: 1.4 }) + rect(90, -9, 210, 18, { fond: C.gris, f: 0.15, c: C.gris, w: 1.4 })
    + [0.12, 0.27, 0.58, 0.91].map((x) => point([300 * x, 0], x < 0.3 ? C.vert : C.rouge)).join('')
    + T(45, -20, 'succès', { c: C.vert }) + T(195, -20, 'échec', { c: C.gris }) + T(0, 28, '0') + T(90, 28, '0,3') + T(300, 28, '1'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T2'] || {};
  window.MATHS_COURSES['1T2'] = {
    title: '1T2 : Algorithmique Python : listes, compteurs et accumulateurs',
    domain: 'Algorithmique et Programmation',
    intro: r`Une boulangerie note chaque soir le nombre de baguettes vendues : $120$, $95$, $140$, $110$, $135$. Combien de jours a-t-elle vendu au moins $100$ baguettes ? Combien en vend-elle en moyenne ? Pour cinq jours, on compte à la main. Pour une année, on écrit un programme.

**La question du chapitre :** comment ranger des données dans une **liste**, puis la parcourir pour compter, additionner ou choisir ?`,
    prerequis: [
      { id: '2S4', pour: 'variables, test « si », boucles et fonctions en Python' },
      { id: '1T1', pour: 'sens de « et », « ou » et « non »' },
      { id: '2S3', pour: 'fréquence, probabilité et simulation' }
    ],
    objectives: [
      r`Suivre un programme avec un tableau d'exécution.`,
      r`Écrire une fonction ; donner ses entrées et sa sortie.`,
      r`Construire, lire et modifier une liste.`,
      r`Choisir entre ~for~ et ~while~.`,
      r`Programmer un compteur et un accumulateur.`,
      r`Sélectionner des données selon un ou deux critères.`,
      r`Simuler une épreuve de Bernoulli.`
    ],
    keyPoints: [
      {
        title: '1. Rappels : variables et fonctions',
        content: r`:::definition Affectation
~a = 5~ range la valeur $5$ dans la variable ~a~. En langage naturel, on écrit $a \leftarrow 5$.
:::

:::exemple
Si ~a~ vaut $5$, que fait ~a = a + 3~ ? Python calcule ~a + 3~ avec l'**ancienne** valeur, puis range le résultat, $8$, dans ~a~.
:::

:::definition Fonction
Une **fonction** reçoit des **entrées**, écrites entre parenthèses, et **renvoie** une **sortie**, écrite après ~return~.
:::

:::exemple Un prix avec 20 % de taxe
~~~python
def prix_ttc(ht):
    return ht * 1.2
~~~
Entrée : ~ht~, le prix hors taxe. Sortie : le prix taxe comprise. ~prix_ttc(50)~ renvoie ~60.0~.
:::

:::question Quelle différence entre return et print ?
~return~ donne un résultat que le programme peut réutiliser. ~print~ l'affiche seulement à l'écran.
:::`
      },
      {
        title: '2. Une liste et ses indices',
        content: r`:::definition
Une **liste** range des valeurs dans un ordre précis, entre crochets. L'**indice** d'une valeur est son rang, compté **à partir de $0$**.
:::

Les ventes de la boulangerie :

~V = [120, 95, 140, 110, 135]~

` + LISTE + r`


:::exemple Lire et modifier
• ~V[3]~ vaut $110$ : c'est la **quatrième** valeur.
• ~V[-1]~ vaut $135$ : c'est la dernière.
• ~len(V)~ vaut $5$ : c'est la **longueur**, le nombre de valeurs.
• ~V[1] = 98~ mettrait $98$ à la place de $95$.
:::

:::question Que donne V[5] ?
Une erreur. Avec $n$ valeurs, le dernier indice est $n - 1$.
:::`
      },
      {
        title: '3. Répéter : choisir sa boucle',
        content: r`| On veut… | On écrit |
|:---|:---|
| parcourir les **valeurs** de ~V~ | ~for x in V:~ |
| parcourir les **indices** de ~V~ | ~for i in range(len(V)):~ |
| répéter $n$ fois | ~for k in range(n):~ |
| répéter **tant que**… | ~while u <= 1000:~ |

On choisit ~for~ quand le nombre de tours est connu, ~while~ quand on attend qu'une condition devienne fausse.

Seules les lignes **décalées** sous ~for~ ou ~while~ sont répétées.

:::exemple La borne de range est exclue
• ~range(4)~ donne $0$, $1$, $2$, $3$ : la boucle fait $4$ tours.
• ~range(2, 6)~ donne $2$, $3$, $4$, $5$, sans le $6$.
:::`
      },
      {
        title: '4. Construire et modifier une liste',
        content: r`:::exemple Trois façons d'obtenir [0, 1, 4, 9]
• En **extension** : ~L = [0, 1, 4, 9]~, on écrit tout.
• Par **ajouts** : ~append~ ajoute une valeur **à la fin**.
~~~python
L = []
for k in range(4):
    L.append(k ** 2)
~~~
• En **compréhension** : ~L = [k ** 2 for k in range(4)]~ se lit « les $k^2$ pour $k$ de $0$ à $3$ ».
:::

Une compréhension peut aussi **choisir** des valeurs de ~V~ :

~[x for x in V if x >= 120]~

On obtient ~[120, 140, 135]~, les ventes d'au moins $120$ baguettes.

Pour agir ailleurs qu'à la fin, on donne un indice :

` + DECALAGE + r`

~insert(1, 9)~ place $9$ à l'indice $1$. ~pop(0)~ retire la valeur d'indice $0$. Les valeurs suivantes **changent d'indice**, comme le $8$.`
      },
      {
        title: '5. Compter et additionner',
        content: r`:::definition Compteur et accumulateur
Un **compteur** augmente de $1$ à chaque valeur qui convient. Un **accumulateur** réunit des valeurs dans une somme ou un produit.
:::

:::exemple Combien de jours à 100 baguettes ou plus ?
~~~python
c = 0
for x in V:
    if x >= 100:
        c = c + 1
print(c)
~~~
Son **tableau d'exécution** a une ligne par tour :

| Tour | ~x~ | ~x >= 100~ | ~c~ |
|:-:|:-:|:-:|:-:|
| départ | | | 0 |
| 1 | 120 | vrai | 1 |
| 2 | 95 | faux | 1 |
| 3 | 140 | vrai | 2 |
| 4 | 110 | vrai | 3 |
| 5 | 135 | vrai | 4 |

Le programme affiche $4$.
:::

Pour le total, on part de ~s = 0~. À chaque tour : ~s = s + x~.

` + CUMUL + r`

:::exemple Une fonction en utilise une autre
~~~python
def somme(L):
    s = 0
    for x in L:
        s = s + x
    return s

def moyenne(L):
    return somme(L) / len(L)
~~~
~moyenne(V)~ renvoie ~120.0~, car $600 \div 5 = 120$.
:::

:::question Pour un produit, pourquoi partir de 1 et non de 0 ?
Un produit qui part de $0$ reste égal à $0$.
:::

**Plus grande valeur :** ~m~ part de ~V[0]~. À chaque tour, si ~x > m~, alors ~m = x~.`
      },
      {
        title: '6. Sélectionner selon deux critères',
        content: r`:::definition Relier deux conditions
• ~P and Q~ : les deux sont vraies.
• ~P or Q~ : au moins une des deux est vraie.
• ~not P~ : ~P~ est fausse.

~==~ teste une égalité ; ~=~ range une valeur.
:::

:::exemple Remplir une case d'un tableau croisé
Un fichier de données a une colonne « âge » (liste ~A~) et une colonne « avis » (liste ~R~). Même indice, même client.
~~~python
A = [22, 35, 19, 41, 28, 52]
R = ['oui', 'non', 'oui',
     'oui', 'non', 'non']
c = 0
for i in range(len(A)):
    if A[i] < 30 and R[i] == 'oui':
        c = c + 1
~~~
À la fin, ~c~ vaut $2$, la case en gras : les indices $0$ et $2$ conviennent.

| | oui | non |
|:---|:---:|:---:|
| moins de 30 ans | **2** | 1 |
| 30 ans ou plus | 1 | 2 |
:::

:::question Que garde le test x > 100 or x < 130 ?
Tous les nombres : chacun vérifie au moins une des deux conditions. Pour « entre $100$ et $130$ », il faut ~and~.
:::`
      },
      {
        title: '7. Simuler le hasard',
        content: r`:::definition Deux générateurs aléatoires
~from random import random, randint~ les rend disponibles.
• ~random()~ donne un nombre au hasard entre $0$ et $1$ ($1$ exclu).
• ~randint(1, 6)~ donne un entier de $1$ à $6$, bornes **comprises**.
:::

:::propriete Simuler une épreuve de Bernoulli
Elle a deux issues : succès, de probabilité $p$, ou échec. Le test ~random() < p~ est vrai avec la probabilité $p$ : il simule le succès.
:::

` + HASARD + r`

Avec $p = 0{,}3$ et beaucoup de tirages, environ $30\,\%$ des nombres tombent dans la partie verte.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Suivre l\'exécution d\'une boucle',
        example: r`Quelle est la valeur finale de ~p~ ?
~~~python
p = 1
for k in range(1, 5):
    p = p * k
~~~`,
        steps: [
          r`**Préparer le tableau.** ~range(1, 5)~ donne $k = 1$, $2$, $3$, $4$.`,
          r`**Écrire une ligne par tour.** On part toujours de la ligne du dessus.

| ~k~ | ~p~ |
|:-:|:-:|
| départ | 1 |
| 1 | $1 \times 1 = 1$ |
| 2 | $1 \times 2 = 2$ |
| 3 | $2 \times 3 = 6$ |
| 4 | $6 \times 4 = 24$ |`,
          r`**Conclure.** ~p~ vaut $24$ : c'est le produit des entiers de $1$ à $4$.`
        ]
      },
      {
        title: 'Méthode : Compter les éléments qui vérifient une condition',
        example: r`Écrire une fonction qui renvoie le nombre de notes au moins égales à $10$ dans une liste.`,
        steps: [
          r`**Choisir l'entrée et la sortie.** Entrée : la liste ~L~. Sortie : le compteur ~c~.`,
          r`**Écrire le compteur.**
~~~python
def nb_admis(L):
    c = 0
    for x in L:
        if x >= 10:
            c = c + 1
    return c
~~~`,
          r`**Tester sur un petit exemple.** ~nb_admis([8, 12, 15, 9, 10])~ renvoie $3$ : $12$, $15$ et $10$ conviennent.`
        ]
      },
      {
        title: 'Méthode : Chercher un seuil avec une boucle while',
        example: r`Une culture de $50$ bactéries double chaque heure. Au bout de combien d'heures dépasse-t-elle $1\,000$ bactéries ?`,
        steps: [
          r`**Traduire la question.** On continue **tant que** l'objectif n'est pas atteint : ~while u <= 1000:~.`,
          r`**Écrire la boucle.** À chaque tour, on change la quantité **et** on compte l'heure.
~~~python
u = 50
n = 0
while u <= 1000:
    u = 2 * u
    n = n + 1
print(n)
~~~`,
          r`**Conclure et contrôler.** Le programme affiche $5$ : $50 \times 2^4 = 800$ ne suffit pas, $50 \times 2^5 = 1\,600$ suffit.`
        ]
      },
      {
        title: 'Méthode : Estimer une probabilité par simulation',
        example: r`Simuler $1\,000$ tirs, chacun réussi avec la probabilité $0{,}7$, et donner la fréquence des réussites.`,
        steps: [
          r`**Simuler un tir.** ~random() < 0.7~ est vrai si le tir est réussi.`,
          r`**Répéter et compter.**
~~~python
from random import random
c = 0
for k in range(1000):
    if random() < 0.7:
        c = c + 1
print(c / 1000)
~~~`,
          r`**Interpréter.** La fréquence affichée change à chaque exécution. Avec beaucoup de tirs, elle est en général proche de $0{,}7$.`
        ]
      }
    ],
    traps: [
      r`~range(5)~ s'arrête à $4$ : pour aller de $1$ à $5$, on écrit ~range(1, 6)~.`,
      r`~s = 0~ s'écrit **avant** la boucle : dedans, ~s~ reviendrait à $0$ à chaque tour.`,
      r`Un ~return~ placé dans la boucle arrête la fonction au premier tour : on l'aligne avec ~for~.`
    ],
    recap: [
      r`Indices : de $0$ à ~len(L) - 1~. ~L[0]~ est la première valeur, ~L[-1]~ la dernière.`,
      r`~L.append(x)~ ajoute à la fin, ~L.insert(i, x)~ à l'indice $i$. ~L.pop(i)~ retire la valeur d'indice $i$.`,
      r`~for~ : nombre de tours connu. ~while~ : on attend qu'une condition devienne fausse.`,
      r`**Compteur** : départ $0$, puis ~c = c + 1~ si la condition est vraie.`,
      r`**Accumulateur** : départ $0$ et ~s = s + x~ ; pour un produit, départ $1$ et ~p = p * x~.`,
      r`Moyenne : ~s / len(L)~. Fréquence sur $n$ essais : ~c / n~.`,
      r`~random() < p~ simule un succès de probabilité $p$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();

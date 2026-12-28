/**
 * Cours 2S4 : algorithmique et programmation en Python. Format : README, « Cours ». Contenu original.
 * Un exemple suivi : la feuille de papier pliée, dont l'épaisseur double à chaque pli.
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, polygone, ligne, fleche, cercle, point, T } = window.MathsGenerators.atelierFigures;
  /** Texte de programme dans une figure : police à largeur fixe */
  const code = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700" fill="${C.encre}">${s.replace(/</g, '&lt;')}</text>`;
  const boite = (x, y, w, l, c = C.bleu) => rect(x - w / 2, y, w, 14 + 20 * l.length, { fond: c, f: 0.12, c, w: 1.5 }) + l.map((s, i) => code(x, y + 22 + 20 * i, s)).join('');
  const losange = (x, y, a, b, s) => polygone([[x - a, y], [x, y - b], [x + a, y], [x, y + b]], { fond: C.orange, f: 0.12, c: C.orange, w: 1.5 }) + code(x, y + 5, s);

  const SI = fig('Organigramme. Départ : achat = 32. Test : achat < 40. Si le test est vrai, on exécute frais = 5. S\'il est faux, on exécute frais = 0. Les deux chemins se rejoignent sur print(frais).',
    boite(150, 0, 120, ['achat = 32']) + fleche([150, 34], [150, 60]) + losange(150, 96, 78, 34, 'achat < 40')
    + ligne([[72, 96], [50, 96]]) + fleche([50, 96], [50, 150]) + ligne([[228, 96], [250, 96]]) + fleche([250, 96], [250, 150])
    + T(36, 90, 'vrai', { c: C.vert }) + T(266, 90, 'faux', { c: C.rouge })
    + boite(50, 152, 100, ['frais = 5']) + boite(250, 152, 100, ['frais = 0'])
    + ligne([[50, 186], [50, 226], [84, 226]]) + ligne([[250, 186], [250, 226], [216, 226]]) + fleche([50, 226], [82, 226]) + fleche([250, 226], [218, 226]) + boite(150, 209, 130, ['print(frais)']));

  const BORNES = fig('Demi-droite graduée de 0 à 9. Les entiers 3, 4, 5, 6 et 7 sont marqués d\'un point plein. Le nombre 8 est marqué d\'un cercle vide : il est exclu.',
    fleche([0, 0], [305, 0]) + [...Array(10).keys()].map((k) => ligne([[12 + 30 * k, -5], [12 + 30 * k, 5]], { w: 1.4 }) + T(12 + 30 * k, 25, k, { c: k > 2 && k < 8 ? C.bleu : C.gris })).join('')
    + [3, 4, 5, 6, 7].map((k) => point([12 + 30 * k, 0], C.bleu)).join('') + cercle(252, 0, 6, { fond: C.fond, f: 1, c: C.rouge, w: 2 })
    + T(102, -18, 'début', { c: C.bleu }) + T(252, -18, 'exclu', { c: C.rouge }));

  const TANT = fig('Organigramme. Départ : e = 0.1 et n = 0. Test : e <= 330000. Si le test est vrai, on exécute e = 2 * e puis n = n + 1, et on revient au test. S\'il est faux, on sort de la boucle et on exécute print(n).',
    boite(120, 0, 100, ['e = 0.1', 'n = 0']) + fleche([120, 54], [120, 88]) + losange(120, 126, 82, 36, 'e <= 330000')
    + fleche([120, 162], [120, 194]) + boite(120, 196, 110, ['e = 2 * e', 'n = n + 1'])
    + ligne([[65, 223], [14, 223], [14, 71]], { c: C.vert }) + fleche([14, 71], [118, 71], { c: C.vert })
    + ligne([[202, 126], [272, 126]]) + fleche([272, 126], [272, 196]) + boite(272, 198, 90, ['print(n)'])
    + T(144, 182, 'vrai', { c: C.vert }) + T(234, 117, 'faux', { c: C.rouge }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2S4'] || {};
  window.MATHS_COURSES['2S4'] = {
    title: '2S4 : Algorithmique et programmation : variables, instructions conditionnelles, boucles et fonctions',
    domain: 'Algorithmique et Programmation',
    intro: r`Une feuille de papier a une épaisseur de $0{,}1$ mm. On la plie en deux : l'épaisseur double. On imagine qu'on peut recommencer autant qu'on veut. Au bout de combien de plis dépasse-t-on la hauteur de la tour Eiffel, $330$ m ?

**La question du chapitre :** comment donner à un ordinateur des instructions qui calculent, choisissent et répètent à notre place ?`,
    prerequis: [
      { id: 'Algo', pour: 'variables, boucles et tests avec Scratch' },
      { id: '2N1', pour: 'multiples, diviseurs, division euclidienne' }
    ],
    objectives: [
      r`Reconnaître le type d'une variable : ~int~, ~float~, ~str~, ~bool~.`,
      r`Calculer avec ~/~, ~//~, ~%~ et ~**~.`,
      r`Suivre un programme à la main avec un tableau d'exécution.`,
      r`Écrire une instruction conditionnelle ~if … elif … else~.`,
      r`Choisir et programmer une boucle ~for~ ou ~while~.`,
      r`Écrire une fonction, puis l'appeler.`,
      r`Passer du langage naturel à Python, et inversement.`
    ],
    keyPoints: [
      {
        title: '1. Ranger une valeur dans une variable',
        content: r`:::definition Variable, affectation
Une **variable** est un nom qui désigne une valeur gardée en mémoire. L'**affectation** ~x = 5~ range $5$ dans ~x~. On lit : « ~x~ prend la valeur $5$ ».
:::

Python calcule ce qui est à **droite** du signe ~=~, puis le range dans la variable écrite à **gauche**. L'ancienne valeur est effacée.

:::exemple
~~~python
score = 10
score = score + 4
~~~
À la deuxième ligne, Python calcule $10 + 4$, puis range $14$ dans ~score~.
:::

| Type | Contenu |
|:---|:---|
| ~int~ | nombre entier : ~-3~ |
| ~float~ | nombre à virgule, avec un **point** : ~2.5~ |
| ~str~ | texte (chaîne de caractères) : ~"Oslo"~ |
| ~bool~ | vrai ou faux (booléen) : ~True~ |

:::question Que vaut ~"2" + "3"~ ?
~"23"~ : ~+~ met deux textes bout à bout. ~int("2")~ transforme le texte en entier : ~int("2") + int("3")~ vaut $5$. À l'inverse, ~str(12)~ donne ~"12"~.
:::`
      },
      {
        title: '2. Calculer en Python',
        content: r`| Opérateur | Sens | Exemple |
|:---|:---|:---|
| ~+~ ~-~ ~*~ | somme, différence, produit | ~6 * 4~ vaut ~24~ |
| ~/~ | quotient décimal, de type ~float~ | ~23 / 4~ vaut ~5.75~ |
| ~//~ | quotient entier | ~23 // 4~ vaut ~5~ |
| ~%~ | reste de la division euclidienne | ~23 % 4~ vaut ~3~, car $23 = 4 \times 5 + 3$ |
| ~**~ | puissance | ~3 ** 4~ vaut ~81~ |

:::propriete Priorités
D'abord les parenthèses, puis ~**~, puis ~*~, ~/~, ~//~ et ~%~, enfin ~+~ et ~-~. À priorité égale, on calcule de gauche à droite.
:::

:::exemple
~20 - 3 * 2 ** 2~ vaut $20 - 3 \times 4 = 8$.
La moyenne s'écrit ~(a + b) / 2~. Sans parenthèses, seul ~b~ serait divisé.
:::

:::methode À quoi sert le reste ?
• ~n % 2 == 0~ : ~n~ est **pair**. ~n % 7 == 0~ : ~n~ est un multiple de $7$.
• ~583 % 10~ vaut $3$, le chiffre des unités. ~583 // 10~ vaut $58$ : ce chiffre est supprimé.
:::

:::question Quel est le type de 6 / 3 ?
~float~ : Python affiche ~2.0~. Avec ~/~, le résultat est toujours un ~float~.
:::`
      },
      {
        title: '3. Suivre un programme pas à pas',
        content: r`:::idee
Python exécute les lignes **de haut en bas**. Pour suivre, on écrit la valeur des variables après chaque ligne : c'est un **tableau d'exécution**.
:::

:::exemple Échanger deux valeurs
La variable ~c~ garde l'ancienne valeur de ~a~.

| Ligne | ~a~ | ~b~ | ~c~ |
|:---|:-:|:-:|:-:|
| ~a = 12~ | 12 | | |
| ~b = 7~ | 12 | 7 | |
| ~c = a~ | 12 | 7 | 12 |
| ~a = b~ | 7 | 7 | 12 |
| ~b = c~ | 7 | 12 | 12 |

Python permet aussi d'écrire ~a, b = b, a~.
:::

:::question Que vaut y à la fin ?
~~~python
x = 6
y = 2 * x
x = 10
~~~
~y~ vaut $12$. Quand la deuxième ligne est exécutée, ~x~ vaut encore $6$. Changer ~x~ ensuite ne recalcule pas ~y~.
:::`
      },
      {
        title: '4. Choisir avec if',
        content: r`Un site ajoute $5$ € de frais si l'achat est inférieur à $40$ €. Sinon, la livraison est gratuite.

` + SI + r`

Un seul chemin est suivi : ici, le test est vrai et le programme affiche $5$.

~~~python
achat = 32
if achat < 40:
    frais = 5
else:
    frais = 0
print(frais)
~~~

:::attention Deux-points et décalage
La ligne du test finit par ~:~. Les instructions qui en dépendent sont décalées de quatre espaces : c'est l'**indentation**.
:::

Avec trois cas, on ajoute ~elif~ (« sinon si ») entre ~if~ et ~else~. Python s'arrête au premier test vrai (méthode du parking).

| On écrit | Sens |
|:---|:---|
| ~==~ ~!=~ | égal, différent |
| ~<=~ ~>=~ | inférieur ou égal, supérieur ou égal |
| ~A and B~ | les deux conditions sont vraies |
| ~A or B~ | l'une au moins est vraie |
| ~not A~ | ~A~ est fausse |

:::question Pourquoi Python refuse-t-il ~if x = 3:~ ?
~x = 3~ **range** $3$ dans ~x~. Pour **comparer**, on écrit deux signes : ~x == 3~. Une comparaison vaut ~True~ ou ~False~.
:::`
      },
      {
        title: '5. Répéter avec for',
        content: r`:::definition Boucle bornée
On utilise ~for~ quand on connaît **à l'avance** le nombre de répétitions, ou **tours**.
:::

~range(3, 8)~ commence à $3$. Le nombre $8$ est **exclu**.

` + BORNES + r`

La variable prend les valeurs $3$, $4$, $5$, $6$ et $7$.

| On écrit | Valeurs |
|:---|:---|
| ~range(n)~ | de $0$ à $n - 1$ : $n$ tours |
| ~range(a, b)~ | de $a$ à $b - 1$ |
| ~range(a, b, p)~ | de ~p~ en ~p~, sans atteindre $b$ |

:::exemple Additionner les entiers de 1 à 100
~~~python
s = 0
for i in range(1, 101):
    s = s + i
print(s)
~~~
~s~ reçoit un nombre de plus à chaque tour. Le programme affiche $5\,050$. Une somme part de $0$. Un **produit** part de $1$ : avec $0$, il resterait nul.
:::

Pour **compter**, on place ~c = c + 1~ dans un ~if~, dans la boucle. Avec ~for c in "oui":~, ~c~ vaut ~"o"~, puis ~"u"~, puis ~"i"~.

:::question range(5) va-t-il jusqu'à 5 ?
Non. Il donne bien $5$ valeurs, mais en partant de $0$ : $0$, $1$, $2$, $3$, $4$.
:::`
      },
      {
        title: '6. Répéter avec while',
        content: r`:::definition Boucle non bornée
On utilise ~while~ (« tant que ») quand on ne connaît **pas à l'avance** le nombre de tours.
:::

Pour la feuille pliée, l'épaisseur ~e~ est en millimètres : $330$ m $= 330\,000$ mm.

` + TANT + r`

La condition est testée **avant** chaque tour. Dès qu'elle est fausse, on sort de la boucle.

~~~python
e = 0.1
n = 0
while e <= 330000:
    e = 2 * e
    n = n + 1
print(n)
~~~

:::exemple Le résultat
Le programme affiche $22$. L'épaisseur est d'environ $210$ m après $21$ plis, et $419$ m après $22$.
:::

:::attention Boucle infinie
Sans ~e = 2 * e~, la condition resterait vraie : le programme ne s'arrêterait jamais.
:::

:::question On veut s'arrêter dès que e dépasse 100. Qu'écrit-on ?
~while e <= 100:~. Après ~while~, on écrit la condition pour **continuer**.
:::`
      },
      {
        title: '7. Écrire et appeler une fonction',
        content: r`:::definition Fonction
Une **fonction** est un petit programme qui a un nom. Elle reçoit des **paramètres** (ou arguments) et **renvoie** un résultat avec ~return~.
:::

:::exemple Location d'un vélo : 4 € de base, puis p euros par heure
~~~python
def prix(h, p):
    return 4 + p * h
print(prix(3, 2))
~~~
Dans l'**appel** ~prix(3, 2)~, ~h~ vaut $3$ et ~p~ vaut $2$. Il renvoie $4 + 2 \times 3 = 10$.
:::

• Dans ~f(g(2))~, Python calcule d'abord ~g(2)~, puis donne le résultat à ~f~.
• ~return~ **donne** un résultat, qu'on peut réutiliser : ~prix(3, 2) + 1~ vaut $11$. ~print~ l'affiche seulement à l'écran.
• Une fonction peut renvoyer un test : ~return n % 2 == 0~ renvoie ~True~ ou ~False~.
• ~return q, r~ renvoie deux valeurs à la fois.

:::question Que renvoie compte(10) ?
~~~python
def compte(n):
    c = 0
    for k in range(n):
        c = c + 1
        return c
~~~
$1$, et non $10$. ~return~ **arrête** la fonction : placé dans la boucle, il l'interrompt dès le premier tour. Il faut l'aligner avec ~for~.
:::

:::exemple Une fonction qui tire au hasard
~~~python
from random import randint
def de():
    return randint(1, 6)
~~~
~randint(1, 6)~ donne un entier de $1$ à $6$, **bornes comprises**. Chaque appel ~de()~ simule un lancer. Répété dans une boucle, il donne une série de résultats (chapitre 2S3).
:::`
      },
      {
        title: '8. Du langage naturel à Python',
        content: r`En langage naturel, l'affectation se note avec une flèche : $s \leftarrow 0$.

| Langage naturel | Python |
|:---|:---|
| $s \leftarrow s + 2$ | ~s = s + 2~ |
| Pour $i$ allant de $1$ à $10$ | ~for i in range(1, 11):~ |
| Tant que $s < 50$ | ~while s < 50:~ |
| Si $n$ est pair, alors | ~if n % 2 == 0:~ |
| Sinon | ~else:~ |
| Afficher $s$ | ~print(s)~ |

Les instructions répétées, ou soumises à un test, sont décalées dans les deux langages.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Faire tourner un programme à la main',
        example: r`Qu'affiche ce programme ?
~~~python
x = 5
y = 2
for k in range(3):
    y = y + x
    x = x - 1
print(y)
~~~`,
        steps: [
          r`**Compter les tours.** ~range(3)~ donne $k = 0$, $1$, $2$ : trois tours.`,
          r`**Remplir un tableau, une ligne par tour.** On calcule ~y~ avant ~x~, dans l'ordre du programme.

| ~k~ | ~y~ | ~x~ |
|:-:|:-:|:-:|
| départ | 2 | 5 |
| 0 | $2 + 5 = 7$ | 4 |
| 1 | $7 + 4 = 11$ | 3 |
| 2 | $11 + 3 = 14$ | 2 |`,
          r`**Conclure.** ~print(y)~ n'est pas décalé : il est exécuté une seule fois, après la boucle. Le programme affiche $14$.`
        ]
      },
      {
        title: 'Méthode : Choisir entre boucle for et boucle while',
        example: r`Un réservoir contient $90$ L. On en retire $12$ L par jour. Au bout de combien de jours reste-t-il moins de $20$ L ?`,
        steps: [
          r`**Se demander si le nombre de tours est connu.** Non, on le cherche : on choisit ~while~. Pour « pendant $5$ jours », on choisirait ~for~.`,
          r`**Écrire la condition pour continuer.** On s'arrête quand ~v < 20~, donc on continue tant que ~v >= 20~.`,
          r`**Écrire le programme.** ~~~python
v = 90
j = 0
while v >= 20:
    v = v - 12
    j = j + 1
print(j)
~~~`,
          r`**Contrôler.** Il affiche $6$ : après $5$ jours il reste $30$ L, après $6$ jours $18$ L.`
        ]
      },
      {
        title: 'Méthode : Écrire une fonction avec une instruction conditionnelle',
        example: r`Un parking est gratuit jusqu'à $1$ h incluse. Il coûte $3$ € jusqu'à $4$ h incluses, et $8$ € au-delà. Écrire une fonction qui renvoie le prix pour une durée ~h~.`,
        steps: [
          r`**Repérer les cas.** Il y en a trois : ~if~, ~elif~, ~else~. « Incluse » se traduit par ~<=~.`,
          r`**Écrire les tests dans l'ordre.** Au deuxième test, on sait déjà que ~h~ dépasse $1$.
~~~python
def prix(h):
    if h <= 1:
        return 0
    elif h <= 4:
        return 3
    else:
        return 8
~~~`,
          r`**Essayer les valeurs limites.** ~prix(1)~ renvoie $0$, ~prix(4)~ renvoie $3$ et ~prix(5)~ renvoie $8$.`
        ]
      },
      {
        title: 'Méthode : Utiliser le quotient et le reste',
        example: r`Une série dure $500$ minutes en tout. Écrire un programme qui donne cette durée en heures et en minutes.`,
        steps: [
          r`**Chercher le quotient.** Une heure vaut $60$ min : ~500 // 60~ donne $8$ heures entières.`,
          r`**Chercher le reste.** ~500 % 60~ donne $20$ minutes.`,
          r`**Écrire le programme.**
~~~python
t = 500
h = t // 60
m = t % 60
print(h, m)
~~~`,
          r`**Contrôler.** $8 \times 60 + 20 = 500$.`
        ]
      },
      {
        title: 'Méthode : Chercher un maximum par balayage',
        example: r`Trouver la plus grande valeur de $f(x) = 6x - x^2$ pour $x$ entier de $0$ à $5$.`,
        steps: [
          r`**Partir de la première valeur.** ~m~ garde la plus grande valeur rencontrée : au départ, ~m = f(0)~.`,
          r`**Comparer.** Si ~f(x)~ est plus grand que ~m~, il le remplace.
~~~python
def f(x):
    return 6 * x - x ** 2
m = f(0)
for x in range(1, 6):
    if f(x) > m:
        m = f(x)
print(m)
~~~`,
          r`**Suivre le programme.** Les valeurs de ~f~ sont $0$, $5$, $8$, $9$, $8$, $5$. ~m~ vaut $0$, puis $5$, $8$, $9$ : le programme affiche $9$. Pour un minimum, on écrit ~<~. Une autre variable peut garder le ~x~ trouvé.`
        ]
      }
    ],
    traps: [
      r`Croire que ~range(1, 10)~ va jusqu'à $10$ : la borne de droite est exclue. Pour aller jusqu'à $n$ : ~range(1, n + 1)~.`,
      r`Placer ~return~ ou ~print~ dans la boucle au lieu de l'aligner avec ~for~ : une instruction décalée fait partie de la boucle.`,
      r`Écrire ~2x~, ~x^2~ ou ~2,5~ comme sur une feuille. En Python : ~2 * x~, ~x ** 2~ et ~2.5~.`
    ],
    recap: [
      r`~x = 5~ range $5$ dans ~x~ ; ~x == 5~ teste une égalité.`,
      r`~//~ : quotient entier ; ~%~ : reste ; ~**~ : puissance.`,
      r`~range(n)~ va de $0$ à $n - 1$ ; ~range(a, b)~ va de $a$ à $b - 1$.`,
      r`Nombre de tours connu : ~for~. Sinon : ~while~, avec la condition pour continuer.`,
      r`Une somme part de $0$, un produit part de $1$.`,
      r`~return~ renvoie un résultat et arrête la fonction ; ~print~ affiche.`
    ],
    flashcards: avant.flashcards
  };
})();

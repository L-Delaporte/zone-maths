/**
 * Banque d'exercices de devoirs — CRPE, concours de professeur des écoles (questions ouvertes, corrigés rédigés).
 * Cinq exercices par chapitre, dans l'esprit de la partie mathématiques de l'écrit bac+3.
 * Schéma : voir scripts/tests/test_ds_banks.js
 */
window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};
Object.assign(window.MATHS_DS_BANK, {
  "crpe-01": [
    {
      id: "crpe-01-ds-01",
      title: "Commander et répartir des cahiers",
      difficulty: 1,
      points: 4,
      statement: `Une commune équipe les $53$ classes de ses écoles. Elle a besoin de $1\\,372$ cahiers.

1. Dans le nombre $1\\,372$ :
   a) quel est le chiffre des dizaines ?
   b) quel est le nombre de dizaines ?
2. Le fournisseur ne vend les cahiers que par paquets de $10$. Combien de paquets faut-il commander au minimum ? Combien de cahiers seront alors en trop ?
3. On répartit $1\\,372$ cahiers entre les $53$ classes, de façon équitable, en donnant à chaque classe le plus de cahiers possible.
   a) Écrire la division euclidienne qui correspond à ce partage.
   b) Combien de cahiers chaque classe reçoit-elle ? Combien en reste-t-il ?
   c) Combien de cahiers faudrait-il ajouter pour que chaque classe en reçoive un de plus ?
4. Un élève de CM2 écrit : $1\\,372 = 53 \\times 24 + 100$. Cette égalité est-elle vraie ? Est-ce la division euclidienne de $1\\,372$ par $53$ ? Justifier.`,
      solution: `**1. a)** Le chiffre des dizaines est $7$.

**b)** On compte toutes les dizaines contenues dans le nombre : $1\\,372 = 137 \\times 10 + 2$. Il y a $137$ dizaines.

**2.** Avec $137$ paquets, on obtient $1\\,370$ cahiers : il en manque $2$. Il faut donc un paquet de plus, soit $138$ paquets.
Ils contiennent $1\\,380$ cahiers, et $1\\,380 - 1\\,372 = 8$.
La commune doit commander $138$ paquets ; $8$ cahiers seront en trop.

**3. a)** $53 \\times 25 = 1\\,325$ et $53 \\times 26 = 1\\,378$, qui est trop grand. Il reste $1\\,372 - 1\\,325 = 47$, donc
$$1\\,372 = 53 \\times 25 + 47, \\quad \\text{avec } 0 \\leq 47 < 53.$$

**b)** Chaque classe reçoit $25$ cahiers et il en reste $47$.

**c)** Il faut un cahier de plus par classe, soit $53$ cahiers. On en a déjà $47$ : il faut en ajouter $53 - 47 = 6$.

**4.** $53 \\times 24 + 100 = 1\\,272 + 100 = 1\\,372$ : l'égalité est vraie. Mais le nombre ajouté, $100$, est plus grand que le diviseur $53$. Ce n'est donc pas la division euclidienne de $1\\,372$ par $53$ : le partage n'est pas terminé, on peut encore donner un cahier à chaque classe.

**Erreur fréquente.** Confondre le chiffre des dizaines ($7$) et le nombre de dizaines ($137$).`
    },
    {
      id: "crpe-01-ds-02",
      title: "Vrai ou faux : divisibilité et nombres premiers",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Le nombre $2\\,754$ est divisible par $9$ et par $6$. »
2. « Si un nombre entier est divisible par $4$ et par $6$, alors il est divisible par $24$. »
3. « $221$ est un nombre premier. »
4. « La somme de trois entiers consécutifs est toujours un multiple de $3$. »
5. « Si la somme des chiffres d'un nombre entier est un multiple de $6$, alors ce nombre est un multiple de $6$. »`,
      solution: `**1. Vrai.** La somme des chiffres est $2 + 7 + 5 + 4 = 18$, multiple de $9$ : $2\\,754$ est divisible par $9$, donc aussi par $3$. De plus, il se termine par $4$ : il est divisible par $2$. Comme $2$ et $3$ sont premiers entre eux, $2\\,754$ est divisible par $2 \\times 3 = 6$. En effet, $2\\,754 = 6 \\times 459 = 9 \\times 306$.

**2. Faux.** Un contre-exemple suffit : $12$ est divisible par $4$ et par $6$, mais $12$ n'est pas divisible par $24$.

**3. Faux.** $221$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$. Mais $221 = 13 \\times 17$ : il a d'autres diviseurs que $1$ et lui-même.

**4. Vrai.** Notons $n$ le plus petit des trois entiers. Les deux suivants sont $n + 1$ et $n + 2$. Leur somme est
$$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).$$
Comme $n + 1$ est un entier, cette somme est un multiple de $3$, quel que soit $n$.

**5. Faux.** La somme des chiffres de $15$ est $1 + 5 = 6$, multiple de $6$. Pourtant $15$ est impair : ce n'est pas un multiple de $6$.

**Erreur fréquente.** Vérifier l'affirmation 4 sur deux ou trois exemples et conclure « vrai ». Des exemples ne prouvent pas une propriété générale ; un seul contre-exemple suffit en revanche à la réfuter.`
    },
    {
      id: "crpe-01-ds-03",
      title: "Les lots de la kermesse",
      difficulty: 3,
      points: 6,
      statement: `Pour la kermesse de l'école, l'équipe enseignante dispose de $252$ billes et de $180$ images. Elle veut préparer des lots tous identiques, en utilisant toutes les billes et toutes les images.

1. Décomposer $252$ et $180$ en produits de facteurs premiers.
2. Peut-on préparer $15$ lots ? Justifier.
3. On cherche tous les nombres de lots possibles.
   a) Expliquer pourquoi le nombre de lots est un diviseur commun à $252$ et à $180$.
   b) Quel est le plus grand nombre de lots possible ? Donner la composition de chaque lot.
4. L'équipe veut finalement au moins $10$ lots. Donner toutes les possibilités, avec la composition d'un lot dans chaque cas.
5. Pendant la kermesse, un spectacle de marionnettes commence toutes les $24$ minutes et une balade à poney part toutes les $18$ minutes. Le premier spectacle et la première balade ont lieu à $14$ h.
   a) À quelle heure un spectacle et une balade commenceront-ils de nouveau en même temps ?
   b) Combien de fois, de $14$ h à $18$ h, un spectacle et une balade commencent-ils au même moment ?`,
      solution: `**1.** $252 = 2 \\times 126 = 2 \\times 2 \\times 63 = 2^2 \\times 3^2 \\times 7$.
$180 = 18 \\times 10 = 2^2 \\times 3^2 \\times 5$.

**2.** $252 = 15 \\times 16 + 12$ : le reste n'est pas nul, donc on ne peut pas répartir les $252$ billes en $15$ lots identiques. La réponse est non.

**3. a)** Notons $n$ le nombre de lots. Si chaque lot contient $b$ billes et $i$ images, alors $n \\times b = 252$ et $n \\times i = 180$. Le nombre $n$ divise donc $252$ et $180$.

**b)** On cherche le plus grand diviseur commun. On garde les facteurs premiers communs aux deux décompositions, avec le plus petit exposant : $2^2 \\times 3^2 = 36$.
$252 \\div 36 = 7$ et $180 \\div 36 = 5$.
On peut préparer au plus $36$ lots, contenant chacun $7$ billes et $5$ images.

**4.** Les diviseurs communs à $252$ et à $180$ sont les diviseurs de $36$ : $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$ et $36$. Ceux qui sont supérieurs ou égaux à $10$ sont $12$, $18$ et $36$.

| Nombre de lots | $12$ | $18$ | $36$ |
|:---|:---:|:---:|:---:|
| Billes par lot | $21$ | $14$ | $7$ |
| Images par lot | $15$ | $10$ | $5$ |

**5. a)** La durée écoulée doit être un multiple de $24$ et de $18$. Or $24 = 2^3 \\times 3$ et $18 = 2 \\times 3^2$ : leur plus petit multiple commun non nul est $2^3 \\times 3^2 = 72$.
$72$ min $= 1$ h $12$ min : la prochaine coïncidence a lieu à $15$ h $12$.

**b)** Les coïncidences ont lieu toutes les $72$ minutes : à $14$ h, $15$ h $12$, $16$ h $24$ et $17$ h $36$. La suivante serait à $18$ h $48$, trop tard. Il y a donc $4$ départs simultanés.

**Erreur fréquente.** Multiplier $24$ par $18$ : on obtient bien un multiple commun ($432$), mais pas le plus petit.`
    },
    {
      id: "crpe-01-ds-04",
      title: "Carreler le préau",
      difficulty: 3,
      points: 6,
      statement: `On veut recouvrir le sol d'un préau rectangulaire de $8{,}40$ m sur $5{,}40$ m avec des dalles carrées identiques, posées sans espace et sans découpe. Les côtés des dalles sont parallèles à ceux du préau. Le côté d'une dalle est un nombre entier de centimètres.

1. Peut-on utiliser des dalles de $45$ cm de côté ? Justifier.
2. On veut utiliser les plus grandes dalles possibles.
   a) Quel est leur côté ? Justifier la méthode.
   b) Combien de dalles faut-il dans ce cas ?
3. Le modèle choisi doit mesurer entre $10$ cm et $25$ cm de côté. Donner tous les côtés possibles.
4. Deux modèles sont disponibles : des dalles de $60$ cm de côté à $18$ € l'une et des dalles de $20$ cm de côté à $1{,}90$ € l'une.
   a) Quel modèle revient le moins cher pour ce préau ?
   b) Calculer l'aire du préau en m², puis le prix au m² de chaque modèle.
5. Démontrer que, quel que soit le côté choisi, le nombre de dalles est un multiple de $126$.`,
      solution: `**1.** On travaille en centimètres : le préau mesure $840$ cm sur $540$ cm. $840 = 45 \\times 18 + 30$ : le reste n'est pas nul. On ne peut pas poser un nombre entier de dalles dans la longueur, donc les dalles de $45$ cm ne conviennent pas.

**2. a)** Le côté doit diviser $840$ et $540$, pour que l'on pose un nombre entier de dalles dans chaque direction. On cherche donc le plus grand diviseur commun.
$840 = 2^3 \\times 3 \\times 5 \\times 7$ et $540 = 2^2 \\times 3^3 \\times 5$.
Le plus grand diviseur commun est $2^2 \\times 3 \\times 5 = 60$ : le plus grand côté possible est $60$ cm.

**b)** $840 \\div 60 = 14$ et $540 \\div 60 = 9$. Il faut $14 \\times 9 = 126$ dalles.

**3.** Les côtés possibles sont les diviseurs communs à $840$ et $540$, c'est-à-dire les diviseurs de $60$. Entre $10$ et $25$, ce sont $10$, $12$, $15$ et $20$ (en centimètres).

**4. a)** Dalles de $60$ cm : $126 \\times 18 = 2\\,268$ €.
Dalles de $20$ cm : $840 \\div 20 = 42$ et $540 \\div 20 = 27$, soit $42 \\times 27 = 1\\,134$ dalles. Le prix est $1\\,134 \\times 1{,}90 = 2\\,154{,}60$ €.
Les dalles de $20$ cm reviennent le moins cher.

**b)** Aire : $8{,}40 \\times 5{,}40 = 45{,}36$ m².
Dalles de $60$ cm : $2\\,268 \\div 45{,}36 = 50$ € par m². Dalles de $20$ cm : $2\\,154{,}60 \\div 45{,}36 = 47{,}50$ € par m².

**5.** Notons $c$ le côté d'une dalle, en centimètres. Comme $c$ est un diviseur commun à $840$ et $540$, il divise $60$ : il existe un entier $k$ tel que $60 = k \\times c$.
Dans la longueur, on pose $\\dfrac{840}{c} = \\dfrac{14 \\times 60}{c} = 14k$ dalles ; dans la largeur, $\\dfrac{540}{c} = \\dfrac{9 \\times 60}{c} = 9k$ dalles.
Le nombre total de dalles est $14k \\times 9k = 126 \\times k^2$. Comme $k^2$ est un entier, c'est un multiple de $126$.

**Autre façon de le voir.** Chaque dalle de $60$ cm est remplacée par $k \\times k$ petites dalles.`
    },
    {
      id: "crpe-01-ds-05",
      title: "Le tour de magie du nombre retourné",
      difficulty: 4,
      points: 8,
      statement: `Un enseignant de CM2 propose un tour de magie à ses élèves : « Choisissez un nombre de trois chiffres. Le chiffre des unités ne doit pas être zéro, et le chiffre des centaines doit être plus grand que celui des unités. Écrivez le nombre à l'envers, puis soustrayez le plus petit du plus grand. »

Par exemple, avec $742$, on calcule $742 - 247$.

1. On commence par quelques essais.
   a) Effectuer le programme avec $742$, puis avec $853$ et avec $615$.
   b) Quelles remarques peut-on faire sur les trois résultats obtenus ? En donner au moins deux.
2. On note $c$, $d$ et $u$ les chiffres des centaines, des dizaines et des unités du nombre choisi.
   a) Exprimer le nombre choisi, puis le nombre retourné, en fonction de $c$, $d$ et $u$.
   b) Démontrer que le résultat du programme est égal à $99 \\times (c - u)$.
3. On utilise le résultat de la question 2.
   a) En déduire que le résultat est toujours divisible par $9$ et par $11$.
   b) Une élève annonce le résultat $584$. L'enseignant lui répond aussitôt qu'elle s'est trompée. Comment peut-il le savoir ?
4. Un élève a trouvé $396$. Combien de nombres de départ différents donnent ce résultat ? Justifier.
5. On pose $k = c - u$. Vérifier que $99k = 100(k - 1) + (100 - k)$, puis démontrer que le chiffre des dizaines du résultat est toujours $9$.`,
      solution: `**1. a)** $742 - 247 = 495$ ; $853 - 358 = 495$ ; $615 - 516 = 99$.

**b)** Par exemple : les trois résultats sont des multiples de $9$ et de $11$ (car $495 = 99 \\times 5$ et $99 = 99 \\times 1$) ; le chiffre des dizaines est $9$ dans chaque cas ; des nombres de départ différents peuvent donner le même résultat.

**2. a)** Le nombre choisi est $100c + 10d + u$. Le nombre retourné est $100u + 10d + c$.

**b)** Comme $c > u$, le nombre choisi est le plus grand. Le résultat est
$$\\begin{aligned} (100c + 10d + u) - (100u + 10d + c) &= 100c - c + u - 100u \\\\ &= 99c - 99u \\\\ &= 99 \\times (c - u). \\end{aligned}$$
Le chiffre des dizaines disparaît du calcul.

**3. a)** $99 = 9 \\times 11$, donc le résultat est égal à $9 \\times 11 \\times (c - u)$, où $c - u$ est un entier. Il est divisible par $9$ et par $11$.

**b)** La somme des chiffres de $584$ est $5 + 8 + 4 = 17$, qui n'est pas un multiple de $9$. Donc $584$ n'est pas divisible par $9$ : ce résultat est impossible.

**4.** On cherche $99 \\times (c - u) = 396$, soit $c - u = 396 \\div 99 = 4$.
Le chiffre $u$ n'est pas nul et $c$ ne dépasse pas $9$. Les couples $(c ; u)$ possibles sont $(5 ; 1)$, $(6 ; 2)$, $(7 ; 3)$, $(8 ; 4)$ et $(9 ; 5)$ : il y en a $5$.
Le chiffre des dizaines est quelconque : $10$ choix. Il y a donc $5 \\times 10 = 50$ nombres de départ possibles.

**5.** $100(k - 1) + (100 - k) = 100k - 100 + 100 - k = 99k$ : l'égalité est vraie.
Les chiffres vérifient $1 \\leq u < c \\leq 9$, donc $k$ est un entier compris entre $1$ et $8$. Ainsi $k - 1$ est un entier compris entre $0$ et $7$, et $100 - k$ est compris entre $92$ et $99$.
Le résultat est donc formé de $k - 1$ centaines, suivies d'un nombre de deux chiffres compris entre $92$ et $99$. Le chiffre des dizaines est $9$ dans tous les cas.

**Erreur fréquente.** Noter le nombre choisi $cdu$ : cette écriture désignerait le produit $c \\times d \\times u$.`
    }
  ],
  "crpe-02": [
    {
      id: "crpe-02-ds-01",
      title: "Le jus de pomme de la classe",
      difficulty: 1,
      points: 4,
      statement: `Au retour d'une sortie dans un verger, une classe rapporte $24$ litres de jus de pomme.

1. Les $\\dfrac{3}{8}$ du jus sont bus au goûter. Quel volume cela représente-t-il ?
2. Quelle fraction du jus reste-t-il ? Quel volume cela représente-t-il ?
3. On verse le jus restant dans des bouteilles de $\\dfrac{3}{4}$ de litre, que l'on remplit complètement. Combien de bouteilles remplit-on ?
4. Des élèves ont apporté d'autres bouteilles. Leurs contenances, en litres, sont $\\dfrac{4}{5}$ ; $0{,}7$ ; $\\dfrac{3}{4}$ et $0{,}705$. Ranger ces contenances dans l'ordre croissant, en justifiant.`,
      solution: `**1.** On partage $24$ en $8$ parts égales, puis on en prend $3$ : $24 \\div 8 = 3$ et $3 \\times 3 = 9$. La classe a bu $9$ L de jus.

**2.** Il reste $1 - \\dfrac{3}{8} = \\dfrac{8}{8} - \\dfrac{3}{8} = \\dfrac{5}{8}$ du jus, soit $24 - 9 = 15$ L. On vérifie : $\\dfrac{5}{8} \\times 24 = 15$.

**3.** On cherche combien de fois $\\dfrac{3}{4}$ L est contenu dans $15$ L :
$$15 \\div \\frac{3}{4} = 15 \\times \\frac{4}{3} = \\frac{60}{3} = 20.$$
On remplit exactement $20$ bouteilles. On vérifie : $20 \\times 0{,}75 = 15$.

**4.** On écrit tous les nombres avec trois décimales : $\\dfrac{4}{5} = 0{,}800$ ; $0{,}7 = 0{,}700$ ; $\\dfrac{3}{4} = 0{,}750$ ; $0{,}705$.
On compare alors des millièmes : $700 < 705 < 750 < 800$, donc
$$0{,}7 < 0{,}705 < \\frac{3}{4} < \\frac{4}{5}.$$

**Erreur fréquente.** Penser que le résultat d'une division est toujours plus petit que le nombre de départ. Ici, chaque bouteille contient moins d'un litre : il faut plus de $15$ bouteilles.`
    },
    {
      id: "crpe-02-ds-02",
      title: "Vrai ou faux : fractions et décimaux",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « $\\dfrac{7}{15}$ est un nombre décimal. »
2. « Il n'existe aucun nombre décimal compris entre $2{,}3$ et $2{,}4$. »
3. « Les nombres $\\dfrac{21}{28}$ et $0{,}75$ sont égaux. »
4. « La somme de deux nombres qui ne sont pas décimaux n'est jamais un nombre décimal. »
5. « Quand on divise un nombre strictement positif par un nombre strictement compris entre $0$ et $1$, le résultat est toujours plus grand que le nombre de départ. »`,
      solution: `**1. Faux.** $7$ et $15$ n'ont pas d'autre diviseur commun que $1$ : la fraction est irréductible. Son dénominateur est $15 = 3 \\times 5$. Il contient le facteur premier $3$, différent de $2$ et de $5$ : $\\dfrac{7}{15}$ n'est pas un nombre décimal.

**2. Faux.** Par exemple, $2{,}3 < 2{,}35 < 2{,}4$, et $2{,}35$ est décimal. En réalité, il en existe une infinité : $2{,}31$ ; $2{,}301$ ; $2{,}300\\,1$ ; etc.

**3. Vrai.** $\\dfrac{21}{28} = \\dfrac{21 \\div 7}{28 \\div 7} = \\dfrac{3}{4} = 0{,}75$.

**4. Faux.** $\\dfrac{1}{3}$ et $\\dfrac{2}{3}$ ne sont pas des nombres décimaux, mais $\\dfrac{1}{3} + \\dfrac{2}{3} = 1$, qui est un nombre décimal.

**5. Vrai.** Notons $a$ le nombre de départ, $b$ le diviseur et $q$ le quotient : $q \\times b = a$, avec $a > 0$ et $0 < b < 1$.
Le quotient $q$ est positif. Le multiplier par $b$, qui est plus petit que $1$, donne un nombre plus petit que $q$ : $q \\times b < q$. Donc $a < q$. Le quotient est bien plus grand que le nombre de départ.
Par exemple, $6 \\div 0{,}5 = 12$.

**Erreur fréquente.** Justifier l'affirmation 5 avec un seul exemple. L'affirmation dit « toujours » : il faut un raisonnement général.`
    },
    {
      id: "crpe-02-ds-03",
      title: "Une randonnée en trois étapes",
      difficulty: 3,
      points: 6,
      statement: `Une classe de CM1 part en randonnée. Le matin, elle parcourt les $\\dfrac{2}{5}$ du trajet. L'après-midi, avant le goûter, elle parcourt le tiers de ce qui reste. Après le goûter, il lui reste $4{,}8$ km à parcourir.

1. Quelle fraction du trajet reste-t-il à la fin de la matinée ?
2. Quelle fraction du trajet total la classe parcourt-elle entre la reprise de l'après-midi et le goûter ?
3. Montrer que la distance qui reste après le goûter représente les $\\dfrac{2}{5}$ du trajet.
4. Calculer la longueur totale de la randonnée, puis la longueur de chaque étape.
5. Un élève écrit : « La classe a parcouru $\\dfrac{2}{5} + \\dfrac{1}{3} = \\dfrac{11}{15}$ du trajet. Il reste $\\dfrac{4}{15}$, donc la randonnée mesure $18$ km. »
   a) Ses calculs sont-ils exacts ?
   b) Expliquer son erreur.
   c) Montrer, en calculant chaque étape avec $18$ km, que sa réponse ne convient pas.`,
      solution: `**1.** $1 - \\dfrac{2}{5} = \\dfrac{3}{5}$ : il reste les $\\dfrac{3}{5}$ du trajet.

**2.** La classe parcourt le tiers de ces $\\dfrac{3}{5}$ :
$$\\frac{1}{3} \\times \\frac{3}{5} = \\frac{3}{15} = \\frac{1}{5}.$$
Elle parcourt $\\dfrac{1}{5}$ du trajet total.

**3.** Avant le goûter, elle a parcouru en tout $\\dfrac{2}{5} + \\dfrac{1}{5} = \\dfrac{3}{5}$ du trajet. Il reste donc $1 - \\dfrac{3}{5} = \\dfrac{2}{5}$ du trajet.

**4.** Les $\\dfrac{2}{5}$ du trajet mesurent $4{,}8$ km. Donc $\\dfrac{1}{5}$ du trajet mesure $4{,}8 \\div 2 = 2{,}4$ km, et le trajet entier $5 \\times 2{,}4 = 12$ km.
La randonnée mesure $12$ km : $4{,}8$ km le matin, $2{,}4$ km avant le goûter et $4{,}8$ km après. Contrôle : $4{,}8 + 2{,}4 + 4{,}8 = 12$.

**5. a)** Oui, les calculs sont exacts : $\\dfrac{2}{5} + \\dfrac{1}{3} = \\dfrac{6}{15} + \\dfrac{5}{15} = \\dfrac{11}{15}$, et si $4{,}8$ km représentent $\\dfrac{4}{15}$ du trajet, celui-ci mesure $4{,}8 \\div 4 \\times 15 = 18$ km. C'est le raisonnement qui est faux.

**b)** L'élève ajoute deux fractions qui ne portent pas sur la même quantité. Les $\\dfrac{2}{5}$ sont pris sur le trajet entier, mais le tiers est pris sur **ce qui reste**. Il a calculé comme si l'on parcourait le tiers du trajet total.

**c)** Avec $18$ km : le matin, $\\dfrac{2}{5} \\times 18 = 7{,}2$ km ; il reste $10{,}8$ km. Le tiers de ce reste vaut $3{,}6$ km. Il resterait donc $10{,}8 - 3{,}6 = 7{,}2$ km après le goûter, et non $4{,}8$ km. La réponse ne convient pas.

**Conseil.** Une bande partagée en cinq parts égales suffit à résoudre ce problème : deux parts le matin, une avant le goûter, deux après.`
    },
    {
      id: "crpe-02-ds-04",
      title: "Le budget de la coopérative scolaire",
      difficulty: 3,
      points: 6,
      statement: `La coopérative d'une école dispose de $1\\,800$ € pour l'année. Elle prévoit de consacrer $35\\,\\%$ de cette somme aux livres, $\\dfrac{1}{4}$ aux sorties et $\\dfrac{3}{10}$ au matériel de sport. Le reste est mis en réserve.

1. Calculer la somme consacrée à chacun des trois postes.
2. On étudie maintenant la réserve.
   a) Écrire la part des livres sous la forme d'une fraction irréductible.
   b) Montrer, par un calcul de fractions, que la réserve représente $\\dfrac{1}{10}$ du budget.
3. On représente ce budget par un diagramme circulaire. Calculer l'angle de chacun des quatre secteurs.
4. L'année suivante, le budget augmente de $10\\,\\%$ et l'école en consacre le tiers aux livres.
   a) Calculer le nouveau budget, puis la nouvelle somme consacrée aux livres.
   b) Une collègue affirme : « La part des livres a augmenté. » Un collègue répond : « Non, elle a diminué. » Expliquer comment ils peuvent avoir raison tous les deux.
5. La première année, on a dépensé les $\\dfrac{2}{3}$ de la somme prévue pour les sorties en billets d'entrée, puis $\\dfrac{1}{5}$ du reste en transports. Quelle somme reste-t-il pour les sorties ?`,
      solution: `**1.** Livres : $0{,}35 \\times 1\\,800 = 630$ €. Sorties : $1\\,800 \\div 4 = 450$ €. Matériel de sport : $\\dfrac{3}{10} \\times 1\\,800 = 540$ €.

**2. a)** $35\\,\\% = \\dfrac{35}{100} = \\dfrac{35 \\div 5}{100 \\div 5} = \\dfrac{7}{20}$.

**b)** Les trois postes représentent
$$\\frac{7}{20} + \\frac{1}{4} + \\frac{3}{10} = \\frac{7}{20} + \\frac{5}{20} + \\frac{6}{20} = \\frac{18}{20} = \\frac{9}{10}.$$
Il reste $1 - \\dfrac{9}{10} = \\dfrac{1}{10}$ du budget, soit $180$ €. Contrôle : $630 + 450 + 540 + 180 = 1\\,800$.

**3.** Les angles sont proportionnels aux parts, et le disque entier correspond à $360°$.

| Poste | Livres | Sorties | Sport | Réserve | Total |
|:---|:---:|:---:|:---:|:---:|:---:|
| Part | $35\\,\\%$ | $25\\,\\%$ | $30\\,\\%$ | $10\\,\\%$ | $100\\,\\%$ |
| Angle | $126°$ | $90°$ | $108°$ | $36°$ | $360°$ |

Par exemple, pour les livres : $0{,}35 \\times 360 = 126$ degrés.

**4. a)** Nouveau budget : $1\\,800 \\times 1{,}1 = 1\\,980$ €. Somme consacrée aux livres : $1\\,980 \\div 3 = 660$ €.

**b)** En euros, la somme passe de $630$ € à $660$ € : elle augmente. En proportion du budget, elle passe de $35\\,\\%$ à $\\dfrac{1}{3} \\approx 33{,}3\\,\\%$ : elle diminue. La collègue parle de la somme, son collègue de la proportion. Le mot « part » ne suffit pas : il faut préciser.

**5.** Après la première dépense, il reste $\\dfrac{1}{3}$ de $450$ €, soit $150$ €. On dépense $\\dfrac{1}{5}$ de ce reste, soit $150 \\div 5 = 30$ €. Il reste $150 - 30 = 120$ €.

**Erreur fréquente.** À la question 5, calculer $\\dfrac{2}{3} + \\dfrac{1}{5}$ : la seconde fraction porte sur le reste, pas sur les $450$ €.`
    },
    {
      id: "crpe-02-ds-05",
      title: "Des décimales qui se répètent",
      difficulty: 4,
      points: 8,
      statement: `Au club de maths, des élèves observent que la calculatrice affiche $0{,}142857142\\dots$ pour $1 \\div 7$. Ils se demandent si ces chiffres se répètent toujours, et si l'on peut retrouver une fraction à partir d'une telle écriture.

**Partie A. De la fraction à l'écriture décimale**

1. Poser la division de $1$ par $7$ jusqu'à la sixième décimale. Noter les restes successifs.
2. On s'intéresse à la suite de cette division.
   a) Quels sont les restes possibles dans une division euclidienne par $7$ ?
   b) Expliquer pourquoi, après la sixième décimale, les chiffres du quotient se répètent dans le même ordre.
   c) Le nombre $\\dfrac{1}{7}$ est-il décimal ? Justifier.
3. Quelle est la cinquantième décimale de $\\dfrac{1}{7}$ ? Justifier.

**Partie B. De l'écriture décimale à la fraction**

4. On pose $x = 0{,}272727\\dots$, où les chiffres $2$ et $7$ se répètent sans fin.
   a) Justifier que $100x = 27 + x$.
   b) En déduire que $x = \\dfrac{3}{11}$. Vérifier en posant la division de $3$ par $11$.
5. En s'inspirant de cette méthode, écrire sous la forme d'une fraction irréductible le nombre $y = 0{,}148148148\\dots$, où les chiffres $1$, $4$ et $8$ se répètent sans fin.`,
      solution: `**1.** On abaisse un zéro à chaque étape.

| Division | $10 \\div 7$ | $30 \\div 7$ | $20 \\div 7$ | $60 \\div 7$ | $40 \\div 7$ | $50 \\div 7$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Décimale | $1$ | $4$ | $2$ | $8$ | $5$ | $7$ |
| Reste | $3$ | $2$ | $6$ | $4$ | $5$ | $1$ |

On obtient $1 \\div 7 \\approx 0{,}142857$, et les restes successifs sont $3$, $2$, $6$, $4$, $5$, $1$.

**2. a)** Le reste est un entier positif ou nul, strictement inférieur à $7$ : $0$, $1$, $2$, $3$, $4$, $5$ ou $6$.

**b)** Après la sixième décimale, le reste est $1$ : c'est le nombre dont on est parti. On abaisse de nouveau un zéro et l'on refait exactement les mêmes divisions, dans le même ordre. On retrouve les chiffres $1$, $4$, $2$, $8$, $5$, $7$, puis de nouveau le reste $1$, et ainsi de suite.

**c)** Non. Le reste n'est jamais nul, donc la division ne s'arrête jamais. Autre justification : $\\dfrac{1}{7}$ est irréductible et son dénominateur a un facteur premier, $7$, différent de $2$ et de $5$.

**3.** Les décimales se répètent par groupes de $6$. Or $50 = 6 \\times 8 + 2$ : après $8$ groupes complets, on lit le deuxième chiffre du groupe $142857$. La cinquantième décimale est $4$.

**4. a)** Multiplier par $100$ décale les chiffres de deux rangs : $100x = 27{,}272727\\dots$ La partie décimale est exactement celle de $x$, puisque les chiffres se répètent sans fin. Donc $100x = 27 + x$.

**b)** On retire $x$ des deux côtés : $99x = 27$, donc
$$x = \\frac{27}{99} = \\frac{27 \\div 9}{99 \\div 9} = \\frac{3}{11}.$$
Vérification : $30 = 11 \\times 2 + 8$, puis $80 = 11 \\times 7 + 3$. Le reste $3$ est le nombre dont on est parti : les chiffres $2$ et $7$ se répètent sans fin.

**5.** Le groupe qui se répète a trois chiffres : on multiplie par $1\\,000$. On obtient $1\\,000y = 148{,}148148\\dots = 148 + y$. Donc $999y = 148$ et $y = \\dfrac{148}{999}$.
Décomposons : $148 = 2^2 \\times 37$ et $999 = 3^3 \\times 37$. On simplifie par $37$ :
$$y = \\frac{4}{27}.$$
Cette fraction est irréductible, car $4$ n'a que le facteur premier $2$ et $27$ que le facteur premier $3$. Contrôle : $4 \\div 27 \\approx 0{,}148148$.

**Erreur fréquente.** Écrire $x = \\dfrac{27}{100}$ : on obtiendrait $0{,}27$, qui n'est qu'une valeur approchée de $x$.`
    }
  ],
  "crpe-03": [
    {
      id: "crpe-03-ds-01",
      title: "Une semaine d'hiver dans la cour",
      difficulty: 1,
      points: 4,
      statement: `Une classe relève chaque matin la température dans la cour, en degrés Celsius.

| Jour | Lundi | Mardi | Mercredi | Jeudi | Vendredi |
|:---|:---:|:---:|:---:|:---:|:---:|
| Température (°C) | $-4$ | $-1{,}5$ | $2$ | $-3$ | $0{,}5$ |

1. Ranger ces cinq températures dans l'ordre croissant.
2. Calculer l'écart entre la température la plus haute et la plus basse.
3. Calculer la température moyenne sur ces cinq matins.
4. Vendredi, la température a augmenté de $7$ °C dans la journée, puis elle a baissé de $9$ °C pendant la nuit. Quelle température a-t-on relevée le samedi matin ?
5. Un élève affirme : « Il a fait plus froid mardi que lundi, car $1{,}5$ est plus petit que $4$. » A-t-il raison ? Justifier.`,
      solution: `**1.** Parmi les nombres négatifs, le plus petit est celui qui est le plus loin de zéro :
$$-4 < -3 < -1{,}5 < 0{,}5 < 2.$$

**2.** $2 - (-4) = 2 + 4 = 6$. L'écart est de $6$ °C.

**3.** La somme des températures est
$$-4 + (-1{,}5) + 2 + (-3) + 0{,}5 = -8{,}5 + 2{,}5 = -6.$$
On divise par le nombre de matins : $-6 \\div 5 = -1{,}2$. La température moyenne est $-1{,}2$ °C.

**4.** $0{,}5 + 7 - 9 = 7{,}5 - 9 = -1{,}5$. On a relevé $-1{,}5$ °C le samedi matin.

**5.** Non. Il a comparé les distances à zéro, pas les températures. $-4$ est plus éloigné de zéro que $-1{,}5$, du côté des négatifs, donc $-4 < -1{,}5$ : il a fait plus froid lundi.

**Erreur fréquente.** À la question 2, calculer $4 - 2 = 2$ en oubliant le signe de $-4$.`
    },
    {
      id: "crpe-03-ds-02",
      title: "Vrai ou faux : signes, puissances et racines carrées",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Le produit de deux nombres strictement négatifs est toujours plus grand que leur somme. »
2. « $(-3)^2$ et $-3^2$ sont deux écritures du même nombre. »
3. « $2^{10} + 2^{10} = 2^{11}$. »
4. « La moitié de $2^{20}$ est $2^{10}$. »
5. « Pour tous les nombres positifs $a$ et $b$, on a $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$. »`,
      solution: `**1. Vrai.** Le produit de deux nombres négatifs est positif, alors que leur somme est négative. Un nombre positif est plus grand qu'un nombre négatif.

**2. Faux.** $(-3)^2 = (-3) \\times (-3) = 9$. Dans $-3^2$, l'exposant ne porte que sur $3$ : $-3^2 = -(3 \\times 3) = -9$.

**3. Vrai.** $2^{10} + 2^{10} = 2 \\times 2^{10} = 2^1 \\times 2^{10} = 2^{11}$.

**4. Faux.** Prendre la moitié, c'est diviser par $2$ : $\\dfrac{2^{20}}{2} = 2^{20 - 1} = 2^{19}$. Or $2^{19}$ et $2^{10}$ sont différents.

**5. Faux.** Avec $a = 9$ et $b = 16$ : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, mais $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.

**Erreur fréquente.** À l'affirmation 3, ajouter les exposants et répondre $2^{20}$. On ajoute les exposants dans un **produit** : $2^{10} \\times 2^{10} = 2^{20}$.`
    },
    {
      id: "crpe-03-ds-03",
      title: "Le robinet qui fuit",
      difficulty: 3,
      points: 6,
      statement: `Dans les toilettes d'une école, un robinet laisse tomber une goutte par seconde. On admet que $20$ gouttes représentent $1$ mL d'eau.

1. On étudie d'abord une journée.
   a) Calculer le nombre de secondes dans une journée. Donner l'écriture scientifique du résultat.
   b) En déduire le volume d'eau perdu en une journée, en litres.
2. La fuite dure toute une année de $365$ jours.
   a) Calculer le volume d'eau perdu, en litres.
   b) Écrire ce volume en millilitres, en notation scientifique.
3. Un élève a trouvé $15\\,768$ L pour la question 2. Montrer, à l'aide d'un ordre de grandeur, que ce résultat est faux. Quelle erreur a-t-il probablement commise ?
4. On imagine qu'un tel robinet fuit toute l'année dans $5 \\times 10^4$ écoles.
   a) Calculer le volume total perdu, en m³. Donner l'écriture scientifique du résultat.
   b) Un bassin de compétition mesure $50$ m sur $25$ m, avec une profondeur de $2$ m. Combien de bassins entiers pourrait-on remplir avec cette eau ?
5. L'eau est facturée $4$ € le mètre cube. Une seule fuite coûte-t-elle plus de $10$ € par an à la commune ?`,
      solution: `**1. a)** Une journée compte $24 \\times 60 \\times 60 = 86\\,400$ secondes, soit $8{,}64 \\times 10^4$ s.

**b)** Il tombe $86\\,400$ gouttes par jour. $86\\,400 \\div 20 = 4\\,320$ : cela représente $4\\,320$ mL, soit $4{,}32$ L.

**2. a)** $4{,}32 \\times 365 = 1\\,576{,}8$. Le robinet perd $1\\,576{,}8$ L en une année.

**b)** $1$ L $= 1\\,000$ mL, donc le volume est $1\\,576\\,800$ mL $= 1{,}5768 \\times 10^6$ mL.

**3.** $4{,}32$ est proche de $4$ et $365$ est proche de $400$ : le résultat est proche de $4 \\times 400 = 1\\,600$ L. Un résultat de $15\\,768$ L est environ dix fois trop grand. L'élève a sans doute mal placé la virgule dans le produit.

**4. a)** $1$ m³ $= 1\\,000$ L, donc une fuite représente $1{,}5768$ m³ par an. Pour toutes les écoles :
$$1{,}5768 \\times 5 \\times 10^4 = 7{,}884 \\times 10^4.$$
Le volume total est $7{,}884 \\times 10^4$ m³, soit $78\\,840$ m³.

**b)** Volume d'un bassin : $50 \\times 25 \\times 2 = 2\\,500$ m³. Or $78\\,840 \\div 2\\,500 = 31{,}536$. On pourrait remplir $31$ bassins entiers.

**5.** $1{,}5768 \\times 4 \\approx 6{,}31$. Une seule fuite coûte environ $6{,}31$ € par an, donc moins de $10$ €.

**Erreur fréquente.** Arrondir $31{,}536$ à $32$ : le trente-deuxième bassin ne serait pas plein.`
    },
    {
      id: "crpe-03-ds-04",
      title: "Des carrés sur une planche à clous",
      difficulty: 3,
      points: 6,
      statement: `Sur une planche à clous, les clous forment un quadrillage dont les carreaux mesurent $1$ cm de côté. Des élèves tendent des élastiques pour former des carrés, dont les sommets sont toujours placés sur des clous. Voici le carré $ABCD$ construit par Inès.

<svg class="geo-svg-figure" viewBox="0 0 240 240" width="240" height="240" style="width:100%; max-width:240px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Planche à clous quadrillée. Le carré ABCD est incliné : de A à B, on avance de 3 carreaux vers la droite et de 1 vers le haut. Il est inscrit dans un grand carré en pointillés de 4 carreaux de côté." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="18" y1="222" x2="18" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="222" x2="222" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="52" y1="222" x2="52" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="188" x2="222" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="86" y1="222" x2="86" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="154" x2="222" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="120" y1="222" x2="120" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="120" x2="222" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="154" y1="222" x2="154" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="86" x2="222" y2="86" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="188" y1="222" x2="188" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="52" x2="222" y2="52" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="222" y1="222" x2="222" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="18" y1="18" x2="222" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><circle cx="18" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="18" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="52" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="86" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="120" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="154" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="188" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="222" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="188" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="154" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="120" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="86" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="52" r="2.4" fill="var(--text-muted, #64748b)"/><circle cx="222" cy="18" r="2.4" fill="var(--text-muted, #64748b)"/><polygon points="52,188 188,188 188,52 52,52" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="6 4"/><polygon points="86,188 188,154 154,52 52,86" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><text x="86" y="207" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">A</text><text x="201" y="159" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">B</text><text x="154" y="44" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">C</text><text x="40" y="91" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">D</text></g></svg>

1. Montrer que l'aire du carré $ABCD$ est de $10$ cm². On pourra utiliser le grand carré tracé en pointillés.
2. On cherche la longueur du côté $[AB]$.
   a) Déduire sa valeur exacte de la question 1.
   b) Sans utiliser la touche racine carrée, encadrer cette longueur entre deux nombres décimaux consécutifs ayant un chiffre après la virgule.
3. Retrouver la longueur $AB$ en utilisant le théorème de Pythagore.
4. Malo construit un carré de $20$ cm² d'aire. Montrer que son côté mesure exactement $2\\sqrt{5}$ cm, puis expliquer comment placer deux sommets consécutifs sur les clous.
5. Lina affirme qu'elle peut aussi construire un carré de $3$ cm² d'aire. Démontrer que c'est impossible sur cette planche.`,
      solution: `**1.** Le grand carré en pointillés a un côté de $3 + 1 = 4$ cm, donc une aire de $16$ cm². Dans chaque coin se trouve un triangle rectangle dont les côtés de l'angle droit mesurent $3$ cm et $1$ cm. Son aire est $\\dfrac{3 \\times 1}{2} = 1{,}5$ cm².
L'aire de $ABCD$ est donc $16 - 4 \\times 1{,}5 = 16 - 6 = 10$ cm².

**2. a)** Le côté est le nombre positif dont le carré vaut $10$ : $AB = \\sqrt{10}$ cm.

**b)** $3{,}1^2 = 9{,}61$ et $3{,}2^2 = 10{,}24$. Comme $9{,}61 < 10 < 10{,}24$, on a $3{,}1 < \\sqrt{10} < 3{,}2$. Le côté mesure entre $3{,}1$ cm et $3{,}2$ cm.

**3.** $[AB]$ est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent $3$ cm et $1$ cm. D'après le théorème de Pythagore, $AB^2 = 3^2 + 1^2 = 9 + 1 = 10$, donc $AB = \\sqrt{10}$ cm. On retrouve le même résultat.

**4.** Le côté mesure $\\sqrt{20} = \\sqrt{4 \\times 5} = \\sqrt{4} \\times \\sqrt{5} = 2\\sqrt{5}$ cm.
Pour l'obtenir, on cherche deux entiers dont la somme des carrés vaut $20$ : $4^2 + 2^2 = 16 + 4 = 20$. On passe donc d'un sommet au suivant en se déplaçant de $4$ carreaux dans une direction et de $2$ carreaux dans la direction perpendiculaire.

**5.** Deux sommets consécutifs sont sur des clous. On passe de l'un à l'autre en se déplaçant de $m$ carreaux horizontalement et de $n$ carreaux verticalement, où $m$ et $n$ sont des entiers positifs ou nuls. D'après le théorème de Pythagore, l'aire du carré, en cm², est égale à $m^2 + n^2$ (c'est encore vrai si $m$ ou $n$ est nul).
On voudrait $m^2 + n^2 = 3$. Alors $m^2$ et $n^2$ ne dépassent pas $3$ : chacun vaut $0$ ou $1$, car $2^2 = 4$ est déjà trop grand. La somme $m^2 + n^2$ vaut donc au plus $1 + 1 = 2$. Elle ne peut pas être égale à $3$ : le carré de Lina est impossible.

**Erreur fréquente.** À la question 1, compter les carreaux « à peu près » : la figure n'est pas une preuve, il faut un calcul exact.`
    },
    {
      id: "crpe-03-ds-05",
      title: "Plier une feuille jusqu'à la Lune",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `On plie une feuille de papier en deux, puis encore en deux, et ainsi de suite. À chaque pliage, l'épaisseur est multipliée par $2$. La feuille a une épaisseur de $0{,}1$ mm. On imagine que l'on peut la plier autant de fois que l'on veut.

1. On étudie les premiers pliages.
   a) Écrire l'épaisseur de la feuille en mètres, à l'aide d'une puissance de $10$.
   b) Calculer l'épaisseur obtenue après $5$ pliages, en millimètres.
2. Exprimer, en fonction de $n$, l'épaisseur en mètres après $n$ pliages.
3. On s'intéresse à dix pliages.
   a) Calculer $2^{10}$ et vérifier que $2^{10} > 10^3$.
   b) Quelle est l'épaisseur après $10$ pliages, au centimètre près ?
4. On s'intéresse à quarante pliages.
   a) Déduire de la question 3 que $2^{40} > 10^{12}$.
   b) Montrer qu'après $40$ pliages l'épaisseur dépasserait $100\\,000$ km.
5. La distance moyenne de la Terre à la Lune est d'environ $3{,}84 \\times 10^8$ m. À l'aide de la calculatrice, déterminer le plus petit nombre de pliages nécessaires pour que l'épaisseur dépasse cette distance.
6. À chaque pliage, l'aire de la surface visible est divisée par $2$. La feuille de départ mesure $21$ cm sur $29{,}7$ cm.
   a) Quelle est l'aire de la surface visible après $10$ pliages, en cm² ? Arrondir au dixième.
   b) Démontrer que le produit de l'aire visible par l'épaisseur est le même, quel que soit le nombre de pliages. Que représente ce produit ?`,
      solution: `**1. a)** $0{,}1$ mm $= 0{,}000\\,1$ m $= 10^{-4}$ m.

**b)** Après $5$ pliages, l'épaisseur est multipliée par $2^5 = 32$ : $32 \\times 0{,}1 = 3{,}2$ mm.

**2.** Après $n$ pliages, l'épaisseur est multipliée $n$ fois par $2$ : elle vaut $2^n \\times 10^{-4}$ m.

**3. a)** $2^{10} = 1\\,024$ et $10^3 = 1\\,000$, donc $2^{10} > 10^3$.

**b)** $1\\,024 \\times 10^{-4} = 0{,}102\\,4$ m, soit environ $10$ cm.

**4. a)** $2^{40} = \\left(2^{10}\\right)^4$. Comme $2^{10}$ est plus grand que $10^3$, sa puissance quatrième est plus grande que celle de $10^3$ :
$$2^{40} > \\left(10^3\\right)^4 = 10^{12}.$$

**b)** L'épaisseur est $2^{40} \\times 10^{-4}$ m. Elle est supérieure à $10^{12} \\times 10^{-4} = 10^8$ m. Or $10^8$ m $= 10^5 \\times 10^3$ m $= 100\\,000$ km. L'épaisseur dépasse donc $100\\,000$ km.

**5.** On cherche le plus petit entier $n$ tel que $2^n \\times 10^{-4} > 3{,}84 \\times 10^8$.
Pour $n = 41$ : $2^{41} \\times 10^{-4} \\approx 2{,}2 \\times 10^8$, ce qui est insuffisant.
Pour $n = 42$ : $2^{42} \\times 10^{-4} \\approx 4{,}4 \\times 10^8$, ce qui convient.
L'épaisseur double à chaque pliage, donc elle augmente toujours : le plus petit nombre de pliages est $42$.

**6. a)** L'aire de départ est $21 \\times 29{,}7 = 623{,}7$ cm². Après $10$ pliages, elle est divisée par $1\\,024$ : $623{,}7 \\div 1\\,024 \\approx 0{,}6$ cm².

**b)** Notons $S$ l'aire et $e$ l'épaisseur de départ. Après $n$ pliages, l'aire visible est $\\dfrac{S}{2^n}$ et l'épaisseur est $2^n \\times e$. Leur produit est
$$\\frac{S}{2^n} \\times 2^n \\times e = S \\times e.$$
Il ne dépend pas de $n$. C'est le volume du papier : plier la feuille ne change pas la quantité de papier.

**Remarque.** Le calcul montre pourquoi on ne peut pas plier longtemps une vraie feuille : après $10$ pliages, il faudrait plier un bloc de $10$ cm d'épaisseur dont la surface est inférieure à $1$ cm².`
    }
  ],
  "crpe-04": [
    {
      id: "crpe-04-ds-01",
      title: "Deux programmes de calcul",
      difficulty: 1,
      points: 4,
      statement: `Une enseignante donne deux programmes de calcul à ses élèves.

| Programme A | Programme B |
|:---|:---|
| Choisir un nombre. | Choisir un nombre. |
| Le multiplier par $3$. | Lui soustraire $1$. |
| Ajouter $8$. | Multiplier le résultat par $5$. |

1. Quel résultat obtient-on avec chaque programme si l'on choisit $4$ ? Et si l'on choisit $-2$ ?
2. On note $x$ le nombre choisi. Exprimer, en fonction de $x$, le résultat de chaque programme sous forme réduite.
3. Quel nombre faut-il choisir pour obtenir $50$ avec le programme A ?
4. Existe-t-il un nombre pour lequel les deux programmes donnent le même résultat ? Si oui, le déterminer et vérifier.`,
      solution: `**1.** Avec $4$ : le programme A donne $3 \\times 4 + 8 = 20$ ; le programme B donne $(4 - 1) \\times 5 = 15$.
Avec $-2$ : le programme A donne $3 \\times (-2) + 8 = 2$ ; le programme B donne $(-2 - 1) \\times 5 = -15$.

**2.** Programme A : $3x + 8$. Programme B : $5(x - 1) = 5x - 5$.

**3.** On résout $3x + 8 = 50$. On retire $8$ : $3x = 42$. On divise par $3$ : $x = 14$. Il faut choisir $14$. Contrôle : $3 \\times 14 + 8 = 50$.

**4.** On résout
$$\\begin{aligned} 3x + 8 &= 5x - 5 \\\\ 8 + 5 &= 5x - 3x \\\\ 13 &= 2x \\\\ x &= 6{,}5 \\end{aligned}$$
Contrôle : $3 \\times 6{,}5 + 8 = 27{,}5$ et $5 \\times (6{,}5 - 1) = 5 \\times 5{,}5 = 27{,}5$.
Les deux programmes donnent le même résultat, $27{,}5$, si l'on choisit $6{,}5$, et seulement dans ce cas.

**Erreur fréquente.** Écrire $x - 1 \\times 5$ pour le programme B : sans parenthèses, la multiplication ne porterait que sur $1$.`
    },
    {
      id: "crpe-04-ds-02",
      title: "Vrai ou faux : égalités, équations, inéquations",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Pour tout nombre $x$, on a $(x + 4)^2 = x^2 + 16$. »
2. « Pour tout nombre $x$, on a $(x + 3)(x - 3) + 9 = x^2$. »
3. « Le nombre $-5$ est une solution de l'équation $x^2 + 2x - 15 = 0$. »
4. « L'équation $4x - 7 = 4x + 2$ a une solution. »
5. « Les solutions de l'inéquation $-3x + 6 > 0$ sont les nombres strictement supérieurs à $2$. »`,
      solution: `**1. Faux.** Pour $x = 1$ : $(1 + 4)^2 = 25$, mais $1^2 + 16 = 17$. En réalité, $(x + 4)^2 = x^2 + 8x + 16$ : il manque le double produit $8x$.

**2. Vrai.** On utilise l'identité $(a + b)(a - b) = a^2 - b^2$ : pour tout $x$, $(x + 3)(x - 3) + 9 = x^2 - 9 + 9 = x^2$.

**3. Vrai.** On remplace $x$ par $-5$ : $(-5)^2 + 2 \\times (-5) - 15 = 25 - 10 - 15 = 0$.

**4. Faux.** On retire $4x$ aux deux membres : on obtient $-7 = 2$, ce qui est faux quel que soit $x$. L'équation n'a aucune solution.

**5. Faux.** On retire $6$ : $-3x > -6$. On divise par $-3$, qui est négatif : le sens de l'inégalité change, donc $x < 2$. Les solutions sont les nombres strictement **inférieurs** à $2$. Contrôle : pour $x = 3$, on a $-3 \\times 3 + 6 = -3$, qui n'est pas positif.

**Erreur fréquente.** À l'affirmation 2, conclure après quelques essais. Des essais ne suffisent pas à prouver une égalité vraie pour **tout** nombre $x$.`
    },
    {
      id: "crpe-04-ds-03",
      title: "Une mosaïque qui grandit",
      difficulty: 3,
      points: 6,
      statement: `Pour décorer le hall de l'école, on réalise des mosaïques carrées : un carré de carreaux gris, entouré d'une bordure de carreaux blancs. Voici les trois premières étapes.

<svg class="geo-svg-figure" viewBox="0 0 324 142" width="324" height="142" style="width:100%; max-width:324px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois mosaïques carrées. Étape 1 : 1 carreau gris entouré de 8 blancs. Étape 2 : 4 gris entourés de 12 blancs. Étape 3 : 9 gris entourés de 16 blancs." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="10" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="10" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="10" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="31" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="31" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="31" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="52" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="52" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="52" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="41.5" y="135" fill="var(--text-main, #0f172a)" text-anchor="middle">Étape 1</text><rect x="99" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="99" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="99" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="99" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="120" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="120" y="52" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="120" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="120" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="141" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="141" y="52" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="141" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="141" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="162" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="162" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="162" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="162" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="141" y="135" fill="var(--text-main, #0f172a)" text-anchor="middle">Étape 2</text><rect x="209" y="10" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="209" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="209" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="209" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="209" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="230" y="10" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="230" y="31" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="230" y="52" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="230" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="230" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="251" y="10" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="251" y="31" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="251" y="52" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="251" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="251" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="272" y="10" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="272" y="31" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="272" y="52" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="272" y="73" width="21" height="21" fill="var(--text-muted, #64748b)" fill-opacity="0.75" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="272" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="293" y="10" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="293" y="31" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="293" y="52" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="293" y="73" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="293" y="94" width="21" height="21" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="261.5" y="135" fill="var(--text-main, #0f172a)" text-anchor="middle">Étape 3</text></g></svg>

1. Combien de carreaux gris et de carreaux blancs faut-il à l'étape $4$ ?
2. À l'étape $n$, le nombre de carreaux gris est $n^2$. Pour le nombre de carreaux blancs, Lina écrit $4n + 4$ et Tom écrit $(n + 2)^2 - n^2$.
   a) Expliquer, en observant la figure, comment chacun a pu raisonner.
   b) Démontrer que les deux expressions sont égales pour tout $n$.
3. L'école possède $150$ carreaux blancs. Quelle est la plus grande étape que l'on peut réaliser ? Combien de carreaux gris faut-il alors ?
4. Un enseignant prépare la feuille de calcul ci-dessous. Il écrit des formules dans la ligne 2, puis les recopie vers le bas. Proposer une formule pour chacune des cellules B2, C2 et D2.

| | A | B | C | D |
|:---:|:---:|:---:|:---:|:---:|
| **1** | Étape | Gris | Blancs | Total |
| **2** | $1$ | | | |
| **3** | $2$ | | | |

5. Un élève remarque : « Le nombre total de carreaux est toujours le carré d'un entier. » A-t-il raison ? Justifier.`,
      solution: `**1.** À l'étape $4$, il y a $4 \\times 4 = 16$ carreaux gris. La mosaïque entière compte $6 \\times 6 = 36$ carreaux, donc $36 - 16 = 20$ carreaux blancs.

**2. a)** Lina voit une rangée de $n$ carreaux blancs le long de chacun des $4$ côtés du carré gris, plus les $4$ coins : $4 \\times n + 4$.
Tom voit un grand carré de $n + 2$ carreaux de côté, dont il retire le carré gris : $(n + 2)^2 - n^2$.

**b)** On développe l'expression de Tom :
$$(n + 2)^2 - n^2 = n^2 + 4n + 4 - n^2 = 4n + 4.$$
C'est l'expression de Lina : elles sont égales pour tout $n$.

**3.** On cherche le plus grand entier $n$ tel que $4n + 4 \\leq 150$. On obtient $4n \\leq 146$, soit $n \\leq 36{,}5$. La plus grande étape réalisable est l'étape $36$.
Elle utilise $4 \\times 36 + 4 = 148$ carreaux blancs (il en reste $2$) et $36^2 = 1\\,296$ carreaux gris.

**4.** En B2 : \`=A2*A2\` ; en C2 : \`=4*A2+4\` ; en D2 : \`=B2+C2\`. En recopiant vers le bas, A2 devient A3, puis A4, etc.

**5.** Oui. Le total à l'étape $n$ est $n^2 + 4n + 4$. On reconnaît une identité remarquable : $n^2 + 4n + 4 = (n + 2)^2$. C'est le carré de l'entier $n + 2$, le nombre de carreaux sur un côté de la mosaïque entière.

**Erreur fréquente.** Répondre « on ajoute $4$ carreaux blancs à chaque étape ». C'est exact, mais cela ne donne pas directement leur nombre à l'étape $36$.`
    },
    {
      id: "crpe-04-ds-04",
      title: "Une journée au musée",
      difficulty: 3,
      points: 6,
      statement: `Un musée propose les tarifs suivants : $9$ € pour un adulte et $5{,}50$ € pour un enfant. Un groupe de $56$ personnes, composé d'adultes et d'enfants, s'y rend.

1. On note $x$ le nombre d'adultes du groupe.
   a) Exprimer le nombre d'enfants en fonction de $x$.
   b) Montrer que le prix total, en euros, est $3{,}5x + 308$.
2. Le groupe paie $332{,}50$ €. Déterminer le nombre d'adultes et le nombre d'enfants, puis vérifier.
3. Le même jour, un autre groupe de $56$ personnes dit avoir payé $340$ € avec ces tarifs. Est-ce possible ? Justifier.
4. Le musée propose aussi un tarif de groupe : $6$ € par personne, adulte ou enfant. Pour un groupe de $56$ personnes, à partir de combien d'adultes ce tarif est-il plus avantageux ?
5. L'enseignante dit : « Chaque fois que l'on remplace un enfant par un adulte, le prix augmente de $3{,}50$ €. » Expliquer pourquoi, sans utiliser l'expression de la question 1.`,
      solution: `**1. a)** Il y a $56$ personnes en tout, donc $56 - x$ enfants.

**b)** Les adultes paient $9x$ euros et les enfants $5{,}5(56 - x)$ euros. Le prix total est
$$9x + 5{,}5(56 - x) = 9x + 308 - 5{,}5x = 3{,}5x + 308.$$

**2.** On résout $3{,}5x + 308 = 332{,}5$. On retire $308$ : $3{,}5x = 24{,}5$. On divise par $3{,}5$ : $x = 7$.
Il y a $7$ adultes et $56 - 7 = 49$ enfants. Vérification : $7 \\times 9 + 49 \\times 5{,}5 = 63 + 269{,}5 = 332{,}5$.

**3.** On résout $3{,}5x + 308 = 340$, soit $3{,}5x = 32$ et $x = \\dfrac{32}{3{,}5} \\approx 9{,}14$. Or un nombre d'adultes est un entier : c'est impossible. Ce groupe s'est trompé.

**4.** Avec le tarif de groupe, on paie $56 \\times 6 = 336$ €. Il est plus avantageux si
$$\\begin{aligned} 3{,}5x + 308 &> 336 \\\\ 3{,}5x &> 28 \\\\ x &> 8 \\end{aligned}$$
Pour $8$ adultes, les deux prix sont égaux. Le tarif de groupe est plus avantageux à partir de $9$ adultes.

**5.** Le nombre total de personnes ne change pas. On retire une entrée à $5{,}50$ € et on ajoute une entrée à $9$ €. Le prix augmente donc de $9 - 5{,}50 = 3{,}50$ €.

**Erreur fréquente.** Oublier les parenthèses et écrire $9x + 5{,}5 \\times 56 - x$ : chaque enfant en moins retire $5{,}50$ €, et non $1$ €.`
    },
    {
      id: "crpe-04-ds-05",
      title: "L'allée du jardin partagé",
      difficulty: 4,
      points: 8,
      statement: `Le jardin partagé de l'école occupe un terrain carré de $20$ m de côté. On veut aménager une allée de largeur constante $x$ mètres tout autour, à l'intérieur du terrain. Le potager est le carré restant, au centre.

<svg class="geo-svg-figure" viewBox="0 0 240 252" width="240" height="252" style="width:100%; max-width:240px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Terrain carré de 20 m de côté. Une allée de largeur x fait le tour, à l’intérieur ; le potager est le carré central." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="20,12 220,12 220,212 20,212" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-linejoin="round"/><rect x="55" y="47" width="130" height="130" fill="var(--bg-card, #ffffff)" stroke="none"/><polygon points="55,47 185,47 185,177 55,177" fill="var(--fig-vert, #047857)" fill-opacity="0.22" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><text x="120" y="117" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">potager</text><text x="120" y="200" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">allée</text><line x1="20" y1="112" x2="55" y2="112" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><polygon points="20,112 27,115 27,109" fill="var(--text-main, #0f172a)" fill-opacity="1" stroke="var(--text-main, #0f172a)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="55,112 48,115 48,109" fill="var(--text-main, #0f172a)" fill-opacity="1" stroke="var(--text-main, #0f172a)" stroke-width="0.5" stroke-linejoin="round"/><text x="37.5" y="104" fill="var(--text-main, #0f172a)" text-anchor="middle" font-style="italic" font-weight="700">x</text><line x1="120" y1="12" x2="120" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><polygon points="120,12 117,19 123,19" fill="var(--text-main, #0f172a)" fill-opacity="1" stroke="var(--text-main, #0f172a)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="120,47 117,40 123,40" fill="var(--text-main, #0f172a)" fill-opacity="1" stroke="var(--text-main, #0f172a)" stroke-width="0.5" stroke-linejoin="round"/><text x="131" y="34" fill="var(--text-main, #0f172a)" text-anchor="start" font-style="italic" font-weight="700">x</text><line x1="20" y1="226" x2="220" y2="226" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="20,226 27,229 27,223" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="220,226 213,229 213,223" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="120" y="244" fill="var(--text-main, #0f172a)" text-anchor="middle">20 m</text></g></svg>

1. Dans cette question, l'allée mesure $1{,}5$ m de large. Calculer l'aire du potager, puis celle de l'allée.
2. On revient au cas général.
   a) Entre quelles valeurs le nombre $x$ peut-il varier ? Justifier.
   b) Exprimer le côté du potager en fonction de $x$.
   c) Démontrer que l'aire de l'allée, en m², est égale à $80x - 4x^2$.
   d) Factoriser cette expression, puis l'utiliser pour contrôler le résultat de la question 1.
3. L'équipe souhaite que l'allée occupe exactement $36\\,\\%$ du terrain.
   a) Montrer que $x$ doit alors vérifier $80x - 4x^2 = 144$, puis que cette équation équivaut à $x^2 - 20x + 36 = 0$.
   b) Développer $(x - 2)(x - 18)$.
   c) En déduire la largeur de l'allée.
4. On recouvre cette allée d'une couche de gravier de $5$ cm d'épaisseur. Le gravier est livré par sacs de $1$ m³, à $85$ € le sac. Calculer le coût du gravier.`,
      solution: `**1.** Le potager est un carré de côté $20 - 2 \\times 1{,}5 = 17$ m. Son aire est $17^2 = 289$ m². Le terrain a une aire de $20^2 = 400$ m², donc l'allée occupe $400 - 289 = 111$ m².

**2. a)** Une largeur est strictement positive. L'allée est présente de chaque côté : les deux largeurs réunies doivent être inférieures au côté du terrain, donc $2x < 20$, soit $x < 10$. Ainsi $0 < x < 10$.

**b)** On retire une largeur de chaque côté : le potager a pour côté $20 - 2x$.

**c)** L'aire de l'allée est la différence des aires des deux carrés :
$$\\begin{aligned} 400 - (20 - 2x)^2 &= 400 - (400 - 80x + 4x^2) \\\\ &= 80x - 4x^2. \\end{aligned}$$

**d)** On met $4x$ en facteur : $80x - 4x^2 = 4x(20 - x)$. Pour $x = 1{,}5$ : $4 \\times 1{,}5 \\times 18{,}5 = 6 \\times 18{,}5 = 111$. On retrouve $111$ m².

**3. a)** $36\\,\\%$ de $400$ m² représentent $0{,}36 \\times 400 = 144$ m². On veut donc $80x - 4x^2 = 144$.
On ajoute $4x^2 - 80x$ aux deux membres : $0 = 4x^2 - 80x + 144$. On divise les deux membres par $4$ : $x^2 - 20x + 36 = 0$.

**b)** $(x - 2)(x - 18) = x^2 - 18x - 2x + 36 = x^2 - 20x + 36$.

**c)** L'équation s'écrit $(x - 2)(x - 18) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul : $x = 2$ ou $x = 18$. Or $x$ doit être inférieur à $10$ : la valeur $18$ ne convient pas.
L'allée mesure $2$ m de large. Contrôle : le potager a pour côté $16$ m et pour aire $256$ m² ; l'allée occupe $400 - 256 = 144$ m².

**4.** $5$ cm $= 0{,}05$ m. Le volume de gravier est $144 \\times 0{,}05 = 7{,}2$ m³. Il faut $8$ sacs, car $7$ sacs ne suffisent pas. Le coût est $8 \\times 85 = 680$ €.

**Erreur fréquente.** Écrire $20 - x$ pour le côté du potager : l'allée borde le terrain des deux côtés, on retire donc $2x$.`
    }
  ],
  "crpe-05": [
    {
      id: "crpe-05-ds-01",
      title: "Des crêpes pour toute la classe",
      difficulty: 1,
      points: 4,
      statement: `Voici les ingrédients d'une pâte à crêpes pour $6$ personnes : $240$ g de farine, $3$ œufs et $450$ mL de lait.

1. Quelles quantités de farine et de lait faut-il pour $12$ personnes ? pour $3$ personnes ?
2. Une classe de $28$ élèves prépare un goûter. Calculer les quantités nécessaires des trois ingrédients.
3. Il reste dans la réserve $2$ kg de farine, $20$ œufs et $3$ L de lait. Pour combien de personnes au maximum peut-on préparer des crêpes ? Qu'est-ce qui limite la préparation ?
4. Un élève dit : « Pour $10$ personnes, il y a $4$ personnes de plus, donc il faut $4$ g de farine de plus, soit $244$ g. » Expliquer son erreur et donner la bonne réponse.`,
      solution: `**1.** Pour $12$ personnes, on double : $480$ g de farine et $900$ mL de lait.
Pour $3$ personnes, on prend la moitié : $120$ g de farine et $225$ mL de lait.

**2.** On calcule les quantités pour une personne : $240 \\div 6 = 40$ g de farine, $3 \\div 6 = 0{,}5$ œuf et $450 \\div 6 = 75$ mL de lait. On multiplie par $28$ :

| | $1$ personne | $28$ personnes |
|:---|:---:|:---:|
| Farine | $40$ g | $1\\,120$ g |
| Œufs | $0{,}5$ | $14$ |
| Lait | $75$ mL | $2\\,100$ mL |

Il faut $1{,}12$ kg de farine, $14$ œufs et $2{,}1$ L de lait.

**3.** Farine : $2\\,000 \\div 40 = 50$ personnes. Œufs : $20 \\div 0{,}5 = 40$ personnes. Lait : $3\\,000 \\div 75 = 40$ personnes.
On peut préparer des crêpes pour $40$ personnes au maximum. Ce sont les œufs et le lait qui limitent la préparation ; il restera de la farine.

**4.** L'élève conserve l'écart au lieu du rapport : c'est une procédure additive. Or une personne de plus demande $40$ g de farine de plus, et non $1$ g. Pour $10$ personnes, il faut $10 \\times 40 = 400$ g de farine.

**Conseil.** Pour l'aider, on peut lui demander la quantité pour $12$ personnes avec sa méthode : il trouverait $246$ g, alors que deux recettes demandent $480$ g.`
    },
    {
      id: "crpe-05-ds-02",
      title: "Vrai ou faux : pourcentages, ratios, vitesses",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Un prix augmente de $10\\,\\%$, puis baisse de $10\\,\\%$. Il retrouve sa valeur de départ. »
2. « Dans une école, les nombres de filles et de garçons sont dans le ratio $3 : 2$. Les filles représentent donc $60\\,\\%$ des élèves. »
3. « En roulant à $45$ km/h, on parcourt $30$ km en $40$ minutes. »
4. « Sur une carte à l'échelle $\\dfrac{1}{50\\,000}$, une longueur de $3$ cm représente $1{,}5$ km. »
5. « Un car fait l'aller à $60$ km/h de moyenne et le retour, par la même route, à $40$ km/h de moyenne. Sa vitesse moyenne sur l'ensemble du trajet est $50$ km/h. »`,
      solution: `**1. Faux.** Augmenter de $10\\,\\%$, c'est multiplier par $1{,}1$ ; baisser de $10\\,\\%$, c'est multiplier par $0{,}9$. En tout, on multiplie par $1{,}1 \\times 0{,}9 = 0{,}99$. Le prix final est $1\\,\\%$ plus bas que le prix de départ.

**2. Vrai.** Le total se partage en $3 + 2 = 5$ parts égales. Les filles en représentent $3$, soit $\\dfrac{3}{5} = 60\\,\\%$ des élèves.

**3. Vrai.** $40$ minutes représentent $\\dfrac{40}{60} = \\dfrac{2}{3}$ d'heure. La distance est $45 \\times \\dfrac{2}{3} = 30$ km.

**4. Vrai.** $1$ cm sur la carte représente $50\\,000$ cm, soit $500$ m. Donc $3$ cm représentent $3 \\times 500 = 1\\,500$ m, soit $1{,}5$ km.

**5. Faux.** Prenons un aller de $120$ km. Il dure $120 \\div 60 = 2$ h, et le retour dure $120 \\div 40 = 3$ h. Le car parcourt $240$ km en $5$ h : sa vitesse moyenne est $240 \\div 5 = 48$ km/h.
Le résultat est le même pour toute autre distance $d$ : la durée totale est $\\dfrac{d}{60} + \\dfrac{d}{40} = \\dfrac{d}{24}$, et $2d \\div \\dfrac{d}{24} = 48$.

**Erreur fréquente.** Faire la moyenne des deux vitesses. Le car roule plus longtemps à $40$ km/h qu'à $60$ km/h : la vitesse la plus lente compte davantage.`
    },
    {
      id: "crpe-05-ds-03",
      title: "Le prix de la classe de découverte",
      difficulty: 3,
      points: 6,
      statement: `En 2025, une classe de découverte coûtait $240$ € par élève. En 2026, le prix augmente de $5\\,\\%$. La mairie décide alors de prendre en charge $30\\,\\%$ du nouveau prix.

1. Calculer le prix du séjour en 2026, puis la somme que paie une famille après l'aide de la mairie.
2. Un parent dit : « Une hausse de $5\\,\\%$ et une aide de $30\\,\\%$, cela fait une baisse de $25\\,\\%$ par rapport à 2025. »
   a) Montrer que ce n'est pas exact, en calculant le pourcentage réel de baisse entre $240$ € et la somme payée.
   b) Expliquer l'erreur du parent.
3. Un autre parent demande : « Et si la mairie avait d'abord retiré $30\\,\\%$, avant la hausse de $5\\,\\%$ ? » Démontrer que la famille paierait la même somme, quel que soit le prix de départ.
4. Dans une école voisine, le prix du séjour après une hausse de $4\\,\\%$ est de $234$ €. Quel était le prix avant la hausse ?
5. Pour une autre sortie, le coût total de $900$ € est partagé entre la mairie, l'école et les familles dans le ratio $5 : 3 : 2$. Calculer la part de chacun.`,
      solution: `**1.** Prix en 2026 : $240 \\times 1{,}05 = 252$ €. La mairie prend en charge $30\\,\\%$ de ce prix ; il reste $70\\,\\%$ à payer : $252 \\times 0{,}7 = 176{,}40$ €. Une famille paie $176{,}40$ €.

**2. a)** $\\dfrac{176{,}40}{240} = 0{,}735$. La famille paie $73{,}5\\,\\%$ du prix de 2025. La baisse est donc de $26{,}5\\,\\%$ (car $100 - 73{,}5 = 26{,}5$), et non de $25\\,\\%$.

**b)** Le parent combine deux pourcentages qui ne portent pas sur la même somme. Les $5\\,\\%$ sont calculés sur $240$ €, les $30\\,\\%$ sur $252$ €. Pour enchaîner deux évolutions, il faut multiplier les coefficients : $1{,}05 \\times 0{,}7 = 0{,}735$.

**3.** Notons $p$ le prix de départ. Dans l'ordre de l'énoncé, la famille paie $p \\times 1{,}05 \\times 0{,}7$. Dans l'autre ordre, elle paie $p \\times 0{,}7 \\times 1{,}05$. L'ordre des facteurs ne change pas un produit : dans les deux cas, on obtient $0{,}735p$. La somme est la même, quel que soit $p$.

**4.** Notons $x$ le prix avant la hausse, en euros. Augmenter de $4\\,\\%$, c'est multiplier par $1{,}04$ : $1{,}04x = 234$, donc $x = 234 \\div 1{,}04 = 225$. Le prix était de $225$ €. Contrôle : $4\\,\\%$ de $225$ € font $9$ €, et $225 + 9 = 234$.

**5.** Il y a $5 + 3 + 2 = 10$ parts égales de $900 \\div 10 = 90$ €. La mairie paie $5 \\times 90 = 450$ €, l'école $3 \\times 90 = 270$ € et les familles $2 \\times 90 = 180$ €. Contrôle : $450 + 270 + 180 = 900$.

**Erreur fréquente.** À la question 4, retirer $4\\,\\%$ de $234$ € : on trouve $224{,}64$ €, car les $4\\,\\%$ doivent être pris sur le prix de départ.`
    },
    {
      id: "crpe-05-ds-04",
      title: "Sortie à vélo jusqu'à la réserve naturelle",
      difficulty: 3,
      points: 6,
      statement: `Une classe de CM2 se rend à vélo dans une réserve naturelle située à $18$ km de l'école. Elle part à $9$ h. L'aller dure $1$ h $12$ min. La visite dure $45$ min. Au retour, par le même chemin, la classe roule à $12$ km/h de moyenne.

1. On étudie le trajet aller.
   a) Écrire $1$ h $12$ min en heures, sous forme décimale.
   b) Calculer la vitesse moyenne à l'aller.
2. À quelle heure la classe rentre-t-elle à l'école ?
3. On étudie l'ensemble du trajet à vélo, sans compter la visite.
   a) Calculer la vitesse moyenne. Arrondir au dixième.
   b) Un élève propose de calculer $\\dfrac{15 + 12}{2}$. Pourquoi ce calcul ne donne-t-il pas la bonne réponse ?
4. Sur la route, une voiture roule à $50$ km/h.
   a) Quelle distance parcourt-elle en une seconde ? Arrondir au dixième de mètre.
   b) Il faut environ une seconde à un conducteur pour réagir. Quelle distance supplémentaire parcourt-il pendant ce temps s'il roule à $80$ km/h au lieu de $50$ km/h ? Arrondir au dixième de mètre.
5. L'année prochaine, la classe voudrait partir à $9$ h, garder la même durée de visite et être rentrée à midi exactement, en roulant à la même vitesse moyenne à l'aller et au retour. Quelle devrait être cette vitesse ?`,
      solution: `**1. a)** $12$ min représentent $\\dfrac{12}{60} = 0{,}2$ h. Donc $1$ h $12$ min $= 1{,}2$ h.

**b)** $v = \\dfrac{18}{1{,}2} = 15$. La vitesse moyenne à l'aller est $15$ km/h.

**2.** Le retour dure $\\dfrac{18}{12} = 1{,}5$ h, soit $1$ h $30$ min.
• Arrivée à la réserve : $1$ h $12$ min après $9$ h, soit $10$ h $12$.
• Départ de la réserve : $45$ min plus tard, soit $10$ h $57$.
• Retour à l'école : $1$ h $30$ min plus tard, soit $12$ h $27$.

La classe rentre à $12$ h $27$.

**3. a)** La classe parcourt $2 \\times 18 = 36$ km en $1{,}2 + 1{,}5 = 2{,}7$ h. La vitesse moyenne est $36 \\div 2{,}7 \\approx 13{,}3$ km/h.

**b)** Ce calcul donne $13{,}5$ km/h. Il accorde la même importance aux deux vitesses. Or la classe roule plus longtemps à $12$ km/h ($1{,}5$ h) qu'à $15$ km/h ($1{,}2$ h) : la vitesse moyenne est plus proche de $12$ que de $15$. Il faut diviser la distance totale par la durée totale.

**4. a)** $50$ km/h, c'est $50\\,000$ m en $3\\,600$ s. En une seconde : $50\\,000 \\div 3\\,600 \\approx 13{,}9$ m.

**b)** À $80$ km/h, la voiture parcourt $80\\,000$ m en $3\\,600$ s. La différence est de $30\\,000$ m en $3\\,600$ s, soit $30\\,000 \\div 3\\,600 \\approx 8{,}3$ m en une seconde. Le conducteur parcourt environ $8{,}3$ m de plus avant même de freiner.

**5.** De $9$ h à midi, il s'écoule $3$ h. On retire la visite : il reste $3$ h $- 45$ min $= 2$ h $15$ min, soit $2{,}25$ h de vélo. La vitesse devrait être $36 \\div 2{,}25 = 16$ km/h.

**Erreur fréquente.** Écrire $1$ h $12$ min $= 1{,}12$ h : une heure compte $60$ minutes, pas $100$.`
    },
    {
      id: "crpe-05-ds-05",
      title: "Réduire la facture d'énergie de l'école",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Une école veut réduire sa consommation d'électricité et de chauffage. On rappelle que l'énergie consommée par un appareil, en kilowattheures (kWh), est égale à sa puissance en kilowatts (kW) multipliée par la durée d'utilisation en heures.

**Partie A. L'éclairage**

Une salle de classe est éclairée par $12$ tubes fluorescents de $58$ W, allumés $6$ heures par jour pendant $140$ jours. On envisage de les remplacer par $12$ tubes à LED de $24$ W.

1. Calculer l'énergie consommée en un an par les anciens tubes, puis par les nouveaux.
2. Le kilowattheure coûte $0{,}25$ €. Quelle économie réalise-t-on en un an pour cette salle ?
3. Un tube à LED coûte $18$ €. Au cours de quelle année d'utilisation l'achat est-il remboursé par les économies ?
4. On compare les deux consommations.
   a) Calculer le pourcentage de réduction de la consommation. Arrondir à l'unité.
   b) Démontrer que ce pourcentage ne dépend ni du nombre de tubes, ni de la durée d'éclairage.

**Partie B. Le chauffage**

La consommation annuelle de chauffage est de $45\\,000$ kWh. On admet que chaque degré en moins réduit de $7\\,\\%$ la consommation précédente.

5. Calculer la consommation si l'on baisse la température de $1$ °C.
6. Le directeur affirme : « En baissant de $2$ °C, on économisera $14\\,\\%$. » A-t-il raison ? Justifier.
7. À partir de combien de degrés entiers en moins l'économie dépasse-t-elle $20\\,\\%$ ?`,
      solution: `**1.** $58$ W $= 0{,}058$ kW et $24$ W $= 0{,}024$ kW. La durée d'éclairage est $6 \\times 140 = 840$ h.
Anciens tubes : $12 \\times 0{,}058 \\times 840 = 584{,}64$ kWh. Nouveaux tubes : $12 \\times 0{,}024 \\times 840 = 241{,}92$ kWh.

**2.** L'énergie économisée est $584{,}64 - 241{,}92 = 342{,}72$ kWh, soit $342{,}72 \\times 0{,}25 = 85{,}68$ € par an.

**3.** L'achat coûte $12 \\times 18 = 216$ €. Après $2$ ans, on a économisé $2 \\times 85{,}68 = 171{,}36$ € ; après $3$ ans, $3 \\times 85{,}68 = 257{,}04$ €. L'achat est remboursé au cours de la troisième année.

**4. a)** $\\dfrac{342{,}72}{584{,}64} \\approx 0{,}586$. La consommation est réduite d'environ $59\\,\\%$.

**b)** Notons $n$ le nombre de tubes et $t$ la durée, en heures. L'ancienne consommation est $n \\times 0{,}058 \\times t$, et l'économie est $n \\times (0{,}058 - 0{,}024) \\times t$. Le quotient est
$$\\frac{n \\times 0{,}034 \\times t}{n \\times 0{,}058 \\times t} = \\frac{0{,}034}{0{,}058} = \\frac{17}{29}.$$
Les facteurs $n$ et $t$ se simplifient : la réduction, $\\dfrac{17}{29} \\approx 59\\,\\%$, ne dépend que des puissances.

**5.** Réduire de $7\\,\\%$, c'est multiplier par $0{,}93$ : $45\\,000 \\times 0{,}93 = 41\\,850$ kWh.

**6.** Deux baisses successives de $7\\,\\%$ reviennent à multiplier par $0{,}93^2 = 0{,}8649$. L'économie est $1 - 0{,}8649 = 0{,}1351$, soit $13{,}51\\,\\%$. Le directeur n'a pas raison, même si l'écart est faible : la seconde baisse porte sur une consommation déjà réduite. La consommation serait de $45\\,000 \\times 0{,}8649 = 38\\,920{,}5$ kWh.

**7.** On veut un coefficient inférieur à $0{,}8$. On calcule $0{,}93^3 \\approx 0{,}804$ et $0{,}93^4 \\approx 0{,}748$. Avec $3$ °C de moins, l'économie est d'environ $19{,}6\\,\\%$ ; avec $4$ °C de moins, d'environ $25{,}2\\,\\%$. L'économie dépasse $20\\,\\%$ à partir de $4$ °C de moins.

**Erreur fréquente.** Garder la puissance en watts : l'énergie serait alors en wattheures, et le nombre obtenu mille fois trop grand pour un prix donné par kilowattheure.`
    }
  ],
  "crpe-06": [
    {
      id: "crpe-06-ds-01",
      title: "La cuve du potager",
      difficulty: 1,
      points: 4,
      statement: `Pour arroser le potager de l'école, on utilise une cuve remplie d'eau de pluie. On ouvre le robinet. Le volume d'eau restant dans la cuve, en litres, après $t$ minutes est donné par la fonction $V$ définie par
$$V(t) = 300 - 12t.$$

1. Calculer $V(0)$ et $V(10)$. Donner la signification de chacun de ces résultats.
2. Déterminer l'antécédent de $60$ par $V$. Donner la signification du résultat.
3. Au bout de combien de temps la cuve est-elle vide ? En déduire pour quelles valeurs de $t$ la formule a un sens.
4. On interprète maintenant la formule.
   a) Quelle est la nature de la fonction $V$ ? Que représentent, dans la situation, les nombres $300$ et $-12$ ?
   b) Le volume d'eau restant est-il proportionnel à la durée ? Justifier.`,
      solution: `**1.** $V(0) = 300 - 12 \\times 0 = 300$ : au départ, la cuve contient $300$ L.
$V(10) = 300 - 12 \\times 10 = 180$ : après $10$ minutes, il reste $180$ L.

**2.** On cherche $t$ tel que $300 - 12t = 60$. On obtient $12t = 240$, donc $t = 20$. L'antécédent de $60$ est $20$ : il reste $60$ L au bout de $20$ minutes.

**3.** La cuve est vide quand $300 - 12t = 0$, soit $t = 300 \\div 12 = 25$. Elle est vide au bout de $25$ minutes. La formule n'a de sens que pour $0 \\leq t \\leq 25$ : ensuite, elle donnerait un volume négatif.

**4. a)** $V(t) = -12t + 300$ : $V$ est une fonction affine. $300$ est le volume de départ, en litres. Le coefficient $-12$ indique que le volume diminue de $12$ L par minute : le débit du robinet est $12$ L/min.

**b)** Non. Au bout de $10$ minutes, il reste $180$ L ; au bout de $20$ minutes, il en reste $60$. La durée a doublé, mais le volume restant n'a pas doublé. On peut aussi remarquer que $V(0)$ n'est pas nul.

**Remarque.** Le volume d'eau **écoulé**, $12t$, est proportionnel à la durée.`
    },
    {
      id: "crpe-06-ds-02",
      title: "Vrai ou faux : images, antécédents et courbes",
      difficulty: 2,
      points: 5,
      statement: `On considère les fonctions $f$ et $g$ définies par $f(x) = -2x + 3$ et $g(x) = x^2$. Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « L'image de $-4$ par $f$ est $-5$. »
2. « Le point de coordonnées $(5 ; -7)$ appartient à la représentation graphique de $f$. »
3. « Le nombre $9$ a un seul antécédent par $g$. »
4. « Pour tout nombre $x$, on a $f(2x) = 2 \\times f(x)$. »
5. « Les représentations graphiques de $f$ et de $g$ ont en commun les points d'abscisses $1$ et $-3$. »`,
      solution: `**1. Faux.** $f(-4) = -2 \\times (-4) + 3 = 8 + 3 = 11$. L'image de $-4$ est $11$.

**2. Vrai.** $f(5) = -2 \\times 5 + 3 = -7$. Le point $(5 ; -7)$ est donc sur la représentation graphique de $f$.

**3. Faux.** $g(3) = 9$ et $g(-3) = 9$. Le nombre $9$ a deux antécédents : $3$ et $-3$.

**4. Faux.** Pour $x = 1$ : $f(2 \\times 1) = f(2) = -1$, mais $2 \\times f(1) = 2 \\times 1 = 2$. Cette propriété est celle des fonctions linéaires ; $f$ est affine, mais elle n'est pas linéaire, car $f(0) = 3$.

**5. Vrai.** On compare les images. $f(1) = 1$ et $g(1) = 1$ : le point $(1 ; 1)$ est commun aux deux courbes. $f(-3) = 6 + 3 = 9$ et $g(-3) = 9$ : le point $(-3 ; 9)$ est commun aux deux courbes.

**Remarque.** Ce sont les seuls points communs : l'équation $x^2 = -2x + 3$ équivaut à $x^2 + 2x - 3 = 0$, soit $(x - 1)(x + 3) = 0$.

**Erreur fréquente.** Pour l'affirmation 1, calculer $-2 \\times 4 + 3 = -5$ en oubliant le signe de $-4$.`
    },
    {
      id: "crpe-06-ds-03",
      title: "Trois tarifs pour la piscine",
      difficulty: 3,
      points: 6,
      statement: `La piscine municipale propose trois tarifs pour la saison :

• tarif A : $4$ € par séance ;
• tarif B : un abonnement de $30$ €, puis $2$ € par séance ;
• tarif C : un forfait de $75$ €, quel que soit le nombre de séances.

On note $x$ le nombre de séances, et $A(x)$, $B(x)$ et $C(x)$ les prix à payer, en euros. Le graphique représente ces trois fonctions.

<svg class="geo-svg-figure" viewBox="0 0 356 306" width="356" height="306" style="width:100%; max-width:356px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Repère : nombre de séances en abscisse, prix en euros en ordonnée. La droite d1 passe par l’origine et par le point (15 ; 60). La droite d2 part de (0 ; 30) et passe par (15 ; 60). La droite d3 est horizontale, à la hauteur 75." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="38" y1="266" x2="38" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="93" y1="266" x2="93" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="93" y="283" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">5</text><line x1="148" y1="266" x2="148" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="148" y="283" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">10</text><line x1="203" y1="266" x2="203" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="203" y="283" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">15</text><line x1="258" y1="266" x2="258" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="258" y="283" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">20</text><line x1="313" y1="266" x2="313" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="313" y="283" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">25</text><line x1="38" y1="266" x2="324" y2="266" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="270.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><line x1="38" y1="241" x2="324" y2="241" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="245.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">10</text><line x1="38" y1="216" x2="324" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="220.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">20</text><line x1="38" y1="191" x2="324" y2="191" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="195.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">30</text><line x1="38" y1="166" x2="324" y2="166" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="170.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">40</text><line x1="38" y1="141" x2="324" y2="141" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="145.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">50</text><line x1="38" y1="116" x2="324" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="120.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">60</text><line x1="38" y1="91" x2="324" y2="91" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="95.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">70</text><line x1="38" y1="66" x2="324" y2="66" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="70.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">80</text><line x1="38" y1="41" x2="324" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="45.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">90</text><line x1="38" y1="266" x2="324" y2="266" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="38" y1="266" x2="38" y2="41" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="324" y="301" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">nombre de séances</text><text x="12" y="27" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13">prix (€)</text><line x1="38" y1="266" x2="285.5" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="38" y1="191" x2="324" y2="61" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="38" y1="78.5" x2="324" y2="78.5" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><text x="281.5" y="32" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-weight="700">d<tspan font-size="13" dy="3">1</tspan></text><text x="329" y="62" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-weight="700">d<tspan font-size="13" dy="3">2</tspan></text><text x="329" y="85.5" fill="var(--fig-vert, #047857)" text-anchor="start" font-weight="700">d<tspan font-size="13" dy="3">3</tspan></text></g></svg>

1. Exprimer $A(x)$, $B(x)$ et $C(x)$ en fonction de $x$.
2. Associer chacune des droites $d_1$, $d_2$ et $d_3$ à un tarif. Justifier.
3. L'un des tarifs traduit-il une situation de proportionnalité ? Lequel, et pourquoi ?
4. On compare les tarifs A et B.
   a) Lire sur le graphique le nombre de séances pour lequel ils donnent le même prix.
   b) Retrouver ce résultat par le calcul.
5. Déterminer, selon le nombre de séances, le tarif le plus avantageux.
6. Une nageuse dispose de $64$ €. Combien de séances peut-elle faire au maximum ? Quel tarif doit-elle choisir ?`,
      solution: `**1.** $A(x) = 4x$ ; $B(x) = 2x + 30$ ; $C(x) = 75$.

**2.** La droite $d_1$ passe par l'origine : pour $0$ séance, on ne paie rien. C'est le tarif A.
La droite $d_2$ coupe l'axe vertical en $30$ : c'est le tarif B, avec son abonnement de $30$ €.
La droite $d_3$ est horizontale : le prix ne dépend pas du nombre de séances. C'est le tarif C.

**3.** Oui, le tarif A. $A(x) = 4x$ est une fonction linéaire : le prix est proportionnel au nombre de séances, et le coefficient est $4$. Les droites $d_2$ et $d_3$ ne passent pas par l'origine : les tarifs B et C ne sont pas proportionnels.

**4. a)** Les droites $d_1$ et $d_2$ se coupent au point d'abscisse $15$, à la hauteur $60$ : pour $15$ séances, les deux tarifs donnent $60$ €.

**b)** $4x = 2x + 30$ équivaut à $2x = 30$, soit $x = 15$. Le prix est alors $4 \\times 15 = 60$ €.

**5.** On compare les tarifs deux à deux.

• A est moins cher que B si $4x < 2x + 30$, soit $x < 15$.
• B est moins cher que C si $2x + 30 < 75$, soit $2x < 45$, donc $x < 22{,}5$.

Le nombre de séances est un entier. On conclut :

• moins de $15$ séances : le tarif A est le plus avantageux ;
• $15$ séances : les tarifs A et B sont à égalité ;
• de $16$ à $22$ séances : le tarif B est le plus avantageux ;
• $23$ séances ou plus : le tarif C est le plus avantageux.

**6.** Tarif A : $64 \\div 4 = 16$ séances. Tarif B : $2x + 30 \\leq 64$ donne $x \\leq 17$, soit $17$ séances. Le tarif C coûte $75$ €, c'est trop. Elle peut faire au maximum $17$ séances, avec le tarif B.

**Erreur fréquente.** Répondre « à partir de $22{,}5$ séances » : dans ce problème, $x$ est un nombre entier.`
    },
    {
      id: "crpe-06-ds-04",
      title: "Le prix du voyage dans un tableur",
      difficulty: 3,
      points: 6,
      statement: `Une école organise un voyage. L'autocar coûte $380$ €, quel que soit le nombre d'élèves. L'entrée du parc coûte $7{,}50$ € par élève. Une enseignante prépare la feuille de calcul suivante.

| | A | B | C | D | E |
|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | Élèves | Coût total (€) | Prix par élève (€) | Autocar (€) | Entrée (€) |
| **2** | $25$ | | | $380$ | $7{,}5$ |
| **3** | $40$ | | | | |
| **4** | $50$ | | | | |

1. Dans la cellule B2, elle écrit la formule \`=$D$2+A2*$E$2\`, puis elle la recopie vers le bas.
   a) Quelle formule obtient-on dans la cellule B3 ?
   b) Quel nombre afficherait la cellule B3 si elle avait écrit \`=D2+A2*E2\` avant de recopier ? Expliquer.
2. Quelle formule peut-elle écrire dans la cellule C2, avant de la recopier vers le bas ?
3. Calculer les valeurs affichées dans les cellules B2 à B4 et C2 à C4.
4. On note $x$ le nombre d'élèves et $f(x)$ le coût total. Exprimer $f(x)$ et donner la nature de la fonction $f$.
5. Un parent affirme : « Le prix par élève est aussi une fonction affine du nombre d'élèves. » Montrer, à l'aide des valeurs de la question 3, qu'il se trompe.
6. L'école veut que le prix par élève ne dépasse pas $16$ €. Combien d'élèves au moins doivent participer ?`,
      solution: `**1. a)** Les références écrites avec des signes dollar ne changent pas ; A2 devient A3. On obtient \`=$D$2+A3*$E$2\`.

**b)** Sans les signes dollar, la formule recopiée en B3 serait \`=D3+A3*E3\`. Les cellules D3 et E3 sont vides : le tableur les compte pour $0$. La cellule B3 afficherait $0 + 40 \\times 0 = 0$.

**2.** En C2 : \`=B2/A2\`, soit le coût total divisé par le nombre d'élèves.

**3.** Par exemple, en B2 : $380 + 25 \\times 7{,}5 = 567{,}50$ et en C2 : $567{,}50 \\div 25 = 22{,}70$.

| Élèves | $25$ | $40$ | $50$ |
|:---|:---:|:---:|:---:|
| Coût total (€) | $567{,}50$ | $680$ | $755$ |
| Prix par élève (€) | $22{,}70$ | $17$ | $15{,}10$ |

**4.** $f(x) = 7{,}5x + 380$. C'est une fonction affine, de coefficient directeur $7{,}5$, avec $f(0) = 380$.

**5.** Si le prix par élève était une fonction affine, chaque élève supplémentaire ferait toujours varier ce prix de la même somme.
De $25$ à $40$ élèves, le prix baisse de $22{,}70 - 17 = 5{,}70$ € pour $15$ élèves de plus, soit $5{,}70 \\div 15 = 0{,}38$ € par élève supplémentaire.
De $40$ à $50$ élèves, il baisse de $17 - 15{,}10 = 1{,}90$ € pour $10$ élèves de plus, soit $1{,}90 \\div 10 = 0{,}19$ € par élève supplémentaire.
Ces deux variations sont différentes : ce n'est pas une fonction affine.

**6.** Le nombre d'élèves $x$ est strictement positif. Le prix par élève ne dépasse pas $16$ € si le coût total ne dépasse pas $16x$ :
$$\\begin{aligned} 7{,}5x + 380 &\\leq 16x \\\\ 380 &\\leq 8{,}5x \\\\ x &\\geq \\frac{380}{8{,}5} \\end{aligned}$$
Or $380 \\div 8{,}5 \\approx 44{,}7$. Il faut au moins $45$ élèves. Contrôle : avec $44$ élèves, chacun paie environ $16{,}14$ € ; avec $45$ élèves, environ $15{,}94$ €.

**Erreur fréquente.** Oublier le signe \`=\` au début d'une formule : le tableur affiche alors le texte, sans rien calculer.`
    },
    {
      id: "crpe-06-ds-05",
      title: "L'enclos des poules",
      difficulty: 4,
      points: 8,
      statement: `Une école veut installer un enclos rectangulaire pour ses poules, contre le mur de la cour. Le mur forme un côté ; le grillage ferme les trois autres. On dispose de $20$ m de grillage, que l'on utilise entièrement. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur.

<svg class="geo-svg-figure" viewBox="0 0 324 150" width="324" height="150" style="width:100%; max-width:324px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Enclos rectangulaire vu de dessus. Le mur forme le côté du haut. Le grillage forme les trois autres côtés ; les deux côtés perpendiculaires au mur ont pour longueur x." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="20" y="14" width="260" height="16" fill="var(--text-muted, #64748b)" fill-opacity="0.45" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="60" y="30" width="180" height="90" fill="var(--fig-vert, #047857)" fill-opacity="0.14" stroke="none"/><line x1="60" y1="30" x2="60" y2="120" stroke="var(--fig-vert, #047857)" stroke-width="2.6" stroke-dasharray="7 4"/><line x1="240" y1="30" x2="240" y2="120" stroke="var(--fig-vert, #047857)" stroke-width="2.6" stroke-dasharray="7 4"/><line x1="60" y1="120" x2="240" y2="120" stroke="var(--fig-vert, #047857)" stroke-width="2.6" stroke-dasharray="7 4"/><text x="290" y="27" fill="var(--text-main, #0f172a)" text-anchor="start">mur</text><text x="150" y="80" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">enclos</text><text x="44" y="80" fill="var(--text-main, #0f172a)" text-anchor="middle" font-style="italic" font-weight="700">x</text><text x="256" y="80" fill="var(--text-main, #0f172a)" text-anchor="middle" font-style="italic" font-weight="700">x</text><text x="150" y="140" fill="var(--fig-vert, #047857)" text-anchor="middle">grillage</text></g></svg>

1. Dans cette question, $x = 3$. Calculer les dimensions de l'enclos, puis son aire.
2. On revient au cas général.
   a) Exprimer, en fonction de $x$, la longueur du côté parallèle au mur.
   b) Entre quelles valeurs $x$ peut-il varier ?
   c) Montrer que l'aire de l'enclos, en m², est donnée par $A(x) = 20x - 2x^2$. La fonction $A$ est-elle affine ?
3. La courbe de la fonction $A$ est tracée ci-dessous.
   a) Lire sur le graphique les antécédents de $32$ par la fonction $A$. Vérifier par le calcul.
   b) Quelle semble être l'aire maximale de l'enclos ? Pour quelle valeur de $x$ ?

<svg class="geo-svg-figure" viewBox="0 0 336 302" width="336" height="302" style="width:100%; max-width:336px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction A pour x entre 0 et 10. Elle part de 0, passe par (2 ; 32), atteint son point le plus haut en (5 ; 50), passe par (8 ; 32) et revient à 0 pour x égal à 10. Les lignes horizontales fines sont espacées de 2 m²." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="38" y1="262" x2="318" y2="262" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="254" x2="318" y2="254" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="246" x2="318" y2="246" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="238" x2="318" y2="238" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="230" x2="318" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="222" x2="318" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="214" x2="318" y2="214" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="206" x2="318" y2="206" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="198" x2="318" y2="198" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="190" x2="318" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="182" x2="318" y2="182" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="174" x2="318" y2="174" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="166" x2="318" y2="166" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="158" x2="318" y2="158" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="150" x2="318" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="142" x2="318" y2="142" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="134" x2="318" y2="134" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="126" x2="318" y2="126" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="118" x2="318" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="110" x2="318" y2="110" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="102" x2="318" y2="102" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="94" x2="318" y2="94" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="86" x2="318" y2="86" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="78" x2="318" y2="78" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="70" x2="318" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="62" x2="318" y2="62" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="54" x2="318" y2="54" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="46" x2="318" y2="46" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="38" x2="318" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="38" y1="262" x2="38" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><line x1="66" y1="262" x2="66" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="66" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text><line x1="94" y1="262" x2="94" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="94" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">2</text><line x1="122" y1="262" x2="122" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="122" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">3</text><line x1="150" y1="262" x2="150" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="150" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">4</text><line x1="178" y1="262" x2="178" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="178" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">5</text><line x1="206" y1="262" x2="206" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="206" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">6</text><line x1="234" y1="262" x2="234" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="234" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">7</text><line x1="262" y1="262" x2="262" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="262" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">8</text><line x1="290" y1="262" x2="290" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="290" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">9</text><line x1="318" y1="262" x2="318" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="318" y="279" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">10</text><line x1="38" y1="262" x2="318" y2="262" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="266.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><line x1="38" y1="222" x2="318" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="226.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">10</text><line x1="38" y1="182" x2="318" y2="182" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="186.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">20</text><line x1="38" y1="142" x2="318" y2="142" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="146.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">30</text><line x1="38" y1="102" x2="318" y2="102" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="106.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">40</text><line x1="38" y1="62" x2="318" y2="62" stroke="var(--text-muted, #64748b)" stroke-width="0.7"/><text x="31" y="66.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">50</text><line x1="38" y1="262" x2="318" y2="262" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="38" y1="262" x2="38" y2="38" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="318" y="297" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">x (m)</text><text x="12" y="24" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13">aire (m²)</text><path d="M38 262 L40.8 254.1 L43.6 246.3 L46.4 238.7 L49.2 231.3 L52 224 L54.8 216.9 L57.6 209.9 L60.4 203.1 L63.2 196.5 L66 190 L68.8 183.7 L71.6 177.5 L74.4 171.5 L77.2 165.7 L80 160 L82.8 154.5 L85.6 149.1 L88.4 143.9 L91.2 138.9 L94 134 L96.8 129.3 L99.6 124.7 L102.4 120.3 L105.2 116.1 L108 112 L110.8 108.1 L113.6 104.3 L116.4 100.7 L119.2 97.3 L122 94 L124.8 90.9 L127.6 87.9 L130.4 85.1 L133.2 82.5 L136 80 L138.8 77.7 L141.6 75.5 L144.4 73.5 L147.2 71.7 L150 70 L152.8 68.5 L155.6 67.1 L158.4 65.9 L161.2 64.9 L164 64 L166.8 63.3 L169.6 62.7 L172.4 62.3 L175.2 62.1 L178 62 L180.8 62.1 L183.6 62.3 L186.4 62.7 L189.2 63.3 L192 64 L194.8 64.9 L197.6 65.9 L200.4 67.1 L203.2 68.5 L206 70 L208.8 71.7 L211.6 73.5 L214.4 75.5 L217.2 77.7 L220 80 L222.8 82.5 L225.6 85.1 L228.4 87.9 L231.2 90.9 L234 94 L236.8 97.3 L239.6 100.7 L242.4 104.3 L245.2 108.1 L248 112 L250.8 116.1 L253.6 120.3 L256.4 124.7 L259.2 129.3 L262 134 L264.8 138.9 L267.6 143.9 L270.4 149.1 L273.2 154.5 L276 160 L278.8 165.7 L281.6 171.5 L284.4 177.5 L287.2 183.7 L290 190 L292.8 196.5 L295.6 203.1 L298.4 209.9 L301.2 216.9 L304 224 L306.8 231.3 L309.6 238.7 L312.4 246.3 L315.2 254.1 L318 262" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/></g></svg>

4. On cherche à prouver ce que montre le graphique.
   a) Démontrer que, pour tout $x$, on a $A(x) = 50 - 2(x - 5)^2$.
   b) En déduire que l'aire de l'enclos ne peut pas dépasser $50$ m², et préciser les dimensions de l'enclos le plus grand.
5. On prévoit au moins $4$ m² par poule. Combien de poules l'école peut-elle accueillir au maximum ?`,
      solution: `**1.** Les deux côtés perpendiculaires au mur utilisent $2 \\times 3 = 6$ m de grillage. Il reste $20 - 6 = 14$ m pour le troisième côté. L'enclos mesure $3$ m sur $14$ m ; son aire est $3 \\times 14 = 42$ m².

**2. a)** Le côté parallèle au mur mesure $20 - 2x$ mètres.

**b)** Les deux dimensions sont strictement positives : $x > 0$ et $20 - 2x > 0$, soit $x < 10$. Donc $0 < x < 10$.

**c)** $A(x) = x \\times (20 - 2x) = 20x - 2x^2$. La fonction $A$ n'est pas affine : sa courbe n'est pas une droite, à cause du terme en $x^2$.

**3. a)** La droite horizontale à la hauteur $32$ coupe la courbe aux points d'abscisses $2$ et $8$. On vérifie : $A(2) = 40 - 8 = 32$ et $A(8) = 160 - 128 = 32$. Les antécédents de $32$ sont $2$ et $8$.

**b)** L'aire maximale semble être $50$ m², atteinte pour $x = 5$.

**4. a)** On développe :
$$\\begin{aligned} 50 - 2(x - 5)^2 &= 50 - 2(x^2 - 10x + 25) \\\\ &= 50 - 2x^2 + 20x - 50 \\\\ &= 20x - 2x^2 = A(x). \\end{aligned}$$

**b)** Un carré est toujours positif ou nul : $(x - 5)^2 \\geq 0$. On retire donc à $50$ un nombre positif ou nul, et $A(x) \\leq 50$.
L'aire vaut $50$ m² lorsque $(x - 5)^2 = 0$, c'est-à-dire pour $x = 5$ seulement. Le côté parallèle au mur mesure alors $20 - 10 = 10$ m : l'enclos le plus grand mesure $5$ m sur $10$ m.

**5.** Avec l'aire maximale, $50 \\div 4 = 12{,}5$. L'école peut accueillir au maximum $12$ poules.

**Erreur fréquente.** Affirmer que le maximum est $50$ parce qu'on le voit sur le graphique. Une lecture donne une conjecture ; seule la question 4 la démontre.`
    }
  ],
  "crpe-07": [
    {
      id: "crpe-07-ds-01",
      title: "Les livres empruntés à la bibliothèque",
      difficulty: 1,
      points: 4,
      statement: `Une enseignante note le nombre de livres empruntés pendant un mois par chacun de ses élèves.

| Nombre de livres | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Nombre d'élèves | $2$ | $5$ | $8$ | $6$ | $3$ | $1$ |

1. Combien y a-t-il d'élèves dans cette classe ? Combien de livres ont été empruntés en tout ?
2. Calculer le nombre moyen de livres empruntés par élève.
3. Déterminer la médiane et l'étendue de cette série. Donner la signification de la médiane.
4. Quel pourcentage des élèves a emprunté au moins $3$ livres ?
5. Un élève calcule $\\dfrac{0 + 1 + 2 + 3 + 4 + 5}{6} = 2{,}5$ et annonce que c'est la moyenne. Expliquer son erreur.`,
      solution: `**1.** $2 + 5 + 8 + 6 + 3 + 1 = 25$ : il y a $25$ élèves.
Le nombre de livres empruntés est
$$2 \\times 0 + 5 \\times 1 + 8 \\times 2 + 6 \\times 3 + 3 \\times 4 + 1 \\times 5 = 56.$$

**2.** $56 \\div 25 = 2{,}24$. Les élèves ont emprunté en moyenne $2{,}24$ livres chacun.

**3.** L'effectif est $25$, impair : la médiane est la $13$e valeur de la série rangée. Les effectifs cumulés sont $2$, $7$, $15$, $21$, $24$, $25$. La $13$e valeur est donc $2$.
La médiane est $2$ : au moins la moitié des élèves ont emprunté $2$ livres ou moins, et au moins la moitié en ont emprunté $2$ ou plus.
L'étendue est $5 - 0 = 5$ livres.

**4.** $6 + 3 + 1 = 10$ élèves ont emprunté au moins $3$ livres. $\\dfrac{10}{25} = 0{,}4$ : cela représente $40\\,\\%$ de la classe.

**5.** L'élève fait la moyenne des valeurs possibles sans tenir compte des effectifs. Or il y a, par exemple, $8$ élèves qui ont emprunté $2$ livres et un seul qui en a emprunté $5$. Il faut compter chaque valeur autant de fois qu'elle apparaît.`
    },
    {
      id: "crpe-07-ds-02",
      title: "Vrai ou faux : statistiques et probabilités",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Si l'on ajoute $2$ points à toutes les notes d'un devoir, la moyenne et la médiane augmentent de $2$ points, et l'étendue ne change pas. »
2. « Une classe de $10$ élèves a $11$ de moyenne et une classe de $20$ élèves a $14$ de moyenne. La moyenne des $30$ élèves est $12{,}5$. »
3. « Cinq notes entières sur $20$ peuvent avoir une moyenne de $12$ et une médiane de $8$. »
4. « On lance deux pièces équilibrées. La probabilité d'obtenir une fois pile et une fois face est $\\dfrac{1}{3}$. »
5. « Si un événement a pour probabilité $0{,}2$ et un autre $0{,}5$, alors la probabilité que l'un ou l'autre se réalise est toujours $0{,}7$. »`,
      solution: `**1. Vrai.** Notons $N$ le nombre de notes et $S$ leur somme. La nouvelle somme est $S + 2N$, donc la nouvelle moyenne est $\\dfrac{S + 2N}{N} = \\dfrac{S}{N} + 2$. L'ordre des notes ne change pas : la ou les notes du milieu augmentent de $2$, donc la médiane aussi. La plus grande et la plus petite note augmentent toutes deux de $2$ : leur différence reste la même.

**2. Faux.** La somme des notes est $10 \\times 11 + 20 \\times 14 = 110 + 280 = 390$. La moyenne des $30$ élèves est $390 \\div 30 = 13$. La classe la plus nombreuse compte davantage.

**3. Vrai.** Il suffit de donner un exemple : $7$ ; $8$ ; $8$ ; $18$ ; $19$. La somme est $60$, donc la moyenne est $60 \\div 5 = 12$. La troisième valeur de la série rangée est $8$ : c'est la médiane.

**4. Faux.** Les issues qui ont la même probabilité sont les quatre couples (pile ; pile), (pile ; face), (face ; pile) et (face ; face). Deux d'entre eux conviennent : la probabilité est $\\dfrac{2}{4} = \\dfrac{1}{2}$.

**5. Faux.** On n'ajoute les probabilités que si les deux événements sont incompatibles. Contre-exemple : on tire au hasard un nombre entier de $1$ à $10$. « Obtenir $1$ ou $2$ » a pour probabilité $0{,}2$ ; « obtenir $5$ ou moins » a pour probabilité $0{,}5$. Quand le premier se réalise, le second aussi : la probabilité que l'un ou l'autre se réalise est $0{,}5$.

**Erreur fréquente.** À l'affirmation 4, compter trois résultats (« deux piles », « deux faces », « une de chaque ») et croire qu'ils ont la même probabilité.`
    },
    {
      id: "crpe-07-ds-03",
      title: "Les ateliers du midi",
      difficulty: 3,
      points: 6,
      statement: `Dans une école, les $120$ élèves qui déjeunent à la cantine participent chacun à un seul atelier : chorale, échecs ou sport. Il y a $64$ filles. $50$ élèves font du sport, dont $22$ filles. $38$ élèves chantent dans la chorale, dont $26$ filles.

1. Recopier et compléter le tableau.

| | Chorale | Échecs | Sport | Total |
|:---|:---:|:---:|:---:|:---:|
| Filles | | | | |
| Garçons | | | | |
| **Total** | | | | $120$ |

2. On choisit au hasard un élève parmi les $120$. On considère les événements $F$ : « l'élève est une fille », $C$ : « l'élève chante dans la chorale » et $S$ : « l'élève fait du sport ». Calculer, sous la forme d'une fraction irréductible, la probabilité de :
   a) $F \\cap C$ ;
   b) $F \\cup C$ ;
   c) $\\overline{S}$.
3. On choisit au hasard un garçon. Quelle est la probabilité qu'il fasse du sport ? Comparer avec la même probabilité pour une fille choisie au hasard, arrondie au centième.
4. Pour un tournoi, on tire au sort deux élèves de l'atelier échecs, l'un après l'autre, sans remise.
   a) Quelle est la probabilité de tirer deux filles ?
   b) Démontrer qu'il est plus probable de tirer une fille et un garçon que de tirer deux élèves du même sexe.`,
      solution: `**1.** Il y a $120 - 64 = 56$ garçons et $120 - 50 - 38 = 32$ élèves aux échecs. On complète par différence.

| | Chorale | Échecs | Sport | Total |
|:---|:---:|:---:|:---:|:---:|
| Filles | $26$ | $16$ | $22$ | $64$ |
| Garçons | $12$ | $16$ | $28$ | $56$ |
| **Total** | $38$ | $32$ | $50$ | $120$ |

**2.** Chaque élève a la même probabilité d'être choisi.

**a)** $F \\cap C$ : « l'élève est une fille **et** chante dans la chorale ». $P(F \\cap C) = \\dfrac{26}{120} = \\dfrac{13}{60}$.

**b)** $F \\cup C$ : « l'élève est une fille **ou** chante dans la chorale ». On compte les filles et les élèves de la chorale, sans compter deux fois les $26$ filles qui chantent : $64 + 38 - 26 = 76$. Donc $P(F \\cup C) = \\dfrac{76}{120} = \\dfrac{19}{30}$.

**c)** $\\overline{S}$ : « l'élève ne fait pas de sport ». $P(\\overline{S}) = 1 - \\dfrac{50}{120} = \\dfrac{70}{120} = \\dfrac{7}{12}$.

**3.** Parmi les $56$ garçons, $28$ font du sport : la probabilité est $\\dfrac{28}{56} = \\dfrac{1}{2}$. Parmi les $64$ filles, $22$ font du sport : la probabilité est $\\dfrac{22}{64} \\approx 0{,}34$. Dans cette école, un garçon choisi au hasard a donc plus de chances de faire du sport qu'une fille choisie au hasard.

**4. a)** L'atelier compte $16$ filles et $16$ garçons. La probabilité de tirer une fille en premier est $\\dfrac{16}{32} = \\dfrac{1}{2}$. Il reste alors $15$ filles parmi $31$ élèves. Le long de ce chemin de l'arbre, on multiplie :
$$\\frac{1}{2} \\times \\frac{15}{31} = \\frac{15}{62}.$$

**b)** Les filles et les garçons sont aussi nombreux : la probabilité de tirer deux garçons est aussi $\\dfrac{15}{62}$. La probabilité de tirer deux élèves du même sexe est donc $\\dfrac{15}{62} + \\dfrac{15}{62} = \\dfrac{30}{62} = \\dfrac{15}{31}$.
L'événement contraire, « tirer une fille et un garçon », a pour probabilité $1 - \\dfrac{15}{31} = \\dfrac{16}{31}$. Comme $\\dfrac{16}{31} > \\dfrac{15}{31}$, il est plus probable.
On pouvait aussi raisonner plus vite : quel que soit le premier élève tiré, il reste $16$ élèves de l'autre sexe et seulement $15$ du même sexe.

**Erreur fréquente.** À la question 3, diviser par $120$ : on choisit parmi les garçons, l'effectif total est donc $56$.`
    },
    {
      id: "crpe-07-ds-04",
      title: "Moins de restes à la cantine",
      difficulty: 3,
      points: 6,
      statement: `Une cantine pèse chaque jour les restes de repas. Voici les masses relevées pendant $12$ jours, en kilogrammes, saisies dans les cellules B2 à B13 d'une feuille de calcul :

$14$ ; $9$ ; $12$ ; $11$ ; $18$ ; $10$ ; $13$ ; $8$ ; $12$ ; $15$ ; $11$ ; $23$.

Après une campagne contre le gaspillage, on relève de nouveau les masses pendant $12$ jours. Les deux séries sont résumées par les diagrammes suivants.

<svg class="geo-svg-figure" viewBox="0 0 344 194" width="344" height="194" style="width:100%; max-width:344px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux boîtes à moustaches sur un axe gradué en kilogrammes. Avant : minimum 8, premier quartile 10, médiane 12, troisième quartile 14, maximum 23. Après : minimum 7, premier quartile 9, médiane 10, troisième quartile 11, maximum 13." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="14" y1="24" x2="14" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="14" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">6</text><line x1="31.5" y1="24" x2="31.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="49" y1="24" x2="49" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="49" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">8</text><line x1="66.5" y1="24" x2="66.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="84" y1="24" x2="84" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="84" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">10</text><line x1="101.5" y1="24" x2="101.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="119" y1="24" x2="119" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="119" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">12</text><line x1="136.5" y1="24" x2="136.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="154" y1="24" x2="154" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="154" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">14</text><line x1="171.5" y1="24" x2="171.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="189" y1="24" x2="189" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="189" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">16</text><line x1="206.5" y1="24" x2="206.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="224" y1="24" x2="224" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="224" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">18</text><line x1="241.5" y1="24" x2="241.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="259" y1="24" x2="259" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="259" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">20</text><line x1="276.5" y1="24" x2="276.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="294" y1="24" x2="294" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="294" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">22</text><line x1="311.5" y1="24" x2="311.5" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.35"/><line x1="329" y1="24" x2="329" y2="152" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><text x="329" y="169" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">24</text><line x1="14" y1="152" x2="329" y2="152" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="329" y="187" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">masse des restes (kg)</text><line x1="49" y1="56" x2="84" y2="56" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="154" y1="56" x2="311.5" y2="56" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="49" y1="47" x2="49" y2="65" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="311.5" y1="47" x2="311.5" y2="65" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><polygon points="84,40 154,40 154,72 84,72" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.18" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="119" y1="40" x2="119" y2="72" stroke="var(--fig-rouge, #dc2626)" stroke-width="3.2"/><rect x="192.5" y="27" width="126" height="19" fill="var(--bg-card, #ffffff)" stroke="none"/><text x="255.5" y="42" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">avant</text><line x1="31.5" y1="118" x2="66.5" y2="118" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="101.5" y1="118" x2="136.5" y2="118" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="31.5" y1="109" x2="31.5" y2="127" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="136.5" y1="109" x2="136.5" y2="127" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="66.5,102 101.5,102 101.5,134 66.5,134" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><line x1="84" y1="102" x2="84" y2="134" stroke="var(--fig-bleu, #2563eb)" stroke-width="3.2"/><rect x="192.5" y="89" width="126" height="19" fill="var(--bg-card, #ffffff)" stroke="none"/><text x="255.5" y="104" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">après</text></g></svg>

1. On étudie la série relevée avant la campagne.
   a) Donner deux formules de tableur différentes qui permettent de calculer sa moyenne.
   b) Calculer cette moyenne.
2. Déterminer la médiane, le premier quartile, le troisième quartile et l'étendue de cette série. Vérifier la cohérence avec le diagramme.
3. On se demande si la valeur $23$ n'est pas une erreur de saisie : il fallait peut-être lire $17$. Sans refaire tous les calculs, indiquer l'effet qu'aurait cette correction sur la moyenne et sur la médiane.
4. Après la campagne, la moyenne est de $10$ kg. En gardant la valeur $23$ dans la première série, calculer le pourcentage de baisse de la moyenne. Arrondir à l'unité.
5. Indiquer si chacune de ces affirmations est vraie ou fausse, en justifiant.
   a) « Après la campagne, il y a eu $10$ kg de restes ou moins au moins un jour sur deux ; avant, c'était seulement un jour sur quatre. »
   b) « Avant la campagne, la moustache de droite est plus longue que tout le reste du diagramme. Elle correspond donc à la majorité des jours. »
6. Peut-on dire que les masses de restes sont devenues plus régulières ? Justifier avec deux indicateurs.`,
      solution: `**1. a)** Par exemple \`=MOYENNE(B2:B13)\` ou \`=SOMME(B2:B13)/12\`.

**b)** La somme des $12$ valeurs est $156$. La moyenne est $156 \\div 12 = 13$ kg.

**2.** On range la série : $8$ ; $9$ ; $10$ ; $11$ ; $11$ ; $12$ ; $12$ ; $13$ ; $14$ ; $15$ ; $18$ ; $23$.

• Médiane : l'effectif est pair, on prend la moyenne de la $6$e et de la $7$e valeur. Elles valent toutes les deux $12$, donc la médiane est $12$ kg.
• Premier quartile : $12 \\div 4 = 3$, c'est la $3$e valeur : $Q_1 = 10$ kg.
• Troisième quartile : $3 \\times 12 \\div 4 = 9$, c'est la $9$e valeur : $Q_3 = 14$ kg.
• Étendue : $23 - 8 = 15$ kg.

Ce sont bien les valeurs que l'on lit sur le diagramme « avant ».

**3.** La somme diminuerait de $23 - 17 = 6$, donc la moyenne diminuerait de $6 \\div 12 = 0{,}5$ : elle deviendrait $12{,}5$ kg. La médiane ne changerait pas : $17$ resterait parmi les plus grandes valeurs, et les deux valeurs du milieu seraient les mêmes.

**4.** La moyenne passe de $13$ à $10$ kg. $\\dfrac{13 - 10}{13} = \\dfrac{3}{13} \\approx 0{,}23$. La moyenne a baissé d'environ $23\\,\\%$.

**5. a) Vrai.** Après la campagne, la médiane est $10$ kg : au moins la moitié des valeurs sont inférieures ou égales à $10$. Avant, les valeurs inférieures ou égales à $10$ étaient $8$, $9$ et $10$ : $3$ jours sur $12$, soit un jour sur quatre.

**b) Faux.** La moustache va de $14$ à $23$ : elle est bien plus longue que le reste du diagramme, de $8$ à $14$. Mais chacune des quatre parties contient environ **un quart** des valeurs, quelle que soit sa longueur. Ici, seuls $3$ jours sur $12$ ont dépassé $14$ kg ($15$, $18$ et $23$). Une partie longue indique que les valeurs sont étalées, pas qu'elles sont nombreuses.

**6.** Oui. L'étendue passe de $15$ kg à $13 - 7 = 6$ kg. L'écart interquartile passe de $14 - 10 = 4$ kg à $11 - 9 = 2$ kg. Les deux indicateurs de dispersion ont diminué : les masses sont plus proches les unes des autres.

**Erreur fréquente.** Chercher la médiane dans la liste non rangée.`
    },
    {
      id: "crpe-07-ds-05",
      title: "Le jeu des deux dés à la kermesse",
      difficulty: 4,
      points: 8,
      statement: `Pour la kermesse, une classe invente un jeu. Le joueur lance deux dés équilibrés à six faces, un bleu et un rouge, puis il multiplie les deux nombres obtenus.

1. On décrit d'abord l'expérience.
   a) Combien y a-t-il de couples de résultats possibles ? Ont-ils tous la même probabilité ?
   b) Construire un tableau à double entrée donnant les produits.
2. On s'intéresse à la parité du produit.
   a) Calculer la probabilité que le produit soit impair.
   b) Expliquer ce résultat à l'aide d'une propriété de la parité, sans utiliser le tableau.
3. On s'intéresse aux multiples de $3$ et de $5$.
   a) Calculer la probabilité que le produit soit un multiple de $5$.
   b) Calculer la probabilité que le produit soit un multiple de $3$.
   c) Un élève ajoute ces deux probabilités pour obtenir celle de l'événement « le produit est un multiple de $3$ ou de $5$ ». Montrer qu'il se trompe et donner la bonne valeur.
4. Une partie coûte $1$ €. Le joueur reçoit $2{,}50$ € si le produit est un multiple de $5$, et rien sinon. On prévoit $360$ parties. Quel bénéfice la classe peut-elle espérer ?
5. Avant la fête, les élèves simulent $1\\,000$ parties avec un tableur.
   a) Quelle formule écrire dans la cellule A2 pour simuler le lancer d'un dé ? Quelle formule écrire en C2 pour obtenir le produit des nombres des cellules A2 et B2 ?
   b) Ils obtiennent $291$ multiples de $5$. Ce résultat contredit-il la question 3 ? Justifier.`,
      solution: `**1. a)** Le dé bleu a $6$ résultats possibles et, pour chacun, le dé rouge en a $6$ : il y a $6 \\times 6 = 36$ couples. Les dés sont équilibrés, donc tous les couples ont la même probabilité, $\\dfrac{1}{36}$.

**b)** Tableau des produits :

| $\\times$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| $2$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
| $3$ | $3$ | $6$ | $9$ | $12$ | $15$ | $18$ |
| $4$ | $4$ | $8$ | $12$ | $16$ | $20$ | $24$ |
| $5$ | $5$ | $10$ | $15$ | $20$ | $25$ | $30$ |
| $6$ | $6$ | $12$ | $18$ | $24$ | $30$ | $36$ |

**2. a)** Le tableau contient $9$ produits impairs : $1$, $3$, $5$, $3$, $9$, $15$, $5$, $15$ et $25$. La probabilité est $\\dfrac{9}{36} = \\dfrac{1}{4}$.

**b)** Un produit de deux entiers est impair si et seulement si les deux facteurs sont impairs : dès que l'un d'eux est pair, le produit est un multiple de $2$. Chaque dé donne un nombre impair avec la probabilité $\\dfrac{1}{2}$. La probabilité que les deux soient impairs est donc $\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}$.

**3. a)** Le nombre $5$ est premier : le produit est un multiple de $5$ si l'un au moins des dés donne $5$. Cela correspond à la ligne $5$ et à la colonne $5$ : $6 + 6 - 1 = 11$ cases. La probabilité est $\\dfrac{11}{36}$.

**b)** Le produit est un multiple de $3$ si l'un au moins des dés donne $3$ ou $6$. Sinon, chaque dé donne $1$, $2$, $4$ ou $5$ : il y a $4 \\times 4 = 16$ couples défavorables. Il reste $36 - 16 = 20$ cases favorables. La probabilité est $\\dfrac{20}{36} = \\dfrac{5}{9}$.

**c)** Les deux événements ne sont pas incompatibles : les produits $15$ et $30$ sont multiples de $3$ et de $5$. Ils occupent $4$ cases : $(3 ; 5)$, $(5 ; 3)$, $(5 ; 6)$ et $(6 ; 5)$. En ajoutant, l'élève les compte deux fois. La bonne valeur est
$$\\frac{20}{36} + \\frac{11}{36} - \\frac{4}{36} = \\frac{27}{36} = \\frac{3}{4}.$$
Contrôle : le produit n'est multiple ni de $3$ ni de $5$ si chaque dé donne $1$, $2$ ou $4$, soit $3 \\times 3 = 9$ cases sur $36$.

**4.** Sur $360$ parties, on peut espérer environ $360 \\times \\dfrac{11}{36} = 110$ parties gagnantes. La classe encaisse $360 \\times 1 = 360$ € et reverse environ $110 \\times 2{,}50 = 275$ €. Elle peut espérer un bénéfice d'environ $85$ €. Le bénéfice réel dépendra du hasard.

**5. a)** En A2 (et en B2) : \`=ALEA.ENTRE.BORNES(1;6)\`. En C2 : \`=A2*B2\`.

**b)** Non. La fréquence observée est $\\dfrac{291}{1\\,000} = 0{,}291$ et la probabilité est $\\dfrac{11}{36} \\approx 0{,}306$. Une fréquence varie d'une simulation à l'autre ; elle se stabilise autour de la probabilité quand le nombre de parties augmente. Un écart de $0{,}015$ n'a rien de surprenant.

**Erreur fréquente.** Compter $12$ cases à la question 3 a) : la case $(5 ; 5)$ est à la fois sur la ligne et sur la colonne, elle ne compte qu'une fois.`
    }
  ],
  "crpe-08": [
    {
      id: "crpe-08-ds-01",
      title: "Une matinée à la piscine",
      difficulty: 1,
      points: 4,
      statement: `Une classe se rend à la piscine en autocar. Elle quitte l'école à $8$ h $50$. Voici les durées prévues : $25$ min de trajet, $12$ min dans les vestiaires, $40$ min dans l'eau, $15$ min dans les vestiaires, puis $25$ min de trajet.

1. À quelle heure les élèves entrent-ils dans l'eau ? À quelle heure en sortent-ils ?
2. La récréation est à $10$ h $45$. La classe est-elle rentrée à cette heure-là ? Justifier.
3. Calculer la durée totale de la sortie, en heures et minutes, puis en heures sous forme décimale.
4. L'autocar est facturé $62$ € par heure pendant toute la sortie. Calculer le prix à payer.
5. Quel pourcentage de la sortie les élèves passent-ils dans l'eau ? Arrondir à l'unité.`,
      solution: `**1.** Arrivée à la piscine : $25$ min après $8$ h $50$, soit $9$ h $15$. Entrée dans l'eau : $12$ min plus tard, soit $9$ h $27$. Sortie de l'eau : $40$ min plus tard, soit $10$ h $07$.

**2.** Sortie des vestiaires : $10$ h $07 + 15$ min $= 10$ h $22$. Retour à l'école : $25$ min plus tard, soit $10$ h $47$. La classe n'est pas encore rentrée à $10$ h $45$ : elle arrive $2$ minutes après le début de la récréation.

**3.** $25 + 12 + 40 + 15 + 25 = 117$ min. Or $117 = 60 + 57$ : la sortie dure $1$ h $57$ min.
En heures : $117 \\div 60 = 1{,}95$ h. Contrôle : de $8$ h $50$ à $10$ h $47$, il s'écoule bien $1$ h $57$ min.

**4.** $1{,}95 \\times 62 = 120{,}90$. L'autocar coûte $120{,}90$ €.

**5.** $\\dfrac{40}{117} \\approx 0{,}34$. Les élèves passent environ $34\\,\\%$ de la sortie dans l'eau.

**Erreur fréquente.** Écrire $1$ h $57$ min $= 1{,}57$ h. Une heure compte $60$ minutes : il faut diviser $57$ par $60$.`
    },
    {
      id: "crpe-08-ds-02",
      title: "Vrai ou faux : périmètres, aires et volumes",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Deux rectangles qui ont la même aire ont le même périmètre. »
2. « Si l'on double la longueur, la largeur et la hauteur d'un pavé droit, son volume est multiplié par $8$. »
3. « Une surface de $2{,}5$ m² a la même aire qu'une surface de $250$ cm². »
4. « Un seau cylindrique de $20$ cm de diamètre et de $32$ cm de hauteur peut contenir $10$ litres d'eau. »
5. « Si l'on augmente de $10\\,\\%$ le côté d'un carré, son aire augmente de $10\\,\\%$. »`,
      solution: `**1. Faux.** Un rectangle de $6$ cm sur $4$ cm et un rectangle de $12$ cm sur $2$ cm ont tous deux une aire de $24$ cm². Le premier a un périmètre de $20$ cm, le second de $28$ cm.

**2. Vrai.** Notons $L$, $\\ell$ et $h$ les dimensions de départ. Le nouveau volume est
$$2L \\times 2\\ell \\times 2h = 8 \\times L \\times \\ell \\times h.$$
C'est bien $8$ fois le volume de départ.

**3. Faux.** $1$ m² $= 100 \\times 100$ cm² $= 10\\,000$ cm². Donc $2{,}5$ m² $= 25\\,000$ cm².

**4. Vrai.** Le rayon mesure $10$ cm. Le volume du seau est $\\pi \\times 10^2 \\times 32 = 3\\,200\\pi \\approx 10\\,053$ cm³. Or $1\\,000$ cm³ $= 1$ L : le seau contient environ $10{,}05$ L, soit un peu plus de $10$ L.

**5. Faux.** Notons $c$ le côté de départ. Le nouveau côté est $1{,}1c$ et la nouvelle aire est $(1{,}1c)^2 = 1{,}21c^2$. L'aire augmente de $21\\,\\%$.

**Erreur fréquente.** À l'affirmation 4, prendre le diamètre à la place du rayon : le volume trouvé est alors quatre fois trop grand.`
    },
    {
      id: "crpe-08-ds-03",
      title: "Repeindre la salle de classe",
      difficulty: 3,
      points: 6,
      statement: `Une salle de classe a la forme d'un pavé droit de $8$ m de longueur, $6{,}5$ m de largeur et $2{,}8$ m de hauteur. Elle possède trois fenêtres de $1{,}60$ m sur $1{,}25$ m et une porte de $0{,}90$ m sur $2$ m. Pendant l'été, on repeint les quatre murs, sans les fenêtres ni la porte.

1. Une architecte dessine le sol de la salle à l'échelle $\\dfrac{1}{50}$.
   a) Quelles sont les dimensions du sol sur le plan ?
   b) Un élève pense que l'aire du sol sur le plan est $50$ fois plus petite que l'aire réelle. Montrer qu'il se trompe et corriger sa phrase.
2. Montrer que la surface à peindre mesure $73{,}4$ m².
3. On applique deux couches de peinture. Un litre de peinture couvre $10$ m² en une couche. Quel volume de peinture faut-il ?
4. La peinture est vendue en pots de $2{,}5$ L à $32$ € et en pots de $10$ L à $98$ €. Quel est l'achat le moins cher ? Justifier en comparant toutes les possibilités.
5. Pour des raisons d'hygiène, on souhaite au moins $5$ m³ d'air par personne. La salle peut-elle accueillir $27$ élèves et une enseignante ?`,
      solution: `**1. a)** Les longueurs réelles sont divisées par $50$. $8$ m $= 800$ cm et $800 \\div 50 = 16$. $6{,}5$ m $= 650$ cm et $650 \\div 50 = 13$. Sur le plan, le sol mesure $16$ cm sur $13$ cm.

**b)** Aire sur le plan : $16 \\times 13 = 208$ cm². Aire réelle : $8 \\times 6{,}5 = 52$ m² $= 520\\,000$ cm². Or $520\\,000 \\div 208 = 2\\,500$. L'aire sur le plan est donc $2\\,500$ fois plus petite que l'aire réelle : quand les longueurs sont divisées par $50$, les aires sont divisées par $50^2 = 2\\,500$.

**2.** Les quatre murs, dépliés, forment un rectangle dont la longueur est le périmètre du sol : $2 \\times (8 + 6{,}5) = 29$ m. Leur aire est $29 \\times 2{,}8 = 81{,}2$ m².
Fenêtres : $3 \\times 1{,}6 \\times 1{,}25 = 6$ m². Porte : $0{,}9 \\times 2 = 1{,}8$ m².
Surface à peindre : $81{,}2 - 6 - 1{,}8 = 73{,}4$ m².

**3.** Avec deux couches, on peint $2 \\times 73{,}4 = 146{,}8$ m². Il faut $146{,}8 \\div 10 = 14{,}68$ L de peinture.

**4.** On envisage tous les nombres de grands pots, puis on complète avec le plus petit nombre possible de petits pots.

| Pots de $10$ L | Pots de $2{,}5$ L | Volume | Prix |
|:---:|:---:|:---:|:---:|
| $0$ | $6$ | $15$ L | $6 \\times 32 = 192$ € |
| $1$ | $2$ | $15$ L | $98 + 2 \\times 32 = 162$ € |
| $2$ | $0$ | $20$ L | $2 \\times 98 = 196$ € |

L'achat le moins cher est un pot de $10$ L et deux pots de $2{,}5$ L, pour $162$ €.

**5.** Le volume de la salle est $8 \\times 6{,}5 \\times 2{,}8 = 145{,}6$ m³. Pour $28$ personnes, cela fait $145{,}6 \\div 28 = 5{,}2$ m³ par personne. C'est plus que $5$ m³ : la salle convient.

**Erreur fréquente.** Répondre $15$ L à la question 3 : la quantité nécessaire est $14{,}68$ L ; c'est le volume acheté qui dépend des pots vendus.`
    },
    {
      id: "crpe-08-ds-04",
      title: "Le bac à sable de l'école maternelle",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On construit un bac à sable formé d'un rectangle de $4$ m sur $3$ m, prolongé par un demi-disque dont le diamètre est un côté de $3$ m du rectangle.

<svg class="geo-svg-figure" viewBox="0 0 334 210" width="334" height="210" style="width:100%; max-width:334px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Bac à sable : un rectangle de 4 m sur 3 m, prolongé à droite par un demi-disque dont le diamètre est le côté de 3 m, tracé en pointillés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M50 20 L250 20 A75 75 0 0 1 250 170 L50 170 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><line x1="250" y1="20" x2="250" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="50" y1="184" x2="250" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="50,184 57,187 57,181" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="250,184 243,187 243,181" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="150" y="202" fill="var(--text-main, #0f172a)" text-anchor="middle">4 m</text><line x1="36" y1="20" x2="36" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="36,20 33,27 39,27" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="36,170 33,163 39,163" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="28" y="100" fill="var(--text-main, #0f172a)" text-anchor="end">3 m</text></g></svg>

1. Calculer la valeur exacte de l'aire du bac, puis sa valeur arrondie au centième de m².
2. On entoure le bac avec des rondins de $25$ cm de large, posés côte à côte.
   a) Montrer que le tour du bac mesure environ $15{,}71$ m.
   b) Combien de rondins faut-il prévoir ?
3. On remplit le bac de sable sur une hauteur de $30$ cm. La masse volumique du sable est $1{,}6$ tonne par mètre cube.
   a) Calculer le volume de sable, arrondi au centième de m³.
   b) Le camion de livraison transporte au plus $3{,}5$ tonnes de sable. Combien de voyages doit-il faire ?
4. Une collègue affirme : « Avec la même longueur de bordure, un bac carré serait plus grand. » A-t-elle raison ? Justifier par un calcul.`,
      solution: `**1.** Aire du rectangle : $4 \\times 3 = 12$ m². Le demi-disque a pour diamètre $3$ m, donc pour rayon $1{,}5$ m. Son aire est
$$\\frac{\\pi \\times 1{,}5^2}{2} = \\frac{2{,}25\\pi}{2} = 1{,}125\\pi \\text{ m}^2.$$
L'aire du bac est $12 + 1{,}125\\pi \\approx 15{,}53$ m².

**2. a)** Le tour du bac est formé de trois côtés du rectangle, $4 + 3 + 4 = 11$ m, et d'un demi-cercle de rayon $1{,}5$ m, dont la longueur est $\\dfrac{2 \\times \\pi \\times 1{,}5}{2} = 1{,}5\\pi$ m. Le tour mesure $11 + 1{,}5\\pi \\approx 15{,}71$ m.

**b)** $25$ cm $= 0{,}25$ m et $15{,}71 \\div 0{,}25 = 62{,}84$. Il faut prévoir $63$ rondins.

**3. a)** $30$ cm $= 0{,}3$ m. Le volume est $(12 + 1{,}125\\pi) \\times 0{,}3 \\approx 4{,}66$ m³.

**b)** La masse de sable est environ $4{,}66 \\times 1{,}6 \\approx 7{,}46$ tonnes. Or $7{,}46 \\div 3{,}5 \\approx 2{,}13$ : deux voyages ne suffisent pas, car ils transportent au plus $7$ tonnes. Il faut $3$ voyages.

**4.** Un carré de périmètre $15{,}71$ m a pour côté $15{,}71 \\div 4 \\approx 3{,}93$ m et pour aire environ $15{,}43$ m². C'est un peu moins que $15{,}53$ m². La collègue a tort.

**Erreur fréquente.** Compter le quatrième côté du rectangle dans le tour du bac : ce segment de $3$ m est à l'intérieur de la figure.`
    },
    {
      id: "crpe-08-ds-05",
      title: "Le verre en forme de cône",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Pour la fête de l'école, on sert du jus de fruits dans des verres dont la partie utile est un cône de $12$ cm de hauteur et de $4$ cm de rayon. On note $h$ la hauteur de jus, en centimètres, mesurée depuis la pointe, et $r$ le rayon de la surface du jus.

<svg class="geo-svg-figure" viewBox="0 0 240 238" width="240" height="238" style="width:100%; max-width:240px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Verre en forme de cône, pointe en bas : hauteur 12 cm, rayon du bord 4 cm. Le jus forme un cône plus petit, de même pointe, de hauteur h et de rayon r." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="90,106 170,106 130,226" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="none"/><ellipse cx="130" cy="106" rx="40" ry="8" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><ellipse cx="130" cy="34" rx="64" ry="12.8" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="130" y1="226" x2="66" y2="34" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="130" y1="226" x2="194" y2="34" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="130" y1="226" x2="130" y2="34" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="130" y1="34" x2="194" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="130" y1="106" x2="170" y2="106" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="162" y="16" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">4 cm</text><text x="150" y="95" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">r</text><line x1="44" y1="34" x2="44" y2="226" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="44,34 41,41 47,41" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="44,226 41,219 47,219" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="37" y="134" fill="var(--text-main, #0f172a)" text-anchor="end">12 cm</text><line x1="212" y1="106" x2="212" y2="226" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.2"/><polygon points="212,106 209,113 215,113" fill="var(--fig-rouge, #dc2626)" fill-opacity="1" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="212,226 209,219 215,219" fill="var(--fig-rouge, #dc2626)" fill-opacity="1" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.5" stroke-linejoin="round"/><text x="220" y="172" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-weight="700">h</text><line x1="176" y1="106" x2="212" y2="106" stroke="var(--text-muted, #64748b)" stroke-width="0.8" stroke-dasharray="3 3"/><line x1="136" y1="226" x2="212" y2="226" stroke="var(--text-muted, #64748b)" stroke-width="0.8" stroke-dasharray="3 3"/><line x1="44" y1="226" x2="124" y2="226" stroke="var(--text-muted, #64748b)" stroke-width="0.8" stroke-dasharray="3 3"/><line x1="44" y1="34" x2="62" y2="34" stroke="var(--text-muted, #64748b)" stroke-width="0.8" stroke-dasharray="3 3"/></g></svg>

1. Calculer la valeur exacte du volume du verre plein, puis montrer qu'il contient environ $20$ cL.
2. À l'aide du théorème de Thalès, démontrer que $r = \\dfrac{h}{3}$.
3. En déduire que le volume de jus, en cm³, est $V(h) = \\dfrac{\\pi h^3}{27}$.
4. On remplit le verre jusqu'à la moitié de sa hauteur, soit $h = 6$.
   a) Calculer la valeur exacte du volume de jus.
   b) Quelle fraction du verre plein cela représente-t-il ? Comment aurait-on pu prévoir ce résultat ?
5. On veut verser exactement la moitié du contenu d'un verre plein.
   a) Montrer que la hauteur $h$ doit vérifier $h^3 = 864$.
   b) À l'aide de la calculatrice, encadrer $h$ entre deux nombres ayant un chiffre après la virgule et dont l'écart est $0{,}1$. Comparer cette hauteur aux trois quarts de celle du verre.
6. On sert le jus à une hauteur de $9$ cm. Combien de verres peut-on servir avec $3$ litres de jus ?`,
      solution: `**1.** Le volume d'un cône est le tiers du produit de l'aire de sa base par sa hauteur :
$$\\frac{1}{3} \\times \\pi \\times 4^2 \\times 12 = 64\\pi \\approx 201 \\text{ cm}^3.$$
Or $1$ cm³ $= 1$ mL : le verre contient environ $201$ mL, soit environ $20$ cL.

**2.** On se place dans le triangle rectangle formé par l'axe du cône, un rayon du bord et le côté du verre. Le rayon de la surface du jus et le rayon du bord sont tous deux perpendiculaires à l'axe, donc ils sont parallèles. D'après le théorème de Thalès, avec la pointe du cône pour sommet commun :
$$\\frac{h}{12} = \\frac{r}{4}, \\quad \\text{donc} \\quad r = \\frac{4h}{12} = \\frac{h}{3}.$$

**3.** Le jus occupe un cône de hauteur $h$ et de rayon $\\dfrac{h}{3}$. Son volume est
$$V(h) = \\frac{1}{3} \\times \\pi \\times \\left(\\frac{h}{3}\\right)^2 \\times h = \\frac{1}{3} \\times \\pi \\times \\frac{h^2}{9} \\times h = \\frac{\\pi h^3}{27}.$$

**4. a)** $V(6) = \\dfrac{\\pi \\times 216}{27} = 8\\pi$ cm³, soit environ $25$ cm³.

**b)** $\\dfrac{8\\pi}{64\\pi} = \\dfrac{1}{8}$ : le verre ne contient que le huitième de son volume. Le cône de jus est une réduction du verre, de rapport $\\dfrac{6}{12} = \\dfrac{1}{2}$. Les volumes sont donc multipliés par $\\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$.

**5. a)** La moitié du verre plein représente $32\\pi$ cm³. On veut $\\dfrac{\\pi h^3}{27} = 32\\pi$. On divise les deux membres par $\\pi$, puis on les multiplie par $27$ : $h^3 = 32 \\times 27 = 864$.

**b)** $9{,}5^3 = 857{,}375$ et $9{,}6^3 = 884{,}736$. Donc $9{,}5 < h < 9{,}6$. Il faut remplir le verre à plus des trois quarts de sa hauteur (soit $9$ cm) pour en verser la moitié : dans un verre conique, l'essentiel du volume est en haut.

**6.** $V(9) = \\dfrac{\\pi \\times 729}{27} = 27\\pi \\approx 84{,}8$ cm³. $3$ L $= 3\\,000$ cm³, et $3\\,000 \\div (27\\pi) \\approx 35{,}4$. On peut servir $35$ verres.

**Erreur fréquente.** Croire que « à moitié de la hauteur » signifie « à moitié plein ». C'est vrai pour un verre cylindrique, pas pour un cône.`
    }
  ],
  "crpe-09": [
    {
      id: "crpe-09-ds-01",
      title: "L'échelle du gardien",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Pour récupérer des ballons sur le toit du gymnase, le gardien appuie une échelle de $5$ m contre un mur vertical. Le sol est horizontal. Le pied de l'échelle est à $1{,}40$ m du mur.

1. Faire un schéma à main levée, avec les longueurs connues.
2. À quelle hauteur l'échelle touche-t-elle le mur ?
3. Pour être stable, une échelle doit former avec le sol un angle compris entre $70°$ et $80°$. Est-ce le cas ici ? Justifier.
4. Contre un autre mur, une échelle de $6{,}50$ m a son pied à $1{,}60$ m du bas du mur et touche ce mur à $6{,}30$ m du bas du mur. Le sol est toujours horizontal. Ce mur est-il vertical ? Justifier.`,
      solution: `**1.** On trace un triangle $ABC$ rectangle en $A$ : $A$ est le bas du mur, $B$ le pied de l'échelle, $C$ le point du mur où elle s'appuie. $AB = 1{,}40$ m et $BC = 5$ m.

**2.** Le mur est vertical et le sol horizontal : le triangle $ABC$ est rectangle en $A$. D'après le théorème de Pythagore, $BC^2 = AB^2 + AC^2$, donc
$$AC^2 = 5^2 - 1{,}4^2 = 25 - 1{,}96 = 23{,}04.$$
$AC = \\sqrt{23{,}04} = 4{,}8$. L'échelle touche le mur à $4{,}80$ m du sol.

**3.** Dans le triangle $ABC$ rectangle en $A$, l'angle de l'échelle avec le sol est $\\widehat{ABC}$ :
$$\\cos \\widehat{ABC} = \\frac{AB}{BC} = \\frac{1{,}4}{5} = 0{,}28.$$
La calculatrice donne $\\widehat{ABC} \\approx 74°$. Cet angle est compris entre $70°$ et $80°$ : l'échelle est bien placée.

**4.** Le plus grand côté mesure $6{,}50$ m. On calcule séparément :
$6{,}5^2 = 42{,}25$ ;
$1{,}6^2 + 6{,}3^2 = 2{,}56 + 39{,}69 = 42{,}25$.
L'égalité est vérifiée : d'après la réciproque du théorème de Pythagore, le triangle est rectangle, et l'angle droit est au bas du mur. Le mur est donc perpendiculaire au sol horizontal : il est vertical.

**Erreur fréquente.** Ajouter $5^2$ et $1{,}4^2$ à la question 2 : $5$ m est l'hypoténuse, donc le plus long des trois côtés.`
    },
    {
      id: "crpe-09-ds-02",
      title: "Vrai ou faux : triangles",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Un triangle dont les côtés mesurent $7$ cm, $9$ cm et $12$ cm est rectangle. »
2. « Un triangle isocèle qui possède un angle de $60°$ est équilatéral. »
3. « On peut construire un triangle dont les côtés mesurent $4{,}7$ cm, $3{,}2$ cm et $8$ cm. »
4. « Deux triangles qui ont les mêmes angles sont superposables. »
5. « Si l'on multiplie par $3$ les longueurs des trois côtés d'un triangle rectangle, on obtient encore les longueurs des côtés d'un triangle rectangle. »`,
      solution: `**1. Faux.** Le plus grand côté mesure $12$ cm. $12^2 = 144$ et $7^2 + 9^2 = 49 + 81 = 130$. Comme $144 \\neq 130$, d'après la contraposée du théorème de Pythagore, le triangle n'est pas rectangle.

**2. Vrai.** Dans un triangle isocèle, les deux angles à la base sont égaux. Il y a deux cas.
• Si un angle à la base mesure $60°$, l'autre aussi. Le troisième mesure $180 - 2 \\times 60 = 60$ degrés.
• Si l'angle du sommet principal mesure $60°$, les deux angles à la base mesurent chacun $(180 - 60) \\div 2 = 60$ degrés.

Dans les deux cas, les trois angles mesurent $60°$ : le triangle est équilatéral.

**3. Faux.** La somme des deux plus petites longueurs est $4{,}7 + 3{,}2 = 7{,}9$ cm. Elle est inférieure à $8$ cm : d'après l'inégalité triangulaire, ce triangle n'existe pas.

**4. Faux.** Deux triangles équilatéraux de côtés $2$ cm et $5$ cm ont les mêmes angles, mais ils ne sont pas superposables. Deux triangles qui ont les mêmes angles sont **semblables** : l'un est un agrandissement de l'autre.

**5. Vrai.** Notons $a$ l'hypoténuse, $b$ et $c$ les deux autres côtés : $a^2 = b^2 + c^2$. Les nouvelles longueurs sont $3a$, $3b$ et $3c$. Alors
$$(3b)^2 + (3c)^2 = 9b^2 + 9c^2 = 9(b^2 + c^2) = 9a^2 = (3a)^2.$$
D'après la réciproque du théorème de Pythagore, le nouveau triangle est rectangle.

**Erreur fréquente.** À l'affirmation 2, ne traiter que le cas où l'angle de $60°$ est à la base : la démonstration est alors incomplète.`
    },
    {
      id: "crpe-09-ds-03",
      title: "La hauteur du tilleul",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Pour mesurer le tilleul de la cour, des élèves plantent un piquet $[PQ]$ de $1{,}50$ m, bien vertical. Le sol est horizontal et le tilleul $[AC]$ est vertical. Au soleil, le bout de l'ombre du piquet et le bout de l'ombre de l'arbre coïncident au point $O$. Les élèves mesurent $OP = 2$ m et $OA = 12{,}80$ m.

<svg class="geo-svg-figure" viewBox="0 0 352 330" width="352" height="330" style="width:100%; max-width:352px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le sol est la droite horizontale (OA). Le piquet [PQ], vertical, mesure 1,50 m et se trouve à 2 m de O. L’arbre [AC], vertical, se trouve à 12,80 m de O. Les points O, Q et C sont alignés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="10" y1="250" x2="346" y2="250" stroke="var(--text-muted, #64748b)" stroke-width="2"/><line x1="24" y1="250" x2="318.4" y2="29.2" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="7 4"/><line x1="70" y1="250" x2="70" y2="215.5" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="318.4" y1="250" x2="318.4" y2="29.2" stroke="var(--fig-vert, #047857)" stroke-width="3.2"/><polyline points="307.4,250 307.4,239 318.4,239" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1" stroke-linejoin="round"/><polyline points="78,250 78,242 70,242" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1"/><circle cx="24" cy="250" r="3" fill="var(--text-main, #0f172a)"/><circle cx="70" cy="250" r="3" fill="var(--text-main, #0f172a)"/><circle cx="70" cy="215.5" r="3" fill="var(--text-main, #0f172a)"/><circle cx="318.4" cy="250" r="3" fill="var(--text-main, #0f172a)"/><circle cx="318.4" cy="29.2" r="3" fill="var(--text-main, #0f172a)"/><text x="24" y="268" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="70" y="268" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">P</text><text x="318.4" y="268" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="64" y="208.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-weight="700">Q</text><text x="318.4" y="20.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">C</text><text x="83" y="236" fill="var(--fig-bleu, #2563eb)" text-anchor="start">1,50 m</text><line x1="24" y1="280" x2="70" y2="280" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="24,280 31,283 31,277" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="70,280 63,283 63,277" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="47" y="297" fill="var(--text-main, #0f172a)" text-anchor="middle">2 m</text><line x1="24" y1="306" x2="318.4" y2="306" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="24,306 31,309 31,303" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="318.4,306 311.4,309 311.4,303" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="180" y="323" fill="var(--text-main, #0f172a)" text-anchor="middle">12,80 m</text></g></svg>

1. Démontrer que les droites $(PQ)$ et $(AC)$ sont parallèles.
2. Calculer la hauteur du tilleul.
3. Une élève écrit : $\\dfrac{OP}{PA} = \\dfrac{PQ}{AC}$. Quelle hauteur trouve-t-elle ? Expliquer son erreur.
4. Calculer l'angle $\\widehat{AOC}$ que forment les rayons du soleil avec le sol. Arrondir au degré.
5. On tend une corde de $O$ jusqu'à $C$. On place le point $M$ sur $[OA]$ tel que $OM = 8$ m, et le point $N$ sur $[OC]$ tel que $ON = 10$ m.
   a) Montrer que $OC = 16$ m.
   b) La droite $(MN)$ est-elle verticale ? Justifier.`,
      solution: `**1.** Le piquet et l'arbre sont verticaux, le sol est horizontal : les droites $(PQ)$ et $(AC)$ sont toutes deux perpendiculaires à la droite $(OA)$. Or deux droites d'un même plan perpendiculaires à une même droite sont parallèles. Donc $(PQ)$ et $(AC)$ sont parallèles.

**2.** Les points $O$, $P$, $A$ sont alignés, ainsi que les points $O$, $Q$, $C$, et $(PQ)$ est parallèle à $(AC)$. D'après le théorème de Thalès :
$$\\frac{OP}{OA} = \\frac{OQ}{OC} = \\frac{PQ}{AC}, \\quad \\text{donc} \\quad \\frac{2}{12{,}8} = \\frac{1{,}5}{AC}.$$
On obtient $AC = \\dfrac{1{,}5 \\times 12{,}8}{2} = 9{,}6$. Le tilleul mesure $9{,}60$ m.

**3.** $PA = 12{,}8 - 2 = 10{,}8$ m. Elle trouve $AC = \\dfrac{1{,}5 \\times 10{,}8}{2} = 8{,}10$ m.
Son erreur est d'utiliser $PA$, qui n'est pas un côté du grand triangle $OAC$. Les quotients comparent les côtés du triangle $OPQ$ aux côtés correspondants du triangle $OAC$ : il faut $OA$, et non $PA$.

**4.** Le triangle $OAC$ est rectangle en $A$ :
$$\\tan \\widehat{AOC} = \\frac{AC}{OA} = \\frac{9{,}6}{12{,}8} = 0{,}75.$$
La calculatrice donne $\\widehat{AOC} \\approx 37°$.

**5. a)** Le triangle $OAC$ est rectangle en $A$. D'après le théorème de Pythagore :
$$OC^2 = OA^2 + AC^2 = 163{,}84 + 92{,}16 = 256.$$
Donc $OC = \\sqrt{256} = 16$ m.

**b)** On compare les quotients : $\\dfrac{OM}{OA} = \\dfrac{8}{12{,}8} = 0{,}625$ et $\\dfrac{ON}{OC} = \\dfrac{10}{16} = 0{,}625$. Ils sont égaux. De plus, les points $O$, $M$, $A$ et les points $O$, $N$, $C$ sont alignés dans le même ordre. D'après la réciproque du théorème de Thalès, $(MN)$ est parallèle à $(AC)$. Comme $(AC)$ est verticale, $(MN)$ l'est aussi.

**Erreur fréquente.** Appliquer le théorème de Thalès sans avoir justifié le parallélisme : la question 1 n'est pas une formalité, c'est l'hypothèse du théorème.`
    },
    {
      id: "crpe-09-ds-04",
      title: "La charpente du préau",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On construit un préau. Le schéma représente une ferme de la charpente : $ABC$ est un triangle isocèle en $A$, avec $AB = AC = 6{,}5$ m et $BC = 12$ m. Le point $H$ est le milieu de $[BC]$, $I$ celui de $[AB]$ et $J$ celui de $[AC]$.

<svg class="geo-svg-figure" viewBox="0 0 368 160" width="368" height="160" style="width:100%; max-width:368px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle ABC isocèle en A, de base BC égale à 12 m et de côtés AB et AC égaux à 6,5 m. H est le milieu de [BC], I celui de [AB], J celui de [AC]. Les segments [AH], [IH] et [JH] sont tracés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="184,40.5 22,108 346,108" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--text-main, #0f172a)" stroke-width="2.4" stroke-linejoin="round"/><line x1="184" y1="40.5" x2="184" y2="108" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="103" y1="74.3" x2="184" y2="108" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><line x1="265" y1="74.3" x2="184" y2="108" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><circle cx="184" cy="40.5" r="3" fill="var(--text-main, #0f172a)"/><circle cx="22" cy="108" r="3" fill="var(--text-main, #0f172a)"/><circle cx="346" cy="108" r="3" fill="var(--text-main, #0f172a)"/><circle cx="184" cy="108" r="3" fill="var(--text-main, #0f172a)"/><circle cx="103" cy="74.3" r="3" fill="var(--text-main, #0f172a)"/><circle cx="265" cy="74.3" r="3" fill="var(--text-main, #0f172a)"/><text x="184" y="31.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="18" y="126" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">B</text><text x="350" y="126" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">C</text><text x="184" y="126" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">H</text><text x="97" y="66.3" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">I</text><text x="271" y="66.3" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">J</text><text x="54.4" y="76.3" fill="var(--text-main, #0f172a)" text-anchor="middle">6,5 m</text><text x="313.6" y="76.3" fill="var(--text-main, #0f172a)" text-anchor="middle">6,5 m</text><line x1="22" y1="136" x2="346" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="22,136 29,139 29,133" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="346,136 339,139 339,133" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="184" y="154" fill="var(--text-main, #0f172a)" text-anchor="middle">12 m</text></g></svg>

1. Démontrer que la droite $(AH)$ est perpendiculaire à la droite $(BC)$.
2. Calculer la longueur $AH$.
3. Les tuiles choisies imposent une pente d'au moins $35\\,\\%$. La pente est le quotient $\\dfrac{AH}{BH}$.
   a) Ces tuiles conviennent-elles ?
   b) Calculer l'angle $\\widehat{ABC}$, arrondi au degré.
4. On ajoute les poutres $[IH]$ et $[JH]$.
   a) Démontrer que $IH = 3{,}25$ m.
   b) Démontrer que le quadrilatère $AIHJ$ est un losange.
   c) Calculer la longueur $IJ$ et préciser la position de la droite $(IJ)$ par rapport à $(BC)$.
5. Une ferme est composée des poutres $[AB]$, $[AC]$, $[BC]$, $[AH]$, $[IH]$ et $[JH]$. Calculer la longueur totale de bois nécessaire pour une ferme.`,
      solution: `**1.** $AB = AC$, donc $A$ est à la même distance de $B$ et de $C$ : il est sur la médiatrice de $[BC]$. $H$ est le milieu de $[BC]$ : il est aussi sur cette médiatrice. La droite $(AH)$ est donc la médiatrice de $[BC]$, et elle est perpendiculaire à $(BC)$.

**2.** Le triangle $ABH$ est rectangle en $H$, avec $BH = 12 \\div 2 = 6$ m. D'après le théorème de Pythagore :
$$AH^2 = AB^2 - BH^2 = 42{,}25 - 36 = 6{,}25.$$
Donc $AH = 2{,}5$ m.

**3. a)** $\\dfrac{AH}{BH} = \\dfrac{2{,}5}{6} \\approx 0{,}417$. La pente est d'environ $42\\,\\%$, supérieure à $35\\,\\%$ : les tuiles conviennent.

**b)** Dans le triangle $ABH$ rectangle en $H$, $\\tan \\widehat{ABH} = \\dfrac{AH}{BH} = \\dfrac{2{,}5}{6}$. La calculatrice donne $\\widehat{ABC} = \\widehat{ABH} \\approx 23°$.

**4. a)** Le triangle $ABH$ est rectangle en $H$, et $I$ est le milieu de son hypoténuse $[AB]$. Le milieu de l'hypoténuse est le centre du cercle circonscrit : $IA = IB = IH$. Donc $IH = \\dfrac{AB}{2} = 3{,}25$ m.

**b)** De même, dans le triangle $ACH$ rectangle en $H$, $J$ est le milieu de $[AC]$, donc $JH = JA = \\dfrac{AC}{2} = 3{,}25$ m. Ainsi $AI = IH = HJ = JA = 3{,}25$ m. Le quadrilatère $AIHJ$ a quatre côtés de même longueur : c'est un losange.

**c)** Dans le triangle $ABC$, $I$ et $J$ sont les milieux de $[AB]$ et de $[AC]$. D'après le théorème de la droite des milieux, $(IJ)$ est parallèle à $(BC)$ et $IJ = \\dfrac{BC}{2} = 6$ m.

**5.** $6{,}5 + 6{,}5 + 12 + 2{,}5 + 3{,}25 + 3{,}25 = 34$. Il faut $34$ m de bois.

**Erreur fréquente.** Écrire « on voit sur la figure que $(AH)$ est une hauteur ». Une figure ne prouve rien : il faut citer la propriété de la médiatrice.`
    },
    {
      id: "crpe-09-ds-05",
      title: "Mesurer un clocher sans l'approcher",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Des élèves veulent mesurer des hauteurs inaccessibles. Ils visent le sommet $S$ d'un bâtiment depuis un point $A$, puis ils avancent de $30$ m en ligne droite vers le bâtiment et visent de nouveau depuis un point $B$. L'appareil de visée est à $1{,}50$ m du sol, sur un terrain horizontal. Le point $P$ est à la verticale de $S$, à la même hauteur que l'appareil.

<svg class="geo-svg-figure" viewBox="0 0 326 290" width="326" height="290" style="width:100%; max-width:326px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Schéma, qui n’est pas à l’échelle. Sur une horizontale à la hauteur de l’appareil, les points A, B et P sont alignés dans cet ordre, avec AB = 30 m. S est le sommet du bâtiment, à la verticale de P. Les segments [AS] et [BS] sont les lignes de visée ; le triangle APS est rectangle en P." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="249.9,262 249.9,89.7 269.9,27.7 289.9,89.7 289.9,262" fill="var(--text-muted, #64748b)" fill-opacity="0.16" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-linejoin="round"/><line x1="8" y1="262" x2="318" y2="262" stroke="var(--text-muted, #64748b)" stroke-width="2"/><line x1="26" y1="232" x2="269.9" y2="232" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><line x1="26" y1="232" x2="269.9" y2="27.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="161" y1="232" x2="269.9" y2="27.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="269.9" y1="232" x2="269.9" y2="27.7" stroke="var(--text-main, #0f172a)" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="260.9,232 260.9,223 269.9,223" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="26" y1="232" x2="26" y2="262" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="161" y1="232" x2="161" y2="262" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><path d="M56 232 A30 30 0 0 0 49 212.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M185 232 A24 24 0 0 0 172.3 210.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><circle cx="26" cy="232" r="3" fill="var(--text-main, #0f172a)"/><circle cx="161" cy="232" r="3" fill="var(--text-main, #0f172a)"/><circle cx="269.9" cy="232" r="3" fill="var(--text-main, #0f172a)"/><circle cx="269.9" cy="27.7" r="3" fill="var(--text-main, #0f172a)"/><text x="36" y="250" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="171" y="250" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">B</text><text x="279.9" y="250" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">P</text><text x="269.9" y="19.7" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">S</text><text x="99.5" y="250" fill="var(--text-main, #0f172a)" text-anchor="middle">30 m</text><text x="24" y="282" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">sol</text></g></svg>

**Partie A. Le château d'eau**

Pour le château d'eau du village, on mesure $\\widehat{PAS} = 30°$ et $\\widehat{PBS} = 60°$.

1. Calculer les angles du triangle $ABS$. En déduire que $BS = 30$ m.
2. Montrer que $BP = 15$ m, puis que $SP = 15\\sqrt{3}$ m.
3. Quelle est la hauteur du château d'eau, arrondie au mètre ?

**Partie B. Le clocher**

Pour le clocher, on mesure $\\widehat{PAS} = 40°$ et $\\widehat{PBS} = 62°$. On note $x$ la longueur $BP$, en mètres.

4. En utilisant les triangles $BPS$ et $APS$, exprimer la longueur $SP$ de deux façons en fonction de $x$.
5. En déduire que
$$x = \\frac{30 \\times \\tan 40°}{\\tan 62° - \\tan 40°}.$$
6. Calculer la hauteur du clocher, arrondie au mètre.
7. Un élève a lu $61°$ au lieu de $62°$ depuis le point $B$. Quelle hauteur trouve-t-il, arrondie au mètre ? Que peut-on dire de la précision de cette méthode ?`,
      solution: `**1.** Les points $A$, $B$ et $P$ sont alignés dans cet ordre, donc $\\widehat{ABS} = 180° - 60° = 120°$. La somme des angles du triangle $ABS$ vaut $180°$ : $\\widehat{ASB} = 180° - 30° - 120° = 30°$.
Les angles $\\widehat{BAS}$ et $\\widehat{ASB}$ sont égaux : le triangle $ABS$ est isocèle en $B$. Donc $BS = BA = 30$ m.

**2.** Le triangle $BPS$ est rectangle en $P$ : $\\cos 60° = \\dfrac{BP}{BS}$, donc $BP = 30 \\times 0{,}5 = 15$ m.
D'après le théorème de Pythagore, $SP^2 = 30^2 - 15^2 = 900 - 225 = 675$. Donc
$$SP = \\sqrt{675} = \\sqrt{225 \\times 3} = 15\\sqrt{3} \\text{ m}.$$

**3.** On ajoute la hauteur de l'appareil : $15\\sqrt{3} + 1{,}5 \\approx 25{,}98 + 1{,}5 \\approx 27{,}48$. Le château d'eau mesure environ $27$ m.

**4.** Dans le triangle $BPS$ rectangle en $P$ : $\\tan 62° = \\dfrac{SP}{x}$, donc $SP = x \\times \\tan 62°$.
Dans le triangle $APS$ rectangle en $P$, $AP = x + 30$ : $\\tan 40° = \\dfrac{SP}{x + 30}$, donc $SP = (x + 30) \\times \\tan 40°$.

**5.** Les deux expressions sont égales :
$$\\begin{aligned} x \\times \\tan 62° &= x \\times \\tan 40° + 30 \\times \\tan 40° \\\\ x \\times (\\tan 62° - \\tan 40°) &= 30 \\times \\tan 40° \\end{aligned}$$
Comme $\\tan 62° - \\tan 40°$ n'est pas nul (environ $1{,}04$), on peut diviser :
$$x = \\frac{30 \\times \\tan 40°}{\\tan 62° - \\tan 40°}.$$

**6.** La calculatrice donne $x \\approx 24{,}17$. Alors $SP = x \\times \\tan 62° \\approx 45{,}45$ m. On ajoute $1{,}50$ m : le clocher mesure environ $47$ m.

**7.** Avec $61°$ : $x = \\dfrac{30 \\times \\tan 40°}{\\tan 61° - \\tan 40°} \\approx 26{,}09$ et $SP \\approx 47{,}06$ m. La hauteur trouvée est d'environ $49$ m.
Une erreur d'un seul degré change le résultat de plus de $1{,}5$ m. La méthode donne un bon ordre de grandeur, mais il faut mesurer les angles avec soin, et si possible plusieurs fois.

**Erreur fréquente.** Arrondir $x$ à l'unité avant de calculer $SP$. On garde la valeur affichée par la calculatrice et on n'arrondit qu'à la fin.`
    }
  ],
  "crpe-10": [
    {
      id: "crpe-10-ds-01",
      title: "Construire des solides avec des pailles",
      difficulty: 1,
      points: 4,
      statement: `Dans une classe de CE2, les élèves construisent des squelettes de solides : une paille pour chaque arête, une boule de pâte à modeler pour chaque sommet.

1. Un groupe construit un prisme droit dont la base est un hexagone (six côtés).
   a) Combien de pailles et de boules utilise-t-il ?
   b) Combien de faces ce solide possède-t-il ? Préciser leur nature.
2. Un autre groupe construit une pyramide dont la base est un hexagone. Donner le nombre de sommets, d'arêtes et de faces de ce solide.
3. Un élève utilise $9$ pailles et $6$ boules pour construire un prisme. Lequel ?
4. La classe dispose de $60$ pailles et de $45$ boules. Combien de prismes à base hexagonale peut-elle construire au maximum ?
5. On considère un prisme droit dont la base a $n$ côtés. Exprimer en fonction de $n$ le nombre $S$ de sommets, le nombre $A$ d'arêtes et le nombre $F$ de faces, puis vérifier que $S - A + F = 2$.`,
      solution: `**1. a)** Chaque base a $6$ arêtes et $6$ sommets, et $6$ arêtes relient les deux bases. Il faut $6 + 6 + 6 = 18$ pailles et $6 + 6 = 12$ boules.

**b)** Le prisme possède $8$ faces : $2$ bases hexagonales et $6$ faces latérales rectangulaires.

**2.** Sommets : les $6$ de la base et le sommet principal, soit $7$. Arêtes : $6$ sur la base et $6$ latérales, soit $12$. Faces : la base et $6$ triangles, soit $7$.

**3.** Un prisme a deux bases identiques : $6$ sommets, cela fait $3$ sommets par base. C'est un prisme à base triangulaire. On vérifie : il a bien $3 + 3 + 3 = 9$ arêtes.

**4.** Avec les pailles : $60 = 18 \\times 3 + 6$, donc au plus $3$ prismes. Avec les boules : $45 = 12 \\times 3 + 9$, donc au plus $3$ prismes. La classe peut construire $3$ prismes ; il restera $6$ pailles et $9$ boules.

**5.** Chaque base a $n$ sommets et $n$ côtés ; $n$ arêtes relient les bases. Donc $S = 2n$, $A = 3n$ et $F = n + 2$ (deux bases et $n$ rectangles).
$$S - A + F = 2n - 3n + n + 2 = 2.$$
L'égalité est vraie pour tous les prismes.

**Erreur fréquente.** Oublier les arêtes que l'on ne voit pas sur un dessin en perspective. On compte par famille : arêtes du haut, arêtes du bas, arêtes verticales.`
    },
    {
      id: "crpe-10-ds-02",
      title: "Vrai ou faux : figures et transformations",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Un quadrilatère dont les diagonales sont perpendiculaires est un losange. »
2. « Un losange qui possède un angle droit est un carré. »
3. « L'image d'un segment de $4$ cm par une homothétie de rapport $-1{,}5$ est un segment de $-6$ cm. »
4. « Si $ABCD$ est un parallélogramme, alors $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$. »
5. « On coupe un cylindre de $3$ cm de rayon et de $10$ cm de hauteur par un plan contenant son axe. La section est un rectangle de $30$ cm² d'aire. »`,
      solution: `**1. Faux.** Dans un repère orthonormé, on place $A(0 ; 2)$, $B(1 ; 0)$, $C(0 ; -4)$ et $D(-1 ; 0)$. Les diagonales $[AC]$ et $[BD]$ sont portées par les axes : elles sont perpendiculaires. Mais $AB^2 = 1^2 + 2^2 = 5$ et $BC^2 = 1^2 + 4^2 = 17$ : les côtés n'ont pas tous la même longueur. $ABCD$ est un cerf-volant, pas un losange. Il manque une condition : les diagonales doivent aussi avoir le même milieu.

**2. Vrai.** Un losange est un parallélogramme. Un parallélogramme qui a un angle droit est un rectangle. Le quadrilatère est donc à la fois un losange et un rectangle : il a quatre côtés égaux et quatre angles droits, c'est un carré.

**3. Faux.** Une longueur n'est jamais négative. Une homothétie de rapport $-1{,}5$ multiplie les longueurs par $1{,}5$, la distance de $-1{,}5$ à zéro. L'image est un segment de $1{,}5 \\times 4 = 6$ cm. Le signe moins indique que l'image est de l'autre côté du centre.

**4. Vrai.** Comme $ABCD$ est un parallélogramme, $\\overrightarrow{AD} = \\overrightarrow{BC}$. D'après la relation de Chasles :
$$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}.$$

**5. Faux.** Le plan contient l'axe : la section est un rectangle dont un côté est la hauteur, $10$ cm, et l'autre le **diamètre** de la base, $6$ cm. Son aire est $6 \\times 10 = 60$ cm².

**Erreur fréquente.** À l'affirmation 1, dessiner un losange et conclure « vrai » : on ne doit pas ajouter à la figure une propriété que l'énoncé ne donne pas.`
    },
    {
      id: "crpe-10-ds-03",
      title: "Une fresque de triangles",
      difficulty: 3,
      points: 6,
      statement: `Une école veut décorer un mur. Le projet est dessiné dans un repère orthonormé d'origine $O$, où une unité représente $10$ cm. Le triangle $T_1$ a pour sommets $A(1 ; 1)$, $B(4 ; 1)$ et $C(1 ; 3)$.

<svg class="geo-svg-figure" viewBox="0 0 330 246" width="330" height="246" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Repère quadrillé d’origine O. T1 a pour sommets A(1 ; 1), B(4 ; 1) et C(1 ; 3). T2 a pour sommets (−1 ; 1), (−4 ; 1) et (−1 ; 3). T3 a pour sommets (−1 ; −1), (−4 ; −1) et (−1 ; −3). T4 a pour sommets (2 ; −3), (5 ; −3) et (2 ; −1)." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="16" y1="230" x2="16" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="43" y1="230" x2="43" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="70" y1="230" x2="70" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="97" y1="230" x2="97" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="124" y1="230" x2="124" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="151" y1="230" x2="151" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="178" y1="230" x2="178" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="205" y1="230" x2="205" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="232" y1="230" x2="232" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="259" y1="230" x2="259" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="286" y1="230" x2="286" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="313" y1="230" x2="313" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="230" x2="313" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="203" x2="313" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="176" x2="313" y2="176" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="149" x2="313" y2="149" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="122" x2="313" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="95" x2="313" y2="95" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="68" x2="313" y2="68" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="41" x2="313" y2="41" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="14" x2="313" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="16" y1="122" x2="313" y2="122" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="151" y1="230" x2="151" y2="14" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="178,95 259,95 178,41" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><text x="195.6" y="85.2" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">T<tspan font-size="13" dy="3">1</tspan></text><polygon points="124,95 43,95 124,41" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.22" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><text x="106.5" y="85.2" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">T<tspan font-size="13" dy="3">2</tspan></text><polygon points="124,149 43,149 124,203" fill="var(--fig-vert, #047857)" fill-opacity="0.22" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><text x="106.5" y="168.9" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">T<tspan font-size="13" dy="3">3</tspan></text><polygon points="205,203 286,203 205,149" fill="var(--fig-violet, #7c3aed)" fill-opacity="0.22" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><text x="222.6" y="193.2" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-weight="700">T<tspan font-size="13" dy="3">4</tspan></text><text x="169" y="110" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="269" y="109" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">B</text><text x="169" y="37" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">C</text><text x="141" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="178" y="139" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text><text x="142" y="100" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text></g></svg>

1. Par quelle transformation passe-t-on :
   a) de $T_1$ à $T_2$ ?
   b) de $T_1$ à $T_3$ ?
   c) de $T_1$ à $T_4$ ?
2. On passe de $T_1$ à $T_2$, puis de $T_2$ à $T_3$, par deux symétries axiales. Un élève remarque qu'enchaîner ces deux symétries revient à faire un demi-tour autour de $O$. Démontrer que c'est vrai pour n'importe quel point $M(x ; y)$.
3. On note $B'$ et $C'$ les images de $B$ et de $C$ par la symétrie de centre $O$.
   a) Donner les coordonnées de $B'$ et de $C'$.
   b) Démontrer que le quadrilatère $BCB'C'$ est un parallélogramme.
   c) Ce parallélogramme est-il un rectangle ? Justifier.
4. On ajoute au projet l'image de $T_1$ par l'homothétie de centre $O$ et de rapport $2$.
   a) Donner les coordonnées des sommets de cette image.
   b) Calculer l'aire réelle du triangle $T_1$ sur le mur, puis celle de son image, en cm².`,
      solution: `**1. a)** Le triangle $T_2$ est l'image de $T_1$ par la symétrie axiale d'axe vertical passant par $O$ (l'axe des ordonnées).

**b)** $T_3$ est l'image de $T_1$ par la symétrie de centre $O$ : c'est un demi-tour autour de $O$.

**c)** $T_4$ est l'image de $T_1$ par une translation. Le sommet $A(1 ; 1)$ a pour image le point $(2 ; -3)$ : on se déplace de $1$ unité vers la droite et de $4$ unités vers le bas.

**2.** La symétrie qui transforme $T_1$ en $T_2$ a pour axe l'axe des ordonnées : elle change le signe de l'abscisse. Le point $M(x ; y)$ a pour image $M_1(-x ; y)$.
La symétrie qui transforme $T_2$ en $T_3$ a pour axe l'axe des abscisses : elle change le signe de l'ordonnée. $M_1(-x ; y)$ a pour image $M_2(-x ; -y)$.
Le milieu de $[MM_2]$ a pour abscisse $\\dfrac{x + (-x)}{2} = 0$ et pour ordonnée $\\dfrac{y + (-y)}{2} = 0$ : c'est $O$. Donc $M_2$ est le symétrique de $M$ par rapport à $O$, quel que soit le point $M$.

**3. a)** On change le signe des deux coordonnées : $B'(-4 ; -1)$ et $C'(-1 ; -3)$.

**b)** Par définition de la symétrie centrale, $O$ est le milieu de $[BB']$ et le milieu de $[CC']$. Or $[BB']$ et $[CC']$ sont les diagonales du quadrilatère $BCB'C'$. Elles ont le même milieu : $BCB'C'$ est un parallélogramme.

**c)** Un parallélogramme est un rectangle si et seulement si ses diagonales ont la même longueur. D'après le théorème de Pythagore, $OB^2 = 4^2 + 1^2 = 17$ et $OC^2 = 1^2 + 3^2 = 10$. Donc $OB \\neq OC$, et les diagonales, qui mesurent $2 \\times OB$ et $2 \\times OC$, n'ont pas la même longueur. Ce n'est pas un rectangle.

**4. a)** Le centre est l'origine et le rapport est $2$ : on multiplie les coordonnées par $2$. Les sommets de l'image sont $(2 ; 2)$, $(8 ; 2)$ et $(2 ; 6)$.

**b)** $T_1$ est rectangle en $A$, avec $AB = 3$ unités, soit $30$ cm, et $AC = 2$ unités, soit $20$ cm. Son aire est $\\dfrac{30 \\times 20}{2} = 300$ cm².
L'homothétie multiplie les longueurs par $2$, donc les aires par $2^2 = 4$. L'image a une aire de $4 \\times 300 = 1\\,200$ cm².

**Erreur fréquente.** À la question 4, doubler l'aire au lieu de la multiplier par $4$.`
    },
    {
      id: "crpe-10-ds-04",
      title: "Quatre arbres et un parterre",
      difficulty: 3,
      points: 6,
      statement: `Quatre arbres sont plantés aux points $A$, $B$, $C$ et $D$ dans le jardin de l'école. On trace un parterre dont les sommets $M$, $N$, $P$ et $Q$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

<svg class="geo-svg-figure" viewBox="0 0 300 226" width="300" height="226" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quadrilatère ABCD et ses deux diagonales en pointillés. M, N, P et Q sont les milieux de [AB], [BC], [CD] et [DA] ; le quadrilatère MNPQ est colorié." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="30,130 158,25.7 270,130 111.4,199.5" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-linejoin="round"/><line x1="30" y1="130" x2="270" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="158" y1="25.7" x2="111.4" y2="199.5" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="6 4"/><polygon points="94,77.8 214,77.8 190.7,164.8 70.7,164.8" fill="var(--fig-vert, #047857)" fill-opacity="0.2" stroke="var(--fig-vert, #047857)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="30" cy="130" r="3" fill="var(--text-main, #0f172a)"/><circle cx="158" cy="25.7" r="3" fill="var(--text-main, #0f172a)"/><circle cx="270" cy="130" r="3" fill="var(--text-main, #0f172a)"/><circle cx="111.4" cy="199.5" r="3" fill="var(--text-main, #0f172a)"/><circle cx="94" cy="77.8" r="3" fill="var(--fig-vert, #047857)"/><circle cx="214" cy="77.8" r="3" fill="var(--fig-vert, #047857)"/><circle cx="190.7" cy="164.8" r="3" fill="var(--fig-vert, #047857)"/><circle cx="70.7" cy="164.8" r="3" fill="var(--fig-vert, #047857)"/><text x="17" y="135" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="158" y="16.7" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">B</text><text x="283" y="135" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">C</text><text x="111.4" y="218.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">D</text><text x="82" y="74.8" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">M</text><text x="225" y="72.8" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">N</text><text x="198.7" y="181.8" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">P</text><text x="61.7" y="180.8" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">Q</text></g></svg>

1. En utilisant le triangle $ABC$, démontrer que $(MN)$ est parallèle à $(AC)$ et que $MN = \\dfrac{AC}{2}$.
2. Démontrer que $MNPQ$ est un parallélogramme.
3. On mesure $AC = 24$ m et $BD = 18$ m. On entoure le parterre d'une cordelette. Quelle longueur faut-il ?
4. À quelle condition sur les longueurs $AC$ et $BD$ le parterre est-il un losange ? Justifier.
5. Dans cette question, on suppose que les diagonales $[AC]$ et $[BD]$ sont perpendiculaires, avec les mêmes longueurs qu'à la question 3.
   a) Démontrer que $MNPQ$ est un rectangle.
   b) Calculer l'aire du parterre et montrer que c'est la moitié de l'aire de $ABCD$.`,
      solution: `**1.** Dans le triangle $ABC$, $M$ est le milieu de $[AB]$ et $N$ celui de $[BC]$. D'après le théorème de la droite des milieux, $(MN)$ est parallèle à $(AC)$ et $MN = \\dfrac{AC}{2}$.

**2.** Dans le triangle $ADC$, $Q$ est le milieu de $[DA]$ et $P$ celui de $[CD]$. De la même façon, $(QP)$ est parallèle à $(AC)$ et $QP = \\dfrac{AC}{2}$.
Les droites $(MN)$ et $(QP)$ sont parallèles à une même droite, donc elles sont parallèles entre elles, et $MN = QP$. Le quadrilatère $MNPQ$, dont les côtés ne se croisent pas, a deux côtés opposés parallèles et de même longueur : c'est un parallélogramme.

**3.** $MN = QP = 24 \\div 2 = 12$ m. Dans les triangles $BCD$ et $ABD$, la droite des milieux donne $NP = MQ = \\dfrac{BD}{2} = 9$ m.
Le périmètre est $2 \\times (12 + 9) = 42$ m. Il faut $42$ m de cordelette.

**4.** Un parallélogramme est un losange si et seulement si deux côtés consécutifs ont la même longueur. Ici, cela signifie $MN = NP$, soit $\\dfrac{AC}{2} = \\dfrac{BD}{2}$, donc $AC = BD$. Le parterre est un losange lorsque les diagonales de $ABCD$ ont la même longueur, et seulement dans ce cas.

**5. a)** $(MN)$ est parallèle à $(AC)$ et $(NP)$ est parallèle à $(BD)$. Comme $(AC)$ et $(BD)$ sont perpendiculaires, $(MN)$ et $(NP)$ le sont aussi. Le parallélogramme $MNPQ$ a un angle droit en $N$ : c'est un rectangle.

**b)** L'aire du parterre est $12 \\times 9 = 108$ m².
La diagonale $[AC]$ partage $ABCD$ en deux triangles, $ABC$ et $ADC$. Comme $(BD)$ est perpendiculaire à $(AC)$, leurs hauteurs relatives à $[AC]$ sont portées par $(BD)$, et la somme de ces hauteurs est $BD$. L'aire de $ABCD$ est donc
$$\\frac{AC \\times BD}{2} = \\frac{24 \\times 18}{2} = 216 \\text{ m}^2.$$
Or $108 = 216 \\div 2$ : le parterre occupe la moitié du terrain.

**Erreur fréquente.** Affirmer que $MNPQ$ est un parallélogramme « parce que cela se voit ». Il faut construire la preuve à partir des diagonales de $ABCD$, qui sont le lien entre les deux quadrilatères.`
    },
    {
      id: "crpe-10-ds-05",
      title: "Des lanternes en forme de pyramide",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Pour la fête des lumières, une classe fabrique des lanternes en papier. Le modèle est une pyramide régulière $SABCD$ : sa base $ABCD$ est un carré de $12$ cm de côté et de centre $O$, et sa hauteur $[SO]$ mesure $8$ cm. On note $I$ le milieu de $[AB]$. On admet que $(SI)$ est perpendiculaire à $(AB)$.

<svg class="geo-svg-figure" viewBox="0 0 356 342" width="356" height="342" style="width:100%; max-width:356px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Pyramide SABCD en perspective, de base carrée ABCD de centre O. La hauteur [SO] mesure 8 cm et le côté [AB] 12 cm. I est le milieu de [AB] ; les segments [SI] et [OI] sont tracés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="185,30 40,290 250,290" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--text-main, #0f172a)" stroke-width="2.2" stroke-linejoin="round"/><polygon points="185,30 250,290 330,225" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--text-main, #0f172a)" stroke-width="2.2" stroke-linejoin="round"/><line x1="40" y1="290" x2="120" y2="225" stroke="var(--text-main, #0f172a)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="120" y1="225" x2="330" y2="225" stroke="var(--text-main, #0f172a)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="120" y1="225" x2="185" y2="30" stroke="var(--text-main, #0f172a)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="185" y1="30" x2="185" y2="257.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="6 4"/><line x1="185" y1="257.5" x2="145" y2="290" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="185" y1="30" x2="145" y2="290" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><circle cx="40" cy="290" r="3" fill="var(--text-main, #0f172a)"/><circle cx="250" cy="290" r="3" fill="var(--text-main, #0f172a)"/><circle cx="330" cy="225" r="3" fill="var(--text-main, #0f172a)"/><circle cx="120" cy="225" r="3" fill="var(--text-main, #0f172a)"/><circle cx="185" cy="257.5" r="3" fill="var(--text-main, #0f172a)"/><circle cx="185" cy="30" r="3" fill="var(--text-main, #0f172a)"/><circle cx="145" cy="290" r="3" fill="var(--text-main, #0f172a)"/><text x="29" y="297" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">A</text><text x="260" y="304" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">B</text><text x="342" y="229" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">C</text><text x="111" y="220" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">D</text><text x="196" y="270.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="185" y="20" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">S</text><text x="145" y="308" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">I</text><text x="190" y="206" fill="var(--fig-rouge, #dc2626)" text-anchor="start">8 cm</text><line x1="40" y1="316" x2="250" y2="316" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="40,316 47,319 47,313" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><polygon points="250,316 243,319 243,313" fill="var(--text-muted, #64748b)" fill-opacity="1" stroke="var(--text-muted, #64748b)" stroke-width="0.5" stroke-linejoin="round"/><text x="145" y="334" fill="var(--text-main, #0f172a)" text-anchor="middle">12 cm</text></g></svg>

1. Calculer le volume de la pyramide.
2. On étudie une face latérale.
   a) Calculer $SI$.
   b) En déduire l'aire totale des quatre faces latérales.
   c) Calculer la longueur exacte de l'arête $[SA]$, puis sa valeur arrondie au millimètre.
3. Pour laisser sortir l'air chaud, on coupe le haut de la lanterne par un plan parallèle à la base. L'ouverture obtenue est un carré de $4{,}5$ cm de côté.
   a) Quel est le rapport de la réduction qui transforme la grande pyramide en la petite pyramide retirée ?
   b) À quelle distance du sommet $S$ a-t-on coupé ?
   c) Calculer le volume de la petite pyramide, puis celui de la lanterne coupée.
4. La lanterne coupée n'a ni fond ni couvercle. Montrer que ses quatre faces ont une aire totale de $206{,}25$ cm².
5. Un élève calcule que l'aire d'une feuille A4 ($21$ cm sur $29{,}7$ cm) est environ égale à $3$ fois $206{,}25$ cm². Il conclut : « On peut découper les faces de trois lanternes dans une feuille A4. » Que penser de cette conclusion ?`,
      solution: `**1.** Le volume est
$$\\frac{1}{3} \\times 12^2 \\times 8 = \\frac{144 \\times 8}{3} = 384 \\text{ cm}^3.$$

**2. a)** La hauteur $(SO)$ est perpendiculaire à la base, donc le triangle $SOI$ est rectangle en $O$. $O$ est le centre du carré et $I$ le milieu de $[AB]$, donc $OI = 12 \\div 2 = 6$ cm. D'après le théorème de Pythagore :
$$SI^2 = SO^2 + OI^2 = 64 + 36 = 100.$$
Donc $SI = 10$ cm.

**b)** $[SI]$ est la hauteur du triangle $SAB$ relative à $[AB]$. L'aire de ce triangle est $\\dfrac{12 \\times 10}{2} = 60$ cm². La pyramide est régulière : ses quatre faces latérales sont superposables. Leur aire totale est $4 \\times 60 = 240$ cm².

**c)** Le triangle $SIA$ est rectangle en $I$, avec $IA = 6$ cm :
$$SA^2 = SI^2 + IA^2 = 100 + 36 = 136.$$
Donc $SA = \\sqrt{136} = 2\\sqrt{34}$ cm, soit environ $11{,}7$ cm.

**3. a)** Le plan de coupe est parallèle à la base : la petite pyramide est une réduction de la grande. Le rapport est $\\dfrac{4{,}5}{12} = 0{,}375 = \\dfrac{3}{8}$.

**b)** La hauteur de la petite pyramide est $0{,}375 \\times 8 = 3$ cm. On a coupé à $3$ cm du sommet, mesurés sur la hauteur.

**c)** Les volumes sont multipliés par le cube du rapport : $\\left(\\dfrac{3}{8}\\right)^3 \\times 384 = \\dfrac{27}{512} \\times 384 = 20{,}25$ cm³. On vérifie : $\\dfrac{1}{3} \\times 4{,}5^2 \\times 3 = 20{,}25$.
La lanterne coupée a un volume de $384 - 20{,}25 = 363{,}75$ cm³.

**4.** Les faces latérales de la petite pyramide ont une aire totale de $\\left(\\dfrac{3}{8}\\right)^2 \\times 240 = \\dfrac{9}{64} \\times 240 = 33{,}75$ cm². Il reste $240 - 33{,}75 = 206{,}25$ cm².
Autre méthode : chaque face est un trapèze de bases $12$ cm et $4{,}5$ cm. Sa hauteur est $10 - 0{,}375 \\times 10 = 6{,}25$ cm. Son aire est $\\dfrac{(12 + 4{,}5) \\times 6{,}25}{2} = 51{,}5625$ cm², et $4 \\times 51{,}5625 = 206{,}25$.

**5.** L'aire de la feuille est $21 \\times 29{,}7 = 623{,}7$ cm², et $3 \\times 206{,}25 = 618{,}75$ cm² : le calcul est juste. Mais la conclusion ne l'est pas. L'aire suffisante est une condition nécessaire, pas une garantie : il faut aussi que les douze trapèzes **tiennent** dans la feuille, sans se chevaucher. Il ne resterait que $623{,}7 - 618{,}75 = 4{,}95$ cm² de chutes, et des languettes de collage seraient encore à prévoir. L'aire permet seulement d'affirmer que l'on ne peut pas fabriquer plus de trois lanternes avec une feuille.

**Erreur fréquente.** Multiplier le volume par $\\dfrac{3}{8}$ au lieu de $\\left(\\dfrac{3}{8}\\right)^3$.`
    }
  ],
  "crpe-11": [
    {
      id: "crpe-11-ds-01",
      title: "Un programme de calcul en Scratch",
      difficulty: 1,
      points: 4,
      statement: `Une élève de sixième a écrit le script suivant.

\`\`\`scratch
quand drapeau cliqué
demander [Choisis un nombre] et attendre
mettre x à (réponse)
mettre y à (x + 4)
mettre y à (3 * y)
mettre y à (y − (2 * x))
dire (y)
\`\`\`

1. Qu'affiche le lutin si l'on saisit $5$ ? Donner les valeurs successives de la variable $y$.
2. Même question si l'on saisit $-3$.
3. On note $x$ le nombre saisi. Exprimer le résultat affiché en fonction de $x$, sous forme réduite.
4. Quel nombre faut-il saisir pour que le lutin affiche $30$ ?
5. Écrire un script plus court, sans variable, qui affiche toujours le même résultat que celui de l'élève.`,
      solution: `**1.** $x$ vaut $5$. La variable $y$ vaut successivement $5 + 4 = 9$, puis $3 \\times 9 = 27$, puis $27 - 2 \\times 5 = 17$. Le lutin affiche $17$.

**2.** $x$ vaut $-3$. La variable $y$ vaut successivement $-3 + 4 = 1$, puis $3 \\times 1 = 3$, puis $3 - 2 \\times (-3) = 3 + 6 = 9$. Le lutin affiche $9$.

**3.** Le résultat est
$$3(x + 4) - 2x = 3x + 12 - 2x = x + 12.$$
Contrôle : pour $x = 5$, on trouve $17$ ; pour $x = -3$, on trouve $9$.

**4.** On résout $x + 12 = 30$ : $x = 18$. Il faut saisir $18$.

**5.** Il suffit d'ajouter $12$ au nombre saisi :

\`\`\`scratch
quand drapeau cliqué
demander [Choisis un nombre] et attendre
dire (réponse + 12)
\`\`\`

**Erreur fréquente.** Garder l'ancienne valeur de $y$ : à chaque instruction « mettre y à », la valeur précédente est remplacée.`
    },
    {
      id: "crpe-11-ds-02",
      title: "Vrai ou faux : boucles, conditions et tracés",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.

1. « Ce script trace un polygone régulier à $10$ côtés, dont le périmètre est de $300$ pas. »

\`\`\`scratch
stylo en position d'écriture
répéter 10 fois
    avancer de (30) pas
    tourner à droite de 36 degrés
\`\`\`

2. « Pour tracer un pentagone régulier, le lutin doit tourner de $108$ degrés à chaque sommet, car les angles d'un pentagone régulier mesurent $108°$. »
3. « À la fin de ce script, la variable a vaut $16$. »

\`\`\`scratch
mettre a à (2)
répéter 4 fois
    mettre a à (2 * a)
\`\`\`

4. « Ce script ne s'arrête jamais. »

\`\`\`scratch
mettre n à (1)
répéter jusqu'à ce que (n = 20)
    ajouter (3) à n
\`\`\`

5. « La condition ci-dessous est fausse lorsque n vaut $1$. »

\`\`\`scratch
si (n < 5) ou (n > 12) alors
    dire [Gagné]
\`\`\``,
      solution: `**1. Vrai.** Le lutin trace $10$ côtés de $30$ pas. À chaque sommet, il tourne de $36°$, et $\\dfrac{360°}{10} = 36°$ : c'est l'angle qui convient pour un polygone régulier à $10$ côtés. Le périmètre est $10 \\times 30 = 300$ pas.

**2. Faux.** Les angles d'un pentagone régulier mesurent bien $108°$, mais le lutin tourne de l'angle **extérieur** : $\\dfrac{360°}{5} = 72°$, soit $180° - 108°$.

**3. Faux.** Au départ, a vaut $2$. Après les quatre passages, elle vaut successivement $4$, $8$, $16$ et $32$. Elle vaut $32$ à la fin.

**4. Vrai.** La variable n vaut $1$, puis $4$, $7$, $10$, $13$, $16$, $19$, $22$, etc. Elle passe de $19$ à $22$ sans jamais valoir $20$, puis elle continue d'augmenter. La condition d'arrêt n'est jamais vraie.

**5. Faux.** Une condition formée avec « ou » est vraie dès que l'une des deux parties est vraie. Pour n égal à $1$, la partie $1 < 5$ est vraie, donc la condition est vraie, même si $1 > 12$ est fausse.

**Erreur fréquente.** À l'affirmation 3, calculer $2^4$ : la variable vaut déjà $2$ avant le premier passage, le résultat est donc $2 \\times 2^4 = 2^5$.`
    },
    {
      id: "crpe-11-ds-03",
      title: "La tirelire de la classe",
      difficulty: 3,
      points: 6,
      statement: `Une classe économise pour acheter un jeu à $100$ €. Elle met $5$ € dans une tirelire la première semaine, puis, chaque semaine, $2$ € de plus que la semaine précédente. Une élève écrit ce script pour savoir au bout de combien de semaines la classe aura au moins $100$ €.

\`\`\`scratch
quand drapeau cliqué
mettre total à (0)
mettre dépôt à (5)
mettre semaine à (0)
répéter jusqu'à ce que (total > 99)
    ajouter (dépôt) à total
    ajouter (2) à dépôt
    ajouter (1) à semaine
dire (semaine)
\`\`\`

1. Recopier et compléter le tableau de suivi pour les quatre premiers passages dans la boucle.

| Moment | total | dépôt | semaine |
|:---|:---:|:---:|:---:|
| Au départ | $0$ | $5$ | $0$ |
| Après le passage 1 | | | |
| Après le passage 2 | | | |
| Après le passage 3 | | | |
| Après le passage 4 | | | |

2. Quel nombre le lutin affiche-t-il ? Combien y a-t-il alors dans la tirelire ?
3. Une autre classe veut $200$ € et commence par un dépôt de $8$ €, avec la même augmentation chaque semaine. Quelles lignes du script faut-il modifier ? Comment ?
4. Un élève a placé par erreur l'instruction « mettre total à (0) » au début de la boucle. Expliquer ce que contient alors la variable total après chaque passage, puis déterminer le nombre affiché.
5. Une élève pense qu'après $n$ semaines la tirelire contient $n(n + 4)$ euros.
   a) Vérifier sa formule pour $n = 4$.
   b) On suppose la formule vraie pour un certain nombre $n$ de semaines. Exprimer le dépôt de la semaine suivante en fonction de $n$, puis démontrer que la formule est encore vraie pour $n + 1$ semaines.`,
      solution: `**1.** À chaque passage, on ajoute d'abord le dépôt au total, puis on augmente le dépôt de $2$.

| Moment | total | dépôt | semaine |
|:---|:---:|:---:|:---:|
| Au départ | $0$ | $5$ | $0$ |
| Après le passage 1 | $5$ | $7$ | $1$ |
| Après le passage 2 | $12$ | $9$ | $2$ |
| Après le passage 3 | $21$ | $11$ | $3$ |
| Après le passage 4 | $32$ | $13$ | $4$ |

**2.** On continue : le total vaut $45$, $60$, $77$, $96$, puis $117$ après le passage $9$. La condition « total > 99 » est fausse pour $96$ et vraie pour $117$ : la boucle s'arrête. Le lutin affiche $9$. La tirelire contient alors $117$ €.

**3.** Il faut modifier deux lignes : « mettre dépôt à (5) » devient « mettre dépôt à (8) », et la condition « total > 99 » devient « total > 199 ».

**4.** À chaque passage, le total est remis à $0$ avant d'ajouter le dépôt. Il ne contient donc que le dernier dépôt : $5$, puis $7$, puis $9$, etc.
La boucle s'arrête quand un dépôt dépasse à lui seul $99$ €. Au passage $n$, le dépôt est $5 + 2(n - 1) = 2n + 3$. On cherche le plus petit entier $n$ tel que $2n + 3 > 99$, soit $n > 48$ : c'est $49$. Le lutin affiche $49$.

**5. a)** Pour $n = 4$ : $4 \\times (4 + 4) = 32$. C'est bien le total du tableau.

**b)** Le dépôt de la première semaine est $5$, et il augmente $n$ fois de $2$ jusqu'à la semaine $n + 1$ : il vaut $5 + 2n$. Après $n + 1$ semaines, la tirelire contient
$$n(n + 4) + 5 + 2n = n^2 + 4n + 5 + 2n = n^2 + 6n + 5.$$
La formule prévoit $(n + 1)\\big((n + 1) + 4\\big) = (n + 1)(n + 5) = n^2 + 5n + n + 5 = n^2 + 6n + 5$. Les deux expressions sont égales : la formule est encore vraie pour $n + 1$ semaines.

**Remarque.** La formule est vraie pour une semaine ($1 \\times 5 = 5$). D'après la question b), elle est donc vraie pour deux semaines, puis trois, et ainsi de suite.`
    },
    {
      id: "crpe-11-ds-04",
      title: "Une rosace de triangles",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un élève veut faire tracer au lutin un triangle rectangle isocèle dont les côtés de l'angle droit mesurent $100$ pas. Au départ, le lutin est au point $O$ et regarde vers la droite. Voici son script, où deux nombres $a$ et $b$ restent à trouver.

\`\`\`scratch
quand drapeau cliqué
effacer tout
stylo en position d'écriture
avancer de (100) pas
tourner à droite de 90 degrés
avancer de (100) pas
tourner à droite de b degrés
avancer de (a) pas
\`\`\`

1. Calculer la valeur exacte de $a$ pour que le lutin revienne au point $O$, puis sa valeur arrondie à l'unité.
2. Quels sont les angles du triangle tracé ? En déduire la valeur de $b$. Justifier.
3. On ajoute à la fin du script l'instruction « tourner à droite de 135 degrés ». Montrer que le lutin a retrouvé son orientation de départ.
4. On range les instructions de tracé du triangle, avec celle de la question 3, dans un bloc nommé « triangle ». On exécute le script suivant.

\`\`\`scratch
quand drapeau cliqué
effacer tout
stylo en position d'écriture
répéter 8 fois
    triangle
    tourner à droite de 45 degrés
\`\`\`

   a) Quelle transformation permet de passer d'un triangle au suivant ?
   b) Démontrer que les huit triangles font exactement le tour du point $O$, sans se chevaucher.
   c) Calculer l'aire de la figure obtenue, en pas carrés.
5. Un autre élève remplace $45$ par $60$ et $8$ par $6$. Obtient-il encore une figure sans espace vide autour de $O$ ? Justifier.`,
      solution: `**1.** Le triangle est rectangle, et les côtés de l'angle droit mesurent $100$ pas. D'après le théorème de Pythagore, $a^2 = 100^2 + 100^2 = 20\\,000$. Donc
$$a = \\sqrt{20\\,000} = \\sqrt{10\\,000 \\times 2} = 100\\sqrt{2} \\approx 141.$$

**2.** Le triangle est rectangle isocèle : il a un angle de $90°$ et deux angles égaux de $(180° - 90°) \\div 2 = 45°$.
Au deuxième sommet, l'angle entre les deux côtés est $45°$. Le lutin tourne de l'angle extérieur : $b = 180 - 45 = 135$.

**3.** Le lutin a tourné, toujours vers la droite, de $90 + 135 + 135 = 360$ degrés. Il a fait un tour complet sur lui-même : il regarde de nouveau vers la droite. Comme il est revenu en $O$, il a retrouvé sa position et son orientation de départ.

**4. a)** On passe d'un triangle au suivant par une rotation de centre $O$ et d'angle $45°$, dans le sens des aiguilles d'une montre.

**b)** Chaque triangle a en $O$ un angle de $45°$, et il est contenu dans cet angle. Le lutin tourne ensuite de $45°$ exactement : le triangle suivant commence là où le précédent finit. Les angles se suivent sans se chevaucher et sans laisser d'espace. En tout, $8 \\times 45° = 360°$ : les huit triangles font un tour complet.

<svg class="geo-svg-figure" viewBox="0 0 260 260" width="260" height="260" style="width:100%; max-width:260px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Huit triangles rectangles isocèles autour du point O. Chacun occupe un angle de 45 degrés en O ; ensemble, ils font un tour complet, sans se chevaucher." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="130,130 210,130 210,210" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 186.6,186.6 130,243.1" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 130,210 50,210" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 73.4,186.6 16.9,130" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 50,130 50,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 73.4,73.4 130,16.9" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 130,50 210,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="130,130 186.6,73.4 243.1,130" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="130" cy="130" r="3.5" fill="var(--text-main, #0f172a)"/></g></svg>

**c)** L'aire d'un triangle est $\\dfrac{100 \\times 100}{2} = 5\\,000$ pas carrés. Les triangles ne se chevauchent pas : l'aire totale est $8 \\times 5\\,000 = 40\\,000$ pas carrés.

**5.** Non. Le lutin fait encore un tour complet, car $6 \\times 60° = 360°$. Mais chaque triangle n'occupe que $45°$ autour de $O$ : il reste un espace vide de $60° - 45° = 15°$ entre deux triangles consécutifs.

**Erreur fréquente.** Choisir $b = 45$ : c'est l'angle entre les deux côtés, pas celui dont le lutin doit tourner.`
    },
    {
      id: "crpe-11-ds-05",
      title: "Compter les diviseurs",
      difficulty: 4,
      points: 8,
      statement: `On considère le script suivant. L'expression « n modulo d » donne le reste de la division euclidienne de n par d. Le nombre saisi est toujours un entier strictement positif.

\`\`\`scratch
quand drapeau cliqué
demander [Entier strictement positif ?] et attendre
mettre n à (réponse)
mettre c à (0)
mettre d à (1)
répéter jusqu'à ce que (d > n)
    si ((n modulo d) = 0) alors
        ajouter (1) à c
    ajouter (1) à d
dire (c)
\`\`\`

1. On saisit $12$.
   a) Dresser la liste des valeurs prises par d dans la boucle, et indiquer celles pour lesquelles c augmente.
   b) Quel nombre le lutin affiche-t-il ?
2. Que calcule ce script, de façon générale ? Expliquer le rôle des variables c et d.
3. Le lutin affiche $2$. Que peut-on dire du nombre saisi ? Justifier, puis écrire les lignes qui remplaceraient la dernière instruction pour que le lutin dise « Premier » ou « Pas premier ».
4. Un élève place l'instruction « ajouter (1) à d » à l'intérieur du bloc « si ». Que se passe-t-il si l'on saisit $12$ ?
5. On cherche les nombres pour lesquels le lutin affiche un résultat impair.
   a) Écrire la liste des diviseurs de $36$, puis de $40$, en les regroupant par paires dont le produit est le nombre.
   b) Démontrer que le résultat est impair si et seulement si le nombre saisi est le carré d'un entier.
   c) Donner tous les nombres inférieurs ou égaux à $100$ pour lesquels le résultat affiché est impair.`,
      solution: `**1. a)** d prend toutes les valeurs entières de $1$ à $12$. La variable c augmente quand le reste de $12$ par d est nul, c'est-à-dire pour $1$, $2$, $3$, $4$, $6$ et $12$. Quand d vaut $13$, la condition « d > n » est vraie et la boucle s'arrête.

**b)** c a augmenté six fois en partant de $0$ : le lutin affiche $6$.

**2.** Le script compte les diviseurs positifs du nombre saisi. La variable d parcourt tous les entiers de $1$ à n : ce sont les diviseurs à tester. La variable c est un compteur : elle augmente de $1$ chaque fois que d divise n.

**3.** Le nombre saisi a exactement deux diviseurs positifs : c'est la définition d'un nombre premier. On remplace « dire (c) » par :

\`\`\`scratch
si (c = 2) alors
    dire [Premier]
sinon
    dire [Pas premier]
\`\`\`

**4.** Pour d égal à $1$, $2$, $3$ et $4$, le reste est nul : c et d augmentent. d vaut alors $5$. Or $12 = 5 \\times 2 + 2$ : le reste n'est pas nul, donc l'instruction n'est plus exécutée. d reste égale à $5$ pour toujours, et la condition « d > n » n'est jamais vraie : la boucle ne s'arrête pas.

**5. a)** Diviseurs de $36$ : $1$ et $36$, $2$ et $18$, $3$ et $12$, $4$ et $9$, puis $6$ avec lui-même. Il y en a $9$.
Diviseurs de $40$ : $1$ et $40$, $2$ et $20$, $4$ et $10$, $5$ et $8$. Il y en a $8$.

**b)** Si $d$ divise $n$, alors $n = d \\times q$, et $q$ divise aussi $n$. On peut donc associer chaque diviseur $d$ au diviseur $q = \\dfrac{n}{d}$. Ces deux diviseurs sont différents, sauf si $d = q$, c'est-à-dire si $n = d^2$.
• Si $n$ n'est pas le carré d'un entier, tous les diviseurs se regroupent par paires : leur nombre est pair.
• Si $n = k^2$, avec $k$ entier strictement positif, tous les diviseurs se regroupent par paires, sauf $k$, qui est associé à lui-même : leur nombre est impair.

Le résultat est donc impair si et seulement si $n$ est le carré d'un entier.

**c)** Ce sont les carrés compris entre $1$ et $100$ : $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$ et $100$.

**Erreur fréquente.** Croire que « répéter jusqu'à ce que (d > n) » s'arrête quand d vaut n : le passage avec d égal à n est bien effectué, et il est nécessaire, car n est un diviseur de lui-même.`
    }
  ]
});

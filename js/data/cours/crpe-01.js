/**
 * Cours crpe-01 : Nombres entiers, numération et arithmétique. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-01'] = {
    title: r`PE-01 : Nombres entiers, numération et arithmétique`,
    domain: r`Nombres et calculs`,
    intro: r`Une classe de $50$ élèves part en minibus de $8$ places. Combien de minibus faut-il ? La calculatrice affiche $6{,}25$. Personne ne loue $6{,}25$ minibus : il faut réfléchir au **reste**.

**La question du chapitre :** comment sont faits les nombres entiers ? On apprend à lire un nombre, à le partager, puis à le casser en morceaux plus petits. Aucune connaissance préalable n'est nécessaire, à part les tables de multiplication.`,
    prerequis: [
      { pour: r`additionner, soustraire et multiplier des nombres entiers` },
      { pour: r`les tables de multiplication de $2$ à $10$` }
    ],
    objectives: [
      r`Expliquer la valeur d'un chiffre selon son rang ; distinguer chiffre et nombre de dizaines.`,
      r`Écrire une division euclidienne et interpréter son reste dans un problème.`,
      r`Utiliser les critères de divisibilité par $2$, $3$, $4$, $5$, $9$ et $10$, et justifier celui de $9$.`,
      r`Reconnaître un nombre premier et décomposer un entier en produit de facteurs premiers.`,
      r`Trouver le plus grand diviseur commun ou le plus petit multiple commun de deux nombres.`,
      r`Démontrer une propriété des entiers avec une lettre.`
    ],
    keyPoints: [
      {
        title: r`1. Que vaut un chiffre dans un nombre ?`,
        content: r`Nous écrivons tous les nombres avec dix chiffres seulement, de $0$ à $9$. L'astuce est la **position** : la valeur d'un chiffre dépend de sa place.

:::idee On regroupe par dix
Dix unités forment une dizaine. Dix dizaines forment une centaine. Dix centaines forment un millier. À chaque pas vers la gauche, un chiffre vaut dix fois plus.
:::

| Milliers | Centaines | Dizaines | Unités |
|:---:|:---:|:---:|:---:|
| $4$ | $7$ | $2$ | $5$ |

:::exemple Lire $4\,725$
$$4\,725 = 4 \times 1\,000 + 7 \times 100 + 2 \times 10 + 5.$$
Le chiffre $7$ est celui des centaines : il vaut $700$.
:::

:::definition Chiffre et nombre
• Le **chiffre des centaines** est celui qui est écrit dans la colonne des centaines.
• Le **nombre de centaines** est le nombre de paquets de cent que l'on peut former en tout.
:::

:::exemple Combien de centaines dans $4\,725$ ?
Le chiffre des centaines est $7$. Mais chaque millier contient aussi $10$ centaines : $4$ milliers en donnent $40$. En tout, il y a $40 + 7 = 47$ centaines.

On vérifie : $4\,725 = 47 \times 100 + 25$.
:::

**Méthode rapide :** pour lire le nombre de centaines, on cache les deux derniers chiffres. Pour le nombre de dizaines, on cache seulement le dernier.

:::question Combien y a-t-il de dizaines dans $3\,482$ ?
Il y en a $348$ : $3\,482 = 348 \times 10 + 2$. Le **chiffre** des dizaines, lui, est $8$.
:::

:::remarque Combien de nombres à trois chiffres ?
Un nombre à trois chiffres est compris entre $100$ et $999$. Plus généralement, un entier écrit avec $n$ chiffres est compris entre $10^{n-1}$ et $10^n - 1$.
:::`
      },
      {
        title: r`2. Partager avec un reste : la division euclidienne`,
        content: r`On veut ranger $17$ jetons par paquets de $5$. On forme $3$ paquets, et il reste $2$ jetons.

<svg class="geo-svg-figure" viewBox="0 0 345 116" width="345" height="116" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Dix-sept jetons rangés en trois paquets de cinq ; il reste deux jetons. On écrit 17 = 5 × 3 + 2." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="12" y="14" width="80" height="42" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><circle cx="22" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="37" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="52" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="67" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="82" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><text x="52" y="76" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">5</text><rect x="102" y="14" width="80" height="42" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><circle cx="112" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="127" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="142" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="157" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="172" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><text x="142" y="76" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">5</text><rect x="192" y="14" width="80" height="42" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><circle cx="202" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="217" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="232" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="247" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="262" cy="35" r="5.5" fill="var(--fig-bleu, #2563eb)"/><text x="232" y="76" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">5</text><circle cx="296" cy="35" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="314" cy="35" r="5.5" fill="var(--fig-rouge, #dc2626)"/><text x="305" y="76" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">reste 2</text><text x="170" y="106" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">17 = 5 × 3 + 2</text></g></svg>

:::theoreme Division euclidienne
Soient $a$ un entier positif ou nul et $b$ un entier strictement positif. Il existe un seul couple d'entiers $(q ; r)$ tel que
$$a = b \times q + r \quad \text{et} \quad 0 \leq r < b.$$
$a$ est le **dividende**, $b$ le **diviseur**, $q$ le **quotient** et $r$ le **reste**.
:::

:::idee Pourquoi le reste est-il plus petit que le diviseur ?
S'il restait $5$ jetons ou plus, on pourrait former un paquet de plus. Le partage ne serait pas terminé.
:::

:::exemple Diviser $257$ par $12$
On cherche le plus grand multiple de $12$ qui ne dépasse pas $257$ : $12 \times 21 = 252$, alors que $12 \times 22 = 264$ est trop grand.

Il reste $257 - 252 = 5$, donc $257 = 12 \times 21 + 5$, avec $5 < 12$.
:::

:::attention Une égalité vraie n'est pas toujours une division euclidienne
$50 = 6 \times 7 + 8$ est une égalité vraie. Ce n'est pas la division euclidienne de $50$ par $6$, car le reste $8$ est plus grand que $6$. La bonne écriture est $50 = 6 \times 8 + 2$.
:::

**Le reste répond parfois à la question.** Selon le problème, on garde le quotient ou on ajoute $1$.

| Situation, avec $50 = 8 \times 6 + 2$ | Réponse |
|:---|:---|
| Combien de paquets **complets** de $8$ gâteaux avec $50$ gâteaux ? | $6$ paquets (il reste $2$ gâteaux) |
| Combien de minibus de $8$ places pour $50$ élèves ? | $7$ minibus (les $2$ derniers élèves doivent monter aussi) |`
      },
      {
        title: r`3. Multiples, diviseurs, nombres pairs et impairs`,
        content: r`Quand le reste est nul, le partage tombe juste. Ce cas porte un nom.

:::definition Multiple et diviseur
Soient $a$ et $b$ deux entiers, avec $b \neq 0$. Si $a = b \times q$ avec $q$ entier, on dit que :

• $a$ est un **multiple** de $b$ ;
• $b$ est un **diviseur** de $a$, ou que $b$ **divise** $a$ ;
• $a$ est **divisible** par $b$.
:::

:::exemple
$84 = 12 \times 7$. Donc $84$ est un multiple de $12$ et de $7$. Les nombres $12$ et $7$ sont des diviseurs de $84$.
:::

:::exemple Trouver tous les diviseurs de $18$
On cherche les produits égaux à $18$, dans l'ordre : $1 \times 18$, $2 \times 9$, $3 \times 6$. Ni $4$ ni $5$ ne conviennent, et avec $6$ on retrouve un produit déjà écrit.

Les diviseurs de $18$ sont $1$, $2$, $3$, $6$, $9$ et $18$.
:::

:::definition Pair et impair
• Un entier est **pair** s'il est multiple de $2$ : il s'écrit $2k$, avec $k$ entier.
• Sinon, il est **impair** : il s'écrit $2k + 1$, avec $k$ entier.
:::

<svg class="geo-svg-figure" viewBox="0 0 356 86" width="356" height="86" style="width:100%; max-width:356px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, 14 jetons rangés deux par deux, sans reste : 14 est pair. À droite, 15 jetons rangés deux par deux : il en reste un tout seul, 15 est impair." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><circle cx="20" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="20" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="40" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="40" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="60" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="60" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="80" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="80" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="100" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="100" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="120" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="120" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="140" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="140" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="200" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="200" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="220" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="220" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="240" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="240" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="260" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="260" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="280" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="280" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="300" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="300" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="320" cy="24" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="320" cy="44" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="340" cy="24" r="6" fill="var(--fig-rouge, #dc2626)"/><text x="80" y="76" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">14 : deux par deux</text><text x="262" y="76" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">15 : un tout seul</text></g></svg>

:::exemple
$14 = 2 \times 7$ est pair. $15 = 2 \times 7 + 1$ est impair : en rangeant $15$ jetons deux par deux, il en reste un tout seul.
:::

:::question Zéro est-il pair ?
Oui : $0 = 2 \times 0$. Il s'écrit bien $2k$ avec $k = 0$. D'ailleurs, zéro est un multiple de tous les nombres.
:::`
      },
      {
        title: r`4. Reconnaître vite un multiple : les critères de divisibilité`,
        content: r`Un critère permet de répondre sans poser la division.

| Divisible par | Ce qu'on regarde | Exemple |
|:---:|:---|:---|
| $2$ | Le chiffre des unités est $0$, $2$, $4$, $6$ ou $8$ | $736$ |
| $5$ | Le chiffre des unités est $0$ ou $5$ | $1\,085$ |
| $10$ | Le chiffre des unités est $0$ | $430$ |
| $4$ | Les deux derniers chiffres forment un multiple de $4$ | $7\,916$, car $16 = 4 \times 4$ |
| $3$ | La **somme des chiffres** est un multiple de $3$ | $471$, car $4 + 7 + 1 = 12$ |
| $9$ | La **somme des chiffres** est un multiple de $9$ | $5\,238$, car $5 + 2 + 3 + 8 = 18$ |

:::idee Pourquoi le dernier chiffre suffit-il pour $2$ et $5$ ?
Un nombre est fait de dizaines entières et d'unités : $736 = 73 \times 10 + 6$. Les dizaines sont toujours divisibles par $2$ et par $5$, car $10 = 2 \times 5$. Seules les unités peuvent poser problème.

Pour $4$, on raisonne de même avec les centaines : $100 = 4 \times 25$.
:::

:::exemple Pourquoi additionner les chiffres pour $9$ ?
On écrit $10 = 9 + 1$ et $100 = 99 + 1$. Pour $471$ :
$$471 = 4 \times (99 + 1) + 7 \times (9 + 1) + 1.$$
On regroupe : $471 = (4 \times 99 + 7 \times 9) + (4 + 7 + 1)$. La première parenthèse est un multiple de $9$, donc aussi de $3$. Tout dépend de la seconde : la somme des chiffres.
:::

:::demonstration Critères de divisibilité par $9$ et par $3$, pour un nombre à trois chiffres
1. Soit $N$ un nombre dont les chiffres sont $a$, $b$ et $c$ : $N = 100a + 10b + c$.
2. On écrit $100a = 99a + a$ et $10b = 9b + b$.
3. Donc $N = 99a + 9b + (a + b + c) = 9(11a + b) + (a + b + c)$.
4. $9(11a + b)$ est un multiple de $9$. Donc $N$ et $a + b + c$ ont le même reste dans la division par $9$. En particulier, l'un est divisible par $9$ si et seulement si l'autre l'est.
5. $9(11a + b)$ est aussi un multiple de $3$ : la même conclusion vaut pour $3$.
6. Avec plus de chiffres, le raisonnement est identique, car $1\,000 = 999 + 1$, et ainsi de suite.
:::

:::question $5\,238$ est divisible par $2$ et par $9$. Est-il divisible par $18$ ?
Oui, car $2$ et $9$ n'ont pas d'autre diviseur commun que $1$. On vérifie : $5\,238 = 18 \times 291$.
:::

:::contre-exemple Divisible par $2$ et par $4$, mais pas par $8$
$12$ est divisible par $2$ et par $4$, mais pas par $8 = 2 \times 4$. On ne peut multiplier deux critères que si les deux nombres sont **premiers entre eux** : leur seul diviseur positif commun est $1$.
:::`
      },
      {
        title: r`5. Les nombres premiers`,
        content: r`Certains nombres ne se partagent pas : avec $7$ jetons, on ne peut former aucun rectangle, sauf une seule ligne de $7$.

<svg class="geo-svg-figure" viewBox="0 0 330 88" width="330" height="88" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, 7 jetons sur une seule ligne : 7 est premier. À droite, 6 jetons rangés en rectangle de 2 lignes et 3 colonnes : 6 n’est pas premier." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><circle cx="18" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="35" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="52" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="69" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="86" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="103" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="120" cy="38" r="5.5" fill="var(--fig-rouge, #dc2626)"/><text x="69" y="78" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">7 : une seule ligne</text><circle cx="230" cy="28" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="250" cy="28" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="270" cy="28" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="230" cy="48" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="250" cy="48" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="270" cy="48" r="5.5" fill="var(--fig-bleu, #2563eb)"/><text x="250" y="78" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">6 = 2 × 3</text></g></svg>

:::definition Nombre premier
Un nombre **premier** est un entier positif qui a **exactement deux** diviseurs positifs : $1$ et lui-même.
:::

:::exemple Les premiers à connaître
$2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$ et $29$ sont les nombres premiers inférieurs à $30$.

$21$ n'en fait pas partie, car $21 = 3 \times 7$.
:::

:::attention Le cas de $1$
$1$ n'est pas premier : il n'a qu'un seul diviseur, lui-même. Et $2$ est le seul nombre premier pair.
:::

:::propriete Tester si un nombre est premier
Pour savoir si $n$ est premier, il suffit d'essayer de le diviser par les nombres premiers $2$, $3$, $5$, $7$… On s'arrête dès que le **carré** du nombre essayé dépasse $n$.
:::

:::idee Pourquoi peut-on s'arrêter si tôt ?
Si $n = a \times b$, les deux facteurs ne peuvent pas être tous les deux « grands ». Le plus petit des deux, multiplié par lui-même, ne dépasse pas $n$. Si $n$ n'est pas premier, on trouve donc forcément un diviseur avant cette limite.
:::

:::exemple $97$ est-il premier ?
• $97$ est impair : pas divisible par $2$.
• $9 + 7 = 16$ : pas divisible par $3$.
• Il ne finit ni par $0$ ni par $5$ : pas divisible par $5$.
• $97 = 7 \times 13 + 6$ : pas divisible par $7$.

Le nombre premier suivant est $11$, et $11 \times 11 = 121$ dépasse $97$. On s'arrête : $97$ est premier.
:::`
      },
      {
        title: r`6. Casser un nombre en facteurs premiers`,
        content: r`Les nombres premiers sont les briques des entiers : tout nombre se construit en les multipliant.

:::theoreme Décomposition en facteurs premiers
Tout entier supérieur ou égal à $2$ s'écrit comme un produit de nombres premiers. Cette écriture est **unique**, à l'ordre des facteurs près.
:::

<svg class="geo-svg-figure" viewBox="0 0 310 196" width="310" height="196" style="width:100%; max-width:310px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre de décomposition de 360 : 360 = 36 × 10, puis 36 = 4 × 9 et 10 = 2 × 5, puis 4 = 2 × 2 et 9 = 3 × 3. Les nombres premiers entourés sont 2, 2, 3, 3, 2 et 5." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="146.2" y1="31.5" x2="113.8" y2="58.5" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="175.3" y1="29.5" x2="224.7" y2="60.5" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="88.2" y1="83.6" x2="66.8" y2="108.4" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="111.8" y1="83.6" x2="133.2" y2="108.4" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="232.2" y1="86.2" x2="222.8" y2="105.8" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="251" y1="84.3" x2="269" y2="107.7" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="47.2" y1="138.2" x2="37.8" y2="157.8" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="62.8" y1="138.2" x2="72.2" y2="157.8" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="137.2" y1="138.2" x2="127.8" y2="157.8" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="152.8" y1="138.2" x2="162.2" y2="157.8" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="160" y="25.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">360</text><text x="100" y="75.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">36</text><text x="240" y="75.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">10</text><text x="55" y="127.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">4</text><text x="145" y="127.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">9</text><circle cx="215" cy="122" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="215" y="127.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">2</text><circle cx="280" cy="122" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="280" y="127.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">5</text><circle cx="30" cy="174" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="30" y="179.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">2</text><circle cx="80" cy="174" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="80" y="179.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">2</text><circle cx="120" cy="174" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="120" y="179.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">3</text><circle cx="170" cy="174" r="14" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="170" y="179.5" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">3</text></g></svg>

:::exemple Décomposer $360$
On divise par le plus petit nombre premier possible, aussi longtemps que cela tombe juste :

| Nombre | Diviseur premier | Quotient |
|:---:|:---:|:---:|
| $360$ | $2$ | $180$ |
| $180$ | $2$ | $90$ |
| $90$ | $2$ | $45$ |
| $45$ | $3$ | $15$ |
| $15$ | $3$ | $5$ |
| $5$ | $5$ | $1$ |

Donc $360 = 2 \times 2 \times 2 \times 3 \times 3 \times 5 = 2^3 \times 3^2 \times 5$.
:::

La notation $2^3$ signifie $2 \times 2 \times 2$ : trois facteurs égaux à $2$.

:::question Un élève écrit $60 = 4 \times 15$ et dit qu'il a fini. Que lui répondre ?
L'égalité est juste, mais $4$ et $15$ ne sont pas premiers. Il faut continuer : $4 = 2 \times 2$ et $15 = 3 \times 5$, donc $60 = 2^2 \times 3 \times 5$.
:::`
      },
      {
        title: r`7. Partages et rendez-vous : diviseurs et multiples communs`,
        content: r`Deux grandes familles de problèmes utilisent la décomposition.

:::definition
• Un **diviseur commun** à deux nombres divise les deux. On cherche souvent le **plus grand**.
• Un **multiple commun** à deux nombres est multiple des deux. On cherche souvent le **plus petit** multiple commun non nul.
:::

:::propriete Les lire sur les décompositions
On décompose les deux nombres en facteurs premiers.

• **Plus grand diviseur commun** : on garde les facteurs présents **dans les deux**, avec le plus petit exposant.
• **Plus petit multiple commun** : on garde **tous** les facteurs présents, avec le plus grand exposant.
:::

:::exemple Avec $24$ et $36$
$24 = 2^3 \times 3$ et $36 = 2^2 \times 3^2$.

• Plus grand diviseur commun : $2^2 \times 3 = 12$. En effet, $24 = 12 \times 2$ et $36 = 12 \times 3$.
• Plus petit multiple commun : $2^3 \times 3^2 = 72$. En effet, $72 = 24 \times 3 = 36 \times 2$.
:::

:::idee Pourquoi le plus petit exposant ?
Un diviseur commun ne peut contenir que des briques présentes des deux côtés. $24$ contient trois briques « $2$ », mais $36$ n'en contient que deux : le diviseur commun en contient au plus deux. Un multiple commun, lui, doit contenir toutes les briques de chacun.
:::

| Mots du problème | Ce qu'on cherche |
|:---|:---|
| « lots identiques », « tout utiliser », « le plus grand nombre de… » | le plus grand diviseur commun |
| « en même temps », « de nouveau ensemble », « face à face », engrenages | le plus petit multiple commun |

:::question Une lampe clignote toutes les $6$ secondes, une autre toutes les $8$ secondes. Elles viennent de clignoter ensemble. Dans combien de temps recommenceront-elles ?
C'est un rendez-vous : on cherche le plus petit multiple commun. $6 = 2 \times 3$ et $8 = 2^3$, donc il vaut $2^3 \times 3 = 24$. Elles clignoteront ensemble dans $24$ secondes.
:::

**Une application directe :** simplifier une fraction. $\dfrac{24}{36} = \dfrac{12 \times 2}{12 \times 3} = \dfrac{2}{3}$. On a divisé en haut et en bas par le plus grand diviseur commun : la fraction est irréductible.`
      },
      {
        title: r`8. Au concours : erreurs d'élèves fréquentes`,
        content: r`On demande souvent d'analyser une réponse d'élève : décrire l'erreur, dire d'où elle vient, proposer une aide.

| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| « Dans $352$, il y a $5$ dizaines. » | Il confond le **chiffre** et le **nombre** de dizaines. | Échanger les $3$ centaines contre $30$ dizaines avec du matériel. |
| $50 = 6 \times 7 + 8$ | Le reste est plus grand que le diviseur. | Demander : « Peut-on faire encore un paquet ? » |
| « Pour $50$ élèves, il faut $6$ minibus de $8$ places. » | Il oublie d'interpréter le reste. | Faire dessiner les minibus et placer les élèves. |

:::exemple Rédiger une analyse
« L'élève répond $5$ : il a lu le chiffre écrit dans la colonne des dizaines. Il n'a pas compté les dizaines contenues dans les $3$ centaines. Or $352 = 35 \times 10 + 2$ : il y a $35$ dizaines. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Trouver le plus grand nombre de lots identiques`,
        example: r`Un fleuriste a $84$ roses et $60$ tulipes. Il veut faire le plus grand nombre possible de bouquets identiques, en utilisant toutes les fleurs. Combien de bouquets fait-il, et que contient chacun ?`,
        steps: [
          r`**Traduire.** Le nombre de bouquets doit diviser $84$ et diviser $60$. On cherche le **plus grand** diviseur commun.`,
          r`**Décomposer.** $84 = 2^2 \times 3 \times 7$ et $60 = 2^2 \times 3 \times 5$.`,
          r`**Garder les facteurs communs.** $2^2 \times 3 = 12$.`,
          r`**Calculer le contenu d'un lot.** $84 \div 12 = 7$ roses et $60 \div 12 = 5$ tulipes.`,
          r`**Contrôler et conclure.** $12 \times 7 = 84$ et $12 \times 5 = 60$. Il fait $12$ bouquets, chacun de $7$ roses et $5$ tulipes.`
        ]
      },
      {
        title: r`Méthode : Trouver quand deux événements se reproduisent ensemble`,
        example: r`Un bus A passe toutes les $12$ minutes, un bus B toutes les $18$ minutes. Ils partent ensemble à 8 h. À quelle heure partiront-ils de nouveau ensemble ?`,
        steps: [
          r`**Traduire.** Le nombre de minutes écoulées doit être multiple de $12$ et de $18$. On cherche le **plus petit** multiple commun.`,
          r`**Décomposer.** $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$.`,
          r`**Garder tous les facteurs, avec le plus grand exposant.** $2^2 \times 3^2 = 36$.`,
          r`**Contrôler et conclure.** $36 = 12 \times 3 = 18 \times 2$. Ils repartiront ensemble après $36$ minutes, à 8 h 36.`
        ]
      },
      {
        title: r`Méthode : Démontrer une propriété des entiers avec une lettre`,
        example: r`Montrer que la somme de trois entiers consécutifs est toujours un multiple de $3$.`,
        steps: [
          r`**Essayer.** $4 + 5 + 6 = 15 = 3 \times 5$. L'exemple aide à comprendre, mais il ne prouve rien pour les autres nombres.`,
          r`**Nommer.** On note $n$ le plus petit. Les trois entiers sont $n$, $n + 1$ et $n + 2$.`,
          r`**Calculer.** $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$.`,
          r`**Conclure.** $n + 1$ est un entier, donc la somme est un multiple de $3$, quel que soit $n$.`
        ]
      },
      {
        title: r`Méthode : Démontrer avec la parité`,
        example: r`Montrer que le carré d'un nombre impair est toujours impair.`,
        steps: [
          r`**Nommer.** Soit $n$ un entier impair. Il s'écrit $n = 2k + 1$, avec $k$ entier.`,
          r`**Calculer.** $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.`,
          r`**Faire apparaître « $2$ fois un entier, plus $1$ ».** $n^2 = 2(2k^2 + 2k) + 1$.`,
          r`**Conclure.** $2k^2 + 2k$ est un entier, donc $n^2$ est impair. Contrôle : $7^2 = 49$ est bien impair.`
        ]
      },
      {
        title: r`Méthode : Dire si un nombre est premier`,
        example: r`Les nombres $143$ et $149$ sont-ils premiers ?`,
        steps: [
          r`**Jusqu'où chercher ?** $11^2 = 121$ et $13^2 = 169$. Il suffit d'essayer $2$, $3$, $5$, $7$ et $11$.`,
          r`**Tester $143$.** Il n'est divisible ni par $2$, ni par $3$ ($1 + 4 + 3 = 8$), ni par $5$, ni par $7$ ($143 = 7 \times 20 + 3$). Mais $143 = 11 \times 13$.`,
          r`**Tester $149$.** Ni par $2$, ni par $3$ ($1 + 4 + 9 = 14$), ni par $5$, ni par $7$ ($149 = 7 \times 21 + 2$), ni par $11$ ($149 = 11 \times 13 + 6$).`,
          r`**Conclure.** $143$ n'est pas premier ; $149$ est premier.`
        ]
      }
    ],
    traps: [
      r`$1$ n'est pas un nombre premier : il n'a qu'un seul diviseur.`,
      r`Être divisible par $2$ et par $4$ n'entraîne pas d'être divisible par $8$ : $12$ est un contre-exemple. On ne multiplie deux critères que pour des nombres premiers entre eux.`,
      r`Vérifier une propriété sur quelques exemples ne la démontre pas. En revanche, un seul contre-exemple suffit pour montrer qu'elle est fausse.`,
      r`Le reste doit être strictement inférieur au diviseur. S'il est plus grand, on peut encore former un paquet.`,
      r`« Le plus grand diviseur commun » n'est jamais plus grand que les deux nombres. « Le plus petit multiple commun » n'est jamais plus petit qu'eux. C'est un bon contrôle.`
    ],
    recap: [
      r`Dans $4\,725$, le chiffre des centaines est $7$, mais le nombre de centaines est $47$.`,
      r`Division euclidienne : $a = b \times q + r$ avec $0 \leq r < b$.`,
      r`Pair : $2k$. Impair : $2k + 1$.`,
      r`Par $3$ ou par $9$ : on additionne les chiffres. Par $4$ : on regarde les deux derniers chiffres.`,
      r`Un nombre premier a exactement deux diviseurs. $1$ n'est pas premier.`,
      r`$360 = 2^3 \times 3^2 \times 5$ : la décomposition en facteurs premiers est unique.`,
      r`Lots identiques : plus grand diviseur commun. Rendez-vous : plus petit multiple commun.`
    ],
    flashcards: [
      { q: r`Quel est le nombre de dizaines de $3\,482$ ?`, a: r`$348$ (le chiffre des dizaines est $8$).` },
      { q: r`Quelle condition porte sur le reste $r$ dans la division euclidienne de $a$ par $b$ ?`, a: r`$0 \leq r < b$.` },
      { q: r`Quel est le critère de divisibilité par $9$ ?`, a: r`La somme des chiffres est divisible par $9$.` },
      { q: r`Quelle est la décomposition de $72$ en facteurs premiers ?`, a: r`$72 = 2^3 \times 3^2$.` },
      { q: r`Comment s'écrit un nombre impair ?`, a: r`$2k + 1$, avec $k$ entier.` },
      { q: r`Pourquoi $1$ n'est-il pas premier ?`, a: r`Il n'a qu'un seul diviseur positif ; un nombre premier en a exactement deux.` },
      { q: r`Quel est le plus petit multiple commun de $6$ et $8$ ?`, a: r`$24$.` },
      { q: r`Comment montrer qu'une affirmation générale est fausse ?`, a: r`En donnant un seul contre-exemple.` }
    ]
  };
})();

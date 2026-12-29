/**
 * Agrégation, chapitre 28 : dix planches d'exercices pour la seconde épreuve orale de l'interne.
 * Sujets 302, 305, 313, 321, 325 (algèbre et géométrie), 404, 415, 416, 421, 425 (analyse et probabilités),
 * en complément des cinq planches d'AG-27. Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-28';
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s.trim() + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';

  const FIG_ACP = '<svg class="geo-svg-figure" viewBox="0 0 340 350" width="340" height="350" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre points (1 ; 1), (3 ; 2), (3 ; 6) et (5 ; 7) et leur centre de gravité G (3 ; 4). La droite D, de pente 2, passe par G ; de petits segments perpendiculaires à D la relient à chaque point. La droite de régression, de pente 1,5 et tracée en pointillés, passe aussi par G." xmlns="http://www.w3.org/2000/svg">'
    + '<g stroke="var(--text-muted, #64748b)" stroke-width="1.2"><line x1="25" y1="330" x2="325" y2="330"/><line x1="40" y1="345" x2="40" y2="10"/><line x1="80" y1="326" x2="80" y2="334"/><line x1="36" y1="290" x2="44" y2="290"/></g>'
    + '<g fill="var(--text-muted, #64748b)" font-size="13" font-family="system-ui, sans-serif"><text x="76" y="348">1</text><text x="23" y="294">1</text><text x="318" y="322">x</text><text x="48" y="18">y</text></g>'
    + '<line x1="60" y1="320" x2="256" y2="26" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 5"/>'
    + '<line x1="80" y1="330" x2="236" y2="18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/>'
    + '<g stroke="var(--fig-rouge, #dc2626)" stroke-width="2"><line x1="80" y1="290" x2="96" y2="298"/><line x1="160" y1="250" x2="128" y2="234"/><line x1="160" y1="90" x2="192" y2="106"/><line x1="240" y1="50" x2="224" y2="42"/></g>'
    + '<g fill="var(--text-main, #0f172a)"><circle cx="80" cy="290" r="4.5"/><circle cx="160" cy="250" r="4.5"/><circle cx="160" cy="90" r="4.5"/><circle cx="240" cy="50" r="4.5"/></g>'
    + '<circle cx="160" cy="170" r="4.5" fill="var(--fig-vert, #047857)"/>'
    + '<g font-size="14" font-family="system-ui, sans-serif"><text x="140" y="166" fill="var(--fig-vert, #047857)">G</text><text x="212" y="20" fill="var(--fig-bleu, #2563eb)">D</text><text x="264" y="30" fill="var(--fig-orange, #b45309)">régression</text></g></svg>';

  const PLANCHES_ALGEBRE = [
    {
      title: '1. Comment se servir de ces planches',
      content: r`Le jour de l'épreuve, vous remettez au jury une feuille de **trois à six énoncés**. Vous motivez vos choix pendant dix minutes au plus, puis vous résolvez **un** exercice au tableau en quinze minutes au plus. Le jury interroge ensuite sur toute la feuille, et peut aussi poser un exercice qui n'y figure pas.

Chacune des dix planches suit cet ordre.

| Moment de l'épreuve | Ce que donne la planche |
|:---|:---|
| Feuille remise au jury | fil conducteur, objectifs, quatre énoncés gradués |
| Motivation (10 min au plus) | raison de chaque exercice, ordre, difficultés prévues |
| Résolution (15 min au plus) | un corrigé complet, rédigé étape par étape |
| Questions du jury | solution des autres exercices, prolongements, questions et réponses |

:::methode Travailler une planche en quatre temps
**1. Chercher** les quatre exercices, papier et crayon, sans ouvrir les corrigés.
**2. Rédiger** la motivation en cinq phrases, puis la comparer à celle de la planche.
**3. Refaire au tableau** l'exercice à présenter, sans notes, avec un chronomètre. Les corrigés sont plus détaillés qu'un exposé : décider d'avance ce que l'on écrit et ce que l'on dit seulement.
**4. Modifier** la planche : retirer un exercice, en ajouter un des vôtres, et dire pourquoi.
:::

:::attention
Une planche récitée ne résiste pas à deux questions. Ne gardez que les exercices dont vous sauriez inventer une variante. Les intitulés sont ceux de la session 2025 : vérifiez ceux de la vôtre.
:::

Les cinq autres planches du site (sujets 304, 318, 402, 417 et 428) sont dans le chapitre AG-27.`
    },

    // ------------------------------------------------------------------ 302
    {
      title: '2. Planche, sujet 302 : permutations d\'un ensemble fini',
      content: r`**Fil conducteur.** Tout se lit sur la décomposition en cycles disjoints : l'ordre, les puissances, la signature, et même la chance de gagner à un jeu.

**Objectifs pédagogiques**

• Calculer avec une permutation à partir de ses cycles.
• Traduire une situation concrète par une permutation.
• Dénombrer des permutations selon la longueur de leurs cycles.
• Employer la signature comme invariant pour démontrer une impossibilité.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Soit $\sigma \in \mathfrak{S}_9$ définie par
$$\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 \\ 4 & 1 & 9 & 7 & 3 & 8 & 2 & 6 & 5 \end{pmatrix}.$$
Déterminer son ordre, sa signature et $\sigma^{2027}$. Existe-t-il $\tau \in \mathfrak{S}_9$ telle que $\tau^2 = \sigma$ ?
:::

:::exemple Exercice 2 (application, avec un programme)
On coupe un paquet de $2n$ cartes ($n \geq 2$) en deux moitiés égales, puis on les intercale exactement, une carte de chaque moitié à tour de rôle ; la carte du dessus reste au-dessus.
1. Repérer les cartes par leur position, de $0$ à $2n - 1$, et décrire la permutation obtenue.
2. Après combien de mélanges un paquet de $52$ cartes retrouve-t-il son ordre initial ?
3. Écrire un programme qui répond pour un paquet quelconque, et comparer $52$ et $54$ cartes.
:::

:::exemple Exercice 3 (recherche, à présenter)
$2n$ joueurs numérotés font équipe. Dans $2n$ tiroirs numérotés, on a rangé au hasard les numéros $1$ à $2n$, un par tiroir. Chacun à son tour, sans rien dire aux autres, un joueur ouvre au plus $n$ tiroirs, puis les referme. L'équipe gagne si **chaque** joueur a trouvé son propre numéro.

Stratégie : le joueur $i$ ouvre le tiroir $i$, puis le tiroir dont il vient de lire le numéro, et ainsi de suite.
1. À quelle condition sur la répartition l'équipe gagne-t-elle ?
2. Calculer la probabilité $p_n$ de gagner.
3. Étudier la limite de $(p_n)$, puis comparer avec des ouvertures au hasard pour $n = 50$.
:::

:::exemple Exercice 4 (approfondissement)
Au jeu de taquin, quinze pièces numérotées occupent une grille $4 \times 4$ où une case reste vide ; un coup fait glisser dans la case vide une pièce voisine. On part de la position rangée, case vide en bas à droite. Peut-on arriver à la même position avec les seules pièces $14$ et $15$ échangées ?
:::

:::methode Motiver ce choix devant le jury
**Ordre.** L'exercice 1 installe l'outil. L'exercice 2 fait de l'ordre d'une permutation une vraie question et relie le sujet à l'arithmétique. L'exercice 3 passe d'une permutation à **toutes** les permutations. L'exercice 4 utilise la signature sans rien calculer.
**Difficultés prévues.** Exercice 2 : trouver la formule unique $i \mapsto 2i$ modulo $2n - 1$. Exercice 3 : voir qu'un seul cycle peut être trop long. Exercice 4 : penser à la couleur de la case vide.
**Aides.** Exercice 2 : faire suivre la carte $1$ d'un paquet de $8$. Exercice 3 : traiter $n = 2$ avec quatre jetons de papier.
:::

:::demonstration Exercice 3, corrigé complet
1. **Modèle.** Soit $\sigma(i)$ le numéro rangé dans le tiroir $i$. La répartition est une permutation $\sigma$ de $[\![1 ; 2n]\!]$, et les $(2n)!$ permutations sont équiprobables.
2. **Ce que voit un joueur.** Le joueur $i$ ouvre les tiroirs $i, \sigma(i), \sigma^2(i), \dots$ et y lit $\sigma(i), \sigma^2(i), \sigma^3(i), \dots$ Il lit $i$ pour la première fois à la $\ell$-ième ouverture, où $\ell$ est la longueur du cycle de $\sigma$ qui contient $i$.
3. **Condition de réussite.** Le joueur $i$ réussit si et seulement si $\ell \leq n$. L'équipe gagne donc si et seulement si $\sigma$ n'a **aucun cycle de longueur strictement supérieure à $n$**.
4. **Au plus un cycle trop long.** La somme des longueurs des cycles vaut $2n$ : deux cycles de longueur strictement supérieure à $n$ ne peuvent coexister. Les événements $A_k$ : « $\sigma$ a un cycle de longueur $k$ », pour $n + 1 \leq k \leq 2n$, sont donc deux à deux incompatibles.
5. **Dénombrement de $A_k$.** On choisit le support du cycle : $\binom{2n}{k}$ façons. On choisit un cycle sur ce support : $(k-1)!$ façons. On permute librement le reste : $(2n-k)!$ façons. Chaque permutation de $A_k$ est obtenue une seule fois, car son cycle de longueur $k$ est unique. Donc
$$\begin{aligned}&\operatorname{card}A_k \\[4pt] &= \frac{(2n)!}{k!\,(2n-k)!}\,(k-1)!\,(2n-k)! \\[6pt] &= \frac{(2n)!}{k}, \qquad \mathbb{P}(A_k) = \frac1k.\end{aligned}$$
6. **Probabilité de gagner.** $p_n = 1 - s_n$, avec $\displaystyle s_n = \sum_{k=n+1}^{2n}\frac1k$.
7. **Limite.** $s_n = \frac1n\sum_{j=1}^n\frac{1}{1 + j/n}$ est une somme de Riemann de la fonction continue $x \mapsto \frac{1}{1+x}$ sur $[0 ; 1]$ : elle tend vers $\ln 2$. Donc $p_n \to 1 - \ln 2 \approx 0{,}307$.
8. **Sens de variation.** $s_{n+1} - s_n = \frac{1}{2n+1} + \frac{1}{2n+2} - \frac{1}{n+1} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0$. La suite $(p_n)$ décroît : on garde **plus de $30\,\%$** de chances, quel que soit le nombre de joueurs.
9. **Comparaison pour $n = 50$.** La stratégie donne $p_{50} \approx 0{,}312$. Avec des ouvertures au hasard, indépendantes d'un joueur à l'autre, chacun réussit avec la probabilité $\frac12$, et l'équipe avec la probabilité $2^{-100} \approx 8 \times 10^{-31}$.
10. **Interprétation.** Avec la stratégie aussi, chaque joueur réussit avec la probabilité $\frac12$. Mais les réussites ne sont plus indépendantes : quand un cycle est trop long, plus de la moitié des joueurs échouent **ensemble**.
:::

:::demonstration Exercice 1, solution
$\sigma = (1\ 4\ 7\ 2)(3\ 9\ 5)(6\ 8)$. **Ordre** : $\operatorname{ppcm}(4, 3, 2) = 12$. **Signature** : un cycle de longueur $\ell$ a pour signature $(-1)^{\ell-1}$, donc $\varepsilon(\sigma) = (-1) \times 1 \times (-1) = 1$.

**Puissance.** $2027 = 12 \times 168 + 11$, donc $\sigma^{2027} = \sigma^{11} = \sigma^{-1} = (1\ 2\ 7\ 4)(3\ 5\ 9)(6\ 8)$.

**Racine carrée.** Le carré d'un cycle de longueur impaire est un cycle de même longueur ; le carré d'un cycle de longueur $2k$ est formé de **deux** cycles de longueur $k$. Dans un carré, les cycles d'une même longueur paire sont donc en nombre pair. Or $\sigma$ a un seul cycle de longueur $4$ : elle n'est pas un carré, bien qu'elle soit paire.
:::

:::demonstration Exercice 2, solution
**1.** Une carte de la première moitié passe de la position $i$ à la position $2i$. Une carte de la seconde moitié, en position $n + j$, passe en $2j + 1 = 2(n + j) - (2n - 1)$. Dans les deux cas, la position est multipliée par $2$ modulo $2n - 1$ ; la dernière carte, en position $2n - 1$, ne bouge pas.

**2.** Après $k$ mélanges, la carte $i$, avec $0 \leq i \leq 2n - 2$, est en position $2^ki$ modulo $2n - 1$. Tout est rangé si et seulement si $2^k \equiv 1 \pmod{2n - 1}$ : la carte $1$ l'impose, et cela suffit pour toutes les autres. Le nombre cherché est l'**ordre de $2$ modulo $2n - 1$**. Pour $52$ cartes, $2^8 = 256 = 5 \times 51 + 1$ et $2^4 = 16 \not\equiv 1 \pmod{51}$ : l'ordre divise $8$ sans diviser $4$. Il faut $8$ mélanges.

**3.** Le programme ne suppose rien : il compose la permutation avec elle-même.
@PY302@
Deux cartes de plus, et l'on passe de $8$ à $52$ mélanges : l'ordre de $2$ modulo $51$ est $8$, son ordre modulo $53$ est $52$.
:::

:::demonstration Exercice 4, solution
On considère la case vide comme une seizième pièce. Un coup échange la case vide et une pièce : il compose la disposition avec une **transposition**. Après $m$ coups, la permutation obtenue a pour signature $(-1)^m$.

On colorie la grille en damier. À chaque coup, la case vide change de couleur. Si elle est revenue à sa place, $m$ est pair : la permutation est **paire**. L'échange de $14$ et $15$ est une transposition, donc impaire. C'est impossible.
:::

**Prolongements**

• Exercice 2 : si la carte du dessus passe en deuxième position, on numérote les positions de $1$ à $2n$ et l'on multiplie par $2$ modulo $2n + 1$ ; un paquet de $52$ cartes demande alors $52$ mélanges.
• Exercice 3 : la longueur du cycle qui contient $1$ suit la loi uniforme sur $[\![1 ; 2n]\!]$. Le troisième sujet de ce chapitre étudie le nombre de cycles.
• Exercice 4 : on peut montrer que toutes les dispositions paires sont accessibles, soit la moitié des $15!$ dispositions où la case vide est à sa place.

**Questions probables du jury**

:::question Comment savez-vous que la signature est bien définie ?
On pose $\varepsilon(\sigma) = \prod_{i < j}\frac{\sigma(j) - \sigma(i)}{j - i}$. Cette formule ne dépend d'aucune décomposition. On vérifie que $\varepsilon$ est un morphisme à valeurs dans $\{-1 ; 1\}$ et qu'une transposition a pour image $-1$. La parité du nombre de transpositions en découle.
:::

:::question Une transposition et un cycle de longueur $n$ engendrent-ils toujours $\mathfrak{S}_n$ ?
Non. Dans $\mathfrak{S}_4$, $(1\ 3)$ et $(1\ 2\ 3\ 4)$ conservent la partition $\{1, 3\}, \{2, 4\}$ : ils engendrent un groupe d'ordre $8$. En revanche, $(1\ 2)$ et $(1\ 2\ \dots\ n)$ conviennent : en conjuguant, on obtient toutes les transpositions $(i\ \ i{+}1)$.
:::

:::question Quel est l'ordre maximal d'un élément de $\mathfrak{S}_{10}$ ?
On cherche le plus grand ppcm d'entiers de somme $10$ : c'est $30$, avec des cycles de longueurs $5$, $3$ et $2$.
:::

:::question Combien de points fixes une permutation au hasard a-t-elle en moyenne ?
Un seul, quelle que soit la taille : chaque élément est fixe avec la probabilité $\frac1n$, et l'espérance est linéaire. Aucune indépendance n'est nécessaire.
:::`.replace('@PY302@', py(`
def melange(n):                          # paquet de n cartes, n pair : la carte en position i vient de s[i]
    return [i // 2 if i % 2 == 0 else n // 2 + i // 2 for i in range(n)]

def ordre(s):
    t, k = s[:], 1
    while t != list(range(len(s))):
        t, k = [s[i] for i in t], k + 1
    return k

print([(n, ordre(melange(n))) for n in (8, 32, 52, 54, 64)])
# [(8, 3), (32, 5), (52, 8), (54, 52), (64, 6)]`))
    },

    // ------------------------------------------------------------------ 305
    {
      title: '3. Planche, sujet 305 : PGCD et PPCM, dans Z, K[X]…',
      content: r`**Fil conducteur.** Un seul algorithme, celui d'Euclide, et une seule conséquence, l'identité de Bézout. Ils servent aussi bien pour des entiers que pour des polynômes, et même pour des exposants.

**Objectifs pédagogiques**

• Se ramener à des éléments premiers entre eux en divisant par le PGCD.
• Utiliser le PGCD de $P$ et $P'$ pour trouver des racines multiples sans connaître les racines.
• Passer de Bézout, avec des coefficients de signe quelconque, à des solutions positives.
• Reconnaître un même raisonnement dans $\mathbb{Z}$ et dans $K[X]$.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
1. Trouver les couples d'entiers naturels $(a, b)$, avec $a \leq b$, de PGCD $12$ et de PPCM $360$.
2. Calculer le PGCD et le PPCM de $X^4 - 1$ et $X^6 - 1$ dans $\mathbb{Q}[X]$.
:::

:::exemple Exercice 2 (application)
Soit $P = X^5 - 5X^3 + 5X + 2$. Calculer le PGCD de $P$ et $P'$ par l'algorithme d'Euclide. En déduire la factorisation de $P$ dans $\mathbb{Q}[X]$, puis la valeur exacte de $\cos\frac\pi5$. On pourra utiliser la formule $2\cos 5\theta = u^5 - 5u^3 + 5u$, où $u = 2\cos\theta$.
:::

:::exemple Exercice 3 (recherche, à présenter, avec un programme)
Un distributeur ne rend la monnaie qu'avec des jetons de valeurs $a$ et $b$, où $a$ et $b$ sont deux entiers supérieurs ou égaux à $2$, premiers entre eux.
1. Montrer que $ab - a - b$ ne peut pas être rendu, et que tout montant strictement supérieur peut l'être.
2. Combien de montants entiers positifs ne peuvent pas être rendus ?
3. Vérifier ces résultats par un programme pour $a = 5$ et $b = 8$.
:::

:::exemple Exercice 4 (approfondissement)
Soit $m, n \geq 1$ et $d = m \wedge n$. Montrer que $(X^m - 1) \wedge (X^n - 1) = X^d - 1$ dans $\mathbb{Q}[X]$, puis que $(2^m - 1) \wedge (2^n - 1) = 2^d - 1$. À quelle condition $2^m - 1$ divise-t-il $2^n - 1$ ?
:::

:::methode Motiver ce choix devant le jury
**Ordre.** L'exercice 1 met les deux anneaux côte à côte. L'exercice 2 montre un PGCD **utile** : on factorise sans connaître une seule racine. L'exercice 3 demande un raisonnement complet à partir de Bézout. L'exercice 4 fait tourner Euclide sur des exposants et traite deux anneaux d'un coup.
**Difficultés prévues.** Exercice 2 : des coefficients fractionnaires, que l'on évite en multipliant par une constante. Exercice 3 : choisir **une** écriture parmi une infinité.
**Aide.** Exercice 3 : écrire les entiers de $0$ à $39$ dans un tableau à $5$ colonnes et entourer les multiples de $8$. Il y en a un par colonne, et l'on peut rendre tout ce qui est écrit au-dessous de lui.
:::

:::demonstration Exercice 3, corrigé complet
On dit qu'un entier $n$ est *réalisable* s'il s'écrit $n = ax + by$ avec $x, y \in \mathbb{N}$.

1. **Une écriture de référence.** Soit $n \in \mathbb{Z}$. Comme $a \wedge b = 1$, $a$ est inversible modulo $b$ (Bézout). Il existe donc un unique $x \in [\![0 ; b - 1]\!]$ tel que $ax \equiv n \pmod b$. On pose $y = \frac{n - ax}{b} \in \mathbb{Z}$. Ainsi, $n$ s'écrit d'une seule façon
$$n = ax + by, \quad 0 \leq x \leq b - 1, \ y \in \mathbb{Z}.$$
2. **Critère.** $n$ est réalisable **si et seulement si** $y \geq 0$ dans cette écriture. Le sens réciproque est clair. Dans le sens direct, soit $n = ax' + by'$ avec $x', y' \geq 0$. On divise $x'$ par $b$ : $x' = bq + x$, avec $q \geq 0$ et $0 \leq x \leq b - 1$. Alors $n = ax + b(y' + aq)$ est l'écriture de référence, et $y = y' + aq \geq 0$.
3. **Le plus grand montant impossible.** Les entiers non réalisables sont les $ax + by$ avec $0 \leq x \leq b - 1$ et $y \leq -1$. Le plus grand s'obtient pour $x = b - 1$ et $y = -1$ : c'est
$$N = a(b - 1) - b = ab - a - b.$$
Il n'est pas réalisable, et tout entier strictement supérieur l'est.
4. **Une symétrie.** Soit $n = ax + by$ l'écriture de référence de $n$. Alors
$$N - n = a(b - 1 - x) + b(-1 - y),$$
et $0 \leq b - 1 - x \leq b - 1$ : c'est l'écriture de référence de $N - n$. Or $-1 - y \geq 0$ équivaut à $y < 0$. Donc, parmi $n$ et $N - n$, **un et un seul** est réalisable.
5. **Comptage.** Aucun entier strictement négatif n'est réalisable, et aucun entier strictement supérieur à $N$ n'est impossible. Les montants impossibles sont donc dans $[\![0 ; N]\!]$, qui compte $N + 1 = (a - 1)(b - 1)$ entiers. La symétrie $n \mapsto N - n$ échange les réalisables et les autres : le nombre de montants impossibles est donc exactement
$$\frac{(a - 1)(b - 1)}{2}.$$
6. **Contrôle.** Pour $a = 5$ et $b = 8$, on attend $14$ montants impossibles, dont le plus grand est $27$. Le programme ci-dessous le confirme.
@PY305@
7. **Et si $a$ et $b$ ont un PGCD $d > 1$ ?** Seuls les multiples de $d$ peuvent être rendus : une infinité de montants sont impossibles. On divise tout par $d$ pour retrouver le cas étudié.
:::

:::demonstration Exercice 1, solution
**1.** On écrit $a = 12a'$ et $b = 12b'$ avec $a' \wedge b' = 1$. Le PPCM vaut $12a'b'$, donc $a'b' = 30 = 2 \times 3 \times 5$. Comme $a'$ et $b'$ sont premiers entre eux, chaque facteur premier va tout entier dans l'un des deux. Avec $a' \leq b'$ : $(1, 30)$, $(2, 15)$, $(3, 10)$, $(5, 6)$. Les couples sont $(12, 360)$, $(24, 180)$, $(36, 120)$ et $(60, 72)$.

**2.** $X^4 - 1 = (X^2 - 1)(X^2 + 1)$ et $X^6 - 1 = (X^2 - 1)(X^4 + X^2 + 1)$. De plus $X^4 + X^2 + 1 = X^2(X^2 + 1) + 1$ : les deux seconds facteurs sont premiers entre eux. Le PGCD est $X^2 - 1$ et le PPCM est $(X^2 + 1)(X^6 - 1)$, de degré $4 + 6 - 2 = 8$.
:::

:::demonstration Exercice 2, solution
$P' = 5(X^4 - 3X^2 + 1)$. Une constante non nulle ne change pas le PGCD : on divise par $A = X^4 - 3X^2 + 1$.
• $P = XA - 2(X^3 - 2X - 1)$ ;
• $A = X(X^3 - 2X - 1) - (X^2 - X - 1)$ ;
• $X^3 - 2X - 1 = (X + 1)(X^2 - X - 1)$, reste nul.

Donc $P \wedge P' = D = X^2 - X - 1$. Une racine de multiplicité $m$ de $P$ est de multiplicité $m - 1$ dans $P \wedge P'$. Les racines de $D$, $\frac{1 \pm \sqrt5}{2}$, sont simples dans $D$, donc **doubles** dans $P$. Ainsi $P = D^2(X - c)$, et le terme constant donne $-c = 2$ : $P = (X^2 - X - 1)^2(X + 2)$. Le facteur $X^2 - X - 1$ n'a pas de racine rationnelle : il est irréductible dans $\mathbb{Q}[X]$.

**Application.** Pour $u = 2\cos\frac\pi5$, on a $P(u) = 2\cos\pi + 2 = 0$. Comme $u > 0$, et que $\frac{1 + \sqrt5}{2}$ est la seule racine positive de $P$, $\cos\frac\pi5 = \frac{1 + \sqrt5}{4}$.
:::

:::demonstration Exercice 4, solution
Soit $n = mq + r$ la division euclidienne de $n$ par $m$. Alors
$$X^n - 1 = X^r(X^{mq} - 1) + (X^r - 1),$$
et $X^m - 1$ divise $X^{mq} - 1$. Donc $(X^n - 1) \wedge (X^m - 1) = (X^m - 1) \wedge (X^r - 1)$. L'algorithme d'Euclide se déroule ainsi sur les exposants. Il s'arrête à $(X^d - 1) \wedge (X^0 - 1) = (X^d - 1) \wedge 0 = X^d - 1$.

Le même calcul est valable dans $\mathbb{Z}$ en remplaçant $X$ par $2$. Enfin, $2^m - 1$ divise $2^n - 1$ si et seulement si le PGCD vaut $2^m - 1$, c'est-à-dire $d = m$ : la condition est que **$m$ divise $n$**.
:::

**Prolongements**

• Exercice 3 : avec trois valeurs, il n'existe pas de formule aussi simple. Pour $6$, $10$ et $15$, premiers entre eux dans leur ensemble mais pas deux à deux, le plus grand montant impossible est $29$.
• Exercice 2 : $P \wedge P'$ se calcule sans connaître les racines ; diviser $P$ par ce PGCD donne un polynôme de mêmes racines, toutes simples.
• Exercice 4 : si $2^n - 1$ est premier, alors $n$ est premier.

**Questions probables du jury**

:::question Le PGCD de deux polynômes de $\mathbb{Q}[X]$ change-t-il si on le calcule dans $\mathbb{C}[X]$ ?
Non. Les divisions euclidiennes sont les mêmes, car quotient et reste sont uniques dans $\mathbb{C}[X]$ et ceux de $\mathbb{Q}[X]$ conviennent. Conséquence : $P, Q \in \mathbb{Q}[X]$ ont une racine complexe commune si et seulement s'ils ne sont pas premiers entre eux dans $\mathbb{Q}[X]$.
:::

:::question A-t-on une identité de Bézout dans $\mathbb{Z}[X]$ ?
Pas toujours. $2$ et $X$ n'ont pas d'autre diviseur commun que $\pm1$. Mais si $2U + XV = 1$, on obtient $2U(0) = 1$ en évaluant en $0$, ce qui est impossible dans $\mathbb{Z}$. L'anneau $\mathbb{Z}[X]$ n'est pas principal.
:::

:::question A-t-on $abc = \operatorname{pgcd}(a, b, c) \times \operatorname{ppcm}(a, b, c)$ pour trois entiers ?
Non : pour $a = b = c = 2$, le membre de gauche vaut $8$ et celui de droite $4$. La formule est propre à deux entiers.
:::

:::question Que coûte l'algorithme d'Euclide ?
Le reste diminue au moins de moitié toutes les deux divisions. Le nombre de divisions est donc au plus proportionnel au nombre de chiffres du plus petit entier. Le pire cas est celui de deux nombres de Fibonacci consécutifs (théorème de Lamé, AG-05).
:::`.replace('@PY305@', py(`
def impossibles(a, b):
    def realisable(n):
        return any((n - a * x) % b == 0 for x in range(n // a + 1))
    return [n for n in range(a * b) if not realisable(n)]

L = impossibles(5, 8)
print(len(L), max(L))        # 14 27`))
    },

    // ------------------------------------------------------------------ 313
    {
      title: '4. Planche, sujet 313 : la notion de rang',
      content: r`**Fil conducteur.** Le rang mesure l'information réellement présente : nombre d'équations utiles, de directions atteintes, de liens indépendants dans un réseau.

**Objectifs pédagogiques**

• Déterminer un rang selon les valeurs d'un paramètre et en tirer la discussion d'un système.
• Exploiter une hypothèse de rang pour factoriser et calculer.
• Démontrer une propriété d'endomorphismes par un simple argument de dimension.
• Calculer un rang de façon sûre par un algorithme exact.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Soit $m \in \mathbb{R}$ et $A_m = \begin{pmatrix} 1 & 1 & m \\ 1 & m & 1 \\ m & 1 & 1 \end{pmatrix}$. Déterminer le rang de $A_m$ selon $m$, puis résoudre $A_mX = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.
:::

:::exemple Exercice 2 (application)
Soit $A \in \mathcal{M}_n(\mathbb{R})$ de rang $1$.
1. Montrer que $A^2 = \operatorname{tr}(A)\,A$.
2. À quelle condition $I_n + A$ est-elle inversible ? Donner alors son inverse.
3. À quelle condition $A$ est-elle diagonalisable ?
:::

:::exemple Exercice 3 (recherche, à présenter)
Soit $E$ un espace vectoriel réel de dimension finie $n$.
1. Soit $u \in \mathcal{L}(E)$. Montrer que $u$ est un projecteur si et seulement si $\operatorname{rg}(u) + \operatorname{rg}(\mathrm{id} - u) = n$.
2. Soit $p_1, \dots, p_k$ des projecteurs de $E$ tels que $p_1 + \dots + p_k = \mathrm{id}$. Montrer que $p_i \circ p_j = 0$ pour tous $i \neq j$.
:::

:::exemple Exercice 4 (modélisation, avec un programme)
Un réseau a $n$ sommets et $m$ liaisons, chacune entre deux sommets distincts. On oriente arbitrairement chaque liaison. La matrice d'incidence $M \in \mathcal{M}_{m,n}(\mathbb{R})$ a une ligne par liaison : pour la liaison $i \to j$, cette ligne contient $-1$ en colonne $i$, $1$ en colonne $j$ et $0$ ailleurs.
1. Montrer que $\operatorname{rg}(M) = n - c$, où $c$ est le nombre de composantes connexes du réseau.
2. En déduire qu'un réseau connexe à $n$ sommets a au moins $n - 1$ liaisons.
3. Écrire un programme qui calcule $c$ par des opérations élémentaires.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** Du calcul (1) à la structure (2 et 3), puis à un usage hors de l'algèbre (4). Chaque exercice regarde le rang autrement : mineurs non nuls, factorisation, dimension d'une image, dimension d'un noyau.
**Difficultés prévues.** Exercice 1 : diviser par une quantité qui peut être nulle. Exercice 3 : ne pas supposer que les projecteurs commutent, puisque c'est ce que l'on démontre. Exercice 4 : préférer le noyau, plus facile à décrire que l'image.
**Aide.** Exercice 3 : rappeler que la trace d'un projecteur est égale à son rang.
:::

:::demonstration Exercice 3, corrigé complet
**Question 1, sens direct.**
1. Si $u$ est un projecteur, $E = \operatorname{Im}u \oplus \operatorname{Ker}u$. De plus $\mathrm{id} - u$ est la projection sur $\operatorname{Ker}u$ parallèlement à $\operatorname{Im}u$ : son image est $\operatorname{Ker}u$. La somme des deux rangs vaut donc $\dim\operatorname{Im}u + \dim\operatorname{Ker}u = n$.

**Question 1, sens réciproque.**
2. Tout $x \in E$ s'écrit $x = u(x) + (x - u(x))$ : on a **toujours** $E = \operatorname{Im}u + \operatorname{Im}(\mathrm{id} - u)$.
3. La somme des dimensions vaut $n = \dim E$ par hypothèse. La somme est donc directe : $\operatorname{Im}u \cap \operatorname{Im}(\mathrm{id} - u) = \{0\}$.
4. Soit $x \in E$ et $y = u(x) - u^2(x)$. D'une part $y = u(x - u(x)) \in \operatorname{Im}u$. D'autre part $y = (\mathrm{id} - u)(u(x)) \in \operatorname{Im}(\mathrm{id} - u)$. Donc $y = 0$, et $u^2 = u$.

**Question 2.**
5. **Rang et trace.** Dans une base adaptée à $E = \operatorname{Im}p \oplus \operatorname{Ker}p$, la matrice d'un projecteur $p$ est diagonale, avec $\operatorname{rg}p$ coefficients $1$ et des $0$. Donc $\operatorname{tr}p = \operatorname{rg}p$.
6. **Somme des rangs.** La trace est linéaire : $\sum_{i=1}^k\operatorname{rg}p_i = \sum_{i=1}^k\operatorname{tr}p_i = \operatorname{tr}(\mathrm{id}) = n$.
7. **Somme directe.** Pour tout $x$, $x = \sum_{i=1}^kp_i(x)$, donc $E = \sum_{i=1}^k\operatorname{Im}p_i$. La somme des dimensions vaut $\dim E$ : la somme est directe.
8. **Conclusion.** Soit $x \in \operatorname{Im}p_j$. On a deux décompositions de $x$ dans cette somme directe : $x = \sum_{i=1}^kp_i(x)$ et $x = p_j(x)$. Par unicité, $p_i(x) = 0$ pour tout $i \neq j$. Donc $p_i \circ p_j = 0$ pour $i \neq j$.

**Où sert le corps des réels ?** À l'étape 6 : l'égalité $\operatorname{tr}p = \operatorname{rg}p$ est une égalité entre éléments du corps. On en tire une égalité entre **entiers** parce que la caractéristique est nulle.
:::

:::demonstration Exercice 1, solution
En développant, $\det A_m = -(m - 1)^2(m + 2)$.
• Si $m \neq 1$ et $m \neq -2$, le rang est $3$. La somme des trois équations donne $(m + 2)(x + y + z) = 3$ ; en la comparant à chaque équation, $x = y = z = \frac{1}{m + 2}$.
• Si $m = 1$, toutes les lignes valent $(1\ \ 1\ \ 1)$ : le rang est $1$. Les solutions forment le plan $x + y + z = 1$.
• Si $m = -2$, le déterminant est nul, et $\begin{vmatrix} 1 & 1 \\ 1 & -2 \end{vmatrix} = -3 \neq 0$ : le rang est $2$. La somme des équations donne $0 = 3$ : aucune solution.
:::

:::demonstration Exercice 2, solution
**1.** Toutes les colonnes de $A$ sont proportionnelles à une même colonne $U \neq 0$ : $A = UV^{\mathsf T}$, avec $V \neq 0$. Alors $A^2 = U(V^{\mathsf T}U)V^{\mathsf T} = tA$, où $t = V^{\mathsf T}U = \sum_iu_iv_i = \operatorname{tr}A$.

**2.** Si $t \neq -1$, $(I_n + A)\big(I_n - \frac{1}{1+t}A\big) = I_n + A - \frac{1}{1+t}(A + tA) = I_n$ : l'inverse est $I_n - \frac{1}{1+t}A$. Si $t = -1$, $(I_n + A)A = A + tA = 0$ avec $A \neq 0$ : $I_n + A$ n'est pas inversible.

**3.** Si $t \neq 0$, $A$ est annulée par $X(X - t)$, scindé à racines simples : elle est diagonalisable. Si $t = 0$, $A^2 = 0$ et $A \neq 0$ : sa seule valeur propre est $0$, et une matrice diagonalisable de seule valeur propre $0$ est nulle. La condition est donc $\operatorname{tr}A \neq 0$.
:::

:::demonstration Exercice 4, solution
**1.** Une colonne $X = (x_1, \dots, x_n)$ est dans $\operatorname{Ker}M$ si et seulement si $x_j = x_i$ pour toute liaison $i \to j$, donc si et seulement si $X$ est constante sur chaque composante connexe. Le noyau a pour base les indicatrices des $c$ composantes. Sa dimension est $c$ et, par la formule du rang, $\operatorname{rg}M = n - c$.

**2.** $M$ a $m$ lignes, donc $m \geq \operatorname{rg}M = n - c$. Pour $c = 1$, $m \geq n - 1$.

**3.** On échelonne $M$ avec des fractions exactes : le calcul du rang vaut alors pour toute matrice à coefficients rationnels.
@PY313@
Les composantes sont ici $\{0, 1, 2\}$, $\{3, 4, 5\}$ et $\{6\}$.

**Pourquoi des fractions ?** Avec des nombres à virgule flottante, un coefficient nul peut devenir $10^{-16}$ et fausser le rang d'une matrice quelconque. Une matrice d'incidence ne court pas ce risque. En effet, soustraire ou ajouter à une ligne la ligne du pivot donne encore une ligne nulle, ou formée d'un $1$, d'un $-1$ et de zéros : aucun arrondi n'a lieu.
:::

**Prolongements**

• Exercice 2 : si $B$ est inversible et $A$ de rang $1$, on écrit $B + A = B(I_n + B^{-1}A)$, où $B^{-1}A$ est de rang $1$. La question 2 dit alors quand $B + A$ est inversible, et donne son inverse sans tout recalculer.
• Exercice 4 : $\dim\operatorname{Ker}M^{\mathsf T} = m - n + c$ est le nombre de cycles indépendants du réseau. C'est le nombre d'équations de mailles utiles dans un circuit électrique.

**Questions probables du jury**

:::question L'exercice 3 est-il encore vrai sur un corps quelconque ?
La question 1 oui, sa preuve n'utilise que des dimensions. La question 2 non : sur $\mathbb{F}_2$, en dimension $1$, on prend $p_1 = p_2 = p_3 = \mathrm{id}$. Leur somme est $3\,\mathrm{id} = \mathrm{id}$, et pourtant $p_1 \circ p_2 = \mathrm{id} \neq 0$.
:::

:::question Comparer le rang de $A$ et celui de $A^{\mathsf T}A$.
Pour $A$ réelle, ils sont égaux : si $A^{\mathsf T}AX = 0$, alors $\|AX\|^2 = X^{\mathsf T}A^{\mathsf T}AX = 0$, donc $AX = 0$. Les deux matrices ont le même noyau. C'est faux sur $\mathbb{C}$ : pour $A = \begin{pmatrix} 1 \\ i \end{pmatrix}$, $A^{\mathsf T}A = 1 + i^2 = 0$.
:::

:::question Le rang est-il une fonction continue ?
Non : $\begin{pmatrix} 1 & 0 \\ 0 & 1/k \end{pmatrix}$ est de rang $2$ et tend vers une matrice de rang $1$. Le rang peut chuter à la limite, jamais augmenter : l'ensemble des matrices de rang au moins $r$ est ouvert, car l'un des mineurs de taille $r$ reste non nul au voisinage.
:::

:::question Le rang d'une matrice rationnelle dépend-il du corps ?
Non : le pivot de Gauss ne fait que des opérations rationnelles. Le rang est le même sur $\mathbb{Q}$, $\mathbb{R}$ et $\mathbb{C}$. En revanche, réduire une matrice entière modulo un nombre premier peut faire baisser son rang.
:::`.replace('@PY313@', py(`
from fractions import Fraction

def rang(M):
    M, r = [[Fraction(x) for x in ligne] for ligne in M], 0
    for j in range(len(M[0]) if M else 0):   # M vide : réseau sans liaison
        p = next((i for i in range(r, len(M)) if M[i][j] != 0), None)
        if p is None:
            continue                         # pas de pivot dans cette colonne
        M[r], M[p] = M[p], M[r]
        for i in range(r + 1, len(M)):
            q = M[i][j] / M[r][j]
            M[i] = [x - q * y for x, y in zip(M[i], M[r])]
        r += 1
    return r

def composantes(n, liaisons):
    M = [[(k == j) - (k == i) for k in range(n)] for i, j in liaisons]
    return n - rang(M)

print(composantes(7, [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5)]))      # 3`))
    },

    // ------------------------------------------------------------------ 321
    {
      title: '5. Planche, sujet 321 : réduction des matrices symétriques réelles',
      content: r`**Fil conducteur.** Le théorème spectral fournit des axes **orthogonaux** dans lesquels le problème se découpe en problèmes à une variable. On le voit en géométrie, en statistique, en algèbre et en mécanique.

**Objectifs pédagogiques**

• Réduire une conique dans une base orthonormée et y lire ses axes.
• Traduire un problème de minimum par une forme quadratique.
• Repérer ce que la réalité des valeurs propres interdit.
• Relier des valeurs propres à des fréquences.

**La feuille d'énoncés**

:::exemple Exercice 1 (géométrie, technique)
Dans un repère orthonormé, reconnaître la courbe d'équation $5x^2 + 4xy + 8y^2 = 36$. Donner ses axes, les longueurs de ses demi-axes et l'aire qu'elle délimite.
:::

:::exemple Exercice 2 (statistique, à présenter)
Soit $M_1, \dots, M_N$ des points du plan, non tous confondus.
1. Déterminer les droites $D$ qui minimisent la somme des carrés des **distances** des points $M_i$ à $D$.
2. Traiter l'exemple des quatre points $(1 ; 1)$, $(3 ; 2)$, $(3 ; 6)$ et $(5 ; 7)$, puis comparer avec la droite de régression de $y$ en $x$.
:::

:::exemple Exercice 3 (algèbre)
Soit $A \in \mathcal{M}_n(\mathbb{R})$ symétrique.
1. On suppose $A^k = I_n$ pour un entier $k \geq 1$. Montrer que $A^2 = I_n$.
2. On suppose $A$ nilpotente. Montrer que $A = 0$.
3. Ces résultats restent-ils vrais pour une matrice symétrique **complexe** ? On pourra étudier $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$.
:::

:::exemple Exercice 4 (mécanique et optimisation)
Soit $n \geq 2$. $n$ masses identiques sont reliées par des ressorts identiques, entre deux murs. Dans des unités convenables, leurs déplacements vérifient $x_i'' = x_{i-1} - 2x_i + x_{i+1}$ pour $1 \leq i \leq n$, avec $x_0 = x_{n+1} = 0$.
1. Déterminer les pulsations propres du système, c'est-à-dire les réels $\omega > 0$ pour lesquels il existe un mouvement non nul de la forme $x_i(t) = v_i\cos(\omega t)$. On cherchera des vecteurs propres de coordonnées $\sin(i\theta)$.
2. En déduire le maximum de $x_1x_2 + x_2x_3 + \dots + x_{n-1}x_n$ quand $x_1^2 + \dots + x_n^2 = 1$.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** L'intitulé demande des « domaines variés » : un exercice par domaine, du plus visuel au plus structurel. L'exercice 2 est au centre, car il part d'une question naturelle et fait **apparaître** la matrice symétrique au lieu de la donner.
**Difficultés prévues.** Exercice 1 : normer les vecteurs propres. Exercice 2 : séparer deux questions, par où passe la droite, puis quelle est sa direction. Exercice 4 : utiliser les conditions aux deux bords.
**Aide.** Exercice 2 : décrire une droite par un point et un vecteur **normal** unitaire.
:::

:::demonstration Exercice 2, corrigé complet
1. **Mesurer la distance.** Soit $D$ la droite passant par $A$, de vecteur normal unitaire $\nu$. On a $d(M, D) = |\langle\overrightarrow{AM}, \nu\rangle|$.
2. **Par où passe $D$ ?** Soit $G$ l'isobarycentre des $M_i$ : $\sum_i\overrightarrow{GM_i} = \vec0$. On décompose $\overrightarrow{AM_i} = \overrightarrow{AG} + \overrightarrow{GM_i}$ et l'on développe ; le double produit est nul. Donc
$$\begin{aligned}\sum_{i=1}^Nd(M_i, D)^2 &= N\langle\overrightarrow{AG}, \nu\rangle^2 \\[6pt] &\quad + \sum_{i=1}^N\langle\overrightarrow{GM_i}, \nu\rangle^2.\end{aligned}$$
À direction fixée, la somme est minimale si et seulement si $\langle\overrightarrow{AG}, \nu\rangle = 0$, c'est-à-dire si $D$ **passe par $G$**.
3. **Apparition d'une matrice symétrique.** Soit $X_i$ la colonne des coordonnées de $\overrightarrow{GM_i}$ dans une base orthonormée. Comme $\langle X_i, \nu\rangle^2 = \nu^{\mathsf T}X_iX_i^{\mathsf T}\nu$, il reste à minimiser
$$\begin{aligned}&q(\nu) = \nu^{\mathsf T}S\nu, \qquad \|\nu\| = 1, \\[6pt] &\text{où } S = \sum_{i=1}^NX_iX_i^{\mathsf T}.\end{aligned}$$
4. **Théorème spectral.** $S$ est symétrique réelle : elle a une base orthonormée de vecteurs propres $(e_1, e_2)$, pour des valeurs propres $\lambda_1 \geq \lambda_2$. Soit $\nu = ae_1 + be_2$ avec $a^2 + b^2 = 1$. Alors
$$\begin{aligned}q(\nu) &= \lambda_1a^2 + \lambda_2b^2 \\[6pt] &= \lambda_2 + (\lambda_1 - \lambda_2)a^2 \geq \lambda_2.\end{aligned}$$
5. **Conclusion.** Si $\lambda_1 > \lambda_2$, l'égalité a lieu si et seulement si $\nu = \pm e_2$. La droite cherchée est unique : elle passe par $G$ et est **dirigée par $e_1$**, vecteur propre de la plus grande valeur propre. Le minimum vaut $\lambda_2$. Si $\lambda_1 = \lambda_2$, toutes les droites passant par $G$ conviennent.
6. **Exemple.** $G = (3 ; 4)$ et les vecteurs $\overrightarrow{GM_i}$ sont $(-2, -3)$, $(0, -2)$, $(0, 2)$, $(2, 3)$. Donc
$$\begin{aligned}&S = \begin{pmatrix} 8 & 12 \\ 12 & 26 \end{pmatrix}, \quad \\[6pt] &\operatorname{tr}S = 34, \quad \det S = 64, \\[6pt] &\lambda_1 = 32, \quad \lambda_2 = 2.\end{aligned}$$
Un vecteur propre pour $32$ est $(1, 2)$. La droite est $y = 2x - 2$, et la somme des carrés des distances vaut $2$.
7. **Comparaison.** La droite de régression de $y$ en $x$ minimise la somme des carrés des écarts **verticaux**. Sa pente est $\frac{12}{8} = 1{,}5$ : c'est $y = 1{,}5x - 0{,}5$. Pour cette droite, la somme des carrés des distances vaut $\frac{32}{13} \approx 2{,}46$. Elle répond à une autre question : prévoir $y$ quand on connaît $x$.
@FIG@
Les segments rouges sont les distances à $D$ : ils lui sont perpendiculaires.
:::

:::demonstration Exercice 1, solution
La matrice $\begin{pmatrix} 5 & 2 \\ 2 & 8 \end{pmatrix}$ a pour trace $13$ et pour déterminant $36$ : ses valeurs propres sont $4$ et $9$. Des vecteurs propres unitaires sont $\frac{1}{\sqrt5}(2, -1)$ pour $4$ et $\frac{1}{\sqrt5}(1, 2)$ pour $9$.

Dans ce repère orthonormé, l'équation devient $4X^2 + 9Y^2 = 36$, soit $\frac{X^2}{9} + \frac{Y^2}{4} = 1$. C'est une **ellipse** de centre $O$. Ses demi-axes valent $3$, dans la direction $(2, -1)$, et $2$, dans la direction $(1, 2)$. L'aire est $\pi \times 3 \times 2 = 6\pi$.
:::

:::demonstration Exercice 3, solution
**1.** D'après le théorème spectral, $A = PDP^{-1}$ avec $D$ diagonale **réelle**. L'égalité $A^k = I_n$ donne $\lambda^k = 1$ pour chaque valeur propre $\lambda$. Comme $\lambda$ est réelle, $\lambda = \pm1$. Donc $D^2 = I_n$ et $A^2 = I_n$ : $A$ est la matrice d'une symétrie, orthogonale car $P$ peut être choisie orthogonale.

**2.** De même, $\lambda^k = 0$ impose $\lambda = 0$, donc $D = 0$ et $A = 0$.

**3.** Non. Soit $N$ la matrice proposée : $N^2 = 0$ et $N \neq 0$. Elle est symétrique, nilpotente et non diagonalisable : la question 2 est fausse sur $\mathbb{C}$. Pour la question 1, $iI_n$ vérifie $(iI_n)^4 = I_n$ et $(iI_n)^2 = -I_n$. Sur $\mathbb{C}$, la bonne hypothèse est « hermitienne ».
:::

:::demonstration Exercice 4, solution
**1.** Le système s'écrit $X'' = -AX$, où $A$ est symétrique, avec des $2$ sur la diagonale et des $-1$ juste au-dessus et au-dessous. Pour $V \neq 0$, $X(t) = \cos(\omega t)\,V$ est solution si et seulement si $AV = \omega^2V$ : les pulsations propres sont les racines carrées des valeurs propres strictement positives de $A$.

Soit $\theta_k = \frac{k\pi}{n+1}$, $1 \leq k \leq n$, et $V_k = (\sin(i\theta_k))_{1 \leq i \leq n}$, non nul car $\sin\theta_k > 0$. On a
$$\begin{aligned}&\sin((i-1)\theta) + \sin((i+1)\theta) \\[6pt] &\qquad = 2\cos\theta\,\sin(i\theta),\end{aligned}$$
et $\sin(0) = \sin((n+1)\theta_k) = 0$ : les équations des deux bords sont aussi vérifiées. Donc $AV_k = \lambda_kV_k$ avec $\lambda_k = 2 - 2\cos\theta_k = 4\sin^2\frac{\theta_k}{2} > 0$. Ces $n$ valeurs propres sont distinctes : ce sont toutes les valeurs propres. Les pulsations propres sont $\omega_k = 2\sin\frac{k\pi}{2(n+1)}$, pour $1 \leq k \leq n$.

**2.** Si $\|X\| = 1$, $X^{\mathsf T}AX = 2 - 2\sum_{i=1}^{n-1}x_ix_{i+1}$. Or $X^{\mathsf T}AX \geq \lambda_1$, avec égalité pour $V_1$ normé. Donc $\sum x_ix_{i+1} \leq 1 - \frac{\lambda_1}{2}$ : le maximum est $\cos\frac{\pi}{n+1}$. Contrôle : pour $n = 2$, $x_1x_2 \leq \frac12$.
:::

**Prolongements**

• Exercice 2 : en dimension $p$, les vecteurs propres des plus grandes valeurs propres de $S$ donnent le sous-espace le plus proche du nuage. C'est l'analyse en composantes principales (AG-08).
• Exercice 4 : $(n+1)^2\lambda_k \to k^2\pi^2$, où $k^2\pi^2$ sont les valeurs propres de $-u''$ avec $u(0) = u(1) = 0$. La chaîne de masses devient une corde vibrante.

**Questions probables du jury**

:::question Pourquoi une matrice symétrique réelle a-t-elle une valeur propre réelle ?
La fonction $x \mapsto \langle Ax, x\rangle$ est continue sur la sphère unité, qui est compacte : elle a un maximum en un point $x_0$. Pour $h$ unitaire orthogonal à $x_0$, la dérivée en $0$ de $t \mapsto \langle A(\cos t\,x_0 + \sin t\,h), \cos t\,x_0 + \sin t\,h\rangle$ est $2\langle Ax_0, h\rangle$, et elle est nulle. Donc $Ax_0$ est orthogonal à tout $h \perp x_0$ : il est colinéaire à $x_0$.
:::

:::question Le produit de deux matrices symétriques réelles est-il diagonalisable ?
Pas toujours : $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, rotation d'un quart de tour, n'a pas de valeur propre réelle. Si $S_1$ est de plus définie positive, oui : $S_1S_2$ est semblable à $S_1^{1/2}S_2S_1^{1/2}$, qui est symétrique.
:::

:::question Dans l'exercice 2, que se passe-t-il si l'on change d'unité sur l'un des axes ?
La droite des moindres distances change vraiment, car l'orthogonalité dépend des unités. La droite de régression, elle, se transforme avec les axes. C'est pourquoi on réduit souvent les variables avant une analyse en composantes principales.
:::`.replace('@FIG@', '\n' + FIG_ACP + '\n')
    },

    // ------------------------------------------------------------------ 325
    {
      title: '6. Planche, sujet 325 : barycentres et applications affines',
      content: r`**Fil conducteur.** Les applications affines conservent les barycentres. Pour démontrer un résultat de géométrie, on calcule donc avec des masses, ou l'on cherche le point fixe d'une bonne application.

**Objectifs pédagogiques**

• Traduire un point d'intersection par des coordonnées barycentriques.
• Composer des symétries centrales et reconnaître l'application obtenue.
• Étudier une suite de figures définie par une transformation affine.
• Obtenir un point fixe par une moyenne.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Soit $ABC$ un triangle non aplati. On place $D$, $E$ et $F$ tels que $\overrightarrow{BD} = \frac13\overrightarrow{BC}$, $\overrightarrow{CE} = \frac13\overrightarrow{CA}$ et $\overrightarrow{AF} = \frac13\overrightarrow{AB}$. Les droites $(AD)$, $(BE)$ et $(CF)$ délimitent un petit triangle. Quel est le rapport de son aire à celle de $ABC$ ?
:::

:::exemple Exercice 2 (recherche, à présenter)
Soit $n \geq 3$ et $M_1, \dots, M_n$ des points du plan. Existe-t-il des points $A_1, \dots, A_n$ tels que $M_i$ soit le milieu de $[A_iA_{i+1}]$ pour tout $i$, avec $A_{n+1} = A_1$ ? Combien y a-t-il de solutions ? Comment les construire ?
:::

:::exemple Exercice 3 (expérimentation, avec un programme)
On remplace un polygone par celui des milieux de ses côtés, puis on recommence.
1. Écrire un programme et observer ce que deviennent les sommets.
2. Montrer qu'ils tendent tous vers l'isobarycentre $G$ des sommets de départ.
3. À quelle vitesse ?
:::

:::exemple Exercice 4 (approfondissement)
Soit $\Gamma$ un groupe **fini** de bijections affines du plan. Montrer qu'il existe un point fixe par tous les éléments de $\Gamma$. En déduire que tout groupe fini d'isométries du plan est isomorphe à un sous-groupe de $O_2(\mathbb{R})$.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** L'exercice 1 calcule avec des barycentres. L'exercice 2 remplace un système d'équations par la recherche d'un point fixe : c'est l'idée centrale. L'exercice 3 itère une construction et amène une question de vitesse. L'exercice 4 montre que la moyenne sert aussi en théorie des groupes.
**Difficultés prévues.** Exercice 2 : séparer $n$ pair et $n$ impair. Exercice 3 : la conjecture est facile, la preuve demande de changer de coordonnées.
**Aide.** Exercice 2 : commencer par $n = 3$, puis $n = 4$, sur un logiciel de géométrie, en déplaçant un point de départ jusqu'à ce que la ligne se referme.
:::

:::demonstration Exercice 2, corrigé complet
1. **Reformulation.** Soit $s_i$ la symétrie de centre $M_i$. Le point $M_i$ est le milieu de $[A_iA_{i+1}]$ si et seulement si $A_{i+1} = s_i(A_i)$. Une solution est donc déterminée par $A_1$, et il faut que la ligne se referme : $A_1$ doit être un **point fixe** de
$$f = s_n \circ s_{n-1} \circ \dots \circ s_1.$$
Réciproquement, tout point fixe de $f$ donne une solution.
2. **Nature de $f$.** Une symétrie centrale est affine, de partie linéaire $-\mathrm{id}$. Donc $f$ est affine, de partie linéaire $(-1)^n\mathrm{id}$.
3. **Cas $n$ impair.** La partie linéaire est $-\mathrm{id}$ : $f$ est une symétrie centrale. Elle a un unique point fixe, son centre. Il y a **une solution et une seule**.
4. **Formule.** En coordonnées, $A_2 = 2M_1 - A_1$, $A_3 = 2M_2 - 2M_1 + A_1$, et ainsi de suite. Pour $n$ impair, $A_{n+1} = 2(M_n - M_{n-1} + \dots - M_2 + M_1) - A_1$. L'égalité $A_{n+1} = A_1$ donne
$$A_1 = M_1 - M_2 + M_3 - \dots + M_n.$$
C'est le barycentre des points $M_i$ affectés des masses $(-1)^{i+1}$, de somme $1$.
5. **Cas $n$ pair.** La partie linéaire est $\mathrm{id}$ : $f$ est une translation. Comme $s_2 \circ s_1$ est la translation de vecteur $2\overrightarrow{M_1M_2}$, le vecteur de $f$ est
$$\vec v = 2\big(\overrightarrow{M_1M_2} + \overrightarrow{M_3M_4} + \dots + \overrightarrow{M_{n-1}M_n}\big).$$
Si $\vec v \neq \vec0$, il n'y a **aucune solution**. Si $\vec v = \vec0$, $f = \mathrm{id}$ : **tout** point $A_1$ convient.
6. **Interprétation.** $\vec v = \vec0$ signifie que les points d'indice impair et les points d'indice pair ont le même isobarycentre. Pour $n = 4$, on lit $\overrightarrow{M_1M_2} = \overrightarrow{M_4M_3}$ : $M_1M_2M_3M_4$ est un parallélogramme, éventuellement aplati. On retrouve le théorème de Varignon, avec sa réciproque.
7. **Construction pour $n$ impair.** On part d'un point $P$ quelconque et l'on construit $P' = f(P)$ par $n$ symétries successives. Le centre de $f$ est le milieu de $[PP']$ : c'est $A_1$.
8. **Remarque.** Les points $A_i$ peuvent être alignés ou confondus : l'énoncé ne demande pas un « vrai » polygone.
:::

:::demonstration Exercice 1, solution
$D$ est le barycentre de $(B, 2)$ et $(C, 1)$. Un barycentre de $(A, \alpha)$, $(B, \beta)$, $(C, \gamma)$ est sur $(AD)$ si et seulement si $\beta = 2\gamma$ ; le point $A$ lui-même correspond à $\beta = \gamma = 0$. De même, on a $\gamma = 2\alpha$ sur $(BE)$ et $\alpha = 2\beta$ sur $(CF)$.

En combinant deux conditions, les trois sommets ont pour masses $(1, 4, 2)$, $(2, 1, 4)$ et $(4, 2, 1)$, de somme $7$ chaque fois.

Soit $T$ la matrice dont les lignes sont $(1, x, y)$ pour chacun des points $A$, $B$, $C$ : l'aire de $ABC$ est $\frac12|\det T|$. Pour les trois sommets du petit triangle, la matrice analogue est $NT$, où les lignes de $N$ sont les masses divisées par $7$. Le rapport des aires est donc $|\det N|$ :
$$\det N = \frac{1}{7^3}\begin{vmatrix} 1 & 4 & 2 \\ 2 & 1 & 4 \\ 4 & 2 & 1 \end{vmatrix} = \frac{49}{343} = \frac17.$$
Le petit triangle a une aire **sept fois plus petite**, quelle que soit la forme de $ABC$.
:::

:::demonstration Exercice 3, solution
**1.** Les distances à $G$ décroissent, à peu près comme $\cos^m\frac\pi n$ après $m$ étapes.
@PY325@
**2 et 3.** L'isobarycentre ne change pas d'une étape à l'autre. On prend $G$ pour origine et les affixes $z_0, \dots, z_{n-1}$, avec $\sum z_k = 0$. Soit $\omega = e^{2i\pi/n}$ et $c_j = \sum_kz_k\omega^{-jk}$, de sorte que $z_k = \frac1n\sum_jc_j\omega^{jk}$.

Remplacer $z_k$ par $\frac{z_k + z_{k+1}}{2}$ multiplie $c_j$ par $\frac{1 + \omega^j}{2}$, de module $\big|\cos\frac{\pi j}{n}\big|$. Pour $1 \leq j \leq n - 1$, ce module est au plus $\cos\frac\pi n < 1$, et $c_0 = 0$. Après $m$ étapes,
$$|z_k^{(m)}| \leq \Big(\frac1n\sum_{j=1}^{n-1}|c_j|\Big)\cos^m\frac\pi n \longrightarrow 0.$$
Cette vitesse est la bonne dès que $c_1$ ou $c_{n-1}$ n'est pas nul. En effet, la formule de Parseval pour les $c_j$ donne $\sum_k|z_k^{(m)}|^2 \geq \frac1n\big(|c_1|^2 + |c_{n-1}|^2\big)\cos^{2m}\frac\pi n$.

Pour un triangle, $\cos\frac\pi3 = \frac12$ : le triangle des milieux est l'image de $ABC$ par l'homothétie de centre $G$ et de rapport $-\frac12$.
:::

:::demonstration Exercice 4, solution
Soit $A$ un point et $\Omega$ l'isobarycentre de la famille $(g(A))_{g \in \Gamma}$, qui est finie. Soit $h \in \Gamma$. Comme $h$ est affine, $h(\Omega)$ est l'isobarycentre de la famille $(hg(A))_{g \in \Gamma}$. Or $g \mapsto hg$ est une bijection de $\Gamma$ : c'est la même famille, dans un autre ordre. Donc $h(\Omega) = \Omega$.

**Conséquence.** Si $\Gamma$ est formé d'isométries, on prend $\Omega$ pour origine. L'application qui à $g$ associe sa partie linéaire est un morphisme de $\Gamma$ dans $O_2(\mathbb{R})$. Il est injectif : une isométrie qui fixe $\Omega$ et dont la partie linéaire est l'identité est l'identité. En particulier, $\Gamma$ ne contient aucune translation autre que l'identité.
:::

**Prolongements**

• Exercice 1 : si les points divisent les côtés dans un autre rapport, la même méthode donne l'aire ; quand les trois droites sont concourantes, le déterminant s'annule et l'on retrouve le théorème de Ceva.
• Exercice 3 : après agrandissement, un polygone pris au hasard ressemble de plus en plus à l'image d'un polygone régulier par une application affine. C'est l'objet du premier sujet de ce chapitre, qui précise l'hypothèse nécessaire.

**Questions probables du jury**

:::question À quelle condition une application affine a-t-elle un unique point fixe ?
Si et seulement si $1$ n'est pas valeur propre de sa partie linéaire $\vec f$. L'équation $f(M) = M$ s'écrit $(\vec f - \mathrm{id})(\overrightarrow{OM}) = -\overrightarrow{Of(O)}$ : elle a une solution unique, quel que soit le second membre, quand $\vec f - \mathrm{id}$ est bijective. Sinon, l'ensemble des points fixes est vide ou contient une droite.
:::

:::question Que se passe-t-il quand la somme des masses est nulle ?
Il n'y a pas de barycentre. Mais $\sum a_i\overrightarrow{MA_i}$ est alors un vecteur qui ne dépend pas de $M$. C'est ce qui se passe dans l'exercice 2 pour $n$ pair : on obtient une translation au lieu d'un point.
:::

:::question Pourquoi une application affine multiplie-t-elle les aires par $|\det\vec f|$ ?
L'aire du triangle $ABC$ est $\frac12|\det(\overrightarrow{AB}, \overrightarrow{AC})|$ dans une base orthonormée, et $\det(\vec f(u), \vec f(v)) = \det(\vec f)\det(u, v)$. On peut donc choisir un triangle équilatéral pour l'exercice 1 : le rapport d'aires ne dépend pas de la forme.
:::`.replace('@PY325@', py(`
from math import cos, pi

z = [0, 4, 5 + 3j, 1 + 4j, -2 + 1j]                 # sommets donnés par leurs affixes
n = len(z)
G = sum(z) / n
for m in range(21):
    if m % 5 == 0:
        d = max(abs(u - G) for u in z)
        print(m, round(d, 4), round(d / cos(pi / n)**m, 3))
    z = [(z[k] + z[(k + 1) % n]) / 2 for k in range(n)]
# dernière colonne : 3.677, puis 3.589 et 3.59, presque constante`))
    }
  ];

  const PLANCHES_ANALYSE = [
    // ------------------------------------------------------------------ 404
    {
      title: '7. Planche, sujet 404 : calcul exact de la somme d\'une série',
      content: r`**Fil conducteur.** Il n'y a pas de méthode générale. On transforme la somme en autre chose : une différence, une intégrale, une somme finie que l'on encadre, une somme double.

**Objectifs pédagogiques**

• Reconnaître une somme télescopique.
• Passer d'une série à une intégrale en contrôlant le **reste**, sans théorème d'interversion.
• Calculer une somme par encadrement, à partir des racines d'un polynôme.
• Intervertir deux sommes en vérifiant l'hypothèse.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Calculer $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n(n+1)(n+2)}$ et $\displaystyle\sum_{n=0}^{+\infty}\arctan\frac{1}{n^2 + n + 1}$.
:::

:::exemple Exercice 2 (application, avec un programme)
1. Montrer que $\displaystyle\sum_{n=0}^{+\infty}\frac{(-1)^n}{3n+1} = \int_0^1\frac{\mathrm{d}t}{1 + t^3}$, puis calculer cette somme.
2. Comparer sur machine deux valeurs approchées : la somme $S_N$ des $N$ premiers termes et la moyenne $\frac12(S_N + S_{N+1})$. Expliquer ce que l'on observe.
:::

:::exemple Exercice 3 (recherche, à présenter)
Soit $m \geq 1$ et $N = 2m + 1$.
1. Trouver un polynôme de degré $m$ dont les racines sont les réels $\cot^2\frac{k\pi}{N}$, pour $1 \leq k \leq m$.
2. En déduire que $\displaystyle\sum_{k=1}^m\cot^2\frac{k\pi}{2m+1} = \frac{m(2m-1)}{3}$.
3. En déduire la convergence et la somme de $\displaystyle\sum_{k \geq 1}\frac{1}{k^2}$.
:::

:::exemple Exercice 4 (approfondissement)
Pour $s \geq 2$ entier, on pose $\zeta(s) = \sum_{k \geq 1}\frac{1}{k^s}$. Calculer $\displaystyle\sum_{s=2}^{+\infty}(\zeta(s) - 1)$ et $\displaystyle\sum_{s=2}^{+\infty}(-1)^s(\zeta(s) - 1)$.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** Quatre exercices, quatre idées : télescopage, intégrale, encadrement, somme double. Le niveau monte par l'idée à trouver, pas par la longueur des calculs.
**Pourquoi présenter l'exercice 3 ?** Il ne demande ni série de Fourier ni intégrale : il relie trigonométrie, polynômes et encadrement. Il prouve d'un seul coup la convergence et la valeur.
**Difficultés prévues.** Exercice 2 : l'interversion, car la série $\sum(-1)^nt^{3n}$ diverge en $t = 1$. Exercice 4 : dire pourquoi l'on peut échanger les deux sommes.
**Aide.** Exercice 3 : écrire le cas $m = 1$, où $\cot^2\frac\pi3 = \frac13$.
:::

:::demonstration Exercice 3, corrigé complet
1. **Une formule pour $\sin N\theta$.** Soit $\theta \in \big]0 ; \frac\pi2\big[$. On prend la partie imaginaire de $(\cos\theta + i\sin\theta)^N$, développée par la formule du binôme :
$$\begin{aligned}&\sin N\theta = \\[6pt] &\sum_{j=0}^m(-1)^j\binom{N}{2j+1} \\[6pt] &\qquad \times \cos^{N-2j-1}\theta\,\sin^{2j+1}\theta.\end{aligned}$$
Comme $N - 2j - 1 = 2(m - j)$, on met $\sin^N\theta \neq 0$ en facteur :
$$\begin{aligned}&\sin N\theta = \sin^N\theta\;P(\cot^2\theta), \\[6pt] &\text{où } P = \sum_{j=0}^m(-1)^j\binom{N}{2j+1}X^{m-j}.\end{aligned}$$
2. **Les racines de $P$.** Pour $1 \leq k \leq m$, soit $\theta_k = \frac{k\pi}{N} \in \big]0 ; \frac\pi2\big[$. Alors $\sin N\theta_k = 0$ et $\sin\theta_k \neq 0$, donc $P(\cot^2\theta_k) = 0$. La fonction $\cot^2$ est strictement décroissante sur $\big]0 ; \frac\pi2\big[$ : ces $m$ racines sont distinctes. $P$ est de degré $m$, de coefficient dominant $\binom N1 = N$ : on les a toutes, et elles sont simples.
3. **Leur somme.** Les relations entre coefficients et racines donnent
$$\begin{aligned}\sum_{k=1}^m\cot^2\theta_k &= \frac{\binom N3}{\binom N1} \\[6pt] &= \frac{(N-1)(N-2)}{6} \\[6pt] &= \frac{m(2m-1)}{3}.\end{aligned}$$
4. **Un encadrement.** Pour $\theta \in \big]0 ; \frac\pi2\big[$, $0 < \sin\theta < \theta < \tan\theta$. En passant aux inverses des carrés, et comme $\frac{1}{\sin^2\theta} = 1 + \cot^2\theta$,
$$\cot^2\theta < \frac{1}{\theta^2} < 1 + \cot^2\theta.$$
5. **Sommation.** On applique ceci aux $\theta_k$ et l'on ajoute. Comme $\frac{1}{\theta_k^2} = \frac{N^2}{\pi^2k^2}$,
$$\begin{aligned}\frac{m(2m-1)}{3} &< \frac{(2m+1)^2}{\pi^2}\sum_{k=1}^m\frac{1}{k^2} \\[6pt] &< m + \frac{m(2m-1)}{3} \\[6pt] &= \frac{2m(m+1)}{3}.\end{aligned}$$
6. **Limite.** On multiplie par $\frac{\pi^2}{(2m+1)^2}$. Les deux membres extrêmes tendent vers $\frac{\pi^2}{4} \times \frac23 = \frac{\pi^2}{6}$. Par encadrement, les sommes partielles convergent et
$$\sum_{k=1}^{+\infty}\frac{1}{k^2} = \frac{\pi^2}{6}.$$
7. **Bilan.** La convergence n'a pas été supposée : elle fait partie de la conclusion.
:::

:::demonstration Exercice 1, solution
**Première somme.** $\frac{1}{n(n+1)(n+2)} = \frac12\Big(\frac{1}{n(n+1)} - \frac{1}{(n+1)(n+2)}\Big)$. La somme partielle jusqu'à $N$ vaut $\frac12\Big(\frac12 - \frac{1}{(N+1)(N+2)}\Big)$, de limite $\frac14$.

**Seconde somme.** Pour $n \geq 0$, soit $d = \arctan(n+1) - \arctan n \in \big]0 ; \frac\pi2\big[$. Alors $\tan d = \frac{1}{1 + n(n+1)}$, donc $d = \arctan\frac{1}{n^2+n+1}$. La somme partielle jusqu'à $N$ vaut $\arctan(N+1) - \arctan 0$ : la somme est $\frac\pi2$.
:::

:::demonstration Exercice 2, solution
**Du fini à l'infini.** Pour $t \in [0 ; 1]$, $\sum_{n=0}^{N-1}(-t^3)^n = \frac{1 - (-t^3)^N}{1 + t^3}$. On intègre une somme **finie** :
$$\begin{aligned}S_N &= \sum_{n=0}^{N-1}\frac{(-1)^n}{3n+1} \\[6pt] &= \int_0^1\frac{\mathrm{d}t}{1+t^3} \\[6pt] &\quad - (-1)^N\int_0^1\frac{t^{3N}}{1+t^3}\,\mathrm{d}t.\end{aligned}$$
La dernière intégrale est comprise entre $0$ et $\int_0^1t^{3N}\,\mathrm{d}t = \frac{1}{3N+1}$ : elle tend vers $0$.

**Calcul.** $\frac{1}{1+t^3} = \frac13\cdot\frac{1}{1+t} + \frac13\cdot\frac{2-t}{t^2-t+1}$ et $2 - t = -\frac12(2t-1) + \frac32$. Le terme en $\ln(t^2-t+1)$ s'annule aux deux bornes. Il reste
$$\begin{aligned}&\frac{\ln 2}{3} + \frac12\int_0^1\frac{\mathrm{d}t}{\big(t-\frac12\big)^2+\frac34} \\[6pt] &= \frac{\ln 2}{3} + \frac{1}{\sqrt3}\Big[\arctan\frac{2t-1}{\sqrt3}\Big]_0^1 \\[6pt] &= \frac{\ln 2}{3} + \frac{\pi}{3\sqrt3} \approx 0{,}835649.\end{aligned}$$

**Observation.**
@PY404@
**Explication.** Une intégration par parties donne $\int_0^1\frac{t^{3N}}{1+t^3}\,\mathrm{d}t = \frac{1}{6N} + O\big(\frac{1}{N^2}\big)$. L'erreur sur $S_N$ est donc $\mp\frac{1}{6N} + O\big(\frac{1}{N^2}\big)$, de signe alterné. Quand on fait la moyenne de deux termes consécutifs, les parties principales se compensent, à $O\big(\frac{1}{N^2}\big)$ près.
:::

:::demonstration Exercice 4, solution
$\zeta(s) - 1 = \sum_{k \geq 2}\frac{1}{k^s}$. La famille $\big(\frac{1}{k^s}\big)_{k \geq 2,\, s \geq 2}$ est à termes positifs : on peut sommer dans l'ordre que l'on veut. À $k$ fixé, c'est une série géométrique :
$$\begin{aligned}\sum_{s \geq 2}(\zeta(s) - 1) &= \sum_{k \geq 2}\frac{1}{k^2}\cdot\frac{1}{1 - \frac1k} \\[6pt] &= \sum_{k \geq 2}\frac{1}{k(k-1)} = 1.\end{aligned}$$
Ce calcul prouve aussi que la famille est sommable. Celle des $\frac{(-1)^s}{k^s}$ l'est donc également, et l'on peut encore intervertir :
$$\begin{aligned}&\sum_{s \geq 2}(-1)^s(\zeta(s) - 1) \\[6pt] &\quad = \sum_{k \geq 2}\frac{1}{k^2}\cdot\frac{1}{1 + \frac1k} \\[6pt] &\quad = \sum_{k \geq 2}\frac{1}{k(k+1)} = \frac12.\end{aligned}$$
:::

**Prolongements**

• Exercice 3 : la somme des **carrés** des racines de $P$, encadrée de la même façon, donne $\sum\frac{1}{k^4} = \frac{\pi^4}{90}$.
• Exercice 4 : en ajoutant les deux résultats, $\sum_{p \geq 1}(\zeta(2p) - 1) = \frac34$.
• Exercice 2 : la même méthode donne $\sum\frac{(-1)^n}{2n+1} = \frac\pi4$ et $\sum\frac{(-1)^n}{n+1} = \ln 2$.

**Questions probables du jury**

:::question Peut-on toujours intervertir deux sommes infinies ?
Non. Soit $a_{n,n} = 1$, $a_{n,n+1} = -1$ et $a_{n,k} = 0$ sinon, pour $n, k \geq 0$. La somme par lignes donne $\sum_n(1 - 1) = 0$. La somme par colonnes donne $1$ pour $k = 0$, puis $0$ : total $1$. La famille n'est pas sommable, car la somme des valeurs absolues est infinie.
:::

:::question Dans l'exercice 2, pourquoi ne pas intégrer terme à terme sur $[0 ; 1]$ ?
La série $\sum(-1)^nt^{3n}$ diverge en $t = 1$, et $\sum\int_0^1t^{3n}\,\mathrm{d}t = \sum\frac{1}{3n+1}$ diverge : le théorème usuel d'intégration terme à terme ne s'applique pas. On passe donc par les sommes partielles, comme ici. On peut aussi leur appliquer le théorème de convergence dominée, ou utiliser le théorème d'Abel radial (AG-14).
:::

:::question Combien de termes de $\sum\frac{1}{k^2}$ faut-il pour obtenir $\frac{\pi^2}{6}$ à $10^{-6}$ près ?
Le reste $\sum_{k > n}\frac{1}{k^2}$ est compris entre $\frac{1}{n+1}$ et $\frac1n$ : il en faut environ un million. En ajoutant $\frac1n$ à la somme partielle, l'erreur est majorée par $\frac1n - \frac{1}{n+1} < \frac{1}{n^2}$ : mille termes suffisent.
:::`.replace('@PY404@', py(`
from math import log, pi, sqrt

exact = log(2) / 3 + pi / (3 * sqrt(3))

def S(N):
    return sum((-1)**n / (3 * n + 1) for n in range(N))

for N in (10, 100, 1000):
    print(N, abs(S(N) - exact), abs((S(N) + S(N + 1)) / 2 - exact))
# Résultats arrondis :
# 10    0.0169    0.00078
# 100   0.00167   0.0000083
# 1000  0.000167  0.000000083`))
    },

    // ------------------------------------------------------------------ 415
    {
      title: '8. Planche, sujet 415 : recherche d\'extremums',
      content: r`**Fil conducteur.** Trois questions dans cet ordre : l'extremum **existe**-t-il, **où** peut-il être, est-il **global** ? Annuler un gradient ne répond qu'à la deuxième.

**Objectifs pédagogiques**

• Distinguer extremum local et extremum global.
• Obtenir l'existence par compacité, y compris sur un domaine non borné.
• Obtenir l'unicité par stricte convexité.
• Traiter un point où la fonction n'est pas différentiable.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Soit $f(x, y) = x^3 + y^3 - 3xy$.
1. Étudier les extremums locaux et globaux de $f$ sur $\mathbb{R}^2$.
2. Déterminer le maximum et le minimum de $f$ sur le carré $[0 ; 2]^2$.
:::

:::exemple Exercice 2 (application, avec un programme)
Un sauveteur est sur la plage, à $20$ m du bord de l'eau. Un baigneur en difficulté est à $30$ m du bord, dans l'eau, et décalé de $50$ m le long du rivage, supposé rectiligne. Le sauveteur court à $6$ m/s et nage à $1{,}5$ m/s.
1. Montrer qu'il existe un unique point d'entrée dans l'eau qui rend le temps de parcours minimal, et caractériser ce point.
2. En donner une valeur approchée par un programme.
:::

:::exemple Exercice 3 (recherche, à présenter)
Soit $ABC$ un triangle non aplati dont les trois angles sont strictement inférieurs à $120°$. Montrer qu'il existe un unique point $M$ du plan qui minimise $MA + MB + MC$. Sous quels angles voit-on les côtés depuis ce point ?
:::

:::exemple Exercice 4 (approfondissement)
Calculer $\displaystyle\min_{(a, b) \in \mathbb{R}^2}\int_0^1(t^2 - at - b)^2\,\mathrm{d}t$ de deux façons.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** L'exercice 1 met en garde : le seul minimum local n'est pas global. L'exercice 2, à une variable, montre le rôle de la convexité. L'exercice 3 réunit toutes les étapes : existence, points sans différentielle, point critique, unicité. L'exercice 4 ouvre sur la projection orthogonale.
**Difficultés prévues.** Exercice 1 : ne pas oublier le bord du carré. Exercice 3 : la fonction n'est pas différentiable en $A$, $B$ et $C$, et il faut écarter ces points.
**Aide.** Exercice 3 : étudier d'abord la variation de $M \mapsto MA$ quand $M$ s'éloigne un peu d'un point, dans une direction donnée.
:::

:::demonstration Exercice 3, corrigé complet
Soit $f(M) = MA + MB + MC$. C'est une fonction continue sur le plan euclidien.

1. **Existence.** Posons $R = f(A)$. Si $MA > R$, alors $f(M) > f(A)$. Sur le disque fermé de centre $A$ et de rayon $R$, compact, $f$ atteint un minimum. Il est inférieur ou égal à $f(A)$, donc aux valeurs de $f$ hors du disque : c'est le minimum de $f$ sur tout le plan.
2. **Le gradient de la distance.** En un point $M \neq A$, $M \mapsto MA$ est différentiable et son gradient est $-\vec u_A$, où $\vec u_A = \frac{\overrightarrow{MA}}{MA}$ est le vecteur unitaire dirigé de $M$ vers $A$.
3. **Le minimum n'est pas en un sommet.** Soit $\vec u = \frac{\overrightarrow{AB}}{AB}$ et $\vec v = \frac{\overrightarrow{AC}}{AC}$. Pour $\vec w$ unitaire et $t > 0$ petit,
$$\begin{aligned}f(A + t\vec w) &= f(A) + o(t) \\[6pt] &\quad + t\big(1 - \langle\vec u + \vec v, \vec w\rangle\big).\end{aligned}$$
En effet, au point $M = A + t\vec w$, on a $MA = t$ et, d'après le point 2, $MB = AB - t\langle\vec u, \vec w\rangle + o(t)$ ; de même pour $MC$, avec $\vec v$. Or $\|\vec u + \vec v\| = 2\cos\frac{\hat A}{2} > 1$, car $\hat A < 120°$. Dans la direction $\vec w = \frac{\vec u + \vec v}{\|\vec u + \vec v\|}$, le coefficient de $t$ vaut $1 - \|\vec u + \vec v\| < 0$ : $f$ prend des valeurs inférieures à $f(A)$. Le minimum n'est pas en $A$, et de même pas en $B$ ni en $C$.
4. **Point critique.** Au point $M$ où $f$ est minimale, $f$ est donc différentiable, et son gradient est nul :
$$\vec u_A + \vec u_B + \vec u_C = \vec0.$$
5. **Lecture des angles.** On a $\|\vec u_A + \vec u_B\|^2 = \|-\vec u_C\|^2 = 1$, donc $2 + 2\langle\vec u_A, \vec u_B\rangle = 1$ et $\cos\widehat{AMB} = -\frac12$. Ainsi $\widehat{AMB} = 120°$, et de même pour les deux autres : du point $M$, on voit **chaque côté sous un angle de $120°$**.
6. **Unicité.** Soit $M \neq M'$ et $I$ leur milieu. L'inégalité triangulaire donne $IA \leq \frac12(MA + M'A)$, avec égalité si et seulement si $\overrightarrow{MA}$ et $\overrightarrow{M'A}$ sont colinéaires et de même sens, ce qui impose que $A$ soit sur la droite $(MM')$. Or $A$, $B$ et $C$ ne sont pas tous sur $(MM')$ : l'une des trois inégalités est stricte, et
$$f(I) < \tfrac12\big(f(M) + f(M')\big).$$
Si $M$ et $M'$ réalisaient tous deux le minimum $\mu$, on aurait $f(I) < \mu$ : absurde.
:::

:::demonstration Exercice 1, solution
**1.** $\nabla f = (3x^2 - 3y,\ 3y^2 - 3x)$. Au point critique, $y = x^2$ et $x = y^2 = x^4$ : les points critiques sont $(0, 0)$ et $(1, 1)$. La hessienne est $\begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}$.
• En $(0, 0)$, son déterminant vaut $-9 < 0$ : c'est un point selle.
• En $(1, 1)$, ses valeurs propres sont $3$ et $9$ : c'est un minimum local, de valeur $-1$.

Comme $f(x, 0) = x^3$ n'est ni majorée ni minorée, il n'y a aucun extremum global.

**2.** Le carré est compact et $f$ est continue : les bornes sont atteintes. À l'intérieur, le seul candidat est $(1, 1)$, de valeur $-1$. Sur les côtés $x = 0$ et $y = 0$, $f$ varie de $0$ à $8$. Sur $x = 2$, $f(2, y) = 8 + y^3 - 6y$ est minimale en $y = \sqrt2$, où elle vaut $8 - 4\sqrt2 > 0$, et maximale en $y = 0$, où elle vaut $8$ ; de même sur $y = 2$ par symétrie. Donc le minimum est $-1$ et le maximum est $8$, atteint en $(2, 0)$ et $(0, 2)$.
:::

:::demonstration Exercice 2, solution
**1.** Soit $x \in \mathbb{R}$ le décalage du point d'entrée le long du rivage. Le temps est
$$T(x) = \frac{\sqrt{20^2 + x^2}}{6} + \frac{\sqrt{30^2 + (50-x)^2}}{1{,}5}.$$
$x \mapsto \sqrt{a^2 + x^2}$ a pour dérivée seconde $\frac{a^2}{(a^2 + x^2)^{3/2}} > 0$ : $T$ est strictement convexe et $T'$ strictement croissante. Comme $T'(0) < 0 < T'(50)$, $T'$ s'annule en un unique point $x_0 \in\ ]0 ; 50[$, où $T$ est minimal sur $\mathbb{R}$. La condition $T'(x_0) = 0$ s'écrit
$$\frac{\sin i}{6} = \frac{\sin r}{1{,}5},$$
où $i$ et $r$ sont les angles des deux trajets avec la perpendiculaire au rivage. C'est la loi de la réfraction en optique.

**2.** On cherche le zéro de $T'$, croissante, par dichotomie.
@PY415@
Le sauveteur court presque jusqu'en face du baigneur. La ligne droite, plus courte, prendrait $33{,}0$ s au lieu de $28{,}4$ s.
:::

:::demonstration Exercice 4, solution
**Point critique.** Soit $\varphi(a, b)$ cette intégrale. C'est un polynôme de degré $2$ en $(a, b)$, dont la partie quadratique est $\int_0^1(at + b)^2\,\mathrm{d}t$, définie positive. Donc $\varphi$ est strictement convexe et tend vers $+\infty$ à l'infini : elle a un unique minimum, son unique point critique. On annule les dérivées partielles :
$$\frac a3 + \frac b2 = \frac14, \qquad \frac a2 + b = \frac13,$$
d'où $a = 1$ et $b = -\frac16$.

**Projection orthogonale.** Pour $\langle f, g\rangle = \int_0^1fg$, on cherche la distance de $t^2$ au plan $\operatorname{Vect}(1, t)$. Le minimum est atteint quand $t^2 - at - b$ est orthogonal à $1$ et à $t$ : on retrouve le même système. Le reste $\rho = t^2 - t + \frac16$ est orthogonal à $1$ et à $t$, donc
$$\begin{aligned}\varphi_{\min} &= \langle\rho, \rho\rangle = \langle\rho, t^2\rangle \\[6pt] &= \frac15 - \frac14 + \frac{1}{18} = \frac{1}{180}.\end{aligned}$$
:::

**Prolongements**

• Exercice 3 : on construit le point $M$ en dressant un triangle équilatéral sur chaque côté, à l'extérieur, puis en reliant le nouveau sommet au sommet opposé de $ABC$ : les trois droites se coupent en $M$.
• Exercice 2 : avec plusieurs milieux successifs, séparés par des droites parallèles, la quantité $\frac{\sin i}{v}$ reste constante tout le long du trajet optimal.

**Questions probables du jury**

:::question Que devient l'exercice 3 si l'angle en $A$ vaut au moins $120°$ ?
Alors $\|\vec u + \vec v\| \leq 1$, donc le coefficient de $t$ est positif ou nul dans **toutes** les directions. Comme $f$ est convexe, sa restriction à une demi-droite issue de $A$ est au-dessus de sa tangente : $f(A + t\vec w) \geq f(A)$ pour tout $t \geq 0$. Le minimum est atteint au sommet $A$.
:::

:::question Une fonction de deux variables qui a un seul point critique, minimum local, y est-elle minimale ?
Non, contrairement au cas d'une variable. Soit $f(x, y) = x^2 + y^2(1 - x)^3$. Son seul point critique est $(0, 0)$, où la hessienne $\operatorname{diag}(2, 2)$ donne un minimum local strict. Mais $f(5, y) = 25 - 64y^2$ tend vers $-\infty$.
:::

:::question Une fonction strictement convexe sur $\mathbb{R}$ a-t-elle un minimum ?
Pas forcément : $x \mapsto e^x$ n'en a pas. La stricte convexité donne l'**unicité**. L'existence vient d'ailleurs, par exemple de la limite $+\infty$ à l'infini.
:::`.replace('@PY415@', py(`
from math import hypot

def T(x):
    return hypot(20, x) / 6 + hypot(30, 50 - x) / 1.5

def dT(x):
    return x / (6 * hypot(20, x)) - (50 - x) / (1.5 * hypot(30, 50 - x))

g, d = 0.0, 50.0                    # dT(g) < 0 < dT(d)
while d - g > 1e-6:
    m = (g + d) / 2
    if dT(m) < 0:
        g = m
    else:
        d = m
print(round(g, 2), round(T(g), 2))  # 43.02 28.44`))
    },

    // ------------------------------------------------------------------ 416
    {
      title: '9. Planche, sujet 416 : calcul exact et calcul approché d\'intégrales',
      content: r`**Fil conducteur.** Un calcul exact demande une idée ; un calcul approché demande une **garantie**. Les deux se contrôlent l'un l'autre.

**Objectifs pédagogiques**

• Choisir un changement de variable qui exploite une symétrie.
• Tirer d'une intégrale exacte un encadrement d'une constante.
• Écrire un algorithme dont le résultat est accompagné d'un encadrement prouvé.
• Comparer deux méthodes d'après leur erreur et leur nombre d'évaluations.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Calculer $\displaystyle\int_0^{\pi/4}\ln(1 + \tan x)\,\mathrm{d}x$.
:::

:::exemple Exercice 2 (application)
Calculer $\displaystyle\int_0^1\frac{x^4(1-x)^4}{1+x^2}\,\mathrm{d}x$. En déduire que $\frac{22}{7} - \frac{1}{630} \leq \pi \leq \frac{22}{7} - \frac{1}{1260}$.
:::

:::exemple Exercice 3 (algorithmique, à présenter)
Soit $f$ une fonction **convexe** et dérivable sur $[a ; b]$ et $I = \int_a^bf$. Pour $n \geq 1$, on note $M_n$ et $T_n$ les valeurs approchées de $I$ données par la méthode des points milieux et par celle des trapèzes, avec $n$ intervalles de même longueur.
1. Montrer que $M_n \leq I \leq T_n$.
2. Montrer que $T_{2n} = \frac12(T_n + M_n)$.
3. En déduire un algorithme qui donne un encadrement de $\int_0^1e^{x^2}\,\mathrm{d}x$ d'amplitude au plus $10^{-6}$. Justifier qu'il s'arrête et compter les évaluations de $f$.
4. On suppose $f$ de classe $\mathcal{C}^2$. Majorer $T_n - M_n$.
:::

:::exemple Exercice 4 (approfondissement)
1. Déterminer $\alpha \in\ ]0 ; 1]$ et $w \in \mathbb{R}$ tels que $\int_{-1}^1P = w\big(P(-\alpha) + P(\alpha)\big)$ pour tout polynôme $P$ de degré au plus $3$.
2. Montrer qu'aucune formule $w_1P(x_1) + w_2P(x_2)$ n'est exacte pour tous les polynômes de degré $4$.
3. Comparer cette formule avec celle de Simpson pour $\int_{-1}^1e^x\,\mathrm{d}x$.
:::

:::methode Motiver ce choix devant le jury
**Ordre.** Deux calculs exacts, puis deux calculs approchés. L'exercice 2 fait la transition : une intégrale exacte y donne une valeur approchée de $\pi$.
**Pourquoi présenter l'exercice 3 ?** Il répond à l'aspect algorithmique du sujet. La fonction $x \mapsto e^{x^2}$ n'a pas de primitive usuelle, et la convexité, facile à vérifier, remplace toute majoration de dérivée seconde.
**Difficultés prévues.** Exercice 3 : interpréter $hf(c)$ comme l'aire sous une **tangente**. Exercice 4 : traiter la question 2 sans résoudre de système.
**Aide.** Exercice 3 : dessiner un seul intervalle, avec la corde et la tangente au milieu.
:::

:::demonstration Exercice 3, corrigé complet
On pose $h = \frac{b-a}{n}$. Sur un intervalle de la subdivision, de milieu $c$, on note $J = \big[c - \frac h2 ; c + \frac h2\big]$.

1. **Minoration.** Une fonction convexe dérivable est au-dessus de ses tangentes : $f(x) \geq f(c) + f'(c)(x - c)$ sur $J$. On intègre ; par symétrie autour de $c$, $\int_J(x - c)\,\mathrm{d}x = 0$, donc $\int_Jf \geq hf(c)$. En ajoutant sur les $n$ intervalles, $I \geq M_n$.
2. **Majoration.** Sur $J$, $f$ est au-dessous de sa corde. L'intégrale de la corde est l'aire d'un trapèze : $\int_Jf \leq \frac h2\big(f(c - \frac h2) + f(c + \frac h2)\big)$. En ajoutant, $I \leq T_n$.
3. **Doublement.** Les points de subdivision pour $2n$ intervalles sont ceux pour $n$ intervalles et leurs milieux. En séparant les deux familles,
$$\begin{aligned}T_{2n} &= \frac h2 \times \frac{f(a) + f(b)}{2} \\[6pt] &\quad + \frac h2\sum_{k=1}^{n-1}f(a + kh) \\[6pt] &\quad + \frac h2\sum_{\text{milieux } c}f(c) \\[6pt] &= \frac12T_n + \frac12M_n.\end{aligned}$$
4. **Convexité de l'exemple.** Pour $f(x) = e^{x^2}$, $f''(x) = (2 + 4x^2)e^{x^2} > 0$.
5. **Algorithme.** On part de $n = 1$ et l'on double $n$ tant que $T_n - M_n > 10^{-6}$. À chaque étape, $T_{2n}$ se déduit de $T_n$ et $M_n$ sans nouvelle évaluation de $f$ ; seuls les $2n$ nouveaux milieux sont à calculer.
@PY416@
6. **Terminaison.** $M_n$ et $T_n$ sont des combinaisons de sommes de Riemann de la fonction continue $f$ : toutes deux tendent vers $I$, donc $T_n - M_n \to 0$.
7. **Correction.** À la sortie, $M_n \leq I \leq T_n$ et $T_n - M_n \leq 10^{-6}$ : l'encadrement est **prouvé**, aux erreurs d'arrondi près. On obtient $1{,}4626515 \leq I \leq 1{,}4626522$.
8. **Coût.** On évalue $f$ aux deux bornes, puis aux milieux pour $n = 1, 2, 4, \dots, 1024$ : $2 + (2^{11} - 1) = 2049$ évaluations.
9. **Majoration de l'écart.** Soit $K = \max|f''|$. Sur $J$, la formule de Taylor-Lagrange en $c$ donne $f\big(c \pm \frac h2\big) \leq f(c) \pm \frac h2f'(c) + \frac{h^2}{8}K$. En faisant la moyenne, $\frac12\big(f(c - \frac h2) + f(c + \frac h2)\big) - f(c) \leq \frac{h^2}{8}K$. On multiplie par $h$ et l'on ajoute sur les $n$ intervalles :
$$0 \leq T_n - M_n \leq \frac{(b-a)^3K}{8n^2}.$$
Doubler $n$ divise donc cette majoration par $4$. Pour $e^{x^2}$, $K = f''(1) = 6e$.
:::

:::demonstration Exercice 1, solution
Soit $I$ cette intégrale. On pose $x = \frac\pi4 - y$. Comme $\tan\big(\frac\pi4 - y\big) = \frac{1 - \tan y}{1 + \tan y}$, on a $1 + \tan\big(\frac\pi4 - y\big) = \frac{2}{1 + \tan y}$. Donc
$$\begin{aligned}&I = \int_0^{\pi/4}\big(\ln 2 - \ln(1 + \tan y)\big)\,\mathrm{d}y \\[6pt] &\phantom{I} = \frac\pi4\ln 2 - I, \\[6pt] &I = \frac{\pi\ln 2}{8} \approx 0{,}2722.\end{aligned}$$
Avec $t = \tan x$, on obtient aussi $\int_0^1\frac{\ln(1+t)}{1+t^2}\,\mathrm{d}t = \frac{\pi\ln 2}{8}$.
:::

:::demonstration Exercice 2, solution
La division euclidienne donne
$$x^4(1-x)^4 = (1 + x^2)(x^6 - 4x^5 + 5x^4 - 4x^2 + 4) - 4.$$
L'intégrale vaut donc $\frac17 - \frac46 + 1 - \frac43 + 4 - 4 \times \frac\pi4 = \frac{22}{7} - \pi$.

Sur $[0 ; 1]$, $\frac12 \leq \frac{1}{1+x^2} \leq 1$. Or $\int_0^1x^4(1-x)^4\,\mathrm{d}x = \frac{4!\,4!}{9!} = \frac{1}{630}$, par quatre intégrations par parties. Donc $\frac{1}{1260} \leq \frac{22}{7} - \pi \leq \frac{1}{630}$, d'où l'encadrement : $3{,}1412 < \pi < 3{,}1421$.
:::

:::demonstration Exercice 4, solution
**1.** Les deux membres sont linéaires en $P$ : il suffit de tester $1, X, X^2, X^3$. Pour $X$ et $X^3$, tout est nul par parité. Pour $1$ : $2w = 2$, donc $w = 1$. Pour $X^2$ : $2\alpha^2 = \frac23$, donc $\alpha = \frac{1}{\sqrt3}$.

**2.** Soit $P = (X - x_1)^2(X - x_2)^2$, de degré $4$. La formule donne $0$, alors que $\int_{-1}^1P > 0$, car $P$ est continue, positive et non nulle.

**3.** $\int_{-1}^1e^x\,\mathrm{d}x = e - e^{-1} \approx 2{,}3504$. La formule à deux points donne $e^{-1/\sqrt3} + e^{1/\sqrt3} \approx 2{,}3427$, soit une erreur de $0{,}008$. Simpson donne $\frac13(e^{-1} + 4 + e) \approx 2{,}3621$, soit une erreur de $0{,}012$ avec **trois** évaluations.
:::

**Prolongements**

• Exercice 2 : avec $x^{4n}(1-x)^{4n}$, on gagne trois décimales de $\pi$ à chaque étape. C'est le deuxième sujet de ce chapitre.
• Exercice 3 : $\frac13(T_n + 2M_n)$ est la méthode de Simpson. Elle est bien plus précise, mais l'encadrement par convexité est perdu.
• Exercice 4 : avec $n$ points bien choisis, les racines d'un polynôme de Legendre, on atteint le degré $2n - 1$.

**Questions probables du jury**

:::question Que devient l'encadrement si $f$ est concave ? Si elle n'est ni convexe ni concave ?
Pour $f$ concave, on applique le résultat à $-f$ : $T_n \leq I \leq M_n$. Sinon, on peut découper $[a ; b]$ aux points d'inflexion. Si $f$ est de classe $\mathcal{C}^2$, on peut aussi lui ajouter la fonction $x \mapsto \frac K2x^2$, dont l'intégrale est connue, avec $K \geq \max|f''|$ : la somme est convexe.
:::

:::question Pourquoi ne pas chercher une primitive de $e^{x^2}$ ?
Elle existe, puisque la fonction est continue. Mais elle ne s'exprime pas avec les fonctions usuelles : c'est un théorème de Liouville, que l'on admet ici. On peut l'écrire comme somme d'une série entière : $\int_0^1e^{x^2}\,\mathrm{d}x = \sum_{n \geq 0}\frac{1}{n!(2n+1)}$, qui converge très vite.
:::

:::question Votre programme prouve-t-il vraiment l'encadrement ?
Le théorème le prouve pour les nombres réels. La machine ajoute des arrondis, de l'ordre de $10^{-13}$ ici pour deux mille termes : ils sont négligeables devant $10^{-6}$. Pour une preuve complète, on emploierait une arithmétique d'intervalles, qui arrondit $M_n$ par défaut et $T_n$ par excès.
:::`.replace('@PY416@', py(`
from math import exp

def encadrement(f, a, b, eps):
    n, h = 1, b - a
    T = h * (f(a) + f(b)) / 2
    M = h * f(a + h / 2)
    while T - M > eps:
        T = (T + M) / 2                                    # T(2n), sans nouveau calcul de f
        n, h = 2 * n, h / 2
        M = h * sum(f(a + (k + 0.5) * h) for k in range(n))
    return n, M, T

print(encadrement(lambda x: exp(x * x), 0, 1, 1e-6))
# (1024, 1.46265152..., 1.46265217...)`))
    },

    // ------------------------------------------------------------------ 421
    {
      title: '10. Planche, sujet 421 : équations différentielles scalaires',
      content: r`**Fil conducteur.** Résoudre quand c'est possible ; sinon, démontrer ce que fait la solution, puis la calculer de façon approchée. Dans tous les cas, vérifier d'abord les hypothèses du théorème de Cauchy-Lipschitz.

**Objectifs pédagogiques**

• Raccorder des solutions en un point où l'équation dégénère.
• Résoudre une équation à variables séparables en justifiant la division.
• Encadrer un temps d'explosion par comparaison, puis l'approcher par un schéma numérique.
• Obtenir une propriété des solutions sans les calculer.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Déterminer toutes les fonctions dérivables $y : \mathbb{R} \to \mathbb{R}$ telles que $xy' - 2y = x^3$. Combien vérifient $y(1) = 2$ ? $y(0) = 0$ ? $y(0) = 1$ ?
:::

:::exemple Exercice 2 (application)
Un corps de masse $m$ tombe sans vitesse initiale, freiné par l'air : $mv' = mg - cv^2$, avec $c > 0$. Déterminer $v(t)$, sa limite $V$, et le temps nécessaire pour atteindre $95\,\%$ de $V$. Faire l'application numérique pour $V = 50$ m/s et $g = 9{,}81$ m/s².
:::

:::exemple Exercice 3 (étude et calcul approché, à présenter)
Soit $y$ la solution maximale de $y' = x^2 + y^2$, $y(0) = 0$.
1. Montrer que $y$ est impaire et croissante, et que son intervalle de définition est $]-T ; T[$ avec $T$ fini.
2. Montrer que $\sqrt{\frac\pi2} \leq T \leq \sqrt{2\pi}$.
3. Écrire un programme qui donne une valeur approchée de $T$.
:::

:::exemple Exercice 4 (approfondissement)
Soit $q$ et $g$ continues sur $[a ; b]$, avec $a < b$ et $q \geq 0$.
1. Montrer qu'une solution non nulle de $y'' = q(x)y$ s'annule au plus une fois sur $[a ; b]$.
2. En déduire que, pour tous réels $\alpha$ et $\beta$, l'équation $y'' = q(x)y + g(x)$ a une unique solution telle que $y(a) = \alpha$ et $y(b) = \beta$.
3. L'hypothèse $q \geq 0$ est-elle utile ?
:::

:::methode Motiver ce choix devant le jury
**Ordre.** Les deux premiers exercices se résolvent, les deux derniers non : on passe du calcul à l'étude. L'exercice 1 montre aussi ce qui arrive quand le théorème de Cauchy linéaire ne s'applique pas.
**Pourquoi présenter l'exercice 3 ?** L'équation a l'air simple, et pourtant aucune solution ne s'exprime avec les fonctions usuelles. On obtient malgré tout un encadrement de $T$, puis une valeur numérique.
**Difficultés prévues.** Exercice 2 : justifier que $v$ n'atteint jamais $V$. Exercice 3 : un schéma appliqué directement à $y$ ne « voit » pas l'explosion.
**Aide.** Exercice 3 : comparer avec $y' = a^2 + y^2$, que l'on sait résoudre.
:::

:::demonstration Exercice 3, corrigé complet
1. **Cadre.** $(x, y) \mapsto x^2 + y^2$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$. Le problème a une unique solution maximale $y$, définie sur un intervalle ouvert $J$ contenant $0$.
2. **Imparité.** Soit $z(x) = -y(-x)$, définie sur $-J$. Alors $z'(x) = y'(-x) = x^2 + y(-x)^2 = x^2 + z(x)^2$ et $z(0) = 0$. C'est une solution du même problème : par maximalité et unicité, $-J \subset J$ et $z = y$. Donc $J$ est symétrique, $J = \ ]-T ; T[$ avec $0 < T \leq +\infty$, et $y$ est impaire.
3. **Monotonie.** $y'(x) = x^2 + y(x)^2 > 0$ pour $x \neq 0$ : $y$ est strictement croissante, et $y > 0$ sur $]0 ; T[$.
4. **Majoration de $T$.** Soit $a > 0$. Si $T \leq a$, il n'y a rien à faire. Sinon, pour $x \in [a ; T[$, $y'(x) \geq a^2 + y(x)^2$, donc
$$\Big(\frac1a\arctan\frac{y}{a}\Big)'(x) = \frac{y'(x)}{a^2 + y(x)^2} \geq 1.$$
En intégrant de $a$ à $x$, et comme $y(a) > 0$, $x - a \leq \frac1a\Big(\arctan\frac{y(x)}{a} - \arctan\frac{y(a)}{a}\Big) < \frac{\pi}{2a}$. Donc $T \leq a + \frac{\pi}{2a}$ pour **tout** $a > 0$.
5. **Meilleur choix.** Cette majoration est minimale pour $a = \sqrt{\frac\pi2}$ et donne $T \leq 2\sqrt{\frac\pi2} = \sqrt{2\pi}$. En particulier, $T$ est fini.
6. **Minoration de $T$.** Sur $[0 ; T[$, $y' \leq T^2 + y^2$. De même, $\frac1T\arctan\frac{y(x)}{T} \leq x < T$, donc $\arctan\frac{y(x)}{T} < T^2$. Si l'on avait $T^2 < \frac\pi2$, $y$ serait majorée par $T\tan(T^2)$ sur $[0 ; T[$. Or une solution maximale qui cesse d'exister en un $T$ fini n'est pas bornée au voisinage de $T$ : contradiction. Donc $T \geq \sqrt{\frac\pi2}$.
7. **Bilan.** $1{,}25 < T < 2{,}51$, et $y(x) \to +\infty$ quand $x \to T$, car $y$ est croissante et non majorée.
8. **Calcul approché.** Près de $T$, $y$ n'est pas bornée et un schéma perd toute précision. On change donc d'inconnue avant d'y arriver. Sur $]0 ; T[$, $y > 0$ et $z = \frac1y$ vérifie
$$z' = -\frac{y'}{y^2} = -1 - x^2z^2.$$
Cette équation n'a rien de singulier en $T$, qui est simplement le point où $z$ **s'annule**. On intègre $y$ sur $[0 ; 1]$, ce qui est permis car $T > 1{,}25$, puis $z$ à partir de $1$. On utilise le schéma du point milieu, plus précis que celui d'Euler.
@PY421@
9. **Lecture.** On trouve $T \approx 2{,}003$, bien dans l'encadrement. Le résultat est donné au pas près, puisque l'on s'arrête au premier point où $z \leq 0$.
:::

:::demonstration Exercice 1, solution
Sur $]0 ; +\infty[$ et sur $]-\infty ; 0[$, l'équation équivaut à $y' = \frac2xy + x^2$. Une solution particulière est $x^3$ et l'équation homogène a pour solutions les $Cx^2$. Donc $y = x^3 + C_1x^2$ pour $x > 0$ et $y = x^3 + C_2x^2$ pour $x < 0$.

En $x = 0$, l'équation impose $y(0) = 0$. Réciproquement, **pour tous $C_1$ et $C_2$**, la fonction ainsi définie est continue et dérivable en $0$, avec $y'(0) = 0$, et vérifie l'équation. L'ensemble des solutions est un espace affine de dimension $2$, pour une équation d'ordre $1$.

• $y(1) = 2$ impose $C_1 = 1$ et laisse $C_2$ libre : une infinité de solutions.
• $y(0) = 0$ : toutes les solutions conviennent.
• $y(0) = 1$ : aucune.

Le théorème de Cauchy linéaire ne s'applique pas sur $\mathbb{R}$ : le coefficient de $y'$ s'annule en $0$.
:::

:::demonstration Exercice 2, solution
Soit $V = \sqrt{\frac{mg}{c}}$. L'équation s'écrit $v' = g\big(1 - \frac{v^2}{V^2}\big)$. Les fonctions constantes $V$ et $-V$ sont solutions. Par unicité (Cauchy-Lipschitz), $v$ ne prend jamais ces deux valeurs : comme $v(0) = 0$, on a $-V < v < V$, donc $v' > 0$, et $0 \leq v < V$ pour $t \geq 0$. La solution est bornée, donc définie pour tout $t \geq 0$.

On peut alors diviser : $\frac{v'}{1 - v^2/V^2} = g$ s'intègre en $V\operatorname{artanh}\frac vV = gt$, soit
$$v(t) = V\tanh\frac{gt}{V} \longrightarrow V.$$
$v(t) = 0{,}95\,V$ pour $t = \frac Vg\operatorname{artanh}(0{,}95) = \frac{V}{2g}\ln 39 \approx 1{,}83\,\frac Vg$. Pour $V = 50$ m/s, $t \approx 9{,}3$ s.
:::

:::demonstration Exercice 4, solution
**1.** Soit $y$ une solution telle que $y(c) = y(d) = 0$ avec $c < d$. Alors $(yy')' = y'^2 + yy'' = y'^2 + qy^2 \geq 0$. En intégrant, $\int_c^d(y'^2 + qy^2) = [yy']_c^d = 0$. L'intégrande est continu et positif : il est nul, donc $y' = 0$ sur $[c ; d]$, et $y = 0$ sur $[c ; d]$. Alors $y(c) = y'(c) = 0$ : par unicité, $y$ est nulle sur $[a ; b]$.

**2.** Soit $H$ l'espace des solutions de $y'' = qy$, de dimension $2$. L'application linéaire $y \mapsto (y(a), y(b))$ de $H$ dans $\mathbb{R}^2$ est injective d'après 1, donc bijective. Soit $y_0$ une solution de l'équation complète. Les autres sont les $y_0 + u$, $u \in H$, et il faut $u(a) = \alpha - y_0(a)$ et $u(b) = \beta - y_0(b)$ : $u$ existe et est unique.

**3.** Oui. Pour $q = -1$ sur $[0 ; \pi]$, $\sin$ s'annule deux fois. Le problème $y'' = -y$, $y(0) = y(\pi) = 0$ a une infinité de solutions, et avec $y(0) = 0$, $y(\pi) = 1$ il n'en a aucune.
:::

**Prolongements**

• Exercice 3 : si l'on pose $y = -\frac{u'}{u}$, l'équation devient $u'' + x^2u = 0$, linéaire. $T$ est le premier zéro strictement positif de la solution telle que $u(0) = 1$ et $u'(0) = 0$.
• Exercice 4 : pour calculer la solution, on résout deux problèmes de Cauchy et l'on combine les résultats : c'est la méthode du tir.

**Questions probables du jury**

:::question Quel est le début du développement limité de $y$ en $0$, dans l'exercice 3 ?
$y$ est de classe $\mathcal{C}^\infty$ et $y'(x) = x^2 + O(x^4)$, donc $y(x) \sim \frac{x^3}{3}$. On reporte : $y^2 = \frac{x^6}{9} + o(x^6)$, d'où $y(x) = \frac{x^3}{3} + \frac{x^7}{63} + o(x^7)$. En $x = 1$, on lit déjà $0{,}349$, pour une valeur exacte proche de $0{,}350$.
:::

:::question Pourquoi une solution maximale qui s'arrête en $T$ fini n'est-elle pas bornée ?
Si $y$ était bornée près de $T$, $y'$ le serait aussi, et $y$ aurait une limite finie en $T$ (critère de Cauchy). On pourrait alors repartir de $T$ avec cette valeur initiale et prolonger la solution : elle ne serait pas maximale.
:::

:::question Les solutions de l'exercice 1 sont-elles de classe $\mathcal{C}^2$ ?
Pas toujours : $y''(0^+) = 2C_1$ et $y''(0^-) = 2C_2$. Les solutions de classe $\mathcal{C}^2$ sont celles pour lesquelles $C_1 = C_2$ : ce sont les polynômes $x^3 + Cx^2$.
:::`.replace('@PY421@', py(`
def f(x, y): return x * x + y * y              # y' = f(x, y)
def g(x, z): return -1 - x * x * z * z         # z' = g(x, z), avec z = 1/y

def pas(F, x, u, h):                           # schéma du point milieu
    return u + h * F(x + h / 2, u + h / 2 * F(x, u))

def explosion(n):                              # pas h = 1/n
    h, y = 1 / n, 0.0
    for k in range(n):
        y = pas(f, k * h, y, h)
    k, z = n, 1 / y
    while z > 0:
        z, k = pas(g, k * h, z, h), k + 1
    return k * h

for n in (10, 100, 1000, 10000):
    print(n, round(explosion(n), 4))           # 2.1, puis 2.01, 2.004 et 2.0032`))
    },

    // ------------------------------------------------------------------ 425
    {
      title: '11. Planche, sujet 425 : probabilités conditionnelles et indépendance',
      content: r`**Fil conducteur.** Conditionner, c'est tenir compte d'une information. L'indépendance n'est jamais une évidence : elle se pose dans le modèle, ou elle se démontre.

**Objectifs pédagogiques**

• Appliquer la formule de Bayes et commenter un résultat surprenant.
• Distinguer indépendance et indépendance **conditionnelle**.
• Trouver une relation de récurrence par la formule des probabilités totales.
• Utiliser une hypothèse d'indépendance pour démontrer une impossibilité.

**La feuille d'énoncés**

:::exemple Exercice 1 (technique)
Une maladie touche $1\,\%$ d'une population. Un test est positif pour $98\,\%$ des malades et pour $5\,\%$ des personnes saines.
1. Une personne prise au hasard a un test positif. Quelle est la probabilité qu'elle soit malade ?
2. On refait un test. À état de santé connu, les résultats des deux tests sont indépendants. Quelle est cette probabilité après deux tests positifs ?
3. Les événements « le premier test est positif » et « le second test est positif » sont-ils indépendants ?
:::

:::exemple Exercice 2 (application)
Un message d'un bit passe par $n$ relais. Chaque relais inverse le bit avec la probabilité $p \in\ ]0 ; 1[$, indépendamment des autres. Calculer la probabilité $u_n$ que le bit reçu soit celui qui a été émis. Quelle est sa limite ? Pour $p = 0{,}01$, à partir de combien de relais a-t-on $u_n < 0{,}9$ ?
:::

:::exemple Exercice 3 (recherche, à présenter, avec un programme)
On lance indéfiniment une pièce équilibrée. Alice attend la séquence « pile, face » (PF), Bob la séquence « face, face » (FF).
1. Quelle est la probabilité que la séquence d'Alice apparaisse avant celle de Bob ?
2. Calculer l'espérance du nombre de lancers nécessaires pour voir PF, puis pour voir FF.
3. Contrôler ces résultats par une simulation et expliquer la différence.
:::

:::exemple Exercice 4 (approfondissement)
Peut-on truquer deux dés à six faces, lancés indépendamment l'un de l'autre, de sorte que leur somme suive la loi uniforme sur $\{2, 3, \dots, 12\}$ ?
:::

:::methode Motiver ce choix devant le jury
**Ordre.** Une formule et son commentaire (1), une récurrence (2), un raisonnement sur une suite infinie de lancers (3), une impossibilité (4). Conditionnement et indépendance apparaissent tous les deux, comme le demande l'intitulé.
**Pourquoi présenter l'exercice 3 ?** Le résultat contredit l'intuition, on peut le simuler, et la preuve n'utilise que des outils élémentaires.
**Difficultés prévues.** Exercice 1 : confondre $\mathbb{P}(M \mid +)$ et $\mathbb{P}(+ \mid M)$. Exercice 3 : croire que deux séquences de même probabilité à une place donnée ont le même temps d'attente.
**Aide.** Exercice 1 : raisonner sur $10\,000$ personnes. Exercice 3 : écrire les huit issues de trois lancers.
:::

:::demonstration Exercice 3, corrigé complet
On modélise les lancers par des variables indépendantes, équiprobables sur $\{P, F\}$.

1. **Chaque séquence apparaît presque sûrement.** On groupe les lancers deux par deux. Chaque paire donne PF avec la probabilité $\frac14$, indépendamment des autres paires. La probabilité de ne voir PF dans aucune des $k$ premières paires est $\big(\frac34\big)^k$, qui tend vers $0$. De même pour FF.
2. **Quand Bob gagne-t-il ?** Supposons que FF apparaisse pour la première fois aux lancers $k$ et $k + 1$, avec $k \geq 2$. Le lancer $k - 1$ n'est pas F, sinon FF serait apparu plus tôt. C'est donc P, et PF est apparu aux lancers $k - 1$ et $k$, **avant** FF.
3. **Conclusion.** Bob ne gagne que si $k = 1$, c'est-à-dire si les deux premiers lancers donnent FF. Dans ce cas, il gagne bien. La probabilité que Bob gagne est $\frac14$, celle qu'Alice gagne est $\frac34$.
4. **Attente de PF.** Soit $X$ le rang du premier P, et $Y$ le nombre de lancers nécessaires ensuite pour obtenir F. La séquence PF se termine au lancer $X + Y$ : après le premier P viennent des P, puis le premier F. $X$ et $Y$ suivent la loi géométrique de paramètre $\frac12$, d'espérance $2$. Donc $\mathbb{E}(X + Y) = 4$.
5. **Attente de FF.** Soit $W$ le nombre de lancers nécessaires pour voir FF. On utilise $\mathbb{E}(W) = \sum_{n \geq 0}\mathbb{P}(W > n)$. L'événement $\{W > n\}$ signifie que les $n$ premiers lancers ne contiennent pas FF : $\mathbb{P}(W > n) = \frac{a_n}{2^n}$, où $a_n$ est le nombre de mots de $n$ lettres P ou F sans FF.
6. **Récurrence.** $a_0 = 1$ et $a_1 = 2$. Pour $n \geq 2$, un tel mot se termine par P, précédé d'un mot quelconque sans FF, ou par PF, précédé d'un mot sans FF. Donc $a_n = a_{n-1} + a_{n-2}$.
7. **Somme.** D'après le point 1, $\mathbb{P}(W > 2k) \leq \big(\frac34\big)^k$ : la série converge. Soit $S$ sa somme. En séparant les deux premiers termes,
$$\begin{aligned}S &= 1 + 1 + \sum_{n \geq 2}\frac{a_{n-1}}{2^n} + \sum_{n \geq 2}\frac{a_{n-2}}{2^n} \\[6pt] &= 2 + \frac12(S - 1) + \frac14S.\end{aligned}$$
Donc $\frac S4 = \frac32$ et $\mathbb{E}(W) = 6$.
8. **Simulation.**
@PY425@
9. **Explication.** À une place donnée, PF et FF ont la même probabilité $\frac14$. Mais FF peut se **chevaucher** : dans FFF, elle apparaît deux fois. Ses apparitions viennent par paquets, séparés par des attentes plus longues. PF ne peut pas se chevaucher. De plus, après un échec, Alice garde un acquis : si elle a obtenu P, un nouveau P la laisse à un pas du but. Bob, lui, repart de zéro dès qu'un P suit son F.
:::

:::demonstration Exercice 1, solution
**1.** Soit $M$ « la personne est malade » et $T_1$ « le premier test est positif ». Par la formule de Bayes,
$$\begin{aligned}&\mathbb{P}(M \mid T_1) = \\[6pt] &\frac{0{,}01 \times 0{,}98}{0{,}01 \times 0{,}98 + 0{,}99 \times 0{,}05} \\[6pt] &= \frac{0{,}0098}{0{,}0593} \approx 0{,}165.\end{aligned}$$
Cinq fois sur six, le résultat est un faux positif : les personnes saines sont bien plus nombreuses.

**2.** L'indépendance conditionnelle donne $\mathbb{P}(T_1 \cap T_2 \mid M) = 0{,}98^2$ et $\mathbb{P}(T_1 \cap T_2 \mid \overline M) = 0{,}05^2$. Donc
$$\begin{aligned}&\mathbb{P}(M \mid T_1 \cap T_2) = \\[6pt] &\frac{0{,}01 \times 0{,}98^2}{0{,}01 \times 0{,}98^2 + 0{,}99 \times 0{,}05^2} \\[6pt] &= \frac{0{,}009604}{0{,}012079} \approx 0{,}795.\end{aligned}$$

**3.** Non. $\mathbb{P}(T_2 \mid T_1) = \frac{0{,}012079}{0{,}0593} \approx 0{,}204$, alors que $\mathbb{P}(T_2) = 0{,}0593$. Un premier test positif rend la maladie plus probable, donc aussi un second test positif.
:::

:::demonstration Exercice 2, solution
On conditionne par l'état du bit après $n$ relais. S'il est correct, il le reste avec la probabilité $1 - p$ ; s'il est faux, il redevient correct avec la probabilité $p$ :
$$\begin{aligned}u_{n+1} &= (1 - p)u_n + p(1 - u_n) \\[6pt] &= (1 - 2p)u_n + p, \\[6pt] u_0 &= 1.\end{aligned}$$
Le point fixe est $\frac12$, d'où $u_n = \frac12 + \frac12(1 - 2p)^n$. Comme $|1 - 2p| < 1$, $u_n \to \frac12$ : après de nombreux relais, le bit reçu n'apporte plus aucune information.

Pour $p = 0{,}01$, $u_n < 0{,}9$ équivaut à $0{,}98^n < 0{,}8$, soit $n > \frac{\ln 0{,}8}{\ln 0{,}98} \approx 11{,}05$ : à partir de $12$ relais.
:::

:::demonstration Exercice 4, solution
Soit $p_i$ et $q_i$ les probabilités de la face $i$ pour chacun des dés. Si la somme était uniforme, l'indépendance donnerait $p_1q_1 = \mathbb{P}(\text{somme} = 2) = \frac{1}{11}$ et $p_6q_6 = \mathbb{P}(\text{somme} = 12) = \frac{1}{11}$. Alors, par l'inégalité arithmético-géométrique,
$$\begin{aligned}\mathbb{P}(\text{somme} = 7) &\geq p_1q_6 + p_6q_1 \\[6pt] &\geq 2\sqrt{p_1q_6\,p_6q_1} \\[6pt] &= 2\sqrt{\tfrac{1}{11} \times \tfrac{1}{11}} \\[6pt] &= \frac{2}{11} > \frac{1}{11}.\end{aligned}$$
Contradiction : c'est **impossible**.
:::

**Prolongements**

• Exercice 3 : pour la séquence PFP, l'espérance est $10$ ; pour PPP, elle est $14$. Plus une séquence se chevauche elle-même, plus elle se fait attendre.
• Exercice 4 : avec des fonctions génératrices, la somme uniforme demanderait de factoriser $1 + t + \dots + t^{10}$ en deux polynômes réels de degré $5$. Chacun aurait une racine réelle, ce que le produit n'a pas.

**Questions probables du jury**

:::question Trois événements indépendants deux à deux sont-ils indépendants ?
Non. On lance deux pièces équilibrées : $A$ « la première donne pile », $B$ « la seconde donne pile », $C$ « les deux résultats sont identiques ». Deux à deux, les probabilités d'intersection valent $\frac14 = \frac12 \times \frac12$. Mais $\mathbb{P}(A \cap B \cap C) = \frac14 \neq \frac18$.
:::

:::question Pourquoi a-t-on $\mathbb{E}(W) = \sum_{n \geq 0}\mathbb{P}(W > n)$ ?
$W$ est à valeurs dans $\mathbb{N}$, et $W = \sum_{n \geq 0}\mathbf{1}_{\{W > n\}}$ : le nombre d'entiers $n \geq 0$ strictement inférieurs à $W$ est $W$. Les termes sont positifs : on peut intervertir espérance et somme.
:::

:::question Dans l'exercice 4, l'indépendance des deux dés est-elle nécessaire ?
Oui. Sans elle, on peut avoir une somme uniforme : on tire $s$ uniformément dans $\{2, \dots, 12\}$, puis on choisit un couple de faces de somme $s$ au moyen d'un mécanisme commun aux deux dés.
:::`.replace('@PY425@', py(`
from random import choice

def partie():
    """Rang d'apparition de PF et de FF dans une même suite de lancers."""
    rang, n, avant = {}, 0, ''
    while len(rang) < 2:
        lancer, n = choice('PF'), n + 1
        mot = avant + lancer
        if mot in ('PF', 'FF') and mot not in rang:
            rang[mot] = n
        avant = lancer
    return rang['PF'], rang['FF']

N = 100000
L = [partie() for _ in range(N)]
print(sum(a for a, b in L) / N, sum(b for a, b in L) / N, sum(a < b for a, b in L) / N)
# environ 4, 6 et 0.75`))
    }
  ];


  // Intitulé officiel en tête de chaque planche (js/data/agreg_lecons.js)
  const avecIntitule = (k) => {
    const n = (k.title.match(/sujet (\d+)/) || [])[1];
    const t = n && ((window.AGREG_LECONS || {}).interne || {})[n];
    return t ? { ...k, content: `**Intitulé du sujet ${n}.** « ${t.replace(/\.$/, '')} »\n\n${k.content}` } : k;
  };

  const COURSE = {
    title: 'AG-28 : Oral de l\'interne : dix planches d\'exercices corrigées',
    domain: 'Épreuves',
    scope: 'both',
    intro: r`La seconde épreuve orale de l'interne demande une **feuille de trois à six exercices** sur un sujet donné, une justification des choix et la résolution complète d'un exercice.

Ce chapitre propose dix planches entières : cinq en algèbre et géométrie, cinq en analyse et probabilités. Chacune contient les énoncés à remettre au jury, la défense du choix, un corrigé rédigé, la solution des autres exercices et des questions avec leurs réponses. Ce sont des modèles à transformer, pas des textes à réciter.

À l'externe, cette épreuve n'existe pas ; les exercices y restent utiles comme exemples pour les leçons.`,
    prerequis: [
      { id: 'agreg-27', pour: r`le déroulement de l'épreuve et cinq autres planches` },
      { id: 'agreg-03', pour: r`cycles, signature (sujet 302)` },
      { id: 'agreg-05', pour: r`PGCD, algorithme d'Euclide (sujet 305)` },
      { id: 'agreg-01', pour: r`rang, opérations sur les lignes (sujet 313)` },
      { id: 'agreg-08', pour: r`le théorème spectral (sujet 321)` },
      { id: 'agreg-09', pour: r`barycentres et applications affines (sujet 325)` },
      { id: 'agreg-10', pour: r`séries numériques (sujet 404)` },
      { id: 'agreg-15', pour: r`différentielle, extremums (sujet 415)` },
      { id: 'agreg-22', pour: r`intégration numérique (sujet 416)` },
      { id: 'agreg-16', pour: r`le théorème de Cauchy-Lipschitz (sujet 421)` },
      { id: 'agreg-20', pour: r`conditionnement et lois usuelles (sujet 425)` }
    ],
    objectives: [
      'Composer une planche de quatre exercices gradués autour d\'un fil conducteur.',
      'Justifier la place de chaque exercice et prévoir les difficultés.',
      'Présenter un corrigé complet en quinze minutes, sans notes.',
      'Répondre sur tous les exercices de la feuille, prolongements compris.',
      'Joindre un programme court quand le sujet s\'y prête, et dire ce qu\'il prouve.'
    ],
    keyPoints: [
      ...PLANCHES_ALGEBRE.map(avecIntitule),
      ...PLANCHES_ANALYSE.map(avecIntitule),
      {
        title: '12. Juger et adapter une planche',
        content: r`Avant de remettre votre feuille, relisez-la avec les questions suivantes. Un seul « non » demande une correction.

| Question | Si la réponse est non |
|:---|:---|
| Le mot principal de l'intitulé sert-il dans **chaque** exercice ? | remplacer l'exercice hors sujet |
| Les niveaux sont-ils vraiment différents ? | garder un seul exercice technique |
| Les idées sont-elles différentes ? | retirer les doublons de méthode |
| Un exercice demande-t-il une recherche ? | supprimer des questions intermédiaires |
| Les hypothèses sont-elles toutes écrites ? | chercher un contre-exemple sans chacune d'elles |
| Savez-vous résoudre **tous** les exercices ? | retirer celui que vous ne maîtrisez pas |

:::methode Réemployer un exercice dans un autre sujet
**1.** Lire l'intitulé visé et repérer son mot principal.
**2.** Se demander si ce mot est au cœur de la résolution, ou seulement cité.
**3.** Réécrire la question pour mettre ce mot en avant.
**4.** Changer la motivation : la raison de la présence de l'exercice n'est plus la même.
:::

Quelques réemplois possibles, à condition d'adapter l'énoncé.

| Exercice | Sujet d'origine | Peut aussi servir au sujet |
|:---|:---:|:---|
| Les joueurs et les tiroirs | 302 | 310, dénombrements |
| Jetons de deux valeurs | 305 | 304, divisibilité dans $\mathbb{Z}$ |
| Rang d'un réseau | 313 | 315, opérations élémentaires et algorithmes |
| Milieux d'un polygone | 325 | 324, géométrie par les nombres complexes |
| Somme des $\cot^2$ | 404 | 434, polynômes en analyse |
| Point de vue à $120°$ | 415 | 432, compacité |
| $y' = x^2 + y^2$ | 421 | 423, étude qualitative |
| Dés truqués | 425 | 433, inégalités classiques |

:::attention
Un réemploi forcé se voit. Pour le sujet 423, l'équation $y' = x^2 + y^2$ convient : tout y repose sur des comparaisons. Pour un sujet sur les suites, un schéma numérique cité à la dernière ligne ne suffirait pas.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Composer une planche en trois heures',
        example: 'Une répartition possible du temps de préparation, à ajuster à votre rythme.',
        steps: [
          r`**De 0 à 15 min : choisir.** Pour chacun des deux sujets du couple, écrire au brouillon les exercices qui viennent à l'esprit. Garder le sujet où l'on sait résoudre quatre exercices de types différents.`,
          r`**De 15 à 45 min : trier.** Formuler le fil conducteur en une phrase. Retenir un exercice technique, une application, une recherche, un approfondissement. Écarter les doublons.`,
          r`**De 45 min à 1 h 30 : résoudre.** Refaire tous les exercices retenus, en entier. Noter où sert chaque hypothèse.`,
          r`**De 1 h 30 à 2 h : rédiger la feuille.** Énoncés complets, notations définies, questions numérotées. Écrire et tester le programme s'il y en a un.`,
          r`**De 2 h à 2 h 40 : répéter.** Refaire l'exercice à présenter sans regarder ses notes, au rythme du tableau.`,
          r`**De 2 h 40 à 3 h : contrôler.** Relire la feuille comme un membre du jury et prévoir deux questions par exercice.`
        ]
      },
      {
        title: 'Méthode : Motiver ses choix en dix minutes',
        example: 'Sujet 404, calcul exact de la somme d\'une série (partie 7).',
        steps: [
          r`**1. Donner le fil conducteur.** « On ne sait calculer que très peu de sommes. Chaque exercice montre une façon d'y arriver. »`,
          r`**2. Présenter chaque exercice en trois phrases** : l'objectif, l'idée, la difficulté. « L'exercice 2 passe par une intégrale. L'idée est de contrôler le reste. La difficulté est en $t = 1$, où la série à intégrer diverge. »`,
          r`**3. Expliquer l'ordre.** « Le premier exercice se traite sans théorème ; le dernier demande une famille sommable. »`,
          r`**4. Dire comment aider** quelqu'un qui bloque : un cas particulier, un dessin, une valeur calculée à la machine.`,
          r`**5. Annoncer l'exercice présenté et la raison de ce choix**, puis s'arrêter. Finir en huit minutes vaut mieux que dépasser.`
        ]
      },
      {
        title: 'Méthode : Tenir un corrigé au tableau en quinze minutes',
        example: 'Sujet 302, exercice 3 : les joueurs et les tiroirs (partie 2).',
        steps: [
          r`**1. Dire le plan en trente secondes.** « Je traduis la règle du jeu par des cycles, je dénombre, puis je passe à la limite. »`,
          r`**2. Écrire le modèle et la clé** (4 min) : $\sigma$, la condition « aucun cycle de longueur strictement supérieure à $n$ », un petit dessin pour $n = 2$.`,
          r`**3. Détailler le point délicat** (6 min) : un seul cycle peut être trop long, puis le dénombrement en trois choix.`,
          r`**4. Aller vite sur le calcul usuel** (3 min) : somme de Riemann, limite $\ln 2$.`,
          r`**5. Conclure par une interprétation** (1 min) : $30\,\%$ contre $2^{-100}$. Garder en réserve le sens de variation de $(p_n)$, que l'on ajoute ou non selon le temps.`
        ]
      },
      {
        title: 'Méthode : Transformer un résultat de cours en exercice',
        example: 'Résultat de départ : une fonction convexe est au-dessus de ses tangentes et au-dessous de ses cordes.',
        steps: [
          r`**1. Chercher à quoi le résultat sert.** Ici, à encadrer. Une tangente et une corde encadrent donc aussi une **intégrale**.`,
          r`**2. Choisir un objet concret**, que l'on ne sait pas traiter autrement : $\int_0^1e^{x^2}\,\mathrm{d}x$.`,
          r`**3. Poser une question à résultat** : « encadrer cette intégrale à $10^{-6}$ près », plutôt que « montrer que… ».`,
          r`**4. Laisser une décision à prendre** : quel nombre d'intervalles ? quand s'arrêter ?`,
          r`**5. Vérifier que l'exercice n'est plus une question de cours** : on obtient l'exercice 3 de la partie 9, où la convexité devient un algorithme.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Dans l'épreuve d'exemples et exercices, c'est le jury qui choisit l'exercice résolu au tableau.`, v: false, a: r`C'est vous qui le choisissez. Mais le jury peut ensuite interroger sur tous les autres : il faut savoir les résoudre.` },
      { q: r`Toute permutation paire est le carré d'une permutation.`, v: false, a: r`$(1\ 2\ 3\ 4)(5\ 6)$ est paire, mais un carré a un nombre **pair** de cycles de chaque longueur paire. Celle-ci n'a qu'un cycle de longueur $4$.` },
      { q: r`Le PGCD unitaire de deux polynômes de $\mathbb{Q}[X]$ est le même dans $\mathbb{Q}[X]$ et dans $\mathbb{C}[X]$.`, v: true, a: r`L'algorithme d'Euclide y effectue exactement les mêmes divisions.` },
      { q: r`Toute matrice symétrique à coefficients complexes est diagonalisable.`, v: false, a: r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, non nulle et de carré nul. Sur $\mathbb{C}$, le théorème spectral concerne les matrices hermitiennes.` },
      { q: r`La composée de trois symétries centrales du plan est une symétrie centrale.`, v: true, a: r`Sa partie linéaire est $(-\mathrm{id})^3 = -\mathrm{id}$. Son centre est $M_1 - M_2 + M_3$, quatrième sommet du parallélogramme $M_1M_2M_3M_4$.` },
      { q: r`Si $f$ est convexe et dérivable sur $[a ; b]$, la méthode des trapèzes donne une valeur par excès de son intégrale.`, v: true, a: r`Sur chaque intervalle, la courbe est au-dessous de sa corde. Les points milieux donnent au contraire une valeur par défaut.` },
      { q: r`Deux événements indépendants conditionnellement à $M$ et conditionnellement à $\overline M$ sont indépendants.`, v: false, a: r`C'est le cas de deux tests médicaux faits sur une même personne : un premier résultat positif augmente la probabilité du second.` }
    ],
    traps: [
      r`Aligner quatre exercices qui demandent la même idée avec d'autres nombres.`,
      r`Mettre sur la feuille un exercice que l'on n'a pas résolu jusqu'au bout : c'est souvent sur lui que le jury interroge.`,
      r`Choisir pour le tableau l'exercice le plus facile : quinze minutes de calcul ne montrent pas un raisonnement.`,
      r`Présenter une simulation comme une preuve, ou un programme dont on ne sait pas dire pourquoi il s'arrête.`,
      r`Oublier une hypothèse dans un énoncé : « premiers entre eux », « non aplati », « caractéristique nulle ».`
    ],
    juryQuestions: [
      { q: r`Pourquoi cet ordre ? Aurait-on pu commencer par l'exercice 3 ?`, a: r`Dire ce que chaque exercice apporte au suivant. Exemple, sujet 325 : l'exercice 2 remonte des milieux aux sommets, l'exercice 3 fait le chemin inverse et le répète. On peut commencer par le plus difficile s'il motive la suite, à condition de l'annoncer.` },
      { q: r`Quel exercice retireriez-vous si vous n'en gardiez que trois ?`, a: r`Prévoir la réponse. En général, on retire l'exercice technique, dont l'idée revient dans les autres, jamais celui qui porte le fil conducteur.` },
      { q: r`Que devient l'exercice si l'on supprime cette hypothèse ?`, a: r`Avoir un contre-exemple par hypothèse. Sujet 305 : si $a$ et $b$ ne sont pas premiers entre eux, une infinité de montants sont impossibles. Sujet 415 : si un angle atteint $120°$, le minimum passe au sommet.` },
      { q: r`Voyez-vous une autre méthode ?`, a: r`En préparer une pour l'exercice présenté, même sans la détailler. Sujet 425 : pour l'attente de FF, on peut aussi écrire un système d'équations sur les espérances, selon le dernier lancer obtenu. Il faut alors savoir d'abord qu'elles sont finies.` },
      { q: r`Que prouve votre programme ?`, a: r`Souvent rien : il suggère une conjecture ou contrôle un calcul. Il prouve quelque chose dans trois cas : un calcul exact sur un nombre fini de cas (sujet 305), un algorithme démontré (sujet 313), un encadrement garanti (sujet 416).` },
      { q: r`À quel niveau cet exercice s'adresse-t-il ?`, a: r`Citer les notions utilisées plutôt qu'une classe. Exemple : « La loi de la réfraction ne demande que la dérivation d'une fonction d'une variable ; l'argument de convexité peut être remplacé par un tableau de variations. »` },
      { q: r`Pouvez-vous résoudre maintenant l'exercice 4 ?`, a: r`Il faut pouvoir donner l'idée en une phrase, puis les étapes. Sujet 421 : « On intègre la dérivée de $yy'$ entre deux zéros : elle est positive et d'intégrale nulle. »` }
    ],
    recap: [
      r`Une feuille de trois à six énoncés : un exercice technique, une application, une recherche, un approfondissement.`,
      r`Un fil conducteur en une phrase, et le mot principal de l'intitulé présent dans chaque exercice.`,
      r`Motivation, 10 min au plus : pour chaque exercice, l'objectif, l'idée, la difficulté, une aide.`,
      r`Résolution, 15 min au plus : le plan, le point délicat détaillé, une conclusion interprétée.`,
      r`Tous les exercices de la feuille doivent être résolus : le jury peut interroger sur chacun.`,
      r`Un programme se présente avec ce qu'il prouve : arrêt, correction, précision.`,
      r`Pour chaque hypothèse, un contre-exemple prêt.`,
      r`Une planche apprise ne suffit pas : savoir changer les données, l'ordre et l'exercice présenté.`
    ],
    flashcards: [
      { q: r`Combien d'éléments de $\mathfrak{S}_N$ ont un cycle de longueur $k$, si $k > \frac N2$ ?`, a: r`$\frac{N!}{k}$ : un tel cycle est unique, d'où $\binom Nk(k-1)!(N-k)!$.` },
      { q: r`Quel est le plus grand entier qui ne s'écrit pas $ax + by$ avec $x, y \in \mathbb{N}$, si $a \wedge b = 1$ et $a, b \geq 2$ ?`, a: r`$ab - a - b$. Il y a $\frac{(a-1)(b-1)}{2}$ entiers naturels impossibles.` },
      { q: r`Caractériser un projecteur par des rangs.`, a: r`$u^2 = u$ si et seulement si $\operatorname{rg}(u) + \operatorname{rg}(\mathrm{id} - u) = \dim E$.` },
      { q: r`Rang de la matrice d'incidence d'un réseau à $n$ sommets et $c$ composantes connexes ?`, a: r`$n - c$ : son noyau est formé des fonctions constantes sur chaque composante.` },
      { q: r`Quelle droite minimise la somme des carrés des distances à un nuage de points ?`, a: r`La droite passant par l'isobarycentre et dirigée par un vecteur propre associé à la plus grande valeur propre de $\sum X_iX_i^{\mathsf T}$, où $X_i$ est la colonne des coordonnées de $\overrightarrow{GM_i}$ dans une base orthonormée.` },
      { q: r`On donne $n$ points. Existe-t-il un polygone dont ils sont les milieux des côtés ?`, a: r`$n$ impair : un seul. $n$ pair : aucun ou une infinité, selon que $\sum(-1)^iM_i$ est non nul ou nul.` },
      { q: r`Preuve élémentaire de $\sum\frac{1}{k^2} = \frac{\pi^2}{6}$ : quelle est l'idée ?`, a: r`Encadrer $\frac{1}{\theta^2}$ entre $\cot^2\theta$ et $1 + \cot^2\theta$ en $\theta = \frac{k\pi}{2m+1}$, avec $\sum_{k=1}^m\cot^2\frac{k\pi}{2m+1} = \frac{m(2m-1)}{3}$.` },
      { q: r`Comment calculer numériquement un temps d'explosion de $y$ ?`, a: r`Intégrer $z = \frac1y$ quand $y$ devient grand : l'explosion est le point où $z$ s'annule.` },
      { q: r`Pile ou face : attente moyenne de PF et de FF ?`, a: r`$4$ et $6$ lancers. FF peut se chevaucher : ses apparitions viennent par paquets.` }
    ]
  };

  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, plus) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill, ...(plus || {})
  });
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });
  const ALG = 'Résoudre un exercice d\'algèbre', GEO = 'Résoudre un exercice de géométrie', ANA = 'Résoudre un exercice d\'analyse', PRO = 'Résoudre un exercice de probabilités', HYP = 'Choisir un argument ou un contre-exemple';

  const EXERCISES = [
    // ----- Palier 1 -----
    X(1, 1, 'Retour à la position de départ', ALG,
      r`Dans $\mathfrak{S}_{13}$, $\sigma$ est le produit de trois cycles à supports disjoints, de longueurs $6$, $4$ et $3$. Quel est le plus petit entier $k \geq 1$ tel que $\sigma^k = \mathrm{id}$ ?`, '12',
      r`Les trois cycles commutent : à quelle condition sur $k$ chacun est-il revenu à l'identité ?`,
      r`Un cycle de longueur $\ell$ vérifie $c^k = \mathrm{id}$ si et seulement si $\ell$ divise $k$.`,
      r`Il faut et il suffit que $6$, $4$ et $3$ divisent $k$. Le plus petit entier strictement positif est $\operatorname{ppcm}(6, 4, 3) =$ **12**.`),
    X(2, 1, 'Couples de PGCD et de PPCM donnés', ALG,
      r`Combien y a-t-il de couples $(a, b)$ d'entiers naturels de PGCD $6$ et de PPCM $420$ ? Les couples $(a, b)$ et $(b, a)$ comptent séparément.`, '8',
      r`Écrivez $a = 6a'$ et $b = 6b'$. Que savez-vous de $a'$ et $b'$ ?`,
      r`$a'b' = 70$ avec $a' \wedge b' = 1$ : chaque facteur premier de $70$ va tout entier dans $a'$ ou dans $b'$.`,
      r`$a'$ et $b'$ sont premiers entre eux et $6a'b' = 420$, donc $a'b' = 70 = 2 \times 5 \times 7$. Chacun des trois facteurs premiers va dans $a'$ ou dans $b'$ : $2^3 =$ **8** couples.`),
    X(3, 1, 'Le rang d\'une table d\'addition', ALG,
      r`Quel est le rang de la matrice $A = (i + j)_{1 \leq i, j \leq 5}$ ?`, '2',
      r`Décomposez $A$ en une somme de deux matrices très simples.`,
      r`Chaque colonne est combinaison des colonnes $(1, \dots, 1)$ et $(1, 2, 3, 4, 5)$.`,
      r`La colonne $j$ est $U + jV$, avec $U = (1, 2, 3, 4, 5)^{\mathsf T}$ et $V = (1, 1, 1, 1, 1)^{\mathsf T}$ : le rang est au plus $2$. Les deux premières colonnes, $(2, 3, 4, 5, 6)$ et $(3, 4, 5, 6, 7)$, ne sont pas proportionnelles. Le rang est **2**.`),
    X(4, 1, 'Une somme télescopique à trois restes', ANA,
      r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n(n+3)}$. Donnez une fraction irréductible.`, '11/18',
      r`Décomposez $\frac{1}{n(n+3)}$ en éléments simples.`,
      r`$\frac{1}{n(n+3)} = \frac13\big(\frac1n - \frac{1}{n+3}\big)$ : quels termes ne se simplifient pas ?`,
      r`La somme partielle jusqu'à $N$ vaut $\frac13\Big(1 + \frac12 + \frac13 - \frac{1}{N+1} - \frac{1}{N+2} - \frac{1}{N+3}\Big)$. À la limite, $\frac13 \times \frac{11}{6} =$ **11/18**.`),
    X(5, 1, 'Somme de carrés de distances', GEO,
      r`$ABC$ est un triangle équilatéral de côté $6$. Quelle est la plus petite valeur de $MA^2 + MB^2 + MC^2$ quand $M$ parcourt le plan ?`, '36',
      r`Introduisez l'isobarycentre $G$ des trois points.`,
      r`$MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2$.`,
      r`Le minimum est atteint pour $M = G$. La hauteur mesure $3\sqrt3$, donc $GA = \frac23 \times 3\sqrt3 = 2\sqrt3$ et $GA^2 = 12$. Le minimum vaut $3 \times 12 =$ **36**.`),
    X(6, 1, 'De quel atelier vient la pièce ?', PRO,
      r`L'atelier $A$ fabrique $60\,\%$ des pièces, dont $5\,\%$ sont défectueuses. L'atelier $B$ fabrique le reste, dont $10\,\%$ sont défectueuses. Une pièce prise au hasard est défectueuse. Quelle est la probabilité qu'elle vienne de $A$ ? Donnez une fraction irréductible.`, '3/7',
      r`Raisonnez sur $1\,000$ pièces.`,
      r`Formule de Bayes : on divise la part des défauts venant de $A$ par la part totale des défauts.`,
      r`$\frac{0{,}6 \times 0{,}05}{0{,}6 \times 0{,}05 + 0{,}4 \times 0{,}1} = \frac{0{,}03}{0{,}07} =$ **3/7**. L'atelier $A$ fabrique plus de pièces, mais moins de la moitié des pièces défectueuses.`),
    Q(7, 1, 'Une solution moins régulière que prévu', HYP,
      r`Quelle fonction est dérivable sur $\mathbb{R}$, vérifie $xy' = 2y$ pour tout réel $x$, et n'est **pas** deux fois dérivable en $0$ ?`,
      [r`$x \mapsto x|x|$`, r`$x \mapsto x^2$`, r`$x \mapsto |x|$`, r`$x \mapsto x^2|x|$`], 0,
      r`Résolvez l'équation séparément sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$.`,
      r`Les solutions sont $C_1x^2$ à droite et $C_2x^2$ à gauche ; les deux constantes peuvent être différentes.`,
      r`$x|x|$ vaut $x^2$ pour $x \geq 0$ et $-x^2$ pour $x \leq 0$. Sa dérivée est $2|x|$ et $x \cdot 2|x| = 2x|x|$ : c'est une solution, mais $2|x|$ n'est pas dérivable en $0$. $x^2$ est solution, mais indéfiniment dérivable. $|x|$ n'est pas dérivable en $0$. Pour $y = x^2|x|$, on trouve $xy' = 3y$.`),

    // ----- Palier 2 -----
    X(8, 2, 'Mélange parfait de trente-deux cartes', ALG,
      r`On coupe un paquet de $32$ cartes en deux moitiés et on les intercale exactement, la carte du dessus restant au-dessus. La carte en position $i$ (de $0$ à $30$) passe en position $2i$ modulo $31$, la dernière ne bouge pas. Après combien de mélanges le paquet retrouve-t-il son ordre pour la première fois ?`, '5',
      r`Où se trouve la carte $1$ après $k$ mélanges ?`,
      r`On cherche l'ordre de $2$ dans $(\mathbb{Z}/31\mathbb{Z})^\times$.`,
      r`Après $k$ mélanges, la carte $i$ est en position $2^ki$ modulo $31$. Il faut $2^k \equiv 1 \pmod{31}$. Or $2^5 = 32 \equiv 1$, et $5$ est premier : l'ordre de $2$ est **5**.`),
    X(9, 2, 'Le plus grand montant impossible', ALG,
      r`Un distributeur ne contient que des jetons de valeurs $8$ et $13$. Quel est le plus grand montant entier qu'il ne peut pas rendre ?`, '83',
      r`$8$ et $13$ sont premiers entre eux : quelle est l'écriture de référence d'un entier ?`,
      r`Tout entier s'écrit $8x + 13y$ avec $0 \leq x \leq 12$ et $y \in \mathbb{Z}$. Il est réalisable si et seulement si $y \geq 0$.`,
      r`Le plus grand entier avec $y < 0$ s'obtient pour $x = 12$ et $y = -1$ : $96 - 13 =$ **83**, soit $ab - a - b$ avec $a = 8$ et $b = 13$.`),
    X(10, 2, 'Équations de mailles', ALG,
      r`Un réseau a $10$ sommets, $12$ liaisons et $3$ composantes connexes. Sa matrice d'incidence $M$ a $12$ lignes et $10$ colonnes : la ligne d'une liaison $i \to j$ contient $-1$ en colonne $i$, $1$ en colonne $j$ et $0$ ailleurs. Quelle est la dimension de $\operatorname{Ker}M^{\mathsf T}$, c'est-à-dire le nombre de cycles indépendants ?`, '5',
      r`Cherchez d'abord le rang de $M$ à partir de son noyau.`,
      r`$\operatorname{rg}M^{\mathsf T} = \operatorname{rg}M = 10 - 3$, et $M^{\mathsf T}$ a $12$ colonnes.`,
      r`$\operatorname{Ker}M$ est formé des colonnes constantes sur chaque composante : sa dimension est $3$ et $\operatorname{rg}M = 7$. Comme $M^{\mathsf T}$ a $12$ colonnes, $\dim\operatorname{Ker}M^{\mathsf T} = 12 - 7 =$ **5**.`),
    X(11, 2, 'Une série dérivée deux fois', ANA,
      r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{n^2}{3^n}$. Donnez une fraction irréductible.`, '3/2',
      r`Partez de $\sum x^n$ et faites apparaître $n^2x^n$.`,
      r`Pour $|x| < 1$, $\sum nx^n = \frac{x}{(1-x)^2}$. On dérive encore et l'on multiplie par $x$.`,
      r`On obtient $\sum_{n \geq 1}n^2x^n = \frac{x(1+x)}{(1-x)^3}$ pour $|x| < 1$. En $x = \frac13$ : $\frac{\frac13 \times \frac43}{\frac{8}{27}} = \frac49 \times \frac{27}{8} =$ **3/2**.`),
    X(12, 2, 'Combien d\'intervalles ?', ANA,
      r`On approche $\int_0^1f$ par la méthode des points milieux à $n$ intervalles. On sait que $|f''| \leq 6$ et que l'erreur est majorée par $\frac{(b-a)^3}{24n^2}\max|f''|$. Quel est le plus petit $n$ pour lequel cette majoration garantit une erreur d'au plus $10^{-4}$ ?`, '50',
      r`Remplacez $a$, $b$ et $\max|f''|$ par leurs valeurs.`,
      r`Il faut $\frac{6}{24n^2} \leq 10^{-4}$.`,
      r`La condition est $\frac{1}{4n^2} \leq 10^{-4}$, soit $n^2 \geq 2500$ : le plus petit entier est **50**.`),
    X(13, 2, 'Deux relais peu fiables', PRO,
      r`Un bit traverse deux relais. Chacun l'inverse avec la probabilité $\frac14$, indépendamment de l'autre. Quelle est la probabilité que le bit reçu soit celui qui a été émis ? Donnez une fraction irréductible.`, '5/8',
      r`Dans quels cas deux inversions possibles laissent-elles le bit correct ?`,
      r`Le nombre d'inversions doit être pair : $0$ ou $2$.`,
      r`$\big(\frac34\big)^2 + \big(\frac14\big)^2 = \frac{9 + 1}{16} =$ **5/8**. La formule générale redonne $\frac12 + \frac12\big(1 - 2 \times \frac14\big)^2 = \frac58$.`),
    Q(14, 2, 'Prouver qu\'un minimum existe', HYP,
      r`Soit $f(x, y) = x^4 + y^4 - 4xy$. Quel argument démontre que $f$ a un minimum **global** sur $\mathbb{R}^2$ ?`,
      [r`$f$ est continue et tend vers $+\infty$ quand $\|(x, y)\| \to +\infty$`, r`Le gradient de $f$ s'annule en $(1, 1)$`, r`$f$ est convexe sur $\mathbb{R}^2$`, r`La hessienne de $f$ en $(1, 1)$ est définie positive`], 0,
      r`Un point critique, même minimum local, ne suffit pas.`,
      r`Quelle propriété permet de se ramener à un disque fermé ?`,
      r`$4|xy| \leq 2x^2 + 2y^2$, donc $f(x, y) \geq x^4 - 2x^2 + y^4 - 2y^2 \to +\infty$ : hors d'un grand disque fermé, $f > f(0, 0)$, et sur ce disque, compact, $f$ atteint son minimum. Le gradient et la hessienne en $(1, 1)$ ne donnent qu'une information locale. $f$ n'est pas convexe : en $(0, 0)$, sa hessienne a pour déterminant $-16$.`),

    // ----- Palier 3 -----
    X(15, 3, 'Compter les carrés d\'un groupe', ALG,
      r`Combien d'éléments de $\mathfrak{S}_4$ sont le carré d'un élément de $\mathfrak{S}_4$ ?`, '12',
      r`Quels types de cycles obtient-on en élevant au carré ?`,
      r`Le carré d'un cycle de longueur $3$ est un cycle de longueur $3$ ; le carré d'un cycle de longueur $4$ est un produit de deux transpositions disjointes.`,
      r`L'identité est un carré. Les $8$ cycles de longueur $3$ en sont aussi : $c = (c^2)^2$. Chaque produit $(a\ c)(b\ d)$ est le carré de $(a\ b\ c\ d)$ : il y en a $3$. Les transpositions et les cycles de longueur $4$ sont impairs, donc ne sont pas des carrés. Total : $1 + 8 + 3 =$ **12**, tout le groupe $\mathfrak{A}_4$.`),
    X(16, 3, 'PGCD et racines communes', ALG,
      r`Quel est le degré du PGCD de $X^{12} - 1$ et de $X^{18} + 1$ dans $\mathbb{Q}[X]$ ?`, '6',
      r`Ces polynômes ont des racines simples dans $\mathbb{C}$ : il suffit de compter les racines communes.`,
      r`Si $z^{12} = 1$ et $z^{18} = -1$, que vaut $z^6$ ?`,
      r`Les deux polynômes sont à racines simples : le degré du PGCD est le nombre de racines complexes communes. Si $z^{12} = 1$ et $z^{18} = -1$, alors $z^6 = \frac{z^{18}}{z^{12}} = -1$. Réciproquement, $z^6 = -1$ donne $z^{12} = 1$ et $z^{18} = -1$. Le PGCD est $X^6 + 1$, de degré **6**.`),
    X(17, 3, 'Deux projecteurs et un déterminant', ALG,
      r`$p$ et $q$ sont deux projecteurs de $\mathbb{R}^8$, de rangs $3$ et $2$, tels que $p \circ q = q \circ p = 0$. Calculez $\det(\mathrm{id} + p + q)$.`, '32',
      r`Montrez que $p + q$ est un projecteur.`,
      r`Le rang d'un projecteur est sa trace, et la trace est linéaire.`,
      r`$(p + q)^2 = p + q$ : c'est un projecteur, de rang $\operatorname{tr}p + \operatorname{tr}q = 5$. Dans une base adaptée, $\mathrm{id} + p + q$ est diagonale, avec cinq fois $2$ et trois fois $1$. Le déterminant vaut $2^5 =$ **32**.`),
    X(18, 3, 'Date d\'une explosion', ANA,
      r`La solution maximale de $y' = 4 + y^2$, $y(0) = 0$, est définie sur $]-T ; T[$. Donnez la valeur exacte de $T$.`, 'π/4',
      r`L'équation est à variables séparables.`,
      r`Une primitive de $\frac{y'}{4 + y^2}$ est $\frac12\arctan\frac y2$.`,
      r`$\frac12\arctan\frac{y(x)}{2} = x$, donc $y(x) = 2\tan(2x)$, définie autour de $0$ tant que $|2x| < \frac\pi2$. Donc $T =$ **π/4**.`),
    X(19, 3, 'Quatre joueurs, quatre tiroirs', PRO,
      r`Quatre joueurs cherchent chacun leur numéro dans quatre tiroirs où les numéros $1$ à $4$ ont été rangés au hasard. Chacun ouvre au plus deux tiroirs et suit la stratégie des cycles : son propre tiroir, puis celui dont il a lu le numéro. Quelle est la probabilité que **tous** réussissent ? Donnez une fraction irréductible.`, '5/12',
      r`L'équipe gagne si la permutation n'a aucun cycle de longueur $3$ ou $4$.`,
      r`Pour $k > 2$, une permutation de $4$ éléments a un cycle de longueur $k$ avec la probabilité $\frac1k$.`,
      r`Les événements « il y a un cycle de longueur $3$ » et « il y a un cycle de longueur $4$ » sont incompatibles, de probabilités $\frac13$ et $\frac14$. La probabilité de gagner est $1 - \frac13 - \frac14 =$ **5/12**. Contrôle : l'identité, $6$ transpositions et $3$ doubles transpositions, soit $10$ permutations sur $24$.`),
    X(20, 3, 'Un maximum sur la sphère', ALG,
      r`Quel est le maximum de $xy + yz$ quand $x^2 + y^2 + z^2 = 1$ ? Donnez la valeur exacte.`, '√2/2',
      r`Écrivez $xy + yz$ sous la forme $X^{\mathsf T}AX$ avec $A$ symétrique.`,
      r`Le maximum est la plus grande valeur propre de $A = \frac12\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$.`,
      r`Le polynôme caractéristique de $2A$ est $X^3 - 2X$ : ses racines sont $0$ et $\pm\sqrt2$. La plus grande valeur propre de $A$ est **√2/2**, atteinte en $\frac12(1, \sqrt2, 1)$. Contrôle : $\frac12 \times \frac{\sqrt2}{2} + \frac{\sqrt2}{2} \times \frac12 = \frac{\sqrt2}{2}$. C'est aussi $\cos\frac{\pi}{n+1}$ pour $n = 3$.`, { acceptedAnswers: ['1/√2', '√(1/2)', 'cos(π/4)'] }),
    Q(21, 3, 'Symétrique, mais complexe', HYP,
      r`Quelle matrice symétrique complexe n'est **pas** diagonalisable ?`,
      [r`$\begin{pmatrix} 2 & i \\ i & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & i \\ i & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & i \\ i & 1 \end{pmatrix}$`], 0,
      r`Une matrice $2 \times 2$ qui a deux valeurs propres distinctes est diagonalisable.`,
      r`Calculez le discriminant $(\operatorname{tr}A)^2 - 4\det A$.`,
      r`Pour $\begin{pmatrix} 2 & i \\ i & 0 \end{pmatrix}$, la trace est $2$ et le déterminant $0 - i^2 = 1$ : $1$ est valeur propre double. Si la matrice était diagonalisable, elle serait égale à $I_2$, ce qui est faux. Les autres ont deux valeurs propres distinctes : $2 \pm i$, $\pm i$ et $1 \pm i$.`),
    X(22, 3, 'Retrouver un pentagone', GEO,
      r`Un pentagone $A_1A_2A_3A_4A_5$ a pour milieux de ses côtés $[A_1A_2]$, $[A_2A_3]$, $[A_3A_4]$, $[A_4A_5]$, $[A_5A_1]$ les points $M_1(1 ; 2)$, $M_2(3 ; 1)$, $M_3(5 ; 4)$, $M_4(2 ; 5)$ et $M_5(0 ; 3)$. Donnez les coordonnées de $A_1$.`, '(1 ; 3)',
      r`$A_1$ est le point fixe d'une composée de cinq symétries centrales.`,
      r`$A_1 = M_1 - M_2 + M_3 - M_4 + M_5$, en coordonnées.`,
      r`Abscisse : $1 - 3 + 5 - 2 + 0 = 1$. Ordonnée : $2 - 1 + 4 - 5 + 3 = 3$. Donc $A_1 =$ **(1 ; 3)**. Contrôle : on trouve ensuite $A_2(1 ; 1)$, $A_3(5 ; 1)$, $A_4(5 ; 7)$, $A_5(-1 ; 3)$, et le milieu de $[A_5A_1]$ est bien $(0 ; 3)$.`, { placeholder: 'Couple, par exemple (2 ; -5)' }),

    // ----- Palier 4 -----
    X(23, 4, 'Le petit triangle, au quart', GEO,
      r`Dans un triangle $ABC$, on place $D$, $E$, $F$ tels que $\overrightarrow{BD} = \frac14\overrightarrow{BC}$, $\overrightarrow{CE} = \frac14\overrightarrow{CA}$ et $\overrightarrow{AF} = \frac14\overrightarrow{AB}$. Les droites $(AD)$, $(BE)$ et $(CF)$ délimitent un triangle. Quel est le rapport de son aire à celle de $ABC$ ? Donnez une fraction irréductible.`, '4/13',
      r`Donnez une condition sur les masses pour chaque droite. $D$ est le barycentre de $(B, 3)$ et $(C, 1)$.`,
      r`Sur $(AD)$ : $\beta = 3\gamma$. Sur $(BE)$ : $\gamma = 3\alpha$. Sur $(CF)$ : $\alpha = 3\beta$. Le rapport des aires est le déterminant des coordonnées barycentriques normalisées.`,
      r`Les sommets ont pour masses $(1, 9, 3)$, $(3, 1, 9)$ et $(9, 3, 1)$, de somme $13$. Le déterminant $\begin{vmatrix} 1 & 9 & 3 \\ 3 & 1 & 9 \\ 9 & 3 & 1 \end{vmatrix}$ vaut $1 \times (1 - 27) - 9 \times (3 - 81) + 3 \times (9 - 9) = 676$. Le rapport est $\frac{676}{13^3} = \frac{4 \times 169}{13 \times 169} =$ **4/13**.`),
    X(24, 4, 'Sommes de zêta aux entiers pairs', ANA,
      r`Pour $s \geq 2$, on pose $\zeta(s) = \sum_{k \geq 1}\frac{1}{k^s}$. Calculez $\displaystyle\sum_{p=1}^{+\infty}(\zeta(2p) - 1)$. Donnez une fraction irréductible.`, '3/4',
      r`Écrivez $\zeta(2p) - 1$ comme une somme sur $k \geq 2$ et intervertissez.`,
      r`Tous les termes sont positifs. À $k$ fixé, $\sum_{p \geq 1}\frac{1}{k^{2p}} = \frac{1}{k^2 - 1}$.`,
      r`Par positivité, la somme vaut $\sum_{k \geq 2}\frac{1}{k^2-1} = \frac12\sum_{k \geq 2}\Big(\frac{1}{k-1} - \frac{1}{k+1}\Big) = \frac12\Big(1 + \frac12\Big) =$ **3/4**.`),
    X(25, 4, 'L\'attente de pile, face, pile', PRO,
      r`On lance une pièce équilibrée jusqu'à voir la séquence « pile, face, pile » dans trois lancers consécutifs. Quelle est l'espérance du nombre de lancers ? On admettra que toutes les espérances utiles sont finies.`, '10',
      r`Distinguez trois situations : rien d'utile, on vient d'obtenir P, on vient d'obtenir PF.`,
      r`Soit $e_0$, $e_1$, $e_2$ les espérances du nombre de lancers restants dans ces trois situations. Écrivez trois équations.`,
      r`Un lancer P fait avancer de la première situation à la deuxième : $e_0 = 1 + \frac12e_1 + \frac12e_0$. Après P, un nouveau P laisse au même point : $e_1 = 1 + \frac12e_1 + \frac12e_2$. Après PF, un P termine et un F ramène au départ : $e_2 = 1 + \frac12e_0$. Donc $e_0 = 2 + e_1$ et $e_1 = 2 + e_2 = 3 + \frac12e_0$. Ainsi $e_0 = 5 + \frac12e_0$, soit $e_0 =$ **10**.`),
    X(26, 4, 'Trois valeurs de jetons', ALG,
      r`Un distributeur contient des jetons de valeurs $6$, $14$ et $21$. Quel est le plus grand montant entier qu'il ne peut pas rendre ?`, '43',
      r`Traitez séparément les montants pairs et les montants impairs, selon le nombre de jetons de $21$.`,
      r`Avec un nombre pair de jetons de $21$, on peut remplacer deux jetons de $21$ par trois de $14$. Il reste à étudier $6x + 14y = 2(3x + 7y)$.`,
      r`Deux jetons de $21$ valent trois jetons de $14$ : on peut supposer que l'on utilise $0$ ou $1$ jeton de $21$. Un montant pair $2m$ est réalisable si et seulement si $m = 3x + 7y$ : le plus grand $m$ impossible est $21 - 3 - 7 = 11$, soit le montant $22$. Un montant impair demande exactement un jeton de $21$ : $21 + 2m$ est impossible en même temps que $2m$, donc pour la dernière fois quand $m = 11$. Le plus grand montant impossible est $21 + 22 =$ **43**.`),
    X(27, 4, 'Distance d\'un cube à un plan', ANA,
      r`Calculez $\displaystyle\min_{(a, b) \in \mathbb{R}^2}\int_0^1(t^3 - at - b)^2\,\mathrm{d}t$. Donnez une fraction irréductible.`, '9/700',
      r`Au minimum, $t^3 - at - b$ est orthogonal à $1$ et à $t$ pour $\langle f, g\rangle = \int_0^1fg$.`,
      r`On obtient $\frac a2 + b = \frac14$ et $\frac a3 + \frac b2 = \frac15$.`,
      r`Le système donne $a = \frac{9}{10}$ et $b = -\frac15$. Le reste $\rho$ est orthogonal à $1$ et à $t$, donc le minimum est $\langle\rho, t^3\rangle = \frac17 - \frac a5 - \frac b4 = \frac17 - \frac{9}{50} + \frac{1}{20} = \frac{100 - 126 + 35}{700} =$ **9/700**.`),
    X(28, 4, 'Quatre cotangentes', ANA,
      r`Calculez $\displaystyle\cot^2\frac\pi9 + \cot^2\frac{2\pi}{9} + \cot^2\frac{3\pi}{9} + \cot^2\frac{4\pi}{9}$. Donnez une fraction irréductible.`, '28/3',
      r`Ces quatre nombres sont les racines d'un polynôme que donne le développement de $\sin 9\theta$.`,
      r`$\frac{\sin 9\theta}{\sin^9\theta} = \binom91c^4 - \binom93c^3 + \dots$, où $c = \cot^2\theta$.`,
      r`Pour $\theta = \frac{k\pi}{9}$, $\sin 9\theta = 0$ : les quatre nombres, distincts, sont les racines de $\binom91X^4 - \binom93X^3 + \binom95X^2 - \binom97X + \binom99$. Leur somme est $\frac{\binom93}{\binom91} = \frac{84}{9} =$ **28/3**.`),
    Q(29, 4, 'Un problème aux deux bouts', HYP,
      r`Pour quelle valeur de la constante $q$ le problème $y'' = qy$, $y(0) = y(\pi) = 0$, a-t-il une solution **non nulle** ?`,
      [r`$q = -4$`, r`$q = 0$`, r`$q = 4$`, r`$q = -\dfrac14$`], 0,
      r`Si $q \geq 0$, une solution non nulle peut-elle s'annuler deux fois ?`,
      r`Pour $q = -\omega^2$ avec $\omega > 0$, la condition en $0$ laisse $y = A\sin(\omega x)$.`,
      r`Pour $q \geq 0$, $(yy')' = y'^2 + qy^2 \geq 0$ : une solution non nulle s'annule au plus une fois, ce qui exclut $0$ et $4$. Pour $q = -\omega^2$, $y = A\sin(\omega x)$ et il faut $\sin(\omega\pi) = 0$, donc $\omega$ entier. $q = -4$ donne $\omega = 2$ : $y = \sin 2x$ convient. $q = -\frac14$ donne $\omega = \frac12$, et $\sin\frac\pi2 = 1 \neq 0$.`)
  ];

  const DS = [
    {
      id: 'agreg-28-ds-01', title: 'Matrices circulantes et polygones des milieux', difficulty: 3, points: 8,
      statement: r`Soit $n \geq 3$ et $\omega = e^{2i\pi/n}$. Les coordonnées d'un vecteur de $\mathbb{C}^n$ sont numérotées de $0$ à $n - 1$. Soit $J \in \mathcal{M}_n(\mathbb{C})$ la matrice telle que $J(x_0, x_1, \dots, x_{n-1})^{\mathsf T} = (x_1, x_2, \dots, x_{n-1}, x_0)^{\mathsf T}$. Pour $a = (a_0, \dots, a_{n-1}) \in \mathbb{C}^n$, on pose $C(a) = \sum_{k=0}^{n-1}a_kJ^k$ et $P_a = \sum_{k=0}^{n-1}a_kX^k$. On munit $\mathbb{C}^n$ du produit scalaire hermitien usuel.

**Partie A. Déterminants circulants**

1. Pour $0 \leq j \leq n - 1$, soit $V_j = (1, \omega^j, \omega^{2j}, \dots, \omega^{(n-1)j})^{\mathsf T}$. Montrer que $JV_j = \omega^jV_j$ et que $(V_0, \dots, V_{n-1})$ est une base orthogonale de $\mathbb{C}^n$, formée de vecteurs de norme $\sqrt n$.
2. En déduire que $\det C(a) = \prod_{j=0}^{n-1}P_a(\omega^j)$.
3. Calculer $\det C(a)$ pour $a = (1, 2, 3, \dots, n)$.

**Partie B. Retrouver un polygone à partir des milieux de ses côtés**

On représente un polygone par la colonne $Z = (z_0, \dots, z_{n-1})^{\mathsf T}$ des affixes de ses sommets. Le polygone des milieux est représenté par $MZ$, où $M = \frac12(I_n + J)$. Soit $W = (w_0, \dots, w_{n-1})^{\mathsf T} \in \mathbb{C}^n$ ; on étudie l'équation $MZ = W$, d'inconnue $Z$.

4. Montrer que $\det(I_n + J) = 1 - (-1)^n$.
5. On suppose $n$ impair. Montrer que $(I_n + J)^{-1} = \frac12\sum_{k=0}^{n-1}(-1)^kJ^k$. Que peut-on dire de l'équation $MZ = W$ ?
6. On suppose $n$ pair. Montrer que l'équation $MZ = W$ a des solutions si et seulement si $\sum_{k=0}^{n-1}(-1)^kw_k = 0$, et décrire alors l'ensemble des solutions.

**Partie C. Répéter la construction**

On note $g = \frac1n\sum z_k$ et $\zeta_0, \dots, \zeta_{n-1}$ les coordonnées de $Z$ dans la base $(V_j)$.

7. Montrer que $\|M^mZ - gV_0\| \leq \cos^m\big(\frac\pi n\big)\,\|Z - gV_0\|$ pour tout $m \in \mathbb{N}$. Interpréter.
8. On suppose $|\zeta_1| \neq |\zeta_{n-1}|$. Montrer que $\dfrac{M^mZ - gV_0}{\cos^m(\pi/n)} = U_m + \varepsilon_m$, où $\varepsilon_m \to 0$ et où les coordonnées de $U_m$ sont les images des sommets d'un polygone régulier par une application $\mathbb{R}$-linéaire bijective de $\mathbb{C}$, indépendante de $m$. Que voit-on si l'on agrandit la figure à chaque étape ?`,
      solution: r`**1.** La coordonnée $k$ de $JV_j$ est $\omega^{(k+1)j} = \omega^j\omega^{kj}$ pour $k \leq n - 2$. Pour $k = n - 1$, c'est $1 = \omega^{nj} = \omega^j\omega^{(n-1)j}$. Donc $JV_j = \omega^jV_j$.
Pour $j \neq l$, $\langle V_j, V_l\rangle = \sum_{k=0}^{n-1}\overline{\omega^{kj}}\,\omega^{kl} = \sum_{k=0}^{n-1}(\omega^{l-j})^k = \frac{1 - \omega^{n(l-j)}}{1 - \omega^{l-j}} = 0$, car $\omega^{l-j} \neq 1$. De plus $\|V_j\|^2 = n$. Ces $n$ vecteurs non nuls et orthogonaux sont libres : ils forment une base.

**2.** $J^kV_j = \omega^{jk}V_j$, donc $C(a)V_j = P_a(\omega^j)V_j$. Dans la base $(V_j)$, $C(a)$ est diagonale, de coefficients $P_a(\omega^j)$ : son déterminant est leur produit.

**3.** Ici $P_a(x) = \sum_{k=0}^{n-1}(k+1)x^k$ et $P_a(1) = \frac{n(n+1)}{2}$. Pour $x = \omega^j$ avec $1 \leq j \leq n - 1$,
$$\begin{aligned}(1 - x)P_a(x) &= \sum_{k=0}^{n-1}x^k - nx^n \\[6pt] &= 0 - n, \\[6pt] P_a(\omega^j) &= \frac{-n}{1 - \omega^j}.\end{aligned}$$
En évaluant en $1$ l'égalité $\prod_{j=1}^{n-1}(X - \omega^j) = 1 + X + \dots + X^{n-1}$, on trouve $\prod_{j=1}^{n-1}(1 - \omega^j) = n$. Donc
$$\begin{aligned}\det C(a) &= \frac{n(n+1)}{2}\cdot\frac{(-n)^{n-1}}{n} \\[6pt] &= (-1)^{n-1}\frac{(n+1)\,n^{n-1}}{2}.\end{aligned}$$
Contrôle pour $n = 3$ : $\frac{4 \times 9}{2} = 18$, et le calcul direct de $\begin{vmatrix} 1 & 2 & 3 \\ 3 & 1 & 2 \\ 2 & 3 & 1 \end{vmatrix}$ donne $-5 + 2 + 21 = 18$.

**4.** $I_n + J = C(1, 1, 0, \dots, 0)$, donc $\det(I_n + J) = \prod_{j=0}^{n-1}(1 + \omega^j)$. En évaluant $X^n - 1 = \prod(X - \omega^j)$ en $-1$ : $(-1)^n - 1 = \prod(-1 - \omega^j) = (-1)^n\prod(1 + \omega^j)$. On multiplie par $(-1)^n$ : $\prod(1 + \omega^j) = 1 - (-1)^n$.

**5.** $J^n = I_n$. La somme est télescopique :
$$\begin{aligned}(I_n + J)\sum_{k=0}^{n-1}(-J)^k &= I_n - (-J)^n \\[6pt] &= I_n + J^n = 2I_n,\end{aligned}$$
car $n$ est impair. D'où l'inverse annoncé. L'équation $MZ = W$ a donc une unique solution, $Z = 2(I_n + J)^{-1}W = \sum_{k=0}^{n-1}(-1)^kJ^kW$. En particulier $z_0 = w_0 - w_1 + w_2 - \dots + w_{n-1}$ : il existe un unique polygone dont les milieux sont donnés.

**6.** Les valeurs propres de $M$ sont les $\frac{1 + \omega^j}{2}$. Pour $n$ pair, une seule est nulle, celle de $j = \frac n2$. Comme $M$ est diagonalisable, $\operatorname{Ker}M$ est la droite engendrée par $V_{n/2} = (1, -1, 1, \dots, -1)^{\mathsf T}$, et $\operatorname{rg}M = n - 1$.
Soit $\varphi(W) = \sum(-1)^kw_k$. Comme $n$ est pair, $\varphi(JZ) = \sum(-1)^kz_{k+1} = -\varphi(Z)$, les indices étant pris modulo $n$. Donc $\varphi(MZ) = 0$ : $\operatorname{Im}M \subset \operatorname{Ker}\varphi$. Ces deux espaces ont la dimension $n - 1$ : ils sont égaux.
Si $\varphi(W) = 0$, soit $Z'$ une solution particulière : l'ensemble des solutions est formé des $Z' + \lambda V_{n/2}$, $\lambda \in \mathbb{C}$. On peut placer **librement** un sommet, et tous les autres sont alors déterminés.

**7.** $MV_j = \mu_jV_j$ avec $\mu_j = \frac{1 + \omega^j}{2} = \cos\frac{\pi j}{n}\,e^{i\pi j/n}$. En prenant le produit scalaire de $Z = \sum\zeta_jV_j$ avec $V_0$, on trouve $\sum z_k = n\zeta_0$, donc $\zeta_0 = g$. Comme $\mu_0 = 1$, $M^mZ - gV_0 = \sum_{j=1}^{n-1}\mu_j^m\zeta_jV_j$. Le théorème de Pythagore donne
$$\begin{aligned}&\|M^mZ - gV_0\|^2 \\[4pt] &\quad = n\sum_{j=1}^{n-1}\Big|\cos\frac{\pi j}{n}\Big|^{2m}|\zeta_j|^2 \\[6pt] &\quad \leq \cos^{2m}\Big(\frac\pi n\Big)\,\|Z - gV_0\|^2,\end{aligned}$$
car $\big|\cos\frac{\pi j}{n}\big| \leq \cos\frac\pi n$ pour $1 \leq j \leq n - 1$. Tous les sommets tendent vers l'isobarycentre, à une vitesse géométrique de raison $\cos\frac\pi n$.

**8.** $\mu_1 = \cos\frac\pi n\,e^{i\pi/n}$ et $\mu_{n-1} = \cos\frac\pi n\,e^{-i\pi/n}$, car $\omega^{n-1} = \overline\omega$. Si $n \geq 4$ et $2 \leq j \leq n - 2$, $\big|\cos\frac{\pi j}{n}\big| \leq \cos\frac{2\pi}{n} < \cos\frac\pi n$ : après division par $\cos^m\frac\pi n$, ces termes tendent vers $0$ et forment $\varepsilon_m$. Si $n = 3$, il n'y en a pas. Il reste
$$U_m = \zeta_1e^{i\pi m/n}V_1 + \zeta_{n-1}e^{-i\pi m/n}V_{n-1}.$$
Sa coordonnée $k$ est $L(e^{i\pi m/n}\omega^k)$, où $L(w) = \zeta_1w + \zeta_{n-1}\overline w$. Les points $e^{i\pi m/n}\omega^k$ sont les sommets d'un polygone régulier. L'application $L$ est $\mathbb{R}$-linéaire, de déterminant $|\zeta_1|^2 - |\zeta_{n-1}|^2 \neq 0$ : elle est bijective.
**Interprétation.** Après agrandissement, le polygone ressemble de plus en plus à l'image d'un polygone régulier par une application affine. Ses sommets se rapprochent d'une ellipse fixe, image du cercle unité par $L$.`
    },
    {
      id: 'agreg-28-ds-02', title: 'Approcher π par des intégrales de fractions rationnelles', difficulty: 3, points: 8,
      statement: r`Pour $n \geq 1$, on pose
$$\begin{aligned}I_n &= \int_0^1\frac{x^{4n}(1-x)^{4n}}{1+x^2}\,\mathrm{d}x, \\[6pt] J_n &= \int_0^1x^{4n}(1-x)^{4n}\,\mathrm{d}x.\end{aligned}$$

1. Montrer que $0 < I_n \leq \dfrac{\pi}{4} \cdot \dfrac{1}{256^n}$.
2. a) Montrer qu'il existe un unique polynôme $Q_n$ et un unique réel $c_n$ tels que $X^{4n}(1-X)^{4n} = (1+X^2)Q_n + c_n$. Montrer que $c_n = (-4)^n$ et que $Q_n$ est à coefficients entiers.
b) Déterminer $Q_1$.
3. On pose $q_n = \int_0^1Q_n(x)\,\mathrm{d}x$ et $r_n = (-1)^{n+1}4^{1-n}q_n$. Montrer que $r_n$ est rationnel et que
$$r_n - \pi = (-1)^{n+1}4^{1-n}I_n.$$
En déduire que $|r_n - \pi| \leq \dfrac{\pi}{1024^n}$.
4. Calculer $r_1$. Montrer que $r_2 < \pi < r_1$.
5. a) Montrer que $J_n = \dfrac{((4n)!)^2}{(8n+1)!}$ et que $\frac12J_n \leq I_n \leq J_n$.
b) Donner un équivalent de $J_n$. La majoration de la question 1 est-elle bonne ?
6. Écrire un programme qui calcule $r_n$ sous forme de fraction exacte. L'utiliser pour $n = 2$.
7. On cherche à en déduire que $\pi$ est irrationnel. Supposons $\pi = \frac ab$ avec $a, b \in \mathbb{N}^*$, et soit $d_n$ le PPCM des entiers de $1$ à $8n - 1$.
a) Montrer que $b\,d_nI_n$ est un entier strictement positif. Que suffirait-il de prouver pour conclure ?
b) On admet que $\ln(\operatorname{ppcm}(1, 2, \dots, N)) \sim N$ quand $N \to +\infty$. La méthode aboutit-elle ?`,
      solution: r`**1.** L'intégrande est continu, positif et non nul : $I_n > 0$. Sur $[0 ; 1]$, $0 \leq x(1-x) \leq \frac14$, donc $x^{4n}(1-x)^{4n} \leq 4^{-4n} = 256^{-n}$, et $I_n \leq 256^{-n}\int_0^1\frac{\mathrm{d}x}{1+x^2} = \frac\pi4 \cdot 256^{-n}$.

**2. a)** La division euclidienne par $1 + X^2$ donne un unique couple $(Q_n, R_n)$ avec $\deg R_n \leq 1$ et $R_n$ réel. On évalue en $i$ :
$$\begin{aligned}R_n(i) &= i^{4n}(1-i)^{4n} = \big((1-i)^4\big)^n \\[6pt] &= \big((-2i)^2\big)^n = (-4)^n.\end{aligned}$$
Soit $R_n = uX + v$ avec $u, v$ réels : $ui + v = (-4)^n$ impose $u = 0$ et $v = (-4)^n$. Le reste est donc une constante, $c_n = (-4)^n$, et le couple $(Q_n, c_n)$ est unique par unicité de la division. Enfin, le diviseur est unitaire et à coefficients entiers, comme le dividende : la division se fait sans sortir de $\mathbb{Z}$, et $Q_n \in \mathbb{Z}[X]$. Son degré est $8n - 2$.

**b)** $X^4(1-X)^4 = X^8 - 4X^7 + 6X^6 - 4X^5 + X^4$. La division donne $Q_1 = X^6 - 4X^5 + 5X^4 - 4X^2 + 4$, de reste $-4$.

**3.** $Q_n$ est à coefficients entiers, donc $q_n$ est rationnel, et $r_n$ aussi. En divisant l'égalité de la question 2 par $1 + x^2$ et en intégrant, $I_n = q_n + (-4)^n\frac\pi4$. On multiplie par $(-1)^{n+1}4^{1-n}$ :
$$\begin{aligned}&(-1)^{n+1}4^{1-n}I_n \\[4pt] &\quad = r_n + (-1)^{2n+1}4^{1-n}\,4^n\,\frac\pi4 \\[6pt] &\quad = r_n - \pi.\end{aligned}$$
Avec la question 1, $|r_n - \pi| \leq 4^{1-n} \cdot \frac\pi4 \cdot 256^{-n} = \frac{\pi}{1024^n}$.

**4.** $r_1 = q_1 = \frac17 - \frac46 + 1 - \frac43 + 4 = \frac{22}{7}$. D'après la question 3, $r_n - \pi$ a le signe de $(-1)^{n+1}$ : $r_1 > \pi$ et $r_2 < \pi$.

**5. a)** Pour $p, q \in \mathbb{N}$, soit $B(p, q) = \int_0^1x^p(1-x)^q\,\mathrm{d}x$. Pour $q \geq 1$, une intégration par parties donne $B(p, q) = \frac{q}{p+1}B(p+1, q-1)$. En itérant $q$ fois, $B(p, q) = \frac{q!\,p!}{(p+q)!}B(p+q, 0) = \frac{p!\,q!}{(p+q+1)!}$. Pour $p = q = 4n$, on obtient $J_n$. L'encadrement vient de $\frac12 \leq \frac{1}{1+x^2} \leq 1$ sur $[0 ; 1]$.

**b)** $J_n = \frac{1}{(8n+1)\binom{8n}{4n}}$. La formule de Stirling donne $\binom{2N}{N} \sim \frac{4^N}{\sqrt{\pi N}}$. Avec $N = 4n$, $\binom{8n}{4n} \sim \frac{256^n}{2\sqrt{\pi n}}$, donc
$$J_n \sim \frac{2\sqrt{\pi n}}{8n \cdot 256^n} = \frac{\sqrt\pi}{4\sqrt n} \cdot \frac{1}{256^n}.$$
La majoration de la question 1 a le bon ordre de grandeur géométrique : on ne perd qu'un facteur de l'ordre de $\sqrt n$.

**6.** On divise par $1 + X^2$ en partant du plus haut degré. Le terme $cX^d$ du dividende donne $cX^{d-2}$ au quotient, d'intégrale $\frac{c}{d-1}$, et retire $c$ au coefficient de $X^{d-2}$.
@PYDS2@
On trouve $r_2 = \frac{47171}{15015} \approx 3{,}1415917$ : l'écart avec $\pi$ est inférieur à $10^{-6}$.

**7. a)** Les coefficients de $Q_n$ sont entiers et son degré est $8n - 2$. Donc $q_n$ est une somme de fractions dont les dénominateurs sont compris entre $1$ et $8n - 1$ : $d_nq_n$ est entier. Alors
$$b\,d_nI_n = b\,d_nq_n + (-1)^n4^{n-1}\,a\,d_n$$
est entier, et strictement positif car $I_n > 0$. Il est donc supérieur ou égal à $1$ pour tout $n$. Il suffirait de prouver que $d_nI_n \to 0$ pour obtenir une contradiction.

**b)** $\ln d_n \sim 8n$. D'après la question 5, $\ln I_n \sim -n\ln 256$, et $\ln 256 \approx 5{,}55 < 8$. Donc $\ln(d_nI_n) \sim (8 - \ln 256)n \to +\infty$ : le produit ne tend pas vers $0$. **La méthode échoue.** De très bonnes approximations rationnelles ne suffisent pas : il faut qu'elles soient bonnes **par rapport à leur dénominateur**. L'irrationalité de $\pi$ est vraie, mais elle demande une autre famille d'intégrales.`.replace('@PYDS2@', py(`
from fractions import Fraction
from math import comb

def r(n):
    # coefficients de x^(4n) (1 - x)^(4n), du degré 0 au degré 8n
    c = [0] * (4 * n) + [(-1)**k * comb(4 * n, k) for k in range(4 * n + 1)]
    q = Fraction(0)
    for d in range(8 * n, 1, -1):
        q += Fraction(c[d], d - 1)
        c[d - 2] -= c[d]
    return (-1)**(n + 1) * q / 4**(n - 1)

print(r(1), r(2))        # 22/7 47171/15015`))
    },
    {
      id: 'agreg-28-ds-03', title: 'Cycles d\'une permutation aléatoire', difficulty: 3, points: 8,
      statement: r`Soit $n \geq 2$ et $\sigma_n$ une variable aléatoire de loi uniforme sur $\mathfrak{S}_n$. On note $N_n$ le nombre de cycles de $\sigma_n$, points fixes compris, et $H_n = \sum_{j=1}^n\frac1j$.

1. Soit $L$ la longueur du cycle de $\sigma_n$ qui contient $1$. Montrer que $L$ suit la loi uniforme sur $[\![1 ; n]\!]$.
2. Quelle est la probabilité que $1$ et $2$ soient dans le même cycle ?
3. Pour $1 \leq k \leq n$, soit $C_k$ le nombre de cycles de $\sigma_n$ de longueur $k$. Montrer que $\mathbb{E}(C_k) = \frac1k$. En déduire $\mathbb{E}(N_n)$ et un équivalent.
4. On note $a_{n,k}$ le nombre de permutations de $\mathfrak{S}_n$ qui ont $k$ cycles, avec $a_{n,0} = 0$ et $a_{n,k} = 0$ si $k > n$. Montrer que $a_{n+1,k} = a_{n,k-1} + n\,a_{n,k}$ pour $k \geq 1$. En déduire que
$$\mathbb{E}(t^{N_n}) = \prod_{j=1}^n\frac{t + j - 1}{j} \quad \text{pour tout } t \in \mathbb{R}.$$
5. Montrer que $N_n$ a la même loi que $B_1 + \dots + B_n$, où les $B_j$ sont indépendantes et $B_j$ suit la loi de Bernoulli de paramètre $\frac1j$. En déduire $\operatorname{Var}(N_n)$.
6. Montrer que $\dfrac{N_n}{\ln n}$ converge en probabilité vers $1$.
7. Soit $m \geq 1$. À l'aide de la question 3, montrer que la probabilité que $\sigma_{2m}$ ait un cycle de longueur strictement supérieure à $m$ est $\sum_{k=m+1}^{2m}\frac1k$. Quelle est sa limite ?`,
      solution: r`**1.** Soit $1 \leq k \leq n$. Se donner une permutation telle que $L = k$, c'est choisir dans l'ordre les images successives $\sigma(1), \sigma^2(1), \dots, \sigma^{k-1}(1)$, distinctes et différentes de $1$ : $(n-1)(n-2)\cdots(n-k+1)$ choix. Puis on permute librement les $n - k$ autres éléments : $(n-k)!$ choix. Le produit vaut $(n-1)!$, donc $\mathbb{P}(L = k) = \frac{(n-1)!}{n!} = \frac1n$.

**2.** Sachant $L = k$, les $k - 1$ autres éléments du cycle de $1$ forment une partie à $k - 1$ éléments de $\{2, \dots, n\}$, de loi uniforme d'après le dénombrement précédent. Elle contient $2$ avec la probabilité $\frac{k-1}{n-1}$. Par la formule des probabilités totales,
$$\begin{aligned}&\mathbb{P}(1 \text{ et } 2 \text{ dans le même cycle}) \\[6pt] &= \sum_{k=1}^n\frac1n \cdot \frac{k-1}{n-1} \\[6pt] &= \frac{1}{n(n-1)} \cdot \frac{n(n-1)}{2} = \frac12.\end{aligned}$$

**3.** Soit $L_i$ la longueur du cycle qui contient $i$. Le nombre d'éléments situés dans un cycle de longueur $k$ est à la fois $kC_k$ et $\sum_{i=1}^n\mathbf{1}_{\{L_i = k\}}$. La question 1 s'applique à chaque $i$, qui joue le même rôle que $1$. Donc $k\,\mathbb{E}(C_k) = n \times \frac1n = 1$.
Comme $N_n = C_1 + \dots + C_n$, la linéarité de l'espérance donne $\mathbb{E}(N_n) = H_n \sim \ln n$.

**4.** Dans une permutation de $\mathfrak{S}_{n+1}$ à $k$ cycles, on efface l'élément $n + 1$ de son cycle.
• Si $n + 1$ est un point fixe, il reste une permutation de $\mathfrak{S}_n$ à $k - 1$ cycles, et l'on revient en arrière d'une seule façon.
• Sinon, il reste une permutation de $\mathfrak{S}_n$ à $k$ cycles. Pour revenir en arrière, il faut insérer $n + 1$ juste après l'un des $n$ éléments : $n$ façons.

D'où $a_{n+1,k} = a_{n,k-1} + n\,a_{n,k}$. Soit $A_n(t) = \sum_{k=1}^na_{n,k}t^k$. En multipliant par $t^k$ et en ajoutant, $A_{n+1}(t) = (t + n)A_n(t)$. Comme $A_1(t) = t$, $A_n(t) = t(t+1)\cdots(t+n-1)$. Enfin $\mathbb{E}(t^{N_n}) = \frac{A_n(t)}{n!}$, ce qui est la formule annoncée.

**5.** La fonction génératrice de $B_j$ est $1 - \frac1j + \frac tj = \frac{t + j - 1}{j}$. Par indépendance, celle de $B_1 + \dots + B_n$ est le produit de ces fonctions, donc celle de $N_n$. La fonction génératrice détermine la loi : $N_n$ et $B_1 + \dots + B_n$ ont la même loi. Par indépendance,
$$\operatorname{Var}(N_n) = \sum_{j=1}^n\frac1j\Big(1 - \frac1j\Big) = H_n - \sum_{j=1}^n\frac{1}{j^2}.$$

**6.** Soit $\varepsilon > 0$. L'inégalité de Bienaymé-Tchebychev et $\operatorname{Var}(N_n) \leq H_n$ donnent
$$\mathbb{P}\Big(\Big|\frac{N_n}{H_n} - 1\Big| \geq \varepsilon\Big) \leq \frac{\operatorname{Var}(N_n)}{\varepsilon^2H_n^2} \leq \frac{1}{\varepsilon^2H_n} \longrightarrow 0.$$
Donc $\frac{N_n}{H_n}$ converge en probabilité vers $1$. Comme $\frac{H_n}{\ln n} \to 1$, le produit $\frac{N_n}{\ln n}$ converge aussi en probabilité vers $1$.

**7.** Deux cycles de longueur strictement supérieure à $m$ ne peuvent coexister dans $\sigma_{2m}$, car la somme des longueurs est $2m$. Pour $k > m$, $C_k$ ne prend donc que les valeurs $0$ et $1$ : $\mathbb{P}(C_k = 1) = \mathbb{E}(C_k) = \frac1k$. Ces événements sont deux à deux incompatibles : la probabilité cherchée est $\sum_{k=m+1}^{2m}\frac1k$.
C'est la somme de Riemann $\frac1m\sum_{j=1}^m\frac{1}{1 + j/m}$ de $x \mapsto \frac{1}{1+x}$ sur $[0 ; 1]$ : elle tend vers $\ln 2$.

**Remarque.** On retrouve, sans nouveau dénombrement, le résultat de la planche 302. La loi de $N_n$ est aussi celle du nombre de records d'une suite de $n$ variables indépendantes de même loi continue (AG-20).`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  /** Ce que lit l'élève après un choix faux : { numéro de l'exercice : [un message par choix, du deuxième au dernier] } */
  const POURQUOI = {
    7: [
      r`Cette fonction est bien une solution, mais combien de fois est-elle dérivable en $0$ ?`,
      r`Cette fonction n'est pas dérivable en $0$. De plus, pour $x > 0$, on a $xy' = y$.`,
      r`Pour $x > 0$, cette fonction vaut $x^3$ : comparez $xy'$ et $2y$.`
    ],
    14: [
      r`Un gradient nul signale un point critique : ce peut être un minimum local, un maximum local ou un point col.`,
      r`Calculez la hessienne de $f$ en $(0, 0)$ : est-elle positive ?`,
      r`Cet argument prouve que $(1, 1)$ est un minimum **local**. Que sait-on de $f$ loin de ce point ?`
    ],
    21: [
      r`La trace vaut $4$ et le déterminant $5$. Le discriminant est-il nul ?`,
      r`La trace vaut $0$ et le déterminant $1$. Le discriminant est-il nul ?`,
      r`La trace vaut $2$ et le déterminant $2$. Le discriminant est-il nul ?`
    ],
    29: [
      r`Les solutions de $y'' = 0$ sont affines : l'une d'elles peut-elle s'annuler en $0$ et en $\pi$ sans être nulle ?`,
      r`Avec $y(0) = 0$, on trouve un multiple de $x \mapsto \operatorname{sh}(2x)$ : s'annule-t-il en $\pi$ ?`,
      r`Avec $y(0) = 0$, on trouve un multiple de $x \mapsto \sin\frac{x}{2}$ : que vaut-il en $\pi$ ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['C\'est la réponse attendue.', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();

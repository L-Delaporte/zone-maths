/**
 * Cours veto-01 : logique, raisonnement par récurrence et dénombrement. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-01'] = {
    title: 'VB-01 : Logique, raisonnement par récurrence et dénombrement',
    domain: 'Outils',
    intro: r`Une copie de concours se lit comme un raisonnement : chaque « donc », chaque « pour tout » a un sens précis. Ce chapitre donne la grammaire de ces raisonnements, puis deux outils de calcul utilisés partout : les sommes et le dénombrement.

**La question du chapitre :** comment écrire une preuve que personne ne peut contester, et comment compter sans tout énumérer ?

Ces notions sont surtout des outils pour les autres chapitres. Vise l'aisance, pas l'exploit.`,
    prerequis: [{ pour: 'calculer avec des fractions et des puissances' }, { pour: 'suites et fonctions de Terminale' }],
    objectives: [
      'Écrire la négation d\'une proposition avec des quantificateurs.',
      'Choisir et rédiger un raisonnement : contraposée, absurde, analyse-synthèse, récurrence.',
      r`Calculer avec les symboles $\sum$ et $\prod$, y compris une somme double.`,
      'Dénombrer des listes, des arrangements et des combinaisons.',
      'Utiliser la formule du binôme.',
      'Utiliser la partie entière et la borne supérieure d\'une partie de l\'ensemble des réels.',
      'Reconnaître une application injective, surjective ou bijective.'
    ],
    keyPoints: [
      {
        title: '1. Nier une proposition sans se tromper',
        content: r`Une **proposition** est une phrase mathématique vraie ou fausse. Nier une proposition, c'est dire exactement dans quels cas elle est fausse.

:::propriete Négations
Pour des propositions $P$ et $Q$ :
• la négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ » ;
• la négation de « $P$ ou $Q$ » est « non $P$ et non $Q$ » ;
• la négation de « $P \Rightarrow Q$ » est « $P$ et non $Q$ ».
:::

:::exemple Une règle prise en défaut
« Si le chien est vacciné, alors il est immunisé. » Pour montrer que cette règle est fausse, il faut un chien **vacciné et non immunisé**. Un chien non vacciné ne prouve rien.
:::

Le symbole $\forall$ se lit « pour tout » et $\exists$ se lit « il existe ».

:::propriete Négation avec des quantificateurs
• La négation de « $\forall x \in E,\ P(x)$ » est « $\exists x \in E,\ \text{non } P(x)$ ».
• La négation de « $\exists x \in E,\ P(x)$ » est « $\forall x \in E,\ \text{non } P(x)$ ».
:::

:::attention L'ordre des quantificateurs compte
« $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » est vraie : $y = x + 1$ convient, et il dépend de $x$.

« $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ » est fausse : ce même $y$ devrait dépasser **tous** les réels.
:::

:::question Quelle est la négation de « tous les lapins de l'élevage sont blancs » ?
« Il existe au moins un lapin de l'élevage qui n'est pas blanc. » Ce n'est pas « aucun lapin n'est blanc » : un seul contre-exemple suffit.
:::`
      },
      {
        title: '2. Quatre façons de démontrer',
        content: r`:::definition Contraposée
La contraposée de $P \Rightarrow Q$ est $\text{non } Q \Rightarrow \text{non } P$. Les deux ont toujours la même valeur de vérité : démontrer l'une, c'est démontrer l'autre.
:::

:::exemple
« Si $n^2$ est pair, alors $n$ est pair. » On démontre la contraposée. Si $n$ est impair, $n = 2k + 1$, donc $n^2 = 2(2k^2 + 2k) + 1$ est impair.
:::

**Raisonnement par l'absurde.** Pour montrer $P$, on suppose que $P$ est fausse et on arrive à une contradiction.

**Analyse-synthèse.** On suppose d'abord qu'une solution existe et on cherche ce qu'elle vérifie (analyse). On contrôle ensuite que les candidats trouvés conviennent (synthèse).

:::theoreme Raisonnement par récurrence
Soit $P(n)$ une proposition qui dépend d'un entier $n$, et $n_0$ un entier. Si
1. $P(n_0)$ est vraie (**initialisation**) ;
2. pour tout $n \ge n_0$, $P(n)$ entraîne $P(n+1)$ (**hérédité**) ;

alors $P(n)$ est vraie pour tout $n \ge n_0$.
:::

:::idee
C'est une file de dominos : le premier tombe, et chaque domino fait tomber le suivant. Si l'une des deux conditions manque, on ne peut rien conclure.
:::

:::contre-exemple Une hérédité sans initialisation
Soit $P(n)$ : « $10^n + 1$ est divisible par $9$ ». Si $10^n + 1 = 9k$, alors $10^{n+1} + 1 = 10 \times 9k - 9 = 9(10k - 1)$ : l'hérédité est vraie. Pourtant $10^0 + 1 = 2$, $10^1 + 1 = 11$ : $P(n)$ est toujours fausse.
:::

:::remarque
Quand une suite est définie à partir de ses **deux** termes précédents, on suppose $P(n)$ et $P(n+1)$ pour montrer $P(n+2)$. L'initialisation porte alors sur deux rangs. L'énoncé l'indique.
:::`
      },
      {
        title: '3. Calculer des sommes et des produits',
        content: r`$\sum_{k=1}^{n} u_k$ désigne la somme $u_1 + u_2 + \dots + u_n$, et $\prod_{k=1}^{n} u_k$ le produit $u_1 \times \dots \times u_n$. L'indice $k$ est muet : on peut le renommer.

:::propriete Sommes de référence
$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2} \qquad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$$
$$\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)$$
:::

:::demonstration de la première formule
1. On note $S = 1 + 2 + \dots + n$ et on écrit la même somme à l'envers : $S = n + (n-1) + \dots + 1$.
2. On additionne terme à terme : chaque colonne donne $n + 1$, et il y a $n$ colonnes.
3. Donc $2S = n(n+1)$.
:::

**Deux techniques à connaître :**

• **Changer d'indice.** Avec $j = k - 1$ : $\sum_{k=1}^{n} u_{k-1} = \sum_{j=0}^{n-1} u_j$.
• **Télescoper.** Dans $\sum_{k=0}^{n} (u_{k+1} - u_k)$, tout se simplifie sauf $u_{n+1} - u_0$.

:::exemple Télescopage
Comme $\dfrac{1}{k(k+1)} = \dfrac{1}{k} - \dfrac{1}{k+1}$, on a $\sum_{k=1}^{n} \dfrac{1}{k(k+1)} = 1 - \dfrac{1}{n+1}$. Pour $n = 2$ : $\dfrac{1}{2} + \dfrac{1}{6} = \dfrac{2}{3}$, et $1 - \dfrac{1}{3} = \dfrac{2}{3}$.
:::

:::definition Factorielle
$n! = \prod_{k=1}^{n} k = 1 \times 2 \times \dots \times n$ pour $n \ge 1$, et $0! = 1$.
:::

**Sommes doubles.** On additionne des nombres rangés dans un tableau. On peut le parcourir par lignes ou par colonnes : le total est le même.

<svg class="geo-svg-figure" viewBox="0 0 300 186" width="300" height="186" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Tableau de quatre lignes i et quatre colonnes j. Les dix cases où i est inférieur ou égal à j, au-dessus de la diagonale et sur elle, sont colorées. La colonne j en contient j ; la ligne i en contient 5 moins i." xmlns="http://www.w3.org/2000/svg"><rect x="60" y="34" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="81" y="54" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1,1</text><rect x="106" y="34" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="127" y="54" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1,2</text><rect x="152" y="34" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="173" y="54" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1,3</text><rect x="198" y="34" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="219" y="54" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1,4</text><rect x="60" y="68" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="81" y="88" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2,1</text><rect x="106" y="68" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="127" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">2,2</text><rect x="152" y="68" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="173" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">2,3</text><rect x="198" y="68" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="219" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">2,4</text><rect x="60" y="102" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="81" y="122" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">3,1</text><rect x="106" y="102" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="127" y="122" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">3,2</text><rect x="152" y="102" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="173" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">3,3</text><rect x="198" y="102" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="219" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">3,4</text><rect x="60" y="136" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="81" y="156" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4,1</text><rect x="106" y="136" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="127" y="156" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4,2</text><rect x="152" y="136" width="42" height="30" rx="4" fill="var(--text-muted, #64748b)" fill-opacity="0.07"/><text x="173" y="156" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4,3</text><rect x="198" y="136" width="42" height="30" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22"/><text x="219" y="156" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">4,4</text><text x="152" y="20" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">j = 1, 2, 3, 4</text><text x="28" y="105" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">i</text></svg>

:::propriete Intervertir une somme sur un triangle
$$\sum_{i=1}^{n} \sum_{j=i}^{n} a_{i,j} = \sum_{j=1}^{n} \sum_{i=1}^{j} a_{i,j}$$
:::

À gauche, on fixe la ligne $i$, et $j$ va de $i$ à $n$. À droite, on fixe la colonne $j$, et $i$ va de $1$ à $j$.

:::exemple
$\displaystyle S = \sum_{1 \le i \le j \le n} \frac{i}{j}$. On fixe $j$, car $\dfrac{1}{j}$ sort alors de la somme :
$$S = \sum_{j=1}^{n} \frac{1}{j} \sum_{i=1}^{j} i = \sum_{j=1}^{n} \frac{j+1}{2} = \frac{n(n+3)}{4}.$$
Contrôle pour $n = 2$ : $1 + \dfrac{1}{2} + 1 = \dfrac{5}{2}$ et $\dfrac{2 \times 5}{4} = \dfrac{5}{2}$.
:::`
      },
      {
        title: '4. Compter : listes, arrangements, combinaisons',
        content: r`Le **cardinal** d'un ensemble fini est son nombre d'éléments, noté $\text{card}(E)$.

:::propriete Règles de base
• $\text{card}(A \cup B) = \text{card}(A) + \text{card}(B) - \text{card}(A \cap B)$ ;
• $\text{card}(E \times F) = \text{card}(E) \times \text{card}(F)$ ;
• si $A \subset E$, $\text{card}(\overline{A}) = \text{card}(E) - \text{card}(A)$ ;
• un ensemble à $n$ éléments a $2^n$ parties.
:::

Pour choisir $p$ éléments parmi $n$, on se pose deux questions : l'ordre compte-t-il ? Peut-on répéter un élément ?

| Situation | Ordre | Répétition | Nombre |
|:---|:---:|:---:|:---:|
| **Liste** (tirages successifs avec remise) | oui | oui | $n^p$ |
| **Arrangement** (tirages successifs sans remise) | oui | non | $\dfrac{n!}{(n-p)!}$ |
| **Combinaison** (tirage simultané) | non | non | $\dbinom{n}{p} = \dfrac{n!}{p!\,(n-p)!}$ |

Les deux dernières formules supposent $p \le n$. Pour $p > n$, le nombre cherché est $0$.

:::exemple Les codons
Un codon est une suite de $3$ nucléotides pris parmi A, C, G, U.
• Codons possibles : $4^3 = 64$ listes.
• Codons à trois nucléotides différents : $4 \times 3 \times 2 = 24$ arrangements.
• Codons avec au moins une répétition : $64 - 24 = 40$, par le complémentaire.
:::

:::idee D'où vient la formule des combinaisons ?
Choisir $p$ éléments **dans l'ordre**, c'est choisir une partie à $p$ éléments, puis la ranger de $p!$ façons. Donc $\dfrac{n!}{(n-p)!} = \dbinom{n}{p} \times p!$.
:::

:::question On prélève en même temps 3 souris parmi 10. Combien de prélèvements ? Et si on les prélève l'une après l'autre en notant l'ordre ?
En même temps : $\dbinom{10}{3} = 120$. L'une après l'autre : $10 \times 9 \times 8 = 720$, soit $3! = 6$ fois plus.
:::

:::remarque Fonction indicatrice
Pour $A \subset E$, la fonction $\mathbf{1}_A$ vaut $1$ sur $A$ et $0$ ailleurs. On a $\mathbf{1}_{A \cap B} = \mathbf{1}_A\,\mathbf{1}_B$ et $\text{card}(A) = \sum_{x \in E} \mathbf{1}_A(x)$. Elle servira en probabilités.
:::`
      },
      {
        title: '5. Coefficients binomiaux et formule du binôme',
        content: r`:::propriete Trois égalités utiles
• Symétrie : $\dbinom{n}{p} = \dbinom{n}{n-p}$ pour $0 \le p \le n$.
• Formule de Pascal : $\dbinom{n}{p} = \dbinom{n-1}{p-1} + \dbinom{n-1}{p}$ pour $1 \le p \le n - 1$.
• Pour $1 \le p \le n$ : $p\dbinom{n}{p} = n\dbinom{n-1}{p-1}$.
:::

:::demonstration
1. **Symétrie.** Choisir les $p$ éléments que l'on garde revient à choisir les $n - p$ que l'on laisse.
2. **Pascal.** On fixe un élément $a$. Les parties à $p$ éléments qui contiennent $a$ sont au nombre de $\binom{n-1}{p-1}$ ; celles qui ne le contiennent pas, de $\binom{n-1}{p}$.
3. **Troisième égalité.** $p \times \dfrac{n!}{p!\,(n-p)!} = \dfrac{n!}{(p-1)!\,(n-p)!} = n \times \dfrac{(n-1)!}{(p-1)!\,(n-p)!}$, et $n - p = (n-1) - (p-1)$.
:::

:::theoreme Formule du binôme
Pour tous nombres réels ou complexes $a$ et $b$, et tout $n \in \mathbb{N}$ :
$$(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}.$$
:::

:::demonstration
On développe $(a+b)(a+b)\cdots(a+b)$. Pour chaque terme, on choisit $a$ ou $b$ dans chacun des $n$ facteurs. On obtient $a^k b^{n-k}$ chaque fois que l'on choisit $a$ dans $k$ facteurs exactement, donc $\binom{n}{k}$ fois.
:::

:::exemple
$(1 + x)^4 = 1 + 4x + 6x^2 + 4x^3 + x^4$. Avec $x = 1$, la somme des coefficients vaut $2^4 = 16$. Avec $x = -1$, leur somme alternée vaut $0$.
:::

:::propriete Deux conséquences
$\sum_{k=0}^{n} \binom{n}{k} = 2^n$ et, pour $n \ge 1$, $\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$.
:::

:::question Pourquoi la somme alternée ne vaut-elle pas $0$ pour $n = 0$ ?
La somme se réduit à un seul terme : $\binom{0}{0} = 1$. Avec la formule, on obtient $(1 - 1)^0 = 1$.
:::`
      },
      {
        title: '6. Valeur absolue, partie entière et bornes',
        content: r`:::propriete Valeur absolue
$|x|$ est la distance de $x$ à $0$. Pour tous réels $x$ et $y$, et $r \ge 0$ :
• $|xy| = |x|\,|y|$ et $|x + y| \le |x| + |y|$ ;
• $|x - a| \le r$ équivaut à $a - r \le x \le a + r$.
:::

:::definition Partie entière
Pour tout réel $x$, il existe un unique entier $n$ tel que $n \le x < n + 1$. On le note $\lfloor x \rfloor$.
:::

:::exemple
$\lfloor 2{,}7 \rfloor = 2$, mais $\lfloor -2{,}7 \rfloor = -3$, car $-3 \le -2{,}7 < -2$.
:::

:::definition Majorant, maximum, borne supérieure
Soit $A$ une partie non vide de $\mathbb{R}$.
• $M$ est un **majorant** de $A$ si $a \le M$ pour tout $a \in A$.
• Un majorant qui appartient à $A$ est le **maximum** de $A$.
• Si $A$ est majorée, le plus petit de ses majorants existe (résultat admis). C'est la **borne supérieure**, notée $\sup A$.

Minorant, minimum et borne inférieure $\inf A$ se définissent de même.
:::

:::exemple Une borne qui n'est pas atteinte
$A = \left\{1 - \dfrac{1}{n} : n \in \mathbb{N}^*\right\}$ contient $0$, $\dfrac{1}{2}$, $\dfrac{2}{3}$, etc. Tous ses éléments sont strictement inférieurs à $1$ et s'en approchent autant qu'on veut. Donc $\sup A = 1$, mais $A$ n'a pas de maximum. En revanche, $\inf A = \min A = 0$, obtenu pour $n = 1$.
:::

:::question L'intervalle $[0 ; 3[$ a-t-il un maximum ? Une borne supérieure ?
Il n'a pas de maximum : $3$ n'est pas dedans, et tout élément est dépassé par un autre. Sa borne supérieure est $3$.
:::`
      },
      {
        title: '7. Applications injectives, surjectives, bijectives',
        content: r`Une application $f : E \to F$ associe à chaque élément $x$ de $E$ une seule image $f(x)$ dans $F$. On regarde maintenant les choses depuis l'arrivée : combien d'antécédents a chaque élément de $F$ ?

<svg class="geo-svg-figure" viewBox="0 0 480 192" width="480" height="192" style="width:100%; max-width:480px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois diagrammes. À gauche, une application injective et non surjective : trois éléments ont trois images distinctes, un élément de l'arrivée n'est pas atteint. Au centre, une application surjective et non injective : tous les éléments de l'arrivée sont atteints, deux éléments ont la même image. À droite, une bijection : chaque élément de l'arrivée est atteint exactement une fois." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v01-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><ellipse cx="34" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><ellipse cx="122" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><circle cx="34" cy="45" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="34" cy="78" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="34" cy="111" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="122" cy="33" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="122" cy="63" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="122" cy="93" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="122" cy="123" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="40" y1="45" x2="115" y2="33" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="40" y1="78" x2="115" y2="93" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="40" y1="111" x2="115" y2="63" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><text x="78" y="164" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">Injective</text><text x="78" y="182" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">non surjective</text><ellipse cx="196" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><ellipse cx="284" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><circle cx="196" cy="33" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="196" cy="63" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="196" cy="93" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="196" cy="123" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="284" cy="45" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="284" cy="78" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="284" cy="111" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="202" y1="33" x2="277" y2="45" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="202" y1="63" x2="277" y2="45" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="202" y1="93" x2="277" y2="78" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="202" y1="123" x2="277" y2="111" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><text x="240" y="164" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">Surjective</text><text x="240" y="182" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">non injective</text><ellipse cx="358" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><ellipse cx="446" cy="78" rx="24" ry="62" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><circle cx="358" cy="45" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="358" cy="78" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="358" cy="111" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="446" cy="45" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="446" cy="78" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="446" cy="111" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="364" y1="45" x2="439" y2="78" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="364" y1="78" x2="439" y2="45" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><line x1="364" y1="111" x2="439" y2="111" stroke="var(--text-muted, #64748b)" stroke-width="1.5" marker-end="url(#v01-g)"/><text x="402" y="164" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">Bijective</text><text x="402" y="182" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">les deux</text></svg>

:::definition
• $f$ est **injective** si chaque élément de $F$ a **au plus** un antécédent : pour tous $x, x' \in E$, $f(x) = f(x')$ entraîne $x = x'$.
• $f$ est **surjective** si chaque élément de $F$ a **au moins** un antécédent.
• $f$ est **bijective** si chaque élément de $F$ a **exactement** un antécédent.
:::

:::exemple La réponse dépend des ensembles
$x \mapsto x^2$ de $\mathbb{R}$ dans $\mathbb{R}$ n'est pas injective, car $(-1)^2 = 1^2$. Elle n'est pas surjective, car $-1$ n'a pas d'antécédent.

De $[0 ; +\infty[$ dans $[0 ; +\infty[$, elle est bijective : l'unique antécédent de $y$ est $\sqrt{y}$.
:::

:::definition Application réciproque
Si $f : E \to F$ est bijective, sa **réciproque** $f^{-1} : F \to E$ associe à $y$ son unique antécédent. Donc $f^{-1} \circ f = \text{Id}_E$ et $f \circ f^{-1} = \text{Id}_F$, où $\text{Id}$ est l'application qui ne change rien.
:::

:::propriete Réciproque d'une composée
Si $f : E \to F$ et $g : F \to G$ sont bijectives, $g \circ f$ est bijective et $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
:::

:::idee
Le matin, tu mets tes chaussettes, puis tes chaussures. Le soir, tu fais l'inverse : d'abord les chaussures. L'ordre se retourne.
:::

:::remarque Image d'une partie
L'image directe d'une partie $A \subset E$ est l'ensemble $f(A) = \{f(x) : x \in A\}$. L'application $f$ est surjective si et seulement si $f(E) = F$.
:::`
      },
      {
        title: '8. Programmer une somme et manipuler une liste',
        content: r`Une somme se programme avec un **accumulateur** : une variable mise à $0$, à laquelle on ajoute chaque terme. Une somme double demande deux boucles imbriquées.` + py(`def somme_double(n):
    s = 0
    for j in range(1, n + 1):
        for i in range(1, j + 1):
            s = s + i / j
    return s`) + r`L'instruction qui parcourt les entiers de $1$ à $n$ s'arrête **avant** $n + 1$. Avec $n = 2$, la fonction renvoie $2{,}5$, comme dans la partie 3.

Une **liste** range des valeurs dans l'ordre, numérotées à partir de $0$. Le crible d'Ératosthène s'en sert pour trouver les nombres premiers.` + py(`def crible(n):
    premier = [True] * (n + 1)
    premier[0] = False
    premier[1] = False
    for p in range(2, n + 1):
        if premier[p]:
            for m in range(2 * p, n + 1, p):
                premier[m] = False
    return [p for p in range(n + 1) if premier[p]]`) + r`:::exemple
Pour $n = 20$ (il faut $n \ge 1$), on part d'une liste où tout est « vrai », sauf $0$ et $1$. On barre les multiples de $2$, puis de $3$, puis de $5$, etc. Il reste $2, 3, 5, 7, 11, 13, 17, 19$.
:::

:::question Pourquoi la boucle intérieure commence-t-elle à $2p$ et non à $p$ ?
Le nombre $p$ est premier : il ne faut pas le barrer. On barre seulement ses multiples stricts, $2p$, $3p$, etc.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire la négation d\'une proposition quantifiée',
        example: r`Nier « $\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon$ ».`,
        steps: [
          r`**Échanger les quantificateurs.** Chaque $\forall$ devient $\exists$ et inversement, sans changer leur ordre : $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N$.`,
          r`**Garder les ensembles.** On écrit toujours « $\varepsilon > 0$ » et « $n \ge N$ » : seule la propriété finale se nie.`,
          r`**Nier la propriété finale.** $|u_n - \ell| \le \varepsilon$ devient $|u_n - \ell| > \varepsilon$.`,
          r`**Conclure.** $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ |u_n - \ell| > \varepsilon$ : la suite $(u_n)$ ne converge pas vers $\ell$.`
        ]
      },
      {
        title: 'Méthode : Rédiger un raisonnement par récurrence',
        example: r`Montrer que, pour tout $n \ge 1$, $\displaystyle\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$.`,
        steps: [
          r`**Énoncer.** Pour $n \ge 1$, on note $P(n)$ l'égalité à démontrer.`,
          r`**Initialiser.** Pour $n = 1$ : $1^3 = 1$ et $\left(\frac{1 \times 2}{2}\right)^2 = 1$. $P(1)$ est vraie.`,
          r`**Supposer.** Soit $n \ge 1$ un entier tel que $P(n)$ soit vraie. On isole le dernier terme : $\sum_{k=1}^{n+1} k^3 = \frac{n^2(n+1)^2}{4} + (n+1)^3$.`,
          r`**Démontrer $P(n+1)$.** On factorise par $\frac{(n+1)^2}{4}$ : on obtient $\frac{(n+1)^2(n^2 + 4n + 4)}{4} = \left(\frac{(n+1)(n+2)}{2}\right)^2$. C'est $P(n+1)$.`,
          r`**Conclure.** Par récurrence, $P(n)$ est vraie pour tout $n \ge 1$.`
        ]
      },
      {
        title: 'Méthode : Choisir le bon modèle de dénombrement',
        example: 'Une animalerie contient 10 souris, dont 4 mâles. On en prélève 3 en même temps. Combien de prélèvements contiennent exactement 2 mâles ? Au moins un mâle ?',
        steps: [
          r`**Poser les deux questions.** L'ordre ne compte pas et on ne peut pas prendre deux fois la même souris : ce sont des combinaisons. Il y a $\binom{10}{3} = 120$ prélèvements.`,
          r`**Découper le choix.** $2$ mâles parmi $4$, puis $1$ femelle parmi $6$ : $\binom{4}{2} \times \binom{6}{1} = 6 \times 6 = 36$ prélèvements.`,
          r`**Passer au complémentaire.** « Au moins un » est le contraire de « aucun ». Sans mâle : $\binom{6}{3} = 20$. Donc $120 - 20 = 100$ prélèvements contiennent au moins un mâle.`,
          r`**Contrôler.** Avec $0$, $1$, $2$, $3$ mâles : $20 + 60 + 36 + 4 = 120$.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'une application est bijective',
        example: r`Montrer que $f : \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{1\}$, $x \mapsto \dfrac{x + 1}{x - 2}$ est bijective et donner sa réciproque.`,
        steps: [
          r`**Partir de l'arrivée.** Soit $y \neq 1$. On cherche les $x \neq 2$ tels que $\dfrac{x+1}{x-2} = y$.`,
          r`**Résoudre.** L'équation équivaut à $x + 1 = yx - 2y$, soit $x(y - 1) = 2y + 1$. Comme $y \neq 1$, il y a une seule solution : $x = \dfrac{2y+1}{y-1}$.`,
          r`**Vérifier l'ensemble de départ.** $\dfrac{2y+1}{y-1} = 2$ donnerait $2y + 1 = 2y - 2$, ce qui est impossible. Donc $x \neq 2$.`,
          r`**Conclure.** Chaque $y$ a exactement un antécédent : $f$ est bijective et $f^{-1}(y) = \dfrac{2y+1}{y-1}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme double',
        example: r`Calculer $\displaystyle S = \sum_{i=1}^{n} \sum_{j=i}^{n} \frac{1}{j}$.`,
        steps: [
          r`**Repérer l'obstacle.** La somme intérieure $\sum_{j=i}^{n} \frac{1}{j}$ n'a pas de formule simple.`,
          r`**Décrire les couples.** On a $1 \le i \le j \le n$. En fixant $j$, l'indice $i$ va de $1$ à $j$.`,
          r`**Intervertir.** $S = \sum_{j=1}^{n} \sum_{i=1}^{j} \frac{1}{j} = \sum_{j=1}^{n} \frac{1}{j} \times j = \sum_{j=1}^{n} 1 = n$.`,
          r`**Contrôler.** Pour $n = 2$ : $\left(1 + \frac{1}{2}\right) + \frac{1}{2} = 2$.`
        ]
      }
    ],
    traps: [
      r`La négation de $x \le 3$ est $x > 3$, et non $x \ge 3$.`,
      r`La négation d'une implication n'est pas une implication : c'est « $P$ **et** non $Q$ ».`,
      r`$P \Rightarrow Q$ n'est pas $Q \Rightarrow P$. Une implication vraie peut avoir une réciproque fausse.`,
      r`Dans l'hérédité, on fixe **un** entier $n$ tel que $P(n)$ soit vraie. Écrire « supposons $P(n)$ vraie pour tout $n$ », c'est supposer ce qu'on veut démontrer.`,
      r`Tirages successifs sans remise : arrangements. Tirage simultané : combinaisons. Ne mélange pas les deux modèles dans un même calcul.`,
      r`$\sum_{k=0}^{n}$ comporte $n + 1$ termes, pas $n$.`,
      r`Dire qu'une fonction est injective n'a de sens qu'avec son ensemble de départ, et surjective qu'avec son ensemble d'arrivée.`
    ],
    recap: [
      r`La négation échange $\forall$ et $\exists$, et la négation de $P \Rightarrow Q$ est « $P$ et non $Q$ ».`,
      r`Récurrence : initialisation, hérédité pour un $n$ fixé, conclusion.`,
      r`$\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$, $\sum_{k=1}^{n} k^2 = \dfrac{n(n+1)(2n+1)}{6}$, $\sum_{k=0}^{n} q^k = \dfrac{1 - q^{n+1}}{1 - q}$ pour $q \neq 1$.`,
      r`Listes : $n^p$. Arrangements : $\dfrac{n!}{(n-p)!}$. Combinaisons : $\dbinom{n}{p} = \dfrac{n!}{p!\,(n-p)!}$.`,
      r`« Au moins un » se compte par le complémentaire « aucun ».`,
      r`$(a+b)^n = \sum_{k=0}^{n} \dbinom{n}{k} a^k b^{n-k}$ et $\sum_{k=0}^{n} \dbinom{n}{k} = 2^n$.`,
      r`$p\dbinom{n}{p} = n\dbinom{n-1}{p-1}$.`,
      r`Injective : au plus un antécédent. Surjective : au moins un. Bijective : exactement un.`
    ],
    flashcards: [
      { q: r`Négation de « $\forall x \in \mathbb{R},\ f(x) > 0$ » ?`, a: r`« $\exists x \in \mathbb{R},\ f(x) \le 0$ ».` },
      { q: r`Contraposée de $P \Rightarrow Q$ ?`, a: r`$\text{non } Q \Rightarrow \text{non } P$. Elle est équivalente à $P \Rightarrow Q$.` },
      { q: r`Négation de $P \Rightarrow Q$ ?`, a: r`« $P$ et non $Q$ ».` },
      { q: r`Nombre d'arrangements de $p$ éléments parmi $n$ ?`, a: r`$\dfrac{n!}{(n-p)!}$ pour $p \le n$.` },
      { q: r`Valeur de $\sum_{k=0}^{n} \binom{n}{k}$ ?`, a: r`$2^n$ (binôme avec $a = b = 1$).` },
      { q: r`Valeur de $\sum_{k=1}^{n} k$ ?`, a: r`$\dfrac{n(n+1)}{2}$.` },
      { q: 'Formule de Pascal ?', a: r`$\binom{n}{p} = \binom{n-1}{p-1} + \binom{n-1}{p}$ pour $1 \le p \le n - 1$.` },
      { q: r`Comment simplifier $k\binom{n}{k}$ ?`, a: r`$k\binom{n}{k} = n\binom{n-1}{k-1}$ pour $1 \le k \le n$.` },
      { q: r`Définition de la partie entière $\lfloor x \rfloor$ ?`, a: r`L'unique entier $n$ tel que $n \le x < n + 1$. Par exemple, $\lfloor -2{,}7 \rfloor = -3$.` },
      { q: r`Qu'est-ce que la borne supérieure d'une partie $A$ non vide et majorée ?`, a: r`Le plus petit des majorants de $A$. Elle n'appartient pas toujours à $A$.` },
      { q: r`Quand dit-on que $f : E \to F$ est surjective ?`, a: r`Quand tout élément de $F$ a au moins un antécédent dans $E$.` },
      { q: r`Réciproque de $g \circ f$, si $f$ et $g$ sont bijectives ?`, a: r`$f^{-1} \circ g^{-1}$ : l'ordre est inversé.` }
    ]
  };
})();

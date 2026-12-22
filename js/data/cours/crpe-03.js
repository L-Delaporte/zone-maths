/**
 * Cours crpe-03 : Nombres relatifs, puissances, racines carrées et ordres de grandeur. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-03'] = {
    title: r`PE-03 : Nombres relatifs, puissances, racines carrées et ordres de grandeur`,
    domain: r`Nombres et calculs`,
    intro: r`Une température de $-5$ degrés, une galaxie large de $10^{21}$ mètres, un carré de $2$ m² dont on cherche le côté : les entiers et les fractions ne suffisent plus.

**La question du chapitre :** comment calculer avec des nombres négatifs, très grands ou très petits, sans se tromper ? On explique d'abord pourquoi « moins par moins fait plus ». On apprend ensuite à écrire court, puis à **vérifier** un résultat en quelques secondes.`,
    prerequis: [
      { id: 'crpe-02', pour: r`nombres décimaux, fractions, inverse` },
      { id: 'crpe-01', pour: r`nombres pairs et impairs (pour une démonstration de la voie bac+5)` }
    ],
    objectives: [
      r`Comparer, additionner, soustraire, multiplier et diviser des nombres relatifs.`,
      r`Interpréter la valeur absolue comme une distance sur la droite graduée.`,
      r`Respecter les priorités opératoires.`,
      r`Utiliser les règles de calcul sur les puissances et la notation scientifique.`,
      r`Connaître la racine carrée d'un nombre positif et les carrés parfaits usuels.`,
      r`Contrôler un résultat par un ordre de grandeur.`,
      r`Voie bac+5 : traduire $|x - a| \leq r$ par un intervalle ; démontrer que $\sqrt{2}$ est irrationnel.`
    ],
    keyPoints: [
      {
        title: r`1. Les nombres relatifs sur une droite`,
        content: r`Un nombre relatif est un nombre positif ou négatif. On le voit bien sur une droite graduée : les négatifs sont à gauche de zéro.

<svg class="geo-svg-figure" viewBox="0 0 345 92" width="345" height="92" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée de −6 à 5. Les points −5 et 5 sont tous les deux à la distance 5 de zéro, de part et d’autre." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="4" y1="58" x2="333.8" y2="58" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="341,58 332.8,61.7 332.8,54.3" fill="var(--text-main, #0f172a)"/><line x1="16" y1="54" x2="16" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="16" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−6</text><line x1="43" y1="54" x2="43" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="43" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−5</text><line x1="70" y1="54" x2="70" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="70" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−4</text><line x1="97" y1="54" x2="97" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="97" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−3</text><line x1="124" y1="54" x2="124" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="124" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−2</text><line x1="151" y1="54" x2="151" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="151" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−1</text><line x1="178" y1="51" x2="178" y2="65" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="178" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="205" y1="54" x2="205" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="205" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="232" y1="54" x2="232" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="232" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="259" y1="54" x2="259" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="259" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="286" y1="54" x2="286" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="286" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="313" y1="54" x2="313" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="313" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><path d="M178 54 Q110.5 14 43 54" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="43,54 47.4,47.3 51,53.3" fill="var(--fig-rouge, #dc2626)"/><path d="M178 54 Q245.5 14 313 54" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="313,54 305,53.3 308.6,47.3" fill="var(--fig-bleu, #2563eb)"/><text x="107.8" y="24" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">distance 5</text><text x="248.2" y="24" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">distance 5</text><circle cx="43" cy="58" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="313" cy="58" r="4.5" fill="var(--fig-bleu, #2563eb)"/></g></svg>

:::definition Opposé et valeur absolue
• L'**opposé** de $a$, noté $-a$, est à la même distance de zéro, de l'autre côté. L'opposé de $5$ est $-5$ ; l'opposé de $-3$ est $3$.
• La **valeur absolue** de $a$, notée $|a|$, est la **distance de $a$ à zéro**. Une distance n'est jamais négative.
:::

:::exemple
$|5| = 5$, $\ |-5| = 5$ et $|0| = 0$. Les nombres $5$ et $-5$ sont à la même distance de zéro.
:::

:::propriete Comparer
Sur une droite graduée vers la droite, le plus petit de deux nombres est celui qui est le plus **à gauche**.
:::

:::exemple Comparer $-5$ et $-2$
$-5$ est à gauche de $-2$, donc $-5 < -2$. On peut penser aux températures : il fait plus froid à $-5$ degrés qu'à $-2$ degrés.
:::

:::attention
Entre deux nombres négatifs, le plus petit est celui qui a la plus **grande** valeur absolue. Comparer $5$ et $2$ ne suffit donc pas.
:::

:::question Le nombre $-a$ est-il toujours négatif ?
Non. Si $a = -3$, alors $-a = 3$ est positif. Le signe « $-$ » placé devant une lettre veut dire « opposé de », et non « nombre négatif ».
:::

:::remarque Au programme
La valeur absolue est au programme de 5e depuis 2026. La traduction de $|x - a| \leq r$ par un intervalle relève de la seconde, donc de la voie bac+5 (partie 8).
:::`
      },
      {
        title: r`2. Additionner et soustraire des relatifs`,
        content: r`Ajouter un nombre positif, c'est avancer vers la droite. Ajouter un nombre négatif, c'est reculer vers la gauche.

<svg class="geo-svg-figure" viewBox="0 0 345 92" width="345" height="92" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée : on part de −3, on avance de 5 vers la droite et on arrive à 2. Donc −3 + 5 = 2." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="4" y1="58" x2="333.8" y2="58" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="341,58 332.8,61.7 332.8,54.3" fill="var(--text-main, #0f172a)"/><line x1="16" y1="54" x2="16" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="16" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−6</text><line x1="43" y1="54" x2="43" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="43" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−5</text><line x1="70" y1="54" x2="70" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="70" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−4</text><line x1="97" y1="54" x2="97" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="97" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−3</text><line x1="124" y1="54" x2="124" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="124" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−2</text><line x1="151" y1="54" x2="151" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="151" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">−1</text><line x1="178" y1="51" x2="178" y2="65" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="178" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="205" y1="54" x2="205" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="205" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="232" y1="54" x2="232" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="232" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="259" y1="54" x2="259" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="259" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="286" y1="54" x2="286" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="286" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="313" y1="54" x2="313" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="313" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><path d="M97 54 Q164.5 14 232 54" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="232,54 224,53.3 227.6,47.3" fill="var(--fig-bleu, #2563eb)"/><text x="164.5" y="24" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">+ 5</text><circle cx="97" cy="58" r="4.5" fill="var(--text-main, #0f172a)"/><circle cx="232" cy="58" r="4.5" fill="var(--fig-bleu, #2563eb)"/></g></svg>

:::exemple Additionner
• $-3 + 5 = 2$ : on part de $-3$ et on avance de $5$.
• $2 + (-6) = -4$ : on part de $2$ et on recule de $6$.
• $-3 + (-4) = -7$ : on part de $-3$ et on recule encore de $4$.
:::

:::propriete Soustraire
Soustraire un nombre, c'est **ajouter son opposé** : $a - b = a + (-b)$.
:::

:::idee Pourquoi « moins moins » donne-t-il « plus » ?
Imaginez un compte où figure une dette de $3$ €, notée $-3$. Si on **retire** cette dette, vous êtes plus riche de $3$ €. Donc retirer $-3$, c'est ajouter $3$ : $5 - (-3) = 5 + 3 = 8$.
:::

:::exemple Un calcul complet
$$-7 - (-4) + 2 = -7 + 4 + 2 = -3 + 2 = -1.$$
:::

:::question Il fait $-4$ degrés le matin et $9$ degrés l'après-midi. De combien la température a-t-elle augmenté ?
On calcule arrivée moins départ : $9 - (-4) = 9 + 4 = 13$. Elle a augmenté de $13$ degrés : $4$ pour revenir à zéro, puis $9$.
:::`
      },
      {
        title: r`3. Multiplier et diviser des relatifs`,
        content: r`Il n'y a qu'une règle à retenir pour les signes. On la donne, puis on l'explique.

:::propriete Règle des signes
• Deux nombres non nuls de **même signe** ont un produit **positif**.
• Deux nombres non nuls de **signes contraires** ont un produit **négatif**.

La règle est la même pour un quotient.
:::

Pour comprendre, on regarde une table de multiplication qui descend.

| Calcul | Résultat |
|:---:|:---:|
| $3 \times (-2)$ | $-6$ |
| $2 \times (-2)$ | $-4$ |
| $1 \times (-2)$ | $-2$ |
| $0 \times (-2)$ | $0$ |
| $(-1) \times (-2)$ | $2$ |
| $(-2) \times (-2)$ | $4$ |

:::idee Pourquoi « moins par moins » fait-il « plus » ?
D'une ligne à la suivante, le premier facteur diminue de $1$ et le résultat augmente de $2$. Pour que cette régularité continue après zéro, il faut que $(-1) \times (-2) = 2$.
:::

:::demonstration Pour tout nombre $b$, on a $(-1) \times (-b) = b$
1. $1 + (-1) = 0$, donc $(1 + (-1)) \times (-b) = 0$.
2. On distribue : $1 \times (-b) + (-1) \times (-b) = 0$.
3. Donc $-b + (-1) \times (-b) = 0$.
4. Le nombre qu'il faut ajouter à $-b$ pour obtenir $0$ est $b$. Donc $(-1) \times (-b) = b$.
:::

:::exemple
• $(-4) \times 5 = -20$ et $(-4) \times (-5) = 20$.
• $\dfrac{-12}{3} = -4$ et $\dfrac{-12}{-3} = 4$.
:::

**Avec plusieurs facteurs non nuls**, on compte les facteurs négatifs. S'ils sont en nombre pair, le produit est positif. S'ils sont en nombre impair, il est négatif.

:::attention Ne pas mélanger les deux règles
La règle des signes vaut pour les **produits**. Pour une somme, elle n'a aucun sens : $-3 + (-4) = -7$, et non $+7$.
:::`
      },
      {
        title: r`4. Dans quel ordre calculer ?`,
        content: r`Sans convention, $3 + 4 \times 2$ aurait deux résultats. Tout le monde a donc choisi le même ordre.

:::propriete Priorités opératoires
1. Les calculs entre **parenthèses**, en commençant par les plus intérieures.
2. Les **puissances**.
3. Les **multiplications et divisions**.
4. Les **additions et soustractions**.

À priorité égale, on calcule de gauche à droite.
:::

:::exemple
• $3 + 4 \times 2 = 3 + 8 = 11$. La multiplication passe d'abord.
• $(3 + 4) \times 2 = 7 \times 2 = 14$. Les parenthèses changent l'ordre.
• $10 - 4 - 3 = 6 - 3 = 3$. On va de gauche à droite.
:::

:::exemple Étape par étape
$$\begin{aligned} 5 - 2 \times (3 - 7)^2 &= 5 - 2 \times (-4)^2 \\ &= 5 - 2 \times 16 \\ &= 5 - 32 \\ &= -27 \end{aligned}$$
:::

:::question Pourquoi $-3^2$ et $(-3)^2$ sont-ils différents ?
Dans $-3^2$, la puissance passe d'abord : on calcule $3^2 = 9$, puis on prend l'opposé. Donc $-3^2 = -9$. Dans $(-3)^2$, on multiplie $-3$ par $-3$ : le résultat est $9$.
:::`
      },
      {
        title: r`5. Les puissances : une écriture courte`,
        content: r`Écrire $2 \times 2 \times 2 \times 2 \times 2$ est long. On écrit $2^5$, qui se lit « deux puissance cinq ».

:::definition Puissance d'exposant positif
Pour un entier $n \geq 1$ :
$$a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ facteurs}}.$$
Le nombre $n$ est l'**exposant**.
:::

:::exemple
$2^3 = 2 \times 2 \times 2 = 8$. Ce n'est pas $2 \times 3 = 6$ : l'exposant **compte les facteurs**, il ne multiplie pas.
:::

Les règles suivantes ne s'apprennent pas mécaniquement : il suffit de compter les facteurs.

| Règle | Ce qu'on compte | Exemple |
|:---|:---|:---|
| $a^m \times a^n = a^{m+n}$ | $m$ facteurs, puis $n$ facteurs | $2^3 \times 2^4 = 2^7$ |
| $\frac{a^m}{a^n} = a^{m-n}$ | on simplifie $n$ facteurs | $\frac{2^5}{2^3} = 2^2$ |
| $(a^m)^n = a^{mn}$ | $n$ paquets de $m$ facteurs | $(2^3)^2 = 2^6$ |
| $(ab)^n = a^n b^n$ | $n$ facteurs $a$ et $n$ facteurs $b$ | $(2 \times 5)^3 = 2^3 \times 5^3$ |

**Et l'exposant zéro ? Et un exposant négatif ?** On prolonge une régularité : quand l'exposant diminue de $1$, on divise par $2$.

| $2^3$ | $2^2$ | $2^1$ | $2^0$ | $2^{-1}$ | $2^{-2}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $8$ | $4$ | $2$ | $1$ | $\frac{1}{2}$ | $\frac{1}{4}$ |

:::definition Exposant nul, exposant négatif
Pour $a \neq 0$ : $\quad a^0 = 1 \quad \text{et} \quad a^{-n} = \dfrac{1}{a^n}$.
:::

Avec ces définitions, les règles du tableau restent vraies pour tous les exposants entiers, avec $a$ et $b$ non nuls.

:::attention
• Un exposant négatif ne rend pas le nombre négatif : $2^{-1} = \dfrac{1}{2}$ est positif.
• Ces règles ne concernent pas les sommes : $2^3 + 2^4 = 8 + 16 = 24$, et ce n'est pas $2^7 = 128$.
:::

:::question Écrire $3^4 \times 3^{-6}$ avec une seule puissance, puis en fraction.
On additionne les exposants : $3^{4 - 6} = 3^{-2} = \dfrac{1}{3^2} = \dfrac{1}{9}$.
:::`
      },
      {
        title: r`6. Puissances de dix, notation scientifique, ordre de grandeur`,
        content: r`Avec $10$, les puissances se lisent sans calcul : $10^5 = 100\,000$ (cinq zéros) et $10^{-3} = 0{,}001$ (le $1$ est au troisième rang après la virgule).

| Préfixe | Symbole | Puissance | Exemple |
|:---|:---:|:---:|:---|
| giga | G | $10^{9}$ | gigaoctet |
| méga | M | $10^{6}$ | mégawatt |
| kilo | k | $10^{3}$ | kilomètre |
| milli | m | $10^{-3}$ | millilitre |
| micro | µ | $10^{-6}$ | micromètre |
| nano | n | $10^{-9}$ | nanomètre |

:::exemple
$1$ kilomètre vaut $10^3 = 1\,000$ mètres. Un fichier de $5$ mégaoctets contient $5 \times 10^6 = 5\,000\,000$ octets.
:::

:::definition Notation scientifique
Tout décimal non nul s'écrit $a \times 10^n$, avec $n$ entier relatif, $a$ décimal et $1 \leq |a| < 10$. Autrement dit, $a$ a **un seul chiffre avant la virgule**, et ce chiffre n'est pas zéro.
:::

:::exemple Compter les rangs
• $345\,000 = 3{,}45 \times 10^5$ : la virgule se déplace de $5$ rangs, et le nombre est grand.
• $0{,}000\,72 = 7{,}2 \times 10^{-4}$ : elle se déplace de $4$ rangs, et le nombre est petit, d'où l'exposant négatif.
:::

:::definition Ordre de grandeur
Un **ordre de grandeur** est une valeur simple, proche du nombre. On l'utilise pour estimer un résultat avant ou après un calcul.
:::

:::exemple Vérifier sans refaire le calcul
$49{,}8 \times 21{,}3$ est proche de $50 \times 20 = 1\,000$. Un résultat comme $106{,}074$ est donc faux : la virgule est mal placée.
:::

:::question $25 \times 10^3$ est-il une notation scientifique ?
Non, car $25$ a deux chiffres avant la virgule. On écrit $25 \times 10^3 = 2{,}5 \times 10 \times 10^3 = 2{,}5 \times 10^4$.
:::`
      },
      {
        title: r`7. La racine carrée : retrouver le côté d'un carré`,
        content: r`Un carré a une aire de $49$ cm². Quel est son côté ? On cherche un nombre positif qui, multiplié par lui-même, donne $49$ : c'est $7$.

<svg class="geo-svg-figure" viewBox="0 0 340 166" width="340" height="166" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré formé de 49 petits carrés : son aire est 49 et son côté mesure 7, la racine carrée de 49." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="50" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="50" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="68" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="86" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="104" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="122" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="140" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="10" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="28" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="46" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="64" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="82" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="100" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><rect x="158" y="118" width="18" height="18" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.8"/><text x="113" y="156" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">7</text><text x="36" y="78" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">7</text><text x="258" y="58" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">49 petits carrés</text><text x="258" y="80" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">7 par côté</text><text x="258" y="108" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">√49 = 7</text></g></svg>

:::definition Racine carrée
Pour $a \geq 0$, $\sqrt{a}$ est le nombre **positif ou nul** dont le carré vaut $a$.
:::

:::exemple
$\sqrt{49} = 7$ car $7^2 = 49$. En revanche, $\sqrt{-9}$ n'existe pas : un carré n'est jamais négatif.
:::

**Carrés parfaits à connaître :**

| Nombre | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| **Carré** | $1$ | $4$ | $9$ | $16$ | $25$ |
| **Nombre** | $6$ | $7$ | $8$ | $9$ | $10$ |
| **Carré** | $36$ | $49$ | $64$ | $81$ | $100$ |
| **Nombre** | $11$ | $12$ | $13$ | $14$ | $15$ |
| **Carré** | $121$ | $144$ | $169$ | $196$ | $225$ |

:::propriete Produit
Pour $a \geq 0$ et $b \geq 0$ : $\ \sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.
:::

:::exemple Simplifier $\sqrt{50}$
On cherche un carré parfait dans $50$ : $\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25} \times \sqrt{2} = 5\sqrt{2}$.
:::

:::contre-exemple Rien de tel avec une somme
$\sqrt{9 + 16} = \sqrt{25} = 5$, mais $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::attention $\sqrt{16}$ et l'équation $x^2 = 16$
$\sqrt{16} = 4$ : une racine carrée est toujours positive ou nulle. L'équation $x^2 = 16$, elle, a **deux** solutions, $4$ et $-4$, car $(-4)^2 = 16$.
:::

:::question Que vaut $\sqrt{(-3)^2}$ ?
$(-3)^2 = 9$, donc $\sqrt{(-3)^2} = \sqrt{9} = 3$. On n'obtient pas $-3$, mais sa valeur absolue. Pour tout nombre $a$, on a $\sqrt{a^2} = |a|$.
:::`
      },
      {
        title: r`8. Voie bac+5 : distances, intervalles et nombres irrationnels`,
        content: r`Cette partie vient du programme de seconde.

:::propriete Distance entre deux nombres
La distance entre $a$ et $b$ sur la droite graduée est $|a - b|$.
:::

:::exemple
La distance entre $-2$ et $5$ est $|-2 - 5| = |-7| = 7$.
:::

:::propriete Valeur absolue et intervalle
Pour $r \geq 0$ : $\ |x - a| \leq r$ équivaut à $x \in [a - r ; a + r]$.
:::

:::exemple Traduire $|x - 3| \leq 2$
On lit : « la distance de $x$ à $3$ est au plus $2$ ». On peut donc s'écarter de $3$ de $2$ à gauche et de $2$ à droite : $x \in [1 ; 5]$.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 96" width="345" height="96" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée : les nombres situés à une distance d’au plus 2 du nombre 3 forment l’intervalle de 1 à 5." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="10" y1="58" x2="328.8" y2="58" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="336,58 327.8,61.7 327.8,54.3" fill="var(--text-main, #0f172a)"/><line x1="50" y1="54" x2="50" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="50" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="92" y1="54" x2="92" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="92" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="134" y1="54" x2="134" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="134" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="176" y1="51" x2="176" y2="65" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="176" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="218" y1="54" x2="218" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="218" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="260" y1="54" x2="260" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="260" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><line x1="302" y1="54" x2="302" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="302" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><line x1="92" y1="58" x2="260" y2="58" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><polyline points="99,47 92,47 92,68 99,68" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="253,47 260,47 260,68 253,68" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="176" cy="58" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="172" y1="34" x2="99.2" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="92,34 100.2,30.3 100.2,37.7" fill="var(--fig-bleu, #2563eb)"/><line x1="180" y1="34" x2="252.8" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="260,34 251.8,37.7 251.8,30.3" fill="var(--fig-bleu, #2563eb)"/><text x="134" y="24" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">2</text><text x="218" y="24" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">2</text></g></svg>

:::definition Nombre irrationnel
Un réel est **irrationnel** s'il ne peut pas s'écrire comme le quotient de deux entiers.
:::

:::theoreme
$\sqrt{2}$ est irrationnel.
:::

La démonstration est détaillée dans les méthodes : elle est à savoir refaire.

:::attention Un produit d'irrationnels peut être entier
$\sqrt{8}$ et $\sqrt{2}$ sont irrationnels, mais $\sqrt{8} \times \sqrt{2} = \sqrt{16} = 4$ est un entier.

En revanche, $\sqrt{50} = 5\sqrt{2}$ est irrationnel. Sinon, en le divisant par $5$, on écrirait $\sqrt{2}$ comme un quotient de deux entiers.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce qu'écrit l'élève | D'où vient l'erreur | La réponse juste |
|:---|:---|:---|
| $2^3 = 6$ | Il multiplie par l'exposant. | $2 \times 2 \times 2 = 8$ |
| $-5 > -2$ car $5 > 2$ | Il compare les distances à zéro, pas les positions. | $-5 < -2$ |
| $3 + 4 \times 2 = 14$ | Il calcule de gauche à droite. | $3 + 8 = 11$ |
| $-3 + (-4) = 7$ | Il applique à une somme la règle des signes du produit. | $-7$ |

:::exemple Rédiger une analyse
« L'élève calcule $2 \times 3$ : il prend l'exposant pour un facteur. On peut revenir à l'écriture développée $2 \times 2 \times 2$, puis lui faire comparer $2^3$ et $2 \times 3$. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer une expression avec des relatifs et des priorités`,
        example: r`Calculer $A = -4 + 3 \times (2 - 5) - (-6)$.`,
        steps: [
          r`**Parenthèses.** $2 - 5 = -3$, donc $A = -4 + 3 \times (-3) - (-6)$.`,
          r`**Multiplication.** $3 \times (-3) = -9$, donc $A = -4 + (-9) - (-6)$.`,
          r`**Transformer les soustractions.** Soustraire $-6$, c'est ajouter $6$ : $A = -4 + (-9) + 6$.`,
          r`**Additionner de gauche à droite.** $-4 + (-9) = -13$, puis $-13 + 6 = -7$. Donc $A = -7$.`
        ]
      },
      {
        title: r`Méthode : Calculer avec la notation scientifique`,
        example: r`Calculer $\dfrac{6 \times 10^{8} \times 4 \times 10^{-3}}{8 \times 10^{2}}$.`,
        steps: [
          r`**Regrouper.** Les nombres d'un côté, les puissances de $10$ de l'autre : $\dfrac{6 \times 4}{8} \times \dfrac{10^{8} \times 10^{-3}}{10^{2}}$.`,
          r`**Calculer les nombres.** $\dfrac{24}{8} = 3$.`,
          r`**Calculer les puissances.** $10^{8 - 3 - 2} = 10^3$.`,
          r`**Conclure.** Le résultat est $3 \times 10^3$, soit $3\,000$. Le facteur $3$ est bien compris entre $1$ et $10$.`
        ]
      },
      {
        title: r`Méthode : Contrôler un résultat par un ordre de grandeur`,
        example: r`Un élève trouve $49{,}8 \times 21{,}3 = 106{,}074$. Est-ce plausible ?`,
        steps: [
          r`**Arrondir.** $49{,}8 \approx 50$ et $21{,}3 \approx 20$.`,
          r`**Estimer.** $50 \times 20 = 1\,000$ : le résultat doit être proche de $1\,000$.`,
          r`**Conclure.** $106{,}074$ est environ dix fois trop petit. La virgule est mal placée : le résultat exact est $1\,060{,}74$.`
        ]
      },
      {
        title: r`Méthode : Démontrer que $\sqrt{2}$ est irrationnel (voie bac+5)`,
        example: r`Démontrer que $\sqrt{2}$ ne peut pas s'écrire comme le quotient de deux entiers.`,
        steps: [
          r`**Raisonner par l'absurde.** On suppose que $\sqrt{2} = \dfrac{p}{q}$, avec $p$ et $q$ entiers naturels non nuls et la fraction **irréductible**.`,
          r`**Élever au carré.** $2 = \dfrac{p^2}{q^2}$, donc $p^2 = 2q^2$.`,
          r`**Montrer que $p$ est pair.** $p^2$ est pair. Or le carré d'un nombre impair est impair (chapitre PE-01). Donc $p$ est pair : $p = 2k$, avec $k$ entier.`,
          r`**Montrer que $q$ est pair.** On remplace : $4k^2 = 2q^2$, donc $q^2 = 2k^2$. Ainsi $q^2$ est pair, donc $q$ aussi.`,
          r`**Conclure.** $p$ et $q$ sont tous les deux divisibles par $2$, alors que la fraction est irréductible : c'est impossible. Donc $\sqrt{2}$ est irrationnel.`
        ]
      }
    ],
    traps: [
      r`$10^{-3}$ n'est pas un nombre négatif : $10^{-3} = 0{,}001$.`,
      r`$-3^2 = -9$, mais $(-3)^2 = 9$ : les parenthèses changent tout.`,
      r`$25 \times 10^{3}$ n'est pas en notation scientifique : on écrit $2{,}5 \times 10^{4}$.`,
      r`$x^2 = 16$ a deux solutions, $4$ et $-4$, mais $\sqrt{16} = 4$ seulement.`,
      r`$\sqrt{a + b}$ n'est pas égal à $\sqrt{a} + \sqrt{b}$ en général.`,
      r`$2^3 \times 2^4 = 2^7$, mais $2^3 + 2^4$ n'est pas égal à $2^7$.`
    ],
    recap: [
      r`La valeur absolue d'un nombre est sa distance à zéro : $|-5| = 5$.`,
      r`Soustraire un nombre, c'est ajouter son opposé.`,
      r`Produit : mêmes signes, positif ; signes contraires, négatif.`,
      r`Priorités : parenthèses, puissances, multiplications et divisions, additions et soustractions.`,
      r`$a^m \times a^n = a^{m+n}$, $\ (a^m)^n = a^{mn}$ et $\ (ab)^n = a^n b^n$.`,
      r`Pour $a \neq 0$ : $a^0 = 1$ et $a^{-n} = \frac{1}{a^n}$.`,
      r`Notation scientifique : $a \times 10^n$ avec $1 \leq |a| < 10$.`,
      r`$\sqrt{a}$ est le nombre positif ou nul dont le carré est $a$ (avec $a \geq 0$).`
    ],
    flashcards: [
      { q: r`Combien vaut $(-2)^3$ ?`, a: r`$-8$ : trois facteurs négatifs, donc un produit négatif.` },
      { q: r`Quelle est la notation scientifique de $0{,}0045$ ?`, a: r`$4{,}5 \times 10^{-3}$.` },
      { q: r`Écrire $a^5 \times a^{-2}$ avec une seule puissance.`, a: r`$a^3$.` },
      { q: r`Combien vaut $\sqrt{144}$ ?`, a: r`$12$.` },
      { q: r`Que signifie $|a|$ ?`, a: r`La distance de $a$ à zéro sur la droite graduée.` },
      { q: r`Combien vaut $5 - (-3)$ ?`, a: r`$5 + 3 = 8$.` },
      { q: r`Combien vaut $-3^2$ ?`, a: r`$-9$ : la puissance passe avant le signe « moins ».` },
      { q: r`Combien d'octets y a-t-il dans un gigaoctet ?`, a: r`$10^9$, soit un milliard.` }
    ]
  };
})();

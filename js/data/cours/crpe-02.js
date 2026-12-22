/**
 * Cours crpe-02 : Nombres décimaux, fractions et nombres rationnels. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-02'] = {
    title: r`PE-02 : Nombres décimaux, fractions et nombres rationnels`,
    domain: r`Nombres et calculs`,
    intro: r`Partagez $3$ pizzas entre $4$ personnes. Chacun ne reçoit pas un nombre entier de pizzas : il faut des nombres « entre » les entiers.

**La question du chapitre :** comment écrire, comparer et calculer avec ces nombres ? Il existe deux écritures : la fraction $\dfrac{3}{4}$ et l'écriture décimale $0{,}75$. On apprend à passer de l'une à l'autre, et à choisir la plus commode.

Les règles de calcul paraissent souvent arbitraires. Ici, chacune est expliquée par un dessin ou un raisonnement court.`,
    prerequis: [
      { id: 'crpe-01', pour: r`multiples, diviseurs, plus grand diviseur commun` },
      { pour: r`multiplier et diviser des entiers` }
    ],
    objectives: [
      r`Donner du sens à une fraction : partage, quotient, nombre sur une droite graduée, opérateur.`,
      r`Reconnaître des fractions égales, simplifier et comparer des fractions.`,
      r`Lire, comparer et ranger des nombres décimaux.`,
      r`Additionner, soustraire, multiplier et diviser des fractions.`,
      r`Passer d'une fraction à une écriture décimale ou à un pourcentage, et inversement.`,
      r`Dire si un nombre est décimal ou non.`,
      r`Voie bac+5 : utiliser les ensembles de nombres, les intervalles et les encadrements ; démontrer que $\frac{1}{3}$ n'est pas décimal.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'une fraction ?`,
        content: r`On coupe une bande en $4$ parts **égales** et on en prend $3$. On a pris trois quarts de la bande.

<svg class="geo-svg-figure" viewBox="0 0 330 74" width="330" height="74" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une bande partagée en quatre parts égales ; trois parts sont coloriées : c’est trois quarts de la bande." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="15" y="12" width="75" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="90" y="12" width="75" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="165" y="12" width="75" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="240" y="12" width="75" height="34" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="127" y="66" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">3 parts sur 4</text></g></svg>

:::definition Vocabulaire
Dans la fraction $\dfrac{a}{b}$, avec $b \neq 0$ :

• $b$ est le **dénominateur** : il dit en combien de parts égales l'unité est partagée ;
• $a$ est le **numérateur** : il dit combien de parts on prend.
:::

Une même fraction peut se comprendre de quatre façons.

| Sens | Exemple avec $\frac{3}{4}$ |
|:---|:---|
| **Partage** | $3$ parts d'une tarte coupée en $4$ parts égales |
| **Quotient** | le résultat de $3 \div 4$ : $3$ pizzas pour $4$ personnes |
| **Nombre** | un point de la droite graduée, entre $0$ et $1$ |
| **Opérateur** | « prendre $\frac{3}{4}$ de $60$ » |

<svg class="geo-svg-figure" viewBox="0 0 340 84" width="340" height="84" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée de 0 à 2 : chaque unité est partagée en quatre. Trois quarts est à la troisième graduation après 0, sept quarts à la troisième après 1." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="12" y1="48" x2="322.8" y2="48" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="330,48 321.8,51.7 321.8,44.3" fill="var(--text-main, #0f172a)"/><line x1="24" y1="41" x2="24" y2="55" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="24" y="72" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="60" y1="44" x2="60" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="96" y1="44" x2="96" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="132" y1="44" x2="132" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="168" y1="41" x2="168" y2="55" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="168" y="72" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="204" y1="44" x2="204" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="240" y1="44" x2="240" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="276" y1="44" x2="276" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="312" y1="41" x2="312" y2="55" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="312" y="72" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><circle cx="132" cy="48" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="276" cy="48" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="132" y="15" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">3</text><line x1="123" y1="20" x2="141" y2="20" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="132" y="34" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">4</text><text x="276" y="15" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">7</text><line x1="267" y1="20" x2="285" y2="20" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="276" y="34" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">4</text></g></svg>

:::definition La fraction comme quotient
$\dfrac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$ :
$$b \times \frac{a}{b} = a.$$
:::

:::exemple Vérifier avec $3$ pizzas pour $4$ personnes
On coupe chaque pizza en $4$. Chacun prend un quart de chaque pizza, donc $3$ quarts en tout. Et $4$ personnes ayant chacune $3$ quarts ont $12$ quarts, soit $3$ pizzas : $4 \times \dfrac{3}{4} = 3$.
:::

:::exemple Prendre $\frac{3}{4}$ de $60$
On partage $60$ en $4$ : une part vaut $60 \div 4 = 15$. On prend $3$ parts : $3 \times 15 = 45$. C'est le calcul $\dfrac{3}{4} \times 60 = 45$.
:::

:::attention Une fraction peut dépasser $1$
$\dfrac{7}{4}$ signifie $7$ quarts. Avec $4$ quarts, on fait une unité ; il reste $3$ quarts. Donc $\dfrac{7}{4} = 1 + \dfrac{3}{4}$.
:::`
      },
      {
        title: r`2. Des fractions égales : simplifier et comparer`,
        content: r`Couper chaque part en deux ne change pas la quantité : il y a deux fois plus de parts, mais elles sont deux fois plus petites.

<svg class="geo-svg-figure" viewBox="0 0 330 112" width="330" height="112" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux bandes de même longueur. La première est partagée en trois parts dont deux coloriées, la seconde en six parts dont quatre coloriées. Les parties coloriées ont la même longueur : deux tiers égale quatre sixièmes." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="15" y="8" width="83.3" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="98.3" y="8" width="83.3" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="181.7" y="8" width="83.3" height="34" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="15" y="62" width="41.7" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="56.7" y="62" width="41.7" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="98.3" y="62" width="41.7" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="140" y="62" width="41.7" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="181.7" y="62" width="41.7" height="34" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="223.3" y="62" width="41.7" height="34" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="296" y="19" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">2</text><line x1="287" y1="24" x2="305" y2="24" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="296" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">3</text><text x="296" y="73" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">4</text><line x1="287" y1="78" x2="305" y2="78" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="296" y="92" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">6</text><line x1="181.7" y1="2" x2="181.7" y2="104" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/></g></svg>

:::propriete Fractions égales
On ne change pas une fraction en multipliant (ou en divisant) son numérateur **et** son dénominateur par un même nombre non nul :
$$\frac{a}{b} = \frac{a \times k}{b \times k}.$$
:::

:::exemple Simplifier
$\dfrac{18}{24} = \dfrac{18 \div 6}{24 \div 6} = \dfrac{3}{4}$. On ne peut plus simplifier, car $3$ et $4$ n'ont pas d'autre diviseur commun que $1$. La fraction $\dfrac{3}{4}$ est **irréductible**.
:::

**Pour comparer deux fractions**, il faut des parts de même taille, donc le même dénominateur.

:::exemple Comparer $\frac{2}{3}$ et $\frac{3}{4}$
Un multiple commun à $3$ et à $4$ est $12$ :
$$\frac{2}{3} = \frac{8}{12} \quad \text{et} \quad \frac{3}{4} = \frac{9}{12}.$$
Huit douzièmes, c'est moins que neuf douzièmes : $\dfrac{2}{3} < \dfrac{3}{4}$.
:::

:::question Quelle est la plus grande : $\frac{1}{5}$ ou $\frac{1}{8}$ ?
$\dfrac{1}{5}$. Plus on coupe en parts nombreuses, plus chaque part est petite. Un cinquième de gâteau est plus gros qu'un huitième.
:::

:::remarque Comparer à $\frac{1}{2}$
C'est souvent plus rapide. $\dfrac{4}{9}$ est plus petit que $\dfrac{1}{2}$, car $4$ est plus petit que la moitié de $9$. Et $\dfrac{5}{8}$ est plus grand que $\dfrac{1}{2}$. Donc $\dfrac{4}{9} < \dfrac{5}{8}$.
:::`
      },
      {
        title: r`3. Les nombres décimaux`,
        content: r`Notre écriture à virgule prolonge la numération des entiers. À droite des unités viennent les dixièmes, puis les centièmes, puis les millièmes.

| Unités | , | Dixièmes | Centièmes | Millièmes |
|:---:|:---:|:---:|:---:|:---:|
| $3$ | , | $4$ | $7$ | |
| $2$ | , | $0$ | $9$ | $5$ |

:::definition Fraction décimale, nombre décimal
• Une **fraction décimale** a pour dénominateur $10$, $100$, $1\,000$, etc.
• Un nombre **décimal** est un nombre qui peut s'écrire comme une fraction décimale.
:::

:::exemple Décomposer $3{,}47$
$$3{,}47 = 3 + \frac{4}{10} + \frac{7}{100} = \frac{347}{100}.$$
On lit « $3$ unités et $47$ centièmes », ou « $347$ centièmes ».
:::

**Comparer deux décimaux** : on compare d'abord les parties entières. Si elles sont égales, on compare les dixièmes, puis les centièmes, etc.

:::exemple Comparer $2{,}15$ et $2{,}3$
Les unités sont égales. Le premier a $1$ dixième, le second en a $3$. Donc $2{,}15 < 2{,}3$.

Autre façon : $2{,}3 = 2{,}30$, et $15$ centièmes sont moins que $30$ centièmes.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 78" width="345" height="78" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée de 2,1 à 2,4 par pas de cinq centièmes : 2,15 est avant 2,3." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="8" y1="40" x2="330.8" y2="40" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="338,40 329.8,43.7 329.8,36.3" fill="var(--text-main, #0f172a)"/><line x1="26" y1="33" x2="26" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="26" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">2,1</text><line x1="74" y1="36" x2="74" y2="44" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="122" y1="33" x2="122" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="122" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">2,2</text><line x1="170" y1="36" x2="170" y2="44" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="218" y1="33" x2="218" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="218" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">2,3</text><line x1="266" y1="36" x2="266" y2="44" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="314" y1="33" x2="314" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="314" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">2,4</text><circle cx="74" cy="40" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="74" y="22" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">2,15</text><circle cx="218" cy="40" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="218" y="22" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">2,3</text></g></svg>

:::question Existe-t-il un nombre décimal entre $2{,}3$ et $2{,}4$ ?
Oui, une infinité : $2{,}31$, $2{,}35$, $2{,}378$… Entre deux décimaux différents, on peut toujours en intercaler un autre. C'est une grande différence avec les entiers.
:::`
      },
      {
        title: r`4. Additionner et soustraire des fractions`,
        content: r`On additionne des dizaines avec des dizaines. De même, on additionne des tiers avec des tiers.

:::propriete Même dénominateur
$$\frac{a}{b} + \frac{c}{b} = \frac{a + c}{b} \qquad \frac{a}{b} - \frac{c}{b} = \frac{a - c}{b}$$
On ajoute (ou on soustrait) les nombres de parts. La taille des parts, elle, ne change pas.
:::

:::exemple
$\dfrac{2}{7} + \dfrac{3}{7} = \dfrac{5}{7}$ : deux septièmes et trois septièmes font cinq septièmes.
:::

**Si les dénominateurs sont différents**, les parts n'ont pas la même taille. On les recoupe d'abord en parts égales.

<svg class="geo-svg-figure" viewBox="0 0 290 92" width="290" height="92" style="width:100%; max-width:290px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une bande partagée en douze parts : huit parts bleues pour deux tiers, trois parts orange pour un quart ; au total onze douzièmes." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="12" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="34" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="56" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="78" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="100" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="122" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="144" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="166" y="8" width="22" height="28" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="188" y="8" width="22" height="28" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="210" y="8" width="22" height="28" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="232" y="8" width="22" height="28" fill="var(--fig-orange, #b45309)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="254" y="8" width="22" height="28" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="100" y="56" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">2/3 = 8/12</text><text x="221" y="56" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">1/4 = 3/12</text><text x="144" y="82" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">8 parts + 3 parts = 11 parts sur 12</text></g></svg>

:::exemple Calculer $\frac{2}{3} + \frac{1}{4}$
Un multiple commun à $3$ et à $4$ est $12$ :
$$\frac{2}{3} + \frac{1}{4} = \frac{8}{12} + \frac{3}{12} = \frac{11}{12}.$$
:::

:::question Pourquoi $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ est-il impossible, même sans calcul ?
$\dfrac{2}{5}$ est plus petit que $\dfrac{1}{2}$. Or on part de $\dfrac{1}{2}$ et on ajoute quelque chose : le résultat doit être plus grand que $\dfrac{1}{2}$. Le bon résultat est $\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.
:::`
      },
      {
        title: r`5. Multiplier et diviser des fractions`,
        content: r`Prendre les $\dfrac{2}{3}$ de $\dfrac{4}{5}$, c'est calculer $\dfrac{2}{3} \times \dfrac{4}{5}$. Un dessin montre ce qui se passe : le grand rectangle représente l'unité.

<svg class="geo-svg-figure" viewBox="0 0 290 182" width="290" height="182" style="width:100%; max-width:290px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une unité représentée par un rectangle de 3 lignes et 5 colonnes. Quatre colonnes sur cinq et deux lignes sur trois sont coloriées : la partie commune contient 8 cases sur 15." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="60" y="30" width="160" height="120" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="none" stroke-width="1.4"/><rect x="60" y="30" width="200" height="80" fill="var(--fig-orange, #b45309)" fill-opacity="0.22" stroke="none" stroke-width="1.4"/><line x1="60" y1="30" x2="60" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="100" y1="30" x2="100" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="140" y1="30" x2="140" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="180" y1="30" x2="180" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="220" y1="30" x2="220" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="260" y1="30" x2="260" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="60" y1="30" x2="260" y2="30" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="60" y1="70" x2="260" y2="70" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="60" y1="110" x2="260" y2="110" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="60" y1="150" x2="260" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><rect x="60" y="30" width="160" height="80" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><text x="140" y="20" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">4/5</text><text x="34" y="75" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="15" font-weight="700">2/3</text><text x="160" y="172" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">8 cases sur 15</text></g></svg>

Le rectangle est coupé en $3 \times 5 = 15$ cases égales. La partie commune en contient $2 \times 4 = 8$. Le produit vaut donc $\dfrac{8}{15}$.

:::propriete Produit de deux fractions
On multiplie les numérateurs entre eux et les dénominateurs entre eux :
$$\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}.$$
:::

:::definition Inverse
L'**inverse** d'un nombre non nul est le nombre par lequel il faut le multiplier pour obtenir $1$. L'inverse de $\dfrac{c}{d}$ est $\dfrac{d}{c}$, car $\dfrac{c}{d} \times \dfrac{d}{c} = 1$.
:::

:::propriete Diviser, c'est multiplier par l'inverse
Si $b$, $c$ et $d$ ne sont pas nuls :
$$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}.$$
:::

:::idee Pourquoi ?
Combien y a-t-il de quarts de litre dans $3$ litres ? Il y en a $4$ par litre, donc $3 \times 4 = 12$. Ainsi $3 \div \dfrac{1}{4} = 3 \times 4$ : diviser par un quart, c'est multiplier par $4$.
:::

:::exemple
$\dfrac{2}{3} \div \dfrac{4}{9} = \dfrac{2}{3} \times \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$. Contrôle : $\dfrac{3}{2} \times \dfrac{4}{9} = \dfrac{12}{18} = \dfrac{2}{3}$.
:::

**Et la virgule ?** Multiplier des décimaux, c'est multiplier des fractions décimales.

:::exemple Pourquoi $0{,}3 \times 0{,}2 = 0{,}06$
$$0{,}3 \times 0{,}2 = \frac{3}{10} \times \frac{2}{10} = \frac{6}{100} = 0{,}06.$$
Des dixièmes de dixièmes sont des centièmes. On ajoute donc les nombres de décimales des deux facteurs, **avant** de supprimer d'éventuels zéros inutiles : $0{,}5 \times 0{,}4 = 0{,}20 = 0{,}2$.
:::

:::attention Multiplier n'agrandit pas toujours
$8 \times 0{,}5 = 4$ : prendre la moitié de $8$ donne moins que $8$. De même, diviser un nombre positif par un nombre strictement compris entre $0$ et $1$ donne un résultat **plus grand** : $6 \div 0{,}5 = 12$.
:::`
      },
      {
        title: r`6. Les pourcentages`,
        content: r`« Pour cent » veut dire « sur cent ». Un pourcentage est une fraction de dénominateur $100$.

:::definition
$t\,\%$ désigne le nombre $\dfrac{t}{100}$. Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.
:::

:::exemple Plusieurs écritures du même nombre
$$35\,\% = \frac{35}{100} = 0{,}35 = \frac{7}{20}.$$
Et $35\,\%$ de $80$ élèves, c'est $0{,}35 \times 80 = 28$ élèves.
:::

| Fraction | Décimal | Pourcentage |
|:---:|:---:|:---:|
| $\frac{1}{2}$ | $0{,}5$ | $50\,\%$ |
| $\frac{1}{4}$ | $0{,}25$ | $25\,\%$ |
| $\frac{3}{4}$ | $0{,}75$ | $75\,\%$ |
| $\frac{1}{5}$ | $0{,}2$ | $20\,\%$ |
| $\frac{1}{10}$ | $0{,}1$ | $10\,\%$ |

:::question Dans une classe de $25$ élèves, $8$ sont externes. Quel pourcentage cela fait-il ?
On cherche une fraction sur $100$ : $\dfrac{8}{25} = \dfrac{8 \times 4}{25 \times 4} = \dfrac{32}{100}$. Il y a $32\,\%$ d'externes.
:::`
      },
      {
        title: r`7. Toute fraction est-elle un nombre décimal ?`,
        content: r`Pour passer d'une fraction à une écriture décimale, on pose la division. Deux cas se produisent.

| Division | Ce qui se passe | Nature |
|:---|:---|:---|
| $3 \div 8 = 0{,}375$ | elle s'arrête | décimal |
| $1 \div 3 = 0{,}333\dots$ | le reste vaut toujours $1$ : elle ne s'arrête jamais | non décimal |

:::definition Nombre rationnel
Un nombre **rationnel** est égal au quotient de deux entiers, quelle que soit son écriture. Tout décimal est rationnel, mais l'inverse est faux : $\dfrac{1}{3}$ est rationnel et n'est pas décimal.
:::

:::propriete Reconnaître un décimal
Une fraction **irréductible** est un nombre décimal si et seulement si son dénominateur n'a pas d'autres facteurs premiers que $2$ et $5$.
:::

:::idee Pourquoi $2$ et $5$ ?
Un dénominateur comme $10$, $100$ ou $1\,000$ n'est fait que de facteurs $2$ et $5$, car $10 = 2 \times 5$.

Avec $8 = 2^3$, on complète par trois facteurs $5$ : $\dfrac{3}{8} = \dfrac{3 \times 125}{8 \times 125} = \dfrac{375}{1\,000}$. Avec un facteur $3$ au dénominateur, on ne peut jamais y arriver.
:::

:::exemple Il faut d'abord simplifier
$\dfrac{21}{12}$ semble avoir un « $3$ » gênant dans $12 = 2^2 \times 3$. Mais $\dfrac{21}{12} = \dfrac{7}{4} = 1{,}75$ : c'est un décimal.
:::

:::attention
$\dfrac{1}{3}$ n'est **pas égal** à $0{,}33$. Le nombre $0{,}33$ n'en est qu'une valeur approchée : $3 \times 0{,}33 = 0{,}99$, et non $1$.
:::

:::remarque Vocabulaire du programme de 2026
Le **quotient** est le résultat ou l'expression d'une division. Une **fraction** est le quotient de deux entiers. L'expression « écriture fractionnaire » reste courante et n'est pas fautive.
:::`
      },
      {
        title: r`8. Voie bac+5 : ensembles de nombres, intervalles, encadrements`,
        content: r`Cette partie vient du programme de seconde. Elle ne concerne que le concours de niveau bac+5.

<svg class="geo-svg-figure" viewBox="0 0 360 240" width="360" height="240" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cinq ensembles emboîtés : les entiers naturels (0, 7, 25) dans les entiers relatifs (−3, −12), dans les décimaux (0,5 ; −2,1), dans les rationnels (1/3 ; 5/7), dans les réels (racine de 2, pi)." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="4" y="4" width="352" height="232" rx="22" fill="var(--text-muted, #64748b)" fill-opacity=".07" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><text x="338" y="26" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="17" font-weight="700">ℝ</text><rect x="14" y="34" width="296" height="192" rx="22" fill="var(--fig-violet, #7c3aed)" fill-opacity=".07" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.8"/><text x="292" y="56" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-size="17" font-weight="700">ℚ</text><rect x="24" y="64" width="240" height="152" rx="22" fill="var(--fig-bleu, #2563eb)" fill-opacity=".07" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="246" y="86" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="17" font-weight="700">𝔻</text><rect x="34" y="94" width="184" height="112" rx="22" fill="var(--fig-vert, #047857)" fill-opacity=".07" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="200" y="116" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="17" font-weight="700">ℤ</text><rect x="44" y="124" width="126" height="72" rx="22" fill="var(--fig-orange, #b45309)" fill-opacity=".07" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><text x="152" y="146" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="17" font-weight="700">ℕ</text><text x="90" y="154" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="116" y="180" fill="var(--text-main, #0f172a)" text-anchor="middle">7</text><text x="70" y="180" fill="var(--text-main, #0f172a)" text-anchor="middle">25</text><text x="194" y="150" fill="var(--text-main, #0f172a)" text-anchor="middle">−3</text><text x="194" y="182" fill="var(--text-main, #0f172a)" text-anchor="middle">−12</text><text x="241" y="140" fill="var(--text-main, #0f172a)" text-anchor="middle">0,5</text><text x="241" y="180" fill="var(--text-main, #0f172a)" text-anchor="middle">−2,1</text><text x="287" y="150" fill="var(--text-main, #0f172a)" text-anchor="middle">1/3</text><text x="287" y="185" fill="var(--text-main, #0f172a)" text-anchor="middle">5/7</text><text x="333" y="130" fill="var(--text-main, #0f172a)" text-anchor="middle">√2</text><text x="333" y="170" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text></g></svg>

| Ensemble | Nom | Exemple nouveau |
|:---:|:---|:---|
| $\mathbb{N}$ | entiers naturels | |
| $\mathbb{Z}$ | entiers relatifs | $-3$ |
| $\mathbb{D}$ | décimaux | $0{,}5$ |
| $\mathbb{Q}$ | rationnels | $\frac{1}{3}$ |
| $\mathbb{R}$ | réels | $\sqrt{2}$, $\pi$ (**irrationnels**) |

Chaque ensemble est contenu dans le suivant : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$. Le symbole $\subset$ se lit « est inclus dans » et $\in$ se lit « appartient à ».

:::attention La nature dépend de la valeur, pas de l'écriture
$\dfrac{12}{4}$ s'écrit avec une fraction, mais c'est l'entier $3$. Donc $\dfrac{12}{4} \in \mathbb{N}$.
:::

:::definition Intervalles
Un **intervalle** regroupe tous les réels compris entre deux bornes.

• $[a ; b]$ : les réels $x$ tels que $a \leq x \leq b$ (bornes comprises).
• $]a ; b[$ : les réels $x$ tels que $a < x < b$ (bornes exclues).
• $[a ; +\infty[$ : les réels $x$ tels que $x \geq a$.
• $]-\infty ; b[$ : les réels $x$ tels que $x < b$.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 72" width="345" height="72" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée de 0 à 6 : l’intervalle de 1 compris à 4 exclu est tracé en rouge." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="10" y1="40" x2="328.8" y2="40" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="336,40 327.8,43.7 327.8,36.3" fill="var(--text-main, #0f172a)"/><line x1="50" y1="33" x2="50" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="50" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="92" y1="33" x2="92" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="92" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="134" y1="33" x2="134" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="134" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="176" y1="33" x2="176" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="176" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="218" y1="33" x2="218" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="218" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="260" y1="33" x2="260" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="260" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><line x1="302" y1="33" x2="302" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="302" y="64" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><line x1="92" y1="40" x2="218" y2="40" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><polyline points="99,29 92,29 92,50 99,50" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><polyline points="225,29 218,29 218,50 225,50" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><text x="155" y="20" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">[1 ; 4[</text></g></svg>

:::remarque Lire le crochet
Un crochet tourné vers le nombre l'inclut. Un crochet qui lui tourne le dos l'exclut. Du côté de l'infini, le crochet est toujours ouvert.
:::

:::definition Encadrement
Encadrer un réel $x$ à $10^{-n}$ près, c'est trouver un décimal $a$ à $n$ décimales tel que $a \leq x \leq a + 10^{-n}$. L'**amplitude** de l'encadrement est $10^{-n}$.
:::

:::exemple Encadrer $\sqrt{2}$ au centième
$\sqrt{2}$ est le nombre positif dont le carré vaut $2$. Or $1{,}41^2 = 1{,}988\,1$ est inférieur à $2$, et $1{,}42^2 = 2{,}016\,4$ est supérieur à $2$. Donc $1{,}41 < \sqrt{2} < 1{,}42$.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce qu'écrit l'élève | D'où vient l'erreur | La réponse juste |
|:---|:---|:---|
| $2{,}15 > 2{,}3$ car $15 > 3$ | Il lit la partie décimale comme un entier. | $2{,}15 < 2{,}30$ |
| $0{,}3 \times 0{,}2 = 0{,}6$ | Il applique à la virgule la règle de l'addition. | $0{,}06$ |
| $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ | Il additionne en haut et en bas. | $\frac{5}{6}$ |
| « Multiplier agrandit toujours. » | Il généralise ce qui est vrai avec $2$, $3$, $4$… | $8 \times 0{,}5 = 4$ |

:::exemple Rédiger une analyse
« L'élève compare $15$ et $3$ comme deux entiers. Il ne tient pas compte du rang des chiffres. Dans $2{,}3$, le $3$ désigne $3$ dixièmes, soit $30$ centièmes. On peut l'aider avec une droite graduée ou en écrivant $2{,}30$. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Ranger des nombres décimaux`,
        example: r`Ranger dans l'ordre croissant $2{,}3$ ; $2{,}15$ ; $2{,}305$ ; $2{,}09$.`,
        steps: [
          r`**Écrire autant de décimales partout.** $2{,}300$ ; $2{,}150$ ; $2{,}305$ ; $2{,}090$. Ajouter des zéros à la fin ne change pas la valeur.`,
          r`**Comparer les nombres de millièmes.** $2\,090 < 2\,150 < 2\,300 < 2\,305$.`,
          r`**Conclure.** $2{,}09 < 2{,}15 < 2{,}3 < 2{,}305$.`
        ]
      },
      {
        title: r`Méthode : Placer une fraction sur une droite graduée`,
        example: r`Placer $\dfrac{7}{3}$ sur une droite graduée.`,
        steps: [
          r`**Situer entre deux entiers.** $7 = 3 \times 2 + 1$, donc $\dfrac{7}{3} = 2 + \dfrac{1}{3}$. Le nombre est entre $2$ et $3$.`,
          r`**Partager l'unité.** On coupe le segment de $2$ à $3$ en $3$ parties égales.`,
          r`**Placer.** $\dfrac{7}{3}$ est à la première graduation après $2$.`,
          r`**Contrôler.** $7 \div 3 \approx 2{,}33$ : c'est bien un peu après $2$.`
        ]
      },
      {
        title: r`Méthode : Résoudre un problème avec une fraction du reste`,
        example: r`Un club dépense $\dfrac{2}{5}$ de son budget en matériel, puis $\dfrac{1}{3}$ **du reste** en déplacements. Quelle fraction du budget lui reste-t-il ?`,
        steps: [
          r`**Calculer le reste.** Après le matériel, il reste $1 - \dfrac{2}{5} = \dfrac{3}{5}$ du budget.`,
          r`**Prendre la fraction de ce reste.** Déplacements : $\dfrac{1}{3} \times \dfrac{3}{5} = \dfrac{1}{5}$ du budget.`,
          r`**Soustraire.** $\dfrac{3}{5} - \dfrac{1}{5} = \dfrac{2}{5}$.`,
          r`**Contrôler.** Avec un budget de $500$ € : $200$ € de matériel, il reste $300$ €, puis $100$ € de déplacements. Il reste $200$ €, soit $\dfrac{2}{5}$ de $500$ €.`
        ]
      },
      {
        title: r`Méthode : Démontrer que $\frac{1}{3}$ n'est pas décimal (voie bac+5)`,
        example: r`Démontrer qu'il n'existe aucun entier $a$ et aucun entier naturel $n$ tels que $\dfrac{1}{3} = \dfrac{a}{10^n}$.`,
        steps: [
          r`**Raisonner par l'absurde.** On suppose que $\dfrac{1}{3} = \dfrac{a}{10^n}$, et on cherche une contradiction.`,
          r`**Supprimer les fractions.** On multiplie les deux membres par $3 \times 10^n$ : $10^n = 3a$. Donc $10^n$ serait un multiple de $3$.`,
          r`**Tester la divisibilité.** $10^n$ s'écrit avec un $1$ suivi de $n$ zéros. La somme de ses chiffres est $1$, qui n'est pas un multiple de $3$. Donc $10^n$ n'est pas un multiple de $3$.`,
          r`**Conclure.** La supposition est fausse : $\dfrac{1}{3}$ n'est pas décimal. L'affichage $0{,}333\,333\,333$ de la calculatrice ne prouverait rien, car il ne montre que quelques chiffres.`
        ]
      }
    ],
    traps: [
      r`« $\frac{1}{3}$ **du reste** » n'est pas « $\frac{1}{3}$ du total » : il faut toujours dire de quoi on prend la fraction.`,
      r`$\frac{1}{3}$ n'est pas égal à $0{,}33$, qui n'en est qu'une valeur approchée.`,
      r`On n'additionne jamais les dénominateurs : ils disent la taille des parts, pas leur nombre.`,
      r`« Diviser donne plus petit » est faux pour un nombre positif divisé par un nombre compris entre $0$ et $1$ : $6 \div 0{,}5 = 12$.`,
      r`Avant d'appliquer le critère « seulement des $2$ et des $5$ », il faut rendre la fraction irréductible.`
    ],
    recap: [
      r`$\frac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$.`,
      r`On ne change pas une fraction en multipliant le numérateur et le dénominateur par un même nombre non nul.`,
      r`Pour additionner ou comparer : même dénominateur.`,
      r`Pour multiplier : numérateurs entre eux, dénominateurs entre eux.`,
      r`Diviser par une fraction, c'est multiplier par son inverse.`,
      r`$t\,\%$ de $N$ se calcule par $\frac{t}{100} \times N$.`,
      r`Une fraction irréductible est un décimal si son dénominateur n'a que des facteurs $2$ et $5$.`
    ],
    flashcards: [
      { q: r`À quelle condition une fraction irréductible est-elle un nombre décimal ?`, a: r`Son dénominateur n'a pas d'autres facteurs premiers que $2$ et $5$.` },
      { q: r`Quelle est l'écriture décimale de $\frac{7}{8}$ ?`, a: r`$0{,}875$.` },
      { q: r`Combien vaut $\frac{2}{3} \div \frac{4}{9}$ ?`, a: r`$\frac{2}{3} \times \frac{9}{4} = \frac{3}{2}$.` },
      { q: r`Écrire $35\,\%$ sous forme de fraction irréductible.`, a: r`$\frac{7}{20}$.` },
      { q: r`Quel est le plus grand : $2{,}15$ ou $2{,}3$ ?`, a: r`$2{,}3$, car $2{,}3 = 2{,}30$.` },
      { q: r`Combien vaut $0{,}3 \times 0{,}2$ ?`, a: r`$0{,}06$ : des dixièmes de dixièmes sont des centièmes.` },
      { q: r`Combien vaut $\frac{1}{2} + \frac{1}{3}$ ?`, a: r`$\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.` }
    ]
  };
})();

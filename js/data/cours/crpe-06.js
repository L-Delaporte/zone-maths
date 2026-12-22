/**
 * Cours crpe-06 : Notion de fonction, fonctions linéaires et affines. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const accent = String.fromCharCode(96);
  const code = (s) => accent + s + accent;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-06'] = {
    title: r`PE-06 : Notion de fonction, fonctions linéaires et affines`,
    domain: r`Organisation et gestion de données, fonctions`,
    intro: r`Une salle de sport propose deux tarifs : $8$ € la séance, ou un abonnement de $45$ € puis $5$ € la séance. Lequel choisir ? Cela dépend du nombre de séances.

**La question du chapitre :** comment décrire une grandeur qui **dépend** d'une autre, puis comparer deux situations ? L'outil s'appelle une **fonction**. On peut l'écrire avec une formule, un tableau ou une courbe. Tout l'art consiste à passer de l'une à l'autre.`,
    prerequis: [
      { id: 'crpe-04', pour: r`expressions littérales, équations et inéquations` },
      { id: 'crpe-05', pour: r`proportionnalité` },
      { id: 'crpe-03', pour: r`nombres relatifs, racine carrée` }
    ],
    objectives: [
      r`Utiliser les mots image et antécédent, et la notation $f(x)$.`,
      r`Passer d'une formule à un tableau de valeurs (à la main ou au tableur), puis à une courbe.`,
      r`Lire une image et des antécédents sur un graphique.`,
      r`Reconnaître et déterminer une fonction linéaire ou affine.`,
      r`Représenter la fonction carré ; résoudre graphiquement une équation ou une inéquation.`,
      r`Modéliser une situation et comparer deux offres.`
    ],
    keyPoints: [
      {
        title: r`1. Une fonction est une machine à nombres`,
        content: r`On entre un nombre, la machine applique une règle, un nouveau nombre sort. La même entrée donne toujours la même sortie.

<svg class="geo-svg-figure" viewBox="0 0 340 106" width="340" height="106" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Machine qui multiplie par 3 puis ajoute 1 : on entre 2, on obtient 6 puis 7. L’image de 2 est 7." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><text x="18" y="58" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18" font-weight="700">2</text><line x1="32" y1="52" x2="54.8" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="62,52 53.8,55.7 53.8,48.3" fill="var(--text-main, #0f172a)"/><rect x="66" y="30" width="76" height="44" rx="8" fill="var(--fig-bleu, #2563eb)" fill-opacity=".14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="104" y="57" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">× 3</text><line x1="146" y1="52" x2="178.8" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="186,52 177.8,55.7 177.8,48.3" fill="var(--text-main, #0f172a)"/><text x="166" y="42" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">6</text><rect x="190" y="30" width="76" height="44" rx="8" fill="var(--fig-bleu, #2563eb)" fill-opacity=".14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="228" y="57" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">+ 1</text><line x1="270" y1="52" x2="292.8" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="300,52 291.8,55.7 291.8,48.3" fill="var(--text-main, #0f172a)"/><text x="318" y="58" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="18" font-weight="700">7</text><text x="22" y="96" fill="var(--text-muted, #64748b)" text-anchor="middle">entrée</text><text x="312" y="96" fill="var(--text-muted, #64748b)" text-anchor="middle">sortie</text><text x="166" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">f : x ↦ 3x + 1</text></g></svg>

:::definition Fonction, image, antécédent
Une **fonction** $f$ associe à chaque nombre $x$ (parmi ceux que l'on peut entrer) **un seul** nombre, noté $f(x)$.

• $f(x)$ se lit « $f$ de $x$ » : c'est l'**image** de $x$ par $f$.
• Si $f(a) = b$, on dit que $a$ est **un antécédent** de $b$.
:::

La notation $f : x \mapsto 3x + 1$ se lit « la fonction $f$ qui à $x$ associe $3x + 1$ ».

:::exemple Avec $f(x) = 3x + 1$
• **Image de $2$** : on remplace $x$ par $2$. $f(2) = 3 \times 2 + 1 = 7$.
• **Antécédent de $16$** : on cherche $x$ tel que $3x + 1 = 16$. Donc $3x = 15$ et $x = 5$.
:::

:::attention
$f(2)$ n'est pas un produit. Ce n'est pas « $f$ fois $2$ », mais « le résultat de la machine quand on entre $2$ ».
:::

:::question Un nombre peut-il avoir plusieurs images ? Plusieurs antécédents ?
Il a au plus **une** image : la machine donne une seule réponse. En revanche, il peut avoir plusieurs antécédents, ou aucun. Avec $f(x) = x^2$, le nombre $9$ a deux antécédents : $3$ et $-3$.
:::`
      },
      {
        title: r`2. Formule, tableau, courbe : trois façons de voir`,
        content: r`Prenons $f(x) = 3x + 1$. La formule permet de remplir un **tableau de valeurs**.

| $x$ | $-1$ | $0$ | $1$ | $2$ |
|:---|:---:|:---:|:---:|:---:|
| $f(x)$ | $-2$ | $1$ | $4$ | $7$ |

:::definition Courbe représentative
La **courbe** de $f$ est l'ensemble des points de coordonnées $(x ; f(x))$. L'entrée $x$ se lit sur l'axe horizontal (abscisses), la sortie $f(x)$ sur l'axe vertical (ordonnées).
:::

:::exemple
$f(2) = 7$, donc le point $(2 ; 7)$ est sur la courbe. Le point $(2 ; 5)$ n'y est pas.
:::

**Au tableur**, on écrit les valeurs de $x$ dans la colonne A et la formule dans la colonne B.

| | A | B |
|:---:|:---:|:---:|
| **1** | $x$ | $f(x)$ |
| **2** | $-1$ | ` + code("=3*A2+1") + r` |
| **3** | $0$ | ` + code("=3*A3+1") + r` |
| **4** | $1$ | ` + code("=3*A4+1") + r` |

:::methode Recopier une formule vers le bas
• Une formule commence toujours par le signe ` + code("=") + r`. La multiplication s'écrit ` + code("*") + r`.
• On écrit la formule en B2, puis on l'étire vers le bas. A2 devient A3, puis A4 : le tableur **adapte** la ligne.
• Pour bloquer une cellule, on ajoute des signes dollar. ` + code("$D$1") + r` reste ` + code("$D$1") + r` partout.
:::

:::exemple Pourquoi bloquer une cellule ?
Le prix d'une séance est écrit en D1, les nombres de séances en A2, A3, etc. En B2, on écrit ` + code("=A2*$D$1") + r`. En étirant, on obtient ` + code("=A3*$D$1") + r` : le nombre de séances change, le prix reste le même.
:::`
      },
      {
        title: r`3. Lire un graphique`,
        content: r`Une courbe se lit dans deux sens. Il faut savoir de quel axe on part.

<svg class="geo-svg-figure" viewBox="0 0 330 240" width="330" height="240" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d’une fonction. Depuis 3 sur l’axe horizontal, on monte jusqu’à la courbe puis on lit 2 sur l’axe vertical. La droite horizontale à la hauteur 2 coupe la courbe aux abscisses −1 et 3." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="26" y1="206" x2="26" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="68" y1="206" x2="68" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="110" y1="206" x2="110" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="152" y1="206" x2="152" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="194" y1="206" x2="194" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="236" y1="206" x2="236" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="278" y1="206" x2="278" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="206" x2="278" y2="206" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="170" x2="278" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="134" x2="278" y2="134" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="98" x2="278" y2="98" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="62" x2="278" y2="62" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="26" y1="26" x2="278" y2="26" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="20" y1="206" x2="284.8" y2="206" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="292,206 283.8,209.7 283.8,202.3" fill="var(--text-main, #0f172a)"/><line x1="110" y1="212" x2="110" y2="19.2" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="110,12 113.7,20.2 106.3,20.2" fill="var(--text-main, #0f172a)"/><text x="26" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−2</text><text x="68" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−1</text><text x="152" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text><text x="194" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">2</text><text x="236" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">3</text><text x="278" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">4</text><text x="103" y="175" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">1</text><text x="103" y="139" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">2</text><text x="103" y="103" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">3</text><text x="103" y="67" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">4</text><text x="103" y="31" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">5</text><text x="103" y="223" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><polyline points="21.8,33 25.1,41.6 28.3,49.9 31.6,58 34.8,65.9 38.1,73.6 41.3,81 44.6,88.3 47.8,95.3 51.1,102.1 54.4,108.7 57.6,115.1 60.9,121.2 64.1,127.2 67.4,132.9 70.6,138.4 73.9,143.7 77.1,148.8 80.4,153.7 83.6,158.3 86.9,162.8 90.2,167 93.4,171 96.7,174.8 99.9,178.3 103.2,181.7 106.4,184.8 109.7,187.7 112.9,190.4 116.2,192.9 119.5,195.2 122.7,197.2 126,199.1 129.2,200.7 132.5,202.1 135.7,203.3 139,204.3 142.2,205 145.5,205.6 148.7,205.9 152,206 155.3,205.9 158.5,205.6 161.8,205 165,204.3 168.3,203.3 171.5,202.1 174.8,200.7 178,199.1 181.3,197.2 184.5,195.2 187.8,192.9 191.1,190.4 194.3,187.7 197.6,184.8 200.8,181.7 204.1,178.3 207.3,174.8 210.6,171 213.8,167 217.1,162.8 220.4,158.3 223.6,153.7 226.9,148.8 230.1,143.7 233.4,138.4 236.6,132.9 239.9,127.2 243.1,121.2 246.4,115.1 249.6,108.7 252.9,102.1 256.2,95.3 259.4,88.3 262.7,81 265.9,73.6 269.2,65.9 272.4,58 275.7,49.9 278.9,41.6 282.2,33" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="26" y1="134" x2="278" y2="134" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="236" y1="206" x2="236" y2="145.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><polygon points="236,138 239.7,146.2 232.3,146.2" fill="var(--fig-rouge, #dc2626)"/><line x1="236" y1="134" x2="120.2" y2="134" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><polygon points="113,134 121.2,130.3 121.2,137.7" fill="var(--fig-rouge, #dc2626)"/><line x1="68" y1="134" x2="68" y2="196.8" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><polygon points="68,204 64.3,195.8 71.7,195.8" fill="var(--fig-vert, #047857)"/><circle cx="236" cy="134" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="68" cy="134" r="4.5" fill="var(--fig-vert, #047857)"/><text x="173" y="126" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">image de 3 : 2</text></g></svg>

| On cherche | On part de | On arrive sur |
|:---|:---|:---|
| l'**image** de $a$ | $a$ sur l'axe horizontal | l'axe vertical |
| les **antécédents** de $b$ | $b$ sur l'axe vertical | l'axe horizontal |

:::exemple Sur la figure
• L'image de $3$ est $2$ : on monte depuis $3$, on rencontre la courbe à la hauteur $2$.
• Les antécédents de $2$ sont $-1$ et $3$ : la droite horizontale à la hauteur $2$ coupe la courbe en deux points.
:::

:::propriete Résoudre avec un graphique
• $f(x) = k$ : on cherche les antécédents de $k$.
• $f(x) = g(x)$ : on lit les **abscisses** des points communs aux deux courbes.
• $f(x) \leq g(x)$ : on lit les abscisses des points où la courbe de $f$ est au-dessous de celle de $g$, ou la touche.
:::

:::attention
Une lecture graphique donne en général des valeurs **approchées**. On vérifie par le calcul quand c'est possible.
:::`
      },
      {
        title: r`4. Les fonctions linéaires : la proportionnalité`,
        content: r`Des pommes coûtent $2{,}50$ € le kilogramme. Le prix de $x$ kg est $f(x) = 2{,}5x$.

:::definition Fonction linéaire
Une fonction **linéaire** s'écrit $f(x) = ax$, où $a$ est un nombre fixé. Elle traduit une situation de proportionnalité, de coefficient $a$.
:::

:::propriete Représentation
La courbe d'une fonction linéaire est une **droite qui passe par l'origine** du repère.
:::

:::exemple Trouver $a$ avec une seule valeur
$f$ est linéaire et $f(4) = 10$. Alors $4a = 10$, donc $a = 2{,}5$ et $f(x) = 2{,}5x$.
:::

:::idee Pourquoi la droite passe-t-elle par l'origine ?
$f(0) = a \times 0 = 0$. Zéro kilogramme de pommes coûte zéro euro.
:::`
      },
      {
        title: r`5. Les fonctions affines : un départ, puis un pas régulier`,
        content: r`Un taxi demande $4$ € au départ, puis $2$ € par kilomètre. Pour $x$ km, on paie $f(x) = 2x + 4$.

:::definition Fonction affine
Une fonction **affine** s'écrit $f(x) = ax + b$, où $a$ et $b$ sont deux nombres fixés. Sa courbe est une droite.

• $a$ est le **coefficient directeur** : quand $x$ augmente de $1$, $f(x)$ augmente de $a$ (ou diminue, si $a < 0$).
• $b$ est l'**ordonnée à l'origine** : $f(0) = b$. C'est là que la droite coupe l'axe vertical.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 262" width="330" height="262" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite d’équation y = 2x + 1. Elle coupe l’axe vertical en 1. Chaque fois que l’on avance de 1, on monte de 2." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="48" y1="242" x2="48" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="90" y1="242" x2="90" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="132" y1="242" x2="132" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="174" y1="242" x2="174" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="216" y1="242" x2="216" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="258" y1="242" x2="258" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="242" x2="258" y2="242" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="214" x2="258" y2="214" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="186" x2="258" y2="186" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="158" x2="258" y2="158" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="130" x2="258" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="102" x2="258" y2="102" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="74" x2="258" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="46" x2="258" y2="46" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="48" y1="18" x2="258" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="42" y1="214" x2="264.8" y2="214" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="272,214 263.8,217.7 263.8,210.3" fill="var(--text-main, #0f172a)"/><line x1="90" y1="248" x2="90" y2="11.2" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="90,4 93.7,12.2 86.3,12.2" fill="var(--text-main, #0f172a)"/><text x="48" y="231" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−1</text><text x="132" y="231" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text><text x="174" y="231" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">2</text><text x="216" y="231" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">3</text><text x="258" y="231" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">4</text><text x="83" y="247" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">−1</text><text x="83" y="191" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">1</text><text x="83" y="163" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">2</text><text x="83" y="135" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">3</text><text x="83" y="107" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">4</text><text x="83" y="79" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">5</text><text x="83" y="51" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">6</text><text x="83" y="23" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">7</text><text x="83" y="231" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><polyline points="60.6,225.2 62.6,222.5 64.7,219.7 66.7,217 68.8,214.3 70.8,211.6 72.9,208.8 74.9,206.1 77,203.4 79,200.6 81.1,197.9 83.1,195.2 85.2,192.4 87.2,189.7 89.3,187 91.3,184.3 93.4,181.5 95.4,178.8 97.5,176.1 99.5,173.3 101.6,170.6 103.6,167.9 105.6,165.1 107.7,162.4 109.7,159.7 111.8,157 113.8,154.2 115.9,151.5 117.9,148.8 120,146 122,143.3 124.1,140.6 126.1,137.8 128.2,135.1 130.2,132.4 132.3,129.6 134.3,126.9 136.4,124.2 138.4,121.5 140.5,118.7 142.5,116 144.5,113.3 146.6,110.5 148.6,107.8 150.7,105.1 152.7,102.3 154.8,99.6 156.8,96.9 158.9,94.2 160.9,91.4 163,88.7 165,86 167.1,83.2 169.1,80.5 171.2,77.8 173.2,75 175.3,72.3 177.3,69.6 179.4,66.9 181.4,64.1 183.5,61.4 185.5,58.7 187.5,55.9 189.6,53.2 191.6,50.5 193.7,47.8 195.7,45 197.8,42.3 199.8,39.6 201.9,36.8 203.9,34.1 206,31.4 208,28.6 210.1,25.9 212.1,23.2 214.2,20.5 216.2,17.7 218.3,15 220.3,12.3 222.4,9.5 224.4,6.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="90" y1="186" x2="132" y2="186" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><line x1="132" y1="186" x2="132" y2="130" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="132" y1="130" x2="174" y2="130" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><line x1="174" y1="130" x2="174" y2="74" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="174" y1="74" x2="216" y2="74" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><line x1="216" y1="74" x2="216" y2="18" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="90" cy="186" r="5" fill="var(--fig-vert, #047857)"/><text x="153" y="146" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">+ 1</text><text x="192" y="107" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">+ 2</text><text x="228" y="58" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-weight="700">f(x) = 2x + 1</text><text x="50" y="176" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">b = 1</text></g></svg>

:::exemple Lire une droite
Sur la figure, la droite coupe l'axe vertical en $1$ : $b = 1$. Quand on avance de $1$, on monte de $2$ : $a = 2$. Donc $f(x) = 2x + 1$.
:::

:::propriete Calculer $a$ et $b$ avec deux valeurs
Si $x_1 \neq x_2$ :
$$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}, \quad \text{puis} \quad b = f(x_1) - a x_1.$$
:::

:::idee D'où vient cette formule ?
C'est un prix par kilomètre. Si $3$ km de plus coûtent $6$ € de plus, chaque kilomètre coûte $6 \div 3 = 2$ €. On divise « ce qu'on monte » par « ce dont on avance ».
:::

:::question Toute droite représente-t-elle une situation de proportionnalité ?
Non. Il faut qu'elle passe par l'origine, donc que $b = 0$. Le taxi n'est pas proportionnel : il y a $4$ € à payer dès le départ.
:::`
      },
      {
        title: r`6. La fonction carré : une courbe qui n'est pas une droite`,
        content: r`L'aire d'un carré de côté $x$ est $x^2$. La fonction $f : x \mapsto x^2$ s'appelle la **fonction carré**.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $x^2$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ |

<svg class="geo-svg-figure" viewBox="0 0 330 264" width="330" height="264" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction carré, parabole passant par l’origine. La droite horizontale à la hauteur 4 la coupe aux abscisses −2 et 2." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="45" y1="236" x2="45" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="85" y1="236" x2="85" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="125" y1="236" x2="125" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="165" y1="236" x2="165" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="205" y1="236" x2="205" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="245" y1="236" x2="245" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="285" y1="236" x2="285" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="236" x2="285" y2="236" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="214" x2="285" y2="214" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="192" x2="285" y2="192" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="170" x2="285" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="148" x2="285" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="126" x2="285" y2="126" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="104" x2="285" y2="104" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="82" x2="285" y2="82" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="60" x2="285" y2="60" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="45" y1="38" x2="285" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="39" y1="236" x2="291.8" y2="236" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="299,236 290.8,239.7 290.8,232.3" fill="var(--text-main, #0f172a)"/><line x1="165" y1="242" x2="165" y2="31.2" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="165,24 168.7,32.2 161.3,32.2" fill="var(--text-main, #0f172a)"/><text x="45" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−3</text><text x="85" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−2</text><text x="125" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">−1</text><text x="205" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1</text><text x="245" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">2</text><text x="285" y="253" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">3</text><text x="158" y="219" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">1</text><text x="158" y="197" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">2</text><text x="158" y="175" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">3</text><text x="158" y="153" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">4</text><text x="158" y="131" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">5</text><text x="158" y="109" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">6</text><text x="158" y="87" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">7</text><text x="158" y="65" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">8</text><text x="158" y="43" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">9</text><text x="158" y="253" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><line x1="37" y1="148" x2="301" y2="148" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="43,31.3 46.1,41.4 49.1,51.3 52.2,60.9 55.2,70.2 58.3,79.3 61.3,88.1 64.4,96.7 67.4,105 70.5,113.1 73.5,120.9 76.6,128.4 79.6,135.7 82.7,142.8 85.7,149.5 88.8,156.1 91.8,162.3 94.9,168.3 97.9,174.1 101,179.6 104,184.8 107.1,189.8 110.1,194.6 113.2,199 116.2,203.3 119.3,207.2 122.3,210.9 125.4,214.4 128.4,217.6 131.5,220.5 134.5,223.2 137.6,225.6 140.6,227.8 143.7,229.7 146.7,231.4 149.8,232.8 152.8,234 155.9,234.8 158.9,235.5 162,235.9 165,236 168.1,235.9 171.1,235.5 174.2,234.8 177.2,234 180.3,232.8 183.3,231.4 186.4,229.7 189.4,227.8 192.5,225.6 195.5,223.2 198.5,220.5 201.6,217.6 204.7,214.4 207.7,210.9 210.8,207.2 213.8,203.3 216.9,199 219.9,194.6 223,189.8 226,184.8 229.1,179.6 232.1,174.1 235.2,168.3 238.2,162.3 241.3,156.1 244.3,149.5 247.4,142.8 250.4,135.7 253.5,128.4 256.5,120.9 259.5,113.1 262.6,105 265.7,96.7 268.7,88.1 271.8,79.3 274.8,70.2 277.9,60.9 280.9,51.3 284,41.4 287,31.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="85" y1="148" x2="85" y2="236" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="245" y1="148" x2="245" y2="236" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="85" cy="148" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="245" cy="148" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="307" y="141" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">y = 4</text><text x="229" y="55.6" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">y = x²</text></g></svg>

:::propriete Courbe de la fonction carré
C'est une **parabole**. Elle est symétrique par rapport à l'axe vertical, car deux nombres opposés ont le même carré : $(-x)^2 = x^2$.
:::

:::propriete Résoudre $x^2 = a$
On coupe la parabole par la droite horizontale à la hauteur $a$.

• Si $a > 0$ : deux solutions, $\sqrt{a}$ et $-\sqrt{a}$.
• Si $a = 0$ : une seule solution, $0$.
• Si $a < 0$ : aucune solution, car un carré n'est jamais négatif.
:::

:::exemple Sur la figure
• $x^2 = 4$ a pour solutions $-2$ et $2$.
• $x^2 \leq 4$ correspond à la partie de la courbe située sous la droite rouge : les solutions sont les nombres compris entre $-2$ et $2$, soit $-2 \leq x \leq 2$.
:::

:::question Que lit-on pour $x^2 = 2$ ? Quelles sont les valeurs exactes ?
On lit environ $1{,}4$ et $-1{,}4$. Les valeurs exactes sont $\sqrt{2}$ et $-\sqrt{2}$.
:::`
      },
      {
        title: r`7. Modéliser : comparer deux tarifs`,
        content: r`Revenons à la salle de sport. Pour $x$ séances :

• tarif A, $8$ € la séance : $A(x) = 8x$ ;
• tarif B, $45$ € puis $5$ € la séance : $B(x) = 5x + 45$.

<svg class="geo-svg-figure" viewBox="0 0 345 260" width="345" height="260" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux droites : le tarif A, 8 euros par séance, part de zéro ; le tarif B part de 45 euros. Elles se coupent pour 15 séances et 120 euros." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="50" y1="216" x2="50" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="105" y1="216" x2="105" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="160" y1="216" x2="160" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="215" y1="216" x2="215" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="270" y1="216" x2="270" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="325" y1="216" x2="325" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="216" x2="325" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="176" x2="325" y2="176" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="136" x2="325" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="96" x2="325" y2="96" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="56" x2="325" y2="56" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="50" y1="16" x2="325" y2="16" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><line x1="44" y1="216" x2="331.8" y2="216" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="339,216 330.8,219.7 330.8,212.3" fill="var(--text-main, #0f172a)"/><line x1="50" y1="222" x2="50" y2="9.2" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="50,2 53.7,10.2 46.3,10.2" fill="var(--text-main, #0f172a)"/><text x="105" y="233" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">5</text><text x="160" y="233" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">10</text><text x="215" y="233" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">15</text><text x="270" y="233" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">20</text><text x="325" y="233" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">25</text><text x="43" y="181" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">40</text><text x="43" y="141" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">80</text><text x="43" y="101" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">120</text><text x="43" y="61" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">160</text><text x="43" y="21" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">200</text><text x="43" y="233" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><polyline points="50,216 325,16" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><polyline points="50,171 325,46" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2.6" stroke-linejoin="round"/><line x1="215" y1="216" x2="215" y2="96" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="215" cy="96" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="272.2" y="34" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="17" font-weight="700">A</text><text x="297.5" y="78" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="17" font-weight="700">B</text><text x="207" y="80" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-weight="700">15 séances, 120 €</text><text x="187.5" y="252" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13">nombre de séances</text><text x="66" y="14" fill="var(--text-muted, #64748b)" text-anchor="start" font-size="13">prix (€)</text></g></svg>

:::exemple Lire la figure
Les droites se coupent pour $x = 15$ : à $15$ séances, les deux tarifs coûtent $120$ €. Avant, la droite de A est en dessous : A est moins cher. Après, c'est B.
:::

:::idee Un raisonnement sans calcul littéral
B coûte $45$ € de plus au départ, mais fait gagner $3$ € par séance. Il faut $45 \div 3 = 15$ séances pour compenser l'abonnement.
:::

:::remarque Points ou droite ?
On ne fait pas $2{,}7$ séances. En toute rigueur, seuls les points d'abscisse entière ont un sens. La droite aide à voir ; la réponse doit rester un nombre entier de séances.
:::`
      },
      {
        title: r`8. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| Il inverse image et antécédent sur un graphique. | Il part du mauvais axe. | Faire tracer les flèches, avec leur sens. |
| « C'est une droite, donc c'est proportionnel. » | Il oublie la condition « passe par l'origine ». | Tester $x = 0$. |
| « $f(3)$, c'est $f$ fois $3$. » | Il lit les parenthèses comme un produit. | Revenir à la machine : « j'entre $3$ ». |
| « $x^2 = 9$ donc $x = 3$. » | Il oublie la solution négative. | Couper la parabole par une horizontale. |
| Il relie les points de la parabole à la règle. | Il croit que toute courbe est faite de segments. | Calculer l'image de $0{,}5$ et placer le point. |

:::exemple Rédiger une analyse
« L'élève pense que toute droite traduit une proportionnalité. Or, pour le taxi, $0$ km coûte $4$ €, et le prix de $10$ km n'est pas le double du prix de $5$ km. La droite ne passe pas par l'origine. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Déterminer une fonction affine avec deux valeurs`,
        example: r`$f$ est affine, $f(2) = 7$ et $f(5) = 16$. Déterminer $f(x)$.`,
        steps: [
          r`**Calculer $a$.** De $2$ à $5$, on avance de $3$ ; de $7$ à $16$, on monte de $9$. Donc $a = \dfrac{16 - 7}{5 - 2} = 3$.`,
          r`**Calculer $b$.** $f(2) = 3 \times 2 + b = 7$, donc $b = 1$.`,
          r`**Conclure.** $f(x) = 3x + 1$.`,
          r`**Contrôler.** $f(5) = 3 \times 5 + 1 = 16$.`
        ]
      },
      {
        title: r`Méthode : Résoudre graphiquement avec la fonction carré`,
        example: r`À l'aide de la courbe de la fonction carré, résoudre $x^2 = 9$, puis $x^2 = -1$.`,
        steps: [
          r`**Tracer l'horizontale à la hauteur $9$.** Elle coupe la courbe aux points d'abscisses $-3$ et $3$.`,
          r`**Contrôler.** $(-3)^2 = 9$ et $3^2 = 9$.`,
          r`**Tracer l'horizontale à la hauteur $-1$.** Elle passe sous la courbe : aucun point commun.`,
          r`**Conclure.** $x^2 = 9$ a deux solutions, $-3$ et $3$. $x^2 = -1$ n'en a aucune.`
        ]
      },
      {
        title: r`Méthode : Comparer deux tarifs`,
        example: r`Tarif A : $8$ € la séance. Tarif B : $45$ € d'abonnement, puis $5$ € la séance. À partir de combien de séances B est-il plus avantageux ?`,
        steps: [
          r`**Modéliser.** Pour $x$ séances : $A(x) = 8x$ et $B(x) = 5x + 45$.`,
          r`**Traduire la question.** On cherche $x$ tel que $5x + 45 < 8x$.`,
          r`**Résoudre.** $45 < 3x$, donc $x > 15$.`,
          r`**Conclure.** B est plus avantageux à partir de $16$ séances. Pour $15$ séances, les deux tarifs coûtent $120$ €.`
        ]
      },
      {
        title: r`Méthode : Écrire une formule de tableur`,
        example: r`Dans la colonne A figurent des longueurs $x$ (A2, A3, etc.). On veut en colonne B l'aire d'un rectangle de longueur $x$ et de largeur $x - 2$. Quelle formule écrire en B2 ?`,
        steps: [
          r`**Écrire l'expression.** L'aire est $x(x - 2)$.`,
          r`**Remplacer $x$ par la cellule.** $x$ est en A2 : la formule est ` + code("=A2*(A2-2)") + r`.`,
          r`**Étirer.** En B3, on lit ` + code("=A3*(A3-2)") + r`. Aucun dollar n'est nécessaire, car $x$ doit changer de ligne en ligne.`,
          r`**Contrôler.** Si A2 contient $5$, B2 affiche $5 \times 3 = 15$.`
        ]
      }
    ],
    traps: [
      r`Un nombre a une seule image, mais peut avoir plusieurs antécédents ou aucun.`,
      r`Une fonction affine avec $b \neq 0$ ne traduit pas une situation de proportionnalité.`,
      r`Il faut lire les graduations des axes : elles ne vont pas toujours de $1$ en $1$.`,
      r`Les solutions d'une équation se lisent sur l'axe horizontal, pas sur l'axe vertical.`,
      r`Au tableur, une formule sans le signe « égal » au début est affichée comme un texte.`,
      r`« À partir de combien » attend un nombre entier : pour $x > 15$, la réponse est $16$.`
    ],
    recap: [
      r`$f(a) = b$ : $b$ est l'image de $a$, et $a$ est un antécédent de $b$.`,
      r`Un point $(x ; y)$ est sur la courbe de $f$ si et seulement si $y = f(x)$.`,
      r`Linéaire : $f(x) = ax$, droite passant par l'origine, proportionnalité.`,
      r`Affine : $f(x) = ax + b$, droite de coefficient directeur $a$ et d'ordonnée à l'origine $b$.`,
      r`$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}$.`,
      r`La courbe de $x \mapsto x^2$ est une parabole symétrique par rapport à l'axe vertical.`,
      r`Pour $a > 0$, $x^2 = a$ a deux solutions : $\sqrt{a}$ et $-\sqrt{a}$.`
    ],
    flashcards: [
      { q: r`Quelle est la représentation graphique d'une fonction linéaire ?`, a: r`Une droite passant par l'origine.` },
      { q: r`$f(x) = -2x + 5$ : quelle est l'image de $3$ ?`, a: r`$-1$.` },
      { q: r`$f(x) = -2x + 5$ : quel est l'antécédent de $9$ ?`, a: r`$-2$, car $-2 \times (-2) + 5 = 9$.` },
      { q: r`Quel est le coefficient directeur de la droite passant par $(1 ; 4)$ et $(3 ; 10)$ ?`, a: r`$\frac{10 - 4}{3 - 1} = 3$.` },
      { q: r`Quels sont les antécédents de $25$ par la fonction carré ?`, a: r`$-5$ et $5$.` },
      { q: r`Quelle est la courbe de la fonction carré ?`, a: r`Une parabole, symétrique par rapport à l'axe des ordonnées.` },
      { q: r`Au tableur, à quoi sert le signe dollar dans ` + code("$D$1") + r` ?`, a: r`À bloquer la cellule : elle ne change pas quand on recopie la formule.` }
    ]
  };
})();

/**
 * Cours sante-04 : fonction exponentielle, croissance et décroissance. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-04'] = {
    title: 'PS-04 : Fonction exponentielle : croissance et décroissance',
    domain: 'Fonctions et suites',
    intro: r`Une population de bactéries double toutes les 20 minutes. La concentration d'un médicament baisse d'un quart toutes les heures. Dans les deux cas, on **multiplie** par le même nombre à chaque intervalle de temps.

**La question du chapitre :** quelle fonction décrit une grandeur qui se multiplie ainsi au cours du temps, à tout instant et pas seulement heure par heure ? C'est la fonction exponentielle.`,
    prerequis: [{ id: 'sante-03', pour: 'coefficient multiplicateur' }, { id: 'sante-01', pour: 'règles de calcul sur les puissances' }],
    objectives: [
      'Calculer avec les propriétés de l\'exponentielle.',
      r`Décrire une fonction $t \mapsto Ae^{kt}$ : valeur de départ, sens de variation, limite.`,
      'Modéliser une croissance bactérienne ou l\'élimination d\'un médicament.',
      'Résoudre une équation ou une inéquation entre deux exponentielles.'
    ],
    keyPoints: [
      {
        title: '1. La fonction exponentielle et ses règles de calcul',
        content: r`:::definition
La **fonction exponentielle** est l'unique fonction $f$ dérivable sur $\mathbb{R}$ telle que
$$f' = f \quad \text{et} \quad f(0) = 1.$$
On note $f(x) = e^{x}$. En particulier $e^{0} = 1$ et $e^{1} = e \approx 2{,}718$.
:::

:::idee
$e^{x}$ se calcule comme une puissance : l'exposant peut être n'importe quel nombre réel, même négatif ou décimal.
:::

:::propriete Règles de calcul
Pour tous réels $a$ et $b$, et tout entier $n$ :
• $e^{a} \times e^{b} = e^{a+b}$ ;
• $e^{-a} = \dfrac{1}{e^{a}}$ ;
• $\dfrac{e^{a}}{e^{b}} = e^{a-b}$ ;
• $(e^{a})^{n} = e^{na}$.
:::

:::exemple
$$\frac{e^{3} \times e^{-1}}{e^{-2}} = \frac{e^{2}}{e^{-2}} = e^{2-(-2)} = e^{4}.$$
:::

:::attention
$e^{a+b}$ est un **produit**, pas une somme : $e^{1+1} = e^{2} \approx 7{,}39$, alors que $e^{1} + e^{1} \approx 5{,}44$.
:::

:::question Simplifier $(e^{2t})^{3} \times e^{-t}$.
$(e^{2t})^{3} = e^{6t}$, puis $e^{6t} \times e^{-t} = e^{5t}$.
:::`
      },
      {
        title: '2. La courbe : toujours positive, toujours croissante',
        content: r`:::theoreme
• $e^{x} > 0$ pour tout réel $x$.
• La fonction exponentielle est **strictement croissante** sur $\mathbb{R}$.
• $\displaystyle\lim_{x \to -\infty} e^{x} = 0$ et $\displaystyle\lim_{x \to +\infty} e^{x} = +\infty$.
:::

:::demonstration des deux premiers points
1. $e^{x} \times e^{-x} = e^{0} = 1$, donc $e^{x}$ n'est jamais nul.
2. $e^{x} = \left(e^{x/2}\right)^{2}$ est un carré, donc il est positif. Comme il n'est pas nul, $e^{x} > 0$.
3. La dérivée de $e^{x}$ est $e^{x}$, strictement positive. La fonction est donc strictement croissante.
:::

:::exemple
L'équation $e^{x} = -2$ n'a pas de solution : une exponentielle est toujours strictement positive.
:::`
      },
      {
        title: r`3. Les fonctions $t \mapsto Ae^{kt}$`,
        content: r`Ce sont les fonctions des modèles de santé. Le nombre $A$ donne le départ, le nombre $k$ donne le rythme.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes partant du même point de départ A égal 2. L'une, avec k positif, monte de plus en plus vite. L'autre, avec k négatif, descend et se rapproche de l'axe horizontal sans le toucher." xmlns="http://www.w3.org/2000/svg"><line x1="48" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="210" x2="48" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M48,8 L44.7,15.3 L51.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="106.8" y1="210" x2="106.8" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="106.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="165.5" y1="210" x2="165.5" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="165.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="224.3" y1="210" x2="224.3" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="224.3" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="283" y1="210" x2="283" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="283" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="341.8" y1="210" x2="341.8" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="341.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="400.5" y1="210" x2="400.5" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="400.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="43" y1="176.5" x2="48" y2="176.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="181" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="43" y1="143.1" x2="48" y2="143.1" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="147.6" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="43" y1="109.6" x2="48" y2="109.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="114.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="43" y1="76.2" x2="48" y2="76.2" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="80.7" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="43" y1="42.7" x2="48" y2="42.7" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="47.2" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">t</text><text x="58" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">f(t)</text><path d="M48,176.5 L53.5,175.6 L59,174.6 L64.4,173.6 L69.9,172.6 L75.4,171.5 L80.9,170.4 L86.4,169.3 L91.9,168.1 L97.4,167 L102.8,165.7 L108.3,164.5 L113.8,163.2 L119.3,161.9 L124.8,160.5 L130.3,159.1 L135.7,157.6 L141.2,156.2 L146.7,154.6 L152.2,153 L157.7,151.4 L163.1,149.8 L168.6,148.1 L174.1,146.3 L179.6,144.5 L185.1,142.6 L190.6,140.7 L196,138.8 L201.5,136.7 L207,134.6 L212.5,132.5 L218,130.3 L223.5,128 L228.9,125.7 L234.4,123.3 L239.9,120.9 L245.4,118.3 L250.9,115.7 L256.4,113.1 L261.8,110.3 L267.3,107.5 L272.8,104.6 L278.3,101.6 L283.8,98.5 L289.3,95.3 L294.8,92.1 L300.2,88.7 L305.7,85.3 L311.2,81.7 L316.7,78.1 L322.2,74.3 L327.7,70.5 L333.1,66.5 L338.6,62.4 L344.1,58.3 L349.6,53.9 L355.1,49.5 L360.5,45 L366,40.3 L371.5,35.5 L377,30.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" stroke-linejoin="round"/><path d="M48,176.5 L54.1,178.2 L60.1,179.8 L66.2,181.3 L72.3,182.8 L78.4,184.2 L84.4,185.5 L90.5,186.7 L96.6,187.9 L102.6,189 L108.7,190 L114.8,191 L120.9,192 L126.9,192.9 L133,193.8 L139.1,194.6 L145.1,195.4 L151.2,196.1 L157.3,196.8 L163.3,197.5 L169.4,198.1 L175.5,198.7 L181.6,199.3 L187.6,199.8 L193.7,200.3 L199.8,200.8 L205.8,201.3 L211.9,201.7 L218,202.1 L224.1,202.5 L230.1,202.9 L236.2,203.3 L242.3,203.6 L248.3,203.9 L254.4,204.2 L260.5,204.5 L266.6,204.8 L272.6,205.1 L278.7,205.3 L284.8,205.5 L290.8,205.8 L296.9,206 L303,206.2 L309,206.4 L315.1,206.6 L321.2,206.7 L327.3,206.9 L333.3,207 L339.4,207.2 L345.5,207.3 L351.5,207.5 L357.6,207.6 L363.7,207.7 L369.8,207.8 L375.8,207.9 L381.9,208 L388,208.1 L394,208.2 L400.1,208.3 L406.2,208.4 L412.3,208.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="176.5" r="4.5" fill="var(--text-main, #0f172a)"/><text x="247.8" y="66.1" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">croissance, k > 0</text><text x="288.9" y="181.6" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">décroissance, k < 0</text><text x="56.8" y="154.8" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">départ A = 2</text></svg>

:::propriete Pour $A > 0$ et $f(t) = Ae^{kt}$
• **Départ** : $f(0) = A$, car $e^{0} = 1$.
• **Si $k > 0$** : $f$ est croissante et tend vers $+\infty$ quand $t \to +\infty$.
• **Si $k < 0$** : $f$ est décroissante et tend vers $0$ quand $t \to +\infty$.
:::

:::propriete Facteur multiplicateur
Pendant une durée $h$, la grandeur est toujours multipliée par le même nombre $e^{kh}$ :
$$f(t + h) = Ae^{kt + kh} = f(t) \times e^{kh}.$$
:::

:::exemple
$C(t) = 5e^{-0{,}2t}$ (en mg/L, $t$ en heures). Au départ, $C(0) = 5$ mg/L. Chaque heure, la concentration est multipliée par $e^{-0{,}2} \approx 0{,}819$. Elle baisse donc d'environ $18{,}1$ % par heure.
:::

:::attention
Le nombre $0{,}2$ n'est pas « une baisse de $20$ % par heure ». La baisse horaire est $1 - e^{-0{,}2} \approx 0{,}181$.
:::

:::question Une concentration $C_0e^{-kt}$ s'annule-t-elle un jour, selon ce modèle ?
Non, car une exponentielle n'est jamais nulle. La concentration tend vers $0$ : elle devient aussi petite qu'on veut, puis négligeable.
:::`
      },
      {
        title: '4. Deux modèles : la croissance et l\'élimination',
        content: r`:::idee
Plus il y a de bactéries, plus il en naît. Plus il y a de médicament dans le sang, plus l'organisme en élimine. La vitesse est **proportionnelle** à la quantité présente.
:::

:::propriete
• **Croissance bactérienne** : $N'(t) = kN(t)$, d'où $N(t) = N_0e^{kt}$ avec $k > 0$.
• **Élimination d'un médicament** : $C'(t) = -kC(t)$, d'où $C(t) = C_0e^{-kt}$ avec $k > 0$.
:::

:::exemple Vérifier que le modèle convient
Si $C(t) = C_0e^{-kt}$, alors $C'(t) = C_0 \times (-k)e^{-kt} = -kC(t)$, et $C(0) = C_0$.
:::

:::exemple Deux injections
Une injection porte la concentration à $20$ mg/L, puis $C(t) = 20e^{-0{,}25t}$. On refait la même injection au bout de $8$ h.
• Il reste de la première $20e^{-2} \approx 2{,}7$ mg/L.
• La seconde ajoute $20$ mg/L. La concentration devient environ $22{,}7$ mg/L.
:::

:::remarque Limite du modèle
Une population réelle ne grandit pas indéfiniment : la nourriture et la place manquent. Le modèle $N_0e^{kt}$ décrit bien le début de la croissance.
:::`
      },
      {
        title: '5. Équations et inéquations',
        content: r`Comme l'exponentielle est strictement croissante, comparer deux exponentielles revient à comparer leurs exposants.

:::propriete
Pour tous réels $a$ et $b$ :
$$\begin{aligned} e^{a} = e^{b} &\iff a = b, \\ e^{a} < e^{b} &\iff a < b. \end{aligned}$$
:::

:::exemple Une équation
$e^{2x-1} = e^{x+3} \iff 2x - 1 = x + 3 \iff x = 4$.
:::

:::exemple Une inéquation
$e^{-0{,}5t} \leq e^{-3} \iff -0{,}5t \leq -3 \iff t \geq 6$. On a divisé par $-0{,}5$, qui est négatif : **le sens change**.
:::

:::question Comment résoudre $e^{x} = 1$ ?
On écrit $1$ comme une exponentielle : $1 = e^{0}$. Donc $e^{x} = e^{0}$, et $x = 0$. Pour $e^{x} = 5$, il faudra le logarithme (chapitre suivant).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer un modèle à partir de deux mesures',
        example: r`Une culture compte $2\,000$ bactéries à $t = 0$ et $16\,000$ à $t = 3$ h, selon $N(t) = N_0e^{kt}$. Combien en compte-t-elle à $t = 5$ h ?`,
        steps: [
          r`**Lire la valeur de départ.** $N_0 = N(0) = 2\,000$.`,
          r`**Utiliser la seconde mesure.** $2\,000\,e^{3k} = 16\,000$, donc $e^{3k} = 8$.`,
          r`**Trouver le facteur horaire.** $e^{3k} = (e^{k})^{3}$ et $8 = 2^{3}$, donc $e^{k} = 2$ : la population double chaque heure.`,
          r`**Calculer.** $N(5) = 2\,000 \times (e^{k})^{5} = 2\,000 \times 2^{5} = 64\,000$.`,
          r`**Contrôler.** À $3$ h : $2\,000 \times 2^{3} = 16\,000$. On retrouve la mesure.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation exponentielle',
        example: r`À partir de quand a-t-on $e^{-0{,}1t} \leq e^{-2}$ ?`,
        steps: [
          r`**Comparer les exposants.** L'exponentielle est strictement croissante, donc l'inéquation équivaut à $-0{,}1t \leq -2$.`,
          r`**Diviser par un nombre négatif.** Le sens change : $t \geq \dfrac{-2}{-0{,}1} = 20$.`,
          r`**Conclure.** C'est vrai à partir de $t = 20$. Contrôle : pour $t = 30$, $e^{-3} \leq e^{-2}$ est vrai.`
        ]
      },
      {
        title: r`Méthode : Traduire $e^{-kt}$ en pourcentage de baisse`,
        example: r`$C(t) = 30e^{-0{,}4t}$ (en mg/L, $t$ en heures). De quel pourcentage la concentration baisse-t-elle chaque heure ?`,
        steps: [
          r`**Écrire le facteur horaire.** $C(t+1) = C(t) \times e^{-0{,}4}$.`,
          r`**Calculer.** $e^{-0{,}4} \approx 0{,}670$.`,
          r`**Revenir au taux.** $0{,}670 - 1 = -0{,}330$.`,
          r`**Conclure.** La baisse est d'environ $33$ % par heure (et non $40$ %).`
        ]
      }
    ],
    traps: [
      r`Écrire $e^{a+b} = e^{a} + e^{b}$ : c'est un produit.`,
      r`Écrire $(e^{a})^{2} = e^{a^{2}}$ : c'est $e^{2a}$.`,
      r`Confondre $e^{-2t}$, toujours positif, et $-e^{2t}$, toujours négatif.`,
      r`Lire $e^{-0{,}3t}$ comme « $30$ % de baisse par heure » : la baisse est $1 - e^{-0{,}3} \approx 25{,}9$ %.`,
      r`Oublier de changer le sens d'une inéquation quand on divise par un nombre négatif.`
    ],
    recap: [
      r`$e^{a+b} = e^{a}e^{b}$, $e^{-a} = \dfrac{1}{e^{a}}$, $(e^{a})^{n} = e^{na}$ et $e^{0} = 1$.`,
      r`$e^{x} > 0$ pour tout $x$, et l'exponentielle est strictement croissante.`,
      r`$t \mapsto Ae^{kt}$ avec $A > 0$ : croissante si $k > 0$, décroissante vers $0$ si $k < 0$.`,
      r`Sur une durée $h$, la grandeur est multipliée par $e^{kh}$.`,
      r`Croissance : $N_0e^{kt}$. Élimination : $C_0e^{-kt}$.`,
      r`$e^{a} = e^{b} \iff a = b$ et $e^{a} < e^{b} \iff a < b$.`
    ],
    flashcards: [
      { q: r`Simplifier $e^{a} \times e^{b}$.`, a: r`$e^{a+b}$.` },
      { q: r`Simplifier $\dfrac{1}{e^{x}}$.`, a: r`$e^{-x}$.` },
      { q: r`Sens de variation de $t \mapsto 3e^{-0{,}5t}$ ?`, a: r`Strictement décroissante, car $3 > 0$ et $-0{,}5 < 0$.` },
      { q: r`Limite de $e^{-t}$ quand $t \to +\infty$ ?`, a: r`$0$.` },
      { q: r`Par combien $N_0e^{kt}$ est-il multiplié en une heure ?`, a: r`Par $e^{k}$.` },
      { q: r`L'équation $e^{x} = -1$ a-t-elle une solution ?`, a: r`Non : $e^{x} > 0$ pour tout $x$.` }
    ]
  };
})();

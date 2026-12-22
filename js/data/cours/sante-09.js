/**
 * Cours sante-09 : variables aléatoires et loi binomiale. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-09'] = {
    title: 'PS-09 : Variables aléatoires et loi binomiale',
    domain: 'Probabilités et statistiques',
    intro: r`Un traitement guérit chaque patient avec une probabilité de 0,7. On traite 10 patients. Combien de guérisons peut-on attendre ? Et est-il surprenant d'en observer seulement 4 ?

**La question du chapitre :** comment prévoir le nombre de succès quand on répète plusieurs fois la même expérience ? La loi binomiale donne la probabilité de chaque résultat.`,
    prerequis: [{ id: 'sante-08', pour: 'indépendance, événement contraire' }, { id: 'sante-05', pour: 'logarithme, pour les tailles d\'échantillon' }],
    objectives: [
      'Calculer l\'espérance, la variance et l\'écart type d\'une variable aléatoire.',
      'Reconnaître une loi binomiale et en donner les paramètres.',
      r`Calculer $P(X = k)$, $P(X \leq k)$ et $P(X \geq 1)$.`,
      'Déterminer une taille d\'échantillon minimale.'
    ],
    keyPoints: [
      {
        title: '1. Variable aléatoire et espérance',
        content: r`:::definition
Une **variable aléatoire** $X$ associe un nombre à chaque résultat d'une expérience au hasard. Sa **loi** est la liste des valeurs possibles $x_i$ avec leurs probabilités $p_i$. La somme des $p_i$ vaut $1$.
:::

:::exemple
$X$ est le nombre de consultations d'un patient dans le mois :

| $x_i$ | $0$ | $1$ | $2$ |
|:---|:---:|:---:|:---:|
| $P(X = x_i)$ | $0{,}5$ | $0{,}3$ | $0{,}2$ |
:::

:::definition Espérance
$$E(X) = p_1x_1 + p_2x_2 + \dots + p_kx_k.$$
C'est la moyenne à laquelle on s'attend sur un très grand nombre de répétitions.
:::

:::exemple Suite
$E(X) = 0 \times 0{,}5 + 1 \times 0{,}3 + 2 \times 0{,}2 = 0{,}7$ consultation par patient.
:::

:::question Un patient peut-il faire 0,7 consultation ?
Non. L'espérance est une moyenne : elle n'est pas forcément une valeur possible de $X$. Pour $1\,000$ patients, on attend environ $700$ consultations.
:::`
      },
      {
        title: '2. Variance et écart type : mesurer la dispersion',
        content: r`:::definition
La **variance** est l'espérance des carrés des écarts à la moyenne :
$$V(X) = E\big((X - E(X))^{2}\big).$$
L'**écart type** est sa racine carrée : $\sigma(X) = \sqrt{V(X)}$.
:::

:::propriete Formule pratique
$$V(X) = E(X^{2}) - E(X)^{2}.$$
Pour calculer $E(X^{2})$, on fait la moyenne des $x_i^{2}$ : $E(X^{2}) = \sum p_ix_i^{2}$.
:::

:::exemple
Pour les consultations : $E(X^{2}) = 0 + 1 \times 0{,}3 + 4 \times 0{,}2 = 1{,}1$. Donc $V(X) = 1{,}1 - 0{,}7^{2} = 0{,}61$ et $\sigma(X) = \sqrt{0{,}61} \approx 0{,}78$.
:::

:::propriete Changement d'échelle
Pour tous réels $a$ et $b$ : $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^{2}V(X)$.
:::

:::exemple Un coût
Chaque consultation coûte $30$ €, avec un forfait de $5$ €. Le coût $Y = 30X + 5$ a pour espérance $30 \times 0{,}7 + 5 = 26$ € et pour variance $900 \times 0{,}61 = 549$.
:::`
      },
      {
        title: '3. Reconnaître une loi binomiale',
        content: r`:::definition
• Une **épreuve de Bernoulli** a deux issues : le succès, de probabilité $p$, et l'échec, de probabilité $1 - p$.
• Un **schéma de Bernoulli** est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.
• Le nombre $X$ de succès suit alors la **loi binomiale** $\mathcal{B}(n ; p)$.
:::

:::exemple
On traite $10$ patients, indépendamment, et chacun guérit avec une probabilité $0{,}7$. Le nombre $X$ de guérisons suit la loi $\mathcal{B}(10 ; 0{,}7)$.
:::

:::contre-exemple Tirages sans remise
On choisit $3$ patients dans une chambre de $4$, dont $2$ sont diabétiques. Le premier choix change la composition du groupe restant : les épreuves ne sont pas indépendantes, la loi n'est pas binomiale.
:::

:::remarque
Si la population est très grande par rapport à l'échantillon, retirer quelques personnes ne change presque rien. La loi binomiale est alors une bonne approximation.
:::

:::question Un « succès » est-il toujours une bonne nouvelle ?
Non. Le succès est l'événement que l'on compte. Cela peut être un effet indésirable ou une infection.
:::`
      },
      {
        title: '4. Calculer avec la loi binomiale',
        content: r`:::idee
Pour obtenir exactement $2$ réactions sur $5$ personnes, il y a plusieurs ordres possibles. On calcule la probabilité d'un ordre, puis on multiplie par le nombre d'ordres.
:::

:::definition Coefficient binomial
$\dbinom{n}{k}$ est le nombre de façons de choisir la place des $k$ succès parmi $n$ épreuves. On le lit « $k$ parmi $n$ ».
:::

:::theoreme
Si $X$ suit $\mathcal{B}(n ; p)$, alors pour tout entier $k$ de $0$ à $n$ :
$$P(X = k) = \binom{n}{k}\,p^{k}(1 - p)^{n-k}.$$
De plus, $E(X) = np$, $V(X) = np(1-p)$ et $\sigma(X) = \sqrt{np(1-p)}$.
:::

:::demonstration de la formule
1. Un ordre précis avec $k$ succès et $n - k$ échecs a pour probabilité $p^{k}(1-p)^{n-k}$, car les épreuves sont indépendantes.
2. Il y a $\dbinom{n}{k}$ ordres possibles, tous de même probabilité.
3. Ces ordres s'excluent l'un l'autre : on additionne, c'est-à-dire qu'on multiplie par $\dbinom{n}{k}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 240" width="440" height="240" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en barres de la loi binomiale de paramètres 10 et 0,7. Les barres sont presque nulles jusqu'à 3, montent jusqu'à un maximum d'environ 0,27 pour 7 succès, puis redescendent : 0,23 pour 8, 0,12 pour 9 et 0,03 pour 10. La barre de 4 succès vaut environ 0,037." xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="200" x2="432" y2="200" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,200 L428.7,196.7 L428.7,203.3 Z" fill="var(--text-main, #0f172a)"/><line x1="52" y1="200" x2="52" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M52,8 L48.7,15.3 L55.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="74.4" y1="200" x2="74.4" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="74.4" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="106.5" y1="200" x2="106.5" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="106.5" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="138.6" y1="200" x2="138.6" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="138.6" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="170.7" y1="200" x2="170.7" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="170.7" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="202.7" y1="200" x2="202.7" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="202.7" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="234.8" y1="200" x2="234.8" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="234.8" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="266.9" y1="200" x2="266.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="266.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="298.9" y1="200" x2="298.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="298.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><line x1="331" y1="200" x2="331" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="331" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="363.1" y1="200" x2="363.1" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="363.1" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">9</text><line x1="395.1" y1="200" x2="395.1" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="395.1" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="47" y1="145.6" x2="52" y2="145.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="150.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,1</text><line x1="47" y1="91.3" x2="52" y2="91.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="95.8" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><line x1="47" y1="36.9" x2="52" y2="36.9" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="41.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,3</text><text x="434" y="235" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">k</text><text x="62" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">P(X = k)</text><rect x="127.6" y="199.2" width="22" height="0.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="159.7" y="195.1" width="22" height="4.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="191.7" y="180" width="22" height="20" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="223.8" y="144" width="22" height="56" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="255.9" y="91.2" width="22" height="108.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="287.9" y="54.9" width="22" height="145.1" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><rect x="320" y="73" width="22" height="127" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="352.1" y="134.2" width="22" height="65.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="384.1" y="184.6" width="22" height="15.4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="298.9" y="46.9" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">E(X) = 7</text><text x="148.2" y="91.3" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">loi binomiale</text><text x="148.2" y="106.5" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">n = 10, p = 0,7</text><text x="202.7" y="173" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,037</text></svg>

:::exemple Le traitement de l'introduction
Pour $\mathcal{B}(10 ; 0{,}7)$ : $E(X) = 7$ et $\sigma(X) = \sqrt{2{,}1} \approx 1{,}45$. On trouve $P(X = 4) \approx 0{,}037$ : observer $4$ guérisons est rare, mais pas impossible.
:::

:::remarque Pour calculer les coefficients
• $\dbinom{n}{0} = 1$, $\dbinom{n}{1} = n$ et $\dbinom{n}{k} = \dbinom{n}{n-k}$.
• Relation de Pascal : $\dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n+1}{k+1}$.
• Par exemple, $\dbinom{5}{2} = \dfrac{5 \times 4}{2} = 10$.
:::

:::question Pourquoi $P(X \leq 8) = 1 - P(X = 9) - P(X = 10)$ quand $n = 10$ ?
Le contraire de « au plus $8$ succès » est « $9$ ou $10$ succès ». Calculer deux termes est plus rapide que d'en calculer neuf.
:::`
      },
      {
        title: '5. Au moins un succès, et taille d\'échantillon',
        content: r`:::propriete
« Au moins un » est le contraire de « aucun ». Donc
$$\begin{aligned} P(X \geq 1) &= 1 - P(X = 0) \\ &= 1 - (1-p)^{n}. \end{aligned}$$
:::

:::exemple
Un effet indésirable touche $1$ patient sur $10$. Sur $20$ patients, la probabilité d'en observer au moins un est $1 - 0{,}9^{20} \approx 0{,}88$.
:::

On peut retourner la question : combien de patients faut-il pour avoir de bonnes chances d'observer cet effet ?

:::propriete Taille d'échantillon
Pour $0 < p < 1$ et $0 < \alpha < 1$, la condition $1 - (1-p)^{n} \geq \alpha$ équivaut à
$$n \geq \frac{\ln(1 - \alpha)}{\ln(1 - p)}.$$
:::

:::exemple
Avec $p = 0{,}1$ et $\alpha = 0{,}95$ : $n \geq \dfrac{\ln 0{,}05}{\ln 0{,}9} \approx 28{,}4$. Il faut au moins $29$ patients.
:::

:::question On n'observe aucun cas sur 20 patients. Peut-on dire que l'effet n'existe pas ?
Non. Avec $p = 0{,}1$, cela arrive avec une probabilité $0{,}9^{20} \approx 0{,}12$. Ne rien observer ne prouve pas l'absence, surtout sur un petit échantillon.
:::`
      },
      {
        title: '6. Quelles valeurs observe-t-on en général ?',
        content: r`Le nombre de succès varie d'un échantillon à l'autre : c'est la **fluctuation d'échantillonnage**. L'écart type en donne l'ampleur.

:::propriete Un repère
Quand $n$ est assez grand et $p$ ni trop proche de $0$ ni trop proche de $1$, $X$ est dans l'intervalle
$$[\,np - 2\sigma ; np + 2\sigma\,]$$
avec une probabilité d'environ $0{,}95$.
:::

:::exemple
Pour $\mathcal{B}(100 ; 0{,}1)$ : $np = 10$ et $\sigma = \sqrt{9} = 3$. L'intervalle est $[4 ; 16]$. Le calcul exact donne $P(4 \leq X \leq 16) \approx 0{,}97$.
:::

:::question Sur 100 patients, on observe 22 effets indésirables, alors qu'on en attendait 10. Que penser ?
$22$ est très au-delà de $16$ : le hasard seul l'explique mal. On doute de la probabilité $0{,}1$ annoncée. C'est le principe des tests statistiques.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Justifier une loi binomiale et calculer',
        example: r`Un vaccin provoque une réaction bénigne avec une probabilité $0{,}1$. On vaccine $5$ personnes, de façon indépendante. Quelle est la probabilité d'exactement $2$ réactions ?`,
        steps: [
          r`**Justifier la loi.** Il y a $5$ épreuves identiques et indépendantes, à deux issues. Le succès est « réaction », de probabilité $0{,}1$. Donc $X$ suit $\mathcal{B}(5 ; 0{,}1)$.`,
          r`**Écrire la formule.** $P(X = 2) = \dbinom{5}{2} \times 0{,}1^{2} \times 0{,}9^{3}$.`,
          r`**Calculer.** $10 \times 0{,}01 \times 0{,}729 = 0{,}0729$.`,
          r`**Contrôler.** La somme des exposants $2 + 3$ fait bien $5$, et le résultat est entre $0$ et $1$.`
        ]
      },
      {
        title: 'Méthode : Calculer une espérance et une variance',
        example: r`$X$ prend les valeurs $0$, $1$, $2$ avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$.`,
        steps: [
          r`**Vérifier la loi.** $0{,}5 + 0{,}3 + 0{,}2 = 1$.`,
          r`**Calculer l'espérance.** $E(X) = 0 + 0{,}3 + 0{,}4 = 0{,}7$.`,
          r`**Calculer $E(X^{2})$.** $0 + 1 \times 0{,}3 + 4 \times 0{,}2 = 1{,}1$.`,
          r`**Conclure.** $V(X) = 1{,}1 - 0{,}49 = 0{,}61$, positif comme il se doit, et $\sigma(X) \approx 0{,}78$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une taille d\'échantillon',
        example: r`Une mutation touche $2$ % de la population. Combien de personnes tester pour en trouver au moins une avec une probabilité d'au moins $0{,}9$ ?`,
        steps: [
          r`**Traduire.** $P(X \geq 1) = 1 - 0{,}98^{n} \geq 0{,}9$.`,
          r`**Isoler la puissance.** $0{,}98^{n} \leq 0{,}1$.`,
          r`**Prendre le logarithme.** $n\ln 0{,}98 \leq \ln 0{,}1$. On divise par $\ln 0{,}98 < 0$ : $n \geq \dfrac{\ln 0{,}1}{\ln 0{,}98} \approx 113{,}97$.`,
          r`**Conclure.** Il faut tester au moins $114$ personnes.`
        ]
      }
    ],
    traps: [
      r`Écrire $P(X \geq 1) = 1 - P(X = 1)$ : le contraire de « au moins un » est « aucun », donc $1 - P(X = 0)$.`,
      r`Oublier le coefficient $\dbinom{n}{k}$ dans $P(X = k)$.`,
      r`Utiliser une loi binomiale sans justifier « identiques et indépendantes ».`,
      r`Confondre la variance $np(1-p)$ et l'écart type $\sqrt{np(1-p)}$.`,
      r`Arrondir une taille d'échantillon à l'entier inférieur : on prend l'entier supérieur.`,
      r`Confondre $E(X^{2})$ et $E(X)^{2}$.`
    ],
    recap: [
      r`$E(X) = \sum p_ix_i$ et $V(X) = E(X^{2}) - E(X)^{2}$.`,
      r`$E(aX+b) = aE(X)+b$ et $V(aX+b) = a^{2}V(X)$.`,
      r`$n$ épreuves identiques et indépendantes, à deux issues : $X$ suit $\mathcal{B}(n ; p)$.`,
      r`$P(X = k) = \dbinom{n}{k}p^{k}(1-p)^{n-k}$.`,
      r`$E(X) = np$ et $\sigma(X) = \sqrt{np(1-p)}$.`,
      r`$P(X \geq 1) = 1 - (1-p)^{n}$.`
    ],
    flashcards: [
      { q: r`Espérance de $\mathcal{B}(n ; p)$ ?`, a: r`$np$.` },
      { q: r`Variance de $\mathcal{B}(n ; p)$ ?`, a: r`$np(1 - p)$.` },
      { q: r`$P(X \geq 1)$ pour $X$ de loi $\mathcal{B}(n ; p)$ ?`, a: r`$1 - (1 - p)^{n}$.` },
      { q: r`$P(X = k)$ pour $X$ de loi $\mathcal{B}(n ; p)$ ?`, a: r`$\dbinom{n}{k}p^{k}(1 - p)^{n-k}$.` },
      { q: 'Quelles conditions pour une loi binomiale ?', a: r`Des épreuves à deux issues, **identiques et indépendantes**, dont on compte les succès.` },
      { q: r`Que vaut $V(3X + 5)$ ?`, a: r`$9V(X)$ : le décalage $5$ ne change pas la dispersion.` }
    ]
  };
})();

/**
 * Cours pass-05 : variables continues et loi normale. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-05'] = {
    title: 'PA-05 : Variables aléatoires continues et loi normale',
    domain: 'Loi normale',
    intro: r`Sur une prise de sang, chaque dosage est suivi de « valeurs de référence ». D'où viennent ces bornes ? Pourquoi une personne en bonne santé peut-elle en sortir ?

**La question du chapitre :** comment calculer une probabilité pour une **mesure**, qui peut prendre toutes les valeurs d'un intervalle ? On la lit comme une aire sous une courbe. La plus célèbre est la courbe en cloche de la loi normale.`,
    prerequis: [{ id: 'pass-04', pour: 'espérance, variance, loi binomiale' }, { id: 'sante-11', pour: 'intégrale et aire' }],
    objectives: [
      'Calculer une probabilité et une espérance à partir d\'une densité.',
      'Utiliser la loi uniforme et la loi exponentielle.',
      'Centrer et réduire une variable de loi normale.',
      r`Utiliser les valeurs $1{,}96$, $1{,}645$ et $2{,}58$.`,
      'Construire un intervalle de référence et approcher une loi binomiale.'
    ],
    keyPoints: [
      {
        title: '1. Densité : une probabilité est une aire',
        content: r`:::idee
Quelle est la probabilité de mesurer exactement $170{,}000\,0\dots$ cm ? Elle est nulle. Pour une mesure, on calcule la probabilité d'être **dans un intervalle**.
:::

:::definition
Une **densité** $f$ est une fonction positive dont l'aire totale sous la courbe vaut $1$. Si $X$ a pour densité $f$ :
$$P(a \leq X \leq b) = \int_a^b f(x)\,dx.$$
Sa **fonction de répartition** est $F(x) = P(X \leq x)$.
:::

:::propriete
• $P(X = a) = 0$ : les signes $\leq$ et $<$ donnent la même probabilité.
• $P(a \leq X \leq b) = F(b) - F(a)$, et là où $f$ est continue, $F' = f$.
• $E(X) = \displaystyle\int x f(x)\,dx$ et $V(X) = E(X^{2}) - E(X)^{2}$.
:::

:::exemple
$X$ a pour densité $f(x) = 2x$ sur $[0 ; 1]$ (et $0$ ailleurs).
• Aire totale : $\displaystyle\int_0^1 2x\,dx = 1$. C'est bien une densité.
• $P(X \leq 0{,}5) = \displaystyle\int_0^{0{,}5} 2x\,dx = 0{,}25$.
• $E(X) = \displaystyle\int_0^1 2x^{2}\,dx = \dfrac{2}{3}$.
:::

:::question Une densité peut-elle dépasser 1 ?
Oui : dans l'exemple, $f(1) = 2$. Une densité n'est pas une probabilité. C'est l'**aire** sous la courbe qui ne peut pas dépasser $1$.
:::`
      },
      {
        title: '2. Lois uniforme et exponentielle',
        content: r`:::definition Loi uniforme sur $[a ; b]$
La densité est constante : $f(x) = \dfrac{1}{b-a}$ sur $[a ; b]$. Pour $a \leq c \leq d \leq b$ :
$$P(c \leq X \leq d) = \frac{d-c}{b-a}.$$
La moyenne est au milieu : $E(X) = \dfrac{a+b}{2}$.
:::

:::exemple
Un infirmier passe au hasard entre $14$ h et $16$ h. La probabilité qu'il passe entre $14$ h $30$ et $15$ h est $\dfrac{30}{120} = 0{,}25$.
:::

:::definition Loi exponentielle de paramètre $\lambda > 0$
Densité : $f(x) = \lambda e^{-\lambda x}$ pour $x \geq 0$. On retient surtout
$$P(X > t) = e^{-\lambda t}, \quad E(X) = \frac{1}{\lambda}.$$
:::

:::exemple
Une durée d'attente, en minutes, suit une loi exponentielle de moyenne $10$. Donc $\lambda = \dfrac{1}{10} = 0{,}1$. La probabilité d'attendre plus de $15$ minutes est $e^{-0{,}1 \times 15} = e^{-1{,}5} \approx 0{,}22$.
:::

:::propriete Sans vieillissement
Pour une loi exponentielle, $P(X > s + t \mid X > s) = P(X > t)$. Le passé ne compte pas. C'est le cas d'un noyau radioactif : il ne « vieillit » pas avant de se désintégrer.
:::

:::question La durée de vie d'un être humain suit-elle une loi exponentielle ?
Non. À $90$ ans, la probabilité de vivre $20$ ans de plus est bien plus faible qu'à $20$ ans : un être humain vieillit.
:::`
      },
      {
        title: '3. La loi normale : centrer et réduire',
        content: r`Beaucoup de mesures biologiques se répartissent en cloche : la plupart des valeurs sont proches de la moyenne, et les valeurs extrêmes sont rares.

:::definition
La **loi normale** $\mathcal{N}(\mu ; \sigma^{2})$ a une densité en forme de cloche, symétrique autour de sa moyenne $\mu$. Son écart type $\sigma$ règle la largeur de la cloche. Le second paramètre est la **variance** $\sigma^{2}$.
:::

:::theoreme Centrer et réduire
Si $X$ suit $\mathcal{N}(\mu ; \sigma^{2})$, alors
$$Z = \frac{X - \mu}{\sigma}$$
suit la loi normale centrée réduite $\mathcal{N}(0 ; 1)$. On note $\Phi(z) = P(Z \leq z)$.
:::

:::idee
$Z$ compte le nombre d'écarts types qui séparent $X$ de la moyenne. Une seule table suffit alors pour toutes les lois normales.
:::

:::exemple
Une pression systolique suit $\mathcal{N}(120 ; 100)$. Son écart type est $\sqrt{100} = 10$. Une valeur de $135$ correspond à $z = \dfrac{135 - 120}{10} = 1{,}5$ : elle est à $1{,}5$ écart type au-dessus de la moyenne.
:::

:::propriete Symétrie
$\Phi(-z) = 1 - \Phi(z)$ et $P(Z > z) = 1 - \Phi(z)$.
:::

:::propriete Somme
Une somme de variables normales **indépendantes** suit une loi normale. Les moyennes s'additionnent, et les variances aussi.
:::

:::question Pour $\mathcal{N}(50 ; 25)$, une valeur de $60$ est à combien d'écarts types ?
L'écart type est $\sqrt{25} = 5$, donc $z = \dfrac{60 - 50}{5} = 2$. Diviser par $25$ serait une erreur : on divise par l'écart type.
:::`
      },
      {
        title: '4. Les valeurs à connaître, et l\'intervalle de référence',
        content: r`<svg class="geo-svg-figure" viewBox="0 0 440 200" width="440" height="200" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe en cloche de la loi normale, symétrique autour de mu. Entre mu moins 1,96 sigma et mu plus 1,96 sigma, l'aire vaut 95 %. Chacune des deux queues vaut 2,5 %." xmlns="http://www.w3.org/2000/svg"><path d="M106.3,172 L106.3,151.5 L110.1,148.8 L113.9,145.8 L117.7,142.5 L121.5,139 L125.3,135.2 L129.1,131.2 L132.8,126.8 L136.6,122.3 L140.4,117.5 L144.2,112.5 L148,107.4 L151.8,102.1 L155.6,96.6 L159.4,91.1 L163.2,85.6 L166.9,80.1 L170.7,74.7 L174.5,69.3 L178.3,64.1 L182.1,59.2 L185.9,54.5 L189.7,50.2 L193.5,46.2 L197.3,42.7 L201.1,39.6 L204.8,37.1 L208.6,35 L212.4,33.6 L216.2,32.7 L220,32.4 L223.8,32.7 L227.6,33.6 L231.4,35 L235.2,37.1 L238.9,39.6 L242.7,42.7 L246.5,46.2 L250.3,50.2 L254.1,54.5 L257.9,59.2 L261.7,64.1 L265.5,69.3 L269.3,74.7 L273.1,80.1 L276.8,85.6 L280.6,91.1 L284.4,96.6 L288.2,102.1 L292,107.4 L295.8,112.5 L299.6,117.5 L303.4,122.3 L307.2,126.8 L310.9,131.2 L314.7,135.2 L318.5,139 L322.3,142.5 L326.1,145.8 L329.9,148.8 L333.7,151.5 L333.7,172 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2"/><path d="M333.7,172 L333.7,151.5 L337.9,154.3 L342,156.7 L346.2,158.9 L350.4,160.8 L354.6,162.5 L358.7,164 L362.9,165.3 L367.1,166.4 L371.3,167.3 L375.4,168.2 L379.6,168.8 L383.8,169.4 L388,169.9 L392.1,170.3 L396.3,170.6 L400.5,170.9 L404.7,171.1 L408.8,171.3 L413,171.5 L417.2,171.6 L417.2,172 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.5"/><path d="M22.8,172 L22.8,171.6 L27,171.5 L31.2,171.3 L35.3,171.1 L39.5,170.9 L43.7,170.6 L47.9,170.3 L52,169.9 L56.2,169.4 L60.4,168.8 L64.6,168.2 L68.7,167.3 L72.9,166.4 L77.1,165.3 L81.3,164 L85.4,162.5 L89.6,160.8 L93.8,158.9 L98,156.7 L102.1,154.3 L106.3,151.5 L106.3,172 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.5"/><line x1="12" y1="172" x2="430" y2="172" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M22.8,171.6 L27.2,171.4 L31.6,171.3 L35.9,171.1 L40.3,170.8 L44.7,170.5 L49.1,170.2 L53.5,169.7 L57.9,169.2 L62.2,168.5 L66.6,167.8 L71,166.8 L75.4,165.8 L79.8,164.5 L84.2,163 L88.5,161.3 L92.9,159.3 L97.3,157.1 L101.7,154.6 L106.1,151.7 L110.4,148.5 L114.8,145 L119.2,141.2 L123.6,136.9 L128,132.3 L132.4,127.4 L136.7,122.2 L141.1,116.6 L145.5,110.8 L149.9,104.8 L154.3,98.5 L158.6,92.2 L163,85.8 L167.4,79.4 L171.8,73.1 L176.2,67 L180.6,61.2 L184.9,55.7 L189.3,50.6 L193.7,46 L198.1,42 L202.5,38.6 L206.9,35.9 L211.2,34 L215.6,32.8 L220,32.4 L224.4,32.8 L228.8,34 L233.1,35.9 L237.5,38.6 L241.9,42 L246.3,46 L250.7,50.6 L255.1,55.7 L259.4,61.2 L263.8,67 L268.2,73.1 L272.6,79.4 L277,85.8 L281.4,92.2 L285.7,98.5 L290.1,104.8 L294.5,110.8 L298.9,116.6 L303.3,122.2 L307.6,127.4 L312,132.3 L316.4,136.9 L320.8,141.2 L325.2,145 L329.6,148.5 L333.9,151.7 L338.3,154.6 L342.7,157.1 L347.1,159.3 L351.5,161.3 L355.8,163 L360.2,164.5 L364.6,165.8 L369,166.8 L373.4,167.8 L377.8,168.5 L382.1,169.2 L386.5,169.7 L390.9,170.2 L395.3,170.5 L399.7,170.8 L404.1,171.1 L408.4,171.3 L412.8,171.4 L417.2,171.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><line x1="106.3" y1="172" x2="106.3" y2="128" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><line x1="333.7" y1="172" x2="333.7" y2="128" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><line x1="220" y1="172" x2="220" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="220" y="112" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="18" font-weight="700" font-family="system-ui, sans-serif">95 %</text><text x="83.7" y="118" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">2,5 %</text><text x="356.3" y="118" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">2,5 %</text><text x="106.3" y="191" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">μ − 1,96σ</text><text x="220" y="191" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-family="system-ui, sans-serif">μ</text><text x="333.7" y="191" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">μ + 1,96σ</text></svg>

:::propriete Pour $Z$ de loi $\mathcal{N}(0 ; 1)$
| Intervalle | Probabilité |
|:---:|:---:|
| $[-1 ; 1]$ | $\approx 0{,}68$ |
| $[-1{,}96 ; 1{,}96]$ | $\approx 0{,}95$ |
| $[-2{,}58 ; 2{,}58]$ | $\approx 0{,}99$ |

Et d'un seul côté : $P(Z \leq 1{,}645) \approx 0{,}95$ et $P(Z \leq 1{,}96) \approx 0{,}975$.
:::

:::definition Intervalle de référence
Pour un dosage de loi $\mathcal{N}(\mu ; \sigma^{2})$ chez les sujets sains, l'intervalle $[\mu - 1{,}96\sigma ; \mu + 1{,}96\sigma]$ contient $95$ % des sujets sains. Ce sont les « valeurs de référence » d'un laboratoire.
:::

:::exemple
Le sodium sanguin des sujets sains a pour moyenne $140$ mmol/L et pour écart type $2{,}5$ mmol/L. L'intervalle est $140 \pm 1{,}96 \times 2{,}5 = 140 \pm 4{,}9$, soit environ $[135 ; 145]$.
:::

:::question Un résultat est hors de l'intervalle de référence. Le patient est-il malade ?
Pas forcément : $5$ % des sujets sains en sortent. Et si l'on fait $20$ dosages indépendants à une personne saine, la probabilité qu'au moins un sorte est $1 - 0{,}95^{20} \approx 0{,}64$.
:::`
      },
      {
        title: '5. Remplacer une loi binomiale par une loi normale',
        content: r`Quand $n$ est grand, les barres d'une loi binomiale dessinent une cloche.

:::propriete Approximation
Si $X$ suit $\mathcal{B}(n ; p)$ avec $n \geq 30$, $np \geq 5$ et $n(1-p) \geq 5$ (repère usuel), alors $X$ suit à peu près la loi
$$\mathcal{N}\big(np ; np(1-p)\big).$$
:::

:::exemple
Un effet indésirable touche $20$ % des patients. On en traite $400$.
• $np = 80$ et $np(1-p) = 64$, donc $\sigma = 8$.
• $P(X \leq 96) \approx \Phi\left(\dfrac{96 - 80}{8}\right) = \Phi(2) \approx 0{,}977$.
:::

:::remarque
Pour un calcul plus fin, on remplace $96$ par $96{,}5$ : c'est la **correction de continuité**. On ne la fait que si l'énoncé la demande.
:::

:::propriete Poisson ou normale ?
• $p$ petit et $np$ modéré : loi de Poisson (PA-04).
• $np$ et $n(1-p)$ assez grands : loi normale.
:::

Cette approximation justifie l'intervalle de confiance et le test d'une proportion (PA-06 et PA-07).`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une probabilité pour une loi normale',
        example: r`La glycémie à jeun suit $\mathcal{N}(0{,}95 ; 0{,}1^{2})$, en g/L. Calculer $P(X > 1{,}15)$, sachant que $\Phi(2) \approx 0{,}977$.`,
        steps: [
          r`**Lire les paramètres.** $\mu = 0{,}95$ et $\sigma = 0{,}1$ (la variance est $0{,}1^{2}$).`,
          r`**Centrer et réduire.** $z = \dfrac{1{,}15 - 0{,}95}{0{,}1} = 2$.`,
          r`**Utiliser $\Phi$.** $P(X > 1{,}15) = P(Z > 2) = 1 - \Phi(2) \approx 1 - 0{,}977 = 0{,}023$.`,
          r`**Contrôler.** À deux écarts types au-dessus de la moyenne, on attend une petite probabilité, proche de $2{,}5$ %.`
        ]
      },
      {
        title: 'Méthode : Retrouver un seuil',
        example: r`Le débit expiratoire de pointe suit $\mathcal{N}(450 ; 60^{2})$, en L/min. Quel seuil n'est dépassé que par $2{,}5$ % des sujets ?`,
        steps: [
          r`**Traduire.** On cherche $x$ tel que $P(X > x) = 0{,}025$, donc $P(X \leq x) = 0{,}975$.`,
          r`**Trouver $z$.** $\Phi(1{,}96) \approx 0{,}975$, donc $z = 1{,}96$.`,
          r`**Revenir à $X$.** $x = \mu + z\sigma = 450 + 1{,}96 \times 60 = 567{,}6$ L/min.`,
          r`**Contrôler.** Le seuil est au-dessus de la moyenne, à environ deux écarts types.`
        ]
      },
      {
        title: 'Méthode : Calculer une probabilité entre deux bornes',
        example: r`Une masse à la naissance suit $\mathcal{N}(3{,}3 ; 0{,}5^{2})$, en kg. Calculer $P(2{,}8 \leq X \leq 4{,}3)$, avec $\Phi(1) \approx 0{,}841$ et $\Phi(2) \approx 0{,}977$.`,
        steps: [
          r`**Centrer et réduire les deux bornes.** $\dfrac{2{,}8 - 3{,}3}{0{,}5} = -1$ et $\dfrac{4{,}3 - 3{,}3}{0{,}5} = 2$.`,
          r`**Écrire une différence.** $P(-1 \leq Z \leq 2) = \Phi(2) - \Phi(-1)$.`,
          r`**Utiliser la symétrie.** $\Phi(-1) = 1 - \Phi(1) \approx 0{,}159$.`,
          r`**Conclure.** $0{,}977 - 0{,}159 = 0{,}818$ : environ $82$ % des nouveau-nés. C'est plus que les $68$ % de l'intervalle $[-1 ; 1]$, comme prévu.`
        ]
      }
    ],
    traps: [
      r`Diviser par la variance au lieu de l'écart type : pour $\mathcal{N}(50 ; 25)$, on divise par $5$.`,
      r`Oublier une des deux queues : $P(|Z| > 1{,}96) \approx 0{,}05$, mais $P(Z > 1{,}96) \approx 0{,}025$.`,
      r`Confondre $1{,}96$ (deux côtés, $95$ %) et $1{,}645$ (un seul côté, $95$ %).`,
      r`Additionner les écarts types d'une somme : ce sont les variances qui s'additionnent.`,
      r`Croire qu'un résultat hors de l'intervalle de référence prouve une maladie.`,
      r`Lire la valeur d'une densité comme une probabilité.`
    ],
    recap: [
      r`$P(a \leq X \leq b)$ est l'aire sous la densité entre $a$ et $b$, et $P(X = a) = 0$.`,
      r`Uniforme : $P(c \leq X \leq d) = \dfrac{d-c}{b-a}$. Exponentielle : $P(X > t) = e^{-\lambda t}$ et $E(X) = \dfrac{1}{\lambda}$.`,
      r`$Z = \dfrac{X - \mu}{\sigma}$ suit $\mathcal{N}(0 ; 1)$.`,
      r`$\Phi(-z) = 1 - \Phi(z)$ et $P(Z > z) = 1 - \Phi(z)$.`,
      r`$95$ % entre $-1{,}96$ et $1{,}96$ ; $99$ % entre $-2{,}58$ et $2{,}58$.`,
      r`Intervalle de référence : $\mu \pm 1{,}96\sigma$, pour $95$ % des sujets sains.`,
      r`$np \geq 5$, $n(1-p) \geq 5$ et $n \geq 30$ : $\mathcal{B}(n ; p)$ est proche de $\mathcal{N}(np ; np(1-p))$.`
    ],
    flashcards: [
      { q: r`Variable centrée réduite associée à $X$ de loi $\mathcal{N}(\mu ; \sigma^{2})$ ?`, a: r`$Z = \dfrac{X - \mu}{\sigma}$.` },
      { q: r`Valeur de $P(-1{,}96 \leq Z \leq 1{,}96)$ ?`, a: r`Environ $0{,}95$.` },
      { q: r`$P(X > t)$ pour une loi exponentielle de paramètre $\lambda$ ?`, a: r`$e^{-\lambda t}$.` },
      { q: r`Relation de symétrie pour $\Phi$ ?`, a: r`$\Phi(-z) = 1 - \Phi(z)$.` },
      { q: r`Écart type de $\mathcal{N}(50 ; 25)$ ?`, a: r`$5$ : le second paramètre est la variance.` },
      { q: 'Quelle part des sujets sains sort de l\'intervalle de référence à 95 % ?', a: r`$5$ %.` }
    ]
  };
})();

/**
 * Cours pass-04 : lois binomiale et de Poisson. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-04'] = {
    title: 'PA-04 : Variables aléatoires discrètes : lois binomiale et de Poisson',
    domain: 'Lois discrètes',
    intro: r`Un effet indésirable touche 1 patient sur 500. On traite 1 000 patients. Combien de cas verra-t-on ? Deux en moyenne, mais parfois zéro, parfois cinq.

**La question du chapitre :** quelle est la probabilité de chaque nombre de cas ? Deux lois répondent. La loi **binomiale** compte des succès parmi un nombre fixé d'essais. La loi de **Poisson** compte des événements rares.`,
    prerequis: [{ id: 'pass-02', pour: 'combinaisons, indépendance' }, { id: 'sante-09', pour: 'premier contact avec la loi binomiale' }, { id: 'sante-04', pour: 'fonction exponentielle' }],
    objectives: [
      'Calculer l\'espérance et la variance d\'une variable discrète.',
      'Utiliser les propriétés de l\'espérance et de la variance.',
      'Reconnaître et utiliser une loi binomiale ou une loi de Poisson.',
      'Justifier l\'approximation d\'une loi binomiale par une loi de Poisson.'
    ],
    keyPoints: [
      {
        title: '1. Espérance et variance',
        content: r`:::definition
$X$ prend les valeurs $x_i$ avec les probabilités $p_i$. Alors
$$\begin{aligned} E(X) &= \sum_i p_ix_i, \\ V(X) &= E(X^{2}) - E(X)^{2}. \end{aligned}$$
L'écart type est $\sigma(X) = \sqrt{V(X)}$.
:::

:::exemple
Un patient a $0$, $1$ ou $2$ crises par semaine, avec les probabilités $0{,}6$, $0{,}3$ et $0{,}1$.
• $E(X) = 0{,}3 + 0{,}2 = 0{,}5$ crise.
• $E(X^{2}) = 1 \times 0{,}3 + 4 \times 0{,}1 = 0{,}7$.
• $V(X) = 0{,}7 - 0{,}5^{2} = 0{,}45$.
:::

:::propriete
• $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^{2}V(X)$.
• $E(X + Y) = E(X) + E(Y)$, **toujours**.
• $V(X + Y) = V(X) + V(Y)$ si $X$ et $Y$ sont **indépendantes**. Dans ce cas, on a aussi $V(X - Y) = V(X) + V(Y)$.
:::

:::exemple Une différence de deux mesures
Deux dosages indépendants ont chacun une variance de $4$. Leur différence a pour variance $4 + 4 = 8$, et non $0$ : les deux erreurs s'ajoutent.
:::

:::question Deux variables indépendantes ont pour écarts types 3 et 4. Quel est l'écart type de leur somme ?
$\sqrt{3^{2} + 4^{2}} = \sqrt{25} = 5$, et non $7$. Ce sont les variances qui s'additionnent, pas les écarts types.
:::`
      },
      {
        title: '2. La loi binomiale : compter des succès',
        content: r`:::definition
Une **épreuve de Bernoulli** a deux issues : succès (probabilité $p$) ou échec. Le nombre $X$ de succès dans $n$ épreuves **identiques et indépendantes** suit la **loi binomiale** $\mathcal{B}(n ; p)$.
:::

:::theoreme
Pour $k$ entier de $0$ à $n$ :
$$P(X = k) = \binom{n}{k}\,p^{k}(1-p)^{n-k}.$$
De plus, $E(X) = np$ et $V(X) = np(1-p)$.
:::

:::demonstration de l'espérance et de la variance
1. On écrit $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si l'épreuve $i$ est un succès, $0$ sinon.
2. $E(X_i) = p$ et $E(X_i^{2}) = p$, donc $V(X_i) = p - p^{2} = p(1-p)$.
3. Les espérances s'additionnent : $E(X) = np$. Les épreuves sont indépendantes, donc les variances aussi : $V(X) = np(1-p)$.
:::

:::exemple
Un traitement provoque des nausées chez $15$ % des patients. Sur $8$ patients, $X$ suit $\mathcal{B}(8 ; 0{,}15)$. On a $P(X = 0) = 0{,}85^{8} \approx 0{,}272$ et $E(X) = 1{,}2$.
:::

:::contre-exemple
On tire $5$ dossiers, sans remise, parmi $20$. La composition change à chaque tirage : les épreuves ne sont pas indépendantes. La loi exacte est la loi **hypergéométrique**, pas la loi binomiale.
:::

:::question Des patients d'une même famille : peut-on utiliser une loi binomiale pour une maladie contagieuse ?
Non. Si l'un est malade, les autres ont plus de risques de l'être : les épreuves ne sont pas indépendantes.
:::`
      },
      {
        title: '3. La loi de Poisson : compter des événements rares',
        content: r`:::idee
Combien d'appels aux urgences en une heure ? Combien de désintégrations en une seconde ? Il n'y a pas de « nombre d'essais ». On connaît seulement le nombre moyen d'événements.
:::

:::definition
$X$ suit la **loi de Poisson** $\mathcal{P}(\lambda)$, avec $\lambda > 0$, si pour tout entier $k \geq 0$ :
$$P(X = k) = e^{-\lambda}\,\frac{\lambda^{k}}{k!}.$$
:::

:::propriete
$E(X) = \lambda$ et $V(X) = \lambda$. L'écart type vaut donc $\sqrt{\lambda}$.
:::

Cette loi convient quand les événements se produisent indépendamment les uns des autres, à un rythme constant.

:::exemple
Un service reçoit en moyenne $2$ cas graves par nuit. Le nombre de cas suit $\mathcal{P}(2)$.
• Aucun cas : $P(X = 0) = e^{-2} \approx 0{,}135$.
• Exactement un cas : $P(X = 1) = 2e^{-2} \approx 0{,}271$.
• Au moins un cas : $1 - e^{-2} \approx 0{,}865$.
:::

:::propriete Changer de durée, réunir deux sources
• Sur une durée double, le paramètre est doublé : $2$ cas par nuit donnent $\mathcal{P}(4)$ sur deux nuits.
• Si $X$ suit $\mathcal{P}(\lambda)$, $Y$ suit $\mathcal{P}(\mu)$, et si elles sont indépendantes, alors $X + Y$ suit $\mathcal{P}(\lambda + \mu)$.
:::

:::question Un service compte en moyenne 3 appels par heure, avec une variance de 12. Une loi de Poisson convient-elle ?
Non. Avec une loi de Poisson, la variance serait proche de la moyenne, $3$. Ici, les appels arrivent sans doute par vagues : ils ne sont pas indépendants.
:::`
      },
      {
        title: '4. Remplacer une loi binomiale par une loi de Poisson',
        content: r`Calculer avec $\mathcal{B}(1\,000 ; 0{,}002)$ est pénible. Quand les essais sont nombreux et le succès rare, la loi de Poisson donne presque les mêmes valeurs.

:::propriete Approximation
Si $n$ est grand et $p$ petit (repère usuel : $n \geq 30$ et $p \leq 0{,}1$, avec $np$ modéré), alors on peut remplacer
$$\mathcal{B}(n ; p) \quad \text{par} \quad \mathcal{P}(np).$$
:::

<svg class="geo-svg-figure" viewBox="0 0 440 240" width="440" height="240" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en barres comparant la loi binomiale de paramètres 100 et 0,03 et la loi de Poisson de paramètre 3, pour k de 0 à 9. Les deux barres de chaque valeur ont presque la même hauteur, avec un maximum d'environ 0,23 pour 2 et 3." xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="200" x2="432" y2="200" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,200 L428.7,196.7 L428.7,203.3 Z" fill="var(--text-main, #0f172a)"/><line x1="52" y1="200" x2="52" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M52,8 L48.7,15.3 L55.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="79.8" y1="200" x2="79.8" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="79.8" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="114.6" y1="200" x2="114.6" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="114.6" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="149.3" y1="200" x2="149.3" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="149.3" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="184.1" y1="200" x2="184.1" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="184.1" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="218.9" y1="200" x2="218.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="218.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="253.6" y1="200" x2="253.6" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="253.6" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="288.4" y1="200" x2="288.4" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="288.4" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="323.2" y1="200" x2="323.2" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="323.2" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><line x1="357.9" y1="200" x2="357.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="357.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="392.7" y1="200" x2="392.7" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="392.7" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">9</text><line x1="47" y1="135.6" x2="52" y2="135.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="140.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,1</text><line x1="47" y1="71.1" x2="52" y2="71.1" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="75.6" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="434" y="235" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">k</text><text x="62" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">P(X = k)</text><rect x="65.8" y="169.4" width="14" height="30.6" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="79.8" y="167.9" width="14" height="32.1" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="100.6" y="105.2" width="14" height="94.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="114.6" y="103.7" width="14" height="96.3" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="135.3" y="54.9" width="14" height="145.1" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="149.3" y="55.6" width="14" height="144.4" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="170.1" y="53.4" width="14" height="146.6" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="184.1" y="55.6" width="14" height="144.4" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="204.9" y="90.1" width="14" height="109.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="218.9" y="91.7" width="14" height="108.3" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="239.6" y="134.7" width="14" height="65.3" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="253.6" y="135" width="14" height="65" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="274.4" y="168" width="14" height="32" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="288.4" y="167.5" width="14" height="32.5" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="309.2" y="186.7" width="14" height="13.3" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="323.2" y="186.1" width="14" height="13.9" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="343.9" y="195.2" width="14" height="4.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="357.9" y="194.8" width="14" height="5.2" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="378.7" y="198.5" width="14" height="1.5" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="392.7" y="198.3" width="14" height="1.7" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><rect x="268" y="44" width="14" height="14" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="290" y="56" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">binomiale (100 ; 0,03)</text><rect x="268" y="68" width="14" height="14" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><text x="290" y="80" fill="var(--fig-orange, #b45309)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">Poisson (3)</text></svg>

:::idee D'où vient l'approximation ?
On garde la même espérance : $\lambda = np$. La variance $np(1-p)$ est presque égale à $np$, car $1 - p$ est proche de $1$.
:::

:::exemple L'effet indésirable de l'introduction
$n = 1\,000$ et $p = \dfrac{1}{500} = 0{,}002$, donc $\lambda = 2$. La probabilité d'au plus un cas est environ $e^{-2}(1 + 2) = 3e^{-2} \approx 0{,}406$.
:::

:::remarque Et si $p$ n'est pas petit ?
Quand $np$ et $n(1-p)$ sont tous deux assez grands, on utilise une loi normale (PA-05).
:::

:::question Peut-on remplacer $\mathcal{B}(100 ; 0{,}4)$ par une loi de Poisson ?
Non : $p = 0{,}4$ n'est pas petit. La variance est $100 \times 0{,}4 \times 0{,}6 = 24$, alors que $\mathcal{P}(40)$ a une variance de $40$. Les deux lois sont très différentes.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Reconnaître une loi binomiale',
        example: r`Un traitement provoque des nausées chez $15$ % des patients. On traite $8$ patients. Quelle est la probabilité qu'aucun n'ait de nausées ?`,
        steps: [
          r`**Justifier la loi.** $8$ épreuves identiques et indépendantes, succès « nausées » de probabilité $0{,}15$ : $X$ suit $\mathcal{B}(8 ; 0{,}15)$.`,
          r`**Calculer.** $P(X = 0) = 0{,}85^{8} \approx 0{,}272$.`,
          r`**Donner les paramètres.** $E(X) = 8 \times 0{,}15 = 1{,}2$ et $V(X) = 1{,}2 \times 0{,}85 = 1{,}02$.`,
          r`**Contrôler.** On attend environ un cas : n'en voir aucun une fois sur quatre est plausible.`
        ]
      },
      {
        title: 'Méthode : Approcher par une loi de Poisson',
        example: r`Un effet indésirable touche $1$ patient sur $500$. On traite $1\,000$ patients. Probabilité d'observer au plus un cas ?`,
        steps: [
          r`**Vérifier les conditions.** $n = 1\,000$ est grand et $p = 0{,}002$ est petit.`,
          r`**Calculer le paramètre.** $\lambda = np = 2$ : $X$ suit à peu près $\mathcal{P}(2)$.`,
          r`**Additionner les termes utiles.** $P(X \leq 1) = P(X = 0) + P(X = 1) \approx e^{-2} + 2e^{-2} = 3e^{-2}$.`,
          r`**Conclure.** Environ $0{,}406$. Dans quatre études sur dix, on ne verrait qu'un cas, ou aucun.`
        ]
      },
      {
        title: 'Méthode : Adapter le paramètre d\'une loi de Poisson',
        example: r`Un laboratoire reçoit en moyenne $6$ prélèvements urgents par heure. Quelle est la probabilité de n'en recevoir aucun en $20$ minutes ?`,
        steps: [
          r`**Adapter la durée.** $20$ minutes, c'est un tiers d'heure : $\lambda = \dfrac{6}{3} = 2$.`,
          r`**Écrire la loi.** Le nombre de prélèvements en $20$ minutes suit $\mathcal{P}(2)$.`,
          r`**Calculer.** $P(X = 0) = e^{-2} \approx 0{,}135$.`,
          r`**Contrôler.** Avec $\lambda = 6$, on aurait trouvé $e^{-6} \approx 0{,}002$ : c'est la probabilité sur une heure entière, bien plus petite.`
        ]
      }
    ],
    traps: [
      r`Additionner des écarts types : ce sont les **variances** qui s'additionnent, pour des variables indépendantes.`,
      r`Écrire $V(X - Y) = V(X) - V(Y)$ : pour des variables indépendantes, c'est une somme.`,
      r`Oublier le coefficient $\dbinom{n}{k}$ dans une loi binomiale.`,
      r`Utiliser une loi binomiale pour des tirages sans remise dans une petite population.`,
      r`Garder le même $\lambda$ quand la durée d'observation change.`,
      r`Calculer $P(X \geq 1)$ en additionnant tous les termes, au lieu de $1 - P(X = 0)$.`
    ],
    recap: [
      r`$E(X) = \sum p_ix_i$ et $V(X) = E(X^{2}) - E(X)^{2}$.`,
      r`Variables indépendantes : $V(X + Y) = V(X - Y) = V(X) + V(Y)$.`,
      r`$\mathcal{B}(n ; p)$ : $P(X = k) = \dbinom{n}{k}p^{k}(1-p)^{n-k}$, $E = np$, $V = np(1-p)$.`,
      r`$\mathcal{P}(\lambda)$ : $P(X = k) = e^{-\lambda}\dfrac{\lambda^{k}}{k!}$, $E = V = \lambda$.`,
      r`$n \geq 30$ et $p \leq 0{,}1$ : on remplace $\mathcal{B}(n ; p)$ par $\mathcal{P}(np)$.`,
      r`Poisson : le paramètre est proportionnel à la durée d'observation.`
    ],
    flashcards: [
      { q: r`Espérance et variance de $\mathcal{B}(n ; p)$ ?`, a: r`$np$ et $np(1 - p)$.` },
      { q: r`$P(X = k)$ pour $X$ de loi $\mathcal{P}(\lambda)$ ?`, a: r`$e^{-\lambda}\dfrac{\lambda^{k}}{k!}$.` },
      { q: r`Quand peut-on remplacer $\mathcal{B}(n ; p)$ par $\mathcal{P}(np)$ ?`, a: r`$n$ grand ($n \geq 30$) et $p$ petit ($p \leq 0{,}1$).` },
      { q: r`Valeur de $V(aX + b)$ ?`, a: r`$a^{2}V(X)$.` },
      { q: r`Espérance et variance de $\mathcal{P}(\lambda)$ ?`, a: r`Toutes deux égales à $\lambda$.` },
      { q: r`Loi de la somme de $\mathcal{P}(2)$ et $\mathcal{P}(3)$ indépendantes ?`, a: r`$\mathcal{P}(5)$.` }
    ]
  };
})();

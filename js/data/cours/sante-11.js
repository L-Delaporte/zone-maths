/**
 * Cours sante-11 : primitives, intégrales, AUC et clairance. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-11'] = {
    title: 'PS-11 : Primitives, intégrales et aire sous la courbe',
    domain: 'Fonctions et suites',
    intro: r`Deux patients reçoivent le même médicament. Chez l'un, la concentration est élevée mais chute vite. Chez l'autre, elle est faible mais dure longtemps. Lequel a été le plus exposé ?

**La question du chapitre :** comment mesurer un effet cumulé dans le temps ? On calcule l'aire sous la courbe. L'outil est l'intégrale, et on la calcule en « dérivant à l'envers ».`,
    prerequis: [{ id: 'sante-06', pour: 'dérivées usuelles' }, { id: 'sante-04', pour: 'exponentielle et élimination' }, { id: 'sante-05', pour: 'demi-vie' }],
    objectives: [
      'Trouver une primitive d\'une fonction usuelle.',
      'Calculer une intégrale et l\'interpréter comme une aire ou une quantité cumulée.',
      'Calculer une valeur moyenne.',
      'Approcher une aire par la méthode des trapèzes.',
      'Calculer une aire sous la courbe des concentrations (AUC) et une clairance.'
    ],
    keyPoints: [
      {
        title: '1. Primitives : dériver à l\'envers',
        content: r`:::definition
$F$ est une **primitive** de $f$ sur un intervalle $I$ si $F' = f$ sur $I$.
:::

:::exemple
$F(t) = t^{2}$ est une primitive de $f(t) = 2t$. Mais $t^{2} + 5$ en est une aussi, car la dérivée de $5$ est nulle.
:::

:::propriete
Sur un intervalle, deux primitives d'une même fonction diffèrent d'une constante.
:::

| Fonction | Une primitive | Conditions |
|:---:|:---:|:---:|
| $k$ | $kx$ | $k$ constante |
| $x^{n}$ | $\dfrac{x^{n+1}}{n+1}$ | $n$ entier, $n \neq -1$ |
| $\dfrac{1}{x^{2}}$ | $-\dfrac{1}{x}$ | $x \neq 0$ |
| $\dfrac{1}{x}$ | $\ln x$ | $x > 0$ |
| $e^{ax}$ | $\dfrac{1}{a}e^{ax}$ | $a \neq 0$ |
| $\cos x$ | $\sin x$ | |
| $\sin x$ | $-\cos x$ | |

Quand la variable peut s'annuler au dénominateur (pour $n$ négatif, par exemple), on travaille sur un intervalle qui ne contient pas $0$.

:::exemple Vérifier une primitive
Une primitive de $e^{-0{,}2t}$ est $-5e^{-0{,}2t}$. En effet, la dérivée de $-5e^{-0{,}2t}$ est $-5 \times (-0{,}2)e^{-0{,}2t} = e^{-0{,}2t}$.
:::

:::propriete Formes composées
• $u'e^{u}$ a pour primitive $e^{u}$ ;
• $\dfrac{u'}{u}$ a pour primitive $\ln u$, si $u > 0$ ;
• $u'u^{n}$ a pour primitive $\dfrac{u^{n+1}}{n+1}$, pour $n$ entier positif.
:::

:::question Trouver une primitive de $\dfrac{2t}{t^{2} + 1}$.
C'est la forme $\dfrac{u'}{u}$ avec $u = t^{2} + 1 > 0$. Une primitive est $\ln(t^{2} + 1)$.
:::`
      },
      {
        title: '2. L\'intégrale : une aire',
        content: r`:::definition
Soit $f$ une fonction continue sur $[a ; b]$ et $F$ une primitive de $f$. L'**intégrale** de $f$ de $a$ à $b$ est
$$\int_a^b f(t)\,dt = F(b) - F(a).$$
On note aussi cette différence $\Big[F(t)\Big]_a^b$. Le résultat ne dépend pas de la primitive choisie.
:::

:::propriete
Si $f$ est positive sur $[a ; b]$, cette intégrale est l'**aire** comprise entre la courbe, l'axe horizontal et les droites $t = a$ et $t = b$.
:::

:::exemple
$\displaystyle\int_1^3 (2t + 1)\,dt = \Big[t^{2} + t\Big]_1^3 = 12 - 2 = 10$.
:::

:::idee L'intégrale d'un débit est une quantité
Si $d(t)$ est un débit en mL/min, alors $\displaystyle\int_0^{10} d(t)\,dt$ est le volume passé en $10$ minutes, en mL. On additionne une infinité de petits volumes « débit $\times$ durée ».
:::

:::attention
Si $f$ est négative, l'intégrale est négative : elle vaut l'opposé de l'aire. Une aire, elle, est toujours positive.
:::`
      },
      {
        title: '3. Les propriétés de l\'intégrale',
        content: r`:::propriete
Pour $f$ et $g$ continues, et $k$ constante :
• **linéarité** : $\displaystyle\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\displaystyle\int_a^b kf = k\int_a^b f$ ;
• **relation de Chasles** : $\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$ ;
• **ordre** : si $f \leq g$ sur $[a ; b]$, avec $a \leq b$, alors $\displaystyle\int_a^b f \leq \int_a^b g$. En particulier, si $f \geq 0$, son intégrale est positive.
:::

:::exemple Chasles
L'exposition de $0$ à $4$ h vaut $30$ mg·h/L, et celle de $4$ à $12$ h vaut $25$ mg·h/L. L'exposition de $0$ à $12$ h vaut $55$ mg·h/L.
:::

:::propriete Aire entre deux courbes
Si $f \geq g$ sur $[a ; b]$, l'aire entre les deux courbes est $\displaystyle\int_a^b (f - g)$.
:::

:::exemple Gain d'une nouvelle forme
De $0$ à $2$ h, une nouvelle forme donne $f(t) = 6t$ et l'ancienne $g(t) = 3t^{2}$ (en mg/L). Comme $6t - 3t^{2} = 3t(2 - t) \geq 0$, le gain d'exposition est $\displaystyle\int_0^2 (6t - 3t^{2})\,dt = \Big[3t^{2} - t^{3}\Big]_0^2 = 4$ mg·h/L.
:::

:::question Sachant que l'intégrale de $f$ de 0 à 5 vaut 12, et de 0 à 2 vaut 7, que vaut-elle de 2 à 5 ?
D'après la relation de Chasles, $12 - 7 = 5$.
:::`
      },
      {
        title: '4. La valeur moyenne',
        content: r`:::definition
Pour $a < b$, la **valeur moyenne** de $f$ sur $[a ; b]$ est
$$\mu = \frac{1}{b-a}\int_a^b f(t)\,dt.$$
:::

:::idee
C'est la hauteur du rectangle, de base $[a ; b]$, qui a la même aire que le domaine sous la courbe.
:::

:::exemple
$C(t) = 12 - 2t$ (en mg/L) sur $[0 ; 6]$. On calcule $\displaystyle\int_0^6 (12 - 2t)\,dt = \Big[12t - t^{2}\Big]_0^6 = 36$. La concentration moyenne est $\dfrac{36}{6} = 6$ mg/L.
:::

:::question Quelle différence d'unité y a-t-il entre l'intégrale et la valeur moyenne ?
L'intégrale est en mg·h/L (concentration $\times$ durée). La valeur moyenne est en mg/L, car on a divisé par la durée.
:::`
      },
      {
        title: '5. La méthode des trapèzes : une aire à partir de mesures',
        content: r`En pratique, on ne connaît pas la formule de $C(t)$. On a quelques prises de sang. On relie alors les points par des segments, et on additionne les aires des trapèzes.

<svg class="geo-svg-figure" viewBox="0 0 440 240" width="440" height="240" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre mesures reliées par des segments : 0 à 0 heure, 4 à 1 heure, 3 à 3 heures, 1 à 5 heures. Sous les segments, trois domaines coloriés d'aires 2, 7 et 4, soit 13 au total." xmlns="http://www.w3.org/2000/svg"><path d="M48,200 L48,200 L114,60.8 L114,200 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.18"/><line x1="114" y1="200" x2="114" y2="60.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M114,200 L114,60.8 L245.9,95.6 L245.9,200 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18"/><line x1="245.9" y1="200" x2="245.9" y2="95.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M245.9,200 L245.9,95.6 L377.8,165.2 L377.8,200 Z" fill="var(--fig-violet, #7c3aed)" fill-opacity="0.18"/><line x1="377.8" y1="200" x2="377.8" y2="165.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="48" y1="200" x2="432" y2="200" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,200 L428.7,196.7 L428.7,203.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="200" x2="48" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M48,8 L44.7,15.3 L51.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="200" x2="48" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="48" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="114" y1="200" x2="114" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="114" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="179.9" y1="200" x2="179.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="179.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="245.9" y1="200" x2="245.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="245.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="311.9" y1="200" x2="311.9" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="311.9" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="377.8" y1="200" x2="377.8" y2="205" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="377.8" y="219" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="43" y1="165.2" x2="48" y2="165.2" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="169.7" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="43" y1="130.4" x2="48" y2="130.4" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="134.9" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="43" y1="95.6" x2="48" y2="95.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="100.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="43" y1="60.8" x2="48" y2="60.8" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="65.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="434" y="235" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">t (h)</text><text x="58" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">C (mg/L)</text><path d="M48,200 L114,60.8 L245.9,95.6 L377.8,165.2" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-linejoin="round"/><circle cx="48" cy="200" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="114" cy="60.8" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="245.9" cy="95.6" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="377.8" cy="165.2" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="91.5" y="168.7" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">aire 2</text><text x="179.9" y="140.8" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">aire 7</text><text x="302" y="168.7" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">aire 4</text></svg>

:::propriete Aire d'un trapèze
Entre deux instants séparés de $h$, avec les valeurs $y_1$ et $y_2$ :
$$\text{aire} = h \times \frac{y_1 + y_2}{2}.$$
:::

:::exemple Les mesures de la figure
| $t$ (h) | $0$ | $1$ | $3$ | $5$ |
|:---|:---:|:---:|:---:|:---:|
| $C$ (mg/L) | $0$ | $4$ | $3$ | $1$ |

• De $0$ à $1$ h : $1 \times \dfrac{0 + 4}{2} = 2$.
• De $1$ à $3$ h : $2 \times \dfrac{4 + 3}{2} = 7$.
• De $3$ à $5$ h : $2 \times \dfrac{3 + 1}{2} = 4$.
• Total : environ $13$ mg·h/L.
:::

:::question Une concentration décroît en suivant une courbe convexe. Les trapèzes donnent-ils trop, ou pas assez ?
Trop. Les segments passent au-dessus d'une courbe convexe, donc chaque trapèze dépasse un peu l'aire réelle. Des mesures plus rapprochées réduisent cet écart.
:::`
      },
      {
        title: '6. AUC et clairance d\'un médicament',
        content: r`L'**aire sous la courbe** des concentrations se note **AUC** (de l'anglais *area under the curve*). Elle mesure l'exposition totale de l'organisme.

:::theoreme
Après une injection intraveineuse, $C(t) = C_0e^{-kt}$ avec $k > 0$. L'AUC de $0$ à l'infini vaut
$$\text{AUC} = \frac{C_0}{k}.$$
:::

:::demonstration
1. Une primitive de $C_0e^{-kt}$ est $-\dfrac{C_0}{k}e^{-kt}$.
2. Donc $\displaystyle\int_0^T C_0e^{-kt}\,dt = -\frac{C_0}{k}e^{-kT} + \frac{C_0}{k} = \frac{C_0}{k}\left(1 - e^{-kT}\right)$.
3. Quand $T$ tend vers $+\infty$, $e^{-kT}$ tend vers $0$, et l'aire tend vers $\dfrac{C_0}{k}$.
:::

:::definition Clairance
La **clairance** est le volume de sang entièrement débarrassé du médicament par unité de temps. Par voie intraveineuse :
$$CL = \frac{\text{Dose}}{\text{AUC}}.$$
:::

:::exemple
Dose de $500$ mg, $C_0 = 10$ mg/L et $k = 0{,}2$ par heure. Alors $\text{AUC} = \dfrac{10}{0{,}2} = 50$ mg·h/L et $CL = \dfrac{500}{50} = 10$ L/h.
:::

:::definition Biodisponibilité
Par voie orale, seule une fraction $F$ de la dose atteint la circulation générale : c'est la **biodisponibilité**, avec $0 < F \leq 1$. À dose égale,
$$F = \frac{\text{AUC orale}}{\text{AUC intraveineuse}}.$$
La clairance se calcule alors avec la dose réellement passée dans le sang : $CL = \dfrac{F \times \text{Dose}}{\text{AUC orale}}$.
:::

:::question À dose égale, l'AUC orale vaut 30 mg·h/L et l'AUC intraveineuse 50 mg·h/L. Quelle fraction du comprimé est utile ?
$F = \dfrac{30}{50} = 0{,}6$ : $60$ % de la dose atteint la circulation générale.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une intégrale avec une primitive',
        example: r`Calculer $\displaystyle\int_1^3 (2t + 1)\,dt$.`,
        steps: [
          r`**Trouver une primitive.** $F(t) = t^{2} + t$, car $F'(t) = 2t + 1$.`,
          r`**Calculer aux bornes.** $F(3) = 9 + 3 = 12$ et $F(1) = 1 + 1 = 2$.`,
          r`**Soustraire.** $F(3) - F(1) = 10$.`,
          r`**Contrôler.** C'est l'aire d'un trapèze de largeur $2$, entre les hauteurs $3$ et $7$ : $2 \times \dfrac{3 + 7}{2} = 10$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'AUC d\'une décroissance exponentielle',
        example: r`$C(t) = 20e^{-0{,}25t}$ (en mg/L, $t$ en h). Calculer l'AUC de $0$ à l'infini.`,
        steps: [
          r`**Trouver une primitive.** $\dfrac{20}{-0{,}25} = -80$, donc une primitive est $-80e^{-0{,}25t}$.`,
          r`**Intégrer de $0$ à $T$.** On obtient $-80e^{-0{,}25T} - (-80) = 80\left(1 - e^{-0{,}25T}\right)$.`,
          r`**Passer à la limite.** $e^{-0{,}25T}$ tend vers $0$, donc l'AUC vaut $80$ mg·h/L.`,
          r`**Contrôler.** $\dfrac{C_0}{k} = \dfrac{20}{0{,}25} = 80$.`
        ]
      },
      {
        title: 'Méthode : Appliquer la méthode des trapèzes',
        example: r`Concentrations $8$ ; $6$ ; $2$ mg/L mesurées à $t = 0$, $2$ et $4$ h.`,
        steps: [
          r`**Découper.** Deux trapèzes, chacun de largeur $2$ h.`,
          r`**Calculer chaque aire.** $2 \times \dfrac{8 + 6}{2} = 14$ et $2 \times \dfrac{6 + 2}{2} = 8$.`,
          r`**Additionner.** De $0$ à $4$ h, l'AUC est d'environ $14 + 8 = 22$ mg·h/L.`,
          r`**Contrôler.** La concentration moyenne serait $\dfrac{22}{4} = 5{,}5$ mg/L, bien comprise entre $2$ et $8$.`
        ]
      }
    ],
    traps: [
      r`Oublier de soustraire $F(a)$ : pour une exponentielle, $F(0)$ n'est pas nul.`,
      r`Prendre $-ke^{-kt}$ pour primitive de $e^{-kt}$ : c'est $-\dfrac{1}{k}e^{-kt}$. En dérivant, on vérifie.`,
      r`Confondre l'intégrale et la valeur moyenne, qui est l'intégrale **divisée** par $b - a$.`,
      r`Utiliser la même largeur pour tous les trapèzes, alors que les mesures ne sont pas régulières.`,
      r`Oublier l'unité d'une AUC : mg·h/L, une concentration multipliée par une durée.`,
      r`Lire une intégrale comme une aire quand la fonction change de signe.`
    ],
    recap: [
      r`$F$ est une primitive de $f$ si $F' = f$. Une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$.`,
      r`$\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$ : c'est l'aire sous la courbe si $f \geq 0$.`,
      r`Valeur moyenne : $\dfrac{1}{b-a}\displaystyle\int_a^b f(t)\,dt$.`,
      r`Trapèze : largeur $\times$ moyenne des deux hauteurs.`,
      r`Injection intraveineuse : $\text{AUC} = \dfrac{C_0}{k}$ et $CL = \dfrac{\text{Dose}}{\text{AUC}}$.`,
      r`Voie orale : $F = \dfrac{\text{AUC orale}}{\text{AUC intraveineuse}}$, à dose égale.`
    ],
    flashcards: [
      { q: r`Une primitive de $e^{ax}$, avec $a \neq 0$ ?`, a: r`$\dfrac{1}{a}e^{ax}$.` },
      { q: r`Valeur moyenne de $f$ sur $[a ; b]$ ?`, a: r`$\dfrac{1}{b - a}\displaystyle\int_a^b f(t)\,dt$.` },
      { q: r`AUC de $0$ à l'infini pour $C(t) = C_0e^{-kt}$ ?`, a: r`$\dfrac{C_0}{k}$.` },
      { q: 'Clairance d\'un médicament injecté par voie intraveineuse ?', a: r`$CL = \dfrac{\text{Dose}}{\text{AUC}}$.` },
      { q: r`Biodisponibilité $F$ ?`, a: r`La fraction de la dose orale qui atteint la circulation : $F = \dfrac{\text{AUC orale}}{\text{AUC intraveineuse}}$, à dose égale.` },
      { q: r`Aire d'un trapèze de largeur $h$ entre les valeurs $y_1$ et $y_2$ ?`, a: r`$h \times \dfrac{y_1 + y_2}{2}$.` },
      { q: r`Une primitive de $\dfrac{u'}{u}$, avec $u > 0$ ?`, a: r`$\ln u$.` }
    ]
  };
})();

/**
 * Cours sante-06 : dérivées, variations et courbes de concentration. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-06'] = {
    title: 'PS-06 : Dérivées, variations et courbes de concentration',
    domain: 'Fonctions et suites',
    intro: r`Après la prise d'un comprimé, la concentration du médicament dans le sang monte, atteint un maximum, puis redescend. À quel moment est le pic ? À quelle vitesse la concentration baisse-t-elle ensuite ?

**La question du chapitre :** comment lire l'évolution d'une grandeur sur sa formule ? L'outil est la dérivée : c'est une vitesse, et son signe dit si la grandeur monte ou descend.`,
    prerequis: [{ id: 'sante-04', pour: 'fonction exponentielle' }, { id: 'sante-05', pour: 'logarithme' }, { pour: 'signe d\'une expression, équation d\'une droite' }],
    objectives: [
      'Interpréter un nombre dérivé comme une vitesse et comme une pente.',
      r`Dériver une somme, un produit, un quotient et une composée ($e^{u}$, $\ln u$, $u^{n}$, $\sqrt{u}$).`,
      'Dresser un tableau de variations et trouver un maximum.',
      'Écrire l\'équation d\'une tangente.',
      'Reconnaître une fonction convexe ou concave et un point d\'inflexion.'
    ],
    keyPoints: [
      {
        title: '1. La dérivée : une vitesse et une pente',
        content: r`:::idee
Entre deux instants proches $a$ et $a + h$, la vitesse moyenne d'évolution est $\dfrac{f(a+h) - f(a)}{h}$. Quand $h$ devient très petit, elle s'approche de la vitesse à l'instant $a$.
:::

:::definition Nombre dérivé
$$f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h},$$
quand cette limite existe et est un nombre réel.
:::

:::propriete Deux lectures de $f'(a)$
• **Vitesse** : si $C$ est en mg/L et $t$ en heures, $C'(a)$ est en mg/L **par heure**. Un signe négatif signifie que $C$ diminue.
• **Pente** : $f'(a)$ est le coefficient directeur de la tangente à la courbe au point d'abscisse $a$.
:::

:::propriete Équation de la tangente en $a$
$$y = f'(a)(x - a) + f(a).$$
:::

:::exemple
$C(t) = 10e^{-0{,}2t}$ (en mg/L) a pour dérivée $C'(t) = -2e^{-0{,}2t}$. Au début, $C'(0) = -2$ : la concentration diminue de $2$ mg/L par heure à cet instant.
:::

:::question À l'instant $a$, $C'(a) = 0$. Que fait la concentration ?
Sa vitesse est nulle à cet instant : la tangente est horizontale. C'est ce qui se passe au pic, mais il faut étudier le signe de $C'$ autour de $a$ pour l'affirmer.
:::`
      },
      {
        title: '2. Dériver : les formules de base',
        content: r`| Fonction | Dérivée | Valable pour |
|:---:|:---:|:---:|
| constante | $0$ | $x \in \mathbb{R}$ |
| $x^{n}$, $n$ entier, $n \geq 1$ | $nx^{n-1}$ | $x \in \mathbb{R}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^{2}}$ | $x \neq 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |
| $e^{x}$ | $e^{x}$ | $x \in \mathbb{R}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |

:::propriete Opérations
• $(u + v)' = u' + v'$ et $(ku)' = ku'$, pour $k$ constante ;
• $(uv)' = u'v + uv'$ ;
• $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^{2}}$, là où $v$ ne s'annule pas.
:::

:::exemple Un produit
$f(t) = t\,e^{t}$, avec $u = t$ et $v = e^{t}$, donc $u' = 1$ et $v' = e^{t}$. On obtient
$$f'(t) = 1 \times e^{t} + t \times e^{t} = (1 + t)e^{t}.$$
:::

:::exemple Un quotient
$g(t) = \dfrac{t}{t + 2}$, avec $u = t$ et $v = t + 2$ :
$$g'(t) = \frac{(t + 2) - t}{(t+2)^{2}} = \frac{2}{(t+2)^{2}}.$$
:::

:::attention
$(uv)'$ n'est pas $u'v'$. Avec $u = v = x$, $(x \times x)' = 2x$, alors que $u'v' = 1$.
:::`
      },
      {
        title: '3. Dériver une fonction composée',
        content: r`Dans les modèles de santé, l'exposant est presque toujours une expression, comme $-0{,}5t$. Il faut alors **multiplier par la dérivée de l'intérieur**.

:::propriete
Si $u$ est dérivable :
• $(e^{u})' = u'e^{u}$ ;
• $(\ln u)' = \dfrac{u'}{u}$, avec $u > 0$ ;
• $(u^{n})' = nu'u^{n-1}$ ;
• $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$, avec $u > 0$.
:::

:::exemple
• $e^{-0{,}5t}$ : $u = -0{,}5t$ et $u' = -0{,}5$, donc la dérivée est $-0{,}5e^{-0{,}5t}$.
• $\ln(t^{2} + 1)$ : $u' = 2t$, donc la dérivée est $\dfrac{2t}{t^{2}+1}$.
• $(3t + 1)^{4}$ : $u' = 3$, donc la dérivée est $4 \times 3 \times (3t+1)^{3} = 12(3t+1)^{3}$.
• $\sqrt{4t + 1}$ : $u' = 4$, donc la dérivée est $\dfrac{4}{2\sqrt{4t+1}} = \dfrac{2}{\sqrt{4t+1}}$.
:::

:::question Quelle est la dérivée de $6e^{-2t}$ ?
$6 \times (-2)e^{-2t} = -12e^{-2t}$. Oublier le facteur $-2$ donnerait une dérivée positive, alors que la fonction est décroissante.
:::`
      },
      {
        title: '4. Du signe de la dérivée aux variations',
        content: r`:::theoreme
Soit $f$ dérivable sur un intervalle $I$.
• Si $f' > 0$ sur $I$, sauf peut-être en quelques points isolés où elle est nulle, alors $f$ est strictement croissante sur $I$.
• Si $f' < 0$ dans les mêmes conditions, alors $f$ est strictement décroissante sur $I$.
:::

:::propriete Extremum
Si $f'$ s'annule en $a$ **en changeant de signe**, alors $f$ a un maximum local ($+$ puis $-$) ou un minimum local ($-$ puis $+$) en $a$.
:::

:::exemple Le pic après une prise orale
$C(t) = 20te^{-0{,}5t}$ pour $t \geq 0$ (en mg/L, $t$ en heures). On trouve $C'(t) = 20(1 - 0{,}5t)e^{-0{,}5t}$. Comme $e^{-0{,}5t} > 0$, le signe est celui de $1 - 0{,}5t$.

| $t$ | $0$ à $2$ | $2$ | après $2$ |
|:---|:---:|:---:|:---:|
| $C'(t)$ | $+$ | $0$ | $-$ |
| $C(t)$ | monte | pic | descend |

Le pic est à $t = 2$ h et vaut $C(2) = 40e^{-1} \approx 14{,}7$ mg/L.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de C(t) égal 20 t exponentielle de moins 0,5 t. La concentration monte de 0 à 2 heures, atteint un pic d'environ 14,7 milligrammes par litre où la tangente est horizontale, puis redescend lentement vers 0." xmlns="http://www.w3.org/2000/svg"><line x1="48" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="210" x2="48" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M48,8 L44.7,15.3 L51.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="118.9" y1="210" x2="118.9" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="118.9" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="189.9" y1="210" x2="189.9" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="189.9" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="260.8" y1="210" x2="260.8" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="260.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="331.8" y1="210" x2="331.8" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="331.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="402.7" y1="210" x2="402.7" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="402.7" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="43" y1="158.9" x2="48" y2="158.9" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="163.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="43" y1="107.8" x2="48" y2="107.8" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="112.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="43" y1="56.7" x2="48" y2="56.7" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="61.2" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">15</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">t (h)</text><text x="58" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">C (mg/L)</text><line x1="65.7" y1="59.6" x2="182.8" y2="59.6" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="118.9" y1="59.6" x2="118.9" y2="210" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M48,210 L52,188.1 L56,168.6 L60.1,151.4 L64.1,136.1 L68.1,122.7 L72.1,111 L76.1,100.9 L80.2,92.2 L84.2,84.8 L88.2,78.5 L92.2,73.3 L96.2,69.1 L100.3,65.8 L104.3,63.3 L108.3,61.4 L112.3,60.3 L116.3,59.7 L120.4,59.6 L124.4,60 L128.4,60.8 L132.4,62 L136.4,63.5 L140.5,65.2 L144.5,67.3 L148.5,69.5 L152.5,71.9 L156.5,74.5 L160.6,77.3 L164.6,80.1 L168.6,83 L172.6,86 L176.6,89.1 L180.7,92.2 L184.7,95.3 L188.7,98.4 L192.7,101.5 L196.7,104.7 L200.8,107.8 L204.8,110.9 L208.8,113.9 L212.8,117 L216.8,119.9 L220.9,122.9 L224.9,125.8 L228.9,128.6 L232.9,131.4 L236.9,134.1 L241,136.7 L245,139.3 L249,141.9 L253,144.3 L257,146.7 L261.1,149.1 L265.1,151.3 L269.1,153.5 L273.1,155.7 L277.1,157.8 L281.2,159.8 L285.2,161.7 L289.2,163.6 L293.2,165.4 L297.2,167.2 L301.3,168.9 L305.3,170.5 L309.3,172.1 L313.3,173.7 L317.3,175.2 L321.4,176.6 L325.4,178 L329.4,179.3 L333.4,180.6 L337.4,181.8 L341.5,183 L345.5,184.1 L349.5,185.2 L353.5,186.3 L357.5,187.3 L361.6,188.3 L365.6,189.2 L369.6,190.1 L373.6,190.9 L377.7,191.8 L381.7,192.6 L385.7,193.3 L389.7,194.1 L393.7,194.8 L397.8,195.4 L401.8,196.1 L405.8,196.7 L409.8,197.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="118.9" cy="59.6" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="118.9" y="50.6" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">pic : tangente horizontale</text><text x="236" y="118" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">C′ < 0 : elle baisse</text><text x="110.1" y="189.6" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="14" font-family="system-ui, sans-serif">C′ > 0</text></svg>

:::contre-exemple Dérivée nulle sans extremum
$f(t) = (t - 2)^{3}$ a pour dérivée $3(t-2)^{2}$, nulle en $2$ mais positive des deux côtés. La fonction continue de croître : il n'y a pas d'extremum.
:::

:::question Pourquoi factoriser la dérivée par l'exponentielle ?
Une exponentielle est toujours strictement positive. Il ne reste donc à étudier que le signe de l'autre facteur, en général très simple.
:::`
      },
      {
        title: '5. Convexité : comment la courbe se courbe',
        content: r`La dérivée dit si la courbe monte. La dérivée **seconde** $f''$, qui est la dérivée de $f'$, dit comment elle se courbe.

:::definition
Sur un intervalle :
• $f$ est **convexe** si sa courbe est au-dessus de ses tangentes ; c'est le cas quand $f'' \geq 0$ ;
• $f$ est **concave** si sa courbe est au-dessous de ses tangentes ; c'est le cas quand $f'' \leq 0$.
:::

:::definition Point d'inflexion
C'est un point où la courbe traverse sa tangente : $f''$ s'y annule en changeant de signe.
:::

:::exemple
Pour $C(t) = 20te^{-0{,}5t}$, on obtient $C''(t) = 5(t - 4)e^{-0{,}5t}$. Donc $C$ est concave avant $t = 4$ et convexe après. À $4$ h, la concentration baisse au rythme le plus rapide ; ensuite, la baisse ralentit.
:::

:::question Au point d'inflexion d'une courbe épidémique qui monte, que se passe-t-il ?
Le nombre de cas continue d'augmenter, mais la vitesse de hausse $f'$ est à son maximum : à partir de là, l'épidémie ralentit.
:::

:::remarque Parité
$f$ est **paire** si $f(-x) = f(x)$ : la courbe est symétrique par rapport à l'axe des ordonnées ($x^{2}$). Elle est **impaire** si $f(-x) = -f(x)$ : la courbe est symétrique par rapport à l'origine ($x^{3}$).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver le pic de concentration',
        example: r`Après une prise orale, $C(t) = 12te^{-0{,}25t}$ (en mg/L, $t$ en h, $t \geq 0$). Quand la concentration est-elle maximale ?`,
        steps: [
          r`**Dériver le produit.** Avec $u = 12t$ et $v = e^{-0{,}25t}$ : $C'(t) = 12e^{-0{,}25t} + 12t \times (-0{,}25)e^{-0{,}25t}$.`,
          r`**Factoriser par l'exponentielle.** $C'(t) = (12 - 3t)e^{-0{,}25t}$.`,
          r`**Étudier le signe.** $e^{-0{,}25t} > 0$, donc on regarde $12 - 3t$ : positif avant $t = 4$, négatif après.`,
          r`**Conclure.** $C$ croît sur $[0 ; 4]$, puis décroît. Le pic est à $4$ h et vaut $C(4) = 48e^{-1} \approx 17{,}7$ mg/L.`
        ]
      },
      {
        title: 'Méthode : Écrire l\'équation d\'une tangente',
        example: r`Tangente à la courbe de $C(t) = 10e^{-0{,}2t}$ au point d'abscisse $0$.`,
        steps: [
          r`**Calculer la valeur.** $C(0) = 10$.`,
          r`**Calculer la pente.** $C'(t) = -2e^{-0{,}2t}$, donc $C'(0) = -2$.`,
          r`**Remplacer dans la formule.** $y = -2(t - 0) + 10$, soit $y = -2t + 10$.`,
          r`**Contrôler.** En $t = 0$, on trouve bien $y = 10$. La pente est négative, comme attendu pour une élimination.`
        ]
      },
      {
        title: 'Méthode : Trouver un maximum sur un intervalle fermé',
        example: r`Une grandeur vaut $f(t) = t^{3} - 6t^{2} + 9t + 2$ sur $[0 ; 5]$. Quel est son maximum ?`,
        steps: [
          r`**Dériver et factoriser.** $f'(t) = 3t^{2} - 12t + 9 = 3(t - 1)(t - 3)$.`,
          r`**Étudier le signe.** $f'$ est positive sur $[0 ; 1]$, négative sur $[1 ; 3]$, positive sur $[3 ; 5]$.`,
          r`**Calculer les valeurs candidates.** Maximum local : $f(1) = 6$. Borne : $f(5) = 125 - 150 + 45 + 2 = 22$.`,
          r`**Conclure.** Le maximum sur $[0 ; 5]$ est $22$, atteint à la borne $t = 5$. On compare toujours avec les bornes.`
        ]
      }
    ],
    traps: [
      r`Dériver un produit en multipliant les dérivées : $(uv)' = u'v + uv'$.`,
      r`Oublier le facteur $u'$ : $(e^{-2t})' = -2e^{-2t}$.`,
      r`Conclure à un extremum dès que $f'(a) = 0$ : il faut un **changement de signe**.`,
      r`Oublier de comparer avec les bornes d'un intervalle fermé.`,
      r`Donner une vitesse sans unité : c'est l'unité de la grandeur divisée par l'unité de temps.`,
      r`Confondre « la concentration diminue » et « la vitesse diminue » : la première information vient de $C'$, la seconde de $C''$.`
    ],
    recap: [
      r`$f'(a)$ est la vitesse d'évolution en $a$ et la pente de la tangente.`,
      r`Tangente en $a$ : $y = f'(a)(x - a) + f(a)$.`,
      r`$(uv)' = u'v + uv'$ et $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^{2}}$.`,
      r`$(e^{u})' = u'e^{u}$, $(\ln u)' = \dfrac{u'}{u}$ et $(u^{n})' = nu'u^{n-1}$.`,
      r`$f' > 0$ : $f$ croît. $f' < 0$ : $f$ décroît.`,
      r`Extremum local : $f'$ s'annule en changeant de signe.`,
      r`$f'' \geq 0$ : convexe. $f'' \leq 0$ : concave. Changement de signe de $f''$ : point d'inflexion.`
    ],
    flashcards: [
      { q: r`Dérivée de $e^{u}$ ?`, a: r`$u'e^{u}$.` },
      { q: r`Dérivée de $\ln u$ ?`, a: r`$\dfrac{u'}{u}$.` },
      { q: r`Dérivée de $uv$ ?`, a: r`$u'v + uv'$.` },
      { q: r`Équation de la tangente en $a$ ?`, a: r`$y = f'(a)(x - a) + f(a)$.` },
      { q: r`Abscisse du maximum de $te^{-kt}$, avec $k > 0$ ?`, a: r`$t = \dfrac{1}{k}$, car la dérivée est $(1 - kt)e^{-kt}$.` },
      { q: r`Quelle condition sur $f'$ donne un extremum en $a$ ?`, a: r`$f'$ s'annule en $a$ **en changeant de signe**.` },
      { q: r`Que signifie $f'' \geq 0$ sur un intervalle ?`, a: r`$f$ est convexe : sa courbe est au-dessus de ses tangentes.` }
    ]
  };
})();

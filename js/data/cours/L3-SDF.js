/**
 * Cours L3-SDF : suites et séries de fonctions. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-SDF'] = {
    title: 'Suites et séries de fonctions : Convergences simple, uniforme et normale',
    domain: 'Analyse',
    intro: r`Des fonctions $f_n$ se rapprochent d'une fonction $f$. Si toutes les $f_n$ sont continues, $f$ l'est-elle ? L'intégrale de $f$ est-elle la limite des intégrales ? La dérivée est-elle la limite des dérivées ?

**La réponse est non en général.** Tout dépend de la façon dont $f_n$ se rapproche de $f$. Ce chapitre distingue plusieurs modes de convergence, et dit lequel autorise chaque échange de limites.`,
    prerequis: [
      { id: 'L2-SER', pour: 'convergence des séries numériques, séries de Riemann et géométriques' },
      { id: 'L3-CMP', pour: 'compacité, pour le théorème de Dini' },
      { id: 'L3-BAN', pour: 'suites de Cauchy et complétude' }
    ],
    objectives: [
      r`Trouver la limite simple d'une suite de fonctions.`,
      r`Décider si la convergence est uniforme en calculant ou en majorant $\|f_n - f\|_\infty$.`,
      r`Démontrer qu'une limite uniforme de fonctions continues est continue.`,
      r`Montrer qu'une série de fonctions converge normalement, ou uniformément sans converger normalement.`,
      r`Justifier l'échange d'une somme avec une limite, une intégrale ou une dérivée.`,
      r`Énoncer et utiliser les théorèmes de Dini et de Weierstrass.`
    ],
    keyPoints: [
      {
        title: r`1. Convergence simple : on fixe un point et on regarde`,
        content: r`Dans tout le chapitre, $A$ est un ensemble non vide, souvent un intervalle. Les fonctions vont de $A$ dans $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.

:::idee
Pour chaque $x$ fixé, $(f_n(x))_n$ est une suite de nombres. On sait étudier sa limite : on le fait point par point.
:::

:::definition Convergence simple
La suite $(f_n)$ **converge simplement** vers $f$ sur $A$ si, pour tout $x \in A$, $f_n(x) \to f(x)$ quand $n \to +\infty$.
:::

:::exemple La suite $f_n(x) = x^n$ sur $[0 ; 1]$
• Si $0 \le x < 1$, alors $x^n \to 0$.
• Si $x = 1$, alors $x^n = 1$ pour tout $n$.

La limite simple est donc la fonction $f$ égale à $0$ sur $[0 ; 1[$ et à $1$ en $x = 1$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 245" width="400" height="245" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbes de x puissance n sur l'intervalle de 0 à 1, pour n égal à 1, 3, 8 et 30. Elles s'écrasent sur l'axe horizontal avant 1 mais passent toutes par le point de coordonnées 1 et 1." xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="214" x2="365" y2="214" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="45" y1="214" x2="45" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M45 214 L48.3 211.8 L51.7 209.6 L55 207.3 L58.3 205.1 L61.7 202.9 L65 200.7 L68.3 198.4 L71.7 196.2 L75 194 L78.3 191.8 L81.7 189.6 L85 187.3 L88.3 185.1 L91.7 182.9 L95 180.7 L98.3 178.4 L101.7 176.2 L105 174 L108.3 171.8 L111.7 169.6 L115 167.3 L118.3 165.1 L121.7 162.9 L125 160.7 L128.3 158.4 L131.7 156.2 L135 154 L138.3 151.8 L141.7 149.6 L145 147.3 L148.3 145.1 L151.7 142.9 L155 140.7 L158.3 138.4 L161.7 136.2 L165 134 L168.3 131.8 L171.7 129.6 L175 127.3 L178.3 125.1 L181.7 122.9 L185 120.7 L188.3 118.4 L191.7 116.2 L195 114 L198.3 111.8 L201.7 109.6 L205 107.3 L208.3 105.1 L211.7 102.9 L215 100.7 L218.3 98.4 L221.7 96.2 L225 94 L228.3 91.8 L231.7 89.6 L235 87.3 L238.3 85.1 L241.7 82.9 L245 80.7 L248.3 78.4 L251.7 76.2 L255 74 L258.3 71.8 L261.7 69.6 L265 67.3 L268.3 65.1 L271.7 62.9 L275 60.7 L278.3 58.4 L281.7 56.2 L285 54 L288.3 51.8 L291.7 49.6 L295 47.3 L298.3 45.1 L301.7 42.9 L305 40.7 L308.3 38.4 L311.7 36.2 L315 34 L318.3 31.8 L321.7 29.6 L325 27.3 L328.3 25.1 L331.7 22.9 L335 20.7 L338.3 18.4 L341.7 16.2 L345 14" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 214 L48.3 214 L51.7 214 L55 214 L58.3 214 L61.7 214 L65 213.9 L68.3 213.9 L71.7 213.9 L75 213.8 L78.3 213.7 L81.7 213.6 L85 213.5 L88.3 213.4 L91.7 213.2 L95 213.1 L98.3 212.9 L101.7 212.7 L105 212.4 L108.3 212.1 L111.7 211.8 L115 211.5 L118.3 211.1 L121.7 210.7 L125 210.2 L128.3 209.7 L131.7 209.2 L135 208.6 L138.3 208 L141.7 207.3 L145 206.6 L148.3 205.8 L151.7 205 L155 204.1 L158.3 203.2 L161.7 202.2 L165 201.2 L168.3 200.1 L171.7 198.9 L175 197.7 L178.3 196.4 L181.7 195.1 L185 193.7 L188.3 192.2 L191.7 190.6 L195 189 L198.3 187.3 L201.7 185.5 L205 183.7 L208.3 181.7 L211.7 179.7 L215 177.6 L218.3 175.4 L221.7 173.2 L225 170.8 L228.3 168.4 L231.7 165.8 L235 163.2 L238.3 160.5 L241.7 157.7 L245 154.7 L248.3 151.7 L251.7 148.6 L255 145.4 L258.3 142.1 L261.7 138.7 L265 135.1 L268.3 131.5 L271.7 127.7 L275 123.9 L278.3 119.9 L281.7 115.8 L285 111.6 L288.3 107.3 L291.7 102.8 L295 98.3 L298.3 93.6 L301.7 88.8 L305 83.8 L308.3 78.7 L311.7 73.5 L315 68.2 L318.3 62.7 L321.7 57.1 L325 51.4 L328.3 45.5 L331.7 39.5 L335 33.3 L338.3 27 L341.7 20.6 L345 14" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 214 L48.3 214 L51.7 214 L55 214 L58.3 214 L61.7 214 L65 214 L68.3 214 L71.7 214 L75 214 L78.3 214 L81.7 214 L85 214 L88.3 214 L91.7 214 L95 214 L98.3 214 L101.7 214 L105 214 L108.3 214 L111.7 214 L115 214 L118.3 214 L121.7 214 L125 214 L128.3 214 L131.7 214 L135 214 L138.3 214 L141.7 214 L145 214 L148.3 214 L151.7 213.9 L155 213.9 L158.3 213.9 L161.7 213.9 L165 213.9 L168.3 213.8 L171.7 213.8 L175 213.8 L178.3 213.7 L181.7 213.6 L185 213.6 L188.3 213.5 L191.7 213.3 L195 213.2 L198.3 213.1 L201.7 212.9 L205 212.7 L208.3 212.5 L211.7 212.2 L215 211.9 L218.3 211.5 L221.7 211.1 L225 210.6 L228.3 210.1 L231.7 209.5 L235 208.8 L238.3 208.1 L241.7 207.2 L245 206.2 L248.3 205.1 L251.7 203.9 L255 202.5 L258.3 200.9 L261.7 199.2 L265 197.3 L268.3 195.1 L271.7 192.8 L275 190.1 L278.3 187.2 L281.7 184 L285 180.4 L288.3 176.5 L291.7 172.2 L295 167.5 L298.3 162.3 L301.7 156.6 L305 150.3 L308.3 143.5 L311.7 136.1 L315 127.9 L318.3 119 L321.7 109.4 L325 98.8 L328.3 87.4 L331.7 75 L335 61.5 L338.3 46.9 L341.7 31.1 L345 14" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 214 L48.3 214 L51.7 214 L55 214 L58.3 214 L61.7 214 L65 214 L68.3 214 L71.7 214 L75 214 L78.3 214 L81.7 214 L85 214 L88.3 214 L91.7 214 L95 214 L98.3 214 L101.7 214 L105 214 L108.3 214 L111.7 214 L115 214 L118.3 214 L121.7 214 L125 214 L128.3 214 L131.7 214 L135 214 L138.3 214 L141.7 214 L145 214 L148.3 214 L151.7 214 L155 214 L158.3 214 L161.7 214 L165 214 L168.3 214 L171.7 214 L175 214 L178.3 214 L181.7 214 L185 214 L188.3 214 L191.7 214 L195 214 L198.3 214 L201.7 214 L205 214 L208.3 214 L211.7 214 L215 214 L218.3 214 L221.7 214 L225 214 L228.3 214 L231.7 214 L235 214 L238.3 214 L241.7 214 L245 214 L248.3 214 L251.7 214 L255 214 L258.3 214 L261.7 214 L265 214 L268.3 214 L271.7 214 L275 213.9 L278.3 213.9 L281.7 213.8 L285 213.8 L288.3 213.6 L291.7 213.4 L295 213.2 L298.3 212.7 L301.7 212.1 L305 211.3 L308.3 210 L311.7 208.2 L315 205.5 L318.3 201.7 L321.7 196.4 L325 188.8 L328.3 178 L331.7 162.9 L335 141.7 L338.3 112.1 L341.7 71 L345 14" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="345" cy="14" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="38" y="219" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">0</text><text x="38" y="19" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><text x="345" y="234" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="165" y="124" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">n = 1</text><text x="225" y="156.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="end">n = 3</text><text x="285" y="164.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-violet, #7c3aed)" text-anchor="end">n = 8</text><text x="355" y="124" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">n = 30</text></svg>

Chaque $f_n$ est continue, mais la limite $f$ ne l'est pas. **La convergence simple ne conserve pas la continuité.** Il faut une notion plus forte.

:::question Quelle est la limite simple de $f_n(x) = \dfrac{nx}{1 + nx}$ sur $[0 ; +\infty[$ ?
En $x = 0$, $f_n(0) = 0$ pour tout $n$ : la limite est $0$. Pour $x > 0$, $f_n(x) = \dfrac{x}{\frac{1}{n} + x} \to 1$. Encore une limite discontinue de fonctions continues.
:::`
      },
      {
        title: r`2. Convergence uniforme : le plus grand écart tend vers 0`,
        content: r`:::idee
On ne regarde plus un point à la fois. On mesure le **plus grand écart** entre $f_n$ et $f$ sur tout $A$, et on demande que cet écart tende vers $0$.
:::

:::definition Norme uniforme et convergence uniforme
Pour une fonction bornée $g$ sur $A$, on note $\|g\|_{\infty, A} = \sup\limits_{x \in A} |g(x)|$. On écrit $\|g\|_\infty$ si $A$ est clair.

La suite $(f_n)$ **converge uniformément** vers $f$ sur $A$ si $\|f_n - f\|_{\infty, A} \to 0$.
:::

Sur un dessin : pour tout $\varepsilon > 0$, à partir d'un certain rang, la courbe de $f_n$ **tout entière** reste dans la bande de demi-largeur $\varepsilon$ autour de celle de $f$.

<svg class="geo-svg-figure" viewBox="0 0 420 225" width="420" height="225" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une bande de demi-largeur epsilon est tracée autour de la courbe de f. La courbe de f indice n oscille, mais elle reste entièrement dans la bande." xmlns="http://www.w3.org/2000/svg"><path d="M30 76.8 L36 72.9 L42 69.1 L48 65.3 L54 61.7 L60 58.2 L66 55 L72 52 L78 49.4 L84 47 L90 45 L96 43.4 L102 42.1 L108 41.3 L114 40.9 L120 40.9 L126 41.3 L132 42.1 L138 43.4 L144 45 L150 47 L156 49.4 L162 52 L168 55 L174 58.2 L180 61.7 L186 65.3 L192 69.1 L198 72.9 L204 76.8 L210 80.7 L216 84.5 L222 88.3 L228 91.9 L234 95.4 L240 98.6 L246 101.6 L252 104.2 L258 106.6 L264 108.6 L270 110.2 L276 111.5 L282 112.3 L288 112.7 L294 112.7 L300 112.3 L306 111.5 L312 110.2 L318 108.6 L324 106.6 L330 104.2 L336 101.6 L342 98.6 L348 95.4 L354 91.9 L360 88.3 L366 84.5 L372 80.7 L378 76.8 L384 72.9 L390 69.1 L390 119.5 L384 123.3 L378 127.2 L372 131.1 L366 134.9 L360 138.7 L354 142.3 L348 145.8 L342 149 L336 152 L330 154.6 L324 157 L318 159 L312 160.6 L306 161.9 L300 162.7 L294 163.1 L288 163.1 L282 162.7 L276 161.9 L270 160.6 L264 159 L258 157 L252 154.6 L246 152 L240 149 L234 145.8 L228 142.3 L222 138.7 L216 134.9 L210 131.1 L204 127.2 L198 123.3 L192 119.5 L186 115.7 L180 112.1 L174 108.6 L168 105.4 L162 102.4 L156 99.8 L150 97.4 L144 95.4 L138 93.8 L132 92.5 L126 91.7 L120 91.3 L114 91.3 L108 91.7 L102 92.5 L96 93.8 L90 95.4 L84 97.4 L78 99.8 L72 102.4 L66 105.4 L60 108.6 L54 112.1 L48 115.7 L42 119.5 L36 123.3 L30 127.2 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.12" stroke="var(--fig-vert, #047857)" stroke-width="1" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M30 102 L36 98.1 L42 94.3 L48 90.5 L54 86.9 L60 83.4 L66 80.2 L72 77.2 L78 74.6 L84 72.2 L90 70.2 L96 68.6 L102 67.3 L108 66.5 L114 66.1 L120 66.1 L126 66.5 L132 67.3 L138 68.6 L144 70.2 L150 72.2 L156 74.6 L162 77.2 L168 80.2 L174 83.4 L180 86.9 L186 90.5 L192 94.3 L198 98.1 L204 102 L210 105.9 L216 109.7 L222 113.5 L228 117.1 L234 120.6 L240 123.8 L246 126.8 L252 129.4 L258 131.8 L264 133.8 L270 135.4 L276 136.7 L282 137.5 L288 137.9 L294 137.9 L300 137.5 L306 136.7 L312 135.4 L318 133.8 L324 131.8 L330 129.4 L336 126.8 L342 123.8 L348 120.6 L354 117.1 L360 113.5 L366 109.7 L372 105.9 L378 102 L384 98.1 L390 94.3" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 102 L32.6 97.3 L35.1 92.7 L37.7 88.4 L40.3 84.5 L42.9 81.1 L45.4 78.3 L48 76.1 L50.6 74.7 L53.1 73.9 L55.7 73.8 L58.3 74.2 L60.9 75.2 L63.4 76.5 L66 78.2 L68.6 80 L71.1 81.7 L73.7 83.4 L76.3 84.7 L78.9 85.7 L81.4 86.3 L84 86.3 L86.6 85.7 L89.1 84.5 L91.7 82.8 L94.3 80.5 L96.9 77.8 L99.4 74.7 L102 71.3 L104.6 67.9 L107.1 64.5 L109.7 61.2 L112.3 58.3 L114.9 55.8 L117.4 53.9 L120 52.5 L122.6 51.9 L125.1 52 L127.7 52.9 L130.3 54.4 L132.9 56.6 L135.4 59.4 L138 62.6 L140.6 66.2 L143.1 70 L145.7 73.8 L148.3 77.6 L150.9 81.2 L153.4 84.4 L156 87.2 L158.6 89.5 L161.1 91.2 L163.7 92.3 L166.3 92.8 L168.9 92.7 L171.4 92.2 L174 91.2 L176.6 89.9 L179.1 88.4 L181.7 86.8 L184.3 85.3 L186.9 84.1 L189.4 83.2 L192 82.7 L194.6 82.8 L197.1 83.5 L199.7 84.8 L202.3 86.8 L204.9 89.5 L207.4 92.8 L210 96.5 L212.6 100.7 L215.1 105.2 L217.7 109.9 L220.3 114.6 L222.9 119.1 L225.4 123.5 L228 127.4 L230.6 130.8 L233.1 133.6 L235.7 135.8 L238.3 137.2 L240.9 138 L243.4 138.1 L246 137.6 L248.6 136.5 L251.1 135 L253.7 133.1 L256.3 131.1 L258.9 128.9 L261.4 126.9 L264 125.1 L266.6 123.6 L269.1 122.5 L271.7 122 L274.3 122 L276.9 122.6 L279.4 123.8 L282 125.5 L284.6 127.7 L287.1 130.2 L289.7 133.1 L292.3 136.1 L294.9 139.1 L297.4 141.9 L300 144.5 L302.6 146.7 L305.1 148.4 L307.7 149.5 L310.3 149.9 L312.9 149.6 L315.4 148.6 L318 146.8 L320.6 144.4 L323.1 141.4 L325.7 137.9 L328.3 134.1 L330.9 130 L333.4 125.7 L336 121.6 L338.6 117.6 L341.1 113.9 L343.7 110.7 L346.3 108 L348.9 105.8 L351.4 104.3 L354 103.3 L356.6 103 L359.1 103.2 L361.7 103.9 L364.3 105 L366.9 106.3 L369.4 107.7 L372 109.1 L374.6 110.4 L377.1 111.3 L379.7 111.9 L382.3 111.9 L384.9 111.4 L387.4 110.3 L390 108.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="30" y1="192" x2="395" y2="192" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="30" y1="192" x2="30" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="210" y="215" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">la même bande pour tous les x</text><text x="300" y="60" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-vert, #047857)" font-weight="700">f ± ε</text><line x1="298" y1="64" x2="253.2" y2="104.7" stroke="var(--fig-vert, #047857)" stroke-width="1"/><text x="396" y="99.3" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" font-weight="700">f</text><text x="99.6" y="24" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-bleu, #2563eb)" font-weight="700">fₙ</text><line x1="105.6" y1="28" x2="123.6" y2="49.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/></svg>

La différence tient à la place de « pour tout $x$ » :

| Convergence | Traduction | Le rang $N$ |
|:---|:---|:---|
| simple | $\forall x \in A, \; \forall \varepsilon > 0, \; \exists N, \; \forall n \ge N, \; \lvert f_n(x) - f(x) \rvert \le \varepsilon$ | dépend de $\varepsilon$ et de $x$ |
| uniforme | $\forall \varepsilon > 0, \; \exists N, \; \forall x \in A, \; \forall n \ge N, \; \lvert f_n(x) - f(x) \rvert \le \varepsilon$ | ne dépend que de $\varepsilon$ |

:::propriete
La convergence uniforme entraîne la convergence simple, vers la même limite. Pour étudier la convergence uniforme, on cherche donc **d'abord** la limite simple : c'est la seule candidate.
:::

:::exemple Une convergence uniforme
Soit $f_n(x) = \dfrac{x}{1 + n^2x^2}$ sur $[0 ; +\infty[$. La limite simple est $0$.

Comme $1 + n^2x^2 \ge 2nx$, on a $0 \le f_n(x) \le \dfrac{1}{2n}$ pour tout $x$ (c'est évident en $x = 0$). Donc $\|f_n\|_\infty \le \dfrac{1}{2n} \to 0$ : la convergence est uniforme.
:::

:::contre-exemple La suite $x^n$
Sur $[0 ; 1[$, la limite simple est $0$, mais $\sup\limits_{0 \le x < 1} x^n = 1$ pour tout $n$. La convergence n'est **pas** uniforme.

Sur $[0 ; a]$ avec $0 < a < 1$, le plus grand écart est $a^n \to 0$ : la convergence **est** uniforme. Le résultat dépend donc de l'ensemble $A$.
:::

:::propriete Nier la convergence uniforme
S'il existe des points $x_n \in A$ tels que $|f_n(x_n) - f(x_n)|$ ne tende pas vers $0$, alors $(f_n)$ ne converge pas uniformément vers $f$ sur $A$.
:::

Par exemple, pour $f_n(x) = x^n$ sur $[0 ; 1[$, on prend $x_n = 1 - \frac{1}{n}$ : alors $f_n(x_n) = \left(1 - \frac{1}{n}\right)^n \to \frac{1}{e} \neq 0$.

:::question $(f_n)$ converge uniformément sur tout segment $[0 ; a]$ avec $a < 1$. Converge-t-elle uniformément sur $[0 ; 1[$ ?
Pas forcément : $x^n$ est un contre-exemple. Sur chaque $[0 ; a]$, l'écart $a^n$ tend vers $0$, mais de plus en plus lentement quand $a$ s'approche de $1$.
:::`
      },
      {
        title: r`3. Prouver la convergence uniforme sans connaître la limite`,
        content: r`On sait déjà qu'une suite de nombres converge si et seulement si elle est de Cauchy. Le même résultat existe pour les fonctions, avec la norme uniforme.

:::theoreme Critère de Cauchy uniforme
$(f_n)$ converge uniformément sur $A$ si et seulement si
$$\begin{gathered} \forall \varepsilon > 0, \; \exists N, \; \forall p, q \ge N, \\ \|f_p - f_q\|_\infty \le \varepsilon. \end{gathered}$$
:::

:::demonstration
**Sens direct.** Si $\|f_n - f\|_\infty \le \frac{\varepsilon}{2}$ pour $n \ge N$, alors $\|f_p - f_q\|_\infty \le \|f_p - f\|_\infty + \|f - f_q\|_\infty \le \varepsilon$ pour $p, q \ge N$.

**Réciproque.**
1. On fixe $x \in A$. La suite $(f_n(x))$ est de Cauchy dans $\mathbb{K}$, qui est complet. Elle converge donc vers un nombre, qu'on note $f(x)$.
2. Soit $\varepsilon > 0$, et $N$ donné par l'hypothèse. Pour tout $x \in A$ et $p, q \ge N$ : $|f_p(x) - f_q(x)| \le \varepsilon$.
3. On fixe $p \ge N$ et $x$, puis on fait tendre $q$ vers $+\infty$ : $|f_p(x) - f(x)| \le \varepsilon$.
4. Ce résultat vaut pour tout $x \in A$, avec le même $N$. Donc $\|f_p - f\|_\infty \le \varepsilon$ pour $p \ge N$ : la convergence est uniforme.
:::

:::exemple
Soit $f_n(x) = \sum\limits_{k=1}^n \dfrac{\cos(kx)}{2^k}$. Pour $q > p$ et tout $x$ :
$$|f_q(x) - f_p(x)| \le \sum_{k=p+1}^{q} \frac{1}{2^k} \le \frac{1}{2^p}.$$
Le majorant ne dépend pas de $x$ et tend vers $0$. La suite converge donc uniformément sur $\mathbb{R}$, sans qu'on ait eu besoin de calculer la limite.
:::

:::remarque
La réciproque n'utilise que la complétude de l'espace d'arrivée. Tout ce chapitre reste vrai pour des fonctions à valeurs dans un espace de Banach : il suffit de remplacer $|\cdot|$ par la norme.
:::`
      },
      {
        title: r`4. Une limite uniforme de fonctions continues est continue`,
        content: r`C'est le premier bénéfice de la convergence uniforme.

:::theoreme Continuité de la limite uniforme
Soit $A$ une partie d'un espace métrique et $a \in A$. Si $(f_n)$ converge uniformément vers $f$ sur $A$ et si chaque $f_n$ est continue en $a$, alors $f$ est continue en $a$.
:::

:::demonstration l'argument en $\varepsilon/3$
1. Soit $\varepsilon > 0$. Par convergence uniforme, il existe $N$ tel que $\|f_N - f\|_\infty < \frac{\varepsilon}{3}$. On garde cette seule fonction $f_N$.
2. $f_N$ est continue en $a$. Il existe donc $\eta > 0$ tel que, pour tout $x \in A$ avec $d(x, a) < \eta$, on ait $|f_N(x) - f_N(a)| < \frac{\varepsilon}{3}$.
3. Pour un tel $x$, on passe de $f(x)$ à $f(a)$ en trois étapes :
$$\begin{aligned} |f(x) - f(a)| \le{} & |f(x) - f_N(x)| \\ &+ |f_N(x) - f_N(a)| \\ &+ |f_N(a) - f(a)| \\ <{} & \tfrac{\varepsilon}{3} + \tfrac{\varepsilon}{3} + \tfrac{\varepsilon}{3} = \varepsilon. \end{aligned}$$
4. Donc $f$ est continue en $a$.

Le premier et le troisième termes sont petits grâce au **même** $N$, valable en $x$ et en $a$. Avec une convergence simple, cet argument échoue.
:::

:::exemple Prouver sans calcul qu'une convergence n'est pas uniforme
Sur $[0 ; 1]$, les fonctions $x \mapsto x^n$ sont continues et leur limite simple est discontinue en $1$. Donc la convergence n'est pas uniforme sur $[0 ; 1]$ : sinon la limite serait continue.
:::

:::propriete Il suffit de regarder localement
Soit $I$ un intervalle. Si les $f_n$ sont continues sur $I$ et si $(f_n)$ converge uniformément **sur tout segment** de $I$, alors $f$ est continue sur $I$.
:::

En effet, la continuité en $a$ ne dépend que des valeurs de $f$ près de $a$. On n'a donc pas besoin de la convergence uniforme sur $I$ entier.

:::question La limite simple est continue. La convergence est-elle forcément uniforme ?
Non. Pour $f_n(x) = nx\,e^{-nx}$ sur $[0 ; +\infty[$, la limite simple est la fonction nulle, continue. Mais $f_n\left(\frac{1}{n}\right) = \frac{1}{e}$ pour tout $n \ge 1$ : la convergence n'est pas uniforme.
:::`
      },
      {
        title: r`5. Limite, intégrale et dérivée d'une suite de fonctions`,
        content: r`:::theoreme Intégration sur un segment
Si les $f_n$ sont continues sur $[a ; b]$ et si $(f_n)$ converge **uniformément** vers $f$ sur $[a ; b]$, alors
$$\int_a^b f_n(t)\,dt \to \int_a^b f(t)\,dt.$$
:::

:::demonstration
1. $f$ est continue d'après la partie 4, donc $\int_a^b f$ existe.
2. $\left|\int_a^b f_n - \int_a^b f\right| \le \int_a^b |f_n(t) - f(t)|\,dt \le (b - a)\,\|f_n - f\|_\infty \to 0$.
:::

:::contre-exemple La bosse qui glisse
Soit $f_n$ la fonction « triangle » sur $[0 ; 1]$, nulle en $0$, égale à $2n$ en $\frac{1}{n}$, nulle à partir de $\frac{2}{n}$ (pour $n \ge 2$). Chaque triangle a pour aire $\frac{1}{2} \times \frac{2}{n} \times 2n = 2$.

Pour $x > 0$ fixé, $f_n(x) = 0$ dès que $\frac{2}{n} \le x$ : la limite simple est $0$. Pourtant $\int_0^1 f_n = 2$ ne tend pas vers $0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 245" width="400" height="245" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois triangles posés sur l'axe horizontal à partir de 0, de sommets de plus en plus hauts et étroits, pour n égal à 2, 3 et 4. Chacun a une aire égale à 2." xmlns="http://www.w3.org/2000/svg"><path d="M45 212 L195 119 L345 212" fill="var(--text-muted, #64748b)" fill-opacity="0.1" stroke="var(--text-muted, #64748b)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 212 L145 72.5 L245 212" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 212 L120 26 L195 212" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.1" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="45" y1="212" x2="365" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="45" y1="212" x2="45" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="128" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">n = 4</text><text x="154" y="78.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" font-weight="700">n = 3</text><text x="209" y="117" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" font-weight="700">n = 2</text><text x="392" y="40" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">chaque triangle a pour aire 2</text><text x="38" y="217" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">0</text><text x="345" y="232" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="195" y="232" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">1/2</text><text x="245" y="232" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">2/3</text></svg>

:::attention
La convergence uniforme est **suffisante**, pas nécessaire. Sur $[0 ; 1]$, $x^n$ ne converge pas uniformément, et pourtant $\int_0^1 x^n\,dx = \frac{1}{n+1} \to 0$. Le théorème de convergence dominée (chapitre L3-MES) traite ces cas, ainsi que les intervalles non bornés.
:::

Pour les dérivées, attention : c'est la convergence des $f_n'$ qu'il faut contrôler.

:::theoreme Dérivation
Soit $I$ un intervalle et $(f_n)$ une suite de fonctions $\mathcal{C}^1$ sur $I$. On suppose :
1. $(f_n(x_0))$ converge pour au moins un $x_0 \in I$ ;
2. $(f_n')$ converge uniformément vers $g$ sur tout segment de $I$.

Alors $(f_n)$ converge uniformément sur tout segment de $I$, vers une fonction $f$ de classe $\mathcal{C}^1$, et $f' = g$.
:::

:::demonstration
1. Pour tout $x \in I$ : $f_n(x) = f_n(x_0) + \int_{x_0}^x f_n'(t)\,dt$.
2. On note $\ell = \lim f_n(x_0)$ et $f(x) = \ell + \int_{x_0}^x g(t)\,dt$. La fonction $g$ est continue (partie 4), donc $f$ est $\mathcal{C}^1$ et $f' = g$.
3. Soit $S$ un segment de $I$, de longueur $L$. On l'agrandit pour qu'il contienne $x_0$. Pour $x \in S$ :
$$\begin{aligned} |f_n(x) - f(x)| \le{} & |f_n(x_0) - \ell| \\ &+ L\,\|f_n' - g\|_{\infty, S}. \end{aligned}$$
4. Le majorant ne dépend pas de $x$ et tend vers $0$ : la convergence est uniforme sur $S$.
:::

:::contre-exemple La convergence uniforme des $f_n$ ne suffit pas
Sur $\mathbb{R}$, soit $f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$. Alors
$$0 \le f_n(x) - |x| = \frac{\frac{1}{n^2}}{\sqrt{x^2 + \frac{1}{n^2}} + |x|} \le \frac{1}{n}.$$
La convergence vers $|x|$ est uniforme et les $f_n$ sont $\mathcal{C}^\infty$. Mais $x \mapsto |x|$ n'est pas dérivable en $0$.
:::`
      },
      {
        title: r`6. Séries de fonctions : quatre modes de convergence`,
        content: r`Une série de fonctions $\sum u_n$ est la suite de ses sommes partielles $S_n = \sum_{k=0}^n u_k$. Tout ce qui précède s'applique donc à $(S_n)$. Quand la série converge simplement, on note $S$ sa somme et $R_n = S - S_n = \sum_{k > n} u_k$ son **reste**.

:::definition
La série $\sum u_n$ converge sur $A$ :

• **simplement** si, pour tout $x \in A$, la série numérique $\sum u_n(x)$ converge ;
• **absolument** si, pour tout $x \in A$, $\sum |u_n(x)|$ converge ;
• **uniformément** si elle converge simplement et si $\|R_n\|_{\infty, A} \to 0$ ;
• **normalement** si $\sum \|u_n\|_{\infty, A}$ converge.
:::

En pratique, pour la convergence normale, on cherche des nombres $\alpha_n$ **indépendants de $x$** tels que $|u_n(x)| \le \alpha_n$ pour tout $x \in A$, avec $\sum \alpha_n$ convergente.

:::exemple Une convergence normale
Pour $u_n(x) = \dfrac{\cos(nx)}{n^2}$ sur $\mathbb{R}$, avec $n \ge 1$ : $|u_n(x)| \le \dfrac{1}{n^2}$ pour tout $x$. La série $\sum \frac{1}{n^2}$ converge, donc $\sum u_n$ converge normalement sur $\mathbb{R}$.
:::

:::theoreme Hiérarchie
• Convergence normale $\implies$ convergence uniforme $\implies$ convergence simple.
• Convergence normale $\implies$ convergence absolue $\implies$ convergence simple.
:::

:::demonstration normale entraîne uniforme
1. Pour tout $x$, $|u_n(x)| \le \|u_n\|_\infty$ : la série $\sum u_n(x)$ converge absolument, donc converge.
2. Pour tout $x$ : $|R_n(x)| \le \sum_{k > n} |u_k(x)| \le \sum_{k > n} \|u_k\|_\infty$.
3. Le membre de droite est le reste d'une série numérique convergente. Il ne dépend pas de $x$ et tend vers $0$. Donc $\|R_n\|_\infty \to 0$.
:::

Quand les signes alternent, on peut obtenir une convergence uniforme **sans** convergence normale.

:::propriete Critère des séries alternées, version uniforme
On suppose $u_n(x) = (-1)^n a_n(x)$ où, pour tout $x \in A$, la suite $(a_n(x))_n$ est décroissante et tend vers $0$. Alors $|R_n(x)| \le a_{n+1}(x)$.

Si de plus $\|a_n\|_{\infty, A} \to 0$, la série converge uniformément sur $A$.
:::

:::exemple Uniforme mais pas normale
Soit $u_n(x) = \dfrac{(-1)^n}{n + x}$ sur $[0 ; +\infty[$, avec $n \ge 1$.

• Pour tout $x \ge 0$, $\frac{1}{n + x}$ décroît vers $0$. Donc $|R_n(x)| \le \frac{1}{n + 1 + x} \le \frac{1}{n+1}$ : la convergence est uniforme.
• $\|u_n\|_\infty = \frac{1}{n}$ (valeur en $x = 0$) et $\sum \frac{1}{n}$ diverge : la convergence n'est pas normale.
:::

:::question Pourquoi le majorant $\alpha_n$ doit-il être indépendant de $x$ ?
Parce que $\|u_n\|_\infty$ est un sup sur **tous** les $x$ à la fois. Par exemple, soit $u_n(x) = \frac{1}{n^x}$ sur $]1 ; +\infty[$. À $x$ fixé, $\sum \frac{1}{n^x}$ converge : on n'obtient que la convergence simple.

En effet $\|u_n\|_\infty = \frac{1}{n}$, en s'approchant de $x = 1$, et $\sum \frac{1}{n}$ diverge : la convergence n'est pas normale.
:::`
      },
      {
        title: r`7. Régularité de la somme d'une série de fonctions`,
        content: r`On applique les parties 4 et 5 aux sommes partielles. Une somme **finie** s'échange toujours avec une limite, une intégrale ou une dérivée : il ne reste qu'à contrôler la convergence.

:::theoreme Continuité
Si les $u_n$ sont continues sur l'intervalle $I$ et si $\sum u_n$ converge uniformément sur tout segment de $I$, alors la somme $S$ est continue sur $I$.
:::

:::theoreme Double limite
Soit $a$ un point adhérent à $A$, ou $a = \pm\infty$. On suppose que $\sum u_n$ converge uniformément sur $A$ et que, pour tout $n$, $u_n(x) \to \ell_n$ quand $x \to a$. Alors $\sum \ell_n$ converge et
$$\lim_{x \to a} \sum_{n=0}^{+\infty} u_n(x) = \sum_{n=0}^{+\infty} \ell_n.$$
:::

:::exemple Limite en $+\infty$
Soit $S(x) = \sum\limits_{n \ge 1} \dfrac{1}{n^2 + x^2}$. Comme $0 \le \frac{1}{n^2 + x^2} \le \frac{1}{n^2}$, la série converge normalement sur $\mathbb{R}$. Chaque terme tend vers $0$ quand $x \to +\infty$, donc $S(x) \to 0$.
:::

:::theoreme Intégration terme à terme sur un segment
Si les $u_n$ sont continues sur $[a ; b]$ et si $\sum u_n$ converge uniformément sur $[a ; b]$, alors
$$\int_a^b \sum_{n=0}^{+\infty} u_n(t)\,dt = \sum_{n=0}^{+\infty} \int_a^b u_n(t)\,dt.$$
:::

:::exemple Une série pour $\ln 2$
Sur $\left[0 ; \frac{1}{2}\right]$, $|t^n| \le \frac{1}{2^n}$ : la série $\sum t^n$ converge normalement, de somme $\frac{1}{1 - t}$. On intègre :
$$\ln 2 = \int_0^{1/2} \frac{dt}{1 - t} = \sum_{n=0}^{+\infty} \frac{1}{(n+1)\,2^{n+1}}.$$
:::

:::theoreme Dérivation terme à terme
Soit $I$ un intervalle. On suppose :
1. chaque $u_n$ est de classe $\mathcal{C}^1$ sur $I$ ;
2. $\sum u_n(x_0)$ converge pour au moins un $x_0 \in I$ ;
3. $\sum u_n'$ converge uniformément sur tout segment de $I$.

Alors $\sum u_n$ converge uniformément sur tout segment de $I$, sa somme $S$ est de classe $\mathcal{C}^1$, et $S' = \sum u_n'$.
:::

**Quelle hypothèse vérifier ?**

| Ce qu'on veut | Ce qui doit converger uniformément |
|:---|:---|
| $S$ continue sur $I$ | $\sum u_n$, sur tout segment de $I$ |
| $\lim\limits_{x \to a} S(x)$ | $\sum u_n$, sur un voisinage de $a$ dans $A$ |
| $\int_a^b S$ | $\sum u_n$, sur le segment $[a ; b]$ |
| $S'$ | $\sum u_n'$, sur tout segment de $I$ |

:::question Sur $[0 ; 1]$, soit $u_n(x) = x^n(1 - x)$. La série $\sum u_n$ converge-t-elle uniformément ?
Non. Pour $x < 1$, la somme vaut $(1 - x) \times \frac{1}{1 - x} = 1$. En $x = 1$, tous les termes sont nuls, donc la somme vaut $0$. La somme de cette série de fonctions continues est discontinue : la convergence n'est pas uniforme sur $[0 ; 1]$.
:::

:::remarque
Sur un intervalle non borné, la convergence uniforme ne suffit pas pour intégrer terme à terme. On utilise alors la convergence dominée ou la convergence monotone (chapitre L3-MES).
:::`
      },
      {
        title: r`8. Deux grands théorèmes : Dini et Weierstrass`,
        content: r`:::idee
En général, la convergence simple n'entraîne pas la convergence uniforme. Le théorème de Dini donne un cas où elle suffit : une suite **monotone** de fonctions continues sur un **compact**, de limite **continue**.
:::

:::theoreme Dini
Soit $K$ un espace métrique compact et $(f_n)$ une suite de fonctions continues de $K$ dans $\mathbb{R}$. On suppose que $(f_n)$ converge simplement vers une fonction **continue** $f$ et que, pour tout $x$, la suite $(f_n(x))$ est monotone, de même sens pour tous les $x$. Alors la convergence est uniforme sur $K$.
:::

:::demonstration
1. On pose $g_n = |f_n - f|$. Les $g_n$ sont continues et, pour tout $x$, la suite $(g_n(x))$ décroît vers $0$.
2. Soit $\varepsilon > 0$ et $K_n = \{x \in K \mid g_n(x) \ge \varepsilon\}$. C'est un fermé du compact $K$, donc un compact, et $K_{n+1} \subset K_n$.
3. Si un point $x$ était dans tous les $K_n$, on aurait $g_n(x) \ge \varepsilon$ pour tout $n$, ce qui contredit $g_n(x) \to 0$. Donc $\bigcap K_n = \varnothing$.
4. Une suite décroissante de compacts **non vides** a une intersection non vide. Il existe donc $N$ tel que $K_N = \varnothing$.
5. Pour $n \ge N$ : $K_n \subset K_N = \varnothing$, donc $g_n < \varepsilon$ sur $K$ tout entier.
:::

:::contre-exemple Chaque hypothèse compte
• Limite non continue : $x^n$ sur $[0 ; 1]$, suite décroissante.
• Ensemble non compact : $x^n$ sur $[0 ; 1[$, suite décroissante de limite $0$.
• Suite non monotone : la bosse qui glisse, sur $[0 ; 1]$.

Dans les trois cas, la convergence simple n'est pas uniforme.
:::

:::theoreme Approximation de Weierstrass
Toute fonction continue $f : [a ; b] \to \mathbb{K}$ est limite uniforme sur $[a ; b]$ d'une suite de fonctions polynomiales.
:::

Autrement dit, les polynômes sont denses dans $\mathcal{C}([a ; b])$ muni de la norme uniforme. Sur $[0 ; 1]$, on peut même donner une suite explicite : les **polynômes de Bernstein**
$$B_n(f)(x) = \sum_{k=0}^n f\left(\frac{k}{n}\right)\binom{n}{k} x^k (1 - x)^{n-k}.$$

:::exemple Avec $f(x) = x^2$
On trouve $B_n(f)(x) = x^2 + \dfrac{x(1 - x)}{n}$. L'écart avec $f$ est au plus $\dfrac{1}{4n}$, car $x(1 - x) \le \frac{1}{4}$ : la convergence est bien uniforme.
:::

:::remarque Idée de la preuve
$B_n(f)(x)$ est l'espérance de $f\left(\frac{X_n}{n}\right)$, où $X_n$ suit la loi binomiale de paramètres $n$ et $x$. L'inégalité de Bienaymé-Tchebychev dit que $\frac{X_n}{n}$ est proche de $x$, et la continuité uniforme de $f$ permet de conclure. Le devoir « Polynômes de Bernstein et théorème de Weierstrass » fait cette preuve en détail.
:::

:::corollaire
Si $f$ est continue sur $[0 ; 1]$ et si $\int_0^1 f(t)\,t^n\,dt = 0$ pour tout $n \in \mathbb{N}$, alors $f = 0$.
:::

:::demonstration cas où $f$ est à valeurs réelles
1. Par linéarité, $\int_0^1 f(t)P(t)\,dt = 0$ pour tout polynôme $P$.
2. Par Weierstrass, il existe des polynômes $P_k$ qui convergent uniformément vers $f$ sur $[0 ; 1]$. Comme $f$ est bornée, $fP_k$ converge uniformément vers $f^2$.
3. On intègre : $\int_0^1 f^2 = \lim \int_0^1 fP_k = 0$.
4. $f^2$ est continue, positive, d'intégrale nulle : $f = 0$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier la convergence uniforme d\'une suite de fonctions',
        example: r`Étudier la convergence de $f_n(x) = nx\,e^{-nx}$ sur $[0 ; +\infty[$, puis sur $[a ; +\infty[$ avec $a > 0$.`,
        steps: [
          r`**Limite simple.** $f_n(0) = 0$. Pour $x > 0$, $nx\,e^{-nx} \to 0$ par croissances comparées. La limite simple est $f = 0$.`,
          r`**Variations de l'écart.** $f_n'(x) = n\,e^{-nx}(1 - nx)$. Donc $f_n$ croît sur $\left[0 ; \frac{1}{n}\right]$, puis décroît.`,
          r`**Norme sur $[0 ; +\infty[$.** $\|f_n\|_\infty = f_n\left(\frac{1}{n}\right) = e^{-1}$. Elle ne tend pas vers $0$ : la convergence n'est pas uniforme.`,
          r`**Norme sur $[a ; +\infty[$.** Dès que $n \ge \frac{1}{a}$, $f_n$ est décroissante sur $[a ; +\infty[$. Donc $\|f_n\|_{\infty, [a ; +\infty[} = na\,e^{-na} \to 0$.`,
          r`**Conclusion.** La convergence est uniforme sur chaque $[a ; +\infty[$ avec $a > 0$, mais pas sur $[0 ; +\infty[$, bien que la limite soit continue.`
        ]
      },
      {
        title: 'Méthode : Trouver sur quel ensemble une série converge normalement',
        example: r`Étudier la convergence de $\sum\limits_{n \ge 1} \dfrac{1}{n^x}$ et la continuité de sa somme $\zeta$.`,
        steps: [
          r`**Convergence simple.** À $x$ fixé, c'est une série de Riemann : elle converge si et seulement si $x > 1$. Le domaine est $]1 ; +\infty[$.`,
          r`**Convergence normale sur le domaine entier ?** $\sup\limits_{x > 1} \frac{1}{n^x} = \frac{1}{n}$, et $\sum \frac{1}{n}$ diverge : non.`,
          r`**Se placer un peu à l'intérieur.** Soit $a > 1$. Pour $x \ge a$, $0 \le \frac{1}{n^x} \le \frac{1}{n^a}$, et $\sum \frac{1}{n^a}$ converge : la convergence est normale sur $[a ; +\infty[$.`,
          r`**Continuité.** Chaque terme est continu et tout segment de $]1 ; +\infty[$ est contenu dans un $[a ; +\infty[$. Donc $\zeta$ est continue sur $]1 ; +\infty[$.`,
          r`**Convergence uniforme sur $]1 ; +\infty[$ ?** Si elle avait lieu, le théorème de la double limite en $1$ donnerait la convergence de $\sum \frac{1}{n}$. C'est faux : la convergence n'est pas uniforme.`
        ]
      },
      {
        title: r`Méthode : Établir la régularité $\mathcal{C}^1$ d'une somme de série`,
        example: r`Montrer que $S(x) = \sum\limits_{n \ge 1} \dfrac{\sin(nx)}{n^3}$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$, et calculer $S'$.`,
        steps: [
          r`**Convergence de la série.** $|u_n(x)| \le \frac{1}{n^3}$ et $\sum \frac{1}{n^3}$ converge : $\sum u_n$ converge normalement sur $\mathbb{R}$. En particulier, elle converge en un point.`,
          r`**Dérivées des termes.** Chaque $u_n$ est $\mathcal{C}^1$, avec $u_n'(x) = \dfrac{\cos(nx)}{n^2}$.`,
          r`**Série des dérivées.** $|u_n'(x)| \le \frac{1}{n^2}$ et $\sum \frac{1}{n^2}$ converge : $\sum u_n'$ converge normalement, donc uniformément, sur $\mathbb{R}$.`,
          r`**Conclusion.** Par le théorème de dérivation terme à terme, $S$ est $\mathcal{C}^1$ et $S'(x) = \sum\limits_{n \ge 1} \dfrac{\cos(nx)}{n^2}$.`,
          r`**Limite de la méthode.** Pour $\mathcal{C}^2$, il faudrait contrôler $-\sum \frac{\sin(nx)}{n}$, qui ne converge pas normalement. La méthode ne permet pas de conclure.`
        ]
      },
      {
        title: 'Méthode : Montrer une convergence uniforme avec une série alternée',
        example: r`Montrer que $S(x) = \sum\limits_{n \ge 1} \dfrac{(-1)^{n-1}x^n}{n}$ est continue sur $[0 ; 1]$, et en déduire $S(1)$.`,
        steps: [
          r`**Essayer la convergence normale.** Sur $[0 ; 1]$, $\|u_n\|_\infty = \frac{1}{n}$ : elle n'a pas lieu.`,
          r`**Vérifier les hypothèses du critère.** À $x \in [0 ; 1]$ fixé, $\frac{x^n}{n}$ est positif, décroît avec $n$ et tend vers $0$.`,
          r`**Majorer le reste.** $|R_n(x)| \le \dfrac{x^{n+1}}{n+1} \le \dfrac{1}{n+1}$. Ce majorant ne dépend pas de $x$ et tend vers $0$ : la convergence est uniforme sur $[0 ; 1]$.`,
          r`**Continuité.** Les termes sont continus, donc $S$ est continue sur $[0 ; 1]$.`,
          r`**Conclusion.** Pour $0 \le x < 1$, $S(x) = \ln(1 + x)$ (série entière usuelle). Par continuité en $1$ : $S(1) = \ln 2$, c'est-à-dire $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots = \ln 2$.`
        ]
      }
    ],
    traps: [
      r`La convergence simple ne conserve pas la continuité : $x^n$ sur $[0 ; 1]$ a une limite discontinue en $1$.`,
      r`La convergence simple ne permet pas d'échanger limite et intégrale : la bosse de sommet $\left(\frac{1}{n} ; 2n\right)$ et de base $\left[0 ; \frac{2}{n}\right]$ tend simplement vers $0$, mais son intégrale vaut toujours $2$.`,
      r`Pour dériver terme à terme, c'est $\sum u_n'$ qui doit converger uniformément. La série $\sum \frac{\sin(nx)}{n^2}$ converge normalement, mais $\sum \frac{\cos(nx)}{n}$ diverge en $x = 0$.`,
      r`« Uniforme sur tout segment » ne veut pas dire « uniforme sur l'intervalle » : $nx\,e^{-nx}$ converge uniformément sur chaque $[a ; +\infty[$ avec $a > 0$, mais pas sur $]0 ; +\infty[$.`,
      r`Uniforme n'entraîne pas normale : $\sum \frac{(-1)^n}{n + x}$ sur $[0 ; +\infty[$.`,
      r`Dans une majoration $|u_n(x)| \le \alpha_n$, le nombre $\alpha_n$ ne doit contenir aucun $x$.`
    ],
    recap: [
      r`Simple : à $x$ fixé, $f_n(x) \to f(x)$. Uniforme : $\sup_x |f_n(x) - f(x)| \to 0$.`,
      r`Une limite uniforme de fonctions continues est continue ; il suffit d'une convergence uniforme sur tout segment.`,
      r`Pour nier la convergence uniforme : trouver $x_n$ tels que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$, ou une limite discontinue.`,
      r`Normale : $|u_n(x)| \le \alpha_n$ pour tout $x$, avec $\sum \alpha_n$ convergente. Normale $\implies$ uniforme $\implies$ simple.`,
      r`Série alternée : $|R_n(x)| \le a_{n+1}(x)$, ce qui peut donner une convergence uniforme non normale.`,
      r`Intégrer sur un segment : $\sum u_n$ converge uniformément. Dériver : $\sum u_n'$ converge uniformément sur tout segment, et $\sum u_n$ converge en un point.`,
      r`Dini : compact, suite monotone, limite continue. Weierstrass : les polynômes sont denses dans $\mathcal{C}([a ; b])$ pour $\|\cdot\|_\infty$.`
    ],
    flashcards: [
      { q: r`Quelle condition sur $\sum u_n'$ assure que $\left(\sum u_n\right)' = \sum u_n'$ ?`, a: r`Les $u_n$ sont $\mathcal{C}^1$, $\sum u_n$ converge en un point, et $\sum u_n'$ converge uniformément sur tout segment de l'intervalle.` },
      { q: r`Pourquoi une limite uniforme de fonctions continues est-elle continue ?`, a: r`Argument en $\varepsilon/3$ : $|f(x) - f(a)| \le |f(x) - f_N(x)| + |f_N(x) - f_N(a)| + |f_N(a) - f(a)|$, avec un $N$ qui ne dépend pas de $x$.` },
      { q: r`Énoncer le théorème d'approximation de Weierstrass.`, a: r`Toute fonction continue sur un segment $[a ; b]$ est limite uniforme d'une suite de fonctions polynomiales.` },
      { q: r`Énoncer le théorème de Dini.`, a: r`Sur un compact, une suite monotone de fonctions continues qui converge simplement vers une fonction continue converge uniformément.` },
      { q: r`Donner une série de fonctions qui converge uniformément mais pas normalement.`, a: r`$\sum_{n \ge 1} \frac{(-1)^n}{n + x}$ sur $[0 ; +\infty[$ : le reste est majoré par $\frac{1}{n+1}$, mais $\|u_n\|_\infty = \frac{1}{n}$.` },
      { q: r`Comment montrer qu'une suite de fonctions ne converge pas uniformément ?`, a: r`Trouver des points $x_n$ tels que $|f_n(x_n) - f(x_n)|$ ne tende pas vers $0$, par exemple avec une étude de fonction. Ou montrer que la limite n'est pas continue.` },
      { q: r`Quelle est la définition de la convergence normale ?`, a: r`La série numérique $\sum \|u_n\|_\infty$ converge.` },
      { q: r`La convergence uniforme est-elle nécessaire pour échanger limite et intégrale sur un segment ?`, a: r`Non, elle est seulement suffisante : sur $[0 ; 1]$, $\int_0^1 x^n\,dx \to 0$ sans convergence uniforme.` }
    ]
  };
})();

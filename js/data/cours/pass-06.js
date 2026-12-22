/**
 * Cours pass-06 : échantillonnage et intervalles de confiance. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-06'] = {
    title: 'PA-06 : Échantillonnage et intervalles de confiance',
    domain: 'Intervalles de confiance',
    intro: r`On mesure le cholestérol de 64 patients. La moyenne est 2,10 g/L. Avec 64 autres patients, on aurait trouvé une valeur un peu différente. Que peut-on dire de la moyenne de **toute** la population ?

**La question du chapitre :** comment donner une estimation honnête, avec sa marge d'erreur ? On calcule un intervalle de confiance. Et on apprend à ne pas lui faire dire plus qu'il ne dit.`,
    prerequis: [{ id: 'pass-01', pour: 'moyenne, écart type estimé' }, { id: 'pass-05', pour: 'loi normale et valeur 1,96' }],
    objectives: [
      'Énoncer le théorème central limite et calculer une erreur standard.',
      'Construire l\'intervalle de confiance d\'une moyenne et d\'une proportion.',
      'Interpréter correctement un intervalle de confiance.',
      'Déterminer le nombre de sujets nécessaire pour une précision donnée.'
    ],
    keyPoints: [
      {
        title: '1. La moyenne d\'un échantillon varie, mais peu',
        content: r`:::idee
Une mesure isolée peut être très éloignée de la moyenne. La moyenne de $100$ mesures l'est beaucoup moins : les valeurs trop hautes et trop basses se compensent.
:::

:::propriete
On fait $n$ observations indépendantes, dans une population de moyenne $\mu$ et d'écart type $\sigma$. Leur moyenne $\bar{X}$ vérifie
$$E(\bar{X}) = \mu \quad \text{et} \quad \sigma(\bar{X}) = \frac{\sigma}{\sqrt{n}}.$$
:::

:::demonstration
1. La somme $S$ des $n$ observations a pour espérance $n\mu$ et, par indépendance, pour variance $n\sigma^{2}$.
2. $\bar{X} = \dfrac{S}{n}$, donc $E(\bar{X}) = \mu$ et $V(\bar{X}) = \dfrac{n\sigma^{2}}{n^{2}} = \dfrac{\sigma^{2}}{n}$.
3. On prend la racine carrée : $\sigma(\bar{X}) = \dfrac{\sigma}{\sqrt{n}}$.
:::

:::exemple
Une fréquence cardiaque a pour écart type $12$ battements par minute. La moyenne de $36$ patients a pour écart type $\dfrac{12}{\sqrt{36}} = 2$ battements par minute.
:::

:::theoreme Théorème central limite
On suppose les observations indépendantes, de même loi, de moyenne $\mu$ et de **variance finie** $\sigma^{2}$. Quand $n$ est grand, la loi de $\bar{X}$ est proche de $\mathcal{N}\left(\mu ; \dfrac{\sigma^{2}}{n}\right)$, même si les observations ne suivent pas une loi normale.
:::

:::remarque Que veut dire « grand » ?
$n \geq 30$ est un **repère**, pas une garantie. Il en faut davantage quand la loi est très asymétrique, comme pour des durées de séjour ou des coûts.
:::`
      },
      {
        title: '2. Écart type et erreur standard : ne pas confondre',
        content: r`:::definition Erreur standard
C'est l'écart type estimé d'une moyenne ou d'une proportion d'échantillon.
• Moyenne : $ES = \dfrac{s}{\sqrt{n}}$, où $s$ est l'écart type estimé (diviseur $n - 1$).
• Proportion observée $f$ : $ES = \sqrt{\dfrac{f(1-f)}{n}}$.
:::

| | Écart type $s$ | Erreur standard |
|:---|:---|:---|
| Décrit | les individus | la moyenne |
| Si $n$ grandit | se stabilise | diminue |

:::exemple
$64$ patients ont une cholestérolémie moyenne de $2{,}10$ g/L, avec $s = 0{,}40$ g/L. L'erreur standard est $\dfrac{0{,}40}{\sqrt{64}} = 0{,}05$ g/L. Les patients varient beaucoup ; la moyenne est connue assez précisément.
:::

:::question On mesure quatre fois plus de patients. Que devient l'erreur standard ?
Elle est divisée par $\sqrt{4} = 2$, et non par $4$. L'écart type $s$, lui, reste à peu près le même : les individus ne sont pas devenus moins différents.
:::`
      },
      {
        title: '3. Construire un intervalle de confiance',
        content: r`:::idee
La moyenne de l'échantillon est à moins de $1{,}96$ erreur standard de la vraie moyenne dans $95$ % des échantillons. On prend donc cette marge, de chaque côté de la valeur observée.
:::

:::propriete Moyenne, grand échantillon
L'intervalle de confiance à $95$ % de $\mu$ est
$$\left[\bar{x} - 1{,}96\,\frac{s}{\sqrt{n}} ; \bar{x} + 1{,}96\,\frac{s}{\sqrt{n}}\right].$$
À $99$ %, on remplace $1{,}96$ par $2{,}58$ : l'intervalle est plus large.
:::

:::exemple
Avec les $64$ patients : $2{,}10 \pm 1{,}96 \times 0{,}05 = 2{,}10 \pm 0{,}098$, soit environ $[2{,}00 ; 2{,}20]$ g/L.
:::

:::propriete Moyenne, petit échantillon
Si $n$ est petit et si la population suit une loi normale, on remplace $1{,}96$ par la valeur $t$ de la loi de **Student** à $n - 1$ degrés de liberté. Elle est plus grande que $1{,}96$.
:::

:::exemple
$16$ patients : hémoglobine moyenne $13{,}0$ g/dL et $s = 1{,}2$ g/dL. L'erreur standard est $\dfrac{1{,}2}{4} = 0{,}3$. Pour $15$ degrés de liberté, $t \approx 2{,}13$. L'intervalle est $13{,}0 \pm 0{,}64$, soit $[12{,}36 ; 13{,}64]$ g/dL.
:::

:::propriete Proportion
Si $nf \geq 5$ et $n(1-f) \geq 5$, l'intervalle à $95$ % est
$$f \pm 1{,}96\sqrt{\frac{f(1-f)}{n}}.$$
:::

:::exemple
Sur $400$ patients, $80$ ont un effet indésirable : $f = 0{,}20$. L'erreur standard est $\sqrt{\dfrac{0{,}2 \times 0{,}8}{400}} = 0{,}02$. L'intervalle est $0{,}20 \pm 0{,}039$ : entre $16$ % et $24$ % environ.
:::

:::demonstration D'où vient la formule pour une proportion ?
1. Le nombre de cas suit $\mathcal{B}(n ; p)$. Sous les conditions indiquées, cette loi est proche d'une loi normale (PA-05).
2. La fréquence observée suit donc à peu près $\mathcal{N}\left(p ; \dfrac{p(1-p)}{n}\right)$.
3. Dans $95$ % des échantillons, elle est à moins de $1{,}96$ écart type de $p$.
4. Comme $p$ est inconnue, on la remplace par $f$ dans l'erreur standard.
:::`
      },
      {
        title: '4. Que veut dire « 95 % de confiance » ?',
        content: r`Imaginons $20$ équipes qui étudient chacune un échantillon et calculent chacune leur intervalle.

<svg class="geo-svg-figure" viewBox="0 0 440 200" width="440" height="200" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Vingt intervalles de confiance verticaux, tirés de vingt échantillons. Une ligne horizontale marque la vraie moyenne mu. Dix-neuf intervalles la coupent ; un seul, en rouge, passe entièrement au-dessus." xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="131.5" x2="40" y2="57.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="40" cy="94.3" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="60" y1="152.4" x2="60" y2="78" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="60" cy="115.2" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="80" y1="116.3" x2="80" y2="41.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="80" cy="79.1" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="100" y1="141" x2="100" y2="66.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="100" cy="103.8" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="120" y1="125.8" x2="120" y2="51.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="120" cy="88.6" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="140" y1="163.8" x2="140" y2="89.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="140" cy="126.6" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="160" y1="120.1" x2="160" y2="45.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="160" cy="82.9" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="180" y1="135.3" x2="180" y2="60.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="180" cy="98.1" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="200" y1="146.7" x2="200" y2="72.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="200" cy="109.5" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="220" y1="106.8" x2="220" y2="32.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="220" cy="69.6" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="240" y1="156.2" x2="240" y2="81.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="240" cy="119" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="260" y1="129.6" x2="260" y2="55.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="260" cy="92.4" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="280" y1="91.6" x2="280" y2="17.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><circle cx="280" cy="54.4" r="3.6" fill="var(--fig-rouge, #dc2626)"/><line x1="300" y1="142.9" x2="300" y2="68.5" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="300" cy="105.7" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="320" y1="122" x2="320" y2="47.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="320" cy="84.8" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="340" y1="160" x2="340" y2="85.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="340" cy="122.8" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="360" y1="133.4" x2="360" y2="59" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="360" cy="96.2" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="380" y1="150.5" x2="380" y2="76.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="380" cy="113.3" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="400" y1="112.5" x2="400" y2="38.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="400" cy="75.3" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="420" y1="139.1" x2="420" y2="64.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="420" cy="101.9" r="3.6" fill="var(--fig-bleu, #2563eb)"/><line x1="28" y1="100" x2="432" y2="100" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="14" y="105" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">μ</text><text x="280" y="192" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">cet intervalle ne contient pas μ</text><line x1="280" y1="178" x2="280" y2="98" stroke="var(--fig-rouge, #dc2626)" stroke-width="1" stroke-dasharray="3 4"/></svg>

:::propriete Interprétation correcte
La vraie valeur $\mu$ est **fixe**, mais inconnue. C'est l'intervalle qui change d'un échantillon à l'autre. La méthode donne un intervalle qui contient $\mu$ dans $95$ % des échantillons.
:::

:::attention Trois lectures fausses
• « $95$ % des individus sont dans l'intervalle » : c'est l'intervalle de **référence** (PA-05).
• « $\mu$ a $95$ % de chances d'être entre $2{,}00$ et $2{,}20$ » : une fois l'intervalle calculé, $\mu$ y est ou n'y est pas.
• « $95$ % des futures moyennes seront dans cet intervalle » : non plus.
:::

:::question Peut-on savoir si notre intervalle fait partie des 5 % qui manquent la vraie valeur ?
Non, et c'est bien le problème. On sait seulement que la méthode se trompe rarement. Une seconde étude indépendante aide à trancher.
:::`
      },
      {
        title: '5. Combien de sujets faut-il ?',
        content: r`Avant l'étude, on fixe la précision souhaitée : la demi-largeur $d$ de l'intervalle.

:::propriete Nombre de sujets (confiance $95$ %)
• Pour une moyenne : $n \geq \left(\dfrac{1{,}96\,\sigma}{d}\right)^{2}$.
• Pour une proportion voisine de $f$ : $n \geq \dfrac{1{,}96^{2}\,f(1-f)}{d^{2}}$.

On arrondit à l'entier **supérieur**.
:::

:::exemple
On veut une pression moyenne à $\pm 2$ mmHg près, avec $\sigma = 15$ mmHg : $n \geq \left(\dfrac{1{,}96 \times 15}{2}\right)^{2} = 14{,}7^{2} = 216{,}09$. Il faut $217$ sujets.
:::

:::propriete Le prix de la précision
Pour diviser la largeur par $2$, il faut $4$ fois plus de sujets. Pour la diviser par $3$, il en faut $9$ fois plus.
:::

:::question On n'a aucune idée de la proportion à estimer. Quelle valeur de $f$ prendre ?
$f = 0{,}5$ : c'est là que $f(1-f)$ est le plus grand. Le nombre de sujets obtenu suffit alors dans tous les cas.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Intervalle de confiance d\'une moyenne',
        example: r`Sur $64$ patients, la cholestérolémie moyenne est $2{,}10$ g/L avec $s = 0{,}40$ g/L. Construire l'intervalle de confiance à $95$ %.`,
        steps: [
          r`**Vérifier la taille.** $n = 64 \geq 30$ : on utilise $1{,}96$.`,
          r`**Calculer l'erreur standard.** $ES = \dfrac{0{,}40}{\sqrt{64}} = \dfrac{0{,}40}{8} = 0{,}05$.`,
          r`**Calculer la marge.** $1{,}96 \times 0{,}05 = 0{,}098$.`,
          r`**Écrire l'intervalle.** $[2{,}10 - 0{,}098 ; 2{,}10 + 0{,}098] = [2{,}002 ; 2{,}198]$ g/L.`,
          r`**Contrôler.** L'intervalle est centré sur $2{,}10$, et bien plus étroit que la dispersion des patients.`
        ]
      },
      {
        title: 'Méthode : Intervalle de confiance d\'une proportion',
        example: r`Sur $100$ patients traités, $36$ sont soulagés. Construire l'intervalle de confiance à $95$ % de la proportion de patients soulagés.`,
        steps: [
          r`**Vérifier les conditions.** $f = 0{,}36$ ; $nf = 36 \geq 5$ et $n(1-f) = 64 \geq 5$.`,
          r`**Calculer l'erreur standard.** $\sqrt{\dfrac{0{,}36 \times 0{,}64}{100}} = \dfrac{0{,}6 \times 0{,}8}{10} = 0{,}048$.`,
          r`**Calculer la marge.** $1{,}96 \times 0{,}048 \approx 0{,}094$.`,
          r`**Conclure.** L'intervalle est environ $[0{,}266 ; 0{,}454]$ : entre $27$ % et $45$ %. Avec $100$ patients, la précision reste modeste.`
        ]
      },
      {
        title: 'Méthode : Calculer un nombre de sujets',
        example: r`On veut estimer une prévalence voisine de $10$ % à $\pm 2$ points près, avec une confiance de $95$ %.`,
        steps: [
          r`**Repérer les données.** $f = 0{,}1$ et $d = 0{,}02$.`,
          r`**Appliquer la formule.** $n \geq \dfrac{1{,}96^{2} \times 0{,}1 \times 0{,}9}{0{,}02^{2}}$.`,
          r`**Calculer.** $n \geq \dfrac{3{,}841\,6 \times 0{,}09}{0{,}000\,4} = 864{,}36$.`,
          r`**Arrondir au-dessus.** Il faut $865$ sujets : avec $864$, la précision demandée ne serait pas tout à fait atteinte.`
        ]
      }
    ],
    traps: [
      r`Utiliser l'écart type au lieu de l'erreur standard : l'intervalle devient beaucoup trop large.`,
      r`Dire que l'intervalle de confiance contient $95$ % des individus.`,
      r`Croire que doubler $n$ divise l'erreur par $2$ : elle est divisée par $\sqrt{2}$.`,
      r`Garder $1{,}96$ pour un petit échantillon : on prend la valeur de Student.`,
      r`Oublier les conditions $nf \geq 5$ et $n(1-f) \geq 5$ pour une proportion.`,
      r`Arrondir un nombre de sujets à l'entier inférieur.`,
      r`Croire qu'une confiance de $99$ % donne un intervalle plus précis : il est plus **large**.`
    ],
    recap: [
      r`$E(\bar{X}) = \mu$ et $\sigma(\bar{X}) = \dfrac{\sigma}{\sqrt{n}}$.`,
      r`Théorème central limite (variance finie) : pour $n$ grand, $\bar{X}$ suit à peu près une loi normale.`,
      r`Erreur standard : $\dfrac{s}{\sqrt{n}}$ pour une moyenne, $\sqrt{\dfrac{f(1-f)}{n}}$ pour une proportion.`,
      r`Intervalle à $95$ % : valeur observée $\pm\, 1{,}96 \times ES$. À $99$ % : $2{,}58$.`,
      r`Petit échantillon de loi normale : Student à $n - 1$ degrés de liberté.`,
      r`$95$ % des intervalles construits ainsi contiennent la vraie valeur.`,
      r`Diviser la largeur par $2$ demande $4$ fois plus de sujets.`
    ],
    flashcards: [
      { q: 'Erreur standard d\'une moyenne ?', a: r`$\dfrac{s}{\sqrt{n}}$.` },
      { q: r`Erreur standard d'une proportion $f$ ?`, a: r`$\sqrt{\dfrac{f(1 - f)}{n}}$.` },
      { q: r`Par combien multiplier $n$ pour diviser la largeur d'un intervalle par $3$ ?`, a: r`Par $9$.` },
      { q: 'Quand utiliser la loi de Student pour l\'intervalle de confiance d\'une moyenne ?', a: r`Petit échantillon issu d'une loi normale, $\sigma$ inconnu : $n - 1$ degrés de liberté.` },
      { q: 'Quelle hypothèse sur la variance demande le théorème central limite ?', a: r`Elle doit être finie.` },
      { q: 'Écart type ou erreur standard : lequel décrit les individus ?', a: r`L'écart type. L'erreur standard décrit la précision de la moyenne.` }
    ]
  };
})();

/**
 * Cours sante-07 : suites arithmétiques et géométriques, doses répétées. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-07'] = {
    title: 'PS-07 : Suites arithmétiques et géométriques : modèles d\'évolution',
    domain: 'Fonctions et suites',
    intro: r`Un patient prend 100 mg d'un médicament toutes les 12 heures. Entre deux prises, son organisme en élimine 40 %. La quantité présente va-t-elle augmenter sans fin ?

**La question du chapitre :** comment décrire une grandeur qui évolue étape par étape (chaque jour, à chaque prise) ? On la note $u_0, u_1, u_2, \dots$ : c'est une suite. Et la réponse à la question est non : la quantité se stabilise.`,
    prerequis: [{ id: 'sante-03', pour: 'coefficient multiplicateur' }, { id: 'sante-05', pour: 'résoudre une inéquation avec le logarithme' }],
    objectives: [
      'Reconnaître une suite arithmétique ou géométrique et donner son terme général.',
      'Calculer une somme de termes.',
      'Modéliser des doses répétées par une suite arithmético-géométrique.',
      'Trouver une limite ou un seuil.'
    ],
    keyPoints: [
      {
        title: '1. Suite arithmétique : on ajoute toujours le même nombre',
        content: r`:::definition
Une suite $(u_n)$ est **arithmétique** de raison $r$ si, pour tout $n$ :
$$u_{n+1} = u_n + r.$$
:::

:::propriete Terme général
$u_n = u_0 + nr$. Plus généralement, $u_n = u_p + (n - p)r$.
:::

:::exemple Un traitement progressif
La dose quotidienne est de $20$ mg au départ, puis augmente de $5$ mg par semaine. Au bout de $n$ semaines, $u_n = 20 + 5n$. Au bout de $6$ semaines, $u_6 = 20 + 30 = 50$ mg.
:::

:::propriete Somme de termes consécutifs
La somme est le nombre de termes, multiplié par la moyenne du premier et du dernier. Par exemple :
$$u_0 + \dots + u_n = (n + 1) \times \frac{u_0 + u_n}{2}.$$
:::

:::exemple
$u_0 + u_1 + \dots + u_6 = 7 \times \dfrac{20 + 50}{2} = 245$. Il y a **sept** termes, de l'indice $0$ à l'indice $6$.
:::`
      },
      {
        title: '2. Suite géométrique : on multiplie toujours par le même nombre',
        content: r`:::definition
Une suite $(u_n)$ est **géométrique** de raison $q$ si, pour tout $n$ :
$$u_{n+1} = q \times u_n.$$
:::

:::propriete Terme général
$u_n = u_0 \times q^{n}$. Si la suite commence au rang $1$ : $u_n = u_1 \times q^{n-1}$.
:::

Une évolution d'un même pourcentage à chaque étape donne une suite géométrique. La raison est le coefficient multiplicateur.

:::exemple
• Une culture augmente de $40$ % par heure : $q = 1{,}4$.
• L'organisme élimine $15$ % d'un médicament par heure : $q = 0{,}85$. Avec $200$ mg au départ, il reste $200 \times 0{,}85^{5} \approx 88{,}7$ mg au bout de $5$ h.
:::

:::propriete Somme
Pour $q \neq 1$ :
$$u_0 + \dots + u_n = u_0 \times \frac{1 - q^{n+1}}{1 - q}.$$
L'exposant est le **nombre de termes**.
:::

:::exemple Cas cumulés
Une épidémie donne $5$ cas la première semaine, puis deux fois plus chaque semaine. En $6$ semaines : $5 \times \dfrac{1 - 2^{6}}{1 - 2} = 5 \times 63 = 315$ cas.
:::

:::question Les premiers termes sont 100, 120, 144. La suite est-elle géométrique ?
$\dfrac{120}{100} = \dfrac{144}{120} = 1{,}2$ : ces trois termes sont compatibles avec une raison $1{,}2$. Mais trois termes ne prouvent rien. Il faut établir $u_{n+1} = q\,u_n$ pour **tout** $n$.
:::`
      },
      {
        title: r`3. Limite de $q^{n}$ et recherche d'un seuil`,
        content: r`:::theoreme
• Si $0 < q < 1$, alors $\displaystyle\lim_{n \to +\infty} q^{n} = 0$.
• Si $q > 1$, alors $\displaystyle\lim_{n \to +\infty} q^{n} = +\infty$.
:::

:::exemple
S'il reste $500 \times 0{,}85^{n}$ mg après $n$ heures, la quantité tend vers $0$ : le médicament finit par être éliminé.
:::

Pour savoir **quand** un seuil est franchi, on utilise le logarithme, ou on calcule les termes un par un à la calculatrice.

:::exemple Quand reste-t-il moins de 100 mg ?
$500 \times 0{,}85^{n} < 100 \iff 0{,}85^{n} < 0{,}2 \iff n > \dfrac{\ln 0{,}2}{\ln 0{,}85} \approx 9{,}9$. C'est à partir de la $10$e heure.
:::

:::question Une suite croissante tend-elle forcément vers $+\infty$ ?
Non. $u_n = 5 - 0{,}5^{n}$ est croissante, mais elle reste au-dessous de $5$ et tend vers $5$. Une suite croissante et majorée a une limite finie.
:::`
      },
      {
        title: '4. Doses répétées : le plateau',
        content: r`On reprend l'exemple de l'introduction. Entre deux prises, $40$ % du médicament est éliminé : il en reste $60$ %. Puis on ajoute $100$ mg.

:::exemple Mise en équation
Si $u_n$ est la quantité juste après une prise, avec $u_0 = 100$ :
$$u_{n+1} = 0{,}6\,u_n + 100.$$
On calcule $u_1 = 160$, $u_2 = 196$, $u_3 = 217{,}6$, $u_4 \approx 230{,}6$. La suite augmente, mais de moins en moins vite.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage de points de la quantité de médicament juste après chaque prise : 100, 160, 196, 218, 231, 238, 243, 246, puis 247 milligrammes. Les points se rapprochent du plateau horizontal à 250 milligrammes." xmlns="http://www.w3.org/2000/svg"><line x1="48" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="210" x2="48" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M48,8 L44.7,15.3 L51.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="210" x2="48" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="48" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="91.7" y1="210" x2="91.7" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="91.7" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="135.4" y1="210" x2="135.4" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="135.4" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="179.2" y1="210" x2="179.2" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="179.2" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="222.9" y1="210" x2="222.9" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="222.9" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="266.6" y1="210" x2="266.6" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="266.6" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="310.3" y1="210" x2="310.3" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="310.3" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="354" y1="210" x2="354" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="354" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><line x1="397.8" y1="210" x2="397.8" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="397.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="43" y1="146.6" x2="48" y2="146.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="151.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">100</text><line x1="43" y1="83.1" x2="48" y2="83.1" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="40" y="87.6" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">200</text><text x="58" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">quantité après la prise (mg)</text><line x1="48" y1="51.4" x2="415.3" y2="51.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="48" y1="210" x2="48" y2="146.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="48" cy="146.6" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="91.7" y1="210" x2="91.7" y2="108.5" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="91.7" cy="108.5" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="135.4" y1="210" x2="135.4" y2="85.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="135.4" cy="85.6" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="179.2" y1="210" x2="179.2" y2="71.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="179.2" cy="71.9" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="222.9" y1="210" x2="222.9" y2="63.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="222.9" cy="63.7" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="266.6" y1="210" x2="266.6" y2="58.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="266.6" cy="58.8" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="310.3" y1="210" x2="310.3" y2="55.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="310.3" cy="55.8" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="354" y1="210" x2="354" y2="54" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="354" cy="54" r="4.5" fill="var(--fig-bleu, #2563eb)"/><line x1="397.8" y1="210" x2="397.8" y2="53" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="397.8" cy="53" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="40" y="55.9" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="13" font-weight="700" font-family="system-ui, sans-serif">250</text><text x="54.6" y="43.8" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">plateau : 250 mg</text><text x="430" y="246" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">numéro n de la prise</text></svg>

:::idee D'où vient le plateau ?
Plus la quantité est grande, plus on en élimine. Il arrive un moment où l'élimination compense exactement la prise : $40$ % de $250$ mg, cela fait $100$ mg.
:::

:::definition
Une suite **arithmético-géométrique** vérifie $u_{n+1} = a\,u_n + b$. Si $a \neq 1$, sa valeur d'équilibre est le nombre $\ell$ tel que
$$\ell = a\ell + b, \quad \text{soit} \quad \ell = \frac{b}{1 - a}.$$
:::

:::theoreme
La suite $v_n = u_n - \ell$ est géométrique de raison $a$. Donc
$$u_n = \ell + (u_0 - \ell) \times a^{n}.$$
Si $0 < a < 1$, la suite $(u_n)$ tend vers $\ell$.
:::

:::demonstration
1. $u_{n+1} = a\,u_n + b$ et $\ell = a\,\ell + b$.
2. On soustrait : $u_{n+1} - \ell = a(u_n - \ell)$, c'est-à-dire $v_{n+1} = a\,v_n$.
3. Donc $v_n = v_0 \times a^{n} = (u_0 - \ell) \times a^{n}$, et $u_n = \ell + v_n$.
4. Si $0 < a < 1$, alors $a^{n}$ tend vers $0$ et $u_n$ tend vers $\ell$.
:::

:::question On double la dose : 200 mg à chaque prise. Que devient le plateau ? Est-il atteint plus vite ?
$\ell = \dfrac{200}{0{,}4} = 500$ mg : il double aussi. Mais il n'est pas atteint plus vite : la vitesse ne dépend que de $a = 0{,}6$.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Étudier une suite $u_{n+1} = au_n + b$`,
        example: r`$u_0 = 100$ et $u_{n+1} = 0{,}6\,u_n + 100$. Exprimer $u_n$ et trouver sa limite.`,
        steps: [
          r`**Chercher l'équilibre.** $\ell = 0{,}6\ell + 100 \iff 0{,}4\ell = 100 \iff \ell = 250$.`,
          r`**Poser la suite auxiliaire.** $v_n = u_n - 250$. Alors $v_{n+1} = 0{,}6\,u_n + 100 - 250 = 0{,}6\,u_n - 150$.`,
          r`**Faire apparaître $v_n$.** $0{,}6\,u_n - 150 = 0{,}6(u_n - 250) = 0{,}6\,v_n$ : $(v_n)$ est géométrique de raison $0{,}6$.`,
          r`**Exprimer $u_n$.** $v_0 = 100 - 250 = -150$, donc $u_n = 250 - 150 \times 0{,}6^{n}$.`,
          r`**Conclure.** $0{,}6^{n}$ tend vers $0$ : la quantité tend vers $250$ mg. Contrôle : $u_1 = 250 - 90 = 160$.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil',
        example: r`$u_n = 250 - 150 \times 0{,}6^{n}$. À partir de quelle prise la quantité dépasse-t-elle $240$ mg ?`,
        steps: [
          r`**Isoler la puissance.** $250 - 150 \times 0{,}6^{n} > 240 \iff 0{,}6^{n} < \dfrac{10}{150} = \dfrac{1}{15}$.`,
          r`**Prendre le logarithme.** $n\ln 0{,}6 < -\ln 15$.`,
          r`**Diviser par $\ln 0{,}6 < 0$.** Le sens change : $n > \dfrac{\ln 15}{-\ln 0{,}6} \approx 5{,}3$.`,
          r`**Conclure et contrôler.** À partir de $n = 6$ : $u_5 \approx 238{,}3$ et $u_6 \approx 243{,}0$.`
        ]
      },
      {
        title: 'Méthode : Choisir le bon modèle',
        example: r`Une ville compte $4\,000$ patients diabétiques. Hypothèse A : $200$ de plus chaque année. Hypothèse B : $5$ % de plus chaque année. Comparer au bout de $10$ ans.`,
        steps: [
          r`**Repérer l'opération.** « $200$ de plus » : on ajoute, la suite est arithmétique. « $5$ % de plus » : on multiplie par $1{,}05$, la suite est géométrique.`,
          r`**Écrire les termes généraux.** $u_n = 4\,000 + 200n$ et $v_n = 4\,000 \times 1{,}05^{n}$.`,
          r`**Calculer.** $u_{10} = 6\,000$ et $v_{10} \approx 6\,516$.`,
          r`**Interpréter.** La première année, les deux hypothèses donnent $200$ patients de plus. Ensuite, la croissance géométrique prend l'avantage, car les $5$ % portent sur un nombre de plus en plus grand.`
        ]
      }
    ],
    traps: [
      r`Dire que $u_{n+1} = 0{,}6\,u_n + 100$ est géométrique : il y a un terme ajouté.`,
      r`Compter $n$ termes de $u_0$ à $u_n$ : il y en a $n + 1$.`,
      r`Écrire $u_1 \times q^{n}$ quand la suite commence au rang $1$ : c'est $u_1 \times q^{n-1}$.`,
      r`Affirmer qu'une suite est géométrique après avoir vérifié deux ou trois termes.`,
      r`Croire qu'une suite croissante tend toujours vers $+\infty$.`,
      r`Oublier de changer le sens de l'inéquation en divisant par $\ln q < 0$.`
    ],
    recap: [
      r`Arithmétique : $u_{n+1} = u_n + r$ et $u_n = u_0 + nr$.`,
      r`Géométrique : $u_{n+1} = q\,u_n$ et $u_n = u_0q^{n}$.`,
      r`Somme géométrique : $u_0 \times \dfrac{1 - q^{n+1}}{1 - q}$, pour $q \neq 1$.`,
      r`$q^{n}$ tend vers $0$ si $0 < q < 1$, vers $+\infty$ si $q > 1$.`,
      r`$u_{n+1} = au_n + b$ : équilibre $\ell = \dfrac{b}{1-a}$ et $u_n = \ell + (u_0 - \ell)a^{n}$.`,
      r`Doses répétées : la quantité se stabilise quand l'élimination compense la prise.`
    ],
    flashcards: [
      { q: 'Terme général d\'une suite arithmétique ?', a: r`$u_n = u_0 + nr$.` },
      { q: 'Terme général d\'une suite géométrique ?', a: r`$u_n = u_0q^{n}$.` },
      { q: 'Raison d\'une population qui augmente de 40 % par heure ?', a: r`$q = 1{,}4$.` },
      { q: r`Limite de $q^{n}$ pour $0 < q < 1$ ?`, a: r`$0$.` },
      { q: r`Valeur d'équilibre de $u_{n+1} = 0{,}6\,u_n + 100$ ?`, a: r`$\ell = \dfrac{100}{1 - 0{,}6} = 250$.` },
      { q: r`Combien de termes de $u_0$ à $u_n$ ?`, a: r`$n + 1$.` }
    ]
  };
})();

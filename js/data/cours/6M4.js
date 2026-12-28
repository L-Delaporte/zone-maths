/**
 * Cours 6M4 : repérage dans le temps et durées. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, cercle, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Bout d'une aiguille : a en minutes de tour (0 à 60) */
  const bout = (x, y, a, d) => [x + d * Math.sin(a * Math.PI / 30), y - d * Math.cos(a * Math.PI / 30)];

  /** Horloge à aiguilles : petite aiguille en orange, grande en bleu */
  const cadran = (x, y, R, h, m) => cercle(x, y, R, { w: 2.2 })
    + range(60).map((k) => L(...bout(x, y, k, R - 2), ...bout(x, y, k, R - (k % 5 ? 5 : 9)), { w: k % 5 ? 0.8 : 1.8, c: k % 5 ? C.gris : C.encre })).join('')
    + range(12).map((k) => { const [a, b] = bout(x, y, 5 * (k + 1), R - 19); return T(a, b + 5, k + 1, { t: 14 }); }).join('')
    + L(x, y, ...bout(x, y, m, R - 30), { c: C.bleu, w: 3 }) + L(x, y, ...bout(x, y, (h % 12) * 5 + m / 12, R - 50), { c: C.orange, w: 5 }) + point([x, y]);

  const CADRAN = fig('Horloge à aiguilles. La petite aiguille est entre 4 et 5. La grande aiguille est sur le 8.',
    cadran(90, 92, 88, 4, 40)
    + T(192, 58, 'petite aiguille :', { t: 14, a: 'start', c: C.orange }) + T(192, 77, 'entre 4 et 5', { t: 14, a: 'start', c: C.orange })
    + T(192, 112, 'grande aiguille :', { t: 14, a: 'start', c: C.bleu }) + T(192, 131, 'sur le 8', { t: 14, a: 'start', c: C.bleu }));

  /** Ligne du temps : horaires placés aux abscisses X, un saut entre deux horaires voisins */
  const sauts = (H, X, S, dit) => fig(dit, L(0, 60, X[X.length - 1] + 14, 60)
    + H.map((h, i) => L(X[i], 54, X[i], 66) + T(X[i], 84, h, { t: 14 })).join('')
    + S.map((s, i) => { const a = X[i] + 3, b = X[i + 1] - 3, c = (a + b) / 2; return `<path d="M${a} 52 Q${c} 8 ${b} 52" fill="none" stroke="${C.bleu}" stroke-width="2"/>` + L(b, 52, b - 9, 47, { c: C.bleu }) + L(b, 52, b - 1, 42, { c: C.bleu }) + T(c, 21, s, { t: 14, c: C.bleu, g: 700 }); }).join(''));

  const SAUTS = sauts(['9 h 35', '10 h', '12 h', '12 h 20'], [26, 112, 216, 296], ['25 min', '2 h', '20 min'],
    'Ligne du temps avec trois sauts. De 9 h 35 à 10 h : 25 min. De 10 h à 12 h : 2 h. De 12 h à 12 h 20 : 20 min.');
  const TRAIN = sauts(['7 h 50', '8 h', '10 h', '10 h 15'], [26, 112, 216, 296], ['10 min', '2 h', '15 min'],
    'Ligne du temps avec trois sauts. De 7 h 50 à 8 h : 10 min. De 8 h à 10 h : 2 h. De 10 h à 10 h 15 : 15 min.');

  /** « 2 h 45 min » ne se coupe pas en fin de ligne : espaces insécables */
  const lie = (x) => (typeof x === 'string' ? x.replace(/(\d\$?) (?=(?:h|min|s)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(\d\u00a0(?:h|min)) (?=\d)/g, '$1\u00a0')
    : Array.isArray(x) ? x.map(lie) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, lie(v)])));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6M4'] || {};
  window.MATHS_COURSES['6M4'] = Object.assign(lie({
    title: '6M4 : Repérage dans le temps et durées',
    domain: 'Grandeurs et Mesures',
    intro: r`Sami quitte sa maison à 8 h 50. Il arrive à la piscine à 9 h 15. Il tape sur sa calculatrice $9{,}15 - 8{,}50 = 0{,}65$. « J'ai mis $65$ minutes ! » Pourtant, il a mis moins d'une demi-heure.

**La question du chapitre :** comment calculer avec des heures et des minutes, alors qu'une heure ne compte pas $100$ minutes ?`,
    prerequis: [
      { id: '6N5', pour: r`faire une division avec un reste, diviser par $60$` },
      { id: '6N4', pour: r`multiplier un nombre décimal par $60$` },
      { id: '6N1', pour: 'connaître les dixièmes et les centièmes' }
    ],
    objectives: [
      'Lire l\'heure sur un cadran à aiguilles ou un affichage digital.',
      'Distinguer un horaire et une durée.',
      'Convertir des durées : jours, heures, minutes, secondes.',
      'Passer d\'une fraction d\'heure ou d\'une écriture décimale à des minutes.',
      'Calculer une durée, un horaire de fin ou de début.',
      'Se repérer dans le calendrier : semaines, années, siècles.'
    ],
    keyPoints: [
      {
        title: '1. Lire l\'heure',
        content: r`La **petite** aiguille donne les heures. La **grande** donne les minutes.

` + CADRAN + r`

:::methode Lire un cadran
• Petite aiguille entre $4$ et $5$ : il est $4$ h passées.
• Grande aiguille sur le $8$. D'un nombre au suivant, il y a $5$ minutes : $8 \times 5 = 40$ min.
Il est **4 h 40**.

Pour **placer** les aiguilles, on fait l'inverse : $40 \div 5 = 8$, donc la grande va sur le $8$.
:::

À partir de 1 h de l'après-midi, on ajoute $12$ aux heures : 4 h 40 devient **16 h 40**. Un affichage digital montre aussi les secondes : 16:40:08 se lit 16 h 40 min 8 s.

:::question À 7 h 30, la petite aiguille est-elle sur le $7$ ?
Non. Elle avance sans arrêt. À 7 h 30, elle est au milieu, entre $7$ et $8$.
:::`
      },
      {
        title: '2. Horaire ou durée ?',
        content: r`:::definition
• Un **horaire** indique un **instant** : il répond à « À quelle heure ? ».
• Une **durée** mesure le temps écoulé entre deux instants : elle répond à « Combien de temps ? ».
:::

:::exemple
« Le match commence à **15 h** et dure **1 h 45 min**. » 15 h est un horaire. 1 h 45 min est une durée.
:::`
      },
      {
        title: '3. Convertir des durées',
        content: r`| Durée | Égale à |
|---|---|
| 1 jour | $24$ h |
| 1 h | $60$ min |
| 1 min | $60$ s |
| 1 h | $60 \times 60 = 3\,600$ s |

:::exemple Vers une unité plus petite : on multiplie
• 4 h 12 min : $4 \times 60 + 12 = 252$ min.
• 6 min 8 s : $6 \times 60 + 8 = 368$ s.
• 2 jours et 5 h : $2 \times 24 + 5 = 53$ h.
:::

:::exemple Vers une unité plus grande : on divise
$170 = 2 \times 60 + 50$, donc 170 min = **2 h 50 min**. Le quotient donne les heures, le reste donne les minutes.
:::

:::question $100$ minutes, est-ce une heure ?
Non : $100 = 60 + 40$, donc 100 min = 1 h 40 min. Une heure compte $60$ minutes.
:::

:::remarque Pourquoi $60$ ?
Ce choix vient de Mésopotamie, il y a environ $4\,000$ ans. $60$ se partage facilement : en $2$, $3$, $4$, $5$, $6$, $10$ ou $12$.
:::`
      },
      {
        title: '4. Fractions d\'heure et heures décimales',
        content: r`| Fraction | Décimal | Minutes |
|---|---|---|
| une demi-heure | $0{,}5$ h | $30$ min |
| un quart d'heure | $0{,}25$ h | $15$ min |
| trois quarts d'heure | $0{,}75$ h | $45$ min |
| un dixième d'heure | $0{,}1$ h | $6$ min |

:::exemple Prendre une fraction de $60$ minutes
Un tiers d'heure : $60 \div 3 = 20$ min. Deux tiers d'heure : $2 \times 20 = 40$ min.
:::

:::exemple Dans les deux sens
• $3{,}4$ h, c'est $3$ h et $4$ dixièmes d'heure. $4 \times 6 = 24$, donc $3{,}4$ h = **3 h 24 min**.
• 2 h 42 min : $42 \div 60 = 0{,}7$, donc 2 h 42 min = **$2{,}7$ h**.
:::

:::question $1{,}3$ h, est-ce 1 h 30 min ?
Non. $0{,}3$ h, c'est $3$ dixièmes d'heure : $3 \times 6 = 18$ min. Donc $1{,}3$ h = 1 h 18 min.
:::`
      },
      {
        title: '5. Calculer une durée : la méthode des sauts',
        content: r`On avance d'un horaire à l'autre, en s'arrêtant aux **heures rondes**. Voici les sauts de 9 h 35 à 12 h 20 (le dessin n'est pas à l'échelle) :

` + SAUTS + r`

:::exemple
$25 + 20 = 45$ min, et 2 h en plus : il s'écoule **2 h 45 min**.
:::

:::exemple En passant par minuit
De 22 h 40 à 6 h 15 le lendemain : 1 h 20 min jusqu'à minuit, puis 6 h 15 min. En tout, **7 h 35 min**.
:::

:::exemple En posant une soustraction
10 min 5 s − 3 min 40 s : on ne peut pas enlever $40$ s à $5$ s. On change $1$ min en $60$ s.
9 min 65 s − 3 min 40 s = **6 min 25 s**.
:::

:::question Combien de temps Sami a-t-il vraiment mis, de 8 h 50 à 9 h 15 ?
$10$ min jusqu'à 9 h, puis $15$ min : **25 min**. La calculatrice compte en base dix : elle ne sait pas qu'une heure vaut $60$ min.
:::`
      },
      {
        title: '6. Trouver un horaire',
        content: r`:::propriete
• **Fin** = début + durée : on **avance** dans le temps.
• **Début** = fin − durée : on **recule** dans le temps.
:::

:::exemple
• Un cours commence à 16 h 50 et dure 45 min. On avance de $10$ min, jusqu'à 17 h, puis de $35$ min : il finit à **17 h 35**.
• Un match de 35 min se termine à 11 h 10. On recule de $10$ min, jusqu'à 11 h, puis de $25$ min : il a commencé à **10 h 35**.
:::

:::attention Minuit et les pays lointains
• Après minuit, on repart de 0 h : 23 h 30 + 1 h donne 0 h 30, et non 24 h 30.
• Quand il est 12 h à Paris, il est déjà 19 h ou 20 h à Tokyo. Avant de calculer une durée, on écrit les deux horaires à l'heure de la **même ville**.
:::`
      },
      {
        title: '7. Le calendrier',
        content: r`• 1 semaine = $7$ jours. Une année a $365$ jours.
• Une année **bissextile** a $366$ jours : février y a $29$ jours au lieu de $28$. En général, c'est une année multiple de $4$, comme $2028$. Pourquoi ? La Terre fait le tour du Soleil en $365$ jours et un quart environ. En $4$ ans, cela fait un jour de plus.
• 1 siècle = $100$ ans. 1 millénaire = $1\,000$ ans, soit $10$ siècles.

:::exemple Compter des jours
• Du 5 au 12 mars, il **s'écoule** $12 - 5 = 7$ jours. Un stage du 5 au 12 mars, ces deux jours **compris**, dure $8$ jours.
• Du 25 février au 5 mars d'une année bissextile : $29 - 25 = 4$ jours, puis $5$ jours. En tout, $9$ jours.
:::

:::exemple Trouver le jour de la semaine
Le 3 est un lundi. Quel jour est le 20 ? $17$ jours passent, et $17 = 2 \times 7 + 3$. Après $2$ semaines, c'est encore un lundi. Trois jours plus tard : **jeudi**.
:::

:::question En quel siècle est l'an $1900$ ?
Au XIXe siècle. Le Ier siècle va de l'an $1$ à l'an $100$, donc le XIXe va de $1801$ à $1900$. Le XXe commence en $1901$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Convertir une durée en minutes',
        example: 'Convertir 5 h 35 min en minutes.',
        steps: [
          r`**Convertir les heures.** 1 h = 60 min, donc 5 h donnent $5 \times 60 = 300$ min.`,
          r`**Ajouter les minutes.** $300 + 35 = 335$ min.`,
          r`**Contrôler.** 5 h 35 min est entre 5 h ($300$ min) et 6 h ($360$ min).`
        ]
      },
      {
        title: 'Méthode : Écrire des minutes en heures et minutes',
        example: 'Écrire 220 min en heures et minutes.',
        steps: [
          r`**Chercher les heures entières.** $3 \times 60 = 180$ et $4 \times 60 = 240$ : il y a $3$ h.`,
          r`**Calculer le reste.** $220 - 180 = 40$ min.`,
          r`**Conclure.** 220 min = 3 h 40 min. Le reste est bien plus petit que $60$.`
        ]
      },
      {
        title: 'Méthode : Convertir des heures décimales',
        example: r`Écrire $2{,}6$ h en heures et minutes.`,
        steps: [
          r`**Séparer les heures entières.** $2{,}6$ h = 2 h + $0{,}6$ h.`,
          r`**Convertir la partie décimale.** $0{,}6 \times 60 = 36$ min.`,
          r`**Conclure.** $2{,}6$ h = 2 h 36 min. Dans l'autre sens, on divise les minutes par $60$ : $36 \div 60 = 0{,}6$.`
        ]
      },
      {
        title: 'Méthode : Calculer une durée entre deux horaires',
        example: 'Un train part à 7 h 50 et arrive à 10 h 15. Combien de temps dure le trajet ?',
        steps: [
          r`**Aller jusqu'à l'heure ronde.** De 7 h 50 à 8 h : $10$ min.`,
          r`**Compter les heures entières.** De 8 h à 10 h : 2 h.` + TRAIN,
          r`**Finir avec les minutes.** De 10 h à 10 h 15 : $15$ min.`,
          r`**Additionner.** 2 h et $10 + 15 = 25$ min : le trajet dure 2 h 25 min.`
        ]
      },
      {
        title: 'Méthode : Ajouter une durée à un horaire',
        example: 'Un train part à 15 h 48. Le trajet dure 2 h 35 min. À quelle heure arrive-t-il ?',
        steps: [
          r`**Additionner séparément.** $15 + 2 = 17$ h et $48 + 35 = 83$ min.`,
          r`**Convertir si on dépasse $60$ min.** 83 min = 1 h 23 min.`,
          r`**Regrouper.** 17 h + 1 h 23 min : le train arrive à 18 h 23.`
        ]
      },
      {
        title: 'Méthode : Retrouver un horaire de début',
        example: 'Un plat doit être prêt à 19 h 20. Il faut 25 min de préparation et 1 h 10 min de cuisson. À quelle heure commencer ?',
        steps: [
          r`**Calculer la durée totale.** 25 min + 1 h 10 min = 1 h 35 min.`,
          r`**Reculer des heures.** 19 h 20 − 1 h donne 18 h 20.`,
          r`**Reculer des minutes, par sauts.** $35 = 20 + 15$. On recule de $20$ min, jusqu'à 18 h, puis de $15$ min : 17 h 45.`,
          r`**Contrôler en avançant.** 17 h 45 + 1 h 35 min = 18 h 80 min, soit 19 h 20.`
        ]
      }
    ],
    traps: [
      r`$1{,}4$ h n'est pas 1 h 40 min. $0{,}4$ h, c'est $0{,}4 \times 60 = 24$ min, donc $1{,}4$ h = 1 h 24 min.`,
      r`De 10 h 40 à 11 h 20, il ne s'écoule pas $11{,}20 - 10{,}40 = 0{,}80$, donc $80$ min. Il s'écoule $20 + 20 = 40$ min.`,
      r`Une somme comme 2 h 75 min n'est pas terminée. 75 min = 1 h 15 min, donc 2 h 75 min = 3 h 15 min.`,
      r`La grande aiguille sur le $7$ n'indique pas $7$ minutes, mais $7 \times 5 = 35$ minutes.`,
      r`L'an $1700$ n'est pas au XVIIIe siècle : c'est la dernière année du XVIIe.`
    ],
    recap: [
      r`1 h = $60$ min, 1 min = $60$ s, 1 h = $3\,600$ s, 1 jour = $24$ h.`,
      r`Demi-heure : $30$ min. Quart d'heure : $15$ min. Trois quarts d'heure : $45$ min.`,
      r`$0{,}1$ h = $6$ min. Pour passer des heures décimales aux minutes, on multiplie par $60$.`,
      r`**Durée** entre deux horaires : on avance par sauts, d'heure ronde en heure ronde.`,
      r`**Fin** = début + durée. **Début** = fin − durée.`,
      r`Année : $365$ jours, ou $366$ si elle est bissextile. Siècle : $100$ ans. Millénaire : $1\,000$ ans.`
    ]
  }), {
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  });
})();

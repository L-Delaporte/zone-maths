/**
 * Cours 5D1 : effectifs, fréquences, diagrammes, moyenne simple. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Une formule de tableur s'écrit entre deux tildes : code() les remplace par des accents graves.
 */
(function () {
  const r = String.raw;
  const { C, fig, barres, rect, ligne, polygone, point, L, T } = window.MathsGenerators.atelierFigures;
  const code = (s) => s.replace(/~/g, '`');

  // Exemple suivi : l'animal préféré de dix élèves
  const ANIMAUX = ['Chat', 'Chien', 'Lapin', 'Poisson'], EFF = [4, 3, 2, 1];
  const BARRES = barres({ noms: ANIMAUX, valeurs: EFF, pas: 1, axe: 'Effectif', h: 130 });

  const pt = (deg, R) => [100 + R * Math.sin(deg * Math.PI / 180), 100 - R * Math.cos(deg * Math.PI / 180)];
  const secteur = (a, b, c) => polygone([[100, 100], ...Array.from({ length: 31 }, (_, i) => pt(a + (b - a) * i / 30, 92))], { fond: c, f: 0.28, c, w: 1.6 });
  const DISQUE = fig('Diagramme circulaire en quatre secteurs. Chat : 144° ; chien : 108° ; lapin : 72° ; poisson : 36°.',
    [[0, 144, C.bleu, 'Chat'], [144, 252, C.orange, 'Chien'], [252, 324, C.vert, 'Lapin'], [324, 360, C.violet, '']].map(([a, b, c, t]) => { const [x, y] = pt((a + b) / 2, 56); return secteur(a, b, c) + (t ? T(x, y - 2, t, { t: 14, g: 700 }) + T(x, y + 15, (b - a) + '°', { t: 14 }) : ''); }).join('')
    + L(...pt(342, 84), 44, 0, { c: C.violet, w: 1.4 }) + T(40, 0, 'Poisson 36°', { t: 14, a: 'end', c: C.violet, g: 700 }));

  // Partage équitable : la barre qui dépasse comble les deux autres
  const BILLES = [['Ali', 8], ['Bea', 3], ['Chloé', 4], ['Dan', 5]];
  const PARTAGE = fig('Quatre barres faites de carreaux. Ali : 8 billes ; Bea : 3 ; Chloé : 4 ; Dan : 5. Un trait en pointillés est tracé à la hauteur 5. Trois carreaux d\'Ali dépassent ce trait. Il manque deux carreaux à Bea et un à Chloé, dessinés en pointillés, pour l\'atteindre.',
    BILLES.map(([n, v], i) => Array.from({ length: Math.max(v, 5) }, (_, k) => rect(20 + 72 * i, -22 * (k + 1), 40, 22, k >= v ? { c: C.orange, w: 1.6, d: '4 4' } : { fond: k >= 5 ? C.orange : C.bleu, f: k >= 5 ? 0.6 : 0.3, w: 1.2 })).join('') + T(40 + 72 * i, 19, n, { t: 14 })).join('')
    + L(6, 0, 290, 0, { w: 2 }) + L(6, -110, 290, -110, { c: C.rouge, w: 2.4, d: '7 5' }) + T(314, -105, '5', { t: 15, c: C.rouge, g: 700 }));

  // Graphique cartésien : points reliés, valeurs à lire sur l'axe vertical
  const cartesien = (xs, ys, pas, max, axeX, axeY, dit, guide) => {
    const X = (i) => 26 + 48 * i, Y = (v) => -150 * v / max, l = X(xs.length - 1) + 22; let s = '';
    for (let v = 0; v <= max; v += pas) s += L(0, Y(v), l, Y(v), { c: C.gris, w: v ? 0.5 : 2 }) + T(-7, Y(v) + 4, v, { t: 13, a: 'end' });
    s += L(0, 0, 0, -160, { w: 2 }) + xs.map((x, i) => L(X(i), 0, X(i), 5, { w: 1.5 }) + T(X(i), 20, x, { t: 13 })).join('');
    if (guide !== undefined) s += L(X(guide), 0, X(guide), Y(ys[guide]), { c: C.rouge, w: 2, d: '5 4' }) + L(X(guide), Y(ys[guide]), 0, Y(ys[guide]), { c: C.rouge, w: 2, d: '5 4' });
    s += ligne(ys.map((v, i) => [X(i), Y(v)]), { c: C.bleu, w: 2 }) + ys.map((v, i) => point([X(i), Y(v)], i === guide ? C.rouge : C.bleu)).join('');
    return fig(dit, s + T(-20, -170, axeY, { t: 13, a: 'start' }) + T(l, 40, axeX, { t: 13, a: 'end' }));
  };
  const JOURNEE = cartesien(['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], [6, 10, 14, 18, 16, 12], 2, 18, 'Heure', 'Température (°C)',
    'Graphique cartésien : température en degrés Celsius selon l\'heure. 8 h : 6 ; 10 h : 10 ; 12 h : 14 ; 14 h : 18 ; 16 h : 16 ; 18 h : 12. Des traits en pointillés relient le point de 12 h aux deux axes.', 2);
  const NEIGE = cartesien(['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], [20, 35, 50, 45, 30], 10, 50, 'Jour', 'Neige (cm)',
    'Graphique cartésien : hauteur de neige en centimètres selon le jour. Lundi : 20 ; mardi : 35 ; mercredi : 50 ; jeudi : 45 ; vendredi : 30. L\'axe vertical est gradué de 10 en 10.');
  const VELOS = barres({ noms: ['Rouge', 'Vert', 'Bleu', 'Noir'], valeurs: [8, 14, 4, 18], pas: 4, axe: 'Nombre de vélos', h: 130 });

  // Les mêmes données, deux axes
  const petit = (x0, bas, haut, pas, titre) => {
    const Y = (v) => -120 * (v - bas) / (haut - bas); let s = T(x0 + 55, -146, titre, { t: 13, g: 700 });
    for (let v = bas; v <= haut; v += pas) s += L(x0, Y(v), x0 + 110, Y(v), { c: C.gris, w: v === bas ? 2 : 0.5 }) + T(x0 - 6, Y(v) + 4, v, { t: 13, a: 'end' });
    return s + [['A', 98, C.bleu], ['B', 102, C.orange]].map(([n, v, c], i) => rect(x0 + 16 + 46 * i, Y(v), 32, -Y(v), { fond: c, f: 0.5, c, w: 1.4 }) + T(x0 + 32 + 46 * i, 18, n, { t: 14 })).join('');
  };
  const TROMPEUR = fig('Deux diagrammes en barres des mêmes données : club A, 98 adhérents ; club B, 102 adhérents. À gauche, l\'axe vertical part de 0 : les barres ont presque la même hauteur. À droite, l\'axe vertical part de 96 : la barre de B paraît trois fois plus haute que celle de A.',
    petit(0, 0, 120, 20, 'Axe depuis 0') + petit(170, 96, 104, 2, 'Axe depuis 96'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5D1'] || {};
  window.MATHS_COURSES['5D1'] = {
    title: '5D1 : Statistiques : effectifs, fréquences et diagrammes',
    domain: 'Organisation et Gestion de Données',
    intro: r`Deux classes votent pour une sortie au zoo : $11$ oui sur $25$ élèves en 5e A, $10$ oui sur $20$ en 5e B. Dans quelle classe le zoo a-t-il le plus de succès ?

**La question du chapitre :** comment résumer des données sans se laisser tromper ?`,
    prerequis: [
      { id: '6D1', pour: 'lire un tableau et un diagramme' },
      { id: '6P1', pour: 'calculer avec des grandeurs proportionnelles' },
      { id: '5N3', pour: 'simplifier une fraction, l\'écrire sous forme décimale' }
    ],
    objectives: [
      'Organiser des données dans un tableau d\'effectifs.',
      'Calculer une fréquence (fraction, nombre décimal, pourcentage).',
      'Lire et construire un diagramme en barres, un diagramme circulaire, un graphique cartésien.',
      'Choisir une représentation, et repérer un graphique trompeur.',
      'Calculer et interpréter une moyenne.',
      'Utiliser un tableur pour calculer et représenter.'
    ],
    keyPoints: [
      {
        title: '1. Organiser des données',
        content: r`On demande à dix élèves leur animal préféré :

chat, chien, chat, lapin, chien, chat, poisson, chat, chien, lapin.

On compte chaque réponse, puis on dresse un tableau.

| Animal | Chat | Chien | Lapin | Poisson | Total |
|---|---|---|---|---|---|
| Effectif | $4$ | $3$ | $2$ | $1$ | $10$ |

:::definition Le vocabulaire
• **Population** : l'ensemble étudié, ici les dix élèves.
• **Caractère** : ce que l'on étudie, ici l'animal préféré. Ses **valeurs** sont les réponses possibles.
• **Effectif** d'une valeur : le nombre de fois où elle apparaît.
• **Effectif total** : la somme de tous les effectifs.
:::

:::question L'effectif total est-il le nombre de colonnes « animal » du tableau ?
Non. Il y a $4$ animaux, mais $10$ réponses. On additionne les effectifs : $4 + 3 + 2 + 1 = 10$. C'est aussi un contrôle : on retrouve le nombre d'élèves interrogés.
:::`
      },
      {
        title: '2. Calculer une fréquence',
        content: r`:::idee
L'effectif dit « combien », la fréquence dit « quelle **part** du total ».
:::

:::definition Fréquence
$$\text{fréquence} = \frac{\text{effectif de la valeur}}{\text{effectif total}}$$
On l'écrit en fraction, en nombre décimal ou en pourcentage.
:::

:::exemple
Quatre élèves sur dix préfèrent le chat :
$$\frac{4}{10} = 0{,}4 = \frac{40}{100} = 40\,\%$$
:::

:::propriete
• Une fréquence est comprise entre $0$ et $1$, donc entre $0\,\%$ et $100\,\%$.
• La somme de toutes les fréquences vaut $1$, soit $100\,\%$. Ici : $40 + 30 + 20 + 10 = 100$.
:::

:::exemple Le vote pour le zoo
• 5e A : $\dfrac{11}{25} = 0{,}44 = 44\,\%$.
• 5e B : $\dfrac{10}{20} = 0{,}5 = 50\,\%$.
La 5e A a donné plus de voix, mais la **part** est plus grande en 5e B.
:::

:::question Peut-on comparer deux groupes avec leurs effectifs ?
Seulement s'ils ont la même taille. Sinon, on compare les fréquences.
:::`
      },
      {
        title: '3. Diagramme en barres, diagramme circulaire',
        content: r`:::definition Diagramme en barres
La hauteur de chaque barre est **proportionnelle** à l'effectif.
:::

` + BARRES + r`

On lit le haut de la barre sur l'axe : l'effectif de « Chien » est $3$.

:::definition Diagramme circulaire
L'angle de chaque secteur est **proportionnel** à l'effectif. Le disque entier, $360^\circ$, représente l'effectif total.
$$\text{angle} = \text{fréquence} \times 360^\circ$$
:::

` + DISQUE + r`

:::exemple
« Chat » : fréquence $0{,}4$, donc angle $0{,}4 \times 360 = 144$ degrés.
:::

:::question Un secteur est un quart du disque. Combien de personnes représente-t-il ?
On ne peut pas le dire sans l'effectif total. On sait seulement que c'est un quart des personnes, soit $25\,\%$.
:::`
      },
      {
        title: '4. Graphique cartésien',
        content: r`:::definition
Un **graphique cartésien** montre une grandeur en fonction d'une autre, souvent le temps. Chaque donnée est un **point**, repéré par deux axes gradués.
:::

` + JOURNEE + r`

**Lire une valeur.** À $12$ h, on monte jusqu'au point, puis on va jusqu'à l'axe vertical : $14$ °C.

**Lire une évolution.** La température augmente de $8$ h à $14$ h, puis elle baisse.

:::attention
Seuls les **points** sont des mesures. Les segments aident à voir l'évolution : entre deux relevés, on ne connaît pas la température.
:::`
      },
      {
        title: '5. Choisir un graphique, et s\'en méfier',
        content: r`| On veut montrer… | On choisit… | Exemple |
|:---|:---|:---|
| les **parts d'un tout** | un diagramme circulaire | les sources d'énergie d'un pays |
| une **comparaison** | un diagramme en barres | la longueur de cinq fleuves |
| une **évolution** | un graphique cartésien | la taille d'un enfant au fil des ans |

Un graphique peut tromper.

:::exemple Les mêmes données, deux dessins
Le club A a $98$ adhérents, le club B en a $102$.
:::

` + TROMPEUR + r`

À droite, la barre de B paraît trois fois plus haute que celle de A. Pourtant, B n'a que $4$ adhérents de plus.

:::attention Trois contrôles avant de conclure
• L'axe vertical d'un diagramme en barres part de $0$.
• Les graduations d'un axe sont régulières.
• Dans un diagramme circulaire, la somme des pourcentages vaut $100\,\%$.
:::

:::question Un peu d'histoire : à quoi ont servi les diagrammes de Florence Nightingale ?
En 1858, cette infirmière anglaise a montré, par des diagrammes, que les maladies tuaient bien plus de soldats que les blessures. Ils ont aidé à améliorer l'hygiène des hôpitaux.
:::`
      },
      {
        title: '6. La moyenne, un partage équitable',
        content: r`:::idee
Quatre amis ont $8$, $3$, $4$ et $5$ billes. Ils les partagent en parts égales. Combien chacun en reçoit-il ?
:::

` + PARTAGE + r`

Ali donne $2$ billes à Bea et $1$ à Chloé. Chacun a alors $5$ billes : c'est la **moyenne**.

:::definition Moyenne
$$\text{moyenne} = \frac{\text{somme des valeurs}}{\text{nombre de valeurs}}$$
:::

:::exemple
$$\frac{8 + 3 + 4 + 5}{4} = \frac{20}{4} = 5 \text{ billes}$$
:::

:::propriete
• La moyenne a la **même unité** que les valeurs. Ce n'est pas toujours un nombre entier, ni l'une des valeurs.
• Elle est comprise entre la plus petite et la plus grande valeur.
• Somme des valeurs $=$ moyenne $\times$ nombre de valeurs.
• Ajouter (ou retirer) un même nombre à **toutes** les valeurs l'ajoute (ou le retire) à la moyenne.
:::

:::question Un cinquième ami arrive avec $0$ bille. La moyenne change-t-elle ?
Oui. La somme reste $20$, mais on partage entre $5$ : la moyenne devient $20 \div 5 = 4$. Une valeur égale à $0$ **compte**.
:::`
      },
      {
        title: '7. Travailler avec un tableur',
        content: code(r`Un **tableur** calcule et trace des graphiques. Il est formé de **cellules** : ~B2~ est dans la colonne B, à la ligne $2$.

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| 1 | Animal | Chat | Chien | Lapin | Poisson | Total |
| 2 | Effectif | 4 | 3 | 2 | 1 | |
| 3 | Fréquence | | | | | |

:::methode À essayer sur un tableur
• **Total.** En ~F2~, saisir ~=SOMME(B2:E2)~ : $10$ s'affiche. ~B2:E2~ désigne les cellules de ~B2~ à ~E2~.
• **Fréquences.** En ~B3~, saisir ~=B2/F2~ : $0{,}4$ s'affiche. En ~C3~, saisir ~=C2/F2~, etc.
• **Graphique.** Sélectionner les cellules de ~A1~ à ~E2~, puis insérer des barres, des secteurs ou une ligne.
• Remplacer le $4$ de ~B2~ par $9$ : tout se met à jour.
:::

:::attention
Une formule commence toujours par ~=~. La moyenne se calcule avec la fonction ~MOYENNE~.
:::`)
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une moyenne simple',
        example: r`En cinq jours, Naël a marché $6$ km, $4$ km, $0$ km, $9$ km et $3$ km. Quelle distance moyenne a-t-il parcourue par jour ?`,
        steps: [
          r`**Additionner les valeurs.** $6 + 4 + 0 + 9 + 3 = 22$.`,
          r`**Compter les valeurs.** Il y en a $5$ : le jour à $0$ km compte aussi.`,
          r`**Diviser la somme par ce nombre.** $\dfrac{22}{5} = 4{,}4$ km par jour.`,
          r`**Contrôler.** $4{,}4$ est bien entre $0$ et $9$, les valeurs extrêmes.`
        ]
      },
      {
        title: 'Méthode : Utiliser une moyenne connue',
        example: r`Après $4$ matchs, Lou marque en moyenne $9$ points par match. Combien doit-elle marquer au cinquième pour atteindre $10$ de moyenne ?`,
        steps: [
          r`**Retrouver la somme actuelle.** $9 \times 4 = 36$ points.`,
          r`**Calculer la somme nécessaire.** Pour $5$ matchs : $10 \times 5 = 50$ points.`,
          r`**Soustraire.** $50 - 36 = 14$ points.`,
        ]
      },
      {
        title: 'Méthode : Calculer une fréquence et l\'exprimer en pourcentage',
        example: r`Une joueuse réussit $31$ tirs sur $50$. Quelle est la fréquence de réussite ?`,
        steps: [
          r`**Diviser l'effectif par l'effectif total.** $\dfrac{31}{50}$.`,
          r`**Passer au pourcentage.** $31 \div 50 = 0{,}62 = 62\,\%$.`,
          r`**Arrondir si la division ne s'arrête pas.** Pour $5$ tirs sur $12$ : $\dfrac{5}{12} \approx 0{,}417$, soit environ $42\,\%$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un effectif avec une fréquence',
        example: r`a) $30\,\%$ des $70$ adhérents d'un club ont moins de $12$ ans. Combien sont-ils ?

b) Dans un autre club, $18$ adhérents portent des lunettes, soit $30\,\%$ du club. Combien a-t-il d'adhérents ?`,
        steps: [
          r`**Repérer ce que l'on cherche.** a) Un effectif. b) L'effectif total.`,
          r`**Effectif : multiplier le total par la fréquence.** a) $70 \times 0{,}3 = 21$ adhérents.`,
          r`**Total : remonter à $100\,\%$.** b) $30\,\%$ représentent $18$ adhérents, donc $10\,\%$ en représentent $18 \div 3 = 6$. Le total est $6 \times 10 = 60$ adhérents.`,
        ]
      },
      {
        title: 'Méthode : Lire un diagramme en barres',
        example: r`Voici les couleurs des vélos vendus par un magasin. Combien de vélos verts ? Quelle part des ventes ?

` + VELOS,
        steps: [
          r`**Lire la graduation.** L'axe part de $0$ et avance de $4$ en $4$.`,
          r`**Lire le haut de la barre.** « Vert » s'arrête au milieu, entre $12$ et $16$ : $14$ vélos.`,
          r`**Calculer l'effectif total.** $8 + 14 + 4 + 18 = 44$.`,
          r`**Conclure.** La fréquence est $\dfrac{14}{44} \approx 0{,}318$, soit environ $32\,\%$.`
        ]
      },
      {
        title: 'Méthode : Construire un diagramme circulaire',
        example: r`Un club a $30$ adhérents : $15$ jeunes, $9$ adultes et $6$ seniors. Construire le diagramme circulaire.`,
        steps: [
          r`**Trouver l'angle pour une personne.** $360 \div 30 = 12$ degrés.`,
          r`**Multiplier par chaque effectif.** Jeunes : $15 \times 12 = 180$. Adultes : $9 \times 12 = 108$. Seniors : $6 \times 12 = 72$.`,
          r`**Contrôler la somme.** $180 + 108 + 72 = 360$.`,
          r`**Tracer.** On reporte les angles au rapporteur, l'un après l'autre, puis on nomme les secteurs.`,
          r`**Savoir revenir en arrière.** Un secteur de $108^\circ$ représente $108 \div 12 = 9$ personnes. Et si $6$ personnes occupent $72^\circ$, l'angle d'une personne est $72 \div 6 = 12$ degrés.`
        ]
      },
      {
        title: 'Méthode : Lire un graphique cartésien',
        example: r`Quelle hauteur de neige y a-t-il mardi ? De combien baisse-t-elle entre mercredi et vendredi ?

` + NEIGE,
        steps: [
          r`**Regarder les axes.** Les jours sont en bas. La hauteur se lit à gauche, de $10$ en $10$ cm.`,
          r`**Monter jusqu'au point, puis aller à gauche.** Mardi est au milieu, entre $30$ et $40$ : $35$ cm.`,
          r`**Pour un écart, soustraire.** Mercredi : $50$ cm. Vendredi : $30$ cm. La baisse est de $50 - 30 = 20$ cm.`
        ]
      },
      {
        title: 'Méthode : Construire un graphique cartésien',
        example: r`Une plante mesure $2$ cm à la semaine $0$, puis $5$ cm, $9$ cm et $12$ cm les semaines suivantes. Représenter ces données.`,
        steps: [
          r`**Tracer et graduer les axes.** Le temps en bas, la hauteur à gauche, avec des graduations régulières.`,
          r`**Placer un point par donnée.** Pour la semaine $2$, il est au-dessus de $2$, à la hauteur $9$.`,
          r`**Relier et nommer.** On relie par des segments. On écrit le titre, les grandeurs et les unités.`
        ]
      },
      {
        title: 'Méthode : Choisir une représentation et justifier',
        example: r`Une association veut montrer comment son nombre d'adhérents a changé de 2020 à 2025. Quel graphique choisir ?`,
        steps: [
          r`**Chercher ce que l'on veut montrer.** Des parts d'un tout, une comparaison ou une évolution ?`,
          r`**Répondre en justifiant.** Une grandeur suivie au fil du temps, c'est une évolution : on choisit un graphique cartésien.`
        ]
      },
      {
        title: 'Méthode : Vérifier qu\'un graphique n\'est pas trompeur',
        example: r`Un diagramme en barres montre $195$ clients au magasin A et $205$ au magasin B. Son axe commence à $190$, et la barre de B paraît $3$ fois plus haute. Y a-t-il $3$ fois plus de clients en B ?`,
        steps: [
          r`**Regarder où commence l'axe vertical.** À $190$, et non à $0$ : les hauteurs trompent.`,
          r`**Comparer les valeurs.** $205 - 195 = 10$ : B n'a que $10$ clients de plus. Il en aurait $3 \times 195 = 585$ s'il en avait $3$ fois plus.`,
        ]
      },
      {
        title: 'Méthode : Écrire une formule dans un tableur',
        example: code(r`Trois durées sont dans les cellules ~B2~, ~C2~ et ~D2~. Quelle formule affiche leur moyenne ?`),
        steps: [
          code(r`**Commencer par le signe égal.** Puis repérer la plage de cellules : ici, ~B2:D2~.`),
          code(r`**Choisir la fonction.** ~=MOYENNE(B2:D2)~, ou ~=SOMME(B2:D2)/3~.`),
          code(r`**Contrôler les priorités.** ~=B2+C2+D2/3~ est fausse : seule ~D2~ y est divisée par $3$.`)
        ]
      },
      {
        title: 'Méthode : Moyenne avec des effectifs (pour aller plus loin, programme de 4e)',
        example: r`À un jeu, $3$ élèves ont $10$ points, $5$ élèves ont $12$ points et $2$ élèves ont $15$ points. Quelle est la moyenne ?`,
        steps: [
          r`**Calculer l'effectif total.** $3 + 5 + 2 = 10$ élèves.`,
          r`**Calculer la somme des points.** On multiplie chaque valeur par son effectif : $10 \times 3 + 12 \times 5 + 15 \times 2 = 120$.`,
          r`**Diviser par l'effectif total.** $120 \div 10 = 12$. On ne divise pas par $3$, le nombre de valeurs différentes.`,
          r`**Réunir deux groupes.** On fait de même : la somme d'un groupe est sa moyenne multipliée par son effectif.`
        ]
      }
    ],
    traps: [
      r`Confondre effectif et fréquence. $11$ voix, c'est un effectif ; $44\,\%$ des voix, c'est une fréquence.`,
      r`Faire la moyenne des fréquences de deux groupes réunis. On additionne les effectifs, puis on divise par le total.`,
      r`Oublier une valeur égale à $0$ dans une moyenne : elle compte dans le nombre de valeurs.`,
    ],
    recap: [
      r`**Fréquence** : effectif divisé par effectif total. Elle est entre $0$ et $1$, et la somme des fréquences vaut $1$.`,
      r`Deux groupes de tailles différentes se comparent avec les fréquences.`,
      r`**Diagramme circulaire** : angle $=$ fréquence $\times\ 360^\circ$.`,
      r`Parts d'un tout : diagramme circulaire. Comparaison : barres. Évolution : graphique cartésien.`,
      r`**Moyenne** : somme des valeurs divisée par leur nombre. C'est un partage équitable.`,
      r`Somme des valeurs $=$ moyenne $\times$ nombre de valeurs.`
    ],
    flashcards: avant.flashcards
  };
})();

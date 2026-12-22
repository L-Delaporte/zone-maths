/**
 * Banque d'exercices de devoirs — prépa santé, niveau terminale (questions ouvertes, corrigés rédigés).
 * Cinq exercices par chapitre ; un devoir de trois ou quatre exercices dure environ 1 h.
 * Contextes et données fictifs, sans valeur médicale. Schéma : voir scripts/tests/test_ds_banks.js
 */
window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};
Object.assign(window.MATHS_DS_BANK, {
  "sante-01": [
    {
      id: "sante-01-ds-01",
      title: "Lire un bilan sanguin",
      difficulty: 1,
      points: 4,
      statement: `Un patient reçoit les résultats de sa prise de sang. Il veut les comparer à ceux d'un autre laboratoire, qui utilise d'autres unités.

| Dosage | Résultat |
|:---|:---:|
| Glucose | $0{,}92$ g/L |
| Calcium | $98$ mg/L |
| Globules blancs | $6\\,800$ par mm³ |
| Fer | $1{,}1$ mg/L |

1. L'autre laboratoire donne le glucose en mg/dL. Convertir le résultat.
2. Convertir la concentration en calcium en g/L, puis l'écrire en notation scientifique.
3. On rappelle que $1$ L $= 10^{6}$ mm³. Combien y a-t-il de globules blancs dans un litre de sang ? Écrire le résultat en notation scientifique.
4. Convertir la concentration en fer en µg/dL.
5. Le patient lit « glucose : $92$ » sur un ancien compte rendu et « glucose : $0{,}92$ » sur le nouveau. Il en conclut que son taux de sucre a été divisé par $100$. Que lui répondre ?`,
      solution: `**1.** $1$ g $= 1\\,000$ mg et $1$ L $= 10$ dL. Donc $0{,}92$ g/L correspond à $920$ mg pour $10$ dL, soit $92$ mg/dL.

**2.** Le gramme est une unité plus grande que le milligramme : on divise par $1\\,000$. La concentration en calcium est $0{,}098$ g/L, soit $9{,}8 \\times 10^{-2}$ g/L.

**3.** $6\\,800 \\times 10^{6} = 6{,}8 \\times 10^{3} \\times 10^{6} = 6{,}8 \\times 10^{9}$. Un litre de sang contient $6{,}8 \\times 10^{9}$ globules blancs.

**4.** $1{,}1$ mg $= 1\\,100$ µg, pour un litre, c'est-à-dire pour $10$ dL. Or $1\\,100 \\div 10 = 110$ : la concentration en fer est $110$ µg/dL.

**5.** Les deux nombres décrivent la même concentration, dans deux unités différentes : $92$ mg/dL $= 0{,}92$ g/L (question 1). Son taux de sucre n'a pas changé. Un résultat de laboratoire ne se lit jamais sans son unité.

**Erreur fréquente.** Convertir seulement les grammes et oublier les litres : on trouverait $920$ mg/dL, soit dix fois trop.`
    },
    {
      id: "sante-01-ds-02",
      title: "Régler une pompe de nutrition",
      difficulty: 2,
      points: 5,
      statement: `Un patient est nourri par une sonde reliée à une pompe. Il doit recevoir $1{,}5$ L de solution nutritive en $20$ h. L'étiquette de la solution indique, pour $100$ mL : $4$ g de protéines et $80$ mg de sodium.

1. Calculer le débit de la pompe en mL/h, puis en mL/min.
2. Calculer la masse de protéines reçue, en grammes.
3. Calculer la masse de sodium reçue, en milligrammes, puis en grammes.
4. Une infirmière vérifie le réglage au bout de $8$ h. Quel volume, en litres, doit déjà être passé ?
5. Par erreur, un stagiaire règle la pompe sur $75$ mL/**min**.
   a) En combien de temps le patient recevrait-il toute la solution ?
   b) Donner ce débit en L/h. Expliquer comment un ordre de grandeur permet de repérer l'erreur, sans refaire le calcul du débit.`,
      solution: `**1.** $1{,}5$ L $= 1\\,500$ mL, et $1\\,500 \\div 20 = 75$. Le débit est $75$ mL/h.
Une heure compte $60$ minutes : $75 \\div 60 = 1{,}25$. Le débit est aussi $1{,}25$ mL/min.

**2.** $1\\,500$ mL, c'est $15$ fois $100$ mL. Le patient reçoit $15 \\times 4 = 60$ g de protéines.

**3.** $15 \\times 80 = 1\\,200$ : le patient reçoit $1\\,200$ mg de sodium, soit $1{,}2$ g.

**4.** $8 \\times 75 = 600$ : il doit être passé $600$ mL, soit $0{,}6$ L.

**5. a)** $1\\,500 \\div 75 = 20$. Toute la solution passerait en $20$ minutes, au lieu de $20$ heures.

**b)** $75 \\times 60 = 4\\,500$ : ce débit vaut $4\\,500$ mL/h, soit $4{,}5$ L/h.
Un être humain n'absorbe pas $4{,}5$ L de nourriture liquide en une heure. Le résultat est impossible dans la vie réelle : il y a donc une erreur d'unité.

**Erreur fréquente.** Lire seulement le nombre $75$, qui est le bon, et ne pas regarder l'unité.`
    },
    {
      id: "sante-01-ds-03",
      title: "Compter les bactéries d'une eau",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un laboratoire cherche combien de bactéries contient une eau de rivière polluée. Il dilue l'échantillon plusieurs fois de suite. À chaque étape, on prélève $1$ mL et on ajoute $9$ mL d'eau stérile. On étale ensuite $0{,}1$ mL d'un des tubes sur une boîte de culture. Chaque bactérie vivante donne une tache visible, appelée colonie.

1. Expliquer pourquoi, à chaque étape, la concentration en bactéries est divisée par $10$. Par quelle puissance de $10$ la concentration de départ est-elle multipliée après $5$ étapes ?
2. Avec $0{,}1$ mL du cinquième tube, on compte $42$ colonies.
   a) Calculer la concentration du cinquième tube, en bactéries par mL.
   b) En déduire la concentration de l'eau de départ, en bactéries par mL, puis par litre. Donner les résultats en notation scientifique.
3. Une bactérie a une masse d'environ $1$ pg. Quelle est la masse de bactéries contenue dans un litre de cette eau ? Donner le résultat en mg.
4. Combien de colonies attendrait-on avec $0{,}1$ mL du troisième tube ? Pourquoi ne choisit-on pas ce tube pour compter ?
5. Avec $0{,}1$ mL du septième tube, le laboratoire ne trouve aucune colonie. Un élève conclut : « Cette eau ne contient pas de bactéries. » Calculer le nombre de colonies attendu en moyenne avec ce tube, puis expliquer l'erreur de l'élève.`,
      solution: `**1.** Le millilitre prélevé se retrouve dans $1 + 9 = 10$ mL de mélange. Le nombre de bactéries prélevées ne change pas, mais le volume est multiplié par $10$ : la concentration est divisée par $10$.
Après $5$ étapes, elle est multipliée par $(10^{-1})^{5} = 10^{-5}$.

**2. a)** $42$ bactéries se trouvent dans $0{,}1$ mL. Dans $1$ mL, il y en a $42 \\div 0{,}1 = 420$. La concentration du cinquième tube est $420$ bactéries par mL.

**b)** La concentration de départ est $10^{5}$ fois plus grande :
$$420 \\times 10^{5} = 4{,}2 \\times 10^{2} \\times 10^{5} = 4{,}2 \\times 10^{7}.$$
L'eau contient $4{,}2 \\times 10^{7}$ bactéries par mL. Comme $1$ L $= 10^{3}$ mL, cela fait $4{,}2 \\times 10^{7} \\times 10^{3} = 4{,}2 \\times 10^{10}$ bactéries par litre.

**3.** $1$ pg $= 10^{-12}$ g. La masse est, en grammes, $4{,}2 \\times 10^{10} \\times 10^{-12} = 4{,}2 \\times 10^{-2}$.
Cela fait $0{,}042$ g, soit $42$ mg par litre.

**4.** Le troisième tube est $100$ fois plus concentré que le cinquième. On attend $42 \\times 100 = 4\\,200$ colonies. Elles se toucheraient toutes : on ne pourrait pas les compter.

**5.** Le septième tube est $100$ fois moins concentré que le cinquième : on attend en moyenne $42 \\div 100 = 0{,}42$ colonie. Il est donc normal de n'en voir aucune.
Ce résultat ne prouve pas que l'eau est saine : la dilution est trop forte pour détecter les bactéries. Le cinquième tube montre au contraire qu'il y en a des dizaines de millions par millilitre.

**Erreur fréquente.** Oublier que l'on a étalé $0{,}1$ mL et non $1$ mL : on trouve alors dix fois trop peu.`
    },
    {
      id: "sante-01-ds-04",
      title: "Globules rouges et hématocrite",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Le sang d'un adulte en bonne santé contient environ $5 \\times 10^{6}$ globules rouges par mm³. On prend un volume total de sang de $5$ L et une durée de vie de $120$ jours pour chaque globule rouge. On rappelle que $1$ L $= 10^{6}$ mm³.

1. Calculer le nombre total de globules rouges de cet adulte, en notation scientifique.
2. Le corps remplace les globules rouges au fur et à mesure.
   a) Convertir $120$ jours en secondes. Donner le résultat en notation scientifique.
   b) Combien de globules rouges le corps fabrique-t-il chaque seconde ? Donner le résultat en notation scientifique, avec deux chiffres.
3. Un globule rouge a un volume d'environ $90$ µm³.
   a) Combien y a-t-il de µm³ dans $1$ mm³ ?
   b) Calculer le volume occupé par les globules rouges dans $1$ mm³ de sang, en µm³.
   c) L'**hématocrite** est la proportion du volume sanguin occupée par les globules rouges. Le calculer, en pourcentage.
4. Un autre patient a $3{,}5 \\times 10^{6}$ globules rouges par mm³, d'un volume de $80$ µm³ chacun.
   a) Calculer son hématocrite.
   b) Pour un homme adulte, on observe habituellement un hématocrite compris entre $40$ % et $50$ % environ. Que signifie le résultat de ce patient pour le transport du dioxygène ? Ce calcul suffit-il pour en connaître la cause ?`,
      solution: `**1.** Dans $5$ L, il y a $5 \\times 10^{6}$ mm³. Le nombre de globules rouges est
$$5 \\times 10^{6} \\times 5 \\times 10^{6} = 25 \\times 10^{12} = 2{,}5 \\times 10^{13}.$$

**2. a)** $120 \\times 24 \\times 3\\,600 = 10\\,368\\,000$. Donc $120$ jours font environ $1{,}04 \\times 10^{7}$ secondes.

**b)** En $120$ jours, tous les globules rouges sont remplacés. Par seconde, le corps en fabrique
$$\\frac{2{,}5 \\times 10^{13}}{10\\,368\\,000} \\approx 2{,}4 \\times 10^{6},$$
soit environ $2{,}4$ millions.

**3. a)** $1$ mm $= 10^{3}$ µm. Pour un volume, on élève au cube : $1$ mm³ $= (10^{3})^{3}$ µm³ $= 10^{9}$ µm³.

**b)** $5 \\times 10^{6} \\times 90 = 450 \\times 10^{6} = 4{,}5 \\times 10^{8}$. Les globules rouges occupent $4{,}5 \\times 10^{8}$ µm³.

**c)** $\\dfrac{4{,}5 \\times 10^{8}}{10^{9}} = 0{,}45$. L'hématocrite est $45$ %.

**4. a)** Volume occupé dans $1$ mm³ : $3{,}5 \\times 10^{6} \\times 80 = 280 \\times 10^{6} = 2{,}8 \\times 10^{8}$ µm³. L'hématocrite est $\\dfrac{2{,}8 \\times 10^{8}}{10^{9}} = 0{,}28$, soit $28$ %.

**b)** Ce résultat est nettement au-dessous des valeurs habituelles. Le patient a moins de globules rouges, et ils sont plus petits : son sang transporte sans doute moins de dioxygène. Cela évoque une anémie, que l'on confirme en dosant l'hémoglobine.
Le calcul ne donne pas la cause. Un saignement, un manque de fer ou une maladie peuvent conduire à la même valeur : il faut d'autres examens.

**Erreur fréquente.** Écrire $1$ mm³ $= 10^{3}$ µm³. On trouverait un hématocrite de $450\\,000$, ce qui est impossible pour une proportion.`
    },
    {
      id: "sante-01-ds-05",
      title: "Des nanoparticules pour transporter un médicament",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Une équipe de recherche enferme un médicament M dans des nanoparticules sphériques de rayon $50$ nm. Leur masse volumique est $1$ g/cm³, et le médicament représente $10$ % de leur masse.

On rappelle, pour une sphère de rayon $R$ : volume $\\dfrac{4}{3}\\pi R^{3}$ et aire $4\\pi R^{2}$. Les résultats seront donnés en notation scientifique, avec trois chiffres.

1. Le rayon d'une nanoparticule est $5 \\times 10^{-6}$ cm. Le vérifier, puis calculer le volume d'une nanoparticule en cm³.
2. En déduire la masse d'une nanoparticule, puis la masse de médicament qu'elle contient, en grammes.
3. On injecte $50$ mg de médicament M sous cette forme.
   a) Combien de nanoparticules injecte-t-on ?
   b) Un corps humain compte environ $3{,}7 \\times 10^{13}$ cellules. Combien y a-t-il de nanoparticules par cellule, en moyenne ? Arrondir à l'unité.
4. Calculer l'aire totale de toutes les nanoparticules injectées, en m². Arrondir à l'unité.
5. On fabrique maintenant des particules de rayon $100$ nm, avec la même dose totale de médicament.
   a) Par combien le volume d'une particule est-il multiplié ? Et le nombre de particules ?
   b) Démontrer que l'aire totale est divisée par $2$.
6. Un journaliste écrit : « Avec ce traitement, chaque cellule du corps reçoit $26$ nanoparticules. » Cette phrase est-elle justifiée ? Quel est l'intérêt de fabriquer des particules plus petites, à dose égale ?`,
      solution: `**1.** $1$ nm $= 10^{-9}$ m $= 10^{-7}$ cm. Donc $50$ nm $= 50 \\times 10^{-7}$ cm $= 5 \\times 10^{-6}$ cm.
Le volume, en cm³, est
$$\\frac{4}{3}\\pi \\times (5 \\times 10^{-6})^{3} \\approx 5{,}24 \\times 10^{-16}.$$

**2.** Un centimètre cube a une masse de $1$ g : la masse d'une nanoparticule est environ $5{,}24 \\times 10^{-16}$ g.
Le médicament en représente $10$ % : environ $5{,}24 \\times 10^{-17}$ g.

**3. a)** $50$ mg $= 5 \\times 10^{-2}$ g. Avec la masse arrondie de la question 2, le nombre de nanoparticules est
$$\\frac{5 \\times 10^{-2}}{5{,}24 \\times 10^{-17}} \\approx 9{,}54 \\times 10^{14}.$$

**b)** $\\dfrac{9{,}54 \\times 10^{14}}{3{,}7 \\times 10^{13}} \\approx 26$. Il y a environ $26$ nanoparticules par cellule, en moyenne.

**4.** $50$ nm $= 5 \\times 10^{-8}$ m. L'aire d'une nanoparticule, en m², est
$$4\\pi \\times (5 \\times 10^{-8})^{2} \\approx 3{,}14 \\times 10^{-14}.$$
L'aire totale est $9{,}54 \\times 10^{14} \\times 3{,}14 \\times 10^{-14} \\approx 30$ m².

**5. a)** Quand le rayon est multiplié par $2$, le volume est multiplié par $2^{3} = 8$. Chaque particule contient $8$ fois plus de médicament. Pour la même dose, il faut $8$ fois moins de particules.

**b)** L'aire d'une particule est multipliée par $2^{2} = 4$, et le nombre de particules est divisé par $8$. L'aire totale est donc multipliée par $\\dfrac{4}{8} = \\dfrac{1}{2}$ : elle est divisée par $2$.

**6.** La phrase n'est pas justifiée. Le nombre $26$ est une **moyenne**, obtenue en divisant le nombre total de particules par le nombre total de cellules. En réalité, certains organes en captent beaucoup, et d'autres presque pas.
À dose égale, des particules plus petites ont une aire totale plus grande (question 5). Le médicament est donc en contact avec l'organisme sur une plus grande surface : il peut être libéré plus vite.

**Erreur fréquente.** Penser que doubler le rayon double le volume : il est multiplié par $8$.`
    }
  ],
  "sante-02": [
    {
      id: "sante-02-ds-01",
      title: "Préparer une dose d'antibiotique",
      difficulty: 1,
      points: 4,
      statement: `On prescrit à un enfant de $18$ kg un antibiotique A : $25$ mg/kg par prise, trois prises par jour. L'antibiotique est vendu en flacons de $1$ g de poudre. On dissout la poudre pour obtenir exactement $10$ mL de solution.

1. Calculer la dose à donner à chaque prise, en mg.
2. Calculer la concentration de la solution préparée, en mg/mL.
3. Quel volume de solution faut-il prélever pour une prise ?
4. La dose maximale de cet antibiotique est $100$ mg/kg par jour. La prescription la respecte-t-elle ?
5. Un soignant lit trop vite et comprend « $25$ mg/kg par **jour**, en trois prises ». Quelle dose donnerait-il à chaque prise ? Quelle serait la conséquence pour l'enfant ?`,
      solution: `**1.** $25 \\times 18 = 450$. Chaque prise contient $450$ mg.

**2.** $1$ g $= 1\\,000$ mg, dans $10$ mL : la concentration est $\\dfrac{1\\,000}{10} = 100$ mg/mL.

**3.** $V = \\dfrac{\\text{dose}}{\\text{concentration}}$, et $\\dfrac{450}{100} = 4{,}5$. On prélève $4{,}5$ mL.
Contrôle : $4{,}5$ mL, c'est un peu moins de la moitié du flacon, et $450$ mg est un peu moins de la moitié de $1$ g.

**4.** L'enfant reçoit $3 \\times 450 = 1\\,350$ mg par jour. Le maximum est $100 \\times 18 = 1\\,800$ mg par jour. Comme $1\\,350 < 1\\,800$, la prescription respecte la dose maximale.
Autre façon : $3 \\times 25 = 75$ mg/kg par jour, ce qui est inférieur à $100$.

**5.** Il calculerait $450$ mg pour la journée, soit $450 \\div 3 = 150$ mg par prise. L'enfant recevrait trois fois moins d'antibiotique que prévu : l'infection risquerait d'être mal traitée.

**Erreur fréquente.** Confondre « par prise » et « par jour ». On relit toujours la prescription avant de calculer.`
    },
    {
      id: "sante-02-ds-02",
      title: "Surveiller une perfusion",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On perfuse $500$ mL de sérum en $4$ h. La perfusion passe par gravité, avec un perfuseur standard : $1$ mL correspond à $20$ gouttes.

1. Calculer le débit en mL/h, puis le nombre de gouttes par minute. Arrondir à l'unité.
2. On règle la perfusion sur $42$ gouttes par minute. Combien de temps durera-t-elle réellement ? Arrondir à la minute.
3. Au bout de $1$ h $30$, il reste $320$ mL dans la poche.
   a) Quel volume devrait rester à ce moment-là, si le débit prévu avait été respecté ?
   b) La perfusion est-elle en avance ou en retard ?
   c) Quel nombre de gouttes par minute faut-il régler pour finir à l'heure prévue ?
4. Dans un autre service, on utilise un perfuseur pédiatrique : $1$ mL correspond à $60$ gouttes. Un soignant garde le réglage de $42$ gouttes par minute.
   a) Quel est alors le débit en mL/h ?
   b) Que se passerait-il pour un patient qui doit recevoir ses $500$ mL en $4$ h ?`,
      solution: `**1.** $500 \\div 4 = 125$ : le débit est $125$ mL/h.
$500$ mL correspondent à $500 \\times 20 = 10\\,000$ gouttes, à répartir sur $4 \\times 60 = 240$ minutes :
$\\dfrac{10\\,000}{240} \\approx 42$ gouttes par minute.

**2.** $\\dfrac{10\\,000}{42} \\approx 238$ : la perfusion dure environ $238$ minutes, soit $3$ h $58$. L'arrondi ne change presque rien.

**3. a)** En $1{,}5$ h, il devrait passer $125 \\times 1{,}5 = 187{,}5$ mL. Il devrait donc rester $500 - 187{,}5 = 312{,}5$ mL.

**b)** Il reste $320$ mL, donc plus que prévu : la perfusion a un léger retard, de $7{,}5$ mL.

**c)** De $1$ h $30$ à $4$ h, il reste $2$ h $30$, soit $150$ minutes, pour passer $320$ mL :
$\\dfrac{320 \\times 20}{150} \\approx 43$ gouttes par minute.

**4. a)** En une minute, il passe $42 \\div 60 = 0{,}7$ mL. En une heure, $0{,}7 \\times 60 = 42$ mL. Le débit est $42$ mL/h.

**b)** Il recevrait le liquide trois fois trop lentement. Il faudrait $\\dfrac{500}{42} \\approx 11{,}9$ h pour tout passer. Au bout de $4$ h, il n'aurait reçu que $4 \\times 42 = 168$ mL sur $500$.

**À retenir.** Un nombre de gouttes par minute n'a de sens qu'avec le type de perfuseur.`
    },
    {
      id: "sante-02-ds-03",
      title: "Doser le glucose dans des urines",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un laboratoire veut mesurer la concentration en glucose d'un échantillon d'urine. Il prépare d'abord des solutions de référence, à partir d'une solution mère à $5$ g/L. Il dispose de fioles de $50$ mL et de pipettes de $1$, $2$, $5$ et $10$ mL.

1. Calculer le volume de solution mère à prélever pour préparer $50$ mL de solution à $1$ g/L (solution S₁), à $0{,}5$ g/L (S₂) et à $0{,}1$ g/L (S₃).
2. On veut aussi une solution S₄ à $0{,}02$ g/L.
   a) Quel volume de solution mère faudrait-il ? Est-ce possible avec ces pipettes ?
   b) Montrer qu'on peut préparer S₄ à partir de S₁. Donner le facteur de dilution entre la solution mère et S₄.
3. L'appareil mesure une **absorbance**, proportionnelle à la concentration. Pour S₁, il affiche $0{,}60$. Quelle absorbance attend-on pour S₂ ?
4. L'urine du patient est trop concentrée : on la dilue $10$ fois. L'appareil affiche alors $0{,}30$.
   a) Calculer la concentration en glucose de l'urine diluée, puis celle de l'urine du patient.
   b) La masse molaire du glucose est $180$ g/mol. Donner la concentration de l'urine du patient en mmol/L, arrondie au dixième.
5. Le technicien écrit sur le compte rendu : « Glucose : $0{,}5$ g/L ». Quelle étape a-t-il oubliée ? Une urine normale ne contient presque pas de glucose : pourquoi cette erreur est-elle dangereuse pour le suivi du patient ?`,
      solution: `**1.** On utilise $C_1V_1 = C_2V_2$, donc $V_1 = \\dfrac{C_2 \\times V_2}{C_1}$, avec $C_1 = 5$ g/L et $V_2 = 50$ mL.
• S₁ : $\\dfrac{1 \\times 50}{5} = 10$ mL.
• S₂ : $\\dfrac{0{,}5 \\times 50}{5} = 5$ mL.
• S₃ : $\\dfrac{0{,}1 \\times 50}{5} = 1$ mL.

**2. a)** $\\dfrac{0{,}02 \\times 50}{5} = 0{,}2$ mL. Ce volume est trop petit pour les pipettes disponibles.

**b)** À partir de S₁, à $1$ g/L : $\\dfrac{0{,}02 \\times 50}{1} = 1$ mL. On prélève $1$ mL de S₁ et on complète à $50$ mL.
Le facteur de dilution est $\\dfrac{5}{0{,}02} = 250$. On le retrouve en multipliant les deux facteurs : $5 \\times 50 = 250$.

**3.** S₂ est deux fois moins concentrée que S₁. L'absorbance attendue est $0{,}60 \\div 2 = 0{,}30$.

**4. a)** L'absorbance $0{,}30$ est celle de S₂ : l'urine diluée est à $0{,}5$ g/L. L'urine du patient est $10$ fois plus concentrée : $10 \\times 0{,}5 = 5$ g/L.

**b)** $\\dfrac{5}{180} \\approx 0{,}0278$ mol/L, soit environ $27{,}8$ mmol/L.

**5.** Il a oublié de multiplier par le facteur de dilution. $0{,}5$ g/L est la concentration de l'urine **diluée**.
Le résultat reste anormal, mais il est dix fois trop faible. Le médecin sous-estimerait la perte de glucose du patient. Il pourrait aussi croire à une amélioration, si une mesure précédente donnait $5$ g/L.

**Erreur fréquente.** Diviser par $10$ au lieu de multiplier. L'échantillon de départ est toujours plus concentré que l'échantillon dilué.`
    },
    {
      id: "sante-02-ds-04",
      title: "Une seringue électrique en µg/kg/min",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un patient de $60$ kg reçoit un médicament N par seringue électrique, à la dose de $0{,}05$ µg/kg/min. La seringue contient $5$ mg de médicament dans $50$ mL.

1. Quelle masse de médicament le patient reçoit-il en une minute, en µg ? En une heure, en mg ?
2. Calculer la concentration de la seringue en mg/mL, puis le débit à régler en mL/h.
3. Au bout de combien d'heures la seringue sera-t-elle vide ? Arrondir au dixième.
4. On note $q$ la dose en µg/kg/min, $m$ la masse du patient en kg et $c$ la concentration de la seringue en mg/mL. Démontrer que le débit, en mL/h, est
$$D = \\frac{0{,}06 \\times q \\times m}{c}.$$
5. Utiliser cette formule dans deux situations.
   a) Le médecin augmente la dose à $0{,}08$ µg/kg/min. Quel est le nouveau débit ?
   b) En arrivant le matin, une infirmière lit un débit de $4{,}5$ mL/h. Quelle dose, en µg/kg/min, le patient reçoit-il ?
6. Une seringue a été préparée par erreur avec $10$ mg de médicament au lieu de $5$ mg, dans le même volume. L'écran de la pompe affiche le débit prévu. Que reçoit réellement le patient ? L'écran permet-il de voir l'erreur ?`,
      solution: `**1.** En une minute : $0{,}05 \\times 60 = 3$ µg.
En une heure : $3 \\times 60 = 180$ µg, soit $0{,}18$ mg.

**2.** Concentration : $\\dfrac{5}{50} = 0{,}1$ mg/mL.
Débit : $\\dfrac{0{,}18}{0{,}1} = 1{,}8$ mL/h.

**3.** $\\dfrac{50}{1{,}8} \\approx 27{,}8$. La seringue dure environ $27{,}8$ heures.

**4.** • En une minute, le patient reçoit $q \\times m$ µg.
• En une heure, il reçoit $60 \\times q \\times m$ µg.
• En milligrammes, c'est $\\dfrac{60 \\times q \\times m}{1\\,000} = 0{,}06 \\times q \\times m$.
• Le volume correspondant s'obtient en divisant par la concentration $c$ :
$$D = \\frac{0{,}06 \\times q \\times m}{c}.$$
Contrôle avec la question 2 : $\\dfrac{0{,}06 \\times 0{,}05 \\times 60}{0{,}1} = 1{,}8$.

**5. a)** $\\dfrac{0{,}06 \\times 0{,}08 \\times 60}{0{,}1} = 2{,}88$. Le nouveau débit est $2{,}88$ mL/h.

**b)** On cherche $q$ tel que $\\dfrac{0{,}06 \\times q \\times 60}{0{,}1} = 4{,}5$, c'est-à-dire $36q = 4{,}5$. Donc $q = \\dfrac{4{,}5}{36} = 0{,}125$.
Le patient reçoit $0{,}125$ µg/kg/min.

**6.** La concentration est doublée : elle vaut $0{,}2$ mg/mL. Avec le même débit, le patient reçoit **deux fois trop** de médicament.
L'écran affiche un volume par heure. Il ne connaît pas la concentration réelle de la seringue : il ne montre pas l'erreur. C'est pourquoi l'étiquette de la seringue et une double vérification sont indispensables.

**Erreur fréquente.** Oublier de passer des µg aux mg : le débit trouvé est alors $1\\,000$ fois trop grand.`
    },
    {
      id: "sante-02-ds-05",
      title: "Mélanger deux solutions de glucose",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un service a besoin de $500$ mL d'une solution de glucose à $7{,}5$ %. Il ne dispose que de solutions à $5$ % et à $30$ %. On rappelle qu'une solution à $x$ % contient $x$ g de soluté pour $100$ mL.

1. On prélève $v$ mL de solution à $30$ %, et on complète à $500$ mL avec la solution à $5$ %.
   a) Exprimer, en fonction de $v$, la masse totale de glucose dans le mélange, en grammes.
   b) Quelle masse de glucose doit contenir le mélange ?
   c) En déduire les deux volumes à mélanger.
2. Un gramme de glucose apporte $4$ kcal. Quelle énergie la poche apporte-t-elle ?
3. On ajoute à la poche $10$ mL d'une solution de chlorure de potassium à $10$ %.
   a) Quelle masse de chlorure de potassium ajoute-t-on ?
   b) La masse molaire du chlorure de potassium est $74{,}5$ g/mol. Quelle quantité ajoute-t-on, en mmol ? Arrondir au dixième.
   c) Le débit de potassium ne doit pas dépasser $10$ mmol/h. Quelle est la durée minimale de la perfusion ? Arrondir au centième d'heure par excès, puis convertir en minutes, par excès.
4. L'ajout de potassium augmente le volume de la poche.
   a) Calculer la concentration réelle en glucose, en %, arrondie au centième.
   b) De quel pourcentage a-t-elle baissé par rapport à $7{,}5$ % ? Arrondir à l'unité. Cette baisse est-elle importante en pratique ?
5. Un élève propose une autre méthode pour la question 1 : « $7{,}5$ est la moyenne de $5$ et de $10$, donc il faut dix pour cent de solution à $30$ %. » Son résultat est-il juste ? Son raisonnement est-il valable ? Quelle part de solution à $30$ % faudrait-il pour obtenir une solution à $20$ % ?`,
      solution: `**1. a)** Les $v$ mL à $30$ % contiennent $\\dfrac{30v}{100} = 0{,}3v$ g de glucose. Les $500 - v$ mL à $5$ % en contiennent $0{,}05(500 - v)$. La masse totale est
$$0{,}3v + 0{,}05(500 - v) = 0{,}25v + 25.$$

**b)** $500$ mL à $7{,}5$ % contiennent $5 \\times 7{,}5 = 37{,}5$ g.

**c)** $0{,}25v + 25 = 37{,}5$ donne $0{,}25v = 12{,}5$, donc $v = 50$.
On mélange $50$ mL de solution à $30$ % et $450$ mL de solution à $5$ %.
Contrôle : $0{,}3 \\times 50 + 0{,}05 \\times 450 = 15 + 22{,}5 = 37{,}5$.

**2.** $37{,}5 \\times 4 = 150$. La poche apporte $150$ kcal.

**3. a)** Une solution à $10$ % contient $10$ g pour $100$ mL, donc $1$ g dans $10$ mL.

**b)** $\\dfrac{1}{74{,}5} \\approx 0{,}0134$ mol, soit environ $13{,}4$ mmol.

**c)** $\\dfrac{13{,}4}{10} = 1{,}34$, et la valeur exacte est un peu plus grande : on prend $1{,}35$ h par excès. Comme $1{,}35 \\times 60 = 81$, la perfusion doit durer au moins $81$ minutes.

**4. a)** Il y a toujours $37{,}5$ g de glucose, mais dans $510$ mL. Pour $100$ mL : $\\dfrac{37{,}5}{510} \\times 100 \\approx 7{,}35$. La solution est à $7{,}35$ %.

**b)** $\\dfrac{7{,}5 - 7{,}35}{7{,}5} = 0{,}02$ : la concentration a baissé d'environ $2$ %. L'apport total de glucose, lui, n'a pas changé : le patient reçoit bien $37{,}5$ g s'il reçoit toute la poche. Cette baisse est donc sans importance pratique ici.

**5.** Son résultat est juste : $50$ mL sur $500$ mL, c'est bien $10$ %. Mais son raisonnement n'est pas valable : il ne tient pas compte de la concentration $30$ %.
Le bon raisonnement compare des écarts. En passant de $5$ à $30$, on gagne $25$ points. On veut gagner $7{,}5 - 5 = 2{,}5$ points, soit la fraction $\\dfrac{2{,}5}{25} = 0{,}1$ du chemin.
Pour une solution à $20$ %, on veut gagner $15$ points : il faut $\\dfrac{15}{25} = 0{,}6$, soit $60$ % de solution à $30$ %.

**À retenir.** Un résultat juste ne prouve pas que la méthode est bonne. On la teste sur un autre cas.`
    }
  ],
  "sante-03": [
    {
      id: "sante-03-ds-01",
      title: "Vaccination des seniors dans une ville",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Une ville compte $12\\,500$ habitants. Parmi eux, $28$ % ont $65$ ans ou plus. En 2024, $62$ % de ces seniors ont été vaccinés contre la grippe.

1. Combien d'habitants ont $65$ ans ou plus ? Combien d'entre eux ont été vaccinés en 2024 ?
2. Quelle proportion de la population totale représentent ces seniors vaccinés ?
3. En 2025, le nombre de seniors n'a pas changé, et $2\\,380$ d'entre eux ont été vaccinés.
   a) Calculer le nouveau taux de vaccination des seniors.
   b) De combien de points ce taux a-t-il augmenté ?
   c) Calculer son taux d'évolution, arrondi au dixième de pour cent.
4. Le journal local titre : « La vaccination des seniors a augmenté de $6$ %. » Corriger cette phrase. Pourquoi la confusion peut-elle tromper le lecteur ?`,
      solution: `**1.** $0{,}28 \\times 12\\,500 = 3\\,500$ : la ville compte $3\\,500$ seniors.
$0{,}62 \\times 3\\,500 = 2\\,170$ : $2\\,170$ seniors ont été vaccinés.

**2.** C'est une proportion de proportion : $0{,}28 \\times 0{,}62 = 0{,}1736$, soit $17{,}36$ % de la population. On vérifie : $\\dfrac{2\\,170}{12\\,500} = 0{,}1736$.

**3. a)** $\\dfrac{2\\,380}{3\\,500} = 0{,}68$ : le taux est $68$ %.

**b)** $68 - 62 = 6$ : il a augmenté de $6$ points.

**c)** $\\dfrac{68 - 62}{62} \\approx 0{,}097$, soit une hausse d'environ $9{,}7$ %.

**4.** Il faut écrire : « Le taux de vaccination des seniors a augmenté de $6$ **points** » ou « … a augmenté de $9{,}7$ % ».
Une différence entre deux pourcentages s'exprime en points. Écrire « $6$ % » laisse croire que le nombre de vaccinés a été multiplié par $1{,}06$ : il serait alors $2\\,170 \\times 1{,}06 \\approx 2\\,300$, et non $2\\,380$.`
    },
    {
      id: "sante-03-ds-02",
      title: "Quatre semaines d'épidémie",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Un réseau de médecins compte chaque semaine les nouveaux cas d'une infection dans une région.

| Semaine | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|
| Nouveaux cas | $240$ | $300$ | $390$ | $351$ |

1. Calculer le taux d'évolution d'une semaine à la suivante, pour les trois passages.
2. Calculer le coefficient multiplicateur global entre la semaine 1 et la semaine 4. En déduire le taux d'évolution global. Retrouver ce résultat directement avec les effectifs.
3. On prend la semaine 1 comme base $100$. Calculer les indices des trois autres semaines.
4. De quel pourcentage le nombre de cas devrait-il baisser, après la semaine 4, pour revenir au niveau de la semaine 1 ? Arrondir au dixième.
5. Un internaute commente : « $+25$ %, $+30$ %, puis $-10$ % : en tout, cela fait $+45$ %. Et comme les cas baissent, l'épidémie est terminée. » Donner les deux erreurs de ce commentaire.`,
      solution: `**1.** • De la semaine 1 à la semaine 2 : $\\dfrac{300 - 240}{240} = 0{,}25$, soit $+25$ %.
• De la semaine 2 à la semaine 3 : $\\dfrac{390 - 300}{300} = 0{,}3$, soit $+30$ %.
• De la semaine 3 à la semaine 4 : $\\dfrac{351 - 390}{390} = -0{,}1$, soit $-10$ %.

**2.** $1{,}25 \\times 1{,}30 \\times 0{,}90 = 1{,}4625$. Le taux d'évolution global est $+46{,}25$ %.
Vérification : $\\dfrac{351}{240} = 1{,}4625$.

**3.** • Semaine 2 : $100 \\times \\dfrac{300}{240} = 125$.
• Semaine 3 : $100 \\times \\dfrac{390}{240} = 162{,}5$.
• Semaine 4 : $100 \\times \\dfrac{351}{240} = 146{,}25$.

**4.** Le coefficient de l'évolution réciproque est $\\dfrac{1}{1{,}4625} \\approx 0{,}684$. Or $0{,}684 - 1 = -0{,}316$ : il faudrait une baisse d'environ $31{,}6$ %.

**5.** • Première erreur : les taux successifs ne s'additionnent pas, car ils ne portent pas sur le même nombre de cas. La hausse globale est $46{,}25$ %, et non $45$ %.
• Seconde erreur : une baisse ne signifie pas la fin de l'épidémie. En semaine 4, il y a encore $351$ nouveaux cas, soit $46$ % de plus qu'en semaine 1. Il faut suivre les semaines suivantes pour savoir si la baisse se confirme.`
    },
    {
      id: "sante-03-ds-03",
      title: "Réduire un risque : relatif ou absolu ?",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Une étude suit des patients pendant cinq ans. Chez ceux qui ne sont pas traités, le risque d'accident vasculaire cérébral (AVC) est de $4$ %. Le médicament R réduit ce risque de $25$ % en évolution relative.

1. Calculer le risque d'AVC avec le médicament R. De combien de points a-t-il baissé ?
2. On traite $10\\,000$ patients pendant cinq ans. Combien d'AVC évite-t-on, en moyenne ? Combien de patients faut-il traiter pour éviter un AVC ?
3. On étudie maintenant des personnes jeunes, sans autre maladie. Leur risque d'AVC en cinq ans est seulement de $0{,}4$ %. On suppose que le médicament réduit encore ce risque de $25$ %.
   a) Combien d'AVC évite-t-on en traitant $10\\,000$ de ces personnes ?
   b) En cinq ans, le médicament provoque un effet indésirable sérieux chez $0{,}5$ % des patients. Combien de cas attend-on pour $10\\,000$ personnes traitées ?
4. Un second médicament S réduit de $20$ % le risque qui reste après R. Quelle est la réduction relative totale obtenue avec les deux médicaments ?
5. Une publicité affirme : « Le médicament R réduit de $25$ % le risque d'AVC : il est utile à tous. » Discuter cette phrase à l'aide des questions 2 et 3.`,
      solution: `**1.** Une baisse de $25$ % a pour coefficient $0{,}75$, et $4 \\times 0{,}75 = 3$. Le risque passe de $4$ % à $3$ % : il baisse de $1$ point.

**2.** Sans traitement, on attend $0{,}04 \\times 10\\,000 = 400$ AVC. Avec le traitement, $0{,}03 \\times 10\\,000 = 300$. On évite donc environ $100$ AVC.
$10\\,000 \\div 100 = 100$ : il faut traiter $100$ patients pendant cinq ans pour éviter un AVC.

**3. a)** Le risque passe de $0{,}4$ % à $0{,}4 \\times 0{,}75 = 0{,}3$ %. On attend $40$ AVC sans traitement et $30$ avec : on en évite $10$.

**b)** $0{,}005 \\times 10\\,000 = 50$ : on attend $50$ effets indésirables sérieux.

**4.** Les coefficients se multiplient : $0{,}75 \\times 0{,}80 = 0{,}60$. La réduction relative totale est $40$ %, et non $45$ %.

**5.** Le chiffre de $25$ % est exact, mais il ne suffit pas pour décider. C'est une réduction **relative** : son effet concret dépend du risque de départ.
• Chez les patients à risque élevé, on évite $100$ AVC pour $10\\,000$ personnes traitées.
• Chez les personnes jeunes, on n'en évite que $10$, alors qu'on provoque $50$ effets indésirables sérieux. Le traitement ferait sans doute plus de mal que de bien.
La conclusion « utile à tous » est donc fausse. On doit toujours demander le risque de départ et la réduction en points.`
    },
    {
      id: "sante-03-ds-04",
      title: "Moins d'antibiotiques",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un pays mesure sa consommation d'antibiotiques en nombre de doses par jour pour $1\\,000$ habitants. Elle était de $25{,}6$ en 2015 et de $20{,}48$ en 2020.

1. Calculer le taux d'évolution global entre 2015 et 2020.
2. Calculer le taux d'évolution annuel moyen sur cette période, arrondi au centième de pour cent.
3. Un élève divise simplement le taux global par $5$. Quel taux annuel trouve-t-il ? Avec ce taux, quelle serait la consommation en 2020, arrondie au centième ? Conclure.
4. On suppose que la baisse continue au même rythme moyen après 2020.
   a) Justifier que, tous les cinq ans, la consommation est multipliée par $0{,}8$. En déduire la consommation prévue en 2025, arrondie au dixième.
   b) L'objectif du pays est de passer sous $15$ doses. À l'aide de la calculatrice, déterminer la première année où il serait atteint.
5. En 2020, une crise sanitaire a beaucoup réduit les contacts entre habitants. Pourquoi faut-il être prudent avec la prévision de la question 4 ?`,
      solution: `**1.** $\\dfrac{20{,}48}{25{,}6} = 0{,}8$. Le taux d'évolution global est $-20$ %.

**2.** Le taux annuel moyen $t_m$ vérifie $(1 + t_m)^{5} = 0{,}8$. Donc $1 + t_m = 0{,}8^{1/5} \\approx 0{,}9564$, et $0{,}9564 - 1 = -0{,}0436$.
La consommation baisse en moyenne d'environ $4{,}36$ % par an.

**3.** Il trouve $-20 \\div 5 = -4$ % par an. On aurait alors en 2020 : $25{,}6 \\times 0{,}96^{5} \\approx 20{,}87$, et non $20{,}48$. Diviser le taux global par le nombre d'années donne un résultat faux, car les évolutions se multiplient.

**4. a)** Au même rythme annuel, cinq années donnent toujours le même coefficient, $(1 + t_m)^{5} = 0{,}8$. En 2025 : $20{,}48 \\times 0{,}8 \\approx 16{,}4$ doses.

**b)** Après $n$ années, à partir de 2015, la consommation est $25{,}6 \\times 0{,}8^{n/5}$. On cherche le premier entier $n$ pour lequel elle est inférieure à $15$.
• Pour $n = 11$ : $25{,}6 \\times 0{,}8^{11/5} \\approx 15{,}67$.
• Pour $n = 12$ : $25{,}6 \\times 0{,}8^{12/5} \\approx 14{,}98$.
L'objectif serait atteint en $2015 + 12 = 2027$.

**5.** Moins de contacts, c'est moins d'infections, donc moins d'antibiotiques prescrits. Une partie de la baisse vient peut-être de cette crise, et non d'un changement durable des habitudes. La valeur de 2020 serait alors exceptionnellement basse, et le rythme moyen calculé serait trop optimiste. Il faut attendre les chiffres suivants avant de conclure.

**Erreur fréquente.** Saisir 0,8^1/5 sans parenthèses. La calculatrice calcule alors $\\dfrac{0{,}8^{1}}{5} = 0{,}16$. Il faut saisir 0,8^(1/5).`
    },
    {
      id: "sante-03-ds-05",
      title: "Comparer deux hôpitaux",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `On compare la mortalité après une opération dans deux hôpitaux. Les patients sont classés en deux groupes, selon leur état avant l'opération.

| | Hôpital A : opérés | Hôpital A : décès | Hôpital B : opérés | Hôpital B : décès |
|:---|:---:|:---:|:---:|:---:|
| État grave | $1\\,500$ | $90$ | $400$ | $28$ |
| État léger | $500$ | $5$ | $1\\,600$ | $24$ |

1. Calculer le taux de mortalité global de chaque hôpital, en pourcentage. Quel hôpital semble le meilleur ?
2. Calculer le taux de mortalité de chaque hôpital pour les patients graves, puis pour les patients légers. Que constate-t-on ?
3. Calculer la proportion de patients graves dans chaque hôpital. Expliquer la contradiction apparente entre les questions 1 et 2.
4. Pour comparer équitablement, on imagine que chaque hôpital reçoit une proportion $x$ de patients graves, avec $0 \\leq x \\leq 1$. Les taux par groupe restent ceux de la question 2.
   a) Montrer que la mortalité globale de l'hôpital A, en pourcentage, serait $1 + 5x$. Donner de même celle de l'hôpital B.
   b) Démontrer que, quelle que soit la valeur de $x$, l'hôpital A aurait la mortalité la plus faible.
   c) Calculer les deux taux pour $x = 0{,}5$.
5. Un site internet classe les hôpitaux selon leur seul taux de mortalité global. Quel conseil un patient qui suit ce classement recevrait-il ? Quel effet ce classement pourrait-il avoir sur les hôpitaux qui acceptent les cas les plus graves ?`,
      solution: `**1.** Hôpital A : $\\dfrac{90 + 5}{2\\,000} = 0{,}0475$, soit $4{,}75$ %.
Hôpital B : $\\dfrac{28 + 24}{2\\,000} = 0{,}026$, soit $2{,}6$ %.
L'hôpital B semble le meilleur.

**2.** • Patients graves : $\\dfrac{90}{1\\,500} = 0{,}06$ pour A et $\\dfrac{28}{400} = 0{,}07$ pour B, soit $6$ % et $7$ %.
• Patients légers : $\\dfrac{5}{500} = 0{,}01$ pour A et $\\dfrac{24}{1\\,600} = 0{,}015$ pour B, soit $1$ % et $1{,}5$ %.
Dans chacun des deux groupes, c'est l'hôpital A qui a la mortalité la plus faible.

**3.** Proportion de patients graves : $\\dfrac{1\\,500}{2\\,000} = 0{,}75$ pour A et $\\dfrac{400}{2\\,000} = 0{,}20$ pour B.
L'hôpital A opère surtout des patients graves, dont le risque est bien plus élevé partout. Sa mortalité globale est donc forte, même si elle est plus faible que celle de l'hôpital B pour chaque type de patient. Les deux moyennes ne sont pas calculées avec les mêmes poids.

**4. a)** Une proportion $x$ de patients a un risque de $6$ %, et une proportion $1 - x$ a un risque de $1$ %. Pour l'hôpital A, en pourcentage :
$$6x + 1(1 - x) = 1 + 5x.$$
Pour l'hôpital B : $7x + 1{,}5(1 - x) = 1{,}5 + 5{,}5x$.

**b)** On calcule la différence entre B et A :
$$(1{,}5 + 5{,}5x) - (1 + 5x) = 0{,}5 + 0{,}5x.$$
Comme $x \\geq 0$, cette différence est au moins égale à $0{,}5$ : elle est strictement positive. À structure égale, la mortalité de A est toujours plus faible que celle de B, d'au moins un demi-point.

**c)** Pour $x = 0{,}5$ : $1 + 5 \\times 0{,}5 = 3{,}5$ % pour A et $1{,}5 + 5{,}5 \\times 0{,}5 = 4{,}25$ % pour B.

**5.** Le classement lui conseillerait l'hôpital B. Pourtant, que son état soit grave ou léger, son risque observé est plus faible à l'hôpital A.
De plus, un tel classement pénalise les hôpitaux qui acceptent les patients graves. Certains pourraient être tentés de les refuser pour améliorer leur taux. Il faut comparer des groupes de patients semblables.

**À retenir.** Une comparaison de taux globaux peut s'inverser quand on tient compte de la composition des groupes.`
    }
  ],
  "sante-04": [
    {
      id: "sante-04-ds-01",
      title: "Élimination d'un antalgique",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Après une injection, la concentration d'un antalgique A dans le sang est modélisée par
$$C(t) = 12e^{-0{,}3t},$$
où $t$ est en heures et $C(t)$ en mg/L.

1. Quelle est la concentration au moment de l'injection ?
2. Calculer $C(2)$ et $C(6)$. Arrondir au centième.
3. Donner, sans calcul, le sens de variation de $C$ et sa limite quand $t$ tend vers $+\\infty$. Que signifie cette limite pour le patient ?
4. Par quel nombre la concentration est-elle multipliée chaque heure ? Arrondir au millième, puis en déduire le pourcentage de baisse horaire.
5. L'antalgique est efficace au-dessus de $2$ mg/L. L'est-il encore après $6$ h ? Un étudiant dit : « Avec $0{,}3$ dans l'exposant, la concentration baisse de $30$ % par heure. » A-t-il raison ?`,
      solution: `**1.** $C(0) = 12e^{0} = 12$. La concentration de départ est $12$ mg/L.

**2.** $C(2) = 12e^{-0{,}6} \\approx 6{,}59$ mg/L et $C(6) = 12e^{-1{,}8} \\approx 1{,}98$ mg/L.

**3.** $C$ est de la forme $Ae^{kt}$ avec $A = 12 > 0$ et $k = -0{,}3 < 0$ : elle est décroissante et tend vers $0$. L'organisme finit par éliminer presque tout le médicament.

**4.** Chaque heure, la concentration est multipliée par $e^{-0{,}3} \\approx 0{,}741$. Or $1 - 0{,}741 = 0{,}259$ : elle baisse d'environ $25{,}9$ % par heure.

**5.** $C(6) \\approx 1{,}98 < 2$ : après $6$ h, la concentration vient de passer sous le seuil d'efficacité.
L'étudiant se trompe : la baisse horaire est $25{,}9$ %, et non $30$ %. Le nombre $0{,}3$ est la constante d'élimination ; pour obtenir un pourcentage, il faut calculer $1 - e^{-0{,}3}$.`
    },
    {
      id: "sante-04-ds-02",
      title: "Une culture de bactéries et ses limites",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On cultive des bactéries dans un liquide nutritif. Leur nombre par millilitre, $t$ heures après le début, est modélisé par
$$N(t) = 500e^{0{,}7t}.$$

1. Calculer $N(0)$ et $N(4)$. Arrondir à l'unité.
2. Montrer que, chaque heure, le nombre de bactéries est à peu près multiplié par $2$.
3. a) Vérifier que $N'(t) = 0{,}7N(t)$.
   b) En déduire la vitesse de croissance à $t = 4$, en bactéries par mL et par heure. Arrondir à la centaine.
4. Calculer $N(48)$ avec ce modèle. Donner le résultat en notation scientifique, avec deux chiffres.
5. Une bactérie occupe environ $10^{-12}$ mL. Quel volume occuperaient les bactéries contenues dans $1$ mL de culture après $48$ h ? Que faut-il en conclure sur le modèle ?`,
      solution: `**1.** $N(0) = 500$ et $N(4) = 500e^{2{,}8} \\approx 8\\,222$ bactéries par mL.

**2.** En une heure, le nombre est multiplié par $e^{0{,}7} \\approx 2{,}01$. C'est très proche de $2$ : la population double presque chaque heure.

**3. a)** La dérivée de $t \\mapsto e^{0{,}7t}$ est $t \\mapsto 0{,}7e^{0{,}7t}$. Donc $N'(t) = 500 \\times 0{,}7e^{0{,}7t} = 0{,}7N(t)$.

**b)** $N'(4) = 0{,}7 \\times N(4)$, et $0{,}7 \\times 8\\,222 = 5\\,755{,}4$. À cet instant, la population augmente d'environ $5\\,800$ bactéries par mL et par heure.

**4.** $N(48) = 500e^{33{,}6} \\approx 2{,}0 \\times 10^{17}$ bactéries par mL.

**5.** $2{,}0 \\times 10^{17} \\times 10^{-12} = 2{,}0 \\times 10^{5}$ : elles occuperaient environ $200\\,000$ mL, soit $200$ L, alors qu'elles sont dans $1$ mL. C'est impossible.
Le modèle exponentiel n'est donc plus valable après $48$ h. La nourriture et la place manquent bien avant : la croissance ralentit, puis s'arrête. Le modèle ne décrit que le début de la culture.

**Erreur fréquente.** Accepter un résultat parce que le calcul est juste. Un calcul exact dans un modèle inadapté donne une conclusion fausse.`
    },
    {
      id: "sante-04-ds-03",
      title: "Comparer deux médicaments",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On injecte à deux patients comparables les médicaments A et B. Les concentrations, en mg/L, sont modélisées pour $t \\geq 0$ (en heures) par
$$C_A(t) = 10e^{-0{,}2t} \\quad \\text{et} \\quad C_B(t) = 10e^{1{,}2 - 0{,}5t}.$$

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes de concentration en fonction du temps, de 0 à 12 heures. La courbe 1, en pointillés, part d'environ 33 mg/L et décroît vite. La courbe 2, en trait plein, part de 10 mg/L et décroît lentement. Elles se croisent vers 4 heures." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109" y1="28" x2="109" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="361" y1="28" x2="361" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="182.3" x2="424" y2="182.3" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="156.6" x2="424" y2="156.6" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="130.9" x2="424" y2="130.9" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="105.1" x2="424" y2="105.1" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="79.4" x2="424" y2="79.4" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="53.7" x2="424" y2="53.7" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="109" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="361" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="186.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">5</text><text x="40" y="160.6" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><text x="40" y="134.9" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">15</text><text x="40" y="109.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">20</text><text x="40" y="83.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">25</text><text x="40" y="57.7" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">30</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">35</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (h)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><path d="M46,156.6 L50.7,158.1 L55.5,159.6 L60.2,161 L64.9,162.4 L69.6,163.7 L74.4,165 L79.1,166.3 L83.8,167.5 L88.5,168.7 L93.3,169.9 L98,171 L102.7,172.1 L107.4,173.2 L112.2,174.2 L116.9,175.2 L121.6,176.2 L126.3,177.1 L131.1,178 L135.8,178.9 L140.5,179.8 L145.2,180.6 L150,181.4 L154.7,182.2 L159.4,183 L164.1,183.7 L168.9,184.4 L173.6,185.1 L178.3,185.8 L183,186.5 L187.8,187.1 L192.5,187.7 L197.2,188.3 L201.9,188.9 L206.7,189.5 L211.4,190 L216.1,190.5 L220.8,191.1 L225.6,191.6 L230.3,192 L235,192.5 L239.7,193 L244.5,193.4 L249.2,193.8 L253.9,194.3 L258.6,194.7 L263.4,195.1 L268.1,195.4 L272.8,195.8 L277.5,196.2 L282.3,196.5 L287,196.9 L291.7,197.2 L296.4,197.5 L301.2,197.8 L305.9,198.1 L310.6,198.4 L315.3,198.7 L320.1,199 L324.8,199.2 L329.5,199.5 L334.2,199.8 L339,200 L343.7,200.2 L348.4,200.5 L353.1,200.7 L357.9,200.9 L362.6,201.1 L367.3,201.3 L372,201.5 L376.8,201.7 L381.5,201.9 L386.2,202.1 L390.9,202.2 L395.7,202.4 L400.4,202.6 L405.1,202.7 L409.8,202.9 L414.6,203 L419.3,203.2 L424,203.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M46,37.3 L50.7,49.6 L55.5,61 L60.2,71.7 L64.9,81.5 L69.6,90.6 L74.4,99.1 L79.1,107 L83.8,114.3 L88.5,121.1 L93.3,127.3 L98,133.2 L102.7,138.6 L107.4,143.6 L112.2,148.2 L116.9,152.6 L121.6,156.6 L126.3,160.3 L131.1,163.7 L135.8,166.9 L140.5,169.9 L145.2,172.7 L150,175.2 L154.7,177.6 L159.4,179.8 L164.1,181.8 L168.9,183.7 L173.6,185.5 L178.3,187.1 L183,188.6 L187.8,190 L192.5,191.3 L197.2,192.5 L201.9,193.6 L206.7,194.7 L211.4,195.6 L216.1,196.5 L220.8,197.4 L225.6,198.1 L230.3,198.8 L235,199.5 L239.7,200.1 L244.5,200.7 L249.2,201.2 L253.9,201.7 L258.6,202.2 L263.4,202.6 L268.1,203 L272.8,203.3 L277.5,203.7 L282.3,204 L287,204.3 L291.7,204.5 L296.4,204.8 L301.2,205 L305.9,205.2 L310.6,205.4 L315.3,205.6 L320.1,205.8 L324.8,206 L329.5,206.1 L334.2,206.2 L339,206.4 L343.7,206.5 L348.4,206.6 L353.1,206.7 L357.9,206.8 L362.6,206.9 L367.3,207 L372,207 L376.8,207.1 L381.5,207.2 L386.2,207.2 L390.9,207.3 L395.7,207.3 L400.4,207.4 L405.1,207.4 L409.8,207.5 L414.6,207.5 L419.3,207.5 L424,207.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-dasharray="7 4"/><text x="99.6" y="105.1" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">courbe 1</text><text x="279.1" y="186.4" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">courbe 2</text></svg>

1. Calculer $C_A(0)$ et $C_B(0)$. Arrondir au dixième. Associer chaque courbe à un médicament.
2. Résoudre l'équation $C_A(t) = C_B(t)$. Donner la concentration commune à cet instant, arrondie au dixième.
3. Déterminer par le calcul les instants où le médicament A est plus concentré que le médicament B.
4. Les deux médicaments sont efficaces tant que leur concentration est supérieure ou égale à $10e^{-2}$ mg/L, soit environ $1{,}35$ mg/L. Calculer la durée d'efficacité de chacun.
5. Un étudiant affirme : « Le médicament B est plus concentré au départ, donc il agit plus longtemps. » Que lui répondre ? Quel nombre, dans la formule, commande surtout la durée d'action ?`,
      solution: `**1.** $C_A(0) = 10e^{0} = 10$ mg/L et $C_B(0) = 10e^{1{,}2} \\approx 33{,}2$ mg/L. La courbe 1, qui part le plus haut, est celle de B. La courbe 2 est celle de A.

**2.** On divise par $10$, puis on compare les exposants :
$$\\begin{aligned} e^{-0{,}2t} = e^{1{,}2 - 0{,}5t} &\\iff -0{,}2t = 1{,}2 - 0{,}5t \\\\ &\\iff 0{,}3t = 1{,}2 \\\\ &\\iff t = 4. \\end{aligned}$$
Les concentrations sont égales $4$ h après l'injection. Elles valent $10e^{-0{,}8} \\approx 4{,}5$ mg/L.

**3.** L'exponentielle est strictement croissante, donc
$$\\begin{aligned} C_A(t) > C_B(t) &\\iff -0{,}2t > 1{,}2 - 0{,}5t \\\\ &\\iff 0{,}3t > 1{,}2 \\\\ &\\iff t > 4. \\end{aligned}$$
Après $4$ h, c'est le médicament A le plus concentré.

**4.** • Médicament A : $10e^{-0{,}2t} \\geq 10e^{-2}$ équivaut à $-0{,}2t \\geq -2$, donc à $t \\leq 10$. Il est efficace pendant $10$ h.
• Médicament B : $1{,}2 - 0{,}5t \\geq -2$ équivaut à $0{,}5t \\leq 3{,}2$, donc à $t \\leq 6{,}4$. Il est efficace pendant $6{,}4$ h, soit $6$ h $24$ min.

**5.** C'est faux : B part plus de trois fois plus haut, mais il agit $3{,}6$ h de moins. Il est éliminé beaucoup plus vite.
La durée d'action dépend surtout de la constante d'élimination, le coefficient de $t$ : $0{,}5$ pour B contre $0{,}2$ pour A.

**Erreur fréquente.** Changer le sens de l'inégalité en divisant par un nombre positif, ou l'oublier en divisant par un nombre négatif, comme dans $-0{,}2t \\geq -2$.`
    },
    {
      id: "sante-04-ds-04",
      title: "Un antibiotique ajouté en cours de culture",
      difficulty: 3,
      points: 6,
      statement: `On étudie une culture de bactéries. À $t = 0$, elle compte $4\\,000$ bactéries par mL ; à $t = 2$ h, elle en compte $64\\,000$. Tant qu'il n'y a pas d'antibiotique, on admet que $N(t) = 4\\,000e^{kt}$, où $k$ est un réel.

1. Montrer que $(e^{k})^{2} = 16$, puis que $e^{k} = 4$. Que signifie ce résultat pour la culture ?
2. En déduire le nombre de bactéries par mL à $t = 3$ h, puis à $t = 30$ min.
3. À $t = 3$ h, on ajoute un antibiotique. Le nombre de bactéries est alors divisé par $2$ toutes les $20$ minutes.
   a) Par combien est-il divisé en une heure ?
   b) On note $M(h)$ le nombre de bactéries par mL, $h$ heures après l'ajout. Calculer $M(1)$ et $M(2)$.
   c) À quel instant $t$ la culture revient-elle à son niveau de départ ?
4. À cet instant, l'antibiotique est retiré, et les bactéries se multiplient de nouveau comme au début. Combien de temps faut-il pour retrouver $256\\,000$ bactéries par mL ?
5. Un élève conclut de la question 3 : « Revenue à son niveau de départ, l'infection est guérie. » Critiquer cette phrase à l'aide de la question 4.`,
      solution: `**1.** $N(2) = 4\\,000e^{2k} = 64\\,000$, donc $e^{2k} = \\dfrac{64\\,000}{4\\,000} = 16$. Or $e^{2k} = (e^{k})^{2}$, donc $(e^{k})^{2} = 16$.
Une exponentielle est toujours strictement positive : on écarte $-4$, et $e^{k} = 4$.
Chaque heure, le nombre de bactéries est multiplié par $4$.

**2.** • $N(3) = 4\\,000 \\times (e^{k})^{3} = 4\\,000 \\times 4^{3} = 256\\,000$ bactéries par mL.
• $30$ min, c'est $0{,}5$ h. Comme $(e^{0{,}5k})^{2} = e^{k} = 4$ et que $e^{0{,}5k} > 0$, on a $e^{0{,}5k} = 2$. Donc $N(0{,}5) = 4\\,000 \\times 2 = 8\\,000$ bactéries par mL.

**3. a)** Une heure contient trois fois $20$ minutes : le nombre est divisé par $2^{3} = 8$.

**b)** $M(1) = 256\\,000 \\div 8 = 32\\,000$ et $M(2) = 32\\,000 \\div 8 = 4\\,000$ bactéries par mL.

**c)** $M(2) = 4\\,000$ : la culture revient à son niveau de départ $2$ h après l'ajout, donc à $t = 5$ h.

**4.** On repart de $4\\,000$ avec la même croissance. D'après la question 2, il faut $3$ h pour revenir à $256\\,000$ bactéries par mL.

**5.** Revenir au niveau de départ ne veut pas dire que les bactéries ont disparu : il en reste $4\\,000$ par mL. Dès que l'antibiotique est retiré, elles se multiplient, et tout le bénéfice est perdu en $3$ h. Dans ce modèle, il faut continuer jusqu'à ce qu'il n'en reste presque plus.
Chez un patient, les défenses de l'organisme jouent aussi un rôle, que ce modèle de culture ne décrit pas.

**Erreur fréquente.** Dire qu'en une demi-heure le facteur est $4 \\div 2$. Le résultat est juste ici par hasard : avec un facteur horaire de $9$, le facteur pour une demi-heure serait $\\sqrt{9} = 3$, et non $4{,}5$.`
    },
    {
      id: "sante-04-ds-05",
      title: "La montée et la descente d'une perfusion",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un patient reçoit un médicament P par perfusion continue, à partir de $t = 0$. La concentration dans le sang, en mg/L, est modélisée par
$$C(t) = 6\\left(1 - e^{-0{,}25t}\\right),$$
où $t$ est en heures. On donne $e^{-2{,}303} \\approx 0{,}1$ et $e^{-1{,}013} \\approx 0{,}363$.

1. Calculer $C(0)$ et la limite de $C$ en $+\\infty$. Que représente cette limite pour le patient ?
2. a) Calculer $C'(t)$ et en déduire le sens de variation de $C$.
   b) Vérifier que $C'(t) = 1{,}5 - 0{,}25C(t)$.
   c) Dans cette égalité, $1{,}5$ représente l'apport de la perfusion. Que représente $0{,}25C(t)$ ? Expliquer pourquoi la concentration se stabilise.
3. Au bout de combien de temps la concentration atteint-elle $90$ % de sa valeur limite ? Arrondir au centième d'heure.
4. On arrête la perfusion à $t = 10$. Pour $t \\geq 10$, la concentration est alors $D(t) = C(10)e^{-0{,}25(t - 10)}$.
   a) Calculer $C(10)$, arrondi au centième.
   b) À partir de quel instant $t$ la concentration passe-t-elle sous $2$ mg/L ? Arrondir au dixième d'heure.
5. On double le débit de la perfusion. La concentration devient $12\\left(1 - e^{-0{,}25t}\\right)$.
   a) Combien de temps faut-il pour atteindre $90$ % de la nouvelle valeur limite ?
   b) Une étudiante écrit : « En doublant le débit, le patient atteint son équilibre deux fois plus vite. » A-t-elle raison ? Que change réellement un débit doublé ?`,
      solution: `**1.** $C(0) = 6(1 - e^{0}) = 0$ : au début, il n'y a pas de médicament dans le sang.
Quand $t \\to +\\infty$, $-0{,}25t \\to -\\infty$, donc $e^{-0{,}25t} \\to 0$ et $C(t) \\to 6$.
Si la perfusion dure longtemps, la concentration se stabilise à $6$ mg/L.

**2. a)** $C'(t) = 6 \\times 0{,}25e^{-0{,}25t} = 1{,}5e^{-0{,}25t}$. Une exponentielle est strictement positive, donc $C'(t) > 0$ : $C$ est strictement croissante.

**b)** $1{,}5 - 0{,}25C(t) = 1{,}5 - 1{,}5\\left(1 - e^{-0{,}25t}\\right) = 1{,}5e^{-0{,}25t} = C'(t)$.

**c)** $0{,}25C(t)$ est la vitesse d'élimination, proportionnelle à la concentration. Au début, elle est nulle : la concentration monte vite. Plus la concentration augmente, plus l'élimination est forte. Quand $0{,}25C$ s'approche de $1{,}5$, c'est-à-dire quand $C$ s'approche de $6$, l'élimination compense presque l'apport.

**3.** On résout $6\\left(1 - e^{-0{,}25t}\\right) = 0{,}9 \\times 6$. Cela revient à $e^{-0{,}25t} = 0{,}1$. Or $0{,}1 \\approx e^{-2{,}303}$, et deux exponentielles sont égales quand leurs exposants sont égaux :
$$-0{,}25t \\approx -2{,}303 \\iff t \\approx \\frac{2{,}303}{0{,}25}.$$
Il faut environ $9{,}21$ h, soit un peu plus de $9$ h.

**4. a)** $C(10) = 6\\left(1 - e^{-2{,}5}\\right) \\approx 5{,}51$ mg/L.

**b)** On résout $5{,}51e^{-0{,}25(t - 10)} < 2$, c'est-à-dire $e^{-0{,}25(t - 10)} < \\dfrac{2}{5{,}51}$. Or $\\dfrac{2}{5{,}51} \\approx 0{,}363 \\approx e^{-1{,}013}$. La fonction exponentielle est strictement croissante, donc on compare les exposants :
$$\\begin{aligned} -0{,}25(t - 10) < -1{,}013 &\\iff t - 10 > \\frac{1{,}013}{0{,}25} \\\\ &\\iff t - 10 > 4{,}052. \\end{aligned}$$
On a divisé par un nombre négatif : le sens change. La concentration passe sous $2$ mg/L vers $t = 14{,}1$ h, soit environ $4$ h après l'arrêt.

**5. a)** L'équation devient $12\\left(1 - e^{-0{,}25t}\\right) = 0{,}9 \\times 12$. En divisant par $12$, on retrouve $e^{-0{,}25t} = 0{,}1$ : le temps est le même, $9{,}21$ h.

**b)** Elle a tort. Doubler le débit double la concentration à l'équilibre ($12$ mg/L au lieu de $6$), mais ne change pas le temps pour s'en approcher. Ce temps dépend seulement de la vitesse d'élimination, ici $0{,}25$ par heure.
En revanche, à chaque instant, la concentration est deux fois plus grande : un seuil fixé, par exemple $5$ mg/L, est atteint plus tôt.`
    }
  ],
  "sante-05": [
    {
      id: "sante-05-ds-01",
      title: "Compter en demi-vies",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `La demi-vie d'un médicament M est de $6$ h. Juste après une injection, sa concentration dans le sang est de $40$ mg/L. On note $C(t) = 40e^{-kt}$ la concentration après $t$ heures.

1. Calculer la concentration au bout de $6$ h, de $12$ h, puis de $24$ h, sans utiliser l'exponentielle.
2. Calculer la valeur exacte de $k$, puis sa valeur arrondie au millième.
3. Quel pourcentage de la quantité de départ reste-t-il après cinq demi-vies ? Arrondir au dixième.
4. Combien de demi-vies entières faut-il pour qu'il reste moins de $1$ % de la quantité de départ ? Combien d'heures cela représente-t-il ?
5. Un élève pense qu'en doublant la dose, on double la durée de présence du médicament dans le sang. Expliquer pourquoi c'est faux, en comparant une injection donnant $40$ mg/L et une injection donnant $80$ mg/L.`,
      solution: `**1.** À chaque demi-vie, la concentration est divisée par $2$.
• À $6$ h : $20$ mg/L.
• À $12$ h : $10$ mg/L.
• À $24$ h, soit quatre demi-vies : $\\dfrac{40}{2^{4}} = 2{,}5$ mg/L.

**2.** $k = \\dfrac{\\ln 2}{6} \\approx 0{,}116$ par heure.

**3.** $\\left(\\dfrac{1}{2}\\right)^{5} = \\dfrac{1}{32} \\approx 0{,}031$ : il reste environ $3{,}1$ %.

**4.** On cherche le plus petit entier $n$ tel que $\\dfrac{1}{2^{n}} < 0{,}01$, c'est-à-dire $2^{n} > 100$. Or $2^{6} = 64$ et $2^{7} = 128$ : il faut $7$ demi-vies, soit $7 \\times 6 = 42$ h.

**5.** En partant de $80$ mg/L, la concentration vaut $40$ mg/L au bout de $6$ h. Ensuite, elle suit exactement la même évolution que la première injection.
Doubler la dose ajoute donc seulement **une** demi-vie, ici $6$ h, à la durée de présence. Elle ne la double pas.`
    },
    {
      id: "sante-05-ds-02",
      title: "Le pH du sang",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On rappelle que $\\text{pH} = -\\log\\,[\\text{H}_3\\text{O}^{+}]$, où la concentration est en mol/L. Le pH du sang est habituellement compris entre $7{,}38$ et $7{,}42$.

1. Le pH du sang d'une personne en bonne santé est $7{,}4$. Calculer $[\\text{H}_3\\text{O}^{+}]$ en notation scientifique, avec deux chiffres après la virgule, puis en nmol/L, à l'unité.
2. Le pH de l'estomac est $1{,}5$. Combien de fois la concentration en ions $\\text{H}_3\\text{O}^{+}$ y est-elle plus grande que dans le sang ? Donner le résultat en notation scientifique, avec deux chiffres.
3. Un patient en détresse respiratoire a un pH sanguin de $7{,}1$.
   a) Calculer $[\\text{H}_3\\text{O}^{+}]$ dans son sang, en nmol/L, arrondi à l'unité.
   b) Par quel nombre la concentration normale (pH $7{,}4$) a-t-elle été multipliée ? Arrondir au dixième.
4. Démontrer que, si l'on multiplie $[\\text{H}_3\\text{O}^{+}]$ par $2$, le pH diminue de $\\log 2$. Donner la valeur arrondie au dixième.
5. Un proche du patient lit : « $7{,}1$ au lieu de $7{,}4$, ce n'est que $4$ % de moins. Ce n'est pas grave. » Pourquoi ce raisonnement est-il trompeur ?`,
      solution: `**1.** $[\\text{H}_3\\text{O}^{+}] = 10^{-\\text{pH}}$, et $10^{-7{,}4} \\approx 3{,}98 \\times 10^{-8}$ mol/L.
$1$ mol $= 10^{9}$ nmol : cela fait environ $40$ nmol/L.

**2.** Le rapport est $\\dfrac{10^{-1{,}5}}{10^{-7{,}4}} = 10^{5{,}9} \\approx 7{,}9 \\times 10^{5}$. La concentration est presque $800\\,000$ fois plus grande dans l'estomac.

**3. a)** $10^{-7{,}1} \\approx 7{,}94 \\times 10^{-8}$ mol/L, soit environ $79$ nmol/L.

**b)** $\\dfrac{10^{-7{,}1}}{10^{-7{,}4}} = 10^{0{,}3} \\approx 2{,}0$. La concentration a doublé.

**4.** On note $c$ la concentration de départ. Le nouveau pH est
$$-\\log(2c) = -(\\log 2 + \\log c) = -\\log c - \\log 2.$$
C'est l'ancien pH, diminué de $\\log 2 \\approx 0{,}3$. On retrouve le passage de $7{,}4$ à $7{,}1$.

**5.** Le pH est une échelle **logarithmique** : un pourcentage de baisse du pH n'a pas de sens biologique. Une diminution de $0{,}3$, qui paraît petite, signifie que la concentration en ions acides a doublé.
De plus, $7{,}1$ est très loin de l'intervalle habituel, large de seulement $0{,}04$. L'écart est donc important.

**Erreur fréquente.** Dire que le sang est devenu « moins acide » parce que le pH a baissé. C'est l'inverse : quand le pH baisse, l'acidité augmente.`
    },
    {
      id: "sante-05-ds-03",
      title: "Exploiter deux dosages",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Après l'injection d'un antibiotique B, on mesure sa concentration dans le sang d'un patient : $24$ mg/L à $t = 1$ h et $9$ mg/L à $t = 5$ h. On admet que $C(t) = C_0e^{-kt}$, avec $t$ en heures.

1. Montrer que $e^{4k} = \\dfrac{24}{9}$. En déduire $k$, arrondi au millième.
2. Calculer la demi-vie de cet antibiotique chez ce patient, arrondie au dixième d'heure.
3. Calculer $C_0$, arrondi au dixième.
4. L'antibiotique est efficace tant que sa concentration dépasse $2$ mg/L.
   a) Résoudre $C(t) > 2$. Arrondir au dixième d'heure.
   b) La prochaine injection est prévue à $t = 12$ h. Le patient est-il protégé jusque-là ?
5. Chez un autre patient, dont les reins fonctionnent mal, la demi-vie est de $6$ h. On suppose que la concentration de départ est la même.
   a) Calculer sa concentration à $t = 12$ h, juste avant la deuxième injection. Arrondir au dixième.
   b) Quel risque court-il si on lui donne les mêmes doses au même rythme ?`,
      solution: `**1.** $C(1) = C_0e^{-k} = 24$ et $C(5) = C_0e^{-5k} = 9$. On divise la première égalité par la seconde :
$$\\frac{C_0e^{-k}}{C_0e^{-5k}} = e^{4k} = \\frac{24}{9}.$$
Donc $4k = \\ln\\dfrac{24}{9}$, et $k = \\dfrac{1}{4}\\ln\\dfrac{24}{9}$. Or $\\dfrac{\\ln(24 \\div 9)}{4} \\approx 0{,}245$. La constante d'élimination est $0{,}245$ par heure.

**2.** $T = \\dfrac{\\ln 2}{k}$, et $\\dfrac{\\ln 2}{0{,}245} \\approx 2{,}8$. La demi-vie est environ $2{,}8$ h.
Contrôle : entre $1$ h et $5$ h, il y a moins de deux demi-vies ; la concentration est divisée par $2{,}7$, donc par moins de $4$.

**3.** $C_0 = 24e^{k}$, et $24e^{0{,}245} \\approx 30{,}7$ mg/L.

**4. a)** On résout $30{,}7e^{-0{,}245t} > 2$ :
$$\\begin{aligned} e^{-0{,}245t} > \\frac{2}{30{,}7} &\\iff -0{,}245t > \\ln\\frac{2}{30{,}7} \\\\ &\\iff t < \\frac{\\ln(30{,}7 \\div 2)}{0{,}245}. \\end{aligned}$$
Or $\\dfrac{\\ln(30{,}7 \\div 2)}{0{,}245} \\approx 11{,}1$. La concentration dépasse $2$ mg/L pendant environ $11{,}1$ h.

**b)** Non. Entre $11{,}1$ h et $12$ h, soit pendant près d'une heure, la concentration est sous le seuil d'efficacité.

**5. a)** $12$ h représentent deux demi-vies : la concentration est divisée par $4$. Or $30{,}7 \\div 4 \\approx 7{,}7$ : il reste $7{,}7$ mg/L.

**b)** Il reste beaucoup de médicament quand arrive l'injection suivante. Les doses s'accumulent, et la concentration peut devenir toxique. Le nombre de doses, ou leur espacement, doit tenir compte du fonctionnement des reins : c'est au médecin de l'adapter.

**Erreur fréquente.** Utiliser $C_0 = 24$ : la première mesure n'a pas été faite à $t = 0$, mais une heure après.`
    },
    {
      id: "sante-05-ds-04",
      title: "Stériliser des instruments",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Des instruments chirurgicaux portent chacun $10^{6}$ bactéries résistantes. On les place dans un appareil à vapeur à $121$ °C. À cette température, le nombre de bactéries est divisé par $10$ toutes les $1{,}5$ minute. On note $N(t)$ le nombre moyen de bactéries par instrument après $t$ minutes.

1. Justifier que $N(3) = 10^{4}$ et que $N(t) = 10^{6 - t/1{,}5}$.
2. a) Calculer $\\log N(t)$ en fonction de $t$.
   b) Combien de temps faut-il pour qu'il reste en moyenne une bactérie par instrument ?
3. La norme impose $N(t) \\leq 10^{-6}$.
   a) Combien de minutes faut-il au minimum ?
   b) Un nombre moyen de $10^{-6}$ bactérie par instrument semble absurde. Que signifie-t-il concrètement, pour un million d'instruments traités ?
4. On écrit aussi $N(t) = 10^{6}e^{-kt}$. Démontrer que $k = \\dfrac{\\ln 10}{1{,}5}$, et en donner la valeur arrondie au millième.
5. Un désinfectant pour les surfaces « élimine $99{,}9$ % des bactéries ».
   a) Combien en reste-t-il sur une surface qui en porte $10^{6}$ ?
   b) Un second produit en élimine $99{,}999$ %. Un vendeur dit : « La différence est inférieure à $0{,}1$ %, les deux produits se valent. » Répondre à cet argument.`,
      solution: `**1.** $3$ minutes, c'est deux fois $1{,}5$ minute : le nombre est divisé deux fois par $10$. Donc $N(3) = 10^{6} \\div 10^{2} = 10^{4}$.
En $t$ minutes, il y a $\\dfrac{t}{1{,}5}$ périodes de $1{,}5$ minute. Le nombre est multiplié par $10^{-t/1{,}5}$ :
$$N(t) = 10^{6} \\times 10^{-t/1{,}5} = 10^{6 - t/1{,}5}.$$

**2. a)** $\\log N(t) = 6 - \\dfrac{t}{1{,}5}$, car $\\log(10^{x}) = x$.

**b)** $N(t) = 1$ équivaut à $\\log N(t) = 0$, donc à $\\dfrac{t}{1{,}5} = 6$, soit $t = 9$. Il faut $9$ minutes.

**3. a)** On passe au logarithme décimal, qui est croissant :
$$6 - \\frac{t}{1{,}5} \\leq -6 \\iff \\frac{t}{1{,}5} \\geq 12 \\iff t \\geq 18.$$
Il faut au moins $18$ minutes.

**b)** C'est une moyenne sur un grand nombre d'instruments. Sur un million d'instruments traités, on attend en moyenne une seule bactérie survivante en tout, donc environ un instrument non stérile. Pour un instrument donné, le risque est d'environ une chance sur un million.

**4.** On veut $e^{-kt} = 10^{-t/1{,}5}$ pour tout $t$. Or $10 = e^{\\ln 10}$, donc $10^{-t/1{,}5} = e^{-\\frac{\\ln 10}{1{,}5}t}$. En comparant les exposants, $k = \\dfrac{\\ln 10}{1{,}5} \\approx 1{,}535$ par minute.

**5. a)** Il en reste $0{,}1$ %, soit $10^{6} \\times 10^{-3} = 1\\,000$ bactéries.

**b)** Avec le second produit, il en reste $0{,}001$ %, soit $10^{6} \\times 10^{-5} = 10$ bactéries. C'est **cent fois moins**.
Il ne faut pas comparer les pourcentages éliminés, tous deux proches de $100$ %, mais ce qui **reste**. Les bactéries restantes peuvent se multiplier : la différence est importante.`
    },
    {
      id: "sante-05-ds-05",
      title: "Croissance d'une tumeur et traitement",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Une tumeur naît d'une seule cellule. On suppose que le nombre de cellules double tous les $100$ jours. On admet qu'une tumeur de $1$ cm³ contient environ $10^{9}$ cellules : c'est à peu près la taille à partir de laquelle un examen d'imagerie la détecte.

1. Combien de doublements faut-il pour passer d'une cellule à $10^{9}$ cellules ? Arrondir à l'unité. Quelle durée cela représente-t-il, en années ?
2. Une masse de $10^{12}$ cellules, soit environ $1$ kg, met la vie en danger. Combien de doublements supplémentaires faut-il après la détection ? Comparer avec la question 1.
3. Une première séance de traitement détruit $99{,}9$ % des cellules d'une tumeur de $10^{9}$ cellules.
   a) Combien de cellules reste-t-il ? La tumeur est-elle encore visible à l'imagerie ?
   b) Si on arrête là, combien de temps faut-il pour qu'elle retrouve sa taille initiale ? Arrondir à la dizaine de jours.
4. On choisit plutôt des séances répétées. Chaque séance détruit $99$ % des cellules. Entre deux séances, les cellules restantes se multiplient, et leur nombre est multiplié par $1{,}5$. On part de $10^{9}$ cellules, et on note $u_n$ le nombre moyen de cellules après $n$ séances et le repos qui suit chacune.
   a) Montrer que $u_n = 10^{9} \\times 0{,}015^{n}$.
   b) Déterminer le plus petit entier $n$ tel que $u_n < 1$.
5. Après deux séances, l'imagerie ne montre plus rien. Le patient demande si le traitement peut s'arrêter.
   a) Calculer $u_2$ et commenter.
   b) Citer une limite du modèle utilisé dans cet exercice.`,
      solution: `**1.** Après $n$ doublements, il y a $2^{n}$ cellules. On résout $2^{n} = 10^{9}$ :
$$n = \\frac{\\ln 10^{9}}{\\ln 2} = \\frac{9\\ln 10}{\\ln 2} \\approx 29{,}9.$$
Il faut environ $30$ doublements, soit $30 \\times 100 = 3\\,000$ jours. Or $\\dfrac{3\\,000}{365} \\approx 8{,}2$ : cela fait un peu plus de $8$ ans.

**2.** De $10^{9}$ à $10^{12}$ cellules, le nombre est multiplié par $10^{3}$ :
$\\dfrac{\\ln 1\\,000}{\\ln 2} \\approx 10$. Il faut environ $10$ doublements de plus, soit $1\\,000$ jours.
La tumeur a donc passé les trois quarts de son histoire ($30$ doublements sur $40$) sans être visible.

**3. a)** Il reste $0{,}1$ % des cellules : $10^{9} \\times 10^{-3} = 10^{6}$ cellules, soit environ $1$ mm³. La tumeur n'est plus visible à l'imagerie.

**b)** Il faut multiplier le nombre de cellules par $1\\,000$, soit $\\dfrac{\\ln 1\\,000}{\\ln 2} \\approx 9{,}97$ doublements. La tumeur retrouve sa taille initiale en $1\\,000$ jours environ, soit $2{,}7$ ans.

**4. a)** Une séance laisse $1$ % des cellules, puis le repos multiplie leur nombre par $1{,}5$. À chaque étape, le nombre est donc multiplié par $0{,}01 \\times 1{,}5 = 0{,}015$. La suite $(u_n)$ est géométrique, de premier terme $u_0 = 10^{9}$ et de raison $0{,}015$, donc $u_n = 10^{9} \\times 0{,}015^{n}$.

**b)** On résout $10^{9} \\times 0{,}015^{n} < 1$ :
$$\\begin{aligned} 0{,}015^{n} < 10^{-9} &\\iff n\\ln 0{,}015 < -9\\ln 10 \\\\ &\\iff n > \\frac{-9\\ln 10}{\\ln 0{,}015}, \\end{aligned}$$
car $\\ln 0{,}015 < 0$. Or $\\dfrac{-9\\ln 10}{\\ln 0{,}015} \\approx 4{,}93$. Le plus petit entier est $n = 5$ : il faut $5$ séances.

**5. a)** $u_2 = 10^{9} \\times 0{,}015^{2} = 225\\,000$. Il reste plus de deux cent mille cellules, même si l'examen ne montre rien. « Invisible » ne veut pas dire « guéri » : dans ce modèle, arrêter à ce moment conduirait à une rechute.

**b)** Par exemple : le temps de doublement n'est pas constant, car une grosse tumeur grandit plus lentement ; certaines cellules peuvent devenir résistantes au traitement ; le système immunitaire peut détruire les dernières cellules. Ce calcul ne permet donc pas de décider pour un patient réel.

**Erreur fréquente.** Oublier de changer le sens de l'inégalité en divisant par $\\ln 0{,}015$, qui est négatif.`
    }
  ],
  "sante-06": [
    {
      id: "sante-06-ds-01",
      title: "Vitesse d'évolution d'une concentration",
      difficulty: 1,
      points: 4,
      statement: `Après la prise d'un comprimé, la concentration d'un médicament dans le sang, en mg/L, est modélisée sur $[0 ; 8]$ par
$$C(t) = -0{,}5t^{2} + 4t,$$
où $t$ est le temps en heures.

1. Calculer $C'(t)$.
2. Étudier le signe de $C'(t)$ et dresser le tableau de variations de $C$ sur $[0 ; 8]$.
3. À quel instant la concentration est-elle maximale ? Que vaut-elle alors ?
4. Déterminer l'équation de la tangente à la courbe au point d'abscisse $2$.
5. Calculer $C'(1)$ et $C'(6)$. Donner l'unité de ces nombres et expliquer ce qu'ils signifient pour le patient.`,
      solution: `**1.** $C'(t) = -0{,}5 \\times 2t + 4 = -t + 4$.

**2.** $C'(t) > 0$ équivaut à $t < 4$, et $C'(t) = 0$ équivaut à $t = 4$.

| $t$ | $0$ | | $4$ | | $8$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $C'(t)$ | | $+$ | $0$ | $-$ | |
| $C(t)$ | $0$ | croissante | $8$ | décroissante | $0$ |

**3.** $C'$ s'annule en $4$ en passant du positif au négatif. La concentration est maximale $4$ h après la prise, et $C(4) = -0{,}5 \\times 16 + 16 = 8$ mg/L.

**4.** $C(2) = -0{,}5 \\times 4 + 8 = 6$ et $C'(2) = -2 + 4 = 2$. La tangente a pour équation
$$y = 2(t - 2) + 6 = 2t + 2.$$

**5.** $C'(1) = 3$ et $C'(6) = -2$, en mg/L **par heure**.
• Une heure après la prise, la concentration augmente, à la vitesse de $3$ mg/L par heure.
• Six heures après la prise, elle diminue, à la vitesse de $2$ mg/L par heure.

**Erreur fréquente.** Lire $C'(6) = -2$ comme une concentration négative. Le signe indique le sens de variation, pas la quantité de médicament.`
    },
    {
      id: "sante-06-ds-02",
      title: "Le pic d'un médicament pris par la bouche",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `La concentration d'un médicament pris par la bouche est modélisée, pour $t \\geq 0$, par
$$C(t) = 10te^{-0{,}5t},$$
où $t$ est en heures et $C(t)$ en mg/L.

1. Montrer que $C'(t) = (10 - 5t)e^{-0{,}5t}$.
2. Étudier les variations de $C$ sur $[0 ; +\\infty[$.
3. En déduire l'instant du pic et la concentration maximale, arrondie au centième.
4. Le médicament devient toxique au-dessus de $8$ mg/L.
   a) Le patient atteint-il ce seuil ?
   b) Par erreur, il prend une double dose. La concentration devient $D(t) = 20te^{-0{,}5t}$. À quel instant le pic a-t-il lieu ? Le seuil toxique est-il dépassé ?
5. Un patient ne ressent rien une heure après la prise. Calculer $C(1)$, arrondi au centième, et la comparer au maximum. Que montre le modèle sur l'idée de reprendre un comprimé tout de suite ?`,
      solution: `**1.** $C$ est un produit $u \\times v$, avec $u(t) = 10t$ et $v(t) = e^{-0{,}5t}$. On a $u'(t) = 10$ et $v'(t) = -0{,}5e^{-0{,}5t}$. Donc
$$\\begin{aligned} C'(t) &= 10e^{-0{,}5t} + 10t \\times (-0{,}5)e^{-0{,}5t} \\\\ &= (10 - 5t)e^{-0{,}5t}. \\end{aligned}$$

**2.** $e^{-0{,}5t} > 0$ pour tout $t$ : $C'(t)$ a le signe de $10 - 5t$. Il est positif si $t < 2$, nul si $t = 2$, négatif si $t > 2$.
$C$ est strictement croissante sur $[0 ; 2]$ et strictement décroissante sur $[2 ; +\\infty[$.

**3.** Le pic a lieu $2$ h après la prise. La concentration maximale est $C(2) = 20e^{-1} \\approx 7{,}36$ mg/L.

**4. a)** Non : le maximum, $7{,}36$ mg/L, est inférieur à $8$ mg/L.

**b)** $D(t) = 2C(t)$, donc $D'(t) = 2C'(t)$ a le même signe que $C'(t)$. Le pic a toujours lieu à $2$ h. Sa valeur double : $D(2) = 40e^{-1} \\approx 14{,}72$ mg/L. Le seuil toxique est largement dépassé.

**5.** $C(1) = 10e^{-0{,}5} \\approx 6{,}07$ mg/L. C'est déjà plus de $80$ % du maximum, et la concentration monte encore : le pic n'est pas atteint.
Reprendre un comprimé à ce moment ajouterait une seconde montée à la première. La concentration totale pourrait dépasser le seuil toxique. Le modèle montre qu'un effet qui tarde ne signifie pas que la dose est insuffisante.

**Erreur fréquente.** Écrire $C'(t) = 10 \\times (-0{,}5)e^{-0{,}5t}$ : la dérivée d'un produit n'est pas le produit des dérivées.`
    },
    {
      id: "sante-06-ds-03",
      title: "Une courbe de fièvre",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Pendant une infection, la température d'un patient, en degrés Celsius, est modélisée sur $[0 ; 6]$ par
$$T(t) = 37 + 0{,}6t^{2} - 0{,}1t^{3},$$
où $t$ est le nombre de jours écoulés depuis le début de l'infection.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de température de 0 à 6 jours. Elle part de 37 degrés, monte de plus en plus vite, puis de moins en moins vite, atteint un maximum un peu au-dessus de 40 degrés au quatrième jour, et redescend à 37 degrés au sixième jour." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109" y1="28" x2="109" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="361" y1="28" x2="361" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="172" x2="424" y2="172" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="136" x2="424" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="100" x2="424" y2="100" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="64" x2="424" y2="64" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="109" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="361" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">36</text><text x="40" y="176" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">37</text><text x="40" y="140" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">38</text><text x="40" y="104" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">39</text><text x="40" y="68" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">40</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">41</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Jours</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Température (°C)</text><path d="M46,172 L50.7,171.9 L55.5,171.5 L60.2,170.9 L64.9,170.2 L69.6,169.2 L74.4,168 L79.1,166.6 L83.8,165 L88.5,163.3 L93.3,161.4 L98,159.3 L102.7,157.1 L107.4,154.8 L112.2,152.4 L116.9,149.8 L121.6,147.1 L126.3,144.3 L131.1,141.5 L135.8,138.6 L140.5,135.5 L145.2,132.5 L150,129.4 L154.7,126.2 L159.4,123 L164.1,119.8 L168.9,116.6 L173.6,113.3 L178.3,110.1 L183,106.9 L187.8,103.7 L192.5,100.5 L197.2,97.4 L201.9,94.3 L206.7,91.2 L211.4,88.3 L216.1,85.4 L220.8,82.6 L225.6,79.9 L230.3,77.3 L235,74.8 L239.7,72.4 L244.5,70.2 L249.2,68.1 L253.9,66.1 L258.6,64.4 L263.4,62.7 L268.1,61.3 L272.8,60 L277.5,59 L282.3,58.1 L287,57.4 L291.7,57 L296.4,56.8 L301.2,56.9 L305.9,57.1 L310.6,57.7 L315.3,58.5 L320.1,59.6 L324.8,61 L329.5,62.7 L334.2,64.6 L339,66.9 L343.7,69.5 L348.4,72.5 L353.1,75.7 L357.9,79.4 L362.6,83.4 L367.3,87.7 L372,92.5 L376.8,97.6 L381.5,103.1 L386.2,109 L390.9,115.3 L395.7,122.1 L400.4,129.3 L405.1,136.9 L409.8,145 L414.6,153.5 L419.3,162.5 L424,172" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/></svg>

1. Montrer que $T'(t) = 0{,}3t(4 - t)$. En déduire les variations de $T$ et la température maximale.
2. a) Calculer $T''(t)$ et étudier son signe.
   b) En déduire l'abscisse du point d'inflexion de la courbe. Que vaut la température à ce moment ?
3. À quel instant la température monte-t-elle le plus vite ? Quelle est alors sa vitesse, avec son unité ?
4. a) Justifier que l'équation $T(t) = 39$ a une unique solution $\\alpha$ dans $[0 ; 4]$.
   b) À la calculatrice, donner un encadrement de $\\alpha$ d'amplitude $0{,}1$.
5. Au bout de trois jours, un ami du patient remarque : « La fièvre ralentit, donc la température baisse. » Que penser de cette phrase ? Utiliser $T'(3)$.`,
      solution: `**1.** $T'(t) = 0{,}6 \\times 2t - 0{,}1 \\times 3t^{2} = 1{,}2t - 0{,}3t^{2} = 0{,}3t(4 - t)$.
Sur $]0 ; 4[$, $T'(t) > 0$ ; sur $]4 ; 6]$, $T'(t) < 0$. Donc $T$ est strictement croissante sur $[0 ; 4]$, puis strictement décroissante sur $[4 ; 6]$.
Le maximum est $T(4) = 37 + 0{,}6 \\times 16 - 0{,}1 \\times 64 = 40{,}2$. La température maximale est $40{,}2$ °C.

**2. a)** $T''(t) = 1{,}2 - 0{,}6t$. Elle est positive si $t < 2$, nulle si $t = 2$, négative si $t > 2$.

**b)** $T''$ s'annule en $2$ en changeant de signe : la courbe a un point d'inflexion d'abscisse $2$. À ce moment, $T(2) = 37 + 0{,}6 \\times 4 - 0{,}1 \\times 8 = 38{,}6$ °C.

**3.** La vitesse est $T'(t)$. Sa dérivée $T''$ est positive avant $2$ et négative après : $T'$ est maximale en $t = 2$. La température monte le plus vite au bout de $2$ jours. Sa vitesse est $T'(2) = 0{,}3 \\times 2 \\times 2 = 1{,}2$ °C par jour.

**4. a)** Sur $[0 ; 4]$, $T$ est continue et strictement croissante. De plus $T(0) = 37$ et $T(4) = 40{,}2$, et $39$ est compris entre ces deux valeurs. L'équation $T(t) = 39$ a donc une unique solution dans $[0 ; 4]$.

**b)** $T(2{,}3) \\approx 38{,}96$ et $T(2{,}4) \\approx 39{,}07$. Donc $2{,}3 < \\alpha < 2{,}4$. La température dépasse $39$ °C un peu avant deux jours et demi.

**5.** $T'(3) = 0{,}3 \\times 3 \\times 1 = 0{,}9 > 0$ : la température monte encore, de $0{,}9$ °C par jour. L'ami confond deux choses.
• La **vitesse** de la montée diminue depuis le deuxième jour.
• La **température** elle-même ne baisse qu'après le quatrième jour.
Une grandeur peut donc augmenter de moins en moins vite, sans diminuer.`
    },
    {
      id: "sante-06-ds-04",
      title: "Trouver le meilleur compromis",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On étudie un médicament X. Pour une dose $d$ (en mg, avec $d \\geq 0$), l'effet attendu, noté sur $100$, est modélisé par
$$E(d) = \\frac{100d}{d + 20}.$$

1. Calculer $E(20)$ et $E(40)$. Doubler la dose double-t-il l'effet ?
2. Démontrer que $E'(d) = \\dfrac{2\\,000}{(d + 20)^{2}}$. En déduire les variations de $E$.
3. En remarquant que $E(d) = 100 - \\dfrac{2\\,000}{d + 20}$, déterminer la limite de $E$ en $+\\infty$. Interpréter.
4. Les effets indésirables augmentent avec la dose. On les modélise par $S(d) = 0{,}5d$. On mesure le bénéfice par $B(d) = E(d) - S(d)$.
   a) Calculer $B'(d)$ et montrer que $B'(d) = 0$ équivaut à $(d + 20)^{2} = 4\\,000$.
   b) En déduire la dose $d_0$ qui rend le bénéfice maximal. Donner la valeur exacte, puis l'arrondi au dixième de mg.
   c) Calculer le bénéfice maximal, arrondi au dixième.
5. Un laboratoire propose de vendre un comprimé de $100$ mg, « pour un effet plus fort ». Comparer $E(100)$ et $B(100)$ avec les valeurs obtenues pour $d_0$. Arrondir au dixième. Que conclure ?`,
      solution: `**1.** $E(20) = \\dfrac{2\\,000}{40} = 50$ et $E(40) = \\dfrac{4\\,000}{60} \\approx 66{,}7$. Doubler la dose ne double pas l'effet : il n'augmente que d'un tiers.

**2.** $E$ est un quotient, avec $u(d) = 100d$ et $v(d) = d + 20$ :
$$E'(d) = \\frac{100(d + 20) - 100d \\times 1}{(d + 20)^{2}} = \\frac{2\\,000}{(d + 20)^{2}}.$$
Cette dérivée est strictement positive : $E$ est strictement croissante sur $[0 ; +\\infty[$.

**3.** $100 - \\dfrac{2\\,000}{d + 20} = \\dfrac{100(d + 20) - 2\\,000}{d + 20} = \\dfrac{100d}{d + 20}$ : l'écriture est exacte.
Quand $d \\to +\\infty$, $\\dfrac{2\\,000}{d + 20} \\to 0$, donc $E(d) \\to 100$.
L'effet plafonne : aucune dose, même énorme, ne dépasse $100$.

**4. a)** $B'(d) = \\dfrac{2\\,000}{(d + 20)^{2}} - 0{,}5$. Donc
$$B'(d) = 0 \\iff (d + 20)^{2} = \\frac{2\\,000}{0{,}5} = 4\\,000.$$

**b)** Comme $d + 20 > 0$, on obtient $d + 20 = \\sqrt{4\\,000} = 20\\sqrt{10}$. Donc $d_0 = 20\\sqrt{10} - 20 \\approx 43{,}2$ mg.
Si $d < d_0$, alors $(d + 20)^{2} < 4\\,000$ et $B'(d) > 0$ ; si $d > d_0$, $B'(d) < 0$. Le bénéfice est donc maximal en $d_0$.

**c)** $E(d_0) = 100 - \\dfrac{2\\,000}{20\\sqrt{10}} = 100 - 10\\sqrt{10}$ et $S(d_0) = 10\\sqrt{10} - 10$. Le bénéfice maximal est
$$(100 - 10\\sqrt{10}) - (10\\sqrt{10} - 10) = 110 - 20\\sqrt{10} \\approx 46{,}8.$$

**5.** Pour $100$ mg : $E(100) = \\dfrac{10\\,000}{120} \\approx 83{,}3$ et $B(100) \\approx 83{,}3 - 50 = 33{,}3$.
Pour $d_0$ : l'effet est $100 - 10\\sqrt{10} \\approx 68{,}4$ et le bénéfice $46{,}8$.
L'effet est bien plus fort avec $100$ mg, mais les effets indésirables augmentent davantage : le bénéfice est plus faible. La dose la plus efficace n'est pas la meilleure dose. Cette conclusion dépend du modèle, en particulier du poids donné aux effets indésirables ($0{,}5$ par mg).`
    },
    {
      id: "sante-06-ds-05",
      title: "Absorption et élimination en même temps",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Quand on avale un comprimé, le médicament passe dans le sang et s'élimine en même temps. La concentration, en mg/L, est modélisée pour $t \\geq 0$ (en heures) par
$$C(t) = 12\\left(e^{-0{,}2t} - e^{-0{,}8t}\\right).$$

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de concentration de 0 à 14 heures. Elle part de 0, monte rapidement jusqu'à un maximum entre 5 et 6 mg/L un peu après 2 heures, puis décroît lentement en se rapprochant de 0." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="100" y1="28" x2="100" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="154" y1="28" x2="154" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="208" y1="28" x2="208" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="262" y1="28" x2="262" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="316" y1="28" x2="316" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="370" y1="28" x2="370" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="148" x2="424" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="88" x2="424" y2="88" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="58" x2="424" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="100" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="154" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="208" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="262" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="316" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="370" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">14</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="40" y="152" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">3</text><text x="40" y="92" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="40" y="62" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">5</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">6</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (h)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><path d="M46,208 L50.7,173.4 L55.5,144.4 L60.2,120.4 L64.9,100.7 L69.6,84.6 L74.4,71.6 L79.1,61.3 L83.8,53.4 L88.5,47.4 L93.3,43.1 L98,40.2 L102.7,38.6 L107.4,37.9 L112.2,38.2 L116.9,39.1 L121.6,40.7 L126.3,42.8 L131.1,45.2 L135.8,48 L140.5,51.1 L145.2,54.4 L150,57.9 L154.7,61.4 L159.4,65.1 L164.1,68.8 L168.9,72.5 L173.6,76.3 L178.3,80 L183,83.7 L187.8,87.4 L192.5,91 L197.2,94.6 L201.9,98.1 L206.7,101.6 L211.4,104.9 L216.1,108.2 L220.8,111.4 L225.6,114.5 L230.3,117.6 L235,120.6 L239.7,123.4 L244.5,126.2 L249.2,128.9 L253.9,131.6 L258.6,134.1 L263.4,136.6 L268.1,139 L272.8,141.3 L277.5,143.6 L282.3,145.8 L287,147.9 L291.7,149.9 L296.4,151.9 L301.2,153.8 L305.9,155.6 L310.6,157.4 L315.3,159.2 L320.1,160.8 L324.8,162.4 L329.5,164 L334.2,165.5 L339,167 L343.7,168.4 L348.4,169.7 L353.1,171 L357.9,172.3 L362.6,173.5 L367.3,174.7 L372,175.9 L376.8,177 L381.5,178 L386.2,179 L390.9,180 L395.7,181 L400.4,181.9 L405.1,182.8 L409.8,183.7 L414.6,184.5 L419.3,185.3 L424,186.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. Calculer $C(0)$ et déterminer la limite de $C$ en $+\\infty$.
2. a) Calculer $C'(t)$, puis montrer que
   $$C'(t) = 2{,}4e^{-0{,}8t}\\left(4 - e^{0{,}6t}\\right).$$
   b) En déduire que la concentration est maximale à l'instant $t_m = \\dfrac{\\ln 4}{0{,}6}$. Donner $t_m$ au centième d'heure et la concentration maximale au centième.
3. a) Calculer $C''(t)$ et montrer que $C''(t) = 0$ équivaut à $e^{0{,}6t} = 16$.
   b) En déduire que la courbe a un point d'inflexion à l'instant $2t_m$.
   c) Que se passe-t-il à cet instant pour la vitesse de variation de la concentration ?
4. On admet que, pour $t$ assez grand, $C(t)$ est très proche de $12e^{-0{,}2t}$.
   a) Calculer le rapport $\\dfrac{C(t)}{12e^{-0{,}2t}}$ et sa valeur pour $t = 8$, arrondie au millième. L'approximation est-elle bonne ?
   b) En déduire la demi-vie apparente du médicament en fin d'élimination, arrondie au dixième d'heure.
5. Un étudiant mesure la concentration à $1$ h et à $2$ h. Il constate qu'elle augmente et conclut : « Le corps n'élimine pas encore le médicament. » Expliquer son erreur.`,
      solution: `**1.** $C(0) = 12(1 - 1) = 0$. Quand $t \\to +\\infty$, $e^{-0{,}2t} \\to 0$ et $e^{-0{,}8t} \\to 0$, donc $C(t) \\to 0$ : le médicament finit par être éliminé.

**2. a)** $C'(t) = 12\\left(-0{,}2e^{-0{,}2t} + 0{,}8e^{-0{,}8t}\\right) = -2{,}4e^{-0{,}2t} + 9{,}6e^{-0{,}8t}$.
On factorise par $2{,}4e^{-0{,}8t}$, avec $e^{-0{,}2t} = e^{-0{,}8t} \\times e^{0{,}6t}$ :
$$C'(t) = 2{,}4e^{-0{,}8t}\\left(4 - e^{0{,}6t}\\right).$$

**b)** $2{,}4e^{-0{,}8t} > 0$ : $C'(t)$ a le signe de $4 - e^{0{,}6t}$. Or
$$4 - e^{0{,}6t} > 0 \\iff 0{,}6t < \\ln 4 \\iff t < \\frac{\\ln 4}{0{,}6}.$$
$C$ est croissante avant $t_m$, décroissante après : le maximum est atteint en $t_m = \\dfrac{\\ln 4}{0{,}6} \\approx 2{,}31$ h.
Avec $t_m \\approx 2{,}31$ : $12\\left(e^{-0{,}462} - e^{-1{,}848}\\right) \\approx 5{,}67$. La concentration maximale est environ $5{,}67$ mg/L.

**3. a)** $C''(t) = 0{,}48e^{-0{,}2t} - 7{,}68e^{-0{,}8t} = 0{,}48e^{-0{,}8t}\\left(e^{0{,}6t} - 16\\right)$. Donc $C''(t) = 0$ équivaut à $e^{0{,}6t} = 16$.

**b)** $e^{0{,}6t} = 16$ équivaut à $t = \\dfrac{\\ln 16}{0{,}6}$. Or $\\ln 16 = \\ln(4^{2}) = 2\\ln 4$ : cet instant est $2t_m$, soit environ $4{,}62$ h. $C''$ y passe du négatif au positif : c'est bien un point d'inflexion.

**c)** Avant $2t_m$, $C'$ diminue ; après, $C'$ augmente. $C'$ est donc minimale en $2t_m$ : c'est l'instant où la concentration **baisse le plus vite**.

**4. a)** $\\dfrac{C(t)}{12e^{-0{,}2t}} = 1 - \\dfrac{e^{-0{,}8t}}{e^{-0{,}2t}} = 1 - e^{-0{,}6t}$. Pour $t = 8$ : $1 - e^{-4{,}8} \\approx 0{,}992$. L'erreur est inférieure à $1$ % : l'approximation est bonne.

**b)** En fin d'élimination, $C(t) \\approx 12e^{-0{,}2t}$, de demi-vie $\\dfrac{\\ln 2}{0{,}2} \\approx 3{,}5$ h.

**5.** L'élimination commence dès que du médicament est dans le sang. Entre $1$ h et $2$ h, la concentration augmente parce que l'absorption apporte **plus** que ce que le corps élimine. Au pic, les deux se compensent exactement ; ensuite, l'élimination l'emporte.
Une concentration qui augmente montre donc le bilan des deux phénomènes, pas l'absence d'élimination.`
    }
  ],
  "sante-07": [
    {
      id: "sante-07-ds-01",
      title: "Un programme de rééducation",
      difficulty: 1,
      points: 4,
      statement: `Après une opération du genou, un patient marche $200$ m le premier jour. Son programme prévoit d'ajouter $50$ m chaque jour. On note $u_n$ la distance, en mètres, à parcourir le $n$-ième jour. Ainsi $u_1 = 200$.

1. Quelle est la nature de la suite $(u_n)$ ? Donner sa raison.
2. Exprimer $u_n$ en fonction de $n$. Quelle distance marche-t-il le $15$ᵉ jour ?
3. Calculer la distance totale parcourue pendant les $15$ premiers jours, en kilomètres.
4. À partir de quel jour marche-t-il au moins $1\\,500$ m ?
5. Un proche calcule qu'au bout d'un an le patient marchera plus de $18$ km par jour. Le calcul est-il juste ? La prévision est-elle raisonnable ?`,
      solution: `**1.** On ajoute toujours $50$ : la suite est arithmétique, de raison $50$.

**2.** $u_n = u_1 + (n - 1) \\times 50 = 200 + 50(n - 1) = 150 + 50n$.
$u_{15} = 150 + 50 \\times 15 = 900$. Le $15$ᵉ jour, il marche $900$ m.

**3.** Somme de $15$ termes, dont le premier est $200$ et le dernier $900$ :
$$15 \\times \\frac{200 + 900}{2} = 8\\,250.$$
Il a parcouru $8\\,250$ m, soit $8{,}25$ km.

**4.** $150 + 50n \\geq 1\\,500$ équivaut à $50n \\geq 1\\,350$, donc à $n \\geq 27$. C'est à partir du $27$ᵉ jour.

**5.** $u_{365} = 150 + 50 \\times 365 = 18\\,400$ m, soit $18{,}4$ km : le calcul est juste.
Mais la prévision n'est pas raisonnable. Le programme décrit une reprise progressive de quelques semaines. Ensuite, la distance se stabilise. Un modèle n'est valable que sur la durée pour laquelle il a été construit.

**Erreur fréquente.** Écrire $u_n = 200 + 50n$ : cette formule donnerait $250$ m dès le premier jour.`
    },
    {
      id: "sante-07-ds-02",
      title: "Le début d'une épidémie",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Une région compte $80$ nouveaux cas d'une infection pendant la semaine $0$. Tant qu'aucune mesure n'est prise, le nombre de nouveaux cas augmente de $15$ % par semaine. On note $c_n$ le nombre de nouveaux cas de la semaine $n$.

1. Montrer que $(c_n)$ est une suite géométrique. Exprimer $c_n$ en fonction de $n$.
2. Calculer le nombre de nouveaux cas attendu en semaine $4$. Arrondir à l'unité.
3. Calculer le nombre total de cas de la semaine $0$ à la semaine $7$ incluse. Arrondir à l'unité.
4. En combien de semaines entières le nombre de nouveaux cas a-t-il au moins doublé ?
5. L'hôpital peut accueillir $25$ nouveaux malades par semaine pour cette infection. On estime que $5$ % des cas sont hospitalisés.
   a) Quel nombre de nouveaux cas par semaine sature l'hôpital ?
   b) Au cours de quelle semaine ce nombre est-il dépassé, d'après le modèle ?
   c) Un responsable dit, en semaine $4$ : « L'hôpital n'a que $7$ entrées par semaine, on a le temps. » Que lui répondre ?`,
      solution: `**1.** Augmenter de $15$ %, c'est multiplier par $1{,}15$ : $c_{n+1} = 1{,}15c_n$. La suite est géométrique, de raison $1{,}15$ et de premier terme $c_0 = 80$. Donc $c_n = 80 \\times 1{,}15^{n}$.

**2.** $c_4 = 80 \\times 1{,}15^{4} \\approx 140$ nouveaux cas.

**3.** De la semaine $0$ à la semaine $7$, il y a $8$ termes :
$$80 \\times \\frac{1 - 1{,}15^{8}}{1 - 1{,}15} \\approx 1\\,098.$$
Il y a environ $1\\,098$ cas en huit semaines.

**4.** On cherche le plus petit entier $n$ tel que $1{,}15^{n} \\geq 2$. Or $1{,}15^{4} \\approx 1{,}75$ et $1{,}15^{5} \\approx 2{,}01$. Il faut $5$ semaines.

**5. a)** $\\dfrac{25}{0{,}05} = 500$ nouveaux cas par semaine.

**b)** $80 \\times 1{,}15^{n} > 500$ équivaut à $1{,}15^{n} > 6{,}25$, donc à $n > \\dfrac{\\ln 6{,}25}{\\ln 1{,}15}$. Or $\\dfrac{\\ln 6{,}25}{\\ln 1{,}15} \\approx 13{,}1$ : l'hôpital est dépassé en semaine $14$.
Vérification : $80 \\times 1{,}15^{13} \\approx 492$ et $80 \\times 1{,}15^{14} \\approx 566$.

**c)** Le nombre d'entrées est bien $0{,}05 \\times 140 = 7$. Mais la croissance est géométrique : elle double toutes les cinq semaines. Dix semaines après, l'hôpital est saturé. De plus, une mesure de protection n'agit qu'après quelques semaines. Attendre que l'hôpital soit plein, c'est agir trop tard.

**Erreur fréquente.** Prendre l'exposant $7$ dans la somme. L'exposant est le nombre de termes, ici $8$.`
    },
    {
      id: "sante-07-ds-03",
      title: "Prendre un comprimé toutes les douze heures",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un patient prend un comprimé de $300$ mg toutes les $12$ heures. Entre deux prises, il élimine $60$ % de la quantité présente dans son corps. On note $u_n$ la quantité de médicament présente, en mg, juste après la prise numéro $n$. La première prise porte le numéro $0$ : $u_0 = 300$.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quantité de médicament au cours du temps, en dents de scie. Elle part de 300 mg, baisse, puis remonte de 300 mg à chaque prise. Les sommets, 300, 420, 468 et ainsi de suite, se rapprochent d'une droite horizontale en pointillés à 500 mg." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109" y1="28" x2="109" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="361" y1="28" x2="361" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="148" x2="424" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="88" x2="424" y2="88" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="58" x2="424" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="109" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="361" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">100</text><text x="40" y="152" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">200</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">300</text><text x="40" y="92" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">400</text><text x="40" y="62" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">500</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">600</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Nombre de périodes de 12 h</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Quantité (mg)</text><line x1="46" y1="58" x2="424" y2="58" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M46,118 L51.3,124.6 L56.5,130.7 L61.8,136.4 L67,141.7 L72.3,146.6 L77.5,151.1 L82.8,155.3 L88,159.1 L93.3,162.7 L98.5,166.1 L103.8,169.1 L109,172 L109,82 L114.3,91.3 L119.5,99.8 L124.8,107.8 L130,115.2 L135.3,122 L140.5,128.3 L145.8,134.2 L151,139.6 L156.3,144.6 L161.5,149.3 L166.8,153.6 L172,157.6 L172,67.6 L177.3,77.9 L182.5,87.5 L187.8,96.3 L193,104.6 L198.2,112.2 L203.5,119.2 L208.8,125.7 L214,131.8 L219.3,137.4 L224.5,142.6 L229.8,147.4 L235,151.8 L235,61.8 L240.3,72.6 L245.5,82.5 L250.8,91.8 L256,100.3 L261.3,108.2 L266.5,115.6 L271.8,122.4 L277,128.7 L282.3,134.5 L287.5,139.9 L292.8,144.9 L298,149.5 L298,59.5 L303.2,70.5 L308.5,80.6 L313.8,89.9 L319,98.6 L324.3,106.7 L329.5,114.1 L334.8,121 L340,127.4 L345.3,133.3 L350.5,138.8 L355.8,143.9 L361,148.6 L361,58.6 L366.3,69.6 L371.5,79.8 L376.8,89.2 L382,97.9 L387.3,106 L392.5,113.5 L397.7,120.5 L403,126.9 L408.3,132.9 L413.5,138.4 L418.8,143.5 L424,148.2 L424,58.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. Calculer $u_1$ et $u_2$.
2. Justifier que, pour tout entier $n$, $u_{n+1} = 0{,}4u_n + 300$.
3. On pose $v_n = u_n - 500$.
   a) Démontrer que $(v_n)$ est géométrique. Donner sa raison et son premier terme.
   b) En déduire que $u_n = 500 - 200 \\times 0{,}4^{n}$.
4. Déterminer la limite de $(u_n)$. Quelle quantité reste-t-il, à la longue, juste avant chaque prise ?
5. À partir de quelle valeur de $n$ la quantité dépasse-t-elle $495$ mg ? Combien de comprimés le patient a-t-il alors pris ?
6. Un patient craint que « le médicament s'accumule sans fin, puisqu'on en reprend avant de l'avoir éliminé ». Que lui répondre ?`,
      solution: `**1.** Après $12$ h, il reste $40$ % de la quantité.
$u_1 = 0{,}4 \\times 300 + 300 = 420$ mg et $u_2 = 0{,}4 \\times 420 + 300 = 468$ mg.

**2.** Le patient élimine $60$ % de $u_n$ : il en reste $0{,}4u_n$. Il prend alors $300$ mg. Donc $u_{n+1} = 0{,}4u_n + 300$.

**3. a)** $v_{n+1} = u_{n+1} - 500 = 0{,}4u_n - 200 = 0{,}4(u_n - 500) = 0{,}4v_n$.
La suite $(v_n)$ est géométrique, de raison $0{,}4$ et de premier terme $v_0 = 300 - 500 = -200$.

**b)** $v_n = -200 \\times 0{,}4^{n}$, donc $u_n = v_n + 500 = 500 - 200 \\times 0{,}4^{n}$.

**4.** $0 < 0{,}4 < 1$, donc $0{,}4^{n} \\to 0$ et $u_n \\to 500$.
À la longue, il y a $500$ mg juste après chaque prise. Juste avant, il reste $0{,}4 \\times 500 = 200$ mg.

**5.** $500 - 200 \\times 0{,}4^{n} > 495$ équivaut à $0{,}4^{n} < 0{,}025$, donc à $n > \\dfrac{\\ln 0{,}025}{\\ln 0{,}4}$, car $\\ln 0{,}4 < 0$. Or $\\dfrac{\\ln 0{,}025}{\\ln 0{,}4} \\approx 4{,}03$ : la condition est vraie à partir de $n = 5$.
La première prise porte le numéro $0$ : le patient a alors pris $6$ comprimés.

**6.** La quantité ne grandit pas sans fin : elle se rapproche de $500$ mg sans dépasser cette valeur. Plus il y a de médicament, plus l'organisme en élimine entre deux prises. À l'équilibre, il élimine $60$ % de $500$, soit $300$ mg : exactement ce que contient un comprimé.
Cette réponse suppose que l'élimination reste de $60$ %. Si les reins ou le foie fonctionnent moins bien, l'équilibre est plus élevé.

**Erreur fréquente.** Conclure $n = 4$ en arrondissant $4{,}03$. On vérifie : $500 - 200 \\times 0{,}4^{4} = 494{,}88$, qui est inférieur à $495$.`
    },
    {
      id: "sante-07-ds-04",
      title: "Une prise oubliée",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un patient suit depuis longtemps un traitement : une prise de $100$ mg par jour, à heure fixe. Chaque jour, il élimine la moitié de la quantité présente dans son corps.

1. On note $q_n$ la quantité présente juste après la prise du jour $n$. Écrire la relation entre $q_{n+1}$ et $q_n$, puis montrer que la quantité d'équilibre est $200$ mg.
2. Le traitement est à l'équilibre. Le jour $1$, le patient oublie sa prise. On note $w_n$ la quantité présente le jour $n$, à l'heure habituelle, après la prise s'il y en a une. Ainsi $w_0 = 200$ et $w_1 = 100$. Il reprend ensuite son traitement normal.
   a) Calculer $w_2$, $w_3$ et $w_4$.
   b) On note $e_n = 200 - w_n$ l'écart à l'équilibre. Démontrer que, pour tout $n \\geq 1$, $e_{n+1} = \\dfrac{1}{2}e_n$.
   c) En déduire que, pour tout $n \\geq 1$, $w_n = 200 - 100 \\times 0{,}5^{n-1}$.
3. Le traitement n'est pleinement efficace que si la quantité dépasse $190$ mg à l'heure de la prise. À partir de quel jour est-ce de nouveau le cas ?
4. On étudie ce qui se passerait si le patient prenait une double dose le jour $2$. Calculer la quantité présente ce jour-là juste après la prise. La dose maximale tolérée est de $240$ mg dans le corps : est-elle dépassée ?
5. Rédiger, en deux ou trois phrases, ce que ces calculs permettent de dire sur un oubli, et ce qu'ils ne permettent pas de décider.`,
      solution: `**1.** Il reste la moitié de $q_n$, puis le patient prend $100$ mg : $q_{n+1} = 0{,}5q_n + 100$.
La valeur d'équilibre $\\ell$ vérifie $\\ell = 0{,}5\\ell + 100$, soit $0{,}5\\ell = 100$, donc $\\ell = 200$ mg.

**2. a)** • $w_2 = 0{,}5 \\times 100 + 100 = 150$ mg.
• $w_3 = 0{,}5 \\times 150 + 100 = 175$ mg.
• $w_4 = 0{,}5 \\times 175 + 100 = 187{,}5$ mg.

**b)** Pour $n \\geq 1$, $w_{n+1} = 0{,}5w_n + 100$. Donc
$$e_{n+1} = 200 - 0{,}5w_n - 100 = 100 - 0{,}5w_n = 0{,}5(200 - w_n) = \\frac{1}{2}e_n.$$

**c)** À partir du rang $1$, $(e_n)$ est géométrique, de raison $0{,}5$, avec $e_1 = 200 - 100 = 100$. Donc $e_n = 100 \\times 0{,}5^{n-1}$ et $w_n = 200 - 100 \\times 0{,}5^{n-1}$.

**3.** $w_n > 190$ équivaut à $100 \\times 0{,}5^{n-1} < 10$, soit $0{,}5^{n-1} < 0{,}1$, c'est-à-dire $2^{n-1} > 10$. Or $2^{3} = 8$ et $2^{4} = 16$ : il faut $n - 1 \\geq 4$, donc $n \\geq 5$.
Le traitement redevient pleinement efficace le jour $5$, soit quatre jours après l'oubli. En effet, $w_4 = 187{,}5$ et $w_5 = 193{,}75$.

**4.** Le jour $2$, il reste $50$ mg avant la prise. Avec une double dose : $50 + 200 = 250$ mg. La limite de $240$ mg est dépassée.

**5.** Dans ce modèle, un seul oubli fait baisser la quantité de moitié, et il faut quatre jours pour retrouver un niveau suffisant. Doubler la prise suivante dépasserait la limite tolérée.
Ces calculs ne disent pas quoi faire à un patient réel : cela dépend du médicament, de la personne et du délai depuis l'oubli. La réponse se trouve dans la notice ou auprès d'un médecin ou d'un pharmacien.`
    },
    {
      id: "sante-07-ds-05",
      title: "Prévoir le nombre de patients suivis",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Une région suit le nombre de patients atteints d'une maladie chronique. En 2025, il y en a $3\\,000$. Chaque année, $8$ % des patients sortent du suivi (guérison, décès ou départ), et $400$ nouveaux patients y entrent. On note $P_n$ le nombre de patients en $2025 + n$.

1. Calculer $P_1$ et $P_2$. Arrondir à l'unité.
2. Justifier que $P_{n+1} = 0{,}92P_n + 400$.
3. On pose $v_n = P_n - 5\\,000$.
   a) Démontrer que $(v_n)$ est géométrique.
   b) En déduire que $P_n = 5\\,000 - 2\\,000 \\times 0{,}92^{n}$.
   c) Étudier le sens de variation de $(P_n)$ et sa limite.
4. Les équipes actuelles peuvent suivre au plus $4\\,500$ patients. En quelle année cette capacité sera-t-elle dépassée ?
5. La **durée moyenne du suivi** d'un patient, en années, est environ l'inverse du taux de sortie : $d = \\dfrac{1}{0{,}08}$.
   a) Calculer $d$.
   b) Vérifier que, à l'équilibre, le nombre de patients est égal au nombre de nouveaux cas par an multiplié par $d$. Expliquer ce lien par une phrase.
6. Une campagne de prévention ferait passer le nombre de nouveaux patients de $400$ à $300$ par an.
   a) Quel serait le nouvel équilibre ?
   b) Un traitement plus efficace évite des décès : le taux de sortie passe de $8$ % à $5$ %, avec toujours $400$ nouveaux cas par an. Que devient l'équilibre ? Un journaliste conclurait-il à raison que ce traitement est un échec ?`,
      solution: `**1.** $P_1 = 0{,}92 \\times 3\\,000 + 400 = 3\\,160$.
$P_2 = 0{,}92 \\times 3\\,160 + 400 = 3\\,307{,}2$, soit environ $3\\,307$ patients.

**2.** $8$ % des patients sortent : il en reste $92$ %, soit $0{,}92P_n$. Les $400$ nouveaux patients s'ajoutent.

**3. a)** $v_{n+1} = 0{,}92P_n + 400 - 5\\,000 = 0{,}92P_n - 4\\,600 = 0{,}92(P_n - 5\\,000) = 0{,}92v_n$, car $0{,}92 \\times 5\\,000 = 4\\,600$.
$(v_n)$ est géométrique, de raison $0{,}92$, avec $v_0 = 3\\,000 - 5\\,000 = -2\\,000$.

**b)** $v_n = -2\\,000 \\times 0{,}92^{n}$, donc $P_n = 5\\,000 - 2\\,000 \\times 0{,}92^{n}$.

**c)** $0 < 0{,}92 < 1$ : la suite $(0{,}92^{n})$ est décroissante et tend vers $0$. Donc $(P_n)$ est croissante et tend vers $5\\,000$.

**4.** $5\\,000 - 2\\,000 \\times 0{,}92^{n} > 4\\,500$ équivaut à $0{,}92^{n} < 0{,}25$, donc à $n > \\dfrac{\\ln 0{,}25}{\\ln 0{,}92}$. Or $\\dfrac{\\ln 0{,}25}{\\ln 0{,}92} \\approx 16{,}6$ : le premier entier est $n = 17$. La capacité sera dépassée en $2025 + 17 = 2042$.

**5. a)** $d = \\dfrac{1}{0{,}08} = 12{,}5$ ans.

**b)** $400 \\times 12{,}5 = 5\\,000$ : c'est bien l'équilibre. À l'équilibre, chaque année, autant de patients entrent que de patients sortent. Tout se passe comme si chaque patient restait suivi $12{,}5$ ans : les patients présents seraient alors ceux qui sont entrés pendant les $12{,}5$ dernières années.

**6. a)** $\\dfrac{300}{0{,}08} = 3\\,750$ patients : l'équilibre baisse d'un quart, comme le nombre de nouveaux cas.

**b)** $\\dfrac{400}{0{,}05} = 8\\,000$ patients : l'équilibre augmente beaucoup.
Le journaliste aurait tort. Il y a plus de patients suivis parce qu'ils **vivent plus longtemps**, et non parce que plus de personnes tombent malades. Pour savoir si l'on tombe plus souvent malade, on regarde les nouveaux cas, pas le nombre total de patients.

**Erreur fréquente.** Croire que le nombre de patients finira par dépasser toute limite, parce que la suite est croissante. Une suite croissante peut avoir une limite finie.`
    }
  ],
  "sante-08": [
    {
      id: "sante-08-ds-01",
      title: "Vaccin et grippe : lire un tableau",
      difficulty: 1,
      points: 4,
      statement: `Pendant un hiver, on a suivi les $400$ résidents d'une maison de retraite.

| | Grippe | Pas de grippe | Total |
|:---|:---:|:---:|:---:|
| Vaccinés | $12$ | $228$ | $240$ |
| Non vaccinés | $24$ | $136$ | $160$ |
| Total | $36$ | $364$ | $400$ |

On choisit un résident au hasard. On note $V$ : « il est vacciné » et $G$ : « il a eu la grippe ».

1. Calculer $P(V)$, $P(G)$ et $P(V \\cap G)$.
2. Calculer $P_V(G)$ et $P_{\\overline{V}}(G)$. Que mesurent ces deux nombres ?
3. Par combien le risque de grippe est-il divisé chez les vaccinés ?
4. Calculer $P_G(V)$.
5. Un visiteur remarque : « Un tiers des malades étaient vaccinés, donc le vaccin ne protège pas. » Expliquer l'erreur, en imaginant une maison de retraite où tous les résidents seraient vaccinés.`,
      solution: `**1.** $P(V) = \\dfrac{240}{400} = 0{,}6$ ; $P(G) = \\dfrac{36}{400} = 0{,}09$ ; $P(V \\cap G) = \\dfrac{12}{400} = 0{,}03$.

**2.** $P_V(G) = \\dfrac{12}{240} = 0{,}05$ et $P_{\\overline{V}}(G) = \\dfrac{24}{160} = 0{,}15$.
Ce sont les risques de grippe : $5$ % chez les vaccinés, $15$ % chez les non-vaccinés.

**3.** $\\dfrac{0{,}15}{0{,}05} = 3$ : le risque est divisé par $3$ chez les vaccinés.

**4.** $P_G(V) = \\dfrac{12}{36} = \\dfrac{1}{3}$.

**5.** Le nombre $\\dfrac{1}{3}$ dépend du nombre de vaccinés, pas seulement de l'efficacité du vaccin. Si tous les résidents étaient vaccinés, il y aurait encore quelques malades, et ils seraient **tous** vaccinés : $P_G(V)$ vaudrait $1$, même avec un excellent vaccin.
Pour juger le vaccin, on compare les risques $P_V(G)$ et $P_{\\overline{V}}(G)$, comme à la question 2. On ne regarde pas la part de vaccinés parmi les malades.
Il s'agit ici d'une simple observation : les deux groupes n'ont peut-être pas la même santé au départ.

**Erreur fréquente.** Confondre $P_V(G)$ et $P_G(V)$ : dans le premier cas on divise par le nombre de vaccinés, dans le second par le nombre de malades.`
    },
    {
      id: "sante-08-ds-02",
      title: "Que vaut un test de dépistage positif ?",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Une maladie touche $2$ % d'une population. Un test de dépistage a une sensibilité de $95$ % et une spécificité de $90$ %. On teste une personne choisie au hasard. On note $M$ : « elle est malade » et $T$ : « le test est positif ».

<svg class="geo-svg-figure" viewBox="0 0 400 216" width="400" height="216" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré à compléter. Premier niveau : M avec la probabilité 0,02, et non M. Second niveau : pour chacun, T et non T, avec des probabilités à trouver." xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="108" r="3" fill="var(--text-main, #0f172a)"/><line x1="20" y1="108" x2="134" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="20" y1="108" x2="126" y2="151" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="72" y="74" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,02</text><text x="72" y="152" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">…</text><text x="150" y="67" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">M</text><text x="150" y="159" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">non M</text><line x1="168" y1="62" x2="296" y2="30" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="35" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">T</text><text x="228" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">…</text><line x1="168" y1="62" x2="296" y2="88" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="93" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">non T</text><text x="228" y="93" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">…</text><line x1="175" y1="154" x2="296" y2="130" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="135" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">T</text><text x="228" y="134" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">…</text><line x1="175" y1="154" x2="296" y2="188" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="193" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">non T</text><text x="228" y="189" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">…</text></svg>

1. Recopier et compléter l'arbre pondéré.
2. Calculer $P(M \\cap T)$, puis $P(T)$.
3. Calculer la valeur prédictive positive et la valeur prédictive négative du test. Arrondir au millième.
4. On teste $10\\,000$ personnes. Combien de tests positifs attend-on ? Parmi eux, combien de personnes malades ?
5. Une personne reçoit un résultat positif. Un ami lui dit : « Le test est fiable à $95$ %, tu as donc $95$ % de risques d'être malade. » Corriger cette phrase. Quel est l'intérêt du test malgré tout ?`,
      solution: `**1.** $P(\\overline{M}) = 1 - 0{,}02 = 0{,}98$. La sensibilité donne $P_M(T) = 0{,}95$, donc $P_M(\\overline{T}) = 0{,}05$. La spécificité donne $P_{\\overline{M}}(\\overline{T}) = 0{,}90$, donc $P_{\\overline{M}}(T) = 0{,}10$.

<svg class="geo-svg-figure" viewBox="0 0 400 216" width="400" height="216" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré complété. M : 0,02, puis T : 0,95 et non T : 0,05. Non M : 0,98, puis T : 0,10 et non T : 0,90." xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="108" r="3" fill="var(--text-main, #0f172a)"/><line x1="20" y1="108" x2="134" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="20" y1="108" x2="126" y2="151" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="72" y="74" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,02</text><text x="72" y="152" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,98</text><text x="150" y="67" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">M</text><text x="150" y="159" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">non M</text><line x1="168" y1="62" x2="296" y2="30" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="35" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">T</text><text x="228" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,95</text><line x1="168" y1="62" x2="296" y2="88" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="93" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">non T</text><text x="228" y="93" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,05</text><line x1="175" y1="154" x2="296" y2="130" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="135" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">T</text><text x="228" y="134" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,10</text><line x1="175" y1="154" x2="296" y2="188" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="310" y="193" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">non T</text><text x="228" y="189" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,90</text></svg>

**2.** $P(M \\cap T) = 0{,}02 \\times 0{,}95 = 0{,}019$.
D'après la formule des probabilités totales :
$$P(T) = 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}10 = 0{,}117.$$

**3.** • Valeur prédictive positive : $P_T(M) = \\dfrac{0{,}019}{0{,}117} \\approx 0{,}162$.
• $P(\\overline{T}) = 1 - 0{,}117 = 0{,}883$ et $P(\\overline{M} \\cap \\overline{T}) = 0{,}98 \\times 0{,}90 = 0{,}882$. Valeur prédictive négative : $P_{\\overline{T}}(\\overline{M}) = \\dfrac{0{,}882}{0{,}883} \\approx 0{,}999$.

**4.** On attend $0{,}117 \\times 10\\,000 = 1\\,170$ tests positifs, dont $0{,}019 \\times 10\\,000 = 190$ personnes malades. Les $980$ autres sont des faux positifs.

**5.** Les $95$ % sont la sensibilité : la probabilité d'un test positif quand on est malade. La question de la personne est inverse : être malade quand le test est positif. Cette probabilité est seulement de $16$ % environ. La maladie est rare, donc les faux positifs sont plus nombreux que les vrais.
Le test reste utile. Un résultat négatif rassure presque totalement ($99{,}9$ %). Un résultat positif fait passer le risque de $2$ % à $16$ % : il justifie un examen de confirmation, pas un diagnostic.`
    },
    {
      id: "sante-08-ds-03",
      title: "Faire le même test deux fois",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Une maladie touche $0{,}5$ % d'une population. Un test a une sensibilité de $98$ % et une spécificité de $97$ %. On teste une personne prise au hasard dans cette population.

1. Traduire l'énoncé avec les notations $M$ (malade) et $T$ (test positif), puis calculer $P(T)$.
2. Calculer la probabilité que la personne soit malade sachant que son test est positif. Arrondir au millième.
3. Les personnes positives passent le test une seconde fois. On note $T_1$ et $T_2$ : « le premier (le second) test est positif ». On suppose que, pour une personne donnée, malade ou non, les deux résultats sont indépendants.
   a) Justifier que $P_M(T_1 \\cap T_2) = 0{,}98^{2}$ et calculer $P_{\\overline{M}}(T_1 \\cap T_2)$.
   b) Calculer $P(T_1 \\cap T_2)$. Arrondir au cent-millième.
   c) En déduire la probabilité d'être malade sachant que les deux tests sont positifs. Arrondir au centième.
4. Parmi les personnes malades, quelle proportion n'a pas deux tests positifs ? Quel est l'inconvénient de cette stratégie ?
5. En réalité, certains faux positifs viennent d'une substance présente en permanence dans le sang de la personne. L'hypothèse de la question 3 est-elle alors raisonnable ? La probabilité trouvée à la question 3c est-elle trop grande ou trop petite ?`,
      solution: `**1.** $P(M) = 0{,}005$, $P_M(T) = 0{,}98$ et $P_{\\overline{M}}(\\overline{T}) = 0{,}97$, donc $P_{\\overline{M}}(T) = 0{,}03$.
$$P(T) = 0{,}005 \\times 0{,}98 + 0{,}995 \\times 0{,}03 = 0{,}03475.$$

**2.** $P_T(M) = \\dfrac{0{,}005 \\times 0{,}98}{0{,}03475} \\approx 0{,}141$. Après un seul test positif, la personne n'a qu'environ $14$ % de risques d'être malade.

**3. a)** Chez une personne malade, chaque test est positif avec la probabilité $0{,}98$, et les résultats sont indépendants : on multiplie, $0{,}98 \\times 0{,}98 = 0{,}98^{2} = 0{,}9604$.
De même, $P_{\\overline{M}}(T_1 \\cap T_2) = 0{,}03^{2} = 0{,}0009$.

**b)** $P(T_1 \\cap T_2) = 0{,}005 \\times 0{,}9604 + 0{,}995 \\times 0{,}0009 \\approx 0{,}00570$.

**c)** $\\dfrac{0{,}005 \\times 0{,}9604}{0{,}005 \\times 0{,}9604 + 0{,}995 \\times 0{,}0009} \\approx 0{,}84$. Après deux tests positifs, la probabilité d'être malade est d'environ $84$ %.

**4.** $1 - 0{,}9604 = 0{,}0396$ : environ $4$ % des malades n'ont pas deux tests positifs, contre $2$ % avec un seul test. On manque donc deux fois plus de malades. Exiger deux tests positifs évite des fausses alertes, mais laisse passer davantage de malades.

**5.** Non. Si la substance est toujours présente, la personne qui a eu un premier faux positif a de fortes chances d'en avoir un second. Les deux résultats ne sont pas indépendants : $P_{\\overline{M}}(T_1 \\cap T_2)$ est plus grande que $0{,}0009$. Il y a donc plus de faux positifs que prévu, et la probabilité de $84$ % est **trop grande**.
C'est pourquoi on confirme de préférence avec un test d'un autre type.

**Erreur fréquente.** Multiplier $0{,}141$ par $0{,}98$. Le second test met à jour la probabilité ; il ne la réduit pas.`
    },
    {
      id: "sante-08-ds-04",
      title: "Deux effets indésirables sont-ils liés ?",
      difficulty: 3,
      points: 6,
      statement: `On suit $1\\,000$ patients traités par un médicament. On note $A$ : « le patient a des vertiges » et $B$ : « le patient a des troubles du sommeil ». Le tableau donne les effectifs selon l'âge.

| | Moins de $65$ ans | $65$ ans et plus | Total |
|:---|:---:|:---:|:---:|
| Patients | $600$ | $400$ | $1\\,000$ |
| Vertiges ($A$) | $60$ | $160$ | $220$ |
| Troubles du sommeil ($B$) | $30$ | $100$ | $130$ |
| Les deux ($A \\cap B$) | $3$ | $40$ | $43$ |

On choisit un patient au hasard parmi les $1\\,000$.

1. Calculer $P(A)$, $P(B)$ et $P(A \\cap B)$. Les événements $A$ et $B$ sont-ils indépendants ?
2. Calculer $P(A \\cup B)$. Quelle est la probabilité que le patient n'ait aucun des deux effets ?
3. On choisit maintenant un patient parmi les moins de $65$ ans seulement. Les événements $A$ et $B$ sont-ils indépendants dans ce groupe ? Même question chez les $65$ ans et plus.
4. Comparer la fréquence de chaque effet dans les deux groupes d'âge.
5. Un rapport conclut : « Les vertiges provoquent des troubles du sommeil, puisque les deux effets sont liés. » À l'aide des questions précédentes, proposer une autre explication.`,
      solution: `**1.** $P(A) = \\dfrac{220}{1\\,000} = 0{,}22$, $P(B) = \\dfrac{130}{1\\,000} = 0{,}13$ et $P(A \\cap B) = \\dfrac{43}{1\\,000} = 0{,}043$.
Or $P(A) \\times P(B) = 0{,}22 \\times 0{,}13 = 0{,}0286 \\neq 0{,}043$. Les événements ne sont pas indépendants : les deux effets se rencontrent ensemble plus souvent que si le hasard seul les réunissait.

**2.** $P(A \\cup B) = 0{,}22 + 0{,}13 - 0{,}043 = 0{,}307$.
La probabilité de n'avoir aucun des deux effets est $1 - 0{,}307 = 0{,}693$.

**3.** • Moins de $65$ ans : les probabilités de $A$ et de $B$ sont $\\dfrac{60}{600} = 0{,}1$ et $\\dfrac{30}{600} = 0{,}05$. Leur produit est $0{,}005$. La probabilité d'avoir les deux est $\\dfrac{3}{600} = 0{,}005$ : il y a indépendance.
• $65$ ans et plus : $\\dfrac{160}{400} = 0{,}4$ et $\\dfrac{100}{400} = 0{,}25$. Leur produit est $0{,}1$, et $\\dfrac{40}{400} = 0{,}1$ : il y a encore indépendance.

**4.** Les vertiges touchent $10$ % des plus jeunes et $40$ % des plus âgés. Les troubles du sommeil touchent $5$ % des plus jeunes et $25$ % des plus âgés. Les deux effets sont bien plus fréquents chez les patients âgés.

**5.** À l'intérieur de chaque groupe d'âge, avoir des vertiges ne change pas la probabilité d'avoir des troubles du sommeil. Rien n'indique donc que les vertiges provoquent ces troubles.
Le lien observé sur l'ensemble vient de l'**âge**. Un patient qui a des vertiges est plus souvent âgé, et un patient âgé dort plus souvent mal. L'âge est lié aux deux effets à la fois : on dit que c'est un facteur de confusion.

**À retenir.** Deux événements peuvent être liés dans une population entière et indépendants dans chacun de ses groupes.`
    },
    {
      id: "sante-08-ds-05",
      title: "Faut-il dépister tout le monde ?",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un test de dépistage a une sensibilité de $90$ % et une spécificité de $95$ %. On note $p$ la prévalence de la maladie dans la population testée, avec $0 < p < 1$. On étudie comment la valeur prédictive positive dépend de $p$.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la valeur prédictive positive en fonction de la prévalence p, de 0 à 1. Elle part de 0, monte très vite, dépasse 0,75 avant p = 0,2, puis se rapproche lentement de 1." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="83.8" y1="28" x2="83.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="121.6" y1="28" x2="121.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="159.4" y1="28" x2="159.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="197.2" y1="28" x2="197.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="272.8" y1="28" x2="272.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="310.6" y1="28" x2="310.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="348.4" y1="28" x2="348.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="386.2" y1="28" x2="386.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="163" x2="424" y2="163" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="73" x2="424" y2="73" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="83.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,1</text><text x="121.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="159.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,3</text><text x="197.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,4</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,5</text><text x="272.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,6</text><text x="310.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,7</text><text x="348.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,8</text><text x="386.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,9</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="167" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,25</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><text x="40" y="77" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,75</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Prévalence p</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Valeur prédictive positive</text><path d="M46,208 L50.7,174.6 L55.5,151.2 L60.2,133.8 L64.9,120.4 L69.6,109.8 L74.4,101.2 L79.1,94 L83.8,88 L88.5,82.8 L93.3,78.4 L98,74.5 L102.7,71.1 L107.4,68.1 L112.2,65.4 L116.9,62.9 L121.6,60.7 L126.3,58.7 L131.1,56.9 L135.8,55.2 L140.5,53.7 L145.2,52.3 L150,51 L154.7,49.8 L159.4,48.7 L164.1,47.6 L168.9,46.6 L173.6,45.7 L178.3,44.8 L183,44 L187.8,43.3 L192.5,42.5 L197.2,41.8 L201.9,41.2 L206.7,40.6 L211.4,40 L216.1,39.4 L220.8,38.9 L225.6,38.4 L230.3,37.9 L235,37.5 L239.7,37 L244.5,36.6 L249.2,36.2 L253.9,35.8 L258.6,35.5 L263.4,35.1 L268.1,34.8 L272.8,34.4 L277.5,34.1 L282.3,33.8 L287,33.5 L291.7,33.2 L296.4,33 L301.2,32.7 L305.9,32.4 L310.6,32.2 L315.3,31.9 L320.1,31.7 L324.8,31.5 L329.5,31.3 L334.2,31.1 L339,30.9 L343.7,30.7 L348.4,30.5 L353.1,30.3 L357.8,30.1 L362.6,29.9 L367.3,29.7 L372,29.6 L376.8,29.4 L381.5,29.3 L386.2,29.1 L390.9,29 L395.7,28.8 L400.4,28.7 L405.1,28.5 L409.8,28.4 L414.6,28.3 L419.3,28.1 L424,28" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. À l'aide d'un arbre pondéré, montrer que la valeur prédictive positive est
   $$f(p) = \\frac{0{,}9p}{0{,}05 + 0{,}85p} = \\frac{18p}{1 + 17p}.$$
2. Calculer $f(0{,}01)$ et $f(0{,}2)$. Arrondir au centième.
3. a) Calculer $f'(p)$ et en déduire le sens de variation de $f$ sur $[0 ; 1]$.
   b) Traduire ce résultat par une phrase sur les tests de dépistage.
4. À partir de quelle prévalence un test positif donne-t-il plus d'une chance sur deux d'être malade ? Donner la valeur exacte et une valeur en pourcentage, arrondie au dixième.
5. La maladie touche $1$ % de la population générale, mais $20$ % des personnes exposées à un certain produit. On compare deux programmes : tester $100\\,000$ personnes de la population générale, ou tester $5\\,000$ personnes exposées.
   a) Pour chaque programme, calculer le nombre de malades détectés et le nombre de faux positifs.
   b) Quel programme recommander ? Donner un argument en faveur de chacun.`,
      solution: `**1.** On note $M$ : « malade » et $T$ : « test positif ». Alors $P(M \\cap T) = 0{,}9p$ et $P(\\overline{M} \\cap T) = 0{,}05(1 - p)$, donc
$$P(T) = 0{,}9p + 0{,}05 - 0{,}05p = 0{,}05 + 0{,}85p.$$
Ainsi $f(p) = P_T(M) = \\dfrac{0{,}9p}{0{,}05 + 0{,}85p}$. En multipliant le numérateur et le dénominateur par $20$, on obtient $\\dfrac{18p}{1 + 17p}$.

**2.** $f(0{,}01) = \\dfrac{0{,}18}{1{,}17} \\approx 0{,}15$ et $f(0{,}2) = \\dfrac{3{,}6}{4{,}4} \\approx 0{,}82$.

**3. a)** $f$ est un quotient :
$$f'(p) = \\frac{18(1 + 17p) - 18p \\times 17}{(1 + 17p)^{2}} = \\frac{18}{(1 + 17p)^{2}} > 0.$$
$f$ est strictement croissante sur $[0 ; 1]$.

**b)** Pour un même test, plus la maladie est fréquente dans la population testée, plus un résultat positif est fiable.

**4.** $\\dfrac{18p}{1 + 17p} > \\dfrac{1}{2}$ équivaut à $36p > 1 + 17p$, car $1 + 17p > 0$. Donc $19p > 1$, soit $p > \\dfrac{1}{19} \\approx 0{,}053$. Il faut une prévalence supérieure à $5{,}3$ % environ.

**5. a)** • Population générale : $1\\,000$ malades et $99\\,000$ non-malades. On détecte $0{,}9 \\times 1\\,000 = 900$ malades, avec $0{,}05 \\times 99\\,000 = 4\\,950$ faux positifs.
• Personnes exposées : $1\\,000$ malades et $4\\,000$ non-malades. On détecte $0{,}9 \\times 1\\,000 = 900$ malades, avec $0{,}05 \\times 4\\,000 = 200$ faux positifs.

**b)** Les deux programmes trouvent autant de malades. Le programme ciblé demande vingt fois moins de tests et inquiète inutilement $200$ personnes au lieu de $4\\,950$ : c'est lui qu'on recommande si les moyens sont limités.
En faveur du dépistage général : les malades non exposés ne sont trouvés que par lui. Il se justifie si la maladie est grave, bien traitée quand elle est découverte tôt, et si l'examen de confirmation est simple.

**Erreur fréquente.** Croire que la valeur prédictive est une qualité du test seul. Le même test vaut $15$ % dans un cas et $82$ % dans l'autre.`
    }
  ],
  "sante-09": [
    {
      id: "sante-09-ds-01",
      title: "Un effet indésirable fréquent",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Un médicament donne des maux de tête à $20$ % des patients. Un médecin le prescrit à $10$ patients. On suppose que les réactions de ces patients sont indépendantes. On note $X$ le nombre de patients qui ont mal à la tête. Arrondir les probabilités au millième.

1. Justifier que $X$ suit une loi binomiale. Donner ses paramètres.
2. Calculer la probabilité qu'exactement deux patients aient mal à la tête.
3. Calculer la probabilité qu'aucun patient n'ait mal à la tête, puis la probabilité qu'au moins un en ait.
4. Calculer $E(X)$. Que signifie ce nombre ?
5. Le médecin constate que quatre patients sur les dix ont mal à la tête. Il pense que son lot de médicaments est défectueux. On donne $P(X \\geq 4) \\approx 0{,}121$. Son observation est-elle surprenante ?`,
      solution: `**1.** On répète $10$ fois, de façon identique et indépendante, une épreuve à deux issues : « le patient a mal à la tête » (succès, de probabilité $0{,}2$) ou non. $X$ compte les succès : $X$ suit la loi $\\mathcal{B}(10 ; 0{,}2)$.

**2.** $P(X = 2) = \\dbinom{10}{2} \\times 0{,}2^{2} \\times 0{,}8^{8} \\approx 0{,}302$.

**3.** $P(X = 0) = 0{,}8^{10} \\approx 0{,}107$. Donc $P(X \\geq 1) = 1 - 0{,}8^{10} \\approx 0{,}893$.

**4.** $E(X) = 10 \\times 0{,}2 = 2$. Si l'on suivait un grand nombre de groupes de $10$ patients, il y aurait en moyenne $2$ patients par groupe avec des maux de tête.

**5.** Quatre cas ou plus se produisent dans environ $12$ % des groupes de $10$ patients, soit un groupe sur huit, même avec un médicament normal. Ce n'est pas surprenant : cette observation ne permet pas de conclure que le lot est défectueux.

**Erreur fréquente.** Penser que, puisque $E(X) = 2$, on doit observer exactement deux cas. Cela n'arrive que dans $30$ % des groupes environ.`
    },
    {
      id: "sante-09-ds-02",
      title: "Durée et coût d'une hospitalisation",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Pour une opération courante, on note $X$ la durée d'hospitalisation d'un patient, en jours. Sa loi est donnée par le tableau.

| $x_i$ | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|
| $P(X = x_i)$ | $0{,}3$ | $0{,}4$ | $0{,}2$ | $a$ |

1. Déterminer $a$.
2. Calculer $P(X \\geq 3)$.
3. Calculer $E(X)$, puis $V(X)$ et $\\sigma(X)$. Arrondir l'écart type au centième.
4. Le coût d'un séjour comprend un forfait de $250$ € pour l'opération et $600$ € par jour. On note $Y$ ce coût. Exprimer $Y$ en fonction de $X$, puis calculer son espérance et son écart type. Arrondir l'écart type à l'euro.
5. L'hôpital prévoit $200$ opérations dans l'année.
   a) Quel budget total faut-il prévoir, en moyenne ?
   b) Un gestionnaire s'étonne : « Une durée moyenne de $2{,}1$ jours est impossible, les durées sont entières. » Que lui répondre ?`,
      solution: `**1.** La somme des probabilités vaut $1$ : $a = 1 - (0{,}3 + 0{,}4 + 0{,}2) = 0{,}1$.

**2.** $P(X \\geq 3) = 0{,}2 + 0{,}1 = 0{,}3$.

**3.** $E(X) = 1 \\times 0{,}3 + 2 \\times 0{,}4 + 3 \\times 0{,}2 + 4 \\times 0{,}1 = 2{,}1$.
$E(X^{2}) = 1 \\times 0{,}3 + 4 \\times 0{,}4 + 9 \\times 0{,}2 + 16 \\times 0{,}1 = 5{,}3$.
$V(X) = 5{,}3 - 2{,}1^{2} = 0{,}89$ et $\\sigma(X) = \\sqrt{0{,}89} \\approx 0{,}94$ jour.

**4.** $Y = 600X + 250$.
$E(Y) = 600 \\times 2{,}1 + 250 = 1\\,510$ €.
$\\sigma(Y) = 600\\,\\sigma(X)$, et $600 \\times \\sqrt{0{,}89} \\approx 566$ €. Le forfait, identique pour tous, ne change pas la dispersion.

**5. a)** $200 \\times 1\\,510 = 302\\,000$ € en moyenne.

**b)** L'espérance est une moyenne, et non une valeur que l'on doit observer. Aucun patient ne reste $2{,}1$ jours, mais $200$ patients occupent environ $200 \\times 2{,}1 = 420$ journées de lit. C'est ce nombre qui permet de prévoir le personnel et le budget.

**Erreur fréquente.** Ajouter $250$ à l'écart type. Ajouter une constante déplace toutes les valeurs sans changer leurs écarts.`
    },
    {
      id: "sante-09-ds-03",
      title: "Détecter un effet indésirable rare",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un nouveau médicament provoque une allergie chez $3$ % des patients, mais les chercheurs ne le savent pas encore. Ils l'essaient sur $50$ volontaires, choisis dans une très grande population.

1. On note $X$ le nombre d'allergies parmi les volontaires. Quelle est la loi de $X$ ? Quelle hypothèse fait-on ?
2. Calculer la probabilité qu'aucune allergie ne soit observée. Arrondir au millième.
3. L'essai se termine sans aucune allergie. Un communiqué annonce : « Le médicament ne provoque pas d'allergie. » Cette conclusion est-elle justifiée ?
4. Combien de volontaires faut-il au minimum pour observer au moins une allergie avec une probabilité d'au moins $0{,}95$ ?
5. On ne connaît pas toujours $p$. Une règle pratique dit : « Si aucun cas n'est observé sur $n$ patients, le risque réel est sans doute inférieur à $\\dfrac{3}{n}$. »
   a) Que dit cette règle pour $n = 50$ ? pour $n = 1\\,000$ ?
   b) Vérifier la règle pour $n = 100$ : calculer la probabilité de n'observer aucun cas si $p = \\dfrac{3}{100}$. Arrondir au centième et commenter.`,
      solution: `**1.** $X$ suit la loi $\\mathcal{B}(50 ; 0{,}03)$. On suppose que les réactions des volontaires sont indépendantes et que chacun a le même risque. La population étant très grande, le choix des volontaires peut être considéré comme un tirage avec remise.

**2.** $P(X = 0) = 0{,}97^{50} \\approx 0{,}218$.

**3.** Non. Même si l'allergie existe chez $3$ % des patients, un essai sur $50$ personnes n'en montre aucune dans presque $22$ % des cas, soit plus d'une fois sur cinq. Ne rien observer ne prouve pas que le risque est nul : l'essai est trop petit.
Il faudrait écrire : « Aucune allergie n'a été observée parmi $50$ volontaires. »

**4.** On cherche $n$ tel que $1 - 0{,}97^{n} \\geq 0{,}95$ :
$$\\begin{aligned} 0{,}97^{n} \\leq 0{,}05 &\\iff n\\ln 0{,}97 \\leq \\ln 0{,}05 \\\\ &\\iff n \\geq \\frac{\\ln 0{,}05}{\\ln 0{,}97}, \\end{aligned}$$
car $\\ln 0{,}97 < 0$. Or $\\dfrac{\\ln 0{,}05}{\\ln 0{,}97} \\approx 98{,}4$ : il faut au moins $99$ volontaires.

**5. a)** Pour $n = 50$ : le risque est sans doute inférieur à $\\dfrac{3}{50} = 0{,}06$, soit $6$ %. Pour $n = 1\\,000$ : inférieur à $\\dfrac{3}{1\\,000} = 0{,}003$, soit $0{,}3$ %.

**b)** $0{,}97^{100} \\approx 0{,}05$. Si le risque valait $3$ %, on n'aurait que $5$ % de chances de ne voir aucun cas sur $100$ patients. Pour un risque plus grand, ce serait encore plus rare. Ne rien observer rend donc un risque supérieur à $3$ % peu vraisemblable, sans l'exclure tout à fait.

**Erreur fréquente.** Répondre $98$ à la question 4 en arrondissant $98{,}4$ au plus proche. Avec $98$ volontaires, la probabilité est légèrement inférieure à $0{,}95$.`
    },
    {
      id: "sante-09-ds-04",
      title: "Les rendez-vous manqués d'un centre de santé",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un centre de vaccination dispose de $20$ doses par demi-journée. Il a remarqué que chaque patient se présente à son rendez-vous avec une probabilité de $0{,}85$. Pour ne pas perdre de doses, il donne $22$ rendez-vous. On note $X$ le nombre de patients qui se présentent. On suppose que les patients se décident indépendamment les uns des autres.

1. Quelle est la loi de $X$ ? Calculer $E(X)$.
2. Exprimer avec $X$ l'événement « le centre manque de doses ». Montrer que sa probabilité est environ $0{,}137$.
3. Quelle est la probabilité qu'au moins une dose ne soit pas utilisée ? On donne $P(X = 20) \\approx 0{,}201$. Arrondir au centième.
4. Le directeur propose de donner $23$ rendez-vous. On note $Y$ le nombre de patients présents. On donne :

| $k$ | $20$ | $21$ | $22$ | $23$ |
|:---|:---:|:---:|:---:|:---:|
| $P(Y = k)$ | $0{,}232$ | $0{,}188$ | $0{,}097$ | $0{,}024$ |

   Calculer la probabilité de manquer de doses. Faut-il accepter cette proposition ?
5. Un jour de forte pluie, beaucoup de patients renoncent à venir. Quelle hypothèse du modèle n'est plus vérifiée ? Le modèle peut-il encore servir ce jour-là ?`,
      solution: `**1.** On répète $22$ fois une épreuve à deux issues, de façon indépendante, avec une probabilité de succès $0{,}85$ : $X$ suit la loi $\\mathcal{B}(22 ; 0{,}85)$. $E(X) = 22 \\times 0{,}85 = 18{,}7$. En moyenne, un peu moins de $19$ patients se présentent.

**2.** Le centre manque de doses si plus de $20$ patients se présentent, c'est-à-dire si $X \\geq 21$. Or
$$P(X = 21) = 22 \\times 0{,}85^{21} \\times 0{,}15 \\approx 0{,}1087$$
et $P(X = 22) = 0{,}85^{22} \\approx 0{,}0280$. Donc $P(X \\geq 21) \\approx 0{,}1087 + 0{,}0280 = 0{,}1367$, soit environ $0{,}137$.

**3.** Une dose au moins est perdue si $X \\leq 19$ :
$$P(X \\leq 19) = 1 - P(X = 20) - P(X \\geq 21).$$
On obtient $1 - 0{,}201 - 0{,}137 = 0{,}662$, soit environ $0{,}66$. Dans deux demi-journées sur trois, il reste au moins une dose.

**4.** $P(Y \\geq 21) \\approx 0{,}188 + 0{,}097 + 0{,}024 = 0{,}309$. Avec $23$ rendez-vous, le centre manque de doses presque une demi-journée sur trois, au lieu d'une sur sept.
La décision dépend de ce qu'on veut éviter. On perd moins de doses, mais on renvoie plus souvent des patients qui se sont déplacés. Si des doses de réserve existent, la proposition est acceptable ; sinon, $22$ rendez-vous semblent plus raisonnables.

**5.** La pluie touche tous les patients à la fois. Leurs décisions ne sont plus **indépendantes**, et la probabilité de venir n'est plus $0{,}85$ ce jour-là. La loi binomiale $\\mathcal{B}(22 ; 0{,}85)$ ne s'applique plus : le centre doit s'attendre à beaucoup plus d'absents que prévu.

**Erreur fréquente.** Traduire « manquer de doses » par $X \\geq 20$. Avec $20$ patients et $20$ doses, tout le monde est vacciné.`
    },
    {
      id: "sante-09-ds-05",
      title: "Un nouveau traitement est-il meilleur ?",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Le traitement habituel d'une maladie guérit $60$ % des patients. Une équipe essaie un nouveau traitement sur $100$ patients : $72$ guérissent.

On suppose d'abord que le nouveau traitement a exactement la même efficacité que l'ancien. On note $X$ le nombre de guérisons parmi $100$ patients.

1. Justifier que $X$ suit la loi $\\mathcal{B}(100 ; 0{,}6)$. Calculer son espérance et son écart type, arrondi au centième.
2. Calculer l'intervalle $[\\,E(X) - 2\\sigma(X) ; E(X) + 2\\sigma(X)\\,]$. Le résultat observé est-il dans cet intervalle ?
3. On donne $P(X \\leq 71) \\approx 0{,}992$. Calculer $P(X \\geq 72)$ et interpréter ce nombre.
4. Que peut-on penser de l'hypothèse « le nouveau traitement a la même efficacité que l'ancien » ?
5. Imaginons que $20$ équipes, dans le monde, testent chacune un traitement différent, et qu'aucun de ces traitements ne soit meilleur que l'ancien. Pour chaque équipe, la probabilité d'observer par hasard au moins $72$ guérisons est $0{,}008$.
   a) Quelle est la probabilité qu'au moins une équipe obtienne un tel résultat ? Arrondir au centième.
   b) Quel problème cela pose-t-il si seules les équipes qui ont de bons résultats publient leur étude ?
6. Les $100$ patients de l'essai étaient plus jeunes que les patients habituels. En quoi cela fragilise-t-il la conclusion de la question 4 ? Proposer un meilleur protocole.`,
      solution: `**1.** On considère $100$ patients indépendants, chacun guéri avec la probabilité $0{,}6$ : $X$ suit $\\mathcal{B}(100 ; 0{,}6)$.
$E(X) = 100 \\times 0{,}6 = 60$ et $\\sigma(X) = \\sqrt{100 \\times 0{,}6 \\times 0{,}4} = \\sqrt{24} \\approx 4{,}90$.

**2.** $60 - 2 \\times 4{,}90 = 50{,}2$ et $60 + 2 \\times 4{,}90 = 69{,}8$. L'intervalle est environ $[50{,}2 ; 69{,}8]$. Le résultat observé, $72$, n'y est pas.

**3.** $P(X \\geq 72) = 1 - P(X \\leq 71)$, et $1 - 0{,}992 = 0{,}008$.
Si le nouveau traitement avait la même efficacité que l'ancien, on aurait moins d'une chance sur cent d'observer un résultat au moins aussi bon, par le seul hasard.

**4.** Le résultat observé serait très rare sous cette hypothèse. On la met en doute : les données sont plutôt en faveur d'un traitement plus efficace. Ce n'est pas une preuve absolue, car un événement de probabilité $0{,}008$ peut se produire.

**5. a)** Pour les $20$ équipes, supposées indépendantes, la probabilité qu'aucune n'obtienne ce résultat est $0{,}992^{20}$. Celle qu'au moins une l'obtienne est
$$1 - 0{,}992^{20} \\approx 0{,}15.$$

**b)** Environ une fois sur sept, une équipe annoncera un traitement « plus efficace » alors qu'il ne l'est pas. Si les autres ne publient pas leurs échecs, le lecteur ne voit que ce succès dû au hasard. Il ne peut pas le remettre dans son contexte. Il faudrait connaître **tous** les essais réalisés.

**6.** Des patients plus jeunes guérissent peut-être mieux, quel que soit le traitement. Le taux de $60$ % ne serait alors pas la bonne référence pour eux. La différence pourrait venir de l'âge et non du traitement.
Un meilleur protocole : tirer au sort, parmi les mêmes patients, ceux qui reçoivent l'ancien traitement et ceux qui reçoivent le nouveau. Les deux groupes sont alors comparables, et on compare leurs taux de guérison.

**Erreur fréquente.** Dire que $0{,}008$ est la probabilité que les deux traitements se valent. C'est la probabilité du **résultat**, calculée en supposant qu'ils se valent.`
    }
  ],
  "sante-10": [
    {
      id: "sante-10-ds-01",
      title: "L'attente aux urgences",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `On relève le temps d'attente, en minutes, de $12$ patients arrivés aux urgences un matin :

$15$ ; $22$ ; $8$ ; $35$ ; $18$ ; $25$ ; $12$ ; $30$ ; $20$ ; $95$ ; $17$ ; $28$.

1. Calculer le temps d'attente moyen. Arrondir au dixième.
2. Ranger la série dans l'ordre croissant, puis déterminer la médiane.
3. Déterminer les quartiles $Q_1$ et $Q_3$, puis l'écart interquartile.
4. Le patient qui a attendu $95$ minutes avait quitté la salle d'attente pendant une heure. On retire cette valeur. Calculer la nouvelle moyenne, arrondie au dixième, et la nouvelle médiane. Quel indicateur a le plus changé ?
5. Une affiche annonce : « Temps d'attente moyen : $27$ minutes. » Un patient en déduit qu'il a une chance sur deux d'attendre plus de $27$ minutes. A-t-il raison ? Que faudrait-il afficher ?`,
      solution: `**1.** La somme des valeurs est $325$, et $\\dfrac{325}{12} \\approx 27{,}1$. L'attente moyenne est environ $27{,}1$ minutes.

**2.** Série rangée : $8$ ; $12$ ; $15$ ; $17$ ; $18$ ; $20$ ; $22$ ; $25$ ; $28$ ; $30$ ; $35$ ; $95$.
Il y a $12$ valeurs : la médiane est la moyenne de la sixième et de la septième, $\\dfrac{20 + 22}{2} = 21$ minutes.

**3.** $\\dfrac{12}{4} = 3$ : $Q_1$ est la troisième valeur, $15$ minutes. $\\dfrac{3 \\times 12}{4} = 9$ : $Q_3$ est la neuvième valeur, $28$ minutes. L'écart interquartile est $28 - 15 = 13$ minutes.

**4.** Sans la valeur $95$, la somme est $325 - 95 = 230$ pour $11$ valeurs : $\\dfrac{230}{11} \\approx 20{,}9$ minutes. La médiane est la sixième valeur, $20$ minutes.
La moyenne a perdu plus de $6$ minutes, la médiane une seule. La moyenne est sensible aux valeurs extrêmes, la médiane y résiste.

**5.** Non. C'est la **médiane** qui partage les patients en deux moitiés : un patient sur deux a attendu $21$ minutes ou plus. Dans cette série, seuls $4$ patients sur $12$ ont attendu plus de $27$ minutes.
Une affiche utile donnerait la médiane, et par exemple $Q_3$ : « La moitié des patients attendent moins de $21$ minutes, et les trois quarts, $28$ minutes au plus. »

**Erreur fréquente.** Chercher la médiane sans ranger la série.`
    },
    {
      id: "sante-10-ds-02",
      title: "Combien de médicaments par patient ?",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Dans un service de médecine, on note le nombre de médicaments pris chaque jour par $40$ patients.

| Nombre de médicaments | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $4$ | $7$ | $11$ | $9$ | $6$ | $3$ |

1. Calculer le nombre moyen de médicaments par patient. Donner la valeur exacte.
2. Calculer la variance et l'écart type. Arrondir l'écart type au centième.
3. Déterminer la médiane et les quartiles de la série.
4. Dans un second service, $60$ patients prennent en moyenne $3{,}2$ médicaments. Calculer la moyenne pour les $100$ patients des deux services. Pourquoi n'est-ce pas la moyenne des deux moyennes ?
5. On considère qu'à partir de $4$ médicaments, le risque d'interaction doit être vérifié.
   a) Quel pourcentage des patients du premier service est concerné ?
   b) Le chef de ce service dit : « La moyenne est inférieure à $3$, nous n'avons pas de problème d'interaction. » Que lui répondre ?`,
      solution: `**1.** Le total est $0 \\times 4 + 1 \\times 7 + 2 \\times 11 + 3 \\times 9 + 4 \\times 6 + 5 \\times 3 = 95$. La moyenne est $\\dfrac{95}{40} = 2{,}375$.

**2.** Moyenne des carrés :
$$\\frac{0 \\times 4 + 1 \\times 7 + 4 \\times 11 + 9 \\times 9 + 16 \\times 6 + 25 \\times 3}{40} = \\frac{303}{40} = 7{,}575.$$
$V = 7{,}575 - 2{,}375^{2} = 1{,}934375$, donc $\\sigma = \\sqrt{1{,}934375} \\approx 1{,}39$ médicament.

**3.** Effectifs cumulés : $4$ ; $11$ ; $22$ ; $31$ ; $37$ ; $40$.
• La médiane est la moyenne de la $20$ᵉ et de la $21$ᵉ valeur : toutes deux valent $2$. La médiane est $2$.
• $\\dfrac{40}{4} = 10$ : $Q_1$ est la $10$ᵉ valeur, soit $1$.
• $\\dfrac{3 \\times 40}{4} = 30$ : $Q_3$ est la $30$ᵉ valeur, soit $3$.

**4.** Le second service totalise $60 \\times 3{,}2 = 192$ médicaments. Pour les $100$ patients : $\\dfrac{95 + 192}{100} = 2{,}87$.
La moyenne des deux moyennes, $\\dfrac{2{,}375 + 3{,}2}{2} = 2{,}7875$, est différente : elle donne la même importance aux deux services, alors que le second a plus de patients.

**5. a)** $\\dfrac{6 + 3}{40} = 0{,}225$ : $22{,}5$ % des patients prennent au moins $4$ médicaments.

**b)** La moyenne ne dit rien des cas extrêmes. Ici, plus d'un patient sur cinq est concerné, alors que la moyenne est $2{,}4$. Quand on surveille un risque, on compte les patients au-dessus du seuil ; on ne regarde pas la moyenne.`
    },
    {
      id: "sante-10-ds-03",
      title: "Comparer deux antidouleurs",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On mesure la douleur sur une échelle de $0$ (aucune douleur) à $100$ (douleur maximale), deux heures après la prise d'un médicament. Le groupe A, de $80$ patients, est résumé par le diagramme en boîte ci-dessous.

<svg class="geo-svg-figure" viewBox="0 0 440 112" width="440" height="112" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en boîte du groupe A : minimum 10, premier quartile 25, médiane 40, troisième quartile 60, maximum 85." xmlns="http://www.w3.org/2000/svg"><line x1="88" y1="10" x2="88" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="88" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="121.4" y1="10" x2="121.4" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="121.4" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="154.8" y1="10" x2="154.8" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="154.8" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">20</text><line x1="188.2" y1="10" x2="188.2" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="188.2" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">30</text><line x1="221.6" y1="10" x2="221.6" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="221.6" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">40</text><line x1="255" y1="10" x2="255" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="255" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">50</text><line x1="288.4" y1="10" x2="288.4" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="288.4" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">60</text><line x1="321.8" y1="10" x2="321.8" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="321.8" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">70</text><line x1="355.2" y1="10" x2="355.2" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="355.2" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">80</text><line x1="388.6" y1="10" x2="388.6" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="388.6" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">90</text><line x1="422" y1="10" x2="422" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="422" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">100</text><line x1="88" y1="70" x2="422" y2="70" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="422" y="106" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Douleur (sur 100)</text><text x="76" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Groupe A</text><line x1="121.4" y1="34" x2="171.5" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="288.4" y1="34" x2="371.9" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="121.4" y1="27" x2="121.4" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="371.9" y1="27" x2="371.9" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="171.5" y="21" width="116.9" height="26" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="221.6" y1="21" x2="221.6" y2="47" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/></svg>

Voici les résultats des $12$ patients du groupe B :

$30$ ; $5$ ; $20$ ; $55$ ; $15$ ; $40$ ; $10$ ; $90$ ; $25$ ; $20$ ; $35$ ; $30$.

1. Lire les cinq valeurs qui résument le groupe A. Quel pourcentage de patients, environ, a une douleur comprise entre $25$ et $60$ ?
2. Déterminer le minimum, les quartiles, la médiane et le maximum du groupe B. Construire son diagramme en boîte sous celui du groupe A.
3. Calculer la moyenne du groupe B. Pourquoi est-elle plus grande que la médiane ?
4. Comparer les deux groupes à l'aide de deux indicateurs : un de position et un de dispersion.
5. Discuter chacune des trois affirmations.
   a) « La boîte du groupe A est plus longue : elle contient donc plus de patients, en proportion. »
   b) « Le patient qui souffre le plus est dans le groupe B, donc le médicament B est moins efficace. »
   c) « La médiane du groupe B est plus basse : c'est la preuve que le médicament B est meilleur. »`,
      solution: `**1.** Minimum $10$, $Q_1 = 25$, médiane $40$, $Q_3 = 60$, maximum $85$. Entre $Q_1$ et $Q_3$, il y a environ $50$ % des patients.

**2.** Série rangée : $5$ ; $10$ ; $15$ ; $20$ ; $20$ ; $25$ ; $30$ ; $30$ ; $35$ ; $40$ ; $55$ ; $90$.
• Minimum $5$ et maximum $90$.
• $\\dfrac{12}{4} = 3$ : $Q_1$ est la troisième valeur, $15$.
• La médiane est la moyenne de la sixième et de la septième : $\\dfrac{25 + 30}{2} = 27{,}5$.
• $\\dfrac{3 \\times 12}{4} = 9$ : $Q_3$ est la neuvième valeur, $35$.

<svg class="geo-svg-figure" viewBox="0 0 440 158" width="440" height="158" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux diagrammes en boîte. Groupe A : 10, 25, 40, 60, 85. Groupe B : 5, 15, 27,5, 35, 90." xmlns="http://www.w3.org/2000/svg"><line x1="88" y1="10" x2="88" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="88" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="121.4" y1="10" x2="121.4" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="121.4" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="154.8" y1="10" x2="154.8" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="154.8" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">20</text><line x1="188.2" y1="10" x2="188.2" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="188.2" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">30</text><line x1="221.6" y1="10" x2="221.6" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="221.6" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">40</text><line x1="255" y1="10" x2="255" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="255" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">50</text><line x1="288.4" y1="10" x2="288.4" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="288.4" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">60</text><line x1="321.8" y1="10" x2="321.8" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="321.8" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">70</text><line x1="355.2" y1="10" x2="355.2" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="355.2" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">80</text><line x1="388.6" y1="10" x2="388.6" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="388.6" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">90</text><line x1="422" y1="10" x2="422" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="422" y="133" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">100</text><line x1="88" y1="116" x2="422" y2="116" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="422" y="152" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Douleur (sur 100)</text><text x="76" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Groupe A</text><line x1="121.4" y1="34" x2="171.5" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="288.4" y1="34" x2="371.9" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="121.4" y1="27" x2="121.4" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="371.9" y1="27" x2="371.9" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="171.5" y="21" width="116.9" height="26" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="221.6" y1="21" x2="221.6" y2="47" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><text x="76" y="84" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Groupe B</text><line x1="104.7" y1="80" x2="138.1" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="204.9" y1="80" x2="388.6" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="104.7" y1="73" x2="104.7" y2="87" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="388.6" y1="73" x2="388.6" y2="87" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><rect x="138.1" y="67" width="66.8" height="26" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.14" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="179.9" y1="67" x2="179.9" y2="93" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/></svg>

**3.** La somme vaut $375$, et $\\dfrac{375}{12} = 31{,}25$. La moyenne dépasse la médiane, car elle est tirée vers le haut par les valeurs $55$ et surtout $90$.

**4.** • Position : la médiane est $27{,}5$ dans le groupe B, contre $40$ dans le groupe A. La douleur y est plus faible, en général.
• Dispersion : l'écart interquartile est $35 - 15 = 20$ dans le groupe B, contre $60 - 25 = 35$ dans le groupe A. Les résultats du groupe B sont plus resserrés.

**5. a)** Faux. Dans les deux cas, la boîte contient environ la moitié des patients. Une boîte plus longue signifie que les valeurs sont plus **étalées**.

**b)** Faux. Un seul patient ne suffit pas à juger un médicament. En général, on souffre moins dans le groupe B : même $Q_3$ y est plus bas que la médiane du groupe A.

**c)** C'est un indice, pas une preuve. Le groupe B ne compte que $12$ patients. On ne sait pas non plus comment les patients ont été répartis : ceux du groupe B souffraient peut-être moins au départ. Il faudrait des groupes plus grands, formés par tirage au sort.`
    },
    {
      id: "sante-10-ds-04",
      title: "Durées de séjour et nombre de lits",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un hôpital a relevé la durée de séjour de $120$ patients, en jours. Les données sont regroupées en classes.

| Durée (jours) | $[0 ; 2[$ | $[2 ; 4[$ | $[4 ; 8[$ | $[8 ; 16[$ | $[16 ; 32[$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| Effectif | $18$ | $42$ | $36$ | $18$ | $6$ |

1. En utilisant le centre des classes, calculer une valeur approchée de la durée moyenne.
2. Calculer les fréquences cumulées croissantes, en pourcentage.
3. La courbe des fréquences cumulées est tracée ci-dessous.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe des fréquences cumulées croissantes, formée de segments. Points : (0 ; 0), (2 ; 15), (4 ; 50), (8 ; 80), (16 ; 95), (32 ; 100)." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="93.3" y1="28" x2="93.3" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="140.5" y1="28" x2="140.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="187.8" y1="28" x2="187.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="282.3" y1="28" x2="282.3" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="329.5" y1="28" x2="329.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="376.8" y1="28" x2="376.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="163" x2="424" y2="163" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="73" x2="424" y2="73" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="93.3" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="140.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="187.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">16</text><text x="282.3" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">20</text><text x="329.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><text x="376.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">28</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">32</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="167" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">25</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">50</text><text x="40" y="77" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">75</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">100</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Durée (jours)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Fréquence cumulée (%)</text><path d="M46,208 L69.6,181 L93.3,118 L140.5,64 L235,37 L424,28" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="46" cy="208" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="69.6" cy="181" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="93.3" cy="118" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="140.5" cy="64" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="235" cy="37" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="424" cy="28" r="4" fill="var(--fig-bleu, #2563eb)"/></svg>

   a) Lire la médiane.
   b) Calculer une valeur approchée de $Q_1$ et de $Q_3$, en supposant les durées réparties régulièrement dans chaque classe. Arrondir au dixième.
4. Comparer la moyenne et la médiane. Comment expliquer l'écart ?
5. L'hôpital reçoit chaque jour $20$ nouveaux patients. Pour prévoir le nombre de lits, un responsable calcule $20 \\times 4 = 80$, avec la médiane ; un autre calcule $20 \\times 6 = 120$, avec la moyenne. Lequel a raison ? Que se passerait-il avec l'autre choix ?`,
      solution: `**1.** Les centres sont $1$ ; $3$ ; $6$ ; $12$ et $24$ :
$$\\frac{18 \\times 1 + 42 \\times 3 + 36 \\times 6 + 18 \\times 12 + 6 \\times 24}{120} = \\frac{720}{120} = 6.$$
La durée moyenne est d'environ $6$ jours.

**2.** Effectifs cumulés : $18$ ; $60$ ; $96$ ; $114$ ; $120$. En pourcentage :

| Moins de… | $2$ j | $4$ j | $8$ j | $16$ j | $32$ j |
|:---|:---:|:---:|:---:|:---:|:---:|
| Fréquence cumulée | $15$ % | $50$ % | $80$ % | $95$ % | $100$ % |

**3. a)** La courbe atteint $50$ % pour $4$ jours : la médiane est environ $4$ jours.

**b)** • $Q_1$ est dans la classe $[2 ; 4[$, où la fréquence passe de $15$ % à $50$ %. Il faut $25 - 15 = 10$ points sur les $35$ de la classe : $Q_1 \\approx 2 + \\dfrac{10}{35} \\times 2 \\approx 2{,}6$ jours.
• $Q_3$ est dans la classe $[4 ; 8[$, où la fréquence passe de $50$ % à $80$ % : $Q_3 \\approx 4 + \\dfrac{25}{30} \\times 4 \\approx 7{,}3$ jours.

**4.** La moyenne ($6$ jours) est nettement plus grande que la médiane ($4$ jours). Quelques patients restent très longtemps, jusqu'à $32$ jours. Ils tirent la moyenne vers le haut, sans changer la médiane.

**5.** C'est le second. Le nombre de lits dépend du **total** des journées. Chaque jour, $20$ patients arrivent, et ils utiliseront en tout $20 \\times 6 = 120$ journées de lit, en moyenne. À l'équilibre, il faut donc environ $120$ lits.
Avec $80$ lits, l'hôpital serait saturé en quelques jours : la médiane ignore les longs séjours, qui occupent pourtant beaucoup de lits.
En pratique, on ajoute une marge, car les arrivées varient d'un jour à l'autre.

**À retenir.** Pour décrire un patient typique, on donne la médiane. Pour prévoir un total, il faut la moyenne.`
    },
    {
      id: "sante-10-ds-05",
      title: "Deux lecteurs de glycémie",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `On teste deux lecteurs de glycémie avec une solution de contrôle dont la concentration exacte est $1{,}00$ g/L. Chaque appareil mesure huit fois la même solution (résultats en g/L).

| Mesure | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Lecteur A | $1{,}04$ | $1{,}05$ | $1{,}06$ | $1{,}05$ | $1{,}04$ | $1{,}06$ | $1{,}05$ | $1{,}05$ |
| Lecteur B | $0{,}94$ | $1{,}05$ | $0{,}98$ | $1{,}03$ | $0{,}96$ | $1{,}04$ | $1{,}01$ | $0{,}99$ |

1. Calculer la moyenne et l'écart type de chaque série. Arrondir les écarts types au millième.
2. Quel lecteur a la meilleure moyenne ? Quel lecteur donne les résultats les plus réguliers ?
3. On règle le lecteur A pour qu'il retire $0{,}05$ g/L à chaque mesure.
   a) Démontrer que, pour une série quelconque, retirer un même nombre $b$ à toutes les valeurs diminue la moyenne de $b$ et ne change pas l'écart type.
   b) Quels sont alors la moyenne et l'écart type du lecteur A ?
   c) Peut-on corriger le lecteur B de la même façon ?
4. Dans d'autres pays, la glycémie est donnée en mmol/L. On passe des g/L aux mmol/L en multipliant par $5{,}55$. Calculer la moyenne et l'écart type du lecteur B dans cette unité, l'écart type étant arrondi au centième.
5. Un patient se mesure une seule fois avec le lecteur B, et lit $1{,}05$ g/L. Le lendemain, il lit $0{,}97$ g/L. Il pense que son nouveau régime fait effet. Cette conclusion est-elle justifiée ? Que lui conseiller pour mieux suivre l'évolution de ses mesures ?`,
      solution: `**1.** • Lecteur A : la somme vaut $8{,}40$ et la moyenne $\\dfrac{8{,}40}{8} = 1{,}05$ g/L. Les écarts à la moyenne sont $0$ (quatre fois) et $\\pm 0{,}01$ (quatre fois). La variance est $\\dfrac{4 \\times 0{,}01^{2}}{8} = 0{,}00005$, donc $\\sigma_A = \\sqrt{0{,}00005} \\approx 0{,}007$ g/L.
• Lecteur B : la somme vaut $8{,}00$ et la moyenne $1{,}00$ g/L. Les écarts sont, en centièmes : $-6$ ; $5$ ; $-2$ ; $3$ ; $-4$ ; $4$ ; $1$ ; $-1$. La somme de leurs carrés est $36 + 25 + 4 + 9 + 16 + 16 + 1 + 1 = 108$. La variance est $\\dfrac{0{,}0108}{8} = 0{,}00135$, donc $\\sigma_B = \\sqrt{0{,}00135} \\approx 0{,}037$ g/L.

**2.** Le lecteur B a la meilleure moyenne : elle est égale à la valeur exacte. Le lecteur A est bien plus régulier : son écart type est cinq fois plus petit. Mais il se trompe toujours dans le même sens, d'environ $0{,}05$ g/L.

**3. a)** On note $x_1, \\dots, x_N$ les valeurs, $\\bar{x}$ leur moyenne, et $y_i = x_i - b$.
• Moyenne : la somme des $y_i$ est celle des $x_i$, diminuée de $N \\times b$. En divisant par $N$, on obtient $\\bar{y} = \\bar{x} - b$.
• Écart type : $y_i - \\bar{y} = (x_i - b) - (\\bar{x} - b) = x_i - \\bar{x}$. Les écarts à la moyenne sont inchangés, donc la variance et l'écart type aussi.

**b)** La moyenne devient $1{,}05 - 0{,}05 = 1{,}00$ g/L, et l'écart type reste $0{,}007$ g/L environ. Le lecteur A est alors juste et régulier.

**c)** Non. Les erreurs du lecteur B vont tantôt dans un sens, tantôt dans l'autre. Aucun nombre fixe à ajouter ou à retirer ne réduit leur dispersion.

**4.** Multiplier toutes les valeurs par $5{,}55$ multiplie la moyenne et l'écart type par $5{,}55$. La moyenne est $5{,}55$ mmol/L, et l'écart type $5{,}55 \\times \\sqrt{0{,}00135} \\approx 0{,}20$ mmol/L.

**5.** Non. L'écart entre les deux mesures est $0{,}08$ g/L, à peine plus de deux écarts types du lecteur B. Sur la **même** solution, ce lecteur a donné des valeurs allant de $0{,}94$ à $1{,}05$ g/L. La différence observée peut donc venir de l'appareil seul.
Pour suivre une évolution, il vaut mieux répéter les mesures dans les mêmes conditions, puis comparer des moyennes sur plusieurs jours : les erreurs aléatoires se compensent en partie. L'interprétation revient au médecin.`
    }
  ],
  "sante-11": [
    {
      id: "sante-11-ds-01",
      title: "Une aire à partir de prises de sang",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Un volontaire avale un comprimé. On mesure la concentration du médicament dans son sang.

| Temps (h) | $0$ | $1$ | $2$ | $4$ | $8$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| Concentration (mg/L) | $0$ | $6$ | $8$ | $5$ | $1$ |

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Points de mesure reliés par des segments : (0 ; 0), (1 ; 6), (2 ; 8), (4 ; 5), (8 ; 1). L'aire sous la ligne brisée est colorée." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="93.3" y1="28" x2="93.3" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="140.5" y1="28" x2="140.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="187.8" y1="28" x2="187.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="282.3" y1="28" x2="282.3" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="329.5" y1="28" x2="329.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="376.8" y1="28" x2="376.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="172" x2="424" y2="172" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="136" x2="424" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="100" x2="424" y2="100" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="64" x2="424" y2="64" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><path d="M46,208 L46,208 L93.3,100 L140.5,64 L235,118 L424,190 L424,208 Z" fill="var(--fig-bleu, #2563eb)" opacity="0.15"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="93.3" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="140.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="187.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="282.3" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="329.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="376.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="176" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><text x="40" y="140" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="40" y="104" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">6</text><text x="40" y="68" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">8</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (h)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><path d="M46,208 L93.3,100 L140.5,64 L235,118 L424,190" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="46" cy="208" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="93.3" cy="100" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="140.5" cy="64" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="235" cy="118" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="424" cy="190" r="4" fill="var(--fig-bleu, #2563eb)"/></svg>

1. Calculer l'aire de chacun des quatre morceaux délimités par les mesures.
2. En déduire une valeur approchée de l'aire sous la courbe (AUC) entre $0$ et $8$ h. Donner son unité.
3. Calculer la concentration moyenne sur ces $8$ heures. Arrondir au dixième.
4. Entre $4$ h et $8$ h, la vraie courbe est creusée vers le bas (convexe). La méthode des trapèzes donne-t-elle une aire trop grande ou trop petite sur cet intervalle ? Comment améliorer la précision ?
5. Un étudiant calcule la moyenne des cinq mesures et trouve $4$ mg/L. Pourquoi n'est-ce pas la concentration moyenne sur $8$ h ?`,
      solution: `**1.** Chaque aire est la largeur, multipliée par la moyenne des deux hauteurs.
• De $0$ à $1$ h : $1 \\times \\dfrac{0 + 6}{2} = 3$.
• De $1$ à $2$ h : $1 \\times \\dfrac{6 + 8}{2} = 7$.
• De $2$ à $4$ h : $2 \\times \\dfrac{8 + 5}{2} = 13$.
• De $4$ à $8$ h : $4 \\times \\dfrac{5 + 1}{2} = 12$.

**2.** $3 + 7 + 13 + 12 = 35$. L'AUC vaut environ $35$ mg·h/L : on multiplie des mg/L par des heures.

**3.** $\\dfrac{35}{8} = 4{,}375$ : la concentration moyenne est environ $4{,}4$ mg/L.

**4.** Une courbe convexe est au-dessous de ses cordes. Le segment tracé entre les deux points est donc au-dessus de la courbe : l'aire du trapèze est **trop grande**. On améliore la précision en ajoutant une ou deux prises de sang entre $4$ h et $8$ h.

**5.** Les mesures ne sont pas régulièrement espacées. Le calcul de l'étudiant donne le même poids à chaque mesure, alors que la dernière partie dure $4$ h et la première seulement $1$ h. La méthode des trapèzes tient compte de la durée de chaque intervalle.

**Erreur fréquente.** Prendre la largeur $1$ pour tous les trapèzes.`
    },
    {
      id: "sante-11-ds-02",
      title: "Exposition et clairance après une injection",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On injecte $450$ mg d'un médicament à un patient. La concentration dans son sang, en mg/L, est modélisée par $C(t) = 15e^{-0{,}3t}$, où $t \\geq 0$ est en heures.

1. Déterminer une primitive de $C$ sur $[0 ; +\\infty[$.
2. Pour $x > 0$, calculer $\\displaystyle\\int_0^x C(t)\\,dt$ en fonction de $x$.
3. En déduire l'aire totale sous la courbe, notée AUC, quand $x$ tend vers $+\\infty$. Donner son unité.
4. Quel pourcentage de l'AUC totale est obtenu pendant les $6$ premières heures ? Arrondir au dixième.
5. La clairance est $CL = \\dfrac{\\text{Dose}}{\\text{AUC}}$.
   a) Calculer la clairance de ce patient, avec son unité. Que signifie ce nombre ?
   b) Chez un autre patient, les reins éliminent deux fois moins bien : la clairance est divisée par $2$. Que devient l'AUC avec la même dose ? Quel danger cela représente-t-il ?`,
      solution: `**1.** Une primitive de $t \\mapsto e^{-0{,}3t}$ est $t \\mapsto -\\dfrac{1}{0{,}3}e^{-0{,}3t}$. Une primitive de $C$ est donc $t \\mapsto -\\dfrac{15}{0{,}3}e^{-0{,}3t} = -50e^{-0{,}3t}$.

**2.** $\\displaystyle\\int_0^x C(t)\\,dt = -50e^{-0{,}3x} - (-50e^{0}) = 50\\left(1 - e^{-0{,}3x}\\right)$.

**3.** Quand $x \\to +\\infty$, $e^{-0{,}3x} \\to 0$. Donc $\\text{AUC} = 50$ mg·h/L. On retrouve la formule du cours : $\\dfrac{C_0}{k} = \\dfrac{15}{0{,}3} = 50$.

**4.** La part obtenue en $6$ h est $1 - e^{-0{,}3 \\times 6} = 1 - e^{-1{,}8} \\approx 0{,}835$, soit $83{,}5$ %.

**5. a)** $CL = \\dfrac{450}{50} = 9$ L/h. Chaque heure, l'organisme débarrasse entièrement du médicament l'équivalent de $9$ litres de sang.

**b)** $\\text{AUC} = \\dfrac{\\text{Dose}}{CL}$ : si $CL$ est divisée par $2$, l'AUC est multipliée par $2$. Elle vaut $\\dfrac{450}{4{,}5} = 100$ mg·h/L.
L'exposition du patient est doublée, alors que la dose est normale. Un médicament sans danger peut ainsi devenir toxique. C'est pourquoi le médecin peut adapter la dose à la fonction rénale.

**Erreur fréquente.** Oublier le signe moins de la primitive : on trouverait une aire négative, ce qui est impossible pour une concentration positive.`
    },
    {
      id: "sante-11-ds-03",
      title: "Quelle part d'un comprimé arrive dans le sang ?",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On donne la même dose d'un médicament à un volontaire, une fois par injection, une fois par comprimé. Les concentrations, en mg/L, sont modélisées pour $t \\geq 0$ (en heures) par :

• injection : $I(t) = 10e^{-0{,}5t}$ ;
• comprimé : $C(t) = 4te^{-0{,}5t}$.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes de 0 à 12 heures. Injection, en pointillés : elle part de 10 mg/L et décroît. Comprimé, en trait plein : elle part de 0, atteint un maximum d'environ 3 mg/L à 2 heures, puis décroît lentement." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="77.5" y1="28" x2="77.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109" y1="28" x2="109" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="140.5" y1="28" x2="140.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="203.5" y1="28" x2="203.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="266.5" y1="28" x2="266.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="329.5" y1="28" x2="329.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="361" y1="28" x2="361" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="392.5" y1="28" x2="392.5" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="172" x2="424" y2="172" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="136" x2="424" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="100" x2="424" y2="100" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="64" x2="424" y2="64" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="77.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="109" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="140.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="203.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="266.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="329.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">9</text><text x="361" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="392.5" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">11</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="176" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><text x="40" y="140" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="40" y="104" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">6</text><text x="40" y="68" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">8</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (h)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><path d="M46,28 L50.7,41 L55.5,53.1 L60.2,64.3 L64.9,74.7 L69.6,84.3 L74.4,93.2 L79.1,101.5 L83.8,109.2 L88.5,116.4 L93.3,123 L98,129.1 L102.7,134.8 L107.4,140.1 L112.2,145 L116.9,149.6 L121.6,153.8 L126.3,157.7 L131.1,161.3 L135.8,164.7 L140.5,167.8 L145.2,170.7 L150,173.4 L154.7,175.9 L159.4,178.2 L164.1,180.4 L168.9,182.4 L173.6,184.2 L178.3,186 L183,187.6 L187.8,189 L192.5,190.4 L197.2,191.7 L201.9,192.9 L206.7,193.9 L211.4,195 L216.1,195.9 L220.8,196.8 L225.6,197.6 L230.3,198.3 L235,199 L239.7,199.7 L244.5,200.3 L249.2,200.8 L253.9,201.4 L258.6,201.8 L263.4,202.3 L268.1,202.7 L272.8,203.1 L277.5,203.4 L282.3,203.8 L287,204.1 L291.7,204.4 L296.4,204.6 L301.2,204.9 L305.9,205.1 L310.6,205.3 L315.3,205.5 L320.1,205.7 L324.8,205.8 L329.5,206 L334.2,206.1 L339,206.3 L343.7,206.4 L348.4,206.5 L353.1,206.6 L357.9,206.7 L362.6,206.8 L367.3,206.9 L372,207 L376.8,207.1 L381.5,207.1 L386.2,207.2 L390.9,207.2 L395.7,207.3 L400.4,207.4 L405.1,207.4 L409.8,207.4 L414.6,207.5 L419.3,207.5 L424,207.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-dasharray="7 4"/><path d="M46,208 L50.7,198 L55.5,189.4 L60.2,182.1 L64.9,176 L69.6,170.9 L74.4,166.7 L79.1,163.3 L83.8,160.6 L88.5,158.5 L93.3,157 L98,155.9 L102.7,155.3 L107.4,155 L112.2,155.1 L116.9,155.4 L121.6,156 L126.3,156.7 L131.1,157.6 L135.8,158.6 L140.5,159.8 L145.2,161.1 L150,162.4 L154.7,163.7 L159.4,165.2 L164.1,166.6 L168.9,168 L173.6,169.5 L178.3,171 L183,172.4 L187.8,173.9 L192.5,175.3 L197.2,176.6 L201.9,178 L206.7,179.3 L211.4,180.6 L216.1,181.9 L220.8,183.1 L225.6,184.3 L230.3,185.4 L235,186.5 L239.7,187.5 L244.5,188.6 L249.2,189.5 L253.9,190.5 L258.6,191.4 L263.4,192.2 L268.1,193.1 L272.8,193.8 L277.5,194.6 L282.3,195.3 L287,196 L291.7,196.6 L296.4,197.3 L301.2,197.8 L305.9,198.4 L310.6,198.9 L315.3,199.4 L320.1,199.9 L324.8,200.4 L329.5,200.8 L334.2,201.2 L339,201.6 L343.7,202 L348.4,202.3 L353.1,202.6 L357.9,203 L362.6,203.2 L367.3,203.5 L372,203.8 L376.8,204 L381.5,204.3 L386.2,204.5 L390.9,204.7 L395.7,204.9 L400.4,205.1 L405.1,205.3 L409.8,205.4 L414.6,205.6 L419.3,205.7 L424,205.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><text x="83.8" y="78.4" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">injection</text><text x="209.8" y="168.4" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">comprimé</text></svg>

1. Montrer que la fonction $F$ définie par $F(t) = (-8t - 16)e^{-0{,}5t}$ est une primitive de $C$.
2. Calculer $\\displaystyle\\int_0^x C(t)\\,dt$ pour $x > 0$.
3. On admet que $xe^{-0{,}5x}$ tend vers $0$ quand $x \\to +\\infty$. En déduire l'aire sous la courbe totale du comprimé.
4. Calculer l'aire sous la courbe totale de l'injection.
5. La biodisponibilité est le rapport entre l'aire du comprimé et celle de l'injection, à dose égale. La calculer et expliquer ce qu'elle signifie. Que devient le reste de la dose ?
6. Un second fabricant propose un comprimé qui contient la même dose. Son AUC est $15{,}2$ mg·h/L. On considère que deux comprimés sont équivalents si le rapport de leurs AUC est compris entre $0{,}8$ et $1{,}25$. Est-ce le cas ici ? L'égalité des AUC suffirait-elle pour dire que les deux courbes de concentration sont identiques ?`,
      solution: `**1.** On dérive un produit :
$$\\begin{aligned} F'(t) &= -8e^{-0{,}5t} + (-8t - 16) \\times (-0{,}5)e^{-0{,}5t} \\\\ &= (-8 + 4t + 8)e^{-0{,}5t} \\\\ &= 4te^{-0{,}5t} = C(t). \\end{aligned}$$
$F$ est bien une primitive de $C$.

**2.** $F(0) = -16$, donc
$$\\int_0^x C(t)\\,dt = F(x) - F(0) = 16 - (8x + 16)e^{-0{,}5x}.$$

**3.** $(8x + 16)e^{-0{,}5x} = 8xe^{-0{,}5x} + 16e^{-0{,}5x}$, et les deux termes tendent vers $0$. L'aire totale est $16$ mg·h/L.

**4.** Pour l'injection : $\\text{AUC} = \\dfrac{10}{0{,}5} = 20$ mg·h/L.

**5.** $\\dfrac{16}{20} = 0{,}8$. La biodisponibilité est $80$ % : quatre cinquièmes de la dose avalée atteignent la circulation générale. Le reste, $20$ %, n'est pas absorbé par l'intestin, ou est détruit par le foie avant d'y arriver.

**6.** $\\dfrac{15{,}2}{16} = 0{,}95$, qui est compris entre $0{,}8$ et $1{,}25$ : le critère sur l'AUC est vérifié.
Mais l'AUC mesure seulement l'exposition **totale**. Deux courbes peuvent avoir la même aire et des formes différentes : l'une avec un pic haut et bref, l'autre basse et longue. Pour comparer deux comprimés, on regarde donc aussi la concentration maximale et l'instant du pic.

**Erreur fréquente.** Oublier $F(0)$ : une primitive ne s'annule pas forcément en $0$.`
    },
    {
      id: "sante-11-ds-04",
      title: "Le volume d'air d'une inspiration",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Au repos, le débit d'air qui entre dans les poumons pendant une inspiration est modélisé par
$$d(t) = 0{,}5\\sin\\left(\\frac{\\pi t}{2{,}5}\\right),$$
pour $t$ entre $0$ et $2{,}5$ secondes, avec $d(t)$ en litres par seconde.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe du débit d'air en forme d'arche. Elle part de 0, atteint 0,5 litre par seconde à 1,25 seconde et revient à 0 à 2,5 secondes. L'aire sous l'arche est colorée." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="121.6" y1="28" x2="121.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="197.2" y1="28" x2="197.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="272.8" y1="28" x2="272.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="348.4" y1="28" x2="348.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="148" x2="424" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="88" x2="424" y2="88" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="58" x2="424" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><path d="M46,208 L46,208 L50.7,202.1 L55.5,196.2 L60.2,190.4 L64.9,184.5 L69.6,178.7 L74.4,173 L79.1,167.3 L83.8,161.6 L88.5,156.1 L93.3,150.6 L98,145.2 L102.7,139.9 L107.4,134.7 L112.2,129.6 L116.9,124.7 L121.6,119.8 L126.3,115.1 L131.1,110.6 L135.8,106.2 L140.5,101.9 L145.2,97.9 L150,93.9 L154.7,90.2 L159.4,86.6 L164.1,83.3 L168.9,80.1 L173.6,77.1 L178.3,74.3 L183,71.8 L187.8,69.4 L192.5,67.3 L197.2,65.3 L201.9,63.6 L206.7,62.1 L211.4,60.9 L216.1,59.8 L220.8,59 L225.6,58.5 L230.3,58.1 L235,58 L239.7,58.1 L244.5,58.5 L249.2,59 L253.9,59.8 L258.6,60.9 L263.4,62.1 L268.1,63.6 L272.8,65.3 L277.5,67.3 L282.3,69.4 L287,71.8 L291.7,74.3 L296.4,77.1 L301.2,80.1 L305.9,83.3 L310.6,86.6 L315.3,90.2 L320.1,93.9 L324.8,97.9 L329.5,101.9 L334.2,106.2 L339,110.6 L343.7,115.1 L348.4,119.8 L353.1,124.7 L357.8,129.6 L362.6,134.7 L367.3,139.9 L372,145.2 L376.8,150.6 L381.5,156.1 L386.2,161.6 L390.9,167.3 L395.7,173 L400.4,178.7 L405.1,184.5 L409.8,190.4 L414.6,196.2 L419.3,202.1 L424,208 L424,208 Z" fill="var(--fig-bleu, #2563eb)" opacity="0.15"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="121.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,5</text><text x="197.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="272.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1,5</text><text x="348.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2,5</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,1</text><text x="40" y="152" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,3</text><text x="40" y="92" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,4</text><text x="40" y="62" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,6</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (s)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Débit (L/s)</text><path d="M46,208 L50.7,202.1 L55.5,196.2 L60.2,190.4 L64.9,184.5 L69.6,178.7 L74.4,173 L79.1,167.3 L83.8,161.6 L88.5,156.1 L93.3,150.6 L98,145.2 L102.7,139.9 L107.4,134.7 L112.2,129.6 L116.9,124.7 L121.6,119.8 L126.3,115.1 L131.1,110.6 L135.8,106.2 L140.5,101.9 L145.2,97.9 L150,93.9 L154.7,90.2 L159.4,86.6 L164.1,83.3 L168.9,80.1 L173.6,77.1 L178.3,74.3 L183,71.8 L187.8,69.4 L192.5,67.3 L197.2,65.3 L201.9,63.6 L206.7,62.1 L211.4,60.9 L216.1,59.8 L220.8,59 L225.6,58.5 L230.3,58.1 L235,58 L239.7,58.1 L244.5,58.5 L249.2,59 L253.9,59.8 L258.6,60.9 L263.4,62.1 L268.1,63.6 L272.8,65.3 L277.5,67.3 L282.3,69.4 L287,71.8 L291.7,74.3 L296.4,77.1 L301.2,80.1 L305.9,83.3 L310.6,86.6 L315.3,90.2 L320.1,93.9 L324.8,97.9 L329.5,101.9 L334.2,106.2 L339,110.6 L343.7,115.1 L348.4,119.8 L353.1,124.7 L357.8,129.6 L362.6,134.7 L367.3,139.9 L372,145.2 L376.8,150.6 L381.5,156.1 L386.2,161.6 L390.9,167.3 L395.7,173 L400.4,178.7 L405.1,184.5 L409.8,190.4 L414.6,196.2 L419.3,202.1 L424,208" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. À quel instant le débit est-il maximal ? Que vaut-il ?
2. Expliquer pourquoi l'aire colorée représente le volume d'air inspiré. Vérifier avec les unités.
3. a) Vérifier que la fonction $D$ définie par $D(t) = -\\dfrac{1{,}25}{\\pi}\\cos\\left(\\dfrac{\\pi t}{2{,}5}\\right)$ est une primitive de $d$.
   b) En déduire que le volume inspiré est $\\dfrac{2{,}5}{\\pi}$ litre. Arrondir au centième.
4. Calculer le débit moyen pendant l'inspiration. Arrondir au centième. Un élève propose de prendre la moyenne entre le débit minimal et le débit maximal, soit $0{,}25$ L/s. Pourquoi se trompe-t-il ?
5. Une respiration complète (inspiration et expiration) dure $5$ s.
   a) Quel volume d'air entre dans les poumons en une minute ? Arrondir au dixième.
   b) L'expiration est modélisée par un débit négatif, de même forme. Que vaut l'intégrale du débit sur une respiration complète ? Que signifierait une intégrale positive sur plusieurs respirations ?`,
      solution: `**1.** Le sinus est maximal quand $\\dfrac{\\pi t}{2{,}5} = \\dfrac{\\pi}{2}$, c'est-à-dire quand $t = 1{,}25$ s. Le débit vaut alors $0{,}5$ L/s.

**2.** Pendant une très petite durée, le volume qui entre est le débit multiplié par cette durée : c'est l'aire d'une bande très fine sous la courbe. En ajoutant toutes ces bandes, on obtient l'aire totale. Pour les unités, des L/s multipliés par des s donnent bien des litres.

**3. a)** La dérivée de $t \\mapsto \\cos\\left(\\dfrac{\\pi t}{2{,}5}\\right)$ est $t \\mapsto -\\dfrac{\\pi}{2{,}5}\\sin\\left(\\dfrac{\\pi t}{2{,}5}\\right)$. Donc
$$D'(t) = \\frac{1{,}25}{\\pi} \\times \\frac{\\pi}{2{,}5}\\sin\\left(\\frac{\\pi t}{2{,}5}\\right) = 0{,}5\\sin\\left(\\frac{\\pi t}{2{,}5}\\right) = d(t).$$

**b)** $D(2{,}5) = -\\dfrac{1{,}25}{\\pi}\\cos\\pi = \\dfrac{1{,}25}{\\pi}$ et $D(0) = -\\dfrac{1{,}25}{\\pi}$. Le volume est
$$\\int_0^{2{,}5} d(t)\\,dt = D(2{,}5) - D(0) = \\frac{2{,}5}{\\pi} \\approx 0{,}80 \\text{ L}.$$

**4.** Le débit moyen est $\\dfrac{1}{2{,}5} \\times \\dfrac{2{,}5}{\\pi} = \\dfrac{1}{\\pi} \\approx 0{,}32$ L/s.
L'élève ne tient compte que de deux valeurs. Or le débit reste longtemps proche de son maximum : sa valeur moyenne est donc plus grande que $0{,}25$ L/s. Sa méthode serait juste pour un débit qui augmente régulièrement, en ligne droite.

**5. a)** En une minute, il y a $60 \\div 5 = 12$ respirations. Le volume est $12 \\times \\dfrac{2{,}5}{\\pi} \\approx 9{,}5$ L.

**b)** Le volume expiré compense le volume inspiré : l'intégrale vaut $0$. L'intégrale sur une durée donne la variation du volume d'air contenu dans les poumons.
Une intégrale positive sur plusieurs respirations signifierait que l'air s'accumule : le patient n'arrive pas à vider ses poumons avant l'inspiration suivante.`
    },
    {
      id: "sante-11-ds-05",
      title: "Un examen avec un traceur radioactif",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Pour une image des os, on injecte un traceur dont l'activité est de $500$ MBq, c'est-à-dire $5 \\times 10^{8}$ désintégrations par seconde. Sa demi-vie radioactive est de $6$ h.

1. L'activité, $t$ heures après l'injection, est $A(t) = 500e^{-\\lambda t}$ (en MBq). Montrer que $\\lambda = \\dfrac{\\ln 2}{6}$ par heure, puis que $\\lambda \\approx 3{,}21 \\times 10^{-5}$ par **seconde**.
2. Le nombre de désintégrations entre $0$ et $x$ est l'aire sous la courbe de l'activité.
   a) Exprimer cette aire en fonction de $x$ et de $\\lambda$, quand le temps est en secondes et l'activité en désintégrations par seconde.
   b) En déduire le nombre total de désintégrations, en notation scientifique, avec trois chiffres.
   c) Combien de temps faut-il pour que $95$ % des désintégrations aient eu lieu ? Donner le résultat en heures, arrondi à l'unité.
3. En réalité, le patient élimine aussi le traceur dans ses urines. Cette élimination seule aurait une demi-vie de $12$ h. L'activité dans le corps est alors $B(t) = 500e^{-(\\lambda + \\mu)t}$, avec $\\mu = \\dfrac{\\ln 2}{12}$ par heure.
   a) Démontrer que la demi-vie de $B$, appelée demi-vie effective, est $4$ h.
   b) Montrer que l'aire sous la courbe de $B$ est égale aux deux tiers de l'aire trouvée à la question 2b.
4. Chaque désintégration dépose environ $1{,}5 \\times 10^{-14}$ joule dans le corps. La **dose absorbée**, en grays (Gy), est l'énergie déposée par kilogramme. Calculer la dose moyenne absorbée par un patient de $70$ kg, en mGy, arrondie au dixième.
5. On conseille au patient de boire beaucoup d'eau après l'examen. Expliquer ce conseil à l'aide de la question 3. Un ami affirme que, « au bout de $4$ h, il n'y a plus de radioactivité » : que lui répondre ?`,
      solution: `**1.** $A(6) = 250$ donne $e^{-6\\lambda} = \\dfrac{1}{2}$, donc $6\\lambda = \\ln 2$ et $\\lambda = \\dfrac{\\ln 2}{6}$ par heure.
Une heure compte $3\\,600$ s : $\\lambda = \\dfrac{\\ln 2}{6 \\times 3\\,600} = \\dfrac{\\ln 2}{21\\,600} \\approx 3{,}21 \\times 10^{-5}$ par seconde.

**2. a)** Une primitive de $t \\mapsto e^{-\\lambda t}$ est $t \\mapsto -\\dfrac{1}{\\lambda}e^{-\\lambda t}$. L'aire est
$$\\int_0^x 5 \\times 10^{8}\\,e^{-\\lambda t}\\,dt = \\frac{5 \\times 10^{8}}{\\lambda}\\left(1 - e^{-\\lambda x}\\right).$$

**b)** Quand $x \\to +\\infty$, on obtient $\\dfrac{5 \\times 10^{8}}{\\lambda} = \\dfrac{5 \\times 10^{8} \\times 21\\,600}{\\ln 2} \\approx 1{,}56 \\times 10^{13}$ désintégrations.

**c)** On résout $1 - e^{-\\lambda x} = 0{,}95$, soit $e^{-\\lambda x} = 0{,}05$. Donc $x = \\dfrac{\\ln 20}{\\lambda}$. En heures : $\\dfrac{6\\ln 20}{\\ln 2} \\approx 26$. Il faut environ $26$ h.

**3. a)** La demi-vie de $B$ est
$$\\frac{\\ln 2}{\\lambda + \\mu} = \\frac{\\ln 2}{\\frac{\\ln 2}{6} + \\frac{\\ln 2}{12}} = \\frac{1}{\\frac{1}{6} + \\frac{1}{12}} = 4 \\text{ h}.$$

**b)** L'aire totale est l'activité de départ divisée par la constante de décroissance. Elle est donc proportionnelle à la demi-vie. Avec une demi-vie de $4$ h au lieu de $6$ h, elle est multipliée par $\\dfrac{4}{6} = \\dfrac{2}{3}$.

**4.** Nombre de désintégrations dans le corps : $\\dfrac{2}{3} \\times 1{,}56 \\times 10^{13} = 1{,}04 \\times 10^{13}$.
Énergie déposée : $1{,}04 \\times 10^{13} \\times 1{,}5 \\times 10^{-14} = 0{,}156$ J.
Dose : $\\dfrac{0{,}156}{70} \\approx 0{,}0022$ Gy, soit environ $2{,}2$ mGy.

**5.** Boire beaucoup accélère l'élimination par les urines : la demi-vie biologique diminue, donc la demi-vie effective aussi. L'aire sous la courbe, c'est-à-dire le nombre de désintégrations dans le corps, est alors plus petite. Le patient reçoit une dose plus faible.
L'ami se trompe : au bout d'**une** demi-vie effective, il reste la moitié de l'activité, soit $250$ MBq. Elle est divisée par $2$ toutes les $4$ h : au bout de $24$ h, soit six demi-vies, il en reste $\\dfrac{500}{2^{6}} \\approx 7{,}8$ MBq.

**Erreur fréquente.** Additionner les demi-vies ou en faire la moyenne. Ce sont les constantes $\\lambda$ et $\\mu$ qui s'additionnent : la demi-vie effective est plus courte que chacune des deux autres.`
    }
  ]
});

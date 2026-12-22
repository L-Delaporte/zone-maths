// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1TC4_sum(a, b) { return `${this._int(a)} ${b < 0 ? '-' : '+'} ${this._int(Math.abs(b))}`; },
_1TC4_pr(x) { return x < 0 ? `(${this._int(x)})` : this._int(x); },
_1TC4_aff(a, b) {
    const c = a === 1 ? '' : a === -1 ? '-' : this.dec(a, 4);
    return b === 0 ? `${c}x` : `${c}x ${b < 0 ? '-' : '+'} ${this.dec(Math.abs(b), 4)}`;
  },
_1TC4_affIn(a, b) {
    const c = a === 1 ? '' : a === -1 ? '-' : this.decText(a, 4);
    return b === 0 ? `${c}x` : `${c}x${b < 0 ? '-' : '+'}${this.decText(Math.abs(b), 4)}`;
  },
_1TC4_CTX: [
    { intro: (A, R) => `Une salle d'escalade ouvre avec $${A}$ adhérents ; chaque mois, $${R}$ nouveaux adhérents s'inscrivent et aucun ne part.`,
      def: '$u(n)$ le nombre d\'adhérents $n$ mois après l\'ouverture', unit: 'adhérents', per: 'mois', s: 1,
      u0: [60, 80, 90, 120, 150], r: [6, 8, 9, 12, 15, 18],
      seuil: (S) => `Au bout de combien de mois le nombre d'adhérents dépassera-t-il $${S}$ ?` },
    { intro: (A, R) => `Un lycéen dispose de $${A}$ € sur un livret ; il y dépose $${R}$ € chaque mois et le livret ne rapporte pas d'intérêts.`,
      def: '$u(n)$ la somme disponible, en euros, après $n$ mois', unit: '€', per: 'mois', s: 1,
      u0: [150, 200, 240, 300, 350], r: [20, 25, 30, 35, 40, 45],
      seuil: (S) => `Au bout de combien de mois la somme disponible dépassera-t-elle $${S}$ € ?` },
    { intro: (A, R) => `Un jeune chêne mesure $${A}$ cm lors de sa plantation, puis grandit de $${R}$ cm par an.`,
      def: '$u(n)$ la hauteur du chêne, en cm, $n$ années après la plantation', unit: 'cm', per: 'années', s: 1,
      u0: [40, 50, 60, 75, 80, 90], r: [25, 30, 35, 40, 45],
      seuil: (S) => `Au bout de combien d'années le chêne dépassera-t-il $${S}$ cm de hauteur ?` },
    { intro: (A, R) => `Une cuve de récupération d'eau de pluie contient $${A}$ L. Faute de pluie, on y prélève $${R}$ L chaque jour pour arroser un potager.`,
      def: '$u(n)$ le volume d\'eau, en litres, restant dans la cuve après $n$ jours', unit: 'L', per: 'jours', s: -1,
      u0: [1200, 1500, 1800, 2000, 2400], r: [30, 40, 45, 50, 60, 75],
      seuil: (S) => `Au bout de combien de jours le volume restant passera-t-il sous $${S}$ L ?` },
    { intro: (A, R) => `Un petit glacier de montagne a une épaisseur moyenne de $${A}$ m ; elle diminue de $${R}$ m par an.`,
      def: '$u(n)$ l\'épaisseur moyenne du glacier, en mètres, $n$ années plus tard', unit: 'm', per: 'années', s: -1,
      u0: [60, 75, 80, 90, 120], r: [2, 3, 4],
      seuil: (S) => `Au bout de combien d'années l'épaisseur moyenne passera-t-elle sous $${S}$ m ?` }
  ],
_1TC4_AFF: [
    { intro: 'Le prix d\'une course de taxi, en euros, est une fonction affine $f$ de la distance parcourue $x$, en km.', a: [1.2, 1.5, 1.6, 1.8, 2], b: [2.5, 3, 3.5, 4, 4.5], x: [3, 4, 5, 6, 8, 10, 12, 15, 20] },
    { intro: 'Le montant annuel d\'une facture d\'eau, en euros, est une fonction affine $f$ du volume consommé $x$, en m³.', a: [3.5, 4, 4.2, 4.5, 5], b: [40, 45, 50, 60, 75], x: [30, 40, 50, 60, 80, 100, 120] },
    { intro: 'La longueur d\'un ressort, en cm, est une fonction affine $f$ de la masse suspendue $x$, en kg.', a: [0.5, 0.8, 1.2, 1.5, 2, 2.5], b: [10, 12, 15, 18, 20], x: [1, 2, 3, 4, 5, 6, 8] },
    { intro: 'Au-dessus d\'une vallée, la température de l\'air, en °C, est modélisée par une fonction affine $f$ de l\'altitude $x$, en km.', a: [-6, -6.5, -7], b: [12, 14, 15, 16, 18, 20], x: [0.5, 1, 1.5, 2, 2.5, 3] }
  ],
gen_1TC4(tier) {
    const g4 = this._g4X('1TC4', tier, [4, 3, 3, 3][tier - 1]);
    if (g4) return g4;
    const T = '1TC4';
    const I = (x) => this._int(x);
    const D = (x) => this.dec(x, 4);
    const sum = (a, b) => this._1TC4_sum(a, b);
    const pr = (x) => this._1TC4_pr(x);
    const ENT = 'Saisir un nombre entier.';
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        let u0 = 0; while (u0 === 0) u0 = this.randInt(-20, 90);
        const r = this.randChoice([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15]);
        const n = this.randInt(6, 25);
        const ans = u0 + n * r;
        return this._xa([String(ans), this._VAL], T, 1, 'Terme d\'une suite arithmétique',
          'Calculer un terme d\'une suite arithmétique',
          `La suite $u$ est arithmétique, de premier terme $u(0) = ${u0}$ et de raison $${r}$. Calculer $u(${n})$.`,
          `$${ans}$`,
          [`$${u0 + (n - 1) * r}$`, `$${n * r}$`, `$${u0 + (n + 1) * r}$`, `$${u0 + r}$`],
          'Pour une suite arithmétique, on part de $u(0)$ et on ajoute $n$ fois la raison : $u(n) = u(0) + n \\times r$.',
          `Écris $u(${n}) = ${u0} + ${n} \\times ${pr(r)}$, puis effectue le calcul.`,
          `$u(${n}) = ${u0} + ${n} \\times ${pr(r)} = ${sum(u0, n * r)} = ${ans}$.`
        );
      }
      if (fam === 1) {
        const c = this.randChoice(this._1TC4_CTX);
        const u0 = this.randChoice(c.u0); const r = this.randChoice(c.r);
        const op = c.s > 0 ? '+' : '-';
        return this._xa('keep', T, 1, 'Relation de récurrence',
          'Reconnaître une croissance linéaire',
          `${c.intro(I(u0), I(r))} On note ${c.def}, avec $u(0) = ${I(u0)}$. Quelle relation vérifie la suite $u$ pour tout entier naturel $n$ ?`,
          `$u(n+1) = u(n) ${op} ${I(r)}$`,
          [`$u(n+1) = ${D(1 + c.s * r / 100)} \\times u(n)$`, `$u(n+1) = u(n) ${op} ${I(u0)}$`, `$u(n+1) = ${I(u0)} ${op} ${I(r)}n$`, `$u(n+1) = ${I(r)} \\times u(n)$`],
          'Demande-toi ce qui se passe d\'une étape à la suivante : ajoute-t-on (ou retire-t-on) toujours la même quantité, ou multiplie-t-on par un même nombre ?',
          `Chaque ${c.per === 'mois' ? 'mois' : c.per === 'jours' ? 'jour' : 'année'}, la quantité change de $${I(r)}$ ${c.unit} : exprime $u(n+1)$ à l'aide de $u(n)$.`,
          `Pour passer d'une étape à la suivante, on ${c.s > 0 ? 'ajoute' : 'retire'} toujours $${I(r)}$ : $u(n+1) = u(n) ${op} ${I(r)}$. La suite $u$ est arithmétique de raison $${c.s * r}$ et de premier terme $u(0) = ${I(u0)}$.`
        );
      }
      if (fam === 2) {
        const k = this.randInt(2, 12);
        const r = this.randChoice([-8, -6, -5, -4, -3, 3, 4, 5, 6, 7, 9, 12]);
        let A = 0; while (A === 0) A = this.randInt(-15, 60);
        const B = A + r; const C = B + r; const ans = C + r;
        return this._xa([String(ans), this._VAL], T, 1, 'Raison et termes suivants',
          'Calculer un terme d\'une suite arithmétique',
          `La suite $u$ est arithmétique et l'on sait que $u(${k}) = ${A}$ et $u(${k + 1}) = ${B}$. Calculer $u(${k + 3})$.`,
          `$${ans}$`,
          [`$${C}$`, `$${B + 3 * r}$`, `$${A + 3}$`, `$${ans + 2 * r}$`],
          'Dans une suite arithmétique, la différence entre deux termes consécutifs est constante : c\'est la raison.',
          `La raison vaut $u(${k + 1}) - u(${k}) = ${B} - ${pr(A)}$ ; ajoute-la autant de fois qu'il le faut à $u(${k + 1})$.`,
          `$r = ${B} - ${pr(A)} = ${r}$. Puis $u(${k + 2}) = ${sum(B, r)} = ${C}$ et $u(${k + 3}) = ${sum(C, r)} = ${ans}$.`
        );
      }
      const isF = Math.random() < 0.5;
      const r = this.randChoice([-12, -7, -5, -3, -2, -0.5, 0.5, 2, 3, 4, 6, 9]);
      const b = this.randInt(-20, 40) || 5;
      const cr = r > 0;
      if (isF) {
        return this._xa('keep', T, 1, 'Sens de variation d\'une fonction affine',
          'Relier le coefficient directeur et le sens de variation',
          `On considère la fonction affine $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this._1TC4_aff(r, b)}$. Quel est son sens de variation ?`,
          cr ? '$f$ est croissante sur $\\mathbb{R}$' : '$f$ est décroissante sur $\\mathbb{R}$',
          [cr ? '$f$ est décroissante sur $\\mathbb{R}$' : '$f$ est croissante sur $\\mathbb{R}$', '$f$ est constante sur $\\mathbb{R}$', `$f$ change de sens de variation en $x = ${D(b)}$`],
          'Le sens de variation d\'une fonction affine $x \\mapsto ax + b$ ne dépend que du signe de son coefficient directeur $a$.',
          `Le coefficient directeur est $${D(r)}$ : est-il positif ou négatif ?`,
          `Le coefficient directeur $a = ${D(r)}$ est ${cr ? 'positif' : 'négatif'}, donc $f$ est ${cr ? 'croissante' : 'décroissante'} sur $\\mathbb{R}$ (l'ordonnée à l'origine $${D(b)}$ n'intervient pas).`
        );
      }
      const ri = Math.round(r) || 3;
      const cri = ri > 0;
      return this._xa('keep', T, 1, 'Sens de variation d\'une suite arithmétique',
        'Déterminer le sens de variation d\'une suite arithmétique',
        `La suite $u$ est définie par $u(0) = ${b}$ et, pour tout entier naturel $n$, $u(n+1) = u(n) ${ri < 0 ? '-' : '+'} ${Math.abs(ri)}$. Quel est son sens de variation ?`,
        cri ? 'La suite $u$ est croissante' : 'La suite $u$ est décroissante',
        [cri ? 'La suite $u$ est décroissante' : 'La suite $u$ est croissante', 'La suite $u$ est constante', `La suite $u$ est ${b < 0 ? 'croissante' : 'décroissante'} puis ${b < 0 ? 'décroissante' : 'croissante'}`],
        'Une suite arithmétique est croissante si sa raison est positive, décroissante si elle est négative.',
        `Identifie la raison : de combien varie $u(n)$ quand on passe au rang suivant ?`,
        `La suite est arithmétique de raison $${ri}$, ${cri ? 'positive' : 'négative'} : pour tout $n$, $u(n+1) - u(n) = ${ri}$, donc la suite $u$ est ${cri ? 'croissante' : 'décroissante'} (le premier terme n'intervient pas).`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const ctx = this.randChoice([
          ['Un festival a accueilli', 'spectateurs lors de sa 1re édition', 'spectateurs de plus à chaque édition', 'le nombre de spectateurs de la $n$-ième édition', 'Combien de spectateurs la', 'édition accueillera-t-elle selon ce modèle ?', [1200, 1500, 1800, 2400, 3000], [150, 180, 200, 250, 320]],
          ['Une association a planté', 'arbres la 1re année de son projet', 'arbres de plus chaque année', 'le nombre d\'arbres plantés la $n$-ième année', 'Combien d\'arbres l\'association plantera-t-elle la', 'année du projet selon ce modèle ?', [40, 60, 75, 80, 120], [12, 15, 18, 20, 25]],
          ['Un site de covoiturage a enregistré', 'trajets la 1re semaine', 'trajets de plus chaque semaine', 'le nombre de trajets la $n$-ième semaine', 'Combien de trajets enregistrera-t-il la', 'semaine selon ce modèle ?', [350, 420, 500, 640, 800], [35, 40, 45, 60, 75]]
        ]);
        const u1 = this.randChoice(ctx[6]); const r = this.randChoice(ctx[7]);
        const n = this.randInt(8, 30);
        const ans = u1 + (n - 1) * r;
        return this._xa([String(ans), this._VAL], T, 2, 'Terme de rang n (départ au rang 1)',
          'Calculer un terme d\'une suite arithmétique',
          `${ctx[0]} $${I(u1)}$ ${ctx[1]}. On suppose qu'il y a ensuite $${I(r)}$ ${ctx[2]}. On note $u(n)$ ${ctx[3]}, de sorte que $u(1) = ${I(u1)}$. ${ctx[4]} $${n}$e ${ctx[5]}`,
          `$${I(ans)}$`,
          [`$${I(u1 + n * r)}$`, `$${I(n * r)}$`, `$${I(u1 + (n - 2) * r)}$`, `$${I(u1 * n)}$`],
          'Lorsque la suite commence au rang $1$, on passe de $u(1)$ à $u(n)$ en ajoutant $(n - 1)$ fois la raison : $u(n) = u(1) + (n - 1)r$.',
          `Ici $u(${n}) = ${I(u1)} + (${n} - 1) \\times ${I(r)}$.`,
          `La suite est arithmétique de raison $${I(r)}$ et de premier terme $u(1) = ${I(u1)}$, donc $u(${n}) = ${I(u1)} + ${n - 1} \\times ${I(r)} = ${I(u1)} + ${I((n - 1) * r)} = ${I(ans)}$ (et non $${I(u1 + n * r)}$, qui correspondrait à $${n}$ ajouts de la raison).`
        );
      }
      if (fam === 1) {
        const c = this.randChoice(this._1TC4_AFF);
        const a = this.randChoice(c.a); const b = this.randChoice(c.b);
        const [x1, x2] = this.pickDistinct ? this.pickDistinct(c.x, 2).sort((p, q) => p - q) : [c.x[0], c.x[1]];
        const y1 = this._r(a * x1 + b); const y2 = this._r(a * x2 + b);
        const dy = this._r(y2 - y1); const dx = this._r(x2 - x1);
        return this._xa([this._1TC4_affIn(a, b), 'Saisir l\'expression de f(x) sous la forme ax+b (par exemple 2,5x+3).', null, 'developpement'], T, 2, 'Fonction affine définie par deux valeurs',
          'Déterminer une fonction affine à partir de deux valeurs',
          `${c.intro} On sait que $f(${D(x1)}) = ${D(y1)}$ et $f(${D(x2)}) = ${D(y2)}$. Déterminer l'expression de $f(x)$.`,
          `$f(x) = ${this._1TC4_aff(a, b)}$`,
          [`$f(x) = ${this._1TC4_aff(b, a)}$`, `$f(x) = ${this._1TC4_aff(-a, this._r(y1 + a * x1))}$`, `$f(x) = ${this._1TC4_aff(a, this._r(y2 - a * x1))}$`],
          'Le coefficient directeur est le quotient de la variation des images par la variation des abscisses ; on obtient ensuite l\'ordonnée à l\'origine à l\'aide d\'une des deux valeurs.',
          `Calcule $a = \\frac{${D(y2)} - ${this._1TC4_pr(y1)}}{${D(x2)} - ${D(x1)}}$.`,
          `$a = \\frac{${D(y2)} - ${this._1TC4_pr(y1)}}{${D(x2)} - ${D(x1)}} = ${D(dy)} \\div ${D(dx)} = ${D(a)}$. Puis $f(${D(x1)}) = ${D(a)} \\times ${D(x1)} + b = ${D(y1)}$, d'où $b = ${D(y1)} - ${this._1TC4_pr(this._r(a * x1))} = ${D(b)}$. Donc $f(x) = ${this._1TC4_aff(a, b)}$.`
        );
      }
      const p = this.randInt(1, 6); const q = p + this.randInt(3, 8);
      const r = this.randChoice([-9, -7, -6, -4, -3, 3, 4, 5, 6, 8, 11, 14]);
      let A = 0; while (A === 0) A = this.randInt(-20, 80); const B = A + (q - p) * r;
      return this._xa([String(r), this._VAL], T, 2, 'Raison à partir de deux termes',
        'Déterminer la raison d\'une suite arithmétique',
        `La suite $u$ est arithmétique, avec $u(${p}) = ${A}$ et $u(${q}) = ${B}$. Quelle est sa raison ?`,
        `$${r}$`,
        [`$${B - A}$`, `$${-r}$`, `$${this.frac(B - A, q - p + 1)}$`, `$${this.frac(B, q)}$`],
        'Entre deux termes d\'une suite arithmétique, l\'écart est égal à la raison multipliée par l\'écart entre les rangs.',
        `De $u(${p})$ à $u(${q})$, on ajoute $${q - p}$ fois la raison : $${q - p}r = ${B} - ${pr(A)}$.`,
        `$u(${q}) - u(${p}) = ${q - p}r$, soit $${q - p}r = ${B} - ${pr(A)} = ${B - A}$, donc $r = ${B - A} \\div ${q - p} = ${r}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const c = this.randChoice(this._1TC4_CTX);
        const u0 = this.randChoice(c.u0); const r = this.randChoice(c.r);
        const k = this.randInt(8, 22);
        const step = u0 >= 500 ? 50 : 10;
        let S = Math.round((u0 + c.s * r * k + c.s * this.randInt(1, r - 1)) / step) * step;
        if (c.s < 0 && S <= 0) S = step;
        let N = 0; while (c.s > 0 ? u0 + r * N <= S : u0 - r * N >= S) N++;
        const lim = this.frac(c.s > 0 ? S - u0 : u0 - S, r);
        const exact = !/frac/.test(lim);
        const ineq = c.s > 0 ? `${I(u0)} + ${I(r)}n > ${I(S)}` : `${I(u0)} - ${I(r)}n < ${I(S)}`;
        return this._xa([String(N), ENT], T, 3, 'Seuil d\'une croissance linéaire',
          'Déterminer un seuil',
          `${c.intro(I(u0), I(r))} On note ${c.def}. ${c.seuil(I(S))}`,
          `$${N}$`,
          [`$${N - 1}$`, `$${N + 1}$`, `$${Math.floor(S / r)}$`, `$${N + 2}$`],
          'Exprime $u(n)$ en fonction de $n$, résous l\'inéquation qui traduit la question, puis retiens le plus petit entier qui convient.',
          `Pour tout $n$, $u(n) = ${c.s > 0 ? sum(u0, r) : sum(u0, -r)}n$ : résous $${ineq}$.`,
          `La suite $u$ est arithmétique de raison $${c.s * r}$, donc $u(n) = ${c.s > 0 ? sum(u0, r) : sum(u0, -r)}n$. Puis $${ineq} \\iff ${I(r)}n > ${I(c.s > 0 ? S - u0 : u0 - S)} \\iff n > ${lim}$.${exact ? ` Pour $n = ${lim}$, on a exactement $u(n) = ${I(S)}$, ce qui ne suffit pas.` : ''} Le plus petit entier qui convient est $${N}$ : $u(${N - 1}) = ${I(u0 + c.s * r * (N - 1))}$ et $u(${N}) = ${I(u0 + c.s * r * N)}$. Réponse : au bout de $${N}$ ${c.per}.`
        );
      }
      if (fam === 1) {
        const p = this.randInt(2, 6); const q = p + this.randInt(3, 6);
        const r = this.randChoice([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 12]);
        let A = 0; while (A === 0) A = this.randInt(-30, 90); const B = A + (q - p) * r;
        const m = this.randInt(20, 60);
        const ans = A + (m - p) * r;
        return this._xa([String(ans), this._VAL], T, 3, 'Terme lointain à partir de deux termes',
          'Calculer un terme d\'une suite arithmétique',
          `La suite $u$ est arithmétique, avec $u(${p}) = ${A}$ et $u(${q}) = ${B}$. Calculer $u(${m})$.`,
          `$${ans}$`,
          [`$${A + m * r}$`, `$${B + (m - p) * r}$`, `$${A + (m - p) * (B - A)}$`, `$${ans - r}$`],
          'Commence par la raison : l\'écart entre deux termes est égal à la raison multipliée par l\'écart entre leurs rangs. Repars ensuite d\'un terme connu.',
          `$${q - p}r = ${B} - ${pr(A)}$ ; ensuite, de $u(${p})$ à $u(${m})$, on ajoute $${m - p}$ fois la raison.`,
          `$${q - p}r = ${B} - ${pr(A)} = ${B - A}$, donc $r = ${r}$. Puis $u(${m}) = u(${p}) + (${m} - ${p}) \\times ${pr(r)} = ${A} + ${m - p} \\times ${pr(r)} = ${ans}$.`
        );
      }
      const [serv, unit] = this.randChoice([['Un cinéma', 'séances'], ['Une piscine', 'entrées'], ['Un musée', 'visites'], ['Une patinoire', 'entrées']]);
      let a1; let d; let a2; let b2; let N;
      do {
        a1 = this.randChoice([7, 8, 9, 10, 11, 12]);
        d = this.randChoice([1.5, 2, 2.5, 3, 4]);
        a2 = this._r(a1 - d);
        b2 = this.randChoice([15, 20, 25, 30, 35, 40, 45, 50]);
        N = Math.floor(b2 / d + 1e-9) + 1;
      } while ([a1, a2, b2, d].includes(N));
      const lim = this._r(b2 / d);
      const eq = Math.abs(lim - Math.round(lim)) < 1e-9;
      const limTex = eq ? D(lim) : this.isDecimal(lim, 2) ? D(lim) : this.frac(b2 * 2, Math.round(d * 2));
      return this._xa([String(N), ENT], T, 3, 'Comparer deux tarifs affines',
        'Modéliser une situation de croissance linéaire',
        `${serv} propose deux tarifs : sans abonnement, $${D(a1)}$ € par ${unit === 'séances' ? 'séance' : unit === 'visites' ? 'visite' : 'entrée'} ; avec une carte annuelle à $${b2}$ €, $${D(a2)}$ € par ${unit === 'séances' ? 'séance' : unit === 'visites' ? 'visite' : 'entrée'}. À partir de combien ${/^[aeiouéh]/.test(unit) ? "d'" : "de "}${unit} dans l'année la carte est-elle strictement plus avantageuse ?`,
        `$${N}$`,
        [`$${N - 1}$`, `$${N + 1}$`, `$${Math.floor(b2 / a2) + 1 === N ? N + 2 : Math.floor(b2 / a2) + 1}$`],
        'Exprime le coût de chaque tarif en fonction du nombre $x$ de passages (deux fonctions affines), puis résous l\'inéquation « tarif avec carte < tarif sans carte ».',
        `Sans carte : $f(x) = ${D(a1)}x$ ; avec carte : $g(x) = ${D(a2)}x + ${b2}$. Résous $${D(a2)}x + ${b2} < ${D(a1)}x$.`,
        `$f(x) = ${D(a1)}x$ et $g(x) = ${D(a2)}x + ${b2}$. Puis $${D(a2)}x + ${b2} < ${D(a1)}x \\iff ${b2} < ${D(d)}x \\iff x > ${limTex}$.${eq ? ` Pour $x = ${D(lim)}$, les deux tarifs coûtent autant, ce qui ne suffit pas.` : ''} La carte est strictement plus avantageuse à partir de $${N}$ ${unit}.`
      );
    }
    const fam = this.randInt(0, 2);
    if (fam === 0) {
      const [pop, u] = this.randChoice([['La commune A', 'habitants'], ['Le club A', 'licenciés'], ['Le lycée A', 'élèves']]);
      const big = u === 'habitants';
      const A0 = big ? this.randChoice([3200, 3600, 4000, 4500]) : this.randChoice([320, 360, 400, 450]);
      const B0 = A0 + (big ? this.randChoice([600, 800, 900, 1200]) : this.randChoice([60, 80, 90, 120]));
      const ra = big ? this.randChoice([80, 90, 110, 120, 150]) : this.randChoice([8, 9, 11, 12, 15]);
      const rb = big ? this.randChoice([-40, -25, 10, 20, 30]) : this.randChoice([-4, -3, 2, 3, 5]);
      const dif = ra - rb;
      let N = 0; while (A0 + ra * N <= B0 + rb * N) N++;
      const year = 2026 + N;
      const lim = this.frac(B0 - A0, dif);
      const exact = !/frac/.test(lim);
      const name = pop.replace(' A', '');
      return this._xa([String(year), 'Saisir l\'année (par exemple 2035).'], T, 4, 'Deux croissances linéaires',
        'Modéliser deux évolutions linéaires et comparer',
        `En 2026, ${pop.charAt(0).toLowerCase() + pop.slice(1)} compte $${I(A0)}$ ${u} et gagne $${ra}$ ${u} par an ; ${name.toLowerCase()} B compte $${I(B0)}$ ${u} et ${rb < 0 ? `perd $${-rb}$` : `gagne $${rb}$`} ${u} par an. On suppose que ces évolutions se poursuivent. En quelle année ${name.toLowerCase()} A comptera-t-${/La /.test(pop) ? 'elle' : 'il'} strictement plus ${/^[aeiouéh]/.test(u) ? "d'" : "de "}${u} que ${name.toLowerCase()} B ?`,
        `$${year}$`,
        [`$${year - 1}$`, `$${year + 1}$`, `$${2026 + Math.round((B0 - A0) / ra)}$`],
        'Modélise chaque effectif par une suite arithmétique ($n$ = nombre d\'années après 2026), puis résous l\'inéquation qui compare les deux expressions.',
        `$a(n) = ${I(A0)} + ${ra}n$ et $b(n) = ${sum(B0, rb)}n$ : résous $a(n) > b(n)$.`,
        `Avec $n$ le nombre d'années après 2026 : $a(n) = ${I(A0)} + ${ra}n$ et $b(n) = ${sum(B0, rb)}n$. Puis $a(n) > b(n) \\iff ${dif}n > ${I(B0 - A0)} \\iff n > ${lim}$.${exact ? ` Pour $n = ${lim}$, les deux effectifs sont égaux, ce qui ne suffit pas.` : ''} Le plus petit entier qui convient est $n = ${N}$ : $a(${N}) = ${I(A0 + ra * N)}$ et $b(${N}) = ${I(B0 + rb * N)}$. C'est donc en $${year}$.`
      );
    }
    if (fam === 1) {
      const C = this.randChoice([
        { k: 'alt', a: this.randChoice([-0.006, -0.0065]), b: this.randChoice([14, 15, 16, 18, 20]), xs: [200, 400, 600, 800, 1000, 1200, 1400], xr: [2000, 2400, 2600, 3000] },
        { k: 'taxi', a: this.randChoice([1.5, 2, 2.5]), b: this.randChoice([3, 4, 5]), xs: [4, 6, 8, 10, 12], xr: [18, 22, 24, 26, 30] },
        { k: 'res', a: this.randChoice([0.5, 1.5, 2, 2.5]), b: this.randChoice([10, 12, 15, 20]), xs: [1, 2, 3, 4, 5], xr: [8, 10, 12, 14] }
      ]);
      const [x1, x2] = this.pickDistinct(C.xs, 2).sort((p, q) => p - q);
      const X = this.randChoice(C.xr);
      const y1 = this._r(C.a * x1 + C.b); const y2 = this._r(C.a * x2 + C.b); const Y = this._r(C.a * X + C.b);
      const txt = {
        alt: [`Lors d'une randonnée, on relève une température de $${D(y1)}$ °C à $${I(x1)}$ m d'altitude et de $${D(y2)}$ °C à $${I(x2)}$ m. On admet que la température est une fonction affine $f$ de l'altitude $x$ (en m).`, `À quelle altitude, en m, la température est-elle de $${D(Y)}$ °C selon ce modèle ?`, 'm'],
        taxi: [`Une course de taxi de $${x1}$ km coûte $${D(y1)}$ € et une course de $${x2}$ km coûte $${D(y2)}$ €. Le prix est une fonction affine $f$ de la distance $x$ (en km).`, `Quelle distance, en km, peut-on parcourir pour $${D(Y)}$ € ?`, 'km'],
        res: [`Un ressort mesure $${D(y1)}$ cm lorsqu'on y suspend $${x1}$ kg et $${D(y2)}$ cm avec $${x2}$ kg. Sa longueur est une fonction affine $f$ de la masse suspendue $x$ (en kg).`, `Quelle masse, en kg, faut-il suspendre pour que le ressort mesure $${D(Y)}$ cm ?`, 'kg']
      }[C.k];
      return this._xa([this.decText(X), this._VAL], T, 4, 'Interpolation et extrapolation affine',
        'Utiliser un modèle affine pour prévoir',
        `${txt[0]} ${txt[1]}`,
        `$${I(X)}$`,
        [`$${I(this._r((Y - C.b) / -C.a)) === I(X) ? I(X * 2) : I(this._r((Y - C.b) / -C.a))}$`, `$${I(this._r(C.a * Y + C.b))}$`, `$${I(this._r(Y / C.a)) === I(X) ? I(X + x1) : I(this._r(Math.abs(Y / C.a)))}$`],
        'Détermine l\'expression de la fonction affine (coefficient directeur, puis ordonnée à l\'origine), puis résous l\'équation $f(x) =$ valeur imposée.',
        `Le coefficient directeur vaut $\\frac{${D(y2)} - ${this._1TC4_pr(y1)}}{${I(x2)} - ${I(x1)}}$.`,
        `$a = \\frac{${D(y2)} - ${this._1TC4_pr(y1)}}{${I(x2)} - ${I(x1)}} = ${D(this._r(y2 - y1))} \\div ${I(x2 - x1)} = ${D(C.a)}$, puis $b = ${D(y1)} - ${this._1TC4_pr(C.a)} \\times ${I(x1)} = ${D(C.b)}$ : $f(x) = ${this._1TC4_aff(C.a, C.b)}$. Enfin $${this._1TC4_aff(C.a, C.b)} = ${D(Y)} \\iff ${D(C.a)}x = ${D(this._r(Y - C.b))} \\iff x = ${I(X)}$. Réponse : $${I(X)}$ ${txt[2]}.`
      );
    }
    const C = this.randChoice([
      { s: -1, intro: (A, R) => `En 2026, une usine a émis $${A}$ tonnes de CO$_2$. Grâce à un plan de réduction, ses émissions baissent ensuite de $${R}$ tonnes chaque année.`, q: 'les émissions de la $n$-ième année du plan', u1: [5200, 4800, 6000, 4500], r: [150, 180, 200, 240], ask: (S) => `En quelle année les émissions passeront-elles sous $${S}$ tonnes ?` },
      { s: 1, intro: (A, R) => `En 2026, une coopérative a produit $${A}$ tonnes de pommes biologiques. Sa production augmente ensuite de $${R}$ tonnes chaque année.`, q: 'la production de la $n$-ième année', u1: [320, 400, 450, 500], r: [12, 15, 18, 25], ask: (S) => `En quelle année la production dépassera-t-elle $${S}$ tonnes ?` },
      { s: 1, intro: (A, R) => `En 2026, un réseau de bornes de recharge compte $${A}$ bornes. On en installe ensuite $${R}$ nouvelles chaque année.`, q: 'le nombre de bornes la $n$-ième année', u1: [850, 900, 1200, 1500], r: [60, 75, 80, 120], ask: (S) => `En quelle année le réseau comptera-t-il plus de $${S}$ bornes ?` }
    ]);
    const u1 = this.randChoice(C.u1); const r = this.randChoice(C.r);
    const k = this.randInt(6, 15);
    const step = 50;
    const S = Math.round((u1 + C.s * r * k + C.s * this.randInt(1, r - 1)) / step) * step;
    let n = 1; while (C.s > 0 ? u1 + r * (n - 1) <= S : u1 - r * (n - 1) >= S) n++;
    const year = 2025 + n;
    const lim = this.frac(C.s > 0 ? S - u1 : u1 - S, r);
    const exact = !/frac/.test(lim);
    const ineq = C.s > 0 ? `${I(u1)} + ${r}(n - 1) > ${I(S)}` : `${I(u1)} - ${r}(n - 1) < ${I(S)}`;
    return this._xa([String(year), 'Saisir l\'année (par exemple 2035).'], T, 4, 'Seuil et année correspondante',
      'Déterminer un seuil',
      `${C.intro(I(u1), r)} On note $u(n)$ ${C.q}, de sorte que $u(1)$ correspond à 2026. ${C.ask(I(S))}`,
      `$${year}$`,
      [`$${year - 1}$`, `$${year + 1}$`, `$${2026 + n}$`],
      'Avec un premier terme $u(1)$, on a $u(n) = u(1) + (n - 1)r$ ; résous l\'inéquation, puis traduis le rang trouvé en année (attention au décalage).',
      `$u(n) = ${I(u1)} ${C.s > 0 ? '+' : '-'} ${r}(n - 1)$ ; résous $${ineq}$.`,
      `$u(n) = ${I(u1)} ${C.s > 0 ? '+' : '-'} ${r}(n - 1)$. Puis $${ineq} \\iff ${r}(n - 1) > ${I(C.s > 0 ? S - u1 : u1 - S)} \\iff n - 1 > ${lim}$.${exact ? ` Pour $n - 1 = ${lim}$, on obtient exactement $${I(S)}$, ce qui ne suffit pas.` : ''} Le plus petit entier qui convient est $n = ${n}$ ($u(${n}) = ${I(u1 + C.s * r * (n - 1))}$, alors que $u(${n - 1}) = ${I(u1 + C.s * r * (n - 2))}$). Le rang $1$ correspond à 2026, donc le rang $${n}$ correspond à $2025 + ${n} = ${year}$.`
    );
  },
_g4p(v) { return v < 0 ? `(${this.dec(v, 4)})` : this.dec(v, 4); },
_g4SeqFig(pts, dy) {
    const N = pts.length - 1;
    const ymax = Math.max(...pts.map((q) => q[1]));
    const rows = Math.max(4, Math.ceil(ymax / dy) + 1);
    const label = `Points (n ; u(n)) représentant les premiers termes d'une suite u. Axe des abscisses (n) gradué de 1 en 1 ; axe des ordonnées (u(n)) gradué de ${dy} en ${dy} à partir de 0. Points : ${this._g4Pts(pts)}.`;
    return this._g4Plot({ x0: 0, x1: N + 1, dx: 1, y0: 0, y1: rows * dy, dy, ly: rows > 9 ? 2 : 1, nx: 'n', ny: 'u(n)', label },
      (X, Y) => pts.map(([x, y]) => this._g4Dot(X, Y, x, y)).join(''));
  },
_g4LinData(upOnly) {
    const dy = this.randChoice([1, 2, 5, 10]);
    const rk = this.randChoice(upOnly ? [1, 2, 3] : [-3, -2, -1, 1, 2, 3]);
    const u0k = rk > 0 ? this.randInt(1, 16 - 5 * rk) : this.randInt(-5 * rk, 16);
    const pts = [0, 1, 2, 3, 4, 5].map((n) => [n, (u0k + n * rk) * dy]);
    return { dy, r: rk * dy, u0: u0k * dy, pts };
  },
_g4SeqIntro(kind) { return `Les points ci-dessous représentent les premiers termes d'une suite ${kind}$u$ : le point d'abscisse $n$ a pour ordonnée $u(n)$.`; },
_g4LinR(ch, tier) {
    const { dy, r, u0, pts } = this._g4LinData(false);
    const u1 = pts[1][1];
    const ans = `$${r}$`;
    return this._xa([String(r), this._VAL], ch, tier, 'Raison lue sur un graphique',
      'Lire les termes d\'une suite arithmétique sur un graphique et en déduire la raison',
      `${this._g4SeqIntro('arithmétique ')}\n${this._g4SeqFig(pts, dy)}Quelle est la raison de la suite $u$ ?`,
      ans,
      this._g4d(ans, [-r, u0, u1, 2 * r, r + dy, r - dy].map((v) => `$${this.dec(v, 4)}$`)),
      'La raison d\'une suite arithmétique est la différence constante entre deux termes consécutifs : $r = u(n+1) - u(n)$.',
      `Lis $u(0)$ et $u(1)$ (graduations de $${dy}$ en $${dy}$), puis calcule $u(1) - u(0)$.`,
      `On lit $u(0) = ${u0}$, $u(1) = ${u1}$, $u(2) = ${pts[2][1]}$… Les points sont alignés et l'on passe d'un terme au suivant en ${r > 0 ? 'ajoutant' : 'retirant'} toujours $${Math.abs(r)}$ : $r = u(1) - u(0) = ${u1} - ${u0} = ${r}$.`
    );
  },
_g4LinTerme(ch, tier) {
    const { dy, r, u0, pts } = this._g4LinData(false);
    const K = this.randInt(10, 30);
    const v = u0 + K * r;
    const P = (w) => this._g4p(w);
    const ans = `$${v}$`;
    return this._xa([String(v), this._VAL], ch, tier, 'Terme lointain d\'une suite lue sur un graphique',
      'Lire le premier terme et la raison d\'une suite arithmétique sur un graphique, puis calculer un terme',
      `${this._g4SeqIntro('arithmétique ')}\n${this._g4SeqFig(pts, dy)}Calculer $u(${K})$.`,
      ans,
      this._g4d(ans, [u0 + (K - 1) * r, K * r, u0 + (K + 1) * r, pts[5][1] + K * r, u0 - K * r].map((w) => `$${w}$`)),
      'Pour une suite arithmétique de premier terme $u(0)$ et de raison $r$ : $u(n) = u(0) + n \\times r$.',
      `Lis $u(0)$ sur le graphique, puis la raison $r = u(1) - u(0)$.`,
      `On lit $u(0) = ${u0}$ et $u(1) = ${pts[1][1]}$, donc $r = ${pts[1][1]} - ${u0} = ${r}$ (on vérifie sur les autres points). Alors $u(${K}) = u(0) + ${K} \\times r = ${u0} + ${K} \\times ${P(r)} = ${v}$.`
    );
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1TC4': { 1: ['_g4LinR'], 2: ['_g4LinTerme'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC4() {
      const a = rnd(2, 9), b = rnd(1, 20), x1 = rnd(1, 4), h = rnd(2, 5), x2 = x1 + h, y1 = a * x1 + b, y2 = a * x2 + b;
      return {
        type: 'relations', sujet: 'pente d\'une fonction affine', intro: `Une grandeur suit une croissance linéaire : $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. ${nom()} cherche $a$ dans $f(x) = ax + b$.`, fausse: 2, v: { a },
        lignes: [{ t: `De $${x1}$ à $${x2}$, $f$ augmente de $${y2} - ${y1} = ${y2 - y1}$.`, c: `${y2}-${y1} = ${y2 - y1}` }, `$a = ${y2 - y1}$`],
        pourquoi: `Cette augmentation correspond à $${h}$ unités : $a$ est l'augmentation pour **une** unité.`,
        correction: `$a = ${fr(y2 - y1, `${x2} - ${x1}`)} = ${fr(y2 - y1, h)} = ${a}$.`,
        demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
        indice: 'De combien $x$ a-t-il augmenté ?', indice2: '$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC4"] = "311812";

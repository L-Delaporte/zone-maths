// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_PC: 'Saisir le pourcentage sans le symbole % (par exemple 12,5).',
_1TC1_CTX: [
    { s: 'Le prix d\'un vélo', v: [120, 150, 200, 250, 300, 400, 500, 600, 800] },
    { s: 'Le loyer d\'un appartement', v: [400, 500, 600, 750, 800] },
    { s: 'Le nombre d\'abonnés d\'une salle de sport', v: [200, 300, 400, 500, 800, 1000, 1200] },
    { s: 'La facture d\'électricité d\'une famille', v: [60, 80, 100, 120, 150, 200] },
    { s: 'La fréquentation d\'un musée', v: [1000, 2000, 2500, 4000, 5000] }
  ],
_1TC1_PROP: [
    ['des élèves d\'un lycée', 'sont internes', 'des internes', 'pratiquent un sport en club', 'des élèves'],
    ['des salariés d\'une entreprise', 'travaillent à temps partiel', 'des salariés à temps partiel', 'ont plus de 50 ans', 'des salariés'],
    ['des clients d\'un magasin', 'possèdent une carte de fidélité', 'des détenteurs de la carte', 'achètent en ligne', 'des clients'],
    ['des habitants d\'une ville', 'utilisent les transports en commun', 'des usagers des transports', 'ont un abonnement annuel', 'des habitants'],
    ['des spectateurs d\'un festival', 'viennent d\'une autre région', 'des spectateurs venus d\'une autre région', 'dorment sur place', 'des spectateurs']
  ],
gen_1TC1(tier) {
    const T = '1TC1';
    const P = (x, d) => this._pct(x, d);
    const S = (x, d) => this._sg(x, d);
    const I = (x) => this._int(x);
    const D = (x) => this.dec(x, 4);
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const N = this.randChoice([40, 60, 80, 120, 150, 200, 240, 300, 400, 500, 600, 800]);
        const t = this.randChoice([5, 10, 15, 20, 25, 30, 40, 60, 75]);
        const r = this._r(t * N / 100);
        return this.makeMcq(T, 1, 'Pourcentage d\'une quantité',
          'Appliquer un pourcentage à une quantité',
          `Calculer $${P(t)}$ de $${I(N)}$.`,
          `$${I(r)}$`,
          [`$${I(this._r(t * N / 10))}$`, `$${I(N - r)}$`, `$${I(this._r(N / t))}$`, `$${I(N + r)}$`],
          'Prendre $t\\,\\%$ d\'une quantité, c\'est en prendre $t$ centièmes : on la multiplie par l\'écriture décimale du pourcentage.',
          `Calcule $${D(t / 100)} \\times ${I(N)}$.`,
          `$${P(t)}$ de $${I(N)}$ : $${D(t / 100)} \\times ${I(N)} = ${I(r)}$.`
        );
      }
      if (fam === 1) {
        const c = this.randChoice(this._1TC1_CTX);
        const up = Math.random() < 0.5;
        const t = up ? this.randInt(2, 80) : this.randInt(2, 60);
        const s = up ? t : -t;
        return this.makeMcq(T, 1, 'Coefficient multiplicateur',
          'Associer un taux d\'évolution à son coefficient multiplicateur',
          `${c.s} ${up ? 'augmente' : 'baisse'} de $${P(t)}$. Par quel nombre cette grandeur est-elle multipliée ?`,
          `$${D(1 + s / 100)}$`,
          [`$${D(1 - s / 100)}$`, `$${D(t / 100)}$`, `$${D(1 + s / 10)}$`, `$${D(t)}$`],
          up ? 'Une hausse de $t\\,\\%$ revient à multiplier par $1$ augmenté du taux écrit en décimal ($t$ centièmes).' : 'Une baisse de $t\\,\\%$ revient à multiplier par $1$ diminué du taux écrit en décimal ($t$ centièmes).',
          `Écris $${P(t)}$ sous forme décimale, puis ${up ? 'ajoute-le à' : 'retranche-le de'} $1$.`,
          `$CM = 1 ${up ? '+' : '-'} ${D(t / 100)} = ${D(1 + s / 100)}$.`
        );
      }
      const [pop, a, sub, b, tous] = this.randChoice(this._1TC1_PROP);
      const p1 = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
      const p2 = this.randChoice([10, 20, 25, 30, 40, 50, 60, 70, 90]);
      const r = this._r(p1 * p2 / 100);
      return this._xa([this.decText(r), this._PC], T, 1, 'Proportion d\'une proportion',
        'Calculer la proportion d\'une proportion',
        `$${P(p1)}$ ${pop} ${a}, et $${P(p2)}$ ${sub} ${b}. Quelle proportion ${tous} ${a} et ${b} ?`,
        `$${P(r)}$`,
        [`$${P(p1 + p2 <= 100 ? p1 + p2 : Math.abs(p1 - p2))}$`, `$${P(p2)}$`, `$${P(this._r(r / 10))}$`, `$${P(100 - r)}$`],
        'Lorsque $A \\subset B \\subset E$, on a $p_{A/E} = p_{A/B} \\times p_{B/E}$ : les proportions se multiplient.',
        `Calcule $${D(p1 / 100)} \\times ${D(p2 / 100)}$.`,
        `$${D(p1 / 100)} \\times ${D(p2 / 100)} = ${D(r / 100)}$, soit $${P(r)}$ ${pop}.`
      );
    }
    if (tier === 2) {
      const c = this.randChoice(this._1TC1_CTX);
      const V0 = this.randChoice(c.v);
      const t = this.randChoice([-40, -30, -25, -20, -15, -10, -5, 5, 10, 15, 20, 25, 30, 40, 50]);
      const V1 = this._r(V0 * (1 + t / 100));
      if (fam === 0) {
        return this._xa([this.decText(V1), this._VAL], T, 2, 'Valeur après évolution',
          'Appliquer un taux d\'évolution',
          `${c.s} valait $${I(V0)}$ et ${t > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t))}$. Quelle est sa nouvelle valeur ?`,
          `$${I(V1)}$`,
          [`$${I(this._r(V0 * (1 - t / 100)))}$`, `$${I(V0 + t)}$`, `$${I(this._r(V0 * Math.abs(t) / 100))}$`],
          'La valeur finale s\'obtient en multipliant la valeur initiale par le coefficient multiplicateur.',
          `Le coefficient multiplicateur vaut $${D(1 + t / 100)}$.`,
          `$${I(V0)} \\times ${D(1 + t / 100)} = ${I(V1)}$.`
        );
      }
      if (fam === 1) {
        const wrong = this._r((V1 - V0) / V1 * 100);
        return this._xa([String(t), this._TX], T, 2, 'Taux d\'évolution entre deux valeurs',
          'Calculer un taux d\'évolution',
          `${c.s} passe de $${I(V0)}$ à $${I(V1)}$. Quel est le taux d'évolution ?`,
          `$${S(t)}$`,
          [`$${S(-t)}$`, `$${S(Math.round(wrong * 100) / 100)}$`, `$${S(100 + t)}$`],
          'Le taux d\'évolution est $t = \\frac{V_1 - V_0}{V_0}$, calculé par rapport à la valeur de départ.',
          `Ici $V_1 - V_0 = ${I(this._r(V1 - V0))}$ ; divise par $${I(V0)}$.`,
          `$t = \\frac{${I(V1)} - ${I(V0)}}{${I(V0)}} = ${D(t / 100)}$, soit $${S(t)}$.`
        );
      }
      return this._xa([this.decText(V0), this._VAL], T, 2, 'Retrouver la valeur initiale',
        'Retrouver une valeur avant évolution',
        `Après ${t > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t))}$, ${c.s.charAt(0).toLowerCase() + c.s.slice(1)} vaut $${I(V1)}$. Quelle était sa valeur initiale ?`,
        `$${I(V0)}$`,
        [`$${I(this._r(V1 * (1 - t / 100)))}$`, `$${I(this._r(V1 - t))}$`, `$${I(this._r(V1 * (1 + t / 100)))}$`],
        'On divise la valeur finale par le coefficient multiplicateur.',
        `Le coefficient multiplicateur vaut $${D(1 + t / 100)}$ : calcule $${I(V1)} \\div ${D(1 + t / 100)}$.`,
        `$V_0 = \\frac{${I(V1)}}{${D(1 + t / 100)}} = ${I(V0)}$. Attention : appliquer l'évolution opposée ne redonne pas la valeur initiale.`
      );
    }
    if (tier === 3) {
      const c = this.randChoice(this._1TC1_CTX);
      if (fam === 0) {
        let t1; let t2; let g;
        do {
          t1 = this.randChoice([-50, -40, -30, -25, -20, -10, 10, 20, 25, 30, 40, 50, 60]);
          t2 = this.randChoice([-50, -40, -30, -25, -20, -10, 10, 20, 25, 30, 40, 50]);
          g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
        } while (g === 0 || g === t1 + t2);
        return this._xa([this.decText(g), this._TX], T, 3, 'Évolutions successives',
          'Enchaîner deux évolutions',
          `${c.s} ${t1 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t1))}$, puis ${t2 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t2))}$. Quel est le taux d'évolution global ?`,
          `$${S(g)}$`,
          [`$${S(t1 + t2 === 0 ? -g : t1 + t2)}$`, `$${S(-g)}$`, `$${S(this._r(t1 * t2 / 100) || 1)}$`],
          'Des évolutions successives se traduisent par le produit de leurs coefficients multiplicateurs.',
          `Calcule $${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)}$.`,
          `$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} = ${D(1 + g / 100)}$, donc $t = ${D(1 + g / 100)} - 1 = ${D(g / 100)}$, soit $${S(g)}$ (et non $${S(t1 + t2 === 0 ? -g : t1 + t2)}$).`
        );
      }
      if (fam === 1) {
        const [t, r] = this.randChoice([[25, -20], [60, -37.5], [100, -50], [150, -60], [300, -75], [400, -80], [-20, 25], [-50, 100], [-60, 150], [-75, 300], [-80, 400], [-37.5, 60], [-87.5, 700], [-90, 900]]);
        return this._xa([this.decText(r), this._TX], T, 3, 'Évolution réciproque',
          'Déterminer une évolution réciproque',
          `${c.s} a ${t > 0 ? 'augmenté' : 'baissé'} de $${P(Math.abs(t))}$. Quelle évolution cette grandeur doit-elle subir pour revenir à sa valeur initiale ?`,
          `$${S(r)}$`,
          [`$${S(-t)}$`, `$${S(-r)}$`, `$${S(this._r(-t / 2))}$`],
          'L\'évolution réciproque a pour coefficient multiplicateur l\'inverse $\\frac{1}{CM}$.',
          `Ici $CM = ${D(1 + t / 100)}$ : calcule $\\frac{1}{${D(1 + t / 100)}}$.`,
          `$\\frac{1}{${D(1 + t / 100)}} = ${D(1 + r / 100)}$, donc le taux réciproque est $${D(r / 100)}$, soit $${S(r)}$.`
        );
      }
      const [t, n] = this.randChoice([[10, 2], [10, 3], [-10, 2], [-10, 3], [20, 2], [20, 3], [-20, 2], [-20, 3], [5, 2], [50, 2], [-50, 2], [-50, 3], [30, 2], [-30, 2], [100, 3]]);
      const g = this._r(((1 + t / 100) ** n - 1) * 100);
      return this._xa([this.decText(g), this._TX], T, 3, 'Évolution répétée',
        'Enchaîner plusieurs évolutions identiques',
        `${c.s} ${t > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t))}$ par an pendant $${n}$ ans. Quel est le taux d'évolution global sur ces $${n}$ ans ?`,
        `$${S(g)}$`,
        [`$${S(n * t)}$`, `$${S(-g)}$`, `$${S(this._r(t ** n / 100 ** (n - 1)))}$`],
        'Une même évolution répétée $n$ fois a pour coefficient global $CM^n$.',
        `Calcule $${D(1 + t / 100)}^{${n}}$.`,
        `$${D(1 + t / 100)}^{${n}} = ${D(1 + g / 100)}$, soit un taux global de $${S(g)}$ (et non $${S(n * t)}$).`
      );
    }
    if (fam === 0) {
      let t1; let t2; let t3; let g;
      do {
        t1 = this.randChoice([-20, -10, 10, 20, 25, 50]);
        t2 = this.randChoice([-50, -20, -10, 10, 20, 50]);
        t3 = this.randChoice([-20, -10, 10, 20, 25]);
        g = this._r(((1 + t1 / 100) * (1 + t2 / 100) * (1 + t3 / 100) - 1) * 100);
      } while (g === 0 || g === t1 + t2 + t3);
      const c = this.randChoice(this._1TC1_CTX);
      return this._xa([this.decText(g), this._TX], T, 4, 'Trois évolutions successives',
        'Enchaîner plusieurs évolutions',
        `${c.s} évolue sur trois ans : $${S(t1)}$ la première année, $${S(t2)}$ la deuxième et $${S(t3)}$ la troisième. Quel est le taux d'évolution global ?`,
        `$${S(g, 3)}$`,
        [`$${S(t1 + t2 + t3 === 0 ? -g : t1 + t2 + t3)}$`, `$${S(-g, 3)}$`, `$${S(this._r(g / 3))}$`],
        'Le coefficient global est le produit des trois coefficients multiplicateurs.',
        `Multiplie $${D(1 + t1 / 100)}$, $${D(1 + t2 / 100)}$ et $${D(1 + t3 / 100)}$.`,
        `$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} \\times ${D(1 + t3 / 100)} = ${this.dec(1 + g / 100, 6)}$, soit un taux global de $${S(g, 3)}$.`
      );
    }
    if (fam === 1) {
      const [t1, t2] = this.randChoice([[25, 20], [25, -12], [-20, 25], [-20, 50], [50, -20], [50, 10], [-50, 60], [60, -25], [20, 25], [-25, 60], [-40, 50], [40, -25], [100, -30], [-10, 20], [-60, 75]]);
      const g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
      if (g === 0) return this.gen_1TC1(4);
      const c = this.randChoice(this._1TC1_CTX);
      return this._xa([this.decText(t2), this._TX], T, 4, 'Évolution à compléter',
        'Déterminer une évolution manquante',
        `${c.s} ${t1 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t1))}$ une première année. Quelle évolution cette grandeur doit-elle subir la deuxième année pour que l'évolution globale sur deux ans soit de $${S(g)}$ ?`,
        `$${S(t2)}$`,
        [`$${S(this._r(g - t1) || 1)}$`, `$${S(-t2)}$`, `$${S(this._r(t2 / 2))}$`],
        'Le coefficient global est le produit des coefficients : $CM_{\\text{global}} = CM_1 \\times CM_2$.',
        `Calcule $CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}}$.`,
        `$CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}} = ${D(1 + t2 / 100)}$, soit un taux de $${S(t2)}$ (et non $${S(this._r(g - t1) || 1)}$).`
      );
    }
    const [pop, a, sub, b, tous] = this.randChoice(this._1TC1_PROP);
    const pB = this.randChoice([20, 25, 40, 50, 80]);
    const pAB = this.randChoice([10, 20, 30, 40, 60, 70, 90]);
    const pA = this._r(pB * pAB / 100);
    return this._xa([this.decText(pAB), this._PC], T, 4, 'Proportion dans une sous-population',
      'Calculer une proportion dans une sous-population',
      `$${P(pB)}$ ${pop} ${a}. Par ailleurs, $${P(pA)}$ ${tous} ${a} et ${b}. Quelle proportion ${sub} ${b} ?`,
      `$${P(pAB)}$`,
      [`$${P(this._r(pA * pB / 100))}$`, `$${P(pB - pA)}$`, `$${P(pA)}$`],
      'On utilise $p_{A/E} = p_{A/B} \\times p_{B/E}$, où l\'inconnue est $p_{A/B}$.',
      `Calcule $\\frac{${D(pA / 100)}}{${D(pB / 100)}}$.`,
      `$p = \\frac{${D(pA / 100)}}{${D(pB / 100)}} = ${D(pAB / 100)}$, soit $${P(pAB)}$ ${sub}.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC1() {
      const [h, b] = pick([[25, 20], [100, 50], [60, 37.5], [300, 75], [150, 60]]), P = pick([40, 80, 120, 200]);
      const Q = P * (1 + h / 100), faux = Q * (1 - Math.min(h, 100) / 100);
      return {
        type: 'relations', sujet: 'évolution réciproque', intro: `Un prix de $${P}$ € augmente de $${h}\\,\\%$. ${nom()} cherche la baisse qui ramène au prix de départ.`, fausse: 2, v: { t: b },
        lignes: [{ t: `Le nouveau prix est $${P} \\times ${dec(1 + h / 100)} = ${dec(Q)}$ €.`, c: `${P}*${1 + h / 100} = ${Q}` }, { t: `Pour revenir en arrière, il faut une baisse de $${h}\\,\\%$.`, c: `t = ${h}` }],
        pourquoi: `Une baisse de $${h}\\,\\%$ s'appliquerait à $${dec(Q)}$ € et non à $${P}$ € : elle serait trop forte${h < 100 ? `, on arriverait à $${dec(faux)}$ €` : ''}.`,
        correction: `Le coefficient réciproque est $${fr(1, dec(1 + h / 100))} = ${dec(1 - b / 100)}$ : c'est une baisse de $${dec(b)}\\,\\%$.`,
        demande: 'De quel pourcentage le prix doit-il baisser ?', reponse: txt(b), cible: 't',
        indice: 'De combien d\'euros le prix doit-il baisser, et par rapport à quel prix ?', indice2: 'Le coefficient réciproque est l\'inverse du coefficient multiplicateur.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC1"] = "311812";

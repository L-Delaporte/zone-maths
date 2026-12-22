// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T7_CTX: [
    { intro: 'Une usine fabrique des pièces sur deux machines. On prélève une pièce au hasard.', A: 'la pièce provient de la machine 1', nA: 'la pièce provient de la machine 2', B: 'la pièce est défectueuse', pA: [0.3, 0.4, 0.45, 0.55, 0.6, 0.7], q: [0.02, 0.03, 0.04, 0.05, 0.06] },
    { intro: 'Dans un lycée, on choisit un élève de Première au hasard.', A: 'l\'élève est demi-pensionnaire', nA: 'l\'élève est externe', B: 'l\'élève vient en transport scolaire', pA: [0.6, 0.65, 0.7, 0.75, 0.8], q: [0.2, 0.25, 0.3, 0.4, 0.45, 0.5] },
    { intro: 'Un magasin de sport interroge ses clients au hasard à la sortie.', A: 'le client possède la carte de fidélité', nA: 'le client ne possède pas la carte', B: 'le client a effectué un achat', pA: [0.25, 0.3, 0.35, 0.4], q: [0.5, 0.6, 0.7, 0.75, 0.8, 0.9] },
    { intro: 'Une plateforme de location de vélos étudie ses trajets. On choisit un trajet au hasard.', A: 'le trajet est effectué avec un vélo électrique', nA: 'le trajet est effectué avec un vélo classique', B: 'le trajet dure plus de 20 minutes', pA: [0.35, 0.4, 0.5, 0.6], q: [0.1, 0.15, 0.2, 0.3, 0.35] }
  ],
_1T7_JEUX: [
    { s: 'Une association propose un jeu de grattage à un stand de kermesse', g: [[10, 0.05], [5, 0.15], [2, 0.3]] },
    { s: 'Une roue de loterie est partagée en secteurs', g: [[20, 0.05], [8, 0.1], [3, 0.25]] },
    { s: 'Un jeu de fléchettes de fête foraine rapporte selon la zone atteinte', g: [[15, 0.1], [6, 0.2], [1, 0.4]] },
    { s: 'Un jeu en ligne attribue des bons d\'achat', g: [[50, 0.02], [10, 0.1], [4, 0.2]] }
  ],
_1T7_BER: [
    { s: 'Un joueur de basket réussit un lancer franc', p: [0.6, 0.7, 0.8, 0.9], it: 'lancers francs', cnt: 'lancers francs réussis' },
    { s: 'Une graine de tomate germe', p: [0.7, 0.8, 0.9], it: 'graines semées', cnt: 'graines qui germent' },
    { s: 'Un appel d\'un téléconseiller aboutit à une vente', p: [0.1, 0.2, 0.3, 0.4], it: 'appels', cnt: 'appels conclus par une vente' },
    { s: 'Un composant électronique est défectueux', p: [0.1, 0.2], it: 'composants contrôlés', cnt: 'composants défectueux' },
    { s: 'Un tir au but d\'une joueuse de handball est réussi', p: [0.5, 0.6, 0.7], it: 'tirs', cnt: 'tirs réussis' }
  ],
_1T7_loi(xs, ps) {
    const D = (v) => `$${this.dec(v, 4)}$`;
    return this._xtab(['$x_i$', ...xs.map(D)], [['$P(X = x_i)$', ...ps.map((p) => (p === null ? '$p$' : D(p)))]]);
  },
gen_1T7(tier) {
    const T = '1T7';
    const D = (x) => this.dec(x, 4);
    const fam = this.randInt(0, 2);
    const C = this.randChoice(this._1T7_CTX);
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const ev = `On note $A$ l'évènement « ${C.A} » et $B$ l'évènement « ${C.B} ».`;
    if (tier === 1) {
      if (fam === 0) {
        const pA = this.randChoice([0.2, 0.25, 0.4, 0.5, 0.8]);
        const q = this.randChoice([0.1, 0.15, 0.2, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7, 0.75, 0.9]);
        const pAB = this._r(pA * q);
        return this._xa([this.decText(q), this._VAL], T, 1, 'Probabilité conditionnelle',
          'Calculer une probabilité conditionnelle',
          `${C.intro} ${ev} On sait que $P(A) = ${D(pA)}$ et $P(A \\cap B) = ${D(pAB)}$. Calculer $P_A(B)$.`,
          `$P_A(B) = ${D(q)}$`,
          [`$P_A(B) = ${D(this._r(pA * pAB))}$`, `$P_A(B) = ${D(pAB)}$`, `$P_A(B) = ${D(this._r(pA - pAB))}$`, `$P_A(B) = ${D(this._r(1 - q))}$`],
          'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ (lorsque $P(A) \\neq 0$).',
          `Divise $${D(pAB)}$ par $${D(pA)}$.`,
          `$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{${D(pAB)}}{${D(pA)}} = ${D(q)}$ : sachant que $A$ est réalisé, la probabilité de $B$ vaut $${D(q)}$.`
        );
      }
      if (fam === 1) {
        const pA = this.randChoice(C.pA); const q = this.randChoice(C.q);
        const pAB = this._r(pA * q);
        return this._xa([this.decText(pAB), this._VAL], T, 1, 'Probabilité d\'une intersection',
          'Utiliser un arbre pondéré',
          `${C.intro} ${ev} On sait que $P(A) = ${D(pA)}$ et que $P_A(B) = ${D(q)}$. Calculer la probabilité $P(A \\cap B)$ que les deux évènements soient réalisés.`,
          `$P(A \\cap B) = ${D(pAB)}$`,
          [`$P(A \\cap B) = ${D(this._r(pA + q))}$`, `$P(A \\cap B) = ${D(this._r(q / pA))}$`, `$P(A \\cap B) = ${D(this._r((1 - pA) * q))}$`, `$P(A \\cap B) = ${D(q)}$`].filter((o) => !/= 1$|= [1-9]\d*\{,\}/.test(o.slice(0, -1)) || true),
          'Sur un arbre pondéré, la probabilité d\'un chemin est le produit des probabilités portées par ses branches : $P(A \\cap B) = P(A) \\times P_A(B)$.',
          `Le chemin passe par la branche $A$ puis par la branche $B$.`,
          `$P(A \\cap B) = P(A) \\times P_A(B) = ${D(pA)} \\times ${D(q)} = ${D(pAB)}$.`
        );
      }
      const xs = this.randChoice([[0, 1, 2, 3], [-2, 0, 3, 5], [1, 2, 3, 4], [-5, -1, 2, 10], [0, 2, 5, 10]]);
      let ps;
      do { const u = [this.randInt(1, 7), this.randInt(1, 7), this.randInt(1, 7)]; const s = u.reduce((x, y) => x + y, 0); if (s >= 20) continue; ps = [...u, 20 - s].map((v) => v * 5 / 100); } while (!ps || ps[3] <= 0);
      ps = ps.map((v) => this._r(v));
      const k = this.randInt(1, 2); const le = Math.random() < 0.5;
      const pr = this._r(le ? ps.slice(0, k + 1).reduce((s, v) => s + v, 0) : ps.slice(k).reduce((s, v) => s + v, 0));
      const strictPr = this._r(le ? pr - ps[k] : pr - ps[k]);
      const sym = le ? '\\leqslant' : '\\geqslant';
      return this._xa([this.decText(pr), this._VAL], T, 1, 'Évènement associé à une variable aléatoire',
        'Calculer la probabilité d\'un évènement {X ≤ a} ou {X ≥ a}',
        `Une variable aléatoire $X$ a la loi suivante.${this._1T7_loi(xs, ps)}Calculer $P(X ${sym} ${xs[k]})$.`,
        `$${D(pr)}$`,
        [`$${D(strictPr)}$`, `$${D(ps[k])}$`, `$${D(this._r(1 - pr))}$`, `$${D(this._r(1 - strictPr))}$`].filter((o) => o !== `$${D(pr)}$`),
        `L'évènement $\\{X ${sym} a\\}$ regroupe toutes les valeurs ${le ? 'inférieures' : 'supérieures'} ou égales à $a$ : on additionne leurs probabilités.`,
        `Les valeurs concernées sont ${(le ? xs.slice(0, k + 1) : xs.slice(k)).map((x) => `$${x}$`).join(', ')}.`,
        `$P(X ${sym} ${xs[k]}) = ${(le ? ps.slice(0, k + 1) : ps.slice(k)).map(D).join(' + ')} = ${D(pr)}$ (la valeur $${xs[k]}$ est comprise).`
      );
    }
    if (tier === 2) {
      if (fam === 0) {
        const pA = this.randChoice(C.pA); const q1 = this.randChoice(C.q);
        let q2; do { q2 = this.randChoice(C.q); } while (q2 === q1);
        const pB = this._r(pA * q1 + (1 - pA) * q2);
        return this._xa([this.decText(pB), this._VAL], T, 2, 'Formule des probabilités totales',
          'Calculer une probabilité à l\'aide des probabilités totales',
          `${C.intro} ${ev} On sait que $P(A) = ${D(pA)}$, $P_A(B) = ${D(q1)}$ et $P_{\\overline{A}}(B) = ${D(q2)}$. Calculer $P(B)$.`,
          `$P(B) = ${D(pB)}$`,
          [`$P(B) = ${D(this._r(q1 + q2))}$`, `$P(B) = ${D(this._r(pA * q1))}$`, `$P(B) = ${D(this._r((q1 + q2) / 2))}$`, `$P(B) = ${D(this._r(pA * q2 + (1 - pA) * q1))}$`],
          'Les évènements $A$ et $\\overline{A}$ partagent l\'univers : $P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$, chaque terme se calculant le long d\'un chemin de l\'arbre.',
          `Commence par $P(\\overline{A}) = 1 - ${D(pA)}$, puis calcule $P(A \\cap B)$ et $P(\\overline{A} \\cap B)$.`,
          `$P(A \\cap B) = ${D(pA)} \\times ${D(q1)} = ${D(this._r(pA * q1))}$ et $P(\\overline{A} \\cap B) = ${D(this._r(1 - pA))} \\times ${D(q2)} = ${D(this._r((1 - pA) * q2))}$. Donc $P(B) = ${D(this._r(pA * q1))} + ${D(this._r((1 - pA) * q2))} = ${D(pB)}$.`
        );
      }
      if (fam === 1) {
        const J = this.randChoice(this._1T7_JEUX);
        const mise = this.randChoice([2, 3, 4, 5]);
        const gs = J.g.map(([g, p]) => [g - mise, p]);
        const pl = this._r(1 - J.g.reduce((s, [, p]) => s + p, 0));
        const xs = [...gs.map(([g]) => g), -mise]; const ps = [...gs.map(([, p]) => p), pl];
        const E = this._r(xs.reduce((s, x, i) => s + x * ps[i], 0));
        const terms = xs.map((x, i) => `${this.paren(x)} \\times ${D(ps[i])}`).join(' + ');
        return this._xa([this.decText(E), 'Saisir l\'espérance en euros, précédée du signe « - » si elle est négative.'], T, 2, 'Espérance d\'un gain',
          'Calculer et interpréter une espérance',
          `${J.s}. La participation coûte $${mise}$ €. On note $X$ le gain algébrique du joueur (lot moins participation), en euros. Sa loi est donnée ci-dessous.${this._1T7_loi(xs, ps.map((p, i) => (i === 3 ? null : p)))}Calculer $p$, puis l'espérance $E(X)$.`,
          `$E(X) = ${D(E)}$`,
          [`$E(X) = ${D(this._r(E + mise))}$`, `$E(X) = ${D(this._r(xs.reduce((s, x) => s + x, 0) / 4))}$`, `$E(X) = ${D(this._r(E - mise))}$`, `$E(X) = ${D(this._r(xs.slice(0, 3).reduce((s, x, i) => s + x * ps[i], 0)))}$`],
          'La somme des probabilités d\'une loi vaut $1$ ; l\'espérance est $E(X) = \\sum x_i \\, P(X = x_i)$.',
          `$p = 1 - (${ps.slice(0, 3).map(D).join(' + ')})$.`,
          `$p = 1 - (${ps.slice(0, 3).map(D).join(' + ')}) = ${D(pl)}$. $E(X) = ${terms} = ${D(E)}$. En moyenne, sur un grand nombre de parties, le joueur ${E < 0 ? `perd environ $${D(-E)}$ € par partie : le jeu est favorable à l'organisateur` : E > 0 ? `gagne environ $${D(E)}$ € par partie` : 'ne gagne ni ne perd : le jeu est équitable'}.`
        );
      }
      const pA = this.randChoice([0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
      const pB = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
      const indep = Math.random() < 0.5;
      let pAB = this._r(pA * pB);
      if (!indep) pAB = this._r(pA * this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].filter((v) => v !== pB)));
      const q = this._r(pAB / pA);
      const yes = 'Oui, car $P_A(B) = P(B)$';
      const no = 'Non, car $P_A(B) \\neq P(B)$';
      return this.makeMcq(T, 2, 'Évènements indépendants',
        'Reconnaître deux évènements indépendants',
        `${C.intro} ${ev} On sait que $P(A) = ${D(pA)}$, $P(B) = ${D(pB)}$ et $P(A \\cap B) = ${D(pAB)}$. Les évènements $A$ et $B$ sont-ils indépendants ?`,
        indep ? yes : no,
        [indep ? no : yes, 'Oui, car $P(A \\cap B) \\neq 0$', 'Non, car $P(A) \\neq P(B)$', 'On ne peut pas conclure sans arbre'],
        'Deux évènements sont indépendants lorsque savoir que l\'un est réalisé ne modifie pas la probabilité de l\'autre : on compare la probabilité de $B$ sachant $A$ à la probabilité de $B$.',
        `Calcule $P_A(B) = \\frac{${D(pAB)}}{${D(pA)}}$.`,
        `$P_A(B) = \\frac{${D(pAB)}}{${D(pA)}} = ${D(q)} ${indep ? '=' : '\\neq'} P(B)$ car $P(B) = ${D(pB)}$. ${indep ? 'Les évènements sont indépendants.' : 'Les évènements ne sont pas indépendants.'}`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const B = this.randChoice(this._1T7_BER);
        const p = this.randChoice(B.p); const k = this.randChoice([1, 2]);
        const r = this._r(3 * p ** k * (1 - p) ** (3 - k));
        const one = this._r(p ** k * (1 - p) ** (3 - k));
        return this._xa([this.decText(r), this._VAL], T, 3, 'Répétition d\'épreuves de Bernoulli',
          'Modéliser une répétition d\'épreuves de Bernoulli par un arbre',
          `${B.s} avec la probabilité $${D(p)}$. On considère $3$ ${B.it}, les résultats étant indépendants. Quelle est la probabilité que le nombre ${/^[aeiouéh]/i.test(B.cnt) ? "d'" : "de "}${B.cnt} soit égal à $${k}$ ?`,
          `$${D(r)}$`,
          [`$${D(one)}$`, `$${D(this._r(p ** k))}$`, `$${D(this._r(3 * p ** (3 - k) * (1 - p) ** k))}$`, `$${D(this._r(p * (1 - p)))}$`].filter((o) => o !== `$${D(r)}$`),
          'On construit l\'arbre des $3$ épreuves (succès S, échec E) ; on compte les chemins réalisant l\'évènement et chacun a pour probabilité le produit des probabilités de ses branches.',
          `${k === 2 ? 'Les chemins SSE, SES et ESS' : 'Les chemins SEE, ESE et EES'} conviennent.`,
          `Trois chemins conviennent (${k === 2 ? 'SSE, SES, ESS' : 'SEE, ESE, EES'}), chacun de probabilité $${k === 2 ? `${D(p)}^2 \\times ${D(this._r(1 - p))}` : `${D(p)} \\times ${D(this._r(1 - p))}^2`} = ${D(one)}$. La probabilité cherchée vaut $3 \\times ${D(one)} = ${D(r)}$.`
        );
      }
      if (fam === 1) {
        let a; let b; let c; let r;
        for (let k = 0; k < 500; k++) {
          a = Math.round(this.randChoice(C.pA) * 100); b = Math.round(this.randChoice(C.q) * 100); c = Math.round(this.randChoice(C.q) * 100);
          if (b === c) continue;
          r = (a * b) / (a * b + (100 - a) * c);
          if (Math.abs(r * 1000 - Math.round(r * 1000)) < 1e-9) break;
          r = null;
        }
        if (r === null) return this.gen_1T7(3);
        const pAB = this._r(a * b / 1e4); const pB = this._r((a * b + (100 - a) * c) / 1e4);
        return this._xa([this.decText(this._r(r)), this._VAL], T, 3, 'Probabilité conditionnelle « inversée »',
          'Calculer une probabilité conditionnelle à l\'aide d\'un arbre',
          `${C.intro} ${ev} On sait que $P(A) = ${D(a / 100)}$, $P_A(B) = ${D(b / 100)}$ et $P_{\\overline{A}}(B) = ${D(c / 100)}$. Calculer $P_B(A)$, probabilité de l'évènement $A$ sachant que $B$ est réalisé.`,
          `$P_B(A) = ${D(this._r(r))}$`,
          [`$P_B(A) = ${D(b / 100)}$`, `$P_B(A) = ${D(pAB)}$`, `$P_B(A) = ${D(pB)}$`, `$P_B(A) = ${D(this._r(1 - r))}$`],
          'On utilise $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$, où $P(B)$ s\'obtient par la formule des probabilités totales.',
          `$P(A \\cap B) = ${D(a / 100)} \\times ${D(b / 100)} = ${D(pAB)}$.`,
          `$P(A \\cap B) = ${D(a / 100)} \\times ${D(b / 100)} = ${D(pAB)}$ et $P(B) = ${D(pAB)} + ${D(this._r(1 - a / 100))} \\times ${D(c / 100)} = ${D(pB)}$. Donc $P_B(A) = \\frac{${D(pAB)}}{${D(pB)}} = ${D(this._r(r))}$.`
        );
      }
      const J = this.randChoice(this._1T7_JEUX);
      const m = this._r(J.g.reduce((s, [g, p]) => s + g * p, 0));
      return this._xa([this.decText(m), 'Saisir la mise en euros (virgule décimale si besoin).'], T, 3, 'Jeu équitable',
        'Utiliser l\'espérance pour rendre un jeu équitable',
        `${J.s} : on gagne $${J.g[0][0]}$ € avec la probabilité $${D(J.g[0][1])}$, $${J.g[1][0]}$ € avec la probabilité $${D(J.g[1][1])}$, $${J.g[2][0]}$ € avec la probabilité $${D(J.g[2][1])}$, et rien sinon. Le joueur paie une mise de $m$ euros. Pour quelle valeur de $m$ le jeu est-il équitable, c'est-à-dire d'espérance de gain nulle ?`,
        `$m = ${D(m)}$`,
        [`$m = ${D(this._r(J.g[0][0] * J.g[0][1]))}$`, `$m = ${D(this._r((J.g[0][0] + J.g[1][0] + J.g[2][0]) / 4))}$`, `$m = ${D(this._r(m * 2))}$`, `$m = ${D(J.g[2][0])}$`],
        'Le gain algébrique est « lot moins mise » : son espérance vaut l\'espérance du lot diminuée de $m$. Le jeu est équitable lorsque cette espérance est nulle.',
        `Calcule l'espérance du lot : $${J.g.map(([g, p]) => `${g} \\times ${D(p)}`).join(' + ')}$.`,
        `Espérance du lot : $${J.g.map(([g, p]) => `${g} \\times ${D(p)}`).join(' + ')} = ${D(m)}$ (les issues sans lot comptent pour $0$). L'espérance du gain vaut $${D(m)} - m$ ; elle est nulle pour $m = ${D(m)}$ €.`
      );
    }
    if (fam === 0) {
      const B = this.randChoice(this._1T7_BER);
      const p = this.randChoice(B.p);
      if (Math.random() < 0.5) {
        const r = this._r(1 - (1 - p) ** 4);
        return this._xa([this.decText(r), this._VAL], T, 4, 'Au moins un succès',
          'Utiliser l\'évènement contraire dans une répétition d\'épreuves',
          `${B.s} avec la probabilité $${D(p)}$. On considère $4$ ${B.it}, les résultats étant indépendants. Quelle est la probabilité que le nombre ${/^[aeiouéh]/i.test(B.cnt) ? "d'" : "de "}${B.cnt} soit supérieur ou égal à $1$ ?`,
          `$${D(r)}$`,
          [`$${D(this._r(p ** 4))}$`, `$${D(this._r((1 - p) ** 4))}$`, `$${D(this._r(Math.min(0.99, 4 * p * (1 - p) ** 3)))}$`, `$${D(this._r(1 - p ** 4))}$`].filter((o) => o !== `$${D(r)}$`),
          'L\'évènement contraire de « au moins un succès » est « aucun succès » : on calcule sa probabilité (un seul chemin de l\'arbre) puis on la retranche à $1$.',
          `Le chemin « aucun succès » a pour probabilité $${D(this._r(1 - p))}^4$.`,
          `Aucun succès : $${D(this._r(1 - p))}^4 = ${D(this._r((1 - p) ** 4))}$. Au moins un succès : $1 - ${D(this._r((1 - p) ** 4))} = ${D(r)}$.`
        );
      }
      const r = this._r(3 * p * p * (1 - p) + p ** 3);
      return this._xa([this.decText(r), this._VAL], T, 4, 'Au moins deux succès sur trois',
        'Calculer une probabilité dans une répétition d\'épreuves',
        `${B.s} avec la probabilité $${D(p)}$. On considère $3$ ${B.it}, les résultats étant indépendants, et on note $X$ le nombre ${/^[aeiouéh]/i.test(B.cnt) ? "d'" : "de "}${B.cnt}. Calculer $P(X \\geqslant 2)$.`,
        `$P(X \\geqslant 2) = ${D(r)}$`,
        [`$P(X \\geqslant 2) = ${D(this._r(3 * p * p * (1 - p)))}$`, `$P(X \\geqslant 2) = ${D(this._r(p * p * (1 - p) + p ** 3))}$`, `$P(X \\geqslant 2) = ${D(this._r(p ** 3))}$`, `$P(X \\geqslant 2) = ${D(this._r(1 - r))}$`],
        '$\\{X \\geqslant 2\\} = \\{X = 2\\} \\cup \\{X = 3\\}$ : on additionne les probabilités des chemins de l\'arbre comportant au moins deux succès.',
        `Trois chemins comportent exactement deux succès et un seul en comporte trois.`,
        `$P(X = 2) = 3 \\times ${D(p)}^2 \\times ${D(this._r(1 - p))} = ${D(this._r(3 * p * p * (1 - p)))}$ et $P(X = 3) = ${D(p)}^3 = ${D(this._r(p ** 3))}$. Donc $P(X \\geqslant 2) = ${D(this._r(3 * p * p * (1 - p)))} + ${D(this._r(p ** 3))} = ${D(r)}$.`
      );
    }
    if (fam === 1) {
      const n = this.randChoice([25, 50, 100, 200, 400]);
      const k = this.randChoice([2, 3, 4, 5]);
      if (Math.random() < 0.5) {
        return this._xa([String(n * k * k), this._VAL], T, 4, 'Taille d\'échantillon et dispersion',
          'Relier la taille des échantillons à la dispersion des fréquences',
          `On simule un grand nombre d'échantillons de taille $${n}$ d'une épreuve de Bernoulli et on observe la dispersion des fréquences de succès autour de $p$. On admet que l'écart type de ces fréquences est de l'ordre de $\\frac{1}{\\sqrt{n}}$. Quelle taille d'échantillon faut-il choisir pour diviser cette dispersion par $${k}$ ?`,
          `$${n * k * k}$`,
          [`$${n * k}$`, `$${Math.round(n / k)}$` === `$${n * k * k}$` ? `$${n + k}$` : `$${n * 2 * k}$`, `$${n * k * k * k}$`, `$${n + k * k}$`],
          'L\'écart type des fréquences est proportionnel à $\\frac{1}{\\sqrt{n}}$ : pour le diviser par $k$, il faut multiplier la taille $n$ par $k^2$.',
          `Il faut multiplier $${n}$ par $${k}^2$.`,
          `Diviser $\\frac{1}{\\sqrt{n}}$ par $${k}$ revient à multiplier $\\sqrt{n}$ par $${k}$, donc $n$ par $${k}^2 = ${k * k}$ : il faut des échantillons de taille $${n} \\times ${k * k} = ${n * k * k}$.`
        );
      }
      const p = this.randChoice([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const s = this.randChoice([0.01, 0.02, 0.025, 0.03, 0.04, 0.05]);
      const lo = this._r(p - 2 * s); const hi = this._r(p + 2 * s);
      return this._xa([`(${this.decText(lo)};${this.decText(hi)})`, 'Saisir les deux bornes dans l\'ordre croissant, sous la forme (a ; b), par exemple (0,35;0,45).'], T, 4, 'Fluctuation d\'échantillonnage',
        'Exploiter la dispersion des fréquences d\'échantillons',
        `On simule $1\\,000$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${D(p)}$. L'écart type des fréquences de succès observées vaut $s = ${D(s)}$. On sait qu'environ $95\\,\\%$ des fréquences se trouvent à une distance de $p$ inférieure à $2s$. Déterminer les bornes de l'intervalle $[p - 2s ; p + 2s]$.`,
        `$(${D(lo)} ; ${D(hi)})$`,
        [`$(${D(this._r(p - s))} ; ${D(this._r(p + s))})$`, `$(${D(this._r(p - 3 * s))} ; ${D(this._r(p + 3 * s))})$`, `$(${D(this._r(p - 2 * s * s))} ; ${D(this._r(p + 2 * s * s))})$`],
        'Les bornes sont $p - 2s$ et $p + 2s$ ; environ $95\\,\\%$ des fréquences observées s\'y trouvent (environ $68\\,\\%$ à moins de $s$ et presque toutes à moins de $3s$).',
        `$2s = 2 \\times ${D(s)} = ${D(this._r(2 * s))}$.`,
        `$2s = ${D(this._r(2 * s))}$, donc $p - 2s = ${D(p)} - ${D(this._r(2 * s))} = ${D(lo)}$ et $p + 2s = ${D(p)} + ${D(this._r(2 * s))} = ${D(hi)}$. Environ $950$ des $1\\,000$ fréquences simulées devraient se trouver dans $[${D(lo)} ; ${D(hi)}]$.`
      );
    }
    let a; let b; let c;
    do { a = Math.round(this.randChoice(C.pA) * 100); b = Math.round(this.randChoice(C.q) * 100); c = Math.round(this.randChoice(C.q) * 100); } while (b === c);
    const pB = this._r((a * b + (100 - a) * c) / 1e4);
    const pAB = this._r(a * b / 1e4);
    return this._xa([this.decText(c / 100), this._VAL], T, 4, 'Retrouver une probabilité conditionnelle',
      'Exploiter la formule des probabilités totales',
      `${C.intro} ${ev} On sait que $P(A) = ${D(a / 100)}$, $P_A(B) = ${D(b / 100)}$ et $P(B) = ${D(pB)}$. Calculer $P_{\\overline{A}}(B)$.`,
      `$P_{\\overline{A}}(B) = ${D(c / 100)}$`,
      [`$P_{\\overline{A}}(B) = ${D(this._r(pB - pAB))}$`, `$P_{\\overline{A}}(B) = ${D(this._r(1 - b / 100))}$`, `$P_{\\overline{A}}(B) = ${D(this._r(pB - b / 100 < 0 ? b / 100 - pB : pB - b / 100))}$`, `$P_{\\overline{A}}(B) = ${D(this._r(1 - pB))}$`],
      'On écrit la formule des probabilités totales $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$, où la seule inconnue est $P_{\\overline{A}}(B)$.',
      `Commence par $P(A \\cap B) = ${D(a / 100)} \\times ${D(b / 100)}$, puis déduis-en $P(\\overline{A} \\cap B)$.`,
      `$P(A \\cap B) = ${D(pAB)}$, donc $P(\\overline{A} \\cap B) = ${D(pB)} - ${D(pAB)} = ${D(this._r(pB - pAB))}$. Comme $P(\\overline{A}) = ${D(this._r(1 - a / 100))}$, on obtient $P_{\\overline{A}}(B) = \\frac{${D(this._r(pB - pAB))}}{${D(this._r(1 - a / 100))}} = ${D(c / 100)}$.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T7() {
      const n = pick([4, 5, 10]), m = rnd(1, 4), g = n * rnd(1, 6), E = g / n - m;
      return {
        type: 'relations', sujet: 'gain moyen à un jeu', intro: `Une partie coûte $${m}$ €. On gagne un lot de $${g}$ € avec la probabilité $${fr(1, n)}$, et rien sinon. ${nom()} calcule l'espérance $E$ du bénéfice du joueur, en euros.`, fausse: 2, v: { E },
        lignes: [{ t: `La probabilité de ne rien gagner est $1 - ${fr(1, n)} = ${fr(n - 1, n)}$.`, c: `1-1/${n} = ${n - 1}/${n}` }, `$E = ${g} \\times ${fr(1, n)} + 0 \\times ${fr(n - 1, n)}$`, `$E = ${g / n}$`],
        pourquoi: `Le **bénéfice** tient compte du prix de la partie : le joueur gagne $${g} - ${m} = ${g - m}$ € ou perd $${m}$ €.`,
        correction: `$E = ${g - m} \\times ${fr(1, n)} - ${m} \\times ${fr(n - 1, n)} = ${E}$.`,
        demande: 'Combien vaut $E$ ?', reponse: E, cible: 'E',
        indice: 'Que possède le joueur de plus, ou de moins, après une partie perdue ?', indice2: 'Écris les deux valeurs possibles du bénéfice avant de calculer.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
    { gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
    { gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
    { gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
  ];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
    const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
    if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
    const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
    const val = { N, a, b, x, x2: a - x, y, y2: b - y };
    const S = (k) => (k === cache ? '?' : String(val[k]));
    const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
    const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
    const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
      Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
      + box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
      + box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
    const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
    if (palier === 1) {
      const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
      return exo({
        title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
        hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
        solution: `On utilise ${ou[0]} : ${ou[1]}.`
      });
    }
    return exo({
      title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
      statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
      hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
      solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1T7(tier) { return tier > 3 ? null : arbreEffectifs('1T7', tier); }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1T7(tier) {
      const p = rnd(4, 16) / 20, INT = '$[p - 2s ; p + 2s]$', s = pick([0.02, 0.03, 0.04, 0.05, 0.015, 0.025]), a = G.roundNum(p - 2 * s, 4), b = G.roundNum(p + 2 * s, 4), N = pick([100, 200, 400, 500, 1000]);
      const calcul = `$p - 2s = ${nb(p)} - 2 \\times ${nb(s)} = ${nb(a)}$ et $p + 2s = ${nb(p)} + 2 \\times ${nb(s)} = ${nb(b)}$`;
      const lire = () => {
        const n = pick([25, 50, 80, 100, 150, 200]), M = pick([300, 400, 500, 1000, 2000]);
        const [q, r, h, sol] = pick([
          ['Combien d\'échantillons ce programme simule-t-il ?', M, 'Combien de fois la fonction `frequence` est-elle appelée ?', `La dernière ligne appelle la fonction \`frequence\` pour \`k\` allant de $0$ à $${M - 1}$, donc $${nb(M)}$ fois. Chaque appel simule un échantillon : il y en a $${nb(M)}$.`],
          ['Quelle est la taille de chaque échantillon simulé ?', n, 'Quelle valeur le paramètre `n` prend-il à chaque appel de la fonction ?', `Chaque appel est \`frequence(${n})\` : la boucle répète $${n}$ fois l'épreuve de Bernoulli. Les échantillons sont de taille $${n}$.`],
          ['Combien d\'épreuves de Bernoulli ce programme simule-t-il en tout ?', M * n, 'Combien d\'échantillons sont simulés, et combien d\'épreuves contient chacun d\'eux ?', `Le programme simule $${nb(M)}$ échantillons, qui comptent chacun $${n}$ épreuves : $${nb(M)} \\times ${n} = ${nb(M * n)}$.`]
        ]);
        return exo({
          title: 'Lire un programme qui simule des échantillons', skill: 'Lire un programme de simulation en Python',
          statement: `Voici un programme qui simule des échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$ :${code(['from random import random', '', 'def frequence(n):', '    c = 0', '    for i in range(n):', `        if random() < ${p}:`, '            c = c + 1', '    return c / n', '', `F = [frequence(${n}) for k in range(${M})]`])}${q}`, answer: String(r),
          hint1: h, hint2: 'La liste `F` contient une fréquence par échantillon ; chaque fréquence est calculée par une boucle.', solution: sol
        });
      };
      const bornes = () => exo({
        title: 'Calculer l\'intervalle $[p - 2s ; p + 2s]$', skill: 'Étudier la fluctuation d\'échantillonnage', answerType: 'intervalle',
        statement: `On simule $N = ${nb(N)}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. L'écart type des fréquences obtenues est $s = ${nb(s)}$.\n\nCalculer l'intervalle ${INT}.\n\n*Écrire les bornes sous forme décimale.*`, answer: `[${txt(a)};${txt(b)}]`,
        hint1: 'L\'intervalle est centré en $p$. Commence par calculer $2s$.', hint2: 'Retire $2s$ à $p$ pour la première borne, ajoute $2s$ à $p$ pour la seconde.',
        solution: `${calcul}.\n\nL'intervalle est $[${nb(a)} ; ${nb(b)}]$. Il contient environ $95\\,\\%$ des fréquences simulées.`
      });
      const attendus = () => exo({
        title: 'Nombre d\'échantillons attendus dans $[p - 2s ; p + 2s]$', skill: 'Étudier la fluctuation d\'échantillonnage',
        statement: `On simule $N = ${nb(N)}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$ et l'on calcule la fréquence de succès de chacun. L'écart type de ces fréquences est $s = ${nb(s)}$.\n\nD'après le cours, environ combien d'échantillons ont une fréquence dans ${INT} ?`, answer: String(N * 0.95),
        hint1: 'Quel pourcentage des fréquences cet intervalle contient-il environ ?', hint2: 'Applique ce pourcentage au nombre d\'échantillons.',
        solution: `L'intervalle ${INT} contient environ $95\\,\\%$ des fréquences simulées.\n\n$0{,}95 \\times ${nb(N)} = ${nb(0.95 * N)}$ : environ $${nb(0.95 * N)}$ échantillons sont concernés.`
      });
      const compter = () => {
        const k = 10, bons = rnd(6, 9), v = melange(suite(k, (i) => G.roundNum(p + (Math.random() < 0.5 ? -1 : 1) * 2 * s * (i < bons ? rnd(0, 9) / 10 : rnd(12, 16) / 10), 3))), dans = v.filter((x) => x >= a && x <= b), prop = Math.random() < 0.5;
        return exo({
          title: 'Compter les fréquences dans $[p - 2s ; p + 2s]$', skill: 'Lire un programme qui compte des fréquences',
          statement: `On a simulé de nombreux échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. L'écart type des fréquences obtenues est $s = ${nb(s)}$. La liste \`F\` contient $${k}$ de ces fréquences.${code([`F = [${v.join(', ')}]`, `p, s = ${p}, ${s}`, 'c = 0', 'for f in F:', '    if p - 2 * s <= f <= p + 2 * s:', '        c = c + 1', prop ? 'print(c / len(F))' : 'print(c)'])}Quel nombre ce programme affiche-t-il ?`, answer: txt(prop ? dans.length / k : dans.length),
          hint1: 'Calcule les deux bornes de l\'intervalle avant de lire la liste.', hint2: prop ? 'Le programme n\'affiche pas `c`, mais une proportion : regarde bien la dernière ligne.' : 'La variable `c` compte les fréquences situées entre les deux bornes.',
          solution: `${calcul}.\n\nLes fréquences situées dans l'intervalle sont ${ligne(dans)} : il y en a $${dans.length}$.\n\n${prop ? `Le programme affiche la proportion $\\dfrac{${dans.length}}{${k}} = ${nb(dans.length / k)}$.` : `Le programme affiche $${dans.length}$.`}`
        });
      };
      const repartition = () => {
        const S = pick([0.02, 0.03, 0.04]), M = pick([100, 200]), v = [-3, -2, -1, 0, 1, 2, 3].map((i) => G.roundNum(p + i * S * 0.9, 3)), f = M / 100;
        let eff, m, ec;
        do { eff = [rnd(1, 3), rnd(5, 8), rnd(20, 25), 0, rnd(20, 25), rnd(5, 8), rnd(1, 3)].map((x) => x * f); eff[3] = M - total(eff); m = total(eff.map((x, i) => x * v[i])) / M; ec = Math.sqrt(eff.reduce((t, x, i) => t + x * (v[i] - m) ** 2, 0) / M); } while (Math.abs(ec - S) > 0.0045);
        const dedans = M - eff[0] - eff[6], lo = G.roundNum(p - 2 * S, 4), hi = G.roundNum(p + 2 * S, 4), pc = 100 * dedans / M;
        return exo({
          title: 'Compter les fréquences dans $[p - 2s ; p + 2s]$', skill: 'Étudier la répartition de fréquences simulées',
          statement: `On simule $N = ${M}$ échantillons d'une épreuve de Bernoulli de paramètre $p = ${nb(p)}$. Les fréquences obtenues, dont l'écart type arrondi au centième est $s = ${nb(S)}$, sont regroupées dans ce tableau :\n\n| Fréquence | ${v.map((x) => `$${nb(x)}$`).join(' | ')} |\n|:---:|${':---:|'.repeat(7)}\n| Nombre d'échantillons | ${eff.map((x) => `$${x}$`).join(' | ')} |\n\nQuel est le pourcentage d'échantillons dont la fréquence appartient à ${INT} ?`, answer: txt(pc), acceptedAnswers: [`${txt(pc)} %`],
          hint1: 'Calcule les bornes de l\'intervalle, puis repère les colonnes du tableau qui conviennent.', hint2: 'Il est plus rapide de compter les échantillons situés hors de l\'intervalle.',
          solution: `$p - 2s = ${nb(p)} - 2 \\times ${nb(S)} = ${nb(lo)}$ et $p + 2s = ${nb(p)} + 2 \\times ${nb(S)} = ${nb(hi)}$.\n\nSeules les fréquences $${nb(v[0])}$ et $${nb(v[6])}$ sont hors de l'intervalle, soit $${eff[0]} + ${eff[6]} = ${eff[0] + eff[6]}$ échantillons.\n\nIl en reste $${M} - ${eff[0] + eff[6]} = ${dedans}$, soit $${fr(dedans, M)} = ${nb(pc / 100)}$, c'est-à-dire $${nb(pc)}\\,\\%$. C'est proche de $95\\,\\%$.`
        });
      };
      return tire(tier, { 1: [lire], 2: [bornes, attendus], 3: [compter], 4: [repartition] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T7"] = "24f018";

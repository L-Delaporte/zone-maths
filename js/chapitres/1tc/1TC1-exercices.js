// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill, f) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.4"/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
const repere = (xmin, xmax, ymin, ymax, u) => {
    const X = (x) => 26 + (x - xmin) * u, Y = (y) => 14 + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
    body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
    for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 14, String(x), { s: 11, w: 500 });
    for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 5, Y(y) + 4, String(y), { a: 'end', s: 11, w: 500 });
    return { X, Y, body: body + T(X(0) - 6, Y(0) + 14, '0', { s: 11, w: 500 }), w: 44 + (xmax - xmin) * u, h: 32 + (ymax - ymin) * u };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1TC1(tier) {
      const ordre = () => {
        const proche = (A, i) => G.roundNum(A * 10 ** i + pick([-3, -2, -1, 1, 2, 3]) * 10 ** (i - 2), 6), A = rnd(2, 6), B = rnd(2, 5), i = rnd(0, 3), j = rnd(1, 3), fois = Math.random() < 0.6;
        const [x, y, r] = fois ? [proche(A, i), proche(B, j), A * B * 10 ** (i + j)] : [proche(A * B, i + 1), proche(B, j - 1), A * 10 ** (i + 2 - j)];
        const [x0, y0] = fois ? [A * 10 ** i, B * 10 ** j] : [A * B * 10 ** (i + 1), B * 10 ** (j - 1)], op = fois ? '\\times' : '\\div';
        return qcm({
          title: 'Ordre de grandeur d\'un résultat', skill: 'Estimer un ordre de grandeur', statement: `Sans poser l'opération, quel est un ordre de grandeur de $${nb(x)} ${op} ${nb(y)}$ ?`,
          options: [r, r * 10, r / 10, r * 100].map((v) => `$${nb(v)}$`), hint1: 'Remplace chaque nombre par un nombre proche avec lequel on calcule de tête.', hint2: 'Garde un seul chiffre significatif dans chaque nombre, ou deux si le calcul reste simple, puis compte les zéros avec soin.',
          solution: `$${nb(x)}$ est proche de $${nb(x0)}$ et $${nb(y)}$ est proche de $${nb(y0)}$.\n\n$${nb(x0)} ${op} ${nb(y0)} = ${nb(r)}$ : c'est un ordre de grandeur du résultat.`
        });
      };
      const courbe = () => {
        let y = [rnd(1, 7)]; while (y.length < 9) { const v = y[y.length - 1] + pick([-2, -1, 1, 2]); if (v >= 0 && v <= 7) y.push(v); }
        const P = repere(0, 8, 0, 7, 26);
        return { y, fig: svg(P.w, P.h, `Courbe d'une fonction f définie sur [0 ; 8], formée de segments, dans un repère gradué de 1 en 1. Elle passe par les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + suite(8, (i) => L(P.X(i), P.Y(y[i]), P.X(i + 1), P.Y(y[i + 1]), { c: BLUE, w: 2.8 })).join('')) };
      };
      const image = () => {
        const { y, fig } = courbe(), a = rnd(1, 8);
        return exo({
          title: 'Lecture graphique d\'une image', skill: 'Lire une image sur une courbe', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${fig}Lire $f(${a})$.`, answer: String(y[a]),
          hint1: `Le nombre $${a}$ se place sur l'axe des abscisses, l'axe horizontal.`, hint2: 'Rejoins la courbe verticalement, puis lis la valeur sur l\'axe des ordonnées.',
          solution: `Le point de la courbe d'abscisse $${a}$ a pour ordonnée $${y[a]}$ : $f(${a}) = ${y[a]}$.`
        });
      };
      const antecedents = () => {
        let c, k, S;
        do { c = courbe(); k = rnd(1, 6); S = c.y.map((v, i) => (v === k ? i : i < 8 && (v - k) * (c.y[i + 1] - k) < 0 ? i + (k - v) / (c.y[i + 1] - v) : null)).filter((x) => x !== null); } while (S.length < 2);
        return exo({
          title: 'Lecture graphique : nombre de solutions d\'une équation', skill: 'Résoudre graphiquement une équation', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${c.fig}Combien l'équation $f(x) = ${k}$ a-t-elle de solutions ?`, answer: String(S.length),
          hint1: `On cherche les points de la courbe dont l'ordonnée est égale à $${k}$.`, hint2: `Imagine la droite horizontale d'équation $y = ${k}$ : combien de fois rencontre-t-elle la courbe ?`,
          solution: `La droite d'équation $y = ${k}$ coupe la courbe aux points d'abscisses ${ligne(S)}.\n\nL'équation $f(x) = ${k}$ a donc $${S.length}$ solutions.`
        });
      };
      const boite = () => {
        const [quoi, pas, dep, unite] = pick([['les notes d\'une classe à un contrôle', 1, 2, 'points'], ['les durées, en minutes, des trajets des employés d\'une entreprise', 5, 5, 'minutes'], ['les masses, en kilogrammes, des colis d\'une livraison', 1, 1, 'kilogrammes'], ['les âges des adhérents d\'un club', 5, 10, 'ans']]);
        const g = [0]; while (g.length < 5) g.push(g[g.length - 1] + rnd(1, 4)); const debut = rnd(0, 2), v = g.map((x) => dep + pas * (x + debut)), nom = ['minimum', 'premier quartile', 'médiane', 'troisième quartile', 'maximum'];
        const u = 19, X = (x) => 26 + (x - dep) / pas * u, fin = 18, axe = 92, y = 42;
        let body = L(X(dep), axe, X(dep + pas * fin), axe, { w: 1.6 });
        for (let k = 0; k <= fin; k++) body += L(X(dep + pas * k), axe - 4, X(dep + pas * k), axe + 4, { w: 1.2 }) + T(X(dep + pas * k), axe + 18, String(dep + pas * k), { s: 10.5, w: 500 }) + L(X(dep + pas * k), 14, X(dep + pas * k), axe - 4, { c: SOFT, w: 0.4 });
        body += L(X(v[0]), y, X(v[1]), y) + L(X(v[3]), y, X(v[4]), y) + L(X(v[0]), y - 10, X(v[0]), y + 10) + L(X(v[4]), y - 10, X(v[4]), y + 10) + rect(X(v[1]), y - 18, X(v[3]) - X(v[1]), 36, BLUE, 0.25) + L(X(v[2]), y - 18, X(v[2]), y + 18, { c: RED, w: 3 });
        const intro = `Le diagramme en boîte (ou boîte à moustaches) ci-dessous résume ${quoi} :${svg(26 + fin * u + 24, 118, `Diagramme en boîte sur un axe gradué de ${pas} en ${pas}. ${nom.map((x, i) => `${x} : ${v[i]}`).join(' ; ')}.`, body)}`;
        const commun = { title: 'Lire un diagramme en boîte', skill: 'Lire les indicateurs d\'une série sur un diagramme en boîte' };
        const lu = `On lit : ${nom.map((x, i) => `${x} $${v[i]}$`).join(', ')}.`;
        if (tier === 1) {
          const [q, r, h, s] = pick([['la médiane', v[2], 'La médiane est représentée par le trait placé à l\'intérieur de la boîte.', `La médiane est $${v[2]}$.`], ['le premier quartile', v[1], 'Les quartiles sont les deux bords de la boîte.', `Le bord gauche de la boîte donne le premier quartile : $${v[1]}$.`], ['le troisième quartile', v[3], 'Les quartiles sont les deux bords de la boîte.', `Le bord droit de la boîte donne le troisième quartile : $${v[3]}$.`], ['l\'étendue', v[4] - v[0], 'L\'étendue est la différence entre la plus grande valeur et la plus petite.', `L'étendue est $${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`]]);
          return exo(Object.assign({}, commun, { statement: `${intro}Quel${/^l[a']/.test(q) ? 'le' : ''} est ${q} de cette série ?`, answer: String(r), hint1: h, hint2: 'Descends verticalement jusqu\'à l\'axe et regarde bien sa graduation.', solution: `${lu}\n\n${s}` }));
        }
        if (Math.random() < 0.5) return exo(Object.assign({}, commun, {
          statement: `${intro}Quel est l'écart interquartile de cette série ?`, answer: String(v[3] - v[1]), hint1: 'L\'écart interquartile est la longueur de la boîte.', hint2: 'C\'est la différence entre le troisième et le premier quartile.',
          solution: `${lu}\n\nL'écart interquartile est $${v[3]} - ${v[1]} = ${v[3] - v[1]}$.`
        }));
        const k = rnd(1, 3), sup = Math.random() < 0.5, pc = sup ? 100 - 25 * k : 25 * k;
        return exo(Object.assign({}, commun, {
          statement: `${intro}Environ quel pourcentage des valeurs de la série sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$ ${unite} ?`, answer: String(pc), acceptedAnswers: [`${pc} %`], hint1: `À quel indicateur correspond la valeur $${v[k]}$ sur le diagramme ?`, hint2: 'Les quartiles et la médiane partagent la série rangée en quatre parties qui contiennent chacune environ un quart des valeurs.',
          solution: `La valeur $${v[k]}$ est ${['', 'le premier quartile', 'la médiane', 'le troisième quartile'][k]}.\n\nLes trois indicateurs partagent la série en quatre quarts : environ $${pc}\\,\\%$ des valeurs sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$.`
        }));
      };
      const droite = () => {
        const lue = tier === 2;
        const [n, d] = pick(lue ? [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2]] : [[2, 1], [3, 1], [4, 1], [5, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [3, 2], [-1, 2], [-3, 2]]);
        const p = lue ? rnd(-2, n > 2 ? 2 : 3) : rnd(-8, 9), f = (x) => n * x / d + p, eq = `${d === 1 ? G.formatCoef(n) : `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`}x${p ? ` ${sg(p)}` : ''}`, rep = `y=${d === 1 ? G.formatCoef(n) : `${n}/${d}`}x${p ? (p > 0 ? `+${p}` : p) : ''}`;
        const xa = lue ? 0 : d * rnd(-3, 2, [0]), xb = xa + d * (lue ? 1 : rnd(1, 3)), A = [xa, f(xa)], B = [xb, f(xb)];
        const pente = `$\\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${B[1]} - ${ent(A[1])}}{${B[0]} - ${ent(A[0])}} = ${B[0] - A[0] === 1 ? n : fr(B[1] - A[1], B[0] - A[0])}${B[0] - A[0] > 1 && (d === 1 || G.gcd(B[1] - A[1], B[0] - A[0]) > 1) ? ` = ${ff(n, d)}` : ''}$`;
        const CONS = '\n\n*Écrire l\'équation réduite sous la forme y = mx + p.*';
        if (lue) {
          const P = repere(-4, 4, -4, 5, 26), xs = suite(801, (i) => -4 + i / 100).filter((x) => f(x) >= -4 && f(x) <= 5), [a, b] = [xs[0], xs[xs.length - 1]];
          const fig = svg(P.w, P.h, `Droite d tracée dans un repère gradué de 1 en 1. Elle passe par les points A(${A.join(' ; ')}) et B(${B.join(' ; ')}).`, P.body + L(P.X(a), P.Y(f(a)), P.X(b), P.Y(f(b)), { c: BLUE, w: 2.6 }) + dot(P.X(A[0]), P.Y(A[1])) + dot(P.X(B[0]), P.Y(B[1])) + T(P.X(A[0]) + 12, P.Y(A[1]) + (n > 0 ? 15 : -6), 'A') + T(P.X(B[0]) + 12, P.Y(B[1]) + (n > 0 ? 15 : -6), 'B'));
          return exo({
            title: 'Équation d\'une droite', skill: 'Lire l\'équation réduite d\'une droite', answerType: 'equationDroite', statement: `Déterminer l'équation réduite de la droite $d$ qui passe par les points $A$ et $B$ :${fig}${CONS.trim()}`, answer: rep,
            hint1: 'L\'ordonnée à l\'origine se lit sur l\'axe vertical, là où la droite le coupe.', hint2: 'Le coefficient directeur est la variation de $y$ divisée par la variation de $x$ entre $A$ et $B$.',
            solution: `On lit $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. L'ordonnée à l'origine est $${p}$.\n\nLe coefficient directeur est ${pente}.\n\nL'équation réduite est $y = ${eq}$.`
          });
        }
        return exo({
          title: 'Équation d\'une droite', skill: 'Déterminer l\'équation réduite d\'une droite passant par deux points', answerType: 'equationDroite', statement: `Dans un repère, une droite passe par les points $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. Déterminer son équation réduite.${CONS}`, answer: rep,
          hint1: 'Commence par le coefficient directeur : variation des ordonnées divisée par variation des abscisses.', hint2: 'Remplace ensuite $x$ et $y$ par les coordonnées de $A$ pour trouver $p$.',
          solution: `Le coefficient directeur est ${pente}.\n\nLe point $A$ est sur la droite : $${A[1]} = ${ff(n, d)} \\times ${ent(A[0])} + p$, donc $p = ${A[1]} - ${ent(n * A[0] / d)} = ${p}$.\n\nL'équation réduite est $y = ${eq}$.`
        });
      };
      const isoler = () => {
        const a = pick([2, 3, 4, 5, 6, 8]), b = rnd(2, 15);
        const [cadre, formule, x, etapes, ...reponses] = pick(tier === 2 ? [
          ['La vitesse $v$, la distance $d$ et la durée $t$ sont liées par la formule', 'v = \\dfrac{d}{t}', 't', 'On multiplie les deux membres par $t$ : $v \\times t = d$. On divise ensuite par $v$.', '\\dfrac{d}{v}', '\\dfrac{v}{d}', 'v \\times d', 'd - v'],
          ['La tension $U$, la résistance $R$ et l\'intensité $I$ sont liées par la formule', 'U = R \\times I', 'I', 'On divise les deux membres par $R$.', '\\dfrac{U}{R}', '\\dfrac{R}{U}', 'U \\times R', 'U - R'],
          ['La masse volumique $r$, la masse $m$ et le volume $V$ sont liés par la formule', 'r = \\dfrac{m}{V}', 'V', 'On multiplie les deux membres par $V$ : $r \\times V = m$. On divise ensuite par $r$.', '\\dfrac{m}{r}', '\\dfrac{r}{m}', 'r \\times m', 'm - r'],
          ['L\'aire $A$ d\'un triangle de base $b$ et de hauteur $h$ est donnée par la formule', 'A = \\dfrac{b \\times h}{2}', 'h', 'On multiplie les deux membres par $2$ : $2A = b \\times h$. On divise ensuite par $b$.', '\\dfrac{2 \\times A}{b}', '\\dfrac{A}{2 \\times b}', '2 \\times A - b', '\\dfrac{A \\times b}{2}'],
          ['Le prix $P$ de $n$ articles vendus $u$ euros chacun est donné par la formule', 'P = n \\times u', 'u', 'On divise les deux membres par $n$.', '\\dfrac{P}{n}', '\\dfrac{n}{P}', 'P \\times n', 'P - n']
        ] : [
          ['Le périmètre $P$ d\'un rectangle de longueur $L$ et de largeur $a$ est donné par la formule', 'P = 2 \\times (L + a)', 'L', 'On divise les deux membres par $2$ : $\\dfrac{P}{2} = L + a$. On retire ensuite $a$.', '\\dfrac{P}{2} - a', '\\dfrac{P - a}{2}', '\\dfrac{P}{2} + a', 'P - 2 \\times a - 2'],
          ['La vitesse $v$ d\'un mobile après une durée $t$ est donnée, avec $a$ et $u$ constants, par la formule', 'v = a \\times t + u', 't', 'On retire $u$ aux deux membres : $v - u = a \\times t$. On divise ensuite par $a$.', '\\dfrac{v - u}{a}', '\\dfrac{v}{a} - u', '\\dfrac{v + u}{a}', 'a \\times (v - u)'],
          [`Le coût $C$ de fabrication de $n$ objets est donné, en euros, par la formule`, `C = ${a} \\times n + ${b}`, 'n', `On retire $${b}$ aux deux membres : $C - ${b} = ${a} \\times n$. On divise ensuite par $${a}$.`, `\\dfrac{C - ${b}}{${a}}`, `\\dfrac{C}{${a}} - ${b}`, `\\dfrac{C + ${b}}{${a}}`, `${a} \\times (C - ${b})`],
          ['La température $F$ en degrés Fahrenheit et la température $C$ en degrés Celsius sont liées par la formule', 'F = 1{,}8 \\times C + 32', 'C', 'On retire $32$ aux deux membres : $F - 32 = 1{,}8 \\times C$. On divise ensuite par $1{,}8$.', '\\dfrac{F - 32}{1{,}8}', '\\dfrac{F}{1{,}8} - 32', '\\dfrac{F + 32}{1{,}8}', '1{,}8 \\times (F - 32)'],
          ['Le volume $V$ d\'une pyramide dont la base a pour aire $B$ et de hauteur $h$ est donné par la formule', 'V = \\dfrac{B \\times h}{3}', 'h', 'On multiplie les deux membres par $3$ : $3V = B \\times h$. On divise ensuite par $B$.', '\\dfrac{3 \\times V}{B}', '\\dfrac{V}{3 \\times B}', '3 \\times V - B', '\\dfrac{V \\times B}{3}']
        ]);
        return qcm({
          title: 'Isoler une variable dans une formule', skill: 'Exprimer une variable en fonction des autres', statement: `${cadre} $${formule}$.\n\nExprimer $${x}$ en fonction des autres variables.`, options: reponses.map((r) => `$${x} = ${r}$`),
          hint1: `On traite la formule comme une équation d'inconnue $${x}$ : on fait la même opération sur les deux membres.`, hint2: 'Contrôle ensuite avec des valeurs simples que la formule de départ reste vraie.', solution: `${etapes}\n\nOn obtient $${x} = ${reponses[0]}$.`
        });
      };
      return tire(tier, { 1: [ordre, image, boite], 2: [antecedents, boite, droite, isoler], 3: [droite, isoler] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC1"] = "311812";

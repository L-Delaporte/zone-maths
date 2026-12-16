// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2N5_pct(x, d = 2) {
    return `${this.dec(x, d)}\\,\\%`;
  },
_2N5_evo(x, d = 2) {
    const r = Math.sign(x) * Math.round(Math.abs(x) * 10 ** d) / 10 ** d;
    if (r === 0) return 'Aucune évolution';
    return r > 0 ? `Une hausse de $${this._2N5_pct(r, d)}$` : `Une baisse de $${this._2N5_pct(-r, d)}$`;
  },
_2N5_verb(t) {
    return t > 0 ? `augmente de $${this._2N5_pct(t)}$` : `diminue de $${this._2N5_pct(-t)}$`;
  },
_2N5_rate(v, lo, hi) {
    let t = 0;
    let guard = 0;
    while ((t === 0 || (v * t) % 100 !== 0) && guard < 500) { t = this.randInt(lo, hi); guard++; }
    return t === 0 || (v * t) % 100 !== 0 ? (lo < 0 ? -50 : 50) : t;
  },
_2N5_int(x) {
    const [i, d] = this.dec(x, 2).split('{,}');
    const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return d ? `${g}{,}${d}` : g;
  },
_2N5_CTX: [
    { s: 'Le prix d\'un vélo', u: ' €', q: ' (en euros)', vd: [150, 200, 250, 300, 400, 500, 800, 1200], down: 30, up: 30 },
    { s: 'Le loyer mensuel d\'un appartement', u: ' €', q: ' (en euros)', vd: [400, 500, 600, 800, 1000, 1200], down: 10, up: 20 },
    { s: 'Le prix d\'un abonnement annuel de transport', u: ' €', q: ' (en euros)', vd: [200, 240, 250, 300, 400, 500], down: 15, up: 25 },
    { s: 'La consommation d\'eau annuelle d\'une famille', f: true, u: ' m³', q: ' (en m³)', vd: [80, 120, 150, 160, 200, 240], down: 30, up: 30 },
    { s: 'Le nombre annuel de visiteurs d\'un musée', u: '', q: '', vd: [2000, 4000, 5000, 8000, 12000, 20000, 25000, 40000, 50000], down: 40, up: 50 },
    { s: 'Le nombre d\'adhérents d\'un club sportif', u: '', q: '', vd: [40, 50, 60, 80, 120, 150, 200, 240, 250, 300, 400], down: 40, up: 60 },
    { s: 'La production annuelle d\'une usine', f: true, u: ' tonnes', q: ' (en tonnes)', vd: [200, 400, 500, 800, 1200, 2000, 2500, 4000], down: 40, up: 40 },
    { s: 'Le chiffre d\'affaires mensuel d\'une boutique', u: ' €', q: ' (en euros)', vd: [5000, 8000, 12000, 20000, 25000, 40000, 50000], down: 40, up: 60 },
    { s: 'Le cours d\'une action', u: ' €', q: ' (en euros)', vd: [20, 25, 40, 50, 60, 80, 120, 150, 250], down: 95, up: 200 },
    { s: 'Le nombre d\'abonnés d\'une chaîne vidéo', u: '', q: '', vd: [400, 500, 800, 1200, 2000, 4000, 5000, 8000], down: 60, up: 200 },
    { s: 'Le nombre de téléchargements mensuels d\'une application', u: '', q: '', vd: [800, 1200, 2000, 4000, 5000, 8000, 12000, 20000], down: 95, up: 200 },
    { s: 'Le nombre de visiteurs mensuels d\'un site internet', u: '', q: '', vd: [1200, 2000, 4000, 5000, 8000, 12000, 20000, 40000], down: 95, up: 200 }
  ],
_2N5_PROP: [
    ['élèves d\'un lycée', 'sont internes'], ['adhérents d\'une association sportive', 'pratiquent la natation'],
    ['salariés d\'une entreprise', 'travaillent à temps partiel'], ['spectateurs d\'un festival', 'ont moins de 25 ans'],
    ['habitants d\'un village', 'utilisent les transports en commun']],
_2N5_PP: [
    ['des élèves d\'un lycée sont en filière générale', 'd\'entre eux suivent la spécialité physique-chimie', 'élèves du lycée suivent cette spécialité'],
    ['des salariés d\'une entreprise sont cadres', 'des cadres sont des femmes', 'salariés sont des femmes cadres'],
    ['des adhérents d\'un club pratiquent la compétition', 'des compétiteurs ont moins de 18 ans', 'adhérents sont des compétiteurs de moins de 18 ans'],
    ['des foyers d\'une ville possèdent une voiture', 'de ces foyers possèdent une voiture électrique', 'foyers de la ville possèdent une voiture électrique']],
_2N5_pick(...rates) {
    const lo = Math.min(0, ...rates);
    const hi = Math.max(0, ...rates);
    return this.randChoice(this._2N5_CTX.filter((c) => c.down >= -lo && c.up >= hi));
  },
gen_2N5(tier) {
    const T = '2N5';
    const xq = this._lyX('2N5', tier, [1, 1, 2, 1][tier - 1]);
    if (xq) return xq;
    const I = (n) => this._2N5_int(n);
    const D = (x) => this.dec(x, 2);
    const P = (x, d) => this._2N5_pct(x, d);
    const EV = (x, d) => this._2N5_evo(x, d);
    const TX = 'Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).';
    const PC = 'Saisir le pourcentage sans le symbole % (par exemple 12,5).';
    const R2 = (x) => this._xd(Math.sign(x) * Math.round(Math.abs(x) * 100) / 100, 2);
    if (tier === 1) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const up = Math.random() < 0.5;
        const t = up ? this.randInt(1, 120) : this.randInt(1, 95);
        const s = up ? t : -t;
        const cm = 1 + s / 100;
        const what = this._2N5_pick(s).s;
        return this.makeMcq(T, 1, 'Coefficient multiplicateur',
          'Associer un taux d\'évolution à son coefficient multiplicateur',
          `${what} ${this._2N5_verb(s)} en un an. Par quel nombre cette grandeur est-elle multipliée ?`,
          `$${this.dec(cm)}$`,
          [`$${this.dec(t / 100)}$`, `$${this.dec(1 - s / 100)}$`, `$${this.dec(1 + s / 1000)}$`, `$${this.dec(t)}$`],
          up ? 'Une hausse de $p\\,\\%$ revient à multiplier par $1 + \\frac{p}{100}$.' : 'Une baisse de $p\\,\\%$ revient à multiplier par $1 - \\frac{p}{100}$.',
          `Écris $${P(t)}$ en écriture décimale, puis ${up ? 'ajoute ce nombre à' : 'retranche ce nombre de'} $1$.`,
          `$${t} \\div 100 = ${this.dec(t / 100)}$ : le taux d'évolution vaut $t = ${this.dec(s / 100)}$, donc le coefficient multiplicateur est $CM = 1 + t = 1 ${up ? '+' : '-'} ${this.dec(t / 100)} = ${this.dec(cm)}$.`
        );
      }
      if (kind === 1) {
        let s = 0;
        while (s === 0) s = this.randInt(-90, 160);
        const cm = 1 + s / 100;
        const c = this._2N5_pick(s);
        return this._xa([String(s), TX], T, 1, 'Taux à partir du coefficient',
          'Retrouver le taux d\'évolution à partir du coefficient multiplicateur',
          `En un an, ${c.s.charAt(0).toLowerCase() + c.s.slice(1)} a été multiplié${c.f ? 'e' : ''} par $${this.dec(cm)}$. Quelle évolution cette grandeur a-t-elle subie ?`,
          EV(s),
          [EV(-s), EV(100 * cm), EV(-100 * cm), EV(s > 0 ? -(100 - s) : 100 + s)],
          'Le coefficient multiplicateur vaut $CM = 1 + t$.',
          `Calcule $t = CM - 1 = ${this.dec(cm)} - 1$.`,
          `$t = CM - 1 = ${this.dec(cm)} - 1 = ${this.dec(s / 100)}$, soit ${s > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(s))}$.`
        );
      }
      const N = this.randChoice([200, 250, 400, 500, 600, 800, 1000, 1200, 1250, 1500, 2000, 2500]);
      let k = this.randInt(2, 95);
      while ((k * N) % 100 !== 0) k = this.randInt(2, 95);
      const nA = (k * N) / 100;
      const ctx = this.randChoice(this._2N5_PROP);
      if (Math.random() < 0.5) {
        return this._xa([String(k), PC], T, 1, 'Calcul d\'une proportion',
          'Calculer la proportion d\'une sous-population',
          `Parmi les $${I(N)}$ ${ctx[0]}, $${I(nA)}$ ${ctx[1]}. Quelle est la proportion, en pourcentage, de ceux qui ${ctx[1]} ?`,
          `$${P(k)}$`,
          [`$${P(100 - k)}$`, `$${P(N / nA, 2)}$`, `$${P(nA / 10)}$`, `$${P(k / 10)}$`],
          'La proportion est $p = \\frac{n_A}{n_E}$.',
          `Divise $${I(nA)}$ par $${I(N)}$, puis multiplie par $100$.`,
          `$p = ${I(nA)} \\div ${I(N)} = ${this.dec(k / 100)}$ et $${this.dec(k / 100)} \\times 100 = ${k}$, soit $${P(k)}$.`
        );
      }
      return this.makeMcq(T, 1, 'Effectif à partir d\'une proportion',
        'Calculer un effectif connaissant une proportion',
        `Parmi les $${I(N)}$ ${ctx[0]}, $${P(k)}$ ${ctx[1]}. Combien sont-ils ?`,
        `$${D(nA)}$`,
        [`$${D(N - nA)}$`, `$${D(N / k)}$`, `$${D(N + nA)}$`, `$${D(k * N / 1000)}$`],
        'L\'effectif est $n_A = p \\times n_E$.',
        `Calcule $${this.dec(k / 100)} \\times ${I(N)}$.`,
        `$n_A = ${this.dec(k / 100)} \\times ${I(N)} = ${I(nA)}$.`
      );
    }
    if (tier === 2) {
      const kind = this.randInt(0, 2);
      const c = this.randChoice(this._2N5_CTX);
      const VD = this.randChoice(c.vd);
      const t = this._2N5_rate(VD, -Math.min(c.down, 60), Math.min(c.up, 80));
      const VA = (VD * (100 + t)) / 100;
      const what = c.s;
      const VAL = 'Saisir le nombre, sans unité.';
      if (kind === 0) {
        const sg = (x) => (x > 0 ? '+' : '-') + P(Math.abs(x));
        return this._xa([String(t), TX], T, 2, 'Taux d\'évolution',
          'Calculer un taux d\'évolution entre deux valeurs',
          `${what} passe de $${I(VD)}$ à $${I(VA)}$${c.u} en un an. Quel est le taux d'évolution ?`,
          `$${sg(t)}$`,
          [`$${sg(-t)}$`, `$${sg(Math.round(((VA - VD) / VA) * 10000) / 100)}$`, `$${sg(Math.abs(VA - VD) <= 300 ? VA - VD : t / 2)}$`, `$${sg(100 + t)}$`],
          'Le taux d\'évolution est $t = \\frac{V_A - V_D}{V_D}$.',
          `Ici $V_D = ${I(VD)}$ et $V_A - V_D = ${I(VA - VD)}$.`,
          `$t = \\frac{${I(VA)} - ${I(VD)}}{${I(VD)}} = \\frac{${I(VA - VD)}}{${I(VD)}} = ${this.dec(t / 100)}$, soit $${sg(t)}$ : ${t > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t))}$.`
        );
      }
      if (kind === 1) {
        return this._xa([String(VA), VAL], T, 2, 'Valeur après évolution',
          'Appliquer un taux d\'évolution à une valeur',
          `${what} valait $${I(VD)}$${c.u}, puis ${this._2N5_verb(t).replace('augmente', 'a augmenté').replace('diminue', 'a diminué')} en un an. Quelle est sa nouvelle valeur${c.q} ?`,
          `$${I(VA)}$`,
          [`$${I(VD + t)}$`, `$${I((VD * Math.abs(t)) / 100)}$`, `$${I((VD * (100 - t)) / 100)}$`, `$${I(VD * (1 + t / 10))}$`],
          'On multiplie la valeur de départ par le coefficient $CM = 1 + t$.',
          `$CM = ${this.dec(1 + t / 100)}$.`,
          `$V_A = ${I(VD)} \\times ${this.dec(1 + t / 100)} = ${I(VA)}$${c.u}.`
        );
      }
      return this._xa([String(VD), VAL], T, 2, 'Valeur avant évolution',
        'Retrouver une valeur initiale en divisant par le coefficient multiplicateur',
        `Après avoir ${t > 0 ? 'augmenté' : 'diminué'} de $${P(Math.abs(t))}$ en un an, ${what.charAt(0).toLowerCase() + what.slice(1)} vaut $${I(VA)}$${c.u}. Quelle était sa valeur initiale${c.q} ?`,
        `$${I(VD)}$`,
        [`$${I((VA * (100 - t)) / 100)}$`, `$${I((VA * (100 + t)) / 100)}$`, `$${I(VA - t)}$`, `$${I(VA + t)}$`],
        'On a $V_A = V_D \\times CM$, donc $V_D = \\frac{V_A}{CM}$.',
        `$CM = ${this.dec(1 + t / 100)}$ : divise $${I(VA)}$ par ce coefficient.`,
        `$V_D = \\frac{${I(VA)}}{${this.dec(1 + t / 100)}} = ${I(VD)}$${c.u}. Appliquer le taux opposé ($${I(VA)} \\times ${this.dec(1 - t / 100)}$) serait une erreur.`
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.55) {
        let t1 = 0; let t2 = 0;
        while (t1 === 0 || t2 === 0 || (100 + t1) * (100 + t2) === 10000) {
          t1 = this.randInt(-12, 16) * 5;
          t2 = this.randInt(-12, 16) * 5;
          if (Math.random() < 0.4) t2 = this.randInt(-40, 60);
        }
        const tg = ((100 + t1) * (100 + t2) - 10000) / 100;
        const what = this._2N5_pick(t1, t2, Math.min(tg, 200)).s;
        const cm1 = this.dec(1 + t1 / 100); const cm2 = this.dec(1 + t2 / 100);
        return this._xa([R2(tg), TX], T, 3, 'Évolutions successives',
          'Calculer le taux global de deux évolutions successives',
          `${what} ${this._2N5_verb(t1)} une première année, puis ${this._2N5_verb(t2)} l'année suivante. Quelle est l'évolution globale sur les deux années ?`,
          EV(tg),
          [EV(t1 + t2), EV(-tg), EV(t1 + t2 - (t1 * t2) / 100), EV(t1 * t2 / 100)],
          'On multiplie les coefficients multiplicateurs (les pourcentages ne s\'additionnent pas).',
          `$CM_1 = ${cm1}$ et $CM_2 = ${cm2}$.`,
          `$CM = ${cm1} \\times ${cm2} = ${this.dec(1 + tg / 100, 6)}$, donc $t = CM - 1 = ${this.dec(tg / 100, 6)}$ : ${tg > 0 ? 'une hausse' : 'une baisse'} globale de $${P(Math.abs(tg))}$.`
        );
      }
      const p1 = this.randInt(2, 19) * 5;
      const p2 = this.randInt(1, 19) * 5;
      const ctx = this.randChoice(this._2N5_PP);
      const p = (p1 * p2) / 100;
      return this._xa([R2(p), PC], T, 3, 'Proportion de proportion',
        'Calculer une proportion de proportion',
        `$${P(p1)}$ ${ctx[0]} et $${P(p2)}$ ${ctx[1]}. Quelle proportion des ${ctx[2]} ?`,
        `$${P(p)}$`,
        [`$${P(p1 + p2)}$`, `$${P(Math.abs(p1 - p2))}$`, `$${P((p1 + p2) / 2)}$`, `$${P(100 - p)}$`],
        'Une proportion d\'une proportion se calcule par un produit.',
        `Calcule $${this.dec(p2 / 100)} \\times ${this.dec(p1 / 100)}$.`,
        `$p = ${this.dec(p2 / 100)} \\times ${this.dec(p1 / 100)} = ${this.dec(p / 100)}$, soit $${P(p)}$.`
      );
    }
    const kind = this.randInt(0, 2);
    if (kind === 0) {
      let t = 0;
      while (t === 0) t = this.randInt(-80, 150);
      const tr = (100 / (100 + t) - 1) * 100;
      const what = this._2N5_pick(t).s;
      const exact = this.isDecimal(tr, 2);
      return this._xa([R2(tr), TX], T, 4, 'Évolution réciproque',
        'Déterminer le taux d\'évolution réciproque',
        `${what} ${this._2N5_verb(t)} en un an. Quelle évolution permettrait de revenir à la valeur initiale${exact ? '' : ' (taux arrondi à $0{,}01\\,\\%$ près)'} ?`,
        EV(tr),
        [EV(-t), EV(-tr), EV(t === 100 ? -t / 4 : (-t / (100 - t)) * 100), EV(tr * 2)],
        'Le coefficient réciproque est l\'inverse du coefficient multiplicateur.',
        `$CM = ${this.dec(1 + t / 100)}$, donc $CM' = \\frac{1}{${this.dec(1 + t / 100)}}$.`,
        `$CM' = \\frac{1}{${this.dec(1 + t / 100)}} ${exact ? '=' : '\\approx'} ${this.dec(1 + tr / 100, 6)}$, donc $t' = CM' - 1 ${exact ? '=' : '\\approx'} ${this.dec(tr / 100, 6)}$ : ${tr > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(tr))}$${exact ? '' : ' environ'}.`
      );
    }
    if (kind === 1) {
      const t = this.randChoice([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15]) * (Math.random() < 0.7 ? 1 : -1);
      const n = this.randInt(2, 6);
      const cm = 1 + t / 100;
      const tg = (cm ** n - 1) * 100;
      const ex = this.isDecimal(cm ** n, 6);
      const what = this._2N5_pick(t, tg).s;
      return this._xa([R2(tg), TX], T, 4, 'Évolutions identiques répétées',
        'Calculer le taux global de plusieurs évolutions identiques',
        `${what} ${this._2N5_verb(t)} chaque année pendant $${n}$ ans. Quelle est l'évolution globale sur ces $${n}$ années (taux arrondi à $0{,}01\\,\\%$ près) ?`,
        EV(tg),
        [EV(n * t), EV((cm ** (n - 1) - 1) * 100), EV((cm ** (n + 1) - 1) * 100), EV(-tg)],
        `$${n}$ évolutions de même coefficient $CM$ donnent le coefficient global $CM^{${n}}$.`,
        `$CM = ${this.dec(cm)}$ ; calcule $${this.dec(cm)}^{${n}}$.`,
        `$CM_{\\text{global}} = ${this.dec(cm)}^{${n}} ${ex ? '=' : '\\approx'} ${this.dec(cm ** n, 6)}$, donc $t ${ex ? '=' : '\\approx'} ${this.dec(tg / 100, 6)}$ : ${tg > 0 ? 'une hausse' : 'une baisse'} ${ex ? 'de' : 'd\'environ'} $${P(Math.abs(tg))}$ (et non $${P(Math.abs(n * t))}$).`
      );
    }
    let t1 = 0; let t2 = 0;
    while (t1 === 0 || t2 === 0 || (100 + t1) * (100 + t2) === 10000) {
      t1 = this.randInt(-8, 12) * 5;
      t2 = this.randInt(-8, 12) * 5;
    }
    const tg = ((100 + t1) * (100 + t2) - 10000) / 100;
    const what = this._2N5_pick(t1, t2, tg).s;
    return this._xa([String(t2), TX], T, 4, 'Second taux d\'évolution',
      'Déterminer un taux connaissant le taux global',
      `${what} ${this._2N5_verb(t1)} une première année. Sur les deux années, l'évolution globale est ${tg > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(tg))}$. Quelle a été l'évolution la deuxième année ?`,
      EV(t2),
      [EV(tg - t1), EV(-t2), EV(t1 - tg), EV(tg + t1)],
      'Le coefficient global est le produit des coefficients : $CM = CM_1 \\times CM_2$.',
      `$CM_2 = \\frac{CM}{CM_1} = \\frac{${this.dec(1 + tg / 100, 6)}}{${this.dec(1 + t1 / 100)}}$.`,
      `$CM = ${this.dec(1 + tg / 100, 6)}$ et $CM_1 = ${this.dec(1 + t1 / 100)}$, donc $CM_2 = \\frac{${this.dec(1 + tg / 100, 6)}}{${this.dec(1 + t1 / 100)}} = ${this.dec(1 + t2 / 100)}$ : ${t2 > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t2))}$.`
    );
  },
_x2N5init() {
    let ctx; let t1; let t2; let V0; let Vf;
    for (let g = 0; g < 500 && Vf === undefined; g++) {
      t1 = 5 * this.randNonZero(-8, 8);
      t2 = 5 * this.randNonZero(-8, 8);
      const ok = this._2N5_CTX.filter((c) => c.down >= Math.max(0, -t1, -t2) && c.up >= Math.max(0, t1, t2));
      if (!ok.length) continue;
      ctx = this.randChoice(ok);
      V0 = this.randChoice(ctx.vd);
      const Nn = V0 * (100 + t1) * (100 + t2);
      if (Nn % (ctx.u === '' ? 10000 : 100) !== 0) continue;
      Vf = Nn / 10000;
    }
    if (Vf === undefined) { ctx = this._2N5_CTX[0]; t1 = 20; t2 = -10; V0 = 200; Vf = 216; }
    const c1 = (100 + t1) / 100; const c2 = (100 + t2) / 100; const cm = ((100 + t1) * (100 + t2)) / 10000;
    const D = (x) => this.dec(x, 4);
    return this.makeExact('2N5', 3, 'Valeur initiale après deux évolutions',
      'Retrouver une valeur de départ à partir du coefficient multiplicateur global',
      `${ctx.s} ${this._2N5_verb(t1)} une première année, puis ${this._2N5_verb(t2)} l'année suivante. ${ctx.f ? 'Elle' : 'Il'} vaut alors $${this._2N5_int(Vf)}$${ctx.u}. Quelle était sa valeur au départ${ctx.q} ?`,
      String(V0),
      'Le coefficient multiplicateur global est le produit des deux coefficients ; on retrouve la valeur de départ en divisant la valeur finale par ce coefficient global.',
      `$CM_1 = ${D(c1)}$ et $CM_2 = ${D(c2)}$.`,
      `$CM = CM_1 \\times CM_2 = ${D(c1)} \\times ${D(c2)} = ${D(cm)}$. Si $V_0$ est la valeur de départ, $V_0 \\times ${D(cm)} = ${this._2N5_int(Vf)}$, donc $V_0 = ${this._2N5_int(Vf)} \\div ${D(cm)} = ${this._2N5_int(V0)}$.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N5': { 3: ['_x2N5init'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const DEDICATED = {};
const THEMES = {
'sante-03': {
      _2N5_CTX: [
        { s: 'Le nombre annuel de passages aux urgences d\'un hôpital', u: '', q: '', vd: [12000, 20000, 25000, 40000, 50000, 60000], down: 30, up: 40 },
        { s: 'Le nombre annuel de cas de grippe déclarés dans une région', u: '', q: '', vd: [2000, 4000, 5000, 8000, 12000, 20000], down: 95, up: 200 },
        { s: 'Le nombre annuel de cas de rougeole déclarés dans un pays', u: '', q: '', vd: [400, 500, 800, 1200, 2000, 2500], down: 95, up: 200 },
        { s: 'Le nombre annuel de cas de coqueluche déclarés dans un pays', u: '', q: '', vd: [200, 400, 500, 800, 1200], down: 95, up: 200 },
        { s: 'Le nombre de vaccinations réalisées dans une pharmacie', u: '', q: '', vd: [400, 500, 800, 1200, 2000], down: 60, up: 200 },
        { s: 'Le nombre de donneurs de sang d\'un département', u: '', q: '', vd: [4000, 5000, 8000, 12000, 20000], down: 30, up: 40 },
        { s: 'Le nombre annuel de naissances d\'une maternité', u: '', q: '', vd: [800, 1200, 2000, 2500, 4000], down: 30, up: 30 },
        { s: 'La consommation annuelle d\'antibiotiques d\'un hôpital', f: true, u: ' kg', q: ' (en kg)', vd: [200, 400, 500, 800, 1200], down: 40, up: 40 },
        { s: 'Le budget annuel de matériel médical d\'une clinique', u: ' €', q: ' (en euros)', vd: [5000, 8000, 12000, 20000, 25000, 40000, 50000], down: 40, up: 60 },
        { s: 'Le tarif d\'une consultation chez un spécialiste', u: ' €', q: ' (en euros)', vd: [40, 50, 60, 80, 120], down: 15, up: 25 },
        { s: 'Le prix d\'un tensiomètre électronique', u: ' €', q: ' (en euros)', vd: [40, 50, 60, 80, 120], down: 30, up: 30 }
      ],
      _2N5_PROP: [
        ['patients accueillis aux urgences d\'un hôpital', 'ont plus de 75 ans'], ['donneurs de sang d\'une collecte', 'sont du groupe O'],
        ['patients d\'un cabinet médical', 'sont vaccinés contre la grippe'], ['nouveau-nés d\'une maternité', 'sont nés par césarienne'],
        ['soignants d\'un hôpital', 'travaillent de nuit']],
      _2N5_PP: [
        ['des patients d\'un service de diabétologie ont un diabète de type 2', 'd\'entre eux sont traités par insuline', 'patients du service ont un diabète de type 2 traité par insuline'],
        ['des adultes d\'une ville fument', 'des fumeurs ont essayé d\'arrêter dans l\'année', 'adultes de la ville sont des fumeurs ayant essayé d\'arrêter dans l\'année'],
        ['des soignants d\'un hôpital sont infirmiers', 'des infirmiers travaillent de nuit', 'soignants sont des infirmiers travaillant de nuit'],
        ['des habitants d\'une commune ont plus de 65 ans', 'd\'entre eux sont vaccinés contre la grippe', 'habitants sont des personnes de plus de 65 ans vaccinées contre la grippe']]
    }
};
const LYC_EXCLUDE = {};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'sante-03': ['2N5']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-03"] = "f5caba";

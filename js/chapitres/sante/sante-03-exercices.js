// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const effectifTotal = () => {
    let p, N; do { p = pick([4, 5, 8, 12, 15, 20, 24, 35, 45, 60]); N = 20 * rnd(5, 60); } while ((N * p) % 100);
    const [quoi, tot] = pick([['patients d\'un service sont diabétiques', 'patients ce service compte-t-il'], ['soignants d\'un hôpital travaillent de nuit', 'soignants cet hôpital compte-t-il'], ['habitants d\'une commune ont reçu un rappel de vaccin', 'habitants cette commune compte-t-elle'], ['participants d\'une étude ont abandonné', 'participants l\'étude comptait-elle']]);
    return ex('Retrouver l\'effectif total', 'Remonter d\'une partie au tout', `$${nb(N * p / 100)}$ ${quoi}. Ils représentent $${p}$ % du total.\n\n**Combien de ${tot} en tout ?**`, N,
      `$${nb(N * p / 100)}$ est la partie, pas le total.`, 'Partie $=$ proportion $\\times$ total, donc total $=$ partie $\\div$ proportion.',
      `$${nb(N * p / 100)} = ${nb(p / 100)} \\times N$, donc $N = \\dfrac{${nb(N * p / 100)}}{${nb(p / 100)}} = ${nb(N)}$.\n\n**Contrôle.** $${nb(p / 100)} \\times ${nb(N)} = ${nb(N * p / 100)}$.`, { placeholder: 'Un entier' });
  };
const pointsPct = () => {
    let a, t, b; do { a = pick([2, 4, 5, 8, 10, 12, 16, 20, 25, 40]); t = pick([25, 50, 10, 20, 75, 100, -25, -50, -20, -10]); b = G.roundNum(a * (1 + t / 100), 6); } while (arr(b, 1) !== b);
    const M = Math.max(a, b), q = pick([['La proportion de consultations faites à distance', true], ['La prévalence d\'une maladie', M <= 20 && Math.abs(t) <= 50], ['La proportion de fumeurs d\'une région', a >= 16 && M <= 40 && Math.abs(t) <= 20], ['Le taux d\'infections après une opération', M <= 12], ['La couverture d\'un nouveau vaccin', t > 0]].filter((x) => x[1]))[0];
    return ex('Points de pourcentage et évolution relative', 'Distinguer une différence en points et un taux d\'évolution', `${q} passe de $${nb(a)}$ % à $${nb(b)}$ % en un an.\n\n**Quel est son taux d'évolution relatif, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*`, t,
      `La différence, $${nb(Math.abs(b - a))}$, est un nombre de **points**. Ce n'est pas le taux demandé.`, 'Le taux d\'évolution est $\\dfrac{V_1 - V_0}{V_0}$.',
      `$\\dfrac{${nb(b)} - ${nb(a)}}{${nb(a)}} = \\dfrac{${nb(b - a)}}{${nb(a)}} = ${nb(t / 100)}$, soit une ${t > 0 ? 'hausse' : 'baisse'} de $${Math.abs(t)}$ %.\n\nEn points : ${t > 0 ? 'une hausse' : 'une baisse'} de $${nb(Math.abs(b - a))}$ point${s(Math.abs(b - a))}. Les deux phrases sont justes, mais elles ne disent pas la même chose.`);
  };
const valeurIndice = () => {
    const V = 100 * rnd(5, 90), I = pick([84, 88, 92, 95, 104, 108, 112, 115, 120, 135]);
    const [q, u] = pick([['Le nombre annuel d\'admissions', 'd\'admissions'], ['Le nombre de consultations d\'un centre', 'de consultations'], ['Le nombre de doses distribuées', 'de doses']]);
    return ex('Retrouver une valeur avec un indice', 'Utiliser un indice de base 100', `${q} était de $${nb(V)}$ en 2020, année choisie comme base $100$. En 2025, l'indice vaut $${I}$.\n\n**Combien compte-t-on ${u} en 2025 ?**`, V * I / 100,
      'L\'indice $100$ correspond à la valeur de 2020.', `L'indice $${I}$ signifie : multiplié par $${nb(I / 100)}$ depuis 2020.`,
      `$V = ${nb(V)} \\times \\dfrac{${I}}{100} = ${nb(V * I / 100)}$.\n\nL'indice $${I}$ traduit une ${I > 100 ? 'hausse' : 'baisse'} de $${Math.abs(I - 100)}$ % depuis 2020.`, { placeholder: 'Un entier' });
  };
const barres = () => {
    let v, i, j, t; do { v = [0, 1, 2, 3].map(() => 100 * rnd(2, 10)); i = rnd(0, 2); j = rnd(i + 1, 3); t = (v[j] - v[i]) / v[i] * 100; } while (!t || t % 5 || new Set(v).size < 3);
    const Y = (y) => 215 - y / 1000 * 190; let b = '';
    for (let y = 0; y <= 1000; y += 100) b += L(52, Y(y), 400, Y(y), { c: SOFT, w: 0.5 }) + T(46, Y(y) + 4.5, y === 1000 ? '1 000' : y, { a: 'end', s: 12, c: SOFT });
    v.forEach((y, k) => { b += `<rect x="${78 + 84 * k}" y="${R1(Y(y))}" width="44" height="${R1(Y(0) - Y(y))}" fill="${BLEU}" fill-opacity="0.75"/>` + T(100 + 84 * k, 233, 2021 + k); });
    b += L(52, Y(0), 400, Y(0));
    return ex('Taux d\'évolution lu sur un diagramme', 'Lire un diagramme et calculer un taux d\'évolution', `Le diagramme donne le nombre de consultations d'un centre de santé.${svg(410, 242, `Diagramme en barres du nombre de consultations. ${v.map((y, k) => `${2021 + k} : ${y}`).join(' ; ')}.`, b)}**Quel est le taux d'évolution entre ${2021 + i} et ${2021 + j}, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*`, t,
      `Lis la hauteur des barres de ${2021 + i} et de ${2021 + j} seulement.`, 'Divise la différence par la valeur de **départ**.',
      `En ${2021 + i} : $${nb(v[i])}$ consultations. En ${2021 + j} : $${nb(v[j])}$.\n\n$\\dfrac{${nb(v[j])} - ${nb(v[i])}}{${nb(v[i])}} = \\dfrac{${nb(v[j] - v[i])}}{${nb(v[i])}} = ${nb(t / 100)}$, soit $${nb(t)}$ %.`);
  };
const jugerEvol = () => {
    const N = 100 * pick([10, 20, 40, 50, 80]), a = pick([10, 20, 25, 50]), b = pick([-10, -20, -25, -40, 10, 20]), N2 = arr(N * (1 + a / 100), 4), N3 = arr(N2 * (1 + b / 100), 4), g = arr((N3 / N - 1) * 100, 4);
    if (!Number.isInteger(N2) || !Number.isInteger(N3)) return jugerEvol();
    const mot = (x) => (x > 0 ? `une hausse de $${nb(x)}$ %` : x < 0 ? `une baisse de $${nb(-x)}$ %` : 'un retour à la valeur de départ');
    return juger('Activité d\'un service : juger des évolutions', 'Enchaîner et comparer des évolutions',
      `Un service accueille $${nb(N)}$ patients la première année, $${nb(N2)}$ la deuxième et $${nb(N3)}$ la troisième.`,
      () => [
        Ct((y) => `Entre la première et la deuxième année, il y a ${y}.`, mot(a), [mot(arr(a / (1 + a / 100), 1)), mot(a / 10)], `$\\dfrac{${nb(N2)} - ${nb(N)}}{${nb(N)}} = ${nb(a / 100)}$ : c'est ${mot(a)}.`),
        Ct((y) => `Entre la deuxième et la troisième année, il y a ${y}.`, mot(b), [mot(-b), mot(arr(b * (1 + a / 100), 1))], `$\\dfrac{${nb(N3)} - ${nb(N2)}}{${nb(N2)}} = ${nb(b / 100)}$ : c'est ${mot(b)}. On divise par la valeur de la deuxième année.`),
        Ct((y) => `Entre la première et la troisième année, il y a ${y}.`, mot(g), [mot(a + b), mot(a - b)], `$\\dfrac{${nb(N3)}}{${nb(N)}} = ${nb(N3 / N)}$ : c'est ${mot(g)}. Les taux ne s'additionnent pas.`),
        C((y) => `En base $100$ la première année, l'indice de la troisième année vaut $${y}$.`, 100 + g, [100 + a + b, 100 + b], `$100 \\times \\dfrac{${nb(N3)}}{${nb(N)}} = ${nb(100 + g)}$.`),
        C((y) => `Le nombre de patients a été multiplié par $${y}$ entre la première et la deuxième année.`, 1 + a / 100, [a / 100, 10 + a / 10], `$\\dfrac{${nb(N2)}}{${nb(N)}} = ${nb(1 + a / 100)}$.`),
        P('Le taux d\'évolution global est la somme des deux taux annuels.', false, `$${nb(1 + a / 100)} \\times ${nb(1 + b / 100)} = ${nb(N3 / N)}$ : ce sont les coefficients multiplicateurs qui se multiplient.`)
      ], 'Pour chaque proposition, repère l\'année de départ : c\'est elle qui va au dénominateur.', 'Taux $= \\dfrac{V_1 - V_0}{V_0}$ ; coefficient multiplicateur $= \\dfrac{V_1}{V_0}$.');
  };
const melangePop = () => {
    let n1, n2, p1, p2, t; do { n1 = 100 * rnd(1, 9); n2 = 100 * rnd(1, 9); p1 = 5 * rnd(1, 10); p2 = 5 * rnd(1, 10); t = (n1 * p1 + n2 * p2) / (n1 + n2); } while (n1 === n2 || Math.abs(p1 - p2) < 10 || Math.abs(arr(t, 1) - t) > 1e-9);
    t = arr(t, 1);
    return ex('Réunir deux populations', 'Calculer une proportion sur deux groupes réunis', `Dans un hôpital, $${n1}$ patients sont suivis en médecine et $${n2}$ en chirurgie. On compte $${p1}$ % de diabétiques en médecine et $${p2}$ % en chirurgie.\n\n**Quel est le pourcentage de diabétiques parmi l'ensemble de ces patients ?**`, t,
      'Les deux services n\'ont pas le même effectif : on ne fait pas la moyenne des deux pourcentages.', 'Calcule le nombre de diabétiques de chaque service, additionne, puis divise par l\'effectif total.',
      `En médecine : $${nb(p1 / 100)} \\times ${n1} = ${nb(n1 * p1 / 100)}$. En chirurgie : $${nb(p2 / 100)} \\times ${n2} = ${nb(n2 * p2 / 100)}$.\n\n$\\dfrac{${nb(n1 * p1 / 100)} + ${nb(n2 * p2 / 100)}}{${nb(n1 + n2)}} = ${nb(t / 100)}$, soit $${nb(t)}$ %.\n\n**Contrôle.** Le résultat est entre $${Math.min(p1, p2)}$ % et $${Math.max(p1, p2)}$ %, plus près du pourcentage du plus grand service.`);
  };
const chaineEvol = (tier) => {
    const a = pick([10, 20, 25, 30, 40, 50]), b = pick([10, 20, 30, 40, 60]);
    return travail({
      sujet: 'évolutions successives', corriger: tier === 3 && Math.random() < 0.5 && '**Quel est le bon taux d\'évolution global, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*',
      intro: `Le nombre de cas d'une infection augmente de $${a}$ %, puis diminue de $${b}$ %. On cherche le taux d'évolution global.`,
      etapes: [
        { juste: () => 1 + a / 100, faux: () => a / 100, dire: (v) => `la hausse a pour coefficient $${nb(v[0])}$`, pourquoi: `Augmenter de $${a}$ %, c'est garder la valeur et lui ajouter $${a}$ % : le coefficient est $1 + ${nb(a / 100)}$.` },
        { juste: () => 1 - b / 100, faux: () => b / 100, dire: (v) => `la baisse a pour coefficient $${nb(v[1])}$`, pourquoi: `Après une baisse de $${b}$ %, il **reste** $${100 - b}$ % : le coefficient est $1 - ${nb(b / 100)}$.` },
        { juste: (v) => arr(v[0] * v[1], 6), faux: (v) => arr(v[0] + v[1] - 1, 6), dire: (v, f) => (f ? `coefficient global : $${nb(v[0])} + ${nb(v[1])} - 1 = ${nb(v[2])}$` : `coefficient global : $${nb(v[0])} \\times ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: 'Les coefficients se multiplient : la baisse porte sur la valeur déjà augmentée.' },
        { juste: (v) => arr((v[2] - 1) * 100, 6), dire: (v) => `taux global, en pourcentage : $(${nb(v[2])} - 1) \\times 100 = ${nb(v[3])}$` }
      ],
      indice: 'Contrôle d\'abord les deux coefficients multiplicateurs.', indice2: 'Une hausse de taux $t$ donne le coefficient $1 + t$, une baisse donne $1 - t$, et les coefficients se multiplient.',
      controle: `En partant de $100$ cas : $${nb(100 + a)}$ après la hausse, puis $${nb((100 + a) * (1 - b / 100))}$ après la baisse.`
    });
  };
const changerBase = () => {
    let I1, I2; do { I1 = pick([105, 110, 120, 125, 140, 150, 160, 80, 90]); I2 = arr(I1 * pick([1.1, 1.2, 0.9, 1.25, 1.05, 0.8, 1.5]), 6); } while (arr(I2, 1) !== I2);
    const x = arr(I2 / I1 * 100, 4);
    return ex('Changer d\'année de base', 'Convertir un indice dans une nouvelle base', `En base $100$ en 2015, l'indice des dépenses d'un hôpital vaut $${I1}$ en 2020 et $${nb(I2)}$ en 2025. On choisit maintenant **2020** comme nouvelle base $100$.\n\n**Quel est le nouvel indice de 2025 ?**`, x,
      'De 2020 à 2025, par combien les dépenses ont-elles été multipliées ?', 'Le rapport de deux indices est le coefficient multiplicateur entre les deux dates.',
      `Coefficient de 2020 à 2025 : $\\dfrac{${nb(I2)}}{${I1}} = ${nb(x / 100)}$.\n\nNouvel indice : $100 \\times ${nb(x / 100)} = ${nb(x)}$.\n\nSoustraire les indices ($${nb(I2)} - ${I1}$) donnerait des points de l'ancienne base, pas une évolution depuis 2020.`);
  };
const reference = () => {
    let f, p, q, x; do { f = pick([20, 25, 30, 40]); p = pick([10, 12, 15, 16, 18, 20, 24, 30]); q = pick([3, 4, 5, 6, 8, 9, 10, 12]); x = f * p / q; } while (x % 5 || x >= 95 || x <= f + 5);
    return ex('Changer de population de référence', 'Inverser une proportion', `Dans une population, $${f}$ % des adultes fument. Parmi les fumeurs, $${p}$ % ont une bronchite chronique. Dans l'ensemble de la population, $${q}$ % ont une bronchite chronique.\n\n**Parmi les personnes atteintes de bronchite chronique, quel est le pourcentage de fumeurs ?**`, x,
      'Imagine une population de $10\\,000$ adultes et compte les personnes.', 'Il faut le nombre de fumeurs atteints, divisé par le nombre total de personnes atteintes.',
      `Sur $10\\,000$ adultes : $${nb(100 * f)}$ fumeurs, dont $${nb(p / 100)} \\times ${nb(100 * f)} = ${nb(f * p)}$ atteints.\n\nPersonnes atteintes en tout : $${nb(100 * q)}$.\n\n$\\dfrac{${nb(f * p)}}{${nb(100 * q)}} = ${nb(x / 100)}$, soit $${x}$ %.\n\nCe n'est pas $${p}$ % : la population de référence a changé.`);
  };
const tauxMoyen = () => {
    let n, t, V, W; do { n = pick([2, 3, 4, 5]); V = 100 * rnd(5, 40); W = 10 * rnd(30, 600); t = ((W / V) ** (1 / n) - 1) * 100; } while (Math.abs(t) < 1.5 || Math.abs(t) > 25 || Math.abs(Math.abs(t * 10 % 1) - 0.5) < 0.05);
    const q = pick(['Le nombre de patients suivis à domicile', 'Le nombre de séances de rééducation', 'Le nombre de donneurs réguliers']), e = n === 2 ? '1/2' : `1/${n}`;
    return ex('Taux moyen sur plusieurs années', 'Calculer un taux d\'évolution moyen', `${q} passe de $${nb(V)}$ à $${nb(W)}$ en $${n}$ ans.\n\n**Quel est le taux annuel moyen, en pourcentage ?**\n\n*Calculatrice utile. Arrondir au dixième ; écrire un nombre négatif pour une baisse.*`, arr(t, 1),
      `Cherche le taux qui, répété $${n}$ fois, fait passer de $${nb(V)}$ à $${nb(W)}$.`, `Le coefficient annuel moyen est $CM^{${e}}$, où $CM$ est le coefficient global.`,
      `Coefficient global : $\\dfrac{${nb(W)}}{${nb(V)}} ${eg(W / V, 4)}$.\n\nCoefficient annuel moyen : $\\left(\\dfrac{${nb(W)}}{${nb(V)}}\\right)^{${e}} \\approx ${nb(arr((W / V) ** (1 / n), 4))}$.\n\nLe taux annuel moyen est d'environ $${nb(arr(t, 1))}$ %. Diviser le taux global par $${n}$ ne donnerait pas ce résultat.`);
  };
const anneesSeuil = () => {
    let V, t, S, n, f, ok; do { V = 100 * rnd(10, 60); t = pick([-12, -10, -8, -5, 4, 5, 6, 8, 12, 15]); f = 1 + t / 100; n = Math.floor(Math.log(t > 0 ? pick([1.5, 2]) : pick([0.5, 0.6])) / Math.log(f)); S = 100 * Math.round(V * f ** (n - 0.5) / 100); ok = t > 0 ? V * f ** n > S * 1.001 && V * f ** (n - 1) < S * 0.999 : V * f ** n < S * 0.999 && V * f ** (n - 1) > S * 1.001; } while (!ok || n < 3);
    f = G.roundNum(f, 2);
    return ex('Nombre d\'années pour atteindre un seuil', 'Chercher un rang par essais à la calculatrice', `Le nombre annuel de nouveaux cas d'une maladie est de $${nb(V)}$. Il ${t > 0 ? 'augmente' : 'baisse'} de $${Math.abs(t)}$ % par an.\n\n**Au bout de combien d'années passera-t-il pour la première fois ${t > 0 ? 'au-dessus' : 'au-dessous'} de $${nb(S)}$ ?**\n\n*Calculatrice utile. Répondre par un nombre entier d'années.*`, n,
      `Chaque année, le nombre de cas est multiplié par $${nb(f)}$.`, `Calcule $${nb(V)} \\times ${nb(f)}^{n}$ pour plusieurs entiers $n$, jusqu'à franchir le seuil.`,
      `Après $n$ années : $${nb(V)} \\times ${nb(f)}^{n}$.\n\nPour $n = ${n - 1}$ : environ $${nb(arr(V * f ** (n - 1)))}$. Pour $n = ${n}$ : environ $${nb(arr(V * f ** n))}$.\n\nLe seuil de $${nb(S)}$ est franchi au bout de $${n}$ ans.`, { placeholder: 'Un entier' });
  };
const compenser = () => {
    const a = pick([5, 10, 15, 20, 25, 30]), b = pick([5, 10, 12, 20, 25]), cm = arr((1 + a / 100) * (1 + b / 100), 6), t = (1 - 1 / cm) * 100;
    return ex('Compenser deux hausses', 'Déterminer une évolution réciproque', `Le prix d'un dispositif médical augmente de $${a}$ %, puis de $${b}$ %. L'hôpital négocie une baisse unique qui ramène au prix de départ.\n\n**Quel est ce pourcentage de baisse ?**\n\n*Calculatrice utile. Écrire un nombre positif, arrondi au dixième.*`, arr(t, 1),
      'Calcule d\'abord le coefficient des deux hausses réunies.', 'Pour défaire une multiplication par $CM$, on multiplie par $\\dfrac{1}{CM}$.',
      `Coefficient des deux hausses : $${nb(1 + a / 100)} \\times ${nb(1 + b / 100)} = ${nb(cm)}$.\n\nCoefficient réciproque : $\\dfrac{1}{${nb(cm)}} ${eg(1 / cm, 4)}$.\n\n$1 - ${nb(arr(1 / cm, 4))} = ${nb(1 - arr(1 / cm, 4))}$ : la baisse est d'environ $${nb(arr(t, 1))}$ %, et non de $${a + b}$ %.`);
  };
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-03'(tier) {
      return tire(tier, { 1: [effectifTotal, pointsPct, valeurIndice], 2: [barres, jugerEvol, melangePop, pointsPct, chaineEvol], 3: [jugerEvol, chaineEvol, chaineEvol, tauxMoyen, reference, melangePop], 4: [changerBase, reference, anneesSeuil, compenser] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-03"] = "7f033f";

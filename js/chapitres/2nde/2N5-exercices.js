// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N5() {
      const a = pick([10, 20, 30, 40, 50]), b = pick([10, 20, 30, 40].filter((t) => t !== a)), k = r4((1 + a / 100) * (1 - b / 100));
      const s = a - b;
      return {
        type: 'relations', sujet: 'évolutions successives', intro: `Un prix augmente de $${a}\\,\\%$, puis baisse de $${b}\\,\\%$. ${nom()} cherche le coefficient multiplicateur global $k$.`, fausse: 3, v: { k },
        lignes: [{ t: `La hausse correspond au coefficient $1 + ${fr(a, 100)} = ${dec(1 + a / 100)}$.`, c: `1+${a}/100 = ${1 + a / 100}` }, { t: `La baisse correspond au coefficient $1 - ${fr(b, 100)} = ${dec(1 - b / 100)}$.`, c: `1-${b}/100 = ${1 - b / 100}` }, { t: `Au total, l'évolution est de $${a} - ${b} = ${s}\\,\\%$, donc $k = ${dec(1 + s / 100)}$.`, c: `k = ${1 + s / 100}` }],
        pourquoi: 'La baisse s\'applique au prix **déjà augmenté** : les pourcentages ne se soustraient pas, les coefficients se multiplient.',
        correction: `$k = ${dec(1 + a / 100)} \\times ${dec(1 - b / 100)} = ${dec(k)}$.`,
        demande: 'Combien vaut $k$ ?', reponse: txt(k), cible: 'k',
        indice: 'Essaie avec un prix de départ de $100$ €.', indice2: 'Sur quel prix la baisse est-elle calculée ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_2N5(tier) {
      if (tier > 3) return null;
      const h = pick([10, 20, 25, 30, 50]), b = pick([10, 20, 30, 40]), prix = pick([100, 200, 400, 500]), i = prix * (100 + h) / 100, c = (100 + h) * (100 - b) / 10000, f = prix * (100 + h) * (100 - b) / 10000;
      return comparer({
        sujet: `Un prix de $${prix}$ € augmente de $${h}\\,\\%$, puis baisse de $${b}\\,\\%$.`,
        lea: `Elle calcule le prix après la hausse, $${dec(i)}$ €, puis après la baisse, $${dec(f)}$ €.`,
        tom: `Il calcule le coefficient multiplicateur global, $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = \\square$, puis il multiplie $${prix}$ par ce nombre.`,
        answer: G.formatDecimal(c, { text: true }), format: 'Donner un nombre décimal.', indice1: 'Deux évolutions successives reviennent à multiplier par le produit des deux coefficients.', indice2: `Calcule $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)}$.`,
        solution: `$${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = ${dec(c)}$, puis $${prix} \\times ${dec(c)} = ${dec(f)}$.`,
        choix: `Le coefficient global ne dépend pas du prix de départ : il donne l'évolution totale en une seule fois. Les pourcentages, eux, ne s'ajoutent pas : $+${h}\\,\\%$ puis $-${b}\\,\\%$ ne donne pas ${h === b ? 'une évolution nulle' : `$${h > b ? '+' : ''}${h - b}\\,\\%$`}.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N5"] = "73cef3";

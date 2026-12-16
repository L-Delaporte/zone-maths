// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'sante-02'(t, id) {
      const k = t === 1 ? pick([0, 1, 4]) : t === 2 ? pick([0, 1, 2, 4]) : R(1, 3);
      if (k === 4) {
        let dk, m, c, dose, n;
        do {
          dk = pick([5, 10, 15, 20, 25]); m = pick([10, 12, 16, 20, 24, 25, 30, 40, 50, 60]);
          c = pick([50, 100, 125, 200, 250, 500]); dose = dk * m; n = dose / c;
        } while (!Number.isInteger(2 * n) || n < 1 || n > 4);
        return Q(id, t, 'Nombre de comprimés', 'Calculer un nombre de comprimés à partir d\'une posologie en mg/kg',
          `Un patient de $${m}\\ \\mathrm{kg}$ doit recevoir $${dk}\\ \\mathrm{mg/kg}$ de principe actif par prise. Les comprimés, sécables, sont dosés à $${c}\\ \\mathrm{mg}$. Combien de comprimés faut-il lui donner par prise ?`,
          `$${D(n)}$`, distinct(n, [rd(c / dose, 2), dose / 100, n + 1, 2 * n, n / 2]).slice(0, 3).map((v) => `$${D(v)}$`),
          'Calculer d\'abord la dose à administrer, puis la diviser par le dosage d\'un comprimé.',
          `Dose à administrer : $${dk} \\times ${m} = ${dose}\\ \\mathrm{mg}$.`,
          `Dose $= ${dk} \\times ${m} = ${dose}\\ \\mathrm{mg}$, puis $\\dfrac{${dose}}{${c}} = ${D(n)}$ comprimé${n >= 2 ? 's' : ''}.`, inp(n), 'Saisir le nombre seul (par exemple 1,5 pour un comprimé et demi).');
      }
      if (k === 0) {
        const dk = pick([2, 5, 10, 15, 20, 25]), m = pick([12, 18, 20, 24, 30, 40, 60, 70]);
        const dose = dk * m;
        return Q(id, t, 'Posologie', 'Calculer une dose à partir d\'une posologie en mg/kg',
          `La posologie d'un médicament est de $${dk}\\ \\mathrm{mg/kg}$ par prise. Quelle dose, en $\\mathrm{mg}$, faut-il administrer à un patient de $${m}\\ \\mathrm{kg}$ ?`,
          `$${dose}$`, [`$${dk + m}$`, `$${D(m / dk)}$`, `$${dose * 10}$`],
          'La dose est proportionnelle à la masse du patient.',
          `Multiplier la posologie par la masse : $${dk} \\times ${m}$.`,
          `Dose $= ${dk}\\ \\mathrm{mg/kg} \\times ${m}\\ \\mathrm{kg} = ${dose}\\ \\mathrm{mg}$.`, String(dose), 'Saisir le nombre seul, en mg.');
      }
      if (k === 1) {
        const c = pick([2, 4, 5, 10, 20, 25, 50]), V = pick([1.5, 2, 2.5, 3, 4, 6, 7.5, 8]);
        const dose = rd(c * V);
        return Q(id, t, 'Volume à prélever', 'Calculer un volume à prélever à partir d\'une concentration',
          `Une solution injectable contient $${c}\\ \\mathrm{mg}$ de principe actif par $\\mathrm{mL}$. Quel volume, en $\\mathrm{mL}$, faut-il prélever pour administrer $${D(dose)}\\ \\mathrm{mg}$ ?`,
          `$${D(V)}$`, [`$${D(rd(c / dose, 2), 2)}$`, `$${D(V * 10)}$`, `$${D(V / 10)}$`],
          'Volume $= \\dfrac{\\text{dose}}{\\text{concentration}}$.',
          `$V = \\dfrac{${D(dose)}}{${c}}$.`,
          `$V = \\dfrac{${D(dose)}\\ \\mathrm{mg}}{${c}\\ \\mathrm{mg/mL}} = ${D(V)}\\ \\mathrm{mL}$.`, inp(V), 'Saisir le nombre seul, en mL.');
      }
      if (k === 2) {
        const f = pick([2, 4, 5, 10, 20, 25]);
        const C2 = pick([0.5, 1, 2, 4, 5]), C1 = C2 * f;
        const V2 = pick([50, 100, 200, 250, 500]);
        const V1 = rd(V2 / f);
        return Q(id, t, 'Dilution', 'Utiliser la conservation de la quantité de soluté : $C_1V_1 = C_2V_2$',
          `On veut préparer $${V2}\\ \\mathrm{mL}$ d'une solution à $${D(C2)}\\ \\mathrm{g/L}$ à partir d'une solution mère à $${D(C1)}\\ \\mathrm{g/L}$. Quel volume de solution mère, en $\\mathrm{mL}$, faut-il prélever ?`,
          `$${D(V1)}$`, [`$${D(V2 * f)}$`, `$${D(V2 - V1)}$`, `$${D(C1 * C2)}$`],
          'Lors d\'une dilution, la masse de soluté se conserve : $C_1V_1 = C_2V_2$.',
          `$V_1 = \\dfrac{C_2 V_2}{C_1}$ ; le facteur de dilution vaut $\\dfrac{C_1}{C_2} = ${f}$.`,
          `$V_1 = \\dfrac{${D(C2)} \\times ${V2}}{${D(C1)}} = ${D(V1)}\\ \\mathrm{mL}$ (facteur de dilution $${f}$).`, inp(V1), 'Saisir le nombre seul, en mL.');
      }
      const V = pick([250, 500, 1000]), h = pick([2, 4, 5, 8, 10, 12]);
      const gm = V * 20 / (h * 60);
      const ans = Math.round(gm);
      return Q(id, t, 'Débit de perfusion', 'Calculer un débit de perfusion',
        `On doit perfuser $${V}\\ \\mathrm{mL}$ en $${h}$ heures avec une tubulure où $1\\ \\mathrm{mL}$ correspond à $20$ gouttes. Quel débit, en gouttes par minute, faut-il régler ? Arrondir à l'unité.`,
        `$${ans}$`, [`$${Math.round(V / h)}$`, `$${Math.round(V / (h * 60))}$`, `$${Math.round(V * 20 / h)}$`],
        'Calculer d\'abord le nombre total de gouttes, puis la durée en minutes.',
        `Nombre de gouttes : $${V} \\times 20 = ${V * 20}$ ; durée : $${h} \\times 60 = ${h * 60}$ min.`,
        `Débit $= \\dfrac{${V * 20}}{${h * 60}} \\approx ${D(gm, 2)}$, soit environ $${ans}$ gouttes par minute.`, String(ans));
    }
};
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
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
'sante-02': []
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-02"] = "f5caba";

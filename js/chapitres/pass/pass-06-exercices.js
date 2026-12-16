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
const DEDICATED = {};
Object.assign(DEDICATED, {
'pass-06'(t, id) {
      const D = (v, d = 4) => (d === 3 ? rd(v, 3).toFixed(3).replace('.', '{,}') : U.dec(v, d)).replace(/^-?\d+/, (m) => NB(m));
      const midway = (x) => Math.abs(Math.abs(x * 1000) % 1 - 0.5) < 1e-6;
      let n, f, essai06 = 0;
      do {
        n = pick([100, 400, 625, 900, 1600, 2500]);
        f = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]);
        const h0 = 1.96 * Math.sqrt(f * (1 - f) / n);
        if (!midway(h0) && !midway(f - h0) && !midway(f + h0)
          && rd(f - rd(h0, 3), 3) === rd(f - h0, 3) && rd(f + rd(h0, 3), 3) === rd(f + h0, 3)) break;
      } while (++essai06 < 200);
      const half = 1.96 * Math.sqrt(f * (1 - f) / n);
      const fam06 = t <= 2 ? pick(['prop', 'esm', 'icm']) : 'demi';
      if (fam06 === 'esm' || fam06 === 'icm') {
        let nm, es, s;
        do {
          nm = pick([36, 49, 64, 100, 144, 400]); es = pick([0.5, 1, 1.5, 2, 2.5]); s = rd(es * Math.sqrt(nm));
        } while (!Number.isInteger(s));
        const [lab, unit, base] = pick([['la glycémie à jeun', 'mg/dL', 95], ['la pression artérielle systolique', 'mmHg', 128], ['le cholestérol total', 'mg/dL', 190], ['la fréquence cardiaque au repos', 'bpm', 70]]);
        const xb = base + R(-6, 6);
        const rn = Math.sqrt(nm);
        if (fam06 === 'esm') {
          return Q(id, t, 'Erreur standard d\'une moyenne', 'Calculer l\'erreur standard d\'une moyenne',
            `Sur un échantillon de $${nm}$ patients, ${lab} a pour moyenne $${xb}$ ${unit} et pour écart type $s = ${s}$ ${unit}. Calculer l'erreur standard de la moyenne, $ES = \\dfrac{s}{\\sqrt n}$.`,
            `$${D(es)}$`, distinct(es, [rd(s / nm, 4), rd(s * s / nm, 2), rd(s * rn)]).map((v) => `$${D(v)}$`),
            'L\'erreur standard de la moyenne est l\'écart type divisé par la racine carrée de l\'effectif.',
            `$\\sqrt{${nm}} = ${rn}$.`,
            `$ES = \\dfrac{${s}}{\\sqrt{${nm}}} = \\dfrac{${s}}{${rn}} = ${D(es)}$ ${unit}. Elle mesure la dispersion des moyennes d'échantillons, pas celle des individus ($s = ${s}$).`, inp(es), `Saisir le nombre seul, en ${unit}.`);
        }
        const lower = Math.random() < 0.5, sgn = lower ? -1 : 1, hw = rd(1.96 * es, 4);
        const ans = rd(xb + sgn * hw, 4);
        return Q(id, t, 'Intervalle de confiance d\'une moyenne', 'Calculer un intervalle de confiance d\'une moyenne (grand échantillon)',
          `Sur un échantillon de $${nm}$ patients, ${lab} a pour moyenne $\\bar x = ${xb}$ ${unit} et pour écart type $s = ${s}$ ${unit}. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la moyenne, $\\left[\\bar x - 1{,}96\\dfrac{s}{\\sqrt n}\\,;\\,\\bar x + 1{,}96\\dfrac{s}{\\sqrt n}\\right]$.`,
          `$${D(ans)}$`, distinct(ans, [rd(xb - sgn * hw, 4), rd(xb + sgn * 1.96 * s, 4), rd(xb + sgn * es, 4)]).map((v) => `$${D(v)}$`),
          'Calculer d\'abord l\'erreur standard $\\dfrac{s}{\\sqrt n}$, puis la multiplier par $1{,}96$.',
          `$ES = \\dfrac{${s}}{\\sqrt{${nm}}} = ${D(es)}$.`,
          `$ES = \\dfrac{${s}}{${rn}} = ${D(es)}$, demi-largeur $1{,}96 \\times ${D(es)} = ${D(hw)}$, borne : $${xb} ${lower ? '-' : '+'} ${D(hw)} = ${D(ans)}$ ${unit}. L'échantillon est grand ($n \\geq 30$), la formule s'applique.`, inp(ans), `Saisir le nombre seul, en ${unit}.`);
      }
      if (t <= 2) {
        const [f2, n2] = pick([0.5, 0.2, 0.8, 0.1, 0.9, 0.36, 0.64].flatMap((p) =>
          [100, 400, 625, 1600, 2500].map((m) => [p, m])).filter(([p, m]) => Number.isInteger(rd(p * m)) && !(p === 0.5 && m === 1600)));
        const se = rd(Math.sqrt(f2 * (1 - f2) / n2), 6);
        const hw = rd(1.96 * se, 6);
        const lower = Math.random() < 0.5;
        const sgn = lower ? -1 : 1;
        const ans = rd(f2 + sgn * hw, 6);
        const op = lower ? '-' : '+';
        const cond = `Conditions vérifiées : $nf = ${D(n2 * f2)}$ et $n(1 - f) = ${D(n2 * (1 - f2))}$ sont au moins égaux à $5$.`;
        const formule = `\\left[f - 1{,}96\\sqrt{\\dfrac{f(1-f)}{n}}\\,;\\,f + 1{,}96\\sqrt{\\dfrac{f(1-f)}{n}}\\right]`;
        if (t === 1) {
          return Q(id, t, 'Borne d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
            `Dans un échantillon de $${NB(n2)}$ patients, la fréquence observée de guérison est $f = ${D(f2)}$ et l'erreur standard vaut $\\sqrt{\\dfrac{f(1-f)}{n}} = ${D(se, 6)}$. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la proportion, $${formule}$, arrondie au millième.`,
            `$${D(ans, 3)}$`, [`$${D(f2 - sgn * hw, 3)}$`, `$${D(f2 + sgn * se, 3)}$`, `$${D(f2 + sgn * 2.58 * se, 3)}$`],
            'Multiplier l\'erreur standard par $1{,}96$, puis retrancher ou ajouter le résultat à $f$.',
            `$1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$.`,
            `Demi-largeur : $1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$. Borne : $${D(f2)} ${op} ${D(hw, 6)} \\approx ${D(ans, 3)}$. ${cond}`, inp(ans, 3));
        }
        return Q(id, t, 'Borne d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
          `Dans un échantillon de $${NB(n2)}$ patients, la fréquence observée de guérison est $f = ${D(f2)}$. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la proportion, $${formule}$, arrondie au millième.`,
          `$${D(ans, 3)}$`, [`$${D(f2 - sgn * hw, 3)}$`, `$${D(f2 + sgn * se, 3)}$`, `$${D(f2 + sgn * 1.96 * f2 * (1 - f2) / Math.sqrt(n2), 3)}$`],
          'Calculer d\'abord l\'erreur standard $\\sqrt{\\dfrac{f(1-f)}{n}}$, puis la multiplier par $1{,}96$.',
          `$f(1 - f) = ${D(f2 * (1 - f2))}$, donc $\\sqrt{\\dfrac{${D(f2 * (1 - f2))}}{${NB(n2)}}} = ${D(se, 6)}$.`,
          `Erreur standard : $${D(se, 6)}$. Demi-largeur : $1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$. Borne : $${D(f2)} ${op} ${D(hw, 6)} \\approx ${D(ans, 3)}$. ${cond}`, inp(ans, 3));
      }
      return Q(id, t, 'Demi-largeur d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
        `Dans un échantillon de $${NB(n)}$ patients, la fréquence observée d'un effet secondaire est $f = ${D(f)}$. Calculer la demi-largeur $1{,}96\\sqrt{\\dfrac{f(1-f)}{n}}$ de l'intervalle de confiance à $95\\,\\%$, arrondie au millième.`,
        `$${D(half, 3)}$`, [`$${D(1.96 * f * (1 - f) / Math.sqrt(n), 3)}$`, `$${D(1 / Math.sqrt(n), 3)}$`, `$${D(1.645 * Math.sqrt(f * (1 - f) / n), 3)}$`],
        '$f(1 - f)$ se calcule avant de diviser par $n$.',
        `$f(1 - f) = ${D(f * (1 - f))}$ et $\\sqrt{\\dfrac{${D(f * (1 - f))}}{${NB(n)}}} \\approx ${D(Math.sqrt(f * (1 - f) / n), 5)}$.`,
        `Demi-largeur $= 1{,}96 \\times ${D(Math.sqrt(f * (1 - f) / n), 5)} \\approx ${D(half, 3)}$ : l'intervalle est $[${D(f - half, 3)}\\,;\\,${D(f + half, 3)}]$.`, inp(half, 3));
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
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
'pass-06': []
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-06"] = "ea282b";

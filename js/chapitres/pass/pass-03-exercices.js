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
function table2x2() {
    const VP = R(40, 95), FN = R(2, 20), FP = R(5, 60), VN = R(100, 400);
    return { VP, FN, FP, VN };
  }
const tabTex = (a, b, c, d, r1, r2, c1, c2) =>
    `$$\\begin{array}{c|cc} & \\text{${c1}} & \\text{${c2}} \\\\ \\hline \\text{${r1}} & ${a} & ${b} \\\\ \\text{${r2}} & ${c} & ${d} \\end{array}$$`;
Object.assign(DEDICATED, {
'pass-03'(t, id) {
      const fam = t === 1 ? pick(['tab', 'count', 'prev']) : t === 2 ? pick(['tab', 'tab', 'count', 'prev'])
        : t === 3 ? pick(['tab', 'lr', 'bayes']) : pick(['tab', 'lr', 'lr', 'bayes', 'bayes', 'bayes']);
      const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
      const F2 = (x) => rd(x, 2).toFixed(2).replace('.', '{,}');
      const opts3 = (ans, cands) => optsMil(ans, cands, 0.005);
      if (fam === 'count') {
        const N = pick([200, 300, 400, 500, 800, 1000, 1200]), sick = Math.random() < 0.5;
        const q = sick ? pick([0.8, 0.85, 0.88, 0.9, 0.92, 0.95]) : pick([0.9, 0.92, 0.95, 0.96, 0.98, 0.99]);
        const ans = Math.round(N * (1 - q));
        return Q(id, t, sick ? 'Faux négatifs attendus' : 'Faux positifs attendus', 'Exploiter la sensibilité ou la spécificité d\'un test',
          `Un test a une ${sick ? 'sensibilité' : 'spécificité'} de $${D(q)}$. On l'applique à $${NB(N)}$ personnes ${sick ? 'atteintes de la maladie' : 'indemnes de la maladie'}. Combien de ${sick ? 'faux négatifs' : 'faux positifs'} peut-on attendre ?`,
          `$${NB(ans)}$`, distinct(ans, [Math.round(N * q), Math.round(N * (1 - q) / 2), Math.round(N * q * (1 - q)), Math.round(N * (1 - q) * 10), 2 * ans]).slice(0, 3).map((v) => `$${NB(v)}$`),
          sick ? 'La sensibilité est la proportion de tests positifs chez les malades.' : 'La spécificité est la proportion de tests négatifs chez les non-malades.',
          sick ? `Parmi les malades, la proportion de tests négatifs est $1 - Se = ${D(rd(1 - q))}$.` : `Parmi les non-malades, la proportion de tests positifs est $1 - Sp = ${D(rd(1 - q))}$.`,
          `$${NB(N)} \\times ${D(rd(1 - q))} = ${NB(ans)}$ ${sick ? 'faux négatifs' : 'faux positifs'} attendus.`, String(ans));
      }
      if (fam === 'prev') {
        const tb = table2x2(), tot = tb.VP + tb.FN + tb.FP + tb.VN, pv = (tb.VP + tb.FN) / tot;
        return Q(id, t, 'Prévalence dans l\'échantillon', 'Lire un tableau de contingence',
          `On a évalué un test diagnostique sur des patients dont le statut est connu :${tabTex(tb.VP, tb.FP, tb.FN, tb.VN, 'Test +', 'Test -', 'Malades', 'Non malades')}Calculer la proportion de malades dans cet échantillon, arrondie au millième.`,
          `$${F3(pv)}$`, opts3(pv, [(tb.VP + tb.FP) / tot, tb.VP / tot, (tb.VP + tb.FN) / (tb.FP + tb.VN), 1 - pv, (tb.VP + tb.FN) / (tb.VP + tb.FN + tb.FP)]),
          'La prévalence dans l\'échantillon est le nombre de malades divisé par l\'effectif total.',
          `Les malades forment la colonne « Malades » : $${tb.VP} + ${tb.FN} = ${tb.VP + tb.FN}$ sur $${tot}$ patients.`,
          `$\\dfrac{${tb.VP + tb.FN}}{${tot}} \\approx ${F3(pv)}$. Attention : $\\dfrac{VP + FP}{N}$ est la proportion de tests positifs, pas la prévalence.`, inp(pv, 3));
      }
      if (fam === 'lr') {
        const se = pick([0.8, 0.85, 0.9, 0.95]), sp = pick([0.8, 0.9, 0.95, 0.98]);
        const pos = Math.random() < 0.6;
        const lr = pos ? se / (1 - sp) : (1 - se) / sp;
        return Q(id, t, 'Rapport de vraisemblance', 'Calculer un rapport de vraisemblance',
          `Un test diagnostique a une sensibilité de $${D(se)}$ et une spécificité de $${D(sp)}$. Calculer son rapport de vraisemblance ${pos ? 'positif $RV^{+}$' : 'négatif $RV^{-}$'}, arrondi au centième.`,
          `$${F2(lr)}$`, (pos ? [se / sp, (1 - sp) / se, (1 - se) / sp, sp / (1 - se), se * (1 - sp)] : [se / (1 - sp), sp / (1 - se), (1 - sp) / (1 - se), (1 - se) * sp, sp / se])
            .map((v) => `$${F2(v)}$`).filter((str, i, arr) => str !== `$${F2(lr)}$` && arr.indexOf(str) === i).slice(0, 3),
          pos ? '$RV^{+} = \\dfrac{P(T^{+} \\mid M)}{P(T^{+} \\mid \\overline{M})}$ : probabilité d\'un test positif chez un malade, divisée par celle chez un non-malade.'
            : '$RV^{-} = \\dfrac{P(T^{-} \\mid M)}{P(T^{-} \\mid \\overline{M})}$ : probabilité d\'un test négatif chez un malade, divisée par celle chez un non-malade.',
          pos ? `Chez un non-malade, le test est positif avec la probabilité $1 - Sp = ${D(rd(1 - sp))}$.` : `Chez un malade, le test est négatif avec la probabilité $1 - Se = ${D(rd(1 - se))}$.`,
          pos ? `$RV^{+} = \\dfrac{Se}{1 - Sp} = \\dfrac{${D(se)}}{${D(rd(1 - sp))}} ${Math.abs(lr - rd(lr, 2)) < 1e-9 ? '=' : '\\approx'} ${F2(lr)}$ : un test positif est d'autant plus informatif que $RV^{+}$ est grand.`
            : `$RV^{-} = \\dfrac{1 - Se}{Sp} = \\dfrac{${D(rd(1 - se))}}{${D(sp)}} ${Math.abs(lr - rd(lr, 2)) < 1e-9 ? '=' : '\\approx'} ${F2(lr)}$ : un test négatif est d'autant plus rassurant que $RV^{-}$ est proche de $0$.`,
          inp(lr, 2));
      }
      if (fam === 'bayes') {
        const vpp = Math.random() < 0.65;
        let se, sp, p, a, b, c, e, ans;
        do {
          se = pick([0.8, 0.9, 0.95, 0.99]); sp = pick([0.9, 0.95, 0.98, 0.99]); p = pick([0.01, 0.02, 0.05, 0.1, 0.2]);
          a = se * p; b = (1 - sp) * (1 - p); c = sp * (1 - p); e = (1 - se) * p;
          ans = vpp ? a / (a + b) : c / (c + e);
        } while (ans >= 0.9985);
        return Q(id, t, vpp ? 'Valeur prédictive positive et prévalence' : 'Valeur prédictive négative et prévalence', 'Calculer une valeur prédictive à partir de la prévalence',
          `Un test de dépistage a une sensibilité de $${D(se)}$ et une spécificité de $${D(sp)}$. On l'applique dans une population où la prévalence de la maladie est $${D(p)}$. Calculer la valeur prédictive ${vpp ? 'positive' : 'négative'} du test dans cette population, arrondie au millième.`,
          `$${F3(ans)}$`, vpp ? opts3(ans, [se, a, a / (a + (1 - sp)), 1 - ans, se / (se + 1 - sp)]) : opts3(ans, [sp, c, c / (c + (1 - se)), 1 - ans, sp / (sp + 1 - se)]),
          vpp ? 'Écrire $VPP = P_{T^{+}}(M) = \\dfrac{P(M \\cap T^{+})}{P(T^{+})}$ et calculer $P(T^{+})$ par la formule des probabilités totales.'
            : 'Écrire $VPN = P_{T^{-}}(\\overline{M}) = \\dfrac{P(\\overline{M} \\cap T^{-})}{P(T^{-})}$ et calculer $P(T^{-})$ par la formule des probabilités totales.',
          vpp ? `$P(M \\cap T^{+}) = ${D(se)} \\times ${D(p)} = ${D(rd(a))}$ et $P(\\overline{M} \\cap T^{+}) = ${D(rd(1 - sp))} \\times ${D(rd(1 - p))}$.`
            : `$P(\\overline{M} \\cap T^{-}) = ${D(sp)} \\times ${D(rd(1 - p))} = ${D(rd(c))}$ et $P(M \\cap T^{-}) = ${D(rd(1 - se))} \\times ${D(p)}$.`,
          vpp ? `$VPP = \\dfrac{${D(rd(a))}}{${D(rd(a))} + ${D(rd(b))}} \\approx ${F3(ans)}$.${p <= 0.05 && ans < 0.5 ? ' À faible prévalence, la $VPP$ reste modeste, même avec un bon test : une bonne partie des tests positifs sont des faux positifs.' : ''}`
            : `$VPN = \\dfrac{${D(rd(c))}}{${D(rd(c))} + ${D(rd(e))}} \\approx ${F3(ans)}$.${p <= 0.05 && ans >= 0.99 ? ' À faible prévalence, la $VPN$ est très proche de $1$.' : ''}`,
          inp(ans, 3));
      }
      const { VP, FN, FP, VN } = table2x2();
      const which = t === 1 ? pick(['Se', 'Sp']) : t === 2 ? pick(['Se', 'Sp', 'VPP']) : pick(['VPP', 'VPN']);
      const val = { Se: VP / (VP + FN), Sp: VN / (VN + FP), VPP: VP / (VP + FP), VPN: VN / (VN + FN) };
      const nm = { Se: 'la sensibilité', Sp: 'la spécificité', VPP: 'la valeur prédictive positive', VPN: 'la valeur prédictive négative' };
      const fm = { Se: `\\dfrac{VP}{VP + FN} = \\dfrac{${VP}}{${VP + FN}}`, Sp: `\\dfrac{VN}{VN + FP} = \\dfrac{${VN}}{${VN + FP}}`,
        VPP: `\\dfrac{VP}{VP + FP} = \\dfrac{${VP}}{${VP + FP}}`, VPN: `\\dfrac{VN}{VN + FN} = \\dfrac{${VN}}{${VN + FN}}` };
      const others = opts3(val[which], [...Object.keys(val).filter((k) => k !== which).map((k) => val[k]), 1 - val[which], VP / (VP + FN + FP + VN), VN / (VP + FN + FP + VN)]);
      const ttl = { Se: 'Sensibilité d\'un test', Sp: 'Spécificité d\'un test', VPP: 'Valeur prédictive positive sur un tableau', VPN: 'Valeur prédictive négative sur un tableau' };
      return Q(id, t, ttl[which], 'Calculer sensibilité, spécificité et valeurs prédictives',
        `On a évalué un test diagnostique sur des patients dont le statut est connu :${tabTex(VP, FP, FN, VN, 'Test +', 'Test -', 'Malades', 'Non malades')}Calculer ${nm[which]} du test, arrondie au millième.`,
        `$${F3(val[which])}$`, others,
        which === 'Se' || which === 'Sp' ? 'Sensibilité et spécificité se lisent en colonne (selon le statut réel).' : 'Les valeurs prédictives se lisent en ligne (selon le résultat du test).',
        `${nm[which].charAt(0).toUpperCase() + nm[which].slice(1)} vaut $${fm[which].split(' = ')[0]}$.`,
        `$${fm[which]} \\approx ${F3(val[which])}$.`, inp(val[which], 3));
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function optsMil(ans, cands, minGap) {
    const f3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
    const out = [], seen = new Set([f3(ans)]);
    const add = (v) => {
      if (out.length >= 3 || !Number.isFinite(v)) return;
      const r = rd(v, 3), str = f3(v);
      if (r > 0 && r < 1 && Math.abs(r - rd(ans, 3)) >= minGap - 1e-9 && !seen.has(str)) { seen.add(str); out.push(`$${str}$`); }
    };
    cands.forEach(add);
    [0.05, -0.05, 0.1, -0.1, 0.02, -0.02, 0.2, -0.2].forEach((d) => add(ans + d));
    return out;
  }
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
'pass-03': []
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-03"] = "ea282b";

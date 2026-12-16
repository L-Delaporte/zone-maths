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
const tabTex = (a, b, c, d, r1, r2, c1, c2) =>
    `$$\\begin{array}{c|cc} & \\text{${c1}} & \\text{${c2}} \\\\ \\hline \\text{${r1}} & ${a} & ${b} \\\\ \\text{${r2}} & ${c} & ${d} \\end{array}$$`;
Object.assign(DEDICATED, {
'pass-08'(t, id) {
      if (t >= 2 && Math.random() < (t === 2 ? 0.25 : 0.35)) {
        const n = pick([200, 300, 400, 500]), rp = pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]);
        const red = pick([0.02, 0.04, 0.05, 0.08, 0.1].filter((r) => r < rp));
        const eP = Math.round(rp * n), eT = Math.round((rp - red) * n);
        const nnt = Math.ceil(rd(1 / red));
        const intro = `Dans un essai randomisé, $${n}$ patients reçoivent le traitement et $${n}$ un placebo. Un événement grave survient chez $${eT}$ patients traités et chez $${eP}$ patients du groupe placebo.`;
        if (t === 2) {
          return Q(id, t, 'Réduction absolue du risque', 'Calculer une différence de risques',
            `${intro} Calculer la réduction absolue du risque, en points de pourcentage.`,
            `$${D(100 * red)}$`, [`$${D(100 * rd(1 - (rp - red) / rp), 1)}$`, `$${D(100 * rp)}$`, `$${D(eP - eT)}$`],
            'La réduction absolue du risque est la différence entre le risque sous placebo et le risque sous traitement.',
            `Risque sous placebo : $\\dfrac{${eP}}{${n}} = ${D(rp)}$ ; sous traitement : $\\dfrac{${eT}}{${n}}$.`,
            `$RAR = ${D(rp)} - ${D(rd(rp - red))} = ${D(red)}$, soit $${D(100 * red)}$ points de pourcentage.`, inp(100 * red), 'Saisir le nombre seul, en points de pourcentage.');
        }
        return Q(id, t, 'Nombre de sujets à traiter', 'Calculer et interpréter le nombre de sujets à traiter',
          `${intro} Combien faut-il traiter de patients, en moyenne, pour éviter un événement grave (nombre de sujets à traiter $NNT$, arrondi à l'entier supérieur) ?`,
          `$${nnt}$`, [`$${Math.ceil(rd(1 / rp))}$`, `$${D(100 * red)}$`, `$${Math.ceil(rd(rp / red))}$`],
          'Le nombre de sujets à traiter est l\'inverse de la réduction absolue du risque.',
          `Risque sous placebo : $${D(rp)}$ ; sous traitement : $${D(rd(rp - red))}$ ; la réduction absolue vaut $${D(red)}$.`,
          `$NNT = \\dfrac{1}{${D(red)}} ${Number.isInteger(rd(1 / red)) ? '=' : '\\approx'} ${D(1 / red, 2)}$, arrondi à l'entier supérieur : $${nnt}$ patients.`, String(nnt));
      }
      const a = R(15, 60), b = R(100, 300), c = R(5, 30), d = R(150, 400);
      const rr = (a / (a + b)) / (c / (c + d)), or = (a * d) / (b * c);
      if (t === 1 && Math.random() < 0.4) {
        const exp = Math.random() < 0.5, num = exp ? a : c, den = exp ? a + b : c + d, r = 100 * num / den;
        const F1 = (v) => rd(v, 1).toFixed(1).replace('.', '{,}');
        return Q(id, t, 'Risque dans un groupe', 'Calculer un risque (incidence cumulée)',
          `Dans une cohorte, on a suivi $${a + b}$ sujets exposés et $${c + d}$ sujets non exposés. À la fin du suivi, on relève :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Malades', 'Non malades')}Calculer le risque de maladie chez les sujets ${exp ? 'exposés' : 'non exposés'}, en pourcentage arrondi au dixième.`,
          `$${F1(r)}$`, [100 * num / (exp ? b : d), 100 * num / (a + c), 100 * (exp ? c / (c + d) : a / (a + b))].map((v) => `$${F1(v)}$`).filter((str, i, arr) => str !== `$${F1(r)}$` && arr.indexOf(str) === i),
          'Le risque est le nombre de nouveaux malades divisé par l\'effectif du groupe suivi.',
          `Les sujets ${exp ? 'exposés' : 'non exposés'} sont $${den}$, dont $${num}$ malades.`,
          `$\\dfrac{${num}}{${den}} \\approx ${D(num / den, 4)}$, soit environ $${F1(r)}\\,\\%$.`, inp(r, 1), 'Saisir le nombre seul, en pourcentage.');
      }
      const ccIntro = `Dans une étude cas-témoins, on a recruté $${a + c}$ cas et $${b + d}$ témoins, puis recherché leur exposition passée :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Cas', 'Témoins')}`;
      if (t >= 2 && Math.random() < 0.2) {
        return Q(id, t, 'Mesure calculable', 'Choisir la mesure d\'association adaptée au schéma d\'étude',
          `${ccIntro}Quelle mesure peut-on estimer à partir de ce tableau ?`,
          `L'odds ratio : $OR \\approx ${D(or, 2)}$`,
          [`Le risque relatif : $RR \\approx ${D(rr, 2)}$`, `Le risque de maladie chez les exposés : environ $${D(100 * a / (a + b), 1)}\\,\\%$`, `La prévalence de la maladie : environ $${D(100 * (a + c) / (a + b + c + d), 1)}\\,\\%$`],
          'Repérer comment les sujets ont été recrutés : selon leur maladie ou selon leur exposition.',
          'Ici, la proportion de malades est fixée par le recrutement : elle ne reflète pas la population.',
          `Dans une étude cas-témoins, le nombre de cas et de témoins est choisi par l'investigateur : ni le risque, ni la prévalence, ni le $RR$ ne sont estimables. Seul l'odds ratio l'est : $OR = \\dfrac{${a} \\times ${d}}{${b} \\times ${c}} \\approx ${D(or, 2)}$.`, null);
      }
      const askOR = t >= 3 ? Math.random() < 0.6 : Math.random() < (t === 1 ? 0.45 : 0.3);
      const ans = askOR ? or : rr;
      const caseControl = askOR && Math.random() < 0.5;
      const intro = caseControl ? ccIntro
        : `Dans une cohorte, on a suivi $${a + b}$ sujets exposés et $${c + d}$ sujets non exposés. À la fin du suivi, on relève :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Malades', 'Non malades')}`;
      return Q(id, t, askOR ? 'Odds ratio' : 'Risque relatif', 'Calculer un risque relatif ou un odds ratio',
        `${intro}Calculer ${askOR ? 'l\'odds ratio $OR$ associé à l\'exposition' : 'le risque relatif $RR$ de la maladie chez les exposés'}, arrondi au centième.`,
        `$${D(ans, 2)}$`, [`$${D(askOR ? rr : or, 2)}$`, `$${D(1 / ans, 2)}$`, `$${D((a / b) / (c / (c + d)), 2)}$`],
        askOR ? '$OR = \\dfrac{a\\,d}{b\\,c}$ (rapport des cotes).' : '$RR = \\dfrac{\\text{risque chez les exposés}}{\\text{risque chez les non-exposés}}$.',
        askOR ? `$OR = \\dfrac{${a} \\times ${d}}{${b} \\times ${c}}$.` : `Risque chez les exposés : $\\dfrac{${a}}{${a + b}}$ ; chez les non-exposés : $\\dfrac{${c}}{${c + d}}$.`,
        askOR ? `$OR = \\dfrac{${a * d}}{${b * c}} \\approx ${D(or, 2)}$.${caseControl ? ' Dans une étude cas-témoins, seul l\'$OR$ est estimable, le $RR$ ne l\'est pas.' : ''}` : `$RR = \\dfrac{${a}/${a + b}}{${c}/${c + d}} \\approx ${D(rr, 2)}$.`, inp(ans, 2));
    }
});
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
'pass-08': []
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-08"] = "ea282b";

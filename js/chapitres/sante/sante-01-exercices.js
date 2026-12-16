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
const UNITS = [
    ['g', 'mg', 1000], ['mg', '\\mu g', 1000], ['L', 'mL', 1000], ['dL', 'mL', 100], ['kg', 'g', 1000], ['mL', '\\mu L', 1000]
  ];
const DEDICATED = {
'sante-01'(t, id) {
      const k = t <= 2 ? R(0, 2) : R(1, 3);
      if (k === 0) {
        const [big, small, f] = pick(UNITS);
        const v = pick([0.2, 0.25, 0.5, 1.2, 1.5, 2.5, 3.2, 0.05, 0.125, 4.8]);
        const down = Math.random() < 0.5;
        const val = down ? v : rd(v * f);
        const res = down ? rd(v * f) : v;
        const [from, to] = down ? [big, small] : [small, big];
        return Q(id, t, 'Conversion d\'unités', 'Convertir des unités de masse et de volume',
          `Convertir $${D(val)}\\ \\mathrm{${from}}$ en $\\mathrm{${to}}$.`,
          `$${D(res)}$`, [`$${D(down ? res / 100 : res * 100)}$`, `$${D(down ? res / 10 : res * 10)}$`, `$${D(down ? v / f : val * f)}$`],
          `$1\\ \\mathrm{${big}} = ${f}\\ \\mathrm{${small}}$.`,
          down ? `Passer à l'unité plus petite : on multiplie par $${f}$.` : `Passer à l'unité plus grande : on divise par $${f}$.`,
          `$${D(val)}\\ \\mathrm{${from}} = ${D(val)} ${down ? '\\times' : '\\div'} ${f} = ${D(res)}\\ \\mathrm{${to}}$.`,
          inp(res), `Saisir le nombre seul, en $\\mathrm{${to}}$.`);
      }
      if (k === 1) {
        let a, b, c, n;
        do {
          a = R(-9, 9); b = R(-9, 9); c = R(-6, 6); n = a + b - c;
        } while (a === 0 || b === 0 || c === 0 || n === 0 || a * b === a + b);
        const par = (x) => (x < 0 ? `(${x})` : `${x}`);
        return Q(id, t, 'Puissances de 10', 'Calculer avec les puissances de 10',
          `Le nombre $\\dfrac{10^{${a}} \\times 10^{${b}}}{10^{${c}}}$ s'écrit $10^{n}$. Que vaut $n$ ?`,
          `$${n}$`, [`$${a + b + c}$`, `$${a * b - c}$`, `$${-n}$`],
          '$10^{a} \\times 10^{b} = 10^{a+b}$ et $\\dfrac{10^{a}}{10^{c}} = 10^{a-c}$.',
          'Additionner les exposants du numérateur, puis soustraire celui du dénominateur.',
          `$n = ${a} + ${par(b)} - ${par(c)} = ${n}$.`, String(n));
      }
      if (k === 2) {
        const V = pick([100, 200, 250, 500]);
        const Cm = pick([2, 4, 5, 8, 9, 10, 20, 50]);
        const m = rd(Cm * V / 1000);
        return Q(id, t, 'Concentration massique', 'Calculer une concentration massique avec des unités cohérentes',
          `On dissout $${D(m)}\\ \\mathrm{g}$ de soluté dans de l'eau pour obtenir $${V}\\ \\mathrm{mL}$ de solution. Quelle est la concentration massique, en $\\mathrm{g/L}$ ?`,
          `$${D(Cm)}$`, [`$${D(m / V)}$`, `$${D(m * V)}$`, `$${D(Cm / 10)}$`],
          '$C_m = \\dfrac{m}{V}$, avec $V$ en litres.',
          `Convertir d'abord : $${V}\\ \\mathrm{mL} = ${D(V / 1000)}\\ \\mathrm{L}$.`,
          `$C_m = \\dfrac{${D(m)}}{${D(V / 1000)}} = ${D(Cm)}\\ \\mathrm{g/L}$.`, inp(Cm), 'Saisir le nombre seul, en g/L.');
      }
      const a = pick([2, 3, 4, 5, 6]), b = pick([1.5, 2, 2.5, 3, 4]);
      let p, q2;
      do { p = R(-8, -3); q2 = R(2, 9); } while ([-1, 0, 1, 2].includes(p + q2));
      let m = a * b, e = p + q2;
      if (m >= 10) { m = rd(m / 10); e += 1; }
      return Q(id, t, 'Notation scientifique', 'Écrire un résultat en notation scientifique',
        `Un échantillon contient $${a} \\times 10^{${q2}}$ cellules, chacune de masse $${D(b)} \\times 10^{${p}}\\ \\mathrm{g}$. La masse totale s'écrit $m \\times 10^{e}\\ \\mathrm{g}$ en notation scientifique. Que vaut l'exposant $e$ ?`,
        `$${e}$`, [`$${p + q2}$` === `$${e}$` ? `$${e + 1}$` : `$${p + q2}$`, `$${p * q2}$`, `$${e - 2}$`],
        'Multiplier les nombres entre eux et les puissances de 10 entre elles.',
        `$${a} \\times ${D(b)} = ${D(a * b)}$ : en notation scientifique, la mantisse doit être comprise entre $1$ et $10$.`,
        `$${a} \\times ${D(b)} \\times 10^{${q2} + (${p})} = ${D(a * b)} \\times 10^{${p + q2}}${a * b >= 10 ? ` = ${D(m)} \\times 10^{${e}}` : ''}\\ \\mathrm{g}$, donc $e = ${e}$.`, String(e));
    }
};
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
'sante-01': []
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-01"] = "f5caba";

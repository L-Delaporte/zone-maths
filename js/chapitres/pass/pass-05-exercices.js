// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
const ARR = (d) => (d === 0 ? 'à l\'unité' : d === 1 ? 'au dixième' : d === 2 ? 'au centième' : 'au millième');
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
'pass-05'(t, id) {
      const G = pick([
        ['La glycémie à jeun', 'une glycémie à jeun', 'la glycémie à jeun', 'g/L', 'des adultes d\'une population', 0.95, [0.08, 0.1]],
        ['La glycémie à jeun', 'une glycémie à jeun', 'la glycémie à jeun', 'mg/dL', 'des adultes d\'une population', 95, [8, 10]],
        ['La glycémie à jeun', 'une glycémie à jeun', 'la glycémie à jeun', 'mmol/L', 'des adultes d\'une population', 5, [0.25, 0.5]],
        ['La pression artérielle systolique', 'une pression artérielle systolique', 'la pression artérielle systolique', 'mmHg', 'des adultes d\'une population', 125, [10, 12, 15]],
        ['La fréquence cardiaque au repos', 'une fréquence cardiaque au repos', 'la fréquence cardiaque au repos', 'battements par minute', 'des adultes d\'une population', 70, [8, 10]],
        ['La cholestérolémie totale', 'une cholestérolémie totale', 'la cholestérolémie totale', 'g/L', 'des adultes d\'une population', 2, [0.2, 0.25]],
        ['La masse de naissance', 'une masse de naissance', 'la masse de naissance', 'g', 'des nouveau-nés d\'une maternité', 3300, [400, 500]]]);
      const D = (v, d = 4) => U.dec(v, d).replace(/^-?\d+/, (m) => NB(m));
      const mu = G[5], s = pick(G[6]), U_ = G[3] === 'battements par minute' ? '\\text{ battements/min}' : `\\ \\mathrm{${G[3]}}`;
      const z = pick([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3]);
      const x = rd(mu + z * s);
      const fam = t === 1 ? pick(['cr', 'int', 'phi'])
        : t === 2 ? pick(['cr', 'int', 'phi', 'phi'])
          : t === 3 ? pick(['cr', 'int', 'phi', 'phi', 'seuil', 'seuil'])
            : pick(['int', 'phi', 'phi', 'seuil', 'seuil', 'sigma', 'sigma']);
      const F3 = (v) => rd(v, 3).toFixed(3).replace('.', '{,}');
      const ctx = `${G[0]} ${G[4]}, exprimée en ${G[3]}, suit la loi normale d'espérance $${D(mu)}$ et d'écart type $${D(s)}$.`;
      if (fam === 'phi') {
        const PHI = { 0.5: 0.691, 1: 0.841, 1.5: 0.933, 2: 0.977 };
        const zz = pick([0.5, 1, 1.5, 2]), ph = PHI[zz];
        const kind = t <= 2 ? pick(['sup', 'inf']) : pick(['sup', 'inf', 'sym']);
        const hi = rd(mu + zz * s), lo = rd(mu - zz * s);
        const ans = kind === 'sym' ? rd(2 * ph - 1) : rd(1 - ph);
        const ev = kind === 'sup' ? `X \\geqslant ${D(hi)}` : kind === 'inf' ? `X \\leqslant ${D(lo)}` : `${D(lo)} \\leqslant X \\leqslant ${D(hi)}`;
        return Q(id, t, 'Probabilité et loi normale', 'Calculer une probabilité avec la loi normale centrée réduite',
          `${ctx} On note $X$ ${G[2]} d'une personne tirée au hasard et $\\Phi$ la fonction de répartition de la loi normale centrée réduite ; on donne $\\Phi(${D(zz)}) \\approx ${D(ph)}$. Calculer $P(${ev})$, arrondie au millième.`,
          `$${F3(ans)}$`, kind === 'sym' ? [`$${F3(ph)}$`, `$${F3(1 - ph)}$`, `$${F3(2 * (1 - ph))}$`] : [`$${F3(ph)}$`, `$${F3(2 * ph - 1)}$`, `$${F3((1 - ph) / 2)}$`],
          'Centrer et réduire les bornes pour se ramener à $Z = \\dfrac{X - \\mu}{\\sigma}$, de loi $\\mathcal{N}(0\\,;\\,1)$.',
          kind === 'sym' ? `L'événement s'écrit $-${D(zz)} \\leqslant Z \\leqslant ${D(zz)}$ ; utiliser la symétrie : $P(Z \\leqslant -a) = 1 - \\Phi(a)$.`
            : `L'événement s'écrit $Z ${kind === 'sup' ? '\\geqslant' : '\\leqslant'} ${kind === 'sup' ? '' : '-'}${D(zz)}$.`,
          kind === 'sym' ? `$P(-${D(zz)} \\leqslant Z \\leqslant ${D(zz)}) = 2\\Phi(${D(zz)}) - 1 \\approx 2 \\times ${D(ph)} - 1 = ${F3(ans)}$.`
            : kind === 'sup' ? `$P(Z \\geqslant ${D(zz)}) = 1 - \\Phi(${D(zz)}) \\approx 1 - ${D(ph)} = ${F3(ans)}$.`
              : `Par symétrie, $P(Z \\leqslant -${D(zz)}) = 1 - \\Phi(${D(zz)}) \\approx 1 - ${D(ph)} = ${F3(ans)}$.`,
          inp(ans, 3));
      }
      if (fam === 'seuil') {
        const [q, zq, lab] = pick([[0.975, 1.96, '97{,}5'], [0.95, 1.645, '95'], [0.025, -1.96, '2{,}5'], [0.05, -1.645, '5']]);
        const zpos = Math.abs(zq), xe = mu + zq * s;
        const dp = s >= 100 ? 0 : s >= 5 ? 1 : 2, xs = rd(xe, dp);
        const FX = (v) => { const str = rd(v, dp).toFixed(dp); const [ip, fp] = str.split('.'); return NB(ip) + (fp ? `{,}${fp}` : ''); };
        const exact = Math.abs(xe - xs) < 1e-9;
        const zAlt = (zpos === 1.96 ? 1.645 : 1.96) * Math.sign(zq);
        const opts = [];
        [mu - zq * s, mu + zAlt * s, mu + q * s, mu - zAlt * s].forEach((v) => { const str = `$${FX(v)}$`; if (str !== `$${FX(xs)}$` && !opts.includes(str)) opts.push(str); });
        return Q(id, t, 'Seuil d\'une loi normale', 'Déterminer un seuil à partir d\'un quantile de la loi normale',
          `${ctx} On cherche la valeur $a$ telle que $${lab}\\,\\%$ des personnes aient ${G[1]} inférieure ou égale à $a$. On donne $P(Z \\leqslant ${D(zpos)}) \\approx ${D(zpos === 1.96 ? 0.975 : 0.95)}$ pour $Z$ de loi $\\mathcal{N}(0\\,;\\,1)$. Calculer $a$, arrondi ${ARR(dp)}.`,
          `$${FX(xs)}$`, opts.slice(0, 3),
          'Écrire $P(X \\leqslant a) = P\\left(Z \\leqslant \\dfrac{a - \\mu}{\\sigma}\\right)$ et identifier le quantile de $Z$.',
          q < 0.5 ? `Par symétrie, $P(Z \\leqslant -${D(zpos)}) \\approx ${D(q)}$, donc $\\dfrac{a - ${D(mu)}}{${D(s)}} = -${D(zpos)}$.` : `$\\dfrac{a - ${D(mu)}}{${D(s)}} = ${D(zpos)}$.`,
          `$a = \\mu ${zq < 0 ? '-' : '+'} ${D(zpos)}\\sigma = ${D(mu)} ${zq < 0 ? '-' : '+'} ${D(zpos)} \\times ${D(s)} ${exact ? '=' : '\\approx'} ${FX(xs)}$.`,
          inp(xs, dp), `Saisir le nombre seul, arrondi ${ARR(dp)}.`);
      }
      if (fam === 'sigma') {
        const a = rd(mu + 1.96 * s), up = Math.random() < 0.5;
        return Q(id, t, 'Retrouver un écart type', 'Retrouver l\'écart type d\'une loi normale à partir d\'une probabilité',
          `${G[0]} ${G[4]}, exprimée en ${G[3]}, suit une loi normale d'espérance $${D(mu)}$, d'écart type $\\sigma$ inconnu. On sait que ${up ? `$2{,}5\\,\\%$ des personnes ont ${G[1]} supérieure à $${D(a)}${U_}$` : `$95\\,\\%$ des personnes ont ${G[1]} comprise entre $${D(rd(mu - 1.96 * s))}$ et $${D(a)}${U_}$`}. On donne $P(Z \\leqslant 1{,}96) \\approx 0{,}975$ pour $Z$ de loi $\\mathcal{N}(0\\,;\\,1)$. Calculer $\\sigma$.`,
          `$${D(s)}$`, [`$${D(rd((a - mu) * 1.96), 2)}$`, `$${D(rd((a - mu) / 1.645), 2)}$`, `$${D(rd(a - mu))}$`],
          'Traduire l\'information par une égalité $P(X \\leqslant a) = 0{,}975$, puis centrer et réduire.',
          `$P\\left(Z \\leqslant \\dfrac{${D(a)} - ${D(mu)}}{\\sigma}\\right) = 0{,}975$, donc $\\dfrac{${D(rd(a - mu))}}{\\sigma} = 1{,}96$.`,
          `$\\sigma = \\dfrac{${D(rd(a - mu))}}{1{,}96} = ${D(s)}$.`, inp(s));
      }
      if (fam === 'cr') {
        return Q(id, t, 'Centrer et réduire', 'Centrer et réduire une variable de loi normale',
          `${ctx} Calculer la valeur centrée réduite $z = \\dfrac{x - \\mu}{\\sigma}$ associée à $x = ${D(x)}${U_}$.`,
          `$${D(z)}$`, [`$${D(-z)}$`, `$${D(x - mu)}$`, `$${D((x - mu) / (s * s), 3)}$`],
          'On soustrait l\'espérance, puis on divise par l\'écart type.',
          `$z = \\dfrac{${D(x)} - ${D(mu)}}{${D(s)}}$.`,
          `$z = \\dfrac{${D(rd(x - mu))}}{${D(s)}} = ${D(z)}$.`, inp(z));
      }
      const k = pick([1, 2, 3]);
      const p = { 1: '0{,}68', 2: '0{,}95', 3: '0{,}997' }[k];
      return Q(id, t, 'Intervalles de la loi normale', 'Connaître les probabilités des intervalles $[\\mu - k\\sigma\\,;\\,\\mu + k\\sigma]$',
        `Une variable $X$ suit la loi normale $\\mathcal{N}(${D(mu)}\\,;\\,${D(s)}^2)$. Quelle est la valeur approchée de $P(${D(rd(mu - k * s))} \\leqslant X \\leqslant ${D(rd(mu + k * s))})$ ?`,
        `$${p}$`, ['$0{,}68$', '$0{,}95$', '$0{,}997$', '$0{,}5$'].filter((o) => o !== `$${p}$`),
        `Exprimer les bornes sous la forme $\\mu \\pm k\\sigma$.`,
        `$${D(rd(mu + k * s))} = ${D(mu)} + ${k} \\times ${D(s)}$.`,
        `L'intervalle est $[\\mu - ${k}\\sigma\\,;\\,\\mu + ${k}\\sigma]$, de probabilité environ $${p}$.`, null);
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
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
'pass-05': []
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-05"] = "ea282b";

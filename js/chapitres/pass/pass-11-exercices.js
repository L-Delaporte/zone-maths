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
DEDICATED['pass-11'] = function (t, id) {
    const k = t === 1 ? pick([0, 1, 6, 7]) : t === 2 ? R(0, 3) : R(2, 5);
    if (k === 6) {
      let ys, ybm, essai = 0;
      const x0 = pick([1, 2, 5, 10]), dx = pick([1, 2, 5]);
      const xs = [0, 1, 2, 3, 4].map((i) => x0 + i * dx);
      const base = R(65, 85);
      do {
        ys = xs.map((_, i) => base + 30 - 6 * i + R(-4, 4));
        ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; essai++;
      } while (!Number.isInteger(ybm) && essai < 300);
      if (!Number.isInteger(ybm)) { ys[4] -= ys.reduce((s2, y) => s2 + y, 0) % 5; ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; }
      const xbm = x0 + 2 * dx;
      const sy = ys.reduce((s2, y) => s2 + y, 0);
      return Q(id, t, 'Point moyen', 'Calculer les coordonnées du point moyen d\'un nuage',
        `On mesure la fréquence cardiaque $y$ (en battements par minute) d'un patient $x$ minutes après un effort : $$\\begin{array}{c|ccccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$$ Le point moyen du nuage est $G(\\bar x ; \\bar y)$, avec $\\bar x = ${xbm}$. Calculer $\\bar y$.`,
        `$${ybm}$`, distinct(ybm, [ys[2], rd((Math.min(...ys) + Math.max(...ys)) / 2, 1), rd(sy / 4, 2), xbm]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Le point moyen a pour coordonnées la moyenne des abscisses et la moyenne des ordonnées.',
        `Somme des ordonnées : $${ys.join(' + ')} = ${sy}$.`,
        `$\\bar y = \\dfrac{${sy}}{5} = ${ybm}$, donc $G(${xbm} ; ${ybm})$. La droite de régression passe par ce point.`, String(ybm));
    }
    if (k === 7) {
      const [ctx, a, b, xs0, ux, uy] = pick([
        ['la pression artérielle systolique $y$ (en mmHg) en fonction de l\'âge $x$ (en années)', pick([0.4, 0.5, 0.6, 0.8]), pick([95, 100, 105, 110]), [30, 35, 40, 45, 50, 55, 60, 65, 70], 'ans', 'mmHg'],
        ((am) => ['la masse $y$ (en kg) en fonction de la taille $x$ (en cm)', am, rd(70 - 170 * am), [155, 160, 165, 175, 180, 185], 'cm', 'kg'])(pick([0.6, 0.8, 0.9, 1])),
        ['la baisse de glycémie $y$ (en mg/dL) en fonction de la dose $x$ (en mg)', pick([0.15, 0.2, 0.25, 1.2]), pick([2, 3, 4, 5]), [10, 20, 30, 40, 50], 'mg', 'mg/dL']]);
      const x1 = pick(xs0);
      const ans = rd(a * x1 + b, 4);
      return Q(id, t, 'Prédiction', 'Utiliser une droite de régression pour estimer une valeur',
        `Sur un échantillon de patients, la droite de régression de ${ctx} a pour équation $y = ${D(a)}\\,x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Quelle valeur de $y$ cette droite prédit-elle pour $x = ${x1}$ ${ux} ?`,
        `$${D(ans)}$`, distinct(ans, [rd(a * x1, 4), rd(a + b * x1, 4), rd((x1 - b) / a, 2), rd(a * x1 - b, 4)]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Il suffit de remplacer $x$ par la valeur donnée dans l\'équation de la droite.',
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$, avec $${D(a)} \\times ${x1} = ${D(rd(a * x1, 4))}$.`,
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${D(ans)}$ ${uy}. Ce n'est qu'une estimation : les patients se répartissent autour de la droite.`, inp(ans), `Saisir le nombre seul, en ${uy}.`);
    }
    if (k === 0 || k === 1) {
      const [vx, a] = pick([[2, 1.5], [4, 0.5], [5, 2], [2, -1.5], [4, 3], [10, 0.4], [5, -1.2], [8, 0.25], [4, -0.75], [6, 1.5], [3, 2.5], [12, -0.5], [9, 0.8], [16, 1.25]]);
      const cov = rd(a * vx), xb = R(2, 20), yb = R(10, 90);
      const b = rd(yb - a * xb);
      if (k === 0) {
        return Q(id, t, 'Pente de la droite de régression', 'Calculer la pente de la droite des moindres carrés',
          `Pour une série $(x_i ; y_i)$, on a $\\mathrm{cov}(x, y) = ${D(cov)}$ et $s_x^2 = ${vx}$ (variance de $x$). Quelle est la pente $a$ de la droite de régression de $y$ en $x$ ?`,
          `$${D(a)}$`, [`$${D(rd(vx / cov))}$`, `$${D(rd(cov * vx))}$`, `$${D(rd(cov / Math.sqrt(vx), 3))}$`].filter((x) => x !== `$${D(a)}$`),
          'La pente des moindres carrés est un quotient : covariance et variance de la variable explicative.',
          '$a = \\dfrac{\\mathrm{cov}(x, y)}{s_x^2}$.',
          `$a = \\dfrac{${D(cov)}}{${vx}} = ${D(a)}$.`, inp(a));
      }
      return Q(id, t, 'Ordonnée à l\'origine', 'Utiliser le point moyen pour déterminer la droite de régression',
        `La droite de régression de $y$ en $x$ a pour pente $a = ${D(a)}$, et le point moyen du nuage est $G(${xb} ; ${yb})$. Calculer l'ordonnée à l'origine $b$ de cette droite.`,
        `$${D(b)}$`, [`$${D(rd(yb + a * xb))}$`, `$${D(rd(xb - a * yb))}$`, `$${D(rd(yb / a))}$`],
        'La droite des moindres carrés passe toujours par le point moyen.',
        `Écrire $${yb} = ${D(a)} \\times ${xb} + b$.`,
        `$b = \\bar y - a\\bar x = ${yb} - ${a < 0 ? '(' + D(a) + ')' : D(a)} \\times ${xb} = ${D(b)}$.`, inp(b));
    }
    if (k === 2) {
      const [vx, vy, sx, sy, r] = pick([
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 10, 12, 0.6],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 12, 15, 0.75],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 8, 16, 0.5],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2, 8, -0.6],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 3, 10, -0.85],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2.5, 6, -0.5],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 4, 12, 0.45],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 5, 15, 0.8],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 3, 10, 0.7]]);
      const cov = rd(r * sx * sy);
      return Q(id, t, 'Coefficient de corrélation', 'Calculer un coefficient de corrélation linéaire',
        `Sur un échantillon de patients, ${vx} et ${vy} ont pour écarts types $s_x = ${D(sx)}$ et $s_y = ${D(sy)}$, et $\\mathrm{cov}(x, y) = ${D(cov)}$. Calculer le coefficient de corrélation linéaire $r$.`,
        `$${D(r)}$`, [`$${D(-r)}$`, `$${D(rd(cov / (sx * sx), 3))}$`, `$${D(rd(r * r, 4))}$`],
        '$r$ est la covariance divisée par le produit des écarts types.',
        `$r = \\dfrac{\\mathrm{cov}(x, y)}{s_x s_y}$, ici $s_x s_y = ${D(rd(sx * sy))}$.`,
        `$r = \\dfrac{${D(cov)}}{${D(rd(sx * sy))}} = ${D(r)}$ : liaison linéaire ${r > 0 ? 'positive' : 'négative'} ${Math.abs(r) >= 0.8 ? 'forte' : 'modérée'}.`, inp(r));
    }
    if (k === 3) {
      const r = pick([0.9, -0.8, 0.7, 0.6, -0.5, 0.95, -0.3]);
      const r2 = rd(r * r * 100, 2);
      return Q(id, t, 'Coefficient de détermination', 'Interpréter le coefficient de détermination',
        `Le coefficient de corrélation entre la dose d'un traitement et la baisse de la glycémie vaut $r = ${D(r)}$. Quel pourcentage de la variance de la baisse de glycémie est expliqué par la régression linéaire sur la dose ?`,
        `$${D(r2)}\\,\\%$`, [`$${D(Math.abs(r) * 100)}\\,\\%$`, `$${D(100 - r2)}\\,\\%$`, `$${D(rd(Math.sqrt(Math.abs(r)) * 100, 1))}\\,\\%$`],
        'La part de variance expliquée est le coefficient de détermination.',
        'Le coefficient de détermination vaut $r^2$.',
        `$r^2 = (${D(r)})^2 = ${D(rd(r * r, 4))}$, soit **$${D(r2)}\\,\\%$** de la variance expliquée.`, inp(r2), 'Saisir le pourcentage sans le symbole %.');
    }
    if (k === 4) {
      const a = pick([-3, -2, 2, 3, 4]), yb = R(12, 30), s = R(0, 1);
      const e = [1, -2, 2, -2, 1].map((v) => v * s);
      const ys = [1, 2, 3, 4, 5].map((x, i) => yb + a * (x - 3) + e[i]);
      const askB = Math.random() < 0.5;
      const b = yb - 3 * a;
      const sxy = [1, 2, 3, 4, 5].reduce((acc, x, i) => acc + (x - 3) * (ys[i] - yb), 0);
      return Q(id, t, askB ? 'Droite des moindres carrés' : 'Pente à partir des données', 'Déterminer une droite de régression à partir des données',
        `On relève la masse $y$ (en g) d'une culture au jour $x$ : $\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$. Déterminer ${askB ? 'l\'ordonnée à l\'origine $b$' : 'la pente $a$'} de la droite des moindres carrés $y = ax + b$.`,
        askB ? `$${b}$` : `$${a}$`, askB ? [`$${yb}$`, `$${yb + 3 * a}$`, `$${ys[0]}$`] : [`$${D(sxy / 5)}$`, `$${ys[4] - ys[3]}$`, `$${-a}$`],
        'Calculer d\'abord les moyennes $\\bar x$ et $\\bar y$.',
        '$a = \\dfrac{\\sum (x_i - \\bar x)(y_i - \\bar y)}{\\sum (x_i - \\bar x)^2}$, puis $b = \\bar y - a\\bar x$.',
        `$\\bar x = 3$, $\\bar y = ${yb}$, $\\sum (x_i - \\bar x)(y_i - \\bar y) = ${sxy}$, $\\sum (x_i - \\bar x)^2 = 10$, donc $a = ${a}$ et $b = ${yb} - ${a < 0 ? '(' + a + ')' : a} \\times 3 = ${b}$.`, String(askB ? b : a));
    }
    const ctx = pick([
      ['le nombre de cigognes et le nombre de naissances dans plusieurs communes', 'la taille des communes (facteur de confusion)'],
      ['la consommation de glaces et le nombre de noyades selon les mois', 'la température (facteur de confusion)'],
      ['le nombre de médecins et le nombre de décès dans plusieurs villes', 'la population des villes (facteur de confusion)'],
      ['la pointure et le score en lecture chez des enfants de 6 à 11 ans', 'l\'âge des enfants (facteur de confusion)']
    ]);
    const r = pick([0.82, 0.88, 0.91, 0.76]);
    return Q(id, t, 'Corrélation et causalité', 'Ne pas confondre corrélation et causalité',
      `Une étude trouve un coefficient de corrélation $r = ${D(r)}$ entre ${ctx[0]}. Quelle conclusion est correcte ?`,
      `La liaison linéaire est forte, mais elle peut s'expliquer par ${ctx[1]} : on ne peut pas conclure à une causalité.`,
      ['La première variable cause la seconde, puisque $r$ est proche de 1.',
        `$${D(r * 100)}\\,\\%$ des individus vérifient la relation.`,
        'La corrélation est faible, car $r$ est inférieur à 1.'],
      'Une corrélation mesure une liaison statistique, pas un mécanisme.',
      'Cherchez une troisième variable qui pourrait agir sur les deux.',
      `$r = ${D(r)}$ traduit une liaison linéaire forte, mais une étude observationnelle ne prouve pas la causalité : ${ctx[1]} peut expliquer la liaison.`, null);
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
'pass-11': []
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-11"] = "ea282b";

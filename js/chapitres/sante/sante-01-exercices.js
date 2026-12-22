// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
const scie = (x) => { const [m, e] = x.toExponential(6).split('e'); return [+m, +e]; };
const sci = (x) => { const [m, e] = scie(x); return r`${nb(m)} \times 10^{${e}}`; };
const sciTxt = (x) => { const [m, e] = scie(x); return `${txt(m)}*10^${e}`; };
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
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const PREFIXES = [['kg', 'g', 3], ['g', 'mg', 3], ['mg', 'µg', 3], ['µg', 'ng', 3], ['ng', 'pg', 3], ['g', 'µg', 6], ['g', 'ng', 9], ['mg', 'ng', 6], ['L', 'mL', 3], ['L', 'µL', 6], ['mL', 'µL', 3], ['mm', 'µm', 3], ['mm', 'nm', 6], ['m', 'nm', 9], ['cm', 'µm', 4], ['GBq', 'MBq', 3], ['MBq', 'kBq', 3]];
const prefixe = () => {
    const [gr, pt, n] = pick(PREFIXES), sens = Math.random() < 0.5, [a, b] = sens ? [gr, pt] : [pt, gr], e = sens ? n : -n;
    return ex('Préfixe et puissance de 10', 'Associer un préfixe à une puissance de 10',
      `On a $1$ ${a} $= 10^{n}$ ${b}.\n\n**Quelle est la valeur de l'entier $n$ ?**`, e,
      `Entre ${a} et ${b}, quelle est l'unité la plus grande ? Cela donne le signe de $n$.`, 'Écris chaque unité avec sa puissance de 10, puis soustrais les exposants.',
      `$1$ ${gr} $= 10^{${n}}$ ${pt}, car ${gr} est l'unité la plus grande.\n\n${sens ? `Donc $n = ${n}$.` : `Dans l'autre sens, on divise : $1$ ${a} $= 10^{-${n}}$ ${b}, donc $n = -${n}$.`}`, { placeholder: 'Un entier' });
  };
const TAILLES = [
    ['Le diamètre d\'un globule rouge vaut environ', () => pick([7.2, 7.5, 7.8]), 'µm', 'm', -6], ['La longueur d\'une bactérie vaut', () => pick([1.2, 1.5, 1.8, 2, 2.2]), 'µm', 'm', -6],
    ['Le diamètre d\'un virus vaut', () => pick([80, 90, 110, 120, 150, 200]), 'nm', 'm', -9], ['L\'épaisseur d\'un cheveu vaut', () => pick([65, 70, 80, 90]), 'µm', 'm', -6],
    ['La masse d\'ADN d\'une cellule humaine vaut environ', () => pick([6.5, 6.6, 6.8]), 'pg', 'g', -12], ['L\'épaisseur d\'une membrane cellulaire vaut environ', () => pick([7, 7.5, 8]), 'nm', 'm', -9],
    ['La masse d\'une plaquette de comprimés vaut', () => pick([12, 15, 18, 20]), 'g', 'kg', -3], ['Le volume d\'une goutte de sang vaut', () => pick([20, 70, 80]), 'µL', 'L', -6]
  ];
const ordreGrandeur = () => {
    const [quoi, tirer, u, base, p] = pick(TAILLES), v = tirer(), [m, e] = scie(v), n = e + p, haut = m > 5;
    return ex('Ordre de grandeur', 'Donner l\'ordre de grandeur d\'une mesure',
      `${quoi} $${nb(v)}$ ${u}.\n\nSon **ordre de grandeur** s'écrit $10^{n}$ ${base}. **Quelle est la valeur de $n$ ?**\n\n*L'ordre de grandeur est la puissance de 10 la plus proche.*`, n + (haut ? 1 : 0),
      `Écris d'abord la mesure en ${base}, en notation scientifique.`, 'Si la mantisse est proche de $1$, on garde l\'exposant ; si elle est proche de $10$, on l\'augmente de $1$.',
      `$${nb(v)}$ ${u} $= ${e ? `${nb(m)} \\times 10^{${n}}` : `${nb(v)} \\times 10^{${p}}`}$ ${base}.\n\nLa mantisse $${nb(m)}$ est plus proche de $${haut ? 10 : 1}$ : ${haut ? `l'ordre de grandeur est $10 \\times 10^{${n}} = 10^{${n + 1}}$` : `l'ordre de grandeur est $10^{${n}}$`} ${base}, donc $n = ${n + (haut ? 1 : 0)}$.`, { placeholder: 'Un entier' });
  };
const COMPOSEES = [
    ['La concentration d\'une protéine vaut', 'g/L', 'mg/mL', 1, [0.5, 2, 4, 35, 70]], ['Une créatinine vaut', 'mg/dL', 'mg/L', 10, [0.7, 0.8, 0.9, 1.1, 1.2]], ['Une glycémie vaut', 'mg/dL', 'g/L', 0.01, [85, 92, 105, 126, 140]],
    ['La concentration d\'un antibiotique vaut', 'mg/L', 'µg/mL', 1, [4, 8, 12, 20]], ['Le débit d\'une pompe vaut', 'mL/min', 'L/h', 0.06, [5, 10, 20, 25, 50]], ['Une filtration rénale vaut', 'mL/min', 'L/h', 0.06, [90, 100, 110, 120]],
    ['Une hémoglobine vaut', 'g/dL', 'g/L', 10, [11.5, 12.8, 13.5, 14.2, 15]], ['La concentration d\'une hormone vaut', 'ng/mL', 'µg/L', 1, [3, 15, 40]], ['Une kaliémie vaut', 'mmol/L', 'µmol/mL', 1, [3.8, 4.2, 4.5]], ['Le débit d\'une perfusion vaut', 'L/h', 'mL/min', 1000 / 60, [0.12, 0.3, 0.6, 1.2]]
  ];
const composee = () => {
    const [quoi, a, b, f, vs] = pick(COMPOSEES), v = pick(vs), res = arr(v * f, 6), [a1, a2] = a.split('/'), [b1, b2] = b.split('/');
    const haut = { 'g>mg': 1000, 'mg>mg': 1, 'mg>g': 0.001, 'mg>µg': 1000, 'mL>L': 0.001, 'g>g': 1, 'ng>µg': 0.001, 'mmol>µmol': 1000, 'L>mL': 1000 }[`${a1}>${b1}`], bas = { 'L>mL': 1000, 'dL>L': 0.1, 'min>h': 1 / 60, 'mL>L': 0.001, 'h>min': 60 }[`${a2}>${b2}`];
    const hautT = `$1$ ${a1} $= ${nb(haut)}$ ${b1}`, basT = bas === 1 / 60 ? '$1$ h $= 60$ min' : `$1$ ${a2} $= ${nb(bas)}$ ${b2}`, calc = bas === 1 / 60 ? r`${nb(v)} \times ${nb(haut)} \times 60` : r`\dfrac{${nb(v)}${haut === 1 ? '' : r` \times ${nb(haut)}`}}{${nb(bas)}}`;
    return ex('Convertir une unité composée', 'Convertir une concentration ou un débit',
      `${quoi} $${nb(v)}$ ${a}.\n\n**Quelle est cette valeur en ${b} ?**`, res,
      `Convertis séparément : d'abord ${a1} en ${b1}, puis ${a2} en ${b2}.`, `${hautT} et ${basT}. Le dénominateur divise.`,
      `${a1 === b1 ? '' : `${hautT} : on multiplie par $${nb(haut)}$.\n\n`}${basT} : ${bas === 1 / 60 ? 'en une heure, il passe $60$ fois plus qu\'en une minute' : `on divise par $${nb(bas)}$, car l'unité est au dénominateur`}.\n\n$$${calc} = ${nb(res)}$$\n\nLa valeur est $${nb(res)}$ ${b}.`);
  };
const CONCS = [['g/L', 1000], ['mg/L', 1], ['µg/mL', 1], ['mg/dL', 10], ['mg/mL', 1000], ['µg/L', 0.001], ['ng/mL', 0.001]];
const ranger = () => {
    const v = melange([2, 3, 5, 8, 12, 20, 30, 45, 60, 80, 150, 200]).slice(0, 4), u = melange(CONCS).slice(0, 4), L4 = 'ABCD';
    const tri = [0, 1, 2, 3].sort((i, j) => v[i] - v[j]), rep = tri.map((i) => L4[i]);
    return ex('Ranger des concentrations', 'Comparer des concentrations après conversion',
      `Quatre solutions d'un même produit ont les concentrations suivantes.\n\n${v.map((x, i) => `**${L4[i]}.** $${nb(x / u[i][1])}$ ${u[i][0]}`).join('\n\n')}\n\n**Range-les de la moins concentrée à la plus concentrée.**\n\n*Écrire les quatre lettres dans l'ordre, par exemple BDAC.*`, rep.join(''),
      'On ne peut comparer que des nombres dans la même unité.', 'Convertis les quatre valeurs en mg/L.',
      `En mg/L :\n\n${v.map((x, i) => `• **${L4[i]}** : $${nb(x / u[i][1])}$ ${u[i][0]} $= ${nb(x)}$ mg/L`).join('\n\n')}\n\nDonc l'ordre est **${rep.join('')}**.`,
      { placeholder: '4 lettres', acceptedAnswers: [' ', ', ', ',', ' < ', '<', ';', ' ; '].map((x) => rep.join(x)) });
  };
const CONVS = [['mg', 'g', [250, 40, 5]], ['g', 'mg', [0.4, 0.05, 1.2]], ['µg', 'mg', [75, 300, 1500]], ['mg', 'µg', [0.125, 0.02, 2.5]], ['mL', 'L', [35, 250, 1500]], ['µL', 'mL', [50, 200, 750]], ['cm³', 'L', [500, 80]], ['mm³', 'µL', [4, 25]], ['mg/dL', 'g/L', [90, 126]], ['µg/mL', 'mg/L', [6, 25]], ['g/L', 'mg/mL', [9, 50]], ['ng/mL', 'µg/L', [8, 30]], ['nm', 'µm', [120, 400]], ['m³', 'L', [0.5, 2.5]]];
const FACT = { mg: 1e-3, g: 1, 'µg': 1e-6, ng: 1e-9, mL: 1e-3, L: 1, 'µL': 1e-6, 'cm³': 1e-3, 'mm³': 1e-6, dL: 0.1, nm: 1e-9, 'µm': 1e-6, 'm³': 1e3 };
const valU = (u) => { const [a, b] = u.split('/'); return FACT[a] / (b ? FACT[b] : 1); };
const jugerConv = () => juger('Conversions : juger des égalités', 'Contrôler une conversion', 'Voici cinq conversions relevées dans des comptes rendus de laboratoire.',
    () => melange(CONVS).slice(0, 5).map(([a, b, vs]) => {
      const v = pick(vs), f = valU(a) / valU(b), x = G.roundNum(v * f, 8);
      return C((y) => `$${nb(v)}$ ${a} $= ${y}$ ${b}`, x, [x * 10, x / 10, x * 1000, x / 100].filter((y) => y === G.roundNum(y, 7) && y > 0),
        `$1$ ${a} $= ${nb(f)}$ ${b}, donc $${nb(v)}$ ${a} $= ${nb(x)}$ ${b}.`);
    }),
    'Regarde d\'abord le sens : vers une unité plus petite, le nombre doit augmenter.', 'Un seul préfixe d\'écart (milli vers micro, par exemple) fait un facteur $1\\,000$ ; un décilitre est un dixième de litre.');
const chaineConv = (tier) => {
    const m = pick([0.25, 0.5, 0.75, 1.5, 0.05]), V = pick([20, 25, 50, 100, 250]);
    return travail({
      sujet: 'conversion en chaîne', corriger: tier === 3 && Math.random() < 0.5 && '**Quelle est la bonne concentration, en µg/mL ?**',
      intro: `On dissout $${nb(m)}$ g d'un produit pour obtenir $${V}$ mL de solution. On cherche la concentration en µg/mL.`,
      etapes: [
        { juste: () => m * 1000, faux: () => m * 100, dire: (v) => `la masse vaut $${nb(m)}$ g $= ${nb(v[0])}$ mg`, pourquoi: '$1$ g vaut $1\\,000$ mg, et non $100$ mg.' },
        { juste: (v) => v[0] * 1000, faux: (v) => v[0] / 1000, dire: (v) => `en microgrammes, $${nb(v[0])}$ mg $= ${nb(v[1])}$ µg`, pourquoi: 'Le microgramme est plus petit que le milligramme : le nombre doit être multiplié par $1\\,000$, pas divisé.' },
        { juste: (v) => v[1] / V, faux: (v) => v[1] * V, dire: (v, f) => `la concentration vaut $${nb(v[1])} ${f ? r`\times` : r`\div`} ${V} = ${nb(v[2])}$ µg/mL`, pourquoi: 'Une concentration est une masse **divisée** par un volume.' }
      ],
      indice: 'Contrôle chaque ligne seule, à partir du résultat de la ligne précédente.', indice2: 'Vers une unité plus petite, on multiplie. Une concentration est une masse divisée par un volume.',
      controle: `$${nb(m)}$ g dans $${V}$ mL, c'est $${nb(m * 1000 / V)}$ mg dans $1$ mL, soit $${nb(m * 1e6 / V)}$ µg.`
    });
  };
const globules = () => {
    const c = pick([4, 4.2, 4.5, 4.8, 5, 5.4]), V = pick([2, 5, 10, 20, 50]), n = c * 1e6 * V;
    return ex('Compter les globules d\'une goutte', 'Calculer un effectif à partir d\'une concentration en cellules',
      `Une numération donne $${nb(c)} \\times 10^{6}$ globules rouges par mm³ de sang. On prélève $${V}$ µL de ce sang.\n\n**Combien de globules rouges contient le prélèvement ?**\n\n*Répondre en notation scientifique, par exemple 3,2 × 10^5.*`, sciTxt(n),
      'Compare d\'abord le mm³ et le µL.', '$1$ mm³ $= 1$ µL. Multiplie ensuite les nombres décimaux entre eux et réajuste la mantisse.',
      `$1$ mm³ $= 1$ µL, donc il y a $${nb(c)} \\times 10^{6}$ globules rouges par µL.\n\nDans $${V}$ µL : $${V} \\times ${nb(c)} \\times 10^{6} = ${nb(c * V)} \\times 10^{6}${c * V >= 10 ? ` = ${sci(n)}` : ''}$.`, { placeholder: 'a × 10^n' });
  };
const surdosage = () => {
    const p = pick([25, 50, 75, 100, 125, 150, 250]), f = pick([10, 100, 1000]);
    return ex('Repérer un surdosage', 'Comparer deux doses écrites dans des unités différentes',
      `Une prescription indique $${p}$ **microgrammes** de médicament A. La dose préparée est de $${nb(p * f / 1000)}$ **mg**.\n\n**Par combien la dose prescrite a-t-elle été multipliée ?**`, f,
      'Écris les deux doses dans la même unité avant de les comparer.', '$1$ mg $= 1\\,000$ µg. Le facteur est la dose préparée divisée par la dose prescrite.',
      `Dose préparée : $${nb(p * f / 1000)}$ mg $= ${nb(p * f)}$ µg.\n\n$\\dfrac{${nb(p * f)}}{${p}} = ${nb(f)}$ : la dose préparée est $${nb(f)}$ fois trop forte.\n\n**Contrôle.** $${p}$ µg s'écrit $${nb(p / 1000)}$ mg : une virgule mal placée suffit à provoquer cette erreur. C'est pourquoi on écrit « microgrammes » en toutes lettres.`, { placeholder: 'Un entier' });
  };
const numeration = () => {
    const h = pick([4, 4.5, 4.8, 5, 5.2]), l = pick([4, 5, 6, 8]), p = pick([1.5, 2, 2.5, 3]), S = pick([4, 5]);
    const e = (x, k) => [x * 10 ** k, x * 10 ** (k + 3), x * 10 ** (k - 3)];
    const S3 = (dire, vals, just) => Ct(dire, sci(vals[0]), vals.slice(1).map(sci), just);
    return juger('Numération sanguine : juger des calculs', 'Exploiter une numération avec les puissances de 10',
      `Une numération sanguine donne, par mm³ de sang : $${nb(h)} \\times 10^{6}$ globules rouges, $${l} \\times 10^{3}$ globules blancs et $${nb(p)} \\times 10^{5}$ plaquettes. Le volume de sang du patient est estimé à $${S}$ L.`,
      () => [
        S3((y) => `Le sang contient $${y}$ plaquettes par litre.`, e(p, 11), `$1$ L $= 10^{6}$ mm³, donc $${nb(p)} \\times 10^{5} \\times 10^{6} = ${sci(p * 1e11)}$.`),
        S3((y) => `Le patient possède en tout environ $${y}$ globules rouges.`, e(h * S, 12), `$${nb(h)} \\times 10^{6} \\times ${S} \\times 10^{6} = ${sci(h * S * 1e12)}$.`),
        S3((y) => `Un tube de $10$ mL de ce sang contient $${y}$ globules blancs.`, e(l * 10, 6), `$10$ mL $= 10^{4}$ mm³, donc $${l} \\times 10^{3} \\times 10^{4} = ${sci(l * 1e7)}$.`),
        C((y) => `Il y a environ $${y}$ globules rouges pour un globule blanc.`, arr(h * 1000 / l), [arr(h * 100 / l), arr(h * 1e4 / l)], `$\\dfrac{${nb(h)} \\times 10^{6}}{${l} \\times 10^{3}} ${eg(h * 1000 / l, 0)}$.`),
        C((y) => `Il y a environ $${y}$ globules rouges pour une plaquette.`, arr(h * 10 / p), [arr(h * 100 / p), arr(h / p, 1)], `$\\dfrac{${nb(h)} \\times 10^{6}}{${nb(p)} \\times 10^{5}} ${eg(h * 10 / p, 0)}$.`),
        P('Dans $1$ mm³ de ce sang, il y a plus de plaquettes que de globules rouges.', false, `$${nb(p)} \\times 10^{5}$ est plus petit que $${nb(h)} \\times 10^{6}$ : l'exposant décide.`)
      ], 'Traite chaque proposition séparément, en commençant par convertir les volumes en mm³.', '$1$ mm³ $= 1$ µL, donc $1$ mL $= 10^{3}$ mm³ et $1$ L $= 10^{6}$ mm³.');
  };
const molecules = () => {
    const c = pick([2, 5, 10, 20, 50]), V = pick([1, 2, 5, 10, 50, 100]), n = 6e8 * c * V;
    return ex('Compter des molécules', 'Passer d\'une concentration molaire à un nombre de molécules',
      `La concentration d'une hormone est de $${c}$ nmol/L. On analyse $${V}$ µL de cette solution. On prend $6 \\times 10^{23}$ molécules par mole.\n\n**Combien de molécules d'hormone le prélèvement contient-il ?**\n\n*Répondre en notation scientifique, par exemple 3,2 × 10^5.*`, sciTxt(n),
      'Cherche d\'abord la quantité de matière, en moles, contenue dans le prélèvement.', 'Convertis avec $1$ nmol $= 10^{-9}$ mol et $1$ µL $= 10^{-6}$ L, puis multiplie par $6 \\times 10^{23}$.',
      `Quantité de matière : $${c} \\times 10^{-9} \\times ${V} \\times 10^{-6} = ${c * V} \\times 10^{-15}$ mol.\n\nNombre de molécules : $${c * V} \\times 10^{-15} \\times 6 \\times 10^{23} = ${nb(6 * c * V)} \\times 10^{8}${6 * c * V >= 10 ? ` = ${sci(n)}` : ''}$.`, { placeholder: 'a × 10^n' });
  };
const adn = () => {
    const a = pick([1, 2, 3, 5]), n = rnd(5, 7), m = G.roundNum(6.6 * a * 10 ** (n - 6), 6), cel = a === 1 ? `10^{${n}}` : `${a} \\times 10^{${n}}`;
    return ex('Masse d\'ADN extraite', 'Enchaîner un calcul en puissances de 10 et une conversion',
      `Une cellule humaine contient environ $6{,}6$ pg d'ADN. On extrait tout l'ADN de $${cel}$ cellules.\n\n**Quelle masse d'ADN obtient-on, en µg ?**`, m,
      'Calcule d\'abord la masse totale en picogrammes.', '$1$ µg $= 10^{6}$ pg.',
      `Masse totale : $${cel} \\times 6{,}6$ pg $= ${sci(6.6 * a * 10 ** n)}$ pg.\n\nComme $1$ µg $= 10^{6}$ pg, on divise par $10^{6}$ : on obtient $${nb(m)}$ µg.\n\n**Contrôle.** Il faut environ $150\\,000$ cellules pour $1$ µg d'ADN : le résultat est cohérent.`);
  };
const volCellule = (tier) => {
    const a = pick([10, 12, 15, 20, 30, 40]), v = a ** 3 / 1000;
    if (tier === 3) return ex('Volume d\'une cellule', 'Calculer un volume microscopique',
      `On assimile une cellule à un cube de $${a}$ µm d'arête. On rappelle que $1$ pL $= 10^{-12}$ L.\n\n**Quel est le volume de cette cellule, en pL ?**`, v,
      'Calcule le volume en µm³, puis cherche combien de µm³ il y a dans $1$ pL.', '$1$ L $= 1$ dm³ et $1$ dm $= 10^{5}$ µm, donc $1$ L $= 10^{15}$ µm³ et $1$ pL $= 10^{3}$ µm³.',
      `Volume : $${a}^{3} = ${nb(a ** 3)}$ µm³.\n\n$1$ L $= (10^{5})^{3} = 10^{15}$ µm³, donc $1$ pL $= 10^{-12} \\times 10^{15} = 10^{3}$ µm³.\n\nLe volume vaut $\\dfrac{${nb(a ** 3)}}{1\\,000} = ${nb(v)}$ pL.`);
    const b = pick([10, 20, 25, 50]), n = 1e9 / b ** 3;
    return ex('Nombre de cellules dans un tissu', 'Convertir des volumes en tenant compte du cube',
      `On assimile les cellules d'un tissu à des cubes de $${b}$ µm d'arête, empilés sans espace.\n\n**Combien de cellules y a-t-il dans $1$ mm³ de ce tissu ?**`, n,
      'Combien de cellules peut-on aligner sur une arête de $1$ mm ?', '$1$ mm $= 1\\,000$ µm. Le nombre trouvé sur une arête doit être élevé au cube.',
      `Sur une arête de $1$ mm : $\\dfrac{1\\,000}{${b}} = ${1000 / b}$ cellules.\n\nDans le cube : $${1000 / b}^{3} = ${nb(n)}$ cellules.\n\nDiviser $1\\,000$ par $${b}$ une seule fois serait une erreur : un volume a trois dimensions.`, { placeholder: 'Un entier' });
  };
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-01'(tier) {
      return tire(tier, { 1: [prefixe, ordreGrandeur, composee], 2: [composee, ranger, jugerConv, chaineConv], 3: [jugerConv, chaineConv, globules, surdosage, volCellule], 4: [numeration, molecules, adn, volCellule] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-01"] = "7f033f";

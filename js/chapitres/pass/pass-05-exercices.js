// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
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
const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const frac = (a, b) => { const d = pgcd(a, b); return { t: `${a / d}/${b / d}`, l: `\\dfrac{${a / d}}{${b / d}}` }; };
const FI = '\n\n*Donner une fraction irréductible.*';
const PH = (z) => { let u = z, s = z; for (let i = 1; i < 120; i++) { u *= z * z / (2 * i + 1); s += u; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
const PH3 = (z) => arr(PH(z), 3);
const tabPhi = (l) => { const z = [...new Set(l)].sort((a, b) => a - b); return `| $z$ | ${z.map((x) => `$${nb(x)}$`).join(' | ')} |\n|${' --- |'.repeat(z.length + 1)}\n| $\\Phi(z)$ | ${z.map((x) => `$${nb(PH3(x))}$`).join(' | ')} |`; };
const NORM = [['pression systolique', 'mmHg', [118, 120, 124, 126, 130], [8, 10, 12, 15]], ['glycémie à jeun', 'mg/dL', [85, 88, 90, 92, 95], [5, 6, 8, 10]], ['taille de jeunes femmes', 'cm', [163, 164, 165], [5, 6]], ['masse à la naissance', 'g', [3200, 3300, 3400], [400, 450, 500]], ['concentration en hémoglobine', 'g/L', [134, 138, 142, 150], [8, 10, 12]], ['fréquence cardiaque au repos', 'battements par minute', [68, 70, 72], [6, 8, 10]]];
const cloche = (mu, sg, za, zb, infl) => {
    const w = 440, h = 215, X = (z) => 220 + z * 58, Y = (z) => 175 - 140 * Math.exp(-z * z / 2), ligne = (a, b) => { const p = []; for (let i = 0; i <= 60; i++) { const z = a + (b - a) * i / 60; p.push(`${R1(X(z))},${R1(Y(z))}`); } return p; };
    let b = ''; if (za !== undefined) b += `<polygon points="${R1(X(za))},175 ${ligne(za, zb).join(' ')} ${R1(X(zb))},175" fill="${BLEU}" fill-opacity="0.25"/>`;
    b += `<polyline points="${ligne(-3.5, 3.5).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.5"/>` + L(12, 175, 428, 175);
    for (let z = -3; z <= 3; z++) b += L(X(z), 171, X(z), 179) + T(X(z), 196, dec(mu + z * sg));
    if (infl) b += L(X(0), 175, X(0), Y(0), { c: SOFT, d: '4 4' }) + [-1, 1].map((z) => dot(X(z), Y(z), ROUGE) + L(X(z), 175, X(z), Y(z), { c: SOFT, d: '4 4' })).join('');
    const v = (z) => dec(mu + z * sg), zone = za === undefined ? '' : ` La zone coloriée est comprise entre ${za <= -3.5 ? 'le bord gauche' : v(za)} et ${zb >= 3.5 ? 'le bord droit' : v(zb)}.`;
    return svg(w, h, `Courbe en cloche symétrique autour de ${v(0)}, axe gradué : ${[-3, -2, -1, 0, 1, 2, 3].map(v).join(', ')}.${infl ? ` Points d'inflexion aux abscisses ${v(-1)} et ${v(1)}.` : ''}${zone}`, b);
  };
const lireCloche = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S);
    if (Math.random() < 0.5) return ex('Lire les paramètres d\'une loi normale', 'Interpréter une notation', `Chez les sujets sains, la ${v} (en ${u}) suit la loi $\\mathcal{N}(${nb(m)} ; ${nb(s * s)})$, dont le second paramètre est la variance.\n\n**Donne le couple (moyenne ; écart type).**`, `(${m} ; ${s})`, 'Le premier nombre est la moyenne. Le second n\'est pas l\'écart type.', 'Écart type $= \\sqrt{\\text{variance}}$.', `Moyenne : $${nb(m)}$ ${u}.\n\nÉcart type : $\\sqrt{${nb(s * s)}} = ${s}$ ${u}.\n\nUtiliser la variance à la place de l'écart type en centrant et réduisant est une erreur fréquente : vérifie toujours la notation.`, { placeholder: '(moyenne ; écart type)' });
    return ex('Lire la moyenne et l\'écart type sur la cloche', 'Lire une courbe de densité', `La courbe représente la densité de la ${v} (en ${u}), qui suit une loi normale. Les deux points marqués sont ses points d'inflexion.${cloche(m, s, undefined, undefined, true)}**Donne le couple (moyenne ; écart type).**`, `(${m} ; ${s})`, 'La moyenne se lit au sommet de la courbe.', 'Les points d\'inflexion d\'une loi normale sont situés à $\\mu - \\sigma$ et $\\mu + \\sigma$.', `Sommet en $${nb(m)}$ : $\\mu = ${nb(m)}$ ${u}.\n\nPoints d'inflexion en $${nb(m - s)}$ et $${nb(m + s)}$ : $\\sigma = ${nb(m + s)} - ${nb(m)} = ${s}$ ${u}.\n\nPlus $\\sigma$ est grand, plus la cloche est large et basse.`, { placeholder: '(moyenne ; écart type)' });
  };
const uniforme = () => {
    let a, b, c, d, v; do { a = pick([0, 0, 10, 20, 30]); b = a + pick([20, 25, 40, 50, 60, 80]); c = a + 5 * rnd(0, 6); d = c + 5 * rnd(1, 8); v = (d - c) / (b - a); } while (d > b || arr(v, 3) !== G.roundNum(v, 8) || v === 1);
    const e = Math.random() < 0.3;
    return ex(e ? 'Moyenne d\'une loi uniforme' : 'Probabilité pour une loi uniforme', 'Utiliser une loi uniforme', `Le délai (en minutes) avant le passage de l'interne suit une loi uniforme sur $[${a} ; ${b}]$.\n\n**${e ? 'Quel est le délai moyen ?' : `Calcule $P(${c} \\leq X \\leq ${d})$.`}**`, e ? (a + b) / 2 : v,
      'La densité est constante sur l\'intervalle : fais un dessin, c\'est un rectangle.', e ? 'La moyenne est au milieu de l\'intervalle.' : 'La probabilité est le quotient de deux longueurs.',
      e ? `$E(X) = \\dfrac{${a} + ${b}}{2} = ${nb((a + b) / 2)}$ minutes.\n\nToutes les durées de même longueur sont aussi probables : le centre d'équilibre du rectangle est au milieu.` : `Longueur demandée : $${d} - ${c} = ${d - c}$. Longueur totale : $${b} - ${a} = ${b - a}$.\n\n$P(${c} \\leq X \\leq ${d}) = \\dfrac{${d - c}}{${b - a}} = ${nb(v)}$.\n\nInclure ou non les bornes ne change rien, car la probabilité d'une valeur isolée est nulle.`);
  };
const symPhi = () => {
    const z = pick([0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.75, 1.8, 2, 2.2, 2.33, 2.5].filter((x) => arr(2 * PH(x) - 1, 3) === arr(2 * PH3(x) - 1, 3))), p = PH3(z), [t, v, s] = pick([[`P(Z > ${nb(z)})`, arr(1 - p, 3), `L'événement contraire est $Z \\leq ${nb(z)}$ : $1 - ${nb(p)} = ${nb(arr(1 - p, 3))}$.`], [`P(Z \\leq -${nb(z)})`, arr(1 - p, 3), `Par symétrie, $P(Z \\leq -${nb(z)}) = P(Z \\geq ${nb(z)}) = 1 - ${nb(p)} = ${nb(arr(1 - p, 3))}$.`], [`P(-${nb(z)} \\leq Z \\leq ${nb(z)})`, arr(2 * p - 1, 3), `$\\Phi(${nb(z)}) - \\Phi(-${nb(z)}) = ${nb(p)} - (1 - ${nb(p)}) = 2 \\times ${nb(p)} - 1 = ${nb(arr(2 * p - 1, 3))}$.`], [`P(Z > -${nb(z)})`, p, `Par symétrie, $P(Z > -${nb(z)}) = P(Z < ${nb(z)}) = ${nb(p)}$.`]]);
    return ex('Utiliser la symétrie de la loi normale', 'Exploiter la symétrie', `$Z$ suit la loi normale centrée réduite. On donne $\\Phi(${nb(z)}) = P(Z \\leq ${nb(z)}) \\approx ${nb(p)}$.\n\n**Déduis-en $${t}$.**\n\n*Donner trois décimales.*`, v,
      'Dessine la cloche et colorie la zone demandée.', '$P(Z > z) = 1 - \\Phi(z)$ et $\\Phi(-z) = 1 - \\Phi(z)$.', `${s}\n\nContrôle : la zone coloriée ${v < 0.5 ? 'occupe moins de la moitié de la cloche' : 'occupe plus de la moitié de la cloche'}, ce qui est cohérent avec $${nb(v)}$.`);
  };
const expo = () => {
    let m, t, v; const [q, u, M, k] = pick([['Le délai avant la prochaine admission', 'minutes', [20, 30, 40, 60], 10], ['Le délai avant la désintégration d\'un noyau', 'heures', [4, 5, 8, 10], 1], ['La durée sans panne d\'un moniteur', 'mois', [20, 40, 50], 10]]);
    do { m = pick(M); t = k * rnd(k === 1 ? 2 : 1, 12); v = Math.exp(-t / m); } while (!clair(v, 2) || v < 0.04 || t === m);
    const plus = Math.random() < 0.5, w = plus ? v : 1 - v; if (!clair(w, 2)) return expo();
    return ex('Délai de loi exponentielle', 'Calculer avec une loi exponentielle', `${q} suit une loi exponentielle de moyenne $${m}$ ${u}.\n\n**Quelle est la probabilité que ce délai soit ${plus ? 'supérieur' : 'inférieur'} à $${t}$ ${u} ?**\n\n*Calculatrice utile. Arrondir au centième.*`.replace(/ce délai soit (sup|inf)érieur(?= à)/, (x, a) => (/^La durée/.test(q) ? `cette durée soit ${a}érieure` : x)), arr(w, 2),
      'Trouve d\'abord le paramètre à partir de la moyenne.', '$\\lambda = \\dfrac{1}{E(X)}$ et $P(X > t) = e^{-\\lambda t}$.',
      `$\\lambda = \\dfrac{1}{${m}}$ par ${u.replace(/s$/, '').replace('moi', 'mois')}.\n\n$P(X > ${t}) = e^{-${t}/${m}} \\approx ${nb(arr(v, 3))}$.\n\n${plus ? `Réponse : environ $${nb(arr(w, 2))}$.` : `$P(X < ${t}) = 1 - e^{-${t}/${m}}$, soit environ $${nb(arr(w, 2))}$.`}\n\nLa probabilité de dépasser la moyenne n'est pas $0{,}5$, mais $e^{-1} \\approx 0{,}37$ : cette loi est très dissymétrique.`);
  };
const jugerNormale = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), N = pick([1000, 2000, 5000]);
    return juger('Loi normale : juger des affirmations', 'Exploiter les valeurs usuelles de la loi normale', `Dans une population, la ${v} (en ${u}) suit une loi normale de moyenne $${nb(m)}$ et d'écart type $${s}$. On rappelle que $P(-1 \\leq Z \\leq 1) \\approx 0{,}68$ et $P(-1{,}96 \\leq Z \\leq 1{,}96) \\approx 0{,}95$.`,
      () => [
        C((y) => `Sur $${nb(N)}$ personnes, on en attend environ $${y}$ avec une valeur comprise entre $${nb(m - s)}$ et $${nb(m + s)}$.`, 0.68 * N, [0.95 * N, 0.34 * N], `L'intervalle est $[\\mu - \\sigma ; \\mu + \\sigma]$ : environ $68$ % des personnes, soit $${nb(0.68 * N)}$.`),
        C((y) => `La probabilité de dépasser $${nb(m + s)}$ est d'environ $${y}$.`, 0.16, [0.32, 0.34, 0.68], `$\\dfrac{1 - 0{,}68}{2} = 0{,}16$ : il ne faut garder qu'un seul côté.`),
        C((y) => `Environ $97{,}5$ % des valeurs sont inférieures à $${y}$ ${u}.`, arr(m + 1.96 * s, 2), [arr(m + s, 2), arr(m + 3 * s, 2)], `$97{,}5$ % correspond à $z = 1{,}96$ : $${nb(m)} + 1{,}96 \\times ${s} = ${nb(arr(m + 1.96 * s, 2))}$.`),
        P(`La probabilité que la valeur mesurée soit exactement égale à $${nb(m)}$ est $0{,}5$.`, false, `Pour une variable continue, $P(X = ${nb(m)}) = 0$. C'est $P(X \\leq ${nb(m)})$ qui vaut $0{,}5$.`),
        P('La médiane est égale à la moyenne.', true, 'La loi est symétrique autour de sa moyenne.'),
        P(`$P(X < ${nb(m - s)}) = P(X > ${nb(m + s)})$.`, true, 'Les deux bornes sont à la même distance de la moyenne, et la loi est symétrique.'),
        P(`Avec un écart type de $${2 * s}$, la courbe serait plus haute et plus étroite.`, false, 'Un écart type plus grand donne une courbe plus large et plus basse : l\'aire totale reste égale à $1$.')
      ], 'Exprime chaque borne sous la forme $\\mu + k\\sigma$.', '$68$ % entre $\\mu - \\sigma$ et $\\mu + \\sigma$ ; $95$ % entre $\\mu - 1{,}96\\sigma$ et $\\mu + 1{,}96\\sigma$.');
  };
const zone = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), [a, b, w, d] = pick([[-1, 1, 0.68, 'C\'est l\'intervalle $[\\mu - \\sigma ; \\mu + \\sigma]$.'], [0, 1, 0.34, 'C\'est la moitié droite de $[\\mu - \\sigma ; \\mu + \\sigma]$ : $0{,}68 \\div 2 = 0{,}34$.'], [-2, 0, 0.475, 'C\'est la moitié gauche de $[\\mu - 2\\sigma ; \\mu + 2\\sigma]$ : $0{,}95 \\div 2 = 0{,}475$.'], [1, 3.5, 0.16, 'À droite de la moyenne, il y a $0{,}5$ ; on retire $0{,}34$ : $0{,}16$.'], [-3.5, 1, 0.84, 'La moitié gauche vaut $0{,}5$ ; on ajoute $0{,}34$ : $0{,}84$.'], [-3.5, -2, 0.025, 'À gauche de la moyenne, il y a $0{,}5$ ; on retire $0{,}475$ : $0{,}025$.'], [-1, 2, 0.815, 'De $\\mu - \\sigma$ à $\\mu$ : $0{,}34$. De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. Total : $0{,}815$.'], [1, 2, 0.135, 'De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. On retire la partie de $\\mu$ à $\\mu + \\sigma$ : $0{,}475 - 0{,}34 = 0{,}135$.']]);
    return ex('Aire coloriée sous la cloche', 'Calculer une probabilité par découpage', `La ${v} (en ${u}) suit une loi normale de moyenne $${nb(m)}$ et d'écart type $${s}$. On admet que l'aire entre $\\mu - \\sigma$ et $\\mu + \\sigma$ est $0{,}68$, et celle entre $\\mu - 2\\sigma$ et $\\mu + 2\\sigma$ est $0{,}95$.${cloche(m, s, a, b)}**Quelle est la probabilité représentée par la zone coloriée ?**`, w,
      'Repère les bornes de la zone, en nombre d\'écarts types par rapport à la moyenne.', 'La cloche est symétrique : chaque moitié a une aire de $0{,}5$.',
      `${d}\n\nLa probabilité cherchée est $${nb(w)}$.\n\nContrôle visuel : la zone coloriée occupe bien ${w < 0.2 ? 'une petite partie' : w > 0.6 ? 'une grande partie' : 'un peu moins de la moitié'} de l'aire totale.`);
  };
const refInter = () => {
    const [v, u, M, E] = pick(NORM), m = pick(M), s = pick(E), a = arr(m - 1.96 * s, 2), b = arr(m + 1.96 * s, 2);
    return ex('Des valeurs de référence aux paramètres', 'Retrouver une moyenne et un écart type', `Un laboratoire indique comme valeurs de référence de la ${v} l'intervalle $[${nb(a)} ; ${nb(b)}]$ (en ${u}). Il contient les $95$ % centraux des sujets sains, dont les valeurs suivent une loi normale.\n\n**Donne le couple (moyenne ; écart type).**\n\n*Calculatrice utile.*`, `(${m} ; ${s})`,
      'L\'intervalle est centré sur la moyenne.', 'Sa demi-largeur vaut $1{,}96\\sigma$.',
      `Moyenne : $\\dfrac{${nb(a)} + ${nb(b)}}{2} = ${nb(m)}$ ${u}.\n\nDemi-largeur : $${nb(b)} - ${nb(m)} = ${nb(arr(b - m, 2))}$, donc $\\sigma = \\dfrac{${nb(arr(b - m, 2))}}{1{,}96} = ${s}$ ${u}.\n\nUn sujet sain sur vingt a une valeur en dehors de cet intervalle : en sortir ne suffit pas à affirmer une maladie.`, { placeholder: '(moyenne ; écart type)' });
  };
const jugerContinues = () => {
    let m, t; do { m = pick([2, 4, 5, 8, 10]); t = m * pick([0.5, 1.5, 2]); } while (!clair(Math.exp(-t / m), 2) || arr(t, 1) !== t);
    const e = Math.exp(-t / m), med = m * Math.log(2);
    if (!clair(med, 1)) return jugerContinues();
    return juger('Loi exponentielle : juger des affirmations', 'Exploiter une loi exponentielle', `Le temps $X$ (en jours) pendant lequel une substance reste détectable suit une loi exponentielle de moyenne $${m}$ jours. Calculatrice utile.`,
      () => [
        C((y) => `Le paramètre de la loi est $\\lambda = ${y}$ par jour.`, arr(1 / m, 4), [m, arr(1 / (m + 1), 2)], `$\\lambda = \\dfrac{1}{E(X)} = \\dfrac{1}{${m}} = ${nb(arr(1 / m, 4))}$.`),
        C((y) => `$P(X > ${nb(t)}) \\approx ${y}$`, arr(e, 2), [arr(1 - e, 2), arr(Math.exp(-1) + 0.13, 2)], `$e^{-${nb(t)}/${m}} \\approx ${nb(arr(e, 2))}$.`),
        C((y) => `La médiane de $X$ est d'environ $${y}$ jours.`, arr(med, 1), [m, arr(m * Math.log(3), 1)], `$e^{-t/${m}} = 0{,}5$ donne $t = ${m}\\ln 2 \\approx ${nb(arr(med, 1))}$ : la médiane est inférieure à la moyenne.`),
        P('La moitié des durées dépassent la moyenne.', false, `$P(X > ${m}) = e^{-1} \\approx 0{,}37$ : la loi est étalée vers les grandes valeurs.`),
        P('Si la substance est encore détectable après trois jours, la loi du temps restant est la même qu\'au départ.', true, 'C\'est la propriété d\'absence de vieillissement de la loi exponentielle.'),
        P(`$P(X = ${m}) = 0$.`, true, 'Pour une variable continue, chaque valeur isolée a une probabilité nulle.'),
        P('La densité de $X$ peut prendre des valeurs négatives.', false, 'Une densité est positive ; ici elle vaut $\\lambda e^{-\\lambda x}$ pour $x \\geq 0$.')
      ], 'Trouve $\\lambda$ à partir de la moyenne.', '$P(X > t) = e^{-\\lambda t}$ et $E(X) = \\dfrac{1}{\\lambda}$.');
  };
const plusieursDosages = () => {
    let n, v; do { n = rnd(3, 25); v = 1 - 0.95 ** n; } while (!clair(v, 2));
    return ex('Faux signaux d\'un bilan complet', 'Répéter une épreuve', `On fait à une personne saine un bilan de $${n}$ dosages indépendants. Pour chacun, l'intervalle de référence contient $95$ % des sujets sains.\n\n**Quelle est la probabilité qu'au moins un résultat soit hors de son intervalle ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Calcule d\'abord la probabilité que tous les résultats soient dans leur intervalle.', 'Les dosages sont indépendants : on élève $0{,}95$ à une puissance, puis on prend le contraire.',
      `Tous dans l'intervalle : $0{,}95^{${n}} \\approx ${nb(arr(0.95 ** n, 3))}$.\n\nAu moins un en dehors : $1 - 0{,}95^{${n}}$, soit environ $${nb(arr(v, 2))}$.\n\nMultiplier les examens sans raison augmente le risque de fausses alertes.`);
  };
const chaineZ = () => {
    let v, u, M, S, m, s, k, x; do { [v, u, M, S] = pick(NORM); m = pick(M); s = pick(S.filter((y) => y < 100)); k = pick([1, 1.5, 2, 2.5]); x = m + k * (s || 0); } while (!s || !Number.isInteger(x * 2));
    const p = PH3(k), faux = arr(k * s / (s * s), 3);
    return travail({
      sujet: 'centrer et réduire', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité (trois décimales) ?**',
      intro: `La ${v} (en ${u}) suit la loi $\\mathcal{N}(${m} ; ${s * s})$, dont le second paramètre est la variance. On cherche $P(X > ${nb(x)})$.\n\n${tabPhi([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 1, 1.5, 2, 2.5])}`,
      etapes: [
        { juste: () => s, faux: () => s * s, dire: (w, f) => (f ? `écart type : $${s * s}$` : `écart type : $\\sqrt{${s * s}} = ${w[0]}$`), pourquoi: `$${s * s}$ est la variance. L'écart type est sa racine carrée, $${s}$.` },
        { juste: (w) => arr((x - m) / w[0], 2), faux: (w) => arr(x / w[0] - m, 2), dire: (w, f) => (f ? `valeur centrée réduite : $${nb(x)} \\div ${w[0]} - ${m} \\approx ${nb(w[1])}$` : `valeur centrée réduite : $(${nb(x)} - ${m}) \\div ${w[0]} ${eg((x - m) / w[0], 2)}$`), pourquoi: 'On retire la moyenne **avant** de diviser par l\'écart type.' },
        { juste: (w) => arr(1 - PH3(w[1] === k ? k : Math.max(-3, Math.min(3, w[1]))), 3), faux: () => p, dire: (w, f) => (f ? `probabilité cherchée, lue pour $z = ${nb(w[1])}$ : $${nb(w[2])}$` : `probabilité cherchée, complément à $1$ de la valeur lue : $${nb(w[2])}$`), pourquoi: 'La table donne $P(Z \\leq z)$. On cherche une probabilité **au-dessus** du seuil : il faut prendre le complément à $1$.' }
      ].map((e, i) => (i === 1 ? { juste: e.juste, dire: e.dire } : e)),
      indice: 'Vérifie ce que représente chaque nombre de la notation $\\mathcal{N}$.', indice2: '$z = \\dfrac{x - \\mu}{\\sigma}$, puis $P(X > x) = 1 - \\Phi(z)$.',
      controle: `Le seuil est à $${nb(k)}$ écart${k >= 2 ? 's' : ''} type${k >= 2 ? 's' : ''} au-dessus de la moyenne : la probabilité est nettement inférieure à $0{,}5$.`
    });
  };
const constDensite = () => {
    const a = pick([2, 3, 4, 5, 6, 10]), b = rnd(1, a - 1), g = Math.random() < 0.5, n = g ? 1 : 2, f = frac(b ** (n + 1), a ** (n + 1)), c = frac(n + 1, a ** (n + 1));
    return ex('Une densité à compléter', 'Déterminer une constante et une probabilité', `Le délai $X$, en minutes, entre l'appel d'un patient et l'arrivée d'un soignant est modélisé par la densité $f(x) = c\\,x${n === 1 ? '' : `^{${n}}`}$ sur $[0 ; ${a}]$ et $0$ ailleurs, où $c$ est une constante.\n\n**Calcule $P(X \\leq ${b})$.**${FI}`, f.t,
      'Une densité doit avoir une aire totale bien précise : c\'est ce qui fixe $c$.', `$\\displaystyle\\int_0^{t} c\\,x${n === 1 ? '' : `^{${n}}`}\\,dx = \\dfrac{c\\,t^{${n + 1}}}{${n + 1}}$.`,
      `L'aire totale vaut $1$ : $\\dfrac{c \\times ${a}^{${n + 1}}}{${n + 1}} = 1$, donc $c = ${c.l}$.\n\n$P(X \\leq ${b}) = \\dfrac{c \\times ${b}^{${n + 1}}}{${n + 1}} = \\dfrac{${b}^{${n + 1}}}{${a}^{${n + 1}}} = ${f.l}$.\n\nLa densité augmente avec $x$ : la probabilité est plus petite que $\\dfrac{${b}}{${a}}$, celle d'une loi uniforme.`, { placeholder: 'a/b' });
  };
const jugerDeuxPop = () => {
    let m0, s, d, k, m1, x; do { m0 = pick([50, 60, 80, 100]); s = pick([4, 5, 10]); d = pick([2, 2.5, 3]); k = pick([1, 1.5, 2]); m1 = m0 + d * s; x = m0 + k * s; } while (k >= d || d - k === k || !Number.isInteger(x) || !Number.isInteger(m1));
    const j = arr(d - k, 2), Sp = PH3(k), Se = PH3(j), pc = (y) => arr(100 * y, 1);
    return juger('Un dosage, deux populations : juger des affirmations', 'Relier loi normale et test diagnostique', `Un marqueur (en UI/L) suit une loi normale d'écart type $${s}$ : sa moyenne est $${m0}$ chez les sujets sains et $${m1}$ chez les malades. Le test est positif si la valeur dépasse $${x}$.\n\n${tabPhi([0.5, 1, 1.5, 2])}`,
      () => [
        C((y) => `La spécificité est d'environ $${y}$ %.`, pc(Sp), [pc(Se), pc(1 - Sp)], `$z = \\dfrac{${x} - ${m0}}{${s}} = ${nb(k)}$ chez les sujets sains : $\\Phi(${nb(k)}) \\approx ${nb(Sp)}$.`),
        C((y) => `La sensibilité est d'environ $${y}$ %.`, pc(Se), [pc(Sp), pc(1 - Se)], `$z = \\dfrac{${x} - ${m1}}{${s}} = -${nb(j)}$ chez les malades : $1 - \\Phi(-${nb(j)}) = \\Phi(${nb(j)}) \\approx ${nb(Se)}$.`),
        P(`Avec un seuil de $${x + s}$, la spécificité augmenterait.`, true, 'Un seuil plus haut classe moins de sujets sains comme positifs.'),
        P(`Avec un seuil de $${x + s}$, la sensibilité augmenterait.`, false, 'Un seuil plus haut laisse passer davantage de malades : la sensibilité diminue.'),
        C((y) => `Les faux négatifs représentent environ $${y}$ % des malades.`, pc(1 - Se), [pc(Se), pc(1 - Sp)], `$1 - Se \\approx ${nb(arr(1 - Se, 3))}$.`),
        P(`Si l'écart type du dosage était plus petit, on séparerait mieux les malades des sujets sains.`, true, 'Les deux cloches se recouvriraient moins.'),
        P(`Au seuil $${nb((m0 + m1) / 2)}$, à mi-chemin des deux moyennes, la sensibilité et la spécificité sont égales.`, true, 'Les deux cloches ont la même largeur : la situation est symétrique par rapport à ce seuil.')
      ], 'Centre et réduis le seuil dans chacune des deux populations.', '$Sp = P(\\text{valeur} \\leq \\text{seuil})$ chez les sujets sains ; $Se = P(\\text{valeur} > \\text{seuil})$ chez les malades.');
  };
const deuxPercentiles = () => {
    const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), [[p, z], [q, y]] = pick([[[2.5, -1.96], [84, 1]], [[16, -1], [97.5, 1.96]], [[2.5, -1.96], [97.5, 1.96]], [[16, -1], [97.7, 2]], [[2.3, -2], [84, 1]], [[50, 0], [97.5, 1.96]], [[16, -1], [50, 0]]]), a = arr(m + z * s, 2), b = arr(m + y * s, 2), w = arr(y - z, 2);
    const zt = (k) => (k === 0 ? '\\mu' : `\\mu ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : nb(Math.abs(k))}\\sigma`);
    return ex('Deux percentiles, deux paramètres', 'Résoudre un système', `Dans une population, la ${v} (en ${u}) suit une loi normale. $${nb(p)}$ % des personnes ont une valeur inférieure à $${nb(a)}$, et $${nb(q)}$ % une valeur inférieure à $${nb(b)}$.\n\nOn donne $\\Phi(${nb(z)}) \\approx ${nb(arr(p / 100, 3))}$ et $\\Phi(${nb(y)}) \\approx ${nb(arr(q / 100, 3))}$.\n\n**Donne le couple (moyenne ; écart type).**\n\n*Calculatrice utile.*`, `(${m} ; ${s})`,
      'Traduis chaque pourcentage en une équation d\'inconnues $\\mu$ et $\\sigma$.', `$${zt(z)} = ${nb(a)}$ et $${zt(y)} = ${nb(b)}$ : soustrais les deux équations.`,
      `$${zt(z)} = ${nb(a)}$ et $${zt(y)} = ${nb(b)}$.\n\nPar différence : ${w === 1 ? '' : `$${nb(w)}\\sigma = ${nb(arr(b - a, 2))}$, donc `}$\\sigma = ${s}$ ${u}.\n\n${z === 0 ? `La première équation donne directement $\\mu = ${nb(m)}$ ${u}.` : `Puis $\\mu = ${nb(a)} + ${Math.abs(z) === 1 ? s : `${nb(-z)} \\times ${s}`} = ${nb(m)}$ ${u}.`}\n\nContrôle : la moyenne est bien ${z === 0 || y === 0 ? 'égale à la valeur du percentile $50$' : 'entre les deux valeurs données'}.`, { placeholder: '(moyenne ; écart type)' });
  };
const seuilSpec = () => {
    const [m0, s] = pick([[40, 5], [50, 10], [60, 5], [100, 10], [100, 20], [30, 5]]), [c, z] = pick([[97.5, 1.96], [95, 1.645], [99, 2.33]]), d = pick([2, 2.5, 3, 3.5, 4]), y = arr(d - z, 3), w = PH(Math.abs(y)), v = y > 0 ? w : 1 - w, v3 = y > 0 ? PH3(arr(Math.abs(y), 2)) : arr(1 - PH3(arr(Math.abs(y), 2)), 3);
    if (!clair(v, 2) || arr(v, 2) !== arr(v3, 2) || Math.abs(y) < 0.05) return seuilSpec();
    const m1 = m0 + d * s, x = arr(m0 + z * s, 3), y2 = arr(Math.abs(y), 2);
    return ex('Sensibilité à spécificité imposée', 'Enchaîner deux calculs de loi normale', `Un marqueur (en µg/L) suit une loi normale d'écart type $${s}$ : sa moyenne est $${m0}$ chez les sujets sains et $${m1}$ chez les malades. On choisit le seuil pour que la spécificité soit de $${nb(c)}$ %. Le test est positif au-dessus du seuil.\n\nOn donne $\\Phi(${nb(z)}) \\approx ${nb(c / 100)}$ et la table suivante.\n\n${tabPhi([y2, arr(y2 + 0.5, 2), z])}\n\n**Quelle est alors la sensibilité ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Trouve d\'abord le seuil, en ne regardant que les sujets sains.', `Seuil : $${m0} + ${nb(z)} \\times ${s}$. Centre et réduis-le ensuite avec la moyenne des **malades**.`,
      `Seuil : $${m0} + ${nb(z)} \\times ${s} = ${nb(x)}$ µg/L.\n\nChez les malades : $z = \\dfrac{${nb(x)} - ${m1}}{${s}} = ${nb(arr(-y, 3))}$.\n\n$Se = P(Z > ${nb(arr(-y, 3))}) ${y > 0 ? `= \\Phi(${nb(y)})` : `= 1 - \\Phi(${nb(-y)})`} \\approx ${nb(arr(v, 2))}$.\n\nExiger une spécificité plus élevée déplacerait le seuil vers la droite et ferait baisser la sensibilité.`);
  };
const diffNormales = () => {
    const [s1, s2, s] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]), k = pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]), d = arr(k * s, 4), m1 = pick([60, 70, 80, 90]), m2 = m1 + d, v = PH(k);
    if (!clair(v, 2) || arr(PH3(k), 2) !== arr(v, 2) || !Number.isInteger(d)) return diffNormales();
    return ex('Comparer deux patients pris au hasard', 'Étudier une différence de lois normales', `Une fréquence cardiaque suit une loi normale de moyenne $${m1}$ et d'écart type $${s1}$ dans le groupe A, de moyenne $${m2}$ et d'écart type $${s2}$ dans le groupe B. On tire au sort, indépendamment, un patient de chaque groupe.\n\n${tabPhi([k, 1.6, 0.2])}\n\n**Quelle est la probabilité que la valeur du patient B soit la plus élevée ?**\n\n*Arrondir au centième.*`, arr(v, 2),
      'Étudie la différence $D = B - A$ et cherche $P(D > 0)$.', `$D$ suit une loi normale de moyenne $${d}$ et de variance $${s1}^{2} + ${s2}^{2}$.`,
      `Moyenne de $D$ : $${m2} - ${m1} = ${d}$. Variance : $${s1}^{2} + ${s2}^{2} = ${s * s}$, donc écart type $${s}$.\n\n$P(D > 0) = P\\left(Z > \\dfrac{0 - ${d}}{${s}}\\right) = P(Z > -${nb(k)}) = \\Phi(${nb(k)}) \\approx ${nb(arr(v, 2))}$.\n\nUne différence de moyennes n'empêche pas de nombreux patients A d'avoir une valeur plus élevée que des patients B.`);
  };
const ordreExpo = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'absence de vieillissement', competence: 'Ordonner une démonstration', sujet: '$X$ suit une loi exponentielle de paramètre $\\lambda$. On veut démontrer que $P(X > s + t \\mid X > s) = P(X > t)$ pour tous $s, t \\geq 0$.',
    etapes: ['On écrit la définition : $P(X > s + t \\mid X > s) = \\dfrac{P(X > s + t \\text{ et } X > s)}{P(X > s)}$.', 'Dépasser $s + t$ entraîne dépasser $s$ : le numérateur est simplement $P(X > s + t)$.', 'On remplace par les valeurs de la loi : le quotient vaut $\\dfrac{e^{-\\lambda(s + t)}}{e^{-\\lambda s}}$.', 'On simplifie les exponentielles : il reste $e^{-\\lambda t}$, c\'est-à-dire $P(X > t)$.'],
    retenir: 'Avoir déjà attendu ne change pas la loi du temps restant.', indice: 'On simplifie l\'événement du numérateur avant de remplacer par des exponentielles.'
  }) : G._orderQuestion({
    titre: 'Démontrer la formule du percentile', competence: 'Ordonner une démonstration', sujet: '$X$ suit la loi $\\mathcal{N}(\\mu ; \\sigma^{2})$ avec $\\sigma > 0$. On cherche le seuil $x$ dépassé par $2{,}5$ % de la population.',
    etapes: ['On traduit la question : $P(X > x) = 0{,}025$, donc $P(X \\leq x) = 0{,}975$.', 'On centre et on réduit : $P(X \\leq x) = \\Phi\\left(\\dfrac{x - \\mu}{\\sigma}\\right)$.', 'On compare avec $\\Phi(1{,}96) \\approx 0{,}975$ ; comme $\\Phi$ est strictement croissante, $\\dfrac{x - \\mu}{\\sigma} \\approx 1{,}96$.', 'On isole $x$ : $x \\approx \\mu + 1{,}96\\sigma$.'],
    retenir: 'La stricte croissance de $\\Phi$ permet de passer d\'une égalité de probabilités à une égalité de seuils.', indice: 'On passe d\'abord de « dépassé par » à une probabilité « inférieur ou égal ».'
  }));
const intervalle = () => {
    let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
    return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
      'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
      `$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
  };
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-05'(tier) {
      return tire(tier, { 1: [lireCloche, uniforme, symPhi, expo], 2: [jugerNormale, zone, refInter], 3: [jugerContinues, plusieursDosages, chaineZ, chaineZ, constDensite], 4: [jugerDeuxPop, deuxPercentiles, seuilSpec, diffNormales, ordreExpo] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-05"] = "a943a5";
